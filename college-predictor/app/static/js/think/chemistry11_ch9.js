/* Chemistry Studio (Class 11), Chapter 9 Hydrocarbons: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry11",
  "id": "ch9",
  "model": {
    "name": "Classify, find the electrons, pick the stable intermediate",
    "idea": "What a hydrocarbon does depends on where its electrons are. Classify it, find the reactive electrons, name the species the reagent makes, choose the most stable intermediate, and the product follows.",
    "steps": [
      {
        "k": "Classify it",
        "ask": "Only single bonds, a double or triple bond, or a benzene ring?",
        "tip": "Alkanes do free radical substitution; alkenes and alkynes do electrophilic addition; benzene does electrophilic substitution, keeping its ring."
      },
      {
        "k": "Find the electrons",
        "ask": "Where is the electron-rich site: a π bond, the ring's π cloud, or an acidic ≡C–H?",
        "tip": "A π bond is weaker and more exposed than a σ bond, so it is where electrophiles attack."
      },
      {
        "k": "Name the attacker",
        "ask": "What does this reagent make under these conditions: an electrophile or a free radical?",
        "tip": "Light, heat or a peroxide make free radicals. An acid, or a Lewis acid such as anhydrous AlCl₃, makes an electrophile (H⁺, NO₂⁺, Cl⁺, R⁺)."
      },
      {
        "k": "Pick the stable intermediate",
        "ask": "Of the carbocations, radicals or arenium ions that could form, which is the most stable?",
        "tip": "3° > 2° > 1° for cations and radicals. On a ring, the group already present decides: ortho/para or meta."
      },
      {
        "k": "Write and check the product",
        "ask": "Do the atoms balance, and does the product fit its general formula?",
        "tip": "Addition keeps every atom of both reactants; substitution swaps one atom for another. Name the product to be sure it is the one you meant."
      }
    ],
    "cues": [
      [
        "HX adds to an unsymmetrical alkene",
        "the H goes where it gives the more stable carbocation (Markovnikov); with HBr and a peroxide only, Br goes to the carbon with more H"
      ],
      [
        "ozonolysis gives these carbonyl compounds",
        "work backwards: remove the two O atoms and join those carbons with a double bond"
      ],
      [
        "how many monochloro products?",
        "count the different kinds of H, using the symmetry of the molecule"
      ],
      [
        "is this ring aromatic?",
        "planar, cyclic, every ring atom conjugated, and (4n + 2) π electrons"
      ],
      [
        "a second group goes onto a substituted benzene",
        "lone pair or alkyl on the ring: ortho and para; a δ+ atom next to the ring (NO₂, CHO, COOH): meta; halogen: ortho and para, but slower"
      ],
      [
        "reacts with sodium, sodamide or ammoniacal AgNO₃",
        "only a terminal alkyne, with an H on the triple-bonded carbon"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 182\"><rect x=\"4\" y=\"24\" width=\"92\" height=\"60\" rx=\"8\" class=\"fs\"/><rect x=\"4\" y=\"24\" width=\"92\" height=\"60\" rx=\"8\" class=\"k1\"/><polyline points=\"22,54 36,40 50,54 64,40 78,54\" class=\"k\"/><text x=\"50\" y=\"76\" text-anchor=\"middle\" class=\"ts\">alkane</text><rect x=\"104\" y=\"24\" width=\"92\" height=\"60\" rx=\"8\" class=\"fn\"/><rect x=\"104\" y=\"24\" width=\"92\" height=\"60\" rx=\"8\" class=\"k1\"/><line x1=\"128\" y1=\"46\" x2=\"172\" y2=\"46\" class=\"a\"/><line x1=\"128\" y1=\"54\" x2=\"172\" y2=\"54\" class=\"a\"/><text x=\"150\" y=\"76\" text-anchor=\"middle\" class=\"ts\">alkene, alkyne</text><rect x=\"204\" y=\"24\" width=\"92\" height=\"60\" rx=\"8\" class=\"fo\"/><rect x=\"204\" y=\"24\" width=\"92\" height=\"60\" rx=\"8\" class=\"k1\"/><polygon points=\"263.9,56 250,64 236.1,56 236.1,40 250,32 263.9,40\" class=\"fw\"/><polygon points=\"263.9,56 250,64 236.1,56 236.1,40 250,32 263.9,40\" class=\"k\"/><circle cx=\"250\" cy=\"48\" r=\"9.3\" class=\"k1\"/><text x=\"250\" y=\"78\" text-anchor=\"middle\" class=\"ts\">benzene</text><text x=\"50\" y=\"16\" text-anchor=\"middle\" class=\"tn\">C–C only</text><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"to\">π bond</text><text x=\"250\" y=\"16\" text-anchor=\"middle\" class=\"tn\">π sextet</text><line x1=\"50\" y1=\"86\" x2=\"50\" y2=\"98\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"86\" x2=\"150\" y2=\"98\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"250\" y1=\"86\" x2=\"250\" y2=\"98\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"50\" y=\"113\" text-anchor=\"middle\" class=\"tn\">substitution</text><text x=\"50\" y=\"127\" text-anchor=\"middle\" class=\"ts\">by free radicals</text><text x=\"150\" y=\"113\" text-anchor=\"middle\" class=\"tn\">addition</text><text x=\"150\" y=\"127\" text-anchor=\"middle\" class=\"ts\">by electrophiles</text><text x=\"250\" y=\"113\" text-anchor=\"middle\" class=\"tn\">substitution</text><text x=\"250\" y=\"127\" text-anchor=\"middle\" class=\"ts\">by electrophiles</text><rect x=\"16\" y=\"142\" width=\"268\" height=\"32\" rx=\"8\" class=\"fg\"/><rect x=\"16\" y=\"142\" width=\"268\" height=\"32\" rx=\"8\" class=\"g\"/><text x=\"150\" y=\"163\" text-anchor=\"middle\" class=\"tg\">the most stable intermediate wins</text></svg>",
    "cap": "Classify first: the type of hydrocarbon decides the type of reaction"
  },
  "critical": [
    {
      "type": "why",
      "q": "A Kekulé structure of benzene shows three C=C double bonds, yet benzene does not decolourise bromine water the way an alkene does. It reacts by substitution instead of addition. Why?",
      "hint": "Compare what the ring has before and after an addition, and before and after a substitution. Which one keeps the six delocalised π electrons?",
      "answer": "Benzene's six π electrons are delocalised over the whole ring, which makes it much more stable than a ring with three separate double bonds. Addition would destroy that delocalised sextet, so it costs a lot of energy and happens only under harsh conditions (H₂ with Ni, or Cl₂ in UV light). In substitution, an H on the ring is replaced and the aromatic sextet is restored at the end, so benzene keeps its extra stability.",
      "fig": "<svg viewBox=\"0 0 300 152\"><polygon points=\"106.2,80 75,98 43.8,80 43.8,44 75,26 106.2,44\" class=\"fw\"/><polygon points=\"106.2,80 75,98 43.8,80 43.8,44 75,26 106.2,44\" class=\"k\"/><line x1=\"95.9\" y1=\"78\" x2=\"78.4\" y2=\"88.1\" class=\"k\"/><line x1=\"50.7\" y1=\"72.1\" x2=\"50.7\" y2=\"51.9\" class=\"k\"/><line x1=\"78.4\" y1=\"35.9\" x2=\"95.9\" y2=\"46\" class=\"k\"/><polygon points=\"256.2,80 225,98 193.8,80 193.8,44 225,26 256.2,44\" class=\"fw\"/><polygon points=\"256.2,80 225,98 193.8,80 193.8,44 225,26 256.2,44\" class=\"k\"/><circle cx=\"225\" cy=\"62\" r=\"20.9\" class=\"k1\"/><text x=\"75\" y=\"118\" text-anchor=\"middle\" class=\"ts\">on paper: 3 C=C</text><text x=\"225\" y=\"118\" text-anchor=\"middle\" class=\"ts\">real: 6 π e⁻ spread</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"to\">Which reaction keeps all six spread out?</text></svg>",
      "cap": "Three double bonds on paper, one spread-out π cloud in the real molecule"
    },
    {
      "type": "predict",
      "q": "Predict the major product when HBr adds to 2-methylpropene, (CH₃)₂C=CH₂, (a) in the dark with no peroxide, and (b) with benzoyl peroxide.",
      "hint": "In (a) H⁺ adds first; in (b) Br· adds first. In each case, which end of the double bond should it add to so that the more stable intermediate forms?",
      "answer": "(a) H⁺ adds to the CH₂ end, giving the tertiary carbocation (CH₃)₃C⁺; Br⁻ then adds to it, giving 2-bromo-2-methylpropane, (CH₃)₃CBr (Markovnikov). (b) With peroxide the reaction goes by free radicals: Br· adds to the CH₂ end, giving the tertiary radical (CH₃)₂C·–CH₂Br, which then takes H from HBr. The product is 1-bromo-2-methylpropane, (CH₃)₂CHCH₂Br (anti-Markovnikov). Both follow the same rule: form the more stable intermediate.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"82.4\" y1=\"53.4\" x2=\"112\" y2=\"73.3\" class=\"k1\"/><line x1=\"82.4\" y1=\"106.6\" x2=\"112\" y2=\"86.7\" class=\"k1\"/><line x1=\"134\" y1=\"76\" x2=\"172\" y2=\"76\" class=\"k\"/><line x1=\"134\" y1=\"84\" x2=\"172\" y2=\"84\" class=\"k\"/><circle cx=\"70\" cy=\"45\" r=\"15\" class=\"fw\"/><circle cx=\"70\" cy=\"45\" r=\"15\" class=\"k1\"/><text x=\"70\" y=\"49\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"70\" cy=\"115\" r=\"15\" class=\"fw\"/><circle cx=\"70\" cy=\"115\" r=\"15\" class=\"k1\"/><text x=\"70\" y=\"119\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"122\" cy=\"80\" r=\"12\" class=\"fw\"/><circle cx=\"122\" cy=\"80\" r=\"12\" class=\"k1\"/><text x=\"122\" y=\"84\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"188\" cy=\"80\" r=\"15\" class=\"fw\"/><circle cx=\"188\" cy=\"80\" r=\"15\" class=\"k1\"/><text x=\"188\" y=\"84\" text-anchor=\"middle\" class=\"ts\">CH₂</text><text x=\"122\" y=\"60\" text-anchor=\"middle\" class=\"ts\">C2</text><text x=\"188\" y=\"58\" text-anchor=\"middle\" class=\"ts\">C1</text><text x=\"252\" y=\"84\" text-anchor=\"middle\" class=\"to\">which end?</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">dark: H⁺ adds first</text><text x=\"150\" y=\"155\" text-anchor=\"middle\" class=\"ts\">with peroxide: Br· adds first</text></svg>",
      "cap": "Two reagents, the same alkene: which end does each attacker go to?"
    },
    {
      "type": "flaw",
      "q": "A student says: \"The staggered and eclipsed forms of ethane change into each other at room temperature, so cis-but-2-ene and trans-but-2-ene must also keep changing into each other.\" What is wrong?",
      "hint": "What has to happen to a bond for one end to rotate? Compare a single bond with a double bond.",
      "answer": "Ethane's conformations differ by rotation about a C–C σ bond, which keeps its overlap as it turns; the barrier is only about 12.5 kJ/mol, so the forms interconvert rapidly. Turning one end of a C=C bond needs the sideways overlap of the p orbitals to be broken, that is, the π bond must break. That costs far more energy, so cis and trans but-2-ene do not change into each other at room temperature and can be separated as different compounds.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"45\" cy=\"75\" r=\"11\" class=\"fw\"/><circle cx=\"45\" cy=\"75\" r=\"11\" class=\"k1\"/><text x=\"45\" y=\"79\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"105\" cy=\"75\" r=\"11\" class=\"fw\"/><circle cx=\"105\" cy=\"75\" r=\"11\" class=\"k1\"/><text x=\"105\" y=\"79\" text-anchor=\"middle\" class=\"tn\">C</text><line x1=\"56\" y1=\"75\" x2=\"94\" y2=\"75\" class=\"k\"/><path d=\"M52 52 Q75 30 98 52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"75\" y=\"112\" text-anchor=\"middle\" class=\"ts\">C–C: σ only</text><text x=\"75\" y=\"130\" text-anchor=\"middle\" class=\"tn\">turns freely</text><ellipse cx=\"195\" cy=\"51\" rx=\"8\" ry=\"16\" class=\"fn\"/><ellipse cx=\"195\" cy=\"51\" rx=\"8\" ry=\"16\" class=\"k1\"/><ellipse cx=\"195\" cy=\"99\" rx=\"8\" ry=\"16\" class=\"fn\"/><ellipse cx=\"195\" cy=\"99\" rx=\"8\" ry=\"16\" class=\"k1\"/><ellipse cx=\"255\" cy=\"51\" rx=\"8\" ry=\"16\" class=\"fn\"/><ellipse cx=\"255\" cy=\"51\" rx=\"8\" ry=\"16\" class=\"k1\"/><ellipse cx=\"255\" cy=\"99\" rx=\"8\" ry=\"16\" class=\"fn\"/><ellipse cx=\"255\" cy=\"99\" rx=\"8\" ry=\"16\" class=\"k1\"/><line x1=\"205\" y1=\"45\" x2=\"245\" y2=\"45\" class=\"m d\"/><line x1=\"205\" y1=\"105\" x2=\"245\" y2=\"105\" class=\"m d\"/><circle cx=\"195\" cy=\"75\" r=\"10\" class=\"fw\"/><circle cx=\"195\" cy=\"75\" r=\"10\" class=\"k1\"/><text x=\"195\" y=\"79\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"255\" cy=\"75\" r=\"10\" class=\"fw\"/><circle cx=\"255\" cy=\"75\" r=\"10\" class=\"k1\"/><text x=\"255\" y=\"79\" text-anchor=\"middle\" class=\"tn\">C</text><line x1=\"205\" y1=\"75\" x2=\"245\" y2=\"75\" class=\"k\"/><text x=\"225\" y=\"22\" text-anchor=\"middle\" class=\"to\">turn?</text><text x=\"225\" y=\"136\" text-anchor=\"middle\" class=\"ts\">C=C: p orbitals overlap</text></svg>",
      "cap": "A σ bond keeps its overlap as it turns; a π bond needs the p orbitals side by side"
    },
    {
      "type": "whatif",
      "q": "A mixture of methane and chlorine is kept in a sealed flask in complete darkness at room temperature. What if it is then placed in sunlight? Predict what happens in each case, and name one product that proves a free radical mechanism.",
      "hint": "What must happen to Cl₂ before the chain can start, and what supplies the energy for it?",
      "answer": "In the dark at room temperature nothing happens, because no Cl· radicals form to start the chain. In sunlight, UV light splits Cl₂ into Cl· radicals, and the chain runs: CH₃Cl forms (and further CH₂Cl₂, CHCl₃, CCl₄ with excess chlorine), with HCl. A small amount of ethane is also found; it can only come from two CH₃· radicals joining, which shows that free radicals were present.",
      "fig": "<svg viewBox=\"0 0 300 155\"><rect x=\"70\" y=\"22\" width=\"20\" height=\"30\" class=\"fs\"/><rect x=\"70\" y=\"22\" width=\"20\" height=\"30\" class=\"k1\"/><circle cx=\"80\" cy=\"88\" r=\"38\" class=\"fs\"/><circle cx=\"80\" cy=\"88\" r=\"38\" class=\"k\"/><text x=\"80\" y=\"86\" text-anchor=\"middle\" class=\"t\">CH₄ + Cl₂</text><text x=\"80\" y=\"108\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"80\" y=\"146\" text-anchor=\"middle\" class=\"ts\">in the dark</text><rect x=\"200\" y=\"22\" width=\"20\" height=\"30\" class=\"fn\"/><rect x=\"200\" y=\"22\" width=\"20\" height=\"30\" class=\"k1\"/><circle cx=\"210\" cy=\"88\" r=\"38\" class=\"fn\"/><circle cx=\"210\" cy=\"88\" r=\"38\" class=\"k\"/><text x=\"210\" y=\"86\" text-anchor=\"middle\" class=\"t\">CH₄ + Cl₂</text><text x=\"210\" y=\"108\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"210\" y=\"146\" text-anchor=\"middle\" class=\"ts\">in sunlight</text><circle cx=\"274\" cy=\"26\" r=\"9\" class=\"dot\"/><line x1=\"274\" y1=\"9\" x2=\"274\" y2=\"4\" class=\"a\"/><line x1=\"290\" y1=\"26\" x2=\"296\" y2=\"26\" class=\"a\"/><line x1=\"286\" y1=\"14\" x2=\"290\" y2=\"10\" class=\"a\"/><line x1=\"286\" y1=\"38\" x2=\"290\" y2=\"42\" class=\"a\"/><line x1=\"262\" y1=\"14\" x2=\"258\" y2=\"10\" class=\"a\"/><line x1=\"264\" y1=\"38\" x2=\"254\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/></svg>",
      "cap": "The same gas mixture, in the dark and in sunlight"
    },
    {
      "type": "compare",
      "q": "Compare the acidity of ethyne, ethene and ethane. Which of them gives hydrogen gas with sodium metal, and why?",
      "hint": "Each C–H bond is on a carbon of different hybridisation. How much s-character does each have, and how tightly does it hold electrons?",
      "answer": "Acidity: ethyne > ethene > ethane. In ethyne the C–H carbon is sp (50% s-character), in ethene sp² (33%) and in ethane sp³ (25%). More s-character holds the electron pair closer to the nucleus, so the carbanion left after losing H⁺ is more stable. Only ethyne is acidic enough to react with sodium: 2HC≡CH + 2Na → 2HC≡C⁻Na⁺ + H₂.",
      "fig": "<svg viewBox=\"0 0 300 140\"><text x=\"16\" y=\"16\" text-anchor=\"start\" class=\"ts\">compound</text><text x=\"140\" y=\"16\" text-anchor=\"middle\" class=\"ts\">C of C–H</text><text x=\"230\" y=\"16\" text-anchor=\"middle\" class=\"ts\">with Na</text><text x=\"16\" y=\"46\" text-anchor=\"start\" class=\"tn\">HC≡CH</text><text x=\"140\" y=\"46\" text-anchor=\"middle\" class=\"to\">sp</text><text x=\"230\" y=\"46\" text-anchor=\"middle\" class=\"to\">H₂ ?</text><text x=\"16\" y=\"84\" text-anchor=\"start\" class=\"tn\">H₂C=CH₂</text><text x=\"140\" y=\"84\" text-anchor=\"middle\" class=\"to\">sp²</text><text x=\"230\" y=\"84\" text-anchor=\"middle\" class=\"to\">H₂ ?</text><text x=\"16\" y=\"122\" text-anchor=\"start\" class=\"tn\">H₃C–CH₃</text><text x=\"140\" y=\"122\" text-anchor=\"middle\" class=\"to\">sp³</text><text x=\"230\" y=\"122\" text-anchor=\"middle\" class=\"to\">H₂ ?</text><line x1=\"10\" y1=\"26\" x2=\"290\" y2=\"26\" class=\"m\"/><line x1=\"10\" y1=\"64\" x2=\"290\" y2=\"64\" class=\"m d\"/><line x1=\"10\" y1=\"102\" x2=\"290\" y2=\"102\" class=\"m d\"/></svg>",
      "cap": "The hybridisation of the carbon that holds each C–H bond"
    },
    {
      "type": "why",
      "q": "Chlorobenzene reacts more slowly than benzene in nitration, yet the nitro group goes mainly to the ortho and para positions, just as with an activating group. Why does chlorine do both?",
      "hint": "Chlorine has two effects on the ring that act in opposite directions. Which one changes the overall electron density, and which one acts only at certain positions?",
      "answer": "Chlorine is very electronegative, so its −I effect pulls electron density out of the whole ring: the ring is less attractive to NO₂⁺ and reacts more slowly than benzene. But chlorine also has lone pairs that it can feed into the ring by resonance (+R). This raises the electron density at the ortho and para positions relative to meta, so attack happens there. −I is stronger overall (deactivating), while +R decides the positions (ortho/para directing).",
      "fig": "<svg viewBox=\"0 0 300 160\"><polygon points=\"139.4,115 110,132 80.6,115 80.6,81 110,64 139.4,81\" class=\"fw\"/><polygon points=\"139.4,115 110,132 80.6,115 80.6,81 110,64 139.4,81\" class=\"k\"/><line x1=\"129.7\" y1=\"113.1\" x2=\"113.2\" y2=\"122.7\" class=\"k\"/><line x1=\"87.1\" y1=\"107.5\" x2=\"87.1\" y2=\"88.5\" class=\"k\"/><line x1=\"113.2\" y1=\"73.3\" x2=\"129.7\" y2=\"82.9\" class=\"k\"/><line x1=\"110\" y1=\"64\" x2=\"110\" y2=\"45\" class=\"k1\"/><circle cx=\"110\" cy=\"33\" r=\"12\" class=\"fo\"/><circle cx=\"110\" cy=\"33\" r=\"12\" class=\"a\"/><text x=\"110\" y=\"37\" text-anchor=\"middle\" class=\"to\">Cl</text><circle cx=\"93\" cy=\"29\" r=\"2\" class=\"ink\"/><circle cx=\"93\" cy=\"37\" r=\"2\" class=\"ink\"/><path d=\"M88 42 Q74 54 90 70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"154\" y=\"84\" text-anchor=\"middle\" class=\"ts\">o</text><text x=\"66\" y=\"84\" text-anchor=\"middle\" class=\"ts\">o</text><text x=\"154\" y=\"126\" text-anchor=\"middle\" class=\"ts\">m</text><text x=\"66\" y=\"126\" text-anchor=\"middle\" class=\"ts\">m</text><text x=\"110\" y=\"150\" text-anchor=\"middle\" class=\"ts\">p</text><text x=\"178\" y=\"62\" text-anchor=\"start\" class=\"tn\">−I effect</text><text x=\"178\" y=\"78\" text-anchor=\"start\" class=\"ts\">pulls electrons out</text><text x=\"178\" y=\"112\" text-anchor=\"start\" class=\"to\">+R effect</text><text x=\"178\" y=\"128\" text-anchor=\"start\" class=\"ts\">lone pair into ring</text></svg>",
      "cap": "Chlorine pulls electrons through the σ bond and gives a lone pair to the ring"
    },
    {
      "type": "real",
      "q": "A few drops of bromine water are shaken with sunflower oil in one test tube and with liquid paraffin (a mixture of alkanes) in another. The colour vanishes in only one tube. Which one, and what does it show?",
      "hint": "Bromine water is a test for one kind of bond. Which of the two oils is called unsaturated?",
      "answer": "The colour vanishes with sunflower oil. Vegetable oils are unsaturated: their long chains contain C=C double bonds, which add bromine (C=C + Br₂ → CBr–CBr), so the reddish-brown colour disappears. Liquid paraffin contains only alkanes, which have no π bonds and do not react with bromine water at room temperature, so the colour stays.",
      "fig": "<svg viewBox=\"0 0 300 160\"><path d=\"M70 74V113A17 17 0 0 0 104 113V74Z\" class=\"fo\"/><path d=\"M70 30V113A17 17 0 0 0 104 113V30\" class=\"k\"/><text x=\"87\" y=\"20\" text-anchor=\"middle\" class=\"tn\">sunflower oil</text><text x=\"87\" y=\"108\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"87\" y=\"150\" text-anchor=\"middle\" class=\"ts\">+ bromine water</text><path d=\"M196 74V113A17 17 0 0 0 230 113V74Z\" class=\"fo\"/><path d=\"M196 30V113A17 17 0 0 0 230 113V30\" class=\"k\"/><text x=\"213\" y=\"20\" text-anchor=\"middle\" class=\"tn\">liquid paraffin</text><text x=\"213\" y=\"108\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"213\" y=\"150\" text-anchor=\"middle\" class=\"ts\">+ bromine water</text></svg>",
      "cap": "Bromine water shaken with two different oils"
    },
    {
      "type": "predict",
      "q": "Predict how many different monochloro products (structural isomers only) form when 2-methylbutane, (CH₃)₂CHCH₂CH₃, is chlorinated in light.",
      "hint": "Each different kind of hydrogen gives a different product. Draw the molecule and ask which hydrogens are equivalent by symmetry.",
      "answer": "Four. The two CH₃ groups on C2 are equivalent (one kind), then the single H on C2, the two H on C3 and the three H on C4. Replacing each kind gives 1-chloro-2-methylbutane, 2-chloro-2-methylbutane, 2-chloro-3-methylbutane and 1-chloro-3-methylbutane.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"55\" y1=\"74\" x2=\"85\" y2=\"74\" class=\"k1\"/><line x1=\"115\" y1=\"74\" x2=\"145\" y2=\"74\" class=\"k1\"/><line x1=\"175\" y1=\"74\" x2=\"205\" y2=\"74\" class=\"k1\"/><line x1=\"100\" y1=\"59\" x2=\"100\" y2=\"45\" class=\"k1\"/><circle cx=\"40\" cy=\"74\" r=\"15\" class=\"fw\"/><circle cx=\"40\" cy=\"74\" r=\"15\" class=\"k1\"/><text x=\"40\" y=\"78\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"100\" cy=\"74\" r=\"15\" class=\"fw\"/><circle cx=\"100\" cy=\"74\" r=\"15\" class=\"k1\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" class=\"ts\">CH</text><circle cx=\"160\" cy=\"74\" r=\"15\" class=\"fw\"/><circle cx=\"160\" cy=\"74\" r=\"15\" class=\"k1\"/><text x=\"160\" y=\"78\" text-anchor=\"middle\" class=\"ts\">CH₂</text><circle cx=\"220\" cy=\"74\" r=\"15\" class=\"fw\"/><circle cx=\"220\" cy=\"74\" r=\"15\" class=\"k1\"/><text x=\"220\" y=\"78\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"100\" cy=\"30\" r=\"15\" class=\"fw\"/><circle cx=\"100\" cy=\"30\" r=\"15\" class=\"k1\"/><text x=\"100\" y=\"34\" text-anchor=\"middle\" class=\"ts\">CH₃</text><text x=\"262\" y=\"78\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"ts\">Cl₂ in light: how many products?</text></svg>",
      "cap": "2-Methylbutane, every carbon drawn"
    }
  ],
  "worked": [
    {
      "title": "Which hydrocarbon burnt?",
      "level": "JEE Main · HOTS",
      "q": "10.0 mL of a gaseous hydrocarbon needs exactly 55.0 mL of oxygen for complete combustion and gives 40.0 mL of carbon dioxide, all volumes measured at the same temperature and pressure (the water formed condenses). Find its molecular formula. The hydrocarbon gives a white precipitate with ammoniacal silver nitrate: identify it.",
      "hard": "Two unknowns (C and H) come from two volume ratios, and then the formula alone is not enough: several compounds fit C₄H₆. The chemical test has to pick one.",
      "steps": [
        {
          "move": "Recall",
          "think": "At the same temperature and pressure, gas volumes are in the ratio of moles. I need the general combustion equation for a hydrocarbon with x carbons and y hydrogens.",
          "write": "$\\text{C}_x\\text{H}_y + \\left(x + \\dfrac{y}{4}\\right)\\text{O}_2 \\rightarrow x\\,\\text{CO}_2 + \\dfrac{y}{2}\\,\\text{H}_2\\text{O}$"
        },
        {
          "move": "Do",
          "think": "Carbon first: 10 mL of hydrocarbon gives 40 mL of CO₂, so each molecule has 4 C. Then oxygen: 55 mL for 10 mL is 5.5 per molecule.",
          "write": "$x = \\dfrac{40.0}{10.0} = 4$;  $x + \\dfrac{y}{4} = \\dfrac{55.0}{10.0} = 5.5 \\Rightarrow y = 6$",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"8\" y=\"14\" width=\"136\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"8\" y=\"14\" width=\"136\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"76\" y=\"39\" text-anchor=\"middle\" class=\"tn\">C: 40 ÷ 10 = 4</text><rect x=\"156\" y=\"14\" width=\"136\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"156\" y=\"14\" width=\"136\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"224\" y=\"39\" text-anchor=\"middle\" class=\"tn\">O₂: 55 ÷ 10 = 5.5</text><rect x=\"50\" y=\"66\" width=\"200\" height=\"36\" rx=\"6\" class=\"fg\"/><rect x=\"50\" y=\"66\" width=\"200\" height=\"36\" rx=\"6\" class=\"g\"/><text x=\"150\" y=\"89\" text-anchor=\"middle\" class=\"tg\">x + y/4 = 5.5 ⇒ y = 6</text></svg>",
          "cap": "Divide every volume by the volume of the hydrocarbon"
        },
        {
          "move": "Reason",
          "think": "C₄H₆ fits CₙH₂ₙ₋₂: an alkyne or a diene (or a ring with one double bond). The test decides. Only an H on a triple-bonded carbon is acidic enough to react with ammoniacal AgNO₃, so it must be a terminal alkyne. With four carbons, the only one is HC≡C–CH₂CH₃. But-2-yne has no such H, and the dienes have no ≡C–H at all.",
          "write": "C₄H₆ = CₙH₂ₙ₋₂, terminal alkyne: HC≡C–CH₂–CH₃",
          "fig": "<svg viewBox=\"0 0 300 116\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"ts\">three C₄H₆ isomers with ammoniacal AgNO₃</text><text x=\"14\" y=\"46\" text-anchor=\"start\" class=\"to\">H</text><text x=\"24\" y=\"46\" text-anchor=\"start\" class=\"tn\">–C≡C–CH₂–CH₃</text><text x=\"132\" y=\"46\" text-anchor=\"start\" class=\"ts\">but-1-yne</text><text x=\"222\" y=\"46\" text-anchor=\"start\" class=\"tg\">white ppt</text><text x=\"14\" y=\"74\" text-anchor=\"start\" class=\"tn\">CH₃–C≡C–CH₃</text><text x=\"132\" y=\"74\" text-anchor=\"start\" class=\"ts\">but-2-yne</text><text x=\"222\" y=\"74\" text-anchor=\"start\" class=\"tr\">none</text><text x=\"14\" y=\"102\" text-anchor=\"start\" class=\"tn\">CH₂=CH–CH=CH₂</text><text x=\"132\" y=\"102\" text-anchor=\"start\" class=\"ts\">buta-1,3-diene</text><text x=\"222\" y=\"102\" text-anchor=\"start\" class=\"tr\">none</text></svg>",
          "cap": "Only a terminal alkyne has an H on a triple-bonded carbon"
        },
        {
          "move": "Do",
          "think": "Write the balanced equation with whole numbers to be sure.",
          "write": "2C₄H₆ + 11O₂ → 8CO₂ + 6H₂O"
        },
        {
          "move": "Check",
          "think": "From the equation, 2 volumes need 11 volumes of O₂: 10 mL needs 55 mL. 2 volumes give 8 of CO₂: 10 mL gives 40 mL. Oxygen atoms: 22 on the left, 16 + 6 = 22 on the right.",
          "write": "O₂ : C₄H₆ = 11 : 2 = 55 : 10 ✓, CO₂ : C₄H₆ = 8 : 2 = 40 : 10 ✓"
        }
      ],
      "answer": "The molecular formula is C₄H₆. Since it gives a white precipitate with ammoniacal AgNO₃, it is a terminal alkyne: but-1-yne, HC≡C–CH₂CH₃.",
      "carry": "For gas combustion data, CO₂ volume gives the carbon count and O₂ volume gives the hydrogen count. A formula alone often fits several isomers: use the chemical test to choose.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"2\" y=\"30\" width=\"100\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"2\" y=\"30\" width=\"100\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"52\" y=\"50\" text-anchor=\"middle\" class=\"tn\">hydrocarbon</text><text x=\"52\" y=\"67\" text-anchor=\"middle\" class=\"ts\">10.0 mL</text><text x=\"109\" y=\"58\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"116\" y=\"30\" width=\"58\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"116\" y=\"30\" width=\"58\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"50\" text-anchor=\"middle\" class=\"tn\">O₂</text><text x=\"145\" y=\"67\" text-anchor=\"middle\" class=\"ts\">55.0 mL</text><line x1=\"177\" y1=\"53\" x2=\"192\" y2=\"53\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"196\" y=\"30\" width=\"94\" height=\"46\" rx=\"8\" class=\"fg\"/><rect x=\"196\" y=\"30\" width=\"94\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"243\" y=\"50\" text-anchor=\"middle\" class=\"tn\">CO₂</text><text x=\"243\" y=\"67\" text-anchor=\"middle\" class=\"ts\">40.0 mL</text><text x=\"240\" y=\"96\" text-anchor=\"middle\" class=\"ts\">+ water (condenses)</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"ts\">same temperature and pressure</text></svg>",
      "cap": "Volumes of gas going in and coming out, all at the same temperature and pressure"
    },
    {
      "title": "An alkene from its ozonolysis products",
      "level": "Board 3 marks · JEE Main",
      "q": "An alkene C₅H₁₀ on ozonolysis (O₃, then Zn and H₂O) gives propanone, CH₃COCH₃, and ethanal, CH₃CHO. Find the structure and IUPAC name of the alkene, and the major product it gives with HBr (no peroxide).",
      "hard": "You have to run the reaction backwards, then forwards again with a different reagent, and both times choose the right carbon.",
      "steps": [
        {
          "move": "Recall",
          "think": "Ozonolysis cuts the C=C and turns each of its two carbons into a C=O. So every C=O in the products was once one end of the double bond.",
          "write": "R₂C=CR'₂ → R₂C=O + O=CR'₂"
        },
        {
          "move": "Idea",
          "think": "Work backwards: take the two carbonyl carbons, remove the O from each, and join them with a double bond.",
          "write": "(CH₃)₂C=O + O=CH–CH₃ → (CH₃)₂C=CH–CH₃",
          "fig": "<svg viewBox=\"0 0 300 118\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"ts\">remove each O, join the carbons with =</text><text x=\"68\" y=\"42\" text-anchor=\"middle\" class=\"tn\">(CH₃)₂C=O</text><text x=\"226\" y=\"42\" text-anchor=\"middle\" class=\"tn\">O=CHCH₃</text><line x1=\"80\" y1=\"52\" x2=\"128\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"214\" y1=\"52\" x2=\"172\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tg\">(CH₃)₂C=CHCH₃</text></svg>",
          "cap": "Take away both O atoms and join the two carbons with a double bond"
        },
        {
          "move": "Do",
          "think": "Name it. The longest chain with the double bond has four carbons, numbered so the double bond gets the lower locant (2); the methyl is then on C2. Count atoms: 5 C and 10 H, which matches C₅H₁₀.",
          "write": "CH₃–C(CH₃)=CH–CH₃: 2-methylbut-2-ene"
        },
        {
          "move": "Reason",
          "think": "Now HBr, no peroxide, so Markovnikov. If H⁺ adds to C3, the cation is on C2, which is tertiary. If H⁺ adds to C2, the cation is on C3, which is only secondary. The tertiary one wins, and Br⁻ adds there.",
          "write": "(CH₃)₂C⁺–CH₂CH₃ (3°) is preferred, so Br goes on C2.",
          "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"6\" y=\"14\" width=\"138\" height=\"82\" rx=\"8\" class=\"fg\"/><rect x=\"6\" y=\"14\" width=\"138\" height=\"82\" rx=\"8\" class=\"g\"/><text x=\"75\" y=\"34\" text-anchor=\"middle\" class=\"ts\">H⁺ adds to C3</text><text x=\"75\" y=\"60\" text-anchor=\"middle\" class=\"tn\">(CH₃)₂C⁺–CH₂CH₃</text><text x=\"75\" y=\"84\" text-anchor=\"middle\" class=\"tg\">3° cation</text><rect x=\"156\" y=\"14\" width=\"138\" height=\"82\" rx=\"8\" class=\"fs\"/><rect x=\"156\" y=\"14\" width=\"138\" height=\"82\" rx=\"8\" class=\"k1\"/><text x=\"225\" y=\"34\" text-anchor=\"middle\" class=\"ts\">H⁺ adds to C2</text><text x=\"225\" y=\"60\" text-anchor=\"middle\" class=\"tn\">(CH₃)₂CH–C⁺HCH₃</text><text x=\"225\" y=\"84\" text-anchor=\"middle\" class=\"ts\">2° cation</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"tg\">Br⁻ adds to the 3° carbon, C2</text></svg>",
          "cap": "Two possible carbocations: the tertiary one wins"
        },
        {
          "move": "Check",
          "think": "Product: (CH₃)₂CBr–CH₂CH₃, which is 2-bromo-2-methylbutane, C₅H₁₁Br: the alkene plus HBr, as an addition must be. Running ozonolysis forwards on my alkene gives back exactly propanone and ethanal.",
          "write": "C₅H₁₀ + HBr → C₅H₁₁Br ✓; ozonolysis gives CH₃COCH₃ + CH₃CHO ✓"
        }
      ],
      "answer": "The alkene is (CH₃)₂C=CHCH₃, 2-methylbut-2-ene. With HBr it gives mainly 2-bromo-2-methylbutane, (CH₃)₂CBrCH₂CH₃, through the tertiary carbocation.",
      "carry": "Ozonolysis questions are solved backwards: join the carbonyl carbons with a double bond. For addition of HX, compare the two possible carbocations and pick the more substituted one.",
      "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"8\" y=\"42\" width=\"64\" height=\"36\" rx=\"6\" class=\"fs\"/><rect x=\"8\" y=\"42\" width=\"64\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"40\" y=\"65\" text-anchor=\"middle\" class=\"tn\">C₅H₁₀</text><line x1=\"76\" y1=\"56\" x2=\"124\" y2=\"36\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"76\" y1=\"64\" x2=\"124\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"40\" y=\"98\" text-anchor=\"middle\" class=\"ts\">O₃, then</text><text x=\"40\" y=\"112\" text-anchor=\"middle\" class=\"ts\">Zn + H₂O</text><rect x=\"130\" y=\"18\" width=\"162\" height=\"34\" rx=\"6\" class=\"fn\"/><rect x=\"130\" y=\"18\" width=\"162\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"211\" y=\"40\" text-anchor=\"middle\" class=\"tn\">propanone, CH₃COCH₃</text><rect x=\"130\" y=\"68\" width=\"162\" height=\"34\" rx=\"6\" class=\"fn\"/><rect x=\"130\" y=\"68\" width=\"162\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"211\" y=\"90\" text-anchor=\"middle\" class=\"tn\">ethanal, CH₃CHO</text><text x=\"211\" y=\"124\" text-anchor=\"middle\" class=\"to\">Which alkene gives both?</text></svg>",
      "cap": "One alkene, cut into two carbonyl compounds"
    },
    {
      "title": "The mechanism of nitration of benzene",
      "level": "Board 5 marks",
      "q": "Benzene is warmed with a mixture of concentrated nitric acid and concentrated sulphuric acid. Write the mechanism of the reaction, showing how the electrophile forms, and explain why the product is a substitution product, not an addition product.",
      "hard": "A mechanism needs three separate stages in the right order, and the role of H₂SO₄ (which is not used up) is often written wrongly.",
      "steps": [
        {
          "move": "Read",
          "think": "Benzene's π cloud is electron-rich, so it needs a strong electrophile. Nitric acid alone is too weak an electrophile. The sulphuric acid must be there to make a better one.",
          "write": "Overall: C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (conc. H₂SO₄, about 323 to 333 K)"
        },
        {
          "move": "Recall",
          "think": "Sulphuric acid is the stronger acid. It protonates HNO₃, which then loses water to give the nitronium ion, NO₂⁺.",
          "write": "HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻",
          "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"8\" y=\"22\" width=\"284\" height=\"36\" rx=\"6\" class=\"fn\"/><rect x=\"8\" y=\"22\" width=\"284\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"45\" text-anchor=\"middle\" class=\"tn\">HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻</text><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"to\">NO₂⁺ (nitronium ion) is the E⁺</text></svg>",
          "cap": "Sulphuric acid turns nitric acid into the nitronium ion"
        },
        {
          "move": "Do",
          "think": "Step 2: two π electrons of the ring attack NO₂⁺. The carbon that takes the NO₂ becomes sp³ and still carries its H. The positive charge is shared by three ring carbons (ortho and para to it). This arenium ion has lost its aromatic sextet, so this step is slow.",
          "write": "C₆H₆ + NO₂⁺ → [C₆H₆NO₂]⁺ (arenium ion, sigma complex)",
          "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"70.5,103 48,116 25.5,103 25.5,77 48,64 70.5,77\" class=\"fw\"/><polygon points=\"70.5,103 48,116 25.5,103 25.5,77 48,64 70.5,77\" class=\"k\"/><circle cx=\"48\" cy=\"90\" r=\"15.1\" class=\"k1\"/><text x=\"48\" y=\"136\" text-anchor=\"middle\" class=\"ts\">benzene</text><line x1=\"82\" y1=\"90\" x2=\"118\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" class=\"to\">NO₂⁺</text><text x=\"100\" y=\"108\" text-anchor=\"middle\" class=\"ts\">slow</text><polygon points=\"186,64 213.7,80 213.7,112 186,128 158.3,112 158.3,80\" class=\"fw\"/><polygon points=\"186,64 213.7,80 213.7,112 186,128 158.3,112 158.3,80\" class=\"k\"/><path d=\"M169.9 86.7 A18.6 18.6 0 1 0 202.1 86.7\" class=\"k1\"/><text x=\"186\" y=\"102\" text-anchor=\"middle\" class=\"to\">+</text><line x1=\"186\" y1=\"64\" x2=\"172\" y2=\"46\" class=\"k1\"/><text x=\"167\" y=\"44\" text-anchor=\"middle\" class=\"tn\">H</text><line x1=\"186\" y1=\"64\" x2=\"200\" y2=\"46\" class=\"k1\"/><text x=\"202\" y=\"44\" text-anchor=\"start\" class=\"tn\">NO₂</text><text x=\"186\" y=\"144\" text-anchor=\"middle\" class=\"ts\">arenium ion (sp³ carbon on top)</text></svg>",
          "cap": "The ring attacks NO₂⁺: one carbon becomes sp³ and the sextet is broken"
        },
        {
          "move": "Do",
          "think": "Step 3: a base (HSO₄⁻) removes the H⁺ from the sp³ carbon. Its two electrons go back into the ring and the aromatic sextet returns. That is why the ring loses H and does not add anything.",
          "write": "[C₆H₆NO₂]⁺ + HSO₄⁻ → C₆H₅NO₂ + H₂SO₄",
          "fig": "<svg viewBox=\"0 0 300 140\"><polygon points=\"62,54 86.2,68 86.2,96 62,110 37.8,96 37.8,68\" class=\"fw\"/><polygon points=\"62,54 86.2,68 86.2,96 62,110 37.8,96 37.8,68\" class=\"k\"/><path d=\"M47.9 73.9 A16.2 16.2 0 1 0 76.1 73.9\" class=\"k1\"/><text x=\"62\" y=\"88\" text-anchor=\"middle\" class=\"to\">+</text><line x1=\"62\" y1=\"54\" x2=\"48\" y2=\"36\" class=\"k1\"/><text x=\"43\" y=\"34\" text-anchor=\"middle\" class=\"tn\">H</text><line x1=\"62\" y1=\"54\" x2=\"76\" y2=\"36\" class=\"k1\"/><text x=\"78\" y=\"34\" text-anchor=\"start\" class=\"tn\">NO₂</text><text x=\"62\" y=\"132\" text-anchor=\"middle\" class=\"ts\">arenium ion</text><line x1=\"110\" y1=\"82\" x2=\"162\" y2=\"82\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"136\" y=\"70\" text-anchor=\"middle\" class=\"tn\">− H⁺</text><text x=\"136\" y=\"102\" text-anchor=\"middle\" class=\"ts\">fast</text><polygon points=\"222,58 246.2,72 246.2,100 222,114 197.8,100 197.8,72\" class=\"fw\"/><polygon points=\"222,58 246.2,72 246.2,100 222,114 197.8,100 197.8,72\" class=\"k\"/><circle cx=\"222\" cy=\"86\" r=\"16.2\" class=\"k1\"/><line x1=\"222\" y1=\"58\" x2=\"222\" y2=\"42\" class=\"k1\"/><text x=\"222\" y=\"36\" text-anchor=\"middle\" class=\"tn\">NO₂</text><text x=\"222\" y=\"132\" text-anchor=\"middle\" class=\"tg\">nitrobenzene</text></svg>",
          "cap": "Losing H⁺ gives the aromatic sextet back"
        },
        {
          "move": "Check",
          "think": "Is H₂SO₄ used up? Step 3 turns one HSO₄⁻ back into H₂SO₄, and the other HSO₄⁻ takes H⁺ from H₃O⁺ to give H₂SO₄ and H₂O. So both H₂SO₄ come back: it is a catalyst. The net change is benzene + HNO₃ → nitrobenzene + water, and the atoms balance: C₆H₇NO₃ on both sides.",
          "write": "Net: C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O; H₂SO₄ not used up ✓"
        }
      ],
      "answer": "(1) Electrophile: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻. (2) NO₂⁺ attacks the π cloud to give the arenium ion (sigma complex), with one sp³ carbon; this slow step breaks the aromaticity. (3) HSO₄⁻ removes H⁺ from that carbon, restoring the aromatic ring: C₆H₅NO₂ forms. Substitution, not addition, happens because losing H⁺ gives back the very stable aromatic sextet.",
      "carry": "Every electrophilic substitution of benzene is the same three steps: make E⁺, let the ring attack it (slow, aromaticity lost), lose H⁺ (fast, aromaticity back). Only the way E⁺ is made changes.",
      "fig": "<svg viewBox=\"0 0 300 145\"><rect x=\"80\" y=\"12\" width=\"20\" height=\"32\" class=\"fn\"/><rect x=\"80\" y=\"12\" width=\"20\" height=\"32\" class=\"k1\"/><circle cx=\"90\" cy=\"80\" r=\"38\" class=\"fn\"/><circle cx=\"90\" cy=\"80\" r=\"38\" class=\"k\"/><text x=\"90\" y=\"84\" text-anchor=\"middle\" class=\"tn\">C₆H₆</text><text x=\"150\" y=\"52\" text-anchor=\"start\" class=\"tn\">conc. HNO₃</text><text x=\"150\" y=\"72\" text-anchor=\"start\" class=\"tn\">+ conc. H₂SO₄</text><text x=\"150\" y=\"100\" text-anchor=\"start\" class=\"ts\">warm: 323 to 333 K</text><text x=\"150\" y=\"138\" text-anchor=\"middle\" class=\"to\">What attacks the ring?</text></svg>",
      "cap": "Benzene warmed with the nitrating mixture"
    }
  ],
  "stuck": [
    {
      "move": "Draw it and label every kind of H",
      "how": "Draw the full structure and give each set of equivalent hydrogens a letter. Each letter is one possible substitution product.",
      "eg": "2-methylbutane has four kinds of H (a, b, c, d), so it gives four monochloro products.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"55\" y1=\"84\" x2=\"85\" y2=\"84\" class=\"k1\"/><line x1=\"115\" y1=\"84\" x2=\"145\" y2=\"84\" class=\"k1\"/><line x1=\"175\" y1=\"84\" x2=\"205\" y2=\"84\" class=\"k1\"/><line x1=\"100\" y1=\"69\" x2=\"100\" y2=\"55\" class=\"k1\"/><circle cx=\"40\" cy=\"84\" r=\"15\" class=\"fo\"/><circle cx=\"40\" cy=\"84\" r=\"15\" class=\"a\"/><text x=\"40\" y=\"88\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"100\" cy=\"84\" r=\"15\" class=\"fw\"/><circle cx=\"100\" cy=\"84\" r=\"15\" class=\"k1\"/><text x=\"100\" y=\"88\" text-anchor=\"middle\" class=\"ts\">CH</text><circle cx=\"160\" cy=\"84\" r=\"15\" class=\"fw\"/><circle cx=\"160\" cy=\"84\" r=\"15\" class=\"k1\"/><text x=\"160\" y=\"88\" text-anchor=\"middle\" class=\"ts\">CH₂</text><circle cx=\"220\" cy=\"84\" r=\"15\" class=\"fw\"/><circle cx=\"220\" cy=\"84\" r=\"15\" class=\"k1\"/><text x=\"220\" y=\"88\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"100\" cy=\"40\" r=\"15\" class=\"fo\"/><circle cx=\"100\" cy=\"40\" r=\"15\" class=\"a\"/><text x=\"100\" y=\"44\" text-anchor=\"middle\" class=\"ts\">CH₃</text><text x=\"40\" y=\"116\" text-anchor=\"middle\" class=\"to\">a</text><text x=\"126\" y=\"44\" text-anchor=\"middle\" class=\"to\">a</text><text x=\"100\" y=\"116\" text-anchor=\"middle\" class=\"to\">b</text><text x=\"160\" y=\"116\" text-anchor=\"middle\" class=\"to\">c</text><text x=\"220\" y=\"116\" text-anchor=\"middle\" class=\"to\">d</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"tg\">4 kinds of H: 4 products</text></svg>",
      "cap": "One letter for each kind of H: a, b, c, d"
    },
    {
      "move": "Hunt for symmetry",
      "how": "Look for parts of the molecule that are the same when you turn or reflect it. Equivalent positions give the same product, which cuts down the counting.",
      "eg": "In 2,2-dimethylpropane, C(CH₃)₄, all twelve H are alike, so only one monochloro product forms.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"110\" y1=\"63\" x2=\"110\" y2=\"45\" class=\"k1\"/><line x1=\"110\" y1=\"87\" x2=\"110\" y2=\"105\" class=\"k1\"/><line x1=\"98\" y1=\"75\" x2=\"75\" y2=\"75\" class=\"k1\"/><line x1=\"122\" y1=\"75\" x2=\"145\" y2=\"75\" class=\"k1\"/><circle cx=\"110\" cy=\"75\" r=\"12\" class=\"fw\"/><circle cx=\"110\" cy=\"75\" r=\"12\" class=\"k1\"/><text x=\"110\" y=\"79\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"110\" cy=\"30\" r=\"15\" class=\"fo\"/><circle cx=\"110\" cy=\"30\" r=\"15\" class=\"a\"/><text x=\"110\" y=\"34\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"110\" cy=\"120\" r=\"15\" class=\"fo\"/><circle cx=\"110\" cy=\"120\" r=\"15\" class=\"a\"/><text x=\"110\" y=\"124\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"60\" cy=\"75\" r=\"15\" class=\"fo\"/><circle cx=\"60\" cy=\"75\" r=\"15\" class=\"a\"/><text x=\"60\" y=\"79\" text-anchor=\"middle\" class=\"ts\">CH₃</text><circle cx=\"160\" cy=\"75\" r=\"15\" class=\"fo\"/><circle cx=\"160\" cy=\"75\" r=\"15\" class=\"a\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" class=\"ts\">CH₃</text><text x=\"240\" y=\"64\" text-anchor=\"middle\" class=\"tg\">all 12 H alike</text><text x=\"240\" y=\"88\" text-anchor=\"middle\" class=\"ts\">only 1 product</text></svg>",
      "cap": "Turn it any way: every CH₃ looks the same"
    },
    {
      "move": "Work backwards from the products",
      "how": "If you are given the products, undo the reaction step by step until you reach the starting compound.",
      "eg": "Ozonolysis gives propanone and methanal: join the two C=O carbons with a double bond to get (CH₃)₂C=CH₂, 2-methylpropene.",
      "fig": "<svg viewBox=\"0 0 300 124\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"ts\">remove each O, join the carbons with =</text><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"tn\">(CH₃)₂C=O</text><text x=\"222\" y=\"40\" text-anchor=\"middle\" class=\"tn\">O=CH₂</text><line x1=\"84\" y1=\"50\" x2=\"130\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"212\" y1=\"50\" x2=\"170\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"tg\">(CH₃)₂C=CH₂</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"ts\">2-methylpropene</text></svg>",
      "cap": "Join the two C=O carbons to rebuild the alkene"
    },
    {
      "move": "Test it on the simplest case",
      "how": "Before you trust a general formula or rule, try it on the smallest member of the family, where you already know the answer.",
      "eg": "Complete combustion needs (3n + 1)/2 mol O₂ per mol of alkane. For methane, n = 1 gives 2, which matches CH₄ + 2O₂ → CO₂ + 2H₂O.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"30\" y=\"12\" width=\"240\" height=\"32\" rx=\"6\" class=\"fn\"/><rect x=\"30\" y=\"12\" width=\"240\" height=\"32\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"33\" text-anchor=\"middle\" class=\"tn\">CH₄ + 2O₂ → CO₂ + 2H₂O</text><text x=\"150\" y=\"66\" text-anchor=\"middle\" class=\"ts\">(3n + 1)/2 with n = 1</text><text x=\"150\" y=\"88\" text-anchor=\"middle\" class=\"tg\">(3 + 1)/2 = 2 ✓</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"ts\">the rule works on the simplest alkane</text></svg>",
      "cap": "Test the general rule on methane, where you know the answer"
    },
    {
      "move": "Borrow the three-step pattern",
      "how": "All electrophilic substitutions of benzene run the same way: make E⁺, attack, lose H⁺. Only the first step changes from reaction to reaction.",
      "eg": "Friedel–Crafts alkylation: CH₃Cl + AlCl₃ → CH₃⁺ + [AlCl₄]⁻, then the ring attacks CH₃⁺ and loses H⁺ to give toluene.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"6\" y=\"20\" width=\"88\" height=\"48\" rx=\"8\" class=\"fs\"/><rect x=\"6\" y=\"20\" width=\"88\" height=\"48\" rx=\"8\" class=\"k1\"/><text x=\"50\" y=\"42\" text-anchor=\"middle\" class=\"tn\">make E⁺</text><text x=\"50\" y=\"58\" text-anchor=\"middle\" class=\"ts\">step 1</text><line x1=\"96\" y1=\"44\" x2=\"104\" y2=\"44\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"106\" y=\"20\" width=\"88\" height=\"48\" rx=\"8\" class=\"fo\"/><rect x=\"106\" y=\"20\" width=\"88\" height=\"48\" rx=\"8\" class=\"a\"/><text x=\"150\" y=\"42\" text-anchor=\"middle\" class=\"tn\">attack</text><text x=\"150\" y=\"58\" text-anchor=\"middle\" class=\"ts\">slow</text><line x1=\"196\" y1=\"44\" x2=\"204\" y2=\"44\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"206\" y=\"20\" width=\"88\" height=\"48\" rx=\"8\" class=\"fg\"/><rect x=\"206\" y=\"20\" width=\"88\" height=\"48\" rx=\"8\" class=\"g\"/><text x=\"250\" y=\"42\" text-anchor=\"middle\" class=\"tn\">lose H⁺</text><text x=\"250\" y=\"58\" text-anchor=\"middle\" class=\"ts\">fast</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"ts\">E⁺ can be NO₂⁺, Cl⁺ or CH₃⁺</text></svg>",
      "cap": "Make E⁺, attack, lose H⁺: only the first step changes"
    },
    {
      "move": "Count the π electrons",
      "how": "For any aromatic question, count the electrons in the ring's π system, including a lone pair or a negative charge in a p orbital, and test (4n + 2).",
      "eg": "The cyclopentadienyl anion, C₅H₅⁻, has 4 electrons from two C=C and 2 from the negative charge: 6, which is (4n + 2) with n = 1, so it is aromatic.",
      "fig": "<svg viewBox=\"0 0 300 140\"><polygon points=\"90,34 128,61.6 113.5,106.4 66.5,106.4 52,61.6\" class=\"fw\"/><polygon points=\"90,34 128,61.6 113.5,106.4 66.5,106.4 52,61.6\" class=\"k\"/><line x1=\"117.1\" y1=\"70\" x2=\"109.6\" y2=\"93.2\" class=\"a\"/><line x1=\"70.4\" y1=\"93.2\" x2=\"62.9\" y2=\"70\" class=\"a\"/><circle cx=\"85\" cy=\"25\" r=\"2.2\" class=\"ink\"/><circle cx=\"95\" cy=\"25\" r=\"2.2\" class=\"ink\"/><text x=\"108\" y=\"32\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"160\" y=\"50\" text-anchor=\"start\" class=\"to\">2 C=C: 4 e⁻</text><text x=\"160\" y=\"74\" text-anchor=\"start\" class=\"tn\">lone pair: 2 e⁻</text><text x=\"160\" y=\"100\" text-anchor=\"start\" class=\"tg\">total 6 = 4n + 2</text><text x=\"150\" y=\"134\" text-anchor=\"middle\" class=\"ts\">C₅H₅⁻ is aromatic (n = 1)</text></svg>",
      "cap": "Count the π electrons of the cyclopentadienyl anion"
    }
  ],
  "checks": [
    "Count C and H on both sides: an addition product holds every atom of both reactants; a substitution swaps one atom for another.",
    "The product of HX addition must come from the more stable carbocation; the peroxide effect applies to HBr only.",
    "Check molecular formulas against the families: alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂.",
    "Call a ring aromatic only if it is planar, cyclic, fully conjugated and has (4n + 2) π electrons."
  ],
  "life": {
    "examples": [
      {
        "title": "Hydrogenation of alkenes",
        "q": "But-2-ene is passed with hydrogen over finely divided nickel. Name the product and the type of reaction. How many moles of H₂ does one mole of a compound with three C=C bonds take up?",
        "life": "Vanaspati, the solid cooking fat sold in tins, is made by passing hydrogen through heated vegetable oil with a nickel catalyst. Some C=C bonds of the oil take up hydrogen, and the liquid oil becomes a soft solid.",
        "solve": "The real thing says hydrogen adds across C=C with a nickel catalyst, so an alkene should become an alkane. Prove it: CH₃–CH=CH–CH₃ + H₂ → CH₃–CH₂–CH₂–CH₃ (butane). It is an addition reaction (hydrogenation): one H₂ adds to each C=C, so a molecule with three C=C bonds takes up 3 mol of H₂ per mole if all of them are saturated.",
        "cap": "Each C=C of the oil takes up one H₂ on the nickel surface",
        "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"ts\">vegetable oil (liquid)</text><polyline points=\"30,48 56,34 82,48 108,34 134,48 160,34 186,48 212,34 238,48\" class=\"k\"/><line x1=\"108\" y1=\"34\" x2=\"134\" y2=\"48\" class=\"a\"/><line x1=\"109.5\" y1=\"40.5\" x2=\"127.7\" y2=\"50.3\" class=\"a\"/><text x=\"121\" y=\"66\" text-anchor=\"middle\" class=\"to\">C=C</text><line x1=\"150\" y1=\"70\" x2=\"150\" y2=\"94\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"162\" y=\"86\" text-anchor=\"start\" class=\"ts\">H₂, nickel, heat</text><polyline points=\"30,120 56,106 82,120 108,106 134,120 160,106 186,120 212,106 238,120\" class=\"k\"/><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">vanaspati: a soft solid</text></svg>"
      },
      {
        "title": "Combustion of alkanes",
        "q": "Write the balanced equation for the complete combustion of butane. How many litres of oxygen, at the same temperature and pressure, are needed to burn 1 L of butane completely?",
        "life": "LPG, the cooking gas in Indian kitchens, is mainly propane and butane. With enough air the stove burns with a blue flame; when the air holes are blocked, the flame turns yellow and leaves black soot on the vessel.",
        "solve": "The real thing says a clean blue flame needs plenty of oxygen, and too little leaves unburnt carbon. Prove it: C₄H₁₀ + 13/2 O₂ → 4CO₂ + 5H₂O, or 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O. The rule (3n + 1)/2 with n = 4 gives 6.5 mol O₂ per mole of butane. At the same temperature and pressure volume follows moles, so 1 L of butane needs 6.5 L of oxygen. With less oxygen, some carbon is left as soot (incomplete combustion).",
        "cap": "A blue flame needs about 6.5 volumes of oxygen for each volume of butane",
        "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"20\" y=\"40\" width=\"60\" height=\"100\" rx=\"14\" class=\"fn\"/><rect x=\"20\" y=\"40\" width=\"60\" height=\"100\" rx=\"14\" class=\"k\"/><rect x=\"42\" y=\"26\" width=\"16\" height=\"14\" class=\"fs\"/><rect x=\"42\" y=\"26\" width=\"16\" height=\"14\" class=\"k1\"/><text x=\"50\" y=\"86\" text-anchor=\"middle\" class=\"tn\">LPG</text><text x=\"50\" y=\"104\" text-anchor=\"middle\" class=\"ts\">C₃H₈</text><text x=\"50\" y=\"120\" text-anchor=\"middle\" class=\"ts\">C₄H₁₀</text><line x1=\"80\" y1=\"124\" x2=\"130\" y2=\"124\" class=\"k1\"/><rect x=\"130\" y=\"120\" width=\"50\" height=\"10\" class=\"fs\"/><rect x=\"130\" y=\"120\" width=\"50\" height=\"10\" class=\"k1\"/><path d=\"M155 118 C138 98 148 82 155 62 C162 82 172 98 155 118 Z\" class=\"fn\"/><path d=\"M155 118 C138 98 148 82 155 62 C162 82 172 98 155 118 Z\" class=\"k1\"/><text x=\"192\" y=\"60\" text-anchor=\"start\" class=\"tn\">1 L butane</text><text x=\"192\" y=\"78\" text-anchor=\"start\" class=\"to\">needs ? L O₂</text><text x=\"192\" y=\"108\" text-anchor=\"start\" class=\"ts\">too little air:</text><text x=\"192\" y=\"124\" text-anchor=\"start\" class=\"tr\">yellow, sooty</text><text x=\"155\" y=\"152\" text-anchor=\"middle\" class=\"tn\">blue flame</text></svg>"
      },
      {
        "title": "Preparing ethyne from calcium carbide",
        "q": "Calcium carbide reacts with water to give ethyne. Write the equation, and find the mass of ethyne formed from 6.4 g of CaC₂ (Ca = 40, C = 12, H = 1).",
        "life": "Some traders illegally ripen mangoes quickly with packets of calcium carbide: with the moisture in the air, the carbide gives off ethyne (acetylene) gas. Food-safety rules in India ban this.",
        "solve": "The real thing says the carbide needs only moisture to give the gas, so water must supply the hydrogen. Prove it: CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂. Molar mass of CaC₂ = 40 + 24 = 64 g/mol, so 6.4 g is 0.100 mol, which gives 0.100 mol of C₂H₂ (1 : 1). Molar mass of C₂H₂ = 26 g/mol, so the mass of ethyne is 0.100 × 26 = 2.6 g.",
        "cap": "Moisture reaches the carbide packet and ethyne gas comes off",
        "fig": "<svg viewBox=\"0 0 300 150\"><ellipse cx=\"54\" cy=\"64\" rx=\"20\" ry=\"12\" class=\"fo\"/><ellipse cx=\"54\" cy=\"64\" rx=\"20\" ry=\"12\" class=\"a\"/><ellipse cx=\"100\" cy=\"62\" rx=\"20\" ry=\"12\" class=\"fo\"/><ellipse cx=\"100\" cy=\"62\" rx=\"20\" ry=\"12\" class=\"a\"/><ellipse cx=\"146\" cy=\"64\" rx=\"20\" ry=\"12\" class=\"fo\"/><ellipse cx=\"146\" cy=\"64\" rx=\"20\" ry=\"12\" class=\"a\"/><rect x=\"20\" y=\"76\" width=\"160\" height=\"58\" class=\"fs\"/><rect x=\"20\" y=\"76\" width=\"160\" height=\"58\" class=\"k1\"/><rect x=\"70\" y=\"94\" width=\"60\" height=\"24\" class=\"fw\"/><rect x=\"70\" y=\"94\" width=\"60\" height=\"24\" class=\"k1\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" class=\"tn\">CaC₂</text><text x=\"100\" y=\"148\" text-anchor=\"middle\" class=\"ts\">mango crate</text><text x=\"100\" y=\"30\" text-anchor=\"middle\" class=\"ts\">moisture</text><line x1=\"100\" y1=\"36\" x2=\"100\" y2=\"48\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"240\" y=\"46\" text-anchor=\"middle\" class=\"tn\">CaC₂ + 2H₂O</text><line x1=\"240\" y1=\"56\" x2=\"240\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"240\" y=\"100\" text-anchor=\"middle\" class=\"tn\">Ca(OH)₂ + C₂H₂</text><text x=\"240\" y=\"124\" text-anchor=\"middle\" class=\"to\">ethyne gas</text></svg>"
      }
    ]
  }
};
