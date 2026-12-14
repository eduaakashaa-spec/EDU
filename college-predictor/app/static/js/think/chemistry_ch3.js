/* Chemistry Studio (Class 12), Chapter 3 Chemical Kinetics: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry",
  "id": "ch3",
  "model": {
    "name": "Rate, order, clock, temperature",
    "idea": "Every kinetics question asks how fast a concentration changes and what controls that speed. Write one rate for the whole reaction, find the order from experiment, use the integrated law and half-life that match that order, and bring in Arrhenius when the temperature or the barrier changes.",
    "steps": [
      {
        "k": "Write one rate",
        "ask": "How fast does each species change, and how do I turn them into one rate?",
        "tip": "Divide each rate of change by its coefficient, with a minus sign for reactants: $r = -\\dfrac{1}{a}\\dfrac{d[A]}{dt} = \\dfrac{1}{c}\\dfrac{d[C]}{dt}$."
      },
      {
        "k": "Find the order from data",
        "ask": "Which two experiments differ in only one concentration?",
        "tip": "Divide their rates: $\\dfrac{r_2}{r_1} = \\left(\\dfrac{[A]_2}{[A]_1}\\right)^m$. Never read the order from the balanced equation."
      },
      {
        "k": "Match the clock to the order",
        "ask": "Zero order or first order? Which graph is a straight line?",
        "tip": "Zero order: $[A]$ falls linearly and $t_{1/2} = [A]_0/2k$. First order: $\\ln[A]$ falls linearly and $t_{1/2} = 0.693/k$, the same at every stage."
      },
      {
        "k": "Bring in temperature",
        "ask": "Is $k$ given at two temperatures, or does a catalyst change the barrier?",
        "tip": "$\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$ with $T$ in kelvin and $E_a$ in J/mol."
      },
      {
        "k": "Check units and direction",
        "ask": "Does the unit of $k$ match the order? Is $k$ bigger at the higher temperature?",
        "tip": "Zero order: mol L⁻¹ s⁻¹. First order: s⁻¹. Second order: L mol⁻¹ s⁻¹."
      }
    ],
    "cues": [
      [
        "rate of formation of one species compared with another",
        "divide each rate by its coefficient in the balanced equation"
      ],
      [
        "a table of initial concentrations and rates",
        "pick two rows where only one concentration changes, and divide"
      ],
      [
        "half-life, percentage completed, radioactive decay",
        "first order: $k = \\dfrac{2.303}{t}\\log\\dfrac{[A]_0}{[A]}$ and $t_{1/2} = \\dfrac{0.693}{k}$"
      ],
      [
        "the unit of $k$ is given",
        "read the order from it: $(\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}$"
      ],
      [
        "rate at two temperatures, or doubles for a 10 K rise",
        "Arrhenius with two temperatures; $A$ cancels"
      ],
      [
        "a mechanism with a slow step",
        "the slow step decides the rate law"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"40\" y1=\"165\" x2=\"40\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"165\" x2=\"280\" y2=\"165\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"28\" text-anchor=\"end\" class=\"tn\">[R]</text><text x=\"280\" y=\"183\" text-anchor=\"end\" class=\"ts\">time</text><polyline points=\"40,35 45.8,45 51.5,54.2 57.3,62.6 63,70.5 68.8,77.7 74.5,84.4 80.3,90.6 86,96.3 91.8,101.6 97.5,106.4 103.3,110.9 109,115.1 114.8,118.9 120.5,122.4 126.3,125.7 132,128.7 137.8,131.5 143.5,134 149.3,136.4 155,138.6 160.8,140.6 166.5,142.5 172.3,144.2 178,145.8 183.8,147.3 189.5,148.6 195.3,149.9 201,151 206.8,152.1 212.5,153.1 218.3,154 224,154.9 229.8,155.6 235.5,156.4 241.3,157 247,157.6 252.8,158.2 258.5,158.7 264.3,159.2 270,159.6\" class=\"a\"/><line x1=\"35\" y1=\"43.8\" x2=\"125\" y2=\"136.9\" class=\"k d\"/><circle cx=\"80\" cy=\"90.3\" r=\"5\" class=\"dot\"/><text x=\"120\" y=\"62\" text-anchor=\"start\" class=\"to\">rate = − slope</text><circle cx=\"180\" cy=\"146.3\" r=\"5\" class=\"dot\"/><text x=\"188\" y=\"136\" text-anchor=\"start\" class=\"ts\">flatter: slower</text><text x=\"160\" y=\"192\" text-anchor=\"middle\" class=\"ts\">order and k decide the shape</text></svg>",
    "cap": "The rate at any moment is minus the slope of the tangent; it falls as the reactant is used up"
  },
  "critical": [
    {
      "type": "why",
      "q": "For 2NO + O₂ → 2NO₂ the rate law happens to be $r = k[\\text{NO}]^2[\\text{O}_2]$. Why can't we say in general that the order comes from the balanced equation, while the molecularity of an elementary step can be read straight from it?",
      "hint": "Is the balanced equation a picture of what actually collides, or just of what goes in and what comes out? Think of KClO₃ + 6FeSO₄ + 3H₂SO₄, which shows ten molecules reacting.",
      "answer": "A balanced equation only shows the starting materials and products. Most reactions happen in several steps, and the rate is set by the slowest step, which the overall equation does not show, so the order has to be found by experiment. The reaction of KClO₃ with FeSO₄ shows ten molecules but is second order. Molecularity applies only to one elementary step, which is an actual collision, so it can be read from that step's equation.",
      "fig": "<svg viewBox=\"0 0 290 160\"><circle cx=\"145\" cy=\"75\" r=\"10\" class=\"fo\"/><circle cx=\"145\" cy=\"75\" r=\"10\" class=\"a\"/><text x=\"145\" y=\"79\" text-anchor=\"middle\" class=\"to\">?</text><circle cx=\"60\" cy=\"30\" r=\"8\" class=\"fn\"/><circle cx=\"60\" cy=\"30\" r=\"8\" class=\"k1\"/><line x1=\"72.75\" y1=\"36.75\" x2=\"121.19999999999999\" y2=\"62.4\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"100\" cy=\"18\" r=\"8\" class=\"fn\"/><circle cx=\"100\" cy=\"18\" r=\"8\" class=\"k1\"/><line x1=\"106.75\" y1=\"26.549999999999997\" x2=\"132.4\" y2=\"59.04\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"190\" cy=\"18\" r=\"8\" class=\"fn\"/><circle cx=\"190\" cy=\"18\" r=\"8\" class=\"k1\"/><line x1=\"183.25\" y1=\"26.549999999999997\" x2=\"157.6\" y2=\"59.04\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"230\" cy=\"30\" r=\"8\" class=\"fn\"/><circle cx=\"230\" cy=\"30\" r=\"8\" class=\"k1\"/><line x1=\"217.25\" y1=\"36.75\" x2=\"168.8\" y2=\"62.4\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"255\" cy=\"75\" r=\"8\" class=\"fn\"/><circle cx=\"255\" cy=\"75\" r=\"8\" class=\"k1\"/><line x1=\"238.5\" y1=\"75\" x2=\"175.8\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"230\" cy=\"120\" r=\"8\" class=\"fn\"/><circle cx=\"230\" cy=\"120\" r=\"8\" class=\"k1\"/><line x1=\"217.25\" y1=\"113.25\" x2=\"168.8\" y2=\"87.6\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"190\" cy=\"132\" r=\"8\" class=\"fn\"/><circle cx=\"190\" cy=\"132\" r=\"8\" class=\"k1\"/><line x1=\"183.25\" y1=\"123.45\" x2=\"157.6\" y2=\"90.96000000000001\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"100\" cy=\"132\" r=\"8\" class=\"fn\"/><circle cx=\"100\" cy=\"132\" r=\"8\" class=\"k1\"/><line x1=\"106.75\" y1=\"123.45\" x2=\"132.4\" y2=\"90.96000000000001\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"60\" cy=\"120\" r=\"8\" class=\"fn\"/><circle cx=\"60\" cy=\"120\" r=\"8\" class=\"k1\"/><line x1=\"72.75\" y1=\"113.25\" x2=\"121.19999999999999\" y2=\"87.6\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"35\" cy=\"75\" r=\"8\" class=\"fn\"/><circle cx=\"35\" cy=\"75\" r=\"8\" class=\"k1\"/><line x1=\"51.5\" y1=\"75\" x2=\"114.2\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"145\" y=\"155\" text-anchor=\"middle\" class=\"ts\">KClO₃ + 6FeSO₄ + 3H₂SO₄: ten molecules</text></svg>",
      "cap": "Ten molecules hitting each other at the same instant?"
    },
    {
      "type": "why",
      "q": "A 10 K rise from 298 K raises the number of collisions per second by less than 2%, yet it often doubles the rate. Why?",
      "hint": "Not every collision reacts. Which collisions do? Think about how the share of molecules with energy above $E_a$ changes with temperature.",
      "answer": "Only collisions with energy of at least $E_a$ lead to reaction, and the fraction of such molecules is about $e^{-E_a/RT}$. This fraction is very sensitive to temperature: on the energy distribution curve, the tail beyond $E_a$ grows a lot when the curve flattens and spreads to the right. For $E_a$ about 53 kJ/mol, going from 298 K to 308 K doubles this fraction, while the collision frequency rises only by about 1.7%.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"80\" y=\"20\" text-anchor=\"middle\" class=\"ts\">collisions per second</text><rect x=\"30\" y=\"40\" width=\"100\" height=\"24\" class=\"fn\"/><rect x=\"30\" y=\"40\" width=\"100\" height=\"24\" class=\"k1\"/><text x=\"80\" y=\"57\" text-anchor=\"middle\" class=\"tn\">298 K</text><rect x=\"30\" y=\"74\" width=\"102\" height=\"24\" class=\"fn\"/><rect x=\"30\" y=\"74\" width=\"102\" height=\"24\" class=\"k1\"/><text x=\"81\" y=\"91\" text-anchor=\"middle\" class=\"tn\">308 K</text><text x=\"80\" y=\"118\" text-anchor=\"middle\" class=\"ts\">up about 1.7%</text><text x=\"220\" y=\"20\" text-anchor=\"middle\" class=\"ts\">rate</text><rect x=\"190\" y=\"40\" width=\"30\" height=\"24\" class=\"fo\"/><rect x=\"190\" y=\"40\" width=\"30\" height=\"24\" class=\"a\"/><rect x=\"190\" y=\"74\" width=\"60\" height=\"24\" class=\"fo\"/><rect x=\"190\" y=\"74\" width=\"60\" height=\"24\" class=\"a\"/><text x=\"226\" y=\"57\" text-anchor=\"start\" class=\"ts\">298 K</text><text x=\"256\" y=\"91\" text-anchor=\"start\" class=\"ts\">308 K</text><text x=\"220\" y=\"118\" text-anchor=\"middle\" class=\"to\">about × 2</text><text x=\"145\" y=\"142\" text-anchor=\"middle\" class=\"tn\">Why the big difference?</text></svg>",
      "cap": "Collisions barely change, yet the rate doubles"
    },
    {
      "type": "predict",
      "q": "The half-life of a first-order reaction is 20 minutes. Predict, without using logarithms, how long it takes for 75% of the reactant to react, and for 87.5% to react.",
      "hint": "After one half-life, what fraction is left? What fraction is left after the next one? Is the half-life the same each time for first order?",
      "answer": "For first order the half-life does not depend on how much is left. After one half-life 50% is left, after two 25% is left (75% reacted), after three 12.5% is left (87.5% reacted). So 75% takes $2 \\times 20 = 40$ minutes and 87.5% takes $3 \\times 20 = 60$ minutes.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"28\" text-anchor=\"end\" class=\"tn\">[A]</text><text x=\"280\" y=\"158\" text-anchor=\"end\" class=\"ts\">time (min)</text><polyline points=\"40,30 45.6,38.3 51.3,45.9 56.9,52.9 62.5,59.5 68.1,65.5 73.8,71.1 79.4,76.3 85,81.1 90.6,85.5 96.3,89.6 101.9,93.3 107.5,96.8 113.1,100.1 118.8,103.1 124.4,105.8 130,108.4 135.6,110.8 141.3,113 146.9,115 152.5,116.9 158.1,118.6 163.8,120.2 169.4,121.7 175,123.1 180.6,124.3 186.3,125.5 191.9,126.6 197.5,127.6 203.1,128.5 208.8,129.4 214.4,130.2 220,130.9 225.6,131.6 231.3,132.2 236.9,132.8 242.5,133.4 248.1,133.9 253.8,134.3 259.4,134.7 265,135.1\" class=\"a\"/><path d=\"M40 85H90V140\" class=\"m d\"/><circle cx=\"90\" cy=\"85\" r=\"4\" class=\"dot\"/><text x=\"90\" y=\"158\" text-anchor=\"middle\" class=\"tn\">20</text><text x=\"98\" y=\"80\" text-anchor=\"start\" class=\"to\">50% left</text><text x=\"200\" y=\"60\" text-anchor=\"middle\" class=\"to\">25% left at ?</text></svg>",
      "cap": "First order: t½ = 20 min. When is 75% gone?"
    },
    {
      "type": "whatif",
      "q": "What happens to the half-life if the initial concentration is doubled, (a) for a zero-order reaction and (b) for a first-order reaction?",
      "hint": "Write $t_{1/2}$ for each order. Does $[A]_0$ appear in it?",
      "answer": "(a) Zero order: $t_{1/2} = [A]_0/2k$, so doubling $[A]_0$ doubles the half-life. The reactant is used up at a constant rate, so twice as much takes twice as long to halve. (b) First order: $t_{1/2} = 0.693/k$ does not contain $[A]_0$, so the half-life stays the same: the rate doubles exactly as the amount doubles."
    },
    {
      "type": "flaw",
      "q": "A student writes: \"A catalyst lowers the activation energy, so the forward reaction speeds up more than the backward one, and the catalyst shifts the equilibrium to give more product.\" Where is the flaw?",
      "hint": "Draw the energy profile with and without the catalyst. Which barriers get lower, and do the energies of the reactants and products move?",
      "answer": "A catalyst gives a new path with a lower barrier, and that path is the same in both directions, so it lowers the forward and backward activation energies by the same amount. Both reactions speed up by the same factor, so equilibrium is reached faster but the equilibrium constant and the yield do not change. The energies of the reactants and products do not change either, so $\\Delta H$ and $\\Delta G$ stay the same.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"23\" text-anchor=\"end\" class=\"tn\">E</text><text x=\"280\" y=\"168\" text-anchor=\"end\" class=\"ts\">reaction path</text><path d=\"M50 105 H90 C120 105 130 35 150 35 C170 35 180 125 210 125 H260\" class=\"k\"/><text x=\"70\" y=\"98\" text-anchor=\"middle\" class=\"ts\">reactants</text><text x=\"236\" y=\"118\" text-anchor=\"middle\" class=\"ts\">products</text><line x1=\"150\" y1=\"105\" x2=\"150\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"142\" y=\"80\" text-anchor=\"end\" class=\"to\">Ea</text><line x1=\"90\" y1=\"105\" x2=\"150\" y2=\"105\" class=\"m d\"/><text x=\"200\" y=\"45\" text-anchor=\"middle\" class=\"tr\">catalyst: ?</text></svg>",
      "cap": "Energy profile without a catalyst. Where would a catalyst’s path go?"
    },
    {
      "type": "compare",
      "q": "Compare the graphs of $[A]$ against $t$ and $\\ln[A]$ against $t$ for a zero-order and a first-order reaction. How would you use them to decide the order from data?",
      "hint": "Which integrated equation has the form $y = c + mx$ with $[A]$ as $y$, and which with $\\ln[A]$ as $y$?",
      "answer": "Zero order: $[A] = [A]_0 - kt$, so $[A]$ against $t$ is a straight line with slope $-k$, and $\\ln[A]$ against $t$ is curved. First order: $\\ln[A] = \\ln[A]_0 - kt$, so $\\ln[A]$ against $t$ is a straight line with slope $-k$, and $[A]$ against $t$ is a curve that falls ever more slowly. To find the order, plot both: whichever gives a straight line tells you the order, and its slope gives $k$."
    },
    {
      "type": "real",
      "q": "Milk kept on the kitchen table turns sour within a day in summer, but lasts for days in a refrigerator. Explain using kinetics.",
      "hint": "Souring is a set of chemical reactions driven by bacteria. What does lowering the temperature do to $k$, according to Arrhenius?",
      "answer": "Souring is caused by reactions (bacteria turning lactose into lactic acid). By the Arrhenius equation, $k = Ae^{-E_a/RT}$, a lower temperature makes the fraction of molecules with enough energy much smaller, so the rate constant drops sharply. A refrigerator at about 4 °C instead of a summer room at about 35 °C slows these reactions many times over, so the milk keeps longer.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"100\" width=\"120\" height=\"10\" class=\"fs\"/><rect x=\"20\" y=\"100\" width=\"120\" height=\"10\" class=\"k1\"/><path d=\"M60 100 V60 H100 V100\" class=\"k\"/><rect x=\"62\" y=\"66\" width=\"36\" height=\"33\" class=\"fw\"/><text x=\"80\" y=\"130\" text-anchor=\"middle\" class=\"to\">table: 35 °C</text><text x=\"80\" y=\"50\" text-anchor=\"middle\" class=\"ts\">milk</text><rect x=\"170\" y=\"20\" width=\"90\" height=\"110\" rx=\"6\" class=\"fn\"/><rect x=\"170\" y=\"20\" width=\"90\" height=\"110\" rx=\"6\" class=\"k1\"/><line x1=\"170\" y1=\"60\" x2=\"260\" y2=\"60\" class=\"k1\"/><path d=\"M195 120 V85 H235 V120\" class=\"k\"/><rect x=\"197\" y=\"90\" width=\"36\" height=\"29\" class=\"fw\"/><text x=\"215\" y=\"80\" text-anchor=\"middle\" class=\"ts\">milk</text><text x=\"215\" y=\"148\" text-anchor=\"middle\" class=\"tn\">fridge: 4 °C</text></svg>",
      "cap": "The same milk at about 35 °C and at about 4 °C"
    },
    {
      "type": "predict",
      "q": "The reaction NO₂ + CO → NO + CO₂ is thought to go by two steps: NO₂ + NO₂ → NO₃ + NO (slow), then NO₃ + CO → NO₂ + CO₂ (fast). Predict the rate law. Does the rate depend on [CO]?",
      "hint": "In a relay race, the team's time is set by the slowest runner. Which species appear in the slow step?",
      "answer": "The slow step sets the rate, so $r = k[\\text{NO}_2]^2$: second order in NO₂. CO appears only in the fast second step, so the rate does not depend on [CO] (zero order in CO), even though CO is in the balanced equation. NO₃ is an intermediate: it is made in the first step and used up in the second. The two steps add up to the overall equation.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"10\" y=\"20\" width=\"270\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"10\" y=\"20\" width=\"270\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"20\" y=\"45\" text-anchor=\"start\" class=\"tn\">NO₂ + NO₂ → NO₃ + NO</text><text x=\"270\" y=\"45\" text-anchor=\"end\" class=\"tr\">slow</text><rect x=\"10\" y=\"75\" width=\"270\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"75\" width=\"270\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"20\" y=\"100\" text-anchor=\"start\" class=\"tn\">NO₃ + CO → NO₂ + CO₂</text><text x=\"270\" y=\"100\" text-anchor=\"end\" class=\"tg\">fast</text><text x=\"145\" y=\"134\" text-anchor=\"middle\" class=\"ts\">Which step decides the rate?</text></svg>",
      "cap": "Two steps, one slow and one fast"
    }
  ],
  "worked": [
    {
      "title": "Rate law from a table of experiments",
      "level": "Board 3 marks · JEE Main",
      "q": "For A + 2B → products the initial rates (mol L⁻¹ s⁻¹) were: (1) [A] = 0.10, [B] = 0.10, rate $2.0 \\times 10^{-4}$; (2) [A] = 0.20, [B] = 0.10, rate $4.0 \\times 10^{-4}$; (3) [A] = 0.20, [B] = 0.20, rate $1.6 \\times 10^{-3}$. Concentrations are in mol/L. Find the rate law, $k$ with its unit, and the rate when [A] = [B] = 0.30 mol/L.",
      "hard": "No two rows change only [B], and the coefficient 2 in front of B tempts you to guess its order. You have to pick the pair of rows carefully.",
      "steps": [
        {
          "move": "Read",
          "think": "The rate law is $r = k[A]^m[B]^n$. I must find $m$ and $n$ from the numbers, not from the 1 and 2 in the equation.",
          "write": "$r = k[A]^m[B]^n$"
        },
        {
          "move": "Plan",
          "think": "Rows 1 and 2: only [A] changes, so they give $m$. Row 3 compared with row 1 changes both, but row 3 compared with row 2 changes only [B]. Use that pair.",
          "write": "$m$ from (2)÷(1); $n$ from (3)÷(2)",
          "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"40\" y=\"10\" width=\"210\" height=\"120\" rx=\"4\" class=\"fw\"/><rect x=\"40\" y=\"10\" width=\"210\" height=\"120\" rx=\"4\" class=\"k1\"/><path d=\"M40 50H250 M40 90H250 M110 10V130 M180 10V130\" class=\"k1\"/><text x=\"75\" y=\"35\" text-anchor=\"middle\" class=\"tn\">run 1</text><text x=\"75\" y=\"75\" text-anchor=\"middle\" class=\"tn\">run 2</text><text x=\"75\" y=\"115\" text-anchor=\"middle\" class=\"tn\">run 3</text><text x=\"145\" y=\"35\" text-anchor=\"middle\" class=\"t\">A 0.10</text><text x=\"145\" y=\"75\" text-anchor=\"middle\" class=\"to\">A 0.20</text><text x=\"145\" y=\"115\" text-anchor=\"middle\" class=\"t\">A 0.20</text><text x=\"215\" y=\"35\" text-anchor=\"middle\" class=\"t\">B 0.10</text><text x=\"215\" y=\"75\" text-anchor=\"middle\" class=\"t\">B 0.10</text><text x=\"215\" y=\"115\" text-anchor=\"middle\" class=\"to\">B 0.20</text><path d=\"M34 30 H24 V70 H34\" class=\"a\"/><text x=\"18\" y=\"54\" text-anchor=\"end\" class=\"to\">m</text><path d=\"M256 70 H266 V110 H256\" class=\"a\"/><text x=\"272\" y=\"94\" text-anchor=\"start\" class=\"to\">n</text></svg>",
          "cap": "Pick pairs in which only one concentration changes"
        },
        {
          "move": "Do",
          "think": "[A] doubles and the rate doubles. [B] doubles and the rate goes up four times.",
          "write": "$\\dfrac{4.0 \\times 10^{-4}}{2.0 \\times 10^{-4}} = 2 = 2^m \\Rightarrow m = 1$; $\\dfrac{1.6 \\times 10^{-3}}{4.0 \\times 10^{-4}} = 4 = 2^n \\Rightarrow n = 2$",
          "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"72\" y=\"40\" text-anchor=\"middle\" class=\"tn\">[A] × 2</text><text x=\"72\" y=\"58\" text-anchor=\"middle\" class=\"to\">rate × 2 ⇒ m = 1</text><rect x=\"155\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"155\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"217\" y=\"40\" text-anchor=\"middle\" class=\"tn\">[B] × 2</text><text x=\"217\" y=\"58\" text-anchor=\"middle\" class=\"to\">rate × 4 ⇒ n = 2</text><text x=\"145\" y=\"96\" text-anchor=\"middle\" class=\"tg\">r = k[A][B]²</text></svg>",
          "cap": "Double A: rate × 2. Double B: rate × 4."
        },
        {
          "move": "Do",
          "think": "So $r = k[A][B]^2$, third order overall. Find $k$ from row 1. The unit for third order is L² mol⁻² s⁻¹.",
          "write": "$k = \\dfrac{2.0 \\times 10^{-4}}{0.10 \\times (0.10)^2} = 0.20$ L² mol⁻² s⁻¹"
        },
        {
          "move": "Do",
          "think": "Now the new rate at 0.30 and 0.30.",
          "write": "$r = 0.20 \\times 0.30 \\times (0.30)^2 = 5.4 \\times 10^{-3}$ mol L⁻¹ s⁻¹"
        },
        {
          "move": "Check",
          "think": "Every row must give the same $k$. Row 3: $1.6 \\times 10^{-3} / (0.20 \\times 0.04) = 0.20$. Same. Units: mol L⁻¹ s⁻¹ divided by (mol/L)³ gives L² mol⁻² s⁻¹.",
          "write": "Row 2: $\\dfrac{4.0 \\times 10^{-4}}{0.20 \\times 0.01} = 0.20$ ✓, row 3: $0.20$ ✓"
        }
      ],
      "answer": "$r = k[A][B]^2$ (first order in A, second order in B, third order overall), $k = 0.20$ L² mol⁻² s⁻¹, and the rate at [A] = [B] = 0.30 mol/L is $5.4 \\times 10^{-3}$ mol L⁻¹ s⁻¹.",
      "carry": "Find each order from a pair of rows in which only that concentration changes; if none exists, use a row you have already explained. Then check that every row gives the same $k$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"120\" rx=\"4\" class=\"fw\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"120\" rx=\"4\" class=\"k1\"/><path d=\"M10 38H280 M10 68H280 M10 98H280 M60 10V130 M130 10V130 M200 10V130\" class=\"k1\"/><text x=\"35\" y=\"29\" text-anchor=\"middle\" class=\"tn\">run</text><text x=\"95\" y=\"29\" text-anchor=\"middle\" class=\"tn\">[A]</text><text x=\"165\" y=\"29\" text-anchor=\"middle\" class=\"tn\">[B]</text><text x=\"240\" y=\"29\" text-anchor=\"middle\" class=\"tn\">rate</text><text x=\"35\" y=\"58\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"95\" y=\"58\" text-anchor=\"middle\" class=\"t\">0.10</text><text x=\"165\" y=\"58\" text-anchor=\"middle\" class=\"t\">0.10</text><text x=\"240\" y=\"58\" text-anchor=\"middle\" class=\"t\">2.0×10⁻⁴</text><text x=\"35\" y=\"88\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"95\" y=\"88\" text-anchor=\"middle\" class=\"t\">0.20</text><text x=\"165\" y=\"88\" text-anchor=\"middle\" class=\"t\">0.10</text><text x=\"240\" y=\"88\" text-anchor=\"middle\" class=\"t\">4.0×10⁻⁴</text><text x=\"35\" y=\"118\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"95\" y=\"118\" text-anchor=\"middle\" class=\"t\">0.20</text><text x=\"165\" y=\"118\" text-anchor=\"middle\" class=\"t\">0.20</text><text x=\"240\" y=\"118\" text-anchor=\"middle\" class=\"t\">1.6×10⁻³</text></svg>",
      "cap": "Three experiments for A + 2B → products"
    },
    {
      "title": "Two temperatures, one fraction",
      "level": "Board 5 marks · JEE Main",
      "q": "A first-order reaction is 25% complete in 20 min at 300 K and 25% complete in 5.0 min at 320 K. Find $k$ at both temperatures, the half-life at 300 K, and the activation energy. ($R = 8.314$ J K⁻¹ mol⁻¹, $\\log 4 = 0.602$, $\\log(4/3) = 0.125$)",
      "hard": "It looks like two separate log calculations followed by Arrhenius. The shortcut is to notice that the same fraction reacts in both cases, so the ratio of the $k$ values is just the ratio of the times.",
      "steps": [
        {
          "move": "Recall",
          "think": "First order: $k = \\dfrac{2.303}{t}\\log\\dfrac{[A]_0}{[A]}$. 25% reacted means 75% left, so the ratio is $100/75 = 4/3$.",
          "write": "$k = \\dfrac{2.303}{t}\\log\\dfrac{4}{3}$"
        },
        {
          "move": "Do",
          "think": "At 300 K, $t = 20$ min.",
          "write": "$k_{300} = \\dfrac{2.303 \\times 0.125}{20} = 0.0144$ min⁻¹; $t_{1/2} = \\dfrac{0.693}{0.0144} \\approx 48$ min"
        },
        {
          "move": "Idea",
          "think": "At 320 K the same 25% reacts in a quarter of the time. In $k = \\dfrac{2.303}{t}\\log\\dfrac{4}{3}$ only $t$ changed, so $k$ is four times bigger. No second log needed.",
          "write": "$\\dfrac{k_{320}}{k_{300}} = \\dfrac{20}{5.0} = 4$, so $k_{320} = 0.0576$ min⁻¹",
          "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"20\" width=\"120\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"tn\">300 K: 20 min</text><text x=\"70\" y=\"58\" text-anchor=\"middle\" class=\"ts\">k = 0.0144</text><line x1=\"136\" y1=\"43\" x2=\"156\" y2=\"43\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"160\" y=\"20\" width=\"120\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"160\" y=\"20\" width=\"120\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"220\" y=\"40\" text-anchor=\"middle\" class=\"to\">320 K: 5 min</text><text x=\"220\" y=\"58\" text-anchor=\"middle\" class=\"ts\">k × 4 = 0.0576</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"tg\">k₃₂₀ / k₃₀₀ = 20 / 5 = 4</text></svg>",
          "cap": "Same fraction reacted, so k is inversely proportional to the time"
        },
        {
          "move": "Do",
          "think": "Arrhenius with two temperatures. The unit of $k$ cancels in the ratio, so minutes are fine here.",
          "write": "$E_a = \\dfrac{2.303R\\,T_1T_2}{T_2 - T_1}\\log\\dfrac{k_2}{k_1} = \\dfrac{2.303 \\times 8.314 \\times 300 \\times 320}{20} \\times 0.602$"
        },
        {
          "move": "Do",
          "think": "Work it out: $19.15 \\times 0.602 = 11.53$, and $300 \\times 320 / 20 = 4800$.",
          "write": "$E_a = 11.53 \\times 4800 \\approx 55\\,300$ J/mol $\\approx 55.3$ kJ/mol"
        },
        {
          "move": "Check",
          "think": "$k$ is larger at the higher temperature and $E_a$ is positive and a typical size. Rough rule: about double for each 10 K, so a 20 K rise gives about four times. That matches.",
          "write": "$k_{320} \\gt k_{300}$ ✓, $E_a \\gt 0$ ✓, ×4 for 20 K ✓"
        }
      ],
      "answer": "$k_{300} \\approx 0.0144$ min⁻¹, $k_{320} \\approx 0.0576$ min⁻¹, $t_{1/2}$ at 300 K $\\approx 48$ min, and $E_a \\approx 55.3$ kJ/mol.",
      "carry": "For first order, the time to reach a given fraction is inversely proportional to $k$, so equal fractions turn a ratio of times straight into a ratio of rate constants.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"28\" text-anchor=\"end\" class=\"tn\">[A]</text><text x=\"280\" y=\"158\" text-anchor=\"end\" class=\"ts\">time (min)</text><polyline points=\"40,30 46,31.2 52,32.3 58,33.5 64,34.6 70,35.8 76,36.9 82,38 88,39.1 94,40.2 100,41.2 106,42.3 112,43.4 118,44.4 124,45.4 130,46.4 136,47.4 142,48.4 148,49.4 154,50.4 160,51.3 166,52.3 172,53.2 178,54.2 184,55.1 190,56 196,56.9 202,57.8 208,58.7 214,59.6 220,60.4 226,61.3 232,62.1 238,62.9 244,63.8 250,64.6 256,65.4 262,66.2 268,67 274,67.8 280,68.6\" class=\"k\"/><polyline points=\"40,30 46,34.6 52,39.1 58,43.4 64,47.4 70,51.3 76,55.1 82,58.7 88,62.1 94,65.4 100,68.6 106,71.6 112,74.5 118,77.2 124,79.9 130,82.4 136,84.9 142,87.2 148,89.4 154,91.5 160,93.6 166,95.6 172,97.4 178,99.2 184,101 190,102.6 196,104.2 202,105.7 208,107.1 214,108.5 220,109.9 226,111.1 232,112.4 238,113.5 244,114.6 250,115.7 256,116.7 262,117.7 268,118.7 274,119.6 280,120.4\" class=\"a\"/><line x1=\"40\" y1=\"57.5\" x2=\"250\" y2=\"57.5\" class=\"m d\"/><text x=\"36\" y=\"61\" text-anchor=\"end\" class=\"ts\">75%</text><path d=\"M80 57.5V140 M200 57.5V140\" class=\"m d\"/><text x=\"80\" y=\"156\" text-anchor=\"middle\" class=\"to\">5</text><text x=\"200\" y=\"156\" text-anchor=\"middle\" class=\"tn\">20</text><text x=\"130\" y=\"100\" text-anchor=\"middle\" class=\"to\">320 K</text><text x=\"150\" y=\"44\" text-anchor=\"middle\" class=\"tn\">300 K</text></svg>",
      "cap": "The same 25% reacts in 20 min at 300 K and in 5 min at 320 K"
    },
    {
      "title": "Deriving the first-order rate equation",
      "level": "Board 3 to 5 marks (derivation)",
      "q": "For a first-order reaction R → P, derive the integrated rate equation, and show that its half-life does not depend on the initial concentration.",
      "hard": "A derivation feels like something to memorise. It is really four moves: write the rate law, separate the variables, integrate between limits, then put $[R] = [R]_0/2$.",
      "steps": [
        {
          "move": "Recall",
          "think": "First order means the rate is proportional to the concentration of R to the power one. The minus sign is there because [R] falls.",
          "write": "$-\\dfrac{d[R]}{dt} = k[R]$"
        },
        {
          "move": "Plan",
          "think": "Put everything with [R] on one side and everything with $t$ on the other, so each side can be integrated on its own.",
          "write": "$\\dfrac{d[R]}{[R]} = -k\\,dt$"
        },
        {
          "move": "Do",
          "think": "Integrate from $[R]_0$ at $t = 0$ to $[R]$ at time $t$. The integral of $1/x$ is $\\ln x$.",
          "write": "$\\ln[R] - \\ln[R]_0 = -kt \\Rightarrow k = \\dfrac{1}{t}\\ln\\dfrac{[R]_0}{[R]} = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}$",
          "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"50\" y1=\"135\" x2=\"50\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"135\" x2=\"270\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"44\" y=\"18\" text-anchor=\"end\" class=\"tn\">ln[R]</text><text x=\"270\" y=\"153\" text-anchor=\"end\" class=\"ts\">time</text><line x1=\"50\" y1=\"35\" x2=\"250\" y2=\"125\" class=\"a\"/><text x=\"46\" y=\"39\" text-anchor=\"end\" class=\"ts\">ln[R]₀</text><text x=\"160\" y=\"66\" text-anchor=\"start\" class=\"to\">slope = −k</text></svg>",
          "cap": "The integrated law is a straight line in ln[R]"
        },
        {
          "move": "Do",
          "think": "Half-life: the time when $[R] = [R]_0/2$, so the ratio inside the log is 2.",
          "write": "$t_{1/2} = \\dfrac{2.303}{k}\\log 2 = \\dfrac{2.303 \\times 0.301}{k} = \\dfrac{0.693}{k}$",
          "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"40\" y1=\"135\" x2=\"40\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"135\" x2=\"280\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"28\" text-anchor=\"end\" class=\"tn\">[R]</text><text x=\"280\" y=\"153\" text-anchor=\"end\" class=\"ts\">time</text><polyline points=\"40,35 45.6,42.5 51.3,49.4 56.9,55.9 62.5,61.8 68.1,67.3 73.8,72.4 79.4,77.1 85,81.4 90.6,85.4 96.3,89.1 101.9,92.6 107.5,95.8 113.1,98.7 118.8,101.4 124.4,104 130,106.3 135.6,108.4 141.3,110.4 146.9,112.3 152.5,114 158.1,115.6 163.8,117 169.4,118.4 175,119.6 180.6,120.8 186.3,121.8 191.9,122.8 197.5,123.7 203.1,124.6 208.8,125.4 214.4,126.1 220,126.8 225.6,127.4 231.3,127.9 236.9,128.5 242.5,129 248.1,129.4 253.8,129.8 259.4,130.2 265,130.6\" class=\"a\"/><path d=\"M40 85H90V135 M40 110H140V135 M40 122.5H190V135\" class=\"m d\"/><circle cx=\"90\" cy=\"85\" r=\"3.5\" class=\"dot\"/><circle cx=\"140\" cy=\"110\" r=\"3.5\" class=\"dot\"/><circle cx=\"190\" cy=\"122.5\" r=\"3.5\" class=\"dot\"/><text x=\"90\" y=\"152\" text-anchor=\"middle\" class=\"tn\">t½</text><text x=\"140\" y=\"152\" text-anchor=\"middle\" class=\"tn\">2t½</text><text x=\"190\" y=\"152\" text-anchor=\"middle\" class=\"tn\">3t½</text><text x=\"36\" y=\"89\" text-anchor=\"end\" class=\"ts\">½</text><text x=\"36\" y=\"113\" text-anchor=\"end\" class=\"ts\">¼</text></svg>",
          "cap": "Each half-life halves what is left: the same time every time"
        },
        {
          "move": "Check",
          "think": "$[R]_0$ has cancelled, so the half-life is the same whatever we start with. The unit of $k$ is s⁻¹, so $0.693/k$ is in seconds. And $\\ln[R] = \\ln[R]_0 - kt$ is a straight line with slope $-k$, as the graph should be.",
          "write": "$t_{1/2}$ has no $[R]_0$ ✓; unit: $1/\\text{s}^{-1} = $ s ✓"
        }
      ],
      "answer": "$\\ln[R] = \\ln[R]_0 - kt$, or $k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}$; and $t_{1/2} = \\dfrac{0.693}{k}$, which contains no $[R]_0$, so the half-life is independent of the initial concentration.",
      "carry": "Every integrated rate law comes from the same moves: rate law, separate, integrate between $t = 0$ and $t$, then set $[R] = [R]_0/2$ for the half-life.",
      "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"40\" y1=\"135\" x2=\"40\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"135\" x2=\"280\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"18\" text-anchor=\"end\" class=\"tn\">[R]</text><text x=\"280\" y=\"153\" text-anchor=\"end\" class=\"ts\">time</text><polyline points=\"40,35 45.6,42.5 51.3,49.4 56.9,55.9 62.5,61.8 68.1,67.3 73.8,72.4 79.4,77.1 85,81.4 90.6,85.4 96.3,89.1 101.9,92.6 107.5,95.8 113.1,98.7 118.8,101.4 124.4,104 130,106.3 135.6,108.4 141.3,110.4 146.9,112.3 152.5,114 158.1,115.6 163.8,117 169.4,118.4 175,119.6 180.6,120.8 186.3,121.8 191.9,122.8 197.5,123.7 203.1,124.6 208.8,125.4 214.4,126.1 220,126.8 225.6,127.4 231.3,127.9 236.9,128.5 242.5,129 248.1,129.4 253.8,129.8 259.4,130.2 265,130.6\" class=\"a\"/><text x=\"36\" y=\"39\" text-anchor=\"end\" class=\"tn\">[R]₀</text><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"to\">− d[R]/dt = k[R]</text></svg>",
      "cap": "First order: [R] falls from [R]₀, fast at first, then slowly"
    }
  ],
  "stuck": [
    {
      "move": "Draw the curve",
      "how": "Sketch concentration against time. A rate is a slope, so you can see it.",
      "eg": "The instantaneous rate at time $t$ is minus the slope of the tangent to the [R] curve at $t$; the curve gets flatter, so the rate falls.",
      "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"28\" text-anchor=\"end\" class=\"tn\">[R]</text><text x=\"280\" y=\"158\" text-anchor=\"end\" class=\"ts\">time</text><polyline points=\"40,30 45.6,38.3 51.3,45.9 56.9,52.9 62.5,59.5 68.1,65.5 73.8,71.1 79.4,76.3 85,81.1 90.6,85.5 96.3,89.6 101.9,93.3 107.5,96.8 113.1,100.1 118.8,103.1 124.4,105.8 130,108.4 135.6,110.8 141.3,113 146.9,115 152.5,116.9 158.1,118.6 163.8,120.2 169.4,121.7 175,123.1 180.6,124.3 186.3,125.5 191.9,126.6 197.5,127.6 203.1,128.5 208.8,129.4 214.4,130.2 220,130.9 225.6,131.6 231.3,132.2 236.9,132.8 242.5,133.4 248.1,133.9 253.8,134.3 259.4,134.7 265,135.1\" class=\"a\"/><line x1=\"45\" y1=\"50.7\" x2=\"135\" y2=\"119.3\" class=\"k d\"/><circle cx=\"90\" cy=\"85\" r=\"5\" class=\"dot\"/><text x=\"100\" y=\"50\" text-anchor=\"start\" class=\"to\">rate = − slope of tangent</text></svg>",
      "cap": "A rate is a slope you can see"
    },
    {
      "move": "Read the order from the units",
      "how": "The unit of $k$ is fixed by the order. If the order is hidden, look at the unit.",
      "eg": "$k = 2.3 \\times 10^{-2}$ mol L⁻¹ s⁻¹ has the same unit as a rate, so the reaction is zero order.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"120\" rx=\"4\" class=\"fw\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"120\" rx=\"4\" class=\"k1\"/><path d=\"M10 40H280 M10 70H280 M10 100H280 M90 10V130\" class=\"k1\"/><text x=\"50\" y=\"30\" text-anchor=\"middle\" class=\"tn\">order</text><text x=\"185\" y=\"30\" text-anchor=\"middle\" class=\"tn\">unit of k</text><text x=\"50\" y=\"60\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"185\" y=\"60\" text-anchor=\"middle\" class=\"to\">mol L⁻¹ s⁻¹</text><text x=\"50\" y=\"90\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"185\" y=\"90\" text-anchor=\"middle\" class=\"t\">s⁻¹</text><text x=\"50\" y=\"120\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"185\" y=\"120\" text-anchor=\"middle\" class=\"t\">L mol⁻¹ s⁻¹</text></svg>",
      "cap": "The unit of k gives away the order"
    },
    {
      "move": "Try an extreme case",
      "how": "Push one concentration to be very large, or the time to be very long, and see what simplifies.",
      "eg": "With water in huge excess in ester hydrolysis, [H₂O] hardly changes, so $r = k[\\text{ester}][\\text{H}_2\\text{O}] \\approx k'[\\text{ester}]$: pseudo-first order.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M60 20 V130 H230 V20\" class=\"k\"/><rect x=\"62\" y=\"40\" width=\"166\" height=\"89\" class=\"fn\"/><circle cx=\"80\" cy=\"60\" r=\"4\" class=\"fw\"/><circle cx=\"80\" cy=\"60\" r=\"4\" class=\"k1\"/><circle cx=\"110\" cy=\"52\" r=\"4\" class=\"fw\"/><circle cx=\"110\" cy=\"52\" r=\"4\" class=\"k1\"/><circle cx=\"140\" cy=\"64\" r=\"4\" class=\"fw\"/><circle cx=\"140\" cy=\"64\" r=\"4\" class=\"k1\"/><circle cx=\"170\" cy=\"54\" r=\"4\" class=\"fw\"/><circle cx=\"170\" cy=\"54\" r=\"4\" class=\"k1\"/><circle cx=\"200\" cy=\"62\" r=\"4\" class=\"fw\"/><circle cx=\"200\" cy=\"62\" r=\"4\" class=\"k1\"/><circle cx=\"95\" cy=\"82\" r=\"4\" class=\"fw\"/><circle cx=\"95\" cy=\"82\" r=\"4\" class=\"k1\"/><circle cx=\"125\" cy=\"92\" r=\"4\" class=\"fw\"/><circle cx=\"125\" cy=\"92\" r=\"4\" class=\"k1\"/><circle cx=\"160\" cy=\"84\" r=\"4\" class=\"fw\"/><circle cx=\"160\" cy=\"84\" r=\"4\" class=\"k1\"/><circle cx=\"190\" cy=\"96\" r=\"4\" class=\"fw\"/><circle cx=\"190\" cy=\"96\" r=\"4\" class=\"k1\"/><circle cx=\"215\" cy=\"80\" r=\"4\" class=\"fw\"/><circle cx=\"215\" cy=\"80\" r=\"4\" class=\"k1\"/><circle cx=\"80\" cy=\"110\" r=\"4\" class=\"fw\"/><circle cx=\"80\" cy=\"110\" r=\"4\" class=\"k1\"/><circle cx=\"112\" cy=\"118\" r=\"4\" class=\"fw\"/><circle cx=\"112\" cy=\"118\" r=\"4\" class=\"k1\"/><circle cx=\"145\" cy=\"110\" r=\"4\" class=\"fw\"/><circle cx=\"145\" cy=\"110\" r=\"4\" class=\"k1\"/><circle cx=\"178\" cy=\"118\" r=\"4\" class=\"fw\"/><circle cx=\"178\" cy=\"118\" r=\"4\" class=\"k1\"/><circle cx=\"210\" cy=\"112\" r=\"4\" class=\"fw\"/><circle cx=\"210\" cy=\"112\" r=\"4\" class=\"k1\"/><circle cx=\"130\" cy=\"74\" r=\"5\" class=\"dot\"/><circle cx=\"200\" cy=\"104\" r=\"5\" class=\"dot\"/><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">ester: orange, few · water: white, very many</text></svg>",
      "cap": "Water in huge excess: its concentration hardly changes"
    },
    {
      "move": "Divide to cancel k",
      "how": "Write the rate law for two experiments and divide one by the other. Everything that stays the same cancels.",
      "eg": "Doubling [A] makes the rate four times: $2^m = 4$, so $m = 2$, without ever knowing $k$.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"tn\">r₂ / r₁ = 4</text><text x=\"70\" y=\"58\" text-anchor=\"middle\" class=\"ts\">[A]₂ / [A]₁ = 2</text><line x1=\"136\" y1=\"45\" x2=\"160\" y2=\"45\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"166\" y=\"20\" width=\"114\" height=\"50\" rx=\"8\" class=\"fg\"/><rect x=\"166\" y=\"20\" width=\"114\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"223\" y=\"40\" text-anchor=\"middle\" class=\"tg\">2ᵐ = 4</text><text x=\"223\" y=\"58\" text-anchor=\"middle\" class=\"tg\">m = 2</text><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"ts\">k never appears</text></svg>",
      "cap": "Divide two experiments and k cancels"
    },
    {
      "move": "Count half-lives",
      "how": "For first order, turn a percentage left into a number of halvings before reaching for logs.",
      "eg": "12.5% left is $\\tfrac{1}{8} = (\\tfrac{1}{2})^3$: three half-lives.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"5\" y=\"25\" width=\"60\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"5\" y=\"25\" width=\"60\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"35\" y=\"50\" text-anchor=\"middle\" class=\"to\">100%</text><line x1=\"68\" y1=\"45\" x2=\"80\" y2=\"45\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"84\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"84\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"112\" y=\"50\" text-anchor=\"middle\" class=\"to\">50%</text><line x1=\"143\" y1=\"45\" x2=\"155\" y2=\"45\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"159\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"159\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"187\" y=\"50\" text-anchor=\"middle\" class=\"to\">25%</text><line x1=\"218\" y1=\"45\" x2=\"230\" y2=\"45\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"234\" y=\"25\" width=\"52\" height=\"40\" rx=\"8\" class=\"fg\"/><rect x=\"234\" y=\"25\" width=\"52\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"260\" y=\"50\" text-anchor=\"middle\" class=\"tg\">12.5%</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"ts\">each arrow is one t½</text></svg>",
      "cap": "Halve, halve, halve: three half-lives"
    },
    {
      "move": "Borrow the relay-race pattern",
      "how": "In a mechanism, the slowest step is like the slowest runner: it sets the time for the whole team.",
      "eg": "If the first step, A + B → C + D, is the slow one, the rate law is $r = k[A][B]$ whatever the fast steps after it do.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"5\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"5\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"45\" y=\"55\" text-anchor=\"middle\" class=\"tn\">step 1</text><line x1=\"88\" y1=\"50\" x2=\"100\" y2=\"50\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"104\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"104\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"144\" y=\"48\" text-anchor=\"middle\" class=\"to\">step 2</text><text x=\"144\" y=\"63\" text-anchor=\"middle\" class=\"tr\">slow</text><line x1=\"187\" y1=\"50\" x2=\"199\" y2=\"50\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"203\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"203\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"243\" y=\"55\" text-anchor=\"middle\" class=\"tn\">step 3</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"tg\">the slow step sets the rate</text></svg>",
      "cap": "The slowest runner sets the team’s time"
    }
  ],
  "checks": [
    "A rate is always positive: put a minus sign with reactants and divide every rate of change by its coefficient.",
    "Temperature in kelvin, and $E_a$ in J/mol with $R = 8.314$ J K⁻¹ mol⁻¹ (change kJ to J).",
    "The unit of $k$ must match the order: zero order mol L⁻¹ s⁻¹, first order s⁻¹, second order L mol⁻¹ s⁻¹.",
    "With $T_2 \\gt T_1$, $k_2$ must be larger than $k_1$; a negative $E_a$ means the values were swapped."
  ],
  "life": {
    "examples": [
      {
        "title": "Temperature and the rate constant",
        "q": "A reaction has $E_a = 60$ kJ/mol. By what factor is its rate constant larger at 120 °C (393 K) than at 100 °C (373 K)? ($R = 8.314$ J K⁻¹ mol⁻¹)",
        "life": "A pressure cooker traps the steam, so the water inside boils at about 120 °C instead of 100 °C, and dal or rice cooks in much less time.",
        "solve": "The real thing says: a hotter pot cooks faster. Prove it: $\\log\\dfrac{k_2}{k_1} = \\dfrac{60\\,000}{2.303 \\times 8.314}\\left(\\dfrac{1}{373} - \\dfrac{1}{393}\\right) = 3134 \\times 1.364 \\times 10^{-4} \\approx 0.427$, so $k_2/k_1 \\approx 2.7$. A reaction with this $E_a$ runs nearly three times as fast at 120 °C.",
        "cap": "Trapped steam: higher pressure, higher boiling point",
        "fig": "<svg viewBox=\"0 0 290 170\"><path d=\"M60 70 V145 H230 V70\" class=\"k\"/><rect x=\"62\" y=\"95\" width=\"166\" height=\"49\" class=\"fn\"/><rect x=\"55\" y=\"60\" width=\"180\" height=\"10\" class=\"ink\"/><rect x=\"135\" y=\"40\" width=\"20\" height=\"20\" class=\"fs\"/><rect x=\"135\" y=\"40\" width=\"20\" height=\"20\" class=\"k1\"/><rect x=\"140\" y=\"28\" width=\"10\" height=\"12\" class=\"ink\"/><path d=\"M235 72 H270\" class=\"k w4\"/><text x=\"145\" y=\"125\" text-anchor=\"middle\" class=\"to\">water at 120 °C</text><text x=\"162\" y=\"36\" text-anchor=\"start\" class=\"ts\">whistle</text><text x=\"145\" y=\"165\" text-anchor=\"middle\" class=\"ts\">k rises steeply with T</text></svg>"
      },
      {
        "title": "First-order decay and half-life",
        "q": "A piece of old wood has 25% of the carbon-14 found in living wood. The half-life of carbon-14 is 5730 years. How old is the wood?",
        "life": "Archaeologists find the age of old wood, charcoal and bones by carbon-14 dating. Once a plant or animal dies, the carbon-14 in it decays and is not replaced.",
        "solve": "The real thing says: the less carbon-14 left, the older the sample. Prove it: radioactive decay is first order, so the half-life is the same at every stage. 25% left is $(1/2)^2$: two half-lives. Age $= 2 \\times 5730 = 11\\,460$ years. With the formula: $t = \\dfrac{2.303}{k}\\log 4$ with $k = 0.693/5730$ gives the same.",
        "cap": "Each half-life of 5730 years halves the carbon-14",
        "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"40\" y1=\"135\" x2=\"40\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"135\" x2=\"280\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"18\" text-anchor=\"end\" class=\"tn\">C-14</text><text x=\"280\" y=\"153\" text-anchor=\"end\" class=\"ts\">years</text><polyline points=\"40,35 45.6,42.5 51.3,49.4 56.9,55.9 62.5,61.8 68.1,67.3 73.8,72.4 79.4,77.1 85,81.4 90.6,85.4 96.3,89.1 101.9,92.6 107.5,95.8 113.1,98.7 118.8,101.4 124.4,104 130,106.3 135.6,108.4 141.3,110.4 146.9,112.3 152.5,114 158.1,115.6 163.8,117 169.4,118.4 175,119.6 180.6,120.8 186.3,121.8 191.9,122.8 197.5,123.7 203.1,124.6 208.8,125.4 214.4,126.1 220,126.8 225.6,127.4 231.3,127.9 236.9,128.5 242.5,129 248.1,129.4 253.8,129.8 259.4,130.2 265,130.6\" class=\"a\"/><path d=\"M40 85H90V135 M40 110H140V135\" class=\"m d\"/><circle cx=\"140\" cy=\"110\" r=\"5\" class=\"dot\"/><text x=\"90\" y=\"152\" text-anchor=\"middle\" class=\"ts\">5730</text><text x=\"140\" y=\"152\" text-anchor=\"middle\" class=\"to\">11 460</text><text x=\"36\" y=\"114\" text-anchor=\"end\" class=\"to\">25%</text><text x=\"200\" y=\"70\" text-anchor=\"middle\" class=\"tn\">old wood</text></svg>"
      },
      {
        "title": "A catalyst lowers the barrier",
        "q": "A catalyst lowers $E_a$ by 20 kJ/mol at 310 K and leaves $A$ unchanged. How many times faster is the reaction? Does $\\Delta H$ change? (The size of the speed-up is a JEE-level calculation.)",
        "life": "Hydrogen peroxide poured on a cut fizzes, because the enzyme catalase in blood and tissue speeds up its breakdown into water and oxygen.",
        "solve": "The real thing says: the catalyst makes a slow reaction fast without being used up. Prove it: $\\dfrac{k_{cat}}{k} = e^{20\\,000/(8.314 \\times 310)} = e^{7.76} \\approx 2.3 \\times 10^3$, over two thousand times faster. The reactants and products are the same, so $\\Delta H$ does not change; only the barrier is lower.",
        "cap": "A lower barrier, the same start and end",
        "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"23\" text-anchor=\"end\" class=\"tn\">E</text><text x=\"280\" y=\"168\" text-anchor=\"end\" class=\"ts\">reaction path</text><path d=\"M50 105 H90 C120 105 130 30 150 30 C170 30 180 125 210 125 H260\" class=\"k\"/><path d=\"M90 105 C120 105 130 75 150 75 C170 75 180 125 210 125\" class=\"g\"/><text x=\"66\" y=\"98\" text-anchor=\"middle\" class=\"ts\">2H₂O₂</text><text x=\"236\" y=\"118\" text-anchor=\"middle\" class=\"ts\">2H₂O + O₂</text><text x=\"186\" y=\"32\" text-anchor=\"start\" class=\"tn\">no catalyst</text><text x=\"200\" y=\"78\" text-anchor=\"start\" class=\"tg\">catalase</text><line x1=\"198\" y1=\"74\" x2=\"168\" y2=\"80\" class=\"g\" marker-end=\"url(#ag)\"/></svg>"
      }
    ]
  }
};
