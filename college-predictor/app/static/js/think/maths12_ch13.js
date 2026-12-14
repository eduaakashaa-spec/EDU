/* Maths Studio (Class 12), Chapter 13 Probability: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch13",
  "model": {
    "name": "Shrink, branch, add up, check",
    "idea": "Most Class 12 probability questions are about information. \"Given that\" shrinks the sample space; a tree splits the problem into stages; the total probability adds the branches; Bayes divides one branch by the total. Name the events first, and check the answer against common sense.",
    "steps": [
      {
        "k": "Name the events",
        "ask": "What exactly is $A$, what is $B$, and which probability is asked: $P(A|B)$, $P(B|A)$ or $P(A \\cap B)$?",
        "tip": "Write each event in words. Half the mistakes in this chapter come from swapping $P(A|B)$ and $P(B|A)$."
      },
      {
        "k": "Shrink for \"given\"",
        "ask": "What do I already know has happened?",
        "tip": "Given $B$, the new sample space is $B$: $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}$, the share of $B$ that is also $A$."
      },
      {
        "k": "Draw the tree",
        "ask": "In what order do things happen, and what are the probabilities at each stage?",
        "tip": "First stage: the causes $E_1, E_2, \\ldots$ with $P(E_i)$. Second stage: the result $A$ with $P(A|E_i)$. Multiply along a branch."
      },
      {
        "k": "Add up, or divide",
        "ask": "Do I want the chance of the result, or the chance of a cause given the result?",
        "tip": "Total probability: $P(A) = \\sum P(E_i)P(A|E_i)$. Bayes: $P(E_i|A) = \\dfrac{P(E_i)P(A|E_i)}{P(A)}$, one branch over the total."
      },
      {
        "k": "Check",
        "ask": "Is every answer between $0$ and $1$? Do the answers that should add to $1$ do so? Does the size make sense?",
        "tip": "For Bayes, the $P(E_i|A)$ add to $1$. For a probability distribution, the $p_i$ add to $1$."
      }
    ],
    "cues": [
      [
        "\"given that\", \"if it is known that\"",
        "conditional probability: shrink the sample space"
      ],
      [
        "a result that can come from several causes",
        "tree and theorem of total probability"
      ],
      [
        "the result is known; find the chance of one cause",
        "Bayes' theorem: one branch divided by the total"
      ],
      [
        "\"independent\"",
        "$P(A \\cap B) = P(A)P(B)$, and the same for complements"
      ],
      [
        "\"at least one\"",
        "use the complement: $1 - P(\\text{none})$"
      ],
      [
        "\"number of ... \" in a random experiment",
        "random variable: list its values, their probabilities, then $E(X) = \\sum x_i p_i$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><circle cx=\"20\" cy=\"95\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"35\" class=\"k1\"/><text x=\"52\" y=\"60\" text-anchor=\"end\" class=\"ts\">P(E₁)</text><text x=\"100\" y=\"39.5\" text-anchor=\"start\" class=\"tn\">E₁</text><line x1=\"122\" y1=\"35\" x2=\"182\" y2=\"21\" class=\"k1\"/><text x=\"152\" y=\"22\" text-anchor=\"middle\" class=\"ts\">P(A|E₁)</text><text x=\"186\" y=\"25.5\" text-anchor=\"start\" class=\"tn\">A</text><line x1=\"122\" y1=\"35\" x2=\"182\" y2=\"49\" class=\"k1\"/><text x=\"186\" y=\"53.5\" text-anchor=\"start\" class=\"ts\">A′</text><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"95\" class=\"k1\"/><text x=\"60\" y=\"89\" text-anchor=\"middle\" class=\"ts\">P(E₂)</text><text x=\"100\" y=\"99.5\" text-anchor=\"start\" class=\"tn\">E₂</text><line x1=\"122\" y1=\"95\" x2=\"182\" y2=\"81\" class=\"k1\"/><text x=\"152\" y=\"82\" text-anchor=\"middle\" class=\"ts\">P(A|E₂)</text><text x=\"186\" y=\"85.5\" text-anchor=\"start\" class=\"tn\">A</text><line x1=\"122\" y1=\"95\" x2=\"182\" y2=\"109\" class=\"k1\"/><text x=\"186\" y=\"113.5\" text-anchor=\"start\" class=\"ts\">A′</text><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"155\" class=\"k1\"/><text x=\"52\" y=\"140\" text-anchor=\"end\" class=\"ts\">P(E₃)</text><text x=\"100\" y=\"159.5\" text-anchor=\"start\" class=\"tn\">E₃</text><line x1=\"122\" y1=\"155\" x2=\"182\" y2=\"141\" class=\"k1\"/><text x=\"152\" y=\"142\" text-anchor=\"middle\" class=\"ts\">P(A|E₃)</text><text x=\"186\" y=\"145.5\" text-anchor=\"start\" class=\"tn\">A</text><line x1=\"122\" y1=\"155\" x2=\"182\" y2=\"169\" class=\"k1\"/><text x=\"186\" y=\"173.5\" text-anchor=\"start\" class=\"ts\">A′</text><text x=\"296\" y=\"186\" text-anchor=\"end\" class=\"ts\">P(A) = sum of the three A branches</text></svg>",
    "cap": "Multiply along each branch to A; add the branches for P(A); one branch over the total is Bayes"
  },
  "critical": [
    {
      "type": "compare",
      "q": "Compare mutually exclusive events and independent events. Can two events, each with a non-zero probability, be both?",
      "hint": "Write what each word means as an equation for $P(A \\cap B)$. Can both equations hold if $P(A) \\gt 0$ and $P(B) \\gt 0$?",
      "answer": "Mutually exclusive means $A$ and $B$ cannot happen together: $P(A \\cap B) = 0$. Independent means knowing one tells you nothing about the other: $P(A \\cap B) = P(A)P(B)$. If both $P(A)$ and $P(B)$ are positive, the product is positive, so it cannot be $0$. So such events are never both: in fact, if $A$ happens, exclusive events tell you for sure that $B$ did not, which is the opposite of independence.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"45\" cy=\"75\" r=\"30\" class=\"fn\"/><circle cx=\"45\" cy=\"75\" r=\"30\" class=\"k\"/><circle cx=\"115\" cy=\"75\" r=\"30\" class=\"fo\"/><circle cx=\"115\" cy=\"75\" r=\"30\" class=\"k\"/><text x=\"45\" y=\"80\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"115\" y=\"80\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"80\" y=\"135\" text-anchor=\"middle\" class=\"tn\">exclusive</text><rect x=\"165\" y=\"25\" width=\"125\" height=\"100\" class=\"fw\"/><rect x=\"165\" y=\"25\" width=\"125\" height=\"100\" class=\"k1\"/><rect x=\"165\" y=\"25\" width=\"50\" height=\"100\" class=\"fn\"/><rect x=\"165\" y=\"25\" width=\"125\" height=\"40\" class=\"fo\"/><rect x=\"165\" y=\"25\" width=\"50\" height=\"40\" class=\"fg\"/><rect x=\"165\" y=\"25\" width=\"50\" height=\"40\" class=\"k1\"/><rect x=\"165\" y=\"25\" width=\"125\" height=\"100\" class=\"k1\"/><text x=\"190\" y=\"50\" text-anchor=\"middle\" class=\"tg\">A ∩ B</text><text x=\"190\" y=\"105\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"255\" y=\"50\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"228\" y=\"145\" text-anchor=\"middle\" class=\"tn\">independent</text></svg>",
      "cap": "Exclusive: no overlap at all. Independent: the overlap is P(A) × P(B)"
    },
    {
      "type": "why",
      "q": "One card is drawn from a pack of 52. Let $K$ be \"a king\" and $F$ be \"a face card\" (jack, queen or king). Why is $P(K|F)$ not equal to $P(F|K)$?",
      "hint": "In each case, what is the shrunk sample space, and what share of it is the other event?",
      "answer": "Given $F$, the sample space is the 12 face cards, and 4 of them are kings, so $P(K|F) = \\dfrac{4}{12} = \\dfrac{1}{3}$. Given $K$, the sample space is the 4 kings, and every one of them is a face card, so $P(F|K) = 1$. The two numbers share the same top, $P(K \\cap F)$, but divide by different events, $P(F)$ and $P(K)$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"12\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"12\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"23\" y=\"32\" text-anchor=\"middle\" class=\"tn\">J</text><rect x=\"38\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"38\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"49\" y=\"32\" text-anchor=\"middle\" class=\"tn\">J</text><rect x=\"64\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"64\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"75\" y=\"32\" text-anchor=\"middle\" class=\"tn\">J</text><rect x=\"90\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"90\" y=\"12\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"101\" y=\"32\" text-anchor=\"middle\" class=\"tn\">J</text><rect x=\"12\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"12\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"23\" y=\"68\" text-anchor=\"middle\" class=\"tn\">Q</text><rect x=\"38\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"38\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"49\" y=\"68\" text-anchor=\"middle\" class=\"tn\">Q</text><rect x=\"64\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"64\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"75\" y=\"68\" text-anchor=\"middle\" class=\"tn\">Q</text><rect x=\"90\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fw\"/><rect x=\"90\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"101\" y=\"68\" text-anchor=\"middle\" class=\"tn\">Q</text><rect x=\"12\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"12\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"23\" y=\"104\" text-anchor=\"middle\" class=\"to\">K</text><rect x=\"38\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"38\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"49\" y=\"104\" text-anchor=\"middle\" class=\"to\">K</text><rect x=\"64\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"64\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"75\" y=\"104\" text-anchor=\"middle\" class=\"to\">K</text><rect x=\"90\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"90\" y=\"84\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"101\" y=\"104\" text-anchor=\"middle\" class=\"to\">K</text><text x=\"60\" y=\"132\" text-anchor=\"middle\" class=\"ts\">given F: 12 cards</text><rect x=\"170\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"170\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"181\" y=\"68\" text-anchor=\"middle\" class=\"to\">K</text><rect x=\"198\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"198\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"209\" y=\"68\" text-anchor=\"middle\" class=\"to\">K</text><rect x=\"226\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"226\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"237\" y=\"68\" text-anchor=\"middle\" class=\"to\">K</text><rect x=\"254\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"254\" y=\"48\" width=\"22\" height=\"30\" rx=\"3\" class=\"k1\"/><text x=\"265\" y=\"68\" text-anchor=\"middle\" class=\"to\">K</text><text x=\"225\" y=\"132\" text-anchor=\"middle\" class=\"ts\">given K: 4 cards</text></svg>",
      "cap": "Given F, look only at the 12 face cards. Given K, look only at the 4 kings"
    },
    {
      "type": "flaw",
      "q": "A fair coin has shown heads five times in a row. A student says, \"Tails is due now, so the next toss is more likely to be tails.\" Find the flaw.",
      "hint": "Are the tosses independent? Does the coin remember what it did before?",
      "answer": "The tosses are independent: the coin has no memory, so $P(\\text{tail on toss } 6 \\mid \\text{five heads}) = P(\\text{tail}) = \\dfrac{1}{2}$. Five heads in a row is unlikely before you start ($\\dfrac{1}{32}$), but once it has happened it does not change the next toss. This mistake is called the gambler's fallacy.",
      "fig": "<svg viewBox=\"0 0 290 90\"><circle cx=\"30\" cy=\"42\" r=\"18\" class=\"fs\"/><circle cx=\"30\" cy=\"42\" r=\"18\" class=\"k\"/><text x=\"30\" y=\"47\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"76\" cy=\"42\" r=\"18\" class=\"fs\"/><circle cx=\"76\" cy=\"42\" r=\"18\" class=\"k\"/><text x=\"76\" y=\"47\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"122\" cy=\"42\" r=\"18\" class=\"fs\"/><circle cx=\"122\" cy=\"42\" r=\"18\" class=\"k\"/><text x=\"122\" y=\"47\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"168\" cy=\"42\" r=\"18\" class=\"fs\"/><circle cx=\"168\" cy=\"42\" r=\"18\" class=\"k\"/><text x=\"168\" y=\"47\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"214\" cy=\"42\" r=\"18\" class=\"fs\"/><circle cx=\"214\" cy=\"42\" r=\"18\" class=\"k\"/><text x=\"214\" y=\"47\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"260\" cy=\"42\" r=\"18\" class=\"fw\"/><circle cx=\"260\" cy=\"42\" r=\"18\" class=\"a d\"/><text x=\"260\" y=\"48\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"82\" text-anchor=\"middle\" class=\"ts\">toss 1 to 5</text><text x=\"260\" y=\"82\" text-anchor=\"middle\" class=\"ts\">toss 6</text></svg>",
      "cap": "Five heads so far. Does the coin remember?"
    },
    {
      "type": "predict",
      "q": "A disease affects 1 person in 1000. A test detects it in 99% of those who have it, and wrongly shows positive for 1% of those who do not. Before you calculate, guess: if a person tests positive, is the chance that they have the disease nearer 99%, 50% or 10%?",
      "hint": "Imagine 100000 people. How many are ill and test positive? How many are healthy and still test positive?",
      "answer": "Nearer 10%. Of 100000 people, 100 are ill and 99 of them test positive; 99900 are healthy and about 999 of them test positive. So $P(\\text{ill}|+) = \\dfrac{99}{99 + 999} = \\dfrac{11}{122} \\approx 0.09$. The disease is so rare that the false positives from the huge healthy group outnumber the true positives."
    },
    {
      "type": "whatif",
      "q": "Bag I has 3 red and 2 black balls; Bag II has 1 red and 4 black. A bag is picked and a ball drawn is red. With a fair coin choosing the bag, $P(\\text{Bag I}|\\text{red}) = \\dfrac{3}{4}$. What if a die chooses the bag instead: Bag I on 1 or 2, Bag II otherwise?",
      "hint": "Only the first stage of the tree changes. What are the new $P(E_1)$ and $P(E_2)$?",
      "answer": "Now $P(E_1) = \\dfrac{1}{3}$ and $P(E_2) = \\dfrac{2}{3}$, while $P(\\text{red}|E_1) = \\dfrac{3}{5}$ and $P(\\text{red}|E_2) = \\dfrac{1}{5}$ stay the same. Bayes gives $\\dfrac{\\frac{1}{3}\\cdot\\frac{3}{5}}{\\frac{1}{3}\\cdot\\frac{3}{5} + \\frac{2}{3}\\cdot\\frac{1}{5}} = \\dfrac{3}{5}$. Bag I is now picked less often to begin with, so even after a red ball it is less likely than before: $\\dfrac{3}{5}$ instead of $\\dfrac{3}{4}$.",
      "fig": "<svg viewBox=\"0 0 300 180\"><circle cx=\"20\" cy=\"90\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"50\" class=\"k1\"/><text x=\"59.5\" y=\"64\" text-anchor=\"middle\" class=\"ts\">1/3</text><text x=\"100\" y=\"54.5\" text-anchor=\"start\" class=\"tn\">Bag I</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"30\" class=\"k1\"/><text x=\"175\" y=\"34\" text-anchor=\"middle\" class=\"ts\">3/5</text><text x=\"204\" y=\"34.5\" text-anchor=\"start\" class=\"tn\">red</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"70\" class=\"k1\"/><text x=\"175\" y=\"74\" text-anchor=\"middle\" class=\"ts\">2/5</text><text x=\"204\" y=\"74.5\" text-anchor=\"start\" class=\"ts\">black</text><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"130\" class=\"k1\"/><text x=\"59.5\" y=\"124\" text-anchor=\"middle\" class=\"ts\">2/3</text><text x=\"100\" y=\"134.5\" text-anchor=\"start\" class=\"tn\">Bag II</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"110\" class=\"k1\"/><text x=\"175\" y=\"114\" text-anchor=\"middle\" class=\"ts\">1/5</text><text x=\"204\" y=\"114.5\" text-anchor=\"start\" class=\"tn\">red</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"150\" class=\"k1\"/><text x=\"175\" y=\"154\" text-anchor=\"middle\" class=\"ts\">4/5</text><text x=\"204\" y=\"154.5\" text-anchor=\"start\" class=\"ts\">black</text></svg>",
      "cap": "Only the first stage of the tree changes"
    },
    {
      "type": "real",
      "q": "A policy pays ₹1,00,000 if a rare event happens, and the chance of that in a year is $0.001$. Why can the insurance company charge each person a premium of more than ₹100 and still be fair to the group?",
      "hint": "Let $X$ be the amount the company pays one person. Find $E(X)$. What else does the company have to pay for?",
      "answer": "$X$ takes the value $100000$ with probability $0.001$ and $0$ otherwise, so $E(X) = 100000 \\times 0.001 = 100$. Over many policies, the company pays out about ₹100 per person on average. A premium a little above ₹100 covers the claims, the office costs and a margin for bad years. Nobody knows who will claim, so everyone pays the same small amount for the expected cost.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"50\" y=\"30\" width=\"60\" height=\"95\" class=\"fn\"/><rect x=\"50\" y=\"30\" width=\"60\" height=\"95\" class=\"k1\"/><text x=\"80\" y=\"140\" text-anchor=\"middle\" class=\"ts\">X = 0</text><text x=\"80\" y=\"24\" text-anchor=\"middle\" class=\"tn\">0.999</text><rect x=\"180\" y=\"122\" width=\"60\" height=\"3\" class=\"fo\"/><rect x=\"180\" y=\"122\" width=\"60\" height=\"3\" class=\"k1\"/><text x=\"210\" y=\"140\" text-anchor=\"middle\" class=\"ts\">X = ₹1,00,000</text><text x=\"210\" y=\"116\" text-anchor=\"middle\" class=\"tn\">0.001</text><line x1=\"42\" y1=\"125\" x2=\"310\" y2=\"125\" class=\"k1\"/><text x=\"280\" y=\"40\" text-anchor=\"end\" class=\"to\">E(X) = ?</text></svg>",
      "cap": "One large payout, very rarely: the mean is what each person should cover"
    },
    {
      "type": "why",
      "q": "A fair die is thrown and $X$ is the number shown. Why is $E(X) = 3.5$ a sensible answer, when the die can never show $3.5$?",
      "hint": "What does the mean of a random variable tell you about many throws?",
      "answer": "$E(X) = \\dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5$. The mean is not a value that $X$ must take; it is the long-run average of many throws. Throw the die 600 times and the total will be close to $600 \\times 3.5 = 2100$. It is also the balance point of the distribution, which is symmetric about $3.5$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"30\" y=\"60\" width=\"30\" height=\"50\" class=\"fn\"/><rect x=\"30\" y=\"60\" width=\"30\" height=\"50\" class=\"k1\"/><text x=\"45\" y=\"125\" text-anchor=\"middle\" class=\"ts\">1</text><rect x=\"72\" y=\"60\" width=\"30\" height=\"50\" class=\"fn\"/><rect x=\"72\" y=\"60\" width=\"30\" height=\"50\" class=\"k1\"/><text x=\"87\" y=\"125\" text-anchor=\"middle\" class=\"ts\">2</text><rect x=\"114\" y=\"60\" width=\"30\" height=\"50\" class=\"fn\"/><rect x=\"114\" y=\"60\" width=\"30\" height=\"50\" class=\"k1\"/><text x=\"129\" y=\"125\" text-anchor=\"middle\" class=\"ts\">3</text><rect x=\"156\" y=\"60\" width=\"30\" height=\"50\" class=\"fn\"/><rect x=\"156\" y=\"60\" width=\"30\" height=\"50\" class=\"k1\"/><text x=\"171\" y=\"125\" text-anchor=\"middle\" class=\"ts\">4</text><rect x=\"198\" y=\"60\" width=\"30\" height=\"50\" class=\"fn\"/><rect x=\"198\" y=\"60\" width=\"30\" height=\"50\" class=\"k1\"/><text x=\"213\" y=\"125\" text-anchor=\"middle\" class=\"ts\">5</text><rect x=\"240\" y=\"60\" width=\"30\" height=\"50\" class=\"fn\"/><rect x=\"240\" y=\"60\" width=\"30\" height=\"50\" class=\"k1\"/><text x=\"255\" y=\"125\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"22\" y1=\"110\" x2=\"282\" y2=\"110\" class=\"k1\"/><polygon points=\"150,112 141,128 159,128\" class=\"dot\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" class=\"to\">balance point</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tn\">each 1/6</text></svg>",
      "cap": "Six equal bars balance at the middle, 3.5, between 3 and 4"
    },
    {
      "type": "predict",
      "q": "Two cards are drawn one after the other, without replacement. Predict, without a tree: what is the probability that the second card is an ace?",
      "hint": "If you do not look at the first card, is the second card any different from the first?",
      "answer": "It is $\\dfrac{1}{13}$, the same as for the first card. If you have not seen the first card, every card is equally likely to be in second place. The tree agrees: $\\dfrac{4}{52}\\cdot\\dfrac{3}{51} + \\dfrac{48}{52}\\cdot\\dfrac{4}{51} = \\dfrac{12 + 192}{2652} = \\dfrac{1}{13}$."
    }
  ],
  "worked": [
    {
      "title": "Which machine made the faulty bolt?",
      "level": "Board 5 marks",
      "q": "Machines A, B and C make 25%, 35% and 40% of the bolts in a factory. Of their output, 5%, 4% and 2% are defective. A bolt picked at random is defective. Find the probability that it was made by machine B.",
      "hard": "The data are given in the order \"cause, then result\", but the question goes backwards, from the result to the cause. Students often answer $P(\\text{defective}|B) = 0.04$ instead.",
      "steps": [
        {
          "move": "Read",
          "think": "Causes: the three machines. Result: defective. The result is known, and the question asks for one cause, so this is Bayes.",
          "write": "$E_1, E_2, E_3$: made by A, B, C. $D$: defective. Find $P(E_2|D)$."
        },
        {
          "move": "Picture",
          "think": "A tree: three first branches for the machines, then a \"defective\" branch from each.",
          "write": "$P(E_i)$: $0.25, 0.35, 0.40$. $P(D|E_i)$: $0.05, 0.04, 0.02$.",
          "fig": "<svg viewBox=\"0 0 300 190\"><circle cx=\"20\" cy=\"95\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"35\" class=\"k1\"/><text x=\"52\" y=\"60\" text-anchor=\"end\" class=\"ts\">0.25</text><text x=\"100\" y=\"39.5\" text-anchor=\"start\" class=\"tn\">A</text><line x1=\"122\" y1=\"35\" x2=\"182\" y2=\"21\" class=\"k1\"/><text x=\"152\" y=\"22\" text-anchor=\"middle\" class=\"ts\">0.05</text><text x=\"186\" y=\"25.5\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"122\" y1=\"35\" x2=\"182\" y2=\"49\" class=\"k1\"/><text x=\"186\" y=\"53.5\" text-anchor=\"start\" class=\"ts\">D′</text><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"95\" class=\"k1\"/><text x=\"60\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0.35</text><text x=\"100\" y=\"99.5\" text-anchor=\"start\" class=\"tn\">B</text><line x1=\"122\" y1=\"95\" x2=\"182\" y2=\"81\" class=\"k1\"/><text x=\"152\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0.04</text><text x=\"186\" y=\"85.5\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"122\" y1=\"95\" x2=\"182\" y2=\"109\" class=\"k1\"/><text x=\"186\" y=\"113.5\" text-anchor=\"start\" class=\"ts\">D′</text><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"155\" class=\"k1\"/><text x=\"52\" y=\"140\" text-anchor=\"end\" class=\"ts\">0.40</text><text x=\"100\" y=\"159.5\" text-anchor=\"start\" class=\"tn\">C</text><line x1=\"122\" y1=\"155\" x2=\"182\" y2=\"141\" class=\"k1\"/><text x=\"152\" y=\"142\" text-anchor=\"middle\" class=\"ts\">0.02</text><text x=\"186\" y=\"145.5\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"122\" y1=\"155\" x2=\"182\" y2=\"169\" class=\"k1\"/><text x=\"186\" y=\"173.5\" text-anchor=\"start\" class=\"ts\">D′</text></svg>",
          "cap": "Cause first, then result"
        },
        {
          "move": "Recall",
          "think": "Bayes: one branch divided by the sum of all branches that end in $D$.",
          "write": "$P(E_2|D) = \\dfrac{P(E_2)P(D|E_2)}{\\sum P(E_i)P(D|E_i)}$"
        },
        {
          "move": "Do",
          "think": "Multiply along each branch, then add for the theorem of total probability.",
          "write": "$P(D) = 0.0125 + 0.0140 + 0.0080 = 0.0345$",
          "fig": "<svg viewBox=\"0 0 300 190\"><circle cx=\"20\" cy=\"95\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"35\" class=\"k1\"/><text x=\"52\" y=\"60\" text-anchor=\"end\" class=\"ts\">0.25</text><text x=\"100\" y=\"39.5\" text-anchor=\"start\" class=\"tn\">A</text><line x1=\"122\" y1=\"35\" x2=\"182\" y2=\"21\" class=\"k1\"/><text x=\"152\" y=\"22\" text-anchor=\"middle\" class=\"ts\">0.05</text><text x=\"186\" y=\"25.5\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"122\" y1=\"35\" x2=\"182\" y2=\"49\" class=\"k1\"/><text x=\"186\" y=\"53.5\" text-anchor=\"start\" class=\"ts\">D′</text><text x=\"296\" y=\"26\" text-anchor=\"end\" class=\"to\">0.0125</text><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"95\" class=\"g w3\"/><text x=\"60\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0.35</text><text x=\"100\" y=\"99.5\" text-anchor=\"start\" class=\"tg\">B</text><line x1=\"122\" y1=\"95\" x2=\"182\" y2=\"81\" class=\"g w3\"/><text x=\"152\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0.04</text><text x=\"186\" y=\"85.5\" text-anchor=\"start\" class=\"tg\">D</text><line x1=\"122\" y1=\"95\" x2=\"182\" y2=\"109\" class=\"k1\"/><text x=\"186\" y=\"113.5\" text-anchor=\"start\" class=\"ts\">D′</text><text x=\"296\" y=\"86\" text-anchor=\"end\" class=\"tg\">0.0140</text><line x1=\"23\" y1=\"95\" x2=\"96\" y2=\"155\" class=\"k1\"/><text x=\"52\" y=\"140\" text-anchor=\"end\" class=\"ts\">0.40</text><text x=\"100\" y=\"159.5\" text-anchor=\"start\" class=\"tn\">C</text><line x1=\"122\" y1=\"155\" x2=\"182\" y2=\"141\" class=\"k1\"/><text x=\"152\" y=\"142\" text-anchor=\"middle\" class=\"ts\">0.02</text><text x=\"186\" y=\"145.5\" text-anchor=\"start\" class=\"tn\">D</text><line x1=\"122\" y1=\"155\" x2=\"182\" y2=\"169\" class=\"k1\"/><text x=\"186\" y=\"173.5\" text-anchor=\"start\" class=\"ts\">D′</text><text x=\"296\" y=\"146\" text-anchor=\"end\" class=\"to\">0.0080</text><text x=\"296\" y=\"186\" text-anchor=\"end\" class=\"tn\">total 0.0345</text></svg>",
          "cap": "Multiply along each branch to D, then add"
        },
        {
          "move": "Do",
          "think": "Divide the B branch by the total.",
          "write": "$P(E_2|D) = \\dfrac{0.0140}{0.0345} = \\dfrac{28}{69}$"
        },
        {
          "move": "Check",
          "think": "The three answers should add to 1: $\\dfrac{25}{69} + \\dfrac{28}{69} + \\dfrac{16}{69} = 1$. B makes 35% of the bolts but about 41% of the defective ones, which makes sense: its defect rate is above C's.",
          "write": "$P(E_2|D) = \\dfrac{28}{69} \\approx 0.41$ ✓",
          "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"15\" y=\"25\" width=\"94.2\" height=\"34\" class=\"fn\"/><rect x=\"15\" y=\"25\" width=\"94.2\" height=\"34\" class=\"k1\"/><rect x=\"109.2\" y=\"25\" width=\"105.5\" height=\"34\" class=\"fg\"/><rect x=\"109.2\" y=\"25\" width=\"105.5\" height=\"34\" class=\"k1\"/><rect x=\"214.7\" y=\"25\" width=\"60.3\" height=\"34\" class=\"fo\"/><rect x=\"214.7\" y=\"25\" width=\"60.3\" height=\"34\" class=\"k1\"/><text x=\"62.1\" y=\"47\" text-anchor=\"middle\" class=\"tn\">A 25/69</text><text x=\"162\" y=\"47\" text-anchor=\"middle\" class=\"tg\">B 28/69</text><text x=\"244.9\" y=\"47\" text-anchor=\"middle\" class=\"tn\">C 16/69</text><text x=\"145\" y=\"85\" text-anchor=\"middle\" class=\"ts\">25 + 28 + 16 = 69</text></svg>",
          "cap": "Shares of the defective bolts: the three parts make one whole"
        }
      ],
      "answer": "$P(\\text{made by B} \\mid \\text{defective}) = \\dfrac{28}{69} \\approx 0.41$.",
      "carry": "For a result-to-cause question, draw the tree from cause to result, multiply along each branch, add the branches that end in the result, and divide.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"10\" y=\"20\" width=\"85\" height=\"34\" rx=\"7\" class=\"fn\"/><text x=\"52.5\" y=\"41.5\" text-anchor=\"middle\" class=\"tn\">A: 25%</text><rect x=\"107\" y=\"20\" width=\"85\" height=\"34\" rx=\"7\" class=\"fn\"/><text x=\"149.5\" y=\"41.5\" text-anchor=\"middle\" class=\"tn\">B: 35%</text><rect x=\"204\" y=\"20\" width=\"85\" height=\"34\" rx=\"7\" class=\"fn\"/><text x=\"246.5\" y=\"41.5\" text-anchor=\"middle\" class=\"tn\">C: 40%</text><text x=\"52\" y=\"80\" text-anchor=\"middle\" class=\"to\">5% faulty</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"to\">4% faulty</text><text x=\"246\" y=\"80\" text-anchor=\"middle\" class=\"to\">2% faulty</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"ts\">a faulty bolt is found: which machine?</text></svg>",
      "cap": "Three machines, each with its own share of output and its own defect rate"
    },
    {
      "title": "Complements of independent events",
      "level": "Board 3 marks · proof",
      "q": "If $A$ and $B$ are independent events, prove that $A'$ and $B'$ are also independent. Hence, if $P(A) = 0.3$ and $P(B) = 0.4$, find the probability that neither happens and that at least one happens.",
      "hard": "There is no formula for $P(A' \\cap B')$ directly. You have to turn \"neither\" into \"not (at least one)\" before the independence of $A$ and $B$ can be used.",
      "steps": [
        {
          "move": "Recall",
          "think": "Independent means the product rule holds. To prove independence of $A'$ and $B'$, I must show the product rule for them.",
          "write": "Given: $P(A \\cap B) = P(A)P(B)$. To show: $P(A' \\cap B') = P(A')P(B')$."
        },
        {
          "move": "Picture",
          "think": "In a Venn diagram, $A' \\cap B'$ is the part outside both circles: the complement of $A \\cup B$.",
          "write": "$A' \\cap B' = (A \\cup B)'$ (De Morgan)",
          "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"15\" width=\"250\" height=\"120\" class=\"fo\"/><rect x=\"20\" y=\"15\" width=\"250\" height=\"120\" class=\"k1\"/><circle cx=\"115\" cy=\"78\" r=\"45\" class=\"fw\"/><circle cx=\"115\" cy=\"78\" r=\"45\" class=\"k\"/><circle cx=\"175\" cy=\"78\" r=\"45\" class=\"fw\"/><circle cx=\"175\" cy=\"78\" r=\"45\" class=\"k\"/><circle cx=\"115\" cy=\"78\" r=\"45\" class=\"k\"/><text x=\"92\" y=\"82\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"198\" y=\"82\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"250\" y=\"32\" text-anchor=\"end\" class=\"to\">A′ ∩ B′</text><text x=\"145\" y=\"152\" text-anchor=\"middle\" class=\"ts\">A′ ∩ B′ = (A ∪ B)′</text></svg>",
          "cap": "Neither A nor B: everything outside both circles"
        },
        {
          "move": "Do",
          "think": "Use the complement, then the addition theorem, then the independence of $A$ and $B$.",
          "write": "$P(A' \\cap B') = 1 - P(A \\cup B) = 1 - P(A) - P(B) + P(A)P(B)$"
        },
        {
          "move": "Reason",
          "think": "The right side factorises.",
          "write": "$= (1 - P(A))(1 - P(B)) = P(A')P(B')$, so $A'$ and $B'$ are independent."
        },
        {
          "move": "Do",
          "think": "Now use the result with numbers.",
          "write": "$P(\\text{neither}) = 0.7 \\times 0.6 = 0.42$; $P(\\text{at least one}) = 1 - 0.42 = 0.58$",
          "fig": "<svg viewBox=\"0 0 270 150\"><text x=\"115\" y=\"20\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"205\" y=\"20\" text-anchor=\"middle\" class=\"tn\">B′</text><text x=\"40\" y=\"54\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"40\" y=\"104\" text-anchor=\"middle\" class=\"tn\">A′</text><rect x=\"70\" y=\"30\" width=\"90\" height=\"45\" class=\"fw\"/><rect x=\"70\" y=\"30\" width=\"90\" height=\"45\" class=\"k1\"/><rect x=\"160\" y=\"30\" width=\"90\" height=\"45\" class=\"fw\"/><rect x=\"160\" y=\"30\" width=\"90\" height=\"45\" class=\"k1\"/><rect x=\"70\" y=\"75\" width=\"90\" height=\"45\" class=\"fw\"/><rect x=\"70\" y=\"75\" width=\"90\" height=\"45\" class=\"k1\"/><rect x=\"160\" y=\"75\" width=\"90\" height=\"45\" class=\"fg\"/><rect x=\"160\" y=\"75\" width=\"90\" height=\"45\" class=\"k1\"/><text x=\"115\" y=\"58\" text-anchor=\"middle\" class=\"tn\">0.12</text><text x=\"205\" y=\"58\" text-anchor=\"middle\" class=\"tn\">0.18</text><text x=\"115\" y=\"103\" text-anchor=\"middle\" class=\"tn\">0.28</text><text x=\"205\" y=\"103\" text-anchor=\"middle\" class=\"tg\">0.42</text><text x=\"160\" y=\"142\" text-anchor=\"middle\" class=\"ts\">the four add to 1</text></svg>",
          "cap": "All four parts, from P(A) = 0.3 and P(B) = 0.4"
        },
        {
          "move": "Check",
          "think": "Find $P(A \\cup B)$ the long way: $0.3 + 0.4 - 0.3 \\times 0.4 = 0.58$. The two methods agree.",
          "write": "$0.58$ ✓"
        }
      ],
      "answer": "$P(A' \\cap B') = P(A')P(B')$, so $A'$ and $B'$ are independent. With the numbers: neither $= 0.42$, at least one $= 0.58$.",
      "carry": "\"Neither\" is the complement of \"at least one\". With independent events, $P(\\text{at least one}) = 1 - P(A')P(B')$ is often the quickest route.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"20\" y=\"15\" width=\"250\" height=\"120\" class=\"fw\"/><rect x=\"20\" y=\"15\" width=\"250\" height=\"120\" class=\"k1\"/><circle cx=\"115\" cy=\"78\" r=\"45\" class=\"k\"/><circle cx=\"175\" cy=\"78\" r=\"45\" class=\"k\"/><text x=\"92.5\" y=\"27\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"197.5\" y=\"27\" text-anchor=\"middle\" class=\"tn\">B</text></svg>",
      "cap": "Two independent events A and B"
    },
    {
      "title": "Number of aces in two draws",
      "level": "Board 5 marks",
      "q": "Two cards are drawn one after the other, without replacement, from a well-shuffled pack of 52 cards. Let $X$ be the number of aces drawn. Find the probability distribution of $X$ and its mean.",
      "hard": "The value $X = 1$ can happen in two orders, ace then non-ace or non-ace then ace, and students often count only one. Without replacement, the second-stage probabilities also change.",
      "steps": [
        {
          "move": "Read",
          "think": "$X$ can be $0$, $1$ or $2$. Find the probability of each, then the mean.",
          "write": "$X \\in \\{0, 1, 2\\}$"
        },
        {
          "move": "Picture",
          "think": "A two-stage tree: ace or not on the first draw, then ace or not on the second, with 51 cards left.",
          "write": "First: $\\dfrac{4}{52}$, $\\dfrac{48}{52}$. Second: out of 51.",
          "fig": "<svg viewBox=\"0 0 300 180\"><circle cx=\"20\" cy=\"90\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"50\" class=\"k1\"/><text x=\"59.5\" y=\"64\" text-anchor=\"middle\" class=\"ts\">4/52</text><text x=\"100\" y=\"54.5\" text-anchor=\"start\" class=\"tn\">ace</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"30\" class=\"k1\"/><text x=\"175\" y=\"34\" text-anchor=\"middle\" class=\"ts\">3/51</text><text x=\"204\" y=\"34.5\" text-anchor=\"start\" class=\"tn\">ace</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"70\" class=\"k1\"/><text x=\"175\" y=\"74\" text-anchor=\"middle\" class=\"ts\">48/51</text><text x=\"204\" y=\"74.5\" text-anchor=\"start\" class=\"ts\">not</text><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"130\" class=\"k1\"/><text x=\"59.5\" y=\"124\" text-anchor=\"middle\" class=\"ts\">48/52</text><text x=\"100\" y=\"134.5\" text-anchor=\"start\" class=\"tn\">not</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"110\" class=\"k1\"/><text x=\"175\" y=\"114\" text-anchor=\"middle\" class=\"ts\">4/51</text><text x=\"204\" y=\"114.5\" text-anchor=\"start\" class=\"tn\">ace</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"150\" class=\"k1\"/><text x=\"175\" y=\"154\" text-anchor=\"middle\" class=\"ts\">47/51</text><text x=\"204\" y=\"154.5\" text-anchor=\"start\" class=\"ts\">not</text><text x=\"245\" y=\"34\" text-anchor=\"start\" class=\"to\">X = 2</text><text x=\"245\" y=\"74\" text-anchor=\"start\" class=\"to\">X = 1</text><text x=\"245\" y=\"114\" text-anchor=\"start\" class=\"to\">X = 1</text><text x=\"245\" y=\"154\" text-anchor=\"start\" class=\"to\">X = 0</text></svg>",
          "cap": "Ace or not, then ace or not with 51 cards left"
        },
        {
          "move": "Do",
          "think": "Multiply along each branch. For $X = 1$ add the two branches.",
          "write": "$P(0) = \\dfrac{48}{52}\\cdot\\dfrac{47}{51} = \\dfrac{188}{221}$, $P(1) = 2\\cdot\\dfrac{4}{52}\\cdot\\dfrac{48}{51} = \\dfrac{32}{221}$, $P(2) = \\dfrac{4}{52}\\cdot\\dfrac{3}{51} = \\dfrac{1}{221}$"
        },
        {
          "move": "Check",
          "think": "A probability distribution must add to 1.",
          "write": "$\\dfrac{188 + 32 + 1}{221} = 1$ ✓"
        },
        {
          "move": "Do",
          "think": "Mean: multiply each value by its probability and add.",
          "write": "$E(X) = 0 + 1\\cdot\\dfrac{32}{221} + 2\\cdot\\dfrac{1}{221} = \\dfrac{34}{221} = \\dfrac{2}{13}$"
        },
        {
          "move": "Check",
          "think": "Symmetry: each of the two cards is an ace with probability $\\dfrac{1}{13}$, so on average a pair has $\\dfrac{2}{13}$ aces. It matches.",
          "write": "$E(X) = \\dfrac{2}{13}$ ✓",
          "fig": "<svg viewBox=\"0 0 280 160\"><rect x=\"50\" y=\"26\" width=\"50\" height=\"94\" class=\"fn\"/><rect x=\"50\" y=\"26\" width=\"50\" height=\"94\" class=\"k1\"/><text x=\"75\" y=\"135\" text-anchor=\"middle\" class=\"ts\">X = 0</text><text x=\"75\" y=\"20\" text-anchor=\"middle\" class=\"tn\">188/221</text><rect x=\"130\" y=\"104\" width=\"50\" height=\"16\" class=\"fn\"/><rect x=\"130\" y=\"104\" width=\"50\" height=\"16\" class=\"k1\"/><text x=\"155\" y=\"135\" text-anchor=\"middle\" class=\"ts\">X = 1</text><text x=\"155\" y=\"98\" text-anchor=\"middle\" class=\"tn\">32/221</text><rect x=\"210\" y=\"117\" width=\"50\" height=\"3\" class=\"fn\"/><rect x=\"210\" y=\"117\" width=\"50\" height=\"3\" class=\"k1\"/><text x=\"235\" y=\"135\" text-anchor=\"middle\" class=\"ts\">X = 2</text><text x=\"235\" y=\"111\" text-anchor=\"middle\" class=\"tn\">1/221</text><line x1=\"42\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"k1\"/><text x=\"270\" y=\"30\" text-anchor=\"end\" class=\"tg\">mean 2/13</text></svg>",
          "cap": "The distribution is heavily on X = 0; the mean is small"
        }
      ],
      "answer": "$X$: $0, 1, 2$ with probabilities $\\dfrac{188}{221}, \\dfrac{32}{221}, \\dfrac{1}{221}$; mean $E(X) = \\dfrac{2}{13}$.",
      "carry": "List every value of the random variable, count every order that gives it, check that the probabilities add to 1, then find the mean.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"20\" y=\"20\" width=\"50\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"20\" y=\"20\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><rect x=\"24\" y=\"22\" width=\"50\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"24\" y=\"22\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><rect x=\"28\" y=\"24\" width=\"50\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"28\" y=\"24\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><rect x=\"32\" y=\"26\" width=\"50\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"32\" y=\"26\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><text x=\"57\" y=\"105\" text-anchor=\"middle\" class=\"ts\">52 cards</text><line x1=\"95\" y1=\"55\" x2=\"140\" y2=\"55\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"150\" y=\"20\" width=\"50\" height=\"70\" rx=\"4\" class=\"fw\"/><rect x=\"150\" y=\"20\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><text x=\"175\" y=\"62\" text-anchor=\"middle\" class=\"tn\">1st</text><rect x=\"220\" y=\"20\" width=\"50\" height=\"70\" rx=\"4\" class=\"fw\"/><rect x=\"220\" y=\"20\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><text x=\"245\" y=\"62\" text-anchor=\"middle\" class=\"tn\">2nd</text><text x=\"210\" y=\"105\" text-anchor=\"middle\" class=\"ts\">X = number of aces</text></svg>",
      "cap": "Two cards, one after the other, the first not put back"
    }
  ],
  "stuck": [
    {
      "move": "Draw a tree",
      "how": "Split the experiment into stages and write the probability on each branch. Multiply along a branch, add across branches.",
      "eg": "Bag chosen, then ball drawn: two stages. $P(\\text{red}) = \\dfrac{1}{2}\\cdot\\dfrac{3}{5} + \\dfrac{1}{2}\\cdot\\dfrac{1}{5} = \\dfrac{2}{5}$.",
      "fig": "<svg viewBox=\"0 0 300 180\"><circle cx=\"20\" cy=\"90\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"50\" class=\"k1\"/><text x=\"59.5\" y=\"64\" text-anchor=\"middle\" class=\"ts\">1/2</text><text x=\"100\" y=\"54.5\" text-anchor=\"start\" class=\"tn\">Bag I</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"30\" class=\"k1\"/><text x=\"175\" y=\"34\" text-anchor=\"middle\" class=\"ts\">3/5</text><text x=\"204\" y=\"34.5\" text-anchor=\"start\" class=\"tn\">red</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"70\" class=\"k1\"/><text x=\"175\" y=\"74\" text-anchor=\"middle\" class=\"ts\">2/5</text><text x=\"204\" y=\"74.5\" text-anchor=\"start\" class=\"ts\">black</text><text x=\"296\" y=\"34\" text-anchor=\"end\" class=\"to\">3/10</text><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"130\" class=\"k1\"/><text x=\"59.5\" y=\"124\" text-anchor=\"middle\" class=\"ts\">1/2</text><text x=\"100\" y=\"134.5\" text-anchor=\"start\" class=\"tn\">Bag II</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"110\" class=\"k1\"/><text x=\"175\" y=\"114\" text-anchor=\"middle\" class=\"ts\">1/5</text><text x=\"204\" y=\"114.5\" text-anchor=\"start\" class=\"tn\">red</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"150\" class=\"k1\"/><text x=\"175\" y=\"154\" text-anchor=\"middle\" class=\"ts\">4/5</text><text x=\"204\" y=\"154.5\" text-anchor=\"start\" class=\"ts\">black</text><text x=\"296\" y=\"114\" text-anchor=\"end\" class=\"to\">1/10</text><text x=\"296\" y=\"176\" text-anchor=\"end\" class=\"tn\">P(red) = 3/10 + 1/10</text></svg>",
      "cap": "Two stages, so two levels of branches"
    },
    {
      "move": "Make a table of outcomes",
      "how": "For two dice or two coins, list all equally likely outcomes in a grid and count.",
      "eg": "Two dice: given the sum is 8 (5 outcomes), the chance that both show 4 is $\\dfrac{1}{5}$.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"60\" y=\"12\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"60\" y=\"12\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"86\" y=\"12\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"86\" y=\"12\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"112\" y=\"12\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"112\" y=\"12\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"138\" y=\"12\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"138\" y=\"12\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"164\" y=\"12\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"164\" y=\"12\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"190\" y=\"12\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"190\" y=\"12\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"60\" y=\"34\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"60\" y=\"34\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"86\" y=\"34\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"86\" y=\"34\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"112\" y=\"34\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"112\" y=\"34\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"138\" y=\"34\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"138\" y=\"34\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"164\" y=\"34\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"164\" y=\"34\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"190\" y=\"34\" width=\"26\" height=\"22\" class=\"fo\"/><rect x=\"190\" y=\"34\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"60\" y=\"56\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"60\" y=\"56\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"86\" y=\"56\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"86\" y=\"56\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"112\" y=\"56\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"112\" y=\"56\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"138\" y=\"56\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"138\" y=\"56\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"164\" y=\"56\" width=\"26\" height=\"22\" class=\"fo\"/><rect x=\"164\" y=\"56\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"190\" y=\"56\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"190\" y=\"56\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"60\" y=\"78\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"60\" y=\"78\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"86\" y=\"78\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"86\" y=\"78\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"112\" y=\"78\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"112\" y=\"78\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"138\" y=\"78\" width=\"26\" height=\"22\" class=\"fg\"/><rect x=\"138\" y=\"78\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"164\" y=\"78\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"164\" y=\"78\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"190\" y=\"78\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"190\" y=\"78\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"60\" y=\"100\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"60\" y=\"100\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"86\" y=\"100\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"86\" y=\"100\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"112\" y=\"100\" width=\"26\" height=\"22\" class=\"fo\"/><rect x=\"112\" y=\"100\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"138\" y=\"100\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"138\" y=\"100\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"164\" y=\"100\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"164\" y=\"100\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"190\" y=\"100\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"190\" y=\"100\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"60\" y=\"122\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"60\" y=\"122\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"86\" y=\"122\" width=\"26\" height=\"22\" class=\"fo\"/><rect x=\"86\" y=\"122\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"112\" y=\"122\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"112\" y=\"122\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"138\" y=\"122\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"138\" y=\"122\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"164\" y=\"122\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"164\" y=\"122\" width=\"26\" height=\"22\" class=\"k1\"/><rect x=\"190\" y=\"122\" width=\"26\" height=\"22\" class=\"fw\"/><rect x=\"190\" y=\"122\" width=\"26\" height=\"22\" class=\"k1\"/><text x=\"73\" y=\"160\" text-anchor=\"middle\" class=\"ts\">1</text><text x=\"50\" y=\"27\" text-anchor=\"end\" class=\"ts\">1</text><text x=\"99\" y=\"160\" text-anchor=\"middle\" class=\"ts\">2</text><text x=\"50\" y=\"49\" text-anchor=\"end\" class=\"ts\">2</text><text x=\"125\" y=\"160\" text-anchor=\"middle\" class=\"ts\">3</text><text x=\"50\" y=\"71\" text-anchor=\"end\" class=\"ts\">3</text><text x=\"151\" y=\"160\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"50\" y=\"93\" text-anchor=\"end\" class=\"ts\">4</text><text x=\"177\" y=\"160\" text-anchor=\"middle\" class=\"ts\">5</text><text x=\"50\" y=\"115\" text-anchor=\"end\" class=\"ts\">5</text><text x=\"203\" y=\"160\" text-anchor=\"middle\" class=\"ts\">6</text><text x=\"50\" y=\"137\" text-anchor=\"end\" class=\"ts\">6</text><text x=\"222\" y=\"70\" text-anchor=\"start\" class=\"to\">5 cells</text><text x=\"222\" y=\"90\" text-anchor=\"start\" class=\"to\">sum 8</text></svg>",
      "cap": "Two dice: the shaded cells have sum 8; one of them is (4, 4)"
    },
    {
      "move": "Change the form: use the complement",
      "how": "\"At least one\" has many cases; \"none\" has one. Find that and subtract from 1.",
      "eg": "At least one six in four throws of a die: $1 - \\left(\\dfrac{5}{6}\\right)^4 = \\dfrac{671}{1296}$.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"20\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"fw\"/><rect x=\"20\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"39\" y=\"45\" text-anchor=\"middle\" class=\"tn\">5/6</text><rect x=\"70\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"fw\"/><rect x=\"70\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"89\" y=\"45\" text-anchor=\"middle\" class=\"tn\">5/6</text><rect x=\"120\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"fw\"/><rect x=\"120\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"139\" y=\"45\" text-anchor=\"middle\" class=\"tn\">5/6</text><rect x=\"170\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"fw\"/><rect x=\"170\" y=\"20\" width=\"38\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"189\" y=\"45\" text-anchor=\"middle\" class=\"tn\">5/6</text><text x=\"115\" y=\"80\" text-anchor=\"middle\" class=\"tn\">none: (5/6)⁴</text><text x=\"270\" y=\"80\" text-anchor=\"end\" class=\"tg\">at least one</text><text x=\"270\" y=\"100\" text-anchor=\"end\" class=\"tg\">= 1 − (5/6)⁴</text></svg>",
      "cap": "\"No six\" on every throw is one simple case"
    },
    {
      "move": "Try a concrete case: imagine 1000 people",
      "how": "Turn percentages into counts of people or items. Bayes becomes simple counting.",
      "eg": "2% ill, test finds 90%, false positive 5%: out of 1000, 18 true positives and 49 false ones, so $P(\\text{ill}|+) = \\dfrac{18}{67}$.",
      "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"110\" y=\"8\" width=\"80\" height=\"26\" rx=\"7\" class=\"fs\"/><text x=\"150\" y=\"25.5\" text-anchor=\"middle\" class=\"tn\">1000</text><line x1=\"140\" y1=\"34\" x2=\"70\" y2=\"58\" class=\"k1\"/><line x1=\"160\" y1=\"34\" x2=\"230\" y2=\"58\" class=\"k1\"/><rect x=\"30\" y=\"58\" width=\"80\" height=\"26\" rx=\"7\" class=\"fo\"/><text x=\"70\" y=\"75.5\" text-anchor=\"middle\" class=\"to\">20 ill</text><rect x=\"190\" y=\"58\" width=\"80\" height=\"26\" rx=\"7\" class=\"fn\"/><text x=\"230\" y=\"75.5\" text-anchor=\"middle\" class=\"tn\">980 well</text><line x1=\"70\" y1=\"84\" x2=\"70\" y2=\"110\" class=\"k1\"/><line x1=\"230\" y1=\"84\" x2=\"230\" y2=\"110\" class=\"k1\"/><rect x=\"25\" y=\"110\" width=\"90\" height=\"26\" rx=\"7\" class=\"fo\"/><text x=\"70\" y=\"127.5\" text-anchor=\"middle\" class=\"to\">18 test +</text><rect x=\"185\" y=\"110\" width=\"90\" height=\"26\" rx=\"7\" class=\"fn\"/><text x=\"230\" y=\"127.5\" text-anchor=\"middle\" class=\"tn\">49 test +</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"tn\">P(ill | +) = 18/(18 + 49) = 18/67</text></svg>",
      "cap": "Out of 1000 people: 20 ill, 980 well; count the positives"
    },
    {
      "move": "Use symmetry",
      "how": "If nothing tells two positions or two objects apart, they have the same probability.",
      "eg": "Without seeing the first card, the second card is an ace with probability $\\dfrac{1}{13}$, the same as the first.",
      "fig": "<svg viewBox=\"0 0 260 110\"><rect x=\"60\" y=\"15\" width=\"50\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"60\" y=\"15\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><rect x=\"150\" y=\"15\" width=\"50\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"150\" y=\"15\" width=\"50\" height=\"70\" rx=\"4\" class=\"k1\"/><text x=\"85\" y=\"56\" text-anchor=\"middle\" class=\"tn\">?</text><text x=\"175\" y=\"56\" text-anchor=\"middle\" class=\"tn\">?</text><text x=\"85\" y=\"103\" text-anchor=\"middle\" class=\"ts\">1st</text><text x=\"175\" y=\"103\" text-anchor=\"middle\" class=\"ts\">2nd</text></svg>",
      "cap": "Face down, the two cards look the same: each is an ace with chance 1/13"
    },
    {
      "move": "Check a special value",
      "how": "Put an extreme value into your formula and see if the answer is obviously right.",
      "eg": "In Bayes, if the test had no false positives, $P(+|\\text{healthy}) = 0$, the formula should give $P(\\text{ill}|+) = 1$. It does."
    }
  ],
  "checks": [
    "Every probability is between $0$ and $1$, and the branches from one point of a tree add to $1$.",
    "Read the question again: is it $P(A|B)$ or $P(B|A)$?",
    "Mutually exclusive is not the same as independent.",
    "In a probability distribution, the probabilities add to $1$ before you find the mean."
  ],
  "life": {
    "examples": [
      {
        "title": "A positive test result",
        "q": "A disease affects 2% of a population. A test detects it in 90% of those who have it, and gives a false positive for 5% of those who do not. A person tests positive. Find the probability that the person has the disease.",
        "life": "Screening tests for a disease are used on large groups of healthy people. Doctors know that when a disease is rare, many positive results are false alarms, so a positive screening test is followed by a second, more exact test.",
        "solve": "The real thing says: count the people. Out of 1000, 20 are ill and 18 of them test positive; 980 are well and 49 of them test positive. Prove it with Bayes: $P(\\text{ill}|+) = \\dfrac{0.02 \\times 0.9}{0.02 \\times 0.9 + 0.98 \\times 0.05} = \\dfrac{0.018}{0.067} = \\dfrac{18}{67} \\approx 0.27$. Fewer than a third of the positives are ill.",
        "cap": "Out of 1000 people tested, 67 test positive, but only 18 of them are ill",
        "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"20\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"31\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"42\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"53\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"64\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"75\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"86\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"97\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"108\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"119\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"130\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"141\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"152\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"163\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"174\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"185\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"196\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"207\" cy=\"20\" r=\"3\" class=\"pos\"/><circle cx=\"218\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"229\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"240\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"251\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"262\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"273\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"284\" cy=\"20\" r=\"3\" class=\"neg\"/><circle cx=\"20\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"31\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"42\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"53\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"64\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"75\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"86\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"97\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"108\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"119\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"130\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"141\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"152\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"163\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"174\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"185\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"196\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"207\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"218\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"229\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"240\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"251\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"262\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"273\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"284\" cy=\"32\" r=\"3\" class=\"neg\"/><circle cx=\"20\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"31\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"42\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"53\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"64\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"75\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"86\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"97\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"108\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"119\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"130\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"141\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"152\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"163\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"174\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"185\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"196\" cy=\"44\" r=\"3\" class=\"neg\"/><circle cx=\"30\" cy=\"80\" r=\"4\" class=\"pos\"/><text x=\"40\" y=\"85\" text-anchor=\"start\" class=\"tn\">18 ill and positive</text><circle cx=\"30\" cy=\"102\" r=\"4\" class=\"neg\"/><text x=\"40\" y=\"107\" text-anchor=\"start\" class=\"tn\">49 well but positive</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">all 67 positives</text></svg>"
      },
      {
        "title": "Backup power",
        "q": "On a given day the mains supply fails with probability $0.02$ and the backup generator fails with probability $0.1$, independently. Find the probability that there is power.",
        "life": "Hospitals, mobile towers and many housing societies keep a backup generator, so that power goes off only if both the mains and the backup fail at the same time.",
        "solve": "The real thing says: the lights go off only when both fail. Prove it: by independence, $P(\\text{both fail}) = 0.02 \\times 0.1 = 0.002$, so $P(\\text{power}) = 1 - 0.002 = 0.998 = \\dfrac{499}{500}$.",
        "cap": "Two supplies side by side: power is lost only if both fail",
        "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"20\" y1=\"70\" x2=\"60\" y2=\"70\" class=\"k1\"/><line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"110\" class=\"k1\"/><line x1=\"60\" y1=\"30\" x2=\"100\" y2=\"30\" class=\"k1\"/><line x1=\"60\" y1=\"110\" x2=\"100\" y2=\"110\" class=\"k1\"/><rect x=\"100\" y=\"15\" width=\"90\" height=\"30\" rx=\"7\" class=\"fn\"/><text x=\"145\" y=\"34.5\" text-anchor=\"middle\" class=\"tn\">mains</text><rect x=\"100\" y=\"95\" width=\"90\" height=\"30\" rx=\"7\" class=\"fn\"/><text x=\"145\" y=\"114.5\" text-anchor=\"middle\" class=\"tn\">generator</text><text x=\"145\" y=\"62\" text-anchor=\"middle\" class=\"ts\">fails 0.02</text><text x=\"145\" y=\"142\" text-anchor=\"middle\" class=\"ts\">fails 0.1</text><line x1=\"190\" y1=\"30\" x2=\"230\" y2=\"30\" class=\"k1\"/><line x1=\"190\" y1=\"110\" x2=\"230\" y2=\"110\" class=\"k1\"/><line x1=\"230\" y1=\"30\" x2=\"230\" y2=\"110\" class=\"k1\"/><line x1=\"230\" y1=\"70\" x2=\"250\" y2=\"70\" class=\"k1\"/><circle cx=\"262\" cy=\"70\" r=\"12\" class=\"fs\"/><circle cx=\"262\" cy=\"70\" r=\"12\" class=\"k\"/><text x=\"262\" y=\"100\" text-anchor=\"middle\" class=\"ts\">power</text></svg>"
      },
      {
        "title": "Late for school",
        "q": "A student goes to school by bus with probability $0.6$ and by auto with probability $0.4$. The bus is late with probability $0.2$, the auto with probability $0.05$. Find the probability that the student is late. If the student is late, find the probability that the student came by bus.",
        "life": "Commuters choose between ways of travel that differ in how often they are delayed; the total chance of being late mixes the two, weighted by how often each is used.",
        "solve": "The real thing says: most late days come from the bus, which is used more and is late more often. Prove it: $P(\\text{late}) = 0.6 \\times 0.2 + 0.4 \\times 0.05 = 0.12 + 0.02 = 0.14$, and $P(\\text{bus}|\\text{late}) = \\dfrac{0.12}{0.14} = \\dfrac{6}{7}$.",
        "cap": "Two ways to school, each with its own chance of being late",
        "fig": "<svg viewBox=\"0 0 300 180\"><circle cx=\"20\" cy=\"90\" r=\"3.5\" class=\"dot\"/><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"50\" class=\"k1\"/><text x=\"59.5\" y=\"64\" text-anchor=\"middle\" class=\"ts\">0.6</text><text x=\"100\" y=\"54.5\" text-anchor=\"start\" class=\"tn\">bus</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"30\" class=\"k1\"/><text x=\"175\" y=\"34\" text-anchor=\"middle\" class=\"ts\">0.2</text><text x=\"204\" y=\"34.5\" text-anchor=\"start\" class=\"tn\">late</text><line x1=\"150\" y1=\"50\" x2=\"200\" y2=\"70\" class=\"k1\"/><text x=\"175\" y=\"74\" text-anchor=\"middle\" class=\"ts\">0.8</text><text x=\"204\" y=\"74.5\" text-anchor=\"start\" class=\"ts\">on time</text><text x=\"296\" y=\"34\" text-anchor=\"end\" class=\"to\">0.12</text><line x1=\"23\" y1=\"90\" x2=\"96\" y2=\"130\" class=\"k1\"/><text x=\"59.5\" y=\"124\" text-anchor=\"middle\" class=\"ts\">0.4</text><text x=\"100\" y=\"134.5\" text-anchor=\"start\" class=\"tn\">auto</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"110\" class=\"k1\"/><text x=\"175\" y=\"114\" text-anchor=\"middle\" class=\"ts\">0.05</text><text x=\"204\" y=\"114.5\" text-anchor=\"start\" class=\"tn\">late</text><line x1=\"150\" y1=\"130\" x2=\"200\" y2=\"150\" class=\"k1\"/><text x=\"175\" y=\"154\" text-anchor=\"middle\" class=\"ts\">0.95</text><text x=\"204\" y=\"154.5\" text-anchor=\"start\" class=\"ts\">on time</text><text x=\"296\" y=\"114\" text-anchor=\"end\" class=\"to\">0.02</text><text x=\"296\" y=\"176\" text-anchor=\"end\" class=\"tn\">P(late) = 0.14</text></svg>"
      }
    ]
  }
};
