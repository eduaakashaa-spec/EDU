/* Maths Studio (Class 11), Chapter 9 Straight Lines: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch9",
  "model": {
    "name": "Sketch, slope, point, form, check",
    "idea": "Almost every question in this chapter is about one line, and a line is fixed by one slope and one point. Sketch what is given, get the slope, fix a point, write the equation in the form the question wants, then check it with the given points and your sketch.",
    "steps": [
      {
        "k": "Sketch it",
        "ask": "Where are the given points, and roughly which way should the line go?",
        "tip": "A rough sketch on squared axes tells you the sign of the slope and the quadrant of an intercept before any algebra."
      },
      {
        "k": "Get the slope",
        "ask": "Do I have two points, an angle, or a line it must be parallel or perpendicular to?",
        "tip": "Two points: $\\dfrac{y_2 - y_1}{x_2 - x_1}$. Angle: $\\tan\\theta$. Parallel: same slope. Perpendicular: $m_1 m_2 = -1$. Same $x$ for both points: the line is vertical, $x = a$."
      },
      {
        "k": "Fix a point",
        "ask": "Which point is the line known to pass through?",
        "tip": "A given point, an intercept such as $(0, c)$ or $(a, 0)$, or a mid-point. Then use $y - y_0 = m(x - x_0)$."
      },
      {
        "k": "Choose the form",
        "ask": "Which form does the question ask for, or which form makes the condition easy?",
        "tip": "Intercepts or a triangle with the axes: $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$. Distances: $Ax + By + C = 0$. Final answers: whole numbers in $Ax + By + C = 0$."
      },
      {
        "k": "Check it",
        "ask": "Do the given points satisfy my equation, and does the slope match my sketch?",
        "tip": "Put each given point into the equation: you must get 0. An uphill line needs a positive slope."
      }
    ],
    "cues": [
      [
        "parallel to a given line",
        "keep $A$ and $B$, change only $C$: $Ax + By + k = 0$, then fix $k$ with the point"
      ],
      [
        "perpendicular to a given line",
        "swap $A$ and $B$ and change one sign: $Bx - Ay + k = 0$ (or use $m_1 m_2 = -1$)"
      ],
      [
        "the angle between two lines is given and a slope is asked",
        "remove the modulus in $\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$ with both signs: expect two answers"
      ],
      [
        "distance of a point from a line",
        "first write the line as $Ax + By + C = 0$, then $\\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$"
      ],
      [
        "distance between two parallel lines",
        "make the $x$ and $y$ coefficients equal first, then $\\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$"
      ],
      [
        "intercepts, or a triangle cut off from the axes",
        "intercept form $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$; area $\\dfrac12|ab|$"
      ],
      [
        "three points collinear",
        "area of the triangle is $0$, or equal slopes through the common point"
      ],
      [
        "image of a point in a line (mirror)",
        "the line is the perpendicular bisector: mid-point on the line, joining line perpendicular to it"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 280 190\"><line x1=\"36\" y1=\"138\" x2=\"256\" y2=\"138\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"172\" x2=\"70\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"254\" y=\"152\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"76\" y=\"17\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"40\" y1=\"148\" x2=\"235\" y2=\"18\" class=\"k w3\"/><line x1=\"100\" y1=\"108\" x2=\"190\" y2=\"108\" class=\"a\"/><line x1=\"190\" y1=\"108\" x2=\"190\" y2=\"48\" class=\"a\"/><circle cx=\"100\" cy=\"108\" r=\"4\" class=\"dot\"/><circle cx=\"190\" cy=\"48\" r=\"4\" class=\"dot\"/><text x=\"104\" y=\"125\" text-anchor=\"start\" class=\"tn\">A(1, 1)</text><text x=\"182\" y=\"40\" text-anchor=\"end\" class=\"tn\">B(4, 3)</text><text x=\"157\" y=\"102\" text-anchor=\"middle\" class=\"to\">run 3</text><text x=\"196\" y=\"82\" text-anchor=\"start\" class=\"to\">rise 2</text><text x=\"247\" y=\"160.5\" text-anchor=\"end\" class=\"tg\">slope 2/3, one point</text></svg>",
    "cap": "Slope from rise over run, plus one point, fixes the line"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why does a horizontal line have slope 0, while a vertical line has no slope at all?",
      "hint": "Use slope = rise ÷ run. For a horizontal line, what is the rise? For a vertical line, what is the run, and what happens when you divide by it?",
      "answer": "Slope is $\\dfrac{y_2 - y_1}{x_2 - x_1}$. On a horizontal line all points have the same $y$, so the rise is $0$ and the slope is $\\dfrac{0}{\\text{run}} = 0$. On a vertical line all points have the same $x$, so the run is $0$ and we would have to divide by $0$, which is not allowed. Also $\\tan 90^\\circ$ does not exist. So the slope of a vertical line is not defined, and its equation is written as $x = a$.",
      "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"26\" y1=\"127\" x2=\"260\" y2=\"127\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"58\" y1=\"159\" x2=\"58\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"141\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"64\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"72\" y1=\"57\" x2=\"226\" y2=\"57\" class=\"k w3\"/><line x1=\"198\" y1=\"146.6\" x2=\"198\" y2=\"20.6\" class=\"k w3\"/><circle cx=\"100\" cy=\"57\" r=\"4\" class=\"dot\"/><circle cx=\"156\" cy=\"57\" r=\"4\" class=\"dot\"/><text x=\"128\" y=\"47\" text-anchor=\"middle\" class=\"to\">rise 0, run 2</text><circle cx=\"198\" cy=\"113\" r=\"4\" class=\"dot\"/><circle cx=\"198\" cy=\"71\" r=\"4\" class=\"dot\"/><text x=\"206\" y=\"96\" text-anchor=\"start\" class=\"to\">run 0</text><text x=\"206\" y=\"110\" text-anchor=\"start\" class=\"ts\">rise 1.5</text><text x=\"145\" y=\"180\" text-anchor=\"middle\" class=\"t\">slope = rise ÷ run</text></svg>",
      "cap": "Rise 0 on a flat line; run 0 on an upright line"
    },
    {
      "type": "flaw",
      "q": "To find the distance between $6x + 8y - 5 = 0$ and $3x + 4y + 10 = 0$, a student writes $d = \\dfrac{|-5 - 10|}{\\sqrt{6^2 + 8^2}} = \\dfrac{15}{10} = 1.5$. Find the flaw.",
      "hint": "The formula $\\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$ assumes something about $A$ and $B$ in the two equations. Is it true here?",
      "answer": "The formula needs the same $A$ and $B$ in both equations. Here the first line has $6$ and $8$, the second $3$ and $4$. Halve the first: $3x + 4y - \\dfrac52 = 0$. Now $d = \\dfrac{\\left|-\\frac52 - 10\\right|}{\\sqrt{9 + 16}} = \\dfrac{12.5}{5} = \\dfrac52$. The student mixed the constants of two differently scaled equations, so the answer $1.5$ is wrong.",
      "fig": "<svg viewBox=\"0 0 290 210\"><line x1=\"31\" y1=\"93\" x2=\"241\" y2=\"93\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"160\" y1=\"197\" x2=\"160\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"239\" y=\"107\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"166\" y=\"17\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"235\" y1=\"133.6\" x2=\"80.8\" y2=\"18\" class=\"k w3\"/><line x1=\"35\" y1=\"61.8\" x2=\"210\" y2=\"193\" class=\"a w3\"/><line x1=\"167.5\" y1=\"83\" x2=\"122.5\" y2=\"143\" class=\"m d\"/><text x=\"163.8\" y=\"124.2\" text-anchor=\"start\" class=\"tn\">d ?</text><text x=\"167.5\" y=\"38\" text-anchor=\"start\" class=\"tn\">6x + 8y − 5 = 0</text><text x=\"37.5\" y=\"185.5\" text-anchor=\"start\" class=\"to\">3x + 4y + 10 = 0</text></svg>",
      "cap": "Two parallel lines, written with different coefficients"
    },
    {
      "type": "predict",
      "q": "Lines through the origin have equations $y = mx$. Predict what happens to the line as $m$ grows from $0$ to $1$, then $10$, then $1000$. Does it ever become the y-axis?",
      "hint": "Think of the inclination $\\theta$ with $\\tan\\theta = m$. What does $\\tan\\theta$ do as $\\theta$ gets close to $90^\\circ$?",
      "answer": "The inclination $\\theta = \\tan^{-1} m$ grows: $0^\\circ$, then $45^\\circ$, then about $84.3^\\circ$, then about $89.94^\\circ$. The line swings anticlockwise and gets closer and closer to the y-axis. But no real $m$ makes $\\tan\\theta = \\tan 90^\\circ$, so it never becomes the y-axis. The y-axis is the vertical line $x = 0$, whose slope is not defined.",
      "fig": "<svg viewBox=\"0 0 290 210\"><line x1=\"26\" y1=\"180\" x2=\"216\" y2=\"180\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"45\" y1=\"199\" x2=\"45\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"214\" y=\"194\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"51\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"45\" y1=\"180\" x2=\"204\" y2=\"180\" class=\"k w3\"/><line x1=\"45\" y1=\"180\" x2=\"204\" y2=\"21\" class=\"k w3\"/><line x1=\"45\" y1=\"180\" x2=\"60.9\" y2=\"21\" class=\"a w3\"/><text x=\"204\" y=\"173\" text-anchor=\"end\" class=\"tn\">m = 0</text><text x=\"171\" y=\"36\" text-anchor=\"end\" class=\"tn\">m = 1</text><text x=\"69\" y=\"34\" text-anchor=\"start\" class=\"to\">m = 10</text><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"to\">m = 1000?</text></svg>",
      "cap": "Lines y = mx for bigger and bigger m"
    },
    {
      "type": "whatif",
      "q": "Start with the line $2x + 3y - 6 = 0$. What happens to the line if (a) $-6$ is changed to $-12$, (b) the whole equation is multiplied by $5$, (c) it is changed to $3x - 2y - 6 = 0$?",
      "hint": "For each new equation, find the slope $-\\dfrac{A}{B}$ and the intercepts. Compare them with the original line.",
      "answer": "(a) The slope stays $-\\dfrac23$, but the intercepts double from $(3, 0)$ and $(0, 2)$ to $(6, 0)$ and $(0, 4)$: a parallel line twice as far from the origin. (b) $10x + 15y - 30 = 0$ has exactly the same points: it is the same line. (c) The slope becomes $\\dfrac32$, and $-\\dfrac23 \\times \\dfrac32 = -1$, so the new line is perpendicular to the old one. Changing $C$ shifts a line, scaling changes nothing, and swapping $A$, $B$ with one sign change turns it through a right angle.",
      "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"26\" y1=\"140\" x2=\"236\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"55\" y1=\"169\" x2=\"55\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"234\" y=\"154\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"61\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"30\" y1=\"73.3\" x2=\"167.5\" y2=\"165\" class=\"k w3\"/><circle cx=\"130\" cy=\"140\" r=\"4\" class=\"dot\"/><circle cx=\"55\" cy=\"90\" r=\"4\" class=\"dot\"/><text x=\"126\" y=\"156\" text-anchor=\"end\" class=\"tn\">(3, 0)</text><text x=\"63\" y=\"84\" text-anchor=\"start\" class=\"tn\">(0, 2)</text><text x=\"155\" y=\"50\" text-anchor=\"middle\" class=\"tn\">2x + 3y − 6 = 0</text><text x=\"162.5\" y=\"72.5\" text-anchor=\"middle\" class=\"ts\">change −6? swap A, B?</text></svg>",
      "cap": "The starting line and its intercepts"
    },
    {
      "type": "compare",
      "q": "Compare the slope-intercept form $y = mx + c$ and the intercept form $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$. Which lines can each one describe, and which lines does each miss?",
      "hint": "Try a vertical line, a horizontal line and a line through the origin in each form. Which form needs to divide by an intercept?",
      "answer": "$y = mx + c$ describes every line that has a slope, so it misses only vertical lines $x = a$. $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ needs two non-zero intercepts, so it misses lines through the origin (both intercepts are $0$) and lines parallel to an axis (one intercept does not exist). The general form $Ax + By + C = 0$ covers every line, which is why we use it for final answers and for distances."
    },
    {
      "type": "why",
      "q": "In $d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$, why is there a $\\sqrt{A^2 + B^2}$ at the bottom, and why does $C$ not appear under the root?",
      "hint": "Multiply the equation of the line by $2$. The line is the same, so the distance must be the same. What happens to the top and to the bottom?",
      "answer": "The same line can be written as $kAx + kBy + kC = 0$ for any $k \\ne 0$. The top becomes $|k| \\cdot |Ax_1 + By_1 + C|$, so without a matching bottom the distance would change with $k$, which is impossible. $\\sqrt{(kA)^2 + (kB)^2} = |k|\\sqrt{A^2 + B^2}$ grows by the same $|k|$, so they cancel. $A$ and $B$ fix the direction of the line, and $C$ only shifts it, so the size of $C$ does not belong in the scaling factor.",
      "fig": "<svg viewBox=\"0 0 280 165\"><line x1=\"20\" y1=\"140\" x2=\"260\" y2=\"40\" class=\"k w3\"/><circle cx=\"110\" cy=\"40\" r=\"5\" class=\"ink\"/><text x=\"102\" y=\"34\" text-anchor=\"end\" class=\"tn\">P(x₁, y₁)</text><line x1=\"110\" y1=\"40\" x2=\"132.2\" y2=\"93.3\" class=\"a\"/><text x=\"114\" y=\"72\" text-anchor=\"end\" class=\"to\">d</text><polyline points=\"129.5,86.8 136,84.1 138.7,90.6\" class=\"k1\"/><text x=\"240\" y=\"32\" text-anchor=\"end\" class=\"tn\">Ax + By + C = 0</text><text x=\"140\" y=\"160\" text-anchor=\"middle\" class=\"ts\">same line: 2Ax + 2By + 2C = 0</text></svg>",
      "cap": "Scaling the equation does not move the line"
    },
    {
      "type": "real",
      "q": "A builder wants a wheelchair ramp to climb $0.5$ m with a slope of $\\dfrac{1}{12}$. How long must the horizontal run be, and what angle does the ramp make with the ground?",
      "hint": "Slope is rise over run. Which of the two do you know, and what is the slope as a tangent?",
      "answer": "Slope $= \\dfrac{\\text{rise}}{\\text{run}}$, so $\\dfrac{1}{12} = \\dfrac{0.5}{\\text{run}}$ and the run is $6$ m. The angle satisfies $\\tan\\theta = \\dfrac{1}{12}$, so $\\theta \\approx 4.76^\\circ$, a gentle slope. Builders and road engineers describe slopes as rise over run (like 1 in 12) because both lengths can be measured directly on the ground.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"30\" y1=\"75\" x2=\"270\" y2=\"75\" class=\"k1\"/><polygon points=\"40,75 262,75 262,56.5\" class=\"fs\"/><line x1=\"40\" y1=\"75\" x2=\"262\" y2=\"56.5\" class=\"k w3\"/><line x1=\"262\" y1=\"75\" x2=\"262\" y2=\"56.5\" class=\"a w3\"/><text x=\"256\" y=\"50\" text-anchor=\"end\" class=\"to\">0.5 m</text><text x=\"151\" y=\"92\" text-anchor=\"middle\" class=\"tn\">run = ?</text><text x=\"34\" y=\"80\" text-anchor=\"end\" class=\"tn\">θ</text><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"tn\">slope 1/12</text><text x=\"150\" y=\"105\" text-anchor=\"middle\" class=\"ts\">(drawn to scale)</text></svg>",
      "cap": "A ramp that rises 0.5 m with slope 1/12"
    },
    {
      "type": "flaw",
      "q": "For the angle between lines of slopes $\\dfrac12$ and $3$, a student writes $\\tan\\theta = \\dfrac{3 - \\frac12}{1 - 3 \\cdot \\frac12} = -5$, and concludes the angle is obtuse. Find the flaw.",
      "hint": "Where does the formula come from? Recall $\\tan(A - B)$. Which sign belongs in the denominator?",
      "answer": "The formula comes from $\\tan(\\theta_2 - \\theta_1) = \\dfrac{\\tan\\theta_2 - \\tan\\theta_1}{1 + \\tan\\theta_2\\tan\\theta_1}$, so the denominator is $1 + m_1 m_2$, not $1 - m_1 m_2$. Correctly, $\\tan\\theta = \\left|\\dfrac{3 - \\frac12}{1 + \\frac32}\\right| = \\dfrac{2.5}{2.5} = 1$, so the acute angle is $45^\\circ$ (and the obtuse one $135^\\circ$). Check: the inclinations are about $71.57^\\circ$ and $26.57^\\circ$, which differ by $45^\\circ$.",
      "fig": "<svg viewBox=\"0 0 270 175\"><line x1=\"46\" y1=\"130\" x2=\"206\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"164\" x2=\"80\" y2=\"4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"204\" y=\"144\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"86\" y=\"9\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"56\" y1=\"127\" x2=\"200\" y2=\"55\" class=\"k w3\"/><line x1=\"99.5\" y1=\"131.5\" x2=\"138.5\" y2=\"14.5\" class=\"a w3\"/><circle cx=\"110\" cy=\"100\" r=\"3\" class=\"ink\"/><text x=\"200\" y=\"103\" text-anchor=\"end\" class=\"tn\">m = 1/2</text><text x=\"146.5\" y=\"22.5\" text-anchor=\"start\" class=\"to\">m = 3</text><polyline points=\"129.7,90.2 129.2,89.4 128.6,88.6 128.1,87.9 127.6,87.2 127.1,86.5 126.5,85.8 126,85.2 125.5,84.6 124.9,84 124.4,83.5 123.9,83 123.4,82.5 122.8,82.1 122.3,81.6 121.8,81.2 121.2,80.9 120.7,80.6 120.2,80.3 119.6,80 119.1,79.8 118.6,79.5 118.1,79.4 117.5,79.2 117,79.1\" class=\"g\"/><text x=\"127\" y=\"76\" text-anchor=\"start\" class=\"tg\">θ</text></svg>",
      "cap": "Two lines through one point, slopes 1/2 and 3: what is θ?"
    }
  ],
  "worked": [
    {
      "title": "Two lines at 45° to a given line",
      "level": "Board 4 marks (NCERT Miscellaneous)",
      "q": "Find the equations of the lines through the point $(3, 2)$ which make an angle of $45^\\circ$ with the line $x - 2y = 3$.",
      "hard": "The question says lines, but nothing tells you how many. The modulus in the angle formula hides a second answer, and many students find only one line.",
      "steps": [
        {
          "move": "Read",
          "think": "I know a point $(3, 2)$ on the new line. What is missing is its slope $m$. The angle condition will give $m$.",
          "write": "Given line: $x - 2y = 3$, so $y = \\dfrac{x}{2} - \\dfrac32$, slope $m_1 = \\dfrac12$."
        },
        {
          "move": "Picture",
          "think": "Draw the given line rising gently. Turning it by $45^\\circ$ one way gives a steep line, the other way gives a falling line. So I expect two lines, one with a big positive slope and one with a negative slope.",
          "fig": "<svg viewBox=\"0 0 280 215\"><line x1=\"36\" y1=\"145\" x2=\"228\" y2=\"145\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"66\" y1=\"201\" x2=\"66\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"226\" y=\"159\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"72\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"40\" y1=\"197\" x2=\"222\" y2=\"106\" class=\"k w3\"/><line x1=\"109.3\" y1=\"197\" x2=\"170\" y2=\"15\" class=\"a w3\"/><line x1=\"40\" y1=\"58.3\" x2=\"222\" y2=\"119\" class=\"a d\"/><circle cx=\"144\" cy=\"93\" r=\"4\" class=\"dot\"/><text x=\"179.2\" y=\"25.4\" text-anchor=\"start\" class=\"to\">steep</text><text x=\"75.2\" y=\"51.4\" text-anchor=\"start\" class=\"to\">falling</text><text x=\"219.4\" y=\"177.5\" text-anchor=\"end\" class=\"tn\">given</text><text x=\"150\" y=\"212\" text-anchor=\"middle\" class=\"ts\">two ways to turn by 45°</text></svg>",
          "cap": "Turning the given line 45° either way gives two lines"
        },
        {
          "move": "Do",
          "think": "Use the angle formula and remove the modulus with both signs.",
          "write": "$\\tan 45^\\circ = 1 = \\left|\\dfrac{m - \\frac12}{1 + \\frac{m}{2}}\\right| \\Rightarrow \\dfrac{2m - 1}{2 + m} = \\pm 1$"
        },
        {
          "move": "Do",
          "think": "Two small equations. The $+1$ case gives the steep line, the $-1$ case the falling line, as my sketch said.",
          "write": "$+1$: $2m - 1 = 2 + m \\Rightarrow m = 3$. $\\;-1$: $2m - 1 = -2 - m \\Rightarrow m = -\\dfrac13$"
        },
        {
          "move": "Do",
          "think": "Point-slope form through $(3, 2)$ for each slope, then tidy to whole numbers.",
          "write": "$y - 2 = 3(x - 3) \\Rightarrow 3x - y - 7 = 0$; $\\;y - 2 = -\\dfrac13(x - 3) \\Rightarrow x + 3y - 9 = 0$"
        },
        {
          "move": "Check",
          "think": "$(3, 2)$ in both: $9 - 2 - 7 = 0$ ✓ and $3 + 6 - 9 = 0$ ✓. Angles: slopes $3$ and $\\dfrac12$ give $\\left|\\dfrac{2.5}{2.5}\\right| = 1$ ✓; slopes $-\\dfrac13$ and $\\dfrac12$ give $\\left|\\dfrac{-5/6}{5/6}\\right| = 1$ ✓. And $3 \\times \\left(-\\dfrac13\\right) = -1$: the two answers are perpendicular to each other, which makes sense, since they are $45^\\circ$ either side of the given line.",
          "write": "Both lines pass through $(3, 2)$ and make $45^\\circ$ with $x - 2y = 3$ ✓"
        }
      ],
      "answer": "$3x - y - 7 = 0$ and $x + 3y - 9 = 0$.",
      "carry": "When an angle is given and a slope is asked, the modulus means two answers. A sketch tells you in advance what kind of slopes to expect.",
      "fig": "<svg viewBox=\"0 0 280 215\"><line x1=\"36\" y1=\"145\" x2=\"228\" y2=\"145\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"66\" y1=\"201\" x2=\"66\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"226\" y=\"159\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"72\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"40\" y1=\"197\" x2=\"222\" y2=\"106\" class=\"k w3\"/><circle cx=\"144\" cy=\"93\" r=\"4\" class=\"dot\"/><text x=\"152\" y=\"87\" text-anchor=\"start\" class=\"tn\">(3, 2)</text><text x=\"219.4\" y=\"177.5\" text-anchor=\"end\" class=\"tn\">x − 2y = 3</text><text x=\"131\" y=\"28\" text-anchor=\"middle\" class=\"to\">slope m = ?</text></svg>",
      "cap": "The given line and the point the new lines pass through"
    },
    {
      "title": "The image of a point in a line",
      "level": "Board 4 marks (NCERT Miscellaneous) · JEE Main",
      "q": "Find the image of the point $(3, 8)$ in the line $x + 3y = 7$, taking the line as a plane mirror.",
      "hard": "There is no formula in the school book for an image. You have to turn the word mirror into two conditions you can write down.",
      "steps": [
        {
          "move": "Picture",
          "think": "A mirror image is as far behind the mirror as the object is in front, on the same perpendicular. So the line $x + 3y = 7$ is the perpendicular bisector of the segment joining $P(3, 8)$ to its image $Q(h, k)$.",
          "write": "Let the image be $Q(h, k)$. The line is the perpendicular bisector of $PQ$."
        },
        {
          "move": "Plan",
          "think": "Perpendicular bisector means two things: the mid-point of PQ lies on the line, and PQ is perpendicular to the line. Two conditions, two unknowns. Good.",
          "write": "(1) mid-point $\\left(\\dfrac{h + 3}{2}, \\dfrac{k + 8}{2}\\right)$ on the line; (2) slope of $PQ \\times$ slope of line $= -1$."
        },
        {
          "move": "Do",
          "think": "The line $x + 3y = 7$ has slope $-\\dfrac13$, so $PQ$ has slope $3$.",
          "write": "(2): $\\dfrac{k - 8}{h - 3} = 3 \\Rightarrow k = 3h - 1$. (1): $\\dfrac{h + 3}{2} + 3 \\cdot \\dfrac{k + 8}{2} = 7 \\Rightarrow h + 3k = -13$"
        },
        {
          "move": "Do",
          "think": "Substitute the first into the second.",
          "write": "$h + 3(3h - 1) = -13 \\Rightarrow 10h = -10 \\Rightarrow h = -1,\\ k = -4$"
        },
        {
          "move": "Check",
          "think": "Mid-point $(1, 2)$: $1 + 6 = 7$ ✓, it is on the mirror. Slope of $PQ$: $\\dfrac{-4 - 8}{-1 - 3} = 3$ ✓. Distances from the line: $\\dfrac{|3 + 24 - 7|}{\\sqrt{10}} = \\dfrac{20}{\\sqrt{10}}$ and $\\dfrac{|-1 - 12 - 7|}{\\sqrt{10}} = \\dfrac{20}{\\sqrt{10}}$, equal, and the two values inside the modulus have opposite signs ($+20$ and $-20$), so the points are on opposite sides.",
          "write": "Mid-point $(1, 2)$ on the line ✓; equal distances on opposite sides ✓",
          "fig": "<svg viewBox=\"0 0 280 210\"><line x1=\"56\" y1=\"120\" x2=\"174\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"196\" x2=\"96\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"172\" y=\"134\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"102\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"60\" y1=\"80\" x2=\"168\" y2=\"116\" class=\"k w3\"/><line x1=\"132\" y1=\"24\" x2=\"84\" y2=\"168\" class=\"a\"/><circle cx=\"132\" cy=\"24\" r=\"4\" class=\"dot\"/><circle cx=\"84\" cy=\"168\" r=\"4\" class=\"dot\"/><circle cx=\"108\" cy=\"96\" r=\"3.5\" class=\"ink\"/><text x=\"140\" y=\"28\" text-anchor=\"start\" class=\"tn\">P(3, 8)</text><text x=\"76\" y=\"172\" text-anchor=\"end\" class=\"tg\">Q(−1, −4)</text><text x=\"122\" y=\"87\" text-anchor=\"start\" class=\"tn\">M(1, 2)</text><polyline points=\"110.2,89.4 116.9,91.6 114.6,98.2\" class=\"k1\"/></svg>",
          "cap": "M is the mid-point of PQ, and PQ meets the mirror at right angles"
        }
      ],
      "answer": "The image is $(-1, -4)$.",
      "carry": "Turn a geometric word into equations: mirror means perpendicular bisector, which means a mid-point condition and a perpendicular-slopes condition. Two unknowns need two conditions.",
      "fig": "<svg viewBox=\"0 0 280 210\"><line x1=\"56\" y1=\"120\" x2=\"174\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"196\" x2=\"96\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"172\" y=\"134\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"102\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"60\" y1=\"80\" x2=\"168\" y2=\"116\" class=\"k w3\"/><circle cx=\"132\" cy=\"24\" r=\"4\" class=\"dot\"/><text x=\"140\" y=\"28\" text-anchor=\"start\" class=\"tn\">P(3, 8)</text><text x=\"110.4\" y=\"64.8\" text-anchor=\"start\" class=\"tn\">mirror</text><text x=\"110.4\" y=\"78.8\" text-anchor=\"start\" class=\"ts\">x + 3y = 7</text><text x=\"68.4\" y=\"174\" text-anchor=\"middle\" class=\"to\">image?</text></svg>",
      "cap": "The mirror and the object point"
    },
    {
      "title": "Distance of a point from a line, derived",
      "level": "Board 5 marks (derivation)",
      "q": "Show that the perpendicular distance of the point $P(x_1, y_1)$ from the line $Ax + By + C = 0$ is $\\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$. (Take $A$, $B$, $C$ all non-zero.)",
      "hard": "Finding the foot of the perpendicular directly is long and messy. The neat route uses area, which students do not expect in a question about distance.",
      "steps": [
        {
          "move": "Picture",
          "think": "The line cuts the axes at two points $Q$ and $R$. With $P$ they make a triangle, and the distance I want, $PM$, is its height on the base $QR$.",
          "write": "$Q\\left(-\\dfrac{C}{A}, 0\\right)$, $R\\left(0, -\\dfrac{C}{B}\\right)$; $PM \\perp QR$."
        },
        {
          "move": "Idea",
          "think": "Area $= \\dfrac12 \\times QR \\times PM$. I can find the area from the three vertices and $QR$ from the distance formula, then divide.",
          "write": "$PM = \\dfrac{2 \\times \\text{area of } \\triangle PQR}{QR}$",
          "fig": "<svg viewBox=\"0 0 280 190\"><line x1=\"36\" y1=\"140\" x2=\"221\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"65\" y1=\"169\" x2=\"65\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"219\" y=\"154\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"71\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><polygon points=\"165,40 165,140 65,65\" class=\"fo\"/><line x1=\"40\" y1=\"46.3\" x2=\"198.3\" y2=\"165\" class=\"k w3\"/><line x1=\"165\" y1=\"40\" x2=\"165\" y2=\"140\" class=\"k1\"/><line x1=\"165\" y1=\"40\" x2=\"65\" y2=\"65\" class=\"k1\"/><line x1=\"165\" y1=\"40\" x2=\"117\" y2=\"104\" class=\"a\"/><circle cx=\"165\" cy=\"40\" r=\"4\" class=\"dot\"/><text x=\"173\" y=\"44\" text-anchor=\"start\" class=\"tn\">P</text><text x=\"172\" y=\"134\" text-anchor=\"start\" class=\"tn\">Q</text><text x=\"58\" y=\"69\" text-anchor=\"end\" class=\"tn\">R</text><text x=\"107.5\" y=\"128.5\" text-anchor=\"end\" class=\"tn\">base QR</text><text x=\"149.5\" y=\"75\" text-anchor=\"start\" class=\"to\">PM</text><text x=\"150\" y=\"186\" text-anchor=\"middle\" class=\"t\">area = ½ × QR × PM</text></svg>",
          "cap": "PM is the height of triangle PQR on the base QR"
        },
        {
          "move": "Do",
          "think": "Area from the vertex formula. Collect the terms carefully: everything has a factor C over AB.",
          "write": "$\\text{area} = \\dfrac12\\left|x_1\\left(0 + \\dfrac{C}{B}\\right) - \\dfrac{C}{A}\\left(-\\dfrac{C}{B} - y_1\\right)\\right| = \\dfrac12\\left|\\dfrac{C}{AB}\\right|\\,|Ax_1 + By_1 + C|$"
        },
        {
          "move": "Do",
          "think": "Now the base QR.",
          "write": "$QR = \\sqrt{\\dfrac{C^2}{A^2} + \\dfrac{C^2}{B^2}} = \\left|\\dfrac{C}{AB}\\right|\\sqrt{A^2 + B^2}$"
        },
        {
          "move": "Do",
          "think": "Divide. The awkward factor $\\left|\\dfrac{C}{AB}\\right|$ cancels completely.",
          "write": "$PM = \\dfrac{\\left|\\frac{C}{AB}\\right|\\,|Ax_1 + By_1 + C|}{\\left|\\frac{C}{AB}\\right|\\sqrt{A^2 + B^2}} = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$"
        },
        {
          "move": "Check",
          "think": "Test with a case I can see: the distance of $(0, 0)$ from $x + y - 2 = 0$. The formula gives $\\dfrac{|-2|}{\\sqrt2} = \\sqrt2$. In a sketch the line cuts off a right isosceles triangle with legs $2$, and the height to its hypotenuse is half the hypotenuse $2\\sqrt2$, which is $\\sqrt2$ ✓. Also, if $P$ is on the line the top is $0$, as it must be.",
          "write": "Origin from $x + y - 2 = 0$: $\\sqrt2$ ✓",
          "fig": "<svg viewBox=\"0 0 280 185\"><line x1=\"66\" y1=\"133.9\" x2=\"226\" y2=\"133.9\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"98.1\" y1=\"166\" x2=\"98.1\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"224\" y=\"147.9\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"104.1\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><polygon points=\"98.1,133.9 191.9,133.9 98.1,40.1\" class=\"fs\"/><line x1=\"70\" y1=\"12\" x2=\"220\" y2=\"162\" class=\"k w3\"/><line x1=\"98.1\" y1=\"133.9\" x2=\"145\" y2=\"87\" class=\"a\"/><circle cx=\"98.1\" cy=\"133.9\" r=\"3.5\" class=\"ink\"/><text x=\"115.9\" y=\"104.8\" text-anchor=\"end\" class=\"to\">√2</text><text x=\"191.9\" y=\"148.9\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"91.1\" y=\"44.1\" text-anchor=\"end\" class=\"ts\">2</text><text x=\"174.4\" y=\"69\" text-anchor=\"start\" class=\"tn\">x + y − 2 = 0</text></svg>",
          "cap": "The easy case: the height from the origin is half the hypotenuse"
        }
      ],
      "answer": "$d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$. (The formula also holds when $C = 0$ or when the line is parallel to an axis; those cases can be checked directly.)",
      "carry": "To find a height, think of area: two ways of writing the area of the same triangle give the length you want. Look for the factor that cancels.",
      "fig": "<svg viewBox=\"0 0 280 190\"><line x1=\"36\" y1=\"140\" x2=\"221\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"65\" y1=\"169\" x2=\"65\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"219\" y=\"154\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"71\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"40\" y1=\"46.3\" x2=\"198.3\" y2=\"165\" class=\"k w3\"/><circle cx=\"165\" cy=\"40\" r=\"4\" class=\"dot\"/><text x=\"173\" y=\"44\" text-anchor=\"start\" class=\"tn\">P(x₁, y₁)</text><circle cx=\"165\" cy=\"140\" r=\"3.5\" class=\"ink\"/><circle cx=\"65\" cy=\"65\" r=\"3.5\" class=\"ink\"/><text x=\"165\" y=\"155\" text-anchor=\"middle\" class=\"tn\">Q</text><text x=\"58\" y=\"69\" text-anchor=\"end\" class=\"tn\">R</text><line x1=\"165\" y1=\"40\" x2=\"117\" y2=\"104\" class=\"a\"/><text x=\"115\" y=\"118\" text-anchor=\"end\" class=\"to\">M</text><polyline points=\"121.2,98.4 115.6,94.2 111.4,99.8\" class=\"k1\"/><text x=\"250\" y=\"182\" text-anchor=\"end\" class=\"ts\">Ax + By + C = 0</text></svg>",
      "cap": "The line cuts the axes at Q and R; PM is the perpendicular"
    }
  ],
  "stuck": [
    {
      "move": "Sketch it on rough axes",
      "how": "Mark the given points and intercepts. The picture tells you the sign of the slope and roughly where the answer lies.",
      "eg": "Intercepts $3$ and $-2$: the line goes through $(3, 0)$ and $(0, -2)$, so it rises from left to right and its slope must be positive, $\\dfrac23$.",
      "fig": "<svg viewBox=\"0 0 280 185\"><line x1=\"36\" y1=\"72\" x2=\"226\" y2=\"72\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"166\" x2=\"70\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"224\" y=\"86\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"76\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"40\" y1=\"152\" x2=\"220\" y2=\"32\" class=\"k w3\"/><circle cx=\"160\" cy=\"72\" r=\"4\" class=\"dot\"/><circle cx=\"70\" cy=\"132\" r=\"4\" class=\"dot\"/><text x=\"164\" y=\"88\" text-anchor=\"start\" class=\"tn\">(3, 0)</text><text x=\"78\" y=\"148\" text-anchor=\"start\" class=\"tn\">(0, −2)</text><text x=\"208\" y=\"29\" text-anchor=\"end\" class=\"to\">uphill: m is positive</text></svg>",
      "cap": "Intercepts 3 and −2: the sketch shows the slope is positive"
    },
    {
      "move": "Turn the data into a point and a slope",
      "how": "Whatever the question gives (two points, intercepts, a parallel line, an angle), convert it into one point and one slope. Then point-slope form finishes it.",
      "eg": "Through $(1, -2)$ and parallel to $3x - 4y + 5 = 0$: slope $\\dfrac34$, so $y + 2 = \\dfrac34(x - 1)$, that is $3x - 4y - 11 = 0$.",
      "fig": "<svg viewBox=\"0 0 280 205\"><line x1=\"36\" y1=\"87\" x2=\"221\" y2=\"87\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"90\" y1=\"191\" x2=\"90\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"219\" y=\"101\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"96\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"40\" y1=\"93.3\" x2=\"148.3\" y2=\"12\" class=\"k w3\"/><line x1=\"215\" y1=\"62\" x2=\"48.3\" y2=\"187\" class=\"a w3\"/><circle cx=\"115\" cy=\"137\" r=\"4\" class=\"dot\"/><text x=\"123\" y=\"151\" text-anchor=\"start\" class=\"tn\">(1, −2)</text><text x=\"42.5\" y=\"52\" text-anchor=\"start\" class=\"tn\">given</text><text x=\"212.5\" y=\"172\" text-anchor=\"end\" class=\"to\">same slope 3/4</text></svg>",
      "cap": "Same slope as the given line, through the given point"
    },
    {
      "move": "Test an easy case",
      "how": "Try your formula or answer on a point or line where you already know the result, like the origin or an axis.",
      "eg": "Distance of the origin from $x + y - 2 = 0$ should be half the diagonal of the right triangle with legs $2$: the formula gives $\\dfrac{2}{\\sqrt2} = \\sqrt2$ ✓.",
      "fig": "<svg viewBox=\"0 0 280 185\"><line x1=\"66\" y1=\"133.9\" x2=\"226\" y2=\"133.9\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"98.1\" y1=\"166\" x2=\"98.1\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"224\" y=\"147.9\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"104.1\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"70\" y1=\"12\" x2=\"220\" y2=\"162\" class=\"k w3\"/><line x1=\"98.1\" y1=\"133.9\" x2=\"145\" y2=\"87\" class=\"a\"/><circle cx=\"98.1\" cy=\"133.9\" r=\"3.5\" class=\"ink\"/><circle cx=\"191.9\" cy=\"133.9\" r=\"3\" class=\"ink\"/><circle cx=\"98.1\" cy=\"40.1\" r=\"3\" class=\"ink\"/><text x=\"127.2\" y=\"116.1\" text-anchor=\"middle\" class=\"to\">d</text><text x=\"191.9\" y=\"148.9\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"91.1\" y=\"44.1\" text-anchor=\"end\" class=\"ts\">2</text><text x=\"174.4\" y=\"69\" text-anchor=\"start\" class=\"tn\">x + y − 2 = 0</text></svg>",
      "cap": "An easy case to test the distance formula on"
    },
    {
      "move": "Use mirror symmetry",
      "how": "A line of symmetry is a perpendicular bisector: points on it are equally far from the two mirror points.",
      "eg": "Points equidistant from $A(1, 2)$ and $B(5, 4)$ lie on the perpendicular bisector: through the mid-point $(3, 3)$ with slope $-2$, so $2x + y - 9 = 0$.",
      "fig": "<svg viewBox=\"0 0 280 200\"><line x1=\"36\" y1=\"172.5\" x2=\"221\" y2=\"172.5\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"52.5\" y1=\"189\" x2=\"52.5\" y2=\"4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"219\" y=\"186.5\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"58.5\" y=\"9\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"77.5\" y1=\"122.5\" x2=\"177.5\" y2=\"72.5\" class=\"k1\"/><line x1=\"171.3\" y1=\"185\" x2=\"83.8\" y2=\"10\" class=\"a w3\"/><circle cx=\"77.5\" cy=\"122.5\" r=\"4\" class=\"ink\"/><circle cx=\"177.5\" cy=\"72.5\" r=\"4\" class=\"ink\"/><circle cx=\"127.5\" cy=\"97.5\" r=\"4\" class=\"dot\"/><text x=\"70.5\" y=\"126.5\" text-anchor=\"end\" class=\"tn\">A(1, 2)</text><text x=\"184.5\" y=\"76.5\" text-anchor=\"start\" class=\"tn\">B(5, 4)</text><text x=\"141.5\" y=\"113.5\" text-anchor=\"start\" class=\"to\">(3, 3)</text><polyline points=\"133.8,94.4 130.6,88.1 124.4,91.2\" class=\"k1\"/><text x=\"96.3\" y=\"17.5\" text-anchor=\"start\" class=\"to\">equal distances</text></svg>",
      "cap": "The perpendicular bisector: every point on it is equally far from A and B"
    },
    {
      "move": "Work backwards from the form of the answer",
      "how": "Write the shape of the answer with one unknown first, then let the condition fix the unknown.",
      "eg": "Perpendicular to $3x - 4y + 5 = 0$ through $(1, -2)$: it must be $4x + 3y + k = 0$. Put in the point: $4 - 6 + k = 0$, so $k = 2$.",
      "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"6\" y=\"25\" width=\"116\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"6\" y=\"25\" width=\"116\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"64\" y=\"45\" text-anchor=\"middle\" class=\"tn\">4x + 3y + k = 0</text><text x=\"64\" y=\"60\" text-anchor=\"middle\" class=\"ts\">the form</text><line x1=\"125\" y1=\"48\" x2=\"139\" y2=\"48\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"143\" y=\"25\" width=\"88\" height=\"46\" rx=\"6\" class=\"fs\"/><rect x=\"143\" y=\"25\" width=\"88\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"187\" y=\"45\" text-anchor=\"middle\" class=\"tn\">put (1, −2)</text><text x=\"187\" y=\"60\" text-anchor=\"middle\" class=\"ts\">4 − 6 + k = 0</text><line x1=\"234\" y1=\"48\" x2=\"246\" y2=\"48\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"250\" y=\"25\" width=\"46\" height=\"46\" rx=\"6\" class=\"fg\"/><rect x=\"250\" y=\"25\" width=\"46\" height=\"46\" rx=\"6\" class=\"g\"/><text x=\"273\" y=\"52.5\" text-anchor=\"middle\" class=\"tg\">k = 2</text></svg>",
      "cap": "Write the form first, then let the point fix k"
    },
    {
      "move": "Check by a second route",
      "how": "Many results in this chapter can be found in two ways. If both agree, you can trust the answer.",
      "eg": "$A(1, -1)$, $B(5, 2)$, $C(9, 5)$: area $\\dfrac12|-3 + 30 - 27| = 0$, and slopes $m_{AB} = m_{BC} = \\dfrac34$. Both say collinear.",
      "fig": "<svg viewBox=\"0 0 290 205\"><line x1=\"26\" y1=\"144\" x2=\"267\" y2=\"144\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"41\" y1=\"192\" x2=\"41\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"265\" y=\"158\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"47\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"36.6\" y1=\"179.2\" x2=\"256.6\" y2=\"14.2\" class=\"k1\"/><line x1=\"63\" y1=\"166\" x2=\"151\" y2=\"166\" class=\"a\"/><line x1=\"151\" y1=\"166\" x2=\"151\" y2=\"100\" class=\"a\"/><line x1=\"151\" y1=\"100\" x2=\"239\" y2=\"100\" class=\"g\"/><line x1=\"239\" y1=\"100\" x2=\"239\" y2=\"34\" class=\"g\"/><circle cx=\"63\" cy=\"166\" r=\"4\" class=\"ink\"/><circle cx=\"151\" cy=\"100\" r=\"4\" class=\"ink\"/><circle cx=\"239\" cy=\"34\" r=\"4\" class=\"ink\"/><text x=\"59\" y=\"158\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"145\" y=\"94\" text-anchor=\"end\" class=\"tn\">B</text><text x=\"233\" y=\"28\" text-anchor=\"end\" class=\"tn\">C</text><text x=\"107\" y=\"181\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"157\" y=\"137\" text-anchor=\"start\" class=\"to\">3</text><text x=\"195\" y=\"115\" text-anchor=\"middle\" class=\"tg\">4</text><text x=\"245\" y=\"71\" text-anchor=\"start\" class=\"tg\">3</text></svg>",
      "cap": "Equal slopes through the common point B"
    }
  ],
  "checks": [
    "Put every given point into your final equation: each must give exactly 0.",
    "Match the sign of the slope with a sketch: uphill from left to right means $m \\gt 0$. A vertical line has no slope; write $x = a$.",
    "Before a distance formula, write the line as $Ax + By + C = 0$; for two parallel lines make $A$ and $B$ the same first.",
    "A distance is never negative, and the angle given by $\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$ is the acute one."
  ],
  "life": {
    "examples": [
      {
        "title": "Two-point form",
        "q": "Water freezes at 0 °C, which is 32 °F, and boils at 100 °C, which is 212 °F. The Fahrenheit reading is a linear function of the Celsius reading. Find the relation, and the temperature at which both scales show the same number.",
        "life": "Many thermometers show both scales. A fever thermometer at home may read in °F, where normal body temperature is about 98.6 °F, while weather reports in India give °C.",
        "solve": "The real thing says: two fixed points (melting ice and boiling water) are enough to make the whole scale, just as two points fix a line. Prove it: the points $(C, F) = (0, 32)$ and $(100, 212)$ give slope $\\dfrac{212 - 32}{100 - 0} = \\dfrac95$, so $F - 32 = \\dfrac95 C$, that is $F = \\dfrac95 C + 32$. Check: $C = 37$ gives $F = 98.6$. Same number: $C = \\dfrac95 C + 32$ gives $-\\dfrac45 C = 32$, so $C = -40$: $-40$ °C is $-40$ °F.",
        "cap": "Two fixed points make the whole temperature line",
        "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"46\" y1=\"129.1\" x2=\"256\" y2=\"129.1\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"112.5\" y1=\"159\" x2=\"112.5\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"254\" y=\"143.1\" text-anchor=\"end\" class=\"ts\">°C</text><text x=\"106.5\" y=\"17\" text-anchor=\"end\" class=\"ts\">°F</text><line x1=\"50\" y1=\"159.1\" x2=\"250\" y2=\"9.8\" class=\"k w3\"/><circle cx=\"112.5\" cy=\"112.5\" r=\"4\" class=\"dot\"/><circle cx=\"237.5\" cy=\"19.1\" r=\"4\" class=\"dot\"/><text x=\"106.5\" y=\"94.5\" text-anchor=\"end\" class=\"tn\">(0, 32)</text><text x=\"106.5\" y=\"107.5\" text-anchor=\"end\" class=\"ts\">ice melts</text><text x=\"227.5\" y=\"23.1\" text-anchor=\"end\" class=\"tn\">(100, 212)</text><text x=\"203.5\" y=\"37.1\" text-anchor=\"end\" class=\"ts\">water boils</text><line x1=\"158.8\" y1=\"129.1\" x2=\"158.8\" y2=\"77.9\" class=\"m d\"/><circle cx=\"158.8\" cy=\"77.9\" r=\"3\" class=\"ink\"/><text x=\"164.8\" y=\"91.9\" text-anchor=\"start\" class=\"ts\">body 37 °C</text></svg>"
      },
      {
        "title": "Distance between parallel lines",
        "q": "Find the distance between the parallel lines $3x + 4y - 7 = 0$ and $3x + 4y + 8 = 0$.",
        "life": "The two rails of a straight railway track never meet and stay the same distance apart all along; on Indian Railways' broad gauge this distance is 1676 mm.",
        "solve": "The real thing says: parallel lines keep the same gap everywhere, so you can measure it from any point of one line, straight across to the other. Prove it: $(1, 1)$ is on the first line, since $3 + 4 - 7 = 0$. Its distance from the second line is $\\dfrac{|3 + 4 + 8|}{\\sqrt{9 + 16}} = \\dfrac{15}{5} = 3$. The formula agrees: $\\dfrac{|-7 - 8|}{5} = 3$.",
        "cap": "Rails are parallel lines; the gap is the same everywhere",
        "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"35\" y=\"20\" width=\"10\" height=\"110\" class=\"fs\"/><rect x=\"35\" y=\"20\" width=\"10\" height=\"110\" class=\"m\"/><rect x=\"75\" y=\"20\" width=\"10\" height=\"110\" class=\"fs\"/><rect x=\"75\" y=\"20\" width=\"10\" height=\"110\" class=\"m\"/><rect x=\"115\" y=\"20\" width=\"10\" height=\"110\" class=\"fs\"/><rect x=\"115\" y=\"20\" width=\"10\" height=\"110\" class=\"m\"/><rect x=\"155\" y=\"20\" width=\"10\" height=\"110\" class=\"fs\"/><rect x=\"155\" y=\"20\" width=\"10\" height=\"110\" class=\"m\"/><line x1=\"15\" y1=\"45\" x2=\"280\" y2=\"45\" class=\"k w4\"/><line x1=\"15\" y1=\"105\" x2=\"280\" y2=\"105\" class=\"k w4\"/><line x1=\"200\" y1=\"49\" x2=\"200\" y2=\"101\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"200\" y1=\"101\" x2=\"200\" y2=\"49\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"206\" y=\"74\" text-anchor=\"start\" class=\"to\">same gap</text><text x=\"206\" y=\"88\" text-anchor=\"start\" class=\"to\">everywhere</text><text x=\"285\" y=\"36\" text-anchor=\"end\" class=\"ts\">3x + 4y − 7 = 0</text><text x=\"285\" y=\"122\" text-anchor=\"end\" class=\"ts\">3x + 4y + 8 = 0</text><text x=\"15\" y=\"145\" text-anchor=\"start\" class=\"ts\">rails = parallel lines, sleepers = perpendiculars</text></svg>"
      },
      {
        "title": "Distance of a point from a line",
        "q": "Find the shortest distance from the point $(3, 4)$ to the line $3x + 4y - 50 = 0$, and the point of the line nearest to it.",
        "life": "When you walk from a spot in a field to a straight canal bank or road, the shortest way is straight across, at right angles to the edge.",
        "solve": "The real thing says: the shortest path is the perpendicular, so the answer is the length of the perpendicular. Prove it: $d = \\dfrac{|9 + 16 - 50|}{\\sqrt{9 + 16}} = \\dfrac{25}{5} = 5$. The line has slope $-\\dfrac34$, so the perpendicular has slope $\\dfrac43$: its points are $(3 + 3t, 4 + 4t)$. On the line, $3(3 + 3t) + 4(4 + 4t) = 50$ gives $t = 1$, so the nearest point is $(6, 8)$, and $\\sqrt{3^2 + 4^2} = 5$ ✓. Any other path to the line is the hypotenuse of a right triangle with this perpendicular as one leg, so it is longer.",
        "cap": "The straight-across path meets the bank at a right angle",
        "fig": "<svg viewBox=\"0 0 290 195\"><polygon points=\"90.7,12 226,113.5 226,12\" class=\"fn\"/><line x1=\"26\" y1=\"152\" x2=\"232\" y2=\"152\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"44\" y1=\"170\" x2=\"44\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"230\" y=\"166\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"50\" y=\"11\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"226\" y1=\"113.5\" x2=\"90.7\" y2=\"12\" class=\"k w3\"/><circle cx=\"86\" cy=\"96\" r=\"4\" class=\"ink\"/><line x1=\"86\" y1=\"96\" x2=\"128\" y2=\"40\" class=\"a\"/><line x1=\"86\" y1=\"96\" x2=\"184\" y2=\"82\" class=\"m d\"/><text x=\"90\" y=\"112\" text-anchor=\"start\" class=\"tn\">you (3, 4)</text><text x=\"224.6\" y=\"139.4\" text-anchor=\"end\" class=\"tn\">canal bank</text><polyline points=\"123.8,45.6 129.4,49.8 133.6,44.2\" class=\"k1\"/><text x=\"144.8\" y=\"81.6\" text-anchor=\"middle\" class=\"ts\">longer</text><text x=\"250\" y=\"186\" text-anchor=\"end\" class=\"ts\">3x + 4y = 50</text></svg>"
      }
    ]
  }
};
