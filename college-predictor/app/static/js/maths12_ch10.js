/* Maths Studio (Class 12): Chapter 10, Vector Algebra. Content and labs; the page engine is maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var UN = ['\\hat{i}', '\\hat{j}', '\\hat{k}'];
  /* a number for TeX (hyphen minus, at most 2 decimals) */
  function n2(v, d) { var x = +(+v).toFixed(d == null ? 2 : d); if (x === 0) x = 0; return String(x); }
  /* a number in brackets when negative, for substitution lines */
  function br(v) { return v < 0 ? '(' + n2(v) + ')' : n2(v); }
  /* TeX for x i + y j (+ z k) */
  function vt(a) {
    var s = '', i, c, m;
    for (i = 0; i < a.length; i++) { c = +(+a[i]).toFixed(2); if (c === 0) continue; m = Math.abs(c); s += (c < 0 ? (s ? ' - ' : '-') : (s ? ' + ' : '')) + (m === 1 ? '' : String(m)) + UN[i]; }
    return s || '\\vec{0}';
  }
  function clamp(v, lo, hi) { v = +v; if (!isFinite(v)) v = 0; return Math.max(lo, Math.min(hi, v)); }
  function snap(v, s) { return Math.round(v / s) * s; }
  /* a square-grid plane centred on the origin: half = half-height in units. Returns pixel maps and their inverses. */
  function plane(C, half) {
    var g = C.g, u = (C.h - 16) / (2 * half), cx = C.w / 2, cy = C.h / 2, hx = Math.min(9, Math.floor((C.w / 2 - 4) / u)), i;
    var X = function (x) { return cx + x * u; }, Y = function (y) { return cy - y * u; };
    for (i = -hx; i <= hx; i++) H.line(g, X(i), Y(-half), X(i), Y(half), '#eef1f7', 1);
    for (i = -half; i <= half; i++) H.line(g, X(-hx), Y(i), X(hx), Y(i), '#eef1f7', 1);
    H.line(g, X(-hx), cy, X(hx), cy, INK, 1.2); H.line(g, cx, Y(-half), cx, Y(half), INK, 1.2);
    for (i = -hx; i <= hx; i++) if (i && i % 2 === 0) H.lab(g, H.fx(i, 0), X(i), cy + 12, GREY, 'center', '10px sans-serif');
    for (i = -half; i <= half; i++) if (i && i % 2 === 0) H.lab(g, H.fx(i, 0), cx - 5, Y(i) + 3, GREY, 'right', '10px sans-serif');
    H.lab(g, 'x', X(hx) - 4, cy - 6, INK, 'right', 'italic 12px serif'); H.lab(g, 'y', cx + 6, Y(half) + 10, INK, 'left', 'italic 12px serif');
    return { X: X, Y: Y, u: u, hx: hx, ix: function (px) { return (px - cx) / u; }, iy: function (py) { return (cy - py) / u; } };
  }

  var T = [], SIM = {};

  T.push({
    id: 'basics', icon: '🧭', name: 'Vectors, magnitude and direction cosines',
    idea: 'A scalar has only a size, such as mass or temperature. A vector has a size and a direction, such as displacement, velocity or force, and is drawn as a directed line segment $\\overrightarrow{AB}$. Its length is the magnitude $|\\overrightarrow{AB}|$. The direction of a vector is fixed by the angles $\\alpha, \\beta, \\gamma$ it makes with the positive $x$, $y$ and $z$ axes. The cosines of these angles are its direction cosines $l, m, n$, and any three numbers proportional to them are direction ratios.',
    f: [
      ['|\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}', 'Magnitude of $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$. It is never negative.'],
      ['l = \\cos\\alpha,\\; m = \\cos\\beta,\\; n = \\cos\\gamma', 'Direction cosines: $\\alpha, \\beta, \\gamma$ are the angles with the positive $x$, $y$, $z$ axes.'],
      ['l = \\dfrac{x}{|\\vec{r}|},\\; m = \\dfrac{y}{|\\vec{r}|},\\; n = \\dfrac{z}{|\\vec{r}|}', 'Direction cosines from the components. Divide each component by the magnitude.'],
      ['l^2 + m^2 + n^2 = 1', 'True for every non-zero vector. Use it to find a missing angle.'],
      ['\\dfrac{l}{a} = \\dfrac{m}{b} = \\dfrac{n}{c}', 'Direction ratios $a, b, c$ are proportional to $l, m, n$. The components $x, y, z$ are one set of direction ratios.'],
      ['\\vec{r} = |\\vec{r}|\\,(l\\hat{i} + m\\hat{j} + n\\hat{k})', 'A vector rebuilt from its magnitude and direction cosines.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the magnitude and the direction cosines of $\\vec{a} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$.',
        steps: ['$|\\vec{a}| = \\sqrt{2^2 + (-3)^2 + 6^2}$', '$= \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$', 'Direction cosines are $\\dfrac{x}{|\\vec{a}|}, \\dfrac{y}{|\\vec{a}|}, \\dfrac{z}{|\\vec{a}|}$.', '$l = \\dfrac{2}{7},\\; m = -\\dfrac{3}{7},\\; n = \\dfrac{6}{7}$', 'Check: $\\dfrac{4 + 9 + 36}{49} = 1$.'],
        ans: '$|\\vec{a}| = 7$ and the direction cosines are $\\dfrac{2}{7}, -\\dfrac{3}{7}, \\dfrac{6}{7}$.' },
      { tag: 'Board 3 marks', q: 'A vector $\\vec{r}$ of magnitude $8$ makes an angle of $60^\\circ$ with the $x$-axis, $45^\\circ$ with the $y$-axis and an acute angle $\\gamma$ with the $z$-axis. Find $\\gamma$ and $\\vec{r}$.',
        steps: ['$l = \\cos 60^\\circ = \\dfrac{1}{2}$, $m = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}$', 'Use $l^2 + m^2 + n^2 = 1$: $\\dfrac{1}{4} + \\dfrac{1}{2} + n^2 = 1$', '$n^2 = \\dfrac{1}{4}$, so $n = \\pm\\dfrac{1}{2}$', '$\\gamma$ is acute, so $n = \\dfrac{1}{2}$ and $\\gamma = 60^\\circ$.', '$\\vec{r} = 8\\left(\\dfrac{1}{2}\\hat{i} + \\dfrac{1}{\\sqrt{2}}\\hat{j} + \\dfrac{1}{2}\\hat{k}\\right)$'],
        ans: '$\\gamma = 60^\\circ$ and $\\vec{r} = 4\\hat{i} + 4\\sqrt{2}\\,\\hat{j} + 4\\hat{k}$.' },
      { tag: 'JEE', q: 'A vector of magnitude $3\\sqrt{3}$ is equally inclined to the three coordinate axes. Find the vector.',
        steps: ['Equally inclined means $l = m = n$.', '$l^2 + m^2 + n^2 = 1 \\Rightarrow 3l^2 = 1$', '$l = m = n = \\pm\\dfrac{1}{\\sqrt{3}}$', '$\\vec{r} = \\pm 3\\sqrt{3}\\cdot\\dfrac{1}{\\sqrt{3}}(\\hat{i} + \\hat{j} + \\hat{k})$'],
        ans: '$\\vec{r} = \\pm 3(\\hat{i} + \\hat{j} + \\hat{k})$. The angle with each axis is $\\cos^{-1}\\dfrac{1}{\\sqrt{3}}$ or its supplement.' }
    ],
    rules: [
      ['Direction cosines are unique, direction ratios are not.', 'A vector and its negative have direction cosines of opposite signs. $2, -3, 6$ and $4, -6, 12$ are both direction ratios of the same vector.'],
      ['To turn direction ratios $a, b, c$ into direction cosines, divide by $\\sqrt{a^2 + b^2 + c^2}$.', 'For a vector the sign is fixed by its components. Only for a line (Chapter 11) do you write $\\pm$.'],
      ['The angles $\\alpha, \\beta, \\gamma$ lie between $0$ and $\\pi$.', 'They do not add up to a fixed number. Only $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ is fixed.']
    ],
    hooks: [
      ['“Component over magnitude”', 'Each direction cosine is one component divided by the magnitude, so the unit vector is $l\\hat{i} + m\\hat{j} + n\\hat{k}$.'],
      ['Squares add to 1, sines add to 2', '$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ gives $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$.']
    ],
    mist: ['Writing $|\\vec{a}| = \\sqrt{2^2 - 3^2 + 6^2}$. The square of a negative component is positive.', 'Giving direction ratios when the question asks for direction cosines.', 'Taking both signs of $n$ when the question says the angle is acute (or obtuse).'],
    board: 'One MCQ on magnitude, direction cosines or the angle with an axis. “Equally inclined to the axes” and “find the third angle” are the usual forms.',
    jee: 'Direction cosines appear inside 3D geometry questions. The identity $l^2 + m^2 + n^2 = 1$ is used to fix an unknown component or angle.',
    sim: 'dc'
  });

  T.push({
    id: 'types', icon: '🗂️', name: 'Types of vectors and position vector',
    idea: 'The position vector of a point $P(x, y, z)$ is $\\overrightarrow{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}$, drawn from the origin $O$. A zero vector has magnitude $0$ and no fixed direction. A unit vector has magnitude $1$. Two vectors are equal when they have the same magnitude and the same direction, wherever they start. Vectors are collinear (parallel) when they lie along the same line or parallel lines, which means one is a scalar multiple of the other. The negative of $\\vec{a}$ has the same magnitude and the opposite direction.',
    f: [
      ['\\overrightarrow{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}', 'Position vector of the point $P(x, y, z)$.'],
      ['\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|}', 'Unit vector in the direction of $\\vec{a}$ (for $\\vec{a} \\ne \\vec{0}$).'],
      ['\\vec{a} = \\vec{b} \\iff a_1 = b_1,\\, a_2 = b_2,\\, a_3 = b_3', 'Equal vectors have equal corresponding components.'],
      ['\\vec{b} = \\lambda\\vec{a}', 'Condition for $\\vec{a}$ and $\\vec{b}$ to be collinear, with $\\lambda$ a non-zero scalar.'],
      ['\\dfrac{b_1}{a_1} = \\dfrac{b_2}{a_2} = \\dfrac{b_3}{a_3} = \\lambda', 'The same condition in components, when no component of $\\vec{a}$ is zero.'],
      ['\\overrightarrow{BA} = -\\overrightarrow{AB}', 'Negative of a vector: same length, opposite direction.']
    ],
    ex: [
      { tag: 'Board 1 mark', q: 'Find the values of $x$, $y$ and $z$ so that $\\vec{a} = x\\hat{i} + 2\\hat{j} + z\\hat{k}$ and $\\vec{b} = 5\\hat{i} + (y - 1)\\hat{j} - 3\\hat{k}$ are equal.',
        steps: ['Equal vectors have equal corresponding components.', '$x = 5$', '$2 = y - 1 \\Rightarrow y = 3$', '$z = -3$'],
        ans: '$x = 5$, $y = 3$, $z = -3$.' },
      { tag: 'Board 2 marks', q: 'Find a vector of magnitude $21$ units in the direction of $\\vec{a} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$.',
        steps: ['$|\\vec{a}| = \\sqrt{4 + 9 + 36} = 7$', '$\\hat{a} = \\dfrac{1}{7}(2\\hat{i} - 3\\hat{j} + 6\\hat{k})$', 'Required vector $= 21\\,\\hat{a} = 3(2\\hat{i} - 3\\hat{j} + 6\\hat{k})$'],
        ans: '$6\\hat{i} - 9\\hat{j} + 18\\hat{k}$.' },
      { tag: 'Board 2 marks', q: 'Show that $\\vec{a} = 2\\hat{i} - 3\\hat{j} + 4\\hat{k}$ and $\\vec{b} = -4\\hat{i} + 6\\hat{j} - 8\\hat{k}$ are collinear. Are they equal in magnitude?',
        steps: ['$\\vec{b} = -2(2\\hat{i} - 3\\hat{j} + 4\\hat{k}) = -2\\vec{a}$', '$\\vec{b} = \\lambda\\vec{a}$ with $\\lambda = -2$, so the vectors are collinear.', '$\\lambda < 0$, so they point in opposite directions.', '$|\\vec{a}| = \\sqrt{4 + 9 + 16} = \\sqrt{29}$ and $|\\vec{b}| = 2\\sqrt{29}$'],
        ans: 'Collinear and opposite in direction. The magnitudes are $\\sqrt{29}$ and $2\\sqrt{29}$, so they are not equal.' }
    ],
    rules: [
      ['Equal magnitude does not mean equal vectors.', '$\\hat{i}$ and $\\hat{j}$ both have magnitude $1$ but are different vectors. Direction must match too.'],
      ['Collinear vectors can point the same way ($\\lambda > 0$) or opposite ways ($\\lambda < 0$).', 'NCERT uses “collinear” and “parallel” for the same thing, whatever the magnitudes.'],
      ['There are exactly two unit vectors along any non-zero vector’s line: $\\hat{a}$ and $-\\hat{a}$.', 'A vector “parallel to $\\vec{a}$” of magnitude $k$ is $\\pm k\\hat{a}$. “In the direction of $\\vec{a}$” takes only the plus sign.']
    ],
    hooks: [
      ['Free vectors', 'A vector may be moved parallel to itself without changing it. Only magnitude and direction matter.'],
      ['Hat means length one', '$\\hat{a}$ is $\\vec{a}$ divided by its own length.']
    ],
    mist: ['Calling two vectors equal because their magnitudes are equal.', 'Forgetting to divide by $|\\vec{a}|$ before multiplying by the required magnitude.', 'Writing a ratio such as $\\dfrac{b_2}{a_2}$ when $a_2 = 0$. Compare $\\vec{b}$ with $\\lambda\\vec{a}$ component by component instead.'],
    board: 'MCQs on unit vectors, equal vectors and collinear vectors, and a 2-mark “vector of given magnitude in the direction of” question.',
    jee: 'Collinearity as $\\vec{b} = \\lambda\\vec{a}$ is the starting step of many JEE Main vector questions.',
    sim: 'dc'
  });

  T.push({
    id: 'add', icon: '➕', name: 'Addition of vectors and multiplication by a scalar',
    idea: 'To add two vectors, place the tail of the second at the head of the first. The sum runs from the first tail to the last head (triangle law). If the two vectors start at the same point, the sum is the diagonal of the parallelogram they form (parallelogram law). Multiplying by a scalar $\\lambda$ stretches the vector by $|\\lambda|$ and reverses it if $\\lambda$ is negative. In component form all of this is done component by component.',
    f: [
      ['\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}', 'Triangle law: head of the first joined to the tail of the second.'],
      ['\\vec{a} + \\vec{b} = (a_1 + b_1)\\hat{i} + (a_2 + b_2)\\hat{j} + (a_3 + b_3)\\hat{k}', 'Add corresponding components.'],
      ['\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}', 'Addition is commutative. It is also associative.'],
      ['\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})', 'Subtraction is addition of the negative.'],
      ['\\lambda\\vec{a} = \\lambda a_1\\hat{i} + \\lambda a_2\\hat{j} + \\lambda a_3\\hat{k}', 'Multiply every component by the scalar.'],
      ['|\\lambda\\vec{a}| = |\\lambda|\\,|\\vec{a}|', 'The magnitude is multiplied by $|\\lambda|$, not by $\\lambda$.'],
      ['\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}', 'The sides of a triangle taken in order add to the zero vector.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the sum of $\\vec{a} = 2\\hat{i} - \\hat{j} + 3\\hat{k}$, $\\vec{b} = -\\hat{i} + 4\\hat{j} - 2\\hat{k}$ and $\\vec{c} = 3\\hat{i} - 5\\hat{j} + \\hat{k}$, and its magnitude.',
        steps: ['$\\hat{i}$: $2 - 1 + 3 = 4$', '$\\hat{j}$: $-1 + 4 - 5 = -2$', '$\\hat{k}$: $3 - 2 + 1 = 2$', '$\\vec{a} + \\vec{b} + \\vec{c} = 4\\hat{i} - 2\\hat{j} + 2\\hat{k}$', 'Magnitude $= \\sqrt{16 + 4 + 4} = \\sqrt{24} = 2\\sqrt{6}$'],
        ans: '$4\\hat{i} - 2\\hat{j} + 2\\hat{k}$, of magnitude $2\\sqrt{6}$.' },
      { tag: 'Board 2 marks', q: 'Find the unit vector in the direction of $\\vec{a} + \\vec{b}$, where $\\vec{a} = 3\\hat{i} + 2\\hat{j} - \\hat{k}$ and $\\vec{b} = -\\hat{i} + \\hat{j} + 3\\hat{k}$.',
        steps: ['$\\vec{a} + \\vec{b} = 2\\hat{i} + 3\\hat{j} + 2\\hat{k}$', '$|\\vec{a} + \\vec{b}| = \\sqrt{4 + 9 + 4} = \\sqrt{17}$', 'Unit vector $= \\dfrac{\\vec{a} + \\vec{b}}{|\\vec{a} + \\vec{b}|}$'],
        ans: '$\\dfrac{1}{\\sqrt{17}}(2\\hat{i} + 3\\hat{j} + 2\\hat{k})$.' },
      { tag: 'Board 3 marks', q: 'If $\\vec{a} = \\hat{i} + 2\\hat{j} - \\hat{k}$ and $\\vec{b} = -\\hat{i} + 2\\hat{j} + 4\\hat{k}$, find a vector of magnitude $14$ units parallel to $2\\vec{a} - \\vec{b}$.',
        steps: ['$2\\vec{a} = 2\\hat{i} + 4\\hat{j} - 2\\hat{k}$', '$2\\vec{a} - \\vec{b} = 3\\hat{i} + 2\\hat{j} - 6\\hat{k}$', '$|2\\vec{a} - \\vec{b}| = \\sqrt{9 + 4 + 36} = 7$', 'Unit vector $= \\dfrac{1}{7}(3\\hat{i} + 2\\hat{j} - 6\\hat{k})$', 'Parallel allows both directions: $\\pm 14 \\times \\dfrac{1}{7}(3\\hat{i} + 2\\hat{j} - 6\\hat{k})$'],
        ans: '$\\pm(6\\hat{i} + 4\\hat{j} - 12\\hat{k})$.' }
    ],
    rules: [
      ['Magnitudes do not add: $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$.', 'Equality holds only when $\\vec{a}$ and $\\vec{b}$ point the same way (or one is zero).'],
      ['The two diagonals of the parallelogram on $\\vec{a}$ and $\\vec{b}$ are $\\vec{a} + \\vec{b}$ and $\\vec{a} - \\vec{b}$.', '$\\vec{a} - \\vec{b}$ runs from the head of $\\vec{b}$ to the head of $\\vec{a}$, not the other way.'],
      ['Scalars distribute: $\\lambda(\\vec{a} + \\vec{b}) = \\lambda\\vec{a} + \\lambda\\vec{b}$.', 'You cannot divide by a vector. $\\dfrac{\\vec{a}}{\\vec{b}}$ has no meaning.']
    ],
    hooks: [
      ['Head to tail', 'Chain the arrows. The sum is the short cut from the first tail to the last head.'],
      ['Closed loop gives zero', 'If the arrows come back to the start, the sum is $\\vec{0}$.']
    ],
    mist: ['Adding magnitudes to get the magnitude of the sum.', 'Dropping the $\\pm$ when the question says “parallel to” rather than “in the direction of”.', 'Sign slips in $2\\vec{a} - \\vec{b}$. Write $2\\vec{a}$ on its own line first.'],
    board: 'MCQs on the triangle law and on $|\\lambda\\vec{a}|$, and 2-mark questions on the unit vector along a sum or difference.',
    jee: 'Sums such as $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ are given as a condition and then squared using the dot product.',
    sim: 'add'
  });

  T.push({
    id: 'comp', icon: '🧱', name: 'Components and the vector joining two points',
    idea: 'Every vector in space can be written as $x\\hat{i} + y\\hat{j} + z\\hat{k}$. The numbers $x, y, z$ are its scalar components and $x\\hat{i}, y\\hat{j}, z\\hat{k}$ are its vector components along the axes. The vector from a point $P$ to a point $Q$ is found by subtracting position vectors: head minus tail. Its magnitude is the distance $PQ$. Three points $A$, $B$, $C$ are collinear when $\\overrightarrow{AB}$ and $\\overrightarrow{BC}$ are collinear vectors.',
    f: [
      ['\\overrightarrow{PQ} = \\overrightarrow{OQ} - \\overrightarrow{OP}', 'Vector joining two points: position vector of the head minus that of the tail.'],
      ['\\overrightarrow{PQ} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}', 'The same result for $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$.'],
      ['|\\overrightarrow{PQ}| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}', 'Distance between $P$ and $Q$.'],
      ['\\overrightarrow{AB} = \\lambda\\,\\overrightarrow{BC}', 'Points $A$, $B$, $C$ are collinear (the two vectors share the point $B$).'],
      ['|\\overrightarrow{AB}|^2 + |\\overrightarrow{AC}|^2 = |\\overrightarrow{BC}|^2', 'Test for a right angle at $A$ in triangle $ABC$ (or use $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0$).']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the vector joining $P(1, -2, 3)$ to $Q(4, 2, -9)$, its magnitude and its direction cosines.',
        steps: ['$\\overrightarrow{PQ} = (4 - 1)\\hat{i} + (2 + 2)\\hat{j} + (-9 - 3)\\hat{k}$', '$= 3\\hat{i} + 4\\hat{j} - 12\\hat{k}$', '$|\\overrightarrow{PQ}| = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$', 'Direction cosines: divide each component by $13$.'],
        ans: '$\\overrightarrow{PQ} = 3\\hat{i} + 4\\hat{j} - 12\\hat{k}$, $|\\overrightarrow{PQ}| = 13$, direction cosines $\\dfrac{3}{13}, \\dfrac{4}{13}, -\\dfrac{12}{13}$.' },
      { tag: 'Board 2 marks', q: 'Show that the points $A(1, -1, 2)$, $B(3, 1, 5)$ and $C(7, 5, 11)$ are collinear.',
        steps: ['$\\overrightarrow{AB} = 2\\hat{i} + 2\\hat{j} + 3\\hat{k}$', '$\\overrightarrow{BC} = 4\\hat{i} + 4\\hat{j} + 6\\hat{k}$', '$\\overrightarrow{BC} = 2\\,\\overrightarrow{AB}$, so the two vectors are parallel.', 'They have the point $B$ in common, so $A$, $B$, $C$ lie on one line.'],
        ans: 'The points are collinear, and $B$ divides $AC$ in the ratio $1 : 2$.' },
      { tag: 'Board 3 marks', q: 'Show that $A(1, 2, 3)$, $B(3, 4, 4)$ and $C(2, 0, 5)$ are the vertices of a right-angled isosceles triangle.',
        steps: ['$\\overrightarrow{AB} = 2\\hat{i} + 2\\hat{j} + \\hat{k}$, so $|\\overrightarrow{AB}|^2 = 4 + 4 + 1 = 9$', '$\\overrightarrow{AC} = \\hat{i} - 2\\hat{j} + 2\\hat{k}$, so $|\\overrightarrow{AC}|^2 = 1 + 4 + 4 = 9$', '$\\overrightarrow{BC} = -\\hat{i} - 4\\hat{j} + \\hat{k}$, so $|\\overrightarrow{BC}|^2 = 1 + 16 + 1 = 18$', '$|\\overrightarrow{AB}|^2 + |\\overrightarrow{AC}|^2 = 18 = |\\overrightarrow{BC}|^2$, so the angle at $A$ is $90^\\circ$.', '$|\\overrightarrow{AB}| = |\\overrightarrow{AC}| = 3$, so two sides are equal.'],
        ans: 'Triangle $ABC$ is right-angled at $A$ with $AB = AC = 3$, so it is a right-angled isosceles triangle.' }
    ],
    rules: [
      ['Head minus tail.', '$\\overrightarrow{PQ}$ is $Q - P$. Writing $P - Q$ gives $\\overrightarrow{QP}$, the negative.'],
      ['For collinear points, use two vectors that share a point.', 'Parallel vectors alone prove parallel lines. The common point is what puts the three points on one line. Say so in the answer.'],
      ['$\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}$ is true for any three points.', 'It does not prove a triangle. For a triangle also show the points are not collinear, or check the side lengths.']
    ],
    hooks: [
      ['“Final minus initial”', 'The same order as displacement in physics: where you end minus where you start.'],
      ['Shadow lengths', 'The scalar components are the signed lengths of the shadows of the vector on the three axes.']
    ],
    mist: ['Subtracting in the wrong order and getting $\\overrightarrow{QP}$.', 'Proving $\\overrightarrow{AB} \\parallel \\overrightarrow{BC}$ and stopping without naming the common point.', 'Sign slips such as $2 - (-2) = 0$. Write each difference in brackets.'],
    board: 'Vector joining two points, collinearity of three points and “show that the points form a right-angled triangle” for 2 or 3 marks.',
    jee: 'Side vectors of triangles and quadrilaterals are formed this way before a dot or cross product is taken.',
    sim: 'dc', sim2: 'add'
  });

  T.push({
    id: 'section', icon: '📍', name: 'Section formula',
    idea: 'Let $A$ and $B$ have position vectors $\\vec{a}$ and $\\vec{b}$. A point $R$ on the line $AB$ that divides $AB$ in the ratio $m : n$ means $AR : RB = m : n$. If $R$ lies between $A$ and $B$ the division is internal. If $R$ lies on the line outside the segment the division is external. The position vector of $R$ is a weighted average of $\\vec{a}$ and $\\vec{b}$, with the weights crossed: $m$ goes with $\\vec{b}$ and $n$ goes with $\\vec{a}$.',
    f: [
      ['\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}', 'Internal division of $AB$ in the ratio $m : n$.'],
      ['\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}', 'External division of $AB$ in the ratio $m : n$, with $m \\ne n$.'],
      ['\\vec{r} = \\dfrac{\\vec{a} + \\vec{b}}{2}', 'Mid-point of $AB$ (the case $m = n$ of internal division).'],
      ['\\vec{r} = \\dfrac{k\\vec{b} + \\vec{a}}{k + 1}', 'Division in the ratio $k : 1$. Use it to find an unknown ratio. A negative $k$ means external division.'],
      ['\\vec{g} = \\dfrac{\\vec{a} + \\vec{b} + \\vec{c}}{3}', 'Centroid of the triangle with vertices $\\vec{a}, \\vec{b}, \\vec{c}$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the position vector of the point $R$ that divides the join of $A(1, -2, 3)$ and $B(4, 4, -3)$ internally in the ratio $2 : 1$.',
        steps: ['$\\vec{a} = \\hat{i} - 2\\hat{j} + 3\\hat{k}$, $\\vec{b} = 4\\hat{i} + 4\\hat{j} - 3\\hat{k}$, $m = 2$, $n = 1$', '$\\vec{r} = \\dfrac{2\\vec{b} + 1\\vec{a}}{2 + 1}$', '$= \\dfrac{(8 + 1)\\hat{i} + (8 - 2)\\hat{j} + (-6 + 3)\\hat{k}}{3}$', '$= \\dfrac{9\\hat{i} + 6\\hat{j} - 3\\hat{k}}{3}$'],
        ans: '$\\vec{r} = 3\\hat{i} + 2\\hat{j} - \\hat{k}$, the point $(3, 2, -1)$.' },
      { tag: 'Board 3 marks', q: 'The position vectors of $P$ and $Q$ are $\\vec{a} + 2\\vec{b}$ and $3\\vec{a} - \\vec{b}$. Find the position vector of the point $R$ that divides $PQ$ in the ratio $1 : 2$ (i) internally (ii) externally.',
        steps: ['Here $m = 1$, $n = 2$.', '(i) $\\vec{r} = \\dfrac{1(3\\vec{a} - \\vec{b}) + 2(\\vec{a} + 2\\vec{b})}{1 + 2}$', '$= \\dfrac{5\\vec{a} + 3\\vec{b}}{3}$', '(ii) $\\vec{r} = \\dfrac{1(3\\vec{a} - \\vec{b}) - 2(\\vec{a} + 2\\vec{b})}{1 - 2}$', '$= \\dfrac{\\vec{a} - 5\\vec{b}}{-1} = -\\vec{a} + 5\\vec{b}$'],
        ans: '(i) $\\dfrac{5}{3}\\vec{a} + \\vec{b}$ (ii) $-\\vec{a} + 5\\vec{b}$.' },
      { tag: 'Board 3 marks', q: 'In what ratio does the point $C(4, -2, 6)$ divide the join of $A(2, -3, 4)$ and $B(8, 0, 10)$?',
        steps: ['Let $C$ divide $AB$ in the ratio $k : 1$.', '$C = \\left(\\dfrac{8k + 2}{k + 1}, \\dfrac{-3}{k + 1}, \\dfrac{10k + 4}{k + 1}\\right)$', '$x$: $\\dfrac{8k + 2}{k + 1} = 4 \\Rightarrow 4k = 2 \\Rightarrow k = \\dfrac{1}{2}$', 'Check $y$: $\\dfrac{-3}{3/2} = -2$. Check $z$: $\\dfrac{5 + 4}{3/2} = 6$. Both agree.'],
        ans: '$C$ divides $AB$ internally in the ratio $1 : 2$.' }
    ],
    rules: [
      ['Cross the weights: $m$ multiplies $\\vec{b}$, the far end.', 'The point is nearer the end with the larger weight. For $2 : 1$ the point is nearer $B$.'],
      ['External division: change $n$ to $-n$ in the internal formula.', 'For $m = n$ there is no external point, since the denominator $m - n$ is zero.'],
      ['Solve for $k$ from one coordinate, then check the other two.', 'If the other coordinates do not agree, the point is not on the line $AB$ at all.']
    ],
    hooks: [
      ['“m with b, n with a”', 'Each ratio number multiplies the position vector of the opposite end.'],
      ['Weighted average', 'Internal division is an average of $\\vec{a}$ and $\\vec{b}$ with weights $n$ and $m$, so it lies between them.']
    ],
    mist: ['Writing $\\dfrac{m\\vec{a} + n\\vec{b}}{m + n}$, with the weights not crossed.', 'In external division, changing the sign in the numerator but not in the denominator.', 'Leaving the answer as $k = \\dfrac{1}{2}$ without stating the ratio $1 : 2$ and the type of division.'],
    board: 'A 2-mark question on a point dividing a join internally or externally, often with position vectors given in terms of $\\vec{a}$ and $\\vec{b}$.',
    jee: 'Used inside geometry questions: mid-points, centroids and points on a line written as $\\vec{a} + t(\\vec{b} - \\vec{a})$.',
    sim: 'sec'
  });

  T.push({
    id: 'dot', icon: '📐', name: 'Scalar (dot) product',
    idea: 'The scalar product of two non-zero vectors is the number $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$, where $\\theta$ is the angle between them, $0 \\le \\theta \\le \\pi$. It is positive for an acute angle, zero for a right angle and negative for an obtuse angle. In components it is the sum of the products of corresponding components. It gives the angle between two vectors, a test for perpendicular vectors and, through $\\vec{a}\\cdot\\vec{a} = |\\vec{a}|^2$, a way to handle magnitudes of sums.',
    f: [
      ['\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta', 'Definition. $\\theta$ is the angle between the vectors when they start from the same point.'],
      ['\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2 + a_3b_3', 'Component form. The result is a number, not a vector.'],
      ['\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}', 'Angle between two non-zero vectors.'],
      ['\\vec{a}\\cdot\\vec{b} = 0 \\iff \\vec{a} \\perp \\vec{b}', 'Perpendicular test for non-zero vectors.'],
      ['\\vec{a}\\cdot\\vec{a} = |\\vec{a}|^2', 'Turns a magnitude into a dot product.'],
      ['|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\,\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2', 'Expand like $(a + b)^2$. For $|\\vec{a} - \\vec{b}|^2$ the middle sign is minus.'],
      ['\\hat{i}\\cdot\\hat{i} = 1,\\;\\; \\hat{i}\\cdot\\hat{j} = 0', 'The same holds for the other axes: $\\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1$ and $\\hat{j}\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{i} = 0$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the angle between $\\vec{a} = 2\\hat{i} + 2\\hat{j} - \\hat{k}$ and $\\vec{b} = 6\\hat{i} - 3\\hat{j} + 2\\hat{k}$.',
        steps: ['$\\vec{a}\\cdot\\vec{b} = (2)(6) + (2)(-3) + (-1)(2) = 12 - 6 - 2 = 4$', '$|\\vec{a}| = \\sqrt{4 + 4 + 1} = 3$', '$|\\vec{b}| = \\sqrt{36 + 9 + 4} = 7$', '$\\cos\\theta = \\dfrac{4}{3 \\times 7} = \\dfrac{4}{21}$'],
        ans: '$\\theta = \\cos^{-1}\\dfrac{4}{21}$.' },
      { tag: 'Board 2 marks', q: 'Find $\\lambda$ so that $\\vec{a} = 3\\hat{i} + \\lambda\\hat{j} - 2\\hat{k}$ and $\\vec{b} = 2\\hat{i} - \\hat{j} + 4\\hat{k}$ are perpendicular.',
        steps: ['Perpendicular vectors have $\\vec{a}\\cdot\\vec{b} = 0$.', '$(3)(2) + (\\lambda)(-1) + (-2)(4) = 0$', '$6 - \\lambda - 8 = 0$', '$\\lambda = -2$'],
        ans: '$\\lambda = -2$. Check: $6 + 2 - 8 = 0$.' },
      { tag: 'Board 3 marks / JEE', q: 'Vectors $\\vec{a}, \\vec{b}, \\vec{c}$ satisfy $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ with $|\\vec{a}| = 2$, $|\\vec{b}| = 3$, $|\\vec{c}| = 4$. Find $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$.',
        steps: ['$(\\vec{a} + \\vec{b} + \\vec{c})\\cdot(\\vec{a} + \\vec{b} + \\vec{c}) = 0$', '$|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$', '$4 + 9 + 16 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$', '$\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a} = -\\dfrac{29}{2}$'],
        ans: '$-\\dfrac{29}{2}$.' }
    ],
    rules: [
      ['$\\vec{a}\\cdot\\vec{b} = 0$ means perpendicular.', 'Only if neither vector is zero. $\\vec{a}\\cdot\\vec{b} = 0$ also holds when $\\vec{a} = \\vec{0}$ or $\\vec{b} = \\vec{0}$.'],
      ['The dot product is commutative and distributive.', 'There is no cancellation: $\\vec{a}\\cdot\\vec{b} = \\vec{a}\\cdot\\vec{c}$ gives $\\vec{a}\\cdot(\\vec{b} - \\vec{c}) = 0$, not $\\vec{b} = \\vec{c}$.'],
      ['The sign of $\\vec{a}\\cdot\\vec{b}$ tells the type of angle.', 'Positive: acute. Zero: right. Negative: obtuse. The value lies between $-|\\vec{a}||\\vec{b}|$ and $|\\vec{a}||\\vec{b}|$.'],
      ['$(\\vec{a} + \\vec{b})\\cdot(\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2$.', 'So $\\vec{a} + \\vec{b}$ and $\\vec{a} - \\vec{b}$ are perpendicular exactly when $|\\vec{a}| = |\\vec{b}|$.']
    ],
    hooks: [
      ['Dot gives a number, with cos', '“Dot, cos, scalar.” Cross goes with sin and gives a vector.'],
      ['Square the sum', 'Whenever a question gives $|\\vec{a} + \\vec{b}|$ or $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, take the dot product of the expression with itself.']
    ],
    mist: ['Writing the dot product as a vector, such as $12\\hat{i} - 6\\hat{j} - 2\\hat{k}$.', 'Using $|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$ and dropping $2\\,\\vec{a}\\cdot\\vec{b}$.', 'Giving $\\cos\\theta$ and not $\\theta$ when the question asks for the angle.', 'Writing $\\vec{a}^2$ or $\\vec{a}\\cdot\\vec{b}\\cdot\\vec{c}$. Neither has a meaning.'],
    board: 'Angle between two vectors, the value of $\\lambda$ for perpendicular vectors, and 3-mark questions built on $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ or on $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$.',
    jee: 'Squaring vector equations, angles between vectors given by conditions, and maximum or minimum values using $-1 \\le \\cos\\theta \\le 1$.',
    sim: 'dot'
  });

  T.push({
    id: 'proj', icon: '🔦', name: 'Projection of a vector',
    idea: 'The projection of $\\vec{a}$ on $\\vec{b}$ is the signed length of the shadow of $\\vec{a}$ on the line of $\\vec{b}$, when light falls at right angles to that line. It equals $|\\vec{a}|\\cos\\theta$, which is $\\vec{a}\\cdot\\hat{b}$. It is positive when the angle is acute, zero when the vectors are perpendicular and negative when the angle is obtuse. Multiplying this number by $\\hat{b}$ gives the projection vector, the part of $\\vec{a}$ that lies along $\\vec{b}$. What is left of $\\vec{a}$ is perpendicular to $\\vec{b}$.',
    f: [
      ['\\text{Projection of } \\vec{a} \\text{ on } \\vec{b} = \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}', 'A scalar. Divide by the magnitude of the vector you project on.'],
      ['\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = |\\vec{a}|\\cos\\theta = \\vec{a}\\cdot\\hat{b}', 'Three ways to write the same projection.'],
      ['\\text{Projection vector} = \\left(\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}', 'The component of $\\vec{a}$ along $\\vec{b}$, as a vector.'],
      ['\\vec{a}_{\\perp} = \\vec{a} - \\left(\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}', 'The component of $\\vec{a}$ perpendicular to $\\vec{b}$.'],
      ['\\vec{a}\\cdot\\hat{i} = a_1,\\; \\vec{a}\\cdot\\hat{j} = a_2,\\; \\vec{a}\\cdot\\hat{k} = a_3', 'The projections on the axes are the scalar components.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the projection of $\\vec{a} = 4\\hat{i} - 2\\hat{j} + \\hat{k}$ on $\\vec{b} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$, and the projection vector.',
        steps: ['$\\vec{a}\\cdot\\vec{b} = (4)(2) + (-2)(1) + (1)(-2) = 8 - 2 - 2 = 4$', '$|\\vec{b}| = \\sqrt{4 + 1 + 4} = 3$', 'Projection $= \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\dfrac{4}{3}$', 'Projection vector $= \\dfrac{4}{9}(2\\hat{i} + \\hat{j} - 2\\hat{k})$'],
        ans: 'Projection $= \\dfrac{4}{3}$. Projection vector $= \\dfrac{8}{9}\\hat{i} + \\dfrac{4}{9}\\hat{j} - \\dfrac{8}{9}\\hat{k}$.' },
      { tag: 'Board 3 marks', q: 'Write $\\vec{a} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}$ as the sum of a vector parallel to $\\vec{b} = \\hat{i} + \\hat{j} + \\hat{k}$ and a vector perpendicular to $\\vec{b}$.',
        steps: ['$\\vec{a}\\cdot\\vec{b} = 3 + 4 + 5 = 12$ and $|\\vec{b}|^2 = 3$', 'Parallel part $= \\dfrac{12}{3}\\,\\vec{b} = 4\\hat{i} + 4\\hat{j} + 4\\hat{k}$', 'Perpendicular part $= \\vec{a} - (4\\hat{i} + 4\\hat{j} + 4\\hat{k}) = -\\hat{i} + \\hat{k}$', 'Check: $(-\\hat{i} + \\hat{k})\\cdot(\\hat{i} + \\hat{j} + \\hat{k}) = -1 + 0 + 1 = 0$'],
        ans: '$\\vec{a} = (4\\hat{i} + 4\\hat{j} + 4\\hat{k}) + (-\\hat{i} + \\hat{k})$.' },
      { tag: 'JEE', q: 'The projection of $\\vec{a} = \\lambda\\hat{i} + 2\\hat{j} + \\hat{k}$ on $\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$ is $2$ units. Find $\\lambda$.',
        steps: ['$\\vec{a}\\cdot\\vec{b} = 2\\lambda - 2 + 2 = 2\\lambda$', '$|\\vec{b}| = \\sqrt{4 + 1 + 4} = 3$', '$\\dfrac{2\\lambda}{3} = 2$'],
        ans: '$\\lambda = 3$.' }
    ],
    rules: [
      ['Divide by the magnitude of the vector you project ON.', 'The projection of $\\vec{a}$ on $\\vec{b}$ and of $\\vec{b}$ on $\\vec{a}$ are different unless $|\\vec{a}| = |\\vec{b}|$ or $\\vec{a} \\cdot \\vec{b} = 0$.'],
      ['Projection is a scalar and can be negative.', 'A negative projection means the shadow falls opposite to $\\vec{b}$. Do not take the modulus unless asked for a length.'],
      ['Projection vector: divide by $|\\vec{b}|^2$, not $|\\vec{b}|$.', 'One $|\\vec{b}|$ gives the length, the other turns $\\vec{b}$ into $\\hat{b}$.']
    ],
    hooks: [
      ['Shadow on the second vector', '“Projection of $\\vec{a}$ on $\\vec{b}$”: $\\vec{a}$ casts the shadow, $\\vec{b}$ is the ground, so $|\\vec{b}|$ goes below.'],
      ['Along plus across', 'Every vector splits into a part along $\\vec{b}$ and a part across $\\vec{b}$. Find the first and subtract.']
    ],
    mist: ['Dividing by $|\\vec{a}|$ instead of $|\\vec{b}|$.', 'Dividing by $|\\vec{a}||\\vec{b}|$, which gives $\\cos\\theta$ and not the projection.', 'Giving the projection vector when the scalar projection is asked, or the other way round.'],
    board: 'A 1-mark or 2-mark question on the projection of one vector on another, and a 3-mark question on splitting a vector into parallel and perpendicular parts.',
    jee: 'Projection with an unknown component, and the component of a vector perpendicular to a given direction.',
    sim: 'dot'
  });

  T.push({
    id: 'cross', icon: '✖️', name: 'Vector (cross) product',
    idea: 'The vector product $\\vec{a}\\times\\vec{b}$ is a vector. Its magnitude is $|\\vec{a}||\\vec{b}|\\sin\\theta$ and its direction $\\hat{n}$ is perpendicular to both $\\vec{a}$ and $\\vec{b}$, chosen by the right-hand rule: turn the fingers of the right hand from $\\vec{a}$ towards $\\vec{b}$ and the thumb points along $\\vec{a}\\times\\vec{b}$. The magnitude equals the area of the parallelogram with $\\vec{a}$ and $\\vec{b}$ as adjacent sides. The product is zero when the vectors are parallel, and it changes sign when the order is reversed.',
    f: [
      ['\\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\;\\hat{n}', 'Definition. $\\hat{n}$ is the unit vector perpendicular to both, by the right-hand rule.'],
      ['\\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}', 'Component form. Expand along the first row.'],
      ['\\hat{i}\\times\\hat{j} = \\hat{k},\\; \\hat{j}\\times\\hat{k} = \\hat{i},\\; \\hat{k}\\times\\hat{i} = \\hat{j}', 'Cyclic order gives plus. Reversed order gives minus: $\\vec{b}\\times\\vec{a} = -\\vec{a}\\times\\vec{b}$.'],
      ['\\vec{a}\\times\\vec{b} = \\vec{0} \\iff \\vec{a} \\parallel \\vec{b}', 'Parallel (collinear) test for non-zero vectors. In particular $\\vec{a}\\times\\vec{a} = \\vec{0}$.'],
      ['\\text{Area of parallelogram} = |\\vec{a}\\times\\vec{b}|', '$\\vec{a}$, $\\vec{b}$ are adjacent sides. With diagonals $\\vec{d_1}$, $\\vec{d_2}$ the area is $\\dfrac{1}{2}|\\vec{d_1}\\times\\vec{d_2}|$.'],
      ['\\text{Area of triangle} = \\dfrac{1}{2}|\\vec{a}\\times\\vec{b}|', '$\\vec{a}$, $\\vec{b}$ are two sides from the same vertex, such as $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$.'],
      ['\\hat{n} = \\pm\\dfrac{\\vec{a}\\times\\vec{b}}{|\\vec{a}\\times\\vec{b}|}', 'Unit vectors perpendicular to both $\\vec{a}$ and $\\vec{b}$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find $\\vec{a}\\times\\vec{b}$ for $\\vec{a} = \\hat{i} + 2\\hat{j} - \\hat{k}$ and $\\vec{b} = 3\\hat{i} - \\hat{j} + 2\\hat{k}$. Hence find a unit vector perpendicular to both.',
        steps: ['$\\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & -1 \\\\ 3 & -1 & 2 \\end{vmatrix}$', '$= \\hat{i}(4 - 1) - \\hat{j}(2 + 3) + \\hat{k}(-1 - 6)$', '$= 3\\hat{i} - 5\\hat{j} - 7\\hat{k}$', '$|\\vec{a}\\times\\vec{b}| = \\sqrt{9 + 25 + 49} = \\sqrt{83}$', 'Check: $(3)(1) + (-5)(2) + (-7)(-1) = 0$ and $(3)(3) + (-5)(-1) + (-7)(2) = 0$.'],
        ans: '$\\vec{a}\\times\\vec{b} = 3\\hat{i} - 5\\hat{j} - 7\\hat{k}$. Unit vectors perpendicular to both: $\\pm\\dfrac{1}{\\sqrt{83}}(3\\hat{i} - 5\\hat{j} - 7\\hat{k})$.' },
      { tag: 'Board 3 marks', q: 'Find the area of the triangle with vertices $A(1, 2, 3)$, $B(2, -1, 4)$ and $C(4, 5, -1)$.',
        steps: ['$\\overrightarrow{AB} = \\hat{i} - 3\\hat{j} + \\hat{k}$, $\\overrightarrow{AC} = 3\\hat{i} + 3\\hat{j} - 4\\hat{k}$', '$\\overrightarrow{AB}\\times\\overrightarrow{AC} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -3 & 1 \\\\ 3 & 3 & -4 \\end{vmatrix}$', '$= \\hat{i}(12 - 3) - \\hat{j}(-4 - 3) + \\hat{k}(3 + 9)$', '$= 9\\hat{i} + 7\\hat{j} + 12\\hat{k}$', '$|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\sqrt{81 + 49 + 144} = \\sqrt{274}$'],
        ans: 'Area $= \\dfrac{1}{2}\\sqrt{274}$ square units.' },
      { tag: 'JEE', q: 'If $|\\vec{a}| = 5$, $|\\vec{b}| = 13$ and $|\\vec{a}\\times\\vec{b}| = 25$, find $\\vec{a}\\cdot\\vec{b}$.',
        steps: ['$|\\vec{a}||\\vec{b}|\\sin\\theta = 25 \\Rightarrow 65\\sin\\theta = 25$', '$\\sin\\theta = \\dfrac{5}{13}$', '$\\cos\\theta = \\pm\\sqrt{1 - \\dfrac{25}{169}} = \\pm\\dfrac{12}{13}$', '$\\vec{a}\\cdot\\vec{b} = 65\\cos\\theta = \\pm 60$', 'Check: $25^2 + 60^2 = 4225 = 65^2$.'],
        ans: '$\\vec{a}\\cdot\\vec{b} = \\pm 60$ ($+60$ if the angle is acute, $-60$ if it is obtuse).' }
    ],
    rules: [
      ['Order matters: $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$.', 'The cross product is not commutative and not associative. It is distributive over addition, keeping the order of the factors.'],
      ['$\\vec{a}\\times\\vec{b} = \\vec{0}$ means parallel.', 'Only if neither vector is zero. The zero on the right is the zero vector, not the number $0$.'],
      ['$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$.', 'This comes from $\\sin^2\\theta + \\cos^2\\theta = 1$. It gives the size of $\\vec{a}\\cdot\\vec{b}$ but not its sign.'],
      ['Find the angle with the dot product, not the cross product.', '$\\sin\\theta = \\dfrac{|\\vec{a}\\times\\vec{b}|}{|\\vec{a}||\\vec{b}|}$ cannot tell an acute angle from its supplement.']
    ],
    hooks: [
      ['i, j, k in a circle', 'Go round $\\hat{i} \\to \\hat{j} \\to \\hat{k} \\to \\hat{i}$ for plus, against it for minus.'],
      ['Cross, sin, vector, area', 'Cross goes with $\\sin\\theta$, gives a vector, and its length is an area. Dot goes with $\\cos\\theta$ and gives a number.'],
      ['The middle term carries a minus', 'In the expansion the $\\hat{j}$ term has a minus sign in front.']
    ],
    mist: ['Forgetting the minus sign before the $\\hat{j}$ term of the determinant.', 'Using two sides that do not start from the same vertex, or forgetting the $\\dfrac{1}{2}$ for a triangle.', 'Giving only one unit vector when the question asks for unit vectors perpendicular to both: there are two, $\\pm\\hat{n}$.', 'Using $|\\vec{a}\\times\\vec{b}|$ with the diagonals and forgetting the $\\dfrac{1}{2}$ for the parallelogram.'],
    board: 'The most tested topic of the chapter: unit vector perpendicular to two vectors, area of a triangle or parallelogram, and proofs such as $(\\vec{a} - \\vec{b})\\times(\\vec{a} + \\vec{b}) = 2(\\vec{a}\\times\\vec{b})$.',
    jee: 'Areas, vectors perpendicular to two given vectors, and conditions mixing $\\vec{a}\\times\\vec{b}$ with $\\vec{a}\\cdot\\vec{b}$.',
    sim: 'cross'
  });

  T.push({
    id: 'stp', icon: '📦', name: 'Scalar triple product (JEE / enrichment, beyond CBSE 2025-26)',
    idea: '<b>JEE / enrichment, beyond CBSE 2025-26.</b> This topic was removed from the rationalised NCERT book and is not asked in the board exam, but JEE Main uses it. The scalar triple product of three vectors is the number $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$, written $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$. Its absolute value is the volume of the parallelepiped with $\\vec{a}, \\vec{b}, \\vec{c}$ as edges from one corner. It is zero exactly when the three vectors lie in one plane.',
    f: [
      ['[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})', 'Definition (JEE). The result is a scalar.'],
      ['[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}', 'Component form: the rows are the three vectors in order (JEE).'],
      ['[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = [\\vec{b}\\;\\vec{c}\\;\\vec{a}] = [\\vec{c}\\;\\vec{a}\\;\\vec{b}]', 'Cyclic change keeps the value. Swapping any two vectors changes the sign (JEE).'],
      ['V = \\left|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\right|', 'Volume of the parallelepiped with coterminous edges $\\vec{a}, \\vec{b}, \\vec{c}$ (JEE).'],
      ['[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0', 'Condition for three vectors to be coplanar (JEE). Four points $A, B, C, D$ are coplanar when $[\\overrightarrow{AB}\\;\\overrightarrow{AC}\\;\\overrightarrow{AD}] = 0$.'],
      ['V_{\\text{tetrahedron}} = \\dfrac{1}{6}\\left|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\right|', 'Volume of the tetrahedron with the same three edges (JEE).']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the volume of the parallelepiped whose coterminous edges are $\\vec{a} = 2\\hat{i} - 3\\hat{j} + 4\\hat{k}$, $\\vec{b} = \\hat{i} + 2\\hat{j} - \\hat{k}$ and $\\vec{c} = 3\\hat{i} - \\hat{j} + 2\\hat{k}$.',
        steps: ['$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\begin{vmatrix} 2 & -3 & 4 \\\\ 1 & 2 & -1 \\\\ 3 & -1 & 2 \\end{vmatrix}$', '$= 2(4 - 1) + 3(2 + 3) + 4(-1 - 6)$', '$= 6 + 15 - 28 = -7$', 'Volume $= |-7|$'],
        ans: '$7$ cubic units.' },
      { tag: 'JEE', q: 'Find $\\lambda$ if $\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k}$, $\\vec{b} = \\hat{i} + 3\\hat{j} - 2\\hat{k}$ and $\\vec{c} = \\hat{i} + \\lambda\\hat{j} + 4\\hat{k}$ are coplanar.',
        steps: ['Coplanar vectors have $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$.', '$\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 3 & -2 \\\\ 1 & \\lambda & 4 \\end{vmatrix} = 0$', '$1(12 + 2\\lambda) - 1(4 + 2) + 1(\\lambda - 3) = 0$', '$3\\lambda + 3 = 0$'],
        ans: '$\\lambda = -1$. Check: $\\vec{c} = 2\\vec{a} - \\vec{b} = \\hat{i} - \\hat{j} + 4\\hat{k}$.' }
    ],
    rules: [
      ['Dot and cross can be interchanged: $\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$.', 'The cyclic order of the vectors must stay the same. The brackets must make sense: $(\\vec{a}\\cdot\\vec{b})\\times\\vec{c}$ has no meaning.'],
      ['Two equal or parallel vectors make the triple product zero.', 'Zero means coplanar. It does not mean that two of the vectors are parallel.'],
      ['Volume is the absolute value.', 'The triple product itself can be negative. Its sign depends on the order of the vectors.']
    ],
    hooks: [
      ['Three rows, one number', 'Put the three vectors as the rows of a determinant. The value is the box volume with a sign.'],
      ['Flat box, zero volume', 'If the three edges lie in one plane the box is flat, so the triple product is $0$.']
    ],
    mist: ['Writing this in a board answer as if it were in the syllabus. For CBSE 2025-26 it is not required.', 'Forgetting the absolute value for a volume.', 'Changing the row order carelessly, which flips the sign.'],
    board: 'Not in the CBSE 2025-26 syllabus. Removed from the rationalised NCERT book, so it is not asked in the board exam.',
    jee: 'Volume of a parallelepiped or tetrahedron, the coplanarity condition for vectors or four points, and the value of $\\lambda$ for coplanar vectors.',
    sim: 'cross'
  });

  function row(label, t) { return '<p style="margin:4px 0"><b>' + label + '</b> ' + t + '</p>'; }
  function mag2(x, y, z) { return Math.sqrt(x * x + y * y + (z || 0) * (z || 0)); }
  /* TeX for a root: exact when the square is a perfect square, else the root and its decimal value */
  function rootTex(sq) { var r = Math.sqrt(sq), q = +sq.toFixed(4); return Math.abs(r - Math.round(r)) < 1e-9 ? n2(r) : '\\sqrt{' + n2(q, 4) + '} \\approx ' + n2(r); }

  /* ---- Lab 1: addition of two vectors in the plane ---- */
  SIM.add = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('addlaw', [['tri', 'Triangle law'], ['par', 'Parallelogram law']]) + '</div>' +
        '<p class="oc-small" style="margin:6px 0">Drag the tip of ' + H.tex('\\vec{a}') + ' (blue) or of ' + H.tex('\\vec{b}') + ' (orange). The green arrow is the sum.</p>' +
        H.canvas('addcv', 320) + '<div class="oc-out" id="addout"></div>';
    },
    update: function () {
      var C = H.ctx2d('addcv'); if (!C) return; var g = C.g, tri = S.addlaw !== 'par';
      var ax = clamp(S.pax, -3, 3), ay = clamp(S.pay, -2.5, 2.5), bx = clamp(S.pbx, -3, 3), by = clamp(S.pby, -2.5, 2.5), sx = ax + bx, sy = ay + by;
      var P = plane(C, 6), X = P.X, Y = P.Y, O = [X(0), Y(0)], A = [X(ax), Y(ay)], B = [X(bx), Y(by)], R = [X(sx), Y(sy)]; LP.add = P;
      if (tri) {
        if (ax || ay) H.arrow(g, O[0], O[1], A[0], A[1], NAVY, 2.4);
        if (bx || by) H.arrow(g, A[0], A[1], R[0], R[1], OR, 2.4);
        H.labIn(g, 'b', (A[0] + R[0]) / 2 + 8, (A[1] + R[1]) / 2 - 6, OR, 'left', 'bold 13px sans-serif', C.w);
      } else {
        H.line(g, A[0], A[1], R[0], R[1], OR, 1.4, [5, 4]); H.line(g, B[0], B[1], R[0], R[1], NAVY, 1.4, [5, 4]);
        if (ax || ay) H.arrow(g, O[0], O[1], A[0], A[1], NAVY, 2.4);
        if (bx || by) H.arrow(g, O[0], O[1], B[0], B[1], OR, 2.4);
        H.labIn(g, 'b', (O[0] + B[0]) / 2 - 12, (O[1] + B[1]) / 2 - 6, OR, 'left', 'bold 13px sans-serif', C.w);
        H.dot(g, B[0], B[1], OR, 5);
      }
      H.labIn(g, 'a', (O[0] + A[0]) / 2 + 6, (O[1] + A[1]) / 2 + 14, NAVY, 'left', 'bold 13px sans-serif', C.w);
      if (sx || sy) H.arrow(g, O[0], O[1], R[0], R[1], GREEN, 2.8);
      H.labIn(g, 'a + b = (' + H.fx(sx, 1) + ', ' + H.fx(sy, 1) + ')', R[0] + 8, R[1] - 8, GREEN, 'left', 'bold 12px sans-serif', C.w);
      H.dot(g, A[0], A[1], NAVY, 5); H.dot(g, R[0], R[1], tri ? OR : GREEN, tri ? 5 : 4);
      H.drag('addcv', function (mx, my) {
        var t = S.addlaw !== 'par', a0 = clamp(S.pax, -3, 3), a1 = clamp(S.pay, -2.5, 2.5), b0 = clamp(S.pbx, -3, 3), b1 = clamp(S.pby, -2.5, 2.5);
        var tb = t ? [a0 + b0, a1 + b1] : [b0, b1], px = LP.add.ix(mx), py = LP.add.iy(my);
        var dA = mag2(px - a0, py - a1), dB = mag2(px - tb[0], py - tb[1]);
        if (dA <= dB) { S.pax = clamp(snap(px, 0.5), -3, 3); S.pay = clamp(snap(py, 0.5), -2.5, 2.5); }
        else { S.pbx = clamp(snap(t ? px - a0 : px, 0.5), -3, 3); S.pby = clamp(snap(t ? py - a1 : py, 0.5), -2.5, 2.5); }
        H.update();
      });
      var ma = mag2(ax, ay), mb = mag2(bx, by), ms = mag2(sx, sy);
      var out = row('Given.', H.tex('\\vec{a} = ' + vt([ax, ay])) + ' and ' + H.tex('\\vec{b} = ' + vt([bx, by]))) +
        row(tri ? 'Triangle law.' : 'Parallelogram law.', tri ? 'Place the tail of ' + H.tex('\\vec{b}') + ' at the head of ' + H.tex('\\vec{a}') + '. The sum runs from the first tail to the last head.' : 'Draw both vectors from the origin and complete the parallelogram. The sum is the diagonal through the origin.') +
        row('Add the components.', H.tex('\\vec{a} + \\vec{b} = (' + n2(ax) + ' + ' + br(bx) + ')\\hat{i} + (' + n2(ay) + ' + ' + br(by) + ')\\hat{j} = ' + vt([sx, sy]))) +
        row('Magnitude of the sum.', H.tex('|\\vec{a} + \\vec{b}| = \\sqrt{' + br(sx) + '^2 + ' + br(sy) + '^2} = ' + rootTex(sx * sx + sy * sy))) +
        row('Compare.', H.tex('|\\vec{a}| + |\\vec{b}| = ' + n2(ma) + ' + ' + n2(mb) + ' = ' + n2(ma + mb)) + ', so ' + H.tex('|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|') + '.');
      if (ms < 1e-9) out += row('Note.', 'Here ' + H.tex('\\vec{b} = -\\vec{a}') + ', so the sum is the zero vector.');
      else if (ma > 1e-9 && mb > 1e-9 && Math.abs(ms - ma - mb) < 1e-9) out += row('Note.', 'The vectors point the same way, so the magnitudes add exactly.');
      H.$('#addout').innerHTML = out;
    }
  };

  /* ---- Lab 2: components, magnitude, unit vector and direction cosines in space ---- */
  SIM.dc = {
    html: function () {
      return H.slider('dx', '$x$ component', -6, 6, 1) + H.slider('dy', '$y$ component', -6, 6, 1) + H.slider('dz', '$z$ component', -6, 6, 1) +
        H.canvas('dccv', 380) + '<div class="oc-out" id="dcout"></div>';
    },
    update: function () {
      var C = H.ctx2d('dccv'); if (!C) return; var g = C.g, x = Math.round(clamp(S.dx, -6, 6)), y = Math.round(clamp(S.dy, -6, 6)), z = Math.round(clamp(S.dz, -6, 6));
      var u = Math.min((C.w - 30) / 19, (C.h - 24) / 17.6, 24), cx = C.w / 2, cy = C.h / 2, i;
      var p = function (a, b, c) { return [cx + u * (b - 0.5 * a), cy - u * (c - 0.35 * a)]; };
      var seg = function (a, b, col, wd, dash) { H.line(g, a[0], a[1], b[0], b[1], col, wd, dash); };
      var O = p(0, 0, 0), ends = [[p(-6.5, 0, 0), p(6.5, 0, 0), 'x'], [p(0, -6.5, 0), p(0, 6.5, 0), 'y'], [p(0, 0, -6.5), p(0, 0, 6.5), 'z']];
      ends.forEach(function (e) { seg(e[0], O, '#c9d0de', 1.2, [3, 3]); H.arrow(g, O[0], O[1], e[1][0], e[1][1], INK, 1.3); });
      for (i = -6; i <= 6; i++) if (i) { H.dot(g, p(i, 0, 0)[0], p(i, 0, 0)[1], '#9aa3b8', 1.6); H.dot(g, p(0, i, 0)[0], p(0, i, 0)[1], '#9aa3b8', 1.6); H.dot(g, p(0, 0, i)[0], p(0, 0, i)[1], '#9aa3b8', 1.6); }
      H.labIn(g, 'x', ends[0][1][0] - 12, ends[0][1][1] + 12, INK, 'left', 'italic 13px serif', C.w);
      H.labIn(g, 'y', ends[1][1][0] - 4, ends[1][1][1] - 8, INK, 'left', 'italic 13px serif', C.w);
      H.labIn(g, 'z', ends[2][1][0] + 8, ends[2][1][1] + 8, INK, 'left', 'italic 13px serif', C.w);
      var Px = p(x, 0, 0), Py = p(0, y, 0), F = p(x, y, 0), Q = p(x, y, z), Pz = p(0, 0, z);
      seg(Px, F, OR, 1.4, [5, 4]); seg(Py, F, OR, 1.4, [5, 4]); seg(F, Q, GREEN, 1.6, [5, 4]); seg(O, F, GREY, 1.2, [2, 3]); seg(Pz, Q, GREY, 1.2, [2, 3]);
      H.dot(g, Px[0], Px[1], OR, 3.5); H.dot(g, Py[0], Py[1], OR, 3.5); H.dot(g, Pz[0], Pz[1], GREEN, 3.5);
      if (x || y || z) H.arrow(g, O[0], O[1], Q[0], Q[1], NAVY, 2.8);
      H.dot(g, Q[0], Q[1], NAVY, 4.5);
      H.labIn(g, 'P(' + H.fx(x, 0) + ', ' + H.fx(y, 0) + ', ' + H.fx(z, 0) + ')', Q[0] + 8, Q[1] - 8, NAVY, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'x-axis points towards you', 8, C.h - 8, GREY, 'left', '11px sans-serif', C.w);
      var sq = x * x + y * y + z * z, r = Math.sqrt(sq), whole = Math.abs(r - Math.round(r)) < 1e-9, mt = whole ? n2(r) : '\\sqrt{' + sq + '}';
      var out = row('Vector.', H.tex('\\vec{r} = \\overrightarrow{OP} = ' + vt([x, y, z]))) +
        row('Magnitude.', H.tex('|\\vec{r}| = \\sqrt{' + br(x) + '^2 + ' + br(y) + '^2 + ' + br(z) + '^2} = ' + (whole ? n2(r) : '\\sqrt{' + sq + '} \\approx ' + n2(r))));
      if (!sq) { H.$('#dcout').innerHTML = out + row('Zero vector.', 'The magnitude is 0. A zero vector has no fixed direction, so the unit vector and the direction cosines are not defined. Move a slider.'); return; }
      var dcT = function (c) { return whole ? H.frac(c, Math.round(r)) : (c === 0 ? '0' : (c < 0 ? '-' : '') + '\\dfrac{' + Math.abs(c) + '}{\\sqrt{' + sq + '}}'); };
      var dcF = function (c) { var v = c / r; return dcT(c) + (Math.abs(v - Math.round(v)) < 1e-9 ? '' : ' \\approx ' + n2(v, 3)); };
      var ang = function (c) { return n2(Math.acos(Math.max(-1, Math.min(1, c / r))) * 180 / Math.PI, 1) + '^\\circ'; };
      out += row('Unit vector.', H.tex('\\hat{r} = \\dfrac{\\vec{r}}{|\\vec{r}|} = \\dfrac{1}{' + mt + '}\\left(' + vt([x, y, z]) + '\\right)')) +
        row('Direction cosines.', H.tex('l = ' + dcF(x)) + ', &nbsp;' + H.tex('m = ' + dcF(y)) + ', &nbsp;' + H.tex('n = ' + dcF(z))) +
        row('Angles with the axes.', H.tex('\\alpha = ' + ang(x)) + ', &nbsp;' + H.tex('\\beta = ' + ang(y)) + ', &nbsp;' + H.tex('\\gamma = ' + ang(z))) +
        row('Check.', H.tex('l^2 + m^2 + n^2 = \\dfrac{' + x * x + ' + ' + y * y + ' + ' + z * z + '}{' + sq + '} = 1')) +
        row('Direction ratios.', 'The components ' + H.tex(n2(x) + ',\\; ' + n2(y) + ',\\; ' + n2(z)) + ' are one set of direction ratios. Any non-zero multiple of them is another.');
      H.$('#dcout').innerHTML = out;
    }
  };

  /* ---- Lab 3: dot product, angle and projection in the plane ---- */
  var LP = {};
  SIM.dot = {
    html: function () {
      return '<div class="oc-ctl">' + H.btn('perp', 'Make them perpendicular') + H.btn('obt', 'Obtuse angle') + H.btn('reset', 'Reset') + '</div>' +
        '<p class="oc-small" style="margin:6px 0">Drag the tip of ' + H.tex('\\vec{a}') + ' (blue) or of ' + H.tex('\\vec{b}') + ' (orange). The green bar is the projection of ' + H.tex('\\vec{a}') + ' on ' + H.tex('\\vec{b}') + '.</p>' +
        H.canvas('dotcv', 320) + '<div class="oc-out" id="dotout"></div>';
    },
    act: function (name) {
      if (name === 'perp') { if (!S.qax && !S.qay) { S.qax = 4; S.qay = 3; } S.qbx = clamp(-S.qay, -5, 5); S.qby = clamp(S.qax, -5, 5); }
      else if (name === 'obt') { S.qax = -3; S.qay = 4; S.qbx = 5; S.qby = 0; }
      else { S.qax = 4; S.qay = 3; S.qbx = 5; S.qby = 0; }
    },
    update: function () {
      var C = H.ctx2d('dotcv'); if (!C) return; var g = C.g;
      var ax = clamp(S.qax, -5, 5), ay = clamp(S.qay, -5, 5), bx = clamp(S.qbx, -5, 5), by = clamp(S.qby, -5, 5);
      var P = plane(C, 6), X = P.X, Y = P.Y, O = [X(0), Y(0)], A = [X(ax), Y(ay)], B = [X(bx), Y(by)]; LP.dot = P;
      var d = ax * bx + ay * by, ma = mag2(ax, ay), mb = mag2(bx, by), ok = ma > 1e-9 && mb > 1e-9, pr = mb > 1e-9 ? d / mb : 0;
      if (mb > 1e-9) {
        var t = d / (mb * mb), F = [X(t * bx), Y(t * by)], ex = bx / mb, ey = by / mb;
        H.line(g, X(-7 * ex), Y(-7 * ey), X(7 * ex), Y(7 * ey), '#f3c9a8', 1.2, [4, 4]);
        if (ma > 1e-9) {
          H.line(g, A[0], A[1], F[0], F[1], GREY, 1.4, [5, 4]);
          H.line(g, O[0], O[1], F[0], F[1], GREEN, 5);
          H.dot(g, F[0], F[1], GREEN, 4);
        }
      }
      if (mb > 1e-9) H.arrow(g, O[0], O[1], B[0], B[1], OR, 2.4);
      if (ma > 1e-9) H.arrow(g, O[0], O[1], A[0], A[1], NAVY, 2.4);
      if (ok) {
        var sa = -Math.atan2(ay, ax), sb = -Math.atan2(by, bx), df = sb - sa; while (df > Math.PI) df -= 2 * Math.PI; while (df <= -Math.PI) df += 2 * Math.PI;
        g.strokeStyle = VIO; g.lineWidth = 1.6; g.beginPath(); g.arc(O[0], O[1], 24, sa, sa + df, df < 0); g.stroke();
        var mid = sa + df / 2; H.labIn(g, 'θ', O[0] + 36 * Math.cos(mid) - 4, O[1] + 36 * Math.sin(mid) + 4, VIO, 'left', 'bold 13px sans-serif', C.w);
      }
      H.dot(g, A[0], A[1], NAVY, 5); H.dot(g, B[0], B[1], OR, 5);
      H.labIn(g, 'a', A[0] + 8, A[1] - 8, NAVY, 'left', 'bold 13px sans-serif', C.w); H.labIn(g, 'b', B[0] + 8, B[1] + 16, OR, 'left', 'bold 13px sans-serif', C.w);
      H.drag('dotcv', function (mx, my) {
        var Q = LP.dot, px = Q.ix(mx), py = Q.iy(my), near = mag2(px - S.qax, py - S.qay) <= mag2(px - S.qbx, py - S.qby);
        S[near ? 'qax' : 'qbx'] = clamp(snap(px, 0.5), -5, 5); S[near ? 'qay' : 'qby'] = clamp(snap(py, 0.5), -5, 5); H.update();
      });
      var out = row('Given.', H.tex('\\vec{a} = ' + vt([ax, ay])) + ' and ' + H.tex('\\vec{b} = ' + vt([bx, by]))) +
        row('Dot product.', H.tex('\\vec{a}\\cdot\\vec{b} = (' + n2(ax) + ')(' + n2(bx) + ') + (' + n2(ay) + ')(' + n2(by) + ') = ' + n2(d))) +
        row('Magnitudes.', H.tex('|\\vec{a}| = ' + rootTex(ax * ax + ay * ay)) + ', &nbsp;' + H.tex('|\\vec{b}| = ' + rootTex(bx * bx + by * by)));
      if (!ok) { H.$('#dotout').innerHTML = out + row('Zero vector.', 'One of the vectors is the zero vector, so the angle between them is not defined' + (mb > 1e-9 ? ' and the projection is 0.' : ' and the projection is not defined.') + ' Drag a tip away from the origin.'); return; }
      var cs = Math.max(-1, Math.min(1, d / (ma * mb))), th = Math.acos(cs) * 180 / Math.PI;
      out += row('Angle.', H.tex('\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} = \\dfrac{' + n2(d) + '}{' + n2(ma) + ' \\times ' + n2(mb) + '} = ' + n2(cs, 3)) + ', so ' + H.tex('\\theta \\approx ' + n2(th, 1) + '^\\circ')) +
        row('Projection of a on b.', H.tex('\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\dfrac{' + n2(d) + '}{' + n2(mb) + '} = ' + n2(pr))) +
        row('Reading.', Math.abs(d) < 1e-9 ? 'The dot product is 0, so the vectors are perpendicular and the projection is 0. The shadow of ' + H.tex('\\vec{a}') + ' on ' + H.tex('\\vec{b}') + ' is a point.' : d > 0 ? 'The dot product is positive, so the angle is acute and the projection points along ' + H.tex('\\vec{b}') + '.' : 'The dot product is negative, so the angle is obtuse and the projection points opposite to ' + H.tex('\\vec{b}') + '.');
      H.$('#dotout').innerHTML = out;
    }
  };

  /* ---- Lab 4: cross product of two vectors in space ---- */
  SIM.cross = {
    html: function () {
      return '<div class="oc-ctl">' + H.btn('ex', 'Example') + H.btn('ij', '$\\hat{i}\\times\\hat{j}$') + H.btn('par', 'Parallel vectors') + H.btn('swap', 'Swap $\\vec{a}$ and $\\vec{b}$') + '</div>' +
        '<div style="margin:6px 0"><b>' + H.tex('\\vec{a}') + '</b> &nbsp;' + H.num('c1', '$a_1$', -9, 9, 1) + H.num('c2', '$a_2$', -9, 9, 1) + H.num('c3', '$a_3$', -9, 9, 1) + '</div>' +
        '<div style="margin:6px 0"><b>' + H.tex('\\vec{b}') + '</b> &nbsp;' + H.num('e1', '$b_1$', -9, 9, 1) + H.num('e2', '$b_2$', -9, 9, 1) + H.num('e3', '$b_3$', -9, 9, 1) + '</div>' +
        H.canvas('crosscv', 220) + '<div class="oc-out" id="crossout"></div>';
    },
    act: function (name) {
      var set = function (v) { ['c1', 'c2', 'c3', 'e1', 'e2', 'e3'].forEach(function (k, i) { S[k] = v[i]; }); };
      if (name === 'ex') set([1, 2, -1, 3, -1, 2]); else if (name === 'ij') set([1, 0, 0, 0, 1, 0]); else if (name === 'par') set([1, 2, -1, 2, 4, -2]);
      else if (name === 'swap') set([S.e1, S.e2, S.e3, S.c1, S.c2, S.c3]);
    },
    update: function () {
      var C = H.ctx2d('crosscv'); if (!C) return; var g = C.g, iv = function (k) { return Math.round(clamp(S[k], -9, 9)); };
      var a = [iv('c1'), iv('c2'), iv('c3')], b = [iv('e1'), iv('e2'), iv('e3')];
      var c = [a[1] * b[2] - a[2] * b[1], -(a[0] * b[2] - a[2] * b[0]), a[0] * b[1] - a[1] * b[0]];
      var ma = mag2(a[0], a[1], a[2]), mb = mag2(b[0], b[1], b[2]), sq = c[0] * c[0] + c[1] * c[1] + c[2] * c[2], area = Math.sqrt(sq), d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      /* picture: the parallelogram on a and b in its own plane, true shape */
      if (ma < 1e-9 || mb < 1e-9) H.labIn(g, 'One vector is the zero vector: there is no parallelogram.', C.w / 2, C.h / 2, GREY, 'center', '13px sans-serif', C.w);
      else {
        var bxp = d / ma, byp = area / ma, lo = Math.min(0, bxp), hi = Math.max(ma, ma + bxp, bxp), u = Math.min((C.w - 70) / (hi - lo), (C.h - 70) / Math.max(byp, 0.001), 60);
        var x0 = (C.w - (hi - lo) * u) / 2 - lo * u, y0 = (C.h + byp * u) / 2 + 6, px = function (x) { return x0 + x * u; }, py = function (y) { return y0 - y * u; };
        g.fillStyle = 'rgba(255,107,10,.18)'; g.beginPath(); g.moveTo(px(0), py(0)); g.lineTo(px(ma), py(0)); g.lineTo(px(ma + bxp), py(byp)); g.lineTo(px(bxp), py(byp)); g.closePath(); g.fill();
        H.line(g, px(ma), py(0), px(ma + bxp), py(byp), GREY, 1.2, [5, 4]); H.line(g, px(bxp), py(byp), px(ma + bxp), py(byp), GREY, 1.2, [5, 4]);
        H.arrow(g, px(0), py(0), px(ma), py(0), NAVY, 2.4); H.arrow(g, px(0), py(0), px(bxp), py(byp), OR, 2.4);
        H.labIn(g, 'a,  |a| = ' + H.fx(ma), px(ma / 2), py(0) + 18, NAVY, 'center', 'bold 12px sans-serif', C.w);
        H.labIn(g, 'b,  |b| = ' + H.fx(mb), px(bxp / 2) - 8, py(byp / 2) - 6, OR, 'right', 'bold 12px sans-serif', C.w);
        H.labIn(g, sq ? 'area = |a × b| = ' + H.fx(area) : 'Parallel vectors: the parallelogram is flat, area = 0', C.w / 2, 18, INK, 'center', 'bold 12px sans-serif', C.w);
      }
      var out = row('Set up.', H.tex('\\vec{a}\\times\\vec{b} = ' + H.matrix([['\\hat{i}', '\\hat{j}', '\\hat{k}'], a, b], 'v'))) +
        row('Expand along the first row.', '') +
        '<p style="margin:4px 0 4px 14px">' + H.tex('\\hat{i}:\\;\\; (' + a[1] + ')(' + b[2] + ') - (' + a[2] + ')(' + b[1] + ') = ' + c[0]) + '</p>' +
        '<p style="margin:4px 0 4px 14px">' + H.tex('\\hat{j}:\\;\\; -\\left[(' + a[0] + ')(' + b[2] + ') - (' + a[2] + ')(' + b[0] + ')\\right] = ' + c[1]) + '</p>' +
        '<p style="margin:4px 0 4px 14px">' + H.tex('\\hat{k}:\\;\\; (' + a[0] + ')(' + b[1] + ') - (' + a[1] + ')(' + b[0] + ') = ' + c[2]) + '</p>' +
        row('Result.', H.tex('\\vec{a}\\times\\vec{b} = ' + vt(c)));
      if (!sq) out += row('Reading.', (ma < 1e-9 || mb < 1e-9) ? 'One of the vectors is the zero vector, so the product is the zero vector.' : 'The product is the zero vector, so ' + H.tex('\\vec{a}') + ' and ' + H.tex('\\vec{b}') + ' are parallel. No unit vector perpendicular to both can be found this way.');
      else out += row('Magnitude.', H.tex('|\\vec{a}\\times\\vec{b}| = \\sqrt{' + br(c[0]) + '^2 + ' + br(c[1]) + '^2 + ' + br(c[2]) + '^2} = ' + rootTex(sq))) +
        row('Areas.', 'Parallelogram on ' + H.tex('\\vec{a}, \\vec{b}') + ': ' + H.tex(n2(area)) + ' square units. Triangle: ' + H.tex('\\dfrac{1}{2}|\\vec{a}\\times\\vec{b}| = ' + n2(area / 2)) + ' square units.') +
        row('Perpendicular check.', H.tex('(\\vec{a}\\times\\vec{b})\\cdot\\vec{a} = ' + n2(c[0] * a[0]) + ' + ' + br(c[1] * a[1]) + ' + ' + br(c[2] * a[2]) + ' = 0') + ' and ' + H.tex('(\\vec{a}\\times\\vec{b})\\cdot\\vec{b} = ' + n2(c[0] * b[0]) + ' + ' + br(c[1] * b[1]) + ' + ' + br(c[2] * b[2]) + ' = 0') + '.') +
        row('Unit vectors perpendicular to both.', H.tex('\\pm\\dfrac{1}{' + (Math.abs(area - Math.round(area)) < 1e-9 ? n2(area) : '\\sqrt{' + sq + '}') + '}\\left(' + vt(c) + '\\right)'));
      H.$('#crossout').innerHTML = out;
    }
  };

  /* ---- Lab 5: section formula in the plane ---- */
  /* TeX for (n1 i + n2 j) / den with each coefficient in lowest terms */
  function fvt(nums, den) {
    var s = '', i, v, f;
    for (i = 0; i < nums.length; i++) { v = nums[i] / den; if (Math.abs(v) < 1e-12) continue; f = H.frac(Math.abs(nums[i]), Math.abs(den)); s += (v < 0 ? (s ? ' - ' : '-') : (s ? ' + ' : '')) + (f === '1' ? '' : f) + UN[i]; }
    return s || '\\vec{0}';
  }
  SIM.sec = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('skind', [['in', 'Internal division'], ['ex', 'External division']]) + '</div>' +
        H.slider('sm', 'ratio part $m$', 1, 5, 1) + H.slider('sn', 'ratio part $n$', 1, 5, 1) +
        '<p class="oc-small" style="margin:6px 0">Drag ' + H.tex('A') + ' (blue) or ' + H.tex('B') + ' (orange). The green point ' + H.tex('P') + ' divides ' + H.tex('AB') + ' in the ratio ' + H.tex('m : n') + '.</p>' +
        H.canvas('seccv', 320) + '<div class="oc-out" id="secout"></div>';
    },
    update: function () {
      var C = H.ctx2d('seccv'); if (!C) return; var g = C.g, ext = S.skind === 'ex';
      var ax = Math.round(clamp(S.sax, -5, 5)), ay = Math.round(clamp(S.say, -4, 4)), bx = Math.round(clamp(S.sbx, -5, 5)), by = Math.round(clamp(S.sby, -4, 4));
      var m = Math.round(clamp(S.sm, 1, 5)), n = Math.round(clamp(S.sn, 1, 5)), sg = ext ? -1 : 1, den = m + sg * n, nx = m * bx + sg * n * ax, ny = m * by + sg * n * ay;
      var P = plane(C, 6), X = P.X, Y = P.Y, A = [X(ax), Y(ay)], B = [X(bx), Y(by)], same = ax === bx && ay === by; LP.sec = P;
      if (!same) { var L = mag2(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L; H.line(g, X(ax - 20 * ux), Y(ay - 20 * uy), X(ax + 20 * ux), Y(ay + 20 * uy), '#c9d0de', 1.2, [5, 4]); H.line(g, A[0], A[1], B[0], B[1], INK, 2); }
      var nsx = 0, nsy = 1; if (!same) { var L2 = mag2(bx - ax, by - ay); nsx = (by - ay) / L2; nsy = (bx - ax) / L2; if (nsy < 0) { nsx = -nsx; nsy = -nsy; } }
      var shown = false, px = 0, py = 0;
      if (den !== 0) { px = nx / den; py = ny / den; shown = Math.abs(px) <= P.hx + 0.4 && Math.abs(py) <= 6.2; }
      if (shown) { H.dot(g, X(px), Y(py), GREEN, 6); H.labIn(g, 'P(' + H.fx(px) + ', ' + H.fx(py) + ')', X(px) - 20 * nsx, Y(py) - 20 * nsy + 4, GREEN, 'center', 'bold 12px sans-serif', C.w); }
      H.dot(g, A[0], A[1], NAVY, 5.5); H.dot(g, B[0], B[1], OR, 5.5);
      H.labIn(g, 'A(' + H.fx(ax, 0) + ', ' + H.fx(ay, 0) + ')', A[0] + 20 * nsx, A[1] + 20 * nsy + 4, NAVY, 'center', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'B(' + H.fx(bx, 0) + ', ' + H.fx(by, 0) + ')', B[0] + 20 * nsx, B[1] + 20 * nsy + 4, OR, 'center', 'bold 12px sans-serif', C.w);
      H.drag('seccv', function (mx, my) {
        var Q = LP.sec, qx = Q.ix(mx), qy = Q.iy(my), near = mag2(qx - S.sax, qy - S.say) <= mag2(qx - S.sbx, qy - S.sby);
        S[near ? 'sax' : 'sbx'] = clamp(Math.round(qx), -5, 5); S[near ? 'say' : 'sby'] = clamp(Math.round(qy), -4, 4); H.update();
      });
      var op = ext ? ' - ' : ' + ';
      var out = row('Given.', H.tex('\\vec{a} = \\overrightarrow{OA} = ' + vt([ax, ay])) + ', &nbsp;' + H.tex('\\vec{b} = \\overrightarrow{OB} = ' + vt([bx, by])) + ', &nbsp;' + H.tex('m : n = ' + m + ' : ' + n) + (ext ? ' externally' : ' internally')) +
        row('Formula.', H.tex('\\vec{r} = \\dfrac{m\\vec{b}' + op + 'n\\vec{a}}{m' + op + 'n}'));
      if (den === 0) { H.$('#secout').innerHTML = out + row('Not defined.', 'For external division with ' + H.tex('m = n') + ' the denominator ' + H.tex('m - n') + ' is 0. No point of the line divides ' + H.tex('AB') + ' externally in the ratio ' + H.tex('1 : 1') + '. Change ' + H.tex('m') + ' or ' + H.tex('n') + '.'); return; }
      out += row('Substitute.', H.tex('\\vec{r} = \\dfrac{' + m + '(' + vt([bx, by]) + ')' + op + n + '(' + vt([ax, ay]) + ')}{' + m + op + n + '}')) +
        row('Simplify.', H.tex('\\vec{r} = \\dfrac{' + (nx || ny ? vt([nx, ny]) : '\\vec{0}') + '}{' + den + '} = ' + fvt([nx, ny], den))) +
        row('Point.', H.tex('P\\left(' + H.frac(nx, den) + ',\\; ' + H.frac(ny, den) + '\\right)') + (shown ? '' : '. This point lies outside the picture.'));
      if (same) out += row('Note.', H.tex('A') + ' and ' + H.tex('B') + ' are the same point, so ' + H.tex('P') + ' is that point too. Drag one of them away.');
      else {
        var d1 = mag2(px - ax, py - ay), d2 = mag2(bx - px, by - py);
        out += row('Check.', H.tex('AP = ' + n2(d1) + ',\\; PB = ' + n2(d2)) + ', so ' + H.tex('\\dfrac{AP}{PB} = ' + n2(d1 / d2, 3)) + ', which is the ratio ' + H.tex(m + ' : ' + n) + '.') +
          row('Reading.', ext ? H.tex('P') + ' lies on the line outside the segment ' + H.tex('AB') + ', beyond ' + (m > n ? H.tex('B') : H.tex('A')) + ' because ' + (m > n ? H.tex('m > n') : H.tex('m < n')) + '.' : H.tex('P') + ' lies between ' + H.tex('A') + ' and ' + H.tex('B') + (m === n ? ', at the mid-point.' : ', nearer ' + (m > n ? H.tex('B') : H.tex('A')) + '.'));
      }
      H.$('#secout').innerHTML = out;
    }
  };

  var START = {
    lead: 'Vector Algebra belongs to the unit Vectors and Three-Dimensional Geometry of the CBSE paper, and Chapter 11 cannot be done without it. The whole chapter hangs on one idea: write every vector in components $x\\hat{i} + y\\hat{j} + z\\hat{k}$, and then addition, the dot product and the cross product all become arithmetic on three numbers.',
    steps: [
      ['Start with the language.', 'Scalar and vector, magnitude, direction cosines and direction ratios, and the types of vectors (zero, unit, equal, collinear, negative).'],
      ['Learn components.', 'Position vector of a point, the vector joining two points as head minus tail, and the unit vector $\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|}$.'],
      ['Add and scale.', 'Triangle and parallelogram laws, multiplication by a scalar, and the test $\\vec{b} = \\lambda\\vec{a}$ for collinear vectors and points.'],
      ['Do the section formula.', 'Internal and external division, and the mid-point. Practise finding an unknown ratio with $k : 1$.'],
      ['Master the dot product.', 'Angle between vectors, the perpendicular test, projection, and squaring expressions such as $|\\vec{a} + \\vec{b}|^2$.'],
      ['Master the cross product.', 'The determinant expansion, unit vectors perpendicular to two vectors, and areas of parallelograms and triangles.'],
      ['Finish with mixed questions.', 'Solve the NCERT miscellaneous exercise and the sample-paper questions. JEE aspirants then add the scalar triple product.']
    ],
    note: 'The CBSE 2025-26 syllabus names: vectors and scalars, magnitude and direction of a vector, direction cosines and direction ratios of a vector, types of vectors (equal, unit, zero, parallel and collinear vectors), position vector of a point, negative of a vector, components of a vector, addition of vectors, multiplication of a vector by a scalar, position vector of a point dividing a line segment in a given ratio, and the definition, geometrical interpretation, properties and application of the scalar (dot) product and the vector (cross) product of vectors. The scalar triple product was removed in the rationalised book. It is kept here as one topic marked JEE / enrichment.',
    facts: [
      ['|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}', 'Magnitude of a vector from its components'],
      ['l^2 + m^2 + n^2 = 1', 'Direction cosines of any non-zero vector'],
      ['\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}', 'Section formula, internal division in the ratio $m : n$'],
      ['\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta', 'Scalar product: a number. Zero for perpendicular vectors'],
      ['\\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}', 'Vector product: a vector perpendicular to both'],
      ['\\text{Area} = |\\vec{a}\\times\\vec{b}|', 'Parallelogram with adjacent sides $\\vec{a}$, $\\vec{b}$. Half of it for the triangle']
    ],
    board: ['MCQs and short answers', 'Expect one or two MCQs (unit vector, projection, angle, $|\\vec{a}\\times\\vec{b}|$) and a short answer on the dot or cross product: a perpendicular unit vector, an area, or a proof using $|\\vec{a} + \\vec{b}|^2$. A case-based question on vectors appears in some papers.'],
    jee: 'JEE Main sets vector questions that mix the dot and cross products with conditions on magnitudes and angles, and often joins them to 3D geometry. The scalar triple product, which is outside the CBSE syllabus, is used freely.'
  };
  var SHEET = [
    { title: 'Dot product and cross product side by side', head: ['Feature', 'Dot product $\\vec{a}\\cdot\\vec{b}$', 'Cross product $\\vec{a}\\times\\vec{b}$'],
      rows: [
        ['Result', 'A scalar', 'A vector perpendicular to $\\vec{a}$ and $\\vec{b}$'],
        ['Size', '$|\\vec{a}||\\vec{b}|\\cos\\theta$', '$|\\vec{a}||\\vec{b}|\\sin\\theta$'],
        ['Components', '$a_1b_1 + a_2b_2 + a_3b_3$', 'Determinant with rows $\\hat{i}\\,\\hat{j}\\,\\hat{k}$, $\\vec{a}$, $\\vec{b}$'],
        ['Order reversed', 'Same value', 'Sign changes'],
        ['Zero when', '$\\vec{a} \\perp \\vec{b}$', '$\\vec{a} \\parallel \\vec{b}$'],
        ['With itself', '$\\vec{a}\\cdot\\vec{a} = |\\vec{a}|^2$', '$\\vec{a}\\times\\vec{a} = \\vec{0}$'],
        ['Geometric use', 'Angle, projection', 'Area, perpendicular direction']
      ], note: 'Both conditions in the “Zero when” row assume that neither vector is the zero vector.' },
    { title: 'Products of the unit vectors', head: ['First × second','$\\hat{i}$', '$\\hat{j}$', '$\\hat{k}$'],
      rows: [
        ['$\\hat{i}\\,\\times$', '$\\vec{0}$', '$\\hat{k}$', '$-\\hat{j}$'],
        ['$\\hat{j}\\,\\times$', '$-\\hat{k}$', '$\\vec{0}$', '$\\hat{i}$'],
        ['$\\hat{k}\\,\\times$', '$\\hat{j}$', '$-\\hat{i}$', '$\\vec{0}$']
      ], note: 'Read as (row) × (column). For the dot product the diagonal entries are $1$ and all the others are $0$.' },
    { title: 'Which tool for which question', head: ['The question asks for', 'Use'],
      rows: [
        ['Angle between two vectors', '$\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$'],
        ['Perpendicular vectors, value of $\\lambda$', '$\\vec{a}\\cdot\\vec{b} = 0$'],
        ['Parallel or collinear vectors', '$\\vec{b} = \\lambda\\vec{a}$ or $\\vec{a}\\times\\vec{b} = \\vec{0}$'],
        ['Three collinear points', '$\\overrightarrow{AB} = \\lambda\\,\\overrightarrow{BC}$ with $B$ common'],
        ['Unit vector perpendicular to two vectors', '$\\pm\\dfrac{\\vec{a}\\times\\vec{b}}{|\\vec{a}\\times\\vec{b}|}$'],
        ['Area of a triangle $ABC$', '$\\dfrac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$'],
        ['Projection of $\\vec{a}$ on $\\vec{b}$', '$\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$'],
        ['Coplanar vectors (JEE only)', '$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$']
      ] }
  ];
  var EXAM = {
    lead: 'Most marks in this chapter are lost to sign slips and to mixing up scalars with vectors, so write every product in full and check it.',
    memory: [
      'Magnitude, unit vector and direction cosines of $x\\hat{i} + y\\hat{j} + z\\hat{k}$, with $l^2 + m^2 + n^2 = 1$.',
      'The vector joining two points (head minus tail) and the test $\\vec{b} = \\lambda\\vec{a}$ for collinear vectors.',
      'The section formula for internal and external division and the mid-point formula.',
      'The dot product in both forms, the angle formula, the perpendicular test and $|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\,\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$.',
      'The projection of $\\vec{a}$ on $\\vec{b}$ as $\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$.',
      'The cross product as a determinant, the products of $\\hat{i}, \\hat{j}, \\hat{k}$, and $\\vec{b}\\times\\vec{a} = -\\vec{a}\\times\\vec{b}$.',
      'Area of a parallelogram $|\\vec{a}\\times\\vec{b}|$, area of a triangle $\\dfrac{1}{2}|\\vec{a}\\times\\vec{b}|$, and the unit vectors $\\pm\\dfrac{\\vec{a}\\times\\vec{b}}{|\\vec{a}\\times\\vec{b}|}$.'
    ],
    board: [
      'Put the arrow on every vector and the hat on every unit vector. A bare $a$ is read as a number and costs marks.',
      'Write the formula first, then substitute. For a cross product show the determinant and its expansion along the first row.',
      'After a cross product, check in the margin that the result has zero dot product with both vectors.',
      'State the unit in area answers (“square units”) and give both signs when unit vectors perpendicular to two vectors are asked.',
      'For collinear points, state the common point. For perpendicular vectors, write “since $\\vec{a}\\cdot\\vec{b} = 0$”.',
      'In proofs, never divide by a vector and never cancel a vector from both sides of a dot or cross product.'
    ],
    jee: [
      'When magnitudes of sums are given, square them: $|\\vec{a} + \\vec{b}|^2$ brings in $\\vec{a}\\cdot\\vec{b}$ at once.',
      'Use $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$ to move between the two products.',
      'A vector perpendicular to two given vectors is a multiple of their cross product. Write it as $\\lambda(\\vec{a}\\times\\vec{b})$ and fix $\\lambda$ from the remaining condition.',
      'Learn the scalar triple product for volume and coplanarity. It is outside CBSE but regular in JEE Main.',
      'In MCQs, test the options: a dot product with each given vector checks perpendicularity in seconds.'
    ],
    plan: [
      ['Days 1 to 2', 'Topics 1 to 4: magnitude, direction cosines, types of vectors, addition and the vector joining two points. Do NCERT Exercises 10.1 and 10.2 and use the first two labs.'],
      ['Days 3 to 4', 'Section formula and the dot product with projection. Do NCERT Exercise 10.3 and write out every worked example here without looking at the solution.'],
      ['Days 5 to 6', 'Cross product and areas. Do NCERT Exercise 10.4 and the miscellaneous exercise. Check each cross product with the two dot products.'],
      ['Day 7', 'Sample-paper questions from the Past papers tab under time. JEE aspirants add the scalar triple product and one mixed set of JEE Main questions.']
    ]
  };
  M12start({
    id: 'ch10', n: 10, title: 'Vector Algebra', start: START, T: T,
    SIMS: [
      { id: 'add', icon: '➕', title: 'Vector addition lab', desc: 'Drag the tips of $\\vec{a}$ and $\\vec{b}$ and see the triangle law, the parallelogram law and the components of the sum.' },
      { id: 'dc', icon: '🧭', title: 'Components and direction cosines', desc: 'Set the three components of a vector and read its magnitude, unit vector and direction cosines.' },
      { id: 'dot', icon: '📐', title: 'Dot product and projection', desc: 'Drag two vectors and watch the angle between them, $\\vec{a}\\cdot\\vec{b}$ and the projection of $\\vec{a}$ on $\\vec{b}$.' },
      { id: 'cross', icon: '✖️', title: 'Cross product by determinant', desc: 'Enter two vectors in space and follow the determinant expansion, the area of the parallelogram and the perpendicular check.' },
      { id: 'sec', icon: '📍', title: 'Section formula lab', desc: 'Drag $A$ and $B$, set the ratio $m : n$, and see the point that divides $AB$ internally or externally.' }
    ],
    S: { addlaw: 'tri', pax: 3, pay: 1, pbx: 1, pby: 2, dx: 2, dy: 3, dz: 6, qax: 4, qay: 3, qbx: 5, qby: 0, c1: 1, c2: 2, c3: -1, e1: 3, e2: -1, e3: 2, sax: -4, say: -2, sbx: 4, sby: 2, sm: 2, sn: 1, skind: 'in' },
    SIM: SIM, sheet: SHEET, exam: EXAM
  });
})();
