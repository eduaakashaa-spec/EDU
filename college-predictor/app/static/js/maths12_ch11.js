/* Maths Studio (Class 12): Chapter 11, Three Dimensional Geometry. Content and labs; the page engine is maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';

  /* ---------- topics ---------- */
  var T = [];
  T.push({ id: 'dc', icon: '🧭', name: 'Direction cosines and direction ratios',
    idea: 'A line in space is pointed by the angles $\\alpha$, $\\beta$, $\\gamma$ it makes with the positive $x$, $y$ and $z$ axes. The cosines of these angles are its direction cosines $l$, $m$, $n$, and they always satisfy $l^2 + m^2 + n^2 = 1$. Any three numbers proportional to them are direction ratios $a$, $b$, $c$. A line has two sets of direction cosines (one for each sense of the line) and any number of sets of direction ratios.',
    f: [['l = \\cos\\alpha,\\; m = \\cos\\beta,\\; n = \\cos\\gamma', 'Definition. $\\alpha$, $\\beta$, $\\gamma$ are the angles with the positive $x$, $y$, $z$ axes.'],
      ['l^2 + m^2 + n^2 = 1', 'True for every line. Use it to find a missing direction cosine or a missing angle.'],
      ['\\dfrac{l}{a} = \\dfrac{m}{b} = \\dfrac{n}{c}', 'Direction ratios $a$, $b$, $c$ are proportional to the direction cosines.'],
      ['l = \\pm\\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}', 'Direction ratios to direction cosines. $m$ and $n$ have $b$ and $c$ on top. Take the same sign for all three.'],
      ['\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2', 'Follows from $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$. A common one-mark question.']],
    ex: [{ tag: 'Board 1 mark', q: 'A line makes angles $60^\\circ$, $120^\\circ$ and $45^\\circ$ with the positive $x$, $y$ and $z$ axes. Find its direction cosines and check them.',
      steps: ['$l = \\cos 60^\\circ = \\dfrac{1}{2}$', '$m = \\cos 120^\\circ = -\\dfrac{1}{2}$', '$n = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}$', 'Check: $\\dfrac{1}{4} + \\dfrac{1}{4} + \\dfrac{1}{2} = 1$'],
      ans: '$\\dfrac{1}{2},\\; -\\dfrac{1}{2},\\; \\dfrac{1}{\\sqrt{2}}$' },
    { tag: 'Board 2 marks', q: 'The direction ratios of a line are $6, -2, 3$. Find its direction cosines.',
      steps: ['$\\sqrt{a^2 + b^2 + c^2} = \\sqrt{36 + 4 + 9} = 7$', '$l = \\dfrac{6}{7},\\; m = -\\dfrac{2}{7},\\; n = \\dfrac{3}{7}$', 'The opposite sense gives $-\\dfrac{6}{7},\\; \\dfrac{2}{7},\\; -\\dfrac{3}{7}$.'],
      ans: '$\\pm\\left(\\dfrac{6}{7},\\; -\\dfrac{2}{7},\\; \\dfrac{3}{7}\\right)$' },
    { tag: 'JEE', q: 'A line makes $60^\\circ$ with the $y$-axis and $45^\\circ$ with the $z$-axis. What angle does it make with the $x$-axis?',
      steps: ['$\\cos^2\\alpha + \\cos^2 60^\\circ + \\cos^2 45^\\circ = 1$', '$\\cos^2\\alpha = 1 - \\dfrac{1}{4} - \\dfrac{1}{2} = \\dfrac{1}{4}$', '$\\cos\\alpha = \\pm\\dfrac{1}{2}$'],
      ans: '$\\alpha = 60^\\circ$ or $120^\\circ$' }],
    rules: [['Three numbers are direction cosines only if their squares add to 1.', 'Direction ratios need no such check. Only $0, 0, 0$ is not allowed.'],
      ['Divide direction ratios by $\\sqrt{a^2 + b^2 + c^2}$ to get direction cosines.', 'There are two answers, one with all signs reversed. Write $\\pm$ unless the sense of the line is given.'],
      ['The axes have direction cosines $1,0,0$, then $0,1,0$, then $0,0,1$.', 'A line cannot make $30^\\circ$ with two axes, because $\\cos^2 30^\\circ + \\cos^2 30^\\circ = \\dfrac{3}{2} > 1$.']],
    hooks: [['Cosines are a unit vector.', '$l\\hat{i} + m\\hat{j} + n\\hat{k}$ is the unit vector along the line, so its length gives $l^2 + m^2 + n^2 = 1$.'],
      ['Ratios are any vector along the line.', '$a\\hat{i} + b\\hat{j} + c\\hat{k}$ is parallel to the line. Divide by its length and you have the cosines.']],
    mist: ['Writing $\\alpha + \\beta + \\gamma = 180^\\circ$. The angles with the axes have no such sum.', 'Calling $6, -2, 3$ the direction cosines. Their squares add to 49, not 1.', 'Changing the sign of only one direction cosine when reversing the line. All three change together.'],
    board: 'One MCQ or a 2-mark question: direction cosines from angles or from direction ratios, or the missing angle from $l^2 + m^2 + n^2 = 1$.',
    jee: 'Used inside bigger problems. Typical: a line equally inclined to the axes, or a condition such as $l + m + n = 0$ that fixes the direction.', sim: 'dr' });
  T.push({ id: 'two', icon: '📍', name: 'Direction cosines of a line through two points',
    idea: 'For the line through $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$, the differences of the coordinates are direction ratios. Dividing each by the distance $PQ$ gives the direction cosines. Three points are collinear when the direction ratios of two of the joins are proportional.',
    f: [['x_2 - x_1,\\; y_2 - y_1,\\; z_2 - z_1', 'Direction ratios of the line $PQ$. Subtract in the same order in all three.'],
      ['PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}', 'The distance formula. It is the divisor for the direction cosines.'],
      ['l = \\dfrac{x_2 - x_1}{PQ},\\; m = \\dfrac{y_2 - y_1}{PQ},\\; n = \\dfrac{z_2 - z_1}{PQ}', 'Direction cosines of the line from $P$ to $Q$.'],
      ['\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}', 'Test for collinear points $A$, $B$, $C$: direction ratios of $AB$ and $BC$ are proportional.']],
    ex: [{ tag: 'Board 2 marks', q: 'Find the direction cosines of the line through $P(2, -1, 3)$ and $Q(5, 3, 15)$.',
      steps: ['Direction ratios: $5 - 2,\\; 3 + 1,\\; 15 - 3$, that is $3, 4, 12$', '$PQ = \\sqrt{9 + 16 + 144} = 13$', '$l = \\dfrac{3}{13},\\; m = \\dfrac{4}{13},\\; n = \\dfrac{12}{13}$'],
      ans: '$\\dfrac{3}{13},\\; \\dfrac{4}{13},\\; \\dfrac{12}{13}$' },
    { tag: 'Board 2 marks', q: 'Show that the points $A(1, 2, 3)$, $B(3, 5, 7)$ and $C(7, 11, 15)$ are collinear.',
      steps: ['Direction ratios of $AB$: $2, 3, 4$', 'Direction ratios of $BC$: $4, 6, 8$', '$\\dfrac{2}{4} = \\dfrac{3}{6} = \\dfrac{4}{8}$, so $AB \\parallel BC$', '$B$ is common to both, so $A$, $B$, $C$ lie on one line.'],
      ans: 'The points are collinear.' },
    { tag: 'JEE', q: 'The points $A(1, -1, 2)$, $B(3, 2, 1)$ and $C(7, 8, k)$ are collinear. Find $k$.',
      steps: ['Direction ratios of $AB$: $2, 3, -1$', 'Direction ratios of $AC$: $6, 9, k - 2$', '$\\dfrac{6}{2} = \\dfrac{9}{3} = 3$, so $k - 2 = 3 \\times (-1)$', '$k = -1$'],
      ans: '$k = -1$' }],
    rules: [['Subtract coordinates to get direction ratios.', 'Keep one order. $Q - P$ in $x$ and $P - Q$ in $y$ gives a different line.'],
      ['Proportional direction ratios mean parallel lines.', 'For collinear points you also need a common point, so say which point is shared.']],
    hooks: [['Ratios are the vector $\\overrightarrow{PQ}$.', '$\\overrightarrow{PQ} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}$, and its unit vector gives the cosines.']],
    mist: ['Forgetting the sign when a coordinate is negative: $3 - (-1) = 4$, not $2$.', 'Stopping at direction ratios when the question asks for direction cosines.', 'Proving collinearity with only $AB \\parallel BC$ and not mentioning the common point.'],
    board: 'A 1 or 2-mark question: direction cosines of the join of two points, or a collinearity check.',
    jee: 'Collinearity with an unknown, and direction ratios of a side or median of a triangle in space as a step in a longer problem.', sim: 'dr' });
  T.push({ id: 'line', icon: '📏', name: 'Equation of a line in space',
    idea: 'A line is fixed by one point on it and its direction. In vector form the position vector of any point is $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$, where $\\vec{a}$ is the given point, $\\vec{b}$ is parallel to the line and $\\lambda$ is any real number. Comparing components gives the Cartesian form. For a line through two points, use their difference as the direction.',
    f: [['\\vec{r} = \\vec{a} + \\lambda\\vec{b}', 'Vector form: through the point $\\vec{a}$, parallel to $\\vec{b}$.'],
      ['\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}', 'Cartesian form: through $(x_1, y_1, z_1)$ with direction ratios $a, b, c$.'],
      ['\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})', 'Vector form of the line through two points $\\vec{a}$ and $\\vec{b}$.'],
      ['\\dfrac{x - x_1}{x_2 - x_1} = \\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{z - z_1}{z_2 - z_1}', 'Cartesian form of the line through two points.'],
      ['(x_1 + a\\lambda,\\; y_1 + b\\lambda,\\; z_1 + c\\lambda)', 'The general point of the line. Put each fraction equal to $\\lambda$.']],
    ex: [{ tag: 'Board 2 marks', q: 'Find the vector and Cartesian equations of the line through $(2, -1, 4)$ parallel to $\\hat{i} + 2\\hat{j} - \\hat{k}$.',
      steps: ['$\\vec{a} = 2\\hat{i} - \\hat{j} + 4\\hat{k}$, $\\vec{b} = \\hat{i} + 2\\hat{j} - \\hat{k}$', '$\\vec{r} = (2\\hat{i} - \\hat{j} + 4\\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} - \\hat{k})$', 'Cartesian: point $(2, -1, 4)$, direction ratios $1, 2, -1$'],
      ans: '$\\dfrac{x - 2}{1} = \\dfrac{y + 1}{2} = \\dfrac{z - 4}{-1}$' },
    { tag: 'Board 2 marks', q: 'Find the equation of the line through $A(1, 2, -3)$ and $B(4, 0, 1)$ in both forms.',
      steps: ['Direction ratios of $AB$: $3, -2, 4$', '$\\vec{r} = (\\hat{i} + 2\\hat{j} - 3\\hat{k}) + \\lambda(3\\hat{i} - 2\\hat{j} + 4\\hat{k})$', 'Check with $\\lambda = 1$: the point is $(4, 0, 1)$, which is $B$.'],
      ans: '$\\dfrac{x - 1}{3} = \\dfrac{y - 2}{-2} = \\dfrac{z + 3}{4}$' },
    { tag: 'Board 3 marks', q: 'The Cartesian equation of a line is $3x - 6 = 2y + 2 = 6 - 6z$. Find a point on it, its direction ratios and its vector equation.',
      steps: ['Write it as $3(x - 2) = 2(y + 1) = -6(z - 1)$', 'Divide by 6: $\\dfrac{x - 2}{2} = \\dfrac{y + 1}{3} = \\dfrac{z - 1}{-1}$', 'Point $(2, -1, 1)$, direction ratios $2, 3, -1$'],
      ans: '$\\vec{r} = (2\\hat{i} - \\hat{j} + \\hat{k}) + \\lambda(2\\hat{i} + 3\\hat{j} - \\hat{k})$' }],
    rules: [['Read the point from the numerators and the direction from the denominators.', 'Only after each numerator is in the form $x - x_1$ with coefficient 1. Fix $2y + 2$ and $6 - 6z$ first.'],
      ['A zero denominator is allowed.', '$\\dfrac{y - 3}{0}$ means $y = 3$ all along the line. It is a way of writing direction ratio 0, not a division.'],
      ['The same line has many equations.', 'Any point of the line can be $\\vec{a}$ and any multiple of $\\vec{b}$ can be the direction.']],
    hooks: [['Start at $\\vec{a}$, walk along $\\vec{b}$.', '$\\lambda$ counts the steps: $\\lambda = 0$ is the starting point, negative $\\lambda$ walks backwards.'],
      ['Top is the point, bottom is the direction.', 'In $\\dfrac{x - x_1}{a}$ the number subtracted is the point and the denominator is the direction ratio.']],
    mist: ['Reading the point of $\\dfrac{x + 3}{2}$ as $x_1 = 3$. It is $x_1 = -3$.', 'Reading the direction ratio of $\\dfrac{1 - x}{3}$ as 3. Rewrite it as $\\dfrac{x - 1}{-3}$.', 'Leaving out $\\lambda$ or writing $\\vec{r} = \\vec{a} + \\vec{b}$, which is a single point.'],
    board: 'Conversion between the two forms, a line through two points, or a line through a point parallel to a given line. Often the first step of a 5-mark question.',
    jee: 'The general point $(x_1 + a\\lambda, y_1 + b\\lambda, z_1 + c\\lambda)$ is the working tool for intersection, distance and image problems.', sim: 'line' });
  T.push({ id: 'ang', icon: '📐', name: 'Angle between two lines',
    idea: 'The angle between two lines is the angle between their directions, even when the lines do not meet. Take the dot product of the two direction vectors and divide by their lengths. The modulus sign keeps the answer acute, which is the convention for lines. Dot product zero means perpendicular lines, and proportional direction ratios mean parallel lines.',
    f: [['\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}|\\,|\\vec{b_2}|}', 'Vector form. $\\vec{b_1}$, $\\vec{b_2}$ are the directions of the two lines.'],
      ['\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}', 'Cartesian form with direction ratios.'],
      ['\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|', 'With direction cosines the denominators are 1.'],
      ['a_1a_2 + b_1b_2 + c_1c_2 = 0', 'Perpendicular lines.'],
      ['\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}', 'Parallel lines.']],
    ex: [{ tag: 'Board 2 marks', q: 'Find the angle between the lines $\\vec{r} = (\\hat{i} + \\hat{j}) + \\lambda(2\\hat{i} - \\hat{j} + 2\\hat{k})$ and $\\vec{r} = (3\\hat{i} - \\hat{k}) + \\mu(2\\hat{i} + 3\\hat{j} + 6\\hat{k})$.',
      steps: ['$\\vec{b_1} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$, $\\vec{b_2} = 2\\hat{i} + 3\\hat{j} + 6\\hat{k}$', '$\\vec{b_1} \\cdot \\vec{b_2} = 4 - 3 + 12 = 13$', '$|\\vec{b_1}| = \\sqrt{9} = 3$, $|\\vec{b_2}| = \\sqrt{49} = 7$', '$\\cos\\theta = \\dfrac{13}{3 \\times 7} = \\dfrac{13}{21}$'],
      ans: '$\\theta = \\cos^{-1}\\dfrac{13}{21}$' },
    { tag: 'Board 3 marks', q: 'Find $k$ so that the lines $\\dfrac{1 - x}{2} = \\dfrac{y - 3}{k} = \\dfrac{z + 1}{3}$ and $\\dfrac{x + 2}{k} = \\dfrac{2y - 6}{2} = \\dfrac{z - 5}{-4}$ are perpendicular.',
      steps: ['First line: $\\dfrac{x - 1}{-2} = \\dfrac{y - 3}{k} = \\dfrac{z + 1}{3}$, direction ratios $-2, k, 3$', 'Second line: $\\dfrac{x + 2}{k} = \\dfrac{y - 3}{1} = \\dfrac{z - 5}{-4}$, direction ratios $k, 1, -4$', 'Perpendicular: $(-2)(k) + (k)(1) + (3)(-4) = 0$', '$-k - 12 = 0$'],
      ans: '$k = -12$' },
    { tag: 'JEE', q: 'Find the angle between the two lines whose direction cosines satisfy $l + m + n = 0$ and $l^2 + m^2 - n^2 = 0$.',
      steps: ['From the first, $n = -(l + m)$', '$l^2 + m^2 - (l + m)^2 = 0 \\Rightarrow -2lm = 0$', '$l = 0$ gives $m = -n$: direction ratios $0, 1, -1$', '$m = 0$ gives $l = -n$: direction ratios $1, 0, -1$', '$\\cos\\theta = \\dfrac{|0 + 0 + 1|}{\\sqrt{2}\\,\\sqrt{2}} = \\dfrac{1}{2}$'],
      ans: '$\\theta = 60^\\circ$' }],
    rules: [['The angle depends only on the directions.', 'The points $\\vec{a_1}$, $\\vec{a_2}$ play no part. Do not put them into the formula.'],
      ['Dot product zero means perpendicular.', 'Perpendicular lines in space need not meet. Skew lines can be at right angles.'],
      ['Take the modulus to get the acute angle.', 'For two vectors the angle can be obtuse. For two lines the convention is the acute one.']],
    hooks: [['Dot for angle.', 'Angle questions use the dot product. Distance questions use the cross product.'],
      ['Zero dot, right angle.', '$a_1a_2 + b_1b_2 + c_1c_2 = 0$ is the fastest check in the chapter.']],
    mist: ['Using the points on the lines instead of the direction ratios.', 'Not putting the line in standard form first, so a direction ratio has the wrong sign or size.', 'Giving an obtuse angle for two lines because the modulus was left out.'],
    board: 'A 2 or 3-mark question: the angle between two lines, or the value of a constant that makes two lines perpendicular.',
    jee: 'Direction cosines tied by two conditions, giving two lines whose angle is asked. Also perpendicularity as one condition among several.', sim: 'angle' });
  T.push({ id: 'skew', icon: '↔️', name: 'Skew lines and the shortest distance',
    idea: 'Two lines in space can be parallel, intersecting or skew. Skew lines are not parallel and do not meet, so they do not lie in one plane. The shortest distance between them is the length of the one segment that is perpendicular to both. Its direction is $\\vec{b_1} \\times \\vec{b_2}$, and the distance is the projection of $\\vec{a_2} - \\vec{a_1}$ on that direction. If the distance comes to zero, the lines intersect.',
    f: [['d = \\dfrac{|(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b_1} \\times \\vec{b_2}|}', 'Lines $\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}$ and $\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}$, not parallel.'],
      ['\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix}', 'The common perpendicular direction.'],
      ['N = \\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix}', 'Cartesian form: the numerator is $|N|$.'],
      ['d = \\dfrac{|N|}{\\sqrt{(b_1c_2 - b_2c_1)^2 + (c_1a_2 - c_2a_1)^2 + (a_1b_2 - a_2b_1)^2}}', 'Cartesian form of the shortest distance.'],
      ['(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = 0', 'Non-parallel lines intersect exactly when this holds.']],
    ex: [{ tag: 'Board 5 marks', q: 'Find the shortest distance between $\\vec{r} = (\\hat{i} + 2\\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} - \\hat{k})$ and $\\vec{r} = (3\\hat{i} + \\hat{j}) + \\mu(2\\hat{i} - \\hat{j} + \\hat{k})$.',
      steps: ['$\\vec{a_2} - \\vec{a_1} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$', '$\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & -1 \\\\ 2 & -1 & 1 \\end{vmatrix} = \\hat{i} - 3\\hat{j} - 5\\hat{k}$', '$|\\vec{b_1} \\times \\vec{b_2}| = \\sqrt{1 + 9 + 25} = \\sqrt{35}$', '$(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = 2 - 3 + 10 = 9$', '$d = \\dfrac{|9|}{\\sqrt{35}}$'],
      ans: '$d = \\dfrac{9}{\\sqrt{35}}$ units' },
    { tag: 'Board 5 marks', q: 'Find the shortest distance between $\\dfrac{x - 2}{1} = \\dfrac{y + 1}{2} = \\dfrac{z - 1}{2}$ and $\\dfrac{x - 5}{2} = \\dfrac{y - 1}{1} = \\dfrac{z}{-2}$.',
      steps: ['Points $(2, -1, 1)$ and $(5, 1, 0)$, so $\\vec{a_2} - \\vec{a_1} = 3\\hat{i} + 2\\hat{j} - \\hat{k}$', '$\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & 2 \\\\ 2 & 1 & -2 \\end{vmatrix} = -6\\hat{i} + 6\\hat{j} - 3\\hat{k}$', '$|\\vec{b_1} \\times \\vec{b_2}| = \\sqrt{36 + 36 + 9} = 9$', 'Numerator: $-18 + 12 + 3 = -3$', '$d = \\dfrac{|-3|}{9}$'],
      ans: '$d = \\dfrac{1}{3}$ unit' },
    { tag: 'Board 5 marks', q: 'Show that the lines $\\dfrac{x - 1}{1} = \\dfrac{y - 2}{1} = \\dfrac{z - 3}{2}$ and $\\dfrac{x - 1}{2} = \\dfrac{y - 5}{-1} = \\dfrac{z - 4}{3}$ intersect, and find the point of intersection.',
      steps: ['General points: $(1 + \\lambda, 2 + \\lambda, 3 + 2\\lambda)$ and $(1 + 2\\mu, 5 - \\mu, 4 + 3\\mu)$', 'Equate $x$: $1 + \\lambda = 1 + 2\\mu \\Rightarrow \\lambda = 2\\mu$', 'Equate $y$: $2 + \\lambda = 5 - \\mu \\Rightarrow 3\\mu = 3$, so $\\mu = 1$, $\\lambda = 2$', 'Check $z$: $3 + 2(2) = 7$ and $4 + 3(1) = 7$. Both agree, so the lines meet.', 'Put $\\lambda = 2$ in the first general point.'],
      ans: 'The lines intersect at $(3, 4, 7)$.' }],
    rules: [['Check for parallel lines before using this formula.', 'If $\\vec{b_1} \\times \\vec{b_2} = \\vec{0}$ the formula gives $\\dfrac{0}{0}$. Use the parallel-lines formula of the next topic.'],
      ['Zero shortest distance means the lines intersect.', 'Only for non-parallel lines. Parallel lines at distance zero are the same line.'],
      ['To find where two lines meet, equate general points.', 'Solve two of the equations for $\\lambda$ and $\\mu$, then you must verify the third.']],
    hooks: [['Cross, then dot.', 'Cross the two directions to get the common perpendicular, then dot it with the join of the two points.'],
      ['Three cases, one question.', 'Parallel, intersecting or skew: decide which before you pick a formula.']],
    mist: ['A sign slip in the middle term of the cross product. The $\\hat{j}$ term carries a minus sign.', 'Leaving out the modulus, so the distance comes out negative.', 'Taking $\\vec{a_1}$, $\\vec{a_2}$ from a line not in standard form, such as $\\dfrac{2y - 6}{2}$.', 'Finding $\\lambda$ and $\\mu$ from two equations and not checking the third when showing that lines intersect.'],
    board: 'The standard 5-mark question of the chapter, in vector or Cartesian form. Marks are given for $\\vec{a_2} - \\vec{a_1}$, the cross product, its modulus, the dot product and the final value.',
    jee: 'Shortest distance with a parameter (find the value for which the lines intersect or the distance has a given value), and the feet of the common perpendicular.', sim: 'sd' });
  T.push({ id: 'par', icon: '🛤️', name: 'Distance between parallel lines',
    idea: 'Parallel lines have the same direction $\\vec{b}$, so $\\vec{b_1} \\times \\vec{b_2}$ is zero and the skew-lines formula cannot be used. Instead take the vector joining a point of one line to a point of the other, cross it with $\\vec{b}$ and divide by $|\\vec{b}|$. This is the height of the parallelogram formed by $\\vec{b}$ and the joining vector. The same formula gives the distance of a point from a line.',
    f: [['d = \\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}', 'Lines $\\vec{r} = \\vec{a_1} + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a_2} + \\mu\\vec{b}$.'],
      ['\\vec{b_2} = k\\,\\vec{b_1}', 'The test for parallel lines. Use either direction as $\\vec{b}$ in the formula.'],
      ['d = \\dfrac{|\\vec{b} \\times (\\vec{p} - \\vec{a})|}{|\\vec{b}|}', 'Distance of the point $\\vec{p}$ from the line $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$. Same idea.']],
    ex: [{ tag: 'Board 3 marks', q: 'Find the distance between the lines $\\vec{r} = (\\hat{i} + 2\\hat{j} - \\hat{k}) + \\lambda(2\\hat{i} - \\hat{j} + 2\\hat{k})$ and $\\vec{r} = (3\\hat{i} + 2\\hat{k}) + \\mu(2\\hat{i} - \\hat{j} + 2\\hat{k})$.',
      steps: ['Same direction $\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$, so the lines are parallel. $|\\vec{b}| = 3$', '$\\vec{a_2} - \\vec{a_1} = 2\\hat{i} - 2\\hat{j} + 3\\hat{k}$', '$\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & -1 & 2 \\\\ 2 & -2 & 3 \\end{vmatrix} = \\hat{i} - 2\\hat{j} - 2\\hat{k}$', 'Its modulus is $\\sqrt{1 + 4 + 4} = 3$', '$d = \\dfrac{3}{3}$'],
      ans: '$d = 1$ unit' },
    { tag: 'Board 3 marks', q: 'Find the distance between $\\dfrac{x - 1}{1} = \\dfrac{y + 2}{2} = \\dfrac{z - 3}{-2}$ and $\\dfrac{x - 3}{-2} = \\dfrac{y - 1}{-4} = \\dfrac{z + 1}{4}$.',
      steps: ['$-2, -4, 4$ is $-2$ times $1, 2, -2$, so the lines are parallel. Take $\\vec{b} = \\hat{i} + 2\\hat{j} - 2\\hat{k}$, $|\\vec{b}| = 3$', 'Points $(1, -2, 3)$ and $(3, 1, -1)$: $\\vec{a_2} - \\vec{a_1} = 2\\hat{i} + 3\\hat{j} - 4\\hat{k}$', '$\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & -2 \\\\ 2 & 3 & -4 \\end{vmatrix} = -2\\hat{i} - \\hat{k}$', 'Its modulus is $\\sqrt{4 + 0 + 1} = \\sqrt{5}$'],
      ans: '$d = \\dfrac{\\sqrt{5}}{3}$ units' }],
    rules: [['Same or proportional directions: use the parallel formula.', 'The lines may be written with different-looking directions such as $1, 2, -2$ and $-2, -4, 4$. Check the ratios.'],
      ['Divide by $|\\vec{b}|$, not by $|\\vec{b}|^2$.', 'The numerator is already a length times $|\\vec{b}|$.']],
    hooks: [['Area over base.', '$|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|$ is the area of a parallelogram and $|\\vec{b}|$ is its base. The height is the distance.']],
    mist: ['Using the skew-lines formula and getting $\\dfrac{0}{0}$.', 'Taking the dot product in place of the cross product in the numerator.', 'Not saying why the lines are parallel before using the formula.'],
    board: 'A 3-mark question, or the “or” part of the 5-mark shortest distance question. State that the lines are parallel first.',
    jee: 'Distance of a point from a line, and the distance between parallel lines as a side or height of a figure in space.', sim: 'sd' });
  T.push({ id: 'foot', icon: '🪞', name: 'Foot of perpendicular and image in a line',
    idea: 'Many questions are solved with the general point of a line. To drop a perpendicular from $P$ to a line, take a general point $Q$ of the line in terms of $\\lambda$, form the direction ratios of $PQ$ and make $PQ$ perpendicular to the line. This gives $\\lambda$, and so the foot $Q$. The image $P^{\\prime}$ of $P$ in the line is the point for which $Q$ is the midpoint of $PP^{\\prime}$.',
    f: [['Q = (x_1 + a\\lambda,\\; y_1 + b\\lambda,\\; z_1 + c\\lambda)', 'General point of the line. The foot of the perpendicular is one such point.'],
      ['\\overrightarrow{PQ} \\cdot \\vec{b} = 0', 'The condition that fixes $\\lambda$ for the foot of the perpendicular.'],
      ['\\lambda = \\dfrac{(\\vec{p} - \\vec{a}) \\cdot \\vec{b}}{|\\vec{b}|^2}', 'The value of $\\lambda$ at the foot, for $P$ with position vector $\\vec{p}$.'],
      ['P^{\\prime} = 2Q - P', 'Image of $P$ in the line: $Q$ is the midpoint of $PP^{\\prime}$.'],
      ['PQ = \\sqrt{\\textstyle\\sum (x_Q - x_P)^2}', 'Perpendicular distance of $P$ from the line.']],
    ex: [{ tag: 'Board 5 marks', q: 'Find the foot of the perpendicular from $P(3, 4, -1)$ to the line $\\dfrac{x - 1}{2} = \\dfrac{y + 1}{1} = \\dfrac{z - 2}{-1}$. Also find the perpendicular distance and the image of $P$ in the line.',
      steps: ['General point: $Q(1 + 2\\lambda,\\; -1 + \\lambda,\\; 2 - \\lambda)$', 'Direction ratios of $PQ$: $2\\lambda - 2,\\; \\lambda - 5,\\; 3 - \\lambda$', '$PQ \\perp$ line: $2(2\\lambda - 2) + (\\lambda - 5) - (3 - \\lambda) = 0$', '$6\\lambda - 12 = 0 \\Rightarrow \\lambda = 2$, so $Q = (5, 1, 0)$', '$PQ = \\sqrt{(5 - 3)^2 + (1 - 4)^2 + (0 + 1)^2} = \\sqrt{14}$', 'Image: $P^{\\prime} = 2Q - P = (10 - 3,\\; 2 - 4,\\; 0 + 1)$'],
      ans: 'Foot $(5, 1, 0)$, distance $\\sqrt{14}$ units, image $(7, -2, 1)$.' },
    { tag: 'Board 3 marks', q: 'Find the length of the perpendicular from the point $(3, 1, 2)$ to the line $\\vec{r} = (\\hat{j} - \\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} + 2\\hat{k})$.',
      steps: ['General point: $Q(\\lambda,\\; 1 + 2\\lambda,\\; -1 + 2\\lambda)$', 'Direction ratios of $PQ$: $\\lambda - 3,\\; 2\\lambda,\\; 2\\lambda - 3$', '$(\\lambda - 3) + 2(2\\lambda) + 2(2\\lambda - 3) = 0 \\Rightarrow 9\\lambda = 9$', '$\\lambda = 1$, so $Q = (1, 3, 1)$', '$PQ = \\sqrt{4 + 4 + 1}$'],
      ans: '$3$ units' },
    { tag: 'JEE', q: 'Find the points on the line $\\dfrac{x - 1}{2} = \\dfrac{y - 2}{1} = \\dfrac{z + 1}{2}$ at a distance of 6 units from the point $(1, 2, -1)$.',
      steps: ['$(1, 2, -1)$ is the point of the line with $\\lambda = 0$', 'General point: $(1 + 2\\lambda,\\; 2 + \\lambda,\\; -1 + 2\\lambda)$', 'Distance from $(1, 2, -1)$: $\\sqrt{4\\lambda^2 + \\lambda^2 + 4\\lambda^2} = 3|\\lambda|$', '$3|\\lambda| = 6 \\Rightarrow \\lambda = \\pm 2$'],
      ans: '$(5, 4, 3)$ and $(-3, 0, -5)$' }],
    rules: [['Unknown point on a line: write it with $\\lambda$.', 'Use different letters, $\\lambda$ and $\\mu$, for two different lines.'],
      ['Image is twice the foot minus the point.', 'Find the foot first. There is no shortcut that skips it in a board answer.'],
      ['Verify the foot.', 'Check that $PQ$ really is perpendicular to the line. It takes one line and catches sign slips.']],
    hooks: [['Foot first, then double.', 'The foot is the midpoint between a point and its image, so $P^{\\prime} = 2Q - P$.'],
      ['One letter, whole line.', 'Every point of the line is one value of $\\lambda$. Find $\\lambda$ and you have the point.']],
    mist: ['Using the direction ratios of the line for $PQ$. $PQ$ joins $P$ to the general point.', 'Giving the foot of the perpendicular when the image is asked.', 'Subtracting in different orders in the three components of $PQ$.'],
    board: 'A 5-mark question: foot of the perpendicular, perpendicular distance and image of a point in a line. Also asked as a case-based question.',
    jee: 'Image of a point in a line, the point of a line nearest to a given point, and points of a line at a given distance from a point.', sim: 'foot' });
  T.push({ id: 'plane', icon: '🟦', name: 'The plane (JEE / enrichment, beyond CBSE 2025-26)',
    idea: '<b>This topic is not in the CBSE 2025-26 syllabus. It is here for JEE Main.</b> A plane is fixed by a point on it and a normal, a direction perpendicular to it. In $ax + by + cz + d = 0$ the coefficients $a, b, c$ are the direction ratios of the normal. For a plane through three points, the cross product of two vectors lying in the plane gives the normal. Angles involving planes are found from the normals.',
    f: [['ax + by + cz + d = 0', 'General form. The normal has direction ratios $a, b, c$.'],
      ['a(x - x_1) + b(y - y_1) + c(z - z_1) = 0', 'Plane through $(x_1, y_1, z_1)$ with normal direction ratios $a, b, c$.'],
      ['(\\vec{r} - \\vec{a}) \\cdot \\vec{n} = 0', 'Vector form: through $\\vec{a}$, normal $\\vec{n}$. Also written $\\vec{r} \\cdot \\vec{n} = \\vec{a} \\cdot \\vec{n}$.'],
      ['\\vec{r} \\cdot \\hat{n} = p', 'Normal form: $\\hat{n}$ is the unit normal and $p$ is the distance of the plane from the origin.'],
      ['\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1', 'Intercept form: the plane cuts the axes at $a$, $b$ and $c$.'],
      ['\\cos\\theta = \\dfrac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}|\\,|\\vec{n_2}|}', 'Angle between two planes with normals $\\vec{n_1}$, $\\vec{n_2}$.'],
      ['\\sin\\phi = \\dfrac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}|\\,|\\vec{n}|}', 'Angle $\\phi$ between a line with direction $\\vec{b}$ and a plane with normal $\\vec{n}$. Note the sine.']],
    ex: [{ tag: 'JEE', q: 'Find the equation of the plane through $(1, 2, -1)$ whose normal has direction ratios $2, -1, 3$.',
      steps: ['$2(x - 1) - 1(y - 2) + 3(z + 1) = 0$', '$2x - 2 - y + 2 + 3z + 3 = 0$', 'Check with the point: $2 - 2 - 3 + 3 = 0$'],
      ans: '$2x - y + 3z + 3 = 0$' },
    { tag: 'JEE', q: 'Find the equation of the plane through $A(1, 0, 1)$, $B(2, 1, 0)$ and $C(0, 1, 3)$.',
      steps: ['$\\overrightarrow{AB} = \\hat{i} + \\hat{j} - \\hat{k}$, $\\overrightarrow{AC} = -\\hat{i} + \\hat{j} + 2\\hat{k}$', '$\\vec{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 2 \\end{vmatrix} = 3\\hat{i} - \\hat{j} + 2\\hat{k}$', 'Through $A$: $3(x - 1) - (y - 0) + 2(z - 1) = 0$', 'Check $B$: $6 - 1 + 0 = 5$. Check $C$: $0 - 1 + 6 = 5$'],
      ans: '$3x - y + 2z = 5$' },
    { tag: 'JEE', q: 'Find the angle between the planes $2x - y + 2z = 5$ and $3x + 6y - 2z = 7$.',
      steps: ['Normals: $\\vec{n_1} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$, $\\vec{n_2} = 3\\hat{i} + 6\\hat{j} - 2\\hat{k}$', '$\\vec{n_1} \\cdot \\vec{n_2} = 6 - 6 - 4 = -4$', '$|\\vec{n_1}| = 3$, $|\\vec{n_2}| = 7$', '$\\cos\\theta = \\dfrac{|-4|}{21}$'],
      ans: '$\\theta = \\cos^{-1}\\dfrac{4}{21}$' }],
    rules: [['Read the normal from the coefficients of $x$, $y$, $z$.', 'The constant term does not affect the normal. Planes with the same $a, b, c$ are parallel.'],
      ['Angle between planes uses cosine.', 'Angle between a line and a plane uses sine, because the normal is at $90^\\circ - \\phi$ to the line.'],
      ['A line lies parallel to a plane when $\\vec{b} \\cdot \\vec{n} = 0$.', 'It lies in the plane only if, in addition, one point of the line satisfies the plane.']],
    hooks: [['A plane is known by its normal.', 'Line: a point and a direction along it. Plane: a point and a direction across it.'],
      ['Three points, one cross product.', '$\\overrightarrow{AB} \\times \\overrightarrow{AC}$ is normal to the plane $ABC$.']],
    mist: ['Using $a, b, c$ of a plane as a direction along the plane. They are perpendicular to it.', 'Using cosine for the angle between a line and a plane.', 'Writing this material in a CBSE board answer where a line method was expected.'],
    board: 'Not examined by CBSE in 2025-26. Skip this topic if you are preparing only for the board exam.',
    jee: 'Plane through three points or containing a line, plane through the intersection of two planes, and angles between planes or between a line and a plane.' });
  T.push({ id: 'pdist', icon: '📌', name: 'Distance, foot and image in a plane (JEE / enrichment, beyond CBSE 2025-26)',
    idea: '<b>This topic is not in the CBSE 2025-26 syllabus. It is here for JEE Main.</b> The distance of a point from a plane is measured along the normal. Put the point into the left side of $ax + by + cz + d = 0$ and divide by the length of the normal. Moving from the point along the normal by the right multiple reaches the foot of the perpendicular, and twice as far reaches the image.',
    f: [['D = \\dfrac{|ax_1 + by_1 + cz_1 + d|}{\\sqrt{a^2 + b^2 + c^2}}', 'Distance of $(x_1, y_1, z_1)$ from the plane $ax + by + cz + d = 0$.'],
      ['D = \\dfrac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}', 'Distance between parallel planes $ax + by + cz + d_1 = 0$ and $ax + by + cz + d_2 = 0$.'],
      ['t = -\\dfrac{ax_1 + by_1 + cz_1 + d}{a^2 + b^2 + c^2}', 'The multiplier used for the foot and the image.'],
      ['(x_1 + at,\\; y_1 + bt,\\; z_1 + ct)', 'Foot of the perpendicular from $(x_1, y_1, z_1)$ to the plane.'],
      ['(x_1 + 2at,\\; y_1 + 2bt,\\; z_1 + 2ct)', 'Image of $(x_1, y_1, z_1)$ in the plane.']],
    ex: [{ tag: 'JEE', q: 'Find the distance of the point $(3, -2, 1)$ from the plane $2x - y + 2z + 3 = 0$.',
      steps: ['$ax_1 + by_1 + cz_1 + d = 6 + 2 + 2 + 3 = 13$', '$\\sqrt{a^2 + b^2 + c^2} = \\sqrt{4 + 1 + 4} = 3$', '$D = \\dfrac{|13|}{3}$'],
      ans: '$\\dfrac{13}{3}$ units' },
    { tag: 'JEE', q: 'Find the foot of the perpendicular from $P(3, 1, 2)$ to the plane $x + 2y - 2z + 8 = 0$, and the image of $P$ in the plane.',
      steps: ['$ax_1 + by_1 + cz_1 + d = 3 + 2 - 4 + 8 = 9$ and $a^2 + b^2 + c^2 = 9$', '$t = -\\dfrac{9}{9} = -1$', 'Foot: $(3 - 1,\\; 1 - 2,\\; 2 + 2) = (2, -1, 4)$', 'Check: $2 - 2 - 8 + 8 = 0$, so the foot lies on the plane.', 'Image: $(3 - 2,\\; 1 - 4,\\; 2 + 4)$'],
      ans: 'Foot $(2, -1, 4)$, image $(1, -3, 6)$.' },
    { tag: 'JEE', q: 'Find the distance between the parallel planes $x + 2y - 2z = 4$ and $2x + 4y - 4z + 10 = 0$.',
      steps: ['Divide the second by 2: $x + 2y - 2z + 5 = 0$', 'The first is $x + 2y - 2z - 4 = 0$', '$D = \\dfrac{|5 - (-4)|}{\\sqrt{1 + 4 + 4}} = \\dfrac{9}{3}$'],
      ans: '$3$ units' }],
    rules: [['Bring every term to one side before substituting the point.', 'For $x + 2y - 2z = 4$ the constant is $d = -4$, not $4$.'],
      ['Make the coefficients equal before using the parallel-planes formula.', '$2x + 4y - 4z + 10 = 0$ must be halved to match $x + 2y - 2z - 4 = 0$.'],
      ['Image is foot with $t$ doubled.', 'The foot is the midpoint of the point and its image, as with a line.']],
    hooks: [['Substitute and divide.', 'Point into the plane, divided by the length of the normal.'],
      ['One $t$ for the foot, two for the image.', 'Walk along the normal: $t$ steps to the plane, $2t$ steps to the mirror point.']],
    mist: ['Forgetting the modulus, so the distance is negative.', 'Dividing by $a^2 + b^2 + c^2$ in the distance formula. The square root is needed there, and the square only in $t$.', 'Using unequal coefficients in the parallel-planes formula.'],
    board: 'Not examined by CBSE in 2025-26. Skip this topic if you are preparing only for the board exam.',
    jee: 'Image of a point in a plane, foot of the perpendicular, and the distance of a point from a plane measured along a given line.' });
  /*T-END*/

  /* ---------- labs ---------- */
  var SIM = {};
  /* small vector and TeX helpers */
  function tn(n) { var v = +(+n).toFixed(3); if (v === 0) v = 0; return String(v); }
  function isInt(n) { return Math.abs(n - Math.round(n)) < 1e-9; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dotv(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dotv(a, a)); }
  function tup(v) { return '(' + v.map(tn).join(',\\, ') + ')'; }
  function par(n) { return n < 0 ? '(' + tn(n) + ')' : tn(n); }
  /* TeX for the square root of n: a whole number when n is a perfect square */
  function sq(n) { var r = Math.sqrt(n); return isInt(r) ? tn(r) : '\\sqrt{' + tn(n) + '}'; }
  /* TeX for a vector in i, j, k form */
  function ijk(v) {
    var u = ['\\hat{i}', '\\hat{j}', '\\hat{k}'], s = '';
    v.forEach(function (c, i) { c = +tn(c); if (!c) return; var m = Math.abs(c) === 1 ? '' : tn(Math.abs(c)); s += (s ? (c < 0 ? ' - ' : ' + ') : (c < 0 ? '-' : '')) + m + u[i]; });
    return s || '\\vec{0}';
  }
  function row(label, t) { return '<div style="margin:5px 0">' + (label ? H.rich(label) + ' ' : '') + (t ? H.tex(t) : '') + '</div>'; }

  /* a fixed oblique projection: x comes towards the viewer (down-left), y goes right, z goes up */
  function view(C, R) { var s = Math.min((C.w - 24) / (3.1 * R), (C.h - 44) / (2.8 * R)), cx = C.w / 2, cy = C.h / 2; return function (p) { return [cx + s * (p[1] - 0.55 * p[0]), cy - s * (p[2] - 0.4 * p[0])]; }; }
  function seg3(g, pr, A, B, col, wd, dash) { var a = pr(A), b = pr(B); H.line(g, a[0], a[1], b[0], b[1], col, wd, dash); }
  function axes3(C, pr, R) {
    var g = C.g, i, k, e, o, q, names = ['x', 'y', 'z'];
    g.fillStyle = 'rgba(14,58,138,.05)'; g.beginPath();
    [[R, R, 0], [R, -R, 0], [-R, -R, 0], [-R, R, 0]].forEach(function (p, j) { var s = pr(p); if (j) g.lineTo(s[0], s[1]); else g.moveTo(s[0], s[1]); }); g.closePath(); g.fill();
    for (k = 0; k < 3; k++) {
      e = [0, 0, 0]; e[k] = R; o = pr(mul(e, -1)); q = pr(e);
      H.arrow(g, o[0], o[1], q[0], q[1], '#9aa5bd', 1.2);
      H.labIn(g, names[k], q[0] + (k === 0 ? -12 : 6), q[1] + (k === 2 ? 4 : 14), INK, 'left', 'italic bold 13px serif', C.w);
      if (R <= 8) for (i = -R + 1; i < R; i++) { if (!i) continue; e = [0, 0, 0]; e[k] = i; o = pr(e); H.dot(g, o[0], o[1], '#9aa5bd', 1.4); }
    }
  }
  function pt3(C, pr, p, col, label, drop, below) {
    var g = C.g, s = pr(p), f;
    if (drop) { f = pr([p[0], p[1], 0]); H.line(g, s[0], s[1], f[0], f[1], '#9aa5bd', 1, [3, 3]); H.dot(g, f[0], f[1], '#9aa5bd', 2); }
    H.dot(g, s[0], s[1], col, 4.5);
    if (label) H.labIn(g, label, s[0] + 7, below ? Math.min(C.h - 22, s[1] + 17) : Math.max(13, s[1] - 7), col, 'left', 'bold 12px sans-serif', C.w);
  }
  /* the part of the line a + t b that lies in the cube |x|, |y|, |z| <= R, as [t0, t1] */
  function clip(a, b, R) {
    var t0 = -1e9, t1 = 1e9, i, u, v, w;
    for (i = 0; i < 3; i++) {
      if (Math.abs(b[i]) < 1e-12) { if (Math.abs(a[i]) > R) return null; continue; }
      u = (-R - a[i]) / b[i]; v = (R - a[i]) / b[i]; if (u > v) { w = u; u = v; v = w; }
      t0 = Math.max(t0, u); t1 = Math.min(t1, v);
    }
    return t0 < t1 ? [t0, t1] : null;
  }
  function line3(C, pr, a, b, R, col, wd) { var c = clip(a, b, R); if (c) seg3(C.g, pr, add(a, mul(b, c[0])), add(a, mul(b, c[1])), col, wd); }
  SIM.dr = {
    html: function () {
      return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;margin:4px 0"><b>P</b>&nbsp; ' + H.num('d_x1', '$x_1$', -5, 5, 1) + H.num('d_y1', '$y_1$', -5, 5, 1) + H.num('d_z1', '$z_1$', -5, 5, 1) + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;margin:4px 0"><b>Q</b>&nbsp; ' + H.num('d_x2', '$x_2$', -5, 5, 1) + H.num('d_y2', '$y_2$', -5, 5, 1) + H.num('d_z2', '$z_2$', -5, 5, 1) + '</div>' +
        H.canvas('dr-cv', 340) + '<div class="oc-out" id="dr-out"></div>';
    },
    update: function () {
      var P = [S.d_x1, S.d_y1, S.d_z1], Q = [S.d_x2, S.d_y2, S.d_z2], d = sub(Q, P), N = dotv(d, d), L = Math.sqrt(N), out = H.$('#dr-out'), C = H.ctx2d('dr-cv'), R = Math.max(3, 1 + Math.ceil(Math.max.apply(null, P.concat(Q).map(Math.abs)))), pr, a, b, h = '';
      if (C) {
        pr = view(C, R); axes3(C, pr, R);
        if (N > 0) line3(C, pr, P, d, R, 'rgba(14,58,138,.45)', 1.2);
        if (N > 0) { a = pr(P); b = pr(Q); H.arrow(C.g, a[0], a[1], b[0], b[1], OR, 2.6); }
        pt3(C, pr, P, NAVY, 'P' + tup(P).replace(/\\, /g, ' ').replace(/-/g, '−'), true);
        pt3(C, pr, Q, GREEN, 'Q' + tup(Q).replace(/\\, /g, ' ').replace(/-/g, '−'), true);
      }
      if (!out) return;
      if (!(N > 0)) { out.innerHTML = row('<b>P and Q are the same point.</b> A line needs two different points, so the direction is not defined. Change one coordinate.'); return; }
      function dc(c) { return !c ? '0' : (isInt(L) && isInt(c) ? H.frac(Math.round(c), Math.round(L)) : '\\dfrac{' + tn(c) + '}{' + sq(N) + '}'); }
      function ang(c) { return (Math.acos(Math.max(-1, Math.min(1, c / L))) * 180 / Math.PI).toFixed(1) + '^\\circ'; }
      h += row('<b>Direction ratios</b> ($Q - P$):', tn(Q[0]) + ' - ' + par(P[0]) + ',\\;\\; ' + tn(Q[1]) + ' - ' + par(P[1]) + ',\\;\\; ' + tn(Q[2]) + ' - ' + par(P[2]));
      h += row('', 'a,\\, b,\\, c = ' + tn(d[0]) + ',\\; ' + tn(d[1]) + ',\\; ' + tn(d[2]));
      h += row('<b>Length:</b>', 'PQ = \\sqrt{' + par(d[0]) + '^2 + ' + par(d[1]) + '^2 + ' + par(d[2]) + '^2} = ' + sq(N) + (isInt(L) ? '' : ' \\approx ' + L.toFixed(3)));
      h += row('<b>Direction cosines</b> (divide by $PQ$):', 'l = ' + dc(d[0]) + ',\\;\\; m = ' + dc(d[1]) + ',\\;\\; n = ' + dc(d[2]));
      h += row('As decimals:', 'l \\approx ' + (d[0] / L).toFixed(3) + ',\\;\\; m \\approx ' + (d[1] / L).toFixed(3) + ',\\;\\; n \\approx ' + (d[2] / L).toFixed(3));
      h += row('<b>Angles with the axes</b> ($\\alpha = \\cos^{-1} l$ and so on):', '\\alpha \\approx ' + ang(d[0]) + ',\\;\\; \\beta \\approx ' + ang(d[1]) + ',\\;\\; \\gamma \\approx ' + ang(d[2]));
      h += row('<b>Check:</b>', 'l^2 + m^2 + n^2 = \\dfrac{' + tn(d[0] * d[0]) + ' + ' + tn(d[1] * d[1]) + ' + ' + tn(d[2] * d[2]) + '}{' + tn(N) + '} = 1');
      h += row('The line from $Q$ to $P$ has all three signs reversed. Both sets describe the same line.');
      out.innerHTML = h;
    }
  };
  SIM.line = {
    html: function () {
      return '<div class="oc-small" style="margin:4px 0"><b>Point</b> ' + H.rich('$\\vec{a}$') + ' on the line</div>' + H.slider('l_ax', '$x_1$', -3, 3, 1) + H.slider('l_ay', '$y_1$', -3, 3, 1) + H.slider('l_az', '$z_1$', -3, 3, 1) +
        '<div class="oc-small" style="margin:4px 0"><b>Direction</b> ' + H.rich('$\\vec{b}$') + '</div>' + H.slider('l_bx', '$a$', -3, 3, 1) + H.slider('l_by', '$b$', -3, 3, 1) + H.slider('l_bz', '$c$', -3, 3, 1) +
        H.slider('l_t', 'parameter $\\lambda$', -3, 3, 0.5) + H.canvas('line-cv', 340) + '<div class="oc-out" id="line-out"></div>';
    },
    update: function () {
      var a = [S.l_ax, S.l_ay, S.l_az], b = [S.l_bx, S.l_by, S.l_bz], t = S.l_t, P = add(a, mul(b, t)), out = H.$('#line-out'), C = H.ctx2d('line-cv'), ok = dotv(b, b) > 0, R, pr, s, e, h = '', nm = ['x', 'y', 'z'], fr = [], fx = [], gp = [];
      R = Math.max(4, Math.ceil(Math.max(Math.abs(P[0]), Math.abs(P[1]), Math.abs(P[2]), Math.abs(a[0]), Math.abs(a[1]), Math.abs(a[2]))) + 1);
      if (C) {
        pr = view(C, R); axes3(C, pr, R);
        if (ok) { line3(C, pr, a, b, R, NAVY, 2); s = pr(a); e = pr(add(a, b)); H.arrow(C.g, s[0], s[1], e[0], e[1], OR, 2.6); }
        pt3(C, pr, a, NAVY, 'a (λ = 0)', true, true);
        if (ok && t !== 0) pt3(C, pr, P, GREEN, 'λ = ' + H.fx(t, 1), true);
        H.labIn(C.g, 'orange arrow: the direction b', 8, C.h - 8, GREY, 'left', '11px sans-serif', C.w);
      }
      if (!out) return;
      if (!ok) { out.innerHTML = row('<b>The direction is the zero vector.</b> $0, 0, 0$ cannot be direction ratios, so there is no line. Move one of the direction sliders.'); return; }
      nm.forEach(function (v, i) {
        var top = a[i] === 0 ? v : v + (a[i] > 0 ? ' - ' : ' + ') + tn(Math.abs(a[i]));
        if (b[i] !== 0) fr.push('\\dfrac{' + top + '}{' + tn(b[i]) + '}'); else fx.push(v + ' = ' + tn(a[i]));
        gp.push(b[i] === 0 ? tn(a[i]) : (a[i] === 0 ? '' : tn(a[i]) + (b[i] < 0 ? ' - ' : ' + ')) + (a[i] === 0 && b[i] < 0 ? '-' : '') + (Math.abs(b[i]) === 1 ? '' : tn(Math.abs(b[i]))) + '\\lambda');
      });
      h += row('<b>Vector form:</b>', '\\vec{r} = (' + ijk(a) + ') + \\lambda(' + ijk(b) + ')');
      if (fr.length > 1) h += row('<b>Cartesian form:</b>', fr.join(' = ') + (fx.length ? ',\\;\\; ' + fx.join(',\\;\\; ') : ''));
      else h += row('<b>Cartesian form:</b>', fx.join(',\\;\\; ') + '\\;\\; \\text{(the third coordinate takes every real value)}');
      if (fx.length) h += row('A direction ratio of 0 means that coordinate does not change along the line, so it is written as a separate equation.');
      h += row('<b>General point</b> (each fraction $= \\lambda$):', '(' + gp.join(',\\; ') + ')');
      h += row('<b>Put</b> $\\lambda = ' + tn(t) + '$<b>:</b>', tup(a) + ' + ' + par(t) + tup(b) + ' = ' + tup(P));
      h += row(t === 0 ? 'At $\\lambda = 0$ you are at the given point $\\vec{a}$.' : (t > 0 ? 'Positive $\\lambda$ moves along $\\vec{b}$ from $\\vec{a}$.' : 'Negative $\\lambda$ moves against $\\vec{b}$ from $\\vec{a}$.') + ' Every point of the line comes from exactly one value of $\\lambda$.');
      out.innerHTML = h;
    }
  };
  SIM.angle = {
    html: function () {
      return '<div class="oc-ctl">' + H.btn('gen', 'General pair') + H.btn('perp', 'Perpendicular pair') + H.btn('par', 'Parallel pair') + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;margin:4px 0"><b>Line 1</b>&nbsp; ' + H.num('g_a1', '$a_1$', -6, 6, 1) + H.num('g_b1', '$b_1$', -6, 6, 1) + H.num('g_c1', '$c_1$', -6, 6, 1) + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;margin:4px 0"><b>Line 2</b>&nbsp; ' + H.num('g_a2', '$a_2$', -6, 6, 1) + H.num('g_b2', '$b_2$', -6, 6, 1) + H.num('g_c2', '$c_2$', -6, 6, 1) + '</div>' +
        H.canvas('angle-cv', 320) + '<div class="oc-out" id="angle-out"></div>';
    },
    act: function (name) {
      var v = name === 'perp' ? [1, 2, 2, 2, -2, 1] : name === 'par' ? [1, -2, 3, -2, 4, -6] : [1, 2, 2, 2, 3, 6];
      ['g_a1', 'g_b1', 'g_c1', 'g_a2', 'g_b2', 'g_c2'].forEach(function (k, i) { S[k] = v[i]; });
    },
    update: function () {
      var b1 = [S.g_a1, S.g_b1, S.g_c1], b2 = [S.g_a2, S.g_b2, S.g_c2], N1 = dotv(b1, b1), N2 = dotv(b2, b2), d = dotv(b1, b2), cr = cross(b1, b2), out = H.$('#angle-out'), C = H.ctx2d('angle-cv'), R = 3, pr, u1, u2, i, p, q, c, th, h = '';
      var ok = N1 > 0 && N2 > 0, isPar = ok && dotv(cr, cr) < 1e-9, isPerp = ok && Math.abs(d) < 1e-9;
      if (C) {
        pr = view(C, R); axes3(C, pr, R);
        if (N1 > 0) { u1 = mul(b1, 2.7 / Math.sqrt(N1)); seg3(C.g, pr, mul(u1, -1), u1, NAVY, 2.4); p = pr(u1); H.labIn(C.g, 'line 1', p[0] + 6, p[1] - 4, NAVY, 'left', 'bold 12px sans-serif', C.w); }
        if (N2 > 0) { u2 = mul(b2, (d < 0 ? -2.7 : 2.7) / Math.sqrt(N2)); seg3(C.g, pr, mul(u2, -1), u2, OR, 2.4); p = pr(u2); H.labIn(C.g, 'line 2', p[0] + 6, p[1] + 14, OR, 'left', 'bold 12px sans-serif', C.w); }
        if (ok && !isPar) {
          C.g.strokeStyle = GREEN; C.g.lineWidth = 1.8; C.g.beginPath();
          for (i = 0; i <= 20; i++) { q = add(mul(u1, 1 - i / 20), mul(u2, i / 20)); q = mul(q, 1.1 / len(q)); p = pr(q); if (i) C.g.lineTo(p[0], p[1]); else C.g.moveTo(p[0], p[1]); if (i === 10) c = p; }
          C.g.stroke(); H.labIn(C.g, 'θ', c[0] + 5, c[1] - 5, GREEN, 'left', 'bold 14px serif', C.w);
        }
        H.labIn(C.g, 'both lines are drawn through the origin', 8, C.h - 8, GREY, 'left', '11px sans-serif', C.w);
      }
      if (!out) return;
      if (!ok) { out.innerHTML = row('<b>$0, 0, 0$ cannot be direction ratios.</b> Give each line at least one non-zero direction ratio.'); return; }
      c = Math.min(1, Math.abs(d) / Math.sqrt(N1 * N2)); th = Math.acos(c) * 180 / Math.PI;
      h += row('<b>Dot product:</b>', 'a_1a_2 + b_1b_2 + c_1c_2 = ' + par(b1[0]) + par2(b2[0]) + ' + ' + par(b1[1]) + par2(b2[1]) + ' + ' + par(b1[2]) + par2(b2[2]) + ' = ' + tn(d));
      h += row('<b>Lengths:</b>', '|\\vec{b_1}| = ' + sq(N1) + ',\\;\\; |\\vec{b_2}| = ' + sq(N2));
      h += row('<b>Angle:</b>', '\\cos\\theta = \\dfrac{|' + tn(d) + '|}{' + sq(N1) + ' \\times ' + sq(N2) + '} ' + (isInt(Math.sqrt(N1 * N2)) && isInt(d) ? '= ' + H.frac(Math.abs(Math.round(d)), Math.round(Math.sqrt(N1 * N2))) : '\\approx ' + c.toFixed(4)));
      h += row('', '\\theta ' + (isPerp ? '= 90^\\circ' : isPar ? '= 0^\\circ' : '\\approx ' + th.toFixed(1) + '^\\circ'));
      h += row('<b>Perpendicular test:</b> the dot product is $' + tn(d) + '$, so the lines are ' + (isPerp ? '<b>perpendicular</b>.' : 'not perpendicular.'));
      h += row('<b>Parallel test:</b>', '\\vec{b_1} \\times \\vec{b_2} = ' + ijk(cr));
      h += row(isPar ? 'The cross product is zero, so the direction ratios are proportional and the lines are <b>parallel</b>.' : 'The cross product is not zero, so the direction ratios are not proportional and the lines are not parallel.');
      out.innerHTML = h;
    }
  };
  function par2(n) { return '(' + tn(n) + ')'; }
  var SDP = { skew: [[1, 0, 2], [1, 2, -1], [3, 1, 0], [2, -1, 1]], skew2: [[2, -1, 1], [1, 2, 2], [5, 1, 0], [2, 1, -2]], meet: [[1, 2, 3], [1, 1, 2], [1, 5, 4], [2, -1, 3]], par: [[1, 2, -1], [2, -1, 2], [3, 0, 2], [2, -1, 2]] };
  function dots(u, v) { return par2(u[0]) + par2(v[0]) + ' + ' + par2(u[1]) + par2(v[1]) + ' + ' + par2(u[2]) + par2(v[2]); }
  function det3(u, v) { return H.matrix([['\\hat{i}', '\\hat{j}', '\\hat{k}'], u.map(tn), v.map(tn)], 'v'); }
  SIM.sd = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('sd_p', [['skew', 'Skew pair A'], ['skew2', 'Skew pair B'], ['meet', 'Intersecting pair'], ['par', 'Parallel pair']]) + '</div>' +
        H.slider('sd_t', 'lift line 2 by $t$ (added to its $z$)', -3, 3, 0.5) + H.canvas('sd-cv', 340) + '<div class="oc-out" id="sd-out"></div>';
    },
    update: function () {
      var p = SDP[S.sd_p] || SDP.skew, a1 = p[0], b1 = p[1], a2 = add(p[2], [0, 0, S.sd_t]), b2 = p[3], w = sub(a2, a1), cr = cross(b1, b2), N = dotv(cr, cr), isPar = N < 1e-9;
      var out = H.$('#sd-out'), C = H.ctx2d('sd-cv'), R = 6, pr, c1, c2, A, B, Cc, D, E, lam, mu, P1, P2, num, d, v, M, s, h = '';
      if (isPar) { lam = dotv(w, b1) / dotv(b1, b1); P1 = add(a1, mul(b1, lam)); P2 = a2; v = cross(b1, w); M = dotv(v, v); d = Math.sqrt(M / dotv(b1, b1)); }
      else { A = dotv(b1, b1); B = dotv(b1, b2); Cc = dotv(b2, b2); D = -dotv(b1, w); E = -dotv(b2, w); lam = (B * E - Cc * D) / (A * Cc - B * B); mu = (A * E - B * D) / (A * Cc - B * B); P1 = add(a1, mul(b1, lam)); P2 = add(a2, mul(b2, mu)); num = dotv(cr, w); d = Math.abs(num) / Math.sqrt(N); }
      if (C) {
        R = Math.max(4, Math.ceil(Math.max.apply(null, a1.concat(a2, P1, P2).map(Math.abs))) + 1);
        pr = view(C, R); axes3(C, pr, R);
        line3(C, pr, a1, b1, R, NAVY, 2.2); line3(C, pr, a2, b2, R, OR, 2.2);
        c1 = clip(a1, b1, R); c2 = clip(a2, b2, R);
        if (d > 1e-9) seg3(C.g, pr, P1, P2, GREEN, 2.6);
        pt3(C, pr, P1, d > 1e-9 ? GREEN : RED, '', false); if (d > 1e-9) pt3(C, pr, P2, GREEN, '', false);
        if (c1) { s = pr(add(a1, mul(b1, c1[1]))); H.labIn(C.g, 'line 1', s[0] + 6, Math.max(13, s[1] - 6), NAVY, 'left', 'bold 12px sans-serif', C.w); }
        if (c2) { s = pr(add(a2, mul(b2, c2[0]))); H.labIn(C.g, 'line 2', s[0] + 6, Math.min(C.h - 24, s[1] + 16), OR, 'left', 'bold 12px sans-serif', C.w); }
        H.labIn(C.g, d > 1e-9 ? 'green: the common perpendicular, d = ' + H.fx(d, 3) : 'red dot: the point where the lines meet', 8, C.h - 8, GREY, 'left', '11px sans-serif', C.w);
      }
      if (!out) return;
      h += row('<b>Line 1:</b>', '\\vec{r} = (' + ijk(a1) + ') + \\lambda(' + ijk(b1) + ')');
      h += row('<b>Line 2:</b>', '\\vec{r} = (' + ijk(a2) + ') + \\mu(' + ijk(b2) + ')');
      h += row('<b>Step 1.</b>', '\\vec{a_2} - \\vec{a_1} = ' + ijk(w));
      if (isPar) {
        h += row('<b>Step 2.</b> The directions are the same, so $\\vec{b_1} \\times \\vec{b_2} = \\vec{0}$ and the lines are <b>parallel</b>. Use the parallel-lines formula.');
        h += row('<b>Step 3.</b>', '\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = ' + det3(b1, w) + ' = ' + ijk(v));
        h += row('<b>Step 4.</b>', '|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})| = ' + sq(M) + ',\\;\\; |\\vec{b}| = ' + sq(dotv(b1, b1)));
        h += row('<b>Step 5.</b>', 'd = \\dfrac{' + sq(M) + '}{' + sq(dotv(b1, b1)) + '} ' + (isInt(d) ? '= ' + tn(d) : '\\approx ' + d.toFixed(3)));
        h += row(d < 1e-9 ? 'The distance is 0, so the two equations describe <b>the same line</b>.' : 'The lines are parallel and ' + H.fx(d, 3) + ' units apart. They never meet.');
      } else {
        h += row('<b>Step 2.</b>', '\\vec{b_1} \\times \\vec{b_2} = ' + det3(b1, b2) + ' = ' + ijk(cr));
        h += row('<b>Step 3.</b>', '|\\vec{b_1} \\times \\vec{b_2}| = \\sqrt{' + tn(cr[0] * cr[0]) + ' + ' + tn(cr[1] * cr[1]) + ' + ' + tn(cr[2] * cr[2]) + '} = ' + sq(N));
        h += row('<b>Step 4.</b>', '(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = ' + dots(cr, w) + ' = ' + tn(num));
        h += row('<b>Step 5.</b>', 'd = \\dfrac{|' + tn(num) + '|}{' + sq(N) + '} ' + (isInt(Math.sqrt(N)) && isInt(num) ? '= ' + H.frac(Math.abs(Math.round(num)), Math.round(Math.sqrt(N))) : (Math.abs(num) < 1e-9 ? '= 0' : '')) + (isInt(d) ? '' : ' \\approx ' + d.toFixed(3)));
        h += row(d < 1e-9 ? 'The distance is 0 and the lines are not parallel, so they <b>intersect</b>. With $\\lambda = ' + tn(lam) + '$ and $\\mu = ' + tn(mu) + '$ both lines give the point $' + tup(P1) + '$.' : 'The lines are not parallel and do not meet, so they are <b>skew</b>. The shortest distance is ' + H.fx(d, 3) + ' units.');
      }
      out.innerHTML = h;
    }
  };
  var FL = { a: [[1, -1, 2], [2, 1, -1]], b: [[0, 1, -1], [1, 2, 2]], c: [[2, 0, 1], [0, 0, 1]] };
  function plain(v) { return '(' + v.map(function (c) { return H.fx(c, 2); }).join(', ') + ')'; }
  SIM.foot = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('f_line', [['a', 'Line A'], ['b', 'Line B'], ['c', 'Line C, parallel to the z-axis']]) + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;margin:4px 0"><b>P</b>&nbsp; ' + H.num('f_px', '$x$', -5, 5, 1) + H.num('f_py', '$y$', -5, 5, 1) + H.num('f_pz', '$z$', -5, 5, 1) + '</div>' +
        H.canvas('foot-cv', 360) + '<div class="oc-out" id="foot-out"></div>';
    },
    update: function () {
      var L = FL[S.f_line] || FL.a, a = L[0], b = L[1], P = [Math.round(S.f_px), Math.round(S.f_py), Math.round(S.f_pz)], w = sub(a, P), dd = dotv(b, b), n0 = dotv(w, b), lam = -n0 / dd;
      var Q = add(a, mul(b, lam)), I = sub(mul(Q, 2), P), K = dotv(w, w) * dd - n0 * n0, dist = Math.sqrt(Math.max(0, K / dd)), out = H.$('#foot-out'), C = H.ctx2d('foot-cv'), R = 6, pr, gp = [], pq = [], h = '', m = 0;
      [P, Q, I].forEach(function (v) { v.forEach(function (c) { m = Math.max(m, Math.abs(c)); }); }); R = Math.max(4, Math.ceil(m) + 1);
      if (C) {
        pr = view(C, R); axes3(C, pr, R); line3(C, pr, a, b, R, NAVY, 2.2);
        if (dist > 1e-9) { seg3(C.g, pr, P, Q, RED, 2.2); seg3(C.g, pr, Q, I, VIO, 2, [5, 4]); }
        pt3(C, pr, P, RED, 'P', true);
        if (dist > 1e-9) { pt3(C, pr, I, VIO, 'P′', true); pt3(C, pr, Q, GREEN, 'Q', false, true); }
        H.labIn(C.g, dist > 1e-9 ? 'P' + plain(P) + '  Q' + plain(Q) + '  P′' + plain(I) : 'P is on the line', 8, C.h - 8, GREY, 'left', '11px sans-serif', C.w);
      }
      if (!out) return;
      function lin(c0, c1) { return !c1 ? tn(c0) : (c0 ? tn(c0) + (c1 < 0 ? ' - ' : ' + ') : (c1 < 0 ? '-' : '')) + (Math.abs(c1) === 1 ? '' : tn(Math.abs(c1))) + '\\lambda'; }
      function fq(v, k) { return '\\left(' + [0, 1, 2].map(function (i) { return H.frac(k * (a[i] * dd - b[i] * n0) - (k - 1) * P[i] * dd, dd); }).join(',\\; ') + '\\right)'; }
      [0, 1, 2].forEach(function (i) { gp.push(lin(a[i], b[i])); pq.push(lin(w[i], b[i])); });
      h += row('<b>Line:</b>', '\\vec{r} = (' + ijk(a) + ') + \\lambda(' + ijk(b) + ')');
      h += row('<b>Step 1.</b> General point of the line:', 'Q(' + gp.join(',\\; ') + ')');
      h += row('<b>Step 2.</b> Direction ratios of $PQ$ ($Q - P$):', pq.join(',\\;\\; '));
      h += row('<b>Step 3.</b> $PQ \\perp$ line, so $\\overrightarrow{PQ} \\cdot \\vec{b} = 0$:', lin(n0, dd) + ' = 0 \\;\\Rightarrow\\; \\lambda = ' + H.frac(-n0, dd));
      if (dist < 1e-9) { h += row('The foot is $' + tup(Q) + '$, which is $P$ itself. <b>$P$ lies on the line</b>, so the distance is 0 and the image of $P$ is $P$.'); out.innerHTML = h; return; }
      h += row('<b>Step 4.</b> Foot of the perpendicular:', 'Q = ' + fq(Q, 1));
      h += row('<b>Step 5.</b> Perpendicular distance:', 'PQ = ' + (isInt(dist) ? tn(dist) : (K % dd === 0 ? '\\sqrt{' + tn(K / dd) + '}' : '\\sqrt{' + H.frac(K, dd) + '}') + ' \\approx ' + dist.toFixed(3)));
      h += row('<b>Step 6.</b> Image, from $P^{\\prime} = 2Q - P$:', 'P^{\\prime} = ' + fq(I, 2));
      h += row('Check: $Q$ is the midpoint of $P$ and $P^{\\prime}$, and $PQ$ is perpendicular to the line.');
      out.innerHTML = h;
    }
  };
  /*LABS-END*/

  var SHEET = [
    { title: 'Two lines in space: which case, which formula', head: ['Case', 'How to recognise it', 'Distance'],
      rows: [['Parallel', '$\\vec{b_2} = k\\vec{b_1}$, that is $\\vec{b_1} \\times \\vec{b_2} = \\vec{0}$', '$\\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}$'],
        ['Intersecting', 'Not parallel and $(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = 0$', '$0$. Find the point by equating general points.'],
        ['Skew', 'Not parallel and $(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) \\ne 0$', '$\\dfrac{|(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b_1} \\times \\vec{b_2}|}$'],
        ['Same line', 'Parallel and $\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\vec{0}$', '$0$']] },
    { title: 'Vector form and Cartesian form side by side', head: ['Result', 'Vector form', 'Cartesian form'],
      rows: [['Line through a point', '$\\vec{r} = \\vec{a} + \\lambda\\vec{b}$', '$\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}$'],
        ['Line through two points', '$\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})$', '$\\dfrac{x - x_1}{x_2 - x_1} = \\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{z - z_1}{z_2 - z_1}$'],
        ['Angle between lines', '$\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}||\\vec{b_2}|}$', '$\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|$'],
        ['Perpendicular lines', '$\\vec{b_1} \\cdot \\vec{b_2} = 0$', '$a_1a_2 + b_1b_2 + c_1c_2 = 0$'],
        ['Parallel lines', '$\\vec{b_1} = k\\vec{b_2}$', '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$']] },
    { title: 'Direction cosines of common lines', head: ['Line', 'Direction cosines'],
      rows: [['$x$-axis', '$1, 0, 0$'], ['$y$-axis', '$0, 1, 0$'], ['$z$-axis', '$0, 0, 1$'], ['Equally inclined to the three axes', '$\\pm\\dfrac{1}{\\sqrt{3}},\\; \\pm\\dfrac{1}{\\sqrt{3}},\\; \\pm\\dfrac{1}{\\sqrt{3}}$'], ['Direction ratios $a, b, c$', '$\\pm\\dfrac{(a, b, c)}{\\sqrt{a^2 + b^2 + c^2}}$']],
      note: 'The plane formulas in the last two topics are JEE enrichment and are not part of the CBSE 2025-26 syllabus.' }];
  var EXAM = { lead: 'The chapter is short and formula-driven, so the marks depend on clean, complete working more than on ideas.',
    memory: ['$l^2 + m^2 + n^2 = 1$ and how to turn direction ratios into direction cosines.',
      'Both forms of a line, through a point and through two points, and how to read the point and the direction from each.',
      'The angle formula $\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}||\\vec{b_2}|}$ with the perpendicular and parallel tests.',
      'The shortest distance between skew lines in vector form and in Cartesian (determinant) form.',
      'The distance between parallel lines $\\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}$.',
      'The general point method for the foot of a perpendicular, the image $P^{\\prime} = 2Q - P$ and the intersection of two lines.'],
    board: ['Bring every line to standard form first: coefficient 1 for $x$, $y$, $z$ in the numerators. Write the corrected line as a step.',
      'In shortest distance, show five separate lines: $\\vec{a_2} - \\vec{a_1}$, the determinant for $\\vec{b_1} \\times \\vec{b_2}$, its modulus, the dot product, and $d$. Each carries marks.',
      'Say which case you are in (parallel, intersecting or skew) before quoting a formula.',
      'When showing that two lines intersect, solve two equations and verify the third in a written line.',
      'End a distance answer with the word “units”, and keep answers such as $\\dfrac{9}{\\sqrt{35}}$ exact unless decimals are asked.'],
    jee: ['Use the general point $(x_1 + a\\lambda, y_1 + b\\lambda, z_1 + c\\lambda)$ for almost everything: it is faster than remembering special formulas.',
      'Lines intersect exactly when the determinant in the shortest distance numerator is zero. Use this to find an unknown constant.',
      'For the image of a point, find the foot first and double. Check by the midpoint.',
      'Learn the plane results from the two enrichment topics: normal from coefficients, point-to-plane distance, foot and image with the multiplier $t$.',
      'Check options by substitution: a claimed point of intersection must satisfy both lines.'],
    plan: [['Days 1 and 2', 'Direction cosines, direction ratios and both forms of a line. Do the first two labs and convert ten lines between the forms.'],
      ['Days 3 and 4', 'Angle between lines, then shortest distance for skew and parallel lines. Write five full shortest distance answers with all steps.'],
      ['Day 5', 'Foot of perpendicular, image in a line and intersection of lines by the general point method. Use the last lab to check your answers.'],
      ['Day 6 (JEE)', 'The two plane topics, then a timed set of mixed line and plane questions from past JEE Main papers.']] };
  /*TAIL-END*/

  M12start({ id: 'ch11', n: 11, title: 'Three Dimensional Geometry',
    start: {
      lead: 'Three Dimensional Geometry and Vector Algebra together form the 14-mark unit of the CBSE paper, and this chapter usually gives one long answer on lines. The whole chapter hangs on one idea: a line in space is fixed by a point on it and a direction, written $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$.',
      steps: [['Revise vectors first.', 'You need the dot product, the cross product and $|\\vec{a}|$ without thinking. Every formula here is one of these three.'],
        ['Learn direction cosines and direction ratios.', 'Know how to go from ratios to cosines and why $l^2 + m^2 + n^2 = 1$.'],
        ['Write a line in both forms.', 'Practise moving between $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$ and the Cartesian form until you can read the point and the direction at sight.'],
        ['Do the angle between two lines.', 'It is a dot product of the two directions. Learn the perpendicular and parallel tests with it.'],
        ['Master the shortest distance.', 'First decide whether the lines are parallel, intersecting or skew. Then use the matching formula and show every step.'],
        ['Practise the general point method.', 'Writing a point of the line in terms of $\\lambda$ solves foot of perpendicular, image and intersection questions.'],
        ['JEE students add planes.', 'The last two topics cover the plane, which is outside the CBSE 2025-26 syllabus but is asked in JEE Main.']],
      note: 'CBSE 2025-26 names: direction cosines and direction ratios of a line joining two points, Cartesian and vector equation of a line, skew lines, shortest distance between two lines, angle between two lines. The rationalised NCERT book removed the whole section on planes: equation of a plane, angle between two planes, distance of a point from a plane, coplanarity of two lines and the angle between a line and a plane.',
      facts: [['l^2 + m^2 + n^2 = 1', 'direction cosines of any line'],
        ['l = \\pm\\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}', 'direction ratios to direction cosines'],
        ['\\vec{r} = \\vec{a} + \\lambda\\vec{b}', 'line through $\\vec{a}$ parallel to $\\vec{b}$'],
        ['\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}', 'the same line in Cartesian form'],
        ['\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}||\\vec{b_2}|}', 'angle between two lines'],
        ['d = \\dfrac{|(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b_1} \\times \\vec{b_2}|}', 'shortest distance between skew lines']],
      board: ['One long answer on lines', 'Expect an MCQ or assertion–reason on direction cosines or the form of a line, and a 5-mark question on shortest distance, foot of perpendicular, image of a point or intersection of two lines. Case-based questions also use lines in space.'],
      jee: 'JEE Main asks shortest distance, image and foot of perpendicular, and mixes lines with planes. The plane topics here are marked as beyond CBSE.' },
    T: T,
    SIMS: [{ id: 'dr', icon: '🧭', title: 'Direction ratios and cosines', desc: 'Choose two points and read the direction ratios, direction cosines and the angles with the axes.' },
      { id: 'line', icon: '📏', title: 'Equation of a line', desc: 'Set a point and a direction, then move $\\lambda$ to walk along the line in both forms.' },
      { id: 'angle', icon: '📐', title: 'Angle between two lines', desc: 'Enter two sets of direction ratios and test for perpendicular or parallel lines.' },
      { id: 'sd', icon: '↔️', title: 'Shortest distance', desc: 'Pick a pair of lines, lift one of them, and follow the formula step by step.' },
      { id: 'foot', icon: '🪞', title: 'Foot of perpendicular and image', desc: 'Move a point and see its foot of perpendicular on a line and its image in the line.' }],
    S: { d_x1: 1, d_y1: -2, d_z1: -2, d_x2: 3, d_y2: 1, d_z2: 4, l_ax: 1, l_ay: 2, l_az: 1, l_bx: 1, l_by: 2, l_bz: 2, l_t: 1,
      g_a1: 1, g_b1: 2, g_c1: 2, g_a2: 2, g_b2: 3, g_c2: 6, sd_p: 'skew', sd_t: 0, f_px: 3, f_py: 4, f_pz: -1, f_line: 'a' },
    SIM: SIM, sheet: SHEET, exam: EXAM });
})();
