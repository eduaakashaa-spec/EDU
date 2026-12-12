/* Maths Studio (Class 10), Chapter 9: Some Applications of Trigonometry. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 9; CBSE 2026-27 Unit V, Trigonometry (12 marks, shared with Chapter 8).
   Answers are given in exact surd form first; where a decimal is needed we take the square root of 3 as 1.73, rationalising before we substitute. */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); return b ? gcd(b, a % b) : a; }
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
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
  var R3 = 1.73;
  function sv(p, q, den) { return (p + q * R3) / den; }      /* value of (p + q root 3)/den with root 3 = 1.73 */
  function d2(x) { return String(Math.round(x * 100) / 100); }
  var TAN = { 30: '\\frac{1}{\\sqrt{3}}', 45: '1', 60: '\\sqrt{3}' };
  var COT = { 30: '\\sqrt{3}', 45: '1', 60: '\\frac{1}{\\sqrt{3}}' };
  var DEG = Math.PI / 180;
  /* plot ranges with the same scale on both axes */
  function box(api, c, xmin, xmax, ymin, ymax, hpx) {
    var W = (c && c.clientWidth) || 520, r = (W - 48) / (hpx - 48), nx = xmax - xmin, ny = ymax - ymin;
    if (nx / ny > r) ny = nx / r; else nx = ny * r;
    return { x: [xmin, xmin + nx], y: [ymin, ymin + ny] };
  }

  window.MA10 = {
    id: 'ch9', name: 'Chapter 9 · Some Applications of Trigonometry',
    lead: 'This chapter uses the ratios of Chapter 8 to find heights and distances you cannot measure directly: the height of a tower, the width of a river, the distance of a ship from a lighthouse. Every problem is one or two right triangles with an angle of <b>elevation</b> or <b>depression</b> of 30°, 45° or 60°, and most need only $\\tan$. Unit V, Trigonometry, carries 12 marks shared with Chapter 8, and heights and distances is one of the most regular long-answer and case-based topics. <b>How answers are written here:</b> exact surd form first (such as $20\\sqrt{3}$ m), as in the NCERT examples; when a decimal is wanted, we rationalise first and then take $\\sqrt{3} = 1.73$, which is what board questions usually tell you to use.',
    path: [
      ['The two angles', 'Learn what the line of sight, the angle of elevation and the angle of depression are, and why the angle of depression from A to B equals the angle of elevation from B to A. Sort the situations in the “Which ratio?” lab.'],
      ['One triangle', 'Solve towers, ladders, kites and shadows with one right triangle. Use the tower lab to see how the height changes with the angle and the distance.'],
      ['Two triangles', 'Practise the walking-towards-the-tower and shadow problems: two angles, two triangles, two tan equations. Rebuild a full solution in the order lab.'],
      ['Looking down', 'Work angles of depression from a lighthouse, a building or a bridge, including objects on the same side and on opposite sides.'],
      ['Surds and decimals', 'Rationalise every answer, then use $\\sqrt{3} = 1.73$ only at the end. Do the calculator labs until the arithmetic is quick.'],
      ['Practise and revise', 'Do the practice questions and memory cards, and look at how CBSE asked this chapter in the Exam weight tab.']
    ],
    cold: [
      ['Angle of elevation', 'The angle between the horizontal and the line of sight when the object is above the observer’s eye.'],
      ['Angle of depression', 'The angle between the horizontal and the line of sight when the object is below the observer’s eye.'],
      ['Depression from A to B = elevation from B to A', 'The two horizontals are parallel, so the angles are alternate angles.'],
      ['$\\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}}$, $\\tan 45^{\\circ} = 1$, $\\tan 60^{\\circ} = \\sqrt{3}$', 'The three values that solve most problems in this chapter.'],
      ['Height $=$ distance $\\times \\tan \\theta$', 'For a vertical object and a horizontal distance from its foot.'],
      ['Rationalise, then use $\\sqrt{3} = 1.73$', '$\\frac{30}{\\sqrt{3}} = 10\\sqrt{3} \\approx 17.3$. Substitute the decimal only at the last step.']
    ],
    topics: [
      {
        id: 'terms', icon: '👁️', name: 'Line of sight, elevation and depression',
        idea: '<p>The <b>line of sight</b> is the line from the observer’s eye to the object being viewed. The <b>horizontal level</b> is the horizontal line through the eye.</p><ul><li>When the object is <b>above</b> the horizontal level (the top of a tower, a kite, a bird), the observer raises the eyes. The angle between the line of sight and the horizontal is the <b>angle of elevation</b>.</li><li>When the object is <b>below</b> the horizontal level (a boat seen from a cliff, a car seen from a balcony), the observer lowers the eyes. The angle between the horizontal and the line of sight is the <b>angle of depression</b>.</li></ul><p>The horizontal through the observer and the ground at the object are parallel, so the <b>angle of depression of B from A equals the angle of elevation of A from B</b> (alternate angles). This lets you move the angle to the bottom of the figure, inside a right triangle.</p><p>In this chapter towers, poles and buildings are vertical, the ground is horizontal, and the angles are 30°, 45° and 60°. So every figure has a right angle, and you choose the ratio that links the side you know with the side you want.</p>',
        fig: '<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><text x="20" y="26" fill="#0E3A8A" font-weight="700" font-size="14">Angle of elevation</text><line x1="20" y1="260" x2="260" y2="260" stroke="#0E3A8A" stroke-width="1.6"/><line x1="50" y1="260" x2="50" y2="230" stroke="#0E3A8A" stroke-width="3"/><line x1="220" y1="260" x2="220" y2="90" stroke="#0E3A8A" stroke-width="5"/><line x1="50" y1="230" x2="220" y2="230" stroke="#5b6785" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="50" y1="230" x2="220" y2="90" stroke="#FF6B0A" stroke-width="2.2"/><path d="M 90 230 A 40 40 0 0 0 80.9 204.6" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="96" y="222" fill="#FF6B0A" font-weight="700">θ</text><text x="26" y="226" fill="#0E3A8A">eye</text><text x="228" y="96" fill="#0E3A8A">top</text><text x="110" y="250" fill="#5b6785">horizontal</text><text x="95" y="172" fill="#FF6B0A" transform="rotate(-39.5 95 172)">line of sight</text><text x="300" y="26" fill="#0E3A8A" font-weight="700" font-size="14">Angle of depression</text><rect x="300" y="100" width="20" height="160" fill="#eef2fb" stroke="#0E3A8A" stroke-width="1.6"/><line x1="290" y1="260" x2="550" y2="260" stroke="#0E3A8A" stroke-width="1.6"/><line x1="320" y1="100" x2="540" y2="100" stroke="#5b6785" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="320" y1="100" x2="500" y2="260" stroke="#FF6B0A" stroke-width="2.2"/><path d="M 360 100 A 40 40 0 0 1 349.9 126.6" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="366" y="120" fill="#FF6B0A" font-weight="700">θ</text><path d="M 465 260 A 35 35 0 0 1 473.9 236.8" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="446" y="252" fill="#FF6B0A" font-weight="700">θ</text><polygon points="488,260 512,260 518,252 482,252" fill="#0E3A8A"/><text x="492" y="280" fill="#0E3A8A">boat</text><text x="300" y="92" fill="#0E3A8A">eye</text><text x="420" y="94" fill="#5b6785">horizontal</text></svg>',
        cap: 'Left: the eye looks up at the top of the tower, so θ is an angle of elevation. Right: the eye on the cliff looks down at the boat, so θ at the top is an angle of depression. The same θ appears at the boat as the angle of elevation of the cliff top (alternate angles).',
        f: [['Line of sight', 'the line from the eye to the object'], ['Angle of elevation', 'object above the horizontal level; angle between the horizontal and the line of sight'], ['Angle of depression', 'object below the horizontal level; angle between the horizontal and the line of sight'], ['Depression of B from A $=$ elevation of A from B', 'alternate angles between parallel horizontals'], ['Angles in this chapter', '30°, 45° and 60° only, so the exact values are known']],
        ex: [
          ['From the top of a cliff 50 m high, the angle of depression of a boat is $30^{\\circ}$. What is the angle of elevation of the top of the cliff from the boat, and how far is the boat from the foot of the cliff?', '<p>The horizontal at the cliff top is parallel to the sea, so the angle of elevation of the cliff top from the boat is also $30^{\\circ}$ (alternate angles).</p><p>Let the boat be x m from the foot. In the right triangle, $\\tan 30^{\\circ} = \\frac{50}{x}$, so $x = 50 \\times \\sqrt{3} = 50\\sqrt{3}$ m.</p><p>Taking $\\sqrt{3} = 1.73$, $x = 86.5$ m.</p>']
        ],
        rules: [['Draw the horizontal through the eye first.', 'Both angles are measured from that horizontal, never from the vertical.'], ['Move an angle of depression down to the object.', 'As an angle of elevation it sits inside the right triangle, where you can use tan.']],
        hooks: [['“Elevation: eyes up. Depression: eyes down.”', 'Both are measured from the horizontal through the eye.'], ['“Z marks the depression”', 'The horizontal, the line of sight and the ground make a Z: alternate angles are equal.']],
        mist: ['Marking the angle of depression between the line of sight and the vertical side of the cliff (that angle is $90^{\\circ} - \\theta$).', 'Thinking the angle of depression must be smaller or larger than the angle of elevation between the same two points: they are equal.', 'Measuring from the foot of the observer when the angle is measured from the eye.'],
        board: 'One-mark questions test the definitions, the fact that depression equals elevation, or the angle of elevation of the sun when a shadow equals the height. Case-based questions usually open with a figure and ask you to name the angle before using it.',
        ask: ['MCQ', 'Assertion-reason', 'Case-based'],
        lab: 'whichratio'
      },
      {
        id: 'onetri', icon: '🗼', name: 'One right triangle: towers, ladders, kites, shadows',
        idea: '<p>In a one-triangle problem you know an angle and one side, and want another side. Pick the ratio that joins them:</p><ul><li>A <b>height</b> and a <b>horizontal distance</b>: use $\\tan \\theta = \\frac{\\text{height}}{\\text{distance}}$. This covers towers, poles, chimneys and shadows (the shadow is the horizontal side).</li><li>A <b>height</b> and a <b>sloping length</b> (ladder, kite string, slide, wire): use $\\sin \\theta = \\frac{\\text{height}}{\\text{sloping length}}$.</li><li>A <b>horizontal distance</b> and a <b>sloping length</b>: use $\\cos \\theta$.</li></ul><p>If the angle is measured from the observer’s <b>eye</b>, the triangle starts at eye level: add the observer’s height to the height you find.</p><p>Give the exact answer first. If a decimal is asked for, rationalise and then put $\\sqrt{3} = 1.73$: for example $\\frac{120}{\\sqrt{3}} = 40\\sqrt{3} = 69.2$ m.</p>',
        fig: '<svg viewBox="0 0 440 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><line x1="60" y1="260" x2="300" y2="260" stroke="#0E3A8A" stroke-width="1.6"/><line x1="220" y1="260" x2="220" y2="52.2" stroke="#0E3A8A" stroke-width="5"/><line x1="100" y1="260" x2="220" y2="52.2" stroke="#FF6B0A" stroke-width="2.2"/><polyline points="206,260 206,246 220,246" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><path d="M 140 260 A 40 40 0 0 0 120 225.4" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="144" y="250" fill="#FF6B0A" font-weight="700">60°</text><g font-weight="700" fill="#0E3A8A"><text x="88" y="278">P</text><text x="214" y="278">B</text><text x="226" y="50">A</text><text x="150" y="282">15 m</text><text x="230" y="160">h</text></g><text x="250" y="140" fill="#5b6785" font-size="13">tan 60° = h / 15</text><text x="250" y="162" fill="#0E3A8A" font-size="13">h = 15√3 m</text><text x="250" y="184" fill="#5b6785" font-size="13">≈ 15 × 1.73 = 25.95 m</text></svg>',
        cap: 'A tower AB seen from P, 15 m from its foot, at an angle of elevation of 60°. Drawn to scale: the height is $15\\sqrt{3} \\approx 25.95$ m.',
        f: [['$h = d \\tan \\theta$', 'height from the horizontal distance d'], ['$L = \\frac{h}{\\sin \\theta}$', 'ladder, kite string or wire of length L reaching height h'], ['$x = L \\cos \\theta$', 'distance of the foot of a ladder from the wall'], ['Shadow $s = h \\cot \\theta$', 'the shadow is the horizontal side; θ is the sun’s elevation'], ['Height $=$ eye height $+ d \\tan \\theta$', 'when the angle is measured from the eye'], ['$\\sqrt{3} \\approx 1.73$, $\\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3} \\approx 0.577$', 'for decimals']],
        ex: [
          ['A tower stands vertically on the ground. From a point 15 m from its foot, the angle of elevation of its top is $60^{\\circ}$. Find the height of the tower.', '<p>Let AB be the tower, h m high, and P the point, with $PB = 15$ m and $\\angle APB = 60^{\\circ}$.</p><p>In right $\\triangle ABP$, $\\tan 60^{\\circ} = \\frac{AB}{PB}$, so $\\sqrt{3} = \\frac{h}{15}$ and $h = 15\\sqrt{3}$ m.</p><p>Taking $\\sqrt{3} = 1.73$, $h = 25.95$ m.</p>'],
          ['A kite is flying at a height of 60 m above the ground. Its string, tied to a point on the ground, makes an angle of $60^{\\circ}$ with the ground. Find the length of the string, assuming it is straight.', '<p>The string is the hypotenuse and the height is opposite the angle, so use sine: $\\sin 60^{\\circ} = \\frac{60}{L}$.</p><p>$\\frac{\\sqrt{3}}{2} = \\frac{60}{L}$, so $L = \\frac{120}{\\sqrt{3}} = \\frac{120\\sqrt{3}}{3} = 40\\sqrt{3}$ m.</p><p>Taking $\\sqrt{3} = 1.73$, $L = 69.2$ m.</p>'],
          ['An observer 1.5 m tall is 28.5 m away from a chimney. The angle of elevation of the top of the chimney from her eyes is $45^{\\circ}$. What is the height of the chimney?', '<p>The angle is measured from her eyes, 1.5 m above the ground. Let the top of the chimney be h m above eye level.</p><p>$\\tan 45^{\\circ} = \\frac{h}{28.5}$, so $h = 28.5$ m.</p><p>Height of the chimney $= 28.5 + 1.5 = 30$ m.</p>']
        ],
        rules: [['No sloping side in the question? Use tan.', 'Heights, distances and shadows only need $\\tan$ (or $\\cot$). Sin and cos are for ladders, strings and wires.'], ['Rationalise before substituting.', '$\\frac{120}{\\sqrt{3}}$ is $40\\sqrt{3} = 69.2$; dividing 120 by 1.73 gives 69.36, a slightly different decimal.']],
        hooks: [['“Up and across: tan”', 'Height over horizontal distance is the tangent of the angle.'], ['“Slope in the question: sin or cos”', 'A ladder or string is the hypotenuse.']],
        mist: ['Forgetting to add the observer’s height when the angle is from the eye.', 'Using $\\cos$ for the height reached by a ladder (height is opposite the angle at the ground, so it is $\\sin$).', 'Substituting 1.73 before rationalising, then rounding twice.'],
        board: 'Two- and three-mark questions use one triangle: a tower, a kite string, a ladder or a shadow. Case-based questions often start with a one-triangle part before a two-triangle part.',
        ask: ['MCQ', '2 marks', '3 marks', 'Case-based'],
        lab: 'tower'
      },
      {
        id: 'twotri', icon: '📏', name: 'Two angles, two right triangles',
        idea: '<p>When the question gives <b>two angles</b>, the figure has two right triangles that share a side, usually the height. Name the unknowns (say h for the height and x for the shorter horizontal distance), write one $\\tan$ equation from each triangle, and solve the pair.</p><p>Common patterns:</p><ul><li><b>Walking towards a tower:</b> the angle of elevation changes from α to β (β bigger) after walking d m. Then $\\tan \\beta = \\frac{h}{x}$ and $\\tan \\alpha = \\frac{h}{x + d}$.</li><li><b>Shadows:</b> the shadow is d m longer when the sun’s altitude is α than when it is β. Same equations.</li><li><b>Something on top of something:</b> a flagstaff or transmission tower on a building, seen from one point at two angles (bottom and top). The horizontal distance is common.</li><li><b>Opposite sides:</b> two poles on either side of a road, or two banks of a river; the two horizontal distances add up to the width.</li></ul><p>Quick checks for the walking pattern: angles 30° and 60° give $x = \\frac{d}{2}$ and $h = \\frac{d\\sqrt{3}}{2}$; angles 30° and 45° give $h = \\frac{d(\\sqrt{3} + 1)}{2}$; angles 45° and 60° give $h = \\frac{d(3 + \\sqrt{3})}{2}$. In an exam, show the full working, not just the shortcut.</p>',
        fig: '<svg viewBox="0 0 480 290" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><line x1="150" y1="250" x2="460" y2="250" stroke="#0E3A8A" stroke-width="1.6"/><line x1="420" y1="250" x2="420" y2="111.4" stroke="#0E3A8A" stroke-width="5"/><line x1="180" y1="250" x2="420" y2="111.4" stroke="#FF6B0A" stroke-width="2"/><line x1="340" y1="250" x2="420" y2="111.4" stroke="#FF6B0A" stroke-width="2"/><polyline points="406,250 406,236 420,236" fill="none" stroke="#0E3A8A" stroke-width="1.4"/><path d="M 220 250 A 40 40 0 0 0 214.6 230" fill="none" stroke="#FF6B0A" stroke-width="2"/><path d="M 370 250 A 30 30 0 0 0 355 224" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="224" y="244" fill="#FF6B0A" font-weight="700" font-size="13">30°</text><text x="372" y="242" fill="#FF6B0A" font-weight="700" font-size="13">60°</text><g font-weight="700" fill="#0E3A8A"><text x="172" y="270">D</text><text x="334" y="270">C</text><text x="414" y="270">B</text><text x="426" y="108">A</text><text x="246" y="272">40 m</text><text x="374" y="272">x</text><text x="428" y="186">h</text></g><text x="20" y="40" fill="#5b6785" font-size="13">△ABC: tan 60° = h / x</text><text x="20" y="62" fill="#5b6785" font-size="13">△ABD: tan 30° = h / (x + 40)</text><text x="20" y="90" fill="#0E3A8A" font-size="13" font-weight="700">x = 20 m, h = 20√3 m</text></svg>',
        cap: 'The shadow of tower AB is 40 m longer (BD instead of BC) when the sun’s altitude is 30° than when it is 60°. Drawn to scale: $BC = 20$ m, $BD = 60$ m and $AB = 20\\sqrt{3} \\approx 34.6$ m.',
        f: [['$\\tan \\beta = \\frac{h}{x}$, $\\tan \\alpha = \\frac{h}{x + d}$', 'walking d m towards the tower, angle α becomes β'], ['30° and 60°, distance d apart', '$x = \\frac{d}{2}$, $h = \\frac{d\\sqrt{3}}{2}$'], ['30° and 45°, distance d apart', '$h = x = \\frac{d(\\sqrt{3} + 1)}{2}$'], ['45° and 60°, distance d apart', '$x = \\frac{d(\\sqrt{3} + 1)}{2}$, $h = \\frac{d(3 + \\sqrt{3})}{2}$'], ['Opposite sides', '$h\\cot \\alpha + h\\cot \\beta =$ the whole width']],
        ex: [
          ['The shadow of a tower standing on level ground is found to be 40 m longer when the sun’s altitude is $30^{\\circ}$ than when it is $60^{\\circ}$. Find the height of the tower.', '<p>Let AB be the tower, h m high, BC the shorter shadow ($x$ m) and BD the longer one, so $CD = 40$ m.</p><p>In $\\triangle ABC$: $\\tan 60^{\\circ} = \\frac{h}{x}$, so $h = \\sqrt{3}x$.</p><p>In $\\triangle ABD$: $\\tan 30^{\\circ} = \\frac{h}{x + 40}$, so $x + 40 = \\sqrt{3}h = \\sqrt{3} \\times \\sqrt{3}x = 3x$.</p><p>So $2x = 40$, $x = 20$, and $h = 20\\sqrt{3}$ m, about $34.6$ m (taking $\\sqrt{3} = 1.73$).</p>'],
          ['From a point on the ground, the angles of elevation of the bottom and the top of a transmission tower fixed at the top of a 20 m high building are $45^{\\circ}$ and $60^{\\circ}$. Find the height of the tower.', '<p>Let the point be P, the building BC (20 m) and the tower CD (h m) on top of it, with the foot B of the building x m from P.</p><p>Bottom of the tower: $\\tan 45^{\\circ} = \\frac{20}{x}$, so $x = 20$ m.</p><p>Top of the tower: $\\tan 60^{\\circ} = \\frac{20 + h}{20}$, so $20 + h = 20\\sqrt{3}$.</p><p>$h = 20\\sqrt{3} - 20 = 20(\\sqrt{3} - 1)$ m, about $20 \\times 0.73 = 14.6$ m.</p>'],
          ['Two poles of equal height stand on either side of a road 80 m wide. From a point on the road between them, the angles of elevation of their tops are $60^{\\circ}$ and $30^{\\circ}$. Find the height of the poles and the distances of the point from them.', '<p>Let each pole be h m high and the point be x m from the pole seen at $60^{\\circ}$, so $(80 - x)$ m from the other.</p><p>$\\tan 60^{\\circ} = \\frac{h}{x}$ gives $h = \\sqrt{3}x$; $\\tan 30^{\\circ} = \\frac{h}{80 - x}$ gives $80 - x = \\sqrt{3}h = 3x$.</p><p>So $x = 20$ m, the other distance is 60 m, and $h = 20\\sqrt{3}$ m (about 34.6 m).</p>']
        ],
        rules: [['Two angles, two triangles, two equations.', 'Write one tan equation from each triangle before you do any algebra.'], ['Let x be the shorter horizontal distance.', 'Then the longer one is $x + d$ (same side) or $\\text{width} - x$ (opposite sides).']],
        hooks: [['“Bigger angle, nearer point”', 'As you walk towards a tower, the angle of elevation grows, so the 60° point is the nearer one.'], ['“Share the height”', 'The height is the side both triangles have, so write it twice and equate.']],
        mist: ['Taking the distance walked as the distance from the tower.', 'Forgetting to subtract the building’s height when the question asks for the tower on top.', 'Putting the larger angle at the farther point.'],
        board: 'The long-answer question in this unit is very often a two-triangle problem (walking towards a tower, a flagstaff on a building, a balloon or an aeroplane seen at two angles). Case-based questions build up to it in three parts.',
        ask: ['3 marks', '5 marks', 'Case-based'],
        lab: 'steps'
      },
      {
        id: 'depress', icon: '🏢', name: 'Looking down: angles of depression',
        idea: '<p>Many problems put the observer high up: on a lighthouse, a building, a bridge or a balloon. The angle of depression is at the top, between the horizontal and the line of sight. Move it down: it equals the angle of elevation at the object, inside the right triangle. Then work as before with $\\tan$.</p><ul><li><b>Two objects on the same side</b> (two ships in line with a lighthouse, a car approaching a tower): the distance between them is the <b>difference</b> $H\\cot \\alpha - H\\cot \\beta$.</li><li><b>Two objects on opposite sides</b> (the two banks of a river seen from a bridge): the distance is the <b>sum</b> $H\\cot \\alpha + H\\cot \\beta$.</li><li><b>Top and bottom of a shorter building:</b> from the top of a tall building, the angles of depression of the top and foot of a shorter one are α and β. The horizontal distance x is common: $H = x\\tan \\beta$ and $H - b = x\\tan \\alpha$.</li></ul>',
        fig: '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><line x1="60" y1="270" x2="340" y2="270" stroke="#0E3A8A" stroke-width="1.6"/><line x1="100" y1="270" x2="100" y2="81" stroke="#0E3A8A" stroke-width="6"/><line x1="289" y1="270" x2="289" y2="190" stroke="#0E3A8A" stroke-width="6"/><line x1="100" y1="81" x2="340" y2="81" stroke="#5b6785" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="100" y1="81" x2="289" y2="190" stroke="#FF6B0A" stroke-width="2"/><line x1="100" y1="81" x2="289" y2="270" stroke="#FF6B0A" stroke-width="2"/><line x1="100" y1="190" x2="289" y2="190" stroke="#5b6785" stroke-width="1" stroke-dasharray="3 4"/><path d="M 195 81 A 95 95 0 0 1 182.3 128.5" fill="none" stroke="#FF6B0A" stroke-width="2"/><path d="M 140 81 A 40 40 0 0 1 128.3 109.3" fill="none" stroke="#FF6B0A" stroke-width="2"/><text x="200" y="104" fill="#FF6B0A" font-weight="700" font-size="13">30°</text><text x="144" y="101" fill="#FF6B0A" font-weight="700" font-size="13">45°</text><g font-weight="700" fill="#0E3A8A"><text x="92" y="74">A</text><text x="92" y="290">B</text><text x="296" y="186">C</text><text x="296" y="290">D</text><text x="300" y="236">8 m</text><text x="74" y="180">H</text><text x="190" y="290">x</text></g></svg>',
        cap: 'From the top A of a tall building AB, the angles of depression of the top C and the foot D of an 8 m building CD are 30° and 45°. Drawn to scale: $H = x = 4(3 + \\sqrt{3}) \\approx 18.92$ m.',
        f: [['Distance of an object $= H \\cot \\theta$', 'H is the height of the observer, θ the angle of depression'], ['Same side', 'distance between the objects $= H(\\cot \\alpha - \\cot \\beta)$'], ['Opposite sides', 'distance between the objects $= H(\\cot \\alpha + \\cot \\beta)$'], ['Top and foot of a building of height b', '$H = x\\tan \\beta$ and $H - b = x\\tan \\alpha$'], ['30° and 45° on opposite sides of a bridge of height h', 'width of the river $= h(\\sqrt{3} + 1)$']],
        ex: [
          ['The angles of depression of the top and the bottom of an 8 m tall building from the top of a multi-storeyed building are $30^{\\circ}$ and $45^{\\circ}$. Find the height of the multi-storeyed building and the distance between the two buildings.', '<p>Let AB be the tall building, H m high, CD the 8 m building, and $BD = x$ m. The angles of depression equal the angles of elevation at C and D.</p><p>Foot D: $\\tan 45^{\\circ} = \\frac{H}{x}$, so $x = H$.</p><p>Top C (8 m up): $\\tan 30^{\\circ} = \\frac{H - 8}{x}$, so $H - 8 = \\frac{H}{\\sqrt{3}}$.</p><p>$H\\left(1 - \\frac{1}{\\sqrt{3}}\\right) = 8$, so $H = \\frac{8\\sqrt{3}}{\\sqrt{3} - 1} = \\frac{8\\sqrt{3}(\\sqrt{3} + 1)}{2} = 4(3 + \\sqrt{3})$ m.</p><p>Both the height and the distance are $4(3 + \\sqrt{3})$ m, about $4 \\times 4.73 = 18.92$ m.</p>'],
          ['From a point on a bridge across a river, the angles of depression of the banks on opposite sides are $30^{\\circ}$ and $45^{\\circ}$. If the bridge is 3 m above the water, find the width of the river.', '<p>Let P be the point, 3 m above the water, and the banks be B and C on opposite sides of the foot D.</p><p>$BD = 3\\cot 30^{\\circ} = 3\\sqrt{3}$ m and $DC = 3\\cot 45^{\\circ} = 3$ m.</p><p>Width $= 3\\sqrt{3} + 3 = 3(\\sqrt{3} + 1)$ m, about $3 \\times 2.73 = 8.19$ m.</p>'],
          ['As seen from the top of a lighthouse 75 m above sea level, the angle of depression of a ship changes from $30^{\\circ}$ to $45^{\\circ}$ as the ship sails straight towards the lighthouse. Find the distance travelled by the ship.', '<p>At $30^{\\circ}$ the ship is $75\\cot 30^{\\circ} = 75\\sqrt{3}$ m from the foot; at $45^{\\circ}$ it is $75\\cot 45^{\\circ} = 75$ m away.</p><p>Distance travelled $= 75\\sqrt{3} - 75 = 75(\\sqrt{3} - 1)$ m, about $75 \\times 0.73 = 54.75$ m.</p>']
        ],
        rules: [['Same side: subtract. Opposite sides: add.', 'Sketch where the two objects are before deciding.'], ['The angle of depression never goes inside the triangle at the top.', 'Inside the triangle at the top is $90^{\\circ} - \\theta$; use the equal angle at the object instead.']],
        hooks: [['“Depression up top, elevation down below”', 'The same angle, seen from the two ends of the line of sight.'], ['“Nearer object, bigger angle of depression”', 'The ship gets closer as the angle grows from 30° to 45°.']],
        mist: ['Using $\\tan(90^{\\circ} - \\theta)$ by putting the angle against the vertical.', 'Adding the distances of two ships on the same side.', 'Forgetting that the shorter building’s height comes off H in the upper triangle.'],
        board: 'Lighthouses, bridges, balconies and drones are favourite settings for three-, four- and five-mark questions. The figure is usually not given: drawing a correct figure earns marks on its own.',
        ask: ['3 marks', '5 marks', 'Case-based'],
        lab: 'twolab'
      },
      {
        id: 'answers', icon: '🧮', name: 'Surds, decimals and setting out the answer',
        idea: '<p>Answers in this chapter come out in surds like $20\\sqrt{3}$ or $\\frac{50}{\\sqrt{3} - 1}$. Write the exact answer first, simplified:</p><ul><li><b>Rationalise</b> a single surd: $\\frac{30}{\\sqrt{3}} = \\frac{30\\sqrt{3}}{3} = 10\\sqrt{3}$.</li><li>Rationalise $\\sqrt{3} \\pm 1$ with the conjugate: $\\frac{50}{\\sqrt{3} - 1} = \\frac{50(\\sqrt{3} + 1)}{(\\sqrt{3} - 1)(\\sqrt{3} + 1)} = \\frac{50(\\sqrt{3} + 1)}{2} = 25(\\sqrt{3} + 1)$.</li></ul><p>If the question asks for a decimal, it will normally say “take $\\sqrt{3} = 1.73$” (some questions use 1.732). Substitute only at the end: $25(\\sqrt{3} + 1) = 25 \\times 2.73 = 68.25$ m. In this studio all decimal answers use $\\sqrt{3} = 1.73$, and the labs accept answers within 1%.</p><p>Set out every solution the same way: a labelled figure, “Let the height be h m”, the triangle and the ratio, the equation, the solution, and a final sentence with the unit.</p>',
        f: [['$\\frac{a}{\\sqrt{3}} = \\frac{a\\sqrt{3}}{3}$', 'rationalise a single surd'], ['$\\frac{a}{\\sqrt{3} - 1} = \\frac{a(\\sqrt{3} + 1)}{2}$', 'multiply by the conjugate'], ['$\\frac{a}{\\sqrt{3} + 1} = \\frac{a(\\sqrt{3} - 1)}{2}$', 'the other conjugate'], ['$\\sqrt{3} \\approx 1.73$', 'so $\\sqrt{3} + 1 \\approx 2.73$, $\\sqrt{3} - 1 \\approx 0.73$, $3 + \\sqrt{3} \\approx 4.73$'], ['$\\sqrt{2} \\approx 1.41$', 'rarely needed: 45° problems usually give whole numbers']],
        ex: [
          ['Simplify $\\frac{90}{\\sqrt{3}}$ and give its value, taking $\\sqrt{3} = 1.73$.', '<p>$\\frac{90}{\\sqrt{3}} = \\frac{90\\sqrt{3}}{3} = 30\\sqrt{3} = 30 \\times 1.73 = 51.9$.</p>'],
          ['A tower is h m high, where $h(\\sqrt{3} - 1) = 50$. Find h in surd form and as a decimal.', '<p>$h = \\frac{50}{\\sqrt{3} - 1} = \\frac{50(\\sqrt{3} + 1)}{3 - 1} = 25(\\sqrt{3} + 1)$ m.</p><p>Taking $\\sqrt{3} = 1.73$: $h = 25 \\times 2.73 = 68.25$ m.</p>']
        ],
        rules: [['Exact first, decimal last.', 'Round only the final answer, normally to two decimal places.'], ['Use the value the question gives.', 'If it says $\\sqrt{3} = 1.732$, use that; otherwise leave the answer in surd form or use 1.73.']],
        hooks: [['“Root 3 is 1.73, root 3 plus 1 is 2.73”', 'Two decimals that save time in almost every question.'], ['“Conjugate kills the root”', '$(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 3 - 1 = 2$.']],
        mist: ['Dividing by 1.73 instead of rationalising first.', 'Leaving $\\frac{a}{\\sqrt{3}}$ unrationalised in the final answer.', 'Leaving out the unit (m) in the last line.'],
        board: 'Marking schemes give a mark for the figure, for the correct ratio equation and for the final answer. A correct surd answer earns full marks unless the question asks for a decimal.',
        ask: ['2 marks', '3 marks'],
        lab: 'onelab'
      }
    ],
    sheet: [
      { h: 'Values you need', head: ['Ratio', '$30^{\\circ}$', '$45^{\\circ}$', '$60^{\\circ}$'], rows: [['$\\sin$', '$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{\\sqrt{3}}{2}$'], ['$\\cos$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$'], ['$\\tan$', '$\\frac{1}{\\sqrt{3}} \\approx 0.577$', '$1$', '$\\sqrt{3} \\approx 1.73$'], ['$\\cot$', '$\\sqrt{3}$', '$1$', '$\\frac{1}{\\sqrt{3}}$']] },
      { h: 'Which ratio?', head: ['You know and want', 'Use'], rows: [['height and horizontal distance', '$\\tan \\theta = \\frac{\\text{height}}{\\text{distance}}$'], ['height and sloping length (ladder, string, wire)', '$\\sin \\theta = \\frac{\\text{height}}{\\text{length}}$'], ['horizontal distance and sloping length', '$\\cos \\theta = \\frac{\\text{distance}}{\\text{length}}$'], ['shadow of a pole', 'shadow $= h\\cot \\theta$']] },
      { h: 'Two-triangle patterns (to check your answer)', head: ['Situation', 'Result'], rows: [['Walk d towards a tower, 30° to 60°', '$x = \\frac{d}{2}$, $h = \\frac{d\\sqrt{3}}{2}$'], ['Walk d towards a tower, 30° to 45°', '$h = \\frac{d(\\sqrt{3} + 1)}{2}$'], ['Walk d towards a tower, 45° to 60°', '$h = \\frac{d(3 + \\sqrt{3})}{2}$'], ['Objects on the same side, from height H', 'distance apart $= H(\\cot \\alpha - \\cot \\beta)$'], ['Objects on opposite sides, from height H', 'distance apart $= H(\\cot \\alpha + \\cot \\beta)$']], note: 'Answers are exact surds first; for a decimal, rationalise and take $\\sqrt{3} = 1.73$ unless the question gives another value.' }
    ],
    labs: [
      {
        id: 'tower', icon: '🗼', title: 'Tower and angle explorer', type: 'custom',
        desc: 'Set the angle of elevation, the distance and the observer’s eye height and see the height of the tower, exactly and as a decimal. Switch to two angles to watch the walking-towards-the-tower problem solve itself.',
        html: function (S) {
          if (S.m == null) { S.m = 'one'; S.th = 60; S.d = 20; S.e = 0; S.al = 30; S.be = 60; S.dd = 40; }
          var sl = function (k, lab, min, max, step, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b> ' + u + '</label>'; };
          return '<div class="oc-ctl"><label>Problem</label><button type="button" class="oc-pill" data-act="m:one" aria-pressed="' + (S.m === 'one') + '">One angle</button><button type="button" class="oc-pill" data-act="m:two" aria-pressed="' + (S.m === 'two') + '">Two angles: walking closer</button></div>' +
            (S.m === 'one' ? sl('th', 'Angle of elevation', 30, 60, 15, '°') + sl('d', 'Distance from the foot of the tower', 5, 60, 1, 'm') + sl('e', 'Height of the observer’s eye', 0, 2, 0.5, 'm')
              : sl('al', 'Angle at the far point', 30, 45, 15, '°') + sl('be', 'Angle at the near point', 45, 60, 15, '°') + sl('dd', 'Distance walked towards the tower', 10, 60, 2, 'm')) +
            '<canvas id="twcv" style="width:100%;height:280px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;margin-top:8px"></canvas><div id="twout" class="oc-out"></div>';
        },
        update: function (S, api) {
          var out = api.$('#twout'), c = api.$('#twcv'); if (!out) return;
          if (S.m === 'one') {
            var t = S.th, d = S.d, e = S.e, ex = t === 45 ? String(d) : t === 60 ? surd(0, d, 1) : surd(0, d, 3), hv = t === 45 ? d : t === 60 ? sv(0, d, 1) : sv(0, d, 3);
            var hr = d * Math.tan(t * DEG), H = e + hr;
            out.innerHTML = '<div class="oc-eq">$\\tan ' + t + '^{\\circ} = \\frac{h}{' + d + '}$, so $h = ' + d + ' \\times ' + TAN[t] + (t === 30 ? ' = \\frac{' + d + '}{\\sqrt{3}}' : '') + ' = ' + ex + '$ m</div>' +
              '<p style="color:var(--ink);margin:8px 0 0">Height of the tower $= ' + (e > 0 ? e + ' + ' : '') + ex + '$ m, about <b>' + d2(e + hv) + ' m</b> (taking $\\sqrt{3} = 1.73$' + (t === 30 ? ', after rationalising' : '') + ').</p>' +
              '<p class="oc-small">Line of sight from the eye to the top: about ' + api.num(d / Math.cos(t * DEG), 2) + ' m. ' + (e > 0 ? 'The angle is measured from the eye, so the eye height is added to $d\\tan \\theta$.' : 'Raise the eye height to see why it must be added.') + ' Doubling the distance doubles the height; changing the angle from 30° to 60° multiplies it by 3.</p>';
            if (!c) return;
            var bx = box(api, c, -4, d + 6, -2, H + 3, 280);
            api.plot(c, { x: bx.x, y: bx.y,
              segs: [{ x1: -4, y1: 0, x2: d + 6, y2: 0, col: '#0E3A8A', w: 1.6 }, { x1: d, y1: 0, x2: d, y2: H, col: '#0E3A8A', w: 5 }, { x1: 0, y1: 0, x2: 0, y2: e, col: '#0E3A8A', w: 3 },
                { x1: 0, y1: e, x2: d, y2: e, col: '#5b6785', w: 1.2, dash: [6, 4] }, { x1: 0, y1: e, x2: d, y2: H, col: '#FF6B0A', w: 2.4 }],
              pts: [{ x: 0, y: e, label: 'eye', col: '#FF6B0A' }, { x: d, y: H, label: 'top' }, { x: d, y: 0, label: 'foot' }] });
            return;
          }
          var a = S.al, b = S.be, dd = S.dd;
          if (a >= b) { out.innerHTML = '<div class="oc-alert">Make the angle at the near point bigger than the angle at the far point: the angle of elevation grows as you walk towards the tower.</div>'; if (c) api.plot(c, { x: [0, 10], y: [0, 5] }); return; }
          var xT, xv, hT, hv2, solve, xr = a === 30 && b === 60 ? dd / 2 : dd / (Math.sqrt(3) - 1), hr2 = xr * Math.tan(b * DEG);
          if (a === 30 && b === 60) { xT = fr(dd, 2); xv = dd / 2; hT = surd(0, dd, 2); hv2 = sv(0, dd, 2); solve = 'From the first, $h = \\sqrt{3}x$. From the second, $x + ' + dd + ' = \\sqrt{3}h = 3x$, so $2x = ' + dd + '$.'; }
          else if (a === 30) { xT = surd(dd, dd, 2); xv = sv(dd, dd, 2); hT = xT; hv2 = xv; solve = 'From the first, $h = x$. From the second, $x + ' + dd + ' = \\sqrt{3}h = \\sqrt{3}x$, so $x = \\frac{' + dd + '}{\\sqrt{3} - 1} = \\frac{' + dd + '(\\sqrt{3} + 1)}{2}$.'; }
          else { xT = surd(dd, dd, 2); xv = sv(dd, dd, 2); hT = surd(3 * dd, dd, 2); hv2 = sv(3 * dd, dd, 2); solve = 'From the first, $h = \\sqrt{3}x$. From the second, $x + ' + dd + ' = h = \\sqrt{3}x$, so $x = \\frac{' + dd + '}{\\sqrt{3} - 1} = \\frac{' + dd + '(\\sqrt{3} + 1)}{2}$, and $h = \\sqrt{3}x = \\frac{' + dd + '(3 + \\sqrt{3})}{2}$.'; }
          out.innerHTML = '<div class="oc-eq">$\\tan ' + b + '^{\\circ} = \\frac{h}{x}$ and $\\tan ' + a + '^{\\circ} = \\frac{h}{x + ' + dd + '}$</div><p style="color:var(--ink);margin:8px 0 0">' + solve + '</p>' +
            '<p style="color:var(--ink)">Distance of the near point from the foot: $x = ' + xT + '$ m, about <b>' + d2(xv) + ' m</b>. Height of the tower: $h = ' + hT + '$ m, about <b>' + d2(hv2) + ' m</b> (taking $\\sqrt{3} = 1.73$).</p>';
          if (!c) return;
          var F = dd + xr, bx2 = box(api, c, -4, F + 5, -2, hr2 + 3, 280);
          api.plot(c, { x: bx2.x, y: bx2.y,
            segs: [{ x1: -4, y1: 0, x2: F + 5, y2: 0, col: '#0E3A8A', w: 1.6 }, { x1: F, y1: 0, x2: F, y2: hr2, col: '#0E3A8A', w: 5 }, { x1: 0, y1: 0, x2: F, y2: hr2, col: '#FF6B0A', w: 2 }, { x1: dd, y1: 0, x2: F, y2: hr2, col: '#FF6B0A', w: 2.4 }],
            pts: [{ x: 0, y: 0, label: a + '°', col: '#FF6B0A' }, { x: dd, y: 0, label: b + '°', col: '#FF6B0A' }, { x: F, y: hr2, label: 'top' }] });
        },
        act: function (a, S) { if (a.indexOf('m:') === 0) S.m = a.slice(2); }
      },
      {
        id: 'onelab', icon: '📐', title: 'One-triangle problems', type: 'calc',
        desc: 'Towers, ladders, kites and shadows with fresh numbers. Where a decimal is needed, take √3 = 1.73 (answers within 1% are accepted).',
        gens: [
          { name: 'Height of a tower', gen: function (R) {
            var c = R.int(0, 2), d, k;
            if (c === 0) { d = R.int(5, 40); return { q: 'From a point on level ground <b>' + d + ' m</b> from the foot of a vertical tower, the angle of elevation of the top of the tower is $60^{\\circ}$. Find the height of the tower (take $\\sqrt{3} = 1.73$).', ans: sv(0, d, 1), unit: 'm', tol: 0.01, dp: 2,
              steps: 'Let the height be h m. $\\tan 60^{\\circ} = \\frac{h}{' + d + '}$, so $h = ' + d + '\\sqrt{3}$ m $= ' + d + ' \\times 1.73 = ' + d2(sv(0, d, 1)) + '$ m.' }; }
            if (c === 1) { d = R.int(8, 80); return { q: 'The angle of elevation of the top of a pole from a point <b>' + d + ' m</b> away from its foot is $45^{\\circ}$. How tall is the pole?', ans: d, unit: 'm', tol: 0, dp: 0,
              steps: '$\\tan 45^{\\circ} = \\frac{h}{' + d + '}$ and $\\tan 45^{\\circ} = 1$, so $h = ' + d + '$ m.' }; }
            k = R.int(4, 30); return { q: 'A point on the ground is <b>$' + k + '\\sqrt{3}$ m</b> from the foot of a tower, and the angle of elevation of the top from it is $30^{\\circ}$. Find the height of the tower.', ans: k, unit: 'm', tol: 0, dp: 0,
              steps: '$\\tan 30^{\\circ} = \\frac{h}{' + k + '\\sqrt{3}}$, so $h = ' + k + '\\sqrt{3} \\times \\frac{1}{\\sqrt{3}} = ' + k + '$ m.' };
          } },
          { name: 'Ladder against a wall', gen: function (R) {
            var c = R.int(0, 3), L = 2 * R.int(2, 10), k = R.int(3, 12);
            if (c === 0) return { q: 'A ladder <b>' + L + ' m</b> long rests against a vertical wall and makes an angle of $30^{\\circ}$ with the ground. How high up the wall does it reach?', ans: L / 2, unit: 'm', tol: 0, dp: 1,
              steps: 'The ladder is the hypotenuse and the height is opposite the $30^{\\circ}$ angle: $\\sin 30^{\\circ} = \\frac{h}{' + L + '}$, so $h = ' + L + ' \\times \\frac{1}{2} = ' + (L / 2) + '$ m.' };
            if (c === 1) return { q: 'A ladder <b>' + L + ' m</b> long leans against a wall, making an angle of $60^{\\circ}$ with the ground. How far is its foot from the wall?', ans: L / 2, unit: 'm', tol: 0, dp: 1,
              steps: 'The distance from the wall is adjacent to the $60^{\\circ}$ angle: $\\cos 60^{\\circ} = \\frac{x}{' + L + '}$, so $x = ' + L + ' \\times \\frac{1}{2} = ' + (L / 2) + '$ m.' };
            if (c === 2) return { q: 'A ladder <b>' + L + ' m</b> long leans against a wall, making an angle of $60^{\\circ}$ with the ground. How high up the wall does it reach? (Take $\\sqrt{3} = 1.73$.)', ans: sv(0, L, 2), unit: 'm', tol: 0.01, dp: 2,
              steps: '$\\sin 60^{\\circ} = \\frac{h}{' + L + '}$, so $h = ' + L + ' \\times \\frac{\\sqrt{3}}{2} = ' + surd(0, L, 2) + '$ m $= ' + d2(sv(0, L, 2)) + '$ m.' };
            return { q: 'A ladder <b>$' + k + '\\sqrt{2}$ m</b> long rests against a wall at an angle of $45^{\\circ}$ to the ground. How high up the wall does it reach?', ans: k, unit: 'm', tol: 0, dp: 0,
              steps: '$\\sin 45^{\\circ} = \\frac{h}{' + k + '\\sqrt{2}}$, so $h = ' + k + '\\sqrt{2} \\times \\frac{1}{\\sqrt{2}} = ' + k + '$ m.' };
          } },
          { name: 'Kite string', gen: function (R) {
            var c = R.int(0, 1), H = R.int(20, 90), k = R.int(5, 30);
            if (c === 0) return { q: 'A kite is flying at a height of <b>' + H + ' m</b>. Its string makes an angle of $30^{\\circ}$ with the level ground. Find the length of the string, assuming it is straight.', ans: 2 * H, unit: 'm', tol: 0, dp: 0,
              steps: 'The string is the hypotenuse: $\\sin 30^{\\circ} = \\frac{' + H + '}{L}$, so $\\frac{1}{2} = \\frac{' + H + '}{L}$ and $L = ' + (2 * H) + '$ m.' };
            H = 3 * k;
            return { q: 'A kite is flying at a height of <b>' + H + ' m</b>. Its string makes an angle of $60^{\\circ}$ with the ground. Find the length of the string, assuming it is straight (take $\\sqrt{3} = 1.73$).', ans: sv(0, 2 * k, 1), unit: 'm', tol: 0.01, dp: 2,
              steps: '$\\sin 60^{\\circ} = \\frac{' + H + '}{L}$, so $L = \\frac{' + H + '}{\\sqrt{3}/2} = \\frac{' + (2 * H) + '}{\\sqrt{3}} = \\frac{' + (2 * H) + '\\sqrt{3}}{3} = ' + surd(0, 2 * k, 1) + '$ m $= ' + (2 * k) + ' \\times 1.73 = ' + d2(sv(0, 2 * k, 1)) + '$ m.' };
          } },
          { name: 'Shadows and the sun', gen: function (R) {
            var c = R.int(0, 3), H = R.int(4, 40), k = R.int(2, 15);
            if (c === 0) { H = 3 * k; return { q: 'A pole <b>' + H + ' m</b> high stands on level ground. Find the length of its shadow when the sun’s altitude is $60^{\\circ}$ (take $\\sqrt{3} = 1.73$).', ans: sv(0, k, 1), unit: 'm', tol: 0.01, dp: 2,
              steps: 'The shadow s is the horizontal side: $\\tan 60^{\\circ} = \\frac{' + H + '}{s}$, so $s = \\frac{' + H + '}{\\sqrt{3}} = \\frac{' + H + '\\sqrt{3}}{3} = ' + surd(0, k, 1) + '$ m $= ' + d2(sv(0, k, 1)) + '$ m.' }; }
            if (c === 1) return { q: 'A tree <b>' + H + ' m</b> tall casts a shadow on level ground when the sun’s altitude is $30^{\\circ}$. How long is the shadow? (Take $\\sqrt{3} = 1.73$.)', ans: sv(0, H, 1), unit: 'm', tol: 0.01, dp: 2,
              steps: '$\\tan 30^{\\circ} = \\frac{' + H + '}{s}$, so $s = ' + H + '\\sqrt{3}$ m $= ' + H + ' \\times 1.73 = ' + d2(sv(0, H, 1)) + '$ m.' };
            if (c === 2) return { q: 'A pole <b>' + H + ' m</b> high casts a shadow <b>$' + H + '\\sqrt{3}$ m</b> long. Find the angle of elevation of the sun, in degrees.', ans: 30, unit: '°', tol: 0, dp: 0,
              steps: '$\\tan \\theta = \\frac{' + H + '}{' + H + '\\sqrt{3}} = \\frac{1}{\\sqrt{3}} = \\tan 30^{\\circ}$, so $\\theta = 30^{\\circ}$.' };
            H = 3 * k;
            return { q: 'A pole <b>' + H + ' m</b> high casts a shadow <b>$' + k + '\\sqrt{3}$ m</b> long. Find the angle of elevation of the sun, in degrees.', ans: 60, unit: '°', tol: 0, dp: 0,
              steps: '$\\tan \\theta = \\frac{' + H + '}{' + k + '\\sqrt{3}} = \\frac{3}{\\sqrt{3}} = \\sqrt{3} = \\tan 60^{\\circ}$, so $\\theta = 60^{\\circ}$.' };
          } }
        ]
      },
      {
        id: 'twolab', icon: '📏', title: 'Two-triangle problems', type: 'calc',
        desc: 'Walking towards a tower, two cars seen from a tower, poles across a road, and a tower seen from a building. Take √3 = 1.73 for decimals.',
        gens: [
          { name: 'Walking towards a tower', gen: function (R) {
            var pr = R.pick([[30, 60], [30, 45], [45, 60]]), a = pr[0], b = pr[1], d = 2 * R.int(5, 40), hT, hv, w;
            if (a === 30 && b === 60) { hT = surd(0, d, 2); hv = sv(0, d, 2); w = 'From the first, $h = \\sqrt{3}x$. From the second, $x + ' + d + ' = \\sqrt{3}h = 3x$, so $x = ' + (d / 2) + '$ and $h = ' + hT + '$ m'; }
            else if (a === 30) { hT = surd(d, d, 2); hv = sv(d, d, 2); w = 'From the first, $h = x$. From the second, $x + ' + d + ' = \\sqrt{3}x$, so $x = \\frac{' + d + '}{\\sqrt{3} - 1} = \\frac{' + d + '(\\sqrt{3} + 1)}{2}$ and $h = x = ' + hT + '$ m'; }
            else { hT = surd(3 * d, d, 2); hv = sv(3 * d, d, 2); w = 'From the first, $h = \\sqrt{3}x$. From the second, $x + ' + d + ' = h = \\sqrt{3}x$, so $x = \\frac{' + d + '}{\\sqrt{3} - 1} = ' + surd(d, d, 2) + '$ and $h = \\sqrt{3}x = \\frac{' + d + '(3 + \\sqrt{3})}{2} = ' + hT + '$ m'; }
            return { q: 'The angle of elevation of the top of a tower from a point on level ground is $' + a + '^{\\circ}$. After walking <b>' + d + ' m</b> straight towards the tower, it becomes $' + b + '^{\\circ}$. Find the height of the tower (take $\\sqrt{3} = 1.73$).', ans: hv, unit: 'm', tol: 0.01, dp: 2,
              steps: 'Let the height be h m and the second point be x m from the foot. Then $\\tan ' + b + '^{\\circ} = \\frac{h}{x}$ and $\\tan ' + a + '^{\\circ} = \\frac{h}{x + ' + d + '}$. ' + w + ' $= ' + d2(hv) + '$ m.' };
          } },
          { name: 'Two cars seen from a tower', gen: function (R) {
            var pr = R.pick([[30, 60], [30, 45], [45, 60]]), a = pr[0], b = pr[1], k = R.int(5, 30), H, far, near, dT, dv;
            if (a === 30 && b === 60) { H = 3 * k; far = surd(0, H, 1); near = surd(0, k, 1); dT = surd(0, 2 * k, 1); dv = sv(0, 2 * k, 1); }
            else if (a === 30) { H = R.int(10, 100); far = surd(0, H, 1); near = String(H); dT = surd(-H, H, 1); dv = sv(-H, H, 1); }
            else { H = 3 * k; far = String(H); near = surd(0, k, 1); dT = surd(3 * k, -k, 1); dv = sv(3 * k, -k, 1); }
            return { q: 'From the top of a tower <b>' + H + ' m</b> high, the angles of depression of two cars on the same side of the tower, in line with its foot, are $' + a + '^{\\circ}$ and $' + b + '^{\\circ}$. Find the distance between the cars (take $\\sqrt{3} = 1.73$).', ans: dv, unit: 'm', tol: 0.01, dp: 2,
              steps: 'The angles of depression equal the angles of elevation at the cars. Far car: distance $= ' + H + '\\cot ' + a + '^{\\circ} = ' + H + ' \\times ' + COT[a] + ' = ' + far + '$ m. Near car: $' + H + '\\cot ' + b + '^{\\circ} = ' + H + ' \\times ' + COT[b] + ' = ' + near + '$ m. Same side, so subtract: $' + far + ' - ' + near + ' = ' + dT + '$ m $= ' + d2(dv) + '$ m.' };
          } },
          { name: 'Poles across a road', gen: function (R) {
            var m = R.int(5, 30), w = 4 * m, askH = R.int(0, 1);
            var st = 'Let each pole be h m high and the point be x m from the pole seen at $60^{\\circ}$. Then $\\tan 60^{\\circ} = \\frac{h}{x}$ gives $h = \\sqrt{3}x$, and $\\tan 30^{\\circ} = \\frac{h}{' + w + ' - x}$ gives $' + w + ' - x = \\sqrt{3}h = 3x$. So $4x = ' + w + '$, $x = ' + m + '$ m, the other distance is ' + (3 * m) + ' m, and $h = ' + m + '\\sqrt{3}$ m $= ' + d2(sv(0, m, 1)) + '$ m.';
            return { q: 'Two poles of equal height stand on either side of a road <b>' + w + ' m</b> wide. From a point on the road between them, the angles of elevation of their tops are $60^{\\circ}$ and $30^{\\circ}$. ' + (askH ? 'Find the height of the poles (take $\\sqrt{3} = 1.73$).' : 'How far is the point from the pole whose top is seen at $30^{\\circ}$?'),
              ans: askH ? sv(0, m, 1) : 3 * m, unit: 'm', tol: askH ? 0.01 : 0, dp: askH ? 2 : 0, steps: st };
          } },
          { name: 'Tower seen from a building', gen: function (R) {
            var c = R.int(0, 2), b, k, hT, hv, st, q;
            if (c === 0) { b = R.int(5, 30); hT = surd(b, b, 1); hv = sv(b, b, 1);
              q = 'From the top of a building <b>' + b + ' m</b> high, the angle of elevation of the top of a tower is $60^{\\circ}$ and the angle of depression of its foot is $45^{\\circ}$. Find the height of the tower (take $\\sqrt{3} = 1.73$).';
              st = 'Let the horizontal distance be x m. Depression of the foot: $\\tan 45^{\\circ} = \\frac{' + b + '}{x}$, so $x = ' + b + '$. Above the roof level: $\\tan 60^{\\circ} = \\frac{y}{' + b + '}$, so $y = ' + b + '\\sqrt{3}$. Height of the tower $= ' + b + ' + ' + b + '\\sqrt{3} = ' + hT + '$ m $= ' + d2(hv) + '$ m.'; }
            else if (c === 1) { k = R.int(3, 15); b = 3 * k; hT = surd(3 * k, k, 1); hv = sv(3 * k, k, 1);
              q = 'From the top of a building <b>' + b + ' m</b> high, the angle of elevation of the top of a tower is $30^{\\circ}$ and the angle of depression of its foot is $45^{\\circ}$. Find the height of the tower (take $\\sqrt{3} = 1.73$).';
              st = 'Depression of the foot: $\\tan 45^{\\circ} = \\frac{' + b + '}{x}$, so $x = ' + b + '$ m. Above the roof level: $\\tan 30^{\\circ} = \\frac{y}{' + b + '}$, so $y = \\frac{' + b + '}{\\sqrt{3}} = ' + surd(0, k, 1) + '$. Height of the tower $= ' + b + ' + ' + surd(0, k, 1) + ' = ' + hT + '$ m $= ' + d2(hv) + '$ m.'; }
            else { b = 2 * R.int(2, 15); hT = surd(3 * b, b, 2); hv = sv(3 * b, b, 2);
              q = 'From the top of a tall tower, the angles of depression of the top and the foot of a building <b>' + b + ' m</b> high are $30^{\\circ}$ and $45^{\\circ}$. Find the height of the tower (take $\\sqrt{3} = 1.73$).';
              st = 'Let the tower be H m and the distance between them x m. Foot: $\\tan 45^{\\circ} = \\frac{H}{x}$, so $x = H$. Top: $\\tan 30^{\\circ} = \\frac{H - ' + b + '}{x}$, so $H - ' + b + ' = \\frac{H}{\\sqrt{3}}$. Then $H = \\frac{' + b + '\\sqrt{3}}{\\sqrt{3} - 1} = \\frac{' + b + '\\sqrt{3}(\\sqrt{3} + 1)}{2} = ' + hT + '$ m $= ' + d2(hv) + '$ m.'; }
            return { q: q, ans: hv, unit: 'm', tol: 0.01, dp: 2, steps: st };
          } }
        ]
      },
      {
        id: 'whichratio', icon: '🧭', title: 'Which ratio?', type: 'sort',
        desc: 'For each situation, choose the ratio that links what you know with what you want.',
        cats: ['tan', 'sin', 'cos'],
        items: [
          ['Distance from the foot of a tower is known; its height is wanted.', 0, 'Height is opposite the angle and the distance is adjacent: $\\tan \\theta = \\frac{\\text{height}}{\\text{distance}}$.'],
          ['Height of a tower is known; the distance of the observer from its foot is wanted.', 0, 'Again opposite and adjacent, so tan (or cot).'],
          ['Length of a ladder is known; the height it reaches on the wall is wanted.', 1, 'The ladder is the hypotenuse and the height is opposite the angle: $\\sin \\theta$.'],
          ['Length of a ladder is known; the distance of its foot from the wall is wanted.', 2, 'Hypotenuse and adjacent side: $\\cos \\theta$.'],
          ['Height of a kite is known; the length of its straight string is wanted.', 1, 'Height is opposite the angle, the string is the hypotenuse: $\\sin \\theta = \\frac{\\text{height}}{\\text{string}}$.'],
          ['Length of a kite string is known; the horizontal distance of the kite from the boy is wanted.', 2, 'Hypotenuse and adjacent side: $\\cos \\theta$.'],
          ['Height of a pole is known; the length of its shadow is wanted.', 0, 'The shadow is the horizontal side: $\\tan \\theta = \\frac{\\text{height}}{\\text{shadow}}$.'],
          ['From the top of a lighthouse of known height, the distance of a ship is wanted.', 0, 'Move the angle of depression to the ship; height and distance are opposite and adjacent: tan.'],
          ['A slide of known length makes an angle with the ground; the height of its top is wanted.', 1, 'The slide is the hypotenuse: $\\sin \\theta$.'],
          ['A wire from the top of a pole of known height to the ground; the length of the wire is wanted.', 1, 'Height opposite the angle at the ground, wire as hypotenuse: $\\sin \\theta$.']
        ]
      },
      {
        id: 'steps', icon: '🧩', title: 'Put the solution in order', type: 'order',
        desc: 'The shadow of a tower is 40 m longer when the sun’s altitude is 30° than when it is 60°. Rebuild the solution for its height.',
        items: [
          'Draw the figure: tower AB, the shadows BC and BD on the ground, $\\angle ACB = 60^{\\circ}$, $\\angle ADB = 30^{\\circ}$ and $CD = 40$ m.',
          'Let the height $AB = h$ m and the shorter shadow $BC = x$ m.',
          'In right $\\triangle ABC$: $\\tan 60^{\\circ} = \\frac{h}{x}$, so $h = \\sqrt{3}x$.',
          'In right $\\triangle ABD$: $\\tan 30^{\\circ} = \\frac{h}{x + 40}$, so $x + 40 = \\sqrt{3}h$.',
          'Substitute $h = \\sqrt{3}x$: $x + 40 = 3x$, so $x = 20$ m.',
          'So $h = 20\\sqrt{3}$ m, about 34.6 m taking $\\sqrt{3} = 1.73$.'
        ],
        done: 'Figure, unknowns, one equation from each triangle, substitute, solve, answer with the unit. That order earns every mark.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'From a point 30 m from the foot of a tower, the angle of elevation of its top is $30^{\\circ}$. The height of the tower is', o: ['$10\\sqrt{3}$ m', '$30\\sqrt{3}$ m', '$15$ m', '$10$ m'], a: 0, why: '$h = 30\\tan 30^{\\circ} = \\frac{30}{\\sqrt{3}} = 10\\sqrt{3}$ m.', topic: 'onetri' },
      { t: 'MCQ', q: 'A ladder 10 m long makes an angle of $60^{\\circ}$ with the ground. The height it reaches on the wall is', o: ['$5$ m', '$5\\sqrt{3}$ m', '$10\\sqrt{3}$ m', '$\\frac{20}{\\sqrt{3}}$ m'], a: 1, why: '$h = 10\\sin 60^{\\circ} = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}$ m. (5 m is the distance of its foot from the wall.)', topic: 'onetri' },
      { t: 'MCQ', q: 'A kite is flying at a height of 60 m. Its straight string makes an angle of $60^{\\circ}$ with the ground. The length of the string is', o: ['$120$ m', '$30\\sqrt{3}$ m', '$40\\sqrt{3}$ m', '$60\\sqrt{3}$ m'], a: 2, why: '$\\sin 60^{\\circ} = \\frac{60}{L}$, so $L = \\frac{120}{\\sqrt{3}} = 40\\sqrt{3}$ m.', topic: 'onetri' },
      { t: 'MCQ', q: 'If the length of the shadow of a pole equals its height, the angle of elevation of the sun is', o: ['$30^{\\circ}$', '$60^{\\circ}$', '$90^{\\circ}$', '$45^{\\circ}$'], a: 3, why: '$\\tan \\theta = \\frac{\\text{height}}{\\text{shadow}} = 1$, so $\\theta = 45^{\\circ}$.', topic: 'onetri' },
      { t: 'MCQ', q: 'The ratio of the height of a tower to the length of its shadow is $\\sqrt{3} : 1$. The angle of elevation of the sun is', o: ['$60^{\\circ}$', '$30^{\\circ}$', '$45^{\\circ}$', '$90^{\\circ}$'], a: 0, why: '$\\tan \\theta = \\sqrt{3}$, so $\\theta = 60^{\\circ}$.', topic: 'onetri' },
      { t: 'MCQ', q: 'The angle of depression of a car from the top of a 75 m high tower is $30^{\\circ}$. The distance of the car from the foot of the tower is', o: ['$75$ m', '$75\\sqrt{3}$ m', '$25\\sqrt{3}$ m', '$150$ m'], a: 1, why: 'The angle of elevation at the car is $30^{\\circ}$: $\\tan 30^{\\circ} = \\frac{75}{x}$, so $x = 75\\sqrt{3}$ m.', topic: 'depress' },
      { t: 'MCQ', q: 'The angle of elevation of the top of a tower from a point on the ground is $30^{\\circ}$. On walking 20 m towards the tower it becomes $60^{\\circ}$. The height of the tower is', o: ['$20\\sqrt{3}$ m', '$10$ m', '$10\\sqrt{3}$ m', '$20$ m'], a: 2, why: '$h = \\sqrt{3}x$ and $x + 20 = \\sqrt{3}h = 3x$, so $x = 10$ and $h = 10\\sqrt{3}$ m.', topic: 'twotri' },
      { t: 'MCQ', q: 'From a point on the ground, the angles of elevation of the bottom and the top of a transmission tower fixed on top of a 20 m high building are $45^{\\circ}$ and $60^{\\circ}$. The height of the tower is', o: ['$20\\sqrt{3}$ m', '$20(\\sqrt{3} + 1)$ m', '$20$ m', '$20(\\sqrt{3} - 1)$ m'], a: 3, why: 'The point is 20 m from the building ($\\tan 45^{\\circ} = 1$). The top is $20\\sqrt{3}$ m high, so the tower is $20\\sqrt{3} - 20 = 20(\\sqrt{3} - 1)$ m.', topic: 'twotri', lv: 'S' },
      { t: 'MCQ', q: 'A 1.5 m tall boy stands some distance from a 30 m tall building. The angle of elevation from his eyes to the top rises from $30^{\\circ}$ to $60^{\\circ}$ as he walks towards the building. The distance he walked is', o: ['$19\\sqrt{3}$ m', '$28.5\\sqrt{3}$ m', '$19$ m', '$57$ m'], a: 0, why: 'Above his eyes the building rises 28.5 m. Distance walked $= 28.5\\cot 30^{\\circ} - 28.5\\cot 60^{\\circ} = 28.5\\left(\\sqrt{3} - \\frac{1}{\\sqrt{3}}\\right) = \\frac{57}{\\sqrt{3}} = 19\\sqrt{3}$ m.', topic: 'twotri', lv: 'S' },
      { t: 'MCQ', q: 'From the top of a 7 m high building, the angle of elevation of the top of a cable tower is $60^{\\circ}$ and the angle of depression of its foot is $45^{\\circ}$. The height of the tower is', o: ['$7\\sqrt{3}$ m', '$7(\\sqrt{3} + 1)$ m', '$7(\\sqrt{3} - 1)$ m', '$14$ m'], a: 1, why: 'Depression $45^{\\circ}$ gives the distance 7 m. Above roof level the tower rises $7\\tan 60^{\\circ} = 7\\sqrt{3}$ m. Total $7 + 7\\sqrt{3} = 7(\\sqrt{3} + 1)$ m.', topic: 'depress', lv: 'S' },
      { t: 'MCQ', q: 'The angle of depression of an object seen from a point is equal to', o: ['the complement of the angle of elevation of the point from the object', 'twice the angle of elevation of the point from the object', 'the angle of elevation of the point as seen from the object', 'always $45^{\\circ}$'], a: 2, why: 'The horizontals at the two ends are parallel, so the two angles are alternate angles and are equal.', topic: 'terms' },
      { t: 'MCQ', q: 'The angle of elevation of an object is measured from', o: ['the vertical line through the eye', 'the line joining the object to the observer’s feet', 'the ground at the foot of the object', 'the horizontal line through the eye of the observer'], a: 3, why: 'Both the angle of elevation and the angle of depression are measured from the horizontal level through the eye.', topic: 'terms' },
      { t: 'MCQ', q: 'A pole 6 m high casts a shadow $2\\sqrt{3}$ m long on the ground. The sun’s angle of elevation is', o: ['$60^{\\circ}$', '$45^{\\circ}$', '$30^{\\circ}$', '$90^{\\circ}$'], a: 0, why: '$\\tan \\theta = \\frac{6}{2\\sqrt{3}} = \\frac{3}{\\sqrt{3}} = \\sqrt{3}$, so $\\theta = 60^{\\circ}$.', topic: 'onetri' },
      { t: 'MCQ', q: 'From the top of a cliff 20 m high, the angle of elevation of the top of a tower equals the angle of depression of its foot. The height of the tower is', o: ['$20$ m', '$40$ m', '$20\\sqrt{3}$ m', '$60$ m'], a: 1, why: 'With the same angle θ and the same horizontal distance x, the part above the cliff top is $x\\tan \\theta$ and the cliff height is $x\\tan \\theta = 20$. So the tower is $20 + 20 = 40$ m.', topic: 'depress' },
      { t: 'MCQ', q: 'From a point on a bridge 3 m above a river, the angles of depression of the banks on opposite sides are $30^{\\circ}$ and $45^{\\circ}$. The width of the river is', o: ['$3(\\sqrt{3} - 1)$ m', '$3\\sqrt{3}$ m', '$3(\\sqrt{3} + 1)$ m', '$6$ m'], a: 2, why: 'Opposite sides, so add: $3\\cot 30^{\\circ} + 3\\cot 45^{\\circ} = 3\\sqrt{3} + 3 = 3(\\sqrt{3} + 1)$ m.', topic: 'depress' },
      { t: 'MCQ', q: 'An observer 1.5 m tall is 28.5 m away from a chimney. The angle of elevation of the top of the chimney from her eyes is $45^{\\circ}$. The height of the chimney is', o: ['$28.5$ m', '$29$ m', '$27$ m', '$30$ m'], a: 3, why: 'Above eye level: $28.5\\tan 45^{\\circ} = 28.5$ m. Add her eye height: $28.5 + 1.5 = 30$ m.', topic: 'onetri' },
      { t: 'MCQ', q: 'Two poles of equal height stand on either side of a road 80 m wide. From a point on the road between them, the angles of elevation of their tops are $60^{\\circ}$ and $30^{\\circ}$. The height of each pole is', o: ['$20\\sqrt{3}$ m', '$40$ m', '$40\\sqrt{3}$ m', '$20$ m'], a: 0, why: '$h = \\sqrt{3}x$ and $80 - x = \\sqrt{3}h = 3x$, so $x = 20$ and $h = 20\\sqrt{3}$ m.', topic: 'twotri', lv: 'S' },
      { t: 'MCQ', q: 'A pole 10 m high casts a shadow $10\\sqrt{3}$ m long. The sun’s altitude is', o: ['$45^{\\circ}$', '$30^{\\circ}$', '$60^{\\circ}$', '$90^{\\circ}$'], a: 1, why: '$\\tan \\theta = \\frac{10}{10\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$, so $\\theta = 30^{\\circ}$.', topic: 'onetri' },
      { t: 'MCQ', q: 'If the height of a tower and the distance of the point of observation from its foot are both increased by 10%, the angle of elevation of its top', o: ['increases', 'decreases', 'remains the same', 'doubles'], a: 2, why: '$\\tan \\theta = \\frac{1.1h}{1.1d} = \\frac{h}{d}$: the ratio, and so the angle, does not change.', topic: 'terms' },
      { t: 'MCQ', q: 'As the sun’s altitude rises from $30^{\\circ}$ to $60^{\\circ}$, the shadow of a pole', o: ['becomes half as long', 'becomes three times as long', 'stays the same', 'becomes one-third as long'], a: 3, why: 'Shadow $= h\\cot \\theta$: $h\\sqrt{3}$ at $30^{\\circ}$ and $\\frac{h}{\\sqrt{3}}$ at $60^{\\circ}$. The ratio is $\\frac{1}{3}$.', topic: 'twotri' },
      { t: 'AR', as: 'If a pole 12 m high casts a shadow 12 m long, the angle of elevation of the sun is $45^{\\circ}$.', re: '$\\tan 45^{\\circ} = 1$.', a: 0, why: '$\\tan \\theta = \\frac{12}{12} = 1 = \\tan 45^{\\circ}$. Both are true and R is the reason for A.', topic: 'onetri' },
      { t: 'AR', as: 'If the angle of depression of a boat from the top of a cliff is $30^{\\circ}$, the angle of elevation of the top of the cliff from the boat is $30^{\\circ}$.', re: 'The angle of elevation is always greater than the angle of depression.', a: 2, why: 'A is true (alternate angles). R is false: for the same two points the two angles are equal.', topic: 'terms' },
      { t: 'AR', as: 'The angle of elevation of the top of a 50 m tower from a point 50 m from its foot is $60^{\\circ}$.', re: '$\\tan 60^{\\circ} = \\sqrt{3}$.', a: 3, why: '$\\tan \\theta = \\frac{50}{50} = 1$, so the angle is $45^{\\circ}$ and A is false. R is a true value.', topic: 'onetri' },
      { t: 'AR', as: 'The shadow of a 15 m tower is $15\\sqrt{3}$ m long when the sun’s altitude is $30^{\\circ}$.', re: 'For the same two points, the angle of depression equals the angle of elevation.', a: 1, why: 'A is true: shadow $= 15\\cot 30^{\\circ} = 15\\sqrt{3}$ m. R is also true, but it is not what gives A.', topic: 'onetri' },
      { t: 'CASE', passage: 'A lighthouse stands on a rock, its top <b>60 m</b> above sea level. Priya, at the top, watches a ship sailing straight towards the foot of the lighthouse. The angle of depression of the ship changes from <b>30°</b> to <b>60°</b>.', q: 'How far is the ship from the foot of the lighthouse when the angle of depression is $60^{\\circ}$?', o: ['$20\\sqrt{3}$ m', '$60\\sqrt{3}$ m', '$30$ m', '$20$ m'], a: 0, why: '$\\tan 60^{\\circ} = \\frac{60}{x}$, so $x = \\frac{60}{\\sqrt{3}} = 20\\sqrt{3}$ m.', topic: 'depress' },
      { t: 'CASE', passage: 'A lighthouse stands on a rock, its top <b>60 m</b> above sea level. Priya, at the top, watches a ship sailing straight towards the foot of the lighthouse. The angle of depression of the ship changes from <b>30°</b> to <b>60°</b>.', q: 'How far was the ship from the foot when the angle of depression was $30^{\\circ}$?', o: ['$20\\sqrt{3}$ m', '$60\\sqrt{3}$ m', '$120$ m', '$60$ m'], a: 1, why: '$\\tan 30^{\\circ} = \\frac{60}{y}$, so $y = 60\\sqrt{3}$ m.', topic: 'depress' },
      { t: 'CASE', passage: 'A lighthouse stands on a rock, its top <b>60 m</b> above sea level. Priya, at the top, watches a ship sailing straight towards the foot of the lighthouse. The angle of depression of the ship changes from <b>30°</b> to <b>60°</b>.', q: 'How far did the ship sail between the two observations? (Take $\\sqrt{3} = 1.73$.)', o: ['$40$ m', '$80\\sqrt{3}$ m', 'about $69.2$ m', 'about $34.6$ m'], a: 2, why: '$60\\sqrt{3} - 20\\sqrt{3} = 40\\sqrt{3} = 40 \\times 1.73 = 69.2$ m. (34.6 m is the nearer distance, $20\\sqrt{3}$.)', topic: 'depress', lv: 'S' },
      { t: 'CASE', passage: 'At a kite festival, Arjun lets out <b>100 m</b> of string. The string is straight and makes an angle of <b>30°</b> with the level ground.', q: 'How high is the kite?', o: ['$50\\sqrt{3}$ m', '$100$ m', '$25$ m', '$50$ m'], a: 3, why: '$\\sin 30^{\\circ} = \\frac{h}{100}$, so $h = 100 \\times \\frac{1}{2} = 50$ m.', topic: 'onetri' },
      { t: 'CASE', passage: 'At a kite festival, Arjun lets out <b>100 m</b> of string. The string is straight and makes an angle of <b>30°</b> with the level ground.', q: 'If the wind lifts the same string to an angle of $60^{\\circ}$, how high is the kite now? (Take $\\sqrt{3} = 1.73$.)', o: ['about $86.5$ m', '$50$ m', 'about $57.7$ m', '$100\\sqrt{3}$ m'], a: 0, why: '$h = 100\\sin 60^{\\circ} = 50\\sqrt{3} = 50 \\times 1.73 = 86.5$ m.', topic: 'onetri' }
    ],
    cards: [
      ['Angle of elevation?', 'The angle between the horizontal through the eye and the line of sight to an object above it.'],
      ['Angle of depression?', 'The angle between the horizontal through the eye and the line of sight to an object below it.'],
      ['Depression from A to B compared with elevation from B to A?', 'Equal: they are alternate angles.'],
      ['Ratio for height and horizontal distance?', '$\\tan \\theta = \\frac{\\text{height}}{\\text{distance}}$.'],
      ['Ratio for a ladder’s length and the height it reaches?', '$\\sin \\theta = \\frac{\\text{height}}{\\text{length}}$.'],
      ['$\\tan 30^{\\circ}$, $\\tan 45^{\\circ}$, $\\tan 60^{\\circ}$?', '$\\frac{1}{\\sqrt{3}}$, 1, $\\sqrt{3}$.'],
      ['Shadow equals height: sun’s altitude?', '$45^{\\circ}$.'],
      ['Walking d towards a tower, 30° becomes 60°: height?', '$\\frac{d\\sqrt{3}}{2}$, and the near point is $\\frac{d}{2}$ from the foot.'],
      ['Two ships on the same side: add or subtract distances?', 'Subtract.'],
      ['Two banks of a river seen from a bridge: add or subtract?', 'Add.'],
      ['$\\frac{60}{\\sqrt{3}}$ in simplest form?', '$20\\sqrt{3}$.'],
      ['$\\frac{a}{\\sqrt{3} - 1}$ rationalised?', '$\\frac{a(\\sqrt{3} + 1)}{2}$.'],
      ['Value of $\\sqrt{3}$ used for decimals here?', '1.73 (rationalise first, substitute last).'],
      ['Angle measured from the eye of a 1.5 m observer: what changes?', 'Add 1.5 m to the height you find above eye level.'],
      ['Nearer point, bigger or smaller angle of elevation?', 'Bigger.']
    ],
    exam: {
      intro: 'Unit V, Trigonometry, carries 12 marks shared with Chapter 8. Heights and distances is one of the most regular topics for a three-mark or five-mark long answer and for a four-mark case-based question, with one-mark questions on angles of elevation and shadows as well. Questions use only 30°, 45° and 60°, and at most two right triangles.',
      steps: ['Read the question twice and draw a neat figure: vertical lines for towers, a horizontal ground, the horizontal through the eye, and the angles marked.', 'Move any angle of depression down to the object as an angle of elevation.', 'Name the unknowns (“Let the height be h m and the distance be x m”) and write one ratio equation for each triangle, usually with tan.', 'Solve the equations, keeping surds; rationalise the answer.', 'Only if a decimal is asked for, substitute the value of $\\sqrt{3}$ given in the question (1.73 or 1.732) at the last step.'],
      present: ['A labelled figure earns marks on its own: label every point, length and angle.', 'Name the triangle before the ratio: “In right $\\triangle ABC$, $\\tan 60^{\\circ} = \\frac{AB}{BC}$”.', 'End with a sentence and the unit: “Hence the height of the tower is $20\\sqrt{3}$ m, about 34.6 m.”'],
      traps: ['Marking the angle of depression against the vertical instead of the horizontal.', 'Forgetting the observer’s height when the angle is measured from the eye.', 'Taking the distance walked as the distance from the tower.', 'Dividing by 1.73 instead of rationalising first, and rounding too early.'],
      plan: [['Day 1', 'Definitions and one-triangle problems. Sort the “Which ratio?” lab and do 10 questions in the one-triangle lab.'], ['Day 2', 'Two angles on the same side: the walking and shadow problems. Use the tower explorer in two-angle mode, then rebuild the solution in the order lab.'], ['Day 3', 'Angles of depression: lighthouses, bridges and buildings. Do 10 questions in the two-triangle lab, covering all four types.'], ['Day 4', 'Surds and decimals, then all the practice questions, the memory cards and the Exam weight tab.']]
    }
  };
})();
