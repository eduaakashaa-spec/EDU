/* Chemistry Studio (Class 11), Chapter 6 Equilibrium: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry11",
  "id": "ch6",
  "model": {
    "name": "Write K, compare Q, shift, solve",
    "idea": "Every equilibrium question is about one number, K, which is fixed at a given temperature. Write its expression, compare the present mixture with it through Q, let the system move towards K, and track that move with one unknown in an ICE table.",
    "steps": [
      {
        "k": "Write the expression",
        "ask": "What is K for this balanced equation, and which species stay out of it?",
        "tip": "Products over reactants, each raised to its coefficient. Pure solids and liquids are left out, and so is water used as the solvent."
      },
      {
        "k": "Compare Q with K",
        "ask": "Is the mixture I have now below, at or above K?",
        "tip": "Work out Q with the same formula but the present concentrations. $Q \\lt K$: forward. $Q \\gt K$: backward. $Q = K$: no net change."
      },
      {
        "k": "Track the change",
        "ask": "If x of one species reacts, how much of every other species changes?",
        "tip": "ICE table: Initial, Change, Equilibrium. The change row follows the coefficients (x, 3x, 2x for the Haber reaction). Put only equilibrium values into K."
      },
      {
        "k": "Solve it sensibly",
        "ask": "Is K small enough to drop x, or are both sides perfect squares?",
        "tip": "Drop x from (c − x) only if x turns out under 5% of c. Otherwise take a square root if you can, or solve the quadratic and keep the root that gives no negative concentration."
      },
      {
        "k": "Disturb it",
        "ask": "What has been changed: a concentration, the pressure, the temperature, a catalyst or an inert gas?",
        "tip": "The system shifts to undo part of the change (Le Chatelier). Only temperature changes K itself; the others change Q or the speed."
      },
      {
        "k": "Check by substituting",
        "ask": "Do my equilibrium values give back the K I started with?",
        "tip": "Put the answers into the K expression. Also check the sense: no negative concentrations, and a dilute acid never has pH above 7."
      }
    ],
    "cues": [
      [
        "Kc is given and Kp is wanted",
        "$K_p = K_c(RT)^{\\Delta n}$ with R = 0.0831 L bar K⁻¹ mol⁻¹ and Δn counting gas moles only"
      ],
      [
        "which way will the mixture go",
        "work out Q from the present concentrations and compare it with K"
      ],
      [
        "degree of dissociation α and a total pressure",
        "start with 1 mol: amounts $1-\\alpha$, $2\\alpha$, total $1+\\alpha$; each partial pressure is its mole fraction times P"
      ],
      [
        "pH of a weak acid or base",
        "$[H_3O^+] \\approx \\sqrt{K_a C}$, then check that α is under 5%"
      ],
      [
        "a weak acid together with its salt",
        "buffer: $pH = pK_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}$"
      ],
      [
        "will a precipitate form",
        "compare the ionic product of the mixed solution with $K_{sp}$; a precipitate forms only if it is larger"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"4\" y=\"8\" width=\"62\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"35\" y=\"26\" text-anchor=\"middle\" class=\"tn\">write K</text><text x=\"35\" y=\"42\" text-anchor=\"middle\" class=\"ts\">fixed at T</text><rect x=\"80\" y=\"8\" width=\"62\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"111\" y=\"26\" text-anchor=\"middle\" class=\"tn\">find Q</text><text x=\"111\" y=\"42\" text-anchor=\"middle\" class=\"ts\">mix now</text><rect x=\"156\" y=\"8\" width=\"62\" height=\"42\" rx=\"8\" class=\"fo\"/><text x=\"187\" y=\"26\" text-anchor=\"middle\" class=\"to\">shift</text><text x=\"187\" y=\"42\" text-anchor=\"middle\" class=\"ts\">towards K</text><rect x=\"232\" y=\"8\" width=\"62\" height=\"42\" rx=\"8\" class=\"fg\"/><text x=\"263\" y=\"26\" text-anchor=\"middle\" class=\"tg\">solve</text><text x=\"263\" y=\"42\" text-anchor=\"middle\" class=\"ts\">ICE, check</text><line x1=\"67\" y1=\"29\" x2=\"78\" y2=\"29\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"143\" y1=\"29\" x2=\"154\" y2=\"29\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"219\" y1=\"29\" x2=\"230\" y2=\"29\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"20\" y1=\"132\" x2=\"280\" y2=\"132\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"288\" y=\"136\" text-anchor=\"middle\" class=\"ts\">Q</text><line x1=\"150\" y1=\"122\" x2=\"150\" y2=\"142\" class=\"k\"/><text x=\"150\" y=\"157\" text-anchor=\"middle\" class=\"tn\">K</text><line x1=\"58\" y1=\"108\" x2=\"140\" y2=\"108\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"100\" y=\"98\" text-anchor=\"middle\" class=\"to\">Q below K</text><text x=\"85\" y=\"150\" text-anchor=\"middle\" class=\"ts\">forward</text><line x1=\"242\" y1=\"108\" x2=\"160\" y2=\"108\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"200\" y=\"98\" text-anchor=\"middle\" class=\"to\">Q above K</text><text x=\"218\" y=\"150\" text-anchor=\"middle\" class=\"ts\">backward</text><text x=\"150\" y=\"180\" text-anchor=\"middle\" class=\"ts\">Q = K: equilibrium, no net change</text></svg>",
    "cap": "Q moves towards K: forward when Q is below K, backward when it is above"
  },
  "critical": [
    {
      "type": "why",
      "q": "At equilibrium nothing seems to change. Why do we still say that the forward and reverse reactions are both going on?",
      "hint": "Think of a way to label some of the molecules, so that you could see whether they move from one side to the other.",
      "answer": "Experiments with labelled atoms show it. If ammonia is made from N₂ and H₂, and the same mixture is set up with D₂ (heavy hydrogen) in place of H₂, mixing the two equilibrium mixtures soon gives NH₃, NH₂D, NHD₂ and ND₃ spread through it, although the total amounts do not change. Similarly, radioactive iodide added to a saturated NaI solution soon turns up in the solid. So molecules keep reacting both ways, at equal rates.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"14\" y=\"38\" width=\"66\" height=\"74\" rx=\"8\" class=\"fn\"/><rect x=\"14\" y=\"38\" width=\"66\" height=\"74\" rx=\"8\" class=\"k\"/><text x=\"47\" y=\"70\" text-anchor=\"middle\" class=\"tn\">NH₃</text><text x=\"47\" y=\"92\" text-anchor=\"middle\" class=\"ts\">N₂, H₂</text><text x=\"47\" y=\"28\" text-anchor=\"middle\" class=\"ts\">made with H₂</text><rect x=\"100\" y=\"38\" width=\"66\" height=\"74\" rx=\"8\" class=\"fn\"/><rect x=\"100\" y=\"38\" width=\"66\" height=\"74\" rx=\"8\" class=\"k\"/><text x=\"133\" y=\"70\" text-anchor=\"middle\" class=\"tn\">ND₃</text><text x=\"133\" y=\"92\" text-anchor=\"middle\" class=\"ts\">N₂, D₂</text><text x=\"133\" y=\"28\" text-anchor=\"middle\" class=\"ts\">made with D₂</text><line x1=\"172\" y1=\"75\" x2=\"204\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"188\" y=\"66\" text-anchor=\"middle\" class=\"to\">mix</text><rect x=\"210\" y=\"38\" width=\"68\" height=\"74\" rx=\"8\" class=\"fs\"/><rect x=\"210\" y=\"38\" width=\"68\" height=\"74\" rx=\"8\" class=\"k\"/><text x=\"244\" y=\"82\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"244\" y=\"28\" text-anchor=\"middle\" class=\"ts\">some time later</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"ts\">The total amounts stay the same</text></svg>",
      "cap": "One mixture made with H₂, one with D₂, both already at equilibrium"
    },
    {
      "type": "whatif",
      "q": "N₂O₄(g) ⇌ 2NO₂(g) is at equilibrium in a flask. What happens if argon is added (a) with the volume kept constant, (b) with the total pressure kept constant?",
      "hint": "K is written with partial pressures. Which of the two changes alters the partial pressure of N₂O₄ and NO₂?",
      "answer": "At constant volume the moles of N₂O₄ and NO₂ and the volume are unchanged, so each partial pressure and Q stay the same: nothing shifts. At constant pressure the volume must grow to make room for the argon, so both partial pressures fall, just as if the gas had been expanded. The system moves to the side with more moles of gas, so more N₂O₄ dissociates into NO₂.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"20\" y=\"44\" width=\"100\" height=\"76\" rx=\"8\" class=\"fn\"/><rect x=\"20\" y=\"44\" width=\"100\" height=\"76\" rx=\"8\" class=\"k\"/><text x=\"70\" y=\"78\" text-anchor=\"middle\" class=\"ts\">N₂O₄ ⇌ 2NO₂</text><circle cx=\"40\" cy=\"100\" r=\"4\" class=\"dot\"/><circle cx=\"70\" cy=\"106\" r=\"4\" class=\"dot\"/><circle cx=\"100\" cy=\"96\" r=\"4\" class=\"dot\"/><text x=\"70\" y=\"30\" text-anchor=\"middle\" class=\"tn\">(a) volume fixed</text><rect x=\"161\" y=\"64\" width=\"108\" height=\"56\" class=\"fn\"/><path d=\"M160 44V120H270V44\" class=\"k\"/><rect x=\"161\" y=\"56\" width=\"108\" height=\"8\" class=\"fs\"/><rect x=\"161\" y=\"56\" width=\"108\" height=\"8\" class=\"k1\"/><text x=\"215\" y=\"92\" text-anchor=\"middle\" class=\"ts\">N₂O₄ ⇌ 2NO₂</text><circle cx=\"180\" cy=\"108\" r=\"4\" class=\"dot\"/><circle cx=\"215\" cy=\"74\" r=\"4\" class=\"dot\"/><circle cx=\"250\" cy=\"108\" r=\"4\" class=\"dot\"/><line x1=\"215\" y1=\"54\" x2=\"215\" y2=\"42\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"215\" y=\"30\" text-anchor=\"middle\" class=\"tn\">(b) pressure fixed</text><text x=\"70\" y=\"138\" text-anchor=\"middle\" class=\"to\">+ argon</text><text x=\"215\" y=\"138\" text-anchor=\"middle\" class=\"to\">+ argon</text><text x=\"145\" y=\"162\" text-anchor=\"middle\" class=\"ts\">What happens to each partial pressure?</text></svg>",
      "cap": "Argon added to a rigid flask, and to a cylinder whose piston keeps the pressure fixed"
    },
    {
      "type": "predict",
      "q": "For N₂O₄(g) ⇌ 2NO₂(g), ΔH° = +57.2 kJ mol⁻¹. N₂O₄ is colourless and NO₂ is brown. Predict what you see when a sealed tube of the mixture is put into hot water, and then into ice.",
      "hint": "Which direction takes in heat? Does a change of temperature change Q, or K?",
      "answer": "The forward reaction is endothermic, so heating favours it: K rises, more NO₂ forms and the tube turns darker brown. In ice the exothermic reverse reaction is favoured, K falls and the colour becomes pale. Unlike a change of concentration or pressure, this is a change in K itself.",
      "fig": "<svg viewBox=\"0 0 290 172\"><text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"ts\">N₂O₄ (colourless) ⇌ 2NO₂ (brown)</text><text x=\"145\" y=\"30\" text-anchor=\"middle\" class=\"ts\">ΔH° = +57.2 kJ mol⁻¹</text><rect x=\"25\" y=\"80\" width=\"90\" height=\"66\" class=\"fo\"/><path d=\"M21 60L25 64V146H115V64L119 60\" class=\"k\"/><rect x=\"62\" y=\"46\" width=\"16\" height=\"86\" rx=\"8\" class=\"fw\"/><rect x=\"62\" y=\"46\" width=\"16\" height=\"86\" rx=\"8\" class=\"k\"/><text x=\"96\" y=\"98\" text-anchor=\"middle\" class=\"to\">?</text><rect x=\"170\" y=\"80\" width=\"90\" height=\"66\" class=\"fn\"/><path d=\"M166 60L170 64V146H260V64L264 60\" class=\"k\"/><rect x=\"178\" y=\"100\" width=\"14\" height=\"12\" class=\"fw\"/><rect x=\"178\" y=\"100\" width=\"14\" height=\"12\" class=\"k1\"/><rect x=\"238\" y=\"112\" width=\"14\" height=\"12\" class=\"fw\"/><rect x=\"238\" y=\"112\" width=\"14\" height=\"12\" class=\"k1\"/><rect x=\"182\" y=\"124\" width=\"14\" height=\"12\" class=\"fw\"/><rect x=\"182\" y=\"124\" width=\"14\" height=\"12\" class=\"k1\"/><rect x=\"207\" y=\"46\" width=\"16\" height=\"86\" rx=\"8\" class=\"fw\"/><rect x=\"207\" y=\"46\" width=\"16\" height=\"86\" rx=\"8\" class=\"k\"/><text x=\"241\" y=\"98\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"70\" y=\"164\" text-anchor=\"middle\" class=\"to\">hot water</text><text x=\"215\" y=\"164\" text-anchor=\"middle\" class=\"tn\">ice</text></svg>",
      "cap": "The same sealed tube in hot water, then in ice"
    },
    {
      "type": "flaw",
      "q": "A student says: \"10⁻⁶ M HCl has pH 6, so 10⁻⁸ M HCl has pH 8.\" What is wrong?",
      "hint": "An acid, however dilute, cannot make water basic. What other source of H₃O⁺ is present?",
      "answer": "Water itself gives about $10^{-7}$ M of H₃O⁺, which is ten times more than the acid adds here, so it cannot be ignored. Solving $h^2 - 10^{-8}h - 10^{-14} = 0$ gives $h = 1.05 \\times 10^{-7}$ M and pH = 6.98. The solution is very slightly acidic, as it must be. The simple rule \"pH = −log C\" works only when the acid is much more concentrated than $10^{-7}$ M.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"20\" y=\"50\" width=\"250\" height=\"14\" class=\"fn\"/><rect x=\"20\" y=\"50\" width=\"250\" height=\"14\" class=\"k1\"/><line x1=\"145\" y1=\"44\" x2=\"145\" y2=\"70\" class=\"m d\"/><text x=\"20\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"145\" y=\"82\" text-anchor=\"middle\" class=\"ts\">7</text><text x=\"270\" y=\"82\" text-anchor=\"middle\" class=\"ts\">14</text><text x=\"70\" y=\"38\" text-anchor=\"middle\" class=\"tn\">acidic</text><text x=\"145\" y=\"38\" text-anchor=\"middle\" class=\"ts\">neutral</text><text x=\"220\" y=\"38\" text-anchor=\"middle\" class=\"tn\">basic</text><line x1=\"127\" y1=\"104\" x2=\"127\" y2=\"68\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"95\" y=\"118\" text-anchor=\"middle\" class=\"tn\">10⁻⁶ M HCl: pH 6</text><line x1=\"163\" y1=\"126\" x2=\"163\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"205\" y=\"140\" text-anchor=\"middle\" class=\"tr\">10⁻⁸ M HCl: pH 8?</text></svg>",
      "cap": "The pH scale: where does 10⁻⁸ M HCl really sit?"
    },
    {
      "type": "compare",
      "q": "K_sp of AgCl is 1.8 × 10⁻¹⁰ and K_sp of Ag₂CrO₄ is 1.1 × 10⁻¹². Which salt is more soluble in water, in mol L⁻¹?",
      "hint": "The two salts give different numbers of ions. Write K_sp in terms of the molar solubility s for each before you compare.",
      "answer": "For AgCl, $K_{sp} = s^2$, so $s = \\sqrt{1.8 \\times 10^{-10}} = 1.3 \\times 10^{-5}$ M. For Ag₂CrO₄, $K_{sp} = (2s)^2 s = 4s^3$, so $s = (1.1 \\times 10^{-12}/4)^{1/3} = 6.5 \\times 10^{-5}$ M. Ag₂CrO₄ is about five times more soluble although its K_sp is smaller. K_sp values can be compared directly only for salts of the same formula type.",
      "fig": "<svg viewBox=\"0 0 290 152\"><rect x=\"6\" y=\"24\" width=\"86\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"24\" width=\"86\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"49\" y=\"44\" text-anchor=\"middle\" class=\"tn\">AgCl(s)</text><line x1=\"96\" y1=\"39\" x2=\"124\" y2=\"39\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"142\" cy=\"39\" r=\"12\" class=\"fn\"/><circle cx=\"142\" cy=\"39\" r=\"12\" class=\"k1\"/><text x=\"142\" y=\"43\" text-anchor=\"middle\" class=\"ts\">Ag⁺</text><text x=\"166\" y=\"43\" text-anchor=\"middle\" class=\"t\">+</text><circle cx=\"190\" cy=\"39\" r=\"12\" class=\"fn\"/><circle cx=\"190\" cy=\"39\" r=\"12\" class=\"k1\"/><text x=\"190\" y=\"43\" text-anchor=\"middle\" class=\"ts\">Cl⁻</text><text x=\"142\" y=\"70\" text-anchor=\"middle\" class=\"to\">s</text><text x=\"190\" y=\"70\" text-anchor=\"middle\" class=\"to\">s</text><text x=\"49\" y=\"70\" text-anchor=\"middle\" class=\"ts\">Ksp 1.8 × 10⁻¹⁰</text><rect x=\"6\" y=\"90\" width=\"86\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"90\" width=\"86\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"49\" y=\"110\" text-anchor=\"middle\" class=\"tn\">Ag₂CrO₄(s)</text><line x1=\"96\" y1=\"105\" x2=\"116\" y2=\"105\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"132\" cy=\"105\" r=\"12\" class=\"fn\"/><circle cx=\"132\" cy=\"105\" r=\"12\" class=\"k1\"/><text x=\"132\" y=\"109\" text-anchor=\"middle\" class=\"ts\">Ag⁺</text><circle cx=\"160\" cy=\"105\" r=\"12\" class=\"fn\"/><circle cx=\"160\" cy=\"105\" r=\"12\" class=\"k1\"/><text x=\"160\" y=\"109\" text-anchor=\"middle\" class=\"ts\">Ag⁺</text><text x=\"184\" y=\"109\" text-anchor=\"middle\" class=\"t\">+</text><circle cx=\"214\" cy=\"105\" r=\"23\" class=\"fn\"/><circle cx=\"214\" cy=\"105\" r=\"23\" class=\"k1\"/><text x=\"214\" y=\"109\" text-anchor=\"middle\" class=\"ts\">CrO₄²⁻</text><text x=\"146\" y=\"142\" text-anchor=\"middle\" class=\"to\">2s</text><text x=\"214\" y=\"142\" text-anchor=\"middle\" class=\"to\">s</text><text x=\"49\" y=\"138\" text-anchor=\"middle\" class=\"ts\">Ksp 1.1 × 10⁻¹²</text></svg>",
      "cap": "One salt gives two ions, the other gives three"
    },
    {
      "type": "flaw",
      "q": "An advertisement says that a new catalyst \"raises the equilibrium yield of ammonia in the Haber process\". What is wrong with this claim, and what could a catalyst really do?",
      "hint": "Does a catalyst speed up only the forward reaction? What does that mean for K?",
      "answer": "A catalyst lowers the activation energy of the forward and the reverse reaction by the same amount, so both speed up equally and K does not change. The equilibrium yield at a given temperature and pressure is therefore the same. What a better catalyst does is reach equilibrium faster, or work well at a lower temperature, where K is larger; that is how it can help the plant."
    },
    {
      "type": "real",
      "q": "Paper soaked in cobalt chloride is used as a humidity indicator: it is pink in damp air and turns blue when dried or warmed. Explain this with an equilibrium.",
      "hint": "Write an equilibrium between a pink complex with water around the cobalt ion and a blue complex with chloride around it. Where does water appear in it?",
      "answer": "The equilibrium is [Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O. Water is a product, so removing it, as dry air does, pulls the equilibrium to the right and the paper turns blue; damp air adds water and pushes it back to pink. The forward change is endothermic, so warming also favours the blue form.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tn\">cobalt chloride paper</text><rect x=\"30\" y=\"38\" width=\"50\" height=\"84\" rx=\"4\" class=\"fo\"/><rect x=\"30\" y=\"38\" width=\"50\" height=\"84\" rx=\"4\" class=\"k1\"/><text x=\"55\" y=\"140\" text-anchor=\"middle\" class=\"to\">pink</text><rect x=\"210\" y=\"38\" width=\"50\" height=\"84\" rx=\"4\" class=\"fn\"/><rect x=\"210\" y=\"38\" width=\"50\" height=\"84\" rx=\"4\" class=\"k1\"/><text x=\"235\" y=\"140\" text-anchor=\"middle\" class=\"tn\">blue</text><line x1=\"92\" y1=\"64\" x2=\"198\" y2=\"64\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"54\" text-anchor=\"middle\" class=\"ts\">dried or warmed</text><line x1=\"198\" y1=\"98\" x2=\"92\" y2=\"98\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"116\" text-anchor=\"middle\" class=\"ts\">damp air</text></svg>",
      "cap": "Cobalt chloride paper: pink when damp, blue when dry"
    },
    {
      "type": "why",
      "q": "When 0.10 M acetic acid is diluted to 0.0010 M, the fraction ionised goes up but [H₃O⁺] goes down. Why do both happen? (K_a = 1.8 × 10⁻⁵)",
      "hint": "Use $\\alpha \\approx \\sqrt{K_a/C}$ and $[H_3O^+] = C\\alpha$. What happens to each when C falls a hundred times?",
      "answer": "Dilution lowers all concentrations, and the equilibrium shifts to the side with more particles (the ions) to make up, so α rises: from 1.3% at 0.10 M to about 13% at 0.0010 M (the quadratic gives 12.5%). But [H₃O⁺] = Cα, and α grows only as $1/\\sqrt{C}$ while C falls a hundred times. So [H₃O⁺] falls from $1.33 \\times 10^{-3}$ to $1.25 \\times 10^{-4}$ M and the pH rises from 2.88 to 3.90 (exact values from the quadratic).",
      "fig": "<svg viewBox=\"0 0 290 162\"><rect x=\"20\" y=\"56\" width=\"90\" height=\"64\" class=\"fn\"/><path d=\"M16 40L20 44V120H110V44L114 40\" class=\"k\"/><circle cx=\"38\" cy=\"64\" r=\"4\" class=\"fs\"/><circle cx=\"38\" cy=\"64\" r=\"4\" class=\"k1\"/><circle cx=\"58\" cy=\"72\" r=\"4\" class=\"fs\"/><circle cx=\"58\" cy=\"72\" r=\"4\" class=\"k1\"/><circle cx=\"80\" cy=\"62\" r=\"4\" class=\"fs\"/><circle cx=\"80\" cy=\"62\" r=\"4\" class=\"k1\"/><circle cx=\"96\" cy=\"76\" r=\"4\" class=\"fs\"/><circle cx=\"96\" cy=\"76\" r=\"4\" class=\"k1\"/><circle cx=\"44\" cy=\"88\" r=\"4\" class=\"fs\"/><circle cx=\"44\" cy=\"88\" r=\"4\" class=\"k1\"/><circle cx=\"68\" cy=\"94\" r=\"4\" class=\"fs\"/><circle cx=\"68\" cy=\"94\" r=\"4\" class=\"k1\"/><circle cx=\"90\" cy=\"98\" r=\"4\" class=\"fs\"/><circle cx=\"90\" cy=\"98\" r=\"4\" class=\"k1\"/><circle cx=\"36\" cy=\"108\" r=\"4\" class=\"fs\"/><circle cx=\"36\" cy=\"108\" r=\"4\" class=\"k1\"/><circle cx=\"60\" cy=\"112\" r=\"4\" class=\"fs\"/><circle cx=\"60\" cy=\"112\" r=\"4\" class=\"k1\"/><circle cx=\"84\" cy=\"112\" r=\"4\" class=\"fs\"/><circle cx=\"84\" cy=\"112\" r=\"4\" class=\"k1\"/><circle cx=\"100\" cy=\"104\" r=\"4\" class=\"fs\"/><circle cx=\"100\" cy=\"104\" r=\"4\" class=\"k1\"/><circle cx=\"74\" cy=\"80\" r=\"4\" class=\"fs\"/><circle cx=\"74\" cy=\"80\" r=\"4\" class=\"k1\"/><rect x=\"180\" y=\"56\" width=\"90\" height=\"64\" class=\"fn\"/><path d=\"M176 40L180 44V120H270V44L274 40\" class=\"k\"/><circle cx=\"204\" cy=\"74\" r=\"4\" class=\"fs\"/><circle cx=\"204\" cy=\"74\" r=\"4\" class=\"k1\"/><circle cx=\"246\" cy=\"94\" r=\"4\" class=\"fs\"/><circle cx=\"246\" cy=\"94\" r=\"4\" class=\"k1\"/><circle cx=\"222\" cy=\"108\" r=\"4\" class=\"fs\"/><circle cx=\"222\" cy=\"108\" r=\"4\" class=\"k1\"/><line x1=\"120\" y1=\"80\" x2=\"170\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"70\" text-anchor=\"middle\" class=\"to\">dilute</text><text x=\"145\" y=\"98\" text-anchor=\"middle\" class=\"ts\">100 times</text><text x=\"65\" y=\"138\" text-anchor=\"middle\" class=\"tn\">0.10 M</text><text x=\"225\" y=\"138\" text-anchor=\"middle\" class=\"tn\">0.0010 M</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"ts\">α and [H₃O⁺]: which way does each go?</text></svg>",
      "cap": "The same acid before and after a hundredfold dilution"
    }
  ],
  "worked": [
    {
      "title": "Dissociation of N₂O₄ at two pressures",
      "level": "Board 5 marks · JEE Main",
      "q": "For N₂O₄(g) ⇌ 2NO₂(g), K_p = 0.150 bar at 298 K. Pure N₂O₄ is allowed to reach equilibrium at 298 K. Find the degree of dissociation α when the total pressure at equilibrium is (a) 1.00 bar, (b) 0.100 bar.",
      "hard": "Nothing is given as a concentration. You must build the partial pressures from mole fractions, get an equation in α only, and see that the total pressure enters it.",
      "steps": [
        {
          "move": "Read",
          "think": "K_p and a total pressure are given, and α is wanted. Starting from 1 mol of N₂O₄ keeps the algebra simple, and α will come out the same for any starting amount.",
          "write": "N₂O₄ ⇌ 2NO₂, start 1 mol N₂O₄, K_p = 0.150 bar"
        },
        {
          "move": "Picture",
          "think": "An ICE table in moles. α mol of N₂O₄ breaks up and each gives 2 NO₂.",
          "write": "Equilibrium: N₂O₄ $1-\\alpha$, NO₂ $2\\alpha$, total $1+\\alpha$ mol",
          "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"25\" y=\"14\" width=\"240\" height=\"26\" class=\"fn\"/><rect x=\"25\" y=\"92\" width=\"240\" height=\"26\" class=\"fo\"/><line x1=\"25\" y1=\"14\" x2=\"265\" y2=\"14\" class=\"k1\"/><line x1=\"25\" y1=\"40\" x2=\"265\" y2=\"40\" class=\"k1\"/><line x1=\"25\" y1=\"66\" x2=\"265\" y2=\"66\" class=\"k1\"/><line x1=\"25\" y1=\"92\" x2=\"265\" y2=\"92\" class=\"k1\"/><line x1=\"25\" y1=\"118\" x2=\"265\" y2=\"118\" class=\"k1\"/><line x1=\"25\" y1=\"14\" x2=\"25\" y2=\"118\" class=\"k1\"/><line x1=\"105\" y1=\"14\" x2=\"105\" y2=\"118\" class=\"k1\"/><line x1=\"185\" y1=\"14\" x2=\"185\" y2=\"118\" class=\"k1\"/><line x1=\"265\" y1=\"14\" x2=\"265\" y2=\"118\" class=\"k1\"/><text x=\"145\" y=\"31.5\" text-anchor=\"middle\" class=\"tn\">N₂O₄</text><text x=\"225\" y=\"31.5\" text-anchor=\"middle\" class=\"tn\">NO₂</text><text x=\"65\" y=\"57.5\" text-anchor=\"middle\" class=\"ts\">initial</text><text x=\"145\" y=\"57.5\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"225\" y=\"57.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"65\" y=\"83.5\" text-anchor=\"middle\" class=\"ts\">change</text><text x=\"145\" y=\"83.5\" text-anchor=\"middle\" class=\"t\">−α</text><text x=\"225\" y=\"83.5\" text-anchor=\"middle\" class=\"t\">+2α</text><text x=\"65\" y=\"109.5\" text-anchor=\"middle\" class=\"ts\">equilibrium</text><text x=\"145\" y=\"109.5\" text-anchor=\"middle\" class=\"to\">1 − α</text><text x=\"225\" y=\"109.5\" text-anchor=\"middle\" class=\"to\">2α</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"to\">total = 1 + α mol</text></svg>",
          "cap": "ICE table in moles, starting from 1 mol of N₂O₄"
        },
        {
          "move": "Do",
          "think": "Each partial pressure is its mole fraction times the total pressure P. Put them into K_p.",
          "write": "$K_p = \\dfrac{\\left(\\frac{2\\alpha}{1+\\alpha}P\\right)^2}{\\frac{1-\\alpha}{1+\\alpha}P} = \\dfrac{4\\alpha^2 P}{1-\\alpha^2}$"
        },
        {
          "move": "Plan",
          "think": "Rearrange for α once, then put in each pressure.",
          "write": "$\\alpha = \\sqrt{\\dfrac{K_p}{4P + K_p}}$"
        },
        {
          "move": "Do",
          "think": "Put in the two pressures.",
          "write": "(a) $\\alpha = \\sqrt{0.150/4.150} = 0.190$. (b) $\\alpha = \\sqrt{0.150/0.550} = 0.522$"
        },
        {
          "move": "Check",
          "think": "Substitute back for (a): mole fractions 0.380/1.190 and 0.810/1.190 give p(NO₂) = 0.320 and p(N₂O₄) = 0.680 bar, and 0.320²/0.680 = 0.150. Lower pressure gives more dissociation, as Le Chatelier says for the side with more gas moles.",
          "write": "0.320² ÷ 0.680 = 0.150 bar ✓; α rises as P falls ✓",
          "fig": "<svg viewBox=\"0 0 290 152\"><line x1=\"40\" y1=\"126\" x2=\"270\" y2=\"126\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"126\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"46\" y=\"18\" text-anchor=\"start\" class=\"ts\">α</text><rect x=\"90\" y=\"94.3\" width=\"50\" height=\"31.7\" class=\"fn\"/><rect x=\"90\" y=\"94.3\" width=\"50\" height=\"31.7\" class=\"k1\"/><text x=\"115\" y=\"88.3\" text-anchor=\"middle\" class=\"tn\">0.190</text><rect x=\"190\" y=\"39\" width=\"50\" height=\"87\" class=\"fg\"/><rect x=\"190\" y=\"39\" width=\"50\" height=\"87\" class=\"g\"/><text x=\"215\" y=\"33\" text-anchor=\"middle\" class=\"tg\">0.522</text><text x=\"115\" y=\"144\" text-anchor=\"middle\" class=\"ts\">P = 1.00 bar</text><text x=\"215\" y=\"144\" text-anchor=\"middle\" class=\"ts\">P = 0.100 bar</text></svg>",
          "cap": "Lower total pressure, more dissociation"
        }
      ],
      "answer": "α = 0.190 (19.0%) at 1.00 bar and α = 0.522 (52.2%) at 0.100 bar.",
      "carry": "For gas dissociation, start from 1 mol, write the total moles, turn amounts into mole fractions and then into partial pressures. The total pressure stays in the result whenever Δn is not zero.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"31\" y=\"82\" width=\"78\" height=\"48\" class=\"fn\"/><path d=\"M30 20V130H110V20\" class=\"k\"/><rect x=\"31\" y=\"74\" width=\"78\" height=\"8\" class=\"fs\"/><rect x=\"31\" y=\"74\" width=\"78\" height=\"8\" class=\"k1\"/><text x=\"70\" y=\"104\" text-anchor=\"middle\" class=\"ts\">N₂O₄ ⇌ 2NO₂</text><text x=\"70\" y=\"60\" text-anchor=\"middle\" class=\"to\">α = ?</text><rect x=\"171\" y=\"36\" width=\"78\" height=\"94\" class=\"fn\"/><path d=\"M170 20V130H250V20\" class=\"k\"/><rect x=\"171\" y=\"28\" width=\"78\" height=\"8\" class=\"fs\"/><rect x=\"171\" y=\"28\" width=\"78\" height=\"8\" class=\"k1\"/><text x=\"210\" y=\"70\" text-anchor=\"middle\" class=\"ts\">N₂O₄ ⇌ 2NO₂</text><text x=\"210\" y=\"96\" text-anchor=\"middle\" class=\"to\">α = ?</text><text x=\"70\" y=\"150\" text-anchor=\"middle\" class=\"tn\">P = 1.00 bar</text><text x=\"210\" y=\"150\" text-anchor=\"middle\" class=\"tn\">P = 0.100 bar</text></svg>",
      "cap": "The same gas mixture held at two total pressures"
    },
    {
      "title": "Which silver salt precipitates first?",
      "level": "JEE Main",
      "q": "A solution is 0.010 M in Cl⁻ and 0.010 M in CrO₄²⁻. Solid AgNO₃ is added a little at a time (ignore any change in volume). K_sp: AgCl 1.8 × 10⁻¹⁰, Ag₂CrO₄ 1.1 × 10⁻¹². (a) Which salt precipitates first? (b) What is [Cl⁻] when Ag₂CrO₄ just begins to precipitate, and what fraction of the chloride is still in solution?",
      "hard": "It is tempting to say that the salt with the smaller K_sp comes out first, which is wrong here. You need the [Ag⁺] that each salt needs, and the chromate one involves a square.",
      "steps": [
        {
          "move": "Recall",
          "think": "A salt starts to precipitate when its ionic product reaches K_sp. So for each salt find the smallest [Ag⁺] that makes the ionic product equal to K_sp.",
          "write": "$[Ag^+][Cl^-] = 1.8 \\times 10^{-10}$; $[Ag^+]^2[CrO_4^{2-}] = 1.1 \\times 10^{-12}$"
        },
        {
          "move": "Do",
          "think": "Put in 0.010 M for each anion.",
          "write": "AgCl: $[Ag^+] = \\dfrac{1.8 \\times 10^{-10}}{0.010} = 1.8 \\times 10^{-8}$ M. Ag₂CrO₄: $[Ag^+] = \\sqrt{\\dfrac{1.1 \\times 10^{-12}}{0.010}} = 1.05 \\times 10^{-5}$ M"
        },
        {
          "move": "Reason",
          "think": "As AgNO₃ is added, [Ag⁺] rises from zero and reaches 1.8 × 10⁻⁸ M long before 1.05 × 10⁻⁵ M. So AgCl comes out first, although its K_sp is the larger one.",
          "write": "AgCl needs about 580 times less Ag⁺, so it precipitates first",
          "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"30\" y1=\"50\" x2=\"262\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"40\" text-anchor=\"middle\" class=\"to\">[Ag⁺] rises as AgNO₃ is added</text><line x1=\"20\" y1=\"80\" x2=\"274\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"76\" x2=\"20\" y2=\"84\" class=\"k1\"/><line x1=\"56\" y1=\"76\" x2=\"56\" y2=\"84\" class=\"k1\"/><line x1=\"92\" y1=\"76\" x2=\"92\" y2=\"84\" class=\"k1\"/><line x1=\"128\" y1=\"76\" x2=\"128\" y2=\"84\" class=\"k1\"/><line x1=\"164\" y1=\"76\" x2=\"164\" y2=\"84\" class=\"k1\"/><line x1=\"200\" y1=\"76\" x2=\"200\" y2=\"84\" class=\"k1\"/><line x1=\"236\" y1=\"76\" x2=\"236\" y2=\"84\" class=\"k1\"/><line x1=\"272\" y1=\"76\" x2=\"272\" y2=\"84\" class=\"k1\"/><line x1=\"101.2\" y1=\"70\" x2=\"101.2\" y2=\"90\" class=\"k\"/><text x=\"101.2\" y=\"106\" text-anchor=\"middle\" class=\"tn\">1.8 × 10⁻⁸ M</text><text x=\"101.2\" y=\"122\" text-anchor=\"middle\" class=\"ts\">AgCl starts</text><line x1=\"200.8\" y1=\"70\" x2=\"200.8\" y2=\"90\" class=\"k\"/><text x=\"200.8\" y=\"106\" text-anchor=\"middle\" class=\"tn\">1.05 × 10⁻⁵ M</text><text x=\"200.8\" y=\"122\" text-anchor=\"middle\" class=\"ts\">Ag₂CrO₄ starts</text><text x=\"20\" y=\"70\" text-anchor=\"middle\" class=\"ts\">10⁻¹⁰</text><text x=\"272\" y=\"70\" text-anchor=\"middle\" class=\"ts\">10⁻³</text><text x=\"145\" y=\"144\" text-anchor=\"middle\" class=\"ts\">each tick is a factor of 10</text></svg>",
          "cap": "The Ag⁺ needed by each salt, on a log scale"
        },
        {
          "move": "Idea",
          "think": "While AgCl keeps precipitating, [Cl⁻] falls and [Ag⁺] climbs. Red Ag₂CrO₄ appears only when [Ag⁺] reaches 1.05 × 10⁻⁵ M. At that moment the solution is still saturated with AgCl.",
          "write": "At that moment $[Cl^-] = K_{sp}(AgCl)/[Ag^+]$"
        },
        {
          "move": "Do",
          "think": "Divide, then compare with the starting 0.010 M.",
          "write": "$[Cl^-] = \\dfrac{1.8 \\times 10^{-10}}{1.05 \\times 10^{-5}} = 1.7 \\times 10^{-5}$ M, which is $0.17\\%$ of 0.010 M",
          "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"145\" y=\"36\" text-anchor=\"middle\" class=\"ts\">Cl⁻ at the start: 0.010 M</text><rect x=\"20\" y=\"50\" width=\"246\" height=\"30\" class=\"fn\"/><rect x=\"20\" y=\"50\" width=\"246\" height=\"30\" class=\"k1\"/><rect x=\"266\" y=\"50\" width=\"4\" height=\"30\" class=\"fo\"/><rect x=\"266\" y=\"50\" width=\"4\" height=\"30\" class=\"a\"/><text x=\"143\" y=\"70\" text-anchor=\"middle\" class=\"tn\">precipitated as AgCl: 99.8%</text><line x1=\"252\" y1=\"108\" x2=\"266\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"272\" y=\"124\" text-anchor=\"end\" class=\"to\">still dissolved: 0.17%</text></svg>",
          "cap": "Almost all the chloride is out before any chromate appears (the sliver is drawn wider than to scale)"
        },
        {
          "move": "Check",
          "think": "The ionic product of AgCl at that moment is 1.05 × 10⁻⁵ × 1.7 × 10⁻⁵ = 1.8 × 10⁻¹⁰, equal to K_sp, as it should be. Over 99.8% of the chloride is already out, which is why a little chromate can mark the end point when chloride is titrated with silver nitrate (Mohr’s method).",
          "write": "Ionic product = K_sp(AgCl) ✓; 99.8% of Cl⁻ removed ✓"
        }
      ],
      "answer": "(a) AgCl precipitates first. (b) [Cl⁻] = 1.7 × 10⁻⁵ M when Ag₂CrO₄ starts to form, so only about 0.17% of the chloride is left in solution.",
      "carry": "To decide what precipitates first, compare the concentration of the added ion that each salt needs, not the K_sp values themselves, unless the salts have the same formula type.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"145\" y1=\"6\" x2=\"145\" y2=\"36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"155\" y=\"18\" text-anchor=\"start\" class=\"to\">solid AgNO₃</text><rect x=\"70\" y=\"60\" width=\"150\" height=\"80\" class=\"fn\"/><path d=\"M66 40L70 44V140H220V44L224 40\" class=\"k\"/><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"tn\">Cl⁻ 0.010 M</text><text x=\"145\" y=\"116\" text-anchor=\"middle\" class=\"tn\">CrO₄²⁻ 0.010 M</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"ts\">Which solid appears first?</text></svg>",
      "cap": "Two anions at 0.010 M each; Ag⁺ is added a little at a time"
    },
    {
      "title": "Choosing the conditions for the Haber process",
      "level": "Board 5 marks · JEE Main",
      "q": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH° = −92.4 kJ mol⁻¹. (a) Show with Q what happens at once when the volume of the equilibrium mixture is halved at constant temperature. (b) Explain why industry uses about 700 K and 200 atm with an iron catalyst. (c) What does adding argon do at constant volume, and at constant pressure?",
      "hard": "This needs reasons, not just a number. Each change works through a different route (Q, K or speed), and it is easy to say that a catalyst or an inert gas shifts the equilibrium.",
      "steps": [
        {
          "move": "Read",
          "think": "Count the gas moles and note the sign of ΔH, because these decide the pressure and temperature effects.",
          "write": "$\\Delta n_g = 2 - 4 = -2$; forward reaction exothermic"
        },
        {
          "move": "Do",
          "think": "Halving the volume doubles every concentration at once. Put the doubled values into Q.",
          "write": "$Q_{new} = \\dfrac{(2[NH_3])^2}{(2[N_2])(2[H_2])^3} = \\dfrac{4}{16}Q = \\dfrac{Q}{4}$",
          "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"21\" y=\"48\" width=\"88\" height=\"82\" class=\"fn\"/><path d=\"M20 24V130H110V24\" class=\"k\"/><rect x=\"21\" y=\"40\" width=\"88\" height=\"8\" class=\"fs\"/><rect x=\"21\" y=\"40\" width=\"88\" height=\"8\" class=\"k1\"/><text x=\"65\" y=\"92\" text-anchor=\"middle\" class=\"tn\">Q = K</text><line x1=\"120\" y1=\"88\" x2=\"170\" y2=\"88\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"145\" y=\"78\" text-anchor=\"middle\" class=\"ts\">squeeze</text><rect x=\"181\" y=\"88\" width=\"88\" height=\"42\" class=\"fn\"/><path d=\"M180 24V130H270V24\" class=\"k\"/><rect x=\"181\" y=\"80\" width=\"88\" height=\"8\" class=\"fs\"/><rect x=\"181\" y=\"80\" width=\"88\" height=\"8\" class=\"k1\"/><line x1=\"225\" y1=\"36\" x2=\"225\" y2=\"76\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"225\" y=\"114\" text-anchor=\"middle\" class=\"to\">Q = K/4</text><text x=\"65\" y=\"150\" text-anchor=\"middle\" class=\"tn\">volume V</text><text x=\"225\" y=\"150\" text-anchor=\"middle\" class=\"to\">volume V/2</text></svg>",
          "cap": "Halve the volume: every concentration doubles at once"
        },
        {
          "move": "Reason",
          "think": "Before the change Q was equal to K, so now Q is less than K. The reaction goes forward and makes more NH₃ until Q is equal to K again. So high pressure helps.",
          "write": "$Q = K/4 \\lt K$, so the reaction goes forward: more NH₃"
        },
        {
          "move": "Reason",
          "think": "The forward reaction gives out heat, so K falls as T rises. A low temperature gives the most ammonia at equilibrium, but the reaction is then far too slow. About 700 K is a compromise between yield and rate.",
          "write": "Low T: large K but slow. About 700 K: fast enough, fair yield",
          "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"30\" y1=\"130\" x2=\"276\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"130\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"36\" y=\"18\" text-anchor=\"start\" class=\"ts\">K or rate</text><text x=\"272\" y=\"146\" text-anchor=\"middle\" class=\"ts\">T</text><polyline points=\"40,25 43.7,31.3 47.4,37.2 51.1,42.7 54.8,48 58.5,52.9 62.2,57.5 65.9,61.8 69.6,65.9 73.3,69.7 77,73.3 80.7,76.7 84.4,79.9 88.1,82.9 91.8,85.7 95.5,88.4 99.2,90.9 102.9,93.2 106.6,95.4 110.3,97.5 114,99.4 117.7,101.2 121.4,103 125.1,104.6 128.8,106.1 132.5,107.5 136.2,108.9 139.9,110.1 143.6,111.3 147.3,112.4 151,113.5 154.7,114.5 158.4,115.4 162.1,116.3 165.8,117.1 169.5,117.9 173.2,118.6 176.9,119.3 180.6,119.9 184.3,120.5 188,121.1 191.7,121.6 195.4,122.1 199.1,122.6 202.8,123 206.5,123.5 210.2,123.8 213.9,124.2 217.6,124.6 221.3,124.9 225,125.2 228.7,125.5 232.4,125.7 236.1,126 239.8,126.2 243.5,126.5 247.2,126.7 250.9,126.9 254.6,127.1 258.3,127.2 262,127.4\" class=\"k\"/><text x=\"62\" y=\"32\" text-anchor=\"start\" class=\"tn\">K</text><polyline points=\"40,125 43.7,124.6 47.4,124.2 51.1,123.8 54.8,123.4 58.5,123 62.2,122.5 65.9,122.1 69.6,121.6 73.3,121.1 77,120.5 80.7,120 84.4,119.4 88.1,118.8 91.8,118.1 95.5,117.5 99.2,116.8 102.9,116.1 106.6,115.3 110.3,114.6 114,113.8 117.7,112.9 121.4,112 125.1,111.1 128.8,110.2 132.5,109.2 136.2,108.2 139.9,107.1 143.6,106 147.3,104.8 151,103.6 154.7,102.3 158.4,101 162.1,99.6 165.8,98.2 169.5,96.7 173.2,95.1 176.9,93.5 180.6,91.8 184.3,90 188,88.2 191.7,86.3 195.4,84.3 199.1,82.2 202.8,80 206.5,77.8 210.2,75.4 213.9,73 217.6,70.4 221.3,67.8 225,65 228.7,62.1 232.4,59.1 236.1,56 239.8,52.7 243.5,49.3 247.2,45.7 250.9,42 254.6,38.2 258.3,34.2 262,30\" class=\"g\"/><text x=\"250\" y=\"30\" text-anchor=\"end\" class=\"tg\">rate</text><line x1=\"170\" y1=\"136\" x2=\"170\" y2=\"30\" class=\"m d\"/><text x=\"170\" y=\"150\" text-anchor=\"middle\" class=\"to\">about 700 K</text></svg>",
          "cap": "Lower temperature: larger K but slower reaction; about 700 K is the compromise"
        },
        {
          "move": "Reason",
          "think": "Iron speeds up both directions equally. It does not change K, but it lets the plant reach equilibrium quickly at a temperature where K is still useful. About 200 atm is a balance between yield and the cost and danger of very high pressure.",
          "write": "Fe catalyst: same K, equilibrium reached sooner"
        },
        {
          "move": "Reason",
          "think": "Argon at constant volume leaves every partial pressure the same, so Q is unchanged and nothing shifts. At constant pressure the gas must expand, partial pressures fall, Q rises above K and some NH₃ breaks up.",
          "write": "Constant V: no shift. Constant P: shift back, less NH₃"
        },
        {
          "move": "Check",
          "think": "The Q factor is 2 raised to Δn: 2⁻² = 1/4. Only the temperature change altered K; pressure and argon acted through Q, and the catalyst through the speed.",
          "write": "$2^{\\Delta n} = 2^{-2} = 1/4$ ✓"
        }
      ],
      "answer": "(a) Q falls to K/4, so the reaction moves forward and more NH₃ forms. (b) High pressure favours the side with fewer gas moles; a low temperature would give a larger K but too slow a reaction, so about 700 K is a compromise, and iron makes equilibrium come quickly without changing K. (c) Argon at constant volume does nothing; at constant pressure it lowers the partial pressures, so the equilibrium moves back and less NH₃ is present.",
      "carry": "For any disturbance, ask: does it change K (only temperature), or does it change Q (concentration, pressure, inert gas at constant pressure), or only the speed (catalyst)? Then compare Q with K.",
      "fig": "<svg viewBox=\"0 0 290 162\"><text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"tn\">N₂ + 3H₂ ⇌ 2NH₃, ΔH° = −92.4 kJ</text><rect x=\"61\" y=\"38\" width=\"168\" height=\"102\" class=\"fn\"/><path d=\"M60 24V140H230V24\" class=\"k\"/><rect x=\"61\" y=\"30\" width=\"168\" height=\"8\" class=\"fs\"/><rect x=\"61\" y=\"30\" width=\"168\" height=\"8\" class=\"k1\"/><text x=\"92\" y=\"68\" text-anchor=\"middle\" class=\"tn\">N₂</text><text x=\"142\" y=\"62\" text-anchor=\"middle\" class=\"ts\">H₂</text><text x=\"194\" y=\"76\" text-anchor=\"middle\" class=\"ts\">H₂</text><text x=\"112\" y=\"108\" text-anchor=\"middle\" class=\"to\">NH₃</text><text x=\"170\" y=\"120\" text-anchor=\"middle\" class=\"ts\">H₂</text><text x=\"206\" y=\"104\" text-anchor=\"middle\" class=\"tn\">N₂</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"to\">NH₃</text><text x=\"145\" y=\"157\" text-anchor=\"middle\" class=\"ts\">iron catalyst, about 700 K, 200 atm</text></svg>",
      "cap": "The Haber process: an equilibrium mixture in a cylinder"
    }
  ],
  "stuck": [
    {
      "move": "Draw the ICE table",
      "how": "Write the equation across the top and three rows under it: initial, change and equilibrium. One unknown x, and changes in the ratio of the coefficients.",
      "eg": "H₂ + I₂ ⇌ 2HI with 1.0 M of each reactant and K_c = 49: equilibrium 1.0 − x, 1.0 − x and 2x. Both sides are perfect squares, so 2x/(1.0 − x) = 7, x = 7/9 = 0.778 and [HI] = 1.56 M.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"12\" y=\"10\" width=\"265\" height=\"26\" class=\"fn\"/><rect x=\"12\" y=\"88\" width=\"265\" height=\"26\" class=\"fo\"/><line x1=\"12\" y1=\"10\" x2=\"277\" y2=\"10\" class=\"k1\"/><line x1=\"12\" y1=\"36\" x2=\"277\" y2=\"36\" class=\"k1\"/><line x1=\"12\" y1=\"62\" x2=\"277\" y2=\"62\" class=\"k1\"/><line x1=\"12\" y1=\"88\" x2=\"277\" y2=\"88\" class=\"k1\"/><line x1=\"12\" y1=\"114\" x2=\"277\" y2=\"114\" class=\"k1\"/><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"114\" class=\"k1\"/><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"114\" class=\"k1\"/><line x1=\"147\" y1=\"10\" x2=\"147\" y2=\"114\" class=\"k1\"/><line x1=\"212\" y1=\"10\" x2=\"212\" y2=\"114\" class=\"k1\"/><line x1=\"277\" y1=\"10\" x2=\"277\" y2=\"114\" class=\"k1\"/><text x=\"114.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">H₂</text><text x=\"179.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">I₂</text><text x=\"244.5\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">2HI</text><text x=\"47\" y=\"53.5\" text-anchor=\"middle\" class=\"ts\">initial</text><text x=\"114.5\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">1.0</text><text x=\"179.5\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">1.0</text><text x=\"244.5\" y=\"53.5\" text-anchor=\"middle\" class=\"t\">0</text><text x=\"47\" y=\"79.5\" text-anchor=\"middle\" class=\"ts\">change</text><text x=\"114.5\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">−x</text><text x=\"179.5\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">−x</text><text x=\"244.5\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">+2x</text><text x=\"47\" y=\"105.5\" text-anchor=\"middle\" class=\"ts\">equilibrium</text><text x=\"114.5\" y=\"105.5\" text-anchor=\"middle\" class=\"to\">1.0 − x</text><text x=\"179.5\" y=\"105.5\" text-anchor=\"middle\" class=\"to\">1.0 − x</text><text x=\"244.5\" y=\"105.5\" text-anchor=\"middle\" class=\"to\">2x</text><text x=\"145\" y=\"138\" text-anchor=\"middle\" class=\"to\">Kc = 49, so 2x ÷ (1.0 − x) = 7</text></svg>",
      "cap": "ICE table for H₂ + I₂ ⇌ 2HI, starting with 1.0 M of each reactant"
    },
    {
      "move": "Check the units",
      "how": "Use R = 0.0831 L bar K⁻¹ mol⁻¹ in K_p = K_c(RT)^Δn, with pressures in bar and concentrations in mol L⁻¹. R = 8.314 belongs to ΔG° = −RT ln K.",
      "eg": "N₂O₄ ⇌ 2NO₂: K_p = 6.06 × 10⁻³ × 0.0831 × 298 = 0.150 bar. With 8.314 by mistake you get 15.0, a hundred times too big.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"8\" y=\"8\" width=\"274\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"145\" y=\"28\" text-anchor=\"middle\" class=\"tn\">R = 0.0831 L bar K⁻¹ mol⁻¹</text><text x=\"145\" y=\"48\" text-anchor=\"middle\" class=\"tg\">Kp = 0.150 bar ✓</text><rect x=\"8\" y=\"70\" width=\"274\" height=\"50\" rx=\"8\" class=\"fo\"/><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"tn\">R = 8.314 by mistake</text><text x=\"145\" y=\"110\" text-anchor=\"middle\" class=\"tr\">Kp = 15.0 ✗</text></svg>",
      "cap": "The same Kc, two values of R"
    },
    {
      "move": "Try an extreme case",
      "how": "Push a quantity to its limit and see whether your answer still makes sense. A formula that gives nonsense at the limit has been used outside its range.",
      "eg": "Keep diluting HCl. pH = −log C would give pH 8 at 10⁻⁸ M, a basic acid, which is impossible. At the limit the water sets the pH, so it approaches 7 and never passes it: 10⁻⁸ M HCl has pH 6.98.",
      "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"35\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"35\" y1=\"140\" x2=\"35\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"42\" y=\"16\" text-anchor=\"start\" class=\"ts\">pH</text><line x1=\"35\" y1=\"56\" x2=\"276\" y2=\"56\" class=\"m d\"/><text x=\"28\" y=\"60\" text-anchor=\"end\" class=\"ts\">7</text><line x1=\"35\" y1=\"128\" x2=\"270\" y2=\"20\" class=\"r d\"/><text x=\"200\" y=\"30\" text-anchor=\"end\" class=\"tr\">pH = −log C</text><polyline points=\"35,128 37.9,126.6 40.9,125.3 43.8,123.9 46.8,122.6 49.7,121.2 52.6,119.9 55.6,118.5 58.5,117.2 61.4,115.8 64.4,114.5 67.3,113.1 70.3,111.8 73.2,110.4 76.1,109.1 79.1,107.7 82,106.4 84.9,105 87.9,103.7 90.8,102.3 93.8,101 96.7,99.6 99.6,98.3 102.6,96.9 105.5,95.6 108.4,94.2 111.4,92.9 114.3,91.5 117.3,90.2 120.2,88.8 123.1,87.5 126.1,86.1 129,84.8 131.9,83.4 134.9,82.1 137.8,80.7 140.8,79.4 143.7,78 146.6,76.7 149.6,75.4 152.5,74 155.4,72.7 158.4,71.3 161.3,70 164.3,68.6 167.2,67.3 170.1,66 173.1,64.7 176,63.5 178.9,62.3 181.9,61.2 184.8,60.3 187.8,59.4 190.7,58.7 193.6,58.1 196.6,57.7 199.5,57.3 202.4,57 205.4,56.8 208.3,56.6 211.3,56.5 214.2,56.4 217.1,56.3 220.1,56.2 223,56.2 225.9,56.1 228.9,56.1 231.8,56.1 234.8,56.1 237.7,56 240.6,56 243.6,56 246.5,56 249.4,56 252.4,56 255.3,56 258.3,56 261.2,56 264.1,56 267.1,56 270,56\" class=\"g\"/><text x=\"268\" y=\"76\" text-anchor=\"end\" class=\"tg\">real pH</text><circle cx=\"217.8\" cy=\"56.2\" r=\"4\" class=\"dot\"/><text x=\"217.8\" y=\"98\" text-anchor=\"middle\" class=\"to\">10⁻⁸ M</text><text x=\"152\" y=\"158\" text-anchor=\"middle\" class=\"ts\">C smaller (more dilute) to the right</text></svg>",
      "cap": "Diluting an acid: the pH climbs towards 7 but never passes it"
    },
    {
      "move": "Work backwards",
      "how": "If the answer is given and a constant is asked for, turn the answer into concentrations first and then put them into the K expression.",
      "eg": "A 0.10 M weak acid has pH 3.00. Then [H₃O⁺] = [A⁻] = 1.0 × 10⁻³ M and [HA] = 0.10 − 0.001 = 0.099 M, so K_a = (10⁻³)² ÷ 0.099 = 1.0 × 10⁻⁵.",
      "fig": "<svg viewBox=\"0 0 290 125\"><rect x=\"10\" y=\"12\" width=\"125\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"72.5\" y=\"30\" text-anchor=\"middle\" class=\"tn\">pH 3.00</text><text x=\"72.5\" y=\"46\" text-anchor=\"middle\" class=\"ts\">the answer given</text><rect x=\"155\" y=\"12\" width=\"125\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"217.5\" y=\"30\" text-anchor=\"middle\" class=\"tn\">[H₃O⁺] = 10⁻³ M</text><text x=\"217.5\" y=\"46\" text-anchor=\"middle\" class=\"ts\">equal to [A⁻]</text><rect x=\"10\" y=\"74\" width=\"125\" height=\"42\" rx=\"8\" class=\"fn\"/><text x=\"72.5\" y=\"92\" text-anchor=\"middle\" class=\"tn\">[HA] = 0.099 M</text><text x=\"72.5\" y=\"108\" text-anchor=\"middle\" class=\"ts\">0.10 − 0.001</text><rect x=\"155\" y=\"74\" width=\"125\" height=\"42\" rx=\"8\" class=\"fg\"/><text x=\"217.5\" y=\"92\" text-anchor=\"middle\" class=\"tg\">Ka = 1.0 × 10⁻⁵</text><text x=\"217.5\" y=\"108\" text-anchor=\"middle\" class=\"ts\">(10⁻³)² ÷ 0.099</text><line x1=\"136\" y1=\"33\" x2=\"153\" y2=\"33\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"200\" y1=\"56\" x2=\"100\" y2=\"72\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"136\" y1=\"95\" x2=\"153\" y2=\"95\" class=\"m\" marker-end=\"url(#am)\"/></svg>",
      "cap": "Start from the given pH and work back to Ka"
    },
    {
      "move": "Split it into steps",
      "how": "When a strong acid or base is added to a buffer, first let it react completely, then use the Henderson equation with the new amounts.",
      "eg": "100 mL of 0.10 M CH₃COOH and 0.10 M CH₃COONa (pK_a 4.74), plus 1.0 mmol HCl. Step 1: acetate 10 → 9.0 mmol, acid 10 → 11.0 mmol. Step 2: pH = 4.74 + log(9.0/11.0) = 4.65.",
      "fig": "<svg viewBox=\"0 0 290 144\"><rect x=\"8\" y=\"8\" width=\"274\" height=\"40\" rx=\"8\" class=\"fn\"/><text x=\"145\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Step 1: react fully</text><text x=\"145\" y=\"41\" text-anchor=\"middle\" class=\"ts\">H⁺ + CH₃COO⁻ → CH₃COOH</text><text x=\"145\" y=\"66\" text-anchor=\"middle\" class=\"tn\">CH₃COO⁻: 10 → 9.0 mmol</text><text x=\"145\" y=\"85\" text-anchor=\"middle\" class=\"tn\">CH₃COOH: 10 → 11.0 mmol</text><rect x=\"8\" y=\"96\" width=\"274\" height=\"40\" rx=\"8\" class=\"fg\"/><text x=\"145\" y=\"113\" text-anchor=\"middle\" class=\"tg\">Step 2: Henderson</text><text x=\"145\" y=\"129\" text-anchor=\"middle\" class=\"ts\">pH = 4.74 + log(9.0 ÷ 11.0) = 4.65</text></svg>",
      "cap": "Let the added acid react first, then use the Henderson equation"
    },
    {
      "move": "Check by substituting back",
      "how": "Put your equilibrium values back into K. If they do not give K, an error has crept in, often a sign or a wrong root of the quadratic.",
      "eg": "PCl₅ ⇌ PCl₃ + Cl₂, K_c = 0.040, starting with 0.20 M PCl₅: the quadratic gives x = 0.0717. Check: 0.0717² ÷ (0.20 − 0.0717) = 0.0051 ÷ 0.128 = 0.040 ✓. The other root, −0.112, gives negative concentrations.",
      "fig": "<svg viewBox=\"0 0 290 132\"><rect x=\"113.8\" y=\"50\" width=\"125\" height=\"20\" class=\"fg\"/><line x1=\"20\" y1=\"60\" x2=\"274\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"113.8\" y1=\"52\" x2=\"113.8\" y2=\"68\" class=\"k1\"/><line x1=\"238.8\" y1=\"52\" x2=\"238.8\" y2=\"68\" class=\"k1\"/><text x=\"113.8\" y=\"84\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"238.8\" y=\"84\" text-anchor=\"middle\" class=\"ts\">0.20</text><circle cx=\"43.8\" cy=\"60\" r=\"5\" class=\"pos\"/><text x=\"43.8\" y=\"40\" text-anchor=\"middle\" class=\"tr\">−0.112</text><circle cx=\"158.6\" cy=\"60\" r=\"5\" class=\"fg\"/><circle cx=\"158.6\" cy=\"60\" r=\"5\" class=\"g\"/><text x=\"158.6\" y=\"40\" text-anchor=\"middle\" class=\"tg\">0.0717</text><text x=\"176\" y=\"102\" text-anchor=\"middle\" class=\"ts\">x must lie between 0 and 0.20</text><text x=\"145\" y=\"124\" text-anchor=\"middle\" class=\"tg\">0.0717² ÷ 0.128 = 0.040 ✓</text></svg>",
      "cap": "Only one root of the quadratic lies between 0 and 0.20 M"
    }
  ],
  "checks": [
    "Pure solids and liquids stay out of K, and K changes only with temperature.",
    "Compare Q with K to find the direction; the change row follows the coefficients.",
    "K_p = K_c(RT)^Δn uses R = 0.0831 L bar K⁻¹ mol⁻¹, and Δn counts moles of gas only.",
    "Use √(K_a C) only if α comes out under 5%; an acid, however dilute, never has pH above 7."
  ],
  "life": {
    "examples": [
      {
        "title": "Gas dissolved under pressure",
        "q": "Soda water is sealed with CO₂ under pressure, so CO₂(g) ⇌ CO₂(aq) is at equilibrium in the bottle. What happens when the bottle is opened, and why does a warm bottle go flat faster?",
        "life": "Soda water and cold drinks are bottled with carbon dioxide under pressure. When you open the bottle it hisses and bubbles, and an open bottle left in the sun goes flat sooner than one kept in the fridge.",
        "solve": "The real thing says: less pressure, less gas stays dissolved. Prove it: for CO₂(g) ⇌ CO₂(aq), K = [CO₂(aq)] ÷ p(CO₂) is fixed at a given temperature (this is Henry’s law). Opening the bottle lets p(CO₂) above the drink fall to almost nothing, so Q = [CO₂(aq)] ÷ p(CO₂) becomes much larger than K and the equilibrium shifts back: CO₂ leaves as bubbles. If p(CO₂) falls to a quarter, the dissolved CO₂ at equilibrium also falls to a quarter. Dissolving a gas gives out heat, so warming lowers K, and a warm drink holds less CO₂.",
        "cap": "Sealed, the CO₂ above the drink keeps it in solution; opened, that pressure is lost",
        "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"41\" y=\"74\" width=\"58\" height=\"67\" class=\"fn\"/><path d=\"M60 22V40L40 60V142H100V60L80 40V22\" class=\"k\"/><rect x=\"57\" y=\"15\" width=\"26\" height=\"8\" class=\"fs\"/><rect x=\"57\" y=\"15\" width=\"26\" height=\"8\" class=\"k1\"/><text x=\"70\" y=\"68\" text-anchor=\"middle\" class=\"ts\">CO₂ gas</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" class=\"tn\">CO₂(aq)</text><rect x=\"181\" y=\"74\" width=\"58\" height=\"67\" class=\"fn\"/><path d=\"M200 22V40L180 60V142H240V60L220 40V22\" class=\"k\"/><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"4\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"196\" cy=\"120\" r=\"3.5\" class=\"fw\"/><circle cx=\"196\" cy=\"120\" r=\"3.5\" class=\"k1\"/><circle cx=\"222\" cy=\"128\" r=\"3.5\" class=\"fw\"/><circle cx=\"222\" cy=\"128\" r=\"3.5\" class=\"k1\"/><circle cx=\"208\" cy=\"98\" r=\"3.5\" class=\"fw\"/><circle cx=\"208\" cy=\"98\" r=\"3.5\" class=\"k1\"/><circle cx=\"190\" cy=\"86\" r=\"3.5\" class=\"fw\"/><circle cx=\"190\" cy=\"86\" r=\"3.5\" class=\"k1\"/><circle cx=\"226\" cy=\"94\" r=\"3.5\" class=\"fw\"/><circle cx=\"226\" cy=\"94\" r=\"3.5\" class=\"k1\"/><circle cx=\"210\" cy=\"66\" r=\"3.5\" class=\"fw\"/><circle cx=\"210\" cy=\"66\" r=\"3.5\" class=\"k1\"/><text x=\"70\" y=\"162\" text-anchor=\"middle\" class=\"ts\">sealed: p(CO₂) high</text><text x=\"210\" y=\"162\" text-anchor=\"middle\" class=\"to\">open: p(CO₂) falls</text></svg>"
      },
      {
        "title": "A buffer in the blood",
        "q": "Find the pH of a buffer in which [HCO₃⁻] is 20 times [H₂CO₃], taking pKa of H₂CO₃ as 6.1. Why does a little added acid hardly change it?",
        "life": "Human blood stays at a pH close to 7.4, mainly because of the buffer made by carbonic acid (H₂CO₃) and hydrogencarbonate ions (HCO₃⁻). Doctors treat a blood pH below about 7.35 or above about 7.45 as a medical problem.",
        "solve": "The real thing says: the pH stays near 7.4 even when acids enter the blood. Prove it with the Henderson equation: pH = pKa + log([HCO₃⁻] ÷ [H₂CO₃]) = 6.1 + log 20 = 6.1 + 1.30 = 7.40. Added H⁺ reacts with HCO₃⁻ to give H₂CO₃. If acid equal to one tenth of the H₂CO₃ present is added, the ratio becomes 19.9 : 1.1, and pH = 6.1 + log 18.1 = 7.36, a change of only 0.04. The lungs then breathe out the extra H₂CO₃ as CO₂.",
        "cap": "The ratio of the two forms, about 20 to 1, sets the pH",
        "fig": "<svg viewBox=\"0 0 290 145\"><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"tn\">in blood plasma</text><text x=\"70\" y=\"52\" text-anchor=\"end\" class=\"tn\">HCO₃⁻</text><rect x=\"78\" y=\"40\" width=\"200\" height=\"16\" class=\"fn\"/><rect x=\"78\" y=\"40\" width=\"200\" height=\"16\" class=\"k1\"/><text x=\"178\" y=\"52\" text-anchor=\"middle\" class=\"tn\">20</text><text x=\"70\" y=\"82\" text-anchor=\"end\" class=\"tn\">H₂CO₃</text><rect x=\"78\" y=\"70\" width=\"10\" height=\"16\" class=\"fo\"/><rect x=\"78\" y=\"70\" width=\"10\" height=\"16\" class=\"a\"/><text x=\"96\" y=\"82\" text-anchor=\"start\" class=\"to\">1</text><text x=\"145\" y=\"110\" text-anchor=\"middle\" class=\"ts\">pKa = 6.1</text><text x=\"145\" y=\"134\" text-anchor=\"middle\" class=\"tg\">pH = 6.1 + log 20 = 7.40</text></svg>"
      },
      {
        "title": "Solubility product",
        "q": "K_sp of Mg(OH)₂ is 1.8 × 10⁻¹¹ at 298 K. Find its molar solubility in water and the pH of its saturated solution.",
        "life": "Milk of magnesia, a common antacid for an upset stomach, is Mg(OH)₂ shaken up in water. Only a little of it dissolves, so the liquid is only mildly basic and safe to swallow, yet it still neutralises excess stomach acid.",
        "solve": "The real thing says: it is a mild base because so little dissolves. Prove it: Mg(OH)₂(s) ⇌ Mg²⁺ + 2OH⁻, so K_sp = s × (2s)² = 4s³. Then s = ∛(1.8 × 10⁻¹¹ ÷ 4) = 1.65 × 10⁻⁴ M, [OH⁻] = 2s = 3.3 × 10⁻⁴ M, pOH = 3.48 and pH = 10.52. This matches the pH of milk of magnesia, about 10.5. In the stomach, H⁺ removes OH⁻, so more Mg(OH)₂ dissolves (Le Chatelier) and goes on neutralising the acid.",
        "cap": "Mostly undissolved solid, with a few Mg²⁺ and OH⁻ ions in solution",
        "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"80\" y=\"18\" text-anchor=\"middle\" class=\"tn\">milk of magnesia</text><rect x=\"24\" y=\"48\" width=\"112\" height=\"92\" class=\"fn\"/><path d=\"M20 30L24 34V140H136V34L140 30\" class=\"k\"/><rect x=\"25\" y=\"122\" width=\"110\" height=\"18\" class=\"fs\"/><rect x=\"25\" y=\"122\" width=\"110\" height=\"18\" class=\"k1\"/><text x=\"80\" y=\"135\" text-anchor=\"middle\" class=\"ts\">Mg(OH)₂(s)</text><text x=\"54\" y=\"72\" text-anchor=\"middle\" class=\"tn\">Mg²⁺</text><text x=\"106\" y=\"62\" text-anchor=\"middle\" class=\"tn\">OH⁻</text><text x=\"102\" y=\"104\" text-anchor=\"middle\" class=\"tn\">OH⁻</text><text x=\"220\" y=\"44\" text-anchor=\"middle\" class=\"ts\">Mg(OH)₂ ⇌ Mg²⁺ + 2OH⁻</text><text x=\"220\" y=\"68\" text-anchor=\"middle\" class=\"ts\">[Mg²⁺] = s, [OH⁻] = 2s</text><text x=\"220\" y=\"98\" text-anchor=\"middle\" class=\"tn\">Ksp = 4s³</text><text x=\"220\" y=\"128\" text-anchor=\"middle\" class=\"tg\">pH ≈ 10.5</text></svg>"
      }
    ]
  }
};
