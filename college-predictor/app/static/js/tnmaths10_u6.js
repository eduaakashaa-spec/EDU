/* Maths Studio (TN Class 10), Unit 6: Trigonometry. Data for static/js/tnmaths10_core.js (contract at the top of that file).
   Samacheer Kalvi Mathematics, Standard 10 (English medium), Unit 6: 6.1 Introduction (recall of ratios, values and complementary angles),
   6.2 Trigonometric identities, 6.3 Heights and distances (6.3.1 elevation, 6.3.2 depression, 6.3.3 elevation and depression).
   Answers are written in exact surd form first, then as decimals taking the square root of 3 as 1.732, as the textbook does. For other
   angles we use only the four-place table values the textbook itself quotes, and every question states the value it uses. */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); return b ? gcd(b, a % b) : a; }
  /* TeX for the fraction n/d in lowest terms */
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function add(a, b) { var n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1], g = gcd(n, d) || 1; return [n / g, d / g]; }
  var CSC = '\\operatorname{cosec}';
  function tn(x) { return x === 'cosec' ? CSC : '\\' + x; }
  var R3 = 1.732;
  function r2(x) { return Math.round(x * 100) / 100; }
  function d2(x) { return String(r2(x)); }
  /* TeX for (p + q times root 3) / den, in lowest terms, with a common factor taken outside the bracket */
  function surd(p, q, den) {
    var g = gcd(gcd(p, q), den) || 1; p /= g; q /= g; den /= g;
    if (q === 0) return fr(p, den);
    var r3 = function (c) { return (c === 1 ? '' : c === -1 ? '-' : c) + '\\sqrt{3}'; };
    if (p === 0) return den === 1 ? r3(q) : '\\frac{' + r3(q) + '}{' + den + '}';
    var f = gcd(p, q), a = p / f, b = q / f;
    var inner = b > 0 ? (a > 0 && a > b ? a + ' + ' + r3(b) : r3(b) + (a > 0 ? ' + ' : ' - ') + Math.abs(a)) : a + ' - ' + r3(-b);
    var top = f === 1 ? inner : f + '(' + inner + ')';
    return den === 1 ? top : '\\frac{' + top + '}{' + den + '}';
  }
  /* exact numbers (p + q root 3) / d, kept as [p, q, d] */
  function Q(p, q, d) { d = d || 1; q = q || 0; if (d < 0) { p = -p; q = -q; d = -d; } var g = gcd(gcd(p, q), d) || 1; return [p / g, q / g, d / g]; }
  function qmul(x, y) { return Q(x[0] * y[0] + 3 * x[1] * y[1], x[0] * y[1] + x[1] * y[0], x[2] * y[2]); }
  function qinv(x) { return Q(x[0] * x[2], -x[1] * x[2], x[0] * x[0] - 3 * x[1] * x[1]); }
  function qadd(x, y) { return Q(x[0] * y[2] + y[0] * x[2], x[1] * y[2] + y[1] * x[2], x[2] * y[2]); }
  function qsub(x, y) { return qadd(x, [-y[0], -y[1], y[2]]); }
  function qval(x) { return (x[0] + x[1] * R3) / x[2]; }
  function qtex(x) { return surd(x[0], x[1], x[2]); }
  function exact(x) { return x[1] === 0 && x[2] === 1 ? qtex(x) : qtex(x) + ' \\approx ' + d2(qval(x)); }
  var TQ = { 30: Q(0, 1, 3), 45: Q(1, 0, 1), 60: Q(0, 1, 1) }, CQ = { 30: Q(0, 1, 1), 45: Q(1, 0, 1), 60: Q(0, 1, 3) };
  var TAN = { 30: '\\frac{1}{\\sqrt{3}}', 45: '1', 60: '\\sqrt{3}' };
  /* four-place table values quoted in the textbook */
  var TT = { tan: { 20: 0.3640, 24: 0.4452, 28: 0.5317, 34: 0.6745, 37: 0.7536, 38: 0.7813, 40: 0.8391, 53: 1.3270, 58: 1.6003 }, sin: { 42: 0.6691, 55: 0.8192 }, cos: { 40: 0.7660, 42: 0.7431, 55: 0.5736 } };
  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
  var SIDE = { o: 'BC', j: 'AB', h: 'AC' };
  var USES = { sin: ['o', 'h'], cos: ['j', 'h'], tan: ['o', 'j'], cot: ['j', 'o'], sec: ['h', 'j'], cosec: ['h', 'o'] };
  var NAMES = ['sin', 'cos', 'tan', 'cot', 'sec', 'cosec'];
  function tri(R) { var t = R.pick(TRIPLES), sw = R.int(0, 1); return { o: sw ? t[0] : t[1], j: sw ? t[1] : t[0], h: t[2] }; }
  function third(s, gv) {
    var u = USES[gv], miss = ['o', 'j', 'h'].filter(function (k) { return u.indexOf(k) < 0; })[0];
    var line = 'Draw $\\triangle ABC$ with $\\angle B = 90^{\\circ}$ and $\\angle A = \\theta$. Then $' + tn(gv) + '\\theta = \\frac{' + SIDE[u[0]] + '}{' + SIDE[u[1]] + '} = ' + fr(s[u[0]], s[u[1]]) + '$, so take $' + SIDE[u[0]] + ' = ' + s[u[0]] + 'k$ and $' + SIDE[u[1]] + ' = ' + s[u[1]] + 'k$. ';
    if (miss === 'h') line += 'By Pythagoras, $AC = \\sqrt{(' + s.o + 'k)^{2} + (' + s.j + 'k)^{2}} = \\sqrt{' + (s.o * s.o + s.j * s.j) + 'k^{2}} = ' + s.h + 'k$.';
    else { var other = miss === 'o' ? 'j' : 'o'; line += 'By Pythagoras, $' + SIDE[miss] + ' = \\sqrt{(' + s.h + 'k)^{2} - (' + s[other] + 'k)^{2}} = \\sqrt{' + (s.h * s.h - s[other] * s[other]) + 'k^{2}} = ' + s[miss] + 'k$.'; }
    return line;
  }
  /* standard-angle terms: [TeX, value before squaring, squared?, numerator, denominator, ratio, angle] */
  var TERMS = [
    ['\\sin 30^{\\circ}', '\\frac{1}{2}', 0, 1, 2, 'sin', 30], ['\\cos 60^{\\circ}', '\\frac{1}{2}', 0, 1, 2, 'cos', 60], ['\\tan 45^{\\circ}', '1', 0, 1, 1, 'tan', 45],
    ['\\sec 60^{\\circ}', '2', 0, 2, 1, 'sec', 60], [CSC + ' 30^{\\circ}', '2', 0, 2, 1, 'cosec', 30], ['\\sin 90^{\\circ}', '1', 0, 1, 1, 'sin', 90],
    ['\\cos 0^{\\circ}', '1', 0, 1, 1, 'cos', 0], ['\\cos 90^{\\circ}', '0', 0, 0, 1, 'cos', 90], ['\\cot 45^{\\circ}', '1', 0, 1, 1, 'cot', 45],
    ['\\sin^{2} 45^{\\circ}', '\\frac{1}{\\sqrt{2}}', 1, 1, 2, 'sin', 45], ['\\cos^{2} 30^{\\circ}', '\\frac{\\sqrt{3}}{2}', 1, 3, 4, 'cos', 30],
    ['\\sin^{2} 60^{\\circ}', '\\frac{\\sqrt{3}}{2}', 1, 3, 4, 'sin', 60], ['\\cos^{2} 60^{\\circ}', '\\frac{1}{2}', 1, 1, 4, 'cos', 60],
    ['\\sin^{2} 30^{\\circ}', '\\frac{1}{2}', 1, 1, 4, 'sin', 30], ['\\tan^{2} 60^{\\circ}', '\\sqrt{3}', 1, 3, 1, 'tan', 60],
    ['\\tan^{2} 30^{\\circ}', '\\frac{1}{\\sqrt{3}}', 1, 1, 3, 'tan', 30], ['\\cot^{2} 30^{\\circ}', '\\sqrt{3}', 1, 3, 1, 'cot', 30],
    ['\\sec^{2} 30^{\\circ}', '\\frac{2}{\\sqrt{3}}', 1, 4, 3, 'sec', 30], ['\\sec^{2} 45^{\\circ}', '\\sqrt{2}', 1, 2, 1, 'sec', 45],
    [CSC + '^{2} 45^{\\circ}', '\\sqrt{2}', 1, 2, 1, 'cosec', 45], ['\\cot^{2} 60^{\\circ}', '\\frac{1}{\\sqrt{3}}', 1, 1, 3, 'cot', 60],
    [CSC + '^{2} 60^{\\circ}', '\\frac{2}{\\sqrt{3}}', 1, 4, 3, 'cosec', 60]
  ];
  /* complementary-angle forms, each equal to 1: (x, y) with x + y = 90 gives [TeX, reason, needs brackets when multiplied] */
  function dg(x) { return x + '^{\\circ}'; }
  var COMP = [
    function (x, y) { return ['\\dfrac{\\sin ' + dg(x) + '}{\\cos ' + dg(y) + '}', '$\\cos ' + dg(y) + ' = \\cos(90^{\\circ} - ' + dg(x) + ') = \\sin ' + dg(x) + '$, so this term is 1', 0]; },
    function (x, y) { return ['\\dfrac{\\cot ' + dg(y) + '}{\\tan ' + dg(x) + '}', '$\\cot ' + dg(y) + ' = \\cot(90^{\\circ} - ' + dg(x) + ') = \\tan ' + dg(x) + '$, so this term is 1', 0]; },
    function (x, y) { return ['\\dfrac{\\sec ' + dg(x) + '}{' + CSC + ' ' + dg(y) + '}', '$' + CSC + ' ' + dg(y) + ' = ' + CSC + '(90^{\\circ} - ' + dg(x) + ') = \\sec ' + dg(x) + '$, so this term is 1', 0]; },
    function (x, y) { return ['\\tan ' + dg(x) + ' \\tan ' + dg(y), '$\\tan ' + dg(y) + ' = \\cot ' + dg(x) + '$, so this term is $\\tan ' + dg(x) + ' \\cot ' + dg(x) + ' = 1$', 0]; },
    function (x, y) { return ['\\sin ' + dg(x) + ' \\sec ' + dg(y), '$\\sec ' + dg(y) + ' = ' + CSC + ' ' + dg(x) + '$, so this term is $\\sin ' + dg(x) + ' ' + CSC + ' ' + dg(x) + ' = 1$', 0]; },
    function (x, y) { return ['\\sin^{2} ' + dg(x) + ' + \\sin^{2} ' + dg(y), '$\\sin ' + dg(y) + ' = \\cos ' + dg(x) + '$, so the bracket is $\\sin^{2} ' + dg(x) + ' + \\cos^{2} ' + dg(x) + ' = 1$', 1]; },
    function (x, y) { return ['\\sec^{2} ' + dg(x) + ' - \\cot^{2} ' + dg(y), '$\\cot ' + dg(y) + ' = \\tan ' + dg(x) + '$, so the bracket is $\\sec^{2} ' + dg(x) + ' - \\tan^{2} ' + dg(x) + ' = 1$', 1]; },
    function (x, y) { return [CSC + '^{2} ' + dg(x) + ' - \\tan^{2} ' + dg(y), '$\\tan ' + dg(y) + ' = \\cot ' + dg(x) + '$, so the bracket is $' + CSC + '^{2} ' + dg(x) + ' - \\cot^{2} ' + dg(x) + ' = 1$', 1]; }
  ];
  /* expressions in theta that equal a constant k for every acute theta */
  var CONST = [
    function (k) { return [k + '\\sec^{2}\\theta - ' + k + '\\tan^{2}\\theta', '$' + k + '(\\sec^{2}\\theta - \\tan^{2}\\theta) = ' + k + ' \\times 1$']; },
    function (k) { return [k + '(1 + \\tan^{2}\\theta)(1 - \\sin^{2}\\theta)', '$' + k + '\\sec^{2}\\theta \\times \\cos^{2}\\theta = ' + k + ' \\times 1$']; },
    function (k) { return [k + '(1 + \\cot^{2}\\theta)(1 - \\cos^{2}\\theta)', '$' + k + CSC + '^{2}\\theta \\times \\sin^{2}\\theta = ' + k + ' \\times 1$']; },
    function (k) { return ['\\dfrac{' + k + '}{1 + \\tan^{2}\\theta} + \\dfrac{' + k + '}{1 + \\cot^{2}\\theta}', '$\\dfrac{' + k + '}{\\sec^{2}\\theta} + \\dfrac{' + k + '}{' + CSC + '^{2}\\theta} = ' + k + '\\cos^{2}\\theta + ' + k + '\\sin^{2}\\theta = ' + k + '$']; },
    function (k) { return [k + '\\cos^{2}\\theta(1 + \\tan^{2}\\theta)', '$' + k + '\\cos^{2}\\theta \\sec^{2}\\theta = ' + k + ' \\times 1$']; },
    function (k) { return [k + CSC + '^{2}\\theta - ' + k + '\\cot^{2}\\theta', '$' + k + '(' + CSC + '^{2}\\theta - \\cot^{2}\\theta) = ' + k + ' \\times 1$']; },
    function (k) { return [k + '(\\sin\\theta + \\cos\\theta)^{2} - ' + (2 * k) + '\\sin\\theta\\cos\\theta', '$' + k + '(\\sin^{2}\\theta + \\cos^{2}\\theta + 2\\sin\\theta\\cos\\theta) - ' + (2 * k) + '\\sin\\theta\\cos\\theta = ' + k + '(\\sin^{2}\\theta + \\cos^{2}\\theta) = ' + k + '$']; }
  ];
  /* plot ranges with the same scale on both axes */
  function box(c, xmin, xmax, ymin, ymax, hpx) {
    var W = (c && c.clientWidth) || 520, r = (W - 48) / (hpx - 48), nx = xmax - xmin, ny = ymax - ymin;
    if (nx / ny > r) ny = nx / r; else nx = ny * r;
    return { x: [xmin, xmin + nx], y: [ymin, ymin + ny] };
  }
  var SQ = '<span class="oc-small">Take $\\sqrt{3} = 1.732$ and give the answer to 2 decimal places.</span>';

  window.TM10 = {
    id: 'u6', name: 'Unit 6 · Trigonometry',
    lead: 'Unit 6 builds on the right-angled triangle you met in Class 9. You recall the six <b>trigonometric ratios</b>, their values at 0°, 30°, 45°, 60° and 90° and the <b>complementary-angle</b> results, then learn the three identities that grow out of Pythagoras theorem, starting with $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$, and use them to prove other identities. The second half, <b>heights and distances</b>, uses $\\tan\\theta$ to find the height of a tower or the width of a river from an angle of elevation or depression. In the SSLC paper the unit comes as one-mark questions on values, identities and simple angles in Part I, a short identity or a one-triangle height problem in Part II, and longer identity proofs and two-triangle height problems in Part III. Write answers in exact surd form first, then as a decimal with $\\sqrt{3} \\approx 1.732$, as the textbook does.',
    path: [
      ['Recall the ratios', 'Draw a right triangle, mark θ, and write the six ratios and the table of values from memory. Learn the complementary results such as $\\sin(90^{\\circ} - \\theta) = \\cos\\theta$ and practise them in the first lab.'],
      ['Learn the three identities', 'Derive all three from Pythagoras, then learn the turned-round forms such as $\\sec^{2}\\theta - \\tan^{2}\\theta = 1$. Use them to find other ratios from one and to eliminate θ.'],
      ['Prove identities', 'Learn the four moves: start from the harder side, change to sine and cosine, multiply by the conjugate, factorise with $a^{2} - b^{2}$. Rebuild a full proof in the order lab, then write the worked proofs yourself.'],
      ['One triangle: elevation and depression', 'Learn what the two angles are and why they are equal. Solve one-triangle problems with tan, adding the eye height when the observer is not on the ground.'],
      ['Two triangles', 'Practise the walking-towards-a-tower, flagstaff-on-a-building, two-boats and building-and-tower problems in the two-triangle lab until the set-up is automatic.'],
      ['Practise and revise', 'Do the practice questions, flip the memory cards, and read how the unit is asked in the Exam weight tab.']
    ],
    cold: [
      ['$\\sin^{2}\\theta + \\cos^{2}\\theta = 1$', 'So $\\sin^{2}\\theta = 1 - \\cos^{2}\\theta$ and $\\cos^{2}\\theta = 1 - \\sin^{2}\\theta$.'],
      ['$1 + \\tan^{2}\\theta = \\sec^{2}\\theta$, $1 + \\cot^{2}\\theta = ' + CSC + '^{2}\\theta$', 'So $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$, and the same for cosec and cot.'],
      ['$\\sin: 0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1$', 'Sine at 0°, 30°, 45°, 60°, 90°. Cosine has the same values in reverse order.'],
      ['$\\tan: 0, \\frac{1}{\\sqrt{3}}, 1, \\sqrt{3}$, not defined', 'Tangent at 0°, 30°, 45°, 60° and 90°.'],
      ['$\\sin(90^{\\circ} - \\theta) = \\cos\\theta$', 'Also $\\tan(90^{\\circ} - \\theta) = \\cot\\theta$ and $\\sec(90^{\\circ} - \\theta) = ' + CSC + '\\theta$: a ratio of an angle is the co-ratio of its complement.'],
      ['$\\tan\\theta = \\frac{\\text{height}}{\\text{distance}}$', 'The key to heights and distances. The angle of depression from the top equals the angle of elevation from the bottom (alternate angles).']
    ],
    topics: [
      {
        id: 'recall', icon: '📐', name: 'Ratios, standard values and complementary angles', sec: '6.1',
        idea: '<p>Take a triangle ABC with $\\angle B = 90^{\\circ}$ and $\\angle A = \\theta$. Relative to θ, <b>BC is the opposite side</b>, <b>AB is the adjacent side</b> and <b>AC is the hypotenuse</b>. The six ratios are $\\sin\\theta = \\frac{BC}{AC}$, $\\cos\\theta = \\frac{AB}{AC}$, $\\tan\\theta = \\frac{BC}{AB}$ and their reciprocals $' + CSC + '\\theta = \\frac{AC}{BC}$, $\\sec\\theta = \\frac{AC}{AB}$, $\\cot\\theta = \\frac{AB}{BC}$. Also $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ and $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$. The ratios depend only on the angle, not on the size of the triangle.</p>' +
          '<p>You must know the values at 0°, 30°, 45°, 60° and 90° without thinking (the table is on the Formula sheet tab). $\\tan 90^{\\circ}$, $\\sec 90^{\\circ}$, $\\cot 0^{\\circ}$ and $' + CSC + ' 0^{\\circ}$ are <b>not defined</b>, because each would need a division by zero.</p>' +
          '<p><b>Complementary angles.</b> The two acute angles of a right triangle add up to 90°, so if one is θ the other is $90^{\\circ} - \\theta$. The side opposite θ is the side adjacent to $90^{\\circ} - \\theta$, so $\\sin(90^{\\circ} - \\theta) = \\cos\\theta$, $\\cos(90^{\\circ} - \\theta) = \\sin\\theta$, $\\tan(90^{\\circ} - \\theta) = \\cot\\theta$, $\\cot(90^{\\circ} - \\theta) = \\tan\\theta$, $\\sec(90^{\\circ} - \\theta) = ' + CSC + '\\theta$ and $' + CSC + '(90^{\\circ} - \\theta) = \\sec\\theta$. This lets you simplify $\\frac{\\sin 38^{\\circ}}{\\cos 52^{\\circ}}$ to 1 without any table, because $38^{\\circ} + 52^{\\circ} = 90^{\\circ}$.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="14"><polygon points="60,240 380,240 380,60" fill="#E8DFC8" fill-opacity="0.35" stroke="#0E3A8A" stroke-width="2"/><polyline points="362,240 362,222 380,222" fill="none" stroke="#0E3A8A" stroke-width="1.6"/><path d="M 110 240 A 50 50 0 0 0 103.6 215.5" fill="none" stroke="#FF6B0A" stroke-width="2.2"/><text x="118" y="233" fill="#FF6B0A" font-weight="700">θ</text><path d="M 380 100 A 40 40 0 0 1 345.1 79.6" fill="none" stroke="#FF6B0A" stroke-width="2.2"/><text x="316" y="120" fill="#FF6B0A" font-weight="700">90° − θ</text><g font-weight="700" fill="#0E3A8A"><text x="42" y="258">A</text><text x="386" y="258">B</text><text x="386" y="56">C</text></g><text x="220" y="262" text-anchor="middle" fill="#0E3A8A">AB: adjacent to θ</text><text x="392" y="146" fill="#0E3A8A">BC: opposite θ,</text><text x="392" y="164" fill="#0E3A8A">adjacent to</text><text x="392" y="182" fill="#0E3A8A">90° − θ</text><text x="168" y="166" fill="#FF6B0A" font-weight="700" transform="rotate(-29.4 168 166)">AC: hypotenuse</text><text x="20" y="26" fill="#5A6278" font-size="13">sin θ = BC/AC = cos(90° − θ)</text><text x="20" y="46" fill="#5A6278" font-size="13">tan θ = BC/AB = cot(90° − θ)</text></svg>',
        cap: 'Right triangle ABC with $\\angle B = 90^{\\circ}$. The angle at A is θ, so the angle at C is $90^{\\circ} - \\theta$. BC is opposite θ but adjacent to $90^{\\circ} - \\theta$, which is why each ratio of θ equals the co-ratio of its complement.',
        f: [
          ['$\\sin\\theta = \\frac{BC}{AC}$, $\\cos\\theta = \\frac{AB}{AC}$, $\\tan\\theta = \\frac{BC}{AB}$', 'opposite over hypotenuse, adjacent over hypotenuse, opposite over adjacent'],
          ['$' + CSC + '\\theta = \\frac{1}{\\sin\\theta}$, $\\sec\\theta = \\frac{1}{\\cos\\theta}$, $\\cot\\theta = \\frac{1}{\\tan\\theta}$', 'the reciprocal ratios'],
          ['$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$', 'the quotient relations'],
          ['$\\sin(90^{\\circ} - \\theta) = \\cos\\theta$, $\\cos(90^{\\circ} - \\theta) = \\sin\\theta$', 'complementary angles'],
          ['$\\tan(90^{\\circ} - \\theta) = \\cot\\theta$, $\\sec(90^{\\circ} - \\theta) = ' + CSC + '\\theta$', 'and $\\cot(90^{\\circ} - \\theta) = \\tan\\theta$, $' + CSC + '(90^{\\circ} - \\theta) = \\sec\\theta$'],
          ['$\\sin 30^{\\circ} = \\frac{1}{2}$, $\\sin 45^{\\circ} = \\frac{1}{\\sqrt{2}}$, $\\sin 60^{\\circ} = \\frac{\\sqrt{3}}{2}$', 'and $\\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}}$, $\\tan 45^{\\circ} = 1$, $\\tan 60^{\\circ} = \\sqrt{3}$']
        ],
        ex: [
          ['Evaluate $\\dfrac{\\sin 38^{\\circ}}{\\cos 52^{\\circ}} + \\dfrac{\\cot 27^{\\circ}}{\\tan 63^{\\circ}} - 2\\sin^{2} 45^{\\circ}$.', '<p>Since $38^{\\circ} + 52^{\\circ} = 90^{\\circ}$, $\\cos 52^{\\circ} = \\cos(90^{\\circ} - 38^{\\circ}) = \\sin 38^{\\circ}$, so $\\dfrac{\\sin 38^{\\circ}}{\\cos 52^{\\circ}} = 1$.</p><p>Since $27^{\\circ} + 63^{\\circ} = 90^{\\circ}$, $\\tan 63^{\\circ} = \\tan(90^{\\circ} - 27^{\\circ}) = \\cot 27^{\\circ}$, so $\\dfrac{\\cot 27^{\\circ}}{\\tan 63^{\\circ}} = 1$.</p><p>$2\\sin^{2} 45^{\\circ} = 2 \\times \\left(\\frac{1}{\\sqrt{2}}\\right)^{2} = 2 \\times \\frac{1}{2} = 1$.</p><p>Value $= 1 + 1 - 1 = 1$.</p>'],
          ['Evaluate $\\dfrac{4\\cos^{2} 60^{\\circ} + 3\\sec^{2} 30^{\\circ} - 2\\tan^{2} 45^{\\circ}}{\\sin^{2} 30^{\\circ} + \\cos^{2} 30^{\\circ}}$.', '<p>Values: $\\cos^{2} 60^{\\circ} = \\left(\\frac{1}{2}\\right)^{2} = \\frac{1}{4}$, $\\sec^{2} 30^{\\circ} = \\left(\\frac{2}{\\sqrt{3}}\\right)^{2} = \\frac{4}{3}$, $\\tan^{2} 45^{\\circ} = 1$.</p><p>Numerator $= 4 \\times \\frac{1}{4} + 3 \\times \\frac{4}{3} - 2 \\times 1 = 1 + 4 - 2 = 3$.</p><p>Denominator $= \\frac{1}{4} + \\frac{3}{4} = 1$.</p><p>Value $= \\frac{3}{1} = 3$.</p>'],
          ['If $\\sin 3\\theta = \\cos(\\theta - 6^{\\circ})$, where $3\\theta$ and $\\theta - 6^{\\circ}$ are acute angles, find θ.', '<p>$\\cos(\\theta - 6^{\\circ}) = \\sin(90^{\\circ} - (\\theta - 6^{\\circ})) = \\sin(96^{\\circ} - \\theta)$.</p><p>So $\\sin 3\\theta = \\sin(96^{\\circ} - \\theta)$. Both angles are acute, so $3\\theta = 96^{\\circ} - \\theta$, giving $4\\theta = 96^{\\circ}$ and $\\theta = 24^{\\circ}$.</p><p><b>Check:</b> $3\\theta = 72^{\\circ}$ and $\\theta - 6^{\\circ} = 18^{\\circ}$ add up to $90^{\\circ}$ ✓</p>']
        ],
        rules: [['Use a complementary result only when the two angles add up to 90°.', '$\\sin 40^{\\circ}$ is not $\\cos 40^{\\circ}$; it is $\\cos 50^{\\circ}$. Add the two angles before you swap.'], ['Square the value, not the angle.', '$\\sin^{2} 30^{\\circ} = \\left(\\frac{1}{2}\\right)^{2} = \\frac{1}{4}$, not $\\frac{1}{2}$ and not $\\sin 900^{\\circ}$.']],
        hooks: [['“Co means complement”', 'cosine is the sine of the complement, cotangent the tangent of the complement, cosecant the secant of the complement: sin ↔ cos, tan ↔ cot, sec ↔ cosec.'], ['“Root 0, 1, 2, 3, 4, all over 2”', 'Sine at 0°, 30°, 45°, 60°, 90° is $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$.']],
        mist: ['Writing $\\sin(90^{\\circ} - \\theta) = \\sin\\theta$ or $\\tan(90^{\\circ} - \\theta) = \\tan\\theta$: the ratio changes to its co-ratio.', 'Swapping $\\sin 30^{\\circ}$ and $\\sin 60^{\\circ}$, or $\\tan 30^{\\circ}$ and $\\tan 60^{\\circ}$.', 'Writing $\\tan 90^{\\circ} = 0$ or 1: it is not defined.'],
        board: 'Part I asks for a value, a complementary-angle ratio such as $\\frac{\\sin 27^{\\circ}}{\\cos 63^{\\circ}}$, or which ratio is not defined. Part II may ask you to evaluate an expression with standard or complementary angles, or to find θ from an equation like $\\sin 3\\theta = \\cos(\\theta - 6^{\\circ})$. Every heights-and-distances answer uses these values, so they must be automatic.',
        ask: ['1 mark', '2 marks'],
        lab: 'ratiolab'
      },
      {
        id: 'ident', icon: '⚖️', name: 'The three identities and using them', sec: '6.2',
        idea: '<p>An <b>identity</b> is an equation in the ratios of an angle that is true for every value of the angle for which both sides are defined. In $\\triangle ABC$ with $\\angle B = 90^{\\circ}$ and $\\angle A = \\theta$, Pythagoras gives $AB^{2} + BC^{2} = AC^{2}$.</p><ul><li>Divide by $AC^{2}$: $\\cos^{2}\\theta + \\sin^{2}\\theta = 1$.</li><li>Divide by $AB^{2}$: $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$.</li><li>Divide by $BC^{2}$: $\\cot^{2}\\theta + 1 = ' + CSC + '^{2}\\theta$.</li></ul>' +
          '<p>Each can be turned round: $\\sin^{2}\\theta = 1 - \\cos^{2}\\theta$, $\\tan^{2}\\theta = \\sec^{2}\\theta - 1$, $\\sec^{2}\\theta - \\tan^{2}\\theta = 1$, $' + CSC + '^{2}\\theta - \\cot^{2}\\theta = 1$. The last two factorise: $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$, so if $\\sec\\theta + \\tan\\theta = p$ then $\\sec\\theta - \\tan\\theta = \\frac{1}{p}$.</p>' +
          '<p><b>Other ratios from one.</b> Given $\\cos\\theta$, find $\\sin\\theta = \\sqrt{1 - \\cos^{2}\\theta}$ (positive, since θ is acute), then the rest. Drawing a triangle with sides $k$ times the given numbers works just as well.</p>' +
          '<p><b>Eliminating θ.</b> When x and y are given in terms of θ, make each ratio the subject and put them into the identity that links them. If $x = a\\sec\\theta$ and $y = b\\tan\\theta$, then $\\sec\\theta = \\frac{x}{a}$, $\\tan\\theta = \\frac{y}{b}$, and $\\sec^{2}\\theta - \\tan^{2}\\theta = 1$ gives $\\frac{x^{2}}{a^{2}} - \\frac{y^{2}}{b^{2}} = 1$, with no θ left.</p>',
        f: [
          ['$\\sin^{2}\\theta + \\cos^{2}\\theta = 1$', '$\\sin^{2}\\theta = 1 - \\cos^{2}\\theta = (1 - \\cos\\theta)(1 + \\cos\\theta)$'],
          ['$1 + \\tan^{2}\\theta = \\sec^{2}\\theta$', '$\\sec^{2}\\theta - \\tan^{2}\\theta = 1$, $\\tan^{2}\\theta = \\sec^{2}\\theta - 1$'],
          ['$1 + \\cot^{2}\\theta = ' + CSC + '^{2}\\theta$', '$' + CSC + '^{2}\\theta - \\cot^{2}\\theta = 1$, $\\cot^{2}\\theta = ' + CSC + '^{2}\\theta - 1$'],
          ['If $\\sec\\theta + \\tan\\theta = p$', 'then $\\sec\\theta - \\tan\\theta = \\frac{1}{p}$, $\\sec\\theta = \\frac{p^{2} + 1}{2p}$, $\\tan\\theta = \\frac{p^{2} - 1}{2p}$'],
          ['If $' + CSC + '\\theta + \\cot\\theta = p$', 'then $' + CSC + '\\theta - \\cot\\theta = \\frac{1}{p}$'],
          ['$x = a\\sec\\theta$, $y = b\\tan\\theta$', 'eliminate θ: $\\frac{x^{2}}{a^{2}} - \\frac{y^{2}}{b^{2}} = 1$']
        ],
        ex: [
          ['If $\\cos\\theta = \\frac{20}{29}$ and θ is acute, find the other five trigonometric ratios.', '<p>$\\sin^{2}\\theta = 1 - \\cos^{2}\\theta = 1 - \\frac{400}{841} = \\frac{441}{841}$, so $\\sin\\theta = \\frac{21}{29}$ (positive, as θ is acute).</p><p>$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{21/29}{20/29} = \\frac{21}{20}$.</p><p>$' + CSC + '\\theta = \\frac{29}{21}$, $\\sec\\theta = \\frac{29}{20}$, $\\cot\\theta = \\frac{20}{21}$.</p>'],
          ['If $\\sec\\theta + \\tan\\theta = 4$, find $\\sec\\theta - \\tan\\theta$, and hence $\\sec\\theta$, $\\tan\\theta$ and $\\sin\\theta$.', '<p>$(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = \\sec^{2}\\theta - \\tan^{2}\\theta = 1$, so $\\sec\\theta - \\tan\\theta = \\frac{1}{4}$.</p><p>Adding the two equations: $2\\sec\\theta = 4 + \\frac{1}{4} = \\frac{17}{4}$, so $\\sec\\theta = \\frac{17}{8}$.</p><p>Subtracting: $2\\tan\\theta = 4 - \\frac{1}{4} = \\frac{15}{4}$, so $\\tan\\theta = \\frac{15}{8}$.</p><p>$\\sin\\theta = \\frac{\\tan\\theta}{\\sec\\theta} = \\frac{15/8}{17/8} = \\frac{15}{17}$.</p><p><b>Check:</b> $\\sec^{2}\\theta - \\tan^{2}\\theta = \\frac{289 - 225}{64} = 1$ ✓</p>'],
          ['Eliminate θ from $x = 3' + CSC + '\\theta$ and $y = 4\\cot\\theta$.', '<p>$' + CSC + '\\theta = \\frac{x}{3}$ and $\\cot\\theta = \\frac{y}{4}$.</p><p>Use $' + CSC + '^{2}\\theta - \\cot^{2}\\theta = 1$: $\\frac{x^{2}}{9} - \\frac{y^{2}}{16} = 1$.</p><p>Multiplying by 144: $16x^{2} - 9y^{2} = 144$.</p>']
        ],
        rules: [['Pick the form of the identity the question shows.', 'Replace $1 - \\sin^{2}\\theta$ by $\\cos^{2}\\theta$ and $\\sec^{2}\\theta - 1$ by $\\tan^{2}\\theta$. The identities need the squares: $\\sin\\theta + \\cos\\theta$ is not 1.'], ['Take the positive square root for an acute angle.', 'For $0^{\\circ} \\lt \\theta \\lt 90^{\\circ}$ every ratio is positive, so $\\sin\\theta = \\sqrt{1 - \\cos^{2}\\theta}$, never the negative root.']],
        hooks: [['“Divide Pythagoras three ways”', 'By the hypotenuse squared: sin and cos. By the base squared: tan and sec. By the perpendicular squared: cot and cosec.'], ['“sec and tan travel together, cosec and cot travel together”', 'Each pair has its own identity, and in each pair the sum times the difference is 1.']],
        mist: ['Writing $1 + \\tan^{2}\\theta = \\sec\\theta$, without the square.', 'Pairing sec with cot or cosec with tan in an identity.', 'When eliminating θ, leaving a ratio of θ in the final answer, or squaring one side only.'],
        board: 'Part I asks the value of expressions like $9\\sec^{2}\\theta - 9\\tan^{2}\\theta$ or $(1 + \\cot^{2}\\theta)\\sin^{2}\\theta$, or $\\sec\\theta - \\tan\\theta$ when $\\sec\\theta + \\tan\\theta$ is given. Part II asks you to find the other ratios from one, or to eliminate θ. A longer “if … prove that …” question can come in Part III.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'idlab'
      },
      {
        id: 'prove', icon: '🧩', name: 'Proving identities', sec: '6.2',
        idea: '<p>To prove an identity, change one side, step by step, until it becomes the other side. Start with the <b>more complicated side</b> (the one with fractions, square roots or more terms), work on that side only, and finish with “= RHS”.</p><p>Four moves do almost every proof in this unit:</p>' +
          '<ul><li><b>Change to sine and cosine.</b> Write $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\sec\\theta = \\frac{1}{\\cos\\theta}$ and so on, then simplify.</li><li><b>Combine fractions.</b> Take the LCM of the denominators; the numerator usually collapses with $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$.</li><li><b>Multiply by the conjugate.</b> $(1 - \\sin\\theta)(1 + \\sin\\theta) = \\cos^{2}\\theta$ and $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$. This removes square roots and tidies denominators.</li><li><b>Factorise.</b> Use $a^{2} - b^{2} = (a - b)(a + b)$, $a^{3} \\pm b^{3} = (a \\pm b)(a^{2} \\mp ab + b^{2})$, and the trick of writing 1 as $\\sec^{2}\\theta - \\tan^{2}\\theta$ (or $' + CSC + '^{2}\\theta - \\cot^{2}\\theta$) so a common factor appears.</li></ul>' +
          '<p>Never move terms across the = sign or cross-multiply: that assumes what you are trying to prove. If both sides are complicated, you may simplify each side separately to the same expression, but say clearly that you are doing so.</p>',
        f: [
          ['$(1 - \\sin\\theta)(1 + \\sin\\theta) = \\cos^{2}\\theta$', 'conjugate pair for sine'],
          ['$(1 - \\cos\\theta)(1 + \\cos\\theta) = \\sin^{2}\\theta$', 'conjugate pair for cosine'],
          ['$(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$', 'so $\\frac{1}{\\sec\\theta - \\tan\\theta} = \\sec\\theta + \\tan\\theta$'],
          ['$(' + CSC + '\\theta - \\cot\\theta)(' + CSC + '\\theta + \\cot\\theta) = 1$', 'so $\\frac{1}{' + CSC + '\\theta + \\cot\\theta} = ' + CSC + '\\theta - \\cot\\theta$'],
          ['$\\sin^{3}\\theta + \\cos^{3}\\theta = (\\sin\\theta + \\cos\\theta)(1 - \\sin\\theta\\cos\\theta)$', 'from $a^{3} + b^{3}$ and $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$'],
          ['$\\sec\\theta + \\tan\\theta = \\frac{1 + \\sin\\theta}{\\cos\\theta}$', 'useful end point of many proofs']
        ],
        ex: [
          ['Prove that $\\sqrt{\\dfrac{1 - \\cos\\theta}{1 + \\cos\\theta}} = ' + CSC + '\\theta - \\cot\\theta$.', '<p>Multiply the numerator and denominator inside the root by $(1 - \\cos\\theta)$:</p><p>LHS $= \\sqrt{\\dfrac{(1 - \\cos\\theta)^{2}}{(1 + \\cos\\theta)(1 - \\cos\\theta)}} = \\sqrt{\\dfrac{(1 - \\cos\\theta)^{2}}{1 - \\cos^{2}\\theta}} = \\sqrt{\\dfrac{(1 - \\cos\\theta)^{2}}{\\sin^{2}\\theta}}$</p><p>$= \\dfrac{1 - \\cos\\theta}{\\sin\\theta}$ (both are positive for an acute angle)</p><p>$= \\dfrac{1}{\\sin\\theta} - \\dfrac{\\cos\\theta}{\\sin\\theta} = ' + CSC + '\\theta - \\cot\\theta = $ RHS. Hence proved.</p>'],
          ['Prove that $\\dfrac{\\sin\\theta}{1 + \\cos\\theta} + \\dfrac{1 + \\cos\\theta}{\\sin\\theta} = 2' + CSC + '\\theta$.', '<p>LHS $= \\dfrac{\\sin^{2}\\theta + (1 + \\cos\\theta)^{2}}{\\sin\\theta(1 + \\cos\\theta)} = \\dfrac{\\sin^{2}\\theta + 1 + 2\\cos\\theta + \\cos^{2}\\theta}{\\sin\\theta(1 + \\cos\\theta)}$</p><p>$= \\dfrac{1 + 1 + 2\\cos\\theta}{\\sin\\theta(1 + \\cos\\theta)}$ (using $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$)</p><p>$= \\dfrac{2(1 + \\cos\\theta)}{\\sin\\theta(1 + \\cos\\theta)} = \\dfrac{2}{\\sin\\theta} = 2' + CSC + '\\theta = $ RHS. Hence proved.</p>'],
          ['Prove that $(\\sin\\theta + ' + CSC + '\\theta)^{2} + (\\cos\\theta + \\sec\\theta)^{2} = 7 + \\tan^{2}\\theta + \\cot^{2}\\theta$.', '<p>LHS $= \\sin^{2}\\theta + 2\\sin\\theta' + CSC + '\\theta + ' + CSC + '^{2}\\theta + \\cos^{2}\\theta + 2\\cos\\theta\\sec\\theta + \\sec^{2}\\theta$</p><p>$= (\\sin^{2}\\theta + \\cos^{2}\\theta) + 2 + 2 + ' + CSC + '^{2}\\theta + \\sec^{2}\\theta$ (since $\\sin\\theta' + CSC + '\\theta = 1$ and $\\cos\\theta\\sec\\theta = 1$)</p><p>$= 1 + 4 + (1 + \\cot^{2}\\theta) + (1 + \\tan^{2}\\theta)$</p><p>$= 7 + \\tan^{2}\\theta + \\cot^{2}\\theta = $ RHS. Hence proved.</p>']
        ],
        rules: [['Work on one side only, and end with “= RHS”.', 'Cross-multiplying or moving terms across the = sign assumes the result. The only exception: you may reduce LHS and RHS separately to the same expression, if you say so.'], ['Stuck? Change everything to sine and cosine.', 'When the expression has $\\sec\\theta$, $\\tan\\theta$ and a lone 1, writing $1 = \\sec^{2}\\theta - \\tan^{2}\\theta$ is often quicker.']],
        hooks: [['“Fractions: add them. Root: conjugate. Squares: identity.”', 'Look at the shape of the harder side and pick the move that fits.'], ['“sin times cosec is 1”', 'When a bracket like $(\\sin\\theta + ' + CSC + '\\theta)^{2}$ is squared, the middle term is $2\\sin\\theta' + CSC + '\\theta = 2$.']],
        mist: ['Cancelling across a plus sign: $\\frac{1 + \\cos\\theta}{\\cos\\theta}$ is not $1 + 1$ and not 1.', 'Starting from both sides and meeting in the middle without saying so, or cross-multiplying.', 'Squaring a bracket without its middle term: $(\\cos\\theta + \\sec\\theta)^{2} \\neq \\cos^{2}\\theta + \\sec^{2}\\theta$.'],
        board: 'Proofs come in Part II (a two- or three-line identity) and Part III (longer ones with fractions, square roots, cubes or the $1 = \\sec^{2}\\theta - \\tan^{2}\\theta$ trick). Each correct step earns marks, so write one change per line and name the identity you use.',
        ask: ['2 marks', '5 marks'],
        lab: 'prooforder'
      },
      {
        id: 'elev', icon: '🗼', name: 'Heights and distances: angle of elevation', sec: '6.3 and 6.3.1',
        idea: '<p>The <b>line of sight</b> is the line from the observer’s eye to the point being viewed. Through the eye we draw the <b>horizontal level</b>. When the point is above the horizontal level, the angle between the line of sight and the horizontal is the <b>angle of elevation</b>. Surveyors measure it with a theodolite; a clinometer does the same job at school.</p>' +
          '<p>Every one-triangle problem has the same shape: the vertical height is the side opposite the angle, the horizontal distance is the adjacent side, and the line of sight is the hypotenuse. Since height and distance are what we know or want, the ratio is almost always tan: $\\tan\\theta = \\frac{\\text{height}}{\\text{distance}}$. Use sin or cos only when a slanting length (a ladder, a kite string, a wire) is given or asked.</p>' +
          '<p><b>Method.</b> Draw the figure, mark the right angle and the given angle, name the unknown, write the ratio, solve. Give the exact answer (such as $40\\sqrt{3}$ m), then the decimal with $\\sqrt{3} \\approx 1.732$; rationalise first if $\\sqrt{3}$ is in the denominator. If the observer’s eye is above the ground, the triangle starts at eye level, so add the eye height at the end.</p>' +
          '<p>For angles other than 30°, 45° and 60° the question gives a table value, such as $\\tan 38^{\\circ} = 0.7813$. Use exactly the value given, and write it in your answer.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="14"><line x1="20" y1="260" x2="500" y2="260" stroke="#0E3A8A" stroke-width="1.8"/><line x1="60" y1="260" x2="60" y2="230" stroke="#0E3A8A" stroke-width="3"/><circle cx="60" cy="223" r="6" fill="#0E3A8A"/><line x1="330" y1="260" x2="330" y2="70" stroke="#0E3A8A" stroke-width="8"/><line x1="60" y1="225" x2="330" y2="225" stroke="#5A6278" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="60" y1="225" x2="330" y2="70" stroke="#FF6B0A" stroke-width="2.4"/><path d="M 110 225 A 50 50 0 0 0 103.4 200.1" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="116" y="218" fill="#FF6B0A" font-weight="700">θ</text><polyline points="314,225 314,211 326,211" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><text x="150" y="160" fill="#FF6B0A" font-size="13" transform="rotate(-29.9 150 160)">line of sight</text><text x="140" y="246" fill="#5A6278" font-size="12">horizontal level</text><g font-weight="700" fill="#0E3A8A"><text x="40" y="221">E</text><text x="340" y="74">A</text><text x="340" y="230">C</text><text x="340" y="276">B</text><text x="344" y="152">h</text><text x="44" y="250" font-size="12">e</text><text x="210" y="218">d</text></g><text x="372" y="140" fill="#5A6278" font-size="13">A: top</text><text x="372" y="160" fill="#5A6278" font-size="13">B: foot</text><text x="372" y="180" fill="#5A6278" font-size="13">E: eye</text><text x="20" y="26" fill="#5A6278" font-size="13">In △AEC: tan θ = AC / EC = h / d</text><text x="20" y="48" fill="#0E3A8A" font-size="13" font-weight="700">Height AB = e + d tan θ</text></svg>',
        cap: 'The observer’s eye E is e above the ground and d from the tower. The horizontal level through E meets the tower at C, so the right angle is at C, not at the foot B. The angle of elevation θ gives $AC = d\\tan\\theta$, and the whole height is $AB = e + d\\tan\\theta$.',
        f: [
          ['$\\tan\\theta = \\frac{\\text{height}}{\\text{horizontal distance}}$', 'the ratio used in most problems'],
          ['height $= d\\tan\\theta$; distance $= \\frac{h}{\\tan\\theta} = h\\cot\\theta$', 'the two ways round'],
          ['$\\sin\\theta = \\frac{\\text{height}}{\\text{slant length}}$', 'when a ladder, kite string or wire (the hypotenuse) is given or asked'],
          ['Height of object $= e + d\\tan\\theta$', 'when the observer’s eye is e above the ground'],
          ['$\\sqrt{3} \\approx 1.732$, $\\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3} \\approx 0.577$', 'rationalise before you substitute']
        ],
        ex: [
          ['A vertical tower stands on level ground. From a point 40 m from its foot, the angle of elevation of the top of the tower is 60°. Find the height of the tower.', '<p>Let AB = h m be the tower and P the point, so PB = 40 m and $\\angle APB = 60^{\\circ}$, with the right angle at B.</p><p>In right $\\triangle ABP$, $\\tan 60^{\\circ} = \\frac{AB}{PB}$, so $\\sqrt{3} = \\frac{h}{40}$.</p><p>$h = 40\\sqrt{3} = 40 \\times 1.732 = 69.28$ m.</p><p>The tower is about <b>69.28 m</b> high.</p>'],
          ['A girl whose eyes are 1.4 m above the ground stands 30 m from a tree. The angle of elevation of the top of the tree from her eyes is 30°. Find the height of the tree.', '<p>Let E be her eye, A the top of the tree and C the point on the tree at eye level, so EC = 30 m and $\\angle AEC = 30^{\\circ}$.</p><p>In right $\\triangle AEC$, $\\tan 30^{\\circ} = \\frac{AC}{EC}$, so $\\frac{1}{\\sqrt{3}} = \\frac{AC}{30}$ and $AC = \\frac{30}{\\sqrt{3}} = \\frac{30\\sqrt{3}}{3} = 10\\sqrt{3}$ m.</p><p>$AC = 10 \\times 1.732 = 17.32$ m.</p><p>Height of the tree $= 17.32 + 1.4 = 18.72$ m.</p>'],
          ['A pole 20 m tall stands on level ground. Find the length of its shadow when the angle of elevation of the sun is 38°. (Use $\\tan 38^{\\circ} = 0.7813$.)', '<p>Let AB = 20 m be the pole and BC = s m its shadow. The sun’s rays make $\\angle ACB = 38^{\\circ}$ with the ground.</p><p>$\\tan 38^{\\circ} = \\frac{AB}{BC}$, so $0.7813 = \\frac{20}{s}$.</p><p>$s = \\frac{20}{0.7813} = 25.60$ m (to 2 decimal places).</p>']
        ],
        rules: [['Height and ground distance: use tan.', 'A ladder, kite string or wire is the hypotenuse: use sin (with the height) or cos (with the ground distance).'], ['Measure the angle at the observer’s eye.', 'If the eye is above the ground, the right triangle sits at eye level; add the eye height at the end.']],
        hooks: [['“TOA: Tan is Opposite over Adjacent”', 'Opposite is the height, adjacent is the distance along the ground.'], ['“Closer means steeper”', 'For a fixed tower, the angle of elevation grows as you walk towards it.']],
        mist: ['Using sin when the slant length is neither given nor asked.', 'Forgetting to add the observer’s eye height.', 'Writing $\\frac{30}{\\sqrt{3}} = 30 \\times 1.732$; rationalise first: $\\frac{30}{\\sqrt{3}} = 10\\sqrt{3}$.'],
        board: 'Part I asks for the angle of elevation when the height and distance are given (for example a tower $10\\sqrt{3}$ m high seen from 30 m away), or the height reached by a ladder. Part II gives a one-triangle problem: a height, a shadow or a distance from one angle. A neat labelled figure is part of the answer.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'hdcalc'
      },
      {
        id: 'two', icon: '📏', name: 'Two-triangle problems', sec: '6.3.1 and 6.3.2',
        idea: '<p>Most Part III height problems use <b>two right triangles that share a side</b>, usually the height of the tower. The common set-ups are:</p><ul><li><b>Walking towards a tower.</b> The angle of elevation is α from one point and β from a nearer point, d apart in line with the foot ($\\alpha \\lt \\beta$).</li><li><b>Something on top of a building.</b> A flagstaff, statue or mobile tower on a building, seen from one point: the angles of elevation of its bottom and its top.</li><li><b>Objects on both sides.</b> Two poles on either side of a road, or two boats on opposite sides of a lighthouse: the distances add up.</li></ul>' +
          '<p><b>Method.</b> Name the shared height h and the unknown distance x (often from the nearer point to the foot). Write one tan equation from each triangle. From the simpler one, write h in terms of x; put it into the other and solve. Keep surds to the end, rationalise, then substitute $\\sqrt{3} \\approx 1.732$ once.</p>' +
          '<p>A quick check for the walking problem: from the 30° point to the 60° point, the distance walked is twice the distance still left, so $x = \\frac{d}{2}$ and $h = \\frac{\\sqrt{3}}{2}d$.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="14"><line x1="150" y1="250" x2="480" y2="250" stroke="#0E3A8A" stroke-width="1.8"/><line x1="420" y1="250" x2="420" y2="111.4" stroke="#0E3A8A" stroke-width="6"/><line x1="180" y1="250" x2="420" y2="111.4" stroke="#FF6B0A" stroke-width="2"/><line x1="340" y1="250" x2="420" y2="111.4" stroke="#FF6B0A" stroke-width="2.2"/><polyline points="406,250 406,236 417,236" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><path d="M 220 250 A 40 40 0 0 0 214.6 230" fill="none" stroke="#FF6B0A" stroke-width="2"/><path d="M 370 250 A 30 30 0 0 0 355 224" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="224" y="244" fill="#FF6B0A" font-weight="700" font-size="13">30°</text><text x="373" y="242" fill="#FF6B0A" font-weight="700" font-size="13">60°</text><g font-weight="700" fill="#0E3A8A"><text x="172" y="270">D</text><text x="334" y="270">C</text><text x="414" y="270">B</text><text x="426" y="110">A</text><text x="244" y="272">50 m</text><text x="374" y="272">x</text><text x="430" y="186">h</text></g><text x="20" y="34" fill="#5A6278" font-size="13">△ABC: tan 60° = h / x</text><text x="20" y="56" fill="#5A6278" font-size="13">△ABD: tan 30° = h / (x + 50)</text><text x="20" y="84" fill="#0E3A8A" font-size="13" font-weight="700">x = 25 m, h = 25√3 m ≈ 43.30 m</text></svg>',
        cap: 'Walking 50 m from D to C towards the tower, the angle of elevation of the top A rises from 30° to 60°. The two triangles ABD and ABC share the height h. The figure is drawn to scale.',
        f: [
          ['$\\tan\\beta = \\frac{h}{x}$, $\\tan\\alpha = \\frac{h}{x + d}$', 'walking d towards the tower; α at the far point, β at the near point'],
          ['$h = \\dfrac{d\\tan\\alpha\\tan\\beta}{\\tan\\beta - \\tan\\alpha}$', 'the general answer of those two equations'],
          ['30° to 60°: $x = \\frac{d}{2}$, $h = \\frac{\\sqrt{3}}{2}d$', 'a quick check'],
          ['Flagstaff on a building b high, angles α (bottom) and β (top)', 'distance $= b\\cot\\alpha$; flagstaff $= b\\cot\\alpha\\tan\\beta - b$'],
          ['Objects on opposite sides of a pole', 'the two horizontal distances add up to the gap between them']
        ],
        ex: [
          ['From a point D on level ground, the angle of elevation of the top of a tower is 30°. On walking 50 m towards the tower to a point C, the angle of elevation becomes 60°. Find the height of the tower and the distance of C from its foot.', '<p>Let AB = h m be the tower, BC = x m, and CD = 50 m (see the figure).</p><p>In right $\\triangle ABC$: $\\tan 60^{\\circ} = \\frac{h}{x}$, so $h = \\sqrt{3}x$. ... (1)</p><p>In right $\\triangle ABD$: $\\tan 30^{\\circ} = \\frac{h}{x + 50}$, so $x + 50 = \\sqrt{3}h$. ... (2)</p><p>Put (1) in (2): $x + 50 = \\sqrt{3} \\times \\sqrt{3}x = 3x$, so $2x = 50$ and $x = 25$ m.</p><p>$h = 25\\sqrt{3} = 25 \\times 1.732 = 43.30$ m.</p><p>The tower is about <b>43.30 m</b> high and C is <b>25 m</b> from its foot.</p>'],
          ['A flagstaff stands on the top of a building 15 m high. From a point P on the ground, the angles of elevation of the bottom and the top of the flagstaff are 45° and 60°. Find the length of the flagstaff.', '<p>Let B be the foot of the building, C the top of the building (the bottom of the flagstaff) and D the top of the flagstaff. BC = 15 m.</p><p>In right $\\triangle PBC$: $\\tan 45^{\\circ} = \\frac{BC}{PB}$, so $1 = \\frac{15}{PB}$ and $PB = 15$ m.</p><p>In right $\\triangle PBD$: $\\tan 60^{\\circ} = \\frac{BD}{PB}$, so $BD = 15\\sqrt{3}$ m.</p><p>Flagstaff $CD = BD - BC = 15\\sqrt{3} - 15 = 15(\\sqrt{3} - 1) = 15 \\times 0.732 = 10.98$ m.</p>'],
          ['Two poles of equal height stand on either side of a road 80 m wide, opposite each other. From a point on the road between them, the angles of elevation of their tops are 60° and 30°. Find the height of the poles and the position of the point.', '<p>Let the height be h m, and let the point be x m from the pole whose top is seen at 60°, so it is (80 − x) m from the other pole.</p><p>First pole: $\\tan 60^{\\circ} = \\frac{h}{x}$, so $h = \\sqrt{3}x$. ... (1)</p><p>Second pole: $\\tan 30^{\\circ} = \\frac{h}{80 - x}$, so $80 - x = \\sqrt{3}h$. ... (2)</p><p>From (1) and (2): $80 - x = 3x$, so $x = 20$ m.</p><p>$h = 20\\sqrt{3} = 20 \\times 1.732 = 34.64$ m.</p><p>Each pole is about <b>34.64 m</b> high; the point is <b>20 m</b> from the first pole and <b>60 m</b> from the second.</p>']
        ],
        rules: [['Name the shared side once and use it in both triangles.', 'If the two points are on opposite sides of the tower, the distances add to the gap instead of differing by it.'], ['Keep surds until the last line.', 'Rounding $\\sqrt{3}$ in the middle makes the answer drift; rationalise first and substitute 1.732 once.']],
        hooks: [['“One height, two tans”', 'Two triangles, one shared height: write tan in each and solve the pair.'], ['“The bigger angle is the nearer point”', 'Check the figure: the steeper line of sight starts closer to the foot.']],
        mist: ['Writing tan of the far angle as $\\frac{h}{d}$ or $\\frac{h}{x}$ instead of $\\frac{h}{x + d}$.', 'Putting the larger angle at the farther point.', 'Subtracting the distances when the objects are on opposite sides.'],
        board: 'A regular Part III question: walking towards a tower, a flagstaff or statue on a building, or two objects on either side. The 5 marks go to the figure, the two equations, solving them, and the final value with units.',
        ask: ['5 marks'],
        lab: 'hd2'
      },
      {
        id: 'depr', icon: '🛳️', name: 'Angle of depression', sec: '6.3.2',
        idea: '<p>When the point viewed is <b>below</b> the horizontal level through the eye (a ship seen from a lighthouse, a car seen from a cliff), the angle between the horizontal and the line of sight is the <b>angle of depression</b>. It is drawn at the observer, measured downwards from the horizontal.</p>' +
          '<p>The horizontal through the eye is parallel to the level ground, and the line of sight cuts both. So the angle of depression at the top and the angle between the ground and the line of sight at the object are <b>alternate angles, and equal</b>: the angle of depression of the ship from the top equals the angle of elevation of the top from the ship. Move the angle down to the ground triangle and solve with tan as before.</p>' +
          '<p>With two objects seen from the same top (two boats, two cars), there are two triangles sharing the height h. The gap between the objects is the difference of their distances from the foot if they are on the same side, and the sum if they are on opposite sides.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="14"><line x1="20" y1="250" x2="500" y2="250" stroke="#0E3A8A" stroke-width="1.8"/><rect x="70" y="54" width="20" height="196" fill="#E8DFC8" fill-opacity="0.5" stroke="#0E3A8A" stroke-width="1.6"/><line x1="90" y1="54" x2="480" y2="54" stroke="#5A6278" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="90" y1="54" x2="430" y2="250" stroke="#FF6B0A" stroke-width="2.4"/><path d="M 140 54 A 50 50 0 0 1 133.3 79" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="144" y="82" fill="#FF6B0A" font-weight="700" font-size="13">θ (depression)</text><path d="M 385 250 A 45 45 0 0 1 391 227.5" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="290" y="242" fill="#FF6B0A" font-weight="700" font-size="13">(elevation) θ</text><polygon points="414,250 446,250 452,241 408,241" fill="#0E3A8A"/><polyline points="90,236 104,236 104,250" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><text x="250" y="132" fill="#FF6B0A" font-size="13" transform="rotate(29.96 250 132)">line of sight</text><text x="330" y="46" fill="#5A6278" font-size="12">horizontal level</text><g font-weight="700" fill="#0E3A8A"><text x="92" y="44">O</text><text x="78" y="268">B</text><text x="436" y="272">P</text><text x="98" y="160">h</text><text x="250" y="272">d</text></g><text x="300" y="104" fill="#0E3A8A" font-size="13">tan θ = OB / BP = h / d</text><text x="20" y="284" fill="#5A6278" font-size="12">Alternate angles: the horizontal at O is parallel to the ground.</text></svg>',
        cap: 'From the top O of a lighthouse of height h, the ship P is seen at an angle of depression θ below the horizontal. Because the horizontal at O is parallel to the ground BP, the angle at P is also θ, and $\\tan\\theta = \\frac{h}{d}$.',
        f: [
          ['Angle of depression at the top = angle of elevation at the bottom', 'alternate angles, since the horizontal at the eye is parallel to the ground'],
          ['$\\tan\\theta = \\frac{h}{d}$', 'h: height of the observer above the object, d: horizontal distance'],
          ['$d = \\frac{h}{\\tan\\theta} = h\\cot\\theta$', 'distance of the object from the foot'],
          ['Two objects, same side, angles α and β ($\\alpha \\lt \\beta$)', 'gap $= h\\cot\\alpha - h\\cot\\beta$'],
          ['Two objects on opposite sides', 'gap $= h\\cot\\alpha + h\\cot\\beta$']
        ],
        ex: [
          ['From the top of a lighthouse 75 m high, the angle of depression of a ship is 30°. How far is the ship from the foot of the lighthouse?', '<p>Let OB = 75 m be the lighthouse and P the ship. The angle of depression is 30°, so $\\angle OPB = 30^{\\circ}$ (alternate angles).</p><p>In right $\\triangle OBP$: $\\tan 30^{\\circ} = \\frac{OB}{BP}$, so $\\frac{1}{\\sqrt{3}} = \\frac{75}{BP}$.</p><p>$BP = 75\\sqrt{3} = 75 \\times 1.732 = 129.9$ m.</p>'],
          ['From the top of a cliff 60 m high, the angle of depression of a car on the level road below is 37°. Find the distance of the car from the foot of the cliff. (Use $\\tan 37^{\\circ} = 0.7536$.)', '<p>Let OB = 60 m be the cliff and P the car. The angle of elevation of O from P is also 37°.</p><p>$\\tan 37^{\\circ} = \\frac{OB}{BP}$, so $0.7536 = \\frac{60}{BP}$.</p><p>$BP = \\frac{60}{0.7536} = 79.62$ m (to 2 decimal places).</p>'],
          ['From the top of a tower 100 m high, the angles of depression of two boats on the same side of the tower, in line with its foot, are 30° and 45°. Find the distance between the boats.', '<p>Let OB = 100 m, the nearer boat be Q (45°) and the farther boat P (30°).</p><p>In $\\triangle OBQ$: $\\tan 45^{\\circ} = \\frac{100}{BQ}$, so $BQ = 100$ m.</p><p>In $\\triangle OBP$: $\\tan 30^{\\circ} = \\frac{100}{BP}$, so $BP = 100\\sqrt{3}$ m.</p><p>Distance between the boats $= BP - BQ = 100\\sqrt{3} - 100 = 100(\\sqrt{3} - 1) = 100 \\times 0.732 = 73.2$ m.</p>']
        ],
        rules: [['Draw the angle of depression from the horizontal, never from the vertical.', 'The angle between the line of sight and the vertical tower is $90^{\\circ} - \\theta$, not θ.'], ['Move the angle to the ground before you solve.', 'This works because the ground is level. If the object is on a slope or on top of another building, draw the horizontal through each point carefully.']],
        hooks: [['“Look down from the top, look up from the bottom, same angle”', 'Angle of depression from O = angle of elevation from P.'], ['“The Z shape”', 'The horizontal at the top, the line of sight and the ground make a Z; the two angles inside the Z are equal.']],
        mist: ['Marking the angle of depression between the tower and the line of sight.', 'For two boats on the same side, adding the distances instead of subtracting.', 'Using the angle of depression as the angle at the top of the triangle in the tan ratio.'],
        board: 'Part I asks which angle equals the angle of depression, or a one-line distance. Part II gives one depression problem, often with a lighthouse or a cliff. Part III gives two boats, two cars, or a depression angle combined with an elevation angle.',
        ask: ['1 mark', '2 marks', '5 marks'],
        lab: 'tower'
      },
      {
        id: 'both', icon: '🏢', name: 'Elevation and depression together', sec: '6.3.3',
        idea: '<p>From the top of a building you can look <b>up</b> at the top of a taller tower (an angle of elevation α) and <b>down</b> at its foot (an angle of depression β). Draw the horizontal from your eye E to the tower, meeting it at C. It splits the tower into a lower part CB, equal to the height of the building, and an upper part AC.</p>' +
          '<p><b>Method.</b> (1) The depression triangle gives the horizontal distance: $d = \\frac{h}{\\tan\\beta}$, where h is the height of the building. (2) The elevation triangle gives the upper part: $AC = d\\tan\\alpha$. (3) Height of the tower $= h + AC$.</p>' +
          '<p>The same idea solves an observer at a window, a man on a ship’s deck looking at a cliff, or a helicopter above a road: always split the far object at eye level and use the shared horizontal distance.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="14"><line x1="20" y1="250" x2="500" y2="250" stroke="#0E3A8A" stroke-width="1.8"/><rect x="40" y="170" width="60" height="80" fill="#E8DFC8" fill-opacity="0.5" stroke="#0E3A8A" stroke-width="1.6"/><line x1="240" y1="250" x2="240" y2="30" stroke="#0E3A8A" stroke-width="7"/><line x1="100" y1="170" x2="240" y2="170" stroke="#5A6278" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="100" y1="170" x2="240" y2="30" stroke="#FF6B0A" stroke-width="2.2"/><line x1="100" y1="170" x2="240" y2="250" stroke="#FF6B0A" stroke-width="2.2"/><path d="M 140 170 A 40 40 0 0 0 128.3 141.7" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="146" y="160" fill="#FF6B0A" font-weight="700">α</text><path d="M 155 170 A 55 55 0 0 1 147.8 197.3" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="160" y="196" fill="#FF6B0A" font-weight="700">β</text><g font-weight="700" fill="#0E3A8A"><text x="86" y="162">E</text><text x="250" y="36">A</text><text x="250" y="174">C</text><text x="250" y="266">B</text><text x="22" y="214">h</text><text x="166" y="270">d</text></g><text x="290" y="110" fill="#5A6278" font-size="13">Depression β of the foot B:</text><text x="290" y="130" fill="#0E3A8A" font-size="13">d = h / tan β</text><text x="290" y="160" fill="#5A6278" font-size="13">Elevation α of the top A:</text><text x="290" y="180" fill="#0E3A8A" font-size="13">AC = d tan α</text><text x="290" y="212" fill="#0E3A8A" font-size="13" font-weight="700">Tower AB = h + d tan α</text></svg>',
        cap: 'The observer E is on top of a building of height h. The horizontal EC splits the tower AB at eye level: CB = h, and the shared horizontal distance EC = d links the two triangles.',
        f: [
          ['$d = \\dfrac{h}{\\tan\\beta}$', 'from the angle of depression β of the foot'],
          ['$AC = d\\tan\\alpha$', 'from the angle of elevation α of the top'],
          ['Height of the tower $= h + d\\tan\\alpha = h\\left(1 + \\dfrac{\\tan\\alpha}{\\tan\\beta}\\right)$', 'combine the two'],
          ['α = 60°, β = 30°', 'the tower is 4 times the building'],
          ['α = 45°, β = 30° or α = 60°, β = 45°', 'the tower is $(1 + \\sqrt{3})$ times the building']
        ],
        ex: [
          ['From the top of a building 14 m high, the angle of elevation of the top of a tower is 60° and the angle of depression of its foot is 30°. Find the height of the tower and the distance between the building and the tower.', '<p>Let E be the top of the building, AB the tower, and C the point on AB at the level of E, so CB = 14 m and EC = d m.</p><p>Depression of B: $\\tan 30^{\\circ} = \\frac{CB}{EC}$, so $\\frac{1}{\\sqrt{3}} = \\frac{14}{d}$ and $d = 14\\sqrt{3}$ m.</p><p>Elevation of A: $\\tan 60^{\\circ} = \\frac{AC}{EC}$, so $AC = \\sqrt{3} \\times 14\\sqrt{3} = 42$ m.</p><p>Height of the tower $= AC + CB = 42 + 14 = 56$ m.</p><p>Distance $= 14\\sqrt{3} = 14 \\times 1.732 = 24.25$ m.</p>'],
          ['From the top of a building 25 m high, the angle of elevation of the top of a tower is 40° and the angle of depression of its foot is 24°. Find the height of the tower. (Use $\\tan 40^{\\circ} = 0.8391$ and $\\tan 24^{\\circ} = 0.4452$.)', '<p>Let CB = 25 m (the part of the tower below eye level) and EC = d m.</p><p>Depression of the foot: $\\tan 24^{\\circ} = \\frac{25}{d}$, so $d = \\frac{25}{0.4452} = 56.15$ m.</p><p>Elevation of the top: $AC = d\\tan 40^{\\circ} = 56.15 \\times 0.8391 = 47.12$ m.</p><p>Height of the tower $= 47.12 + 25 = 72.12$ m.</p>']
        ],
        rules: [['Split the far object at eye level.', 'The lower part equals the observer’s height only when both stand on the same level ground.'], ['Find the shared horizontal distance first.', 'If the tower’s height is given instead and the building’s is asked, work backwards: the elevation triangle gives d, then the depression triangle gives the building.']],
        hooks: [['“Look down to find d, look up to find the rest”', 'Depression gives the distance; elevation gives the part above your eyes.'], ['“60 up, 30 down, 4 times”', 'With elevation 60° and depression 30°, the tower is 4 times the building.']],
        mist: ['Forgetting to add the building’s height to the upper part.', 'Using the slanting line of sight EB as the horizontal distance.', 'Drawing the angle of depression at the foot of the building instead of at its top.'],
        board: 'A favourite Part III question, often with a building and a tower, a window and a hill, or a cloud and its reflection in a lake in harder papers. A one-mark question may ask for the height of the tower in a 60° and 30° case.',
        ask: ['1 mark', '5 marks'],
        lab: 'hd2'
      }
    ],
    sheet: [
      { h: 'The six ratios (angle θ at A, right angle at B)', head: ['Ratio', 'Sides', 'Reciprocal of'], rows: [['$\\sin\\theta$', '$\\frac{BC}{AC}$: opposite / hypotenuse', '$' + CSC + '\\theta$'], ['$\\cos\\theta$', '$\\frac{AB}{AC}$: adjacent / hypotenuse', '$\\sec\\theta$'], ['$\\tan\\theta$', '$\\frac{BC}{AB}$: opposite / adjacent', '$\\cot\\theta$'], ['$' + CSC + '\\theta$', '$\\frac{AC}{BC}$', '$\\sin\\theta$'], ['$\\sec\\theta$', '$\\frac{AC}{AB}$', '$\\cos\\theta$'], ['$\\cot\\theta$', '$\\frac{AB}{BC}$', '$\\tan\\theta$']], note: '$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ and $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$.' },
      { h: 'Values at the standard angles', head: ['Ratio', '$0^{\\circ}$', '$30^{\\circ}$', '$45^{\\circ}$', '$60^{\\circ}$', '$90^{\\circ}$'], rows: [
        ['$\\sin$', '$0$', '$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'],
        ['$\\cos$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$', '$0$'],
        ['$\\tan$', '$0$', '$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\sqrt{3}$', 'not defined'],
        ['$' + CSC + '$', 'not defined', '$2$', '$\\sqrt{2}$', '$\\frac{2}{\\sqrt{3}}$', '$1$'],
        ['$\\sec$', '$1$', '$\\frac{2}{\\sqrt{3}}$', '$\\sqrt{2}$', '$2$', 'not defined'],
        ['$\\cot$', 'not defined', '$\\sqrt{3}$', '$1$', '$\\frac{1}{\\sqrt{3}}$', '$0$']], note: 'Sine rises from 0 to 1 and cosine falls from 1 to 0 as θ goes from 0° to 90°. Take $\\sqrt{3} \\approx 1.732$ and $\\sqrt{2} \\approx 1.414$.' },
      { h: 'Complementary angles', head: ['Ratio of $90^{\\circ} - \\theta$', 'equals'], rows: [['$\\sin(90^{\\circ} - \\theta)$', '$\\cos\\theta$'], ['$\\cos(90^{\\circ} - \\theta)$', '$\\sin\\theta$'], ['$\\tan(90^{\\circ} - \\theta)$', '$\\cot\\theta$'], ['$\\cot(90^{\\circ} - \\theta)$', '$\\tan\\theta$'], ['$\\sec(90^{\\circ} - \\theta)$', '$' + CSC + '\\theta$'], ['$' + CSC + '(90^{\\circ} - \\theta)$', '$\\sec\\theta$']] },
      { h: 'Identities and their forms', head: ['Identity', 'Turned round', 'Factorised'], rows: [['$\\sin^{2}\\theta + \\cos^{2}\\theta = 1$', '$\\sin^{2}\\theta = 1 - \\cos^{2}\\theta$', '$(1 - \\cos\\theta)(1 + \\cos\\theta) = \\sin^{2}\\theta$'], ['$1 + \\tan^{2}\\theta = \\sec^{2}\\theta$', '$\\sec^{2}\\theta - \\tan^{2}\\theta = 1$', '$(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$'], ['$1 + \\cot^{2}\\theta = ' + CSC + '^{2}\\theta$', '$' + CSC + '^{2}\\theta - \\cot^{2}\\theta = 1$', '$(' + CSC + '\\theta - \\cot\\theta)(' + CSC + '\\theta + \\cot\\theta) = 1$']] },
      { h: 'Heights and distances', rows: [['One triangle', '$\\tan\\theta = \\frac{h}{d}$, so $h = d\\tan\\theta$ and $d = h\\cot\\theta$'], ['Eye above the ground', 'height $= e + d\\tan\\theta$'], ['Slant length L (ladder, string)', 'height $= L\\sin\\theta$, ground distance $= L\\cos\\theta$'], ['Walking d towards a tower, α then β', '$h = \\dfrac{d\\tan\\alpha\\tan\\beta}{\\tan\\beta - \\tan\\alpha}$'], ['Elevation α of top, depression β of foot, from height h', 'tower $= h + \\dfrac{h\\tan\\alpha}{\\tan\\beta}$']], note: 'Table values used on this page: $\\tan 38^{\\circ} = 0.7813$, $\\tan 40^{\\circ} = 0.8391$, $\\tan 24^{\\circ} = 0.4452$, $\\tan 37^{\\circ} = 0.7536$, $\\tan 53^{\\circ} = 1.3270$, $\\sin 42^{\\circ} = 0.6691$, $\\cos 42^{\\circ} = 0.7431$. In the exam, always use the value printed in the question.' }
    ],
    labs: [
      {
        id: 'ratiolab', icon: '🎯', title: 'Values and complementary angles', type: 'calc',
        desc: 'Fresh expressions with 0°, 30°, 45°, 60° and 90°, complementary-angle expressions to simplify without tables, and equations like $\\sin(2\\theta + 10^{\\circ}) = \\cos(\\theta + 20^{\\circ})$ to solve for θ.',
        gens: [
          { name: 'Evaluate with standard angles', gen: function (R) {
            var pool = TERMS.slice(), pick = [];
            for (var i = 0; i < 3; i++) pick.push(pool.splice(R.int(0, pool.length - 1), 1)[0]);
            var cs = [R.int(1, 4), R.int(1, 4), R.int(1, 3)], sg = R.int(0, 1) ? [1, 1, -1] : [1, -1, 1], tot = [0, 1], tex = '', sub = [], vals = [];
            pick.forEach(function (t, i) {
              tex += (i === 0 ? '' : sg[i] > 0 ? ' + ' : ' - ') + (cs[i] === 1 ? '' : cs[i]) + t[0];
              tot = add(tot, [sg[i] * cs[i] * t[3], t[4]]);
              sub.push('$' + t[0] + ' = ' + (t[2] ? '\\left(' + t[1] + '\\right)^{2} = ' : '') + fr(t[3], t[4]) + '$');
              vals.push((i === 0 ? '' : sg[i] > 0 ? ' + ' : ' - ') + (cs[i] === 1 ? '' : cs[i] + ' \\times ') + (t[4] === 1 ? fr(t[3], 1) : '\\left(' + fr(t[3], t[4]) + '\\right)'));
            });
            return { q: 'Evaluate $' + tex + '$. <span class="oc-small">Type a fraction such as 7/4, or a whole number.</span>', ans: tot[0] / tot[1], tol: 0.01, dp: 4,
              steps: 'Values: ' + sub.join(', ') + '. So the expression is $' + vals.join('') + ' = ' + fr(tot[0], tot[1]) + '$.',
              p: { kind: 'std', terms: pick.map(function (t, i) { return [t[5], t[6], t[2], cs[i] * sg[i]]; }) } };
          } },
          { name: 'Complementary angles', gen: function (R) {
            var ids = [], parts = [], why = [], coef = [R.int(1, 4), R.int(1, 3), R.int(1, 3)], sg = [1, R.int(0, 1) ? 1 : -1, -1], tex = '', tot = 0, used = [];
            for (var i = 0; i < 3; i++) {
              var id; do { id = R.int(0, COMP.length - 1); } while (ids.indexOf(id) >= 0); ids.push(id);
              var x; do { x = R.int(10, 80); } while (x === 45 || used.indexOf(x) >= 0 || used.indexOf(90 - x) >= 0); used.push(x);
              var c = COMP[id](x, 90 - x), body = (coef[i] === 1 ? '' : coef[i]) + (c[2] && (coef[i] !== 1 || sg[i] < 0) ? '\\left(' + c[0] + '\\right)' : c[0]);
              tex += (i === 0 ? '' : sg[i] > 0 ? ' + ' : ' - ') + body; tot += sg[i] * coef[i];
              why.push(c[1]); parts.push([id, x, sg[i] * coef[i]]);
            }
            return { q: 'Without using tables, find the value of $' + tex + '$.', ans: tot, tol: 0, dp: 0,
              steps: 'Each angle pair adds up to $90^{\\circ}$. ' + why.map(function (w, i) { return 'Term ' + (i + 1) + ': ' + w + '.'; }).join(' ') + ' So the value is $' + coef[0] + (sg[1] > 0 ? ' + ' : ' - ') + coef[1] + ' - ' + coef[2] + ' = ' + tot + '$.',
              p: { kind: 'comp', parts: parts } };
          } },
          { name: 'Find θ from complementary angles', gen: function (R) {
            var pr = R.pick([['sin', 'cos'], ['cos', 'sin'], ['tan', 'cot'], ['sec', 'cosec']]), a = R.int(1, 3), b = R.int(1, 3), th = R.int(5, Math.floor(80 / (a + b))), rest = 90 - (a + b) * th, u = R.int(0, rest), v = rest - u;
            var A = (a === 1 ? '' : a) + '\\theta' + (u ? ' + ' + dg(u) : ''), B = (b === 1 ? '' : b) + '\\theta' + (v ? ' + ' + dg(v) : '');
            return { q: 'If $' + tn(pr[0]) + '(' + A + ') = ' + tn(pr[1]) + '(' + B + ')$, where both angles are acute, find θ in degrees.', ans: th, unit: '°', tol: 0, dp: 0,
              steps: '$' + tn(pr[1]) + '(' + B + ') = ' + tn(pr[0]) + '(90^{\\circ} - (' + B + '))$, and both angles are acute, so $' + A + ' = 90^{\\circ} - (' + B + ')$. That is, $(' + A + ') + (' + B + ') = 90^{\\circ}$, so $' + (a + b) + '\\theta + ' + dg(u + v) + ' = 90^{\\circ}$, $' + (a + b) + '\\theta = ' + dg(90 - u - v) + '$ and $\\theta = ' + dg(th) + '$. Check: the angles are $' + dg(a * th + u) + '$ and $' + dg(b * th + v) + '$, which add up to $90^{\\circ}$.',
              p: { kind: 'solve', f: pr, a: a, u: u, b: b, v: v } };
          } }
        ]
      },
      {
        id: 'idlab', icon: '⚖️', title: 'Identities at work', type: 'calc',
        desc: 'Find one ratio from another, use $\\sec\\theta + \\tan\\theta = p$ or $' + CSC + '\\theta + \\cot\\theta = p$, and find the constant value of expressions that an identity collapses. Type fractions such as 15/17.',
        gens: [
          { name: 'One ratio gives another', gen: function (R) {
            var s = tri(R), gv = R.pick(NAMES), tg = R.pick(NAMES.filter(function (x) { return x !== gv; })), u = USES[gv], w = USES[tg];
            var given = R.int(0, 1) ? '$' + tn(gv) + '\\theta = ' + fr(s[u[0]], s[u[1]]) + '$' : '$' + s[u[1]] + tn(gv) + '\\theta = ' + s[u[0]] + '$';
            return { q: 'θ is an acute angle and ' + given + '. Find $' + tn(tg) + '\\theta$. <span class="oc-small">Type a fraction such as 5/13.</span>', ans: s[w[0]] / s[w[1]], tol: 0.01, dp: 4,
              steps: third(s, gv) + ' So $' + tn(tg) + '\\theta = \\frac{' + SIDE[w[0]] + '}{' + SIDE[w[1]] + '} = \\frac{' + s[w[0]] + 'k}{' + s[w[1]] + 'k} = ' + fr(s[w[0]], s[w[1]]) + '$.',
              p: { kind: 'ratio', g: gv, gval: s[u[0]] / s[u[1]], t: tg } };
          } },
          { name: 'Sum given, find a ratio', gen: function (R) {
            var k = R.pick(['sec', 'cosec']), p = R.int(2, 9), t = R.int(0, 2), A = k === 'sec' ? ['\\sec\\theta', '\\tan\\theta', '\\sin\\theta'] : [CSC + '\\theta', '\\cot\\theta', '\\cos\\theta'];
            var vals = [fr(p * p + 1, 2 * p), fr(p * p - 1, 2 * p), fr(p * p - 1, p * p + 1)], nums = [(p * p + 1) / (2 * p), (p * p - 1) / (2 * p), (p * p - 1) / (p * p + 1)];
            return { q: 'If $' + A[0] + ' + ' + A[1] + ' = ' + p + '$ for an acute angle θ, find $' + A[t] + '$. <span class="oc-small">Type a fraction.</span>', ans: nums[t], tol: 0.01, dp: 4,
              steps: 'Since $' + A[0].replace('\\theta', '^{2}\\theta') + ' - ' + A[1].replace('\\theta', '^{2}\\theta') + ' = 1$, $(' + A[0] + ' + ' + A[1] + ')(' + A[0] + ' - ' + A[1] + ') = 1$, so $' + A[0] + ' - ' + A[1] + ' = \\frac{1}{' + p + '}$. Adding: $2' + A[0] + ' = ' + p + ' + \\frac{1}{' + p + '} = \\frac{' + (p * p + 1) + '}{' + p + '}$, so $' + A[0] + ' = ' + vals[0] + '$. Subtracting: $2' + A[1] + ' = ' + p + ' - \\frac{1}{' + p + '} = \\frac{' + (p * p - 1) + '}{' + p + '}$, so $' + A[1] + ' = ' + vals[1] + '$.' +
                (t === 2 ? ' Then $' + A[2] + ' = \\frac{' + A[1] + '}{' + A[0] + '} = ' + vals[2] + '$.' : '') + ' Answer: $' + A[t] + ' = ' + vals[t] + '$.',
              p: { kind: 'sum', k: k, pv: p, t: t } };
          } },
          { name: 'Value from an identity', gen: function (R) {
            var id = R.int(0, CONST.length - 1), k = R.int(2, 9), m = R.int(0, 9), c = CONST[id](k);
            return { q: 'Find the value of $' + c[0] + (m ? ' + ' + m : '') + '$ for any acute angle θ.', ans: k + m, tol: 0, dp: 0,
              steps: 'Simplify with an identity: ' + c[1] + (m ? ', and adding ' + m + ' gives $' + k + ' + ' + m + ' = ' + (k + m) + '$.' : '. The value is ' + k + ' for every acute θ.'),
              p: { kind: 'const', id: id, k: k, m: m } };
          } }
        ]
      },
      {
        id: 'prooforder', icon: '🧩', title: 'Put the identity proof in order', type: 'order',
        desc: 'Rebuild the proof that $\\dfrac{\\tan\\theta + \\sec\\theta - 1}{\\tan\\theta - \\sec\\theta + 1} = \\dfrac{1 + \\sin\\theta}{\\cos\\theta}$, which uses the trick of writing 1 as $\\sec^{2}\\theta - \\tan^{2}\\theta$.',
        items: [
          'Start with the left-hand side: LHS $= \\dfrac{\\tan\\theta + \\sec\\theta - 1}{\\tan\\theta - \\sec\\theta + 1}$.',
          'In the numerator, write $1 = \\sec^{2}\\theta - \\tan^{2}\\theta$: LHS $= \\dfrac{(\\tan\\theta + \\sec\\theta) - (\\sec^{2}\\theta - \\tan^{2}\\theta)}{\\tan\\theta - \\sec\\theta + 1}$.',
          'Factorise $\\sec^{2}\\theta - \\tan^{2}\\theta = (\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta)$ and take out $(\\sec\\theta + \\tan\\theta)$: numerator $= (\\sec\\theta + \\tan\\theta)(1 - \\sec\\theta + \\tan\\theta)$.',
          'The denominator $\\tan\\theta - \\sec\\theta + 1$ is the same as $1 - \\sec\\theta + \\tan\\theta$, so cancel it: LHS $= \\sec\\theta + \\tan\\theta$.',
          'Change to sine and cosine: $\\sec\\theta + \\tan\\theta = \\dfrac{1}{\\cos\\theta} + \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{1 + \\sin\\theta}{\\cos\\theta} = $ RHS. Hence proved.'
        ],
        done: 'That is the whole proof: one side only, replace 1 by $\\sec^{2}\\theta - \\tan^{2}\\theta$, factorise, cancel the common bracket, and finish in sine and cosine with “= RHS”.'
      },
      {
        id: 'hdcalc', icon: '🗼', title: 'Heights and distances: one triangle', type: 'calc',
        desc: 'Fresh one-triangle problems: a height from an angle of elevation (with or without the eye height), a distance from an angle of depression, the angle itself, and problems that use a table value.',
        gens: [
          { name: 'Height from elevation', gen: function (R) {
            var t = R.pick([30, 45, 60]), d = R.int(4, 40) * 2, e = R.pick([0, 0, 1.2, 1.5, 1.6]), obj = R.pick(['tower', 'tree', 'temple tower', 'water tank']);
            var up = qmul(Q(d), TQ[t]), upv = r2(qval(up)), tot = r2(upv + e);
            var q = (e ? 'A student whose eyes are ' + e + ' m above the ground stands ' : 'A point on level ground is ') + d + ' m from the foot of a ' + obj + '. The angle of elevation of the top of the ' + obj + ' from ' + (e ? 'the student’s eyes' : 'this point') + ' is $' + dg(t) + '$. Find the height of the ' + obj + ' in metres. ' + SQ;
            var st = 'Let h be the height of the top above ' + (e ? 'eye level' : 'the ground') + '. In the right triangle, $\\tan ' + dg(t) + ' = \\frac{h}{' + d + '}$, so $h = ' + d + ' \\times ' + TAN[t] + ' = ' + exact(up) + '$ m.' + (e ? ' This is the height above the eyes, so the ' + obj + ' is $' + d2(upv) + ' + ' + e + ' = ' + d2(tot) + '$ m high.' : '');
            return { q: q, ans: tot, unit: 'm', tol: 0.01, dp: 2, steps: st, p: { kind: 'h', t: t, d: d, e: e } };
          } },
          { name: 'Distance from depression', gen: function (R) {
            var t = R.pick([30, 45, 60]), H = R.int(2, 30) * 5, s = R.pick([['lighthouse', 'a ship'], ['cliff', 'a boat'], ['building', 'a car on the road']]);
            var d = qmul(Q(H), CQ[t]);
            return { q: 'From the top of a ' + s[0] + ' ' + H + ' m high, the angle of depression of ' + s[1] + ' is $' + dg(t) + '$. How far is it from the foot of the ' + s[0] + '? ' + SQ, ans: r2(qval(d)), unit: 'm', tol: 0.01, dp: 2,
              steps: 'The angle of depression from the top equals the angle of elevation of the top from ' + s[1] + ' (alternate angles). In the right triangle, $\\tan ' + dg(t) + ' = \\frac{' + H + '}{d}$, so $d = \\frac{' + H + '}{' + TAN[t] + '} = ' + exact(d) + '$ m.',
              p: { kind: 'd', t: t, H: H } };
          } },
          { name: 'Find the angle', gen: function (R) {
            var n = R.int(2, 30), rt = function (c) { return (c === 1 ? '' : c) + '\\sqrt{3}'; };
            var c = R.pick([[rt(n), String(n), 60, '\\sqrt{3}', n * Math.sqrt(3), n], [String(n), rt(n), 30, '\\frac{1}{\\sqrt{3}}', n, n * Math.sqrt(3)], [String(n), String(n), 45, '1', n, n], [rt(n), String(3 * n), 30, '\\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}}', n * Math.sqrt(3), 3 * n], [String(3 * n), rt(n), 60, '\\frac{3}{\\sqrt{3}} = \\sqrt{3}', 3 * n, n * Math.sqrt(3)]]);
            return { q: 'A vertical pole $' + c[0] + '$ m high stands on level ground. Find the angle of elevation of its top from a point $' + c[1] + '$ m from its foot, in degrees.', ans: c[2], unit: '°', tol: 0, dp: 0,
              steps: '$\\tan\\theta = \\frac{\\text{height}}{\\text{distance}} = \\frac{' + c[0] + '}{' + c[1] + '} = ' + c[3] + ' = \\tan ' + dg(c[2]) + '$, so $\\theta = ' + dg(c[2]) + '$.',
              p: { kind: 'ang', h: c[4], d: c[5] } };
          } },
          { name: 'Using a table value', gen: function (R) {
            var c = R.int(0, 3), q, ans, st, pp;
            if (c === 0) { var a = R.pick([20, 24, 28, 34, 37, 38, 40, 53, 58]), d = R.int(10, 90), tv = TT.tan[a]; ans = r2(d * tv); q = 'From a point ' + d + ' m from the foot of a tower on level ground, the angle of elevation of its top is $' + dg(a) + '$. Find the height of the tower. (Use $\\tan ' + dg(a) + ' = ' + tv.toFixed(4) + '$.)'; st = '$\\tan ' + dg(a) + ' = \\frac{h}{' + d + '}$, so $h = ' + d + ' \\times ' + tv.toFixed(4) + ' = ' + d2(ans) + '$ m.'; pp = { kind: 'tt', f: 'tan', a: a, L: d, op: 'mul' }; }
            else if (c === 1) { var a1 = R.pick([20, 24, 28, 34, 37, 38, 40, 53, 58]), h = R.int(5, 60), tv1 = TT.tan[a1]; ans = r2(h / tv1); q = 'A pole ' + h + ' m tall stands on level ground. Find the length of its shadow when the angle of elevation of the sun is $' + dg(a1) + '$. (Use $\\tan ' + dg(a1) + ' = ' + tv1.toFixed(4) + '$.)'; st = '$\\tan ' + dg(a1) + ' = \\frac{' + h + '}{s}$, so $s = \\frac{' + h + '}{' + tv1.toFixed(4) + '} = ' + d2(ans) + '$ m.'; pp = { kind: 'tt', f: 'tan', a: a1, L: h, op: 'div' }; }
            else if (c === 2) { var a2 = R.pick([42, 55]), L = R.int(4, 20), tv2 = TT.sin[a2]; ans = r2(L * tv2); q = 'A ladder ' + L + ' m long rests against a vertical wall and makes an angle of $' + dg(a2) + '$ with the level ground. How high up the wall does it reach? (Use $\\sin ' + dg(a2) + ' = ' + tv2.toFixed(4) + '$.)'; st = 'The ladder is the hypotenuse, so use sine: $\\sin ' + dg(a2) + ' = \\frac{h}{' + L + '}$, so $h = ' + L + ' \\times ' + tv2.toFixed(4) + ' = ' + d2(ans) + '$ m.'; pp = { kind: 'tt', f: 'sin', a: a2, L: L, op: 'mul' }; }
            else { var a3 = R.pick([40, 42, 55]), L3 = R.int(4, 20), tv3 = TT.cos[a3]; ans = r2(L3 * tv3); q = 'A ladder ' + L3 + ' m long rests against a vertical wall and makes an angle of $' + dg(a3) + '$ with the level ground. How far is its foot from the wall? (Use $\\cos ' + dg(a3) + ' = ' + tv3.toFixed(4) + '$.)'; st = 'The ladder is the hypotenuse and the ground distance is adjacent, so use cosine: $\\cos ' + dg(a3) + ' = \\frac{x}{' + L3 + '}$, so $x = ' + L3 + ' \\times ' + tv3.toFixed(4) + ' = ' + d2(ans) + '$ m.'; pp = { kind: 'tt', f: 'cos', a: a3, L: L3, op: 'mul' }; }
            return { q: q + ' <span class="oc-small">Give the answer to 2 decimal places.</span>', ans: ans, unit: 'm', tol: 0.01, dp: 2, steps: st, p: pp };
          } }
        ]
      },
      {
        id: 'hd2', icon: '📏', title: 'Two triangles: elevation and depression', type: 'calc',
        desc: 'The Part III set-ups with fresh numbers: walking towards a tower, a flagstaff on a building, two boats seen from one top, and a tower seen up and down from a building.',
        gens: [
          { name: 'Walking towards a tower', gen: function (R) {
            var pr = R.pick([[30, 60], [30, 45], [45, 60]]), a = pr[0], b = pr[1], d = R.int(5, 50) * 2, ask = R.pick(['h', 'x']);
            var x = qmul(qmul(Q(d), TQ[a]), qinv(qsub(TQ[b], TQ[a]))), h = qmul(x, TQ[b]), alg;
            if (a === 30 && b === 60) alg = 'From (1), $h = \\sqrt{3}x$. From (2), $x + ' + d + ' = \\sqrt{3}h = 3x$, so $2x = ' + d + '$.';
            else if (a === 30) alg = 'From (1), $h = x$. From (2), $x + ' + d + ' = \\sqrt{3}h = \\sqrt{3}x$, so $x(\\sqrt{3} - 1) = ' + d + '$ and $x = \\frac{' + d + '}{\\sqrt{3} - 1} = \\frac{' + d + '(\\sqrt{3} + 1)}{2}$.';
            else alg = 'From (1), $h = \\sqrt{3}x$. From (2), $x + ' + d + ' = h = \\sqrt{3}x$, so $x = \\frac{' + d + '}{\\sqrt{3} - 1} = \\frac{' + d + '(\\sqrt{3} + 1)}{2}$.';
            return { q: 'From a point D on level ground, the angle of elevation of the top of a tower is $' + dg(a) + '$. After walking ' + d + ' m towards the tower to a point C, the angle of elevation becomes $' + dg(b) + '$. Find ' + (ask === 'h' ? 'the height of the tower.' : 'the distance of C from the foot of the tower.') + ' ' + SQ, ans: r2(qval(ask === 'h' ? h : x)), unit: 'm', tol: 0.01, dp: 2,
              steps: 'Let the tower be h m high and C be x m from its foot. (1) $\\tan ' + dg(b) + ' = \\frac{h}{x}$. (2) $\\tan ' + dg(a) + ' = \\frac{h}{x + ' + d + '}$. ' + alg + ' So $x = ' + exact(x) + '$ m and $h = ' + exact(h) + '$ m.',
              p: { kind: 'walk', a: a, b: b, d: d, ask: ask } };
          } },
          { name: 'Flagstaff on a building', gen: function (R) {
            var pr = R.pick([[45, 60], [30, 45], [30, 60]]), a = pr[0], b = pr[1], bh = R.int(4, 40), obj = R.pick(['flagstaff', 'mobile tower', 'statue']);
            var PB = qmul(Q(bh), CQ[a]), top = qmul(PB, TQ[b]), f = qsub(top, Q(bh));
            return { q: 'A ' + obj + ' stands on the top of a building ' + bh + ' m high. From a point P on the ground, the angles of elevation of the bottom and the top of the ' + obj + ' are $' + dg(a) + '$ and $' + dg(b) + '$. Find the height of the ' + obj + '. ' + SQ, ans: r2(qval(f)), unit: 'm', tol: 0.01, dp: 2,
              steps: 'Let B be the foot of the building. Bottom: $\\tan ' + dg(a) + ' = \\frac{' + bh + '}{PB}$, so $PB = \\frac{' + bh + '}{' + TAN[a] + '} = ' + qtex(PB) + '$ m. Top: $\\tan ' + dg(b) + ' = \\frac{\\text{height of top}}{PB}$, so the top is $' + qtex(PB) + ' \\times ' + TAN[b] + ' = ' + qtex(top) + '$ m above the ground. Height of the ' + obj + ' $= ' + qtex(top) + ' - ' + bh + ' = ' + exact(f) + '$ m.',
              p: { kind: 'flag', a: a, b: b, bh: bh } };
          } },
          { name: 'Two boats from one top', gen: function (R) {
            var pr = R.pick([[30, 45], [30, 60], [45, 60]]), a = pr[0], b = pr[1], H = R.int(2, 20) * 10, same = R.int(0, 1) === 1;
            var d1 = qmul(Q(H), CQ[a]), d2q = qmul(Q(H), CQ[b]), gap = same ? qsub(d1, d2q) : qadd(d1, d2q);
            return { q: 'From the top of a lighthouse ' + H + ' m high, the angles of depression of two boats ' + (same ? 'on the same side of the lighthouse, in line with its foot,' : 'on opposite sides of the lighthouse, in line with its foot,') + ' are $' + dg(a) + '$ and $' + dg(b) + '$. Find the distance between the boats. ' + SQ, ans: r2(qval(gap)), unit: 'm', tol: 0.01, dp: 2,
              steps: 'The angles of elevation from the boats equal the angles of depression. Boat at $' + dg(a) + '$: distance from the foot $= \\frac{' + H + '}{' + TAN[a] + '} = ' + qtex(d1) + '$ m. Boat at $' + dg(b) + '$: distance $= \\frac{' + H + '}{' + TAN[b] + '} = ' + qtex(d2q) + '$ m. ' + (same ? 'Same side, so subtract' : 'Opposite sides, so add') + ': gap $= ' + qtex(d1) + (same ? ' - ' : ' + ') + qtex(d2q) + ' = ' + exact(gap) + '$ m.',
              p: { kind: 'boats', a: a, b: b, H: H, same: same } };
          } },
          { name: 'Up and down from a building', gen: function (R) {
            var pr = R.pick([[60, 30], [45, 30], [60, 45], [30, 45], [30, 60]]), al = pr[0], be = pr[1], bh = R.int(4, 30), ask = R.pick(['t', 't', 'd']);
            var d = qmul(Q(bh), CQ[be]), up = qmul(d, TQ[al]), tot = qadd(up, Q(bh));
            return { q: 'From the top of a building ' + bh + ' m high, the angle of elevation of the top of a tower is $' + dg(al) + '$ and the angle of depression of its foot is $' + dg(be) + '$. Find ' + (ask === 't' ? 'the height of the tower.' : 'the distance between the building and the tower.') + ' ' + SQ, ans: r2(qval(ask === 't' ? tot : d)), unit: 'm', tol: 0.01, dp: 2,
              steps: 'Depression of the foot: $\\tan ' + dg(be) + ' = \\frac{' + bh + '}{d}$, so $d = \\frac{' + bh + '}{' + TAN[be] + '} = ' + exact(d) + '$ m. Elevation of the top: the part above eye level is $d\\tan ' + dg(al) + ' = ' + qtex(d) + ' \\times ' + TAN[al] + ' = ' + qtex(up) + '$ m. Height of the tower $= ' + qtex(up) + ' + ' + bh + ' = ' + exact(tot) + '$ m.',
              p: { kind: 'updown', al: al, be: be, bh: bh, ask: ask } };
          } }
        ]
      },
      {
        id: 'tower', icon: '🔭', title: 'Elevation and depression explorer', type: 'custom',
        desc: 'Move the angle and the distance and watch the triangle change. Look up at a tower (angle of elevation, with the eye height) or down from a lighthouse (angle of depression). At 30°, 45° and 60° you also see the exact answer.',
        html: function (S) {
          if (S.m == null) { S.m = 'up'; S.th = 30; S.d = 40; S.e = 1.5; S.dp = 30; S.H = 60; }
          var sl = function (k, lab, min, max, step, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b> ' + u + '</label>'; };
          return '<div class="oc-ctl"><label>View</label><button type="button" class="oc-pill" data-act="m:up" aria-pressed="' + (S.m === 'up') + '">Looking up: elevation</button><button type="button" class="oc-pill" data-act="m:down" aria-pressed="' + (S.m === 'down') + '">Looking down: depression</button></div>' +
            (S.m === 'up' ? sl('th', 'Angle of elevation', 10, 80, 1, '°') + sl('d', 'Distance from the foot of the tower', 5, 100, 1, 'm') + sl('e', 'Height of the eye above the ground', 0, 2, 0.1, 'm')
              : sl('dp', 'Angle of depression', 10, 80, 1, '°') + sl('H', 'Height of the lighthouse', 10, 120, 1, 'm')) +
            '<canvas id="twcv" style="width:100%;height:280px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;margin-top:8px"></canvas><div id="twout" class="oc-out"></div>';
        },
        update: function (S, api) {
          var out = api.$('#twout'), c = api.$('#twcv'); if (!out) return;
          var std = function (t) { return t === 30 || t === 45 || t === 60; };
          if (S.m === 'up') {
            var t = S.th, d = S.d, e = Math.round(S.e * 10) / 10, tv = Math.tan(t * Math.PI / 180), hu = d * tv, H = e + hu;
            out.innerHTML = '<div class="oc-eq">$\\tan ' + dg(t) + ' = \\frac{h}{' + d + '}$, so $h = ' + d + ' \\times \\tan ' + dg(t) + (std(t) ? ' = ' + qtex(qmul(Q(d), TQ[t])) : ' \\approx ' + d + ' \\times ' + api.num(tv, 4)) + ' \\approx ' + api.num(hu, 2) + '$ m</div>' +
              '<p style="color:var(--ink);margin:8px 0 0">Height of the tower $= ' + (e > 0 ? e + ' + ' : '') + api.num(hu, 2) + ' \\approx ' + api.num(H, 2) + '$ m. ' + (std(t) ? 'At ' + t + '° the exact value uses $\\tan ' + dg(t) + ' = ' + TAN[t] + '$; the decimal takes $\\sqrt{3} \\approx 1.732$.' : 'At ' + t + '° the exam would print the table value of $\\tan ' + dg(t) + '$ for you.') + '</p>' +
              '<p class="oc-small">Line of sight from the eye to the top: about ' + api.num(d / Math.cos(t * Math.PI / 180), 2) + ' m. ' + (e > 0 ? 'The angle is measured at the eye, so the eye height is added to $d\\tan\\theta$.' : 'Raise the eye height to see why it must be added.') + ' Walk closer (smaller distance) and the angle needed for the same tower grows.</p>';
            if (!c) return;
            var bx = box(c, -4, d + 6, -2, H + 3, 280);
            api.plot(c, { x: bx.x, y: bx.y,
              segs: [{ x1: -4, y1: 0, x2: d + 6, y2: 0, col: '#0E3A8A', w: 1.6 }, { x1: d, y1: 0, x2: d, y2: H, col: '#0E3A8A', w: 5 }, { x1: 0, y1: 0, x2: 0, y2: e, col: '#0E3A8A', w: 3 },
                { x1: 0, y1: e, x2: d, y2: e, col: '#5A6278', w: 1.2, dash: [6, 4] }, { x1: 0, y1: e, x2: d, y2: H, col: '#FF6B0A', w: 2.4 }],
              pts: [{ x: 0, y: e, label: 'eye, ' + t + '°', col: '#FF6B0A' }, { x: d, y: H, label: 'top' }, { x: d, y: 0, label: 'foot' }] });
            return;
          }
          var t2 = S.dp, Hh = S.H, tv2 = Math.tan(t2 * Math.PI / 180), dd = Hh / tv2;
          out.innerHTML = '<div class="oc-eq">$\\tan ' + dg(t2) + ' = \\frac{' + Hh + '}{d}$, so $d = \\frac{' + Hh + '}{\\tan ' + dg(t2) + '}' + (std(t2) ? ' = ' + qtex(qmul(Q(Hh), CQ[t2])) : ' \\approx \\frac{' + Hh + '}{' + api.num(tv2, 4) + '}') + ' \\approx ' + api.num(dd, 2) + '$ m</div>' +
            '<p style="color:var(--ink);margin:8px 0 0">The boat is about <b>' + api.num(dd, 2) + ' m</b> from the foot of the lighthouse. The angle of depression at the top equals the angle of elevation at the boat, because the horizontal at the top is parallel to the sea.</p>' +
            '<p class="oc-small">A bigger angle of depression means the boat is closer. At 45° the distance equals the height.</p>';
          if (!c) return;
          var bx2 = box(c, -6, dd + 8, -2, Hh + 4, 280);
          api.plot(c, { x: bx2.x, y: bx2.y,
            segs: [{ x1: -6, y1: 0, x2: dd + 8, y2: 0, col: '#0E3A8A', w: 1.6 }, { x1: 0, y1: 0, x2: 0, y2: Hh, col: '#0E3A8A', w: 6 }, { x1: 0, y1: Hh, x2: dd + 8, y2: Hh, col: '#5A6278', w: 1.2, dash: [6, 4] }, { x1: 0, y1: Hh, x2: dd, y2: 0, col: '#FF6B0A', w: 2.4 }],
            pts: [{ x: 0, y: Hh, label: 'top, ' + t2 + '° below the horizontal', col: '#FF6B0A' }, { x: dd, y: 0, label: 'boat' }] });
        },
        act: function (a, S) { if (a.indexOf('m:') === 0) S.m = a.slice(2); }
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The value of $\\dfrac{\\sin 27^{\\circ}}{\\cos 63^{\\circ}}$ is', o: ['$0$', '$1$', '$\\tan 27^{\\circ}$', '$\\frac{1}{2}$'], a: 1, why: '$\\cos 63^{\\circ} = \\cos(90^{\\circ} - 27^{\\circ}) = \\sin 27^{\\circ}$, so the fraction is 1.', topic: 'recall' },
      { t: 'MCQ', q: 'Which of these is not defined?', o: ['$\\cot 90^{\\circ}$', '$\\sec 0^{\\circ}$', '$\\tan 90^{\\circ}$', '$\\sin 90^{\\circ}$'], a: 2, why: '$\\tan 90^{\\circ} = \\frac{\\sin 90^{\\circ}}{\\cos 90^{\\circ}} = \\frac{1}{0}$, which is not defined. The others are 0, 1 and 1.', topic: 'recall' },
      { t: 'MCQ', q: 'If $\\sin(\\theta + 20^{\\circ}) = \\cos 30^{\\circ}$ and $\\theta + 20^{\\circ}$ is acute, then θ is', o: ['$10^{\\circ}$', '$20^{\\circ}$', '$50^{\\circ}$', '$40^{\\circ}$'], a: 3, why: '$\\cos 30^{\\circ} = \\sin 60^{\\circ}$, so $\\theta + 20^{\\circ} = 60^{\\circ}$ and $\\theta = 40^{\\circ}$.', topic: 'recall' },
      { t: 'MCQ', q: '$2\\sin 30^{\\circ}\\cos 30^{\\circ}$ is equal to', o: ['$\\sin 60^{\\circ}$', '$\\cos 60^{\\circ}$', '$\\tan 60^{\\circ}$', '$\\sin 30^{\\circ}$'], a: 0, why: '$2 \\times \\frac{1}{2} \\times \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{2} = \\sin 60^{\\circ}$.', topic: 'recall' },
      { t: 'MCQ', q: '$\\sin^{2}\\theta + \\dfrac{1}{1 + \\tan^{2}\\theta}$ is equal to', o: ['$\\cos^{2}\\theta$', '$\\tan^{2}\\theta$', '$1$', '$\\sec^{2}\\theta$'], a: 2, why: '$\\frac{1}{1 + \\tan^{2}\\theta} = \\frac{1}{\\sec^{2}\\theta} = \\cos^{2}\\theta$, so the sum is $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$.', topic: 'ident' },
      { t: 'MCQ', q: '$9\\tan^{2}\\theta - 9\\sec^{2}\\theta$ is equal to', o: ['$1$', '$9$', '$0$', '$-9$'], a: 3, why: '$9(\\tan^{2}\\theta - \\sec^{2}\\theta) = 9 \\times (-1) = -9$, since $\\sec^{2}\\theta - \\tan^{2}\\theta = 1$.', topic: 'ident' },
      { t: 'MCQ', q: '$(1 + \\tan^{2}\\theta)(1 - \\sin\\theta)(1 + \\sin\\theta)$ is equal to', o: ['$1$', '$\\sec^{2}\\theta$', '$\\sin^{2}\\theta$', '$0$'], a: 0, why: '$(1 - \\sin\\theta)(1 + \\sin\\theta) = \\cos^{2}\\theta$ and $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$, so the product is $\\sec^{2}\\theta\\cos^{2}\\theta = 1$.', topic: 'ident' },
      { t: 'MCQ', q: 'If $' + CSC + '\\theta + \\cot\\theta = 5$, then $' + CSC + '\\theta - \\cot\\theta$ is', o: ['$5$', '$-5$', '$\\frac{1}{5}$', '$\\frac{24}{5}$'], a: 2, why: '$(' + CSC + '\\theta + \\cot\\theta)(' + CSC + '\\theta - \\cot\\theta) = ' + CSC + '^{2}\\theta - \\cot^{2}\\theta = 1$, so the difference is $\\frac{1}{5}$.', topic: 'ident' },
      { t: 'MCQ', q: 'If $x = 2\\sec\\theta$ and $y = 2\\tan\\theta$, then $x^{2} - y^{2}$ is', o: ['$2$', '$4$', '$0$', '$8$'], a: 1, why: '$x^{2} - y^{2} = 4\\sec^{2}\\theta - 4\\tan^{2}\\theta = 4(\\sec^{2}\\theta - \\tan^{2}\\theta) = 4$.', topic: 'ident' },
      { t: 'MCQ', q: 'If $\\cos\\theta = \\frac{12}{13}$ and θ is acute, then $\\tan\\theta$ is', o: ['$\\frac{5}{13}$', '$\\frac{12}{5}$', '$\\frac{13}{5}$', '$\\frac{5}{12}$'], a: 3, why: '$\\sin\\theta = \\sqrt{1 - \\frac{144}{169}} = \\frac{5}{13}$, so $\\tan\\theta = \\frac{5/13}{12/13} = \\frac{5}{12}$. Option (a) is $\\sin\\theta$.', topic: 'ident' },
      { t: 'MCQ', q: 'The value of $\\sin^{2} 20^{\\circ} + \\sin^{2} 70^{\\circ} + \\tan^{2} 32^{\\circ} - \\sec^{2} 32^{\\circ}$ is', o: ['$0$', '$1$', '$2$', '$-1$'], a: 0, why: '$\\sin 70^{\\circ} = \\cos 20^{\\circ}$, so the first two terms give $\\sin^{2} 20^{\\circ} + \\cos^{2} 20^{\\circ} = 1$; and $\\tan^{2} 32^{\\circ} - \\sec^{2} 32^{\\circ} = -1$. Total $1 - 1 = 0$.', topic: 'ident' },
      { t: 'MCQ', q: '$\\dfrac{\\cos\\theta}{1 - \\sin\\theta} - \\dfrac{\\cos\\theta}{1 + \\sin\\theta}$ is equal to', o: ['$2\\sec\\theta$', '$2\\tan\\theta$', '$2\\cot\\theta$', '$0$'], a: 1, why: 'Over the common denominator $1 - \\sin^{2}\\theta = \\cos^{2}\\theta$, the numerator is $\\cos\\theta(1 + \\sin\\theta) - \\cos\\theta(1 - \\sin\\theta) = 2\\sin\\theta\\cos\\theta$. So the value is $\\frac{2\\sin\\theta\\cos\\theta}{\\cos^{2}\\theta} = 2\\tan\\theta$.', topic: 'prove' },
      { t: 'MCQ', q: '$\\sec^{4}\\theta - \\sec^{2}\\theta$ is equal to', o: ['$\\tan^{4}\\theta - \\tan^{2}\\theta$', '$\\tan^{4}\\theta + \\tan^{2}\\theta$', '$\\sec^{2}\\theta$', '$1$'], a: 1, why: '$\\sec^{2}\\theta(\\sec^{2}\\theta - 1) = (1 + \\tan^{2}\\theta)\\tan^{2}\\theta = \\tan^{2}\\theta + \\tan^{4}\\theta$.', topic: 'prove' },
      { t: 'MCQ', q: 'A tower is $12\\sqrt{3}$ m high. The angle of elevation of its top from a point 36 m from its foot on level ground is', o: ['$60^{\\circ}$', '$45^{\\circ}$', '$30^{\\circ}$', '$90^{\\circ}$'], a: 2, why: '$\\tan\\theta = \\frac{12\\sqrt{3}}{36} = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}}$, so $\\theta = 30^{\\circ}$.', topic: 'elev' },
      { t: 'MCQ', q: 'A ladder 10 m long rests against a wall and makes an angle of 60° with the level ground. The top of the ladder is at a height of', o: ['$5$ m', '$5\\sqrt{3}$ m', '$10\\sqrt{3}$ m', '$\\frac{10}{\\sqrt{3}}$ m'], a: 1, why: 'The ladder is the hypotenuse: height $= 10\\sin 60^{\\circ} = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}$ m.', topic: 'elev' },
      { t: 'MCQ', q: 'The ratio of the height of a pole to the length of its shadow is $\\sqrt{3} : 1$. The angle of elevation of the sun is', o: ['$30^{\\circ}$', '$45^{\\circ}$', '$60^{\\circ}$', '$90^{\\circ}$'], a: 2, why: '$\\tan\\theta = \\frac{\\text{height}}{\\text{shadow}} = \\sqrt{3}$, so $\\theta = 60^{\\circ}$.', topic: 'elev' },
      { t: 'MCQ', q: 'From the top of a cliff 30 m high, the angle of depression of a boat is 45°. The distance of the boat from the foot of the cliff is', o: ['$30\\sqrt{3}$ m', '$15$ m', '$10\\sqrt{3}$ m', '$30$ m'], a: 3, why: '$\\tan 45^{\\circ} = \\frac{30}{d} = 1$, so $d = 30$ m. At 45° the distance equals the height.', topic: 'depr' },
      { t: 'MCQ', q: 'From a boat, the angle of elevation of the top of a cliff is 35°. The angle of depression of the boat from the top of the cliff is', o: ['$35^{\\circ}$', '$55^{\\circ}$', '$70^{\\circ}$', '$145^{\\circ}$'], a: 0, why: 'The horizontal at the top is parallel to the level sea, so the two angles are alternate angles and equal: 35°.', topic: 'depr' },
      { t: 'MCQ', q: 'A pole is 15 m high. As the angle of elevation of the sun rises from 30° to 60°, its shadow becomes shorter by', o: ['$10\\sqrt{3}$ m', '$15\\sqrt{3}$ m', '$5\\sqrt{3}$ m', '$30$ m'], a: 0, why: 'Shadow at 30°: $15\\sqrt{3}$ m. Shadow at 60°: $\\frac{15}{\\sqrt{3}} = 5\\sqrt{3}$ m. Difference: $10\\sqrt{3}$ m.', topic: 'two' },
      { t: 'MCQ', q: 'From the top of a building 10 m high, the angle of elevation of the top of a tower is 60° and the angle of depression of its foot is 30°. The height of the tower is', o: ['$20$ m', '$10\\sqrt{3}$ m', '$30$ m', '$40$ m'], a: 3, why: 'Distance $= \\frac{10}{\\tan 30^{\\circ}} = 10\\sqrt{3}$ m; part above eye level $= 10\\sqrt{3} \\times \\sqrt{3} = 30$ m; tower $= 30 + 10 = 40$ m.', topic: 'both' },
      { t: 'SA', m: 2, q: 'Evaluate: $\\dfrac{\\tan 65^{\\circ}}{\\cot 25^{\\circ}} + \\dfrac{\\cos 17^{\\circ}}{\\sin 73^{\\circ}} - 4\\sin^{2} 30^{\\circ}$.', sol: '<p>$\\cot 25^{\\circ} = \\cot(90^{\\circ} - 65^{\\circ}) = \\tan 65^{\\circ}$, so $\\frac{\\tan 65^{\\circ}}{\\cot 25^{\\circ}} = 1$.</p><p>$\\sin 73^{\\circ} = \\sin(90^{\\circ} - 17^{\\circ}) = \\cos 17^{\\circ}$, so $\\frac{\\cos 17^{\\circ}}{\\sin 73^{\\circ}} = 1$.</p><p>$4\\sin^{2} 30^{\\circ} = 4 \\times \\frac{1}{4} = 1$.</p><p>Value $= 1 + 1 - 1 = 1$.</p>', topic: 'recall' },
      { t: 'SA', m: 2, q: 'If $\\sin\\theta = \\frac{8}{17}$ and θ is acute, find $\\cos\\theta$ and $\\tan\\theta$ using an identity.', sol: '<p>$\\cos^{2}\\theta = 1 - \\sin^{2}\\theta = 1 - \\frac{64}{289} = \\frac{225}{289}$, so $\\cos\\theta = \\frac{15}{17}$ (positive, since θ is acute).</p><p>$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{8/17}{15/17} = \\frac{8}{15}$.</p>', topic: 'ident' },
      { t: 'SA', m: 2, q: 'Prove that $\\cot\\theta + \\tan\\theta = \\sec\\theta\\,' + CSC + '\\theta$.', sol: '<p>LHS $= \\dfrac{\\cos\\theta}{\\sin\\theta} + \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{\\cos^{2}\\theta + \\sin^{2}\\theta}{\\sin\\theta\\cos\\theta}$</p><p>$= \\dfrac{1}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\cos\\theta} \\times \\dfrac{1}{\\sin\\theta} = \\sec\\theta\\,' + CSC + '\\theta = $ RHS. Hence proved.</p>', topic: 'prove' },
      { t: 'SA', m: 2, q: 'Prove that $\\dfrac{1}{1 + \\sin\\theta} + \\dfrac{1}{1 - \\sin\\theta} = 2\\sec^{2}\\theta$.', sol: '<p>LHS $= \\dfrac{(1 - \\sin\\theta) + (1 + \\sin\\theta)}{(1 + \\sin\\theta)(1 - \\sin\\theta)} = \\dfrac{2}{1 - \\sin^{2}\\theta}$</p><p>$= \\dfrac{2}{\\cos^{2}\\theta} = 2\\sec^{2}\\theta = $ RHS. Hence proved.</p>', topic: 'prove' },
      { t: 'SA', m: 2, q: 'A kite is flying on a string 120 m long. The string is straight and makes an angle of 30° with the level ground. Find the height of the kite.', sol: '<p>Let K be the kite, A the point where the string is held on the ground, and B the point on the ground just below K. AK = 120 m is the hypotenuse and $\\angle KAB = 30^{\\circ}$.</p><p>$\\sin 30^{\\circ} = \\frac{KB}{AK}$, so $\\frac{1}{2} = \\frac{KB}{120}$ and $KB = 60$ m.</p><p>The kite is <b>60 m</b> high.</p>', topic: 'elev' },
      { t: 'SA', m: 2, q: 'From the top of a lighthouse 50 m high, the angle of depression of a ship is 60°. How far is the ship from the foot of the lighthouse? (Take $\\sqrt{3} = 1.732$.)', sol: '<p>Let OB = 50 m be the lighthouse and P the ship. Then $\\angle OPB = 60^{\\circ}$ (alternate angles).</p><p>$\\tan 60^{\\circ} = \\frac{OB}{BP}$, so $\\sqrt{3} = \\frac{50}{BP}$ and $BP = \\frac{50}{\\sqrt{3}} = \\frac{50\\sqrt{3}}{3}$.</p><p>$BP = \\frac{50 \\times 1.732}{3} = \\frac{86.6}{3} = 28.87$ m.</p>', topic: 'depr' },
      { t: 'SA', m: 5, q: 'Prove that $\\dfrac{\\sin^{3}\\theta + \\cos^{3}\\theta}{\\sin\\theta + \\cos\\theta} + \\dfrac{\\sin^{3}\\theta - \\cos^{3}\\theta}{\\sin\\theta - \\cos\\theta} = 2$, where $\\theta \\neq 45^{\\circ}$.', sol: '<p>Use $a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})$ and $a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})$, with $a = \\sin\\theta$, $b = \\cos\\theta$.</p><p>First term $= \\dfrac{(\\sin\\theta + \\cos\\theta)(\\sin^{2}\\theta - \\sin\\theta\\cos\\theta + \\cos^{2}\\theta)}{\\sin\\theta + \\cos\\theta} = 1 - \\sin\\theta\\cos\\theta$ (using $\\sin^{2}\\theta + \\cos^{2}\\theta = 1$).</p><p>Second term $= \\dfrac{(\\sin\\theta - \\cos\\theta)(\\sin^{2}\\theta + \\sin\\theta\\cos\\theta + \\cos^{2}\\theta)}{\\sin\\theta - \\cos\\theta} = 1 + \\sin\\theta\\cos\\theta$. (We may cancel $\\sin\\theta - \\cos\\theta$ because it is not zero when $\\theta \\neq 45^{\\circ}$.)</p><p>LHS $= (1 - \\sin\\theta\\cos\\theta) + (1 + \\sin\\theta\\cos\\theta) = 2 = $ RHS. Hence proved.</p>', topic: 'prove' },
      { t: 'SA', m: 5, q: 'If $\\cot\\theta + \\cos\\theta = p$ and $\\cot\\theta - \\cos\\theta = q$, prove that $p^{2} - q^{2} = 4\\sqrt{pq}$.', sol: '<p><b>LHS:</b> $p^{2} - q^{2} = (p + q)(p - q) = (2\\cot\\theta)(2\\cos\\theta) = 4\\cot\\theta\\cos\\theta$.</p><p><b>RHS:</b> $pq = \\cot^{2}\\theta - \\cos^{2}\\theta = \\dfrac{\\cos^{2}\\theta}{\\sin^{2}\\theta} - \\cos^{2}\\theta = \\cos^{2}\\theta\\left(\\dfrac{1 - \\sin^{2}\\theta}{\\sin^{2}\\theta}\\right) = \\cos^{2}\\theta \\times \\dfrac{\\cos^{2}\\theta}{\\sin^{2}\\theta} = \\cot^{2}\\theta\\cos^{2}\\theta$.</p><p>So $4\\sqrt{pq} = 4\\cot\\theta\\cos\\theta$ (both are positive for an acute angle).</p><p>Both sides equal $4\\cot\\theta\\cos\\theta$, so $p^{2} - q^{2} = 4\\sqrt{pq}$. Hence proved.</p>', topic: 'ident' },
      { t: 'SA', m: 5, q: 'Prove that $\\dfrac{\\cot\\theta + ' + CSC + '\\theta - 1}{\\cot\\theta - ' + CSC + '\\theta + 1} = \\dfrac{1 + \\cos\\theta}{\\sin\\theta}$.', sol: '<p>LHS $= \\dfrac{(\\cot\\theta + ' + CSC + '\\theta) - 1}{\\cot\\theta - ' + CSC + '\\theta + 1}$. Write $1 = ' + CSC + '^{2}\\theta - \\cot^{2}\\theta$ in the numerator:</p><p>Numerator $= (' + CSC + '\\theta + \\cot\\theta) - (' + CSC + '\\theta + \\cot\\theta)(' + CSC + '\\theta - \\cot\\theta) = (' + CSC + '\\theta + \\cot\\theta)(1 - ' + CSC + '\\theta + \\cot\\theta)$.</p><p>The denominator $\\cot\\theta - ' + CSC + '\\theta + 1$ equals $1 - ' + CSC + '\\theta + \\cot\\theta$, so it cancels:</p><p>LHS $= ' + CSC + '\\theta + \\cot\\theta = \\dfrac{1}{\\sin\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{1 + \\cos\\theta}{\\sin\\theta} = $ RHS. Hence proved.</p>', topic: 'prove' },
      { t: 'SA', m: 5, q: 'From a point on level ground, the angle of elevation of the top of a tower is 30°. On walking 40 m towards the tower, the angle of elevation becomes 45°. Find the height of the tower. (Take $\\sqrt{3} = 1.732$.)', sol: '<p>Let AB = h m be the tower, D the first point and C the point after walking, with CD = 40 m and BC = x m. (Draw the figure: two lines of sight from D and C to A.)</p><p>In right $\\triangle ABC$: $\\tan 45^{\\circ} = \\frac{h}{x}$, so $h = x$. ... (1)</p><p>In right $\\triangle ABD$: $\\tan 30^{\\circ} = \\frac{h}{x + 40}$, so $x + 40 = \\sqrt{3}h$. ... (2)</p><p>Put (1) in (2): $h + 40 = \\sqrt{3}h$, so $h(\\sqrt{3} - 1) = 40$ and $h = \\dfrac{40}{\\sqrt{3} - 1} \\times \\dfrac{\\sqrt{3} + 1}{\\sqrt{3} + 1} = \\dfrac{40(\\sqrt{3} + 1)}{2} = 20(\\sqrt{3} + 1)$.</p><p>$h = 20 \\times 2.732 = 54.64$ m. The tower is about <b>54.64 m</b> high.</p>', topic: 'two' },
      { t: 'SA', m: 5, q: 'From the top of a building 9 m high, the angle of elevation of the top of a tower is 45° and the angle of depression of the foot of the tower is 30°. Find the height of the tower and the distance between the building and the tower. (Take $\\sqrt{3} = 1.732$.)', sol: '<p>Let E be the top of the building, AB the tower and C the point on AB level with E. Then CB = 9 m; let EC = d m.</p><p>Depression of B: $\\tan 30^{\\circ} = \\frac{CB}{EC}$, so $\\frac{1}{\\sqrt{3}} = \\frac{9}{d}$ and $d = 9\\sqrt{3}$ m.</p><p>Elevation of A: $\\tan 45^{\\circ} = \\frac{AC}{EC}$, so $AC = d = 9\\sqrt{3}$ m.</p><p>Height of the tower $= AC + CB = 9\\sqrt{3} + 9 = 9(\\sqrt{3} + 1) = 9 \\times 2.732 = 24.59$ m.</p><p>Distance between them $= 9\\sqrt{3} = 9 \\times 1.732 = 15.59$ m.</p>', topic: 'both' },
      { t: 'SA', m: 5, q: 'Two ships are on opposite sides of a lighthouse 60 m high, in line with its foot. The angles of depression of the ships from the top of the lighthouse are 30° and 45°. Find the distance between the ships. (Take $\\sqrt{3} = 1.732$.)', sol: '<p>Let OB = 60 m be the lighthouse, P the ship seen at 30° and Q the ship seen at 45°, on opposite sides of B. By alternate angles, $\\angle OPB = 30^{\\circ}$ and $\\angle OQB = 45^{\\circ}$.</p><p>In $\\triangle OBP$: $\\tan 30^{\\circ} = \\frac{60}{BP}$, so $BP = 60\\sqrt{3}$ m.</p><p>In $\\triangle OBQ$: $\\tan 45^{\\circ} = \\frac{60}{BQ}$, so $BQ = 60$ m.</p><p>The ships are on opposite sides, so $PQ = BP + BQ = 60\\sqrt{3} + 60 = 60(\\sqrt{3} + 1) = 60 \\times 2.732 = 163.92$ m.</p>', topic: 'depr' },
      { t: 'SA', m: 5, q: 'A person on the bank of a river sees the top of a tree directly opposite, on the other bank, at an angle of elevation of 53°. After walking 15 m straight back from the bank, the angle of elevation is 37°. Find the height of the tree and the width of the river. (Use $\\tan 53^{\\circ} = 1.3270$ and $\\tan 37^{\\circ} = 0.7536$.)', sol: '<p>Let AB = h m be the tree, C the first position on the bank with BC = w m (the width), and D the second position, with CD = 15 m.</p><p>In $\\triangle ABC$: $\\tan 53^{\\circ} = \\frac{h}{w}$, so $h = 1.3270w$. ... (1)</p><p>In $\\triangle ABD$: $\\tan 37^{\\circ} = \\frac{h}{w + 15}$, so $h = 0.7536(w + 15)$. ... (2)</p><p>From (1) and (2): $1.3270w = 0.7536w + 11.304$, so $0.5734w = 11.304$ and $w = \\frac{11.304}{0.5734} = 19.71$ m.</p><p>$h = 1.3270 \\times 19.714 = 26.16$ m.</p><p>The river is about <b>19.71 m</b> wide and the tree is about <b>26.16 m</b> high.</p>', topic: 'two' }
    ],
    cards: [
      ['$\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$ in a right triangle?', 'Opposite/hypotenuse, adjacent/hypotenuse, opposite/adjacent.'],
      ['$\\sin(90^{\\circ} - \\theta) = ?$', '$\\cos\\theta$.'],
      ['$\\tan(90^{\\circ} - \\theta) = ?$', '$\\cot\\theta$.'],
      ['$\\sec(90^{\\circ} - \\theta) = ?$', '$' + CSC + '\\theta$.'],
      ['Sine at 0°, 30°, 45°, 60°, 90°?', '$0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1$.'],
      ['Tangent at 0°, 30°, 45°, 60°, 90°?', '$0, \\frac{1}{\\sqrt{3}}, 1, \\sqrt{3}$, not defined.'],
      ['Which ratios are not defined at 0° and 90°?', '$\\cot 0^{\\circ}$, $' + CSC + ' 0^{\\circ}$, $\\tan 90^{\\circ}$, $\\sec 90^{\\circ}$.'],
      ['$\\sin^{2}\\theta + \\cos^{2}\\theta = ?$', '1, for every θ.'],
      ['$\\sec^{2}\\theta - \\tan^{2}\\theta = ?$', '1.'],
      ['$' + CSC + '^{2}\\theta - \\cot^{2}\\theta = ?$', '1.'],
      ['If $\\sec\\theta + \\tan\\theta = p$, then $\\sec\\theta - \\tan\\theta = ?$', '$\\frac{1}{p}$.'],
      ['First move when an identity proof is stuck?', 'Write every ratio in terms of $\\sin\\theta$ and $\\cos\\theta$.'],
      ['What is the angle of elevation?', 'The angle between the line of sight and the horizontal, when the object is above eye level.'],
      ['What is the angle of depression?', 'The angle between the horizontal and the line of sight, when the object is below eye level.'],
      ['Why is the angle of depression equal to the angle of elevation?', 'They are alternate angles: the horizontal at the eye is parallel to the level ground.'],
      ['Height or distance: which ratio?', 'tan. Use sin or cos only when a slanting length (ladder, string) is given or asked.'],
      ['Value of $\\sqrt{3}$ used in Unit 6?', '1.732, as in the textbook.'],
      ['Elevation 60° of the top, depression 30° of the foot, from a building of height h?', 'The tower is 4h high.']
    ],
    exam: {
      intro: 'The Tamil Nadu board publishes no marks for each unit, so prepare all of Unit 6. In recent papers it gives one-mark questions on values, complementary angles, identities and simple heights; a two-mark identity proof or one-triangle height problem; and five-mark questions with longer identities and two-triangle heights-and-distances problems. Both kinds of long question reward a neat figure and clear, numbered steps.',
      steps: ['Write the table of values in your rough work before you start the trigonometry questions.', 'For an identity, start from the harder side, write one change per line, name the identity you use, and end with “= RHS. Hence proved.”', 'For a heights problem, draw the figure first: horizontal line, vertical object, line of sight, right angle and the given angle at the right place.', 'Write one tan equation for each triangle, number them (1) and (2), and solve them together.', 'Give the exact answer in surd form, rationalise, then substitute $\\sqrt{3} = 1.732$ (or the table value given) and write the unit.'],
      present: ['Label every point of the figure (A, B, C, P) and mark the known lengths and angles on it.', 'In proofs, write LHS at the start and RHS at the end; never cross-multiply.', 'Underline or box the final answer with its unit: “Height of the tower = 43.30 m”.'],
      traps: ['Squaring the angle instead of the value: $\\sin^{2} 30^{\\circ} = \\frac{1}{4}$.', 'Drawing the angle of depression from the vertical instead of the horizontal.', 'Forgetting the observer’s eye height or the building’s height in the final total.', 'Using $\\frac{1}{\\sqrt{3}} = 1.732$: it is about 0.577; rationalise first.'],
      plan: [['Day 1', 'Ratios, values and complementary angles: the first lab and the first two worked examples, then the three identities and finding ratios from one.'], ['Day 2', 'Proving identities: the four moves, the order lab, and every worked proof written out without looking.'], ['Day 3', 'Heights and distances with one triangle: elevation, depression, eye height and table values in the one-triangle lab and the explorer.'], ['Day 4', 'Two-triangle problems and elevation with depression in the two-triangle lab, then all the practice questions and the memory cards.']]
    }
  };
})();
