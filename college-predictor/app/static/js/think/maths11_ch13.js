/* Maths Studio (Class 11), Chapter 13 Statistics: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch13",
  "model": {
    "name": "Centre first, then how far",
    "idea": "Every measure of dispersion answers one question: on average, how far are the observations from a centre? Pick the centre (mean or median), find each deviation, make the deviations positive (absolute value for mean deviation, square for variance), and average them. Standard deviation is the square root of variance, so it comes back to the units of the data.",
    "steps": [
      {
        "k": "Pick the centre",
        "ask": "Does the question want deviations about the mean $\\bar{x}$ or about the median $M$?",
        "tip": "Mean deviation can be about either; variance and standard deviation are always about the mean. For grouped data, use class mid-points $x_i$ and $N = \\sum f_i$."
      },
      {
        "k": "Find the deviations",
        "ask": "Have I written $x_i - \\bar{x}$ (or $x_i - M$) for every observation or every class?",
        "tip": "About the mean, the signed deviations always add to $0$: $\\sum (x_i - \\bar{x}) = 0$. That is a quick check on $\\bar{x}$."
      },
      {
        "k": "Make them positive",
        "ask": "Absolute values $|x_i - \\bar{x}|$ for mean deviation, or squares $(x_i - \\bar{x})^2$ for variance?",
        "tip": "Never average the signed deviations: they cancel and give $0$ for every data set."
      },
      {
        "k": "Average and take the root",
        "ask": "Did I divide by $n$ (or $N$), and take the square root for SD?",
        "tip": "$\\sigma^2 = \\frac{1}{N}\\sum f_i (x_i - \\bar{x})^2$ and $\\sigma = \\sqrt{\\sigma^2}$. Both are never negative."
      },
      {
        "k": "Make the arithmetic small",
        "ask": "Are the mid-points large or equally spaced, so a step deviation $y_i = \\frac{x_i - A}{h}$ helps?",
        "tip": "Shifting by $A$ changes nothing; dividing by $h$ divides SD by $h$. So $\\bar{x} = A + h\\bar{y}$ and $\\sigma_x^2 = h^2 \\sigma_y^2$."
      },
      {
        "k": "Check it",
        "ask": "Is SD in the units of the data, and no bigger than half the range?",
        "tip": "Also MD about the median $\\le$ MD about the mean $\\le$ SD for any data. A result outside these limits means an arithmetic slip."
      }
    ],
    "cues": [
      [
        "mean deviation about the median",
        "arrange the data, find $M$, then average $|x_i - M|$; for grouped data use mid-points and the median class"
      ],
      [
        "variance of raw data with awkward numbers",
        "shortcut $\\sigma^2 = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$, or subtract a convenient $A$ first"
      ],
      [
        "a frequency table with equal class widths",
        "step deviation $y_i = \\frac{x_i - A}{h}$ and $\\sigma^2 = h^2\\left[\\frac{\\sum f_i y_i^2}{N} - \\left(\\frac{\\sum f_i y_i}{N}\\right)^2\\right]$"
      ],
      [
        "an observation was read wrongly",
        "rebuild $\\sum x_i = n\\bar{x}$ and $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$, swap the wrong value for the right one, recompute"
      ],
      [
        "every value is shifted or scaled",
        "adding $c$ changes the mean only; multiplying by $k$ multiplies SD by $|k|$ and variance by $k^2$"
      ],
      [
        "which group is more spread out",
        "with the same mean and units, the larger SD is more spread; never decide from the mean alone"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"24\" y1=\"120\" x2=\"278\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"116\" x2=\"30\" y2=\"124\" class=\"k1\"/><text x=\"30\" y=\"136\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"110\" y1=\"116\" x2=\"110\" y2=\"124\" class=\"k1\"/><text x=\"110\" y=\"136\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"190\" y1=\"116\" x2=\"190\" y2=\"124\" class=\"k1\"/><text x=\"190\" y=\"136\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"270\" y1=\"116\" x2=\"270\" y2=\"124\" class=\"k1\"/><text x=\"270\" y=\"136\" text-anchor=\"middle\" class=\"ts\">15</text><circle cx=\"78\" cy=\"113\" r=\"4.5\" class=\"dot\"/><circle cx=\"110\" cy=\"113\" r=\"4.5\" class=\"dot\"/><circle cx=\"126\" cy=\"113\" r=\"4.5\" class=\"dot\"/><circle cx=\"158\" cy=\"113\" r=\"4.5\" class=\"dot\"/><circle cx=\"238\" cy=\"113\" r=\"4.5\" class=\"dot\"/><line x1=\"142\" y1=\"30\" x2=\"142\" y2=\"124\" class=\"m d\"/><text x=\"142\" y=\"22\" text-anchor=\"middle\" class=\"tn\">centre x̄ = 7</text><line x1=\"142\" y1=\"60\" x2=\"78\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"64\" text-anchor=\"end\" class=\"to\">4</text><line x1=\"142\" y1=\"80\" x2=\"110\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"102\" y=\"84\" text-anchor=\"end\" class=\"to\">2</text><line x1=\"142\" y1=\"98\" x2=\"126\" y2=\"98\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"118\" y=\"102\" text-anchor=\"end\" class=\"to\">1</text><line x1=\"142\" y1=\"98\" x2=\"158\" y2=\"98\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"166\" y=\"102\" text-anchor=\"start\" class=\"to\">1</text><line x1=\"142\" y1=\"60\" x2=\"238\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"246\" y=\"64\" text-anchor=\"start\" class=\"to\">6</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"t\">how far: |x − x̄| or (x − x̄)², then average</text></svg>",
    "cap": "Distances from the centre, made positive, then averaged"
  },
  "critical": [
    {
      "type": "why",
      "q": "For the data $2, 4, 6, 8, 10$, a student tries to measure spread by averaging $x_i - \\bar{x}$ and gets $0$. Why does this happen, and why does it happen for every data set?",
      "hint": "Add up the deviations above the mean and those below it. What is $\\sum x_i - n\\bar{x}$?",
      "answer": "Here $\\bar{x} = 6$ and the deviations are $-4, -2, 0, 2, 4$, which cancel. In general $\\sum (x_i - \\bar{x}) = \\sum x_i - n\\bar{x} = 0$, because $\\bar{x} = \\frac{\\sum x_i}{n}$. So the signs must be removed first, by absolute values (mean deviation) or by squaring (variance).",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"24\" y1=\"100\" x2=\"268\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"96\" x2=\"30\" y2=\"104\" class=\"k1\"/><text x=\"30\" y=\"116\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"68.3\" y1=\"96\" x2=\"68.3\" y2=\"104\" class=\"k1\"/><text x=\"68.3\" y=\"116\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"106.7\" y1=\"96\" x2=\"106.7\" y2=\"104\" class=\"k1\"/><text x=\"106.7\" y=\"116\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"145\" y1=\"96\" x2=\"145\" y2=\"104\" class=\"k1\"/><text x=\"145\" y=\"116\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"183.3\" y1=\"96\" x2=\"183.3\" y2=\"104\" class=\"k1\"/><text x=\"183.3\" y=\"116\" text-anchor=\"middle\" class=\"ts\">8</text><line x1=\"221.7\" y1=\"96\" x2=\"221.7\" y2=\"104\" class=\"k1\"/><text x=\"221.7\" y=\"116\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"260\" y1=\"96\" x2=\"260\" y2=\"104\" class=\"k1\"/><text x=\"260\" y=\"116\" text-anchor=\"middle\" class=\"ts\">12</text><circle cx=\"68.3\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"106.7\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"145\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"183.3\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"221.7\" cy=\"93\" r=\"4.5\" class=\"dot\"/><line x1=\"145\" y1=\"30\" x2=\"145\" y2=\"104\" class=\"m d\"/><text x=\"145\" y=\"24\" text-anchor=\"middle\" class=\"tn\">x̄ = 6</text><line x1=\"145\" y1=\"52\" x2=\"68.3\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"60.3\" y=\"56\" text-anchor=\"end\" class=\"to\">−4</text><line x1=\"145\" y1=\"72\" x2=\"106.7\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"98.7\" y=\"76\" text-anchor=\"end\" class=\"to\">−2</text><line x1=\"145\" y1=\"72\" x2=\"183.3\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"191.3\" y=\"76\" text-anchor=\"start\" class=\"to\">+2</text><line x1=\"145\" y1=\"52\" x2=\"221.7\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"229.7\" y=\"56\" text-anchor=\"start\" class=\"to\">+4</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"t\">Add the signed deviations: total?</text></svg>",
      "cap": "Signed deviations from the mean of 2, 4, 6, 8, 10"
    },
    {
      "type": "predict",
      "q": "A teacher adds $5$ grace marks to every student's score. Later she doubles every score. Predict what each step does to the mean, the range, the SD and the variance.",
      "hint": "Does adding $5$ to everybody move anybody closer to or further from the others? What does doubling do to every gap?",
      "answer": "Adding $5$ raises the mean by $5$ but leaves every gap, so the range, SD and variance are unchanged. Doubling doubles the mean, the range and the SD, and multiplies the variance by $2^2 = 4$, because variance is built from squared deviations.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"8\" y=\"30\" width=\"78\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"8\" y=\"30\" width=\"78\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"47\" y=\"50\" text-anchor=\"middle\" class=\"tn\">scores</text><text x=\"47\" y=\"66\" text-anchor=\"middle\" class=\"ts\">x</text><line x1=\"88\" y1=\"53\" x2=\"104\" y2=\"53\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"106\" y=\"30\" width=\"78\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"106\" y=\"30\" width=\"78\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"50\" text-anchor=\"middle\" class=\"to\">add 5</text><text x=\"145\" y=\"66\" text-anchor=\"middle\" class=\"ts\">x + 5</text><line x1=\"186\" y1=\"53\" x2=\"202\" y2=\"53\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"204\" y=\"30\" width=\"78\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"204\" y=\"30\" width=\"78\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"243\" y=\"50\" text-anchor=\"middle\" class=\"to\">double</text><text x=\"243\" y=\"66\" text-anchor=\"middle\" class=\"ts\">2(x + 5)</text><text x=\"145\" y=\"110\" text-anchor=\"middle\" class=\"tn\">mean?   range?   SD?   variance?</text></svg>",
      "cap": "Two changes, one after the other"
    },
    {
      "type": "whatif",
      "q": "Nine observations are entered, and the largest, $59$, is typed as $95$. Which of these change, and by how much: the mean, the median, the range, the mean deviation about the median?",
      "hint": "Does the middle value move? Exactly one observation changed, by how much?",
      "answer": "The value grows by $36$, so the mean rises by $\\frac{36}{9} = 4$ and the range rises by $36$. The largest stays the largest, so the median does not move. Only that one deviation from the median changes, by $36$, so the mean deviation about the median rises by $\\frac{36}{9} = 4$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"14\" y1=\"110\" x2=\"278\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"106\" x2=\"20\" y2=\"114\" class=\"k1\"/><text x=\"20\" y=\"126\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"70\" y1=\"106\" x2=\"70\" y2=\"114\" class=\"k1\"/><text x=\"70\" y=\"126\" text-anchor=\"middle\" class=\"ts\">20</text><line x1=\"120\" y1=\"106\" x2=\"120\" y2=\"114\" class=\"k1\"/><text x=\"120\" y=\"126\" text-anchor=\"middle\" class=\"ts\">40</text><line x1=\"170\" y1=\"106\" x2=\"170\" y2=\"114\" class=\"k1\"/><text x=\"170\" y=\"126\" text-anchor=\"middle\" class=\"ts\">60</text><line x1=\"220\" y1=\"106\" x2=\"220\" y2=\"114\" class=\"k1\"/><text x=\"220\" y=\"126\" text-anchor=\"middle\" class=\"ts\">80</text><line x1=\"270\" y1=\"106\" x2=\"270\" y2=\"114\" class=\"k1\"/><text x=\"270\" y=\"126\" text-anchor=\"middle\" class=\"ts\">100</text><circle cx=\"50\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"65\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"82.5\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"95\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"105\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"120\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"137.5\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"150\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"167.5\" cy=\"103\" r=\"4.5\" class=\"ink\"/><circle cx=\"257.5\" cy=\"103\" r=\"4.5\" class=\"fw\"/><circle cx=\"257.5\" cy=\"103\" r=\"4.5\" class=\"a d\"/><path d=\"M167.5 94 C197.5 64.7 227.5 64.7 257.5 94\" class=\"a d\" marker-end=\"url(#ao)\"/><text x=\"212.5\" y=\"52\" text-anchor=\"middle\" class=\"to\">typed as 95</text><text x=\"167.5\" y=\"140\" text-anchor=\"middle\" class=\"tn\">59</text></svg>",
      "cap": "The largest value, 59, entered as 95"
    },
    {
      "type": "flaw",
      "q": "Using $y_i = \\frac{x_i - 50}{5}$, a student finds $\\sigma_y^2 = 2.5$ and writes $\\sigma_x^2 = 5 \\times 2.5 = 12.5$. Find the flaw and the correct variance.",
      "hint": "If $x = 50 + 5y$, by what factor does each deviation from the mean change? And each squared deviation?",
      "answer": "Each deviation $x_i - \\bar{x}$ is $5$ times $y_i - \\bar{y}$, so each squared deviation is $25$ times as big. Hence $\\sigma_x^2 = 5^2 \\times 2.5 = 62.5$ and $\\sigma_x = 5\\sqrt{2.5} \\approx 7.91$. The factor $h$ multiplies the SD, $h^2$ multiplies the variance."
    },
    {
      "type": "compare",
      "q": "For the data $2, 3, 5, 10, 30$, compare the mean deviation about the mean with the mean deviation about the median. Which is smaller, and is that always so?",
      "hint": "Find $\\bar{x}$ and $M$ first. Then think: if you move the centre a little to the left of the median, how many distances grow and how many shrink?",
      "answer": "$\\bar{x} = 10$ gives MD $= \\frac{8 + 7 + 5 + 0 + 20}{5} = 8$; $M = 5$ gives MD $= \\frac{3 + 2 + 0 + 5 + 25}{5} = 7$. About the median it is smaller, and always will be: the sum $\\sum |x_i - a|$ is least when $a$ is the median, because moving away from it makes more distances grow than shrink.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"19\" y1=\"100\" x2=\"273\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"25\" y1=\"96\" x2=\"25\" y2=\"104\" class=\"k1\"/><text x=\"25\" y=\"116\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"100\" y1=\"96\" x2=\"100\" y2=\"104\" class=\"k1\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"175\" y1=\"96\" x2=\"175\" y2=\"104\" class=\"k1\"/><text x=\"175\" y=\"116\" text-anchor=\"middle\" class=\"ts\">20</text><line x1=\"250\" y1=\"96\" x2=\"250\" y2=\"104\" class=\"k1\"/><text x=\"250\" y=\"116\" text-anchor=\"middle\" class=\"ts\">30</text><circle cx=\"40\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"47.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"62.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"100\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"250\" cy=\"93\" r=\"4.5\" class=\"dot\"/><line x1=\"100\" y1=\"52\" x2=\"100\" y2=\"104\" class=\"a d\"/><text x=\"100\" y=\"46\" text-anchor=\"middle\" class=\"to\">mean 10</text><line x1=\"62.5\" y1=\"34\" x2=\"62.5\" y2=\"104\" class=\"g d\"/><text x=\"62.5\" y=\"26\" text-anchor=\"middle\" class=\"tg\">median 5</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"t\">Which centre gives smaller distances?</text></svg>",
      "cap": "The data 2, 3, 5, 10, 30 with both centres"
    },
    {
      "type": "real",
      "q": "Two machines fill $500$ g packets of rice. Both give a mean of $500$ g. Machine A has SD $2$ g and machine B has SD $10$ g. Which would a factory choose, and why is the mean not enough?",
      "hint": "Picture packets from B: how many are well under $500$ g, and how many well over?",
      "answer": "Machine A. With the same mean, B has packets spread much further from $500$ g: some are clearly under-weight, which breaks packaging rules and annoys customers, and others are over-weight, which gives rice away. The mean hides this; the SD shows it.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"10\" y=\"12\" width=\"128\" height=\"50\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"12\" width=\"128\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"74\" y=\"34\" text-anchor=\"middle\" class=\"tn\">Machine A</text><text x=\"74\" y=\"50\" text-anchor=\"middle\" class=\"ts\">mean 500 g, SD 2 g</text><rect x=\"152\" y=\"12\" width=\"128\" height=\"50\" rx=\"8\" class=\"fo\"/><rect x=\"152\" y=\"12\" width=\"128\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"216\" y=\"34\" text-anchor=\"middle\" class=\"to\">Machine B</text><text x=\"216\" y=\"50\" text-anchor=\"middle\" class=\"ts\">mean 500 g, SD 10 g</text><line x1=\"34\" y1=\"130\" x2=\"258\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"126\" x2=\"40\" y2=\"134\" class=\"k1\"/><text x=\"40\" y=\"146\" text-anchor=\"middle\" class=\"ts\">470</text><line x1=\"145\" y1=\"126\" x2=\"145\" y2=\"134\" class=\"k1\"/><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"ts\">500</text><line x1=\"250\" y1=\"126\" x2=\"250\" y2=\"134\" class=\"k1\"/><text x=\"250\" y=\"146\" text-anchor=\"middle\" class=\"ts\">530</text><line x1=\"145\" y1=\"80\" x2=\"145\" y2=\"134\" class=\"m d\"/><text x=\"149\" y=\"78\" text-anchor=\"start\" class=\"ts\">target 500 g</text><text x=\"20\" y=\"99\" text-anchor=\"start\" class=\"tn\">A</text><circle cx=\"134.5\" cy=\"95\" r=\"3.5\" class=\"ink\"/><circle cx=\"138\" cy=\"95\" r=\"3.5\" class=\"ink\"/><circle cx=\"141.5\" cy=\"95\" r=\"3.5\" class=\"ink\"/><circle cx=\"148.5\" cy=\"95\" r=\"3.5\" class=\"ink\"/><circle cx=\"152\" cy=\"95\" r=\"3.5\" class=\"ink\"/><circle cx=\"155.5\" cy=\"95\" r=\"3.5\" class=\"ink\"/><text x=\"20\" y=\"121\" text-anchor=\"start\" class=\"to\">B</text><circle cx=\"85.5\" cy=\"117\" r=\"3.5\" class=\"dot\"/><circle cx=\"103\" cy=\"117\" r=\"3.5\" class=\"dot\"/><circle cx=\"124\" cy=\"117\" r=\"3.5\" class=\"dot\"/><circle cx=\"166\" cy=\"117\" r=\"3.5\" class=\"dot\"/><circle cx=\"187\" cy=\"117\" r=\"3.5\" class=\"dot\"/><circle cx=\"204.5\" cy=\"117\" r=\"3.5\" class=\"dot\"/></svg>",
      "cap": "Same mean, different SD"
    },
    {
      "type": "predict",
      "q": "Without full working, rank the variances of three data sets: $1, 2, \\dots, 10$; $101, 102, \\dots, 110$; and $2, 4, \\dots, 20$.",
      "hint": "How is the second set made from the first? How is the third made from the first?",
      "answer": "The second is the first shifted by $100$, so its variance is the same. The third is the first times $2$, so its variance is $4$ times as big. Working gives $8.25$, $8.25$ and $33$, so the first two tie and the third is the largest.",
      "fig": "<svg viewBox=\"0 0 290 175\"><text x=\"10\" y=\"37\" text-anchor=\"start\" class=\"tn\">set 1</text><line x1=\"54\" y1=\"40\" x2=\"278\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"36\" x2=\"70\" y2=\"44\" class=\"k1\"/><text x=\"70\" y=\"56\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"160\" y1=\"36\" x2=\"160\" y2=\"44\" class=\"k1\"/><text x=\"160\" y=\"56\" text-anchor=\"middle\" class=\"ts\">10</text><circle cx=\"70\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"80\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"90\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"100\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"110\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"120\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"130\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"140\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"150\" cy=\"33\" r=\"3.5\" class=\"dot\"/><circle cx=\"160\" cy=\"33\" r=\"3.5\" class=\"dot\"/><text x=\"10\" y=\"92\" text-anchor=\"start\" class=\"tn\">set 2</text><line x1=\"54\" y1=\"95\" x2=\"278\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"91\" x2=\"70\" y2=\"99\" class=\"k1\"/><text x=\"70\" y=\"111\" text-anchor=\"middle\" class=\"ts\">101</text><line x1=\"160\" y1=\"91\" x2=\"160\" y2=\"99\" class=\"k1\"/><text x=\"160\" y=\"111\" text-anchor=\"middle\" class=\"ts\">110</text><circle cx=\"70\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"80\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"90\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"100\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"110\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"120\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"130\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"140\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"150\" cy=\"88\" r=\"3.5\" class=\"dot\"/><circle cx=\"160\" cy=\"88\" r=\"3.5\" class=\"dot\"/><text x=\"10\" y=\"147\" text-anchor=\"start\" class=\"tn\">set 3</text><line x1=\"54\" y1=\"150\" x2=\"278\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"146\" x2=\"80\" y2=\"154\" class=\"k1\"/><text x=\"80\" y=\"166\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"260\" y1=\"146\" x2=\"260\" y2=\"154\" class=\"k1\"/><text x=\"260\" y=\"166\" text-anchor=\"middle\" class=\"ts\">20</text><circle cx=\"80\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"100\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"120\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"140\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"160\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"180\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"200\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"220\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"240\" cy=\"143\" r=\"3.5\" class=\"dot\"/><circle cx=\"260\" cy=\"143\" r=\"3.5\" class=\"dot\"/></svg>",
      "cap": "Three data sets drawn to the same scale"
    },
    {
      "type": "why",
      "q": "Heights of students are measured in cm and the variance comes out as $36$. Why do reports usually give the standard deviation, $6$ cm, rather than the variance?",
      "hint": "What are the units of $(x_i - \\bar{x})^2$ when $x$ is in cm?",
      "answer": "Variance averages squared deviations, so its unit is $\\text{cm}^2$, which cannot be set beside the heights or the mean. Taking the square root gives SD in cm, the same unit as the data, so a statement like most heights lie within about $6$ cm of the mean makes sense."
    }
  ],
  "worked": [
    {
      "title": "Mean and SD of a grouped distribution by step deviation",
      "level": "Board 5 marks",
      "q": "Find the mean, variance and standard deviation: classes $0\\text{-}10$, $10\\text{-}20$, $20\\text{-}30$, $30\\text{-}40$, $40\\text{-}50$ with frequencies $5, 8, 15, 16, 6$.",
      "hard": "The direct method needs awkward squares such as $(45 - 27)^2 = 324$, each multiplied by a frequency, and in the short method students often forget to multiply the variance by $h^2$.",
      "steps": [
        {
          "move": "Read",
          "think": "Grouped data with equal widths $10$. Use mid-points $5, 15, 25, 35, 45$ and $N = 5 + 8 + 15 + 16 + 6 = 50$.",
          "write": "$x_i = 5, 15, 25, 35, 45$; $N = 50$."
        },
        {
          "move": "Picture",
          "think": "A histogram leans to the right: most frequencies sit in $20\\text{-}40$, so the mean should be a little above $25$ and the SD around $10$.",
          "write": "Expect $\\bar{x}$ just above $25$."
        },
        {
          "move": "Recall",
          "think": "With $x = A + hy$: $\\bar{x} = A + h\\bar{y}$ and $\\sigma_x^2 = h^2\\sigma_y^2$.",
          "write": "$\\sigma^2 = h^2\\left[\\frac{\\sum f y^2}{N} - \\left(\\frac{\\sum f y}{N}\\right)^2\\right]$"
        },
        {
          "move": "Plan",
          "think": "Take the middle mid-point $A = 25$ and $h = 10$, so $y_i = \\frac{x_i - 25}{10}$ are small whole numbers.",
          "write": "$y_i = -2, -1, 0, 1, 2$",
          "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"24\" y1=\"60\" x2=\"278\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">y = (x − 25) ÷ 10</text><line x1=\"54\" y1=\"56\" x2=\"54\" y2=\"64\" class=\"k1\"/><text x=\"54\" y=\"50\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"54\" y=\"88\" text-anchor=\"middle\" class=\"to\">−2</text><line x1=\"102\" y1=\"56\" x2=\"102\" y2=\"64\" class=\"k1\"/><text x=\"102\" y=\"50\" text-anchor=\"middle\" class=\"t\">15</text><text x=\"102\" y=\"88\" text-anchor=\"middle\" class=\"to\">−1</text><line x1=\"150\" y1=\"56\" x2=\"150\" y2=\"64\" class=\"k1\"/><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"t\">25</text><text x=\"150\" y=\"88\" text-anchor=\"middle\" class=\"to\">0</text><line x1=\"198\" y1=\"56\" x2=\"198\" y2=\"64\" class=\"k1\"/><text x=\"198\" y=\"50\" text-anchor=\"middle\" class=\"t\">35</text><text x=\"198\" y=\"88\" text-anchor=\"middle\" class=\"to\">1</text><line x1=\"246\" y1=\"56\" x2=\"246\" y2=\"64\" class=\"k1\"/><text x=\"246\" y=\"50\" text-anchor=\"middle\" class=\"t\">45</text><text x=\"246\" y=\"88\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"14\" y=\"54\" text-anchor=\"start\" class=\"tn\">x</text><text x=\"14\" y=\"92\" text-anchor=\"start\" class=\"to\">y</text></svg>",
          "cap": "Mid-points become small whole numbers"
        },
        {
          "move": "Do",
          "think": "Columns $fy$: $-10, -8, 0, 16, 12$; columns $fy^2$: $20, 8, 0, 16, 24$.",
          "write": "$\\sum fy = 10$, $\\sum fy^2 = 68$",
          "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"35\" y=\"8\" width=\"220\" height=\"21\" class=\"fn\"/><rect x=\"35\" y=\"8\" width=\"220\" height=\"147\" class=\"k1\"/><rect x=\"86\" y=\"135\" width=\"48\" height=\"19\" class=\"fg\"/><rect x=\"136\" y=\"135\" width=\"58\" height=\"19\" class=\"fg\"/><rect x=\"196\" y=\"135\" width=\"58\" height=\"19\" class=\"fg\"/><line x1=\"35\" y1=\"29\" x2=\"255\" y2=\"29\" class=\"m\"/><line x1=\"35\" y1=\"50\" x2=\"255\" y2=\"50\" class=\"m\"/><line x1=\"35\" y1=\"71\" x2=\"255\" y2=\"71\" class=\"m\"/><line x1=\"35\" y1=\"92\" x2=\"255\" y2=\"92\" class=\"m\"/><line x1=\"35\" y1=\"113\" x2=\"255\" y2=\"113\" class=\"m\"/><line x1=\"35\" y1=\"134\" x2=\"255\" y2=\"134\" class=\"m\"/><line x1=\"85\" y1=\"8\" x2=\"85\" y2=\"155\" class=\"m\"/><line x1=\"135\" y1=\"8\" x2=\"135\" y2=\"155\" class=\"m\"/><line x1=\"195\" y1=\"8\" x2=\"195\" y2=\"155\" class=\"m\"/><text x=\"60\" y=\"22.5\" text-anchor=\"middle\" class=\"tn\">y</text><text x=\"110\" y=\"22.5\" text-anchor=\"middle\" class=\"tn\">f</text><text x=\"165\" y=\"22.5\" text-anchor=\"middle\" class=\"tn\">fy</text><text x=\"225\" y=\"22.5\" text-anchor=\"middle\" class=\"tn\">fy²</text><text x=\"60\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"110\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"165\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">−10</text><text x=\"225\" y=\"43.5\" text-anchor=\"middle\" class=\"t\">20</text><text x=\"60\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"110\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">8</text><text x=\"165\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">−8</text><text x=\"225\" y=\"64.5\" text-anchor=\"middle\" class=\"t\">8</text><text x=\"60\" y=\"85.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"110\" y=\"85.5\" text-anchor=\"middle\" class=\"t\">15</text><text x=\"165\" y=\"85.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"225\" y=\"85.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"60\" y=\"106.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"110\" y=\"106.5\" text-anchor=\"middle\" class=\"t\">16</text><text x=\"165\" y=\"106.5\" text-anchor=\"middle\" class=\"t\">16</text><text x=\"225\" y=\"106.5\" text-anchor=\"middle\" class=\"t\">16</text><text x=\"60\" y=\"127.5\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"110\" y=\"127.5\" text-anchor=\"middle\" class=\"t\">6</text><text x=\"165\" y=\"127.5\" text-anchor=\"middle\" class=\"t\">12</text><text x=\"225\" y=\"127.5\" text-anchor=\"middle\" class=\"t\">24</text><text x=\"60\" y=\"148.5\" text-anchor=\"middle\" class=\"ts\">total</text><text x=\"110\" y=\"148.5\" text-anchor=\"middle\" class=\"tg\">50</text><text x=\"165\" y=\"148.5\" text-anchor=\"middle\" class=\"tg\">10</text><text x=\"225\" y=\"148.5\" text-anchor=\"middle\" class=\"tg\">68</text></svg>",
          "cap": "The table and its totals"
        },
        {
          "move": "Do",
          "think": "$\\bar{x} = 25 + 10 \\times \\frac{10}{50} = 27$. $\\sigma^2 = 100\\left[\\frac{68}{50} - \\left(\\frac{10}{50}\\right)^2\\right] = 100(1.36 - 0.04) = 132$.",
          "write": "$\\bar{x} = 27$, $\\sigma^2 = 132$, $\\sigma = \\sqrt{132} \\approx 11.49$"
        },
        {
          "move": "Check",
          "think": "Mean just above $25$, as the picture said. The range is $50$ and $11.49 \\le 25$ (half the range). The direct sum $\\sum f(x - 27)^2 = 6600$ and $\\frac{6600}{50} = 132$ agrees.",
          "write": "Checked both ways."
        }
      ],
      "answer": "$\\bar{x} = 27$, $\\sigma^2 = 132$, $\\sigma \\approx 11.49$.",
      "carry": "Choose $A$ near the middle and $h$ equal to the class width; multiply $\\bar{y}$ by $h$ but $\\sigma_y^2$ by $h^2$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"106.7\" width=\"43.3\" height=\"33.3\" class=\"fn\"/><rect x=\"40\" y=\"106.7\" width=\"43.3\" height=\"33.3\" class=\"k1\"/><text x=\"61.6\" y=\"102.7\" text-anchor=\"middle\" class=\"tn\">5</text><rect x=\"83.3\" y=\"86.7\" width=\"43.3\" height=\"53.3\" class=\"fn\"/><rect x=\"83.3\" y=\"86.7\" width=\"43.3\" height=\"53.3\" class=\"k1\"/><text x=\"104.9\" y=\"82.7\" text-anchor=\"middle\" class=\"tn\">8</text><rect x=\"126.5\" y=\"40\" width=\"43.3\" height=\"100\" class=\"fo\"/><rect x=\"126.5\" y=\"40\" width=\"43.3\" height=\"100\" class=\"k1\"/><text x=\"148.2\" y=\"36\" text-anchor=\"middle\" class=\"tn\">15</text><rect x=\"169.8\" y=\"33.3\" width=\"43.3\" height=\"106.7\" class=\"fo\"/><rect x=\"169.8\" y=\"33.3\" width=\"43.3\" height=\"106.7\" class=\"k1\"/><text x=\"191.4\" y=\"29.3\" text-anchor=\"middle\" class=\"tn\">16</text><rect x=\"213.1\" y=\"100\" width=\"43.3\" height=\"40\" class=\"fn\"/><rect x=\"213.1\" y=\"100\" width=\"43.3\" height=\"40\" class=\"k1\"/><text x=\"234.7\" y=\"96\" text-anchor=\"middle\" class=\"tn\">6</text><text x=\"40\" y=\"154\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"83.3\" y=\"154\" text-anchor=\"middle\" class=\"ts\">10</text><text x=\"126.5\" y=\"154\" text-anchor=\"middle\" class=\"ts\">20</text><text x=\"169.8\" y=\"154\" text-anchor=\"middle\" class=\"ts\">30</text><text x=\"213.1\" y=\"154\" text-anchor=\"middle\" class=\"ts\">40</text><text x=\"256.3\" y=\"154\" text-anchor=\"middle\" class=\"ts\">50</text><line x1=\"36\" y1=\"140\" x2=\"271\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"144\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"47\" y=\"18\" text-anchor=\"start\" class=\"ts\">f</text><text x=\"152.5\" y=\"165\" text-anchor=\"middle\" class=\"ts\">marks (class width 10)</text></svg>",
      "cap": "Histogram of the distribution"
    },
    {
      "title": "Correcting the mean and SD after a misread value",
      "level": "Board 5 marks",
      "q": "The mean and standard deviation of $100$ observations were found to be $40$ and $5.1$. It was later found that one observation was read as $50$ instead of $40$. Find the correct mean and SD.",
      "hard": "The original data are not given, so the formulas must be run backwards to recover the totals $\\sum x$ and $\\sum x^2$.",
      "steps": [
        {
          "move": "Read",
          "think": "$n = 100$, $\\bar{x} = 40$, $\\sigma = 5.1$. One wrong value $50$ must become $40$; everything else stays.",
          "write": "Wrong $50$, right $40$, $n = 100$."
        },
        {
          "move": "Recall",
          "think": "$\\bar{x} = \\frac{\\sum x}{n}$ and $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2$, so the totals can be rebuilt.",
          "write": "$\\sum x = n\\bar{x}$, $\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)$",
          "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"8\" y=\"40\" width=\"92\" height=\"50\" rx=\"8\" class=\"fn\"/><rect x=\"8\" y=\"40\" width=\"92\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"54\" y=\"62\" text-anchor=\"middle\" class=\"tn\">n, x̄, σ</text><text x=\"54\" y=\"78\" text-anchor=\"middle\" class=\"ts\">given</text><line x1=\"102\" y1=\"55\" x2=\"140\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"102\" y1=\"75\" x2=\"140\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"142\" y=\"12\" width=\"140\" height=\"44\" rx=\"8\" class=\"fo\"/><rect x=\"142\" y=\"12\" width=\"140\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"212\" y=\"38.5\" text-anchor=\"middle\" class=\"to\">Σx = n x̄</text><rect x=\"142\" y=\"72\" width=\"140\" height=\"44\" rx=\"8\" class=\"fo\"/><rect x=\"142\" y=\"72\" width=\"140\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"212\" y=\"98.5\" text-anchor=\"middle\" class=\"to\">Σx² = n(σ² + x̄²)</text></svg>",
          "cap": "Run the formulas backwards"
        },
        {
          "move": "Do",
          "think": "$\\sum x = 100 \\times 40 = 4000$. $\\sum x^2 = 100(26.01 + 1600) = 162601$.",
          "write": "Wrong totals: $4000$ and $162601$"
        },
        {
          "move": "Do",
          "think": "Remove $50$ and put in $40$ in both totals: $\\sum x = 4000 - 50 + 40 = 3990$; $\\sum x^2 = 162601 - 2500 + 1600 = 161701$.",
          "write": "Correct totals: $3990$ and $161701$",
          "fig": "<svg viewBox=\"0 0 290 125\"><rect x=\"10\" y=\"12\" width=\"270\" height=\"42\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"12\" width=\"270\" height=\"42\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"37.5\" text-anchor=\"middle\" class=\"tn\">Σx:  4000 − 50 + 40 = 3990</text><rect x=\"10\" y=\"70\" width=\"270\" height=\"42\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"70\" width=\"270\" height=\"42\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"95.5\" text-anchor=\"middle\" class=\"tn\">Σx²:  162601 − 2500 + 1600 = 161701</text></svg>",
          "cap": "Swap the wrong value in both totals"
        },
        {
          "move": "Do",
          "think": "Mean $= \\frac{3990}{100} = 39.9$. Variance $= \\frac{161701}{100} - 39.9^2 = 1617.01 - 1592.01 = 25$.",
          "write": "$\\bar{x} = 39.9$, $\\sigma = 5$"
        },
        {
          "move": "Check",
          "think": "A value $10$ above the mean was replaced by one at the mean: the mean should drop by $\\frac{10}{100} = 0.1$ and the spread should shrink a little. Both happen: $40 \\to 39.9$ and $5.1 \\to 5$.",
          "write": "Direction and size agree."
        }
      ],
      "answer": "Correct mean $39.9$, correct SD $5$.",
      "carry": "When raw data are missing, work with the totals $\\sum x$ and $\\sum x^2$: they can be repaired one value at a time.",
      "fig": "<svg viewBox=\"0 0 290 160\"><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tn\">n = 100, mean 40, SD 5.1</text><line x1=\"19\" y1=\"110\" x2=\"273\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"43.5\" y1=\"106\" x2=\"43.5\" y2=\"114\" class=\"k1\"/><text x=\"43.5\" y=\"126\" text-anchor=\"middle\" class=\"ts\">30</text><line x1=\"135.8\" y1=\"106\" x2=\"135.8\" y2=\"114\" class=\"k1\"/><text x=\"135.8\" y=\"126\" text-anchor=\"middle\" class=\"ts\">40</text><line x1=\"228.1\" y1=\"106\" x2=\"228.1\" y2=\"114\" class=\"k1\"/><text x=\"228.1\" y=\"126\" text-anchor=\"middle\" class=\"ts\">50</text><circle cx=\"71.2\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"89.6\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"98.8\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"108.1\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"117.3\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"117.3\" cy=\"94\" r=\"4\" class=\"dot\"/><circle cx=\"126.5\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"126.5\" cy=\"94\" r=\"4\" class=\"dot\"/><circle cx=\"135.8\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"135.8\" cy=\"94\" r=\"4\" class=\"dot\"/><circle cx=\"135.8\" cy=\"85\" r=\"4\" class=\"dot\"/><circle cx=\"145\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"145\" cy=\"94\" r=\"4\" class=\"dot\"/><circle cx=\"154.2\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"163.5\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"172.7\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"181.9\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"200.4\" cy=\"103\" r=\"4\" class=\"dot\"/><circle cx=\"228.1\" cy=\"103\" r=\"4.5\" class=\"ink\"/><path d=\"M228.1 94 C203.5 58 174.1 51.3 139.8 74\" class=\"a d\" marker-end=\"url(#ao)\"/><text x=\"177.3\" y=\"46\" text-anchor=\"middle\" class=\"to\">should be 40</text><text x=\"228.1\" y=\"140\" text-anchor=\"middle\" class=\"tn\">read as 50</text></svg>",
      "cap": "A few of the 100 values, with the misread one"
    },
    {
      "title": "Why the shortcut formula for variance works",
      "level": "Board 4 marks · JEE",
      "q": "For observations $x_1, \\dots, x_n$ with mean $\\bar{x}$ and any number $a$, prove $\\sum (x_i - a)^2 = \\sum (x_i - \\bar{x})^2 + n(\\bar{x} - a)^2$. Deduce that $\\sigma^2 = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$, and that $\\sum (x_i - a)^2$ is least when $a = \\bar{x}$.",
      "hard": "Expanding blindly gives many terms; the trick is to pass through $\\bar{x}$ so that one whole group of terms vanishes.",
      "steps": [
        {
          "move": "Read",
          "think": "An identity for every $a$, then two consequences: put $a = 0$, and compare different values of $a$.",
          "write": "Prove the identity, then use it twice."
        },
        {
          "move": "Recall",
          "think": "The one fact we know about deviations from the mean: they add to zero.",
          "write": "$\\sum (x_i - \\bar{x}) = 0$"
        },
        {
          "move": "Idea",
          "think": "Go from $x_i$ to $a$ by way of $\\bar{x}$: split each deviation into two parts.",
          "write": "$x_i - a = (x_i - \\bar{x}) + (\\bar{x} - a)$",
          "fig": "<svg viewBox=\"0 0 290 145\"><line x1=\"24\" y1=\"110\" x2=\"273\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"231.4\" y1=\"106\" x2=\"231.4\" y2=\"114\" class=\"k1\"/><text x=\"231.4\" y=\"126\" text-anchor=\"middle\" class=\"ts\">12</text><circle cx=\"231.4\" cy=\"103\" r=\"4.5\" class=\"dot\"/><polygon points=\"113.9,114 107.9,123 119.9,123\" class=\"ink\"/><line x1=\"155.9\" y1=\"60\" x2=\"155.9\" y2=\"114\" class=\"g d\"/><text x=\"155.9\" y=\"136\" text-anchor=\"middle\" class=\"tg\">x̄</text><text x=\"113.9\" y=\"136\" text-anchor=\"middle\" class=\"tn\">a</text><line x1=\"113.9\" y1=\"40\" x2=\"231.4\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"172.7\" y=\"32\" text-anchor=\"middle\" class=\"tn\">xᵢ − a</text><line x1=\"113.9\" y1=\"78\" x2=\"155.9\" y2=\"78\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"134.9\" y=\"72\" text-anchor=\"middle\" class=\"tg\">x̄ − a</text><line x1=\"155.9\" y1=\"78\" x2=\"231.4\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"193.7\" y=\"72\" text-anchor=\"middle\" class=\"to\">xᵢ − x̄</text></svg>",
          "cap": "Go from a to xᵢ by way of x̄"
        },
        {
          "move": "Do",
          "think": "Square and add over $i$. The middle term carries the constant $2(\\bar{x} - a)$ outside the sum, which then is $0$.",
          "write": "$\\sum (x_i - a)^2 = \\sum (x_i - \\bar{x})^2 + 2(\\bar{x} - a)\\sum (x_i - \\bar{x}) + n(\\bar{x} - a)^2$"
        },
        {
          "move": "Reason",
          "think": "With $a = 0$: $\\sum x_i^2 = n\\sigma^2 + n\\bar{x}^2$, so $\\sigma^2 = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$. Also $n(\\bar{x} - a)^2 \\ge 0$, with equality only at $a = \\bar{x}$, so the sum of squares is least there.",
          "write": "$\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2$; minimum at $a = \\bar{x}$"
        },
        {
          "move": "Check",
          "think": "Data $3, 7, 8, 12$ and $a = 5$: left side $4 + 4 + 9 + 49 = 66$. $\\bar{x} = 7.5$, $\\sum (x_i - 7.5)^2 = 41$ and $4 \\times 2.5^2 = 25$; $41 + 25 = 66$.",
          "write": "$66 = 41 + 25$",
          "fig": "<svg viewBox=\"0 0 290 120\"><text x=\"10\" y=\"34\" text-anchor=\"start\" class=\"tn\">Σ(x − 5)²</text><rect x=\"90\" y=\"20\" width=\"198\" height=\"20\" class=\"fn\"/><rect x=\"90\" y=\"20\" width=\"198\" height=\"20\" class=\"k1\"/><text x=\"189\" y=\"35\" text-anchor=\"middle\" class=\"tn\">66</text><text x=\"10\" y=\"84\" text-anchor=\"start\" class=\"tn\">split</text><rect x=\"90\" y=\"70\" width=\"123\" height=\"20\" class=\"fo\"/><rect x=\"90\" y=\"70\" width=\"123\" height=\"20\" class=\"a\"/><text x=\"151.5\" y=\"85\" text-anchor=\"middle\" class=\"to\">41</text><rect x=\"213\" y=\"70\" width=\"75\" height=\"20\" class=\"fg\"/><rect x=\"213\" y=\"70\" width=\"75\" height=\"20\" class=\"g\"/><text x=\"250.5\" y=\"85\" text-anchor=\"middle\" class=\"tg\">25</text><text x=\"151.5\" y=\"108\" text-anchor=\"middle\" class=\"ts\">Σ(x − x̄)²</text><text x=\"250.5\" y=\"108\" text-anchor=\"middle\" class=\"ts\">n(x̄ − a)²</text></svg>",
          "cap": "66 splits as 41 + 25"
        }
      ],
      "answer": "The identity holds because the cross term is $2(\\bar{x} - a)\\sum (x_i - \\bar{x}) = 0$; it gives the shortcut formula and shows the mean minimises the sum of squared deviations.",
      "carry": "To simplify a sum of squares, pass through the mean: the cross term dies because deviations from the mean add to zero.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"24\" y1=\"95\" x2=\"273\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"91\" x2=\"30\" y2=\"99\" class=\"k1\"/><text x=\"30\" y=\"111\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"197.9\" y1=\"91\" x2=\"197.9\" y2=\"99\" class=\"k1\"/><text x=\"197.9\" y=\"111\" text-anchor=\"middle\" class=\"ts\">10</text><circle cx=\"80.4\" cy=\"88\" r=\"4.5\" class=\"dot\"/><circle cx=\"147.5\" cy=\"88\" r=\"4.5\" class=\"dot\"/><circle cx=\"164.3\" cy=\"88\" r=\"4.5\" class=\"dot\"/><circle cx=\"231.4\" cy=\"88\" r=\"4.5\" class=\"dot\"/><line x1=\"155.9\" y1=\"40\" x2=\"155.9\" y2=\"99\" class=\"g d\"/><text x=\"155.9\" y=\"34\" text-anchor=\"middle\" class=\"tg\">x̄</text><polygon points=\"113.9,99 107.9,108 119.9,108\" class=\"ink\"/><text x=\"113.9\" y=\"130\" text-anchor=\"middle\" class=\"tn\">a (any number)</text><text x=\"231.4\" y=\"72\" text-anchor=\"middle\" class=\"to\">xᵢ</text></svg>",
      "cap": "Data 3, 7, 8, 12, the mean and a chosen number a"
    }
  ],
  "stuck": [
    {
      "move": "Draw a dot plot",
      "how": "Put each value as a dot on a number line. You see the centre, the spread and any odd value before you calculate.",
      "eg": "For $6, 7, 7, 8, 12$ the dot at $12$ sits far from the rest, so expect the mean to be pulled above the median $7$ (it is $8$).",
      "fig": "<svg viewBox=\"0 0 290 135\"><line x1=\"24\" y1=\"100\" x2=\"273\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"96\" x2=\"30\" y2=\"104\" class=\"k1\"/><text x=\"30\" y=\"116\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"88.8\" y1=\"96\" x2=\"88.8\" y2=\"104\" class=\"k1\"/><text x=\"88.8\" y=\"116\" text-anchor=\"middle\" class=\"ts\">7</text><line x1=\"118.1\" y1=\"96\" x2=\"118.1\" y2=\"104\" class=\"k1\"/><text x=\"118.1\" y=\"116\" text-anchor=\"middle\" class=\"ts\">8</text><line x1=\"176.9\" y1=\"96\" x2=\"176.9\" y2=\"104\" class=\"k1\"/><text x=\"176.9\" y=\"116\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"235.6\" y1=\"96\" x2=\"235.6\" y2=\"104\" class=\"k1\"/><text x=\"235.6\" y=\"116\" text-anchor=\"middle\" class=\"ts\">12</text><circle cx=\"59.4\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"88.8\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"88.8\" cy=\"83\" r=\"4.5\" class=\"dot\"/><circle cx=\"118.1\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"235.6\" cy=\"93\" r=\"4.5\" class=\"ink\"/><line x1=\"118.1\" y1=\"45\" x2=\"118.1\" y2=\"104\" class=\"a d\"/><text x=\"122.1\" y=\"42\" text-anchor=\"start\" class=\"to\">mean 8</text><line x1=\"88.8\" y1=\"60\" x2=\"88.8\" y2=\"104\" class=\"g d\"/><text x=\"84.8\" y=\"57\" text-anchor=\"end\" class=\"tg\">median 7</text><text x=\"235.6\" y=\"72\" text-anchor=\"middle\" class=\"tn\">far out</text></svg>",
      "cap": "A dot plot shows the odd value at once"
    },
    {
      "move": "Make the columns",
      "how": "For a frequency table, write columns $x$, $f$, $d$ or $y$, $fd$, $fd^2$ (or $|x - M|$, $f|x - M|$). Totals at the bottom give the answer.",
      "eg": "For the classes $0\\text{-}10$ to $40\\text{-}50$ with $f = 5, 8, 15, 16, 6$ the totals are $N = 50$, $\\sum fy = 10$, $\\sum fy^2 = 68$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"20\" y=\"10\" width=\"250\" height=\"22\" class=\"fn\"/><rect x=\"20\" y=\"10\" width=\"250\" height=\"110\" class=\"k1\"/><rect x=\"71\" y=\"99\" width=\"38\" height=\"20\" class=\"fg\"/><rect x=\"161\" y=\"99\" width=\"58\" height=\"20\" class=\"fg\"/><rect x=\"221\" y=\"99\" width=\"48\" height=\"20\" class=\"fg\"/><line x1=\"20\" y1=\"32\" x2=\"270\" y2=\"32\" class=\"m\"/><line x1=\"20\" y1=\"54\" x2=\"270\" y2=\"54\" class=\"m\"/><line x1=\"20\" y1=\"76\" x2=\"270\" y2=\"76\" class=\"m\"/><line x1=\"20\" y1=\"98\" x2=\"270\" y2=\"98\" class=\"m\"/><line x1=\"70\" y1=\"10\" x2=\"70\" y2=\"120\" class=\"m\"/><line x1=\"110\" y1=\"10\" x2=\"110\" y2=\"120\" class=\"m\"/><line x1=\"160\" y1=\"10\" x2=\"160\" y2=\"120\" class=\"m\"/><line x1=\"220\" y1=\"10\" x2=\"220\" y2=\"120\" class=\"m\"/><text x=\"45\" y=\"25\" text-anchor=\"middle\" class=\"tn\">x</text><text x=\"90\" y=\"25\" text-anchor=\"middle\" class=\"tn\">f</text><text x=\"135\" y=\"25\" text-anchor=\"middle\" class=\"tn\">y</text><text x=\"190\" y=\"25\" text-anchor=\"middle\" class=\"tn\">fy</text><text x=\"245\" y=\"25\" text-anchor=\"middle\" class=\"tn\">fy²</text><text x=\"45\" y=\"47\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"90\" y=\"47\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"135\" y=\"47\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"190\" y=\"47\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"245\" y=\"47\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"45\" y=\"69\" text-anchor=\"middle\" class=\"t\">15</text><text x=\"90\" y=\"69\" text-anchor=\"middle\" class=\"t\">8</text><text x=\"135\" y=\"69\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"190\" y=\"69\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"245\" y=\"69\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"45\" y=\"91\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"90\" y=\"91\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"135\" y=\"91\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"190\" y=\"91\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"245\" y=\"91\" text-anchor=\"middle\" class=\"t\">…</text><text x=\"45\" y=\"113\" text-anchor=\"middle\" class=\"tn\">Σ</text><text x=\"90\" y=\"113\" text-anchor=\"middle\" class=\"tg\">N</text><text x=\"135\" y=\"113\" text-anchor=\"middle\" class=\"t\"></text><text x=\"190\" y=\"113\" text-anchor=\"middle\" class=\"tg\">Σfy</text><text x=\"245\" y=\"113\" text-anchor=\"middle\" class=\"tg\">Σfy²</text></svg>",
      "cap": "Columns first, totals at the bottom"
    },
    {
      "move": "Use symmetry",
      "how": "If the data are balanced about a value, that value is both the mean and the median, so you know the centre at once.",
      "eg": "$3, 5, 7, 9, 11$: centre $7$, deviations $4, 2, 0, 2, 4$, so MD $= \\frac{12}{5} = 2.4$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"69\" y1=\"100\" x2=\"278\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"94.5\" y1=\"96\" x2=\"94.5\" y2=\"104\" class=\"k1\"/><text x=\"94.5\" y=\"116\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"133.5\" y1=\"96\" x2=\"133.5\" y2=\"104\" class=\"k1\"/><text x=\"133.5\" y=\"116\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"172.5\" y1=\"96\" x2=\"172.5\" y2=\"104\" class=\"k1\"/><text x=\"172.5\" y=\"116\" text-anchor=\"middle\" class=\"ts\">7</text><line x1=\"211.5\" y1=\"96\" x2=\"211.5\" y2=\"104\" class=\"k1\"/><text x=\"211.5\" y=\"116\" text-anchor=\"middle\" class=\"ts\">9</text><line x1=\"250.5\" y1=\"96\" x2=\"250.5\" y2=\"104\" class=\"k1\"/><text x=\"250.5\" y=\"116\" text-anchor=\"middle\" class=\"ts\">11</text><circle cx=\"94.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"133.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"172.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"211.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"250.5\" cy=\"93\" r=\"4.5\" class=\"dot\"/><line x1=\"172.5\" y1=\"20\" x2=\"172.5\" y2=\"104\" class=\"g d\"/><text x=\"178.5\" y=\"30\" text-anchor=\"start\" class=\"tg\">centre 7</text><path d=\"M133.5 84 C159.5 62.7 185.5 62.7 211.5 84\" class=\"a d\"/><path d=\"M94.5 84 C146.5 44 198.5 44 250.5 84\" class=\"a d\"/><text x=\"8\" y=\"142\" text-anchor=\"start\" class=\"ts\">distance</text><text x=\"94.5\" y=\"142\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"133.5\" y=\"142\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"172.5\" y=\"142\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"211.5\" y=\"142\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"250.5\" y=\"142\" text-anchor=\"middle\" class=\"to\">4</text></svg>",
      "cap": "Balanced data: the centre is the mirror line"
    },
    {
      "move": "Try a tiny case",
      "how": "Test a claim or a formula on two or three values where you can see the answer.",
      "eg": "For two values $a$ and $b$, the deviations are $\\pm\\frac{b - a}{2}$, so SD $= \\frac{|b - a|}{2}$: for $4$ and $10$ it is $3$.",
      "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"24\" y1=\"100\" x2=\"273\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"77\" y1=\"96\" x2=\"77\" y2=\"104\" class=\"k1\"/><text x=\"77\" y=\"116\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"147.5\" y1=\"96\" x2=\"147.5\" y2=\"104\" class=\"k1\"/><text x=\"147.5\" y=\"116\" text-anchor=\"middle\" class=\"ts\">7</text><line x1=\"218\" y1=\"96\" x2=\"218\" y2=\"104\" class=\"k1\"/><text x=\"218\" y=\"116\" text-anchor=\"middle\" class=\"ts\">10</text><circle cx=\"77\" cy=\"93\" r=\"4.5\" class=\"dot\"/><circle cx=\"218\" cy=\"93\" r=\"4.5\" class=\"dot\"/><line x1=\"147.5\" y1=\"35\" x2=\"147.5\" y2=\"104\" class=\"g d\"/><text x=\"147.5\" y=\"28\" text-anchor=\"middle\" class=\"tg\">mean 7</text><line x1=\"147.5\" y1=\"70\" x2=\"77\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"147.5\" y1=\"70\" x2=\"218\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"112.3\" y=\"64\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"182.8\" y=\"64\" text-anchor=\"middle\" class=\"to\">3</text></svg>",
      "cap": "Two values: each is half the gap from the mean"
    },
    {
      "move": "Work back from totals",
      "how": "If only $n$, $\\bar{x}$ and $\\sigma$ are given, rebuild $\\sum x = n\\bar{x}$ and $\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)$.",
      "eg": "$5$ observations, mean $6$, variance $4$: $\\sum x = 30$ and $\\sum x^2 = 5(4 + 36) = 200$.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"8\" y=\"38\" width=\"108\" height=\"54\" rx=\"8\" class=\"fn\"/><rect x=\"8\" y=\"38\" width=\"108\" height=\"54\" rx=\"8\" class=\"k1\"/><text x=\"62\" y=\"62\" text-anchor=\"middle\" class=\"tn\">n = 5, x̄ = 6</text><text x=\"62\" y=\"78\" text-anchor=\"middle\" class=\"ts\">σ² = 4</text><line x1=\"118\" y1=\"52\" x2=\"150\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"118\" y1=\"78\" x2=\"150\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"152\" y=\"12\" width=\"134\" height=\"42\" rx=\"8\" class=\"fg\"/><rect x=\"152\" y=\"12\" width=\"134\" height=\"42\" rx=\"8\" class=\"k1\"/><text x=\"219\" y=\"37.5\" text-anchor=\"middle\" class=\"tg\">Σx = 5 × 6 = 30</text><rect x=\"152\" y=\"76\" width=\"134\" height=\"42\" rx=\"8\" class=\"fg\"/><rect x=\"152\" y=\"76\" width=\"134\" height=\"42\" rx=\"8\" class=\"k1\"/><text x=\"219\" y=\"94\" text-anchor=\"middle\" class=\"tg\">Σx² = 5(4 + 36)</text><text x=\"219\" y=\"110\" text-anchor=\"middle\" class=\"ts\">= 200</text></svg>",
      "cap": "Rebuild the totals from n, mean and variance"
    },
    {
      "move": "Shift and shrink",
      "how": "Subtract a convenient number (and divide by a common factor). Spread is unchanged by the shift and scales with the factor.",
      "eg": "$1001, 1002, 1003$ becomes $-1, 0, 1$: variance $\\frac{2}{3}$, the same for the original data.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"34\" y1=\"40\" x2=\"258\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"92.5\" y1=\"36\" x2=\"92.5\" y2=\"44\" class=\"k1\"/><text x=\"92.5\" y=\"56\" text-anchor=\"middle\" class=\"ts\">1001</text><line x1=\"145\" y1=\"36\" x2=\"145\" y2=\"44\" class=\"k1\"/><text x=\"145\" y=\"56\" text-anchor=\"middle\" class=\"ts\">1002</text><line x1=\"197.5\" y1=\"36\" x2=\"197.5\" y2=\"44\" class=\"k1\"/><text x=\"197.5\" y=\"56\" text-anchor=\"middle\" class=\"ts\">1003</text><circle cx=\"92.5\" cy=\"33\" r=\"4.5\" class=\"dot\"/><circle cx=\"145\" cy=\"33\" r=\"4.5\" class=\"dot\"/><circle cx=\"197.5\" cy=\"33\" r=\"4.5\" class=\"dot\"/><line x1=\"34\" y1=\"110\" x2=\"258\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"92.5\" y1=\"106\" x2=\"92.5\" y2=\"114\" class=\"k1\"/><text x=\"92.5\" y=\"126\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"145\" y1=\"106\" x2=\"145\" y2=\"114\" class=\"k1\"/><text x=\"145\" y=\"126\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"197.5\" y1=\"106\" x2=\"197.5\" y2=\"114\" class=\"k1\"/><text x=\"197.5\" y=\"126\" text-anchor=\"middle\" class=\"ts\">1</text><circle cx=\"92.5\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"145\" cy=\"103\" r=\"4.5\" class=\"dot\"/><circle cx=\"197.5\" cy=\"103\" r=\"4.5\" class=\"dot\"/><line x1=\"145\" y1=\"62\" x2=\"145\" y2=\"86\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"152\" y=\"79\" text-anchor=\"start\" class=\"to\">subtract 1002</text></svg>",
      "cap": "Shift the data; the spread does not change"
    }
  ],
  "checks": [
    "SD and variance are never negative, and are $0$ only when every value is the same. SD can never be more than half the range.",
    "For any data, MD about the median $\\le$ MD about the mean $\\le$ SD. If your answers break this order, recheck the arithmetic.",
    "Adding a constant changes no measure of spread; multiplying every value by $k$ multiplies range, MD and SD by $|k|$ and variance by $k^2$.",
    "For grouped data, use class mid-points, check that $\\sum f_i = N$, and divide by $N$, not by the number of classes."
  ],
  "life": {
    "examples": [
      {
        "title": "Which bus route for the exam day?",
        "q": "Route A took $28, 30, 32, 30, 30$ minutes on five days; route B took $20, 40, 25, 35, 30$. Both average $30$ minutes. Which route should you take on the day of an exam?",
        "life": "People who must not be late care about how much a journey time varies, not only its average. That is why travel apps show a range of times, and why a reliable route is preferred for an exam or a train.",
        "solve": "Both means are $30$. Variance of A: deviations $-2, 0, 2, 0, 0$, so $\\frac{8}{5} = 1.6$ and SD $\\approx 1.26$ min. Variance of B: deviations $-10, 10, -5, 5, 0$, so $\\frac{250}{5} = 50$ and SD $\\approx 7.07$ min. Route A is far steadier; take A.",
        "fig": "<svg viewBox=\"0 0 290 170\"><text x=\"12\" y=\"56\" text-anchor=\"start\" class=\"tn\">A</text><line x1=\"44\" y1=\"60\" x2=\"278\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"86.7\" y1=\"56\" x2=\"86.7\" y2=\"64\" class=\"k1\"/><text x=\"86.7\" y=\"76\" text-anchor=\"middle\" class=\"ts\">20</text><line x1=\"160\" y1=\"56\" x2=\"160\" y2=\"64\" class=\"k1\"/><text x=\"160\" y=\"76\" text-anchor=\"middle\" class=\"ts\">30</text><line x1=\"233.3\" y1=\"56\" x2=\"233.3\" y2=\"64\" class=\"k1\"/><text x=\"233.3\" y=\"76\" text-anchor=\"middle\" class=\"ts\">40</text><circle cx=\"145.3\" cy=\"53\" r=\"4\" class=\"ink\"/><circle cx=\"160\" cy=\"53\" r=\"4\" class=\"ink\"/><circle cx=\"174.7\" cy=\"53\" r=\"4\" class=\"ink\"/><circle cx=\"160\" cy=\"44\" r=\"4\" class=\"ink\"/><circle cx=\"160\" cy=\"35\" r=\"4\" class=\"ink\"/><text x=\"12\" y=\"136\" text-anchor=\"start\" class=\"to\">B</text><line x1=\"44\" y1=\"140\" x2=\"278\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"86.7\" y1=\"136\" x2=\"86.7\" y2=\"144\" class=\"k1\"/><text x=\"86.7\" y=\"156\" text-anchor=\"middle\" class=\"ts\">20</text><line x1=\"160\" y1=\"136\" x2=\"160\" y2=\"144\" class=\"k1\"/><text x=\"160\" y=\"156\" text-anchor=\"middle\" class=\"ts\">30</text><line x1=\"233.3\" y1=\"136\" x2=\"233.3\" y2=\"144\" class=\"k1\"/><text x=\"233.3\" y=\"156\" text-anchor=\"middle\" class=\"ts\">40</text><circle cx=\"86.7\" cy=\"133\" r=\"4.5\" class=\"dot\"/><circle cx=\"233.3\" cy=\"133\" r=\"4.5\" class=\"dot\"/><circle cx=\"123.3\" cy=\"133\" r=\"4.5\" class=\"dot\"/><circle cx=\"196.7\" cy=\"133\" r=\"4.5\" class=\"dot\"/><circle cx=\"160\" cy=\"133\" r=\"4.5\" class=\"dot\"/><line x1=\"160\" y1=\"14\" x2=\"160\" y2=\"64\" class=\"m d\"/><line x1=\"160\" y1=\"82\" x2=\"160\" y2=\"146\" class=\"m d\"/><text x=\"166\" y=\"14\" text-anchor=\"start\" class=\"ts\">mean 30 min</text></svg>",
        "cap": "Both routes average 30 minutes; B is far more spread"
      },
      {
        "title": "Changing the temperature scale",
        "q": "The daily maximum temperature in Chennai over a week has mean $35$ °C and SD $2$ °C. A friend in the USA wants it in °F, where $F = 1.8C + 32$. Find the new mean and SD.",
        "life": "Weather reports in the USA use Fahrenheit while India uses Celsius. Converting a whole data set is a change of origin and scale, exactly the shift and stretch of this chapter.",
        "solve": "Every value is multiplied by $1.8$ and then $32$ is added. The mean follows both: $1.8 \\times 35 + 32 = 95$ °F. The SD is stretched by $1.8$ but not moved by $32$: $1.8 \\times 2 = 3.6$ °F.",
        "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"60\" y=\"18\" width=\"22\" height=\"140\" rx=\"10\" class=\"fw\"/><rect x=\"60\" y=\"18\" width=\"22\" height=\"140\" rx=\"10\" class=\"k1\"/><rect x=\"200\" y=\"18\" width=\"22\" height=\"140\" rx=\"10\" class=\"fw\"/><rect x=\"200\" y=\"18\" width=\"22\" height=\"140\" rx=\"10\" class=\"k1\"/><text x=\"71\" y=\"12\" text-anchor=\"middle\" class=\"tn\">°C</text><text x=\"211\" y=\"12\" text-anchor=\"middle\" class=\"to\">°F</text><line x1=\"82\" y1=\"114\" x2=\"200\" y2=\"114\" class=\"m d\"/><text x=\"56\" y=\"118\" text-anchor=\"end\" class=\"t\">33</text><text x=\"226\" y=\"118\" text-anchor=\"start\" class=\"t\">91.4</text><line x1=\"82\" y1=\"78\" x2=\"200\" y2=\"78\" class=\"a\"/><text x=\"56\" y=\"82\" text-anchor=\"end\" class=\"tn\">35</text><text x=\"226\" y=\"82\" text-anchor=\"start\" class=\"to\">95</text><line x1=\"82\" y1=\"42\" x2=\"200\" y2=\"42\" class=\"m d\"/><text x=\"56\" y=\"46\" text-anchor=\"end\" class=\"t\">37</text><text x=\"226\" y=\"46\" text-anchor=\"start\" class=\"t\">98.6</text><line x1=\"24\" y1=\"78\" x2=\"24\" y2=\"42\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"24\" y=\"30\" text-anchor=\"middle\" class=\"tn\">SD 2</text><line x1=\"276\" y1=\"78\" x2=\"276\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"276\" y=\"30\" text-anchor=\"middle\" class=\"to\">SD 3.6</text><text x=\"141\" y=\"72\" text-anchor=\"middle\" class=\"ts\">F = 1.8C + 32</text></svg>",
        "cap": "Shifting by 32 moves the mean; only the 1.8 stretches the SD"
      },
      {
        "title": "Why reports quote the median income",
        "q": "Five people earn $10, 12, 14, 16, 18$ thousand rupees a month. One of them is replaced by a person earning $98$ thousand. What happens to the mean and to the median?",
        "life": "Surveys of income and house prices usually report the median, because a few very large values drag the mean upwards and make a typical person look richer than they are.",
        "solve": "Before: mean $= \\frac{70}{5} = 14$, median $14$. After replacing $18$ by $98$: total $150$, mean $30$, but the middle value is still $14$. One extreme value more than doubled the mean and left the median alone.",
        "fig": "<svg viewBox=\"0 0 290 185\"><rect x=\"50.5\" y=\"132.6\" width=\"29.3\" height=\"12.4\" class=\"fn\"/><rect x=\"50.5\" y=\"132.6\" width=\"29.3\" height=\"12.4\" class=\"k1\"/><text x=\"65.1\" y=\"160\" text-anchor=\"middle\" class=\"tn\">10</text><rect x=\"92.3\" y=\"130.1\" width=\"29.3\" height=\"14.9\" class=\"fn\"/><rect x=\"92.3\" y=\"130.1\" width=\"29.3\" height=\"14.9\" class=\"k1\"/><text x=\"106.9\" y=\"160\" text-anchor=\"middle\" class=\"tn\">12</text><rect x=\"134.1\" y=\"127.7\" width=\"29.3\" height=\"17.3\" class=\"fn\"/><rect x=\"134.1\" y=\"127.7\" width=\"29.3\" height=\"17.3\" class=\"k1\"/><text x=\"148.7\" y=\"160\" text-anchor=\"middle\" class=\"tn\">14</text><rect x=\"175.9\" y=\"125.2\" width=\"29.3\" height=\"19.8\" class=\"fn\"/><rect x=\"175.9\" y=\"125.2\" width=\"29.3\" height=\"19.8\" class=\"k1\"/><text x=\"190.5\" y=\"160\" text-anchor=\"middle\" class=\"tn\">16</text><rect x=\"217.7\" y=\"23.7\" width=\"29.3\" height=\"121.3\" class=\"fo\"/><rect x=\"217.7\" y=\"23.7\" width=\"29.3\" height=\"121.3\" class=\"a\"/><text x=\"232.4\" y=\"160\" text-anchor=\"middle\" class=\"to\">98</text><line x1=\"40\" y1=\"107.9\" x2=\"265.8\" y2=\"107.9\" class=\"a d\"/><text x=\"45\" y=\"102.9\" text-anchor=\"start\" class=\"to\">mean 30</text><line x1=\"40\" y1=\"127.7\" x2=\"265.8\" y2=\"127.7\" class=\"g d\"/><text x=\"45\" y=\"122.7\" text-anchor=\"start\" class=\"tg\">median 14</text><line x1=\"36\" y1=\"145\" x2=\"276\" y2=\"145\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"149\" x2=\"40\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"155\" y=\"180\" text-anchor=\"middle\" class=\"ts\">monthly income (thousand ₹)</text></svg>",
        "cap": "One large income drags the mean; the median stays put"
      }
    ]
  }
};
