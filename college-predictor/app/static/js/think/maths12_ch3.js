/* Maths Studio (Class 12), Chapter 3 Matrices: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch3",
  "model": {
    "name": "Order first, then row by column",
    "idea": "Every matrix question starts with the order. Check that the operation is defined for the given orders, predict the order of the answer, then work entry by entry for sums or row by column for products, keeping the order of the factors fixed, because $AB$ need not equal $BA$.",
    "steps": [
      {
        "k": "Write the orders",
        "ask": "What are the orders of the matrices, and is the operation defined?",
        "tip": "Add only matrices of the same order. $AB$ needs (columns of $A$) $=$ (rows of $B$), and $(m \\times n)(n \\times p)$ gives $m \\times p$."
      },
      {
        "k": "Predict the shape",
        "ask": "What order will the answer have?",
        "tip": "Draw the empty answer matrix first. Then you know how many entries you must find, and you notice at once if something has gone wrong."
      },
      {
        "k": "Row by column",
        "ask": "Which row of the first matrix and which column of the second make this entry?",
        "tip": "Entry $(i, k)$ of $AB$ uses row $i$ of $A$ and column $k$ of $B$: multiply them in pairs and add."
      },
      {
        "k": "Keep the order",
        "ask": "Did I swap $AB$ for $BA$ anywhere, or use a rule for numbers that fails for matrices?",
        "tip": "$(A + B)^2 = A^2 + AB + BA + B^2$, not $A^2 + 2AB + B^2$. And $(AB)^T = B^TA^T$, with the order reversed."
      },
      {
        "k": "Check one entry",
        "ask": "Does one entry, worked out another way, agree?",
        "tip": "Recompute one entry, check that a symmetric answer really mirrors, or multiply back: $AA^{-1}$ must give $I$."
      }
    ],
    "cues": [
      [
        "find $AB$ and $BA$",
        "write the orders first: one product may not exist, or the two may have different orders"
      ],
      [
        "$A^2 - kA + lI = O$",
        "work out $A^2$ once, then compare entry by entry; to get $A^{-1}$, multiply the equation by $A^{-1}$"
      ],
      [
        "write $A$ as symmetric plus skew-symmetric",
        "$P = \\dfrac{1}{2}(A + A^T)$ and $Q = \\dfrac{1}{2}(A - A^T)$, then check $P + Q = A$"
      ],
      [
        "show that a matrix is skew-symmetric",
        "every diagonal entry is $0$ and each mirror pair has opposite signs: $a_{ji} = -a_{ij}$"
      ],
      [
        "two matrices are equal",
        "same order, then equate corresponding entries to get ordinary equations"
      ],
      [
        "prove a result about inverses or transposes",
        "go back to the definition: show the candidate works on both sides, $AB = BA = I$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"14\" y=\"40\" width=\"66\" height=\"44\" class=\"fw\"/><rect x=\"14\" y=\"40\" width=\"66\" height=\"44\" class=\"k1\"/><rect x=\"14\" y=\"40\" width=\"22\" height=\"22\" class=\"fo\"/><rect x=\"36\" y=\"40\" width=\"22\" height=\"22\" class=\"fo\"/><rect x=\"58\" y=\"40\" width=\"22\" height=\"22\" class=\"fo\"/><line x1=\"14\" y1=\"62\" x2=\"80\" y2=\"62\" class=\"m\"/><line x1=\"36\" y1=\"40\" x2=\"36\" y2=\"84\" class=\"m\"/><line x1=\"58\" y1=\"40\" x2=\"58\" y2=\"84\" class=\"m\"/><rect x=\"14\" y=\"40\" width=\"66\" height=\"44\" class=\"k1\"/><text x=\"47\" y=\"112\" text-anchor=\"middle\" class=\"tn\">2 × 3</text><text x=\"47\" y=\"28\" text-anchor=\"middle\" class=\"t\">A</text><text x=\"96\" y=\"68\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"112\" y=\"29\" width=\"44\" height=\"66\" class=\"fw\"/><rect x=\"112\" y=\"29\" width=\"44\" height=\"66\" class=\"k1\"/><rect x=\"134\" y=\"29\" width=\"22\" height=\"22\" class=\"fo\"/><rect x=\"134\" y=\"51\" width=\"22\" height=\"22\" class=\"fo\"/><rect x=\"134\" y=\"73\" width=\"22\" height=\"22\" class=\"fo\"/><line x1=\"112\" y1=\"51\" x2=\"156\" y2=\"51\" class=\"m\"/><line x1=\"112\" y1=\"73\" x2=\"156\" y2=\"73\" class=\"m\"/><line x1=\"134\" y1=\"29\" x2=\"134\" y2=\"95\" class=\"m\"/><rect x=\"112\" y=\"29\" width=\"44\" height=\"66\" class=\"k1\"/><text x=\"134\" y=\"112\" text-anchor=\"middle\" class=\"tn\">3 × 2</text><text x=\"134\" y=\"20\" text-anchor=\"middle\" class=\"t\">B</text><text x=\"172\" y=\"68\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"188\" y=\"40\" width=\"44\" height=\"44\" class=\"fw\"/><rect x=\"188\" y=\"40\" width=\"44\" height=\"44\" class=\"k1\"/><rect x=\"210\" y=\"40\" width=\"22\" height=\"22\" class=\"dot\"/><line x1=\"188\" y1=\"62\" x2=\"232\" y2=\"62\" class=\"m\"/><line x1=\"210\" y1=\"40\" x2=\"210\" y2=\"84\" class=\"m\"/><rect x=\"188\" y=\"40\" width=\"44\" height=\"44\" class=\"k1\"/><text x=\"210\" y=\"112\" text-anchor=\"middle\" class=\"tg\">2 × 2</text><text x=\"210\" y=\"28\" text-anchor=\"middle\" class=\"t\">AB</text><text x=\"60\" y=\"140\" text-anchor=\"start\" class=\"to\">inner numbers match: 3 = 3</text><text x=\"60\" y=\"158\" text-anchor=\"start\" class=\"ts\">outer numbers give the order</text><line x1=\"61\" y1=\"116\" x2=\"61\" y2=\"124\" class=\"a\"/><line x1=\"121\" y1=\"116\" x2=\"121\" y2=\"124\" class=\"a\"/><line x1=\"61\" y1=\"124\" x2=\"121\" y2=\"124\" class=\"a\"/><text x=\"250\" y=\"56\" text-anchor=\"start\" class=\"ts\">row 1</text><text x=\"250\" y=\"70\" text-anchor=\"start\" class=\"ts\">with</text><text x=\"250\" y=\"84\" text-anchor=\"start\" class=\"ts\">column 2</text></svg>",
    "cap": "Row 1 of A with column 2 of B makes entry (1, 2) of AB"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is the product $AB$ defined only when the number of columns of $A$ equals the number of rows of $B$?",
      "hint": "Entry $(i, k)$ pairs each entry of row $i$ of $A$ with an entry of column $k$ of $B$. How long is a row of $A$? How long is a column of $B$? What if they differ?",
      "answer": "Each entry of $AB$ is made by pairing the entries of a row of $A$ with those of a column of $B$, one by one, and adding the products. A row of $A$ has as many entries as $A$ has columns, and a column of $B$ has as many entries as $B$ has rows. If these two numbers differ, some entries have no partner, so the sum cannot be formed and the product is not defined.",
      "fig": "<svg viewBox=\"0 0 290 160\"><text x=\"20\" y=\"22\" text-anchor=\"start\" class=\"tn\">row of A</text><rect x=\"20\" y=\"30\" width=\"140\" height=\"28\" class=\"fn\"/><rect x=\"20\" y=\"30\" width=\"140\" height=\"28\" class=\"k1\"/><text x=\"38\" y=\"49\" text-anchor=\"middle\" class=\"t\">a₁</text><text x=\"73\" y=\"49\" text-anchor=\"middle\" class=\"t\">a₂</text><text x=\"108\" y=\"49\" text-anchor=\"middle\" class=\"t\">a₃</text><text x=\"143\" y=\"49\" text-anchor=\"middle\" class=\"t\">a₄</text><text x=\"20\" y=\"128\" text-anchor=\"start\" class=\"to\">column of B, laid flat</text><rect x=\"20\" y=\"82\" width=\"140\" height=\"28\" class=\"fo\"/><rect x=\"20\" y=\"82\" width=\"140\" height=\"28\" class=\"a\"/><text x=\"38\" y=\"101\" text-anchor=\"middle\" class=\"t\">b₁</text><text x=\"73\" y=\"101\" text-anchor=\"middle\" class=\"t\">b₂</text><text x=\"108\" y=\"101\" text-anchor=\"middle\" class=\"t\">b₃</text><line x1=\"38\" y1=\"60\" x2=\"38\" y2=\"80\" class=\"m d\"/><line x1=\"73\" y1=\"60\" x2=\"73\" y2=\"80\" class=\"m d\"/><line x1=\"108\" y1=\"60\" x2=\"108\" y2=\"80\" class=\"m d\"/><text x=\"184\" y=\"56\" text-anchor=\"start\" class=\"ts\">Multiply in pairs,</text><text x=\"184\" y=\"70\" text-anchor=\"start\" class=\"ts\">then add</text><text x=\"145\" y=\"152\" text-anchor=\"middle\" class=\"ts\">How many pairs can be formed?</text></svg>",
      "cap": "Pair a row of A with a column of B, entry by entry"
    },
    {
      "type": "flaw",
      "q": "A student says: \"$AB = O$, so $A = O$ or $B = O$, just as for numbers.\" Find the flaw and give an example.",
      "hint": "Try two non-zero $2 \\times 2$ matrices. Make each row of $A$ a multiple of $(1, 1)$, and make each column of $B$ add up to zero.",
      "answer": "For numbers, $ab = 0$ forces $a = 0$ or $b = 0$ because a non-zero number can be divided out. Matrices have no such rule. For example, $A = \\begin{bmatrix} 1 & 1 \\\\ 2 & 2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}$ are both non-zero, yet every row of $A$ times every column of $B$ gives $0$, so $AB = O$. (Here $BA \\ne O$, another reminder that order matters.)"
    },
    {
      "type": "predict",
      "q": "Predict without multiplying: if $A$ is $3 \\times 2$ and $B$ is $2 \\times 3$, what are the orders of $AB$ and $BA$? Can $AB = BA$ ever happen here?",
      "hint": "Use the rule $(m \\times n)(n \\times p) = m \\times p$ twice. Can two matrices of different orders be equal?",
      "answer": "$AB$ is $(3 \\times 2)(2 \\times 3) = 3 \\times 3$, and $BA$ is $(2 \\times 3)(3 \\times 2) = 2 \\times 2$. Matrices of different orders are never equal, so $AB \\ne BA$ whatever the entries are. Both products exist here, but they are not even the same size.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"30\" y=\"30\" width=\"40\" height=\"60\" class=\"fn\"/><rect x=\"30\" y=\"30\" width=\"40\" height=\"60\" class=\"k1\"/><line x1=\"30\" y1=\"50\" x2=\"70\" y2=\"50\" class=\"m\"/><line x1=\"30\" y1=\"70\" x2=\"70\" y2=\"70\" class=\"m\"/><line x1=\"50\" y1=\"30\" x2=\"50\" y2=\"90\" class=\"m\"/><rect x=\"30\" y=\"30\" width=\"40\" height=\"60\" class=\"k1\"/><text x=\"50\" y=\"104\" text-anchor=\"middle\" class=\"tn\">3 × 2</text><text x=\"50\" y=\"20\" text-anchor=\"middle\" class=\"t\">A</text><rect x=\"110\" y=\"40\" width=\"60\" height=\"40\" class=\"fn\"/><rect x=\"110\" y=\"40\" width=\"60\" height=\"40\" class=\"k1\"/><line x1=\"110\" y1=\"60\" x2=\"170\" y2=\"60\" class=\"m\"/><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"80\" class=\"m\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"80\" class=\"m\"/><rect x=\"110\" y=\"40\" width=\"60\" height=\"40\" class=\"k1\"/><text x=\"140\" y=\"104\" text-anchor=\"middle\" class=\"tn\">2 × 3</text><text x=\"140\" y=\"30\" text-anchor=\"middle\" class=\"t\">B</text><text x=\"214\" y=\"56\" text-anchor=\"start\" class=\"to\">AB is ?</text><text x=\"214\" y=\"82\" text-anchor=\"start\" class=\"to\">BA is ?</text><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"ts\">Write the orders side by side first</text></svg>",
      "cap": "The shapes of A and B"
    },
    {
      "type": "whatif",
      "q": "What if $A$ and $B$ are symmetric matrices of the same order: must $AB$ be symmetric? What extra condition makes it symmetric?",
      "hint": "Find $(AB)^T$ using the reversal rule, then use $A^T = A$ and $B^T = B$. Compare the result with $AB$.",
      "answer": "$(AB)^T = B^TA^T = BA$. So $AB$ is symmetric exactly when $AB = BA$. In general it is not: with $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix}$, both symmetric, $AB = \\begin{bmatrix} 1 & 4 \\\\ 2 & 2 \\end{bmatrix}$, which is not symmetric.",
      "fig": "<svg viewBox=\"0 0 290 120\"><text x=\"40\" y=\"22\" text-anchor=\"middle\" class=\"t\">A</text><rect x=\"42\" y=\"35\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"16\" y=\"57\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M18 34 h-4 v44 h4\" class=\"k1\"/><path d=\"M62 34 h4 v44 h-4\" class=\"k1\"/><text x=\"27\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"53\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"27\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"53\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"130\" y=\"22\" text-anchor=\"middle\" class=\"t\">B</text><rect x=\"132\" y=\"35\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"106\" y=\"57\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M108 34 h-4 v44 h4\" class=\"k1\"/><path d=\"M152 34 h4 v44 h-4\" class=\"k1\"/><text x=\"117\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"143\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"117\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"143\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"200\" y=\"52\" text-anchor=\"start\" class=\"tn\">(AB)ᵀ = ?</text><text x=\"200\" y=\"72\" text-anchor=\"start\" class=\"ts\">Is it AB?</text><text x=\"145\" y=\"108\" text-anchor=\"middle\" class=\"ts\">shaded: a mirror pair</text></svg>",
      "cap": "Two symmetric matrices: each mirrors across its diagonal"
    },
    {
      "type": "compare",
      "q": "Compare a diagonal matrix, a scalar matrix and the identity matrix. Which is a special case of which, and what does each do when it multiplies a $2 \\times 2$ matrix $A$ from the left?",
      "hint": "Write a general one of each kind and multiply it by $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$. Watch what happens to each row.",
      "answer": "Every identity matrix is a scalar matrix ($k = 1$), and every scalar matrix is a diagonal matrix (equal diagonal entries). $\\begin{bmatrix} p & 0 \\\\ 0 & q \\end{bmatrix}A$ multiplies row 1 of $A$ by $p$ and row 2 by $q$. A scalar matrix $kI$ gives $kA$, so it scales every entry by $k$. The identity gives $IA = A$, leaving $A$ unchanged.",
      "fig": "<svg viewBox=\"0 0 290 120\"><path d=\"M24 30 h-4 v40 h4\" class=\"k1\"/><path d=\"M68 30 h4 v40 h-4\" class=\"k1\"/><text x=\"33\" y=\"44.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"59\" y=\"44.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"33\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"59\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"46\" y=\"92\" text-anchor=\"middle\" class=\"tn\">diagonal</text><path d=\"M122 30 h-4 v40 h4\" class=\"k1\"/><path d=\"M166 30 h4 v40 h-4\" class=\"k1\"/><text x=\"131\" y=\"44.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"157\" y=\"44.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"131\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"157\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"144\" y=\"92\" text-anchor=\"middle\" class=\"tn\">scalar</text><path d=\"M220 30 h-4 v40 h4\" class=\"k1\"/><path d=\"M264 30 h4 v40 h-4\" class=\"k1\"/><text x=\"229\" y=\"44.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"255\" y=\"44.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"229\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"255\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"242\" y=\"92\" text-anchor=\"middle\" class=\"tn\">identity</text><text x=\"145\" y=\"114\" text-anchor=\"middle\" class=\"ts\">Each one times A, with A on the right</text></svg>",
      "cap": "One example of each kind"
    },
    {
      "type": "why",
      "q": "Why must every diagonal entry of a skew-symmetric matrix be zero?",
      "hint": "Skew-symmetric means $a_{ji} = -a_{ij}$ for all $i, j$. What does this say when $j = i$?",
      "answer": "Skew-symmetric means $A^T = -A$, that is $a_{ji} = -a_{ij}$ for every $i$ and $j$. Put $j = i$: then $a_{ii} = -a_{ii}$, so $2a_{ii} = 0$ and $a_{ii} = 0$. A diagonal entry is its own mirror image, and the only number equal to its own negative is $0$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"32\" y=\"25\" width=\"28\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"64\" y=\"51\" width=\"28\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"96\" y=\"77\" width=\"28\" height=\"24\" rx=\"3\" class=\"fo\"/><path d=\"M34 24 h-4 v78 h4\" class=\"k1\"/><path d=\"M122 24 h4 v78 h-4\" class=\"k1\"/><text x=\"46\" y=\"41.5\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"78\" y=\"41.5\" text-anchor=\"middle\" class=\"t\">p</text><text x=\"110\" y=\"41.5\" text-anchor=\"middle\" class=\"t\">q</text><text x=\"46\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−p</text><text x=\"78\" y=\"67.5\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"110\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">r</text><text x=\"46\" y=\"93.5\" text-anchor=\"middle\" class=\"t\">−q</text><text x=\"78\" y=\"93.5\" text-anchor=\"middle\" class=\"t\">−r</text><text x=\"110\" y=\"93.5\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"50\" text-anchor=\"start\" class=\"tn\">mirror of p is −p</text><text x=\"150\" y=\"76\" text-anchor=\"start\" class=\"ts\">Each diagonal entry</text><text x=\"150\" y=\"90\" text-anchor=\"start\" class=\"ts\">is its own mirror</text><text x=\"145\" y=\"130\" text-anchor=\"middle\" class=\"ts\">What must ? be?</text></svg>",
      "cap": "In a skew-symmetric matrix, mirror entries have opposite signs"
    },
    {
      "type": "real",
      "q": "A shop sells pens, notebooks and geometry boxes. The sales on Monday and Tuesday form a $2 \\times 3$ matrix $S$ (rows: days, columns: items), and the prices form a $3 \\times 1$ column $P$. What does $SP$ mean? Why does $PS$ not make sense?",
      "hint": "Write out the first entry of $SP$ in words: what is multiplied by what, and what is added? Then check the orders for $PS$.",
      "answer": "Row 1 of $S$ times $P$ is (pens sold $\\times$ pen price) $+$ (notebooks $\\times$ notebook price) $+$ (boxes $\\times$ box price), the total money taken on Monday. So $SP$ is a $2 \\times 1$ column of daily takings. For example, sales $(4, 6, 1)$ and $(3, 2, 2)$ at prices ₹10, ₹40, ₹60 give ₹340 and ₹230. $PS$ would be $(3 \\times 1)(2 \\times 3)$, which is not defined because $1 \\ne 2$.",
      "fig": "<svg viewBox=\"0 0 296 140\"><text x=\"76\" y=\"18\" text-anchor=\"middle\" class=\"tn\">S (sales)</text><text x=\"46\" y=\"36\" text-anchor=\"middle\" class=\"ts\">pen</text><text x=\"76\" y=\"36\" text-anchor=\"middle\" class=\"ts\">book</text><text x=\"106\" y=\"36\" text-anchor=\"middle\" class=\"ts\">box</text><text x=\"26\" y=\"58\" text-anchor=\"end\" class=\"ts\">Mon</text><text x=\"26\" y=\"80\" text-anchor=\"end\" class=\"ts\">Tue</text><path d=\"M35 42 h-4 v44 h4\" class=\"k1\"/><path d=\"M117 42 h4 v44 h-4\" class=\"k1\"/><text x=\"46\" y=\"57.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"76\" y=\"57.5\" text-anchor=\"middle\" class=\"t\">6</text><text x=\"106\" y=\"57.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"46\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"76\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"106\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"140\" y=\"64\" text-anchor=\"middle\" class=\"t\">×</text><text x=\"206\" y=\"18\" text-anchor=\"middle\" class=\"to\">P (price)</text><text x=\"182\" y=\"52\" text-anchor=\"end\" class=\"ts\">pen</text><text x=\"182\" y=\"74\" text-anchor=\"end\" class=\"ts\">book</text><text x=\"182\" y=\"96\" text-anchor=\"end\" class=\"ts\">box</text><path d=\"M192 36 h-4 v66 h4\" class=\"k1\"/><path d=\"M220 36 h4 v66 h-4\" class=\"k1\"/><text x=\"206\" y=\"51.5\" text-anchor=\"middle\" class=\"t\">10</text><text x=\"206\" y=\"73.5\" text-anchor=\"middle\" class=\"t\">40</text><text x=\"206\" y=\"95.5\" text-anchor=\"middle\" class=\"t\">60</text><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"ts\">What does each entry of SP add up?</text></svg>",
      "cap": "Sales by day, and price of each item"
    },
    {
      "type": "flaw",
      "q": "A student writes $(A + B)(A - B) = A^2 - B^2$ for square matrices $A$ and $B$ of the same order. Find the flaw.",
      "hint": "Expand the product term by term, keeping every product in its order. Which two middle terms appear, and when do they cancel?",
      "answer": "Expanding with the order kept: $(A + B)(A - B) = A^2 - AB + BA - B^2$. The middle terms cancel only if $AB = BA$. For example, with $A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}$, $(A + B)(A - B) = \\begin{bmatrix} -1 & 2 \\\\ -2 & 1 \\end{bmatrix}$ but $A^2 - B^2 = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$."
    }
  ],
  "worked": [
    {
      "title": "A matrix equation gives the inverse",
      "level": "Board 5 marks",
      "q": "If $A = \\begin{bmatrix} 3 & -2 \\\\ 4 & -2 \\end{bmatrix}$, find $k$ such that $A^2 = kA - 2I$. Hence find $A^{-1}$.",
      "hard": "The first part is careful arithmetic with four equations that must all give the same $k$. The second part asks for an inverse in a chapter that has no formula for it, so you must use the equation itself.",
      "steps": [
        {
          "move": "Read",
          "think": "$A$ is $2 \\times 2$, so $A^2$, $kA$ and $I$ are all $2 \\times 2$. Equal matrices means four equal entries, so I will get four equations in one unknown $k$.",
          "write": "Need: $A^2 = kA - 2I$, entry by entry."
        },
        {
          "move": "Do",
          "think": "Row by column. Row 1 $(3, -2)$ with column 1 $(3, 4)$: $9 - 8 = 1$. Row 1 with column 2 $(-2, -2)$: $-6 + 4 = -2$. Row 2 $(4, -2)$ with column 1: $12 - 8 = 4$. Row 2 with column 2: $-8 + 4 = -4$.",
          "write": "$A^2 = \\begin{bmatrix} 3 & -2 \\\\ 4 & -2 \\end{bmatrix}\\begin{bmatrix} 3 & -2 \\\\ 4 & -2 \\end{bmatrix} = \\begin{bmatrix} 1 & -2 \\\\ 4 & -4 \\end{bmatrix}$",
          "fig": "<svg viewBox=\"0 0 296 130\"><rect x=\"12\" y=\"31\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"40\" y=\"31\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M14 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M62 30 h4 v44 h-4\" class=\"k1\"/><text x=\"24\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"52\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"24\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"52\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−2</text><rect x=\"80\" y=\"31\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"80\" y=\"53\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M82 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M130 30 h4 v44 h-4\" class=\"k1\"/><text x=\"92\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"120\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"92\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"120\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"152\" y=\"56\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"168\" y=\"31\" width=\"26\" height=\"20\" rx=\"3\" class=\"dot\"/><path d=\"M170 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M222 30 h4 v44 h-4\" class=\"k1\"/><text x=\"181\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"211\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"181\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"211\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−4</text><text x=\"148\" y=\"104\" text-anchor=\"middle\" class=\"to\">row 1 × column 1: 3 × 3 + (−2) × 4 = 1</text><text x=\"148\" y=\"122\" text-anchor=\"middle\" class=\"ts\">repeat for the other three entries</text></svg>",
          "cap": "Row by column for the first entry of A²"
        },
        {
          "move": "Do",
          "think": "The right side: $kA - 2I$ subtracts 2 only on the diagonal.",
          "write": "$kA - 2I = \\begin{bmatrix} 3k - 2 & -2k \\\\ 4k & -2k - 2 \\end{bmatrix}$. Equate: $3k - 2 = 1$, $-2k = -2$, $4k = 4$, $-2k - 2 = -4$. All give $k = 1$."
        },
        {
          "move": "Idea",
          "think": "So $A^2 - A + 2I = O$. If $A^{-1}$ exists, I can multiply the whole equation by it: $A^2$ becomes $A$, $A$ becomes $I$, and $I$ becomes $A^{-1}$.",
          "write": "$A^{-1}(A^2 - A + 2I) = O \\Rightarrow A - I + 2A^{-1} = O \\Rightarrow A^{-1} = \\dfrac{1}{2}(I - A)$"
        },
        {
          "move": "Do",
          "think": "Work it out: $I - A = \\begin{bmatrix} 1 - 3 & 0 + 2 \\\\ 0 - 4 & 1 + 2 \\end{bmatrix}$.",
          "write": "$A^{-1} = \\dfrac{1}{2}\\begin{bmatrix} -2 & 2 \\\\ -4 & 3 \\end{bmatrix} = \\begin{bmatrix} -1 & 1 \\\\ -2 & \\tfrac{3}{2} \\end{bmatrix}$"
        },
        {
          "move": "Check",
          "think": "Multiply back. Row 1 of $A$ with column 1: $-3 + 4 = 1$. Row 1 with column 2: $3 - 3 = 0$. Row 2 with column 1: $-4 + 4 = 0$. Row 2 with column 2: $4 - 3 = 1$. That is $I$.",
          "write": "$AA^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$ ✓",
          "fig": "<svg viewBox=\"0 0 296 110\"><path d=\"M12 28 h-4 v44 h4\" class=\"k1\"/><path d=\"M60 28 h4 v44 h-4\" class=\"k1\"/><text x=\"22\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"50\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"22\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"50\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">−2</text><path d=\"M80 28 h-4 v44 h4\" class=\"k1\"/><path d=\"M136 28 h4 v44 h-4\" class=\"k1\"/><text x=\"92\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"124\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"92\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"124\" y=\"65.5\" text-anchor=\"middle\" class=\"t\">3/2</text><text x=\"152\" y=\"54\" text-anchor=\"middle\" class=\"t\">=</text><path d=\"M170 28 h-4 v44 h4\" class=\"k1\"/><path d=\"M214 28 h4 v44 h-4\" class=\"k1\"/><text x=\"179\" y=\"43.5\" text-anchor=\"middle\" class=\"tg\">1</text><text x=\"205\" y=\"43.5\" text-anchor=\"middle\" class=\"tg\">0</text><text x=\"179\" y=\"65.5\" text-anchor=\"middle\" class=\"tg\">0</text><text x=\"205\" y=\"65.5\" text-anchor=\"middle\" class=\"tg\">1</text><text x=\"236\" y=\"54\" text-anchor=\"start\" class=\"tg\">= I</text><text x=\"148\" y=\"98\" text-anchor=\"middle\" class=\"ts\">multiply back to check</text></svg>",
          "cap": "A times the answer gives I"
        }
      ],
      "answer": "$k = 1$, and $A^{-1} = \\dfrac{1}{2}\\begin{bmatrix} -2 & 2 \\\\ -4 & 3 \\end{bmatrix}$.",
      "carry": "A matrix equation such as $A^2 - A + 2I = O$ is a tool: multiply it by $A^{-1}$ to get the inverse without any formula. Always multiply back to check that you get $I$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><text x=\"14\" y=\"52\" text-anchor=\"start\" class=\"t\">A =</text><path d=\"M46 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M94 30 h4 v44 h-4\" class=\"k1\"/><text x=\"56\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"84\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"56\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"84\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"70\" y=\"92\" text-anchor=\"middle\" class=\"ts\">2 × 2</text><text x=\"124\" y=\"44\" text-anchor=\"start\" class=\"tn\">A² = kA − 2I</text><text x=\"124\" y=\"66\" text-anchor=\"start\" class=\"ts\">both sides 2 × 2</text><text x=\"124\" y=\"82\" text-anchor=\"start\" class=\"ts\">4 entries, 4 equations</text><text x=\"124\" y=\"98\" text-anchor=\"start\" class=\"to\">one unknown k</text></svg>",
      "cap": "A is 2 × 2, so the equation is four equations"
    },
    {
      "title": "Symmetric plus skew-symmetric, in exactly one way",
      "level": "Board 5 marks",
      "q": "Show that every square matrix $A$ can be written as $P + Q$ with $P$ symmetric and $Q$ skew-symmetric, and that this can be done in only one way. Then do it for $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$.",
      "hard": "Most students remember the formulas $\\dfrac{1}{2}(A + A^T)$ and $\\dfrac{1}{2}(A - A^T)$ but cannot say where they come from, and so cannot prove that the split is unique.",
      "steps": [
        {
          "move": "Recall",
          "think": "I need three transpose rules: transposing twice gives back the matrix, the transpose of a sum is the sum of transposes, and a number comes out of a transpose.",
          "write": "$(A^T)^T = A$, $(A + B)^T = A^T + B^T$, $(kA)^T = kA^T$"
        },
        {
          "move": "Idea",
          "think": "Work backwards. Suppose $A = P + Q$ already, with $P^T = P$ and $Q^T = -Q$. Transpose both sides. Then I have two equations in $P$ and $Q$ and can solve them like ordinary simultaneous equations.",
          "write": "$A = P + Q$ and $A^T = P^T + Q^T = P - Q$"
        },
        {
          "move": "Do",
          "think": "Add the two equations to get $P$, subtract them to get $Q$. Since $P$ and $Q$ are forced to be these, there is only one possible split. That is the uniqueness.",
          "write": "$P = \\dfrac{1}{2}(A + A^T)$, $Q = \\dfrac{1}{2}(A - A^T)$: the only possible choice."
        },
        {
          "move": "Reason",
          "think": "Now show that this choice really works: $P$ must be symmetric and $Q$ skew-symmetric, and they must add to $A$.",
          "write": "$P^T = \\dfrac{1}{2}(A^T + A) = P$, $Q^T = \\dfrac{1}{2}(A^T - A) = -Q$, $P + Q = A$."
        },
        {
          "move": "Do",
          "think": "For the given matrix, $A^T$ swaps the off-diagonal entries 5 and 1.",
          "write": "$A^T = \\begin{bmatrix} 3 & 1 \\\\ 5 & -1 \\end{bmatrix}$, $P = \\dfrac{1}{2}\\begin{bmatrix} 6 & 6 \\\\ 6 & -2 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}$, $Q = \\dfrac{1}{2}\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$",
          "fig": "<svg viewBox=\"0 0 296 120\"><text x=\"36\" y=\"20\" text-anchor=\"middle\" class=\"tn\">P</text><rect x=\"38\" y=\"31\" width=\"24\" height=\"20\" rx=\"3\" class=\"fn\"/><rect x=\"10\" y=\"53\" width=\"24\" height=\"20\" rx=\"3\" class=\"fn\"/><path d=\"M12 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M60 30 h4 v44 h-4\" class=\"k1\"/><text x=\"22\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"50\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"22\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"50\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"36\" y=\"92\" text-anchor=\"middle\" class=\"ts\">symmetric</text><text x=\"82\" y=\"56\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"126\" y=\"20\" text-anchor=\"middle\" class=\"to\">Q</text><rect x=\"100\" y=\"31\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"128\" y=\"53\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M102 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M150 30 h4 v44 h-4\" class=\"k1\"/><text x=\"112\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"140\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"112\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"140\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"126\" y=\"92\" text-anchor=\"middle\" class=\"ts\">skew</text><text x=\"172\" y=\"56\" text-anchor=\"middle\" class=\"t\">=</text><text x=\"218\" y=\"20\" text-anchor=\"middle\" class=\"tg\">A</text><path d=\"M194 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M242 30 h4 v44 h-4\" class=\"k1\"/><text x=\"204\" y=\"45.5\" text-anchor=\"middle\" class=\"tg\">3</text><text x=\"232\" y=\"45.5\" text-anchor=\"middle\" class=\"tg\">5</text><text x=\"204\" y=\"67.5\" text-anchor=\"middle\" class=\"tg\">1</text><text x=\"232\" y=\"67.5\" text-anchor=\"middle\" class=\"tg\">−1</text><text x=\"148\" y=\"112\" text-anchor=\"middle\" class=\"ts\">mirror pairs equal in P, opposite in Q</text></svg>",
          "cap": "The split for the given matrix"
        },
        {
          "move": "Check",
          "think": "$P$ mirrors across its diagonal (3 and 3). $Q$ has zeros on the diagonal and opposite signs in the mirror places (2 and $-2$). Adding gives back $A$.",
          "write": "$P + Q = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix} = A$ ✓"
        }
      ],
      "answer": "$A = P + Q$ with $P = \\dfrac{1}{2}(A + A^T)$ symmetric and $Q = \\dfrac{1}{2}(A - A^T)$ skew-symmetric, and no other split is possible. For the given matrix, $P = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}$ and $Q = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$.",
      "carry": "To prove that something is unique, assume it exists and work backwards to a formula for it. The same formula then serves as the construction.",
      "fig": "<svg viewBox=\"0 0 290 130\"><text x=\"14\" y=\"56\" text-anchor=\"start\" class=\"t\">A =</text><rect x=\"72\" y=\"35\" width=\"24\" height=\"20\" rx=\"3\" class=\"fn\"/><rect x=\"44\" y=\"57\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M46 34 h-4 v44 h4\" class=\"k1\"/><path d=\"M94 34 h4 v44 h-4\" class=\"k1\"/><text x=\"56\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"84\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"56\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"84\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">−1</text><line x1=\"112\" y1=\"56\" x2=\"160\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"136\" y=\"46\" text-anchor=\"middle\" class=\"ts\">flip</text><text x=\"166\" y=\"56\" text-anchor=\"start\" class=\"t\">Aᵀ =</text><rect x=\"230\" y=\"35\" width=\"24\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"202\" y=\"57\" width=\"24\" height=\"20\" rx=\"3\" class=\"fn\"/><path d=\"M204 34 h-4 v44 h4\" class=\"k1\"/><path d=\"M252 34 h4 v44 h-4\" class=\"k1\"/><text x=\"214\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"242\" y=\"49.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"214\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"242\" y=\"71.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"145\" y=\"108\" text-anchor=\"middle\" class=\"ts\">the diagonal stays, mirror entries swap</text><text x=\"145\" y=\"124\" text-anchor=\"middle\" class=\"tn\">A = P + Q, Aᵀ = P − Q</text></svg>",
      "cap": "Transposing flips A across its main diagonal"
    },
    {
      "title": "Powers of a rotation matrix",
      "level": "JEE Main · HOTS",
      "q": "Let $A_\\theta = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$. Show that $A_\\alpha A_\\beta = A_{\\alpha + \\beta}$. Hence find the smallest positive integer $n$ for which $(A_{\\pi/6})^n = I$.",
      "hard": "Multiplying out $(A_{\\pi/6})^n$ directly is hopeless. You need to see what the matrix does, prove one clean rule, and let the rule do the work.",
      "steps": [
        {
          "move": "Picture",
          "think": "This matrix turns the point $(1, 0)$ into $(\\cos\\theta, \\sin\\theta)$ and $(0, 1)$ into $(-\\sin\\theta, \\cos\\theta)$. It rotates the plane through $\\theta$. Rotating by $\\beta$ and then by $\\alpha$ should be the same as rotating by $\\alpha + \\beta$.",
          "write": "Guess: $A_\\alpha A_\\beta = A_{\\alpha + \\beta}$."
        },
        {
          "move": "Do",
          "think": "Prove it row by column. Entry $(1,1)$: $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$, which is $\\cos(\\alpha + \\beta)$. Entry $(2,1)$: $\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta = \\sin(\\alpha + \\beta)$.",
          "write": "$A_\\alpha A_\\beta = \\begin{bmatrix} \\cos(\\alpha + \\beta) & -\\sin(\\alpha + \\beta) \\\\ \\sin(\\alpha + \\beta) & \\cos(\\alpha + \\beta) \\end{bmatrix} = A_{\\alpha + \\beta}$"
        },
        {
          "move": "Reason",
          "think": "Apply the rule again and again: $A_\\theta A_\\theta = A_{2\\theta}$, then $A_{2\\theta}A_\\theta = A_{3\\theta}$, and so on.",
          "write": "$(A_\\theta)^n = A_{n\\theta}$"
        },
        {
          "move": "Do",
          "think": "I need $A_{n\\pi/6} = I$, that is $\\cos\\dfrac{n\\pi}{6} = 1$ and $\\sin\\dfrac{n\\pi}{6} = 0$. That needs $\\dfrac{n\\pi}{6}$ to be a multiple of $2\\pi$, so $n$ must be a multiple of 12.",
          "write": "$\\dfrac{n\\pi}{6} = 2\\pi m \\Rightarrow n = 12m$; smallest positive $n = 12$.",
          "fig": "<svg viewBox=\"0 0 300 180\"><line x1=\"64\" y1=\"90\" x2=\"200\" y2=\"90\" class=\"m\"/><line x1=\"130\" y1=\"18\" x2=\"130\" y2=\"162\" class=\"m\"/><circle cx=\"130\" cy=\"90\" r=\"60\" class=\"k1\"/><circle cx=\"190\" cy=\"90\" r=\"5.5\" class=\"dot\"/><circle cx=\"182\" cy=\"60\" r=\"3\" class=\"m\"/><circle cx=\"160\" cy=\"38\" r=\"3\" class=\"m\"/><circle cx=\"130\" cy=\"30\" r=\"3\" class=\"m\"/><circle cx=\"100\" cy=\"38\" r=\"3\" class=\"m\"/><circle cx=\"78\" cy=\"60\" r=\"3\" class=\"m\"/><circle cx=\"70\" cy=\"90\" r=\"5\" class=\"ink\"/><circle cx=\"78\" cy=\"120\" r=\"3\" class=\"m\"/><circle cx=\"100\" cy=\"142\" r=\"3\" class=\"m\"/><circle cx=\"130\" cy=\"150\" r=\"3\" class=\"m\"/><circle cx=\"160\" cy=\"142\" r=\"3\" class=\"m\"/><circle cx=\"182\" cy=\"120\" r=\"3\" class=\"m\"/><path d=\"M201.9 86.4 A72 72 0 0 0 194.1 57.2\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"210.8\" y=\"60.6\" text-anchor=\"start\" class=\"to\">30°</text><text x=\"204\" y=\"106\" text-anchor=\"start\" class=\"ts\">start, and</text><text x=\"204\" y=\"122\" text-anchor=\"start\" class=\"tg\">back after 12</text><text x=\"60\" y=\"112\" text-anchor=\"end\" class=\"tn\">6 turns</text><text x=\"60\" y=\"128\" text-anchor=\"end\" class=\"tn\">give −I</text><text x=\"130\" y=\"174\" text-anchor=\"middle\" class=\"ts\">12 × 30° = 360°</text></svg>",
          "cap": "Steps of 30°: back to the start after 12, at −I after 6"
        },
        {
          "move": "Check",
          "think": "Is a smaller $n$ possible? $n = 6$ gives $A_\\pi$, with $\\cos\\pi = -1$, so it is $-I$, not $I$. Twelve turns of $30°$ make one full turn of $360°$. That fits.",
          "write": "$(A_{\\pi/6})^6 = A_\\pi = -I \\ne I$; $(A_{\\pi/6})^{12} = A_{2\\pi} = I$ ✓"
        }
      ],
      "answer": "$A_\\alpha A_\\beta = A_{\\alpha + \\beta}$, so $(A_\\theta)^n = A_{n\\theta}$, and the smallest positive $n$ with $(A_{\\pi/6})^n = I$ is $n = 12$.",
      "carry": "For powers of a matrix, look for a rule such as $A_\\alpha A_\\beta = A_{\\alpha + \\beta}$ or a pattern in $A^2$ and $A^3$. One proved rule replaces many multiplications.",
      "fig": "<svg viewBox=\"0 0 290 180\"><line x1=\"10\" y1=\"92\" x2=\"160\" y2=\"92\" class=\"m\"/><line x1=\"80\" y1=\"20\" x2=\"80\" y2=\"166\" class=\"m\"/><circle cx=\"80\" cy=\"92\" r=\"58\" class=\"m d\"/><line x1=\"80\" y1=\"92\" x2=\"138\" y2=\"92\" class=\"k w3\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"92\" x2=\"127.9\" y2=\"59.3\" class=\"a w3\" marker-end=\"url(#ao)\"/><path d=\"M102 92 A22 22 0 0 0 98.2 79.6\" class=\"a\"/><text x=\"116\" y=\"87\" text-anchor=\"start\" class=\"to\">θ</text><text x=\"140\" y=\"108\" text-anchor=\"start\" class=\"ts\">(1, 0)</text><text x=\"136.1\" y=\"53.6\" text-anchor=\"start\" class=\"to\">(cos θ, sin θ)</text><text x=\"176\" y=\"120\" text-anchor=\"start\" class=\"ts\">The matrix turns</text><text x=\"176\" y=\"134\" text-anchor=\"start\" class=\"ts\">each point through θ</text><text x=\"176\" y=\"160\" text-anchor=\"start\" class=\"tn\">then β, then α?</text></svg>",
      "cap": "A_θ rotates the point (1, 0) through θ"
    }
  ],
  "stuck": [
    {
      "move": "Draw the orders as boxes",
      "how": "Write the order under each matrix and draw each as a box of that shape. The inner numbers must match, and the outer numbers give the answer's order.",
      "eg": "$(2 \\times 3)(3 \\times 4)$: the inner 3s match, so the product exists, and the outer numbers give a $2 \\times 4$ answer.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"14\" y=\"32\" width=\"54\" height=\"36\" class=\"fw\"/><rect x=\"14\" y=\"32\" width=\"54\" height=\"36\" class=\"k1\"/><line x1=\"14\" y1=\"50\" x2=\"68\" y2=\"50\" class=\"m\"/><line x1=\"32\" y1=\"32\" x2=\"32\" y2=\"68\" class=\"m\"/><line x1=\"50\" y1=\"32\" x2=\"50\" y2=\"68\" class=\"m\"/><rect x=\"14\" y=\"32\" width=\"54\" height=\"36\" class=\"k1\"/><text x=\"41\" y=\"92\" text-anchor=\"middle\" class=\"tn\">2 × 3</text><text x=\"78\" y=\"54\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"92\" y=\"23\" width=\"72\" height=\"54\" class=\"fw\"/><rect x=\"92\" y=\"23\" width=\"72\" height=\"54\" class=\"k1\"/><line x1=\"92\" y1=\"41\" x2=\"164\" y2=\"41\" class=\"m\"/><line x1=\"92\" y1=\"59\" x2=\"164\" y2=\"59\" class=\"m\"/><line x1=\"110\" y1=\"23\" x2=\"110\" y2=\"77\" class=\"m\"/><line x1=\"128\" y1=\"23\" x2=\"128\" y2=\"77\" class=\"m\"/><line x1=\"146\" y1=\"23\" x2=\"146\" y2=\"77\" class=\"m\"/><rect x=\"92\" y=\"23\" width=\"72\" height=\"54\" class=\"k1\"/><text x=\"128\" y=\"92\" text-anchor=\"middle\" class=\"tn\">3 × 4</text><text x=\"180\" y=\"54\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"196\" y=\"32\" width=\"72\" height=\"36\" class=\"fg\"/><rect x=\"196\" y=\"32\" width=\"72\" height=\"36\" class=\"k1\"/><line x1=\"196\" y1=\"50\" x2=\"268\" y2=\"50\" class=\"m\"/><line x1=\"214\" y1=\"32\" x2=\"214\" y2=\"68\" class=\"m\"/><line x1=\"232\" y1=\"32\" x2=\"232\" y2=\"68\" class=\"m\"/><line x1=\"250\" y1=\"32\" x2=\"250\" y2=\"68\" class=\"m\"/><rect x=\"196\" y=\"32\" width=\"72\" height=\"36\" class=\"k1\"/><text x=\"232\" y=\"92\" text-anchor=\"middle\" class=\"tg\">2 × 4</text><line x1=\"54\" y1=\"98\" x2=\"54\" y2=\"106\" class=\"a\"/><line x1=\"114\" y1=\"98\" x2=\"114\" y2=\"106\" class=\"a\"/><line x1=\"54\" y1=\"106\" x2=\"114\" y2=\"106\" class=\"a\"/><text x=\"84\" y=\"122\" text-anchor=\"middle\" class=\"to\">3 = 3</text></svg>",
      "cap": "Inner numbers match, outer numbers give the order"
    },
    {
      "move": "Test a small example",
      "how": "Before believing a rule, try it on two simple $2 \\times 2$ matrices made of 0s and 1s.",
      "eg": "Does $AB = BA$? Take $A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}$: $AB = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ but $BA = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$. So in general $AB \\ne BA$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><text x=\"48\" y=\"20\" text-anchor=\"middle\" class=\"tn\">AB</text><path d=\"M26 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M70 30 h4 v44 h-4\" class=\"k1\"/><text x=\"35\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"61\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"35\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"61\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"108\" y=\"56\" text-anchor=\"middle\" class=\"t\">≠</text><text x=\"168\" y=\"20\" text-anchor=\"middle\" class=\"tn\">BA</text><path d=\"M146 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M190 30 h4 v44 h-4\" class=\"k1\"/><text x=\"155\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"181\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"155\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"181\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"ts\">A = [1 1; 0 1], B = [1 0; 1 1]</text></svg>",
      "cap": "One small example is enough to break AB = BA"
    },
    {
      "move": "Look for a pattern in the powers",
      "how": "Work out $A^2$ and $A^3$ by hand, compare them with $A$, and guess the form of $A^n$. Then check the guess on the next power.",
      "eg": "$A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$: $A^2 = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$, $A^3 = \\begin{bmatrix} 1 & 3 \\\\ 0 & 1 \\end{bmatrix}$. So guess $A^n = \\begin{bmatrix} 1 & n \\\\ 0 & 1 \\end{bmatrix}$.",
      "fig": "<svg viewBox=\"0 0 296 110\"><text x=\"30\" y=\"20\" text-anchor=\"middle\" class=\"tn\">A</text><rect x=\"32\" y=\"31\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M8 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M52 30 h4 v44 h-4\" class=\"k1\"/><text x=\"17\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"43\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"17\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"43\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"100\" y=\"20\" text-anchor=\"middle\" class=\"tn\">A²</text><rect x=\"102\" y=\"31\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M78 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M122 30 h4 v44 h-4\" class=\"k1\"/><text x=\"87\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"113\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"87\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"113\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"170\" y=\"20\" text-anchor=\"middle\" class=\"tn\">A³</text><rect x=\"172\" y=\"31\" width=\"22\" height=\"20\" rx=\"3\" class=\"fo\"/><path d=\"M148 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M192 30 h4 v44 h-4\" class=\"k1\"/><text x=\"157\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"183\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"157\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"183\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"250\" y=\"20\" text-anchor=\"middle\" class=\"tg\">Aⁿ</text><path d=\"M228 30 h-4 v44 h4\" class=\"k1\"/><path d=\"M272 30 h4 v44 h-4\" class=\"k1\"/><text x=\"237\" y=\"45.5\" text-anchor=\"middle\" class=\"tg\">1</text><text x=\"263\" y=\"45.5\" text-anchor=\"middle\" class=\"tg\">n</text><text x=\"237\" y=\"67.5\" text-anchor=\"middle\" class=\"tg\">0</text><text x=\"263\" y=\"67.5\" text-anchor=\"middle\" class=\"tg\">1</text><text x=\"148\" y=\"102\" text-anchor=\"middle\" class=\"ts\">guess, then check the next power</text></svg>",
      "cap": "Only the top-right entry changes: 1, 2, 3, ..."
    },
    {
      "move": "Fold along the diagonal (symmetry)",
      "how": "To test symmetric or skew-symmetric, compare each entry with its mirror image across the main diagonal.",
      "eg": "In $\\begin{bmatrix} 0 & 2 & -3 \\\\ -2 & 0 & 4 \\\\ 3 & -4 & 0 \\end{bmatrix}$ every mirror pair has opposite signs and the diagonal is all zeros, so the matrix is skew-symmetric.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"22\" y=\"19\" width=\"28\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"54\" y=\"45\" width=\"28\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"86\" y=\"71\" width=\"28\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"54\" y=\"19\" width=\"28\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"22\" y=\"45\" width=\"28\" height=\"24\" rx=\"3\" class=\"fn\"/><path d=\"M24 18 h-4 v78 h4\" class=\"k1\"/><path d=\"M112 18 h4 v78 h-4\" class=\"k1\"/><text x=\"36\" y=\"35.5\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"68\" y=\"35.5\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"100\" y=\"35.5\" text-anchor=\"middle\" class=\"t\">−3</text><text x=\"36\" y=\"61.5\" text-anchor=\"middle\" class=\"tn\">−2</text><text x=\"68\" y=\"61.5\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"100\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"36\" y=\"87.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"68\" y=\"87.5\" text-anchor=\"middle\" class=\"t\">−4</text><text x=\"100\" y=\"87.5\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"140\" y=\"40\" text-anchor=\"start\" class=\"to\">diagonal: all 0</text><text x=\"140\" y=\"62\" text-anchor=\"start\" class=\"tn\">2 and −2 mirror</text><text x=\"140\" y=\"84\" text-anchor=\"start\" class=\"tg\">so skew-symmetric</text></svg>",
      "cap": "Fold along the diagonal: opposite signs, zeros on it"
    },
    {
      "move": "Work backwards from the equation",
      "how": "If the matrix satisfies an equation, use it instead of a formula. Multiplying by $A^{-1}$ lowers every power by one.",
      "eg": "$A = \\begin{bmatrix} 3 & 1 \\\\ -1 & 2 \\end{bmatrix}$ satisfies $A^2 - 5A + 7I = O$. Multiply by $A^{-1}$: $A - 5I + 7A^{-1} = O$, so $A^{-1} = \\dfrac{1}{7}(5I - A) = \\dfrac{1}{7}\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix}$.",
      "fig": "<svg viewBox=\"0 0 290 156\"><rect x=\"40\" y=\"8\" width=\"210\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"40\" y=\"8\" width=\"210\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"29\" text-anchor=\"middle\" class=\"tn\">A² − 5A + 7I = O</text><line x1=\"145\" y1=\"42\" x2=\"145\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"152\" y=\"54\" text-anchor=\"start\" class=\"to\">× A⁻¹</text><rect x=\"40\" y=\"60\" width=\"210\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"40\" y=\"60\" width=\"210\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"81\" text-anchor=\"middle\" class=\"tn\">A − 5I + 7A⁻¹ = O</text><line x1=\"145\" y1=\"94\" x2=\"145\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"40\" y=\"112\" width=\"210\" height=\"34\" rx=\"8\" class=\"fg\"/><rect x=\"40\" y=\"112\" width=\"210\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"133\" text-anchor=\"middle\" class=\"tg\">A⁻¹ = (5I − A)/7</text></svg>",
      "cap": "Multiply the equation by A⁻¹: every power drops by one"
    },
    {
      "move": "Break it into entries",
      "how": "One matrix equation between equal orders is several ordinary equations, one for each position.",
      "eg": "$\\begin{bmatrix} x + y & 2 \\\\ 5 & xy \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 5 & 8 \\end{bmatrix}$ gives $x + y = 6$ and $xy = 8$, so $(x, y) = (2, 4)$ or $(4, 2)$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"22\" y=\"15\" width=\"40\" height=\"22\" rx=\"3\" class=\"fo\"/><rect x=\"66\" y=\"39\" width=\"40\" height=\"22\" rx=\"3\" class=\"fn\"/><path d=\"M24 14 h-4 v48 h4\" class=\"k1\"/><path d=\"M104 14 h4 v48 h-4\" class=\"k1\"/><text x=\"42\" y=\"30.5\" text-anchor=\"middle\" class=\"t\">x + y</text><text x=\"86\" y=\"30.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"42\" y=\"54.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"86\" y=\"54.5\" text-anchor=\"middle\" class=\"t\">xy</text><text x=\"118\" y=\"42\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"136\" y=\"15\" width=\"26\" height=\"22\" rx=\"3\" class=\"fo\"/><rect x=\"166\" y=\"39\" width=\"26\" height=\"22\" rx=\"3\" class=\"fn\"/><path d=\"M138 14 h-4 v48 h4\" class=\"k1\"/><path d=\"M190 14 h4 v48 h-4\" class=\"k1\"/><text x=\"149\" y=\"30.5\" text-anchor=\"middle\" class=\"t\">6</text><text x=\"179\" y=\"30.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"149\" y=\"54.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"179\" y=\"54.5\" text-anchor=\"middle\" class=\"t\">8</text><text x=\"30\" y=\"90\" text-anchor=\"start\" class=\"to\">x + y = 6</text><text x=\"30\" y=\"110\" text-anchor=\"start\" class=\"tn\">xy = 8</text><text x=\"30\" y=\"132\" text-anchor=\"start\" class=\"tg\">so (x, y) = (2, 4) or (4, 2)</text></svg>",
      "cap": "Equal matrices: equal entries in each position"
    }
  ],
  "checks": [
    "Before multiplying, write the orders: $(m \\times n)(n \\times p) = m \\times p$. If the inner numbers differ, the product does not exist.",
    "Keep the order of the factors: never replace $AB$ by $BA$, and remember $(AB)^T = B^TA^T$.",
    "A symmetric matrix mirrors across the diagonal; a skew-symmetric one has zeros on the diagonal and opposite signs in mirror places.",
    "When you find $A^{-1}$, multiply back: $AA^{-1}$ must give $I$."
  ],
  "life": {
    "examples": [
      {
        "title": "A bill is a matrix product",
        "q": "Samosas cost ₹15, tea ₹10 and biscuits ₹5 at a school canteen. One friend buys 2 samosas and 1 tea; another buys 1 samosa, 2 teas and 3 biscuits. Use matrices to find each bill.",
        "life": "A billing counter does exactly this: it multiplies each quantity by its price and adds the results to get the total for each customer.",
        "solve": "The real thing says: each bill is the sum of quantity times price. Prove it with matrices: the quantities form $Q = \\begin{bmatrix} 2 & 1 & 0 \\\\ 1 & 2 & 3 \\end{bmatrix}$ ($2 \\times 3$) and the prices $P = \\begin{bmatrix} 15 \\\\ 10 \\\\ 5 \\end{bmatrix}$ ($3 \\times 1$). Then $QP = \\begin{bmatrix} 30 + 10 + 0 \\\\ 15 + 20 + 15 \\end{bmatrix} = \\begin{bmatrix} 40 \\\\ 50 \\end{bmatrix}$, so the bills are ₹40 and ₹50.",
        "cap": "Quantities times prices gives each bill",
        "fig": "<svg viewBox=\"0 0 300 130\"><text x=\"34\" y=\"18\" text-anchor=\"middle\" class=\"ts\">samosa</text><text x=\"74\" y=\"18\" text-anchor=\"middle\" class=\"ts\">tea</text><text x=\"114\" y=\"18\" text-anchor=\"middle\" class=\"ts\">biscuit</text><path d=\"M18 26 h-4 v48 h4\" class=\"k1\"/><path d=\"M130 26 h4 v48 h-4\" class=\"k1\"/><text x=\"34\" y=\"42.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"74\" y=\"42.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"114\" y=\"42.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"34\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"74\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"114\" y=\"66.5\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"146\" y=\"54\" text-anchor=\"middle\" class=\"t\">×</text><path d=\"M162 14 h-4 v72 h4\" class=\"k1\"/><path d=\"M188 14 h4 v72 h-4\" class=\"k1\"/><text x=\"175\" y=\"30.5\" text-anchor=\"middle\" class=\"t\">15</text><text x=\"175\" y=\"54.5\" text-anchor=\"middle\" class=\"t\">10</text><text x=\"175\" y=\"78.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"204\" y=\"54\" text-anchor=\"middle\" class=\"t\">=</text><path d=\"M220 26 h-4 v48 h4\" class=\"k1\"/><path d=\"M246 26 h4 v48 h-4\" class=\"k1\"/><text x=\"233\" y=\"42.5\" text-anchor=\"middle\" class=\"tg\">40</text><text x=\"233\" y=\"66.5\" text-anchor=\"middle\" class=\"tg\">50</text><text x=\"256\" y=\"42\" text-anchor=\"start\" class=\"ts\">bill 1</text><text x=\"256\" y=\"66\" text-anchor=\"start\" class=\"ts\">bill 2</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"tn\">(2 × 3)(3 × 1) = 2 × 1</text></svg>"
      },
      {
        "title": "Transpose of a matrix",
        "q": "If $A$ is a $3 \\times 4$ matrix, what is the order of $A^T$, and where does the entry $a_{23}$ go?",
        "life": "A grey-scale digital photo is stored as a grid of numbers, one for each pixel. Flipping the photo across its main diagonal (top-left to bottom-right) moves those numbers exactly as a transpose does.",
        "solve": "The real thing says: the width and the height of the picture swap. Prove it: $A$ has 3 rows and 4 columns, so $A^T$ has 4 rows and 3 columns, a $4 \\times 3$ matrix. The entry in row 2, column 3 of $A$ moves to row 3, column 2 of $A^T$, because the $(i, j)$ entry of $A^T$ is $a_{ji}$.",
        "cap": "Flip across the diagonal: 3 × 4 becomes 4 × 3",
        "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"16\" y=\"30\" width=\"80\" height=\"60\" class=\"fw\"/><rect x=\"16\" y=\"30\" width=\"80\" height=\"60\" class=\"k1\"/><rect x=\"56\" y=\"50\" width=\"20\" height=\"20\" class=\"dot\"/><line x1=\"16\" y1=\"50\" x2=\"96\" y2=\"50\" class=\"m\"/><line x1=\"16\" y1=\"70\" x2=\"96\" y2=\"70\" class=\"m\"/><line x1=\"36\" y1=\"30\" x2=\"36\" y2=\"90\" class=\"m\"/><line x1=\"56\" y1=\"30\" x2=\"56\" y2=\"90\" class=\"m\"/><line x1=\"76\" y1=\"30\" x2=\"76\" y2=\"90\" class=\"m\"/><rect x=\"16\" y=\"30\" width=\"80\" height=\"60\" class=\"k1\"/><text x=\"56\" y=\"22\" text-anchor=\"middle\" class=\"tn\">A: 3 × 4</text><line x1=\"16\" y1=\"30\" x2=\"76\" y2=\"90\" class=\"m d\"/><line x1=\"110\" y1=\"70\" x2=\"150\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"130\" y=\"60\" text-anchor=\"middle\" class=\"ts\">flip</text><rect x=\"170\" y=\"20\" width=\"60\" height=\"80\" class=\"fw\"/><rect x=\"170\" y=\"20\" width=\"60\" height=\"80\" class=\"k1\"/><rect x=\"190\" y=\"60\" width=\"20\" height=\"20\" class=\"dot\"/><line x1=\"170\" y1=\"40\" x2=\"230\" y2=\"40\" class=\"m\"/><line x1=\"170\" y1=\"60\" x2=\"230\" y2=\"60\" class=\"m\"/><line x1=\"170\" y1=\"80\" x2=\"230\" y2=\"80\" class=\"m\"/><line x1=\"190\" y1=\"20\" x2=\"190\" y2=\"100\" class=\"m\"/><line x1=\"210\" y1=\"20\" x2=\"210\" y2=\"100\" class=\"m\"/><rect x=\"170\" y=\"20\" width=\"60\" height=\"80\" class=\"k1\"/><text x=\"200\" y=\"12\" text-anchor=\"middle\" class=\"tn\">Aᵀ: 4 × 3</text><line x1=\"170\" y1=\"20\" x2=\"230\" y2=\"80\" class=\"m d\"/><text x=\"56\" y=\"112\" text-anchor=\"middle\" class=\"to\">row 2, column 3</text><text x=\"200\" y=\"120\" text-anchor=\"middle\" class=\"to\">row 3, column 2</text></svg>"
      },
      {
        "title": "Adding matrices entry by entry",
        "q": "Term 1 marks of two students in Maths and Physics are $A = \\begin{bmatrix} 45 & 38 \\\\ 40 & 42 \\end{bmatrix}$ and Term 2 marks are $B = \\begin{bmatrix} 47 & 40 \\\\ 36 & 44 \\end{bmatrix}$ (rows: students, columns: subjects). Find the total marks, and say why a $2 \\times 2$ table cannot be added to a $2 \\times 3$ one.",
        "life": "A school report adds the Term 1 and Term 2 mark sheets cell by cell. This works only when both sheets list the same students in the same rows and the same subjects in the same columns.",
        "solve": "The real thing says: add matching cells. Prove it: $A + B = \\begin{bmatrix} 45 + 47 & 38 + 40 \\\\ 40 + 36 & 42 + 44 \\end{bmatrix} = \\begin{bmatrix} 92 & 78 \\\\ 76 & 86 \\end{bmatrix}$. A $2 \\times 3$ table has a third column with no partner in a $2 \\times 2$ table, so the sum is not defined.",
        "cap": "Term 1 + Term 2, cell by cell",
        "fig": "<svg viewBox=\"0 0 296 120\"><text x=\"36\" y=\"16\" text-anchor=\"middle\" class=\"ts\">M  P</text><path d=\"M14 24 h-4 v44 h4\" class=\"k1\"/><path d=\"M58 24 h4 v44 h-4\" class=\"k1\"/><text x=\"23\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">45</text><text x=\"49\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">38</text><text x=\"23\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">40</text><text x=\"49\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">42</text><text x=\"84\" y=\"50\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"126\" y=\"16\" text-anchor=\"middle\" class=\"ts\">M  P</text><path d=\"M104 24 h-4 v44 h4\" class=\"k1\"/><path d=\"M148 24 h4 v44 h-4\" class=\"k1\"/><text x=\"113\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">47</text><text x=\"139\" y=\"39.5\" text-anchor=\"middle\" class=\"t\">40</text><text x=\"113\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">36</text><text x=\"139\" y=\"61.5\" text-anchor=\"middle\" class=\"t\">44</text><text x=\"174\" y=\"50\" text-anchor=\"middle\" class=\"t\">=</text><text x=\"216\" y=\"16\" text-anchor=\"middle\" class=\"ts\">M  P</text><path d=\"M194 24 h-4 v44 h4\" class=\"k1\"/><path d=\"M238 24 h4 v44 h-4\" class=\"k1\"/><text x=\"203\" y=\"39.5\" text-anchor=\"middle\" class=\"tg\">92</text><text x=\"229\" y=\"39.5\" text-anchor=\"middle\" class=\"tg\">78</text><text x=\"203\" y=\"61.5\" text-anchor=\"middle\" class=\"tg\">76</text><text x=\"229\" y=\"61.5\" text-anchor=\"middle\" class=\"tg\">86</text><text x=\"148\" y=\"96\" text-anchor=\"middle\" class=\"ts\">same order: same students, same subjects</text><text x=\"148\" y=\"112\" text-anchor=\"middle\" class=\"to\">45 + 47 = 92</text></svg>"
      }
    ]
  }
};
