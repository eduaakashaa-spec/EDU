/* Maths Studio (Class 11), Chapter 3 Trigonometric Functions: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch3",
  "model": {
    "name": "Radians, place it, reduce it, one formula, test it",
    "idea": "Every question in this chapter goes back to one picture: a point $P$ moving round the unit circle, with $\\cos x$ and $\\sin x$ as its coordinates. Work in radians, place the angle on the circle, reduce it to an acute angle with the right sign, choose the one formula that fits the shape of the question, then test the answer with a simple angle.",
    "steps": [
      {
        "k": "Get the units right",
        "ask": "Is the angle in degrees or in radians? Is an arc length involved?",
        "tip": "$\\pi$ rad $= 180^\\circ$. In $l = r\\theta$ the angle must be in radians. An angle written without the degree sign is in radians."
      },
      {
        "k": "Place it on the circle",
        "ask": "Where does the angle end on the unit circle, and in which quadrant?",
        "tip": "Remove whole turns of $2\\pi$ (or $360^\\circ$) first. All, Sin, Tan, Cos tells you which functions are positive in quadrants I, II, III, IV."
      },
      {
        "k": "Reduce to an acute angle",
        "ask": "Is it an odd or an even multiple of $\\dfrac{\\pi}{2}$, plus or minus an acute angle?",
        "tip": "Odd multiple: sin changes to cos, tan to cot, sec to cosec. Even multiple: the function stays. The sign is that of the original function in that quadrant."
      },
      {
        "k": "Choose the formula",
        "ask": "Do I see a sum of angles, a double angle, $1 \\pm \\cos$, or a sum of two sines or cosines?",
        "tip": "Sum of angles: compound formula. $1 + \\cos 2x = 2\\cos^2 x$, $1 - \\cos 2x = 2\\sin^2 x$. A ratio of sums: turn each sum into a product and cancel."
      },
      {
        "k": "Test it",
        "ask": "Does the answer survive $x = 0$ or a standard angle, and is every $|\\sin|$ and $|\\cos|$ at most 1?",
        "tip": "Put one simple angle into both sides of an identity before you trust it. A wrong formula usually fails at once."
      }
    ],
    "cues": [
      [
        "degrees and minutes, or an arc length",
        "minutes as a fraction of a degree, convert to radians, then $l = r\\theta$"
      ],
      [
        "one ratio and the quadrant are given",
        "$\\sin^2 x + \\cos^2 x = 1$, then fix the sign from the quadrant"
      ],
      [
        "a large or negative angle",
        "remove whole turns, then the allied angle rule: function from odd or even, sign from the quadrant"
      ],
      [
        "an exact value like $\\sin 75^\\circ$ or $\\tan 15^\\circ$",
        "write it as a sum or difference of $30^\\circ$, $45^\\circ$, $60^\\circ$"
      ],
      [
        "a ratio like $\\dfrac{\\sin A + \\sin B}{\\cos A + \\cos B}$",
        "sum to product above and below, then cancel the common factor"
      ],
      [
        "values of $\\dfrac{x}{2}$ from a value of $x$",
        "find the quadrant of $\\dfrac{x}{2}$ first, then use $1 \\pm \\cos x = 2\\cos^2\\dfrac{x}{2}$ or $2\\sin^2\\dfrac{x}{2}$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 182\"><circle cx=\"110\" cy=\"92\" r=\"66\" class=\"fs\"/><circle cx=\"110\" cy=\"92\" r=\"66\" class=\"k1\"/><line x1=\"30\" y1=\"92\" x2=\"192\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"192\" y=\"106\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"116\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"110\" y1=\"92\" x2=\"152.4\" y2=\"41.4\" class=\"k\"/><line x1=\"152.4\" y1=\"41.4\" x2=\"152.4\" y2=\"92\" class=\"a d\"/><path d=\"M130 92 A20 20 0 0 0 122.9 76.7\" class=\"a\"/><path d=\"M176 92 A66 66 0 0 0 152.4 41.4\" class=\"g w4\"/><circle cx=\"152.4\" cy=\"41.4\" r=\"4.5\" class=\"dot\"/><text x=\"160.4\" y=\"35.4\" text-anchor=\"start\" class=\"to\">P(cos θ, sin θ)</text><text x=\"136\" y=\"84\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"184\" y=\"70.7\" text-anchor=\"start\" class=\"ts\">height = sin θ</text><text x=\"131.2\" y=\"107\" text-anchor=\"middle\" class=\"ts\">cos θ</text><text x=\"232\" y=\"120\" text-anchor=\"start\" class=\"tg\">arc = θ</text><text x=\"232\" y=\"136\" text-anchor=\"start\" class=\"ts\">(radius 1)</text><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"ts\">Radians, then a point on the unit circle</text></svg>",
    "cap": "Every angle becomes a point on the unit circle"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why does $l = r\\theta$ work only when $\\theta$ is in radians?",
      "hint": "One radian is defined as the angle made by an arc equal in length to the radius. How long is the arc for 2 radians? For $\\theta$ radians? Now try $60^\\circ$ with $r = 1$.",
      "answer": "By definition, an arc of length $r$ makes 1 radian at the centre, so an arc of length $2r$ makes 2 radians, and an arc of $\\theta$ radians has length $r\\theta$. The formula is the definition of radian measure. In degrees the arc is $\\dfrac{\\pi r}{180} \\times \\theta$, so using $l = r\\theta$ with degrees makes the answer about 57 times too large: $r = 1$, $60^\\circ$ would give an arc of 60 instead of about $1.05$.",
      "fig": "<svg viewBox=\"0 0 300 160\"><circle cx=\"100\" cy=\"84\" r=\"60\" class=\"fs\"/><circle cx=\"100\" cy=\"84\" r=\"60\" class=\"k1\"/><line x1=\"100\" y1=\"84\" x2=\"160\" y2=\"84\" class=\"k\"/><line x1=\"100\" y1=\"84\" x2=\"132.4\" y2=\"33.5\" class=\"k\"/><path d=\"M160 84 A60 60 0 0 0 132.4 33.5\" class=\"a w4\"/><path d=\"M116 84 A16 16 0 0 0 108.6 70.5\" class=\"a\"/><text x=\"130\" y=\"99\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"110\" y=\"54\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"168\" y=\"52\" text-anchor=\"start\" class=\"to\">l = r</text><text x=\"121\" y=\"80\" text-anchor=\"start\" class=\"to\">1</text><text x=\"250\" y=\"84\" text-anchor=\"middle\" class=\"tn\">l = r θ?</text><text x=\"250\" y=\"102\" text-anchor=\"middle\" class=\"ts\">θ = 57.3°?</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">Which number for θ makes l = r here?</text></svg>",
      "cap": "One radian: the arc is as long as the radius"
    },
    {
      "type": "predict",
      "q": "Without a calculator, predict the signs of $\\sin 2$, $\\cos 2$ and $\\tan 2$, where the angle is 2 radians.",
      "hint": "Compare 2 with $\\dfrac{\\pi}{2} \\approx 1.57$ and with $\\pi \\approx 3.14$. Which quadrant is that?",
      "answer": "Since $1.57 \\lt 2 \\lt 3.14$, the angle 2 lies between $\\dfrac{\\pi}{2}$ and $\\pi$, in the second quadrant (it is about $114.6^\\circ$). There only sin and cosec are positive. So $\\sin 2 \\gt 0$, $\\cos 2 \\lt 0$ and $\\tan 2 \\lt 0$. A calculator agrees: $\\sin 2 \\approx 0.909$, $\\cos 2 \\approx -0.416$, $\\tan 2 \\approx -2.185$.",
      "fig": "<svg viewBox=\"0 0 290 166\"><circle cx=\"120\" cy=\"84\" r=\"58\" class=\"fs\"/><circle cx=\"120\" cy=\"84\" r=\"58\" class=\"k1\"/><line x1=\"48\" y1=\"84\" x2=\"194\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"120\" y1=\"154\" x2=\"120\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"184\" y=\"100\" text-anchor=\"start\" class=\"ts\">0</text><text x=\"128\" y=\"20\" text-anchor=\"start\" class=\"ts\">π/2 ≈ 1.57</text><text x=\"58\" y=\"100\" text-anchor=\"end\" class=\"ts\">π ≈ 3.14</text><text x=\"128\" y=\"156\" text-anchor=\"start\" class=\"ts\">3π/2 ≈ 4.71</text><text x=\"150\" y=\"58\" text-anchor=\"middle\" class=\"tn\">I</text><text x=\"90\" y=\"58\" text-anchor=\"middle\" class=\"tn\">II</text><text x=\"90\" y=\"118\" text-anchor=\"middle\" class=\"tn\">III</text><text x=\"150\" y=\"118\" text-anchor=\"middle\" class=\"tn\">IV</text><text x=\"250\" y=\"60\" text-anchor=\"middle\" class=\"to\">Where</text><text x=\"250\" y=\"78\" text-anchor=\"middle\" class=\"to\">is 2?</text></svg>",
      "cap": "Quadrant boundaries in radians"
    },
    {
      "type": "flaw",
      "q": "A student writes $\\sin(x + y) = \\sin x + \\sin y$ and \"checks\" it with $x = y = 0$: both sides are 0. Where is the flaw?",
      "hint": "An identity must hold for every $x$ and $y$. Does one value that works prove that? Try two standard angles whose sum is also a standard angle.",
      "answer": "One case that works proves nothing about all cases; one case that fails is enough to disprove. Take $x = y = \\dfrac{\\pi}{4}$: $\\sin\\dfrac{\\pi}{2} = 1$, but $\\sin\\dfrac{\\pi}{4} + \\sin\\dfrac{\\pi}{4} = \\sqrt{2} \\approx 1.414$. The correct expansion is $\\sin(x + y) = \\sin x\\cos y + \\cos x\\sin y$. Also, $\\sin x + \\sin y$ can reach 2, while a sine never goes above 1."
    },
    {
      "type": "compare",
      "q": "Compare the graphs of $y = \\sin x$ and $y = \\cos x$. What is the same, and what is different?",
      "hint": "Look at where each graph is at $x = 0$, and where each first reaches its highest value. Then compare the values at $x$ and $-x$.",
      "answer": "Same: domain $\\mathbb{R}$, range $[-1, 1]$, period $2\\pi$, and exactly the same wave shape. Different: $\\sin x$ starts at 0 and peaks at $\\dfrac{\\pi}{2}$, while $\\cos x$ starts at its peak, 1. In fact $\\cos x = \\sin\\left(x + \\dfrac{\\pi}{2}\\right)$, so the cos graph is the sin graph shifted $\\dfrac{\\pi}{2}$ to the left. Also $\\cos(-x) = \\cos x$ (symmetric about the $y$-axis) while $\\sin(-x) = -\\sin x$, and the zeros are $n\\pi$ for sin but $(2n + 1)\\dfrac{\\pi}{2}$ for cos.",
      "fig": "<svg viewBox=\"0 0 290 146\"><line x1=\"16\" y1=\"70.9\" x2=\"280\" y2=\"70.9\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30.4\" y1=\"128\" x2=\"30.4\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"280\" y=\"85.9\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"37.4\" y=\"12\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"30.4,70.9 31.9,69.3 33.3,67.8 34.7,66.2 36.2,64.7 37.6,63.1 39.1,61.6 40.5,60.1 41.9,58.6 43.4,57.1 44.8,55.7 46.2,54.3 47.7,52.9 49.1,51.5 50.5,50.2 52,48.9 53.4,47.6 54.8,46.4 56.3,45.3 57.7,44.1 59.1,43 60.6,42 62,41 63.4,40.1 64.9,39.2 66.3,38.4 67.8,37.6 69.2,36.9 70.6,36.2 72.1,35.6 73.5,35.1 74.9,34.6 76.4,34.2 77.8,33.8 79.2,33.5 80.7,33.3 82.1,33.1 83.5,33 85,33 86.4,33 87.8,33.1 89.3,33.2 90.7,33.5 92.2,33.7 93.6,34.1 95,34.5 96.5,35 97.9,35.5 99.3,36.1 100.8,36.7 102.2,37.5 103.6,38.2 105.1,39 106.5,39.9 107.9,40.9 109.4,41.8 110.8,42.9 112.2,43.9 113.7,45.1 115.1,46.2 116.6,47.4 118,48.7 119.4,50 120.9,51.3 122.3,52.7 123.7,54 125.2,55.5 126.6,56.9 128,58.4 129.5,59.9 130.9,61.4 132.3,62.9 133.8,64.4 135.2,66 136.6,67.5 138.1,69.1 139.5,70.6 141,72.2 142.4,73.8 143.8,75.3 145.3,76.9 146.7,78.4 148.1,79.9 149.6,81.5 151,83 152.4,84.4 153.9,85.9 155.3,87.3 156.7,88.7 158.2,90.1 159.6,91.4 161,92.7 162.5,94 163.9,95.2 165.4,96.4 166.8,97.5 168.2,98.6 169.7,99.6 171.1,100.6 172.5,101.6 174,102.5 175.4,103.3 176.8,104.1 178.3,104.8 179.7,105.5 181.1,106.1 182.6,106.7 184,107.1 185.4,107.6 186.9,107.9 188.3,108.2 189.8,108.5 191.2,108.7 192.6,108.8 194.1,108.8 195.5,108.8 196.9,108.7 198.4,108.6 199.8,108.4 201.2,108.1 202.7,107.8 204.1,107.4 205.5,106.9 207,106.4 208.4,105.8 209.8,105.2 211.3,104.5 212.7,103.7 214.2,102.9 215.6,102 217,101.1 218.5,100.1 219.9,99.1 221.3,98 222.8,96.9 224.2,95.7 225.6,94.5 227.1,93.3 228.5,92 229.9,90.7 231.4,89.4 232.8,88 234.2,86.6 235.7,85.1 237.1,83.7 238.6,82.2 240,80.7 241.4,79.2 242.9,77.6 244.3,76.1 245.7,74.5 247.2,73 248.6,71.4 250,69.8 251.5,68.3 252.9,66.7 254.3,65.2 255.8,63.6 257.2,62.1 258.6,60.6 260.1,59.1\" class=\"k w3\"/><polyline points=\"30.4,33 31.9,33 33.3,33.1 34.7,33.3 36.2,33.5 37.6,33.8 39.1,34.1 40.5,34.5 41.9,35 43.4,35.5 44.8,36.1 46.2,36.8 47.7,37.5 49.1,38.3 50.5,39.1 52,40 53.4,40.9 54.8,41.9 56.3,42.9 57.7,44 59.1,45.2 60.6,46.3 62,47.5 63.4,48.8 64.9,50.1 66.3,51.4 67.8,52.8 69.2,54.2 70.6,55.6 72.1,57 73.5,58.5 74.9,60 76.4,61.5 77.8,63 79.2,64.5 80.7,66.1 82.1,67.6 83.5,69.2 85,70.8 86.4,72.3 87.8,73.9 89.3,75.5 90.7,77 92.2,78.5 93.6,80.1 95,81.6 96.5,83.1 97.9,84.5 99.3,86 100.8,87.4 102.2,88.8 103.6,90.2 105.1,91.5 106.5,92.8 107.9,94.1 109.4,95.3 110.8,96.5 112.2,97.6 113.7,98.7 115.1,99.7 116.6,100.7 118,101.6 119.4,102.5 120.9,103.4 122.3,104.2 123.7,104.9 125.2,105.5 126.6,106.2 128,106.7 129.5,107.2 130.9,107.6 132.3,108 133.8,108.3 135.2,108.5 136.6,108.7 138.1,108.8 139.5,108.8 141,108.8 142.4,108.7 143.8,108.6 145.3,108.4 146.7,108.1 148.1,107.7 149.6,107.3 151,106.9 152.4,106.3 153.9,105.7 155.3,105.1 156.7,104.4 158.2,103.6 159.6,102.8 161,101.9 162.5,101 163.9,100 165.4,99 166.8,97.9 168.2,96.8 169.7,95.7 171.1,94.4 172.5,93.2 174,91.9 175.4,90.6 176.8,89.2 178.3,87.9 179.7,86.4 181.1,85 182.6,83.5 184,82.1 185.4,80.6 186.9,79 188.3,77.5 189.8,76 191.2,74.4 192.6,72.8 194.1,71.3 195.5,69.7 196.9,68.1 198.4,66.6 199.8,65 201.2,63.5 202.7,62 204.1,60.5 205.5,59 207,57.5 208.4,56 209.8,54.6 211.3,53.2 212.7,51.8 214.2,50.5 215.6,49.2 217,47.9 218.5,46.7 219.9,45.5 221.3,44.4 222.8,43.3 224.2,42.2 225.6,41.2 227.1,40.3 228.5,39.4 229.9,38.5 231.4,37.8 232.8,37 234.2,36.4 235.7,35.7 237.1,35.2 238.6,34.7 240,34.2 241.4,33.9 242.9,33.6 244.3,33.3 245.7,33.1 247.2,33 248.6,33 250,33 251.5,33.1 252.9,33.2 254.3,33.4 255.8,33.7 257.2,34 258.6,34.4 260.1,34.9\" class=\"a w3\"/><line x1=\"139.7\" y1=\"67.9\" x2=\"139.7\" y2=\"73.9\" class=\"k1\"/><text x=\"139.7\" y=\"85.9\" text-anchor=\"middle\" class=\"ts\">π</text><line x1=\"249.1\" y1=\"67.9\" x2=\"249.1\" y2=\"73.9\" class=\"k1\"/><text x=\"249.1\" y=\"85.9\" text-anchor=\"middle\" class=\"ts\">2π</text><line x1=\"27.4\" y1=\"33\" x2=\"33.4\" y2=\"33\" class=\"k1\"/><text x=\"24.4\" y=\"37\" text-anchor=\"end\" class=\"ts\">1</text><line x1=\"27.4\" y1=\"108.8\" x2=\"33.4\" y2=\"108.8\" class=\"k1\"/><text x=\"24.4\" y=\"112.8\" text-anchor=\"end\" class=\"ts\">−1</text><text x=\"85.1\" y=\"27\" text-anchor=\"middle\" class=\"tn\">sin</text><text x=\"35.7\" y=\"27\" text-anchor=\"start\" class=\"to\">cos</text></svg>",
      "cap": "Both curves on one set of axes"
    },
    {
      "type": "whatif",
      "q": "What happens to the range and the period of $\\sin x$ if it becomes (a) $3\\sin x$, (b) $\\sin 3x$, (c) $\\sin x + 3$?",
      "hint": "Which change stretches the wave up and down, which squeezes it sideways, and which lifts the whole wave?",
      "answer": "(a) $3\\sin x$: the height is stretched, range $[-3, 3]$; the period stays $2\\pi$. (b) $\\sin 3x$: the wave runs three times as fast, so the period is $\\dfrac{2\\pi}{3}$; the range stays $[-1, 1]$. (c) $\\sin x + 3$: the whole wave is lifted, range $[2, 4]$; the period stays $2\\pi$. A number multiplying $x$ changes the period; a number outside changes the range.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"16\" y1=\"69.7\" x2=\"280\" y2=\"69.7\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30.4\" y1=\"124\" x2=\"30.4\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"280\" y=\"84.7\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"37.4\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"30.4,69.7 31.9,68.3 33.3,66.9 34.7,65.5 36.2,64.2 37.6,62.8 39.1,61.5 40.5,60.1 41.9,58.8 43.4,57.5 44.8,56.2 46.2,55 47.7,53.7 49.1,52.5 50.5,51.4 52,50.2 53.4,49.1 54.8,48 56.3,47 57.7,46 59.1,45 60.6,44.1 62,43.2 63.4,42.4 64.9,41.6 66.3,40.9 67.8,40.2 69.2,39.6 70.6,39 72.1,38.5 73.5,38 74.9,37.5 76.4,37.2 77.8,36.9 79.2,36.6 80.7,36.4 82.1,36.3 83.5,36.2 85,36.1 86.4,36.2 87.8,36.2 89.3,36.4 90.7,36.6 92.2,36.8 93.6,37.1 95,37.5 96.5,37.9 97.9,38.4 99.3,38.9 100.8,39.5 102.2,40.1 103.6,40.8 105.1,41.5 106.5,42.3 107.9,43.1 109.4,44 110.8,44.9 112.2,45.8 113.7,46.8 115.1,47.9 116.6,48.9 118,50 119.4,51.2 120.9,52.3 122.3,53.5 123.7,54.8 125.2,56 126.6,57.3 128,58.6 129.5,59.9 130.9,61.2 132.3,62.6 133.8,63.9 135.2,65.3 136.6,66.7 138.1,68.1 139.5,69.5 141,70.8 142.4,72.2 143.8,73.6 145.3,75 146.7,76.3 148.1,77.7 149.6,79 151,80.3 152.4,81.6 153.9,82.9 155.3,84.2 156.7,85.4 158.2,86.6 159.6,87.8 161,89 162.5,90.1 163.9,91.2 165.4,92.2 166.8,93.2 168.2,94.2 169.7,95.1 171.1,96 172.5,96.8 174,97.6 175.4,98.3 176.8,99 178.3,99.7 179.7,100.3 181.1,100.8 182.6,101.3 184,101.7 185.4,102.1 186.9,102.4 188.3,102.7 189.8,102.9 191.2,103.1 192.6,103.2 194.1,103.2 195.5,103.2 196.9,103.1 198.4,103 199.8,102.8 201.2,102.6 202.7,102.3 204.1,101.9 205.5,101.5 207,101.1 208.4,100.5 209.8,100 211.3,99.4 212.7,98.7 214.2,98 215.6,97.2 217,96.4 218.5,95.5 219.9,94.6 221.3,93.7 222.8,92.7 224.2,91.7 225.6,90.6 227.1,89.5 228.5,88.4 229.9,87.2 231.4,86 232.8,84.8 234.2,83.5 235.7,82.3 237.1,81 238.6,79.7 240,78.3 241.4,77 242.9,75.6 244.3,74.3 245.7,72.9 247.2,71.5 248.6,70.1 250,68.7 251.5,67.4 252.9,66 254.3,64.6 255.8,63.2 257.2,61.9 258.6,60.5 260.1,59.2\" class=\"k w3\"/><line x1=\"249.1\" y1=\"66.7\" x2=\"249.1\" y2=\"72.7\" class=\"k1\"/><text x=\"249.1\" y=\"84.7\" text-anchor=\"middle\" class=\"ts\">2π</text><line x1=\"27.4\" y1=\"36.1\" x2=\"33.4\" y2=\"36.1\" class=\"k1\"/><text x=\"24.4\" y=\"40.1\" text-anchor=\"end\" class=\"ts\">1</text><line x1=\"27.4\" y1=\"103.2\" x2=\"33.4\" y2=\"103.2\" class=\"k1\"/><text x=\"24.4\" y=\"107.2\" text-anchor=\"end\" class=\"ts\">−1</text><line x1=\"30.4\" y1=\"113.3\" x2=\"249.1\" y2=\"113.3\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"139.7\" y=\"127.3\" text-anchor=\"middle\" class=\"to\">one period</text><text x=\"225.3\" y=\"29.4\" text-anchor=\"end\" class=\"ts\">stretch? squeeze? lift?</text></svg>",
      "cap": "Start from sin x: height 1, repeats every 2π"
    },
    {
      "type": "why",
      "q": "Why is $\\tan x$ not defined at $x = \\dfrac{\\pi}{2}$, while $\\cot\\dfrac{\\pi}{2}$ is defined and equal to 0?",
      "hint": "Write both as ratios of the coordinates of $P$ on the unit circle. Where is $P$ when $x = \\dfrac{\\pi}{2}$?",
      "answer": "At $x = \\dfrac{\\pi}{2}$ the point $P$ is $(0, 1)$, so $\\cos x = 0$ and $\\sin x = 1$. Then $\\tan x = \\dfrac{\\sin x}{\\cos x} = \\dfrac{1}{0}$, which is not defined, and the graph of $\\tan$ has a vertical asymptote there. But $\\cot x = \\dfrac{\\cos x}{\\sin x} = \\dfrac{0}{1} = 0$. A ratio fails only when its denominator is zero."
    },
    {
      "type": "real",
      "q": "The giant wheel at a fair turns at a steady speed. Why does the height of a seat above the ground rise and fall in a repeating wave, and what decides the period and the range of heights?",
      "hint": "The seat moves round a circle like $P$ on the unit circle. Which coordinate of $P$ plays the part of the height, and what happens after one full turn?",
      "answer": "Take the centre of the wheel as the origin and the radius as $r$. A seat at angle $\\theta$ from the horizontal is at height (centre height) $+\\ r\\sin\\theta$. Since $\\theta$ grows steadily with time, the height follows a sine wave, and it repeats after every full turn, so the period is the time for one turn. The height ranges from (centre height) $- r$ at the bottom to (centre height) $+ r$ at the top, because $\\sin\\theta$ stays in $[-1, 1]$.",
      "fig": "<svg viewBox=\"0 0 300 156\"><line x1=\"30\" y1=\"146\" x2=\"270\" y2=\"146\" class=\"k\"/><line x1=\"110\" y1=\"76\" x2=\"82\" y2=\"146\" class=\"k1\"/><line x1=\"110\" y1=\"76\" x2=\"138\" y2=\"146\" class=\"k1\"/><circle cx=\"110\" cy=\"76\" r=\"56\" class=\"k\"/><line x1=\"110\" y1=\"76\" x2=\"158.5\" y2=\"48\" class=\"m\"/><circle cx=\"110\" cy=\"76\" r=\"3\" class=\"ink\"/><rect x=\"151.5\" y=\"44\" width=\"14\" height=\"12\" rx=\"2\" class=\"fo\"/><rect x=\"151.5\" y=\"44\" width=\"14\" height=\"12\" rx=\"2\" class=\"a\"/><path d=\"M127.3 66 A20 20 0 0 0 110 56\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"220\" y1=\"146\" x2=\"220\" y2=\"50\" class=\"g\"/><line x1=\"220\" y1=\"146\" x2=\"220\" y2=\"52\" class=\"g\" marker-end=\"url(#ag)\"/><line x1=\"167.5\" y1=\"50\" x2=\"224\" y2=\"50\" class=\"m d\"/><text x=\"228\" y=\"97\" text-anchor=\"start\" class=\"tg\">height h</text><line x1=\"110\" y1=\"76\" x2=\"54\" y2=\"76\" class=\"m d\"/><text x=\"80\" y=\"90\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"102\" y=\"68\" text-anchor=\"end\" class=\"ts\">centre</text></svg>",
      "cap": "A seat on a turning wheel"
    },
    {
      "type": "predict",
      "q": "Without a calculator, put $\\sin 1$, $\\sin 2$ and $\\sin 3$ in increasing order (angles in radians).",
      "hint": "Use $\\sin(\\pi - x) = \\sin x$ to move 2 and 3 into the first quadrant. How does $\\sin$ behave between 0 and $\\dfrac{\\pi}{2}$?",
      "answer": "$\\sin 2 = \\sin(\\pi - 2) \\approx \\sin 1.14$ and $\\sin 3 = \\sin(\\pi - 3) \\approx \\sin 0.14$. Now $0.14$, $1$ and $1.14$ all lie in $\\left(0, \\dfrac{\\pi}{2}\\right)$, where sin increases. Since $0.14 \\lt 1 \\lt 1.14$, we get $\\sin 3 \\lt \\sin 1 \\lt \\sin 2$. A calculator confirms: about $0.141$, $0.841$, $0.909$.",
      "fig": "<svg viewBox=\"0 0 290 158\"><path d=\"M222 120 A82 82 0 0 0 58 120\" class=\"k1\"/><line x1=\"46\" y1=\"120\" x2=\"234\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"128\" x2=\"140\" y2=\"26\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"120\" x2=\"140\" y2=\"38\" class=\"m d\"/><text x=\"140\" y=\"14\" text-anchor=\"middle\" class=\"ts\">π/2 ≈ 1.57</text><text x=\"54\" y=\"135\" text-anchor=\"end\" class=\"ts\">π ≈ 3.14</text><text x=\"224\" y=\"135\" text-anchor=\"start\" class=\"ts\">0</text><text x=\"140\" y=\"152\" text-anchor=\"middle\" class=\"ts\">Place 1, 2, 3 here. Height = sin</text></svg>",
      "cap": "Where do 1, 2 and 3 radians land on the unit circle?"
    }
  ],
  "worked": [
    {
      "title": "Clock hands in radians",
      "level": "Board 3 marks",
      "q": "The minute hand of a clock is 7 cm long. (a) How far does its tip move from 7:00 to 7:20? (b) Find the angle between the hour hand and the minute hand at 7:20, in degrees and in radians. (Use $\\pi = \\dfrac{22}{7}$.)",
      "hard": "Part (a) needs the angle in radians before $l = r\\theta$. Part (b) has a trap: the hour hand does not stay on the 7 while the minute hand moves, so the answer is not $90^\\circ$.",
      "steps": [
        {
          "move": "Read",
          "think": "Two different hands, two speeds. The minute hand makes a full turn, $360^\\circ$, in 60 minutes: $6^\\circ$ per minute. The hour hand makes $360^\\circ$ in 12 hours: $30^\\circ$ per hour, which is $0.5^\\circ$ per minute.",
          "write": "Minute hand: $6^\\circ$ per minute. Hour hand: $0.5^\\circ$ per minute."
        },
        {
          "move": "Do",
          "think": "(a) In 20 minutes the minute hand turns $20 \\times 6^\\circ = 120^\\circ$. Convert to radians before using the arc formula.",
          "write": "$120^\\circ = 120 \\times \\dfrac{\\pi}{180} = \\dfrac{2\\pi}{3}$ rad. $l = r\\theta = 7 \\times \\dfrac{2}{3} \\times \\dfrac{22}{7} = \\dfrac{44}{3} = 14\\dfrac{2}{3}$ cm."
        },
        {
          "move": "Picture",
          "think": "(b) Measure both hands clockwise from the 12. At 7:20 the minute hand points at the 4, which is $120^\\circ$. The hour hand has gone past the 7 by a third of an hour.",
          "write": "Hour hand: $7 \\times 30^\\circ + 20 \\times 0.5^\\circ = 220^\\circ$. Minute hand: $120^\\circ$.",
          "fig": "<svg viewBox=\"0 0 300 164\"><circle cx=\"82\" cy=\"88\" r=\"66\" class=\"fs\"/><circle cx=\"82\" cy=\"88\" r=\"66\" class=\"k\"/><text x=\"109\" y=\"45.2\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"128.8\" y=\"65\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"136\" y=\"92\" text-anchor=\"middle\" class=\"ts\">3</text><text x=\"128.8\" y=\"119\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"109\" y=\"138.8\" text-anchor=\"middle\" class=\"ts\">5</text><text x=\"82\" y=\"146\" text-anchor=\"middle\" class=\"ts\">6</text><text x=\"55\" y=\"138.8\" text-anchor=\"middle\" class=\"ts\">7</text><text x=\"35.2\" y=\"119\" text-anchor=\"middle\" class=\"ts\">8</text><text x=\"28\" y=\"92\" text-anchor=\"middle\" class=\"ts\">9</text><text x=\"35.2\" y=\"65\" text-anchor=\"middle\" class=\"ts\">10</text><text x=\"55\" y=\"45.2\" text-anchor=\"middle\" class=\"ts\">11</text><text x=\"82\" y=\"38\" text-anchor=\"middle\" class=\"ts\">12</text><line x1=\"82\" y1=\"88\" x2=\"121.8\" y2=\"111\" class=\"k w4\"/><line x1=\"82\" y1=\"88\" x2=\"61.4\" y2=\"112.5\" class=\"k w5\"/><circle cx=\"82\" cy=\"88\" r=\"3.5\" class=\"ink\"/><path d=\"M71.7 100.3 A16 16 0 0 0 95.9 96\" class=\"a w3\"/><line x1=\"82\" y1=\"88\" x2=\"82\" y2=\"46\" class=\"m d\"/><text x=\"162\" y=\"44\" text-anchor=\"start\" class=\"ts\">from 12, clockwise:</text><text x=\"162\" y=\"66\" text-anchor=\"start\" class=\"tn\">minute: 120°</text><text x=\"162\" y=\"88\" text-anchor=\"start\" class=\"tn\">hour: 220°</text><text x=\"162\" y=\"116\" text-anchor=\"start\" class=\"tg\">gap = 100°</text></svg>",
          "cap": "Both hands measured from 12"
        },
        {
          "move": "Do",
          "think": "The angle between them is the difference. Then convert.",
          "write": "$220^\\circ - 120^\\circ = 100^\\circ = 100 \\times \\dfrac{\\pi}{180} = \\dfrac{5\\pi}{9}$ rad."
        },
        {
          "move": "Check",
          "think": "Rough check: from the 4 to the 7 is three hour-gaps, $90^\\circ$, and the hour hand is a third of the way to the 8, adding $10^\\circ$. So $100^\\circ$ is right. For (a), the tip moves a third of the full circumference $2\\pi \\times 7 = 44$ cm, which is $\\dfrac{44}{3}$ cm.",
          "write": "$90^\\circ + 10^\\circ = 100^\\circ$ ✓; $\\dfrac{1}{3} \\times 44 = \\dfrac{44}{3}$ ✓"
        }
      ],
      "answer": "(a) $\\dfrac{44}{3} = 14\\dfrac{2}{3}$ cm (about $14.67$ cm). (b) $100^\\circ$, that is $\\dfrac{5\\pi}{9}$ radian.",
      "carry": "Convert to radians before using $l = r\\theta$, and check an arc against the fraction of a full circumference. For clocks, give each hand its own speed: $6^\\circ$ and $0.5^\\circ$ per minute.",
      "fig": "<svg viewBox=\"0 0 300 164\"><circle cx=\"82\" cy=\"88\" r=\"66\" class=\"fs\"/><circle cx=\"82\" cy=\"88\" r=\"66\" class=\"k\"/><text x=\"109\" y=\"45.2\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"128.8\" y=\"65\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"136\" y=\"92\" text-anchor=\"middle\" class=\"ts\">3</text><text x=\"128.8\" y=\"119\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"109\" y=\"138.8\" text-anchor=\"middle\" class=\"ts\">5</text><text x=\"82\" y=\"146\" text-anchor=\"middle\" class=\"ts\">6</text><text x=\"55\" y=\"138.8\" text-anchor=\"middle\" class=\"ts\">7</text><text x=\"35.2\" y=\"119\" text-anchor=\"middle\" class=\"ts\">8</text><text x=\"28\" y=\"92\" text-anchor=\"middle\" class=\"ts\">9</text><text x=\"35.2\" y=\"65\" text-anchor=\"middle\" class=\"ts\">10</text><text x=\"55\" y=\"45.2\" text-anchor=\"middle\" class=\"ts\">11</text><text x=\"82\" y=\"38\" text-anchor=\"middle\" class=\"ts\">12</text><line x1=\"82\" y1=\"88\" x2=\"121.8\" y2=\"111\" class=\"k w4\"/><line x1=\"82\" y1=\"88\" x2=\"61.4\" y2=\"112.5\" class=\"k w5\"/><circle cx=\"82\" cy=\"88\" r=\"3.5\" class=\"ink\"/><path d=\"M139.2 121 A66 66 0 0 0 82 22\" class=\"a w4\"/><text x=\"162\" y=\"40\" text-anchor=\"start\" class=\"tn\">minute hand 7 cm</text><text x=\"162\" y=\"60\" text-anchor=\"start\" class=\"ts\">from 7:00 to 7:20</text><text x=\"162\" y=\"92\" text-anchor=\"start\" class=\"to\">arc l = ?</text><text x=\"162\" y=\"112\" text-anchor=\"start\" class=\"ts\">angle between hands?</text></svg>",
      "cap": "The clock at 7:20, minute hand swept from 12"
    },
    {
      "title": "A product-to-sum proof",
      "level": "Board 4 marks · JEE Main",
      "q": "Prove that $\\cos 2x\\cos\\dfrac{x}{2} - \\cos 3x\\cos\\dfrac{9x}{2} = \\sin 5x\\sin\\dfrac{5x}{2}$.",
      "hard": "There are four different angles and none of the double or compound angle formulas fits. Expanding $\\cos 3x$ as $4\\cos^3 x - 3\\cos x$ leads nowhere. The way in is to notice that each term is a product of two cosines.",
      "steps": [
        {
          "move": "Read",
          "think": "The left side is a difference of two products of cosines. The right side is a single product of sines. Products on the left, a product on the right: I will turn the products into sums, hope something cancels, then turn the result back into a product.",
          "write": "LHS: $\\cos 2x\\cos\\dfrac{x}{2} - \\cos 3x\\cos\\dfrac{9x}{2}$"
        },
        {
          "move": "Recall",
          "think": "Product to sum for two cosines, and sum to product for a difference of cosines.",
          "write": "$2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)$; $\\cos C - \\cos D = -2\\sin\\dfrac{C + D}{2}\\sin\\dfrac{C - D}{2}$"
        },
        {
          "move": "Do",
          "think": "Multiply the left side by 2 and divide by 2, so each product gets its 2. Add and subtract the angles: $2x \\pm \\dfrac{x}{2}$ gives $\\dfrac{5x}{2}, \\dfrac{3x}{2}$; $3x \\pm \\dfrac{9x}{2}$ gives $\\dfrac{15x}{2}, -\\dfrac{3x}{2}$.",
          "write": "LHS $= \\dfrac{1}{2}\\left[\\cos\\dfrac{5x}{2} + \\cos\\dfrac{3x}{2} - \\cos\\dfrac{15x}{2} - \\cos\\left(-\\dfrac{3x}{2}\\right)\\right]$"
        },
        {
          "move": "Idea",
          "think": "Cos is even, so $\\cos\\left(-\\dfrac{3x}{2}\\right) = \\cos\\dfrac{3x}{2}$. The two $\\dfrac{3x}{2}$ terms cancel. That is the reason the question was built this way.",
          "write": "LHS $= \\dfrac{1}{2}\\left[\\cos\\dfrac{5x}{2} - \\cos\\dfrac{15x}{2}\\right]$",
          "fig": "<svg viewBox=\"0 0 300 128\"><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"ts\">angles after product to sum</text><rect x=\"6\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"fg\"/><rect x=\"6\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"39\" y=\"54\" text-anchor=\"middle\" class=\"tg\">5x/2</text><rect x=\"80\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"fn\"/><rect x=\"80\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"113\" y=\"54\" text-anchor=\"middle\" class=\"tn\">3x/2</text><rect x=\"154\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"fg\"/><rect x=\"154\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"187\" y=\"54\" text-anchor=\"middle\" class=\"tg\">15x/2</text><rect x=\"228\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"fn\"/><rect x=\"228\" y=\"34\" width=\"66\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"261\" y=\"54\" text-anchor=\"middle\" class=\"tn\">−3x/2</text><line x1=\"84\" y1=\"38\" x2=\"142\" y2=\"62\" class=\"r w3\"/><line x1=\"232\" y1=\"38\" x2=\"290\" y2=\"62\" class=\"r w3\"/><text x=\"113\" y=\"88\" text-anchor=\"middle\" class=\"ts\">+ cos(3x/2)</text><text x=\"261\" y=\"88\" text-anchor=\"middle\" class=\"ts\">− cos(3x/2)</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"to\">cos is even: the two cancel</text></svg>",
          "cap": "Two of the four terms cancel"
        },
        {
          "move": "Do",
          "think": "Now a difference of cosines. Half the sum: $\\dfrac{1}{2}\\left(\\dfrac{5x}{2} + \\dfrac{15x}{2}\\right) = 5x$. Half the difference: $\\dfrac{1}{2}\\left(\\dfrac{5x}{2} - \\dfrac{15x}{2}\\right) = -\\dfrac{5x}{2}$. Then sin is odd.",
          "write": "$= \\dfrac{1}{2}\\left(-2\\sin 5x\\sin\\left(-\\dfrac{5x}{2}\\right)\\right) = \\sin 5x\\sin\\dfrac{5x}{2} =$ RHS"
        },
        {
          "move": "Check",
          "think": "Test $x = 0$: LHS $= 1 \\cdot 1 - 1 \\cdot 1 = 0$, RHS $= 0$. Test $x = 0.3$ on a calculator: both sides come to about $0.6799$. The signs survived.",
          "write": "$x = 0$: $0 = 0$ ✓; $x = 0.3$: $0.6799 \\approx 0.6799$ ✓"
        }
      ],
      "answer": "Using $2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)$ on each product, the $\\cos\\dfrac{3x}{2}$ terms cancel, and $\\dfrac{1}{2}\\left[\\cos\\dfrac{5x}{2} - \\cos\\dfrac{15x}{2}\\right] = \\sin 5x\\sin\\dfrac{5x}{2}$.",
      "carry": "When a side is made of products with unrelated angles, turn the products into sums and look for terms that cancel. Then turn what is left back into a product if the other side is a product.",
      "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"6\" y=\"14\" width=\"130\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"6\" y=\"14\" width=\"130\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"71\" y=\"33\" text-anchor=\"middle\" class=\"tn\">cos 2x · cos(x/2)</text><text x=\"71\" y=\"49\" text-anchor=\"middle\" class=\"ts\">product</text><text x=\"150\" y=\"40\" text-anchor=\"middle\" class=\"tn\">−</text><rect x=\"164\" y=\"14\" width=\"130\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"164\" y=\"14\" width=\"130\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"229\" y=\"33\" text-anchor=\"middle\" class=\"tn\">cos 3x · cos(9x/2)</text><text x=\"229\" y=\"49\" text-anchor=\"middle\" class=\"ts\">product</text><line x1=\"71\" y1=\"60\" x2=\"71\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"229\" y1=\"60\" x2=\"229\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"6\" y=\"86\" width=\"130\" height=\"30\" rx=\"8\" class=\"fo\"/><rect x=\"6\" y=\"86\" width=\"130\" height=\"30\" rx=\"8\" class=\"k1\"/><text x=\"71\" y=\"105\" text-anchor=\"middle\" class=\"to\">sum of cosines</text><rect x=\"164\" y=\"86\" width=\"130\" height=\"30\" rx=\"8\" class=\"fo\"/><rect x=\"164\" y=\"86\" width=\"130\" height=\"30\" rx=\"8\" class=\"k1\"/><text x=\"229\" y=\"105\" text-anchor=\"middle\" class=\"to\">sum of cosines</text></svg>",
      "cap": "Two products: turn each into a sum"
    },
    {
      "title": "Half angles from one ratio",
      "level": "Board 4 marks",
      "q": "If $\\tan x = \\dfrac{3}{4}$ and $\\pi \\lt x \\lt \\dfrac{3\\pi}{2}$, find $\\sin\\dfrac{x}{2}$, $\\cos\\dfrac{x}{2}$ and $\\tan\\dfrac{x}{2}$.",
      "hard": "There are two quadrants in play. $x$ is in the third quadrant, but $\\dfrac{x}{2}$ is in the second, so the signs of the half-angle values are not the signs of $\\sin x$ and $\\cos x$.",
      "steps": [
        {
          "move": "Read",
          "think": "$x$ is in quadrant III, where tan is positive, which agrees with $\\tan x = \\dfrac{3}{4}$. Halve the inequality to place $\\dfrac{x}{2}$.",
          "write": "$\\pi \\lt x \\lt \\dfrac{3\\pi}{2} \\Rightarrow \\dfrac{\\pi}{2} \\lt \\dfrac{x}{2} \\lt \\dfrac{3\\pi}{4}$: quadrant II, so $\\sin\\dfrac{x}{2} \\gt 0$, $\\cos\\dfrac{x}{2} \\lt 0$.",
          "fig": "<svg viewBox=\"0 0 300 164\"><circle cx=\"96\" cy=\"84\" r=\"62\" class=\"fs\"/><circle cx=\"96\" cy=\"84\" r=\"62\" class=\"k1\"/><line x1=\"20\" y1=\"84\" x2=\"174\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"158\" x2=\"96\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"174\" y=\"98\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"102\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><path d=\"M96 84 L96 22 A62 62 0 0 0 52.2 40.2 Z\" class=\"fo\"/><line x1=\"96\" y1=\"84\" x2=\"52.2\" y2=\"40.2\" class=\"a\"/><line x1=\"96\" y1=\"84\" x2=\"96\" y2=\"22\" class=\"a\"/><text x=\"46.2\" y=\"36.2\" text-anchor=\"end\" class=\"to\">3π/4</text><text x=\"84\" y=\"56\" text-anchor=\"middle\" class=\"to\">x/2</text><text x=\"186\" y=\"40\" text-anchor=\"start\" class=\"tn\">x/2 lies in</text><text x=\"186\" y=\"58\" text-anchor=\"start\" class=\"tn\">quadrant II</text><text x=\"186\" y=\"84\" text-anchor=\"start\" class=\"tg\">sin(x/2): +</text><text x=\"186\" y=\"104\" text-anchor=\"start\" class=\"tr\">cos(x/2): −</text></svg>",
          "cap": "Halving the angle moves it to quadrant II"
        },
        {
          "move": "Do",
          "think": "I need $\\cos x$ for the half-angle formulas. $\\sec^2 x = 1 + \\tan^2 x$. In quadrant III, $\\sec x$ (like $\\cos x$) is negative.",
          "write": "$\\sec^2 x = 1 + \\dfrac{9}{16} = \\dfrac{25}{16}$, so $\\sec x = -\\dfrac{5}{4}$ and $\\cos x = -\\dfrac{4}{5}$."
        },
        {
          "move": "Recall",
          "think": "Read $\\cos 2\\theta$ backwards with $\\theta = \\dfrac{x}{2}$.",
          "write": "$2\\cos^2\\dfrac{x}{2} = 1 + \\cos x$, $2\\sin^2\\dfrac{x}{2} = 1 - \\cos x$"
        },
        {
          "move": "Do",
          "think": "Substitute, take square roots, and only now use the signs from quadrant II.",
          "write": "$\\cos^2\\dfrac{x}{2} = \\dfrac{1 - \\frac{4}{5}}{2} = \\dfrac{1}{10}$, so $\\cos\\dfrac{x}{2} = -\\dfrac{1}{\\sqrt{10}}$. $\\sin^2\\dfrac{x}{2} = \\dfrac{1 + \\frac{4}{5}}{2} = \\dfrac{9}{10}$, so $\\sin\\dfrac{x}{2} = \\dfrac{3}{\\sqrt{10}}$. $\\tan\\dfrac{x}{2} = -3$."
        },
        {
          "move": "Check",
          "think": "Use $\\tan x = \\dfrac{2t}{1 - t^2}$ with $t = \\tan\\dfrac{x}{2} = -3$: $\\dfrac{-6}{1 - 9} = \\dfrac{3}{4}$. That is the given value. Also $\\dfrac{9}{10} + \\dfrac{1}{10} = 1$.",
          "write": "$\\dfrac{2(-3)}{1 - 9} = \\dfrac{3}{4}$ ✓, $\\sin^2 + \\cos^2 = 1$ ✓"
        }
      ],
      "answer": "$\\sin\\dfrac{x}{2} = \\dfrac{3}{\\sqrt{10}}$, $\\cos\\dfrac{x}{2} = -\\dfrac{1}{\\sqrt{10}}$, $\\tan\\dfrac{x}{2} = -3$.",
      "carry": "Fix the quadrant of the angle you are asked about, not the one you are given. Square-root formulas give $\\pm$, and only that quadrant chooses the sign.",
      "fig": "<svg viewBox=\"0 0 300 164\"><circle cx=\"96\" cy=\"84\" r=\"62\" class=\"fs\"/><circle cx=\"96\" cy=\"84\" r=\"62\" class=\"k1\"/><line x1=\"20\" y1=\"84\" x2=\"174\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"158\" x2=\"96\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"174\" y=\"98\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"102\" y=\"14\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"96\" y1=\"84\" x2=\"46.4\" y2=\"121.2\" class=\"k\"/><line x1=\"46.4\" y1=\"121.2\" x2=\"46.4\" y2=\"84\" class=\"a\"/><circle cx=\"46.4\" cy=\"121.2\" r=\"4.5\" class=\"dot\"/><path d=\"M114 84 A18 18 0 1 0 81.6 94.8\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"58.4\" y=\"131.2\" text-anchor=\"start\" class=\"to\">(−4, −3)</text><text x=\"71.2\" y=\"78\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"52.4\" y=\"106.6\" text-anchor=\"start\" class=\"ts\">3</text><text x=\"186\" y=\"40\" text-anchor=\"start\" class=\"tn\">tan x = 3/4</text><text x=\"186\" y=\"60\" text-anchor=\"start\" class=\"ts\">x in quadrant III</text></svg>",
      "cap": "tan x = 3/4 with x in quadrant III"
    }
  ],
  "stuck": [
    {
      "move": "Draw the unit circle",
      "how": "Mark where the angle ends. The coordinates of that point are $\\cos$ and $\\sin$, and the quadrant gives the signs.",
      "eg": "For $\\cos(-1710^\\circ)$: add five full turns, $-1710^\\circ + 1800^\\circ = 90^\\circ$. The point is at the top, $(0, 1)$, so $\\cos(-1710^\\circ) = 0$.",
      "fig": "<svg viewBox=\"0 0 300 160\"><circle cx=\"100\" cy=\"82\" r=\"58\" class=\"fs\"/><circle cx=\"100\" cy=\"82\" r=\"58\" class=\"k1\"/><line x1=\"28\" y1=\"82\" x2=\"174\" y2=\"82\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"100\" y1=\"152\" x2=\"100\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"174\" y=\"96\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"106\" y=\"16\" text-anchor=\"start\" class=\"ts\">y</text><circle cx=\"100\" cy=\"24\" r=\"5\" class=\"dot\"/><text x=\"90\" y=\"20\" text-anchor=\"end\" class=\"to\">(0, 1)</text><path d=\"M122 82 A22 22 0 0 0 100 60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"tn\">−1710° + 1800°</text><text x=\"240\" y=\"92\" text-anchor=\"middle\" class=\"tg\">= 90°</text><text x=\"240\" y=\"120\" text-anchor=\"middle\" class=\"ts\">cos = x = 0</text></svg>",
      "cap": "Five full turns bring −1710° to 90°"
    },
    {
      "move": "Test a simple angle",
      "how": "When you cannot remember which of two formulas is right, put $x = 0$ or another standard angle into both.",
      "eg": "Is $\\cos 3x = 4\\cos^3 x - 3\\cos x$ or $3\\cos x - 4\\cos^3 x$? At $x = 0$: $\\cos 0 = 1$. The first gives $4 - 3 = 1$, the second gives $-1$. So it is the first.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"8\" y=\"18\" width=\"130\" height=\"46\" rx=\"8\" class=\"fg\"/><rect x=\"8\" y=\"18\" width=\"130\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"73\" y=\"38\" text-anchor=\"middle\" class=\"tg\">4 cos³x − 3 cos x</text><text x=\"73\" y=\"54\" text-anchor=\"middle\" class=\"ts\">4 − 3 = 1</text><rect x=\"152\" y=\"18\" width=\"130\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"152\" y=\"18\" width=\"130\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"217\" y=\"38\" text-anchor=\"middle\" class=\"tr\">3 cos x − 4 cos³x</text><text x=\"217\" y=\"54\" text-anchor=\"middle\" class=\"ts\">3 − 4 = −1</text><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"tn\">cos 3x at x = 0 is cos 0 = 1</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"ts\">only the first matches</text></svg>",
      "cap": "Put x = 0 into both versions"
    },
    {
      "move": "Use mirror symmetry",
      "how": "Allied angles are reflections of the same point on the unit circle, so their values agree up to sign.",
      "eg": "The points for $x$ and $\\pi - x$ are mirror images in the $y$-axis: same height, opposite $x$-coordinate. So $\\sin(\\pi - x) = \\sin x$ and $\\cos(\\pi - x) = -\\cos x$.",
      "fig": "<svg viewBox=\"0 0 290 188\"><circle cx=\"145\" cy=\"98\" r=\"62\" class=\"fs\"/><circle cx=\"145\" cy=\"98\" r=\"62\" class=\"k1\"/><line x1=\"69\" y1=\"98\" x2=\"223\" y2=\"98\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"172\" x2=\"145\" y2=\"22\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"223\" y=\"112\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"151\" y=\"28\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"145\" y1=\"98\" x2=\"195.8\" y2=\"62.4\" class=\"k\"/><line x1=\"145\" y1=\"98\" x2=\"94.2\" y2=\"62.4\" class=\"a\"/><circle cx=\"195.8\" cy=\"62.4\" r=\"4.5\" class=\"ink\"/><circle cx=\"94.2\" cy=\"62.4\" r=\"4.5\" class=\"dot\"/><line x1=\"94.2\" y1=\"62.4\" x2=\"195.8\" y2=\"62.4\" class=\"m d\"/><text x=\"203.8\" y=\"58.4\" text-anchor=\"start\" class=\"tn\">x</text><text x=\"86.2\" y=\"58.4\" text-anchor=\"end\" class=\"to\">π − x</text><text x=\"145\" y=\"184\" text-anchor=\"middle\" class=\"ts\">same height, x-coordinate changes sign</text></svg>",
      "cap": "x and π − x are mirror images in the y-axis"
    },
    {
      "move": "Check the units",
      "how": "A wildly wrong size often means degrees were used where radians belong.",
      "eg": "Arc on a circle of radius 10 cm for $60^\\circ$: $l = 10 \\times 60 = 600$ cm is absurd for a circle only about 63 cm round. In radians, $l = 10 \\times \\dfrac{\\pi}{3} \\approx 10.47$ cm.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"66\" cy=\"78\" r=\"52\" class=\"fs\"/><circle cx=\"66\" cy=\"78\" r=\"52\" class=\"k1\"/><line x1=\"66\" y1=\"78\" x2=\"118\" y2=\"78\" class=\"k\"/><line x1=\"66\" y1=\"78\" x2=\"92\" y2=\"33\" class=\"k\"/><path d=\"M118 78 A52 52 0 0 0 92 33\" class=\"a w4\"/><path d=\"M80 78 A14 14 0 0 0 73 65.9\" class=\"a\"/><text x=\"94\" y=\"92\" text-anchor=\"middle\" class=\"ts\">10 cm</text><text x=\"84\" y=\"74\" text-anchor=\"start\" class=\"ts\">60°</text><text x=\"136\" y=\"50\" text-anchor=\"start\" class=\"ts\">whole circle ≈ 62.8 cm</text><text x=\"136\" y=\"78\" text-anchor=\"start\" class=\"tr\">l = 10 × 60 = 600?</text><text x=\"136\" y=\"104\" text-anchor=\"start\" class=\"tg\">l = 10π/3 ≈ 10.47</text></svg>",
      "cap": "An answer longer than the whole circle is wrong"
    },
    {
      "move": "Rebuild from the master formula",
      "how": "Almost every formula of the chapter comes from $\\cos(x + y)$ and $\\sin(x + y)$. If you forget one, derive it in two lines.",
      "eg": "Forgot $\\cos 2x$ in terms of $\\cos x$? Put $y = x$: $\\cos 2x = \\cos^2 x - \\sin^2 x$, then replace $\\sin^2 x$ by $1 - \\cos^2 x$ to get $2\\cos^2 x - 1$.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"4\" y=\"30\" width=\"88\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"30\" width=\"88\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"48\" y=\"49\" text-anchor=\"middle\" class=\"tn\">cos(x + y)</text><text x=\"48\" y=\"65\" text-anchor=\"middle\" class=\"ts\">master</text><line x1=\"93\" y1=\"52\" x2=\"105\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"106\" y=\"30\" width=\"92\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"106\" y=\"30\" width=\"92\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"152\" y=\"49\" text-anchor=\"middle\" class=\"tn\">cos²x − sin²x</text><text x=\"152\" y=\"65\" text-anchor=\"middle\" class=\"ts\">put y = x</text><line x1=\"199\" y1=\"52\" x2=\"211\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"212\" y=\"30\" width=\"84\" height=\"44\" rx=\"8\" class=\"fg\"/><rect x=\"212\" y=\"30\" width=\"84\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"254\" y=\"49\" text-anchor=\"middle\" class=\"tg\">2cos²x − 1</text><text x=\"254\" y=\"65\" text-anchor=\"middle\" class=\"ts\">sin² = 1 − cos²</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">one formula, many results</text></svg>",
      "cap": "Rebuild from cos(x + y)"
    },
    {
      "move": "Work backwards from the target",
      "how": "Look at the side you must reach and ask which formula would produce it.",
      "eg": "To show $\\dfrac{\\sin 5x + \\sin 3x}{\\cos 5x + \\cos 3x} = \\tan 4x$, the target $\\dfrac{\\sin 4x}{\\cos 4x}$ needs angle $4x$, and $4x$ is half of $5x + 3x$: sum to product gives $2\\sin 4x\\cos x$ over $2\\cos 4x\\cos x$.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"4\" y=\"30\" width=\"88\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"30\" width=\"88\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"48\" y=\"49\" text-anchor=\"middle\" class=\"tn\">tan 4x</text><text x=\"48\" y=\"65\" text-anchor=\"middle\" class=\"ts\">target</text><line x1=\"93\" y1=\"52\" x2=\"105\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"106\" y=\"30\" width=\"92\" height=\"44\" rx=\"8\" class=\"fo\"/><rect x=\"106\" y=\"30\" width=\"92\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"152\" y=\"49\" text-anchor=\"middle\" class=\"to\">4x</text><text x=\"152\" y=\"65\" text-anchor=\"middle\" class=\"ts\">= (5x + 3x)/2</text><line x1=\"199\" y1=\"52\" x2=\"211\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"212\" y=\"30\" width=\"84\" height=\"44\" rx=\"8\" class=\"fg\"/><rect x=\"212\" y=\"30\" width=\"84\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"254\" y=\"49\" text-anchor=\"middle\" class=\"tg\">sum to</text><text x=\"254\" y=\"65\" text-anchor=\"middle\" class=\"ts\">product</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">read the arrows from the answer backwards</text></svg>",
      "cap": "The target angle tells you the formula"
    }
  ],
  "checks": [
    "$|\\sin x| \\le 1$ and $|\\cos x| \\le 1$: an answer like $\\sin x = \\dfrac{5}{4}$ means a slip.",
    "Signs: All, Sin, Tan, Cos are positive in quadrants I to IV; each reciprocal has the sign of its function.",
    "Put $x = 0$ or a standard angle into both sides of an identity before you trust it.",
    "Radians in $l = r\\theta$, and $\\pi$ rad $= 180^\\circ$."
  ],
  "life": {
    "examples": [
      {
        "title": "How far a wheel rolls",
        "q": "A bicycle wheel has radius 35 cm. How far does the bicycle move when the wheel turns through 10 radians, and about how many revolutions is that?",
        "life": "When a wheel rolls without slipping, every bit of its rim touches the road once, so the distance moved equals the length of rim that has turned. Cycle and car odometers count wheel turns to measure distance this way.",
        "solve": "The real thing says: distance moved = length of rim turned = arc length. Prove it: $l = r\\theta = 35 \\times 10 = 350$ cm $= 3.5$ m, with $\\theta$ in radians. One revolution is $2\\pi$ radians, so 10 radians is $\\dfrac{10}{2\\pi} \\approx 1.59$ revolutions.",
        "cap": "The rim that turns is laid out along the road",
        "fig": "<svg viewBox=\"0 0 300 158\"><line x1=\"14\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"k\"/><circle cx=\"70\" cy=\"76\" r=\"44\" class=\"fs\"/><circle cx=\"70\" cy=\"76\" r=\"44\" class=\"k\"/><circle cx=\"70\" cy=\"76\" r=\"3\" class=\"ink\"/><line x1=\"70\" y1=\"76\" x2=\"70\" y2=\"120\" class=\"k1\"/><text x=\"65\" y=\"92\" text-anchor=\"end\" class=\"ts\">35 cm</text><path d=\"M70 127 A51 51 0 1 1 114.2 50.5\" class=\"a w3\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"134\" x2=\"280\" y2=\"134\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"190\" y=\"150\" text-anchor=\"middle\" class=\"to\">10 rad: 350 cm</text><text x=\"210\" y=\"40\" text-anchor=\"middle\" class=\"tn\">l = r θ</text></svg>"
      },
      {
        "title": "Whole turns change nothing",
        "q": "Find $\\sin\\dfrac{31\\pi}{3}$ by removing whole turns.",
        "life": "The hour hand of a clock points the same way at 3 o'clock in the morning and at 3 o'clock in the afternoon: after a whole turn of 12 hours, it is back where it was.",
        "solve": "The real thing says: whole turns can be dropped, only the left-over angle matters. Prove it: $\\dfrac{31\\pi}{3} = 10\\pi + \\dfrac{\\pi}{3}$, and $10\\pi$ is 5 whole turns of $2\\pi$. Since $\\sin$ has period $2\\pi$, $\\sin\\dfrac{31\\pi}{3} = \\sin\\dfrac{\\pi}{3} = \\dfrac{\\sqrt{3}}{2}$.",
        "cap": "Five whole turns, then π/3 more",
        "fig": "<svg viewBox=\"0 0 300 160\"><circle cx=\"96\" cy=\"80\" r=\"54\" class=\"fs\"/><circle cx=\"96\" cy=\"80\" r=\"54\" class=\"k1\"/><line x1=\"28\" y1=\"80\" x2=\"166\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"146\" x2=\"96\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"166\" y=\"94\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"102\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"96\" y1=\"80\" x2=\"123\" y2=\"33.2\" class=\"k\"/><circle cx=\"123\" cy=\"33.2\" r=\"4.5\" class=\"dot\"/><circle cx=\"96\" cy=\"80\" r=\"16\" class=\"m d\"/><circle cx=\"96\" cy=\"80\" r=\"22\" class=\"m d\"/><circle cx=\"96\" cy=\"80\" r=\"28\" class=\"m d\"/><path d=\"M136 80 A40 40 0 0 0 116 45.4\" class=\"a w3\" marker-end=\"url(#ao)\"/><text x=\"131\" y=\"29.2\" text-anchor=\"start\" class=\"to\">π/3</text><text x=\"234\" y=\"60\" text-anchor=\"middle\" class=\"tn\">31π/3</text><text x=\"234\" y=\"82\" text-anchor=\"middle\" class=\"ts\">= 5 turns + π/3</text><text x=\"234\" y=\"112\" text-anchor=\"middle\" class=\"tg\">sin = √3/2</text></svg>"
      },
      {
        "title": "Sum to product and beats",
        "q": "Write $\\sin 5x + \\sin 3x$ as a product. Which factor changes quickly and which slowly?",
        "life": "When two guitar strings that are slightly out of tune are played together, the sound grows louder and softer again and again. Musicians tune by turning a peg until these beats slow down and stop.",
        "solve": "The real thing says: when two waves are added, the sum can be written as one wave whose size swells and fades. Prove it: $\\sin C + \\sin D = 2\\sin\\dfrac{C + D}{2}\\cos\\dfrac{C - D}{2}$, so $\\sin 5x + \\sin 3x = 2\\sin 4x\\cos x$. The factor $\\sin 4x$ (from the average of $5x$ and $3x$) changes quickly, and $2\\cos x$ (from half the difference) changes slowly and sets the size. For two strings almost in tune the difference is tiny, so the size changes very slowly and you hear it as beats.",
        "cap": "A fast wave inside a slow envelope ±2 cos x",
        "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"16\" y1=\"71.2\" x2=\"282\" y2=\"71.2\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"27.5\" y1=\"134\" x2=\"27.5\" y2=\"4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"282\" y=\"86.2\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"34.5\" y=\"8\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"27.5,22.2 29,22.3 30.5,22.4 32,22.6 33.6,22.9 35.1,23.2 36.6,23.6 38.1,24.2 39.6,24.7 41.1,25.4 42.6,26.1 44.1,26.9 45.6,27.8 47.1,28.7 48.6,29.7 50.1,30.8 51.6,31.9 53.1,33.1 54.6,34.4 56.1,35.7 57.6,37.1 59.2,38.5 60.7,40 62.2,41.6 63.7,43.1 65.2,44.8 66.7,46.4 68.2,48.1 69.7,49.9 71.2,51.7 72.7,53.5 74.2,55.3 75.7,57.2 77.2,59.1 78.7,61 80.2,62.9 81.7,64.8 83.2,66.8 84.8,68.7 86.3,70.7 87.8,72.7 89.3,74.6 90.8,76.6 92.3,78.5 93.8,80.4 95.3,82.4 96.8,84.3 98.3,86.1 99.8,88 101.3,89.8 102.8,91.6 104.3,93.4 105.8,95.1 107.3,96.8 108.8,98.4 110.4,100 111.9,101.6 113.4,103.1 114.9,104.6 116.4,106 117.9,107.3 119.4,108.6 120.9,109.9 122.4,111 123.9,112.2 125.4,113.2 126.9,114.2 128.4,115.1 129.9,115.9 131.4,116.7 132.9,117.4 134.4,118 136,118.5 137.5,119 139,119.4 140.5,119.7 142,120 143.5,120.1 145,120.2 146.5,120.2 148,120.1 149.5,120 151,119.7 152.5,119.4 154,119 155.5,118.6 157,118 158.5,117.4 160,116.7 161.6,116 163.1,115.1 164.6,114.2 166.1,113.3 167.6,112.2 169.1,111.1 170.6,110 172.1,108.7 173.6,107.4 175.1,106.1 176.6,104.7 178.1,103.2 179.6,101.7 181.1,100.2 182.6,98.6 184.1,96.9 185.6,95.2 187.2,93.5 188.7,91.7 190.2,90 191.7,88.1 193.2,86.3 194.7,84.4 196.2,82.5 197.7,80.6 199.2,78.7 200.7,76.7 202.2,74.8 203.7,72.8 205.2,70.9 206.7,68.9 208.2,66.9 209.7,65 211.2,63.1 212.8,61.1 214.3,59.2 215.8,57.3 217.3,55.5 218.8,53.6 220.3,51.8 221.8,50 223.3,48.3 224.8,46.6 226.3,44.9 227.8,43.3 229.3,41.7 230.8,40.1 232.3,38.6 233.8,37.2 235.3,35.8 236.8,34.5 238.4,33.2 239.9,32 241.4,30.9 242.9,29.8 244.4,28.8 245.9,27.9 247.4,27 248.9,26.2 250.4,25.4 251.9,24.8 253.4,24.2 254.9,23.7 256.4,23.3 257.9,22.9 259.4,22.6 260.9,22.4 262.4,22.3 264,22.2 265.5,22.3 267,22.4 268.5,22.6\" class=\"a d\"/><polyline points=\"27.5,120.2 29,120.2 30.5,120 32,119.9 33.6,119.6 35.1,119.2 36.6,118.8 38.1,118.3 39.6,117.7 41.1,117.1 42.6,116.3 44.1,115.5 45.6,114.7 47.1,113.7 48.6,112.7 50.1,111.6 51.6,110.5 53.1,109.3 54.6,108 56.1,106.7 57.6,105.3 59.2,103.9 60.7,102.4 62.2,100.9 63.7,99.3 65.2,97.7 66.7,96 68.2,94.3 69.7,92.6 71.2,90.8 72.7,89 74.2,87.1 75.7,85.3 77.2,83.4 78.7,81.5 80.2,79.5 81.7,77.6 83.2,75.7 84.8,73.7 86.3,71.8 87.8,69.8 89.3,67.8 90.8,65.9 92.3,63.9 93.8,62 95.3,60.1 96.8,58.2 98.3,56.3 99.8,54.5 101.3,52.6 102.8,50.8 104.3,49.1 105.8,47.3 107.3,45.7 108.8,44 110.4,42.4 111.9,40.8 113.4,39.3 114.9,37.9 116.4,36.5 117.9,35.1 119.4,33.8 120.9,32.6 122.4,31.4 123.9,30.3 125.4,29.3 126.9,28.3 128.4,27.4 129.9,26.5 131.4,25.8 132.9,25.1 134.4,24.5 136,23.9 137.5,23.4 139,23.1 140.5,22.7 142,22.5 143.5,22.3 145,22.3 146.5,22.3 148,22.3 149.5,22.5 151,22.7 152.5,23 154,23.4 155.5,23.9 157,24.4 158.5,25 160,25.7 161.6,26.5 163.1,27.3 164.6,28.2 166.1,29.2 167.6,30.2 169.1,31.3 170.6,32.5 172.1,33.7 173.6,35 175.1,36.3 176.6,37.8 178.1,39.2 179.6,40.7 181.1,42.3 182.6,43.9 184.1,45.5 185.6,47.2 187.2,48.9 188.7,50.7 190.2,52.5 191.7,54.3 193.2,56.2 194.7,58 196.2,59.9 197.7,61.9 199.2,63.8 200.7,65.7 202.2,67.7 203.7,69.6 205.2,71.6 206.7,73.6 208.2,75.5 209.7,77.5 211.2,79.4 212.8,81.3 214.3,83.2 215.8,85.1 217.3,87 218.8,88.8 220.3,90.6 221.8,92.4 223.3,94.2 224.8,95.9 226.3,97.6 227.8,99.2 229.3,100.8 230.8,102.3 232.3,103.8 233.8,105.2 235.3,106.6 236.8,107.9 238.4,109.2 239.9,110.4 241.4,111.6 242.9,112.6 244.4,113.7 245.9,114.6 247.4,115.5 248.9,116.3 250.4,117 251.9,117.7 253.4,118.3 254.9,118.8 256.4,119.2 257.9,119.6 259.4,119.8 260.9,120 262.4,120.2 264,120.2 265.5,120.2 267,120.1 268.5,119.9\" class=\"a d\"/><polyline points=\"27.5,71.2 28.1,68.1 28.7,65 29.3,61.9 29.9,58.8 30.5,55.9 31.1,53 31.7,50.1 32.3,47.4 33,44.8 33.6,42.3 34.2,40 34.8,37.8 35.4,35.8 36,33.9 36.6,32.3 37.2,30.7 37.8,29.4 38.4,28.3 39,27.4 39.6,26.7 40.2,26.2 40.8,25.9 41.4,25.7 42,25.8 42.6,26.1 43.2,26.6 43.8,27.3 44.4,28.2 45,29.2 45.6,30.4 46.2,31.8 46.8,33.3 47.4,35 48,36.8 48.6,38.7 49.2,40.7 49.8,42.8 50.4,45 51,47.3 51.6,49.6 52.2,52 52.8,54.4 53.4,56.9 54,59.3 54.6,61.7 55.2,64.1 55.8,66.5 56.4,68.8 57,71 57.6,73.2 58.2,75.3 58.9,77.3 59.5,79.3 60.1,81.1 60.7,82.8 61.3,84.3 61.9,85.8 62.5,87.1 63.1,88.3 63.7,89.3 64.3,90.2 64.9,90.9 65.5,91.5 66.1,92 66.7,92.3 67.3,92.5 67.9,92.6 68.5,92.5 69.1,92.3 69.7,92 70.3,91.6 70.9,91 71.5,90.4 72.1,89.7 72.7,88.9 73.3,88 73.9,87.1 74.5,86.2 75.1,85.2 75.7,84.1 76.3,83.1 76.9,82 77.5,80.9 78.1,79.9 78.7,78.9 79.3,77.9 79.9,76.9 80.5,76 81.1,75.2 81.7,74.4 82.3,73.7 82.9,73.1 83.5,72.5 84.2,72.1 84.8,71.7 85.4,71.5 86,71.3 86.6,71.2 87.2,71.3 87.8,71.4 88.4,71.6 89,72 89.6,72.4 90.2,72.9 90.8,73.5 91.4,74.2 92,74.9 92.6,75.7 93.2,76.6 93.8,77.5 94.4,78.5 95,79.5 95.6,80.6 96.2,81.6 96.8,82.7 97.4,83.8 98,84.8 98.6,85.8 99.2,86.8 99.8,87.7 100.4,88.6 101,89.4 101.6,90.2 102.2,90.8 102.8,91.4 103.4,91.9 104,92.2 104.6,92.4 105.2,92.6 105.8,92.6 106.4,92.4 107,92.1 107.6,91.7 108.2,91.2 108.8,90.5 109.4,89.6 110.1,88.6 110.7,87.5 111.3,86.2 111.9,84.8 112.5,83.3 113.1,81.7 113.7,79.9 114.3,78 114.9,76 115.5,74 116.1,71.8 116.7,69.6 117.3,67.3 117.9,64.9 118.5,62.5 119.1,60.1 119.7,57.7 120.3,55.3 120.9,52.9 121.5,50.5 122.1,48.1 122.7,45.8 123.3,43.6 123.9,41.4 124.5,39.4 125.1,37.4 125.7,35.6 126.3,33.9 126.9,32.3 127.5,30.9 128.1,29.6 128.7,28.5 129.3,27.6 129.9,26.8 130.5,26.3 131.1,25.9 131.7,25.8 132.3,25.8 132.9,26 133.5,26.5 134.1,27.1 134.7,28 135.4,29 136,30.3 136.6,31.7 137.2,33.3 137.8,35.1 138.4,37.1 139,39.2 139.6,41.5 140.2,43.9 140.8,46.5 141.4,49.2 142,52 142.6,54.8 143.2,57.8 143.8,60.8 144.4,63.9 145,67 145.6,70.1 146.2,73.3 146.8,76.4 147.4,79.5 148,82.5 148.6,85.5 149.2,88.5 149.8,91.3 150.4,94.1 151,96.7 151.6,99.3 152.2,101.6 152.8,103.9 153.4,106 154,107.9 154.6,109.6 155.2,111.2 155.8,112.6 156.4,113.8 157,114.7 157.6,115.5 158.2,116.1 158.8,116.5 159.4,116.7 160,116.7 160.6,116.4 161.3,116 161.9,115.4 162.5,114.6 163.1,113.6 163.7,112.5 164.3,111.2 164.9,109.7 165.5,108.1 166.1,106.3 166.7,104.5 167.3,102.5 167.9,100.4 168.5,98.2 169.1,95.9 169.7,93.6 170.3,91.3 170.9,88.9 171.5,86.4 172.1,84 172.7,81.6 173.3,79.2 173.9,76.8 174.5,74.5 175.1,72.2 175.7,70 176.3,67.9 176.9,65.8 177.5,63.9 178.1,62 178.7,60.3 179.3,58.7 179.9,57.2 180.5,55.8 181.1,54.6 181.7,53.5 182.3,52.6 182.9,51.8 183.5,51.1 184.1,50.6 184.7,50.2 185.3,50 185.9,49.9 186.6,49.9 187.2,50.1 187.8,50.3 188.4,50.7 189,51.2 189.6,51.8 190.2,52.5 190.8,53.3 191.4,54.1 192,55 192.6,55.9 193.2,56.9 193.8,58 194.4,59 195,60.1 195.6,61.1 196.2,62.2 196.8,63.2 197.4,64.2 198,65.2 198.6,66.1 199.2,67 199.8,67.8 200.4,68.5 201,69.2 201.6,69.7 202.2,70.2 202.8,70.6 203.4,70.9 204,71.1 204.6,71.2 205.2,71.2 205.8,71.1 206.4,70.9 207,70.6 207.6,70.2 208.2,69.8 208.8,69.2 209.4,68.5 210,67.8 210.6,67 211.2,66.1 211.8,65.2 212.5,64.3 213.1,63.3 213.7,62.2 214.3,61.2 214.9,60.1 215.5,59.1 216.1,58 216.7,57 217.3,56 217.9,55 218.5,54.1 219.1,53.3 219.7,52.5 220.3,51.8 220.9,51.2 221.5,50.7 222.1,50.4 222.7,50.1 223.3,49.9 223.9,49.9 224.5,50 225.1,50.2 225.7,50.6 226.3,51.1 226.9,51.7 227.5,52.5 228.1,53.5 228.7,54.5 229.3,55.8 229.9,57.1 230.5,58.6 231.1,60.2 231.7,61.9 232.3,63.8 232.9,65.7 233.5,67.8 234.1,69.9 234.7,72.1 235.3,74.4 235.9,76.7 236.5,79.1 237.1,81.5 237.8,83.9 238.4,86.3 239,88.7 239.6,91.1 240.2,93.5 240.8,95.8 241.4,98.1 242,100.3 242.6,102.4 243.2,104.4 243.8,106.2 244.4,108 245,109.6 245.6,111.1 246.2,112.4 246.8,113.6 247.4,114.6 248,115.4 248.6,116 249.2,116.4 249.8,116.7 250.4,116.7 251,116.5 251.6,116.1 252.2,115.6 252.8,114.8 253.4,113.8 254,112.6 254.6,111.3 255.2,109.7 255.8,108 256.4,106.1 257,104 257.6,101.7 258.2,99.4 258.8,96.9 259.4,94.2 260,91.5 260.6,88.6 261.2,85.7 261.8,82.7 262.4,79.6 263,76.5 263.7,73.4 264.3,70.3 264.9,67.2 265.5,64 266.1,61 266.7,57.9 267.3,55 267.9,52.1 268.5,49.3\" class=\"k w3\"/><line x1=\"24.5\" y1=\"22.2\" x2=\"30.5\" y2=\"22.2\" class=\"k1\"/><text x=\"21.5\" y=\"26.2\" text-anchor=\"end\" class=\"ts\">2</text><line x1=\"24.5\" y1=\"120.2\" x2=\"30.5\" y2=\"120.2\" class=\"k1\"/><text x=\"21.5\" y=\"124.2\" text-anchor=\"end\" class=\"ts\">−2</text><line x1=\"145.8\" y1=\"68.2\" x2=\"145.8\" y2=\"74.2\" class=\"k1\"/><text x=\"140.8\" y=\"86.2\" text-anchor=\"end\" class=\"ts\">π</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">sin 5x + sin 3x = 2 sin 4x cos x</text></svg>"
      }
    ]
  }
};
