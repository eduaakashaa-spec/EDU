/* Maths Studio (Class 10), Chapter 8: Introduction to Trigonometry. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 8; CBSE 2026-27 Unit V, Trigonometry (12 marks, shared with Chapter 9). */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); return b ? gcd(b, a % b) : a; }
  /* TeX for the fraction n/d in lowest terms */
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function add(a, b) { var n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1], g = gcd(n, d) || 1; return [n / g, d / g]; }
  var CSC = '\\operatorname{cosec}';
  function tn(x) { return x === 'cosec' ? CSC : '\\' + x; }
  var RECIP = { sin: 'cosec', cosec: 'sin', cos: 'sec', sec: 'cos', tan: 'cot', cot: 'tan' };
  var NAMES = ['sin', 'cos', 'tan', 'cot', 'sec', 'cosec'];
  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
  /* sides of a right triangle ABC with the right angle at B, for the acute angle A: o = BC (opposite), j = AB (adjacent), h = AC (hypotenuse) */
  var SIDE = { o: 'BC', j: 'AB', h: 'AC' };
  var USES = { sin: ['o', 'h'], cos: ['j', 'h'], tan: ['o', 'j'], cot: ['j', 'o'], sec: ['h', 'j'], cosec: ['h', 'o'] };
  function triangle(R) { var t = R.pick(TRIPLES), sw = R.int(0, 1); return { o: sw ? t[0] : t[1], j: sw ? t[1] : t[0], h: t[2] }; }
  /* working that finds the missing side from the two sides a given ratio uses */
  function missing(s, gv) {
    var u = USES[gv], miss = ['o', 'j', 'h'].filter(function (k) { return u.indexOf(k) < 0; })[0];
    var line = 'Draw $\\triangle ABC$ with $\\angle B = 90^{\\circ}$. Then $' + tn(gv) + ' A = \\frac{' + SIDE[u[0]] + '}{' + SIDE[u[1]] + '} = ' + fr(s[u[0]], s[u[1]]) + '$, so take $' + SIDE[u[0]] + ' = ' + s[u[0]] + 'k$ and $' + SIDE[u[1]] + ' = ' + s[u[1]] + 'k$. ';
    if (miss === 'h') line += 'By Pythagoras, $AC = \\sqrt{(' + s.o + 'k)^{2} + (' + s.j + 'k)^{2}} = \\sqrt{' + (s.o * s.o + s.j * s.j) + 'k^{2}} = ' + s.h + 'k$.';
    else { var other = miss === 'o' ? 'j' : 'o'; line += 'By Pythagoras, $' + SIDE[miss] + ' = \\sqrt{AC^{2} - ' + SIDE[other] + '^{2}} = \\sqrt{(' + s.h + 'k)^{2} - (' + s[other] + 'k)^{2}} = \\sqrt{' + (s.h * s.h - s[other] * s[other]) + 'k^{2}} = ' + s[miss] + 'k$.'; }
    return line;
  }
  function givenText(R, s, gv, v) {
    var u = USES[gv], n = s[u[0]], d = s[u[1]];
    return R.int(0, 1) ? '$' + tn(gv) + ' ' + v + ' = ' + fr(n, d) + '$' : '$' + d + ' ' + tn(gv) + ' ' + v + ' = ' + n + '$';
  }
  /* standard-angle terms: [TeX, value of the ratio before squaring, squared?, numerator, denominator] */
  var TERMS = [
    ['\\sin 30^{\\circ}', '\\frac{1}{2}', 0, 1, 2], ['\\cos 60^{\\circ}', '\\frac{1}{2}', 0, 1, 2], ['\\tan 45^{\\circ}', '1', 0, 1, 1],
    ['\\sec 60^{\\circ}', '2', 0, 2, 1], [CSC + ' 30^{\\circ}', '2', 0, 2, 1], ['\\sin 90^{\\circ}', '1', 0, 1, 1], ['\\cos 0^{\\circ}', '1', 0, 1, 1],
    ['\\cos 90^{\\circ}', '0', 0, 0, 1], ['\\cot 45^{\\circ}', '1', 0, 1, 1],
    ['\\sin^{2} 45^{\\circ}', '\\frac{1}{\\sqrt{2}}', 1, 1, 2], ['\\cos^{2} 30^{\\circ}', '\\frac{\\sqrt{3}}{2}', 1, 3, 4], ['\\sin^{2} 60^{\\circ}', '\\frac{\\sqrt{3}}{2}', 1, 3, 4],
    ['\\cos^{2} 60^{\\circ}', '\\frac{1}{2}', 1, 1, 4], ['\\sin^{2} 30^{\\circ}', '\\frac{1}{2}', 1, 1, 4], ['\\tan^{2} 60^{\\circ}', '\\sqrt{3}', 1, 3, 1],
    ['\\tan^{2} 30^{\\circ}', '\\frac{1}{\\sqrt{3}}', 1, 1, 3], ['\\cot^{2} 30^{\\circ}', '\\sqrt{3}', 1, 3, 1], ['\\sec^{2} 30^{\\circ}', '\\frac{2}{\\sqrt{3}}', 1, 4, 3],
    ['\\sec^{2} 45^{\\circ}', '\\sqrt{2}', 1, 2, 1], [CSC + '^{2} 45^{\\circ}', '\\sqrt{2}', 1, 2, 1], ['\\cot^{2} 60^{\\circ}', '\\frac{1}{\\sqrt{3}}', 1, 1, 3]
  ];
  /* exact values at the standard angles, as TeX */
  var VAL = {
    sin: { 0: '0', 30: '\\frac{1}{2}', 45: '\\frac{1}{\\sqrt{2}}', 60: '\\frac{\\sqrt{3}}{2}', 90: '1' },
    cos: { 0: '1', 30: '\\frac{\\sqrt{3}}{2}', 45: '\\frac{1}{\\sqrt{2}}', 60: '\\frac{1}{2}', 90: '0' },
    tan: { 0: '0', 30: '\\frac{1}{\\sqrt{3}}', 45: '1', 60: '\\sqrt{3}' }
  };
  /* equations c fn(X) = v whose solution is X = T */
  var EQ = {
    sin: { 30: ['2', '1'], 45: ['\\sqrt{2}', '1'], 60: ['2', '\\sqrt{3}'], 90: ['', '1'] },
    cos: { 30: ['2', '\\sqrt{3}'], 45: ['\\sqrt{2}', '1'], 60: ['2', '1'] },
    tan: { 30: ['\\sqrt{3}', '1'], 45: ['', '1'], 60: ['', '\\sqrt{3}'] }
  };
  /* n = s^2 m with m square-free */
  function rad(n) { var s = 1, m = n; for (var p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; s *= p; } return [s, m]; }

  window.MA10 = {
    id: 'ch8', name: 'Chapter 8 · Introduction to Trigonometry',
    lead: 'Trigonometry starts with one right-angled triangle and six ratios of its sides. In this chapter you learn what <b>sine, cosine and tangent</b> (and their reciprocals) mean for an acute angle, how one ratio gives you all the others, the exact values at <b>0°, 30°, 45°, 60° and 90°</b>, and three identities that grow out of Pythagoras, starting with $\\sin^{2} A + \\cos^{2} A = 1$. Unit V, Trigonometry, carries 12 marks shared with Chapter 9 (Some Applications of Trigonometry). From this chapter expect one-mark questions on values and identities, an assertion-reason, and a two- or three-mark identity proof or evaluation. Learn the table of values until you can write it in under a minute; almost every question leans on it.',
    path: [
      ['The six ratios', 'Draw a right triangle, mark an acute angle A, and label the side opposite, the side adjacent and the hypotenuse. Write the six ratios from memory, then use the triangle lab to see that they do not change when the triangle is enlarged.'],
      ['One ratio gives all', 'Practise finding every ratio from one: take the two given sides as multiples of k, find the third by Pythagoras, then read off what is asked.'],
      ['The table of values', 'Learn the values at 0°, 30°, 45°, 60° and 90°, and how they come from an equilateral triangle and an isosceles right triangle. Sort them in the values lab until you never miss one.'],
      ['Evaluate and find angles', 'Substitute values into expressions, square carefully, and solve equations such as $\\tan(A + B) = \\sqrt{3}$ for the angles.'],
      ['Identities', 'Derive the three identities from Pythagoras, then prove identities by changing everything to sine and cosine. Rebuild a proof in the order lab.'],
      ['Practise and revise', 'Do the practice questions, flip the memory cards, and look at how CBSE asked this chapter in the Exam weight tab.']
    ],
    cold: [
      ['$\\sin A = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos A = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$', 'For an acute angle A of a right triangle. $\\tan A = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac{\\sin A}{\\cos A}$.'],
      ['Reciprocals', '$' + CSC + ' A = \\frac{1}{\\sin A}$, $\\sec A = \\frac{1}{\\cos A}$, $\\cot A = \\frac{1}{\\tan A}$.'],
      ['$\\sin: 0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1$', 'The values of sine at 0°, 30°, 45°, 60°, 90°. Cosine has the same values in reverse order.'],
      ['$\\tan: 0, \\frac{1}{\\sqrt{3}}, 1, \\sqrt{3}$, not defined', 'The values of tangent at 0°, 30°, 45°, 60° and 90°.'],
      ['$\\sin^{2} A + \\cos^{2} A = 1$', 'For $0^{\\circ} \\le A \\le 90^{\\circ}$. Divide the Pythagoras relation by the hypotenuse squared.'],
      ['$1 + \\tan^{2} A = \\sec^{2} A$, $1 + \\cot^{2} A = ' + CSC + '^{2} A$', 'The other two identities, for the angles where the ratios are defined.']
    ],
    topics: [
      {
        id: 'ratios', icon: '📐', name: 'The six trigonometric ratios',
        idea: '<p>Take a triangle ABC with $\\angle B = 90^{\\circ}$ and look at the acute angle A. Relative to A, the side <b>BC is opposite</b>, the side <b>AB is adjacent</b> (next to A, not the hypotenuse) and <b>AC is the hypotenuse</b>, the longest side, opposite the right angle.</p><p>The six <b>trigonometric ratios</b> of angle A are:</p><ul><li>$\\sin A = \\frac{BC}{AC}$ (opposite over hypotenuse), $\\cos A = \\frac{AB}{AC}$ (adjacent over hypotenuse), $\\tan A = \\frac{BC}{AB}$ (opposite over adjacent).</li><li>Their reciprocals: $' + CSC + ' A = \\frac{AC}{BC}$, $\\sec A = \\frac{AC}{AB}$, $\\cot A = \\frac{AB}{BC}$.</li></ul><p>Also $\\tan A = \\frac{\\sin A}{\\cos A}$ and $\\cot A = \\frac{\\cos A}{\\sin A}$.</p><p>The ratios depend <b>only on the angle</b>, not on the size of the triangle: if you enlarge the triangle, every side is multiplied by the same number and the ratios stay the same (the triangles are similar). Because the hypotenuse is the longest side, for an acute angle $\\sin A$ and $\\cos A$ lie between 0 and 1, while $\\sec A$ and $' + CSC + ' A$ are greater than 1. Note that $\\sin A$ is one symbol: it is not “sin times A”.</p>',
        fig: '<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><polygon points="60,240 380,240 380,60" fill="#eef2fb" stroke="#0E3A8A" stroke-width="2"/><polyline points="362,240 362,222 380,222" fill="none" stroke="#0E3A8A" stroke-width="1.6"/><path d="M 110 240 A 50 50 0 0 0 103.6 215.5" fill="none" stroke="#FF6B0A" stroke-width="2.2"/><text x="116" y="230" fill="#FF6B0A" font-weight="700">A</text><g font-weight="700" fill="#0E3A8A"><text x="42" y="258">A</text><text x="386" y="258">B</text><text x="386" y="56">C</text></g><text x="220" y="262" text-anchor="middle" fill="#0E3A8A">AB: adjacent to A</text><text x="392" y="150" fill="#0E3A8A">BC:</text><text x="392" y="168" fill="#0E3A8A">opposite A</text><text x="160" y="170" fill="#FF6B0A" font-weight="700" transform="rotate(-29.4 160 170)">AC: hypotenuse</text><text x="20" y="28" fill="#5b6785" font-size="13">sin A = BC/AC, cos A = AB/AC, tan A = BC/AB</text></svg>',
        cap: 'Triangle ABC with the right angle at B. For angle A, BC is opposite, AB is adjacent and AC is the hypotenuse. For angle C the roles of AB and BC swap.',
        f: [['$\\sin A = \\frac{BC}{AC}$', 'opposite over hypotenuse'], ['$\\cos A = \\frac{AB}{AC}$', 'adjacent over hypotenuse'], ['$\\tan A = \\frac{BC}{AB} = \\frac{\\sin A}{\\cos A}$', 'opposite over adjacent'], ['$' + CSC + ' A = \\frac{1}{\\sin A}$, $\\sec A = \\frac{1}{\\cos A}$, $\\cot A = \\frac{1}{\\tan A}$', 'the three reciprocal ratios'], ['$0 \\lt \\sin A \\lt 1$ and $0 \\lt \\cos A \\lt 1$', 'for an acute angle, since the hypotenuse is the longest side'], ['Same angle, same ratios', 'enlarging the triangle does not change any ratio']],
        ex: [
          ['In $\\triangle ABC$, right-angled at B, $AB = 24$ cm and $BC = 7$ cm. Find $\\sin A$, $\\cos A$, $\\sin C$ and $\\cos C$.', '<p>By Pythagoras, $AC^{2} = AB^{2} + BC^{2} = 576 + 49 = 625$, so $AC = 25$ cm.</p><p>For angle A: opposite is BC, adjacent is AB. $\\sin A = \\frac{BC}{AC} = \\frac{7}{25}$ and $\\cos A = \\frac{AB}{AC} = \\frac{24}{25}$.</p><p>For angle C: opposite is AB, adjacent is BC. $\\sin C = \\frac{AB}{AC} = \\frac{24}{25}$ and $\\cos C = \\frac{BC}{AC} = \\frac{7}{25}$.</p><p><b>Check:</b> $\\left(\\frac{7}{25}\\right)^{2} + \\left(\\frac{24}{25}\\right)^{2} = \\frac{49 + 576}{625} = 1$ ✓</p>'],
          ['In $\\triangle PQR$, right-angled at Q, $PR + QR = 25$ cm and $PQ = 5$ cm. Find $\\sin P$, $\\cos P$ and $\\tan P$.', '<p>Let $QR = x$ cm. Then $PR = (25 - x)$ cm, and by Pythagoras $PR^{2} = PQ^{2} + QR^{2}$:</p><p>$(25 - x)^{2} = 25 + x^{2}$, so $625 - 50x + x^{2} = 25 + x^{2}$, giving $50x = 600$ and $x = 12$.</p><p>So $QR = 12$ cm and $PR = 13$ cm. For angle P, the opposite side is QR and the adjacent side is PQ:</p><p>$\\sin P = \\frac{12}{13}$, $\\cos P = \\frac{5}{13}$, $\\tan P = \\frac{12}{5}$.</p>']
        ],
        rules: [['Name the sides from the angle you are working with.', 'The side opposite A is adjacent to C. When the question switches to angle C, relabel before writing any ratio.'], ['The hypotenuse is never the “adjacent” side.', 'Adjacent means the side next to the angle that is not the hypotenuse.']],
        hooks: [['“Pandit Badri Prasad, Har Har Bole”', 'Perpendicular, Base, Hypotenuse: $\\sin = \\frac{P}{H}$, $\\cos = \\frac{B}{H}$, $\\tan = \\frac{P}{B}$ (P, B, P on top; H, H, B below).'], ['“Flip for the co-ratios”', 'cosec flips sin, sec flips cos, cot flips tan.']],
        mist: ['Writing $\\sin A = \\frac{AB}{AC}$ (that is $\\cos A$): mixing up opposite and adjacent.', 'Reading $\\sin A$ as “sin × A” and cancelling the A.', 'Thinking the ratios change when the triangle is made bigger.', 'Pairing sec with sin and cosec with cos.'],
        board: 'One-mark multiple-choice questions give two sides of a right triangle and ask for a ratio, or ask which value a sine or cosine can never take. A two-mark question may give a relation between sides (like $PR + QR = 25$) and ask for the ratios.',
        ask: ['MCQ', '2 marks'],
        lab: 'tri'
      },
      {
        id: 'fromone', icon: '🔁', name: 'Finding all ratios from one',
        idea: '<p>If you know one ratio of an acute angle, you can find all the others. Suppose $\\tan A = \\frac{3}{4}$. Then $\\frac{BC}{AB} = \\frac{3}{4}$, so the sides are in that ratio: take $BC = 3k$ and $AB = 4k$ for some positive number k.</p><p>By Pythagoras, $AC = \\sqrt{(3k)^{2} + (4k)^{2}} = \\sqrt{25k^{2}} = 5k$ (take the positive root: a length is positive).</p><p>Now read off anything: $\\sin A = \\frac{3k}{5k} = \\frac{3}{5}$, $\\cos A = \\frac{4}{5}$, $\\sec A = \\frac{5}{4}$, $' + CSC + ' A = \\frac{5}{3}$, $\\cot A = \\frac{4}{3}$. The k always cancels, which is why the ratios depend only on the angle.</p><p>When the third side is not a whole number, leave it as a surd: if $\\sin A = \\frac{3}{4}$, the adjacent side is $\\sqrt{16k^{2} - 9k^{2}} = \\sqrt{7}k$, so $\\cos A = \\frac{\\sqrt{7}}{4}$.</p><p>Useful Pythagorean triples: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; 20, 21, 29.</p>',
        fig: '<svg viewBox="0 0 520 280" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><polygon points="70,240 310,240 310,60" fill="#eef2fb" stroke="#0E3A8A" stroke-width="2"/><polyline points="292,240 292,222 310,222" fill="none" stroke="#0E3A8A" stroke-width="1.6"/><path d="M 112 240 A 42 42 0 0 0 103.6 214.8" fill="none" stroke="#FF6B0A" stroke-width="2.2"/><g font-weight="700" fill="#0E3A8A"><text x="52" y="258">A</text><text x="316" y="258">B</text><text x="316" y="56">C</text><text x="190" y="262" text-anchor="middle">4k</text><text x="320" y="156">3k</text></g><text x="170" y="138" fill="#FF6B0A" font-weight="700">5k</text><text x="345" y="110" fill="#0E3A8A" font-size="13">tan A = 3/4</text><text x="345" y="132" fill="#5b6785" font-size="13">AC = √(9 + 16) k = 5k</text><text x="345" y="154" fill="#0E3A8A" font-size="13">sin A = 3/5</text><text x="345" y="176" fill="#0E3A8A" font-size="13">cos A = 4/5</text><text x="345" y="198" fill="#0E3A8A" font-size="13">sec A = 5/4</text></svg>',
        cap: 'From $\\tan A = \\frac{3}{4}$: sides 3k and 4k, hypotenuse 5k by Pythagoras, and every other ratio follows. The figure is drawn to scale.',
        f: [['If $\\tan A = \\frac{p}{q}$', 'take opposite $= pk$, adjacent $= qk$, hypotenuse $= k\\sqrt{p^{2} + q^{2}}$'], ['If $\\sin A = \\frac{p}{r}$', 'take opposite $= pk$, hypotenuse $= rk$, adjacent $= k\\sqrt{r^{2} - p^{2}}$'], ['$\\sin A = \\frac{\\tan A}{\\sec A}$', 'one ratio from two others'], ['Pythagorean triples', '3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25'], ['$15 \\cot A = 8$', 'means $\\cot A = \\frac{8}{15}$: divide first']],
        ex: [
          ['Given $15 \\cot A = 8$, find $\\sin A$ and $\\sec A$.', '<p>$\\cot A = \\frac{8}{15} = \\frac{AB}{BC}$ in $\\triangle ABC$ right-angled at B. Take $AB = 8k$ and $BC = 15k$.</p><p>$AC = \\sqrt{(8k)^{2} + (15k)^{2}} = \\sqrt{64k^{2} + 225k^{2}} = \\sqrt{289k^{2}} = 17k$.</p><p>$\\sin A = \\frac{BC}{AC} = \\frac{15k}{17k} = \\frac{15}{17}$ and $\\sec A = \\frac{AC}{AB} = \\frac{17k}{8k} = \\frac{17}{8}$.</p>'],
          ['If $\\sin A = \\frac{3}{4}$, find $\\cos A$ and $\\tan A$.', '<p>$\\sin A = \\frac{BC}{AC} = \\frac{3}{4}$: take $BC = 3k$, $AC = 4k$.</p><p>$AB = \\sqrt{(4k)^{2} - (3k)^{2}} = \\sqrt{7k^{2}} = \\sqrt{7}k$.</p><p>$\\cos A = \\frac{AB}{AC} = \\frac{\\sqrt{7}}{4}$ and $\\tan A = \\frac{BC}{AB} = \\frac{3}{\\sqrt{7}}$.</p>'],
          ['If $\\cot \\theta = \\frac{7}{8}$, evaluate $\\dfrac{(1 + \\sin \\theta)(1 - \\sin \\theta)}{(1 + \\cos \\theta)(1 - \\cos \\theta)}$.', '<p>Multiply out: the expression is $\\dfrac{1 - \\sin^{2} \\theta}{1 - \\cos^{2} \\theta} = \\dfrac{\\cos^{2} \\theta}{\\sin^{2} \\theta} = \\cot^{2} \\theta$.</p><p>So its value is $\\left(\\frac{7}{8}\\right)^{2} = \\frac{49}{64}$.</p><p>(You can also find $\\sin \\theta = \\frac{8}{\\sqrt{113}}$ and $\\cos \\theta = \\frac{7}{\\sqrt{113}}$ and substitute; the answer is the same.)</p>']
        ],
        rules: [['Always bring in k.', 'Writing $BC = 3$ and $AB = 4$ loses a mark in a proof-style answer: the sides are only in the ratio 3 : 4.'], ['Simplify the expression before substituting.', 'Many expressions collapse to one ratio, as in the $\\cot^{2} \\theta$ example.']],
        hooks: [['“Two sides given, Pythagoras gives the third”', 'Every “find the other ratios” question is one Pythagoras step.'], ['“k cancels, angle stays”', 'The multiplier k always cancels in a ratio.']],
        mist: ['Taking the negative square root, or forgetting the square root altogether.', 'Writing $\\tan A = \\frac{AB}{BC}$ (that is $\\cot A$).', 'Reading $15 \\cot A = 8$ as $\\cot A = \\frac{15}{8}$.'],
        board: 'A one-mark question gives one ratio and asks for another; a two-mark question asks you to find two ratios or to evaluate an expression like the $\\cot \\theta = \\frac{7}{8}$ example. Show the k-sides and the Pythagoras line.',
        ask: ['MCQ', '2 marks', 'Case-based'],
        lab: 'fromone'
      },
      {
        id: 'values', icon: '🎯', name: 'Ratios of 0°, 30°, 45°, 60° and 90°',
        idea: '<p><b>45°:</b> in a right triangle with one angle 45°, the other is also 45°, so the two legs are equal: $AB = BC = a$ and $AC = a\\sqrt{2}$. So $\\sin 45^{\\circ} = \\cos 45^{\\circ} = \\frac{1}{\\sqrt{2}}$ and $\\tan 45^{\\circ} = 1$.</p><p><b>30° and 60°:</b> take an equilateral triangle ABC of side 2a and drop the perpendicular AD to BC. D is the midpoint, so $BD = a$, and $\\angle BAD = 30^{\\circ}$, $\\angle ABD = 60^{\\circ}$. By Pythagoras $AD = \\sqrt{4a^{2} - a^{2}} = a\\sqrt{3}$. So $\\sin 30^{\\circ} = \\frac{BD}{AB} = \\frac{1}{2}$, $\\cos 30^{\\circ} = \\frac{AD}{AB} = \\frac{\\sqrt{3}}{2}$, $\\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}}$, and $\\sin 60^{\\circ} = \\frac{\\sqrt{3}}{2}$, $\\cos 60^{\\circ} = \\frac{1}{2}$, $\\tan 60^{\\circ} = \\sqrt{3}$.</p><p><b>0° and 90°:</b> as angle A shrinks towards 0°, the opposite side shrinks to nothing, so $\\sin 0^{\\circ} = 0$, $\\cos 0^{\\circ} = 1$, $\\tan 0^{\\circ} = 0$. As A grows towards 90°, $\\sin 90^{\\circ} = 1$ and $\\cos 90^{\\circ} = 0$. $\\tan 90^{\\circ}$, $\\sec 90^{\\circ}$, $\\cot 0^{\\circ}$ and $' + CSC + ' 0^{\\circ}$ are <b>not defined</b> (they would need division by 0).</p><p>As A increases from 0° to 90°, $\\sin A$ increases from 0 to 1, $\\cos A$ decreases from 1 to 0, and $\\tan A$ increases from 0 without limit.</p>',
        fig: '<svg viewBox="0 0 540 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><polygon points="40,260 240,260 140,86.8" fill="#eef2fb" stroke="#0E3A8A" stroke-width="2"/><line x1="140" y1="86.8" x2="140" y2="260" stroke="#FF6B0A" stroke-width="2" stroke-dasharray="6 4"/><polyline points="140,246 154,246 154,260" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><g font-weight="700" fill="#0E3A8A"><text x="134" y="78">A</text><text x="24" y="276">B</text><text x="244" y="276">C</text><text x="136" y="280">D</text></g><g fill="#0E3A8A" font-size="13"><text x="80" y="278">a</text><text x="190" y="278">a</text><text x="62" y="170">2a</text><text x="200" y="170">2a</text></g><text x="146" y="190" fill="#FF6B0A" font-size="13" font-weight="700">a√3</text><text x="116" y="135" fill="#FF6B0A" font-size="12">30°</text><text x="60" y="252" fill="#FF6B0A" font-size="12">60°</text><polygon points="320,260 480,260 480,100" fill="#eef2fb" stroke="#0E3A8A" stroke-width="2"/><polyline points="466,260 466,246 480,246" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><g font-weight="700" fill="#0E3A8A"><text x="304" y="276">P</text><text x="484" y="276">Q</text><text x="484" y="96">R</text></g><g fill="#0E3A8A" font-size="13"><text x="400" y="278" text-anchor="middle">a</text><text x="488" y="185">a</text></g><text x="370" y="168" fill="#FF6B0A" font-size="13" font-weight="700">a√2</text><text x="346" y="254" fill="#FF6B0A" font-size="12">45°</text><text x="40" y="30" fill="#5b6785" font-size="13">Equilateral triangle, side 2a, halved by AD</text><text x="320" y="56" fill="#5b6785" font-size="13">Isosceles right triangle, legs a</text></svg>',
        cap: 'Left: the altitude AD of an equilateral triangle of side 2a gives a 30°-60°-90° triangle with sides a, $a\\sqrt{3}$ and 2a. Right: an isosceles right triangle with legs a has hypotenuse $a\\sqrt{2}$ and two 45° angles.',
        f: [['$\\sin 30^{\\circ} = \\cos 60^{\\circ} = \\frac{1}{2}$', 'from the half-equilateral triangle'], ['$\\sin 60^{\\circ} = \\cos 30^{\\circ} = \\frac{\\sqrt{3}}{2}$', 'from the same triangle'], ['$\\sin 45^{\\circ} = \\cos 45^{\\circ} = \\frac{1}{\\sqrt{2}}$, $\\tan 45^{\\circ} = 1$', 'from the isosceles right triangle'], ['$\\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}}$, $\\tan 60^{\\circ} = \\sqrt{3}$', 'opposite over adjacent'], ['$\\sin 0^{\\circ} = 0$, $\\cos 0^{\\circ} = 1$, $\\sin 90^{\\circ} = 1$, $\\cos 90^{\\circ} = 0$', 'the end values'], ['Not defined', '$\\tan 90^{\\circ}$, $\\sec 90^{\\circ}$, $\\cot 0^{\\circ}$, $' + CSC + ' 0^{\\circ}$']],
        ex: [
          ['In $\\triangle ABC$, right-angled at B, $AB = 5$ cm and $\\angle ACB = 30^{\\circ}$. Find BC and AC.', '<p>For angle C, AB is opposite and BC is adjacent.</p><p>$\\tan 30^{\\circ} = \\frac{AB}{BC}$, so $\\frac{1}{\\sqrt{3}} = \\frac{5}{BC}$ and $BC = 5\\sqrt{3}$ cm.</p><p>$\\sin 30^{\\circ} = \\frac{AB}{AC}$, so $\\frac{1}{2} = \\frac{5}{AC}$ and $AC = 10$ cm.</p><p><b>Check:</b> $AB^{2} + BC^{2} = 25 + 75 = 100 = AC^{2}$ ✓</p>'],
          ['In $\\triangle PQR$, right-angled at Q, $PQ = 3$ cm and $PR = 6$ cm. Find $\\angle QPR$ and $\\angle PRQ$.', '<p>For angle R, PQ is opposite and PR is the hypotenuse: $\\sin R = \\frac{PQ}{PR} = \\frac{3}{6} = \\frac{1}{2}$.</p><p>So $\\angle PRQ = 30^{\\circ}$, and $\\angle QPR = 180^{\\circ} - 90^{\\circ} - 30^{\\circ} = 60^{\\circ}$.</p>']
        ],
        rules: [['Learn sine; get cosine by reversing.', 'Cosine at 0°, 30°, 45°, 60°, 90° is sine at 90°, 60°, 45°, 30°, 0°.'], ['tan = sin ÷ cos at every angle.', '$\\tan 60^{\\circ} = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$. Use this to rebuild a value you forget.']],
        hooks: [['“Root 0, 1, 2, 3, 4, all over 2”', 'Sine at 0°, 30°, 45°, 60°, 90° is $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$, that is $0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1$.'], ['“Sine climbs, cosine falls”', 'From 0° to 90°, sine goes 0 to 1 and cosine goes 1 to 0.']],
        mist: ['Swapping $\\sin 30^{\\circ}$ and $\\sin 60^{\\circ}$.', 'Writing $\\tan 90^{\\circ} = 0$ or $\\tan 90^{\\circ} = 1$: it is not defined.', 'Writing $\\tan 30^{\\circ} = \\sqrt{3}$ (that is $\\tan 60^{\\circ}$).'],
        board: 'Values appear in almost every paper: a one-mark question asks for a value or a simple combination, and an assertion-reason may test which ratios are not defined. Two-mark questions ask for sides of a triangle with a 30°, 45° or 60° angle.',
        ask: ['MCQ', 'Assertion-reason', '2 marks'],
        lab: 'valsort'
      },
      {
        id: 'useval', icon: '🧮', name: 'Evaluating expressions and finding angles',
        idea: '<p>To <b>evaluate</b> an expression, replace each ratio by its exact value, square where there is a square, and simplify. Write $\\sin^{2} 60^{\\circ}$ as $\\left(\\frac{\\sqrt{3}}{2}\\right)^{2} = \\frac{3}{4}$: the square is on the value, not on the angle.</p><p>To <b>find an angle</b>, turn the equation into “ratio of something = a known value” and read the angle from the table. If $\\tan(A + B) = \\sqrt{3}$, then $A + B = 60^{\\circ}$ (for acute angles). With two such equations you get two simple equations in A and B.</p><p>Two warnings. First, $\\sin(A + B)$ is <b>not</b> $\\sin A + \\sin B$: for $A = 30^{\\circ}$, $B = 60^{\\circ}$, the left side is $\\sin 90^{\\circ} = 1$ but the right side is $\\frac{1 + \\sqrt{3}}{2}$. Second, $\\sin 2A$ is not $2 \\sin A$ in general.</p>',
        f: [['$\\sin^{2} 60^{\\circ} = \\left(\\frac{\\sqrt{3}}{2}\\right)^{2} = \\frac{3}{4}$', 'square the value'], ['$\\sec^{2} 30^{\\circ} = \\left(\\frac{2}{\\sqrt{3}}\\right)^{2} = \\frac{4}{3}$', 'square the reciprocal value'], ['$\\tan(A + B) = \\sqrt{3}$', '$\\Rightarrow A + B = 60^{\\circ}$'], ['$\\sin(A + B) \\neq \\sin A + \\sin B$', 'check with $30^{\\circ}$ and $60^{\\circ}$'], ['If $\\sin x = \\sin y$ for acute x and y', 'then $x = y$ (the same holds for cos and tan)']],
        ex: [
          ['Evaluate $\\dfrac{5\\cos^{2} 60^{\\circ} + 4\\sec^{2} 30^{\\circ} - \\tan^{2} 45^{\\circ}}{\\sin^{2} 30^{\\circ} + \\cos^{2} 30^{\\circ}}$.', '<p>Values: $\\cos^{2} 60^{\\circ} = \\frac{1}{4}$, $\\sec^{2} 30^{\\circ} = \\frac{4}{3}$, $\\tan^{2} 45^{\\circ} = 1$, and the denominator is $\\frac{1}{4} + \\frac{3}{4} = 1$.</p><p>Numerator $= \\frac{5}{4} + \\frac{16}{3} - 1 = \\frac{15 + 64 - 12}{12} = \\frac{67}{12}$.</p><p>So the value is $\\frac{67}{12}$.</p>'],
          ['If $\\tan(A + B) = \\sqrt{3}$ and $\\tan(A - B) = \\frac{1}{\\sqrt{3}}$, where $0^{\\circ} \\lt A + B \\le 90^{\\circ}$ and $A \\gt B$, find A and B.', '<p>$\\tan(A + B) = \\sqrt{3} = \\tan 60^{\\circ}$, so $A + B = 60^{\\circ}$.</p><p>$\\tan(A - B) = \\frac{1}{\\sqrt{3}} = \\tan 30^{\\circ}$, so $A - B = 30^{\\circ}$.</p><p>Adding, $2A = 90^{\\circ}$, so $A = 45^{\\circ}$; then $B = 15^{\\circ}$.</p>'],
          ['Evaluate $2\\tan^{2} 45^{\\circ} + \\cos^{2} 30^{\\circ} - \\sin^{2} 60^{\\circ}$.', '<p>$2 \\times 1^{2} + \\left(\\frac{\\sqrt{3}}{2}\\right)^{2} - \\left(\\frac{\\sqrt{3}}{2}\\right)^{2} = 2 + \\frac{3}{4} - \\frac{3}{4} = 2$.</p>']
        ],
        rules: [['Write every value before you simplify.', 'The marking scheme gives a mark for correct substitution even if the arithmetic slips.'], ['Check the angle is in range.', 'Equations here are for acute angles (or 0° to 90°); say so when you read the angle off the table.']],
        hooks: [['“Value first, square second”', '$\\sin^{2} 30^{\\circ}$ is $(\\sin 30^{\\circ})^{2}$, never $\\sin 900^{\\circ}$ or $\\sin 60^{\\circ}$.'], ['“Two angles, add and subtract”', 'From $A + B$ and $A - B$, add to get 2A, subtract to get 2B.']],
        mist: ['Writing $\\sin^{2} 30^{\\circ} = \\frac{1}{2}$ instead of $\\frac{1}{4}$.', 'Using $\\sin(A + B) = \\sin A + \\sin B$.', 'Writing $\\sin 2A = 2\\sin A$; it holds only at $A = 0^{\\circ}$ in this range.'],
        board: 'A two-mark question asks you to evaluate an expression with standard angles, or to find A and B from two equations. One-mark questions ask for the value of a short expression or which statement is true.',
        ask: ['MCQ', '2 marks', '3 marks'],
        lab: 'evalab'
      },
      {
        id: 'identities', icon: '⚖️', name: 'Trigonometric identities',
        idea: '<p>An <b>identity</b> is an equation that is true for every value of the angle for which both sides are defined. In $\\triangle ABC$ right-angled at B, Pythagoras says $AB^{2} + BC^{2} = AC^{2}$.</p><ul><li>Divide by $AC^{2}$: $\\cos^{2} A + \\sin^{2} A = 1$, true for $0^{\\circ} \\le A \\le 90^{\\circ}$.</li><li>Divide by $AB^{2}$: $1 + \\tan^{2} A = \\sec^{2} A$, true for $0^{\\circ} \\le A \\lt 90^{\\circ}$.</li><li>Divide by $BC^{2}$: $\\cot^{2} A + 1 = ' + CSC + '^{2} A$, true for $0^{\\circ} \\lt A \\le 90^{\\circ}$.</li></ul><p>Use them to write every ratio in terms of one, and to <b>prove identities</b>. The method: start from the more complicated side, change everything into sine and cosine if you are stuck, simplify fractions, and use the identities and $(a - b)(a + b) = a^{2} - b^{2}$ until you reach the other side. Never move terms across the equals sign, because that assumes what you are trying to prove.</p>',
        f: [['$\\sin^{2} A + \\cos^{2} A = 1$', 'so $\\sin^{2} A = 1 - \\cos^{2} A$ and $\\cos^{2} A = 1 - \\sin^{2} A$'], ['$1 + \\tan^{2} A = \\sec^{2} A$', 'so $(\\sec A - \\tan A)(\\sec A + \\tan A) = 1$'], ['$1 + \\cot^{2} A = ' + CSC + '^{2} A$', 'so $(' + CSC + ' A - \\cot A)(' + CSC + ' A + \\cot A) = 1$'], ['$\\sin A = \\frac{1}{\\sqrt{1 + \\cot^{2} A}}$', 'sin in terms of cot'], ['$\\sec A = \\frac{\\sqrt{1 + \\cot^{2} A}}{\\cot A}$, $\\tan A = \\frac{1}{\\cot A}$', 'sec and tan in terms of cot']],
        ex: [
          ['Prove that $(\\sec A + \\tan A)(1 - \\sin A) = \\cos A$.', '<p>LHS $= \\left(\\frac{1}{\\cos A} + \\frac{\\sin A}{\\cos A}\\right)(1 - \\sin A) = \\frac{(1 + \\sin A)(1 - \\sin A)}{\\cos A}$</p><p>$= \\frac{1 - \\sin^{2} A}{\\cos A} = \\frac{\\cos^{2} A}{\\cos A} = \\cos A = $ RHS.</p>'],
          ['Prove that $(' + CSC + ' \\theta - \\cot \\theta)^{2} = \\dfrac{1 - \\cos \\theta}{1 + \\cos \\theta}$.', '<p>LHS $= \\left(\\frac{1}{\\sin \\theta} - \\frac{\\cos \\theta}{\\sin \\theta}\\right)^{2} = \\frac{(1 - \\cos \\theta)^{2}}{\\sin^{2} \\theta}$</p><p>$= \\frac{(1 - \\cos \\theta)^{2}}{1 - \\cos^{2} \\theta} = \\frac{(1 - \\cos \\theta)^{2}}{(1 - \\cos \\theta)(1 + \\cos \\theta)} = \\frac{1 - \\cos \\theta}{1 + \\cos \\theta} = $ RHS.</p>'],
          ['<span class="oc-tag or">Standard</span> Prove that $\\dfrac{\\sin \\theta - \\cos \\theta + 1}{\\sin \\theta + \\cos \\theta - 1} = \\dfrac{1}{\\sec \\theta - \\tan \\theta}$.', '<p>Divide the numerator and denominator of the LHS by $\\cos \\theta$:</p><p>LHS $= \\frac{\\tan \\theta - 1 + \\sec \\theta}{\\tan \\theta + 1 - \\sec \\theta}$.</p><p>Multiply the numerator and denominator by $(\\tan \\theta - \\sec \\theta)$. The numerator becomes $(\\tan \\theta + \\sec \\theta)(\\tan \\theta - \\sec \\theta) - (\\tan \\theta - \\sec \\theta) = (\\tan^{2} \\theta - \\sec^{2} \\theta) - \\tan \\theta + \\sec \\theta = -1 - \\tan \\theta + \\sec \\theta$, using $\\sec^{2} \\theta - \\tan^{2} \\theta = 1$.</p><p>So LHS $= \\frac{-(\\tan \\theta - \\sec \\theta + 1)}{(\\tan \\theta - \\sec \\theta + 1)(\\tan \\theta - \\sec \\theta)} = \\frac{-1}{\\tan \\theta - \\sec \\theta} = \\frac{1}{\\sec \\theta - \\tan \\theta} = $ RHS.</p>'],
          ['Express $\\sin A$, $\\sec A$ and $\\tan A$ in terms of $\\cot A$.', '<p>$' + CSC + '^{2} A = 1 + \\cot^{2} A$, so $\\sin A = \\frac{1}{' + CSC + ' A} = \\frac{1}{\\sqrt{1 + \\cot^{2} A}}$.</p><p>$\\tan A = \\frac{1}{\\cot A}$, and $\\sec^{2} A = 1 + \\tan^{2} A = 1 + \\frac{1}{\\cot^{2} A} = \\frac{\\cot^{2} A + 1}{\\cot^{2} A}$, so $\\sec A = \\frac{\\sqrt{1 + \\cot^{2} A}}{\\cot A}$.</p>']
        ],
        rules: [['Work on one side only.', 'Start with LHS (or RHS), transform it step by step, and end with “= RHS”. Cross-multiplying both sides is not a proof.'], ['Stuck? Convert to sine and cosine.', 'Every ratio becomes a fraction in $\\sin$ and $\\cos$; then $\\sin^{2} + \\cos^{2} = 1$ usually finishes it.']],
        hooks: [['“Divide Pythagoras three ways”', 'By the hypotenuse squared: sin and cos. By the base squared: tan and sec. By the perpendicular squared: cot and cosec.'], ['“sec minus tan, sec plus tan, product one”', '$(\\sec A - \\tan A)(\\sec A + \\tan A) = 1$, so each is the reciprocal of the other.']],
        mist: ['Writing $\\sin A + \\cos A = 1$ (the identity has squares).', 'Writing $1 + \\tan^{2} A = \\sec A$, without the square.', 'Proving by cross-multiplying, or working on both sides at once without saying so.'],
        board: 'A two- or three-mark question asks you to prove an identity; Standard papers use longer ones like the third example. One-mark questions ask for the value of something like $9\\sec^{2} A - 9\\tan^{2} A$ or $(1 + \\tan^{2} A)\\cos^{2} A$.',
        ask: ['MCQ', 'Assertion-reason', '2 marks', '3 marks'],
        lab: 'idproof'
      }
    ],
    sheet: [
      { h: 'The six ratios (angle A, right angle at B)', head: ['Ratio', 'Sides', 'Reciprocal of'], rows: [['$\\sin A$', '$\\frac{BC}{AC}$: opposite / hypotenuse', '$' + CSC + ' A$'], ['$\\cos A$', '$\\frac{AB}{AC}$: adjacent / hypotenuse', '$\\sec A$'], ['$\\tan A$', '$\\frac{BC}{AB}$: opposite / adjacent', '$\\cot A$'], ['$' + CSC + ' A$', '$\\frac{AC}{BC}$', '$\\sin A$'], ['$\\sec A$', '$\\frac{AC}{AB}$', '$\\cos A$'], ['$\\cot A$', '$\\frac{AB}{BC}$', '$\\tan A$']], note: '$\\tan A = \\frac{\\sin A}{\\cos A}$ and $\\cot A = \\frac{\\cos A}{\\sin A}$.' },
      { h: 'Values at the standard angles', head: ['Ratio', '$0^{\\circ}$', '$30^{\\circ}$', '$45^{\\circ}$', '$60^{\\circ}$', '$90^{\\circ}$'], rows: [
        ['$\\sin$', '$0$', '$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'],
        ['$\\cos$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$', '$0$'],
        ['$\\tan$', '$0$', '$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\sqrt{3}$', 'not defined'],
        ['$' + CSC + '$', 'not defined', '$2$', '$\\sqrt{2}$', '$\\frac{2}{\\sqrt{3}}$', '$1$'],
        ['$\\sec$', '$1$', '$\\frac{2}{\\sqrt{3}}$', '$\\sqrt{2}$', '$2$', 'not defined'],
        ['$\\cot$', 'not defined', '$\\sqrt{3}$', '$1$', '$\\frac{1}{\\sqrt{3}}$', '$0$']], note: 'Sine climbs from 0 to 1, cosine falls from 1 to 0, tangent climbs from 0 without limit.' },
      { h: 'Identities', head: ['Identity', 'Valid for', 'Useful forms'], rows: [['$\\sin^{2} A + \\cos^{2} A = 1$', '$0^{\\circ} \\le A \\le 90^{\\circ}$', '$\\sin^{2} A = 1 - \\cos^{2} A$'], ['$1 + \\tan^{2} A = \\sec^{2} A$', '$0^{\\circ} \\le A \\lt 90^{\\circ}$', '$\\sec^{2} A - \\tan^{2} A = 1$'], ['$1 + \\cot^{2} A = ' + CSC + '^{2} A$', '$0^{\\circ} \\lt A \\le 90^{\\circ}$', '$' + CSC + '^{2} A - \\cot^{2} A = 1$']] }
    ],
    labs: [
      {
        id: 'tri', icon: '📐', title: 'Right-triangle ratio explorer', type: 'custom',
        desc: 'Set the two shorter sides of a right triangle and see all six ratios of angle A, the angle itself, and the check $\\sin^{2} A + \\cos^{2} A = 1$. Enlarge the triangle and watch the ratios stay the same.',
        html: function (S) {
          if (S.o == null) { S.o = 3; S.j = 4; S.k = 1; }
          var sl = function (k, lab, min, max) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          return sl('o', 'Side opposite A (BC), before scaling', 1, 12) + sl('j', 'Side adjacent to A (AB), before scaling', 1, 12) + sl('k', 'Enlarge by the factor k', 1, 4) +
            '<canvas id="tricv" style="width:100%;height:260px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;margin-top:8px"></canvas><div id="triout" class="oc-out"></div>';
        },
        update: function (S, api) {
          var out = api.$('#triout'); if (!out) return;
          var o = S.o, j = S.j, k = S.k, n = o * o + j * j, sm = rad(n), s = sm[0], m = sm[1];
          var hyp = m === 1 ? String(s) : (s === 1 ? '' : s) + '\\sqrt{' + m + '}';
          var hypK = m === 1 ? String(s * k) : (s * k === 1 ? '' : s * k) + '\\sqrt{' + m + '}';
          var overH = function (a) { if (m === 1) return fr(a, s); var g = gcd(a, s), c = s / g; return '\\frac{' + (a / g) + '}{' + (c === 1 ? '' : c) + '\\sqrt{' + m + '}}'; };
          var hOver = function (a) { if (m === 1) return fr(s, a); var g = gcd(a, s), c = s / g, d = a / g, top = (c === 1 ? '' : c) + '\\sqrt{' + m + '}'; return d === 1 ? top : '\\frac{' + top + '}{' + d + '}'; };
          var H = Math.sqrt(n), ang = Math.atan2(o, j) * 180 / Math.PI;
          var rows = [
            ['\\sin A', 'BC', 'AC', o * k, hypK, overH(o), o / H], ['\\cos A', 'AB', 'AC', j * k, hypK, overH(j), j / H], ['\\tan A', 'BC', 'AB', o * k, j * k, fr(o, j), o / j],
            [CSC + ' A', 'AC', 'BC', hypK, o * k, hOver(o), H / o], ['\\sec A', 'AC', 'AB', hypK, j * k, hOver(j), H / j], ['\\cot A', 'AB', 'BC', j * k, o * k, fr(j, o), j / o]
          ];
          var near = [30, 45, 60].filter(function (a) { return Math.abs(ang - a) < 0.6; })[0];
          out.innerHTML = '<p style="color:var(--ink);margin:0">Sides: $BC = ' + (o * k) + '$, $AB = ' + (j * k) + '$, and by Pythagoras $AC = \\sqrt{' + (o * k) + '^{2} + ' + (j * k) + '^{2}} = ' + hypK + '$' + (m === 1 ? '' : ' \\approx ' + api.num(H * k, 3)) + '. Angle A is about <b>' + api.num(ang, 1) + '°</b>' + (near ? ', close to ' + near + '°' : '') + '.</p>' +
            '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Ratio</th><th>Sides</th><th>Value</th><th>Decimal</th></tr>' + rows.map(function (r) {
              return '<tr><td><b style="color:var(--navy)">$' + r[0] + '$</b></td><td>$\\frac{' + r[1] + '}{' + r[2] + '} = \\frac{' + r[3] + '}{' + r[4] + '}$</td><td>$' + r[5] + '$</td><td>' + api.num(r[6], 4) + '</td></tr>';
            }).join('') + '</table></div>' +
            '<div class="oc-eq">$\\sin^{2} A + \\cos^{2} A = \\frac{' + (o * o) + '}{' + n + '} + \\frac{' + (j * j) + '}{' + n + '} = \\frac{' + n + '}{' + n + '} = 1$</div>' +
            '<p class="oc-small">Move k: every side is multiplied by ' + k + ', yet the Value column does not change, because k cancels in each ratio. ' + (o === j ? 'With equal legs the angle is exactly 45° and $\\tan A = 1$.' : '') + '</p>';
          var c = api.$('#tricv'); if (!c) return;
          var W = c.clientWidth || 520, r = (W - 48) / (260 - 48), nx = j * k + 3, ny = o * k + 3, sx, sy;
          if (nx / ny > r) { sx = nx; sy = nx / r; } else { sy = ny; sx = ny * r; }
          var B = j * k, C = o * k, q = Math.min(0.6, Math.min(B, C) / 4);
          api.plot(c, { x: [-1.5, sx - 1.5], y: [-1.5, sy - 1.5],
            polys: [{ pts: [[0, 0], [B, 0], [B, C]], fill: 'rgba(14,58,138,.08)' }],
            segs: [{ x1: 0, y1: 0, x2: B, y2: 0, col: '#0E3A8A', w: 2.4 }, { x1: B, y1: 0, x2: B, y2: C, col: '#0E3A8A', w: 2.4 }, { x1: 0, y1: 0, x2: B, y2: C, col: '#FF6B0A', w: 2.6 },
              { x1: B - q, y1: 0, x2: B - q, y2: q, col: '#0E3A8A', w: 1.2 }, { x1: B - q, y1: q, x2: B, y2: q, col: '#0E3A8A', w: 1.2 }],
            pts: [{ x: 0, y: 0, label: 'A', col: '#FF6B0A' }, { x: B, y: 0, label: 'B' }, { x: B, y: C, label: 'C' }] });
        }
      },
      {
        id: 'fromone', icon: '🔁', title: 'One ratio gives the rest', type: 'calc',
        desc: 'You get one ratio of an acute angle; find another, or the value of an expression. Type fractions such as 12/13.',
        gens: [
          { name: 'Find another ratio', gen: function (R) {
            var s = triangle(R), gv = R.pick(NAMES), tg = R.pick(NAMES.filter(function (x) { return x !== gv && x !== RECIP[gv]; })), u = USES[tg];
            return { q: 'A is an acute angle and ' + givenText(R, s, gv, 'A') + '. Find $' + tn(tg) + ' A$. <span class="oc-small">Type a fraction such as 5/13.</span>', ans: s[u[0]] / s[u[1]], tol: 0.01, dp: 4,
              steps: missing(s, gv) + ' So $' + tn(tg) + ' A = \\frac{' + SIDE[u[0]] + '}{' + SIDE[u[1]] + '} = \\frac{' + s[u[0]] + 'k}{' + s[u[1]] + 'k} = ' + fr(s[u[0]], s[u[1]]) + '$.' };
          } },
          { name: 'Value of an expression', gen: function (R) {
            var s = triangle(R), gv = R.pick(['sin', 'cos', 'tan', 'cot']), e = R.int(0, 3), o = s.o, j = s.j, h = s.h, q, ans, w;
            if (e === 0) { q = '\\dfrac{(1 + \\sin \\theta)(1 - \\sin \\theta)}{(1 + \\cos \\theta)(1 - \\cos \\theta)}'; ans = j * j / (o * o); w = 'The expression is $\\dfrac{1 - \\sin^{2} \\theta}{1 - \\cos^{2} \\theta} = \\dfrac{\\cos^{2} \\theta}{\\sin^{2} \\theta} = \\cot^{2} \\theta = \\left(' + fr(j, o) + '\\right)^{2} = ' + fr(j * j, o * o) + '$.'; }
            else if (e === 1) { q = '\\dfrac{1 - \\tan^{2} \\theta}{1 + \\tan^{2} \\theta}'; ans = (j * j - o * o) / (h * h); w = 'Since $1 + \\tan^{2} \\theta = \\sec^{2} \\theta$, the expression is $(1 - \\tan^{2} \\theta)\\cos^{2} \\theta = \\cos^{2} \\theta - \\sin^{2} \\theta = \\frac{' + (j * j) + '}{' + (h * h) + '} - \\frac{' + (o * o) + '}{' + (h * h) + '} = ' + fr(j * j - o * o, h * h) + '$.'; }
            else if (e === 2) { q = '\\sin \\theta \\cos \\theta'; ans = o * j / (h * h); w = '$\\sin \\theta = ' + fr(o, h) + '$ and $\\cos \\theta = ' + fr(j, h) + '$, so $\\sin \\theta \\cos \\theta = \\frac{' + o + ' \\times ' + j + '}{' + h + ' \\times ' + h + '} = ' + fr(o * j, h * h) + '$.'; }
            else { q = '\\dfrac{\\sin \\theta + \\cos \\theta}{\\sin \\theta - \\cos \\theta}'; ans = (o + j) / (o - j); w = 'Divide the top and bottom by $\\cos \\theta$: the expression is $\\dfrac{\\tan \\theta + 1}{\\tan \\theta - 1}$ with $\\tan \\theta = ' + fr(o, j) + '$, so it equals $\\dfrac{' + o + ' + ' + j + '}{' + o + ' - ' + j + '} = ' + fr(o + j, o - j) + '$.'; }
            return { q: 'If ' + givenText(R, s, gv, '\\theta') + ', where $\\theta$ is acute, evaluate $' + q + '$. <span class="oc-small">Type a fraction such as 49/64.</span>', ans: ans, tol: 0.01, dp: 4,
              steps: missing(s, gv).replace(/ A /g, ' \\theta ') + ' Here $\\theta$ is the angle at A. ' + w };
          } },
          { name: 'Using sec θ + tan θ', gen: function (R) {
            var p = R.int(2, 9), t = R.int(0, 2), nm = ['\\tan \\theta', '\\sec \\theta', '\\sin \\theta'][t], ans = [(p * p - 1) / (2 * p), (p * p + 1) / (2 * p), (p * p - 1) / (p * p + 1)][t], f = [fr(p * p - 1, 2 * p), fr(p * p + 1, 2 * p), fr(p * p - 1, p * p + 1)][t];
            return { q: 'If $\\sec \\theta + \\tan \\theta = ' + p + '$ for an acute angle $\\theta$, find $' + nm + '$. <span class="oc-small">Type a fraction.</span>', ans: ans, tol: 0.01, dp: 4,
              steps: 'Since $\\sec^{2} \\theta - \\tan^{2} \\theta = 1$, $(\\sec \\theta + \\tan \\theta)(\\sec \\theta - \\tan \\theta) = 1$, so $\\sec \\theta - \\tan \\theta = \\frac{1}{' + p + '}$. Adding the two equations: $2\\sec \\theta = ' + p + ' + \\frac{1}{' + p + '} = \\frac{' + (p * p + 1) + '}{' + p + '}$, so $\\sec \\theta = ' + fr(p * p + 1, 2 * p) + '$. Subtracting: $2\\tan \\theta = ' + p + ' - \\frac{1}{' + p + '} = \\frac{' + (p * p - 1) + '}{' + p + '}$, so $\\tan \\theta = ' + fr(p * p - 1, 2 * p) + '$.' + (t === 2 ? ' Then $\\sin \\theta = \\frac{\\tan \\theta}{\\sec \\theta} = ' + fr(p * p - 1, p * p + 1) + '$.' : '') + ' Answer: $' + nm + ' = ' + f + '$.' };
          } }
        ]
      },
      {
        id: 'evalab', icon: '🧮', title: 'Standard angles: evaluate and solve', type: 'calc',
        desc: 'Fresh expressions with 0°, 30°, 45°, 60° and 90°, equations to solve for an angle, and sides of triangles with a standard angle.',
        gens: [
          { name: 'Evaluate an expression', gen: function (R) {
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
              steps: 'Values: ' + sub.join(', ') + '. So the expression is $' + vals.join('') + ' = ' + fr(tot[0], tot[1]) + '$.' };
          } },
          { name: 'Find the angle', gen: function (R) {
            if (R.int(0, 1)) {
              var fn = R.pick(['sin', 'cos', 'tan']), T = R.pick(Object.keys(EQ[fn]).map(Number)), ks = [1, 2, 3].filter(function (k) { return T % k === 0; }), k = R.pick(ks), th = T / k, e = EQ[fn][T], X = (k === 1 ? '' : k) + '\\theta';
              return { q: (th === 90 ? 'Find $\\theta$, where $0^{\\circ} \\lt \\theta \\le 90^{\\circ}$, if $' : 'Find the acute angle $\\theta$ if $') + e[0] + '\\' + fn + ' ' + X + ' = ' + e[1] + '$. Give the answer in degrees' + (k > 1 ? ' ($' + X + '$ is also acute or right)' : '') + '.', ans: th, unit: '°', tol: 0, dp: 0,
                steps: 'Divide by the number in front: $\\' + fn + ' ' + X + ' = ' + VAL[fn][T] + ' = \\' + fn + ' ' + T + '^{\\circ}$. So $' + X + ' = ' + T + '^{\\circ}$' + (k > 1 ? ' and $\\theta = \\frac{' + T + '^{\\circ}}{' + k + '} = ' + th + '^{\\circ}$' : '') + '.' };
            }
            var pr = R.pick([[90, 30], [90, 60], [60, 30], [60, 0], [90, 0], [30, 0]]), S = pr[0], Dd = pr[1], A = (S + Dd) / 2, B = (S - Dd) / 2;
            var f1 = S === 90 ? R.pick(['sin', 'cos']) : R.pick(['sin', 'cos', 'tan']), f2 = R.pick(['sin', 'cos', 'tan']), askA = R.int(0, 1);
            return { q: 'If $\\' + f1 + '(A + B) = ' + VAL[f1][S] + '$ and $\\' + f2 + '(A - B) = ' + VAL[f2][Dd] + '$, where $0^{\\circ} \\lt A + B \\le 90^{\\circ}$ and $A \\ge B$, find <b>' + (askA ? 'A' : 'B') + '</b> in degrees.', ans: askA ? A : B, unit: '°', tol: 0, dp: 0,
              steps: '$\\' + f1 + '(A + B) = ' + VAL[f1][S] + ' = \\' + f1 + ' ' + S + '^{\\circ}$, so $A + B = ' + S + '^{\\circ}$. $\\' + f2 + '(A - B) = ' + VAL[f2][Dd] + ' = \\' + f2 + ' ' + Dd + '^{\\circ}$, so $A - B = ' + Dd + '^{\\circ}$. Adding: $2A = ' + (S + Dd) + '^{\\circ}$, so $A = ' + A + '^{\\circ}$; subtracting: $2B = ' + (S - Dd) + '^{\\circ}$, so $B = ' + B + '^{\\circ}$.' };
          } },
          { name: 'Sides from a standard angle', gen: function (R) {
            var x = R.int(3, 20), c = R.int(0, 6), q, ans, st;
            var pre = 'In $\\triangle ABC$, right-angled at B, ';
            if (c === 0) { q = pre + '$\\angle A = 30^{\\circ}$ and $BC = ' + x + '$ cm. Find AC.'; ans = 2 * x; st = 'BC is opposite A and AC is the hypotenuse: $\\sin 30^{\\circ} = \\frac{BC}{AC}$, so $\\frac{1}{2} = \\frac{' + x + '}{AC}$ and $AC = ' + (2 * x) + '$ cm.'; }
            else if (c === 1) { q = pre + '$\\angle A = 30^{\\circ}$ and $AC = ' + (2 * x) + '$ cm. Find BC.'; ans = x; st = '$\\sin 30^{\\circ} = \\frac{BC}{AC}$, so $BC = ' + (2 * x) + ' \\times \\frac{1}{2} = ' + x + '$ cm.'; }
            else if (c === 2) { q = pre + '$\\angle A = 60^{\\circ}$ and $AB = ' + x + '$ cm. Find AC.'; ans = 2 * x; st = 'AB is adjacent to A: $\\cos 60^{\\circ} = \\frac{AB}{AC}$, so $\\frac{1}{2} = \\frac{' + x + '}{AC}$ and $AC = ' + (2 * x) + '$ cm.'; }
            else if (c === 3) { q = pre + '$\\angle A = 60^{\\circ}$ and $AC = ' + (2 * x) + '$ cm. Find AB.'; ans = x; st = '$\\cos 60^{\\circ} = \\frac{AB}{AC}$, so $AB = ' + (2 * x) + ' \\times \\frac{1}{2} = ' + x + '$ cm.'; }
            else if (c === 4) { q = pre + '$\\angle A = 45^{\\circ}$ and $AB = ' + x + '$ cm. Find BC.'; ans = x; st = '$\\tan 45^{\\circ} = \\frac{BC}{AB}$, so $1 = \\frac{BC}{' + x + '}$ and $BC = ' + x + '$ cm. (A 45° right triangle has equal legs.)'; }
            else if (c === 5) { q = pre + '$\\angle A = 30^{\\circ}$ and $AB = ' + x + '\\sqrt{3}$ cm. Find BC.'; ans = x; st = '$\\tan 30^{\\circ} = \\frac{BC}{AB}$, so $\\frac{1}{\\sqrt{3}} = \\frac{BC}{' + x + '\\sqrt{3}}$ and $BC = ' + x + '$ cm.'; }
            else { q = pre + '$\\angle A = 60^{\\circ}$ and $BC = ' + x + '\\sqrt{3}$ cm. Find AB.'; ans = x; st = '$\\tan 60^{\\circ} = \\frac{BC}{AB}$, so $\\sqrt{3} = \\frac{' + x + '\\sqrt{3}}{AB}$ and $AB = ' + x + '$ cm.'; }
            return { q: q, ans: ans, unit: 'cm', tol: 0, dp: 0, steps: st };
          } }
        ]
      },
      {
        id: 'valsort', icon: '🎯', title: 'Sort the values', type: 'sort',
        desc: 'Is it 0, 1, one half, or not defined? Sort each ratio or short expression from memory.',
        cats: ['Equals 0', 'Equals 1', 'Equals 1/2', 'Not defined'],
        items: [
          ['$\\sin 0^{\\circ}$', 0, 'The opposite side shrinks to nothing as the angle goes to 0°.'],
          ['$\\cos 90^{\\circ}$', 0, 'Cosine falls from 1 at 0° to 0 at 90°.'],
          ['$\\cot 90^{\\circ}$', 0, '$\\cot 90^{\\circ} = \\frac{\\cos 90^{\\circ}}{\\sin 90^{\\circ}} = \\frac{0}{1} = 0$.'],
          ['$\\sin 30^{\\circ} - \\cos 60^{\\circ}$', 0, 'Both are $\\frac{1}{2}$, so the difference is 0.'],
          ['$\\tan 45^{\\circ}$', 1, 'In a 45° right triangle the legs are equal, so opposite over adjacent is 1.'],
          ['$\\sec 0^{\\circ}$', 1, '$\\sec 0^{\\circ} = \\frac{1}{\\cos 0^{\\circ}} = \\frac{1}{1} = 1$.'],
          ['$\\tan 30^{\\circ} \\times \\tan 60^{\\circ}$', 1, '$\\frac{1}{\\sqrt{3}} \\times \\sqrt{3} = 1$.'],
          ['$\\sin^{2} 60^{\\circ} + \\cos^{2} 60^{\\circ}$', 1, '$\\frac{3}{4} + \\frac{1}{4} = 1$; this is the identity $\\sin^{2} A + \\cos^{2} A = 1$.'],
          ['$\\sin 30^{\\circ}$', 2, 'Half of an equilateral triangle: opposite side a, hypotenuse 2a.'],
          ['$\\cos 60^{\\circ}$', 2, 'Adjacent side a over hypotenuse 2a.'],
          ['$\\sin^{2} 45^{\\circ}$', 2, '$\\left(\\frac{1}{\\sqrt{2}}\\right)^{2} = \\frac{1}{2}$.'],
          ['$\\cos^{2} 60^{\\circ} + \\sin^{2} 30^{\\circ}$', 2, '$\\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.'],
          ['$\\tan 90^{\\circ}$', 3, '$\\frac{\\sin 90^{\\circ}}{\\cos 90^{\\circ}} = \\frac{1}{0}$, and division by 0 is not defined.'],
          ['$' + CSC + ' 0^{\\circ}$', 3, '$\\frac{1}{\\sin 0^{\\circ}} = \\frac{1}{0}$: not defined.'],
          ['$\\sec 90^{\\circ}$', 3, '$\\frac{1}{\\cos 90^{\\circ}} = \\frac{1}{0}$: not defined.'],
          ['$\\cot 0^{\\circ}$', 3, '$\\frac{\\cos 0^{\\circ}}{\\sin 0^{\\circ}} = \\frac{1}{0}$: not defined.']
        ]
      },
      {
        id: 'idproof', icon: '🧩', title: 'Put the identity proof in order', type: 'order',
        desc: 'Rebuild the proof that $(' + CSC + ' \\theta - \\cot \\theta)^{2} = \\frac{1 - \\cos \\theta}{1 + \\cos \\theta}$, one line at a time.',
        items: [
          'Start with the left-hand side: LHS $= (' + CSC + ' \\theta - \\cot \\theta)^{2}$.',
          'Write it in sine and cosine: $= \\left(\\frac{1}{\\sin \\theta} - \\frac{\\cos \\theta}{\\sin \\theta}\\right)^{2} = \\frac{(1 - \\cos \\theta)^{2}}{\\sin^{2} \\theta}$.',
          'Use $\\sin^{2} \\theta = 1 - \\cos^{2} \\theta$: $= \\frac{(1 - \\cos \\theta)^{2}}{1 - \\cos^{2} \\theta}$.',
          'Factorise the denominator: $= \\frac{(1 - \\cos \\theta)^{2}}{(1 - \\cos \\theta)(1 + \\cos \\theta)}$.',
          'Cancel one factor $(1 - \\cos \\theta)$: $= \\frac{1 - \\cos \\theta}{1 + \\cos \\theta}$ = RHS. Hence proved.'
        ],
        done: 'That is the whole proof: one side only, change to sine and cosine, use the identity, factorise, cancel, and end with “= RHS”.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'In $\\triangle ABC$, right-angled at B, $AB = 24$ cm and $BC = 7$ cm. Then $\\sin A$ is', o: ['$\\frac{24}{25}$', '$\\frac{7}{25}$', '$\\frac{7}{24}$', '$\\frac{24}{7}$'], a: 1, why: '$AC = \\sqrt{576 + 49} = 25$. For angle A the opposite side is BC, so $\\sin A = \\frac{7}{25}$.', topic: 'ratios' },
      { t: 'MCQ', q: 'If $\\sin A = \\frac{3}{4}$, where A is acute, then $\\cos A$ is', o: ['$\\frac{1}{4}$', '$\\frac{4}{3}$', '$\\frac{\\sqrt{7}}{4}$', '$\\frac{3}{\\sqrt{7}}$'], a: 2, why: 'Opposite 3k, hypotenuse 4k, so adjacent $= \\sqrt{16k^{2} - 9k^{2}} = \\sqrt{7}k$ and $\\cos A = \\frac{\\sqrt{7}}{4}$. Option (d) is $\\tan A$.', topic: 'fromone' },
      { t: 'MCQ', q: 'If $15 \\cot A = 8$, then $\\sin A$ is', o: ['$\\frac{8}{17}$', '$\\frac{17}{15}$', '$\\frac{8}{15}$', '$\\frac{15}{17}$'], a: 3, why: '$\\cot A = \\frac{8}{15}$: adjacent 8k, opposite 15k, hypotenuse 17k. $\\sin A = \\frac{15}{17}$.', topic: 'fromone' },
      { t: 'MCQ', q: 'The value of $\\sin 60^{\\circ} \\cos 30^{\\circ} + \\sin 30^{\\circ} \\cos 60^{\\circ}$ is', o: ['$1$', '$0$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$'], a: 0, why: '$\\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{2} + \\frac{1}{2} \\times \\frac{1}{2} = \\frac{3}{4} + \\frac{1}{4} = 1$.', topic: 'useval' },
      { t: 'MCQ', q: 'The value of $2\\tan^{2} 45^{\\circ} + \\cos^{2} 30^{\\circ} - \\sin^{2} 60^{\\circ}$ is', o: ['$0$', '$2$', '$1$', '$\\frac{3}{2}$'], a: 1, why: '$2 \\times 1 + \\frac{3}{4} - \\frac{3}{4} = 2$.', topic: 'useval' },
      { t: 'MCQ', q: '$\\dfrac{2\\tan 30^{\\circ}}{1 + \\tan^{2} 30^{\\circ}}$ is equal to', o: ['$\\cos 60^{\\circ}$', '$\\tan 60^{\\circ}$', '$\\sin 60^{\\circ}$', '$\\sin 30^{\\circ}$'], a: 2, why: '$\\frac{2/\\sqrt{3}}{1 + 1/3} = \\frac{2}{\\sqrt{3}} \\times \\frac{3}{4} = \\frac{\\sqrt{3}}{2} = \\sin 60^{\\circ}$.', topic: 'useval' },
      { t: 'MCQ', q: '$\\dfrac{1 - \\tan^{2} 45^{\\circ}}{1 + \\tan^{2} 45^{\\circ}}$ is equal to', o: ['$1$', '$\\sin 45^{\\circ}$', '$\\tan 90^{\\circ}$', '$0$'], a: 3, why: '$\\tan 45^{\\circ} = 1$, so the expression is $\\frac{1 - 1}{1 + 1} = 0$. ($\\tan 90^{\\circ}$ is not defined.)', topic: 'useval' },
      { t: 'MCQ', q: 'For $0^{\\circ} \\le A \\le 45^{\\circ}$, $\\sin 2A = 2\\sin A$ is true when A is', o: ['$30^{\\circ}$', '$0^{\\circ}$', '$45^{\\circ}$', '$15^{\\circ}$'], a: 1, why: 'At $A = 0^{\\circ}$ both sides are 0. At $30^{\\circ}$, $\\sin 60^{\\circ} = \\frac{\\sqrt{3}}{2}$ but $2\\sin 30^{\\circ} = 1$; at $45^{\\circ}$, $\\sin 90^{\\circ} = 1$ but $2\\sin 45^{\\circ} = \\sqrt{2}$.', topic: 'useval' },
      { t: 'MCQ', q: 'If $\\tan(A + B) = \\sqrt{3}$ and $\\tan(A - B) = \\frac{1}{\\sqrt{3}}$, with $0^{\\circ} \\lt A + B \\le 90^{\\circ}$ and $A \\gt B$, then', o: ['$A = 45^{\\circ}, B = 15^{\\circ}$', '$A = 30^{\\circ}, B = 30^{\\circ}$', '$A = 60^{\\circ}, B = 30^{\\circ}$', '$A = 40^{\\circ}, B = 20^{\\circ}$'], a: 0, why: '$A + B = 60^{\\circ}$ and $A - B = 30^{\\circ}$, so $A = 45^{\\circ}$ and $B = 15^{\\circ}$.', topic: 'useval', lv: 'S' },
      { t: 'MCQ', q: 'Which of these is not defined?', o: ['$\\sin 90^{\\circ}$', '$\\cot 90^{\\circ}$', '$' + CSC + ' 0^{\\circ}$', '$\\sec 0^{\\circ}$'], a: 2, why: '$' + CSC + ' 0^{\\circ} = \\frac{1}{\\sin 0^{\\circ}} = \\frac{1}{0}$. The others are 1, 0 and 1.', topic: 'values' },
      { t: 'MCQ', q: 'Which of these can never be the value of $\\sin A$ for an acute angle A?', o: ['$\\frac{3}{5}$', '$\\frac{4}{3}$', '$\\frac{\\sqrt{3}}{2}$', '$0.01$'], a: 1, why: '$\\sin A = \\frac{\\text{opposite}}{\\text{hypotenuse}}$ and the hypotenuse is the longest side, so $\\sin A \\lt 1$. $\\frac{4}{3} \\gt 1$.', topic: 'ratios' },
      { t: 'MCQ', q: '$\\dfrac{1 + \\tan^{2} A}{1 + \\cot^{2} A}$ is equal to', o: ['$\\tan^{2} A$', '$\\sec^{2} A$', '$\\cot^{2} A$', '$-1$'], a: 0, why: '$\\frac{\\sec^{2} A}{' + CSC + '^{2} A} = \\frac{\\sin^{2} A}{\\cos^{2} A} = \\tan^{2} A$.', topic: 'identities' },
      { t: 'MCQ', q: '$(\\sec A + \\tan A)(1 - \\sin A)$ is equal to', o: ['$\\sec A$', '$\\sin A$', '$\\cos A$', '$' + CSC + ' A$'], a: 2, why: '$\\frac{1 + \\sin A}{\\cos A} \\times (1 - \\sin A) = \\frac{1 - \\sin^{2} A}{\\cos A} = \\frac{\\cos^{2} A}{\\cos A} = \\cos A$.', topic: 'identities' },
      { t: 'MCQ', q: '$9\\sec^{2} A - 9\\tan^{2} A$ is equal to', o: ['$1$', '$0$', '$8$', '$9$'], a: 3, why: '$9(\\sec^{2} A - \\tan^{2} A) = 9 \\times 1 = 9$.', topic: 'identities' },
      { t: 'MCQ', q: 'If $\\cos A = \\frac{4}{5}$, where A is acute, then $\\tan A$ is', o: ['$\\frac{3}{4}$', '$\\frac{3}{5}$', '$\\frac{4}{3}$', '$\\frac{5}{3}$'], a: 0, why: 'Adjacent 4k, hypotenuse 5k, so opposite 3k and $\\tan A = \\frac{3}{4}$.', topic: 'fromone' },
      { t: 'MCQ', q: 'If $\\sin \\theta - \\cos \\theta = 0$, where $\\theta$ is acute, then $\\sin^{4} \\theta + \\cos^{4} \\theta$ is', o: ['$1$', '$\\frac{3}{4}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'], a: 3, why: '$\\sin \\theta = \\cos \\theta$ means $\\tan \\theta = 1$, so $\\theta = 45^{\\circ}$. Then $\\sin^{4} \\theta + \\cos^{4} \\theta = \\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.', topic: 'useval', lv: 'S' },
      { t: 'MCQ', q: 'If $\\sec \\theta + \\tan \\theta = p$, then $\\sec \\theta - \\tan \\theta$ is', o: ['$p$', '$\\frac{1}{p}$', '$p^{2}$', '$-p$'], a: 1, why: '$(\\sec \\theta + \\tan \\theta)(\\sec \\theta - \\tan \\theta) = \\sec^{2} \\theta - \\tan^{2} \\theta = 1$, so the second factor is $\\frac{1}{p}$.', topic: 'identities', lv: 'S' },
      { t: 'MCQ', q: '$\\sec A$, written in terms of $\\cot A$, is', o: ['$\\frac{\\cot A}{\\sqrt{1 + \\cot^{2} A}}$', '$\\sqrt{1 + \\cot^{2} A}$', '$\\frac{\\sqrt{1 + \\cot^{2} A}}{\\cot A}$', '$\\frac{1}{\\sqrt{1 + \\cot^{2} A}}$'], a: 2, why: '$\\sec^{2} A = 1 + \\tan^{2} A = 1 + \\frac{1}{\\cot^{2} A} = \\frac{1 + \\cot^{2} A}{\\cot^{2} A}$. Option (a) is $\\cos A$ and option (d) is $\\sin A$.', topic: 'identities', lv: 'S' },
      { t: 'MCQ', q: 'As A increases from $0^{\\circ}$ to $90^{\\circ}$, the value of $\\cos A$', o: ['increases from 0 to 1', 'decreases from 1 to 0', 'stays the same', 'increases from 1 without limit'], a: 1, why: '$\\cos 0^{\\circ} = 1$, $\\cos 30^{\\circ} \\approx 0.87$, $\\cos 60^{\\circ} = 0.5$, $\\cos 90^{\\circ} = 0$: it decreases.', topic: 'values' },
      { t: 'MCQ', q: 'If $3\\cot A = 4$, then $\\dfrac{1 - \\tan^{2} A}{1 + \\tan^{2} A}$ is', o: ['$\\frac{1}{4}$', '$\\frac{9}{16}$', '$\\frac{25}{7}$', '$\\frac{7}{25}$'], a: 3, why: '$\\tan A = \\frac{3}{4}$, so $\\frac{1 - 9/16}{1 + 9/16} = \\frac{7/16}{25/16} = \\frac{7}{25}$. (It also equals $\\cos^{2} A - \\sin^{2} A = \\frac{16}{25} - \\frac{9}{25}$.)', topic: 'fromone', lv: 'S' },
      { t: 'AR', as: 'The value $\\sin \\theta = \\frac{4}{3}$ is not possible for an acute angle $\\theta$.', re: 'In a right triangle the hypotenuse is the longest side, so $\\frac{\\text{opposite}}{\\text{hypotenuse}} \\lt 1$.', a: 0, why: 'Both are true and R is exactly why: $\\frac{4}{3} \\gt 1$, but sine of an acute angle is less than 1.', topic: 'ratios' },
      { t: 'AR', as: 'If $\\tan A = 1$ for an acute angle A, then $2\\sin A \\cos A = 1$.', re: 'The value of $\\tan A$ increases as A increases from $0^{\\circ}$ to $90^{\\circ}$.', a: 1, why: 'A is true: $A = 45^{\\circ}$ and $2 \\times \\frac{1}{\\sqrt{2}} \\times \\frac{1}{\\sqrt{2}} = 1$. R is also true, but it is not why A holds.', topic: 'values' },
      { t: 'AR', as: '$\\sin(A + B) = \\sin A + \\sin B$ for all acute angles A and B.', re: 'For $A = 30^{\\circ}$ and $B = 60^{\\circ}$, $\\sin(A + B) = 1$, while $\\sin A + \\sin B = \\frac{1 + \\sqrt{3}}{2}$.', a: 3, why: 'R is a true calculation, and it shows that A is false.', topic: 'useval' },
      { t: 'AR', as: '$\\sec^{2} A - \\tan^{2} A = 1$ for every acute angle A.', re: 'For an acute angle A, $\\sec A \\lt 1$.', a: 2, why: 'A is the identity $1 + \\tan^{2} A = \\sec^{2} A$. R is false: $\\sec A = \\frac{\\text{hypotenuse}}{\\text{adjacent}} \\gt 1$.', topic: 'identities' },
      { t: 'CASE', passage: 'For the school fete, Arjun builds a wheelchair ramp to the stage. The ramp AC rises <b>BC = 0.7 m</b> over a horizontal distance <b>AB = 2.4 m</b>, with the right angle at B. Let A be the angle the ramp makes with the ground.', q: 'How long is the ramp AC?', o: ['$3.1$ m', '$2.5$ m', '$1.7$ m', '$2.6$ m'], a: 1, why: '$AC = \\sqrt{2.4^{2} + 0.7^{2}} = \\sqrt{5.76 + 0.49} = \\sqrt{6.25} = 2.5$ m.', topic: 'ratios' },
      { t: 'CASE', passage: 'For the school fete, Arjun builds a wheelchair ramp to the stage. The ramp AC rises <b>BC = 0.7 m</b> over a horizontal distance <b>AB = 2.4 m</b>, with the right angle at B. Let A be the angle the ramp makes with the ground.', q: 'What is $\\sin A$?', o: ['$\\frac{24}{25}$', '$\\frac{7}{24}$', '$\\frac{25}{7}$', '$\\frac{7}{25}$'], a: 3, why: '$\\sin A = \\frac{BC}{AC} = \\frac{0.7}{2.5} = \\frac{7}{25}$. Option (a) is $\\cos A$ and (b) is $\\tan A$.', topic: 'ratios' },
      { t: 'CASE', passage: 'A rectangular park is <b>40 m long and 30 m wide</b>. Meera walks along the diagonal path from one corner to the opposite corner. Let $\\theta$ be the angle between the diagonal path and the longer side.', q: 'What is $\\cos \\theta$?', o: ['$\\frac{4}{5}$', '$\\frac{3}{5}$', '$\\frac{3}{4}$', '$\\frac{5}{4}$'], a: 0, why: 'The diagonal is $\\sqrt{40^{2} + 30^{2}} = 50$ m. The longer side is adjacent to $\\theta$: $\\cos \\theta = \\frac{40}{50} = \\frac{4}{5}$.', topic: 'fromone' },
      { t: 'CASE', passage: 'A rectangular park is <b>40 m long and 30 m wide</b>. Meera walks along the diagonal path from one corner to the opposite corner. Let $\\theta$ be the angle between the diagonal path and the longer side.', q: 'What is $\\sin \\theta + \\cos \\theta$?', o: ['$1$', '$\\frac{12}{25}$', '$\\frac{7}{5}$', '$\\frac{7}{4}$'], a: 2, why: '$\\sin \\theta = \\frac{30}{50} = \\frac{3}{5}$ and $\\cos \\theta = \\frac{4}{5}$, so the sum is $\\frac{7}{5}$. (It is $\\sin^{2} \\theta + \\cos^{2} \\theta$ that equals 1.)', topic: 'fromone' }
    ],
    cards: [
      ['$\\sin A$ in a right triangle?', 'Opposite side over hypotenuse.'],
      ['$\\cos A$ in a right triangle?', 'Adjacent side over hypotenuse.'],
      ['$\\tan A$ in two ways?', 'Opposite over adjacent, or $\\frac{\\sin A}{\\cos A}$.'],
      ['Reciprocal of $\\sec A$?', '$\\cos A$.'],
      ['Values of $\\sin$ at 0°, 30°, 45°, 60°, 90°?', '$0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1$.'],
      ['Values of $\\tan$ at 0°, 30°, 45°, 60°, 90°?', '$0, \\frac{1}{\\sqrt{3}}, 1, \\sqrt{3}$, not defined.'],
      ['$\\sec 30^{\\circ}$ and $' + CSC + ' 60^{\\circ}$?', 'Both are $\\frac{2}{\\sqrt{3}}$.'],
      ['Which ratios are not defined at 0° and 90°?', '$\\cot 0^{\\circ}$ and $' + CSC + ' 0^{\\circ}$; $\\tan 90^{\\circ}$ and $\\sec 90^{\\circ}$.'],
      ['How do 30° and 60° values come from a triangle?', 'Halve an equilateral triangle of side 2a: sides a, $a\\sqrt{3}$, 2a.'],
      ['$\\sin^{2} A + \\cos^{2} A = ?$', '1, for $0^{\\circ} \\le A \\le 90^{\\circ}$.'],
      ['$\\sec^{2} A - \\tan^{2} A = ?$', '1.'],
      ['$' + CSC + '^{2} A - \\cot^{2} A = ?$', '1.'],
      ['If $\\tan A = \\frac{p}{q}$, the hypotenuse is?', '$k\\sqrt{p^{2} + q^{2}}$ when the legs are pk and qk.'],
      ['Is $\\sin(A + B) = \\sin A + \\sin B$?', 'No. Try $A = 30^{\\circ}$, $B = 60^{\\circ}$.'],
      ['Can $\\sec A$ be 0.5 for an acute angle A?', 'No: $\\sec A = \\frac{\\text{hypotenuse}}{\\text{adjacent}} \\gt 1$.'],
      ['First move when an identity proof is stuck?', 'Write every ratio in terms of $\\sin$ and $\\cos$.']
    ],
    exam: {
      intro: 'Unit V, Trigonometry, is worth 12 marks, shared between this chapter and Chapter 9. From Chapter 8 the board usually asks one-mark questions on values, ratios and identities (often including an assertion-reason), and a two- or three-mark question that is either an evaluation with standard angles, a “find all ratios from one” question, or an identity proof. The exact split changes from year to year, so prepare every topic.',
      steps: ['Learn the table of values and write it at the top of your rough work before you start the trigonometry questions.', 'For “find the other ratios”, take the sides as multiples of k, show the Pythagoras line, then write each ratio.', 'When evaluating, write each value in brackets, square it, and only then add or subtract.', 'For an identity, start from one side, convert to sine and cosine if needed, and end with “= RHS”.', 'For equations like $\\tan(A + B) = \\sqrt{3}$, write the angle sum and difference as two equations and solve them together.'],
      present: ['Draw and label a right triangle for any ratio question, marking the angle you are using.', 'In identity proofs, name the identity you use beside the line where you use it.', 'Write the final answer clearly: “Hence $\\sin A = \\frac{15}{17}$” or “= RHS. Hence proved.”'],
      traps: ['Squaring the angle instead of the value: $\\sin^{2} 30^{\\circ} = \\frac{1}{4}$, not $\\frac{1}{2}$.', 'Writing $\\tan 90^{\\circ} = 0$ or 1: it is not defined.', 'Mixing up opposite and adjacent when the question uses angle C instead of angle A.', 'Proving an identity by cross-multiplying both sides.'],
      plan: [['Day 1', 'The six ratios and finding all ratios from one. Use the triangle lab, then do 10 questions in the “One ratio gives the rest” lab.'], ['Day 2', 'The table of values: derive it from the two triangles, sort the values lab twice, and evaluate 10 expressions in the standard-angle lab.'], ['Day 3', 'Finding angles and sides with standard angles, then the three identities and the four worked proofs.'], ['Day 4', 'Rebuild the proof in the order lab, do all the practice questions, flip the memory cards, and check the Exam weight tab.']]
    }
  };
})();
