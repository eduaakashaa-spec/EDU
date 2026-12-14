/* Chemistry Studio (Class 11), Chapter 8 Organic Chemistry: Some Basic Principles and Techniques: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry11",
  "id": "ch8",
  "model": {
    "name": "Draw, push, spread, decide",
    "idea": "Most questions in this chapter ask why one structure behaves differently from another. Draw the full structure, find the key site, see which neighbours push or pull electrons, judge how well the charge is spread out, then decide and check against the facts.",
    "steps": [
      {
        "k": "Draw it in full",
        "ask": "Which atom is joined to which, and is each carbon sp³, sp² or sp?",
        "tip": "Expand a condensed or bond-line formula until every carbon shows four bonds. Most naming and isomer mistakes come from a half-drawn structure."
      },
      {
        "k": "Find the key site",
        "ask": "Where is the functional group, the charge, the lone pair or the π bond?",
        "tip": "For naming, it is the principal functional group. For a reaction or a stability question, it is the electron-poor or electron-rich atom."
      },
      {
        "k": "Push and pull the electrons",
        "ask": "Which neighbouring groups push electrons towards the site, and which pull them away?",
        "tip": "Alkyl groups push (+I, hyperconjugation); NO₂, CN, halogens and C=O pull (−I, −R); a lone pair next to a π system pushes into it (+R)."
      },
      {
        "k": "Judge the spread",
        "ask": "Is the charge or the odd electron spread over several atoms, or stuck on one?",
        "tip": "Spread out means stable. Resonance spreads a charge most, then hyperconjugation, then the inductive effect, which fades after about three bonds."
      },
      {
        "k": "Decide and check",
        "ask": "Does my answer fit the known trend and every given fact?",
        "tip": "A more stable intermediate forms faster; a more stable anion means a stronger acid. In analysis, every atom of the element ends up in the product you weigh."
      }
    ],
    "cues": [
      [
        "name this compound",
        "find the principal group first, then the longest chain that contains it; compare locants at the first point of difference"
      ],
      [
        "which carbocation or free radical is more stable?",
        "look for resonance (allyl, benzyl) first, then count the α-hydrogens for hyperconjugation"
      ],
      [
        "which acid is stronger?",
        "compare the anions left behind: −I or −R groups near the negative charge spread it and strengthen the acid"
      ],
      [
        "percentage of N, S or a halogen from masses or volumes",
        "follow the element: all of it ends up in the NH₃, N₂, BaSO₄ or AgX that is measured"
      ],
      [
        "how would you separate or purify these?",
        "find the one property that differs: boiling point, solubility, volatility in steam, or adsorption"
      ],
      [
        "sodium fusion extract and a colour test",
        "covalent N, S and X must first become CN⁻, S²⁻ and X⁻; boil with HNO₃ before adding AgNO₃"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"70\" y1=\"65\" x2=\"70\" y2=\"49\" class=\"k1\"/><line x1=\"58\" y1=\"89\" x2=\"45.2\" y2=\"98.6\" class=\"k1\"/><line x1=\"82\" y1=\"89\" x2=\"94.8\" y2=\"98.6\" class=\"k1\"/><circle cx=\"70\" cy=\"40\" r=\"9\" class=\"fw\"/><circle cx=\"70\" cy=\"40\" r=\"9\" class=\"k1\"/><text x=\"70\" y=\"44\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"38\" cy=\"104\" r=\"9\" class=\"fw\"/><circle cx=\"38\" cy=\"104\" r=\"9\" class=\"k1\"/><text x=\"38\" y=\"108\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"102\" cy=\"104\" r=\"9\" class=\"fw\"/><circle cx=\"102\" cy=\"104\" r=\"9\" class=\"k1\"/><text x=\"102\" y=\"108\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"70\" cy=\"80\" r=\"15\" class=\"fo\"/><circle cx=\"70\" cy=\"80\" r=\"15\" class=\"a\"/><text x=\"70\" y=\"84\" text-anchor=\"middle\" class=\"to\">C⁺</text><text x=\"70\" y=\"140\" text-anchor=\"middle\" class=\"ts\">charge on one atom</text><text x=\"70\" y=\"157\" text-anchor=\"middle\" class=\"tr\">less stable</text><line x1=\"215\" y1=\"43\" x2=\"215\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"180.8\" y1=\"107.8\" x2=\"202.5\" y2=\"93.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"249.2\" y1=\"107.8\" x2=\"227.5\" y2=\"93.3\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"215\" cy=\"30\" r=\"13\" class=\"fw\"/><circle cx=\"215\" cy=\"30\" r=\"13\" class=\"k1\"/><text x=\"215\" y=\"34\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"170\" cy=\"115\" r=\"13\" class=\"fw\"/><circle cx=\"170\" cy=\"115\" r=\"13\" class=\"k1\"/><text x=\"170\" y=\"119\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"260\" cy=\"115\" r=\"13\" class=\"fw\"/><circle cx=\"260\" cy=\"115\" r=\"13\" class=\"k1\"/><text x=\"260\" y=\"119\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"215\" cy=\"85\" r=\"15\" class=\"fo\"/><circle cx=\"215\" cy=\"85\" r=\"15\" class=\"a\"/><text x=\"215\" y=\"89\" text-anchor=\"middle\" class=\"to\">C⁺</text><text x=\"215\" y=\"145\" text-anchor=\"middle\" class=\"ts\">charge spread out</text><text x=\"215\" y=\"162\" text-anchor=\"middle\" class=\"tg\">more stable</text><text x=\"150\" y=\"184\" text-anchor=\"middle\" class=\"ts\">orange arrows: alkyl groups push electrons in</text></svg>",
    "cap": "A charge stuck on one atom is less stable than one that neighbours help to spread"
  },
  "critical": [
    {
      "type": "why",
      "q": "The tert-butyl cation, (CH₃)₃C⁺, is much more stable than the methyl cation, CH₃⁺, though both carry a charge of +1 on one carbon. Why?",
      "hint": "Look at what is attached to the positive carbon in each. How many C–H bonds are there on the carbons next to it?",
      "answer": "In (CH₃)₃C⁺ the positive carbon carries three methyl groups. Each pushes electron density towards it (+I effect), and the nine C–H bonds next to the positive carbon can share their σ electrons with its empty p orbital (hyperconjugation). Both effects spread the positive charge over more atoms, which lowers the energy. CH₃⁺ has no alkyl groups and no α-hydrogens, so its charge stays on one carbon.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"70\" y1=\"56\" x2=\"70\" y2=\"39\" class=\"k1\"/><line x1=\"58.6\" y1=\"78.1\" x2=\"42.3\" y2=\"89.8\" class=\"k1\"/><line x1=\"81.4\" y1=\"78.1\" x2=\"97.7\" y2=\"89.8\" class=\"k1\"/><circle cx=\"70\" cy=\"30\" r=\"9\" class=\"fw\"/><circle cx=\"70\" cy=\"30\" r=\"9\" class=\"k1\"/><text x=\"70\" y=\"34\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"35\" cy=\"95\" r=\"9\" class=\"fw\"/><circle cx=\"35\" cy=\"95\" r=\"9\" class=\"k1\"/><text x=\"35\" y=\"99\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"105\" cy=\"95\" r=\"9\" class=\"fw\"/><circle cx=\"105\" cy=\"95\" r=\"9\" class=\"k1\"/><text x=\"105\" y=\"99\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"70\" cy=\"70\" r=\"14\" class=\"fo\"/><circle cx=\"70\" cy=\"70\" r=\"14\" class=\"a\"/><text x=\"70\" y=\"74\" text-anchor=\"middle\" class=\"to\">C⁺</text><text x=\"70\" y=\"135\" text-anchor=\"middle\" class=\"tn\">CH₃⁺</text><line x1=\"220\" y1=\"58\" x2=\"220\" y2=\"39\" class=\"k1\"/><line x1=\"208.8\" y1=\"80.4\" x2=\"188.8\" y2=\"95.4\" class=\"k1\"/><line x1=\"231.2\" y1=\"80.4\" x2=\"251.2\" y2=\"95.4\" class=\"k1\"/><circle cx=\"220\" cy=\"72\" r=\"14\" class=\"fo\"/><circle cx=\"220\" cy=\"72\" r=\"14\" class=\"a\"/><text x=\"220\" y=\"76\" text-anchor=\"middle\" class=\"to\">C⁺</text><circle cx=\"220\" cy=\"28\" r=\"13\" class=\"fw\"/><circle cx=\"220\" cy=\"28\" r=\"13\" class=\"k1\"/><text x=\"220\" y=\"32\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"180\" cy=\"102\" r=\"13\" class=\"fw\"/><circle cx=\"180\" cy=\"102\" r=\"13\" class=\"k1\"/><text x=\"180\" y=\"106\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"260\" cy=\"102\" r=\"13\" class=\"fw\"/><circle cx=\"260\" cy=\"102\" r=\"13\" class=\"k1\"/><text x=\"260\" y=\"106\" text-anchor=\"middle\" class=\"ts\">CH₃</text><text x=\"220\" y=\"140\" text-anchor=\"middle\" class=\"tn\">(CH₃)₃C⁺</text></svg>",
      "cap": "Same charge, different neighbours"
    },
    {
      "type": "predict",
      "q": "Predict the order of acid strength of CH₃COOH, ClCH₂COOH and FCH₂COOH. (This ordering is a JEE favourite.)",
      "hint": "Compare the three anions left after each acid loses H⁺. Which group pulls electron density away from the COO⁻ group most strongly?",
      "answer": "FCH₂COOH > ClCH₂COOH > CH₃COOH. An acid is stronger when its anion is more stable. F and Cl pull electrons through the σ bonds (−I effect) and spread the negative charge of the carboxylate ion; F is more electronegative than Cl, so it does this better. Acetic acid has no such group, so its anion is the least stable and it is the weakest acid.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"53\" y1=\"70\" x2=\"83\" y2=\"70\" class=\"k1\"/><line x1=\"117\" y1=\"70\" x2=\"147\" y2=\"70\" class=\"k1\"/><line x1=\"173\" y1=\"70\" x2=\"207\" y2=\"70\" class=\"k1\"/><line x1=\"156\" y1=\"39\" x2=\"156\" y2=\"57\" class=\"k1\"/><line x1=\"164\" y1=\"39\" x2=\"164\" y2=\"57\" class=\"k1\"/><circle cx=\"40\" cy=\"70\" r=\"13\" class=\"fo\"/><circle cx=\"40\" cy=\"70\" r=\"13\" class=\"a\"/><text x=\"40\" y=\"74\" text-anchor=\"middle\" class=\"to\">X</text><circle cx=\"100\" cy=\"70\" r=\"17\" class=\"fw\"/><circle cx=\"100\" cy=\"70\" r=\"17\" class=\"k1\"/><text x=\"100\" y=\"74\" text-anchor=\"middle\" class=\"tn\">CH₂</text><circle cx=\"160\" cy=\"70\" r=\"13\" class=\"fw\"/><circle cx=\"160\" cy=\"70\" r=\"13\" class=\"k1\"/><text x=\"160\" y=\"74\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"160\" cy=\"26\" r=\"13\" class=\"fw\"/><circle cx=\"160\" cy=\"26\" r=\"13\" class=\"k1\"/><text x=\"160\" y=\"30\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"222\" cy=\"70\" r=\"15\" class=\"fn\"/><circle cx=\"222\" cy=\"70\" r=\"15\" class=\"k\"/><text x=\"222\" y=\"74\" text-anchor=\"middle\" class=\"tn\">O⁻</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"ts\">X = H, Cl or F (EN 2.1, 3.0, 4.0)</text></svg>",
      "cap": "The anion left behind: X–CH₂–COO⁻"
    },
    {
      "type": "flaw",
      "q": "A student names CH₃–CH(C₂H₅)–CH₂–CH₃ as 2-ethylbutane. Find the flaw and give the correct name.",
      "hint": "Draw the ethyl group out in full. Is the chain you chose really the longest one?",
      "answer": "The student chose a four-carbon chain and left an ethyl group on it, but the ethyl group is part of a longer chain. Counting from the end of the ethyl group, through the CH, to the far CH₃ gives five carbons, with a methyl group on C3. The correct name is 3-methylpentane. An ethyl group on C2 (or a methyl on C1) is a sure sign that the chain picked is too short.",
      "fig": "<svg viewBox=\"0 0 300 168\"><line x1=\"55\" y1=\"60\" x2=\"85\" y2=\"60\" class=\"k1\"/><line x1=\"115\" y1=\"60\" x2=\"145\" y2=\"60\" class=\"k1\"/><line x1=\"175\" y1=\"60\" x2=\"205\" y2=\"60\" class=\"k1\"/><line x1=\"100\" y1=\"75\" x2=\"100\" y2=\"90\" class=\"k1\"/><line x1=\"100\" y1=\"120\" x2=\"100\" y2=\"133\" class=\"k1\"/><circle cx=\"40\" cy=\"60\" r=\"15\" class=\"fw\"/><circle cx=\"40\" cy=\"60\" r=\"15\" class=\"k1\"/><text x=\"40\" y=\"64\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"100\" cy=\"60\" r=\"15\" class=\"fw\"/><circle cx=\"100\" cy=\"60\" r=\"15\" class=\"k1\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" class=\"ts\">CH</text><circle cx=\"160\" cy=\"60\" r=\"15\" class=\"fw\"/><circle cx=\"160\" cy=\"60\" r=\"15\" class=\"k1\"/><text x=\"160\" y=\"64\" text-anchor=\"middle\" class=\"ts\">CH₂</text><circle cx=\"220\" cy=\"60\" r=\"15\" class=\"fw\"/><circle cx=\"220\" cy=\"60\" r=\"15\" class=\"k1\"/><text x=\"220\" y=\"64\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"100\" cy=\"105\" r=\"15\" class=\"fw\"/><circle cx=\"100\" cy=\"105\" r=\"15\" class=\"k1\"/><text x=\"100\" y=\"109\" text-anchor=\"middle\" class=\"ts\">CH₂</text><circle cx=\"100\" cy=\"148\" r=\"15\" class=\"fw\"/><circle cx=\"100\" cy=\"148\" r=\"15\" class=\"k1\"/><text x=\"100\" y=\"152\" text-anchor=\"middle\" class=\"ts\">CH₃</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tr\">student: 2-ethylbutane</text><text x=\"200\" y=\"122\" text-anchor=\"middle\" class=\"to\">longest chain?</text></svg>",
      "cap": "The structure drawn out in full"
    },
    {
      "type": "whatif",
      "q": "In Dumas' method the nitrogen is collected over aqueous KOH and its volume is measured at room temperature and pressure. What if a student forgets to subtract the aqueous tension from the atmospheric pressure? Would the percentage of nitrogen come out too high or too low?",
      "hint": "The gas in the tube is not pure nitrogen: what else is in it? Which pressure belongs to the nitrogen alone?",
      "answer": "Too high. The collected gas is nitrogen saturated with water vapour, so the pressure of the nitrogen alone is the atmospheric pressure minus the aqueous tension. Using the full atmospheric pressure treats the water vapour as if it were nitrogen, so the volume at STP, and hence the mass and percentage of nitrogen, come out larger than the true values.",
      "fig": "<svg viewBox=\"0 0 300 180\"><path d=\"M120 70 V150 H150 V70 Z\" class=\"fn\"/><path d=\"M120 150 V35 A15 15 0 0 1 150 35 V150\" class=\"k\"/><line x1=\"150\" y1=\"45\" x2=\"156\" y2=\"45\" class=\"k1\"/><line x1=\"150\" y1=\"60\" x2=\"156\" y2=\"60\" class=\"k1\"/><line x1=\"150\" y1=\"75\" x2=\"156\" y2=\"75\" class=\"k1\"/><line x1=\"150\" y1=\"90\" x2=\"156\" y2=\"90\" class=\"k1\"/><text x=\"162\" y=\"50\" text-anchor=\"start\" class=\"tn\">N₂ + water vapour</text><text x=\"162\" y=\"112\" text-anchor=\"start\" class=\"ts\">aqueous KOH</text><text x=\"62\" y=\"60\" text-anchor=\"middle\" class=\"ts\">p(atm)</text><line x1=\"62\" y1=\"66\" x2=\"62\" y2=\"90\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"174\" text-anchor=\"middle\" class=\"ts\">Whose pressure is p(atm)?</text></svg>",
      "cap": "Nitrogen collected over aqueous KOH in Dumas’ method"
    },
    {
      "type": "compare",
      "q": "Compare homolytic and heterolytic fission of a covalent bond: how the electrons go, what is formed, and what conditions favour each.",
      "hint": "In one kind each atom keeps one electron of the pair; in the other one atom keeps both. Which kind needs a polar bond and a polar solvent?",
      "answer": "In homolytic fission each atom keeps one electron, so two free radicals form (Cl–Cl → 2Cl·); it is favoured by heat, UV light or peroxides, in the gas phase or a non-polar solvent, and is shown with half-headed (fish-hook) arrows. In heterolytic fission the more electronegative atom keeps both electrons, so a cation and an anion form ((CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻); it is favoured by a polar bond in a polar solvent, and is shown with a full arrow for the moving pair.",
      "fig": "<svg viewBox=\"0 0 300 168\"><circle cx=\"110\" cy=\"30\" r=\"13\" class=\"fw\"/><circle cx=\"110\" cy=\"30\" r=\"13\" class=\"k1\"/><text x=\"110\" y=\"34\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"190\" cy=\"30\" r=\"15\" class=\"fw\"/><circle cx=\"190\" cy=\"30\" r=\"15\" class=\"k1\"/><text x=\"190\" y=\"34\" text-anchor=\"middle\" class=\"tn\">Br</text><line x1=\"123\" y1=\"30\" x2=\"175\" y2=\"30\" class=\"k1\"/><circle cx=\"146\" cy=\"22\" r=\"2.5\" class=\"ink\"/><circle cx=\"154\" cy=\"22\" r=\"2.5\" class=\"ink\"/><line x1=\"130\" y1=\"46\" x2=\"82\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"170\" y1=\"46\" x2=\"218\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"98\" y=\"66\" text-anchor=\"end\" class=\"ts\">one e⁻ each</text><text x=\"204\" y=\"66\" text-anchor=\"start\" class=\"ts\">both to Br</text><rect x=\"20\" y=\"96\" width=\"120\" height=\"40\" rx=\"8\" class=\"fs\"/><rect x=\"20\" y=\"96\" width=\"120\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"80\" y=\"121\" text-anchor=\"middle\" class=\"to\">? + ?</text><rect x=\"160\" y=\"96\" width=\"120\" height=\"40\" rx=\"8\" class=\"fs\"/><rect x=\"160\" y=\"96\" width=\"120\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"220\" y=\"121\" text-anchor=\"middle\" class=\"to\">? + ?</text><text x=\"80\" y=\"156\" text-anchor=\"middle\" class=\"tn\">homolytic</text><text x=\"220\" y=\"156\" text-anchor=\"middle\" class=\"tn\">heterolytic</text></svg>",
      "cap": "One shared pair, two ways to break it"
    },
    {
      "type": "why",
      "q": "Glycerol boils at about 563 K, but it is purified by distillation under reduced pressure and not by simple distillation. Why?",
      "hint": "What happens to glycerol near its normal boiling point? A liquid boils when its vapour pressure equals the pressure above it.",
      "answer": "Glycerol decomposes at or below its normal boiling point, so heating it to 563 K at atmospheric pressure would destroy part of it. A liquid boils when its vapour pressure equals the outside pressure. If the pressure above the liquid is lowered with a pump, glycerol reaches that lower pressure at a much lower temperature, so it distils without decomposing.",
      "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"40\" y1=\"145\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"145\" x2=\"285\" y2=\"145\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"46\" y=\"12\" text-anchor=\"start\" class=\"ts\">vapour pressure</text><text x=\"285\" y=\"162\" text-anchor=\"end\" class=\"ts\">temperature</text><polyline points=\"50,145 60,144.9 70,144.4 80,143.6 90,142.3 100,140.6 110,138.4 120,135.7 130,132.6 140,128.9 150,124.7 160,120 170,114.7 180,108.9 190,102.5 200,95.5 210,87.9 220,79.8 230,71 240,61.7 250,51.8 260,41.2 270,30\" class=\"k\"/><line x1=\"40\" y1=\"40\" x2=\"270\" y2=\"40\" class=\"m d\"/><text x=\"36\" y=\"44\" text-anchor=\"end\" class=\"ts\">atm</text><line x1=\"40\" y1=\"115\" x2=\"270\" y2=\"115\" class=\"m d\"/><text x=\"36\" y=\"119\" text-anchor=\"end\" class=\"ts\">low</text><circle cx=\"261\" cy=\"40\" r=\"5\" class=\"pos\"/><text x=\"250\" y=\"31\" text-anchor=\"end\" class=\"tr\">decomposes at 563 K</text><circle cx=\"170\" cy=\"115\" r=\"5\" class=\"dot\"/><text x=\"178\" y=\"132\" text-anchor=\"start\" class=\"to\">?</text></svg>",
      "cap": "A liquid boils when its vapour pressure reaches the pressure above it"
    },
    {
      "type": "real",
      "q": "Naphthalene moth balls kept in a cupboard become smaller and smaller over weeks, but they never become wet or melt. What is happening, and how does this help purify naphthalene?",
      "hint": "What is the name for a solid turning straight into vapour? Would a non-volatile impurity do the same?",
      "answer": "Naphthalene sublimes: the solid turns directly into vapour at room temperature, which is why the balls shrink and the cupboard smells of it. To purify it, the impure solid is heated gently; naphthalene sublimes and the vapour condenses back into a pure solid on a cool surface, while non-volatile impurities stay behind. Camphor and benzoic acid are purified the same way."
    },
    {
      "type": "predict",
      "q": "An organic compound contains both nitrogen and sulphur. Its sodium fusion extract (made with only a little sodium) is acidified and FeCl₃ solution is added. Predict the colour you will see.",
      "hint": "When N and S are both present and sodium is not in excess, which single ion can form that contains both of them?",
      "answer": "A blood-red colour. With little sodium, N and S together form sodium thiocyanate (NaSCN) instead of NaCN and Na₂S. Thiocyanate ions give a blood-red colour with Fe³⁺ ions ([Fe(SCN)]²⁺). No Prussian blue appears, because there are no free cyanide ions to form it.",
      "fig": "<svg viewBox=\"0 0 300 160\"><path d=\"M130 80V123A17 17 0 0 0 164 123V80Z\" class=\"fw\"/><path d=\"M130 30V123A17 17 0 0 0 164 123V30\" class=\"k\"/><line x1=\"130\" y1=\"80\" x2=\"164\" y2=\"80\" class=\"m\"/><text x=\"147\" y=\"20\" text-anchor=\"middle\" class=\"tn\">FeCl₃(aq)</text><text x=\"174\" y=\"104\" text-anchor=\"start\" class=\"ts\">N and S extract</text><text x=\"147\" y=\"118\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">What colour?</text></svg>",
      "cap": "The extract of a compound with both N and S, plus FeCl₃"
    }
  ],
  "worked": [
    {
      "title": "Nitrogen by Kjeldahl's method",
      "level": "Board 3 marks · JEE Main",
      "q": "0.250 g of an organic compound is digested with concentrated H₂SO₄ and the ammonia set free is passed into 50.0 mL of 0.100 M H₂SO₄. The acid left over needs 40.0 mL of 0.100 M NaOH for neutralisation. Find the percentage of nitrogen in the compound.",
      "hard": "It is a back titration, so the ammonia is never measured directly, and H₂SO₄ is dibasic: one mole of it neutralises two moles of NH₃. Forgetting that factor of 2 gives a wrong answer that still looks reasonable.",
      "steps": [
        {
          "move": "Read",
          "think": "All the nitrogen of the compound turns into ammonia. The ammonia uses up part of a known amount of acid; the NaOH tells me how much acid was left. So: acid taken minus acid left = acid used by NH₃.",
          "write": "N in compound → NH₃ → used part of the H₂SO₄"
        },
        {
          "move": "Recall",
          "think": "Count in moles of H⁺, so the dibasic acid causes no confusion. Each mole of H₂SO₄ gives 2 mol H⁺; each NaOH and each NH₃ takes 1 mol H⁺.",
          "write": "H⁺ from acid = H⁺ taken by NaOH + H⁺ taken by NH₃"
        },
        {
          "move": "Do",
          "think": "H⁺ taken: 0.100 mol/L × 0.0500 L × 2. H⁺ left, measured by the NaOH: 0.100 × 0.0400.",
          "write": "$n(\\text{H}^+) = 2 \\times 0.100 \\times 0.0500 = 1.00 \\times 10^{-2}$ mol; $n(\\text{NaOH}) = 0.100 \\times 0.0400 = 4.0 \\times 10^{-3}$ mol"
        },
        {
          "move": "Do",
          "think": "The difference is the ammonia, and each NH₃ carries one N atom of mass 14.",
          "write": "$n(\\text{NH}_3) = 6.0 \\times 10^{-3}$ mol; mass of N $= 6.0 \\times 10^{-3} \\times 14 = 0.084$ g; $\\%\\text{N} = \\dfrac{0.084}{0.250} \\times 100 = 33.6\\%$",
          "fig": "<svg viewBox=\"0 0 300 100\"><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"ts\">H⁺ taken: 10.0 × 10⁻³ mol</text><rect x=\"20\" y=\"28\" width=\"104\" height=\"32\" class=\"fn\"/><rect x=\"20\" y=\"28\" width=\"104\" height=\"32\" class=\"k1\"/><text x=\"72\" y=\"49\" text-anchor=\"middle\" class=\"tn\">NaOH 4.0</text><rect x=\"124\" y=\"28\" width=\"156\" height=\"32\" class=\"fo\"/><rect x=\"124\" y=\"28\" width=\"156\" height=\"32\" class=\"a\"/><text x=\"202\" y=\"49\" text-anchor=\"middle\" class=\"to\">NH₃ 6.0</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"ts\">all in units of 10⁻³ mol</text></svg>",
          "cap": "Split the H⁺ of the acid between NaOH and NH₃"
        },
        {
          "move": "Check",
          "think": "Use the formula from the lesson as a second route: $\\%\\text{N} = 1.4 \\times M \\times 2(V - V_1/2)/m$ with $V = 50.0$, $V_1 = 40.0$, $M = 0.100$ and $m = 0.250$. Also, 33.6% is a sensible size: it is below the 46.7% of urea, a compound known for being rich in nitrogen.",
          "write": "$1.4 \\times 0.100 \\times 2(50.0 - 20.0) / 0.250 = 33.6\\%$ ✓"
        }
      ],
      "answer": "The compound contains 33.6% nitrogen.",
      "carry": "In a back titration, find what was used by subtracting what was left from what was taken. Count acids and bases in moles of H⁺ and OH⁻ so a dibasic acid cannot trap you, and follow the element: one N per NH₃.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"fs\"/><rect x=\"4\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"46\" y=\"64\" text-anchor=\"middle\" class=\"tn\">compound</text><text x=\"46\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0.250 g</text><line x1=\"90\" y1=\"68\" x2=\"104\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"97\" y=\"30\" text-anchor=\"middle\" class=\"to\">NH₃</text><rect x=\"106\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"fn\"/><rect x=\"106\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"148\" y=\"58\" text-anchor=\"middle\" class=\"tn\">H₂SO₄</text><text x=\"148\" y=\"74\" text-anchor=\"middle\" class=\"ts\">50.0 mL</text><text x=\"148\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0.100 M</text><line x1=\"192\" y1=\"68\" x2=\"206\" y2=\"68\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"208\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"fn\"/><rect x=\"208\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"250\" y=\"58\" text-anchor=\"middle\" class=\"tn\">NaOH</text><text x=\"250\" y=\"74\" text-anchor=\"middle\" class=\"ts\">40.0 mL</text><text x=\"250\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0.100 M</text><text x=\"46\" y=\"116\" text-anchor=\"middle\" class=\"ts\">all N → NH₃</text><text x=\"148\" y=\"116\" text-anchor=\"middle\" class=\"ts\">NH₃ uses part</text><text x=\"250\" y=\"116\" text-anchor=\"middle\" class=\"ts\">measures the rest</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">acid taken − acid left = acid used by NH₃</text></svg>",
      "cap": "Nitrogen goes to NH₃, which uses up part of a known amount of acid"
    },
    {
      "title": "Ranking carbocations",
      "level": "Board 3 marks · JEE Main",
      "q": "(a) Arrange CH₃⁺, CH₃CH₂⁺, (CH₃)₂CH⁺ and (CH₃)₃C⁺ in order of increasing stability and explain. (b) The benzyl cation C₆H₅CH₂⁺ is a primary carbocation, yet it is much more stable than CH₃CH₂⁺. Why?",
      "hard": "Both parts need a reason, not just an order, and part (b) breaks the simple rule of part (a). You must see which effect is stronger.",
      "steps": [
        {
          "move": "Picture",
          "think": "Draw each cation with its positive carbon in the centre: an sp² carbon with an empty p orbital, joined to H atoms or CH₃ groups.",
          "write": "C⁺ is sp², planar, with an empty p orbital."
        },
        {
          "move": "Recall",
          "think": "Two effects can feed electrons into the empty p orbital: the +I effect of alkyl groups and hyperconjugation from C–H bonds on the neighbouring carbons. More of either means more stable.",
          "write": "Stability rises with the number of alkyl groups and of α-hydrogens."
        },
        {
          "move": "Do",
          "think": "Count α-hydrogens: (CH₃)₃C⁺ has 3 × 3 = 9, (CH₃)₂CH⁺ has 6, CH₃CH₂⁺ has 3 and CH₃⁺ has none. The number of alkyl groups goes 3, 2, 1, 0 in the same order.",
          "write": "α-H: 9, 6, 3, 0, so stability: (CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺",
          "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"150\" y1=\"68\" x2=\"150\" y2=\"47\" class=\"k1\"/><line x1=\"138.1\" y1=\"89.4\" x2=\"117.4\" y2=\"102.2\" class=\"k1\"/><line x1=\"161.9\" y1=\"89.4\" x2=\"182.6\" y2=\"102.2\" class=\"k1\"/><circle cx=\"150\" cy=\"82\" r=\"14\" class=\"fo\"/><circle cx=\"150\" cy=\"82\" r=\"14\" class=\"a\"/><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"to\">C⁺</text><circle cx=\"150\" cy=\"36\" r=\"11\" class=\"fw\"/><circle cx=\"150\" cy=\"36\" r=\"11\" class=\"k1\"/><text x=\"150\" y=\"40\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"108\" cy=\"108\" r=\"11\" class=\"fw\"/><circle cx=\"108\" cy=\"108\" r=\"11\" class=\"k1\"/><text x=\"108\" y=\"112\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"192\" cy=\"108\" r=\"11\" class=\"fw\"/><circle cx=\"192\" cy=\"108\" r=\"11\" class=\"k1\"/><text x=\"192\" y=\"112\" text-anchor=\"middle\" class=\"tn\">C</text><line x1=\"139.5\" y1=\"32.8\" x2=\"130.7\" y2=\"30.1\" class=\"k1\"/><text x=\"124\" y=\"32\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"15\" class=\"k1\"/><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"160.5\" y1=\"32.8\" x2=\"169.3\" y2=\"30.1\" class=\"k1\"/><text x=\"176\" y=\"32\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"97.6\" y1=\"104.3\" x2=\"86.6\" y2=\"100.4\" class=\"k1\"/><text x=\"80\" y=\"102\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"100.6\" y1=\"116.1\" x2=\"92.7\" y2=\"124.8\" class=\"k1\"/><text x=\"88\" y=\"134\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"111\" y1=\"118.6\" x2=\"114.1\" y2=\"129.3\" class=\"k1\"/><text x=\"116\" y=\"140\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"202.4\" y1=\"104.3\" x2=\"213.4\" y2=\"100.4\" class=\"k1\"/><text x=\"220\" y=\"102\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"199.4\" y1=\"116.1\" x2=\"207.3\" y2=\"124.8\" class=\"k1\"/><text x=\"212\" y=\"134\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"189\" y1=\"118.6\" x2=\"185.9\" y2=\"129.3\" class=\"k1\"/><text x=\"184\" y=\"140\" text-anchor=\"middle\" class=\"to\">H</text><text x=\"258\" y=\"60\" text-anchor=\"middle\" class=\"tg\">9 α-H</text><text x=\"258\" y=\"76\" text-anchor=\"middle\" class=\"ts\">(CH₃)₃C⁺</text></svg>",
          "cap": "Nine C–H bonds sit next to the positive carbon"
        },
        {
          "move": "Reason",
          "think": "Part (b): in C₆H₅CH₂⁺ the empty p orbital lines up with the π system of the ring. The positive charge can move by resonance onto the two ortho carbons and the para carbon. Resonance spreads the charge over four carbons, which beats the three α-H of the ethyl cation.",
          "write": "Benzyl cation: charge delocalised over CH₂ and the ortho and para carbons by resonance.",
          "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"154,75 137,104.4 103,104.4 86,75 103,45.6 137,45.6\" class=\"fw\"/><polygon points=\"154,75 137,104.4 103,104.4 86,75 103,45.6 137,45.6\" class=\"k\"/><circle cx=\"120\" cy=\"75\" r=\"19.7\" class=\"k1\"/><line x1=\"154\" y1=\"75\" x2=\"182\" y2=\"75\" class=\"k\"/><text x=\"200\" y=\"79\" text-anchor=\"middle\" class=\"tn\">CH₂</text><text x=\"198\" y=\"60\" text-anchor=\"middle\" class=\"to\">δ+</text><text x=\"148\" y=\"38\" text-anchor=\"middle\" class=\"to\">δ+</text><text x=\"148\" y=\"124\" text-anchor=\"middle\" class=\"to\">δ+</text><text x=\"74\" y=\"79\" text-anchor=\"middle\" class=\"to\">δ+</text><circle cx=\"137\" cy=\"45.6\" r=\"3.5\" class=\"dot\"/><circle cx=\"137\" cy=\"104.4\" r=\"3.5\" class=\"dot\"/><circle cx=\"86\" cy=\"75\" r=\"3.5\" class=\"dot\"/><circle cx=\"182\" cy=\"75\" r=\"3.5\" class=\"dot\"/><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"tg\">four carbons share the charge</text></svg>",
          "cap": "Resonance shares the + charge with the ortho and para carbons"
        },
        {
          "move": "Check",
          "think": "Does the trend make sense from the other side? Carbanions should show the opposite order, because alkyl groups push electrons onto a centre that already has too many. The lesson says exactly that: carbanion stability runs the other way, so CH₃⁻ is the most stable simple carbanion.",
          "write": "Cations: 3° > 2° > 1° > methyl; carbanions: the reverse ✓"
        }
      ],
      "answer": "(a) Increasing stability: CH₃⁺, CH₃CH₂⁺, (CH₃)₂CH⁺, (CH₃)₃C⁺, that is, (CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺. Stability rises with the number of alkyl groups (+I) and α-hydrogens (0, 3, 6, 9) that feed electrons to the positive carbon by hyperconjugation. (b) In the benzyl cation the positive charge is delocalised by resonance over the CH₂ carbon and the ortho and para ring carbons, a bigger spread than the ethyl cation can get from three α-hydrogens.",
      "carry": "To rank charged intermediates, ask how far the charge can spread: resonance first, then hyperconjugation (count α-H), then the inductive effect. Cations and anions follow opposite trends with alkyl groups.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"4\" y=\"18\" width=\"50\" height=\"34\" rx=\"6\" class=\"fs\"/><rect x=\"4\" y=\"18\" width=\"50\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"29\" y=\"40\" text-anchor=\"middle\" class=\"tn\">CH₃⁺</text><rect x=\"60\" y=\"18\" width=\"74\" height=\"34\" rx=\"6\" class=\"fs\"/><rect x=\"60\" y=\"18\" width=\"74\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" class=\"tn\">CH₃CH₂⁺</text><rect x=\"140\" y=\"18\" width=\"84\" height=\"34\" rx=\"6\" class=\"fs\"/><rect x=\"140\" y=\"18\" width=\"84\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"182\" y=\"40\" text-anchor=\"middle\" class=\"tn\">(CH₃)₂CH⁺</text><rect x=\"230\" y=\"18\" width=\"66\" height=\"34\" rx=\"6\" class=\"fs\"/><rect x=\"230\" y=\"18\" width=\"66\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"263\" y=\"40\" text-anchor=\"middle\" class=\"tn\">(CH₃)₃C⁺</text><polygon points=\"138,112 124,136.2 96,136.2 82,112 96,87.8 124,87.8\" class=\"fw\"/><polygon points=\"138,112 124,136.2 96,136.2 82,112 96,87.8 124,87.8\" class=\"k\"/><circle cx=\"110\" cy=\"112\" r=\"16.2\" class=\"k1\"/><line x1=\"138\" y1=\"112\" x2=\"160\" y2=\"112\" class=\"k\"/><text x=\"178\" y=\"116\" text-anchor=\"middle\" class=\"to\">CH₂⁺</text><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"ts\">C₆H₅CH₂⁺, a primary cation</text></svg>",
      "cap": "Four alkyl carbocations and the benzyl cation"
    },
    {
      "title": "Naming a compound with three features",
      "level": "Board 3 marks · JEE Main",
      "q": "Give the IUPAC name of CH₂=CH–CH(OH)–CH₂–COOH.",
      "hard": "Three features compete for the lowest locant: a carboxylic acid, an alcohol and a double bond. Numbering from the left end, which looks natural, gives the wrong name.",
      "steps": [
        {
          "move": "Read",
          "think": "Groups present: –COOH, –OH and C=C. In the priority order, –COOH beats –OH, and both beat a double bond. So the compound is named as an acid: suffix -oic acid.",
          "write": "Principal group: –COOH (suffix -oic acid). OH becomes the prefix hydroxy."
        },
        {
          "move": "Picture",
          "think": "Draw the chain and count its carbons: CH₂, CH, CH(OH), CH₂ and the COOH carbon make five. The chain contains the principal group and the double bond, so it is the parent chain.",
          "write": "Five carbons: pent-"
        },
        {
          "move": "Plan",
          "think": "The –COOH carbon is always C1, so the numbering starts from the right. That fixes everything: CH₂ is C2, CH(OH) is C3, and the double bond is between C4 and C5.",
          "write": "C1 = COOH, C2 = CH₂, C3 = CH(OH), C4 = CH, C5 = CH₂",
          "fig": "<svg viewBox=\"0 0 300 132\"><polyline points=\"40,80 72,60 104,80 136,60 168,80\" class=\"k\"/><path d=\"M44.5 72.5 L68 58\" class=\"k\"/><line x1=\"104\" y1=\"80\" x2=\"104\" y2=\"104\" class=\"k\"/><text x=\"104\" y=\"120\" text-anchor=\"middle\" class=\"tn\">OH</text><line x1=\"164\" y1=\"80\" x2=\"164\" y2=\"104\" class=\"k\"/><line x1=\"172\" y1=\"80\" x2=\"172\" y2=\"104\" class=\"k\"/><text x=\"168\" y=\"120\" text-anchor=\"middle\" class=\"tn\">O</text><line x1=\"168\" y1=\"80\" x2=\"196\" y2=\"62\" class=\"k\"/><text x=\"212\" y=\"62\" text-anchor=\"middle\" class=\"tn\">OH</text><text x=\"40\" y=\"100\" text-anchor=\"middle\" class=\"to\">5</text><text x=\"72\" y=\"46\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"90\" y=\"96\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"136\" y=\"46\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"184\" y=\"96\" text-anchor=\"middle\" class=\"to\">1</text><text x=\"285\" y=\"30\" text-anchor=\"end\" class=\"tg\">COOH carbon = C1</text></svg>",
          "cap": "Number from the COOH carbon"
        },
        {
          "move": "Do",
          "think": "Assemble: prefix with its locant, word root, the double bond with its lower locant (4), then the suffix.",
          "write": "3-hydroxypent-4-enoic acid"
        },
        {
          "move": "Check",
          "think": "If I had numbered from the left, the double bond would get 1 but the acid would be C5, and the acid must be C1. Formula check: C₅H₈O₃ on both the structure and the name.",
          "write": "Principal group at C1 ✓, five carbons ✓, ene at 4 ✓"
        }
      ],
      "answer": "3-Hydroxypent-4-enoic acid.",
      "carry": "Settle the principal group first: it decides the suffix, the chain and where numbering starts. Multiple bonds come next for low locants, then the prefixes in alphabetical order.",
      "fig": "<svg viewBox=\"0 0 300 132\"><polyline points=\"40,80 72,60 104,80 136,60 168,80\" class=\"k\"/><path d=\"M44.5 72.5 L68 58\" class=\"k\"/><line x1=\"104\" y1=\"80\" x2=\"104\" y2=\"104\" class=\"k\"/><text x=\"104\" y=\"120\" text-anchor=\"middle\" class=\"tn\">OH</text><line x1=\"164\" y1=\"80\" x2=\"164\" y2=\"104\" class=\"k\"/><line x1=\"172\" y1=\"80\" x2=\"172\" y2=\"104\" class=\"k\"/><text x=\"168\" y=\"120\" text-anchor=\"middle\" class=\"tn\">O</text><line x1=\"168\" y1=\"80\" x2=\"196\" y2=\"62\" class=\"k\"/><text x=\"212\" y=\"62\" text-anchor=\"middle\" class=\"tn\">OH</text><text x=\"270\" y=\"90\" text-anchor=\"end\" class=\"to\">name?</text></svg>",
      "cap": "CH₂=CH–CH(OH)–CH₂–COOH as a bond-line formula"
    }
  ],
  "stuck": [
    {
      "move": "Draw every carbon",
      "how": "Expand the formula until every carbon shows four bonds. A condensed formula hides branches; a full drawing shows them.",
      "eg": "(CH₃)₃CCH₂CH(CH₃)₂ drawn in full shows a five-carbon chain with methyls on C2, C2 and C4: 2,2,4-trimethylpentane.",
      "fig": "<svg viewBox=\"0 0 300 150\"><polyline points=\"40,75 95,75 150,75 205,75 260,75\" class=\"a\"/><line x1=\"95\" y1=\"75\" x2=\"95\" y2=\"30\" class=\"k1\"/><line x1=\"95\" y1=\"75\" x2=\"95\" y2=\"120\" class=\"k1\"/><line x1=\"205\" y1=\"75\" x2=\"205\" y2=\"30\" class=\"k1\"/><circle cx=\"40\" cy=\"75\" r=\"10\" class=\"fo\"/><circle cx=\"40\" cy=\"75\" r=\"10\" class=\"a\"/><text x=\"40\" y=\"79\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"95\" cy=\"75\" r=\"10\" class=\"fo\"/><circle cx=\"95\" cy=\"75\" r=\"10\" class=\"a\"/><text x=\"95\" y=\"79\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"150\" cy=\"75\" r=\"10\" class=\"fo\"/><circle cx=\"150\" cy=\"75\" r=\"10\" class=\"a\"/><text x=\"150\" y=\"79\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"205\" cy=\"75\" r=\"10\" class=\"fo\"/><circle cx=\"205\" cy=\"75\" r=\"10\" class=\"a\"/><text x=\"205\" y=\"79\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"260\" cy=\"75\" r=\"10\" class=\"fo\"/><circle cx=\"260\" cy=\"75\" r=\"10\" class=\"a\"/><text x=\"260\" y=\"79\" text-anchor=\"middle\" class=\"to\">C</text><circle cx=\"95\" cy=\"30\" r=\"10\" class=\"fw\"/><circle cx=\"95\" cy=\"30\" r=\"10\" class=\"k1\"/><text x=\"95\" y=\"34\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"95\" cy=\"120\" r=\"10\" class=\"fw\"/><circle cx=\"95\" cy=\"120\" r=\"10\" class=\"k1\"/><text x=\"95\" y=\"124\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"205\" cy=\"30\" r=\"10\" class=\"fw\"/><circle cx=\"205\" cy=\"30\" r=\"10\" class=\"k1\"/><text x=\"205\" y=\"34\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"40\" y=\"96\" text-anchor=\"middle\" class=\"to\">1</text><text x=\"112\" y=\"96\" text-anchor=\"middle\" class=\"to\">2</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"to\">3</text><text x=\"205\" y=\"96\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"260\" y=\"96\" text-anchor=\"middle\" class=\"to\">5</text><text x=\"150\" y=\"145\" text-anchor=\"middle\" class=\"tg\">2,2,4-trimethylpentane</text></svg>",
      "cap": "Draw every carbon, then trace the longest chain"
    },
    {
      "move": "Count the α-hydrogens",
      "how": "When two cations, radicals or alkenes look alike, count the C–H bonds on the carbons next to the key carbon. More α-H means more hyperconjugation and more stability.",
      "eg": "(CH₃)₂CH⁺ has 6 α-H and CH₃CH₂⁺ has 3, so the isopropyl cation is the more stable.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"138\" y1=\"67.2\" x2=\"109.4\" y2=\"84.3\" class=\"k1\"/><line x1=\"162\" y1=\"67.2\" x2=\"190.6\" y2=\"84.3\" class=\"k1\"/><circle cx=\"150\" cy=\"60\" r=\"14\" class=\"fo\"/><circle cx=\"150\" cy=\"60\" r=\"14\" class=\"a\"/><text x=\"150\" y=\"64\" text-anchor=\"middle\" class=\"to\">C⁺</text><line x1=\"150\" y1=\"46\" x2=\"150\" y2=\"33\" class=\"k1\"/><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"ts\">H</text><circle cx=\"100\" cy=\"90\" r=\"11\" class=\"fw\"/><circle cx=\"100\" cy=\"90\" r=\"11\" class=\"k1\"/><text x=\"100\" y=\"94\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"200\" cy=\"90\" r=\"11\" class=\"fw\"/><circle cx=\"200\" cy=\"90\" r=\"11\" class=\"k1\"/><text x=\"200\" y=\"94\" text-anchor=\"middle\" class=\"tn\">C</text><line x1=\"90\" y1=\"85.3\" x2=\"76.3\" y2=\"79\" class=\"k1\"/><text x=\"70\" y=\"80\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"93.6\" y1=\"99\" x2=\"84.1\" y2=\"112.3\" class=\"k1\"/><text x=\"80\" y=\"122\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"103.9\" y1=\"100.3\" x2=\"109.5\" y2=\"115.4\" class=\"k1\"/><text x=\"112\" y=\"126\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"210\" y1=\"85.3\" x2=\"223.7\" y2=\"79\" class=\"k1\"/><text x=\"230\" y=\"80\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"206.4\" y1=\"99\" x2=\"215.9\" y2=\"112.3\" class=\"k1\"/><text x=\"220\" y=\"122\" text-anchor=\"middle\" class=\"to\">H</text><line x1=\"196.1\" y1=\"100.3\" x2=\"190.5\" y2=\"115.4\" class=\"k1\"/><text x=\"188\" y=\"126\" text-anchor=\"middle\" class=\"to\">H</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"tg\">count the orange H: 6</text></svg>",
      "cap": "The isopropyl cation has six α-hydrogens"
    },
    {
      "move": "Follow the element",
      "how": "In quantitative analysis, no atom of the element is lost. Find what fraction of the weighed product is that element, and the rest is arithmetic.",
      "eg": "In the Carius method all the sulphur ends up in BaSO₄, which is 32/233 sulphur by mass.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"30\" width=\"110\" height=\"50\" rx=\"8\" class=\"fs\"/><rect x=\"10\" y=\"30\" width=\"110\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"65\" y=\"52\" text-anchor=\"middle\" class=\"tn\">compound</text><text x=\"65\" y=\"70\" text-anchor=\"middle\" class=\"ts\">S somewhere</text><line x1=\"124\" y1=\"55\" x2=\"166\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"45\" text-anchor=\"middle\" class=\"to\">Carius</text><rect x=\"170\" y=\"30\" width=\"120\" height=\"50\" rx=\"8\" class=\"fg\"/><rect x=\"170\" y=\"30\" width=\"120\" height=\"50\" rx=\"8\" class=\"g\"/><text x=\"230\" y=\"52\" text-anchor=\"middle\" class=\"tn\">BaSO₄</text><text x=\"230\" y=\"70\" text-anchor=\"middle\" class=\"ts\">S is 32/233 of it</text><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"ts\">no sulphur is lost on the way</text></svg>",
      "cap": "Every sulphur atom ends up in the BaSO₄"
    },
    {
      "move": "Try an extreme case",
      "how": "Push one feature to its limit: many groups, or a group very far away. The trend must still make sense there.",
      "eg": "Cl₃CCOOH, with three −I groups, is a very strong acid; in ClCH₂CH₂CH₂COOH the Cl is so far from COOH that the acid is almost as weak as butanoic acid.",
      "fig": "<svg viewBox=\"0 0 300 140\"><text x=\"20\" y=\"44\" text-anchor=\"start\" class=\"tn\">Cl₃C–COOH</text><text x=\"150\" y=\"44\" text-anchor=\"start\" class=\"tg\">very strong acid</text><text x=\"20\" y=\"94\" text-anchor=\"start\" class=\"tn\">Cl–CH₂CH₂CH₂–COOH</text><path d=\"M22 106H152 M22 102v8 M152 102v8\" class=\"m\"/><text x=\"87\" y=\"124\" text-anchor=\"middle\" class=\"ts\">far away</text><text x=\"200\" y=\"90\" text-anchor=\"start\" class=\"ts\">almost like</text><text x=\"200\" y=\"106\" text-anchor=\"start\" class=\"ts\">butanoic acid</text></svg>",
      "cap": "Many −I groups, or one group very far away"
    },
    {
      "move": "Borrow the carbocation pattern",
      "how": "Every stability question has the same answer pattern: the more the charge or odd electron is spread, the more stable the species. Borrow it for acids and bases too.",
      "eg": "Phenol is a stronger acid than ethanol because the phenoxide ion spreads its negative charge into the ring by resonance, just as the benzyl cation spreads its positive charge.",
      "fig": "<svg viewBox=\"0 0 300 160\"><polygon points=\"137.7,104 110,120 82.3,104 82.3,72 110,56 137.7,72\" class=\"fw\"/><polygon points=\"137.7,104 110,120 82.3,104 82.3,72 110,56 137.7,72\" class=\"k\"/><circle cx=\"110\" cy=\"88\" r=\"18.6\" class=\"k1\"/><line x1=\"110\" y1=\"56\" x2=\"110\" y2=\"37\" class=\"k\"/><circle cx=\"110\" cy=\"24\" r=\"13\" class=\"fn\"/><circle cx=\"110\" cy=\"24\" r=\"13\" class=\"k\"/><text x=\"110\" y=\"28\" text-anchor=\"middle\" class=\"tn\">O⁻</text><circle cx=\"82.3\" cy=\"72\" r=\"3.5\" class=\"dot\"/><circle cx=\"137.7\" cy=\"72\" r=\"3.5\" class=\"dot\"/><circle cx=\"110\" cy=\"120\" r=\"3.5\" class=\"dot\"/><text x=\"76\" y=\"66\" text-anchor=\"end\" class=\"tn\">δ−</text><text x=\"144\" y=\"66\" text-anchor=\"start\" class=\"tn\">δ−</text><text x=\"110\" y=\"140\" text-anchor=\"middle\" class=\"tn\">δ−</text><text x=\"232\" y=\"80\" text-anchor=\"middle\" class=\"ts\">spread out:</text><text x=\"232\" y=\"96\" text-anchor=\"middle\" class=\"tg\">more stable</text></svg>",
      "cap": "The phenoxide ion spreads its negative charge into the ring"
    },
    {
      "move": "Work backwards from the observation",
      "how": "In a test question, start from the colour or precipitate you are told about and ask which ion must have caused it.",
      "eg": "A blood-red colour with FeCl₃ in a sodium fusion extract means SCN⁻, so the compound contains both N and S.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"8\" y=\"36\" width=\"86\" height=\"44\" rx=\"8\" class=\"fo\"/><rect x=\"8\" y=\"36\" width=\"86\" height=\"44\" rx=\"8\" class=\"a\"/><text x=\"51\" y=\"55\" text-anchor=\"middle\" class=\"tr\">blood red</text><text x=\"51\" y=\"71\" text-anchor=\"middle\" class=\"ts\">with FeCl₃</text><line x1=\"96\" y1=\"58\" x2=\"118\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"120\" y=\"36\" width=\"70\" height=\"44\" rx=\"8\" class=\"fn\"/><rect x=\"120\" y=\"36\" width=\"70\" height=\"44\" rx=\"8\" class=\"k1\"/><text x=\"155\" y=\"63\" text-anchor=\"middle\" class=\"tn\">SCN⁻</text><line x1=\"192\" y1=\"58\" x2=\"212\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"214\" y=\"36\" width=\"80\" height=\"44\" rx=\"8\" class=\"fg\"/><rect x=\"214\" y=\"36\" width=\"80\" height=\"44\" rx=\"8\" class=\"g\"/><text x=\"254\" y=\"55\" text-anchor=\"middle\" class=\"tg\">N and S</text><text x=\"254\" y=\"71\" text-anchor=\"middle\" class=\"ts\">present</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">from the colour back to the elements</text></svg>",
      "cap": "Start from what you see and ask what caused it"
    }
  ],
  "checks": [
    "Every carbon in your structure has exactly four bonds; in a bond-line formula each corner and line end carries enough H to make four.",
    "In a name, the principal group gets the lowest locant, locants are compared at the first point of difference, and prefixes are in alphabetical order (ignore di-, tri-).",
    "In analysis, use the molar mass of the compound you weighed (AgCl 143.5, AgBr 188, BaSO₄ 233), and the percentages, with oxygen by difference, must add up to 100.",
    "An R_f value is always between 0 and 1: a spot can never run past the solvent front."
  ],
  "life": {
    "examples": [
      {
        "title": "Chromatography and the R_f value",
        "q": "In paper chromatography the solvent front moves 12.0 cm from the base line and a coloured spot moves 3.0 cm. Find the $R_f$ value of the spot. Would a dye held more strongly by the paper have a larger or a smaller $R_f$?",
        "life": "Put a dot of water-based black sketch-pen ink near the bottom of a strip of filter paper and dip the end in water. As the water climbs, the black dot separates into bands of different colours.",
        "solve": "The real thing says the dyes in one ink travel different distances with the same water, so each dye has its own fraction of the solvent’s distance. Prove it: $R_f = \\dfrac{\\text{distance moved by the spot}}{\\text{distance moved by the solvent front}} = \\dfrac{3.0}{12.0} = 0.25$. A dye held more strongly by the paper (the stationary phase) moves less, so its $R_f$ is smaller.",
        "cap": "Spot and solvent front, both measured from the base line",
        "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"110\" y=\"15\" width=\"60\" height=\"160\" class=\"fw\"/><rect x=\"110\" y=\"15\" width=\"60\" height=\"160\" class=\"k1\"/><rect x=\"100\" y=\"165\" width=\"80\" height=\"14\" class=\"fn\"/><rect x=\"100\" y=\"165\" width=\"80\" height=\"14\" class=\"k1\"/><line x1=\"110\" y1=\"40\" x2=\"170\" y2=\"40\" class=\"k1 d\"/><line x1=\"110\" y1=\"160\" x2=\"170\" y2=\"160\" class=\"m d\"/><circle cx=\"140\" cy=\"160\" r=\"4\" class=\"m\"/><circle cx=\"140\" cy=\"130\" r=\"6\" class=\"dot\"/><text x=\"102\" y=\"44\" text-anchor=\"end\" class=\"ts\">solvent front</text><text x=\"102\" y=\"164\" text-anchor=\"end\" class=\"ts\">base line</text><text x=\"102\" y=\"134\" text-anchor=\"end\" class=\"to\">spot</text><path d=\"M182 160V130 M178 160h8 M178 130h8\" class=\"a\"/><text x=\"188\" y=\"149\" text-anchor=\"start\" class=\"to\">3.0 cm</text><path d=\"M270 160V40 M266 160h8 M266 40h8\" class=\"k1\"/><text x=\"264\" y=\"100\" text-anchor=\"end\" class=\"tn\">12.0 cm</text></svg>"
      },
      {
        "title": "Steam distillation",
        "q": "Aniline boils at 457 K and does not mix with water. Explain why it distils over with steam at a temperature below 373 K.",
        "life": "Eucalyptus oil, lemongrass oil and rose oil are taken from leaves, grass and petals by passing steam through them. The oil comes over with the steam and separates from the water when it cools.",
        "solve": "The real thing says the oil comes over with steam, far below its own boiling point. Prove it: the oil and water do not mix, so each gives its own vapour pressure, and the mixture boils when $p_{\\text{water}} + p_{\\text{oil}} = p_{\\text{atm}}$. The oil’s vapour pressure adds to that of water, so the total reaches atmospheric pressure before water alone would: the mixture boils below 373 K. Aniline behaves the same way and distils without decomposing.",
        "cap": "Steam carries the oil over; the two layers separate in the receiver",
        "fig": "<svg viewBox=\"0 0 300 172\"><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">p(water) + p(oil) = p(atm)</text><text x=\"150\" y=\"38\" text-anchor=\"middle\" class=\"tg\">boils below 373 K</text><circle cx=\"45\" cy=\"112\" r=\"24\" class=\"fn\"/><circle cx=\"45\" cy=\"112\" r=\"24\" class=\"k\"/><text x=\"45\" y=\"152\" text-anchor=\"middle\" class=\"ts\">water</text><circle cx=\"130\" cy=\"112\" r=\"28\" class=\"fs\"/><circle cx=\"130\" cy=\"112\" r=\"28\" class=\"k\"/><text x=\"130\" y=\"156\" text-anchor=\"middle\" class=\"ts\">leaves + steam</text><path d=\"M45 88 V66 H122 V86\" class=\"k1\"/><path d=\"M150 92 L238 124 M155 82 L243 114\" class=\"k1\"/><rect x=\"236\" y=\"132\" width=\"46\" height=\"12\" class=\"fo\"/><rect x=\"236\" y=\"132\" width=\"46\" height=\"12\" class=\"m\"/><rect x=\"236\" y=\"144\" width=\"46\" height=\"22\" class=\"fn\"/><rect x=\"236\" y=\"144\" width=\"46\" height=\"22\" class=\"m\"/><path d=\"M232 128 h4 v38 h46 v-38 h4\" class=\"k\"/><text x=\"228\" y=\"141\" text-anchor=\"end\" class=\"to\">oil</text><text x=\"228\" y=\"160\" text-anchor=\"end\" class=\"ts\">water</text></svg>"
      },
      {
        "title": "Purifying a solid by crystallisation",
        "q": "A solid organic compound contains a little sand and a coloured impurity. How can it be purified by crystallisation?",
        "life": "Raw cane sugar is brownish. In a refinery it is dissolved in hot water, the colour is removed with activated carbon, and white sugar is crystallised from the clear syrup.",
        "solve": "The real thing says: dissolve hot, take out the colour with carbon, then let crystals grow. Do the same: dissolve the compound in the least amount of hot solvent, add a little activated charcoal to adsorb the coloured impurity, and filter while hot (sand and charcoal stay on the paper). Cool the filtrate: the compound is less soluble when cold, so pure crystals form, while the small amount of soluble impurity stays in the solution. Filter and dry the crystals.",
        "cap": "Dissolve hot, decolourise, filter hot, cool to crystallise",
        "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"6\" y=\"40\" width=\"90\" height=\"56\" rx=\"8\" class=\"fs\"/><rect x=\"6\" y=\"40\" width=\"90\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"51\" y=\"62\" text-anchor=\"middle\" class=\"tn\">dissolve</text><text x=\"51\" y=\"80\" text-anchor=\"middle\" class=\"ts\">hot, + charcoal</text><line x1=\"98\" y1=\"68\" x2=\"106\" y2=\"68\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"108\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"fn\"/><rect x=\"108\" y=\"40\" width=\"84\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"62\" text-anchor=\"middle\" class=\"tn\">filter hot</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"ts\">clear filtrate</text><line x1=\"194\" y1=\"68\" x2=\"202\" y2=\"68\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"204\" y=\"40\" width=\"90\" height=\"56\" rx=\"8\" class=\"fg\"/><rect x=\"204\" y=\"40\" width=\"90\" height=\"56\" rx=\"8\" class=\"g\"/><text x=\"249\" y=\"62\" text-anchor=\"middle\" class=\"tn\">cool</text><text x=\"249\" y=\"80\" text-anchor=\"middle\" class=\"ts\">pure crystals</text><text x=\"51\" y=\"114\" text-anchor=\"middle\" class=\"ts\">adsorbs colour</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"ts\">sand stays behind</text><text x=\"249\" y=\"114\" text-anchor=\"middle\" class=\"ts\">filter and dry</text></svg>"
      }
    ]
  }
};
