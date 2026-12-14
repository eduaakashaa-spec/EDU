/* Maths Studio (Class 12), Chapter 5 Continuity and Differentiability: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch5",
  "model": {
    "name": "Find the joins, peel the layers",
    "idea": "Every function in this chapter is built from simple pieces. Continuity and differentiability can only fail where pieces join or where something breaks, so test just those points with left and right limits. To differentiate, see the shape of the function, simplify it if you can, then peel it from the outside in.",
    "steps": [
      {
        "k": "Find the danger points",
        "ask": "Where could this function break: a joining point, a zero of a denominator, the corner of a modulus?",
        "tip": "Polynomials, $\\sin$, $\\cos$, $e^x$, $\\log x$ and $|x|$ are continuous wherever they are defined, and so are their sums, products, quotients and composites. Only the danger points need limits."
      },
      {
        "k": "Compare left, right and value",
        "ask": "Do the left hand limit, the right hand limit and $f(a)$ all agree?",
        "tip": "For differentiability, compare the left and right slopes as well. Equal limits but unequal slopes means a corner."
      },
      {
        "k": "See the shape",
        "ask": "Is it a composite, a product or quotient, an implicit relation, a variable power, or a parametric pair?",
        "tip": "Each shape has its tool: chain rule, product or quotient rule, implicit differentiation, logarithms, or $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$."
      },
      {
        "k": "Simplify first",
        "ask": "Can a substitution or taking logs make it easier before I differentiate?",
        "tip": "Put $x = \\tan\\theta$ or $x = \\sin\\theta$ inside inverse trigonometric expressions, and take logs for $f(x)^{g(x)}$ or long products. State the interval of $\\theta$."
      },
      {
        "k": "Peel from outside in",
        "ask": "What is the outermost function, and what sits inside it?",
        "tip": "Differentiate the outer layer with the inside left alone, then multiply by the derivative of the inside. Repeat for every layer."
      },
      {
        "k": "Check it",
        "ask": "Does my answer give the right value at a simple point?",
        "tip": "Compare with a numerical slope $\\dfrac{f(a + 0.001) - f(a)}{0.001}$, or with a point where you know the answer."
      }
    ],
    "cues": [
      [
        "find $k$ so that $f$ is continuous at the joining point $a$",
        "set the left hand limit, the right hand limit and $f(a)$ equal; one equation for each joining point"
      ],
      [
        "continuous but not differentiable at $a$",
        "the limits agree, but the left slope and the right slope differ: a corner, as in $|x|$ at 0"
      ],
      [
        "the variable is in the base and in the power, as in $x^{\\sin x}$",
        "take $\\log$ of both sides first, then differentiate implicitly and multiply back by $y$"
      ],
      [
        "$x$ and $y$ are both given in terms of $t$ or $\\theta$",
        "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$, and leave the answer in the parameter"
      ],
      [
        "$\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$ of an expression such as $\\dfrac{2x}{1 + x^2}$",
        "substitute $x = \\tan\\theta$ so the expression collapses, and check which interval $x$ is in"
      ],
      [
        "prove a relation between $y$, $y_1$ and $y_2$",
        "clear roots, fractions and inverse functions from $y_1$ first, then differentiate once more"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"20\" y1=\"148.4\" x2=\"284\" y2=\"148.4\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"59.7\" y1=\"168\" x2=\"59.7\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"284\" y=\"163.4\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"65.7\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"24,132.9 25.3,132.3 26.7,131.7 28,131.1 29.4,130.6 30.7,130 32,129.4 33.4,128.8 34.7,128.2 36.1,127.6 37.4,127.1 38.7,126.5 40.1,125.9 41.4,125.3 42.8,124.7 44.1,124.1 45.4,123.6 46.8,123 48.1,122.4 49.4,121.8 50.8,121.2 52.1,120.6 53.5,120.1 54.8,119.5 56.1,118.9 57.5,118.3 58.8,117.7 60.2,117.1 61.5,116.6 62.8,116 64.2,115.4 65.5,114.8 66.9,114.2 68.2,113.6 69.5,113.1 70.9,112.5 72.2,111.9 73.6,111.3 74.9,110.7 76.2,110.1 77.6,109.6 78.9,109 80.3,108.4 81.6,107.8 82.9,107.2 84.3,106.6 85.6,106.1 86.9,105.5 88.3,104.9 89.6,104.3 91,103.7 92.3,103.1 93.6,102.6 95,102 96.3,101.4 97.7,100.8 99,100.2 100.3,99.6 101.7,99.1 103,98.5 104.4,97.9 105.7,97.3 107,96.7 108.4,96.1 109.7,95.6 111.1,95 112.4,94.4 113.7,93.8 115.1,93.2 116.4,92.6 117.8,92.1 119.1,91.5 120.4,90.9 121.8,90.3 123.1,89.7 124.4,89.1 125.8,88.6 127.1,88 128.5,87.4 129.8,86.8 131.1,86.2\" class=\"k w3\"/><polyline points=\"131.1,67.6 132,67.2 132.9,66.9 133.8,66.6 134.7,66.3 135.6,66 136.5,65.7 137.4,65.4 138.3,65.1 139.2,64.8 140.1,64.4 141,64.1 141.9,63.8 142.8,63.5 143.6,63.2 144.5,62.9 145.4,62.6 146.3,62.3 147.2,62 148.1,61.6 149,61.3 149.9,61 150.8,60.7 151.7,60.4 152.6,60.1 153.5,59.8 154.4,59.5 155.3,59.2 156.1,58.8 157,58.5 157.9,58.2 158.8,57.9 159.7,57.6 160.6,57.3 161.5,57 162.4,56.7 163.3,56.4 164.2,56 165.1,55.7 166,55.4 166.9,55.1 167.8,54.8 168.6,54.5 169.5,54.2 170.4,53.9 171.3,53.6 172.2,53.2 173.1,52.9 174,52.6 174.9,52.3 175.8,52 176.7,51.7 177.6,51.4 178.5,51.1 179.4,50.8 180.3,50.4 181.1,50.1 182,49.8 182.9,49.5 183.8,49.2 184.7,48.9 185.6,48.6 186.5,48.3 187.4,48 188.3,47.6 189.2,47.3 190.1,47 191,46.7 191.9,46.4 192.7,46.1 193.6,45.8 194.5,45.5 195.4,45.2 196.3,44.8 197.2,44.5 198.1,44.2 199,43.9 199.9,43.6 200.8,43.3 201.7,43 202.6,42.7\" class=\"k w3\"/><polyline points=\"202.6,42.7 203.5,43.3 204.4,43.9 205.3,44.5 206.1,45.2 207,45.8 207.9,46.4 208.8,47 209.7,47.6 210.6,48.3 211.5,48.9 212.4,49.5 213.3,50.1 214.2,50.8 215.1,51.4 216,52 216.9,52.6 217.8,53.2 218.6,53.9 219.5,54.5 220.4,55.1 221.3,55.7 222.2,56.4 223.1,57 224,57.6 224.9,58.2 225.8,58.8 226.7,59.5 227.6,60.1 228.5,60.7 229.4,61.3 230.3,62 231.1,62.6 232,63.2 232.9,63.8 233.8,64.4 234.7,65.1 235.6,65.7 236.5,66.3 237.4,66.9 238.3,67.6 239.2,68.2 240.1,68.8 241,69.4 241.9,70 242.8,70.7 243.6,71.3 244.5,71.9 245.4,72.5 246.3,73.2 247.2,73.8 248.1,74.4 249,75 249.9,75.6 250.8,76.3 251.7,76.9 252.6,77.5 253.5,78.1 254.4,78.8 255.2,79.4 256.1,80 257,80.6 257.9,81.2 258.8,81.9 259.7,82.5 260.6,83.1 261.5,83.7 262.4,84.4 263.3,85 264.2,85.6 265.1,86.2 266,86.8 266.9,87.5 267.8,88.1 268.6,88.7 269.5,89.3 270.4,90 271.3,90.6 272.2,91.2 273.1,91.8 274,92.4\" class=\"k w3\"/><line x1=\"131.1\" y1=\"148.4\" x2=\"131.1\" y2=\"67.6\" class=\"m d\"/><line x1=\"202.6\" y1=\"148.4\" x2=\"202.6\" y2=\"42.7\" class=\"m d\"/><circle cx=\"131.1\" cy=\"86.2\" r=\"3.5\" class=\"fw\"/><circle cx=\"131.1\" cy=\"86.2\" r=\"3.5\" class=\"k1\"/><circle cx=\"131.1\" cy=\"67.6\" r=\"4\" class=\"dot\"/><circle cx=\"202.6\" cy=\"42.7\" r=\"4\" class=\"dot\"/><text x=\"116.1\" y=\"180\" text-anchor=\"middle\" class=\"to\">jump at 2</text><text x=\"116.1\" y=\"194\" text-anchor=\"middle\" class=\"ts\">not continuous</text><text x=\"232.6\" y=\"180\" text-anchor=\"middle\" class=\"to\">corner at 4</text><text x=\"232.6\" y=\"194\" text-anchor=\"middle\" class=\"ts\">not differentiable</text></svg>",
    "cap": "Test only the joins: a jump breaks continuity, a corner breaks the derivative"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is every function that is differentiable at $a$ also continuous at $a$, while a continuous function need not be differentiable?",
      "hint": "Write $f(a + h) - f(a)$ as $\\dfrac{f(a + h) - f(a)}{h} \\times h$ and let $h \\to 0$. For the second part, think of a graph that is unbroken but has a sharp point.",
      "answer": "If $f'(a)$ exists, then $f(a + h) - f(a) = \\dfrac{f(a + h) - f(a)}{h} \\times h \\to f'(a) \\times 0 = 0$, so $f(a + h) \\to f(a)$, which is continuity. The reverse fails: $|x|$ is continuous at 0, but its slope is $-1$ just to the left and $+1$ just to the right, so there is no single derivative at the corner.",
      "fig": "<svg viewBox=\"0 0 280 160\"><line x1=\"26\" y1=\"116.9\" x2=\"260\" y2=\"116.9\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"138\" x2=\"140\" y2=\"4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"131.9\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"146\" y=\"8\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"33.7,17.4 36.3,19.9 39,22.4 41.6,24.9 44.3,27.4 47,29.9 49.6,32.3 52.3,34.8 54.9,37.3 57.6,39.8 60.3,42.3 62.9,44.8 65.6,47.3 68.2,49.7 70.9,52.2 73.5,54.7 76.2,57.2 78.9,59.7 81.5,62.2 84.2,64.7 86.8,67.1 89.5,69.6 92.2,72.1 94.8,74.6 97.5,77.1 100.1,79.6 102.8,82.1 105.4,84.5 108.1,87 110.8,89.5 113.4,92 116.1,94.5 118.7,97 121.4,99.5 124.1,101.9 126.7,104.4 129.4,106.9 132,109.4 134.7,111.9 137.3,114.4 140,116.9 142.7,114.4 145.3,111.9 148,109.4 150.6,106.9 153.3,104.4 156,101.9 158.6,99.5 161.3,97 163.9,94.5 166.6,92 169.2,89.5 171.9,87 174.6,84.5 177.2,82.1 179.9,79.6 182.5,77.1 185.2,74.6 187.9,72.1 190.5,69.6 193.2,67.1 195.8,64.7 198.5,62.2 201.1,59.7 203.8,57.2 206.5,54.7 209.1,52.2 211.8,49.7 214.4,47.3 217.1,44.8 219.8,42.3 222.4,39.8 225.1,37.3 227.7,34.8 230.4,32.3 233,29.9 235.7,27.4 238.4,24.9 241,22.4 243.7,19.9 246.3,17.4\" class=\"k w3\"/><circle cx=\"140\" cy=\"116.9\" r=\"4\" class=\"dot\"/><text x=\"88.7\" y=\"27.7\" text-anchor=\"middle\" class=\"tn\">slope −1</text><text x=\"191.3\" y=\"27.7\" text-anchor=\"middle\" class=\"tn\">slope +1</text><text x=\"140\" y=\"154\" text-anchor=\"middle\" class=\"ts\">y = |x|</text></svg>",
      "cap": "Unbroken graph, but a sharp corner at 0"
    },
    {
      "type": "predict",
      "q": "Predict, before any working, at how many points $f(x) = |x - 1| + |x - 2|$ is not differentiable. Is it continuous everywhere?",
      "hint": "Where does each modulus have its corner? Write $f$ without modulus signs on each of the pieces of the number line those points create.",
      "answer": "It is continuous everywhere, as a sum of continuous functions. Without modulus signs, $f(x) = 3 - 2x$ for $x \\lt 1$, $f(x) = 1$ for $1 \\le x \\le 2$, and $f(x) = 2x - 3$ for $x \\gt 2$. The slopes are $-2$, $0$, $2$, so the slope jumps at $x = 1$ and at $x = 2$. It is not differentiable at exactly 2 points.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"18\" y1=\"113.3\" x2=\"140\" y2=\"113.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"43.6\" y1=\"126\" x2=\"43.6\" y2=\"16\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"128.3\" text-anchor=\"end\" class=\"ts\">x</text><line x1=\"158\" y1=\"113.3\" x2=\"280\" y2=\"113.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"183.6\" y1=\"126\" x2=\"183.6\" y2=\"16\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"280\" y=\"128.3\" text-anchor=\"end\" class=\"ts\">x</text><polyline points=\"22,55.1 23.3,56.9 24.6,58.7 26,60.4 27.3,62.2 28.6,64 29.9,65.8 31.3,67.6 32.6,69.3 33.9,71.1 35.2,72.9 36.6,74.7 37.9,76.5 39.2,78.3 40.5,80 41.8,81.8 43.2,83.6 44.5,85.4 45.8,87.2 47.1,88.9 48.5,90.7 49.8,92.5 51.1,94.3 52.4,96.1 53.8,97.9 55.1,99.6 56.4,101.4 57.7,103.2 59,105 60.4,106.8 61.7,108.5 63,110.3 64.3,112.1 65.7,112.7 67,110.9 68.3,109.1 69.6,107.3 71,105.5 72.3,103.7 73.6,102 74.9,100.2 76.2,98.4 77.6,96.6 78.9,94.8 80.2,93.1 81.5,91.3 82.9,89.5 84.2,87.7 85.5,85.9 86.8,84.1 88.2,82.4 89.5,80.6 90.8,78.8 92.1,77 93.4,75.2 94.8,73.5 96.1,71.7 97.4,69.9 98.7,68.1 100.1,66.3 101.4,64.5 102.7,62.8 104,61 105.3,59.2 106.7,57.4 108,55.6 109.3,53.9 110.6,52.1 112,50.3 113.3,48.5 114.6,46.7 115.9,44.9 117.3,43.2 118.6,41.4 119.9,39.6 121.2,37.8 122.5,36 123.9,34.3 125.2,32.5 126.5,30.7 127.8,28.9\" class=\"k w3\"/><polyline points=\"164.2,28.9 165.5,30.7 166.8,32.5 168.1,34.3 169.5,36 170.8,37.8 172.1,39.6 173.4,41.4 174.7,43.2 176.1,44.9 177.4,46.7 178.7,48.5 180,50.3 181.4,52.1 182.7,53.9 184,55.6 185.3,57.4 186.7,59.2 188,61 189.3,62.8 190.6,64.5 191.9,66.3 193.3,68.1 194.6,69.9 195.9,71.7 197.2,73.5 198.6,75.2 199.9,77 201.2,78.8 202.5,80.6 203.9,82.4 205.2,84.1 206.5,85.9 207.8,87.7 209.1,89.5 210.5,91.3 211.8,93.1 213.1,94.8 214.4,96.6 215.8,98.4 217.1,100.2 218.4,102 219.7,103.7 221,105.5 222.4,107.3 223.7,109.1 225,110.9 226.3,112.7 227.7,112.1 229,110.3 230.3,108.5 231.6,106.8 233,105 234.3,103.2 235.6,101.4 236.9,99.6 238.2,97.9 239.6,96.1 240.9,94.3 242.2,92.5 243.5,90.7 244.9,88.9 246.2,87.2 247.5,85.4 248.8,83.6 250.2,81.8 251.5,80 252.8,78.3 254.1,76.5 255.4,74.7 256.8,72.9 258.1,71.1 259.4,69.3 260.7,67.6 262.1,65.8 263.4,64 264.7,62.2 266,60.4 267.4,58.7 268.7,56.9 270,55.1\" class=\"k w3\"/><line x1=\"65.2\" y1=\"110.3\" x2=\"65.2\" y2=\"116.3\" class=\"k1\"/><text x=\"65.2\" y=\"128.3\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"226.8\" y1=\"110.3\" x2=\"226.8\" y2=\"116.3\" class=\"k1\"/><text x=\"226.8\" y=\"128.3\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"76\" y=\"18\" text-anchor=\"middle\" class=\"tn\">|x − 1|</text><text x=\"216\" y=\"18\" text-anchor=\"middle\" class=\"tn\">|x − 2|</text><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"ts\">f is their sum: where can it have corners?</text></svg>",
      "cap": "Each modulus has one corner"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"$\\dfrac{d}{dx}x^x = x \\cdot x^{x-1} = x^x$.\" Where is the flaw, and what is the correct derivative?",
      "hint": "The power rule $\\dfrac{d}{dx}x^n = nx^{n-1}$ is proved for which kind of $n$? Here, is the power fixed?",
      "answer": "The power rule needs a constant power, but here the power $x$ changes too. Take logs: $y = x^x$ gives $\\log y = x\\log x$. Differentiating, $\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log x + 1$, so $\\dfrac{dy}{dx} = x^x(1 + \\log x)$. At $x = 1$ this is 1, while the student's formula also gives 1 there, so check at another point, such as $x = e$, to see the difference."
    },
    {
      "type": "whatif",
      "q": "What if angles were measured in degrees? Would $\\dfrac{d}{dx}\\sin x = \\cos x$ still be true?",
      "hint": "An angle of $x$ degrees is $\\dfrac{\\pi x}{180}$ radians. Use the chain rule on $\\sin\\left(\\dfrac{\\pi x}{180}\\right)$.",
      "answer": "No. In degrees, $\\sin(x^\\circ) = \\sin\\left(\\dfrac{\\pi x}{180}\\right)$, and by the chain rule its derivative is $\\dfrac{\\pi}{180}\\cos(x^\\circ)$. The neat result $\\dfrac{d}{dx}\\sin x = \\cos x$ comes from $\\displaystyle\\lim_{h \\to 0}\\dfrac{\\sin h}{h} = 1$, which is true only in radians. That is why calculus always uses radians.",
      "fig": "<svg viewBox=\"0 0 260 172\"><circle cx=\"110\" cy=\"90\" r=\"60\" class=\"m\"/><line x1=\"110\" y1=\"90\" x2=\"170\" y2=\"90\" class=\"k1\"/><line x1=\"110\" y1=\"90\" x2=\"142.4\" y2=\"39.5\" class=\"k1\"/><path d=\"M170 90 A60 60 0 0 0 142.4 39.5\" class=\"a w3\"/><path d=\"M128 90 A18 18 0 0 0 119.7 74.9\" class=\"k1\"/><text x=\"140\" y=\"106\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"133\" y=\"77.8\" text-anchor=\"start\" class=\"ts\">1 rad</text><text x=\"173.4\" y=\"60.4\" text-anchor=\"start\" class=\"to\">arc = r</text><text x=\"130\" y=\"166\" text-anchor=\"middle\" class=\"tn\">1 radian ≈ 57.3°</text></svg>",
      "cap": "One radian: the arc is as long as the radius"
    },
    {
      "type": "compare",
      "q": "For $x = t^2$, $y = t^3$, compare $\\dfrac{d^2y}{dx^2}$ with $\\dfrac{d^2y/dt^2}{d^2x/dt^2}$ at $t = 2$. Are they equal?",
      "hint": "First find $\\dfrac{dy}{dx}$ as a function of $t$. To differentiate it with respect to $x$, differentiate with respect to $t$ and then multiply by $\\dfrac{dt}{dx}$.",
      "answer": "$\\dfrac{dy}{dx} = \\dfrac{3t^2}{2t} = \\dfrac{3t}{2}$, so $\\dfrac{d^2y}{dx^2} = \\dfrac{3}{2} \\times \\dfrac{dt}{dx} = \\dfrac{3}{2} \\times \\dfrac{1}{2t} = \\dfrac{3}{4t}$, which is $\\dfrac{3}{8}$ at $t = 2$. The other ratio is $\\dfrac{6t}{2} = 3t = 6$. They are not equal: a second derivative is not a ratio of second derivatives.",
      "fig": "<svg viewBox=\"0 0 270 176\"><line x1=\"26\" y1=\"92\" x2=\"240\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"48.2\" y1=\"164\" x2=\"48.2\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"240\" y=\"107\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"54.2\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"208.5,158.3 200.6,153.4 192.9,148.8 185.4,144.5 178.1,140.3 171,136.4 164,132.7 157.3,129.2 150.8,125.9 144.5,122.9 138.4,120 132.5,117.3 126.8,114.7 121.2,112.4 115.9,110.2 110.8,108.2 105.9,106.3 101.2,104.6 96.7,103 92.4,101.6 88.3,100.3 84.4,99.1 80.7,98 77.1,97.1 73.8,96.2 70.7,95.5 67.8,94.8 65.1,94.3 62.6,93.8 60.3,93.4 58.2,93 56.3,92.8 54.6,92.5 53.1,92.4 51.8,92.2 50.7,92.1 49.8,92.1 49.1,92 48.6,92 48.3,92 48.2,92 48.3,92 48.6,92 49.1,92 49.8,91.9 50.7,91.9 51.8,91.8 53.1,91.6 54.6,91.5 56.3,91.2 58.2,91 60.3,90.6 62.6,90.2 65.1,89.7 67.8,89.2 70.7,88.5 73.8,87.8 77.1,86.9 80.7,86 84.4,84.9 88.3,83.7 92.4,82.4 96.7,81 101.2,79.4 105.9,77.7 110.8,75.8 115.9,73.8 121.2,71.6 126.8,69.3 132.5,66.7 138.4,64 144.5,61.1 150.8,58.1 157.3,54.8 164,51.3 171,47.6 178.1,43.7 185.4,39.5 192.9,35.2 200.6,30.6 208.5,25.7\" class=\"k w3\"/><circle cx=\"193.6\" cy=\"34.7\" r=\"4\" class=\"dot\"/><text x=\"183.6\" y=\"31.7\" text-anchor=\"end\" class=\"tn\">t = 2: (4, 8)</text><text x=\"91.8\" y=\"145.7\" text-anchor=\"start\" class=\"ts\">x = t², y = t³</text></svg>",
      "cap": "x = t², y = t³: the point t = 2 is (4, 8)"
    },
    {
      "type": "real",
      "q": "An auto meter shows the fare going up in small jumps as you travel. Is the fare a continuous function of the distance travelled? Is the distance travelled a continuous function of time?",
      "hint": "Picture each graph. Can the fare take a value between two readings? Can the auto be at 2 km and then at 3 km with no time passing in between?",
      "answer": "The fare is a step function of distance: it stays flat and then jumps, so it is discontinuous at every jump, where the left and right limits differ. The distance travelled is continuous in time, because a vehicle cannot skip from one place to another without passing the points in between. Its derivative, the speed, is what the speedometer shows.",
      "fig": "<svg viewBox=\"0 0 260 150\"><rect x=\"60\" y=\"14\" width=\"140\" height=\"100\" rx=\"10\" class=\"fs\"/><rect x=\"60\" y=\"14\" width=\"140\" height=\"100\" rx=\"10\" class=\"k\"/><rect x=\"76\" y=\"28\" width=\"108\" height=\"36\" rx=\"4\" class=\"fw\"/><rect x=\"76\" y=\"28\" width=\"108\" height=\"36\" rx=\"4\" class=\"k1\"/><text x=\"130\" y=\"52\" text-anchor=\"middle\" class=\"tn\">₹ 36</text><text x=\"130\" y=\"84\" text-anchor=\"middle\" class=\"t\">distance 2.4 km</text><text x=\"130\" y=\"102\" text-anchor=\"middle\" class=\"ts\">waiting 0 min</text><text x=\"130\" y=\"140\" text-anchor=\"middle\" class=\"ts\">Picture fare against distance</text></svg>",
      "cap": "An auto meter shows fare and distance"
    },
    {
      "type": "why",
      "q": "Why must you state the interval when you write $\\sin^{-1}\\left(\\dfrac{2x}{1 + x^2}\\right) = 2\\tan^{-1}x$ before differentiating?",
      "hint": "Put $x = \\tan\\theta$. The expression becomes $\\sin^{-1}(\\sin 2\\theta)$. When is that equal to $2\\theta$? Recall the range of $\\sin^{-1}$.",
      "answer": "With $x = \\tan\\theta$ the expression is $\\sin^{-1}(\\sin 2\\theta)$, which equals $2\\theta$ only when $2\\theta$ lies in $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$, that is $-1 \\le x \\le 1$. For $x \\gt 1$ it equals $\\pi - 2\\tan^{-1}x$, so the derivative is $-\\dfrac{2}{1 + x^2}$, not $+\\dfrac{2}{1 + x^2}$. For example, at $x = 2$ the slope is $-0.4$. The interval changes the sign of the answer.",
      "fig": "<svg viewBox=\"0 0 280 170\"><rect x=\"80\" y=\"35\" width=\"120\" height=\"100\" class=\"fg\"/><line x1=\"80\" y1=\"160\" x2=\"80\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"76\" y1=\"35\" x2=\"200\" y2=\"35\" class=\"g d\"/><line x1=\"76\" y1=\"135\" x2=\"200\" y2=\"135\" class=\"g d\"/><text x=\"72\" y=\"39\" text-anchor=\"end\" class=\"tn\">π/2</text><text x=\"72\" y=\"89\" text-anchor=\"end\" class=\"tn\">0</text><text x=\"72\" y=\"139\" text-anchor=\"end\" class=\"tn\">−π/2</text><line x1=\"76\" y1=\"85\" x2=\"84\" y2=\"85\" class=\"k1\"/><text x=\"140\" y=\"110\" text-anchor=\"middle\" class=\"tg\">range of sin⁻¹</text><line x1=\"218\" y1=\"85\" x2=\"218\" y2=\"14\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"224\" y=\"30\" text-anchor=\"start\" class=\"to\">2θ</text><text x=\"224\" y=\"48\" text-anchor=\"start\" class=\"ts\">when θ</text><text x=\"224\" y=\"62\" text-anchor=\"start\" class=\"ts\">is near</text><text x=\"224\" y=\"76\" text-anchor=\"start\" class=\"ts\">π/2</text></svg>",
      "cap": "sin⁻¹ only gives angles in the shaded band"
    },
    {
      "type": "whatif",
      "q": "What if $g$ is not continuous at a point, but $f$ is continuous everywhere? Can $f(g(x))$ still be continuous there?",
      "hint": "Try a $g$ that jumps between two values, and an $f$ that gives the same output for both of those values.",
      "answer": "Yes, it can. Take $g(x) = 1$ for $x \\ge 0$ and $g(x) = -1$ for $x \\lt 0$, which jumps at 0, and $f(x) = x^2$. Then $f(g(x)) = 1$ for every $x$, a constant, which is continuous. The rule only promises continuity when both functions are continuous; it says nothing in the other cases, so each one has to be tested.",
      "fig": "<svg viewBox=\"0 0 290 156\"><line x1=\"22\" y1=\"74\" x2=\"186\" y2=\"74\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"101\" y1=\"136\" x2=\"101\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"186\" y=\"89\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"107\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"28.5\" y1=\"110.3\" x2=\"101\" y2=\"110.3\" class=\"k w3\"/><line x1=\"101\" y1=\"37.8\" x2=\"173.5\" y2=\"37.8\" class=\"k w3\"/><circle cx=\"101\" cy=\"110.3\" r=\"3.5\" class=\"fw\"/><circle cx=\"101\" cy=\"110.3\" r=\"3.5\" class=\"k1\"/><circle cx=\"101\" cy=\"37.8\" r=\"4\" class=\"dot\"/><text x=\"63.5\" y=\"102.3\" text-anchor=\"middle\" class=\"tn\">g = −1</text><text x=\"138.5\" y=\"29.8\" text-anchor=\"middle\" class=\"tn\">g = 1</text><rect x=\"190\" y=\"50\" width=\"92\" height=\"56\" rx=\"8\" class=\"fn\"/><rect x=\"190\" y=\"50\" width=\"92\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"236\" y=\"74\" text-anchor=\"middle\" class=\"tn\">f(x) = x²</text><text x=\"236\" y=\"90\" text-anchor=\"middle\" class=\"to\">f(g(x)) = ?</text></svg>",
      "cap": "g jumps at 0. What does f do to its two values?"
    }
  ],
  "worked": [
    {
      "title": "Two constants for a smooth join",
      "level": "Board 3 marks · JEE Main",
      "q": "Find $a$ and $b$ so that $f(x) = \\begin{cases} ax^2 + bx, & x \\le 1 \\\\ 2\\sqrt{x}, & x \\gt 1 \\end{cases}$ is differentiable at $x = 1$.",
      "hard": "Two unknowns need two equations, and students often write only the slope condition. Differentiability needs continuity first, then equal slopes.",
      "steps": [
        {
          "move": "Read",
          "think": "Differentiable at 1 means the graph has no jump and no corner there. No jump gives one equation, no corner gives the second. Two unknowns, two equations.",
          "write": "Need: continuous at 1, and left slope $=$ right slope at 1."
        },
        {
          "move": "Picture",
          "think": "On the left a parabola, on the right a square root curve. They must meet at the same height and leave in the same direction.",
          "fig": "<svg viewBox=\"0 0 290 166\"><line x1=\"26\" y1=\"142\" x2=\"260\" y2=\"142\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"146\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"157\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"36\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"85,89.6 87.1,88.6 89.1,87.6 91.2,86.7 93.3,85.8 95.3,84.8 97.4,84 99.4,83.1 101.5,82.2 103.6,81.3 105.6,80.5 107.7,79.7 109.8,78.8 111.8,78 113.9,77.2 115.9,76.4 118,75.7 120.1,74.9 122.1,74.1 124.2,73.4 126.3,72.6 128.3,71.9 130.4,71.2 132.4,70.4 134.5,69.7 136.6,69 138.6,68.3 140.7,67.6 142.8,66.9 144.8,66.2 146.9,65.5 148.9,64.9 151,64.2 153.1,63.6 155.1,62.9 157.2,62.2 159.3,61.6 161.3,61 163.4,60.3 165.4,59.7 167.5,59.1 169.6,58.5 171.6,57.8 173.7,57.2 175.8,56.6 177.8,56 179.9,55.4 181.9,54.8 184,54.2 186.1,53.7 188.1,53.1 190.2,52.5 192.3,51.9 194.3,51.4 196.4,50.8 198.4,50.2 200.5,49.7 202.6,49.1 204.6,48.6 206.7,48 208.8,47.5 210.8,46.9 212.9,46.4 214.9,45.8 217,45.3 219.1,44.8 221.1,44.2 223.2,43.7 225.3,43.2 227.3,42.7 229.4,42.1 231.4,41.6 233.5,41.1 235.6,40.6 237.6,40.1 239.7,39.6 241.8,39.1 243.8,38.6 245.9,38.1 247.9,37.6 250,37.1\" class=\"k w3\"/><line x1=\"30\" y1=\"115.8\" x2=\"173\" y2=\"47.6\" class=\"a d\"/><circle cx=\"85\" cy=\"89.6\" r=\"4\" class=\"dot\"/><line x1=\"85\" y1=\"139\" x2=\"85\" y2=\"145\" class=\"k1\"/><text x=\"85\" y=\"157\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"199\" y=\"41.2\" text-anchor=\"start\" class=\"tn\">2√x</text><text x=\"134.5\" y=\"110.5\" text-anchor=\"start\" class=\"to\">same height,</text><text x=\"134.5\" y=\"122.3\" text-anchor=\"start\" class=\"to\">same slope</text></svg>",
          "cap": "The left piece must arrive along the orange line"
        },
        {
          "move": "Do",
          "think": "Continuity: the left piece owns $x = 1$, so $f(1) = a + b$. The right hand limit is $2\\sqrt{1} = 2$.",
          "write": "$a + b = 2$ ... (1)"
        },
        {
          "move": "Do",
          "think": "Slopes: left piece $2ax + b$ gives $2a + b$ at 1. Right piece $2\\sqrt{x}$ has derivative $\\dfrac{1}{\\sqrt{x}}$, which is 1 at $x = 1$.",
          "write": "$2a + b = 1$ ... (2)"
        },
        {
          "move": "Do",
          "think": "Subtract (1) from (2) to remove $b$.",
          "write": "$a = -1$, $b = 3$"
        },
        {
          "move": "Check",
          "think": "Left piece is now $-x^2 + 3x$: value at 1 is 2, slope $-2 + 3 = 1$. Right piece: value 2, slope 1. A numerical slope just to the right, $\\dfrac{2\\sqrt{1.001} - 2}{0.001} \\approx 1.000$, agrees.",
          "write": "Both pieces: value 2, slope 1 at $x = 1$ ✓",
          "fig": "<svg viewBox=\"0 0 290 166\"><line x1=\"26\" y1=\"142\" x2=\"260\" y2=\"142\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"146\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"157\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"36\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"30,142 30.7,141 31.4,140 32.1,139.1 32.8,138.1 33.4,137.2 34.1,136.2 34.8,135.3 35.5,134.4 36.2,133.5 36.9,132.6 37.6,131.7 38.3,130.8 38.9,129.9 39.6,129 40.3,128.2 41,127.3 41.7,126.5 42.4,125.6 43.1,124.8 43.8,124 44.4,123.2 45.1,122.3 45.8,121.6 46.5,120.8 47.2,120 47.9,119.2 48.6,118.4 49.3,117.7 49.9,116.9 50.6,116.2 51.3,115.5 52,114.7 52.7,114 53.4,113.3 54.1,112.6 54.8,111.9 55.4,111.2 56.1,110.5 56.8,109.9 57.5,109.2 58.2,108.6 58.9,107.9 59.6,107.3 60.3,106.7 60.9,106 61.6,105.4 62.3,104.8 63,104.2 63.7,103.7 64.4,103.1 65.1,102.5 65.8,101.9 66.4,101.4 67.1,100.8 67.8,100.3 68.5,99.8 69.2,99.3 69.9,98.7 70.6,98.2 71.3,97.8 71.9,97.3 72.6,96.8 73.3,96.3 74,95.8 74.7,95.4 75.4,94.9 76.1,94.5 76.8,94.1 77.4,93.7 78.1,93.2 78.8,92.8 79.5,92.4 80.2,92.1 80.9,91.7 81.6,91.3 82.3,90.9 82.9,90.6 83.6,90.2 84.3,89.9 85,89.6\" class=\"g w3\"/><polyline points=\"85,89.6 87.1,88.6 89.1,87.6 91.2,86.7 93.3,85.8 95.3,84.8 97.4,84 99.4,83.1 101.5,82.2 103.6,81.3 105.6,80.5 107.7,79.7 109.8,78.8 111.8,78 113.9,77.2 115.9,76.4 118,75.7 120.1,74.9 122.1,74.1 124.2,73.4 126.3,72.6 128.3,71.9 130.4,71.2 132.4,70.4 134.5,69.7 136.6,69 138.6,68.3 140.7,67.6 142.8,66.9 144.8,66.2 146.9,65.5 148.9,64.9 151,64.2 153.1,63.6 155.1,62.9 157.2,62.2 159.3,61.6 161.3,61 163.4,60.3 165.4,59.7 167.5,59.1 169.6,58.5 171.6,57.8 173.7,57.2 175.8,56.6 177.8,56 179.9,55.4 181.9,54.8 184,54.2 186.1,53.7 188.1,53.1 190.2,52.5 192.3,51.9 194.3,51.4 196.4,50.8 198.4,50.2 200.5,49.7 202.6,49.1 204.6,48.6 206.7,48 208.8,47.5 210.8,46.9 212.9,46.4 214.9,45.8 217,45.3 219.1,44.8 221.1,44.2 223.2,43.7 225.3,43.2 227.3,42.7 229.4,42.1 231.4,41.6 233.5,41.1 235.6,40.6 237.6,40.1 239.7,39.6 241.8,39.1 243.8,38.6 245.9,38.1 247.9,37.6 250,37.1\" class=\"k w3\"/><line x1=\"30\" y1=\"115.8\" x2=\"173\" y2=\"47.6\" class=\"a d\"/><circle cx=\"85\" cy=\"89.6\" r=\"4\" class=\"dot\"/><line x1=\"85\" y1=\"139\" x2=\"85\" y2=\"145\" class=\"k1\"/><text x=\"85\" y=\"157\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"62.8\" y=\"125.9\" text-anchor=\"start\" class=\"tg\">−x² + 3x</text><text x=\"199\" y=\"41.2\" text-anchor=\"start\" class=\"tn\">2√x</text><text x=\"134.5\" y=\"122.3\" text-anchor=\"start\" class=\"ts\">slope 1 on both sides</text></svg>",
          "cap": "The two pieces join with no jump and no corner"
        }
      ],
      "answer": "$a = -1$ and $b = 3$, so $f(x) = -x^2 + 3x$ for $x \\le 1$ and $2\\sqrt{x}$ for $x \\gt 1$.",
      "carry": "For differentiability at a join, write two equations: equal values (continuity) and equal slopes. Read the inequality signs to see which piece owns the joining point.",
      "fig": "<svg viewBox=\"0 0 290 166\"><line x1=\"26\" y1=\"142\" x2=\"260\" y2=\"142\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"146\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"157\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"36\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"85,89.6 87.1,88.6 89.1,87.6 91.2,86.7 93.3,85.8 95.3,84.8 97.4,84 99.4,83.1 101.5,82.2 103.6,81.3 105.6,80.5 107.7,79.7 109.8,78.8 111.8,78 113.9,77.2 115.9,76.4 118,75.7 120.1,74.9 122.1,74.1 124.2,73.4 126.3,72.6 128.3,71.9 130.4,71.2 132.4,70.4 134.5,69.7 136.6,69 138.6,68.3 140.7,67.6 142.8,66.9 144.8,66.2 146.9,65.5 148.9,64.9 151,64.2 153.1,63.6 155.1,62.9 157.2,62.2 159.3,61.6 161.3,61 163.4,60.3 165.4,59.7 167.5,59.1 169.6,58.5 171.6,57.8 173.7,57.2 175.8,56.6 177.8,56 179.9,55.4 181.9,54.8 184,54.2 186.1,53.7 188.1,53.1 190.2,52.5 192.3,51.9 194.3,51.4 196.4,50.8 198.4,50.2 200.5,49.7 202.6,49.1 204.6,48.6 206.7,48 208.8,47.5 210.8,46.9 212.9,46.4 214.9,45.8 217,45.3 219.1,44.8 221.1,44.2 223.2,43.7 225.3,43.2 227.3,42.7 229.4,42.1 231.4,41.6 233.5,41.1 235.6,40.6 237.6,40.1 239.7,39.6 241.8,39.1 243.8,38.6 245.9,38.1 247.9,37.6 250,37.1\" class=\"k w3\"/><circle cx=\"85\" cy=\"89.6\" r=\"4\" class=\"dot\"/><text x=\"199\" y=\"41.2\" text-anchor=\"start\" class=\"tn\">2√x</text><text x=\"38.3\" y=\"55.5\" text-anchor=\"start\" class=\"to\">ax² + bx ?</text><line x1=\"85\" y1=\"139\" x2=\"85\" y2=\"145\" class=\"k1\"/><text x=\"85\" y=\"157\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"93\" y=\"103.6\" text-anchor=\"start\" class=\"ts\">(1, 2)</text></svg>",
      "cap": "The right piece is known; the left piece must meet it at x = 1"
    },
    {
      "title": "A second derivative proof",
      "level": "Board 3 marks",
      "q": "If $y = (\\sin^{-1}x)^2$, show that $(1 - x^2)\\dfrac{d^2y}{dx^2} - x\\dfrac{dy}{dx} = 2$.",
      "hard": "Differentiating $\\dfrac{2\\sin^{-1}x}{\\sqrt{1 - x^2}}$ again by the quotient rule is long and messy. The skill is to tidy the first derivative before you differentiate again.",
      "steps": [
        {
          "move": "Read",
          "think": "The result has no root and no $\\sin^{-1}$ in it. So the plan is to get rid of both before the second differentiation.",
          "write": "Target: $(1 - x^2)y_2 - xy_1 = 2$"
        },
        {
          "move": "Do",
          "think": "Chain rule, outside in: the outer layer is a square, the inner layer is $\\sin^{-1}x$.",
          "write": "$y_1 = 2\\sin^{-1}x \\cdot \\dfrac{1}{\\sqrt{1 - x^2}}$"
        },
        {
          "move": "Idea",
          "think": "Multiply across by $\\sqrt{1 - x^2}$ and square both sides. The root goes, and $(\\sin^{-1}x)^2$ is just $y$, so the inverse function goes too.",
          "write": "$(1 - x^2)y_1^2 = 4(\\sin^{-1}x)^2 = 4y$",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tn\">y₁ = 2 sin⁻¹x ÷ √(1 − x²)</text><line x1=\"60\" y1=\"32\" x2=\"60\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"50\" text-anchor=\"start\" class=\"to\">multiply by √(1 − x²),</text><text x=\"70\" y=\"66\" text-anchor=\"start\" class=\"to\">then square</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tg\">(1 − x²)y₁² = 4(sin⁻¹x)² = 4y</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"ts\">no root, no sin⁻¹ left</text></svg>",
          "cap": "Clean the first derivative before differentiating again"
        },
        {
          "move": "Do",
          "think": "Differentiate both sides. Left side: product rule, and the derivative of $y_1^2$ is $2y_1y_2$, not $2y_1$.",
          "write": "$-2xy_1^2 + (1 - x^2) \\cdot 2y_1y_2 = 4y_1$"
        },
        {
          "move": "Reason",
          "think": "Every term has a factor $2y_1$. I can divide by it when $y_1 \\ne 0$, that is, for $x \\ne 0$. The result also holds at $x = 0$ by continuity, which a board answer may simply note.",
          "write": "$(1 - x^2)y_2 - xy_1 = 2$"
        },
        {
          "move": "Check",
          "think": "At $x = 0$: $y_1 = 0$. Near 0, $\\sin^{-1}x \\approx x$, so $y \\approx x^2$ and $y_2 \\approx 2$. Then $(1 - 0)(2) - 0 = 2$ ✓. A numerical check at $x = 0.5$ also gives 2.",
          "write": "At $x = 0$: $1 \\times 2 - 0 = 2$ ✓"
        }
      ],
      "answer": "From $(1 - x^2)y_1^2 = 4y$, differentiating and dividing by $2y_1$ gives $(1 - x^2)\\dfrac{d^2y}{dx^2} - x\\dfrac{dy}{dx} = 2$.",
      "carry": "Before a second differentiation, make the first derivative clean: cross-multiply, square away roots, and replace any expression that equals $y$ by $y$. Then differentiate once.",
      "fig": "<svg viewBox=\"0 0 290 176\"><line x1=\"26\" y1=\"142\" x2=\"260\" y2=\"142\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"158\" x2=\"140\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"157\" text-anchor=\"end\" class=\"ts\">x</text><polyline points=\"48.3,43.3 50.6,69.5 52.9,79.2 55.2,86.2 57.5,91.8 59.8,96.6 62.1,100.7 64.4,104.3 66.7,107.6 69,110.5 71.3,113.2 73.5,115.7 75.8,118 78.1,120 80.4,122 82.7,123.8 85,125.4 87.3,127 89.6,128.4 91.9,129.8 94.2,131 96.5,132.2 98.8,133.3 101,134.3 103.3,135.2 105.6,136.1 107.9,136.9 110.2,137.6 112.5,138.3 114.8,138.9 117.1,139.4 119.4,139.9 121.7,140.4 124,140.8 126.2,141.1 128.5,141.4 130.8,141.6 133.1,141.8 135.4,141.9 137.7,142 140,142 142.3,142 144.6,141.9 146.9,141.8 149.2,141.6 151.5,141.4 153.8,141.1 156,140.8 158.3,140.4 160.6,139.9 162.9,139.4 165.2,138.9 167.5,138.3 169.8,137.6 172.1,136.9 174.4,136.1 176.7,135.2 179,134.3 181.3,133.3 183.5,132.2 185.8,131 188.1,129.8 190.4,128.4 192.7,127 195,125.4 197.3,123.8 199.6,122 201.9,120 204.2,118 206.5,115.7 208.8,113.2 211,110.5 213.3,107.6 215.6,104.3 217.9,100.7 220.2,96.6 222.5,91.8 224.8,86.2 227.1,79.2 229.4,69.5 231.7,43.3\" class=\"k w3\"/><circle cx=\"48.3\" cy=\"43.3\" r=\"4\" class=\"dot\"/><circle cx=\"231.7\" cy=\"43.3\" r=\"4\" class=\"dot\"/><line x1=\"48.3\" y1=\"139\" x2=\"48.3\" y2=\"145\" class=\"k1\"/><text x=\"48.3\" y=\"157\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"231.7\" y1=\"139\" x2=\"231.7\" y2=\"145\" class=\"k1\"/><text x=\"231.7\" y=\"157\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"tn\">y = (sin⁻¹x)²</text><text x=\"221.7\" y=\"47.2\" text-anchor=\"end\" class=\"ts\">π²/4</text></svg>",
      "cap": "The function to differentiate twice"
    },
    {
      "title": "Slope and bending of a cycloid",
      "level": "JEE Main",
      "q": "For the cycloid $x = a(\\theta - \\sin\\theta)$, $y = a(1 - \\cos\\theta)$, find $\\dfrac{dy}{dx}$ and $\\dfrac{d^2y}{dx^2}$ at $\\theta = \\dfrac{\\pi}{2}$.",
      "hard": "The first derivative is easy; the second one is where most answers go wrong, by dividing $\\dfrac{d^2y}{d\\theta^2}$ by $\\dfrac{d^2x}{d\\theta^2}$ or by forgetting $\\dfrac{d\\theta}{dx}$.",
      "steps": [
        {
          "move": "Recall",
          "think": "Parametric: differentiate both with respect to $\\theta$ and divide. For the second derivative, differentiate $\\dfrac{dy}{dx}$ with respect to $\\theta$, then multiply by $\\dfrac{d\\theta}{dx}$.",
          "write": "$\\dfrac{dy}{dx} = \\dfrac{dy/d\\theta}{dx/d\\theta}$, $\\dfrac{d^2y}{dx^2} = \\dfrac{d}{d\\theta}\\left(\\dfrac{dy}{dx}\\right) \\cdot \\dfrac{d\\theta}{dx}$"
        },
        {
          "move": "Do",
          "think": "$\\dfrac{dx}{d\\theta} = a(1 - \\cos\\theta)$, $\\dfrac{dy}{d\\theta} = a\\sin\\theta$. The $a$ cancels. Half-angle formulas tidy it: $\\sin\\theta = 2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}$, $1 - \\cos\\theta = 2\\sin^2\\dfrac{\\theta}{2}$.",
          "write": "$\\dfrac{dy}{dx} = \\dfrac{\\sin\\theta}{1 - \\cos\\theta} = \\cot\\dfrac{\\theta}{2}$"
        },
        {
          "move": "Do",
          "think": "Differentiate $\\cot\\dfrac{\\theta}{2}$ with respect to $\\theta$ (chain rule gives a factor $\\dfrac{1}{2}$), then multiply by $\\dfrac{d\\theta}{dx} = \\dfrac{1}{2a\\sin^2(\\theta/2)}$.",
          "write": "$\\dfrac{d^2y}{dx^2} = -\\dfrac{1}{2}\\operatorname{cosec}^2\\dfrac{\\theta}{2} \\cdot \\dfrac{1}{2a\\sin^2(\\theta/2)} = -\\dfrac{1}{4a\\sin^4(\\theta/2)}$"
        },
        {
          "move": "Do",
          "think": "Now substitute, only at the end. At $\\theta = \\dfrac{\\pi}{2}$, $\\dfrac{\\theta}{2} = \\dfrac{\\pi}{4}$ and $\\sin^4\\dfrac{\\pi}{4} = \\left(\\dfrac{1}{\\sqrt{2}}\\right)^4 = \\dfrac{1}{4}$.",
          "write": "$\\dfrac{dy}{dx} = \\cot\\dfrac{\\pi}{4} = 1$, $\\dfrac{d^2y}{dx^2} = -\\dfrac{1}{4a \\cdot \\frac{1}{4}} = -\\dfrac{1}{a}$",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"18\" y1=\"114\" x2=\"280\" y2=\"114\" class=\"k1\"/><polyline points=\"18,114 18,113.9 18,113.7 18,113.3 18.1,112.7 18.2,112 18.4,111.2 18.6,110.2 18.8,109.1 19.2,107.8 19.6,106.4 20.1,104.8 20.8,103.2 21.5,101.4 22.3,99.5 23.3,97.5 24.4,95.4 25.6,93.3 27,91 28.5,88.7 30.1,86.4 31.9,83.9 33.9,81.5 36,79 38.2,76.5 40.7,74 43.2,71.5 46,69 48.8,66.5 51.9,64.1 55.1,61.6 58.4,59.3 61.9,57 65.5,54.7 69.3,52.6 73.2,50.5 77.2,48.5 81.3,46.6 85.6,44.8 90,43.2 94.4,41.6 99,40.2 103.6,38.9 108.3,37.8 113.1,36.8 118,36 122.9,35.3 127.8,34.7 132.7,34.3 137.7,34.1 142.7,34 147.7,34.1 152.7,34.3 157.6,34.7 162.6,35.3 167.4,36 172.3,36.8 177.1,37.8 181.8,38.9 186.4,40.2 191,41.6 195.5,43.2 199.8,44.8 204.1,46.6 208.2,48.5 212.2,50.5 216.1,52.6 219.9,54.7 223.5,57 227,59.3 230.4,61.6 233.5,64.1 236.6,66.5 239.5,69 242.2,71.5 244.8,74 247.2,76.5 249.4,79 251.5,81.5 253.5,83.9 255.3,86.4 256.9,88.7 258.4,91 259.8,93.3 261,95.4 262.1,97.5 263.1,99.5 263.9,101.4 264.7,103.2 265.3,104.8 265.8,106.4 266.2,107.8 266.6,109.1 266.9,110.2 267.1,111.2 267.2,112 267.3,112.7 267.4,113.3 267.4,113.7 267.4,113.9 267.4,114\" class=\"k w3\"/><line x1=\"18.8\" y1=\"96\" x2=\"84.3\" y2=\"30\" class=\"a\"/><circle cx=\"40.7\" cy=\"74\" r=\"4\" class=\"dot\"/><text x=\"64.5\" y=\"90\" text-anchor=\"start\" class=\"to\">slope 1</text><text x=\"50.7\" y=\"104\" text-anchor=\"start\" class=\"tn\">θ = π/2</text><text x=\"150\" y=\"134\" text-anchor=\"middle\" class=\"ts\">dy/dx = cot(θ/2) = cot(π/4) = 1</text></svg>",
          "cap": "At θ = π/2 the tangent has slope 1"
        },
        {
          "move": "Check",
          "think": "Sign: the cycloid is an arch, bending downward everywhere, so $\\dfrac{d^2y}{dx^2}$ should be negative. It is. A numerical check with $a = 2$ gives about $-0.5$, which is $-\\dfrac{1}{2}$ ✓. The wrong ratio $\\dfrac{a\\cos\\theta}{a\\sin\\theta}$ would give 0 here.",
          "write": "Negative, as an arch should be ✓",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"18\" y1=\"114\" x2=\"280\" y2=\"114\" class=\"k1\"/><polyline points=\"18,114 18,113.9 18,113.7 18,113.3 18.1,112.7 18.2,112 18.4,111.2 18.6,110.2 18.8,109.1 19.2,107.8 19.6,106.4 20.1,104.8 20.8,103.2 21.5,101.4 22.3,99.5 23.3,97.5 24.4,95.4 25.6,93.3 27,91 28.5,88.7 30.1,86.4 31.9,83.9 33.9,81.5 36,79 38.2,76.5 40.7,74 43.2,71.5 46,69 48.8,66.5 51.9,64.1 55.1,61.6 58.4,59.3 61.9,57 65.5,54.7 69.3,52.6 73.2,50.5 77.2,48.5 81.3,46.6 85.6,44.8 90,43.2 94.4,41.6 99,40.2 103.6,38.9 108.3,37.8 113.1,36.8 118,36 122.9,35.3 127.8,34.7 132.7,34.3 137.7,34.1 142.7,34 147.7,34.1 152.7,34.3 157.6,34.7 162.6,35.3 167.4,36 172.3,36.8 177.1,37.8 181.8,38.9 186.4,40.2 191,41.6 195.5,43.2 199.8,44.8 204.1,46.6 208.2,48.5 212.2,50.5 216.1,52.6 219.9,54.7 223.5,57 227,59.3 230.4,61.6 233.5,64.1 236.6,66.5 239.5,69 242.2,71.5 244.8,74 247.2,76.5 249.4,79 251.5,81.5 253.5,83.9 255.3,86.4 256.9,88.7 258.4,91 259.8,93.3 261,95.4 262.1,97.5 263.1,99.5 263.9,101.4 264.7,103.2 265.3,104.8 265.8,106.4 266.2,107.8 266.6,109.1 266.9,110.2 267.1,111.2 267.2,112 267.3,112.7 267.4,113.3 267.4,113.7 267.4,113.9 267.4,114\" class=\"k w3\"/><circle cx=\"142.7\" cy=\"34\" r=\"4\" class=\"dot\"/><text x=\"142.7\" y=\"60\" text-anchor=\"middle\" class=\"tg\">an arch bends down</text><text x=\"142.7\" y=\"76\" text-anchor=\"middle\" class=\"ts\">d²y/dx² is negative</text><text x=\"150\" y=\"134\" text-anchor=\"middle\" class=\"tn\">at θ = π/2: d²y/dx² = −1/a</text></svg>",
          "cap": "An arch bends downward everywhere"
        }
      ],
      "answer": "$\\dfrac{dy}{dx} = \\cot\\dfrac{\\theta}{2} = 1$ and $\\dfrac{d^2y}{dx^2} = -\\dfrac{1}{4a\\sin^4(\\theta/2)} = -\\dfrac{1}{a}$ at $\\theta = \\dfrac{\\pi}{2}$.",
      "carry": "For a parametric second derivative, always multiply by $\\dfrac{d\\theta}{dx}$. Simplify with identities before differentiating again, and substitute the value of the parameter only at the very end.",
      "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"18\" y1=\"114\" x2=\"280\" y2=\"114\" class=\"k1\"/><polyline points=\"18,114 18,113.9 18,113.7 18,113.3 18.1,112.7 18.2,112 18.4,111.2 18.6,110.2 18.8,109.1 19.2,107.8 19.6,106.4 20.1,104.8 20.8,103.2 21.5,101.4 22.3,99.5 23.3,97.5 24.4,95.4 25.6,93.3 27,91 28.5,88.7 30.1,86.4 31.9,83.9 33.9,81.5 36,79 38.2,76.5 40.7,74 43.2,71.5 46,69 48.8,66.5 51.9,64.1 55.1,61.6 58.4,59.3 61.9,57 65.5,54.7 69.3,52.6 73.2,50.5 77.2,48.5 81.3,46.6 85.6,44.8 90,43.2 94.4,41.6 99,40.2 103.6,38.9 108.3,37.8 113.1,36.8 118,36 122.9,35.3 127.8,34.7 132.7,34.3 137.7,34.1 142.7,34 147.7,34.1 152.7,34.3 157.6,34.7 162.6,35.3 167.4,36 172.3,36.8 177.1,37.8 181.8,38.9 186.4,40.2 191,41.6 195.5,43.2 199.8,44.8 204.1,46.6 208.2,48.5 212.2,50.5 216.1,52.6 219.9,54.7 223.5,57 227,59.3 230.4,61.6 233.5,64.1 236.6,66.5 239.5,69 242.2,71.5 244.8,74 247.2,76.5 249.4,79 251.5,81.5 253.5,83.9 255.3,86.4 256.9,88.7 258.4,91 259.8,93.3 261,95.4 262.1,97.5 263.1,99.5 263.9,101.4 264.7,103.2 265.3,104.8 265.8,106.4 266.2,107.8 266.6,109.1 266.9,110.2 267.1,111.2 267.2,112 267.3,112.7 267.4,113.3 267.4,113.7 267.4,113.9 267.4,114\" class=\"k w3\"/><circle cx=\"80.4\" cy=\"74\" r=\"40\" class=\"m d\"/><line x1=\"80.4\" y1=\"74\" x2=\"40.7\" y2=\"74\" class=\"m\"/><circle cx=\"80.4\" cy=\"74\" r=\"2.5\" class=\"ink\"/><circle cx=\"40.7\" cy=\"74\" r=\"4\" class=\"dot\"/><text x=\"56.7\" y=\"96\" text-anchor=\"start\" class=\"to\">θ = π/2</text><text x=\"150\" y=\"134\" text-anchor=\"middle\" class=\"ts\">x = a(θ − sin θ), y = a(1 − cos θ)</text></svg>",
      "cap": "A point on a rolling circle traces a cycloid"
    }
  ],
  "stuck": [
    {
      "move": "Draw the graph",
      "how": "A rough sketch shows jumps, holes and corners at once. Write each modulus or bracket function in pieces and draw each piece.",
      "eg": "$|x - 1| + |x - 2|$ drawn in three pieces is a flat-bottomed V with corners at $x = 1$ and $x = 2$, so those are the only points to test.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"26\" y1=\"140.3\" x2=\"260\" y2=\"140.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"68.3\" y1=\"152\" x2=\"68.3\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"155.3\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"74.3\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"34.8,26.6 37.1,29.1 39.4,31.5 41.6,34 43.9,36.5 46.2,38.9 48.5,41.4 50.8,43.9 53.1,46.4 55.4,48.8 57.7,51.3 59.9,53.8 62.2,56.2 64.5,58.7 66.8,61.2 69.1,63.6 71.4,66.1 73.7,68.6 76,71.1 78.2,73.5 80.5,76 82.8,78.5 85.1,80.9 87.4,83.4 89.7,85.9 92,88.4 94.3,90.8 96.5,93.3 98.8,95.8 101.1,98.2 103.4,100.7 105.7,103.2 108,105.7 110.3,108.1 112.6,110.6 114.8,113.1 117.1,114.4 119.4,114.4 121.7,114.4 124,114.4 126.3,114.4 128.6,114.4 130.9,114.4 133.1,114.4 135.4,114.4 137.7,114.4 140,114.4 142.3,114.4 144.6,114.4 146.9,114.4 149.1,114.4 151.4,114.4 153.7,114.4 156,114.4 158.3,114.4 160.6,114.4 162.9,114.4 165.2,113.1 167.4,110.6 169.7,108.1 172,105.7 174.3,103.2 176.6,100.7 178.9,98.2 181.2,95.8 183.5,93.3 185.7,90.8 188,88.4 190.3,85.9 192.6,83.4 194.9,80.9 197.2,78.5 199.5,76 201.8,73.5 204,71.1 206.3,68.6 208.6,66.1 210.9,63.6 213.2,61.2 215.5,58.7 217.8,56.2 220.1,53.8 222.3,51.3 224.6,48.8 226.9,46.4 229.2,43.9 231.5,41.4 233.8,38.9 236.1,36.5 238.4,34 240.6,31.5 242.9,29.1 245.2,26.6\" class=\"k w3\"/><circle cx=\"116.1\" cy=\"114.4\" r=\"4\" class=\"dot\"/><circle cx=\"163.9\" cy=\"114.4\" r=\"4\" class=\"dot\"/><line x1=\"116.1\" y1=\"137.3\" x2=\"116.1\" y2=\"143.3\" class=\"k1\"/><text x=\"116.1\" y=\"155.3\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"163.9\" y1=\"137.3\" x2=\"163.9\" y2=\"143.3\" class=\"k1\"/><text x=\"163.9\" y=\"155.3\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"116.1\" y1=\"140.3\" x2=\"116.1\" y2=\"114.4\" class=\"m d\"/><line x1=\"163.9\" y1=\"140.3\" x2=\"163.9\" y2=\"114.4\" class=\"m d\"/><text x=\"140\" y=\"102.4\" text-anchor=\"middle\" class=\"to\">corners</text><text x=\"224.5\" y=\"70.5\" text-anchor=\"start\" class=\"ts\">slope 2</text><text x=\"53.5\" y=\"109.3\" text-anchor=\"end\" class=\"ts\">slope −2</text></svg>",
      "cap": "Three straight pieces: corners at 1 and 2"
    },
    {
      "move": "Try numbers close to the point",
      "how": "Put in values just to the left and just to the right of the danger point. They show what the limits are likely to be before you prove them.",
      "eg": "For $\\dfrac{\\sin 2x}{x}$, $x = 0.01$ gives about $1.9999$, which shows the limit is 2, not 1.",
      "fig": "<svg viewBox=\"0 0 270 140\"><rect x=\"30\" y=\"10\" width=\"210\" height=\"26\" class=\"fn\"/><rect x=\"30\" y=\"10\" width=\"210\" height=\"26\" class=\"k1\"/><rect x=\"30\" y=\"36\" width=\"210\" height=\"78\" class=\"fw\"/><rect x=\"30\" y=\"36\" width=\"210\" height=\"78\" class=\"k1\"/><line x1=\"115\" y1=\"10\" x2=\"115\" y2=\"114\" class=\"k1\"/><text x=\"72\" y=\"28\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"178\" y=\"28\" text-anchor=\"middle\" class=\"tn\">sin 2x ÷ x</text><text x=\"72\" y=\"56\" text-anchor=\"middle\" class=\"t\">0.1</text><text x=\"178\" y=\"56\" text-anchor=\"middle\" class=\"t\">1.987</text><text x=\"72\" y=\"80\" text-anchor=\"middle\" class=\"t\">0.01</text><text x=\"178\" y=\"80\" text-anchor=\"middle\" class=\"t\">1.9999</text><text x=\"72\" y=\"104\" text-anchor=\"middle\" class=\"t\">0.001</text><text x=\"178\" y=\"104\" text-anchor=\"middle\" class=\"tg\">2.0000</text><text x=\"135\" y=\"134\" text-anchor=\"middle\" class=\"to\">tends to 2, not 1</text></svg>",
      "cap": "Values close to 0 point to the limit 2"
    },
    {
      "move": "Change the form",
      "how": "If no rule fits, rewrite the function: take logs, use a substitution, or use an identity so that a standard rule does fit.",
      "eg": "$x^{\\sin x}$ fits no rule, but $\\log y = \\sin x \\log x$ is a product, which you can differentiate.",
      "fig": "<svg viewBox=\"0 0 280 150\"><rect x=\"50\" y=\"8\" width=\"180\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"50\" y=\"8\" width=\"180\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"140\" y=\"29\" text-anchor=\"middle\" class=\"tn\">y = x to the power sin x</text><line x1=\"140\" y1=\"44\" x2=\"140\" y2=\"66\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"60\" text-anchor=\"start\" class=\"to\">take log</text><rect x=\"50\" y=\"68\" width=\"180\" height=\"34\" rx=\"8\" class=\"fg\"/><rect x=\"50\" y=\"68\" width=\"180\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"140\" y=\"89\" text-anchor=\"middle\" class=\"tn\">log y = sin x · log x</text><line x1=\"140\" y1=\"104\" x2=\"140\" y2=\"122\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"140\" y=\"140\" text-anchor=\"middle\" class=\"tg\">a product: use the product rule</text></svg>",
      "cap": "Logs turn a variable power into a product"
    },
    {
      "move": "Split into layers",
      "how": "Name each layer of a composite with a letter, from the inside out, and differentiate one layer at a time.",
      "eg": "For $\\sin(\\sqrt{x^2 + 1})$, let $u = x^2 + 1$ and $v = \\sqrt{u}$: then $\\dfrac{dy}{dx} = \\cos v \\cdot \\dfrac{1}{2\\sqrt{u}} \\cdot 2x$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"8\" y=\"14\" width=\"274\" height=\"84\" rx=\"10\" class=\"fs\"/><rect x=\"8\" y=\"14\" width=\"274\" height=\"84\" rx=\"10\" class=\"k1\"/><rect x=\"66\" y=\"30\" width=\"200\" height=\"52\" rx=\"8\" class=\"fn\"/><rect x=\"66\" y=\"30\" width=\"200\" height=\"52\" rx=\"8\" class=\"k1\"/><rect x=\"118\" y=\"44\" width=\"132\" height=\"26\" rx=\"6\" class=\"fo\"/><rect x=\"118\" y=\"44\" width=\"132\" height=\"26\" rx=\"6\" class=\"a\"/><text x=\"37\" y=\"61\" text-anchor=\"middle\" class=\"tn\">sin</text><text x=\"92\" y=\"61\" text-anchor=\"middle\" class=\"tn\">√</text><text x=\"184\" y=\"61\" text-anchor=\"middle\" class=\"to\">x² + 1</text><text x=\"37\" y=\"112\" text-anchor=\"middle\" class=\"ts\">y = sin v</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"ts\">v = √u</text><text x=\"240\" y=\"112\" text-anchor=\"middle\" class=\"ts\">u = x² + 1</text><text x=\"145\" y=\"134\" text-anchor=\"middle\" class=\"ts\">differentiate each layer, multiply the three</text></svg>",
      "cap": "Name the layers from the inside out"
    },
    {
      "move": "Work backwards from the result",
      "how": "In a show-that question, look at what the final line contains and what it does not. Then steer the working towards that shape.",
      "eg": "The target $(1 - x^2)y_2 - xy_1 = 2$ has no root and no $\\sin^{-1}$, so square away the root in $y_1$ before differentiating again.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"20\" y=\"8\" width=\"250\" height=\"44\" rx=\"8\" class=\"fg\"/><rect x=\"20\" y=\"8\" width=\"250\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"26\" text-anchor=\"middle\" class=\"tg\">target: (1 − x²)y₂ − xy₁ = 2</text><text x=\"145\" y=\"42\" text-anchor=\"middle\" class=\"ts\">no root, no sin⁻¹</text><rect x=\"20\" y=\"96\" width=\"250\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"20\" y=\"96\" width=\"250\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"114\" text-anchor=\"middle\" class=\"tn\">y₁ = 2 sin⁻¹x ÷ √(1 − x²)</text><text x=\"145\" y=\"130\" text-anchor=\"middle\" class=\"ts\">has a root and a sin⁻¹</text><line x1=\"80\" y1=\"94\" x2=\"80\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"92\" y=\"79\" text-anchor=\"start\" class=\"to\">square away the root first</text></svg>",
      "cap": "Look at the target, then steer towards it"
    },
    {
      "move": "Check a special value",
      "how": "Put an easy number into your answer and compare it with a value you can find another way, such as a numerical slope.",
      "eg": "For $\\dfrac{d}{dx}x^x = x^x(1 + \\log x)$, at $x = 1$ the formula gives 1, and $\\dfrac{1.001^{1.001} - 1}{0.001} \\approx 1.001$ agrees.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"26\" y1=\"148\" x2=\"250\" y2=\"148\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"152\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"163\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"36\" y=\"18\" text-anchor=\"start\" class=\"ts\">y</text><polyline points=\"34.8,122.6 37.1,123.7 39.5,124.5 41.9,125.2 44.2,125.8 46.6,126.2 48.9,126.6 51.3,126.9 53.7,127.1 56,127.3 58.4,127.4 60.8,127.5 63.1,127.6 65.5,127.6 67.8,127.5 70.2,127.5 72.6,127.4 74.9,127.3 77.3,127.2 79.7,127 82,126.8 84.4,126.6 86.7,126.3 89.1,126.1 91.5,125.8 93.8,125.4 96.2,125.1 98.6,124.7 100.9,124.3 103.3,123.9 105.6,123.4 108,123 110.4,122.5 112.7,121.9 115.1,121.3 117.5,120.7 119.8,120.1 122.2,119.5 124.5,118.8 126.9,118 129.3,117.2 131.6,116.4 134,115.6 136.4,114.7 138.7,113.8 141.1,112.8 143.4,111.7 145.8,110.7 148.2,109.5 150.5,108.4 152.9,107.1 155.3,105.8 157.6,104.5 160,103 162.3,101.6 164.7,100 167.1,98.4 169.4,96.6 171.8,94.9 174.2,93 176.5,91 178.9,88.9 181.2,86.8 183.6,84.5 186,82.1 188.3,79.7 190.7,77 193.1,74.3 195.4,71.4 197.8,68.4 200.1,65.3 202.5,62 204.9,58.5 207.2,54.9 209.6,51 212,47 214.3,42.8 216.7,38.4 219,33.7 221.4,28.8 223.8,23.7\" class=\"k w3\"/><line x1=\"53.9\" y1=\"140.6\" x2=\"230.5\" y2=\"86\" class=\"a d\"/><circle cx=\"125.5\" cy=\"118.5\" r=\"4\" class=\"dot\"/><line x1=\"125.5\" y1=\"145\" x2=\"125.5\" y2=\"151\" class=\"k1\"/><text x=\"125.5\" y=\"163\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"27\" y1=\"118.5\" x2=\"33\" y2=\"118.5\" class=\"k1\"/><text x=\"24\" y=\"122.5\" text-anchor=\"end\" class=\"ts\">1</text><text x=\"208.9\" y=\"33.9\" text-anchor=\"end\" class=\"tn\">y = xˣ</text><text x=\"179.2\" y=\"117.7\" text-anchor=\"start\" class=\"to\">slope 1</text></svg>",
      "cap": "At x = 1 the slope of xˣ should be 1"
    }
  ],
  "checks": [
    "Continuity at $a$ needs three things to agree: the left hand limit, the right hand limit and $f(a)$.",
    "Every chain rule step ends with the derivative of the inside. Count the layers and count the factors.",
    "In this book $\\log x$ means $\\log_e x$, and $\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}$ only for $x \\gt 0$.",
    "Test a derivative with a numerical slope, $\\dfrac{f(a + 0.001) - f(a)}{0.001}$, at one easy point."
  ],
  "life": {
    "examples": [
      {
        "title": "A jump: not continuous",
        "q": "A car park charges ₹20 for each hour or part of an hour. Write the charge $C(t)$ for $0 \\lt t \\le 3$ hours and test its continuity at $t = 1$.",
        "life": "Car parks and many other services charge in slabs, such as ₹20 for each hour or part of an hour. The charge stays the same for a while, then jumps up the moment a new hour starts.",
        "solve": "The real thing says: the bill jumps at each full hour, so $C$ cannot be continuous there. Prove it: $C(t) = 20$ for $0 \\lt t \\le 1$, $40$ for $1 \\lt t \\le 2$ and $60$ for $2 \\lt t \\le 3$. At $t = 1$ the left hand limit is $20 = C(1)$, but the right hand limit is $40$. The limits differ, so $C$ is discontinuous at $t = 1$, and in the same way at $t = 2$.",
        "cap": "The charge stays flat, then jumps at each full hour",
        "fig": "<svg viewBox=\"0 0 290 172\"><line x1=\"36\" y1=\"144\" x2=\"250\" y2=\"144\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"148\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"159\" text-anchor=\"end\" class=\"ts\">t (h)</text><text x=\"46\" y=\"16\" text-anchor=\"start\" class=\"ts\">C (₹)</text><line x1=\"40\" y1=\"110.1\" x2=\"98.8\" y2=\"110.1\" class=\"k w3\"/><line x1=\"98.8\" y1=\"76.2\" x2=\"157.6\" y2=\"76.2\" class=\"k w3\"/><line x1=\"157.6\" y1=\"42.3\" x2=\"216.5\" y2=\"42.3\" class=\"k w3\"/><circle cx=\"40\" cy=\"110.1\" r=\"3.5\" class=\"fw\"/><circle cx=\"40\" cy=\"110.1\" r=\"3.5\" class=\"k1\"/><circle cx=\"98.8\" cy=\"110.1\" r=\"4\" class=\"dot\"/><circle cx=\"98.8\" cy=\"76.2\" r=\"3.5\" class=\"fw\"/><circle cx=\"98.8\" cy=\"76.2\" r=\"3.5\" class=\"k1\"/><circle cx=\"157.6\" cy=\"76.2\" r=\"4\" class=\"dot\"/><circle cx=\"157.6\" cy=\"42.3\" r=\"3.5\" class=\"fw\"/><circle cx=\"157.6\" cy=\"42.3\" r=\"3.5\" class=\"k1\"/><circle cx=\"216.5\" cy=\"42.3\" r=\"4\" class=\"dot\"/><line x1=\"98.8\" y1=\"110.1\" x2=\"98.8\" y2=\"76.2\" class=\"a d\"/><line x1=\"157.6\" y1=\"76.2\" x2=\"157.6\" y2=\"42.3\" class=\"a d\"/><line x1=\"98.8\" y1=\"141\" x2=\"98.8\" y2=\"147\" class=\"k1\"/><text x=\"98.8\" y=\"159\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"157.6\" y1=\"141\" x2=\"157.6\" y2=\"147\" class=\"k1\"/><text x=\"157.6\" y=\"159\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"216.5\" y1=\"141\" x2=\"216.5\" y2=\"147\" class=\"k1\"/><text x=\"216.5\" y=\"159\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"37\" y1=\"110.1\" x2=\"43\" y2=\"110.1\" class=\"k1\"/><text x=\"34\" y=\"114.1\" text-anchor=\"end\" class=\"ts\">20</text><line x1=\"37\" y1=\"76.2\" x2=\"43\" y2=\"76.2\" class=\"k1\"/><text x=\"34\" y=\"80.2\" text-anchor=\"end\" class=\"ts\">40</text><line x1=\"37\" y1=\"42.3\" x2=\"43\" y2=\"42.3\" class=\"k1\"/><text x=\"34\" y=\"46.3\" text-anchor=\"end\" class=\"ts\">60</text><text x=\"104.8\" y=\"97.2\" text-anchor=\"start\" class=\"to\">jump</text></svg>"
      },
      {
        "title": "A corner: continuous but not differentiable",
        "q": "Show that $f(x) = |x|$ is continuous at $x = 0$ but not differentiable there.",
        "life": "A hard ball dropped on a hard floor bounces straight back up. Its height never jumps, but its velocity flips from downward to upward almost at once, so the graph of height against time has a sharp V at the bounce.",
        "solve": "The real thing says: no jump in height, but a sudden change of slope. Prove it: the left hand limit is $\\displaystyle\\lim_{x \\to 0^-}(-x) = 0$, the right hand limit is $\\displaystyle\\lim_{x \\to 0^+}x = 0$, and $f(0) = 0$, so $f$ is continuous at 0. The left derivative is $\\displaystyle\\lim_{h \\to 0^-}\\dfrac{|h|}{h} = -1$ and the right derivative is $+1$. They differ, so $f'(0)$ does not exist.",
        "cap": "Height against time near an ideal bounce",
        "fig": "<svg viewBox=\"0 0 290 168\"><line x1=\"26\" y1=\"112.8\" x2=\"260\" y2=\"112.8\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"138\" x2=\"140\" y2=\"4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"127.8\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"146\" y=\"8\" text-anchor=\"start\" class=\"ts\">h</text><polyline points=\"34.2,24.6 36.9,26.8 39.5,29 42.2,31.2 44.8,33.4 47.5,35.6 50.1,37.8 52.7,40 55.4,42.2 58,44.4 60.7,46.6 63.3,48.9 66,51.1 68.6,53.3 71.3,55.5 73.9,57.7 76.5,59.9 79.2,62.1 81.8,64.3 84.5,66.5 87.1,68.7 89.8,70.9 92.4,73.1 95,75.3 97.7,77.5 100.3,79.7 103,81.9 105.6,84.1 108.3,86.4 110.9,88.6 113.6,90.8 116.2,93 118.8,95.2 121.5,97.4 124.1,99.6 126.8,101.8 129.4,104 132.1,106.2 134.7,108.4 137.4,110.6 140,112.8 142.6,110.6 145.3,108.4 147.9,106.2 150.6,104 153.2,101.8 155.9,99.6 158.5,97.4 161.2,95.2 163.8,93 166.4,90.8 169.1,88.6 171.7,86.4 174.4,84.1 177,81.9 179.7,79.7 182.3,77.5 185,75.3 187.6,73.1 190.2,70.9 192.9,68.7 195.5,66.5 198.2,64.3 200.8,62.1 203.5,59.9 206.1,57.7 208.7,55.5 211.4,53.3 214,51.1 216.7,48.9 219.3,46.6 222,44.4 224.6,42.2 227.3,40 229.9,37.8 232.5,35.6 235.2,33.4 237.8,31.2 240.5,29 243.1,26.8 245.8,24.6\" class=\"k w3\"/><circle cx=\"140\" cy=\"112.8\" r=\"4\" class=\"dot\"/><text x=\"148\" y=\"129.8\" text-anchor=\"start\" class=\"to\">bounce</text><text x=\"85.5\" y=\"91.6\" text-anchor=\"end\" class=\"tn\">falling</text><text x=\"85.5\" y=\"106.6\" text-anchor=\"end\" class=\"ts\">slope −5</text><text x=\"194.5\" y=\"91.6\" text-anchor=\"start\" class=\"tn\">rising</text><text x=\"194.5\" y=\"106.6\" text-anchor=\"start\" class=\"ts\">slope +5</text><text x=\"145\" y=\"162\" text-anchor=\"middle\" class=\"ts\">h ≈ 5|t| for a bounce at 5 m/s</text></svg>"
      },
      {
        "title": "The chain rule: rates multiply",
        "q": "Find $\\dfrac{dy}{dx}$ at $x = 0$ for $y = (2x + 1)^5$.",
        "life": "In a chain of gears, turning rates multiply: if the second gear turns twice for each turn of the first, and the third turns 5 times for each turn of the second, then the third turns 10 times for each turn of the first.",
        "solve": "The real thing says: multiply the rate of each link. Prove it: let $u = 2x + 1$, so $\\dfrac{du}{dx} = 2$ and $\\dfrac{dy}{du} = 5u^4$. At $x = 0$, $u = 1$, so $\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx} = 5(1)^4 \\times 2 = 10$.",
        "cap": "Each link multiplies the rate",
        "fig": "<svg viewBox=\"0 0 300 140\"><circle cx=\"40\" cy=\"60\" r=\"26\" class=\"fn\"/><circle cx=\"40\" cy=\"60\" r=\"26\" class=\"k\"/><circle cx=\"150\" cy=\"60\" r=\"26\" class=\"fs\"/><circle cx=\"150\" cy=\"60\" r=\"26\" class=\"k\"/><circle cx=\"260\" cy=\"60\" r=\"26\" class=\"fg\"/><circle cx=\"260\" cy=\"60\" r=\"26\" class=\"k\"/><text x=\"40\" y=\"65\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"150\" y=\"65\" text-anchor=\"middle\" class=\"tn\">u</text><text x=\"260\" y=\"65\" text-anchor=\"middle\" class=\"tg\">y</text><line x1=\"68\" y1=\"60\" x2=\"120\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"178\" y1=\"60\" x2=\"230\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"94\" y=\"48\" text-anchor=\"middle\" class=\"to\">× 2</text><text x=\"204\" y=\"48\" text-anchor=\"middle\" class=\"to\">× 5</text><text x=\"94\" y=\"102\" text-anchor=\"middle\" class=\"ts\">du/dx = 2</text><text x=\"204\" y=\"102\" text-anchor=\"middle\" class=\"ts\">dy/du = 5u⁴ = 5</text><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"tg\">overall: × 10</text></svg>"
      }
    ]
  }
};
