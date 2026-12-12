/* Maths Studio (Class 11): Chapter 8, Sequences and Series. Content and labs for the shared engine maths11_core.js. */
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
  function cl(v, lo, hi, q) { v = +v; if (!isFinite(v)) v = lo; v = Math.max(lo, Math.min(hi, v)); return q ? Math.round(v / q) * q : v; }
  /* plain-text decimal for lists that must wrap on a phone */
  function pd(x, d) { return dec(x, d).replace('-', '−'); }

  var T = [];

  T.push({
    id: 'seq', icon: '🔢', name: 'Sequences and series',
    idea: 'A <b>sequence</b> is a list of numbers in a definite order: a first term $a_1$, a second term $a_2$, and so on. Formally it is a function whose domain is the natural numbers (or $\\{1, 2, \\dots, n\\}$ for a finite sequence), and the rule for $a_n$ is its <b>general term</b>. Some sequences are given by a formula such as $a_n = 2n + 1$, others by a <b>recurrence</b> that builds each term from earlier ones. The numbers $1, 1, 2, 3, 5, 8, \\dots$, where each term is the sum of the two before it, were described by the Indian scholars Virahanka and Hemachandra centuries before Fibonacci. A <b>series</b> is the sum of the terms of a sequence, written with $\\Sigma$.',
    f: [
      ['a_n = f(n),\\quad n = 1, 2, 3, \\dots', 'The general term. Put $n = 1, 2, 3$ to list terms.'],
      ['a_1 = a_2 = 1,\\ a_n = a_{n - 1} + a_{n - 2}', 'A recurrence (the Fibonacci, or Hemachandra, sequence).'],
      ['S_n = a_1 + a_2 + \\dots + a_n = \\sum_{k = 1}^{n} a_k', 'The sum of the first $n$ terms: a series.'],
      ['a_n = S_n - S_{n - 1}\\ (n \\ge 2),\\quad a_1 = S_1', 'Recover the terms from the sums. Very useful when $S_n$ is given.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Write the first five terms of the sequence $a_n = \\dfrac{n(n^2 + 5)}{4}$.',
        steps: ['$a_1 = \\dfrac{1 \\times 6}{4} = \\dfrac32$, $a_2 = \\dfrac{2 \\times 9}{4} = \\dfrac92$.', '$a_3 = \\dfrac{3 \\times 14}{4} = \\dfrac{21}{2}$, $a_4 = \\dfrac{4 \\times 21}{4} = 21$.', '$a_5 = \\dfrac{5 \\times 30}{4} = \\dfrac{75}{2}$.'],
        ans: '$\\dfrac32, \\dfrac92, \\dfrac{21}{2}, 21, \\dfrac{75}{2}$.' },
      { tag: 'Short answer', q: 'For $a_1 = a_2 = 1$ and $a_n = a_{n - 1} + a_{n - 2}$ ($n > 2$), find $\\dfrac{a_{n + 1}}{a_n}$ for $n = 1, 2, 3, 4, 5$.',
        steps: ['The terms are $1, 1, 2, 3, 5, 8$.', '$\\dfrac{a_2}{a_1} = 1$, $\\dfrac{a_3}{a_2} = 2$, $\\dfrac{a_4}{a_3} = \\dfrac32$, $\\dfrac{a_5}{a_4} = \\dfrac53$, $\\dfrac{a_6}{a_5} = \\dfrac85$.'],
        ans: '$1, 2, \\dfrac32, \\dfrac53, \\dfrac85$.' },
      { tag: 'Short answer', q: 'The sum of the first $n$ terms of a sequence is $S_n = n^2 + 2n$. Find $a_n$.',
        steps: ['For $n \\ge 2$: $a_n = S_n - S_{n - 1} = n^2 + 2n - \\left[(n - 1)^2 + 2(n - 1)\\right]$.', '$= n^2 + 2n - n^2 + 2n - 1 - 2n + 2 = 2n + 1$.', 'Check $n = 1$: $a_1 = S_1 = 3 = 2(1) + 1$. So the formula holds for all $n$.'],
        ans: '$a_n = 2n + 1$: the sequence $3, 5, 7, \\dots$' }
    ],
    rules: [
      ['A sequence has an order; a set does not.', '$1, 2, 3$ and $3, 2, 1$ are different sequences but the same set.'],
      ['$a_n = S_n - S_{n - 1}$ gives every term.', 'Only for $n \\ge 2$. Always check $a_1 = S_1$ separately: if $S_n$ has a constant term the first term breaks the pattern.'],
      ['A sequence need not follow a formula you can guess.', 'The primes $2, 3, 5, 7, \\dots$ form a sequence with no simple formula for $a_n$.']
    ],
    hooks: [
      ['Sequence lists, series adds.', 'Commas for a sequence, plus signs for a series.'],
      ['Sum minus previous sum is the term.', '$a_n = S_n - S_{n - 1}$.']
    ],
    mist: [
      'Starting a sequence at $n = 0$ when the question says $n \\in \\mathbb{N}$.',
      'Using $a_n = S_n - S_{n - 1}$ for $n = 1$, where $S_0$ is not defined by the question.',
      'Calling $1 + 3 + 5 + \\dots$ a sequence. It is a series.'
    ],
    board: 'Short questions: write the first few terms from $a_n$ or from a recurrence, or find a particular term such as $a_{20}$.',
    jee: 'JEE Main uses $a_n = S_n - S_{n - 1}$ often, and recurrences that hide an arithmetic or geometric pattern.',
    sim: 'terms'
  });

  T.push({
    id: 'ap', icon: '📏', name: 'A.P. recap and the arithmetic mean',
    idea: 'An arithmetic progression (A.P.) adds the same number $d$ each time: $a, a + d, a + 2d, \\dots$ You met it in Class 10, and the rationalised Class 11 book does not repeat it, but you need it here. The <b>arithmetic mean</b> (A.M.) of $a$ and $b$, which is in the 2025-26 syllabus, is $A = \\dfrac{a + b}{2}$: the number that makes $a, A, b$ an A.P. More generally, inserting $n$ numbers between $a$ and $b$ so that the whole list is an A.P. means fitting $n + 1$ equal steps between them.',
    f: [
      ['a_n = a + (n - 1)d', 'The $n$th term. The first term has no $d$ added.'],
      ['S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right] = \\dfrac{n}{2}(a + l)', 'Sum of $n$ terms; $l$ is the last term.'],
      ['A = \\dfrac{a + b}{2}', 'Arithmetic mean of $a$ and $b$.'],
      ['d = \\dfrac{b - a}{n + 1},\\quad A_k = a + kd', '$n$ A.M.s between $a$ and $b$: there are $n + 1$ gaps.'],
      ['A_1 + A_2 + \\dots + A_n = nA', 'The sum of the $n$ inserted A.M.s is $n$ times the single A.M.'],
      ['a - d,\\ a,\\ a + d', 'Take three unknown terms in A.P. this way: the sum is $3a$.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Insert $6$ numbers between $3$ and $24$ so that the resulting sequence is an A.P.',
        steps: ['There are $6 + 2 = 8$ terms, so $7$ gaps.', '$d = \\dfrac{24 - 3}{7} = 3$.', 'The numbers are $3 + 3, 3 + 6, \\dots, 3 + 18$.'],
        ans: '$6, 9, 12, 15, 18, 21$.' },
      { tag: 'Short answer', q: 'Show that the sum of $n$ arithmetic means between $a$ and $b$ is $n\\left(\\dfrac{a + b}{2}\\right)$.',
        steps: ['$a, A_1, A_2, \\dots, A_n, b$ is an A.P. of $n + 2$ terms.', 'Its sum is $\\dfrac{n + 2}{2}(a + b)$.', 'So $A_1 + \\dots + A_n = \\dfrac{n + 2}{2}(a + b) - (a + b) = \\dfrac{n}{2}(a + b)$.'],
        ans: '$n \\times \\dfrac{a + b}{2}$, as required.' },
      { tag: 'Short answer', q: 'Ravi saves ₹500 in the first month and ₹100 more every month than the month before. How much does he save in a year?',
        steps: ['The monthly savings form an A.P. with $a = 500$, $d = 100$, $n = 12$.', '$S_{12} = \\dfrac{12}{2}\\left[2(500) + 11(100)\\right] = 6 \\times 2100$.'],
        ans: '₹12600.' }
    ],
    rules: [
      ['$n$ means inserted between two numbers make $n + 1$ steps.', 'Dividing $b - a$ by $n$ instead of $n + 1$ is the most common slip.'],
      ['The A.M. of $a$ and $b$ lies halfway between them.', 'This needs no positivity condition, unlike the G.M.'],
      ['Three terms in A.P.: $a - d, a, a + d$. Four terms: $a - 3d, a - d, a + d, a + 3d$.', 'With four terms the common difference is $2d$, not $d$.']
    ],
    hooks: [
      ['Fence posts and gaps.', '$n$ posts in between make $n + 1$ gaps.'],
      ['A.M. = the midpoint.', '$a, A, b$ are equally spaced on the number line.']
    ],
    mist: [
      'Writing $a_n = a + nd$.',
      'Using $d = \\dfrac{b - a}{n}$ when inserting $n$ means.',
      'Mixing up $S_n$ (a sum) with $a_n$ (a single term).'
    ],
    board: 'The A.M. of two numbers, inserting means, and A.P. word problems used alongside G.P. questions.',
    jee: 'A.P. facts are tested together with G.P.: three numbers in A.P. whose squares are in G.P., sums of A.P.s with conditions, and $S_n$ given as a quadratic in $n$.',
    sim: 'terms'
  });

  T.push({
    id: 'gp', icon: '✖️', name: 'Geometric progression and its general term',
    idea: 'A geometric progression (G.P.) multiplies by the same number $r$ each time: $a, ar, ar^2, \\dots$ The number $r$, the <b>common ratio</b>, is any term divided by the term before it. Both $a$ and $r$ must be non-zero. If $r > 1$ (with $a > 0$) the terms grow fast; if $0 < r < 1$ they shrink towards $0$; if $r < 0$ they alternate in sign. Money growing at compound interest, a population growing at a fixed rate and a ball bouncing to a fixed fraction of its height all follow a G.P.',
    f: [
      ['r = \\dfrac{a_{k + 1}}{a_k}', 'The common ratio, the same for every $k$.'],
      ['a_n = ar^{n - 1}', 'The $n$th term.'],
      ['\\dfrac{a}{r},\\ a,\\ ar', 'Three unknown terms in G.P.: the product is $a^3$.'],
      ['b^2 = ac', '$a, b, c$ (non-zero) are in G.P. exactly when the middle one squared equals the product of the outer two.'],
      ['n\\text{th from the end} = l\\left(\\dfrac{1}{r}\\right)^{n - 1}', '$l$ is the last term of a finite G.P.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Which term of the G.P. $2, 2\\sqrt2, 4, \\dots$ is $128$?',
        steps: ['$a = 2$, $r = \\sqrt2$, so $a_n = 2(\\sqrt2)^{n - 1}$.', '$2(\\sqrt2)^{n - 1} = 128$ gives $(\\sqrt2)^{n - 1} = 64 = 2^6 = (\\sqrt2)^{12}$.', 'So $n - 1 = 12$.'],
        ans: 'The $13$th term.' },
      { tag: 'Short answer', q: 'The 5th, 8th and 11th terms of a G.P. are $p$, $q$ and $s$. Show that $q^2 = ps$.',
        steps: ['$p = ar^4$, $q = ar^7$, $s = ar^{10}$.', '$ps = a^2r^{14} = (ar^7)^2 = q^2$.'],
        ans: '$q^2 = ps$.' },
      { tag: 'Long answer', q: 'Three numbers in G.P. have sum $\\dfrac{39}{10}$ and product $1$. Find them.',
        steps: ['Take them as $\\dfrac{a}{r}, a, ar$. Product $a^3 = 1$, so $a = 1$.', 'Sum: $\\dfrac1r + 1 + r = \\dfrac{39}{10}$, so $10r^2 - 29r + 10 = 0$.', '$r = \\dfrac{29 \\pm \\sqrt{841 - 400}}{20} = \\dfrac{29 \\pm 21}{20}$, that is $\\dfrac52$ or $\\dfrac25$.', 'Either value gives the same three numbers.'],
        ans: '$\\dfrac25, 1, \\dfrac52$.' }
    ],
    rules: [
      ['Find $r$ by dividing, never by subtracting.', 'Check two pairs of terms: $\\dfrac{a_2}{a_1} = \\dfrac{a_3}{a_2}$. One pair is not enough.'],
      ['Take three terms as $\\dfrac{a}{r}, a, ar$ when the product is given.', 'When the sum is given instead, $a, ar, ar^2$ is often simpler.'],
      ['Powers of the same base settle “which term” questions.', 'Write both sides as powers of $2$ (or $\\sqrt2$, or $3$) and equate the indices.']
    ],
    hooks: [
      ['A.P. adds, G.P. multiplies.', '$+d$ every step against $\\times r$ every step.'],
      ['One less power than the term number.', 'The $n$th term has $r^{n - 1}$, just as the A.P. has $(n - 1)d$.']
    ],
    mist: [
      'Writing $a_n = ar^n$.',
      'Allowing $r = 0$ or $a = 0$: then it is not a G.P.',
      'Forgetting that a negative ratio makes the signs alternate.'
    ],
    board: 'Finding a term or the number of terms, three or four numbers in G.P. from their sum and product, and proofs such as $q^2 = ps$.',
    jee: 'Mixed A.P. and G.P. conditions, terms of a G.P. that also form an A.P., and G.P.s hidden inside other chapters (roots of equations, sides of triangles).',
    sim: 'terms', sim2: 'gpsum'
  });

  T.push({
    id: 'gpsum', icon: '➕', name: 'Sum of $n$ terms of a G.P.',
    idea: 'Write $S_n = a + ar + \\dots + ar^{n - 1}$ and multiply by $r$: $rS_n = ar + ar^2 + \\dots + ar^n$. Subtracting, almost everything cancels and $(1 - r)S_n = a(1 - r^n)$. So $S_n = \\dfrac{a(1 - r^n)}{1 - r}$ for $r \\ne 1$. The two usual forms are the same fraction with top and bottom multiplied by $-1$; pick the one with positive denominators. If $r = 1$ every term is $a$ and $S_n = na$. Series such as $7 + 77 + 777 + \\dots$ become G.P.s after a small rewrite.',
    f: [
      ['S_n = \\dfrac{a(1 - r^n)}{1 - r}', 'Use when $|r| < 1$, so the denominator is positive.'],
      ['S_n = \\dfrac{a(r^n - 1)}{r - 1}', 'Use when $r > 1$. Same value.'],
      ['S_n = na\\quad (r = 1)', 'The formula above would give $\\dfrac{0}{0}$.'],
      ['9 + 99 + \\dots\\ (n \\text{ terms}) = \\dfrac{10(10^n - 1)}{9} - n', 'Write $99\\ldots9 = 10^k - 1$.'],
      ['1 + 2 + 2^2 + \\dots + 2^{n - 1} = 2^n - 1', 'A sum worth knowing by heart.']
    ],
    ex: [
      { tag: 'Short answer', q: 'How many terms of the G.P. $3, \\dfrac32, \\dfrac34, \\dots$ are needed to give the sum $\\dfrac{3069}{512}$?',
        steps: ['$a = 3$, $r = \\dfrac12$, so $S_n = \\dfrac{3\\left(1 - \\frac{1}{2^n}\\right)}{1 - \\frac12} = 6\\left(1 - \\dfrac{1}{2^n}\\right)$.', '$6\\left(1 - \\dfrac{1}{2^n}\\right) = \\dfrac{3069}{512}$ gives $1 - \\dfrac{1}{2^n} = \\dfrac{3069}{3072}$.', 'So $\\dfrac{1}{2^n} = \\dfrac{3}{3072} = \\dfrac{1}{1024} = \\dfrac{1}{2^{10}}$.'],
        ans: '$n = 10$.' },
      { tag: 'Long answer', q: 'Find the sum of $n$ terms of $7 + 77 + 777 + \\dots$',
        steps: ['$S_n = \\dfrac79\\left[9 + 99 + 999 + \\dots\\right]$.', '$= \\dfrac79\\left[(10 - 1) + (10^2 - 1) + \\dots + (10^n - 1)\\right]$.', '$= \\dfrac79\\left[\\dfrac{10(10^n - 1)}{9} - n\\right]$.', 'Check $n = 2$: $\\dfrac{7}{81}\\left(1000 - 10 - 18\\right) = \\dfrac{7 \\times 972}{81} = 84 = 7 + 77$.'],
        ans: '$S_n = \\dfrac{7}{81}\\left(10^{n + 1} - 10 - 9n\\right)$.' },
      { tag: 'Short answer', q: 'A story from India: one grain of rice on the first square of a chessboard, two on the second, four on the third, doubling each time. How many grains on all 64 squares?',
        steps: ['$S_{64} = 1 + 2 + 2^2 + \\dots + 2^{63}$, a G.P. with $a = 1$, $r = 2$.', '$S_{64} = \\dfrac{2^{64} - 1}{2 - 1}$.'],
        ans: '$2^{64} - 1$, more than $1.8 \\times 10^{19}$ grains.' }
    ],
    rules: [
      ['Check $r = 1$ before using the formula.', 'For $r = 1$ use $S_n = na$. The general formula breaks down.'],
      ['Pick the form with a positive denominator.', 'Both forms are correct for every $r \\ne 1$; this only avoids sign slips.'],
      ['Split a series into a G.P. plus something simple.', '$7 + 77 + 777$: take out $\\dfrac79$, then $99\\ldots9 = 10^k - 1$.']
    ],
    hooks: [
      ['Multiply by $r$, subtract, almost everything cancels.', 'Rebuild the formula in one line if you forget it.'],
      ['First term, times one minus $r$ to the $n$, over one minus $r$.', 'Say it aloud a few times.']
    ],
    mist: [
      'Using $r^{n - 1}$ in the sum formula instead of $r^n$.',
      'Applying the formula when $r = 1$.',
      'Treating $0.6 + 0.66 + 0.666 + \\dots$ as a G.P. It is not; rewrite it first.'
    ],
    board: 'A 3 to 5 mark question: sum to $n$ terms, the number of terms for a given sum, series such as $8 + 88 + 888 + \\dots$, or a word problem on money or population.',
    jee: 'Sums that need a rewrite into G.P. form, sums of products of A.P. and G.P. terms, and finding $n$ from a given sum.',
    sim: 'gpsum'
  });

  T.push({
    id: 'infgp', icon: '♾️', name: 'Infinite G.P. and its sum',
    idea: 'If $|r| < 1$ then $r^n$ gets as close to $0$ as you like as $n$ grows. So $S_n = \\dfrac{a(1 - r^n)}{1 - r}$ settles down to $\\dfrac{a}{1 - r}$, and we call that the sum of the infinite G.P. If $|r| \\ge 1$ the partial sums keep growing or keep jumping about, and the infinite G.P. has no sum. Recurring decimals are infinite G.P.s in disguise: $0.444\\ldots = \\dfrac{4}{10} + \\dfrac{4}{100} + \\dots$',
    f: [
      ['S_\\infty = \\dfrac{a}{1 - r},\\quad |r| < 1', 'The sum of an infinite G.P.'],
      ['|r| \\ge 1 \\Rightarrow \\text{no sum}', 'The formula still gives a number, but it means nothing.'],
      ['S_\\infty - S_n = \\dfrac{ar^n}{1 - r}', 'How far the $n$th partial sum is from the total.'],
      ['0.\\overline{ab} = \\dfrac{ab}{99}', 'A repeating block of $k$ digits goes over $k$ nines.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Find the sum $1 - \\dfrac12 + \\dfrac14 - \\dfrac18 + \\dots$',
        steps: ['$a = 1$, $r = -\\dfrac12$, and $|r| < 1$.', '$S_\\infty = \\dfrac{1}{1 - \\left(-\\frac12\\right)} = \\dfrac{1}{\\frac32}$.'],
        ans: '$\\dfrac23$.' },
      { tag: 'Short answer', q: 'Write $0.\\overline{36} = 0.363636\\ldots$ as a fraction.',
        steps: ['$0.\\overline{36} = \\dfrac{36}{100} + \\dfrac{36}{100^2} + \\dots$, a G.P. with $a = \\dfrac{36}{100}$, $r = \\dfrac{1}{100}$.', '$S_\\infty = \\dfrac{36/100}{1 - 1/100} = \\dfrac{36}{99}$.'],
        ans: '$\\dfrac{4}{11}$.' },
      { tag: 'Long answer', q: 'A ball is dropped from a height of $10$ m. After each bounce it rises to $\\dfrac34$ of the height it fell from. Find the total distance it travels before coming to rest.',
        steps: ['Down $10$ m first. Then up and down $7.5$ m, then up and down $5.625$ m, and so on.', 'Distance $= 10 + 2\\left(7.5 + 7.5 \\times \\dfrac34 + \\dots\\right)$.', 'The bracket is an infinite G.P. with $a = 7.5$, $r = \\dfrac34$: its sum is $\\dfrac{7.5}{1/4} = 30$.', 'Distance $= 10 + 2 \\times 30$.'],
        ans: '$70$ m.' }
    ],
    rules: [
      ['Check $|r| < 1$ first and write it in the answer.', 'For $r = 2$ the formula gives $\\dfrac{a}{1 - 2} = -a$, a negative “sum” of positive terms: nonsense.'],
      ['A recurring decimal is a G.P. with $r = \\dfrac{1}{10^k}$.', 'If a digit comes before the repeat, as in $0.1\\overline{6}$, split it off first.'],
      ['$0.\\overline{9} = 1$ exactly.', 'This is not an approximation: the G.P. $\\dfrac{9}{10} + \\dfrac{9}{100} + \\dots$ has sum $1$.']
    ],
    hooks: [
      ['First term over one minus ratio.', '$\\dfrac{a}{1 - r}$, only when $|r| < 1$.'],
      ['Block over nines.', '$0.\\overline{142857} = \\dfrac{142857}{999999} = \\dfrac17$.']
    ],
    mist: [
      'Using $\\dfrac{a}{1 - r}$ when $|r| \\ge 1$.',
      'Taking $r = 10$ instead of $\\dfrac{1}{10}$ for a recurring decimal.',
      'In bounce problems, counting the first drop twice or the rises only once.'
    ],
    board: 'A short question on the sum of an infinite G.P. or a recurring decimal, and word problems such as the bouncing ball.',
    jee: 'Infinite G.P.s inside other questions: sums of areas of nested squares or circles, probability series, and conditions such as “the sum is $3$ and the sum of squares is $\\dfrac92$”.',
    sim: 'infgp', sim2: 'recur'
  });

  T.push({
    id: 'gm', icon: '⚖️', name: 'Geometric mean and A.M. ≥ G.M.',
    idea: 'The <b>geometric mean</b> (G.M.) of two positive numbers $a$ and $b$ is $G = \\sqrt{ab}$: the number that makes $a, G, b$ a G.P. To insert $n$ G.M.s between $a$ and $b$, fit $n + 1$ equal ratios: $r^{n + 1} = \\dfrac{b}{a}$. For positive numbers the A.M. is never smaller than the G.M., because $A - G = \\dfrac{(\\sqrt a - \\sqrt b)^2}{2} \\ge 0$, with equality only when $a = b$. A picture makes it clear: in a semicircle on a diameter $a + b$, the radius is $A$ and the half-chord above the dividing point is $G$.',
    f: [
      ['G = \\sqrt{ab},\\quad a, b > 0', 'Geometric mean of two positive numbers.'],
      ['r = \\left(\\dfrac{b}{a}\\right)^{\\frac{1}{n + 1}},\\quad G_k = ar^k', '$n$ G.M.s between $a$ and $b$.'],
      ['A \\ge G', 'For positive $a$, $b$; equality only when $a = b$.'],
      ['A - G = \\dfrac{\\left(\\sqrt a - \\sqrt b\\right)^2}{2}', 'The proof in one line.'],
      ['x^2 - 2Ax + G^2 = 0', 'The quadratic whose roots are the two numbers with A.M. $A$ and G.M. $G$.'],
      ['a, b = A \\pm \\sqrt{(A + G)(A - G)}', 'The two numbers themselves.']
    ],
    ex: [
      { tag: 'Short answer', q: 'Insert three numbers between $1$ and $256$ so that the five numbers form a G.P.',
        steps: ['Five terms, so $r^4 = \\dfrac{256}{1} = 256$.', 'Taking the positive real value, $r = 4$.', 'The G.M.s are $4$, $16$, $64$.'],
        ans: '$4, 16, 64$. (With $r = -4$: $-4, 16, -64$ also works.)' },
      { tag: 'Short answer', q: 'The A.M. and G.M. of two positive numbers are $10$ and $8$. Find the numbers.',
        steps: ['$a + b = 20$ and $ab = 64$.', 'They are the roots of $x^2 - 20x + 64 = 0$, that is $(x - 16)(x - 4) = 0$.'],
        ans: '$16$ and $4$.' },
      { tag: 'Long answer', q: 'If the A.M. and G.M. of two positive numbers $a$ and $b$ are in the ratio $m : n$, show that $a : b = \\left(m + \\sqrt{m^2 - n^2}\\right) : \\left(m - \\sqrt{m^2 - n^2}\\right)$.',
        steps: ['Let $\\dfrac{a + b}{2} = mk$ and $\\sqrt{ab} = nk$, for some $k > 0$.', 'Then $a + b = 2mk$ and $ab = n^2k^2$, so $a$ and $b$ are the roots of $x^2 - 2mkx + n^2k^2 = 0$.', '$x = \\dfrac{2mk \\pm \\sqrt{4m^2k^2 - 4n^2k^2}}{2} = k\\left(m \\pm \\sqrt{m^2 - n^2}\\right)$.', 'Divide the two roots; $k$ cancels.'],
        ans: '$a : b = \\left(m + \\sqrt{m^2 - n^2}\\right) : \\left(m - \\sqrt{m^2 - n^2}\\right)$.' }
    ],
    rules: [
      ['A.M. ≥ G.M. needs positive numbers.', 'For $a = -4$, $b = -9$: $A = -6.5$ but $\\sqrt{ab} = 6$, so $A < 6$. The inequality fails.'],
      ['$n$ G.M.s make $n + 1$ ratios.', 'Write $b = ar^{n + 1}$, not $ar^n$.'],
      ['A fixed product gives the least sum when the numbers are equal.', 'Example: $x + \\dfrac1x \\ge 2$ for $x > 0$. For $x < 0$ it is at most $-2$ instead.']
    ],
    hooks: [
      ['Radius beats half-chord.', 'In the semicircle, $A$ is the radius and $G$ is a half-chord, so $A \\ge G$.'],
      ['Sum and product make a quadratic.', 'Two numbers with sum $2A$ and product $G^2$ solve $x^2 - 2Ax + G^2 = 0$.']
    ],
    mist: [
      'Using $\\sqrt{ab}$ for negative numbers.',
      'Writing $A \\ge G$ with equality “when $a$ or $b$ is $0$” instead of when $a = b$.',
      'Dividing by $n$ instead of $n + 1$ when inserting means.'
    ],
    board: 'Insert G.M.s, find two numbers from their A.M. and G.M., and the proof of the $m : n$ ratio result (a common long answer).',
    jee: 'A.M. ≥ G.M. as a tool for least and greatest values, for example the least value of $2^{\\sin x} + 2^{\\cos x}$ or of $\\dfrac{a}{b} + \\dfrac{b}{a}$. The harmonic mean and A.M. ≥ G.M. ≥ H.M. are JEE extras.',
    sim: 'amgm'
  });

  T.push({
    id: 'special', icon: 'Σ', name: 'Sums of $n$, $n^2$, $n^3$ (JEE)',
    idea: '<b>JEE Main. These special sums are listed as deleted from the CBSE 2025-26 syllabus, so they are not for the school exam.</b> Three sums turn up in almost every series question. $\\sum k$ is an A.P. The sum of squares comes from adding $(k + 1)^3 - k^3 = 3k^2 + 3k + 1$ for $k = 1$ to $n$: the left side telescopes to $(n + 1)^3 - 1$. The sum of cubes is the square of the sum of the first $n$ numbers, a fact a picture of nested squares shows at once. With these, any series whose $n$th term is a polynomial in $n$ can be summed: expand $a_k$ and sum term by term.',
    f: [
      ['\\sum_{k = 1}^{n} k = \\dfrac{n(n + 1)}{2}', 'Sum of the first $n$ natural numbers.'],
      ['\\sum_{k = 1}^{n} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6}', 'Sum of squares.'],
      ['\\sum_{k = 1}^{n} k^3 = \\left[\\dfrac{n(n + 1)}{2}\\right]^2', 'Sum of cubes: the square of $\\sum k$.'],
      ['\\sum (pa_k + qb_k) = p\\sum a_k + q\\sum b_k', 'Split a polynomial $n$th term and sum each part.'],
      ['\\sum_{k = 1}^{n} c = nc', 'A constant added $n$ times. Easy to forget.']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the sum to $n$ terms of $1 \\times 2 + 2 \\times 3 + 3 \\times 4 + \\dots$',
        steps: ['$a_k = k(k + 1) = k^2 + k$.', '$S_n = \\sum k^2 + \\sum k = \\dfrac{n(n + 1)(2n + 1)}{6} + \\dfrac{n(n + 1)}{2}$.', '$= \\dfrac{n(n + 1)}{6}\\left[(2n + 1) + 3\\right] = \\dfrac{n(n + 1)(2n + 4)}{6}$.'],
        ans: '$\\dfrac{n(n + 1)(n + 2)}{3}$.' },
      { tag: 'JEE', q: 'Find the sum of the first $n$ terms of the series whose $n$th term is $n^2 + 2^n$.',
        steps: ['$S_n = \\sum k^2 + \\sum 2^k$.', '$\\sum_{k = 1}^{n} 2^k = 2 + 4 + \\dots + 2^n = \\dfrac{2(2^n - 1)}{2 - 1} = 2^{n + 1} - 2$.'],
        ans: '$\\dfrac{n(n + 1)(2n + 1)}{6} + 2^{n + 1} - 2$.' },
      { tag: 'JEE', q: 'Find $1^3 + 2^3 + \\dots + 10^3$.',
        steps: ['$\\sum_{k = 1}^{10} k^3 = \\left[\\dfrac{10 \\times 11}{2}\\right]^2 = 55^2$.'],
        ans: '$3025$.' }
    ],
    rules: [
      ['$\\sum k^3 = \\left(\\sum k\\right)^2$.', 'But $\\sum k^2 \\ne \\left(\\sum k\\right)^2$: for $n = 3$, $14 \\ne 36$.'],
      ['Write the $n$th term first, then sum it.', 'If the terms are products such as $1 \\times 2^2$, find $a_k$ as a polynomial in $k$ before summing.'],
      ['Change the letter to $k$ inside the sum.', '$\\sum_{k = 1}^{n} k^2$ uses $n$ only as the last value.']
    ],
    hooks: [
      ['“Half of $n$ times $n$ plus one.”', 'Then times $(2n + 1)$ over three for squares; square it for cubes.'],
      ['Cubes fill a square.', 'The L-shaped layers of a $55 \\times 55$ square have areas $1^3, 2^3, \\dots, 10^3$.']
    ],
    mist: [
      'Writing $\\sum k^2 = \\dfrac{n(n + 1)(2n + 1)}{3}$ (wrong denominator).',
      'Forgetting $\\sum c = nc$ when the $n$th term has a constant.',
      'Using the $n$th term $n(n + 1)$ for $1 \\times 2^2 + 2 \\times 3^2 + \\dots$ instead of $n(n + 1)^2$.'
    ],
    board: 'Listed as deleted for 2025-26, so not set in the school exam.',
    jee: 'Sums of series with a polynomial $n$th term, the method of differences, and arithmetico-geometric series such as $1 + 2x + 3x^2 + \\dots$ (multiply by $x$ and subtract, as for a G.P.).',
    sim: 'sigma'
  });

  var SIM = {};

  /* ---- Lab 1: A.P. and G.P. terms ---- */
  SIM.terms = {
    html: function () {
      var ap = S.tm !== 'gp';
      return '<div class="oc-ctl">' + H.pills('tm', [['ap', 'A.P. (add $d$)'], ['gp', 'G.P. (multiply by $r$)']]) + '</div>' + H.slider('ta', 'first term $a$', -10, 10, 1) +
        (ap ? H.slider('td', 'common difference $d$', -5, 5, 0.5) : H.slider('tr', 'common ratio $r$', -2, 2, 0.25)) + H.slider('tn', 'term number $n$', 1, 15, 1) +
        H.canvas('terms-cv', 270) + '<div class="oc-out" id="terms-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var ap = S.tm !== 'gp', a = ci(S.ta, -10, 10), d = cl(S.td, -5, 5, 0.5), r = cl(S.tr, -2, 2, 0.25), n = ci(S.tn, 1, 15), k, v = [];
      for (k = 1; k <= 15; k++) v.push(ap ? a + (k - 1) * d : a * Math.pow(r, k - 1));
      var Cv = H.ctx2d('terms-cv');
      if (Cv) {
        var lo = Math.min(0, Math.min.apply(null, v)), hi = Math.max(0, Math.max.apply(null, v)); if (hi - lo < 1e-9) { lo -= 1; hi += 1; } var pdd = (hi - lo) * 0.08;
        var ax = H.axes(Cv, { xmin: 0, xmax: 16, ymin: lo - pdd, ymax: hi + pdd, xl: 'n', yl: 'a_n' }), g = Cv.g;
        if (ap) H.line(g, ax.X(1), ax.Y(v[0]), ax.X(15), ax.Y(v[14]), '#9aa7c7', 1.2, [5, 4]);
        else for (k = 1; k < 15; k++) H.line(g, ax.X(k), ax.Y(v[k - 1]), ax.X(k + 1), ax.Y(v[k]), '#c9d2e6', 1.2);
        for (k = 1; k <= 15; k++) H.dot(g, ax.X(k), ax.Y(v[k - 1]), k === n ? OR : NAVY, k === n ? 6 : 4);
        H.labIn(g, 'a' + n + ' = ' + H.fx(v[n - 1], 3), ax.X(n) + 8, Math.max(ax.t + 12, Math.min(ax.b - 6, ax.Y(v[n - 1]) - 8)), OR, 'left', 'bold 12px sans-serif', Cv.w);
      }
      var o = '', an = v[n - 1];
      if (ap) {
        o += row('Sequence:', H.rich(v.slice(0, 6).map(function (x) { return pd(x, 2); }).join(', ') + ', …') + ' &nbsp; each step adds ' + H.tex('d = ' + dec(d, 2)) + '.');
        o += row('n-th term:', wrap('a_{' + n + '} = a + (n - 1)d = ' + a + ' + ' + (n - 1) + ' \\times ' + tb(d, 2) + ' = ' + dec(an, 2)));
        o += row('Common slip:', H.tex('a + nd = ' + a + ' + ' + n + ' \\times ' + tb(d, 2) + ' = ' + dec(a + n * d, 2)) + ' is the term after it, ' + H.tex('a_{' + (n + 1) + '}') + '.');
        o += row('Sum of these ' + n + ' terms:', wrap('S_{' + n + '} = \\dfrac{' + n + '}{2}\\left[2(' + a + ') + ' + (n - 1) + ' \\times ' + tb(d, 2) + '\\right] = ' + dec(n / 2 * (2 * a + (n - 1) * d), 2)));
        o += '<p class="oc-small" style="margin:8px 0 0">An A.P. adds the same amount each step, so its terms lie on a straight line.</p>';
      } else {
        if (a === 0 || r === 0) { out('terms-out', row('Not a G.P.:', H.rich(a === 0 ? 'the first term must be non-zero: with $a = 0$ every term is $0$ and the ratio $\\dfrac{a_2}{a_1}$ is not defined.' : 'the common ratio must be non-zero: with $r = 0$ every term after the first is $0$ and the next ratio is not defined.') + ' Move the slider.')); return; }
        o += row('Sequence:', H.rich(v.slice(0, 6).map(function (x) { return pd(x, 4); }).join(', ') + ', …') + ' &nbsp; each step multiplies by ' + H.tex('r = ' + dec(r, 2)) + '.');
        o += row('n-th term:', wrap('a_{' + n + '} = ar^{n - 1} = ' + a + ' \\times ' + tb(r, 2) + '^{' + (n - 1) + '} = ' + dec(an, 4)));
        o += row('Common slip:', H.tex('ar^{n} = ' + a + ' \\times ' + tb(r, 2) + '^{' + n + '} = ' + dec(a * Math.pow(r, n), 4)) + ' is the term after it.');
        o += '<p class="oc-small" style="margin:8px 0 0">' + (r === 1 ? 'With r = 1 every term is the same.' : r === -1 ? 'With r = −1 the terms flip between a and −a.' : Math.abs(r) > 1 ? 'With |r| > 1 the terms grow in size: that is exponential growth, much faster than any A.P.' : 'With |r| < 1 the terms shrink towards 0.') + (r < 0 ? ' A negative ratio makes the signs alternate.' : '') + '</p>';
      }
      out('terms-out', o);
    }
  };

  /* ---- Lab 2: sum of n terms of a G.P. ---- */
  SIM.gpsum = {
    html: function () {
      return H.slider('sa', 'first term $a$', 1, 10, 1) + H.slider('sr', 'common ratio $r$', -3, 3, 0.25) + H.slider('sn', 'number of terms $n$', 1, 12, 1) + H.canvas('gpsum-cv', 270) + '<div class="oc-out" id="gpsum-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var a = ci(S.sa, 1, 10), r = cl(S.sr, -3, 3, 0.25), n = ci(S.sn, 1, 12), k, t = [], s = [], run = 0;
      for (k = 1; k <= n; k++) { var tv = a * Math.pow(r, k - 1); t.push(tv); run += tv; s.push(run); }
      var Cv = H.ctx2d('gpsum-cv');
      if (Cv) {
        var all = t.concat(s, [0]), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all); if (hi - lo < 1e-9) hi = lo + 1; var pdd = (hi - lo) * 0.08;
        var ax = H.axes(Cv, { xmin: 0, xmax: n + 1, ymin: lo - pdd, ymax: hi + pdd, xl: 'k', yl: '' }), g = Cv.g, bw = Math.min(26, (ax.r - ax.l) / (n + 1) * 0.5);
        for (k = 1; k <= n; k++) { var y0 = ax.Y(0), y1 = ax.Y(t[k - 1]); g.fillStyle = t[k - 1] < 0 ? 'rgba(194,58,58,.55)' : 'rgba(14,58,138,.45)'; g.fillRect(ax.X(k) - bw / 2, Math.min(y0, y1), bw, Math.abs(y1 - y0) || 1); }
        for (k = 1; k < n; k++) H.line(g, ax.X(k), ax.Y(s[k - 1]), ax.X(k + 1), ax.Y(s[k]), OR, 2);
        for (k = 1; k <= n; k++) H.dot(g, ax.X(k), ax.Y(s[k - 1]), OR, 4);
        H.labIn(g, 'bars: terms   orange: running sum S_k', ax.r - 4, ax.t + 12, INK, 'right', 'bold 11px sans-serif', Cv.w);
      }
      var o = row('Terms:', H.rich(t.map(function (x) { return pd(x, 4); }).join(', ')));
      if (r === 0) { out('gpsum-out', o + row('Not a G.P.:', H.rich('$r = 0$ is not allowed. Move the slider.'))); return; }
      if (r === 1) o += row('r = 1:', H.tex('S_{' + n + '} = na = ' + n + ' \\times ' + a + ' = ' + n * a) + ' &nbsp; The formula ' + H.tex('\\dfrac{a(1 - r^n)}{1 - r}') + ' would give ' + H.tex('\\dfrac{0}{0}') + ', so it cannot be used here.');
      else {
        var big = r > 1, f = big ? a * (Math.pow(r, n) - 1) / (r - 1) : a * (1 - Math.pow(r, n)) / (1 - r);
        o += row('Formula (' + (big ? H.tex('r > 1') : H.tex('r < 1')) + '):', wrap(big ? 'S_{' + n + '} = \\dfrac{a(r^n - 1)}{r - 1} = \\dfrac{' + a + '\\left(' + dec(r, 2) + '^{' + n + '} - 1\\right)}{' + dec(r, 2) + ' - 1} = \\dfrac{' + a + '(' + dec(Math.pow(r, n), 4) + ' - 1)}{' + dec(r - 1, 2) + '} = ' + dec(f, 4) :
          'S_{' + n + '} = \\dfrac{a(1 - r^n)}{1 - r} = \\dfrac{' + a + '\\left(1 - ' + tb(r, 2) + '^{' + n + '}\\right)}{1 - ' + tb(r, 2) + '} = \\dfrac{' + a + '(1 - ' + tb(Math.pow(r, n), 4) + ')}{' + dec(1 - r, 2) + '} = ' + dec(f, 4)));
        o += row('Check by adding:', H.rich(t.map(function (x) { return pd(x, 4); }).join(' + ') + ' = ' + pd(run, 4)) + (Math.abs(run - f) < 1e-6 * Math.max(1, Math.abs(f)) ? ' &nbsp; <b style="color:' + GREEN + '">same answer.</b>' : ''));
        o += row('Common slip:', H.rich('using $r^{n - 1}$ in the formula gives $' + dec(big ? a * (Math.pow(r, n - 1) - 1) / (r - 1) : a * (1 - Math.pow(r, n - 1)) / (1 - r), 4) + '$, which is the sum of only $' + (n - 1) + '$ term' + (n - 1 === 1 ? '' : 's') + '.'));
      }
      out('gpsum-out', o);
    }
  };

  /* ---- Lab 3: infinite G.P. ---- */
  SIM.infgp = {
    html: function () {
      return H.slider('ia', 'first term $a$', 1, 10, 1) + H.slider('ir', 'common ratio $r$', -1.5, 1.5, 0.05) + H.slider('iN', 'partial sum $S_n$, $n$', 1, 30, 1) + H.canvas('infgp-cv', 270) + '<div class="oc-out" id="infgp-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var a = ci(S.ia, 1, 10), r = Math.round(cl(S.ir, -1.5, 1.5) * 100) / 100, n = ci(S.iN, 1, 30), k, s = [], run = 0, conv = Math.abs(r) < 1 - 1e-9, lim = a / (1 - r);
      for (k = 1; k <= 30; k++) { run += a * Math.pow(r, k - 1); s.push(run); }
      var Cv = H.ctx2d('infgp-cv');
      if (Cv) {
        var all = s.concat([0]); if (conv) all.push(lim); var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all); if (hi - lo < 1e-9) hi = lo + 1; var pdd = (hi - lo) * 0.08;
        var ax = H.axes(Cv, { xmin: 0, xmax: 31, ymin: lo - pdd, ymax: hi + pdd, xl: 'n', yl: 'S_n' }), g = Cv.g;
        if (conv) { H.line(g, ax.l, ax.Y(lim), ax.r, ax.Y(lim), GREEN, 1.5, [6, 4]); H.labIn(g, 'a/(1 − r) = ' + H.fx(lim, 3), ax.r - 4, ax.Y(lim) - 6, GREEN, 'right', 'bold 11px sans-serif', Cv.w); }
        for (k = 1; k < 30; k++) H.line(g, ax.X(k), ax.Y(s[k - 1]), ax.X(k + 1), ax.Y(s[k]), '#c9d2e6', 1.2);
        for (k = 1; k <= 30; k++) H.dot(g, ax.X(k), ax.Y(s[k - 1]), k === n ? OR : k < n ? NAVY : '#9aa7c7', k === n ? 6 : 3);
      }
      var o = row('Series:', H.rich(pd(a, 4) + ' + ' + pd(a * r, 4) + ' + ' + pd(a * r * r, 4) + ' + …') + ' &nbsp; with ' + H.tex('a = ' + a + ',\\ r = ' + dec(r, 2)));
      if (Math.abs(r) < 1e-9) { out('infgp-out', o + row('Not a G.P.:', H.rich('$r = 0$ is not allowed. Move the slider.'))); return; }
      if (Math.abs(r - 1) > 1e-9) o += row('Partial sum:', wrap('S_{' + n + '} = \\dfrac{a(1 - r^{n})}{1 - r} = \\dfrac{' + a + '\\left(1 - ' + tb(r, 2) + '^{' + n + '}\\right)}{1 - ' + tb(r, 2) + '} = ' + dec(s[n - 1], 4)));
      else o += row('Partial sum:', H.tex('S_{' + n + '} = na = ' + n * a));
      if (conv) {
        o += row('Since |r| < 1:', H.tex(tb(r, 2) + '^{' + n + '} = ' + dec(Math.pow(r, n), 6)) + ' and it shrinks towards ' + H.tex('0') + ' as ' + H.tex('n') + ' grows.');
        o += row('Sum to infinity:', wrap('S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{' + a + '}{1 - ' + tb(r, 2) + '} = ' + dec(lim, 4)));
        o += row('Still to go after ' + n + ' terms:', H.tex('S_\\infty - S_{' + n + '} = \\dfrac{ar^{' + n + '}}{1 - r} = ' + dec(lim - s[n - 1], 6)));
      } else {
        o += row('No sum to infinity:', '<b style="color:' + RED + '">' + H.rich(Math.abs(r - 1) < 1e-9 ? 'with $r = 1$ the partial sums $' + a + ', ' + 2 * a + ', ' + 3 * a + ', \\dots$ grow without limit.' : Math.abs(r + 1) < 1e-9 ? 'with $r = -1$ the partial sums jump between $' + a + '$ and $0$ for ever and never settle.' : 'with $|r| > 1$ the terms get bigger in size, so the partial sums ' + (r > 0 ? 'grow without limit.' : 'swing wider and wider.')) + '</b>');
        if (Math.abs(r - 1) > 1e-9) o += row('Misusing the formula:', H.tex('\\dfrac{a}{1 - r} = \\dfrac{' + a + '}{1 - ' + tb(r, 2) + '} = ' + dec(lim, 4)) + ' is a number, but it is not the sum of anything here. Always check ' + H.tex('|r| < 1') + ' first.');
      }
      out('infgp-out', o);
    }
  };

  /* ---- Lab 4: recurring decimal to fraction ---- */
  SIM.recur = {
    html: function () {
      var L = ci(S.rl, 1, 3), mx = Math.pow(10, L) - 1; S.rv = ci(S.rv, 1, mx);
      return '<div class="oc-ctl">' + H.pills('rl', [[1, '1 repeating digit'], [2, '2 repeating digits'], [3, '3 repeating digits']]) + '</div><div class="oc-ctl" style="margin-top:6px">' + H.pills('rp', [['no', 'Repeats at once'], ['yes', 'One digit before the repeat']]) + '</div>' +
        H.slider('rv', 'repeating block', 1, mx, 1) + (S.rp === 'yes' ? H.slider('rd', 'digit before the repeat', 0, 9, 1) : '') + H.canvas('recur-cv', 230) + '<div class="oc-out" id="recur-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var L = ci(S.rl, 1, 3), P = Math.pow(10, L), v = ci(S.rv, 1, P - 1), pre = S.rp === 'yes', d = pre ? ci(S.rd, 0, 9) : 0, blk = String(v), k;
      while (blk.length < L) blk = '0' + blk;
      var nines = P - 1, num = pre ? d * nines + v : v, den = pre ? 10 * nines : nines, lim = num / den;
      var pfx = '0.' + (pre ? String(d) : ''), texd = pfx + '\\overline{' + blk + '}';
      var ps = function (k) { var s = pfx; for (var j = 0; j < k; j++) s += blk; return s; };
      var Cv = H.ctx2d('recur-cv');
      if (Cv) {
        var g = Cv.g, W = Cv.w, x0 = 24, x1 = W - 24, y1 = 70, y2 = 170, X = function (t) { return x0 + t * (x1 - x0); };
        H.lab(g, 'whole view: 0 to 1', x0, 22, GREY, 'left', 'bold 11px sans-serif');
        H.line(g, x0, y1, x1, y1, INK, 1.4);
        for (k = 0; k <= 10; k++) { H.line(g, X(k / 10), y1 - 4, X(k / 10), y1 + 4, INK, 1); if (k % 5 === 0) H.lab(g, String(k / 10), X(k / 10), y1 + 17, GREY, 'center', '10px sans-serif'); }
        var s1 = Number(ps(1));
        H.dot(g, X(s1), y1, NAVY, 5); H.dot(g, X(lim), y1, GREEN, 5);
        H.labIn(g, 'S1 = ' + ps(1), X(s1), y1 - 10, NAVY, 'center', '11px sans-serif', W);
        H.line(g, X(s1), y1 + 6, x0, y2 - 8, '#c9d2e6', 1, [3, 3]); H.line(g, X(lim), y1 + 6, x1, y2 - 8, '#c9d2e6', 1, [3, 3]);
        H.lab(g, 'zoom: from S1 to the limit', x0, y2 - 34, GREY, 'left', 'bold 11px sans-serif');
        H.line(g, x0, y2, x1, y2, INK, 1.4);
        for (k = 1; k <= 5; k++) { var f = 1 - Math.pow(10, -(k - 1) * L); H.dot(g, X(f), y2, k === 1 ? NAVY : OR, k === 1 ? 5 : 4); if (k <= 2) H.labIn(g, 'S' + k, X(f), y2 + 18, k === 1 ? NAVY : OR, 'center', 'bold 11px sans-serif', W); }
        H.dot(g, X(1), y2, GREEN, 5); H.labIn(g, 'limit', X(1), y2 + 18, GREEN, 'right', 'bold 11px sans-serif', W);
        H.labIn(g, 'each step closes the gap by a factor of ' + P, W / 2, Cv.h - 10, INK, 'center', '11px sans-serif', W);
      }
      var o = row('The decimal:', H.tex(texd + ' = ' + ps(3) + '\\ldots'));
      o += row('Partial sums:', H.rich(ps(1) + ', ' + ps(2) + ', ' + ps(3) + ', … get closer and closer to the value.'));
      if (!pre) {
        o += row('As a G.P.:', wrap(texd + ' = \\dfrac{' + v + '}{' + P + '} + \\dfrac{' + v + '}{' + P + '^2} + \\dots,\\quad a = \\dfrac{' + v + '}{' + P + '},\\ r = \\dfrac{1}{' + P + '}'));
        o += row('Sum:', wrap('S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{' + v + '/' + P + '}{1 - 1/' + P + '} = \\dfrac{' + v + '}{' + nines + '}' + (H.frac(num, den) === '\\dfrac{' + v + '}{' + nines + '}' ? '' : ' = ' + H.frac(num, den))));
      } else {
        o += row('Split off the first digit:', wrap(texd + ' = \\dfrac{' + d + '}{10} + \\dfrac{1}{10} \\times 0.\\overline{' + blk + '} = \\dfrac{' + d + '}{10} + \\dfrac{1}{10} \\times \\dfrac{' + v + '}{' + nines + '}'));
        o += row('Sum:', wrap('= \\dfrac{' + d + ' \\times ' + nines + ' + ' + v + '}{10 \\times ' + nines + '} = \\dfrac{' + num + '}{' + den + '}' + (H.frac(num, den) === '\\dfrac{' + num + '}{' + den + '}' ? '' : ' = ' + H.frac(num, den))));
      }
      o += row('Shortcut:', H.rich('the repeating block over as many nines as it has digits' + (pre ? ', then divide by 10 for the digit in front' : '') + '.'));
      if (v === nines) o += '<p style="margin:8px 0 0"><b style="color:' + GREEN + '">' + H.rich('All nines: the value is exactly $' + H.frac(num, den).replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, '$1/$2') + '$, not a little less. The G.P. sum is exact.') + '</b></p>';
      out('recur-out', o);
    }
  };

  /* ---- Lab 5: A.M. and G.M. on a semicircle ---- */
  SIM.amgm = {
    html: function () {
      return H.slider('ma', 'first number $a$', 0, 20, 0.5) + H.slider('mb', 'second number $b$', 0, 20, 0.5) + H.canvas('amgm-cv', 260) + '<div class="oc-out" id="amgm-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var a = cl(S.ma, 0, 20, 0.5), b = cl(S.mb, 0, 20, 0.5), A = (a + b) / 2, G = Math.sqrt(a * b), Cv = H.ctx2d('amgm-cv');
      if (Cv && a + b > 0) {
        var g = Cv.g, W = Cv.w, Hh = Cv.h, sc = Math.min((W - 40) / (a + b), (Hh - 50) / A), cx = W / 2, by = Hh - 26, x0 = cx - A * sc, xp = x0 + a * sc;
        g.strokeStyle = '#9aa7c7'; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, by, A * sc, Math.PI, 2 * Math.PI); g.stroke();
        H.line(g, x0, by, x0 + (a + b) * sc, by, INK, 1.6);
        H.line(g, cx, by, cx, by - A * sc, NAVY, 3); H.lab(g, 'A = ' + H.fx(A, 2), cx + 5, by - A * sc + 14, NAVY, 'left', 'bold 12px sans-serif');
        H.line(g, xp, by, xp, by - G * sc, OR, 3); H.labIn(g, 'G = ' + H.fx(G, 3), xp + (xp < cx ? -6 : 6), by - G * sc - 6, OR, xp < cx ? 'right' : 'left', 'bold 12px sans-serif', W);
        H.dot(g, xp, by, OR, 4);
        H.lab(g, 'a = ' + H.fx(a, 1), (x0 + xp) / 2, by + 16, GREY, 'center', '11px sans-serif'); H.lab(g, 'b = ' + H.fx(b, 1), (xp + x0 + (a + b) * sc) / 2, by + 16, GREY, 'center', '11px sans-serif');
      } else if (Cv) H.labIn(Cv.g, 'Both numbers are 0: there is nothing to draw.', Cv.w / 2, Cv.h / 2, GREY, 'center', 'bold 12px sans-serif', Cv.w);
      var o = row('Arithmetic mean:', H.tex('A = \\dfrac{a + b}{2} = \\dfrac{' + dec(a, 1) + ' + ' + dec(b, 1) + '}{2} = ' + dec(A, 2)));
      o += row('Geometric mean:', H.tex('G = \\sqrt{ab} = \\sqrt{' + dec(a * b, 2) + '} = ' + dec(G, 4)));
      if (a === 0 || b === 0) o += '<p class="oc-small" style="margin:4px 0">' + H.rich('The G.M. is defined for positive numbers. With a $0$ the product is $0$, so $G = 0$ and the half-chord shrinks to the end of the diameter.') + '</p>';
      o += row('Difference:', wrap('A - G = \\dfrac{(\\sqrt a - \\sqrt b)^2}{2} = \\dfrac{(' + dec(Math.sqrt(a), 4) + ' - ' + dec(Math.sqrt(b), 4) + ')^2}{2} = ' + dec(A - G, 4) + (Math.abs(A - G) < 1e-12 ? '' : ' > 0')));
      o += a === b ? '<p style="margin:6px 0"><b style="color:' + GREEN + '">a = b, so A = G: the half-chord is the radius.</b></p>' : '<p style="margin:6px 0">' + H.rich('$a \\ne b$, so $A > G$: the radius is longer than any other half-chord.') + '</p>';
      o += row('The two numbers from A and G:', wrap('x^2 - 2Ax + G^2 = 0:\\quad x^2 - ' + dec(2 * A, 2) + 'x + ' + dec(a * b, 2) + ' = 0,\\quad x = ' + dec(a, 1) + ',\\ ' + dec(b, 1)));
      o += '<p class="oc-small" style="margin:8px 0 0">A farmer with a fixed length of fence gets the largest rectangular field when it is a square: for a fixed sum a + b, the product ab is greatest when a = b.</p>';
      out('amgm-out', o);
    }
  };

  /* ---- Lab 6 (JEE): sums of k, k squared and k cubed ---- */
  SIM.sigma = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('sm', [['k', '$\\sum k$'], ['k2', '$\\sum k^2$'], ['k3', '$\\sum k^3$']]) + '</div>' + H.slider('sN', 'last value $n$', 1, 12, 1) + H.canvas('sigma-cv', 280) + '<div class="oc-out" id="sigma-out" style="margin-top:10px"></div>';
    },
    update: function () {
      var n = ci(S.sN, 1, 12), m = S.sm, k, T1 = n * (n + 1) / 2, T2 = n * (n + 1) * (2 * n + 1) / 6, T3 = T1 * T1, Cv = H.ctx2d('sigma-cv');
      if (Cv) {
        var g = Cv.g, W = Cv.w, Hh = Cv.h, u, x0, y0;
        if (m === 'k') {
          u = Math.min((W - 40) / n, (Hh - 30) / (n + 1)); x0 = (W - n * u) / 2; y0 = Hh - 10;
          for (k = 1; k <= n; k++) { g.fillStyle = NAVY; g.fillRect(x0 + (k - 1) * u + 1, y0 - k * u, u - 2, k * u - 1); g.fillStyle = 'rgba(255,107,10,.35)'; g.fillRect(x0 + (k - 1) * u + 1, y0 - (n + 1) * u, u - 2, (n + 1 - k) * u - 1); }
          H.labIn(g, 'navy steps + orange copy = ' + n + ' × ' + (n + 1) + ' rectangle', W / 2, 14, INK, 'center', 'bold 11px sans-serif', W);
        } else if (m === 'k2') {
          u = Math.min((W - 20 - (n - 1) * 3) / T1, (Hh - 30) / n); x0 = (W - T1 * u - (n - 1) * 3) / 2; y0 = Hh - 10;
          var x = x0; for (k = 1; k <= n; k++) { g.fillStyle = k % 2 ? NAVY : OR; g.fillRect(x, y0 - k * u, k * u, k * u); x += k * u + 3; }
          H.labIn(g, 'squares of side 1, 2, …, ' + n, W / 2, 14, INK, 'center', 'bold 11px sans-serif', W);
        } else {
          u = Math.min(W - 20, Hh - 30) / T1; x0 = (W - T1 * u) / 2; y0 = 22; var prev = 0;
          for (k = 1; k <= n; k++) { var t = k * (k + 1) / 2; g.fillStyle = k % 2 ? NAVY : OR; g.fillRect(x0 + prev * u, y0, (t - prev) * u, t * u); g.fillRect(x0, y0 + prev * u, prev * u, (t - prev) * u); prev = t; }
          H.labIn(g, 'L-shaped layers of a ' + T1 + ' × ' + T1 + ' square; layer k has area k³', W / 2, 14, INK, 'center', 'bold 11px sans-serif', W);
        }
      }
      var list = [], o = '';
      for (k = 1; k <= n; k++) list.push(m === 'k' ? k : m === 'k2' ? k * k : k * k * k);
      o += row('Add them:', H.rich(list.join(' + ') + ' = ' + (m === 'k' ? T1 : m === 'k2' ? T2 : T3)));
      if (m === 'k') o += row('Formula:', H.tex('\\sum_{k = 1}^{' + n + '} k = \\dfrac{n(n + 1)}{2} = \\dfrac{' + n + ' \\times ' + (n + 1) + '}{2} = ' + T1)) + row('Picture:', 'two copies of the staircase fill a ' + n + ' by ' + (n + 1) + ' rectangle, so one staircase is half of ' + n * (n + 1) + '.');
      else if (m === 'k2') {
        o += row('Formula:', wrap('\\sum_{k = 1}^{' + n + '} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6} = \\dfrac{' + n + ' \\times ' + (n + 1) + ' \\times ' + (2 * n + 1) + '}{6} = ' + T2));
        o += row('Not the same as:', H.tex('\\left(\\sum k\\right)^2 = ' + T1 + '^2 = ' + T3) + (n === 1 ? ' (equal only for n = 1).' : '. <b style="color:' + RED + '">Squaring the sum is not the sum of the squares.</b>'));
      } else {
        o += row('Formula:', wrap('\\sum_{k = 1}^{' + n + '} k^3 = \\left[\\dfrac{n(n + 1)}{2}\\right]^2 = \\left[\\dfrac{' + n + ' \\times ' + (n + 1) + '}{2}\\right]^2 = ' + T1 + '^2 = ' + T3));
        o += row('Why the square:', H.rich('layer $k$ of the picture is the square of side $\\dfrac{k(k + 1)}{2}$ minus the square of side $\\dfrac{(k - 1)k}{2}$, and that difference is exactly $k^3$.'));
      }
      out('sigma-out', o);
    }
  };

  var START = {
    lead: 'This chapter is about lists of numbers that follow a rule and the sums of those lists. Most of it is about the geometric progression: its $n$th term, the sum of $n$ terms, the sum to infinity, and the geometric mean with its famous inequality A.M. ≥ G.M. The A.P. comes from Class 10 and is used alongside.',
    steps: [
      ['Sequences and series.', 'Write terms from a formula or a recurrence, and use $a_n = S_n - S_{n - 1}$.'],
      ['Refresh the A.P.', '$a_n = a + (n - 1)d$, $S_n = \\dfrac{n}{2}[2a + (n - 1)d]$, and the arithmetic mean $\\dfrac{a + b}{2}$.'],
      ['The G.P.', '$a_n = ar^{n - 1}$. Practise “which term is …” and three numbers in G.P.'],
      ['Sum of $n$ terms.', 'Derive $S_n$ once by subtracting $rS_n$. Then do series like $7 + 77 + 777 + \\dots$'],
      ['Infinite G.P.', 'Only for $|r| < 1$. Turn recurring decimals into fractions.'],
      ['G.M. and A.M. ≥ G.M.', 'Insert means, find two numbers from their A.M. and G.M., and learn the one-line proof.'],
      ['For JEE, the special sums.', '$\\sum k$, $\\sum k^2$, $\\sum k^3$ and series with a polynomial $n$th term.']
    ],
    note: 'The CBSE 2025-26 syllabus names: sequence and series, arithmetic mean (A.M.), geometric progression (G.P.), general term of a G.P., sum of $n$ terms of a G.P., infinite G.P. and its sum, geometric mean (G.M.), and the relation between A.M. and G.M. It lists the formulae for the special sums $\\sum k$, $\\sum k^2$, $\\sum k^3$ as deleted, so that topic is marked JEE here. The A.P. itself is Class 10 work, recapped because the A.M. and many questions need it.',
    facts: [
      ['a_n = ar^{n - 1}', 'General term of a G.P.'],
      ['S_n = \\dfrac{a(1 - r^n)}{1 - r},\\ r \\ne 1', 'Sum of $n$ terms; $S_n = na$ if $r = 1$'],
      ['S_\\infty = \\dfrac{a}{1 - r},\\ |r| < 1', 'Sum of an infinite G.P.'],
      ['A = \\dfrac{a + b}{2},\\ G = \\sqrt{ab}', 'Arithmetic and geometric means'],
      ['A \\ge G', 'For positive numbers, equality only when $a = b$'],
      ['\\sum k^3 = \\left[\\dfrac{n(n + 1)}{2}\\right]^2', 'JEE: the sum of cubes is the square of the sum']
    ],
    board: ['G.P. problems and means', 'Expect a term or the number of terms of a G.P., a sum of $n$ terms (including types such as $8 + 88 + 888 + \\dots$), an infinite G.P. or recurring decimal, inserting A.M.s or G.M.s, and a proof using A.M. and G.M. Word problems on money, population and bouncing balls are common.'],
    jee: 'JEE Main mixes A.P. and G.P. conditions, uses A.M. ≥ G.M. to find least values, and asks for sums of series with a polynomial $n$th term, arithmetico-geometric series and the method of differences.'
  };

  var SIMS = [
    { id: 'terms', icon: '📈', title: 'A.P. and G.P. term plotter', desc: 'Set $a$ and $d$ or $r$ and watch the terms: a straight line for an A.P., a curve for a G.P. Find the $n$th term and see the $a + nd$ slip.' },
    { id: 'gpsum', icon: '➕', title: 'Sum of $n$ terms of a G.P.', desc: 'Bars for the terms and a line for the running sum. The formula is worked out and checked by adding, including the $r = 1$ case.' },
    { id: 'infgp', icon: '♾️', title: 'Does the infinite G.P. have a sum?', desc: 'Slide $r$ and watch the partial sums settle on $\\dfrac{a}{1 - r}$ when $|r| < 1$, or run away when $|r| \\ge 1$.' },
    { id: 'recur', icon: '🔁', title: 'Recurring decimal to fraction', desc: 'Build a recurring decimal, see it as an infinite G.P. and get the fraction in lowest terms. Try all nines.' },
    { id: 'amgm', icon: '⚖️', title: 'A.M. and G.M. on a semicircle', desc: 'Choose two numbers. The radius is the A.M., the half-chord is the G.M., and the gap is $\\dfrac{(\\sqrt a - \\sqrt b)^2}{2}$.' },
    { id: 'sigma', icon: 'Σ', title: 'Sums of $k$, $k^2$, $k^3$ (JEE)', desc: 'Pictures that prove the formulas: a staircase, a row of squares and a square built from cubes.' }
  ];

  var SHEET = [
    { title: 'A.P. and G.P. side by side', head: ['', 'A.P.', 'G.P.'],
      rows: [
        ['Rule', 'add $d$ each time', 'multiply by $r$ each time ($a, r \\ne 0$)'],
        ['$n$th term', '$a + (n - 1)d$', '$ar^{n - 1}$'],
        ['Sum of $n$ terms', '$\\dfrac{n}{2}[2a + (n - 1)d]$', '$\\dfrac{a(1 - r^n)}{1 - r}$, or $na$ if $r = 1$'],
        ['Sum to infinity', 'none (unless every term is 0)', '$\\dfrac{a}{1 - r}$ if $|r| < 1$'],
        ['Mean of $a$ and $b$', '$A = \\dfrac{a + b}{2}$', '$G = \\sqrt{ab}$ ($a, b > 0$)'],
        ['$n$ means between $a$ and $b$', '$d = \\dfrac{b - a}{n + 1}$', '$r = \\left(\\dfrac{b}{a}\\right)^{\\frac{1}{n + 1}}$'],
        ['Three unknown terms', '$a - d, a, a + d$', '$\\dfrac{a}{r}, a, ar$']
      ] },
    { title: 'Recurring decimals', head: ['Decimal', 'As a G.P.', 'Fraction'],
      rows: [
        ['$0.\\overline{3}$', '$\\dfrac{3}{10} + \\dfrac{3}{100} + \\dots$', '$\\dfrac13$'],
        ['$0.\\overline{36}$', '$\\dfrac{36}{100} + \\dfrac{36}{100^2} + \\dots$', '$\\dfrac{4}{11}$'],
        ['$0.1\\overline{6}$', '$\\dfrac{1}{10} + \\dfrac{1}{10} \\times 0.\\overline{6}$', '$\\dfrac16$'],
        ['$0.\\overline{9}$', '$\\dfrac{9}{10} + \\dfrac{9}{100} + \\dots$', '$1$']
      ] },
    { title: 'Special sums (JEE)', head: ['Sum', 'Formula', '$n = 10$'],
      rows: [
        ['$\\sum k$', '$\\dfrac{n(n + 1)}{2}$', '$55$'],
        ['$\\sum k^2$', '$\\dfrac{n(n + 1)(2n + 1)}{6}$', '$385$'],
        ['$\\sum k^3$', '$\\left[\\dfrac{n(n + 1)}{2}\\right]^2$', '$3025$'],
        ['$\\sum k(k + 1)$', '$\\dfrac{n(n + 1)(n + 2)}{3}$', '$440$']
      ], note: 'Listed as deleted from the CBSE 2025-26 syllabus; needed for JEE Main.' }
  ];

  var EXAM = {
    lead: 'Most marks in this chapter come from choosing the right formula, A.P. or G.P., $r = 1$ or not, $|r| < 1$ or not, and writing the substitution clearly before simplifying.',
    memory: [
      '$a_n = a + (n - 1)d$ and $a_n = ar^{n - 1}$, and why both have $n - 1$.',
      'The G.P. sum $S_n = \\dfrac{a(1 - r^n)}{1 - r}$ with its derivation, and $S_n = na$ for $r = 1$.',
      '$S_\\infty = \\dfrac{a}{1 - r}$ for $|r| < 1$ only.',
      'A.M. $= \\dfrac{a + b}{2}$, G.M. $= \\sqrt{ab}$, and $A - G = \\dfrac{(\\sqrt a - \\sqrt b)^2}{2}$.',
      'Inserting $n$ means: $n + 1$ steps or ratios.',
      'For JEE: $\\sum k$, $\\sum k^2$, $\\sum k^3$.'
    ],
    board: [
      'State $a$, $r$ (or $d$) and $n$ on the first line.',
      'Write the formula before substituting; it earns a step mark even if the arithmetic slips.',
      'For an infinite G.P. write “since $|r| < 1$” before using $\\dfrac{a}{1 - r}$.',
      'For series like $5 + 55 + 555$, show the rewrite with $10^k - 1$ in full.',
      'In A.M. ≥ G.M. proofs, state that the numbers are positive and when equality holds.',
      'In word problems, write what $a$, $r$ and $n$ stand for, and give the units.'
    ],
    jee: [
      'Take unknown terms symmetrically ($a - d, a, a + d$ or $\\dfrac{a}{r}, a, ar$) to save a variable.',
      'Use $a_n = S_n - S_{n - 1}$ whenever $S_n$ is given.',
      'For least values of sums of positive terms, try A.M. ≥ G.M. first.',
      'For $\\sum$ of a polynomial $n$th term, expand and use the three special sums.',
      'For $1 + 2x + 3x^2 + \\dots$, multiply by $x$ and subtract, exactly as for a G.P.'
    ],
    plan: [
      ['Day 1', 'Sequences, recurrences and $a_n = S_n - S_{n - 1}$. Revise the A.P. and do five A.M. questions.'],
      ['Day 2', 'G.P. general term: “which term”, three and four numbers in G.P., and proofs like $q^2 = ps$.'],
      ['Day 3', 'Sum of $n$ terms: derive the formula, then ten problems including $7 + 77 + \\dots$ and word problems.'],
      ['Day 4', 'Infinite G.P., recurring decimals and the bouncing ball. Then G.M., inserting means and A.M. ≥ G.M. For JEE, finish with the special sums and a timed mixed set.']
    ]
  };

  M11start({ n: 8, title: 'Sequences and Series', start: START, T: T, SIMS: SIMS,
    S: { tm: 'ap', ta: 2, td: 1.5, tr: 1.5, tn: 6, sa: 3, sr: 0.5, sn: 6, ia: 4, ir: 0.5, iN: 6, rl: 2, rp: 'no', rv: 36, rd: 1, ma: 4, mb: 16, sm: 'k3', sN: 5 },
    SIM: SIM, sheet: SHEET, exam: EXAM });
})();
