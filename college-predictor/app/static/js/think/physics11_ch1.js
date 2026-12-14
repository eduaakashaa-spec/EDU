/* Physics Studio (Class 11), Chapter 1 Units and Measurements: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch1",
  "model": {
    "name": "Quantity, unit, dimensions, figures, check",
    "idea": "Every question in this chapter asks what a number really says. Name the quantity and its unit, write its dimensions, use the dimensions to test or build a relation, report the answer to the right number of significant figures, then check that it makes sense.",
    "steps": [
      {
        "k": "Name the quantity and its unit",
        "ask": "What is being measured here, and in which unit is each value given?",
        "tip": "Write every value with its unit. Convert to one system (usually SI) before you put numbers into a formula."
      },
      {
        "k": "Write its dimensions",
        "ask": "What are the powers of M, L and T in this quantity?",
        "tip": "Build it from a formula you trust: force is mass times acceleration, so $[F] = [MLT^{-2}]$; energy is force times distance."
      },
      {
        "k": "Balance the powers",
        "ask": "Do the two sides, and every term joined by + or −, have the same dimensions?",
        "tip": "This tests a formula, finds the dimensions of an unknown constant, or builds a relation when you match the powers of M, L and T."
      },
      {
        "k": "Count the significant figures",
        "ask": "Which given value is the least precise?",
        "tip": "Multiplying or dividing: keep the fewest significant figures. Adding or subtracting: keep the fewest decimal places. Round off only at the end."
      },
      {
        "k": "Check it",
        "ask": "Is the unit right, and is the size of the number sensible?",
        "tip": "A bigger unit gives a smaller number. Dimensions cannot give pure numbers like $2\\pi$ or $\\frac{1}{2}$."
      }
    ],
    "cues": [
      [
        "check whether this formula is correct",
        "the principle of homogeneity: write the dimensions of every term and compare"
      ],
      [
        "find the dimensions of the constants a and b",
        "terms that are added or subtracted have the same dimensions, so match them term by term"
      ],
      [
        "the period depends on length, mass and g",
        "assume $T = k\\,l^a m^b g^c$ and equate the powers of M, L and T on both sides"
      ],
      [
        "convert this value to another system of units",
        "$n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c$: a bigger unit gives a smaller number"
      ],
      [
        "give the answer to correct significant figures",
        "multiply or divide: fewest significant figures; add or subtract: fewest decimal places"
      ],
      [
        "inside sin, cos, log or an exponential",
        "the argument must be dimensionless, which fixes the dimensions of the constant inside"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 196\"><rect x=\"10\" y=\"10\" width=\"120\" height=\"36\" rx=\"8\" class=\"fn\"/><text x=\"70\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">Quantity, unit</text><rect x=\"10\" y=\"60\" width=\"120\" height=\"36\" rx=\"8\" class=\"fn\"/><text x=\"70\" y=\"82.5\" text-anchor=\"middle\" class=\"tn\">Dimensions</text><rect x=\"10\" y=\"110\" width=\"120\" height=\"36\" rx=\"8\" class=\"fn\"/><text x=\"70\" y=\"132.5\" text-anchor=\"middle\" class=\"tn\">Balance powers</text><rect x=\"10\" y=\"160\" width=\"120\" height=\"30\" rx=\"8\" class=\"fg\"/><text x=\"70\" y=\"179.5\" text-anchor=\"middle\" class=\"tg\">Figures, check</text><line x1=\"70\" y1=\"46\" x2=\"70\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"96\" x2=\"70\" y2=\"108\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"146\" x2=\"70\" y2=\"158\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"146\" y=\"32\" text-anchor=\"start\" class=\"t\">l in m, g in m/s²</text><text x=\"146\" y=\"82\" text-anchor=\"start\" class=\"t\">[g] = [L T⁻²]</text><text x=\"148\" y=\"132\" text-anchor=\"start\" class=\"to\">only √(l/g) gives [T]</text><text x=\"146\" y=\"179\" text-anchor=\"start\" class=\"tg\">unit s ✓, sensible</text></svg>",
    "cap": "Four moves, shown on one quantity: the period of a pendulum"
  },
  "critical": [
    {
      "type": "why",
      "q": "Dimensional analysis gives $T \\propto \\sqrt{l/g}$ for a simple pendulum. Why can it never give the $2\\pi$ in $T = 2\\pi\\sqrt{l/g}$?",
      "hint": "What are the dimensions of $2\\pi$? Would $T = 5\\sqrt{l/g}$ pass the dimension test just as well?",
      "answer": "The number $2\\pi$ is a pure number with no dimensions. Dimensional analysis only compares the powers of M, L and T on the two sides, and multiplying by any pure number leaves those powers unchanged. So $T = \\sqrt{l/g}$, $T = 2\\pi\\sqrt{l/g}$ and $T = 5\\sqrt{l/g}$ all pass the test equally. The number has to come from a full theory of the motion or from experiment.",
      "fig": "<svg viewBox=\"0 0 290 172\"><line x1=\"40\" y1=\"20\" x2=\"170\" y2=\"20\" class=\"k\"/><line x1=\"105\" y1=\"20\" x2=\"105\" y2=\"140\" class=\"m d\"/><line x1=\"105\" y1=\"20\" x2=\"145\" y2=\"118\" class=\"k1\"/><circle cx=\"149\" cy=\"128\" r=\"11\" class=\"fs\"/><circle cx=\"149\" cy=\"128\" r=\"11\" class=\"k\"/><text x=\"132\" y=\"66\" text-anchor=\"start\" class=\"tn\">l</text><line x1=\"149\" y1=\"142\" x2=\"149\" y2=\"164\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"158\" y=\"162\" text-anchor=\"start\" class=\"tn\">g</text><text x=\"222\" y=\"66\" text-anchor=\"middle\" class=\"tn\">T = ? × √(l/g)</text><text x=\"222\" y=\"88\" text-anchor=\"middle\" class=\"to\">What sets the ?</text></svg>",
      "cap": "Dimensions fix the powers of l and g, but what about the number in front?"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"$s = ut + at^2$ is dimensionally correct, so it must be the correct equation of motion.\" Where is the flaw?",
      "hint": "First check the dimensions of each term. Then compare the equation with the one in your book. What kind of mistake can a dimension test never see?",
      "answer": "Every term is a length: $[s] = [L]$, $[ut] = [LT^{-1}][T] = [L]$ and $[at^2] = [LT^{-2}][T^2] = [L]$, so the equation is dimensionally correct. But the true equation is $s = ut + \\frac{1}{2}at^2$. The dimension test cannot catch a wrong pure number. A dimensionally wrong equation is surely wrong, but a dimensionally correct one is not surely right.",
      "fig": "<svg viewBox=\"0 0 290 118\"><rect x=\"14\" y=\"22\" width=\"50\" height=\"34\" rx=\"8\" class=\"fn\"/><text x=\"39\" y=\"43.5\" text-anchor=\"middle\" class=\"tn\">s</text><text x=\"80\" y=\"44\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"96\" y=\"22\" width=\"50\" height=\"34\" rx=\"8\" class=\"fn\"/><text x=\"121\" y=\"43.5\" text-anchor=\"middle\" class=\"tn\">ut</text><text x=\"162\" y=\"44\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"178\" y=\"22\" width=\"60\" height=\"34\" rx=\"8\" class=\"fn\"/><text x=\"208\" y=\"43.5\" text-anchor=\"middle\" class=\"tn\">at²</text><text x=\"39\" y=\"80\" text-anchor=\"middle\" class=\"ts\">[ ? ]</text><text x=\"121\" y=\"80\" text-anchor=\"middle\" class=\"ts\">[ ? ]</text><text x=\"208\" y=\"80\" text-anchor=\"middle\" class=\"ts\">[ ? ]</text><text x=\"145\" y=\"108\" text-anchor=\"middle\" class=\"tn\">If all three match, is the equation right?</text></svg>",
      "cap": "Three terms to test, one by one"
    },
    {
      "type": "predict",
      "q": "A rod is measured as 4.700 m. Predict: does the number of significant figures change if you write the length in centimetres or in millimetres?",
      "hint": "Significant figures show how precise the measurement was. Does changing the unit make the measuring tape better or worse?",
      "answer": "No. 4.700 m = 470.0 cm = $4.700 \\times 10^3$ mm, and each has four significant figures. Changing the unit only moves the decimal point or changes the power of ten; the precision is set by the instrument. Writing 4700 mm is unwise because it hides whether the trailing zeros were measured, so use scientific notation.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"20\" y=\"28\" width=\"250\" height=\"18\" rx=\"3\" class=\"fs\"/><rect x=\"20\" y=\"28\" width=\"250\" height=\"18\" rx=\"3\" class=\"k\"/><line x1=\"20\" y1=\"46\" x2=\"20\" y2=\"56\" class=\"k1\"/><line x1=\"82.5\" y1=\"46\" x2=\"82.5\" y2=\"56\" class=\"k1\"/><line x1=\"145\" y1=\"46\" x2=\"145\" y2=\"56\" class=\"k1\"/><line x1=\"207.5\" y1=\"46\" x2=\"207.5\" y2=\"56\" class=\"k1\"/><line x1=\"270\" y1=\"46\" x2=\"270\" y2=\"56\" class=\"k1\"/><text x=\"145\" y=\"22\" text-anchor=\"middle\" class=\"tn\">4.700 m</text><text x=\"145\" y=\"78\" text-anchor=\"middle\" class=\"to\">= ? cm = ? mm</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"ts\">Do the significant figures change?</text></svg>",
      "cap": "One rod, three units"
    },
    {
      "type": "compare",
      "q": "Work and torque both have the dimensions $[ML^2T^{-2}]$. Are they the same physical quantity?",
      "hint": "Think about what each one does. In work, which way does the force act compared with the displacement? In torque (the turning effect of a force), which distance is used?",
      "answer": "No. Work is force times the displacement along the force; it is a scalar, the energy transferred, measured in joule. Torque is force times the perpendicular distance from an axis; it measures a turning effect, it is a vector, and its unit is written N m, not joule. Equal dimensions do not make two quantities the same. Frequency and angular velocity, both $[T^{-1}]$, are another such pair.",
      "fig": "<svg viewBox=\"0 0 300 176\"><line x1=\"10\" y1=\"110\" x2=\"140\" y2=\"110\" class=\"k1\"/><rect x=\"48\" y=\"80\" width=\"40\" height=\"30\" class=\"fs\"/><rect x=\"48\" y=\"80\" width=\"40\" height=\"30\" class=\"k\"/><line x1=\"18\" y1=\"95\" x2=\"46\" y2=\"95\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"16\" y=\"86\" text-anchor=\"start\" class=\"to\">F</text><line x1=\"48\" y1=\"124\" x2=\"118\" y2=\"124\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"83\" y=\"140\" text-anchor=\"middle\" class=\"tn\">s</text><text x=\"75\" y=\"162\" text-anchor=\"middle\" class=\"ts\">work: F along s</text><circle cx=\"190\" cy=\"90\" r=\"10\" class=\"fs\"/><circle cx=\"190\" cy=\"90\" r=\"10\" class=\"k\"/><line x1=\"198\" y1=\"90\" x2=\"268\" y2=\"90\" class=\"k w5\"/><circle cx=\"190\" cy=\"90\" r=\"3\" class=\"dot\"/><line x1=\"266\" y1=\"92\" x2=\"266\" y2=\"126\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"274\" y=\"122\" text-anchor=\"start\" class=\"to\">F</text><text x=\"230\" y=\"80\" text-anchor=\"middle\" class=\"tn\">r</text><path d=\"M214 112 Q196 124 176 108\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"229\" y=\"162\" text-anchor=\"middle\" class=\"ts\">torque: F across r</text><text x=\"150\" y=\"24\" text-anchor=\"middle\" class=\"tn\">Both [M L² T⁻²]</text></svg>",
      "cap": "Same dimensions, different jobs"
    },
    {
      "type": "whatif",
      "q": "What if the units of mass, length and time were all doubled (2 kg, 2 m and 2 s)? What would be the numerical value of a force of 1 N in the new unit of force?",
      "hint": "Write the dimensions of force. Doubling the unit of mass and the unit of length each make the number smaller. What does doubling the unit of time do, given its power?",
      "answer": "$[F] = [MLT^{-2}]$, so $n_2 = 1 \\times \\left(\\frac{1}{2}\\right)^1 \\left(\\frac{1}{2}\\right)^1 \\left(\\frac{1}{2}\\right)^{-2} = \\frac{1}{4} \\times 4 = 1$. The new unit of force is $\\frac{2 \\times 2}{2^2} = 1$ N, so the value stays 1. The bigger mass and length units shrink the number, but the time unit enters with power $-2$ and grows it by exactly the same factor.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"6\" y=\"12\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"51\" y=\"32\" text-anchor=\"middle\" class=\"tn\">mass unit</text><text x=\"51\" y=\"48\" text-anchor=\"middle\" class=\"ts\">2 kg</text><rect x=\"105\" y=\"12\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"32\" text-anchor=\"middle\" class=\"tn\">length unit</text><text x=\"150\" y=\"48\" text-anchor=\"middle\" class=\"ts\">2 m</text><rect x=\"204\" y=\"12\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"249\" y=\"32\" text-anchor=\"middle\" class=\"tn\">time unit</text><text x=\"249\" y=\"48\" text-anchor=\"middle\" class=\"ts\">2 s</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"tn\">1 N = ? new units of force</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">force: [M L T⁻²]</text></svg>",
      "cap": "Every unit is doubled"
    },
    {
      "type": "why",
      "q": "In 0.06900 the two zeros at the end are significant, but the two zeros at the start are not. Why?",
      "hint": "Write the number in scientific notation. Which zeros disappear, and which stay?",
      "answer": "0.06900 = $6.900 \\times 10^{-2}$. The leading zeros only show where the decimal point is, so they vanish when the number is written in scientific notation. The trailing zeros after the decimal point stay, because they say the instrument actually read those places as zero. So the number has four significant figures: 6, 9, 0, 0."
    },
    {
      "type": "real",
      "q": "A grocer's balance shows the mass of a box as 2.30 kg. Two gold pieces of masses 20.15 g and 20.17 g are added to the box. Give (a) the total mass and (b) the difference in the masses of the two pieces, to correct significant figures.",
      "hint": "Use one unit for all three masses. For a sum or a difference, which rule decides where to round: significant figures or decimal places?",
      "answer": "(a) In kg: 2.30 + 0.02015 + 0.02017 = 2.34032 kg. For a sum, keep the fewest decimal places, which is two (from 2.30), so the total is 2.34 kg. The grocer's balance cannot see the extra grams beyond that. (b) 20.17 g − 20.15 g = 0.02 g, two decimal places, which leaves only one significant figure.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"40\" y=\"118\" width=\"210\" height=\"24\" rx=\"4\" class=\"fn\"/><rect x=\"40\" y=\"118\" width=\"210\" height=\"24\" rx=\"4\" class=\"k\"/><rect x=\"115\" y=\"124\" width=\"60\" height=\"14\" rx=\"2\" class=\"fw\"/><rect x=\"115\" y=\"124\" width=\"60\" height=\"14\" rx=\"2\" class=\"k1\"/><text x=\"145\" y=\"135\" text-anchor=\"middle\" class=\"tn\">2.30 kg</text><line x1=\"60\" y1=\"112\" x2=\"230\" y2=\"112\" class=\"k w3\"/><line x1=\"145\" y1=\"112\" x2=\"145\" y2=\"118\" class=\"k\"/><rect x=\"75\" y=\"70\" width=\"140\" height=\"42\" rx=\"2\" class=\"fs\"/><rect x=\"75\" y=\"70\" width=\"140\" height=\"42\" rx=\"2\" class=\"k\"/><text x=\"145\" y=\"98\" text-anchor=\"middle\" class=\"ts\">box</text><rect x=\"88\" y=\"56\" width=\"40\" height=\"14\" rx=\"2\" class=\"fo\"/><rect x=\"88\" y=\"56\" width=\"40\" height=\"14\" rx=\"2\" class=\"a\"/><rect x=\"162\" y=\"56\" width=\"40\" height=\"14\" rx=\"2\" class=\"fo\"/><rect x=\"162\" y=\"56\" width=\"40\" height=\"14\" rx=\"2\" class=\"a\"/><text x=\"108\" y=\"48\" text-anchor=\"middle\" class=\"to\">20.15 g</text><text x=\"182\" y=\"48\" text-anchor=\"middle\" class=\"to\">20.17 g</text><text x=\"145\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Total? Difference?</text></svg>",
      "cap": "A grocer’s balance and two gold pieces"
    },
    {
      "type": "predict",
      "q": "The speed $v$ of a wave on a stretched string depends on the tension $F$ in it and its mass per unit length $\\mu$. Predict the form of the formula using dimensions.",
      "hint": "Write $[F]$ and $[\\mu]$. You need $[LT^{-1}]$. Which combination makes the mass cancel?",
      "answer": "$[F] = [MLT^{-2}]$ and $[\\mu] = [ML^{-1}]$. Dividing, $[F/\\mu] = [L^2T^{-2}]$, and its square root is $[LT^{-1}]$, a speed. So $v = k\\sqrt{F/\\mu}$, where the pure number $k$ must come from experiment or theory (it turns out to be 1). A tighter string gives faster waves; a heavier string gives slower ones.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"10\" y=\"30\" width=\"12\" height=\"60\" class=\"fs\"/><rect x=\"10\" y=\"30\" width=\"12\" height=\"60\" class=\"k\"/><rect x=\"278\" y=\"30\" width=\"12\" height=\"60\" class=\"fs\"/><rect x=\"278\" y=\"30\" width=\"12\" height=\"60\" class=\"k\"/><path d=\"M22 70 L110 70 Q135 70 145 52 Q155 36 165 52 Q175 70 200 70 L278 70\" class=\"k\"/><line x1=\"60\" y1=\"70\" x2=\"30\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"240\" y1=\"70\" x2=\"270\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"40\" y=\"60\" text-anchor=\"middle\" class=\"to\">F</text><text x=\"258\" y=\"60\" text-anchor=\"middle\" class=\"to\">F</text><line x1=\"180\" y1=\"30\" x2=\"220\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"200\" y=\"22\" text-anchor=\"middle\" class=\"tn\">v = ?</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"ts\">μ = mass per unit length</text></svg>",
      "cap": "A stretched string: tension F, mass per metre μ"
    }
  ],
  "worked": [
    {
      "title": "60 J per minute in a new system of units",
      "level": "Board 3 marks · JEE Main",
      "q": "Find the value of 60 J per minute in a system that has 100 g as the unit of mass, 100 cm as the unit of length and 1 minute as the unit of time.",
      "hard": "The new units are a mix of bigger and smaller ones, and time enters with a power of $-3$, so it is easy to put a ratio upside down. A guess of the answer's size helps.",
      "steps": [
        {
          "move": "Read",
          "think": "Joule per minute is energy per time, which is power. 60 J in 60 s is 1 J/s, that is, 1 W. Much easier to start from 1 W in SI.",
          "write": "60 J/min = 1 W, so $n_1 = 1$ in SI."
        },
        {
          "move": "Recall",
          "think": "Dimensions of power: work over time, $[ML^2T^{-2}]/[T]$. And the rule for changing units: old unit over new unit, raised to each power.",
          "write": "$[P] = [ML^2T^{-3}]$; $n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^2 \\left[\\frac{T_1}{T_2}\\right]^{-3}$"
        },
        {
          "move": "Plan",
          "think": "Write each ratio as old over new in the same unit. Mass: 1 kg over 100 g = 1000 g over 100 g. Length: 1 m over 100 cm, which is 1. Time: 1 s over 60 s.",
          "write": "$\\frac{M_1}{M_2} = 10$, $\\frac{L_1}{L_2} = 1$, $\\frac{T_1}{T_2} = \\frac{1}{60}$"
        },
        {
          "move": "Do",
          "think": "The power $-3$ turns $\\frac{1}{60}$ into $60^3$. That is the big factor.",
          "write": "$n_2 = 1 \\times 10 \\times 1^2 \\times 60^3 = 10 \\times 216\\,000 = 2.16 \\times 10^6$",
          "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"6\" y=\"10\" width=\"74\" height=\"44\" rx=\"8\" class=\"fn\"/><text x=\"43\" y=\"29\" text-anchor=\"middle\" class=\"tn\">(10)¹</text><text x=\"43\" y=\"45\" text-anchor=\"middle\" class=\"ts\">mass</text><text x=\"88\" y=\"36\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"96\" y=\"10\" width=\"64\" height=\"44\" rx=\"8\" class=\"fn\"/><text x=\"128\" y=\"29\" text-anchor=\"middle\" class=\"tn\">(1)²</text><text x=\"128\" y=\"45\" text-anchor=\"middle\" class=\"ts\">length</text><text x=\"168\" y=\"36\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"176\" y=\"10\" width=\"96\" height=\"44\" rx=\"8\" class=\"fo\"/><text x=\"224\" y=\"29\" text-anchor=\"middle\" class=\"to\">(1/60)⁻³</text><text x=\"224\" y=\"45\" text-anchor=\"middle\" class=\"ts\">time</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"tg\">= 10 × 60³ = 2.16 × 10⁶</text></svg>",
          "cap": "Old over new, raised to each power"
        },
        {
          "move": "Check",
          "think": "Is the new unit of power small? It is 0.1 kg times 1 m² divided by a minute cubed, $\\frac{0.1}{216\\,000}$ W, which is tiny. A tiny unit must give a big number, so $2.16 \\times 10^6$ makes sense.",
          "write": "New unit $= \\frac{0.1 \\times 1^2}{60^3}$ W $\\approx 4.6 \\times 10^{-7}$ W, so 1 W $= 2.16 \\times 10^6$ new units ✓",
          "fig": "<svg viewBox=\"0 0 300 104\"><rect x=\"20\" y=\"18\" width=\"240\" height=\"20\" class=\"fn\"/><rect x=\"20\" y=\"18\" width=\"240\" height=\"20\" class=\"k1\"/><text x=\"140\" y=\"32\" text-anchor=\"middle\" class=\"tn\">1 W</text><rect x=\"20\" y=\"56\" width=\"3\" height=\"20\" class=\"fo\"/><rect x=\"20\" y=\"56\" width=\"3\" height=\"20\" class=\"a\"/><text x=\"32\" y=\"70\" text-anchor=\"start\" class=\"to\">new unit ≈ 4.6 × 10⁻⁷ W</text><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"tg\">1 W holds 2.16 × 10⁶ new units</text></svg>",
          "cap": "A tiny new unit means a big number"
        }
      ],
      "answer": "60 J per minute $= 2.16 \\times 10^6$ units of power in the new system.",
      "carry": "Turn the given value into a single SI quantity first, write its dimensions, then multiply by (old unit over new unit) to each power. Finish by asking: is the new unit bigger or smaller, and does the number move the opposite way?",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"26\" class=\"fn\"/><rect x=\"10\" y=\"36\" width=\"270\" height=\"52\" class=\"fw\"/><text x=\"40\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"105\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">mass</text><text x=\"175\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">length</text><text x=\"245\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">time</text><text x=\"40\" y=\"53.5\" text-anchor=\"middle\" class=\"tn\">SI</text><text x=\"105\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">1 kg</text><text x=\"175\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">1 m</text><text x=\"245\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">1 s</text><text x=\"40\" y=\"79.5\" text-anchor=\"middle\" class=\"to\">new</text><text x=\"105\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">100 g</text><text x=\"175\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">100 cm</text><text x=\"245\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">1 min</text><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"88\" class=\"m\"/><line x1=\"70\" y1=\"10\" x2=\"70\" y2=\"88\" class=\"m\"/><line x1=\"140\" y1=\"10\" x2=\"140\" y2=\"88\" class=\"m\"/><line x1=\"210\" y1=\"10\" x2=\"210\" y2=\"88\" class=\"m\"/><line x1=\"280\" y1=\"10\" x2=\"280\" y2=\"88\" class=\"m\"/><line x1=\"10\" y1=\"10\" x2=\"280\" y2=\"10\" class=\"m\"/><line x1=\"10\" y1=\"36\" x2=\"280\" y2=\"36\" class=\"m\"/><line x1=\"10\" y1=\"62\" x2=\"280\" y2=\"62\" class=\"m\"/><line x1=\"10\" y1=\"88\" x2=\"280\" y2=\"88\" class=\"m\"/></svg>",
      "cap": "Old units and new units"
    },
    {
      "title": "Period of an oscillating drop, from dimensions",
      "level": "Board 3 marks · JEE Main",
      "q": "A small liquid drop oscillates under surface tension. Its period $T$ may depend on the surface tension $S$, the density $\\rho$ and the radius $r$. Find how $T$ depends on them. ($[S] = [MT^{-2}]$.)",
      "hard": "There are three unknown powers, and one slip in a sign gives a formula that looks fine but is wrong. The method is short only if you set it up as a clean table.",
      "steps": [
        {
          "move": "Read",
          "think": "Three quantities, three unknown powers, and three base dimensions M, L, T. So the powers can be fixed exactly, but not the pure number in front.",
          "write": "Assume $T = k\\,S^a \\rho^b r^c$, $k$ a pure number."
        },
        {
          "move": "Recall",
          "think": "Surface tension is given. Density is mass over volume. Radius is a length.",
          "write": "$[S] = [MT^{-2}]$, $[\\rho] = [ML^{-3}]$, $[r] = [L]$"
        },
        {
          "move": "Plan",
          "think": "Put the dimensions in and collect the powers of M, L and T on the right. The left side is just $[T^1]$, so it has M to the power 0 and L to the power 0.",
          "write": "$[M^0L^0T^1] = [M^{a+b}\\,L^{-3b+c}\\,T^{-2a}]$",
          "fig": "<svg viewBox=\"0 0 260 128\"><rect x=\"20\" y=\"8\" width=\"220\" height=\"22\" class=\"fn\"/><rect x=\"20\" y=\"30\" width=\"220\" height=\"88\" class=\"fw\"/><text x=\"55\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"115\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\">M</text><text x=\"165\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"215\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\">T</text><text x=\"55\" y=\"45.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"115\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"165\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"215\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"55\" y=\"67.5\" text-anchor=\"middle\" class=\"tn\">ρ</text><text x=\"115\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"165\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−3</text><text x=\"215\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"55\" y=\"89.5\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"115\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"165\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"215\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"55\" y=\"111.5\" text-anchor=\"middle\" class=\"to\">T (left)</text><text x=\"115\" y=\"111.5\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"165\" y=\"111.5\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"215\" y=\"111.5\" text-anchor=\"middle\" class=\"to\">1</text><line x1=\"20\" y1=\"8\" x2=\"20\" y2=\"118\" class=\"m\"/><line x1=\"90\" y1=\"8\" x2=\"90\" y2=\"118\" class=\"m\"/><line x1=\"140\" y1=\"8\" x2=\"140\" y2=\"118\" class=\"m\"/><line x1=\"190\" y1=\"8\" x2=\"190\" y2=\"118\" class=\"m\"/><line x1=\"240\" y1=\"8\" x2=\"240\" y2=\"118\" class=\"m\"/><line x1=\"20\" y1=\"8\" x2=\"240\" y2=\"8\" class=\"m\"/><line x1=\"20\" y1=\"30\" x2=\"240\" y2=\"30\" class=\"m\"/><line x1=\"20\" y1=\"52\" x2=\"240\" y2=\"52\" class=\"m\"/><line x1=\"20\" y1=\"74\" x2=\"240\" y2=\"74\" class=\"m\"/><line x1=\"20\" y1=\"96\" x2=\"240\" y2=\"96\" class=\"m\"/><line x1=\"20\" y1=\"118\" x2=\"240\" y2=\"118\" class=\"m\"/></svg>",
          "cap": "One row per quantity, one column per base dimension"
        },
        {
          "move": "Do",
          "think": "Start with the equation that has one unknown: T gives $a$ at once. Then M gives $b$, then L gives $c$.",
          "write": "T: $-2a = 1 \\Rightarrow a = -\\frac{1}{2}$. M: $a + b = 0 \\Rightarrow b = \\frac{1}{2}$. L: $-3b + c = 0 \\Rightarrow c = \\frac{3}{2}$"
        },
        {
          "move": "Do",
          "think": "Put the powers back. Negative power means it goes to the bottom.",
          "write": "$T = k\\,\\rho^{1/2} r^{3/2} S^{-1/2} = k\\sqrt{\\dfrac{\\rho r^3}{S}}$"
        },
        {
          "move": "Check",
          "think": "$\\rho r^3$ is a mass, $[M]$. Dividing by $[MT^{-2}]$ leaves $[T^2]$, and the square root is $[T]$. Also sensible: a stronger surface tension pulls harder, so the drop should oscillate faster, and $S$ is on the bottom.",
          "write": "$\\sqrt{[M]/[MT^{-2}]} = [T]$ ✓",
          "fig": "<svg viewBox=\"0 0 300 96\"><rect x=\"6\" y=\"14\" width=\"72\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"42\" y=\"31\" text-anchor=\"middle\" class=\"tn\">ρ r³</text><text x=\"42\" y=\"47\" text-anchor=\"middle\" class=\"ts\">[M]</text><text x=\"88\" y=\"38\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"98\" y=\"14\" width=\"82\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"139\" y=\"31\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"139\" y=\"47\" text-anchor=\"middle\" class=\"ts\">[M T⁻²]</text><text x=\"190\" y=\"38\" text-anchor=\"middle\" class=\"t\">→</text><rect x=\"200\" y=\"14\" width=\"50\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"225\" y=\"38.5\" text-anchor=\"middle\" class=\"tn\">[T²]</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"tg\">√[T²] = [T], a time ✓</text></svg>",
          "cap": "The final formula has the dimension of time"
        }
      ],
      "answer": "$T = k\\sqrt{\\dfrac{\\rho r^3}{S}}$, where $k$ is a pure number that dimensions cannot find.",
      "carry": "Write the assumed power law, make a table of the powers of M, L and T, and solve first the equation with only one unknown. Always finish by checking that the final formula has the right dimensions and behaves sensibly.",
      "fig": "<svg viewBox=\"0 0 290 140\"><ellipse cx=\"90\" cy=\"70\" rx=\"50\" ry=\"42\" class=\"fn\"/><ellipse cx=\"90\" cy=\"70\" rx=\"50\" ry=\"42\" class=\"k\"/><ellipse cx=\"90\" cy=\"70\" rx=\"42\" ry=\"50\" class=\"m d\"/><line x1=\"90\" y1=\"70\" x2=\"138\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"116\" y=\"64\" text-anchor=\"middle\" class=\"tn\">r</text><circle cx=\"90\" cy=\"70\" r=\"3\" class=\"dot\"/><text x=\"205\" y=\"46\" text-anchor=\"middle\" class=\"t\">surface tension S</text><text x=\"205\" y=\"72\" text-anchor=\"middle\" class=\"t\">density ρ</text><text x=\"205\" y=\"98\" text-anchor=\"middle\" class=\"t\">radius r</text><text x=\"205\" y=\"124\" text-anchor=\"middle\" class=\"to\">period T = ?</text></svg>",
      "cap": "An oscillating drop: what can its period depend on?"
    },
    {
      "title": "A metal sheet: area and volume to correct figures",
      "level": "Board 3 marks (NCERT exercise)",
      "q": "The length, breadth and thickness of a rectangular metal sheet are 4.234 m, 1.005 m and 2.01 cm. Find its total surface area and its volume to correct significant figures.",
      "hard": "The values are in two units, and the area mixes multiplying with adding. Rounding in the middle of the work, or keeping all the calculator digits, are both common mistakes.",
      "steps": [
        {
          "move": "Read",
          "think": "A sheet is a flat box with six faces. The thickness is in cm, the rest in m, so convert first.",
          "write": "$l = 4.234$ m, $b = 1.005$ m, $t = 2.01$ cm $= 0.0201$ m"
        },
        {
          "move": "Recall",
          "think": "Total surface area of a box: two of each of the three face areas. Volume: the product of the three sides.",
          "write": "$A = 2(lb + bt + tl)$, $V = lbt$"
        },
        {
          "move": "Plan",
          "think": "Which value limits the precision? 4.234 and 1.005 have four significant figures; 2.01 has only three. The answers can have at most three. I will keep extra digits until the end.",
          "write": "Least precise: $t$ (3 significant figures). Round the answers to 3.",
          "fig": "<svg viewBox=\"0 0 290 136\"><rect x=\"15\" y=\"8\" width=\"260\" height=\"24\" class=\"fn\"/><rect x=\"15\" y=\"32\" width=\"260\" height=\"72\" class=\"fw\"/><text x=\"70\" y=\"24.5\" text-anchor=\"middle\" class=\"tn\">value</text><text x=\"200\" y=\"24.5\" text-anchor=\"middle\" class=\"tn\">significant figures</text><text x=\"70\" y=\"48.5\" text-anchor=\"middle\" class=\"t\">4.234 m</text><text x=\"200\" y=\"48.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"70\" y=\"72.5\" text-anchor=\"middle\" class=\"t\">1.005 m</text><text x=\"200\" y=\"72.5\" text-anchor=\"middle\" class=\"t\">4</text><text x=\"70\" y=\"96.5\" text-anchor=\"middle\" class=\"to\">2.01 cm</text><text x=\"200\" y=\"96.5\" text-anchor=\"middle\" class=\"to\">3</text><line x1=\"15\" y1=\"8\" x2=\"15\" y2=\"104\" class=\"m\"/><line x1=\"125\" y1=\"8\" x2=\"125\" y2=\"104\" class=\"m\"/><line x1=\"275\" y1=\"8\" x2=\"275\" y2=\"104\" class=\"m\"/><line x1=\"15\" y1=\"8\" x2=\"275\" y2=\"8\" class=\"m\"/><line x1=\"15\" y1=\"32\" x2=\"275\" y2=\"32\" class=\"m\"/><line x1=\"15\" y1=\"56\" x2=\"275\" y2=\"56\" class=\"m\"/><line x1=\"15\" y1=\"80\" x2=\"275\" y2=\"80\" class=\"m\"/><line x1=\"15\" y1=\"104\" x2=\"275\" y2=\"104\" class=\"m\"/><text x=\"145\" y=\"126\" text-anchor=\"middle\" class=\"tg\">answers to 3 significant figures</text></svg>",
          "cap": "The least precise value sets the limit"
        },
        {
          "move": "Do",
          "think": "Work out the three face areas with spare digits, add, double. Then the volume.",
          "write": "$lb = 4.25517$, $bt = 0.0202005$, $tl = 0.0851034$; $A = 2 \\times 4.3604739 = 8.7209$ m² $\\to 8.72$ m². $V = 0.085529$ m³ $\\to 0.0855$ m³"
        },
        {
          "move": "Check",
          "think": "Rough check: the big faces dominate, $2 \\times 4.2 \\times 1 \\approx 8.5$ m², close to 8.72. Volume: $4.2 \\times 1 \\times 0.02 = 0.084$ m³, close to 0.0855. In 0.0855 the leading zeros do not count, so it has three figures: 8, 5, 5.",
          "write": "$A = 8.72$ m², $V = 0.0855$ m³ (3 significant figures each) ✓"
        }
      ],
      "answer": "Total surface area $= 8.72$ m² and volume $= 0.0855$ m³, each to three significant figures, set by the thickness 2.01 cm.",
      "carry": "Convert to one unit, find the least precise measurement, carry spare digits through the working and round only once, at the end.",
      "fig": "<svg viewBox=\"0 0 300 140\"><polygon points=\"15,72 150,72 195,44 60,44\" class=\"fs\"/><polygon points=\"15,72 150,72 195,44 60,44\" class=\"k\"/><polygon points=\"15,72 150,72 150,86 15,86\" class=\"fn\"/><polygon points=\"15,72 150,72 150,86 15,86\" class=\"k\"/><polygon points=\"150,72 195,44 195,58 150,86\" class=\"fn\"/><polygon points=\"150,72 195,44 195,58 150,86\" class=\"k\"/><text x=\"82\" y=\"106\" text-anchor=\"middle\" class=\"tn\">l = 4.234 m</text><text x=\"202\" y=\"60\" text-anchor=\"start\" class=\"tn\">b = 1.005 m</text><line x1=\"198\" y1=\"106\" x2=\"155\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"202\" y=\"118\" text-anchor=\"start\" class=\"to\">t = 2.01 cm</text><text x=\"82\" y=\"132\" text-anchor=\"middle\" class=\"ts\">Area and volume?</text></svg>",
      "cap": "A thin sheet: two sides in metres, the thickness in centimetres"
    }
  ],
  "stuck": [
    {
      "move": "Make a table of powers",
      "how": "When a relation must be built from dimensions, write each quantity as a row of powers of M, L and T. The table turns words into three small equations.",
      "eg": "For $T = k\\,S^a \\rho^b r^c$: columns M, L, T; rows $S$ (1, 0, −2), $\\rho$ (1, −3, 0), $r$ (0, 1, 0).",
      "fig": "<svg viewBox=\"0 0 260 108\"><rect x=\"20\" y=\"8\" width=\"220\" height=\"22\" class=\"fn\"/><rect x=\"20\" y=\"30\" width=\"220\" height=\"66\" class=\"fw\"/><text x=\"55\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"115\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\">M</text><text x=\"165\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"215\" y=\"23.5\" text-anchor=\"middle\" class=\"tn\">T</text><text x=\"55\" y=\"45.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"115\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"165\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"215\" y=\"45.5\" text-anchor=\"middle\" class=\"t\">−2</text><text x=\"55\" y=\"67.5\" text-anchor=\"middle\" class=\"tn\">ρ</text><text x=\"115\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"165\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">−3</text><text x=\"215\" y=\"67.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"55\" y=\"89.5\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"115\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"165\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"215\" y=\"89.5\" text-anchor=\"middle\" class=\"t\">0</text><line x1=\"20\" y1=\"8\" x2=\"20\" y2=\"96\" class=\"m\"/><line x1=\"90\" y1=\"8\" x2=\"90\" y2=\"96\" class=\"m\"/><line x1=\"140\" y1=\"8\" x2=\"140\" y2=\"96\" class=\"m\"/><line x1=\"190\" y1=\"8\" x2=\"190\" y2=\"96\" class=\"m\"/><line x1=\"240\" y1=\"8\" x2=\"240\" y2=\"96\" class=\"m\"/><line x1=\"20\" y1=\"8\" x2=\"240\" y2=\"8\" class=\"m\"/><line x1=\"20\" y1=\"30\" x2=\"240\" y2=\"30\" class=\"m\"/><line x1=\"20\" y1=\"52\" x2=\"240\" y2=\"52\" class=\"m\"/><line x1=\"20\" y1=\"74\" x2=\"240\" y2=\"74\" class=\"m\"/><line x1=\"20\" y1=\"96\" x2=\"240\" y2=\"96\" class=\"m\"/></svg>",
      "cap": "Rows are quantities, columns are M, L, T"
    },
    {
      "move": "Check the units of every term",
      "how": "Write the unit (or the dimensions) under each term of an equation. A term that does not match tells you the equation, or your working, is wrong.",
      "eg": "In $v = u + at^2$, the term $at^2$ is in m, not m/s, so the equation must be wrong.",
      "fig": "<svg viewBox=\"0 0 280 100\"><text x=\"30\" y=\"34\" text-anchor=\"middle\" class=\"tn\">v</text><text x=\"60\" y=\"34\" text-anchor=\"middle\" class=\"t\">=</text><text x=\"90\" y=\"34\" text-anchor=\"middle\" class=\"tn\">u</text><text x=\"122\" y=\"34\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"170\" y=\"34\" text-anchor=\"middle\" class=\"tn\">at²</text><text x=\"30\" y=\"60\" text-anchor=\"middle\" class=\"ts\">m/s</text><text x=\"90\" y=\"60\" text-anchor=\"middle\" class=\"ts\">m/s</text><text x=\"170\" y=\"60\" text-anchor=\"middle\" class=\"tr\">(m/s²)(s²) = m</text><text x=\"140\" y=\"90\" text-anchor=\"middle\" class=\"tn\">m ≠ m/s, so the equation is wrong</text></svg>",
      "cap": "One term has the wrong unit"
    },
    {
      "move": "Try a simple number",
      "how": "If you forget which way a conversion goes, test it on a case you know for certain.",
      "eg": "Is 1 m² equal to 100 cm² or $10^4$ cm²? A square 1 m by 1 m is 100 cm by 100 cm, so it is $10^4$ cm².",
      "fig": "<svg viewBox=\"0 0 280 150\"><rect x=\"60\" y=\"20\" width=\"110\" height=\"110\" class=\"fn\"/><rect x=\"60\" y=\"20\" width=\"110\" height=\"110\" class=\"k\"/><line x1=\"71\" y1=\"20\" x2=\"71\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"31\" x2=\"170\" y2=\"31\" class=\"m\"/><line x1=\"82\" y1=\"20\" x2=\"82\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"42\" x2=\"170\" y2=\"42\" class=\"m\"/><line x1=\"93\" y1=\"20\" x2=\"93\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"53\" x2=\"170\" y2=\"53\" class=\"m\"/><line x1=\"104\" y1=\"20\" x2=\"104\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"64\" x2=\"170\" y2=\"64\" class=\"m\"/><line x1=\"115\" y1=\"20\" x2=\"115\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"75\" x2=\"170\" y2=\"75\" class=\"m\"/><line x1=\"126\" y1=\"20\" x2=\"126\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"86\" x2=\"170\" y2=\"86\" class=\"m\"/><line x1=\"137\" y1=\"20\" x2=\"137\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"97\" x2=\"170\" y2=\"97\" class=\"m\"/><line x1=\"148\" y1=\"20\" x2=\"148\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"108\" x2=\"170\" y2=\"108\" class=\"m\"/><line x1=\"159\" y1=\"20\" x2=\"159\" y2=\"130\" class=\"m\"/><line x1=\"60\" y1=\"119\" x2=\"170\" y2=\"119\" class=\"m\"/><text x=\"115\" y=\"146\" text-anchor=\"middle\" class=\"tn\">100 cm</text><text x=\"54\" y=\"79\" text-anchor=\"end\" class=\"tn\">100 cm</text><text x=\"228\" y=\"60\" text-anchor=\"middle\" class=\"tn\">1 m² =</text><text x=\"228\" y=\"82\" text-anchor=\"middle\" class=\"t\">100 × 100 cm²</text><text x=\"228\" y=\"108\" text-anchor=\"middle\" class=\"tg\">= 10⁴ cm²</text></svg>",
      "cap": "A 1 m square is 100 cm on each side"
    },
    {
      "move": "Borrow a formula you know",
      "how": "To get the dimensions of an unfamiliar quantity, find any formula that contains it and solve for it.",
      "eg": "Pressure from $p = F/A$: $[MLT^{-2}]/[L^2] = [ML^{-1}T^{-2}]$. Energy from $\\frac{1}{2}mv^2$: $[ML^2T^{-2}]$.",
      "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"10\" y=\"12\" width=\"70\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"45\" y=\"29\" text-anchor=\"middle\" class=\"tn\">F</text><text x=\"45\" y=\"45\" text-anchor=\"middle\" class=\"ts\">[M L T⁻²]</text><text x=\"92\" y=\"36\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"104\" y=\"12\" width=\"60\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"134\" y=\"29\" text-anchor=\"middle\" class=\"tn\">A</text><text x=\"134\" y=\"45\" text-anchor=\"middle\" class=\"ts\">[L²]</text><text x=\"176\" y=\"36\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"188\" y=\"12\" width=\"102\" height=\"40\" rx=\"8\" class=\"fg\"/><text x=\"239\" y=\"29\" text-anchor=\"middle\" class=\"tg\">p</text><text x=\"239\" y=\"45\" text-anchor=\"middle\" class=\"ts\">[M L⁻¹ T⁻²]</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"ts\">Borrow p = F/A to get [p]</text></svg>",
      "cap": "Pressure is force per area, so its dimensions follow"
    },
    {
      "move": "Work backwards from the unit you need",
      "how": "Ask what unit the answer must have, then see which combination of the given quantities can give it.",
      "eg": "A time from $l$ (m) and $g$ (m/s²): $l/g$ is in s², so the only choice is $\\sqrt{l/g}$.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"40\" rx=\"8\" class=\"fo\"/><text x=\"50\" y=\"27\" text-anchor=\"middle\" class=\"to\">need</text><text x=\"50\" y=\"43\" text-anchor=\"middle\" class=\"ts\">a time, s</text><rect x=\"110\" y=\"10\" width=\"80\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"27\" text-anchor=\"middle\" class=\"tn\">l / g</text><text x=\"150\" y=\"43\" text-anchor=\"middle\" class=\"ts\">m ÷ m/s² = s²</text><rect x=\"210\" y=\"10\" width=\"80\" height=\"40\" rx=\"8\" class=\"fg\"/><text x=\"250\" y=\"27\" text-anchor=\"middle\" class=\"tg\">√(l/g)</text><text x=\"250\" y=\"43\" text-anchor=\"middle\" class=\"ts\">s ✓</text><line x1=\"90\" y1=\"30\" x2=\"108\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"190\" y1=\"30\" x2=\"208\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"ts\">Only one combination gives seconds</text></svg>",
      "cap": "Start from the unit the answer needs"
    },
    {
      "move": "Rewrite in scientific notation",
      "how": "When zeros confuse you, write the number as $a \\times 10^b$. Only the digits of $a$ count.",
      "eg": "0.002308 becomes $2.308 \\times 10^{-3}$: four significant figures, and the leading zeros are gone.",
      "fig": "<svg viewBox=\"0 0 290 100\"><text x=\"70\" y=\"34\" text-anchor=\"middle\" class=\"tn\">0.002308</text><line x1=\"124\" y1=\"30\" x2=\"156\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"170\" y=\"34\" text-anchor=\"start\" class=\"tg\">2.308</text><text x=\"212\" y=\"34\" text-anchor=\"start\" class=\"t\">× 10⁻³</text><text x=\"200\" y=\"62\" text-anchor=\"middle\" class=\"tg\">4 significant figures</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"ts\">the zeros only place the decimal point</text></svg>",
      "cap": "Leading zeros vanish; the digits of a count"
    }
  ],
  "checks": [
    "Every term joined by + or − must have the same dimensions, and the argument of sin, cos, log or an exponential must be dimensionless.",
    "A bigger unit gives a smaller number: 1 km = 1000 m, and 1 N = $10^5$ dyne.",
    "Square or cube the conversion factor with the unit: 1 m² = $10^4$ cm², 1 m³ = $10^6$ cm³.",
    "Round off only at the end, to the least precise measured value; exact numbers such as 2 and $\\pi$ do not limit the answer."
  ],
  "life": {
    "examples": [
      {
        "title": "Converting an area",
        "q": "How many square centimetres are there in 1 m²? Convert 2.5 m² into cm².",
        "life": "Floor tiles: a room 3 m by 3 m needs 25 tiles that are 60 cm by 60 cm, because you fit 5 tiles along each side and 5 × 5 = 25. You count along both sides, then multiply.",
        "solve": "The real thing says: count along each side, then multiply, so an area conversion factor is squared. Prove it: 1 m = 100 cm, so 1 m² = (100 cm)² = $10^4$ cm², and 2.5 m² = $2.5 \\times 10^4$ cm². Check with the tiles: 9 m² ÷ 0.36 m² = 25 ✓.",
        "cap": "5 tiles along each side make 25 tiles in all",
        "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"20\" y=\"15\" width=\"135\" height=\"135\" class=\"fs\"/><rect x=\"20\" y=\"15\" width=\"135\" height=\"135\" class=\"k\"/><line x1=\"47\" y1=\"15\" x2=\"47\" y2=\"150\" class=\"m\"/><line x1=\"20\" y1=\"42\" x2=\"155\" y2=\"42\" class=\"m\"/><line x1=\"74\" y1=\"15\" x2=\"74\" y2=\"150\" class=\"m\"/><line x1=\"20\" y1=\"69\" x2=\"155\" y2=\"69\" class=\"m\"/><line x1=\"101\" y1=\"15\" x2=\"101\" y2=\"150\" class=\"m\"/><line x1=\"20\" y1=\"96\" x2=\"155\" y2=\"96\" class=\"m\"/><line x1=\"128\" y1=\"15\" x2=\"128\" y2=\"150\" class=\"m\"/><line x1=\"20\" y1=\"123\" x2=\"155\" y2=\"123\" class=\"m\"/><rect x=\"20\" y=\"15\" width=\"27\" height=\"27\" class=\"fo\"/><rect x=\"20\" y=\"15\" width=\"27\" height=\"27\" class=\"a\"/><text x=\"87\" y=\"166\" text-anchor=\"middle\" class=\"tn\">3 m (5 tiles)</text><text x=\"172\" y=\"34\" text-anchor=\"start\" class=\"ts\">one tile:</text><text x=\"172\" y=\"52\" text-anchor=\"start\" class=\"to\">60 cm × 60 cm</text><text x=\"172\" y=\"90\" text-anchor=\"start\" class=\"tg\">5 × 5 = 25 tiles</text><text x=\"172\" y=\"116\" text-anchor=\"start\" class=\"tn\">1 m² = 10⁴ cm²</text></svg>"
      },
      {
        "title": "A pendulum from dimensions",
        "q": "The period $T$ of a simple pendulum may depend on its length $l$, the mass $m$ of the bob and $g$. Use dimensions to find how.",
        "life": "On a playground swing, a longer chain gives slower swings, while a heavier child and a lighter child on the same swing take about the same time for one swing.",
        "solve": "The real thing says: longer means slower, and mass does not matter. Prove it: $T = k\\,l^a m^b g^c$ gives $[T] = [L]^a[M]^b[LT^{-2}]^c$. M: $b = 0$. T: $-2c = 1$, so $c = -\\frac{1}{2}$. L: $a + c = 0$, so $a = \\frac{1}{2}$. Hence $T = k\\sqrt{l/g}$: it grows with $l$ and has no $m$ in it.",
        "cap": "Longer chain, slower swing; the mass drops out",
        "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"20\" y1=\"16\" x2=\"270\" y2=\"16\" class=\"k\"/><line x1=\"70\" y1=\"16\" x2=\"70\" y2=\"96\" class=\"k1\"/><rect x=\"54\" y=\"96\" width=\"32\" height=\"8\" rx=\"2\" class=\"fo\"/><rect x=\"54\" y=\"96\" width=\"32\" height=\"8\" rx=\"2\" class=\"k1\"/><text x=\"70\" y=\"124\" text-anchor=\"middle\" class=\"ts\">short l</text><text x=\"70\" y=\"142\" text-anchor=\"middle\" class=\"tn\">quick</text><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"136\" class=\"k1\"/><rect x=\"184\" y=\"136\" width=\"32\" height=\"8\" rx=\"2\" class=\"fo\"/><rect x=\"184\" y=\"136\" width=\"32\" height=\"8\" rx=\"2\" class=\"k1\"/><text x=\"210\" y=\"80\" text-anchor=\"start\" class=\"tn\">l</text><text x=\"200\" y=\"162\" text-anchor=\"middle\" class=\"tn\">long l: slow</text><line x1=\"254\" y1=\"104\" x2=\"254\" y2=\"140\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"262\" y=\"128\" text-anchor=\"start\" class=\"tn\">g</text><text x=\"135\" y=\"64\" text-anchor=\"middle\" class=\"tg\">T ∝ √(l/g)</text></svg>"
      },
      {
        "title": "Trailing zeros count",
        "q": "How many significant figures are there in 37.0 and in 0.0370? Why does the last zero count?",
        "life": "A digital clinical thermometer shows 37.0 °C, not just 37. The 0 is a reading: the thermometer measured to the nearest 0.1 °C and found that place to be 0.",
        "solve": "The real thing says: the final 0 is a measured digit, so it counts. Prove it: write each number in scientific notation. 37.0 = $3.70 \\times 10^1$ and 0.0370 = $3.70 \\times 10^{-2}$. Each has three significant figures: the leading zeros of 0.0370 disappear, but the trailing zero stays.",
        "cap": "The last 0 is a measured digit, not decoration",
        "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"30\" y=\"30\" width=\"200\" height=\"60\" rx=\"12\" class=\"fn\"/><rect x=\"30\" y=\"30\" width=\"200\" height=\"60\" rx=\"12\" class=\"k\"/><rect x=\"54\" y=\"42\" width=\"120\" height=\"36\" rx=\"4\" class=\"fw\"/><rect x=\"54\" y=\"42\" width=\"120\" height=\"36\" rx=\"4\" class=\"k1\"/><text x=\"127\" y=\"68\" text-anchor=\"end\" class=\"tn\">37.</text><text x=\"128\" y=\"68\" text-anchor=\"start\" class=\"to\">0</text><text x=\"142\" y=\"68\" text-anchor=\"start\" class=\"ts\">°C</text><rect x=\"230\" y=\"48\" width=\"40\" height=\"24\" rx=\"6\" class=\"fs\"/><rect x=\"230\" y=\"48\" width=\"40\" height=\"24\" rx=\"6\" class=\"k\"/><line x1=\"132\" y1=\"104\" x2=\"132\" y2=\"82\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"134\" y=\"122\" text-anchor=\"middle\" class=\"to\">measured to 0.1 °C</text><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"tg\">3 significant figures</text></svg>"
      }
    ]
  }
};
