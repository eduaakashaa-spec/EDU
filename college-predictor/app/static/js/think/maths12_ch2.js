/* Maths Studio (Class 12), Chapter 2 Inverse Trigonometric Functions: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch2",
  "model": {
    "name": "Branch first, then the angle",
    "idea": "Every question in this chapter turns on one fact: an inverse trigonometric function gives back only one angle, the one inside its principal value branch. Name the branch, turn the inverse into an ordinary trigonometric statement, find an angle, and move it into the branch before you write it down.",
    "steps": [
      {
        "k": "Name the branch",
        "ask": "Which inverse function is on the outside, and what is its principal value branch?",
        "tip": "$\\sin^{-1}$, $\\tan^{-1}$, $\\text{cosec}^{-1}$: centred on $0$, between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$. $\\cos^{-1}$, $\\cot^{-1}$, $\\sec^{-1}$: between $0$ and $\\pi$."
      },
      {
        "k": "Check the domain",
        "ask": "Is the input allowed at all?",
        "tip": "$\\sin^{-1}x$ and $\\cos^{-1}x$ need $|x| \\le 1$. $\\sec^{-1}x$ and $\\text{cosec}^{-1}x$ need $|x| \\ge 1$. $\\tan^{-1}x$ and $\\cot^{-1}x$ accept every real $x$."
      },
      {
        "k": "Turn it around",
        "ask": "If $y = \\sin^{-1}x$, what ordinary trigonometric equation does $y$ satisfy?",
        "tip": "Write $\\sin y = x$ with $y$ in the branch. Now it is a Class 11 question about a known angle."
      },
      {
        "k": "Bring the angle home",
        "ask": "Is my angle inside the branch? If not, which identity moves it in without changing the ratio?",
        "tip": "For sine use $\\pi - \\theta$ (or subtract $2\\pi$). For cosine use $2\\pi - \\theta$ or $-\\theta$. For tangent add or subtract $\\pi$."
      },
      {
        "k": "Check the address",
        "ask": "Does my final angle lie in the branch, and does it give back the original ratio?",
        "tip": "$\\cos^{-1}$ of anything is never negative and never more than $\\pi$. $\\tan^{-1}$ of anything lies strictly between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$."
      }
    ],
    "cues": [
      [
        "principal value of a negative input",
        "$\\sin^{-1}$, $\\tan^{-1}$: a negative angle. $\\cos^{-1}$, $\\cot^{-1}$: $\\pi$ minus the acute angle"
      ],
      [
        "$\\sin^{-1}(\\sin\\theta)$, $\\cos^{-1}(\\cos\\theta)$ or $\\tan^{-1}(\\tan\\theta)$",
        "is $\\theta$ already in the branch? If not, rewrite the ratio with an angle that is"
      ],
      [
        "domain of $\\sin^{-1}$ or $\\cos^{-1}$ of an expression",
        "put the expression between $-1$ and $1$ and solve both inequalities"
      ],
      [
        "$\\sqrt{1 + x^2}$ or $\\sqrt{1 - x^2}$ inside an inverse function",
        "substitute $x = \\tan\\theta$ or $x = \\sin\\theta$, and state the interval of $\\theta$"
      ],
      [
        "a trigonometric ratio of an inverse, such as $\\cos(\\tan^{-1}x)$",
        "call the angle $\\theta$ and draw a right triangle with $\\tan\\theta = x$"
      ],
      [
        "graph of an inverse trigonometric function",
        "reflect the restricted trigonometric graph in the line $y = x$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"13.6\" y1=\"100\" x2=\"186.4\" y2=\"100\" class=\"m\"/><line x1=\"100\" y1=\"13.6\" x2=\"100\" y2=\"186.4\" class=\"m\"/><circle cx=\"100\" cy=\"100\" r=\"64\" class=\"k1\"/><path d=\"M100 178 A78 78 0 0 0 100 22\" class=\"a w3\"/><path d=\"M164 100 A64 64 0 0 0 36 100\" class=\"k w3\"/><text x=\"108\" y=\"16\" text-anchor=\"start\" class=\"ts\">π/2</text><text x=\"108\" y=\"194\" text-anchor=\"start\" class=\"ts\">−π/2</text><text x=\"30\" y=\"94\" text-anchor=\"end\" class=\"ts\">π</text><text x=\"190\" y=\"116\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"205\" y=\"60\" text-anchor=\"start\" class=\"to\">sin⁻¹, tan⁻¹</text><text x=\"205\" y=\"76\" text-anchor=\"start\" class=\"ts\">right half</text><text x=\"205\" y=\"130\" text-anchor=\"start\" class=\"tn\">cos⁻¹, cot⁻¹</text><text x=\"205\" y=\"146\" text-anchor=\"start\" class=\"ts\">upper half</text></svg>",
    "cap": "Each family of inverses has its own half of the circle"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is the principal branch of $\\cos^{-1}$ taken as $[0, \\pi]$ and not $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$ like $\\sin^{-1}$?",
      "hint": "On $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$, compare $\\cos\\dfrac{\\pi}{3}$ with $\\cos\\left(-\\dfrac{\\pi}{3}\\right)$. Which values from $-1$ to $1$ does cosine actually reach on that interval?",
      "answer": "A branch must be an interval on which cosine takes every value from $-1$ to $1$ exactly once. On $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$ cosine fails both ways: it takes each positive value twice, since $\\cos(-\\theta) = \\cos\\theta$, and it never takes negative values. On $[0, \\pi]$ cosine falls steadily from $1$ to $-1$, so each value comes exactly once and the inverse exists.",
      "fig": "<svg viewBox=\"0 0 290 200\"><line x1=\"26\" y1=\"70\" x2=\"276\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"114.4\" y1=\"124\" x2=\"114.4\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"276\" y=\"85\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"121.4\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"44.6,70 46,68.8 47.4,67.6 48.9,66.3 50.3,65.1 51.7,63.9 53.1,62.7 54.5,61.5 55.9,60.4 57.3,59.2 58.7,58 60.1,56.9 61.5,55.7 62.9,54.6 64.4,53.5 65.8,52.4 67.2,51.3 68.6,50.3 70,49.2 71.4,48.2 72.8,47.2 74.2,46.3 75.6,45.3 77,44.4 78.4,43.5 79.8,42.6 81.3,41.8 82.7,41 84.1,40.2 85.5,39.4 86.9,38.7 88.3,38 89.7,37.3 91.1,36.7 92.5,36.1 93.9,35.6 95.3,35 96.7,34.5 98.2,34.1 99.6,33.7 101,33.3 102.4,32.9 103.8,32.6 105.2,32.4 106.6,32.1 108,31.9 109.4,31.8 110.8,31.7 112.2,31.6 113.7,31.5 115.1,31.5 116.5,31.6 117.9,31.7 119.3,31.8 120.7,31.9 122.1,32.1 123.5,32.3 124.9,32.6 126.3,32.9 127.7,33.2 129.1,33.6 130.6,34 132,34.5 133.4,35 134.8,35.5 136.2,36 137.6,36.6 139,37.3 140.4,37.9 141.8,38.6 143.2,39.3 144.6,40.1 146,40.9 147.5,41.7 148.9,42.5 150.3,43.4 151.7,44.3 153.1,45.2 154.5,46.1 155.9,47.1 157.3,48.1 158.7,49.1 160.1,50.1 161.5,51.2 162.9,52.3 164.4,53.3 165.8,54.5 167.2,55.6 168.6,56.7 170,57.9 171.4,59 172.8,60.2 174.2,61.4 175.6,62.6 177,63.8 178.4,65 179.9,66.2 181.3,67.4 182.7,68.6 184.1,69.8 185.5,71.1 186.9,72.3 188.3,73.5 189.7,74.7 191.1,75.9 192.5,77.1 193.9,78.3 195.3,79.5 196.8,80.7 198.2,81.8 199.6,83 201,84.1 202.4,85.3 203.8,86.4 205.2,87.5 206.6,88.5 208,89.6 209.4,90.6 210.8,91.7 212.2,92.7 213.7,93.6 215.1,94.6 216.5,95.5 217.9,96.4 219.3,97.3 220.7,98.1 222.1,98.9 223.5,99.7 224.9,100.5 226.3,101.2 227.7,101.9 229.2,102.6 230.6,103.2 232,103.8 233.4,104.4 234.8,104.9 236.2,105.4 237.6,105.9 239,106.3 240.4,106.7 241.8,107 243.2,107.3 244.6,107.6 246.1,107.8 247.5,108 248.9,108.2 250.3,108.3 251.7,108.4 253.1,108.5 254.5,108.5 255.9,108.4 257.3,108.4 258.7,108.3 260.1,108.1 261.5,107.9 263,107.7 264.4,107.4 265.8,107.1 267.2,106.8 268.6,106.4 270,106\" class=\"k w3\"/><line x1=\"44.6\" y1=\"67\" x2=\"44.6\" y2=\"73\" class=\"k1\"/><text x=\"44.6\" y=\"85\" text-anchor=\"middle\" class=\"ts\">−π/2</text><line x1=\"184.3\" y1=\"67\" x2=\"184.3\" y2=\"73\" class=\"k1\"/><text x=\"188.3\" y=\"64\" text-anchor=\"start\" class=\"ts\">π/2</text><line x1=\"254.1\" y1=\"67\" x2=\"254.1\" y2=\"73\" class=\"k1\"/><text x=\"254.1\" y=\"62\" text-anchor=\"middle\" class=\"ts\">π</text><line x1=\"44.6\" y1=\"146\" x2=\"184.3\" y2=\"146\" class=\"m d w3\"/><line x1=\"114.4\" y1=\"176\" x2=\"254.1\" y2=\"176\" class=\"a w3\"/><text x=\"114.4\" y=\"162\" text-anchor=\"middle\" class=\"ts\">window 1</text><text x=\"184.3\" y=\"192\" text-anchor=\"middle\" class=\"to\">window 2</text></svg>",
      "cap": "Two candidate windows for cos x"
    },
    {
      "type": "flaw",
      "q": "A student writes $\\sin^{-1}\\left(\\sin\\dfrac{2\\pi}{3}\\right) = \\dfrac{2\\pi}{3}$ \"because the inverse cancels the function\". Find the flaw and the correct value.",
      "hint": "Where must every answer of $\\sin^{-1}$ lie? Is $\\dfrac{2\\pi}{3}$ there? Which angle in that interval has the same sine?",
      "answer": "$\\sin^{-1}$ can only return an angle in $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$, and $\\dfrac{2\\pi}{3} \\gt \\dfrac{\\pi}{2}$. Cancelling is allowed only when the angle is already in the branch. Since $\\sin\\dfrac{2\\pi}{3} = \\sin\\left(\\pi - \\dfrac{2\\pi}{3}\\right) = \\sin\\dfrac{\\pi}{3}$ and $\\dfrac{\\pi}{3}$ is in the branch, the value is $\\dfrac{\\pi}{3}$.",
      "fig": "<svg viewBox=\"0 0 280 178\"><line x1=\"51\" y1=\"85\" x2=\"189\" y2=\"85\" class=\"m\"/><line x1=\"120\" y1=\"16\" x2=\"120\" y2=\"154\" class=\"m\"/><circle cx=\"120\" cy=\"85\" r=\"60\" class=\"k1\"/><path d=\"M120 145 A60 60 0 0 0 120 25\" class=\"a w5\"/><line x1=\"120\" y1=\"85\" x2=\"90\" y2=\"33\" class=\"k\"/><circle cx=\"90\" cy=\"33\" r=\"5\" class=\"ink\"/><text x=\"82\" y=\"23.2\" text-anchor=\"middle\" class=\"tn\">2π/3</text><text x=\"196\" y=\"60\" text-anchor=\"start\" class=\"to\">branch</text><text x=\"196\" y=\"76\" text-anchor=\"start\" class=\"ts\">−π/2 to π/2</text><text x=\"120\" y=\"172\" text-anchor=\"middle\" class=\"ts\">Is 2π/3 on the orange arc?</text></svg>",
      "cap": "The branch of sin⁻¹ is the right half of the circle"
    },
    {
      "type": "predict",
      "q": "Predict the graphs of $y = \\sin(\\sin^{-1}x)$ and $y = \\sin^{-1}(\\sin x)$. Which one is part of the line $y = x$, and over which values of $x$?",
      "hint": "For each one, first ask which $x$ are allowed (the domain). Then ask when the outer function really undoes the inner one.",
      "answer": "$y = \\sin(\\sin^{-1}x)$ is defined only for $-1 \\le x \\le 1$, and there it equals $x$: a line segment from $(-1, -1)$ to $(1, 1)$, with nothing outside. $y = \\sin^{-1}(\\sin x)$ is defined for every real $x$, but it equals $x$ only for $-\\dfrac{\\pi}{2} \\le x \\le \\dfrac{\\pi}{2}$. Outside that, it zigzags between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$, like a sawtooth."
    },
    {
      "type": "whatif",
      "q": "What happens when the input changes sign? Express $\\sin^{-1}(-x)$ in terms of $\\sin^{-1}x$, and $\\cos^{-1}(-x)$ in terms of $\\cos^{-1}x$, for $|x| \\le 1$.",
      "hint": "Let $\\theta = \\sin^{-1}x$. Which angle in the same branch has sine $-x$? For cosine, let $\\phi = \\cos^{-1}x$ and look for an angle in $[0, \\pi]$ whose cosine is $-x$.",
      "answer": "Let $\\theta = \\sin^{-1}x$, so $\\sin\\theta = x$ with $\\theta$ in $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$. Then $\\sin(-\\theta) = -x$ and $-\\theta$ is also in the branch, so $\\sin^{-1}(-x) = -\\sin^{-1}x$. Let $\\phi = \\cos^{-1}x$ in $[0, \\pi]$. Then $\\cos(\\pi - \\phi) = -x$ and $\\pi - \\phi$ is also in $[0, \\pi]$, so $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$. This is why a negative input gives a negative angle for $\\sin^{-1}$ but an obtuse angle for $\\cos^{-1}$.",
      "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"25\" y1=\"85\" x2=\"175\" y2=\"85\" class=\"m\"/><line x1=\"100\" y1=\"10\" x2=\"100\" y2=\"160\" class=\"m\"/><circle cx=\"100\" cy=\"85\" r=\"60\" class=\"k1\"/><line x1=\"100\" y1=\"85\" x2=\"145.9\" y2=\"46.3\" class=\"k\"/><line x1=\"145.9\" y1=\"46.3\" x2=\"145.9\" y2=\"85\" class=\"m d\"/><line x1=\"145.9\" y1=\"46.3\" x2=\"100\" y2=\"46.3\" class=\"m d\"/><circle cx=\"145.9\" cy=\"46.3\" r=\"4.5\" class=\"dot\"/><path d=\"M118 85 A18 18 0 0 0 113.8 73.4\" class=\"a\"/><text x=\"124\" y=\"80\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"153.9\" y=\"40.3\" text-anchor=\"start\" class=\"tn\">P</text><text x=\"200\" y=\"60\" text-anchor=\"start\" class=\"tn\">x = cos θ</text><text x=\"200\" y=\"80\" text-anchor=\"start\" class=\"tn\">y = sin θ</text><text x=\"200\" y=\"112\" text-anchor=\"start\" class=\"ts\">Where is the point</text><text x=\"200\" y=\"126\" text-anchor=\"start\" class=\"ts\">for −x? for −y?</text></svg>",
      "cap": "On the unit circle, x is cos θ and y is sin θ"
    },
    {
      "type": "compare",
      "q": "Compare $y = \\sin^{-1}x$ and $y = \\tan^{-1}x$: their domains, their ranges, and what happens at the ends of each graph.",
      "hint": "Each graph is a restricted trigonometric graph reflected in $y = x$. Look at $\\sin x$ and $\\tan x$ on their branches: does each one reach its end values, or run off to infinity?",
      "answer": "$\\sin^{-1}x$ has domain $[-1, 1]$ and range $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$, a closed interval: the graph stops at the points $\\left(\\pm 1, \\pm\\dfrac{\\pi}{2}\\right)$. $\\tan^{-1}x$ has domain all of $\\mathbb{R}$ and range $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$, an open interval: the graph runs on for ever and only approaches the lines $y = \\pm\\dfrac{\\pi}{2}$. Both pass through the origin, both are increasing, and both give $f(-x) = -f(x)$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"16\" y1=\"81\" x2=\"136\" y2=\"81\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"75\" y1=\"140\" x2=\"75\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"136\" y=\"96\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"82\" y=\"24\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"27,115.4 27.6,115.4 28.2,115.3 28.8,115.3 29.4,115.3 30,115.2 30.6,115.1 31.2,115.1 31.8,115 32.4,114.8 33,114.7 33.6,114.6 34.2,114.4 34.8,114.3 35.4,114.1 36,113.9 36.6,113.7 37.2,113.5 37.8,113.3 38.4,113 39,112.8 39.6,112.5 40.2,112.2 40.8,111.9 41.4,111.6 42,111.3 42.6,111 43.2,110.7 43.8,110.3 44.4,110 45,109.6 45.6,109.2 46.2,108.8 46.8,108.4 47.4,108 48,107.6 48.6,107.1 49.2,106.7 49.8,106.2 50.4,105.8 51,105.3 51.6,104.8 52.2,104.3 52.8,103.8 53.4,103.3 54,102.8 54.6,102.3 55.2,101.7 55.8,101.2 56.4,100.7 57,100.1 57.6,99.5 58.2,99 58.8,98.4 59.4,97.8 60,97.2 60.6,96.6 61.2,96 61.8,95.4 62.4,94.8 63,94.2 63.6,93.5 64.2,92.9 64.8,92.3 65.4,91.6 66,91 66.6,90.3 67.2,89.7 67.8,89 68.4,88.4 69,87.7 69.6,87 70.2,86.4 70.8,85.7 71.4,85 72,84.4 72.6,83.7 73.2,83 73.8,82.3 74.4,81.7 75,81 75.6,80.3 76.2,79.7 76.8,79 77.4,78.3 78,77.6 78.6,77 79.2,76.3 79.8,75.6 80.4,75 81,74.3 81.6,73.6 82.2,73 82.8,72.3 83.4,71.7 84,71 84.6,70.4 85.2,69.7 85.8,69.1 86.4,68.5 87,67.8 87.6,67.2 88.2,66.6 88.8,66 89.4,65.4 90,64.8 90.6,64.2 91.2,63.6 91.8,63 92.4,62.5 93,61.9 93.6,61.3 94.2,60.8 94.8,60.3 95.4,59.7 96,59.2 96.6,58.7 97.2,58.2 97.8,57.7 98.4,57.2 99,56.7 99.6,56.2 100.2,55.8 100.8,55.3 101.4,54.9 102,54.4 102.6,54 103.2,53.6 103.8,53.2 104.4,52.8 105,52.4 105.6,52 106.2,51.7 106.8,51.3 107.4,51 108,50.7 108.6,50.4 109.2,50.1 109.8,49.8 110.4,49.5 111,49.2 111.6,49 112.2,48.7 112.8,48.5 113.4,48.3 114,48.1 114.6,47.9 115.2,47.7 115.8,47.6 116.4,47.4 117,47.3 117.6,47.2 118.2,47 118.8,46.9 119.4,46.9 120,46.8 120.6,46.7 121.2,46.7 121.8,46.7 122.4,46.6 123,46.6\" class=\"k w3\"/><circle cx=\"27\" cy=\"115.4\" r=\"3.5\" class=\"dot\"/><circle cx=\"123\" cy=\"46.6\" r=\"3.5\" class=\"dot\"/><text x=\"75\" y=\"162\" text-anchor=\"middle\" class=\"tn\">y = sin x</text><line x1=\"156\" y1=\"81\" x2=\"276\" y2=\"81\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"215\" y1=\"140\" x2=\"215\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"276\" y=\"96\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"222\" y=\"24\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"167\" y1=\"22\" x2=\"167\" y2=\"140\" class=\"m d\"/><line x1=\"263\" y1=\"22\" x2=\"263\" y2=\"140\" class=\"m d\"/><polyline points=\"177.2,134 177.8,130.9 178.3,128.2 178.9,125.7 179.5,123.4 180.1,121.3 180.6,119.4 181.2,117.6 181.8,115.9 182.3,114.4 182.9,113 183.5,111.6 184.1,110.4 184.6,109.2 185.2,108 185.8,107 186.4,106 186.9,105 187.5,104.1 188.1,103.2 188.6,102.4 189.2,101.6 189.8,100.8 190.4,100.1 190.9,99.4 191.5,98.7 192.1,98.1 192.7,97.4 193.2,96.8 193.8,96.2 194.4,95.7 194.9,95.1 195.5,94.6 196.1,94.1 196.7,93.5 197.2,93 197.8,92.6 198.4,92.1 199,91.6 199.5,91.2 200.1,90.7 200.7,90.3 201.3,89.9 201.8,89.4 202.4,89 203,88.6 203.5,88.2 204.1,87.8 204.7,87.4 205.3,87.1 205.8,86.7 206.4,86.3 207,85.9 207.6,85.6 208.1,85.2 208.7,84.8 209.3,84.5 209.8,84.1 210.4,83.8 211,83.4 211.6,83.1 212.1,82.7 212.7,82.4 213.3,82 213.9,81.7 214.4,81.3 215,81 215.6,80.7 216.1,80.3 216.7,80 217.3,79.6 217.9,79.3 218.4,78.9 219,78.6 219.6,78.2 220.2,77.9 220.7,77.5 221.3,77.2 221.9,76.8 222.4,76.4 223,76.1 223.6,75.7 224.2,75.3 224.7,74.9 225.3,74.6 225.9,74.2 226.5,73.8 227,73.4 227.6,73 228.2,72.6 228.8,72.1 229.3,71.7 229.9,71.3 230.5,70.8 231,70.4 231.6,69.9 232.2,69.4 232.8,69 233.3,68.5 233.9,67.9 234.5,67.4 235.1,66.9 235.6,66.3 236.2,65.8 236.8,65.2 237.3,64.6 237.9,63.9 238.5,63.3 239.1,62.6 239.6,61.9 240.2,61.2 240.8,60.4 241.4,59.6 241.9,58.8 242.5,57.9 243.1,57 243.6,56 244.2,55 244.8,54 245.4,52.8 245.9,51.6 246.5,50.4 247.1,49 247.7,47.6 248.2,46.1 248.8,44.4 249.4,42.6 249.9,40.7 250.5,38.6 251.1,36.3 251.7,33.8 252.2,31.1 252.8,28\" class=\"k w3\"/><text x=\"215\" y=\"162\" text-anchor=\"middle\" class=\"tn\">y = tan x</text></svg>",
      "cap": "Before reflecting: sin x and tan x on their branches"
    },
    {
      "type": "why",
      "q": "Why is $\\sec^{-1}\\dfrac{1}{2}$ not defined, while $\\tan^{-1}\\dfrac{1}{2}$ is?",
      "hint": "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$ and $|\\cos\\theta| \\le 1$. What does that say about the size of $\\sec\\theta$? Can $\\tan\\theta$ be any real number?",
      "answer": "Since $|\\cos\\theta| \\le 1$, we get $|\\sec\\theta| = \\dfrac{1}{|\\cos\\theta|} \\ge 1$. So no angle has secant $\\dfrac{1}{2}$, and $\\dfrac{1}{2}$ is outside the domain $\\mathbb{R} - (-1, 1)$ of $\\sec^{-1}$. Tangent takes every real value on $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$, so $\\tan^{-1}\\dfrac{1}{2}$ exists. It is a small positive angle, about $0.46$ radian.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"15\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"37\" y1=\"55\" x2=\"37\" y2=\"65\" class=\"k1\"/><text x=\"37\" y=\"82\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"92\" y1=\"55\" x2=\"92\" y2=\"65\" class=\"k1\"/><text x=\"92\" y=\"82\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"147\" y1=\"55\" x2=\"147\" y2=\"65\" class=\"k1\"/><text x=\"147\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"202\" y1=\"55\" x2=\"202\" y2=\"65\" class=\"k1\"/><text x=\"202\" y=\"82\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"257\" y1=\"55\" x2=\"257\" y2=\"65\" class=\"k1\"/><text x=\"257\" y=\"82\" text-anchor=\"middle\" class=\"ts\">2</text><circle cx=\"174.5\" cy=\"60\" r=\"5\" class=\"dot\"/><text x=\"174.5\" y=\"44\" text-anchor=\"middle\" class=\"to\">½</text><text x=\"147\" y=\"104\" text-anchor=\"middle\" class=\"ts\">sec θ = 1/cos θ, with −1 ≤ cos θ ≤ 1</text></svg>",
      "cap": "Can sec θ ever equal ½?"
    },
    {
      "type": "real",
      "q": "A common guideline for wheelchair ramps is a slope of at most 1 in 12: no more than 1 m of rise for every 12 m of horizontal run. For a ramp built at exactly this slope, why does an engineer write its angle as $\\tan^{-1}\\dfrac{1}{12}$, and why is there no doubt about which angle is meant?",
      "hint": "Which ratio of the right triangle uses the rise and the run? Then ask where the answer of $\\tan^{-1}$ must lie, and where the angle of a real ramp lies.",
      "answer": "In the right triangle of the ramp, $\\tan\\theta = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{1}{12}$. Many angles have tangent $\\dfrac{1}{12}$ (they differ by multiples of $\\pi$), but $\\tan^{-1}$ returns only the one in $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$. As the input is positive, that angle is acute, which is exactly the angle of a real ramp. It is about $0.083$ radian, a little under $5°$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><polygon points=\"20,80 260,80 260,60\" class=\"fo\"/><polygon points=\"20,80 260,80 260,60\" class=\"k1\"/><path d=\"M250 80 v-10 h10\" class=\"k1\"/><path d=\"M60 80 A40 40 0 0 0 59.9 76.7\" class=\"a\"/><text x=\"74\" y=\"71\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"140\" y=\"98\" text-anchor=\"middle\" class=\"ts\">run 12 m</text><text x=\"266\" y=\"74\" text-anchor=\"start\" class=\"ts\">1 m</text><text x=\"140\" y=\"34\" text-anchor=\"middle\" class=\"tn\">tan θ = 1/12</text></svg>",
      "cap": "A rise of 1 m over a run of 12 m"
    },
    {
      "type": "predict",
      "q": "Before working it out, predict the sign of $\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{4}\\right)$. Then find its value.",
      "hint": "First find the sign of $\\tan\\dfrac{3\\pi}{4}$ from the quadrant. What sign does $\\tan^{-1}$ give for an input of that sign?",
      "answer": "$\\dfrac{3\\pi}{4}$ is in the second quadrant, where tangent is negative, so $\\tan\\dfrac{3\\pi}{4} = -1$. A negative input to $\\tan^{-1}$ gives a negative angle, so the answer is negative, not $\\dfrac{3\\pi}{4}$. Since $\\tan\\left(\\dfrac{3\\pi}{4} - \\pi\\right) = \\tan\\left(-\\dfrac{\\pi}{4}\\right) = -1$ and $-\\dfrac{\\pi}{4}$ is in the branch, the value is $-\\dfrac{\\pi}{4}$."
    }
  ],
  "worked": [
    {
      "title": "Three inverses, three branches",
      "level": "Board 3 marks",
      "q": "Evaluate $\\sin^{-1}\\left(\\sin\\dfrac{3\\pi}{5}\\right) + \\cos^{-1}\\left(\\cos\\dfrac{7\\pi}{6}\\right) + \\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{4}\\right)$.",
      "hard": "Each term has a different branch and needs a different identity. Writing $\\dfrac{3\\pi}{5} + \\dfrac{7\\pi}{6} + \\dfrac{3\\pi}{4}$ is the trap: none of the three angles is in its branch.",
      "steps": [
        {
          "move": "Read",
          "think": "Three terms of the form inverse of (ratio of an angle). For each, the first question is: is the angle inside that function's branch?",
          "write": "Branches: $\\sin^{-1}$: $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$; $\\cos^{-1}$: $[0, \\pi]$; $\\tan^{-1}$: $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$."
        },
        {
          "move": "Picture",
          "think": "On the unit circle: $\\dfrac{3\\pi}{5} = 108°$ is in the second quadrant, past the right half. $\\dfrac{7\\pi}{6} = 210°$ is below the axis, past the upper half. $\\dfrac{3\\pi}{4} = 135°$ is also outside the right half. So all three must be moved.",
          "write": "$\\dfrac{3\\pi}{5} \\gt \\dfrac{\\pi}{2}$, $\\dfrac{7\\pi}{6} \\gt \\pi$, $\\dfrac{3\\pi}{4} \\gt \\dfrac{\\pi}{2}$: none is in its branch."
        },
        {
          "move": "Plan",
          "think": "Sine keeps its value under $\\theta \\to \\pi - \\theta$. Cosine keeps its value under $\\theta \\to 2\\pi - \\theta$. Tangent keeps its value under $\\theta \\to \\theta - \\pi$. I pick each move so that the new angle lands in the right branch.",
          "write": "$\\sin\\dfrac{3\\pi}{5} = \\sin\\dfrac{2\\pi}{5}$, $\\cos\\dfrac{7\\pi}{6} = \\cos\\dfrac{5\\pi}{6}$, $\\tan\\dfrac{3\\pi}{4} = \\tan\\left(-\\dfrac{\\pi}{4}\\right)$",
          "fig": "<svg viewBox=\"0 0 300 128\"><line x1=\"11.6\" y1=\"58\" x2=\"88.4\" y2=\"58\" class=\"m\"/><line x1=\"50\" y1=\"19.6\" x2=\"50\" y2=\"96.4\" class=\"m\"/><circle cx=\"50\" cy=\"58\" r=\"32\" class=\"k1\"/><path d=\"M50 90 A32 32 0 0 0 50 26\" class=\"a w3\"/><circle cx=\"40.1\" cy=\"27.6\" r=\"4\" class=\"m\"/><circle cx=\"59.9\" cy=\"27.6\" r=\"4.5\" class=\"dot\"/><line x1=\"40.1\" y1=\"27.6\" x2=\"59.9\" y2=\"27.6\" class=\"a d\"/><text x=\"50\" y=\"118\" text-anchor=\"middle\" class=\"to\">π − θ</text><line x1=\"111.6\" y1=\"58\" x2=\"188.4\" y2=\"58\" class=\"m\"/><line x1=\"150\" y1=\"19.6\" x2=\"150\" y2=\"96.4\" class=\"m\"/><circle cx=\"150\" cy=\"58\" r=\"32\" class=\"k1\"/><path d=\"M182 58 A32 32 0 0 0 118 58\" class=\"a w3\"/><circle cx=\"122.3\" cy=\"74\" r=\"4\" class=\"m\"/><circle cx=\"122.3\" cy=\"42\" r=\"4.5\" class=\"dot\"/><line x1=\"122.3\" y1=\"74\" x2=\"122.3\" y2=\"42\" class=\"a d\"/><text x=\"150\" y=\"118\" text-anchor=\"middle\" class=\"to\">2π − θ</text><line x1=\"211.6\" y1=\"58\" x2=\"288.4\" y2=\"58\" class=\"m\"/><line x1=\"250\" y1=\"19.6\" x2=\"250\" y2=\"96.4\" class=\"m\"/><circle cx=\"250\" cy=\"58\" r=\"32\" class=\"k1\"/><path d=\"M250 90 A32 32 0 0 0 250 26\" class=\"a w3\"/><circle cx=\"227.4\" cy=\"35.4\" r=\"4\" class=\"m\"/><circle cx=\"272.6\" cy=\"80.6\" r=\"4.5\" class=\"dot\"/><line x1=\"227.4\" y1=\"35.4\" x2=\"272.6\" y2=\"80.6\" class=\"a d\"/><text x=\"250\" y=\"118\" text-anchor=\"middle\" class=\"to\">θ − π</text><text x=\"50\" y=\"12\" text-anchor=\"middle\" class=\"tn\">sine</text><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tn\">cosine</text><text x=\"250\" y=\"12\" text-anchor=\"middle\" class=\"tn\">tangent</text></svg>",
          "cap": "Grey: given angle. Orange: the same ratio inside the branch."
        },
        {
          "move": "Do",
          "think": "Now each new angle is inside: $\\dfrac{2\\pi}{5} = 72°$, $\\dfrac{5\\pi}{6} = 150°$ and $-\\dfrac{\\pi}{4} = -45°$. So each pair cancels.",
          "write": "$= \\dfrac{2\\pi}{5} + \\dfrac{5\\pi}{6} - \\dfrac{\\pi}{4} = \\dfrac{24\\pi + 50\\pi - 15\\pi}{60} = \\dfrac{59\\pi}{60}$"
        },
        {
          "move": "Check",
          "think": "Each answer must be in its own branch: $\\dfrac{2\\pi}{5}$ is between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$, $\\dfrac{5\\pi}{6}$ is between $0$ and $\\pi$, and $-\\dfrac{\\pi}{4}$ is in the tangent branch. With a calculator in radians, the whole sum comes to about $3.089$, and $\\dfrac{59\\pi}{60} \\approx 3.089$ too.",
          "write": "$\\dfrac{59\\pi}{60} \\approx 3.089$ ✓"
        }
      ],
      "answer": "$\\dfrac{59\\pi}{60}$",
      "carry": "For an inverse of a ratio, never cancel first. Move the angle into the branch with the identity that keeps that ratio ($\\pi - \\theta$ for sine, $2\\pi - \\theta$ for cosine, $\\theta - \\pi$ for tangent), then cancel.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"37.5\" y1=\"85\" x2=\"182.5\" y2=\"85\" class=\"m\"/><line x1=\"110\" y1=\"12.5\" x2=\"110\" y2=\"157.5\" class=\"m\"/><circle cx=\"110\" cy=\"85\" r=\"58\" class=\"k1\"/><line x1=\"110\" y1=\"85\" x2=\"92.1\" y2=\"29.8\" class=\"k1\"/><circle cx=\"92.1\" cy=\"29.8\" r=\"4.5\" class=\"ink\"/><line x1=\"110\" y1=\"85\" x2=\"59.8\" y2=\"114\" class=\"k1\"/><circle cx=\"59.8\" cy=\"114\" r=\"4.5\" class=\"ink\"/><line x1=\"110\" y1=\"85\" x2=\"69\" y2=\"44\" class=\"k1\"/><circle cx=\"69\" cy=\"44\" r=\"4.5\" class=\"ink\"/><text x=\"92.5\" y=\"16.7\" text-anchor=\"middle\" class=\"tn\">3π/5</text><text x=\"46.8\" y=\"33.8\" text-anchor=\"middle\" class=\"tn\">3π/4</text><text x=\"40.7\" y=\"133\" text-anchor=\"middle\" class=\"tn\">7π/6</text><text x=\"205\" y=\"70\" text-anchor=\"start\" class=\"ts\">Three angles,</text><text x=\"205\" y=\"86\" text-anchor=\"start\" class=\"ts\">none in its</text><text x=\"205\" y=\"102\" text-anchor=\"start\" class=\"ts\">branch yet</text></svg>",
      "cap": "Where the three angles sit on the unit circle"
    },
    {
      "title": "Simplify by substitution",
      "level": "Board 3 marks",
      "q": "Write $\\tan^{-1}\\left(\\dfrac{\\sqrt{1 + x^2} - 1}{x}\\right)$, $x \\ne 0$, in the simplest form.",
      "hard": "The expression looks like algebra, but it is trigonometry in disguise. You must pick the right substitution, simplify with half-angle formulas, and then check that the final angle lies in the branch before cancelling.",
      "steps": [
        {
          "move": "Read",
          "think": "I see $\\sqrt{1 + x^2}$. That shape calls for $x = \\tan\\theta$, because $1 + \\tan^2\\theta = \\sec^2\\theta$. Since $x$ can be any non-zero real, $\\theta$ ranges over $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$ without $0$.",
          "write": "Put $x = \\tan\\theta$, $\\theta = \\tan^{-1}x \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$, $\\theta \\ne 0$."
        },
        {
          "move": "Do",
          "think": "In that interval $\\cos\\theta \\gt 0$, so $\\sqrt{1 + \\tan^2\\theta} = \\sec\\theta$, with no minus sign. Then turn everything into sines and cosines.",
          "write": "$\\dfrac{\\sec\\theta - 1}{\\tan\\theta} = \\dfrac{1 - \\cos\\theta}{\\sin\\theta}$"
        },
        {
          "move": "Idea",
          "think": "$1 - \\cos\\theta$ and $\\sin\\theta$ both have half-angle forms. That will leave a single tangent.",
          "write": "$\\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\dfrac{2\\sin^2\\frac{\\theta}{2}}{2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}} = \\tan\\dfrac{\\theta}{2}$"
        },
        {
          "move": "Reason",
          "think": "Now the expression is $\\tan^{-1}\\left(\\tan\\dfrac{\\theta}{2}\\right)$. Can I cancel? Only if $\\dfrac{\\theta}{2}$ is in $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$. It is, because $\\dfrac{\\theta}{2}$ lies in $\\left(-\\dfrac{\\pi}{4}, \\dfrac{\\pi}{4}\\right)$.",
          "write": "$\\tan^{-1}\\left(\\tan\\dfrac{\\theta}{2}\\right) = \\dfrac{\\theta}{2} = \\dfrac{1}{2}\\tan^{-1}x$",
          "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"34.3\" y=\"34\" width=\"251.3\" height=\"16\" class=\"fn\"/><rect x=\"97.2\" y=\"70\" width=\"125.7\" height=\"12\" class=\"fo\"/><line x1=\"10\" y1=\"42\" x2=\"290\" y2=\"42\" class=\"k1\"/><line x1=\"10\" y1=\"76\" x2=\"290\" y2=\"76\" class=\"k1\"/><circle cx=\"34.3\" cy=\"42\" r=\"4\" class=\"fw\"/><circle cx=\"34.3\" cy=\"42\" r=\"4\" class=\"k1\"/><circle cx=\"285.7\" cy=\"42\" r=\"4\" class=\"fw\"/><circle cx=\"285.7\" cy=\"42\" r=\"4\" class=\"k1\"/><text x=\"34.3\" y=\"26\" text-anchor=\"middle\" class=\"ts\">−π/2</text><text x=\"285.7\" y=\"26\" text-anchor=\"middle\" class=\"ts\">π/2</text><text x=\"97.2\" y=\"98\" text-anchor=\"middle\" class=\"ts\">−π/4</text><text x=\"222.8\" y=\"98\" text-anchor=\"middle\" class=\"ts\">π/4</text><text x=\"6\" y=\"38\" text-anchor=\"start\" class=\"tn\">θ</text><text x=\"6\" y=\"70\" text-anchor=\"start\" class=\"to\">θ/2</text></svg>",
          "cap": "Halving keeps θ/2 well inside the branch of tan⁻¹"
        },
        {
          "move": "Check",
          "think": "Test $x = 1$. The left side is $\\tan^{-1}(\\sqrt{2} - 1)$, and $\\tan\\dfrac{\\pi}{8} = \\sqrt{2} - 1$, so it is $\\dfrac{\\pi}{8}$. The right side is $\\dfrac{1}{2} \\times \\dfrac{\\pi}{4} = \\dfrac{\\pi}{8}$. They agree. For $x = -1$ both sides give $-\\dfrac{\\pi}{8}$.",
          "write": "$x = 1$: $\\tan^{-1}(\\sqrt{2} - 1) = \\dfrac{\\pi}{8} = \\dfrac{1}{2} \\cdot \\dfrac{\\pi}{4}$ ✓"
        }
      ],
      "answer": "$\\tan^{-1}\\left(\\dfrac{\\sqrt{1 + x^2} - 1}{x}\\right) = \\dfrac{1}{2}\\tan^{-1}x$ for $x \\ne 0$.",
      "carry": "Let the shape choose the substitution ($1 + x^2$ gives $\\tan\\theta$, $1 - x^2$ gives $\\sin\\theta$ or $\\cos\\theta$). Write the interval of $\\theta$ at once: it decides the sign of the square root and whether the final cancelling is allowed.",
      "fig": "<svg viewBox=\"0 0 280 140\"><polygon points=\"40,115 210,115 210,25\" class=\"fs\"/><polygon points=\"40,115 210,115 210,25\" class=\"k1\"/><path d=\"M200 115 v-10 h10\" class=\"k1\"/><path d=\"M74 115 A34 34 0 0 0 70 99.1\" class=\"a\"/><text x=\"82\" y=\"108\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"125\" y=\"133\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"218\" y=\"74\" text-anchor=\"start\" class=\"t\">x</text><text x=\"110\" y=\"58\" text-anchor=\"end\" class=\"t\">√(1 + x²)</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">x = tan θ</text></svg>",
      "cap": "The triangle behind x = tan θ"
    },
    {
      "title": "An inequality with sin⁻¹(sin 5)",
      "level": "JEE Main",
      "q": "Find all real $x$ for which $\\sin^{-1}(\\sin 5) \\gt x^2 - 4x$. (The angle $5$ is in radians.)",
      "hard": "Most students either treat $5$ as degrees or write $\\sin^{-1}(\\sin 5) = 5$. The angle must first be located on the circle and pulled into the branch; only then does it become an ordinary quadratic inequality.",
      "steps": [
        {
          "move": "Read",
          "think": "The left side is a fixed number. Once I know it, the question is a quadratic inequality in $x$. The number $5$ is in radians.",
          "write": "Find $k = \\sin^{-1}(\\sin 5)$, then solve $x^2 - 4x \\lt k$."
        },
        {
          "move": "Picture",
          "think": "Where is 5 radians? $\\dfrac{3\\pi}{2} \\approx 4.71$ and $2\\pi \\approx 6.28$, so 5 is in the fourth quadrant, a little past $\\dfrac{3\\pi}{2}$. Its sine is negative.",
          "write": "$\\dfrac{3\\pi}{2} \\lt 5 \\lt 2\\pi$"
        },
        {
          "move": "Do",
          "think": "Sine repeats every $2\\pi$, so $\\sin 5 = \\sin(5 - 2\\pi)$. Is $5 - 2\\pi$ in the branch? It is about $-1.283$, and $-\\dfrac{\\pi}{2} \\approx -1.571$, so yes.",
          "write": "$\\sin^{-1}(\\sin 5) = 5 - 2\\pi \\approx -1.283$",
          "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"32.2\" y=\"34\" width=\"235.6\" height=\"16\" class=\"fn\"/><line x1=\"10\" y1=\"42\" x2=\"290\" y2=\"42\" class=\"k1\"/><line x1=\"32.2\" y1=\"36\" x2=\"32.2\" y2=\"48\" class=\"k1\"/><line x1=\"267.8\" y1=\"36\" x2=\"267.8\" y2=\"48\" class=\"k1\"/><line x1=\"150\" y1=\"36\" x2=\"150\" y2=\"48\" class=\"k1\"/><circle cx=\"53.8\" cy=\"42\" r=\"5\" class=\"dot\"/><text x=\"32.2\" y=\"66\" text-anchor=\"middle\" class=\"ts\">−1.571</text><text x=\"267.8\" y=\"66\" text-anchor=\"middle\" class=\"ts\">1.571</text><text x=\"150\" y=\"66\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"57.8\" y=\"26\" text-anchor=\"middle\" class=\"to\">5 − 2π ≈ −1.283</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"tg\">inside the branch of sin⁻¹</text></svg>",
          "cap": "The shifted angle is inside the branch"
        },
        {
          "move": "Do",
          "think": "Now solve $x^2 - 4x \\lt 5 - 2\\pi$, that is $x^2 - 4x + (2\\pi - 5) \\lt 0$. Complete the square: $(x - 2)^2 \\lt 4 - 2\\pi + 5 = 9 - 2\\pi$. And $9 - 2\\pi \\approx 2.72$ is positive, so there are real roots.",
          "write": "$(x - 2)^2 \\lt 9 - 2\\pi \\Rightarrow 2 - \\sqrt{9 - 2\\pi} \\lt x \\lt 2 + \\sqrt{9 - 2\\pi}$"
        },
        {
          "move": "Check",
          "think": "Try $x = 2$, inside the interval: $4 - 8 = -4$, which is less than $-1.283$. True. Try $x = 0$, outside (the interval is about $0.35$ to $3.65$): $0$ is not less than $-1.283$. Good. Also the sign makes sense: $\\sin 5$ is negative, and so is $5 - 2\\pi$.",
          "write": "$x = 2$: $-4 \\lt -1.283$ ✓; $x = 0$: $0 \\lt -1.283$ ✗, and $0$ is outside ✓",
          "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"78.5\" y=\"14\" width=\"138.9\" height=\"130\" class=\"fg\"/><line x1=\"26\" y1=\"65.3\" x2=\"272\" y2=\"65.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"63.7\" y1=\"148\" x2=\"63.7\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272\" y=\"80.3\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"70.7\" y=\"12\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"37.4,15.9 38.9,19 40.3,22.1 41.8,25.1 43.3,28.1 44.8,31.1 46.2,34 47.7,36.8 49.2,39.7 50.7,42.5 52.1,45.2 53.6,47.9 55.1,50.6 56.6,53.2 58,55.8 59.5,58.3 61,60.8 62.5,63.2 63.9,65.7 65.4,68 66.9,70.4 68.4,72.6 69.8,74.9 71.3,77.1 72.8,79.2 74.3,81.4 75.7,83.4 77.2,85.5 78.7,87.4 80.2,89.4 81.6,91.3 83.1,93.2 84.6,95 86.1,96.8 87.5,98.5 89,100.2 90.5,101.9 92,103.5 93.4,105.1 94.9,106.6 96.4,108.1 97.9,109.5 99.3,110.9 100.8,112.3 102.3,113.6 103.8,114.9 105.2,116.1 106.7,117.3 108.2,118.5 109.7,119.6 111.1,120.6 112.6,121.7 114.1,122.7 115.6,123.6 117,124.5 118.5,125.4 120,126.2 121.5,126.9 122.9,127.7 124.4,128.4 125.9,129 127.4,129.6 128.8,130.2 130.3,130.7 131.8,131.2 133.3,131.6 134.7,132 136.2,132.4 137.7,132.7 139.2,133 140.6,133.2 142.1,133.4 143.6,133.5 145,133.7 146.5,133.7 148,133.7 149.5,133.7 151,133.7 152.4,133.5 153.9,133.4 155.4,133.2 156.9,133 158.3,132.7 159.8,132.4 161.3,132 162.7,131.6 164.2,131.2 165.7,130.7 167.2,130.2 168.7,129.6 170.1,129 171.6,128.4 173.1,127.7 174.5,126.9 176,126.2 177.5,125.4 179,124.5 180.5,123.6 181.9,122.7 183.4,121.7 184.9,120.6 186.3,119.6 187.8,118.5 189.3,117.3 190.8,116.1 192.3,114.9 193.7,113.6 195.2,112.3 196.7,110.9 198.1,109.5 199.6,108.1 201.1,106.6 202.6,105.1 204.1,103.5 205.5,101.9 207,100.2 208.5,98.5 210,96.8 211.4,95 212.9,93.2 214.4,91.3 215.8,89.4 217.3,87.4 218.8,85.5 220.3,83.4 221.8,81.4 223.2,79.2 224.7,77.1 226.2,74.9 227.7,72.6 229.1,70.4 230.6,68 232.1,65.7 233.6,63.2 235,60.8 236.5,58.3 238,55.8 239.5,53.2 240.9,50.6 242.4,47.9 243.9,45.2 245.4,42.5 246.8,39.7 248.3,36.8 249.8,34 251.3,31.1 252.7,28.1 254.2,25.1 255.7,22.1 257.2,19 258.6,15.9\" class=\"k w3\"/><line x1=\"30\" y1=\"87.3\" x2=\"266\" y2=\"87.3\" class=\"a d\"/><circle cx=\"78.5\" cy=\"87.3\" r=\"4\" class=\"dot\"/><circle cx=\"217.5\" cy=\"87.3\" r=\"4\" class=\"dot\"/><text x=\"148\" y=\"103.3\" text-anchor=\"middle\" class=\"to\">y = 5 − 2π</text><text x=\"148\" y=\"158\" text-anchor=\"middle\" class=\"tg\">curve below the line: 0.35 to 3.65</text><text x=\"148\" y=\"37.9\" text-anchor=\"middle\" class=\"tn\">y = x² − 4x</text></svg>",
          "cap": "The curve dips below the line between the two roots"
        }
      ],
      "answer": "$x \\in \\left(2 - \\sqrt{9 - 2\\pi},\\ 2 + \\sqrt{9 - 2\\pi}\\right)$, that is, roughly $0.35 \\lt x \\lt 3.65$.",
      "carry": "An angle given as a plain number is in radians. Locate it between multiples of $\\dfrac{\\pi}{2}$, then shift it by multiples of $2\\pi$ (or use $\\pi - \\theta$) until it lands in the branch.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"37.5\" y1=\"85\" x2=\"182.5\" y2=\"85\" class=\"m\"/><line x1=\"110\" y1=\"12.5\" x2=\"110\" y2=\"157.5\" class=\"m\"/><circle cx=\"110\" cy=\"85\" r=\"58\" class=\"k1\"/><path d=\"M132 85 A22 22 0 1 0 116.2 106.1\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"85\" x2=\"126.5\" y2=\"140.6\" class=\"k\"/><circle cx=\"126.5\" cy=\"140.6\" r=\"4.5\" class=\"dot\"/><text x=\"134.4\" y=\"160\" text-anchor=\"start\" class=\"to\">5 rad</text><text x=\"104\" y=\"160\" text-anchor=\"end\" class=\"ts\">3π/2</text><text x=\"186\" y=\"81\" text-anchor=\"start\" class=\"ts\">2π</text><text x=\"200\" y=\"40\" text-anchor=\"start\" class=\"ts\">3π/2 ≈ 4.71</text><text x=\"200\" y=\"56\" text-anchor=\"start\" class=\"ts\">2π ≈ 6.28</text></svg>",
      "cap": "5 radians is just past 3π/2"
    }
  ],
  "stuck": [
    {
      "move": "Draw the unit circle",
      "how": "Mark the branch as an arc of the circle. Cosine is the $x$-coordinate and sine is the $y$-coordinate of a point on it. The answer is the point on the arc with the right coordinate.",
      "eg": "For $\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)$, look on the upper half (the branch $[0, \\pi]$) for the point with $x = -\\dfrac{1}{2}$. It is at the angle $\\dfrac{2\\pi}{3}$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"45.6\" y1=\"90\" x2=\"174.4\" y2=\"90\" class=\"m\"/><line x1=\"110\" y1=\"25.6\" x2=\"110\" y2=\"154.4\" class=\"m\"/><circle cx=\"110\" cy=\"90\" r=\"56\" class=\"k1\"/><path d=\"M166 90 A56 56 0 0 0 54 90\" class=\"k w3\"/><line x1=\"82\" y1=\"20\" x2=\"82\" y2=\"150\" class=\"a d\"/><line x1=\"110\" y1=\"90\" x2=\"82\" y2=\"41.5\" class=\"k1\"/><circle cx=\"82\" cy=\"41.5\" r=\"5\" class=\"dot\"/><path d=\"M126 90 A16 16 0 0 0 102 76.1\" class=\"a\"/><text x=\"74\" y=\"30\" text-anchor=\"end\" class=\"to\">2π/3</text><text x=\"76\" y=\"150\" text-anchor=\"end\" class=\"to\">x = −½</text><text x=\"182\" y=\"50\" text-anchor=\"start\" class=\"tn\">branch [0, π]</text></svg>",
      "cap": "On the upper half, the point with x = −½"
    },
    {
      "move": "Use symmetry (mirror the point)",
      "how": "Changing the sign of an input reflects the point on the circle. Sine flips under a reflection in the $x$-axis; cosine flips under a reflection in the $y$-axis.",
      "eg": "$\\sin\\left(-\\dfrac{\\pi}{3}\\right) = -\\sin\\dfrac{\\pi}{3} = -\\dfrac{\\sqrt{3}}{2}$, and $-\\dfrac{\\pi}{3}$ is in the branch, so $\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) = -\\dfrac{\\pi}{3}$.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"42.8\" y1=\"75\" x2=\"177.2\" y2=\"75\" class=\"m\"/><line x1=\"110\" y1=\"7.8\" x2=\"110\" y2=\"142.2\" class=\"m\"/><circle cx=\"110\" cy=\"75\" r=\"56\" class=\"k1\"/><line x1=\"110\" y1=\"75\" x2=\"138\" y2=\"26.5\" class=\"k1\"/><line x1=\"110\" y1=\"75\" x2=\"138\" y2=\"123.5\" class=\"k1\"/><line x1=\"138\" y1=\"26.5\" x2=\"138\" y2=\"123.5\" class=\"a d\"/><circle cx=\"138\" cy=\"26.5\" r=\"4.5\" class=\"ink\"/><circle cx=\"138\" cy=\"123.5\" r=\"4.5\" class=\"dot\"/><text x=\"146\" y=\"26\" text-anchor=\"start\" class=\"tn\">π/3</text><text x=\"146\" y=\"132\" text-anchor=\"start\" class=\"to\">−π/3</text><text x=\"200\" y=\"50\" text-anchor=\"start\" class=\"tn\">y = √3/2</text><text x=\"200\" y=\"108\" text-anchor=\"start\" class=\"to\">y = −√3/2</text></svg>",
      "cap": "Mirror in the x-axis: sine changes sign"
    },
    {
      "move": "Draw a right triangle",
      "how": "For a ratio of an inverse, name the angle, build a right triangle with the given ratio, find the third side by Pythagoras, and read off the ratio you need.",
      "eg": "For $\\cos\\left(\\tan^{-1}\\dfrac{3}{4}\\right)$: an acute angle with opposite side 3 and adjacent side 4 has hypotenuse 5, so the answer is $\\dfrac{4}{5}$.",
      "fig": "<svg viewBox=\"0 0 280 130\"><polygon points=\"50,110 170,110 170,20\" class=\"fs\"/><polygon points=\"50,110 170,110 170,20\" class=\"k1\"/><path d=\"M160 110 v-10 h10\" class=\"k1\"/><path d=\"M80 110 A30 30 0 0 0 74 92\" class=\"a\"/><text x=\"86\" y=\"104\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"110\" y=\"126\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"178\" y=\"70\" text-anchor=\"start\" class=\"t\">3</text><text x=\"104\" y=\"58\" text-anchor=\"end\" class=\"tg\">5</text><text x=\"16\" y=\"30\" text-anchor=\"start\" class=\"tg\">cos θ = 4/5</text></svg>",
      "cap": "tan θ = 3/4 gives a 3, 4, 5 triangle"
    },
    {
      "move": "Check a special value",
      "how": "Before trusting a formula or a guess, test it at an easy input such as $0$, $\\dfrac{1}{2}$ or $1$. One failure shows the guess is wrong.",
      "eg": "Is $2\\sin^{-1}x = \\sin^{-1}(2x)$? At $x = \\dfrac{1}{2}$ the left side is $2 \\times \\dfrac{\\pi}{6} = \\dfrac{\\pi}{3}$, but the right side is $\\sin^{-1}1 = \\dfrac{\\pi}{2}$. So the guess is false.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"72.5\" y=\"40\" text-anchor=\"middle\" class=\"tn\">2 sin⁻¹(½)</text><text x=\"72.5\" y=\"56\" text-anchor=\"middle\" class=\"ts\">= 2 × π/6 = π/3</text><text x=\"145\" y=\"48\" text-anchor=\"middle\" class=\"t\">≠</text><rect x=\"155\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"155\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"217.5\" y=\"40\" text-anchor=\"middle\" class=\"to\">sin⁻¹(2 × ½)</text><text x=\"217.5\" y=\"56\" text-anchor=\"middle\" class=\"ts\">= sin⁻¹ 1 = π/2</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"tr\">so 2 sin⁻¹x = sin⁻¹(2x) is false</text></svg>",
      "cap": "One easy value is enough to break a guess"
    },
    {
      "move": "Change the form (substitute)",
      "how": "Let the shape of the expression suggest a substitution that turns a square root into a single ratio. Then state the interval of the new angle.",
      "eg": "In $\\tan^{-1}\\dfrac{x}{\\sqrt{1 - x^2}}$, $|x| \\lt 1$, put $x = \\sin\\theta$ with $\\theta \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$: $\\sqrt{1 - x^2} = \\cos\\theta$, the expression becomes $\\tan^{-1}(\\tan\\theta) = \\theta = \\sin^{-1}x$.",
      "fig": "<svg viewBox=\"0 0 280 130\"><polygon points=\"40,110 200,110 200,20\" class=\"fs\"/><polygon points=\"40,110 200,110 200,20\" class=\"k1\"/><path d=\"M190 110 v-10 h10\" class=\"k1\"/><path d=\"M72 110 A32 32 0 0 0 67.9 94.3\" class=\"a\"/><text x=\"80\" y=\"104\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"120\" y=\"126\" text-anchor=\"middle\" class=\"t\">√(1 − x²)</text><text x=\"208\" y=\"70\" text-anchor=\"start\" class=\"t\">x</text><text x=\"110\" y=\"52\" text-anchor=\"end\" class=\"t\">1</text><text x=\"230\" y=\"110\" text-anchor=\"middle\" class=\"tn\">tan θ</text><text x=\"230\" y=\"126\" text-anchor=\"middle\" class=\"ts\">= x/√(1 − x²)</text></svg>",
      "cap": "With x = sin θ, the root becomes cos θ"
    },
    {
      "move": "Work backwards from the branch",
      "how": "You know where the answer must land. Start from that interval and ask which shift (by $\\pi$, $2\\pi$, or $\\pi - \\theta$) brings the given angle there.",
      "eg": "For $\\tan^{-1}(\\tan 2)$, the answer must be in $(-1.571, 1.571)$. Tangent repeats every $\\pi$, and $2 - \\pi \\approx -1.14$ is inside, so the value is $2 - \\pi$.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"22.6\" y=\"46\" width=\"194.8\" height=\"16\" class=\"fn\"/><line x1=\"10\" y1=\"54\" x2=\"285\" y2=\"54\" class=\"k1\"/><circle cx=\"244\" cy=\"54\" r=\"4.5\" class=\"ink\"/><circle cx=\"49.2\" cy=\"54\" r=\"5\" class=\"dot\"/><path d=\"M244 46 Q146.6 22 49.2 46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"146.6\" y=\"16\" text-anchor=\"middle\" class=\"to\">− π</text><text x=\"244\" y=\"76\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"49.2\" y=\"76\" text-anchor=\"middle\" class=\"to\">2 − π</text><text x=\"22.6\" y=\"92\" text-anchor=\"middle\" class=\"ts\">−π/2</text><text x=\"217.4\" y=\"92\" text-anchor=\"middle\" class=\"ts\">π/2</text></svg>",
      "cap": "Shift 2 by π to land in the branch"
    }
  ],
  "checks": [
    "The answer of $\\sin^{-1}$ or $\\tan^{-1}$ lies between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$; the answer of $\\cos^{-1}$ or $\\cot^{-1}$ lies between $0$ and $\\pi$.",
    "A negative input gives a negative angle for $\\sin^{-1}$ and $\\tan^{-1}$, but an obtuse angle for $\\cos^{-1}$ and $\\cot^{-1}$.",
    "A plain number such as $\\sin 5$ means radians. Use $\\pi \\approx 3.14$ to locate it before simplifying.",
    "Put your answer back: the ratio of your angle must equal the given input."
  ],
  "life": {
    "examples": [
      {
        "title": "Principal value of cos⁻¹",
        "q": "Find the principal value of $\\cos^{-1}\\dfrac{1}{2}$, and say why $-\\dfrac{\\pi}{3}$ is not accepted.",
        "life": "A ladder 4 m long stands with its foot 2 m from a wall. The angle it makes with the ground is the angle whose cosine is $\\dfrac{2}{4}$, and a real ladder leans at only one such angle, between $0$ and a right angle.",
        "solve": "The real thing says: one angle, $60°$. Prove it: let $y = \\cos^{-1}\\dfrac{1}{2}$, so $\\cos y = \\dfrac{1}{2}$ with $y \\in [0, \\pi]$. Since $\\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}$ and $\\dfrac{\\pi}{3}$ is in $[0, \\pi]$, the value is $\\dfrac{\\pi}{3}$. The angle $-\\dfrac{\\pi}{3}$ has the same cosine but lies outside the branch.",
        "cap": "Foot 2 m out, ladder 4 m long: cos θ = 2/4",
        "fig": "<svg viewBox=\"0 0 280 178\"><line x1=\"30\" y1=\"150\" x2=\"260\" y2=\"150\" class=\"k\"/><rect x=\"220\" y=\"20\" width=\"14\" height=\"130\" class=\"fs\"/><line x1=\"220\" y1=\"20\" x2=\"220\" y2=\"150\" class=\"k\"/><line x1=\"160\" y1=\"150\" x2=\"220\" y2=\"46\" class=\"a w4\"/><path d=\"M186 150 A26 26 0 0 0 173 127.5\" class=\"k1\"/><text x=\"186\" y=\"136\" text-anchor=\"start\" class=\"tn\">θ</text><text x=\"190\" y=\"168\" text-anchor=\"middle\" class=\"ts\">2 m</text><text x=\"178\" y=\"92\" text-anchor=\"end\" class=\"to\">4 m</text><text x=\"20\" y=\"40\" text-anchor=\"start\" class=\"tn\">cos θ = 2/4</text><text x=\"20\" y=\"58\" text-anchor=\"start\" class=\"tg\">θ = π/3</text><text x=\"240\" y=\"90\" text-anchor=\"start\" class=\"ts\">wall</text></svg>"
      },
      {
        "title": "Why the domain is restricted",
        "q": "Why must the domain of $\\sin x$ be cut down before $\\sin^{-1}$ can be defined, and which piece is chosen?",
        "life": "On a giant wheel at a fair, a seat's height above the centre is $R\\sin\\theta$, where $\\theta$ is the angle turned from the level position. The seat passes the same height twice in each turn, once going up and once coming down, so its height alone does not tell you the angle.",
        "solve": "The real thing says: a repeating quantity can be undone only within one stretch where it does not repeat. Prove it: $\\sin\\dfrac{\\pi}{6} = \\sin\\dfrac{5\\pi}{6} = \\dfrac{1}{2}$, so sine is not one-one on $\\mathbb{R}$. On $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$ sine increases from $-1$ to $1$ and takes each value once, so it is a bijection onto $[-1, 1]$, and its inverse $\\sin^{-1}$ exists.",
        "cap": "Two positions of a seat give the same height",
        "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"57.4\" y1=\"96\" x2=\"202.6\" y2=\"96\" class=\"m\"/><line x1=\"130\" y1=\"23.4\" x2=\"130\" y2=\"168.6\" class=\"m\"/><circle cx=\"130\" cy=\"96\" r=\"66\" class=\"k1\"/><line x1=\"130\" y1=\"96\" x2=\"187.2\" y2=\"63\" class=\"m\"/><line x1=\"130\" y1=\"96\" x2=\"130\" y2=\"30\" class=\"m\"/><line x1=\"130\" y1=\"96\" x2=\"72.8\" y2=\"63\" class=\"m\"/><line x1=\"130\" y1=\"96\" x2=\"72.8\" y2=\"129\" class=\"m\"/><line x1=\"130\" y1=\"96\" x2=\"130\" y2=\"162\" class=\"m\"/><line x1=\"130\" y1=\"96\" x2=\"187.2\" y2=\"129\" class=\"m\"/><line x1=\"50\" y1=\"63\" x2=\"216\" y2=\"63\" class=\"a d\"/><circle cx=\"187.2\" cy=\"63\" r=\"4.5\" class=\"dot\"/><circle cx=\"72.8\" cy=\"63\" r=\"4.5\" class=\"dot\"/><line x1=\"32\" y1=\"96\" x2=\"32\" y2=\"63\" class=\"k1\"/><text x=\"28\" y=\"84\" text-anchor=\"end\" class=\"ts\">R/2</text><text x=\"196\" y=\"54\" text-anchor=\"start\" class=\"to\">θ = π/6</text><text x=\"64\" y=\"54\" text-anchor=\"end\" class=\"to\">θ = 5π/6</text><text x=\"212\" y=\"80\" text-anchor=\"start\" class=\"ts\">same height</text><text x=\"145\" y=\"186\" text-anchor=\"middle\" class=\"tn\">height above centre = R sin θ</text></svg>"
      },
      {
        "title": "A ratio of an inverse function",
        "q": "Find the value of $\\sin\\left(\\tan^{-1}\\dfrac{5}{12}\\right)$.",
        "life": "A straight staircase rises 5 m over 12 m of floor. By Pythagoras the stairs run 13 m along the slope, so the height gained per metre of slope is $\\dfrac{5}{13}$.",
        "solve": "The real thing says: $\\dfrac{5}{13}$. Prove it: let $\\theta = \\tan^{-1}\\dfrac{5}{12}$, so $\\tan\\theta = \\dfrac{5}{12}$ with $\\theta$ in $\\left(0, \\dfrac{\\pi}{2}\\right)$ because the input is positive. In a right triangle with opposite side 5 and adjacent side 12, the hypotenuse is $\\sqrt{25 + 144} = 13$, so $\\sin\\theta = \\dfrac{5}{13}$.",
        "cap": "Rise 5 m over 12 m: the slope runs 13 m",
        "fig": "<svg viewBox=\"0 0 280 160\"><polyline points=\"30,130 30,117.5 60,117.5 60,105 90,105 90,92.5 120,92.5 120,80 150,80 150,67.5 180,67.5 180,55 210,55\" class=\"k w3\"/><line x1=\"30\" y1=\"130\" x2=\"210\" y2=\"130\" class=\"m\"/><line x1=\"210\" y1=\"130\" x2=\"210\" y2=\"55\" class=\"m\"/><line x1=\"30\" y1=\"130\" x2=\"210\" y2=\"55\" class=\"a d\"/><path d=\"M60 130 A30 30 0 0 0 57.7 118.5\" class=\"a\"/><text x=\"120\" y=\"148\" text-anchor=\"middle\" class=\"ts\">12 m</text><text x=\"216\" y=\"96\" text-anchor=\"start\" class=\"ts\">5 m</text><text x=\"132\" y=\"108\" text-anchor=\"start\" class=\"to\">13 m</text><text x=\"64\" y=\"126\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tg\">sin θ = 5/13</text></svg>"
      }
    ]
  }
};
