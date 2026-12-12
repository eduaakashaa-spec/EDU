/* Maths Studio (Class 10), Chapter 7: Coordinate Geometry. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 7; CBSE 2026-27 Unit III, Coordinate Geometry (6 marks). */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; if (d === 1) return String(n); return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function p(v) { return v < 0 ? '(' + v + ')' : String(v); }
  function sq(n) { var k = 1, i; for (i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return n === 1 ? String(k) : (k > 1 ? k : '') + '\\sqrt{' + n + '}'; }
  function lin(a, b) { var t = a === 0 ? '' : a === 1 ? 'k' : a === -1 ? '-k' : a + 'k'; if (!t) return String(b); return b === 0 ? t : t + (b < 0 ? ' - ' + (-b) : ' + ' + b); }
  function less(v, s) { return v === 0 ? s : v < 0 ? s + ' + ' + (-v) : s + ' - ' + v; }
  var TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];
  var PAIRS = [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4], [4, 3], [1, 4], [2, 5], [5, 2]];
  function secPts(R) {
    var mn = R.pick(PAIRS), m = mn[0], n = mn[1], s = m + n, u = R.pick([-2, -1, 1, 2]), v = R.pick([-2, -1, 1, 2]);
    var x1 = R.int(-5, 5), y1 = R.int(-5, 5);
    return { m: m, n: n, s: s, x1: x1, y1: y1, x2: x1 + s * u, y2: y1 + s * v, px: x1 + m * u, py: y1 + m * v };
  }

  window.MA10 = {
    id: 'ch7', name: 'Chapter 7 · Coordinate Geometry',
    lead: 'Coordinate Geometry carries all 6 marks of Unit III, and it is one of the most scoring chapters in the paper because every question is a formula used carefully. The rationalised chapter has just two tools: the <b>distance formula</b>, which comes straight from Pythagoras, and the <b>section formula</b> for a point that divides a segment internally, with the <b>midpoint</b> as its special case. With them you test whether points are collinear, name the type of a triangle or quadrilateral, find a point equidistant from two others, and find the ratio in which an axis cuts a segment. Expect one or two one-mark questions and a two- or three-mark question, sometimes inside a case study.',
    path: [
      ['Plot and read points', 'Revise the axes, the origin and the signs of x and y in the four quadrants. Know that a point on the x-axis is $(x, 0)$ and on the y-axis is $(0, y)$.'],
      ['Distance formula', 'Learn $\\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$ and see why it is Pythagoras. Practise with negative coordinates until the brackets are automatic.'],
      ['Use distances', 'Check collinearity, classify triangles and quadrilaterals, and find a point equidistant from two given points. Always find all the distances you need first, then compare.'],
      ['Section formula and midpoint', 'Learn $\\left(\\frac{m x_{2} + n x_{1}}{m + n}, \\frac{m y_{2} + n y_{1}}{m + n}\\right)$, remembering that m goes with the second point. Then do trisection points and missing ends from a midpoint.'],
      ['Find the ratio', 'Use the ratio $k : 1$ for unknown ratios, and $y = 0$ (x-axis) or $x = 0$ (y-axis) when an axis cuts the segment. Then do the practice questions, labs and memory cards.']
    ],
    cold: [
      ['$AB = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$', 'Distance between $A(x_{1}, y_{1})$ and $B(x_{2}, y_{2})$. Squares make the order of subtraction irrelevant.'],
      ['$OP = \\sqrt{x^{2} + y^{2}}$', 'Distance of $P(x, y)$ from the origin $O(0, 0)$.'],
      ['Section formula (internal)', 'P divides AB in the ratio $m : n$: $P = \\left(\\frac{m x_{2} + n x_{1}}{m + n}, \\frac{m y_{2} + n y_{1}}{m + n}\\right)$.'],
      ['Midpoint', 'The midpoint of AB is $\\left(\\frac{x_{1} + x_{2}}{2}, \\frac{y_{1} + y_{2}}{2}\\right)$: the section formula with $m = n$.'],
      ['Collinear by distances', 'A, B, C lie on one line when the two smaller distances add up to the largest, such as $AB + BC = AC$.'],
      ['Axis cuts a segment', 'On the x-axis $y = 0$; on the y-axis $x = 0$. Take the ratio as $k : 1$ and solve for k.']
    ],
    topics: [
      {
        id: 'plane', icon: '📍', name: 'The Cartesian plane',
        idea: '<p>Two perpendicular number lines, the <b>x-axis</b> (horizontal) and the <b>y-axis</b> (vertical), meet at the <b>origin</b> $O(0, 0)$. A point is named by its <b>coordinates</b> $(x, y)$: x, the <b>abscissa</b>, is its signed distance from the y-axis, and y, the <b>ordinate</b>, is its signed distance from the x-axis.</p><p>The axes split the plane into four <b>quadrants</b>, numbered anticlockwise from the top right: I $(+, +)$, II $(-, +)$, III $(-, -)$, IV $(+, -)$. A point on an axis is in no quadrant: every point on the x-axis has the form $(x, 0)$ and every point on the y-axis has the form $(0, y)$.</p><p>The distance of $(x, y)$ from the x-axis is the size of y, and from the y-axis it is the size of x. So $(3, -4)$ is 4 units from the x-axis and 3 units from the y-axis.</p>',
        fig: '<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#eef0f6" stroke-width="1"><line x1="20" y1="40" x2="380" y2="40"/><line x1="20" y1="70" x2="380" y2="70"/><line x1="20" y1="100" x2="380" y2="100"/><line x1="20" y1="130" x2="380" y2="130"/><line x1="20" y1="190" x2="380" y2="190"/><line x1="20" y1="220" x2="380" y2="220"/><line x1="20" y1="250" x2="380" y2="250"/><line x1="20" y1="280" x2="380" y2="280"/><line x1="50" y1="20" x2="50" y2="300"/><line x1="80" y1="20" x2="80" y2="300"/><line x1="110" y1="20" x2="110" y2="300"/><line x1="140" y1="20" x2="140" y2="300"/><line x1="170" y1="20" x2="170" y2="300"/><line x1="230" y1="20" x2="230" y2="300"/><line x1="260" y1="20" x2="260" y2="300"/><line x1="290" y1="20" x2="290" y2="300"/><line x1="320" y1="20" x2="320" y2="300"/><line x1="350" y1="20" x2="350" y2="300"/></g><g stroke="#0E3A8A" stroke-width="1.8"><line x1="20" y1="160" x2="380" y2="160"/><line x1="200" y1="20" x2="200" y2="300"/></g><text x="370" y="152" fill="#0E3A8A" font-weight="700">x</text><text x="208" y="30" fill="#0E3A8A" font-weight="700">y</text><text x="186" y="176" fill="#0E3A8A" font-weight="700">O</text><g fill="#5b6785"><text x="300" y="36">I (+, +)</text><text x="36" y="36">II (−, +)</text><text x="36" y="296">III (−, −)</text><text x="300" y="296">IV (+, −)</text></g><g fill="#FF6B0A"><circle cx="290" cy="100" r="5"/><circle cx="140" cy="70" r="5"/><circle cx="80" cy="220" r="5"/><circle cx="260" cy="250" r="5"/><circle cx="320" cy="160" r="5"/></g><g fill="#0E3A8A" font-weight="700"><text x="298" y="96">(3, 2)</text><text x="94" y="62">(−2, 3)</text><text x="56" y="240">(−4, −2)</text><text x="268" y="270">(2, −3)</text><text x="312" y="180">(4, 0)</text></g></svg>',
        cap: 'The four quadrants and their signs. (4, 0) sits on the x-axis, so it is in no quadrant. Each grid square is 1 unit.',
        f: [['Origin', '$O(0, 0)$, where the axes cross'], ['$(x, y)$', 'x is the abscissa, y is the ordinate'], ['Quadrant signs', 'I $(+, +)$, II $(-, +)$, III $(-, -)$, IV $(+, -)$'], ['On the x-axis', '$(x, 0)$: the ordinate is zero'], ['On the y-axis', '$(0, y)$: the abscissa is zero'], ['Distance from the axes', '$(x, y)$ is the size of y from the x-axis and the size of x from the y-axis']],
        ex: [
          ['Where do $(-2, 5)$, $(3, -4)$, $(0, -6)$ and $(7, 0)$ lie? How far is $(3, -4)$ from each axis?', '<p>$(-2, 5)$: x negative, y positive, so <b>quadrant II</b>.</p><p>$(3, -4)$: x positive, y negative, so <b>quadrant IV</b>.</p><p>$(0, -6)$: abscissa 0, so it is <b>on the y-axis</b> (below the origin).</p><p>$(7, 0)$: ordinate 0, so it is <b>on the x-axis</b>.</p><p>$(3, -4)$ is <b>4 units</b> from the x-axis (the size of its y) and <b>3 units</b> from the y-axis (the size of its x).</p>']
        ],
        rules: [['x first, then y.', '$(2, 5)$ and $(5, 2)$ are different points. Read across, then up or down.'], ['A point on an axis is in no quadrant.', '$(0, -6)$ is on the y-axis, not in quadrant III or IV.']],
        hooks: [['“Along the corridor, then up the stairs”', 'Move along the x-axis first, then parallel to the y-axis.'], ['“Plus-plus, minus-plus, minus-minus, plus-minus”', 'The signs of (x, y) in quadrants I, II, III and IV, going anticlockwise from the top right.']],
        mist: ['Writing a point on the x-axis as $(0, x)$ instead of $(x, 0)$.', 'Saying the distance of $(3, -4)$ from the x-axis is 3: it is the size of y, which is 4.', 'Numbering the quadrants clockwise.'],
        board: 'Usually not asked alone, but every question in the chapter needs it: “a point on the x-axis” means take $(x, 0)$, and “the y-axis divides AB” means put $x = 0$. One-mark questions sometimes ask for the distance of a point from an axis.',
        ask: ['MCQ'],
        lab: 'secgrid'
      },
      {
        id: 'dist', icon: '📏', name: 'The distance formula',
        idea: '<p>Let $P(x_{1}, y_{1})$ and $Q(x_{2}, y_{2})$ be two points. Draw a line through P parallel to the x-axis and a line through Q parallel to the y-axis; they meet at $R(x_{2}, y_{1})$, and $\\angle PRQ = 90^{\\circ}$.</p><p>Then $PR = x_{2} - x_{1}$ (in size) and $QR = y_{2} - y_{1}$ (in size). By Pythagoras, $PQ^{2} = PR^{2} + QR^{2}$, so</p><p style="text-align:center">$PQ = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$</p><p>Because the differences are squared, it does not matter which point you call first. In particular, the distance of $P(x, y)$ from the origin is $\\sqrt{x^{2} + y^{2}}$.</p><p>To find an <b>unknown coordinate</b>, write the distance (or the equality of two distances) as an equation, <b>square both sides</b> to remove the root, and solve. A squared equation usually gives two answers; keep both unless the question rules one out.</p>',
        fig: '<svg viewBox="0 0 340 360" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><g stroke="#0E3A8A" stroke-width="1.6"><line x1="40" y1="345" x2="40" y2="20"/><line x1="25" y1="330" x2="325" y2="330"/></g><text x="314" y="348" fill="#0E3A8A" font-weight="700">x</text><text x="46" y="28" fill="#0E3A8A" font-weight="700">y</text><text x="26" y="346" fill="#0E3A8A">O</text><g stroke="#0E3A8A" stroke-width="1" stroke-dasharray="4 4"><line x1="68" y1="330" x2="68" y2="274"/><line x1="236" y1="330" x2="236" y2="274"/><line x1="40" y1="50" x2="236" y2="50"/><line x1="40" y1="274" x2="68" y2="274"/></g><line x1="68" y1="274" x2="236" y2="274" stroke="#0E3A8A" stroke-width="2"/><line x1="236" y1="274" x2="236" y2="50" stroke="#0E3A8A" stroke-width="2"/><line x1="68" y1="274" x2="236" y2="50" stroke="#FF6B0A" stroke-width="2.6"/><polyline points="224,274 224,262 236,262" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><g fill="#0E3A8A"><circle cx="68" cy="274" r="5"/><circle cx="236" cy="274" r="5"/></g><circle cx="236" cy="50" r="5" fill="#FF6B0A"/><g font-weight="700" fill="#0E3A8A"><text x="50" y="296">P(1, 2)</text><text x="244" y="54">Q(7, 10)</text><text x="244" y="290">R(7, 2)</text></g><g fill="#5b6785"><text x="130" y="294">PR = 7 − 1 = 6</text><text x="244" y="170">QR = 10 − 2 = 8</text></g><text x="74" y="150" fill="#FF6B0A" font-weight="700">PQ = √(36 + 64) = 10</text><text x="62" y="348" fill="#5b6785" font-size="11">1</text><text x="230" y="348" fill="#5b6785" font-size="11">7</text><text x="26" y="278" fill="#5b6785" font-size="11">2</text><text x="20" y="54" fill="#5b6785" font-size="11">10</text></svg>',
        cap: 'P(1, 2) and Q(7, 10). The legs of the right triangle PRQ are 6 and 8, so PQ = 10. The distance formula is exactly this Pythagoras step.',
        f: [['$PQ = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$', 'distance between two points'], ['$OP = \\sqrt{x^{2} + y^{2}}$', 'distance from the origin'], ['Same y-coordinate', 'distance is the size of $x_{2} - x_{1}$ (a horizontal segment)'], ['Same x-coordinate', 'distance is the size of $y_{2} - y_{1}$ (a vertical segment)'], ['Equidistant point', 'set $PA^{2} = PB^{2}$ and simplify: the squares of x and y cancel']],
        ex: [
          ['Find the distance between $(-5, 7)$ and $(-1, 3)$.', '<p>$d = \\sqrt{(-1 - (-5))^{2} + (3 - 7)^{2}} = \\sqrt{4^{2} + (-4)^{2}} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}$ units.</p>'],
          ['Find the values of y for which the distance between $P(2, -3)$ and $Q(10, y)$ is 10 units.', '<p>$PQ^{2} = (10 - 2)^{2} + (y + 3)^{2} = 100$.</p><p>$64 + (y + 3)^{2} = 100$, so $(y + 3)^{2} = 36$ and $y + 3 = \\pm 6$.</p><p>So $y = 3$ or $y = -9$. <b>Check:</b> $\\sqrt{64 + 36} = 10$ in both cases ✓</p>'],
          ['Find a point on the y-axis that is equidistant from $A(6, 5)$ and $B(-4, 3)$.', '<p>A point on the y-axis is $P(0, y)$. Set $PA^{2} = PB^{2}$:</p><p>$(6 - 0)^{2} + (5 - y)^{2} = (-4 - 0)^{2} + (3 - y)^{2}$</p><p>$36 + 25 - 10y + y^{2} = 16 + 9 - 6y + y^{2}$, so $61 - 10y = 25 - 6y$, giving $4y = 36$ and $y = 9$.</p><p>The point is <b>$(0, 9)$</b>. <b>Check:</b> $PA^{2} = 36 + 16 = 52$ and $PB^{2} = 16 + 36 = 52$ ✓</p>']
        ],
        rules: [['Square both sides before solving.', 'Work with $PA^{2} = PB^{2}$; it avoids square roots completely.'], ['Two answers are normal.', '$(y + 3)^{2} = 36$ gives $y = 3$ and $y = -9$. Drop one only if the question says, for example, that the point is in quadrant I.']],
        hooks: [['“Difference, square, add, root”', 'The four moves of the distance formula, in order.'], ['“Distance is Pythagoras on a grid”', 'Horizontal leg, vertical leg, hypotenuse.']],
        mist: ['Subtracting a negative wrongly: $-1 - (-5) = 4$, not $-6$.', 'Writing $\\sqrt{a^{2} + b^{2}} = a + b$.', 'Adding coordinates instead of subtracting them.', 'Giving only one value of y when the squared equation has two.'],
        board: 'One-mark questions ask for a distance, the distance from the origin, or a coordinate when the distance is given. Two- and three-mark questions ask for a point on an axis equidistant from two points, or for the relation between x and y when $(x, y)$ is equidistant from two points.',
        ask: ['MCQ', '2 marks', '3 marks', 'Case-based'],
        lab: 'drill'
      },
      {
        id: 'shapes', icon: '🔷', name: 'Using distances: collinear points and shapes',
        idea: '<p><b>Collinear points.</b> Find AB, BC and AC. If the two smaller distances add up to the largest one (for example $AB + BC = AC$), the three points lie on one line and do not form a triangle.</p><p><b>Type of triangle.</b> Find all three sides. Two equal: <b>isosceles</b>. All three equal: <b>equilateral</b>. If the squares satisfy Pythagoras ($a^{2} + b^{2} = c^{2}$ for the longest side c): <b>right-angled</b>. All different: <b>scalene</b>.</p><p><b>Type of quadrilateral ABCD</b> (vertices taken in order). Find the four sides and the two diagonals:</p><ul><li>4 equal sides and equal diagonals: <b>square</b>.</li><li>4 equal sides, unequal diagonals: <b>rhombus</b>.</li><li>Opposite sides equal and equal diagonals: <b>rectangle</b>.</li><li>Opposite sides equal, unequal diagonals: <b>parallelogram</b>.</li></ul><p>The area of a rhombus is half the product of its diagonals, $\\frac{1}{2} d_{1} d_{2}$.</p>',
        fig: '<svg viewBox="0 0 300 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#0E3A8A" stroke-width="1.4"><line x1="20" y1="230" x2="290" y2="230"/><line x1="150" y1="20" x2="150" y2="280"/></g><text x="280" y="246" fill="#0E3A8A" font-weight="700">x</text><text x="156" y="30" fill="#0E3A8A" font-weight="700">y</text><polygon points="176,48 254,178 124,256 46,126" fill="rgba(255,107,10,.10)" stroke="#FF6B0A" stroke-width="2.4"/><g stroke="#0E3A8A" stroke-width="1.4" stroke-dasharray="5 4"><line x1="176" y1="48" x2="124" y2="256"/><line x1="254" y1="178" x2="46" y2="126"/></g><g fill="#0E3A8A"><circle cx="176" cy="48" r="4.5"/><circle cx="254" cy="178" r="4.5"/><circle cx="124" cy="256" r="4.5"/><circle cx="46" cy="126" r="4.5"/></g><g font-weight="700" fill="#0E3A8A"><text x="184" y="44">A(1, 7)</text><text x="240" y="200">B(4, 2)</text><text x="70" y="274">C(−1, −1)</text><text x="4" y="114">D(−4, 4)</text></g><g fill="#FF6B0A" font-weight="700"><text x="222" y="106">√34</text><text x="196" y="236">√34</text><text x="58" y="206">√34</text><text x="82" y="78">√34</text></g><text x="160" y="118" fill="#5b6785">AC = BD = √68</text></svg>',
        cap: 'A(1, 7), B(4, 2), C(−1, −1), D(−4, 4): all four sides are √34 and both diagonals are √68, so ABCD is a square.',
        f: [['Collinear', 'the two smaller distances add up to the largest'], ['Right-angled triangle', 'square of the longest side = sum of the squares of the other two'], ['Square', '4 equal sides and 2 equal diagonals'], ['Rhombus', '4 equal sides, diagonals not equal'], ['Rectangle', 'opposite sides equal and diagonals equal'], ['Area of a rhombus', '$\\frac{1}{2} \\times d_{1} \\times d_{2}$']],
        ex: [
          ['Show that $A(-1, -1)$, $B(2, 3)$ and $C(8, 11)$ are collinear.', '<p>$AB = \\sqrt{3^{2} + 4^{2}} = 5$, $BC = \\sqrt{6^{2} + 8^{2}} = 10$, $AC = \\sqrt{9^{2} + 12^{2}} = \\sqrt{225} = 15$.</p><p>$AB + BC = 5 + 10 = 15 = AC$, so <b>A, B and C are collinear</b> (B lies between A and C).</p>'],
          ['Show that $A(1, 7)$, $B(4, 2)$, $C(-1, -1)$ and $D(-4, 4)$ are the vertices of a square.', '<p><b>Sides:</b> $AB = \\sqrt{3^{2} + 5^{2}} = \\sqrt{34}$, $BC = \\sqrt{5^{2} + 3^{2}} = \\sqrt{34}$, $CD = \\sqrt{3^{2} + 5^{2}} = \\sqrt{34}$, $DA = \\sqrt{5^{2} + 3^{2}} = \\sqrt{34}$.</p><p><b>Diagonals:</b> $AC = \\sqrt{2^{2} + 8^{2}} = \\sqrt{68}$ and $BD = \\sqrt{8^{2} + 2^{2}} = \\sqrt{68}$.</p><p>All four sides are equal and the diagonals are equal, so <b>ABCD is a square</b>.</p>'],
          ['Find the area of the rhombus with vertices $(3, 0)$, $(4, 5)$, $(-1, 4)$ and $(-2, -1)$, taken in order.', '<p>Diagonal 1 joins $(3, 0)$ and $(-1, 4)$: $d_{1} = \\sqrt{16 + 16} = 4\\sqrt{2}$.</p><p>Diagonal 2 joins $(4, 5)$ and $(-2, -1)$: $d_{2} = \\sqrt{36 + 36} = 6\\sqrt{2}$.</p><p>Area $= \\frac{1}{2} \\times 4\\sqrt{2} \\times 6\\sqrt{2} = \\frac{1}{2} \\times 48 = 24$ square units.</p>']
        ],
        rules: [['For a square, equal sides are not enough.', 'A rhombus also has four equal sides. You must show the diagonals are equal too.'], ['Compare squares, not roots.', 'For a right angle, check $AB^{2} + BC^{2} = AC^{2}$ with whole numbers; there is no need to simplify the roots.']],
        hooks: [['“Sides then diagonals”', 'For any quadrilateral: four sides first, then the two diagonals, then decide.'], ['“Two small ones make the big one”', 'Collinear points: the two shorter distances add up to the longest.']],
        mist: ['Calling a rhombus a square after checking only the four sides.', 'Taking the vertices out of order, so a diagonal is treated as a side.', 'Testing Pythagoras with the longest side on the wrong side of the equation.'],
        board: 'A two- or three-mark question asks you to show that given points form a particular triangle or quadrilateral, or are collinear. Write every distance with its working; the final sentence (“so ABCD is a square”) carries a mark.',
        ask: ['2 marks', '3 marks', 'MCQ'],
        lab: 'tri'
      },
      {
        id: 'section', icon: '➗', name: 'The section formula and the midpoint',
        idea: '<p>A point $P(x, y)$ on the segment joining $A(x_{1}, y_{1})$ and $B(x_{2}, y_{2})$ <b>divides it internally in the ratio $m : n$</b> when $AP : PB = m : n$. Drawing perpendiculars to the x-axis and using similar triangles gives the <b>section formula</b>:</p><p style="text-align:center">$P = \\left(\\dfrac{m x_{2} + n x_{1}}{m + n}, \\dfrac{m y_{2} + n y_{1}}{m + n}\\right)$</p><p>Notice the cross-over: <b>m</b>, the part next to A, multiplies the coordinates of <b>B</b>. Think of it as a weighted average that leans towards the point with the larger weight.</p><p>When $m = n$ the point is the <b>midpoint</b>: $\\left(\\frac{x_{1} + x_{2}}{2}, \\frac{y_{1} + y_{2}}{2}\\right)$.</p><p>The <b>points of trisection</b> divide AB into three equal parts: one divides it in the ratio $1 : 2$, the other in $2 : 1$.</p>',
        fig: '<svg viewBox="0 0 320 350" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><g stroke="#0E3A8A" stroke-width="1.4"><line x1="20" y1="240" x2="300" y2="240"/><line x1="80" y1="20" x2="80" y2="340"/></g><text x="290" y="256" fill="#0E3A8A" font-weight="700">x</text><text x="86" y="30" fill="#0E3A8A" font-weight="700">y</text><text x="64" y="256" fill="#0E3A8A">O</text><line x1="54" y1="58" x2="106" y2="162" stroke="#FF6B0A" stroke-width="3"/><line x1="106" y1="162" x2="184" y2="318" stroke="#0E3A8A" stroke-width="3"/><g fill="#0E3A8A"><circle cx="54" cy="58" r="5"/><circle cx="184" cy="318" r="5"/></g><circle cx="106" cy="162" r="6" fill="#FF6B0A"/><g font-weight="700" fill="#0E3A8A"><text x="10" y="50">A(−1, 7)</text><text x="194" y="322">B(4, −3)</text></g><text x="116" y="160" fill="#FF6B0A" font-weight="700">P(1, 3)</text><text x="92" y="104" fill="#FF6B0A">m = 2</text><text x="156" y="246" fill="#0E3A8A">n = 3</text><text x="150" y="60" fill="#5b6785" font-size="13">AP : PB = 2 : 3</text><text x="150" y="80" fill="#5b6785" font-size="13">x = (2·4 + 3·(−1)) ÷ 5 = 1</text><text x="150" y="100" fill="#5b6785" font-size="13">y = (2·(−3) + 3·7) ÷ 5 = 3</text></svg>',
        cap: 'P(1, 3) divides A(−1, 7) and B(4, −3) in the ratio 2 : 3. The step from A to P is (2, −4) and from P to B is (3, −6): two parts and three parts of the same step.',
        f: [['Section formula', '$\\left(\\frac{m x_{2} + n x_{1}}{m + n}, \\frac{m y_{2} + n y_{1}}{m + n}\\right)$ for $AP : PB = m : n$'], ['Midpoint', '$\\left(\\frac{x_{1} + x_{2}}{2}, \\frac{y_{1} + y_{2}}{2}\\right)$'], ['Points of trisection', 'ratios $1 : 2$ and $2 : 1$'], ['Missing end from a midpoint', '$x_{2} = 2x - x_{1}$, $y_{2} = 2y - y_{1}$'], ['Dividing into four equal parts', 'ratios $1 : 3$, $1 : 1$ (midpoint) and $3 : 1$']],
        ex: [
          ['Find the coordinates of the point which divides the segment joining $A(-1, 7)$ and $B(4, -3)$ in the ratio $2 : 3$.', '<p>Here $m = 2$, $n = 3$, $(x_{1}, y_{1}) = (-1, 7)$, $(x_{2}, y_{2}) = (4, -3)$.</p><p>$x = \\dfrac{2 \\times 4 + 3 \\times (-1)}{2 + 3} = \\dfrac{8 - 3}{5} = 1$ and $y = \\dfrac{2 \\times (-3) + 3 \\times 7}{5} = \\dfrac{-6 + 21}{5} = 3$.</p><p>The point is <b>$(1, 3)$</b>.</p>'],
          ['Find the points of trisection of the segment joining $A(4, -1)$ and $B(-2, -3)$.', '<p>Let P and Q divide AB in the ratios $1 : 2$ and $2 : 1$.</p><p>$P = \\left(\\dfrac{1 \\times (-2) + 2 \\times 4}{3}, \\dfrac{1 \\times (-3) + 2 \\times (-1)}{3}\\right) = \\left(2, -\\dfrac{5}{3}\\right)$.</p><p>$Q = \\left(\\dfrac{2 \\times (-2) + 1 \\times 4}{3}, \\dfrac{2 \\times (-3) + 1 \\times (-1)}{3}\\right) = \\left(0, -\\dfrac{7}{3}\\right)$.</p>'],
          ['The centre of a circle is $(2, -3)$ and one end of a diameter is $(-1, 4)$. Find the other end.', '<p>The centre is the midpoint of the diameter. If the other end is $(x, y)$: $\\frac{-1 + x}{2} = 2$ and $\\frac{4 + y}{2} = -3$.</p><p>So $x = 5$ and $y = -10$. The other end is <b>$(5, -10)$</b>.</p>']
        ],
        rules: [['m multiplies the far point.', 'In $AP : PB = m : n$, the m (next to A) goes with $x_{2}$, the coordinate of B.'], ['The answer must lie between A and B.', 'Internal division puts P on the segment: each coordinate of P is between those of A and B. Use this as a quick check.']],
        hooks: [['“Cross and multiply”', 'm goes across to $x_{2}$, n goes across to $x_{1}$.'], ['“Midpoint is the average”', 'Add the coordinates and halve.']],
        mist: ['Writing $\\frac{m x_{1} + n x_{2}}{m + n}$, which gives the point dividing in the ratio $n : m$.', 'Using the midpoint formula for a ratio other than $1 : 1$.', 'Giving only one point when the question asks for the points of trisection.'],
        board: 'One-mark questions ask for a midpoint or the point dividing a segment in a given ratio. Two-mark questions ask for the points of trisection, a missing end from a midpoint, or the fourth vertex of a parallelogram. Case studies often place a point on a road or a field and ask for its coordinates.',
        ask: ['MCQ', '2 marks', 'Case-based'],
        lab: 'secgrid'
      },
      {
        id: 'ratio', icon: '⚖️', name: 'Finding the ratio and missing vertices',
        idea: '<p>When the ratio is unknown, take it as <b>$k : 1$</b>. The section formula gives $x = \\frac{k x_{2} + x_{1}}{k + 1}$ and $y = \\frac{k y_{2} + y_{1}}{k + 1}$. Put in what you know and solve for k. If $k = \\frac{2}{7}$, the ratio is $2 : 7$.</p><ul><li><b>The x-axis divides AB:</b> the point is $(x, 0)$, so put $y = 0$: $k = -\\frac{y_{1}}{y_{2}}$.</li><li><b>The y-axis divides AB:</b> the point is $(0, y)$, so put $x = 0$: $k = -\\frac{x_{1}}{x_{2}}$.</li><li><b>A given point divides AB:</b> use either coordinate to find k, then check with the other one.</li></ul><p><b>Parallelogram.</b> The diagonals of a parallelogram bisect each other, so the midpoint of AC equals the midpoint of BD. This finds a missing vertex or a missing coordinate.</p>',
        f: [['Unknown ratio', 'take $k : 1$ and solve for k'], ['x-axis divides AB', 'put $y = 0$, so $k = -\\frac{y_{1}}{y_{2}}$'], ['y-axis divides AB', 'put $x = 0$, so $k = -\\frac{x_{1}}{x_{2}}$'], ['Parallelogram ABCD', 'midpoint of AC = midpoint of BD'], ['k must be positive', 'for internal division; A and B lie on opposite sides of the axis that cuts AB']],
        ex: [
          ['Find the ratio in which the y-axis divides the segment joining $(5, -6)$ and $(-1, -4)$. Also find the point of intersection.', '<p>Let the ratio be $k : 1$. On the y-axis $x = 0$: $\\dfrac{k \\times (-1) + 5}{k + 1} = 0$, so $-k + 5 = 0$ and $k = 5$. The ratio is <b>$5 : 1$</b>.</p><p>$y = \\dfrac{5 \\times (-4) + 1 \\times (-6)}{5 + 1} = \\dfrac{-26}{6} = -\\dfrac{13}{3}$. The point is <b>$\\left(0, -\\frac{13}{3}\\right)$</b>.</p>'],
          ['In what ratio does $P(-4, 6)$ divide the segment joining $A(-6, 10)$ and $B(3, -8)$?', '<p>Let the ratio be $k : 1$. Using x: $\\dfrac{3k - 6}{k + 1} = -4$, so $3k - 6 = -4k - 4$, $7k = 2$, $k = \\frac{2}{7}$. The ratio is <b>$2 : 7$</b>.</p><p><b>Check with y:</b> $\\dfrac{2 \\times (-8) + 7 \\times 10}{9} = \\dfrac{54}{9} = 6$ ✓</p>'],
          ['$A(1, 2)$, $B(4, y)$, $C(x, 6)$ and $D(3, 5)$ are the vertices of a parallelogram ABCD, taken in order. Find x and y.', '<p>The diagonals AC and BD bisect each other, so their midpoints are the same.</p><p>$\\frac{1 + x}{2} = \\frac{4 + 3}{2}$ gives $x = 6$. $\\frac{2 + 6}{2} = \\frac{y + 5}{2}$ gives $y = 3$.</p><p>So <b>$x = 6$, $y = 3$</b>.</p>']
        ],
        rules: [['Find k from one coordinate, check with the other.', 'If the second coordinate does not give the same point, the point is not on the segment.'], ['For an axis, use the coordinate that is zero.', 'The x-axis makes y zero; the y-axis makes x zero. This is the most common slip.']],
        hooks: [['“Unknown ratio? Call it k to 1”', 'One unknown, one equation.'], ['“x-axis kills y”', 'Every point on the x-axis has $y = 0$.']],
        mist: ['Putting $x = 0$ when the x-axis divides the segment.', 'Leaving the answer as $k = \\frac{2}{7}$ instead of writing the ratio $2 : 7$.', 'Taking the midpoints of the sides instead of the diagonals in a parallelogram.'],
        board: 'A favourite two- or three-mark question: find the ratio in which the x-axis or y-axis divides a segment, and the point of division. Another asks for the fourth vertex or a missing coordinate of a parallelogram. Show the $k : 1$ step clearly.',
        ask: ['2 marks', '3 marks', 'MCQ'],
        lab: 'drill'
      }
    ],
    sheet: [
      { h: 'Formulas', head: ['Formula', 'Use'], rows: [['$\\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$', 'distance between two points'], ['$\\sqrt{x^{2} + y^{2}}$', 'distance from the origin'], ['$\\left(\\frac{m x_{2} + n x_{1}}{m + n}, \\frac{m y_{2} + n y_{1}}{m + n}\\right)$', 'point dividing AB internally in the ratio $m : n$'], ['$\\left(\\frac{x_{1} + x_{2}}{2}, \\frac{y_{1} + y_{2}}{2}\\right)$', 'midpoint'], ['$k : 1$', 'unknown ratio; x-axis: $k = -\\frac{y_{1}}{y_{2}}$, y-axis: $k = -\\frac{x_{1}}{x_{2}}$']] },
      { h: 'Which test for which shape', head: ['Shape', 'What to show'], rows: [['Collinear points', 'two smaller distances add up to the largest'], ['Isosceles triangle', 'two sides equal'], ['Right-angled triangle', '$a^{2} + b^{2} = c^{2}$, c the longest side'], ['Square', '4 equal sides and equal diagonals'], ['Rhombus', '4 equal sides, unequal diagonals'], ['Rectangle', 'opposite sides equal and equal diagonals'], ['Parallelogram', 'opposite sides equal, or diagonals bisect each other']], note: 'Take the vertices of a quadrilateral in the order given. AC and BD are the diagonals of ABCD.' },
      { h: 'Points on the axes', head: ['Where', 'Form'], rows: [['x-axis', '$(x, 0)$'], ['y-axis', '$(0, y)$'], ['Origin', '$(0, 0)$'], ['Distance of $(x, y)$ from the x-axis', 'size of y'], ['Distance of $(x, y)$ from the y-axis', 'size of x']] }
    ],
    labs: [
      {
        id: 'secgrid', icon: '🗺️', title: 'Section formula on a grid', type: 'custom',
        desc: 'Move the points A and B and choose the ratio m : n. See the point P that divides AB, the midpoint, the distance AB and a check that AP : PB really is m : n.',
        html: function (S) {
          if (S.ax == null) { S.ax = -1; S.ay = 7; S.bx = 4; S.by = -3; S.m = 2; S.n = 3; }
          var sl = function (k, lab, min, max) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1" value="' + S[k] + '" style="flex:1;max-width:260px;min-width:120px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          return '<div class="oc-grid oc-g2"><div>' + sl('ax', 'A: x', -8, 8) + sl('ay', 'A: y', -8, 8) + sl('bx', 'B: x', -8, 8) + sl('by', 'B: y', -8, 8) + '</div><div>' + sl('m', 'm (A side)', 1, 6) + sl('n', 'n (B side)', 1, 6) +
            '<p class="oc-small" style="margin-top:8px">Orange: P divides AB in the ratio m : n. Grey: the midpoint M. Dashed: the legs of the right triangle used by the distance formula.</p></div></div>' +
            '<canvas id="c7grid" style="width:100%;max-width:440px;aspect-ratio:1/1;display:block;margin:10px auto;border:1px solid #e3e7f0;border-radius:12px;background:#fff"></canvas><div id="c7out" class="oc-out"></div>';
        },
        update: function (S, api) {
          var o = api.$('#c7out'); if (!o) return;
          var ax = S.ax, ay = S.ay, bx = S.bx, by = S.by, m = S.m, n = S.n, s = m + n;
          if (ax === bx && ay === by) { o.innerHTML = '<p>A and B are the same point. Move one of them to make a segment.</p>'; api.plot('c7grid', { x: [-9, 9], y: [-9, 9], pts: [{ x: ax, y: ay, label: 'A = B' }] }); return; }
          var nx = m * bx + n * ax, ny = m * by + n * ay, px = nx / s, py = ny / s, dx = bx - ax, dy = by - ay, d2 = dx * dx + dy * dy, d = Math.sqrt(d2);
          var ap = d * m / s, pb = d * n / s, mx = ax + bx, my = ay + by, sd = sq(d2);
          api.plot('c7grid', { x: [-9, 9], y: [-9, 9],
            segs: [{ x1: ax, y1: ay, x2: bx, y2: ay, col: '#5b6785', dash: [5, 4] }, { x1: bx, y1: ay, x2: bx, y2: by, col: '#5b6785', dash: [5, 4] }, { x1: ax, y1: ay, x2: bx, y2: by, col: '#0E3A8A', w: 2.4 }],
            pts: [{ x: ax, y: ay, label: 'A(' + ax + ', ' + ay + ')' }, { x: bx, y: by, label: 'B(' + bx + ', ' + by + ')' }, { x: mx / 2, y: my / 2, col: '#9aa3ba', label: 'M', r: 4 }, { x: px, y: py, col: '#FF6B0A', label: 'P', r: 6 }] });
          o.innerHTML = '<div class="oc-eq">$P = \\left(\\dfrac{' + m + ' \\times ' + p(bx) + ' + ' + n + ' \\times ' + p(ax) + '}{' + s + '}, \\dfrac{' + m + ' \\times ' + p(by) + ' + ' + n + ' \\times ' + p(ay) + '}{' + s + '}\\right) = \\left(' + fr(nx, s) + ', ' + fr(ny, s) + '\\right)$</div>' +
            '<p style="margin-top:8px">Midpoint $M = \\left(' + fr(mx, 2) + ', ' + fr(my, 2) + '\\right)$. ' + (m === n ? 'Since m = n, P is the midpoint.' : '') + '</p>' +
            '<p>$AB = \\sqrt{' + p(dx) + '^{2} + ' + p(dy) + '^{2}} = \\sqrt{' + d2 + '}' + (sd !== '\\sqrt{' + d2 + '}' ? ' = ' + sd : '') + '$' + (sd.indexOf('sqrt') >= 0 ?' ≈ ' + api.num(d, 2) : '') + ' units.</p>' +
            '<p>AP ≈ ' + api.num(ap, 2) + ' and PB ≈ ' + api.num(pb, 2) + ', so AP : PB = ' + m + ' : ' + n + (gcd(m, n) > 1 ? ' = ' + (m / gcd(m, n)) + ' : ' + (n / gcd(m, n)) : '') + '. Try making the ratio larger: P slides towards B.</p>';
        }
      },
      {
        id: 'drill', icon: '📐', title: 'Distance and section drill', type: 'calc',
        desc: 'Fresh points every time: distances, a missing coordinate, the point of division, the ratio, an axis cutting a segment, and a missing end from a midpoint.',
        gens: [
          { name: 'Distance between two points', gen: function (R) {
            var t = R.pick(TRIPLES), x1 = R.int(-6, 6), y1 = R.int(-6, 6), dx = t[0] * R.pick([1, -1]), dy = t[1] * R.pick([1, -1]), x2 = x1 + dx, y2 = y1 + dy;
            return { q: 'Find the distance between $A(' + x1 + ', ' + y1 + ')$ and $B(' + x2 + ', ' + y2 + ')$.', ans: t[2], unit: 'units', tol: 0,
              steps: '$AB = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}} = \\sqrt{(' + x2 + ' - ' + p(x1) + ')^{2} + (' + y2 + ' - ' + p(y1) + ')^{2}} = \\sqrt{' + p(dx) + '^{2} + ' + p(dy) + '^{2}} = \\sqrt{' + (dx * dx) + ' + ' + (dy * dy) + '} = \\sqrt{' + (t[2] * t[2]) + '} = ' + t[2] + '$ units.' };
          } },
          { name: 'Missing coordinate from a distance', gen: function (R) {
            var t = R.pick(TRIPLES), x1 = R.int(-6, 6), y1 = R.int(-6, 6), dx = t[0] * R.pick([1, -1]), x2 = x1 + dx, b = t[1], y1v = y1 + b, y2v = y1 - b;
            return { q: 'The distance between $P(' + x1 + ', ' + y1 + ')$ and $Q(' + x2 + ', y)$ is ' + t[2] + ' units. Find the <b>larger</b> of the two possible values of y.', ans: y1v, tol: 0,
              steps: '$PQ^{2} = (' + x2 + ' - ' + p(x1) + ')^{2} + (' + less(y1, 'y') + ')^{2} = ' + t[2] + '^{2}$, so $' + (dx * dx) + ' + (' + less(y1, 'y') + ')^{2} = ' + (t[2] * t[2]) + '$ and $(' + less(y1, 'y') + ')^{2} = ' + (b * b) + '$. Hence $' + less(y1, 'y') + ' = \\pm ' + b + '$, so $y = ' + y1v + '$ or $y = ' + y2v + '$. The larger value is ' + y1v + '.' };
          } },
          { name: 'Point dividing a segment', gen: function (R) {
            var c = secPts(R), w = R.pick(['x', 'y']), ans = w === 'x' ? c.px : c.py;
            return { q: 'Find the <b>' + w + '-coordinate</b> of the point P that divides the segment joining $A(' + c.x1 + ', ' + c.y1 + ')$ and $B(' + c.x2 + ', ' + c.y2 + ')$ internally in the ratio ' + c.m + ' : ' + c.n + '.', ans: ans, tol: 0,
              steps: 'Section formula with m = ' + c.m + ', n = ' + c.n + ': $x = \\dfrac{' + c.m + ' \\times ' + p(c.x2) + ' + ' + c.n + ' \\times ' + p(c.x1) + '}{' + c.s + '} = \\dfrac{' + (c.m * c.x2 + c.n * c.x1) + '}{' + c.s + '} = ' + c.px + '$ and $y = \\dfrac{' + c.m + ' \\times ' + p(c.y2) + ' + ' + c.n + ' \\times ' + p(c.y1) + '}{' + c.s + '} = \\dfrac{' + (c.m * c.y2 + c.n * c.y1) + '}{' + c.s + '} = ' + c.py + '$. So $P = (' + c.px + ', ' + c.py + ')$ and its ' + w + '-coordinate is ' + ans + '.' };
          } },
          { name: 'Ratio in which a point divides', gen: function (R) {
            var c = secPts(R), u = (c.x2 - c.x1) / c.s;
            return { q: 'The point $P(' + c.px + ', ' + c.py + ')$ lies on the segment joining $A(' + c.x1 + ', ' + c.y1 + ')$ and $B(' + c.x2 + ', ' + c.y2 + ')$. Write $AP : PB$ as $k : 1$ and enter k (a fraction such as 2/3 is fine).', ans: c.m / c.n, tol: 0.001, dp: 3,
              steps: 'Let the ratio be $k : 1$. Using x: $\\dfrac{' + lin(c.x2, c.x1) + '}{k + 1} = ' + c.px + '$, so $' + lin(c.x2, c.x1) + ' = ' + lin(c.px, c.px) + '$, giving $' + lin(c.x2 - c.px, 0) + ' = ' + (c.px - c.x1) + '$ and $k = ' + fr(c.m * u, c.n * u) + '$. So $AP : PB = ' + c.m + ' : ' + c.n + '$. <b>Check with y:</b> $\\dfrac{' + c.m + ' \\times ' + p(c.y2) + ' + ' + c.n + ' \\times ' + p(c.y1) + '}{' + c.s + '} = ' + c.py + '$ ✓' };
          } },
          { name: 'Where an axis cuts a segment', gen: function (R) {
            var mn = R.pick(PAIRS), m = mn[0], n = mn[1], s = m + n, c = R.pick([1, 2, -1, -2]), w = R.pick([-2, -1, 1, 2]), axis = R.pick(['x', 'y']), a1 = R.int(-5, 5);
            var o1 = -m * c, o2 = n * c, a2 = a1 + s * w, cut = a1 + m * w, A, B, pt, eq;
            if (axis === 'x') { A = '(' + a1 + ', ' + o1 + ')'; B = '(' + a2 + ', ' + o2 + ')'; pt = '(' + cut + ', 0)'; eq = 'y'; } else { A = '(' + o1 + ', ' + a1 + ')'; B = '(' + o2 + ', ' + a2 + ')'; pt = '(0, ' + cut + ')'; eq = 'x'; }
            return { q: 'The ' + axis + '-axis divides the segment joining $A' + A + '$ and $B' + B + '$ in the ratio $k : 1$. Find k (a fraction such as 3/2 is fine).', ans: m / n, tol: 0.001, dp: 3,
              steps: 'On the ' + axis + '-axis, $' + eq + ' = 0$. With the ratio $k : 1$: $\\dfrac{' + lin(o2, o1) + '}{k + 1} = 0$, so $' + lin(o2, 0) + ' = ' + (-o1) + '$ and $k = ' + fr(-o1, o2) + '$. The ratio is $' + m + ' : ' + n + '$. The point of division has $' + (axis === 'x' ? 'x' : 'y') + ' = \\dfrac{' + m + ' \\times ' + p(a2) + ' + ' + n + ' \\times ' + p(a1) + '}{' + s + '} = ' + cut + '$, so it is $' + pt + '$.' };
          } },
          { name: 'Missing end from the midpoint', gen: function (R) {
            var x1 = R.int(-7, 7), y1 = R.int(-7, 7), x2 = R.int(-7, 7), y2 = R.int(-7, 7); if (x1 === x2 && y1 === y2) x2 += 3;
            var mx = x1 + x2, my = y1 + y2, w = R.pick(['x', 'y']), ans = w === 'x' ? x2 : y2;
            return { q: 'M$\\left(' + fr(mx, 2) + ', ' + fr(my, 2) + '\\right)$ is the midpoint of AB, where $A(' + x1 + ', ' + y1 + ')$. Find the <b>' + w + '-coordinate</b> of B.', ans: ans, tol: 0,
              steps: 'Let $B = (x, y)$. Then $\\dfrac{' + x1 + ' + x}{2} = ' + fr(mx, 2) + '$, so $x = ' + mx + ' - ' + p(x1) + ' = ' + x2 + '$, and $\\dfrac{' + y1 + ' + y}{2} = ' + fr(my, 2) + '$, so $y = ' + my + ' - ' + p(y1) + ' = ' + y2 + '$. So $B = (' + x2 + ', ' + y2 + ')$ and its ' + w + '-coordinate is ' + ans + '.' };
          } }
        ]
      },
      {
        id: 'tri', icon: '🔺', title: 'Name the triangle', type: 'sort',
        desc: 'Three points are given. Find the three distances (squares are enough) and decide: collinear, right-angled, isosceles or scalene.',
        cats: ['Collinear (no triangle)', 'Right-angled', 'Isosceles, not right-angled', 'Scalene, not right-angled'],
        items: [
          ['$(-1, -1)$, $(2, 3)$, $(8, 11)$', 0, 'Distances 5, 10 and 15, and $5 + 10 = 15$: the points are collinear.'],
          ['$(1, 5)$, $(2, 3)$, $(-2, 11)$', 0, 'Distances $\\sqrt{5}$, $4\\sqrt{5}$ and $3\\sqrt{5}$, and $\\sqrt{5} + 3\\sqrt{5} = 4\\sqrt{5}$: collinear.'],
          ['$(3, 2)$, $(-2, -3)$, $(2, 3)$', 1, 'Squares of the sides are 50, 52 and 2, and $50 + 2 = 52$: right-angled at $(3, 2)$, the vertex opposite the longest side.'],
          ['$(0, 0)$, $(4, 0)$, $(0, 3)$', 1, 'Sides 4, 3 and 5, and $3^{2} + 4^{2} = 5^{2}$: right-angled at the origin.'],
          ['$(2, 1)$, $(6, 1)$, $(6, 4)$', 1, 'Sides 4, 3 and 5: a right angle at $(6, 1)$.'],
          ['$(5, -2)$, $(6, 4)$, $(7, -2)$', 2, 'Squares 37, 37 and 4: two sides equal, and $4 + 37 \\neq 37$, so not right-angled.'],
          ['$(0, 0)$, $(6, 0)$, $(3, 4)$', 2, 'Sides 6, 5 and 5: isosceles, and $25 + 25 \\neq 36$.'],
          ['$(0, 0)$, $(4, 0)$, $(1, 3)$', 3, 'Squares 16, 10 and 18: all different, and no two add up to the third.'],
          ['$(0, 0)$, $(6, 0)$, $(1, 2)$', 3, 'Squares 36, 5 and 29: all different, and $5 + 29 \\neq 36$.']
        ]
      },
      {
        id: 'square', icon: '🟧', title: 'Put the proof in order: is it a square?', type: 'order',
        desc: 'Rebuild the proof that $A(1, 7)$, $B(4, 2)$, $C(-1, -1)$ and $D(-4, 4)$ are the vertices of a square.',
        items: ['Take the points in order as $A(1, 7)$, $B(4, 2)$, $C(-1, -1)$ and $D(-4, 4)$.', 'Find the four sides with the distance formula: $AB = BC = CD = DA = \\sqrt{34}$.', 'All four sides are equal, so ABCD is either a rhombus or a square.', 'Find the diagonals: $AC = \\sqrt{2^{2} + 8^{2}} = \\sqrt{68}$ and $BD = \\sqrt{8^{2} + 2^{2}} = \\sqrt{68}$.', 'The diagonals are also equal, so the rhombus has equal diagonals.', 'Hence ABCD is a square.'],
        done: 'That is the full argument. Four equal sides alone only prove a rhombus; the equal diagonals are what make it a square.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The distance between the points $(2, 3)$ and $(4, 1)$ is', o: ['$2$', '$2\\sqrt{2}$', '$4$', '$\\sqrt{2}$'], a: 1, why: '$\\sqrt{(4 - 2)^{2} + (1 - 3)^{2}} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$.', topic: 'dist' },
      { t: 'MCQ', q: 'The distance of the point $P(-6, 8)$ from the origin is', o: ['8', '6', '10', '14'], a: 2, why: '$\\sqrt{(-6)^{2} + 8^{2}} = \\sqrt{36 + 64} = 10$.', topic: 'dist' },
      { t: 'MCQ', q: 'The point on the x-axis which is equidistant from $A(2, -5)$ and $B(-2, 9)$ is', o: ['$(-7, 0)$', '$(7, 0)$', '$(0, -7)$', '$(-7, 7)$'], a: 0, why: 'Take $(x, 0)$: $(x - 2)^{2} + 25 = (x + 2)^{2} + 81$, so $-4x + 29 = 4x + 85$, $x = -7$.', topic: 'dist' },
      { t: 'MCQ', q: 'The midpoint of the segment joining $(-1, 7)$ and $(5, -3)$ is', o: ['$(3, 5)$', '$(4, 4)$', '$(2, 5)$', '$(2, 2)$'], a: 3, why: '$\\left(\\frac{-1 + 5}{2}, \\frac{7 - 3}{2}\\right) = (2, 2)$.', topic: 'section' },
      { t: 'MCQ', q: 'The point which divides the segment joining $(-1, 7)$ and $(4, -3)$ in the ratio $2 : 3$ is', o: ['$(1, 3)$', '$(3, 1)$', '$(2, 1)$', '$(-1, 3)$'], a: 0, why: '$x = \\frac{2 \\times 4 + 3 \\times (-1)}{5} = 1$, $y = \\frac{2 \\times (-3) + 3 \\times 7}{5} = 3$.', topic: 'section' },
      { t: 'MCQ', q: 'The ratio in which the y-axis divides the segment joining $(5, -6)$ and $(-1, -4)$ is', o: ['$1 : 5$', '$5 : 1$', '$6 : 1$', '$1 : 6$'], a: 1, why: 'Put $x = 0$: $\\frac{-k + 5}{k + 1} = 0$, so $k = 5$ and the ratio is $5 : 1$.', topic: 'ratio' },
      { t: 'MCQ', q: 'If the distance between $(4, p)$ and $(1, 0)$ is 5 units, then p is', o: ['4 only', '$-4$ only', '$\\pm 4$', '0'], a: 2, why: '$9 + p^{2} = 25$, so $p^{2} = 16$ and $p = \\pm 4$. Both values work.', topic: 'dist' },
      { t: 'MCQ', q: 'The perimeter of the triangle with vertices $(0, 4)$, $(0, 0)$ and $(3, 0)$ is', o: ['5', '7', '10', '12'], a: 3, why: 'Sides 4, 3 and $\\sqrt{9 + 16} = 5$. Perimeter $= 4 + 3 + 5 = 12$.', topic: 'dist' },
      { t: 'MCQ', q: 'If $\\left(\\frac{a}{3}, 4\\right)$ is the midpoint of the segment joining $(-6, 5)$ and $(-2, 3)$, then a is', o: ['$-4$', '$-12$', '12', '$-6$'], a: 1, why: 'Midpoint x is $\\frac{-6 - 2}{2} = -4$, so $\\frac{a}{3} = -4$ and $a = -12$. (The y-coordinate $\\frac{5 + 3}{2} = 4$ agrees.)', topic: 'section', lv: 'S' },
      { t: 'MCQ', q: '$A(1, 2)$, $B(4, y)$, $C(x, 6)$ and $D(3, 5)$ are the vertices of a parallelogram ABCD, in order. Then', o: ['$x = 3$, $y = 6$', '$x = 6$, $y = 3$', '$x = 6$, $y = 2$', '$x = 2$, $y = 3$'], a: 1, why: 'Diagonals bisect each other: $\\frac{1 + x}{2} = \\frac{7}{2}$ gives $x = 6$; $\\frac{8}{2} = \\frac{y + 5}{2}$ gives $y = 3$.', topic: 'ratio', lv: 'S' },
      { t: 'MCQ', q: 'The points of trisection of the segment joining $(2, -2)$ and $(-7, 4)$ are', o: ['$(1, 0)$ and $(4, -2)$', '$(-1, 2)$ and $(-4, 0)$', '$(0, -1)$ and $(2, -4)$', '$(-1, 0)$ and $(-4, 2)$'], a: 3, why: 'Ratio $1 : 2$: $\\left(\\frac{-7 + 4}{3}, \\frac{4 - 4}{3}\\right) = (-1, 0)$. Ratio $2 : 1$: $\\left(\\frac{-14 + 2}{3}, \\frac{8 - 2}{3}\\right) = (-4, 2)$.', topic: 'section', lv: 'S' },
      { t: 'MCQ', q: 'The distance between $(0, 5)$ and $(-5, 0)$ is', o: ['5', '10', '$5\\sqrt{2}$', '$2\\sqrt{5}$'], a: 2, why: '$\\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2}$.', topic: 'dist' },
      { t: 'MCQ', q: 'The point $(4, -7)$ lies in', o: ['quadrant I', 'quadrant II', 'quadrant III', 'quadrant IV'], a: 3, why: 'x positive and y negative: quadrant IV.', topic: 'plane' },
      { t: 'MCQ', q: 'AOBC is a rectangle with vertices $A(0, 3)$, $O(0, 0)$ and $B(5, 0)$. The length of its diagonal is', o: ['5', '3', '$\\sqrt{34}$', '4'], a: 2, why: 'The fourth vertex is $C(5, 3)$. Diagonal $OC = \\sqrt{25 + 9} = \\sqrt{34}$ (equal to AB).', topic: 'dist' },
      { t: 'MCQ', q: 'The ratio in which the x-axis divides the segment joining $(3, -6)$ and $(-5, 4)$ is', o: ['$2 : 3$', '$1 : 2$', '$3 : 5$', '$3 : 2$'], a: 3, why: 'Put $y = 0$: $\\frac{4k - 6}{k + 1} = 0$, so $k = \\frac{3}{2}$ and the ratio is $3 : 2$.', topic: 'ratio' },
      { t: 'MCQ', q: 'The centre of a circle is $(2, -3)$ and one end of a diameter is $(-1, 4)$. The other end is', o: ['$(5, -10)$', '$(3, -7)$', '$(1, 1)$', '$(-5, 10)$'], a: 0, why: 'The centre is the midpoint: $x = 2 \\times 2 - (-1) = 5$, $y = 2 \\times (-3) - 4 = -10$.', topic: 'section' },
      { t: 'MCQ', q: 'If the point $(x, y)$ is equidistant from $(3, 6)$ and $(-3, 4)$, then', o: ['$x + 3y = 5$', '$3x - y = 5$', '$3x + y = 5$', '$x - 3y = 5$'], a: 2, why: '$(x - 3)^{2} + (y - 6)^{2} = (x + 3)^{2} + (y - 4)^{2}$ gives $-12x - 4y + 20 = 0$, that is $3x + y = 5$.', topic: 'dist', lv: 'S' },
      { t: 'MCQ', q: 'The radius of the circle with centre $(-1, 2)$ that passes through $(2, 6)$ is', o: ['4', '5', '3', '7'], a: 1, why: '$\\sqrt{(2 + 1)^{2} + (6 - 2)^{2}} = \\sqrt{9 + 16} = 5$.', topic: 'dist' },
      { t: 'MCQ', q: 'The area of the rhombus with vertices $(3, 0)$, $(4, 5)$, $(-1, 4)$ and $(-2, -1)$, taken in order, is', o: ['12 square units', '24 square units', '48 square units', '$24\\sqrt{2}$ square units'], a: 1, why: 'Diagonals $\\sqrt{32} = 4\\sqrt{2}$ and $\\sqrt{72} = 6\\sqrt{2}$. Area $= \\frac{1}{2} \\times 4\\sqrt{2} \\times 6\\sqrt{2} = 24$.', topic: 'shapes', lv: 'S' },
      { t: 'AR', as: 'The point $(0, 4)$ lies on the y-axis.', re: 'Every point on the y-axis has its x-coordinate equal to 0.', a: 0, why: 'Both are true, and R is exactly why $(0, 4)$ is on the y-axis.', topic: 'plane' },
      { t: 'AR', as: 'The point $(-3, 0)$ lies on the x-axis.', re: 'The distance between $(-3, 0)$ and $(3, 0)$ is 6 units.', a: 1, why: 'Both are true, but the distance between two points says nothing about why $(-3, 0)$ is on the x-axis; that is because its y-coordinate is 0.', topic: 'plane' },
      { t: 'AR', as: 'The midpoint of the segment joining $(4, -2)$ and $(-4, 6)$ is $(0, 2)$.', re: 'The midpoint of the segment joining $(x_{1}, y_{1})$ and $(x_{2}, y_{2})$ is $\\left(\\frac{x_{1} - x_{2}}{2}, \\frac{y_{1} - y_{2}}{2}\\right)$.', a: 2, why: 'A is true: $\\left(\\frac{4 - 4}{2}, \\frac{-2 + 6}{2}\\right) = (0, 2)$. R is false: the midpoint uses the sums of the coordinates, not the differences.', topic: 'section' },
      { t: 'AR', as: 'The distance between $(5, 0)$ and $(0, -12)$ is 7 units.', re: 'The distance between $(x_{1}, y_{1})$ and $(x_{2}, y_{2})$ is $\\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$.', a: 3, why: 'A is false: the distance is $\\sqrt{25 + 144} = 13$. R is the distance formula, which is true.', topic: 'dist' },
      { t: 'CASE', passage: 'On a town map drawn on a grid where 1 unit stands for 1 km, Arjun’s home is at <b>A(2, 3)</b> and his school is at <b>B(8, 11)</b>. A straight road joins them. The market M is on this road with <b>AM : MB = 1 : 3</b>, and a bus stop S is exactly halfway between home and school.', q: 'How far is the school from Arjun’s home along the road?', o: ['14 km', '10 km', '8 km', '$2\\sqrt{7}$ km'], a: 1, why: '$AB = \\sqrt{(8 - 2)^{2} + (11 - 3)^{2}} = \\sqrt{36 + 64} = 10$ km.', topic: 'dist' },
      { t: 'CASE', passage: 'On a town map drawn on a grid where 1 unit stands for 1 km, Arjun’s home is at <b>A(2, 3)</b> and his school is at <b>B(8, 11)</b>. A straight road joins them. The market M is on this road with <b>AM : MB = 1 : 3</b>, and a bus stop S is exactly halfway between home and school.', q: 'What are the coordinates of the bus stop S?', o: ['$(5, 7)$', '$(3, 4)$', '$(10, 14)$', '$(6, 8)$'], a: 0, why: 'S is the midpoint: $\\left(\\frac{2 + 8}{2}, \\frac{3 + 11}{2}\\right) = (5, 7)$.', topic: 'section' },
      { t: 'CASE', passage: 'On a town map drawn on a grid where 1 unit stands for 1 km, Arjun’s home is at <b>A(2, 3)</b> and his school is at <b>B(8, 11)</b>. A straight road joins them. The market M is on this road with <b>AM : MB = 1 : 3</b>, and a bus stop S is exactly halfway between home and school.', q: 'What are the coordinates of the market M?', o: ['$(6.5, 9)$', '$(4, 5)$', '$(3.5, 5)$', '$(5, 7)$'], a: 2, why: '$M = \\left(\\frac{1 \\times 8 + 3 \\times 2}{4}, \\frac{1 \\times 11 + 3 \\times 3}{4}\\right) = \\left(\\frac{14}{4}, \\frac{20}{4}\\right) = (3.5, 5)$. Option (a) is the point dividing AB in the ratio $3 : 1$.', topic: 'section', lv: 'S' }
    ],
    cards: [
      ['Distance formula?', '$\\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}$'],
      ['Distance of $(x, y)$ from the origin?', '$\\sqrt{x^{2} + y^{2}}$'],
      ['Section formula (ratio $m : n$)?', '$\\left(\\frac{m x_{2} + n x_{1}}{m + n}, \\frac{m y_{2} + n y_{1}}{m + n}\\right)$'],
      ['Midpoint formula?', '$\\left(\\frac{x_{1} + x_{2}}{2}, \\frac{y_{1} + y_{2}}{2}\\right)$'],
      ['General point on the x-axis?', '$(x, 0)$'],
      ['General point on the y-axis?', '$(0, y)$'],
      ['How do you show three points are collinear with distances?', 'The two smaller distances add up to the largest.'],
      ['Square or rhombus: what decides?', 'Both have four equal sides; a square also has equal diagonals.'],
      ['Points of trisection: which ratios?', '$1 : 2$ and $2 : 1$.'],
      ['Ratio in which the x-axis divides AB?', 'Take $k : 1$ and put $y = 0$: $k = -\\frac{y_{1}}{y_{2}}$.'],
      ['Ratio in which the y-axis divides AB?', 'Take $k : 1$ and put $x = 0$: $k = -\\frac{x_{1}}{x_{2}}$.'],
      ['Fourth vertex of a parallelogram?', 'Diagonals bisect each other: midpoint of AC = midpoint of BD.'],
      ['Distance of $(3, -4)$ from the x-axis?', '4 units (the size of y).'],
      ['Signs in quadrant III?', '$(-, -)$'],
      ['Area of a rhombus from its vertices?', 'Find both diagonals, then $\\frac{1}{2} d_{1} d_{2}$.']
    ],
    exam: {
      intro: 'Unit III, Coordinate Geometry, is worth 6 marks and all of them come from this chapter. Typically that means one or two one-mark questions (a distance, a midpoint, a ratio, sometimes an assertion-reason) and a two- or three-mark question on the distance or section formula. Coordinates also turn up inside case-based questions set on a map, a field or a classroom grid.',
      steps: ['Write the formula first, then put in the numbers with brackets around every negative value.', 'For “a point on the x-axis” or “the y-axis divides”, write $(x, 0)$ or $x = 0$ at the start.', 'For equidistant points, square both distances and set $PA^{2} = PB^{2}$; never carry square roots.', 'For unknown ratios, take $k : 1$, solve, and write the final ratio as two whole numbers.', 'For shapes, list all the sides (and diagonals) before you conclude, and end with a sentence naming the shape.'],
      present: ['Label the points: “Let $A(x_{1}, y_{1}) = (-1, 7)$ …” so the marker sees which value goes where.', 'Simplify surds at the end: $\\sqrt{32} = 4\\sqrt{2}$.', 'Check a section-formula answer: the point must lie between A and B.'],
      traps: ['Using $\\frac{m x_{1} + n x_{2}}{m + n}$, which swaps the ratio.', 'Putting $x = 0$ when the x-axis divides the segment.', 'Calling a quadrilateral a square after checking only its sides.', 'Losing a sign: $-1 - (-5) = 4$.'],
      plan: [['Day 1', 'Quadrants and the distance formula. Do 10 distance questions in the drill, including the missing-coordinate type.'], ['Day 2', 'Collinearity and shapes. Work through the Name the triangle lab and the square proof, then write one rhombus and one rectangle proof yourself.'], ['Day 3', 'Section formula, midpoint and trisection. Play with the grid lab, then do the point-of-division questions in the drill.'], ['Day 4', 'Unknown ratios, axes and parallelograms. Do the practice questions and the memory cards, and look at how CBSE asked the chapter in the Exam weight tab.']]
    }
  };
})();
