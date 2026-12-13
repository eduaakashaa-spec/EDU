/* Maths Studio (Class 11), Chapter 5 Linear Inequalities: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function mn(v) { return String(v).replace('-', '−'); }
  // nl(o): number lines from o.a to o.b with evenly spaced ticks o.t (values; labels o.tl if given), one row per entry of o.rows:
  // { seg: [x1, x2, open1, open2] } a segment, { ray: [x, +1 or -1, open] } a ray, { dots: [...] } separate points, lab: a name on the left, c: colour.
  // Tick labels go under the last row only (o.every: under each row). o.cap: a caption.
  function nl(o) {
    var w = o.w || 196, L = o.lw || 0, m = 14, rh = o.rh || 26, rows = o.rows, top = o.top || 12, X = function (v) { return L + m + (v - o.a) / (o.b - o.a) * (w - L - 2 * m); };
    var h = top + rows.length * rh + 12 + (o.cap ? 18 : 0), s = '';
    rows.forEach(function (r, i) {
      var y = top + i * rh + 8, c = r.c || C.or, last = i === rows.length - 1;
      s += F.line(L + 4, y, w - 6, y, { c: C.mut, w: 1.1 }) + '<path d="M' + (w - 3) + ' ' + y + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
      (o.t || []).forEach(function (v, j) { s += F.line(X(v), y - 3.5, X(v), y + 3.5, { c: C.mut, w: 1 }); if (last || o.every) s += F.lab(X(v), y + 13, o.tl ? o.tl[j] : mn(v), { s: 9.5, c: C.mut }); });
      if (r.seg) { s += F.line(X(r.seg[0]), y, X(r.seg[1]), y, { c: c, w: 4 }); s += end(X(r.seg[0]), y, r.seg[2], c) + end(X(r.seg[1]), y, r.seg[3], c); }
      if (r.ray) { var x = X(r.ray[0]), xe = r.ray[1] > 0 ? w - 8 : L + 6; s += F.line(x, y, xe, y, { c: c, w: 4 }) + '<path d="M' + n1(xe + r.ray[1] * 4) + ' ' + y + ' l' + (-r.ray[1] * 8) + ' -5 v10 z" fill="' + c + '"/>' + end(x, y, r.ray[2], c); }
      (r.dots || []).forEach(function (v) { s += F.dot(X(v), y, c, 4); });
      if (r.lab) s += T(L - 2, y, r.lab, { s: 10, c: c, a: 'end' });
    });
    if (o.cap) s += T(w / 2, h - 9, o.cap, { s: 10.5, c: o.capc || C.navy });
    return F.svg(w, h, s, o.label);
  }
  function end(x, y, open, c) { return open ? F.circ(x, y, 4.4, { fill: '#ffffff', c: c, w: 1.9 }) : F.dot(x, y, c, 4.8); }

  // ---- figures (each a function, so every place gets its own copy)
  function figStrict() { return nl({ a: -2, b: 6, t: [0, 2, 4], lw: 44, rows: [{ ray: [2, -1, 1], lab: 'x < 2' }, { ray: [2, 1, 0], lab: 'x ≥ 2', c: C.navy }], label: 'x less than 2: a ray to the left with a hollow circle at 2; x at least 2: a ray to the right with a filled circle at 2' }); }
  function figNat() { return nl({ a: -1, b: 6, t: [0, 1, 2, 3, 4, 5], rows: [{ dots: [1, 2, 3, 4] }], cap: '24x < 100, x ∈ ℕ: {1, 2, 3, 4}', label: 'the natural numbers 1, 2, 3 and 4 marked as separate dots: the solutions of 24x less than 100' }); }
  function figFlip() {
    var w = 200, m = 14, a = -6, b = 6, X = function (v) { return m + (v - a) / (b - a) * (w - 2 * m); }, y = 50, s = '';
    s += F.line(4, y, w - 6, y, { c: C.mut, w: 1.1 }) + '<path d="M' + (w - 3) + ' ' + y + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
    [-5, -2, 0, 2, 5].forEach(function (v) { s += F.line(X(v), y - 3.5, X(v), y + 3.5, { c: C.mut, w: 1 }) + F.lab(X(v), y + 14, mn(v), { s: 9.5, c: C.mut }); });
    s += F.dot(X(2), y, C.navy, 4.4) + F.dot(X(5), y, C.navy, 4.4) + F.dot(X(-2), y, C.or, 4.4) + F.dot(X(-5), y, C.or, 4.4);
    s += F.curly(X(2), y - 7, X(-2), y - 7, { bow: 14 }) + F.curly(X(5), y - 7, X(-5), y - 7, { bow: 24 });
    s += T(w / 2, 86, '2 < 5, but −2 > −5', { s: 10.5, c: C.or }) + T(w / 2, 100, 'multiply by −1: the order turns round', { s: 9.5, c: C.ink, b: 0 });
    return F.svg(w, 108, s, 'multiplying by −1 reflects the number line in 0: 2 and 5 go to −2 and −5, and the smaller number becomes the larger');
  }
  function figLeft3() { return nl({ a: -6, b: 2, t: [-5, -4, -3, -2, -1, 0, 1], rows: [{ ray: [-3, -1, 1] }], cap: '−4x > 12 ⟹ x < −3', label: 'a ray to the left from a hollow circle at −3: x less than −3' }); }
  function figLeft6() { return nl({ a: -9, b: 1, t: [-8, -6, -4, -2, 0], rows: [{ ray: [-6, -1, 1] }], cap: 'x < −6, that is (−∞, −6)', label: 'a ray to the left from a hollow circle at −6: x less than −6' }); }
  function figRight1() { return nl({ a: -2, b: 5, t: [-1, 0, 1, 2, 3, 4], rows: [{ ray: [1, 1, 0] }], cap: 'x ≥ 1, that is [1, ∞)', label: 'a ray to the right from a filled circle at 1: x greater than or equal to 1' }); }
  function figSystem(big) {
    return nl({ w: big ? 230 : 200, a: 0, b: 8, t: [0, 2, 4, 6, 8], lw: 44, rh: big ? 28 : 25, rows: [{ ray: [6, -1, 1], lab: 'x < 6', c: C.navy }, { ray: [2, 1, 0], lab: 'x ≥ 2', c: C.navy }, { seg: [2, 6, 0, 1], lab: 'both' }], cap: 'common part: [2, 6)', capc: C.or,
      label: 'a system: x less than 6 and x at least 2 drawn on separate lines; the part common to both is from 2 included to 6 excluded' });
  }
  function figNoSol() { return nl({ a: 0, b: 6, t: [1, 2, 3, 4, 5], lw: 44, rows: [{ ray: [3, 1, 1], lab: 'x > 3', c: C.navy }, { ray: [2, -1, 1], lab: 'x < 2', c: C.navy }], cap: 'no common part: no solution', capc: C.bad, label: 'x greater than 3 points right and x less than 2 points left; the rays never overlap, so the system has no solution' }); }
  function figDouble() { return nl({ a: -14, b: 10, t: [-34 / 3, 0, 22 / 3], tl: ['−34/3', '0', '22/3'], rows: [{ seg: [-34 / 3, 22 / 3, 0, 0] }], cap: '−34/3 ≤ x ≤ 22/3', label: 'a segment with filled circles at −34/3 and 22/3: the solution of the double inequality' }); }
  function figMarks() { return nl({ a: 80, b: 100, t: [80, 84, 88, 92, 96, 100], rows: [{ seg: [88, 100, 0, 0] }], cap: '88 ≤ x ≤ 100', label: 'a segment from 88 to 100 with both ends filled: the possible marks in the third test' }); }
  function figTemp() { return nl({ a: 16, b: 28, t: [18, 20, 25], rows: [{ seg: [20, 25, 1, 1] }], cap: '20 < C < 25', label: 'a segment from 20 to 25 with hollow ends: the temperature in degrees Celsius strictly between 20 and 25' }); }
  function figWavy(big) {
    var w = big ? 230 : 200, m = 16, a = -4.5, b = 5, X = function (v) { return m + (v - a) / (b - a) * (w - 2 * m); }, y = 52, s = '', P = [-2, 1, 3], i;
    s += F.line(4, y, w - 6, y, { c: C.mut, w: 1.1 }) + '<path d="M' + (w - 3) + ' ' + y + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
    var d = 'M' + n1(X(a + 0.2)) + ' ' + (y + 18), xs = [a + 0.2].concat(P).concat([b - 0.4]);
    for (i = 0; i < xs.length - 1; i++) { var x1 = X(xs[i]), x2 = X(xs[i + 1]), up = i % 2 === 1; d += ' Q' + n1((x1 + x2) / 2) + ' ' + (up ? y - 40 : y + 40) + ' ' + n1(x2) + ' ' + (i === xs.length - 2 ? y - 18 : y); }
    s += F.path(d, { c: C.or, w: 1.8 });
    [['−', -3.4], ['+', -0.5], ['−', 2], ['+', 4.1]].forEach(function (g) { s += T(X(g[1]), g[0] === '+' ? y - 32 : y + 34, g[0], { s: 14, c: g[0] === '+' ? C.ok : C.bad }); });
    s += F.dot(X(-2), y, C.navy, 4.4) + F.dot(X(1), y, C.navy, 4.4) + F.circ(X(3), y, 4.4, { fill: '#ffffff', c: C.navy, w: 1.9 });
    P.forEach(function (v, j) { s += F.lab(X(v) + [9, -9, 9][j], y + 14, mn(v), { s: 9.5, c: C.mut }); });
    s += T(w / 2, 100, '≤ 0: (−∞, −2] ∪ [1, 3)', { s: 10.5, c: C.navy });
    return F.svg(w, 108, s, 'wavy curve for (x − 1)(x + 2) over (x − 3): critical points −2, 1 and 3; the sign is plus to the right of 3 and changes at each point; 3 is hollow because it makes the denominator zero');
  }
  function figTable() {
    var s = F.grid(8, 6, [66, 56, 62], 17, [['inequality', 'interval', 'ends'], ['x < a', '(−∞, a)', 'a out'], ['x ≤ a', '(−∞, a]', 'a in'], ['x > a', '(a, ∞)', 'a out'], ['x ≥ a', '[a, ∞)', 'a in'], ['a < x ≤ b', '(a, b]', 'a out, b in']], { s: 10 });
    return F.svg(200, 112, s, 'table matching inequalities with interval notation: a round bracket leaves the end out, a square bracket keeps it in');
  }

  window.SX = {
    studio: 'maths11', id: 'ch5',

    sheet: {
      title: 'Linear Inequalities',
      sub: 'The two rules, solving in one variable, number-line graphs, systems and word problems, on one page.',
      parts: [
        { name: 'Inequalities and the rules', panels: [
          { name: 'Inequality', fig: figStrict(), f: ['$ax + b \\lt 0$, $ax + b \\le 0$, $ax + b \\gt 0$, $ax + b \\ge 0$, $a \\ne 0$'],
            pts: ['$\\lt$, $\\gt$: strict. $\\le$, $\\ge$: slack, they allow equality', 'A solution makes the inequality a true statement'] },
          { name: 'The set of allowed $x$', fig: figNat(), f: ['$24x \\lt 100 \\Rightarrow x \\lt \\dfrac{25}{6}$'],
            pts: ['$x \\in \\mathbb{N}$: $\\{1, 2, 3, 4\\}$', '$x \\in \\mathbb{Z}$: $\\{\\dots, -1, 0, 1, 2, 3, 4\\}$', '$x \\in \\mathbb{R}$: $\\left(-\\infty, \\dfrac{25}{6}\\right)$'] },
          { name: 'Rule 1: add or subtract', f: ['$a \\lt b \\Rightarrow a \\pm c \\lt b \\pm c$'],
            pts: ['Move a term across and change its sign, as in an equation', 'The inequality sign stays the same'] },
          { name: 'Rule 2: multiply or divide', fig: figFlip(), f: ['$a \\lt b,\\ c \\gt 0 \\Rightarrow ac \\lt bc$', '$a \\lt b,\\ c \\lt 0 \\Rightarrow ac \\gt bc$'],
            pts: ['By a negative number: reverse the sign', 'Never multiply by an expression whose sign is unknown'] },
          { name: 'Steps to solve', f: ['$5x - 3 \\lt 3x + 1 \\Rightarrow 2x \\lt 4 \\Rightarrow x \\lt 2$'],
            pts: ['Remove brackets; clear fractions with the LCM', 'Collect $x$ on one side; divide, reversing the sign if the coefficient is negative', 'If $x$ cancels: a true statement gives all real $x$; a false one gives no solution'] }
        ] },
        { name: 'Graphs, systems and problems', panels: [
          { name: 'On the number line', fig: figRight1(), pts: ['Hollow circle: end left out ($\\lt$, $\\gt$). Filled circle: end included ($\\le$, $\\ge$)', 'Shade a ray or a segment; for $x \\in \\mathbb{Z}$ or $\\mathbb{N}$ mark only dots'] },
          { name: 'Interval notation', fig: figTable(), pts: ['$\\infty$ and $-\\infty$ always take a round bracket'] },
          { name: 'System of inequalities', fig: figSystem(), f: ['$3x - 7 \\lt 5 + x$ and $11 - 5x \\le 1$', '$x \\lt 6$ and $x \\ge 2 \\Rightarrow x \\in [2, 6)$'],
            pts: ['Solve each one, then take the common part'] },
          { name: 'No common part', fig: figNoSol(), f: ['$2x + 1 \\gt 7$ and $3x - 2 \\lt 4$'],
            pts: ['$x \\gt 3$ and $x \\lt 2$ never hold together: no solution'] },
          { name: 'Double inequality', fig: figDouble(), f: ['$-5 \\le \\dfrac{2 - 3x}{4} \\le 9$', '$-20 \\le 2 - 3x \\le 36 \\Rightarrow -22 \\le -3x \\le 34$'],
            pts: ['Do each step to all three parts', 'Dividing by $-3$ reverses both signs: $-\\dfrac{34}{3} \\le x \\le \\dfrac{22}{3}$'] },
          { name: 'Word problems', fig: figMarks(), pts: ['At least: $\\ge$. At most, not more than: $\\le$', 'More than: $\\gt$. Less than: $\\lt$. Between: a double inequality', 'Check the answer against the conditions, such as marks out of $100$'] },
          { name: 'Quotients and products', given: 'JEE; beyond the CBSE paper', fig: figWavy(), f: ['$\\dfrac{(x - 1)(x + 2)}{x - 3} \\le 0$'],
            pts: ['Mark the zeros of each factor; signs alternate from $+$ on the right', 'A zero of the denominator is always left out'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Clear fractions by multiplying by the LCM: it is positive, so the sign stays', 'Test one number from your answer in the original inequality', 'For a system, draw each solution on its own line, one under the other'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Dividing by a negative number and keeping the sign', 'Shading a whole ray when $x$ must be an integer', 'Using a filled circle for a strict inequality', 'Cross-multiplying by $x - 3$ when its sign is unknown', 'Writing $[a, \\infty]$: infinity is never included'] },
        { kind: 'key', title: 'Syllabus note', items: ['The rationalised NCERT book keeps one variable only', 'Graphs of linear inequalities in two variables were removed; half-planes return in Class 12 Linear Programming'] }
      ]
    },

    tips: {
      title: 'Linear Inequalities',
      tagline: 'Solve it like an equation, and turn the sign round for a negative.',
      about: { text: 'A <b>linear inequality</b> in one variable compares $ax + b$ with $0$ using $\\lt$, $\\gt$, $\\le$ or $\\ge$. You may add, subtract, multiply or divide both sides as in an equation, with one change: multiplying or dividing by a <b>negative</b> number <b>reverses</b> the sign. The answer is a set of numbers, shown on a <b>number line</b> or in interval notation.', fig: figFlip() },
      example: { text: 'Solve $\\dfrac{3x - 4}{2} \\ge \\dfrac{x + 1}{4} - 1$. Multiply by $4$ (positive): $2(3x - 4) \\ge (x + 1) - 4$, so $6x - 8 \\ge x - 3$. Then $5x \\ge 5$, so $x \\ge 1$. On the number line: a filled circle at $1$ and a ray to the right, that is $[1, \\infty)$.', fig: figRight1() },
      remember: ['Adding, subtracting and positive factors keep the sign', 'A negative factor reverses the sign', 'Hollow circle for $\\lt$, $\\gt$; filled circle for $\\le$, $\\ge$', 'A system needs the common part of all the solutions'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Turn the sign for a negative', how: 'When you divide by a negative coefficient, write the new sign at once, before you simplify anything else.', fig: figLeft3(),
          ex: ['$-4x \\gt 12$: divide by $-4$, so $x \\lt -3$', '$5 - 2x \\le 11 \\Rightarrow -2x \\le 6 \\Rightarrow x \\ge -3$'] },
        { icon: 'sigma', col: 'or', title: 'Clear fractions with the LCM', how: 'Multiply every term by the LCM of the denominators. It is positive, so the sign stays.', fig: figLeft6(),
          ex: ['$\\dfrac{x}{3} \\gt \\dfrac{x}{2} + 1$: multiply by $6$, $2x \\gt 3x + 6$', '$-x \\gt 6$, so $x \\lt -6$'] },
        { icon: 'target', col: 'teal', title: 'Whole numbers: list them', how: 'If $x$ must be a natural number or an integer, solve over the reals first, then list the allowed values and mark them as dots.', fig: figNat(),
          ex: ['$24x \\lt 100 \\Rightarrow x \\lt 4.1\\overline{6}$', '$x \\in \\mathbb{N}$: $\\{1, 2, 3, 4\\}$; $x \\in \\mathbb{Z}$: $\\{\\dots, -1, 0, 1, 2, 3, 4\\}$'] },
        { icon: 'bulb', col: 'ok', title: 'When x disappears', how: 'If the $x$ terms cancel, read the number statement that is left. True: every real $x$ works. False: nothing works.',
          ex: ['$2(x + 3) \\gt 2x - 1 \\Rightarrow 6 \\gt -1$, true: all real $x$', '$3x - 4 \\lt 3(x - 2) \\Rightarrow -4 \\lt -6$, false: no solution'] },
        { icon: 'layers', col: 'vio', title: 'Three parts at once', how: 'In a double inequality, add, subtract, multiply or divide all three parts together. A negative divisor reverses both signs.', fig: figDouble(),
          ex: ['$-5 \\le \\dfrac{2 - 3x}{4} \\le 9 \\Rightarrow -22 \\le -3x \\le 34$', 'Divide by $-3$: $\\dfrac{22}{3} \\ge x \\ge -\\dfrac{34}{3}$'] },
        { icon: 'split', col: 'amber', title: 'System: stack and overlap', how: 'Draw each solution on its own number line, one under the other. The answer is where all of them are shaded.', fig: figSystem(),
          ex: ['$3x - 7 \\lt 5 + x \\Rightarrow x \\lt 6$; $11 - 5x \\le 1 \\Rightarrow x \\ge 2$', 'Common part: $2 \\le x \\lt 6$, that is $[2, 6)$'] },
        { icon: 'pencil', col: 'navy', title: 'Words to signs', how: 'Name the unknown, translate at least as $\\ge$ and at most as $\\le$, solve, then apply the real limits of the problem.', fig: figMarks(),
          ex: ['Marks $72$ and $65$; average at least $75$: $\\dfrac{72 + 65 + x}{3} \\ge 75$', '$137 + x \\ge 225 \\Rightarrow x \\ge 88$; out of $100$: $88 \\le x \\le 100$'] },
        { icon: 'flame', col: 'or', title: 'Change the units inside', how: 'Substitute the formula into the double inequality and solve for the new variable, keeping the strict signs.', fig: figTemp(),
          ex: ['$68 \\lt F \\lt 77$ with $F = \\dfrac{9}{5}C + 32$', '$36 \\lt \\dfrac{9}{5}C \\lt 45 \\Rightarrow 20 \\lt C \\lt 25$'] },
        { icon: 'graph', col: 'teal', title: 'Wavy curve (JEE)', how: 'Never cross-multiply. Mark the zeros of every factor, start with $+$ on the right and change sign at each one. Leave out the zeros of the denominator.', fig: figWavy(),
          ex: ['$\\dfrac{(x - 1)(x + 2)}{x - 3} \\le 0$: critical points $-2, 1, 3$', 'Answer: $(-\\infty, -2] \\cup [1, 3)$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Solve and graph', note: 'One inequality, answer on the number line', fig: figRight1() },
        { name: 'System', note: 'Two inequalities, common part', fig: figSystem() },
        { name: 'Double inequality', note: 'All three parts at once', fig: figDouble() },
        { name: 'Word problem', note: 'Marks, ages, temperatures, numbers', fig: figMarks() }
      ] },
      checklist: ['Can you state the two rules and when the sign reverses?', 'Can you solve an inequality with brackets and fractions?', 'Can you show a solution on the number line with the right circles?', 'Can you solve a system and a double inequality?', 'Can you turn a word problem into an inequality and check the answer?'],
      motto: 'Same steps as an equation; negative factor, turn the sign.'
    },

    map: {
      title: 'Linear Inequalities',
      theme: 'Keeping order on the number line',
      big: 'An inequality keeps the order of two quantities. Equal additions and positive factors keep that order; a negative factor turns it round. The answer is a set of numbers, drawn as rays and segments on the number line, and a system keeps only the common part.',
      hub: { name: 'Common part on the number line', fig: figSystem(1), f: ['$c \\gt 0$: sign stays', '$c \\lt 0$: sign reverses', 'system $=$ common part'] },
      nodes: [
        { name: 'Inequality', fig: figStrict(), key: '$\\lt$, $\\gt$, $\\le$, $\\ge$', note: 'Strict or slack.' },
        { name: 'Allowed values of x', fig: figNat(), key: '$\\mathbb{N}$, $\\mathbb{Z}$ or $\\mathbb{R}$', note: 'The same inequality, different answers.' },
        { name: 'Rule 1', key: '$a \\lt b \\Rightarrow a + c \\lt b + c$', note: 'Add or subtract freely.' },
        { name: 'Rule 2', fig: figFlip(), key: '$c \\lt 0$: $ac \\gt bc$', note: 'A negative factor reverses the sign.' },
        { name: 'Number line', fig: figRight1(), key: 'hollow: out; filled: in', note: 'Rays, segments or dots.' },
        { name: 'Systems and double', fig: figDouble(), key: 'take the common part', note: 'Rays pointing apart: no solution.' },
        { name: 'Word problems', key: 'at least $\\ge$, at most $\\le$', note: 'Check against the real limits.' },
        { name: 'Quotients (JEE)', fig: figWavy(), key: 'wavy curve, no cross-multiplying', note: 'Beyond the CBSE paper.' }
      ],
      links: [[0, 1, 'solutions depend on'], [2, 4, 'solve, then draw'], [3, 4, 'solve, then draw'], [4, 5, 'overlap the pictures'], [5, 6, 'model the limits'], [3, 7, 'signs of factors']],
      flow: { title: 'How to solve a linear inequality', steps: ['Remove brackets and clear fractions with the LCM', 'Collect the $x$ terms on one side', 'Divide by the coefficient; reverse the sign if it is negative', 'Restrict to $\\mathbb{N}$, $\\mathbb{Z}$ or $\\mathbb{R}$ as asked', 'Draw the answer and test one value'] },
      numbers: [['$2$', 'rules for solving'], ['$4$', 'inequality signs: $\\lt$, $\\gt$, $\\le$, $\\ge$'], ['$1$', 'variable in the rationalised syllabus']],
      connect: { before: ['Chapter 1: intervals', 'Class 10: linear equations'], after: ['Class 12: increasing and decreasing functions', 'Class 12: linear programming', 'JEE: quadratic and modulus inequalities'] }
    }
  };
})();
