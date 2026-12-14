/* Chemistry Studio (Class 11), Chapter 5 Chemical Thermodynamics: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry11",
  "id": "ch5",
  "model": {
    "name": "System, signs, state function, path",
    "idea": "Every question in this chapter is energy bookkeeping. Say what the system is, give every flow of energy its sign (into the system is positive), pick the state function that the conditions call for, and then use any convenient path, because a state function does not care how you got there.",
    "steps": [
      {
        "k": "Draw the boundary",
        "ask": "What is the system, and what can cross its boundary?",
        "tip": "Open, closed or isolated. Heat and work are energy crossing the boundary; the system does not \"contain\" either of them."
      },
      {
        "k": "Fix the signs",
        "ask": "Is this energy going into the system or leaving it?",
        "tip": "NCERT uses the IUPAC convention: q and w are positive when energy enters. Expansion work is negative, $w = -p_{ext}\\Delta V$."
      },
      {
        "k": "Pick the right quantity",
        "ask": "Constant volume, constant pressure, or a question about direction?",
        "tip": "$q_V = \\Delta U$, $q_p = \\Delta H$; at constant T and p, $\\Delta G = \\Delta H - T\\Delta S$ decides whether a change is spontaneous."
      },
      {
        "k": "Choose a convenient path",
        "ask": "Can I join the same start and end by steps whose values I know?",
        "tip": "Hess’s law: add, reverse or multiply equations and do the same to ΔH. With bond enthalpies: bonds broken minus bonds formed."
      },
      {
        "k": "Watch the units",
        "ask": "Am I mixing joules with kilojoules? Is T in kelvin?",
        "tip": "ΔS is usually given in J K⁻¹ and ΔH in kJ: divide ΔS by 1000 before you use ΔG = ΔH − TΔS."
      },
      {
        "k": "Check the sense",
        "ask": "Does the sign agree with what I know happens?",
        "tip": "Combustion is exothermic, melting has ΔS greater than zero, and a reversible expansion gives the most work."
      }
    ],
    "cues": [
      [
        "absorbs heat and does work: find ΔU",
        "$\\Delta U = q + w$, with heat in positive and work done by the system negative"
      ],
      [
        "bomb calorimeter",
        "constant volume, so the heat gives ΔU; convert with $\\Delta H = \\Delta U + \\Delta n_g RT$"
      ],
      [
        "ΔH of a reaction that cannot be measured directly",
        "Hess’s law: arrange known equations so that everything except the target cancels"
      ],
      [
        "bond enthalpies are given",
        "$\\Delta_r H = \\Sigma$ (bonds broken) $-$ $\\Sigma$ (bonds formed), for gases only"
      ],
      [
        "spontaneous above or below what temperature",
        "set $\\Delta G = 0$: $T = \\Delta H/\\Delta S$, with ΔS changed to kJ K⁻¹"
      ],
      [
        "K from ΔG°, or ΔG° from K",
        "$\\Delta G^\\circ = -2.303\\,RT\\log K$, with R = 8.314 J K⁻¹ mol⁻¹"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"100\" y=\"55\" width=\"100\" height=\"90\" rx=\"6\" class=\"fs\"/><rect x=\"100\" y=\"55\" width=\"100\" height=\"90\" rx=\"6\" class=\"k\"/><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">system</text><text x=\"150\" y=\"115\" text-anchor=\"middle\" class=\"to\">ΔU = q + w</text><line x1=\"20\" y1=\"80\" x2=\"96\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"55\" y=\"70\" text-anchor=\"middle\" class=\"to\">heat in</text><text x=\"55\" y=\"98\" text-anchor=\"middle\" class=\"to\">q +</text><line x1=\"204\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"242\" y=\"70\" text-anchor=\"middle\" class=\"tn\">heat out</text><text x=\"242\" y=\"98\" text-anchor=\"middle\" class=\"tn\">q −</text><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"51\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"26\" text-anchor=\"start\" class=\"to\">work on it: w +</text><line x1=\"150\" y1=\"149\" x2=\"150\" y2=\"188\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"158\" y=\"178\" text-anchor=\"start\" class=\"tn\">work by it: w −</text></svg>",
    "cap": "Into the system is plus; out of it is minus"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why do chemists use ΔH much more often than ΔU for reactions done in the laboratory?",
      "hint": "Most reactions are done in open flasks. What stays constant there? If the reaction makes a gas, where does part of the energy go?",
      "answer": "An open flask is at the constant pressure of the atmosphere. If a gas forms, the system pushes back the atmosphere and does work, so the heat given out is not equal to ΔU. Enthalpy, $H = U + pV$, includes this work, and the heat exchanged at constant pressure is exactly ΔH. So ΔH is the quantity we actually measure with a thermometer in an open vessel.",
      "fig": "<svg viewBox=\"0 0 260 175\"><rect x=\"80\" y=\"85\" width=\"100\" height=\"70\" class=\"fn\"/><path d=\"M76 50L80 54V155H180V54L184 50\" class=\"k\"/><circle cx=\"110\" cy=\"120\" r=\"5\" class=\"fw\"/><circle cx=\"110\" cy=\"120\" r=\"5\" class=\"k1\"/><circle cx=\"130\" cy=\"104\" r=\"4\" class=\"fw\"/><circle cx=\"130\" cy=\"104\" r=\"4\" class=\"k1\"/><circle cx=\"150\" cy=\"126\" r=\"6\" class=\"fw\"/><circle cx=\"150\" cy=\"126\" r=\"6\" class=\"k1\"/><circle cx=\"140\" cy=\"140\" r=\"4\" class=\"fw\"/><circle cx=\"140\" cy=\"140\" r=\"4\" class=\"k1\"/><line x1=\"105\" y1=\"8\" x2=\"105\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"8\" x2=\"130\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"155\" y1=\"8\" x2=\"155\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"200\" y=\"24\" text-anchor=\"start\" class=\"ts\">air pushes</text><text x=\"200\" y=\"38\" text-anchor=\"start\" class=\"ts\">at 1 bar</text><text x=\"130\" y=\"172\" text-anchor=\"middle\" class=\"ts\">reaction gives off a gas</text><line x1=\"196\" y1=\"112\" x2=\"168\" y2=\"120\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"200\" y=\"110\" text-anchor=\"start\" class=\"ts\">gas</text></svg>",
      "cap": "An open flask works at the constant pressure of the air"
    },
    {
      "type": "predict",
      "q": "Predict the sign of ΔS for each change: (a) CaCO₃(s) → CaO(s) + CO₂(g); (b) N₂(g) + 3H₂(g) → 2NH₃(g); (c) liquid water freezing to ice.",
      "hint": "Ask in which state the particles have more freedom, and whether the number of moles of gas goes up or down.",
      "answer": "(a) Positive: a gas forms from a solid, so the particles become far more spread out. (b) Negative: four moles of gas become two, so there are fewer ways to arrange the particles. (c) Negative: molecules lose freedom of movement when they lock into the crystal. The change in moles of gas is usually the most reliable guide.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"6\" y=\"14\" width=\"92\" height=\"52\" rx=\"8\" class=\"fn\"/><text x=\"52\" y=\"37\" text-anchor=\"middle\" class=\"tn\">CaCO₃(s)</text><text x=\"52\" y=\"53\" text-anchor=\"middle\" class=\"ts\">solid</text><rect x=\"104\" y=\"14\" width=\"92\" height=\"52\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"37\" text-anchor=\"middle\" class=\"tn\">N₂ + 3H₂</text><text x=\"150\" y=\"53\" text-anchor=\"middle\" class=\"ts\">4 mol gas</text><rect x=\"202\" y=\"14\" width=\"92\" height=\"52\" rx=\"8\" class=\"fn\"/><text x=\"248\" y=\"37\" text-anchor=\"middle\" class=\"tn\">water</text><text x=\"248\" y=\"53\" text-anchor=\"middle\" class=\"ts\">liquid</text><line x1=\"52\" y1=\"70\" x2=\"52\" y2=\"88\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"150\" y1=\"70\" x2=\"150\" y2=\"88\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"248\" y1=\"70\" x2=\"248\" y2=\"88\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"6\" y=\"92\" width=\"92\" height=\"52\" rx=\"8\" class=\"fo\"/><text x=\"52\" y=\"115\" text-anchor=\"middle\" class=\"to\">CaO + CO₂</text><text x=\"52\" y=\"131\" text-anchor=\"middle\" class=\"ts\">solid + gas</text><rect x=\"104\" y=\"92\" width=\"92\" height=\"52\" rx=\"8\" class=\"fo\"/><text x=\"150\" y=\"115\" text-anchor=\"middle\" class=\"to\">2NH₃</text><text x=\"150\" y=\"131\" text-anchor=\"middle\" class=\"ts\">2 mol gas</text><rect x=\"202\" y=\"92\" width=\"92\" height=\"52\" rx=\"8\" class=\"fo\"/><text x=\"248\" y=\"115\" text-anchor=\"middle\" class=\"to\">ice</text><text x=\"248\" y=\"131\" text-anchor=\"middle\" class=\"ts\">solid</text></svg>",
      "cap": "Three changes: which way does the disorder go?"
    },
    {
      "type": "whatif",
      "q": "One mole of an ideal gas at 300 K expands from 5 L to 20 L in one sudden step against a constant external pressure of 1.25 bar. What if it expanded slowly and reversibly between the same volumes at the same temperature instead? Does the work change? Does ΔU change?",
      "hint": "Work is the area under the line of external pressure on a p–V graph. Which path keeps the external pressure higher all the way? Then ask what U of an ideal gas depends on.",
      "answer": "The work changes. One step: $w = -p_{ext}\\Delta V = -1.25 \\times 15 = -18.75$ L bar $= -1875$ J. Reversible: $w = -2.303\\,nRT\\log(20/5) = -3458$ J, more work, because the external pressure follows the gas pressure all the way down. ΔU does not change: it is 0 in both cases, because U of an ideal gas depends only on T. So q = −w is also different: +1875 J and +3458 J.",
      "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"40\" y1=\"160\" x2=\"290\" y2=\"160\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><polyline points=\"95,33.3 98.3,40.5 101.6,46.9 104.9,52.6 108.2,57.8 111.5,62.5 114.8,66.8 118.1,70.8 121.4,74.4 124.7,77.7 128,80.8 131.3,83.7 134.6,86.3 137.9,88.8 141.2,91.1 144.5,93.3 147.8,95.4 151.1,97.3 154.4,99.1 157.7,100.8 161,102.4 164.3,103.9 167.6,105.4 170.9,106.8 174.2,108.1 177.5,109.3 180.8,110.5 184.1,111.6 187.4,112.7 190.7,113.8 194,114.8 197.3,115.7 200.6,116.6 203.9,117.5 207.2,118.3 210.5,119.1 213.8,119.9 217.1,120.7 220.4,121.4 223.7,122.1 227,122.7 230.3,123.4 233.6,124 236.9,124.6 240.2,125.2 243.5,125.8 246.8,126.3 250.1,126.8 253.4,127.3 256.7,127.8 260,128.3\" class=\"k\"/><path d=\"M95 33.3V128.3H260\" class=\"a\"/><circle cx=\"95\" cy=\"33.3\" r=\"3.5\" class=\"dot\"/><circle cx=\"260\" cy=\"128.3\" r=\"3.5\" class=\"dot\"/><line x1=\"95\" y1=\"160\" x2=\"95\" y2=\"164\" class=\"k1\"/><line x1=\"260\" y1=\"160\" x2=\"260\" y2=\"164\" class=\"k1\"/><text x=\"95\" y=\"176\" text-anchor=\"middle\" class=\"ts\">5 L</text><text x=\"260\" y=\"176\" text-anchor=\"middle\" class=\"ts\">20 L</text><text x=\"178\" y=\"146\" text-anchor=\"middle\" class=\"to\">one step</text><text x=\"178\" y=\"60\" text-anchor=\"start\" class=\"tn\">reversible path</text><text x=\"178\" y=\"74\" text-anchor=\"start\" class=\"ts\">follows the curve</text><text x=\"46\" y=\"18\" text-anchor=\"start\" class=\"ts\">p</text><text x=\"286\" y=\"154\" text-anchor=\"end\" class=\"ts\">V</text><text x=\"36\" y=\"132\" text-anchor=\"end\" class=\"ts\">1.25</text></svg>",
      "cap": "The isotherm and the one-step path (external pressure 1.25 bar)"
    },
    {
      "type": "flaw",
      "q": "A student says: \"Ice melting at 10 °C absorbs heat, so it cannot be a spontaneous change.\" Find the flaw.",
      "hint": "Is giving out heat the only thing that drives a change? What happens to the entropy when ice melts, and what does ΔG combine?",
      "answer": "Being exothermic is not the test. The test at constant T and p is $\\Delta G = \\Delta H - T\\Delta S$. Melting absorbs heat (Δ_fus H about +6.0 kJ mol⁻¹) but increases entropy (about +22.0 J K⁻¹ mol⁻¹). At 283 K: $\\Delta G = 6000 - 283 \\times 22.0 \\approx -226$ J mol⁻¹, which is negative, so melting is spontaneous above 273 K. The entropy gain wins at higher temperatures.",
      "fig": "<svg viewBox=\"0 0 260 170\"><rect x=\"70\" y=\"90\" width=\"100\" height=\"60\" class=\"fn\"/><path d=\"M66 50L70 54V150H170V54L174 50\" class=\"k\"/><rect x=\"98\" y=\"76\" width=\"30\" height=\"26\" rx=\"3\" class=\"fw\"/><rect x=\"98\" y=\"76\" width=\"30\" height=\"26\" rx=\"3\" class=\"k1\"/><rect x=\"130\" y=\"82\" width=\"24\" height=\"22\" rx=\"3\" class=\"fw\"/><rect x=\"130\" y=\"82\" width=\"24\" height=\"22\" rx=\"3\" class=\"k1\"/><rect x=\"206\" y=\"30\" width=\"10\" height=\"100\" rx=\"5\" class=\"fw\"/><rect x=\"206\" y=\"30\" width=\"10\" height=\"100\" rx=\"5\" class=\"k1\"/><circle cx=\"211\" cy=\"136\" r=\"9\" class=\"pos\"/><rect x=\"208.5\" y=\"80\" width=\"5\" height=\"50\" class=\"pos\"/><text x=\"211\" y=\"20\" text-anchor=\"middle\" class=\"tn\">10 °C</text><line x1=\"30\" y1=\"90\" x2=\"66\" y2=\"98\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"30\" y=\"80\" text-anchor=\"middle\" class=\"to\">heat</text><text x=\"120\" y=\"166\" text-anchor=\"middle\" class=\"ts\">absorbs heat, yet melts?</text></svg>",
      "cap": "Ice in a room at 10 °C"
    },
    {
      "type": "compare",
      "q": "Compare ΔH with ΔU for (a) C(graphite) + O₂(g) → CO₂(g) and (b) CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), both at 298 K.",
      "hint": "Use $\\Delta H = \\Delta U + \\Delta n_g RT$. Count moles of gas only, products minus reactants. Is water a gas here?",
      "answer": "(a) One mole of gas on each side, so $\\Delta n_g = 0$ and ΔH = ΔU. (b) Water is liquid, so gas moles go from 3 to 1: $\\Delta n_g = -2$. Then $\\Delta H = \\Delta U - 2RT = \\Delta U - 2 \\times 8.314 \\times 298$ J $= \\Delta U - 4.96$ kJ. So for methane ΔH is about 5 kJ more negative than ΔU: the atmosphere does work on the shrinking system."
    },
    {
      "type": "why",
      "q": "Why is the standard enthalpy of formation of O₂(g) zero, while that of O₃(g) is +142.7 kJ mol⁻¹?",
      "hint": "Δ_fH° is the enthalpy change for making one mole of a substance from what, exactly? Is O₃ that starting point?",
      "answer": "Δ_fH° is the enthalpy change when one mole of a substance forms from its elements in their reference states. For oxygen the reference state is O₂ gas, so \"forming O₂ from O₂\" is no change at all: zero. Ozone is a different form of the element. Making it from O₂, 3/2 O₂(g) → O₃(g), absorbs 142.7 kJ per mole, so its Δ_fH° is not zero.",
      "fig": "<svg viewBox=\"0 0 260 165\"><line x1=\"30\" y1=\"130\" x2=\"130\" y2=\"130\" class=\"k\"/><text x=\"80\" y=\"124\" text-anchor=\"middle\" class=\"tn\">O₂(g): 0</text><line x1=\"140\" y1=\"40\" x2=\"240\" y2=\"40\" class=\"a\"/><text x=\"190\" y=\"34\" text-anchor=\"middle\" class=\"to\">O₃(g)</text><line x1=\"135\" y1=\"128\" x2=\"160\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"170\" y=\"100\" text-anchor=\"start\" class=\"to\">+142.7</text><text x=\"170\" y=\"116\" text-anchor=\"start\" class=\"ts\">kJ mol⁻¹</text><text x=\"80\" y=\"152\" text-anchor=\"middle\" class=\"ts\">reference state</text></svg>",
      "cap": "Forming ozone from oxygen takes energy"
    },
    {
      "type": "real",
      "q": "An instant cold pack for sports injuries gets very cold when you squeeze it: a salt such as ammonium nitrate dissolves in water inside it. The process absorbs heat, yet it happens by itself. How?",
      "hint": "If ΔH is positive, what must be true of ΔS for ΔG to come out negative? Think about a solid lattice turning into ions spread through a liquid.",
      "answer": "Dissolving NH₄NO₃ is endothermic, so ΔH is positive, and the pack takes heat from its surroundings and feels cold. But the ordered solid becomes ions spread through the water, a large increase in entropy. At room temperature TΔS is bigger than ΔH, so ΔG = ΔH − TΔS is negative and the change is spontaneous. Entropy, not energy, drives it.",
      "fig": "<svg viewBox=\"0 0 280 170\"><rect x=\"60\" y=\"36\" width=\"160\" height=\"98\" rx=\"14\" class=\"fn\"/><rect x=\"60\" y=\"36\" width=\"160\" height=\"98\" rx=\"14\" class=\"k1\"/><circle cx=\"90\" cy=\"70\" r=\"5\" class=\"pos\"/><circle cx=\"110\" cy=\"95\" r=\"5\" class=\"neg\"/><circle cx=\"135\" cy=\"66\" r=\"5\" class=\"pos\"/><circle cx=\"150\" cy=\"108\" r=\"5\" class=\"neg\"/><circle cx=\"175\" cy=\"80\" r=\"5\" class=\"pos\"/><circle cx=\"195\" cy=\"104\" r=\"5\" class=\"neg\"/><line x1=\"140\" y1=\"164\" x2=\"140\" y2=\"140\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"160\" text-anchor=\"start\" class=\"to\">heat from hand</text><text x=\"140\" y=\"24\" text-anchor=\"middle\" class=\"ts\">NH₄⁺ and NO₃⁻ spread through water</text></svg>",
      "cap": "The pack takes heat from your hand as the salt dissolves"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"At equilibrium ΔG° = 0, so K = 1 for every reaction at equilibrium.\" Find the flaw.",
      "hint": "There are two different quantities here, ΔG and ΔG°. Which one describes the mixture right now, and which one is a fixed number for the reaction at a given temperature?",
      "answer": "At equilibrium it is ΔG (for the mixture as it is) that is zero, not ΔG°. ΔG° is a fixed value for the reaction at that temperature, with everything in its standard state, and it is linked to K by $\\Delta G^\\circ = -RT\\ln K$. So K = 1 only for a reaction that happens to have ΔG° = 0. A reaction with a negative ΔG° has K greater than 1, and one with a positive ΔG° has K less than 1."
    }
  ],
  "worked": [
    {
      "title": "Δ_fH° of methane by Hess’s law",
      "level": "Board 3 marks",
      "q": "Carbon and hydrogen do not combine directly to give methane in a way we can measure. Find Δ_fH° of CH₄(g) from these enthalpies of combustion (kJ mol⁻¹): CH₄(g) −890.3, C(graphite) −393.5, H₂(g) −285.8 (water formed as liquid).",
      "hard": "Three equations, one of which must be turned round, and one that must be doubled. The signs are easy to lose, and it is not obvious which way to combine them.",
      "steps": [
        {
          "move": "Read",
          "think": "The target is the formation equation. I will write it first, so I know which species must end on which side.",
          "write": "Target: C(graphite) + 2H₂(g) → CH₄(g), Δ_fH° = ?"
        },
        {
          "move": "Recall",
          "think": "The three combustion equations, each per mole of the substance burnt.",
          "write": "(1) C + O₂ → CO₂, −393.5. (2) H₂ + ½O₂ → H₂O(l), −285.8. (3) CH₄ + 2O₂ → CO₂ + 2H₂O(l), −890.3."
        },
        {
          "move": "Plan",
          "think": "C must be on the left: keep (1). I need 2H₂ on the left: take 2 × (2). CH₄ must be on the right, but in (3) it is on the left: reverse (3) and change its sign.",
          "write": "(1) + 2 × (2) − (3)",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"2\" y=\"10\" width=\"96\" height=\"54\" rx=\"8\" class=\"fn\"/><text x=\"50\" y=\"34\" text-anchor=\"middle\" class=\"tn\">(1) keep</text><text x=\"50\" y=\"50\" text-anchor=\"middle\" class=\"ts\">C + O₂ → CO₂</text><rect x=\"102\" y=\"10\" width=\"96\" height=\"54\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"34\" text-anchor=\"middle\" class=\"tn\">(2) × 2</text><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"ts\">2H₂ + O₂ → 2H₂O</text><rect x=\"202\" y=\"10\" width=\"96\" height=\"54\" rx=\"8\" class=\"fo\"/><text x=\"250\" y=\"34\" text-anchor=\"middle\" class=\"to\">(3) reverse</text><text x=\"250\" y=\"50\" text-anchor=\"middle\" class=\"ts\">CH₄ now a product</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tg\">C + 2H₂ → CH₄</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"ts\">everything else cancels</text></svg>",
          "cap": "Keep, double, reverse"
        },
        {
          "move": "Do",
          "think": "Add them up. CO₂, 2H₂O and 2O₂ appear on both sides and cancel, leaving exactly the target.",
          "write": "$\\Delta_f H^\\circ = -393.5 + 2(-285.8) - (-890.3) = -393.5 - 571.6 + 890.3 = -74.8$ kJ mol⁻¹",
          "fig": "<svg viewBox=\"0 0 300 195\"><line x1=\"20\" y1=\"40\" x2=\"150\" y2=\"40\" class=\"k\"/><text x=\"85\" y=\"34\" text-anchor=\"middle\" class=\"tn\">C + 2H₂ + 2O₂</text><line x1=\"150\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"a\"/><text x=\"215\" y=\"74\" text-anchor=\"middle\" class=\"to\">CH₄ + 2O₂</text><line x1=\"20\" y1=\"175\" x2=\"280\" y2=\"175\" class=\"k\"/><text x=\"150\" y=\"169\" text-anchor=\"middle\" class=\"tn\">CO₂ + 2H₂O(l)</text><line x1=\"60\" y1=\"44\" x2=\"60\" y2=\"169\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"66\" y=\"120\" text-anchor=\"start\" class=\"tn\">−965.1</text><line x1=\"150\" y1=\"44\" x2=\"170\" y2=\"74\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"178\" y=\"58\" text-anchor=\"start\" class=\"tg\">−74.8</text><line x1=\"240\" y1=\"84\" x2=\"240\" y2=\"169\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"130\" text-anchor=\"start\" class=\"tn\">−890.3</text></svg>",
          "cap": "The direct route equals the route through methane"
        },
        {
          "move": "Check",
          "think": "Check the cancelling: O₂ on the left is 1 + 1 = 2, on the right 2. CO₂ and 2H₂O cancel. The answer is small and negative, which fits methane being a stable compound but much less exothermic to form than CO₂ or water.",
          "write": "Other route: −890.3 = [−393.5 + 2(−285.8)] − Δ_fH°(CH₄) also gives −74.8 ✓"
        }
      ],
      "answer": "Δ_fH°(CH₄, g) = −74.8 kJ mol⁻¹.",
      "carry": "Write the target first. Then pick each given equation so that each species lands on the correct side, reverse (change the sign) or multiply (scale ΔH) as needed, and check that everything else cancels.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"20\" y1=\"40\" x2=\"150\" y2=\"40\" class=\"k\"/><text x=\"85\" y=\"34\" text-anchor=\"middle\" class=\"tn\">C + 2H₂ + 2O₂</text><line x1=\"150\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"a\"/><text x=\"215\" y=\"74\" text-anchor=\"middle\" class=\"to\">CH₄ + 2O₂</text><line x1=\"20\" y1=\"175\" x2=\"280\" y2=\"175\" class=\"k\"/><text x=\"150\" y=\"169\" text-anchor=\"middle\" class=\"tn\">CO₂ + 2H₂O(l)</text><line x1=\"60\" y1=\"44\" x2=\"60\" y2=\"169\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"66\" y=\"120\" text-anchor=\"start\" class=\"ts\">(1) + 2 × (2)</text><line x1=\"150\" y1=\"44\" x2=\"170\" y2=\"74\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"166\" y=\"52\" text-anchor=\"start\" class=\"to\">?</text><line x1=\"240\" y1=\"84\" x2=\"240\" y2=\"169\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"130\" text-anchor=\"start\" class=\"ts\">−890.3</text></svg>",
      "cap": "Two routes between the same levels (not to scale)"
    },
    {
      "title": "From a bomb calorimeter to ΔH",
      "level": "Board 5 marks · JEE Main",
      "q": "0.160 g of methane (M = 16.0 g mol⁻¹) is burnt completely in a bomb calorimeter of heat capacity 2.50 kJ K⁻¹, and the temperature rises by 3.54 K. Find ΔU and ΔH of combustion per mole of methane at 298 K, with water formed as liquid.",
      "hard": "The thermometer gives a positive number, but the reaction gives out heat, so the sign must flip. Then the bomb gives ΔU, not ΔH, and the correction needs the moles of gas and a careful J to kJ change.",
      "steps": [
        {
          "move": "Read",
          "think": "A bomb is rigid, so the volume is constant: the heat measured is ΔU. They also want ΔH, so I will need Δn_g at the end.",
          "write": "Constant volume: $q_V = \\Delta U$"
        },
        {
          "move": "Do",
          "think": "Heat taken up by the calorimeter is its heat capacity times the rise. The reaction lost exactly that much, so its q is negative.",
          "write": "$q_{cal} = 2.50 \\times 3.54 = 8.85$ kJ, so $q_V = -8.85$ kJ for the sample",
          "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"10\" y=\"25\" width=\"110\" height=\"50\" rx=\"8\" class=\"fo\"/><text x=\"65\" y=\"47\" text-anchor=\"middle\" class=\"to\">reaction</text><text x=\"65\" y=\"63\" text-anchor=\"middle\" class=\"ts\">q = −8.85 kJ</text><line x1=\"126\" y1=\"50\" x2=\"166\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"170\" y=\"25\" width=\"110\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"225\" y=\"47\" text-anchor=\"middle\" class=\"tn\">calorimeter</text><text x=\"225\" y=\"63\" text-anchor=\"middle\" class=\"ts\">q = +8.85 kJ</text></svg>",
          "cap": "The calorimeter gains what the reaction loses"
        },
        {
          "move": "Do",
          "think": "That is for 0.160/16.0 = 0.0100 mol. Divide to get per mole.",
          "write": "$\\Delta U = \\dfrac{-8.85}{0.0100} = -885$ kJ mol⁻¹"
        },
        {
          "move": "Recall",
          "think": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l). Gas moles: 1 on the right, 3 on the left.",
          "write": "$\\Delta n_g = 1 - 3 = -2$"
        },
        {
          "move": "Do",
          "think": "Use R = 8.314 J K⁻¹ mol⁻¹ and turn the product into kJ before adding it to ΔU.",
          "write": "$\\Delta H = \\Delta U + \\Delta n_g RT = -885 + (-2)(8.314)(298)/1000 = -885 - 4.96 = -890$ kJ mol⁻¹",
          "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"20\" y1=\"30\" x2=\"270\" y2=\"30\" class=\"m d\"/><text x=\"24\" y=\"24\" text-anchor=\"start\" class=\"ts\">0</text><rect x=\"70\" y=\"30\" width=\"50\" height=\"86\" class=\"fn\"/><rect x=\"70\" y=\"30\" width=\"50\" height=\"86\" class=\"k1\"/><rect x=\"170\" y=\"30\" width=\"50\" height=\"88\" class=\"fo\"/><rect x=\"170\" y=\"30\" width=\"50\" height=\"88\" class=\"a\"/><text x=\"95\" y=\"132\" text-anchor=\"middle\" class=\"tn\">ΔU = −885</text><text x=\"195\" y=\"132\" text-anchor=\"middle\" class=\"to\">ΔH = −890</text><text x=\"228\" y=\"66\" text-anchor=\"start\" class=\"ts\">Δn(g)RT</text><text x=\"228\" y=\"82\" text-anchor=\"start\" class=\"ts\">= −4.96 kJ</text></svg>",
          "cap": "ΔH is ΔU plus Δn(g)RT, which is negative here"
        },
        {
          "move": "Check",
          "think": "Combustion is exothermic, so both values must be negative: they are. ΔH is more negative than ΔU because the gas shrinks and the surroundings do work on the system. −890 kJ mol⁻¹ matches the table value for methane, −890.3.",
          "write": "ΔH more negative than ΔU, as Δn_g is negative ✓"
        }
      ],
      "answer": "ΔU = −885 kJ mol⁻¹ and ΔH = −890 kJ mol⁻¹ for the combustion of methane.",
      "carry": "Say whose heat you are writing: the calorimeter gains (+), the reaction loses (−). A bomb gives ΔU; correct it with Δn_g RT, counting only gases and turning J into kJ.",
      "fig": "<svg viewBox=\"0 0 290 190\"><rect x=\"40\" y=\"60\" width=\"160\" height=\"115\" class=\"fn\"/><path d=\"M36 40L40 44V175H200V44L204 40\" class=\"k\"/><rect x=\"85\" y=\"80\" width=\"70\" height=\"70\" rx=\"6\" class=\"fs\"/><rect x=\"85\" y=\"80\" width=\"70\" height=\"70\" rx=\"6\" class=\"k\"/><text x=\"120\" y=\"112\" text-anchor=\"middle\" class=\"tn\">CH₄</text><text x=\"120\" y=\"128\" text-anchor=\"middle\" class=\"tn\">+ O₂</text><rect x=\"168\" y=\"18\" width=\"8\" height=\"120\" rx=\"4\" class=\"fw\"/><rect x=\"168\" y=\"18\" width=\"8\" height=\"120\" rx=\"4\" class=\"k1\"/><circle cx=\"172\" cy=\"142\" r=\"7\" class=\"pos\"/><text x=\"204\" y=\"60\" text-anchor=\"start\" class=\"tn\">ΔT = 3.54 K</text><text x=\"204\" y=\"82\" text-anchor=\"start\" class=\"ts\">C = 2.50</text><text x=\"204\" y=\"96\" text-anchor=\"start\" class=\"ts\">kJ K⁻¹</text><text x=\"120\" y=\"186\" text-anchor=\"middle\" class=\"ts\">rigid: constant volume</text></svg>",
      "cap": "A bomb calorimeter: sealed steel bomb in a water bath"
    },
    {
      "title": "Why ΔG decides spontaneity",
      "level": "Board 3 marks (derivation)",
      "q": "Starting from the second law, show that at constant temperature and pressure $\\Delta G = -T\\Delta S_{total}$, and so a change is spontaneous when ΔG is negative.",
      "hard": "It looks like a memory test, but it is really two ideas joined: the entropy change of the surroundings, and what happens when you multiply an inequality by −T.",
      "steps": [
        {
          "move": "Recall",
          "think": "The second law speaks about the whole universe: the system and its surroundings together.",
          "write": "Spontaneous: $\\Delta S_{total} = \\Delta S_{sys} + \\Delta S_{surr} \\gt 0$"
        },
        {
          "move": "Picture",
          "think": "At constant pressure, the heat the system gives out is −ΔH, and the surroundings, a huge bath at temperature T, take in exactly that.",
          "write": "Heat taken in by the surroundings $= -\\Delta H_{sys}$, so $\\Delta S_{surr} = \\dfrac{-\\Delta H_{sys}}{T}$",
          "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"130\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"130\" rx=\"8\" class=\"k1\"/><rect x=\"40\" y=\"50\" width=\"90\" height=\"56\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"50\" width=\"90\" height=\"56\" rx=\"6\" class=\"k\"/><text x=\"85\" y=\"83\" text-anchor=\"middle\" class=\"tn\">system</text><line x1=\"134\" y1=\"78\" x2=\"190\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"162\" y=\"68\" text-anchor=\"middle\" class=\"to\">−ΔH</text><text x=\"230\" y=\"74\" text-anchor=\"middle\" class=\"tn\">ΔS surr</text><text x=\"230\" y=\"94\" text-anchor=\"middle\" class=\"to\">= −ΔH/T</text><text x=\"145\" y=\"128\" text-anchor=\"middle\" class=\"ts\">surroundings at T</text></svg>",
          "cap": "Heat given out by the system is taken in by the surroundings"
        },
        {
          "move": "Do",
          "think": "Put this into the total, then multiply every term by −T.",
          "write": "$\\Delta S_{total} = \\Delta S_{sys} - \\dfrac{\\Delta H_{sys}}{T} \\Rightarrow -T\\Delta S_{total} = \\Delta H_{sys} - T\\Delta S_{sys}$"
        },
        {
          "move": "Recall",
          "think": "The right side is exactly the change in G = H − TS at constant temperature.",
          "write": "$\\Delta G = \\Delta H - T\\Delta S = -T\\Delta S_{total}$"
        },
        {
          "move": "Reason",
          "think": "T in kelvin is always positive. Multiplying by a negative number flips the inequality, so ΔS_total greater than zero becomes ΔG less than zero.",
          "write": "$\\Delta S_{total} \\gt 0 \\iff \\Delta G \\lt 0$ (spontaneous); $\\Delta G = 0$ at equilibrium"
        },
        {
          "move": "Check",
          "think": "Test it on ice at 273 K: ΔH = +6000 J mol⁻¹ and ΔS = +22.0 J K⁻¹ mol⁻¹ give ΔG = 6000 − 273 × 22.0 ≈ 0. Ice and water are at equilibrium at 273 K, as expected.",
          "write": "ΔG ≈ 0 at the melting point ✓",
          "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"40\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"160\" class=\"k1\"/><line x1=\"60\" y1=\"40\" x2=\"260\" y2=\"128\" class=\"k\"/><circle cx=\"173.6\" cy=\"90\" r=\"4\" class=\"dot\"/><text x=\"173.6\" y=\"108\" text-anchor=\"middle\" class=\"to\">273 K</text><text x=\"46\" y=\"84\" text-anchor=\"start\" class=\"tn\">ΔG positive</text><text x=\"230\" y=\"140\" text-anchor=\"middle\" class=\"tg\">ΔG negative</text><text x=\"276\" y=\"84\" text-anchor=\"end\" class=\"ts\">T</text><text x=\"46\" y=\"16\" text-anchor=\"start\" class=\"ts\">ΔG</text><text x=\"240\" y=\"102\" text-anchor=\"middle\" class=\"tg\">melts</text></svg>",
          "cap": "Ice to water: ΔG = 6000 − 22.0T (J mol⁻¹) crosses zero at 273 K"
        }
      ],
      "answer": "$\\Delta S_{surr} = -\\Delta H_{sys}/T$, so $-T\\Delta S_{total} = \\Delta H - T\\Delta S = \\Delta G$. Since T is positive, $\\Delta S_{total} \\gt 0$ is the same as $\\Delta G \\lt 0$: a change at constant T and p is spontaneous when ΔG is negative, and at equilibrium when ΔG = 0.",
      "carry": "ΔG is the second law written using the system alone. Whenever a question mixes heat given to the surroundings with entropy, convert the heat into ΔS_surr = −ΔH/T.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"10\" y=\"10\" width=\"270\" height=\"150\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"10\" width=\"270\" height=\"150\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"30\" text-anchor=\"middle\" class=\"tn\">surroundings at T</text><rect x=\"95\" y=\"60\" width=\"100\" height=\"60\" rx=\"6\" class=\"fs\"/><rect x=\"95\" y=\"60\" width=\"100\" height=\"60\" rx=\"6\" class=\"k\"/><text x=\"145\" y=\"95\" text-anchor=\"middle\" class=\"tn\">system</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">ΔS total = ΔS sys + ΔS surr</text></svg>",
      "cap": "The universe: the system inside its surroundings at temperature T"
    }
  ],
  "stuck": [
    {
      "move": "Draw an energy ladder",
      "how": "Put the starting materials, any intermediate and the final products on levels, with arrows for each step. Two routes between the same levels must give the same total.",
      "eg": "C + 2H₂ + 2O₂ at the top, CO₂ + 2H₂O at the bottom: going straight down, or first to CH₄ + 2O₂ and then down, must give the same ΔH.",
      "fig": "<svg viewBox=\"0 0 280 175\"><line x1=\"20\" y1=\"30\" x2=\"140\" y2=\"30\" class=\"k\"/><text x=\"80\" y=\"24\" text-anchor=\"middle\" class=\"tn\">C + 2H₂ + 2O₂</text><line x1=\"140\" y1=\"66\" x2=\"260\" y2=\"66\" class=\"k\"/><text x=\"200\" y=\"60\" text-anchor=\"middle\" class=\"tn\">CH₄ + 2O₂</text><line x1=\"20\" y1=\"150\" x2=\"260\" y2=\"150\" class=\"k\"/><text x=\"140\" y=\"144\" text-anchor=\"middle\" class=\"tn\">CO₂ + 2H₂O</text><line x1=\"60\" y1=\"34\" x2=\"60\" y2=\"144\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"140\" y1=\"34\" x2=\"158\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"220\" y1=\"70\" x2=\"220\" y2=\"144\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"66\" y=\"96\" text-anchor=\"start\" class=\"to\">route 1</text><text x=\"226\" y=\"110\" text-anchor=\"start\" class=\"tn\">route 2</text><text x=\"140\" y=\"170\" text-anchor=\"middle\" class=\"ts\">ΔH is a state function</text></svg>",
      "cap": "Straight down, or via methane: the same total"
    },
    {
      "move": "Work backwards from the target equation",
      "how": "Write the equation you want first. Then choose each given equation, reversed or multiplied, so that each species ends up on the correct side.",
      "eg": "For C(graphite) + ½O₂ → CO, keep C + O₂ → CO₂ (−393.5) and reverse CO + ½O₂ → CO₂ (+283.0): Δ_fH°(CO) = −110.5 kJ mol⁻¹.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"50\" y=\"8\" width=\"190\" height=\"34\" rx=\"8\" class=\"fg\"/><text x=\"145\" y=\"30\" text-anchor=\"middle\" class=\"tg\">C + ½O₂ → CO   ?</text><rect x=\"10\" y=\"70\" width=\"130\" height=\"54\" rx=\"8\" class=\"fn\"/><text x=\"75\" y=\"94\" text-anchor=\"middle\" class=\"tn\">keep: −393.5</text><text x=\"75\" y=\"110\" text-anchor=\"middle\" class=\"ts\">C + O₂ → CO₂</text><rect x=\"150\" y=\"70\" width=\"130\" height=\"54\" rx=\"8\" class=\"fo\"/><text x=\"215\" y=\"94\" text-anchor=\"middle\" class=\"to\">reverse: +283.0</text><text x=\"215\" y=\"110\" text-anchor=\"middle\" class=\"ts\">CO₂ → CO + ½O₂</text><line x1=\"75\" y1=\"66\" x2=\"120\" y2=\"46\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"215\" y1=\"66\" x2=\"170\" y2=\"46\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"145\" y=\"148\" text-anchor=\"middle\" class=\"tg\">−393.5 + 283.0 = −110.5</text></svg>",
      "cap": "Write the target first, then fit the pieces to it"
    },
    {
      "move": "Check the units",
      "how": "Most slips in this chapter are J against kJ, or °C against K. Write the unit next to every number.",
      "eg": "CaCO₃ decomposition: 178.3 kJ ÷ 0.1605 kJ K⁻¹ = 1111 K. Forget to convert 160.5 J K⁻¹ and you get 1.11 K, which is clearly nonsense.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"6\" y=\"12\" width=\"278\" height=\"40\" rx=\"8\" class=\"fg\"/><text x=\"145\" y=\"37\" text-anchor=\"middle\" class=\"tg\">178.3 kJ ÷ 0.1605 kJ K⁻¹ = 1111 K ✓</text><rect x=\"6\" y=\"66\" width=\"278\" height=\"40\" rx=\"8\" class=\"fo\"/><text x=\"145\" y=\"91\" text-anchor=\"middle\" class=\"tr\">178.3 kJ ÷ 160.5 J K⁻¹ → 1.11 K ✗</text></svg>",
      "cap": "Same numbers, two unit choices"
    },
    {
      "move": "Try an extreme case",
      "how": "Push the temperature very low or very high in ΔG = ΔH − TΔS. Near 0 K the ΔH term decides; at high T the TΔS term decides.",
      "eg": "N₂ + 3H₂ → 2NH₃ has ΔH and ΔS both negative, so it is favoured at low temperature and not at very high temperature.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"40\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"160\" class=\"k1\"/><line x1=\"50\" y1=\"140\" x2=\"260\" y2=\"36\" class=\"k\"/><circle cx=\"151\" cy=\"90\" r=\"4\" class=\"dot\"/><text x=\"151\" y=\"108\" text-anchor=\"middle\" class=\"to\">464 K</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"tg\">low T: ΔG negative</text><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"tr\">high T: ΔG positive</text><text x=\"276\" y=\"84\" text-anchor=\"end\" class=\"ts\">T</text><text x=\"46\" y=\"16\" text-anchor=\"start\" class=\"ts\">ΔG</text></svg>",
      "cap": "N₂ + 3H₂ → 2NH₃: ΔG = −92.2 + 0.1987T (kJ), zero near 464 K"
    },
    {
      "move": "Use conservation of energy",
      "how": "Energy is never lost: heat given out by the reaction is taken in by the water or the calorimeter, and over a full cycle ΔU = 0.",
      "eg": "A temperature rise of 6.8 K in 100 g of water means the reaction gave out 100 × 4.18 × 6.8 = 2842 J, so q for the reaction is −2842 J.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"30\" y=\"65\" width=\"110\" height=\"75\" class=\"fn\"/><path d=\"M26 40L30 44V140H140V44L144 40\" class=\"k\"/><text x=\"85\" y=\"100\" text-anchor=\"middle\" class=\"tn\">acid + base</text><text x=\"85\" y=\"120\" text-anchor=\"middle\" class=\"ts\">100 g water</text><line x1=\"146\" y1=\"90\" x2=\"186\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"72\" text-anchor=\"middle\" class=\"tn\">water: +2842 J</text><text x=\"220\" y=\"108\" text-anchor=\"middle\" class=\"to\">reaction: −2842 J</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"ts\">100 × 4.18 × 6.8 = 2842 J</text></svg>",
      "cap": "Heat lost by the reaction = heat gained by the water"
    },
    {
      "move": "Split it into steps you know",
      "how": "If a quantity cannot be measured directly, break the change into steps whose enthalpies are in the tables.",
      "eg": "Lattice enthalpy of NaCl: sublimation 108.4, half the Cl–Cl bond 121, ionisation 496, electron gain −348.6, and the formation step: 108.4 + 121 + 496 − 348.6 + 411.2 = +788 kJ mol⁻¹.",
      "fig": "<svg viewBox=\"0 0 300 198\"><line x1=\"10\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"m d\"/><line x1=\"30\" y1=\"120\" x2=\"30\" y2=\"104.8\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"116.4\" text-anchor=\"start\" class=\"ts\">+108.4</text><line x1=\"75\" y1=\"104.8\" x2=\"75\" y2=\"87.9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"79\" y=\"100.4\" text-anchor=\"start\" class=\"ts\">+121</text><line x1=\"120\" y1=\"87.9\" x2=\"120\" y2=\"18.4\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"124\" y=\"57.2\" text-anchor=\"start\" class=\"ts\">+496</text><line x1=\"165\" y1=\"18.4\" x2=\"165\" y2=\"67.2\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"169\" y=\"46.8\" text-anchor=\"start\" class=\"ts\">−348.6</text><line x1=\"220\" y1=\"67.2\" x2=\"220\" y2=\"177.6\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"214\" y=\"146.4\" text-anchor=\"end\" class=\"to\">−788</text><line x1=\"242\" y1=\"120\" x2=\"242\" y2=\"177.6\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"246\" y=\"152.8\" text-anchor=\"start\" class=\"tg\">−411.2</text><line x1=\"20\" y1=\"104.8\" x2=\"90\" y2=\"104.8\" class=\"k1\"/><line x1=\"65\" y1=\"87.9\" x2=\"135\" y2=\"87.9\" class=\"k1\"/><line x1=\"200\" y1=\"177.6\" x2=\"290\" y2=\"177.6\" class=\"k1\"/><line x1=\"110\" y1=\"18.4\" x2=\"180\" y2=\"18.4\" class=\"k1\"/><line x1=\"150\" y1=\"67.2\" x2=\"235\" y2=\"67.2\" class=\"k1\"/><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"ts\">Na⁺(g) + Cl⁻(g)</text><text x=\"250\" y=\"189.6\" text-anchor=\"middle\" class=\"ts\">NaCl(s)</text><text x=\"10\" y=\"134\" text-anchor=\"start\" class=\"ts\">Na(s) + ½Cl₂</text></svg>",
      "cap": "Born–Haber steps for NaCl (kJ mol⁻¹, drawn to scale)"
    }
  ],
  "checks": [
    "Into the system is positive: heat absorbed and work done on the system are positive; expansion work is negative.",
    "Δn_g counts gaseous moles only, products minus reactants; use R = 8.314 J K⁻¹ mol⁻¹ and change the result to kJ.",
    "Temperature in kelvin; ΔS in kJ K⁻¹ whenever ΔH is in kJ.",
    "Formation enthalpies: products minus reactants. Bond enthalpies: bonds broken minus bonds formed."
  ],
  "life": {
    "examples": [
      {
        "title": "Enthalpy of vaporisation",
        "q": "Why does evaporation of water cause cooling? About how much heat is taken away when 10 g of water evaporates at room temperature (ΔvapH ≈ 44 kJ mol⁻¹ at 298 K)?",
        "life": "In summer, water kept in an earthen pot (a matka or surahi) stays cooler than the room. Water seeps through the tiny pores of the clay and evaporates from its outer surface.",
        "solve": "The real thing says: evaporation carries heat away. Prove it: for H₂O(l) → H₂O(g), ΔvapH is positive, because the hydrogen bonds between water molecules must be broken. That heat comes from the pot and the water inside it, so they cool down. For 10 g: 10 ÷ 18 = 0.556 mol, and 0.556 × 44 ≈ 24 kJ is taken from the pot.",
        "cap": "Water evaporating from the outside of the pot takes heat from it",
        "fig": "<svg viewBox=\"0 0 290 185\"><path d=\"M110 40 C103.3 48 95.3 55.3 86 62 C62 80.7 54 103.3 62 130 C70 158 96 172 140 172 C184 172 210 158 218 130 C226 103.3 218 80.7 194 62 C184.7 55.3 176.7 48 170 40 Z\" class=\"fs\"/><path d=\"M110 40 C103.3 48 95.3 55.3 86 62 C62 80.7 54 103.3 62 130 C70 158 96 172 140 172 C184 172 210 158 218 130 C226 103.3 218 80.7 194 62 C184.7 55.3 176.7 48 170 40 Z\" class=\"k\"/><text x=\"140\" y=\"122\" text-anchor=\"middle\" class=\"tn\">cool water</text><circle cx=\"60\" cy=\"104\" r=\"2.5\" class=\"ink\"/><circle cx=\"70\" cy=\"150\" r=\"2.5\" class=\"ink\"/><circle cx=\"220\" cy=\"108\" r=\"2.5\" class=\"ink\"/><circle cx=\"208\" cy=\"152\" r=\"2.5\" class=\"ink\"/><line x1=\"52\" y1=\"100\" x2=\"24\" y2=\"86\" class=\"m d\" marker-end=\"url(#am)\"/><line x1=\"228\" y1=\"104\" x2=\"258\" y2=\"90\" class=\"m d\" marker-end=\"url(#am)\"/><line x1=\"218\" y1=\"150\" x2=\"250\" y2=\"150\" class=\"m d\" marker-end=\"url(#am)\"/><text x=\"262\" y=\"74\" text-anchor=\"end\" class=\"ts\">vapour</text><line x1=\"160\" y1=\"140\" x2=\"202\" y2=\"140\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"140\" y=\"24\" text-anchor=\"middle\" class=\"to\">ΔvapH positive: heat leaves the pot</text></svg>"
      },
      {
        "title": "Enthalpy of combustion",
        "q": "How much heat is given out when 1.00 kg of butane burns? C₄H₁₀(g) + 13/2 O₂(g) → 4CO₂(g) + 5H₂O(l), ΔcH° = −2658 kJ mol⁻¹.",
        "life": "Cooking gas (LPG) in Indian kitchens is mainly butane, with some propane. Its flame heats the pan because burning the gas gives out a large amount of heat.",
        "solve": "The real thing says: burning releases a lot of heat. Prove it: the molar mass of C₄H₁₀ is 58.1 g mol⁻¹, so 1000 g is 17.2 mol. Heat given out = 17.2 × 2658 ≈ 4.57 × 10⁴ kJ, about 46 MJ for each kilogram. ΔcH is negative because the heat leaves the system and warms the pan.",
        "cap": "Burning butane gives out heat that warms the pan",
        "fig": "<svg viewBox=\"0 0 290 185\"><rect x=\"30\" y=\"70\" width=\"60\" height=\"100\" rx=\"14\" class=\"fn\"/><rect x=\"30\" y=\"70\" width=\"60\" height=\"100\" rx=\"14\" class=\"k1\"/><text x=\"60\" y=\"124\" text-anchor=\"middle\" class=\"tn\">LPG</text><path d=\"M90 150 H140 V130 H150\" class=\"k1\"/><rect x=\"140\" y=\"124\" width=\"70\" height=\"8\" class=\"fs\"/><rect x=\"140\" y=\"124\" width=\"70\" height=\"8\" class=\"k1\"/><polygon points=\"160,124 168,104 176,124\" class=\"fo\"/><polygon points=\"182,124 190,100 198,124\" class=\"fo\"/><path d=\"M160 124 L168 104 L176 124 M182 124 L190 100 L198 124\" class=\"a\"/><rect x=\"140\" y=\"82\" width=\"76\" height=\"16\" rx=\"3\" class=\"fw\"/><rect x=\"140\" y=\"82\" width=\"76\" height=\"16\" rx=\"3\" class=\"k\"/><text x=\"250\" y=\"40\" text-anchor=\"middle\" class=\"to\">−2658</text><text x=\"250\" y=\"56\" text-anchor=\"middle\" class=\"ts\">kJ mol⁻¹</text><line x1=\"178\" y1=\"76\" x2=\"178\" y2=\"54\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"178\" y=\"40\" text-anchor=\"middle\" class=\"to\">heat</text></svg>"
      },
      {
        "title": "ΔG and temperature",
        "q": "CaCO₃(s) → CaO(s) + CO₂(g) has ΔH° = +178.3 kJ mol⁻¹ and ΔS° = +160.5 J K⁻¹ mol⁻¹. Above what temperature is it spontaneous?",
        "life": "Quicklime (CaO), used in whitewash and to make cement, is made by heating limestone (CaCO₃) very strongly in a lime kiln. Limestone does not break down at room temperature.",
        "solve": "The real thing says: it only works when very hot. Prove it: at 298 K, ΔG° = 178.3 − 298 × 0.1605 = +130.5 kJ mol⁻¹, so it is not spontaneous. ΔG° becomes zero at T = 178.3 ÷ 0.1605 = 1111 K (about 840 °C) and is negative above that, treating ΔH° and ΔS° as constant. So the kiln must run hotter than this.",
        "cap": "Limestone in, quicklime out, CO₂ up the chimney",
        "fig": "<svg viewBox=\"0 0 290 185\"><path d=\"M100 30 H180 L200 160 H80 Z\" class=\"fs\"/><path d=\"M100 30 H180 L200 160 H80 Z\" class=\"k\"/><text x=\"140\" y=\"84\" text-anchor=\"middle\" class=\"to\">above</text><text x=\"140\" y=\"102\" text-anchor=\"middle\" class=\"to\">1111 K</text><line x1=\"140\" y1=\"26\" x2=\"140\" y2=\"6\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"14\" text-anchor=\"start\" class=\"ts\">CO₂</text><line x1=\"70\" y1=\"50\" x2=\"96\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"66\" y=\"54\" text-anchor=\"end\" class=\"tn\">CaCO₃</text><line x1=\"204\" y1=\"150\" x2=\"250\" y2=\"150\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"254\" y=\"154\" text-anchor=\"start\" class=\"tg\">CaO</text><text x=\"140\" y=\"178\" text-anchor=\"middle\" class=\"ts\">ΔG negative only when hot</text></svg>"
      }
    ]
  }
};
