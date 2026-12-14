/* Maths Studio (Class 11), Chapter 6 Permutations and Combinations: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch6",
  "model": {
    "name": "Order? Boxes, restrictions, multiply or add, remove repeats",
    "idea": "Count without listing. First decide whether order matters. Then make one box for each choice, fill the restricted boxes first, multiply for steps done one after another and add for separate cases, and divide out any outcome you have counted more than once.",
    "steps": [
      {
        "k": "Does order matter?",
        "ask": "If I swap two of the chosen things, do I get a new outcome?",
        "tip": "Yes: an arrangement (permutation), as in numbers, words, seats. No: a selection (combination), as in teams, committees, hands of cards."
      },
      {
        "k": "Draw the boxes",
        "ask": "How many places are there, and how many choices does each place have?",
        "tip": "Write the number of choices inside each box before you write any formula."
      },
      {
        "k": "Restricted first",
        "ask": "Which place or which object has a condition?",
        "tip": "A number cannot start with 0; an even number fixes the units place; objects that must be together are glued into one block."
      },
      {
        "k": "And or or?",
        "ask": "Are these steps done one after another, or are they separate cases?",
        "tip": "One after another: multiply. Separate cases that cannot happen together: add."
      },
      {
        "k": "Remove double counting",
        "ask": "Have I counted the same outcome more than once?",
        "tip": "Divide by $p!$ for $p$ alike objects, and by $r!$ to turn arrangements into selections: $^nC_r = \\dfrac{^nP_r}{r!}$."
      },
      {
        "k": "Check it",
        "ask": "Does a small case, listed by hand, or a second method give the same count?",
        "tip": "Total minus the unwanted cases is a good second method."
      }
    ],
    "cues": [
      [
        "arrange, words, numbers, seating, signals",
        "order matters: boxes and $^nP_r$, or $n^r$ if repetition is allowed"
      ],
      [
        "choose, select, team, committee, hand of cards",
        "order does not matter: $^nC_r$"
      ],
      [
        "letters repeat, as in MISSISSIPPI",
        "$\\dfrac{n!}{p_1!\\,p_2!\\cdots}$: divide by the factorial of each repeat"
      ],
      [
        "certain objects together",
        "glue them into one block, arrange the units, then arrange inside the block"
      ],
      [
        "no two of them together",
        "arrange the others first, then put these in the gaps, ends included"
      ],
      [
        "at least one",
        "total minus the selections with none"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"40\" y=\"6\" width=\"220\" height=\"36\" rx=\"8\" class=\"fs\"/><rect x=\"40\" y=\"6\" width=\"220\" height=\"36\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"21\" text-anchor=\"middle\" class=\"tn\">swap two chosen things:</text><text x=\"150\" y=\"37\" text-anchor=\"middle\" class=\"ts\">a new outcome?</text><line x1=\"110\" y1=\"44\" x2=\"70\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"190\" y1=\"44\" x2=\"230\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"52\" text-anchor=\"end\" class=\"ts\">yes</text><text x=\"220\" y=\"52\" text-anchor=\"start\" class=\"ts\">no</text><rect x=\"6\" y=\"66\" width=\"128\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"6\" y=\"66\" width=\"128\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"70\" y=\"83\" text-anchor=\"middle\" class=\"tn\">arrangement</text><text x=\"70\" y=\"99\" text-anchor=\"middle\" class=\"ts\">boxes, ⁿPᵣ, nʳ</text><rect x=\"166\" y=\"66\" width=\"128\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"166\" y=\"66\" width=\"128\" height=\"40\" rx=\"8\" class=\"a\"/><text x=\"230\" y=\"83\" text-anchor=\"middle\" class=\"to\">selection</text><text x=\"230\" y=\"99\" text-anchor=\"middle\" class=\"ts\">ⁿCᵣ</text><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"t\">and ⇒ ×     or ⇒ +</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"t\">alike objects ⇒ ÷ p!</text></svg>",
    "cap": "First question in every count: does order matter?"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why do we take $0! = 1$, when there is nothing to multiply?",
      "hint": "Use the rule $n! = n \\times (n - 1)!$ with $n = 1$. Also, in how many ways can you arrange no objects at all?",
      "answer": "The rule $n! = n \\times (n - 1)!$ with $n = 1$ gives $1! = 1 \\times 0!$, and since $1! = 1$, we need $0! = 1$. It also fits counting: there is exactly one way to arrange nothing, which is to do nothing. And it makes the formulas work at the ends: $^nC_n = \\dfrac{n!}{n!\\,0!} = 1$ and $^nP_n = \\dfrac{n!}{0!} = n!$, as they should.",
      "fig": "<svg viewBox=\"0 0 280 130\"><text x=\"140\" y=\"24\" text-anchor=\"middle\" class=\"tn\">3! = 3 × 2!</text><text x=\"140\" y=\"50\" text-anchor=\"middle\" class=\"tn\">2! = 2 × 1!</text><text x=\"140\" y=\"76\" text-anchor=\"middle\" class=\"tn\">1! = 1 × 0!</text><text x=\"140\" y=\"108\" text-anchor=\"middle\" class=\"to\">1 = 1 × 0!  ⇒  0! = ?</text></svg>",
      "cap": "Peel off one factor at a time"
    },
    {
      "type": "compare",
      "q": "Compare (a) choosing a committee of 3 from 10 students with (b) choosing a president, a secretary and a treasurer from the same 10. Which is larger, and by what factor?",
      "hint": "In (b), take any one committee of 3. In how many ways can its three members share out the three posts?",
      "answer": "(a) Order does not matter: $^{10}C_3 = 120$. (b) The posts are different, so order matters: $^{10}P_3 = 10 \\times 9 \\times 8 = 720$. Each committee of 3 can share the three posts in $3! = 6$ ways, so (b) is 6 times (a): $720 = 6 \\times 120$. This is the link $^nP_r = r! \\times {}^nC_r$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"8\" y=\"30\" width=\"40\" height=\"30\" rx=\"4\" class=\"fn\"/><rect x=\"8\" y=\"30\" width=\"40\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"28\" y=\"49.5\" text-anchor=\"middle\" class=\"tn\">P</text><text x=\"28\" y=\"74\" text-anchor=\"middle\" class=\"ts\">pres.</text><rect x=\"54\" y=\"30\" width=\"40\" height=\"30\" rx=\"4\" class=\"fn\"/><rect x=\"54\" y=\"30\" width=\"40\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"74\" y=\"49.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"74\" y=\"74\" text-anchor=\"middle\" class=\"ts\">secy.</text><rect x=\"100\" y=\"30\" width=\"40\" height=\"30\" rx=\"4\" class=\"fn\"/><rect x=\"100\" y=\"30\" width=\"40\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"120\" y=\"49.5\" text-anchor=\"middle\" class=\"tn\">T</text><text x=\"120\" y=\"74\" text-anchor=\"middle\" class=\"ts\">treas.</text><text x=\"70\" y=\"18\" text-anchor=\"middle\" class=\"tn\">posts: (b)</text><circle cx=\"215\" cy=\"52\" r=\"38\" class=\"fo\"/><circle cx=\"215\" cy=\"52\" r=\"38\" class=\"a\"/><circle cx=\"198\" cy=\"44\" r=\"8\" class=\"ink\"/><circle cx=\"230\" cy=\"44\" r=\"8\" class=\"ink\"/><circle cx=\"214\" cy=\"66\" r=\"8\" class=\"ink\"/><text x=\"215\" y=\"108\" text-anchor=\"middle\" class=\"to\">committee: (a)</text></svg>",
      "cap": "Three different posts, or one group of three?"
    },
    {
      "type": "flaw",
      "q": "A committee of 3 is chosen from 5 men and 4 women, with at least one woman. A student says: choose one woman in 4 ways, then any 2 of the other 8 people in $^8C_2 = 28$ ways, so $4 \\times 28 = 112$. Find the flaw.",
      "hint": "Take one committee with two women in it, say $W_1$, $W_2$ and a man. In how many ways can the student's method produce it?",
      "answer": "The method counts some committees more than once. The committee $W_1$, $W_2$, $M_1$ appears when $W_1$ is \"the chosen woman\" and again when $W_2$ is. Committees with 2 women are counted twice and those with 3 women three times. The correct count uses the complement: all committees minus those with no woman, $^9C_3 - {}^5C_3 = 84 - 10 = 74$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><circle cx=\"30\" cy=\"36\" r=\"7\" class=\"neg\"/><text x=\"30\" y=\"40\" text-anchor=\"middle\" class=\"tw\">M</text><circle cx=\"48\" cy=\"36\" r=\"7\" class=\"neg\"/><text x=\"48\" y=\"40\" text-anchor=\"middle\" class=\"tw\">M</text><circle cx=\"66\" cy=\"36\" r=\"7\" class=\"neg\"/><text x=\"66\" y=\"40\" text-anchor=\"middle\" class=\"tw\">M</text><circle cx=\"84\" cy=\"36\" r=\"7\" class=\"neg\"/><text x=\"84\" y=\"40\" text-anchor=\"middle\" class=\"tw\">M</text><circle cx=\"102\" cy=\"36\" r=\"7\" class=\"neg\"/><text x=\"102\" y=\"40\" text-anchor=\"middle\" class=\"tw\">M</text><text x=\"66\" y=\"18\" text-anchor=\"middle\" class=\"tn\">5 men</text><circle cx=\"170\" cy=\"36\" r=\"7\" class=\"dot\"/><text x=\"170\" y=\"40\" text-anchor=\"middle\" class=\"tw\">W</text><circle cx=\"188\" cy=\"36\" r=\"7\" class=\"dot\"/><text x=\"188\" y=\"40\" text-anchor=\"middle\" class=\"tw\">W</text><circle cx=\"206\" cy=\"36\" r=\"7\" class=\"dot\"/><text x=\"206\" y=\"40\" text-anchor=\"middle\" class=\"tw\">W</text><circle cx=\"224\" cy=\"36\" r=\"7\" class=\"dot\"/><text x=\"224\" y=\"40\" text-anchor=\"middle\" class=\"tw\">W</text><text x=\"197\" y=\"18\" text-anchor=\"middle\" class=\"to\">4 women</text><text x=\"145\" y=\"80\" text-anchor=\"middle\" class=\"tr\">student: 4 × ⁸C₂ = 112</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"ts\">is any team counted twice?</text></svg>",
      "cap": "5 men and 4 women; at least one woman in a team of 3"
    },
    {
      "type": "predict",
      "q": "Without calculating, predict which is larger: $^{10}C_3$ or $^{10}C_7$.",
      "hint": "Each time you choose 3 students to go on a trip, how many are you also choosing to stay behind?",
      "answer": "They are equal. Choosing 3 of the 10 to take is the same as choosing the 7 to leave behind, so every selection of 3 matches exactly one selection of 7. Hence $^{10}C_3 = {}^{10}C_7 = 120$. In general $^nC_r = {}^nC_{n - r}$."
    },
    {
      "type": "whatif",
      "q": "How many 4-letter codes can be made from the first 10 letters of the alphabet if no letter is repeated? What changes if letters may repeat?",
      "hint": "Fill four boxes one after another. After a letter is used, how many choices does the next box have in each case?",
      "answer": "No repetition: $10 \\times 9 \\times 8 \\times 7 = 5040$, because each box has one choice fewer. With repetition every box has all 10 choices: $10^4 = 10000$. The repeated codes such as AABC are the extra $10000 - 5040 = 4960$. With repetition, $^nP_r$ is the wrong tool; use $n^r$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><text x=\"8\" y=\"32\" text-anchor=\"start\" class=\"ts\">no repeats</text><rect x=\"80\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"fn\"/><rect x=\"80\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"98\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">10</text><text x=\"123\" y=\"32.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"130\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"fn\"/><rect x=\"130\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"148\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">9</text><text x=\"173\" y=\"32.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"180\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"fn\"/><rect x=\"180\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"198\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">?</text><text x=\"223\" y=\"32.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"230\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"fn\"/><rect x=\"230\" y=\"14\" width=\"36\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"248\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">?</text><text x=\"8\" y=\"86\" text-anchor=\"start\" class=\"ts\">repeats OK</text><rect x=\"80\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"fn\"/><rect x=\"80\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"98\" y=\"86.5\" text-anchor=\"middle\" class=\"tn\">10</text><text x=\"123\" y=\"86.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"130\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"fo\"/><rect x=\"130\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"a\"/><text x=\"148\" y=\"86.5\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"173\" y=\"86.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"180\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"fo\"/><rect x=\"180\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"a\"/><text x=\"198\" y=\"86.5\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"223\" y=\"86.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"230\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"fo\"/><rect x=\"230\" y=\"68\" width=\"36\" height=\"28\" rx=\"4\" class=\"a\"/><text x=\"248\" y=\"86.5\" text-anchor=\"middle\" class=\"to\">?</text></svg>",
      "cap": "Fill the four boxes: with and without repeats"
    },
    {
      "type": "real",
      "q": "A phone lets you set a 4-digit PIN, and digits may repeat. How many PINs are possible? Why does a 6-digit PIN make guessing much harder?",
      "hint": "Each place can be any of the 10 digits. How many times larger is the count when two more places are added?",
      "answer": "Each of the 4 places has 10 choices, so there are $10^4 = 10000$ PINs. A 6-digit PIN gives $10^6 = 1000000$, which is 100 times as many. Each extra place multiplies the count by 10, so a guesser who is allowed only a few tries has a much smaller chance of hitting the right one.",
      "fig": "<svg viewBox=\"0 0 280 160\"><rect x=\"95\" y=\"6\" width=\"90\" height=\"148\" rx=\"12\" class=\"fs\"/><rect x=\"95\" y=\"6\" width=\"90\" height=\"148\" rx=\"12\" class=\"k\"/><rect x=\"103\" y=\"22\" width=\"74\" height=\"104\" class=\"fw\"/><rect x=\"108\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"108\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"115\" y=\"75.5\" text-anchor=\"middle\" class=\"tn\">_</text><rect x=\"125\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"125\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"132\" y=\"75.5\" text-anchor=\"middle\" class=\"tn\">_</text><rect x=\"142\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"142\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"149\" y=\"75.5\" text-anchor=\"middle\" class=\"tn\">_</text><rect x=\"159\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"159\" y=\"60\" width=\"14\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"166\" y=\"75.5\" text-anchor=\"middle\" class=\"tn\">_</text><text x=\"140\" y=\"46\" text-anchor=\"middle\" class=\"tn\">PIN</text><text x=\"140\" y=\"110\" text-anchor=\"middle\" class=\"ts\">10 each</text><circle cx=\"140\" cy=\"140\" r=\"6\" class=\"k1\"/><text x=\"220\" y=\"70\" text-anchor=\"start\" class=\"tn\">4 places</text><text x=\"220\" y=\"88\" text-anchor=\"start\" class=\"to\">or 6?</text></svg>",
      "cap": "Each place takes any of the 10 digits"
    },
    {
      "type": "why",
      "q": "Why does the word BOOK have only 12 different arrangements, and not $4! = 24$?",
      "hint": "Paint the two O's different colours for a moment, so there are 24 arrangements. What happens to them when the paint is washed off?",
      "answer": "If the two O's were different, say $O_1$ and $O_2$, there would be $4! = 24$ arrangements. But swapping $O_1$ and $O_2$ gives the same word, so the 24 arrangements come in pairs that read the same, such as $BO_1O_2K$ and $BO_2O_1K$. Each real word is counted $2! = 2$ times, so the number of words is $\\dfrac{4!}{2!} = 12$. This is why we divide by the factorial of each repeat.",
      "fig": "<svg viewBox=\"0 0 280 110\"><rect x=\"30\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"30\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"43\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">B</text><rect x=\"58\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"58\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"71\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">O₁</text><rect x=\"86\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"86\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"99\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">O₂</text><rect x=\"114\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"114\" y=\"20\" width=\"26\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"127\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">K</text><rect x=\"30\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"30\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"43\" y=\"80.5\" text-anchor=\"middle\" class=\"tn\">B</text><rect x=\"58\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"58\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"71\" y=\"80.5\" text-anchor=\"middle\" class=\"to\">O₂</text><rect x=\"86\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"86\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"99\" y=\"80.5\" text-anchor=\"middle\" class=\"to\">O₁</text><rect x=\"114\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"114\" y=\"64\" width=\"26\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"127\" y=\"80.5\" text-anchor=\"middle\" class=\"tn\">K</text><text x=\"160\" y=\"37\" text-anchor=\"start\" class=\"ts\">two arrangements</text><text x=\"160\" y=\"81\" text-anchor=\"start\" class=\"to\">one word?</text><line x1=\"150\" y1=\"46\" x2=\"150\" y2=\"62\" class=\"m\" marker-end=\"url(#am)\"/></svg>",
      "cap": "Paint the two O’s different colours, then wash it off"
    },
    {
      "type": "whatif",
      "q": "(JEE) Six people can sit in a row in $6! = 720$ ways. What if they sit round a circular table, where only who sits next to whom matters?",
      "hint": "Take one seating round the table and turn everyone one seat to the left. Is it a new seating? How many such turns give the same seating?",
      "answer": "Turning everyone round the table gives the same seating, and each circular seating can be turned into 6 positions. So the 720 row counts come in groups of 6 that are the same round a table: $\\dfrac{720}{6} = 120 = 5!$. Another way: fix one person's seat, then arrange the other 5 in $5!$ ways. For $n$ people round a table, the count is $(n - 1)!$.",
      "fig": "<svg viewBox=\"0 0 280 165\"><circle cx=\"120\" cy=\"82\" r=\"34\" class=\"fs\"/><circle cx=\"120\" cy=\"82\" r=\"34\" class=\"k1\"/><circle cx=\"120\" cy=\"34\" r=\"10\" class=\"neg\"/><text x=\"120\" y=\"38.5\" text-anchor=\"middle\" class=\"tw\">A</text><circle cx=\"161.6\" cy=\"58\" r=\"10\" class=\"neg\"/><text x=\"161.6\" y=\"62.5\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"161.6\" cy=\"106\" r=\"10\" class=\"neg\"/><text x=\"161.6\" y=\"110.5\" text-anchor=\"middle\" class=\"tw\">C</text><circle cx=\"120\" cy=\"130\" r=\"10\" class=\"neg\"/><text x=\"120\" y=\"134.5\" text-anchor=\"middle\" class=\"tw\">D</text><circle cx=\"78.4\" cy=\"106\" r=\"10\" class=\"neg\"/><text x=\"78.4\" y=\"110.5\" text-anchor=\"middle\" class=\"tw\">E</text><circle cx=\"78.4\" cy=\"58\" r=\"10\" class=\"neg\"/><text x=\"78.4\" y=\"62.5\" text-anchor=\"middle\" class=\"tw\">F</text><path d=\"M182 52 A68 68 0 0 1 182 112\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"196\" y=\"86\" text-anchor=\"start\" class=\"to\">turn</text><text x=\"120\" y=\"86\" text-anchor=\"middle\" class=\"ts\">table</text></svg>",
      "cap": "Turn everyone one seat: the same seating?"
    }
  ],
  "worked": [
    {
      "title": "Even numbers with no repeated digit",
      "level": "Board 3 marks · JEE Main",
      "q": "How many 4-digit even numbers can be formed from the digits $0, 1, 2, 3, 4, 5$ if no digit is repeated?",
      "hard": "Two places are restricted, the thousands place (no 0) and the units place (even), and the two restrictions affect each other through the digit 0. A single product gives a wrong answer.",
      "steps": [
        {
          "move": "Read",
          "think": "Four places, digits 0 to 5, no repeats. Even means the units digit is 0, 2 or 4. A 4-digit number cannot start with 0.",
          "write": "Units $\\in \\{0, 2, 4\\}$; thousands $\\ne 0$; no repeats."
        },
        {
          "move": "Picture",
          "think": "Draw four boxes: thousands, hundreds, tens, units. Two of them carry conditions, so I fill those first.",
          "write": "Th, H, T, U: restricted boxes Th and U."
        },
        {
          "move": "Reason",
          "think": "If the units digit is 0, then 0 is used up and the thousands place only has to avoid the units digit. If the units digit is 2 or 4, the thousands place must avoid both 0 and that digit. The choices for the thousands box depend on the units box, so split into two cases.",
          "write": "Case 1: units $= 0$. Case 2: units $= 2$ or $4$."
        },
        {
          "move": "Do",
          "think": "Case 1: units is 0. Thousands: any of the 5 digits left (none is 0 now). Then hundreds 4, tens 3.",
          "write": "Case 1: $1 \\times 5 \\times 4 \\times 3 = 60$",
          "fig": "<svg viewBox=\"0 0 290 90\"><rect x=\"20\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"20\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"40\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"68\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"76\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"76\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"96\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">4</text><text x=\"124\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"132\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"132\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"152\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"180\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"188\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fo\"/><rect x=\"188\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"a\"/><text x=\"208\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"250\" y=\"42\" text-anchor=\"start\" class=\"tg\">= 60</text><text x=\"40\" y=\"72\" text-anchor=\"middle\" class=\"ts\">Th</text><text x=\"96\" y=\"72\" text-anchor=\"middle\" class=\"ts\">H</text><text x=\"152\" y=\"72\" text-anchor=\"middle\" class=\"ts\">T</text><text x=\"208\" y=\"72\" text-anchor=\"middle\" class=\"ts\">U</text></svg>",
          "cap": "Case 1: units digit 0"
        },
        {
          "move": "Do",
          "think": "Case 2: units 2 ways. Thousands: not 0 and not the units digit, so 4 ways. Hundreds: any of the 4 digits left, now including 0. Tens: 3.",
          "write": "Case 2: $2 \\times 4 \\times 4 \\times 3 = 96$; total $60 + 96 = 156$",
          "fig": "<svg viewBox=\"0 0 290 90\"><rect x=\"20\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fo\"/><rect x=\"20\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"a\"/><text x=\"40\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"68\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"76\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"76\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"96\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">4</text><text x=\"124\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"132\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"132\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"152\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"180\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"188\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"fo\"/><rect x=\"188\" y=\"20\" width=\"40\" height=\"32\" rx=\"4\" class=\"a\"/><text x=\"208\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"250\" y=\"42\" text-anchor=\"start\" class=\"tg\">= 96</text><text x=\"40\" y=\"72\" text-anchor=\"middle\" class=\"ts\">not 0, not U</text><text x=\"152\" y=\"72\" text-anchor=\"middle\" class=\"ts\">T</text><text x=\"96\" y=\"72\" text-anchor=\"middle\" class=\"ts\">H</text><text x=\"208\" y=\"72\" text-anchor=\"middle\" class=\"ts\">2 or 4</text></svg>",
          "cap": "Case 2: units digit 2 or 4"
        },
        {
          "move": "Check",
          "think": "Second method: count every arrangement with an even units digit, then remove those that start with 0. All: units 3 ways, then $5 \\times 4 \\times 3$ for the other places, $180$. Starting with 0: 0 is at the front, units 2 or 4, then $4 \\times 3$: $24$. $180 - 24 = 156$.",
          "write": "$180 - 24 = 156$ ✓"
        }
      ],
      "answer": "$156$ even numbers.",
      "carry": "Fill the restricted boxes first. When two restrictions affect each other (here through the digit 0), split into cases, multiply inside each case and add the cases.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"30\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"fo\"/><rect x=\"30\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"a\"/><text x=\"55\" y=\"51.5\" text-anchor=\"middle\" class=\"to\">Th</text><rect x=\"92\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"fn\"/><rect x=\"92\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"k1\"/><text x=\"117\" y=\"51.5\" text-anchor=\"middle\" class=\"tn\">H</text><rect x=\"154\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"fn\"/><rect x=\"154\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"k1\"/><text x=\"179\" y=\"51.5\" text-anchor=\"middle\" class=\"tn\">T</text><rect x=\"216\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"fo\"/><rect x=\"216\" y=\"30\" width=\"50\" height=\"34\" rx=\"4\" class=\"a\"/><text x=\"241\" y=\"51.5\" text-anchor=\"middle\" class=\"to\">U</text><text x=\"55\" y=\"84\" text-anchor=\"middle\" class=\"to\">not 0</text><text x=\"241\" y=\"84\" text-anchor=\"middle\" class=\"to\">0, 2 or 4</text><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"ts\">digits 0 to 5, no repeats</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"ts\">the two conditions share the digit 0</text></svg>",
      "cap": "Two restricted boxes: thousands and units"
    },
    {
      "title": "Letters with conditions: PERMUTATIONS",
      "level": "JEE Main · NCERT Miscellaneous",
      "q": "In how many ways can the letters of the word PERMUTATIONS be arranged if (a) all the vowels are together, (b) there are always exactly 4 letters between P and S?",
      "hard": "Two different conditions need two different pictures, and the repeated T must be handled in both. Part (b) needs you to count positions, which most students forget.",
      "steps": [
        {
          "move": "Read",
          "think": "Take a letter census first: 12 letters, with T twice and every other letter once. The vowels are E, U, A, I, O: five different letters.",
          "write": "P E R M U T A T I O N S: 12 letters, T twice; vowels E, U, A, I, O"
        },
        {
          "move": "Picture",
          "think": "For (a), glue the five vowels into one block. The units to arrange are the block and the 7 consonants P, R, M, T, T, N, S: 8 units, with T twice.",
          "write": "Units: [EUAIO], P, R, M, T, T, N, S: 8 units",
          "fig": "<svg viewBox=\"0 0 290 90\"><rect x=\"6\" y=\"22\" width=\"92\" height=\"26\" rx=\"4\" class=\"fo\"/><rect x=\"6\" y=\"22\" width=\"92\" height=\"26\" rx=\"4\" class=\"a\"/><text x=\"52\" y=\"40\" text-anchor=\"middle\" class=\"to\">E U A I O</text><rect x=\"106\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"106\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"116\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">P</text><rect x=\"128\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"128\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"138\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">R</text><rect x=\"150\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"150\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"160\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">M</text><rect x=\"172\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"172\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"182\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">T</text><rect x=\"194\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"194\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"204\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">T</text><rect x=\"216\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"216\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"226\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">N</text><rect x=\"238\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"238\" y=\"23\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"248\" y=\"39.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"52\" y=\"68\" text-anchor=\"middle\" class=\"to\">5! inside</text><text x=\"180\" y=\"68\" text-anchor=\"middle\" class=\"tn\">8 units, T twice</text></svg>",
          "cap": "One vowel block and 7 consonants: 8 units"
        },
        {
          "move": "Do",
          "think": "Arrange the 8 units, dividing by $2!$ for the two T's. Then arrange the 5 different vowels inside the block.",
          "write": "(a) $\\dfrac{8!}{2!} \\times 5! = 20160 \\times 120 = 2419200$"
        },
        {
          "move": "Picture",
          "think": "For (b), P and S sit 5 places apart: positions 1 and 6, 2 and 7, and so on up to 7 and 12. That is 7 pairs of positions, and P can be first or second in each pair.",
          "write": "Places for P and S: $7 \\times 2 = 14$ ways",
          "fig": "<svg viewBox=\"0 0 290 105\"><rect x=\"10\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"10\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"20\" y=\"70\" text-anchor=\"middle\" class=\"ts\">1</text><rect x=\"32\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"32\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"42\" y=\"70\" text-anchor=\"middle\" class=\"ts\">2</text><rect x=\"54\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"54\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"64\" y=\"70\" text-anchor=\"middle\" class=\"ts\">3</text><rect x=\"76\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"76\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"86\" y=\"70\" text-anchor=\"middle\" class=\"ts\">4</text><rect x=\"98\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"98\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"108\" y=\"70\" text-anchor=\"middle\" class=\"ts\">5</text><rect x=\"120\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"120\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"130\" y=\"70\" text-anchor=\"middle\" class=\"ts\">6</text><rect x=\"142\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"142\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"152\" y=\"70\" text-anchor=\"middle\" class=\"ts\">7</text><rect x=\"164\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"164\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"174\" y=\"70\" text-anchor=\"middle\" class=\"ts\">8</text><rect x=\"186\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"186\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"196\" y=\"70\" text-anchor=\"middle\" class=\"ts\">9</text><rect x=\"208\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"208\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"218\" y=\"70\" text-anchor=\"middle\" class=\"ts\">10</text><rect x=\"230\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"230\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"ts\">11</text><rect x=\"252\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"fw\"/><rect x=\"252\" y=\"30\" width=\"20\" height=\"24\" rx=\"3\" class=\"m\"/><text x=\"262\" y=\"70\" text-anchor=\"middle\" class=\"ts\">12</text><text x=\"20\" y=\"47\" text-anchor=\"middle\" class=\"to\">P</text><text x=\"130\" y=\"47\" text-anchor=\"middle\" class=\"to\">S</text><path d=\"M34 24 v-6 h88 v6\" class=\"k1\"/><text x=\"76\" y=\"14\" text-anchor=\"middle\" class=\"tn\">4 letters</text><line x1=\"140\" y1=\"90\" x2=\"200\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"132\" y=\"94\" text-anchor=\"end\" class=\"to\">slide</text><text x=\"206\" y=\"94\" text-anchor=\"start\" class=\"ts\">to (7, 12)</text></svg>",
          "cap": "P and S five places apart: 7 positions, 2 orders"
        },
        {
          "move": "Do",
          "think": "The other 10 letters fill the remaining 10 places, with T twice.",
          "write": "(b) $14 \\times \\dfrac{10!}{2!} = 14 \\times 1814400 = 25401600$"
        },
        {
          "move": "Check",
          "think": "Compare with all arrangements, $\\dfrac{12!}{2!} = 239500800$. In (a) the fraction is $\\dfrac{2419200}{239500800} = \\dfrac{1}{99}$, the same as $\\dfrac{8!\\,5!}{12!}$, the chance that 5 given letters fall together. In (b) it is $\\dfrac{14}{132} = \\dfrac{7}{66}$: 7 of the $^{12}C_2 = 66$ pairs of positions are 5 apart.",
          "write": "$\\dfrac{1}{99}$ and $\\dfrac{7}{66}$ ✓"
        }
      ],
      "answer": "(a) $2419200$; (b) $25401600$.",
      "carry": "Write the letter census first. \"Together\" means a block; \"so many letters between\" means count the positions first. Divide by the factorial of each repeated letter in every case.",
      "fig": "<svg viewBox=\"0 0 290 90\"><rect x=\"9\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"9\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"19\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">P</text><rect x=\"31\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"31\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"41\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">E</text><rect x=\"53\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"53\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"63\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">R</text><rect x=\"75\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"75\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"85\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">M</text><rect x=\"97\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"97\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"107\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">U</text><rect x=\"119\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"119\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"129\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">T</text><rect x=\"141\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"141\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"151\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">A</text><rect x=\"163\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"163\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"173\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">T</text><rect x=\"185\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"185\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"195\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">I</text><rect x=\"207\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"207\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"217\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">O</text><rect x=\"229\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"229\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"239\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">N</text><rect x=\"251\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"251\" y=\"24\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"261\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"ts\">12 letters, T twice</text><text x=\"145\" y=\"76\" text-anchor=\"middle\" class=\"to\">orange: vowels E, U, A, I, O</text></svg>",
      "cap": "Letter census: T twice, five different vowels"
    },
    {
      "title": "Committees: exactly, at least, at most",
      "level": "Board 5 marks",
      "q": "A committee of 7 is to be chosen from 9 boys and 4 girls. In how many ways can this be done if the committee has (a) exactly 3 girls, (b) at least 3 girls, (c) at most 3 girls?",
      "hard": "The three parts sound alike but need different case lists. Part (c) has four cases on one side and only one on the other, so choosing the side to count is the real skill.",
      "steps": [
        {
          "move": "Read",
          "think": "A committee: order does not matter, so combinations. 13 people in all. I will sort committees by the number of girls $g$, with $7 - g$ boys.",
          "write": "Case $g$ girls: $^4C_g \\times {}^9C_{7 - g}$"
        },
        {
          "move": "Do",
          "think": "(a) Exactly 3 girls and so 4 boys: choose the girls and choose the boys, one after another, so multiply.",
          "write": "(a) $^4C_3 \\times {}^9C_4 = 4 \\times 126 = 504$"
        },
        {
          "move": "Do",
          "think": "(b) At least 3 girls means 3 or 4 girls. These cases cannot happen together, so add.",
          "write": "(b) $504 + {}^4C_4 \\times {}^9C_3 = 504 + 84 = 588$"
        },
        {
          "move": "Idea",
          "think": "(c) At most 3 girls means 0, 1, 2 or 3 girls: four cases. The only committees left out are those with 4 girls, a single case. So count all committees and subtract that case.",
          "write": "(c) $^{13}C_7 - {}^4C_4 \\times {}^9C_3 = 1716 - 84 = 1632$",
          "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"60\" y=\"16\" text-anchor=\"middle\" class=\"ts\">girls</text><text x=\"120\" y=\"16\" text-anchor=\"middle\" class=\"ts\">boys</text><text x=\"205\" y=\"16\" text-anchor=\"middle\" class=\"ts\">at most 3 girls?</text><rect x=\"30\" y=\"24\" width=\"230\" height=\"20\" rx=\"3\" class=\"fn\"/><rect x=\"30\" y=\"24\" width=\"230\" height=\"20\" rx=\"3\" class=\"m\"/><text x=\"60\" y=\"38\" text-anchor=\"middle\" class=\"tn\">0</text><text x=\"120\" y=\"38\" text-anchor=\"middle\" class=\"tn\">7</text><text x=\"205\" y=\"38\" text-anchor=\"middle\" class=\"tg\">want</text><rect x=\"30\" y=\"46\" width=\"230\" height=\"20\" rx=\"3\" class=\"fn\"/><rect x=\"30\" y=\"46\" width=\"230\" height=\"20\" rx=\"3\" class=\"m\"/><text x=\"60\" y=\"60\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"120\" y=\"60\" text-anchor=\"middle\" class=\"tn\">6</text><text x=\"205\" y=\"60\" text-anchor=\"middle\" class=\"tg\">want</text><rect x=\"30\" y=\"68\" width=\"230\" height=\"20\" rx=\"3\" class=\"fn\"/><rect x=\"30\" y=\"68\" width=\"230\" height=\"20\" rx=\"3\" class=\"m\"/><text x=\"60\" y=\"82\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"120\" y=\"82\" text-anchor=\"middle\" class=\"tn\">5</text><text x=\"205\" y=\"82\" text-anchor=\"middle\" class=\"tg\">want</text><rect x=\"30\" y=\"90\" width=\"230\" height=\"20\" rx=\"3\" class=\"fn\"/><rect x=\"30\" y=\"90\" width=\"230\" height=\"20\" rx=\"3\" class=\"m\"/><text x=\"60\" y=\"104\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"120\" y=\"104\" text-anchor=\"middle\" class=\"tn\">4</text><text x=\"205\" y=\"104\" text-anchor=\"middle\" class=\"tg\">want</text><rect x=\"30\" y=\"112\" width=\"230\" height=\"20\" rx=\"3\" class=\"fo\"/><rect x=\"30\" y=\"112\" width=\"230\" height=\"20\" rx=\"3\" class=\"a\"/><text x=\"60\" y=\"126\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"120\" y=\"126\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"205\" y=\"126\" text-anchor=\"middle\" class=\"to\">leave out</text></svg>",
          "cap": "Four wanted cases, one unwanted"
        },
        {
          "move": "Check",
          "think": "Add the four cases directly: $g = 0$: $^9C_7 = 36$; $g = 1$: $4 \\times 84 = 336$; $g = 2$: $6 \\times 126 = 756$; $g = 3$: $504$. Sum $= 1632$, the same as the complement.",
          "write": "$36 + 336 + 756 + 504 = 1632$ ✓"
        }
      ],
      "answer": "(a) $504$; (b) $588$; (c) $1632$.",
      "carry": "Inside a case, multiply; across cases, add. When the cases you want are many and the cases you do not want are few, count all and subtract the unwanted ones.",
      "fig": "<svg viewBox=\"0 0 290 110\"><circle cx=\"14\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"14\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"31\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"31\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"48\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"48\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"65\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"65\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"82\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"82\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"99\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"99\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"116\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"116\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"133\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"133\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"150\" cy=\"30\" r=\"7\" class=\"neg\"/><text x=\"150\" y=\"34\" text-anchor=\"middle\" class=\"tw\">B</text><text x=\"82\" y=\"14\" text-anchor=\"middle\" class=\"tn\">9 boys</text><circle cx=\"190\" cy=\"30\" r=\"7\" class=\"dot\"/><text x=\"190\" y=\"34\" text-anchor=\"middle\" class=\"tw\">G</text><circle cx=\"207\" cy=\"30\" r=\"7\" class=\"dot\"/><text x=\"207\" y=\"34\" text-anchor=\"middle\" class=\"tw\">G</text><circle cx=\"224\" cy=\"30\" r=\"7\" class=\"dot\"/><text x=\"224\" y=\"34\" text-anchor=\"middle\" class=\"tw\">G</text><circle cx=\"241\" cy=\"30\" r=\"7\" class=\"dot\"/><text x=\"241\" y=\"34\" text-anchor=\"middle\" class=\"tw\">G</text><text x=\"216\" y=\"14\" text-anchor=\"middle\" class=\"to\">4 girls</text><line x1=\"145\" y1=\"46\" x2=\"145\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"70\" y=\"66\" width=\"150\" height=\"30\" rx=\"8\" class=\"fs\"/><rect x=\"70\" y=\"66\" width=\"150\" height=\"30\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"85.5\" text-anchor=\"middle\" class=\"tn\">committee of 7</text></svg>",
      "cap": "13 people, a committee of 7: sort by the number of girls"
    }
  ],
  "stuck": [
    {
      "move": "Draw the boxes",
      "how": "Draw one box per place and write the number of choices in each. Fill the restricted box first.",
      "eg": "3-digit numbers with different digits from 0 to 9: hundreds 9 (not 0), tens 9 (0 is now allowed), units 8. Total $9 \\times 9 \\times 8 = 648$.",
      "fig": "<svg viewBox=\"0 0 290 90\"><rect x=\"40\" y=\"20\" width=\"44\" height=\"32\" rx=\"4\" class=\"fo\"/><rect x=\"40\" y=\"20\" width=\"44\" height=\"32\" rx=\"4\" class=\"a\"/><text x=\"62\" y=\"40.5\" text-anchor=\"middle\" class=\"to\">9</text><text x=\"95\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"106\" y=\"20\" width=\"44\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"106\" y=\"20\" width=\"44\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"128\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">9</text><text x=\"161\" y=\"40.5\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"172\" y=\"20\" width=\"44\" height=\"32\" rx=\"4\" class=\"fn\"/><rect x=\"172\" y=\"20\" width=\"44\" height=\"32\" rx=\"4\" class=\"k1\"/><text x=\"194\" y=\"40.5\" text-anchor=\"middle\" class=\"tn\">8</text><text x=\"240\" y=\"42\" text-anchor=\"start\" class=\"tg\">= 648</text><text x=\"62\" y=\"72\" text-anchor=\"middle\" class=\"ts\">not 0</text><text x=\"128\" y=\"72\" text-anchor=\"middle\" class=\"ts\">0 allowed</text><text x=\"194\" y=\"72\" text-anchor=\"middle\" class=\"ts\">8 left</text></svg>",
      "cap": "Hundreds first: no 0 in front"
    },
    {
      "move": "List a small case",
      "how": "Shrink the question until you can list every outcome by hand, and see whether your method gives the same number.",
      "eg": "A, B, C in a row with A and B together: the block method gives $2! \\times 2! = 4$. Listing: ABC, BAC, CAB, CBA. Four, so the method works.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"14\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"14\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"24\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">A</text><rect x=\"36\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"36\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"46\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">B</text><rect x=\"58\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"58\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"68\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">C</text><rect x=\"84\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"84\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"94\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">B</text><rect x=\"106\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"106\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"116\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">A</text><rect x=\"128\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"128\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"138\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">C</text><rect x=\"154\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"154\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"164\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">C</text><rect x=\"176\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"176\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"186\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">A</text><rect x=\"198\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"198\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"208\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">B</text><rect x=\"224\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"224\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"234\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">C</text><rect x=\"246\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"246\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"256\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">B</text><rect x=\"268\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"268\" y=\"20\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"278\" y=\"36.5\" text-anchor=\"middle\" class=\"to\">A</text><text x=\"145\" y=\"74\" text-anchor=\"middle\" class=\"tg\">2! × 2! = 4</text><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"ts\">block and C, then inside the block</text></svg>",
      "cap": "A and B side by side: list them all"
    },
    {
      "move": "Count the opposite and subtract",
      "how": "If \"at least one\" has many cases, count everything and take away the selections with none.",
      "eg": "5 people from 7 men and 4 women, at least one woman: $^{11}C_5 - {}^7C_5 = 462 - 21 = 441$.",
      "fig": "<svg viewBox=\"0 0 290 122\"><rect x=\"20\" y=\"22\" width=\"250\" height=\"30\" rx=\"4\" class=\"fn\"/><rect x=\"20\" y=\"22\" width=\"250\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"145\" y=\"42\" text-anchor=\"middle\" class=\"tn\">all teams of 5: 462</text><rect x=\"20\" y=\"22\" width=\"26\" height=\"30\" rx=\"4\" class=\"fo\"/><rect x=\"20\" y=\"22\" width=\"26\" height=\"30\" rx=\"4\" class=\"a\"/><line x1=\"33\" y1=\"56\" x2=\"33\" y2=\"74\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"40\" y=\"86\" text-anchor=\"start\" class=\"to\">no women: ⁷C₅ = 21</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"tg\">at least one woman: 462 − 21 = 441</text></svg>",
      "cap": "All teams minus the teams with no women"
    },
    {
      "move": "Borrow the gap pattern",
      "how": "For \"no two together\", seat the other objects first; they leave gaps between them and at both ends. Put the restricted objects into different gaps.",
      "eg": "5 boys and 3 girls in a row, no two girls together: boys $5! = 120$, then 3 girls in 3 of the 6 gaps, $^6P_3 = 120$. Total $14400$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><circle cx=\"45\" cy=\"40\" r=\"11\" class=\"neg\"/><text x=\"45\" y=\"44.5\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"93\" cy=\"40\" r=\"11\" class=\"neg\"/><text x=\"93\" y=\"44.5\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"141\" cy=\"40\" r=\"11\" class=\"neg\"/><text x=\"141\" y=\"44.5\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"189\" cy=\"40\" r=\"11\" class=\"neg\"/><text x=\"189\" y=\"44.5\" text-anchor=\"middle\" class=\"tw\">B</text><circle cx=\"237\" cy=\"40\" r=\"11\" class=\"neg\"/><text x=\"237\" y=\"44.5\" text-anchor=\"middle\" class=\"tw\">B</text><line x1=\"13\" y1=\"62\" x2=\"29\" y2=\"62\" class=\"a w3\"/><text x=\"21\" y=\"80\" text-anchor=\"middle\" class=\"to\">1</text><line x1=\"61\" y1=\"62\" x2=\"77\" y2=\"62\" class=\"a w3\"/><text x=\"69\" y=\"80\" text-anchor=\"middle\" class=\"to\">2</text><line x1=\"109\" y1=\"62\" x2=\"125\" y2=\"62\" class=\"a w3\"/><text x=\"117\" y=\"80\" text-anchor=\"middle\" class=\"to\">3</text><line x1=\"157\" y1=\"62\" x2=\"173\" y2=\"62\" class=\"a w3\"/><text x=\"165\" y=\"80\" text-anchor=\"middle\" class=\"to\">4</text><line x1=\"205\" y1=\"62\" x2=\"221\" y2=\"62\" class=\"a w3\"/><text x=\"213\" y=\"80\" text-anchor=\"middle\" class=\"to\">5</text><line x1=\"253\" y1=\"62\" x2=\"269\" y2=\"62\" class=\"a w3\"/><text x=\"261\" y=\"80\" text-anchor=\"middle\" class=\"to\">6</text><text x=\"145\" y=\"102\" text-anchor=\"middle\" class=\"ts\">5 boys make 6 gaps, ends included</text></svg>",
      "cap": "Seat the boys; the girls go in the gaps"
    },
    {
      "move": "Pretend all are different, then divide",
      "how": "Count as if every object were different, then divide by the factorial of each group of alike objects, because swapping them changes nothing.",
      "eg": "MISSISSIPPI: M 1, I 4, S 4, P 2. Arrangements $= \\dfrac{11!}{4!\\,4!\\,2!} = 34650$.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"24\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"24\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"34\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">M</text><rect x=\"46\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"46\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"56\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">I</text><rect x=\"68\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"68\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"78\" y=\"32.5\" text-anchor=\"middle\" class=\"to\">S</text><rect x=\"90\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"90\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"100\" y=\"32.5\" text-anchor=\"middle\" class=\"to\">S</text><rect x=\"112\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"112\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"122\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">I</text><rect x=\"134\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"134\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"144\" y=\"32.5\" text-anchor=\"middle\" class=\"to\">S</text><rect x=\"156\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fo\"/><rect x=\"156\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"a\"/><text x=\"166\" y=\"32.5\" text-anchor=\"middle\" class=\"to\">S</text><rect x=\"178\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"178\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"188\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">I</text><rect x=\"200\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"200\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"210\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">P</text><rect x=\"222\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"222\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"232\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">P</text><rect x=\"244\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"244\" y=\"16\" width=\"20\" height=\"24\" rx=\"3\" class=\"k1\"/><text x=\"254\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">I</text><text x=\"145\" y=\"64\" text-anchor=\"middle\" class=\"tn\">M 1, I 4, S 4, P 2</text><text x=\"145\" y=\"88\" text-anchor=\"middle\" class=\"tg\">11! ÷ (4! 4! 2!) = 34650</text></svg>",
      "cap": "Letter census gives the denominator"
    },
    {
      "move": "Split into cases",
      "how": "If the question mixes different kinds of outcome, split them into cases that cannot overlap, count each, and add.",
      "eg": "How many numbers of one or two digits can be made from the digits 1 to 5, with no digit repeated? One-digit numbers: 5. Two-digit numbers: $5 \\times 4 = 20$. The cases cannot overlap, so the total is $5 + 20 = 25$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"90\" y=\"6\" width=\"110\" height=\"28\" rx=\"8\" class=\"fs\"/><rect x=\"90\" y=\"6\" width=\"110\" height=\"28\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"24.5\" text-anchor=\"middle\" class=\"tn\">digits 1 to 5</text><line x1=\"120\" y1=\"36\" x2=\"70\" y2=\"54\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"170\" y1=\"36\" x2=\"220\" y2=\"54\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"10\" y=\"56\" width=\"120\" height=\"32\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"56\" width=\"120\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"70\" y=\"76.5\" text-anchor=\"middle\" class=\"tn\">1 digit: 5</text><rect x=\"160\" y=\"56\" width=\"120\" height=\"32\" rx=\"8\" class=\"fn\"/><rect x=\"160\" y=\"56\" width=\"120\" height=\"32\" rx=\"8\" class=\"k1\"/><text x=\"220\" y=\"76.5\" text-anchor=\"middle\" class=\"tn\">2 digits: 5 × 4</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"tg\">5 + 20 = 25</text></svg>",
      "cap": "Two separate cases, added"
    }
  ],
  "checks": [
    "Order matters: permutation. Order does not matter: combination. They are linked by $^nP_r = r! \\times {}^nC_r$.",
    "$^nP_r$ and $^nC_r$ need $0 \\le r \\le n$; reject any root that makes $r \\gt n$ or $n$ negative.",
    "Every count is a whole number. A fraction means a wrong division or a missing case.",
    "Use $^nC_r = {}^nC_{n - r}$ to make $r$ small before you calculate: $^{12}C_{10} = {}^{12}C_2 = 66$."
  ],
  "life": {
    "examples": [
      {
        "title": "The fundamental principle of counting",
        "q": "How many 3-digit even numbers can be formed from the digits $1, 2, 3, 4, 5, 6$ if digits may repeat?",
        "life": "Choosing an outfit: with 3 shirts and 2 trousers you can dress in $3 \\times 2 = 6$ different ways, because every shirt can go with every pair of trousers.",
        "solve": "The real thing says: choices made one after another multiply. Prove it: the units digit must be even, so it has 3 choices (2, 4, 6); the tens and hundreds places have 6 choices each. Total $6 \\times 6 \\times 3 = 108$.",
        "cap": "Every shirt goes with every pair of trousers",
        "fig": "<svg viewBox=\"0 0 290 170\"><circle cx=\"30\" cy=\"82\" r=\"6\" class=\"ink\"/><line x1=\"36\" y1=\"82\" x2=\"96\" y2=\"26\" class=\"k1\"/><rect x=\"98\" y=\"15\" width=\"40\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"98\" y=\"15\" width=\"40\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"118\" y=\"30\" text-anchor=\"middle\" class=\"tn\">S1</text><line x1=\"140\" y1=\"26\" x2=\"190\" y2=\"12\" class=\"m\"/><rect x=\"192\" y=\"3\" width=\"36\" height=\"18\" rx=\"4\" class=\"fo\"/><rect x=\"192\" y=\"3\" width=\"36\" height=\"18\" rx=\"4\" class=\"a\"/><text x=\"210\" y=\"16\" text-anchor=\"middle\" class=\"to\">T1</text><line x1=\"140\" y1=\"26\" x2=\"190\" y2=\"40\" class=\"m\"/><rect x=\"192\" y=\"31\" width=\"36\" height=\"18\" rx=\"4\" class=\"fo\"/><rect x=\"192\" y=\"31\" width=\"36\" height=\"18\" rx=\"4\" class=\"a\"/><text x=\"210\" y=\"44\" text-anchor=\"middle\" class=\"to\">T2</text><line x1=\"36\" y1=\"82\" x2=\"96\" y2=\"82\" class=\"k1\"/><rect x=\"98\" y=\"71\" width=\"40\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"98\" y=\"71\" width=\"40\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"118\" y=\"86\" text-anchor=\"middle\" class=\"tn\">S2</text><line x1=\"140\" y1=\"82\" x2=\"190\" y2=\"68\" class=\"m\"/><rect x=\"192\" y=\"59\" width=\"36\" height=\"18\" rx=\"4\" class=\"fo\"/><rect x=\"192\" y=\"59\" width=\"36\" height=\"18\" rx=\"4\" class=\"a\"/><text x=\"210\" y=\"72\" text-anchor=\"middle\" class=\"to\">T1</text><line x1=\"140\" y1=\"82\" x2=\"190\" y2=\"96\" class=\"m\"/><rect x=\"192\" y=\"87\" width=\"36\" height=\"18\" rx=\"4\" class=\"fo\"/><rect x=\"192\" y=\"87\" width=\"36\" height=\"18\" rx=\"4\" class=\"a\"/><text x=\"210\" y=\"100\" text-anchor=\"middle\" class=\"to\">T2</text><line x1=\"36\" y1=\"82\" x2=\"96\" y2=\"138\" class=\"k1\"/><rect x=\"98\" y=\"127\" width=\"40\" height=\"22\" rx=\"4\" class=\"fn\"/><rect x=\"98\" y=\"127\" width=\"40\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"118\" y=\"142\" text-anchor=\"middle\" class=\"tn\">S3</text><line x1=\"140\" y1=\"138\" x2=\"190\" y2=\"124\" class=\"m\"/><rect x=\"192\" y=\"115\" width=\"36\" height=\"18\" rx=\"4\" class=\"fo\"/><rect x=\"192\" y=\"115\" width=\"36\" height=\"18\" rx=\"4\" class=\"a\"/><text x=\"210\" y=\"128\" text-anchor=\"middle\" class=\"to\">T1</text><line x1=\"140\" y1=\"138\" x2=\"190\" y2=\"152\" class=\"m\"/><rect x=\"192\" y=\"143\" width=\"36\" height=\"18\" rx=\"4\" class=\"fo\"/><rect x=\"192\" y=\"143\" width=\"36\" height=\"18\" rx=\"4\" class=\"a\"/><text x=\"210\" y=\"156\" text-anchor=\"middle\" class=\"to\">T2</text><text x=\"262\" y=\"84\" text-anchor=\"middle\" class=\"tn\">3 × 2</text><text x=\"262\" y=\"100\" text-anchor=\"middle\" class=\"tg\">= 6</text></svg>"
      },
      {
        "title": "Selection or arrangement?",
        "q": "From 5 different items, how many groups of 3 can be chosen, and how many ordered rows of 3 can be made?",
        "life": "A pizza with onion, corn and capsicum is the same pizza whatever order the toppings go on. But a lock code 1-2-3 is different from 3-2-1: there, order matters.",
        "solve": "The real thing says: the pizza is a selection, the lock code is an arrangement, and the arrangements are more. Prove it: groups $^5C_3 = 10$; ordered rows $^5P_3 = 5 \\times 4 \\times 3 = 60$. Each group of 3 can be ordered in $3! = 6$ ways: $60 = 6 \\times 10$.",
        "cap": "Pizza toppings: a selection. Lock code: an arrangement.",
        "fig": "<svg viewBox=\"0 0 290 140\"><circle cx=\"70\" cy=\"66\" r=\"46\" class=\"fo\"/><circle cx=\"70\" cy=\"66\" r=\"46\" class=\"a\"/><circle cx=\"52\" cy=\"50\" r=\"8\" class=\"fg\"/><circle cx=\"52\" cy=\"50\" r=\"8\" class=\"g\"/><circle cx=\"88\" cy=\"56\" r=\"8\" class=\"fn\"/><circle cx=\"88\" cy=\"56\" r=\"8\" class=\"k1\"/><circle cx=\"68\" cy=\"86\" r=\"8\" class=\"fs\"/><circle cx=\"68\" cy=\"86\" r=\"8\" class=\"k1\"/><text x=\"70\" y=\"130\" text-anchor=\"middle\" class=\"ts\">order does not matter</text><rect x=\"170\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" class=\"fs\"/><rect x=\"170\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" class=\"k\"/><rect x=\"180\" y=\"44\" width=\"22\" height=\"26\" rx=\"4\" class=\"fn\"/><rect x=\"180\" y=\"44\" width=\"22\" height=\"26\" rx=\"4\" class=\"k1\"/><text x=\"191\" y=\"61.5\" text-anchor=\"middle\" class=\"tn\">1</text><rect x=\"210\" y=\"44\" width=\"22\" height=\"26\" rx=\"4\" class=\"fn\"/><rect x=\"210\" y=\"44\" width=\"22\" height=\"26\" rx=\"4\" class=\"k1\"/><text x=\"221\" y=\"61.5\" text-anchor=\"middle\" class=\"tn\">2</text><rect x=\"240\" y=\"44\" width=\"22\" height=\"26\" rx=\"4\" class=\"fn\"/><rect x=\"240\" y=\"44\" width=\"22\" height=\"26\" rx=\"4\" class=\"k1\"/><text x=\"251\" y=\"61.5\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"220\" y=\"108\" text-anchor=\"middle\" class=\"tn\">1-2-3 ≠ 3-2-1</text><text x=\"220\" y=\"130\" text-anchor=\"middle\" class=\"ts\">order matters</text></svg>"
      },
      {
        "title": "Choosing pairs of points",
        "q": "How many diagonals does a decagon (a polygon with 10 sides) have?",
        "life": "At a party of 10 people, if everyone shakes hands once with everyone else, there are 45 handshakes: one for each pair of people.",
        "solve": "The real thing says: every pair of corners is joined once, like every pair of people. Prove it: pairs of the 10 vertices $= {}^{10}C_2 = 45$ segments. Of these, 10 are the sides (neighbouring corners), so the diagonals number $45 - 10 = 35$.",
        "cap": "Ten corners, like ten people: one line for each pair",
        "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"120\" y1=\"16\" x2=\"158.8\" y2=\"28.6\" class=\"k\"/><line x1=\"158.8\" y1=\"28.6\" x2=\"182.8\" y2=\"61.6\" class=\"k\"/><line x1=\"182.8\" y1=\"61.6\" x2=\"182.8\" y2=\"102.4\" class=\"k\"/><line x1=\"182.8\" y1=\"102.4\" x2=\"158.8\" y2=\"135.4\" class=\"k\"/><line x1=\"158.8\" y1=\"135.4\" x2=\"120\" y2=\"148\" class=\"k\"/><line x1=\"120\" y1=\"148\" x2=\"81.2\" y2=\"135.4\" class=\"k\"/><line x1=\"81.2\" y1=\"135.4\" x2=\"57.2\" y2=\"102.4\" class=\"k\"/><line x1=\"57.2\" y1=\"102.4\" x2=\"57.2\" y2=\"61.6\" class=\"k\"/><line x1=\"57.2\" y1=\"61.6\" x2=\"81.2\" y2=\"28.6\" class=\"k\"/><line x1=\"81.2\" y1=\"28.6\" x2=\"120\" y2=\"16\" class=\"k\"/><line x1=\"120\" y1=\"16\" x2=\"182.8\" y2=\"61.6\" class=\"a d\"/><line x1=\"120\" y1=\"16\" x2=\"182.8\" y2=\"102.4\" class=\"a d\"/><line x1=\"120\" y1=\"16\" x2=\"158.8\" y2=\"135.4\" class=\"a d\"/><line x1=\"120\" y1=\"16\" x2=\"120\" y2=\"148\" class=\"a d\"/><line x1=\"120\" y1=\"16\" x2=\"81.2\" y2=\"135.4\" class=\"a d\"/><line x1=\"120\" y1=\"16\" x2=\"57.2\" y2=\"102.4\" class=\"a d\"/><line x1=\"120\" y1=\"16\" x2=\"57.2\" y2=\"61.6\" class=\"a d\"/><circle cx=\"120\" cy=\"16\" r=\"4\" class=\"ink\"/><circle cx=\"158.8\" cy=\"28.6\" r=\"4\" class=\"ink\"/><circle cx=\"182.8\" cy=\"61.6\" r=\"4\" class=\"ink\"/><circle cx=\"182.8\" cy=\"102.4\" r=\"4\" class=\"ink\"/><circle cx=\"158.8\" cy=\"135.4\" r=\"4\" class=\"ink\"/><circle cx=\"120\" cy=\"148\" r=\"4\" class=\"ink\"/><circle cx=\"81.2\" cy=\"135.4\" r=\"4\" class=\"ink\"/><circle cx=\"57.2\" cy=\"102.4\" r=\"4\" class=\"ink\"/><circle cx=\"57.2\" cy=\"61.6\" r=\"4\" class=\"ink\"/><circle cx=\"81.2\" cy=\"28.6\" r=\"4\" class=\"ink\"/><circle cx=\"120\" cy=\"16\" r=\"5\" class=\"dot\"/><text x=\"245\" y=\"60\" text-anchor=\"middle\" class=\"tn\">sides: 10</text><text x=\"245\" y=\"80\" text-anchor=\"middle\" class=\"to\">diagonals</text><text x=\"245\" y=\"96\" text-anchor=\"middle\" class=\"to\">from one</text><text x=\"245\" y=\"112\" text-anchor=\"middle\" class=\"to\">corner: 7</text></svg>"
      }
    ]
  }
};
