/* Maths Studio (Class 11), Chapter 1 Sets: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch1",
  "model": {
    "name": "Fix U, list it, draw it, read the region, test an element",
    "idea": "Every question in this chapter asks which elements belong where. Fix the universal set, write each set as a list or an interval, draw it on a Venn diagram or a number line, read the answer as a region, then test one element from each region to make sure.",
    "steps": [
      {
        "k": "Fix U and read the rule",
        "ask": "What is the universal set, and what exactly must an element do to belong?",
        "tip": "Underline $\\mathbb{N}$, $\\mathbb{Z}$ or $\\mathbb{R}$: the same condition gives different sets. In NCERT, $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ starts at 1."
      },
      {
        "k": "Write it out",
        "ask": "Can I list the elements, or is it a stretch of real numbers?",
        "tip": "A list: each element once, inside braces. Real numbers between two ends: an interval, square bracket for an end that belongs, round for one that does not."
      },
      {
        "k": "Draw it",
        "ask": "Venn diagram or number line?",
        "tip": "Two sets cut $U$ into four regions: only $A$, both, only $B$, neither. Intervals go on a number line with filled and hollow dots."
      },
      {
        "k": "Read the region",
        "ask": "Which regions does the symbol in the question pick out?",
        "tip": "$\\cup$: in at least one. $\\cap$: in both. $A - B$: in $A$, outside $B$. $A^{\\prime}$: outside $A$ but inside $U$."
      },
      {
        "k": "Test an element",
        "ask": "Does one element from each region land where my answer says?",
        "tip": "For a proof of $P = Q$, take \"Let $x \\in P$\" and reach $x \\in Q$, then go the other way. Both directions are needed."
      }
    ],
    "cues": [
      [
        "find $A^{\\prime}$ or \"the complement\"",
        "write $U$ first: the complement changes when $U$ changes"
      ],
      [
        "true or false with $\\in$ and $\\subset$",
        "list what sits inside the outer braces; an element joins with $\\in$, a set with $\\subset$"
      ],
      [
        "union or intersection of intervals",
        "draw both on one number line, then read each end and its bracket"
      ],
      [
        "prove that two sets are equal",
        "show each is a subset of the other, starting \"Let $x \\in$ ...\""
      ],
      [
        "how many like both, or neither",
        "fill the Venn diagram from the middle; $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$"
      ],
      [
        "a set given by an equation or inequality",
        "solve it first, then keep only the answers that lie in the given set"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 196\"><rect x=\"10\" y=\"10\" width=\"280\" height=\"150\" class=\"fw\"/><circle cx=\"115\" cy=\"85\" r=\"62\" class=\"fw\"/><circle cx=\"185\" cy=\"85\" r=\"62\" class=\"fw\"/><rect x=\"10\" y=\"10\" width=\"280\" height=\"150\" class=\"k1\"/><circle cx=\"115\" cy=\"85\" r=\"62\" class=\"k\"/><circle cx=\"185\" cy=\"85\" r=\"62\" class=\"k\"/><text x=\"16\" y=\"24\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"70.4\" y=\"36.6\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"229.6\" y=\"36.6\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"88\" y=\"89\" text-anchor=\"middle\" class=\"to\">only A</text><text x=\"150\" y=\"89\" text-anchor=\"middle\" class=\"to\">both</text><text x=\"212\" y=\"89\" text-anchor=\"middle\" class=\"to\">only B</text><text x=\"262\" y=\"153\" text-anchor=\"middle\" class=\"to\">neither</text><text x=\"150\" y=\"186\" text-anchor=\"middle\" class=\"ts\">Every element of U lands in exactly one region</text></svg>",
    "cap": "Two sets cut U into four regions"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is $\\phi \\subset A$ true for every set $A$, while $\\phi \\in A$ is usually false?",
      "hint": "To show $\\phi \\subset A$ is false you would need an element of $\\phi$ that is not in $A$. Can you find one? For $\\in$, look at the list inside the braces of $A$.",
      "answer": "$\\phi \\subset A$ says: every element of $\\phi$ is in $A$. To break it, you must show an element of $\\phi$ outside $A$, and $\\phi$ has no elements, so there is nothing to break it with. So it is true for every $A$. But $\\phi \\in A$ says that the empty set is one of the listed elements of $A$. For $A = \\{1, 2\\}$ the elements are $1$ and $2$ only, so $\\phi \\notin A$. It is true only for a set like $\\{\\phi, 1\\}$ that lists $\\phi$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><ellipse cx=\"85\" cy=\"72\" rx=\"58\" ry=\"42\" class=\"fn\"/><ellipse cx=\"85\" cy=\"72\" rx=\"58\" ry=\"42\" class=\"k\"/><text x=\"70\" y=\"77\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"100\" y=\"77\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"85\" y=\"20\" text-anchor=\"middle\" class=\"tn\">A = {1, 2}</text><rect x=\"190\" y=\"47\" width=\"74\" height=\"50\" class=\"m d\"/><text x=\"227\" y=\"39\" text-anchor=\"middle\" class=\"tn\">φ</text><text x=\"227\" y=\"76\" text-anchor=\"middle\" class=\"ts\">no element</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"to\">Is φ ⊂ A? Is φ ∈ A?</text></svg>",
      "cap": "A has two elements, φ has none"
    },
    {
      "type": "flaw",
      "q": "A student writes $(A \\cup B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$, saying \"the dash just goes on each set\". Where is the flaw?",
      "hint": "Take $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ and work out both sides. Which part of the Venn diagram is outside both circles?",
      "answer": "With these sets, $A \\cup B = \\{1, 2, 3\\}$, so $(A \\cup B)^{\\prime} = \\{4\\}$. But $A^{\\prime} = \\{3, 4\\}$ and $B^{\\prime} = \\{1, 4\\}$, so $A^{\\prime} \\cup B^{\\prime} = \\{1, 3, 4\\}$. The two sides differ. The complement of a union is the region outside both circles, which is outside $A$ and outside $B$: $(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$. The dash goes on each set and the cup turns into a cap.",
      "fig": "<svg viewBox=\"0 0 290 165\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"130\" class=\"fw\"/><circle cx=\"115\" cy=\"75\" r=\"55\" class=\"fw\"/><circle cx=\"175\" cy=\"75\" r=\"55\" class=\"fw\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"130\" class=\"k1\"/><circle cx=\"115\" cy=\"75\" r=\"55\" class=\"k\"/><circle cx=\"175\" cy=\"75\" r=\"55\" class=\"k\"/><text x=\"16\" y=\"24\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"75.4\" y=\"32.1\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"214.6\" y=\"32.1\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"90\" y=\"80\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"145\" y=\"80\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"200\" y=\"80\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"258\" y=\"128\" text-anchor=\"middle\" class=\"tn\">4</text><text x=\"145\" y=\"158\" text-anchor=\"middle\" class=\"ts\">Work out (A ∪ B)′ and A′ ∪ B′</text></svg>",
      "cap": "U = {1, 2, 3, 4}, A = {1, 2}, B = {2, 3}"
    },
    {
      "type": "compare",
      "q": "Compare the sets $[2, 5]$ and $\\{2, 3, 4, 5\\}$. Then compare the interval $(2, 3)$ with $\\{x \\in \\mathbb{N} : 2 \\lt x \\lt 3\\}$.",
      "hint": "Which numbers lie between 2 and 3? Name two of them. Which of them are natural numbers?",
      "answer": "$[2, 5]$ is every real number from 2 to 5, such as $2.5$ and $\\sqrt{10}$, so it is an infinite set. $\\{2, 3, 4, 5\\}$ has only four elements, and it is a subset of $[2, 5]$. In the same way $(2, 3)$ holds infinitely many real numbers, like $2.1$ and $2.99$, but no natural number lies strictly between 2 and 3, so $\\{x \\in \\mathbb{N} : 2 \\lt x \\lt 3\\} = \\phi$. The same ends give very different sets once you change $\\mathbb{R}$ to $\\mathbb{N}$.",
      "fig": "<svg viewBox=\"0 0 290 142\"><line x1=\"22\" y1=\"34\" x2=\"270\" y2=\"34\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"38\" class=\"k1\"/><text x=\"30\" y=\"51\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"76\" y1=\"30\" x2=\"76\" y2=\"38\" class=\"k1\"/><text x=\"76\" y=\"51\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"122\" y1=\"30\" x2=\"122\" y2=\"38\" class=\"k1\"/><text x=\"122\" y=\"51\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"168\" y1=\"30\" x2=\"168\" y2=\"38\" class=\"k1\"/><text x=\"168\" y=\"51\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"214\" y1=\"30\" x2=\"214\" y2=\"38\" class=\"k1\"/><text x=\"214\" y=\"51\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"38\" class=\"k1\"/><text x=\"260\" y=\"51\" text-anchor=\"middle\" class=\"ts\">6</text><circle cx=\"76\" cy=\"34\" r=\"4\" class=\"ink\"/><circle cx=\"122\" cy=\"34\" r=\"4\" class=\"ink\"/><circle cx=\"168\" cy=\"34\" r=\"4\" class=\"ink\"/><circle cx=\"214\" cy=\"34\" r=\"4\" class=\"ink\"/><line x1=\"76\" y1=\"58\" x2=\"60\" y2=\"88\" class=\"m d\"/><line x1=\"122\" y1=\"58\" x2=\"230\" y2=\"88\" class=\"m d\"/><line x1=\"60\" y1=\"94\" x2=\"230\" y2=\"94\" class=\"k1\"/><circle cx=\"60\" cy=\"94\" r=\"3.5\" class=\"ink\"/><circle cx=\"230\" cy=\"94\" r=\"3.5\" class=\"ink\"/><text x=\"51\" y=\"98\" text-anchor=\"end\" class=\"ts\">2</text><text x=\"239\" y=\"98\" text-anchor=\"start\" class=\"ts\">3</text><text x=\"105\" y=\"114\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"114\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"185\" y=\"114\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"ts\">Which numbers live here? Which are natural?</text></svg>",
      "cap": "Zoom in between 2 and 3"
    },
    {
      "type": "whatif",
      "q": "Let $A = \\{1, 2, 3\\}$. What happens to $A^{\\prime}$ if (a) $U = \\{1, 2, 3, 4, 5\\}$, (b) $U = \\mathbb{N}$, (c) $U = A$?",
      "hint": "The complement is everything in $U$ that is not in $A$. Keep $A$ fixed and change only $U$.",
      "answer": "(a) $A^{\\prime} = \\{4, 5\\}$, a finite set. (b) $A^{\\prime} = \\{4, 5, 6, \\dots\\}$, an infinite set. (c) $A^{\\prime} = \\phi$, since nothing in $U$ is outside $A$. The set $A$ never changed; only $U$ did. That is why a complement means nothing until $U$ is fixed.",
      "fig": "<svg viewBox=\"0 0 290 138\"><rect x=\"8\" y=\"14\" width=\"84\" height=\"78\" class=\"fw\"/><rect x=\"8\" y=\"14\" width=\"84\" height=\"78\" class=\"k1\"/><text x=\"13\" y=\"26\" text-anchor=\"start\" class=\"ts\">U</text><circle cx=\"40\" cy=\"55\" r=\"24\" class=\"fn\"/><circle cx=\"40\" cy=\"55\" r=\"24\" class=\"k\"/><text x=\"40\" y=\"59\" text-anchor=\"middle\" class=\"tn\">1 2 3</text><text x=\"80\" y=\"50\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"80\" y=\"68\" text-anchor=\"middle\" class=\"ts\">5</text><text x=\"50\" y=\"108\" text-anchor=\"middle\" class=\"ts\">U = {1, ..., 5}</text><text x=\"50\" y=\"128\" text-anchor=\"middle\" class=\"to\">A′ = ?</text><rect x=\"102\" y=\"14\" width=\"84\" height=\"78\" class=\"fw\"/><rect x=\"102\" y=\"14\" width=\"84\" height=\"78\" class=\"k1\"/><text x=\"107\" y=\"26\" text-anchor=\"start\" class=\"ts\">U</text><circle cx=\"134\" cy=\"55\" r=\"24\" class=\"fn\"/><circle cx=\"134\" cy=\"55\" r=\"24\" class=\"k\"/><text x=\"134\" y=\"59\" text-anchor=\"middle\" class=\"tn\">1 2 3</text><text x=\"174\" y=\"42\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"174\" y=\"56\" text-anchor=\"middle\" class=\"ts\">5</text><text x=\"174\" y=\"70\" text-anchor=\"middle\" class=\"ts\">6</text><text x=\"174\" y=\"84\" text-anchor=\"middle\" class=\"ts\">…</text><text x=\"144\" y=\"108\" text-anchor=\"middle\" class=\"ts\">U = ℕ</text><text x=\"144\" y=\"128\" text-anchor=\"middle\" class=\"to\">A′ = ?</text><rect x=\"196\" y=\"14\" width=\"84\" height=\"78\" class=\"fw\"/><rect x=\"196\" y=\"14\" width=\"84\" height=\"78\" class=\"k1\"/><text x=\"201\" y=\"26\" text-anchor=\"start\" class=\"ts\">U</text><rect x=\"198\" y=\"31\" width=\"80\" height=\"59\" class=\"fn\"/><text x=\"238\" y=\"64\" text-anchor=\"middle\" class=\"tn\">1 2 3</text><text x=\"238\" y=\"108\" text-anchor=\"middle\" class=\"ts\">U = A</text><text x=\"238\" y=\"128\" text-anchor=\"middle\" class=\"to\">A′ = ?</text></svg>",
      "cap": "The same A, three different universal sets"
    },
    {
      "type": "predict",
      "q": "Suppose $A \\subset B$. Predict $A \\cup B$, $A \\cap B$ and $A - B$ before writing any proof.",
      "hint": "Draw circle $A$ inside circle $B$. Which region is \"in at least one\", which is \"in both\", and which is \"in $A$ but outside $B$\"?",
      "answer": "With $A$ inside $B$: everything in at least one of them is already in $B$, so $A \\cup B = B$. What is in both is just $A$, so $A \\cap B = A$. Nothing of $A$ lies outside $B$, so $A - B = \\phi$. A proof follows the same idea: for example, $x \\in A \\cup B$ means $x \\in A$ or $x \\in B$, and $x \\in A$ gives $x \\in B$ because $A \\subset B$, so $x \\in B$.",
      "fig": "<svg viewBox=\"0 0 280 156\"><rect x=\"10\" y=\"8\" width=\"260\" height=\"120\" class=\"fw\"/><rect x=\"10\" y=\"8\" width=\"260\" height=\"120\" class=\"k1\"/><text x=\"16\" y=\"22\" text-anchor=\"start\" class=\"ts\">U</text><circle cx=\"140\" cy=\"68\" r=\"55\" class=\"fn\"/><circle cx=\"140\" cy=\"68\" r=\"55\" class=\"k\"/><circle cx=\"128\" cy=\"76\" r=\"26\" class=\"fo\"/><circle cx=\"128\" cy=\"76\" r=\"26\" class=\"a\"/><text x=\"128\" y=\"80\" text-anchor=\"middle\" class=\"to\">A</text><text x=\"186\" y=\"32\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"140\" y=\"148\" text-anchor=\"middle\" class=\"ts\">What are A ∪ B, A ∩ B and A − B?</text></svg>",
      "cap": "Circle A drawn inside circle B"
    },
    {
      "type": "real",
      "q": "A school sends one reminder to every student who borrowed a library book in Maths ($M$) or in Science ($S$) this week, and a prize to those who borrowed both. Which sets give the two lists? Why is the number of reminders not $n(M) + n(S)$?",
      "hint": "Read \"or\" and \"both\" as set operations. Then think about a student who borrowed both kinds of book: how many times is that student counted in $n(M) + n(S)$?",
      "answer": "The reminder list is $M \\cup S$ and the prize list is $M \\cap S$. Adding $n(M)$ and $n(S)$ counts every student in $M \\cap S$ twice, once in each list, so the number of reminders is $n(M \\cup S) = n(M) + n(S) - n(M \\cap S)$. It equals $n(M) + n(S)$ only when no one borrowed both, that is when $M \\cap S = \\phi$."
    },
    {
      "type": "predict",
      "q": "Predict what $A \\cap B = A \\cup B$ tells you about the sets $A$ and $B$, then prove it.",
      "hint": "Draw two circles that overlap only partly. Which elements are in the union but not in the intersection? What has to happen to those regions?",
      "answer": "Prediction: $A = B$, because the two side crescents ($A - B$ and $B - A$) are in the union but not in the intersection, so they must be empty. Proof: $A \\subset A \\cup B = A \\cap B \\subset B$, so $A \\subset B$. In the same way $B \\subset A \\cup B = A \\cap B \\subset A$, so $B \\subset A$. Hence $A = B$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"125\" class=\"fw\"/><circle cx=\"115\" cy=\"72\" r=\"52\" class=\"fw\"/><circle cx=\"175\" cy=\"72\" r=\"52\" class=\"fw\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"125\" class=\"k1\"/><circle cx=\"115\" cy=\"72\" r=\"52\" class=\"k\"/><circle cx=\"175\" cy=\"72\" r=\"52\" class=\"k\"/><text x=\"16\" y=\"24\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"77.6\" y=\"31.4\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"212.4\" y=\"31.4\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"93\" y=\"77\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"76\" text-anchor=\"middle\" class=\"tn\">both</text><text x=\"197\" y=\"77\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"153\" text-anchor=\"middle\" class=\"ts\">If union = intersection, what about the ? parts?</text></svg>",
      "cap": "Union and intersection differ only in the side parts"
    },
    {
      "type": "why",
      "q": "Why is $\\{\\phi\\}$ not the empty set? How many subsets does it have?",
      "hint": "Count the things written inside the outer braces of $\\{\\phi\\}$. An empty box inside a box: is the outer box empty?",
      "answer": "$\\{\\phi\\}$ has exactly one element, the empty set, so $n(\\{\\phi\\}) = 1$ while $n(\\phi) = 0$. They are different sets. A set with one element has $2^1 = 2$ subsets: $\\phi$ and $\\{\\phi\\}$ itself. Here both $\\phi \\in \\{\\phi\\}$ and $\\phi \\subset \\{\\phi\\}$ are true, which is a good test of reading $\\in$ and $\\subset$ correctly.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"70\" y=\"28\" width=\"110\" height=\"80\" rx=\"6\" class=\"fs\"/><rect x=\"70\" y=\"28\" width=\"110\" height=\"80\" rx=\"6\" class=\"k\"/><rect x=\"100\" y=\"46\" width=\"50\" height=\"44\" class=\"fw\"/><rect x=\"100\" y=\"46\" width=\"50\" height=\"44\" class=\"m d\"/><text x=\"125\" y=\"72\" text-anchor=\"middle\" class=\"tn\">φ</text><text x=\"125\" y=\"18\" text-anchor=\"middle\" class=\"tn\">{ φ }</text><text x=\"196\" y=\"72\" text-anchor=\"start\" class=\"to\">n = 1 or 0?</text><text x=\"125\" y=\"130\" text-anchor=\"middle\" class=\"ts\">one box inside another</text></svg>",
      "cap": "A box that holds an empty box is not empty"
    }
  ],
  "worked": [
    {
      "title": "Sets from rules, then every operation",
      "level": "Board 3 marks",
      "q": "Let $U = \\{x \\in \\mathbb{N} : x \\le 12\\}$, $A = \\{x \\in U : x \\text{ is a multiple of } 2\\}$ and $B = \\{x \\in U : x \\text{ is a multiple of } 3\\}$. Find $A \\cup B$, $A \\cap B$, $A - B$ and $(A \\cup B)^{\\prime}$, and verify that $(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$.",
      "hard": "Nothing here is difficult on its own, but there are many answers and one slip (a missing 12, or 6 written twice) spoils several of them. The skill is to organise the elements once and read everything from that.",
      "steps": [
        {
          "move": "Read",
          "think": "$U$ is the natural numbers from 1 to 12. Both sets are given by rules, so I must list them first. A number that is a multiple of both 2 and 3 is a multiple of 6.",
          "write": "$U = \\{1, 2, \\dots, 12\\}$"
        },
        {
          "move": "Do",
          "think": "List each set carefully and count it, so I can check later.",
          "write": "$A = \\{2, 4, 6, 8, 10, 12\\}$, $n(A) = 6$; $B = \\{3, 6, 9, 12\\}$, $n(B) = 4$"
        },
        {
          "move": "Picture",
          "think": "Place each element of $U$ in exactly one of the four regions. The middle gets the multiples of 6.",
          "write": "Only $A$: $2, 4, 8, 10$. Both: $6, 12$. Only $B$: $3, 9$. Neither: $1, 5, 7, 11$.",
          "fig": "<svg viewBox=\"0 0 300 166\"><rect x=\"10\" y=\"8\" width=\"280\" height=\"150\" class=\"fw\"/><circle cx=\"115\" cy=\"78\" r=\"62\" class=\"fw\"/><circle cx=\"185\" cy=\"78\" r=\"62\" class=\"fw\"/><rect x=\"10\" y=\"8\" width=\"280\" height=\"150\" class=\"k1\"/><circle cx=\"115\" cy=\"78\" r=\"62\" class=\"k\"/><circle cx=\"185\" cy=\"78\" r=\"62\" class=\"k\"/><text x=\"16\" y=\"22\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"70.4\" y=\"29.6\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"229.6\" y=\"29.6\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"88\" y=\"74\" text-anchor=\"middle\" class=\"tn\">2, 4</text><text x=\"88\" y=\"92\" text-anchor=\"middle\" class=\"tn\">8, 10</text><text x=\"150\" y=\"82\" text-anchor=\"middle\" class=\"tn\">6, 12</text><text x=\"212\" y=\"82\" text-anchor=\"middle\" class=\"tn\">3, 9</text><text x=\"284\" y=\"152\" text-anchor=\"end\" class=\"tn\">1, 5, 7, 11</text></svg>",
          "cap": "Each element of U in exactly one region"
        },
        {
          "move": "Do",
          "think": "Now every answer is a set of regions. Union: three regions. Intersection: the middle. $A - B$: only $A$. Complement of the union: the outside.",
          "write": "$A \\cup B = \\{2, 3, 4, 6, 8, 9, 10, 12\\}$, $A \\cap B = \\{6, 12\\}$, $A - B = \\{2, 4, 8, 10\\}$, $(A \\cup B)^{\\prime} = \\{1, 5, 7, 11\\}$"
        },
        {
          "move": "Reason",
          "think": "For De Morgan, I work out each side separately. The left side is everything except the middle. On the right, $A^{\\prime}$ is the odd numbers and $B^{\\prime}$ is the non-multiples of 3.",
          "write": "$(A \\cap B)^{\\prime} = \\{1, 2, 3, 4, 5, 7, 8, 9, 10, 11\\}$. $A^{\\prime} = \\{1, 3, 5, 7, 9, 11\\}$, $B^{\\prime} = \\{1, 2, 4, 5, 7, 8, 10, 11\\}$, so $A^{\\prime} \\cup B^{\\prime} = \\{1, 2, 3, 4, 5, 7, 8, 9, 10, 11\\}$. Hence verified.",
          "fig": "<svg viewBox=\"0 0 300 186\"><rect x=\"10\" y=\"8\" width=\"280\" height=\"150\" class=\"fo\"/><circle cx=\"115\" cy=\"78\" r=\"62\" class=\"fw\"/><circle cx=\"185\" cy=\"78\" r=\"62\" class=\"fw\"/><path d=\"M150 26.8 A62 62 0 1 0 150 129.2 A62 62 0 0 1 150 26.8 Z\" class=\"fo\"/><path d=\"M150 26.8 A62 62 0 1 1 150 129.2 A62 62 0 0 0 150 26.8 Z\" class=\"fo\"/><rect x=\"10\" y=\"8\" width=\"280\" height=\"150\" class=\"k1\"/><circle cx=\"115\" cy=\"78\" r=\"62\" class=\"k\"/><circle cx=\"185\" cy=\"78\" r=\"62\" class=\"k\"/><text x=\"16\" y=\"22\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"70.4\" y=\"29.6\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"229.6\" y=\"29.6\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"88\" y=\"74\" text-anchor=\"middle\" class=\"tn\">2, 4</text><text x=\"88\" y=\"92\" text-anchor=\"middle\" class=\"tn\">8, 10</text><text x=\"150\" y=\"82\" text-anchor=\"middle\" class=\"tn\">6, 12</text><text x=\"212\" y=\"82\" text-anchor=\"middle\" class=\"tn\">3, 9</text><text x=\"284\" y=\"152\" text-anchor=\"end\" class=\"tn\">1, 5, 7, 11</text><text x=\"150\" y=\"177\" text-anchor=\"middle\" class=\"to\">Shaded: (A ∩ B)′, all but 6 and 12</text></svg>",
          "cap": "The left side of the law, shaded"
        },
        {
          "move": "Check",
          "think": "Counts: the four regions hold $4 + 2 + 2 + 4 = 12$ elements, all of $U$. The formula gives $n(A \\cup B) = 6 + 4 - 2 = 8$, and my union has 8 elements. Both sides of De Morgan have 10 elements, which is $12 - 2$.",
          "write": "$4 + 2 + 2 + 4 = 12$ ✓, $6 + 4 - 2 = 8$ ✓"
        }
      ],
      "answer": "$A \\cup B = \\{2, 3, 4, 6, 8, 9, 10, 12\\}$, $A \\cap B = \\{6, 12\\}$, $A - B = \\{2, 4, 8, 10\\}$, $(A \\cup B)^{\\prime} = \\{1, 5, 7, 11\\}$, and $(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime} = \\{1, 2, 3, 4, 5, 7, 8, 9, 10, 11\\}$.",
      "carry": "Turn rules into lists, then put every element of $U$ into exactly one Venn region. All the answers are then read off the regions, and the region counts must add up to $n(U)$.",
      "fig": "<svg viewBox=\"0 0 300 96\"><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">U = {1, 2, 3, ..., 12}</text><circle cx=\"18\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"18\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"18\" y=\"54\" text-anchor=\"middle\" class=\"t\">1</text><circle cx=\"42.4\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"42.4\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"42.4\" y=\"54\" text-anchor=\"middle\" class=\"t\">2</text><circle cx=\"66.8\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"66.8\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"66.8\" y=\"54\" text-anchor=\"middle\" class=\"t\">3</text><circle cx=\"91.2\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"91.2\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"91.2\" y=\"54\" text-anchor=\"middle\" class=\"t\">4</text><circle cx=\"115.6\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"115.6\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"115.6\" y=\"54\" text-anchor=\"middle\" class=\"t\">5</text><circle cx=\"140\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"140\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"140\" y=\"54\" text-anchor=\"middle\" class=\"t\">6</text><circle cx=\"164.4\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"164.4\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"164.4\" y=\"54\" text-anchor=\"middle\" class=\"t\">7</text><circle cx=\"188.8\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"188.8\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"188.8\" y=\"54\" text-anchor=\"middle\" class=\"t\">8</text><circle cx=\"213.2\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"213.2\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"213.2\" y=\"54\" text-anchor=\"middle\" class=\"t\">9</text><circle cx=\"237.6\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"237.6\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"237.6\" y=\"54\" text-anchor=\"middle\" class=\"t\">10</text><circle cx=\"262\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"262\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"262\" y=\"54\" text-anchor=\"middle\" class=\"t\">11</text><circle cx=\"286.4\" cy=\"50\" r=\"11.5\" class=\"fw\"/><circle cx=\"286.4\" cy=\"50\" r=\"11.5\" class=\"k1\"/><text x=\"286.4\" y=\"54\" text-anchor=\"middle\" class=\"t\">12</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"ts\">A: multiples of 2      B: multiples of 3</text></svg>",
      "cap": "Twelve numbers, two rules"
    },
    {
      "title": "Four ways of saying A is inside B",
      "level": "Board 5 marks · HOTS",
      "q": "Show that the following four conditions are equivalent: (i) $A \\subset B$, (ii) $A - B = \\phi$, (iii) $A \\cup B = B$, (iv) $A \\cap B = A$.",
      "hard": "\"Equivalent\" sounds like twelve separate proofs, each one way between two conditions. Students also try to prove set equalities with a picture alone. A chain of four short element proofs does the whole job.",
      "steps": [
        {
          "move": "Read",
          "think": "Equivalent means each condition implies every other. If I prove (i) $\\Rightarrow$ (ii) $\\Rightarrow$ (iii) $\\Rightarrow$ (iv) $\\Rightarrow$ (i), I can get from any one to any other by going round the loop.",
          "write": "Plan: (i) $\\Rightarrow$ (ii) $\\Rightarrow$ (iii) $\\Rightarrow$ (iv) $\\Rightarrow$ (i)",
          "fig": "<svg viewBox=\"0 0 290 160\"><circle cx=\"70\" cy=\"35\" r=\"19\" class=\"fn\"/><circle cx=\"70\" cy=\"35\" r=\"19\" class=\"k\"/><text x=\"70\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">i</text><circle cx=\"220\" cy=\"35\" r=\"19\" class=\"fn\"/><circle cx=\"220\" cy=\"35\" r=\"19\" class=\"k\"/><text x=\"220\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">ii</text><circle cx=\"220\" cy=\"120\" r=\"19\" class=\"fn\"/><circle cx=\"220\" cy=\"120\" r=\"19\" class=\"k\"/><text x=\"220\" y=\"124.5\" text-anchor=\"middle\" class=\"tn\">iii</text><circle cx=\"70\" cy=\"120\" r=\"19\" class=\"fn\"/><circle cx=\"70\" cy=\"120\" r=\"19\" class=\"k\"/><text x=\"70\" y=\"124.5\" text-anchor=\"middle\" class=\"tn\">iv</text><line x1=\"92\" y1=\"35\" x2=\"196\" y2=\"35\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"220\" y1=\"57\" x2=\"220\" y2=\"96\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"198\" y1=\"120\" x2=\"94\" y2=\"120\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"98\" x2=\"70\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"82\" text-anchor=\"middle\" class=\"to\">4 proofs, not 12</text><text x=\"145\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Round the loop from any one to any other</text></svg>",
          "cap": "A closed loop of four implications"
        },
        {
          "move": "Picture",
          "think": "With circle $A$ inside circle $B$: nothing of $A$ is outside $B$, the union is just $B$, and the overlap is just $A$. So all four should hold together. The picture tells me what to prove; the elements will prove it.",
          "write": "Expected: $A - B = \\phi$, $A \\cup B = B$, $A \\cap B = A$"
        },
        {
          "move": "Do",
          "think": "(i) $\\Rightarrow$ (ii). Suppose $A - B$ had an element $x$. Then $x \\in A$ and $x \\notin B$. But $A \\subset B$ forces $x \\in B$. Impossible, so $A - B$ has no element.",
          "write": "$x \\in A - B \\Rightarrow x \\in A,\\ x \\notin B$, which contradicts $A \\subset B$. So $A - B = \\phi$."
        },
        {
          "move": "Do",
          "think": "(ii) $\\Rightarrow$ (iii). $B \\subset A \\cup B$ is always true. For the other inclusion, take $x \\in A \\cup B$. If $x \\in B$, fine. If $x \\in A$ and $x \\notin B$, then $x \\in A - B = \\phi$, impossible. So $x \\in B$ either way.",
          "write": "$x \\in A \\cup B \\Rightarrow x \\in B$ (else $x \\in A - B = \\phi$). So $A \\cup B \\subset B$, and $B \\subset A \\cup B$. Hence $A \\cup B = B$."
        },
        {
          "move": "Do",
          "think": "(iii) $\\Rightarrow$ (iv). $A \\cap B \\subset A$ is always true. Take $x \\in A$. Then $x \\in A \\cup B$, which is $B$, so $x$ is in both.",
          "write": "$x \\in A \\Rightarrow x \\in A \\cup B = B \\Rightarrow x \\in A \\cap B$. So $A \\subset A \\cap B \\subset A$, hence $A \\cap B = A$."
        },
        {
          "move": "Reason",
          "think": "(iv) $\\Rightarrow$ (i) closes the loop: every element of $A$ is an element of $A \\cap B$, so it is in $B$.",
          "write": "$x \\in A = A \\cap B \\Rightarrow x \\in B$. So $A \\subset B$."
        },
        {
          "move": "Check",
          "think": "Test with $A = \\{1\\}$, $B = \\{1, 2\\}$: $A - B = \\phi$, $A \\cup B = \\{1, 2\\} = B$, $A \\cap B = \\{1\\} = A$. All four hold. With $A = \\{1, 3\\}$ instead, $3$ breaks all four at once: $3 \\in A - B$, $3 \\in A \\cup B$ but not in $B$, and $3 \\in A$ but not in $A \\cap B$.",
          "write": "All true together, or all false together ✓",
          "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"125\" class=\"fw\"/><circle cx=\"115\" cy=\"72\" r=\"52\" class=\"fw\"/><circle cx=\"175\" cy=\"72\" r=\"52\" class=\"fw\"/><path d=\"M145 29.5 A52 52 0 1 0 145 114.5 A52 52 0 0 1 145 29.5 Z\" class=\"fo\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"125\" class=\"k1\"/><circle cx=\"115\" cy=\"72\" r=\"52\" class=\"k\"/><circle cx=\"175\" cy=\"72\" r=\"52\" class=\"k\"/><text x=\"16\" y=\"24\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"77.6\" y=\"31.4\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"212.4\" y=\"31.4\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"93\" y=\"77\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"145\" y=\"77\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"197\" y=\"77\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"145\" y=\"153\" text-anchor=\"middle\" class=\"ts\">A = {1, 3}, B = {1, 2}: the 3 breaks all four</text></svg>",
          "cap": "One element outside B breaks every condition"
        }
      ],
      "answer": "Each condition implies the next round the loop (i) $\\Rightarrow$ (ii) $\\Rightarrow$ (iii) $\\Rightarrow$ (iv) $\\Rightarrow$ (i), so the four conditions are equivalent.",
      "carry": "To show several statements are equivalent, prove a closed loop of implications. To prove a set equality, prove two inclusions, and note the one that is always true (like $B \\subset A \\cup B$) in one line.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"8\" y=\"10\" width=\"150\" height=\"120\" class=\"fw\"/><rect x=\"8\" y=\"10\" width=\"150\" height=\"120\" class=\"k1\"/><text x=\"14\" y=\"24\" text-anchor=\"start\" class=\"ts\">U</text><circle cx=\"83\" cy=\"72\" r=\"50\" class=\"fn\"/><circle cx=\"83\" cy=\"72\" r=\"50\" class=\"k\"/><circle cx=\"72\" cy=\"80\" r=\"22\" class=\"fo\"/><circle cx=\"72\" cy=\"80\" r=\"22\" class=\"a\"/><text x=\"72\" y=\"84\" text-anchor=\"middle\" class=\"to\">A</text><text x=\"122\" y=\"38\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"172\" y=\"40\" text-anchor=\"start\" class=\"t\">(i) A ⊂ B</text><text x=\"172\" y=\"66\" text-anchor=\"start\" class=\"t\">(ii) A − B = φ</text><text x=\"172\" y=\"92\" text-anchor=\"start\" class=\"t\">(iii) A ∪ B = B</text><text x=\"172\" y=\"118\" text-anchor=\"start\" class=\"t\">(iv) A ∩ B = A</text><text x=\"145\" y=\"145\" text-anchor=\"middle\" class=\"ts\">Four statements, one picture</text></svg>",
      "cap": "If A sits inside B, all four should hold"
    },
    {
      "title": "Three clubs, one survey",
      "level": "JEE Main (formative only in CBSE)",
      "q": "In a school of 100 students, 45 are in the Coding club, 40 in the Dance club and 35 in the Music club. 15 are in both Coding and Dance, 12 in both Dance and Music, 10 in both Coding and Music, and 5 are in all three. How many students are in (a) no club, (b) exactly one club, (c) exactly two clubs?",
      "hard": "\"15 are in Coding and Dance\" includes the 5 who are in all three. Students who treat 15 as \"only Coding and Dance\" get every region wrong, and the regions no longer add up to 100.",
      "steps": [
        {
          "move": "Read",
          "think": "Call the clubs $C$, $D$, $M$. Each pair count includes the triple. \"No club\" is the complement of the union; \"exactly one\" and \"exactly two\" are separate regions.",
          "write": "$n(C) = 45$, $n(D) = 40$, $n(M) = 35$, $n(C \\cap D) = 15$, $n(D \\cap M) = 12$, $n(C \\cap M) = 10$, $n(C \\cap D \\cap M) = 5$"
        },
        {
          "move": "Picture",
          "think": "Three circles make seven regions inside, plus the outside. I fill from the centre outwards: the triple first, then the \"exactly two\" regions, then the \"only\" regions.",
          "write": "Centre: $5$",
          "fig": "<svg viewBox=\"0 0 300 194\"><rect x=\"10\" y=\"8\" width=\"280\" height=\"172\" class=\"fw\"/><rect x=\"10\" y=\"8\" width=\"280\" height=\"172\" class=\"k1\"/><circle cx=\"115\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"175\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"145\" cy=\"120\" r=\"50\" class=\"k\"/><text x=\"62\" y=\"30\" text-anchor=\"end\" class=\"tn\">C 45</text><text x=\"228\" y=\"30\" text-anchor=\"start\" class=\"tn\">D 40</text><text x=\"203\" y=\"170\" text-anchor=\"start\" class=\"tn\">M 35</text><text x=\"16\" y=\"174\" text-anchor=\"start\" class=\"ts\">U: 100</text><text x=\"145\" y=\"91\" text-anchor=\"middle\" class=\"to\">5</text><text x=\"145\" y=\"52\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"118\" y=\"112\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"172\" y=\"112\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"90\" y=\"62\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"200\" y=\"62\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">?</text></svg>",
          "cap": "Start at the centre"
        },
        {
          "move": "Do",
          "think": "Exactly two: take the triple out of each pair count. Then each \"only\" region is the club total minus its two exactly-two regions and the centre.",
          "write": "$C, D$ only: $15 - 5 = 10$; $D, M$ only: $12 - 5 = 7$; $C, M$ only: $10 - 5 = 5$. Only $C$: $45 - 10 - 5 - 5 = 25$; only $D$: $40 - 10 - 7 - 5 = 18$; only $M$: $35 - 5 - 7 - 5 = 18$."
        },
        {
          "move": "Do",
          "think": "Now add up. The union is all seven inside regions; the outside is the rest of the 100.",
          "write": "Exactly one $= 25 + 18 + 18 = 61$; exactly two $= 10 + 7 + 5 = 22$; $n(C \\cup D \\cup M) = 61 + 22 + 5 = 88$; no club $= 100 - 88 = 12$.",
          "fig": "<svg viewBox=\"0 0 300 194\"><rect x=\"10\" y=\"8\" width=\"280\" height=\"172\" class=\"fw\"/><rect x=\"10\" y=\"8\" width=\"280\" height=\"172\" class=\"k1\"/><circle cx=\"115\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"175\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"145\" cy=\"120\" r=\"50\" class=\"k\"/><text x=\"62\" y=\"30\" text-anchor=\"end\" class=\"tn\">C 45</text><text x=\"228\" y=\"30\" text-anchor=\"start\" class=\"tn\">D 40</text><text x=\"203\" y=\"170\" text-anchor=\"start\" class=\"tn\">M 35</text><text x=\"16\" y=\"174\" text-anchor=\"start\" class=\"ts\">U: 100</text><text x=\"145\" y=\"91\" text-anchor=\"middle\" class=\"to\">5</text><text x=\"145\" y=\"52\" text-anchor=\"middle\" class=\"tn\">10</text><text x=\"118\" y=\"112\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"172\" y=\"112\" text-anchor=\"middle\" class=\"tn\">7</text><text x=\"90\" y=\"62\" text-anchor=\"middle\" class=\"tg\">25</text><text x=\"200\" y=\"62\" text-anchor=\"middle\" class=\"tg\">18</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"tg\">18</text><text x=\"262\" y=\"112\" text-anchor=\"middle\" class=\"to\">12</text></svg>",
          "cap": "Every region filled: they add up to 100"
        },
        {
          "move": "Check",
          "think": "The formula for three sets must agree: add the singles, subtract the pairs, add back the triple. And no region may be negative.",
          "write": "$45 + 40 + 35 - 15 - 12 - 10 + 5 = 88$ ✓; all eight regions are $\\ge 0$ and add to $100$ ✓"
        }
      ],
      "answer": "(a) $12$ students are in no club, (b) $61$ are in exactly one club, (c) $22$ are in exactly two clubs.",
      "carry": "Fill a Venn diagram from the centre outwards, and remember that a count like \"in $C$ and $D$\" includes those in all three. The regions must be zero or more and must add up to the total.",
      "fig": "<svg viewBox=\"0 0 300 194\"><rect x=\"10\" y=\"8\" width=\"280\" height=\"172\" class=\"fw\"/><rect x=\"10\" y=\"8\" width=\"280\" height=\"172\" class=\"k1\"/><circle cx=\"115\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"175\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"145\" cy=\"120\" r=\"50\" class=\"k\"/><text x=\"62\" y=\"30\" text-anchor=\"end\" class=\"tn\">C 45</text><text x=\"228\" y=\"30\" text-anchor=\"start\" class=\"tn\">D 40</text><text x=\"203\" y=\"170\" text-anchor=\"start\" class=\"tn\">M 35</text><text x=\"16\" y=\"174\" text-anchor=\"start\" class=\"ts\">U: 100</text></svg>",
      "cap": "Three clubs, seven regions inside, one outside"
    }
  ],
  "stuck": [
    {
      "move": "Draw the Venn diagram and shade",
      "how": "A shaded picture turns symbols into regions you can see. Shade one piece at a time, then read what is shaded.",
      "eg": "For $(A - B) \\cup (B - A)$: shade $A - B$, then $B - A$. The two crescents are shaded and the overlap is not, so it is $(A \\cup B) - (A \\cap B)$.",
      "fig": "<svg viewBox=\"0 0 290 152\"><rect x=\"10\" y=\"8\" width=\"270\" height=\"120\" class=\"fw\"/><circle cx=\"115\" cy=\"68\" r=\"50\" class=\"fw\"/><circle cx=\"175\" cy=\"68\" r=\"50\" class=\"fw\"/><path d=\"M145 28 A50 50 0 1 0 145 108 A50 50 0 0 1 145 28 Z\" class=\"fo\"/><path d=\"M145 28 A50 50 0 1 1 145 108 A50 50 0 0 0 145 28 Z\" class=\"fo\"/><rect x=\"10\" y=\"8\" width=\"270\" height=\"120\" class=\"k1\"/><circle cx=\"115\" cy=\"68\" r=\"50\" class=\"k\"/><circle cx=\"175\" cy=\"68\" r=\"50\" class=\"k\"/><text x=\"16\" y=\"22\" text-anchor=\"start\" class=\"ts\">U</text><text x=\"79\" y=\"29\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"211\" y=\"29\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"to\">(A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)</text></svg>",
      "cap": "Two crescents shaded, the overlap left out"
    },
    {
      "move": "Test with a tiny example",
      "how": "Pick sets with two or three elements and work out both sides. If they differ, you have a counterexample; if they agree in several tries, look for a proof.",
      "eg": "Is $A - (B \\cup C) = (A - B) \\cap (A - C)$? With $A = \\{1, 2, 3\\}$, $B = \\{1\\}$, $C = \\{2\\}$ both sides are $\\{3\\}$. Now prove it with \"Let $x \\in$ ...\".",
      "fig": "<svg viewBox=\"0 0 290 132\"><text x=\"145\" y=\"22\" text-anchor=\"middle\" class=\"tn\">A = {1, 2, 3},  B = {1},  C = {2}</text><rect x=\"10\" y=\"36\" width=\"270\" height=\"34\" rx=\"6\" class=\"fn\"/><rect x=\"10\" y=\"36\" width=\"270\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"145\" y=\"58\" text-anchor=\"middle\" class=\"t\">A − (B ∪ C) = A − {1, 2} = {3}</text><rect x=\"10\" y=\"80\" width=\"270\" height=\"34\" rx=\"6\" class=\"fo\"/><rect x=\"10\" y=\"80\" width=\"270\" height=\"34\" rx=\"6\" class=\"a\"/><text x=\"145\" y=\"102\" text-anchor=\"middle\" class=\"ts\">(A − B) ∩ (A − C) = {2, 3} ∩ {1, 3} = {3}</text><text x=\"145\" y=\"128\" text-anchor=\"middle\" class=\"tg\">Same. Now look for the proof.</text></svg>",
      "cap": "A tiny example: both sides give {3}"
    },
    {
      "move": "Use the twin law (symmetry)",
      "how": "The laws of sets come in pairs: swap $\\cup$ with $\\cap$ and $\\phi$ with $U$ to get the twin. If you remember one, you have both.",
      "eg": "From $A \\cup \\phi = A$ you get $A \\cap U = A$. From $(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$ you get $(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"8\" y=\"10\" width=\"126\" height=\"28\" rx=\"6\" class=\"fn\"/><rect x=\"8\" y=\"10\" width=\"126\" height=\"28\" rx=\"6\" class=\"k1\"/><text x=\"71\" y=\"29\" text-anchor=\"middle\" class=\"tn\">∪ form</text><rect x=\"156\" y=\"10\" width=\"126\" height=\"28\" rx=\"6\" class=\"fo\"/><rect x=\"156\" y=\"10\" width=\"126\" height=\"28\" rx=\"6\" class=\"a\"/><text x=\"219\" y=\"29\" text-anchor=\"middle\" class=\"to\">∩ form</text><text x=\"71\" y=\"66\" text-anchor=\"middle\" class=\"t\">A ∪ φ = A</text><text x=\"219\" y=\"66\" text-anchor=\"middle\" class=\"t\">A ∩ U = A</text><text x=\"71\" y=\"98\" text-anchor=\"middle\" class=\"ts\">(A ∪ B)′ = A′ ∩ B′</text><text x=\"219\" y=\"98\" text-anchor=\"middle\" class=\"ts\">(A ∩ B)′ = A′ ∪ B′</text><line x1=\"126\" y1=\"62\" x2=\"162\" y2=\"62\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"126\" y1=\"94\" x2=\"162\" y2=\"94\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"145\" y=\"130\" text-anchor=\"middle\" class=\"ts\">Remember one law, get its twin free</text></svg>",
      "cap": "Swap ∪ with ∩ and φ with U"
    },
    {
      "move": "Try the extreme cases",
      "how": "For \"at least\" and \"at most\" questions, push the overlap as small as it can go and as large as it can go.",
      "eg": "Of 50 students, 35 like cricket and 30 like football. Both groups fit inside 50 only if at least $35 + 30 - 50 = 15$ like both. At most $30$ like both, when every football fan also likes cricket.",
      "fig": "<svg viewBox=\"0 0 300 162\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">least overlap</text><rect x=\"30\" y=\"24\" width=\"161\" height=\"12\" class=\"fn\"/><rect x=\"30\" y=\"24\" width=\"161\" height=\"12\" class=\"k1\"/><rect x=\"122\" y=\"40\" width=\"138\" height=\"12\" class=\"fo\"/><rect x=\"122\" y=\"40\" width=\"138\" height=\"12\" class=\"a\"/><text x=\"26\" y=\"34\" text-anchor=\"end\" class=\"tn\">C</text><text x=\"26\" y=\"50\" text-anchor=\"end\" class=\"to\">F</text><line x1=\"122\" y1=\"20\" x2=\"122\" y2=\"58\" class=\"m d\"/><line x1=\"191\" y1=\"20\" x2=\"191\" y2=\"58\" class=\"m d\"/><text x=\"156.5\" y=\"72\" text-anchor=\"middle\" class=\"tg\">both = 15</text><line x1=\"30\" y1=\"82\" x2=\"260\" y2=\"82\" class=\"k1\"/><text x=\"260\" y=\"96\" text-anchor=\"end\" class=\"ts\">50</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"tn\">most overlap</text><rect x=\"30\" y=\"124\" width=\"161\" height=\"12\" class=\"fn\"/><rect x=\"30\" y=\"124\" width=\"161\" height=\"12\" class=\"k1\"/><rect x=\"30\" y=\"140\" width=\"138\" height=\"12\" class=\"fo\"/><rect x=\"30\" y=\"140\" width=\"138\" height=\"12\" class=\"a\"/><text x=\"26\" y=\"134\" text-anchor=\"end\" class=\"tn\">C</text><text x=\"26\" y=\"150\" text-anchor=\"end\" class=\"to\">F</text><text x=\"176\" y=\"150\" text-anchor=\"start\" class=\"tg\">both = 30</text></svg>",
      "cap": "Push the overlap to its smallest and largest"
    },
    {
      "move": "Build it one element at a time",
      "how": "When counting subsets, make one yes-or-no choice for each element and multiply.",
      "eg": "A subset of $\\{a, b, c\\}$ decides: $a$ in or out, $b$ in or out, $c$ in or out. That is $2 \\times 2 \\times 2 = 8$ subsets, from $\\phi$ to $\\{a, b, c\\}$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"8\" y=\"22\" width=\"66\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"8\" y=\"22\" width=\"66\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"41\" y=\"41\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"41\" y=\"57\" text-anchor=\"middle\" class=\"ts\">in or out</text><text x=\"83\" y=\"49\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"92\" y=\"22\" width=\"66\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"92\" y=\"22\" width=\"66\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"125\" y=\"41\" text-anchor=\"middle\" class=\"tn\">b</text><text x=\"125\" y=\"57\" text-anchor=\"middle\" class=\"ts\">in or out</text><text x=\"167\" y=\"49\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"176\" y=\"22\" width=\"66\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"176\" y=\"22\" width=\"66\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"209\" y=\"41\" text-anchor=\"middle\" class=\"tn\">c</text><text x=\"209\" y=\"57\" text-anchor=\"middle\" class=\"ts\">in or out</text><text x=\"266\" y=\"49\" text-anchor=\"middle\" class=\"tg\">= 8</text><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"tn\">2 × 2 × 2 = 2³ subsets</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"ts\">from φ (all out) to {a, b, c} (all in)</text></svg>",
      "cap": "In or out, for each element"
    },
    {
      "move": "Work backwards from the answer",
      "how": "If the question gives a result, write the formula that produces it and solve for what is missing.",
      "eg": "(JEE) A set has 31 proper subsets. Work back: $2^n - 1 = 31$, so $2^n = 32$ and $n = 5$ elements.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"4\" y=\"30\" width=\"66\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"30\" width=\"66\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"37\" y=\"49\" text-anchor=\"middle\" class=\"tn\">31</text><text x=\"37\" y=\"65\" text-anchor=\"middle\" class=\"ts\">proper</text><line x1=\"71\" y1=\"52\" x2=\"85\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"86\" y=\"30\" width=\"66\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"86\" y=\"30\" width=\"66\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"119\" y=\"49\" text-anchor=\"middle\" class=\"tn\">2ⁿ − 1</text><text x=\"119\" y=\"65\" text-anchor=\"middle\" class=\"ts\">= 31</text><line x1=\"153\" y1=\"52\" x2=\"167\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"168\" y=\"30\" width=\"56\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"168\" y=\"30\" width=\"56\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"196\" y=\"49\" text-anchor=\"middle\" class=\"tn\">2ⁿ</text><text x=\"196\" y=\"65\" text-anchor=\"middle\" class=\"ts\">= 32</text><line x1=\"225\" y1=\"52\" x2=\"239\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"240\" y=\"30\" width=\"56\" height=\"44\" rx=\"8\" class=\"fg\"/><rect x=\"240\" y=\"30\" width=\"56\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"268\" y=\"56\" text-anchor=\"middle\" class=\"tg\">n = 5</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">undo the −1, then undo the power</text></svg>",
      "cap": "Start from what you are given and undo it"
    }
  ],
  "checks": [
    "Each element written once, braces for sets; round brackets are for intervals and ordered pairs.",
    "Complement: every listed element is inside $U$, and $A \\cup A^{\\prime} = U$, $A \\cap A^{\\prime} = \\phi$.",
    "Venn counts: every region is zero or more, and the regions add up to $n(U)$.",
    "Intervals: a square bracket only where the end belongs; $\\infty$ always takes a round bracket."
  ],
  "life": {
    "examples": [
      {
        "title": "Counting a union",
        "q": "In a school, $n(A) = 25$ students are in the Class 11 group and $n(B) = 18$ are in the sports group, and $n(A \\cap B) = 7$ are in both. How many students are in at least one group?",
        "life": "When the same notice is posted in two WhatsApp groups, a person who is in both groups sees it twice, so the number of people reached is less than the two group sizes added together.",
        "solve": "The real thing says: count the people in both groups only once. Prove it: $n(A) + n(B)$ counts the 7 common students twice, so subtract them once. $n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 25 + 18 - 7 = 36$.",
        "cap": "The 7 in both groups get the notice twice but count once",
        "fig": "<svg viewBox=\"0 0 300 172\"><rect x=\"10\" y=\"22\" width=\"280\" height=\"120\" class=\"fw\"/><circle cx=\"115\" cy=\"82\" r=\"54\" class=\"fw\"/><circle cx=\"185\" cy=\"82\" r=\"54\" class=\"fw\"/><rect x=\"10\" y=\"22\" width=\"280\" height=\"120\" class=\"k1\"/><circle cx=\"115\" cy=\"82\" r=\"54\" class=\"k\"/><circle cx=\"185\" cy=\"82\" r=\"54\" class=\"k\"/><text x=\"80\" y=\"16\" text-anchor=\"middle\" class=\"tn\">class group: 25</text><text x=\"220\" y=\"16\" text-anchor=\"middle\" class=\"tn\">sports group: 18</text><text x=\"96\" y=\"86\" text-anchor=\"middle\" class=\"tn\">18</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"to\">7</text><text x=\"204\" y=\"86\" text-anchor=\"middle\" class=\"tn\">11</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" class=\"tg\">reached = 25 + 18 − 7 = 36</text></svg>"
      },
      {
        "title": "Intervals and their brackets",
        "q": "Write, as intervals of real numbers, the set of ages $x$ (in years) of people who are adults and the set of ages of people who are minors, if a person is an adult from age 18 onwards. Does 18 belong to each set?",
        "life": "In India a person becomes an adult (a major) on turning 18, and a person below 18 is a minor. On the 18th birthday a person stops being a minor and is an adult.",
        "solve": "The real thing says: age 18 is on the adult side, and no age is in both groups. Prove it: adults are $\\{x : x \\ge 18\\} = [18, \\infty)$, square bracket because 18 is included. Minors are $\\{x : 0 \\le x \\lt 18\\} = [0, 18)$, round bracket because 18 is left out. The two sets are disjoint, and their union $[0, \\infty)$ is every possible age, so each is the complement of the other.",
        "cap": "Filled dot: 18 belongs. Hollow dot: 18 is left out.",
        "fig": "<svg viewBox=\"0 0 300 142\"><line x1=\"16\" y1=\"96\" x2=\"278\" y2=\"96\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"24\" y1=\"92\" x2=\"24\" y2=\"100\" class=\"k1\"/><text x=\"24\" y=\"113\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"105.3\" y1=\"92\" x2=\"105.3\" y2=\"100\" class=\"k1\"/><text x=\"105.3\" y=\"113\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"170.4\" y1=\"92\" x2=\"170.4\" y2=\"100\" class=\"k1\"/><text x=\"170.4\" y=\"113\" text-anchor=\"middle\" class=\"ts\">18</text><line x1=\"268\" y1=\"92\" x2=\"268\" y2=\"100\" class=\"k1\"/><text x=\"268\" y=\"113\" text-anchor=\"middle\" class=\"ts\">30</text><line x1=\"170.4\" y1=\"50\" x2=\"170.4\" y2=\"92\" class=\"m d\"/><line x1=\"24\" y1=\"40\" x2=\"170.4\" y2=\"40\" class=\"k w4\"/><circle cx=\"24\" cy=\"40\" r=\"4.5\" class=\"ink\"/><circle cx=\"170.4\" cy=\"40\" r=\"5\" class=\"fw\"/><circle cx=\"170.4\" cy=\"40\" r=\"5\" class=\"k\"/><line x1=\"170.4\" y1=\"68\" x2=\"256.6\" y2=\"68\" class=\"a w4\"/><line x1=\"255\" y1=\"68\" x2=\"271.3\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"170.4\" cy=\"68\" r=\"5\" class=\"dot\"/><text x=\"97.2\" y=\"30\" text-anchor=\"middle\" class=\"tn\">minor: [0, 18)</text><text x=\"219.2\" y=\"58\" text-anchor=\"middle\" class=\"to\">adult: [18, ∞)</text><text x=\"150\" y=\"134\" text-anchor=\"middle\" class=\"ts\">age in years</text></svg>"
      },
      {
        "title": "Counting subsets",
        "q": "How many subsets does the set $\\{a, b, c\\}$ have?",
        "life": "At a sandwich counter you may add any of three extras, cheese, onion and tomato, or none of them. Every different choice of extras is a different sandwich.",
        "solve": "The real thing says: for each extra you decide yes or no. Prove it: a subset of $\\{a, b, c\\}$ makes the same three yes-or-no choices, so there are $2 \\times 2 \\times 2 = 2^3 = 8$ subsets, from $\\phi$ (a plain sandwich) to $\\{a, b, c\\}$ (all three extras).",
        "cap": "Three yes-or-no choices make 8 different sandwiches",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"30\" width=\"110\" height=\"22\" rx=\"10\" class=\"fs\"/><rect x=\"20\" y=\"30\" width=\"110\" height=\"22\" rx=\"10\" class=\"k\"/><rect x=\"26\" y=\"54\" width=\"98\" height=\"6\" rx=\"3\" class=\"fo\"/><rect x=\"26\" y=\"54\" width=\"98\" height=\"6\" rx=\"3\" class=\"a\"/><rect x=\"26\" y=\"62\" width=\"98\" height=\"6\" rx=\"3\" class=\"fg\"/><rect x=\"26\" y=\"62\" width=\"98\" height=\"6\" rx=\"3\" class=\"g\"/><rect x=\"20\" y=\"70\" width=\"110\" height=\"22\" rx=\"10\" class=\"fs\"/><rect x=\"20\" y=\"70\" width=\"110\" height=\"22\" rx=\"10\" class=\"k\"/><rect x=\"156\" y=\"14\" width=\"132\" height=\"28\" rx=\"8\" class=\"fw\"/><rect x=\"156\" y=\"14\" width=\"132\" height=\"28\" rx=\"8\" class=\"k1\"/><text x=\"222\" y=\"32\" text-anchor=\"middle\" class=\"tn\">cheese: yes / no</text><rect x=\"156\" y=\"50\" width=\"132\" height=\"28\" rx=\"8\" class=\"fw\"/><rect x=\"156\" y=\"50\" width=\"132\" height=\"28\" rx=\"8\" class=\"k1\"/><text x=\"222\" y=\"68\" text-anchor=\"middle\" class=\"tn\">onion: yes / no</text><rect x=\"156\" y=\"86\" width=\"132\" height=\"28\" rx=\"8\" class=\"fw\"/><rect x=\"156\" y=\"86\" width=\"132\" height=\"28\" rx=\"8\" class=\"k1\"/><text x=\"222\" y=\"104\" text-anchor=\"middle\" class=\"tn\">tomato: yes / no</text><text x=\"75\" y=\"112\" text-anchor=\"middle\" class=\"ts\">sandwich</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"tg\">2 × 2 × 2 = 8 choices, plain one included</text></svg>"
      }
    ]
  }
};
