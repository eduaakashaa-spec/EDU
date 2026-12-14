/* Maths Studio (Class 11), Chapter 11 Introduction to Three Dimensional Geometry: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch11",
  "model": {
    "name": "Box, signs, Pythagoras twice",
    "idea": "Every point $P(x, y, z)$ is the far corner of a box that has one corner at the origin and edges along the axes. The signs and zeros of the coordinates tell you where the point is, and the edges of a box between two points give their distance by Pythagoras, used twice. Most questions in this chapter then turn a statement about a shape into an equation in distances.",
    "steps": [
      {
        "k": "Picture the box",
        "ask": "Which box has this point at its far corner, and how long is each edge?",
        "tip": "Walk $x$ along the $x$-axis, then $y$ across, then climb $z$. Sketch the box even if it is rough."
      },
      {
        "k": "Read the zeros and signs",
        "ask": "How many coordinates are zero, and what are the signs of the others?",
        "tip": "One zero: the point is on a coordinate plane. Two zeros: on an axis. No zero: the three signs name the octant."
      },
      {
        "k": "Find the edges",
        "ask": "What are the differences $x_2 - x_1$, $y_2 - y_1$ and $z_2 - z_1$?",
        "tip": "Subtract coordinate by coordinate, always the same letter from both points. Watch double negatives such as $1 - (-3) = 4$."
      },
      {
        "k": "Pythagoras twice",
        "ask": "Floor diagonal first, then up the wall: what is the space diagonal?",
        "tip": "$PQ^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2$. Keep working with squares for as long as you can, and take the root only at the end."
      },
      {
        "k": "Turn the shape into distances",
        "ask": "Which equation in distances says collinear, right angled, equal, or equidistant?",
        "tip": "Collinear: the two smaller distances add to the largest. Right angle: squares of two sides add to the square of the third. Locus: square the condition, then expand."
      },
      {
        "k": "Check it",
        "ask": "Are all distances positive, and does an easy point satisfy my answer?",
        "tip": "Test a locus equation with a point you know is on it, such as a midpoint or a point on an axis."
      }
    ],
    "cues": [
      [
        "on which axis or plane does the point lie",
        "count the zero coordinates: one zero means a plane, two zeros mean an axis"
      ],
      [
        "name the octant",
        "read the three signs; I to IV have $z \\gt 0$ and go round like quadrants, V to VIII are directly below them"
      ],
      [
        "distance of a point from the $x$-axis",
        "drop a perpendicular to the foot $(x, 0, 0)$; the distance is $\\sqrt{y^2 + z^2}$, not $|x|$"
      ],
      [
        "show that three points are collinear",
        "find all three distances; the two smaller must add up to the largest"
      ],
      [
        "right angled, isosceles or equilateral triangle",
        "compare the squares of the sides, so that no square roots get in the way"
      ],
      [
        "the set of points $P$ with $PA = PB$, or $PA + PB = k$",
        "write the condition with the distance formula, square it, and simplify; isolate one root before squaring a sum"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"125\" y1=\"142\" x2=\"146.9\" y2=\"127.2\" class=\"m d\"/><line x1=\"125\" y1=\"142\" x2=\"62.5\" y2=\"184.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"125\" y1=\"142\" x2=\"72.9\" y2=\"142\" class=\"m d\"/><line x1=\"125\" y1=\"142\" x2=\"273.8\" y2=\"142\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"125\" y1=\"142\" x2=\"125\" y2=\"180.6\" class=\"m d\"/><line x1=\"125\" y1=\"142\" x2=\"125\" y2=\"31.6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"51.5\" y=\"195.7\" text-anchor=\"middle\" class=\"tn\">X</text><text x=\"286.7\" y=\"156\" text-anchor=\"middle\" class=\"tn\">Y</text><text x=\"135\" y=\"26.8\" text-anchor=\"middle\" class=\"tn\">Z</text><line x1=\"125\" y1=\"142\" x2=\"80.4\" y2=\"172.2\" class=\"m d\"/><line x1=\"80.4\" y1=\"172.2\" x2=\"200.4\" y2=\"172.2\" class=\"m d\"/><line x1=\"200.4\" y1=\"172.2\" x2=\"245\" y2=\"142\" class=\"m d\"/><line x1=\"245\" y1=\"142\" x2=\"125\" y2=\"142\" class=\"m d\"/><line x1=\"125\" y1=\"70\" x2=\"80.4\" y2=\"100.2\" class=\"m d\"/><line x1=\"80.4\" y1=\"100.2\" x2=\"200.4\" y2=\"100.2\" class=\"m d\"/><line x1=\"200.4\" y1=\"100.2\" x2=\"245\" y2=\"70\" class=\"m d\"/><line x1=\"245\" y1=\"70\" x2=\"125\" y2=\"70\" class=\"m d\"/><line x1=\"125\" y1=\"142\" x2=\"125\" y2=\"70\" class=\"m d\"/><line x1=\"80.4\" y1=\"172.2\" x2=\"80.4\" y2=\"100.2\" class=\"m d\"/><line x1=\"200.4\" y1=\"172.2\" x2=\"200.4\" y2=\"100.2\" class=\"m d\"/><line x1=\"245\" y1=\"142\" x2=\"245\" y2=\"70\" class=\"m d\"/><line x1=\"125\" y1=\"142\" x2=\"80.4\" y2=\"172.2\" class=\"a w3\"/><line x1=\"80.4\" y1=\"172.2\" x2=\"200.4\" y2=\"172.2\" class=\"a w3\"/><line x1=\"200.4\" y1=\"172.2\" x2=\"200.4\" y2=\"100.2\" class=\"a w3\" marker-end=\"url(#ao)\"/><line x1=\"125\" y1=\"142\" x2=\"200.4\" y2=\"100.2\" class=\"g\"/><circle cx=\"200.4\" cy=\"100.2\" r=\"4\" class=\"dot\"/><circle cx=\"125\" cy=\"142\" r=\"3\" class=\"ink\"/><text x=\"198.4\" y=\"90.2\" text-anchor=\"end\" class=\"tn\">P(x, y, z)</text><text x=\"116\" y=\"139\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"92.7\" y=\"151.1\" text-anchor=\"middle\" class=\"to\">1</text><text x=\"140.4\" y=\"188.2\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"209.4\" y=\"128.2\" text-anchor=\"start\" class=\"to\">3</text><text x=\"8\" y=\"20\" text-anchor=\"start\" class=\"to\">1. x along</text><text x=\"8\" y=\"36\" text-anchor=\"start\" class=\"to\">2. y across</text><text x=\"8\" y=\"52\" text-anchor=\"start\" class=\"to\">3. z up</text><text x=\"160.7\" y=\"115.1\" text-anchor=\"middle\" class=\"tg\">OP</text><text x=\"292\" y=\"22\" text-anchor=\"end\" class=\"tg\">OP² = x² + y² + z²</text></svg>",
    "cap": "Walk x along, y across, z up: P is the far corner of a box"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is the distance of $P(3, -4, 5)$ from the $x$-axis equal to $\\sqrt{41}$, and not $3$?",
      "hint": "Where is the foot of the perpendicular from $P$ to the $x$-axis? Which coordinate does that foot share with $P$, and which two does it lose?",
      "answer": "The foot of the perpendicular from $P$ to the $x$-axis is $M(3, 0, 0)$: it keeps the same $x$ and has $y = z = 0$. So $PM = \\sqrt{0^2 + (-4)^2 + 5^2} = \\sqrt{41}$. The number $3$ is the distance of $P$ from the $YZ$-plane, which is a different thing. The distance from an axis uses the two coordinates that are not that axis's own letter.",
      "fig": "<svg viewBox=\"0 0 290 195\"><line x1=\"165\" y1=\"128\" x2=\"177.3\" y2=\"119.7\" class=\"m d\"/><line x1=\"165\" y1=\"128\" x2=\"109.2\" y2=\"165.8\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"165\" y1=\"128\" x2=\"143.2\" y2=\"128\" class=\"m d\"/><line x1=\"165\" y1=\"128\" x2=\"264\" y2=\"128\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"165\" y1=\"128\" x2=\"165\" y2=\"152.6\" class=\"m d\"/><line x1=\"165\" y1=\"128\" x2=\"165\" y2=\"16.4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"98.7\" y=\"176.8\" text-anchor=\"middle\" class=\"tn\">X</text><text x=\"273.9\" y=\"142\" text-anchor=\"middle\" class=\"tn\">Y</text><text x=\"175\" y=\"11.5\" text-anchor=\"middle\" class=\"tn\">Z</text><line x1=\"165\" y1=\"128\" x2=\"131.5\" y2=\"150.7\" class=\"m d\"/><line x1=\"131.5\" y1=\"150.7\" x2=\"59.5\" y2=\"150.7\" class=\"m d\"/><line x1=\"59.5\" y1=\"150.7\" x2=\"93\" y2=\"128\" class=\"m d\"/><line x1=\"93\" y1=\"128\" x2=\"165\" y2=\"128\" class=\"m d\"/><line x1=\"165\" y1=\"38\" x2=\"131.5\" y2=\"60.7\" class=\"m d\"/><line x1=\"131.5\" y1=\"60.7\" x2=\"59.5\" y2=\"60.7\" class=\"m d\"/><line x1=\"59.5\" y1=\"60.7\" x2=\"93\" y2=\"38\" class=\"m d\"/><line x1=\"93\" y1=\"38\" x2=\"165\" y2=\"38\" class=\"m d\"/><line x1=\"165\" y1=\"128\" x2=\"165\" y2=\"38\" class=\"m d\"/><line x1=\"131.5\" y1=\"150.7\" x2=\"131.5\" y2=\"60.7\" class=\"m d\"/><line x1=\"59.5\" y1=\"150.7\" x2=\"59.5\" y2=\"60.7\" class=\"m d\"/><line x1=\"93\" y1=\"128\" x2=\"93\" y2=\"38\" class=\"m d\"/><line x1=\"59.5\" y1=\"60.7\" x2=\"131.5\" y2=\"150.7\" class=\"a d\"/><circle cx=\"59.5\" cy=\"60.7\" r=\"4\" class=\"dot\"/><circle cx=\"131.5\" cy=\"150.7\" r=\"3.5\" class=\"ink\"/><text x=\"59.5\" y=\"50.7\" text-anchor=\"middle\" class=\"tn\">P(3, −4, 5)</text><text x=\"141.5\" y=\"164.7\" text-anchor=\"start\" class=\"to\">foot M?</text><text x=\"150\" y=\"190\" text-anchor=\"middle\" class=\"t\">Distance from the x-axis = PM</text></svg>",
      "cap": "The foot of the perpendicular from P to the x-axis"
    },
    {
      "type": "predict",
      "q": "In a plane, the points equidistant from two fixed points $A$ and $B$ lie on a line. Predict the shape of the set of points in space that are equidistant from $A$ and $B$, before you do any algebra.",
      "hint": "Think of the midpoint of $AB$ and of every direction that is at right angles to $AB$ there. Then think about what happens to $x^2$, $y^2$ and $z^2$ when you square $PA = PB$.",
      "answer": "It is a plane: the plane through the midpoint of $AB$ that is perpendicular to $AB$. In space you can move away from the midpoint in many directions at right angles to $AB$, not just two, so the line of the 2D case becomes a whole plane. The algebra agrees: in $PA^2 = PB^2$ the terms $x^2$, $y^2$, $z^2$ appear on both sides and cancel, leaving a first degree equation such as $x - 2z = 0$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><circle cx=\"70\" cy=\"110\" r=\"5\" class=\"ink\"/><circle cx=\"220\" cy=\"110\" r=\"5\" class=\"ink\"/><text x=\"70\" y=\"132\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"220\" y=\"132\" text-anchor=\"middle\" class=\"tn\">B</text><line x1=\"70\" y1=\"110\" x2=\"220\" y2=\"110\" class=\"m d\"/><circle cx=\"160\" cy=\"40\" r=\"5\" class=\"dot\"/><text x=\"160\" y=\"28\" text-anchor=\"middle\" class=\"to\">P</text><line x1=\"160\" y1=\"40\" x2=\"70\" y2=\"110\" class=\"a\"/><line x1=\"160\" y1=\"40\" x2=\"220\" y2=\"110\" class=\"a\"/><text x=\"100\" y=\"66\" text-anchor=\"middle\" class=\"to\">PA</text><text x=\"204\" y=\"70\" text-anchor=\"middle\" class=\"to\">PB</text><text x=\"145\" y=\"160\" text-anchor=\"middle\" class=\"t\">PA = PB. Where else can P be in space?</text></svg>",
      "cap": "One point P equidistant from A and B"
    },
    {
      "type": "flaw",
      "q": "A student says: “The point $(2, 0, -3)$ has $x$ positive and $z$ negative, so it lies in octant VIII.” Where is the flaw?",
      "hint": "Look at all three coordinates, not just the two that have signs. What does a zero coordinate tell you?",
      "answer": "The student ignored $y = 0$. A point with $y = 0$ lies in the $ZX$-plane, which is a boundary between octants, so it is in no octant at all. An octant needs all three coordinates to be non-zero, because each sign picks one side of a coordinate plane."
    },
    {
      "type": "flaw",
      "q": "For $A(-2, 3, 5)$, $B(1, 2, 3)$, $C(7, 0, -1)$ a student finds $AB = \\sqrt{14}$, $BC = \\sqrt{56}$, $AC = \\sqrt{126}$ and writes: “$AB + BC = \\sqrt{14 + 56} = \\sqrt{70} \\ne \\sqrt{126}$, so the points are not collinear.” Find the mistake.",
      "hint": "Is $\\sqrt{a} + \\sqrt{b}$ the same as $\\sqrt{a + b}$? Try to write each root as a multiple of the same surd.",
      "answer": "Square roots do not add like that: $\\sqrt{a} + \\sqrt{b} \\ne \\sqrt{a + b}$ (try $\\sqrt{9} + \\sqrt{16} = 7$ but $\\sqrt{25} = 5$). Simplify each surd instead: $\\sqrt{56} = 2\\sqrt{14}$ and $\\sqrt{126} = 3\\sqrt{14}$. Then $AB + BC = \\sqrt{14} + 2\\sqrt{14} = 3\\sqrt{14} = AC$, so the points are collinear, with $B$ between $A$ and $C$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"10\" y=\"14\" width=\"84\" height=\"28\" class=\"fn\"/><rect x=\"10\" y=\"14\" width=\"84\" height=\"28\" class=\"k1\"/><rect x=\"103\" y=\"14\" width=\"84\" height=\"28\" class=\"fn\"/><rect x=\"103\" y=\"14\" width=\"84\" height=\"28\" class=\"k1\"/><rect x=\"196\" y=\"14\" width=\"84\" height=\"28\" class=\"fn\"/><rect x=\"196\" y=\"14\" width=\"84\" height=\"28\" class=\"k1\"/><text x=\"52\" y=\"33\" text-anchor=\"middle\" class=\"tn\">AB = √14</text><text x=\"145\" y=\"33\" text-anchor=\"middle\" class=\"tn\">BC = √56</text><text x=\"238\" y=\"33\" text-anchor=\"middle\" class=\"tn\">AC = √126</text><text x=\"145\" y=\"70\" text-anchor=\"middle\" class=\"tr\">Student: √14 + √56 = √(14 + 56)</text><text x=\"145\" y=\"102\" text-anchor=\"middle\" class=\"to\">Is √a + √b the same as √(a + b)?</text></svg>",
      "cap": "The three distances, and the step the student took"
    },
    {
      "type": "compare",
      "q": "Compare the set of points with $z = 0$ and the set of points with $x = 0$ and $y = 0$. Which is a plane and which is a line?",
      "hint": "In each case, how many coordinates are still free to take any value?",
      "answer": "With only $z = 0$, both $x$ and $y$ are free, so the points $(x, y, 0)$ fill the whole $XY$-plane. With $x = 0$ and $y = 0$, only $z$ is free, so the points $(0, 0, z)$ form the $z$-axis, a line. Each condition on a coordinate takes away one freedom: one condition leaves a plane, two leave a line, three leave a single point."
    },
    {
      "type": "whatif",
      "q": "The distance between $P$ and $Q$ is $7$. What happens to it if (a) $3$ is added to the $x$-coordinate of both points, and (b) every coordinate of both points is doubled?",
      "hint": "The distance formula uses only the differences of the coordinates. What happens to each difference in (a), and in (b)?",
      "answer": "(a) Each $x$-coordinate grows by $3$, so $x_2 - x_1$ does not change, and neither do the other differences. The distance stays $7$: the whole figure has just slid along the $x$-axis. (b) Every difference doubles, so every squared difference becomes four times as large, and the distance becomes $\\sqrt{4 \\times 49} = 14$, twice as long.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"20\" y1=\"120\" x2=\"272\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"138\" text-anchor=\"end\" class=\"ts\">x</text><circle cx=\"40\" cy=\"95\" r=\"5\" class=\"ink\"/><circle cx=\"130\" cy=\"45\" r=\"5\" class=\"ink\"/><line x1=\"40\" y1=\"95\" x2=\"130\" y2=\"45\" class=\"k\"/><text x=\"40\" y=\"80\" text-anchor=\"middle\" class=\"tn\">P</text><text x=\"124\" y=\"34\" text-anchor=\"middle\" class=\"tn\">Q</text><text x=\"72\" y=\"58\" text-anchor=\"middle\" class=\"tn\">7</text><circle cx=\"140\" cy=\"95\" r=\"5\" class=\"dot\"/><circle cx=\"230\" cy=\"45\" r=\"5\" class=\"dot\"/><line x1=\"140\" y1=\"95\" x2=\"230\" y2=\"45\" class=\"a d\"/><text x=\"140\" y=\"80\" text-anchor=\"middle\" class=\"to\">P′</text><text x=\"224\" y=\"34\" text-anchor=\"middle\" class=\"to\">Q′</text><text x=\"196\" y=\"82\" text-anchor=\"middle\" class=\"to\">?</text><line x1=\"48\" y1=\"104\" x2=\"128\" y2=\"104\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"138\" y1=\"54\" x2=\"218\" y2=\"54\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"88\" y=\"116\" text-anchor=\"middle\" class=\"ts\">slide 3 along x</text></svg>",
      "cap": "Slide both points 3 units along the x-axis"
    },
    {
      "type": "real",
      "q": "Air traffic radar shows planes as dots on a flat screen, with each plane's height written beside it. Two dots sit exactly on top of each other on the screen, one marked 9000 m and the other 10000 m. Are the planes in the same place?",
      "hint": "If the ground is the $XY$-plane, what does the flat screen show for a plane at $(x, y, z)$? What is the distance between $(x, y, z_1)$ and $(x, y, z_2)$?",
      "answer": "No. The screen shows only the foot of the perpendicular on the ground, $(x, y, 0)$, so two planes with the same $x$ and $y$ share a dot. Their real positions are $(x, y, 9000)$ and $(x, y, 10000)$, and the distance between them is $\\sqrt{0 + 0 + 1000^2} = 1000$ m. A third coordinate is exactly what keeps them apart.",
      "fig": "<svg viewBox=\"0 0 290 200\"><polygon points=\"20,170 200,170 270,120 90,120\" class=\"fs\"/><polygon points=\"20,170 200,170 270,120 90,120\" class=\"k1\"/><circle cx=\"150\" cy=\"148\" r=\"4\" class=\"ink\"/><text x=\"165\" y=\"162\" text-anchor=\"start\" class=\"ts\">(x, y, 0)</text><line x1=\"150\" y1=\"148\" x2=\"150\" y2=\"30\" class=\"m d\"/><circle cx=\"150\" cy=\"82\" r=\"6\" class=\"dot\"/><circle cx=\"150\" cy=\"34\" r=\"6\" class=\"dot\"/><text x=\"160\" y=\"86\" text-anchor=\"start\" class=\"to\">9000 m</text><text x=\"160\" y=\"38\" text-anchor=\"start\" class=\"to\">10000 m</text><text x=\"60\" y=\"90\" text-anchor=\"middle\" class=\"ts\">one dot</text><text x=\"60\" y=\"103\" text-anchor=\"middle\" class=\"ts\">on the screen</text><line x1=\"85\" y1=\"108\" x2=\"142\" y2=\"146\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"220\" y=\"190\" text-anchor=\"middle\" class=\"ts\">ground = XY-plane</text></svg>",
      "cap": "Two planes above the same spot on the ground"
    },
    {
      "type": "why",
      "q": "Why does $AB + BC = AC$ prove that $B$ lies on the segment $AC$? And why can $AB + BC$ never be less than $AC$?",
      "hint": "Think of $A$, $B$, $C$ as three towns. Going from $A$ to $C$ through $B$, when is the trip as short as going straight?",
      "answer": "The straight segment is the shortest path between two points, so the path from $A$ to $B$ to $C$ is at least as long as $AC$: $AB + BC \\ge AC$. If $B$ is off the segment, the three points form a triangle and the path through $B$ is strictly longer. The two are equal only when there is no detour at all, that is, when $B$ lies on the segment $AC$. So equality proves collinearity.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"40\" y1=\"120\" x2=\"250\" y2=\"120\" class=\"k\"/><circle cx=\"40\" cy=\"120\" r=\"5\" class=\"ink\"/><circle cx=\"250\" cy=\"120\" r=\"5\" class=\"ink\"/><text x=\"40\" y=\"142\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"250\" y=\"142\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"150\" cy=\"40\" r=\"5\" class=\"dot\"/><text x=\"150\" y=\"28\" text-anchor=\"middle\" class=\"to\">B</text><line x1=\"40\" y1=\"120\" x2=\"150\" y2=\"40\" class=\"a\"/><line x1=\"150\" y1=\"40\" x2=\"250\" y2=\"120\" class=\"a\"/><circle cx=\"150\" cy=\"120\" r=\"4\" class=\"dot\"/><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"ts\">B on AC?</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"t\">Detour through B, or the straight path?</text></svg>",
      "cap": "Going from A to C through B"
    }
  ],
  "worked": [
    {
      "title": "Parallelogram but not a rectangle",
      "level": "Board 3 marks",
      "q": "Show that the points $A(1, 2, 3)$, $B(-1, -2, -1)$, $C(2, 3, 2)$ and $D(4, 7, 6)$ are the vertices of a parallelogram $ABCD$, but not of a rectangle.",
      "hard": "There are six distances to find and it is easy to make a sign slip. Also, students compare the wrong pairs: the sides are $AB$, $BC$, $CD$, $DA$ and the diagonals are $AC$ and $BD$.",
      "steps": [
        {
          "move": "Read",
          "think": "Parallelogram: opposite sides equal. Not a rectangle: the diagonals are not equal. So I need four sides and two diagonals, and I will compare squares to avoid roots.",
          "write": "Need $AB = CD$, $BC = DA$ and $AC \\ne BD$."
        },
        {
          "move": "Picture",
          "think": "Go round in the order of the name: $A$ to $B$ to $C$ to $D$ and back to $A$. Opposite sides are $AB$ with $CD$, and $BC$ with $DA$. The diagonals join $A$ to $C$ and $B$ to $D$.",
          "write": "Sides $AB$, $BC$, $CD$, $DA$; diagonals $AC$, $BD$.",
          "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"137,65.3 30,80 147.1,94.7 254.1,80\" class=\"fs\"/><polygon points=\"30,80 137,65.3 254.1,80 147.1,94.7\" class=\"k\"/><circle cx=\"137\" cy=\"65.3\" r=\"4\" class=\"ink\"/><text x=\"137\" y=\"55.3\" text-anchor=\"middle\" class=\"tn\">A</text><circle cx=\"30\" cy=\"80\" r=\"4\" class=\"ink\"/><text x=\"20\" y=\"84\" text-anchor=\"end\" class=\"tn\">B</text><circle cx=\"147.1\" cy=\"94.7\" r=\"4\" class=\"ink\"/><text x=\"147.1\" y=\"112.7\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"254.1\" cy=\"80\" r=\"4\" class=\"ink\"/><text x=\"264.1\" y=\"84\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"137\" y1=\"65.3\" x2=\"147.1\" y2=\"94.7\" class=\"a d\"/><line x1=\"30\" y1=\"80\" x2=\"254.1\" y2=\"80\" class=\"a d\"/><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tn\">sides AB, BC, CD, DA</text><text x=\"150\" y=\"138\" text-anchor=\"middle\" class=\"to\">diagonals AC and BD (orange)</text></svg>",
          "cap": "Navy: the four sides. Orange: the two diagonals."
        },
        {
          "move": "Do",
          "think": "Differences first, then squares. $B - A = (-2, -4, -4)$, $C - B = (3, 5, 3)$, $D - C = (2, 4, 4)$, $A - D = (-3, -5, -3)$.",
          "write": "$AB^2 = 4 + 16 + 16 = 36$, $BC^2 = 9 + 25 + 9 = 43$, $CD^2 = 4 + 16 + 16 = 36$, $DA^2 = 9 + 25 + 9 = 43$"
        },
        {
          "move": "Do",
          "think": "Now the diagonals. $C - A = (1, 1, -1)$ and $D - B = (5, 9, 7)$.",
          "write": "$AC^2 = 1 + 1 + 1 = 3$, $BD^2 = 25 + 81 + 49 = 155$"
        },
        {
          "move": "Reason",
          "think": "$AB = CD = 6$ and $BC = DA = \\sqrt{43}$: opposite sides equal. The diagonals $\\sqrt{3}$ and $\\sqrt{155}$ are unequal, so it is not a rectangle.",
          "write": "$AB = CD$, $BC = DA$, $AC \\ne BD$: a parallelogram, not a rectangle."
        },
        {
          "move": "Check",
          "think": "In space I should be careful: four points need not lie in one plane, and a bent four-sided figure can also have equal opposite sides. A safe extra check is that the diagonals bisect each other. The midpoint of $AC$ is the average $(1.5, 2.5, 2.5)$, and the midpoint of $BD$ is $(1.5, 2.5, 2.5)$ too. They match, so $ABCD$ really is a flat parallelogram.",
          "write": "Midpoint of $AC$ $=$ midpoint of $BD$ $= (1.5, 2.5, 2.5)$ ✓",
          "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"137,65.3 30,80 147.1,94.7 254.1,80\" class=\"fs\"/><polygon points=\"30,80 137,65.3 254.1,80 147.1,94.7\" class=\"k\"/><circle cx=\"137\" cy=\"65.3\" r=\"4\" class=\"ink\"/><text x=\"137\" y=\"55.3\" text-anchor=\"middle\" class=\"tn\">A</text><circle cx=\"30\" cy=\"80\" r=\"4\" class=\"ink\"/><text x=\"20\" y=\"84\" text-anchor=\"end\" class=\"tn\">B</text><circle cx=\"147.1\" cy=\"94.7\" r=\"4\" class=\"ink\"/><text x=\"147.1\" y=\"112.7\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"254.1\" cy=\"80\" r=\"4\" class=\"ink\"/><text x=\"264.1\" y=\"84\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"137\" y1=\"65.3\" x2=\"147.1\" y2=\"94.7\" class=\"a\"/><line x1=\"30\" y1=\"80\" x2=\"254.1\" y2=\"80\" class=\"a d\"/><circle cx=\"142\" cy=\"80\" r=\"4.5\" class=\"dot\"/><line x1=\"172\" y1=\"126\" x2=\"146\" y2=\"86\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"174\" y=\"140\" text-anchor=\"middle\" class=\"tg\">both midpoints: (1.5, 2.5, 2.5)</text></svg>",
          "cap": "The diagonals bisect each other"
        }
      ],
      "answer": "$AB = CD = 6$ and $BC = DA = \\sqrt{43}$, so the opposite sides are equal (and the diagonals bisect each other at $(1.5, 2.5, 2.5)$), so $ABCD$ is a parallelogram. The diagonals $AC = \\sqrt{3}$ and $BD = \\sqrt{155}$ are unequal, so it is not a rectangle.",
      "carry": "Write down which segments are sides and which are diagonals before computing. In space, also check that the diagonals bisect each other, because equal opposite sides alone can come from a figure that is not flat.",
      "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"137,65.3 30,80 147.1,94.7 254.1,80\" class=\"fs\"/><polygon points=\"30,80 137,65.3 254.1,80 147.1,94.7\" class=\"k\"/><circle cx=\"137\" cy=\"65.3\" r=\"4\" class=\"ink\"/><text x=\"137\" y=\"55.3\" text-anchor=\"middle\" class=\"tn\">A</text><circle cx=\"30\" cy=\"80\" r=\"4\" class=\"ink\"/><text x=\"20\" y=\"84\" text-anchor=\"end\" class=\"tn\">B</text><circle cx=\"147.1\" cy=\"94.7\" r=\"4\" class=\"ink\"/><text x=\"147.1\" y=\"112.7\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"254.1\" cy=\"80\" r=\"4\" class=\"ink\"/><text x=\"264.1\" y=\"84\" text-anchor=\"start\" class=\"tn\">D</text><text x=\"137\" y=\"39.3\" text-anchor=\"middle\" class=\"ts\">A(1, 2, 3)</text><text x=\"147.1\" y=\"128.7\" text-anchor=\"middle\" class=\"ts\">C(2, 3, 2)</text><text x=\"32\" y=\"106\" text-anchor=\"start\" class=\"ts\">B(−1, −2, −1)</text><text x=\"252.1\" y=\"62\" text-anchor=\"end\" class=\"ts\">D(4, 7, 6)</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">Drawn to scale in its own plane</text></svg>",
      "cap": "The four points, drawn to scale in their own plane"
    },
    {
      "title": "Sum of distances is constant",
      "level": "Board 5 marks · JEE Main",
      "q": "Find the equation of the set of points $P$ such that $PA + PB = 10$, where $A(4, 0, 0)$ and $B(-4, 0, 0)$.",
      "hard": "Two square roots are added, so squaring once does not remove them. Students square the whole equation at once and get lost in a long expansion.",
      "steps": [
        {
          "move": "Read",
          "think": "A locus question: write $PA$ and $PB$ with the distance formula for a general point $P(x, y, z)$, then remove the roots.",
          "write": "$\\sqrt{(x - 4)^2 + y^2 + z^2} + \\sqrt{(x + 4)^2 + y^2 + z^2} = 10$"
        },
        {
          "move": "Picture",
          "think": "$A$ and $B$ are on the $x$-axis, $8$ apart. The total $10$ is more than $8$, so such points exist; it is like a string of length $10$ tied at $A$ and $B$ and pulled tight. I expect an oval shape, symmetric about the $x$-axis and about the $YZ$-plane.",
          "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"6.2\" y1=\"100\" x2=\"247.4\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"247.4\" y=\"115\" text-anchor=\"end\" class=\"ts\">x</text><circle cx=\"197\" cy=\"100\" r=\"4.5\" class=\"ink\"/><circle cx=\"53\" cy=\"100\" r=\"4.5\" class=\"ink\"/><text x=\"197\" y=\"117\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"53\" y=\"117\" text-anchor=\"middle\" class=\"tn\">B</text><polyline points=\"215,100 214.7,95.3 213.6,90.6 211.9,86 209.6,81.5 206.6,77.2 202.9,73 198.7,69 193.9,65.3 188.6,61.8 182.9,58.6 176.6,55.8 170,53.2 163,51.1 155.8,49.3 148.3,47.8 140.6,46.8 132.8,46.2 125,46 117.2,46.2 109.4,46.8 101.7,47.8 94.2,49.3 87,51.1 80,53.2 73.4,55.8 67.1,58.6 61.4,61.8 56.1,65.3 51.3,69 47.1,73 43.4,77.2 40.4,81.5 38.1,86 36.4,90.6 35.3,95.3 35,100 35.3,104.7 36.4,109.4 38.1,114 40.4,118.5 43.4,122.8 47.1,127 51.3,131 56.1,134.7 61.4,138.2 67.1,141.4 73.4,144.2 80,146.8 87,148.9 94.2,150.7 101.7,152.2 109.4,153.2 117.2,153.8 125,154 132.8,153.8 140.6,153.2 148.3,152.2 155.8,150.7 163,148.9 170,146.8 176.6,144.2 182.9,141.4 188.6,138.2 193.9,134.7 198.7,131 202.9,127 206.6,122.8 209.6,118.5 211.9,114 213.6,109.4 214.7,104.7 215,100\" class=\"g d\"/><circle cx=\"103.4\" cy=\"47.6\" r=\"4.5\" class=\"dot\"/><line x1=\"103.4\" y1=\"47.6\" x2=\"197\" y2=\"100\" class=\"a\"/><line x1=\"103.4\" y1=\"47.6\" x2=\"53\" y2=\"100\" class=\"a\"/><text x=\"145\" y=\"22\" text-anchor=\"middle\" class=\"ts\">A string of length 10 tied at A and B</text><text x=\"145\" y=\"180\" text-anchor=\"middle\" class=\"tg\">P traces an oval around the x-axis</text></svg>",
          "cap": "In the XY-plane, P moves on an oval"
        },
        {
          "move": "Plan",
          "think": "Do not square the sum directly. Move one root to the other side, then squaring leaves only one root. And $PA^2 - PB^2$ will be simple, because $y^2$ and $z^2$ cancel in it.",
          "write": "$PA = 10 - PB \\Rightarrow PA^2 = 100 - 20\\,PB + PB^2$"
        },
        {
          "move": "Do",
          "think": "Compute $PA^2 - PB^2 = (x - 4)^2 - (x + 4)^2 = -16x$. So $-16x = 100 - 20\\,PB$. Divide by $4$ and isolate the root.",
          "write": "$20\\,PB = 100 + 16x \\Rightarrow 5\\,PB = 25 + 4x$"
        },
        {
          "move": "Do",
          "think": "Now square once more. Only one root is left, so this time it disappears.",
          "write": "$25[(x + 4)^2 + y^2 + z^2] = (25 + 4x)^2 \\Rightarrow 25x^2 + 200x + 400 + 25y^2 + 25z^2 = 625 + 200x + 16x^2$, so $9x^2 + 25y^2 + 25z^2 = 225$"
        },
        {
          "move": "Check",
          "think": "Test easy points. $(5, 0, 0)$: $PA = 1$, $PB = 9$, sum $10$, and $9 \\times 25 = 225$ ✓. $(0, 3, 0)$: $PA = PB = \\sqrt{16 + 9} = 5$, sum $10$, and $25 \\times 9 = 225$ ✓. The equation is symmetric in $y$ and $z$, as the picture said.",
          "write": "$(5, 0, 0)$ and $(0, 3, 0)$ both satisfy it ✓",
          "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"6.2\" y1=\"100\" x2=\"247.4\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"247.4\" y=\"115\" text-anchor=\"end\" class=\"ts\">x</text><circle cx=\"197\" cy=\"100\" r=\"4.5\" class=\"ink\"/><circle cx=\"53\" cy=\"100\" r=\"4.5\" class=\"ink\"/><text x=\"197\" y=\"117\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"53\" y=\"117\" text-anchor=\"middle\" class=\"tn\">B</text><polyline points=\"215,100 214.7,95.3 213.6,90.6 211.9,86 209.6,81.5 206.6,77.2 202.9,73 198.7,69 193.9,65.3 188.6,61.8 182.9,58.6 176.6,55.8 170,53.2 163,51.1 155.8,49.3 148.3,47.8 140.6,46.8 132.8,46.2 125,46 117.2,46.2 109.4,46.8 101.7,47.8 94.2,49.3 87,51.1 80,53.2 73.4,55.8 67.1,58.6 61.4,61.8 56.1,65.3 51.3,69 47.1,73 43.4,77.2 40.4,81.5 38.1,86 36.4,90.6 35.3,95.3 35,100 35.3,104.7 36.4,109.4 38.1,114 40.4,118.5 43.4,122.8 47.1,127 51.3,131 56.1,134.7 61.4,138.2 67.1,141.4 73.4,144.2 80,146.8 87,148.9 94.2,150.7 101.7,152.2 109.4,153.2 117.2,153.8 125,154 132.8,153.8 140.6,153.2 148.3,152.2 155.8,150.7 163,148.9 170,146.8 176.6,144.2 182.9,141.4 188.6,138.2 193.9,134.7 198.7,131 202.9,127 206.6,122.8 209.6,118.5 211.9,114 213.6,109.4 214.7,104.7 215,100\" class=\"g d\"/><circle cx=\"215\" cy=\"100\" r=\"5\" class=\"dot\"/><text x=\"222\" y=\"92\" text-anchor=\"start\" class=\"to\">(5, 0, 0)</text><text x=\"206\" y=\"78\" text-anchor=\"middle\" class=\"tn\">1</text><circle cx=\"125\" cy=\"46\" r=\"5\" class=\"dot\"/><text x=\"125\" y=\"36\" text-anchor=\"middle\" class=\"to\">(0, 3, 0)</text><line x1=\"125\" y1=\"46\" x2=\"197\" y2=\"100\" class=\"k1\"/><line x1=\"125\" y1=\"46\" x2=\"53\" y2=\"100\" class=\"k1\"/><text x=\"168.2\" y=\"65.8\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"81.8\" y=\"65.8\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"145\" y=\"180\" text-anchor=\"middle\" class=\"tg\">1 + 9 = 10 and 5 + 5 = 10</text></svg>",
          "cap": "Two easy points to test"
        }
      ],
      "answer": "$9x^2 + 25y^2 + 25z^2 = 225$.",
      "carry": "With a sum of two roots, isolate one root before squaring, and look for a difference of squares that cancels terms. Then test the final equation with one or two points you can check by hand.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"6.2\" y1=\"100\" x2=\"247.4\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"247.4\" y=\"115\" text-anchor=\"end\" class=\"ts\">x</text><circle cx=\"197\" cy=\"100\" r=\"4.5\" class=\"ink\"/><circle cx=\"53\" cy=\"100\" r=\"4.5\" class=\"ink\"/><text x=\"197\" y=\"117\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"53\" y=\"117\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"201\" y=\"132\" text-anchor=\"middle\" class=\"ts\">(4, 0, 0)</text><text x=\"49\" y=\"132\" text-anchor=\"middle\" class=\"ts\">(−4, 0, 0)</text><circle cx=\"153.8\" cy=\"48.8\" r=\"5\" class=\"dot\"/><text x=\"153.8\" y=\"38.8\" text-anchor=\"middle\" class=\"to\">P(x, y, z)</text><line x1=\"153.8\" y1=\"48.8\" x2=\"197\" y2=\"100\" class=\"a\"/><line x1=\"153.8\" y1=\"48.8\" x2=\"53\" y2=\"100\" class=\"a\"/><text x=\"186.2\" y=\"71.2\" text-anchor=\"start\" class=\"to\">PA</text><text x=\"85.4\" y=\"71.2\" text-anchor=\"end\" class=\"to\">PB</text><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"t\">AB = 8, and PA + PB = 10</text></svg>",
      "cap": "A and B on the x-axis, P anywhere in space"
    },
    {
      "title": "Where the angle bisector meets the opposite side",
      "level": "JEE Main (uses the section formula)",
      "q": "$A(3, 2, 0)$, $B(5, 3, 2)$ and $C(-9, 6, -3)$ are the vertices of a triangle. The bisector of angle $A$ meets $BC$ at $D$. Find the coordinates of $D$.",
      "hard": "Nothing in the question mentions a ratio. You have to remember a fact from geometry (the angle bisector theorem), then combine it with the distance formula and the section formula. The section formula is not in the current NCERT chapter; it is enrichment for JEE.",
      "steps": [
        {
          "move": "Recall",
          "think": "The angle bisector theorem: the bisector of angle $A$ divides the opposite side $BC$ in the ratio of the two sides that make the angle.",
          "write": "$\\dfrac{BD}{DC} = \\dfrac{AB}{AC}$",
          "fig": "<svg viewBox=\"0 0 290 150\"><polygon points=\"63.5,92.2 30,120 249.9,120\" class=\"fs\"/><polygon points=\"63.5,92.2 30,120 249.9,120\" class=\"k\"/><line x1=\"63.5\" y1=\"92.2\" x2=\"71.2\" y2=\"120\" class=\"a\"/><circle cx=\"71.2\" cy=\"120\" r=\"4.5\" class=\"dot\"/><text x=\"63.5\" y=\"83.2\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"26\" y=\"136\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"251.9\" y=\"136\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"71.2\" y=\"136\" text-anchor=\"middle\" class=\"to\">D</text><text x=\"40.7\" y=\"104.1\" text-anchor=\"end\" class=\"tn\">AB</text><text x=\"160.7\" y=\"98.1\" text-anchor=\"middle\" class=\"tn\">AC</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"tg\">BD : DC = AB : AC</text></svg>",
          "cap": "The bisector cuts BC in the ratio of the sides"
        },
        {
          "move": "Do",
          "think": "So I need $AB$ and $AC$. $B - A = (2, 1, 2)$ and $C - A = (-12, 4, -3)$.",
          "write": "$AB = \\sqrt{4 + 1 + 4} = 3$, $AC = \\sqrt{144 + 16 + 9} = 13$"
        },
        {
          "move": "Plan",
          "think": "$D$ divides $BC$ internally in the ratio $3 : 13$. In the section formula, the far point $C$ gets the weight $3$ and the near point $B$ gets $13$.",
          "write": "$D = \\dfrac{3C + 13B}{16}$",
          "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"30\" y1=\"55\" x2=\"262\" y2=\"55\" class=\"k\"/><circle cx=\"30\" cy=\"55\" r=\"5\" class=\"ink\"/><circle cx=\"262\" cy=\"55\" r=\"5\" class=\"ink\"/><circle cx=\"73.5\" cy=\"55\" r=\"5\" class=\"dot\"/><text x=\"30\" y=\"40\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"262\" y=\"40\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"73.5\" y=\"40\" text-anchor=\"middle\" class=\"to\">D</text><text x=\"51.8\" y=\"75\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"167.8\" y=\"75\" text-anchor=\"middle\" class=\"to\">13</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"tg\">D = (3C + 13B) ÷ 16: near B</text></svg>",
          "cap": "D divides BC in the ratio 3 : 13"
        },
        {
          "move": "Do",
          "think": "One coordinate at a time.",
          "write": "$x = \\dfrac{3(-9) + 13(5)}{16} = \\dfrac{38}{16} = \\dfrac{19}{8}$, $y = \\dfrac{3(6) + 13(3)}{16} = \\dfrac{57}{16}$, $z = \\dfrac{3(-3) + 13(2)}{16} = \\dfrac{17}{16}$"
        },
        {
          "move": "Check",
          "think": "$AB$ is much shorter than $AC$, so $D$ should be much nearer $B$ than $C$. $B$ is $(5, 3, 2)$ and $D \\approx (2.4, 3.6, 1.1)$, while $C$ is far away at $(-9, 6, -3)$. Computing, $BD : DC$ comes out as $3 : 13$, about $0.23$.",
          "write": "$D$ is near $B$, and $BD : DC = 3 : 13$ ✓"
        }
      ],
      "answer": "$D\\left(\\dfrac{19}{8}, \\dfrac{57}{16}, \\dfrac{17}{16}\\right)$.",
      "carry": "When a question gives a geometric condition but no numbers, ask which theorem turns it into a ratio or an equation in distances. Then the distance formula supplies the numbers.",
      "fig": "<svg viewBox=\"0 0 290 168\"><polygon points=\"63.5,92.2 30,120 249.9,120\" class=\"fs\"/><polygon points=\"63.5,92.2 30,120 249.9,120\" class=\"k\"/><line x1=\"63.5\" y1=\"92.2\" x2=\"71.2\" y2=\"120\" class=\"a\"/><circle cx=\"71.2\" cy=\"120\" r=\"4.5\" class=\"dot\"/><text x=\"63.5\" y=\"83.2\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"26\" y=\"136\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"251.9\" y=\"136\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"71.2\" y=\"136\" text-anchor=\"middle\" class=\"to\">D</text><text x=\"93.5\" y=\"86.2\" text-anchor=\"start\" class=\"ts\">A(3, 2, 0)</text><text x=\"26\" y=\"150\" text-anchor=\"start\" class=\"ts\">B(5, 3, 2)</text><text x=\"251.9\" y=\"150\" text-anchor=\"end\" class=\"ts\">C(−9, 6, −3)</text><text x=\"150\" y=\"24\" text-anchor=\"middle\" class=\"to\">AD bisects angle A</text></svg>",
      "cap": "Triangle ABC drawn to scale, with the bisector AD"
    }
  ],
  "stuck": [
    {
      "move": "Draw the box",
      "how": "Turn the coordinates into a picture: the point is the far corner of a box from the origin. Feet of perpendiculars are other corners of the same box.",
      "eg": "For $P(3, -4, 5)$, the foot on the $x$-axis is the corner $(3, 0, 0)$, so the distance from the $x$-axis is the diagonal of a $4$ by $5$ face: $\\sqrt{41}$.",
      "fig": "<svg viewBox=\"0 0 290 205\"><line x1=\"175\" y1=\"138\" x2=\"175\" y2=\"138\" class=\"m d\"/><line x1=\"175\" y1=\"138\" x2=\"119.2\" y2=\"175.8\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"175\" y1=\"138\" x2=\"175\" y2=\"138\" class=\"m d\"/><line x1=\"175\" y1=\"138\" x2=\"265\" y2=\"138\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"175\" y1=\"138\" x2=\"175\" y2=\"138\" class=\"m d\"/><line x1=\"175\" y1=\"138\" x2=\"175\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"108.7\" y=\"186.8\" text-anchor=\"middle\" class=\"tn\">X</text><text x=\"274.4\" y=\"152\" text-anchor=\"middle\" class=\"tn\">Y</text><text x=\"185\" y=\"25.4\" text-anchor=\"middle\" class=\"tn\">Z</text><line x1=\"175\" y1=\"138\" x2=\"40\" y2=\"138\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"42\" y=\"154\" text-anchor=\"middle\" class=\"tn\">−y</text><line x1=\"175\" y1=\"138\" x2=\"141.5\" y2=\"160.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"69.5\" y2=\"160.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"160.7\" x2=\"103\" y2=\"138\" class=\"m d\"/><line x1=\"103\" y1=\"138\" x2=\"175\" y2=\"138\" class=\"m d\"/><line x1=\"175\" y1=\"48\" x2=\"141.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"70.7\" x2=\"69.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"70.7\" x2=\"103\" y2=\"48\" class=\"m d\"/><line x1=\"103\" y1=\"48\" x2=\"175\" y2=\"48\" class=\"m d\"/><line x1=\"175\" y1=\"138\" x2=\"175\" y2=\"48\" class=\"m d\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"141.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"160.7\" x2=\"69.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"103\" y1=\"138\" x2=\"103\" y2=\"48\" class=\"m d\"/><polygon points=\"141.5,160.7 69.5,160.7 69.5,70.7 141.5,70.7\" class=\"fo\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"141.5\" y2=\"160.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"69.5\" y2=\"160.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"160.7\" x2=\"69.5\" y2=\"160.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"160.7\" x2=\"141.5\" y2=\"160.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"70.7\" x2=\"141.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"70.7\" x2=\"69.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"70.7\" x2=\"69.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"70.7\" x2=\"141.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"141.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"141.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"160.7\" x2=\"69.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"69.5\" y1=\"160.7\" x2=\"69.5\" y2=\"70.7\" class=\"m d\"/><line x1=\"141.5\" y1=\"160.7\" x2=\"69.5\" y2=\"70.7\" class=\"a w3\"/><circle cx=\"69.5\" cy=\"70.7\" r=\"4\" class=\"dot\"/><circle cx=\"141.5\" cy=\"160.7\" r=\"3.5\" class=\"ink\"/><text x=\"60.5\" y=\"66.7\" text-anchor=\"middle\" class=\"to\">P</text><text x=\"149.5\" y=\"174.7\" text-anchor=\"start\" class=\"tn\">(3, 0, 0)</text><text x=\"105.5\" y=\"154.7\" text-anchor=\"middle\" class=\"tn\">4</text><text x=\"78.5\" y=\"119.7\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"150\" y=\"200\" text-anchor=\"middle\" class=\"tg\">Face diagonal: √(4² + 5²) = √41</text></svg>",
      "cap": "The foot (3, 0, 0) and P are corners of one face of the box"
    },
    {
      "move": "Borrow the 2D pattern",
      "how": "Most results here are the plane results with a $z$-term added. Recall the 2D version, then add the third coordinate.",
      "eg": "$\\sqrt{\\Delta x^2 + \\Delta y^2}$ becomes $\\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$, and the perpendicular bisector line becomes a perpendicular bisector plane.",
      "fig": "<svg viewBox=\"0 0 300 170\"><polygon points=\"25,130 105,130 105,70\" class=\"fn\"/><polygon points=\"25,130 105,130 105,70\" class=\"k1\"/><text x=\"65\" y=\"147\" text-anchor=\"middle\" class=\"tn\">Δx</text><text x=\"115\" y=\"104\" text-anchor=\"start\" class=\"tn\">Δy</text><line x1=\"25\" y1=\"130\" x2=\"105\" y2=\"70\" class=\"a w3\"/><text x=\"55\" y=\"92\" text-anchor=\"middle\" class=\"to\">d</text><text x=\"65\" y=\"30\" text-anchor=\"middle\" class=\"ts\">2D: d² = Δx² + Δy²</text><line x1=\"195\" y1=\"130\" x2=\"170.2\" y2=\"146.8\" class=\"k1\"/><line x1=\"170.2\" y1=\"146.8\" x2=\"230.2\" y2=\"146.8\" class=\"k1\"/><line x1=\"230.2\" y1=\"146.8\" x2=\"255\" y2=\"130\" class=\"k1\"/><line x1=\"255\" y1=\"130\" x2=\"195\" y2=\"130\" class=\"k1\"/><line x1=\"195\" y1=\"78\" x2=\"170.2\" y2=\"94.8\" class=\"k1\"/><line x1=\"170.2\" y1=\"94.8\" x2=\"230.2\" y2=\"94.8\" class=\"k1\"/><line x1=\"230.2\" y1=\"94.8\" x2=\"255\" y2=\"78\" class=\"k1\"/><line x1=\"255\" y1=\"78\" x2=\"195\" y2=\"78\" class=\"k1\"/><line x1=\"195\" y1=\"130\" x2=\"195\" y2=\"78\" class=\"k1\"/><line x1=\"170.2\" y1=\"146.8\" x2=\"170.2\" y2=\"94.8\" class=\"k1\"/><line x1=\"230.2\" y1=\"146.8\" x2=\"230.2\" y2=\"94.8\" class=\"k1\"/><line x1=\"255\" y1=\"130\" x2=\"255\" y2=\"78\" class=\"k1\"/><line x1=\"195\" y1=\"130\" x2=\"230.2\" y2=\"146.8\" class=\"m d\"/><line x1=\"195\" y1=\"130\" x2=\"230.2\" y2=\"94.8\" class=\"a w3\"/><text x=\"254.6\" y=\"152.4\" text-anchor=\"middle\" class=\"tn\">Δy</text><text x=\"164.2\" y=\"164.8\" text-anchor=\"middle\" class=\"tn\">Δx</text><text x=\"238.2\" y=\"124.8\" text-anchor=\"start\" class=\"tn\">Δz</text><text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"to\">3D: add Δz²</text></svg>",
      "cap": "One Pythagoras in 2D, two in 3D"
    },
    {
      "move": "Use the zeros you know",
      "how": "A point on an axis or a plane already has some coordinates fixed at zero. Write it that way, and only one or two unknowns are left.",
      "eg": "A point on the $y$-axis equidistant from $(3, 1, 2)$ and $(5, 5, 2)$ is $(0, y, 0)$: $9 + (y - 1)^2 + 4 = 25 + (y - 5)^2 + 4$ gives $y = 5$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"20\" y1=\"125\" x2=\"272\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"145\" text-anchor=\"end\" class=\"ts\">y-axis</text><circle cx=\"150\" cy=\"125\" r=\"6\" class=\"dot\"/><text x=\"150\" y=\"147\" text-anchor=\"middle\" class=\"to\">P(0, y, 0)</text><circle cx=\"55\" cy=\"45\" r=\"5\" class=\"ink\"/><circle cx=\"240\" cy=\"55\" r=\"5\" class=\"ink\"/><text x=\"55\" y=\"32\" text-anchor=\"middle\" class=\"tn\">A(3, 1, 2)</text><text x=\"240\" y=\"42\" text-anchor=\"middle\" class=\"tn\">B(5, 5, 2)</text><line x1=\"150\" y1=\"125\" x2=\"55\" y2=\"45\" class=\"a d\"/><line x1=\"150\" y1=\"125\" x2=\"240\" y2=\"55\" class=\"a d\"/><text x=\"85\" y=\"96\" text-anchor=\"end\" class=\"to\">PA</text><text x=\"212\" y=\"98\" text-anchor=\"start\" class=\"to\">PB</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"tg\">x = 0 and z = 0: only y is unknown</text></svg>",
      "cap": "A point on the y-axis has x = 0 and z = 0"
    },
    {
      "move": "Estimate the size first",
      "how": "A distance is at least the largest single difference and at most the sum of the three differences. A quick estimate catches slips.",
      "eg": "From $(1, -3, 4)$ to $(-4, 1, 2)$ the differences are $5$, $4$, $2$, so the distance is between $5$ and $11$. And $3\\sqrt{5} \\approx 6.7$ fits.",
      "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"19\" y1=\"70\" x2=\"273\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"25\" y1=\"66\" x2=\"25\" y2=\"74\" class=\"k1\"/><text x=\"25\" y=\"86\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"65\" y1=\"66\" x2=\"65\" y2=\"74\" class=\"k1\"/><text x=\"65\" y=\"86\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"105\" y1=\"66\" x2=\"105\" y2=\"74\" class=\"k1\"/><text x=\"105\" y=\"86\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"145\" y1=\"66\" x2=\"145\" y2=\"74\" class=\"k1\"/><text x=\"145\" y=\"86\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"185\" y1=\"66\" x2=\"185\" y2=\"74\" class=\"k1\"/><text x=\"185\" y=\"86\" text-anchor=\"middle\" class=\"ts\">8</text><line x1=\"225\" y1=\"66\" x2=\"225\" y2=\"74\" class=\"k1\"/><text x=\"225\" y=\"86\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"265\" y1=\"66\" x2=\"265\" y2=\"74\" class=\"k1\"/><text x=\"265\" y=\"86\" text-anchor=\"middle\" class=\"ts\">12</text><rect x=\"125\" y=\"61\" width=\"120\" height=\"17\" class=\"fo\"/><rect x=\"125\" y=\"61\" width=\"120\" height=\"17\" class=\"a\"/><line x1=\"19\" y1=\"70\" x2=\"273\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"25\" y1=\"66\" x2=\"25\" y2=\"74\" class=\"k1\"/><text x=\"25\" y=\"86\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"65\" y1=\"66\" x2=\"65\" y2=\"74\" class=\"k1\"/><text x=\"65\" y=\"86\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"105\" y1=\"66\" x2=\"105\" y2=\"74\" class=\"k1\"/><text x=\"105\" y=\"86\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"145\" y1=\"66\" x2=\"145\" y2=\"74\" class=\"k1\"/><text x=\"145\" y=\"86\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"185\" y1=\"66\" x2=\"185\" y2=\"74\" class=\"k1\"/><text x=\"185\" y=\"86\" text-anchor=\"middle\" class=\"ts\">8</text><line x1=\"225\" y1=\"66\" x2=\"225\" y2=\"74\" class=\"k1\"/><text x=\"225\" y=\"86\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"265\" y1=\"66\" x2=\"265\" y2=\"74\" class=\"k1\"/><text x=\"265\" y=\"86\" text-anchor=\"middle\" class=\"ts\">12</text><circle cx=\"159.2\" cy=\"70\" r=\"5\" class=\"dot\"/><text x=\"159.2\" y=\"48\" text-anchor=\"middle\" class=\"tg\">3√5 ≈ 6.7</text><text x=\"125\" y=\"106\" text-anchor=\"middle\" class=\"ts\">largest Δ = 5</text><text x=\"245\" y=\"106\" text-anchor=\"middle\" class=\"ts\">5 + 4 + 2 = 11</text><text x=\"145\" y=\"126\" text-anchor=\"middle\" class=\"t\">The answer must land in the band</text></svg>",
      "cap": "The distance lies between 5 and 11"
    },
    {
      "move": "Hunt for symmetry",
      "how": "Ask which points must obviously belong to the answer. A symmetric shape gives you test points for free.",
      "eg": "For $PA = PB$ with $A(1, 2, 3)$, $B(3, 2, -1)$, the midpoint $(2, 2, 1)$ must lie on the locus. It satisfies $x - 2z = 0$, so the answer passes the test.",
      "fig": "<svg viewBox=\"0 0 290 180\"><polygon points=\"125,30 175,10 175,130 125,150\" class=\"fg\"/><polygon points=\"125,30 175,10 175,130 125,150\" class=\"g\"/><circle cx=\"40\" cy=\"95\" r=\"5\" class=\"ink\"/><circle cx=\"245\" cy=\"75\" r=\"5\" class=\"ink\"/><line x1=\"40\" y1=\"95\" x2=\"245\" y2=\"75\" class=\"k1\"/><circle cx=\"150\" cy=\"85\" r=\"5\" class=\"dot\"/><text x=\"40\" y=\"116\" text-anchor=\"middle\" class=\"tn\">A(1, 2, 3)</text><text x=\"280\" y=\"98\" text-anchor=\"end\" class=\"tn\">B(3, 2, −1)</text><text x=\"92\" y=\"72\" text-anchor=\"middle\" class=\"to\">M(2, 2, 1)</text><line x1=\"118\" y1=\"76\" x2=\"145\" y2=\"83\" class=\"a\"/><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"tg\">M must satisfy x − 2z = 0: 2 − 2 = 0</text></svg>",
      "cap": "The midpoint lies on the bisecting plane"
    },
    {
      "move": "Test an easy point",
      "how": "After a long expansion, put in a point you can check by hand, such as a point on an axis.",
      "eg": "For $PA + PB = 10$ with $A(4, 0, 0)$, $B(-4, 0, 0)$: the point $(5, 0, 0)$ has $PA + PB = 1 + 9 = 10$, so it must satisfy the equation you found.",
      "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"6.2\" y1=\"100\" x2=\"247.4\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"247.4\" y=\"115\" text-anchor=\"end\" class=\"ts\">x</text><circle cx=\"197\" cy=\"100\" r=\"4.5\" class=\"ink\"/><circle cx=\"53\" cy=\"100\" r=\"4.5\" class=\"ink\"/><text x=\"197\" y=\"117\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"53\" y=\"117\" text-anchor=\"middle\" class=\"tn\">B</text><polyline points=\"215,100 214.7,95.3 213.6,90.6 211.9,86 209.6,81.5 206.6,77.2 202.9,73 198.7,69 193.9,65.3 188.6,61.8 182.9,58.6 176.6,55.8 170,53.2 163,51.1 155.8,49.3 148.3,47.8 140.6,46.8 132.8,46.2 125,46 117.2,46.2 109.4,46.8 101.7,47.8 94.2,49.3 87,51.1 80,53.2 73.4,55.8 67.1,58.6 61.4,61.8 56.1,65.3 51.3,69 47.1,73 43.4,77.2 40.4,81.5 38.1,86 36.4,90.6 35.3,95.3 35,100 35.3,104.7 36.4,109.4 38.1,114 40.4,118.5 43.4,122.8 47.1,127 51.3,131 56.1,134.7 61.4,138.2 67.1,141.4 73.4,144.2 80,146.8 87,148.9 94.2,150.7 101.7,152.2 109.4,153.2 117.2,153.8 125,154 132.8,153.8 140.6,153.2 148.3,152.2 155.8,150.7 163,148.9 170,146.8 176.6,144.2 182.9,141.4 188.6,138.2 193.9,134.7 198.7,131 202.9,127 206.6,122.8 209.6,118.5 211.9,114 213.6,109.4 214.7,104.7 215,100\" class=\"g d\"/><circle cx=\"215\" cy=\"100\" r=\"5\" class=\"dot\"/><text x=\"222\" y=\"92\" text-anchor=\"start\" class=\"to\">(5, 0, 0)</text><path d=\"M197 94 C203 83.3 209 83.3 215 94\" class=\"a\"/><text x=\"198.8\" y=\"78\" text-anchor=\"middle\" class=\"to\">1</text><path d=\"M53 94 C107 58 161 58 215 94\" class=\"a\"/><text x=\"134\" y=\"62\" text-anchor=\"middle\" class=\"to\">9</text><text x=\"145\" y=\"180\" text-anchor=\"middle\" class=\"tg\">1 + 9 = 10, so 9(25) = 225 must hold</text></svg>",
      "cap": "Test the point (5, 0, 0)"
    }
  ],
  "checks": [
    "Coordinates can be negative, distances cannot. Take $|z|$ for the distance from the $XY$-plane, and a square root of a sum of squares for any other distance.",
    "A point with a zero coordinate is on a coordinate plane (one zero) or an axis (two zeros), and is in no octant.",
    "In each bracket of the distance formula, subtract the same coordinate of the two points. The order of the points does not matter.",
    "When you solve for an unknown coordinate from a squared equation, expect two values and check each one against the question."
  ],
  "life": {
    "examples": [
      {
        "title": "Coordinates of a point and its distance from the origin",
        "q": "Take one corner of a room as the origin and the floor as the $XY$-plane. A lamp hangs $1.5$ m from one wall, $2$ m from the other wall and $2.5$ m above the floor. Write its coordinates and find its distance from the corner.",
        "life": "To tell an electrician where to fix a hook for a hanging lamp, you give three numbers: how far from one wall, how far from the other wall, and how high above the floor.",
        "solve": "The real thing says: three distances from three surfaces at right angles fix the spot. Prove it and finish: the distances from the $YZ$, $ZX$ and $XY$ planes are $x$, $y$ and $z$, so the lamp is at $P(1.5, 2, 2.5)$. Its distance from the corner is $OP = \\sqrt{1.5^2 + 2^2 + 2.5^2} = \\sqrt{2.25 + 4 + 6.25} = \\sqrt{12.5} \\approx 3.54$ m.",
        "fig": "<svg viewBox=\"0 0 300 210\"><polygon points=\"150,150 94.2,187.8 199.2,187.8 255,150\" class=\"fs\"/><polygon points=\"150,150 255,150 255,42 150,42\" class=\"fn\"/><polygon points=\"150,150 94.2,187.8 94.2,79.8 150,42\" class=\"fw\"/><line x1=\"150\" y1=\"150\" x2=\"88.6\" y2=\"191.6\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"150\" x2=\"264\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"33\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"80.8\" y=\"200.8\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"273\" y=\"162\" text-anchor=\"middle\" class=\"tn\">y</text><text x=\"159\" y=\"36\" text-anchor=\"middle\" class=\"tn\">z</text><line x1=\"150\" y1=\"150\" x2=\"122.1\" y2=\"168.9\" class=\"m d\"/><line x1=\"122.1\" y1=\"168.9\" x2=\"182.1\" y2=\"168.9\" class=\"m d\"/><line x1=\"182.1\" y1=\"168.9\" x2=\"210\" y2=\"150\" class=\"m d\"/><line x1=\"210\" y1=\"150\" x2=\"150\" y2=\"150\" class=\"m d\"/><line x1=\"150\" y1=\"75\" x2=\"122.1\" y2=\"93.9\" class=\"m d\"/><line x1=\"122.1\" y1=\"93.9\" x2=\"182.1\" y2=\"93.9\" class=\"m d\"/><line x1=\"182.1\" y1=\"93.9\" x2=\"210\" y2=\"75\" class=\"m d\"/><line x1=\"210\" y1=\"75\" x2=\"150\" y2=\"75\" class=\"m d\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"75\" class=\"m d\"/><line x1=\"122.1\" y1=\"168.9\" x2=\"122.1\" y2=\"93.9\" class=\"m d\"/><line x1=\"182.1\" y1=\"168.9\" x2=\"182.1\" y2=\"93.9\" class=\"m d\"/><line x1=\"210\" y1=\"150\" x2=\"210\" y2=\"75\" class=\"m d\"/><line x1=\"182.1\" y1=\"93.9\" x2=\"182.1\" y2=\"68.4\" class=\"k1\"/><circle cx=\"182.1\" cy=\"93.9\" r=\"6\" class=\"dot\"/><line x1=\"150\" y1=\"150\" x2=\"182.1\" y2=\"93.9\" class=\"a w3\"/><text x=\"160\" y=\"54\" text-anchor=\"start\" class=\"to\">lamp (1.5, 2, 2.5)</text><text x=\"141\" y=\"145\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"117.1\" y=\"161.5\" text-anchor=\"end\" class=\"ts\">1.5</text><text x=\"152.1\" y=\"182.9\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"187.1\" y=\"131.4\" text-anchor=\"start\" class=\"ts\">2.5</text><text x=\"200\" y=\"200\" text-anchor=\"middle\" class=\"ts\">floor = XY-plane, lengths in m</text></svg>",
        "cap": "Two walls and the floor are the three coordinate planes"
      },
      {
        "title": "The diagonal of a box",
        "q": "A box has one corner at $O(0, 0, 0)$ and the opposite corner at $P(4, 3, 12)$, in cm. Find the length $OP$.",
        "life": "A long umbrella or rod that will not lie flat in a car boot or a trunk often fits when you slant it from a bottom corner to the opposite top corner.",
        "solve": "The real thing says: the corner-to-corner slant is the longest straight line that fits inside a box. Prove it: Pythagoras on the floor gives the floor diagonal $\\sqrt{4^2 + 3^2} = 5$, and Pythagoras again with the height gives $\\sqrt{5^2 + 12^2} = 13$ cm. This is the distance formula: $\\sqrt{16 + 9 + 144} = \\sqrt{169} = 13$. Every edge (at most $12$) and every face diagonal (at most $\\sqrt{4^2 + 12^2} = \\sqrt{160} \\approx 12.6$) is shorter.",
        "fig": "<svg viewBox=\"0 0 290 205\"><line x1=\"80\" y1=\"158\" x2=\"52.7\" y2=\"176.5\" class=\"k1\"/><line x1=\"52.7\" y1=\"176.5\" x2=\"85.7\" y2=\"176.5\" class=\"k1\"/><line x1=\"85.7\" y1=\"176.5\" x2=\"113\" y2=\"158\" class=\"k1\"/><line x1=\"113\" y1=\"158\" x2=\"80\" y2=\"158\" class=\"k1\"/><line x1=\"80\" y1=\"26\" x2=\"52.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"52.7\" y1=\"44.5\" x2=\"85.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"85.7\" y1=\"44.5\" x2=\"113\" y2=\"26\" class=\"k1\"/><line x1=\"113\" y1=\"26\" x2=\"80\" y2=\"26\" class=\"k1\"/><line x1=\"80\" y1=\"158\" x2=\"80\" y2=\"26\" class=\"k1\"/><line x1=\"52.7\" y1=\"176.5\" x2=\"52.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"85.7\" y1=\"176.5\" x2=\"85.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"113\" y1=\"158\" x2=\"113\" y2=\"26\" class=\"k1\"/><polygon points=\"80,158 52.7,176.5 85.7,176.5 113,158\" class=\"fs\"/><line x1=\"80\" y1=\"158\" x2=\"52.7\" y2=\"176.5\" class=\"k1\"/><line x1=\"52.7\" y1=\"176.5\" x2=\"85.7\" y2=\"176.5\" class=\"k1\"/><line x1=\"85.7\" y1=\"176.5\" x2=\"113\" y2=\"158\" class=\"k1\"/><line x1=\"113\" y1=\"158\" x2=\"80\" y2=\"158\" class=\"k1\"/><line x1=\"80\" y1=\"26\" x2=\"52.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"52.7\" y1=\"44.5\" x2=\"85.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"85.7\" y1=\"44.5\" x2=\"113\" y2=\"26\" class=\"k1\"/><line x1=\"113\" y1=\"26\" x2=\"80\" y2=\"26\" class=\"k1\"/><line x1=\"80\" y1=\"158\" x2=\"80\" y2=\"26\" class=\"k1\"/><line x1=\"52.7\" y1=\"176.5\" x2=\"52.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"85.7\" y1=\"176.5\" x2=\"85.7\" y2=\"44.5\" class=\"k1\"/><line x1=\"113\" y1=\"158\" x2=\"113\" y2=\"26\" class=\"k1\"/><line x1=\"52.7\" y1=\"176.5\" x2=\"113\" y2=\"158\" class=\"m d\"/><line x1=\"52.7\" y1=\"176.5\" x2=\"113\" y2=\"26\" class=\"a w4\"/><circle cx=\"52.7\" cy=\"176.5\" r=\"4\" class=\"dot\"/><circle cx=\"113\" cy=\"26\" r=\"4\" class=\"dot\"/><text x=\"140\" y=\"162\" text-anchor=\"start\" class=\"ts\">edges 4, 3 and 12 cm</text><text x=\"123\" y=\"92\" text-anchor=\"start\" class=\"tn\">12</text><text x=\"140\" y=\"60\" text-anchor=\"start\" class=\"to\">rod from one corner</text><text x=\"140\" y=\"76\" text-anchor=\"start\" class=\"to\">to the far corner</text><text x=\"140\" y=\"116\" text-anchor=\"start\" class=\"ts\">floor diagonal = 5</text><text x=\"140\" y=\"138\" text-anchor=\"start\" class=\"tg\">rod = √(5² + 12²) = 13</text></svg>",
        "cap": "Floor diagonal first, then up the wall"
      },
      {
        "title": "Distance of a point from an axis",
        "q": "Find the distance of the point $P(3, 4, 5)$ from the $z$-axis.",
        "life": "As a ceiling fan turns, the tip of each blade stays at the same distance from the fan’s vertical rod. That distance is measured straight out, at right angles to the rod, so how high the tip is plays no part.",
        "solve": "The real thing says: measure at right angles to the rod, at the height of the tip, and ignore the height. Prove it: the foot of the perpendicular from $P$ to the $z$-axis is $(0, 0, 5)$, which has the same height as $P$. So the distance is $\\sqrt{3^2 + 4^2 + 0^2} = 5$. In general the distance from the $z$-axis is $\\sqrt{x^2 + y^2}$: the $z$-coordinate drops out.",
        "fig": "<svg viewBox=\"0 0 290 200\"><line x1=\"140\" y1=\"165\" x2=\"140\" y2=\"18.8\" class=\"k w3\"/><text x=\"148\" y=\"28.8\" text-anchor=\"start\" class=\"tn\">z-axis = fan rod</text><polyline points=\"87.3,115.7 96.5,115.5 106.1,114.9 116.1,114 126.4,112.6 136.9,110.9 147.3,108.9 157.7,106.5 167.9,103.9 177.8,101 187.3,97.9 196.2,94.5 204.6,91 212.2,87.4 219,83.7 225,80 230,76.3 234.1,72.6 237.1,69 239.1,65.5 240,62.2 239.7,59 238.4,56.1 236,53.5 232.6,51.1 228.1,49.1 222.7,47.4 216.4,46 209.2,45.1 201.3,44.5 192.7,44.3 183.5,44.5 173.9,45.1 163.9,46 153.6,47.4 143.1,49.1 132.7,51.1 122.3,53.5 112.1,56.1 102.2,59 92.7,62.1 83.8,65.5 75.4,69 67.8,72.6 61,76.3 55,80 50,83.7 45.9,87.4 42.9,91 40.9,94.5 40,97.9 40.3,101 41.6,103.9 44,106.5 47.4,108.9 51.9,110.9 57.3,112.6 63.6,114 70.8,114.9 78.7,115.5 87.3,115.7\" class=\"m d\"/><line x1=\"140\" y1=\"80\" x2=\"176.4\" y2=\"101.4\" class=\"a w3\"/><circle cx=\"176.4\" cy=\"101.4\" r=\"5\" class=\"dot\"/><circle cx=\"140\" cy=\"80\" r=\"3.5\" class=\"ink\"/><text x=\"186.4\" y=\"117.4\" text-anchor=\"start\" class=\"to\">tip P(3, 4, 5)</text><text x=\"132\" y=\"96\" text-anchor=\"end\" class=\"tn\">(0, 0, 5)</text><line x1=\"176.4\" y1=\"186.4\" x2=\"176.4\" y2=\"101.4\" class=\"m d\"/><line x1=\"140\" y1=\"165\" x2=\"176.4\" y2=\"186.4\" class=\"m d\"/><text x=\"158.2\" y=\"82.7\" text-anchor=\"middle\" class=\"tg\">5</text><text x=\"145\" y=\"196\" text-anchor=\"middle\" class=\"tg\">Distance from the rod = √(3² + 4²) = 5</text></svg>",
        "cap": "The blade tip goes round the rod at a fixed distance"
      }
    ]
  }
};
