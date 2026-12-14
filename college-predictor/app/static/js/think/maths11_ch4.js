/* Maths Studio (Class 11), Chapter 4 Complex Numbers and Quadratic Equations: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch4",
  "model": {
    "name": "Split, simplify, picture, check",
    "idea": "Every question in this chapter treats $a + ib$ as two real numbers that travel together. Write each number in the form $a + ib$, use the right tool for the operation, split into real and imaginary parts when there is an equation, picture it on the Argand plane when it is about size or distance, then check.",
    "steps": [
      {
        "k": "Write it as $a + ib$",
        "ask": "Is every number written as a real part plus $i$ times a real part?",
        "tip": "Take $i$ out of each $\\sqrt{-a}$ first, and replace every $i^2$ by $-1$ at once."
      },
      {
        "k": "Pick the tool",
        "ask": "Is it a power of $i$, a product, a quotient or a modulus?",
        "tip": "Power of $i$: keep only the remainder on division by 4. Quotient: multiply top and bottom by the conjugate of the bottom."
      },
      {
        "k": "Split into two equations",
        "ask": "Does the question give an equation with unknowns that are real?",
        "tip": "One complex equation gives two real equations: real part = real part, imaginary part = imaginary part."
      },
      {
        "k": "Picture it",
        "ask": "Is the question about size, distance or a mirror image?",
        "tip": "$|z|$ is the distance from O, $|z_1 - z_2|$ is the distance between two points, and $\\bar z$ is the mirror image in the real axis."
      },
      {
        "k": "Check it",
        "ask": "Does the answer pass a quick test?",
        "tip": "Multiply a quotient back by the denominator, or compare moduli: $|z_1/z_2|$ must equal $|z_1|/|z_2|$."
      }
    ],
    "cues": [
      [
        "a power of $i$, such as $i^{-39}$ or $i^{2026}$",
        "divide the power by 4 and keep the remainder 0, 1, 2 or 3"
      ],
      [
        "write the quotient in the form $a + ib$",
        "multiply the numerator and the denominator by the conjugate of the denominator"
      ],
      [
        "find real $x$ and $y$",
        "collect the real and imaginary parts and equate them: two real equations"
      ],
      [
        "modulus of a product or a quotient",
        "take the modulus of each piece separately: $|z_1z_2| = |z_1||z_2|$"
      ],
      [
        "$\\sqrt{-a}\\times\\sqrt{-b}$",
        "take $i$ out of each root first; the answer is $-\\sqrt{ab}$, not $\\sqrt{ab}$"
      ],
      [
        "$|z - z_0|$ in a condition (JEE)",
        "read it as the distance of $z$ from the point $z_0$ and draw it"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"37.2\" y1=\"100\" x2=\"268.8\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"190.4\" x2=\"70\" y2=\"5.6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266.8\" y=\"114\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"76\" y=\"11.6\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"65\" y=\"113\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"178\" y1=\"28\" x2=\"178\" y2=\"100\" class=\"m d\"/><line x1=\"178\" y1=\"100\" x2=\"178\" y2=\"172\" class=\"m d\"/><line x1=\"70\" y1=\"100\" x2=\"175\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"100\" x2=\"178\" y2=\"100\" class=\"a w3\"/><circle cx=\"178\" cy=\"28\" r=\"4\" class=\"dot\"/><circle cx=\"178\" cy=\"172\" r=\"4\" class=\"ink\"/><text x=\"187\" y=\"32\" text-anchor=\"start\" class=\"tn\">z = a + ib</text><text x=\"187\" y=\"176\" text-anchor=\"start\" class=\"ts\">z̄ = a − ib</text><text x=\"124\" y=\"116\" text-anchor=\"middle\" class=\"to\">a (real part)</text><text x=\"185\" y=\"78\" text-anchor=\"start\" class=\"to\">b</text><text x=\"110\" y=\"64\" text-anchor=\"middle\" class=\"to\">|z|</text></svg>",
    "cap": "Real part across, imaginary part up; |z| is the distance from O"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is $\\sqrt{-4}\\times\\sqrt{-9}$ equal to $-6$ and not $\\sqrt{36} = 6$?",
      "hint": "Write each root using $i$ first. Which rule did the answer $6$ use, and for which numbers was that rule proved?",
      "answer": "$\\sqrt{-4} = 2i$ and $\\sqrt{-9} = 3i$, so the product is $6i^2 = -6$. The answer $6$ used the rule $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$, which is proved only when $a$ and $b$ are not both negative. If it held for negatives, we could write $1 = \\sqrt{(-1)(-1)} = \\sqrt{-1}\\sqrt{-1} = i^2 = -1$, which is false. So always take $i$ out first, then multiply.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"26\" y1=\"140\" x2=\"248\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"90\" y1=\"162\" x2=\"90\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"154\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"96\" y=\"24\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"85\" y=\"153\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"30\" y1=\"137\" x2=\"30\" y2=\"143\" class=\"k1\"/><line x1=\"60\" y1=\"137\" x2=\"60\" y2=\"143\" class=\"k1\"/><line x1=\"120\" y1=\"137\" x2=\"120\" y2=\"143\" class=\"k1\"/><line x1=\"150\" y1=\"137\" x2=\"150\" y2=\"143\" class=\"k1\"/><line x1=\"180\" y1=\"137\" x2=\"180\" y2=\"143\" class=\"k1\"/><line x1=\"210\" y1=\"137\" x2=\"210\" y2=\"143\" class=\"k1\"/><line x1=\"240\" y1=\"137\" x2=\"240\" y2=\"143\" class=\"k1\"/><line x1=\"87\" y1=\"110\" x2=\"93\" y2=\"110\" class=\"k1\"/><line x1=\"87\" y1=\"80\" x2=\"93\" y2=\"80\" class=\"k1\"/><line x1=\"87\" y1=\"50\" x2=\"93\" y2=\"50\" class=\"k1\"/><circle cx=\"90\" cy=\"80\" r=\"4\" class=\"dot\"/><circle cx=\"90\" cy=\"50\" r=\"4\" class=\"dot\"/><text x=\"100\" y=\"84\" text-anchor=\"start\" class=\"tn\">2i = √−4</text><text x=\"100\" y=\"54\" text-anchor=\"start\" class=\"tn\">3i = √−9</text><text x=\"205\" y=\"118\" text-anchor=\"middle\" class=\"to\">their product = ?</text></svg>",
      "cap": "Both square roots sit on the imaginary axis"
    },
    {
      "type": "compare",
      "q": "On the Argand plane, compare the positions of $z = 3 + 2i$, its conjugate $\\bar z$ and $-z$. What is the same for all three?",
      "hint": "$\\bar z$ changes the sign of one part and $-z$ changes both. What move of the plane does each change make?",
      "answer": "$\\bar z = 3 - 2i$ is the mirror image of $z$ in the real axis. $-z = -3 - 2i$ is the point opposite $z$ through O, a half turn about O. What stays the same is the distance from O: all three are $\\sqrt{9 + 4} = \\sqrt{13}$ from O, so $|z| = |\\bar z| = |-z|$.",
      "fig": "<svg viewBox=\"0 0 280 180\"><line x1=\"16\" y1=\"92\" x2=\"268\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"174\" x2=\"140\" y2=\"6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266\" y=\"106\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"146\" y=\"12\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"135\" y=\"105\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"20\" y1=\"89\" x2=\"20\" y2=\"95\" class=\"k1\"/><line x1=\"50\" y1=\"89\" x2=\"50\" y2=\"95\" class=\"k1\"/><line x1=\"80\" y1=\"89\" x2=\"80\" y2=\"95\" class=\"k1\"/><line x1=\"110\" y1=\"89\" x2=\"110\" y2=\"95\" class=\"k1\"/><line x1=\"170\" y1=\"89\" x2=\"170\" y2=\"95\" class=\"k1\"/><line x1=\"200\" y1=\"89\" x2=\"200\" y2=\"95\" class=\"k1\"/><line x1=\"230\" y1=\"89\" x2=\"230\" y2=\"95\" class=\"k1\"/><line x1=\"260\" y1=\"89\" x2=\"260\" y2=\"95\" class=\"k1\"/><line x1=\"137\" y1=\"152\" x2=\"143\" y2=\"152\" class=\"k1\"/><line x1=\"137\" y1=\"122\" x2=\"143\" y2=\"122\" class=\"k1\"/><line x1=\"137\" y1=\"62\" x2=\"143\" y2=\"62\" class=\"k1\"/><line x1=\"137\" y1=\"32\" x2=\"143\" y2=\"32\" class=\"k1\"/><circle cx=\"230\" cy=\"32\" r=\"4\" class=\"dot\"/><text x=\"230\" y=\"23\" text-anchor=\"middle\" class=\"tn\">z = 3 + 2i</text><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"ts\">II</text><text x=\"210\" y=\"150\" text-anchor=\"middle\" class=\"ts\">IV</text><text x=\"70\" y=\"150\" text-anchor=\"middle\" class=\"ts\">III</text></svg>",
      "cap": "Where do the conjugate and −z go?"
    },
    {
      "type": "flaw",
      "q": "A student writes: since $|z_1z_2| = |z_1||z_2|$, also $|z_1 + z_2| = |z_1| + |z_2|$. So $|(3 + 4i) + (-3 + 4i)| = 5 + 5 = 10$. Where is the flaw?",
      "hint": "Add the two numbers first, then take the modulus. Then think of each number as an arrow from O.",
      "answer": "The sum is $8i$, so $|z_1 + z_2| = 8$, not $10$. The modulus splits over products and quotients, but not over sums. As arrows, $z_1$, $z_2$ and $z_1 + z_2$ make a triangle, and one side of a triangle is shorter than the other two together. In general $|z_1 + z_2| \\le |z_1| + |z_2|$, with equality only when the two arrows point the same way.",
      "fig": "<svg viewBox=\"0 0 280 175\"><line x1=\"24.2\" y1=\"150\" x2=\"259.8\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"161.8\" x2=\"140\" y2=\"22.4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"257.8\" y=\"164\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"146\" y=\"28.4\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"135\" y=\"163\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"36\" y1=\"147\" x2=\"36\" y2=\"153\" class=\"k1\"/><line x1=\"62\" y1=\"147\" x2=\"62\" y2=\"153\" class=\"k1\"/><line x1=\"88\" y1=\"147\" x2=\"88\" y2=\"153\" class=\"k1\"/><line x1=\"114\" y1=\"147\" x2=\"114\" y2=\"153\" class=\"k1\"/><line x1=\"166\" y1=\"147\" x2=\"166\" y2=\"153\" class=\"k1\"/><line x1=\"192\" y1=\"147\" x2=\"192\" y2=\"153\" class=\"k1\"/><line x1=\"218\" y1=\"147\" x2=\"218\" y2=\"153\" class=\"k1\"/><line x1=\"244\" y1=\"147\" x2=\"244\" y2=\"153\" class=\"k1\"/><line x1=\"137\" y1=\"124\" x2=\"143\" y2=\"124\" class=\"k1\"/><line x1=\"137\" y1=\"98\" x2=\"143\" y2=\"98\" class=\"k1\"/><line x1=\"137\" y1=\"72\" x2=\"143\" y2=\"72\" class=\"k1\"/><line x1=\"137\" y1=\"46\" x2=\"143\" y2=\"46\" class=\"k1\"/><line x1=\"140\" y1=\"150\" x2=\"216\" y2=\"49\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"150\" x2=\"64\" y2=\"49\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"222\" y=\"40\" text-anchor=\"start\" class=\"tn\">3 + 4i</text><text x=\"58\" y=\"40\" text-anchor=\"end\" class=\"tn\">−3 + 4i</text><text x=\"199.4\" y=\"102\" text-anchor=\"start\" class=\"ts\">5</text><text x=\"80.6\" y=\"102\" text-anchor=\"end\" class=\"ts\">5</text></svg>",
      "cap": "Two arrows of length 5. How long is their sum?"
    },
    {
      "type": "predict",
      "q": "Predict where the point $3 + 2i$ moves when the number is multiplied by $i$. Then check by calculating.",
      "hint": "Multiply $1$ by $i$ again and again: $1, i, -1, -i$. How far round O does each step turn the point, and does its distance from O change?",
      "answer": "Each multiplication by $i$ turns a point a quarter turn ($90^\\circ$) anticlockwise about O and keeps its distance from O. So $3 + 2i$, in the first quadrant, should move into the second quadrant. Check: $i(3 + 2i) = 3i + 2i^2 = -2 + 3i$. Both points are $\\sqrt{13}$ from O, and the arrows to $(3, 2)$ and $(-2, 3)$ are at right angles.",
      "fig": "<svg viewBox=\"0 0 280 165\"><line x1=\"28\" y1=\"120\" x2=\"268\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"148\" x2=\"140\" y2=\"37\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266\" y=\"134\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"146\" y=\"43\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"135\" y=\"133\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"50\" y1=\"117\" x2=\"50\" y2=\"123\" class=\"k1\"/><line x1=\"80\" y1=\"117\" x2=\"80\" y2=\"123\" class=\"k1\"/><line x1=\"110\" y1=\"117\" x2=\"110\" y2=\"123\" class=\"k1\"/><line x1=\"170\" y1=\"117\" x2=\"170\" y2=\"123\" class=\"k1\"/><line x1=\"200\" y1=\"117\" x2=\"200\" y2=\"123\" class=\"k1\"/><line x1=\"230\" y1=\"117\" x2=\"230\" y2=\"123\" class=\"k1\"/><line x1=\"260\" y1=\"117\" x2=\"260\" y2=\"123\" class=\"k1\"/><line x1=\"137\" y1=\"90\" x2=\"143\" y2=\"90\" class=\"k1\"/><line x1=\"137\" y1=\"60\" x2=\"143\" y2=\"60\" class=\"k1\"/><line x1=\"140\" y1=\"120\" x2=\"227\" y2=\"62\" class=\"k1\"/><circle cx=\"230\" cy=\"60\" r=\"4\" class=\"dot\"/><text x=\"236\" y=\"54\" text-anchor=\"start\" class=\"tn\">3 + 2i</text><circle cx=\"170\" cy=\"120\" r=\"4\" class=\"ink\"/><circle cx=\"140\" cy=\"90\" r=\"4\" class=\"ink\"/><text x=\"172\" y=\"136\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"134\" y=\"94\" text-anchor=\"end\" class=\"tn\">i</text><path d=\"M170 113 A30 30 0 0 0 147 90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"78\" text-anchor=\"start\" class=\"to\">× i</text><text x=\"270\" y=\"156\" text-anchor=\"end\" class=\"to\">(3 + 2i) × i = ?</text></svg>",
      "cap": "Multiplying 1 by i moves it to i. Where does 3 + 2i go?"
    },
    {
      "type": "whatif",
      "q": "What if we try to decide whether $i \\gt 0$ or $i \\lt 0$? Can complex numbers be put in order like real numbers?",
      "hint": "For real numbers, multiplying both sides of $a \\gt 0$ by the positive number $a$ keeps the sign. Try this with $a = i$, and then with $a = -i$.",
      "answer": "Suppose $i \\gt 0$. Multiplying both sides by the positive number $i$ gives $i^2 \\gt 0$, that is $-1 \\gt 0$, which is false. Suppose $i \\lt 0$. Then $-i \\gt 0$, and multiplying by $-i$ gives $(-i)^2 \\gt 0$, again $-1 \\gt 0$. Both choices fail, so complex numbers cannot be ordered with the usual rules. That is why we never write $z_1 \\gt z_2$; we compare moduli instead."
    },
    {
      "type": "real",
      "q": "In an AC circuit, electrical engineers write the opposition of a $3\\,\\Omega$ resistor in series with a coil of reactance $4\\,\\Omega$ as the complex number $3 + 4i$ (they write $j$ for $i$, because $i$ stands for current). Why is the total opposition $5\\,\\Omega$ and not $7\\,\\Omega$?",
      "hint": "On the Argand plane the two parts lie along perpendicular axes. What does the size of a complex number measure?",
      "answer": "The size of $3 + 4i$ is its modulus, the distance of the point $(3, 4)$ from O: $\\sqrt{3^2 + 4^2} = 5$. The resistance and the reactance lie along perpendicular axes, so they combine like the two legs of a right triangle, not like two numbers on one line. That is why the circuit's total opposition (its impedance) is $5\\,\\Omega$.",
      "fig": "<svg viewBox=\"0 0 280 175\"><line x1=\"41\" y1=\"150\" x2=\"260\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"166\" x2=\"60\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"164\" text-anchor=\"end\" class=\"ts\">resistance</text><text x=\"66\" y=\"16\" text-anchor=\"start\" class=\"ts\">reactance</text><text x=\"55\" y=\"163\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"90\" y1=\"147\" x2=\"90\" y2=\"153\" class=\"k1\"/><line x1=\"120\" y1=\"147\" x2=\"120\" y2=\"153\" class=\"k1\"/><line x1=\"150\" y1=\"147\" x2=\"150\" y2=\"153\" class=\"k1\"/><line x1=\"180\" y1=\"147\" x2=\"180\" y2=\"153\" class=\"k1\"/><line x1=\"210\" y1=\"147\" x2=\"210\" y2=\"153\" class=\"k1\"/><line x1=\"240\" y1=\"147\" x2=\"240\" y2=\"153\" class=\"k1\"/><line x1=\"57\" y1=\"120\" x2=\"63\" y2=\"120\" class=\"k1\"/><line x1=\"57\" y1=\"90\" x2=\"63\" y2=\"90\" class=\"k1\"/><line x1=\"57\" y1=\"60\" x2=\"63\" y2=\"60\" class=\"k1\"/><line x1=\"57\" y1=\"30\" x2=\"63\" y2=\"30\" class=\"k1\"/><line x1=\"60\" y1=\"150\" x2=\"150\" y2=\"150\" class=\"k w3\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"30\" class=\"k w3\"/><line x1=\"60\" y1=\"150\" x2=\"148\" y2=\"33\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"150\" cy=\"30\" r=\"4\" class=\"dot\"/><text x=\"157\" y=\"32\" text-anchor=\"start\" class=\"tn\">3 + 4i</text><text x=\"105\" y=\"166\" text-anchor=\"middle\" class=\"tn\">R = 3 Ω</text><text x=\"157\" y=\"112\" text-anchor=\"start\" class=\"tn\">X = 4 Ω</text><text x=\"100\" y=\"72\" text-anchor=\"end\" class=\"to\">size?</text></svg>",
      "cap": "Resistance across, reactance up"
    },
    {
      "type": "predict",
      "q": "(JEE) One root of $x^2 + px + q = 0$, where $p$ and $q$ are real, is $1 - 2i$. Predict the other root without solving, then find $p$ and $q$.",
      "hint": "Take the conjugate of both sides of $z^2 + pz + q = 0$. What happens to $p$, $q$ and $0$?",
      "answer": "The other root is $1 + 2i$. Taking the conjugate of $z^2 + pz + q = 0$ gives $\\bar z^2 + p\\bar z + q = 0$, because $p$, $q$ and $0$ are real and equal their own conjugates. So $\\bar z$ is a root as well. Sum of roots $= 2 = -p$ and product $= (1 - 2i)(1 + 2i) = 1 + 4 = 5 = q$, so $p = -2$ and $q = 5$."
    },
    {
      "type": "why",
      "q": "Why is $z\\bar z$ always a real number that is never negative? How does this help when we divide?",
      "hint": "Multiply out $(a + ib)(a - ib)$ and watch the two middle terms and the $i^2$.",
      "answer": "$(a + ib)(a - ib) = a^2 - iab + iab - i^2b^2 = a^2 + b^2$. The middle terms cancel and $-i^2b^2 = +b^2$, so the result is a sum of two squares of real numbers: real and never negative. It equals $|z|^2$. So multiplying a denominator $c + id$ by its conjugate turns it into the real number $c^2 + d^2$, and the quotient can then be written as $a + ib$.",
      "fig": "<svg viewBox=\"0 0 280 180\"><line x1=\"50.4\" y1=\"90\" x2=\"248\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"174\" x2=\"80\" y2=\"2\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"104\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"86\" y=\"8\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"75\" y=\"103\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"80\" y1=\"90\" x2=\"173\" y2=\"28\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"90\" x2=\"173\" y2=\"152\" class=\"k1 d\" marker-end=\"url(#ar)\"/><circle cx=\"176\" cy=\"26\" r=\"4\" class=\"dot\"/><circle cx=\"176\" cy=\"154\" r=\"4\" class=\"ink\"/><text x=\"183\" y=\"30\" text-anchor=\"start\" class=\"tn\">z = a + ib</text><text x=\"183\" y=\"158\" text-anchor=\"start\" class=\"tn\">z̄ = a − ib</text><text x=\"118\" y=\"50\" text-anchor=\"end\" class=\"ts\">|z|</text><text x=\"118\" y=\"138\" text-anchor=\"end\" class=\"ts\">|z̄|</text><line x1=\"176\" y1=\"32\" x2=\"176\" y2=\"148\" class=\"m dd\"/></svg>",
      "cap": "z and its mirror image are the same distance from O"
    }
  ],
  "worked": [
    {
      "title": "When is a quotient purely real?",
      "level": "Board 3 marks",
      "q": "Find the real values of $\\theta$ for which $\\dfrac{3 + 2i\\sin\\theta}{1 - 2i\\sin\\theta}$ is purely real.",
      "hard": "The answer is a whole family of angles, and $i$ sits in the denominator, so the imaginary part cannot be read off directly. Students who set something equal to zero too early get a wrong condition.",
      "steps": [
        {
          "move": "Read",
          "think": "Purely real means the imaginary part is zero. But while $i$ is in the denominator I cannot see the imaginary part, so the first job is to make the denominator real.",
          "write": "Want: imaginary part $= 0$, after the denominator is made real."
        },
        {
          "move": "Recall",
          "think": "To clear $i$ from a denominator, multiply above and below by its conjugate. Since $\\theta$ is real, $\\sin\\theta$ is real, so the conjugate of $1 - 2i\\sin\\theta$ is $1 + 2i\\sin\\theta$.",
          "write": "Multiply by $\\dfrac{1 + 2i\\sin\\theta}{1 + 2i\\sin\\theta}$."
        },
        {
          "move": "Do",
          "think": "Write $s$ for $\\sin\\theta$ to keep it short. Multiply out the top like brackets and put $i^2 = -1$. The bottom is a number times its conjugate, so it is a sum of squares.",
          "write": "Top: $(3 + 2is)(1 + 2is) = 3 + 6is + 2is + 4i^2s^2 = (3 - 4s^2) + 8is$. Bottom: $1 + 4s^2$."
        },
        {
          "move": "Reason",
          "think": "The bottom $1 + 4\\sin^2\\theta$ is real and at least 1, so it is never zero and dividing by it does not change which part is imaginary. So the quotient is purely real exactly when the imaginary part of the top is zero.",
          "write": "$\\dfrac{3 - 4\\sin^2\\theta}{1 + 4\\sin^2\\theta} + i\\,\\dfrac{8\\sin\\theta}{1 + 4\\sin^2\\theta}$, so need $8\\sin\\theta = 0$.",
          "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"72.5\" y=\"40\" text-anchor=\"middle\" class=\"tn\">real part</text><text x=\"72.5\" y=\"56\" text-anchor=\"middle\" class=\"ts\">(3 − 4s²) ÷ (1 + 4s²)</text><rect x=\"150\" y=\"20\" width=\"130\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"150\" y=\"20\" width=\"130\" height=\"46\" rx=\"8\" class=\"a\"/><text x=\"215\" y=\"40\" text-anchor=\"middle\" class=\"to\">imaginary part</text><text x=\"215\" y=\"56\" text-anchor=\"middle\" class=\"ts\">8s ÷ (1 + 4s²)</text><line x1=\"215\" y1=\"70\" x2=\"215\" y2=\"92\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"215\" y=\"108\" text-anchor=\"middle\" class=\"to\">must be 0</text><text x=\"72\" y=\"96\" text-anchor=\"middle\" class=\"ts\">s = sin θ, bottom ≥ 1</text></svg>",
          "cap": "Real part and imaginary part, over the same real bottom"
        },
        {
          "move": "Do",
          "think": "$\\sin\\theta = 0$ at every whole multiple of $\\pi$.",
          "write": "$\\sin\\theta = 0 \\Rightarrow \\theta = n\\pi$, $n \\in \\mathbb{Z}$"
        },
        {
          "move": "Check",
          "think": "Try $\\theta = \\pi$: $\\sin\\pi = 0$ and the number is $\\dfrac{3}{1} = 3$, real. Try a value that should fail, $\\theta = \\dfrac{\\pi}{2}$: $\\dfrac{3 + 2i}{1 - 2i} = \\dfrac{(3 + 2i)(1 + 2i)}{5} = \\dfrac{-1 + 8i}{5}$, not real. Both agree.",
          "write": "$\\theta = \\pi$: $3$ ✓. $\\theta = \\dfrac{\\pi}{2}$: $-\\dfrac{1}{5} + \\dfrac{8}{5}i$, not real ✓",
          "fig": "<svg viewBox=\"0 0 280 160\"><line x1=\"68\" y1=\"120\" x2=\"278\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"139\" x2=\"150\" y2=\"34\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"276\" y=\"134\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"156\" y=\"40\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"145\" y=\"133\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"90\" y1=\"117\" x2=\"90\" y2=\"123\" class=\"k1\"/><line x1=\"120\" y1=\"117\" x2=\"120\" y2=\"123\" class=\"k1\"/><line x1=\"180\" y1=\"117\" x2=\"180\" y2=\"123\" class=\"k1\"/><line x1=\"210\" y1=\"117\" x2=\"210\" y2=\"123\" class=\"k1\"/><line x1=\"240\" y1=\"117\" x2=\"240\" y2=\"123\" class=\"k1\"/><line x1=\"270\" y1=\"117\" x2=\"270\" y2=\"123\" class=\"k1\"/><line x1=\"147\" y1=\"90\" x2=\"153\" y2=\"90\" class=\"k1\"/><line x1=\"147\" y1=\"60\" x2=\"153\" y2=\"60\" class=\"k1\"/><circle cx=\"240\" cy=\"120\" r=\"5\" class=\"dot\"/><text x=\"240\" y=\"108\" text-anchor=\"middle\" class=\"tg\">θ = π: 3</text><circle cx=\"144\" cy=\"72\" r=\"5\" class=\"pos\"/><text x=\"157.5\" y=\"61.5\" text-anchor=\"start\" class=\"tr\">θ = π/2:</text><text x=\"157.5\" y=\"77.5\" text-anchor=\"start\" class=\"tr\">−⅕ + (8/5)i</text></svg>",
          "cap": "θ = π gives 3 on the real axis; θ = π/2 gives a point off it"
        }
      ],
      "answer": "$\\theta = n\\pi$, where $n$ is any integer.",
      "carry": "Make the denominator real first, using the conjugate. Only then read off the real and imaginary parts and set the one you need to zero.",
      "fig": "<svg viewBox=\"0 0 280 120\"><rect x=\"40\" y=\"14\" width=\"130\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"14\" width=\"130\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"105\" y=\"34\" text-anchor=\"middle\" class=\"tn\">3 + 2i sin θ</text><line x1=\"36\" y1=\"58\" x2=\"174\" y2=\"58\" class=\"k\"/><rect x=\"40\" y=\"72\" width=\"130\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"72\" width=\"130\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"105\" y=\"92\" text-anchor=\"middle\" class=\"tn\">1 − 2i sin θ</text><line x1=\"178\" y1=\"87\" x2=\"200\" y2=\"87\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"206\" y=\"76\" text-anchor=\"start\" class=\"to\">make the</text><text x=\"206\" y=\"92\" text-anchor=\"start\" class=\"to\">bottom</text><text x=\"206\" y=\"108\" text-anchor=\"start\" class=\"to\">real first</text></svg>",
      "cap": "i sits in the denominator"
    },
    {
      "title": "Undo a cube root, then equate parts",
      "level": "Board 3 marks (proof) · NCERT Miscellaneous",
      "q": "If $(x + iy)^{1/3} = a + ib$, where $x$, $y$, $a$, $b$ are real and $a$, $b$ are not zero, show that $\\dfrac{x}{a} + \\dfrac{y}{b} = 4(a^2 - b^2)$.",
      "hard": "The chapter has no rule for cube roots of complex numbers, so the question looks impossible. The trick is to remove the root instead of working with it.",
      "steps": [
        {
          "move": "Read",
          "think": "The result has $\\dfrac{x}{a}$ and $\\dfrac{y}{b}$, so I need $x$ and $y$ written in terms of $a$ and $b$. All four letters are real, so equating parts will be allowed.",
          "write": "Target: $x$ and $y$ in terms of $a$, $b$."
        },
        {
          "move": "Idea",
          "think": "A cube root is awkward, but a cube is just an expansion. Cube both sides: the root disappears and I get $x + iy$ on its own.",
          "write": "$x + iy = (a + ib)^3$"
        },
        {
          "move": "Do",
          "think": "Expand with $(p + q)^3 = p^3 + 3p^2q + 3pq^2 + q^3$, using $i^2 = -1$ and $i^3 = -i$, then collect real and imaginary terms.",
          "write": "$(a + ib)^3 = a^3 + 3a^2bi + 3ab^2i^2 + b^3i^3 = (a^3 - 3ab^2) + i(3a^2b - b^3)$",
          "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"6\" y=\"14\" width=\"64\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"6\" y=\"14\" width=\"64\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"38\" y=\"35.5\" text-anchor=\"middle\" class=\"tn\">a³</text><rect x=\"76\" y=\"14\" width=\"64\" height=\"34\" rx=\"8\" class=\"fo\"/><rect x=\"76\" y=\"14\" width=\"64\" height=\"34\" rx=\"8\" class=\"a\"/><text x=\"108\" y=\"35.5\" text-anchor=\"middle\" class=\"to\">3a²b i</text><rect x=\"146\" y=\"14\" width=\"64\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"146\" y=\"14\" width=\"64\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"178\" y=\"35.5\" text-anchor=\"middle\" class=\"tn\">−3ab²</text><rect x=\"216\" y=\"14\" width=\"66\" height=\"34\" rx=\"8\" class=\"fo\"/><rect x=\"216\" y=\"14\" width=\"66\" height=\"34\" rx=\"8\" class=\"a\"/><text x=\"249\" y=\"35.5\" text-anchor=\"middle\" class=\"to\">−b³ i</text><text x=\"38\" y=\"66\" text-anchor=\"middle\" class=\"ts\">real</text><text x=\"108\" y=\"66\" text-anchor=\"middle\" class=\"ts\">imaginary</text><text x=\"178\" y=\"66\" text-anchor=\"middle\" class=\"ts\">real</text><text x=\"249\" y=\"66\" text-anchor=\"middle\" class=\"ts\">imaginary</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"tn\">x = a³ − 3ab²</text><text x=\"145\" y=\"110\" text-anchor=\"middle\" class=\"to\">y = 3a²b − b³</text><text x=\"145\" y=\"132\" text-anchor=\"middle\" class=\"ts\">using i² = −1 and i³ = −i</text></svg>",
          "cap": "Real terms and imaginary terms of (a + ib)³"
        },
        {
          "move": "Reason",
          "think": "Two complex numbers are equal only when their real parts are equal and their imaginary parts are equal. This works because $x, y, a, b$ are all real.",
          "write": "$x = a^3 - 3ab^2$, $\\quad y = 3a^2b - b^3$"
        },
        {
          "move": "Do",
          "think": "Divide the first by $a$ and the second by $b$ (both are non-zero), then add.",
          "write": "$\\dfrac{x}{a} + \\dfrac{y}{b} = (a^2 - 3b^2) + (3a^2 - b^2) = 4a^2 - 4b^2 = 4(a^2 - b^2)$"
        },
        {
          "move": "Check",
          "think": "Test with numbers: take $a = 2$, $b = 1$. Then $(2 + i)^3 = 8 + 12i - 6 - i = 2 + 11i$, so $x = 2$, $y = 11$. Left side: $\\dfrac{2}{2} + \\dfrac{11}{1} = 12$. Right side: $4(4 - 1) = 12$.",
          "write": "$12 = 12$ ✓"
        }
      ],
      "answer": "Cubing gives $x = a^3 - 3ab^2$ and $y = 3a^2b - b^3$, so $\\dfrac{x}{a} + \\dfrac{y}{b} = 4(a^2 - b^2)$, as required.",
      "carry": "When a power or a root of $a + ib$ is given, raise both sides to undo it, expand, and equate the real parts and the imaginary parts.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"4\" y=\"40\" width=\"130\" height=\"40\" rx=\"8\" class=\"fs\"/><rect x=\"4\" y=\"40\" width=\"130\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"69\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">∛(x + iy) = a + ib</text><line x1=\"136\" y1=\"60\" x2=\"162\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"149\" y=\"32\" text-anchor=\"middle\" class=\"to\">cube</text><rect x=\"164\" y=\"40\" width=\"130\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"164\" y=\"40\" width=\"130\" height=\"40\" rx=\"8\" class=\"a\"/><text x=\"229\" y=\"64.5\" text-anchor=\"middle\" class=\"tn\">x + iy = (a + ib)³</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"ts\">then expand and equate parts</text></svg>",
      "cap": "Remove the root by cubing both sides"
    },
    {
      "title": "Nearest and farthest points of a circle",
      "level": "JEE Main · HOTS",
      "q": "If $|z - 3 - 4i| = 2$, find the least and the greatest values of $|z|$, and the numbers $z$ that give them.",
      "hard": "There is no single $z$ to find, and putting $z = x + iy$ leads to a circle equation and a hard maximum. The picture solves it in two lines.",
      "steps": [
        {
          "move": "Read",
          "think": "$|z - 3 - 4i| = |z - (3 + 4i)|$ is a distance: the distance of $z$ from the point $3 + 4i$. And $|z|$ is the distance of $z$ from O.",
          "write": "$|z - (3 + 4i)| = 2$; want least and greatest $|z|$."
        },
        {
          "move": "Picture",
          "think": "Every $z$ that is 2 units from the point $C(3, 4)$ lies on a circle with centre $C$ and radius 2. So the question asks: which points of this circle are nearest to O and farthest from O?",
          "write": "$z$ lies on the circle with centre $3 + 4i$, radius $2$.",
          "fig": "<svg viewBox=\"0 0 290 210\"><line x1=\"36\" y1=\"185\" x2=\"248\" y2=\"185\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"197\" x2=\"50\" y2=\"25\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"199\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"56\" y=\"31\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"45\" y=\"198\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"70\" y1=\"182\" x2=\"70\" y2=\"188\" class=\"k1\"/><line x1=\"90\" y1=\"182\" x2=\"90\" y2=\"188\" class=\"k1\"/><line x1=\"110\" y1=\"182\" x2=\"110\" y2=\"188\" class=\"k1\"/><line x1=\"130\" y1=\"182\" x2=\"130\" y2=\"188\" class=\"k1\"/><line x1=\"150\" y1=\"182\" x2=\"150\" y2=\"188\" class=\"k1\"/><line x1=\"170\" y1=\"182\" x2=\"170\" y2=\"188\" class=\"k1\"/><line x1=\"190\" y1=\"182\" x2=\"190\" y2=\"188\" class=\"k1\"/><line x1=\"210\" y1=\"182\" x2=\"210\" y2=\"188\" class=\"k1\"/><line x1=\"230\" y1=\"182\" x2=\"230\" y2=\"188\" class=\"k1\"/><line x1=\"47\" y1=\"165\" x2=\"53\" y2=\"165\" class=\"k1\"/><line x1=\"47\" y1=\"145\" x2=\"53\" y2=\"145\" class=\"k1\"/><line x1=\"47\" y1=\"125\" x2=\"53\" y2=\"125\" class=\"k1\"/><line x1=\"47\" y1=\"105\" x2=\"53\" y2=\"105\" class=\"k1\"/><line x1=\"47\" y1=\"85\" x2=\"53\" y2=\"85\" class=\"k1\"/><line x1=\"47\" y1=\"65\" x2=\"53\" y2=\"65\" class=\"k1\"/><line x1=\"47\" y1=\"45\" x2=\"53\" y2=\"45\" class=\"k1\"/><circle cx=\"110\" cy=\"105\" r=\"40\" class=\"fs\"/><circle cx=\"110\" cy=\"105\" r=\"40\" class=\"k d\"/><circle cx=\"110\" cy=\"105\" r=\"4\" class=\"ink\"/><line x1=\"110\" y1=\"105\" x2=\"150\" y2=\"105\" class=\"k1\"/><text x=\"130\" y=\"100\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"110\" y=\"121\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"205\" y=\"60\" text-anchor=\"middle\" class=\"ts\">circle: centre C,</text><text x=\"205\" y=\"74\" text-anchor=\"middle\" class=\"ts\">radius 2</text></svg>",
          "cap": "All such z lie on a circle of radius 2"
        },
        {
          "move": "Recall",
          "think": "The distance of the centre from O is the modulus of $3 + 4i$, the 3, 4, 5 triangle. Since $5 \\gt 2$, O is outside the circle.",
          "write": "$|OC| = |3 + 4i| = \\sqrt{9 + 16} = 5$"
        },
        {
          "move": "Reason",
          "think": "The nearest and farthest points of a circle from an outside point lie on the line through that point and the centre. Along that line the distance from O is $5 - 2$ or $5 + 2$. The triangle inequality confirms it: $|z| = |(z - c) + c| \\le 2 + 5$ and $|z| \\ge |c| - |z - c| = 5 - 2$.",
          "write": "Least $|z| = 5 - 2 = 3$, greatest $|z| = 5 + 2 = 7$.",
          "fig": "<svg viewBox=\"0 0 290 210\"><line x1=\"36\" y1=\"185\" x2=\"248\" y2=\"185\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"197\" x2=\"50\" y2=\"25\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"199\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"56\" y=\"31\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"45\" y=\"198\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"70\" y1=\"182\" x2=\"70\" y2=\"188\" class=\"k1\"/><line x1=\"90\" y1=\"182\" x2=\"90\" y2=\"188\" class=\"k1\"/><line x1=\"110\" y1=\"182\" x2=\"110\" y2=\"188\" class=\"k1\"/><line x1=\"130\" y1=\"182\" x2=\"130\" y2=\"188\" class=\"k1\"/><line x1=\"150\" y1=\"182\" x2=\"150\" y2=\"188\" class=\"k1\"/><line x1=\"170\" y1=\"182\" x2=\"170\" y2=\"188\" class=\"k1\"/><line x1=\"190\" y1=\"182\" x2=\"190\" y2=\"188\" class=\"k1\"/><line x1=\"210\" y1=\"182\" x2=\"210\" y2=\"188\" class=\"k1\"/><line x1=\"230\" y1=\"182\" x2=\"230\" y2=\"188\" class=\"k1\"/><line x1=\"47\" y1=\"165\" x2=\"53\" y2=\"165\" class=\"k1\"/><line x1=\"47\" y1=\"145\" x2=\"53\" y2=\"145\" class=\"k1\"/><line x1=\"47\" y1=\"125\" x2=\"53\" y2=\"125\" class=\"k1\"/><line x1=\"47\" y1=\"105\" x2=\"53\" y2=\"105\" class=\"k1\"/><line x1=\"47\" y1=\"85\" x2=\"53\" y2=\"85\" class=\"k1\"/><line x1=\"47\" y1=\"65\" x2=\"53\" y2=\"65\" class=\"k1\"/><line x1=\"47\" y1=\"45\" x2=\"53\" y2=\"45\" class=\"k1\"/><circle cx=\"110\" cy=\"105\" r=\"40\" class=\"k d\"/><line x1=\"50\" y1=\"185\" x2=\"140\" y2=\"65\" class=\"m d\"/><line x1=\"50\" y1=\"185\" x2=\"86\" y2=\"137\" class=\"g w3\"/><line x1=\"110\" y1=\"105\" x2=\"134\" y2=\"73\" class=\"a w3\"/><line x1=\"86\" y1=\"137\" x2=\"110\" y2=\"105\" class=\"a w3\"/><circle cx=\"110\" cy=\"105\" r=\"4\" class=\"ink\"/><circle cx=\"86\" cy=\"137\" r=\"5\" class=\"dot\"/><circle cx=\"134\" cy=\"73\" r=\"5\" class=\"dot\"/><text x=\"100\" y=\"161\" text-anchor=\"start\" class=\"tg\">nearest: 5 − 2 = 3</text><text x=\"144\" y=\"69\" text-anchor=\"start\" class=\"to\">farthest: 5 + 2 = 7</text><text x=\"119\" y=\"109\" text-anchor=\"start\" class=\"tn\">C</text></svg>",
          "cap": "Nearest and farthest points lie on the line OC"
        },
        {
          "move": "Do",
          "think": "Both points lie on the ray from O through $3 + 4i$, so each is a real multiple of $3 + 4i$: at distance 3 it is $\\dfrac{3}{5}(3 + 4i)$, at distance 7 it is $\\dfrac{7}{5}(3 + 4i)$.",
          "write": "Least at $z = \\dfrac{9}{5} + \\dfrac{12}{5}i$, greatest at $z = \\dfrac{21}{5} + \\dfrac{28}{5}i$"
        },
        {
          "move": "Check",
          "think": "Both points must be on the circle. $\\dfrac{9}{5} + \\dfrac{12}{5}i - (3 + 4i) = -\\dfrac{6}{5} - \\dfrac{8}{5}i$, modulus $\\sqrt{\\dfrac{36 + 64}{25}} = 2$. $\\dfrac{21}{5} + \\dfrac{28}{5}i - (3 + 4i) = \\dfrac{6}{5} + \\dfrac{8}{5}i$, modulus $2$ as well.",
          "write": "Both are 2 from $3 + 4i$ ✓"
        }
      ],
      "answer": "The least value of $|z|$ is $3$, at $z = \\dfrac{9}{5} + \\dfrac{12}{5}i$; the greatest is $7$, at $z = \\dfrac{21}{5} + \\dfrac{28}{5}i$.",
      "carry": "Read $|z - z_0|$ as a distance. The condition becomes a picture, and the greatest or least value of $|z|$ lies on the line through O and the centre.",
      "fig": "<svg viewBox=\"0 0 290 210\"><line x1=\"36\" y1=\"185\" x2=\"248\" y2=\"185\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"197\" x2=\"50\" y2=\"25\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"199\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"56\" y=\"31\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"45\" y=\"198\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"70\" y1=\"182\" x2=\"70\" y2=\"188\" class=\"k1\"/><line x1=\"90\" y1=\"182\" x2=\"90\" y2=\"188\" class=\"k1\"/><line x1=\"110\" y1=\"182\" x2=\"110\" y2=\"188\" class=\"k1\"/><line x1=\"130\" y1=\"182\" x2=\"130\" y2=\"188\" class=\"k1\"/><line x1=\"150\" y1=\"182\" x2=\"150\" y2=\"188\" class=\"k1\"/><line x1=\"170\" y1=\"182\" x2=\"170\" y2=\"188\" class=\"k1\"/><line x1=\"190\" y1=\"182\" x2=\"190\" y2=\"188\" class=\"k1\"/><line x1=\"210\" y1=\"182\" x2=\"210\" y2=\"188\" class=\"k1\"/><line x1=\"230\" y1=\"182\" x2=\"230\" y2=\"188\" class=\"k1\"/><line x1=\"47\" y1=\"165\" x2=\"53\" y2=\"165\" class=\"k1\"/><line x1=\"47\" y1=\"145\" x2=\"53\" y2=\"145\" class=\"k1\"/><line x1=\"47\" y1=\"125\" x2=\"53\" y2=\"125\" class=\"k1\"/><line x1=\"47\" y1=\"105\" x2=\"53\" y2=\"105\" class=\"k1\"/><line x1=\"47\" y1=\"85\" x2=\"53\" y2=\"85\" class=\"k1\"/><line x1=\"47\" y1=\"65\" x2=\"53\" y2=\"65\" class=\"k1\"/><line x1=\"47\" y1=\"45\" x2=\"53\" y2=\"45\" class=\"k1\"/><circle cx=\"110\" cy=\"105\" r=\"4\" class=\"ink\"/><text x=\"118\" y=\"109\" text-anchor=\"start\" class=\"tn\">C = 3 + 4i</text><line x1=\"110\" y1=\"105\" x2=\"80.5\" y2=\"78\" class=\"a\"/><circle cx=\"80.5\" cy=\"78\" r=\"4\" class=\"dot\"/><text x=\"74.5\" y=\"74\" text-anchor=\"end\" class=\"to\">z</text><text x=\"103.3\" y=\"86.5\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"170\" y=\"200\" text-anchor=\"middle\" class=\"ts\">|z| = distance from O</text></svg>",
      "cap": "z is always 2 units from the point 3 + 4i"
    }
  ],
  "stuck": [
    {
      "move": "Draw it on the Argand plane",
      "how": "Turn each complex number into a point and each $|z - w|$ into a distance. Many conditions become circles and straight lines you can see.",
      "eg": "$|z - 1| = |z + i|$ means $z$ is equally far from $1$ and from $-i$, so $z$ lies on the perpendicular bisector of the segment joining them: the line $y = -x$.",
      "fig": "<svg viewBox=\"0 0 280 185\"><line x1=\"40\" y1=\"92\" x2=\"252\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"180\" x2=\"140\" y2=\"8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"106\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"146\" y=\"14\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"135\" y=\"105\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"60\" y1=\"89\" x2=\"60\" y2=\"95\" class=\"k1\"/><line x1=\"100\" y1=\"89\" x2=\"100\" y2=\"95\" class=\"k1\"/><line x1=\"180\" y1=\"89\" x2=\"180\" y2=\"95\" class=\"k1\"/><line x1=\"220\" y1=\"89\" x2=\"220\" y2=\"95\" class=\"k1\"/><line x1=\"137\" y1=\"172\" x2=\"143\" y2=\"172\" class=\"k1\"/><line x1=\"137\" y1=\"132\" x2=\"143\" y2=\"132\" class=\"k1\"/><line x1=\"137\" y1=\"52\" x2=\"143\" y2=\"52\" class=\"k1\"/><line x1=\"60\" y1=\"12\" x2=\"220\" y2=\"172\" class=\"a w3\"/><line x1=\"180\" y1=\"92\" x2=\"140\" y2=\"132\" class=\"k1 d\"/><circle cx=\"180\" cy=\"92\" r=\"5\" class=\"ink\"/><circle cx=\"140\" cy=\"132\" r=\"5\" class=\"ink\"/><text x=\"184\" y=\"83\" text-anchor=\"start\" class=\"tn\">1</text><text x=\"132\" y=\"136\" text-anchor=\"end\" class=\"tn\">−i</text><text x=\"226\" y=\"170\" text-anchor=\"start\" class=\"to\">y = −x</text></svg>",
      "cap": "Equally far from 1 and −i: the perpendicular bisector"
    },
    {
      "move": "Split into real and imaginary parts",
      "how": "Put $z = x + iy$ and equate the real parts and the imaginary parts. One complex equation gives two real equations.",
      "eg": "$z + |z| = 2 + i$: the imaginary parts give $y = 1$, and the real parts give $x + \\sqrt{x^2 + 1} = 2$, so $x = \\dfrac{3}{4}$ and $z = \\dfrac{3}{4} + i$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"70\" y=\"8\" width=\"150\" height=\"32\" rx=\"8\" class=\"fs\"/><rect x=\"70\" y=\"8\" width=\"150\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"28.5\" text-anchor=\"middle\" class=\"tn\">z + |z| = 2 + i</text><line x1=\"115\" y1=\"42\" x2=\"75\" y2=\"66\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"175\" y1=\"42\" x2=\"215\" y2=\"66\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"6\" y=\"70\" width=\"140\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"6\" y=\"70\" width=\"140\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"76\" y=\"91.5\" text-anchor=\"middle\" class=\"tn\">x + √(x² + 1) = 2</text><rect x=\"166\" y=\"70\" width=\"118\" height=\"34\" rx=\"8\" class=\"fo\"/><rect x=\"166\" y=\"70\" width=\"118\" height=\"34\" rx=\"8\" class=\"a\"/><text x=\"225\" y=\"91.5\" text-anchor=\"middle\" class=\"to\">y = 1</text><text x=\"76\" y=\"122\" text-anchor=\"middle\" class=\"ts\">real parts</text><text x=\"225\" y=\"122\" text-anchor=\"middle\" class=\"ts\">imaginary parts</text><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"tg\">z = ¾ + i</text></svg>",
      "cap": "One complex equation, two real equations"
    },
    {
      "move": "Find the repeating pattern",
      "how": "Powers of $i$ repeat every four steps, and any four powers in a row add to 0. Group a long sum in fours.",
      "eg": "$i + i^2 + i^3 + \\dots + i^{102}$: the first 100 terms make 25 groups of four that each add to 0, leaving $i^{101} + i^{102} = i - 1$.",
      "fig": "<svg viewBox=\"0 0 280 175\"><circle cx=\"110\" cy=\"92\" r=\"62\" class=\"m d\"/><path d=\"M160 55 A62 62 0 0 0 147 42\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"172\" cy=\"92\" r=\"5\" class=\"dot\"/><text x=\"180\" y=\"96\" text-anchor=\"start\" class=\"tn\">1</text><circle cx=\"110\" cy=\"30\" r=\"5\" class=\"dot\"/><text x=\"110\" y=\"22\" text-anchor=\"middle\" class=\"tn\">i</text><circle cx=\"48\" cy=\"92\" r=\"5\" class=\"dot\"/><text x=\"40\" y=\"96\" text-anchor=\"end\" class=\"tn\">−1</text><circle cx=\"110\" cy=\"154\" r=\"5\" class=\"dot\"/><text x=\"110\" y=\"172\" text-anchor=\"middle\" class=\"tn\">−i</text><text x=\"110\" y=\"96\" text-anchor=\"middle\" class=\"tg\">sum = 0</text><text x=\"232\" y=\"60\" text-anchor=\"middle\" class=\"to\">× i each</text><text x=\"232\" y=\"76\" text-anchor=\"middle\" class=\"to\">step</text><text x=\"232\" y=\"120\" text-anchor=\"middle\" class=\"ts\">i¹⁰¹ = i</text><text x=\"232\" y=\"136\" text-anchor=\"middle\" class=\"ts\">i¹⁰² = −1</text></svg>",
      "cap": "Four powers in a row add to 0"
    },
    {
      "move": "Test a simple number",
      "how": "Before you trust a rule, try it with easy numbers such as $1$, $-1$ or $i$. One failure is enough to reject it.",
      "eg": "Is $|z_1 + z_2| = |z_1| + |z_2|$? Try $z_1 = 1$, $z_2 = -1$: the left side is $|0| = 0$ but the right side is $2$. So the rule is false in general.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"28\" y1=\"70\" x2=\"256\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"98\" x2=\"140\" y2=\"32\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"254\" y=\"84\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"146\" y=\"38\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"135\" y=\"83\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"140\" y1=\"70\" x2=\"198\" y2=\"70\" class=\"k w3\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"70\" x2=\"82\" y2=\"70\" class=\"a w3\" marker-end=\"url(#ao)\"/><text x=\"200\" y=\"56\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"80\" y=\"56\" text-anchor=\"middle\" class=\"to\">−1</text><text x=\"140\" y=\"112\" text-anchor=\"middle\" class=\"tr\">|1 + (−1)| = 0</text><text x=\"140\" y=\"134\" text-anchor=\"middle\" class=\"tn\">|1| + |−1| = 2</text></svg>",
      "cap": "Try 1 and −1: the rule fails at once"
    },
    {
      "move": "Work backwards: multiply back",
      "how": "After a division, multiply your answer by the denominator. You must get the numerator back.",
      "eg": "$\\dfrac{3 + 2i}{1 - i} = \\dfrac{1}{2} + \\dfrac{5}{2}i$. Check: $\\left(\\dfrac{1}{2} + \\dfrac{5}{2}i\\right)(1 - i) = \\dfrac{1}{2} - \\dfrac{1}{2}i + \\dfrac{5}{2}i + \\dfrac{5}{2} = 3 + 2i$.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"6\" y=\"10\" width=\"134\" height=\"34\" rx=\"8\" class=\"fs\"/><rect x=\"6\" y=\"10\" width=\"134\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"73\" y=\"31.5\" text-anchor=\"middle\" class=\"t\">(3 + 2i) ÷ (1 − i)</text><line x1=\"142\" y1=\"27\" x2=\"160\" y2=\"27\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"162\" y=\"10\" width=\"100\" height=\"34\" rx=\"8\" class=\"fn\"/><rect x=\"162\" y=\"10\" width=\"100\" height=\"34\" rx=\"8\" class=\"k1\"/><text x=\"212\" y=\"31.5\" text-anchor=\"middle\" class=\"tn\">½ + (5/2)i</text><line x1=\"212\" y1=\"46\" x2=\"212\" y2=\"64\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"162\" y=\"66\" width=\"100\" height=\"34\" rx=\"8\" class=\"fo\"/><rect x=\"162\" y=\"66\" width=\"100\" height=\"34\" rx=\"8\" class=\"a\"/><text x=\"212\" y=\"87.5\" text-anchor=\"middle\" class=\"to\">× (1 − i)</text><line x1=\"160\" y1=\"83\" x2=\"132\" y2=\"83\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"30\" y=\"66\" width=\"100\" height=\"34\" rx=\"8\" class=\"fg\"/><rect x=\"30\" y=\"66\" width=\"100\" height=\"34\" rx=\"8\" class=\"g\"/><text x=\"80\" y=\"87.5\" text-anchor=\"middle\" class=\"tg\">3 + 2i ✓</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"ts\">back to the numerator</text></svg>",
      "cap": "Multiply the answer by the denominator"
    },
    {
      "move": "Borrow the surd pattern",
      "how": "Dividing by $c + id$ works like rationalising $\\dfrac{1}{1 + \\sqrt{2}}$: multiply above and below by the partner with the opposite sign.",
      "eg": "$\\dfrac{1}{1 + \\sqrt{2}} \\times \\dfrac{1 - \\sqrt{2}}{1 - \\sqrt{2}} = \\sqrt{2} - 1$, and in the same way $\\dfrac{1}{1 + i} \\times \\dfrac{1 - i}{1 - i} = \\dfrac{1 - i}{2}$.",
      "fig": "<svg viewBox=\"0 0 280 150\"><text x=\"20\" y=\"22\" text-anchor=\"start\" class=\"ts\">surd</text><text x=\"20\" y=\"42\" text-anchor=\"start\" class=\"tn\">1 ÷ (1 + √2)</text><text x=\"40\" y=\"62\" text-anchor=\"start\" class=\"to\">× (1 − √2) ÷ (1 − √2)</text><text x=\"20\" y=\"92\" text-anchor=\"start\" class=\"ts\">complex</text><text x=\"20\" y=\"112\" text-anchor=\"start\" class=\"tn\">1 ÷ (1 + i)</text><text x=\"40\" y=\"132\" text-anchor=\"start\" class=\"to\">× (1 − i) ÷ (1 − i)</text><line x1=\"220\" y1=\"50\" x2=\"220\" y2=\"104\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"228\" y=\"82\" text-anchor=\"start\" class=\"ts\">same</text><text x=\"228\" y=\"95\" text-anchor=\"start\" class=\"ts\">idea</text></svg>",
      "cap": "The same move: multiply by the partner"
    }
  ],
  "checks": [
    "Write every final answer in the form $a + ib$, with each $i^2$ replaced by $-1$ and no $i$ left in a denominator.",
    "The imaginary part is a real number: $\\text{Im}(3 - 4i) = -4$, not $-4i$.",
    "A modulus is never negative, and $|z_1z_2| = |z_1||z_2|$ gives a quick check on any product or quotient.",
    "For a quadratic with real coefficients, complex roots come as a conjugate pair, so their sum and product must be real."
  ],
  "life": {
    "examples": [
      {
        "title": "Powers of i as quarter turns",
        "q": "Find the value of $i^{2026}$.",
        "life": "At a crossing, if you face east and turn left four times, you face east again. Each left turn is a quarter turn, just as multiplying by $i$ turns a point a quarter turn on the Argand plane.",
        "solve": "The real thing says: only the turns left over after complete sets of four matter. Prove it: $i^4 = 1$ and $2026 = 4 \\times 506 + 2$, so $i^{2026} = (i^4)^{506} \\times i^2 = 1 \\times (-1) = -1$.",
        "cap": "Each left turn is a quarter turn, like multiplying by i",
        "fig": "<svg viewBox=\"0 0 280 180\"><circle cx=\"130\" cy=\"95\" r=\"5\" class=\"ink\"/><line x1=\"130\" y1=\"95\" x2=\"188\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"95\" x2=\"130\" y2=\"37\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"95\" x2=\"72\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"95\" x2=\"130\" y2=\"153\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"194\" y=\"99\" text-anchor=\"start\" class=\"tn\">E: 1</text><text x=\"130\" y=\"29\" text-anchor=\"middle\" class=\"tn\">N: i</text><text x=\"66\" y=\"99\" text-anchor=\"end\" class=\"tn\">W: −1</text><text x=\"130\" y=\"169\" text-anchor=\"middle\" class=\"tn\">S: −i</text><path d=\"M164 85 A36 36 0 0 0 140 61\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"174\" y=\"65\" text-anchor=\"start\" class=\"to\">left</text><text x=\"240\" y=\"150\" text-anchor=\"middle\" class=\"tg\">4 turns = 1</text></svg>"
      },
      {
        "title": "Distance between two complex numbers",
        "q": "Find the distance between $z_1 = 1 + 2i$ and $z_2 = 4 + 6i$ on the Argand plane.",
        "life": "On a city map with straight roads, if you walk 3 blocks east and then 4 blocks north, you end up 5 blocks from where you started, measured in a straight line.",
        "solve": "The real thing says: the straight-line distance is the hypotenuse of the east move and the north move. Prove it: $z_2 - z_1 = 3 + 4i$, so the distance is $|z_2 - z_1| = \\sqrt{3^2 + 4^2} = 5$.",
        "cap": "3 blocks east and 4 north: 5 blocks in a straight line",
        "fig": "<svg viewBox=\"0 0 280 196\"><line x1=\"64\" y1=\"127\" x2=\"64\" y2=\"45.4\" class=\"m dd\"/><line x1=\"88\" y1=\"127\" x2=\"88\" y2=\"45.4\" class=\"m dd\"/><line x1=\"112\" y1=\"127\" x2=\"112\" y2=\"45.4\" class=\"m dd\"/><line x1=\"136\" y1=\"127\" x2=\"136\" y2=\"45.4\" class=\"m dd\"/><line x1=\"160\" y1=\"127\" x2=\"160\" y2=\"45.4\" class=\"m dd\"/><line x1=\"184\" y1=\"127\" x2=\"184\" y2=\"45.4\" class=\"m dd\"/><line x1=\"208\" y1=\"127\" x2=\"208\" y2=\"45.4\" class=\"m dd\"/><line x1=\"232\" y1=\"127\" x2=\"232\" y2=\"45.4\" class=\"m dd\"/><line x1=\"54.4\" y1=\"127\" x2=\"239.2\" y2=\"127\" class=\"m dd\"/><line x1=\"54.4\" y1=\"103\" x2=\"239.2\" y2=\"103\" class=\"m dd\"/><line x1=\"54.4\" y1=\"79\" x2=\"239.2\" y2=\"79\" class=\"m dd\"/><line x1=\"54.4\" y1=\"55\" x2=\"239.2\" y2=\"55\" class=\"m dd\"/><line x1=\"26.4\" y1=\"175\" x2=\"254.4\" y2=\"175\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"188.6\" x2=\"40\" y2=\"8.6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"252.4\" y=\"189\" text-anchor=\"end\" class=\"ts\">Re</text><text x=\"46\" y=\"14.6\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"35\" y=\"188\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"64\" y1=\"172\" x2=\"64\" y2=\"178\" class=\"k1\"/><line x1=\"88\" y1=\"172\" x2=\"88\" y2=\"178\" class=\"k1\"/><line x1=\"112\" y1=\"172\" x2=\"112\" y2=\"178\" class=\"k1\"/><line x1=\"136\" y1=\"172\" x2=\"136\" y2=\"178\" class=\"k1\"/><line x1=\"160\" y1=\"172\" x2=\"160\" y2=\"178\" class=\"k1\"/><line x1=\"184\" y1=\"172\" x2=\"184\" y2=\"178\" class=\"k1\"/><line x1=\"208\" y1=\"172\" x2=\"208\" y2=\"178\" class=\"k1\"/><line x1=\"232\" y1=\"172\" x2=\"232\" y2=\"178\" class=\"k1\"/><line x1=\"37\" y1=\"151\" x2=\"43\" y2=\"151\" class=\"k1\"/><line x1=\"37\" y1=\"127\" x2=\"43\" y2=\"127\" class=\"k1\"/><line x1=\"37\" y1=\"103\" x2=\"43\" y2=\"103\" class=\"k1\"/><line x1=\"37\" y1=\"79\" x2=\"43\" y2=\"79\" class=\"k1\"/><line x1=\"37\" y1=\"55\" x2=\"43\" y2=\"55\" class=\"k1\"/><line x1=\"37\" y1=\"31\" x2=\"43\" y2=\"31\" class=\"k1\"/><line x1=\"64\" y1=\"127\" x2=\"136\" y2=\"127\" class=\"k w3\"/><line x1=\"136\" y1=\"127\" x2=\"136\" y2=\"31\" class=\"k w3\"/><line x1=\"64\" y1=\"127\" x2=\"136\" y2=\"31\" class=\"a w3\"/><circle cx=\"64\" cy=\"127\" r=\"5\" class=\"ink\"/><circle cx=\"136\" cy=\"31\" r=\"5\" class=\"dot\"/><text x=\"60\" y=\"143\" text-anchor=\"start\" class=\"tn\">z₁ = 1 + 2i</text><text x=\"144\" y=\"35\" text-anchor=\"start\" class=\"tn\">z₂ = 4 + 6i</text><text x=\"100\" y=\"120\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"144\" y=\"95\" text-anchor=\"start\" class=\"tn\">4</text><text x=\"98.8\" y=\"71\" text-anchor=\"end\" class=\"to\">5</text></svg>"
      },
      {
        "title": "The conjugate as a mirror image",
        "q": "Plot $z = 2 + 3i$ and $\\bar z$ on the Argand plane, and find the distance between them.",
        "life": "A tree beside a still lake: its reflection appears directly below it, as far below the water line as the tree top is above it.",
        "solve": "The real thing says: the image is straight below, at a depth equal to the height, so the gap is twice the height, $2 \\times 3 = 6$. Prove it: $\\bar z = 2 - 3i$, and $|z - \\bar z| = |6i| = 6$.",
        "cap": "The water line is the real axis; the image is the conjugate",
        "fig": "<svg viewBox=\"0 0 280 190\"><rect x=\"45.6\" y=\"100\" width=\"220.8\" height=\"88\" class=\"fn\"/><line x1=\"41.6\" y1=\"100\" x2=\"274.4\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"190.4\" x2=\"60\" y2=\"5.6\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272.4\" y=\"114\" text-anchor=\"end\" class=\"ts\">water line</text><text x=\"66\" y=\"11.6\" text-anchor=\"start\" class=\"ts\">Im</text><text x=\"55\" y=\"113\" text-anchor=\"end\" class=\"ts\">O</text><line x1=\"84\" y1=\"97\" x2=\"84\" y2=\"103\" class=\"k1\"/><line x1=\"108\" y1=\"97\" x2=\"108\" y2=\"103\" class=\"k1\"/><line x1=\"132\" y1=\"97\" x2=\"132\" y2=\"103\" class=\"k1\"/><line x1=\"156\" y1=\"97\" x2=\"156\" y2=\"103\" class=\"k1\"/><line x1=\"180\" y1=\"97\" x2=\"180\" y2=\"103\" class=\"k1\"/><line x1=\"204\" y1=\"97\" x2=\"204\" y2=\"103\" class=\"k1\"/><line x1=\"228\" y1=\"97\" x2=\"228\" y2=\"103\" class=\"k1\"/><line x1=\"252\" y1=\"97\" x2=\"252\" y2=\"103\" class=\"k1\"/><line x1=\"57\" y1=\"172\" x2=\"63\" y2=\"172\" class=\"k1\"/><line x1=\"57\" y1=\"148\" x2=\"63\" y2=\"148\" class=\"k1\"/><line x1=\"57\" y1=\"124\" x2=\"63\" y2=\"124\" class=\"k1\"/><line x1=\"57\" y1=\"76\" x2=\"63\" y2=\"76\" class=\"k1\"/><line x1=\"57\" y1=\"52\" x2=\"63\" y2=\"52\" class=\"k1\"/><line x1=\"57\" y1=\"28\" x2=\"63\" y2=\"28\" class=\"k1\"/><rect x=\"105\" y=\"61.6\" width=\"6\" height=\"38.4\" class=\"ink\"/><polygon points=\"92,66.4 124,66.4 108,28\" class=\"fg\"/><polygon points=\"92,66.4 124,66.4 108,28\" class=\"g\"/><polygon points=\"92,133.6 124,133.6 108,172\" class=\"m d\"/><line x1=\"108\" y1=\"100\" x2=\"108\" y2=\"138.4\" class=\"m d\"/><circle cx=\"108\" cy=\"28\" r=\"4\" class=\"dot\"/><circle cx=\"108\" cy=\"172\" r=\"4\" class=\"ink\"/><text x=\"120\" y=\"30\" text-anchor=\"start\" class=\"tn\">z = 2 + 3i</text><text x=\"120\" y=\"180\" text-anchor=\"start\" class=\"tn\">z̄ = 2 − 3i</text><line x1=\"218.4\" y1=\"28\" x2=\"218.4\" y2=\"172\" class=\"a\"/><line x1=\"213.6\" y1=\"28\" x2=\"223.2\" y2=\"28\" class=\"a\"/><line x1=\"213.6\" y1=\"172\" x2=\"223.2\" y2=\"172\" class=\"a\"/><text x=\"224.4\" y=\"92\" text-anchor=\"start\" class=\"to\">gap?</text></svg>"
      }
    ]
  }
};
