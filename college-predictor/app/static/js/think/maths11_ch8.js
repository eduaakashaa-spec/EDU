/* Maths Studio (Class 11), Chapter 8 Sequences and Series: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch8",
  "model": {
    "name": "Rule, type, unknowns, conditions, check",
    "idea": "Every question in this chapter hides one rule that takes you from one term to the next. Find that rule, decide whether it is an A.P. or a G.P., write the unknowns $a$, $d$ or $r$ and $n$, check the conditions a formula needs, then test the answer on the first few terms.",
    "steps": [
      {
        "k": "Find the rule",
        "ask": "What happens from one term to the next: is something added, or is something multiplied?",
        "tip": "Subtract neighbours and divide neighbours. Whichever stays the same is the rule. Check two pairs, never just one."
      },
      {
        "k": "Name the unknowns",
        "ask": "Which of $a$, $d$ or $r$, $n$, $a_n$, $S_n$ is given and which is asked?",
        "tip": "Write them in a line before any formula. For three unknown terms in G.P. take $\\dfrac{a}{r}, a, ar$; in A.P. take $a - d, a, a + d$."
      },
      {
        "k": "Pick the formula",
        "ask": "Is the question about one term, a sum of $n$ terms, a sum to infinity, or a mean?",
        "tip": "One term: $ar^{n - 1}$. Sum: $\\dfrac{a(1 - r^n)}{1 - r}$. Infinity: $\\dfrac{a}{1 - r}$. Means: $\\dfrac{a + b}{2}$ and $\\sqrt{ab}$."
      },
      {
        "k": "Check the conditions",
        "ask": "Is $r = 1$? Is $|r| \\lt 1$? Are the numbers positive?",
        "tip": "Each formula has a condition. $S_n$ needs $r \\ne 1$, $S_\\infty$ needs $|r| \\lt 1$, and A.M. ≥ G.M. needs positive numbers."
      },
      {
        "k": "Test small cases",
        "ask": "Does my answer give the right first term and the right sum of two terms?",
        "tip": "Put $n = 1$ and $n = 2$ in any formula you found. If $S_1 \\ne a_1$, something is wrong."
      }
    ],
    "cues": [
      [
        "$S_n$ is given as a formula in $n$",
        "$a_n = S_n - S_{n - 1}$ for $n \\ge 2$, and check $a_1 = S_1$ on its own"
      ],
      [
        "three numbers in G.P. with their product given",
        "take them as $\\dfrac{a}{r}, a, ar$, so the product is $a^3$"
      ],
      [
        "sum to infinity, or a recurring decimal",
        "first check $|r| \\lt 1$, then use $\\dfrac{a}{1 - r}$"
      ],
      [
        "insert $n$ means between two numbers",
        "$n$ numbers in between make $n + 1$ steps: $d = \\dfrac{b - a}{n + 1}$ or $r^{n + 1} = \\dfrac{b}{a}$"
      ],
      [
        "$a$, $b$, $c$ are in G.P.",
        "the middle one squared equals the product of the outer two: $b^2 = ac$"
      ],
      [
        "a series like $7 + 77 + 777$ or $0.6 + 0.66 + \\dots$",
        "take out a factor and write each term with $10^k - 1$ or $1 - 10^{-k}$, so a G.P. appears"
      ],
      [
        "least value of a sum of positive numbers whose product is fixed",
        "A.M. ≥ G.M., with equality when the numbers are equal"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 165\"><text x=\"14\" y=\"66\" text-anchor=\"start\" class=\"tn\">A.P.</text><circle cx=\"80\" cy=\"62\" r=\"15\" class=\"fs\"/><circle cx=\"80\" cy=\"62\" r=\"15\" class=\"k1\"/><text x=\"80\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">2</text><polyline points=\"93,54 95.1,51.7 97.3,49.6 99.4,47.9 101.5,46.5 103.6,45.4 105.8,44.6 107.9,44.2 110,44 112.1,44.2 114.3,44.6 116.4,45.4 118.5,46.5 120.6,47.9 122.8,49.6 124.9,51.7 127,54\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"110\" y=\"37\" text-anchor=\"middle\" class=\"tn\">+3</text><circle cx=\"140\" cy=\"62\" r=\"15\" class=\"fs\"/><circle cx=\"140\" cy=\"62\" r=\"15\" class=\"k1\"/><text x=\"140\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">5</text><polyline points=\"153,54 155.1,51.7 157.3,49.6 159.4,47.9 161.5,46.5 163.6,45.4 165.8,44.6 167.9,44.2 170,44 172.1,44.2 174.3,44.6 176.4,45.4 178.5,46.5 180.6,47.9 182.8,49.6 184.9,51.7 187,54\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"170\" y=\"37\" text-anchor=\"middle\" class=\"tn\">+3</text><circle cx=\"200\" cy=\"62\" r=\"15\" class=\"fs\"/><circle cx=\"200\" cy=\"62\" r=\"15\" class=\"k1\"/><text x=\"200\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">8</text><polyline points=\"213,54 215.1,51.7 217.3,49.6 219.4,47.9 221.5,46.5 223.6,45.4 225.8,44.6 227.9,44.2 230,44 232.1,44.2 234.3,44.6 236.4,45.4 238.5,46.5 240.6,47.9 242.8,49.6 244.9,51.7 247,54\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"230\" y=\"37\" text-anchor=\"middle\" class=\"tn\">+3</text><circle cx=\"260\" cy=\"62\" r=\"15\" class=\"fs\"/><circle cx=\"260\" cy=\"62\" r=\"15\" class=\"k1\"/><text x=\"260\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">11</text><text x=\"14\" y=\"139\" text-anchor=\"start\" class=\"to\">G.P.</text><circle cx=\"80\" cy=\"135\" r=\"15\" class=\"fo\"/><circle cx=\"80\" cy=\"135\" r=\"15\" class=\"k1\"/><text x=\"80\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">2</text><polyline points=\"93,127 95.1,124.7 97.3,122.6 99.4,120.9 101.5,119.5 103.6,118.4 105.8,117.6 107.9,117.2 110,117 112.1,117.2 114.3,117.6 116.4,118.4 118.5,119.5 120.6,120.9 122.8,122.6 124.9,124.7 127,127\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"110\" y=\"110\" text-anchor=\"middle\" class=\"to\">×3</text><circle cx=\"140\" cy=\"135\" r=\"15\" class=\"fo\"/><circle cx=\"140\" cy=\"135\" r=\"15\" class=\"k1\"/><text x=\"140\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">6</text><polyline points=\"153,127 155.1,124.7 157.3,122.6 159.4,120.9 161.5,119.5 163.6,118.4 165.8,117.6 167.9,117.2 170,117 172.1,117.2 174.3,117.6 176.4,118.4 178.5,119.5 180.6,120.9 182.8,122.6 184.9,124.7 187,127\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"170\" y=\"110\" text-anchor=\"middle\" class=\"to\">×3</text><circle cx=\"200\" cy=\"135\" r=\"15\" class=\"fo\"/><circle cx=\"200\" cy=\"135\" r=\"15\" class=\"k1\"/><text x=\"200\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">18</text><polyline points=\"213,127 215.1,124.7 217.3,122.6 219.4,120.9 221.5,119.5 223.6,118.4 225.8,117.6 227.9,117.2 230,117 232.1,117.2 234.3,117.6 236.4,118.4 238.5,119.5 240.6,120.9 242.8,122.6 244.9,124.7 247,127\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"230\" y=\"110\" text-anchor=\"middle\" class=\"to\">×3</text><circle cx=\"260\" cy=\"135\" r=\"15\" class=\"fo\"/><circle cx=\"260\" cy=\"135\" r=\"15\" class=\"k1\"/><text x=\"260\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">54</text><text x=\"170\" y=\"162\" text-anchor=\"middle\" class=\"ts\">same step, or same ratio?</text></svg>",
    "cap": "Subtract neighbours or divide them: whichever stays the same is the rule."
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is the $n$th term of a G.P. $ar^{n - 1}$ and not $ar^n$?",
      "hint": "Count the jumps, not the terms. How many times do you multiply by $r$ to get from the 1st term to the 2nd? From the 1st to the 4th?",
      "answer": "The first term is $a$ itself: no multiplication has happened yet. Each move to the next term multiplies by $r$ once, so reaching the 2nd term takes one jump, the 4th term takes three jumps, and the $n$th term takes $n - 1$ jumps. That gives $ar^{n - 1}$. The A.P. formula $a + (n - 1)d$ has $n - 1$ for exactly the same reason.",
      "fig": "<svg viewBox=\"0 0 300 125\"><rect x=\"22\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"22\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"45\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">a</text><polyline points=\"69,46 70.4,43.9 71.8,42.1 73.1,40.5 74.5,39.3 75.9,38.3 77.3,37.6 78.6,37.1 80,37 81.4,37.1 82.8,37.6 84.1,38.3 85.5,39.3 86.9,40.5 88.3,42.1 89.6,43.9 91,46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"30\" text-anchor=\"middle\" class=\"to\">×r</text><rect x=\"92\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"92\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"115\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">ar</text><polyline points=\"139,46 140.4,43.9 141.8,42.1 143.1,40.5 144.5,39.3 145.9,38.3 147.3,37.6 148.6,37.1 150,37 151.4,37.1 152.8,37.6 154.1,38.3 155.5,39.3 156.9,40.5 158.3,42.1 159.6,43.9 161,46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"to\">×r</text><rect x=\"162\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"162\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"185\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">ar²</text><polyline points=\"209,46 210.4,43.9 211.8,42.1 213.1,40.5 214.5,39.3 215.9,38.3 217.3,37.6 218.6,37.1 220,37 221.4,37.1 222.8,37.6 224.1,38.3 225.5,39.3 226.9,40.5 228.3,42.1 229.6,43.9 231,46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"to\">×r</text><rect x=\"232\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"232\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"255\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">ar³</text><text x=\"45\" y=\"92\" text-anchor=\"middle\" class=\"ts\">1st</text><text x=\"115\" y=\"92\" text-anchor=\"middle\" class=\"ts\">2nd</text><text x=\"185\" y=\"92\" text-anchor=\"middle\" class=\"ts\">3rd</text><text x=\"255\" y=\"92\" text-anchor=\"middle\" class=\"ts\">4th</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"t\">To reach the 4th term, how many jumps?</text></svg>",
      "cap": "Each jump multiplies by r once. Count the jumps."
    },
    {
      "type": "flaw",
      "q": "A student writes: $1 + 2 + 4 + 8 + \\dots = \\dfrac{1}{1 - 2} = -1$. Where is the flaw?",
      "hint": "Can a sum of positive numbers be negative? Work out the first few partial sums and see where they are heading.",
      "answer": "The formula $\\dfrac{a}{1 - r}$ is only true when $|r| \\lt 1$, because only then does $r^n$ shrink to $0$. Here $r = 2$. The partial sums are $1, 3, 7, 15, 31, \\dots$, that is $2^n - 1$, which grow without limit, so the series has no sum. The formula gives a number, but that number is not the sum of anything.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"30\" y1=\"140\" x2=\"285\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"146\" x2=\"40\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"58\" y=\"136.5\" width=\"24\" height=\"3.5\" class=\"fn\"/><rect x=\"58\" y=\"136.5\" width=\"24\" height=\"3.5\" class=\"k1\"/><text x=\"70\" y=\"131.5\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"70\" y=\"156\" text-anchor=\"middle\" class=\"ts\">S₁</text><rect x=\"103\" y=\"129.5\" width=\"24\" height=\"10.5\" class=\"fn\"/><rect x=\"103\" y=\"129.5\" width=\"24\" height=\"10.5\" class=\"k1\"/><text x=\"115\" y=\"124.5\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"115\" y=\"156\" text-anchor=\"middle\" class=\"ts\">S₂</text><rect x=\"148\" y=\"115.5\" width=\"24\" height=\"24.5\" class=\"fn\"/><rect x=\"148\" y=\"115.5\" width=\"24\" height=\"24.5\" class=\"k1\"/><text x=\"160\" y=\"110.5\" text-anchor=\"middle\" class=\"tn\">7</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" class=\"ts\">S₃</text><rect x=\"193\" y=\"87.5\" width=\"24\" height=\"52.5\" class=\"fn\"/><rect x=\"193\" y=\"87.5\" width=\"24\" height=\"52.5\" class=\"k1\"/><text x=\"205\" y=\"82.5\" text-anchor=\"middle\" class=\"tn\">15</text><text x=\"205\" y=\"156\" text-anchor=\"middle\" class=\"ts\">S₄</text><rect x=\"238\" y=\"31.5\" width=\"24\" height=\"108.5\" class=\"fn\"/><rect x=\"238\" y=\"31.5\" width=\"24\" height=\"108.5\" class=\"k1\"/><text x=\"250\" y=\"26.5\" text-anchor=\"middle\" class=\"tn\">31</text><text x=\"250\" y=\"156\" text-anchor=\"middle\" class=\"ts\">S₅</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tr\">The formula says: −1 ?</text></svg>",
      "cap": "The partial sums of 1 + 2 + 4 + 8 + …"
    },
    {
      "type": "predict",
      "q": "Two positive numbers add up to $10$. Predict, before you calculate: for which pair is their geometric mean the largest, and how large can it be?",
      "hint": "Their A.M. is fixed. What does A.M. ≥ G.M. say, and when does equality hold? Try the pairs $(9, 1)$, $(8, 2)$ and $(6, 4)$ to feel the trend.",
      "answer": "The A.M. is $\\dfrac{10}{2} = 5$ for every pair, and the G.M. can never be more than the A.M. It equals the A.M. only when the two numbers are equal. So the G.M. is largest for the pair $(5, 5)$, where it is $\\sqrt{25} = 5$. For $(9, 1)$ it is $3$, for $(8, 2)$ it is $4$, for $(6, 4)$ it is $\\sqrt{24} \\approx 4.9$: the closer the numbers, the bigger the G.M.",
      "fig": "<svg viewBox=\"0 0 300 170\"><path d=\"M50 135 A100 100 0 0 1 250 135\" class=\"k\"/><line x1=\"45\" y1=\"135\" x2=\"255\" y2=\"135\" class=\"k\"/><line x1=\"210\" y1=\"135\" x2=\"210\" y2=\"55\" class=\"k\"/><text x=\"205\" y=\"108\" text-anchor=\"end\" class=\"tn\">G = 4</text><line x1=\"230\" y1=\"135\" x2=\"230\" y2=\"75\" class=\"k\"/><text x=\"256\" y=\"120\" text-anchor=\"start\" class=\"tn\">G = 3</text><text x=\"210\" y=\"148\" text-anchor=\"middle\" class=\"ts\">8 | 2</text><text x=\"236\" y=\"148\" text-anchor=\"start\" class=\"ts\">9 | 1</text><circle cx=\"150\" cy=\"135\" r=\"3\" class=\"dot\"/><text x=\"100\" y=\"160\" text-anchor=\"middle\" class=\"ts\">a + b = 10</text><text x=\"95\" y=\"122\" text-anchor=\"middle\" class=\"ts\">other splits?</text></svg>",
      "cap": "Diameter a + b = 10, split into a and b: the half-chord at the split is the G.M. of a and b."
    },
    {
      "type": "whatif",
      "q": "Start with the G.P. $3, 6, 12, 24, \\dots$ What happens if you (a) multiply every term by $5$, (b) square every term, (c) add $5$ to every term?",
      "hint": "For each new list, divide the second term by the first and the third term by the second. Are the two ratios the same?",
      "answer": "(a) $15, 30, 60, \\dots$ is still a G.P. with the same ratio $2$, because the factor $5$ cancels when you divide. (b) $9, 36, 144, \\dots$ is a G.P. with ratio $2^2 = 4$, because $\\dfrac{(ar^k)^2}{(ar^{k - 1})^2} = r^2$. (c) $8, 11, 17, \\dots$ is not a G.P.: $\\dfrac{11}{8} \\ne \\dfrac{17}{11}$. Multiplying keeps a G.P.; adding a constant breaks it."
    },
    {
      "type": "compare",
      "q": "Compare the A.P. $100, 200, 300, \\dots$ with the G.P. $1, 2, 4, 8, \\dots$ Which is bigger at the 5th term? At the 12th term? Which one wins in the long run, and why?",
      "hint": "Write $a_n$ for each: $100n$ and $2^{n - 1}$. Compare how much each grows in one step at the start and later on.",
      "answer": "5th terms: $500$ against $2^4 = 16$, so the A.P. is far ahead. 12th terms: $1200$ against $2^{11} = 2048$, so the G.P. has overtaken (it first passes the A.P. at the 12th term, since the 11th terms are $1100$ and $1024$). An A.P. grows by the same step every time, but a G.P. with $r \\gt 1$ grows by a fixed factor, so its steps keep getting bigger. Sooner or later any such G.P. overtakes any A.P.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"20\" y1=\"120\" x2=\"140\" y2=\"120\" class=\"k1\"/><rect x=\"28\" y=\"108\" width=\"16\" height=\"12\" class=\"fn\"/><rect x=\"28\" y=\"108\" width=\"16\" height=\"12\" class=\"k1\"/><rect x=\"50\" y=\"96\" width=\"16\" height=\"24\" class=\"fn\"/><rect x=\"50\" y=\"96\" width=\"16\" height=\"24\" class=\"k1\"/><rect x=\"72\" y=\"84\" width=\"16\" height=\"36\" class=\"fn\"/><rect x=\"72\" y=\"84\" width=\"16\" height=\"36\" class=\"k1\"/><rect x=\"94\" y=\"72\" width=\"16\" height=\"48\" class=\"fn\"/><rect x=\"94\" y=\"72\" width=\"16\" height=\"48\" class=\"k1\"/><rect x=\"116\" y=\"60\" width=\"16\" height=\"60\" class=\"fn\"/><rect x=\"116\" y=\"60\" width=\"16\" height=\"60\" class=\"k1\"/><text x=\"124\" y=\"54\" text-anchor=\"middle\" class=\"tn\">500</text><text x=\"80\" y=\"138\" text-anchor=\"middle\" class=\"tn\">A.P.: +100 each time</text><line x1=\"160\" y1=\"120\" x2=\"285\" y2=\"120\" class=\"k1\"/><rect x=\"170\" y=\"116\" width=\"16\" height=\"4\" class=\"fo\"/><rect x=\"170\" y=\"116\" width=\"16\" height=\"4\" class=\"a\"/><rect x=\"192\" y=\"112\" width=\"16\" height=\"8\" class=\"fo\"/><rect x=\"192\" y=\"112\" width=\"16\" height=\"8\" class=\"a\"/><rect x=\"214\" y=\"104\" width=\"16\" height=\"16\" class=\"fo\"/><rect x=\"214\" y=\"104\" width=\"16\" height=\"16\" class=\"a\"/><rect x=\"236\" y=\"88\" width=\"16\" height=\"32\" class=\"fo\"/><rect x=\"236\" y=\"88\" width=\"16\" height=\"32\" class=\"a\"/><rect x=\"258\" y=\"56\" width=\"16\" height=\"64\" class=\"fo\"/><rect x=\"258\" y=\"56\" width=\"16\" height=\"64\" class=\"a\"/><text x=\"266\" y=\"50\" text-anchor=\"middle\" class=\"to\">16</text><text x=\"225\" y=\"138\" text-anchor=\"middle\" class=\"to\">G.P.: ×2 each time</text><text x=\"150\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Which is ahead at n = 5? At n = 12?</text></svg>",
      "cap": "An A.P. climbs in equal steps; a G.P. climbs in steps that keep growing"
    },
    {
      "type": "why",
      "q": "Why is $0.999\\ldots$ (nines for ever) exactly equal to $1$, and not a tiny bit less?",
      "hint": "Write it as $\\dfrac{9}{10} + \\dfrac{9}{100} + \\dots$ What is the gap between $1$ and the sum of the first $n$ terms?",
      "answer": "It is an infinite G.P. with $a = \\dfrac{9}{10}$ and $r = \\dfrac{1}{10}$, and $|r| \\lt 1$, so its sum is $\\dfrac{9/10}{1 - 1/10} = 1$. The sum of an infinite series means the value its partial sums settle on. After $n$ terms the gap to $1$ is $10^{-n}$, which becomes smaller than any gap you name. A number a tiny bit less than $1$ would need a fixed gap, and there is none.",
      "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"40\" y1=\"35\" x2=\"260\" y2=\"35\" class=\"k\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"40\" class=\"k1\"/><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"40\" class=\"k1\"/><line x1=\"238\" y1=\"29\" x2=\"238\" y2=\"41\" class=\"a\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"260\" y=\"54\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"230\" y=\"54\" text-anchor=\"end\" class=\"to\">0.9</text><line x1=\"240\" y1=\"32\" x2=\"258\" y2=\"32\" class=\"g w3\"/><text x=\"258\" y=\"25\" text-anchor=\"end\" class=\"tg\">gap 0.1</text><line x1=\"238\" y1=\"59\" x2=\"40\" y2=\"78\" class=\"m d\"/><line x1=\"260\" y1=\"59\" x2=\"260\" y2=\"78\" class=\"m d\"/><line x1=\"40\" y1=\"90\" x2=\"260\" y2=\"90\" class=\"k\"/><line x1=\"40\" y1=\"85\" x2=\"40\" y2=\"95\" class=\"k1\"/><line x1=\"260\" y1=\"85\" x2=\"260\" y2=\"95\" class=\"k1\"/><line x1=\"238\" y1=\"84\" x2=\"238\" y2=\"96\" class=\"a\"/><text x=\"40\" y=\"109\" text-anchor=\"middle\" class=\"ts\">0.9</text><text x=\"260\" y=\"109\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"230\" y=\"109\" text-anchor=\"end\" class=\"to\">0.99</text><line x1=\"240\" y1=\"87\" x2=\"258\" y2=\"87\" class=\"g w3\"/><text x=\"258\" y=\"80\" text-anchor=\"end\" class=\"tg\">gap 0.01</text><line x1=\"238\" y1=\"114\" x2=\"40\" y2=\"133\" class=\"m d\"/><line x1=\"260\" y1=\"114\" x2=\"260\" y2=\"133\" class=\"m d\"/><line x1=\"40\" y1=\"145\" x2=\"260\" y2=\"145\" class=\"k\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"150\" class=\"k1\"/><line x1=\"260\" y1=\"140\" x2=\"260\" y2=\"150\" class=\"k1\"/><line x1=\"238\" y1=\"139\" x2=\"238\" y2=\"151\" class=\"a\"/><text x=\"40\" y=\"164\" text-anchor=\"middle\" class=\"ts\">0.99</text><text x=\"260\" y=\"164\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"230\" y=\"164\" text-anchor=\"end\" class=\"to\">0.999</text><line x1=\"240\" y1=\"142\" x2=\"258\" y2=\"142\" class=\"g w3\"/><text x=\"258\" y=\"135\" text-anchor=\"end\" class=\"tg\">gap 0.001</text><text x=\"150\" y=\"186\" text-anchor=\"middle\" class=\"t\">Is there any fixed gap left at the end?</text></svg>",
      "cap": "Zoom in on the last tenth each time"
    },
    {
      "type": "real",
      "q": "Suppose a patient takes a $100$ mg tablet every morning and the body clears half of the medicine in the body each day. Does the amount in the body keep growing for ever? What does it settle at, just after a dose?",
      "hint": "Just after the 1st, 2nd and 3rd doses the amounts are $100$, $100 + 50$, $100 + 50 + 25$. What kind of series is building up?",
      "answer": "Just after the $n$th dose the amount is $100 + 50 + 25 + \\dots$ ($n$ terms), a G.P. with $a = 100$ and $r = \\dfrac12$: $150$, $175$, $187.5$, and so on. Since $|r| \\lt 1$ it does not grow for ever; it settles at $\\dfrac{100}{1 - 1/2} = 200$ mg. This is why doctors talk about a steady level of a medicine. Real bodies clear medicines at different rates, but the G.P. idea is the same.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"25\" y1=\"145\" x2=\"285\" y2=\"145\" class=\"k1\"/><text x=\"25\" y=\"18\" text-anchor=\"start\" class=\"ts\">mg just after the dose</text><rect x=\"40\" y=\"85\" width=\"30\" height=\"60\" class=\"fn\"/><rect x=\"40\" y=\"85\" width=\"30\" height=\"60\" class=\"k1\"/><text x=\"55\" y=\"79\" text-anchor=\"middle\" class=\"tn\">100</text><text x=\"55\" y=\"161\" text-anchor=\"middle\" class=\"ts\">day 1</text><rect x=\"95\" y=\"55\" width=\"30\" height=\"90\" class=\"fn\"/><rect x=\"95\" y=\"55\" width=\"30\" height=\"90\" class=\"k1\"/><text x=\"110\" y=\"49\" text-anchor=\"middle\" class=\"tn\">150</text><text x=\"110\" y=\"161\" text-anchor=\"middle\" class=\"ts\">day 2</text><rect x=\"150\" y=\"40\" width=\"30\" height=\"105\" class=\"fn\"/><rect x=\"150\" y=\"40\" width=\"30\" height=\"105\" class=\"k1\"/><text x=\"165\" y=\"34\" text-anchor=\"middle\" class=\"tn\">175</text><text x=\"165\" y=\"161\" text-anchor=\"middle\" class=\"ts\">day 3</text><rect x=\"205\" y=\"32.5\" width=\"30\" height=\"112.5\" class=\"fn\"/><rect x=\"205\" y=\"32.5\" width=\"30\" height=\"112.5\" class=\"k1\"/><text x=\"220\" y=\"26.5\" text-anchor=\"middle\" class=\"tn\">187.5</text><text x=\"220\" y=\"161\" text-anchor=\"middle\" class=\"ts\">day 4</text><rect x=\"260\" y=\"25\" width=\"30\" height=\"120\" class=\"m d\"/><text x=\"275\" y=\"90\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"275\" y=\"161\" text-anchor=\"middle\" class=\"ts\">later</text></svg>",
      "cap": "Medicine in the body just after each morning dose"
    },
    {
      "type": "flaw",
      "q": "A student is told $S_n = n^2 + 2n + 1$ and writes: $a_n = S_n - S_{n - 1} = 2n + 1$, so the sequence is the A.P. $3, 5, 7, 9, \\dots$ Find the flaw.",
      "hint": "Is $S_{n - 1}$ defined when $n = 1$? Work out $a_1$ directly from $S_1$.",
      "answer": "The rule $a_n = S_n - S_{n - 1}$ only works for $n \\ge 2$. The first term is $a_1 = S_1 = 1 + 2 + 1 = 4$, not $3$. So the sequence is $4, 5, 7, 9, 11, \\dots$, which is not an A.P.: the first gap is $1$ and the others are $2$. The constant term $1$ in $S_n$ is what breaks the pattern at the start.",
      "fig": "<svg viewBox=\"0 0 300 122\"><rect x=\"18\" y=\"14\" width=\"55\" height=\"28\" class=\"fn\"/><rect x=\"18\" y=\"14\" width=\"55\" height=\"28\" class=\"k1\"/><text x=\"45.5\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">n</text><rect x=\"73\" y=\"14\" width=\"70\" height=\"28\" class=\"fn\"/><rect x=\"73\" y=\"14\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"108\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">1</text><rect x=\"143\" y=\"14\" width=\"70\" height=\"28\" class=\"fn\"/><rect x=\"143\" y=\"14\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"178\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">2</text><rect x=\"213\" y=\"14\" width=\"70\" height=\"28\" class=\"fn\"/><rect x=\"213\" y=\"14\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"248\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">3</text><rect x=\"18\" y=\"42\" width=\"55\" height=\"28\" class=\"fn\"/><rect x=\"18\" y=\"42\" width=\"55\" height=\"28\" class=\"k1\"/><text x=\"45.5\" y=\"60.5\" text-anchor=\"middle\" class=\"tn\">Sₙ</text><rect x=\"73\" y=\"42\" width=\"70\" height=\"28\" class=\"fw\"/><rect x=\"73\" y=\"42\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"108\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">4</text><rect x=\"143\" y=\"42\" width=\"70\" height=\"28\" class=\"fw\"/><rect x=\"143\" y=\"42\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"178\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">9</text><rect x=\"213\" y=\"42\" width=\"70\" height=\"28\" class=\"fw\"/><rect x=\"213\" y=\"42\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"248\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">16</text><rect x=\"18\" y=\"70\" width=\"55\" height=\"28\" class=\"fn\"/><rect x=\"18\" y=\"70\" width=\"55\" height=\"28\" class=\"k1\"/><text x=\"45.5\" y=\"88.5\" text-anchor=\"middle\" class=\"tn\">aₙ</text><rect x=\"73\" y=\"70\" width=\"70\" height=\"28\" class=\"fw\"/><rect x=\"73\" y=\"70\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"108\" y=\"88.5\" text-anchor=\"middle\" class=\"to\">?</text><rect x=\"143\" y=\"70\" width=\"70\" height=\"28\" class=\"fw\"/><rect x=\"143\" y=\"70\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"178\" y=\"88.5\" text-anchor=\"middle\" class=\"ts\">9 − 4 = 5</text><rect x=\"213\" y=\"70\" width=\"70\" height=\"28\" class=\"fw\"/><rect x=\"213\" y=\"70\" width=\"70\" height=\"28\" class=\"k1\"/><text x=\"248\" y=\"88.5\" text-anchor=\"middle\" class=\"ts\">16 − 9 = 7</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"ts\">Sₙ = n² + 2n + 1</text></svg>",
      "cap": "The table the student skipped"
    }
  ],
  "worked": [
    {
      "title": "Sum six times the G.M.",
      "level": "Board 3 marks (NCERT Miscellaneous)",
      "q": "The sum of two positive numbers is $6$ times their geometric mean. Show that the numbers are in the ratio $(3 + 2\\sqrt2) : (3 - 2\\sqrt2)$.",
      "hard": "There are two unknowns and only one equation, so it looks impossible. The trick is that a ratio needs only one number, and the square root of $ab$ makes the algebra look messy.",
      "steps": [
        {
          "move": "Read",
          "think": "Two positive numbers $a$ and $b$. Their G.M. is $\\sqrt{ab}$. They only want the ratio $a : b$, not $a$ and $b$ themselves, so one equation may be enough.",
          "write": "Given $a + b = 6\\sqrt{ab}$, with $a, b \\gt 0$. Find $\\dfrac{a}{b}$."
        },
        {
          "move": "Recall",
          "think": "The answer has a plus over a minus, $3 + 2\\sqrt2$ over $3 - 2\\sqrt2$. That shape smells of componendo and dividendo: if $\\dfrac{a + b}{a - b} = \\dfrac{p}{q}$ then $\\dfrac{a}{b} = \\dfrac{p + q}{p - q}$. So I want $a - b$ as well.",
          "write": "Plan: find $\\dfrac{a + b}{a - b}$, then use componendo and dividendo."
        },
        {
          "move": "Do",
          "think": "I know $(a - b)^2 = (a + b)^2 - 4ab$. Put $a + b = 6\\sqrt{ab}$.",
          "write": "$(a - b)^2 = 36ab - 4ab = 32ab \\Rightarrow a - b = 4\\sqrt2\\,\\sqrt{ab}$ (taking $a \\gt b$)",
          "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"90\" y=\"20\" width=\"90\" height=\"30\" class=\"fn\"/><rect x=\"90\" y=\"20\" width=\"90\" height=\"30\" class=\"k1\"/><rect x=\"180\" y=\"20\" width=\"30\" height=\"90\" class=\"fn\"/><rect x=\"180\" y=\"20\" width=\"30\" height=\"90\" class=\"k1\"/><rect x=\"120\" y=\"110\" width=\"90\" height=\"30\" class=\"fn\"/><rect x=\"120\" y=\"110\" width=\"90\" height=\"30\" class=\"k1\"/><rect x=\"90\" y=\"50\" width=\"30\" height=\"90\" class=\"fn\"/><rect x=\"90\" y=\"50\" width=\"30\" height=\"90\" class=\"k1\"/><rect x=\"120\" y=\"50\" width=\"60\" height=\"60\" class=\"fo\"/><rect x=\"120\" y=\"50\" width=\"60\" height=\"60\" class=\"a\"/><rect x=\"90\" y=\"20\" width=\"120\" height=\"120\" class=\"k\"/><text x=\"135\" y=\"39\" text-anchor=\"middle\" class=\"tn\">ab</text><text x=\"195\" y=\"69\" text-anchor=\"middle\" class=\"tn\">ab</text><text x=\"165\" y=\"129\" text-anchor=\"middle\" class=\"tn\">ab</text><text x=\"105\" y=\"99\" text-anchor=\"middle\" class=\"tn\">ab</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"to\">(a − b)²</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">side a + b</text><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"t\">(a + b)² = 4ab + (a − b)²</text></svg>",
          "cap": "Four a × b rectangles and the middle square fill the big square"
        },
        {
          "move": "Do",
          "think": "Now divide: the $\\sqrt{ab}$ cancels. That is the moment the second unknown disappears.",
          "write": "$\\dfrac{a + b}{a - b} = \\dfrac{6\\sqrt{ab}}{4\\sqrt2\\,\\sqrt{ab}} = \\dfrac{3}{2\\sqrt2} \\Rightarrow \\dfrac{a}{b} = \\dfrac{3 + 2\\sqrt2}{3 - 2\\sqrt2}$"
        },
        {
          "move": "Check",
          "think": "Take $b = 1$ and $a = \\dfrac{3 + 2\\sqrt2}{3 - 2\\sqrt2}$. Multiply top and bottom by $3 + 2\\sqrt2$: the bottom is $9 - 8 = 1$, so $a = (3 + 2\\sqrt2)^2 = 17 + 12\\sqrt2 \\approx 33.97$. Then $a + b \\approx 34.97$ and $6\\sqrt{ab} \\approx 6 \\times 5.83 = 34.97$. It matches.",
          "write": "$a + b \\approx 34.97 = 6\\sqrt{ab}$ ✓"
        }
      ],
      "answer": "$a : b = (3 + 2\\sqrt2) : (3 - 2\\sqrt2)$, which is also $(17 + 12\\sqrt2) : 1$. (Taking $b \\gt a$ just reverses the ratio.)",
      "carry": "When only a ratio is asked, look for a way to make one unknown cancel. Here $(a - b)^2 = (a + b)^2 - 4ab$ turned a sum and a product into a difference, and dividing removed $\\sqrt{ab}$.",
      "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M50 130 A100 100 0 0 1 250 130\" class=\"k\"/><line x1=\"45\" y1=\"130\" x2=\"255\" y2=\"130\" class=\"k\"/><line x1=\"150\" y1=\"130\" x2=\"150\" y2=\"30\" class=\"a\"/><text x=\"144\" y=\"85\" text-anchor=\"end\" class=\"to\">A</text><line x1=\"244.3\" y1=\"130\" x2=\"244.3\" y2=\"96.7\" class=\"k\"/><text x=\"238\" y=\"118\" text-anchor=\"end\" class=\"tn\">G</text><circle cx=\"150\" cy=\"130\" r=\"3\" class=\"dot\"/><text x=\"147\" y=\"146\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"250\" y=\"146\" text-anchor=\"middle\" class=\"tn\">b</text><line x1=\"50\" y1=\"138\" x2=\"242\" y2=\"138\" class=\"m\"/><text x=\"8\" y=\"20\" text-anchor=\"start\" class=\"tn\">a + b = 6G</text><text x=\"8\" y=\"36\" text-anchor=\"start\" class=\"ts\">so A = 3G</text></svg>",
      "cap": "A = 3G: the radius is three times the half-chord"
    },
    {
      "title": "An infinite G.P. from two sums",
      "level": "JEE Main",
      "q": "The sum of an infinite G.P. is $3$, and the sum of the squares of its terms is $\\dfrac92$. Find the G.P.",
      "hard": "Two infinite series, two unknowns, and the second series looks new. Many students expand and get lost in fractions instead of seeing the second series as a G.P. too.",
      "steps": [
        {
          "move": "Read",
          "think": "Unknowns $a$ and $r$. A sum to infinity exists, so $|r| \\lt 1$. The squares are $a^2, a^2r^2, a^2r^4, \\dots$: that is also a G.P., with first term $a^2$ and ratio $r^2$.",
          "write": "$\\dfrac{a}{1 - r} = 3$ and $\\dfrac{a^2}{1 - r^2} = \\dfrac92$, with $|r| \\lt 1$."
        },
        {
          "move": "Idea",
          "think": "$1 - r^2 = (1 - r)(1 + r)$. If I divide the second equation by the first, $a$ loses a power and $1 - r$ cancels. Much better than substituting.",
          "write": "$\\dfrac{a^2}{(1 - r)(1 + r)} \\div \\dfrac{a}{1 - r} = \\dfrac{a}{1 + r} = \\dfrac{9/2}{3} = \\dfrac32$"
        },
        {
          "move": "Do",
          "think": "Now I have two simple equations: $a = 3(1 - r)$ and $a = \\dfrac32(1 + r)$. Equate them.",
          "write": "$3 - 3r = \\dfrac32 + \\dfrac32 r \\Rightarrow \\dfrac32 = \\dfrac92 r \\Rightarrow r = \\dfrac13,\\ a = 3\\left(1 - \\dfrac13\\right) = 2$"
        },
        {
          "move": "Check",
          "think": "$|r| = \\dfrac13 \\lt 1$, good. Sum: $\\dfrac{2}{2/3} = 3$. Squares: $\\dfrac{4}{1 - 1/9} = \\dfrac{4 \\times 9}{8} = \\dfrac92$. Both match.",
          "write": "$\\dfrac{2}{1 - \\frac13} = 3$ ✓, $\\dfrac{4}{1 - \\frac19} = \\dfrac92$ ✓",
          "fig": "<svg viewBox=\"0 0 300 95\"><rect x=\"40\" y=\"30\" width=\"140\" height=\"26\" class=\"fo\"/><rect x=\"40\" y=\"30\" width=\"140\" height=\"26\" class=\"a\"/><rect x=\"180\" y=\"30\" width=\"46.7\" height=\"26\" class=\"fn\"/><rect x=\"180\" y=\"30\" width=\"46.7\" height=\"26\" class=\"k1\"/><rect x=\"226.7\" y=\"30\" width=\"15.6\" height=\"26\" class=\"fo\"/><rect x=\"226.7\" y=\"30\" width=\"15.6\" height=\"26\" class=\"a\"/><rect x=\"242.3\" y=\"30\" width=\"5.2\" height=\"26\" class=\"fn\"/><rect x=\"242.3\" y=\"30\" width=\"5.2\" height=\"26\" class=\"k1\"/><line x1=\"250\" y1=\"18\" x2=\"250\" y2=\"70\" class=\"g d\"/><text x=\"250\" y=\"84\" text-anchor=\"middle\" class=\"tg\">3</text><text x=\"110\" y=\"74\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"203\" y=\"74\" text-anchor=\"middle\" class=\"tn\">2/3</text><text x=\"231\" y=\"22\" text-anchor=\"middle\" class=\"ts\">2/9</text></svg>",
          "cap": "The pieces 2, 2/3, 2/9, … add up towards 3"
        }
      ],
      "answer": "The G.P. is $2, \\dfrac23, \\dfrac29, \\dfrac{2}{27}, \\dots$ ($a = 2$, $r = \\dfrac13$).",
      "carry": "Squaring, cubing or multiplying the terms of a G.P. gives another G.P. When you have two equations of the same shape, divide them so that common factors cancel.",
      "fig": "<svg viewBox=\"0 0 300 130\"><text x=\"8\" y=\"55\" text-anchor=\"start\" class=\"ts\">terms</text><rect x=\"72\" y=\"36\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"72\" y=\"36\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"95\" y=\"54.5\" text-anchor=\"middle\" class=\"tn\">a</text><polyline points=\"119,36 120.1,33.9 121.1,32.1 122.2,30.5 123.3,29.3 124.3,28.3 125.4,27.6 126.4,27.1 127.5,27 128.6,27.1 129.6,27.6 130.7,28.3 131.8,29.3 132.8,30.5 133.9,32.1 134.9,33.9 136,36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"127.5\" y=\"20\" text-anchor=\"middle\" class=\"to\">×r</text><rect x=\"137\" y=\"36\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"137\" y=\"36\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"160\" y=\"54.5\" text-anchor=\"middle\" class=\"tn\">ar</text><polyline points=\"184,36 185.1,33.9 186.1,32.1 187.2,30.5 188.3,29.3 189.3,28.3 190.4,27.6 191.4,27.1 192.5,27 193.6,27.1 194.6,27.6 195.7,28.3 196.8,29.3 197.8,30.5 198.9,32.1 199.9,33.9 201,36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"192.5\" y=\"20\" text-anchor=\"middle\" class=\"to\">×r</text><rect x=\"202\" y=\"36\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"202\" y=\"36\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"225\" y=\"54.5\" text-anchor=\"middle\" class=\"tn\">ar²</text><text x=\"270\" y=\"55\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"8\" y=\"112\" text-anchor=\"start\" class=\"ts\">squares</text><rect x=\"72\" y=\"93\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"72\" y=\"93\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"95\" y=\"111.5\" text-anchor=\"middle\" class=\"tn\">a²</text><polyline points=\"119,93 120.1,90.9 121.1,89.1 122.2,87.5 123.3,86.3 124.3,85.3 125.4,84.6 126.4,84.1 127.5,84 128.6,84.1 129.6,84.6 130.7,85.3 131.8,86.3 132.8,87.5 133.9,89.1 134.9,90.9 136,93\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"127.5\" y=\"77\" text-anchor=\"middle\" class=\"to\">×r²</text><rect x=\"137\" y=\"93\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"137\" y=\"93\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"160\" y=\"111.5\" text-anchor=\"middle\" class=\"tn\">a²r²</text><polyline points=\"184,93 185.1,90.9 186.1,89.1 187.2,87.5 188.3,86.3 189.3,85.3 190.4,84.6 191.4,84.1 192.5,84 193.6,84.1 194.6,84.6 195.7,85.3 196.8,86.3 197.8,87.5 198.9,89.1 199.9,90.9 201,93\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"192.5\" y=\"77\" text-anchor=\"middle\" class=\"to\">×r²</text><rect x=\"202\" y=\"93\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"202\" y=\"93\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"225\" y=\"111.5\" text-anchor=\"middle\" class=\"tn\">a²r⁴</text><text x=\"270\" y=\"112\" text-anchor=\"middle\" class=\"t\">…</text></svg>",
      "cap": "Squaring every term gives another G.P."
    },
    {
      "title": "A series that is almost a G.P.",
      "level": "Board 4 marks (NCERT exercise)",
      "q": "Find the sum to $n$ terms of $0.6 + 0.66 + 0.666 + \\dots$",
      "hard": "The terms do not have a common ratio: $\\dfrac{0.66}{0.6} = 1.1$ but $\\dfrac{0.666}{0.66} \\approx 1.009$. You must rewrite the series before any formula works.",
      "steps": [
        {
          "move": "Read",
          "think": "Check the ratio first. $1.1$, then about $1.009$: not a G.P. Check differences: $0.06$, then $0.006$: not an A.P. either. But the differences shrink by $\\dfrac{1}{10}$, which hints that a G.P. is hidden inside.",
          "write": "Not an A.P., not a G.P. as written."
        },
        {
          "move": "Idea",
          "think": "Each term is $6$ times something like $0.1$, $0.11$, $0.111$. Even better, $0.9, 0.99, 0.999$ are $1 - 0.1$, $1 - 0.01$, $1 - 0.001$. So take out $\\dfrac69$.",
          "write": "$S_n = \\dfrac69\\left[0.9 + 0.99 + 0.999 + \\dots\\right] = \\dfrac23\\left[(1 - 10^{-1}) + (1 - 10^{-2}) + \\dots + (1 - 10^{-n})\\right]$",
          "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"50\" y=\"15\" width=\"150\" height=\"20\" class=\"k1\"/><rect x=\"50\" y=\"15\" width=\"135\" height=\"20\" class=\"fo\"/><rect x=\"185\" y=\"15\" width=\"15\" height=\"20\" class=\"pos\"/><text x=\"44\" y=\"29\" text-anchor=\"end\" class=\"tn\">0.9</text><text x=\"208\" y=\"29\" text-anchor=\"start\" class=\"to\">1 − 0.1</text><rect x=\"50\" y=\"45\" width=\"150\" height=\"20\" class=\"k1\"/><rect x=\"50\" y=\"45\" width=\"148.5\" height=\"20\" class=\"fo\"/><rect x=\"198.5\" y=\"45\" width=\"1.5\" height=\"20\" class=\"pos\"/><text x=\"44\" y=\"59\" text-anchor=\"end\" class=\"tn\">0.99</text><text x=\"208\" y=\"59\" text-anchor=\"start\" class=\"to\">1 − 0.01</text><rect x=\"50\" y=\"75\" width=\"150\" height=\"20\" class=\"k1\"/><rect x=\"50\" y=\"75\" width=\"149.9\" height=\"20\" class=\"fo\"/><rect x=\"199.9\" y=\"75\" width=\"0.2\" height=\"20\" class=\"pos\"/><text x=\"44\" y=\"89\" text-anchor=\"end\" class=\"tn\">0.999</text><text x=\"208\" y=\"89\" text-anchor=\"start\" class=\"to\">1 − 0.001</text><text x=\"125\" y=\"107\" text-anchor=\"middle\" class=\"ts\">bar length 1</text></svg>",
          "cap": "Each 0.99…9 is 1 minus a small power of 10"
        },
        {
          "move": "Do",
          "think": "Split the bracket: $n$ ones, minus a G.P. with first term $\\dfrac{1}{10}$ and ratio $\\dfrac{1}{10}$.",
          "write": "$S_n = \\dfrac23\\left[n - \\dfrac{\\frac{1}{10}\\left(1 - 10^{-n}\\right)}{1 - \\frac{1}{10}}\\right] = \\dfrac23\\left[n - \\dfrac19\\left(1 - 10^{-n}\\right)\\right]$"
        },
        {
          "move": "Do",
          "think": "Tidy it up.",
          "write": "$S_n = \\dfrac{2n}{3} - \\dfrac{2}{27}\\left(1 - 10^{-n}\\right)$"
        },
        {
          "move": "Check",
          "think": "$n = 1$: $\\dfrac23 - \\dfrac{2}{27} \\times 0.9 = 0.6667 - 0.0667 = 0.6$ ✓. $n = 2$: $\\dfrac43 - \\dfrac{2}{27} \\times 0.99 = 1.3333 - 0.0733 = 1.26 = 0.6 + 0.66$ ✓.",
          "write": "$S_1 = 0.6$ ✓, $S_2 = 1.26$ ✓"
        }
      ],
      "answer": "$S_n = \\dfrac{2n}{3} - \\dfrac{2}{27}\\left(1 - \\dfrac{1}{10^n}\\right)$",
      "carry": "If the ratio is not constant but the differences shrink by a fixed factor, write each term as a constant minus a G.P. term. Always test the final formula with $n = 1$ and $n = 2$.",
      "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"30\" y=\"51\" width=\"60\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"30\" y=\"51\" width=\"60\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"60\" y=\"69.5\" text-anchor=\"middle\" class=\"tn\">0.6</text><rect x=\"120\" y=\"51\" width=\"60\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"120\" y=\"51\" width=\"60\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"150\" y=\"69.5\" text-anchor=\"middle\" class=\"tn\">0.66</text><rect x=\"210\" y=\"51\" width=\"60\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"210\" y=\"51\" width=\"60\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"240\" y=\"69.5\" text-anchor=\"middle\" class=\"tn\">0.666</text><polyline points=\"91,51 92.8,48.9 94.5,47.1 96.3,45.5 98,44.3 99.8,43.3 101.5,42.6 103.3,42.1 105,42 106.8,42.1 108.5,42.6 110.3,43.3 112,44.3 113.8,45.5 115.5,47.1 117.3,48.9 119,51\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"105\" y=\"31\" text-anchor=\"middle\" class=\"tr\">×1.1</text><polyline points=\"181,51 182.8,48.9 184.5,47.1 186.3,45.5 188,44.3 189.8,43.3 191.5,42.6 193.3,42.1 195,42 196.8,42.1 198.5,42.6 200.3,43.3 202,44.3 203.8,45.5 205.5,47.1 207.3,48.9 209,51\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"195\" y=\"31\" text-anchor=\"middle\" class=\"tr\">×1.009…</text><polyline points=\"91,79 92.8,81.1 94.5,82.9 96.3,84.5 98,85.8 99.8,86.7 101.5,87.4 103.3,87.9 105,88 106.8,87.9 108.5,87.4 110.3,86.7 112,85.8 113.8,84.5 115.5,82.9 117.3,81.1 119,79\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"105\" y=\"112\" text-anchor=\"middle\" class=\"ts\">+0.06</text><polyline points=\"181,79 182.8,81.1 184.5,82.9 186.3,84.5 188,85.8 189.8,86.7 191.5,87.4 193.3,87.9 195,88 196.8,87.9 198.5,87.4 200.3,86.7 202,85.8 203.8,84.5 205.5,82.9 207.3,81.1 209,79\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"195\" y=\"112\" text-anchor=\"middle\" class=\"ts\">+0.006</text></svg>",
      "cap": "The ratio changes, so this is not a G.P. as written"
    }
  ],
  "stuck": [
    {
      "move": "List the first few terms in a table",
      "how": "When a rule is given in symbols, put in n = 1, 2, 3 and look at actual numbers. Patterns you cannot see in letters jump out of numbers.",
      "eg": "For $S_n = n^2 + 2n$: $S_1 = 3$, $S_2 = 8$, $S_3 = 15$, so the terms are $3, 5, 7$: an A.P. with $d = 2$.",
      "fig": "<svg viewBox=\"0 0 280 124\"><rect x=\"30\" y=\"10\" width=\"55\" height=\"26\" class=\"fn\"/><rect x=\"30\" y=\"10\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"57.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">n</text><rect x=\"85\" y=\"10\" width=\"55\" height=\"26\" class=\"fn\"/><rect x=\"85\" y=\"10\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"112.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">1</text><rect x=\"140\" y=\"10\" width=\"55\" height=\"26\" class=\"fn\"/><rect x=\"140\" y=\"10\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"167.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">2</text><rect x=\"195\" y=\"10\" width=\"55\" height=\"26\" class=\"fn\"/><rect x=\"195\" y=\"10\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"222.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">3</text><rect x=\"30\" y=\"36\" width=\"55\" height=\"26\" class=\"fn\"/><rect x=\"30\" y=\"36\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"57.5\" y=\"53.5\" text-anchor=\"middle\" class=\"tn\">Sₙ</text><rect x=\"85\" y=\"36\" width=\"55\" height=\"26\" class=\"fw\"/><rect x=\"85\" y=\"36\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"112.5\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">3</text><rect x=\"140\" y=\"36\" width=\"55\" height=\"26\" class=\"fw\"/><rect x=\"140\" y=\"36\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"167.5\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">8</text><rect x=\"195\" y=\"36\" width=\"55\" height=\"26\" class=\"fw\"/><rect x=\"195\" y=\"36\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"222.5\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">15</text><rect x=\"30\" y=\"62\" width=\"55\" height=\"26\" class=\"fn\"/><rect x=\"30\" y=\"62\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"57.5\" y=\"79.5\" text-anchor=\"middle\" class=\"tn\">aₙ</text><rect x=\"85\" y=\"62\" width=\"55\" height=\"26\" class=\"fw\"/><rect x=\"85\" y=\"62\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"112.5\" y=\"79.5\" text-anchor=\"middle\" class=\"to\">3</text><rect x=\"140\" y=\"62\" width=\"55\" height=\"26\" class=\"fw\"/><rect x=\"140\" y=\"62\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"167.5\" y=\"79.5\" text-anchor=\"middle\" class=\"to\">5</text><rect x=\"195\" y=\"62\" width=\"55\" height=\"26\" class=\"fw\"/><rect x=\"195\" y=\"62\" width=\"55\" height=\"26\" class=\"k1\"/><text x=\"222.5\" y=\"79.5\" text-anchor=\"middle\" class=\"to\">7</text><polyline points=\"145,92 148.1,93.9 151.3,95.5 154.4,96.9 157.5,98 160.6,98.9 163.8,99.5 166.9,99.9 170,100 173.1,99.9 176.3,99.5 179.4,98.9 182.5,98 185.6,96.9 188.8,95.5 191.9,93.9 195,92\" class=\"g\" marker-end=\"url(#ag)\"/><polyline points=\"200,92 203.1,93.9 206.3,95.5 209.4,96.9 212.5,98 215.6,98.9 218.8,99.5 221.9,99.9 225,100 228.1,99.9 231.3,99.5 234.4,98.9 237.5,98 240.6,96.9 243.8,95.5 246.9,93.9 250,92\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"170\" y=\"118\" text-anchor=\"middle\" class=\"tg\">+2</text><text x=\"225\" y=\"118\" text-anchor=\"middle\" class=\"tg\">+2</text></svg>",
      "cap": "Numbers show what the letters hide"
    },
    {
      "move": "Divide neighbours, not just subtract",
      "how": "If the differences are not equal, try the ratios. A G.P. hides behind growing differences.",
      "eg": "$2, 6, 18, 54$: the differences $4, 12, 36$ change, but every ratio is $3$, so it is a G.P. and the 8th term is $2 \\times 3^7 = 4374$.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"22\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"22\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"45\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">2</text><polyline points=\"69,46 70.4,43.9 71.8,42.1 73.1,40.5 74.5,39.3 75.9,38.3 77.3,37.6 78.6,37.1 80,37 81.4,37.1 82.8,37.6 84.1,38.3 85.5,39.3 86.9,40.5 88.3,42.1 89.6,43.9 91,46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"30\" text-anchor=\"middle\" class=\"to\">×3</text><rect x=\"92\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"92\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"115\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">6</text><polyline points=\"139,46 140.4,43.9 141.8,42.1 143.1,40.5 144.5,39.3 145.9,38.3 147.3,37.6 148.6,37.1 150,37 151.4,37.1 152.8,37.6 154.1,38.3 155.5,39.3 156.9,40.5 158.3,42.1 159.6,43.9 161,46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"to\">×3</text><rect x=\"162\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"162\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"185\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">18</text><polyline points=\"209,46 210.4,43.9 211.8,42.1 213.1,40.5 214.5,39.3 215.9,38.3 217.3,37.6 218.6,37.1 220,37 221.4,37.1 222.8,37.6 224.1,38.3 225.5,39.3 226.9,40.5 228.3,42.1 229.6,43.9 231,46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"to\">×3</text><rect x=\"232\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"fn\"/><rect x=\"232\" y=\"46\" width=\"46\" height=\"28\" rx=\"5\" class=\"k1\"/><text x=\"255\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">54</text><polyline points=\"70,74 71.3,75.9 72.5,77.5 73.8,78.9 75,80 76.3,80.9 77.5,81.5 78.8,81.9 80,82 81.3,81.9 82.5,81.5 83.8,80.9 85,80 86.3,78.9 87.5,77.5 88.8,75.9 90,74\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"80\" y=\"102\" text-anchor=\"middle\" class=\"ts\">+4</text><polyline points=\"140,74 141.3,75.9 142.5,77.5 143.8,78.9 145,80 146.3,80.9 147.5,81.5 148.8,81.9 150,82 151.3,81.9 152.5,81.5 153.8,80.9 155,80 156.3,78.9 157.5,77.5 158.8,75.9 160,74\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"ts\">+12</text><polyline points=\"210,74 211.3,75.9 212.5,77.5 213.8,78.9 215,80 216.3,80.9 217.5,81.5 218.8,81.9 220,82 221.3,81.9 222.5,81.5 223.8,80.9 225,80 226.3,78.9 227.5,77.5 228.8,75.9 230,74\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"220\" y=\"102\" text-anchor=\"middle\" class=\"ts\">+36</text></svg>",
      "cap": "Differences change; the ratio stays 3"
    },
    {
      "move": "Use symmetry when choosing unknowns",
      "how": "Choose unknown terms placed evenly around a middle term, so that a sum or a product loses a variable at once.",
      "eg": "Three numbers in G.P. with product $1$: take $\\dfrac{a}{r}, a, ar$. The product is $a^3 = 1$, so $a = 1$ straight away.",
      "fig": "<svg viewBox=\"0 0 280 105\"><line x1=\"25\" y1=\"55\" x2=\"255\" y2=\"55\" class=\"k1\"/><circle cx=\"60\" cy=\"55\" r=\"5\" class=\"ink\"/><circle cx=\"140\" cy=\"55\" r=\"6\" class=\"dot\"/><circle cx=\"220\" cy=\"55\" r=\"5\" class=\"ink\"/><text x=\"60\" y=\"78\" text-anchor=\"middle\" class=\"tn\">a ÷ r</text><text x=\"140\" y=\"78\" text-anchor=\"middle\" class=\"to\">a</text><text x=\"220\" y=\"78\" text-anchor=\"middle\" class=\"tn\">a × r</text><polyline points=\"133,46 128.9,43.2 124.9,40.8 120.8,38.7 116.8,37 112.7,35.7 108.6,34.8 104.6,34.2 100.5,34 96.4,34.2 92.4,34.8 88.3,35.7 84.3,37 80.2,38.7 76.1,40.8 72.1,43.2 68,46\" class=\"k1\" marker-end=\"url(#ar)\"/><polyline points=\"147,46 151.1,43.2 155.1,40.8 159.2,38.7 163.3,37 167.3,35.7 171.4,34.8 175.4,34.2 179.5,34 183.6,34.2 187.6,34.8 191.7,35.7 195.8,37 199.8,38.7 203.9,40.8 207.9,43.2 212,46\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"100\" y=\"26\" text-anchor=\"middle\" class=\"ts\">÷r</text><text x=\"180\" y=\"26\" text-anchor=\"middle\" class=\"ts\">×r</text><text x=\"140\" y=\"100\" text-anchor=\"middle\" class=\"tg\">product = a³: the r cancels</text></svg>",
      "cap": "Unknown terms placed evenly around the middle one"
    },
    {
      "move": "Test with n = 1 and n = 2",
      "how": "Any formula for a term or a sum must give the right answer for the first one or two terms. A quick test catches most slips.",
      "eg": "Is $7 + 77 + \\dots = \\dfrac{7}{81}(10^{n + 1} - 10 - 9n)$? For $n = 2$: $\\dfrac{7}{81}(1000 - 10 - 18) = 84 = 7 + 77$ ✓.",
      "fig": "<svg viewBox=\"0 0 290 92\"><rect x=\"10\" y=\"22\" width=\"150\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"10\" y=\"22\" width=\"150\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"85\" y=\"41\" text-anchor=\"middle\" class=\"tn\">(7/81)(10³ − 10 − 18)</text><text x=\"85\" y=\"56\" text-anchor=\"middle\" class=\"ts\">formula, n = 2</text><line x1=\"164\" y1=\"44\" x2=\"186\" y2=\"44\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"190\" y=\"22\" width=\"90\" height=\"44\" rx=\"6\" class=\"fg\"/><rect x=\"190\" y=\"22\" width=\"90\" height=\"44\" rx=\"6\" class=\"g\"/><text x=\"235\" y=\"41\" text-anchor=\"middle\" class=\"tg\">84</text><text x=\"235\" y=\"56\" text-anchor=\"middle\" class=\"ts\">7 + 77 = 84 ✓</text></svg>",
      "cap": "Put n = 2 into the formula and add the two terms by hand"
    },
    {
      "move": "Borrow the multiply-by-r trick",
      "how": "If you forget the sum formula, rebuild it: write S, write r times S shifted one place, and subtract. Almost everything cancels.",
      "eg": "$S = 1 + 2 + 4 + \\dots + 2^9$ and $2S = 2 + 4 + \\dots + 2^{10}$, so $S = 2^{10} - 1 = 1023$.",
      "fig": "<svg viewBox=\"0 0 300 125\"><text x=\"40\" y=\"35\" text-anchor=\"end\" class=\"tn\">S =</text><text x=\"65\" y=\"35\" text-anchor=\"middle\" class=\"to\">1</text><text x=\"100\" y=\"35\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"135\" y=\"35\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"170\" y=\"35\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"205\" y=\"35\" text-anchor=\"middle\" class=\"t\">2⁹</text><text x=\"40\" y=\"80\" text-anchor=\"end\" class=\"tn\">2S =</text><text x=\"100\" y=\"80\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"135\" y=\"80\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"170\" y=\"80\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"205\" y=\"80\" text-anchor=\"middle\" class=\"t\">2⁹</text><text x=\"240\" y=\"80\" text-anchor=\"middle\" class=\"to\">2¹⁰</text><line x1=\"100\" y1=\"42\" x2=\"100\" y2=\"66\" class=\"m d\"/><line x1=\"135\" y1=\"42\" x2=\"135\" y2=\"66\" class=\"m d\"/><line x1=\"205\" y1=\"42\" x2=\"205\" y2=\"66\" class=\"m d\"/><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"tg\">2S − S = 2¹⁰ − 1 = 1023</text></svg>",
      "cap": "Shift r × S one place and subtract: the middle cancels"
    },
    {
      "move": "Draw a picture of the sum",
      "how": "A sum of shrinking pieces can be drawn as parts of a square or a line. The picture shows whether the total settles and where.",
      "eg": "$\\dfrac12 + \\dfrac14 + \\dfrac18 + \\dots$: cut a unit square in half, then the rest in half again. The pieces fill the square, so the sum is $1$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"90\" y=\"15\" width=\"60\" height=\"120\" class=\"fo\"/><rect x=\"90\" y=\"15\" width=\"60\" height=\"120\" class=\"k1\"/><rect x=\"150\" y=\"15\" width=\"60\" height=\"60\" class=\"fn\"/><rect x=\"150\" y=\"15\" width=\"60\" height=\"60\" class=\"k1\"/><rect x=\"150\" y=\"75\" width=\"30\" height=\"60\" class=\"fo\"/><rect x=\"150\" y=\"75\" width=\"30\" height=\"60\" class=\"k1\"/><rect x=\"180\" y=\"75\" width=\"30\" height=\"30\" class=\"fn\"/><rect x=\"180\" y=\"75\" width=\"30\" height=\"30\" class=\"k1\"/><rect x=\"180\" y=\"105\" width=\"15\" height=\"30\" class=\"fo\"/><rect x=\"180\" y=\"105\" width=\"15\" height=\"30\" class=\"k1\"/><rect x=\"195\" y=\"105\" width=\"15\" height=\"15\" class=\"fn\"/><rect x=\"195\" y=\"105\" width=\"15\" height=\"15\" class=\"k1\"/><rect x=\"90\" y=\"15\" width=\"120\" height=\"120\" class=\"k\"/><text x=\"120\" y=\"80\" text-anchor=\"middle\" class=\"to\">½</text><text x=\"180\" y=\"50\" text-anchor=\"middle\" class=\"tn\">¼</text><text x=\"165\" y=\"110\" text-anchor=\"middle\" class=\"to\">⅛</text><text x=\"195\" y=\"94\" text-anchor=\"middle\" class=\"ts\">1/16</text><text x=\"232\" y=\"80\" text-anchor=\"start\" class=\"tn\">area 1</text></svg>",
      "cap": "Half, then a quarter, then an eighth, … fill the square"
    }
  ],
  "checks": [
    "Find $r$ by dividing a term by the one before it, and check it with two pairs. If $r = 1$, use $S_n = na$.",
    "Write “since $|r| \\lt 1$” before using $S_\\infty = \\dfrac{a}{1 - r}$; a sum of positive terms can never come out negative.",
    "For $n$ means between two numbers there are $n + 1$ steps; check that your last mean steps exactly onto the end number.",
    "A.M. ≥ G.M. only for positive numbers. For two different positive numbers the G.M. must come out strictly smaller."
  ],
  "life": {
    "examples": [
      {
        "title": "Terms of a G.P.",
        "q": "₹10,000 is kept in a fixed deposit at 8% per year, compounded yearly. Show that the amounts at the end of the years form a G.P., and find the amount after 3 years.",
        "life": "In a bank fixed deposit with yearly compounding, each year's interest is added to the deposit, and the next year's interest is paid on that bigger amount: interest on interest.",
        "solve": "The real thing says: every year the amount is multiplied by the same number, so expect a G.P. Prove it: the amount after $n$ years is $10000(1.08)^n$, so each amount divided by the one before is $1.08$, the same every year. The amounts $10000, 10800, 11664, 12597.12$ form a G.P. with $a = 10000$ and $r = 1.08$, and after 3 years the amount is $10000 \\times 1.08^3$ = ₹12,597.12.",
        "cap": "Each year the amount is multiplied by 1.08",
        "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"6\" y1=\"145\" x2=\"294\" y2=\"145\" class=\"k1\"/><rect x=\"10\" y=\"55\" width=\"68\" height=\"90\" class=\"fn\"/><rect x=\"10\" y=\"55\" width=\"68\" height=\"90\" class=\"k1\"/><text x=\"44\" y=\"161\" text-anchor=\"middle\" class=\"ts\">start</text><text x=\"44\" y=\"104\" text-anchor=\"middle\" class=\"tn\">10000</text><rect x=\"81\" y=\"47.8\" width=\"68\" height=\"97.2\" class=\"fo\"/><rect x=\"81\" y=\"47.8\" width=\"68\" height=\"97.2\" class=\"a\"/><text x=\"115\" y=\"161\" text-anchor=\"middle\" class=\"ts\">year 1</text><text x=\"115\" y=\"100.4\" text-anchor=\"middle\" class=\"to\">10800</text><rect x=\"152\" y=\"40\" width=\"68\" height=\"105\" class=\"fo\"/><rect x=\"152\" y=\"40\" width=\"68\" height=\"105\" class=\"a\"/><text x=\"186\" y=\"161\" text-anchor=\"middle\" class=\"ts\">year 2</text><text x=\"186\" y=\"96.5\" text-anchor=\"middle\" class=\"to\">11664</text><rect x=\"223\" y=\"31.6\" width=\"68\" height=\"113.4\" class=\"fo\"/><rect x=\"223\" y=\"31.6\" width=\"68\" height=\"113.4\" class=\"a\"/><text x=\"257\" y=\"161\" text-anchor=\"middle\" class=\"ts\">year 3</text><text x=\"257\" y=\"92.3\" text-anchor=\"middle\" class=\"to\">12597.12</text><polyline points=\"50,51 52.5,48.2 54.9,45.6 57.4,43.3 59.8,41.1 62.3,39.2 64.8,37.5 67.2,36 69.7,34.7 72.1,33.7 74.6,32.8 77,32.2 79.5,31.8 82,31.6 84.4,31.6 86.9,31.9 89.3,32.3 91.8,33 94.3,33.9 96.7,35 99.2,36.3 101.6,37.9 104.1,39.6 106.5,41.6 109,43.8\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"79.5\" y=\"25.8\" text-anchor=\"middle\" class=\"to\">×1.08</text><polyline points=\"121,43.8 123.5,40.9 125.9,38.3 128.4,35.9 130.8,33.7 133.3,31.7 135.8,29.9 138.2,28.4 140.7,27.1 143.1,26 145.6,25.1 148,24.5 150.5,24 153,23.8 155.4,23.8 157.9,24 160.3,24.5 162.8,25.2 165.3,26.1 167.7,27.2 170.2,28.5 172.6,30 175.1,31.8 177.5,33.8 180,36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150.5\" y=\"18\" text-anchor=\"middle\" class=\"to\">×1.08</text><polyline points=\"192,36 194.5,33.1 196.9,30.4 199.4,27.9 201.8,25.6 204.3,23.6 206.8,21.8 209.2,20.2 211.7,18.8 214.1,17.7 216.6,16.8 219,16.1 221.5,15.6 224,15.4 226.4,15.4 228.9,15.6 231.3,16 233.8,16.7 236.3,17.6 238.7,18.7 241.2,20 243.6,21.6 246.1,23.4 248.5,25.4 251,27.6\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"221.5\" y=\"9.6\" text-anchor=\"middle\" class=\"to\">×1.08</text><text x=\"4\" y=\"161\" text-anchor=\"start\" class=\"ts\">₹</text></svg>"
      },
      {
        "title": "Sum of an infinite G.P.",
        "q": "A ball is dropped from a height of 9 m. Each time it hits the floor it rises to $\\dfrac23$ of the height it fell from. Find the total distance it travels before it comes to rest.",
        "life": "A rubber ball dropped on a hard floor bounces lower each time, each bounce reaching roughly the same fraction of the height it fell from, and after a few seconds it lies still.",
        "solve": "The real thing says: the bounces never quite end in theory, but they shrink fast, so the total distance should be a finite number. Prove it: down 9 m, then up and down 6 m, 4 m, $\\dfrac83$ m, and so on. Distance $= 9 + 2\\left(6 + 4 + \\dfrac83 + \\dots\\right)$. The bracket is an infinite G.P. with $a = 6$ and $r = \\dfrac23$, and $|r| \\lt 1$, so its sum is $\\dfrac{6}{1 - 2/3} = 18$. Total distance $= 9 + 2 \\times 18 = 45$ m.",
        "cap": "Each bounce reaches two thirds of the height before",
        "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"15\" y1=\"150\" x2=\"290\" y2=\"150\" class=\"k\"/><line x1=\"40\" y1=\"24\" x2=\"40\" y2=\"146\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"40\" cy=\"20\" r=\"5\" class=\"dot\"/><text x=\"34\" y=\"90\" text-anchor=\"end\" class=\"tn\">9 m</text><polyline points=\"40,150 44.2,136.6 48.3,124.3 52.5,113.3 56.7,103.3 60.8,94.6 65,87 69.2,80.6 73.3,75.3 77.5,71.3 81.7,68.3 85.8,66.6 90,66 94.2,66.6 98.3,68.3 102.5,71.3 106.7,75.3 110.8,80.6 115,87 119.2,94.6 123.3,103.3 127.5,113.3 131.7,124.3 135.8,136.6 140,150\" class=\"a\"/><text x=\"90\" y=\"58\" text-anchor=\"middle\" class=\"to\">6 m</text><polyline points=\"140,150 143.3,141.1 146.7,132.9 150,125.5 153.3,118.9 156.7,113.1 160,108 163.3,103.7 166.7,100.2 170,97.5 173.3,95.6 176.7,94.4 180,94 183.3,94.4 186.7,95.6 190,97.5 193.3,100.2 196.7,103.7 200,108 203.3,113.1 206.7,118.9 210,125.5 213.3,132.9 216.7,141.1 220,150\" class=\"a\"/><text x=\"180\" y=\"86\" text-anchor=\"middle\" class=\"to\">4 m</text><polyline points=\"220,150 222.2,144 224.3,138.6 226.5,133.7 228.7,129.3 230.8,125.4 233,122 235.2,119.2 237.3,116.8 239.5,115 241.7,113.7 243.8,113 246,112.7 248.2,113 250.3,113.7 252.5,115 254.7,116.8 256.8,119.2 259,122 261.2,125.4 263.3,129.3 265.5,133.7 267.7,138.6 269.8,144 272,150\" class=\"a\"/><text x=\"246\" y=\"104\" text-anchor=\"middle\" class=\"to\">8/3 m</text><line x1=\"90\" y1=\"66\" x2=\"90\" y2=\"146\" class=\"m d\"/><line x1=\"180\" y1=\"94\" x2=\"180\" y2=\"146\" class=\"m d\"/></svg>"
      },
      {
        "title": "A.M. ≥ G.M.",
        "q": "Among all rectangles with perimeter 40 m, which one has the largest area?",
        "life": "A farmer with a fixed length of fencing encloses the most land, among rectangular plots, by making the plot a square.",
        "solve": "The real thing says: the square wins, so expect length = breadth = 10 m. Prove it: $l + b = 20$, so the A.M. of $l$ and $b$ is $10$. By A.M. ≥ G.M., $\\sqrt{lb} \\le 10$, so the area $lb \\le 100$ m², with equality only when $l = b = 10$. A 16 m by 4 m plot gives only 64 m², and 12 m by 8 m gives 96 m².",
        "cap": "Same fence, perimeter 40 m: the square holds the most",
        "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"15\" y=\"85\" width=\"80\" height=\"20\" class=\"fn\"/><rect x=\"15\" y=\"85\" width=\"80\" height=\"20\" class=\"k1\"/><text x=\"55\" y=\"99\" text-anchor=\"middle\" class=\"tn\">64 m²</text><text x=\"55\" y=\"122\" text-anchor=\"middle\" class=\"ts\">16 m × 4 m</text><rect x=\"115\" y=\"65\" width=\"60\" height=\"40\" class=\"fn\"/><rect x=\"115\" y=\"65\" width=\"60\" height=\"40\" class=\"k1\"/><text x=\"145\" y=\"89\" text-anchor=\"middle\" class=\"tn\">96 m²</text><text x=\"145\" y=\"122\" text-anchor=\"middle\" class=\"ts\">12 m × 8 m</text><rect x=\"205\" y=\"55\" width=\"50\" height=\"50\" class=\"fg\"/><rect x=\"205\" y=\"55\" width=\"50\" height=\"50\" class=\"g\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" class=\"tg\">100 m²</text><text x=\"230\" y=\"122\" text-anchor=\"middle\" class=\"ts\">10 m × 10 m</text><text x=\"145\" y=\"30\" text-anchor=\"middle\" class=\"t\">l + b = 20 in every plot</text></svg>"
      }
    ]
  }
};
