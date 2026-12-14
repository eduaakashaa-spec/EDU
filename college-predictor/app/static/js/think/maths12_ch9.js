/* Maths Studio (Class 12), Chapter 9 Differential Equations: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch9",
  "model": {
    "name": "Classify, then use the matching method",
    "idea": "A differential equation is solved by first recognising its type. Each type in this chapter (separable, homogeneous, linear) has one standard move that turns it into ordinary integrals. Then use the given condition to fix the constant, and check by substituting back.",
    "steps": [
      {
        "k": "Tidy and read",
        "ask": "What is the highest derivative, and can I write the equation as $\\dfrac{dy}{dx} = $ (something)?",
        "tip": "Order and degree come from this form. The number of arbitrary constants in the general solution equals the order."
      },
      {
        "k": "Try to separate",
        "ask": "Can the right side be written as (a function of $x$) times (a function of $y$)?",
        "tip": "Look for hidden products: $e^{x - y} = e^x e^{-y}$ and $1 + x + y + xy = (1 + x)(1 + y)$."
      },
      {
        "k": "Test for homogeneous",
        "ask": "If I replace $x$ by $\\lambda x$ and $y$ by $\\lambda y$, is the right side unchanged?",
        "tip": "Then it depends only on $\\dfrac{y}{x}$: put $y = vx$ and it becomes separable in $v$ and $x$."
      },
      {
        "k": "Test for linear",
        "ask": "Do $y$ and $\\dfrac{dy}{dx}$ appear only to the first power, never multiplied together?",
        "tip": "Write $\\dfrac{dy}{dx} + Py = Q$ and multiply by $e^{\\int P\\,dx}$. If $x$ is the simple one, use $\\dfrac{dx}{dy} + P_1x = Q_1$."
      },
      {
        "k": "Fix the constant",
        "ask": "Is there a condition like $y = 2$ when $x = 0$?",
        "tip": "Put it into the general solution only at the end, after all integration is done."
      },
      {
        "k": "Check",
        "ask": "If I differentiate my answer and substitute, does the equation hold?",
        "tip": "Also check the condition: the curve must pass through the given point."
      }
    ],
    "cues": [
      [
        "the rate of change is proportional to the amount present",
        "$\\dfrac{dy}{dt} = ky$, so $y = y_0e^{kt}$"
      ],
      [
        "$e^{x + y}$, $e^{x - y}$ or a product of brackets",
        "split it into a function of $x$ times a function of $y$, then separate"
      ],
      [
        "every term has the same total degree in $x$ and $y$",
        "homogeneous: put $y = vx$"
      ],
      [
        "$\\dfrac{dy}{dx}$ plus a function of $x$ times $y$ equals a function of $x$",
        "linear: integrating factor $e^{\\int P\\,dx}$"
      ],
      [
        "$y$ appears awkwardly but $x$ appears only to the first power",
        "turn it round: $\\dfrac{dx}{dy} + P_1x = Q_1$"
      ],
      [
        "a derivative inside $\\sin$, $\\log$ or $e^{(\\,)}$",
        "the degree is not defined (the order still is)"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 204\"><rect x=\"4\" y=\"72\" width=\"76\" height=\"50\" rx=\"8\" class=\"fs\"/><rect x=\"4\" y=\"72\" width=\"76\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"42\" y=\"94\" text-anchor=\"middle\" class=\"tn\">dy/dx = F</text><text x=\"42\" y=\"110\" text-anchor=\"middle\" class=\"ts\">read its type</text><line x1=\"82\" y1=\"97\" x2=\"110\" y2=\"25\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"112\" y=\"6\" width=\"182\" height=\"38\" rx=\"8\" class=\"fn\"/><rect x=\"112\" y=\"6\" width=\"182\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"203\" y=\"22\" text-anchor=\"middle\" class=\"tn\">g(x) · h(y)?</text><text x=\"203\" y=\"38\" text-anchor=\"middle\" class=\"ts\">separate, integrate</text><line x1=\"82\" y1=\"97\" x2=\"110\" y2=\"69\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"112\" y=\"50\" width=\"182\" height=\"38\" rx=\"8\" class=\"fn\"/><rect x=\"112\" y=\"50\" width=\"182\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"203\" y=\"66\" text-anchor=\"middle\" class=\"tn\">depends on y/x?</text><text x=\"203\" y=\"82\" text-anchor=\"middle\" class=\"ts\">put y = vx</text><line x1=\"82\" y1=\"97\" x2=\"110\" y2=\"113\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"112\" y=\"94\" width=\"182\" height=\"38\" rx=\"8\" class=\"fn\"/><rect x=\"112\" y=\"94\" width=\"182\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"203\" y=\"110\" text-anchor=\"middle\" class=\"tn\">dy/dx + Py = Q?</text><text x=\"203\" y=\"126\" text-anchor=\"middle\" class=\"ts\">I.F. = e^(∫P dx)</text><line x1=\"82\" y1=\"97\" x2=\"110\" y2=\"157\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"112\" y=\"138\" width=\"182\" height=\"38\" rx=\"8\" class=\"fn\"/><rect x=\"112\" y=\"138\" width=\"182\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"203\" y=\"154\" text-anchor=\"middle\" class=\"tn\">x only to power 1?</text><text x=\"203\" y=\"170\" text-anchor=\"middle\" class=\"ts\">linear in x: dx/dy</text><text x=\"150\" y=\"196\" text-anchor=\"middle\" class=\"tg\">Then fix C from the condition, and check</text></svg>",
    "cap": "Read the type, then use its standard move"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why does the general solution of $\\dfrac{d^2y}{dx^2} = 0$ contain two arbitrary constants, and why is one condition such as $y(0) = 1$ not enough to fix the particular solution?",
      "hint": "Solve it by integrating. How many times do you integrate, and how many constants appear? Draw the curves that satisfy $y(0) = 1$.",
      "answer": "Integrating once gives $\\dfrac{dy}{dx} = a$, and again gives $y = ax + b$: one constant per integration, so two in all, matching the order 2. The solutions are all straight lines. The condition $y(0) = 1$ only says $b = 1$; every line $y = ax + 1$ through $(0, 1)$ still fits. A second condition, such as the slope at $x = 0$, is needed to fix $a$.",
      "fig": "<svg viewBox=\"0 0 300 186\"><line x1=\"38\" y1=\"115.1\" x2=\"258\" y2=\"115.1\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"162\" x2=\"145\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"119.1\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"151\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"44.8,28 145,87 245.2,146\" class=\"k1\"/><polyline points=\"44.8,63.4 145,87 245.2,110.6\" class=\"k1\"/><polyline points=\"44.8,87 145,87 245.2,87\" class=\"k1\"/><polyline points=\"44.8,116.5 145,87 245.2,57.5\" class=\"k1\"/><polyline points=\"45.6,157.2 143,88.4 240.5,19.6\" class=\"k1\"/><circle cx=\"145\" cy=\"87\" r=\"5\" class=\"dot\"/><text x=\"168.9\" y=\"25.2\" text-anchor=\"start\" class=\"to\">(0, 1)</text><line x1=\"171.3\" y1=\"32.2\" x2=\"148.3\" y2=\"81.4\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"ts\">Which line is the solution?</text></svg>",
      "cap": "Lines y = ax + 1 all pass through (0, 1)"
    },
    {
      "type": "flaw",
      "q": "A student says the equation $\\left(\\dfrac{d^2y}{dx^2}\\right)^2 + \\sin\\left(\\dfrac{dy}{dx}\\right) = 0$ has order 2 and degree 2. What is wrong?",
      "hint": "Degree is the power of the highest derivative when the equation is a polynomial in all its derivatives. Is $\\sin\\left(\\dfrac{dy}{dx}\\right)$ a polynomial in $\\dfrac{dy}{dx}$?",
      "answer": "The order is 2 (the highest derivative is $\\dfrac{d^2y}{dx^2}$), which is right. But the degree is defined only when the equation is a polynomial in the derivatives. Here $\\dfrac{dy}{dx}$ sits inside $\\sin$, and $\\sin u$ is not a polynomial in $u$. So the degree is not defined, even though the highest derivative appears squared."
    },
    {
      "type": "predict",
      "q": "Without solving, predict the shape of the solution curves of $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$. Then solve to check.",
      "hint": "At a point $(x, y)$, the line from the origin has slope $\\dfrac{y}{x}$. How is a slope of $-\\dfrac{x}{y}$ related to it? Which curves are always at right angles to the line from the centre?",
      "answer": "The slope $-\\dfrac{x}{y}$ times $\\dfrac{y}{x}$ is $-1$, so the curve is always perpendicular to the line joining the point to the origin. That is exactly how a circle centred at the origin behaves. Solving: $y\\,dy = -x\\,dx$ gives $\\dfrac{y^2}{2} = -\\dfrac{x^2}{2} + C$, that is $x^2 + y^2 = 2C$, a family of circles about the origin.",
      "fig": "<svg viewBox=\"0 0 300 182\"><line x1=\"48\" y1=\"92\" x2=\"258\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"172\" x2=\"150\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"96\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"156\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"50.7\" y1=\"144\" x2=\"61.8\" y2=\"160\" class=\"k1\"/><line x1=\"53.1\" y1=\"112.9\" x2=\"59.4\" y2=\"131.1\" class=\"k1\"/><line x1=\"53.1\" y1=\"71.1\" x2=\"59.4\" y2=\"52.9\" class=\"k1\"/><line x1=\"50.7\" y1=\"40\" x2=\"61.8\" y2=\"24\" class=\"k1\"/><line x1=\"80.4\" y1=\"145.2\" x2=\"94.6\" y2=\"158.8\" class=\"k1\"/><line x1=\"83\" y1=\"113.4\" x2=\"92\" y2=\"130.6\" class=\"k1\"/><line x1=\"83\" y1=\"70.6\" x2=\"92\" y2=\"53.4\" class=\"k1\"/><line x1=\"80.4\" y1=\"38.8\" x2=\"94.6\" y2=\"25.2\" class=\"k1\"/><line x1=\"109.8\" y1=\"147.7\" x2=\"127.7\" y2=\"156.3\" class=\"k1\"/><line x1=\"111.7\" y1=\"115.2\" x2=\"125.8\" y2=\"128.8\" class=\"k1\"/><line x1=\"111.7\" y1=\"68.8\" x2=\"125.8\" y2=\"55.2\" class=\"k1\"/><line x1=\"109.8\" y1=\"36.3\" x2=\"127.7\" y2=\"27.7\" class=\"k1\"/><line x1=\"172.3\" y1=\"156.3\" x2=\"190.2\" y2=\"147.7\" class=\"k1\"/><line x1=\"174.2\" y1=\"128.8\" x2=\"188.3\" y2=\"115.2\" class=\"k1\"/><line x1=\"174.2\" y1=\"55.2\" x2=\"188.3\" y2=\"68.8\" class=\"k1\"/><line x1=\"172.3\" y1=\"27.7\" x2=\"190.2\" y2=\"36.3\" class=\"k1\"/><line x1=\"205.4\" y1=\"158.8\" x2=\"219.6\" y2=\"145.2\" class=\"k1\"/><line x1=\"208\" y1=\"130.6\" x2=\"217\" y2=\"113.4\" class=\"k1\"/><line x1=\"208\" y1=\"53.4\" x2=\"217\" y2=\"70.6\" class=\"a w3\"/><line x1=\"205.4\" y1=\"25.2\" x2=\"219.6\" y2=\"38.8\" class=\"k1\"/><line x1=\"238.2\" y1=\"160\" x2=\"249.3\" y2=\"144\" class=\"k1\"/><line x1=\"240.6\" y1=\"131.1\" x2=\"246.9\" y2=\"112.9\" class=\"k1\"/><line x1=\"240.6\" y1=\"52.9\" x2=\"246.9\" y2=\"71.1\" class=\"k1\"/><line x1=\"238.2\" y1=\"24\" x2=\"249.3\" y2=\"40\" class=\"k1\"/><line x1=\"150\" y1=\"92\" x2=\"212.5\" y2=\"62\" class=\"m d\"/><text x=\"184.4\" y=\"89.5\" text-anchor=\"middle\" class=\"ts\">radius</text></svg>",
      "cap": "Short slope marks of dy/dx = −x/y"
    },
    {
      "type": "compare",
      "q": "Compare the solution families of $\\dfrac{dy}{dx} = x$ and $\\dfrac{dy}{dx} = y$. How does the constant $C$ change the curve in each case?",
      "hint": "Solve both. In one, $C$ is added; in the other, it multiplies. What does adding a constant do to a graph, and what does multiplying do?",
      "answer": "$\\dfrac{dy}{dx} = x$ gives $y = \\dfrac{x^2}{2} + C$: the slope depends only on $x$, so every curve is the same parabola shifted up or down. $\\dfrac{dy}{dx} = y$ gives $y = Ce^x$: the slope depends on the height $y$, so $C$ stretches the curve vertically, and $C = 0$ gives the line $y = 0$. Same simple form, very different families.",
      "fig": "<svg viewBox=\"0 0 300 178\"><line x1=\"12\" y1=\"113.3\" x2=\"142\" y2=\"113.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"74\" y1=\"148\" x2=\"74\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><polyline points=\"14,91.5 15.5,93.6 17,95.7 18.5,97.8 20,99.7 21.5,101.7 23,103.6 24.5,105.4 26,107.2 27.5,108.9 29,110.5 30.5,112.2 32,113.7 33.5,115.2 35,116.7 36.5,118 38,119.4 39.5,120.7 41,121.9 42.5,123.1 44,124.2 45.5,125.2 47,126.3 48.5,127.2 50,128.1 51.5,129 53,129.7 54.5,130.5 56,131.2 57.5,131.8 59,132.4 60.5,132.9 62,133.3 63.5,133.8 65,134.1 66.5,134.4 68,134.7 69.5,134.8 71,135 72.5,135.1 74,135.1 75.5,135.1 77,135 78.5,134.8 80,134.7 81.5,134.4 83,134.1 84.5,133.8 86,133.3 87.5,132.9 89,132.4 90.5,131.8 92,131.2 93.5,130.5 95,129.7 96.5,129 98,128.1 99.5,127.2 101,126.3 102.5,125.2 104,124.2 105.5,123.1 107,121.9 108.5,120.7 110,119.4 111.5,118 113,116.7 114.5,115.2 116,113.7 117.5,112.2 119,110.5 120.5,108.9 122,107.2 123.5,105.4 125,103.6 126.5,101.7 128,99.7 129.5,97.8 131,95.7 132.5,93.6 134,91.5\" class=\"k1\"/><polyline points=\"14,69.6 15.5,71.8 17,73.9 18.5,75.9 20,77.9 21.5,79.9 23,81.7 24.5,83.6 26,85.3 27.5,87.1 29,88.7 30.5,90.3 32,91.9 33.5,93.4 35,94.8 36.5,96.2 38,97.6 39.5,98.8 41,100.1 42.5,101.2 44,102.4 45.5,103.4 47,104.4 48.5,105.4 50,106.3 51.5,107.1 53,107.9 54.5,108.7 56,109.3 57.5,110 59,110.5 60.5,111.1 62,111.5 63.5,111.9 65,112.3 66.5,112.6 68,112.8 69.5,113 71,113.2 72.5,113.2 74,113.3 75.5,113.2 77,113.2 78.5,113 80,112.8 81.5,112.6 83,112.3 84.5,111.9 86,111.5 87.5,111.1 89,110.5 90.5,110 92,109.3 93.5,108.7 95,107.9 96.5,107.1 98,106.3 99.5,105.4 101,104.4 102.5,103.4 104,102.4 105.5,101.2 107,100.1 108.5,98.8 110,97.6 111.5,96.2 113,94.8 114.5,93.4 116,91.9 117.5,90.3 119,88.7 120.5,87.1 122,85.3 123.5,83.6 125,81.7 126.5,79.9 128,77.9 129.5,75.9 131,73.9 132.5,71.8 134,69.6\" class=\"k1\"/><polyline points=\"14,47.8 15.5,50 17,52.1 18.5,54.1 20,56.1 21.5,58 23,59.9 24.5,61.8 26,63.5 27.5,65.2 29,66.9 30.5,68.5 32,70.1 33.5,71.6 35,73 36.5,74.4 38,75.7 39.5,77 41,78.3 42.5,79.4 44,80.5 45.5,81.6 47,82.6 48.5,83.6 50,84.5 51.5,85.3 53,86.1 54.5,86.8 56,87.5 57.5,88.2 59,88.7 60.5,89.2 62,89.7 63.5,90.1 65,90.5 66.5,90.8 68,91 69.5,91.2 71,91.3 72.5,91.4 74,91.5 75.5,91.4 77,91.3 78.5,91.2 80,91 81.5,90.8 83,90.5 84.5,90.1 86,89.7 87.5,89.2 89,88.7 90.5,88.2 92,87.5 93.5,86.8 95,86.1 96.5,85.3 98,84.5 99.5,83.6 101,82.6 102.5,81.6 104,80.5 105.5,79.4 107,78.3 108.5,77 110,75.7 111.5,74.4 113,73 114.5,71.6 116,70.1 117.5,68.5 119,66.9 120.5,65.2 122,63.5 123.5,61.8 125,59.9 126.5,58 128,56.1 129.5,54.1 131,52.1 132.5,50 134,47.8\" class=\"k1\"/><polyline points=\"15.5,28.2 17,30.2 18.4,32.2 19.9,34.2 21.4,36.1 22.8,37.9 24.3,39.7 25.8,41.4 27.2,43.1 28.7,44.7 30.1,46.3 31.6,47.8 33.1,49.3 34.5,50.7 36,52.1 37.4,53.4 38.9,54.7 40.4,55.9 41.8,57.1 43.3,58.2 44.8,59.3 46.2,60.3 47.7,61.2 49.1,62.1 50.6,63 52.1,63.8 53.5,64.6 55,65.3 56.5,65.9 57.9,66.5 59.4,67 60.8,67.5 62.3,68 63.8,68.4 65.2,68.7 66.7,69 68.2,69.2 69.6,69.4 71.1,69.5 72.5,69.6 74,69.6 75.5,69.6 76.9,69.5 78.4,69.4 79.8,69.2 81.3,69 82.8,68.7 84.2,68.4 85.7,68 87.2,67.5 88.6,67 90.1,66.5 91.5,65.9 93,65.3 94.5,64.6 95.9,63.8 97.4,63 98.9,62.1 100.3,61.2 101.8,60.3 103.2,59.3 104.7,58.2 106.2,57.1 107.6,55.9 109.1,54.7 110.6,53.4 112,52.1 113.5,50.7 114.9,49.3 116.4,47.8 117.9,46.3 119.3,44.7 120.8,43.1 122.2,41.4 123.7,39.7 125.2,37.9 126.6,36.1 128.1,34.2 129.6,32.2 131,30.2 132.5,28.2\" class=\"k1\"/><text x=\"74\" y=\"14\" text-anchor=\"middle\" class=\"tn\">dy/dx = x</text><text x=\"74\" y=\"168\" text-anchor=\"middle\" class=\"ts\">C added: shifted</text><line x1=\"162\" y1=\"113.3\" x2=\"292\" y2=\"113.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"234.6\" y1=\"148\" x2=\"234.6\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><polyline points=\"164,114.7 165.5,114.8 167,114.9 168.5,114.9 170,115 171.5,115.1 173,115.2 174.5,115.3 176,115.3 177.5,115.4 179,115.5 180.5,115.6 182,115.7 183.5,115.8 185,115.9 186.5,116.1 188,116.2 189.5,116.3 191,116.4 192.5,116.6 194,116.7 195.5,116.9 197,117 198.5,117.2 200,117.4 201.5,117.5 203,117.7 204.5,117.9 206,118.1 207.5,118.3 209,118.6 210.5,118.8 212,119 213.5,119.3 215,119.5 216.5,119.8 218,120.1 219.5,120.4 221,120.7 222.5,121 224,121.4 225.5,121.7 227,122.1 228.5,122.5 230,122.9 231.5,123.3 233,123.7 234.5,124.2 236,124.6 237.5,125.1 239,125.6 240.5,126.2 242,126.7 243.5,127.3 245,127.9 246.5,128.6 248,129.2 249.5,129.9 251,130.6 252.5,131.4 254,132.2 255.5,133 257,133.9 258.5,134.8 260,135.7 261.5,136.7 263,137.7 264.5,138.7 266,139.8 267.5,141 269,142.2 270.5,143.5 272,144.8 273.5,146.1 275,147.6 276.5,149 278,150.6 279.5,152.2 281,153.9 282.5,155.7 284,157.5\" class=\"a\"/><polyline points=\"164,111.8 165.5,111.7 167,111.7 168.5,111.6 170,111.5 171.5,111.4 173,111.4 174.5,111.3 176,111.2 177.5,111.1 179,111 180.5,110.9 182,110.8 183.5,110.7 185,110.6 186.5,110.5 188,110.4 189.5,110.2 191,110.1 192.5,110 194,109.8 195.5,109.7 197,109.5 198.5,109.3 200,109.2 201.5,109 203,108.8 204.5,108.6 206,108.4 207.5,108.2 209,108 210.5,107.8 212,107.5 213.5,107.3 215,107 216.5,106.7 218,106.5 219.5,106.2 221,105.8 222.5,105.5 224,105.2 225.5,104.8 227,104.5 228.5,104.1 230,103.7 231.5,103.3 233,102.8 234.5,102.4 236,101.9 237.5,101.4 239,100.9 240.5,100.4 242,99.8 243.5,99.2 245,98.6 246.5,98 248,97.3 249.5,96.6 251,95.9 252.5,95.2 254,94.4 255.5,93.5 257,92.7 258.5,91.8 260,90.9 261.5,89.9 263,88.9 264.5,87.8 266,86.7 267.5,85.6 269,84.4 270.5,83.1 272,81.8 273.5,80.4 275,79 276.5,77.5 278,76 279.5,74.3 281,72.6 282.5,70.9 284,69\" class=\"k1\"/><polyline points=\"164,110.3 165.5,110.2 167,110.1 168.4,109.9 169.9,109.8 171.4,109.6 172.9,109.5 174.4,109.3 175.9,109.1 177.3,109 178.8,108.8 180.3,108.6 181.8,108.4 183.3,108.2 184.8,108 186.2,107.7 187.7,107.5 189.2,107.2 190.7,107 192.2,106.7 193.7,106.4 195.1,106.1 196.6,105.8 198.1,105.5 199.6,105.2 201.1,104.8 202.6,104.5 204,104.1 205.5,103.7 207,103.3 208.5,102.9 210,102.4 211.4,101.9 212.9,101.5 214.4,101 215.9,100.4 217.4,99.9 218.9,99.3 220.3,98.7 221.8,98.1 223.3,97.4 224.8,96.7 226.3,96 227.8,95.3 229.2,94.5 230.7,93.7 232.2,92.9 233.7,92 235.2,91.1 236.7,90.1 238.1,89.1 239.6,88.1 241.1,87 242.6,85.9 244.1,84.7 245.6,83.5 247,82.2 248.5,80.9 250,79.5 251.5,78.1 253,76.5 254.4,75 255.9,73.3 257.4,71.6 258.9,69.8 260.4,68 261.9,66 263.3,64 264.8,61.9 266.3,59.7 267.8,57.4 269.3,55 270.8,52.5 272.2,49.9 273.7,47.1 275.2,44.3 276.7,41.3 278.2,38.3 279.7,35 281.1,31.7 282.6,28.2\" class=\"k1\"/><polyline points=\"164,107.4 165.2,107.2 166.4,107 167.5,106.7 168.7,106.5 169.9,106.3 171.1,106.1 172.2,105.8 173.4,105.6 174.6,105.3 175.8,105 176.9,104.8 178.1,104.5 179.3,104.2 180.5,103.9 181.7,103.5 182.8,103.2 184,102.9 185.2,102.5 186.4,102.1 187.5,101.8 188.7,101.4 189.9,101 191.1,100.6 192.2,100.1 193.4,99.7 194.6,99.2 195.8,98.7 197,98.2 198.1,97.7 199.3,97.2 200.5,96.7 201.7,96.1 202.8,95.5 204,94.9 205.2,94.3 206.4,93.7 207.5,93 208.7,92.3 209.9,91.6 211.1,90.9 212.3,90.1 213.4,89.3 214.6,88.5 215.8,87.7 217,86.8 218.1,85.9 219.3,85 220.5,84 221.7,83 222.8,82 224,80.9 225.2,79.8 226.4,78.7 227.6,77.5 228.7,76.3 229.9,75.1 231.1,73.8 232.3,72.4 233.4,71 234.6,69.6 235.8,68.1 237,66.6 238.1,65 239.3,63.4 240.5,61.7 241.7,59.9 242.9,58.1 244,56.2 245.2,54.3 246.4,52.3 247.6,50.2 248.7,48.1 249.9,45.9 251.1,43.6 252.3,41.3 253.5,38.8 254.6,36.3 255.8,33.7 257,31 258.2,28.2\" class=\"k1\"/><text x=\"224\" y=\"14\" text-anchor=\"middle\" class=\"tn\">dy/dx = y</text><text x=\"224\" y=\"168\" text-anchor=\"middle\" class=\"ts\">C multiplies: stretched</text></svg>",
      "cap": "How C acts in each family"
    },
    {
      "type": "whatif",
      "q": "In a linear equation we use the integrating factor $e^{\\int P\\,dx}$ and do not add a constant inside the integral. What if we did add one, using $e^{\\int P\\,dx + c}$?",
      "hint": "Write $e^{\\int P\\,dx + c}$ as a product. When you multiply both sides of the equation by it, what happens to the extra factor?",
      "answer": "$e^{\\int P\\,dx + c} = e^c \\cdot e^{\\int P\\,dx}$, just a constant times the usual factor. Both sides of the equation are multiplied by the same $e^c$, so it cancels and the solution is the same. Any one integrating factor is enough, so we take the simplest and leave out the constant."
    },
    {
      "type": "real",
      "q": "The population of a city grows at a rate roughly proportional to its size. The model $\\dfrac{dP}{dt} = kP$ then predicts $P = P_0e^{kt}$. Can this model be right for a hundred years? Explain.",
      "hint": "What does $e^{kt}$ do when $t$ becomes large? Is there anything in a real city that would slow the growth?",
      "answer": "No. $P_0e^{kt}$ grows without limit and doubles every $\\dfrac{\\log 2}{k}$ years, for ever. A real city is limited by land, water, jobs and housing, so the growth rate slows as it gets crowded. The model is useful over short periods, when the rate really is close to proportional to the size, but every model has limits and the equation only knows what we put into it.",
      "fig": "<svg viewBox=\"0 0 300 172\"><line x1=\"48\" y1=\"150\" x2=\"268\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"152\" x2=\"50\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"154\" text-anchor=\"start\" class=\"ts\">t</text><text x=\"56\" y=\"12\" text-anchor=\"start\" class=\"ts\">P</text><polyline points=\"50,142.1 52.5,141.8 54.9,141.5 57.4,141.2 59.9,140.9 62.4,140.6 64.8,140.3 67.3,139.9 69.8,139.6 72.3,139.2 74.7,138.8 77.2,138.4 79.7,138 82.1,137.6 84.6,137.1 87.1,136.7 89.6,136.2 92,135.7 94.5,135.2 97,134.6 99.4,134.1 101.9,133.5 104.4,132.9 106.9,132.3 109.3,131.7 111.8,131 114.3,130.4 116.8,129.7 119.2,128.9 121.7,128.2 124.2,127.4 126.6,126.6 129.1,125.8 131.6,124.9 134.1,124 136.5,123.1 139,122.1 141.5,121.1 144,120.1 146.4,119 148.9,117.9 151.4,116.8 153.8,115.6 156.3,114.4 158.8,113.1 161.3,111.8 163.7,110.4 166.2,109 168.7,107.5 171.1,106 173.6,104.4 176.1,102.8 178.6,101.1 181,99.4 183.5,97.6 186,95.7 188.5,93.8 190.9,91.7 193.4,89.7 195.9,87.5 198.3,85.3 200.8,83 203.3,80.6 205.8,78.1 208.2,75.5 210.7,72.9 213.2,70.1 215.6,67.3 218.1,64.3 220.6,61.2 223.1,58.1 225.5,54.8 228,51.4 230.5,47.9 233,44.2 235.4,40.4 237.9,36.5 240.4,32.5 242.8,28.3 245.3,23.9 247.8,19.4\" class=\"k\"/><line x1=\"98.8\" y1=\"150\" x2=\"98.8\" y2=\"134.2\" class=\"m d\"/><circle cx=\"98.8\" cy=\"134.2\" r=\"3.5\" class=\"dot\"/><line x1=\"147.7\" y1=\"150\" x2=\"147.7\" y2=\"118.5\" class=\"m d\"/><circle cx=\"147.7\" cy=\"118.5\" r=\"3.5\" class=\"dot\"/><line x1=\"196.5\" y1=\"150\" x2=\"196.5\" y2=\"86.9\" class=\"m d\"/><circle cx=\"196.5\" cy=\"86.9\" r=\"3.5\" class=\"dot\"/><line x1=\"245.3\" y1=\"150\" x2=\"245.3\" y2=\"23.9\" class=\"m d\"/><circle cx=\"245.3\" cy=\"23.9\" r=\"3.5\" class=\"dot\"/><line x1=\"47\" y1=\"142.1\" x2=\"53\" y2=\"142.1\" class=\"k1\"/><text x=\"44\" y=\"146.1\" text-anchor=\"end\" class=\"ts\">P₀</text><text x=\"98.8\" y=\"126.2\" text-anchor=\"middle\" class=\"ts\">2P₀</text><text x=\"147.7\" y=\"110.5\" text-anchor=\"middle\" class=\"ts\">4P₀</text><text x=\"188.5\" y=\"84.9\" text-anchor=\"end\" class=\"ts\">8P₀</text><text x=\"237.3\" y=\"27.9\" text-anchor=\"end\" class=\"ts\">16P₀</text><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"ts\">doubles in every equal time step</text></svg>",
      "cap": "What P₀e^(kt) does over a long time"
    },
    {
      "type": "flaw",
      "q": "A student writes: $\\dfrac{dy}{dx} = x + y$ is variables separable: $dy = (x + y)\\,dx$, so $y = \\dfrac{x^2}{2} + xy + C$. Find the flaw and the right method.",
      "hint": "When you integrate $y\\,dx$, can you treat $y$ as a constant? Can $x + y$ be written as a function of $x$ times a function of $y$?",
      "answer": "$y$ depends on $x$, so $\\int y\\,dx$ is not $xy$. And $x + y$ is a sum, not a product of a function of $x$ and a function of $y$, so the variables cannot be separated. The equation is linear: $\\dfrac{dy}{dx} - y = x$, with I.F. $e^{-x}$. Then $ye^{-x} = \\int xe^{-x}\\,dx = -xe^{-x} - e^{-x} + C$, so $y = -x - 1 + Ce^{x}$."
    },
    {
      "type": "why",
      "q": "Why does the substitution $y = vx$ always turn a homogeneous equation $\\dfrac{dy}{dx} = F(x, y)$ into a separable one?",
      "hint": "If $F$ is homogeneous of degree zero, what single quantity does it depend on? And what is $\\dfrac{dy}{dx}$ when $y = vx$?",
      "answer": "Homogeneous of degree zero means $F(x, y) = g\\left(\\dfrac{y}{x}\\right) = g(v)$. With $y = vx$, the product rule gives $\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$. So $v + x\\dfrac{dv}{dx} = g(v)$, that is $\\dfrac{dv}{g(v) - v} = \\dfrac{dx}{x}$: $v$ on one side and $x$ on the other.",
      "fig": "<svg viewBox=\"0 0 300 184\"><line x1=\"38\" y1=\"143.8\" x2=\"258\" y2=\"143.8\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"53.4\" y1=\"158\" x2=\"53.4\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"147.8\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"59.4\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"53.4\" y1=\"143.8\" x2=\"241.1\" y2=\"30.2\" class=\"a\"/><circle cx=\"120.4\" cy=\"103.3\" r=\"4\" class=\"dot\"/><circle cx=\"187.4\" cy=\"62.7\" r=\"4\" class=\"dot\"/><text x=\"126.4\" y=\"119.3\" text-anchor=\"start\" class=\"tn\">(x, y)</text><text x=\"193.4\" y=\"78.7\" text-anchor=\"start\" class=\"tn\">(2x, 2y)</text><text x=\"227.7\" y=\"22.2\" text-anchor=\"end\" class=\"to\">v = y/x</text><text x=\"150\" y=\"176\" text-anchor=\"middle\" class=\"ts\">Same ray, same y/x, same slope F</text></svg>",
      "cap": "Along a ray from the origin, y/x does not change"
    }
  ],
  "worked": [
    {
      "title": "How long to double?",
      "level": "Board 5 marks",
      "q": "In a culture, the bacteria count is $1{,}00{,}000$. The number increases by $10\\%$ in 2 hours. In how many hours will the count reach $2{,}00{,}000$, if the rate of growth is proportional to the number present?",
      "hard": "There are two unknowns, the constant $k$ and the time, and only one sentence of data. Students also often treat the $10\\%$ as the value of $k$, which is wrong.",
      "steps": [
        {
          "move": "Read",
          "think": "\"Rate proportional to the number present\" is an equation: $\\dfrac{dN}{dt} = kN$. Data: $N = N_0$ at $t = 0$, and $N = 1.1N_0$ at $t = 2$. Want $t$ when $N = 2N_0$.",
          "write": "$\\dfrac{dN}{dt} = kN$, $N(0) = N_0$, $N(2) = 1.1N_0$"
        },
        {
          "move": "Do",
          "think": "Separate and integrate.",
          "write": "$\\dfrac{dN}{N} = k\\,dt \\Rightarrow \\log N = kt + C \\Rightarrow N = N_0e^{kt}$"
        },
        {
          "move": "Idea",
          "think": "I do not actually need $k$ on its own. The 2-hour data gives $e^{2k}$, and that is all the question needs. Tempting to put $k = 0.1$, but $10\\%$ in 2 hours is a fact about $e^{2k}$, not about $k$.",
          "write": "$1.1N_0 = N_0e^{2k} \\Rightarrow e^{2k} = 1.1 \\Rightarrow k = \\dfrac{1}{2}\\log 1.1$",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"6\" y=\"20\" width=\"120\" height=\"44\" rx=\"8\" class=\"fs\"/><rect x=\"6\" y=\"20\" width=\"120\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"66\" y=\"39\" text-anchor=\"middle\" class=\"tn\">N(2) = 1.1 N₀</text><text x=\"66\" y=\"55\" text-anchor=\"middle\" class=\"ts\">the data</text><line x1=\"128\" y1=\"42\" x2=\"162\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"166\" y=\"20\" width=\"128\" height=\"44\" rx=\"8\" class=\"fo\"/><rect x=\"166\" y=\"20\" width=\"128\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"230\" y=\"39\" text-anchor=\"middle\" class=\"tn\">e^(2k) = 1.1</text><text x=\"230\" y=\"55\" text-anchor=\"middle\" class=\"ts\">not k = 0.1</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">Keep e^(2k); you may not need k alone</text></svg>",
          "cap": "Use e^(2k) directly"
        },
        {
          "move": "Do",
          "think": "Now set $N = 2N_0$ and solve for $t$. $N_0$ cancels, so the actual starting count does not matter.",
          "write": "$2 = e^{kt} \\Rightarrow t = \\dfrac{\\log 2}{k} = \\dfrac{2\\log 2}{\\log 1.1}$"
        },
        {
          "move": "Check",
          "think": "With $\\log 2 \\approx 0.6931$ and $\\log 1.1 \\approx 0.0953$: $t \\approx 14.5$ hours. Sense check: $10\\%$ per 2 hours compounded: $1.1^7 \\approx 1.95$ after 14 hours, just under double. So about 14.5 hours fits.",
          "write": "$t \\approx \\dfrac{2 \\times 0.6931}{0.0953} \\approx 14.5$ h ✓",
          "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"6\" y=\"20\" width=\"54\" height=\"28\" class=\"fn\"/><rect x=\"6\" y=\"20\" width=\"54\" height=\"28\" class=\"k1\"/><rect x=\"6\" y=\"48\" width=\"54\" height=\"28\" class=\"fs\"/><rect x=\"6\" y=\"48\" width=\"54\" height=\"28\" class=\"k1\"/><text x=\"33\" y=\"39\" text-anchor=\"middle\" class=\"tn\">t (h)</text><text x=\"33\" y=\"67\" text-anchor=\"middle\" class=\"tn\">N/N₀</text><rect x=\"60\" y=\"20\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"60\" y=\"20\" width=\"39\" height=\"28\" class=\"k1\"/><rect x=\"60\" y=\"48\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"60\" y=\"48\" width=\"39\" height=\"28\" class=\"k1\"/><text x=\"79.5\" y=\"39\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"79.5\" y=\"67\" text-anchor=\"middle\" class=\"t\">1</text><rect x=\"99\" y=\"20\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"99\" y=\"20\" width=\"39\" height=\"28\" class=\"k1\"/><rect x=\"99\" y=\"48\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"99\" y=\"48\" width=\"39\" height=\"28\" class=\"k1\"/><text x=\"118.5\" y=\"39\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"118.5\" y=\"67\" text-anchor=\"middle\" class=\"t\">1.21</text><rect x=\"138\" y=\"20\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"138\" y=\"20\" width=\"39\" height=\"28\" class=\"k1\"/><rect x=\"138\" y=\"48\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"138\" y=\"48\" width=\"39\" height=\"28\" class=\"k1\"/><text x=\"157.5\" y=\"39\" text-anchor=\"middle\" class=\"t\">8</text><text x=\"157.5\" y=\"67\" text-anchor=\"middle\" class=\"t\">1.46</text><rect x=\"177\" y=\"20\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"177\" y=\"20\" width=\"39\" height=\"28\" class=\"k1\"/><rect x=\"177\" y=\"48\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"177\" y=\"48\" width=\"39\" height=\"28\" class=\"k1\"/><text x=\"196.5\" y=\"39\" text-anchor=\"middle\" class=\"t\">12</text><text x=\"196.5\" y=\"67\" text-anchor=\"middle\" class=\"t\">1.77</text><rect x=\"216\" y=\"20\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"216\" y=\"20\" width=\"39\" height=\"28\" class=\"k1\"/><rect x=\"216\" y=\"48\" width=\"39\" height=\"28\" class=\"fo\"/><rect x=\"216\" y=\"48\" width=\"39\" height=\"28\" class=\"k1\"/><text x=\"235.5\" y=\"39\" text-anchor=\"middle\" class=\"t\">14</text><text x=\"235.5\" y=\"67\" text-anchor=\"middle\" class=\"to\">1.95</text><rect x=\"255\" y=\"20\" width=\"39\" height=\"28\" class=\"fw\"/><rect x=\"255\" y=\"20\" width=\"39\" height=\"28\" class=\"k1\"/><rect x=\"255\" y=\"48\" width=\"39\" height=\"28\" class=\"fo\"/><rect x=\"255\" y=\"48\" width=\"39\" height=\"28\" class=\"k1\"/><text x=\"274.5\" y=\"39\" text-anchor=\"middle\" class=\"t\">16</text><text x=\"274.5\" y=\"67\" text-anchor=\"middle\" class=\"to\">2.14</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tg\">Doubles between 14 h and 16 h</text></svg>",
          "cap": "Repeated multiplication by 1.1 every 2 hours"
        }
      ],
      "answer": "$t = \\dfrac{2\\log 2}{\\log 1.1} \\approx 14.5$ hours (natural logarithms).",
      "carry": "In growth and decay problems, turn the sentence into $\\dfrac{dy}{dt} = ky$, use the data to find $e^{k}$ or $e^{2k}$ rather than $k$ itself, and check with repeated multiplication.",
      "fig": "<svg viewBox=\"0 0 300 166\"><line x1=\"52\" y1=\"150\" x2=\"270\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"54\" y1=\"152\" x2=\"54\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272\" y=\"154\" text-anchor=\"start\" class=\"ts\">t (h)</text><text x=\"60\" y=\"12\" text-anchor=\"start\" class=\"ts\">N</text><polyline points=\"54,91.7 56.5,91.2 59,90.6 61.6,90 64.1,89.4 66.6,88.8 69.1,88.2 71.7,87.6 74.2,87 76.7,86.4 79.2,85.7 81.8,85.1 84.3,84.4 86.8,83.8 89.3,83.1 91.9,82.5 94.4,81.8 96.9,81.1 99.4,80.5 101.9,79.8 104.5,79.1 107,78.4 109.5,77.7 112,77 114.6,76.2 117.1,75.5 119.6,74.8 122.1,74 124.7,73.3 127.2,72.5 129.7,71.8 132.2,71 134.8,70.2 137.3,69.4 139.8,68.6 142.3,67.8 144.8,67 147.4,66.2 149.9,65.4 152.4,64.5 154.9,63.7 157.5,62.8 160,62 162.5,61.1 165,60.2 167.6,59.3 170.1,58.4 172.6,57.5 175.1,56.6 177.7,55.7 180.2,54.8 182.7,53.8 185.2,52.9 187.7,51.9 190.3,50.9 192.8,50 195.3,49 197.8,48 200.4,47 202.9,46 205.4,44.9 207.9,43.9 210.5,42.8 213,41.8 215.5,40.7 218,39.6 220.6,38.5 223.1,37.4 225.6,36.3 228.1,35.2 230.6,34.1 233.2,32.9 235.7,31.8 238.2,30.6 240.7,29.4 243.3,28.2 245.8,27 248.3,25.8 250.8,24.6 253.4,23.4 255.9,22.1\" class=\"k\"/><line x1=\"51\" y1=\"91.7\" x2=\"57\" y2=\"91.7\" class=\"k1\"/><text x=\"48\" y=\"95.7\" text-anchor=\"end\" class=\"ts\">N₀</text><line x1=\"51\" y1=\"33.5\" x2=\"57\" y2=\"33.5\" class=\"k1\"/><text x=\"48\" y=\"37.5\" text-anchor=\"end\" class=\"ts\">2N₀</text><line x1=\"54\" y1=\"33.5\" x2=\"255.9\" y2=\"33.5\" class=\"m d\"/><circle cx=\"54\" cy=\"91.7\" r=\"4\" class=\"dot\"/><circle cx=\"78.5\" cy=\"85.9\" r=\"4\" class=\"dot\"/><text x=\"84.5\" y=\"105.9\" text-anchor=\"start\" class=\"tn\">1.1N₀ at 2 h</text><text x=\"200.8\" y=\"25.5\" text-anchor=\"middle\" class=\"to\">when?</text><line x1=\"232\" y1=\"150\" x2=\"232\" y2=\"33.5\" class=\"a d\"/></svg>",
      "cap": "Two data points, one question"
    },
    {
      "title": "A homogeneous equation with a condition",
      "level": "Board 5 marks",
      "q": "Find the particular solution of $\\left[x\\sin^2\\left(\\dfrac{y}{x}\\right) - y\\right]dx + x\\,dy = 0$, given that $y = \\dfrac{\\pi}{4}$ when $x = 1$.",
      "hard": "The trigonometric function hides the type. Separating fails at once, and it is not linear because of $\\sin^2\\left(\\dfrac{y}{x}\\right)$. You have to notice that everything depends on $\\dfrac{y}{x}$.",
      "steps": [
        {
          "move": "Read",
          "think": "Write it as $\\dfrac{dy}{dx}$ = something. The $\\sin^2$ of $\\dfrac{y}{x}$ and the lone $\\dfrac{y}{x}$ both depend only on the ratio. So it is homogeneous.",
          "write": "$\\dfrac{dy}{dx} = \\dfrac{y}{x} - \\sin^2\\left(\\dfrac{y}{x}\\right)$"
        },
        {
          "move": "Plan",
          "think": "Put $y = vx$, so $\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$. The $v$ on both sides should cancel.",
          "write": "$v + x\\dfrac{dv}{dx} = v - \\sin^2 v \\Rightarrow x\\dfrac{dv}{dx} = -\\sin^2 v$",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"6\" y=\"14\" width=\"110\" height=\"40\" rx=\"8\" class=\"fs\"/><rect x=\"6\" y=\"14\" width=\"110\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"61\" y=\"31\" text-anchor=\"middle\" class=\"tn\">y = vx</text><text x=\"61\" y=\"47\" text-anchor=\"middle\" class=\"ts\">substitute</text><line x1=\"118\" y1=\"34\" x2=\"150\" y2=\"34\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"154\" y=\"14\" width=\"140\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"154\" y=\"14\" width=\"140\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"224\" y=\"31\" text-anchor=\"middle\" class=\"tn\">v + x dv/dx</text><text x=\"224\" y=\"47\" text-anchor=\"middle\" class=\"ts\">replaces dy/dx</text><text x=\"150\" y=\"82\" text-anchor=\"middle\" class=\"tn\">v + x dv/dx = v − sin² v</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"to\">the v cancels: x dv/dx = −sin² v</text></svg>",
          "cap": "Why the v terms cancel"
        },
        {
          "move": "Do",
          "think": "Separate: $\\dfrac{dv}{\\sin^2 v} = \\operatorname{cosec}^2 v\\,dv$, and $\\int \\operatorname{cosec}^2 v\\,dv = -\\cot v$.",
          "write": "$-\\operatorname{cosec}^2 v\\,dv = \\dfrac{dx}{x} \\Rightarrow \\cot v = \\log|x| + C$"
        },
        {
          "move": "Do",
          "think": "Use the condition: at $x = 1$, $v = \\dfrac{y}{x} = \\dfrac{\\pi}{4}$, and $\\cot\\dfrac{\\pi}{4} = 1$, $\\log 1 = 0$.",
          "write": "$1 = 0 + C \\Rightarrow C = 1$"
        },
        {
          "move": "Do",
          "think": "Put $v$ back as $\\dfrac{y}{x}$, and tidy $\\log|x| + 1 = \\log|x| + \\log e = \\log|ex|$.",
          "write": "$\\cot\\left(\\dfrac{y}{x}\\right) = \\log|ex|$"
        },
        {
          "move": "Check",
          "think": "At $(1, \\dfrac{\\pi}{4})$: left side $\\cot\\dfrac{\\pi}{4} = 1$, right side $\\log e = 1$. The condition holds. Differentiating $\\cot v = \\log x + 1$ gives $-\\operatorname{cosec}^2 v \\cdot v' = \\dfrac{1}{x}$, which is the separated equation again.",
          "write": "$\\cot\\dfrac{\\pi}{4} = 1 = \\log e$ ✓",
          "fig": "<svg viewBox=\"0 0 300 166\"><line x1=\"48\" y1=\"150\" x2=\"268\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"152\" x2=\"50\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"154\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"56\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"63.1,127.8 65.5,125.4 67.9,123.5 70.3,121.8 72.6,120.5 75,119.4 77.4,118.4 79.8,117.6 82.2,116.9 84.5,116.2 86.9,115.6 89.3,115 91.7,114.4 94.1,113.9 96.4,113.3 98.8,112.8 101.2,112.2 103.6,111.7 105.9,111.1 108.3,110.6 110.7,110 113.1,109.5 115.5,109 117.8,108.4 120.2,107.9 122.6,107.3 125,106.8 127.4,106.2 129.7,105.7 132.1,105.2 134.5,104.6 136.9,104.1 139.3,103.6 141.6,103 144,102.5 146.4,101.9 148.8,101.4 151.1,100.9 153.5,100.3 155.9,99.8 158.3,99.3 160.7,98.7 163,98.2 165.4,97.7 167.8,97.2 170.2,96.6 172.6,96.1 174.9,95.6 177.3,95.1 179.7,94.5 182.1,94 184.4,93.5 186.8,93 189.2,92.5 191.6,91.9 194,91.4 196.3,90.9 198.7,90.4 201.1,89.9 203.5,89.4 205.9,88.9 208.2,88.3 210.6,87.8 213,87.3 215.4,86.8 217.8,86.3 220.1,85.8 222.5,85.3 224.9,84.8 227.3,84.3 229.6,83.8 232,83.3 234.4,82.8 236.8,82.3 239.2,81.8 241.5,81.3 243.9,80.8 246.3,80.3 248.7,79.8 251.1,79.4 253.4,78.9\" class=\"k\"/><circle cx=\"115.6\" cy=\"108.9\" r=\"4\" class=\"dot\"/><text x=\"123.6\" y=\"124.9\" text-anchor=\"start\" class=\"to\">(1, π/4)</text><text x=\"253.4\" y=\"68.9\" text-anchor=\"end\" class=\"tg\">cot(y/x) = log|ex|</text></svg>",
          "cap": "The particular solution through (1, π/4)"
        }
      ],
      "answer": "$\\cot\\left(\\dfrac{y}{x}\\right) = \\log|ex|$",
      "carry": "If every $x$ and $y$ in the right side appears as $\\dfrac{y}{x}$, the equation is homogeneous, however strange the function. After $y = vx$, the $v$ terms usually cancel and the rest separates.",
      "fig": "<svg viewBox=\"0 0 300 172\"><line x1=\"48\" y1=\"138.7\" x2=\"258\" y2=\"138.7\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"64.3\" y1=\"152\" x2=\"64.3\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"142.7\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"70.3\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"64.3\" y1=\"138.7\" x2=\"242.9\" y2=\"103.3\" class=\"m d\"/><line x1=\"64.3\" y1=\"138.7\" x2=\"242.9\" y2=\"27.4\" class=\"a\"/><line x1=\"64.3\" y1=\"138.7\" x2=\"158\" y2=\"19.7\" class=\"m d\"/><circle cx=\"135.7\" cy=\"94.2\" r=\"4\" class=\"dot\"/><text x=\"143.7\" y=\"110.2\" text-anchor=\"start\" class=\"tn\">(1, π/4)</text><text x=\"250\" y=\"83.1\" text-anchor=\"end\" class=\"to\">y/x = π/4</text><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"ts\">Each ray from O has one value of y/x</text></svg>",
      "cap": "The condition fixes y/x = π/4 at x = 1"
    },
    {
      "title": "Linear, but in x",
      "level": "Board 5 marks · HOTS",
      "q": "Solve $y\\,dx - (x + 2y^2)\\,dy = 0$, given that $x = 3$ when $y = 1$ (take $y \\gt 0$).",
      "hard": "Written as $\\dfrac{dy}{dx} = \\dfrac{y}{x + 2y^2}$ it is not separable, not homogeneous and not linear in $y$. The idea is to swap the roles of $x$ and $y$.",
      "steps": [
        {
          "move": "Read",
          "think": "As $\\dfrac{dy}{dx}$ it is a mess: $y$ appears squared in the denominator. But $x$ appears only to the first power. So try $\\dfrac{dx}{dy}$.",
          "write": "$\\dfrac{dx}{dy} = \\dfrac{x + 2y^2}{y} = \\dfrac{x}{y} + 2y$"
        },
        {
          "move": "Recall",
          "think": "Linear in $x$: $\\dfrac{dx}{dy} + P_1x = Q_1$, with $P_1$, $Q_1$ functions of $y$. Here $P_1 = -\\dfrac{1}{y}$ and $Q_1 = 2y$.",
          "write": "$\\dfrac{dx}{dy} - \\dfrac{1}{y}x = 2y$"
        },
        {
          "move": "Do",
          "think": "Integrating factor: $e^{\\int -\\frac{1}{y}dy} = e^{-\\log y} = \\dfrac{1}{y}$, since $y \\gt 0$. No constant inside.",
          "write": "I.F. $= \\dfrac{1}{y}$"
        },
        {
          "move": "Do",
          "think": "Multiply through: the left side becomes the derivative of $x \\times$ I.F. with respect to $y$.",
          "write": "$\\dfrac{x}{y} = \\int 2y\\cdot\\dfrac{1}{y}\\,dy = 2y + C \\Rightarrow x = 2y^2 + Cy$"
        },
        {
          "move": "Do",
          "think": "Condition: $x = 3$ when $y = 1$.",
          "write": "$3 = 2 + C \\Rightarrow C = 1$, so $x = 2y^2 + y$"
        },
        {
          "move": "Check",
          "think": "From $x = 2y^2 + y$: $\\dfrac{dx}{dy} = 4y + 1$. The equation says $\\dfrac{dx}{dy} = \\dfrac{x + 2y^2}{y} = \\dfrac{4y^2 + y}{y} = 4y + 1$. They agree.",
          "write": "$4y + 1 = 4y + 1$ ✓",
          "fig": "<svg viewBox=\"0 0 300 166\"><line x1=\"38\" y1=\"138.2\" x2=\"264\" y2=\"138.2\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"51.7\" y1=\"152\" x2=\"51.7\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266\" y=\"142.2\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"57.7\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"51.7,138.2 52.3,137 52.9,135.8 53.6,134.6 54.4,133.4 55.2,132.3 56,131.1 56.9,129.9 57.8,128.7 58.8,127.5 59.8,126.3 60.9,125.2 62,124 63.2,122.8 64.4,121.6 65.7,120.4 67,119.3 68.3,118.1 69.7,116.9 71.2,115.7 72.7,114.5 74.2,113.3 75.8,112.2 77.5,111 79.1,109.8 80.9,108.6 82.6,107.4 84.5,106.2 86.3,105.1 88.2,103.9 90.2,102.7 92.2,101.5 94.3,100.3 96.4,99.1 98.5,98 100.7,96.8 103,95.6 105.2,94.4 107.6,93.2 110,92.1 112.4,90.9 114.9,89.7 117.4,88.5 120,87.3 122.6,86.1 125.2,85 127.9,83.8 130.7,82.6 133.5,81.4 136.3,80.2 139.2,79 142.2,77.9 145.2,76.7 148.2,75.5 151.3,74.3 154.4,73.1 157.6,71.9 160.8,70.8 164.1,69.6 167.4,68.4 170.8,67.2 174.2,66 177.6,64.9 181.1,63.7 184.7,62.5 188.3,61.3 191.9,60.1 195.6,58.9 199.3,57.8 203.1,56.6 207,55.4 210.8,54.2 214.8,53 218.7,51.8 222.7,50.7 226.8,49.5 230.9,48.3 235.1,47.1 239.3,45.9 243.5,44.7 247.8,43.6\" class=\"k\"/><circle cx=\"139.2\" cy=\"79\" r=\"4\" class=\"dot\"/><text x=\"147.2\" y=\"95\" text-anchor=\"start\" class=\"to\">(3, 1)</text><text x=\"235.6\" y=\"43.5\" text-anchor=\"end\" class=\"tg\">x = 2y² + y</text></svg>",
          "cap": "The solution curve through (3, 1)"
        }
      ],
      "answer": "$x = 2y^2 + y$",
      "carry": "If $y$ is awkward but $x$ appears only to the first power, turn the equation round and solve for $x$ as a function of $y$. Linear in $x$ is just as good as linear in $y$.",
      "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"2\" y=\"10\" width=\"140\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"2\" y=\"10\" width=\"140\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"72\" y=\"30\" text-anchor=\"middle\" class=\"tn\">dy/dx = y/(x + 2y²)</text><text x=\"72\" y=\"46\" text-anchor=\"middle\" class=\"ts\">messy in y</text><line x1=\"144\" y1=\"33\" x2=\"162\" y2=\"33\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"153\" y=\"24\" text-anchor=\"middle\" class=\"to\">flip</text><rect x=\"164\" y=\"10\" width=\"132\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"164\" y=\"10\" width=\"132\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"230\" y=\"30\" text-anchor=\"middle\" class=\"tn\">dx/dy = x/y + 2y</text><text x=\"230\" y=\"46\" text-anchor=\"middle\" class=\"ts\">linear in x</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">Treat x as the unknown function of y</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"ts\">condition: x = 3 when y = 1</text></svg>",
      "cap": "Turn the equation round"
    }
  ],
  "stuck": [
    {
      "move": "Change the form: find the hidden product",
      "how": "Rewrite exponentials and factorise brackets until the right side is (function of $x$) times (function of $y$).",
      "eg": "$\\dfrac{dy}{dx} = e^{x - y} + x^2e^{-y} = e^{-y}(e^x + x^2)$, so $e^y\\,dy = (e^x + x^2)\\,dx$ and $e^y = e^x + \\dfrac{x^3}{3} + C$.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"30\" y=\"8\" width=\"240\" height=\"38\" rx=\"8\" class=\"fs\"/><rect x=\"30\" y=\"8\" width=\"240\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"31.5\" text-anchor=\"middle\" class=\"tn\">e^(x − y) + x² e^(−y)</text><line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"162\" y=\"62\" text-anchor=\"start\" class=\"ts\">e^(x − y) = eˣ e^(−y)</text><rect x=\"30\" y=\"72\" width=\"240\" height=\"38\" rx=\"8\" class=\"fo\"/><rect x=\"30\" y=\"72\" width=\"240\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"95.5\" text-anchor=\"middle\" class=\"tn\">e^(−y) · (eˣ + x²)</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tg\">a function of y times a function of x</text></svg>",
      "cap": "Split the exponential to find the product"
    },
    {
      "move": "Swap the roles of x and y",
      "how": "If the equation is messy in $y$ but $x$ appears only to the first power, write it for $\\dfrac{dx}{dy}$.",
      "eg": "$\\dfrac{dy}{dx} = \\dfrac{y}{x + y^2}$ turns into $\\dfrac{dx}{dy} - \\dfrac{x}{y} = y$, which is linear in $x$: $x = y^2 + Cy$.",
      "fig": "<svg viewBox=\"0 0 300 130\"><text x=\"70\" y=\"20\" text-anchor=\"middle\" class=\"tn\">unknown y(x)</text><text x=\"230\" y=\"20\" text-anchor=\"middle\" class=\"to\">unknown x(y)</text><rect x=\"4\" y=\"30\" width=\"132\" height=\"44\" rx=\"8\" class=\"fs\"/><rect x=\"4\" y=\"30\" width=\"132\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"70\" y=\"49\" text-anchor=\"middle\" class=\"tn\">dy/dx = y/(x + y²)</text><text x=\"70\" y=\"65\" text-anchor=\"middle\" class=\"ts\">not linear in y</text><line x1=\"138\" y1=\"52\" x2=\"164\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"166\" y=\"30\" width=\"130\" height=\"44\" rx=\"8\" class=\"fo\"/><rect x=\"166\" y=\"30\" width=\"130\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"231\" y=\"49\" text-anchor=\"middle\" class=\"tn\">dx/dy − x/y = y</text><text x=\"231\" y=\"65\" text-anchor=\"middle\" class=\"ts\">linear in x</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"tg\">I.F. = 1/y, so x/y = y + C</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"tg\">x = y² + Cy</text></svg>",
      "cap": "Swap which variable is the unknown"
    },
    {
      "move": "Draw the family of curves",
      "how": "Sketch the general solution for a few values of $C$. A condition is a point, and it picks the one curve through it.",
      "eg": "$\\dfrac{dy}{dx} = -y$ gives $y = Ce^{-x}$. The condition $y(0) = 3$ picks $C = 3$, the curve through $(0, 3)$.",
      "fig": "<svg viewBox=\"0 0 300 176\"><line x1=\"48\" y1=\"146.9\" x2=\"268\" y2=\"146.9\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"158\" x2=\"110\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"150.9\" text-anchor=\"start\" class=\"ts\">x</text><text x=\"116\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"50,96.8 52.6,99.3 55.3,101.8 57.9,104.1 60.5,106.3 63.1,108.4 65.8,110.3 68.4,112.2 71,114 73.6,115.7 76.3,117.3 78.9,118.8 81.5,120.2 84.1,121.6 86.8,122.9 89.4,124.1 92,125.3 94.6,126.4 97.3,127.4 99.9,128.4 102.5,129.4 105.1,130.3 107.8,131.1 110.4,131.9 113,132.7 115.6,133.4 118.2,134.1 120.9,134.8 123.5,135.4 126.1,136 128.8,136.6 131.4,137.1 134,137.6 136.6,138.1 139.3,138.5 141.9,139 144.5,139.4 147.1,139.7 149.8,140.1 152.4,140.5 155,140.8 157.6,141.1 160.3,141.4 162.9,141.7 165.5,142 168.1,142.2 170.8,142.5 173.4,142.7 176,142.9 178.6,143.1 181.3,143.3 183.9,143.5 186.5,143.7 189.1,143.8 191.8,144 194.4,144.1 197,144.3 199.6,144.4 202.3,144.5 204.9,144.7 207.5,144.8 210.1,144.9 212.8,145 215.4,145.1 218,145.2 220.6,145.3 223.3,145.4 225.9,145.4 228.5,145.5 231.1,145.6 233.8,145.7 236.4,145.7 239,145.8 241.6,145.9 244.3,145.9 246.9,146 249.5,146 252.1,146.1 254.8,146.1 257.4,146.1 260,146.2\" class=\"k1\"/><polyline points=\"50,46.6 52.6,51.8 55.3,56.6 57.9,61.2 60.5,65.6 63.1,69.8 65.8,73.7 68.4,77.5 71,81 73.6,84.4 76.3,87.6 78.9,90.6 81.5,93.5 84.1,96.2 86.8,98.8 89.4,101.3 92,103.6 94.6,105.8 97.3,107.9 99.9,109.9 102.5,111.8 105.1,113.6 107.8,115.3 110.4,116.9 113,118.5 115.6,119.9 118.2,121.3 120.9,122.6 123.5,123.9 126.1,125.1 128.8,126.2 131.4,127.2 134,128.2 136.6,129.2 139.3,130.1 141.9,131 144.5,131.8 147.1,132.6 149.8,133.3 152.4,134 155,134.7 157.6,135.3 160.3,135.9 162.9,136.4 165.5,137 168.1,137.5 170.8,138 173.4,138.4 176,138.9 178.6,139.3 181.3,139.7 183.9,140 186.5,140.4 189.1,140.7 191.8,141 194.4,141.3 197,141.6 199.6,141.9 202.3,142.2 204.9,142.4 207.5,142.6 210.1,142.9 212.8,143.1 215.4,143.3 218,143.5 220.6,143.6 223.3,143.8 225.9,144 228.5,144.1 231.1,144.3 233.8,144.4 236.4,144.5 239,144.6 241.6,144.8 244.3,144.9 246.9,145 249.5,145.1 252.1,145.2 254.8,145.3 257.4,145.4 260,145.4\" class=\"k1\"/><polyline points=\"71.7,17 74.1,23 76.4,28.7 78.8,34.1 81.1,39.3 83.5,44.3 85.8,49 88.2,53.5 90.6,57.8 92.9,61.9 95.3,65.8 97.6,69.5 100,73.1 102.3,76.5 104.7,79.7 107,82.8 109.4,85.8 111.7,88.6 114.1,91.3 116.4,93.8 118.8,96.3 121.1,98.6 123.5,100.8 125.9,102.9 128.2,105 130.6,106.9 132.9,108.7 135.3,110.5 137.6,112.2 140,113.8 142.3,115.3 144.7,116.7 147,118.1 149.4,119.5 151.7,120.7 154.1,121.9 156.4,123.1 158.8,124.2 161.2,125.2 163.5,126.2 165.9,127.2 168.2,128.1 170.6,128.9 172.9,129.8 175.3,130.6 177.6,131.3 180,132 182.3,132.7 184.7,133.4 187,134 189.4,134.6 191.8,135.2 194.1,135.7 196.5,136.2 198.8,136.7 201.2,137.2 203.5,137.6 205.9,138.1 208.2,138.5 210.6,138.9 212.9,139.2 215.3,139.6 217.6,139.9 220,140.2 222.3,140.5 224.7,140.8 227.1,141.1 229.4,141.4 231.8,141.6 234.1,141.9 236.5,142.1 238.8,142.3 241.2,142.6 243.5,142.8 245.9,142.9 248.2,143.1 250.6,143.3 252.9,143.5 255.3,143.6 257.6,143.8 260,143.9\" class=\"k1\"/><polyline points=\"92,17 94.1,22.4 96.2,27.5 98.3,32.4 100.4,37.1 102.5,41.6 104.6,46 106.7,50.1 108.8,54.1 110.9,57.9 113,61.6 115.1,65.1 117.2,68.5 119.3,71.7 121.4,74.8 123.5,77.7 125.6,80.6 127.7,83.3 129.8,85.9 131.9,88.4 134,90.9 136.1,93.2 138.2,95.4 140.3,97.5 142.4,99.5 144.5,101.5 146.6,103.3 148.7,105.1 150.8,106.9 152.9,108.5 155,110.1 157.1,111.6 159.2,113.1 161.3,114.4 163.4,115.8 165.5,117.1 167.6,118.3 169.7,119.5 171.8,120.6 173.9,121.7 176,122.7 178.1,123.7 180.2,124.7 182.3,125.6 184.4,126.5 186.5,127.3 188.6,128.1 190.7,128.9 192.8,129.6 194.9,130.3 197,131 199.1,131.7 201.2,132.3 203.3,132.9 205.4,133.5 207.5,134 209.6,134.6 211.7,135.1 213.8,135.6 215.9,136 218,136.5 220.1,136.9 222.2,137.3 224.3,137.7 226.4,138.1 228.5,138.5 230.6,138.8 232.7,139.1 234.8,139.5 236.9,139.8 239,140.1 241.1,140.4 243.2,140.6 245.3,140.9 247.4,141.1 249.5,141.4 251.6,141.6 253.7,141.8 255.8,142 257.9,142.2 260,142.4\" class=\"a w3\"/><circle cx=\"110\" cy=\"56.3\" r=\"5\" class=\"dot\"/><text x=\"122\" y=\"58.3\" text-anchor=\"start\" class=\"to\">(0, 3)</text><text x=\"190\" y=\"98.6\" text-anchor=\"start\" class=\"tn\">y = Ce^(−x)</text><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"ts\">The point picks C = 3</text></svg>",
      "cap": "A family of curves, one through each point"
    },
    {
      "move": "Use symmetry: the scaling test",
      "how": "Replace $x$ by $2x$ and $y$ by $2y$. If the right side does not change, the equation is homogeneous.",
      "eg": "$\\dfrac{x^2 + y^2}{xy}$ at $(1, 2)$ and at $(2, 4)$: both give $\\dfrac{5}{2}$. So put $y = vx$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"16\" width=\"110\" height=\"26\" class=\"fn\"/><rect x=\"40\" y=\"16\" width=\"110\" height=\"26\" class=\"k1\"/><rect x=\"150\" y=\"16\" width=\"110\" height=\"26\" class=\"fn\"/><rect x=\"150\" y=\"16\" width=\"110\" height=\"26\" class=\"k1\"/><text x=\"95\" y=\"34\" text-anchor=\"middle\" class=\"tn\">(x, y)</text><text x=\"205\" y=\"34\" text-anchor=\"middle\" class=\"tn\">(x² + y²)/(xy)</text><rect x=\"40\" y=\"42\" width=\"110\" height=\"26\" class=\"fw\"/><rect x=\"40\" y=\"42\" width=\"110\" height=\"26\" class=\"k1\"/><rect x=\"150\" y=\"42\" width=\"110\" height=\"26\" class=\"fw\"/><rect x=\"150\" y=\"42\" width=\"110\" height=\"26\" class=\"k1\"/><text x=\"95\" y=\"60\" text-anchor=\"middle\" class=\"t\">(1, 2)</text><text x=\"205\" y=\"60\" text-anchor=\"middle\" class=\"to\">5/2</text><rect x=\"40\" y=\"68\" width=\"110\" height=\"26\" class=\"fw\"/><rect x=\"40\" y=\"68\" width=\"110\" height=\"26\" class=\"k1\"/><rect x=\"150\" y=\"68\" width=\"110\" height=\"26\" class=\"fw\"/><rect x=\"150\" y=\"68\" width=\"110\" height=\"26\" class=\"k1\"/><text x=\"95\" y=\"86\" text-anchor=\"middle\" class=\"t\">(2, 4)</text><text x=\"205\" y=\"86\" text-anchor=\"middle\" class=\"to\">5/2</text><rect x=\"40\" y=\"94\" width=\"110\" height=\"26\" class=\"fw\"/><rect x=\"40\" y=\"94\" width=\"110\" height=\"26\" class=\"k1\"/><rect x=\"150\" y=\"94\" width=\"110\" height=\"26\" class=\"fw\"/><rect x=\"150\" y=\"94\" width=\"110\" height=\"26\" class=\"k1\"/><text x=\"95\" y=\"112\" text-anchor=\"middle\" class=\"t\">(3, 6)</text><text x=\"205\" y=\"112\" text-anchor=\"middle\" class=\"to\">5/2</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"tg\">Scale x and y together: no change</text></svg>",
      "cap": "The scaling test for a homogeneous equation"
    },
    {
      "move": "Borrow a solved pattern",
      "how": "Many word problems are the same equation in disguise. Recognise it and reuse the known solution.",
      "eg": "\"Grows at a rate proportional to the amount\": $y = y_0e^{kt}$, and the doubling time is $\\dfrac{\\log 2}{k}$, whatever is growing.",
      "fig": "<svg viewBox=\"0 0 300 186\"><line x1=\"48\" y1=\"146\" x2=\"258\" y2=\"146\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"148\" x2=\"50\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"150\" text-anchor=\"start\" class=\"ts\">t</text><text x=\"56\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"50,132.1 52.4,131.7 54.7,131.3 57.1,130.9 59.4,130.5 61.8,130 64.1,129.6 66.5,129.1 68.8,128.7 71.2,128.2 73.5,127.7 75.9,127.2 78.2,126.6 80.6,126.1 82.9,125.5 85.3,124.9 87.6,124.3 90,123.7 92.4,123.1 94.7,122.5 97.1,121.8 99.4,121.1 101.8,120.4 104.1,119.7 106.5,119 108.8,118.2 111.2,117.4 113.5,116.6 115.9,115.8 118.2,115 120.6,114.1 122.9,113.2 125.3,112.3 127.6,111.3 130,110.3 132.4,109.3 134.7,108.3 137.1,107.2 139.4,106.2 141.8,105 144.1,103.9 146.5,102.7 148.8,101.5 151.2,100.2 153.5,98.9 155.9,97.6 158.2,96.3 160.6,94.9 162.9,93.4 165.3,91.9 167.6,90.4 170,88.9 172.4,87.3 174.7,85.6 177.1,83.9 179.4,82.2 181.8,80.4 184.1,78.5 186.5,76.6 188.8,74.7 191.2,72.7 193.5,70.6 195.9,68.5 198.2,66.3 200.6,64.1 202.9,61.8 205.3,59.4 207.6,57 210,54.5 212.4,51.9 214.7,49.2 217.1,46.5 219.4,43.7 221.8,40.8 224.1,37.9 226.5,34.8 228.8,31.7 231.2,28.5 233.5,25.2 235.9,21.8 238.2,18.3\" class=\"k\"/><line x1=\"108.8\" y1=\"146\" x2=\"108.8\" y2=\"118.2\" class=\"m d\"/><circle cx=\"108.8\" cy=\"118.2\" r=\"3.5\" class=\"dot\"/><line x1=\"167.6\" y1=\"146\" x2=\"167.6\" y2=\"90.4\" class=\"m d\"/><circle cx=\"167.6\" cy=\"90.4\" r=\"3.5\" class=\"dot\"/><line x1=\"226.5\" y1=\"146\" x2=\"226.5\" y2=\"34.8\" class=\"m d\"/><circle cx=\"226.5\" cy=\"34.8\" r=\"3.5\" class=\"dot\"/><line x1=\"47\" y1=\"132.1\" x2=\"53\" y2=\"132.1\" class=\"k1\"/><text x=\"44\" y=\"136.1\" text-anchor=\"end\" class=\"ts\">y₀</text><text x=\"102.8\" y=\"114.2\" text-anchor=\"end\" class=\"ts\">2y₀</text><text x=\"161.6\" y=\"88.4\" text-anchor=\"end\" class=\"ts\">4y₀</text><text x=\"220.5\" y=\"38.8\" text-anchor=\"end\" class=\"ts\">8y₀</text><text x=\"108.8\" y=\"161\" text-anchor=\"middle\" class=\"ts\">log 2/k</text><text x=\"150\" y=\"182\" text-anchor=\"middle\" class=\"ts\">y = y₀e^(kt): equal doubling times</text></svg>",
      "cap": "Growth proportional to the amount"
    },
    {
      "move": "Check by substituting back",
      "how": "Differentiate your answer and put it into the equation. It must hold for every $x$.",
      "eg": "For $\\dfrac{dy}{dx} - \\dfrac{y}{x} = x$, test $y = x^2 + Cx$: $\\dfrac{dy}{dx} = 2x + C$ and $\\dfrac{y}{x} = x + C$, difference $x$ ✓.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"90\" y=\"6\" width=\"120\" height=\"32\" rx=\"8\" class=\"fs\"/><rect x=\"90\" y=\"6\" width=\"120\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"26.5\" text-anchor=\"middle\" class=\"tn\">y = x² + Cx</text><line x1=\"130\" y1=\"40\" x2=\"80\" y2=\"62\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"170\" y1=\"40\" x2=\"220\" y2=\"62\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"10\" y=\"64\" width=\"130\" height=\"32\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"64\" width=\"130\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"75\" y=\"84.5\" text-anchor=\"middle\" class=\"tn\">dy/dx = 2x + C</text><rect x=\"160\" y=\"64\" width=\"130\" height=\"32\" rx=\"8\" class=\"fn\"/><rect x=\"160\" y=\"64\" width=\"130\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"225\" y=\"84.5\" text-anchor=\"middle\" class=\"tn\">y/x = x + C</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"tg\">difference: x, as the equation says ✓</text></svg>",
      "cap": "Differentiate and substitute"
    }
  ],
  "checks": [
    "The general solution has as many arbitrary constants as the order; a particular solution has none.",
    "Differentiate your answer and substitute: the equation must hold for every $x$, and the condition at its point.",
    "In a linear equation, multiply $Q$ by the integrating factor too, and do not add a constant inside $e^{\\int P\\,dx}$.",
    "After $y = vx$, put $v = \\dfrac{y}{x}$ back. In growth problems, a growing quantity needs $k \\gt 0$, a decaying one $k \\lt 0$."
  ],
  "life": {
    "examples": [
      {
        "title": "Continuous growth",
        "q": "In a bank, the principal grows continuously at the rate of $5\\%$ per year. In how many years does ₹1000 double?",
        "life": "Money in a savings account or a fixed deposit earns interest on interest. The more often interest is added (yearly, quarterly, daily), the closer the growth comes to continuous growth, where the money grows at a rate proportional to the amount.",
        "solve": "The real thing says: interest on interest means the growth rate is proportional to the amount, so expect exponential growth and a doubling time that does not depend on the ₹1000. Prove it: $\\dfrac{dP}{dt} = \\dfrac{5}{100}P$, so $P = 1000e^{t/20}$. Doubling: $e^{t/20} = 2$, so $t = 20\\log 2 \\approx 13.86$ years.",
        "cap": "The deposit doubles after about 13.86 years (t in years)",
        "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"58\" y1=\"150\" x2=\"270\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"152\" x2=\"60\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272\" y=\"154\" text-anchor=\"start\" class=\"ts\">t</text><text x=\"66\" y=\"12\" text-anchor=\"start\" class=\"ts\">₹</text><polyline points=\"60,91.7 62.5,91.1 64.9,90.5 67.4,89.9 69.8,89.3 72.3,88.7 74.7,88 77.2,87.4 79.6,86.7 82.1,86.1 84.5,85.4 87,84.7 89.4,84.1 91.9,83.4 94.3,82.7 96.8,82 99.2,81.3 101.7,80.6 104.1,79.9 106.6,79.1 109,78.4 111.5,77.7 113.9,76.9 116.4,76.1 118.8,75.4 121.3,74.6 123.7,73.8 126.2,73 128.6,72.2 131.1,71.4 133.5,70.6 136,69.8 138.4,69 140.9,68.1 143.3,67.3 145.8,66.4 148.2,65.5 150.7,64.7 153.1,63.8 155.6,62.9 158,62 160.5,61.1 162.9,60.2 165.4,59.2 167.8,58.3 170.3,57.3 172.7,56.4 175.2,55.4 177.6,54.4 180.1,53.4 182.5,52.4 185,51.4 187.4,50.4 189.9,49.4 192.3,48.3 194.8,47.3 197.2,46.2 199.7,45.1 202.1,44 204.6,42.9 207,41.8 209.5,40.7 211.9,39.6 214.4,38.4 216.8,37.3 219.3,36.1 221.7,34.9 224.2,33.7 226.7,32.5 229.1,31.3 231.6,30.1 234,28.8 236.5,27.6 238.9,26.3 241.4,25 243.8,23.7 246.3,22.4 248.7,21.1 251.2,19.8 253.6,18.4 256.1,17.1\" class=\"k\"/><line x1=\"57\" y1=\"91.7\" x2=\"63\" y2=\"91.7\" class=\"k1\"/><text x=\"54\" y=\"95.7\" text-anchor=\"end\" class=\"ts\">1000</text><line x1=\"57\" y1=\"33.5\" x2=\"63\" y2=\"33.5\" class=\"k1\"/><text x=\"54\" y=\"37.5\" text-anchor=\"end\" class=\"ts\">2000</text><line x1=\"60\" y1=\"33.5\" x2=\"224.7\" y2=\"33.5\" class=\"m d\"/><line x1=\"224.7\" y1=\"150\" x2=\"224.7\" y2=\"33.5\" class=\"a d\"/><circle cx=\"224.7\" cy=\"33.5\" r=\"4\" class=\"dot\"/><text x=\"224.7\" y=\"165\" text-anchor=\"middle\" class=\"to\">13.86</text><text x=\"65.9\" y=\"48\" text-anchor=\"start\" class=\"tn\">P = 1000 e^(t/20)</text></svg>"
      },
      {
        "title": "Newton's law of cooling",
        "q": "A cup of tea at $90^\\circ\\text{C}$ is left in a room at $30^\\circ\\text{C}$ and cools to $60^\\circ\\text{C}$ in 5 minutes. If the rate of cooling is proportional to the difference between the temperature of the tea and that of the room, when will the tea be at $45^\\circ\\text{C}$?",
        "life": "A hot cup of tea cools quickly at first, then more and more slowly as it gets close to room temperature. It settles at about room temperature.",
        "solve": "The real thing says: the gap to the room shrinks by the same fraction in equal times. The gap fell from $60^\\circ$ to $30^\\circ$ in 5 minutes, so after 5 more minutes it is $15^\\circ$: the tea is at $45^\\circ\\text{C}$ at 10 minutes. Prove it: $\\dfrac{dT}{dt} = -k(T - 30)$ gives $T - 30 = 60e^{-kt}$. From $T(5) = 60$, $e^{-5k} = \\dfrac{1}{2}$. For $T = 45$, $e^{-kt} = \\dfrac{1}{4} = \\left(e^{-5k}\\right)^2$, so $t = 10$ minutes.",
        "cap": "The gap to the room halves every 5 minutes (t in minutes)",
        "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"48\" y1=\"150\" x2=\"270\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"152\" x2=\"50\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272\" y=\"154\" text-anchor=\"start\" class=\"ts\">t</text><text x=\"56\" y=\"10\" text-anchor=\"start\" class=\"ts\">T (°C)</text><polyline points=\"50,27.6 52.6,29.9 55.1,32.1 57.7,34.3 60.3,36.4 62.9,38.5 65.4,40.5 68,42.4 70.6,44.3 73.1,46.1 75.7,47.9 78.3,49.6 80.9,51.3 83.4,52.9 86,54.5 88.6,56.1 91.2,57.6 93.7,59 96.3,60.4 98.9,61.8 101.4,63.1 104,64.4 106.6,65.7 109.2,66.9 111.7,68.1 114.3,69.3 116.9,70.4 119.4,71.5 122,72.6 124.6,73.6 127.2,74.6 129.7,75.6 132.3,76.5 134.9,77.4 137.5,78.3 140,79.2 142.6,80 145.2,80.9 147.7,81.7 150.3,82.4 152.9,83.2 155.5,83.9 158,84.6 160.6,85.3 163.2,86 165.7,86.7 168.3,87.3 170.9,87.9 173.5,88.5 176,89.1 178.6,89.7 181.2,90.2 183.7,90.8 186.3,91.3 188.9,91.8 191.5,92.3 194,92.7 196.6,93.2 199.2,93.7 201.8,94.1 204.3,94.5 206.9,94.9 209.5,95.3 212,95.7 214.6,96.1 217.2,96.5 219.8,96.8 222.3,97.2 224.9,97.5 227.5,97.9 230,98.2 232.6,98.5 235.2,98.8 237.8,99.1 240.3,99.4 242.9,99.6 245.5,99.9 248,100.2 250.6,100.4 253.2,100.7 255.8,100.9\" class=\"k\"/><line x1=\"50\" y1=\"109.2\" x2=\"255.8\" y2=\"109.2\" class=\"a d\"/><text x=\"255.8\" y=\"123.2\" text-anchor=\"end\" class=\"to\">room 30</text><circle cx=\"50\" cy=\"27.6\" r=\"4\" class=\"dot\"/><circle cx=\"112.4\" cy=\"68.4\" r=\"4\" class=\"dot\"/><circle cx=\"174.7\" cy=\"88.8\" r=\"4\" class=\"dot\"/><text x=\"58\" y=\"29.6\" text-anchor=\"start\" class=\"tn\">90</text><text x=\"118.4\" y=\"62.4\" text-anchor=\"start\" class=\"tn\">60 at 5 min</text><text x=\"180.7\" y=\"80.8\" text-anchor=\"start\" class=\"tn\">45 at ?</text></svg>"
      },
      {
        "title": "Radioactive decay and half-life",
        "q": "A radioactive substance decays at a rate proportional to the amount present. Carbon-14 has a half-life of about 5730 years. What fraction remains after 11 460 years, and after how many years does one-eighth remain?",
        "life": "Archaeologists date ancient wood, bone and cloth by measuring how much carbon-14 is left in them. Living things keep taking it in; after death no new carbon-14 comes in, and what is left decays with a half-life of about 5730 years.",
        "solve": "The real thing says: the same fraction disappears in each equal time, so the amount halves every 5730 years: expect $\\dfrac{1}{4}$ after two half-lives and $\\dfrac{1}{8}$ after three. Prove it: $\\dfrac{dN}{dt} = -\\lambda N$ gives $N = N_0e^{-\\lambda t}$ with $e^{-5730\\lambda} = \\dfrac{1}{2}$, so $\\dfrac{N}{N_0} = \\left(\\dfrac{1}{2}\\right)^{t/5730}$. At $t = 11\\,460$ this is $\\dfrac{1}{4}$, and $\\dfrac{1}{8}$ needs $t = 3 \\times 5730 = 17\\,190$ years.",
        "cap": "Each half-life halves what is left (t in years)",
        "fig": "<svg viewBox=\"0 0 300 166\"><line x1=\"48\" y1=\"140\" x2=\"270\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"142\" x2=\"50\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272\" y=\"144\" text-anchor=\"start\" class=\"ts\">t</text><text x=\"56\" y=\"12\" text-anchor=\"start\" class=\"ts\">N/N₀</text><polyline points=\"50,32.2 52.5,35.4 55,38.5 57.6,41.5 60.1,44.5 62.6,47.3 65.1,50.1 67.7,52.7 70.2,55.3 72.7,57.9 75.2,60.3 77.8,62.7 80.3,65 82.8,67.2 85.3,69.4 87.9,71.5 90.4,73.5 92.9,75.5 95.4,77.4 98,79.3 100.5,81.1 103,82.9 105.5,84.6 108,86.2 110.6,87.8 113.1,89.4 115.6,90.9 118.1,92.3 120.7,93.8 123.2,95.1 125.7,96.5 128.2,97.8 130.8,99 133.3,100.3 135.8,101.4 138.3,102.6 140.9,103.7 143.4,104.8 145.9,105.8 148.4,106.8 151,107.8 153.5,108.8 156,109.7 158.5,110.6 161,111.5 163.6,112.3 166.1,113.2 168.6,114 171.1,114.7 173.7,115.5 176.2,116.2 178.7,116.9 181.2,117.6 183.8,118.3 186.3,118.9 188.8,119.6 191.3,120.2 193.9,120.8 196.4,121.3 198.9,121.9 201.4,122.4 204,123 206.5,123.5 209,124 211.5,124.4 214,124.9 216.6,125.3 219.1,125.8 221.6,126.2 224.1,126.6 226.7,127 229.2,127.4 231.7,127.8 234.2,128.1 236.8,128.5 239.3,128.8 241.8,129.2 244.3,129.5 246.9,129.8 249.4,130.1 251.9,130.4\" class=\"k\"/><line x1=\"107.8\" y1=\"140\" x2=\"107.8\" y2=\"86.1\" class=\"m d\"/><circle cx=\"107.8\" cy=\"86.1\" r=\"3.5\" class=\"dot\"/><text x=\"113.8\" y=\"80.1\" text-anchor=\"start\" class=\"to\">½</text><line x1=\"165.7\" y1=\"140\" x2=\"165.7\" y2=\"113\" class=\"m d\"/><circle cx=\"165.7\" cy=\"113\" r=\"3.5\" class=\"dot\"/><text x=\"171.7\" y=\"107\" text-anchor=\"start\" class=\"to\">¼</text><line x1=\"223.5\" y1=\"140\" x2=\"223.5\" y2=\"126.5\" class=\"m d\"/><circle cx=\"223.5\" cy=\"126.5\" r=\"3.5\" class=\"dot\"/><text x=\"229.5\" y=\"120.5\" text-anchor=\"start\" class=\"to\">⅛</text><line x1=\"47\" y1=\"32.2\" x2=\"53\" y2=\"32.2\" class=\"k1\"/><text x=\"44\" y=\"36.2\" text-anchor=\"end\" class=\"ts\">1</text><text x=\"107.8\" y=\"155\" text-anchor=\"middle\" class=\"ts\">5730</text><text x=\"165.7\" y=\"155\" text-anchor=\"middle\" class=\"ts\">11 460</text><text x=\"223.5\" y=\"155\" text-anchor=\"middle\" class=\"ts\">17 190</text></svg>"
      }
    ]
  }
};
