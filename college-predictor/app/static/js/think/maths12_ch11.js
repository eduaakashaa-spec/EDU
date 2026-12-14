/* Maths Studio (Class 12), Chapter 11 Three Dimensional Geometry: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch11",
  "model": {
    "name": "One point, one direction",
    "idea": "Every line in space is fixed by one point on it and one direction: $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$. Read off the point and the direction, decide how two lines sit (parallel, intersecting or skew), then finish with a dot product (angles), a cross product (distances) or the general point (feet, images and meeting points).",
    "steps": [
      {
        "k": "Read the point and the direction",
        "ask": "What is $\\vec{a}$, a point on the line, and what is $\\vec{b}$, its direction?",
        "tip": "In $\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}$ the tops give the point and the bottoms give the direction. First make the coefficients of $x$, $y$ and $z$ equal to $1$."
      },
      {
        "k": "Write the general point",
        "ask": "Can I write every point of the line with one letter $\\lambda$?",
        "tip": "$(x_1 + a\\lambda,\\ y_1 + b\\lambda,\\ z_1 + c\\lambda)$ turns foot, image and meeting-point questions into one equation in $\\lambda$."
      },
      {
        "k": "Decide the case",
        "ask": "Are the two directions proportional? If not, do the lines meet?",
        "tip": "Proportional direction ratios: parallel. Otherwise find $(\\vec{b_1}\\times\\vec{b_2})\\cdot(\\vec{a_2} - \\vec{a_1})$: zero means they intersect, non-zero means they are skew."
      },
      {
        "k": "Use the matching tool",
        "ask": "Is this an angle, a distance or a point?",
        "tip": "Angle: dot product of the directions. Shortest distance: project the join of the two points on $\\vec{b_1}\\times\\vec{b_2}$. A point: the general point."
      },
      {
        "k": "Check it",
        "ask": "Does my point satisfy every equation? Is my angle acute and my distance positive?",
        "tip": "Put the answer back into both lines. It takes one line of work and catches sign slips."
      }
    ],
    "cues": [
      [
        "direction ratios are given, direction cosines are asked",
        "divide each by $\\sqrt{a^2 + b^2 + c^2}$, and keep both signs unless the sense of the line is fixed"
      ],
      [
        "angle between two lines",
        "dot product of the two directions, with a modulus so the angle is acute"
      ],
      [
        "shortest distance between two lines",
        "first test for parallel; if skew, use $\\dfrac{|(\\vec{b_1}\\times\\vec{b_2})\\cdot(\\vec{a_2} - \\vec{a_1})|}{|\\vec{b_1}\\times\\vec{b_2}|}$"
      ],
      [
        "do the lines meet? find the point",
        "equate the two general points, solve two equations, then verify the third"
      ],
      [
        "foot of the perpendicular, or image, of a point in a line",
        "general point $Q$, make $\\overrightarrow{PQ}\\cdot\\vec{b} = 0$; the image is $2Q - P$"
      ],
      [
        "an equation such as $3x - 6 = 2y + 2 = 6 - 6z$",
        "rewrite it so that $x$, $y$ and $z$ each have coefficient $1$ before reading the direction ratios"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 195\"><line x1=\"50\" y1=\"165\" x2=\"30.2\" y2=\"179.9\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"50\" y1=\"165\" x2=\"150\" y2=\"165\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"50\" y1=\"165\" x2=\"50\" y2=\"90\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"26.2\" y=\"191.9\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"152\" y=\"179\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"57\" y=\"94\" text-anchor=\"start\" class=\"ts\">z</text><line x1=\"65\" y1=\"134.8\" x2=\"285\" y2=\"35.8\" class=\"k1\"/><line x1=\"50\" y1=\"165\" x2=\"120\" y2=\"110\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"120\" y1=\"110\" x2=\"165\" y2=\"89.8\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"50\" y1=\"165\" x2=\"240\" y2=\"56\" class=\"g\" marker-end=\"url(#ag)\"/><circle cx=\"120\" cy=\"110\" r=\"3.5\" class=\"dot\"/><text x=\"114\" y=\"102\" text-anchor=\"end\" class=\"tn\">A</text><circle cx=\"240\" cy=\"56\" r=\"3.5\" class=\"dot\"/><text x=\"240\" y=\"46\" text-anchor=\"middle\" class=\"tn\">P</text><text x=\"94\" y=\"152\" text-anchor=\"start\" class=\"tn\">a</text><text x=\"145\" y=\"82\" text-anchor=\"middle\" class=\"to\">b</text><text x=\"182\" y=\"120\" text-anchor=\"start\" class=\"tg\">r = a + λb</text></svg>",
    "cap": "Every point of the line is the point a plus some multiple of the direction b"
  },
  "critical": [
    {
      "type": "why",
      "q": "A vector has exactly one set of direction cosines, but a line has two. Why?",
      "hint": "A vector has an arrowhead. Does a line? Which way along the line would you measure the angles with the axes?",
      "answer": "A vector points one way, so its angles $\\alpha, \\beta, \\gamma$ with the axes are fixed. A line has no arrowhead: you can travel along it either way. Going the other way changes each angle $\\alpha$ to $180^\\circ - \\alpha$, and so changes every direction cosine to its negative. So a line has two sets, $l, m, n$ and $-l, -m, -n$, unless its sense is given.",
      "fig": "<svg viewBox=\"0 0 290 128\"><line x1=\"20\" y1=\"95\" x2=\"270\" y2=\"30\" class=\"k1\"/><line x1=\"145\" y1=\"62.5\" x2=\"215\" y2=\"44.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"145\" y1=\"62.5\" x2=\"75\" y2=\"80.7\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"145\" cy=\"62.5\" r=\"4\" class=\"dot\"/><text x=\"218\" y=\"64\" text-anchor=\"start\" class=\"to\">this way?</text><text x=\"30\" y=\"116\" text-anchor=\"start\" class=\"to\">or this way?</text></svg>",
      "cap": "A line has no arrowhead: which way do you measure the angles?"
    },
    {
      "type": "whatif",
      "q": "What if a line is perpendicular to the $z$-axis? What can you say about its direction cosines and about the $z$-coordinate of its points?",
      "hint": "What is the angle $\\gamma$ with the $z$-axis, and what is its cosine? Then look at $z = z_1 + c\\lambda$.",
      "answer": "The angle with the $z$-axis is $90^\\circ$, so $n = \\cos 90^\\circ = 0$ and the direction ratio $c$ is $0$. Then $z = z_1 + 0 \\cdot \\lambda = z_1$ for every point, so the line stays at one height, parallel to the $xy$-plane. In Cartesian form this is written $\\dfrac{z - z_1}{0}$, which means $z = z_1$, not a division by zero. Also $l^2 + m^2 = 1$.",
      "fig": "<svg viewBox=\"0 0 290 192\"><line x1=\"110\" y1=\"150\" x2=\"83.6\" y2=\"169.8\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"110\" y1=\"150\" x2=\"260\" y2=\"150\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"79.6\" y=\"181.8\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"262\" y=\"164\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"117\" y=\"24\" text-anchor=\"start\" class=\"ts\">z</text><line x1=\"110\" y1=\"70\" x2=\"250\" y2=\"50\" class=\"k\"/><line x1=\"110\" y1=\"70\" x2=\"30\" y2=\"81.4\" class=\"k\"/><circle cx=\"110\" cy=\"70\" r=\"4\" class=\"dot\"/><path d=\"M110 61 L118.9 59.7 L118.9 68.7\" class=\"a\"/><text x=\"122\" y=\"50\" text-anchor=\"start\" class=\"to\">90°</text><text x=\"250\" y=\"44\" text-anchor=\"end\" class=\"tn\">the line</text></svg>",
      "cap": "A line at right angles to the z-axis"
    },
    {
      "type": "predict",
      "q": "A line makes $45^\\circ$ with the $x$-axis and $45^\\circ$ with the $y$-axis. Predict the angle it makes with the $z$-axis before you calculate. Then check.",
      "hint": "Use $l^2 + m^2 + n^2 = 1$. How much is left for $n^2$ once you have $l^2$ and $m^2$?",
      "answer": "$l^2 + m^2 = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$, so $n^2 = 0$ and $n = 0$: the angle with the $z$-axis is $90^\\circ$. The line lies flat, parallel to the $xy$-plane, along the direction of the line $y = x$. This also shows that a line cannot make $45^\\circ$ with all three axes."
    },
    {
      "type": "flaw",
      "q": "A student finds $\\vec{b_1}\\cdot\\vec{b_2} = 0$ for two lines and writes: \"The lines are perpendicular, so they meet at a right angle.\" What is wrong?",
      "hint": "Think of two edges of a closed box that do not touch each other. Can they be at right angles?",
      "answer": "$\\vec{b_1}\\cdot\\vec{b_2} = 0$ only says the directions are at right angles. In space, perpendicular lines need not meet: they can be skew. For example, the $x$-axis and the line through $(0, 0, 1)$ parallel to the $y$-axis are perpendicular, but one is $1$ unit above the other and they never meet. To decide whether lines meet, test $(\\vec{b_1}\\times\\vec{b_2})\\cdot(\\vec{a_2} - \\vec{a_1}) = 0$ or equate general points."
    },
    {
      "type": "compare",
      "q": "Compare the shortest distance formula for skew lines with the one for parallel lines. Why can the skew-line formula not be used for parallel lines?",
      "hint": "For parallel lines, what is $\\vec{b_1}\\times\\vec{b_2}$? What happens to a fraction with that in the denominator?",
      "answer": "For skew lines, $d = \\dfrac{|(\\vec{b_1}\\times\\vec{b_2})\\cdot(\\vec{a_2} - \\vec{a_1})|}{|\\vec{b_1}\\times\\vec{b_2}|}$, the projection of the join on the common perpendicular. For parallel lines, $\\vec{b_1}\\times\\vec{b_2} = \\vec{0}$, so this fraction becomes $\\dfrac{0}{0}$ and tells you nothing. Parallel lines have no single common perpendicular direction. Instead use $d = \\dfrac{|\\vec{b}\\times(\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}$, the height of the parallelogram made by the join and $\\vec{b}$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"15\" y1=\"50\" x2=\"275\" y2=\"30\" class=\"k1\"/><line x1=\"15\" y1=\"135\" x2=\"275\" y2=\"115\" class=\"k1\"/><line x1=\"180\" y1=\"41.9\" x2=\"240\" y2=\"37.3\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"180\" y1=\"126.9\" x2=\"240\" y2=\"122.3\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"46.5\" x2=\"120\" y2=\"125.8\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"60\" cy=\"46.5\" r=\"3.5\" class=\"dot\"/><text x=\"60\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">A₁</text><circle cx=\"120\" cy=\"125.8\" r=\"3.5\" class=\"dot\"/><text x=\"120\" y=\"145.8\" text-anchor=\"middle\" class=\"tn\">A₂</text><text x=\"240\" y=\"24\" text-anchor=\"start\" class=\"tn\">b</text><text x=\"240\" y=\"110\" text-anchor=\"start\" class=\"tn\">b</text><text x=\"100\" y=\"82\" text-anchor=\"start\" class=\"to\">a₂ − a₁</text><text x=\"205\" y=\"152\" text-anchor=\"middle\" class=\"ts\">b₁ × b₂ = 0 here</text></svg>",
      "cap": "Two parallel lines, a point on each, and the join"
    },
    {
      "type": "why",
      "q": "Why is the shortest distance between two skew lines measured along $\\vec{b_1}\\times\\vec{b_2}$?",
      "hint": "The shortest segment joining the lines must be perpendicular to both of them. Which vector is perpendicular to both $\\vec{b_1}$ and $\\vec{b_2}$?",
      "answer": "If a segment joining the lines were not perpendicular to one of them, you could slide its end along that line and make it shorter. So the shortest segment is perpendicular to both lines. The only direction perpendicular to both $\\vec{b_1}$ and $\\vec{b_2}$ is that of $\\vec{b_1}\\times\\vec{b_2}$. Any join $\\vec{a_2} - \\vec{a_1}$ of a point of one line to a point of the other has the same projection on this direction, and that projection is the shortest distance.",
      "fig": "<svg viewBox=\"0 0 300 190\"><path d=\"M25 155 L205 155 L265 112 L85 112 Z\" class=\"fs\"/><line x1=\"45\" y1=\"138\" x2=\"255\" y2=\"121.2\" class=\"k1\"/><line x1=\"60\" y1=\"40\" x2=\"255\" y2=\"86.2\" class=\"k1\"/><line x1=\"215\" y1=\"124.4\" x2=\"250\" y2=\"121.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"138.6\" text-anchor=\"middle\" class=\"tn\">b₁</text><line x1=\"130\" y1=\"56.6\" x2=\"168\" y2=\"65.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"51.3\" text-anchor=\"middle\" class=\"tn\">b₂</text><line x1=\"200\" y1=\"125.6\" x2=\"200\" y2=\"73.2\" class=\"g d\"/><path d=\"M200 118.6 L207 118 L207 125\" class=\"g\"/><line x1=\"70\" y1=\"136\" x2=\"100\" y2=\"49.5\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"136\" r=\"3.5\" class=\"dot\"/><text x=\"66\" y=\"152\" text-anchor=\"middle\" class=\"tn\">A₁</text><circle cx=\"100\" cy=\"49.5\" r=\"3.5\" class=\"dot\"/><text x=\"92\" y=\"41.5\" text-anchor=\"end\" class=\"tn\">A₂</text><text x=\"206\" y=\"104\" text-anchor=\"start\" class=\"tg\">shortest</text><text x=\"150\" y=\"180\" text-anchor=\"middle\" class=\"ts\">join A₁A₂: any point to any point</text></svg>",
      "cap": "The shortest segment is perpendicular to both lines"
    },
    {
      "type": "real",
      "q": "Two straight flight paths cross on a flat map. Why does that not mean the planes could collide, and which idea from this chapter describes the real situation?",
      "hint": "A map shows only east and north. What about height? Could the two paths be like two lines that are neither parallel nor meeting?",
      "answer": "A map drops the height, so two paths at different heights can look as if they cross. In space they may be skew lines: not parallel and never meeting. What matters is how close the two paths come, the shortest distance between the lines, along with when each plane is at that spot. Air traffic control keeps planes on crossing routes at different heights for exactly this reason.",
      "fig": "<svg viewBox=\"0 0 300 185\"><path d=\"M25 155 L205 155 L265 112 L85 112 Z\" class=\"fs\"/><line x1=\"45\" y1=\"138\" x2=\"255\" y2=\"121.2\" class=\"m d\"/><line x1=\"110\" y1=\"150\" x2=\"222\" y2=\"116\" class=\"m d\"/><line x1=\"45\" y1=\"63\" x2=\"255\" y2=\"46\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"120\" x2=\"222\" y2=\"86\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"170\" y1=\"53.3\" x2=\"170\" y2=\"128\" class=\"m d\"/><line x1=\"200\" y1=\"95.7\" x2=\"200\" y2=\"125.7\" class=\"m d\"/><text x=\"48\" y=\"49\" text-anchor=\"start\" class=\"tn\">path 1, high</text><text x=\"106\" y=\"110\" text-anchor=\"end\" class=\"to\">path 2, low</text><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"ts\">shadows on the map cross</text></svg>",
      "cap": "On the map the paths cross; in the air one is above the other"
    },
    {
      "type": "predict",
      "q": "Two lines have direction ratios $1, 2, 3$ and $2, 4, 6$, and pass through different points. Predict the angle between them, and say whether they can be skew.",
      "hint": "Is one set of direction ratios a multiple of the other? What does that say about the two directions?",
      "answer": "$2, 4, 6$ is $2 \\times (1, 2, 3)$, so the directions are the same and the angle between the lines is $0^\\circ$: they are parallel. Parallel lines always lie in one plane, so they cannot be skew. They are either two distinct parallel lines or the same line; you find out which by checking whether a point of one lies on the other."
    }
  ],
  "worked": [
    {
      "title": "Shortest distance between skew lines",
      "level": "Board 5 marks",
      "q": "Find the shortest distance between the lines $\\vec{r} = (\\hat{i} + 2\\hat{j} + \\hat{k}) + \\lambda(\\hat{i} - \\hat{j} + \\hat{k})$ and $\\vec{r} = (2\\hat{i} - \\hat{j} - \\hat{k}) + \\mu(2\\hat{i} + \\hat{j} + 2\\hat{k})$.",
      "hard": "Long arithmetic with many signs, and students often use the formula without first checking that the lines are not parallel.",
      "steps": [
        {
          "move": "Read",
          "think": "Each line gives one point and one direction. Let me list all four vectors before anything else.",
          "write": "$\\vec{a_1} = \\hat{i} + 2\\hat{j} + \\hat{k}$, $\\vec{b_1} = \\hat{i} - \\hat{j} + \\hat{k}$; $\\vec{a_2} = 2\\hat{i} - \\hat{j} - \\hat{k}$, $\\vec{b_2} = 2\\hat{i} + \\hat{j} + 2\\hat{k}$"
        },
        {
          "move": "Reason",
          "think": "Are they parallel? $\\dfrac{1}{2} \\ne \\dfrac{-1}{1}$, so no. Then the skew-line formula is allowed.",
          "write": "$\\vec{b_1} \\not\\parallel \\vec{b_2}$"
        },
        {
          "move": "Do",
          "think": "The common perpendicular direction. Middle term carries a minus.",
          "write": "$\\vec{b_1}\\times\\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -1 & 1 \\\\ 2 & 1 & 2 \\end{vmatrix} = (-2 - 1)\\hat{i} - (2 - 2)\\hat{j} + (1 + 2)\\hat{k} = -3\\hat{i} + 3\\hat{k}$",
          "fig": "<svg viewBox=\"0 0 300 190\"><path d=\"M25 155 L205 155 L265 112 L85 112 Z\" class=\"fs\"/><line x1=\"45\" y1=\"138\" x2=\"255\" y2=\"121.2\" class=\"k1\"/><line x1=\"60\" y1=\"40\" x2=\"255\" y2=\"86.2\" class=\"k1\"/><line x1=\"215\" y1=\"124.4\" x2=\"250\" y2=\"121.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"138.6\" text-anchor=\"middle\" class=\"tn\">b₁</text><line x1=\"130\" y1=\"56.6\" x2=\"168\" y2=\"65.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"51.3\" text-anchor=\"middle\" class=\"tn\">b₂</text><line x1=\"200\" y1=\"125.6\" x2=\"200\" y2=\"73.2\" class=\"g d\"/><path d=\"M200 118.6 L207 118 L207 125\" class=\"g\"/><text x=\"206\" y=\"96\" text-anchor=\"start\" class=\"tg\">b₁ × b₂</text><text x=\"206\" y=\"112\" text-anchor=\"start\" class=\"tg\">= −3i + 3k</text></svg>",
          "cap": "b₁ × b₂ is perpendicular to both directions"
        },
        {
          "move": "Do",
          "think": "Now the join of the two given points, head minus tail, and its dot product with the perpendicular.",
          "write": "$\\vec{a_2} - \\vec{a_1} = \\hat{i} - 3\\hat{j} - 2\\hat{k}$; $(\\vec{b_1}\\times\\vec{b_2})\\cdot(\\vec{a_2} - \\vec{a_1}) = -3 + 0 - 6 = -9$"
        },
        {
          "move": "Do",
          "think": "Divide the size of that by the length of the perpendicular.",
          "write": "$d = \\dfrac{|-9|}{\\sqrt{9 + 0 + 9}} = \\dfrac{9}{3\\sqrt{2}} = \\dfrac{3}{\\sqrt{2}} = \\dfrac{3\\sqrt{2}}{2}$",
          "fig": "<svg viewBox=\"0 0 280 160\"><line x1=\"30\" y1=\"140\" x2=\"170\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"140\" class=\"g w3\"/><line x1=\"30\" y1=\"140\" x2=\"170\" y2=\"140\" class=\"m d\"/><path d=\"M162 140 L162 132 L170 132\" class=\"k1\"/><text x=\"92\" y=\"76\" text-anchor=\"end\" class=\"to\">a₂ − a₁</text><text x=\"178\" y=\"80\" text-anchor=\"start\" class=\"tg\">d = 9 ÷ 3√2</text><text x=\"178\" y=\"98\" text-anchor=\"start\" class=\"tg\">= 3√2/2</text><text x=\"120\" y=\"156\" text-anchor=\"middle\" class=\"ts\">along b₁ and b₂: no distance</text></svg>",
          "cap": "The distance is the shadow of the join on b₁ × b₂"
        },
        {
          "move": "Check",
          "think": "Is $-3\\hat{i} + 3\\hat{k}$ really perpendicular to both directions? $(-3)(1) + 0 + (3)(1) = 0$ and $(-3)(2) + 0 + (3)(2) = 0$. Good. The distance is positive and not zero, so the lines really are skew.",
          "write": "$d \\approx 2.12$ units ✓"
        }
      ],
      "answer": "The shortest distance is $\\dfrac{3\\sqrt{2}}{2}$ units (about $2.12$).",
      "carry": "Before any formula, decide the case: parallel or not. Then check your cross product by dotting it with both directions; a slip there spoils everything after it.",
      "fig": "<svg viewBox=\"0 0 300 190\"><path d=\"M25 155 L205 155 L265 112 L85 112 Z\" class=\"fs\"/><line x1=\"45\" y1=\"138\" x2=\"255\" y2=\"121.2\" class=\"k1\"/><line x1=\"60\" y1=\"40\" x2=\"255\" y2=\"86.2\" class=\"k1\"/><line x1=\"215\" y1=\"124.4\" x2=\"250\" y2=\"121.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"138.6\" text-anchor=\"middle\" class=\"tn\">b₁</text><line x1=\"130\" y1=\"56.6\" x2=\"168\" y2=\"65.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"51.3\" text-anchor=\"middle\" class=\"tn\">b₂</text><line x1=\"70\" y1=\"136\" x2=\"100\" y2=\"49.5\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"136\" r=\"3.5\" class=\"dot\"/><text x=\"66\" y=\"152\" text-anchor=\"middle\" class=\"tn\">A₁</text><circle cx=\"100\" cy=\"49.5\" r=\"3.5\" class=\"dot\"/><text x=\"92\" y=\"41.5\" text-anchor=\"end\" class=\"tn\">A₂</text><text x=\"92\" y=\"96\" text-anchor=\"start\" class=\"to\">a₂ − a₁</text></svg>",
      "cap": "Two lines, each a point plus a direction"
    },
    {
      "title": "Do these lines meet?",
      "level": "Board 3 marks · JEE Main",
      "q": "Show that the lines $\\dfrac{x - 1}{2} = \\dfrac{y - 2}{3} = \\dfrac{z - 3}{4}$ and $\\dfrac{x - 4}{5} = \\dfrac{y - 1}{2} = z$ intersect, and find their point of intersection.",
      "hard": "Three equations in two unknowns. Students solve two of them and stop, but it is the third equation that proves the lines really meet.",
      "steps": [
        {
          "move": "Read",
          "think": "The second line has just $z$, which means $\\dfrac{z - 0}{1}$. So its point is $(4, 1, 0)$ and its direction is $5, 2, 1$.",
          "write": "Line 1: through $(1, 2, 3)$, direction $2, 3, 4$. Line 2: through $(4, 1, 0)$, direction $5, 2, 1$."
        },
        {
          "move": "Plan",
          "think": "If they meet, some point lies on both. Write a general point of each with its own letter, $\\lambda$ and $\\mu$, and set them equal.",
          "write": "$(1 + 2\\lambda,\\ 2 + 3\\lambda,\\ 3 + 4\\lambda) = (4 + 5\\mu,\\ 1 + 2\\mu,\\ \\mu)$"
        },
        {
          "move": "Do",
          "think": "The $z$ equation is the simplest: $\\mu = 3 + 4\\lambda$. Put it into the $x$ equation.",
          "write": "$1 + 2\\lambda = 4 + 5(3 + 4\\lambda) \\Rightarrow -18 = 18\\lambda \\Rightarrow \\lambda = -1,\\ \\mu = -1$"
        },
        {
          "move": "Reason",
          "think": "I used only two equations. Two unknowns can always be found from two equations, even for lines that do not meet. The $y$ equation decides it.",
          "write": "$y$: $2 + 3(-1) = -1$ and $1 + 2(-1) = -1$. Equal, so the lines meet.",
          "fig": "<svg viewBox=\"0 0 280 140\"><rect x=\"20\" y=\"10\" width=\"240\" height=\"30\" class=\"fn\"/><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tn\">1 + 2λ = 4 + 5μ</text><text x=\"232\" y=\"30\" text-anchor=\"middle\" class=\"ts\">used</text><rect x=\"20\" y=\"50\" width=\"240\" height=\"30\" class=\"fn\"/><text x=\"40\" y=\"70\" text-anchor=\"middle\" class=\"tn\">z</text><text x=\"150\" y=\"70\" text-anchor=\"middle\" class=\"tn\">3 + 4λ = μ</text><text x=\"232\" y=\"70\" text-anchor=\"middle\" class=\"ts\">used</text><rect x=\"20\" y=\"90\" width=\"240\" height=\"30\" class=\"fg\"/><text x=\"40\" y=\"110\" text-anchor=\"middle\" class=\"tg\">y</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"tg\">−1 = −1</text><text x=\"226\" y=\"110\" text-anchor=\"middle\" class=\"tg\">check ✓</text><text x=\"140\" y=\"136\" text-anchor=\"middle\" class=\"ts\">λ = −1, μ = −1</text></svg>",
          "cap": "Two equations find λ and μ; the third is the proof"
        },
        {
          "move": "Do",
          "think": "Put $\\lambda = -1$ into line 1.",
          "write": "Point: $(1 - 2,\\ 2 - 3,\\ 3 - 4) = (-1, -1, -1)$"
        },
        {
          "move": "Check",
          "think": "Second check with the vector test: $\\vec{b_1}\\times\\vec{b_2} = -5\\hat{i} + 18\\hat{j} - 11\\hat{k}$ and $\\vec{a_2} - \\vec{a_1} = 3\\hat{i} - \\hat{j} - 3\\hat{k}$. Their dot product is $-15 - 18 + 33 = 0$, so they are coplanar and not parallel, hence they meet. Also $\\mu = -1$ in line 2 gives $(-1, -1, -1)$.",
          "write": "$(-1, -1, -1)$ lies on both lines ✓"
        }
      ],
      "answer": "The lines intersect at the point $(-1, -1, -1)$, where $\\lambda = -1$ and $\\mu = -1$.",
      "carry": "Two lines in space give three equations in two unknowns. Solve two, then make the third the proof: if it fails, the lines are skew.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"20\" y1=\"130\" x2=\"260\" y2=\"30\" class=\"k\"/><line x1=\"30\" y1=\"40\" x2=\"225\" y2=\"128.6\" class=\"a\"/><circle cx=\"128.5\" cy=\"84.8\" r=\"9\" class=\"m d\"/><text x=\"142\" y=\"78\" text-anchor=\"start\" class=\"tn\">?</text><text x=\"20\" y=\"22\" text-anchor=\"start\" class=\"tn\">line 1: (1, 2, 3), dir 2, 3, 4</text><text x=\"20\" y=\"146\" text-anchor=\"start\" class=\"to\">line 2: (4, 1, 0), dir 5, 2, 1</text></svg>",
      "cap": "Do the two lines really meet, or only seem to?"
    },
    {
      "title": "Foot of the perpendicular and the image",
      "level": "Board 5 marks",
      "q": "Find the foot of the perpendicular from $P(1, 2, 3)$ to the line $\\vec{r} = (6\\hat{i} + 7\\hat{j} + 7\\hat{k}) + \\lambda(3\\hat{i} + 2\\hat{j} - 2\\hat{k})$. Also find the perpendicular distance of $P$ from the line, and the image of $P$ in the line.",
      "hard": "Three answers hang on one value of $\\lambda$. One sign error in $\\overrightarrow{PQ}$ ruins all three, and the image needs the foot first.",
      "steps": [
        {
          "move": "Picture",
          "think": "Drop a perpendicular from $P$ to the line; it lands at the foot $Q$. The image $P^{\\prime}$ is as far beyond $Q$ as $P$ is before it, so $Q$ is the mid-point of $PP^{\\prime}$.",
          "write": "$Q$ on the line, $PQ \\perp$ line, $P^{\\prime} = 2Q - P$",
          "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"15\" y1=\"130\" x2=\"280\" y2=\"20\" class=\"k1\"/><line x1=\"128.9\" y1=\"23.2\" x2=\"171.1\" y2=\"124.8\" class=\"m d\"/><path d=\"M146.9 66.6 L154.3 63.5 L157.4 70.9\" class=\"a\"/><circle cx=\"128.9\" cy=\"23.2\" r=\"3.5\" class=\"dot\"/><text x=\"122.9\" y=\"17.2\" text-anchor=\"end\" class=\"tn\">P</text><circle cx=\"150\" cy=\"74\" r=\"3.5\" class=\"dot\"/><text x=\"160\" y=\"78\" text-anchor=\"start\" class=\"to\">Q</text><circle cx=\"171.1\" cy=\"124.8\" r=\"3.5\" class=\"dot\"/><text x=\"179.1\" y=\"134.8\" text-anchor=\"start\" class=\"tn\">P′</text><text x=\"200\" y=\"160\" text-anchor=\"middle\" class=\"ts\">PQ ⊥ line, QP′ = PQ</text></svg>",
          "cap": "The foot Q is the mid-point of P and its image"
        },
        {
          "move": "Plan",
          "think": "$Q$ is some point of the line, so write it with $\\lambda$. Then $\\overrightarrow{PQ}$ is head minus tail.",
          "write": "$Q = (6 + 3\\lambda,\\ 7 + 2\\lambda,\\ 7 - 2\\lambda)$, $\\overrightarrow{PQ} = (5 + 3\\lambda)\\hat{i} + (5 + 2\\lambda)\\hat{j} + (4 - 2\\lambda)\\hat{k}$"
        },
        {
          "move": "Do",
          "think": "Perpendicular to the line means a zero dot product with the direction $3, 2, -2$.",
          "write": "$3(5 + 3\\lambda) + 2(5 + 2\\lambda) - 2(4 - 2\\lambda) = 17 + 17\\lambda = 0 \\Rightarrow \\lambda = -1$"
        },
        {
          "move": "Do",
          "think": "Now the three answers from this one value.",
          "write": "$Q = (3, 5, 9)$; $\\overrightarrow{PQ} = 2\\hat{i} + 3\\hat{j} + 6\\hat{k}$, $PQ = \\sqrt{4 + 9 + 36} = 7$; $P^{\\prime} = (2 \\cdot 3 - 1,\\ 2 \\cdot 5 - 2,\\ 2 \\cdot 9 - 3) = (5, 8, 15)$",
          "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"15\" y1=\"130\" x2=\"280\" y2=\"20\" class=\"k1\"/><line x1=\"128.9\" y1=\"23.2\" x2=\"171.1\" y2=\"124.8\" class=\"m d\"/><line x1=\"128.9\" y1=\"23.2\" x2=\"150\" y2=\"74\" class=\"g w3\"/><circle cx=\"128.9\" cy=\"23.2\" r=\"3.5\" class=\"dot\"/><text x=\"122.9\" y=\"17.2\" text-anchor=\"end\" class=\"tn\">P(1, 2, 3)</text><circle cx=\"150\" cy=\"74\" r=\"3.5\" class=\"dot\"/><text x=\"164\" y=\"92\" text-anchor=\"start\" class=\"to\">Q(3, 5, 9)</text><circle cx=\"171.1\" cy=\"124.8\" r=\"3.5\" class=\"dot\"/><text x=\"179.1\" y=\"136.8\" text-anchor=\"start\" class=\"tn\">P′(5, 8, 15)</text><text x=\"124.9\" y=\"58.6\" text-anchor=\"end\" class=\"tg\">PQ = 7</text></svg>",
          "cap": "One value, λ = −1, gives all three answers"
        },
        {
          "move": "Check",
          "think": "Is $PQ$ really perpendicular? $(2)(3) + (3)(2) + (6)(-2) = 0$. Is $Q$ the mid-point of $P$ and $P^{\\prime}$? $\\left(\\dfrac{1 + 5}{2}, \\dfrac{2 + 8}{2}, \\dfrac{3 + 15}{2}\\right) = (3, 5, 9)$. Both hold.",
          "write": "$\\overrightarrow{PQ}\\cdot\\vec{b} = 0$ ✓, mid-point ✓"
        }
      ],
      "answer": "Foot $Q = (3, 5, 9)$, perpendicular distance $= 7$ units, image $P^{\\prime} = (5, 8, 15)$.",
      "carry": "For any \"point on a line with a condition\" question, write the general point, turn the condition into one equation in $\\lambda$, and read every answer from that $\\lambda$.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"15\" y1=\"130\" x2=\"280\" y2=\"20\" class=\"k1\"/><circle cx=\"128.9\" cy=\"23.2\" r=\"3.5\" class=\"dot\"/><text x=\"122.9\" y=\"17.2\" text-anchor=\"end\" class=\"tn\">P(1, 2, 3)</text><text x=\"270\" y=\"44\" text-anchor=\"end\" class=\"ts\">line</text><text x=\"200\" y=\"160\" text-anchor=\"middle\" class=\"ts\">direction 3, 2, −2</text></svg>",
      "cap": "A point P and a line"
    }
  ],
  "stuck": [
    {
      "move": "Draw a rough 3D sketch",
      "how": "Draw three axes and place the lines roughly. You need not be exact, only enough to see how the lines sit.",
      "eg": "For two skew lines, draw one on the floor of a room and the other along the ceiling, in a different direction. The shortest gap is straight up.",
      "fig": "<svg viewBox=\"0 0 280 175\"><path d=\"M20 150 L190 150 L255 110 L85 110 Z\" class=\"fs\"/><path d=\"M20 150 L190 150 L255 110 L85 110 Z\" class=\"k1\"/><path d=\"M20 50 L190 50 L255 10 L85 10 Z\" class=\"k1\"/><line x1=\"40\" y1=\"140\" x2=\"230\" y2=\"125\" class=\"k\"/><line x1=\"70\" y1=\"18\" x2=\"205\" y2=\"45\" class=\"a\"/><line x1=\"140\" y1=\"132\" x2=\"140\" y2=\"32\" class=\"g d\"/><text x=\"147\" y=\"90\" text-anchor=\"start\" class=\"tg\">shortest gap</text><text x=\"250\" y=\"165\" text-anchor=\"end\" class=\"ts\">floor</text><text x=\"276\" y=\"36\" text-anchor=\"end\" class=\"ts\">ceiling</text></svg>",
      "cap": "One line on the floor, one on the ceiling: the gap is straight up"
    },
    {
      "move": "Change the form of the equation",
      "how": "Rewrite an awkward equation so that $x$, $y$ and $z$ each have coefficient $+1$ on top. Then read the point and the direction.",
      "eg": "$3x - 6 = 2y + 2 = 6 - 6z$ becomes $\\dfrac{x - 2}{1/3} = \\dfrac{y + 1}{1/2} = \\dfrac{z - 1}{-1/6}$: point $(2, -1, 1)$, direction ratios $2, 3, -1$ after multiplying by $6$.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"10\" y=\"8\" width=\"280\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"150\" y=\"28.5\" text-anchor=\"middle\" class=\"tn\">3x − 6 = 2y + 2 = 6 − 6z</text><line x1=\"150\" y1=\"42\" x2=\"150\" y2=\"56\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"10\" y=\"58\" width=\"280\" height=\"32\" rx=\"7\" class=\"fo\"/><text x=\"150\" y=\"78.5\" text-anchor=\"middle\" class=\"to\">(x − 2)/⅓ = (y + 1)/½ = (z − 1)/(−⅙)</text><line x1=\"150\" y1=\"92\" x2=\"150\" y2=\"104\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"10\" y=\"106\" width=\"280\" height=\"30\" rx=\"7\" class=\"fg\"/><text x=\"150\" y=\"125.5\" text-anchor=\"middle\" class=\"tg\">point (2, −1, 1), ratios 2, 3, −1</text></svg>",
      "cap": "Make x, y and z each have coefficient +1 first"
    },
    {
      "move": "Build the general point",
      "how": "Write every point of the line with one letter. Any condition then becomes one equation in that letter.",
      "eg": "For the foot of the perpendicular, $Q = (x_1 + a\\lambda, y_1 + b\\lambda, z_1 + c\\lambda)$ and $\\overrightarrow{PQ}\\cdot\\vec{b} = 0$ gives $\\lambda$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"15\" y1=\"70\" x2=\"280\" y2=\"70\" class=\"k1\"/><line x1=\"100\" y1=\"90\" x2=\"150\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"125\" y=\"106\" text-anchor=\"middle\" class=\"to\">b</text><circle cx=\"50\" cy=\"70\" r=\"3.5\" class=\"dot\"/><text x=\"50\" y=\"56\" text-anchor=\"middle\" class=\"tn\">λ = −1</text><circle cx=\"100\" cy=\"70\" r=\"3.5\" class=\"dot\"/><text x=\"100\" y=\"56\" text-anchor=\"middle\" class=\"tn\">λ = 0</text><circle cx=\"150\" cy=\"70\" r=\"3.5\" class=\"dot\"/><text x=\"150\" y=\"56\" text-anchor=\"middle\" class=\"tn\">λ = 1</text><circle cx=\"200\" cy=\"70\" r=\"3.5\" class=\"dot\"/><text x=\"200\" y=\"56\" text-anchor=\"middle\" class=\"tn\">λ = 2</text><circle cx=\"250\" cy=\"70\" r=\"3.5\" class=\"dot\"/><text x=\"250\" y=\"56\" text-anchor=\"middle\" class=\"tn\">λ = 3</text><text x=\"100\" y=\"30\" text-anchor=\"middle\" class=\"ts\">A (the given point)</text></svg>",
      "cap": "One letter λ walks along the whole line"
    },
    {
      "move": "Test with special values",
      "how": "Put simple values into your answer, where you already know what should happen.",
      "eg": "In your line through $A$ and $B$, $\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})$, put $\\lambda = 0$: you must get $A$. Put $\\lambda = 1$: you must get $B$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"15\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\"/><circle cx=\"70\" cy=\"60\" r=\"3.5\" class=\"dot\"/><text x=\"70\" y=\"48\" text-anchor=\"middle\" class=\"tn\">A</text><circle cx=\"220\" cy=\"60\" r=\"3.5\" class=\"dot\"/><text x=\"220\" y=\"48\" text-anchor=\"middle\" class=\"tn\">B</text><circle cx=\"145\" cy=\"60\" r=\"3.5\" class=\"dot\"/><text x=\"70\" y=\"84\" text-anchor=\"middle\" class=\"tg\">λ = 0</text><text x=\"145\" y=\"84\" text-anchor=\"middle\" class=\"ts\">λ = ½</text><text x=\"220\" y=\"84\" text-anchor=\"middle\" class=\"tg\">λ = 1</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"tn\">r = a + λ(b − a)</text></svg>",
      "cap": "λ = 0 must give A and λ = 1 must give B"
    },
    {
      "move": "Use symmetry",
      "how": "If the question treats the axes alike, the answer must too.",
      "eg": "A line equally inclined to the three axes has $l = m = n$, so $3l^2 = 1$ and $l = m = n = \\pm\\dfrac{1}{\\sqrt{3}}$: the direction of a cube's diagonal.",
      "fig": "<svg viewBox=\"0 0 260 185\"><line x1=\"90\" y1=\"130\" x2=\"48.2\" y2=\"161.4\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"90\" y1=\"130\" x2=\"240\" y2=\"130\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"90\" y1=\"130\" x2=\"90\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"44.2\" y=\"173.4\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"242\" y=\"144\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"97\" y=\"24\" text-anchor=\"start\" class=\"ts\">z</text><line x1=\"59.2\" y1=\"153.1\" x2=\"129.2\" y2=\"153.1\" class=\"m d\"/><line x1=\"160\" y1=\"130\" x2=\"129.2\" y2=\"153.1\" class=\"m d\"/><line x1=\"59.2\" y1=\"153.1\" x2=\"59.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"90\" y1=\"60\" x2=\"59.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"160\" y1=\"130\" x2=\"160\" y2=\"60\" class=\"m d\"/><line x1=\"90\" y1=\"60\" x2=\"160\" y2=\"60\" class=\"m d\"/><line x1=\"129.2\" y1=\"153.1\" x2=\"129.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"59.2\" y1=\"83.1\" x2=\"129.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"160\" y1=\"60\" x2=\"129.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"90\" y1=\"130\" x2=\"129.2\" y2=\"83.1\" class=\"a w3\"/><text x=\"98\" y=\"46\" text-anchor=\"start\" class=\"to\">l = m = n</text><text x=\"178\" y=\"98\" text-anchor=\"start\" class=\"tg\">3l² = 1</text><text x=\"178\" y=\"116\" text-anchor=\"start\" class=\"tg\">l = ±1/√3</text></svg>",
      "cap": "Equal angles with the three axes: the diagonal of a cube"
    },
    {
      "move": "Work backwards from the condition",
      "how": "Write down the condition the answer must meet, then compute only what that condition needs.",
      "eg": "To make lines with direction ratios $2, k, 3$ and $k, 2, -4$ perpendicular, write $2k + 2k - 12 = 0$, so $k = 3$.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"10\" width=\"105\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"57.5\" y=\"30.5\" text-anchor=\"middle\" class=\"tn\">want b₁ ⊥ b₂</text><line x1=\"112\" y1=\"26\" x2=\"127\" y2=\"26\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"130\" y=\"10\" width=\"165\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"212.5\" y=\"30.5\" text-anchor=\"middle\" class=\"tn\">a₁a₂ + b₁b₂ + c₁c₂ = 0</text><line x1=\"212\" y1=\"44\" x2=\"212\" y2=\"66\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"130\" y=\"70\" width=\"165\" height=\"32\" rx=\"7\" class=\"fo\"/><text x=\"212.5\" y=\"90.5\" text-anchor=\"middle\" class=\"to\">2k + 2k − 12 = 0</text><line x1=\"127\" y1=\"86\" x2=\"112\" y2=\"86\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"5\" y=\"70\" width=\"105\" height=\"32\" rx=\"7\" class=\"fg\"/><text x=\"57.5\" y=\"90.5\" text-anchor=\"middle\" class=\"tg\">k = 3</text></svg>",
      "cap": "Write the condition first, then solve for k"
    }
  ],
  "checks": [
    "Direction cosines always satisfy $l^2 + m^2 + n^2 = 1$.",
    "Before reading direction ratios, make sure $x$, $y$ and $z$ each have coefficient $+1$ on top.",
    "A point found by equating general points must satisfy all three equations, not just the two you solved.",
    "A shortest distance is never negative, so take the modulus of the numerator. The angle between two lines is acute, so take the modulus of the dot product."
  ],
  "life": {
    "examples": [
      {
        "title": "Skew lines and the shortest distance",
        "q": "Find the shortest distance between the lines $\\vec{r} = \\lambda\\hat{i}$ and $\\vec{r} = 6\\hat{k} + \\mu\\hat{j}$.",
        "life": "A flyover crosses a road below it. On a map the two roads cross, but they never meet, and a truck on the lower road needs only enough clearance straight up.",
        "solve": "The real thing says: the shortest gap is the vertical clearance, $6$ units. Prove it: $\\vec{b_1}\\times\\vec{b_2} = \\hat{i}\\times\\hat{j} = \\hat{k}$ and $\\vec{a_2} - \\vec{a_1} = 6\\hat{k}$, so $d = \\dfrac{|\\hat{k}\\cdot 6\\hat{k}|}{|\\hat{k}|} = 6$.",
        "cap": "The road and the flyover are skew lines; the gap between them is straight up",
        "fig": "<svg viewBox=\"0 0 300 185\"><path d=\"M20 160 L200 160 L270 115 L90 115 Z\" class=\"fs\"/><line x1=\"30\" y1=\"145\" x2=\"250\" y2=\"135\" class=\"k w3\"/><text x=\"36\" y=\"158\" text-anchor=\"start\" class=\"tn\">road: r = λi</text><line x1=\"175\" y1=\"40\" x2=\"85\" y2=\"95\" class=\"a w4\"/><line x1=\"130\" y1=\"67.5\" x2=\"130\" y2=\"140\" class=\"g d\"/><path d=\"M130 133 L137 132.7 L137 139.7\" class=\"g\"/><text x=\"137\" y=\"108\" text-anchor=\"start\" class=\"tg\">6 units</text><text x=\"20\" y=\"40\" text-anchor=\"start\" class=\"to\">flyover: r = 6k + μj</text><line x1=\"100\" y1=\"86\" x2=\"100\" y2=\"142\" class=\"k1\"/><line x1=\"160\" y1=\"49\" x2=\"160\" y2=\"139\" class=\"k1\"/></svg>"
      },
      {
        "title": "Perpendicular distance from a point to a line",
        "q": "Find the foot of the perpendicular from $P(4, 0, 0)$ to the line $\\vec{r} = \\lambda(\\hat{i} + \\hat{j})$, and the distance of $P$ from the line.",
        "life": "To reach a long straight road from your house by the shortest path, you walk so that you meet the road at right angles.",
        "solve": "The real thing says: the shortest path meets the line at $90^\\circ$. Prove it: $Q = (\\lambda, \\lambda, 0)$, $\\overrightarrow{PQ} = (\\lambda - 4)\\hat{i} + \\lambda\\hat{j}$, and $\\overrightarrow{PQ}\\cdot(\\hat{i} + \\hat{j}) = 2\\lambda - 4 = 0$ gives $\\lambda = 2$. So $Q = (2, 2, 0)$ and $PQ = \\sqrt{4 + 4} = 2\\sqrt{2}$.",
        "cap": "Seen from above: the shortest walk to the road meets it at a right angle",
        "fig": "<svg viewBox=\"0 0 280 190\"><line x1=\"40\" y1=\"170\" x2=\"270\" y2=\"170\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"170\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"268\" y=\"184\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"34\" y=\"23\" text-anchor=\"end\" class=\"ts\">y</text><text x=\"35\" y=\"182\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"40\" y1=\"170\" x2=\"175\" y2=\"35\" class=\"k w3\"/><text x=\"180\" y=\"32\" text-anchor=\"start\" class=\"tn\">road: y = x</text><circle cx=\"200\" cy=\"170\" r=\"3.5\" class=\"dot\"/><text x=\"200\" y=\"186\" text-anchor=\"middle\" class=\"tn\">P(4, 0)</text><circle cx=\"120\" cy=\"90\" r=\"3.5\" class=\"dot\"/><text x=\"110\" y=\"90\" text-anchor=\"end\" class=\"to\">Q(2, 2)</text><line x1=\"200\" y1=\"170\" x2=\"120\" y2=\"90\" class=\"g w3\"/><path d=\"M113.6 96.4 L120 102.7 L126.4 96.4\" class=\"k1\"/><line x1=\"200\" y1=\"170\" x2=\"150\" y2=\"60\" class=\"m d\"/><text x=\"150\" y=\"140\" text-anchor=\"end\" class=\"tg\">2√2</text><text x=\"186\" y=\"96\" text-anchor=\"start\" class=\"ts\">longer</text></svg>"
      },
      {
        "title": "Line through two points",
        "q": "A line passes through $A(1, 0, 2)$ and $B(3, 4, 6)$. Find its vector equation and check whether $C(4, 6, 8)$ lies on it.",
        "life": "A laser pointer's beam, seen in smoke or dust, is a straight line: once you know where it starts and one point it passes through, you know every point it will reach.",
        "solve": "The real thing says: one number, how far along the beam, fixes each point. Prove it: $\\vec{r} = (\\hat{i} + 2\\hat{k}) + \\lambda(2\\hat{i} + 4\\hat{j} + 4\\hat{k})$. For $C$: $1 + 2\\lambda = 4$, $4\\lambda = 6$ and $2 + 4\\lambda = 8$ all give $\\lambda = \\dfrac{3}{2}$, so $C$ lies on the line, beyond $B$.",
        "cap": "Start, one point, and the whole beam is fixed",
        "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"15\" y=\"95\" width=\"45\" height=\"22\" rx=\"5\" class=\"fn\"/><rect x=\"15\" y=\"95\" width=\"45\" height=\"22\" rx=\"5\" class=\"k1\"/><line x1=\"60\" y1=\"106\" x2=\"280\" y2=\"30\" class=\"a w3\"/><circle cx=\"60\" cy=\"106\" r=\"3.5\" class=\"dot\"/><text x=\"64\" y=\"128\" text-anchor=\"start\" class=\"tn\">A, λ = 0</text><circle cx=\"150\" cy=\"75\" r=\"3.5\" class=\"dot\"/><text x=\"154\" y=\"97\" text-anchor=\"start\" class=\"tn\">B, λ = 1</text><circle cx=\"195\" cy=\"59.5\" r=\"3.5\" class=\"dot\"/><text x=\"201\" y=\"81.5\" text-anchor=\"start\" class=\"tg\">C, λ = 3/2</text><text x=\"20\" y=\"30\" text-anchor=\"start\" class=\"tn\">r = a + λ(b − a)</text><text x=\"37\" y=\"132\" text-anchor=\"middle\" class=\"ts\">laser</text></svg>"
      }
    ]
  }
};
