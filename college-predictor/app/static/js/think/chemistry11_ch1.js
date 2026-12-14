/* Chemistry Studio (Class 11), Chapter 1 Some Basic Concepts of Chemistry: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry11",
  "id": "ch1",
  "model": {
    "name": "Everything goes through moles",
    "idea": "Almost every numerical in this chapter is one journey: change what you are given into moles, use the formula or the balanced equation as a ratio in moles, then change the moles back into what is asked. Grams, particles, gas volumes and molarities are only different doors into the same room.",
    "steps": [
      {
        "k": "Name what is counted",
        "ask": "Am I counting atoms, molecules, ions or formula units, and of which substance?",
        "tip": "One mole of O₂ is $6.022 \\times 10^{23}$ molecules but twice that many oxygen atoms. Write the particle beside every number."
      },
      {
        "k": "Change everything into moles",
        "ask": "Which door does each given quantity come through: mass, number, gas volume or a solution?",
        "tip": "$n = m/M$, $n = N/N_A$, $n = V/22.7$ L for a gas at 273.15 K and 1 bar, $n = M \\times V$ (in litres) for a solution."
      },
      {
        "k": "Use the ratio in moles",
        "ask": "Is the equation balanced, and which reactant runs out first?",
        "tip": "Coefficients compare moles, never grams. With two reactants given, divide each one's moles by its coefficient: the smallest value is the limiting reagent."
      },
      {
        "k": "Change back to what is asked",
        "ask": "Does the question want grams, particles, litres or a concentration?",
        "tip": "Use the same doors in reverse: $m = nM$, $N = nN_A$, and so on."
      },
      {
        "k": "Check it",
        "ask": "Is mass conserved, are the units right, and are the significant figures sensible?",
        "tip": "Products should weigh the same as the reactants used. Percentages add to 100 and mole fractions add to 1."
      }
    ],
    "cues": [
      [
        "the mass of a product from the mass of a reactant",
        "balanced equation first, then grams to moles, mole ratio, moles to grams"
      ],
      [
        "amounts of two reactants are given",
        "limiting reagent: compare (moles ÷ coefficient), not masses and not raw moles"
      ],
      [
        "percentage composition, then a molar mass",
        "empirical formula: take 100 g, change to moles, divide by the smallest, then $n = $ molar mass ÷ empirical formula mass"
      ],
      [
        "the number of atoms in a sample",
        "moles × $N_A$ × atoms in one formula unit"
      ],
      [
        "molarity, molality, dilution or density",
        "find the moles of solute first; molarity uses litres of solution, molality uses kilograms of solvent; on dilution the moles stay the same"
      ],
      [
        "two compounds of the same two elements",
        "law of multiple proportions: fix the mass of one element and compare the masses of the other"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"8\" y=\"12\" width=\"96\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"56\" y=\"30\" text-anchor=\"middle\" class=\"tn\">mass, g</text><text x=\"56\" y=\"46\" text-anchor=\"middle\" class=\"ts\">÷ M</text><rect x=\"196\" y=\"12\" width=\"96\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"244\" y=\"30\" text-anchor=\"middle\" class=\"tn\">particles</text><text x=\"244\" y=\"46\" text-anchor=\"middle\" class=\"ts\">÷ 6.022 × 10²³</text><rect x=\"8\" y=\"146\" width=\"96\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"56\" y=\"164\" text-anchor=\"middle\" class=\"tn\">gas volume</text><text x=\"56\" y=\"180\" text-anchor=\"middle\" class=\"ts\">÷ 22.7 L</text><rect x=\"196\" y=\"146\" width=\"96\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"244\" y=\"164\" text-anchor=\"middle\" class=\"tn\">solution</text><text x=\"244\" y=\"180\" text-anchor=\"middle\" class=\"ts\">M × V (in L)</text><line x1=\"94.6\" y1=\"59.7\" x2=\"122.6\" y2=\"85.7\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"129.4\" y1=\"78.3\" x2=\"101.4\" y2=\"52.3\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"198.6\" y1=\"52.3\" x2=\"170.6\" y2=\"78.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"177.4\" y1=\"85.7\" x2=\"205.4\" y2=\"59.7\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"101.4\" y1=\"147.7\" x2=\"129.4\" y2=\"121.7\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"122.6\" y1=\"114.3\" x2=\"94.6\" y2=\"140.3\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"205.4\" y1=\"140.3\" x2=\"177.4\" y2=\"114.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"170.6\" y1=\"121.7\" x2=\"198.6\" y2=\"147.7\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"150\" cy=\"100\" r=\"30\" class=\"fo\"/><circle cx=\"150\" cy=\"100\" r=\"30\" class=\"a\"/><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"to\">moles</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"tn\">n</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"ts\">mole ratio from</text><text x=\"150\" y=\"163\" text-anchor=\"middle\" class=\"ts\">the equation</text></svg>",
    "cap": "Every quantity goes into moles, and comes back out through the same doors."
  },
  "critical": [
    {
      "type": "flaw",
      "q": "A student reads the equation 2H₂ + O₂ → 2H₂O and writes: \"So 2 g of hydrogen reacts with 1 g of oxygen.\" Where is the flaw, and what is the correct mass of oxygen for 2 g of hydrogen?",
      "hint": "What do the numbers in front of the formulae count? Change them into grams with the molar masses of H₂ and O₂.",
      "answer": "The coefficients count moles (or molecules), not grams. 2 mol of H₂ (about 4 g) reacts with 1 mol of O₂ (32 g), so the mass ratio is about 4 : 32 = 1 : 8. Therefore 2 g of hydrogen reacts with about 16 g of oxygen, not 1 g. Always change grams into moles before you use the coefficients.",
      "fig": "<svg viewBox=\"0 0 290 160\"><circle cx=\"28\" cy=\"50\" r=\"8\" class=\"fw\"/><circle cx=\"28\" cy=\"50\" r=\"8\" class=\"k1\"/><text x=\"28\" y=\"54.5\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"43\" cy=\"50\" r=\"8\" class=\"fw\"/><circle cx=\"43\" cy=\"50\" r=\"8\" class=\"k1\"/><text x=\"43\" y=\"54.5\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"28\" cy=\"86\" r=\"8\" class=\"fw\"/><circle cx=\"28\" cy=\"86\" r=\"8\" class=\"k1\"/><text x=\"28\" y=\"90.5\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"43\" cy=\"86\" r=\"8\" class=\"fw\"/><circle cx=\"43\" cy=\"86\" r=\"8\" class=\"k1\"/><text x=\"43\" y=\"90.5\" text-anchor=\"middle\" class=\"ts\">H</text><text x=\"70\" y=\"73\" text-anchor=\"middle\" class=\"t\">+</text><circle cx=\"96\" cy=\"68\" r=\"11\" class=\"fn\"/><circle cx=\"96\" cy=\"68\" r=\"11\" class=\"k1\"/><text x=\"96\" y=\"72.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"118\" cy=\"68\" r=\"11\" class=\"fn\"/><circle cx=\"118\" cy=\"68\" r=\"11\" class=\"k1\"/><text x=\"118\" y=\"72.5\" text-anchor=\"middle\" class=\"tn\">O</text><line x1=\"142\" y1=\"68\" x2=\"172\" y2=\"68\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"215\" cy=\"46\" r=\"11\" class=\"fn\"/><circle cx=\"215\" cy=\"46\" r=\"11\" class=\"k1\"/><text x=\"215\" y=\"50.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"200\" cy=\"57\" r=\"7\" class=\"fw\"/><circle cx=\"200\" cy=\"57\" r=\"7\" class=\"k1\"/><text x=\"200\" y=\"61.5\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"230\" cy=\"57\" r=\"7\" class=\"fw\"/><circle cx=\"230\" cy=\"57\" r=\"7\" class=\"k1\"/><text x=\"230\" y=\"61.5\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"215\" cy=\"92\" r=\"11\" class=\"fn\"/><circle cx=\"215\" cy=\"92\" r=\"11\" class=\"k1\"/><text x=\"215\" y=\"96.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"200\" cy=\"103\" r=\"7\" class=\"fw\"/><circle cx=\"200\" cy=\"103\" r=\"7\" class=\"k1\"/><text x=\"200\" y=\"107.5\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"230\" cy=\"103\" r=\"7\" class=\"fw\"/><circle cx=\"230\" cy=\"103\" r=\"7\" class=\"k1\"/><text x=\"230\" y=\"107.5\" text-anchor=\"middle\" class=\"ts\">H</text><text x=\"36\" y=\"126\" text-anchor=\"middle\" class=\"tn\">2 H₂</text><text x=\"107\" y=\"126\" text-anchor=\"middle\" class=\"tn\">1 O₂</text><text x=\"215\" y=\"135\" text-anchor=\"middle\" class=\"tn\">2 H₂O</text><text x=\"145\" y=\"154\" text-anchor=\"middle\" class=\"to\">Do 2 and 1 count grams, or molecules?</text></svg>",
      "cap": "Two molecules of H₂ for every one molecule of O₂"
    },
    {
      "type": "predict",
      "q": "Equal masses of hydrogen gas and oxygen gas are mixed and sparked so that they form water. Predict which gas is left over, and roughly what fraction of it remains.",
      "hint": "One gram of H₂ contains many more moles than one gram of O₂. Compare how many moles of each the equation needs with how many moles you actually have.",
      "answer": "Oxygen runs out and hydrogen is left over. Take $m$ grams of each: O₂ gives $m/32$ mol and uses twice that, $m/16$ mol, of H₂, which weighs $m/16 \\times 2 = m/8$ g. So only one eighth of the hydrogen reacts and about seven eighths of it is left. Even with equal masses, the lighter gas has far more moles.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"25\" y=\"25\" width=\"100\" height=\"100\" rx=\"10\" class=\"fs\"/><rect x=\"25\" y=\"25\" width=\"100\" height=\"100\" rx=\"10\" class=\"k\"/><rect x=\"165\" y=\"25\" width=\"100\" height=\"100\" rx=\"10\" class=\"fs\"/><rect x=\"165\" y=\"25\" width=\"100\" height=\"100\" rx=\"10\" class=\"k\"/><circle cx=\"37\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"48\" cy=\"46\" r=\"2.5\" class=\"ink\"/><circle cx=\"59\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"70\" cy=\"46\" r=\"2.5\" class=\"ink\"/><circle cx=\"81\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"92\" cy=\"46\" r=\"2.5\" class=\"ink\"/><circle cx=\"103\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"114\" cy=\"46\" r=\"2.5\" class=\"ink\"/><circle cx=\"37\" cy=\"62\" r=\"2.5\" class=\"ink\"/><circle cx=\"48\" cy=\"68\" r=\"2.5\" class=\"ink\"/><circle cx=\"59\" cy=\"62\" r=\"2.5\" class=\"ink\"/><circle cx=\"70\" cy=\"68\" r=\"2.5\" class=\"ink\"/><circle cx=\"81\" cy=\"62\" r=\"2.5\" class=\"ink\"/><circle cx=\"92\" cy=\"68\" r=\"2.5\" class=\"ink\"/><circle cx=\"103\" cy=\"62\" r=\"2.5\" class=\"ink\"/><circle cx=\"114\" cy=\"68\" r=\"2.5\" class=\"ink\"/><circle cx=\"37\" cy=\"84\" r=\"2.5\" class=\"ink\"/><circle cx=\"48\" cy=\"90\" r=\"2.5\" class=\"ink\"/><circle cx=\"59\" cy=\"84\" r=\"2.5\" class=\"ink\"/><circle cx=\"70\" cy=\"90\" r=\"2.5\" class=\"ink\"/><circle cx=\"81\" cy=\"84\" r=\"2.5\" class=\"ink\"/><circle cx=\"92\" cy=\"90\" r=\"2.5\" class=\"ink\"/><circle cx=\"103\" cy=\"84\" r=\"2.5\" class=\"ink\"/><circle cx=\"114\" cy=\"90\" r=\"2.5\" class=\"ink\"/><circle cx=\"37\" cy=\"106\" r=\"2.5\" class=\"ink\"/><circle cx=\"48\" cy=\"112\" r=\"2.5\" class=\"ink\"/><circle cx=\"59\" cy=\"106\" r=\"2.5\" class=\"ink\"/><circle cx=\"70\" cy=\"112\" r=\"2.5\" class=\"ink\"/><circle cx=\"81\" cy=\"106\" r=\"2.5\" class=\"ink\"/><circle cx=\"92\" cy=\"112\" r=\"2.5\" class=\"ink\"/><circle cx=\"103\" cy=\"106\" r=\"2.5\" class=\"ink\"/><circle cx=\"114\" cy=\"112\" r=\"2.5\" class=\"ink\"/><circle cx=\"200\" cy=\"70\" r=\"2.5\" class=\"ink\"/><circle cx=\"232\" cy=\"86\" r=\"2.5\" class=\"ink\"/><text x=\"75\" y=\"145\" text-anchor=\"middle\" class=\"tn\">m grams of H₂</text><text x=\"215\" y=\"145\" text-anchor=\"middle\" class=\"tn\">m grams of O₂</text><text x=\"145\" y=\"164\" text-anchor=\"middle\" class=\"ts\">Each dot stands for the same number of molecules</text></svg>",
      "cap": "The same mass of each gas"
    },
    {
      "type": "why",
      "q": "Why do chemists prefer molality to molarity when a solution will be heated or cooled?",
      "hint": "Molarity divides by a volume; molality divides by a mass. Which of these changes when the temperature changes?",
      "answer": "Molarity is moles of solute per litre of solution, and a liquid expands when it is warmed, so the same moles sit in a larger volume and the molarity falls. Molality is moles of solute per kilogram of solvent, and mass does not change with temperature. So molality stays the same at every temperature, which makes it the better choice for heating and cooling.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"70\" width=\"80\" height=\"60\" class=\"fn\"/><path d=\"M40 30v100h80v-100\" class=\"k\"/><line x1=\"34\" y1=\"70\" x2=\"126\" y2=\"70\" class=\"m d\"/><text x=\"80\" y=\"150\" text-anchor=\"middle\" class=\"tn\">at 20 °C</text><rect x=\"170\" y=\"60\" width=\"80\" height=\"70\" class=\"fn\"/><path d=\"M170 30v100h80v-100\" class=\"k\"/><line x1=\"164\" y1=\"60\" x2=\"256\" y2=\"60\" class=\"a d\"/><text x=\"210\" y=\"150\" text-anchor=\"middle\" class=\"tn\">at 60 °C</text><text x=\"80\" y=\"104\" text-anchor=\"middle\" class=\"tn\">V</text><text x=\"210\" y=\"99\" text-anchor=\"middle\" class=\"to\">V′</text><text x=\"145\" y=\"166\" text-anchor=\"middle\" class=\"ts\">Same solute, same water: which number changes?</text></svg>",
      "cap": "The same solution, cool and warm"
    },
    {
      "type": "whatif",
      "q": "Suppose the mole had been defined as $6.022 \\times 10^{20}$ particles instead of $6.022 \\times 10^{23}$. What would happen to (a) the mass of one water molecule, (b) the molar mass of water, (c) the molecular mass of water in u?",
      "hint": "Which of these three is a property of the molecule itself, and which depends on how many particles we agree to call one mole?",
      "answer": "(a) Nothing: one water molecule still weighs about $2.99 \\times 10^{-23}$ g, because the molecule has not changed. (b) The molar mass would become 1000 times smaller, about 0.018 g per mole, because a mole would now contain 1000 times fewer molecules. (c) Nothing: the molecular mass is still about 18 u, because the unit u is one twelfth of a carbon-12 atom and does not depend on the mole. The mole is a counting choice; the particles are real."
    },
    {
      "type": "compare",
      "q": "Carbon forms CO and CO₂. Copper carbonate made in the lab and copper carbonate found in nature have the same percentage of copper. Which law does each fact show, and how are the two laws different?",
      "hint": "One fact is about a single compound from two sources. The other is about two different compounds of the same two elements. Fix the mass of carbon and compare the oxygen.",
      "answer": "Copper carbonate from any source has the same composition: that is the law of definite proportions, which is about one compound. In CO and CO₂, 12 g of carbon combines with 16 g and 32 g of oxygen, a simple ratio of 1 : 2: that is the law of multiple proportions, which is about two or more compounds of the same two elements. Definite proportions says one compound never varies; multiple proportions compares compounds that differ.",
      "fig": "<svg viewBox=\"0 0 290 175\"><circle cx=\"48\" cy=\"40\" r=\"14\" class=\"fs\"/><circle cx=\"48\" cy=\"40\" r=\"14\" class=\"k1\"/><text x=\"48\" y=\"44.5\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"76\" cy=\"40\" r=\"14\" class=\"fn\"/><circle cx=\"76\" cy=\"40\" r=\"14\" class=\"k1\"/><text x=\"76\" y=\"44.5\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"62\" y=\"18\" text-anchor=\"middle\" class=\"tn\">CO</text><text x=\"62\" y=\"75\" text-anchor=\"middle\" class=\"ts\">12 g C : 16 g O</text><circle cx=\"188\" cy=\"40\" r=\"14\" class=\"fn\"/><circle cx=\"188\" cy=\"40\" r=\"14\" class=\"k1\"/><text x=\"188\" y=\"44.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"216\" cy=\"40\" r=\"14\" class=\"fs\"/><circle cx=\"216\" cy=\"40\" r=\"14\" class=\"k1\"/><text x=\"216\" y=\"44.5\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"244\" cy=\"40\" r=\"14\" class=\"fn\"/><circle cx=\"244\" cy=\"40\" r=\"14\" class=\"k1\"/><text x=\"244\" y=\"44.5\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"216\" y=\"18\" text-anchor=\"middle\" class=\"tn\">CO₂</text><text x=\"216\" y=\"75\" text-anchor=\"middle\" class=\"ts\">12 g C : 32 g O</text><rect x=\"20\" y=\"100\" width=\"110\" height=\"42\" rx=\"8\" class=\"fs\"/><text x=\"75\" y=\"118\" text-anchor=\"middle\" class=\"tn\">CuCO₃</text><text x=\"75\" y=\"134\" text-anchor=\"middle\" class=\"ts\">made in a lab</text><rect x=\"160\" y=\"100\" width=\"110\" height=\"42\" rx=\"8\" class=\"fs\"/><text x=\"215\" y=\"118\" text-anchor=\"middle\" class=\"tn\">CuCO₃</text><text x=\"215\" y=\"134\" text-anchor=\"middle\" class=\"ts\">from nature</text><text x=\"145\" y=\"166\" text-anchor=\"middle\" class=\"ts\">Same % of copper in both</text></svg>",
      "cap": "Two oxides of carbon, and one compound from two sources"
    },
    {
      "type": "real",
      "q": "A domestic LPG cylinder in India holds 14.2 kg of gas. Treat the gas as pure butane, C₄H₁₀. Burnt completely, does it give less than, about the same as, or more than 14.2 kg of carbon dioxide? Estimate it.",
      "hint": "Write the balanced equation. How many CO₂ molecules come from one butane molecule? Compare the molar mass of butane with four times the molar mass of CO₂.",
      "answer": "More. 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O, so each mole of butane gives 4 mol of CO₂. Butane is 58.12 g/mol, so 14.2 kg is about 244 mol, which gives about 977 mol of CO₂, or about 43 kg. The extra mass comes from oxygen taken from the air, so mass is still conserved.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"62\" y=\"22\" width=\"16\" height=\"14\" rx=\"2\" class=\"fs\"/><rect x=\"62\" y=\"22\" width=\"16\" height=\"14\" rx=\"2\" class=\"k1\"/><rect x=\"35\" y=\"36\" width=\"70\" height=\"110\" rx=\"16\" class=\"fo\"/><rect x=\"35\" y=\"36\" width=\"70\" height=\"110\" rx=\"16\" class=\"k\"/><text x=\"70\" y=\"85\" text-anchor=\"middle\" class=\"tn\">14.2 kg</text><text x=\"70\" y=\"102\" text-anchor=\"middle\" class=\"tn\">C₄H₁₀</text><path d=\"M150 110 C134 93.9 144.4 77.80000000000001 150 64 C155.6 77.80000000000001 166 93.9 150 110 Z\" class=\"fo\"/><path d=\"M150 110 C134 93.9 144.4 77.80000000000001 150 64 C155.6 77.80000000000001 166 93.9 150 110 Z\" class=\"k1\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"ts\">burns</text><line x1=\"110\" y1=\"91\" x2=\"132\" y2=\"91\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"168\" y1=\"91\" x2=\"190\" y2=\"91\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"195\" y=\"68\" width=\"88\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"239\" y=\"88\" text-anchor=\"middle\" class=\"tn\">CO₂</text><text x=\"239\" y=\"104\" text-anchor=\"middle\" class=\"ts\">? kg</text><text x=\"145\" y=\"164\" text-anchor=\"middle\" class=\"ts\">Less than, about equal to, or more than 14.2 kg?</text></svg>",
      "cap": "A 14.2 kg cylinder of LPG"
    },
    {
      "type": "flaw",
      "q": "A compound contains 40.0% C, 6.7% H and 53.3% O. A student divides each percentage by the smallest one, 6.7, gets C 6, H 1, O 8, and writes the empirical formula C₆HO₈. Find the flaw and the correct formula.",
      "hint": "An empirical formula is a ratio of atoms. Does a percentage by mass count atoms? What must you do to each mass first?",
      "answer": "The percentages are masses, and atoms of different elements have different masses, so a ratio of masses is not a ratio of atoms. Each mass must first be divided by its atomic mass to give moles: C $40.0/12.01 = 3.33$, H $6.7/1.008 = 6.65$, O $53.3/16.00 = 3.33$. Dividing by the smallest gives 1 : 2 : 1, so the empirical formula is CH₂O.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"25\" y=\"50\" width=\"96\" height=\"30\" class=\"fn\"/><rect x=\"25\" y=\"50\" width=\"96\" height=\"30\" class=\"k1\"/><rect x=\"121\" y=\"50\" width=\"16\" height=\"30\" class=\"fo\"/><rect x=\"121\" y=\"50\" width=\"16\" height=\"30\" class=\"k1\"/><rect x=\"137\" y=\"50\" width=\"128\" height=\"30\" class=\"fs\"/><rect x=\"137\" y=\"50\" width=\"128\" height=\"30\" class=\"k1\"/><text x=\"73\" y=\"40\" text-anchor=\"middle\" class=\"tn\">40.0 g C</text><text x=\"129\" y=\"26\" text-anchor=\"middle\" class=\"to\">6.7 g H</text><line x1=\"129\" y1=\"30\" x2=\"129\" y2=\"47\" class=\"m\"/><text x=\"201\" y=\"40\" text-anchor=\"middle\" class=\"tn\">53.3 g O</text><text x=\"73\" y=\"98\" text-anchor=\"middle\" class=\"ts\">C</text><text x=\"129\" y=\"98\" text-anchor=\"middle\" class=\"ts\">H</text><text x=\"201\" y=\"98\" text-anchor=\"middle\" class=\"ts\">O</text><text x=\"145\" y=\"122\" text-anchor=\"middle\" class=\"to\">Is this a ratio of masses, or of atoms?</text></svg>",
      "cap": "A 100 g sample of the compound"
    },
    {
      "type": "why",
      "q": "One mole of water weighs 18.02 g. A student says 2 mol of water must weigh 40 g, because the number 2 has only one significant figure. Why is that wrong?",
      "hint": "Was the number 2 measured with an instrument, or is it a count?",
      "answer": "The 2 is a counted number (exactly two moles in the question), so it is exact and has unlimited significant figures. Only measured values limit the precision of a result. So $2 \\times 18.02 = 36.04$ g keeps the four significant figures of 18.02. Rounding to 40 g would throw away real information."
    }
  ],
  "worked": [
    {
      "title": "Which reactant runs out?",
      "level": "Board 5 marks · JEE Main",
      "q": "50.0 g of calcium carbonate is added to 300 mL of 2.00 M hydrochloric acid. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Find the limiting reagent, the mass and the volume at STP (273.15 K, 1 bar) of CO₂ formed, and the mass of the reactant left over. (Ca 40.08, C 12.01, O 16.00 u)",
      "hard": "There are two reactants given in two different ways (a mass and a solution), and the one with fewer moles is not the one that runs out. Students who compare raw moles get the wrong limiting reagent and every later answer is wrong.",
      "steps": [
        {
          "move": "Read",
          "think": "Two amounts are given, so this is a limiting reagent problem. One comes as grams, the other as a volume of a solution of known molarity. Both must become moles.",
          "write": "Given: 50.0 g CaCO₃; 300 mL of 2.00 M HCl."
        },
        {
          "move": "Do",
          "think": "Molar mass of CaCO₃ is $40.08 + 12.01 + 3 \\times 16.00 = 100.09$ g/mol. For the acid, moles = molarity × volume in litres, so 300 mL must become 0.300 L.",
          "write": "$n(\\text{CaCO}_3) = \\dfrac{50.0}{100.09} = 0.500$ mol; $n(\\text{HCl}) = 2.00 \\times 0.300 = 0.600$ mol"
        },
        {
          "move": "Reason",
          "think": "CaCO₃ has fewer moles, so is it limiting? No: HCl is needed twice over. I divide each by its coefficient. CaCO₃: 0.500 ÷ 1 = 0.500. HCl: 0.600 ÷ 2 = 0.300. The smaller value is HCl, so the acid runs out first.",
          "write": "$\\dfrac{0.500}{1}$ vs $\\dfrac{0.600}{2} = 0.300$: HCl is the limiting reagent.",
          "fig": "<svg viewBox=\"0 0 300 125\"><text x=\"10\" y=\"40\" text-anchor=\"start\" class=\"tn\">CaCO₃</text><rect x=\"70\" y=\"26\" width=\"150\" height=\"20\" class=\"fn\"/><rect x=\"70\" y=\"26\" width=\"150\" height=\"20\" class=\"k1\"/><text x=\"226\" y=\"41\" text-anchor=\"start\" class=\"t\">0.500 ÷ 1</text><text x=\"10\" y=\"82\" text-anchor=\"start\" class=\"tn\">HCl</text><rect x=\"70\" y=\"68\" width=\"90\" height=\"20\" class=\"fo\"/><rect x=\"70\" y=\"68\" width=\"90\" height=\"20\" class=\"a\"/><text x=\"166\" y=\"83\" text-anchor=\"start\" class=\"t\">0.600 ÷ 2 = 0.300</text><text x=\"115\" y=\"112\" text-anchor=\"middle\" class=\"to\">Shorter bar runs out first</text></svg>",
          "cap": "Divide moles by the coefficient, then compare"
        },
        {
          "move": "Do",
          "think": "All the product amounts come from the limiting reagent. 2 mol HCl give 1 mol CO₂. At 273.15 K and 1 bar one mole of gas takes 22.7 L.",
          "write": "$n(\\text{CO}_2) = 0.600/2 = 0.300$ mol; mass $= 0.300 \\times 44.01 = 13.2$ g; volume $= 0.300 \\times 22.7 = 6.81$ L"
        },
        {
          "move": "Do",
          "think": "The CaCO₃ used equals the CO₂ formed, 0.300 mol. The rest is left over.",
          "write": "Left: $0.500 - 0.300 = 0.200$ mol, that is $0.200 \\times 100.09 \\approx 20.0$ g of CaCO₃",
          "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"10\" y=\"4\" width=\"12\" height=\"10\" class=\"fs\"/><rect x=\"10\" y=\"4\" width=\"12\" height=\"10\" class=\"k1\"/><text x=\"26\" y=\"13\" text-anchor=\"start\" class=\"ts\">before</text><rect x=\"80\" y=\"4\" width=\"12\" height=\"10\" class=\"fo\"/><rect x=\"80\" y=\"4\" width=\"12\" height=\"10\" class=\"k1\"/><text x=\"96\" y=\"13\" text-anchor=\"start\" class=\"ts\">after</text><line x1=\"20\" y1=\"140\" x2=\"290\" y2=\"140\" class=\"k1\"/><rect x=\"40\" y=\"60\" width=\"20\" height=\"80\" class=\"fs\"/><rect x=\"40\" y=\"60\" width=\"20\" height=\"80\" class=\"k1\"/><rect x=\"64\" y=\"108\" width=\"20\" height=\"32\" class=\"fo\"/><rect x=\"64\" y=\"108\" width=\"20\" height=\"32\" class=\"k1\"/><text x=\"50\" y=\"55\" text-anchor=\"middle\" class=\"ts\">0.500</text><text x=\"78\" y=\"103\" text-anchor=\"middle\" class=\"to\">0.200</text><rect x=\"136\" y=\"44\" width=\"20\" height=\"96\" class=\"fs\"/><rect x=\"136\" y=\"44\" width=\"20\" height=\"96\" class=\"k1\"/><text x=\"146\" y=\"39\" text-anchor=\"middle\" class=\"ts\">0.600</text><text x=\"170\" y=\"134\" text-anchor=\"middle\" class=\"to\">0</text><line x1=\"236\" y1=\"140\" x2=\"256\" y2=\"140\" class=\"k w3\"/><text x=\"246\" y=\"134\" text-anchor=\"middle\" class=\"ts\">0</text><rect x=\"260\" y=\"92\" width=\"20\" height=\"48\" class=\"fo\"/><rect x=\"260\" y=\"92\" width=\"20\" height=\"48\" class=\"k1\"/><text x=\"270\" y=\"87\" text-anchor=\"middle\" class=\"to\">0.300</text><text x=\"62\" y=\"158\" text-anchor=\"middle\" class=\"tn\">CaCO₃</text><text x=\"158\" y=\"158\" text-anchor=\"middle\" class=\"tn\">HCl</text><text x=\"258\" y=\"158\" text-anchor=\"middle\" class=\"tn\">CO₂</text><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"ts\">mol</text></svg>",
          "cap": "Moles before and after the reaction"
        },
        {
          "move": "Check",
          "think": "Mass check: CaCO₃ used (30.0 g) and HCl used (21.9 g) make 51.9 g. Products: CaCl₂ 33.3 g, H₂O 5.4 g and CO₂ 13.2 g also make 51.9 g. Mass is conserved. Using 22.4 L at 1 atm would give 6.72 L instead.",
          "write": "$30.0 + 21.9 = 33.3 + 5.4 + 13.2 = 51.9$ g ✓"
        }
      ],
      "answer": "HCl is the limiting reagent. 13.2 g of CO₂ forms, which occupies 6.81 L at 273.15 K and 1 bar (6.72 L at 273 K and 1 atm). About 20.0 g of CaCO₃ is left over.",
      "carry": "Never pick the limiting reagent by mass or by raw moles. Divide each reactant's moles by its coefficient; the smallest value runs out, and every product amount is calculated from it.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"55\" width=\"90\" height=\"70\" class=\"fn\"/><path d=\"M40 30v95h90v-95\" class=\"k\"/><text x=\"85\" y=\"85\" text-anchor=\"middle\" class=\"tn\">HCl</text><text x=\"85\" y=\"145\" text-anchor=\"middle\" class=\"ts\">300 mL, 2.00 M</text><polygon points=\"180,120 205,92 235,86 262,100 278,120\" class=\"fs\"/><path d=\"M180 120 L205 92 L235 86 L262 100 L278 120 Z\" class=\"k1\"/><text x=\"229\" y=\"110\" text-anchor=\"middle\" class=\"tn\">CaCO₃</text><text x=\"229\" y=\"145\" text-anchor=\"middle\" class=\"ts\">50.0 g</text><line x1=\"176\" y1=\"96\" x2=\"140\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"60\" text-anchor=\"middle\" class=\"to\">add</text><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Which reactant runs out first?</text></svg>",
      "cap": "50.0 g of CaCO₃ goes into 300 mL of 2.00 M HCl"
    },
    {
      "title": "A formula from burning",
      "level": "JEE Main",
      "q": "0.300 g of an organic compound containing only C, H and O burns completely to give 0.440 g of CO₂ and 0.180 g of H₂O. Its molar mass is 60.0 g/mol. Find its empirical and molecular formula. (H 1.008, C 12.01, O 16.00 u)",
      "hard": "Oxygen is never measured directly: some of the oxygen in the CO₂ and H₂O came from the air. So you cannot get the compound's oxygen from the products; you have to find it by subtraction.",
      "steps": [
        {
          "move": "Picture",
          "think": "All the carbon of the compound ends up in CO₂ and all its hydrogen ends up in H₂O. The oxygen in the products is a mix of the compound's oxygen and the oxygen from the air, so I will not use it.",
          "write": "C → CO₂, H → H₂O; O of the compound = total − C − H",
          "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"10\" y=\"14\" text-anchor=\"start\" class=\"ts\">in the compound</text><text x=\"180\" y=\"14\" text-anchor=\"middle\" class=\"ts\">ends up in</text><circle cx=\"40\" cy=\"38\" r=\"13\" class=\"fs\"/><circle cx=\"40\" cy=\"38\" r=\"13\" class=\"k1\"/><text x=\"40\" y=\"42.5\" text-anchor=\"middle\" class=\"tn\">C</text><line x1=\"60\" y1=\"38\" x2=\"120\" y2=\"38\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"128\" y=\"43\" text-anchor=\"start\" class=\"tn\">CO₂ (all of it)</text><circle cx=\"40\" cy=\"80\" r=\"13\" class=\"fw\"/><circle cx=\"40\" cy=\"80\" r=\"13\" class=\"k1\"/><text x=\"40\" y=\"84.5\" text-anchor=\"middle\" class=\"tn\">H</text><line x1=\"60\" y1=\"80\" x2=\"120\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"128\" y=\"85\" text-anchor=\"start\" class=\"tn\">H₂O (all of it)</text><circle cx=\"40\" cy=\"122\" r=\"13\" class=\"fn\"/><circle cx=\"40\" cy=\"122\" r=\"13\" class=\"k1\"/><text x=\"40\" y=\"126.5\" text-anchor=\"middle\" class=\"tn\">O</text><line x1=\"60\" y1=\"122\" x2=\"120\" y2=\"122\" class=\"m d\"/><text x=\"128\" y=\"120\" text-anchor=\"start\" class=\"ts\">mixed with O from air</text><text x=\"128\" y=\"136\" text-anchor=\"start\" class=\"to\">so find it by subtraction</text></svg>",
          "cap": "Follow each element into the products"
        },
        {
          "move": "Do",
          "think": "The fraction of carbon in CO₂ is $12.01/44.01$. The fraction of hydrogen in water is $2.016/18.02$, because one water molecule has two H atoms.",
          "write": "$m_C = 0.440 \\times \\dfrac{12.01}{44.01} = 0.1201$ g; $m_H = 0.180 \\times \\dfrac{2.016}{18.02} = 0.0201$ g"
        },
        {
          "move": "Do",
          "think": "Now the oxygen by difference. Then I divide each mass by its atomic mass to get moles.",
          "write": "$m_O = 0.300 - 0.1201 - 0.0201 = 0.1598$ g. Moles: C 0.0100, H 0.0200, O 0.0100"
        },
        {
          "move": "Reason",
          "think": "Divide by the smallest, 0.0100. The ratio is 1 : 2 : 1, so the empirical formula is CH₂O, with mass $12.01 + 2.016 + 16.00 = 30.03$. The molar mass 60.0 is twice that.",
          "write": "Empirical formula CH₂O; $n = \\dfrac{60.0}{30.03} = 2$, so the molecular formula is C₂H₄O₂",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"8\" width=\"260\" height=\"108\" class=\"fw\"/><rect x=\"20\" y=\"8\" width=\"260\" height=\"108\" class=\"k1\"/><path d=\"M20 32h260 M20 60h260 M20 88h260 M70 8v108 M170 8v108\" class=\"m\"/><text x=\"45\" y=\"25\" text-anchor=\"middle\" class=\"ts\">atom</text><text x=\"120\" y=\"25\" text-anchor=\"middle\" class=\"ts\">moles</text><text x=\"225\" y=\"25\" text-anchor=\"middle\" class=\"ts\">÷ 0.0100</text><text x=\"45\" y=\"51\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"120\" y=\"51\" text-anchor=\"middle\" class=\"t\">0.0100</text><text x=\"225\" y=\"51\" text-anchor=\"middle\" class=\"to\">1</text><text x=\"45\" y=\"79\" text-anchor=\"middle\" class=\"tn\">H</text><text x=\"120\" y=\"79\" text-anchor=\"middle\" class=\"t\">0.0200</text><text x=\"225\" y=\"79\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"45\" y=\"107\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"120\" y=\"107\" text-anchor=\"middle\" class=\"t\">0.0100</text><text x=\"225\" y=\"107\" text-anchor=\"middle\" class=\"to\">1</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"tg\">CH₂O (30.03) × 2 = C₂H₄O₂ (60.0)</text></svg>",
          "cap": "Moles, then divide by the smallest"
        },
        {
          "move": "Check",
          "think": "Burning 0.300 g of C₂H₄O₂ (0.00500 mol) gives 0.0100 mol CO₂ (0.440 g) and 0.0100 mol H₂O (0.180 g). That matches the data. Ethanoic acid, CH₃COOH, is one compound with this formula.",
          "write": "$0.00500 \\times 2 \\times 44.01 = 0.440$ g ✓, $0.00500 \\times 2 \\times 18.02 = 0.180$ g ✓"
        }
      ],
      "answer": "Empirical formula CH₂O; molecular formula C₂H₄O₂ (for example ethanoic acid, CH₃COOH).",
      "carry": "In combustion analysis, follow the atoms: all C goes to CO₂, all H goes to H₂O, and the oxygen of the compound is found by subtraction, never from the products.",
      "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"10\" y=\"40\" width=\"92\" height=\"46\" rx=\"8\" class=\"fs\"/><text x=\"56\" y=\"60\" text-anchor=\"middle\" class=\"tn\">0.300 g</text><text x=\"56\" y=\"76\" text-anchor=\"middle\" class=\"ts\">C, H and O</text><text x=\"56\" y=\"104\" text-anchor=\"middle\" class=\"ts\">burnt in O₂</text><text x=\"56\" y=\"120\" text-anchor=\"middle\" class=\"ts\">M = 60.0 g/mol</text><line x1=\"104\" y1=\"56\" x2=\"154\" y2=\"34\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"104\" y1=\"70\" x2=\"154\" y2=\"94\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"160\" y=\"12\" width=\"128\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"224\" y=\"36.5\" text-anchor=\"middle\" class=\"tn\">CO₂: 0.440 g</text><rect x=\"160\" y=\"76\" width=\"128\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"224\" y=\"100.5\" text-anchor=\"middle\" class=\"tn\">H₂O: 0.180 g</text></svg>",
      "cap": "Burn 0.300 g, weigh the CO₂ and the water"
    },
    {
      "title": "Two oxides of one element",
      "level": "Board 3 marks · HOTS",
      "q": "An element X forms two oxides. The first contains 50% X by mass and has the formula XO₂. The second contains 40% X by mass. Find the formula of the second oxide, and show that the data obey the law of multiple proportions.",
      "hard": "The atomic mass of X is not given, and the question seems to need it. The way in is to find it from the oxide whose formula you know.",
      "steps": [
        {
          "move": "Read",
          "think": "Two compounds of the same two elements: that is the law of multiple proportions. I know the formula of one oxide, so it can tell me the atomic mass of X.",
          "write": "Oxide 1: XO₂, 50% X. Oxide 2: 40% X, formula unknown."
        },
        {
          "move": "Idea",
          "think": "In 100 g of XO₂ there are 50 g of X and 50 g of O. Two O atoms weigh $2 \\times 16 = 32$ u, and they weigh as much as one X atom, so X must be 32 u.",
          "write": "$50 : 50 = A_X : 32 \\Rightarrow A_X = 32$ u",
          "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"150,70 140,100 160,100\" class=\"fs\"/><path d=\"M150 70 L140 100 L160 100 Z\" class=\"k1\"/><line x1=\"60\" y1=\"70\" x2=\"240\" y2=\"70\" class=\"k\"/><line x1=\"70\" y1=\"70\" x2=\"70\" y2=\"40\" class=\"m\"/><line x1=\"230\" y1=\"70\" x2=\"230\" y2=\"40\" class=\"m\"/><circle cx=\"70\" cy=\"28\" r=\"16\" class=\"fo\"/><circle cx=\"70\" cy=\"28\" r=\"16\" class=\"a\"/><text x=\"70\" y=\"32.5\" text-anchor=\"middle\" class=\"to\">X</text><circle cx=\"216\" cy=\"28\" r=\"12\" class=\"fn\"/><circle cx=\"216\" cy=\"28\" r=\"12\" class=\"k1\"/><text x=\"216\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"244\" cy=\"28\" r=\"12\" class=\"fn\"/><circle cx=\"244\" cy=\"28\" r=\"12\" class=\"k1\"/><text x=\"244\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"70\" y=\"92\" text-anchor=\"middle\" class=\"tn\">50 g</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" class=\"tn\">50 g</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"tg\">X = 2 × 16 = 32 u</text></svg>",
          "cap": "In XO₂, one X atom weighs as much as the two O atoms"
        },
        {
          "move": "Do",
          "think": "Now oxide 2: take 100 g, so 40 g of X and 60 g of O. Change both into moles and find the simplest ratio.",
          "write": "X: $\\dfrac{40}{32} = 1.25$ mol; O: $\\dfrac{60}{16} = 3.75$ mol; ratio $1 : 3$, so XO₃"
        },
        {
          "move": "Reason",
          "think": "Law of multiple proportions: fix the mass of X at 1 g. Oxide 1 has 1 g of O per gram of X; oxide 2 has 60/40 = 1.5 g of O per gram of X. The ratio 1 : 1.5 is 2 : 3, small whole numbers.",
          "write": "O per 1 g of X: $1 : 1.5 = 2 : 3$, a simple whole-number ratio ✓",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"10\" y=\"40\" text-anchor=\"start\" class=\"tn\">oxide 1</text><rect x=\"80\" y=\"26\" width=\"80\" height=\"20\" class=\"fn\"/><rect x=\"80\" y=\"26\" width=\"80\" height=\"20\" class=\"k1\"/><text x=\"166\" y=\"41\" text-anchor=\"start\" class=\"t\">1.0 g O</text><text x=\"10\" y=\"80\" text-anchor=\"start\" class=\"tn\">oxide 2</text><rect x=\"80\" y=\"66\" width=\"120\" height=\"20\" class=\"fn\"/><rect x=\"80\" y=\"66\" width=\"120\" height=\"20\" class=\"k1\"/><text x=\"206\" y=\"81\" text-anchor=\"start\" class=\"t\">1.5 g O</text><line x1=\"160\" y1=\"20\" x2=\"160\" y2=\"92\" class=\"m d\"/><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"tg\">1 : 1.5 = 2 : 3, small whole numbers</text></svg>",
          "cap": "Oxygen joined to 1 g of X in each oxide"
        },
        {
          "move": "Check",
          "think": "With X = 32 u, XO₃ has $32/(32 + 48) = 40\\%$ X. That matches. X behaves like sulfur (about 32 u): SO₂ and SO₃.",
          "write": "$\\dfrac{32}{80} \\times 100 = 40\\%$ ✓"
        }
      ],
      "answer": "The second oxide is XO₃ (X has atomic mass 32 u, as sulfur does). The masses of oxygen combining with a fixed mass of X are in the ratio 2 : 3, which obeys the law of multiple proportions.",
      "carry": "When a value seems missing, look for a part of the question that you can fully solve. Here the known formula XO₂ gave the atomic mass, and everything else followed.",
      "fig": "<svg viewBox=\"0 0 300 125\"><text x=\"40\" y=\"42\" text-anchor=\"middle\" class=\"tn\">oxide 1</text><text x=\"40\" y=\"56\" text-anchor=\"middle\" class=\"ts\">XO₂</text><rect x=\"80\" y=\"30\" width=\"100\" height=\"28\" class=\"fo\"/><rect x=\"80\" y=\"30\" width=\"100\" height=\"28\" class=\"k1\"/><rect x=\"180\" y=\"30\" width=\"100\" height=\"28\" class=\"fn\"/><rect x=\"180\" y=\"30\" width=\"100\" height=\"28\" class=\"k1\"/><text x=\"130\" y=\"49\" text-anchor=\"middle\" class=\"to\">X 50%</text><text x=\"230\" y=\"49\" text-anchor=\"middle\" class=\"tn\">O 50%</text><text x=\"40\" y=\"90\" text-anchor=\"middle\" class=\"tn\">oxide 2</text><text x=\"40\" y=\"104\" text-anchor=\"middle\" class=\"ts\">X?O?</text><rect x=\"80\" y=\"78\" width=\"80\" height=\"28\" class=\"fo\"/><rect x=\"80\" y=\"78\" width=\"80\" height=\"28\" class=\"k1\"/><rect x=\"160\" y=\"78\" width=\"120\" height=\"28\" class=\"fn\"/><rect x=\"160\" y=\"78\" width=\"120\" height=\"28\" class=\"k1\"/><text x=\"120\" y=\"97\" text-anchor=\"middle\" class=\"to\">X 40%</text><text x=\"220\" y=\"97\" text-anchor=\"middle\" class=\"tn\">O 60%</text></svg>",
      "cap": "Two oxides of X, by mass"
    }
  ],
  "stuck": [
    {
      "move": "Draw the mole map",
      "how": "Draw moles in the middle with the four doors around it: mass, particles, gas volume, solution. Then trace a path from what you have to what you want.",
      "eg": "Atoms in 11.2 L of CO₂ at 273.15 K and 1 bar: volume → moles (÷ 22.7) → molecules (× $N_A$) → atoms (× 3).",
      "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"4\" y=\"35\" width=\"58\" height=\"32\" rx=\"8\" class=\"fs\"/><text x=\"33\" y=\"55.5\" text-anchor=\"middle\" class=\"tn\">11.2 L</text><rect x=\"78\" y=\"35\" width=\"50\" height=\"32\" rx=\"8\" class=\"fo\"/><text x=\"103\" y=\"55.5\" text-anchor=\"middle\" class=\"to\">mol</text><rect x=\"144\" y=\"35\" width=\"88\" height=\"32\" rx=\"8\" class=\"fn\"/><text x=\"188\" y=\"55.5\" text-anchor=\"middle\" class=\"tn\">molecules</text><rect x=\"248\" y=\"35\" width=\"48\" height=\"32\" rx=\"8\" class=\"fn\"/><text x=\"272\" y=\"55.5\" text-anchor=\"middle\" class=\"tn\">atoms</text><line x1=\"62\" y1=\"51\" x2=\"76\" y2=\"51\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"128\" y1=\"51\" x2=\"142\" y2=\"51\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"232\" y1=\"51\" x2=\"246\" y2=\"51\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"69\" y=\"24\" text-anchor=\"middle\" class=\"ts\">÷ 22.7</text><text x=\"136\" y=\"24\" text-anchor=\"middle\" class=\"ts\">× 6.022 × 10²³</text><text x=\"239\" y=\"24\" text-anchor=\"middle\" class=\"ts\">× 3</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"ts\">CO₂ at 273.15 K and 1 bar</text></svg>",
      "cap": "A path through the mole map"
    },
    {
      "move": "Let the units guide you",
      "how": "Write every quantity with its unit and multiply by unit factors so that the units you do not want cancel. If the units come out right, the set-up is right.",
      "eg": "$9.0 \\text{ g} \\times \\dfrac{1 \\text{ mol}}{18 \\text{ g}} \\times \\dfrac{6.022 \\times 10^{23}}{1 \\text{ mol}} = 3.0 \\times 10^{23}$ molecules of water.",
      "fig": "<svg viewBox=\"0 0 300 112\"><text x=\"32\" y=\"54\" text-anchor=\"middle\" class=\"t\">9.0 g</text><text x=\"62\" y=\"54\" text-anchor=\"middle\" class=\"t\">×</text><text x=\"100\" y=\"41\" text-anchor=\"middle\" class=\"t\">1 mol</text><line x1=\"80\" y1=\"48\" x2=\"120\" y2=\"48\" class=\"k1\"/><text x=\"100\" y=\"66\" text-anchor=\"middle\" class=\"t\">18 g</text><text x=\"136\" y=\"54\" text-anchor=\"middle\" class=\"t\">×</text><text x=\"194\" y=\"41\" text-anchor=\"middle\" class=\"t\">6.022 × 10²³</text><line x1=\"152\" y1=\"48\" x2=\"236\" y2=\"48\" class=\"k1\"/><text x=\"194\" y=\"66\" text-anchor=\"middle\" class=\"t\">1 mol</text><line x1=\"37\" y1=\"57\" x2=\"47\" y2=\"43\" class=\"r\"/><line x1=\"105\" y1=\"69\" x2=\"115\" y2=\"55\" class=\"r\"/><line x1=\"91\" y1=\"37\" x2=\"115\" y2=\"37\" class=\"r\"/><line x1=\"186\" y1=\"62\" x2=\"211\" y2=\"62\" class=\"r\"/><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"tg\">= 3.0 × 10²³ molecules of water</text></svg>",
      "cap": "Units that are not wanted cancel"
    },
    {
      "move": "Pick a handy amount",
      "how": "If no amount is given, choose one that makes the numbers easy. The answer will not depend on it.",
      "eg": "For percentages, take 100 g of the compound, so 40.0% C becomes 40.0 g of C. For a density question, take 1 L of solution.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"8\" y=\"12\" width=\"84\" height=\"36\" rx=\"8\" class=\"fs\"/><text x=\"50\" y=\"34.5\" text-anchor=\"middle\" class=\"tn\">40.0% C</text><line x1=\"96\" y1=\"34\" x2=\"168\" y2=\"34\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"132\" y=\"24\" text-anchor=\"middle\" class=\"to\">take 100 g</text><rect x=\"172\" y=\"12\" width=\"120\" height=\"36\" rx=\"8\" class=\"fn\"/><text x=\"232\" y=\"34.5\" text-anchor=\"middle\" class=\"tn\">40.0 g of C</text><rect x=\"8\" y=\"64\" width=\"84\" height=\"36\" rx=\"8\" class=\"fs\"/><text x=\"50\" y=\"86.5\" text-anchor=\"middle\" class=\"tn\">density</text><line x1=\"96\" y1=\"86\" x2=\"168\" y2=\"86\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"132\" y=\"76\" text-anchor=\"middle\" class=\"to\">take 1 L</text><rect x=\"172\" y=\"64\" width=\"120\" height=\"36\" rx=\"8\" class=\"fn\"/><text x=\"232\" y=\"86.5\" text-anchor=\"middle\" class=\"tn\">mass = d × 1000</text></svg>",
      "cap": "Choose an amount that makes the numbers easy"
    },
    {
      "move": "Borrow a pattern: the sandwich",
      "how": "Think of an everyday recipe with the same structure, solve that, then copy the steps.",
      "eg": "Each sandwich needs 2 slices of bread and 1 slice of cheese. With 10 slices of bread and 6 of cheese, bread allows 5 and cheese 6, so bread limits. N₂ + 3H₂ → 2NH₃ works the same way.",
      "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"10\" y=\"20\" text-anchor=\"start\" class=\"ts\">each sandwich:</text><rect x=\"100\" y=\"8\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"100\" y=\"8\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"126\" y=\"8\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"126\" y=\"8\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><text x=\"158\" y=\"21\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"168\" y=\"8\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"168\" y=\"8\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><rect x=\"10\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"10\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"36\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"36\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"62\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"62\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"88\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"88\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"114\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"114\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"10\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"10\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"36\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"36\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"62\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"62\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"88\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"88\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"114\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fs\"/><rect x=\"114\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"k1\"/><rect x=\"170\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"170\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><rect x=\"196\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"196\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><rect x=\"222\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"222\" y=\"42\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><rect x=\"170\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"170\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><rect x=\"196\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"196\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><rect x=\"222\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"222\" y=\"64\" width=\"22\" height=\"16\" rx=\"3\" class=\"a\"/><text x=\"72\" y=\"104\" text-anchor=\"middle\" class=\"tn\">10 bread ÷ 2 = 5</text><text x=\"209\" y=\"104\" text-anchor=\"middle\" class=\"tn\">6 cheese ÷ 1 = 6</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"to\">smallest ÷ wins: bread runs out</text></svg>",
      "cap": "Bread limits: only 5 sandwiches"
    },
    {
      "move": "Work backwards",
      "how": "Start from what is asked and ask what you need just before it, then just before that, until you reach the data.",
      "eg": "Mass of CO₂? Need moles of CO₂. Those need moles of the limiting reagent. That needs the moles of each reactant. Now go forward.",
      "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"54\" y=\"8\" width=\"190\" height=\"32\" rx=\"8\" class=\"fo\"/><text x=\"149\" y=\"28.5\" text-anchor=\"middle\" class=\"to\">mass of CO₂ ?</text><rect x=\"54\" y=\"58\" width=\"190\" height=\"32\" rx=\"8\" class=\"fn\"/><text x=\"149\" y=\"78.5\" text-anchor=\"middle\" class=\"tn\">moles of CO₂</text><rect x=\"54\" y=\"108\" width=\"190\" height=\"32\" rx=\"8\" class=\"fn\"/><text x=\"149\" y=\"128.5\" text-anchor=\"middle\" class=\"tn\">moles of limiting reagent</text><rect x=\"54\" y=\"158\" width=\"190\" height=\"32\" rx=\"8\" class=\"fs\"/><text x=\"149\" y=\"178.5\" text-anchor=\"middle\" class=\"tn\">moles of each reactant</text><line x1=\"254\" y1=\"40\" x2=\"254\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"254\" y1=\"90\" x2=\"254\" y2=\"106\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"254\" y1=\"140\" x2=\"254\" y2=\"156\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"260\" y=\"102\" text-anchor=\"start\" class=\"ts\">needs</text><line x1=\"42\" y1=\"172\" x2=\"42\" y2=\"30\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"36\" y=\"102\" text-anchor=\"end\" class=\"ts\">then</text><text x=\"36\" y=\"116\" text-anchor=\"end\" class=\"ts\">solve</text></svg>",
      "cap": "Start from what is asked and walk back to the data"
    },
    {
      "move": "Follow the conserved atoms",
      "how": "Atoms are not made or destroyed in a reaction. Track one element from start to end, and you can skip a full balanced equation.",
      "eg": "Burning any hydrocarbon: every C atom ends in CO₂, so moles of C in the fuel = moles of CO₂ formed.",
      "fig": "<svg viewBox=\"0 0 300 130\"><circle cx=\"30\" cy=\"50\" r=\"12\" class=\"fo\"/><circle cx=\"30\" cy=\"50\" r=\"12\" class=\"a\"/><text x=\"30\" y=\"54.5\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"56\" cy=\"50\" r=\"12\" class=\"fo\"/><circle cx=\"56\" cy=\"50\" r=\"12\" class=\"a\"/><text x=\"56\" y=\"54.5\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"82\" cy=\"50\" r=\"12\" class=\"fo\"/><circle cx=\"82\" cy=\"50\" r=\"12\" class=\"a\"/><text x=\"82\" y=\"54.5\" text-anchor=\"middle\" class=\"to\">C</text><text x=\"56\" y=\"84\" text-anchor=\"middle\" class=\"tn\">C₃H₈</text><line x1=\"104\" y1=\"50\" x2=\"140\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"122\" y=\"40\" text-anchor=\"middle\" class=\"ts\">burn</text><circle cx=\"170\" cy=\"22\" r=\"10\" class=\"fn\"/><circle cx=\"170\" cy=\"22\" r=\"10\" class=\"k1\"/><text x=\"170\" y=\"26.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"192\" cy=\"22\" r=\"10\" class=\"fo\"/><circle cx=\"192\" cy=\"22\" r=\"10\" class=\"a\"/><text x=\"192\" y=\"26.5\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"214\" cy=\"22\" r=\"10\" class=\"fn\"/><circle cx=\"214\" cy=\"22\" r=\"10\" class=\"k1\"/><text x=\"214\" y=\"26.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"170\" cy=\"52\" r=\"10\" class=\"fn\"/><circle cx=\"170\" cy=\"52\" r=\"10\" class=\"k1\"/><text x=\"170\" y=\"56.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"192\" cy=\"52\" r=\"10\" class=\"fo\"/><circle cx=\"192\" cy=\"52\" r=\"10\" class=\"a\"/><text x=\"192\" y=\"56.5\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"214\" cy=\"52\" r=\"10\" class=\"fn\"/><circle cx=\"214\" cy=\"52\" r=\"10\" class=\"k1\"/><text x=\"214\" y=\"56.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"170\" cy=\"82\" r=\"10\" class=\"fn\"/><circle cx=\"170\" cy=\"82\" r=\"10\" class=\"k1\"/><text x=\"170\" y=\"86.5\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"192\" cy=\"82\" r=\"10\" class=\"fo\"/><circle cx=\"192\" cy=\"82\" r=\"10\" class=\"a\"/><text x=\"192\" y=\"86.5\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"214\" cy=\"82\" r=\"10\" class=\"fn\"/><circle cx=\"214\" cy=\"82\" r=\"10\" class=\"k1\"/><text x=\"214\" y=\"86.5\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"260\" y=\"56\" text-anchor=\"middle\" class=\"tn\">3 CO₂</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"tg\">moles of C in the fuel = moles of CO₂</text></svg>",
      "cap": "Three carbon atoms in, three CO₂ out"
    }
  ],
  "checks": [
    "Balance the equation before you use it, and read its coefficients as moles, never as grams.",
    "Use 22.7 L per mole only for a gas at 273.15 K and 1 bar (22.4 L at 273 K and 1 atm), never for a liquid or a solid.",
    "Mass of products equals the mass of reactants used; mass percentages add up to 100 and mole fractions to 1.",
    "Give the answer to the significant figures of the least precise measured value; counted numbers are exact."
  ],
  "life": {
    "examples": [
      {
        "title": "The limiting reagent in a flame",
        "q": "Methane burns as CH₄ + 2O₂ → CO₂ + 2H₂O. If 16 g of CH₄ meets only 48 g of O₂, which reactant is limiting, and can all the methane burn to CO₂?",
        "life": "When the air holes of a gas burner are blocked, its flame turns yellow and leaves black soot on the bottom of a vessel. With enough air the same gas burns with a clean blue flame.",
        "solve": "The real thing says: when oxygen is short, not all the fuel can burn completely. Prove it: $n(\\text{CH}_4) = 16/16 = 1.0$ mol and $n(\\text{O}_2) = 48/32 = 1.5$ mol. Divide by the coefficients: CH₄ gives 1.0, O₂ gives 0.75. O₂ is smaller, so it is limiting: it can burn only 0.75 mol of methane fully to CO₂, and the rest is left over or burns only partly, to soot and carbon monoxide.",
        "cap": "Plenty of air: blue flame. Too little air: yellow flame and soot.",
        "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"40\" y=\"128\" width=\"80\" height=\"14\" rx=\"3\" class=\"fs\"/><rect x=\"40\" y=\"128\" width=\"80\" height=\"14\" rx=\"3\" class=\"k1\"/><path d=\"M80 126 C58 101.5 72.3 77 80 56 C87.7 77 102 101.5 80 126 Z\" class=\"fn\"/><path d=\"M80 126 C58 101.5 72.3 77 80 56 C87.7 77 102 101.5 80 126 Z\" class=\"k1\"/><text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"tn\">air holes open</text><text x=\"80\" y=\"40\" text-anchor=\"middle\" class=\"ts\">blue, clean</text><rect x=\"180\" y=\"128\" width=\"80\" height=\"14\" rx=\"3\" class=\"fs\"/><rect x=\"180\" y=\"128\" width=\"80\" height=\"14\" rx=\"3\" class=\"k1\"/><path d=\"M220 126 C192 96.6 210.2 67.2 220 42 C229.8 67.2 248 96.6 220 126 Z\" class=\"fo\"/><path d=\"M220 126 C192 96.6 210.2 67.2 220 42 C229.8 67.2 248 96.6 220 126 Z\" class=\"k1\"/><text x=\"220\" y=\"160\" text-anchor=\"middle\" class=\"tn\">air holes blocked</text><rect x=\"175\" y=\"14\" width=\"90\" height=\"12\" rx=\"2\" class=\"fs\"/><rect x=\"175\" y=\"14\" width=\"90\" height=\"12\" rx=\"2\" class=\"k\"/><circle cx=\"200\" cy=\"32\" r=\"2.5\" class=\"ink\"/><circle cx=\"214\" cy=\"34\" r=\"2.5\" class=\"ink\"/><circle cx=\"228\" cy=\"31\" r=\"2.5\" class=\"ink\"/><circle cx=\"242\" cy=\"33\" r=\"2.5\" class=\"ink\"/><text x=\"220\" y=\"10\" text-anchor=\"middle\" class=\"ts\">soot</text><text x=\"150\" y=\"75\" text-anchor=\"middle\" class=\"tn\">O₂</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"to\">limiting</text></svg>"
      },
      {
        "title": "Molarity and dilution",
        "q": "13.5 g of glucose (C₆H₁₂O₆, 180.2 g/mol) is dissolved and made up to 1.00 L. Find the molarity. What would it be if the same glucose were made up to 2.00 L by mistake?",
        "life": "An ORS packet tells you to dissolve the whole packet in exactly one litre of clean drinking water. In the WHO formula that litre holds 13.5 g of glucose along with the salts.",
        "solve": "The real thing says: the packet is measured for one litre, so extra water makes the drink weaker. Prove it: $n = 13.5/180.2 = 0.0749$ mol, so the molarity is $0.0749/1.00 = 0.0749$ M (75 millimoles per litre). Made up to 2.00 L the moles stay the same, so the molarity is $0.0749/2.00 = 0.0375$ M, only half as strong, as $M_1V_1 = M_2V_2$ says.",
        "cap": "Same packet, same moles: twice the volume, half the molarity",
        "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"14\" y=\"50\" width=\"46\" height=\"60\" rx=\"4\" class=\"fo\"/><rect x=\"14\" y=\"50\" width=\"46\" height=\"60\" rx=\"4\" class=\"a\"/><text x=\"37\" y=\"78\" text-anchor=\"middle\" class=\"to\">ORS</text><text x=\"37\" y=\"94\" text-anchor=\"middle\" class=\"ts\">13.5 g</text><line x1=\"64\" y1=\"80\" x2=\"92\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"100\" y=\"70\" width=\"70\" height=\"60\" class=\"fn\"/><path d=\"M100 50v80h70v-80\" class=\"k\"/><text x=\"135\" y=\"100\" text-anchor=\"middle\" class=\"tn\">1.00 L</text><text x=\"135\" y=\"150\" text-anchor=\"middle\" class=\"tg\">0.0749 M</text><rect x=\"205\" y=\"30\" width=\"80\" height=\"100\" class=\"fs\"/><path d=\"M205 20v110h80v-110\" class=\"k\"/><text x=\"245\" y=\"85\" text-anchor=\"middle\" class=\"tn\">2.00 L</text><text x=\"245\" y=\"150\" text-anchor=\"middle\" class=\"tr\">0.0375 M</text><text x=\"245\" y=\"12\" text-anchor=\"middle\" class=\"ts\">by mistake</text></svg>"
      },
      {
        "title": "Mass is conserved, even when it seems not to be",
        "q": "When 1.00 g of magnesium ribbon burns in air, does the white ash (MgO) weigh more or less than 1.00 g? Find its mass. (Mg 24.31, O 16.00 u)",
        "life": "An iron gate gets heavier as it rusts, while a burning candle gets lighter. Mass is conserved in both: rust takes in oxygen and water from the air, and the candle's products, CO₂ and water vapour, escape into the air.",
        "solve": "The real thing says: when a gas from the air joins a solid, the solid gets heavier. Prove it: 2Mg + O₂ → 2MgO, so 1 mol of Mg gives 1 mol of MgO. $n(\\text{Mg}) = 1.00/24.31 = 0.0411$ mol, and the mass of MgO is $0.0411 \\times 40.31 = 1.66$ g. The ash is heavier by 0.66 g, the mass of the oxygen taken from the air.",
        "cap": "Rust takes in matter from the air; a candle gives matter to the air",
        "fig": "<svg viewBox=\"0 0 300 180\"><line x1=\"20\" y1=\"40\" x2=\"20\" y2=\"140\" class=\"k w3\"/><line x1=\"120\" y1=\"40\" x2=\"120\" y2=\"140\" class=\"k w3\"/><path d=\"M20 60h100 M20 120h100 M45 60v60 M70 60v60 M95 60v60\" class=\"k1\"/><circle cx=\"50\" cy=\"75\" r=\"3\" class=\"ink\"/><circle cx=\"80\" cy=\"100\" r=\"3\" class=\"ink\"/><circle cx=\"62\" cy=\"112\" r=\"3\" class=\"ink\"/><circle cx=\"104\" cy=\"70\" r=\"3\" class=\"ink\"/><line x1=\"70\" y1=\"18\" x2=\"70\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"11\" text-anchor=\"middle\" class=\"to\">O₂ and H₂O in</text><text x=\"70\" y=\"158\" text-anchor=\"middle\" class=\"tn\">rusting gate</text><text x=\"70\" y=\"172\" text-anchor=\"middle\" class=\"ts\">gets heavier</text><rect x=\"205\" y=\"80\" width=\"30\" height=\"62\" class=\"fs\"/><rect x=\"205\" y=\"80\" width=\"30\" height=\"62\" class=\"k1\"/><line x1=\"220\" y1=\"80\" x2=\"220\" y2=\"70\" class=\"k1\"/><path d=\"M220 70 C211 59.5 216.85 49 220 40 C223.15 49 229 59.5 220 70 Z\" class=\"fo\"/><path d=\"M220 70 C211 59.5 216.85 49 220 40 C223.15 49 229 59.5 220 70 Z\" class=\"k1\"/><line x1=\"220\" y1=\"36\" x2=\"220\" y2=\"18\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"232\" y1=\"42\" x2=\"250\" y2=\"24\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"220\" y=\"11\" text-anchor=\"middle\" class=\"ts\">CO₂, H₂O out</text><text x=\"220\" y=\"158\" text-anchor=\"middle\" class=\"tn\">burning candle</text><text x=\"220\" y=\"172\" text-anchor=\"middle\" class=\"ts\">gets lighter</text></svg>"
      }
    ]
  }
};
