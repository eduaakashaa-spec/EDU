/* Chemistry Studio (Class 12), Chapter 1 Solutions: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry",
  "id": "ch1",
  "model": {
    "name": "Count the particles, pick the unit, apply the law",
    "idea": "Almost every question in this chapter asks what the solute particles do to the solvent. Decide who is the solvent and who is the solute, express the amount in the unit the law needs, count the real number of particles, then apply the law and check the direction of the change.",
    "steps": [
      {
        "k": "Name the parts",
        "ask": "Which is the solvent, which is the solute, and is the solute volatile, an electrolyte or neither?",
        "tip": "A non-volatile solute adds nothing to the vapour. Two volatile liquids both add to it."
      },
      {
        "k": "Pick the unit the law needs",
        "ask": "Does this law use mole fraction, molality or molarity?",
        "tip": "Raoult and Henry: mole fraction. $\\Delta T_b$ and $\\Delta T_f$: molality (mol per kg of solvent). Osmotic pressure: molarity (mol per litre of solution)."
      },
      {
        "k": "Count the real particles",
        "ask": "Does the solute split into ions or pair up into bigger units in this solvent?",
        "tip": "Write the dissociation or association equation and find the van't Hoff factor $i$ before you use any formula."
      },
      {
        "k": "Apply the law",
        "ask": "Which single formula links what is given to what is asked?",
        "tip": "For a molar mass, rearrange first: $M_2 = \\dfrac{1000\\,K_f\\,w_2}{\\Delta T_f\\,w_1}$, then put in the numbers."
      },
      {
        "k": "Check the direction",
        "ask": "Did the vapour pressure and freezing point go down and the boiling point go up?",
        "tip": "If ions are present, the effect is bigger and the molar mass you get is smaller than the true one."
      }
    ],
    "cues": [
      [
        "boiling point or freezing point of a solution",
        "molality and $\\Delta T = i K m$; the freezing point is $T_f^{\\circ} - \\Delta T_f$"
      ],
      [
        "osmotic pressure, a protein or a polymer",
        "$\\pi = iCRT$ with molarity and the volume in litres"
      ],
      [
        "two volatile liquids and the vapour above them",
        "Raoult's law for each liquid, add for the total, then $y = p/p_{total}$"
      ],
      [
        "a gas dissolving under pressure",
        "Henry's law $p = K_H x$: a bigger $K_H$ means the gas is less soluble"
      ],
      [
        "abnormal molar mass, a salt in water or an acid in benzene",
        "the van't Hoff factor: ions make $i \\gt 1$, dimers make $i \\lt 1$"
      ],
      [
        "mixing warms up or cools down, an azeotrope",
        "compare A–B attractions with A–A and B–B to decide the deviation"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"18\" y=\"81\" width=\"86\" height=\"74\" class=\"fn\"/><path d=\"M18 55v100h86v-100\" class=\"k\"/><circle cx=\"35\" cy=\"110\" r=\"3.5\" class=\"dot\"/><circle cx=\"60\" cy=\"130\" r=\"3.5\" class=\"dot\"/><circle cx=\"85\" cy=\"105\" r=\"3.5\" class=\"dot\"/><circle cx=\"48\" cy=\"145\" r=\"3.5\" class=\"dot\"/><circle cx=\"80\" cy=\"140\" r=\"3.5\" class=\"dot\"/><circle cx=\"66\" cy=\"95\" r=\"3.5\" class=\"dot\"/><text x=\"61\" y=\"175\" text-anchor=\"middle\" class=\"ts\">solution</text><text x=\"61\" y=\"44\" text-anchor=\"middle\" class=\"ts\">solute: orange</text><line x1=\"110\" y1=\"112\" x2=\"140\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"146\" y=\"88\" width=\"66\" height=\"48\" rx=\"8\" class=\"fo\"/><rect x=\"146\" y=\"88\" width=\"66\" height=\"48\" rx=\"8\" class=\"k1\"/><text x=\"179\" y=\"107\" text-anchor=\"middle\" class=\"tn\">count</text><text x=\"179\" y=\"126\" text-anchor=\"middle\" class=\"to\">i × m</text><line x1=\"214\" y1=\"104\" x2=\"246\" y2=\"36\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"216\" y1=\"108\" x2=\"246\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"216\" y1=\"116\" x2=\"246\" y2=\"132\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"214\" y1=\"120\" x2=\"246\" y2=\"178\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"252\" y=\"40\" text-anchor=\"start\" class=\"tn\">p ↓</text><text x=\"252\" y=\"88\" text-anchor=\"start\" class=\"tn\">Tb ↑</text><text x=\"252\" y=\"136\" text-anchor=\"start\" class=\"tn\">Tf ↓</text><text x=\"252\" y=\"182\" text-anchor=\"start\" class=\"tn\">π</text></svg>",
    "cap": "Count the solute particles; every colligative effect follows from that count"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why do we use molality, not molarity, when we measure the elevation of boiling point or the depression of freezing point?",
      "hint": "These experiments change the temperature a lot. Which changes with temperature: the mass of the solvent or the volume of the solution?",
      "answer": "Molality is moles of solute per kilogram of solvent, and mass does not change with temperature. Molarity uses the volume of the solution, and liquids expand when heated and contract when cooled. Since the boiling and freezing point experiments are done far from room temperature, molarity would drift, while molality stays fixed.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"70\" width=\"80\" height=\"60\" class=\"fn\"/><path d=\"M40 30v100h80v-100\" class=\"k\"/><line x1=\"34\" y1=\"70\" x2=\"126\" y2=\"70\" class=\"m d\"/><text x=\"80\" y=\"150\" text-anchor=\"middle\" class=\"tn\">at 25 °C</text><rect x=\"170\" y=\"58\" width=\"80\" height=\"72\" class=\"fn\"/><path d=\"M170 30v100h80v-100\" class=\"k\"/><line x1=\"166\" y1=\"58\" x2=\"256\" y2=\"58\" class=\"a d\"/><text x=\"210\" y=\"150\" text-anchor=\"middle\" class=\"tn\">at 90 °C</text><text x=\"145\" y=\"46\" text-anchor=\"middle\" class=\"to\">level?</text><text x=\"145\" y=\"166\" text-anchor=\"middle\" class=\"ts\">Same water, same solute, different temperature</text></svg>",
      "cap": "The same solution, cold and hot"
    },
    {
      "type": "why",
      "q": "Why is osmotic pressure the best colligative property for finding the molar mass of a protein or a polymer?",
      "hint": "A protein has a huge molar mass, so a few grams give very few moles. Estimate $\\Delta T_f$ and $\\pi$ for 1 g of a protein of molar mass 50 000 g/mol in 100 g (about 0.1 L) of water at 300 K.",
      "answer": "Few moles means a tiny effect. For 1 g of a 50 000 g/mol protein in 100 g of water, $\\Delta T_f = 1.86 \\times 0.0002 = 0.000372$ K, far too small to measure. The osmotic pressure is $\\pi = CRT = 0.0002 \\times 0.083 \\times 300 \\approx 0.005$ bar, which pushes a column of water up about 5 cm and is easy to measure. Osmotic pressure is also measured at room temperature, so a protein that breaks down on heating is not harmed.",
      "fig": "<svg viewBox=\"0 0 290 190\"><path d=\"M70 20 V140 H150 M150 140 H230 V20\" class=\"k\"/><path d=\"M100 20 V110 H200 V20\" class=\"k\"/><rect x=\"72\" y=\"70\" width=\"26\" height=\"70\" class=\"fn\"/><rect x=\"98\" y=\"112\" width=\"50\" height=\"27\" class=\"fn\"/><rect x=\"152\" y=\"112\" width=\"50\" height=\"27\" class=\"fo\"/><rect x=\"202\" y=\"40\" width=\"26\" height=\"100\" class=\"fo\"/><line x1=\"150\" y1=\"108\" x2=\"150\" y2=\"142\" class=\"a w3\"/><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"to\">membrane</text><text x=\"60\" y=\"74\" text-anchor=\"end\" class=\"ts\">water</text><text x=\"215\" y=\"12\" text-anchor=\"middle\" class=\"ts\">protein solution</text><line x1=\"236\" y1=\"70\" x2=\"262\" y2=\"70\" class=\"m d\"/><line x1=\"236\" y1=\"40\" x2=\"262\" y2=\"40\" class=\"m d\"/><line x1=\"256\" y1=\"68\" x2=\"256\" y2=\"44\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"268\" y=\"60\" text-anchor=\"start\" class=\"tg\">h</text><text x=\"150\" y=\"184\" text-anchor=\"middle\" class=\"ts\">Water moves in until the column h stops it</text></svg>",
      "cap": "An osmometer: the solution side rises until its pressure stops the flow"
    },
    {
      "type": "predict",
      "q": "Predict the order of freezing points of 0.1 m aqueous solutions of glucose, NaCl and CaCl₂. Explain.",
      "hint": "A colligative property counts particles. How many particles does one formula unit of each give in water?",
      "answer": "Glucose does not ionise ($i = 1$), NaCl gives Na⁺ and Cl⁻ ($i \\approx 2$) and CaCl₂ gives Ca²⁺ and 2Cl⁻ ($i \\approx 3$). Since $\\Delta T_f = iK_f m$ and $m$ is the same, the depression is largest for CaCl₂. So the freezing points are in the order glucose $\\gt$ NaCl $\\gt$ CaCl₂ (about $-0.19$, $-0.37$ and $-0.56$ °C for complete dissociation)."
    },
    {
      "type": "whatif",
      "q": "Blood cells are isotonic with 0.9% (mass/volume) NaCl. What happens to a red blood cell placed in (a) 0.5% NaCl and (b) 2% NaCl?",
      "hint": "Water moves through the cell membrane from the side with fewer solute particles to the side with more. Which side has more particles in each case?",
      "answer": "(a) 0.5% NaCl is hypotonic: it has fewer particles than the cell, so water flows into the cell, which swells and may burst. (b) 2% NaCl is hypertonic: it has more particles, so water flows out of the cell and it shrinks. Only a 0.9% solution leaves the cell unchanged, which is why drips use normal saline, not pure water.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"20\" y=\"34\" width=\"110\" height=\"96\" class=\"fn\"/><path d=\"M20 20v110h110v-110\" class=\"k\"/><ellipse cx=\"75\" cy=\"85\" rx=\"32\" ry=\"20\" class=\"fo\"/><ellipse cx=\"75\" cy=\"85\" rx=\"32\" ry=\"20\" class=\"a\"/><text x=\"75\" y=\"89\" text-anchor=\"middle\" class=\"to\">0.9%</text><text x=\"75\" y=\"150\" text-anchor=\"middle\" class=\"tn\">0.5% NaCl</text><rect x=\"160\" y=\"34\" width=\"110\" height=\"96\" class=\"fs\"/><path d=\"M160 20v110h110v-110\" class=\"k\"/><ellipse cx=\"215\" cy=\"85\" rx=\"32\" ry=\"20\" class=\"fo\"/><ellipse cx=\"215\" cy=\"85\" rx=\"32\" ry=\"20\" class=\"a\"/><text x=\"215\" y=\"89\" text-anchor=\"middle\" class=\"to\">0.9%</text><text x=\"215\" y=\"150\" text-anchor=\"middle\" class=\"tn\">2% NaCl</text><text x=\"145\" y=\"166\" text-anchor=\"middle\" class=\"ts\">Which way does water move: in or out?</text></svg>",
      "cap": "Inside the cell: about 0.9% salt. Outside: 0.5% or 2%."
    },
    {
      "type": "flaw",
      "q": "A student finds the molar mass of ethanoic acid (true value 60 g/mol) from the freezing point of its solution in benzene and gets about 120 g/mol. She writes: \"The experiment went wrong.\" Where is the flaw in her reasoning?",
      "hint": "Ethanoic acid has a –COOH group. In a solvent that cannot form hydrogen bonds, what can two ethanoic acid molecules do with each other?",
      "answer": "The experiment may be fine. In benzene, ethanoic acid molecules join in pairs (dimers) through hydrogen bonds, so there are about half as many particles as she assumed ($i \\approx 0.5$). The freezing point falls only half as much, and the molar mass worked out from it comes out about twice the true value. This is an abnormal molar mass, explained by association, not an error."
    },
    {
      "type": "compare",
      "q": "Compare a mixture of ethanol and acetone with a mixture of chloroform and acetone. How do their vapour pressures, $\\Delta_{mix}H$ and $\\Delta_{mix}V$ differ from an ideal solution?",
      "hint": "In each mixture, are the new A–B attractions weaker or stronger than the A–A and B–B attractions they replace? Escaping molecules leave more easily when they are held less tightly.",
      "answer": "Ethanol and acetone: acetone breaks some of ethanol's hydrogen bonds, so A–B attractions are weaker. Molecules escape more easily, the vapour pressure is higher than Raoult's law (positive deviation), mixing absorbs heat ($\\Delta_{mix}H \\gt 0$) and the volume grows ($\\Delta_{mix}V \\gt 0$). Chloroform and acetone: a new hydrogen bond forms between the C–H of chloroform and the O of acetone, so A–B attractions are stronger. The vapour pressure is lower (negative deviation), mixing gives out heat ($\\Delta_{mix}H \\lt 0$) and the volume shrinks ($\\Delta_{mix}V \\lt 0$).",
      "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"160\" x2=\"266\" y2=\"160\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"32\" y=\"24\" text-anchor=\"end\" class=\"tn\">p</text><text x=\"150\" y=\"182\" text-anchor=\"middle\" class=\"ts\">mole fraction of B →</text><line x1=\"40\" y1=\"120\" x2=\"250\" y2=\"50\" class=\"k d\"/><text x=\"36\" y=\"124\" text-anchor=\"end\" class=\"ts\">p°A</text><text x=\"256\" y=\"52\" text-anchor=\"start\" class=\"ts\">p°B</text><line x1=\"145\" y1=\"82\" x2=\"145\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"145\" y1=\"94\" x2=\"145\" y2=\"130\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"152\" y=\"46\" text-anchor=\"start\" class=\"to\">above?</text><text x=\"152\" y=\"134\" text-anchor=\"start\" class=\"to\">below?</text><text x=\"98\" y=\"76\" text-anchor=\"end\" class=\"tn\">ideal</text></svg>",
      "cap": "Raoult’s law is the straight dashed line. Which side does each mixture fall?"
    },
    {
      "type": "real",
      "q": "In hot summer weather, fish in a crowded pond or aquarium are more often seen at the surface, gulping, than in winter. Why does warm water make this more likely?",
      "hint": "The fish need dissolved oxygen. How does the solubility of a gas in water change as the water warms? Think of what happens to $K_H$.",
      "answer": "Dissolving a gas in water gives out heat, so by Le Chatelier's principle less gas dissolves when the water is warmer. In Henry's law terms, $K_H$ rises with temperature, so at the same partial pressure of oxygen the mole fraction $x = p/K_H$ of dissolved oxygen falls. Warm water holds less oxygen, so the fish come up to the surface layer, which is in contact with the air.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"10\" y=\"56\" width=\"130\" height=\"64\" class=\"fo\"/><line x1=\"10\" y1=\"56\" x2=\"140\" y2=\"56\" class=\"a\"/><rect x=\"150\" y=\"56\" width=\"130\" height=\"64\" class=\"fn\"/><line x1=\"150\" y1=\"56\" x2=\"280\" y2=\"56\" class=\"k1\"/><path d=\"M50 66 L62 60 L74 66 L62 72 Z M74 66 L82 60 L82 72 Z\" class=\"k1\"/><text x=\"75\" y=\"100\" text-anchor=\"middle\" class=\"ts\">fish at the top</text><path d=\"M195 96 L207 90 L219 96 L207 102 Z M219 96 L227 90 L227 102 Z\" class=\"k1\"/><text x=\"215\" y=\"116\" text-anchor=\"middle\" class=\"ts\">fish below</text><circle cx=\"18\" cy=\"24\" r=\"8\" class=\"dot\"/><text x=\"80\" y=\"30\" text-anchor=\"middle\" class=\"to\">summer, 35 °C</text><text x=\"215\" y=\"30\" text-anchor=\"middle\" class=\"tn\">winter, 20 °C</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">O₂ in the air above is the same in both</text></svg>",
      "cap": "Summer: warm water. Winter: cool water. Same air above."
    },
    {
      "type": "whatif",
      "q": "Pure water and salt water are separated by a semipermeable membrane. What happens if a pressure larger than the osmotic pressure of the salt water is applied on the salt water side?",
      "hint": "Osmotic pressure is the extra pressure that just stops water flowing into the solution. What if you push harder than that?",
      "answer": "The flow reverses: water is pushed out of the salt solution, through the membrane, into the pure water side. This is reverse osmosis. It is used to make drinking water from sea water and in home water purifiers, with a membrane that lets water through but holds back the dissolved salts.",
      "fig": "<svg viewBox=\"0 0 290 185\"><path d=\"M60 40 V150 H230 V40\" class=\"k\"/><rect x=\"62\" y=\"70\" width=\"86\" height=\"79\" class=\"fn\"/><rect x=\"152\" y=\"70\" width=\"76\" height=\"79\" class=\"fo\"/><line x1=\"150\" y1=\"62\" x2=\"150\" y2=\"150\" class=\"a w3\"/><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"to\">membrane</text><text x=\"105\" y=\"112\" text-anchor=\"middle\" class=\"tn\">pure water</text><text x=\"190\" y=\"112\" text-anchor=\"middle\" class=\"tn\">salt water</text><rect x=\"156\" y=\"60\" width=\"68\" height=\"9\" class=\"ink\"/><line x1=\"190\" y1=\"60\" x2=\"190\" y2=\"34\" class=\"k w3\"/><line x1=\"190\" y1=\"10\" x2=\"190\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"200\" y=\"24\" text-anchor=\"start\" class=\"tn\">P</text><text x=\"220\" y=\"24\" text-anchor=\"start\" class=\"ts\">larger than π</text></svg>",
      "cap": "Push on the salt water side harder than its osmotic pressure"
    }
  ],
  "worked": [
    {
      "title": "How much does a salt dissociate?",
      "level": "Board 3 marks · JEE Main",
      "q": "1.74 g of K₂SO₄ (molar mass 174 g/mol) is dissolved in 100 g of water. The solution freezes at $-0.484$ °C. Find the van't Hoff factor, the degree of dissociation of K₂SO₄, and the molar mass a student would get if she ignored the dissociation. Take $K_f = 1.86$ K kg mol⁻¹ for water.",
      "hard": "There are three answers chained together, and two traps: the number of ions per formula unit, and which way the molar mass moves when ions form.",
      "steps": [
        {
          "move": "Read",
          "think": "The observed freezing point is given. If I find the depression expected with no dissociation, the ratio of the two is $i$. Then $i$ gives the degree of dissociation.",
          "write": "Observed $\\Delta T_f = 0 - (-0.484) = 0.484$ K."
        },
        {
          "move": "Picture",
          "think": "One K₂SO₄ gives two K⁺ and one SO₄²⁻: three ions. If a fraction $\\alpha$ splits, each formula unit leaves $1 - \\alpha$ units unsplit plus $3\\alpha$ ions.",
          "write": "$\\text{K}_2\\text{SO}_4 \\to 2\\text{K}^+ + \\text{SO}_4^{2-}$, so $n = 3$ and $i = 1 + 2\\alpha$.",
          "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"10\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"fs\"/><rect x=\"10\" y=\"30\" width=\"80\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"50\" y=\"55\" text-anchor=\"middle\" class=\"tn\">K₂SO₄</text><line x1=\"96\" y1=\"50\" x2=\"136\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"160\" cy=\"38\" r=\"11\" class=\"pos\"/><text x=\"160\" y=\"42\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"64\" r=\"11\" class=\"pos\"/><text x=\"160\" y=\"68\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"180\" y=\"42\" text-anchor=\"start\" class=\"tr\">K⁺</text><text x=\"180\" y=\"68\" text-anchor=\"start\" class=\"tr\">K⁺</text><circle cx=\"232\" cy=\"51\" r=\"16\" class=\"neg\"/><text x=\"232\" y=\"55\" text-anchor=\"middle\" class=\"tw\">2−</text><text x=\"232\" y=\"90\" text-anchor=\"middle\" class=\"tn\">SO₄²⁻</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"ts\">n = 3 particles if it splits fully</text></svg>",
          "cap": "One formula unit gives three ions"
        },
        {
          "move": "Do",
          "think": "Molality first: moles of salt over kilograms of water. Then the depression as if nothing dissociated.",
          "write": "$m = \\dfrac{1.74/174}{0.100} = 0.100$ mol/kg; calculated $\\Delta T_f = 1.86 \\times 0.100 = 0.186$ K"
        },
        {
          "move": "Do",
          "think": "$i$ is observed over calculated. Then solve $i = 1 + 2\\alpha$ for $\\alpha$.",
          "write": "$i = \\dfrac{0.484}{0.186} = 2.60$; $\\alpha = \\dfrac{i - 1}{2} = \\dfrac{1.60}{2} = 0.80$, that is 80%"
        },
        {
          "move": "Reason",
          "think": "If she ignores dissociation she sees 2.6 times as many particles as she thinks are there, so she thinks each mole weighs 2.6 times less.",
          "write": "$M_{obs} = \\dfrac{M_{normal}}{i} = \\dfrac{174}{2.60} \\approx 66.9$ g/mol"
        },
        {
          "move": "Check",
          "think": "$i$ must lie between 1 (no split) and 3 (full split): 2.60 does. The ions made the effect bigger, so the molar mass from the data is smaller than 174. Both make sense.",
          "write": "$1 \\lt 2.60 \\lt 3$ ✓ and $66.9 \\lt 174$ ✓",
          "fig": "<svg viewBox=\"0 0 290 100\"><line x1=\"20\" y1=\"50\" x2=\"270\" y2=\"50\" class=\"k1\"/><line x1=\"40\" y1=\"44\" x2=\"40\" y2=\"56\" class=\"k1\"/><line x1=\"250\" y1=\"44\" x2=\"250\" y2=\"56\" class=\"k1\"/><text x=\"40\" y=\"74\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"250\" y=\"74\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"40\" y=\"90\" text-anchor=\"middle\" class=\"ts\">no split</text><text x=\"250\" y=\"90\" text-anchor=\"middle\" class=\"ts\">full split</text><circle cx=\"208\" cy=\"50\" r=\"6\" class=\"dot\"/><text x=\"208\" y=\"34\" text-anchor=\"middle\" class=\"to\">i = 2.60</text><text x=\"198\" y=\"76\" text-anchor=\"end\" class=\"tg\">α = 0.80</text></svg>",
          "cap": "i must lie between no split and a full split"
        }
      ],
      "answer": "$i = 2.60$, the degree of dissociation is 0.80 (80%), and ignoring dissociation gives an apparent molar mass of about 66.9 g/mol instead of 174 g/mol.",
      "carry": "For any electrolyte, first write the ions and count $n$. Then $i = 1 + \\alpha(n - 1)$, and the apparent molar mass is the true one divided by $i$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"60\" width=\"110\" height=\"80\" class=\"fn\"/><path d=\"M40 30v110h110v-110\" class=\"k\"/><circle cx=\"65\" cy=\"100\" r=\"3.5\" class=\"dot\"/><circle cx=\"90\" cy=\"120\" r=\"3.5\" class=\"dot\"/><circle cx=\"120\" cy=\"95\" r=\"3.5\" class=\"dot\"/><circle cx=\"130\" cy=\"125\" r=\"3.5\" class=\"dot\"/><circle cx=\"75\" cy=\"128\" r=\"3.5\" class=\"dot\"/><circle cx=\"105\" cy=\"82\" r=\"3.5\" class=\"dot\"/><line x1=\"185\" y1=\"10\" x2=\"185\" y2=\"120\" class=\"k w3\"/><circle cx=\"185\" cy=\"128\" r=\"8\" class=\"pos\"/><line x1=\"185\" y1=\"60\" x2=\"185\" y2=\"120\" class=\"r w4\"/><text x=\"198\" y=\"64\" text-anchor=\"start\" class=\"tr\">−0.484 °C</text><text x=\"145\" y=\"160\" text-anchor=\"middle\" class=\"tn\">1.74 g K₂SO₄ + 100 g water</text><text x=\"198\" y=\"84\" text-anchor=\"start\" class=\"ts\">freezes</text></svg>",
      "cap": "1.74 g of K₂SO₄ in 100 g of water"
    },
    {
      "title": "Chloroform and acetone: which deviation?",
      "level": "Board 3 marks",
      "q": "When chloroform and acetone are mixed, the mixture becomes slightly warm. (a) What type of deviation from Raoult's law does this mixture show? (b) Give the signs of $\\Delta_{mix}H$ and $\\Delta_{mix}V$. (c) What kind of azeotrope can it form, and why can fractional distillation not give both liquids pure?",
      "hard": "The question gives one small fact (it warms up) and wants four conclusions. You have to go from heat to attractions, from attractions to vapour pressure, and from vapour pressure to boiling point.",
      "steps": [
        {
          "move": "Read",
          "think": "Warming on mixing means heat is given out, so $\\Delta_{mix}H$ is negative. Heat comes out when new attractions are stronger than the old ones.",
          "write": "Mixing is exothermic: $\\Delta_{mix}H \\lt 0$."
        },
        {
          "move": "Recall",
          "think": "What new attraction forms? Chloroform's C–H is made slightly positive by three Cl atoms, and acetone has an O with lone pairs. They form a hydrogen bond that neither pure liquid has.",
          "write": "Cl₃C–H ··· O=C(CH₃)₂: A–B attractions are stronger than A–A and B–B.",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"28\" y=\"40\" text-anchor=\"middle\" class=\"tn\">Cl</text><text x=\"28\" y=\"96\" text-anchor=\"middle\" class=\"tn\">Cl</text><text x=\"12\" y=\"68\" text-anchor=\"middle\" class=\"tn\">Cl</text><path d=\"M36 46 L56 64 M36 90 L56 72 M24 64 L50 68\" class=\"k1\"/><text x=\"62\" y=\"72\" text-anchor=\"middle\" class=\"tn\">C</text><line x1=\"72\" y1=\"68\" x2=\"98\" y2=\"68\" class=\"k1\"/><text x=\"106\" y=\"72\" text-anchor=\"middle\" class=\"tn\">H</text><line x1=\"116\" y1=\"68\" x2=\"160\" y2=\"68\" class=\"a dd w3\"/><text x=\"168\" y=\"72\" text-anchor=\"middle\" class=\"tr\">O</text><path d=\"M178 64 H200 M178 72 H200\" class=\"k1\"/><text x=\"208\" y=\"72\" text-anchor=\"middle\" class=\"tn\">C</text><path d=\"M218 64 L240 46 M218 72 L240 90\" class=\"k1\"/><text x=\"256\" y=\"44\" text-anchor=\"middle\" class=\"tn\">CH₃</text><text x=\"256\" y=\"98\" text-anchor=\"middle\" class=\"tn\">CH₃</text><text x=\"138\" y=\"56\" text-anchor=\"middle\" class=\"to\">H bond</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"ts\">A–B attraction stronger than A–A or B–B</text></svg>",
          "cap": "A new hydrogen bond that neither pure liquid has"
        },
        {
          "move": "Reason",
          "think": "Molecules held more tightly escape less. So each liquid's partial pressure is less than Raoult's law predicts, and the molecules pack closer.",
          "write": "Vapour pressure below Raoult's law: negative deviation; $\\Delta_{mix}V \\lt 0$."
        },
        {
          "move": "Reason",
          "think": "A lower vapour pressure means the liquid has to be hotter to boil. With a large negative deviation, the vapour pressure curve has a minimum, so the boiling point has a maximum at one composition.",
          "write": "Minimum in $p$, maximum in boiling point: a maximum-boiling azeotrope.",
          "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"40\" y1=\"155\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"155\" x2=\"266\" y2=\"155\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"32\" y=\"22\" text-anchor=\"end\" class=\"tn\">p</text><text x=\"150\" y=\"176\" text-anchor=\"middle\" class=\"ts\">mole fraction of acetone →</text><line x1=\"40\" y1=\"70\" x2=\"250\" y2=\"40\" class=\"m d\"/><text x=\"36\" y=\"74\" text-anchor=\"end\" class=\"ts\">p°A</text><text x=\"256\" y=\"42\" text-anchor=\"start\" class=\"ts\">p°B</text><path d=\"M40 70 C90 110 150 120 190 100 C220 84 240 55 250 40\" class=\"a\"/><circle cx=\"150\" cy=\"112\" r=\"4\" class=\"dot\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"to\">minimum p</text><text x=\"160\" y=\"40\" text-anchor=\"middle\" class=\"ts\">Raoult</text></svg>",
          "cap": "Vapour pressure dips below the Raoult line"
        },
        {
          "move": "Reason",
          "think": "At the azeotrope, the vapour has the same composition as the liquid. Distilling it changes nothing, so the column gets stuck at that mixture and only one of the two liquids can be got pure.",
          "write": "At the azeotrope, vapour composition = liquid composition, so it boils unchanged."
        },
        {
          "move": "Check",
          "think": "All signs agree: stronger attractions mean heat out, smaller volume, lower vapour pressure, higher boiling point. The same chain explains HNO₃ and water, another maximum-boiling azeotrope.",
          "write": "Negative deviation: $\\Delta_{mix}H \\lt 0$, $\\Delta_{mix}V \\lt 0$, $p$ low, $T_b$ high ✓"
        }
      ],
      "answer": "(a) Negative deviation from Raoult's law. (b) $\\Delta_{mix}H \\lt 0$ and $\\Delta_{mix}V \\lt 0$. (c) A maximum-boiling azeotrope: at that composition the liquid and the vapour have the same composition, so it distils unchanged and fractional distillation cannot separate both components pure.",
      "carry": "Every deviation question is one chain: attractions decide heat and volume, attractions decide how easily molecules escape, escaping decides the vapour pressure, and the vapour pressure decides the boiling point.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"60\" width=\"70\" height=\"50\" class=\"fn\"/><path d=\"M20 30v80h70v-80\" class=\"k\"/><text x=\"55\" y=\"128\" text-anchor=\"middle\" class=\"tn\">CHCl₃</text><text x=\"110\" y=\"75\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"130\" y=\"60\" width=\"70\" height=\"50\" class=\"fs\"/><path d=\"M130 30v80h70v-80\" class=\"k\"/><text x=\"165\" y=\"128\" text-anchor=\"middle\" class=\"tn\">acetone</text><line x1=\"208\" y1=\"70\" x2=\"232\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"262\" y1=\"20\" x2=\"262\" y2=\"100\" class=\"k w3\"/><circle cx=\"262\" cy=\"108\" r=\"7\" class=\"pos\"/><line x1=\"262\" y1=\"44\" x2=\"262\" y2=\"100\" class=\"r w4\"/><line x1=\"280\" y1=\"84\" x2=\"280\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"262\" y=\"128\" text-anchor=\"middle\" class=\"tr\">warms</text><text x=\"145\" y=\"152\" text-anchor=\"middle\" class=\"ts\">Heat comes out on mixing</text></svg>",
      "cap": "Mixing chloroform and acetone: it warms up"
    },
    {
      "title": "Why distillation separates benzene and toluene",
      "level": "Board 3 marks · JEE Main",
      "q": "31.2 g of benzene (C₆H₆) and 55.2 g of toluene (C₇H₈) form a nearly ideal solution at 298 K, where the vapour pressures of the pure liquids are 95 mm Hg and 28 mm Hg. Find (a) the total vapour pressure, (b) the mole fraction of benzene in the vapour, and (c) the mole fraction of benzene in the vapour if that vapour is condensed and evaporated again at 298 K.",
      "hard": "Part (b) needs Dalton's law on top of Raoult's law, and part (c) needs you to see that the vapour becomes the new liquid. Many students also mix up the liquid and vapour mole fractions.",
      "steps": [
        {
          "move": "Recall",
          "think": "Raoult's law gives each partial pressure from the liquid's mole fraction. Dalton's law says the share of a gas in the vapour is its share of the pressure.",
          "write": "$p_A = x_A p_A^{\\circ}$, $p_{total} = p_A + p_B$, $y_A = p_A / p_{total}$"
        },
        {
          "move": "Do",
          "think": "Moles first. Benzene is 78 g/mol, toluene is 92 g/mol.",
          "write": "$n_B = 31.2/78 = 0.40$, $n_T = 55.2/92 = 0.60$, so $x_B = 0.40$, $x_T = 0.60$"
        },
        {
          "move": "Do",
          "think": "Each liquid gives its own share of pressure. Benzene is the more volatile one.",
          "write": "$p_B = 0.40 \\times 95 = 38.0$, $p_T = 0.60 \\times 28 = 16.8$, $p_{total} = 54.8$ mm Hg",
          "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"60\" y=\"40\" width=\"170\" height=\"30\" class=\"fo\"/><rect x=\"60\" y=\"40\" width=\"170\" height=\"30\" class=\"a\"/><text x=\"145\" y=\"60\" text-anchor=\"middle\" class=\"to\">benzene 38.0</text><rect x=\"60\" y=\"80\" width=\"75\" height=\"30\" class=\"fn\"/><rect x=\"60\" y=\"80\" width=\"75\" height=\"30\" class=\"k1\"/><text x=\"143\" y=\"100\" text-anchor=\"start\" class=\"tn\">toluene 16.8</text><text x=\"145\" y=\"138\" text-anchor=\"middle\" class=\"tg\">Total 54.8 mm Hg</text><text x=\"54\" y=\"60\" text-anchor=\"end\" class=\"ts\">x = 0.40</text><text x=\"54\" y=\"100\" text-anchor=\"end\" class=\"ts\">x = 0.60</text></svg>",
          "cap": "Each liquid adds its own share of pressure"
        },
        {
          "move": "Do",
          "think": "Benzene is 40% of the liquid but gives 38 out of 54.8 of the pressure, so the vapour is richer in benzene.",
          "write": "$y_B = \\dfrac{38.0}{54.8} = 0.693$"
        },
        {
          "move": "Idea",
          "think": "Condense that vapour and it becomes a liquid with $x_B = 0.693$. Use the same two laws again.",
          "write": "$p_B = 0.693 \\times 95 = 65.9$, $p_T = 0.307 \\times 28 = 8.6$, $y_B = \\dfrac{65.9}{74.5} = 0.885$"
        },
        {
          "move": "Check",
          "think": "Each round the benzene fraction goes up: 0.40, then 0.693, then 0.885. That is exactly what a fractionating column does over many rounds. The mole fractions in each phase add to 1, and $p_{total}$ lies between 28 and 95.",
          "write": "$28 \\lt 54.8 \\lt 95$ ✓, $0.40 \\lt 0.693 \\lt 0.885$ ✓",
          "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"10\" y=\"30\" width=\"70\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"30\" width=\"70\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"45\" y=\"55\" text-anchor=\"middle\" class=\"tn\">0.40</text><line x1=\"84\" y1=\"50\" x2=\"108\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"112\" y=\"30\" width=\"70\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"112\" y=\"30\" width=\"70\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"147\" y=\"55\" text-anchor=\"middle\" class=\"to\">0.693</text><line x1=\"186\" y1=\"50\" x2=\"210\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"214\" y=\"30\" width=\"70\" height=\"40\" rx=\"8\" class=\"fg\"/><rect x=\"214\" y=\"30\" width=\"70\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"249\" y=\"55\" text-anchor=\"middle\" class=\"tg\">0.885</text><text x=\"45\" y=\"88\" text-anchor=\"middle\" class=\"ts\">liquid</text><text x=\"147\" y=\"88\" text-anchor=\"middle\" class=\"ts\">1st vapour</text><text x=\"249\" y=\"88\" text-anchor=\"middle\" class=\"ts\">2nd vapour</text><text x=\"147\" y=\"18\" text-anchor=\"middle\" class=\"ts\">mole fraction of benzene</text></svg>",
          "cap": "Each round of evaporating and condensing enriches benzene"
        }
      ],
      "answer": "(a) 54.8 mm Hg. (b) $y_{benzene} \\approx 0.693$. (c) After one more evaporation, $y_{benzene} \\approx 0.885$. The vapour is always richer in the more volatile liquid, which is why repeated evaporation and condensation separates them.",
      "carry": "Liquid mole fractions go into Raoult's law; pressure shares give vapour mole fractions. The vapour is always richer in the liquid with the higher $p^{\\circ}$.",
      "fig": "<svg viewBox=\"0 0 290 175\"><path d=\"M60 20 V150 H230 V20\" class=\"k\"/><rect x=\"62\" y=\"90\" width=\"166\" height=\"59\" class=\"fn\"/><line x1=\"62\" y1=\"90\" x2=\"228\" y2=\"90\" class=\"k1\"/><circle cx=\"90\" cy=\"110\" r=\"3.5\" class=\"dot\"/><circle cx=\"130\" cy=\"130\" r=\"3.5\" class=\"dot\"/><circle cx=\"170\" cy=\"110\" r=\"3.5\" class=\"dot\"/><circle cx=\"205\" cy=\"132\" r=\"3.5\" class=\"dot\"/><circle cx=\"110\" cy=\"120\" r=\"4\" class=\"fw\"/><circle cx=\"110\" cy=\"120\" r=\"4\" class=\"k1\"/><circle cx=\"150\" cy=\"105\" r=\"4\" class=\"fw\"/><circle cx=\"150\" cy=\"105\" r=\"4\" class=\"k1\"/><circle cx=\"190\" cy=\"125\" r=\"4\" class=\"fw\"/><circle cx=\"190\" cy=\"125\" r=\"4\" class=\"k1\"/><circle cx=\"80\" cy=\"135\" r=\"4\" class=\"fw\"/><circle cx=\"80\" cy=\"135\" r=\"4\" class=\"k1\"/><circle cx=\"215\" cy=\"108\" r=\"4\" class=\"fw\"/><circle cx=\"215\" cy=\"108\" r=\"4\" class=\"k1\"/><circle cx=\"140\" cy=\"140\" r=\"4\" class=\"fw\"/><circle cx=\"140\" cy=\"140\" r=\"4\" class=\"k1\"/><circle cx=\"100\" cy=\"50\" r=\"3.5\" class=\"dot\"/><circle cx=\"150\" cy=\"40\" r=\"3.5\" class=\"dot\"/><circle cx=\"190\" cy=\"60\" r=\"3.5\" class=\"dot\"/><circle cx=\"125\" cy=\"70\" r=\"3.5\" class=\"dot\"/><circle cx=\"170\" cy=\"45\" r=\"4\" class=\"fw\"/><circle cx=\"170\" cy=\"45\" r=\"4\" class=\"k1\"/><text x=\"145\" y=\"168\" text-anchor=\"middle\" class=\"ts\">benzene: orange · toluene: white</text><text x=\"240\" y=\"50\" text-anchor=\"start\" class=\"ts\">vapour</text><text x=\"240\" y=\"120\" text-anchor=\"start\" class=\"ts\">liquid</text></svg>",
      "cap": "Both liquids send molecules into the vapour"
    }
  ],
  "stuck": [
    {
      "move": "Draw the surface",
      "how": "Sketch the liquid surface with solvent and solute particles. Ask which particles can escape and what is in their way.",
      "eg": "A non-volatile solute takes up part of the surface, so fewer solvent molecules escape per second: the vapour pressure falls.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M15 50 V130 H125 V50\" class=\"k\"/><rect x=\"17\" y=\"80\" width=\"106\" height=\"49\" class=\"fn\"/><line x1=\"17\" y1=\"80\" x2=\"123\" y2=\"80\" class=\"k1\"/><circle cx=\"32\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"32\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"52\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"52\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"72\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"72\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"92\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"92\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"112\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"112\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"45\" cy=\"108\" r=\"4\" class=\"fw\"/><circle cx=\"45\" cy=\"108\" r=\"4\" class=\"k1\"/><circle cx=\"85\" cy=\"112\" r=\"4\" class=\"fw\"/><circle cx=\"85\" cy=\"112\" r=\"4\" class=\"k1\"/><line x1=\"32\" y1=\"78\" x2=\"32\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"52\" y1=\"78\" x2=\"52\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"72\" y1=\"78\" x2=\"72\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"92\" y1=\"78\" x2=\"92\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"112\" y1=\"78\" x2=\"112\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"70\" y=\"148\" text-anchor=\"middle\" class=\"tn\">pure solvent</text><path d=\"M165 50 V130 H275 V50\" class=\"k\"/><rect x=\"167\" y=\"80\" width=\"106\" height=\"49\" class=\"fn\"/><line x1=\"167\" y1=\"80\" x2=\"273\" y2=\"80\" class=\"k1\"/><circle cx=\"182\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"182\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"202\" cy=\"86\" r=\"4.5\" class=\"dot\"/><circle cx=\"222\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"222\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"242\" cy=\"86\" r=\"4.5\" class=\"dot\"/><circle cx=\"262\" cy=\"86\" r=\"4\" class=\"fw\"/><circle cx=\"262\" cy=\"86\" r=\"4\" class=\"k1\"/><circle cx=\"200\" cy=\"110\" r=\"3.5\" class=\"dot\"/><circle cx=\"235\" cy=\"112\" r=\"4\" class=\"fw\"/><circle cx=\"235\" cy=\"112\" r=\"4\" class=\"k1\"/><line x1=\"182\" y1=\"78\" x2=\"182\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"222\" y1=\"78\" x2=\"222\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"262\" y1=\"78\" x2=\"262\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"220\" y=\"148\" text-anchor=\"middle\" class=\"tn\">solution</text><text x=\"220\" y=\"36\" text-anchor=\"middle\" class=\"to\">fewer escape</text></svg>",
      "cap": "Solute particles at the surface block the solvent"
    },
    {
      "move": "Let the units choose the formula",
      "how": "Read the unit of the constant. It tells you which concentration to use and whether your numbers are in the right form.",
      "eg": "$K_f$ is in K kg mol⁻¹, so $K_f \\times m$ needs $m$ in mol per kg of solvent: molality, not molarity.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"5\" y=\"15\" width=\"90\" height=\"50\" rx=\"8\" class=\"fn\"/><rect x=\"5\" y=\"15\" width=\"90\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"50\" y=\"36\" text-anchor=\"middle\" class=\"tn\">Kf</text><text x=\"50\" y=\"55\" text-anchor=\"middle\" class=\"ts\">K kg/mol</text><text x=\"104\" y=\"45\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"113\" y=\"15\" width=\"80\" height=\"50\" rx=\"8\" class=\"fo\"/><rect x=\"113\" y=\"15\" width=\"80\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"153\" y=\"36\" text-anchor=\"middle\" class=\"to\">m</text><text x=\"153\" y=\"55\" text-anchor=\"middle\" class=\"ts\">mol/kg</text><text x=\"202\" y=\"45\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"211\" y=\"15\" width=\"72\" height=\"50\" rx=\"8\" class=\"fg\"/><rect x=\"211\" y=\"15\" width=\"72\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"247\" y=\"36\" text-anchor=\"middle\" class=\"tg\">ΔTf</text><text x=\"247\" y=\"55\" text-anchor=\"middle\" class=\"ts\">K</text><text x=\"145\" y=\"95\" text-anchor=\"middle\" class=\"tn\">kg and mol cancel only with molality</text></svg>",
      "cap": "The unit of Kf asks for mol per kg"
    },
    {
      "move": "Try an extreme case",
      "how": "Push a mole fraction to 0 or 1, or the amount of solute to zero, and check the formula gives the obvious answer.",
      "eg": "In $p_{total} = x_A p_A^{\\circ} + x_B p_B^{\\circ}$, $x_A = 1$ gives pure A, so the line must end at $p_A^{\\circ}$.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"266\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"32\" y=\"22\" text-anchor=\"end\" class=\"tn\">p</text><line x1=\"40\" y1=\"100\" x2=\"250\" y2=\"40\" class=\"k\"/><circle cx=\"40\" cy=\"100\" r=\"6\" class=\"dot\"/><circle cx=\"250\" cy=\"40\" r=\"6\" class=\"dot\"/><text x=\"48\" y=\"118\" text-anchor=\"start\" class=\"to\">xA = 1: p°A</text><text x=\"244\" y=\"30\" text-anchor=\"end\" class=\"to\">xB = 1: p°B</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"ts\">mole fraction of B →</text></svg>",
      "cap": "At the ends the mixture is a pure liquid"
    },
    {
      "move": "Count what is really there",
      "how": "Write the solute as it actually exists in the solvent: separate ions, or pairs held together. Then count particles.",
      "eg": "K₃[Fe(CN)₆] gives 3K⁺ and one [Fe(CN)₆]³⁻: four ions, so $i = 4$ for full dissociation.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"5\" y=\"40\" width=\"90\" height=\"36\" rx=\"8\" class=\"fs\"/><rect x=\"5\" y=\"40\" width=\"90\" height=\"36\" rx=\"8\" class=\"k1\"/><text x=\"50\" y=\"63\" text-anchor=\"middle\" class=\"tn\">K₃[Fe(CN)₆]</text><line x1=\"100\" y1=\"58\" x2=\"128\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"146\" cy=\"36\" r=\"9\" class=\"pos\"/><text x=\"146\" y=\"40\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"146\" cy=\"58\" r=\"9\" class=\"pos\"/><text x=\"146\" y=\"62\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"146\" cy=\"80\" r=\"9\" class=\"pos\"/><text x=\"146\" y=\"84\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"162\" y=\"62\" text-anchor=\"start\" class=\"tr\">3K⁺</text><circle cx=\"230\" cy=\"58\" r=\"18\" class=\"neg\"/><text x=\"230\" y=\"62\" text-anchor=\"middle\" class=\"tw\">3−</text><text x=\"230\" y=\"96\" text-anchor=\"middle\" class=\"tn\">[Fe(CN)₆]³⁻</text><text x=\"145\" y=\"114\" text-anchor=\"middle\" class=\"tg\">3 + 1 = 4 particles: i = 4</text></svg>",
      "cap": "Count the complex ion as one particle"
    },
    {
      "move": "Borrow the molar mass pattern",
      "how": "Every molar mass question has the same shape: the measured effect gives moles of solute, and grams over moles gives the molar mass.",
      "eg": "$\\Delta T_f \\to m \\to n_2 \\to M_2 = w_2/n_2$. The same chain works for $\\Delta T_b$, $\\pi$ and vapour pressure.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"5\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"5\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"33\" y=\"50\" text-anchor=\"middle\" class=\"tn\">ΔTf</text><line x1=\"64\" y1=\"45\" x2=\"78\" y2=\"45\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"82\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"82\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"110\" y=\"50\" text-anchor=\"middle\" class=\"tn\">m</text><line x1=\"141\" y1=\"45\" x2=\"155\" y2=\"45\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"159\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"159\" y=\"25\" width=\"56\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"187\" y=\"50\" text-anchor=\"middle\" class=\"tn\">n₂</text><line x1=\"218\" y1=\"45\" x2=\"232\" y2=\"45\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"236\" y=\"25\" width=\"50\" height=\"40\" rx=\"8\" class=\"fg\"/><rect x=\"236\" y=\"25\" width=\"50\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"261\" y=\"50\" text-anchor=\"middle\" class=\"tg\">M₂</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"ts\">M₂ = w₂ / n₂</text></svg>",
      "cap": "Every molar mass question runs along this chain"
    },
    {
      "move": "Work backwards from the question",
      "how": "Write what is asked, then what you need to get it, until you reach the data.",
      "eg": "Want $\\alpha$? Need $i$. Need observed and calculated $\\Delta T_f$. Need molality. Need moles and kilograms.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"5\" y=\"30\" width=\"50\" height=\"40\" rx=\"8\" class=\"fg\"/><rect x=\"5\" y=\"30\" width=\"50\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"30\" y=\"55\" text-anchor=\"middle\" class=\"tg\">α</text><line x1=\"98\" y1=\"50\" x2=\"60\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"102\" y=\"30\" width=\"50\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"102\" y=\"30\" width=\"50\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"127\" y=\"55\" text-anchor=\"middle\" class=\"to\">i</text><line x1=\"195\" y1=\"50\" x2=\"157\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"199\" y=\"30\" width=\"86\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"199\" y=\"30\" width=\"86\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"242\" y=\"48\" text-anchor=\"middle\" class=\"tn\">ΔTf obs</text><text x=\"242\" y=\"63\" text-anchor=\"middle\" class=\"tn\">ΔTf calc</text><text x=\"145\" y=\"96\" text-anchor=\"middle\" class=\"ts\">want ⇐ need ⇐ data</text></svg>",
      "cap": "Start from what is asked and walk back to the data"
    }
  ],
  "checks": [
    "The vapour pressure and freezing point of a solution are lower than the solvent's, and the boiling point is higher: $T_f = T_f^{\\circ} - \\Delta T_f$, $T_b = T_b^{\\circ} + \\Delta T_b$.",
    "Molality uses kg of solvent; molarity uses litres of solution. For water, $K_b = 0.52$ and $K_f = 1.86$ K kg mol⁻¹.",
    "Ions make $i \\gt 1$ and an apparent molar mass smaller than the true one; association makes $i \\lt 1$ and a larger one.",
    "Mole fractions in the liquid add to 1, and so do those in the vapour; the vapour is richer in the more volatile liquid."
  ],
  "life": {
    "examples": [
      {
        "title": "Depression of freezing point",
        "q": "Find the freezing point of a solution of 2.925 g of NaCl in 100 g of water, assuming NaCl dissociates completely. $K_f$ for water is 1.86 K kg mol⁻¹.",
        "life": "Street kulfi makers pack the kulfi moulds in a pot of crushed ice mixed with plenty of salt. The salty ice water stays liquid well below 0 °C, so it is cold enough to freeze the kulfi.",
        "solve": "The real thing says: salt water freezes below 0 °C. Prove it: $n = 2.925/58.5 = 0.0500$ mol, $m = 0.0500/0.100 = 0.500$ mol/kg, $i = 2$, so $\\Delta T_f = 2 \\times 1.86 \\times 0.500 = 1.86$ K and the freezing point is $-1.86$ °C. More salt lowers it further.",
        "cap": "Ice and salt around the mould: colder than 0 °C",
        "fig": "<svg viewBox=\"0 0 290 175\"><path d=\"M40 40 L60 150 H230 L250 40 Z\" class=\"fs\"/><path d=\"M40 40 L60 150 H230 L250 40 Z\" class=\"k\"/><rect x=\"120\" y=\"30\" width=\"50\" height=\"100\" rx=\"6\" class=\"fw\"/><rect x=\"120\" y=\"30\" width=\"50\" height=\"100\" rx=\"6\" class=\"a\"/><text x=\"145\" y=\"85\" text-anchor=\"middle\" class=\"to\">kulfi</text><rect x=\"60\" y=\"62\" width=\"14\" height=\"12\" class=\"fn\"/><rect x=\"84\" y=\"96\" width=\"14\" height=\"12\" class=\"fn\"/><rect x=\"58\" y=\"112\" width=\"14\" height=\"12\" class=\"fn\"/><rect x=\"200\" y=\"70\" width=\"14\" height=\"12\" class=\"fn\"/><rect x=\"214\" y=\"104\" width=\"14\" height=\"12\" class=\"fn\"/><rect x=\"186\" y=\"118\" width=\"14\" height=\"12\" class=\"fn\"/><circle cx=\"92\" cy=\"70\" r=\"2.5\" class=\"dot\"/><circle cx=\"70\" cy=\"92\" r=\"2.5\" class=\"dot\"/><circle cx=\"100\" cy=\"124\" r=\"2.5\" class=\"dot\"/><circle cx=\"196\" cy=\"98\" r=\"2.5\" class=\"dot\"/><circle cx=\"222\" cy=\"88\" r=\"2.5\" class=\"dot\"/><circle cx=\"206\" cy=\"132\" r=\"2.5\" class=\"dot\"/><text x=\"80\" y=\"30\" text-anchor=\"middle\" class=\"tn\">ice + salt</text><text x=\"222\" y=\"30\" text-anchor=\"middle\" class=\"tg\">below 0 °C</text><text x=\"145\" y=\"168\" text-anchor=\"middle\" class=\"ts\">NaCl gives 2 ions: ΔTf = i Kf m</text></svg>"
      },
      {
        "title": "Henry’s law",
        "q": "$K_H$ for CO₂ in water at 298 K is 1.67 kbar. Find the mole fraction of CO₂ dissolved, and roughly the moles per litre, when the partial pressure of CO₂ over the water is 2.5 bar.",
        "life": "A bottle of soda is sealed with CO₂ gas under pressure. When you open it, it fizzes: gas that was dissolved comes out as bubbles.",
        "solve": "The real thing says: less pressure, less gas dissolved. Prove it: $x = p/K_H = 2.5/1670 = 1.50 \\times 10^{-3}$. One litre of water is about 55.5 mol, so about $55.5 \\times 1.50 \\times 10^{-3} \\approx 0.083$ mol of CO₂ dissolves. Open the bottle and $p$ of CO₂ drops to that of air, about 0.0004 bar, so $x$ must fall about 6000 times: the extra gas bubbles out.",
        "cap": "High p(CO₂) inside the sealed bottle; low p(CO₂) once it is open",
        "fig": "<svg viewBox=\"0 0 290 175\"><path d=\"M30 150 V70 L40 50 V20 H60 V50 L70 70 V150 Z\" class=\"fn\"/><path d=\"M30 150 V70 L40 50 V20 H60 V50 L70 70 V150 Z\" class=\"k\"/><rect x=\"37\" y=\"12\" width=\"26\" height=\"8\" class=\"ink\"/><text x=\"50\" y=\"168\" text-anchor=\"middle\" class=\"tn\">sealed</text><text x=\"78\" y=\"40\" text-anchor=\"start\" class=\"ts\">p = 2.5 bar</text><circle cx=\"42\" cy=\"100\" r=\"2.5\" class=\"dot\"/><circle cx=\"58\" cy=\"120\" r=\"2.5\" class=\"dot\"/><circle cx=\"46\" cy=\"138\" r=\"2.5\" class=\"dot\"/><circle cx=\"60\" cy=\"92\" r=\"2.5\" class=\"dot\"/><path d=\"M150 150 V70 L160 50 V20 H180 V50 L190 70 V150 Z\" class=\"fn\"/><path d=\"M150 150 V70 L160 50 V20 H180 V50 L190 70 V150 Z\" class=\"k\"/><circle cx=\"164\" cy=\"120\" r=\"4\" class=\"fw\"/><circle cx=\"164\" cy=\"120\" r=\"4\" class=\"a\"/><circle cx=\"176\" cy=\"100\" r=\"5\" class=\"fw\"/><circle cx=\"176\" cy=\"100\" r=\"5\" class=\"a\"/><circle cx=\"166\" cy=\"80\" r=\"4\" class=\"fw\"/><circle cx=\"166\" cy=\"80\" r=\"4\" class=\"a\"/><circle cx=\"172\" cy=\"36\" r=\"5\" class=\"fw\"/><circle cx=\"172\" cy=\"36\" r=\"5\" class=\"a\"/><line x1=\"170\" y1=\"16\" x2=\"170\" y2=\"2\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"170\" y=\"168\" text-anchor=\"middle\" class=\"to\">opened</text><text x=\"198\" y=\"40\" text-anchor=\"start\" class=\"ts\">p ≈ 0.0004 bar</text></svg>"
      },
      {
        "title": "Osmotic pressure and reverse osmosis",
        "q": "Tap water has 0.585 g of NaCl dissolved per litre. Find its osmotic pressure at 300 K, assuming complete dissociation ($R = 0.083$ L bar mol⁻¹ K⁻¹). What must a reverse osmosis purifier do to get pure water from it?",
        "life": "Many Indian homes have an RO water purifier. A small pump pushes tap water against a membrane; clean water comes through, and the salty reject water goes down the drain.",
        "solve": "The real thing says: the pump must push the water the wrong way through the membrane. Prove it: $C = 0.585/58.5 = 0.0100$ mol/L, $i = 2$, so $\\pi = iCRT = 2 \\times 0.0100 \\times 0.083 \\times 300 \\approx 0.50$ bar. The pump has to press harder than this, so water flows out of the salty side, which is reverse osmosis.",
        "cap": "The pump pushes harder than π, so water crosses the membrane from salty to pure",
        "fig": "<svg viewBox=\"0 0 290 176\"><rect x=\"20\" y=\"40\" width=\"70\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"20\" y=\"40\" width=\"70\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"55\" y=\"60\" text-anchor=\"middle\" class=\"tn\">tap</text><text x=\"55\" y=\"76\" text-anchor=\"middle\" class=\"tn\">water</text><line x1=\"94\" y1=\"63\" x2=\"120\" y2=\"63\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"140\" cy=\"63\" r=\"16\" class=\"fo\"/><circle cx=\"140\" cy=\"63\" r=\"16\" class=\"a\"/><text x=\"140\" y=\"67\" text-anchor=\"middle\" class=\"to\">P</text><text x=\"140\" y=\"100\" text-anchor=\"middle\" class=\"ts\">pump</text><line x1=\"158\" y1=\"63\" x2=\"178\" y2=\"63\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"182\" y=\"30\" width=\"90\" height=\"70\" rx=\"6\" class=\"fn\"/><rect x=\"182\" y=\"30\" width=\"90\" height=\"70\" rx=\"6\" class=\"k1\"/><line x1=\"182\" y1=\"65\" x2=\"272\" y2=\"65\" class=\"a w3\"/><text x=\"227\" y=\"52\" text-anchor=\"middle\" class=\"ts\">salty</text><text x=\"227\" y=\"88\" text-anchor=\"middle\" class=\"tg\">pure</text><line x1=\"227\" y1=\"102\" x2=\"227\" y2=\"124\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"227\" y=\"140\" text-anchor=\"middle\" class=\"tg\">clean water</text><text x=\"112\" y=\"166\" text-anchor=\"middle\" class=\"tn\">P must exceed π ≈ 0.5 bar</text></svg>"
      }
    ]
  }
};
