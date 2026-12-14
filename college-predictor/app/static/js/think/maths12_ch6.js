/* Maths Studio (Class 12), Chapter 6 Application of Derivatives: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch6",
  "model": {
    "name": "One variable, read the sign",
    "idea": "In this chapter the derivative is a speedometer for any quantity: its sign tells you whether the quantity is rising or falling, and where the sign changes you find a peak or a valley. Turn the story into a function of one variable, differentiate, read the sign around the special points, and answer exactly what was asked.",
    "steps": [
      {
        "k": "Name the quantity",
        "ask": "What is changing or being made largest or smallest, and what does it depend on?",
        "tip": "Draw and label a figure. In a rate question, every changing length is a function of time $t$."
      },
      {
        "k": "Make it one variable",
        "ask": "Can I use the given condition to remove the second variable?",
        "tip": "A fixed volume, a fixed perimeter, similar triangles or a point on a curve: substitute before you differentiate."
      },
      {
        "k": "Differentiate, then substitute",
        "ask": "Have I differentiated before putting in the given numbers?",
        "tip": "If you substitute a changing length first, it becomes a constant and its rate becomes zero."
      },
      {
        "k": "Find the critical points",
        "ask": "Where is $f'(x) = 0$ or not defined, and what is the sign of $f'$ between those points?",
        "tip": "Factorise $f'(x)$ and draw a sign chart on a number line: $+$ means rising, $-$ means falling."
      },
      {
        "k": "Test each point",
        "ask": "Is it a maximum, a minimum, or neither? Is the interval closed?",
        "tip": "$f''(c) \\lt 0$: cap, maximum. $f''(c) \\gt 0$: cup, minimum. On $[a, b]$ compare the values at the critical points and at both endpoints."
      },
      {
        "k": "Answer the question",
        "ask": "Did they ask for $x$, the greatest value, or the dimensions, and in what units?",
        "tip": "Reject zero or negative lengths, then end with one sentence that answers the question, with units."
      }
    ],
    "cues": [
      [
        "at what rate is ... changing when ...",
        "write the formula that links the quantities, differentiate with respect to $t$, then substitute"
      ],
      [
        "find the intervals in which $f$ is increasing or decreasing",
        "factorise $f'(x)$, mark its zeros on a number line, and test its sign on each piece"
      ],
      [
        "local maximum or minimum value",
        "solve $f'(x) = 0$, then use the second derivative test, or the change of sign of $f'$"
      ],
      [
        "absolute maximum or minimum on $[a, b]$",
        "compare $f$ at the critical points inside the interval and at both endpoints; no test needed"
      ],
      [
        "largest area, greatest volume, least cost",
        "use the given condition to write the quantity as a function of one variable first"
      ],
      [
        "the point on a curve nearest to a given point",
        "minimise the square of the distance; it has its least value at the same point"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"36\" y1=\"75\" x2=\"270\" y2=\"75\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"134\" x2=\"150\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"90\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"156\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"45,129.3 47.6,119.8 50.3,110.8 52.9,102.5 55.5,94.8 58.1,87.7 60.8,81.1 63.4,75 66,69.5 68.6,64.5 71.3,60 73.9,56 76.5,52.4 79.1,49.3 81.8,46.6 84.4,44.3 87,42.4 89.6,40.9 92.3,39.7 94.9,38.9 97.5,38.5 100.1,38.3 102.8,38.5 105.4,38.9 108,39.7 110.6,40.6 113.3,41.9 115.9,43.3 118.5,44.9 121.1,46.8 123.8,48.8 126.4,50.9 129,53.3 131.6,55.7 134.3,58.2 136.9,60.9 139.5,63.6 142.1,66.4 144.7,69.2 147.4,72.1 150,75 152.6,77.9 155.3,80.8 157.9,83.6 160.5,86.4 163.1,89.1 165.8,91.8 168.4,94.3 171,96.7 173.6,99.1 176.3,101.2 178.9,103.2 181.5,105.1 184.1,106.7 186.8,108.1 189.4,109.4 192,110.3 194.6,111.1 197.3,111.5 199.9,111.7 202.5,111.5 205.1,111.1 207.8,110.3 210.4,109.1 213,107.6 215.6,105.7 218.3,103.4 220.9,100.7 223.5,97.6 226.1,94 228.8,90 231.4,85.5 234,80.5 236.6,75 239.3,68.9 241.9,62.3 244.5,55.2 247.1,47.5 249.8,39.2 252.4,30.2 255,20.7\" class=\"k w3\"/><circle cx=\"100\" cy=\"38.3\" r=\"4\" class=\"dot\"/><circle cx=\"200\" cy=\"111.7\" r=\"4\" class=\"dot\"/><text x=\"100\" y=\"28.3\" text-anchor=\"middle\" class=\"tg\">peak</text><text x=\"200\" y=\"129.7\" text-anchor=\"middle\" class=\"tr\">valley</text><text x=\"241\" y=\"27.3\" text-anchor=\"end\" class=\"tn\">y = x³ − 3x</text><line x1=\"30\" y1=\"170\" x2=\"280\" y2=\"170\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"100\" y1=\"165\" x2=\"100\" y2=\"175\" class=\"k\"/><text x=\"100\" y=\"188\" text-anchor=\"middle\" class=\"tn\">−1</text><line x1=\"200\" y1=\"165\" x2=\"200\" y2=\"175\" class=\"k\"/><text x=\"200\" y=\"188\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"65\" y=\"161\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"150\" y=\"161\" text-anchor=\"middle\" class=\"tr\">−</text><text x=\"240\" y=\"161\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"30\" y=\"148\" text-anchor=\"start\" class=\"ts\">sign of f′</text></svg>",
    "cap": "The sign of the derivative shows where the curve rises and falls"
  },
  "critical": [
    {
      "type": "why",
      "q": "For $f(x) = x^3$, $f'(0) = 0$, yet $x = 0$ is neither a maximum nor a minimum. Why?",
      "hint": "Look at the sign of $f'(x) = 3x^2$ just to the left of 0 and just to the right. What would have to happen to the sign at a maximum?",
      "answer": "At a maximum, $f'$ must change from $+$ to $-$, and at a minimum from $-$ to $+$. Here $f'(x) = 3x^2$ is positive on both sides of 0, so $f$ keeps rising through 0: it only levels off for an instant. So $f'(c) = 0$ is needed for a smooth maximum or minimum, but it is not enough. Such a point is called a point of inflection.",
      "fig": "<svg viewBox=\"0 0 280 174\"><line x1=\"36\" y1=\"87\" x2=\"250\" y2=\"87\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"156\" x2=\"140\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"102\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"146\" y=\"16\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"44.4,151.7 46.8,146.9 49.2,142.4 51.5,138.2 53.9,134.1 56.3,130.3 58.7,126.7 61.1,123.3 63.5,120.1 65.9,117.1 68.3,114.3 70.7,111.6 73.1,109.2 75.5,106.9 77.8,104.8 80.2,102.8 82.6,101 85,99.3 87.4,97.8 89.8,96.4 92.2,95.1 94.6,93.9 97,92.9 99.4,92 101.8,91.1 104.1,90.4 106.5,89.8 108.9,89.2 111.3,88.7 113.7,88.3 116.1,88 118.5,87.7 120.9,87.5 123.3,87.3 125.7,87.2 128,87.1 130.4,87.1 132.8,87 135.2,87 137.6,87 140,87 142.4,87 144.8,87 147.2,87 149.6,86.9 152,86.9 154.3,86.8 156.7,86.7 159.1,86.5 161.5,86.3 163.9,86 166.3,85.7 168.7,85.3 171.1,84.8 173.5,84.2 175.9,83.6 178.3,82.9 180.6,82 183,81.1 185.4,80.1 187.8,78.9 190.2,77.6 192.6,76.2 195,74.7 197.4,73 199.8,71.2 202.2,69.2 204.5,67.1 206.9,64.8 209.3,62.4 211.7,59.7 214.1,56.9 216.5,53.9 218.9,50.7 221.3,47.3 223.7,43.7 226.1,39.9 228.5,35.8 230.8,31.6 233.2,27.1 235.6,22.3\" class=\"k w3\"/><circle cx=\"140\" cy=\"87\" r=\"4\" class=\"dot\"/><text x=\"148\" y=\"105\" text-anchor=\"start\" class=\"to\">f′(0) = 0</text><text x=\"221.8\" y=\"25.6\" text-anchor=\"end\" class=\"tn\">y = x³</text></svg>",
      "cap": "The tangent at 0 is flat. Look at the curve on each side"
    },
    {
      "type": "predict",
      "q": "Air is pumped into a spherical balloon at a steady 100 cm³ per second. Predict: does the radius grow at a steady rate, faster and faster, or slower and slower? Then check.",
      "hint": "The new air is spread as a thin layer over the whole surface. Is the surface getting bigger or smaller as the balloon grows? Link $\\dfrac{dV}{dt}$ and $\\dfrac{dr}{dt}$ with $V = \\dfrac{4}{3}\\pi r^3$.",
      "answer": "Slower and slower. Differentiating $V = \\dfrac{4}{3}\\pi r^3$ gives $\\dfrac{dV}{dt} = 4\\pi r^2\\dfrac{dr}{dt}$, so $\\dfrac{dr}{dt} = \\dfrac{100}{4\\pi r^2}$. At $r = 5$ cm this is $\\dfrac{1}{\\pi} \\approx 0.32$ cm/s; at $r = 10$ cm it is a quarter of that, about $0.08$ cm/s. The same air is spread over a bigger surface, so the layer is thinner.",
      "fig": "<svg viewBox=\"0 0 280 170\"><circle cx=\"100\" cy=\"84\" r=\"56\" class=\"fs\"/><circle cx=\"100\" cy=\"84\" r=\"56\" class=\"k\"/><line x1=\"100\" y1=\"84\" x2=\"156\" y2=\"84\" class=\"k1\"/><circle cx=\"100\" cy=\"84\" r=\"2.5\" class=\"dot\"/><text x=\"128\" y=\"78\" text-anchor=\"middle\" class=\"tn\">r</text><line x1=\"142.4\" y1=\"41.6\" x2=\"155.2\" y2=\"28.8\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"57.6\" y1=\"41.6\" x2=\"44.8\" y2=\"28.8\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"57.6\" y1=\"126.4\" x2=\"44.8\" y2=\"139.2\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"142.4\" y1=\"126.4\" x2=\"155.2\" y2=\"139.2\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"190\" y=\"60\" text-anchor=\"start\" class=\"ts\">air in:</text><text x=\"190\" y=\"78\" text-anchor=\"start\" class=\"to\">100 cm³/s</text><text x=\"140\" y=\"164\" text-anchor=\"middle\" class=\"ts\">how does dr/dt change as r grows?</text></svg>",
      "cap": "The same 100 cm³ each second, spread over a growing surface"
    },
    {
      "type": "flaw",
      "q": "A student says: \"For $f(x) = -\\dfrac{1}{x}$, $f'(x) = \\dfrac{1}{x^2} \\gt 0$ for every $x \\ne 0$, so $f$ is increasing on $(-\\infty, 0) \\cup (0, \\infty)$.\" Where is the flaw?",
      "hint": "Increasing on a set means: if $x_1 \\lt x_2$ in that set, then $f(x_1) \\lt f(x_2)$. Test it with one point from each side of 0.",
      "answer": "$f'(x) \\gt 0$ does show that $f$ is increasing on $(-\\infty, 0)$ and, separately, on $(0, \\infty)$. But it is not increasing on the union: $-1 \\lt 1$, yet $f(-1) = 1$ and $f(1) = -1$, so $f(-1) \\gt f(1)$. The graph breaks at 0 and starts again lower down. State the intervals separately."
    },
    {
      "type": "whatif",
      "q": "Every continuous function on a closed interval $[a, b]$ has a greatest and a least value. What if the interval is open? Does $f(x) = x$ on $(0, 1)$ have a greatest value?",
      "hint": "Try to name the greatest value. Whatever number in $(0, 1)$ you pick, can you find a point with a bigger value?",
      "answer": "No. For any $x$ in $(0, 1)$, the point $\\dfrac{x + 1}{2}$ is also in $(0, 1)$ and gives a bigger value, so there is no greatest value; the same argument shows there is no least value. The values come as close to 1 and 0 as you like, but the endpoints that would give them are left out. That is why the closed-interval method insists on checking the endpoints.",
      "fig": "<svg viewBox=\"0 0 280 120\"><line x1=\"20\" y1=\"64\" x2=\"262\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"64\" x2=\"230\" y2=\"64\" class=\"k w3\"/><circle cx=\"50\" cy=\"64\" r=\"4.5\" class=\"fw\"/><circle cx=\"50\" cy=\"64\" r=\"4.5\" class=\"k\"/><circle cx=\"230\" cy=\"64\" r=\"4.5\" class=\"fw\"/><circle cx=\"230\" cy=\"64\" r=\"4.5\" class=\"k\"/><text x=\"50\" y=\"86\" text-anchor=\"middle\" class=\"tn\">0</text><text x=\"230\" y=\"86\" text-anchor=\"middle\" class=\"tn\">1</text><circle cx=\"140\" cy=\"64\" r=\"3\" class=\"dot\"/><circle cx=\"212\" cy=\"64\" r=\"3\" class=\"dot\"/><text x=\"140\" y=\"52\" text-anchor=\"middle\" class=\"ts\">0.5</text><text x=\"206\" y=\"52\" text-anchor=\"middle\" class=\"ts\">0.9</text><text x=\"176\" y=\"30\" text-anchor=\"middle\" class=\"to\">closer and closer to 1</text><text x=\"140\" y=\"110\" text-anchor=\"middle\" class=\"ts\">f(x) = x on (0, 1): is there a largest value?</text></svg>",
      "cap": "Open interval: the end points are not included"
    },
    {
      "type": "compare",
      "q": "Compare the first derivative test and the second derivative test on $f(x) = x^4$ at $x = 0$. Which one gives an answer?",
      "hint": "Compute $f''(0)$. Then look at the sign of $f'(x) = 4x^3$ on either side of 0.",
      "answer": "$f'(0) = 0$ and $f''(x) = 12x^2$, so $f''(0) = 0$ and the second derivative test says nothing. The first derivative test works: $4x^3$ is negative for $x \\lt 0$ and positive for $x \\gt 0$, so $f$ falls then rises, and $x = 0$ is a local minimum. The second test is quicker when it works; the first test always gives an answer."
    },
    {
      "type": "real",
      "q": "A farmer has 40 m of fencing to make a rectangular pen. Which shape of rectangle encloses the most area?",
      "hint": "Call one side $x$. What must the other side be? Write the area as a function of $x$ alone.",
      "answer": "If one side is $x$, the other is $20 - x$, so $A = x(20 - x) = 20x - x^2$. Then $A'(x) = 20 - 2x = 0$ gives $x = 10$, and $A''(x) = -2 \\lt 0$, so it is a maximum. Both sides are 10 m: the square, with area 100 m², is the best rectangle.",
      "fig": "<svg viewBox=\"0 0 260 150\"><rect x=\"50\" y=\"34\" width=\"150\" height=\"70\" class=\"fg\"/><rect x=\"50\" y=\"34\" width=\"150\" height=\"70\" class=\"k\"/><text x=\"125\" y=\"26\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"208\" y=\"74\" text-anchor=\"start\" class=\"to\">?</text><text x=\"125\" y=\"74\" text-anchor=\"middle\" class=\"tg\">area = ?</text><text x=\"130\" y=\"132\" text-anchor=\"middle\" class=\"ts\">total fencing 40 m</text></svg>",
      "cap": "Name one side x; the fencing fixes the other"
    },
    {
      "type": "why",
      "q": "To find the point on a curve nearest to a given point, we minimise $D^2$ instead of the distance $D$. Why does that give the same point?",
      "hint": "Distances are never negative. On non-negative numbers, if $D_1 \\lt D_2$, what can you say about $D_1^2$ and $D_2^2$?",
      "answer": "For non-negative numbers, squaring keeps the order: $D_1 \\lt D_2$ exactly when $D_1^2 \\lt D_2^2$. So the point that makes $D^2$ smallest also makes $D$ smallest. Working with $D^2$ simply removes the square root, so the derivative is much easier.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"26\" y1=\"131.7\" x2=\"260\" y2=\"131.7\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"150\" x2=\"140\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"146.7\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"146\" y=\"16\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"33.7,31.4 36.3,36.4 39,41.2 41.6,45.9 44.3,50.5 47,54.9 49.6,59.2 52.3,63.4 54.9,67.5 57.6,71.5 60.3,75.3 62.9,79 65.6,82.6 68.2,86 70.9,89.3 73.5,92.5 76.2,95.6 78.9,98.5 81.5,101.4 84.2,104.1 86.8,106.6 89.5,109.1 92.2,111.4 94.8,113.6 97.5,115.6 100.1,117.6 102.8,119.4 105.4,121.1 108.1,122.7 110.8,124.1 113.4,125.4 116.1,126.6 118.7,127.7 121.4,128.6 124.1,129.4 126.7,130.1 129.4,130.7 132,131.1 134.7,131.4 137.3,131.6 140,131.7 142.7,131.6 145.3,131.4 148,131.1 150.6,130.7 153.3,130.1 156,129.4 158.6,128.6 161.3,127.7 163.9,126.6 166.6,125.4 169.2,124.1 171.9,122.7 174.6,121.1 177.2,119.4 179.9,117.6 182.5,115.6 185.2,113.6 187.9,111.4 190.5,109.1 193.2,106.6 195.8,104.1 198.5,101.4 201.1,98.5 203.8,95.6 206.5,92.5 209.1,89.3 211.8,86 214.4,82.6 217.1,79 219.8,75.3 222.4,71.5 225.1,67.5 227.7,63.4 230.4,59.2 233,54.9 235.7,50.5 238.4,45.9 241,41.2 243.7,36.4 246.3,31.4\" class=\"k w3\"/><circle cx=\"140\" cy=\"45.8\" r=\"4\" class=\"dot\"/><line x1=\"140\" y1=\"45.8\" x2=\"184\" y2=\"114.5\" class=\"a d\"/><line x1=\"140\" y1=\"45.8\" x2=\"44.7\" y2=\"51.1\" class=\"a d\"/><circle cx=\"184\" cy=\"114.5\" r=\"4\" class=\"dot\"/><circle cx=\"44.7\" cy=\"51.1\" r=\"4\" class=\"dot\"/><text x=\"146\" y=\"39.8\" text-anchor=\"start\" class=\"tn\">A</text><text x=\"168\" y=\"80.2\" text-anchor=\"start\" class=\"to\">D₁</text><text x=\"92.3\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">D₂</text><text x=\"140\" y=\"166\" text-anchor=\"middle\" class=\"ts\">smaller D goes with smaller D²</text></svg>",
      "cap": "Compare the distances D, and then compare their squares"
    },
    {
      "type": "whatif",
      "q": "A 5 m ladder leans on a wall. Its foot slides away from the wall at a steady 0.5 m/s. What happens to the speed of the top as it gets close to the ground?",
      "hint": "With the foot at distance $x$ and the top at height $y$, $x^2 + y^2 = 25$. Differentiate and solve for $\\dfrac{dy}{dt}$. What happens as $y$ gets small?",
      "answer": "Differentiating gives $x\\dfrac{dx}{dt} + y\\dfrac{dy}{dt} = 0$, so $\\dfrac{dy}{dt} = -\\dfrac{x}{y} \\times 0.5$. At $y = 4$ the top falls at $0.375$ m/s, at $y = 1$ at about $2.45$ m/s, and the speed keeps growing as $y$ gets small. In this model the speed has no upper limit; a real ladder top leaves the wall before that, so the model stops describing it.",
      "fig": "<svg viewBox=\"0 0 260 176\"><line x1=\"40\" y1=\"14\" x2=\"40\" y2=\"150\" class=\"k w3\"/><line x1=\"30\" y1=\"150\" x2=\"240\" y2=\"150\" class=\"k w3\"/><line x1=\"40\" y1=\"50\" x2=\"115\" y2=\"150\" class=\"a w4\"/><text x=\"32\" y=\"104\" text-anchor=\"end\" class=\"tn\">y</text><text x=\"78\" y=\"168\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"84\" y=\"96\" text-anchor=\"start\" class=\"to\">5 m</text><line x1=\"120\" y1=\"138\" x2=\"158\" y2=\"138\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"162\" y=\"142\" text-anchor=\"start\" class=\"to\">0.5 m/s</text><line x1=\"48\" y1=\"56\" x2=\"48\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"54\" y=\"30\" text-anchor=\"start\" class=\"tn\">top: how fast?</text></svg>",
      "cap": "Foot at distance x, top at height y, ladder 5 m"
    }
  ],
  "worked": [
    {
      "title": "Water filling a cone",
      "level": "Board 3 marks",
      "q": "Water flows at 4 m³ per minute into a tank shaped like an inverted cone (vertex down) of height 10 m and top radius 5 m. How fast is the water level rising when the water is 4 m deep?",
      "hard": "The volume depends on two changing lengths, the radius and the depth of the water. You must remove one of them before you differentiate.",
      "steps": [
        {
          "move": "Picture",
          "think": "Draw the cone vertex down. The water is a smaller cone of depth $h$ and surface radius $r$. As water flows in, both $h$ and $r$ grow.",
          "write": "$V = \\dfrac{1}{3}\\pi r^2h$, given $\\dfrac{dV}{dt} = 4$ m³/min, want $\\dfrac{dh}{dt}$ at $h = 4$"
        },
        {
          "move": "Plan",
          "think": "Two variables, $r$ and $h$, but one rate is asked. The water cone has the same shape as the tank, so similar triangles link $r$ and $h$.",
          "write": "$\\dfrac{r}{h} = \\dfrac{5}{10} \\Rightarrow r = \\dfrac{h}{2}$",
          "fig": "<svg viewBox=\"0 0 290 182\"><polygon points=\"40,30 100,30 40,150\" class=\"fs\"/><polygon points=\"40,30 100,30 40,150\" class=\"k\"/><polygon points=\"170,102 194,102 170,150\" class=\"fn\"/><polygon points=\"170,102 194,102 170,150\" class=\"k\"/><text x=\"32\" y=\"94\" text-anchor=\"end\" class=\"tn\">10</text><text x=\"70\" y=\"24\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"162\" y=\"130\" text-anchor=\"end\" class=\"to\">h</text><text x=\"182\" y=\"96\" text-anchor=\"middle\" class=\"to\">r</text><text x=\"84\" y=\"120\" text-anchor=\"start\" class=\"ts\">tank</text><text x=\"198\" y=\"130\" text-anchor=\"start\" class=\"ts\">water</text><text x=\"145\" y=\"174\" text-anchor=\"middle\" class=\"tn\">same shape: r ÷ h = 5 ÷ 10</text></svg>",
          "cap": "The water cone has the same shape as the tank"
        },
        {
          "move": "Do",
          "think": "Substitute for $r$ now, while $h$ is still a variable. Do not put $h = 4$ yet.",
          "write": "$V = \\dfrac{1}{3}\\pi\\left(\\dfrac{h}{2}\\right)^2h = \\dfrac{\\pi h^3}{12}$"
        },
        {
          "move": "Do",
          "think": "Differentiate with respect to $t$. The chain rule brings in $\\dfrac{dh}{dt}$. Now substitute.",
          "write": "$\\dfrac{dV}{dt} = \\dfrac{\\pi h^2}{4}\\dfrac{dh}{dt} \\Rightarrow 4 = \\dfrac{\\pi(16)}{4}\\dfrac{dh}{dt} = 4\\pi\\dfrac{dh}{dt}$, so $\\dfrac{dh}{dt} = \\dfrac{1}{\\pi}$"
        },
        {
          "move": "Check",
          "think": "Units: m³/min divided by m² gives m/min. Size: $\\dfrac{1}{\\pi} \\approx 0.32$ m/min. Near the narrow bottom the level should rise fast and higher up more slowly, and indeed $\\dfrac{dh}{dt} = \\dfrac{16}{\\pi h^2}$ falls as $h$ grows.",
          "write": "$\\dfrac{1}{\\pi} \\approx 0.32$ m/min, positive since the level rises ✓"
        }
      ],
      "answer": "The water level is rising at $\\dfrac{1}{\\pi}$ m/min, about 0.32 m/min, when the water is 4 m deep.",
      "carry": "In a rate question, first find a fixed link between the variables (similar triangles, Pythagoras, a fixed total) and use it to cut down to one variable. Differentiate, and only then substitute the given values.",
      "fig": "<svg viewBox=\"0 0 280 176\"><polygon points=\"126,110 174,110 150,158\" class=\"fn\"/><line x1=\"90\" y1=\"38\" x2=\"150\" y2=\"158\" class=\"k w3\"/><line x1=\"210\" y1=\"38\" x2=\"150\" y2=\"158\" class=\"k w3\"/><line x1=\"90\" y1=\"38\" x2=\"210\" y2=\"38\" class=\"k\"/><line x1=\"126\" y1=\"110\" x2=\"174\" y2=\"110\" class=\"k\"/><line x1=\"150\" y1=\"38\" x2=\"210\" y2=\"38\" class=\"g\"/><text x=\"180\" y=\"32\" text-anchor=\"middle\" class=\"tg\">5 m</text><line x1=\"232\" y1=\"38\" x2=\"232\" y2=\"158\" class=\"k1\"/><line x1=\"227\" y1=\"38\" x2=\"237\" y2=\"38\" class=\"k1\"/><line x1=\"227\" y1=\"158\" x2=\"237\" y2=\"158\" class=\"k1\"/><text x=\"238\" y=\"102\" text-anchor=\"start\" class=\"tn\">10 m</text><line x1=\"150\" y1=\"110\" x2=\"174\" y2=\"110\" class=\"a w3\"/><text x=\"162\" y=\"104\" text-anchor=\"middle\" class=\"to\">r</text><line x1=\"116\" y1=\"110\" x2=\"116\" y2=\"158\" class=\"a\"/><text x=\"108\" y=\"138\" text-anchor=\"end\" class=\"to\">h</text><line x1=\"120\" y1=\"4\" x2=\"120\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"128\" y=\"18\" text-anchor=\"start\" class=\"to\">4 m³/min in</text></svg>",
      "cap": "Water at depth h in a cone tank, vertex down"
    },
    {
      "title": "The best shape for a closed can",
      "level": "Board 5 marks",
      "q": "Show that a closed right circular cylinder of given volume $V$ has the least total surface area when its height equals the diameter of its base.",
      "hard": "There is no number to aim at and two variables, $r$ and $h$. You must decide which variable to keep, and then turn the answer back into a statement about $h$ and $r$.",
      "steps": [
        {
          "move": "Read",
          "think": "Minimise the surface area $S$. The volume is fixed, so it is the condition that links $r$ and $h$. The final line must say $h = 2r$.",
          "write": "$S = 2\\pi r^2 + 2\\pi rh$, $V = \\pi r^2h$ (fixed)"
        },
        {
          "move": "Plan",
          "think": "Which variable to remove? $h = \\dfrac{V}{\\pi r^2}$ is easy, so keep $r$.",
          "write": "$S(r) = 2\\pi r^2 + 2\\pi r \\cdot \\dfrac{V}{\\pi r^2} = 2\\pi r^2 + \\dfrac{2V}{r}$"
        },
        {
          "move": "Reason",
          "think": "Does a minimum even exist? A very thin can (small $r$) makes $\\dfrac{2V}{r}$ huge. A very flat can (large $r$) makes $2\\pi r^2$ huge. So $S$ is large at both extremes and must dip to a least value in between.",
          "fig": "<svg viewBox=\"0 0 290 184\"><polygon points=\"23,26 23,146 23,146.3 23.2,146.6 23.4,146.8 23.8,147.1 24.2,147.4 24.7,147.6 25.4,147.9 26,148.1 26.8,148.3 27.6,148.5 28.5,148.7 29.5,148.8 30.5,148.9 31.6,149.1 32.6,149.1 33.7,149.2 34.9,149.2 36,149.3 37.1,149.2 38.3,149.2 39.4,149.1 40.4,149.1 41.5,148.9 42.5,148.8 43.5,148.7 44.4,148.5 45.2,148.3 46,148.1 46.6,147.9 47.3,147.6 47.8,147.4 48.2,147.1 48.6,146.8 48.8,146.6 49,146.3 49,146 49,26\" class=\"fn\"/><polygon points=\"49,26 48.8,26.6 48.2,27.1 47.3,27.6 46,28.1 44.4,28.5 42.5,28.8 40.4,29.1 38.3,29.2 36,29.3 33.7,29.2 31.6,29.1 29.5,28.8 27.6,28.5 26,28.1 24.7,27.6 23.8,27.1 23.2,26.6 23,26 23.2,25.4 23.8,24.9 24.7,24.4 26,23.9 27.6,23.5 29.5,23.2 31.6,22.9 33.7,22.8 36,22.8 38.3,22.8 40.4,22.9 42.5,23.2 44.4,23.5 46,23.9 47.3,24.4 48.2,24.9 48.8,25.4 49,26\" class=\"fw\"/><polygon points=\"49,26 48.8,26.6 48.2,27.1 47.3,27.6 46,28.1 44.4,28.5 42.5,28.8 40.4,29.1 38.3,29.2 36,29.3 33.7,29.2 31.6,29.1 29.5,28.8 27.6,28.5 26,28.1 24.7,27.6 23.8,27.1 23.2,26.6 23,26 23.2,25.4 23.8,24.9 24.7,24.4 26,23.9 27.6,23.5 29.5,23.2 31.6,22.9 33.7,22.8 36,22.8 38.3,22.8 40.4,22.9 42.5,23.2 44.4,23.5 46,23.9 47.3,24.4 48.2,24.9 48.8,25.4 49,26\" class=\"k\"/><line x1=\"23\" y1=\"26\" x2=\"23\" y2=\"146\" class=\"k\"/><line x1=\"49\" y1=\"26\" x2=\"49\" y2=\"146\" class=\"k\"/><polyline points=\"23,146 23,146.3 23.2,146.6 23.4,146.8 23.8,147.1 24.2,147.4 24.7,147.6 25.4,147.9 26,148.1 26.8,148.3 27.6,148.5 28.5,148.7 29.5,148.8 30.5,148.9 31.6,149.1 32.6,149.1 33.7,149.2 34.9,149.2 36,149.3 37.1,149.2 38.3,149.2 39.4,149.1 40.4,149.1 41.5,148.9 42.5,148.8 43.5,148.7 44.4,148.5 45.2,148.3 46,148.1 46.6,147.9 47.3,147.6 47.8,147.4 48.2,147.1 48.6,146.8 48.8,146.6 49,146.3 49,146\" class=\"k\"/><polygon points=\"102,102 102,146 102.1,146.5 102.3,147 102.7,147.4 103.3,147.9 104.1,148.3 104.9,148.8 106,149.2 107.1,149.5 108.4,149.9 109.9,150.2 111.4,150.5 113,150.8 114.7,151 116.5,151.2 118.3,151.3 120.2,151.4 122.1,151.5 124,151.5 125.9,151.5 127.8,151.4 129.7,151.3 131.5,151.2 133.3,151 135,150.8 136.6,150.5 138.1,150.2 139.6,149.9 140.9,149.5 142,149.2 143.1,148.8 143.9,148.3 144.7,147.9 145.3,147.4 145.7,147 145.9,146.5 146,146 146,102\" class=\"fn\"/><polygon points=\"146,102 145.7,103 144.7,103.9 143.1,104.8 140.9,105.5 138.1,106.2 135,106.8 131.5,107.2 127.8,107.4 124,107.5 120.2,107.4 116.5,107.2 113,106.8 109.9,106.2 107.1,105.5 104.9,104.8 103.3,103.9 102.3,103 102,102 102.3,101 103.3,100.1 104.9,99.3 107.1,98.5 109.9,97.8 113,97.2 116.5,96.8 120.2,96.6 124,96.5 127.8,96.6 131.5,96.8 135,97.2 138.1,97.8 140.9,98.5 143.1,99.3 144.7,100.1 145.7,101 146,102\" class=\"fw\"/><polygon points=\"146,102 145.7,103 144.7,103.9 143.1,104.8 140.9,105.5 138.1,106.2 135,106.8 131.5,107.2 127.8,107.4 124,107.5 120.2,107.4 116.5,107.2 113,106.8 109.9,106.2 107.1,105.5 104.9,104.8 103.3,103.9 102.3,103 102,102 102.3,101 103.3,100.1 104.9,99.3 107.1,98.5 109.9,97.8 113,97.2 116.5,96.8 120.2,96.6 124,96.5 127.8,96.6 131.5,96.8 135,97.2 138.1,97.8 140.9,98.5 143.1,99.3 144.7,100.1 145.7,101 146,102\" class=\"k\"/><line x1=\"102\" y1=\"102\" x2=\"102\" y2=\"146\" class=\"k\"/><line x1=\"146\" y1=\"102\" x2=\"146\" y2=\"146\" class=\"k\"/><polyline points=\"102,146 102.1,146.5 102.3,147 102.7,147.4 103.3,147.9 104.1,148.3 104.9,148.8 106,149.2 107.1,149.5 108.4,149.9 109.9,150.2 111.4,150.5 113,150.8 114.7,151 116.5,151.2 118.3,151.3 120.2,151.4 122.1,151.5 124,151.5 125.9,151.5 127.8,151.4 129.7,151.3 131.5,151.2 133.3,151 135,150.8 136.6,150.5 138.1,150.2 139.6,149.9 140.9,149.5 142,149.2 143.1,148.8 143.9,148.3 144.7,147.9 145.3,147.4 145.7,147 145.9,146.5 146,146\" class=\"k\"/><polygon points=\"185,135 185,146 185.2,147 185.7,148 186.5,148.9 187.7,149.8 189.2,150.8 191,151.6 193.1,152.5 195.5,153.2 198.2,154 201.1,154.6 204.2,155.2 207.5,155.7 211,156.2 214.6,156.6 218.4,156.9 222.2,157.1 226.1,157.2 230,157.3 233.9,157.2 237.8,157.1 241.6,156.9 245.4,156.6 249,156.2 252.5,155.7 255.8,155.2 258.9,154.6 261.8,154 264.5,153.2 266.9,152.5 269,151.6 270.8,150.8 272.3,149.8 273.5,148.9 274.3,148 274.8,147 275,146 275,135\" class=\"fn\"/><polygon points=\"275,135 274.3,137 272.3,138.8 269,140.6 264.5,142.2 258.9,143.6 252.5,144.7 245.4,145.6 237.8,146.1 230,146.3 222.2,146.1 214.6,145.6 207.5,144.7 201.1,143.6 195.5,142.2 191,140.6 187.7,138.8 185.7,137 185,135 185.7,133 187.7,131.2 191,129.4 195.5,127.8 201.1,126.4 207.5,125.3 214.6,124.4 222.2,123.9 230,123.8 237.8,123.9 245.4,124.4 252.5,125.3 258.9,126.4 264.5,127.8 269,129.4 272.3,131.2 274.3,133 275,135\" class=\"fw\"/><polygon points=\"275,135 274.3,137 272.3,138.8 269,140.6 264.5,142.2 258.9,143.6 252.5,144.7 245.4,145.6 237.8,146.1 230,146.3 222.2,146.1 214.6,145.6 207.5,144.7 201.1,143.6 195.5,142.2 191,140.6 187.7,138.8 185.7,137 185,135 185.7,133 187.7,131.2 191,129.4 195.5,127.8 201.1,126.4 207.5,125.3 214.6,124.4 222.2,123.9 230,123.8 237.8,123.9 245.4,124.4 252.5,125.3 258.9,126.4 264.5,127.8 269,129.4 272.3,131.2 274.3,133 275,135\" class=\"k\"/><line x1=\"185\" y1=\"135\" x2=\"185\" y2=\"146\" class=\"k\"/><line x1=\"275\" y1=\"135\" x2=\"275\" y2=\"146\" class=\"k\"/><polyline points=\"185,146 185.2,147 185.7,148 186.5,148.9 187.7,149.8 189.2,150.8 191,151.6 193.1,152.5 195.5,153.2 198.2,154 201.1,154.6 204.2,155.2 207.5,155.7 211,156.2 214.6,156.6 218.4,156.9 222.2,157.1 226.1,157.2 230,157.3 233.9,157.2 237.8,157.1 241.6,156.9 245.4,156.6 249,156.2 252.5,155.7 255.8,155.2 258.9,154.6 261.8,154 264.5,153.2 266.9,152.5 269,151.6 270.8,150.8 272.3,149.8 273.5,148.9 274.3,148 274.8,147 275,146\" class=\"k\"/><text x=\"36\" y=\"176\" text-anchor=\"middle\" class=\"ts\">very thin</text><text x=\"124\" y=\"176\" text-anchor=\"middle\" class=\"tg\">in between</text><text x=\"230\" y=\"176\" text-anchor=\"middle\" class=\"ts\">very flat</text><text x=\"36\" y=\"14\" text-anchor=\"middle\" class=\"to\">tall side</text><text x=\"230\" y=\"112\" text-anchor=\"middle\" class=\"to\">huge lids</text><text x=\"124\" y=\"82\" text-anchor=\"middle\" class=\"tg\">?</text></svg>",
          "cap": "Too thin or too flat both waste metal"
        },
        {
          "move": "Do",
          "think": "Set the derivative to zero, and keep $V$ as a symbol.",
          "write": "$S'(r) = 4\\pi r - \\dfrac{2V}{r^2} = 0 \\Rightarrow V = 2\\pi r^3$"
        },
        {
          "move": "Do",
          "think": "Turn this into the statement asked. Substitute $V = \\pi r^2h$.",
          "write": "$\\pi r^2h = 2\\pi r^3 \\Rightarrow h = 2r$, the diameter",
          "fig": "<svg viewBox=\"0 0 290 170\"><polygon points=\"74,68 74,140 74.1,140.8 74.5,141.6 75.2,142.3 76.2,143.1 77.4,143.8 78.8,144.5 80.5,145.2 82.4,145.8 84.5,146.4 86.9,146.9 89.4,147.4 92,147.8 94.8,148.2 97.7,148.5 100.7,148.7 103.7,148.9 106.9,149 110,149 113.1,149 116.3,148.9 119.3,148.7 122.3,148.5 125.2,148.2 128,147.8 130.6,147.4 133.1,146.9 135.5,146.4 137.6,145.8 139.5,145.2 141.2,144.5 142.6,143.8 143.8,143.1 144.8,142.3 145.5,141.6 145.9,140.8 146,140 146,68\" class=\"fn\"/><polygon points=\"146,68 145.5,69.6 143.8,71.1 141.2,72.5 137.6,73.8 133.1,74.9 128,75.8 122.3,76.5 116.3,76.9 110,77 103.7,76.9 97.7,76.5 92,75.8 86.9,74.9 82.4,73.8 78.8,72.5 76.2,71.1 74.5,69.6 74,68 74.5,66.4 76.2,64.9 78.8,63.5 82.4,62.2 86.9,61.1 92,60.2 97.7,59.5 103.7,59.1 110,59 116.3,59.1 122.3,59.5 128,60.2 133.1,61.1 137.6,62.2 141.2,63.5 143.8,64.9 145.5,66.4 146,68\" class=\"fw\"/><polygon points=\"146,68 145.5,69.6 143.8,71.1 141.2,72.5 137.6,73.8 133.1,74.9 128,75.8 122.3,76.5 116.3,76.9 110,77 103.7,76.9 97.7,76.5 92,75.8 86.9,74.9 82.4,73.8 78.8,72.5 76.2,71.1 74.5,69.6 74,68 74.5,66.4 76.2,64.9 78.8,63.5 82.4,62.2 86.9,61.1 92,60.2 97.7,59.5 103.7,59.1 110,59 116.3,59.1 122.3,59.5 128,60.2 133.1,61.1 137.6,62.2 141.2,63.5 143.8,64.9 145.5,66.4 146,68\" class=\"k\"/><line x1=\"74\" y1=\"68\" x2=\"74\" y2=\"140\" class=\"k\"/><line x1=\"146\" y1=\"68\" x2=\"146\" y2=\"140\" class=\"k\"/><polyline points=\"74,140 74.1,140.8 74.5,141.6 75.2,142.3 76.2,143.1 77.4,143.8 78.8,144.5 80.5,145.2 82.4,145.8 84.5,146.4 86.9,146.9 89.4,147.4 92,147.8 94.8,148.2 97.7,148.5 100.7,148.7 103.7,148.9 106.9,149 110,149 113.1,149 116.3,148.9 119.3,148.7 122.3,148.5 125.2,148.2 128,147.8 130.6,147.4 133.1,146.9 135.5,146.4 137.6,145.8 139.5,145.2 141.2,144.5 142.6,143.8 143.8,143.1 144.8,142.3 145.5,141.6 145.9,140.8 146,140\" class=\"k\"/><line x1=\"74\" y1=\"68\" x2=\"146\" y2=\"68\" class=\"g w3\"/><text x=\"110\" y=\"46\" text-anchor=\"middle\" class=\"tg\">diameter 2r</text><line x1=\"164\" y1=\"68\" x2=\"164\" y2=\"140\" class=\"k1\"/><line x1=\"159\" y1=\"68\" x2=\"169\" y2=\"68\" class=\"k1\"/><line x1=\"159\" y1=\"140\" x2=\"169\" y2=\"140\" class=\"k1\"/><text x=\"170\" y=\"108\" text-anchor=\"start\" class=\"tg\">h = 2r</text><text x=\"145\" y=\"166\" text-anchor=\"middle\" class=\"ts\">the best can is as tall as it is wide</text></svg>",
          "cap": "The least area comes when h = 2r"
        },
        {
          "move": "Check",
          "think": "Second derivative test: is it a minimum? $S''(r) = 4\\pi + \\dfrac{4V}{r^3}$, which is positive for every $r \\gt 0$. Also a numerical test with $V = 100$ gives the least area at $r \\approx 2.52$, $h \\approx 5.03$, which is $2r$.",
          "write": "$S''(r) = 4\\pi + \\dfrac{4V}{r^3} \\gt 0$, so minimum ✓"
        }
      ],
      "answer": "$S'(r) = 0$ gives $V = 2\\pi r^3$, that is $h = 2r$, and $S''(r) \\gt 0$ confirms a minimum. So the total surface area is least when the height equals the diameter.",
      "carry": "In a show-that optimisation, keep the fixed quantity as a letter, remove one variable, find where the derivative is zero, test it, and translate the result back into the exact words of the question.",
      "fig": "<svg viewBox=\"0 0 290 166\"><polygon points=\"58,44 58,140 58.2,140.9 58.6,141.8 59.4,142.7 60.5,143.6 61.9,144.4 63.6,145.3 65.6,146 67.8,146.7 70.3,147.4 73,148 75.9,148.6 79,149.1 82.3,149.5 85.6,149.9 89.1,150.1 92.7,150.3 96.3,150.5 100,150.5 103.7,150.5 107.3,150.3 110.9,150.1 114.4,149.9 117.7,149.5 121,149.1 124.1,148.6 127,148 129.7,147.4 132.2,146.7 134.4,146 136.4,145.3 138.1,144.4 139.5,143.6 140.6,142.7 141.4,141.8 141.8,140.9 142,140 142,44\" class=\"fn\"/><polygon points=\"142,44 141.4,45.8 139.5,47.6 136.4,49.3 132.2,50.7 127,52 121,53.1 114.4,53.9 107.3,54.3 100,54.5 92.7,54.3 85.6,53.9 79,53.1 73,52 67.8,50.7 63.6,49.3 60.5,47.6 58.6,45.8 58,44 58.6,42.2 60.5,40.4 63.6,38.8 67.8,37.3 73,36 79,34.9 85.6,34.1 92.7,33.7 100,33.5 107.3,33.7 114.4,34.1 121,34.9 127,36 132.2,37.3 136.4,38.8 139.5,40.4 141.4,42.2 142,44\" class=\"fw\"/><polygon points=\"142,44 141.4,45.8 139.5,47.6 136.4,49.3 132.2,50.7 127,52 121,53.1 114.4,53.9 107.3,54.3 100,54.5 92.7,54.3 85.6,53.9 79,53.1 73,52 67.8,50.7 63.6,49.3 60.5,47.6 58.6,45.8 58,44 58.6,42.2 60.5,40.4 63.6,38.8 67.8,37.3 73,36 79,34.9 85.6,34.1 92.7,33.7 100,33.5 107.3,33.7 114.4,34.1 121,34.9 127,36 132.2,37.3 136.4,38.8 139.5,40.4 141.4,42.2 142,44\" class=\"k\"/><line x1=\"58\" y1=\"44\" x2=\"58\" y2=\"140\" class=\"k\"/><line x1=\"142\" y1=\"44\" x2=\"142\" y2=\"140\" class=\"k\"/><polyline points=\"58,140 58.2,140.9 58.6,141.8 59.4,142.7 60.5,143.6 61.9,144.4 63.6,145.3 65.6,146 67.8,146.7 70.3,147.4 73,148 75.9,148.6 79,149.1 82.3,149.5 85.6,149.9 89.1,150.1 92.7,150.3 96.3,150.5 100,150.5 103.7,150.5 107.3,150.3 110.9,150.1 114.4,149.9 117.7,149.5 121,149.1 124.1,148.6 127,148 129.7,147.4 132.2,146.7 134.4,146 136.4,145.3 138.1,144.4 139.5,143.6 140.6,142.7 141.4,141.8 141.8,140.9 142,140\" class=\"k\"/><line x1=\"100\" y1=\"44\" x2=\"142\" y2=\"44\" class=\"k1\"/><circle cx=\"100\" cy=\"44\" r=\"2.5\" class=\"dot\"/><text x=\"121\" y=\"30\" text-anchor=\"middle\" class=\"to\">r</text><line x1=\"160\" y1=\"44\" x2=\"160\" y2=\"140\" class=\"k1\"/><line x1=\"155\" y1=\"44\" x2=\"165\" y2=\"44\" class=\"k1\"/><line x1=\"155\" y1=\"140\" x2=\"165\" y2=\"140\" class=\"k1\"/><text x=\"166\" y=\"96\" text-anchor=\"start\" class=\"to\">h</text><rect x=\"184\" y=\"62\" width=\"100\" height=\"50\" rx=\"8\" class=\"fn\"/><rect x=\"184\" y=\"62\" width=\"100\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"234\" y=\"83\" text-anchor=\"middle\" class=\"tn\">V fixed</text><text x=\"234\" y=\"99\" text-anchor=\"middle\" class=\"ts\">S = 2πr² + 2πrh</text></svg>",
      "cap": "A closed can: fixed volume, surface area to be least"
    },
    {
      "title": "Greatest and least values on an interval",
      "level": "Board 3 marks",
      "q": "Find the intervals in which $f(x) = 2x^3 - 9x^2 + 12x + 5$ is increasing or decreasing on $[0, 3]$, and find its absolute maximum and minimum values there.",
      "hard": "There is a local maximum and a local minimum inside the interval, and it is tempting to report them. The absolute values here come from the endpoints.",
      "steps": [
        {
          "move": "Read",
          "think": "Two jobs: the sign of $f'$ on each piece, and then the largest and smallest values of $f$ on the closed interval.",
          "write": "$f'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2)$"
        },
        {
          "move": "Picture",
          "think": "Mark 1 and 2 on the number line from 0 to 3, and test one value in each piece: $x = 0.5$ gives $+$, $x = 1.5$ gives $-$, $x = 2.5$ gives $+$.",
          "write": "Increasing on $[0, 1]$ and $[2, 3]$; decreasing on $[1, 2]$",
          "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"20\" y1=\"64\" x2=\"270\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"59\" x2=\"110\" y2=\"69\" class=\"k\"/><text x=\"110\" y=\"82\" text-anchor=\"middle\" class=\"tn\">1</text><line x1=\"180\" y1=\"59\" x2=\"180\" y2=\"69\" class=\"k\"/><text x=\"180\" y=\"82\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"65\" y=\"55\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"145\" y=\"55\" text-anchor=\"middle\" class=\"tr\">−</text><text x=\"225\" y=\"55\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"20\" y=\"42\" text-anchor=\"start\" class=\"ts\">f′(x) = 6(x − 1)(x − 2)</text><line x1=\"40\" y1=\"60\" x2=\"40\" y2=\"68\" class=\"k1\"/><line x1=\"250\" y1=\"60\" x2=\"250\" y2=\"68\" class=\"k1\"/><text x=\"40\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"250\" y=\"82\" text-anchor=\"middle\" class=\"ts\">3</text><text x=\"75\" y=\"106\" text-anchor=\"middle\" class=\"tg\">rising</text><text x=\"145\" y=\"106\" text-anchor=\"middle\" class=\"tr\">falling</text><text x=\"215\" y=\"106\" text-anchor=\"middle\" class=\"tg\">rising</text></svg>",
          "cap": "Sign chart of f′ on the interval"
        },
        {
          "move": "Reason",
          "think": "The sign changes $+$ to $-$ at 1 (local maximum) and $-$ to $+$ at 2 (local minimum). But for absolute values I must also look at the endpoints 0 and 3.",
          "write": "Candidates: $x = 0, 1, 2, 3$"
        },
        {
          "move": "Do",
          "think": "Compute each value term by term to avoid slips.",
          "write": "$f(0) = 5$, $f(1) = 2 - 9 + 12 + 5 = 10$, $f(2) = 16 - 36 + 24 + 5 = 9$, $f(3) = 54 - 81 + 36 + 5 = 14$"
        },
        {
          "move": "Check",
          "think": "Does the list fit the sign chart? The values rise from 5 to 10, fall to 9, then rise to 14. Yes. The largest is at the right end and the smallest at the left end.",
          "write": "Absolute maximum 14 at $x = 3$; absolute minimum 5 at $x = 0$ ✓",
          "fig": "<svg viewBox=\"0 0 290 176\"><line x1=\"36\" y1=\"144\" x2=\"260\" y2=\"144\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"148\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"159\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"46\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"40,106.5 42.4,103.2 44.8,100.1 47.2,97.2 49.5,94.5 51.9,91.9 54.3,89.5 56.7,87.3 59.1,85.2 61.5,83.2 63.9,81.5 66.3,79.8 68.6,78.3 71,76.9 73.4,75.7 75.8,74.6 78.2,73.6 80.6,72.7 83,71.9 85.3,71.2 87.7,70.6 90.1,70.2 92.5,69.8 94.9,69.5 97.3,69.2 99.7,69.1 102,69 104.4,69 106.8,69.1 109.2,69.2 111.6,69.3 114,69.5 116.4,69.8 118.8,70.1 121.1,70.4 123.5,70.7 125.9,71.1 128.3,71.5 130.7,71.9 133.1,72.3 135.5,72.8 137.8,73.2 140.2,73.6 142.6,74 145,74.4 147.4,74.8 149.8,75.1 152.2,75.4 154.5,75.7 156.9,76 159.3,76.2 161.7,76.3 164.1,76.4 166.5,76.5 168.9,76.5 171.3,76.4 173.6,76.3 176,76 178.4,75.7 180.8,75.3 183.2,74.9 185.6,74.3 188,73.6 190.3,72.8 192.7,71.9 195.1,70.9 197.5,69.8 199.9,68.6 202.3,67.2 204.7,65.7 207,64 209.4,62.3 211.8,60.3 214.2,58.2 216.6,56 219,53.6 221.4,51 223.8,48.3 226.1,45.4 228.5,42.3 230.9,39\" class=\"k w3\"/><circle cx=\"40\" cy=\"106.5\" r=\"4\" class=\"dot\"/><circle cx=\"103.6\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"167.3\" cy=\"76.5\" r=\"4\" class=\"dot\"/><circle cx=\"230.9\" cy=\"39\" r=\"4\" class=\"dot\"/><line x1=\"103.6\" y1=\"141\" x2=\"103.6\" y2=\"147\" class=\"k1\"/><text x=\"103.6\" y=\"159\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"167.3\" y1=\"141\" x2=\"167.3\" y2=\"147\" class=\"k1\"/><text x=\"167.3\" y=\"159\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"230.9\" y1=\"141\" x2=\"230.9\" y2=\"147\" class=\"k1\"/><text x=\"230.9\" y=\"159\" text-anchor=\"middle\" class=\"ts\">3</text><text x=\"48\" y=\"122.5\" text-anchor=\"start\" class=\"tr\">5: least</text><text x=\"103.6\" y=\"59\" text-anchor=\"middle\" class=\"tn\">10</text><text x=\"167.3\" y=\"94.5\" text-anchor=\"middle\" class=\"tn\">9</text><text x=\"220.9\" y=\"43\" text-anchor=\"end\" class=\"tg\">14: greatest</text></svg>",
          "cap": "The values fit the sign chart: up, down, up"
        }
      ],
      "answer": "Increasing on $[0, 1]$ and $[2, 3]$, decreasing on $[1, 2]$. Absolute maximum value 14 at $x = 3$ and absolute minimum value 5 at $x = 0$ (the local maximum 10 and local minimum 9 are not absolute).",
      "carry": "On a closed interval, list the critical points inside it and both endpoints, and compare the values. A local maximum is a hilltop, not necessarily the highest point of the whole stretch.",
      "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"20\" y1=\"66\" x2=\"270\" y2=\"66\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"66\" x2=\"250\" y2=\"66\" class=\"k w3\"/><circle cx=\"40\" cy=\"66\" r=\"4.5\" class=\"dot\"/><circle cx=\"250\" cy=\"66\" r=\"4.5\" class=\"dot\"/><text x=\"40\" y=\"88\" text-anchor=\"middle\" class=\"tn\">0</text><text x=\"250\" y=\"88\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"145\" y=\"24\" text-anchor=\"middle\" class=\"tn\">f(x) = 2x³ − 9x² + 12x + 5</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"ts\">closed interval: the ends count too</text></svg>",
      "cap": "A cubic on the closed interval from 0 to 3"
    }
  ],
  "stuck": [
    {
      "move": "Draw and label the figure",
      "how": "Draw the shape, mark every length that changes with a letter and every fixed length with its number. The link between the letters is usually visible in the picture.",
      "eg": "In the cone tank, the side view shows two similar triangles, which give $r = \\dfrac{h}{2}$.",
      "fig": "<svg viewBox=\"0 0 260 170\"><line x1=\"70\" y1=\"30\" x2=\"130\" y2=\"150\" class=\"k w3\"/><line x1=\"190\" y1=\"30\" x2=\"130\" y2=\"150\" class=\"k w3\"/><line x1=\"70\" y1=\"30\" x2=\"190\" y2=\"30\" class=\"k\"/><line x1=\"130\" y1=\"30\" x2=\"130\" y2=\"150\" class=\"k1\"/><polygon points=\"130,102 154,102 130,150\" class=\"fn\"/><line x1=\"130\" y1=\"102\" x2=\"154\" y2=\"102\" class=\"a w3\"/><text x=\"160\" y=\"24\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"124\" y=\"74\" text-anchor=\"end\" class=\"tn\">10</text><text x=\"142\" y=\"96\" text-anchor=\"middle\" class=\"to\">r</text><text x=\"150\" y=\"142\" text-anchor=\"start\" class=\"to\">h</text><text x=\"130\" y=\"166\" text-anchor=\"middle\" class=\"tn\">r ÷ h = 5 ÷ 10</text></svg>",
      "cap": "The water cone and the tank are similar triangles"
    },
    {
      "move": "Draw a sign chart",
      "how": "Factorise $f'(x)$, mark its zeros on a number line, and test one value in each piece. The chart answers increasing, decreasing, maximum and minimum questions together.",
      "eg": "For $f'(x) = 6(x - 1)(x - 2)$: $+$, then $-$, then $+$, so a maximum at 1 and a minimum at 2.",
      "fig": "<svg viewBox=\"0 0 280 120\"><line x1=\"20\" y1=\"58\" x2=\"262\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"100\" y1=\"53\" x2=\"100\" y2=\"63\" class=\"k\"/><text x=\"100\" y=\"76\" text-anchor=\"middle\" class=\"tn\">1</text><line x1=\"180\" y1=\"53\" x2=\"180\" y2=\"63\" class=\"k\"/><text x=\"180\" y=\"76\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"60\" y=\"49\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"140\" y=\"49\" text-anchor=\"middle\" class=\"tr\">−</text><text x=\"221\" y=\"49\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"20\" y=\"36\" text-anchor=\"start\" class=\"ts\">f′(x) = 6(x − 1)(x − 2)</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" class=\"tg\">max</text><text x=\"180\" y=\"100\" text-anchor=\"middle\" class=\"tr\">min</text><text x=\"140\" y=\"116\" text-anchor=\"middle\" class=\"ts\">test x = 0, 1.5, 3</text></svg>",
      "cap": "Signs + − + : a maximum at 1, a minimum at 2"
    },
    {
      "move": "Try an extreme case",
      "how": "Push the variable to its smallest and largest possible values. If the quantity is huge (or zero) at both ends, the best value must lie in between.",
      "eg": "A can of fixed volume: very thin needs a very tall side, very flat needs huge lids. Both use lots of metal, so there is a best can in between.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"36\" y1=\"136\" x2=\"260\" y2=\"136\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"151\" text-anchor=\"end\" class=\"ts\">r</text><text x=\"46\" y=\"18\" text-anchor=\"start\" class=\"ts\">S</text><polyline points=\"54.1,34.3 56.5,42.8 58.8,50.3 61.2,57 63.5,62.9 65.9,68.1 68.2,72.8 70.6,77 72.9,80.8 75.3,84.2 77.6,87.2 80,89.9 82.3,92.4 84.7,94.5 87,96.5 89.3,98.2 91.7,99.7 94,101.1 96.4,102.2 98.7,103.2 101.1,104.1 103.4,104.8 105.8,105.4 108.1,105.9 110.5,106.3 112.8,106.5 115.2,106.6 117.5,106.7 119.9,106.6 122.2,106.5 124.6,106.3 126.9,105.9 129.2,105.5 131.6,105.1 133.9,104.5 136.3,103.9 138.6,103.2 141,102.5 143.3,101.6 145.7,100.8 148,99.8 150.4,98.8 152.7,97.7 155.1,96.6 157.4,95.4 159.8,94.2 162.1,92.9 164.5,91.6 166.8,90.2 169.2,88.7 171.5,87.2 173.8,85.7 176.2,84.1 178.5,82.5 180.9,80.8 183.2,79 185.6,77.3 187.9,75.4 190.3,73.6 192.6,71.7 195,69.7 197.3,67.7 199.7,65.7 202,63.6 204.4,61.4 206.7,59.3 209.1,57.1 211.4,54.8 213.8,52.5 216.1,50.2 218.4,47.8 220.8,45.4 223.1,42.9 225.5,40.5 227.8,37.9 230.2,35.4 232.5,32.8 234.9,30.1 237.2,27.4 239.6,24.7 241.9,21.9\" class=\"k w3\"/><circle cx=\"117.3\" cy=\"106.7\" r=\"4\" class=\"dot\"/><text x=\"66.2\" y=\"46.4\" text-anchor=\"start\" class=\"ts\">thin can</text><text x=\"201.5\" y=\"91.2\" text-anchor=\"middle\" class=\"ts\">flat can</text><text x=\"117.3\" y=\"126.7\" text-anchor=\"middle\" class=\"tg\">best can</text></svg>",
      "cap": "S is huge at both ends, so the least S is in between"
    },
    {
      "move": "Use symmetry",
      "how": "If the two variables play the same role in the question, the best answer often makes them equal. Guess it, then prove it.",
      "eg": "Fixed perimeter: length and width play the same role, so guess the square, then prove it with $A = x(20 - x)$.",
      "fig": "<svg viewBox=\"0 0 280 140\"><rect x=\"14\" y=\"34\" width=\"108\" height=\"72\" class=\"fs\"/><rect x=\"14\" y=\"34\" width=\"108\" height=\"72\" class=\"k\"/><rect x=\"160\" y=\"24\" width=\"90\" height=\"90\" class=\"fg\"/><rect x=\"160\" y=\"24\" width=\"90\" height=\"90\" class=\"k\"/><text x=\"68\" y=\"28\" text-anchor=\"middle\" class=\"tn\">12</text><text x=\"128\" y=\"74\" text-anchor=\"start\" class=\"tn\">8</text><text x=\"205\" y=\"18\" text-anchor=\"middle\" class=\"tn\">10</text><text x=\"256\" y=\"73\" text-anchor=\"start\" class=\"tn\">10</text><text x=\"68\" y=\"74\" text-anchor=\"middle\" class=\"t\">A = 96</text><text x=\"205\" y=\"73\" text-anchor=\"middle\" class=\"tg\">A = 100</text><text x=\"140\" y=\"132\" text-anchor=\"middle\" class=\"ts\">A = x(20 − x) is greatest at x = 10</text></svg>",
      "cap": "Same perimeter 40 m: the square wins"
    },
    {
      "move": "Work backwards from the result",
      "how": "In a show-that question, write the statement you need in symbols, and keep it in view while you differentiate.",
      "eg": "Height equals diameter means $h = 2r$, so after $S'(r) = 0$ gives $V = 2\\pi r^3$, replace $V$ by $\\pi r^2h$ to reach it.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"40\" y=\"8\" width=\"210\" height=\"30\" rx=\"8\" class=\"fn\"/><rect x=\"40\" y=\"8\" width=\"210\" height=\"30\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"27\" text-anchor=\"middle\" class=\"tn\">S′(r) = 0 gives V = 2πr³</text><line x1=\"145\" y1=\"40\" x2=\"145\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"40\" y=\"62\" width=\"210\" height=\"30\" rx=\"8\" class=\"fn\"/><rect x=\"40\" y=\"62\" width=\"210\" height=\"30\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"81\" text-anchor=\"middle\" class=\"tn\">put V = πr²h: πr²h = 2πr³</text><line x1=\"145\" y1=\"94\" x2=\"145\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"40\" y=\"116\" width=\"210\" height=\"34\" rx=\"8\" class=\"fg\"/><rect x=\"40\" y=\"116\" width=\"210\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"137\" text-anchor=\"middle\" class=\"tg\">target: h = 2r</text></svg>",
      "cap": "Keep the target h = 2r in view while you work"
    },
    {
      "move": "Change the variable",
      "how": "A different variable can make the function much easier to differentiate: an angle instead of a length, or $D^2$ instead of $D$.",
      "eg": "For the point of $x^2 = 2y$ nearest to $(0, 5)$, minimise $D^2 = 2y + (y - 5)^2$: its derivative $2 + 2(y - 5) = 0$ gives $y = 4$.",
      "fig": "<svg viewBox=\"0 0 280 172\"><line x1=\"26\" y1=\"137.3\" x2=\"260\" y2=\"137.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"150\" x2=\"140\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"152.3\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"146\" y=\"16\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"41,24.1 43.5,29.7 46,35.1 48.4,40.4 50.9,45.6 53.4,50.6 55.9,55.5 58.3,60.2 60.8,64.8 63.3,69.3 65.8,73.6 68.2,77.8 70.7,81.8 73.2,85.7 75.7,89.5 78.1,93.1 80.6,96.5 83.1,99.9 85.5,103 88,106.1 90.5,109 93,111.7 95.5,114.4 97.9,116.8 100.4,119.2 102.9,121.4 105.4,123.4 107.8,125.3 110.3,127.1 112.8,128.7 115.3,130.2 117.7,131.5 120.2,132.7 122.7,133.8 125.2,134.7 127.6,135.5 130.1,136.1 132.6,136.6 135.1,137 137.5,137.2 140,137.3 142.5,137.2 145,137 147.4,136.6 149.9,136.1 152.4,135.5 154.8,134.7 157.3,133.8 159.8,132.7 162.3,131.5 164.8,130.2 167.2,128.7 169.7,127.1 172.2,125.3 174.7,123.4 177.1,121.4 179.6,119.2 182.1,116.8 184.6,114.4 187,111.7 189.5,109 192,106.1 194.5,103 196.9,99.9 199.4,96.5 201.9,93.1 204.4,89.5 206.8,85.7 209.3,81.8 211.8,77.8 214.2,73.6 216.7,69.3 219.2,64.8 221.7,60.2 224.2,55.5 226.6,50.6 229.1,45.6 231.6,40.4 234.1,35.1 236.5,29.7 239,24.1\" class=\"k w3\"/><line x1=\"140\" y1=\"49.9\" x2=\"217.8\" y2=\"67.4\" class=\"a d\"/><line x1=\"140\" y1=\"49.9\" x2=\"62.2\" y2=\"67.4\" class=\"a d\"/><circle cx=\"140\" cy=\"49.9\" r=\"4\" class=\"dot\"/><circle cx=\"217.8\" cy=\"67.4\" r=\"4\" class=\"dot\"/><circle cx=\"62.2\" cy=\"67.4\" r=\"4\" class=\"dot\"/><text x=\"148\" y=\"41.9\" text-anchor=\"start\" class=\"tn\">A(0, 5)</text><text x=\"225.8\" y=\"71.4\" text-anchor=\"start\" class=\"to\">y = 4</text><text x=\"53\" y=\"30.1\" text-anchor=\"start\" class=\"tn\">x² = 2y</text></svg>",
      "cap": "Nearest points of x² = 2y to A(0, 5)"
    }
  ],
  "checks": [
    "A quantity that is decreasing (melting, leaking, sliding down) has a negative rate. Keep the minus sign.",
    "Units: a rate of area is in cm²/s, a rate of volume in cm³/s, never cm/s.",
    "Reject any root that gives a zero or negative length, and state the answer that was asked for, with units.",
    "On a closed interval, the absolute maximum or minimum can be at an endpoint. Always compute the endpoint values."
  ],
  "life": {
    "examples": [
      {
        "title": "The largest open box",
        "q": "A square sheet of card of side 18 cm has equal squares of side $x$ cut from its corners, and the sides are folded up to make an open box. Find $x$ for the largest volume.",
        "life": "Cardboard trays and sweet boxes are made by cutting out the corners of a flat sheet and folding the sides up. A small cut gives a very shallow box, and a big cut leaves almost no base.",
        "solve": "The real thing says: a tiny cut and a huge cut both give almost no volume, so the best cut lies in between. Prove it: $V = x(18 - 2x)^2$ for $0 \\lt x \\lt 9$. Then $V'(x) = (18 - 2x)^2 - 4x(18 - 2x) = (18 - 2x)(18 - 6x)$, which is zero inside the interval only at $x = 3$. $V'$ changes from $+$ to $-$ there, so the volume is greatest when $x = 3$ cm, and it is $3 \\times 12^2 = 432$ cm³.",
        "cap": "Cut squares of side x from the corners, then fold up the sides",
        "fig": "<svg viewBox=\"0 0 290 176\"><rect x=\"20\" y=\"22\" width=\"126\" height=\"126\" class=\"fs\"/><rect x=\"20\" y=\"22\" width=\"126\" height=\"126\" class=\"k\"/><rect x=\"20\" y=\"22\" width=\"21\" height=\"21\" class=\"fo\"/><rect x=\"20\" y=\"22\" width=\"21\" height=\"21\" class=\"a\"/><rect x=\"125\" y=\"22\" width=\"21\" height=\"21\" class=\"fo\"/><rect x=\"125\" y=\"22\" width=\"21\" height=\"21\" class=\"a\"/><rect x=\"20\" y=\"127\" width=\"21\" height=\"21\" class=\"fo\"/><rect x=\"20\" y=\"127\" width=\"21\" height=\"21\" class=\"a\"/><rect x=\"125\" y=\"127\" width=\"21\" height=\"21\" class=\"fo\"/><rect x=\"125\" y=\"127\" width=\"21\" height=\"21\" class=\"a\"/><rect x=\"41\" y=\"43\" width=\"84\" height=\"84\" class=\"m d\"/><text x=\"83\" y=\"16\" text-anchor=\"middle\" class=\"tn\">18 cm</text><text x=\"30.5\" y=\"37\" text-anchor=\"middle\" class=\"to\">x</text><text x=\"83\" y=\"90\" text-anchor=\"middle\" class=\"tn\">18 − 2x</text><line x1=\"152\" y1=\"85\" x2=\"176\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><polygon points=\"184,84 206,64 280,64 258,84\" class=\"fw\"/><polygon points=\"184,84 206,64 280,64 258,84\" class=\"k1\"/><rect x=\"184\" y=\"84\" width=\"74\" height=\"30\" class=\"fs\"/><rect x=\"184\" y=\"84\" width=\"74\" height=\"30\" class=\"k\"/><polygon points=\"258,84 280,64 280,94 258,114\" class=\"fs\"/><polygon points=\"258,84 280,64 280,94 258,114\" class=\"k\"/><text x=\"178\" y=\"104\" text-anchor=\"end\" class=\"to\">x</text><text x=\"230\" y=\"140\" text-anchor=\"middle\" class=\"tn\">V = x(18 − 2x)²</text><text x=\"145\" y=\"170\" text-anchor=\"middle\" class=\"ts\">open box</text></svg>"
      },
      {
        "title": "Ripples on a pond",
        "q": "A stone dropped into a still pond makes a circular ripple whose radius grows at 4 cm/s. How fast is the area inside the ripple growing when the radius is 10 cm?",
        "life": "Drop a pebble into a still pond and circular ripples spread outwards. The edge moves out at a steady speed, yet each second the circle takes in more new water surface than the second before.",
        "solve": "The real thing says: a longer edge sweeps out more new area each second, so the rate of the area grows with $r$. Prove it: $A = \\pi r^2$, so $\\dfrac{dA}{dt} = 2\\pi r\\dfrac{dr}{dt} = 2\\pi(10)(4) = 80\\pi \\approx 251.3$ cm²/s.",
        "cap": "The edge moves out at 4 cm/s; the area grows faster and faster",
        "fig": "<svg viewBox=\"0 0 290 176\"><circle cx=\"110\" cy=\"88\" r=\"72\" class=\"fn\"/><circle cx=\"110\" cy=\"88\" r=\"72\" class=\"k\"/><circle cx=\"110\" cy=\"88\" r=\"48\" class=\"m\"/><circle cx=\"110\" cy=\"88\" r=\"24\" class=\"m\"/><circle cx=\"110\" cy=\"88\" r=\"3\" class=\"dot\"/><line x1=\"110\" y1=\"88\" x2=\"182\" y2=\"88\" class=\"k1\"/><text x=\"170\" y=\"82\" text-anchor=\"middle\" class=\"tn\">r</text><line x1=\"166.7\" y1=\"40.4\" x2=\"183.5\" y2=\"26.3\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"196\" y=\"30\" text-anchor=\"start\" class=\"to\">4 cm/s</text><text x=\"110\" y=\"120\" text-anchor=\"middle\" class=\"tn\">A = πr²</text><text x=\"110\" y=\"172\" text-anchor=\"middle\" class=\"ts\">r = 10 cm, dA/dt = 2πr · dr/dt</text></svg>"
      },
      {
        "title": "The top of a throw",
        "q": "A ball is thrown straight up so that its height after $t$ seconds is $h = 20t - 5t^2$ metres. Find its greatest height.",
        "life": "A ball thrown straight up slows down, stops for an instant at the top, and then falls back. At the top its upward velocity is zero, and velocity is the derivative of height.",
        "solve": "The real thing says: at the top the ball has stopped rising, so look for $\\dfrac{dh}{dt} = 0$. Prove it: $\\dfrac{dh}{dt} = 20 - 10t = 0$ gives $t = 2$ s, and $\\dfrac{d^2h}{dt^2} = -10 \\lt 0$, so this is a maximum. The greatest height is $h = 40 - 20 = 20$ m.",
        "cap": "At the top the tangent is flat: dh/dt = 0",
        "fig": "<svg viewBox=\"0 0 290 176\"><line x1=\"36\" y1=\"140\" x2=\"260\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"144\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"155\" text-anchor=\"end\" class=\"ts\">t (s)</text><text x=\"46\" y=\"18\" text-anchor=\"start\" class=\"ts\">h (m)</text><polyline points=\"40,140 42.4,135.2 44.8,130.6 47.2,126 49.5,121.6 51.9,117.3 54.3,113.2 56.7,109.1 59.1,105.2 61.5,101.4 63.9,97.7 66.3,94.1 68.6,90.7 71,87.4 73.4,84.2 75.8,81.1 78.2,78.1 80.6,75.3 83,72.6 85.3,70 87.7,67.5 90.1,65.1 92.5,62.9 94.9,60.8 97.3,58.8 99.7,56.9 102,55.2 104.4,53.5 106.8,52 109.2,50.6 111.6,49.4 114,48.2 116.4,47.2 118.7,46.3 121.1,45.5 123.5,44.8 125.9,44.3 128.3,43.9 130.7,43.6 133.1,43.4 135.5,43.3 137.8,43.4 140.2,43.6 142.6,43.9 145,44.3 147.4,44.8 149.8,45.5 152.2,46.3 154.5,47.2 156.9,48.2 159.3,49.4 161.7,50.6 164.1,52 166.5,53.5 168.9,55.2 171.3,56.9 173.6,58.8 176,60.8 178.4,62.9 180.8,65.1 183.2,67.5 185.6,70 188,72.6 190.3,75.3 192.7,78.1 195.1,81.1 197.5,84.2 199.9,87.4 202.3,90.7 204.7,94.1 207,97.7 209.4,101.4 211.8,105.2 214.2,109.1 216.6,113.2 219,117.3 221.4,121.6 223.8,126 226.1,130.6 228.5,135.2 230.9,140\" class=\"k w3\"/><line x1=\"97.3\" y1=\"43.3\" x2=\"173.6\" y2=\"43.3\" class=\"a d\"/><circle cx=\"135.5\" cy=\"43.3\" r=\"4\" class=\"dot\"/><line x1=\"135.5\" y1=\"137\" x2=\"135.5\" y2=\"143\" class=\"k1\"/><text x=\"135.5\" y=\"155\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"230.9\" y1=\"137\" x2=\"230.9\" y2=\"143\" class=\"k1\"/><text x=\"230.9\" y=\"155\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"37\" y1=\"43.3\" x2=\"43\" y2=\"43.3\" class=\"k1\"/><text x=\"34\" y=\"47.3\" text-anchor=\"end\" class=\"ts\">20</text><text x=\"135.5\" y=\"33.3\" text-anchor=\"middle\" class=\"to\">dh/dt = 0</text><text x=\"78.6\" y=\"90.7\" text-anchor=\"start\" class=\"tg\">rising</text><text x=\"192.3\" y=\"90.7\" text-anchor=\"end\" class=\"tr\">falling</text></svg>"
      }
    ]
  }
};
