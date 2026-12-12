/* Maths Studio (Class 11): Chapter 7, Binomial Theorem. Content and labs for the shared engine maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  /* layout guard: KaTeX keeps a hidden, absolutely placed MathML copy of each formula; without a positioned ancestor it can stretch a phone screen sideways even inside a scrolling table. Safe to remove once the shared stylesheet sets this. */
  if (!document.getElementById('m11-pos-fix')) { var st = document.createElement('style'); st.id = 'm11-pos-fix'; st.textContent = '.oc .oc-scroll,.oc .m12-fact,.oc .oc-out{position:relative}'; document.head.appendChild(st); }
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a decimal written in full (never 1e-7), trailing zeros removed, plain hyphen minus for TeX */
  function dec(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var s = (+x).toFixed(d == null ? 4 : d); if (s.indexOf('.') > -1) s = s.replace(/0+$/, '').replace(/\.$/, ''); if (s === '-0') s = '0'; return s; }
  function tb(x, d) { var s = dec(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function row(label, t) { return '<p style="margin:6px 0"><b>' + label + '</b> ' + t + '</p>'; }
  function wrap(t) { return '<div style="overflow-x:auto;overflow-y:hidden;padding:4px 0;position:relative">' + H.tex(t) + '</div>'; }
  function ci(v, lo, hi) { v = Math.round(+v); if (!isFinite(v)) v = lo; return Math.max(lo, Math.min(hi, v)); }
  /* exact binomial coefficient; every partial product is itself a binomial coefficient, so it stays a whole number */
  function C(n, r) { if (r < 0 || r > n) return 0; r = Math.min(r, n - r); var c = 1, k; for (k = 0; k < r; k++) c = c * (n - k) / (k + 1); return Math.round(c); }
  function nc(n, r) { return '{}^{' + n + '}C_{' + r + '}'; }
  function fact(n) { var f = 1, k; for (k = 2; k <= n; k++) f *= k; return f; }
  /* c x^p as TeX without its sign; negative p is written as a fraction */
  function mono(c, p) { var a = Math.abs(c); if (p === 0) return String(a); if (p > 0) return (a === 1 ? '' : a) + 'x' + (p === 1 ? '' : '^{' + p + '}'); return '\\dfrac{' + a + '}{x' + (p === -1 ? '' : '^{' + (-p) + '}') + '}'; }
  function poly(list) { var o = ''; list.forEach(function (t) { if (!t[0]) return; var m = mono(t[0], t[1]); if (!o) o = (t[0] < 0 ? '-' : '') + m; else o += (t[0] < 0 ? ' - ' : ' + ') + m; }); return o || '0'; }
  function plain(a) { return a.join(', '); }

  var T = [];

  T.push({
    id: 'pascal', icon: '🔺', name: 'Pascal’s triangle and ${}^nC_r$',
    idea: 'Expand $(a + b)^0, (a + b)^1, (a + b)^2, \\dots$ and write only the coefficients, one row for each power. The rows form a triangle in which every entry is the sum of the two entries just above it, and each row begins and ends with $1$. Indian mathematicians knew this array as the <b>Meru Prastara</b>, from the commentary on Pingala’s work on Sanskrit metres; in Europe it is named after Blaise Pascal. Row $n$ (counting from row $0$) holds the numbers ${}^nC_0, {}^nC_1, \\dots, {}^nC_n$, the combinations you met in Chapter 6. So the triangle and the formula ${}^nC_r = \\dfrac{n!}{r!\\,(n - r)!}$ give the same numbers.',
    f: [
      ['{}^nC_r = \\dfrac{n!}{r!\\,(n - r)!},\\quad 0 \\le r \\le n', 'The $(r + 1)$th entry of row $n$. Remember $0! = 1$, so ${}^nC_0 = {}^nC_n = 1$.'],
      ['{}^nC_r = {}^nC_{n - r}', 'Each row reads the same from both ends.'],
      ['{}^nC_{r - 1} + {}^nC_r = {}^{n + 1}C_r', 'Pascal’s rule: two neighbours add to give the entry below them.'],
      ['\\text{row } n \\text{ has } n + 1 \\text{ entries}', 'Row $5$ is $1, 5, 10, 10, 5, 1$: six numbers.'],
      ['{}^nC_0 + {}^nC_1 + \\dots + {}^nC_n = 2^n', 'Each row adds up to a power of $2$. Row $5$ adds to $32$.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Row $5$ of Pascal’s triangle is $1, 5, 10, 10, 5, 1$. Write row $6$ and use it to expand $(a + b)^6$.',
        steps: ['Start and end with $1$.', 'Add neighbours of row $5$: $1 + 5 = 6$, $5 + 10 = 15$, $10 + 10 = 20$, $10 + 5 = 15$, $5 + 1 = 6$.', 'Row $6$: $1, 6, 15, 20, 15, 6, 1$.', 'Powers of $a$ fall from $6$ to $0$ while powers of $b$ rise from $0$ to $6$.'],
        ans: '$(a + b)^6 = a^6 + 6a^5b + 15a^4b^2 + 20a^3b^3 + 15a^2b^4 + 6ab^5 + b^6$.' },
      { tag: 'Short answer', q: 'Find the value of ${}^7C_3 + {}^7C_2$ without working out either term first.',
        steps: ['Pascal’s rule with $n = 7$, $r = 3$: ${}^7C_2 + {}^7C_3 = {}^8C_3$.', '${}^8C_3 = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$.', 'Check: ${}^7C_3 = 35$ and ${}^7C_2 = 21$, and $35 + 21 = 56$.'],
        ans: '$56$.' }
    ],
    rules: [
      ['Count rows and positions from $0$.', 'The first row, a single $1$, is row $0$ for $(a + b)^0$. The fourth entry of a row is ${}^nC_3$, not ${}^nC_4$.'],
      ['Each entry is the sum of the two above it.', 'The two $1$s at the ends have only one entry above. They are always $1$.'],
      ['Use the triangle for small powers and ${}^nC_r$ for large ones.', 'Up to about $n = 7$ the triangle is quicker. For $(1 + x)^{15}$ the formula is safer than writing 16 rows.']
    ],
    hooks: [
      ['“Add the two shoulders.”', 'Each number sits on the shoulders of the two above it.'],
      ['Row $n$ ↔ power $n$, entry $r$ ↔ ${}^nC_r$.', 'Both start counting at zero.']
    ],
    mist: [
      'Calling $1, 4, 6, 4, 1$ “row 5”. It is row $4$, for $(a + b)^4$.',
      'Forgetting that the row is symmetric and working out every ${}^nC_r$ separately.',
      'Writing ${}^nC_r$ for $r > n$. It is $0$: there is no such entry.'
    ],
    board: 'A short question: write a row of the triangle or use it to expand a small power. Pascal’s rule is used inside other proofs.',
    jee: 'JEE Main uses the identities, not the drawing: Pascal’s rule to collapse sums such as ${}^{n}C_{r} + 2\\,{}^{n}C_{r - 1} + {}^{n}C_{r - 2}$, and the symmetry ${}^nC_r = {}^nC_{n - r}$.',
    sim: 'pascal', sim2: 'sums'
  });

  T.push({
    id: 'theorem', icon: '🧮', name: 'The binomial theorem for a positive integer $n$',
    idea: 'For any positive integer $n$, $(a + b)^n$ is a sum of $n + 1$ terms. In each term the power of $a$ falls by one and the power of $b$ rises by one, the two powers always add to $n$, and the coefficients are ${}^nC_0, {}^nC_1, \\dots, {}^nC_n$. The reason is counting. Write $(a + b)^n$ as $n$ brackets multiplied together. Every term of the product picks either $a$ or $b$ from each bracket. Picking $b$ from exactly $r$ brackets can be done in ${}^nC_r$ ways, and each such choice gives $a^{n - r}b^r$. So $a^{n - r}b^r$ appears ${}^nC_r$ times.',
    f: [
      ['(a + b)^n = \\sum_{r = 0}^{n} {}^nC_r\\, a^{n - r} b^{r}', 'The theorem. $n$ is a positive integer.'],
      ['{}^nC_0a^n + {}^nC_1a^{n - 1}b + \\dots + {}^nC_nb^n', 'The same written out. The coefficients are row $n$ of Pascal’s triangle.'],
      ['\\text{number of terms} = n + 1', 'One more than the power.'],
      ['(n - r) + r = n', 'The powers of $a$ and $b$ in every term add to $n$. A quick check on each term you write.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Expand $(2x + 3)^4$.',
        steps: ['Here $a = 2x$, $b = 3$, $n = 4$. Row $4$ is $1, 4, 6, 4, 1$.', '$(2x + 3)^4 = (2x)^4 + 4(2x)^3(3) + 6(2x)^2(3)^2 + 4(2x)(3)^3 + 3^4$.', '$= 16x^4 + 4(8x^3)(3) + 6(4x^2)(9) + 4(2x)(27) + 81$.'],
        ans: '$16x^4 + 96x^3 + 216x^2 + 216x + 81$.' },
      { tag: 'Short answer', q: 'Expand $\\left(x^2 + \\dfrac{3}{x}\\right)^4$, $x \\ne 0$.',
        steps: ['$a = x^2$, $b = \\dfrac{3}{x}$, coefficients $1, 4, 6, 4, 1$.', '$= (x^2)^4 + 4(x^2)^3\\dfrac{3}{x} + 6(x^2)^2\\dfrac{9}{x^2} + 4(x^2)\\dfrac{27}{x^3} + \\dfrac{81}{x^4}$.', 'Simplify each power of $x$ separately.'],
        ans: '$x^8 + 12x^5 + 54x^2 + \\dfrac{108}{x} + \\dfrac{81}{x^4}$.' },
      { tag: 'Long answer', q: 'Prove that $(a + b)^n = \\sum_{r = 0}^{n} {}^nC_r\\,a^{n - r}b^r$ for every positive integer $n$.',
        steps: ['$(a + b)^n = (a + b)(a + b)\\cdots(a + b)$, with $n$ brackets.', 'Multiplying out, each term of the product is formed by choosing one letter, $a$ or $b$, from every bracket.', 'If $b$ is chosen from $r$ brackets and $a$ from the other $n - r$, the term is $a^{n - r}b^r$, for $r = 0, 1, \\dots, n$.', 'The $r$ brackets that give $b$ can be chosen in ${}^nC_r$ ways, so $a^{n - r}b^r$ occurs ${}^nC_r$ times.', 'Adding over $r = 0$ to $n$ gives the result.'],
        ans: 'Proved. (An induction proof also exists, using Pascal’s rule ${}^nC_{r - 1} + {}^nC_r = {}^{n + 1}C_r$; write the proof your teacher uses in class.)' }
    ],
    rules: [
      ['Put the whole of each part in brackets before raising it to a power.', '$(2x)^3 = 8x^3$, not $2x^3$. The number goes up to the power too.'],
      ['Powers of the first part fall, powers of the second part rise.', 'With $\\dfrac{1}{x}$ as the second part, the power of $x$ falls twice as fast. Simplify the powers at the end.'],
      ['Check each term: the two powers add to $n$.', 'After simplifying $x^2$ and $\\dfrac{1}{x}$ the powers of $x$ no longer add to $n$. Check before simplifying.']
    ],
    hooks: [
      ['“Down, up, add to $n$.”', 'Power of $a$ goes down, power of $b$ goes up, together they make $n$.'],
      ['Choose $b$ from $r$ brackets.', 'That one sentence is the whole proof and the reason for ${}^nC_r$.']
    ],
    mist: [
      'Writing $(2x)^3$ as $2x^3$ inside an expansion.',
      'Writing $n$ terms instead of $n + 1$.',
      'Dropping the number part of $b$: in $(x + 3)^4$ the last term is $81$, not $3$.'
    ],
    board: 'A 3 or 4 mark expansion of a binomial such as $(2x + 3)^4$ or $\\left(x + \\dfrac{1}{x}\\right)^5$, and the statement or proof of the theorem.',
    jee: 'Not asked as an expansion. It is the base of every coefficient question in the general-term topic.',
    sim: 'expand'
  });

  T.push({
    id: 'special', icon: '±', name: 'Special cases and sums of coefficients',
    idea: 'Three choices of $a$ and $b$ come up again and again. Put $b = -y$: the signs alternate, so $(x - y)^n$ is $(x + y)^n$ with the sign of every odd-numbered term (counting from $r = 0$) changed. Put $a = 1$, $b = x$: $(1 + x)^n = \\sum {}^nC_r x^r$. Then put $x = 1$ to get $\\sum {}^nC_r = 2^n$, and $x = -1$ to get $\\sum (-1)^r\\,{}^nC_r = 0$. Adding or subtracting $(x + y)^n$ and $(x - y)^n$ keeps only every other term, which gives quick answers for expressions such as $(\\sqrt3 + \\sqrt2)^4 - (\\sqrt3 - \\sqrt2)^4$.',
    f: [
      ['(x - y)^n = \\sum_{r = 0}^{n} (-1)^r\\,{}^nC_r\\,x^{n - r}y^r', 'Signs $+, -, +, -, \\dots$ starting with $+$.'],
      ['(1 + x)^n = \\sum_{r = 0}^{n} {}^nC_r\\,x^r', 'The coefficient of $x^r$ is simply ${}^nC_r$.'],
      ['(1 - x)^n = \\sum_{r = 0}^{n} (-1)^r\\,{}^nC_r\\,x^r', 'Alternating signs.'],
      ['{}^nC_0 + {}^nC_1 + \\dots + {}^nC_n = 2^n', 'Put $x = 1$ in $(1 + x)^n$.'],
      ['\\sum_{r = 0}^{n} (-1)^r\\,{}^nC_r = 0', '${}^nC_0 - {}^nC_1 + {}^nC_2 - \\dots = 0$: put $x = -1$, for $n \\ge 1$.'],
      ['(x + y)^n \\pm (x - y)^n', 'Adding keeps only the terms with even $r$, doubled: $2\\left[{}^nC_0x^n + {}^nC_2x^{n - 2}y^2 + \\dots\\right]$. Subtracting keeps the odd $r$, doubled.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Expand $\\left(x - \\dfrac{1}{x}\\right)^6$.',
        steps: ['Row $6$: $1, 6, 15, 20, 15, 6, 1$, with alternating signs.', 'Term $r$: $(-1)^r\\,{}^6C_r\\,x^{6 - r}x^{-r} = (-1)^r\\,{}^6C_r\\,x^{6 - 2r}$.', 'The powers of $x$ are $6, 4, 2, 0, -2, -4, -6$.'],
        ans: '$x^6 - 6x^4 + 15x^2 - 20 + \\dfrac{15}{x^2} - \\dfrac{6}{x^4} + \\dfrac{1}{x^6}$.' },
      { tag: 'Long answer', q: 'Find $(a + b)^4 - (a - b)^4$. Hence evaluate $(\\sqrt3 + \\sqrt2)^4 - (\\sqrt3 - \\sqrt2)^4$.',
        steps: ['$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$ and $(a - b)^4 = a^4 - 4a^3b + 6a^2b^2 - 4ab^3 + b^4$.', 'Subtract: the even terms cancel, the odd ones double. $(a + b)^4 - (a - b)^4 = 8a^3b + 8ab^3 = 8ab(a^2 + b^2)$.', 'Put $a = \\sqrt3$, $b = \\sqrt2$: $8\\sqrt6\\,(3 + 2) = 40\\sqrt6$.'],
        ans: '$8ab(a^2 + b^2)$; the value is $40\\sqrt6$.' },
      { tag: 'Long answer', q: 'Simplify $(x + 1)^6 + (x - 1)^6$. Hence find its value at $x = \\sqrt2$.',
        steps: ['Adding keeps only the even-$r$ terms, doubled: $2\\left[x^6 + 15x^4 + 15x^2 + 1\\right]$.', 'At $x = \\sqrt2$: $x^2 = 2$, $x^4 = 4$, $x^6 = 8$.', '$2\\left[8 + 15(4) + 15(2) + 1\\right] = 2 \\times 99$.'],
        ans: '$2x^6 + 30x^4 + 30x^2 + 2$; the value is $198$.' }
    ],
    rules: [
      ['To find the sum of all coefficients, put every variable equal to $1$.', 'For $(2x - 3y)^5$ the sum of coefficients is $(2 - 3)^5 = -1$. The sum of the binomial coefficients alone is still $2^5 = 32$.'],
      ['Add the two expansions to keep even $r$, subtract to keep odd $r$.', 'Here “even” means the term number counted from $r = 0$, not the power of $x$.'],
      ['Alternating signs come from a minus inside the bracket.', '$-(x + y)^n$ changes every sign, not alternate ones.']
    ],
    hooks: [
      ['$x = 1$ gives $2^n$, $x = -1$ gives $0$.', 'Two substitutions, two sum results.'],
      ['Plus keeps the evens, minus keeps the odds.', 'For $(x + y)^n \\pm (x - y)^n$.']
    ],
    mist: [
      'Writing $(x - y)^n$ with all middle signs negative.',
      'Confusing “sum of coefficients” with “sum of binomial coefficients” in a question such as $(1 + 2x)^n$.',
      'Expanding both brackets in full when only the surviving terms are needed.'
    ],
    board: 'Expansions with a minus sign, and “find $(a + b)^n \\pm (a - b)^n$ and hence evaluate” questions with surds, a favourite long answer.',
    jee: 'Sums of binomial coefficients: $\\sum {}^nC_r = 2^n$, the even and odd sums equal $2^{n - 1}$, and sums found by putting $x = 1$ or $x = -1$ in a known expansion.',
    sim: 'sums', sim2: 'expand'
  });

  T.push({
    id: 'apply', icon: '🔢', name: 'Simple applications: values, comparison, divisibility',
    idea: 'The theorem turns hard arithmetic into easy arithmetic. Write the number as a sum or difference with a round number, such as $99 = 100 - 1$ or $1.01 = 1 + 0.01$, and expand. The terms shrink fast, so a few of them give a value or show which of two numbers is larger. The same idea proves divisibility: write $9^{n + 1}$ as $(1 + 8)^{n + 1}$, and every term after the first two contains $8^2 = 64$.',
    f: [
      ['99^5 = (100 - 1)^5', 'Split at a round number, then expand with alternating signs.'],
      ['(1 + x)^n = 1 + nx + {}^nC_2x^2 + \\dots', 'For $x > 0$ every term is positive, so $(1 + x)^n > 1 + nx$ when $n \\ge 2$.'],
      ['(1 + x)^n \\approx 1 + nx + \\dfrac{n(n - 1)}{2}x^2', 'For small $|x|$. Each term you add makes the value more accurate.'],
      ['(1 + k)^n - 1 - nk = k^2m', 'The divisibility trick: $m = {}^nC_2 + {}^nC_3k + \\dots$ is an integer, because every term after the first two contains $k^2$.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Use the binomial theorem to find $(99)^5$.',
        steps: ['$99^5 = (100 - 1)^5$.', '$= 100^5 - 5(100^4) + 10(100^3) - 10(100^2) + 5(100) - 1$.', '$= 10000000000 - 500000000 + 10000000 - 100000 + 500 - 1$.'],
        ans: '$9509900499$.' },
      { tag: 'Short answer', q: 'Which is larger, $(1.1)^{10000}$ or $1000$?',
        steps: ['$(1.1)^{10000} = (1 + 0.1)^{10000}$.', '$= 1 + 10000(0.1) + \\text{(positive terms)}$.', '$= 1 + 1000 + \\text{(positive terms)} > 1000$.'],
        ans: '$(1.1)^{10000}$ is larger.' },
      { tag: 'Long answer', q: 'Show that $9^{n + 1} - 8n - 9$ is divisible by $64$ for every positive integer $n$.',
        steps: ['$9^{n + 1} = (1 + 8)^{n + 1} = 1 + (n + 1)8 + {}^{n + 1}C_2\\,8^2 + {}^{n + 1}C_3\\,8^3 + \\dots + 8^{n + 1}$.', 'So $9^{n + 1} = 9 + 8n + 64\\left[{}^{n + 1}C_2 + {}^{n + 1}C_3\\,8 + \\dots + 8^{n - 1}\\right]$.', 'Hence $9^{n + 1} - 8n - 9 = 64k$, where $k$, the bracket, is an integer.'],
        ans: 'It is a multiple of $64$. (For $n = 1$: $81 - 8 - 9 = 64$.)' }
    ],
    rules: [
      ['Split the number at a round value: $102 = 100 + 2$, $0.98 = 1 - 0.02$.', 'Choose the split that makes the small part really small. $97 = 100 - 3$ is better than $90 + 7$.'],
      ['For “divisible by $k^2$”, write the base as $1 + k$.', 'If the base is $1 - k$ the signs alternate, but every term after the second still contains $k^2$.'],
      ['Stop adding terms once they are below the accuracy asked.', 'Only when the small part is small: for $(1 + 0.5)^{10}$ the terms first grow before they shrink.']
    ],
    hooks: [
      ['Round number plus a little.', '$99 = 100 - 1$, $1.01 = 1 + 0.01$.'],
      ['First two terms out, $k^2$ outside the bracket.', 'The divisibility pattern for $(1 + k)^n$.']
    ],
    mist: [
      'Stopping after $1 + nx$ when $nx$ is not small, for example $(1.02)^{50}$.',
      'Arithmetic slips with powers of $100$: count the zeros, $100^4 = 10^8$.',
      'In divisibility proofs, forgetting to say that the bracket is an integer.'
    ],
    board: 'A 2 or 3 mark question: a value such as $(102)^5$ or $(0.99)^5$ by expansion, a comparison, or a divisibility proof.',
    jee: 'Remainder questions: the remainder when $7^{103}$ is divided by $25$, or the last two digits of a large power, by writing the base close to a multiple of the divisor.',
    sim: 'approx'
  });

  T.push({
    id: 'general', icon: '🎯', name: 'General term and coefficients (JEE)',
    idea: '<b>JEE Main. The general term is listed as deleted from the CBSE 2025-26 syllabus, so it is not for the school exam.</b> The term with ${}^nC_r$ in it is the $(r + 1)$th term, written $T_{r + 1} = {}^nC_r\\,a^{n - r}b^r$. To find the coefficient of $x^k$ or the term free of $x$, write $T_{r + 1}$, collect all the powers of $x$ into one power, set it equal to $k$ (or $0$) and solve for $r$. If $r$ is not a whole number between $0$ and $n$, no such term exists.',
    f: [
      ['T_{r + 1} = {}^nC_r\\,a^{n - r}\\,b^r', 'General term of $(a + b)^n$. Note the $r + 1$.'],
      ['T_{r + 1} = (-1)^r\\,{}^nC_r\\,x^{n - r}y^r', 'General term of $(x - y)^n$.'],
      ['T_{r + 1} = {}^nC_r\\,c^r\\,x^{p(n - r) - qr}', 'General term of $\\left(x^p + \\dfrac{c}{x^q}\\right)^n$. Set $p(n - r) - qr = 0$ for the term independent of $x$.'],
      ['T_r\\ \\text{from the end} = T_{n - r + 2}', 'The $r$th term from the end is the $(n - r + 2)$th from the start. Or expand $(b + a)^n$ and take its $r$th term.']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the coefficient of $x^5$ in $(x + 3)^8$.',
        steps: ['$T_{r + 1} = {}^8C_r\\,x^{8 - r}\\,3^r$.', 'For $x^5$: $8 - r = 5$, so $r = 3$.', 'Coefficient $= {}^8C_3 \\times 3^3 = 56 \\times 27$.'],
        ans: '$1512$.' },
      { tag: 'JEE', q: 'Find the term independent of $x$ in $\\left(x^2 + \\dfrac{1}{x}\\right)^9$.',
        steps: ['$T_{r + 1} = {}^9C_r\\,(x^2)^{9 - r}\\,x^{-r} = {}^9C_r\\,x^{18 - 3r}$.', '$18 - 3r = 0$ gives $r = 6$.', 'The term is $T_7 = {}^9C_6 = 84$.'],
        ans: 'The 7th term, $84$.' },
      { tag: 'JEE', q: 'Find the term independent of $x$ in $\\left(2x - \\dfrac{1}{3x}\\right)^6$.',
        steps: ['$T_{r + 1} = {}^6C_r\\,(2x)^{6 - r}\\left(-\\dfrac{1}{3x}\\right)^r = {}^6C_r\\,2^{6 - r}\\left(-\\dfrac13\\right)^r x^{6 - 2r}$.', '$6 - 2r = 0$ gives $r = 3$.', '$T_4 = 20 \\times 8 \\times \\left(-\\dfrac{1}{27}\\right)$.'],
        ans: '$-\\dfrac{160}{27}$.' }
    ],
    rules: [
      ['${}^nC_r$ belongs to term number $r + 1$.', 'The question may ask for “the 7th term”: that is $r = 6$.'],
      ['Collect powers of $x$ before solving for $r$.', 'Powers from numbers such as $2^{6 - r}$ go into the coefficient, not into the power of $x$.'],
      ['$r$ must be a whole number from $0$ to $n$.', 'If you get $r = 4.5$ or $r = 12$ for $n = 9$, the term does not exist and the coefficient is $0$.']
    ],
    hooks: [
      ['“Term number is one ahead.”', '$T_{r + 1}$ carries ${}^nC_r$.'],
      ['Write, collect, equate, solve.', 'The four steps for every coefficient question.']
    ],
    mist: [
      'Answering with $T_r$ when $r$ was found from ${}^nC_r$.',
      'Losing the sign of $(-1)^r$ for a negative second term.',
      'Leaving $x$ in a coefficient: the coefficient of $x^5$ is a number.'
    ],
    board: 'Listed as deleted for 2025-26, so not set in the school exam. Skip it for school revision unless your teacher includes it.',
    jee: 'A staple of JEE Main: coefficient of $x^k$, the term independent of $x$, the number of rational terms in $(\\sqrt2 + \\sqrt[3]{3})^n$, or a ratio of consecutive coefficients.',
    sim: 'gterm'
  });

  T.push({
    id: 'middle', icon: '⚖️', name: 'Middle term and greatest coefficient (JEE)',
    idea: '<b>JEE Main. The middle term is listed as deleted from the CBSE 2025-26 syllabus.</b> $(a + b)^n$ has $n + 1$ terms. If $n$ is even there is one middle term, the $\\left(\\dfrac{n}{2} + 1\\right)$th. If $n$ is odd there are two, the $\\left(\\dfrac{n + 1}{2}\\right)$th and $\\left(\\dfrac{n + 3}{2}\\right)$th. In $(1 + x)^n$ the middle term has the greatest coefficient, because the binomial coefficients rise to the middle and then fall. In $(1 + kx)^n$ with $k \\ne 1$ the greatest coefficient moves away from the middle.',
    f: [
      ['n \\text{ even: } T_{\\frac{n}{2} + 1}', 'One middle term, with coefficient ${}^nC_{n/2}$ in $(1 + x)^n$.'],
      ['n \\text{ odd: } T_{\\frac{n + 1}{2}},\\ T_{\\frac{n + 3}{2}}', 'Two middle terms.'],
      ['\\text{greatest } {}^nC_r = {}^nC_{n/2}', 'For even $n$. For odd $n$ there are two equal greatest values, ${}^nC_{(n - 1)/2} = {}^nC_{(n + 1)/2}$.'],
      ['\\dfrac{{}^nC_r\\,k^r}{{}^nC_{r - 1}\\,k^{r - 1}} = \\dfrac{(n - r + 1)k}{r}', 'Ratio of consecutive coefficients of $(1 + kx)^n$. Coefficients rise while this is at least $1$.']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the middle term of $\\left(\\dfrac{x}{3} + 9y\\right)^{10}$.',
        steps: ['$n = 10$ is even, so there is one middle term, $T_6$, with $r = 5$.', '$T_6 = {}^{10}C_5\\left(\\dfrac{x}{3}\\right)^5(9y)^5 = 252 \\times \\dfrac{9^5}{3^5}\\,x^5y^5$.', '$\\dfrac{9^5}{3^5} = 3^5 = 243$, and $252 \\times 243 = 61236$.'],
        ans: '$61236\\,x^5y^5$.' },
      { tag: 'JEE', q: 'Find the middle terms of $\\left(3 - \\dfrac{x^3}{6}\\right)^7$.',
        steps: ['$n = 7$ is odd: the middle terms are $T_4$ ($r = 3$) and $T_5$ ($r = 4$).', '$T_4 = {}^7C_3\\,3^4\\left(-\\dfrac{x^3}{6}\\right)^3 = 35 \\times 81 \\times \\left(-\\dfrac{x^9}{216}\\right) = -\\dfrac{105}{8}x^9$.', '$T_5 = {}^7C_4\\,3^3\\left(-\\dfrac{x^3}{6}\\right)^4 = 35 \\times 27 \\times \\dfrac{x^{12}}{1296} = \\dfrac{35}{48}x^{12}$.'],
        ans: '$-\\dfrac{105}{8}x^9$ and $\\dfrac{35}{48}x^{12}$.' }
    ],
    rules: [
      ['Even $n$: one middle term. Odd $n$: two.', 'Count terms, not the power: $(a + b)^{10}$ has $11$ terms, so the 6th is in the middle.'],
      ['The middle binomial coefficient is the greatest.', 'Only for $(1 + x)^n$ or $(a + b)^n$ with plain ${}^nC_r$. In $(1 + 2x)^n$ the greatest coefficient comes later.']
    ],
    hooks: [
      ['Half the power, plus one.', 'For even $n$ the middle term is $T_{n/2 + 1}$.'],
      ['Ratio at least $1$, keep climbing.', 'Use the ratio test to find the greatest coefficient when $k \\ne 1$.']
    ],
    mist: [
      'Taking $T_{n/2}$ as the middle term for even $n$.',
      'Giving only one middle term for odd $n$.',
      'Assuming the middle term has the greatest coefficient in $(1 + 3x)^n$.'
    ],
    board: 'Listed as deleted for 2025-26, so not set in the school exam.',
    jee: 'Middle-term coefficients, the greatest coefficient or greatest term, and questions where the middle term is equal to a given value.',
    sim: 'middle'
  });

  var SIM = {};

  /* ---- Lab 1: Pascal triangle ---- */
  SIM.pascal = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('pmode', [['rule', 'Pascal’s rule'], ['sym', 'Symmetry'], ['odd', 'Odd entries']]) + '</div>' +
        H.slider('pn', 'row $n$', 0, 12, 1) + H.slider('pr', 'entry $r$', 0, 12, 1) + H.canvas('pascal-cv', 310) + '<div class="oc-out" id="pascal-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var n = ci(S.pn, 0, 12), r = Math.min(ci(S.pr, 0, 12), n), mode = S.pmode, Cv = H.ctx2d('pascal-cv'), i, j;
      if (Cv) {
        var g = Cv.g, W = Cv.w, cw = Math.min(44, (W - 12) / 13), rh = (Cv.h - 20) / 13, fs = cw < 30 ? '9px sans-serif' : '11px sans-serif';
        var X = function (a, b) { return W / 2 + (b - a / 2) * cw; }, Y = function (a) { return 14 + a * rh; };
        g.fillStyle = 'rgba(14,58,138,.07)'; g.fillRect(X(n, 0) - cw / 2, Y(n) - rh / 2 + 2, (n + 1) * cw, rh - 2);
        for (i = 0; i <= 12; i++) for (j = 0; j <= i; j++) {
          var v = C(i, j), x = X(i, j), y = Y(i), col = i === n ? INK : '#9aa7c7', hot = null;
          if (i === n && j === r) hot = OR;
          else if (mode === 'rule' && i === n - 1 && (j === r - 1 || j === r)) hot = VIO;
          else if (mode === 'sym' && i === n && j === n - r) hot = VIO;
          else if (mode === 'odd' && v % 2 === 1) hot = 'rgba(255,107,10,.35)';
          if (hot) { g.fillStyle = hot; g.beginPath(); g.arc(x, y, Math.min(cw, rh) * 0.48, 0, 7); g.fill(); col = (hot === OR || hot === VIO) ? '#fff' : INK; }
          H.lab(g, String(v), x, y + 4, col, 'center', (i === n ? 'bold ' : '') + fs);
        }
        H.labIn(g, 'row ' + n, X(n, n) + cw * 0.7, Y(n) + 4, NAVY, 'left', 'bold 11px sans-serif', W);
      }
      var rowv = []; for (j = 0; j <= n; j++) rowv.push(C(n, j));
      var o = row('Row ' + n + ' (the coefficients of ' + H.tex('(a + b)^{' + n + '}') + '):', plain(rowv) + ' &nbsp; (' + (n + 1) + ' entries)');
      if (S.pr > n) o += '<p class="oc-small" style="margin:4px 0">' + H.rich('$r$ cannot be larger than $n$, so the lab uses $r = ' + n + '$.') + '</p>';
      o += row('The entry:', wrap(nc(n, r) + ' = \\dfrac{' + n + '!}{' + r + '!\\,' + (n - r) + '!} = \\dfrac{' + fact(n) + '}{' + fact(r) + ' \\times ' + fact(n - r) + '} = ' + C(n, r)));
      o += row('Position:', H.rich('it is entry number $' + (r + 1) + '$ of the row, because positions are counted from $r = 0$.'));
      if (mode === 'rule') o += (r > 0 && r < n) ? row('Pascal’s rule (purple):', wrap(nc(n - 1, r - 1) + ' + ' + nc(n - 1, r) + ' = ' + C(n - 1, r - 1) + ' + ' + C(n - 1, r) + ' = ' + C(n, r) + ' = ' + nc(n, r))) :
        row('Pascal’s rule:', 'this is an end entry of its row, with only one entry above it, so it is ' + H.tex('1') + '. Choose ' + H.tex('0 < r < n') + ' to see two parents.');
      else if (mode === 'sym') o += row('Symmetry (purple):', H.tex(nc(n, r) + ' = ' + nc(n, n - r) + ' = ' + C(n, r)) + (2 * r === n ? ' &nbsp; This is the middle entry, its own mirror image.' : ' &nbsp; Choosing ' + r + ' items to take is the same as choosing ' + (n - r) + ' to leave.'));
      else { var odd = rowv.filter(function (v) { return v % 2; }).length; o += row('Odd entries:', H.rich('row $' + n + '$ has $' + odd + '$ odd entries out of $' + (n + 1) + '$. Shaded over the whole triangle, the odd numbers form triangles inside triangles.')); }
      o += row('Row sum:', H.rich(rowv.length > 1 ? rowv.join(' + ') + ' = ' + Math.pow(2, n) : '1') + ' &nbsp; ' + H.tex('= 2^{' + n + '}'));
      out('pascal-out', o);
    }
  };

  /* ---- Lab 2: expansion builder for (px + q)^n ---- */
  function bin(p, q) { return '(' + (p === 1 ? '' : p === -1 ? '-' : p) + 'x ' + (q < 0 ? '- ' : '+ ') + Math.abs(q) + ')'; }
  SIM.expand = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 6px">Coefficient of $x$ and the number term of $(px + q)^n$:</p>'.replace(/\$([^$]+)\$/g, function (m, t) { return H.tex(t); }) +
        '<div class="oc-ctl">' + H.pills('ep', [[1, '$p = 1$'], [2, '$p = 2$'], [3, '$p = 3$'], [-1, '$p = -1$'], [-2, '$p = -2$']]) + '</div>' +
        '<div class="oc-ctl" style="margin-top:6px">' + H.pills('eq', [[1, '$q = 1$'], [2, '$q = 2$'], [3, '$q = 3$'], [-1, '$q = -1$'], [-2, '$q = -2$'], [-3, '$q = -3$']]) + '</div>' +
        H.slider('en', 'power $n$', 1, 8, 1) + H.canvas('expand-cv', 250) + '<div class="oc-out" id="expand-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var p = +S.ep || 1, q = +S.eq || 1, n = ci(S.en, 1, 8), r, co = [], list = [];
      for (r = 0; r <= n; r++) { var c = C(n, r) * Math.pow(p, n - r) * Math.pow(q, r); co.push(c); list.push([c, n - r]); }
      var Cv = H.ctx2d('expand-cv');
      if (Cv) {
        var g = Cv.g, W = Cv.w, Hh = Cv.h, mx = Math.max.apply(null, co.map(Math.abs)) || 1, neg = co.some(function (v) { return v < 0; }), pad = 26, bw = (W - 20) / (n + 1);
        var base = neg ? (Hh - 2 * pad) / 2 + pad : Hh - pad, sc = (neg ? (Hh - 2 * pad) / 2 : Hh - 2 * pad - 4) / mx;
        H.line(g, 10, base, W - 10, base, INK, 1.2);
        co.forEach(function (v, k) {
          var x = 10 + k * bw + bw * 0.15, w = bw * 0.7, h = v * sc;
          g.fillStyle = v < 0 ? RED : NAVY; g.fillRect(x, v < 0 ? base : base - h, w, Math.abs(h) || 1);
          H.lab(g, String(v), x + w / 2, v < 0 ? base + Math.abs(h) + 12 : base - h - 4, v < 0 ? RED : NAVY, 'center', (bw < 40 ? '9px' : '11px') + ' sans-serif');
          H.lab(g, n - k === 0 ? '1' : 'x' + (n - k === 1 ? '' : '^' + (n - k)), x + w / 2, neg ? pad - 10 : Hh - 8, GREY, 'center', '10px sans-serif');
        });
      }
      var o = row('Expand:', H.tex(bin(p, q) + '^{' + n + '}') + ' &nbsp; with ' + H.tex('a = ' + (p === 1 ? '' : p === -1 ? '-' : p) + 'x') + ' and ' + H.tex('b = ' + q) + ', so there are ' + H.tex(String(n + 1)) + ' terms.');
      var tb2 = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>$r$</th><th>Term $T_{r + 1} = {}^nC_r\\,a^{n - r}b^r$</th><th>Coefficient</th><th>Term</th></tr>'.replace(/\$([^$]+)\$/g, function (m, t) { return H.tex(t); });
      var px = (p === 1 ? 'x' : p + 'x');
      for (r = 0; r <= n; r++) {
        tb2 += '<tr><td>' + r + '</td><td>' + H.tex(nc(n, r) + '\\,(' + px + ')^{' + (n - r) + '}\\,(' + q + ')^{' + r + '}') + '</td><td>' + H.tex(C(n, r) + ' \\times ' + tb(Math.pow(p, n - r)) + ' \\times ' + tb(Math.pow(q, r)) + ' = ' + co[r]) + '</td><td>' + H.tex((co[r] < 0 ? '-' : '') + mono(co[r], n - r)) + '</td></tr>';
      }
      o += tb2 + '</table></div>';
      o += row('Answer:', wrap(bin(p, q) + '^{' + n + '} = ' + poly(list)));
      var sum = co.reduce(function (a, b) { return a + b; }, 0);
      o += row('Check by putting ' + H.tex('x = 1') + ':', H.tex('\\text{sum of coefficients} = (' + p + (q < 0 ? ' - ' : ' + ') + Math.abs(q) + ')^{' + n + '} = ' + tb(p + q) + '^{' + n + '} = ' + Math.pow(p + q, n)) + (sum === Math.pow(p + q, n) ? ' &nbsp; <b style="color:' + GREEN + '">matches the coefficients added.</b>' : ''));
      var pn = Math.pow(p, n);
      o += '<p class="oc-small" style="margin:8px 0 0">' + H.rich(Math.abs(p) > 1 ? 'Watch the number part: $(' + px + ')^{' + n + '} = (' + p + ')^{' + n + '}x^{' + n + '} = ' + (pn < 0 ? '-' : '') + mono(pn, n) + '$, not $' + p + 'x^{' + n + '}$. The ' + p + ' is raised to the power as well.' : 'Watch the signs: with a minus sign inside a bracket, the sign of each term comes from the power of the negative part.') + '</p>';
      out('expand-out', o);
    }
  };

  /* ---- Lab 3: sums of binomial coefficients ---- */
  SIM.sums = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('smode', [['all', 'Add them all'], ['alt', 'Alternate signs'], ['half', 'Even and odd places']]) + '</div>' + H.slider('sn', 'power $n$', 1, 20, 1) + H.canvas('sums-cv', 240) + '<div class="oc-out" id="sums-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var n = ci(S.sn, 1, 20), mode = S.smode, r, v = [];
      for (r = 0; r <= n; r++) v.push(C(n, r));
      var Cv = H.ctx2d('sums-cv');
      if (Cv) {
        var g = Cv.g, W = Cv.w, Hh = Cv.h, mx = C(n, Math.floor(n / 2)), bw = (W - 20) / (n + 1), base = Hh - 22;
        H.line(g, 10, base, W - 10, base, INK, 1.2);
        v.forEach(function (c, k) {
          var x = 10 + k * bw + bw * 0.12, w = bw * 0.76, h = c / mx * (Hh - 52), col = NAVY;
          if (mode === 'alt') col = k % 2 ? RED : NAVY; if (mode === 'half') col = k % 2 ? VIO : OR;
          g.fillStyle = col; g.fillRect(x, base - h, w, Math.max(1, h));
          if (bw > 22 || k % 2 === 0) H.lab(g, String(k), x + w / 2, Hh - 8, GREY, 'center', '10px sans-serif');
          if (bw > 30) H.lab(g, String(c), x + w / 2, base - h - 4, col, 'center', '10px sans-serif');
        });
        H.labIn(g, mode === 'alt' ? 'navy: +   red: −' : mode === 'half' ? 'orange: r even   violet: r odd' : 'bars: nCr for r = 0 to ' + n, W - 12, 14, INK, 'right', 'bold 11px sans-serif', W);
      }
      var o = '', P = Math.pow(2, n), P1 = Math.pow(2, n - 1);
      if (mode === 'all') {
        o += row('Add the row:', H.rich(v.join(' + ') + ' = ' + P));
        o += row('Why:', H.tex('(1 + x)^{' + n + '} = \\sum_{r = 0}^{' + n + '} ' + nc(n, 'r') + 'x^r') + ' &nbsp; put ' + H.tex('x = 1') + ': ' + H.tex('\\sum ' + nc(n, 'r') + ' = 2^{' + n + '} = ' + P));
        o += row('Counting meaning:', H.rich('a set of $' + n + '$ objects has $2^{' + n + '} = ' + P + '$ subsets: each object is either in or out.'));
      } else if (mode === 'alt') {
        o += row('Alternate the signs:', H.rich(v.map(function (c, k) { return (k ? (k % 2 ? ' − ' : ' + ') : '') + c; }).join('') + ' = 0'));
        o += row('Why:', H.rich('put $x = -1$ in $(1 + x)^{' + n + '}$: the left side is $0^{' + n + '} = 0$.'));
      } else {
        var ev = v.filter(function (c, k) { return k % 2 === 0; }), od = v.filter(function (c, k) { return k % 2 === 1; });
        o += row('Even places (r = 0, 2, 4, …):', H.rich(ev.join(' + ') + ' = ' + P1));
        o += row('Odd places (r = 1, 3, 5, …):', H.rich(od.join(' + ') + ' = ' + P1));
        o += row('Why:', H.rich('the two sums add to $2^{' + n + '}$ (put $x = 1$) and their difference is $0$ (put $x = -1$). So each is half of $2^{' + n + '}$, that is $2^{' + (n - 1) + '} = ' + P1 + '$.'));
      }
      o += '<p class="oc-small" style="margin:8px 0 0">' + H.rich('These are sums of the binomial coefficients ${}^nC_r$ only. For $(2 + 3x)^{' + n + '}$ the sum of all the coefficients is $(2 + 3)^{' + n + '} = 5^{' + n + '}$, not $2^{' + n + '}$.') + '</p>';
      out('sums-out', o);
    }
  };

  /* ---- Lab 4: approximate (1 + x)^n with a few terms ---- */
  SIM.approx = {
    html: function () {
      return H.slider('ax', 'small part $x$', -0.2, 0.2, 0.01) + H.slider('an', 'power $n$', 2, 15, 1) + H.slider('ak', 'terms kept', 1, 6, 1) + H.canvas('approx-cv', 260) + '<div class="oc-out" id="approx-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var x = Math.max(-0.2, Math.min(0.2, Math.round((+S.ax || 0) * 100) / 100)), n = ci(S.an, 2, 15), k = ci(S.ak, 1, 6), m = Math.min(k - 1, n), r;
      var ex = function (t) { return Math.pow(1 + t, n); }, ap = function (t) { var s = 0, j; for (j = 0; j <= m; j++) s += C(n, j) * Math.pow(t, j); return s; };
      var Cv = H.ctx2d('approx-cv');
      if (Cv) {
        var lo = Infinity, hi = -Infinity, i, t;
        for (i = 0; i <= 80; i++) { t = -0.2 + 0.4 * i / 80; [ex(t), ap(t)].forEach(function (y) { lo = Math.min(lo, y); hi = Math.max(hi, y); }); }
        lo = Math.min(lo, 0); var pd = (hi - lo) * 0.08 || 1;
        var ax = H.axes(Cv, { xmin: -0.2, xmax: 0.2, ymin: lo - pd, ymax: hi + pd, xl: 'x', yl: 'y' });
        H.curve(Cv, ax, ex, NAVY, 2.6); H.curve(Cv, ax, ap, OR, 2, -0.2, 0.2);
        H.dot(Cv.g, ax.X(x), ax.Y(ex(x)), NAVY, 5); H.dot(Cv.g, ax.X(x), ax.Y(ap(x)), OR, 4);
        H.labIn(Cv.g, 'navy: (1 + x)^' + n + '    orange: first ' + k + ' term' + (k > 1 ? 's' : ''), ax.r - 4, ax.t + 12, INK, 'right', 'bold 11px sans-serif', Cv.w);
      }
      var tbl = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>' + H.tex('r') + '</th><th>' + H.tex('T_{r + 1} = ' + nc('n', 'r') + 'x^r') + '</th><th>Value</th><th>Running total</th></tr>', run = 0;
      for (r = 0; r <= m; r++) { var tv = C(n, r) * Math.pow(x, r); run += tv; tbl += '<tr><td>' + r + '</td><td>' + H.tex(nc(n, r) + '\\,(' + dec(x, 2) + ')^{' + r + '} = ' + C(n, r) + ' \\times ' + tb(Math.pow(x, r), 10)) + '</td><td>' + H.tex(dec(tv, 8)) + '</td><td>' + H.tex(dec(run, 8)) + '</td></tr>'; }
      tbl += '</table></div>';
      var e = ex(x), err = Math.abs(e - run);
      var o = row('Write the number as ' + H.tex('(1 + x)^n') + ':', H.tex('(' + dec(1 + x, 2) + ')^{' + n + '} = (1 ' + (x < 0 ? '- ' : '+ ') + dec(Math.abs(x), 2) + ')^{' + n + '}'));
      o += tbl;
      o += row('Value from ' + k + ' term' + (k > 1 ? 's' : '') + ':', H.tex(dec(run, 8)) + ' &nbsp; Exact (calculator): ' + H.tex(dec(e, 8)));
      o += row('Error:', H.tex(dec(err, 8)) + (Math.abs(e) > 1e-12 ? ' &nbsp; (' + H.tex(dec(err / Math.abs(e) * 100, 4) + '\\%') + ' of the value)' : ''));
      var nx = Math.abs(n * x);
      o += '<p class="oc-small" style="margin:8px 0 0">' + H.rich(k === 2 ? 'Two terms give $1 + nx = 1 ' + (x < 0 ? '- ' : '+ ') + dec(nx, 2) + '$. ' + (nx > 0.3 ? 'Here $nx$ is not small, so the next term $\\dfrac{n(n - 1)}{2}x^2$ still matters: add terms.' : 'This is close because $nx$ is small.') : 'Each extra term is smaller than the last only while $|x|$ is small. Keep $|nx|$ small and two or three terms are enough.') + '</p>';
      out('approx-out', o);
    }
  };

  /* ---- Lab 5 (JEE): general term and the term independent of x ---- */
  function gbin(a, b, k, n) { return '\\left(x' + (a > 1 ? '^{' + a + '}' : '') + (k < 0 ? ' - ' : ' + ') + '\\dfrac{' + Math.abs(k) + '}{x' + (b > 1 ? '^{' + b + '}' : '') + '}\\right)^{' + n + '}'; }
  SIM.gterm = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('gk', [[1, '$c = 1$'], [2, '$c = 2$'], [3, '$c = 3$'], [-1, '$c = -1$'], [-2, '$c = -2$']]) + '</div>' +
        H.slider('gn', 'power $n$', 2, 12, 1) + H.slider('ga', 'power of $x$ in the first part, $p$', 1, 3, 1) + H.slider('gb', 'power of $x$ under $c$, $q$', 1, 3, 1) + H.slider('gr', 'look at $r$', 0, 12, 1) +
        H.canvas('gterm-cv', 240) + '<div class="oc-out" id="gterm-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var n = ci(S.gn, 2, 12), a = ci(S.ga, 1, 3), b = ci(S.gb, 1, 3), k = +S.gk || 1, r = Math.min(ci(S.gr, 0, 12), n), j, co = [], pw = [];
      for (j = 0; j <= n; j++) { co.push(C(n, j) * Math.pow(k, j)); pw.push(a * (n - j) - b * j); }
      var r0 = a * n / (a + b), has = Math.abs(r0 - Math.round(r0)) < 1e-9;
      var Cv = H.ctx2d('gterm-cv');
      if (Cv) {
        var g = Cv.g, W = Cv.w, Hh = Cv.h, mx = Math.max.apply(null, co.map(Math.abs)), bw = (W - 20) / (n + 1), base = Hh - 36;
        H.line(g, 10, base, W - 10, base, INK, 1.2);
        co.forEach(function (c, i) {
          var x = 10 + i * bw + bw * 0.15, w = bw * 0.7, h = Math.log(1 + Math.abs(c)) / Math.log(1 + mx) * (Hh - 70), col = pw[i] === 0 ? GREEN : i === r ? OR : (c < 0 ? RED : '#9aa7c7');
          g.fillStyle = col; g.fillRect(x, base - h, w, Math.max(1, h));
          H.lab(g, 'x^' + pw[i], x + w / 2, base + 13, pw[i] === 0 ? GREEN : GREY, 'center', (bw < 34 ? '8px' : '10px') + ' sans-serif');
          H.lab(g, 'T' + (i + 1), x + w / 2, base + 26, i === r ? OR : GREY, 'center', (bw < 34 ? '8px' : '10px') + ' sans-serif');
        });
        H.labIn(g, 'bar height: size of coefficient (log scale)   green: no x', W - 12, 14, INK, 'right', 'bold 11px sans-serif', W);
      }
      var o = row('Binomial:', H.tex(gbin(a, b, k, n)));
      o += row('General term:', wrap('T_{r + 1} = ' + nc(n, 'r') + '\\,\\left(x' + (a > 1 ? '^{' + a + '}' : '') + '\\right)^{' + n + ' - r}\\left(\\dfrac{' + k + '}{x' + (b > 1 ? '^{' + b + '}' : '') + '}\\right)^{r} = ' + nc(n, 'r') + (k === 1 ? '' : '\\,(' + k + ')^{r}') + '\\,x^{' + (a * n) + ' - ' + (a + b) + 'r}'));
      o += row('At r = ' + r + ', the term number is ' + (r + 1) + ':', wrap('T_{' + (r + 1) + '} = ' + nc(n, r) + (k === 1 ? '' : '\\,(' + k + ')^{' + r + '}') + '\\,x^{' + (a * n) + ' - ' + (a + b) * r + '} = ' + C(n, r) + (k === 1 ? '' : ' \\times ' + tb(Math.pow(k, r))) + '\\,x^{' + pw[r] + '} = ' + (pw[r] === 0 ? co[r] : (co[r] < 0 ? '-' : '') + mono(co[r], pw[r]))));
      o += row('Term independent of ' + H.tex('x') + ':', H.tex(a * n + ' - ' + (a + b) + 'r = 0 \\Rightarrow r = \\dfrac{' + a * n + '}{' + (a + b) + '}' + (has ? ' = ' + Math.round(r0) : '')) + ' &nbsp; ' +
        (has ? 'so it is ' + H.tex('T_{' + (Math.round(r0) + 1) + '} = ' + nc(n, Math.round(r0)) + (k === 1 ? '' : '\\,(' + k + ')^{' + Math.round(r0) + '}') + ' = ' + co[Math.round(r0)]) + '. Note the term number is ' + (Math.round(r0) + 1) + ', not ' + Math.round(r0) + '.' : '<b style="color:' + RED + '">not a whole number, so no term is free of ' + H.tex('x') + ' (its value is ' + H.tex('0') + ').</b>'));
      out('gterm-out', o);
    }
  };

  /* ---- Lab 6 (JEE): middle term and greatest coefficient of (1 + kx)^n ---- */
  SIM.middle = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('mk', [[1, '$(1 + x)^n$'], [2, '$(1 + 2x)^n$'], [3, '$(1 + 3x)^n$']]) + '</div>' + H.slider('mn', 'power $n$', 1, 16, 1) + H.canvas('middle-cv', 240) + '<div class="oc-out" id="middle-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var n = ci(S.mn, 1, 16), k = ci(S.mk, 1, 3), r, co = [];
      for (r = 0; r <= n; r++) co.push(C(n, r) * Math.pow(k, r));
      var mids = n % 2 ? [(n - 1) / 2, (n + 1) / 2] : [n / 2], best = Math.max.apply(null, co), bi = [];
      co.forEach(function (c, i) { if (c === best) bi.push(i); });
      var Cv = H.ctx2d('middle-cv');
      if (Cv) {
        var g = Cv.g, W = Cv.w, Hh = Cv.h, bw = (W - 20) / (n + 1), base = Hh - 22;
        H.line(g, 10, base, W - 10, base, INK, 1.2);
        co.forEach(function (c, i) {
          var x = 10 + i * bw + bw * 0.12, w = bw * 0.76, h = c / best * (Hh - 56), isB = bi.indexOf(i) > -1, isM = mids.indexOf(i) > -1;
          g.fillStyle = isB ? OR : NAVY; g.globalAlpha = isB || isM ? 1 : 0.35; g.fillRect(x, base - h, w, Math.max(1, h)); g.globalAlpha = 1;
          if (isM) { g.strokeStyle = VIO; g.lineWidth = 2.5; g.strokeRect(x - 2, base - h - 2, w + 4, h + 2); }
          if (bw > 18 || i % 2 === 0) H.lab(g, 'T' + (i + 1), x + w / 2, Hh - 8, isM ? VIO : GREY, 'center', (bw < 30 ? '8px' : '10px') + ' sans-serif');
        });
        H.labIn(g, 'violet frame: middle term   orange: greatest coefficient', W - 12, 14, INK, 'right', 'bold 11px sans-serif', W);
      }
      var lbl = '(1 + ' + (k === 1 ? '' : k) + 'x)^{' + n + '}';
      var o = row('Number of terms:', H.tex(String(n + 1)) + (n % 2 ? ' (even), so there are two middle terms.' : ' (odd), so there is one middle term.'));
      o += row('Middle term' + (mids.length > 1 ? 's' : '') + ':', mids.map(function (m) { return H.tex('T_{' + (m + 1) + '} = ' + nc(n, m) + (k > 1 ? '\\,(' + k + 'x)^{' + m + '} = ' + C(n, m) + ' \\times ' + Math.pow(k, m) + '\\,x^{' + m + '}' : '\\,x^{' + m + '}') + ' = ' + (co[m] === 1 ? '' : co[m]) + (m === 0 ? (co[m] === 1 ? '1' : '') : 'x' + (m === 1 ? '' : '^{' + m + '}'))); }).join(' &nbsp; and &nbsp; '));
      var mm = (n + 1) * k / (k + 1);
      o += row('Greatest coefficient:', H.tex(String(best)) + ', in ' + bi.map(function (i) { return H.tex('T_{' + (i + 1) + '}'); }).join(' and ') + '.');
      o += row('Ratio test:', wrap('\\dfrac{\\text{coeff of } T_{r + 1}}{\\text{coeff of } T_{r}} = \\dfrac{(' + n + ' - r + 1)\\times ' + k + '}{r} \\ge 1 \\iff r \\le \\dfrac{' + (n + 1) * k + '}{' + (k + 1) + '}' + (Math.abs(mm - Math.round(mm)) < 1e-9 ? ' = ' + Math.round(mm) : Math.abs(mm * 100 - Math.round(mm * 100)) < 1e-9 ? ' = ' + dec(mm, 2) : ' \\approx ' + dec(mm, 2))));
      var same = bi.every(function (i) { return mids.indexOf(i) > -1; });
      o += '<p style="margin:8px 0 0"><b style="color:' + (same ? GREEN : RED) + '">' + (same ? 'Here the greatest coefficient is at the middle.' : 'Here the greatest coefficient is not at the middle.') + '</b> ' + H.rich(k === 1 ? 'For $(1 + x)^n$ the binomial coefficients rise to the middle and fall after it, so this always happens.' : 'The factor $' + k + '^r$ grows with $r$ and pushes the largest coefficient towards the later terms. “Middle term = greatest” is true only for $(1 + x)^n$.') + '</p>';
      out('middle-out', o);
    }
  };

  var START = {
    lead: 'The binomial theorem gives $(a + b)^n$ in one line for any positive integer $n$, without multiplying the brackets out. The coefficients are the numbers ${}^nC_r$ from Chapter 6, and they also form Pascal’s triangle. Learn the pattern of powers, practise expansions with numbers and negative signs, and use the theorem for quick values and divisibility.',
    steps: [
      ['Revise ${}^nC_r$.', 'From Chapter 6: ${}^nC_r = \\dfrac{n!}{r!(n - r)!}$, ${}^nC_r = {}^nC_{n - r}$ and Pascal’s rule.'],
      ['Build Pascal’s triangle to row 8.', 'Write it from memory once. It is the fastest way to expand small powers.'],
      ['Learn the statement.', 'Powers of $a$ fall from $n$ to $0$, powers of $b$ rise from $0$ to $n$, coefficients ${}^nC_r$, $n + 1$ terms.'],
      ['Expand with numbers and signs.', '$(2x + 3)^4$, $\\left(x - \\dfrac{1}{x}\\right)^6$, $(x^2 + \\dfrac{3}{x})^4$. Bracket every part before raising it to a power.'],
      ['Applications.', 'Values such as $99^5$, comparisons such as $(1.1)^{10000}$ and $1000$, and divisibility proofs.'],
      ['For JEE, add the general term.', 'Coefficient of $x^k$, term independent of $x$, middle terms and the greatest coefficient.']
    ],
    note: 'The CBSE 2025-26 syllabus names: historical perspective, statement and proof of the binomial theorem for positive integral indices, Pascal’s triangle, and simple applications. It lists the general and middle term of the binomial expansion as deleted, so those two topics are marked JEE here.',
    facts: [
      ['(a + b)^n = \\sum_{r = 0}^{n} {}^nC_r\\,a^{n - r}b^r', 'The theorem, for a positive integer $n$'],
      ['{}^nC_{r - 1} + {}^nC_r = {}^{n + 1}C_r', 'Pascal’s rule: the triangle’s addition'],
      ['\\sum_{r = 0}^{n} {}^nC_r = 2^n', 'Each row of the triangle adds to $2^n$'],
      ['n + 1 \\text{ terms}', 'and the two powers in each term add to $n$'],
      ['(x - y)^n:\\ (-1)^r\\,{}^nC_r', 'A minus inside makes the signs alternate'],
      ['T_{r + 1} = {}^nC_r\\,a^{n - r}b^r', 'JEE: the general term is the $(r + 1)$th']
    ],
    board: ['Expansions and short proofs', 'Expect an expansion of a binomial such as $(2x - 3)^4$ or $\\left(x + \\dfrac{1}{x}\\right)^6$, a “find $(a + b)^4 - (a - b)^4$ and hence evaluate” question, a value such as $(102)^5$ by expansion, or a divisibility proof. The statement and proof of the theorem can also be asked.'],
    jee: 'JEE Main tests the general term (coefficient of $x^k$, term independent of $x$), the middle term, sums of binomial coefficients and remainders of large powers.'
  };

  var SIMS = [
    { id: 'pascal', icon: '🔺', title: 'Pascal’s triangle explorer', desc: 'Pick a row and an entry. See Pascal’s rule, the symmetry and the odd-number pattern, with ${}^nC_r$ worked out.' },
    { id: 'expand', icon: '🧮', title: 'Expansion builder for $(px + q)^n$', desc: 'Choose $p$, $q$ and $n$. Every term is built from ${}^nC_r$, with coefficient bars and the sum-of-coefficients check.' },
    { id: 'sums', icon: '➕', title: 'Sums of binomial coefficients', desc: 'Add a whole row, alternate the signs, or split even and odd places, and see why the answers are $2^n$, $0$ and $2^{n - 1}$.' },
    { id: 'approx', icon: '🔍', title: 'Values with a few terms', desc: 'Find $(1 + x)^n$ for small $x$ from the first few terms and watch the error shrink as terms are added.' },
    { id: 'gterm', icon: '🎯', title: 'General term finder (JEE)', desc: 'For $\\left(x^p + \\dfrac{c}{x^q}\\right)^n$ see the power of $x$ in every term and find the term independent of $x$.' },
    { id: 'middle', icon: '⚖️', title: 'Middle term and greatest coefficient (JEE)', desc: 'Compare the middle term of $(1 + kx)^n$ with the term that has the greatest coefficient.' }
  ];

  var SHEET = [
    { title: 'Pascal’s triangle, rows 0 to 8', head: ['Row $n$', 'Coefficients of $(a + b)^n$', 'Row sum'],
      rows: [['0', '1', '1'], ['1', '1, 1', '2'], ['2', '1, 2, 1', '4'], ['3', '1, 3, 3, 1', '8'], ['4', '1, 4, 6, 4, 1', '16'], ['5', '1, 5, 10, 10, 5, 1', '32'], ['6', '1, 6, 15, 20, 15, 6, 1', '64'], ['7', '1, 7, 21, 35, 35, 21, 7, 1', '128'], ['8', '1, 8, 28, 56, 70, 56, 28, 8, 1', '256']],
      note: 'Each entry is the sum of the two entries above it.' },
    { title: 'Expansions worth knowing by heart', head: ['Expression', 'Expansion'],
      rows: [
        ['$(a + b)^2$', '$a^2 + 2ab + b^2$'],
        ['$(a + b)^3$', '$a^3 + 3a^2b + 3ab^2 + b^3$'],
        ['$(a + b)^4$', '$a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$'],
        ['$(a + b)^4 + (a - b)^4$', '$2(a^4 + 6a^2b^2 + b^4)$'],
        ['$(a + b)^4 - (a - b)^4$', '$8ab(a^2 + b^2)$'],
        ['$(1 + x)^n$', '$1 + nx + \\dfrac{n(n - 1)}{2}x^2 + \\dots + x^n$']
      ] },
    { title: 'Which tool for which question?', head: ['Question asks for', 'Do this'],
      rows: [
        ['Expansion of a small power', 'Use the row of Pascal’s triangle and bracket every part'],
        ['A value like $(99)^5$ or $(1.02)^6$', 'Split at a round number and expand'],
        ['“Show that … is divisible by $k^2$”', 'Write the base as $1 + k$; all terms after the second contain $k^2$'],
        ['Sum of binomial coefficients', 'Put $x = 1$ (or $x = -1$) in $(1 + x)^n$'],
        ['Coefficient of $x^k$ (JEE)', 'Write $T_{r + 1}$, collect powers of $x$, solve for $r$'],
        ['Middle term (JEE)', '$n$ even: $T_{n/2 + 1}$. $n$ odd: $T_{(n + 1)/2}$ and $T_{(n + 3)/2}$']
      ] }
  ];

  var EXAM = {
    lead: 'This is a short chapter with a fixed set of question types. Marks come from setting out each expansion term by term with brackets, and from writing the reason in proofs, not just the algebra.',
    memory: [
      'The statement $(a + b)^n = \\sum_{r = 0}^{n} {}^nC_r\\,a^{n - r}b^r$ and the three facts: $n + 1$ terms, powers falling and rising, powers adding to $n$.',
      'The counting proof: choose $b$ from $r$ of the $n$ brackets in ${}^nC_r$ ways.',
      'Pascal’s triangle to row 8 and Pascal’s rule ${}^nC_{r - 1} + {}^nC_r = {}^{n + 1}C_r$.',
      'The special cases $(x - y)^n$ and $(1 + x)^n$, and the sums $2^n$ and $0$.',
      'The divisibility pattern: $(1 + k)^n = 1 + nk + k^2[\\dots]$.',
      'For JEE: $T_{r + 1} = {}^nC_r\\,a^{n - r}b^r$ and the middle-term positions.'
    ],
    board: [
      'Write the formula first, then each term with brackets: ${}^4C_1(2x)^3(3)$, then simplify.',
      'Use Pascal’s triangle for powers up to about 6 and say so.',
      'In “hence evaluate” questions, use the identity you just proved instead of expanding again.',
      'In divisibility proofs end with “where $k$ is an integer, so the expression is divisible by …”.',
      'Check one or two terms by adding the powers: they must total $n$.'
    ],
    jee: [
      'For a coefficient, never expand: write $T_{r + 1}$ and solve for $r$ in one line.',
      'Remember the term number is $r + 1$. Many wrong options use $r$.',
      'For sums of coefficients, substitute $x = 1$ or $x = -1$ in a known expansion.',
      'For remainders, write the base close to a multiple of the divisor, such as $7^2 = 50 - 1$.',
      'The greatest coefficient of $(1 + kx)^n$ comes from the ratio test, not from the middle.'
    ],
    plan: [
      ['Day 1', 'Revise ${}^nC_r$. Build Pascal’s triangle to row 8. Learn the statement and write the counting proof twice.'],
      ['Day 2', 'Ten expansions with numbers, minus signs and powers of $x$ such as $\\dfrac{1}{x}$ and $x^2$.'],
      ['Day 3', 'Special cases, sums of coefficients and three “find $(a + b)^n \\pm (a - b)^n$ and hence evaluate” questions.'],
      ['Day 4', 'Applications: values by expansion, comparisons and divisibility proofs. For JEE, add general term, term independent of $x$ and middle terms, then a timed mixed set.']
    ]
  };

  M11start({ n: 7, title: 'Binomial Theorem', start: START, T: T, SIMS: SIMS,
    S: { pmode: 'rule', pn: 5, pr: 2, ep: 2, eq: 3, en: 4, smode: 'all', sn: 6, ax: 0.02, an: 10, ak: 3, gk: 1, gn: 9, ga: 2, gb: 1, gr: 3, mk: 1, mn: 10 },
    SIM: SIM, sheet: SHEET, exam: EXAM });
})();
