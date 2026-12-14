/* Physics Studio (Class 11), Chapter 12 Kinetic Theory: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch12",
  "model": {
    "name": "Count, collide, average, share, scale",
    "idea": "Kinetic theory explains pressure, temperature and heat capacity from the motion of a huge number of tiny molecules. Count the molecules, link pressure to their collisions with the walls, link temperature to their average kinetic energy, share the energy among the ways a molecule can move, then scale up to the whole gas.",
    "steps": [
      {
        "k": "Count the molecules",
        "ask": "How many moles and how many molecules are there, and what is the mass of one molecule?",
        "tip": "$n = m/M$, $N = nN_A$, and $PV = nRT = Nk_BT$. Use the molar mass $M$ in kg/mol."
      },
      {
        "k": "Pressure from collisions",
        "ask": "What is hitting the wall, how hard and how often?",
        "tip": "$P = \\frac{1}{3}\\frac{N}{V}m\\overline{v^2} = \\frac{1}{3}\\rho v_{rms}^2$. Faster or more crowded molecules push harder."
      },
      {
        "k": "Temperature from energy",
        "ask": "What is the average kinetic energy of one molecule here?",
        "tip": "$\\frac{1}{2}mv_{rms}^2 = \\frac{3}{2}k_BT$. It depends only on $T$, not on which gas it is."
      },
      {
        "k": "Share the energy",
        "ask": "In how many independent ways can this molecule move (its degrees of freedom)?",
        "tip": "Each degree of freedom gets $\\frac{1}{2}k_BT$ on average, so $U = \\frac{f}{2}nRT$ and $C_v = \\frac{f}{2}R$."
      },
      {
        "k": "Scale and compare",
        "ask": "What changes, what stays fixed, and can I use a ratio instead of the full formula?",
        "tip": "$v_{rms} \\propto \\sqrt{T/M}$; $P \\propto (N/V)T$; mean free path $\\propto 1/((N/V)d^2)$."
      }
    ],
    "cues": [
      [
        "rms speed, or two gases at the same temperature",
        "$v_{rms} = \\sqrt{3RT/M}$: the heavier gas is slower, but the average kinetic energy per molecule is the same"
      ],
      [
        "$\\gamma$ or $C_v$ of a gas or a mixture",
        "count the degrees of freedom: $C_v = \\frac{f}{2}R$, $\\gamma = 1 + 2/f$; for a mixture add $nC_v$ and $nC_p$, never average the $\\gamma$ values"
      ],
      [
        "number of molecules in a volume",
        "$PV = Nk_BT$, so $N/V = P/(k_BT)$"
      ],
      [
        "only the pressure and the density are given",
        "$v_{rms} = \\sqrt{3P/\\rho}$, no temperature needed"
      ],
      [
        "mean free path changes with pressure or temperature",
        "$l = \\dfrac{k_BT}{\\sqrt{2}\\pi d^2P}$: fewer molecules per unit volume means longer free flights"
      ],
      [
        "average kinetic energy per molecule",
        "$\\frac{3}{2}k_BT$, whatever the mass of the molecule"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"15\" y=\"20\" width=\"125\" height=\"130\" class=\"fw\"/><rect x=\"15\" y=\"20\" width=\"125\" height=\"130\" class=\"k\"/><circle cx=\"40\" cy=\"52.5\" r=\"3.5\" class=\"ink\"/><line x1=\"40\" y1=\"52.5\" x2=\"54\" y2=\"46.5\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"83.75\" cy=\"46\" r=\"3.5\" class=\"ink\"/><line x1=\"83.8\" y1=\"46\" x2=\"73.8\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"58.75\" cy=\"91.5\" r=\"3.5\" class=\"ink\"/><line x1=\"58.8\" y1=\"91.5\" x2=\"44.8\" y2=\"87.5\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"96.25\" cy=\"111\" r=\"3.5\" class=\"ink\"/><line x1=\"96.3\" y1=\"111\" x2=\"108.3\" y2=\"103\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"37.5\" cy=\"124\" r=\"3.5\" class=\"ink\"/><line x1=\"37.5\" y1=\"124\" x2=\"47.5\" y2=\"132\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"71.25\" cy=\"130.5\" r=\"3.5\" class=\"ink\"/><line x1=\"71.3\" y1=\"130.5\" x2=\"65.3\" y2=\"118.5\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"112\" cy=\"74\" r=\"3.5\" class=\"ink\"/><line x1=\"112\" y1=\"74\" x2=\"134\" y2=\"74\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"136\" y1=\"86\" x2=\"114\" y2=\"86\" class=\"m d\" marker-end=\"url(#am)\"/><text x=\"78\" y=\"168\" text-anchor=\"middle\" class=\"ts\">N molecules in V</text><text x=\"150\" y=\"46\" text-anchor=\"start\" class=\"ts\">hits on the walls</text><text x=\"150\" y=\"62\" text-anchor=\"start\" class=\"tn\">give P</text><text x=\"150\" y=\"92\" text-anchor=\"start\" class=\"ts\">average ½mv²</text><text x=\"150\" y=\"108\" text-anchor=\"start\" class=\"tn\">gives T: (3/2)k_BT</text><text x=\"150\" y=\"138\" text-anchor=\"start\" class=\"ts\">½k_BT for each way</text><text x=\"150\" y=\"154\" text-anchor=\"start\" class=\"tn\">of moving gives U</text></svg>",
    "cap": "Pressure from hits on the walls, temperature from the average kinetic energy"
  },
  "critical": [
    {
      "type": "compare",
      "q": "A box of hydrogen ($M = 2$ g/mol) and a box of oxygen ($M = 32$ g/mol) are both at 300 K. Compare the average kinetic energy of one molecule and the rms speed in the two gases.",
      "hint": "Which formula for kinetic energy has only the temperature in it? Then, if two molecules have the same kinetic energy but one is 16 times heavier, how must their speeds compare?",
      "answer": "The average translational kinetic energy per molecule is $\\frac{3}{2}k_BT$ in both, so it is the same at the same temperature. Since $v_{rms} = \\sqrt{3RT/M}$, the speed goes as $1/\\sqrt{M}$, so hydrogen molecules are $\\sqrt{32/2} = 4$ times faster on average: about 1.93 km/s against 0.48 km/s. Same energy, very different speeds.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"20\" width=\"110\" height=\"100\" class=\"fw\"/><rect x=\"20\" y=\"20\" width=\"110\" height=\"100\" class=\"k\"/><circle cx=\"42\" cy=\"50\" r=\"3\" class=\"ink\"/><circle cx=\"86\" cy=\"40\" r=\"3\" class=\"ink\"/><circle cx=\"108\" cy=\"80\" r=\"3\" class=\"ink\"/><circle cx=\"58.5\" cy=\"90\" r=\"3\" class=\"ink\"/><circle cx=\"80.5\" cy=\"70\" r=\"3\" class=\"ink\"/><rect x=\"160\" y=\"20\" width=\"110\" height=\"100\" class=\"fw\"/><rect x=\"160\" y=\"20\" width=\"110\" height=\"100\" class=\"k\"/><circle cx=\"182\" cy=\"50\" r=\"7\" class=\"ink\"/><circle cx=\"226\" cy=\"40\" r=\"7\" class=\"ink\"/><circle cx=\"248\" cy=\"80\" r=\"7\" class=\"ink\"/><circle cx=\"198.5\" cy=\"90\" r=\"7\" class=\"ink\"/><circle cx=\"220.5\" cy=\"70\" r=\"7\" class=\"ink\"/><text x=\"75\" y=\"138\" text-anchor=\"middle\" class=\"tn\">H₂, M = 2 g/mol</text><text x=\"215\" y=\"138\" text-anchor=\"middle\" class=\"tn\">O₂, M = 32 g/mol</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"ts\">both at 300 K</text></svg>",
      "cap": "Same temperature, molecules 16 times different in mass"
    },
    {
      "type": "why",
      "q": "Gravity pulls every molecule of a gas downwards. Why, then, does the gas in a closed jar push equally hard on the top wall and the bottom wall?",
      "hint": "Compare the typical speed of a gas molecule with the speed it could gain or lose by falling through the height of a jar. Is the difference worth counting?",
      "answer": "Air molecules move at hundreds of metres per second in random directions. Falling through a jar 20 cm tall changes a molecule's speed by only about $\\sqrt{2gh} \\approx 2$ m/s, which is tiny in comparison, and the number per unit volume hardly changes over that height. So the molecules hit the top and the bottom almost equally often and equally hard, and the pressure is the same everywhere in the jar. Over kilometres of atmosphere the effect does add up, which is why air is thinner on mountains.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"80\" y=\"30\" width=\"110\" height=\"120\" class=\"fw\"/><rect x=\"80\" y=\"30\" width=\"110\" height=\"120\" class=\"k\"/><circle cx=\"102\" cy=\"54\" r=\"3.5\" class=\"ink\"/><line x1=\"102\" y1=\"54\" x2=\"114\" y2=\"62\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"146\" cy=\"48\" r=\"3.5\" class=\"ink\"/><line x1=\"146\" y1=\"48\" x2=\"136\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"168\" cy=\"84\" r=\"3.5\" class=\"ink\"/><line x1=\"168\" y1=\"84\" x2=\"174\" y2=\"72\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"113\" cy=\"90\" r=\"3.5\" class=\"ink\"/><line x1=\"113\" y1=\"90\" x2=\"101\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"146\" cy=\"108\" r=\"3.5\" class=\"ink\"/><line x1=\"146\" y1=\"108\" x2=\"156\" y2=\"116\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"102\" cy=\"132\" r=\"3.5\" class=\"ink\"/><line x1=\"102\" y1=\"132\" x2=\"114\" y2=\"126\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"162.5\" cy=\"132\" r=\"3.5\" class=\"ink\"/><line x1=\"162.5\" y1=\"132\" x2=\"152.5\" y2=\"124\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"135\" y1=\"26\" x2=\"135\" y2=\"8\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"143\" y=\"18\" text-anchor=\"start\" class=\"to\">P on top = ?</text><line x1=\"135\" y1=\"154\" x2=\"135\" y2=\"172\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"143\" y=\"170\" text-anchor=\"start\" class=\"to\">P on bottom = ?</text><line x1=\"230\" y1=\"70\" x2=\"230\" y2=\"110\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"238\" y=\"94\" text-anchor=\"start\" class=\"tn\">g</text><text x=\"40\" y=\"94\" text-anchor=\"middle\" class=\"ts\">20 cm</text><line x1=\"58\" y1=\"30\" x2=\"58\" y2=\"150\" class=\"m\"/></svg>",
      "cap": "Gravity pulls down, yet top and bottom feel the same push"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"Heating a gas from 27 °C to 54 °C doubles its temperature, so the rms speed of its molecules doubles.\" Find both mistakes.",
      "hint": "First, what temperature scale do the kinetic theory formulas use? Second, how does $v_{rms}$ depend on $T$: directly, or through a square root?",
      "answer": "Mistake one: temperatures must be in kelvin. 27 °C is 300 K and 54 °C is 327 K, so $T$ rises by only 9 percent, not 100 percent. Mistake two: $v_{rms} = \\sqrt{3RT/M}$ grows as $\\sqrt{T}$, so even doubling the kelvin temperature would multiply $v_{rms}$ by $\\sqrt{2} \\approx 1.41$, not 2. Here $v_{rms}$ grows by a factor $\\sqrt{327/300} \\approx 1.04$, about 4 percent."
    },
    {
      "type": "predict",
      "q": "A sealed, insulated cylinder of gas is carried in a train moving at a steady 30 m/s. Predict: is the temperature of the gas higher than when the train was at rest?",
      "hint": "Temperature measures which kind of motion of the molecules: the motion they all share, or their random motion relative to one another?",
      "answer": "No. The whole cylinder moving steadily adds the same velocity to every molecule. That shared, ordered motion is kinetic energy of the cylinder as a whole, not internal energy. Temperature depends only on the random motion of the molecules measured from the centre of mass of the gas, and that has not changed. The gas is at the same temperature as before.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"30\" y=\"40\" width=\"200\" height=\"70\" rx=\"6\" class=\"fs\"/><rect x=\"30\" y=\"40\" width=\"200\" height=\"70\" rx=\"6\" class=\"k\"/><rect x=\"50\" y=\"55\" width=\"80\" height=\"40\" rx=\"8\" class=\"fw\"/><rect x=\"50\" y=\"55\" width=\"80\" height=\"40\" rx=\"8\" class=\"k1\"/><circle cx=\"66\" cy=\"67\" r=\"2.5\" class=\"ink\"/><line x1=\"66\" y1=\"67\" x2=\"74\" y2=\"73\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"90\" cy=\"79\" r=\"2.5\" class=\"ink\"/><line x1=\"90\" y1=\"79\" x2=\"82\" y2=\"83\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"110\" cy=\"67\" r=\"2.5\" class=\"ink\"/><line x1=\"110\" y1=\"67\" x2=\"116\" y2=\"61\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"78\" cy=\"85\" r=\"2.5\" class=\"ink\"/><line x1=\"78\" y1=\"85\" x2=\"72\" y2=\"79\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"90\" y=\"50\" text-anchor=\"middle\" class=\"ts\">gas</text><circle cx=\"70\" cy=\"120\" r=\"10\" class=\"fw\"/><circle cx=\"70\" cy=\"120\" r=\"10\" class=\"k\"/><circle cx=\"190\" cy=\"120\" r=\"10\" class=\"fw\"/><circle cx=\"190\" cy=\"120\" r=\"10\" class=\"k\"/><line x1=\"10\" y1=\"131\" x2=\"280\" y2=\"131\" class=\"k1\"/><line x1=\"240\" y1=\"75\" x2=\"282\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"262\" y=\"62\" text-anchor=\"middle\" class=\"to\">30 m/s</text><text x=\"145\" y=\"152\" text-anchor=\"middle\" class=\"t\">Does the gas get hotter?</text></svg>",
      "cap": "The whole cylinder moves at a steady 30 m/s"
    },
    {
      "type": "whatif",
      "q": "What if every molecule of a gas became twice as heavy, while the temperature and the number of molecules per unit volume stayed the same? What happens to the pressure?",
      "hint": "There are two competing effects: how hard each molecule hits the wall, and how often it hits. Or go straight to $P = (N/V)k_BT$.",
      "answer": "The pressure is unchanged. From $P = (N/V)k_BT$, only the number density and the temperature matter. In terms of motion: at the same $T$ the heavier molecules are slower by a factor $\\sqrt{2}$, so each carries $2/\\sqrt{2} = \\sqrt{2}$ times more momentum per hit, but they reach the wall $\\sqrt{2}$ times less often. The two effects cancel exactly.",
      "fig": "<svg viewBox=\"0 0 290 155\"><rect x=\"20\" y=\"15\" width=\"110\" height=\"100\" class=\"fw\"/><rect x=\"20\" y=\"15\" width=\"110\" height=\"100\" class=\"k\"/><circle cx=\"42\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"86\" cy=\"35\" r=\"4\" class=\"ink\"/><circle cx=\"108\" cy=\"80\" r=\"4\" class=\"ink\"/><circle cx=\"58.5\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"80.5\" cy=\"63\" r=\"4\" class=\"ink\"/><rect x=\"160\" y=\"15\" width=\"110\" height=\"100\" class=\"fw\"/><rect x=\"160\" y=\"15\" width=\"110\" height=\"100\" class=\"k\"/><circle cx=\"182\" cy=\"45\" r=\"6.5\" class=\"ink\"/><circle cx=\"226\" cy=\"35\" r=\"6.5\" class=\"ink\"/><circle cx=\"248\" cy=\"80\" r=\"6.5\" class=\"ink\"/><circle cx=\"198.5\" cy=\"85\" r=\"6.5\" class=\"ink\"/><circle cx=\"220.5\" cy=\"63\" r=\"6.5\" class=\"ink\"/><text x=\"75\" y=\"133\" text-anchor=\"middle\" class=\"tn\">mass m</text><text x=\"215\" y=\"133\" text-anchor=\"middle\" class=\"tn\">mass 2m</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">P: bigger, smaller or the same?</text></svg>",
      "cap": "Same temperature, same number per unit volume, molecules twice as heavy"
    },
    {
      "type": "whatif",
      "q": "A gas is held at a fixed temperature while its pressure is halved. What happens to the mean free path of its molecules?",
      "hint": "The mean free path depends on how crowded the molecules are. At a fixed temperature, how does the number of molecules per unit volume change with pressure?",
      "answer": "The mean free path doubles. $l = \\dfrac{1}{\\sqrt{2}\\pi(N/V)d^2}$, and at constant temperature $N/V = P/(k_BT)$ is proportional to $P$. Halving the pressure halves the number of molecules per unit volume, so a molecule travels twice as far on average before it meets another one.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"15\" width=\"250\" height=\"110\" class=\"fw\"/><rect x=\"20\" y=\"15\" width=\"250\" height=\"110\" class=\"k\"/><polyline points=\"40,100 85,50 120,95 170,40 205,80 250,35\" class=\"a\"/><circle cx=\"85\" cy=\"50\" r=\"3\" class=\"ink\"/><circle cx=\"120\" cy=\"95\" r=\"3\" class=\"ink\"/><circle cx=\"170\" cy=\"40\" r=\"3\" class=\"ink\"/><circle cx=\"205\" cy=\"80\" r=\"3\" class=\"ink\"/><circle cx=\"60\" cy=\"30\" r=\"3\" class=\"ink\"/><circle cx=\"150\" cy=\"70\" r=\"3\" class=\"ink\"/><circle cx=\"230\" cy=\"105\" r=\"3\" class=\"ink\"/><circle cx=\"100\" cy=\"110\" r=\"3\" class=\"ink\"/><circle cx=\"200\" cy=\"25\" r=\"3\" class=\"ink\"/><circle cx=\"45\" cy=\"60\" r=\"3\" class=\"ink\"/><text x=\"110\" y=\"66\" text-anchor=\"start\" class=\"to\">l</text><text x=\"145\" y=\"145\" text-anchor=\"middle\" class=\"tn\">pressure halved, T fixed: l = ?</text></svg>",
      "cap": "A molecule zig-zags from one collision to the next"
    },
    {
      "type": "real",
      "q": "There is almost no free hydrogen gas in the Earth's atmosphere, yet nitrogen and oxygen stay. Hydrogen molecules at 300 K have an rms speed of only about 1.9 km/s, far below the escape speed of 11.2 km/s. So how does hydrogen escape?",
      "hint": "The rms speed is an average. Do all the molecules have that speed? Think about the fastest few, and about how hot the very top of the atmosphere is.",
      "answer": "Molecular speeds are spread out, and a small fraction of molecules move several times faster than the rms speed. In the thin, hot upper atmosphere, where temperatures can be about 1000 K, hydrogen's rms speed is about 3.5 km/s, and the fastest molecules in its high-speed tail exceed 11.2 km/s and fly off. Over millions of years this steady leak removed the free hydrogen. Nitrogen and oxygen are 14 to 16 times heavier, so their speeds are about 4 times lower and the fraction fast enough to escape is far too small to matter.",
      "fig": "<svg viewBox=\"0 0 290 175\"><path d=\"M10 175 A190 190 0 0 1 280 175\" class=\"fg\"/><path d=\"M10 175 A190 190 0 0 1 280 175\" class=\"k\"/><path d=\"M-30 175 A230 230 0 0 1 320 175\" class=\"m d\"/><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"tn\">Earth</text><text x=\"24\" y=\"46\" text-anchor=\"start\" class=\"ts\">thin, hot upper air</text><circle cx=\"110\" cy=\"60\" r=\"3\" class=\"ink\"/><circle cx=\"175\" cy=\"55\" r=\"3\" class=\"ink\"/><circle cx=\"145\" cy=\"70\" r=\"4\" class=\"dot\"/><line x1=\"145\" y1=\"66\" x2=\"170\" y2=\"14\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"176\" y=\"16\" text-anchor=\"start\" class=\"to\">H₂ escapes</text><text x=\"176\" y=\"32\" text-anchor=\"start\" class=\"ts\">needs 11.2 km/s</text></svg>",
      "cap": "The fastest molecules high up can beat the escape speed"
    },
    {
      "type": "predict",
      "q": "The same amount of heat is given at constant volume to one mole of helium and to one mole of nitrogen, both starting at room temperature. Predict which one gets hotter.",
      "hint": "How many degrees of freedom does a helium atom have, and how many does a nitrogen molecule have at room temperature? Where does the heat go in each?",
      "answer": "Helium gets hotter. A helium atom can store energy only as translation (3 degrees of freedom), so $C_v = \\frac{3}{2}R$. A nitrogen molecule also rotates (5 degrees of freedom), so $C_v = \\frac{5}{2}R$, and part of the heat goes into rotation instead of raising the temperature. For the same heat, $\\Delta T = Q/C_v$ is larger for helium, by a factor of $5/3$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><circle cx=\"75\" cy=\"60\" r=\"9\" class=\"fn\"/><circle cx=\"75\" cy=\"60\" r=\"9\" class=\"k1\"/><text x=\"75\" y=\"100\" text-anchor=\"middle\" class=\"tn\">helium atom</text><line x1=\"200\" y1=\"60\" x2=\"230\" y2=\"60\" class=\"k\"/><circle cx=\"200\" cy=\"60\" r=\"8\" class=\"fn\"/><circle cx=\"200\" cy=\"60\" r=\"8\" class=\"k1\"/><circle cx=\"230\" cy=\"60\" r=\"8\" class=\"fn\"/><circle cx=\"230\" cy=\"60\" r=\"8\" class=\"k1\"/><text x=\"215\" y=\"100\" text-anchor=\"middle\" class=\"tn\">nitrogen molecule</text><text x=\"145\" y=\"132\" text-anchor=\"middle\" class=\"t\">Same Q: which gets hotter?</text></svg>",
      "cap": "One mole each, the same heat, at constant volume"
    }
  ],
  "worked": [
    {
      "title": "Oxygen taken out of a cylinder",
      "level": "Board 3 marks (NCERT exercise type)",
      "q": "An oxygen cylinder of volume 30 L has an initial gauge pressure of 15 atm at 27 °C. After some oxygen is withdrawn, the gauge pressure drops to 11 atm and the temperature to 17 °C. Find the mass of oxygen taken out. Take $R = 8.314$ J mol⁻¹ K⁻¹, 1 atm $= 1.013 \\times 10^5$ Pa and $M = 32$ g/mol for oxygen.",
      "hard": "The pressure and the temperature both change, so no simple gas law applies, and the word gauge hides a trap: a gauge reads the pressure above the atmosphere.",
      "steps": [
        {
          "move": "Read",
          "think": "Gauge pressure is the excess over the atmosphere, so I must add 1 atm to get the real (absolute) pressure that goes into $PV = nRT$. The volume is the cylinder, fixed at 30 L. Temperatures go into kelvin.",
          "write": "$P_1 = 16$ atm, $T_1 = 300$ K; $P_2 = 12$ atm, $T_2 = 290$ K; $V = 30$ L $= 0.030$ m³",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"60\" y=\"30\" width=\"50\" height=\"90\" class=\"fo\"/><rect x=\"60\" y=\"30\" width=\"50\" height=\"90\" class=\"k1\"/><rect x=\"60\" y=\"120\" width=\"50\" height=\"6\" class=\"fn\"/><rect x=\"60\" y=\"120\" width=\"50\" height=\"6\" class=\"k1\"/><text x=\"85\" y=\"80\" text-anchor=\"middle\" class=\"to\">15</text><text x=\"122\" y=\"127\" text-anchor=\"start\" class=\"tn\">+ 1 atm</text><text x=\"85\" y=\"146\" text-anchor=\"middle\" class=\"ts\">gauge 15 atm</text><line x1=\"130\" y1=\"70\" x2=\"180\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"195\" y=\"24\" width=\"50\" height=\"102\" class=\"fg\"/><rect x=\"195\" y=\"24\" width=\"50\" height=\"102\" class=\"k1\"/><text x=\"220\" y=\"80\" text-anchor=\"middle\" class=\"tg\">16</text><text x=\"220\" y=\"146\" text-anchor=\"middle\" class=\"ts\">absolute 16 atm</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">use the absolute value in PV = nRT</text></svg>",
          "cap": "A gauge reads the pressure above the atmosphere"
        },
        {
          "move": "Plan",
          "think": "The amount of gas changes, so I should not use $P_1V_1/T_1 = P_2V_2/T_2$, which assumes a fixed amount. Instead find the moles before and after, separately, and subtract.",
          "write": "$n = \\dfrac{PV}{RT}$ for each state; mass out $= (n_1 - n_2)M$"
        },
        {
          "move": "Do",
          "think": "Before:",
          "write": "$n_1 = \\dfrac{16 \\times 1.013 \\times 10^5 \\times 0.030}{8.314 \\times 300} \\approx 19.5$ mol"
        },
        {
          "move": "Do",
          "think": "After: lower pressure and slightly lower temperature.",
          "write": "$n_2 = \\dfrac{12 \\times 1.013 \\times 10^5 \\times 0.030}{8.314 \\times 290} \\approx 15.1$ mol"
        },
        {
          "move": "Do",
          "think": "Difference, then mass with $M = 32$ g/mol. I keep more digits until the end: $19.49 - 15.13 = 4.37$ mol.",
          "write": "Mass $= 4.37 \\times 32 \\approx 140$ g $\\approx 0.14$ kg",
          "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"40\" y1=\"140\" x2=\"270\" y2=\"140\" class=\"k1\"/><rect x=\"50\" y=\"42.5\" width=\"50\" height=\"97.5\" class=\"fn\"/><rect x=\"50\" y=\"42.5\" width=\"50\" height=\"97.5\" class=\"k1\"/><rect x=\"150\" y=\"64.5\" width=\"50\" height=\"75.5\" class=\"fn\"/><rect x=\"150\" y=\"64.5\" width=\"50\" height=\"75.5\" class=\"k1\"/><rect x=\"150\" y=\"42.5\" width=\"50\" height=\"22\" class=\"fo\"/><rect x=\"150\" y=\"42.5\" width=\"50\" height=\"22\" class=\"a\"/><text x=\"75\" y=\"156\" text-anchor=\"middle\" class=\"tn\">n₁ = 19.5 mol</text><text x=\"175\" y=\"156\" text-anchor=\"middle\" class=\"tn\">n₂ = 15.1 mol</text><line x1=\"206\" y1=\"53.5\" x2=\"218\" y2=\"53.5\" class=\"a\"/><text x=\"222\" y=\"57.5\" text-anchor=\"start\" class=\"to\">4.37 mol</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tg\">× 32 g/mol ≈ 140 g</text></svg>",
          "cap": "Moles before and after: the difference was taken out"
        },
        {
          "move": "Check",
          "think": "If I had used the gauge readings, $n$ would have been noticeably smaller and the answer wrong. Sanity: about a quarter of the oxygen was removed, and the absolute pressure fell from 16 to 12 atm, about a quarter. The small temperature drop explains the slight difference.",
          "write": "$n_2/n_1 \\approx 0.78$, close to $12/16 = 0.75$ ✓"
        }
      ],
      "answer": "About 4.37 mol of oxygen, that is about 0.14 kg (140 g), was taken out.",
      "carry": "When the amount of gas changes, find the number of moles in each state with $PV = nRT$ and subtract. Always turn gauge pressure into absolute pressure and degrees Celsius into kelvin first.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"40\" y=\"40\" width=\"60\" height=\"110\" rx=\"14\" class=\"fn\"/><rect x=\"40\" y=\"40\" width=\"60\" height=\"110\" rx=\"14\" class=\"k\"/><rect x=\"60\" y=\"26\" width=\"20\" height=\"14\" class=\"fs\"/><rect x=\"60\" y=\"26\" width=\"20\" height=\"14\" class=\"k1\"/><circle cx=\"70\" cy=\"18\" r=\"8\" class=\"fw\"/><circle cx=\"70\" cy=\"18\" r=\"8\" class=\"k1\"/><text x=\"70\" y=\"168\" text-anchor=\"middle\" class=\"ts\">15 atm gauge, 27 °C</text><text x=\"70\" y=\"98\" text-anchor=\"middle\" class=\"tn\">30 L</text><line x1=\"118\" y1=\"95\" x2=\"182\" y2=\"95\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"85\" text-anchor=\"middle\" class=\"to\">some out</text><rect x=\"200\" y=\"40\" width=\"60\" height=\"110\" rx=\"14\" class=\"fn\"/><rect x=\"200\" y=\"40\" width=\"60\" height=\"110\" rx=\"14\" class=\"k\"/><rect x=\"220\" y=\"26\" width=\"20\" height=\"14\" class=\"fs\"/><rect x=\"220\" y=\"26\" width=\"20\" height=\"14\" class=\"k1\"/><circle cx=\"230\" cy=\"18\" r=\"8\" class=\"fw\"/><circle cx=\"230\" cy=\"18\" r=\"8\" class=\"k1\"/><text x=\"230\" y=\"168\" text-anchor=\"middle\" class=\"ts\">11 atm gauge, 17 °C</text><text x=\"230\" y=\"98\" text-anchor=\"middle\" class=\"tn\">30 L</text></svg>",
      "cap": "The same 30 L cylinder, before and after"
    },
    {
      "title": "γ of a mixture of two gases",
      "level": "JEE Main",
      "q": "One mole of helium is mixed with one mole of oxygen (treat oxygen as a rigid diatomic molecule). Find $C_v$, $C_p$ and $\\gamma$ for the mixture.",
      "hard": "The tempting shortcut, averaging the two $\\gamma$ values, gives a wrong answer that looks perfectly reasonable.",
      "steps": [
        {
          "move": "Recall",
          "think": "Helium is monatomic: 3 degrees of freedom. Rigid oxygen: 3 translational plus 2 rotational, so 5. Each degree of freedom gives $\\frac{1}{2}R$ to $C_v$.",
          "write": "He: $C_v = \\frac{3}{2}R$. O₂: $C_v = \\frac{5}{2}R$.",
          "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"70\" cy=\"75\" r=\"10\" class=\"fn\"/><circle cx=\"70\" cy=\"75\" r=\"10\" class=\"k1\"/><line x1=\"80\" y1=\"75\" x2=\"112\" y2=\"75\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"65\" x2=\"70\" y2=\"33\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"62\" y1=\"83\" x2=\"40\" y2=\"105\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"70\" y=\"134\" text-anchor=\"middle\" class=\"tn\">He: f = 3</text><line x1=\"192\" y1=\"75\" x2=\"228\" y2=\"75\" class=\"k\"/><circle cx=\"192\" cy=\"75\" r=\"8\" class=\"fn\"/><circle cx=\"192\" cy=\"75\" r=\"8\" class=\"k1\"/><circle cx=\"228\" cy=\"75\" r=\"8\" class=\"fn\"/><circle cx=\"228\" cy=\"75\" r=\"8\" class=\"k1\"/><line x1=\"236\" y1=\"75\" x2=\"264\" y2=\"75\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"210\" y1=\"64\" x2=\"210\" y2=\"33\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"202\" y1=\"84\" x2=\"182\" y2=\"106\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M204.8 45.5 A30 30 0 0 0 181.8 64.7\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M215.2 104.5 A30 30 0 0 0 238.2 85.3\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"210\" y=\"134\" text-anchor=\"middle\" class=\"tn\">O₂: f = 3 + 2 = 5</text></svg>",
          "cap": "Helium: 3 ways to move. Rigid oxygen: 3 plus 2 turnings."
        },
        {
          "move": "Idea",
          "think": "What adds up in a mixture? Energy. When the mixture warms by $\\Delta T$, the total internal energy rise is the sum of the two gases' rises. So the heat capacities add, weighted by moles. The $\\gamma$ values do not add.",
          "write": "$(n_1 + n_2)C_v = n_1C_{v1} + n_2C_{v2}$"
        },
        {
          "move": "Do",
          "think": "One mole each.",
          "write": "$C_v = \\dfrac{\\frac{3}{2}R + \\frac{5}{2}R}{2} = 2R$",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"125\" x2=\"280\" y2=\"125\" class=\"k1\"/><rect x=\"50\" y=\"80\" width=\"46\" height=\"45\" class=\"fn\"/><rect x=\"50\" y=\"80\" width=\"46\" height=\"45\" class=\"k1\"/><rect x=\"130\" y=\"50\" width=\"46\" height=\"75\" class=\"fn\"/><rect x=\"130\" y=\"50\" width=\"46\" height=\"75\" class=\"k1\"/><rect x=\"210\" y=\"65\" width=\"46\" height=\"60\" class=\"fg\"/><rect x=\"210\" y=\"65\" width=\"46\" height=\"60\" class=\"g\"/><text x=\"73\" y=\"142\" text-anchor=\"middle\" class=\"tn\">He 1.5R</text><text x=\"153\" y=\"142\" text-anchor=\"middle\" class=\"tn\">O₂ 2.5R</text><text x=\"233\" y=\"142\" text-anchor=\"middle\" class=\"tg\">mix 2R</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">C_v of the mixture</text></svg>",
          "cap": "Heat capacities add: their average per mole is 2R"
        },
        {
          "move": "Do",
          "think": "Mayer's relation holds for the ideal mixture too.",
          "write": "$C_p = C_v + R = 3R$, so $\\gamma = \\dfrac{3R}{2R} = 1.5$"
        },
        {
          "move": "Check",
          "think": "The answer lies between 1.40 and 1.67, as it must. Averaging the $\\gamma$ values would give $(1.667 + 1.4)/2 \\approx 1.53$, which is wrong. Another check: $C_v = 2R$ means an average of 4 degrees of freedom per molecule, halfway between 3 and 5, and $1 + 2/4 = 1.5$.",
          "write": "$\\gamma = 1 + 2/f$ with $f = 4$ gives 1.5 ✓"
        }
      ],
      "answer": "$C_v = 2R \\approx 16.6$ J mol⁻¹ K⁻¹, $C_p = 3R \\approx 24.9$ J mol⁻¹ K⁻¹, $\\gamma = 1.5$.",
      "carry": "In a mixture, add the things that are energies (or heat capacities times moles), then form ratios at the end. Ratios such as $\\gamma$ never simply average.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"20\" y=\"20\" width=\"100\" height=\"80\" class=\"fw\"/><rect x=\"20\" y=\"20\" width=\"100\" height=\"80\" class=\"k\"/><circle cx=\"45\" cy=\"44\" r=\"6\" class=\"fn\"/><circle cx=\"45\" cy=\"44\" r=\"6\" class=\"k1\"/><circle cx=\"90\" cy=\"48\" r=\"6\" class=\"fn\"/><circle cx=\"90\" cy=\"48\" r=\"6\" class=\"k1\"/><circle cx=\"65\" cy=\"76\" r=\"6\" class=\"fn\"/><circle cx=\"65\" cy=\"76\" r=\"6\" class=\"k1\"/><circle cx=\"100\" cy=\"80\" r=\"6\" class=\"fn\"/><circle cx=\"100\" cy=\"80\" r=\"6\" class=\"k1\"/><text x=\"70\" y=\"120\" text-anchor=\"middle\" class=\"tn\">1 mol He</text><text x=\"140\" y=\"64\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"160\" y=\"20\" width=\"120\" height=\"80\" class=\"fw\"/><rect x=\"160\" y=\"20\" width=\"120\" height=\"80\" class=\"k\"/><line x1=\"181\" y1=\"44\" x2=\"199\" y2=\"44\" class=\"k\"/><circle cx=\"181\" cy=\"44\" r=\"5\" class=\"fn\"/><circle cx=\"181\" cy=\"44\" r=\"5\" class=\"k1\"/><circle cx=\"199\" cy=\"44\" r=\"5\" class=\"fn\"/><circle cx=\"199\" cy=\"44\" r=\"5\" class=\"k1\"/><line x1=\"235\" y1=\"48\" x2=\"253\" y2=\"48\" class=\"k\"/><circle cx=\"235\" cy=\"48\" r=\"5\" class=\"fn\"/><circle cx=\"235\" cy=\"48\" r=\"5\" class=\"k1\"/><circle cx=\"253\" cy=\"48\" r=\"5\" class=\"fn\"/><circle cx=\"253\" cy=\"48\" r=\"5\" class=\"k1\"/><line x1=\"199\" y1=\"77.6\" x2=\"217\" y2=\"77.6\" class=\"k\"/><circle cx=\"199\" cy=\"77.6\" r=\"5\" class=\"fn\"/><circle cx=\"199\" cy=\"77.6\" r=\"5\" class=\"k1\"/><circle cx=\"217\" cy=\"77.6\" r=\"5\" class=\"fn\"/><circle cx=\"217\" cy=\"77.6\" r=\"5\" class=\"k1\"/><line x1=\"247\" y1=\"80\" x2=\"265\" y2=\"80\" class=\"k\"/><circle cx=\"247\" cy=\"80\" r=\"5\" class=\"fn\"/><circle cx=\"247\" cy=\"80\" r=\"5\" class=\"k1\"/><circle cx=\"265\" cy=\"80\" r=\"5\" class=\"fn\"/><circle cx=\"265\" cy=\"80\" r=\"5\" class=\"k1\"/><text x=\"220\" y=\"120\" text-anchor=\"middle\" class=\"tn\">1 mol O₂</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"to\">mixture: γ = ?</text></svg>",
      "cap": "One mole of each, mixed"
    },
    {
      "title": "Pressure of an ideal gas from molecular motion",
      "level": "Board 5 marks (derivation)",
      "q": "Using the kinetic theory of an ideal gas, show that the pressure is $P = \\frac{1}{3}\\frac{N}{V}m\\overline{v^2}$, where $N/V$ is the number of molecules per unit volume, $m$ the mass of one molecule and $\\overline{v^2}$ the mean of the squared speeds.",
      "hard": "There are billions of molecules with all speeds and directions. The trick is to follow one velocity component at a time and to average only at the end.",
      "steps": [
        {
          "move": "Picture",
          "think": "Take a wall of area $A$ perpendicular to the x-axis. A molecule with velocity $(v_x, v_y, v_z)$ hits it elastically: $v_x$ reverses, $v_y$ and $v_z$ do not change.",
          "write": "Momentum given to the wall in one hit $= 2mv_x$",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"130\" class=\"k w4\"/><circle cx=\"150\" cy=\"50\" r=\"4.5\" class=\"ink\"/><line x1=\"150\" y1=\"50\" x2=\"194\" y2=\"72\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"196\" y1=\"78\" x2=\"152\" y2=\"100\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"46\" text-anchor=\"end\" class=\"tn\">m v_x</text><text x=\"140\" y=\"110\" text-anchor=\"end\" class=\"tn\">−m v_x</text><line x1=\"210\" y1=\"75\" x2=\"260\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"214\" y=\"100\" text-anchor=\"start\" class=\"to\">wall gets</text><text x=\"214\" y=\"116\" text-anchor=\"start\" class=\"to\">2m v_x</text></svg>",
          "cap": "In an elastic hit only v_x reverses"
        },
        {
          "move": "Reason",
          "think": "In a short time $\\Delta t$, which molecules reach the wall? Those within a distance $v_x\\Delta t$ of it, that is, in a slab of volume $Av_x\\Delta t$, and only those moving towards the wall, which is half of them on average.",
          "write": "Hits in $\\Delta t$ $= \\frac{1}{2}\\frac{N}{V}Av_x\\Delta t$",
          "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"150\" y=\"20\" width=\"60\" height=\"100\" class=\"fo\"/><line x1=\"210\" y1=\"15\" x2=\"210\" y2=\"125\" class=\"k w4\"/><line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"120\" class=\"m d\"/><circle cx=\"170\" cy=\"45\" r=\"3.5\" class=\"ink\"/><line x1=\"170\" y1=\"45\" x2=\"184\" y2=\"45\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"185\" cy=\"85\" r=\"3.5\" class=\"ink\"/><line x1=\"185\" y1=\"85\" x2=\"197\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"165\" cy=\"105\" r=\"3.5\" class=\"ink\"/><line x1=\"165\" y1=\"105\" x2=\"153\" y2=\"105\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"100\" cy=\"60\" r=\"3.5\" class=\"ink\"/><line x1=\"100\" y1=\"60\" x2=\"112\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"70\" cy=\"95\" r=\"3.5\" class=\"ink\"/><line x1=\"70\" y1=\"95\" x2=\"60\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M150 136 H210 M150 131 V141 M210 131 V141\" class=\"a\"/><text x=\"180\" y=\"150\" text-anchor=\"middle\" class=\"to\">v_x Δt</text><text x=\"250\" y=\"74\" text-anchor=\"middle\" class=\"ts\">area A</text></svg>",
          "cap": "In time Δt, molecules in a slab v_xΔt thick can reach the wall"
        },
        {
          "move": "Do",
          "think": "Total momentum delivered, divided by $\\Delta t$, is the force; divided by $A$, the pressure.",
          "write": "$P = \\dfrac{(2mv_x)\\left(\\frac{1}{2}\\frac{N}{V}Av_x\\Delta t\\right)}{A\\Delta t} = \\frac{N}{V}mv_x^2$"
        },
        {
          "move": "Idea",
          "think": "Not all molecules have the same $v_x$, so replace $v_x^2$ by its average. The gas has no preferred direction, so the averages along x, y and z are equal, and they add up to $\\overline{v^2}$.",
          "write": "$\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2} = \\frac{1}{3}\\overline{v^2}$",
          "fig": "<svg viewBox=\"0 0 300 158\"><line x1=\"150\" y1=\"85\" x2=\"230\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"150\" y1=\"85\" x2=\"150\" y2=\"15\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"150\" y1=\"85\" x2=\"100\" y2=\"130\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"150\" cy=\"85\" r=\"5\" class=\"ink\"/><text x=\"236\" y=\"89\" text-anchor=\"start\" class=\"to\">v_x²</text><text x=\"158\" y=\"22\" text-anchor=\"start\" class=\"to\">v_y²</text><text x=\"94\" y=\"128\" text-anchor=\"end\" class=\"to\">v_z²</text><text x=\"290\" y=\"150\" text-anchor=\"end\" class=\"tn\">each = ⅓ of v² (mean)</text></svg>",
          "cap": "No direction is special, so each axis gets a third of the average v²"
        },
        {
          "move": "Do",
          "think": "Put it together. Collisions between molecules do not matter: they just swap velocities, and on average the same numbers keep heading for the wall.",
          "write": "$P = \\dfrac{1}{3}\\dfrac{N}{V}m\\overline{v^2}$"
        },
        {
          "move": "Check",
          "think": "Units: m⁻³ × kg × m² s⁻² = kg m⁻¹ s⁻², which is N/m², a pascal. Multiply by $V$: $PV = \\frac{2}{3}N(\\frac{1}{2}m\\overline{v^2}) = \\frac{2}{3}E$, and comparing with $PV = Nk_BT$ gives the average kinetic energy $\\frac{3}{2}k_BT$.",
          "write": "Pa ✓, and $PV = \\frac{2}{3}E$"
        }
      ],
      "answer": "$P = \\dfrac{1}{3}\\dfrac{N}{V}m\\overline{v^2} = \\dfrac{1}{3}\\rho\\overline{v^2}$, where $\\rho = (N/V)m$ is the density of the gas.",
      "carry": "For a crowd of molecules: work out what one molecule does, count how many do it per second, then average, using symmetry to share the average equally among directions.",
      "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M200 20 L240 5 L240 125 L200 140 Z\" class=\"fs\"/><path d=\"M200 20 L240 5 L240 125 L200 140 Z\" class=\"k\"/><text x=\"220\" y=\"158\" text-anchor=\"middle\" class=\"ts\">wall, area A</text><line x1=\"30\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"280\" y=\"156\" text-anchor=\"end\" class=\"tn\">x</text><circle cx=\"110\" cy=\"75\" r=\"4.5\" class=\"ink\"/><line x1=\"110\" y1=\"75\" x2=\"160\" y2=\"50\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"75\" x2=\"160\" y2=\"75\" class=\"a d\" marker-end=\"url(#ao)\"/><text x=\"135\" y=\"92\" text-anchor=\"middle\" class=\"to\">v_x</text><text x=\"166\" y=\"44\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"60\" y=\"40\" text-anchor=\"middle\" class=\"ts\">mass m</text></svg>",
      "cap": "A wall of area A, and one molecule heading for it"
    }
  ],
  "stuck": [
    {
      "move": "Picture one molecule",
      "how": "Forget the crowd. Follow one molecule and ask what it does: how fast, which way, how often it hits something.",
      "eg": "For pressure, follow one molecule bouncing between two walls a distance $L$ apart: it hits the same wall once every $2L/v_x$ seconds.",
      "fig": "<svg viewBox=\"0 0 280 140\"><line x1=\"40\" y1=\"15\" x2=\"40\" y2=\"100\" class=\"k w3\"/><line x1=\"240\" y1=\"15\" x2=\"240\" y2=\"100\" class=\"k w3\"/><circle cx=\"140\" cy=\"45\" r=\"4\" class=\"ink\"/><line x1=\"140\" y1=\"45\" x2=\"180\" y2=\"45\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"232\" y1=\"70\" x2=\"48\" y2=\"70\" class=\"m d\" marker-end=\"url(#am)\"/><path d=\"M40 118 H240 M40 113 V123 M240 113 V123\" class=\"k1\"/><text x=\"140\" y=\"134\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"140\" y=\"30\" text-anchor=\"middle\" class=\"tn\">v_x</text></svg>",
      "cap": "One molecule hits the same wall once every 2L/v_x"
    },
    {
      "move": "Use a ratio, not the full formula",
      "how": "Write how the answer depends on the quantities that change, and cancel everything that stays the same.",
      "eg": "$v_{rms} \\propto \\sqrt{T/M}$: oxygen has 16 times the molar mass of hydrogen, so at the same $T$ it moves $1/4$ as fast. No constants needed.",
      "fig": "<svg viewBox=\"0 0 280 145\"><line x1=\"30\" y1=\"120\" x2=\"260\" y2=\"120\" class=\"k1\"/><rect x=\"60\" y=\"24\" width=\"50\" height=\"96\" class=\"fo\"/><rect x=\"60\" y=\"24\" width=\"50\" height=\"96\" class=\"a\"/><rect x=\"170\" y=\"96\" width=\"50\" height=\"24\" class=\"fn\"/><rect x=\"170\" y=\"96\" width=\"50\" height=\"24\" class=\"k1\"/><text x=\"85\" y=\"138\" text-anchor=\"middle\" class=\"tn\">H₂</text><text x=\"195\" y=\"138\" text-anchor=\"middle\" class=\"tn\">O₂</text><text x=\"85\" y=\"16\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"195\" y=\"88\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"240\" y=\"60\" text-anchor=\"middle\" class=\"tg\">√16 = 4</text></svg>",
      "cap": "v_rms ∝ √(T/M): sixteen times the mass, a quarter of the speed"
    },
    {
      "move": "Draw the molecule and count its motions",
      "how": "Sketch the molecule and list each independent way it can move: along x, y, z, and each turning that changes its position in space.",
      "eg": "A dumbbell (O₂) can move along 3 axes and turn about the 2 axes across its length. Turning about its own length does not count, so $f = 5$.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"106\" y1=\"80\" x2=\"154\" y2=\"80\" class=\"k\"/><circle cx=\"106\" cy=\"80\" r=\"9\" class=\"fn\"/><circle cx=\"106\" cy=\"80\" r=\"9\" class=\"k1\"/><circle cx=\"154\" cy=\"80\" r=\"9\" class=\"fn\"/><circle cx=\"154\" cy=\"80\" r=\"9\" class=\"k1\"/><line x1=\"163\" y1=\"80\" x2=\"196\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"70\" x2=\"130\" y2=\"38\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"122\" y1=\"90\" x2=\"100\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M115.6 40.5 A42 42 0 0 0 90.5 65.6\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M144.4 119.5 A42 42 0 0 0 169.5 94.4\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"80\" x2=\"196\" y2=\"80\" class=\"m d\"/><text x=\"178\" y=\"120\" text-anchor=\"start\" class=\"ts\">spin about this axis</text><text x=\"178\" y=\"134\" text-anchor=\"start\" class=\"ts\">does not count</text><text x=\"30\" y=\"28\" text-anchor=\"start\" class=\"tg\">3 + 2 = 5</text></svg>",
      "cap": "A dumbbell: 3 ways to move, 2 ways to turn that count"
    },
    {
      "move": "Check the units",
      "how": "Put the units into the formula. A wrong unit often shows up as a factor of 1000 or of about 31.6.",
      "eg": "In $\\sqrt{3RT/M}$, use $M$ in kg/mol. With 32 g/mol in place of 0.032 kg/mol, the speed comes out $\\sqrt{1000} \\approx 31.6$ times too small.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"14\" width=\"110\" height=\"44\" rx=\"8\" class=\"fo\"/><text x=\"65\" y=\"33\" text-anchor=\"middle\" class=\"tr\">M = 32 g/mol</text><text x=\"65\" y=\"49\" text-anchor=\"middle\" class=\"ts\">wrong in √(3RT/M)</text><text x=\"132\" y=\"40\" text-anchor=\"middle\" class=\"t\">→</text><rect x=\"145\" y=\"14\" width=\"145\" height=\"44\" rx=\"8\" class=\"fg\"/><text x=\"217.5\" y=\"33\" text-anchor=\"middle\" class=\"tg\">M = 0.032 kg/mol</text><text x=\"217.5\" y=\"49\" text-anchor=\"middle\" class=\"ts\">right</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"tn\">O₂ at 300 K: 484 m/s, not 15 m/s</text></svg>",
      "cap": "Molar mass in kg/mol, or the speed is 31.6 times too small"
    },
    {
      "move": "Try an extreme case",
      "how": "Push one quantity to zero or to a very large value and see whether the formula behaves sensibly.",
      "eg": "In $l = 1/(\\sqrt{2}\\pi(N/V)d^2)$, let the molecules shrink to points, $d \\to 0$: they would never collide, and indeed $l$ becomes infinite.",
      "fig": "<svg viewBox=\"0 0 280 150\"><rect x=\"20\" y=\"15\" width=\"240\" height=\"95\" class=\"fw\"/><rect x=\"20\" y=\"15\" width=\"240\" height=\"95\" class=\"k\"/><line x1=\"40\" y1=\"40\" x2=\"240\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"240\" y1=\"70\" x2=\"40\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"60\" y1=\"95\" x2=\"240\" y2=\"95\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"40\" cy=\"40\" r=\"1.5\" class=\"ink\"/><circle cx=\"240\" cy=\"70\" r=\"1.5\" class=\"ink\"/><circle cx=\"60\" cy=\"95\" r=\"1.5\" class=\"ink\"/><text x=\"140\" y=\"135\" text-anchor=\"middle\" class=\"tn\">d → 0: l → ∞</text></svg>",
      "cap": "Shrink the molecules to points and they never meet"
    },
    {
      "move": "Use conservation of energy",
      "how": "When gases mix or share energy in an insulated box, the total internal energy stays the same. Write it before and after.",
      "eg": "One mole of helium at 300 K mixed with one mole of helium at 500 K: $\\frac{3}{2}R(300) + \\frac{3}{2}R(500) = 2 \\times \\frac{3}{2}RT$, so $T = 400$ K.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"10\" y=\"20\" width=\"80\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"50\" y=\"42\" text-anchor=\"middle\" class=\"tn\">1 mol He</text><text x=\"50\" y=\"58\" text-anchor=\"middle\" class=\"ts\">300 K</text><text x=\"100\" y=\"50\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"110\" y=\"20\" width=\"80\" height=\"50\" rx=\"8\" class=\"fo\"/><text x=\"150\" y=\"42\" text-anchor=\"middle\" class=\"tn\">1 mol He</text><text x=\"150\" y=\"58\" text-anchor=\"middle\" class=\"ts\">500 K</text><text x=\"200\" y=\"50\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"210\" y=\"20\" width=\"80\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"250\" y=\"42\" text-anchor=\"middle\" class=\"tg\">2 mol He</text><text x=\"250\" y=\"58\" text-anchor=\"middle\" class=\"ts\">400 K</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"tn\">(3/2)R(300 + 500) = 2 × (3/2)R T</text></svg>",
      "cap": "In an insulated box the total internal energy stays the same"
    }
  ],
  "checks": [
    "Use kelvin for $T$ and kg/mol for $M$ in $v_{rms} = \\sqrt{3RT/M}$.",
    "The average kinetic energy per molecule, $\\frac{3}{2}k_BT$, depends only on temperature: about $6.2 \\times 10^{-21}$ J at 300 K for every gas.",
    "For an ideal gas $\\gamma$ lies between 1 and $5/3$, and $C_v$ is at least $\\frac{3}{2}R$.",
    "Molecular speeds at room temperature are a few hundred metres per second (nitrogen at 300 K: about 517 m/s); an answer far from that needs a second look."
  ],
  "life": {
    "examples": [
      {
        "title": "Mean free path",
        "q": "Estimate the mean free path of air molecules at 300 K and 1 atm, taking the molecular diameter as $d = 3 \\times 10^{-10}$ m. Why does a smell spread far more slowly than the molecules move?",
        "life": "Open a bottle of perfume in a still room: someone a few metres away smells it only after a while, and most of that spreading is done by gentle air currents, not by the molecules flying straight across.",
        "solve": "The real thing says: the molecules do not fly straight across. Prove it: $l = \\dfrac{k_BT}{\\sqrt{2}\\pi d^2P} = \\dfrac{1.38 \\times 10^{-23} \\times 300}{1.414 \\times 3.14 \\times 9 \\times 10^{-20} \\times 1.013 \\times 10^5} \\approx 1 \\times 10^{-7}$ m. Moving at a few hundred metres per second, each molecule collides about $5 \\times 10^9$ times a second and changes direction every time, so it wanders in a random zig-zag and gets only slowly anywhere.",
        "cap": "Billions of collisions a second turn a fast molecule into a slow wanderer",
        "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"20\" y=\"60\" width=\"36\" height=\"70\" rx=\"4\" class=\"fn\"/><rect x=\"20\" y=\"60\" width=\"36\" height=\"70\" rx=\"4\" class=\"k1\"/><rect x=\"30\" y=\"46\" width=\"16\" height=\"14\" class=\"fs\"/><rect x=\"30\" y=\"46\" width=\"16\" height=\"14\" class=\"k1\"/><text x=\"38\" y=\"148\" text-anchor=\"middle\" class=\"ts\">perfume</text><polyline points=\"46,50 70,26 88,64 112,36 124,84 150,52 170,92 196,60 214,100 240,74\" class=\"a\"/><circle cx=\"70\" cy=\"26\" r=\"3\" class=\"ink\"/><circle cx=\"88\" cy=\"64\" r=\"3\" class=\"ink\"/><circle cx=\"112\" cy=\"36\" r=\"3\" class=\"ink\"/><circle cx=\"124\" cy=\"84\" r=\"3\" class=\"ink\"/><circle cx=\"150\" cy=\"52\" r=\"3\" class=\"ink\"/><circle cx=\"170\" cy=\"92\" r=\"3\" class=\"ink\"/><circle cx=\"196\" cy=\"60\" r=\"3\" class=\"ink\"/><circle cx=\"214\" cy=\"100\" r=\"3\" class=\"ink\"/><path d=\"M262 60 C280 62 284 84 270 92 L278 102 L266 104\" class=\"k\"/><text x=\"262\" y=\"128\" text-anchor=\"middle\" class=\"ts\">nose</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"to\">each step about 10⁻⁷ m</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"ts\">fast molecules, slow progress</text></svg>"
      },
      {
        "title": "Pressure rises with temperature",
        "q": "A car tyre holds air at 27 °C and an absolute pressure of $3.0 \\times 10^5$ Pa. After a long drive the air inside is at 57 °C. Taking the volume as fixed, find the new pressure, and explain the rise using molecules.",
        "life": "Tyre makers ask drivers to check tyre pressure when the tyres are cold, because the pressure reads higher after a drive has warmed the air inside.",
        "solve": "The real thing says: hotter air, higher pressure. Prove it: with $V$ and the amount fixed, $P/T$ is constant, so $P_2 = 3.0 \\times 10^5 \\times \\dfrac{330}{300} = 3.3 \\times 10^5$ Pa, a 10 percent rise. In terms of molecules, $P = \\frac{1}{3}\\frac{N}{V}m\\overline{v^2}$ and $\\overline{v^2} \\propto T$: warmer molecules hit the walls harder and more often.",
        "cap": "Same air, same volume, hotter molecules",
        "fig": "<svg viewBox=\"0 0 300 165\"><circle cx=\"80\" cy=\"85\" r=\"58\" class=\"fs\"/><circle cx=\"80\" cy=\"85\" r=\"58\" class=\"k w3\"/><circle cx=\"80\" cy=\"85\" r=\"30\" class=\"fw\"/><circle cx=\"80\" cy=\"85\" r=\"30\" class=\"k1\"/><text x=\"80\" y=\"89\" text-anchor=\"middle\" class=\"tn\">27 °C</text><line x1=\"150\" y1=\"85\" x2=\"172\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"240\" cy=\"85\" r=\"50\" class=\"fo\"/><circle cx=\"240\" cy=\"85\" r=\"50\" class=\"k w3\"/><circle cx=\"240\" cy=\"85\" r=\"24\" class=\"fw\"/><circle cx=\"240\" cy=\"85\" r=\"24\" class=\"k1\"/><text x=\"240\" y=\"89\" text-anchor=\"middle\" class=\"to\">57 °C</text><text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"tn\">3.0 × 10⁵ Pa</text><text x=\"240\" y=\"160\" text-anchor=\"middle\" class=\"to\">P₂ = ?</text></svg>"
      },
      {
        "title": "Specific heat of a solid",
        "q": "Using $C = 3R$ per mole for a solid, estimate the specific heat (per kg) of aluminium ($M = 27$ g/mol) and of copper ($M = 63.5$ g/mol). Which needs more heat per kilogram to warm by 1 K?",
        "life": "An aluminium vessel takes more heat to warm up than a copper vessel of the same mass: the measured specific heat of aluminium (about 900 J kg⁻¹ K⁻¹) is more than twice that of copper (about 385 J kg⁻¹ K⁻¹).",
        "solve": "The real thing says: aluminium needs more. Prove it: by equipartition each atom of a solid vibrates in 3 directions with $k_BT$ each, so one mole has $U = 3RT$ and $C = 3R$. Per kilogram, $s = 3R/M$: aluminium $3 \\times 8.314/0.027 \\approx 924$ J kg⁻¹ K⁻¹, copper $3 \\times 8.314/0.0635 \\approx 393$ J kg⁻¹ K⁻¹, close to the measured values. A kilogram of the lighter aluminium atoms simply holds more atoms.",
        "cap": "Lighter atoms: more of them in each kilogram",
        "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"20\" y=\"30\" width=\"110\" height=\"90\" class=\"fw\"/><rect x=\"20\" y=\"30\" width=\"110\" height=\"90\" class=\"k\"/><circle cx=\"35\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"35\" cy=\"65\" r=\"4\" class=\"ink\"/><circle cx=\"35\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"35\" cy=\"105\" r=\"4\" class=\"ink\"/><circle cx=\"51\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"51\" cy=\"65\" r=\"4\" class=\"ink\"/><circle cx=\"51\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"51\" cy=\"105\" r=\"4\" class=\"ink\"/><circle cx=\"67\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"67\" cy=\"65\" r=\"4\" class=\"ink\"/><circle cx=\"67\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"67\" cy=\"105\" r=\"4\" class=\"ink\"/><circle cx=\"83\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"83\" cy=\"65\" r=\"4\" class=\"ink\"/><circle cx=\"83\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"83\" cy=\"105\" r=\"4\" class=\"ink\"/><circle cx=\"99\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"99\" cy=\"65\" r=\"4\" class=\"ink\"/><circle cx=\"99\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"99\" cy=\"105\" r=\"4\" class=\"ink\"/><circle cx=\"115\" cy=\"45\" r=\"4\" class=\"ink\"/><circle cx=\"115\" cy=\"65\" r=\"4\" class=\"ink\"/><circle cx=\"115\" cy=\"85\" r=\"4\" class=\"ink\"/><circle cx=\"115\" cy=\"105\" r=\"4\" class=\"ink\"/><text x=\"75\" y=\"140\" text-anchor=\"middle\" class=\"tn\">aluminium, 1 kg</text><text x=\"75\" y=\"156\" text-anchor=\"middle\" class=\"tg\">s ≈ 924 J/(kg K)</text><rect x=\"170\" y=\"30\" width=\"110\" height=\"90\" class=\"fw\"/><rect x=\"170\" y=\"30\" width=\"110\" height=\"90\" class=\"k\"/><circle cx=\"190\" cy=\"50\" r=\"7\" class=\"ink\"/><circle cx=\"190\" cy=\"78\" r=\"7\" class=\"ink\"/><circle cx=\"190\" cy=\"106\" r=\"7\" class=\"ink\"/><circle cx=\"214\" cy=\"50\" r=\"7\" class=\"ink\"/><circle cx=\"214\" cy=\"78\" r=\"7\" class=\"ink\"/><circle cx=\"214\" cy=\"106\" r=\"7\" class=\"ink\"/><circle cx=\"238\" cy=\"50\" r=\"7\" class=\"ink\"/><circle cx=\"238\" cy=\"78\" r=\"7\" class=\"ink\"/><circle cx=\"238\" cy=\"106\" r=\"7\" class=\"ink\"/><circle cx=\"262\" cy=\"50\" r=\"7\" class=\"ink\"/><circle cx=\"262\" cy=\"78\" r=\"7\" class=\"ink\"/><circle cx=\"262\" cy=\"106\" r=\"7\" class=\"ink\"/><text x=\"225\" y=\"140\" text-anchor=\"middle\" class=\"tn\">copper, 1 kg</text><text x=\"225\" y=\"156\" text-anchor=\"middle\" class=\"tn\">s ≈ 393 J/(kg K)</text></svg>"
      }
    ]
  }
};
