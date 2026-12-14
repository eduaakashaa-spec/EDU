/* Maths Studio (Class 12), Chapter 4 Determinants: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch4",
  "model": {
    "name": "One number decides",
    "idea": "Every question in this chapter turns a square matrix into one number, $|A|$, and then lets that number decide what happens: whether there is any area, whether $A^{-1}$ exists, whether a system has exactly one solution. Find the number by the easiest route, read what it says, then build and check.",
    "steps": [
      {
        "k": "Name the job",
        "ask": "Am I asked to evaluate a determinant, find an area, invert a matrix, or solve a system?",
        "tip": "For a system, first write the coefficient matrix $A$, the unknowns $X$ and the constants $B$, so that $AX = B$."
      },
      {
        "k": "Pick the easy line",
        "ask": "Which row or column has zeros or the smallest numbers?",
        "tip": "Every row and every column gives the same value. Expand along the easiest one, with the chessboard signs $+\\,-\\,+$."
      },
      {
        "k": "Let $|A|$ decide",
        "ask": "Is $|A|$ zero or not zero, and what does that tell me here?",
        "tip": "$|A| \\ne 0$: $A^{-1}$ exists and $AX = B$ has exactly one solution. $|A| = 0$: no inverse, and an area determinant of 0 means the points lie on one line."
      },
      {
        "k": "Build with care",
        "ask": "Have I got all the cofactors with their signs, and did I transpose?",
        "tip": "$\\text{adj}\\,A$ is the transpose of the cofactor matrix, and $A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$."
      },
      {
        "k": "Check it",
        "ask": "Does my answer do what it should when I put it back?",
        "tip": "Multiply one row of $A$ by one column of $A^{-1}$, or substitute $x$, $y$, $z$ in every original equation."
      }
    ],
    "cues": [
      [
        "$|kA|$, $|\\text{adj}\\,A|$ or $|A^{-1}|$ for a matrix of order $n$",
        "the power rules: $|kA| = k^n|A|$, $|\\text{adj}\\,A| = |A|^{n-1}$, $|A^{-1}| = \\dfrac{1}{|A|}$; no matrix work needed"
      ],
      [
        "area of a triangle, or a value of $k$ for a given area",
        "half of the determinant with rows $(x, y, 1)$; when the area is given, use $\\pm$"
      ],
      [
        "show that three points are collinear, or find the line through two points",
        "the area determinant equals 0; for the line, put a general point $(x, y)$ as one row"
      ],
      [
        "solve the system by the matrix method",
        "write $AX = B$, show $|A| \\ne 0$, then $X = A^{-1}B$"
      ],
      [
        "find $AB$ and hence solve the system",
        "if $AB$ turns out to be $kI$, then $A^{-1} = \\dfrac{1}{k}B$; no adjoint needed"
      ],
      [
        "for which $k$ is the matrix singular, or the system without a unique solution",
        "set $|A| = 0$ and solve for $k$; then test each such $k$ separately"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><text x=\"35\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"61\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"87\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"35\" y=\"87.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"61\" y=\"87.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"87\" y=\"87.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"35\" y=\"109.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"61\" y=\"109.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"87\" y=\"109.5\" text-anchor=\"middle\" class=\"t\">2</text><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"116\" class=\"k1\"/><line x1=\"102\" y1=\"50\" x2=\"102\" y2=\"116\" class=\"k1\"/><text x=\"61\" y=\"40\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"61\" y=\"140\" text-anchor=\"middle\" class=\"to\">|A| = 5</text><text x=\"61\" y=\"158\" text-anchor=\"middle\" class=\"ts\">one number</text><line x1=\"110\" y1=\"76\" x2=\"160\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"96\" x2=\"160\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"165\" y=\"14\" width=\"128\" height=\"66\" rx=\"8\" class=\"fg\"/><rect x=\"165\" y=\"14\" width=\"128\" height=\"66\" rx=\"8\" class=\"k1\"/><text x=\"229\" y=\"35\" text-anchor=\"middle\" class=\"tg\">|A| ≠ 0</text><text x=\"229\" y=\"51\" text-anchor=\"middle\" class=\"t\">A⁻¹ exists</text><text x=\"229\" y=\"67\" text-anchor=\"middle\" class=\"ts\">one solution</text><rect x=\"165\" y=\"112\" width=\"128\" height=\"66\" rx=\"8\" class=\"fo\"/><rect x=\"165\" y=\"112\" width=\"128\" height=\"66\" rx=\"8\" class=\"k1\"/><text x=\"229\" y=\"133\" text-anchor=\"middle\" class=\"to\">|A| = 0</text><text x=\"229\" y=\"149\" text-anchor=\"middle\" class=\"t\">no inverse</text><text x=\"229\" y=\"165\" text-anchor=\"middle\" class=\"ts\">area 0: collinear</text></svg>",
    "cap": "Find one number, then let it decide"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why can a square matrix with $|A| = 0$ never have an inverse? Give a reason that does not use the adjoint formula.",
      "hint": "Suppose some matrix $C$ did satisfy $AC = I$. Take the determinant of both sides. What is $|I|$?",
      "answer": "If $AC = I$, then taking determinants gives $|A|\\,|C| = |I| = 1$. When $|A| = 0$ the left side is $0 \\times |C| = 0$, which can never equal 1. So no matrix $C$ can work, and $A$ has no inverse. The formula $A^{-1} = \\dfrac{1}{|A|}\\text{adj}\\,A$ fails for the same reason: you cannot divide by 0."
    },
    {
      "type": "whatif",
      "q": "A $3 \\times 3$ matrix $A$ has $|A| = 5$. What happens to the determinant if (a) every entry is doubled, (b) only the entries of the first row are doubled?",
      "hint": "Expand along the first row. Each term of the full expansion is a product of three entries. How many of those three entries come from the doubled part in each case?",
      "answer": "(a) Every term of the expansion is a product of three entries, one from each row, so each term is multiplied by $2 \\times 2 \\times 2 = 8$. Hence $|2A| = 8|A| = 40$, not $10$. (b) Expanding along the first row, each term has exactly one doubled entry and its minor is unchanged, so the determinant only doubles, to $10$. This is why $|kA| = k^n|A|$ for a matrix of order $n$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"65\" y=\"18\" text-anchor=\"middle\" class=\"tn\">(a)</text><text x=\"215\" y=\"18\" text-anchor=\"middle\" class=\"tn\">(b)</text><rect x=\"21\" y=\"31\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"51\" y=\"31\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"81\" y=\"31\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"21\" y=\"53\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"51\" y=\"53\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"81\" y=\"53\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"21\" y=\"75\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"51\" y=\"75\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"81\" y=\"75\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><text x=\"35\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">2a</text><text x=\"65\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">2b</text><text x=\"95\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">2c</text><text x=\"35\" y=\"67.5\" text-anchor=\"middle\" class=\"to\">2d</text><text x=\"65\" y=\"67.5\" text-anchor=\"middle\" class=\"to\">2e</text><text x=\"95\" y=\"67.5\" text-anchor=\"middle\" class=\"to\">2f</text><text x=\"35\" y=\"89.5\" text-anchor=\"middle\" class=\"to\">2g</text><text x=\"65\" y=\"89.5\" text-anchor=\"middle\" class=\"to\">2h</text><text x=\"95\" y=\"89.5\" text-anchor=\"middle\" class=\"to\">2i</text><line x1=\"18\" y1=\"30\" x2=\"18\" y2=\"96\" class=\"k1\"/><line x1=\"112\" y1=\"30\" x2=\"112\" y2=\"96\" class=\"k1\"/><rect x=\"171\" y=\"31\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"201\" y=\"31\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"231\" y=\"31\" width=\"28\" height=\"20\" rx=\"3\" class=\"fo\"/><text x=\"185\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">2a</text><text x=\"215\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">2b</text><text x=\"245\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">2c</text><text x=\"185\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">d</text><text x=\"215\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">e</text><text x=\"245\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">f</text><text x=\"185\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">g</text><text x=\"215\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">h</text><text x=\"245\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">i</text><line x1=\"168\" y1=\"30\" x2=\"168\" y2=\"96\" class=\"k1\"/><line x1=\"262\" y1=\"30\" x2=\"262\" y2=\"96\" class=\"k1\"/><text x=\"65\" y=\"116\" text-anchor=\"middle\" class=\"to\">every entry × 2</text><text x=\"215\" y=\"116\" text-anchor=\"middle\" class=\"to\">row 1 × 2</text><text x=\"65\" y=\"138\" text-anchor=\"middle\" class=\"ts\">new value = ?</text><text x=\"215\" y=\"138\" text-anchor=\"middle\" class=\"ts\">new value = ?</text></svg>",
      "cap": "Which entries are doubled in each case?"
    },
    {
      "type": "predict",
      "q": "Without expanding, predict the area of the triangle with vertices $(1, 1)$, $(2, 3)$ and $(3, 5)$. Then check with the determinant.",
      "hint": "Look at how the $y$-coordinate changes each time $x$ goes up by 1. What shape do the three points make?",
      "answer": "Each time $x$ goes up by 1, $y$ goes up by 2, so all three points lie on the line $y = 2x - 1$. Three points on one line make a flat triangle with no area, so the area is 0. Check: $1(3 - 5) - 1(2 - 3) + 1(10 - 9) = -2 + 1 + 1 = 0$."
    },
    {
      "type": "flaw",
      "q": "For the system $x + y = 2$, $2x + 2y = 5$, a student writes: \"$|A| = 2 - 2 = 0$, so the system has infinitely many solutions.\" Where is the flaw?",
      "hint": "$|A| = 0$ only tells you there is no unique solution. Which other quantity does the chapter ask you to compute next, and what can it tell you?",
      "answer": "$|A| = 0$ rules out a unique solution, but there are still two possibilities: none or infinitely many. The next step is $(\\text{adj}\\,A)B$. Here $\\text{adj}\\,A = \\begin{bmatrix} 2 & -1 \\\\ -2 & 1 \\end{bmatrix}$ and $(\\text{adj}\\,A)B = \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} \\ne O$, so the system has no solution. In the picture, the two equations are parallel lines that never meet.",
      "fig": "<svg viewBox=\"0 0 290 170\"><text x=\"145\" y=\"16\" text-anchor=\"middle\" class=\"tn\">|A| = 0 leaves two cases</text><rect x=\"15\" y=\"28\" width=\"120\" height=\"92\" rx=\"6\" class=\"fs\"/><rect x=\"15\" y=\"28\" width=\"120\" height=\"92\" rx=\"6\" class=\"m\"/><line x1=\"25\" y1=\"108\" x2=\"115\" y2=\"48\" class=\"k\"/><line x1=\"25\" y1=\"92\" x2=\"100\" y2=\"42\" class=\"a\"/><rect x=\"155\" y=\"28\" width=\"120\" height=\"92\" rx=\"6\" class=\"fs\"/><rect x=\"155\" y=\"28\" width=\"120\" height=\"92\" rx=\"6\" class=\"m\"/><line x1=\"165\" y1=\"108\" x2=\"265\" y2=\"40\" class=\"k w4\"/><line x1=\"165\" y1=\"108\" x2=\"265\" y2=\"40\" class=\"a d\"/><text x=\"75\" y=\"140\" text-anchor=\"middle\" class=\"t\">parallel lines</text><text x=\"75\" y=\"156\" text-anchor=\"middle\" class=\"ts\">never meet</text><text x=\"215\" y=\"140\" text-anchor=\"middle\" class=\"t\">the same line</text><text x=\"215\" y=\"156\" text-anchor=\"middle\" class=\"ts\">meet everywhere</text></svg>",
      "cap": "A zero determinant leaves two cases"
    },
    {
      "type": "compare",
      "q": "Two matrices both have determinant 3: $P$ is $2 \\times 2$ and $Q$ is $3 \\times 3$. Compare $|\\text{adj}\\,P|$ and $|\\text{adj}\\,Q|$. Why are they different?",
      "hint": "Start from $A(\\text{adj}\\,A) = |A|I$ and take determinants. How many times does $|A|$ appear on the diagonal of $|A|I$ for each order?",
      "answer": "Taking determinants of $A(\\text{adj}\\,A) = |A|I$ gives $|A|\\,|\\text{adj}\\,A| = |A|^n$, because $|A|I$ has $|A|$ on the diagonal $n$ times. So $|\\text{adj}\\,A| = |A|^{n-1}$. For $P$ ($n = 2$) this is $3^1 = 3$; for $Q$ ($n = 3$) it is $3^2 = 9$. The order of the matrix decides the power.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"70\" y=\"18\" text-anchor=\"middle\" class=\"tn\">n = 2: |A| I</text><text x=\"215\" y=\"18\" text-anchor=\"middle\" class=\"tn\">n = 3: |A| I</text><text x=\"57\" y=\"55.5\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"83\" y=\"55.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"57\" y=\"77.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"83\" y=\"77.5\" text-anchor=\"middle\" class=\"to\">3</text><path d=\"M47 40 h-6 v44 h6\" class=\"k1\"/><path d=\"M93 40 h6 v44 h-6\" class=\"k1\"/><text x=\"189\" y=\"45.5\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"215\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"241\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"189\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"215\" y=\"67.5\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"241\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"189\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"215\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"241\" y=\"89.5\" text-anchor=\"middle\" class=\"to\">3</text><path d=\"M179 30 h-6 v66 h6\" class=\"k1\"/><path d=\"M251 30 h6 v66 h-6\" class=\"k1\"/><text x=\"70\" y=\"120\" text-anchor=\"middle\" class=\"t\">two 3s</text><text x=\"70\" y=\"136\" text-anchor=\"middle\" class=\"ts\">on the diagonal</text><text x=\"215\" y=\"120\" text-anchor=\"middle\" class=\"t\">three 3s</text><text x=\"215\" y=\"136\" text-anchor=\"middle\" class=\"ts\">on the diagonal</text></svg>",
      "cap": "Count how often |A| sits on the diagonal"
    },
    {
      "type": "real",
      "q": "A simple secret code turns a message into numbers, then multiplies them by a key matrix $A$. The receiver decodes by multiplying by $A^{-1}$. Why must the person who makes the key check that $|A| \\ne 0$?",
      "hint": "What does the receiver need in order to undo the multiplication? What goes wrong if that thing does not exist?",
      "answer": "Decoding means solving $AX = Y$ for the message $X$, which needs $A^{-1}$. If $|A| = 0$ there is no inverse, and $AX = Y$ has either no solution or many, so two different messages can turn into the same code and the receiver cannot tell which one was sent. A key with $|A| \\ne 0$ gives exactly one message for every code.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"6\" y=\"34\" width=\"74\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"6\" y=\"34\" width=\"74\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"43\" y=\"53\" text-anchor=\"middle\" class=\"tn\">message</text><text x=\"43\" y=\"69\" text-anchor=\"middle\" class=\"ts\">X</text><rect x=\"113\" y=\"34\" width=\"74\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"113\" y=\"34\" width=\"74\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"53\" text-anchor=\"middle\" class=\"tn\">code</text><text x=\"150\" y=\"69\" text-anchor=\"middle\" class=\"ts\">Y = AX</text><rect x=\"220\" y=\"34\" width=\"74\" height=\"46\" rx=\"8\" class=\"fg\"/><rect x=\"220\" y=\"34\" width=\"74\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"257\" y=\"53\" text-anchor=\"middle\" class=\"tn\">message</text><text x=\"257\" y=\"69\" text-anchor=\"middle\" class=\"ts\">X again</text><line x1=\"81\" y1=\"57\" x2=\"110\" y2=\"57\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"188\" y1=\"57\" x2=\"217\" y2=\"57\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"96\" y=\"26\" text-anchor=\"middle\" class=\"tn\">× A</text><text x=\"203\" y=\"26\" text-anchor=\"middle\" class=\"to\">× A⁻¹ ?</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"ts\">The receiver has to undo the key</text></svg>",
      "cap": "Encode with the key A, decode with its inverse"
    },
    {
      "type": "why",
      "q": "When $|A| \\ne 0$, why can the system $AX = B$ never have two different solutions?",
      "hint": "Suppose $X_1$ and $X_2$ both satisfy the equation. Subtract the two equations and see what you can multiply by.",
      "answer": "If $AX_1 = B$ and $AX_2 = B$, subtracting gives $A(X_1 - X_2) = O$. Since $|A| \\ne 0$, $A^{-1}$ exists, and multiplying on the left by $A^{-1}$ gives $X_1 - X_2 = O$. So $X_1 = X_2$: the solution is unique, and it is $X = A^{-1}B$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><ellipse cx=\"68\" cy=\"72\" rx=\"44\" ry=\"52\" class=\"fn\"/><ellipse cx=\"68\" cy=\"72\" rx=\"44\" ry=\"52\" class=\"k1\"/><ellipse cx=\"222\" cy=\"72\" rx=\"36\" ry=\"36\" class=\"fo\"/><ellipse cx=\"222\" cy=\"72\" rx=\"36\" ry=\"36\" class=\"a\"/><circle cx=\"68\" cy=\"48\" r=\"5\" class=\"dot\"/><circle cx=\"68\" cy=\"98\" r=\"5\" class=\"dot\"/><text x=\"56\" y=\"52\" text-anchor=\"end\" class=\"tn\">X₁</text><text x=\"56\" y=\"102\" text-anchor=\"end\" class=\"tn\">X₂</text><circle cx=\"222\" cy=\"72\" r=\"5\" class=\"dot\"/><text x=\"232\" y=\"76\" text-anchor=\"start\" class=\"to\">B</text><line x1=\"76\" y1=\"49\" x2=\"212\" y2=\"69\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"76\" y1=\"97\" x2=\"212\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"50\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"145\" y=\"142\" text-anchor=\"middle\" class=\"ts\">Can two different X give the same B?</text></svg>",
      "cap": "Two different X sent to the same B: can it happen?"
    },
    {
      "type": "flaw",
      "q": "A student says: \"$AB = AC$, so I cancel $A$ from both sides and get $B = C$.\" Is this always right?",
      "hint": "Cancelling really means multiplying both sides by $A^{-1}$. When might that not be allowed? Try a matrix such as $A = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$.",
      "answer": "Cancelling $A$ means multiplying both sides on the left by $A^{-1}$, which is allowed only when $|A| \\ne 0$. For $A = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$, $|A| = 0$, and with $B = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$, $C = \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}$ both products equal $\\begin{bmatrix} 1 & 0 \\\\ 1 & 0 \\end{bmatrix}$, yet $B \\ne C$. Matrices are not numbers: check the determinant before you cancel."
    }
  ],
  "worked": [
    {
      "title": "Use a product to solve a system",
      "level": "Board 5 marks",
      "q": "Let $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ -1 & 1 & 2 \\\\ 1 & 0 & 2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & -2 & 1 \\\\ 4 & 1 & -3 \\\\ -1 & 1 & 2 \\end{bmatrix}$. Find $AB$, and use it to solve $x + y + z = 6$, $-x + y + 2z = 7$, $x + 2z = 7$.",
      "hard": "Most students ignore the product and start finding nine cofactors, which takes long and invites sign slips. The question is quietly handing you the inverse.",
      "steps": [
        {
          "move": "Read",
          "think": "Why would they ask for $AB$ first? If $AB$ comes out as a number times $I$, then $B$ is almost the inverse of $A$. Let me compute it and see.",
          "write": "Find $AB$, then look at its shape."
        },
        {
          "move": "Do",
          "think": "Row 1 of $A$ times the columns of $B$: $2 + 4 - 1 = 5$, $-2 + 1 + 1 = 0$, $1 - 3 + 2 = 0$. The other rows give the same pattern.",
          "write": "$AB = \\begin{bmatrix} 5 & 0 & 0 \\\\ 0 & 5 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix} = 5I$",
          "fig": "<svg viewBox=\"0 0 300 90\"><text x=\"100\" y=\"49\" text-anchor=\"end\" class=\"tn\">AB =</text><text x=\"123\" y=\"27.5\" text-anchor=\"middle\" class=\"tg\">5</text><text x=\"149\" y=\"27.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"175\" y=\"27.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"123\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"149\" y=\"49.5\" text-anchor=\"middle\" class=\"tg\">5</text><text x=\"175\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"123\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"149\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"175\" y=\"71.5\" text-anchor=\"middle\" class=\"tg\">5</text><path d=\"M113 12 h-6 v66 h6\" class=\"k1\"/><path d=\"M185 12 h6 v66 h-6\" class=\"k1\"/><text x=\"200\" y=\"49\" text-anchor=\"start\" class=\"tg\">= 5I</text></svg>",
          "cap": "The product is 5 times the identity"
        },
        {
          "move": "Idea",
          "think": "$AB = 5I$ means $A\\left(\\dfrac{1}{5}B\\right) = I$. So $\\dfrac{1}{5}B$ is the inverse of $A$. No adjoint needed. It also tells me $|A| \\ne 0$.",
          "write": "$A^{-1} = \\dfrac{1}{5}B$"
        },
        {
          "move": "Plan",
          "think": "Now match the system to $A$. The rows of $A$ are $(1, 1, 1)$, $(-1, 1, 2)$, $(1, 0, 2)$, and those are exactly the coefficients of $x, y, z$ in the three equations, in the same order. So the system is $AX = C$ with $C$ the constants. If they did not match, I would need a different matrix.",
          "write": "$AX = C$, with $X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}$, $C = \\begin{bmatrix} 6 \\\\ 7 \\\\ 7 \\end{bmatrix}$, so $X = A^{-1}C = \\dfrac{1}{5}BC$",
          "fig": "<svg viewBox=\"0 0 300 106\"><text x=\"62\" y=\"14\" text-anchor=\"middle\" class=\"ts\">rows of A</text><text x=\"200\" y=\"14\" text-anchor=\"middle\" class=\"ts\">equations</text><text x=\"62\" y=\"38\" text-anchor=\"middle\" class=\"tn\">(1, 1, 1)</text><line x1=\"108\" y1=\"34\" x2=\"146\" y2=\"34\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"156\" y=\"38\" text-anchor=\"start\" class=\"t\">x + y + z = 6</text><text x=\"62\" y=\"66\" text-anchor=\"middle\" class=\"tn\">(−1, 1, 2)</text><line x1=\"108\" y1=\"62\" x2=\"146\" y2=\"62\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"156\" y=\"66\" text-anchor=\"start\" class=\"t\">−x + y + 2z = 7</text><text x=\"62\" y=\"94\" text-anchor=\"middle\" class=\"tn\">(1, 0, 2)</text><line x1=\"108\" y1=\"90\" x2=\"146\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"156\" y=\"94\" text-anchor=\"start\" class=\"t\">x + 2z = 7</text></svg>",
          "cap": "Each row of A holds the coefficients of one equation"
        },
        {
          "move": "Do",
          "think": "Multiply $B$ by $C$, one row at a time, then divide by 5.",
          "write": "$BC = \\begin{bmatrix} 12 - 14 + 7 \\\\ 24 + 7 - 21 \\\\ -6 + 7 + 14 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 10 \\\\ 15 \\end{bmatrix}$, so $X = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$"
        },
        {
          "move": "Check",
          "think": "Put $x = 1$, $y = 2$, $z = 3$ back into every equation, not just one.",
          "write": "$1 + 2 + 3 = 6$ ✓, $-1 + 2 + 6 = 7$ ✓, $1 + 6 = 7$ ✓"
        }
      ],
      "answer": "$AB = 5I$, so $A^{-1} = \\dfrac{1}{5}B$, and the solution is $x = 1$, $y = 2$, $z = 3$.",
      "carry": "When a question gives you a product first, compute it and look at its shape. $AB = kI$ hands you $A^{-1} = \\dfrac{1}{k}B$. Always match the rows of your matrix to the equations before using it.",
      "fig": "<svg viewBox=\"0 0 300 112\"><text x=\"66\" y=\"16\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"206\" y=\"16\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"42\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"66\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"90\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"42\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"66\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"90\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"42\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"66\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"90\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">2</text><path d=\"M33 26 h-6 v60 h6\" class=\"k1\"/><path d=\"M99 26 h6 v60 h-6\" class=\"k1\"/><text x=\"182\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"206\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"230\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"182\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"206\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"230\" y=\"60.5\" text-anchor=\"middle\" class=\"t\">−3</text><text x=\"182\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"206\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"230\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">2</text><path d=\"M173 26 h-6 v60 h6\" class=\"k1\"/><path d=\"M239 26 h6 v60 h-6\" class=\"k1\"/><text x=\"150\" y=\"106\" text-anchor=\"middle\" class=\"to\">AB = ?</text></svg>",
      "cap": "Two matrices: compute the product first"
    },
    {
      "title": "A system with a parameter",
      "level": "JEE Main · HOTS",
      "q": "For which values of $k$ does the system $kx + y + z = 1$, $x + ky + z = 1$, $x + y + kz = 1$ have a unique solution? What happens for the other values of $k$?",
      "hard": "There are three different answers hiding in one question, and $|A| = 0$ alone does not tell you whether there are no solutions or infinitely many.",
      "steps": [
        {
          "move": "Read",
          "think": "Unique solution means $|A| \\ne 0$. So first find $|A|$ as a function of $k$, then look closely at the values where it vanishes.",
          "write": "$A = \\begin{bmatrix} k & 1 & 1 \\\\ 1 & k & 1 \\\\ 1 & 1 & k \\end{bmatrix}$, need $|A|$"
        },
        {
          "move": "Do",
          "think": "Expand along the first row and collect powers of $k$.",
          "write": "$|A| = k(k^2 - 1) - 1(k - 1) + 1(1 - k) = k^3 - 3k + 2$"
        },
        {
          "move": "Idea",
          "think": "A cubic. Try small values: $k = 1$ gives $1 - 3 + 2 = 0$, so $(k - 1)$ is a factor. Dividing leaves $k^2 + k - 2 = (k - 1)(k + 2)$.",
          "write": "$|A| = (k - 1)^2(k + 2)$. Unique solution when $k \\ne 1$ and $k \\ne -2$.",
          "fig": "<svg viewBox=\"0 0 300 92\"><line x1=\"10\" y1=\"46\" x2=\"290\" y2=\"46\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"95\" cy=\"46\" r=\"6\" class=\"pos\"/><circle cx=\"195\" cy=\"46\" r=\"6\" class=\"pos\"/><text x=\"95\" y=\"66\" text-anchor=\"middle\" class=\"tn\">−2</text><text x=\"195\" y=\"66\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"50\" y=\"34\" text-anchor=\"middle\" class=\"tg\">unique</text><text x=\"145\" y=\"34\" text-anchor=\"middle\" class=\"tg\">unique</text><text x=\"245\" y=\"34\" text-anchor=\"middle\" class=\"tg\">unique</text><text x=\"280\" y=\"66\" text-anchor=\"middle\" class=\"ts\">k</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"ts\">|A| = (k − 1)²(k + 2) is 0 only at the red points</text></svg>",
          "cap": "Every k gives one solution, except two values"
        },
        {
          "move": "Reason",
          "think": "$k = 1$: all three equations become $x + y + z = 1$. One equation, three unknowns, so infinitely many solutions. $k = -2$: the system looks symmetric, so let me add all three equations. Each variable gets $-2 + 1 + 1 = 0$, but the right side is 3.",
          "write": "$k = 1$: infinitely many. $k = -2$: adding gives $0 = 3$, impossible, so no solution.",
          "fig": "<svg viewBox=\"0 0 300 122\"><rect x=\"8\" y=\"10\" width=\"136\" height=\"104\" rx=\"8\" class=\"fg\"/><rect x=\"8\" y=\"10\" width=\"136\" height=\"104\" rx=\"8\" class=\"k1\"/><text x=\"76\" y=\"42\" text-anchor=\"middle\" class=\"tn\">k = 1</text><text x=\"76\" y=\"58\" text-anchor=\"middle\" class=\"t\">x + y + z = 1</text><text x=\"76\" y=\"74\" text-anchor=\"middle\" class=\"ts\">three times</text><text x=\"76\" y=\"90\" text-anchor=\"middle\" class=\"tg\">infinitely many</text><rect x=\"156\" y=\"10\" width=\"136\" height=\"104\" rx=\"8\" class=\"fo\"/><rect x=\"156\" y=\"10\" width=\"136\" height=\"104\" rx=\"8\" class=\"k1\"/><text x=\"224\" y=\"42\" text-anchor=\"middle\" class=\"tn\">k = −2</text><text x=\"224\" y=\"58\" text-anchor=\"middle\" class=\"ts\">add all three:</text><text x=\"224\" y=\"74\" text-anchor=\"middle\" class=\"tr\">0 = 3</text><text x=\"224\" y=\"90\" text-anchor=\"middle\" class=\"tr\">no solution</text></svg>",
          "cap": "Test each bad value of k on its own"
        },
        {
          "move": "Do",
          "think": "For the unique case the system is unchanged if I swap $x$, $y$ and $z$, so the one solution must have $x = y = z$. Then $(k + 2)x = 1$.",
          "write": "$x = y = z = \\dfrac{1}{k + 2}$ for $k \\ne 1, -2$"
        },
        {
          "move": "Check",
          "think": "Test $k = 0$: the equations are $y + z = 1$, $x + z = 1$, $x + y = 1$, which give $x = y = z = \\dfrac{1}{2}$, and $\\dfrac{1}{0 + 2} = \\dfrac{1}{2}$. Also $|A| = 2$ at $k = 0$, and $(0 - 1)^2(0 + 2) = 2$.",
          "write": "$k = 0$: $x = y = z = \\dfrac{1}{2}$ ✓"
        }
      ],
      "answer": "Unique solution, $x = y = z = \\dfrac{1}{k + 2}$, for every $k$ except $1$ and $-2$. For $k = 1$ there are infinitely many solutions; for $k = -2$ there is no solution.",
      "carry": "Find $|A|$ as a function of the parameter and factorise it. Then treat each root on its own: write the actual equations for that value and test them. Symmetric equations often give way when you add them all.",
      "fig": "<svg viewBox=\"0 0 300 104\"><text x=\"69\" y=\"14\" text-anchor=\"middle\" class=\"tn\">|A|</text><rect x=\"31\" y=\"25\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"57\" y=\"47\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"83\" y=\"69\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><text x=\"43\" y=\"39.5\" text-anchor=\"middle\" class=\"to\">k</text><text x=\"69\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"95\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"43\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"69\" y=\"61.5\" text-anchor=\"middle\" class=\"to\">k</text><text x=\"95\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"43\" y=\"83.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"69\" y=\"83.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"95\" y=\"83.5\" text-anchor=\"middle\" class=\"to\">k</text><line x1=\"28\" y1=\"24\" x2=\"28\" y2=\"90\" class=\"k1\"/><line x1=\"110\" y1=\"24\" x2=\"110\" y2=\"90\" class=\"k1\"/><text x=\"150\" y=\"40\" text-anchor=\"start\" class=\"t\">kx + y + z = 1</text><text x=\"150\" y=\"62\" text-anchor=\"start\" class=\"t\">x + ky + z = 1</text><text x=\"150\" y=\"84\" text-anchor=\"start\" class=\"t\">x + y + kz = 1</text></svg>",
      "cap": "k sits on the diagonal: the system is symmetric"
    },
    {
      "title": "Determinant of the adjoint",
      "level": "Board 3 marks · JEE Main",
      "q": "Prove that for any $3 \\times 3$ matrix $A$ with $|A| \\ne 0$, $|\\text{adj}\\,A| = |A|^2$. Hence, if $|A| = 3$, find $|\\text{adj}\\,A|$, $|2A^{-1}|$ and $|\\text{adj}(\\text{adj}\\,A)|$.",
      "hard": "It feels like you must compute an adjoint, but you have no matrix. The proof is one line once you take the determinant of the right identity.",
      "steps": [
        {
          "move": "Recall",
          "think": "The one identity that links $A$ and its adjoint is the key property of the adjoint.",
          "write": "$A(\\text{adj}\\,A) = |A|\\,I$"
        },
        {
          "move": "Do",
          "think": "Take determinants of both sides. On the left, the determinant of a product is the product of determinants. On the right, $|A|I$ is a diagonal matrix with $|A|$ three times on the diagonal.",
          "write": "$|A|\\,|\\text{adj}\\,A| = |A|^3$",
          "fig": "<svg viewBox=\"0 0 300 104\"><text x=\"101\" y=\"27.5\" text-anchor=\"middle\" class=\"to\">|A|</text><text x=\"135\" y=\"27.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"169\" y=\"27.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"101\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"135\" y=\"49.5\" text-anchor=\"middle\" class=\"to\">|A|</text><text x=\"169\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"101\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"135\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"169\" y=\"71.5\" text-anchor=\"middle\" class=\"to\">|A|</text><line x1=\"82\" y1=\"12\" x2=\"82\" y2=\"78\" class=\"k1\"/><line x1=\"188\" y1=\"12\" x2=\"188\" y2=\"78\" class=\"k1\"/><text x=\"200\" y=\"49\" text-anchor=\"start\" class=\"tg\">= |A|³</text><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"ts\">one |A| from each of the three rows</text></svg>",
          "cap": "The determinant of |A| I is |A| cubed"
        },
        {
          "move": "Reason",
          "think": "I can divide by $|A|$ only because it is not zero. That is why the question says $|A| \\ne 0$.",
          "write": "$|\\text{adj}\\,A| = |A|^2$ (since $|A| \\ne 0$)"
        },
        {
          "move": "Do",
          "think": "Now the numbers. For $|2A^{-1}|$: the 2 multiplies all nine entries, so it comes out as $2^3$, and $|A^{-1}| = \\dfrac{1}{|A|}$. For $\\text{adj}(\\text{adj}\\,A)$: $\\text{adj}\\,A$ is itself a $3 \\times 3$ matrix with determinant 9, so I use the same result on it.",
          "write": "$|\\text{adj}\\,A| = 3^2 = 9$, $|2A^{-1}| = 2^3 \\times \\dfrac{1}{3} = \\dfrac{8}{3}$, $|\\text{adj}(\\text{adj}\\,A)| = 9^2 = 81$"
        },
        {
          "move": "Check",
          "think": "Test with an actual matrix: $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix}$ has $|A| = 1(1) - 2(0 - 1) + 0 = 3$. Its adjoint works out to have determinant 9, and the adjoint of that has determinant 81.",
          "write": "$81 = 3^4 = |A|^{(n-1)^2}$ with $n = 3$ ✓"
        }
      ],
      "answer": "$|\\text{adj}\\,A| = |A|^2$. With $|A| = 3$: $|\\text{adj}\\,A| = 9$, $|2A^{-1}| = \\dfrac{8}{3}$, $|\\text{adj}(\\text{adj}\\,A)| = 81$.",
      "carry": "When there is no matrix to work with, take the determinant of an identity you know, here $A(\\text{adj}\\,A) = |A|I$. Work chains of $k$, adj and inverse from the outside in, one rule at a time.",
      "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"10\" y=\"20\" width=\"110\" height=\"56\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"20\" width=\"110\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"65\" y=\"44\" text-anchor=\"middle\" class=\"tn\">A is 3 × 3</text><text x=\"65\" y=\"60\" text-anchor=\"middle\" class=\"to\">|A| = 3</text><line x1=\"122\" y1=\"44\" x2=\"160\" y2=\"28\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"122\" y1=\"48\" x2=\"160\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"122\" y1=\"52\" x2=\"160\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"168\" y=\"32\" text-anchor=\"start\" class=\"t\">|adj A| = ?</text><text x=\"168\" y=\"56\" text-anchor=\"start\" class=\"t\">|2A⁻¹| = ?</text><text x=\"168\" y=\"80\" text-anchor=\"start\" class=\"t\">|adj(adj A)| = ?</text></svg>",
      "cap": "No entries given, only the number |A|"
    }
  ],
  "stuck": [
    {
      "move": "Draw it on a grid",
      "how": "Plot the points or sketch the lines. A picture shows at once whether points are on one line, or whether two equations are parallel lines.",
      "eg": "For the vertices $(1, 1)$, $(2, 3)$, $(3, 5)$, the plot is a straight line, so the area must be 0 before you expand anything.",
      "fig": "<svg viewBox=\"0 0 260 182\"><line x1=\"81.5\" y1=\"149\" x2=\"81.5\" y2=\"155\" class=\"k1\"/><text x=\"81.5\" y=\"167\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"129\" y1=\"149\" x2=\"129\" y2=\"155\" class=\"k1\"/><text x=\"129\" y=\"167\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"176.5\" y1=\"149\" x2=\"176.5\" y2=\"155\" class=\"k1\"/><text x=\"176.5\" y=\"167\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"31\" y1=\"130.3\" x2=\"37\" y2=\"130.3\" class=\"k1\"/><text x=\"28\" y=\"134.3\" text-anchor=\"end\" class=\"ts\">1</text><line x1=\"31\" y1=\"108.7\" x2=\"37\" y2=\"108.7\" class=\"k1\"/><text x=\"28\" y=\"112.7\" text-anchor=\"end\" class=\"ts\">2</text><line x1=\"31\" y1=\"87\" x2=\"37\" y2=\"87\" class=\"k1\"/><text x=\"28\" y=\"91\" text-anchor=\"end\" class=\"ts\">3</text><line x1=\"31\" y1=\"65.3\" x2=\"37\" y2=\"65.3\" class=\"k1\"/><text x=\"28\" y=\"69.3\" text-anchor=\"end\" class=\"ts\">4</text><line x1=\"31\" y1=\"43.7\" x2=\"37\" y2=\"43.7\" class=\"k1\"/><text x=\"28\" y=\"47.7\" text-anchor=\"end\" class=\"ts\">5</text><line x1=\"30\" y1=\"152\" x2=\"234\" y2=\"152\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"34\" y1=\"156\" x2=\"34\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"234\" y=\"167\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"40\" y=\"16\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"57.8\" y1=\"152\" x2=\"195.5\" y2=\"26.3\" class=\"a d\"/><circle cx=\"81.5\" cy=\"130.3\" r=\"4\" class=\"dot\"/><circle cx=\"129\" cy=\"87\" r=\"4\" class=\"dot\"/><circle cx=\"176.5\" cy=\"43.7\" r=\"4\" class=\"dot\"/><text x=\"91.5\" y=\"136.3\" text-anchor=\"start\" class=\"tn\">(1, 1)</text><text x=\"139\" y=\"93\" text-anchor=\"start\" class=\"tn\">(2, 3)</text><text x=\"186.5\" y=\"49.7\" text-anchor=\"start\" class=\"tn\">(3, 5)</text><text x=\"48.3\" y=\"37.2\" text-anchor=\"start\" class=\"tg\">one line: area 0</text></svg>",
      "cap": "The three points lie on one line"
    },
    {
      "move": "Hunt for zeros",
      "how": "Look at every row and every column before you expand. A zero entry kills its whole term, so the line with the most zeros is the shortest route.",
      "eg": "For $\\begin{vmatrix} 3 & 0 & 0 \\\\ 7 & 2 & 0 \\\\ -4 & 5 & 1 \\end{vmatrix}$, expand along $R_1$: only $3 \\times (2 \\times 1 - 0 \\times 5) = 6$ survives.",
      "fig": "<svg viewBox=\"0 0 290 124\"><rect x=\"27\" y=\"25\" width=\"88\" height=\"22\" rx=\"3\" class=\"fo\"/><text x=\"41\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"71\" y=\"40.5\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"101\" y=\"40.5\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"41\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">7</text><text x=\"71\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"101\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"41\" y=\"88.5\" text-anchor=\"middle\" class=\"t\">−4</text><text x=\"71\" y=\"88.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"101\" y=\"88.5\" text-anchor=\"middle\" class=\"t\">1</text><line x1=\"24\" y1=\"24\" x2=\"24\" y2=\"96\" class=\"k1\"/><line x1=\"118\" y1=\"24\" x2=\"118\" y2=\"96\" class=\"k1\"/><text x=\"26\" y=\"14\" text-anchor=\"start\" class=\"ts\">expand along R₁</text><text x=\"136\" y=\"44\" text-anchor=\"start\" class=\"t\">3 × (2·1 − 0·5)</text><text x=\"136\" y=\"68\" text-anchor=\"start\" class=\"ts\">+ 0 + 0</text><text x=\"136\" y=\"92\" text-anchor=\"start\" class=\"tg\">= 6</text></svg>",
      "cap": "Two zeros in R₁: only one term survives"
    },
    {
      "move": "Test a special matrix",
      "how": "When you are unsure of a rule, try it on the identity matrix or a diagonal matrix, where everything is easy to compute.",
      "eg": "Is $|2A| = 2|A|$ for order 3? Take $A = I$: $2I$ has 2, 2, 2 on its diagonal, so $|2I| = 8$, not 2. The rule is $|kA| = k^3|A|$.",
      "fig": "<svg viewBox=\"0 0 290 116\"><text x=\"79\" y=\"14\" text-anchor=\"middle\" class=\"tn\">2I</text><text x=\"53\" y=\"39.5\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"79\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"105\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"53\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"79\" y=\"61.5\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"105\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"53\" y=\"83.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"79\" y=\"83.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"105\" y=\"83.5\" text-anchor=\"middle\" class=\"to\">2</text><path d=\"M43 24 h-6 v66 h6\" class=\"k1\"/><path d=\"M115 24 h6 v66 h-6\" class=\"k1\"/><text x=\"136\" y=\"42\" text-anchor=\"start\" class=\"t\">|2I| = 2 × 2 × 2 = 8</text><text x=\"136\" y=\"66\" text-anchor=\"start\" class=\"tr\">not 2 × |I| = 2</text><text x=\"136\" y=\"90\" text-anchor=\"start\" class=\"tg\">so |kA| = k³|A|</text></svg>",
      "cap": "Try the rule on 2I, where the answer is plain to see"
    },
    {
      "move": "Use symmetry",
      "how": "If swapping two unknowns leaves the system unchanged, the solution often has them equal, and adding all the equations often simplifies everything.",
      "eg": "In $kx + y + z = 1$, $x + ky + z = 1$, $x + y + kz = 1$, adding gives $(k + 2)(x + y + z) = 3$, which shows at once that $k = -2$ is impossible.",
      "fig": "<svg viewBox=\"0 0 290 128\"><text x=\"80\" y=\"24\" text-anchor=\"start\" class=\"t\">kx + y + z = 1</text><text x=\"80\" y=\"46\" text-anchor=\"start\" class=\"t\">x + ky + z = 1</text><text x=\"80\" y=\"68\" text-anchor=\"start\" class=\"t\">x + y + kz = 1</text><text x=\"62\" y=\"68\" text-anchor=\"middle\" class=\"to\">+</text><line x1=\"60\" y1=\"78\" x2=\"230\" y2=\"78\" class=\"k1\"/><text x=\"80\" y=\"98\" text-anchor=\"start\" class=\"tn\">(k + 2)(x + y + z) = 3</text><text x=\"145\" y=\"120\" text-anchor=\"middle\" class=\"tr\">k = −2 gives 0 = 3: impossible</text></svg>",
      "cap": "Add all three: the symmetry does the work"
    },
    {
      "move": "Work backwards from the answer",
      "how": "When the result is given (an area, an inverse, a singular matrix), write the condition it gives and solve for the unknown.",
      "eg": "Area 4 with vertices $(k, 0)$, $(4, 0)$, $(0, 2)$: the determinant must be $\\pm 8$. Since it equals $8 - 2k$, $k = 0$ or $k = 8$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"16\" y1=\"94\" x2=\"280\" y2=\"94\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"45\" y1=\"124\" x2=\"45\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"280\" y=\"109\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"51\" y=\"10\" text-anchor=\"start\" class=\"ts\">y</text><polygon points=\"45,94 145,94 45,42\" class=\"fo\"/><polygon points=\"245,94 145,94 45,42\" class=\"fg\"/><polygon points=\"45,94 145,94 45,42\" class=\"a\"/><polygon points=\"245,94 145,94 45,42\" class=\"g\"/><circle cx=\"145\" cy=\"94\" r=\"4\" class=\"dot\"/><circle cx=\"45\" cy=\"42\" r=\"4\" class=\"dot\"/><text x=\"39\" y=\"46\" text-anchor=\"end\" class=\"ts\">(0, 2)</text><text x=\"40\" y=\"112\" text-anchor=\"end\" class=\"to\">k = 0</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"ts\">(4, 0)</text><text x=\"245\" y=\"112\" text-anchor=\"middle\" class=\"tg\">k = 8</text><text x=\"145\" y=\"160\" text-anchor=\"middle\" class=\"tn\">area 4 means the determinant is 8 or −8</text></svg>",
      "cap": "A given area fixes the determinant up to a sign"
    },
    {
      "move": "Change the form",
      "how": "Rewrite the question in a shape the chapter can handle: equations as $AX = B$, a product as an inverse, a line as a zero area.",
      "eg": "The line through $(2, -1)$ and $(5, 3)$: put a general point $(x, y)$ as the first row of the area determinant and set it to 0, giving $4x - 3y = 11$.",
      "fig": "<svg viewBox=\"0 0 290 166\"><line x1=\"26\" y1=\"99.3\" x2=\"260\" y2=\"99.3\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"142\" x2=\"30\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"114.3\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"36\" y=\"16\" text-anchor=\"start\" class=\"ts\">y</text><line x1=\"75.8\" y1=\"138\" x2=\"240.8\" y2=\"22\" class=\"m d\"/><circle cx=\"103.3\" cy=\"118.7\" r=\"4\" class=\"dot\"/><circle cx=\"213.3\" cy=\"41.3\" r=\"4\" class=\"dot\"/><circle cx=\"158.3\" cy=\"80\" r=\"4.5\" class=\"fw\"/><circle cx=\"158.3\" cy=\"80\" r=\"4.5\" class=\"a\"/><text x=\"112.3\" y=\"122.7\" text-anchor=\"start\" class=\"tn\">A(2, −1)</text><text x=\"204.3\" y=\"45.3\" text-anchor=\"end\" class=\"tn\">B(5, 3)</text><text x=\"167.3\" y=\"94\" text-anchor=\"start\" class=\"to\">P(x, y)</text><text x=\"145\" y=\"160\" text-anchor=\"middle\" class=\"ts\">P, A, B on one line: area = 0</text></svg>",
      "cap": "Put a general point P in the area determinant"
    }
  ],
  "checks": [
    "A determinant can be negative. Only the area takes the absolute value: area $= \\dfrac{1}{2}|\\Delta|$.",
    "After finding $A^{-1}$, multiply one row of $A$ by one column of $A^{-1}$: you should get 1 on the diagonal and 0 off it.",
    "Entries of one row times the cofactors of a different row always add up to 0. It is a quick test of your cofactors.",
    "Substitute the values of $x$, $y$, $z$ back into all the original equations, not just one."
  ],
  "life": {
    "examples": [
      {
        "title": "Area of a triangle from its corners",
        "q": "Find the area of the triangle with vertices $(0, 0)$, $(40, 10)$ and $(10, 30)$, where lengths are in metres.",
        "life": "Surveyors and land-record maps work out the area of a plot from the coordinates of its corners alone, with no angles measured. The method they use, often called the shoelace or coordinate method, is built from the same determinants.",
        "solve": "The real thing says: the corners are enough. Prove it: $\\Delta = \\dfrac{1}{2}\\begin{vmatrix} 0 & 0 & 1 \\\\ 40 & 10 & 1 \\\\ 10 & 30 & 1 \\end{vmatrix}$. Expanding along $R_1$, only the last term survives: $\\dfrac{1}{2}(40 \\times 30 - 10 \\times 10) = \\dfrac{1}{2}(1100) = 550$ m².",
        "cap": "Corner coordinates are enough to find the area",
        "fig": "<svg viewBox=\"0 0 300 192\"><line x1=\"26\" y1=\"164\" x2=\"240\" y2=\"164\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"180\" x2=\"50\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"240\" y=\"179\" text-anchor=\"end\" class=\"ts\">x (m)</text><text x=\"56\" y=\"18\" text-anchor=\"start\" class=\"ts\">y (m)</text><polygon points=\"50,164 210,124 90,44\" class=\"fg\"/><polygon points=\"50,164 210,124 90,44\" class=\"k\"/><circle cx=\"50\" cy=\"164\" r=\"4\" class=\"dot\"/><circle cx=\"210\" cy=\"124\" r=\"4\" class=\"dot\"/><circle cx=\"90\" cy=\"44\" r=\"4\" class=\"dot\"/><text x=\"44\" y=\"178\" text-anchor=\"end\" class=\"tn\">(0, 0)</text><text x=\"214\" y=\"142\" text-anchor=\"start\" class=\"tn\">(40, 10)</text><text x=\"99\" y=\"44\" text-anchor=\"start\" class=\"tn\">(10, 30)</text><text x=\"206\" y=\"58\" text-anchor=\"start\" class=\"tn\">Area = ½|Δ|</text><text x=\"206\" y=\"78\" text-anchor=\"start\" class=\"tg\">= 550 m²</text></svg>"
      },
      {
        "title": "A system with a unique solution",
        "q": "Bill 1: 1 pen, 1 notebook and 1 eraser cost ₹55. Bill 2: 2 pens and 1 notebook cost ₹60. Bill 3: 2 notebooks and 2 erasers cost ₹90. Find the price of each item by the matrix method.",
        "life": "If you know the totals of a few different shopping bills for the same items, you can work out the price of each item, as long as no bill is just a mix of the others.",
        "solve": "The real thing says: three really different bills fix three prices. Prove it: with $x, y, z$ the prices of a pen, a notebook and an eraser, $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & 1 & 0 \\\\ 0 & 2 & 2 \\end{bmatrix}$ and $|A| = 1(2) - 1(4) + 1(4) = 2 \\ne 0$, so there is exactly one solution, $X = A^{-1}B = \\dfrac{1}{2}(\\text{adj}\\,A)B$. This gives $x = 10$, $y = 40$, $z = 5$. Check: $10 + 40 + 5 = 55$, $20 + 40 = 60$, $80 + 10 = 90$.",
        "cap": "Three independent bills fix three prices",
        "fig": "<svg viewBox=\"0 0 300 152\"><rect x=\"8\" y=\"8\" width=\"88\" height=\"112\" rx=\"4\" class=\"fw\"/><rect x=\"8\" y=\"8\" width=\"88\" height=\"112\" rx=\"4\" class=\"k1\"/><text x=\"52\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Bill 1</text><text x=\"52\" y=\"48\" text-anchor=\"middle\" class=\"ts\">1 pen</text><text x=\"52\" y=\"66\" text-anchor=\"middle\" class=\"ts\">1 notebook</text><text x=\"52\" y=\"84\" text-anchor=\"middle\" class=\"ts\">1 eraser</text><line x1=\"18\" y1=\"98\" x2=\"86\" y2=\"98\" class=\"m\"/><text x=\"52\" y=\"114\" text-anchor=\"middle\" class=\"to\">₹55</text><rect x=\"106\" y=\"8\" width=\"88\" height=\"112\" rx=\"4\" class=\"fw\"/><rect x=\"106\" y=\"8\" width=\"88\" height=\"112\" rx=\"4\" class=\"k1\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Bill 2</text><text x=\"150\" y=\"48\" text-anchor=\"middle\" class=\"ts\">2 pens</text><text x=\"150\" y=\"66\" text-anchor=\"middle\" class=\"ts\">1 notebook</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"ts\">0 erasers</text><line x1=\"116\" y1=\"98\" x2=\"184\" y2=\"98\" class=\"m\"/><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"to\">₹60</text><rect x=\"204\" y=\"8\" width=\"88\" height=\"112\" rx=\"4\" class=\"fw\"/><rect x=\"204\" y=\"8\" width=\"88\" height=\"112\" rx=\"4\" class=\"k1\"/><text x=\"248\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Bill 3</text><text x=\"248\" y=\"48\" text-anchor=\"middle\" class=\"ts\">0 pens</text><text x=\"248\" y=\"66\" text-anchor=\"middle\" class=\"ts\">2 notebooks</text><text x=\"248\" y=\"84\" text-anchor=\"middle\" class=\"ts\">2 erasers</text><line x1=\"214\" y1=\"98\" x2=\"282\" y2=\"98\" class=\"m\"/><text x=\"248\" y=\"114\" text-anchor=\"middle\" class=\"to\">₹90</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"tg\">|A| = 2, not 0: one set of prices</text></svg>"
      },
      {
        "title": "A singular system",
        "q": "Show that the system $x + 2y = 30$, $2x + 4y = 60$ has no unique solution, and decide whether it has none or infinitely many.",
        "life": "If one bill is exactly double another (one friend bought exactly twice as much of everything as another), the second bill gives no new information, and the prices cannot be pinned down.",
        "solve": "The real thing says: no unique answer, but many prices fit. Prove it: $|A| = \\begin{vmatrix} 1 & 2 \\\\ 2 & 4 \\end{vmatrix} = 4 - 4 = 0$, so there is no unique solution. $\\text{adj}\\,A = \\begin{bmatrix} 4 & -2 \\\\ -2 & 1 \\end{bmatrix}$ and $(\\text{adj}\\,A)B = \\begin{bmatrix} 120 - 120 \\\\ -60 + 60 \\end{bmatrix} = O$; the two equations are the same line, so there are infinitely many solutions, such as $x = 10, y = 10$ or $x = 20, y = 5$.",
        "cap": "A doubled bill says nothing new",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"28\" y=\"10\" width=\"100\" height=\"92\" rx=\"4\" class=\"fw\"/><rect x=\"28\" y=\"10\" width=\"100\" height=\"92\" rx=\"4\" class=\"k1\"/><text x=\"78\" y=\"28\" text-anchor=\"middle\" class=\"tn\">Bill 1</text><text x=\"78\" y=\"50\" text-anchor=\"middle\" class=\"ts\">1 tea</text><text x=\"78\" y=\"68\" text-anchor=\"middle\" class=\"ts\">2 biscuits</text><text x=\"78\" y=\"92\" text-anchor=\"middle\" class=\"to\">₹30</text><rect x=\"172\" y=\"10\" width=\"100\" height=\"92\" rx=\"4\" class=\"fw\"/><rect x=\"172\" y=\"10\" width=\"100\" height=\"92\" rx=\"4\" class=\"k1\"/><text x=\"222\" y=\"28\" text-anchor=\"middle\" class=\"tn\">Bill 2</text><text x=\"222\" y=\"50\" text-anchor=\"middle\" class=\"ts\">2 teas</text><text x=\"222\" y=\"68\" text-anchor=\"middle\" class=\"ts\">4 biscuits</text><text x=\"222\" y=\"92\" text-anchor=\"middle\" class=\"to\">₹60</text><line x1=\"132\" y1=\"56\" x2=\"168\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"46\" text-anchor=\"middle\" class=\"to\">× 2</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"tr\">|A| = 1 × 4 − 2 × 2 = 0</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">no new information</text></svg>"
      }
    ]
  }
};
