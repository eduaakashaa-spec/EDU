/* Chemistry Studio (Class 11), Chapter 7 Redox Reactions: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry11",
  "id": "ch7",
  "model": {
    "name": "Number, split, balance, count electrons",
    "idea": "Every redox question is about electrons moving from one species to another. Put an oxidation number on every atom, see who goes up and who goes down, balance each half, and use the rule that electrons lost always equal electrons gained.",
    "steps": [
      {
        "k": "Number every atom",
        "ask": "What is the oxidation number of each atom, on both sides of the arrow?",
        "tip": "Free elements are 0, F is always −1, O is −2 (except peroxides, superoxides and OF₂), H is +1 (−1 in metal hydrides). The numbers must add up to the charge on the species."
      },
      {
        "k": "Find who gives and who takes",
        "ask": "Which atom's number goes up, and which goes down?",
        "tip": "Up is oxidation (electrons lost): that species is the reducing agent. Down is reduction (electrons gained): that species is the oxidising agent. If nothing changes, the reaction is not redox."
      },
      {
        "k": "Split into two halves",
        "ask": "What is the oxidation half and what is the reduction half?",
        "tip": "Write each half separately. In a disproportionation the same species appears in both halves."
      },
      {
        "k": "Balance each half",
        "ask": "Have I balanced the main atom, then O with H₂O, then H with H⁺, then charge with electrons?",
        "tip": "In a basic medium, add as many OH⁻ as there are H⁺ to both sides at the end, and cancel the water."
      },
      {
        "k": "Match the electrons",
        "ask": "How many electrons does each half move, and what do I multiply by to make them equal?",
        "tip": "The same idea answers titration questions: moles of electrons given equal moles of electrons taken."
      },
      {
        "k": "Check atoms and charge",
        "ask": "Do the atoms and the total charge both balance, with no electrons left over?",
        "tip": "An equation can balance in atoms and still be wrong in charge. Charge is the quickest check."
      }
    ],
    "cues": [
      [
        "is this reaction a redox reaction?",
        "write the oxidation numbers; if none of them changes, it is not redox"
      ],
      [
        "the oxidation number comes out as a fraction or above the group maximum",
        "it is an average over different atoms, or the formula hides a peroxide (O–O) group: look at the structure"
      ],
      [
        "balance in a basic medium",
        "balance as if in acid, then add one OH⁻ to both sides for every H⁺ and cancel the water"
      ],
      [
        "the same element is both oxidised and reduced",
        "disproportionation: write the same species in both half-reactions"
      ],
      [
        "volume or molarity in a KMnO₄ or K₂Cr₂O₇ titration",
        "electrons lost = electrons gained: 5 per MnO₄⁻ in acid, 3 in neutral or weakly basic solution, 6 per Cr₂O₇²⁻"
      ],
      [
        "will metal X displace metal Y from its salt solution?",
        "competition for electrons: the metal that gives up electrons more readily (Zn before Cu before Ag) displaces the other"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><path d=\"M75 36 C110 4 190 4 225 36\" class=\"a\"/><line x1=\"219\" y1=\"31\" x2=\"225\" y2=\"36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"33\" text-anchor=\"middle\" class=\"to\">electrons</text><rect x=\"15\" y=\"40\" width=\"120\" height=\"70\" rx=\"8\" class=\"fo\"/><rect x=\"15\" y=\"40\" width=\"120\" height=\"70\" rx=\"8\" class=\"k1\"/><text x=\"75\" y=\"62\" text-anchor=\"middle\" class=\"tn\">reducing agent</text><text x=\"75\" y=\"80\" text-anchor=\"middle\" class=\"to\">ON goes up</text><text x=\"75\" y=\"98\" text-anchor=\"middle\" class=\"ts\">Fe²⁺ → Fe³⁺</text><rect x=\"165\" y=\"40\" width=\"120\" height=\"70\" rx=\"8\" class=\"fn\"/><rect x=\"165\" y=\"40\" width=\"120\" height=\"70\" rx=\"8\" class=\"k1\"/><text x=\"225\" y=\"62\" text-anchor=\"middle\" class=\"tn\">oxidising agent</text><text x=\"225\" y=\"80\" text-anchor=\"middle\" class=\"tn\">ON goes down</text><text x=\"225\" y=\"98\" text-anchor=\"middle\" class=\"ts\">MnO₄⁻ → Mn²⁺</text><text x=\"75\" y=\"130\" text-anchor=\"middle\" class=\"ts\">is oxidised: loses e⁻</text><text x=\"225\" y=\"130\" text-anchor=\"middle\" class=\"ts\">is reduced: gains e⁻</text><rect x=\"50\" y=\"146\" width=\"200\" height=\"32\" rx=\"8\" class=\"fg\"/><rect x=\"50\" y=\"146\" width=\"200\" height=\"32\" rx=\"8\" class=\"g\"/><text x=\"150\" y=\"167\" text-anchor=\"middle\" class=\"tg\">e⁻ lost = e⁻ gained</text></svg>",
    "cap": "Electrons leave the reducing agent and go to the oxidising agent: lost equals gained"
  },
  "critical": [
    {
      "type": "why",
      "q": "H₂O₂ can act as an oxidising agent and also as a reducing agent, but KMnO₄ acts only as an oxidising agent. Why?",
      "hint": "Find the oxidation number of O in H₂O₂ and of Mn in KMnO₄. Can each of them go both up and down from there?",
      "answer": "In H₂O₂ oxygen is at −1, between its lowest common value (−2, in water) and 0 (in O₂). So it can be reduced to −2 (acting as an oxidising agent) or oxidised to 0 (acting as a reducing agent). In KMnO₄ manganese is at +7, its highest possible value, because it has only seven valence electrons. It cannot be oxidised further, so it can only be reduced, which makes it only an oxidising agent.",
      "fig": "<svg viewBox=\"0 0 300 192\"><line x1=\"70\" y1=\"140\" x2=\"70\" y2=\"40\" class=\"k1\"/><line x1=\"66\" y1=\"40\" x2=\"74\" y2=\"40\" class=\"k1\"/><text x=\"62\" y=\"44\" text-anchor=\"end\" class=\"ts\">0</text><line x1=\"66\" y1=\"90\" x2=\"74\" y2=\"90\" class=\"k1\"/><text x=\"62\" y=\"94\" text-anchor=\"end\" class=\"ts\">−1</text><line x1=\"66\" y1=\"140\" x2=\"74\" y2=\"140\" class=\"k1\"/><text x=\"62\" y=\"144\" text-anchor=\"end\" class=\"ts\">−2</text><text x=\"78\" y=\"44\" text-anchor=\"start\" class=\"ts\">O₂</text><text x=\"78\" y=\"144\" text-anchor=\"start\" class=\"ts\">H₂O</text><text x=\"70\" y=\"166\" text-anchor=\"middle\" class=\"tn\">O in H₂O₂ = ?</text><line x1=\"210\" y1=\"140\" x2=\"210\" y2=\"40\" class=\"k1\"/><line x1=\"206\" y1=\"40\" x2=\"214\" y2=\"40\" class=\"k1\"/><text x=\"202\" y=\"44\" text-anchor=\"end\" class=\"ts\">+7</text><line x1=\"206\" y1=\"140\" x2=\"214\" y2=\"140\" class=\"k1\"/><text x=\"202\" y=\"144\" text-anchor=\"end\" class=\"ts\">0</text><text x=\"218\" y=\"44\" text-anchor=\"start\" class=\"ts\">highest</text><text x=\"218\" y=\"144\" text-anchor=\"start\" class=\"ts\">Mn metal</text><text x=\"210\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Mn in KMnO₄ = ?</text><text x=\"150\" y=\"186\" text-anchor=\"middle\" class=\"ts\">Can each one go both up and down?</text></svg>",
      "cap": "Find where each atom sits on its own ladder"
    },
    {
      "type": "predict",
      "q": "A clean iron nail is left in blue copper(II) sulphate solution for an hour. Predict what you will see, and say which species is oxidised and which is reduced.",
      "hint": "Which metal gives up its electrons more readily, iron or copper? Think of what the blue colour comes from.",
      "answer": "A red-brown layer of copper forms on the nail, and the blue colour fades (the solution turns pale green as Fe²⁺ forms). Iron gives up electrons more readily than copper: Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s). Iron goes from 0 to +2, so it is oxidised (the reducing agent); copper goes from +2 to 0, so Cu²⁺ is reduced (the oxidising agent).",
      "fig": "<svg viewBox=\"0 0 290 180\"><path d=\"M80 70V150H210V70Z\" class=\"fn\"/><path d=\"M76 40h4v110h130v-110h4\" class=\"k\"/><rect x=\"128\" y=\"18\" width=\"30\" height=\"6\" class=\"fs\"/><rect x=\"128\" y=\"18\" width=\"30\" height=\"6\" class=\"k1\"/><rect x=\"139\" y=\"24\" width=\"8\" height=\"104\" class=\"fs\"/><rect x=\"139\" y=\"24\" width=\"8\" height=\"104\" class=\"k1\"/><path d=\"M139 128 L143 140 L147 128 Z\" class=\"fs\"/><path d=\"M139 128 L143 140 L147 128 Z\" class=\"k1\"/><text x=\"165\" y=\"22\" text-anchor=\"start\" class=\"tn\">iron nail</text><text x=\"220\" y=\"98\" text-anchor=\"start\" class=\"tn\">Cu²⁺(aq)</text><text x=\"220\" y=\"114\" text-anchor=\"start\" class=\"ts\">blue</text><text x=\"145\" y=\"172\" text-anchor=\"middle\" class=\"t\">What will you see after an hour?</text></svg>",
      "cap": "An iron nail standing in copper(II) sulphate solution"
    },
    {
      "type": "flaw",
      "q": "A student balances MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in acid as MnO₄⁻ + Fe²⁺ + 8H⁺ → Mn²⁺ + Fe³⁺ + 4H₂O and says it is correct because every atom balances. Where is the flaw?",
      "hint": "Add up the charges on each side. Then count how many electrons one Mn takes and one Fe gives.",
      "answer": "The charge does not balance: the left side is −1 + 2 + 8 = +9 and the right side is +2 + 3 = +5. The electrons tell why: Mn goes from +7 to +2 and takes 5 electrons, but each Fe goes from +2 to +3 and gives only 1. So five Fe²⁺ are needed for each MnO₄⁻: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, with charge +17 on both sides.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"8\" y=\"30\" width=\"130\" height=\"82\" rx=\"8\" class=\"fs\"/><rect x=\"8\" y=\"30\" width=\"130\" height=\"82\" rx=\"8\" class=\"k1\"/><text x=\"36\" y=\"58\" text-anchor=\"middle\" class=\"tn\">MnO₄⁻</text><text x=\"78\" y=\"58\" text-anchor=\"middle\" class=\"tn\">Fe²⁺</text><text x=\"116\" y=\"58\" text-anchor=\"middle\" class=\"tn\">8H⁺</text><text x=\"36\" y=\"80\" text-anchor=\"middle\" class=\"t\">−1</text><text x=\"78\" y=\"80\" text-anchor=\"middle\" class=\"t\">+2</text><text x=\"116\" y=\"80\" text-anchor=\"middle\" class=\"t\">+8</text><text x=\"73\" y=\"102\" text-anchor=\"middle\" class=\"to\">sum = ?</text><line x1=\"140\" y1=\"70\" x2=\"160\" y2=\"70\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"162\" y=\"30\" width=\"130\" height=\"82\" rx=\"8\" class=\"fs\"/><rect x=\"162\" y=\"30\" width=\"130\" height=\"82\" rx=\"8\" class=\"k1\"/><text x=\"184\" y=\"58\" text-anchor=\"middle\" class=\"tn\">Mn²⁺</text><text x=\"226\" y=\"58\" text-anchor=\"middle\" class=\"tn\">Fe³⁺</text><text x=\"268\" y=\"58\" text-anchor=\"middle\" class=\"tn\">4H₂O</text><text x=\"184\" y=\"80\" text-anchor=\"middle\" class=\"t\">+2</text><text x=\"226\" y=\"80\" text-anchor=\"middle\" class=\"t\">+3</text><text x=\"268\" y=\"80\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"227\" y=\"102\" text-anchor=\"middle\" class=\"to\">sum = ?</text><text x=\"150\" y=\"138\" text-anchor=\"middle\" class=\"t\">Atoms balance. Does the charge?</text></svg>",
      "cap": "Write the charge under every species, then add each side"
    },
    {
      "type": "whatif",
      "q": "A solution of a reducing agent needs 15.0 mL of a KMnO₄ solution when the titration is done in dilute H₂SO₄. What if the same titration were done in a neutral solution, where MnO₄⁻ is reduced to MnO₂? Would you need more or less KMnO₄?",
      "hint": "How many electrons does one MnO₄⁻ take when it becomes Mn²⁺, and how many when it becomes MnO₂? The reducing agent gives the same number of electrons both times.",
      "answer": "More. In acid each MnO₄⁻ takes 5 electrons (+7 to +2); in neutral solution it takes only 3 (+7 to +4). The reducing agent gives the same number of electrons, so you need 5/3 times as many MnO₄⁻ ions: $15.0 \\times \\dfrac{5}{3} = 25.0$ mL. This is one reason the medium must always be stated in a titration.",
      "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"60\" y1=\"135\" x2=\"60\" y2=\"30\" class=\"k1\"/><line x1=\"56\" y1=\"30\" x2=\"64\" y2=\"30\" class=\"k1\"/><text x=\"52\" y=\"34\" text-anchor=\"end\" class=\"ts\">+7</text><line x1=\"56\" y1=\"75\" x2=\"64\" y2=\"75\" class=\"k1\"/><text x=\"52\" y=\"79\" text-anchor=\"end\" class=\"ts\">+4</text><line x1=\"56\" y1=\"105\" x2=\"64\" y2=\"105\" class=\"k1\"/><text x=\"52\" y=\"109\" text-anchor=\"end\" class=\"ts\">+2</text><line x1=\"56\" y1=\"135\" x2=\"64\" y2=\"135\" class=\"k1\"/><text x=\"52\" y=\"139\" text-anchor=\"end\" class=\"ts\">0</text><line x1=\"60\" y1=\"75\" x2=\"160\" y2=\"75\" class=\"m d\"/><line x1=\"60\" y1=\"105\" x2=\"100\" y2=\"105\" class=\"m d\"/><line x1=\"94\" y1=\"30\" x2=\"94\" y2=\"102\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"102\" y=\"62\" text-anchor=\"start\" class=\"to\">? e⁻</text><text x=\"102\" y=\"122\" text-anchor=\"start\" class=\"to\">acid: Mn²⁺</text><line x1=\"160\" y1=\"30\" x2=\"160\" y2=\"72\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"168\" y=\"52\" text-anchor=\"start\" class=\"tn\">? e⁻</text><text x=\"168\" y=\"92\" text-anchor=\"start\" class=\"tn\">neutral: MnO₂</text><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"tn\">MnO₄⁻</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"ts\">The reducing agent gives the same electrons</text></svg>",
      "cap": "Same start, two different ends for manganese"
    },
    {
      "type": "compare",
      "q": "Compare these two decompositions: 2KClO₃ → 2KCl + 3O₂ and CaCO₃ → CaO + CO₂. Both break one compound into simpler ones. Is each one redox?",
      "hint": "Do not decide from the type of reaction. Write the oxidation number of every atom before and after.",
      "answer": "The first is redox: Cl goes from +5 in KClO₃ to −1 in KCl (reduced) and O goes from −2 to 0 in O₂ (oxidised). The second is not redox: Ca stays +2, C stays +4 and O stays −2. So the type of reaction (decomposition, combination) does not decide whether it is redox; only a change in oxidation number does."
    },
    {
      "type": "why",
      "q": "Oxygen has the oxidation number −2 in H₂O but +2 in OF₂. Why does the same element get opposite signs?",
      "hint": "Oxidation number gives the shared electrons of each bond to one of the two atoms. Which one? Compare O with H, and O with F.",
      "answer": "In counting oxidation numbers, the shared pair of each bond is given to the more electronegative atom. In H₂O, oxygen is more electronegative than hydrogen, so it takes both pairs and gets −2. In OF₂, fluorine is more electronegative than oxygen, so each F takes a pair and oxygen is left at +2. Fluorine is the most electronegative element, which is why it is −1 in every compound.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"75\" y1=\"52\" x2=\"45\" y2=\"90\" class=\"k1\"/><line x1=\"75\" y1=\"52\" x2=\"105\" y2=\"90\" class=\"k1\"/><circle cx=\"75\" cy=\"52\" r=\"14\" class=\"fn\"/><circle cx=\"75\" cy=\"52\" r=\"14\" class=\"k\"/><text x=\"75\" y=\"56\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"45\" cy=\"92\" r=\"11\" class=\"fw\"/><circle cx=\"45\" cy=\"92\" r=\"11\" class=\"k1\"/><text x=\"45\" y=\"96\" text-anchor=\"middle\" class=\"tn\">H</text><circle cx=\"105\" cy=\"92\" r=\"11\" class=\"fw\"/><circle cx=\"105\" cy=\"92\" r=\"11\" class=\"k1\"/><text x=\"105\" y=\"96\" text-anchor=\"middle\" class=\"tn\">H</text><text x=\"75\" y=\"28\" text-anchor=\"middle\" class=\"ts\">3.5</text><text x=\"45\" y=\"118\" text-anchor=\"middle\" class=\"ts\">2.1</text><text x=\"105\" y=\"118\" text-anchor=\"middle\" class=\"ts\">2.1</text><text x=\"75\" y=\"142\" text-anchor=\"middle\" class=\"tn\">H₂O</text><line x1=\"225\" y1=\"52\" x2=\"195\" y2=\"90\" class=\"k1\"/><line x1=\"225\" y1=\"52\" x2=\"255\" y2=\"90\" class=\"k1\"/><circle cx=\"225\" cy=\"52\" r=\"14\" class=\"fn\"/><circle cx=\"225\" cy=\"52\" r=\"14\" class=\"k\"/><text x=\"225\" y=\"56\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"195\" cy=\"92\" r=\"11\" class=\"fo\"/><circle cx=\"195\" cy=\"92\" r=\"11\" class=\"a\"/><text x=\"195\" y=\"96\" text-anchor=\"middle\" class=\"tn\">F</text><circle cx=\"255\" cy=\"92\" r=\"11\" class=\"fo\"/><circle cx=\"255\" cy=\"92\" r=\"11\" class=\"a\"/><text x=\"255\" y=\"96\" text-anchor=\"middle\" class=\"tn\">F</text><text x=\"225\" y=\"28\" text-anchor=\"middle\" class=\"ts\">3.5</text><text x=\"195\" y=\"118\" text-anchor=\"middle\" class=\"ts\">4.0</text><text x=\"255\" y=\"118\" text-anchor=\"middle\" class=\"ts\">4.0</text><text x=\"225\" y=\"142\" text-anchor=\"middle\" class=\"tn\">OF₂</text></svg>",
      "cap": "Electronegativity (Pauling): F 4.0, O 3.5, H 2.1"
    },
    {
      "type": "real",
      "q": "Silver spoons and anklets slowly turn black in air, especially near gas from rotting eggs or burning fuel. The black layer is silver sulphide, Ag₂S. Is the silver oxidised or reduced? What is the other half of the redox reaction?",
      "hint": "Find the oxidation number of Ag in Ag₂S. The reaction is 4Ag + 2H₂S + O₂ → 2Ag₂S + 2H₂O. Which atom takes the electrons that silver loses?",
      "answer": "In Ag₂S silver is +1, up from 0 in the metal, so silver is oxidised: it loses electrons. Sulphur stays at −2 (in H₂S and in Ag₂S) and hydrogen stays +1, so they are not the ones that take the electrons. Oxygen goes from 0 in O₂ to −2 in water, so O₂ is reduced: it is the oxidising agent. Tarnishing is a slow redox reaction."
    },
    {
      "type": "predict",
      "q": "Chlorine water is added to colourless KBr solution in one test tube, and bromine water is added to colourless KCl solution in another. Predict what you will see in each.",
      "hint": "A halogen can take electrons only from the halide of a halogen that holds electrons less strongly. Which is the stronger oxidising agent, Cl₂ or Br₂?",
      "answer": "With KBr, the solution turns yellow-orange because bromine is set free: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Chlorine is the stronger oxidising agent, so it takes electrons from Br⁻. With KCl, nothing new happens (only the colour of the added bromine water is seen): Br₂ cannot take electrons from Cl⁻. The order F₂ > Cl₂ > Br₂ > I₂ tells which halogen displaces which.",
      "fig": "<svg viewBox=\"0 0 300 182\"><path d=\"M80 80V125A15 15 0 0 0 110 125V80Z\" class=\"fw\"/><path d=\"M80 30V125A15 15 0 0 0 110 125V30\" class=\"k\"/><line x1=\"80\" y1=\"80\" x2=\"110\" y2=\"80\" class=\"m\"/><text x=\"95\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Cl₂ water</text><text x=\"95\" y=\"158\" text-anchor=\"middle\" class=\"t\">KBr(aq)</text><text x=\"95\" y=\"118\" text-anchor=\"middle\" class=\"to\">?</text><path d=\"M190 80V125A15 15 0 0 0 220 125V80Z\" class=\"fw\"/><path d=\"M190 30V125A15 15 0 0 0 220 125V30\" class=\"k\"/><line x1=\"190\" y1=\"80\" x2=\"220\" y2=\"80\" class=\"m\"/><text x=\"205\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Br₂ water</text><text x=\"205\" y=\"158\" text-anchor=\"middle\" class=\"t\">KCl(aq)</text><text x=\"205\" y=\"118\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"177\" text-anchor=\"middle\" class=\"ts\">Which tube shows a new colour?</text></svg>",
      "cap": "Two halogen waters, two halide solutions"
    }
  ],
  "worked": [
    {
      "title": "Standardising KMnO₄ with oxalic acid",
      "level": "Board 3 marks · JEE Main",
      "q": "0.630 g of oxalic acid crystals (H₂C₂O₄·2H₂O, molar mass 126 g/mol) is dissolved in water to make exactly 100 mL of solution. 20.0 mL of this solution, warmed and acidified with dilute H₂SO₄, needs 16.0 mL of KMnO₄ solution to reach the end point. Find the molarity of the KMnO₄ solution.",
      "hard": "Three traps sit in one question: the mole ratio is 2 : 5 and not 1 : 1, the molar mass must include the water of crystallisation, and only 20 mL of the 100 mL solution is titrated.",
      "steps": [
        {
          "move": "Read",
          "think": "The oxalic acid was weighed, so it is the standard I know fully. I need the moles of MnO₄⁻ used, and I can only get them from the moles of oxalate through the balanced equation.",
          "write": "Find: molarity of KMnO₄. Known: oxalic acid (weighed)."
        },
        {
          "move": "Recall",
          "think": "Mn goes from +7 to +2, so each MnO₄⁻ takes 5 electrons. In C₂O₄²⁻ each C is +3 and becomes +4 in CO₂: 2 electrons per oxalate. Equal electrons need 2 MnO₄⁻ for 5 oxalate. I will not assume 1 : 1.",
          "write": "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O, so MnO₄⁻ : C₂O₄²⁻ = 2 : 5",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"20\" width=\"125\" height=\"50\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"20\" width=\"125\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"72\" y=\"40\" text-anchor=\"middle\" class=\"tn\">MnO₄⁻ takes 5e⁻</text><text x=\"72\" y=\"60\" text-anchor=\"middle\" class=\"ts\">× 2 = 10e⁻</text><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"165\" y=\"20\" width=\"125\" height=\"50\" rx=\"8\" class=\"fo\"/><rect x=\"165\" y=\"20\" width=\"125\" height=\"50\" rx=\"8\" class=\"k1\"/><text x=\"227\" y=\"40\" text-anchor=\"middle\" class=\"to\">C₂O₄²⁻ gives 2e⁻</text><text x=\"227\" y=\"60\" text-anchor=\"middle\" class=\"ts\">× 5 = 10e⁻</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tg\">MnO₄⁻ : C₂O₄²⁻ = 2 : 5</text></svg>",
          "cap": "Equal electrons fix the ratio"
        },
        {
          "move": "Do",
          "think": "Use 126, the molar mass of the crystals, because the crystals are what was weighed. Then take one fifth, because only 20 mL of the 100 mL was used.",
          "write": "$n = \\dfrac{0.630}{126} = 5.00 \\times 10^{-3}$ mol in 100 mL; in 20.0 mL: $1.00 \\times 10^{-3}$ mol",
          "fig": "<svg viewBox=\"0 0 300 96\"><rect x=\"10\" y=\"25\" width=\"120\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"10\" y=\"25\" width=\"120\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"70\" y=\"44\" text-anchor=\"middle\" class=\"tn\">100 mL</text><text x=\"70\" y=\"62\" text-anchor=\"middle\" class=\"ts\">5.00 × 10⁻³ mol</text><line x1=\"134\" y1=\"48\" x2=\"166\" y2=\"48\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"38\" text-anchor=\"middle\" class=\"to\">× 1/5</text><rect x=\"170\" y=\"25\" width=\"120\" height=\"46\" rx=\"8\" class=\"fg\"/><rect x=\"170\" y=\"25\" width=\"120\" height=\"46\" rx=\"8\" class=\"g\"/><text x=\"230\" y=\"44\" text-anchor=\"middle\" class=\"tn\">20.0 mL</text><text x=\"230\" y=\"62\" text-anchor=\"middle\" class=\"tg\">1.00 × 10⁻³ mol</text></svg>",
          "cap": "Only a fifth of the solution goes into the flask"
        },
        {
          "move": "Do",
          "think": "Now the ratio, then divide by the volume in litres.",
          "write": "$n(\\text{MnO}_4^-) = \\dfrac{2}{5} \\times 1.00 \\times 10^{-3} = 4.00 \\times 10^{-4}$ mol; $M = \\dfrac{4.00 \\times 10^{-4}}{0.0160} = 0.0250$ mol/L"
        },
        {
          "move": "Check",
          "think": "Electrons given by the oxalate must equal electrons taken by the permanganate. Oxalate gives $1.00 \\times 10^{-3} \\times 2$; permanganate takes $4.00 \\times 10^{-4} \\times 5$. Both are $2.00 \\times 10^{-3}$ mol. The end point is the first permanent pale pink, so no indicator was needed.",
          "write": "$2.00 \\times 10^{-3}$ mol e⁻ given $= 2.00 \\times 10^{-3}$ mol e⁻ taken ✓"
        }
      ],
      "answer": "The KMnO₄ solution is 0.0250 M (0.0250 mol/L).",
      "carry": "In every redox titration, moles of electrons given equal moles of electrons taken. Get the mole ratio from the electron counts (5 per MnO₄⁻ in acid, 2 per oxalate), never assume 1 : 1, and use the molar mass of exactly what was weighed.",
      "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"60\" y=\"15\" width=\"16\" height=\"105\" class=\"fn\"/><rect x=\"60\" y=\"15\" width=\"16\" height=\"105\" class=\"k1\"/><path d=\"M62 120 L68 132 L74 120\" class=\"k1\"/><text x=\"84\" y=\"36\" text-anchor=\"start\" class=\"tn\">KMnO₄</text><text x=\"84\" y=\"52\" text-anchor=\"start\" class=\"ts\">16.0 mL used</text><text x=\"84\" y=\"68\" text-anchor=\"start\" class=\"to\">M = ?</text><path d=\"M62 140 V152 L38 190 H98 L74 152 V140\" class=\"fs\"/><path d=\"M62 140 V152 L38 190 H98 L74 152 V140\" class=\"k\"/><rect x=\"224\" y=\"80\" width=\"12\" height=\"45\" class=\"fw\"/><rect x=\"224\" y=\"80\" width=\"12\" height=\"45\" class=\"k1\"/><circle cx=\"230\" cy=\"150\" r=\"28\" class=\"fs\"/><circle cx=\"230\" cy=\"150\" r=\"28\" class=\"k\"/><text x=\"230\" y=\"154\" text-anchor=\"middle\" class=\"ts\">100 mL</text><text x=\"230\" y=\"195\" text-anchor=\"middle\" class=\"ts\">0.630 g oxalic acid</text><line x1=\"196\" y1=\"146\" x2=\"106\" y2=\"168\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"to\">20.0 mL</text></svg>",
      "cap": "Weigh, make up to 100 mL, titrate 20.0 mL against KMnO₄"
    },
    {
      "title": "Balancing in a basic medium",
      "level": "Board 5 marks · JEE Main",
      "q": "Balance the following equation in basic solution by the half-reaction (ion–electron) method: Cr(OH)₄⁻(aq) + H₂O₂(aq) → CrO₄²⁻(aq) + H₂O(l).",
      "hard": "There is no H⁺ allowed in the answer, and H₂O₂ looks like a reducing agent but is the oxidising agent here. Adding OH⁻ to only one side is the commonest slip.",
      "steps": [
        {
          "move": "Read",
          "think": "First the oxidation numbers. Cr in Cr(OH)₄⁻: x + 4(−2) + 4(+1) = −1, so +3. Cr in CrO₄²⁻: x + 4(−2) = −2, so +6. O in H₂O₂ is −1 and in H₂O is −2. So chromium is oxidised and H₂O₂ is reduced: H₂O₂ is the oxidising agent here.",
          "write": "Cr: +3 → +6 (oxidised, 3e⁻). O: −1 → −2 (reduced, 1e⁻ per O, 2e⁻ per H₂O₂).",
          "fig": "<svg viewBox=\"0 0 300 146\"><line x1=\"70\" y1=\"105\" x2=\"70\" y2=\"30\" class=\"k1\"/><line x1=\"66\" y1=\"30\" x2=\"74\" y2=\"30\" class=\"k1\"/><text x=\"62\" y=\"34\" text-anchor=\"end\" class=\"ts\">+6</text><line x1=\"66\" y1=\"105\" x2=\"74\" y2=\"105\" class=\"k1\"/><text x=\"62\" y=\"109\" text-anchor=\"end\" class=\"ts\">+3</text><line x1=\"88\" y1=\"103\" x2=\"88\" y2=\"34\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"96\" y=\"72\" text-anchor=\"start\" class=\"to\">Cr: 3e⁻ lost</text><text x=\"70\" y=\"122\" text-anchor=\"middle\" class=\"tn\">Cr</text><line x1=\"195\" y1=\"100\" x2=\"195\" y2=\"40\" class=\"k1\"/><line x1=\"191\" y1=\"40\" x2=\"199\" y2=\"40\" class=\"k1\"/><text x=\"187\" y=\"44\" text-anchor=\"end\" class=\"ts\">−1</text><line x1=\"191\" y1=\"100\" x2=\"199\" y2=\"100\" class=\"k1\"/><text x=\"187\" y=\"104\" text-anchor=\"end\" class=\"ts\">−2</text><line x1=\"212\" y1=\"42\" x2=\"212\" y2=\"96\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"219\" y=\"72\" text-anchor=\"start\" class=\"tn\">1e⁻ per O</text><text x=\"195\" y=\"122\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">H₂O₂ has 2 O, so it takes 2e⁻</text></svg>",
          "cap": "Chromium goes up, oxygen comes down"
        },
        {
          "move": "Do",
          "think": "Oxidation half. Oxygen already balances (4 and 4). Hydrogen: 4 on the left, none on the right, so add 4H⁺ on the right. Charge: −1 on the left, +2 on the right, so add 3e⁻ on the right. Now switch to base: add 4OH⁻ to both sides and turn 4H⁺ + 4OH⁻ into 4H₂O.",
          "write": "Cr(OH)₄⁻ + 4OH⁻ → CrO₄²⁻ + 4H₂O + 3e⁻"
        },
        {
          "move": "Do",
          "think": "Reduction half. H₂O₂ → 2H₂O balances O; add 2H⁺ on the left for H, and 2e⁻ for the charge. In base, add 2OH⁻ to both sides and cancel the water.",
          "write": "H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O, which in base becomes H₂O₂ + 2e⁻ → 2OH⁻"
        },
        {
          "move": "Do",
          "think": "The halves move 3 and 2 electrons. The lowest common number is 6, so multiply the oxidation by 2 and the reduction by 3, add, and cancel the OH⁻ that appears on both sides (8 on the left, 6 on the right).",
          "write": "2Cr(OH)₄⁻ + 3H₂O₂ + 2OH⁻ → 2CrO₄²⁻ + 8H₂O",
          "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"10\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"72\" y=\"39\" text-anchor=\"middle\" class=\"to\">oxidation: 3e⁻</text><text x=\"72\" y=\"57\" text-anchor=\"middle\" class=\"ts\">× 2 = 6e⁻</text><text x=\"150\" y=\"48\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"165\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"165\" y=\"20\" width=\"125\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"227\" y=\"39\" text-anchor=\"middle\" class=\"tn\">reduction: 2e⁻</text><text x=\"227\" y=\"57\" text-anchor=\"middle\" class=\"ts\">× 3 = 6e⁻</text><text x=\"150\" y=\"88\" text-anchor=\"middle\" class=\"ts\">Add, then cancel the OH⁻ on both sides</text></svg>",
          "cap": "Make the electrons equal, then add"
        },
        {
          "move": "Check",
          "think": "Count everything. Cr: 2 and 2. O: 8 + 6 + 2 = 16 on the left, 8 + 8 = 16 on the right. H: 8 + 6 + 2 = 16 and 16. Charge: −2 − 2 = −4 on the left, −4 on the right. Electrons: 2 × 3 = 6 lost, 3 × 2 = 6 gained. No H⁺ left, as a basic answer needs.",
          "write": "Cr 2 = 2, O 16 = 16, H 16 = 16, charge −4 = −4 ✓",
          "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"30\" y=\"10\" width=\"260\" height=\"110\" class=\"fw\"/><rect x=\"30\" y=\"10\" width=\"260\" height=\"110\" class=\"k1\"/><path d=\"M30 32H290 M30 54H290 M30 76H290 M30 98H290 M90 10V120 M190 10V120\" class=\"k1\"/><text x=\"140\" y=\"26\" text-anchor=\"middle\" class=\"tn\">left</text><text x=\"240\" y=\"26\" text-anchor=\"middle\" class=\"tn\">right</text><text x=\"60\" y=\"48\" text-anchor=\"middle\" class=\"tn\">Cr</text><text x=\"140\" y=\"48\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"240\" y=\"48\" text-anchor=\"middle\" class=\"tg\">2 ✓</text><text x=\"60\" y=\"70\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"140\" y=\"70\" text-anchor=\"middle\" class=\"t\">8+6+2 = 16</text><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"tg\">8+8 = 16 ✓</text><text x=\"60\" y=\"92\" text-anchor=\"middle\" class=\"tn\">H</text><text x=\"140\" y=\"92\" text-anchor=\"middle\" class=\"t\">8+6+2 = 16</text><text x=\"240\" y=\"92\" text-anchor=\"middle\" class=\"tg\">16 ✓</text><text x=\"60\" y=\"114\" text-anchor=\"middle\" class=\"tn\">charge</text><text x=\"140\" y=\"114\" text-anchor=\"middle\" class=\"t\">−2−2 = −4</text><text x=\"240\" y=\"114\" text-anchor=\"middle\" class=\"tg\">−4 ✓</text></svg>",
          "cap": "Every count matches"
        }
      ],
      "answer": "2Cr(OH)₄⁻(aq) + 3H₂O₂(aq) + 2OH⁻(aq) → 2CrO₄²⁻(aq) + 8H₂O(l)",
      "carry": "In a basic medium, balance each half exactly as in acid, then add one OH⁻ to both sides for every H⁺, combine H⁺ + OH⁻ into water and cancel. Always finish with a count of atoms and of charge.",
      "fig": "<svg viewBox=\"0 0 300 90\"><rect x=\"20\" y=\"14\" width=\"260\" height=\"62\" rx=\"8\" class=\"fs\"/><rect x=\"20\" y=\"14\" width=\"260\" height=\"62\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"40\" text-anchor=\"middle\" class=\"tn\">Cr(OH)₄⁻ + H₂O₂ → CrO₄²⁻ + H₂O</text><text x=\"150\" y=\"62\" text-anchor=\"middle\" class=\"ts\">basic: the final answer may not contain H⁺</text></svg>",
      "cap": "One reaction, basic solution"
    },
    {
      "title": "White phosphorus in alkali: one element, two ways",
      "level": "Board 3 marks · JEE Main",
      "q": "White phosphorus reacts with hot sodium hydroxide solution: P₄(s) + OH⁻(aq) → PH₃(g) + H₂PO₂⁻(aq). Show that this is a disproportionation reaction, balance it, and find the ratio of phosphorus atoms oxidised to phosphorus atoms reduced.",
      "hard": "Only one element changes, so there seem to be no separate oxidising and reducing agents. The trick is to write P₄ in both half-reactions.",
      "steps": [
        {
          "move": "Read",
          "think": "Oxidation numbers: P₄ is an element, so 0. PH₃: x + 3(+1) = 0, so −3. H₂PO₂⁻: 2(+1) + x + 2(−2) = −1, so +1. Phosphorus goes both down and up from the same starting state.",
          "write": "P: 0 → −3 (reduced) and 0 → +1 (oxidised): disproportionation",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"70\" y1=\"130\" x2=\"70\" y2=\"30\" class=\"k1\"/><line x1=\"66\" y1=\"30\" x2=\"74\" y2=\"30\" class=\"k1\"/><text x=\"62\" y=\"34\" text-anchor=\"end\" class=\"ts\">+1</text><line x1=\"66\" y1=\"55\" x2=\"74\" y2=\"55\" class=\"k1\"/><text x=\"62\" y=\"59\" text-anchor=\"end\" class=\"ts\">0</text><line x1=\"66\" y1=\"130\" x2=\"74\" y2=\"130\" class=\"k1\"/><text x=\"62\" y=\"134\" text-anchor=\"end\" class=\"ts\">−3</text><circle cx=\"70\" cy=\"55\" r=\"5\" class=\"dot\"/><text x=\"110\" y=\"60\" text-anchor=\"start\" class=\"tn\">P₄</text><line x1=\"96\" y1=\"52\" x2=\"96\" y2=\"33\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"104\" y=\"36\" text-anchor=\"start\" class=\"to\">H₂PO₂⁻</text><line x1=\"96\" y1=\"60\" x2=\"96\" y2=\"127\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"104\" y=\"126\" text-anchor=\"start\" class=\"tn\">PH₃</text><text x=\"200\" y=\"90\" text-anchor=\"middle\" class=\"ts\">up and down</text><text x=\"200\" y=\"106\" text-anchor=\"middle\" class=\"ts\">from one state</text></svg>",
          "cap": "From 0, phosphorus goes both ways"
        },
        {
          "move": "Plan",
          "think": "Treat P₄ as if it were two different reactants. One half makes PH₃, the other makes H₂PO₂⁻. Balance each in acid first, then convert to base.",
          "write": "Reduction: P₄ → PH₃. Oxidation: P₄ → H₂PO₂⁻."
        },
        {
          "move": "Do",
          "think": "Reduction: P₄ → 4PH₃ needs 12 H, so add 12H⁺ and 12e⁻ on the left. Base: add 12OH⁻ to both sides. Oxidation: P₄ → 4H₂PO₂⁻ needs 8 O, so add 8H₂O on the left; that gives 16 H against 8, so add 8H⁺ on the right; charge 0 against +4, so add 4e⁻ on the right. Base: add 8OH⁻ to both sides and cancel 8H₂O.",
          "write": "P₄ + 12H₂O + 12e⁻ → 4PH₃ + 12OH⁻   and   P₄ + 8OH⁻ → 4H₂PO₂⁻ + 4e⁻"
        },
        {
          "move": "Do",
          "think": "12 electrons against 4: multiply the oxidation half by 3, add, then cancel OH⁻ (24 on the left, 12 on the right). Every coefficient is then divisible by 4.",
          "write": "4P₄ + 12OH⁻ + 12H₂O → 4PH₃ + 12H₂PO₂⁻, so P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻"
        },
        {
          "move": "Reason",
          "think": "Of the four P atoms in one P₄, one ends in PH₃ (reduced) and three end in H₂PO₂⁻ (oxidised). Electrons: the one reduced P takes 3; the three oxidised P give 1 each, also 3.",
          "write": "P oxidised : P reduced = 3 : 1",
          "fig": "<svg viewBox=\"0 0 300 132\"><circle cx=\"55\" cy=\"50\" r=\"13\" class=\"fn\"/><circle cx=\"55\" cy=\"50\" r=\"13\" class=\"k\"/><text x=\"55\" y=\"54\" text-anchor=\"middle\" class=\"tn\">P</text><circle cx=\"125\" cy=\"50\" r=\"13\" class=\"fo\"/><circle cx=\"125\" cy=\"50\" r=\"13\" class=\"a\"/><text x=\"125\" y=\"54\" text-anchor=\"middle\" class=\"to\">P</text><circle cx=\"175\" cy=\"50\" r=\"13\" class=\"fo\"/><circle cx=\"175\" cy=\"50\" r=\"13\" class=\"a\"/><text x=\"175\" y=\"54\" text-anchor=\"middle\" class=\"to\">P</text><circle cx=\"225\" cy=\"50\" r=\"13\" class=\"fo\"/><circle cx=\"225\" cy=\"50\" r=\"13\" class=\"a\"/><text x=\"225\" y=\"54\" text-anchor=\"middle\" class=\"to\">P</text><path d=\"M110 30 V24 H240 V30\" class=\"a\"/><text x=\"55\" y=\"84\" text-anchor=\"middle\" class=\"tn\">→ PH₃</text><text x=\"55\" y=\"100\" text-anchor=\"middle\" class=\"ts\">gains 3e⁻</text><text x=\"175\" y=\"84\" text-anchor=\"middle\" class=\"to\">→ H₂PO₂⁻</text><text x=\"175\" y=\"100\" text-anchor=\"middle\" class=\"ts\">each loses 1e⁻</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"tg\">3 × 1e⁻ = 1 × 3e⁻</text></svg>",
          "cap": "One P of four is reduced, three are oxidised"
        },
        {
          "move": "Check",
          "think": "P: 4 and 1 + 3. O: 3 + 3 = 6 and 3 × 2 = 6. H: 3 + 6 = 9 and 3 + 6 = 9. Charge: −3 and −3.",
          "write": "P 4 = 4, O 6 = 6, H 9 = 9, charge −3 = −3 ✓"
        }
      ],
      "answer": "P₄(s) + 3OH⁻(aq) + 3H₂O(l) → PH₃(g) + 3H₂PO₂⁻(aq). Phosphorus goes from 0 to −3 and from 0 to +1, so it is a disproportionation; three P atoms are oxidised for every one reduced (3 : 1).",
      "carry": "For a disproportionation, write the same reactant in both half-reactions, balance each, and match the electrons. The ratio of atoms going up to atoms going down is the inverse of the ratio of their electron changes.",
      "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M80 30 L45 105 M80 30 L118 105 M45 105 L118 105\" class=\"k1\"/><path d=\"M80 30 L92 80 M45 105 L92 80 M118 105 L92 80\" class=\"m d\"/><circle cx=\"80\" cy=\"30\" r=\"11\" class=\"fo\"/><circle cx=\"80\" cy=\"30\" r=\"11\" class=\"a\"/><text x=\"80\" y=\"34\" text-anchor=\"middle\" class=\"to\">P</text><circle cx=\"45\" cy=\"105\" r=\"11\" class=\"fo\"/><circle cx=\"45\" cy=\"105\" r=\"11\" class=\"a\"/><text x=\"45\" y=\"109\" text-anchor=\"middle\" class=\"to\">P</text><circle cx=\"118\" cy=\"105\" r=\"11\" class=\"fo\"/><circle cx=\"118\" cy=\"105\" r=\"11\" class=\"a\"/><text x=\"118\" y=\"109\" text-anchor=\"middle\" class=\"to\">P</text><circle cx=\"92\" cy=\"80\" r=\"11\" class=\"fo\"/><circle cx=\"92\" cy=\"80\" r=\"11\" class=\"a\"/><text x=\"92\" y=\"84\" text-anchor=\"middle\" class=\"to\">P</text><line x1=\"140\" y1=\"60\" x2=\"200\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"82\" x2=\"200\" y2=\"102\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"206\" y=\"44\" text-anchor=\"start\" class=\"tn\">PH₃</text><text x=\"206\" y=\"108\" text-anchor=\"start\" class=\"tn\">H₂PO₂⁻</text><text x=\"178\" y=\"76\" text-anchor=\"start\" class=\"ts\">OH⁻, heat</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">One element, two products</text></svg>",
      "cap": "White phosphorus, P₄, in hot sodium hydroxide"
    }
  ],
  "stuck": [
    {
      "move": "Draw a table of oxidation numbers",
      "how": "Write the oxidation number above every atom, on both sides of the arrow. The atoms that change jump out at once, and so does the number of electrons.",
      "eg": "In 3Cl₂ + 6OH⁻ → 5Cl⁻ + ClO₃⁻ + 3H₂O, the numbers show Cl going from 0 to −1 and from 0 to +5, while O and H do not change.",
      "fig": "<svg viewBox=\"0 0 300 110\"><text x=\"30\" y=\"70\" text-anchor=\"middle\" class=\"tn\">3Cl₂</text><text x=\"58\" y=\"70\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"86\" y=\"70\" text-anchor=\"middle\" class=\"tn\">6OH⁻</text><text x=\"118\" y=\"70\" text-anchor=\"middle\" class=\"t\">→</text><text x=\"150\" y=\"70\" text-anchor=\"middle\" class=\"tn\">5Cl⁻</text><text x=\"178\" y=\"70\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"210\" y=\"70\" text-anchor=\"middle\" class=\"tn\">ClO₃⁻</text><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"270\" y=\"70\" text-anchor=\"middle\" class=\"tn\">3H₂O</text><text x=\"30\" y=\"44\" text-anchor=\"middle\" class=\"to\">0</text><text x=\"86\" y=\"44\" text-anchor=\"middle\" class=\"ts\">−2, +1</text><text x=\"150\" y=\"44\" text-anchor=\"middle\" class=\"to\">−1</text><text x=\"210\" y=\"44\" text-anchor=\"middle\" class=\"to\">+5</text><text x=\"270\" y=\"44\" text-anchor=\"middle\" class=\"ts\">+1, −2</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">Cl: 0 to −1 and 0 to +5. O and H stay the same.</text></svg>",
      "cap": "Numbers above the atoms show who changes"
    },
    {
      "move": "Count both atoms and charge",
      "how": "Two things are conserved in every equation: atoms and charge. If the atoms balance but the charge does not, electrons (or H⁺, OH⁻) are missing or wrong.",
      "eg": "MnO₄⁻ + Fe²⁺ + 8H⁺ → Mn²⁺ + Fe³⁺ + 4H₂O balances in atoms but has charge +9 against +5: it needs 5Fe²⁺.",
      "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M150 62 L140 92 L160 92 Z\" class=\"fs\"/><path d=\"M150 62 L140 92 L160 92 Z\" class=\"k1\"/><line x1=\"70\" y1=\"72\" x2=\"230\" y2=\"52\" class=\"k\"/><path d=\"M70 72 L55 95 M70 72 L85 95 M50 95 Q70 110 90 95\" class=\"k1\"/><path d=\"M230 52 L215 75 M230 52 L245 75 M210 75 Q230 90 250 75\" class=\"k1\"/><text x=\"70\" y=\"124\" text-anchor=\"middle\" class=\"tr\">charge +9</text><text x=\"230\" y=\"104\" text-anchor=\"middle\" class=\"tn\">charge +5</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"t\">atoms ✓   charge ✗</text></svg>",
      "cap": "Atoms balance but the charge does not"
    },
    {
      "move": "Work backwards from the electrons",
      "how": "When you are asked for a ratio, a volume or a molarity, start from what you must end with: electrons lost equal electrons gained.",
      "eg": "1 MnO₄⁻ takes 5 electrons and 1 Fe²⁺ gives 1, so one MnO₄⁻ oxidises five Fe²⁺, whatever the volumes.",
      "fig": "<svg viewBox=\"0 0 300 125\"><circle cx=\"70\" cy=\"18\" r=\"8\" class=\"fo\"/><circle cx=\"70\" cy=\"18\" r=\"8\" class=\"a\"/><text x=\"70\" y=\"22\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"56\" y=\"22\" text-anchor=\"end\" class=\"ts\">Fe²⁺</text><line x1=\"80\" y1=\"18\" x2=\"205\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"39\" r=\"8\" class=\"fo\"/><circle cx=\"70\" cy=\"39\" r=\"8\" class=\"a\"/><text x=\"70\" y=\"43\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"56\" y=\"43\" text-anchor=\"end\" class=\"ts\">Fe²⁺</text><line x1=\"80\" y1=\"39\" x2=\"205\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"60\" r=\"8\" class=\"fo\"/><circle cx=\"70\" cy=\"60\" r=\"8\" class=\"a\"/><text x=\"70\" y=\"64\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"56\" y=\"64\" text-anchor=\"end\" class=\"ts\">Fe²⁺</text><line x1=\"80\" y1=\"60\" x2=\"205\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"81\" r=\"8\" class=\"fo\"/><circle cx=\"70\" cy=\"81\" r=\"8\" class=\"a\"/><text x=\"70\" y=\"85\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"56\" y=\"85\" text-anchor=\"end\" class=\"ts\">Fe²⁺</text><line x1=\"80\" y1=\"81\" x2=\"205\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"102\" r=\"8\" class=\"fo\"/><circle cx=\"70\" cy=\"102\" r=\"8\" class=\"a\"/><text x=\"70\" y=\"106\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"56\" y=\"106\" text-anchor=\"end\" class=\"ts\">Fe²⁺</text><line x1=\"80\" y1=\"102\" x2=\"205\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"230\" cy=\"60\" r=\"24\" class=\"fn\"/><circle cx=\"230\" cy=\"60\" r=\"24\" class=\"k\"/><text x=\"230\" y=\"64\" text-anchor=\"middle\" class=\"tn\">MnO₄⁻</text><text x=\"140\" y=\"22\" text-anchor=\"middle\" class=\"to\">e⁻</text><text x=\"230\" y=\"104\" text-anchor=\"middle\" class=\"tn\">takes 5e⁻</text></svg>",
      "cap": "One MnO₄⁻ needs the electrons of five Fe²⁺"
    },
    {
      "move": "Test the highest and lowest states",
      "how": "An atom at its highest oxidation number can only be reduced; at its lowest it can only be oxidised; in between it can do both. This is the extreme-case test for oxidising and reducing power.",
      "eg": "S in H₂SO₄ (+6) acts only as an oxidising agent, S in H₂S (−2) only as a reducing agent, and S in SO₂ (+4) can act either way.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"110\" y1=\"135\" x2=\"110\" y2=\"25\" class=\"k1\"/><line x1=\"106\" y1=\"25\" x2=\"114\" y2=\"25\" class=\"k1\"/><text x=\"102\" y=\"29\" text-anchor=\"end\" class=\"ts\">+6</text><line x1=\"106\" y1=\"52\" x2=\"114\" y2=\"52\" class=\"k1\"/><text x=\"102\" y=\"56\" text-anchor=\"end\" class=\"ts\">+4</text><line x1=\"106\" y1=\"135\" x2=\"114\" y2=\"135\" class=\"k1\"/><text x=\"102\" y=\"139\" text-anchor=\"end\" class=\"ts\">−2</text><text x=\"122\" y=\"29\" text-anchor=\"start\" class=\"tn\">H₂SO₄: only reduced</text><text x=\"122\" y=\"56\" text-anchor=\"start\" class=\"to\">SO₂: either way</text><text x=\"122\" y=\"139\" text-anchor=\"start\" class=\"tn\">H₂S: only oxidised</text><text x=\"110\" y=\"155\" text-anchor=\"middle\" class=\"ts\">sulphur</text></svg>",
      "cap": "Top: only down. Bottom: only up. Middle: both."
    },
    {
      "move": "Borrow the standard half-reactions",
      "how": "A few half-reactions come up again and again. Reuse them instead of balancing from scratch, and check that the electrons equal the change in oxidation number.",
      "eg": "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O and Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O are the two you will use most.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"12\" width=\"280\" height=\"38\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"12\" width=\"280\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"36\" text-anchor=\"middle\" class=\"tn\">MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O</text><rect x=\"10\" y=\"60\" width=\"280\" height=\"38\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"60\" width=\"280\" height=\"38\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"tn\">Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O</text></svg>",
      "cap": "The two half-reactions you will use most"
    },
    {
      "move": "Split it into two halves",
      "how": "A long skeletal equation looks hopeless as a whole. Break it into an oxidation half and a reduction half, balance each, then join them.",
      "eg": "Cu + NO₃⁻ → Cu²⁺ + NO₂ in acid: Cu → Cu²⁺ + 2e⁻ and NO₃⁻ + 2H⁺ + e⁻ → NO₂ + H₂O give Cu + 2NO₃⁻ + 4H⁺ → Cu²⁺ + 2NO₂ + 2H₂O.",
      "fig": "<svg viewBox=\"0 0 300 168\"><rect x=\"50\" y=\"8\" width=\"200\" height=\"26\" rx=\"6\" class=\"fs\"/><rect x=\"50\" y=\"8\" width=\"200\" height=\"26\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Cu + NO₃⁻ → Cu²⁺ + NO₂</text><line x1=\"120\" y1=\"35\" x2=\"70\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"180\" y1=\"35\" x2=\"210\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"6\" y=\"60\" width=\"104\" height=\"26\" rx=\"6\" class=\"fo\"/><rect x=\"6\" y=\"60\" width=\"104\" height=\"26\" rx=\"6\" class=\"k1\"/><text x=\"58\" y=\"77\" text-anchor=\"middle\" class=\"ts\">Cu → Cu²⁺ + 2e⁻</text><rect x=\"114\" y=\"60\" width=\"182\" height=\"26\" rx=\"6\" class=\"fn\"/><rect x=\"114\" y=\"60\" width=\"182\" height=\"26\" rx=\"6\" class=\"k1\"/><text x=\"205\" y=\"77\" text-anchor=\"middle\" class=\"ts\">NO₃⁻ + 2H⁺ + e⁻ → NO₂ + H₂O</text><line x1=\"58\" y1=\"88\" x2=\"120\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"205\" y1=\"88\" x2=\"180\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"40\" y=\"114\" width=\"220\" height=\"46\" rx=\"8\" class=\"fg\"/><rect x=\"40\" y=\"114\" width=\"220\" height=\"46\" rx=\"8\" class=\"g\"/><text x=\"150\" y=\"133\" text-anchor=\"middle\" class=\"tg\">Cu + 2NO₃⁻ + 4H⁺</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"tg\">→ Cu²⁺ + 2NO₂ + 2H₂O</text></svg>",
      "cap": "Split, balance each half, join"
    }
  ],
  "checks": [
    "The oxidation numbers in a species add up to its charge: multiply each value by the number of atoms (2 Cr in Cr₂O₇²⁻).",
    "The final equation must balance in atoms and in total charge, with no electrons left in it.",
    "An acidic answer contains H⁺ and H₂O only; a basic answer contains OH⁻ and H₂O only.",
    "Electrons lost = electrons gained: 5 per MnO₄⁻ in acid, 3 in neutral or weakly basic solution, 6 per Cr₂O₇²⁻, 1 per Fe²⁺, 2 per C₂O₄²⁻."
  ],
  "life": {
    "examples": [
      {
        "title": "Competition for electrons",
        "q": "A zinc strip is dipped in iron(II) sulphate solution. Does anything happen? Which species is oxidised and which is reduced?",
        "life": "Galvanised iron sheets and buckets are coated with zinc. Even where the coating is scratched and the iron shows, the zinc corrodes first and the iron is protected.",
        "solve": "The real thing says zinc gives up its electrons more readily than iron, so zinc should push iron out of its salt. Prove it: Zn(s) + Fe²⁺(aq) → Zn²⁺(aq) + Fe(s). Zinc goes from 0 to +2 (oxidised, the reducing agent) and iron from +2 to 0 (Fe²⁺ is reduced, the oxidising agent). Iron slowly deposits on the strip.",
        "cap": "At a scratch, zinc gives up electrons in place of iron",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"80\" width=\"260\" height=\"40\" class=\"fs\"/><rect x=\"20\" y=\"80\" width=\"260\" height=\"40\" class=\"k1\"/><text x=\"150\" y=\"106\" text-anchor=\"middle\" class=\"tn\">iron (Fe)</text><rect x=\"20\" y=\"66\" width=\"110\" height=\"14\" class=\"fn\"/><rect x=\"20\" y=\"66\" width=\"110\" height=\"14\" class=\"k1\"/><rect x=\"170\" y=\"66\" width=\"110\" height=\"14\" class=\"fn\"/><rect x=\"170\" y=\"66\" width=\"110\" height=\"14\" class=\"k1\"/><path d=\"M116 66 Q150 30 184 66 L170 66 L150 80 L130 66 Z\" class=\"fn\"/><path d=\"M116 66 Q150 30 184 66 L170 66 L150 80 L130 66 Z\" class=\"k1\"/><path d=\"M130 66 L150 80 L170 66\" class=\"k1\"/><text x=\"150\" y=\"58\" text-anchor=\"middle\" class=\"ts\">water</text><text x=\"240\" y=\"56\" text-anchor=\"middle\" class=\"tn\">zinc (Zn)</text><line x1=\"90\" y1=\"40\" x2=\"110\" y2=\"64\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"34\" text-anchor=\"middle\" class=\"to\">Zn → Zn²⁺ + 2e⁻</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">zinc is oxidised in place of iron</text></svg>"
      },
      {
        "title": "Dichromate as an oxidising agent",
        "q": "Acidified potassium dichromate is orange. When it oxidises something, what colour change shows it, and how many electrons does each Cr₂O₇²⁻ ion take?",
        "life": "Older breath-alcohol testers drew the breath over orange crystals of acidified potassium dichromate. If the breath had alcohol in it, the crystals turned green.",
        "solve": "The real thing says orange turns green when dichromate oxidises the alcohol, so green must be the reduced form, Cr³⁺. Prove it: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O. Each Cr goes from +6 to +3, taking 3 electrons, so each Cr₂O₇²⁻ (two Cr) takes 6 electrons.",
        "cap": "Orange Cr(+6) turns green Cr(+3) where the alcohol reaches it",
        "fig": "<svg viewBox=\"0 0 300 152\"><rect x=\"40\" y=\"50\" width=\"110\" height=\"30\" class=\"fg\"/><rect x=\"40\" y=\"50\" width=\"110\" height=\"30\" class=\"k1\"/><rect x=\"150\" y=\"50\" width=\"110\" height=\"30\" class=\"fo\"/><rect x=\"150\" y=\"50\" width=\"110\" height=\"30\" class=\"k1\"/><line x1=\"8\" y1=\"65\" x2=\"36\" y2=\"65\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"95\" y=\"40\" text-anchor=\"middle\" class=\"tg\">Cr³⁺ green (+3)</text><text x=\"205\" y=\"100\" text-anchor=\"middle\" class=\"to\">Cr₂O₇²⁻ orange (+6)</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"ts\">breath with ethanol enters from the left</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"ts\">each Cr takes 3e⁻, each Cr₂O₇²⁻ takes 6e⁻</text></svg>"
      },
      {
        "title": "Disproportionation of chlorine",
        "q": "Chlorine gas passed into cold, dilute NaOH gives Cl⁻ and ClO⁻ ions. Show that this is a disproportionation reaction and balance the ionic equation.",
        "life": "Household bleach is a solution of sodium hypochlorite, NaOCl. It is made by passing chlorine gas into cold sodium hydroxide solution.",
        "solve": "The real thing makes both salt (Cl⁻) and bleach (ClO⁻) from one gas, so chlorine must go two ways. Prove it: Cl is 0 in Cl₂, −1 in Cl⁻ and +1 in ClO⁻, so the same element is reduced and oxidised. One Cl takes 1 electron and the other gives 1: Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O (charge −2 on both sides).",
        "cap": "Chlorine (0) becomes chloride (−1) and hypochlorite (+1)",
        "fig": "<svg viewBox=\"0 0 300 172\"><path d=\"M60 72V150H240V72Z\" class=\"fn\"/><path d=\"M56 50h4v100h180v-100h4\" class=\"k\"/><rect x=\"146\" y=\"10\" width=\"8\" height=\"125\" class=\"fw\"/><rect x=\"146\" y=\"10\" width=\"8\" height=\"125\" class=\"k1\"/><circle cx=\"150\" cy=\"142\" r=\"3\" class=\"fw\"/><circle cx=\"150\" cy=\"142\" r=\"3\" class=\"k1\"/><circle cx=\"140\" cy=\"128\" r=\"3\" class=\"fw\"/><circle cx=\"140\" cy=\"128\" r=\"3\" class=\"k1\"/><circle cx=\"160\" cy=\"120\" r=\"3\" class=\"fw\"/><circle cx=\"160\" cy=\"120\" r=\"3\" class=\"k1\"/><text x=\"162\" y=\"22\" text-anchor=\"start\" class=\"tn\">Cl₂ gas (0)</text><text x=\"103\" y=\"108\" text-anchor=\"middle\" class=\"to\">ClO⁻ (+1)</text><text x=\"197\" y=\"108\" text-anchor=\"middle\" class=\"tn\">Cl⁻ (−1)</text><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"ts\">cold, dilute NaOH</text></svg>"
      }
    ]
  }
};
