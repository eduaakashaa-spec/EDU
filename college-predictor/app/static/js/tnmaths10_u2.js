/* Maths Studio (TN Class 10), Unit 2: Numbers and Sequences. Data for static/js/tnmaths10_core.js (contract at the top of that file).
   Tamil Nadu State Board (Samacheer Kalvi) Class 10 Mathematics, Unit 2, sections 2.1 to 2.11. */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function br(n) { return n < 0 ? '(' + n + ')' : String(n); }
  function md(a, n) { return ((a % n) + n) % n; }
  function fx(v, d) { return String(+v.toFixed(d == null ? 2 : d)); }
  /* prime factorisation as { prime: power } and as TeX in index form */
  function fac(n) { var f = {}, p = 2; while (n > 1 && p * p <= n) { while (n % p === 0) { f[p] = (f[p] || 0) + 1; n /= p; } p++; } if (n > 1) f[n] = (f[n] || 0) + 1; return f; }
  function texf(f) { return Object.keys(f).map(Number).sort(function (a, b) { return a - b; }).map(function (p) { return f[p] > 1 ? p + '^{' + f[p] + '}' : String(p); }).join(' \\times '); }
  /* the lines of Euclid's division algorithm for a and b, as TeX */
  function euc(a, b) {
    var x = Math.max(a, b), y = Math.min(a, b), L = [];
    while (y) { var q = Math.floor(x / y), r = x - q * y; L.push('$' + x + ' = ' + y + ' \\times ' + q + ' + ' + r + '$'); x = y; y = r; }
    return { h: x, lines: L };
  }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  window.TM10 = {
    id: 'u2', name: 'Unit 2 · Numbers and Sequences',
    lead: 'Numbers and Sequences has two halves. The first is about whole numbers: <b>Euclid’s division lemma</b> and the <b>division algorithm</b> for the HCF, the <b>Fundamental Theorem of Arithmetic</b>, and <b>modular arithmetic</b> (congruences, clocks and days of the week). The second is about <b>sequences</b>: arithmetic and geometric progressions, their nth terms and sums, the sum to infinity of a G.P., and the special series $\\sum n$, $\\sum n^{2}$ and $\\sum n^{3}$. In the SSLC paper this unit turns up in Part I (one-mark multiple choice), Part II (two-mark questions) and Part III (five-mark questions); it has no Part IV question.',
    path: [
      ['Division lemma and HCF', 'Write $a = bq + r$ with $0 \\leq r \\lt b$ for a few pairs, including a negative a. Then find the HCF of two and of three numbers by Euclid’s algorithm, writing every division line.'],
      ['Prime factors', 'Factorise numbers into primes in index form, read the HCF and LCM from the powers, and practise the “can it end in 0?” argument.'],
      ['Modular arithmetic', 'Learn to read $a \\equiv b \\pmod{n}$ as “n divides $a - b$”. Reduce big numbers and powers, solve a linear congruence, and do clock and calendar problems with the remainder only.'],
      ['Sequences and A.P.', 'Find terms of a sequence from its formula, then learn $t_{n} = a + (n - 1)d$, the test $2b = a + c$, the three terms $a - d, a, a + d$ and the sum $S_{n} = \\frac{n}{2}[2a + (n - 1)d]$.'],
      ['G.P. and its sums', 'Learn $t_{n} = ar^{n - 1}$, the test $b^{2} = ac$, the three terms $\\frac{a}{r}, a, ar$, the sum $\\frac{a(r^{n} - 1)}{r - 1}$ and the sum to infinity $\\frac{a}{1 - r}$ for $-1 \\lt r \\lt 1$.'],
      ['Special series and practice', 'Learn the sums of n natural numbers, their squares and their cubes. Then use the labs for fresh numbers, do the practice questions and flip the memory cards.']
    ],
    cold: [
      ['$a = bq + r,\\ 0 \\leq r \\lt b$', 'Euclid’s division lemma. The HCF of a and b is the last non-zero remainder in Euclid’s algorithm.'],
      ['$n = p_{1}^{q_{1}} \\times p_{2}^{q_{2}} \\times \\cdots \\times p_{k}^{q_{k}}$', 'Fundamental Theorem of Arithmetic: every composite number factorises into primes in exactly one way, apart from order.'],
      ['$a \\equiv b \\pmod{n}$', 'n divides $a - b$: a and b leave the same remainder when divided by n.'],
      ['$t_{n} = a + (n - 1)d,\\ S_{n} = \\frac{n}{2}[2a + (n - 1)d]$', 'The nth term and the sum of n terms of an A.P.'],
      ['$t_{n} = ar^{n - 1},\\ S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$', 'The nth term and the sum of n terms of a G.P. ($r \\neq 1$). For $-1 \\lt r \\lt 1$ the sum to infinity is $\\frac{a}{1 - r}$.'],
      ['$\\sum n = \\frac{n(n + 1)}{2}$', 'Also $\\sum n^{2} = \\frac{n(n + 1)(2n + 1)}{6}$ and $\\sum n^{3} = \\left[\\frac{n(n + 1)}{2}\\right]^{2}$.']
    ],
    topics: [
      {
        id: 'euclid', icon: '➗', name: 'Euclid’s division lemma and algorithm', sec: '2.1 to 2.3',
        idea: '<p><b>Euclid’s division lemma.</b> If a and b are positive integers, there exist <b>unique</b> integers q and r such that $a = bq + r$, where $0 \\leq r \\lt b$. Here q is the quotient and r the remainder: the lemma is long division written as an equation. The lemma also holds for any integers a and b with $b \\neq 0$, with $0 \\leq r \\lt |b|$. The remainder is <b>never negative</b>: $-58 = 7 \\times (-9) + 5$.</p><p><b>Euclid’s division algorithm</b> finds the HCF. If $a = bq + r$, then every common divisor of a and b is a common divisor of b and r, and the other way round, so $\\text{HCF}(a, b) = \\text{HCF}(b, r)$. Divide the larger number by the smaller, then divide the divisor by the remainder, and repeat until the remainder is 0. The <b>last non-zero remainder</b> (the divisor in the last line) is the HCF.</p><p>For three numbers, $\\text{HCF}(a, b, c) = \\text{HCF}(\\text{HCF}(a, b), c)$. Two numbers whose HCF is 1 are called <b>coprime</b> (relatively prime).</p>',
        fig: '<svg viewBox="0 0 520 190" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="14"><text x="260" y="30" text-anchor="middle" fill="#0E3A8A" font-weight="700" font-size="17">47 = 9 × 5 + 2</text><g stroke="#0E3A8A" stroke-width="1.6" fill="#E8DFC8"><rect x="25" y="60" width="90" height="50"/><rect x="115" y="60" width="90" height="50"/><rect x="205" y="60" width="90" height="50"/><rect x="295" y="60" width="90" height="50"/><rect x="385" y="60" width="90" height="50"/></g><rect x="475" y="60" width="20" height="50" fill="#FF6B0A" stroke="#FF6B0A"/><g fill="#0E3A8A" text-anchor="middle" font-weight="700"><text x="70" y="91">9</text><text x="160" y="91">9</text><text x="250" y="91">9</text><text x="340" y="91">9</text><text x="430" y="91">9</text></g><text x="485" y="132" text-anchor="middle" fill="#FF6B0A" font-weight="700">r = 2</text><line x1="25" y1="128" x2="475" y2="128" stroke="#5A6278" stroke-width="1.2"/><text x="250" y="150" text-anchor="middle" fill="#5A6278">5 full groups of 9: quotient q = 5</text><text x="260" y="178" text-anchor="middle" fill="#5A6278" font-size="13">The remainder 2 is less than the divisor 9, so q and r are the right ones.</text></svg>',
        cap: 'Euclid’s division lemma for $a = 47$ and $b = 9$: 47 holds five full 9s with 2 left over, so $47 = 9 \\times 5 + 2$ with $0 \\leq 2 \\lt 9$.',
        f: [['$a = bq + r,\\ 0 \\leq r \\lt b$', 'Euclid’s division lemma for positive integers a and b; q and r are unique'], ['$a = bq + r,\\ 0 \\leq r \\lt |b|$', 'the same lemma for any integers a and b with $b \\neq 0$; the remainder is never negative'], ['$\\text{HCF}(a, b) = \\text{HCF}(b, r)$', 'the step behind Euclid’s division algorithm'], ['Last non-zero remainder', 'is the HCF of a and b'], ['$\\text{HCF}(a, b, c) = \\text{HCF}(\\text{HCF}(a, b), c)$', 'HCF of three numbers, two at a time'], ['$\\text{HCF}(a, b) = 1$', 'a and b are coprime (relatively prime)']],
        ex: [
          ['Use Euclid’s division algorithm to find the HCF of 396 and 1080.', '<p>Since $1080 \\gt 396$, divide 1080 by 396 and continue:</p><p>$1080 = 396 \\times 2 + 288$</p><p>$396 = 288 \\times 1 + 108$</p><p>$288 = 108 \\times 2 + 72$</p><p>$108 = 72 \\times 1 + 36$</p><p>$72 = 36 \\times 2 + 0$</p><p>The remainder is now 0, so the last divisor is the HCF: <b>HCF(396, 1080) = 36</b>. Check: $396 = 36 \\times 11$ and $1080 = 36 \\times 30$ ✓</p>'],
          ['Find the HCF of 391, 425 and 527 using Euclid’s division algorithm.', '<p><b>Step 1: HCF(425, 391).</b></p><p>$425 = 391 \\times 1 + 34$</p><p>$391 = 34 \\times 11 + 17$</p><p>$34 = 17 \\times 2 + 0$, so HCF(425, 391) = 17.</p><p><b>Step 2: HCF(527, 17).</b></p><p>$527 = 17 \\times 31 + 0$, so HCF(527, 17) = 17.</p><p>Hence <b>HCF(391, 425, 527) = 17</b>. Check: $391 = 17 \\times 23$, $425 = 17 \\times 25$, $527 = 17 \\times 31$ ✓</p>'],
          ['When a positive integer n is divided by 9, the remainder is 5. Find the remainder when 4n is divided by 9.', '<p>By Euclid’s division lemma, $n = 9q + 5$ for some integer q.</p><p>Then $4n = 36q + 20 = 36q + 18 + 2 = 9(4q + 2) + 2$.</p><p>Since $0 \\leq 2 \\lt 9$, the remainder when 4n is divided by 9 is <b>2</b>. (Example: $n = 14$ gives $4n = 56 = 9 \\times 6 + 2$ ✓)</p>']
        ],
        rules: [['The remainder must satisfy $0 \\leq r \\lt b$.', 'For a negative a, take the quotient one lower so that r is not negative: $-58 = 7 \\times (-9) + 5$, not $7 \\times (-8) - 2$.'], ['Stop when the remainder is 0: the divisor of that last line is the HCF.', 'If the very first remainder is 0, the smaller number itself is the HCF, as in $527 = 17 \\times 31 + 0$.']],
        hooks: [['“Divisor moves to dividend, remainder moves to divisor”', 'Each new line of Euclid’s algorithm shifts the numbers one place to the left.'], ['“Last non-zero remainder wins”', 'That remainder is the HCF.']],
        mist: ['Writing a remainder that is not less than the divisor, such as $47 = 9 \\times 4 + 11$.', 'Giving the final remainder 0 as the HCF instead of the last non-zero remainder.', 'For three numbers, finding HCF(a, b) and HCF(b, c) separately and stopping there.'],
        board: 'Part I asks for a remainder, a quotient, or the form of a number (for example, every odd number is of the form $2q + 1$). Part II often asks for the HCF of two numbers by Euclid’s algorithm, or a quick use of the lemma like the remainder of 4n. The HCF of three numbers is a typical Part III question.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'hcf'
      },
      {
        id: 'fta', icon: '🌳', name: 'Fundamental Theorem of Arithmetic', sec: '2.4',
        idea: '<p><b>Fundamental Theorem of Arithmetic.</b> Every natural number greater than 1 is either a prime or can be written as a product of primes, and this factorisation is <b>unique</b> apart from the order of the factors. With the primes in increasing order we write $n = p_{1}^{q_{1}} \\times p_{2}^{q_{2}} \\times \\cdots \\times p_{k}^{q_{k}}$. The number 1 is neither prime nor composite.</p><p><b>Uses.</b> (1) <b>HCF</b> = product of the common prime factors, each with its <b>smallest</b> power; <b>LCM</b> = product of all the prime factors, each with its <b>largest</b> power. For two numbers, $\\text{HCF} \\times \\text{LCM} = a \\times b$. (2) If a prime p divides a product ab, then p divides a or p divides b.</p><p>(3) <b>Last digits.</b> A number ends in 0 only if it is divisible by 10, that is, only if both 2 and 5 are among its prime factors. So $8^{n} = 2^{3n}$ can never end in 0, because uniqueness means 5 can never appear in its factorisation.</p>',
        fig: '<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="15"><g stroke="#E8DFC8" stroke-width="2"><line x1="120" y1="42" x2="76" y2="76"/><line x1="120" y1="42" x2="164" y2="76"/><line x1="170" y1="92" x2="126" y2="126"/><line x1="170" y1="92" x2="214" y2="126"/><line x1="220" y1="142" x2="176" y2="176"/><line x1="220" y1="142" x2="264" y2="176"/><line x1="270" y1="192" x2="226" y2="226"/><line x1="270" y1="192" x2="314" y2="226"/><line x1="320" y1="242" x2="276" y2="276"/><line x1="320" y1="242" x2="364" y2="276"/></g><g fill="#0E3A8A" font-weight="700" text-anchor="middle"><text x="120" y="36">1260</text><text x="170" y="90">630</text><text x="220" y="140">315</text><text x="270" y="190">105</text><text x="320" y="240">35</text></g><g fill="#FF6B0A"><circle cx="70" cy="88" r="15"/><circle cx="120" cy="138" r="15"/><circle cx="170" cy="188" r="15"/><circle cx="220" cy="238" r="15"/><circle cx="270" cy="288" r="15"/><circle cx="370" cy="288" r="15"/></g><g fill="#FFFFFF" font-weight="700" text-anchor="middle"><text x="70" y="93">2</text><text x="120" y="143">2</text><text x="170" y="193">3</text><text x="220" y="243">3</text><text x="270" y="293">5</text><text x="370" y="293">7</text></g><text x="330" y="60" fill="#0E3A8A" font-weight="700" font-size="16">1260 = 2² × 3² × 5 × 7</text><text x="330" y="84" fill="#5A6278" font-size="13">orange circles: prime factors</text><text x="330" y="104" fill="#5A6278" font-size="13">any other tree gives the same primes</text></svg>',
        cap: 'A factor tree for 1260. Split off one prime at a time until only primes are left: $1260 = 2^{2} \\times 3^{2} \\times 5 \\times 7$. Starting with $1260 = 30 \\times 42$ would give the same primes, which is what “unique” means.',
        f: [['$n = p_{1}^{q_{1}} \\times p_{2}^{q_{2}} \\times \\cdots \\times p_{k}^{q_{k}}$', 'every composite number is a product of primes in exactly one way, apart from order'], ['HCF', 'product of the common prime factors, each with its smallest power'], ['LCM', 'product of all the prime factors, each with its largest power'], ['$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$', 'true for two numbers only'], ['p prime and $p \\mid ab$', 'then $p \\mid a$ or $p \\mid b$'], ['Ends in 0', 'only if both 2 and 5 are prime factors']],
        ex: [
          ['Find the HCF and the LCM of 1260 and 7920 by prime factorisation.', '<p>$1260 = 2^{2} \\times 3^{2} \\times 5 \\times 7$ and $7920 = 2^{4} \\times 3^{2} \\times 5 \\times 11$.</p><p>HCF: common primes with the smallest powers: $2^{2} \\times 3^{2} \\times 5 = 180$.</p><p>LCM: all primes with the largest powers: $2^{4} \\times 3^{2} \\times 5 \\times 7 \\times 11 = 55440$.</p><p><b>Check:</b> $180 \\times 55440 = 9979200 = 1260 \\times 7920$ ✓</p>'],
          ['Can $8^{n}$ end with the digit 0 for any natural number n? Can $15^{n}$?', '<p>A number ends with 0 only if its prime factorisation contains both 2 and 5.</p><p>$8^{n} = 2^{3n}$. Its only prime factor is 2. By the uniqueness in the Fundamental Theorem of Arithmetic, 5 is never a factor, so <b>$8^{n}$ never ends in 0</b>.</p><p>$15^{n} = 3^{n} \\times 5^{n}$. It has no factor 2, so it is odd and <b>never ends in 0</b> (in fact it always ends in 5).</p>'],
          ['If $p_{1}^{x_{1}} \\times p_{2}^{x_{2}} \\times p_{3}^{x_{3}} \\times p_{4}^{x_{4}} = 88200$, where $p_{1} \\lt p_{2} \\lt p_{3} \\lt p_{4}$ are primes and the x’s are natural numbers, find all the p’s and x’s.', '<p>$88200 = 882 \\times 100 = (2 \\times 3^{2} \\times 7^{2}) \\times (2^{2} \\times 5^{2})$.</p><p>So $88200 = 2^{3} \\times 3^{2} \\times 5^{2} \\times 7^{2}$.</p><p>By the uniqueness of prime factorisation: $p_{1} = 2, p_{2} = 3, p_{3} = 5, p_{4} = 7$ and $x_{1} = 3, x_{2} = 2, x_{3} = 2, x_{4} = 2$.</p><p>Check: $8 \\times 9 \\times 25 \\times 49 = 72 \\times 1225 = 88200$ ✓</p>']
        ],
        rules: [['Write the factorisation in index form with the primes in increasing order.', 'A factorisation that still contains a composite number (like 4 or 9) is not finished.'], ['HCF × LCM = product of the numbers works for two numbers.', 'It fails for three: for 2, 4, 6, HCF × LCM $= 2 \\times 12 = 24$, but $2 \\times 4 \\times 6 = 48$.']],
        hooks: [['“HCF: shared primes, smallest powers. LCM: all primes, largest powers.”', 'Read both straight off the index forms.'], ['“Ten needs a two and a five”', 'A number ends in 0 only when its prime factors include both 2 and 5.']],
        mist: ['Treating 1 as a prime factor.', 'Using the largest powers for the HCF and the smallest for the LCM (the wrong way round).', 'Saying $6^{n}$ can end in 0 because 6 is even: $6^{n} = 2^{n} \\times 3^{n}$ has no factor 5.'],
        board: 'Part I asks for an HCF or LCM from index forms, or which power can end in 0. Part II asks for an index-form factorisation, a “can it end in 0?” proof, or missing primes and powers. Part III may join it with Euclid’s algorithm or HCF × LCM.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'hcf'
      },
      {
        id: 'mod', icon: '🕒', name: 'Modular arithmetic', sec: '2.5',
        idea: '<p>Two integers a and b are <b>congruent modulo n</b> (n a positive integer), written $a \\equiv b \\pmod{n}$, if $a - b$ is a multiple of n, that is $a - b = kn$ for some integer k. Equivalently, a and b leave the <b>same remainder</b> when divided by n. Example: $38 \\equiv 3 \\pmod{5}$, since $38 - 3 = 35 = 5 \\times 7$.</p><p><b>Link with the division lemma.</b> If $a = nq + r$ with $0 \\leq r \\lt n$, then $a \\equiv r \\pmod{n}$. So every integer is congruent modulo n to exactly one of $0, 1, 2, \\ldots, n - 1$. For example $-15 = 4 \\times (-4) + 1$, so $-15 \\equiv 1 \\pmod{4}$.</p><p><b>Modulo operations.</b> If $a \\equiv b \\pmod{n}$ and $c \\equiv d \\pmod{n}$, then $a + c \\equiv b + d$, $a - c \\equiv b - d$ and $ac \\equiv bd \\pmod{n}$; so also $a^{k} \\equiv b^{k} \\pmod{n}$. Reduce first, then calculate: $2^{3} = 8 \\equiv 1 \\pmod{7}$, so $2^{30} = (2^{3})^{10} \\equiv 1 \\pmod{7}$. To solve a linear congruence like $4x \\equiv 7 \\pmod{9}$, find one x that works and add multiples of 9.</p><p><b>Clocks and calendars.</b> A 12-hour clock works modulo 12, a 24-hour clock modulo 24, and the days of the week modulo 7. Divide the number of hours or days and use only the remainder.</p>',
        fig: '<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="15"><defs><marker id="u2arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#FF6B0A"/></marker></defs><circle cx="260" cy="150" r="112" fill="none" stroke="#0E3A8A" stroke-width="2.2"/><g fill="#0E3A8A" font-weight="700" text-anchor="middle"><text x="306" y="75">1</text><text x="340" y="109">2</text><text x="352" y="155">3</text><text x="340" y="201">4</text><text x="306" y="235">5</text><text x="260" y="247">6</text><text x="214" y="235">7</text><text x="180" y="201">8</text><text x="168" y="155">9</text><text x="180" y="109">10</text><text x="214" y="75">11</text><text x="260" y="63">12</text></g><line x1="260" y1="150" x2="226" y2="209" stroke="#5A6278" stroke-width="3"/><line x1="260" y1="150" x2="226" y2="91" stroke="#FF6B0A" stroke-width="3"/><path d="M226,208.9 A68,68 0 0 1 226,91.1" fill="none" stroke="#FF6B0A" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#u2arr)"/><circle cx="260" cy="150" r="5" fill="#0E3A8A"/><text x="20" y="40" fill="#5A6278" font-size="13">start: 7 o’clock</text><text x="20" y="62" fill="#5A6278" font-size="13">100 hours later</text><text x="390" y="40" fill="#FF6B0A" font-weight="700" font-size="13">100 = 12 × 8 + 4</text><text x="390" y="62" fill="#FF6B0A" font-weight="700" font-size="13">7 + 4 = 11</text><text x="390" y="270" fill="#5A6278" font-size="13">ends at 11 o’clock</text></svg>',
        cap: 'A 12-hour clock works modulo 12. After 100 hours the hand has made 8 full turns and moved 4 more places, because $100 \\equiv 4 \\pmod{12}$: from 7 o’clock it reaches 11 o’clock.',
        f: [['$a \\equiv b \\pmod{n}$', 'n divides $a - b$; a and b leave the same remainder on division by n'], ['$a = nq + r \\Rightarrow a \\equiv r \\pmod{n}$', 'every integer is congruent to its remainder, one of $0, 1, \\ldots, n - 1$'], ['$a + c \\equiv b + d$, $a - c \\equiv b - d \\pmod{n}$', 'when $a \\equiv b$ and $c \\equiv d \\pmod{n}$'], ['$ac \\equiv bd$ and $a^{k} \\equiv b^{k} \\pmod{n}$', 'reduce first, then multiply or raise to a power'], ['Clocks and calendars', '12-hour clock: modulo 12; 24-hour clock: modulo 24; days of the week: modulo 7']],
        ex: [
          ['Find the remainder when $5^{40}$ is divided by 7.', '<p>Find a small power of 5 that is $\\pm 1$ modulo 7: $5^{2} = 25 \\equiv 4$, $5^{3} \\equiv 4 \\times 5 = 20 \\equiv 6 \\equiv -1 \\pmod{7}$.</p><p>So $5^{6} = (5^{3})^{2} \\equiv (-1)^{2} = 1 \\pmod{7}$.</p><p>$40 = 6 \\times 6 + 4$, so $5^{40} = (5^{6})^{6} \\times 5^{4} \\equiv 1 \\times 5^{4} \\pmod{7}$.</p><p>$5^{4} = 5^{3} \\times 5 \\equiv (-1) \\times 5 = -5 \\equiv 2 \\pmod{7}$.</p><p>The remainder is <b>2</b>.</p>'],
          ['Solve $4x \\equiv 7 \\pmod{9}$.', '<p>We need $4x - 7$ to be a multiple of 9, so 4x must be one of $7, 16, 25, 34, \\ldots$ (add 9 each time).</p><p>The first of these divisible by 4 is 16, so $4x = 16$ and $x = 4$. Check: $4 \\times 4 - 7 = 9$ ✓</p><p>Every number congruent to 4 modulo 9 also works, so the solutions are $x = 9k + 4$, $k \\in \\mathbb{Z}$, that is $x = \\ldots, -5, 4, 13, 22, \\ldots$</p>'],
          ['(i) Today is Wednesday. What day of the week will it be 75 days from today? (ii) A train leaves at 22:00 hours and the journey takes 45 hours. At what time does it arrive?', '<p>(i) Days repeat every 7, so work modulo 7: $75 = 7 \\times 10 + 5$, so $75 \\equiv 5 \\pmod{7}$.</p><p>5 days after Wednesday: Thursday (1), Friday (2), Saturday (3), Sunday (4), Monday (5). It will be <b>Monday</b>.</p><p>(ii) Work modulo 24: $22 + 45 = 67 = 24 \\times 2 + 19$, so $67 \\equiv 19 \\pmod{24}$.</p><p>The train arrives at <b>19:00 hours</b> (7 p.m.), two days after the day it left.</p>']
        ],
        rules: [['Reduce every number modulo n before you add, multiply or raise to a power.', 'You may not simply divide both sides of a congruence: $14 \\equiv 4 \\pmod{10}$, but $7 \\not\\equiv 2 \\pmod{10}$.'], ['A linear congruence usually has infinitely many solutions: $4x \\equiv 7 \\pmod{9}$ gives $x = 9k + 4$.', 'It may have none: $2x \\equiv 1 \\pmod{4}$ has no solution, because $2x - 1$ is odd and so is never a multiple of 4.']],
        hooks: [['“Same remainder, same class”', '$a \\equiv b \\pmod{n}$ just says a and b land on the same number on an n-hour clock.'], ['“Seven for days, twelve or twenty-four for hours”', 'Divide and keep only the remainder.']],
        mist: ['Writing the remainder of $-15$ on division by 4 as $-3$ instead of 1 ($-15 = 4 \\times (-4) + 1$).', 'Counting the starting day as day 1 in a calendar problem.', 'Giving only $x = 4$ as the solution of $4x \\equiv 7 \\pmod{9}$ instead of $x = 9k + 4$, $k \\in \\mathbb{Z}$.'],
        board: 'Part I asks for the remainder of a power, which congruence is true, or the least positive solution of a congruence. Part II asks for a remainder, a linear congruence, or a clock or day problem. A Part III question can combine several remainders or ask a time-and-date problem in full.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'modc'
      },
      {
        id: 'ap', icon: '🪜', name: 'Sequences and arithmetic progressions', sec: '2.6 to 2.7',
        idea: '<p>A <b>sequence</b> is a list of numbers in a definite order: $a_{1}, a_{2}, a_{3}, \\ldots$. Formally, a sequence is a <b>function whose domain is the set of natural numbers</b> (or the first n natural numbers, for a finite sequence): it sends 1 to $a_{1}$, 2 to $a_{2}$, and so on. A sequence can be given by a formula for its nth term, such as $a_{n} = \\frac{2n - 1}{n + 2}$, or by a rule that builds each term from the one before, such as $a_{1} = 2$, $a_{n} = 3a_{n - 1} - 1$.</p><p>An <b>arithmetic progression</b> (A.P.) is a sequence in which each term after the first is got by adding a fixed number d, the <b>common difference</b>: $a, a + d, a + 2d, \\ldots$. So $d = t_{2} - t_{1} = t_{3} - t_{2} = \\cdots$, and the nth term is $t_{n} = a + (n - 1)d$. The number of terms from a to a last term l is $n = \\frac{l - a}{d} + 1$. Plotted as points $(n, t_{n})$, the terms of an A.P. lie on a straight line.</p><p>Three numbers a, b, c are in A.P. when $b - a = c - b$, that is $2b = a + c$. When three unknown terms of an A.P. are needed, take them as $a - d$, $a$, $a + d$: their sum is simply 3a. Adding the same number to every term, or multiplying every term by the same non-zero number, gives another A.P.</p>',
        f: [['$a_{n} = f(n)$', 'a sequence is a function on the natural numbers'], ['$t_{n} = a + (n - 1)d$', 'nth term of an A.P.'], ['$d = t_{n} - t_{n - 1}$', 'common difference: the same for every pair of neighbours'], ['$n = \\frac{l - a}{d} + 1$', 'number of terms from a to the last term l'], ['$2b = a + c$', 'a, b, c are in A.P.'], ['$a - d,\\ a,\\ a + d$', 'three consecutive terms of an A.P.']],
        ex: [
          ['(i) Find the first three terms and the 8th term of the sequence $a_{n} = \\frac{2n - 1}{n + 2}$. (ii) Write the first four terms of the sequence $a_{1} = 2$, $a_{n} = 3a_{n - 1} - 1$ for $n \\geq 2$.', '<p>(i) $a_{1} = \\frac{1}{3}$, $a_{2} = \\frac{3}{4}$, $a_{3} = \\frac{5}{5} = 1$, and $a_{8} = \\frac{15}{10} = \\frac{3}{2}$.</p><p>(ii) $a_{1} = 2$, $a_{2} = 3 \\times 2 - 1 = 5$, $a_{3} = 3 \\times 5 - 1 = 14$, $a_{4} = 3 \\times 14 - 1 = 41$. The first four terms are 2, 5, 14, 41.</p>'],
          ['The 5th term of an A.P. is 23 and its 12th term is 51. Find the A.P. and its 20th term. Is 207 a term of this A.P.?', '<p>$t_{5} = a + 4d = 23$ and $t_{12} = a + 11d = 51$.</p><p>Subtract: $7d = 28$, so $d = 4$, and $a = 23 - 16 = 7$. The A.P. is <b>7, 11, 15, 19, ...</b></p><p>$t_{20} = 7 + 19 \\times 4 = 83$.</p><p>If $t_{n} = 207$: $7 + (n - 1) \\times 4 = 207$, so $n - 1 = 50$ and $n = 51$, a natural number. So <b>207 is the 51st term</b>.</p>'],
          ['Three numbers in A.P. have sum 27 and product 504. Find them.', '<p>Let the numbers be $a - d$, $a$, $a + d$.</p><p>Sum: $3a = 27$, so $a = 9$.</p><p>Product: $(9 - d) \\times 9 \\times (9 + d) = 504$, so $81 - d^{2} = 56$ and $d^{2} = 25$, $d = \\pm 5$.</p><p>$d = 5$ gives 4, 9, 14 and $d = -5$ gives 14, 9, 4. The numbers are <b>4, 9 and 14</b>. Check: $4 + 9 + 14 = 27$ and $4 \\times 9 \\times 14 = 504$ ✓</p>']
        ],
        rules: [['To test for an A.P., check that every difference $t_{n + 1} - t_{n}$ is the same.', 'Equal differences at the start are not enough: 1, 2, 3, 5, 8 starts with two differences of 1 but is not an A.P.'], ['Take three unknown terms in A.P. as $a - d, a, a + d$.', 'For four terms use $a - 3d, a - d, a + d, a + 3d$; the common difference is then 2d, not d.']],
        hooks: [['“First term plus (n − 1) steps”', 'To reach the nth term you take $n - 1$ steps of size d.'], ['“The middle term is the average”', 'If a, b, c are in A.P., b is the mean of a and c.']],
        mist: ['Using $t_{n} = a + nd$, which is one step too many.', 'Taking d as $t_{1} - t_{2}$ instead of $t_{2} - t_{1}$, which flips its sign.', 'Forgetting that n must be a natural number: if $\\frac{l - a}{d} + 1$ is not a natural number, l is not a term.'],
        board: 'Part I asks for the common difference, a given term, the value of k that makes three terms an A.P., or the number of terms. Part II asks which term a number is, the A.P. from two of its terms, or the first terms of a sequence. Part III asks for three terms in A.P. from conditions on their sum and product, or a word problem on $t_{n}$.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'kind'
      },
      {
        id: 'apsum', icon: '➕', name: 'Series and the sum of an A.P.', sec: '2.8',
        idea: '<p>A <b>series</b> is the sum of the terms of a sequence. For an A.P. with first term a and common difference d, the sum of the first n terms is</p><p style="text-align:center">$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$, or $S_{n} = \\frac{n}{2}(a + l)$ when the last term l is known.</p><p><b>Why it works.</b> Write the sum forwards and backwards and add the two lines: each of the n pairs adds up to $a + l$, so $2S_{n} = n(a + l)$. In words: the average of the first and last terms, times the number of terms.</p><p>Two links help: $t_{n} = S_{n} - S_{n - 1}$ for $n \\geq 2$, and $t_{1} = S_{1}$. When n is the unknown, the condition $S_{n} = $ (given number) is a quadratic in n; keep only natural-number roots. Typical word problems: savings that grow by a fixed amount each month, seats in rows, or logs stacked in layers.</p>',
        f: [['$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$', 'sum of the first n terms of an A.P.'], ['$S_{n} = \\frac{n}{2}(a + l)$', 'when the last term l is known'], ['$t_{n} = S_{n} - S_{n - 1}$', 'any term from the sums, for $n \\geq 2$'], ['$S_{1} = t_{1} = a$', 'the first sum is the first term'], ['$n = \\frac{l - a}{d} + 1$', 'count the terms before you add them']],
        ex: [
          ['Find the sum of all three-digit natural numbers that are divisible by 7.', '<p>The smallest is 105 and the largest is 994, with $d = 7$.</p><p>Number of terms: $n = \\frac{994 - 105}{7} + 1 = 127 + 1 = 128$.</p><p>$S_{128} = \\frac{128}{2}(105 + 994) = 64 \\times 1099 = 70336$.</p><p>The sum is <b>70336</b>.</p>'],
          ['How many terms of the A.P. 27, 24, 21, ... must be added to get a sum of 126?', '<p>$a = 27$, $d = -3$. We need $\\frac{n}{2}[54 + (n - 1)(-3)] = 126$.</p><p>$n(57 - 3n) = 252$, so $3n^{2} - 57n + 252 = 0$, that is $n^{2} - 19n + 84 = 0$.</p><p>$(n - 7)(n - 12) = 0$, so $n = 7$ or $n = 12$.</p><p><b>Both answers are correct:</b> $S_{7} = \\frac{7}{2}(27 + 9) = 126$ and $S_{12} = \\frac{12}{2}(27 + (-6)) = 126$. The 8th to 12th terms (6, 3, 0, $-3$, $-6$) add up to 0.</p>'],
          ['Kavin saves ₹ 500 in the first month, and each month saves ₹ 150 more than in the month before. How much is saved in 2 years? In which month is ₹ 3,500 saved for the first time?', '<p>The monthly savings form an A.P. with $a = 500$, $d = 150$.</p><p>In 2 years, $n = 24$: $S_{24} = \\frac{24}{2}[2 \\times 500 + 23 \\times 150] = 12 \\times (1000 + 3450) = 12 \\times 4450 = 53400$. The total is <b>₹ 53,400</b>.</p><p>$t_{n} = 500 + (n - 1) \\times 150 = 3500$ gives $(n - 1) \\times 150 = 3000$, so $n - 1 = 20$ and $n = 21$. ₹ 3,500 is saved in the <b>21st month</b>.</p>']
        ],
        rules: [['Use $\\frac{n}{2}(a + l)$ when the last term is known.', 'If you know only a, d and n, use $\\frac{n}{2}[2a + (n - 1)d]$; do not guess the last term.'], ['When n comes from a quadratic, keep only natural-number roots.', 'Both roots can be valid when d is negative: in 27, 24, 21, ... the sums $S_{7}$ and $S_{12}$ are both 126.']],
        hooks: [['“Average of first and last, times how many”', '$S_{n} = n \\times \\frac{a + l}{2}$.'], ['“Sum minus sum gives a term”', '$t_{n} = S_{n} - S_{n - 1}$.']],
        mist: ['Writing $\\frac{n}{2}[a + (n - 1)d]$, dropping the 2 in front of a.', 'Using $S_{n} - S_{n - 1}$ for the first term; for $n = 1$ the first term is $S_{1}$.', 'Miscounting: from 105 to 994 in steps of 7 there are $\\frac{994 - 105}{7} + 1 = 128$ numbers, not 127.'],
        board: 'Part I asks for a sum such as $1 + 3 + 5 + \\cdots$ or a value of n. Part II asks for the sum of an A.P. or the number of terms for a given sum. Part III asks a word problem (savings, seats, instalments) or for the A.P. itself from conditions on its sums.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'apc'
      },
      {
        id: 'gp', icon: '✖️', name: 'Geometric progression', sec: '2.9',
        idea: '<p>A <b>geometric progression</b> (G.P.) is a sequence in which each term after the first is got by multiplying the term before it by a fixed non-zero number r, the <b>common ratio</b>: $a, ar, ar^{2}, ar^{3}, \\ldots$, with $a \\neq 0$ and $r \\neq 0$. So $r = \\frac{t_{2}}{t_{1}} = \\frac{t_{3}}{t_{2}} = \\cdots$, and the general term is $t_{n} = ar^{n - 1}$.</p><p>Three non-zero numbers a, b, c are in G.P. when $\\frac{b}{a} = \\frac{c}{b}$, that is $b^{2} = ac$. When three unknown terms of a G.P. are needed, take them as $\\frac{a}{r}, a, ar$: their product is simply $a^{3}$.</p><p>Multiplying every term of a G.P. by the same non-zero number gives a G.P. with the same ratio, and the reciprocals of the terms form a G.P. with ratio $\\frac{1}{r}$. Growth or decay by a fixed percentage each year (population, compound interest, depreciation) gives a G.P.: a value that falls by 20% a year is multiplied by $\\frac{4}{5}$ every year.</p>',
        f: [['$t_{n} = ar^{n - 1}$', 'general term of a G.P.'], ['$r = \\frac{t_{n}}{t_{n - 1}}$', 'common ratio; a and r are not zero'], ['$b^{2} = ac$', 'a, b, c are in G.P.'], ['$\\frac{a}{r},\\ a,\\ ar$', 'three consecutive terms of a G.P.; their product is $a^{3}$'], ['Growth of x% a year', 'value after n years $= P\\left(1 + \\frac{x}{100}\\right)^{n}$; for a fall of x%, use $1 - \\frac{x}{100}$']],
        ex: [
          ['Find the 8th term and the general term of the G.P. 3, $-6$, 12, ...', '<p>$a = 3$, $r = \\frac{-6}{3} = -2$.</p><p>General term: $t_{n} = 3(-2)^{n - 1}$.</p><p>$t_{8} = 3 \\times (-2)^{7} = 3 \\times (-128) = -384$.</p>'],
          ['The 4th term of a G.P. is 54 and its 7th term is 1458. Find the G.P.', '<p>$t_{4} = ar^{3} = 54$ and $t_{7} = ar^{6} = 1458$.</p><p>Divide: $r^{3} = \\frac{1458}{54} = 27$, so $r = 3$. Then $a = \\frac{54}{27} = 2$.</p><p>The G.P. is <b>2, 6, 18, 54, ...</b> Check: $t_{7} = 2 \\times 3^{6} = 2 \\times 729 = 1458$ ✓</p>'],
          ['Three numbers in G.P. have product 1000 and sum 35. Find them.', '<p>Let the numbers be $\\frac{a}{r}$, $a$, $ar$.</p><p>Product: $a^{3} = 1000$, so $a = 10$.</p><p>Sum: $\\frac{10}{r} + 10 + 10r = 35$, so $\\frac{10}{r} + 10r = 25$. Multiply by r: $10r^{2} - 25r + 10 = 0$, that is $2r^{2} - 5r + 2 = 0$.</p><p>$(2r - 1)(r - 2) = 0$, so $r = 2$ or $r = \\frac{1}{2}$. Both give the same numbers: <b>5, 10, 20</b> (or 20, 10, 5). Check: $5 + 10 + 20 = 35$ and $5 \\times 10 \\times 20 = 1000$ ✓</p>']
        ],
        rules: [['Divide, do not subtract, to test for a G.P.: every ratio $\\frac{t_{n + 1}}{t_{n}}$ must be the same.', 'A sequence with a zero term, like 0, 0, 0, ..., is not a G.P.: a and r must be non-zero.'], ['Take three unknown terms in G.P. as $\\frac{a}{r}, a, ar$ when the product is given.', 'If only the sum is given, a, ar, $ar^{2}$ is often easier.']],
        hooks: [['“A.P. adds, G.P. multiplies”', 'Add d each time for an A.P.; multiply by r each time for a G.P.'], ['“Middle squared equals the outer product”', 'a, b, c in G.P. means $b^{2} = ac$.']],
        mist: ['Writing $t_{n} = ar^{n}$, which has one factor of r too many.', 'Losing the sign of a negative ratio: in 3, $-6$, 12, ... every even-numbered term is negative.', 'Dropping one value of r from a quadratic such as $2r^{2} - 5r + 2 = 0$; check both, they often give the same numbers in reverse order.'],
        board: 'Part I asks for the common ratio, a given term, or uses $b^{2} = ac$. Part II asks for a term, which term a number is, or whether a sequence is a G.P. Part III asks for three terms in G.P. from their sum and product, or a growth or depreciation problem.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'seqplot'
      },
      {
        id: 'gpsum', icon: '♾️', name: 'Sum of a G.P. and sum to infinity', sec: '2.10',
        idea: '<p>The sum of the first n terms of a G.P. with first term a and common ratio r is</p><p style="text-align:center">$S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$ for $r \\neq 1$, and $S_{n} = na$ for $r = 1$.</p><p><b>Why it works.</b> $S_{n} = a + ar + \\cdots + ar^{n - 1}$ and $rS_{n} = ar + ar^{2} + \\cdots + ar^{n}$. Subtracting, all the middle terms cancel: $rS_{n} - S_{n} = ar^{n} - a$. When $r \\lt 1$ the same formula is easier to use as $\\frac{a(1 - r^{n})}{1 - r}$.</p><p><b>Sum to infinity.</b> When $-1 \\lt r \\lt 1$, the powers $r^{n}$ get closer and closer to 0, so $S_{n}$ gets closer and closer to $S_{\\infty} = \\frac{a}{1 - r}$. For $r \\geq 1$ or $r \\leq -1$ the infinite sum has no finite value. A recurring decimal is such a sum: $0.\\overline{4} = \\frac{4}{10} + \\frac{4}{100} + \\cdots = \\frac{4/10}{1 - 1/10} = \\frac{4}{9}$.</p><p><b>Series like 7 + 77 + 777 + ⋯.</b> Take out $\\frac{7}{9}$ to turn the terms into 9, 99, 999, ..., that is $10 - 1$, $100 - 1$, $1000 - 1$, ...: the sum to n terms is $\\frac{7}{9}\\left[\\frac{10(10^{n} - 1)}{9} - n\\right]$.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="15"><rect x="60" y="30" width="200" height="200" fill="#FF6B0A" fill-opacity="0.22" stroke="#0E3A8A" stroke-width="1.6"/><rect x="260" y="30" width="200" height="100" fill="#0E3A8A" fill-opacity="0.16" stroke="#0E3A8A" stroke-width="1.6"/><rect x="260" y="130" width="100" height="100" fill="#FF6B0A" fill-opacity="0.22" stroke="#0E3A8A" stroke-width="1.6"/><rect x="360" y="130" width="100" height="50" fill="#0E3A8A" fill-opacity="0.16" stroke="#0E3A8A" stroke-width="1.6"/><rect x="360" y="180" width="50" height="50" fill="#FF6B0A" fill-opacity="0.22" stroke="#0E3A8A" stroke-width="1.6"/><rect x="410" y="180" width="50" height="25" fill="#0E3A8A" fill-opacity="0.16" stroke="#0E3A8A" stroke-width="1.6"/><rect x="410" y="205" width="25" height="25" fill="#FF6B0A" fill-opacity="0.22" stroke="#0E3A8A" stroke-width="1"/><g fill="#0E3A8A" font-weight="700" text-anchor="middle"><text x="160" y="136">1/2</text><text x="360" y="86">1/4</text><text x="310" y="186">1/8</text><text x="410" y="160" font-size="13">1/16</text><text x="385" y="210" font-size="11">1/32</text></g><text x="260" y="258" text-anchor="middle" fill="#5A6278">1/2 + 1/4 + 1/8 + 1/16 + … fills the whole square of area 1</text><text x="260" y="280" text-anchor="middle" fill="#FF6B0A" font-weight="700">a = 1/2, r = 1/2: sum to infinity = (1/2) ÷ (1 − 1/2) = 1</text></svg>',
        cap: 'Halve a square of area 1, then halve what is left, and keep going. The pieces $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\ldots$ form a G.P. with $r = \\frac{1}{2}$, and together they fill the square: $S_{\\infty} = \\frac{1/2}{1 - 1/2} = 1$.',
        f: [['$S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$, $r \\neq 1$', 'sum of the first n terms of a G.P.; same as $\\frac{a(1 - r^{n})}{1 - r}$'], ['$S_{n} = na$', 'when $r = 1$ (every term equals a)'], ['$S_{\\infty} = \\frac{a}{1 - r}$', 'sum to infinity, only when $-1 \\lt r \\lt 1$'], ['$k + kk + kkk + \\cdots$ to n terms', '$\\frac{k}{9}\\left[\\frac{10(10^{n} - 1)}{9} - n\\right]$ for a digit k'], ['$0.\\overline{36} = \\frac{36}{99}$', 'a block of two digits that repeats: the G.P. has ratio $\\frac{1}{100}$, so the block goes over 99']],
        ex: [
          ['Find the sum of the first 8 terms of the G.P. 3, 6, 12, ...', '<p>$a = 3$, $r = 2$, $n = 8$.</p><p>$S_{8} = \\frac{a(r^{n} - 1)}{r - 1} = \\frac{3(2^{8} - 1)}{2 - 1} = 3 \\times 255 = 765$.</p>'],
          ['(i) Find the sum to infinity of $18 - 6 + 2 - \\cdots$. (ii) Write $0.\\overline{36}$ as a fraction.', '<p>(i) $a = 18$, $r = \\frac{-6}{18} = -\\frac{1}{3}$, and $-1 \\lt r \\lt 1$, so the sum to infinity exists.</p><p>$S_{\\infty} = \\frac{18}{1 - (-\\frac{1}{3})} = \\frac{18}{\\frac{4}{3}} = \\frac{27}{2} = 13.5$.</p><p>(ii) $0.\\overline{36} = 0.36 + 0.0036 + 0.000036 + \\cdots$, a G.P. with $a = \\frac{36}{100}$, $r = \\frac{1}{100}$.</p><p>$S_{\\infty} = \\frac{36/100}{1 - 1/100} = \\frac{36}{99} = \\frac{4}{11}$.</p>'],
          ['Find the sum to n terms of $6 + 66 + 666 + \\cdots$', '<p>$S_{n} = 6 + 66 + 666 + \\cdots = \\frac{6}{9}(9 + 99 + 999 + \\cdots)$</p><p>$= \\frac{2}{3}[(10 - 1) + (100 - 1) + (1000 - 1) + \\cdots \\text{ to } n \\text{ terms}]$</p><p>$= \\frac{2}{3}[(10 + 100 + 1000 + \\cdots) - n]$. The bracketed G.P. has $a = 10$, $r = 10$, so its sum is $\\frac{10(10^{n} - 1)}{9}$.</p><p>$S_{n} = \\frac{2}{3}\\left[\\frac{10(10^{n} - 1)}{9} - n\\right] = \\frac{20}{27}(10^{n} - 1) - \\frac{2n}{3}$.</p><p>Check for $n = 3$: $\\frac{20}{27} \\times 999 - 2 = 740 - 2 = 738 = 6 + 66 + 666$ ✓</p>']
        ],
        rules: [['Use $S_{\\infty} = \\frac{a}{1 - r}$ only when $-1 \\lt r \\lt 1$.', 'For $1 + 2 + 4 + \\cdots$ ($r = 2$) the formula would give $-1$, which is nonsense: the sum grows without limit.'], ['Use $\\frac{a(r^{n} - 1)}{r - 1}$ for $r \\gt 1$ and $\\frac{a(1 - r^{n})}{1 - r}$ for $r \\lt 1$.', 'Neither works when $r = 1$; then every term is a and $S_{n} = na$.']],
        hooks: [['“Shift and subtract”', 'Multiply the sum by r, subtract, and the middle terms vanish.'], ['“Nines make it a G.P.”', '$6 + 66 + 666 = \\frac{6}{9}(9 + 99 + 999)$, and 9, 99, 999 are $10 - 1$, $100 - 1$, $1000 - 1$.']],
        mist: ['Using the sum to infinity when $r = 2$ or $r = -3$.', 'Writing $\\frac{a}{1 + r}$ for a negative ratio: it is always $\\frac{a}{1 - r}$, so for $r = -\\frac{1}{3}$ the denominator is $1 + \\frac{1}{3}$.', 'Forgetting the $- n$ in $6 + 66 + 666 + \\cdots$, which comes from the n ones that are subtracted.'],
        board: 'Part I asks for a sum to infinity, a recurring decimal as a fraction, or a value of $S_{n}$. Part II asks for the sum of a G.P. or the number of terms for a given sum. Part III asks for series like $7 + 77 + 777 + \\cdots$ or $0.4 + 0.44 + 0.444 + \\cdots$, or for a G.P. from conditions on its sums.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'gpc'
      },
      {
        id: 'special', icon: '🔢', name: 'Special series', sec: '2.11',
        idea: '<p>Four sums are worth knowing by heart. The textbook writes them with the sigma sign, $\\sum$, which means “add up”:</p><ul><li>$1 + 2 + 3 + \\cdots + n = \\sum_{k=1}^{n} k = \\frac{n(n + 1)}{2}$</li><li>$1 + 3 + 5 + \\cdots + (2n - 1) = n^{2}$ (the first n odd numbers)</li><li>$1^{2} + 2^{2} + \\cdots + n^{2} = \\sum_{k=1}^{n} k^{2} = \\frac{n(n + 1)(2n + 1)}{6}$</li><li>$1^{3} + 2^{3} + \\cdots + n^{3} = \\sum_{k=1}^{n} k^{3} = \\left[\\frac{n(n + 1)}{2}\\right]^{2}$</li></ul><p>The sum of the first n cubes is the <b>square</b> of the sum of the first n natural numbers: $1^{3} + 2^{3} + 3^{3} = 36 = (1 + 2 + 3)^{2}$.</p><p><b>Two techniques.</b> If the series ends at a given last term, find n first: for $1 + 3 + \\cdots + 55$, $2n - 1 = 55$ gives $n = 28$, so the sum is $28^{2} = 784$. If the series does not start at 1, subtract two full sums: $11^{2} + \\cdots + 20^{2} = \\sum_{k=1}^{20} k^{2} - \\sum_{k=1}^{10} k^{2} = 2870 - 385 = 2485$.</p>',
        f: [['$\\sum_{k=1}^{n} k = \\frac{n(n + 1)}{2}$', 'sum of the first n natural numbers'], ['$\\sum_{k=1}^{n} (2k - 1) = n^{2}$', 'sum of the first n odd natural numbers'], ['$\\sum_{k=1}^{n} k^{2} = \\frac{n(n + 1)(2n + 1)}{6}$', 'sum of the squares of the first n natural numbers'], ['$\\sum_{k=1}^{n} k^{3} = \\left[\\frac{n(n + 1)}{2}\\right]^{2}$', 'sum of the cubes: the square of $\\sum k$'], ['$\\sum_{k=m+1}^{n} k^{2} = \\sum_{k=1}^{n} k^{2} - \\sum_{k=1}^{m} k^{2}$', 'for a series that starts after 1 (the same for k and $k^{3}$)']],
        ex: [
          ['Find $11^{2} + 12^{2} + \\cdots + 25^{2}$.', '<p>$11^{2} + \\cdots + 25^{2} = \\sum_{k=1}^{25} k^{2} - \\sum_{k=1}^{10} k^{2}$.</p><p>$\\sum_{k=1}^{25} k^{2} = \\frac{25 \\times 26 \\times 51}{6} = 5525$ and $\\sum_{k=1}^{10} k^{2} = \\frac{10 \\times 11 \\times 21}{6} = 385$.</p><p>So the sum is $5525 - 385 = 5140$.</p>'],
          ['(i) Find $1^{3} + 2^{3} + \\cdots + 15^{3}$. (ii) Find k if $1^{3} + 2^{3} + \\cdots + k^{3} = 44100$.', '<p>(i) $\\sum_{k=1}^{15} k^{3} = \\left[\\frac{15 \\times 16}{2}\\right]^{2} = 120^{2} = 14400$.</p><p>(ii) $\\left[\\frac{k(k + 1)}{2}\\right]^{2} = 44100 = 210^{2}$, so $\\frac{k(k + 1)}{2} = 210$ (the sum is positive).</p><p>$k^{2} + k - 420 = 0$, so $(k + 21)(k - 20) = 0$ and $k = 20$ (k must be a natural number).</p>'],
          ['A stack of cubes is built in square layers: 1 cube on top, then a $2 \\times 2$ layer, a $3 \\times 3$ layer, and so on, down to a $12 \\times 12$ layer at the bottom. How many cubes are used?', '<p>The layers hold $1^{2}, 2^{2}, 3^{2}, \\ldots, 12^{2}$ cubes.</p><p>Total $= \\sum_{k=1}^{12} k^{2} = \\frac{12 \\times 13 \\times 25}{6} = \\frac{3900}{6} = 650$.</p><p><b>650 cubes</b> are used.</p>']
        ],
        rules: [['Find n first, from the last term.', 'In $2 + 4 + 6 + \\cdots + 60$ there are 30 terms: it is $2(1 + 2 + \\cdots + 30) = 2 \\times 465 = 930$.'], ['For a series that starts after 1, subtract two full sums.', 'Subtract the sum up to the term just before the start: for $11^{2}$ onwards, subtract the sum up to $10^{2}$, not up to $11^{2}$.']],
        hooks: [['“Cubes make the square of the sum”', '$\\sum k^{3} = \\left(\\sum k\\right)^{2}$.'], ['“Odd numbers build squares”', '$1 = 1^{2}$, $1 + 3 = 2^{2}$, $1 + 3 + 5 = 3^{2}$: the first n odd numbers add up to $n^{2}$.']],
        mist: ['Putting the last term in place of n when the series is not 1, 2, 3, ...: for $2^{2} + 4^{2} + \\cdots + 20^{2}$, take out 4 first to get $4 \\times 385 = 1540$.', 'Subtracting the wrong partial sum, such as the sum up to $11^{2}$ for a series that starts at $11^{2}$.', 'Forgetting to square in the formula for the sum of cubes.'],
        board: 'Part I asks for values such as $1 + 2 + \\cdots + 20$, $1^{3} + \\cdots + 10^{3}$ or the sum of the first n odd numbers. Part II asks for a series that starts after 1, or for n from a given sum. Part III asks a word problem (stacks, areas of squares, volumes of cubes) or combines special series.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'gpc'
      }
    ],
    sheet: [
      { h: 'Euclid and the HCF', head: ['Result', 'What it says'], rows: [['$a = bq + r,\\ 0 \\leq r \\lt b$', 'Euclid’s division lemma; q and r are unique'], ['$\\text{HCF}(a, b) = \\text{HCF}(b, r)$', 'basis of Euclid’s division algorithm'], ['Last non-zero remainder', 'the HCF'], ['$\\text{HCF}(a, b, c)$', '$= \\text{HCF}(\\text{HCF}(a, b), c)$']] },
      { h: 'Prime factors and congruences', head: ['Result', 'What it says'], rows: [['Fundamental Theorem of Arithmetic', 'every composite number is a product of primes in one way only, apart from order'], ['HCF and LCM', 'smallest powers of common primes; largest powers of all primes'], ['$\\text{HCF} \\times \\text{LCM} = a \\times b$', 'for two numbers'], ['$a \\equiv b \\pmod{n}$', 'n divides $a - b$'], ['Operations', 'congruences may be added, subtracted, multiplied and raised to powers']], note: 'Days of the week: modulo 7. 12-hour clock: modulo 12. 24-hour clock: modulo 24.' },
      { h: 'Arithmetic progression', head: ['Quantity', 'Formula'], rows: [['nth term', '$t_{n} = a + (n - 1)d$'], ['Number of terms', '$n = \\frac{l - a}{d} + 1$'], ['a, b, c in A.P.', '$2b = a + c$'], ['Three terms', '$a - d,\\ a,\\ a + d$'], ['Sum of n terms', '$S_{n} = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$'], ['Term from sums', '$t_{n} = S_{n} - S_{n - 1}$']] },
      { h: 'Geometric progression', head: ['Quantity', 'Formula'], rows: [['nth term', '$t_{n} = ar^{n - 1}$'], ['a, b, c in G.P.', '$b^{2} = ac$'], ['Three terms', '$\\frac{a}{r},\\ a,\\ ar$'], ['Sum of n terms', '$S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$, $r \\neq 1$; $S_{n} = na$ if $r = 1$'], ['Sum to infinity', '$S_{\\infty} = \\frac{a}{1 - r}$, $-1 \\lt r \\lt 1$']], note: '$k + kk + kkk + \\cdots$ to n terms $= \\frac{k}{9}\\left[\\frac{10(10^{n} - 1)}{9} - n\\right]$.' },
      { h: 'Special series', head: ['Series', 'Sum'], rows: [['$1 + 2 + \\cdots + n$', '$\\frac{n(n + 1)}{2}$'], ['$1 + 3 + \\cdots + (2n - 1)$', '$n^{2}$'], ['$1^{2} + 2^{2} + \\cdots + n^{2}$', '$\\frac{n(n + 1)(2n + 1)}{6}$'], ['$1^{3} + 2^{3} + \\cdots + n^{3}$', '$\\left[\\frac{n(n + 1)}{2}\\right]^{2}$']] }
    ],
    labs: [
      {
        id: 'hcf', icon: '➗', title: 'Division lemma, HCF and LCM', type: 'calc',
        desc: 'Fresh numbers every time: write $a = bq + r$, find the HCF of two or three numbers by Euclid’s algorithm, or the LCM from prime factors.',
        gens: [
          { name: 'Quotient and remainder', gen: function (R) {
            var b = R.int(3, 25), a = R.int(-300, 999); if (a === 0) a = 137;
            var q = Math.floor(a / b), r = a - b * q;
            return { q: 'Use Euclid’s division lemma to write $a = bq + r$ with $0 \\leq r \\lt b$, for $a = ' + a + '$ and $b = ' + b + '$. Enter the remainder r.', ans: r, tol: 0,
              steps: (a < 0 ? 'a is negative, so take the quotient low enough that the remainder is not negative. ' : '') + 'The largest multiple of ' + b + ' that does not exceed ' + a + ' is $' + b + ' \\times ' + br(q) + ' = ' + (b * q) + '$.<br>$r = ' + a + ' - ' + br(b * q) + ' = ' + r + '$, and $0 \\leq ' + r + ' \\lt ' + b + '$ ✓<br>So $' + a + ' = ' + b + ' \\times ' + br(q) + ' + ' + r + '$: q = ' + q + ', r = ' + r + '.' };
          } },
          { name: 'HCF of two numbers', gen: function (R) {
            var h = R.int(2, 45), m, n, t = 0;
            do { m = R.int(7, 60); n = R.int(4, 50); t++; } while ((m <= n || gcd(m, n) !== 1) && t < 60);
            if (m <= n || gcd(m, n) !== 1) { m = 23; n = 17; }
            var a = h * m, b = h * n, E = euc(a, b);
            return { q: 'Use Euclid’s division algorithm to find the HCF of ' + a + ' and ' + b + '.', ans: E.h, tol: 0,
              steps: E.lines.join('<br>') + '<br>The remainder is now 0, so the HCF is the last divisor: <b>' + E.h + '</b>. Check: $' + a + ' = ' + E.h + ' \\times ' + (a / E.h) + '$ and $' + b + ' = ' + E.h + ' \\times ' + (b / E.h) + '$.' };
          } },
          { name: 'HCF of three numbers', gen: function (R) {
            var h = R.int(2, 30), m1, m2, m3, t = 0;
            do { m1 = R.int(3, 40); m2 = R.int(3, 40); m3 = R.int(3, 40); t++; } while ((gcd(gcd(m1, m2), m3) !== 1 || m1 === m2 || m2 === m3 || m1 === m3) && t < 60);
            if (gcd(gcd(m1, m2), m3) !== 1 || m1 === m2 || m2 === m3 || m1 === m3) { m1 = 23; m2 = 25; m3 = 31; }
            var x = h * m1, y = h * m2, z = h * m3, E1 = euc(x, y), E2 = euc(E1.h, z);
            return { q: 'Find the HCF of ' + x + ', ' + y + ' and ' + z + ' using Euclid’s division algorithm.', ans: E2.h, tol: 0,
              steps: '<b>Step 1: HCF(' + x + ', ' + y + ').</b><br>' + E1.lines.join('<br>') + '<br>So HCF(' + x + ', ' + y + ') = ' + E1.h + '.<br><b>Step 2: HCF(' + E1.h + ', ' + z + ').</b><br>' + E2.lines.join('<br>') + '<br>So the HCF of all three numbers is <b>' + E2.h + '</b>.' };
          } },
          { name: 'LCM from prime factors', gen: function (R) {
            var P = [2, 3, 5, 7, 11], a, b, t = 0;
            function mk() { var n = 1; P.forEach(function (p) { var e = R.int(0, p < 5 ? 3 : 1); n *= Math.pow(p, e); }); return n; }
            do { a = mk(); b = mk(); t++; } while ((a < 12 || b < 12 || a === b || a > 6000 || b > 6000) && t < 80);
            if (a < 12 || b < 12 || a === b || a > 6000 || b > 6000) { a = 1260; b = 7920; }
            var g = gcd(a, b), l = a / g * b;
            return { q: 'Write ' + a + ' and ' + b + ' as products of primes and find their LCM.', ans: l, tol: 0,
              steps: '$' + a + ' = ' + texf(fac(a)) + '$ and $' + b + ' = ' + texf(fac(b)) + '$.<br>LCM: every prime with its largest power: $' + texf(fac(l)) + ' = ' + l + '$.<br>HCF: common primes with smallest powers: $' + (g > 1 ? texf(fac(g)) + ' = ' : '') + g + '$. Check: $' + g + ' \\times ' + l + ' = ' + (g * l) + ' = ' + a + ' \\times ' + b + '$ ✓' };
          } }
        ]
      },
      {
        id: 'modc', icon: '🕒', title: 'Congruences, clocks and calendars', type: 'calc',
        desc: 'Remainders of big powers, linear congruences, days of the week and the 24-hour clock, with fresh numbers and full working.',
        gens: [
          { name: 'Remainder of a power', gen: function (R) {
            var n = R.pick([5, 7, 11, 13]), b = R.int(2, 15), e = R.int(20, 150);
            if (b % n === 0) b++;
            var b0 = md(b, n), pw = [], v = 1, k = 0;
            do { v = (v * b0) % n; k++; pw.push('$' + b0 + '^{' + k + '} \\equiv ' + v + '$'); } while (v !== 1 && k < 20);
            var s = e % k, ans = 1; for (var i = 0; i < s; i++) ans = (ans * b0) % n;
            return { q: 'Find the remainder when $' + b + '^{' + e + '}$ is divided by ' + n + '.', ans: ans, tol: 0,
              steps: (b0 !== b ? '$' + b + ' \\equiv ' + b0 + ' \\pmod{' + n + '}$, so work with ' + b0 + '.<br>' : '') + 'Powers modulo ' + n + ': ' + pw.join(', ') + '.<br>So $' + b0 + '^{' + k + '} \\equiv 1 \\pmod{' + n + '}$. Divide the power: $' + e + ' = ' + k + ' \\times ' + Math.floor(e / k) + ' + ' + s + '$.<br>$' + b + '^{' + e + '} \\equiv (' + b0 + '^{' + k + '})^{' + Math.floor(e / k) + '} \\times ' + b0 + '^{' + s + '} \\equiv 1 \\times ' + b0 + '^{' + s + '} \\equiv ' + ans + ' \\pmod{' + n + '}$.<br>The remainder is <b>' + ans + '</b>.' };
          } },
          { name: 'Solve a linear congruence', gen: function (R) {
            var n = R.pick([5, 6, 7, 8, 9, 10, 11, 12, 13]), a, t = 0;
            do { a = R.int(2, n - 1); t++; } while (gcd(a, n) !== 1 && t < 40);
            if (gcd(a, n) !== 1 || a < 2) { n = 9; a = 4; }
            var c = R.int(1, n - 1), list = [], j = 0, x;
            while ((c + j * n) % a !== 0) { list.push(c + j * n); j++; }
            list.push(c + j * n); x = (c + j * n) / a;
            return { q: 'Find the least positive integer x such that $' + a + 'x \\equiv ' + c + ' \\pmod{' + n + '}$.', ans: x, tol: 0,
              steps: 'We need $' + a + 'x - ' + c + '$ to be a multiple of ' + n + ', so ' + a + 'x is one of ' + list.join(', ') + ', ... (add ' + n + ' each time).<br>The first of these divisible by ' + a + ' is ' + (c + j * n) + ', so $x = ' + (c + j * n) + ' \\div ' + a + ' = ' + x + '$.<br>Check: $' + a + ' \\times ' + x + ' - ' + c + ' = ' + (a * x - c) + ' = ' + n + ' \\times ' + ((a * x - c) / n) + '$ ✓<br>All solutions: $x = ' + n + 'k + ' + x + '$, $k \\in \\mathbb{Z}$; the least positive one is <b>' + x + '</b>.' };
          } },
          { name: 'Day of the week', gen: function (R) {
            var s = R.int(0, 6), N = R.int(20, 800), q = Math.floor(N / 7), r = N % 7, e = (s + r) % 7;
            return { q: 'Today is ' + DAYS[s] + '. What day of the week will it be ' + N + ' days from today? Enter the day as a number: Sunday 1, Monday 2, Tuesday 3, Wednesday 4, Thursday 5, Friday 6, Saturday 7.', ans: e + 1, tol: 0,
              steps: 'Days repeat every 7, so work modulo 7: $' + N + ' = 7 \\times ' + q + ' + ' + r + '$, so $' + N + ' \\equiv ' + r + ' \\pmod{7}$.<br>' + (r === 0 ? 'A whole number of weeks: the same day, ' + DAYS[s] + '.' : 'Count ' + r + ' day' + (r > 1 ? 's' : '') + ' on from ' + DAYS[s] + ' (do not count today): ' + DAYS[e] + '.') + '<br>The answer is <b>' + DAYS[e] + '</b>, number ' + (e + 1) + '.' };
          } },
          { name: '24-hour clock', gen: function (R) {
            var h = R.int(0, 23), H = R.int(30, 500), q = Math.floor(H / 24), r = H % 24, e = (h + r) % 24, days = Math.floor((h + H) / 24);
            return { q: 'A 24-hour clock shows ' + (h < 10 ? '0' : '') + h + ':00 hours. What hour will it show ' + H + ' hours later? Enter the hour as a number from 0 to 23.', ans: e, tol: 0,
              steps: 'Work modulo 24: $' + H + ' = 24 \\times ' + q + ' + ' + r + '$, so $' + H + ' \\equiv ' + r + ' \\pmod{24}$.<br>$' + h + ' + ' + r + ' = ' + (h + r) + '$' + (h + r >= 24 ? ' and $' + (h + r) + ' - 24 = ' + e + '$' : '') + '.<br>The clock shows <b>' + (e < 10 ? '0' : '') + e + ':00 hours</b>, ' + days + ' day' + (days === 1 ? '' : 's') + ' later.' };
          } }
        ]
      },
      {
        id: 'apc', icon: '🪜', title: 'A.P. drills: terms and sums', type: 'calc',
        desc: 'Find a term, which term a number is, the sum of n terms, the sum of multiples in a range, or three terms in A.P. from their sum and product.',
        gens: [
          { name: 'nth term', gen: function (R) {
            var a = R.int(-20, 40), d = R.int(-9, 9) || 3, n = R.int(10, 45), t = a + (n - 1) * d;
            return { q: 'Find the ' + n + 'th term of the A.P. ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ...', ans: t, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + (a + d) + ' - ' + br(a) + ' = ' + d + '$.<br>$t_{' + n + '} = a + (n - 1)d = ' + a + ' + ' + (n - 1) + ' \\times ' + br(d) + ' = ' + a + ' + ' + br((n - 1) * d) + ' = ' + t + '$.' };
          } },
          { name: 'Which term?', gen: function (R) {
            var a = R.int(-15, 30), d = R.int(-8, 9) || 4, n = R.int(8, 60), l = a + (n - 1) * d;
            return { q: 'Which term of the A.P. ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ... is ' + l + '?', ans: n, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$. Let $t_{n} = ' + l + '$.<br>$' + a + ' + (n - 1) \\times ' + br(d) + ' = ' + l + '$, so $(n - 1) \\times ' + br(d) + ' = ' + (l - a) + '$ and $n - 1 = ' + (n - 1) + '$.<br>$n = ' + n + '$, a natural number, so ' + l + ' is the <b>' + n + 'th term</b>.' };
          } },
          { name: 'Sum of n terms', gen: function (R) {
            var a = R.int(-15, 40), d = R.int(-6, 9) || 2, n = R.int(8, 40), S = n * (2 * a + (n - 1) * d) / 2;
            return { q: 'Find the sum of the first ' + n + ' terms of the A.P. ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ...', ans: S, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$, $n = ' + n + '$.<br>$S_{' + n + '} = \\frac{n}{2}[2a + (n - 1)d] = \\frac{' + n + '}{2}[' + (2 * a) + ' + ' + (n - 1) + ' \\times ' + br(d) + '] = \\frac{' + n + '}{2} \\times ' + br(2 * a + (n - 1) * d) + ' = ' + S + '$.' };
          } },
          { name: 'Sum of multiples in a range', gen: function (R) {
            var k = R.int(3, 13), lo = R.int(10, 200), hi = lo + R.int(100, 900), f = Math.ceil(lo / k) * k, l = Math.floor(hi / k) * k, n = (l - f) / k + 1, S = n * (f + l) / 2;
            return { q: 'Find the sum of all the natural numbers from ' + lo + ' to ' + hi + ' (both included) that are divisible by ' + k + '.', ans: S, tol: 0,
              steps: 'The first such number is ' + f + ' and the last is ' + l + '. They form an A.P. with $d = ' + k + '$.<br>$n = \\frac{' + l + ' - ' + f + '}{' + k + '} + 1 = ' + (n - 1) + ' + 1 = ' + n + '$.<br>$S_{' + n + '} = \\frac{' + n + '}{2}(' + f + ' + ' + l + ') = ' + S + '$.' };
          } },
          { name: 'Three terms in A.P.', gen: function (R) {
            var a = R.int(2, 15), d = R.int(1, 9); if (d === a) d = a + 1;
            var S = 3 * a, P = a * (a * a - d * d);
            return { q: 'Three numbers in A.P. have sum ' + S + ' and product ' + P + '. Find the largest of the three numbers.', ans: a + d, tol: 0,
              steps: 'Let the numbers be $a - d$, $a$, $a + d$.<br>Sum: $3a = ' + S + '$, so $a = ' + a + '$.<br>Product: $' + a + '(' + a + '^{2} - d^{2}) = ' + P + '$, so $' + (a * a) + ' - d^{2} = ' + (P / a) + '$ and $d^{2} = ' + (d * d) + '$, $d = \\pm ' + d + '$.<br>The numbers are ' + (a - d) + ', ' + a + ', ' + (a + d) + ' (in either order). The largest is <b>' + (a + d) + '</b>.' };
          } }
        ]
      },
      {
        id: 'gpc', icon: '♾️', title: 'G.P. and special series drills', type: 'calc',
        desc: 'Terms and sums of a G.P., sums to infinity, recurring decimals, series like 5 + 55 + 555 + ⋯, and the special series.',
        gens: [
          { name: 'nth term of a G.P.', gen: function (R) {
            var a = R.pick([1, 2, 3, 4, 5, -2, -3]), r = R.pick([2, 3, -2, -3, 4]), n = R.int(4, 8), t = a * Math.pow(r, n - 1);
            return { q: 'Find the ' + n + 'th term of the G.P. ' + a + ', ' + (a * r) + ', ' + (a * r * r) + ', ...', ans: t, tol: 0,
              steps: '$a = ' + a + '$, $r = \\frac{' + (a * r) + '}{' + a + '} = ' + r + '$.<br>$t_{' + n + '} = ar^{n - 1} = ' + a + ' \\times ' + br(r) + '^{' + (n - 1) + '} = ' + a + ' \\times ' + br(Math.pow(r, n - 1)) + ' = ' + t + '$.' };
          } },
          { name: 'Sum of n terms of a G.P.', gen: function (R) {
            var a = R.int(1, 9), r = R.int(2, 4), n = R.int(3, 8), S = a * (Math.pow(r, n) - 1) / (r - 1);
            return { q: 'Find the sum of the first ' + n + ' terms of the G.P. ' + a + ', ' + (a * r) + ', ' + (a * r * r) + ', ...', ans: S, tol: 0,
              steps: '$a = ' + a + '$, $r = ' + r + '$, $n = ' + n + '$.<br>$S_{' + n + '} = \\frac{a(r^{n} - 1)}{r - 1} = \\frac{' + a + '(' + r + '^{' + n + '} - 1)}{' + r + ' - 1} = \\frac{' + a + ' \\times ' + (Math.pow(r, n) - 1) + '}{' + (r - 1) + '} = ' + S + '$.' };
          } },
          { name: 'Sum to infinity', gen: function (R) {
            var pr = R.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [-2, 3], [1, 5], [2, 5], [-1, 4]]), p = pr[0], q = pr[1];
            var a = q * R.int(1, 12), S = a * q / (q - p);
            return { q: 'Find the sum to infinity of the G.P. with first term ' + a + ' and common ratio $' + frac(p, q) + '$. (A fraction such as 27/2 is fine.)', ans: S, tol: 0.002, dp: 3,
              steps: '$-1 \\lt ' + frac(p, q) + ' \\lt 1$, so the sum to infinity exists.<br>$S_{\\infty} = \\frac{a}{1 - r} = \\frac{' + a + '}{1 - ' + (p < 0 ? '(' + frac(p, q) + ')' : frac(p, q)) + '} = \\frac{' + a + '}{' + frac(q - p, q) + '} = ' + frac(a * q, q - p) + '$' + (Number.isInteger(S) ? '.' : ' $\\approx ' + fx(S, 3) + '$.') };
          } },
          { name: 'Recurring decimal', gen: function (R) {
            var ab; do { ab = R.int(10, 98); } while (ab % 11 === 0);
            return { q: 'Write $0.\\overline{' + ab + '}$ (that is, 0.' + ab + ab + ab + '...) as a fraction in its lowest terms. Enter it as p/q.', ans: ab / 99, tol: 0.0005, dp: 4,
              steps: '$0.\\overline{' + ab + '} = \\frac{' + ab + '}{100} + \\frac{' + ab + '}{100^{2}} + \\cdots$, a G.P. with $a = \\frac{' + ab + '}{100}$ and $r = \\frac{1}{100}$.<br>$S_{\\infty} = \\frac{' + ab + '/100}{1 - 1/100} = \\frac{' + ab + '}{99}' + (gcd(ab, 99) > 1 ? ' = ' + frac(ab, 99) : '') + '$.' };
          } },
          { name: 'Special series', gen: function (R) {
            var kind = R.pick(['n', 'odd', 'sq', 'cube', 'sqm']), n = R.int(10, 40), v, q, st;
            if (kind === 'n') { v = n * (n + 1) / 2; q = 'Find $1 + 2 + 3 + \\cdots + ' + n + '$.'; st = '$\\frac{n(n + 1)}{2} = \\frac{' + n + ' \\times ' + (n + 1) + '}{2} = ' + v + '$.'; }
            else if (kind === 'odd') { v = n * n; q = 'Find $1 + 3 + 5 + \\cdots + ' + (2 * n - 1) + '$.'; st = 'Last term $2n - 1 = ' + (2 * n - 1) + '$, so $n = ' + n + '$.<br>Sum of the first n odd numbers $= n^{2} = ' + n + '^{2} = ' + v + '$.'; }
            else if (kind === 'sq') { n = R.int(8, 30); v = n * (n + 1) * (2 * n + 1) / 6; q = 'Find $1^{2} + 2^{2} + \\cdots + ' + n + '^{2}$.'; st = '$\\frac{n(n + 1)(2n + 1)}{6} = \\frac{' + n + ' \\times ' + (n + 1) + ' \\times ' + (2 * n + 1) + '}{6} = ' + v + '$.'; }
            else if (kind === 'cube') { n = R.int(5, 25); v = Math.pow(n * (n + 1) / 2, 2); q = 'Find $1^{3} + 2^{3} + \\cdots + ' + n + '^{3}$.'; st = '$\\left[\\frac{n(n + 1)}{2}\\right]^{2} = \\left[\\frac{' + n + ' \\times ' + (n + 1) + '}{2}\\right]^{2} = ' + (n * (n + 1) / 2) + '^{2} = ' + v + '$.'; }
            else { var m = R.int(5, 15); n = m + R.int(5, 15); var A = n * (n + 1) * (2 * n + 1) / 6, B = (m - 1) * m * (2 * m - 1) / 6; v = A - B; q = 'Find $' + m + '^{2} + ' + (m + 1) + '^{2} + \\cdots + ' + n + '^{2}$.'; st = 'Subtract two full sums: $\\sum_{k=1}^{' + n + '} k^{2} - \\sum_{k=1}^{' + (m - 1) + '} k^{2}$.<br>$\\frac{' + n + ' \\times ' + (n + 1) + ' \\times ' + (2 * n + 1) + '}{6} = ' + A + '$ and $\\frac{' + (m - 1) + ' \\times ' + m + ' \\times ' + (2 * m - 1) + '}{6} = ' + B + '$.<br>Sum $= ' + A + ' - ' + B + ' = ' + v + '$.'; }
            return { q: q, ans: v, tol: 0, steps: st };
          } },
          { name: 'k + kk + kkk + ⋯', gen: function (R) {
            var k = R.int(1, 9), n = R.int(3, 7), terms = [], s = 0, rep = 0;
            for (var i = 1; i <= n; i++) { rep = rep * 10 + k; terms.push(rep); s += rep; }
            var tens = (Math.pow(10, n + 1) - 10) / 9;
            return { q: 'Find the sum of the first ' + n + ' terms of $' + terms.slice(0, 3).join(' + ') + ' + \\cdots$', ans: s, tol: 0,
              steps: '$S_{n} = \\frac{' + k + '}{9}(9 + 99 + 999 + \\cdots) = \\frac{' + k + '}{9}\\left[\\frac{10(10^{n} - 1)}{9} - n\\right]$.<br>For $n = ' + n + '$: $\\frac{10(10^{' + n + '} - 1)}{9} = ' + tens + '$, so $S_{' + n + '} = \\frac{' + k + '}{9}(' + tens + ' - ' + n + ') = \\frac{' + k + ' \\times ' + (tens - n) + '}{9} = ' + s + '$.<br>Check by adding: ' + terms.join(' + ') + ' = ' + s + ' ✓' };
          } }
        ]
      },
      {
        id: 'kind', icon: '🗂️', title: 'A.P., G.P. or neither?', type: 'sort',
        desc: 'Test each sequence: equal differences make an A.P., equal ratios make a G.P.',
        cats: ['A.P.', 'G.P.', 'Neither'],
        items: [
          ['3, 7, 11, 15, ...', 0, 'Every difference is 4, so it is an A.P. with $d = 4$.'],
          ['2, 6, 18, 54, ...', 1, 'Every ratio is 3, so it is a G.P. with $r = 3$.'],
          ['1, 4, 9, 16, ...', 2, 'The differences are 3, 5, 7 and the ratios 4, 2.25, ...: neither is constant.'],
          ['$\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\ldots$', 1, 'Each term is half the one before: a G.P. with $r = \\frac{1}{2}$.'],
          ['10, 7, 4, 1, ...', 0, 'Every difference is $-3$: an A.P. with a negative common difference.'],
          ['1, 1, 2, 3, 5, 8, ...', 2, 'Each term is the sum of the two before it; the differences 0, 1, 1, 2, 3 are not constant and neither are the ratios.'],
          ['$\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\sqrt{32}, \\ldots$', 0, 'This is $\\sqrt{2}, 2\\sqrt{2}, 3\\sqrt{2}, 4\\sqrt{2}$: an A.P. with $d = \\sqrt{2}$.'],
          ['5, $-10$, 20, $-40$, ...', 1, 'Every ratio is $-2$: a G.P. whose terms alternate in sign.'],
          ['$a_{n} = 3n - 5$', 0, '$a_{n + 1} - a_{n} = 3$ for every n, so it is an A.P. with $d = 3$.'],
          ['$a_{n} = 4 \\times 3^{n}$', 1, '$\\frac{a_{n + 1}}{a_{n}} = 3$ for every n, so it is a G.P. with $r = 3$.'],
          ['$a_{n} = n^{2} + 1$', 2, 'The terms 2, 5, 10, 17 have differences 3, 5, 7: not constant, and the ratios are not constant either.'],
          ['$\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$', 2, 'Differences $-\\frac{1}{6}, -\\frac{1}{12}$ and ratios $\\frac{2}{3}, \\frac{3}{4}$ both change.'],
          ['0.3, 0.03, 0.003, ...', 1, 'Each term is one tenth of the one before: a G.P. with $r = \\frac{1}{10}$.'],
          ['1, $-1$, 1, $-1$, ...', 1, 'Every ratio is $-1$: a G.P. (the differences $-2, 2, -2$ are not constant).']
        ]
      },
      {
        id: 'seqplot', icon: '📈', title: 'A.P. and G.P. explorer', type: 'custom',
        desc: 'Choose an A.P. or a G.P. and move its first term, common difference or ratio. See the terms and the running totals on a graph, and watch a G.P. with $-1 \\lt r \\lt 1$ settle on its sum to infinity.',
        html: function (S) {
          if (!S.kind) { S.kind = 'gp'; S.a = 8; S.d = 3; S.r = 0.5; S.n = 10; }
          var sl = function (k, lab, min, max, step) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          return '<div class="oc-ctl"><label>Progression</label><button type="button" class="oc-pill" data-act="kind:ap" aria-pressed="' + (S.kind === 'ap') + '">A.P.</button><button type="button" class="oc-pill" data-act="kind:gp" aria-pressed="' + (S.kind === 'gp') + '">G.P.</button></div>' +
            sl('a', 'First term a', -10, 10, 1) + (S.kind === 'ap' ? sl('d', 'Common difference d', -5, 5, 1) : sl('r', 'Common ratio r', -2, 2, 0.1)) + sl('n', 'Number of terms n', 2, 15, 1) +
            '<p class="oc-small">Orange dots: the terms $t_{k}$. Navy dots: the running totals $S_{k}$.</p>' +
            '<canvas id="u2cv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;margin-top:10px"></canvas><div id="u2out" class="oc-out" style="margin-top:10px"></div>';
        },
        update: function (S, api) {
          var o = api.$('#u2out'); if (!o) return;
          var a = +S.a, n = Math.max(2, Math.round(+S.n)), ap = S.kind === 'ap', d = Math.round(+S.d), r = Math.round(+S.r * 10) / 10;
          var T = [], Ssum = [], run = 0, k, v;
          var tx = function (x) { return String(+x.toFixed(4)); };
          if (!ap && (a === 0 || r === 0)) {
            o.innerHTML = '<p style="color:var(--ink)"><b>This is not a G.P.</b> A geometric progression needs a non-zero first term and a non-zero common ratio. Move ' + (a === 0 ? 'a' : 'r') + ' away from 0.</p>';
            api.plot('u2cv', { x: [0, n + 1], y: [-5, 5] });
            return;
          }
          for (k = 1; k <= n; k++) { v = ap ? a + (k - 1) * d : a * Math.pow(r, k - 1); T.push(v); run += v; Ssum.push(run); }
          var inf = !ap && Math.abs(r) < 1 ? a / (1 - r) : null, all = T.concat(Ssum).concat(inf == null ? [] : [inf]).concat([0]);
          var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), pad = (hi - lo) * 0.08 + 0.5;
          var pts = [];
          T.forEach(function (y, i) { pts.push({ x: i + 1, y: y, col: '#FF6B0A' }); });
          Ssum.forEach(function (y, i) { pts.push({ x: i + 1, y: y, col: '#0E3A8A', r: 3.5 }); });
          api.plot('u2cv', { x: [0, n + 1], y: [lo - pad, hi + pad], pts: pts, segs: inf == null ? [] : [{ x1: 0, y1: inf, x2: n + 1, y2: inf, col: '#5A6278', dash: [6, 4] }] });
          var list = T.slice(0, 6).map(tx).join(', ') + (n > 6 ? ', ...' : ''), last = T[n - 1], Sn = Ssum[n - 1], h;
          if (ap) {
            h = '<div class="oc-eq">' + list + '</div><p style="color:var(--ink)">A.P. with $a = ' + a + '$, $d = ' + d + '$. The terms ' + (d > 0 ? 'climb by ' + d + ' each time' : d < 0 ? 'fall by ' + (-d) + ' each time' : 'stay the same') + ', so the orange dots lie on a straight line.</p>' +
              '<p style="color:var(--ink)">$t_{' + n + '} = a + (n - 1)d = ' + a + ' + ' + (n - 1) + ' \\times ' + br(d) + ' = ' + last + '$</p>' +
              '<p style="color:var(--ink)">$S_{' + n + '} = \\frac{n}{2}[2a + (n - 1)d] = \\frac{' + n + '}{2}[' + (2 * a) + ' + ' + (n - 1) + ' \\times ' + br(d) + '] = ' + Sn + '$</p>';
          } else {
            h = '<div class="oc-eq">' + list + '</div><p style="color:var(--ink)">G.P. with $a = ' + a + '$, $r = ' + tx(r) + '$. ' + (r < 0 ? 'The ratio is negative, so the terms alternate in sign. ' : '') + (Math.abs(r) < 1 ? 'Since $-1 \\lt r \\lt 1$ the terms shrink towards 0.' : Math.abs(r) > 1 ? 'Since the size of r is more than 1, the terms grow in size.' : 'With $r = ' + tx(r) + '$ the terms keep the same size.') + '</p>' +
              '<p style="color:var(--ink)">$t_{' + n + '} = ar^{n - 1} = ' + a + ' \\times ' + br(+tx(r)) + '^{' + (n - 1) + '} \\approx ' + tx(last) + '$</p>' +
              (r === 1 ? '<p style="color:var(--ink)">$r = 1$, so $S_{' + n + '} = na = ' + (n * a) + '$.</p>' : '<p style="color:var(--ink)">$S_{' + n + '} = \\frac{a(r^{n} - 1)}{r - 1} \\approx ' + tx(Sn) + '$</p>') +
              (inf != null ? '<p style="color:var(--ink)"><b>Sum to infinity:</b> $S_{\\infty} = \\frac{a}{1 - r} = \\frac{' + a + '}{' + tx(1 - r) + '} \\approx ' + tx(inf) + '$ (the grey dashed line). The navy dots creep closer to it as n grows.</p>' : '<p class="oc-small">Here r is not between $-1$ and 1, so there is no sum to infinity: the running totals do not settle on a value.</p>');
          }
          o.innerHTML = h;
        },
        act: function (a, S) { if (a.indexOf('kind:') === 0) S.kind = a.slice(5); }
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'By Euclid’s division lemma, for positive integers a and b there are unique integers q and r with $a = bq + r$, where', o: ['$1 \\lt r \\lt b$', '$0 \\lt r \\lt b$', '$0 \\leq r \\lt b$', '$0 \\lt r \\leq b$'], a: 2, why: 'The remainder can be 0 (when b divides a) but must be less than the divisor b, so $0 \\leq r \\lt b$.', topic: 'euclid' },
      { t: 'MCQ', q: 'When a positive integer is divided by 8 the remainder is 5. The remainder when 3 times the number is divided by 8 is', o: ['5', '7', '15', '3'], a: 1, why: 'The number is $8q + 5$, so 3 times it is $24q + 15 = 8(3q + 1) + 7$. The remainder is 7 (15 is not allowed, as it is more than 8).', topic: 'euclid' },
      { t: 'MCQ', q: 'Using Euclid’s division algorithm, the HCF of 144 and 252 is', o: ['36', '72', '12', '18'], a: 0, why: '$252 = 144 \\times 1 + 108$, $144 = 108 \\times 1 + 36$, $108 = 36 \\times 3 + 0$. The last non-zero remainder is 36.', topic: 'euclid' },
      { t: 'MCQ', q: 'The remainder when $-29$ is divided by 6 is', o: ['$-5$', '5', '1', '$-1$'], a: 2, why: '$-29 = 6 \\times (-5) + 1$, and $0 \\leq 1 \\lt 6$. A remainder is never negative.', topic: 'euclid' },
      { t: 'MCQ', q: 'If $2^{a} \\times 3^{b} \\times 5^{c} = 5400$, then $a + b + c$ is', o: ['7', '9', '6', '8'], a: 3, why: '$5400 = 54 \\times 100 = (2 \\times 3^{3}) \\times (2^{2} \\times 5^{2}) = 2^{3} \\times 3^{3} \\times 5^{2}$, so $a + b + c = 3 + 3 + 2 = 8$.', topic: 'fta' },
      { t: 'MCQ', q: 'For some natural number n, which of these can end with the digit 0?', o: ['$4^{n}$', '$9^{n}$', '$15^{n}$', '$20^{n}$'], a: 3, why: 'A number ends in 0 only if both 2 and 5 are prime factors. $20^{n} = 2^{2n} \\times 5^{n}$ has both; $4^{n}$ has no 5, $9^{n}$ has neither and $15^{n}$ has no 2.', topic: 'fta' },
      { t: 'MCQ', q: 'The HCF of $2^{3} \\times 3^{2} \\times 5$ and $2^{2} \\times 3^{3} \\times 7$ is', o: ['36', '72', '180', '7560'], a: 0, why: 'Common primes with the smallest powers: $2^{2} \\times 3^{2} = 36$. (7560 is the LCM, $2^{3} \\times 3^{3} \\times 5 \\times 7$.)', topic: 'fta' },
      { t: 'MCQ', q: 'The remainder when $2^{50}$ is divided by 7 is', o: ['1', '2', '4', '6'], a: 2, why: '$2^{3} = 8 \\equiv 1 \\pmod{7}$ and $50 = 3 \\times 16 + 2$, so $2^{50} \\equiv 1^{16} \\times 2^{2} = 4 \\pmod{7}$.', topic: 'mod' },
      { t: 'MCQ', q: 'Which of the following is true?', o: ['$45 \\equiv 4 \\pmod{8}$', '$-7 \\equiv 2 \\pmod{5}$', '$64 \\equiv 2 \\pmod{9}$', '$23 \\equiv 5 \\pmod{6}$'], a: 3, why: '$23 - 5 = 18 = 6 \\times 3$. The others fail: $45 - 4 = 41$, $-7 - 2 = -9$ and $64 - 2 = 62$ are not multiples of 8, 5 and 9.', topic: 'mod' },
      { t: 'MCQ', q: 'Today is Friday. The day of the week 100 days from today is', o: ['Saturday', 'Sunday', 'Monday', 'Friday'], a: 1, why: '$100 = 7 \\times 14 + 2$, so it is 2 days after Friday: Sunday.', topic: 'mod' },
      { t: 'MCQ', q: 'The least positive integer x with $3x \\equiv 5 \\pmod{7}$ is', o: ['2', '3', '4', '5'], a: 2, why: '$3 \\times 4 - 5 = 7$, a multiple of 7. Smaller values give $3x \\equiv 3, 6, 2 \\pmod{7}$, not 5.', topic: 'mod' },
      { t: 'MCQ', q: 'The 15th term of the A.P. 4, 9, 14, ... is', o: ['74', '79', '69', '70'], a: 0, why: '$t_{15} = 4 + 14 \\times 5 = 74$. Using $a + nd$ by mistake gives 79.', topic: 'ap' },
      { t: 'MCQ', q: 'If $k + 1$, $3k - 1$ and $4k + 1$ are three consecutive terms of an A.P., then k is', o: ['2', '3', '4', '6'], a: 2, why: '$2(3k - 1) = (k + 1) + (4k + 1)$ gives $6k - 2 = 5k + 2$, so $k = 4$. The terms are 5, 11, 17.', topic: 'ap' },
      { t: 'MCQ', q: 'The number of terms in the A.P. 7, 13, 19, ..., 205 is', o: ['33', '34', '35', '32'], a: 1, why: '$n = \\frac{205 - 7}{6} + 1 = 33 + 1 = 34$.', topic: 'ap' },
      { t: 'MCQ', q: 'The sum of the first 20 terms of the A.P. 3, 7, 11, ... is', o: ['800', '840', '780', '820'], a: 3, why: '$S_{20} = \\frac{20}{2}[2 \\times 3 + 19 \\times 4] = 10 \\times 82 = 820$.', topic: 'apsum' },
      { t: 'MCQ', q: 'If the sum of the first n terms of an A.P. is $S_{n} = 2n^{2} + 3n$, its 5th term is', o: ['65', '21', '19', '23'], a: 1, why: '$t_{5} = S_{5} - S_{4} = (50 + 15) - (32 + 12) = 65 - 44 = 21$.', topic: 'apsum' },
      { t: 'MCQ', q: 'The 6th term of the G.P. 2, $-6$, 18, ... is', o: ['$-486$', '486', '$-1458$', '162'], a: 0, why: '$r = -3$, so $t_{6} = 2 \\times (-3)^{5} = 2 \\times (-243) = -486$.', topic: 'gp' },
      { t: 'MCQ', q: 'If 4, x, 25 are in G.P. and x is positive, then x is', o: ['14.5', '$\\sqrt{29}$', '20', '10'], a: 3, why: 'In a G.P. the middle term squared equals the product of the outer terms: $x^{2} = 4 \\times 25 = 100$, so $x = 10$. (14.5 would make them an A.P.)', topic: 'gp' },
      { t: 'MCQ', q: 'The sum to infinity of $12 + 4 + \\frac{4}{3} + \\cdots$ is', o: ['16', '18', '24', '36'], a: 1, why: '$a = 12$, $r = \\frac{1}{3}$, so $S_{\\infty} = \\frac{12}{1 - \\frac{1}{3}} = \\frac{12}{\\frac{2}{3}} = 18$.', topic: 'gpsum' },
      { t: 'MCQ', q: 'The recurring decimal $0.\\overline{45}$ as a fraction is', o: ['$\\frac{9}{20}$', '$\\frac{4}{9}$', '$\\frac{5}{11}$', '$\\frac{1}{2}$'], a: 2, why: '$0.\\overline{45} = \\frac{45/100}{1 - 1/100} = \\frac{45}{99} = \\frac{5}{11}$. ($\\frac{9}{20} = 0.45$ exactly, which does not recur.)', topic: 'gpsum' },
      { t: 'MCQ', q: 'The sum $1 + 2 + 4 + 8 + \\cdots + 512$ is', o: ['1023', '1024', '511', '2047'], a: 0, why: 'A G.P. with $a = 1$, $r = 2$ and $512 = 2^{9}$, so there are 10 terms: $S_{10} = \\frac{2^{10} - 1}{2 - 1} = 1023$.', topic: 'gpsum' },
      { t: 'MCQ', q: 'The value of $1^{3} + 2^{3} + \\cdots + 10^{3}$ is', o: ['385', '55', '2025', '3025'], a: 3, why: '$\\left[\\frac{10 \\times 11}{2}\\right]^{2} = 55^{2} = 3025$. (385 is the sum of the squares and 55 the sum of the numbers.)', topic: 'special' },
      { t: 'MCQ', q: 'The sum of the first 25 odd natural numbers is', o: ['600', '625', '650', '676'], a: 1, why: 'The sum of the first n odd numbers is $n^{2}$, so the sum is $25^{2} = 625$.', topic: 'special' },
      { t: 'MCQ', q: 'If $1 + 2 + 3 + \\cdots + k = 210$, then k is', o: ['20', '19', '21', '22'], a: 0, why: '$\\frac{k(k + 1)}{2} = 210$ gives $k^{2} + k - 420 = 0$, that is $(k + 21)(k - 20) = 0$, so $k = 20$.', topic: 'special' },
      { t: 'SA', m: 2, q: 'Use Euclid’s division algorithm to find the HCF of 1469 and 1808.', sol: '<p>Since $1808 \\gt 1469$, apply the division lemma to 1808 and 1469:</p><p>$1808 = 1469 \\times 1 + 339$</p><p>$1469 = 339 \\times 4 + 113$</p><p>$339 = 113 \\times 3 + 0$</p><p>The remainder is 0, so the last divisor is the HCF: <b>HCF(1469, 1808) = 113</b>.</p>', topic: 'euclid' },
      { t: 'SA', m: 2, q: 'Show that $12^{n}$ cannot end with the digit 0 for any natural number n.', sol: '<p>$12^{n} = (2^{2} \\times 3)^{n} = 2^{2n} \\times 3^{n}$.</p><p>A number ends with 0 only if it is divisible by 10, so its prime factors must include both 2 and 5.</p><p>By the Fundamental Theorem of Arithmetic this factorisation is unique, so the only primes in $12^{n}$ are 2 and 3; 5 is never a factor.</p><p>Hence $12^{n}$ can never end with the digit 0.</p>', topic: 'fta' },
      { t: 'SA', m: 2, q: 'Solve $5x \\equiv 3 \\pmod{8}$.', sol: '<p>$5x \\equiv 3 \\pmod{8}$ means $5x - 3$ is a multiple of 8, so 5x is one of $3, 11, 19, 27, 35, \\ldots$ (adding 8 each time).</p><p>The first of these divisible by 5 is 35, so $5x = 35$ and $x = 7$. Check: $5 \\times 7 - 3 = 32 = 8 \\times 4$ ✓</p><p>All solutions: $x \\equiv 7 \\pmod{8}$, that is $x = 8k + 7$, $k \\in \\mathbb{Z}$.</p>', topic: 'mod' },
      { t: 'SA', m: 2, q: 'A 24-hour clock shows 15:00 hours. What time will it show 1000 hours later?', sol: '<p>A 24-hour clock repeats every 24 hours, so work modulo 24.</p><p>$1000 = 24 \\times 41 + 16$, so $1000 \\equiv 16 \\pmod{24}$.</p><p>$15 + 16 = 31 \\equiv 7 \\pmod{24}$.</p><p>The clock will show <b>07:00 hours</b>. (Since $15 + 1000 = 1015 = 24 \\times 42 + 7$, this is 42 days later.)</p>', topic: 'mod' },
      { t: 'SA', m: 2, q: 'Is 302 a term of the A.P. 5, 11, 17, ...? Give a reason.', sol: '<p>$a = 5$, $d = 11 - 5 = 6$. Suppose $t_{n} = 302$.</p><p>$5 + (n - 1) \\times 6 = 302$, so $(n - 1) \\times 6 = 297$, $n - 1 = 49.5$ and $n = 50.5$.</p><p>n must be a natural number, so <b>302 is not a term</b> of this A.P. (Every term is 5 more than a multiple of 6, but $302 = 6 \\times 50 + 2$.)</p>', topic: 'ap' },
      { t: 'SA', m: 2, q: 'Find the sum $8 + 12 + 16 + \\cdots + 100$.', sol: '<p>This is an A.P. with $a = 8$, $d = 4$, $l = 100$.</p><p>Number of terms: $n = \\frac{l - a}{d} + 1 = \\frac{100 - 8}{4} + 1 = 23 + 1 = 24$.</p><p>$S_{24} = \\frac{n}{2}(a + l) = \\frac{24}{2}(8 + 100) = 12 \\times 108 = 1296$.</p>', topic: 'apsum' },
      { t: 'SA', m: 2, q: 'Find the 10th term of the G.P. $\\frac{1}{4}, -\\frac{1}{2}, 1, \\ldots$', sol: '<p>$a = \\frac{1}{4}$ and $r = \\frac{-1/2}{1/4} = -2$.</p><p>$t_{n} = ar^{n - 1}$, so $t_{10} = \\frac{1}{4} \\times (-2)^{9} = \\frac{1}{4} \\times (-512) = -128$.</p>', topic: 'gp' },
      { t: 'SA', m: 2, q: 'Find the value of $16^{2} + 17^{2} + \\cdots + 30^{2}$.', sol: '<p>$16^{2} + \\cdots + 30^{2} = \\sum_{k=1}^{30} k^{2} - \\sum_{k=1}^{15} k^{2}$.</p><p>$\\sum_{k=1}^{30} k^{2} = \\frac{30 \\times 31 \\times 61}{6} = 9455$ and $\\sum_{k=1}^{15} k^{2} = \\frac{15 \\times 16 \\times 31}{6} = 1240$.</p><p>So the sum is $9455 - 1240 = 8215$.</p>', topic: 'special' },
      { t: 'SA', m: 5, q: 'Find the HCF of 924, 1386 and 2156 using Euclid’s division algorithm.', sol: '<p><b>Step 1: HCF(1386, 924).</b></p><p>$1386 = 924 \\times 1 + 462$</p><p>$924 = 462 \\times 2 + 0$, so HCF(1386, 924) = 462.</p><p><b>Step 2: HCF(2156, 462).</b></p><p>$2156 = 462 \\times 4 + 308$</p><p>$462 = 308 \\times 1 + 154$</p><p>$308 = 154 \\times 2 + 0$, so HCF(2156, 462) = 154.</p><p>Since $\\text{HCF}(a, b, c) = \\text{HCF}(\\text{HCF}(a, b), c)$, <b>HCF(924, 1386, 2156) = 154</b>.</p><p>Check: $924 = 154 \\times 6$, $1386 = 154 \\times 9$, $2156 = 154 \\times 14$, and 6, 9, 14 have no common factor other than 1 ✓</p>', topic: 'euclid' },
      { t: 'SA', m: 5, q: 'Find the remainders when $2^{100}$ is divided by 3, by 5 and by 7. Hence, if today is Sunday, find the day of the week $2^{100}$ days from today.', sol: '<p><b>Modulo 3:</b> $2^{2} = 4 \\equiv 1 \\pmod{3}$, so $2^{100} = (2^{2})^{50} \\equiv 1^{50} = 1 \\pmod{3}$. Remainder <b>1</b>.</p><p><b>Modulo 5:</b> $2^{4} = 16 \\equiv 1 \\pmod{5}$, so $2^{100} = (2^{4})^{25} \\equiv 1 \\pmod{5}$. Remainder <b>1</b>.</p><p><b>Modulo 7:</b> $2^{3} = 8 \\equiv 1 \\pmod{7}$ and $100 = 3 \\times 33 + 1$, so $2^{100} = (2^{3})^{33} \\times 2 \\equiv 1 \\times 2 = 2 \\pmod{7}$. Remainder <b>2</b>.</p><p>(We used: if $a \\equiv b \\pmod{n}$ then $a^{k} \\equiv b^{k} \\pmod{n}$, and congruences can be multiplied.)</p><p><b>Day:</b> days repeat every 7 and $2^{100} \\equiv 2 \\pmod{7}$, so it is 2 days after Sunday: <b>Tuesday</b>.</p>', topic: 'mod' },
      { t: 'SA', m: 5, q: 'Three numbers are in A.P. Their sum is 21 and the sum of their squares is 165. Find the numbers.', sol: '<p>Let the numbers be $a - d$, $a$, $a + d$.</p><p>Sum: $(a - d) + a + (a + d) = 3a = 21$, so $a = 7$.</p><p>Sum of squares: $(7 - d)^{2} + 7^{2} + (7 + d)^{2} = 165$.</p><p>$49 - 14d + d^{2} + 49 + 49 + 14d + d^{2} = 165$, so $147 + 2d^{2} = 165$.</p><p>$2d^{2} = 18$, $d^{2} = 9$, $d = \\pm 3$.</p><p>$d = 3$ gives 4, 7, 10 and $d = -3$ gives 10, 7, 4. The numbers are <b>4, 7 and 10</b>.</p><p>Check: $4 + 7 + 10 = 21$ and $16 + 49 + 100 = 165$ ✓</p>', topic: 'ap' },
      { t: 'SA', m: 5, q: 'A hall has 30 seats in the first row, and each row has 3 more seats than the row in front of it. How many rows are needed to seat 1260 people, and how many seats are in the last row?', sol: '<p>The numbers of seats in the rows form an A.P. with $a = 30$ and $d = 3$. Let n rows be needed, so $S_{n} = 1260$.</p><p>$\\frac{n}{2}[2 \\times 30 + (n - 1) \\times 3] = 1260$, so $n(60 + 3n - 3) = 2520$, that is $3n^{2} + 57n - 2520 = 0$, or $n^{2} + 19n - 840 = 0$.</p><p>Two numbers with product $-840$ and sum 19 are 40 and $-21$, so $(n + 40)(n - 21) = 0$, giving $n = 21$ or $n = -40$.</p><p>The number of rows cannot be negative, so <b>21 rows</b> are needed.</p><p>Last row: $t_{21} = 30 + 20 \\times 3 = 90$ seats. Check: $S_{21} = \\frac{21}{2}(30 + 90) = 21 \\times 60 = 1260$ ✓</p>', topic: 'apsum' },
      { t: 'SA', m: 5, q: 'A machine bought for ₹ 2,50,000 loses 20% of its value every year. (i) Show that its values at the end of successive years form a G.P. (ii) Find its value at the end of 4 years. (iii) At the end of which year does its value first fall below ₹ 1,00,000?', sol: '<p>(i) Each year the value becomes $100\\% - 20\\% = 80\\%$ of the value a year earlier, that is, it is multiplied by $\\frac{4}{5}$. So the values at the end of years 1, 2, 3, ... are $250000 \\times \\frac{4}{5}$, $250000 \\times \\left(\\frac{4}{5}\\right)^{2}$, $250000 \\times \\left(\\frac{4}{5}\\right)^{3}$, ..., a G.P. with common ratio $r = \\frac{4}{5}$.</p><p>(ii) Value at the end of n years $= 250000 \\times \\left(\\frac{4}{5}\\right)^{n}$. For $n = 4$: $250000 \\times \\frac{256}{625} = 400 \\times 256 = 102400$. The value is <b>₹ 1,02,400</b>.</p><p>(iii) At the end of 4 years the value (₹ 1,02,400) is still above ₹ 1,00,000. At the end of 5 years it is $102400 \\times \\frac{4}{5} = 81920$, which is below. So the value first falls below ₹ 1,00,000 at the end of the <b>5th year</b> (₹ 81,920).</p>', topic: 'gp' },
      { t: 'SA', m: 5, q: 'Find the sum to n terms of the series $0.8 + 0.88 + 0.888 + \\cdots$', sol: '<p>$S_{n} = 0.8 + 0.88 + 0.888 + \\cdots = \\frac{8}{9}(0.9 + 0.99 + 0.999 + \\cdots \\text{ to } n \\text{ terms})$</p><p>$= \\frac{8}{9}[(1 - 0.1) + (1 - 0.01) + (1 - 0.001) + \\cdots \\text{ to } n \\text{ terms}]$</p><p>$= \\frac{8}{9}[n - (0.1 + 0.01 + 0.001 + \\cdots \\text{ to } n \\text{ terms})]$.</p><p>The bracketed series is a G.P. with $a = \\frac{1}{10}$, $r = \\frac{1}{10}$; its sum is $\\frac{\\frac{1}{10}\\left(1 - \\frac{1}{10^{n}}\\right)}{1 - \\frac{1}{10}} = \\frac{1}{9}\\left(1 - \\frac{1}{10^{n}}\\right)$.</p><p>So $S_{n} = \\frac{8n}{9} - \\frac{8}{81}\\left(1 - \\frac{1}{10^{n}}\\right)$.</p><p>Check for $n = 2$: $\\frac{16}{9} - \\frac{8}{81} \\times \\frac{99}{100} = \\frac{16}{9} - \\frac{22}{225} = \\frac{378}{225} = 1.68 = 0.8 + 0.88$ ✓</p>', topic: 'gpsum' },
      { t: 'SA', m: 5, q: 'Ten cubes have edges 6 cm, 7 cm, 8 cm, ..., 15 cm. Find their total volume.', sol: '<p>Total volume $= 6^{3} + 7^{3} + \\cdots + 15^{3} = \\sum_{k=1}^{15} k^{3} - \\sum_{k=1}^{5} k^{3}$ (subtract the cubes of 1 to 5, which are not included).</p><p>$\\sum_{k=1}^{15} k^{3} = \\left[\\frac{15 \\times 16}{2}\\right]^{2} = 120^{2} = 14400$.</p><p>$\\sum_{k=1}^{5} k^{3} = \\left[\\frac{5 \\times 6}{2}\\right]^{2} = 15^{2} = 225$.</p><p>Total volume $= 14400 - 225 = 14175 \\text{ cm}^{3}$.</p>', topic: 'special' }
    ],
    cards: [
      ['Euclid’s division lemma?', '$a = bq + r$ with $0 \\leq r \\lt b$; q and r are unique.'],
      ['HCF by Euclid’s algorithm?', 'Divide, then divide the divisor by the remainder, and repeat. The last non-zero remainder is the HCF.'],
      ['HCF of three numbers?', '$\\text{HCF}(a, b, c) = \\text{HCF}(\\text{HCF}(a, b), c)$.'],
      ['Fundamental Theorem of Arithmetic?', 'Every composite number is a product of primes in exactly one way, apart from the order of the factors.'],
      ['When can $a^{n}$ end in 0?', 'Only when a has both 2 and 5 among its prime factors.'],
      ['$a \\equiv b \\pmod{n}$ means?', 'n divides $a - b$: a and b leave the same remainder when divided by n.'],
      ['The day 100 days after a Monday?', '$100 = 7 \\times 14 + 2$, so 2 days after Monday: Wednesday.'],
      ['nth term of an A.P.?', '$t_{n} = a + (n - 1)d$.'],
      ['a, b, c in A.P. means?', '$2b = a + c$.'],
      ['Sum of n terms of an A.P.?', '$S_{n} = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$.'],
      ['nth term of a G.P.?', '$t_{n} = ar^{n - 1}$.'],
      ['a, b, c in G.P. means?', '$b^{2} = ac$.'],
      ['Sum of n terms of a G.P.?', '$S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$ for $r \\neq 1$; $S_{n} = na$ when $r = 1$.'],
      ['Sum to infinity of a G.P.?', '$S_{\\infty} = \\frac{a}{1 - r}$, only when $-1 \\lt r \\lt 1$.'],
      ['$1 + 2 + \\cdots + n$ and $1^{2} + 2^{2} + \\cdots + n^{2}$?', '$\\frac{n(n + 1)}{2}$ and $\\frac{n(n + 1)(2n + 1)}{6}$.'],
      ['$1^{3} + 2^{3} + \\cdots + n^{3}$?', '$\\left[\\frac{n(n + 1)}{2}\\right]^{2}$, the square of $1 + 2 + \\cdots + n$.'],
      ['Sum of the first n odd numbers?', '$n^{2}$.']
    ],
    exam: {
      intro: 'Numbers and Sequences can be asked in every written part of the SSLC paper except Part IV. Expect Part I one-mark questions on remainders, congruences, terms and sums; Part II two-mark questions such as an HCF by Euclid’s algorithm, a linear congruence, a term or a sum; and Part III five-mark questions such as the HCF of three numbers, three terms in A.P. or G.P., a savings or depreciation problem, or series like $5 + 55 + 555 + \\cdots$. The board publishes no marks per unit, so prepare every section.',
      steps: ['In Euclid’s algorithm, write every division as a full line $a = bq + r$, and say clearly that the last non-zero remainder is the HCF.', 'For a congruence, write what it means (n divides $a - b$) before reducing, and give the full set of solutions, such as $x = 9k + 4$, $k \\in \\mathbb{Z}$.', 'For A.P. and G.P. questions, write a and d (or r) first, then the formula, then the substitution: the formula line earns marks even if the arithmetic slips.', 'For three unknown terms, choose $a - d, a, a + d$ or $\\frac{a}{r}, a, ar$, so that one condition gives a at once.', 'For special series, find n from the last term first, and subtract two full sums for a series that does not start at 1.'],
      present: ['Underline or box the final answer, and write units in word problems (₹, cm, days, hours).', 'In a “which term” question, say in words whether n is a natural number and so whether the number is a term.', 'Check one value: put $n = 1$ or $n = 2$ into your $S_{n}$, or multiply back to confirm an HCF.'],
      traps: ['Writing $t_{n} = a + nd$ or $t_{n} = ar^{n}$: one step too many.', 'Using $\\frac{a}{1 - r}$ when r is not between $-1$ and 1.', 'Counting today as day 1 in a calendar problem.', 'Giving the final remainder 0 as the HCF.', 'Writing a negative remainder: a remainder is always from 0 up to one less than the divisor.'],
      plan: [['Days 1 and 2', 'Euclid’s lemma and algorithm, then prime factorisation: the worked examples, then the HCF lab until three HCFs in a row are right.'], ['Days 3 and 4', 'Modular arithmetic: powers, linear congruences, clocks and calendars in the congruence lab, then the practice questions on this topic.'], ['Day 5', 'Sequences and A.P.: sort the A.P., G.P. or neither lab, then terms and sums in the A.P. drills, including a savings or seating word problem.'], ['Days 6 and 7', 'G.P., sum to infinity and special series: the explorer and the G.P. drills, then all practice questions and the memory cards.']]
    }
  };
})();
