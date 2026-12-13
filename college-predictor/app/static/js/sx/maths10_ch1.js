/* Maths Studio (CBSE Class 10), Chapter 1 Real Numbers: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 10 (rationalised): the Fundamental Theorem of Arithmetic, HCF and LCM, and irrationality proofs. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a prime in a small orange disc, a composite in plain navy text
  function ball(x, y, t, o) { o = o || {}; var r = o.r || 10; return F.circ(x, y, r, { fill: o.fill || C.or2, c: o.c || C.or, w: 1.3 }) + F.lab(x, y + 0.5, t, { s: o.s || 11, b: 1, c: o.tc || C.or }); }
  // a factor tree: nodes [x, y, label, prime], edges [parent, child]
  function tree(w, h, nodes, edges, cap, label) {
    var s = '';
    edges.forEach(function (e) {
      var a = nodes[e[0]], b = nodes[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), g1 = 10, g2 = 11;
      s += F.line(a[0] + dx / L * g1, a[1] + dy / L * g1, b[0] - dx / L * g2, b[1] - dy / L * g2, { c: C.navy, w: 1.3 });
    });
    nodes.forEach(function (p) { s += p[3] ? ball(p[0], p[1], p[2]) : T(p[0], p[1], p[2], { s: 12 }); });
    if (cap) s += T(w / 2, h - 9, cap, { s: 10.5, c: C.ink });
    return F.svg(w, h, s, label);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figTree(big) {
    var k = big ? 1.15 : 1, X = function (x) { return x * k; }, Y = function (y) { return y * (big ? 1.08 : 1); };
    var N = [[95, 12, '3150'], [50, 42, '50'], [140, 42, '63'], [28, 74, '2', 1], [72, 74, '25'], [118, 74, '7', 1], [162, 74, '9'], [56, 104, '5', 1], [88, 104, '5', 1], [146, 104, '3', 1], [178, 104, '3', 1]];
    N = N.map(function (p) { return [X(p[0]), Y(p[1]), p[2], p[3]]; });
    var w = Math.round(196 * k), h = Math.round(Y(104) + 30);
    return tree(w, h, N, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7], [4, 8], [6, 9], [6, 10]], '3150 = 2 × 3² × 5² × 7',
      'a factor tree for 3150: it splits into 50 and 63, then into the primes 2, 5, 5, 7, 3 and 3');
  }
  function figVenn() {
    var s = '<circle cx="72" cy="52" r="38" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.5"/>' +
      '<circle cx="122" cy="52" r="38" fill="' + C.or2 + '" fill-opacity=".55" stroke="' + C.or + '" stroke-width="1.5"/>';
    s += T(58, 8, '12 = 2² × 3') + T(140, 8, '18 = 2 × 3²', { c: C.or });
    s += ball(52, 52, '2', { r: 9, fill: '#ffffff', c: C.navy, tc: C.navy }) + ball(97, 40, '2', { r: 9 }) + ball(97, 64, '3', { r: 9 }) + ball(142, 52, '3', { r: 9, fill: '#ffffff', c: C.navy, tc: C.navy });
    s += T(97, 104, 'HCF = 2 × 3 = 6 (the overlap)', { s: 10, c: C.ink }) + T(97, 118, 'LCM = 2² × 3² = 36 (everything)', { s: 10, c: C.ink });
    return F.svg(194, 126, s, 'prime factors of 12 and 18 in two overlapping circles: the shared 2 and 3 give the HCF 6, all the primes together give the LCM 36');
  }
  function figCoprime() {
    var s = F.circ(52, 46, 32, { fill: C.f1 }) + F.circ(140, 46, 32, { fill: C.or2, c: C.or });
    s += T(52, 6, '8 = 2³') + T(140, 6, '15 = 3 × 5', { c: C.or });
    s += ball(40, 40, '2', { r: 8.5 }) + ball(64, 40, '2', { r: 8.5 }) + ball(52, 60, '2', { r: 8.5 }) + ball(128, 46, '3', { r: 8.5 }) + ball(152, 46, '5', { r: 8.5 });
    s += T(96, 46, '?', { c: C.mut, s: 14 }) + T(96, 94, 'no common prime', { s: 10.5, c: C.ink }) + T(96, 108, 'HCF = 1, LCM = 8 × 15 = 120', { s: 10.5, c: C.or });
    return F.svg(192, 116, s, 'the co-prime numbers 8 and 15 share no prime factor, so their HCF is 1 and their LCM is their product 120');
  }
  function figZero() {
    var s = T(34, 22, '10 =', { a: 'end', s: 12 }) + ball(52, 22, '2') + T(70, 22, '×', { c: C.ink }) + ball(88, 22, '5') + T(150, 22, 'ends in 0', { c: C.ok, s: 10.5 });
    s += T(34, 62, '6ⁿ =', { a: 'end', s: 12 }) + ball(52, 62, '2') + T(70, 62, '×', { c: C.ink }) + ball(88, 62, '3', { fill: C.f1, c: C.navy, tc: C.navy }) +
      F.circ(122, 62, 10, { c: C.bad, w: 1.3, dash: 1 }) + T(122, 62.5, '5', { c: C.bad }) + F.line(112, 72, 132, 52, { c: C.bad, w: 1.8 }) + T(158, 62, 'no 5', { c: C.bad, s: 10.5, a: 'start' });
    s += T(98, 96, 'a final 0 needs both 2 and 5', { s: 10.5, c: C.ink });
    return F.svg(196, 106, s, 'ten is 2 times 5, so a number ends in 0 only if both 2 and 5 are prime factors; 6 to the power n has only 2 and 3, so it never ends in 0');
  }
  function figBells() {
    var x0 = 18, u = 4, y = 56, s = F.line(x0 - 4, y, x0 + 42 * u, y, { c: C.mut, w: 1.2 }), t;
    for (t = 0; t <= 40; t += 6) s += F.line(x0 + t * u, y - 3, x0 + t * u, y + 3, { c: C.mut, w: 1 });
    [0, 12, 24].forEach(function (a) { s += F.path('M' + (x0 + a * u) + ' ' + y + ' Q' + (x0 + (a + 6) * u) + ' ' + (y - 30) + ' ' + (x0 + (a + 12) * u) + ' ' + y, { c: C.navy, w: 1.5 }); });
    [0, 18].forEach(function (a) { s += F.path('M' + (x0 + a * u) + ' ' + y + ' Q' + (x0 + (a + 9) * u) + ' ' + (y + 40) + ' ' + (x0 + (a + 18) * u) + ' ' + y, { c: C.or, w: 1.5 }); });
    s += F.dot(x0 + 36 * u, y, C.or, 4) + T(x0 + 36 * u + 10, y - 36, 'together at 36', { c: C.or, s: 10.5, a: 'end' });
    s += T(x0 + 6 * u, y - 24, '12', { s: 10 }) + T(x0 + 9 * u, y + 28, '18', { s: 10, c: C.or });
    s += F.lab(x0, y + 10, '0', { s: 9.5, c: C.mut }) + F.lab(x0 + 36 * u, y + 10, '36', { s: 9.5, c: C.mut, b: 1 });
    return F.svg(196, 106, s, 'jumps of 12 above a number line and jumps of 18 below it first land on the same point at 36, the LCM');
  }
  function figBars() {
    var x0 = 36, u = 7, s = '';
    [[12, 26, C.f1, C.navy], [18, 60, C.or2, C.or]].forEach(function (b) {
      s += F.lab(x0 - 8, b[1] + 9, String(b[0]), { s: 11, b: 1, c: b[3], a: 'end' });
      for (var i = 0; i < b[0] / 6; i++) s += F.rect(x0 + i * 6 * u, b[1], 6 * u, 18, { fill: b[2], c: b[3], w: 1.3, r: 2 }) + F.lab(x0 + i * 6 * u + 3 * u, b[1] + 9.5, '6', { s: 10, b: 1, c: b[3] });
    });
    s += T(96, 100, 'largest equal piece: HCF = 6', { s: 10.5, c: C.ink });
    return F.svg(190, 110, s, 'bars of length 12 and 18 cut into equal pieces of 6, the largest piece that fits both exactly');
  }
  function figRoot2() {
    var x0 = 30, u = 60, y = 86, d = Math.SQRT2 * u, s = '';
    s += F.line(12, y, 184, y, { c: C.mut, w: 1.2 }) + '<path d="M190 ' + y + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
    s += F.rect(x0, y - u, u, u, { fill: C.f1, c: C.navy, w: 1.4 }) + F.line(x0, y, x0 + u, y - u, { c: C.or, w: 1.8 });
    s += F.path('M' + (x0 + u) + ' ' + (y - u) + ' A' + d.toFixed(1) + ' ' + d.toFixed(1) + ' 0 0 1 ' + (x0 + d).toFixed(1) + ' ' + y, { c: C.or, w: 1.4, dash: 1 });
    [0, 1, 2].forEach(function (k) { s += F.line(x0 + k * u, y - 3, x0 + k * u, y + 3, { c: C.mut, w: 1 }) + F.lab(x0 + k * u, y + 11, String(k), { s: 10, c: C.mut }); });
    s += F.dot(x0 + d, y, C.or, 3.5) + M(x0 + d, y + 13, '√2') + M(x0 + u / 2 - 9, y - u / 2 - 6, '√2', { s: 11.5 }) + M(x0 + u + 8, y - u / 2, '1', { s: 11.5, c: C.navy });
    return F.svg(196, 108, s, 'the diagonal of a unit square is root 2 long; swung down onto the number line it lands at about 1.414');
  }
  function figClass() {
    var s = F.rect(6, 6, 184, 104, { r: 10, fill: C.paper, c: C.navy, w: 1.4 }) + T(98, 18, 'Real numbers');
    s += F.rect(14, 30, 82, 72, { r: 8, fill: C.f1, c: C.navy, w: 1.2 }) + T(55, 42, 'Rational', { s: 10.5 });
    s += F.rect(102, 30, 80, 72, { r: 8, fill: C.or2, c: C.or, w: 1.2 }) + T(142, 42, 'Irrational', { s: 10.5, c: C.or });
    ['−3, 0, 7', '2/5, 0.75', '0.333…'].forEach(function (t, i) { s += F.lab(55, 60 + i * 15, t, { s: 10, c: C.ink }); });
    ['√2, √3, √5', 'π', '3 + 2√5'].forEach(function (t, i) { s += F.lab(142, 60 + i * 15, t, { s: 10, c: C.ink }); });
    return F.svg(196, 116, s, 'the real numbers split into rationals, such as integers, fractions and repeating decimals, and irrationals, such as root 2, root 3, root 5 and pi');
  }
  function figSq() {
    var s = T(54, 22, 'a = 6', { a: 'end', s: 11 }) + ball(72, 22, '2', { r: 9 }) + ball(96, 22, '3', { r: 9, fill: C.f1, c: C.navy, tc: C.navy });
    s += T(54, 54, 'a² = 36', { a: 'end', s: 11 }) + ball(72, 54, '2', { r: 9 }) + ball(96, 54, '2', { r: 9 }) + ball(120, 54, '3', { r: 9, fill: C.f1, c: C.navy, tc: C.navy }) + ball(144, 54, '3', { r: 9, fill: C.f1, c: C.navy, tc: C.navy });
    s += T(98, 82, 'same primes, each twice', { s: 10.5, c: C.ink }) + T(98, 98, 'so p | a² ⟹ p | a for a prime p', { s: 10.5, c: C.or });
    return F.svg(196, 108, s, 'six is 2 times 3 and thirty-six is 2 times 2 times 3 times 3: squaring brings in no new prime, so a prime dividing a squared divides a');
  }
  function figProof() {
    var rows = ['Assume √p = a/b, co-prime', 'Square: p b² = a²', 'So p | a², hence p | a', 'Put a = pc: b² = p c²', 'So p | b as well', 'p | a and p | b: contradiction'], s = '';
    rows.forEach(function (t, i) {
      var y = 12 + i * 19, last = i === rows.length - 1;
      s += F.circ(14, y, 8, { fill: last ? C.or : C.navy, c: last ? C.or : C.navy, w: 1 }) + F.lab(14, y + 0.5, String(i + 1), { s: 9.5, b: 1, c: '#ffffff' }) +
        F.lab(28, y, t, { s: 10, a: 'start', c: last ? C.bad : C.ink });
      if (!last) s += F.line(14, y + 8, 14, y + 11, { c: C.f3, w: 1.2 });
    });
    return F.svg(196, 122, s, 'the six steps of the proof that root p is irrational for a prime p, ending in a contradiction');
  }
  function figGrid(big) {
    var w = big ? 216 : 196, cw = big ? [76, 68, 68] : [68, 62, 62];
    return F.svg(w, 96, F.grid(2, 18, cw, 22, [['sum', 'rational', 'irrational'], ['rational', 'rational', 'irrational'], ['irrational', 'irrational', 'either']], { s: 10 }) +
      T(w / 2, 8, 'add or subtract two numbers', { s: 10, c: C.mut, b: 0 }), 'a table for sums: rational plus rational is rational, rational plus irrational is irrational, two irrationals can give either');
  }
  function figRem() {
    var x0 = 12, u = 0.6, y = 30, s = '';
    s += F.rect(x0, y, 138 * u, 20, { fill: C.f1, c: C.navy, w: 1.2, r: 2 }) + F.rect(x0 + 138 * u, y, 138 * u, 20, { fill: C.f1, c: C.navy, w: 1.2, r: 2 }) + F.rect(x0 + 276 * u, y, 9 * u, 20, { fill: C.or, c: C.or, w: 1.2 });
    s += F.lab(x0 + 69 * u, y + 10.5, '138', { s: 10.5, b: 1, c: C.navy }) + F.lab(x0 + 207 * u, y + 10.5, '138', { s: 10.5, b: 1, c: C.navy }) + F.lab(x0 + 280 * u, y - 9, '9', { s: 10.5, b: 1, c: C.or });
    s += T(98, 72, '285 − 9 = 276 = 2 × 138', { s: 10.5, c: C.ink }) + T(98, 88, 'take off the remainder first', { s: 10.5, c: C.or });
    return F.svg(196, 98, s, '285 is two blocks of 138 and a remainder of 9, so 285 minus 9 is an exact multiple of 138');
  }

  window.SX = {
    studio: 'maths10', id: 'ch1',

    sheet: {
      title: 'Real Numbers',
      sub: 'The Fundamental Theorem of Arithmetic, HCF and LCM by prime factorisation, and proofs of irrationality, on one page.',
      parts: [
        { name: 'Primes, HCF and LCM', panels: [
          { name: 'Primes and composites', f: ['Prime: exactly two factors, $1$ and itself'],
            pts: ['Composite: more than two factors', '$2$ is the only even prime', '$1$ is neither prime nor composite'] },
          { name: 'Fundamental Theorem of Arithmetic', fig: figTree(), f: ['$3150 = 2 \\times 3^2 \\times 5^2 \\times 7$'],
            pts: ['Every composite number is a product of primes', 'The factorisation is unique, apart from the order of the primes', 'Any factor tree ends in the same primes'] },
          { name: 'HCF and LCM by primes', fig: figVenn(), f: ['HCF: common primes, smallest powers', 'LCM: all primes, greatest powers'],
            pts: ['Write each number in index form first', 'Works for two or more numbers'] },
          { name: 'Product rule', given: 'two numbers only', f: ['$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$', '$\\text{LCM} = \\dfrac{a \\times b}{\\text{HCF}}$'],
            pts: ['Fails for three numbers: for $6, 10, 15$, HCF $\\times$ LCM $= 30$ but the product is $900$', 'The HCF always divides the LCM'] },
          { name: 'Co-prime numbers', fig: figCoprime(), f: ['$\\text{HCF} = 1$', '$\\text{LCM} = a \\times b$'],
            pts: ['No common prime factor, for example $8$ and $15$', 'Two different primes are always co-prime'] },
          { name: 'When does a number end in 0?', fig: figZero(), f: ['$10 = 2 \\times 5$'],
            pts: ['Only if both $2$ and $5$ are prime factors', '$6^n = 2^n \\times 3^n$ has no $5$, so it never ends in $0$', 'Quote uniqueness: no other prime can appear'] },
          { name: 'Word problems', fig: figBells(), f: ['Greatest, largest equal groups: HCF', 'Least, together again: LCM'],
            pts: ['Remainders $r, s$: $\\text{HCF}(a - r, b - s)$', 'Convert to one unit before you start'] }
        ] },
        { name: 'Irrational numbers', panels: [
          { name: 'Rational and irrational', fig: figClass(), f: ['Rational: $\\dfrac{p}{q}$, $p, q$ integers, $q \\ne 0$'],
            pts: ['Irrational: cannot be written as $\\dfrac{p}{q}$', '$\\sqrt{2}, \\sqrt{3}, \\sqrt{5}, \\pi$ are irrational', '$\\dfrac{22}{7}$ is only an approximation of $\\pi$'] },
          { name: 'Key theorem', given: '$p$ prime, $a$ a positive integer', fig: figSq(), f: ['$p \\mid a^2 \\Rightarrow p \\mid a$'],
            pts: ['Squaring adds no new prime', 'Needs $p$ prime: $4 \\mid 36$ but $4 \\nmid 6$'] },
          { name: 'Proof that $\\sqrt{p}$ is irrational', given: 'by contradiction', fig: figProof(), f: ['$\\sqrt{p} = \\dfrac{a}{b} \\Rightarrow pb^2 = a^2$'],
            pts: ['Start with $a, b$ co-prime and $b \\ne 0$', 'Show $p$ divides both $a$ and $b$', 'The contradiction is with co-prime'] },
          { name: 'Rational with irrational', fig: figGrid(), f: ['rational $\\pm$ irrational $=$ irrational', 'non-zero rational $\\times$ irrational $=$ irrational'],
            pts: ['Two irrationals can give a rational: $\\sqrt{3} \\times \\sqrt{12} = 6$', 'For $3 + 2\\sqrt{5}$: make $\\sqrt{5}$ the subject'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Check every HCF and LCM pair: HCF $\\times$ LCM $=$ product', 'To test if $n$ is prime, try primes up to $\\sqrt{n}$ only', 'Smallest number divisible by $1$ to $10$: $2^3 \\times 3^2 \\times 5 \\times 7 = 2520$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $2^2 \\times 39$ as a prime factorisation: $39 = 3 \\times 13$', 'Using HCF $\\times$ LCM $=$ product for three numbers', 'Leaving out "co-prime" at the start of a proof, so there is nothing to contradict', 'Calling $\\sqrt{4}$ or $\\dfrac{\\sqrt{8}}{\\sqrt{2}}$ irrational: both equal $2$'] },
        { kind: 'key', title: 'Board pattern', items: ['Unit I, Number Systems: 6 marks, all from this chapter', 'One-mark MCQs and assertion-reason on HCF, LCM and $6^n$', 'A two-mark word problem or a three-mark irrationality proof'] }
      ]
    },

    tips: {
      title: 'Real Numbers',
      tagline: 'Break every number into primes; the rest follows.',
      about: { text: 'Every whole number above $1$ is a product of primes in exactly one way: the <b>Fundamental Theorem of Arithmetic</b>. From the prime factors you read off the <b>HCF</b> and the <b>LCM</b>, you see why some numbers can never end in $0$, and you prove that $\\sqrt{2}$, $\\sqrt{3}$ and $\\sqrt{5}$ are <b>irrational</b>.', fig: figTree() },
      example: { text: 'An army contingent of $616$ members marches behind a band of $32$ members, in the same number of columns. Most columns? The number must divide both, as large as possible: $616 = 2^3 \\times 7 \\times 11$ and $32 = 2^5$, so HCF $= 2^3 = 8$ columns ($77$ and $4$ in each column).', fig: figBars() },
      remember: ['HCF: common primes, smallest powers. LCM: all primes, greatest powers', 'HCF $\\times$ LCM $=$ product holds for two numbers only', 'Every irrationality proof starts with $a, b$ co-prime and ends by contradicting it'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Divide by the smallest prime', how: 'Keep dividing by $2$ until the number is odd, then try $3, 5, 7, 11, \\dots$ You only need primes up to the square root of what is left.', fig: figTree(),
          ex: ['$5005 = 5 \\times 1001 = 5 \\times 7 \\times 143 = 5 \\times 7 \\times 11 \\times 13$', '$143$: try primes up to $11$ (as $12^2 = 144$); $143 = 11 \\times 13$'] },
        { icon: 'layers', col: 'or', title: 'Smallest powers, greatest powers', how: 'Line up the index forms. For the HCF take each common prime with its smaller power; for the LCM take every prime with its larger power.', fig: figVenn(),
          ex: ['$72 = 2^3 \\times 3^2$, $60 = 2^2 \\times 3 \\times 5$', 'HCF $= 2^2 \\times 3 = 12$; LCM $= 2^3 \\times 3^2 \\times 5 = 360$; check $12 \\times 360 = 4320 = 72 \\times 60$'] },
        { icon: 'scale', col: 'ok', title: 'LCM from the HCF', how: 'For two numbers, divide the product by the HCF. Cancel before you multiply to keep the numbers small.', fig: figCoprime(),
          ex: ['HCF$(306, 657) = 9$', 'LCM $= \\dfrac{306 \\times 657}{9} = 306 \\times 73 = 22338$'] },
        { icon: 'search', col: 'teal', title: 'HCF or LCM? Read the question', how: 'Largest equal rows, stacks or pieces: the HCF. Bells, lights or runners together again, or the least amount: the LCM.', fig: figBells(),
          ex: ['Sonia: $18$ min a round; Ravi: $12$ min a round', '$18 = 2 \\times 3^2$, $12 = 2^2 \\times 3$: LCM $= 36$, so they meet at the start after $36$ minutes'] },
        { icon: 'target', col: 'amber', title: 'Remainders: subtract first', how: 'A number that divides $a$ and $b$ leaving $r$ and $s$ divides $a - r$ and $b - s$ exactly. Take their HCF and check it is bigger than both remainders.', fig: figRem(),
          ex: ['Divides $285$ and $1249$ leaving $9$ and $7$', '$276 = 2^2 \\times 3 \\times 23$, $1242 = 2 \\times 3^3 \\times 23$: HCF $= 138$'] },
        { icon: 'bolt', col: 'or', title: 'A final 0 needs 2 and 5', how: 'Write the number as powers of primes. If $5$ (or $2$) is missing, it can never end in $0$, by the uniqueness of prime factorisation.', fig: figZero(),
          ex: ['$4^n = 2^{2n}$: no factor $5$, so $4^n$ never ends in $0$', '$15^n \\times 2^n = 2^n \\times 3^n \\times 5^n$ always ends in $0$'] },
        { icon: 'pencil', col: 'navy', title: 'The six-line proof', how: 'Assume, square, divides, substitute, divides, contradict. Write the reason ("since $3$ is prime") beside each step.', fig: figProof(),
          ex: ['$\\sqrt{3} = \\dfrac{a}{b} \\Rightarrow 3b^2 = a^2 \\Rightarrow 3 \\mid a$', '$a = 3c \\Rightarrow b^2 = 3c^2 \\Rightarrow 3 \\mid b$: contradicts $a, b$ co-prime'] },
        { icon: 'plus', col: 'vio', title: 'Isolate the root', how: 'To show $a + b\\sqrt{p}$ is irrational, set it equal to a rational, make $\\sqrt{p}$ the subject, and say the other side is rational.', fig: figGrid(),
          ex: ['$3 + 2\\sqrt{5} = \\dfrac{a}{b} \\Rightarrow \\sqrt{5} = \\dfrac{a - 3b}{2b}$', 'The right side is rational but $\\sqrt{5}$ is not: contradiction'] },
        { icon: 'eye', col: 'teal', title: 'Simplify before you decide', how: 'Products and quotients of roots often come out rational. Work the number out before you call it irrational.', fig: figRoot2(),
          ex: ['$\\dfrac{\\sqrt{12}}{\\sqrt{3}} = \\sqrt{4} = 2$; $(2 + \\sqrt{3})(2 - \\sqrt{3}) = 4 - 3 = 1$', '$\\sqrt{12} = 2\\sqrt{3}$ stays irrational'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'HCF and LCM', note: 'Factorise in index form, then smallest or greatest powers', fig: figVenn() },
        { name: 'Word problem', note: 'Say why it is the HCF or the LCM, answer with the unit', fig: figBells() },
        { name: 'Prove irrational', note: 'Co-prime start, both "divides" steps, contradiction', fig: figProof() }
      ] },
      checklist: ['Can you write any three-digit number as a product of primes in index form?', 'Can you find the HCF and LCM of three numbers from their factorisations?', 'Can you explain why $6^n$ never ends in $0$?', 'Can you write the proof that $\\sqrt{2}$ is irrational from memory?', 'Can you prove that $5 - 2\\sqrt{3}$ is irrational?'],
      motto: 'Primes first; the answer is in the factors.'
    },

    map: {
      title: 'Real Numbers',
      theme: 'Every number is built from primes',
      big: 'The Fundamental Theorem of Arithmetic says each composite number has one prime factorisation. Common primes give the HCF, all the primes give the LCM, a missing 5 stops a number ending in 0, and the same uniqueness proves that $\\sqrt{2}$, $\\sqrt{3}$ and $\\sqrt{5}$ are irrational.',
      hub: { name: 'Fundamental Theorem of Arithmetic', fig: figTree(1), f: ['composite $=$ product of primes', 'unique apart from order'] },
      nodes: [
        { name: 'Prime factorisation', key: '$3150 = 2 \\times 3^2 \\times 5^2 \\times 7$', note: 'Divide by the smallest prime each time.' },
        { name: 'HCF', fig: figVenn(), key: 'common primes, smallest powers', note: 'Largest equal groups or pieces.' },
        { name: 'LCM', fig: figBells(), key: 'all primes, greatest powers', note: 'When things happen together again.' },
        { name: 'Product rule', key: '$\\text{HCF} \\times \\text{LCM} = a \\times b$', note: 'Two numbers only.' },
        { name: 'Ending in 0', fig: figZero(), key: 'needs both $2$ and $5$', note: '$4^n$ and $6^n$ never end in $0$.' },
        { name: 'Prime divides a square', fig: figSq(), key: '$p \\mid a^2 \\Rightarrow p \\mid a$', note: 'Squaring brings in no new prime.' },
        { name: 'Irrational roots', fig: figRoot2(), key: '$\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$', note: 'Proved by contradiction with co-prime $a, b$.' },
        { name: 'Sums and products', fig: figGrid(1), key: 'rational $\\pm$ irrational $=$ irrational', note: 'Gives $3 + 2\\sqrt{5}$ and the like.' }
      ],
      links: [[0, 1, 'common primes give'], [0, 2, 'all primes give'], [1, 3, 'with the LCM gives'], [0, 4, 'no 5 means'], [0, 5, 'uniqueness gives'], [5, 6, 'proves'], [6, 7, 'extends to']],
      flow: { title: 'How to prove $\\sqrt{p}$ irrational', steps: ['Assume $\\sqrt{p} = \\dfrac{a}{b}$ with $a, b$ co-prime, $b \\ne 0$', 'Square: $pb^2 = a^2$, so $p \\mid a$', 'Put $a = pc$: $b^2 = pc^2$, so $p \\mid b$', '$p$ divides both: this contradicts co-prime', 'So $\\sqrt{p}$ is irrational'] },
      numbers: [['$6$', 'marks for Unit I, Number Systems'], ['$2$', 'the only even prime'], ['$2520$', 'LCM of $1$ to $10$'], ['$1.414\\ldots$', '$\\sqrt{2}$: never ends, never repeats']],
      connect: { before: ['Class 9: number systems, rational and irrational numbers'], after: ['Chapter 2: factorising polynomials', 'Class 11: sets and intervals of real numbers'] }
    }
  };
})();
