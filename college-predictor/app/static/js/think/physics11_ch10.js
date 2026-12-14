/* Physics Studio (Class 11), Chapter 10 Thermal Properties of Matter: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch10",
  "model": {
    "name": "Follow the heat",
    "idea": "Heat given to a body does one of three things: it raises the temperature, it makes the body expand, or it changes the state at a fixed temperature. Heat leaves a body by conduction, convection or radiation. In every question, follow the heat: where it comes from, what it does, how fast it flows, and check that the energy balances.",
    "steps": [
      {
        "k": "Find the hot side and the cold side",
        "ask": "Which body loses heat and which body gains it?",
        "tip": "Heat flows only from the higher temperature to the lower one. List the bodies on each side, the container included."
      },
      {
        "k": "Name what the heat does",
        "ask": "Does it change the temperature, the size, or the state?",
        "tip": "Temperature: $Q = ms\\,\\Delta T$. Size: $\\Delta L = \\alpha L\\,\\Delta T$. State, at a fixed temperature: $Q = mL$."
      },
      {
        "k": "Check for a change of state first",
        "ask": "Is there enough heat to melt all the ice, or to boil all the water?",
        "tip": "Work out the heat needed to reach 0 °C or 100 °C before you write one big equation. The final state may be a mixture at 0 °C."
      },
      {
        "k": "Balance or rate?",
        "ask": "Is the question about a total amount of heat, or about how fast heat flows?",
        "tip": "Mixtures: heat lost $=$ heat gained. Rods in the steady state: the same heat current through each. Cooling: rate $\\propto$ excess temperature."
      },
      {
        "k": "Check",
        "ask": "Kelvin where it is needed? Does the final temperature lie between the starting ones?",
        "tip": "Use kelvin in $PV = \\mu RT$, $\\sigma T^4$ and $\\lambda_m T$. A change of 1 °C equals a change of 1 K."
      }
    ],
    "cues": [
      [
        "a hot body dropped into water in a calorimeter",
        "heat lost $=$ heat gained, and include the calorimeter on the cold side"
      ],
      [
        "ice (or steam) mixed with water",
        "first compare the heat available with the heat needed to melt all the ice; the answer may be 0 °C with ice left over"
      ],
      [
        "a ring to be fitted, a rail, or a clamped rod",
        "$\\Delta L = \\alpha L\\,\\Delta T$; if the rod cannot expand, stress $= Y\\alpha\\,\\Delta T$"
      ],
      [
        "two rods joined end to end",
        "the same heat current flows through both: $\\dfrac{K_1 A (T_1 - T)}{L_1} = \\dfrac{K_2 A (T - T_2)}{L_2}$"
      ],
      [
        "cools from one temperature to another in a given time",
        "Newton's law with the average temperature: $\\dfrac{\\Delta T}{\\Delta t} = K(T_{av} - T_s)$"
      ],
      [
        "colour of a glowing body, or the temperature of a star",
        "Wien: $\\lambda_m T = 2.9 \\times 10^{-3}$ m K, with $T$ in kelvin"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 172\"><rect x=\"110\" y=\"8\" width=\"80\" height=\"26\" rx=\"8\" class=\"fo\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"to\">heat in</text><line x1=\"132\" y1=\"34\" x2=\"58\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"150\" y1=\"34\" x2=\"150\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"168\" y1=\"34\" x2=\"242\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"8\" y=\"72\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"53\" y=\"92\" text-anchor=\"middle\" class=\"tn\">temperature</text><text x=\"53\" y=\"108\" text-anchor=\"middle\" class=\"ts\">Q = msΔT</text><rect x=\"105\" y=\"72\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">size</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"ts\">ΔL = αLΔT</text><rect x=\"202\" y=\"72\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"247\" y=\"92\" text-anchor=\"middle\" class=\"tn\">state</text><text x=\"247\" y=\"108\" text-anchor=\"middle\" class=\"ts\">Q = mL</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"tn\">heat out by</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"ts\">conduction · convection · radiation</text></svg>",
    "cap": "Heat taken in does one of three things; it leaves in three ways"
  },
  "critical": [
    {
      "type": "why",
      "q": "In very cold places a lake freezes from the top down, and fish survive in the water near the bottom. Why does the lake not freeze from the bottom up?",
      "hint": "At what temperature is water densest? When the surface water cools below that temperature, does it sink or stay on top?",
      "answer": "Water is densest at 4 °C. As the surface cools towards 4 °C, the denser water sinks and warmer water rises, so the whole lake cools. Below 4 °C the surface water becomes less dense and stays on top, so it reaches 0 °C and freezes first. The ice and the cold water above are poor conductors and insulate the deeper water, which stays near 4 °C.",
      "fig": "<svg viewBox=\"0 0 300 180\"><rect x=\"20\" y=\"40\" width=\"260\" height=\"110\" class=\"fn\"/><rect x=\"20\" y=\"40\" width=\"260\" height=\"110\" class=\"k1\"/><rect x=\"20\" y=\"40\" width=\"260\" height=\"14\" class=\"fw\"/><rect x=\"20\" y=\"40\" width=\"260\" height=\"14\" class=\"k1\"/><text x=\"150\" y=\"51\" text-anchor=\"middle\" class=\"ts\">ice</text><text x=\"60\" y=\"72\" text-anchor=\"middle\" class=\"tn\">0 °C</text><text x=\"60\" y=\"138\" text-anchor=\"middle\" class=\"to\">? °C</text><ellipse cx=\"180\" cy=\"120\" rx=\"18\" ry=\"8\" class=\"fs\"/><ellipse cx=\"180\" cy=\"120\" rx=\"18\" ry=\"8\" class=\"k1\"/><polygon points=\"198,120 210,112 210,128\" class=\"fs\"/><polygon points=\"198,120 210,112 210,128\" class=\"k1\"/><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"t\">Why does the top freeze first?</text></svg>",
      "cap": "A frozen lake in winter"
    },
    {
      "type": "predict",
      "q": "A metal plate has a circular hole cut in it. The plate is heated uniformly. Predict whether the hole becomes larger, smaller or stays the same.",
      "hint": "Imagine the hole filled with a disc cut from the same metal. What would that disc do when heated? Would the disc and the plate still fit together?",
      "answer": "The hole becomes larger. Every length in the plate, including the distance across the hole and its rim, grows in the same ratio, $1 + \\alpha\\,\\Delta T$. A disc of the same metal filling the hole would expand by exactly the same amount and still fit, so the hole grows just as the disc would. It is like an enlarged photograph.",
      "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"34\" y=\"24\" width=\"152\" height=\"112\" class=\"m d\"/><rect x=\"40\" y=\"30\" width=\"140\" height=\"100\" class=\"fs\"/><rect x=\"40\" y=\"30\" width=\"140\" height=\"100\" class=\"k\"/><circle cx=\"110\" cy=\"80\" r=\"22\" class=\"fw\"/><circle cx=\"110\" cy=\"80\" r=\"22\" class=\"k\"/><text x=\"110\" y=\"85\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"tn\">heated:</text><text x=\"240\" y=\"88\" text-anchor=\"middle\" class=\"ts\">hole bigger</text><text x=\"240\" y=\"102\" text-anchor=\"middle\" class=\"ts\">or smaller?</text><text x=\"110\" y=\"154\" text-anchor=\"middle\" class=\"ts\">dashed: the plate after heating</text></svg>",
      "cap": "A metal plate with a hole, heated evenly"
    },
    {
      "type": "flaw",
      "q": "A student says: “A gas in a sealed rigid container is heated from 20 °C to 40 °C, so its pressure doubles.” Where is the flaw?",
      "hint": "Which temperature scale must be used in the gas law $P/T = $ constant?",
      "answer": "At constant volume $P \\propto T$ only when $T$ is in kelvin. The temperature goes from 293 K to 313 K, so the pressure rises by a factor $\\dfrac{313}{293} \\approx 1.07$, only about 7%. Doubling the Celsius number does not double the temperature, because the Celsius zero is not absolute zero.",
      "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"30\" y=\"40\" width=\"80\" height=\"70\" class=\"fn\"/><rect x=\"30\" y=\"40\" width=\"80\" height=\"70\" class=\"k\"/><circle cx=\"42\" cy=\"54\" r=\"3\" class=\"neg\"/><circle cx=\"70\" cy=\"50\" r=\"3\" class=\"neg\"/><circle cx=\"92\" cy=\"62\" r=\"3\" class=\"neg\"/><circle cx=\"50\" cy=\"80\" r=\"3\" class=\"neg\"/><circle cx=\"80\" cy=\"86\" r=\"3\" class=\"neg\"/><circle cx=\"60\" cy=\"98\" r=\"3\" class=\"neg\"/><circle cx=\"96\" cy=\"94\" r=\"3\" class=\"neg\"/><rect x=\"190\" y=\"40\" width=\"80\" height=\"70\" class=\"fn\"/><rect x=\"190\" y=\"40\" width=\"80\" height=\"70\" class=\"k\"/><circle cx=\"202\" cy=\"54\" r=\"3\" class=\"neg\"/><circle cx=\"230\" cy=\"50\" r=\"3\" class=\"neg\"/><circle cx=\"252\" cy=\"62\" r=\"3\" class=\"neg\"/><circle cx=\"210\" cy=\"80\" r=\"3\" class=\"neg\"/><circle cx=\"240\" cy=\"86\" r=\"3\" class=\"neg\"/><circle cx=\"220\" cy=\"98\" r=\"3\" class=\"neg\"/><circle cx=\"256\" cy=\"94\" r=\"3\" class=\"neg\"/><line x1=\"120\" y1=\"75\" x2=\"180\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"66\" text-anchor=\"middle\" class=\"to\">heat</text><text x=\"70\" y=\"130\" text-anchor=\"middle\" class=\"tn\">20 °C</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" class=\"tn\">40 °C</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"tr\">P doubles?</text></svg>",
      "cap": "A sealed rigid container of gas, heated"
    },
    {
      "type": "whatif",
      "q": "A straight bimetallic strip is made of brass and steel riveted together. What if it is heated? Which way does it bend?",
      "hint": "Brass expands more than steel for the same rise in temperature. When a strip bends, which side of the curve is longer: the inside or the outside?",
      "answer": "The brass side gets longer than the steel side, but they are riveted together, so the strip has to curve. The longer strip must be on the outside of the curve, so it bends with the brass on the outside and the steel on the inside, that is, it curves towards the steel. When cooled below the starting temperature it curves the other way.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"30\" y=\"44\" width=\"240\" height=\"14\" class=\"fo\"/><rect x=\"30\" y=\"44\" width=\"240\" height=\"14\" class=\"k1\"/><rect x=\"30\" y=\"58\" width=\"240\" height=\"14\" class=\"fn\"/><rect x=\"30\" y=\"58\" width=\"240\" height=\"14\" class=\"k1\"/><circle cx=\"70\" cy=\"58\" r=\"3\" class=\"dot\"/><circle cx=\"150\" cy=\"58\" r=\"3\" class=\"dot\"/><circle cx=\"230\" cy=\"58\" r=\"3\" class=\"dot\"/><text x=\"150\" y=\"36\" text-anchor=\"middle\" class=\"to\">brass: larger α</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"tn\">steel: smaller α</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"t\">Heated: which way does it bend?</text></svg>",
      "cap": "Brass riveted to steel, before heating"
    },
    {
      "type": "compare",
      "q": "Compare a burn from steam at 100 °C with a burn from the same mass of water at 100 °C. Why is the steam burn much worse?",
      "hint": "Before steam can become water at 100 °C on your skin, what must happen to it? How much heat does each gram give out in that step?",
      "answer": "Both cool down to skin temperature, about 37 °C, and each gram gives out about $4.186 \\times 63 \\approx 264$ J in doing so. But steam must first condense to water at 100 °C, and that alone gives out its latent heat, about 2260 J for each gram. So a gram of steam delivers about 2520 J to the skin, nearly ten times as much as a gram of boiling water."
    },
    {
      "type": "real",
      "q": "On a sunny day near the sea, a cool breeze blows from the sea towards the land. At night the breeze blows the other way. Explain.",
      "hint": "Which heats up faster in sunlight, land or sea, and why? Over the warmer surface, does the air rise or sink?",
      "answer": "Water has a much larger specific heat than land, so in the day the land heats up faster than the sea. Air over the hot land warms, becomes less dense and rises, and cooler air from over the sea moves in to take its place: a sea breeze. At night the land cools faster, the air over the now warmer sea rises, and air flows from land to sea: a land breeze. This is convection.",
      "fig": "<svg viewBox=\"0 0 300 170\"><circle cx=\"150\" cy=\"30\" r=\"14\" class=\"dot\"/><rect x=\"20\" y=\"110\" width=\"130\" height=\"40\" class=\"fn\"/><rect x=\"20\" y=\"110\" width=\"130\" height=\"40\" class=\"k1\"/><rect x=\"150\" y=\"100\" width=\"130\" height=\"50\" class=\"fs\"/><rect x=\"150\" y=\"100\" width=\"130\" height=\"50\" class=\"k1\"/><text x=\"85\" y=\"136\" text-anchor=\"middle\" class=\"tn\">sea</text><text x=\"215\" y=\"130\" text-anchor=\"middle\" class=\"tn\">land</text><line x1=\"90\" y1=\"92\" x2=\"200\" y2=\"92\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"84\" text-anchor=\"middle\" class=\"to\">sea breeze</text><text x=\"240\" y=\"80\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"t\">Which warms faster?</text></svg>",
      "cap": "Sea and land under the same Sun, by day"
    },
    {
      "type": "why",
      "q": "While ice is melting in a beaker over a flame, the thermometer stays at 0 °C even though heat keeps flowing in. Why does the temperature not rise?",
      "hint": "Temperature is linked to how fast the molecules move. If the heat does not make them move faster, what else could it be doing to them?",
      "answer": "During melting, the heat supplied is used to break the molecules out of the rigid ice structure, which raises their potential energy. Their average kinetic energy, and so the temperature, does not change. This heat is the latent heat of fusion, $Q = mL_f$. Only when all the ice has melted does the heat start raising the temperature of the water.",
      "fig": "<svg viewBox=\"0 0 300 170\"><path d=\"M80 40V130H180V40\" class=\"k\"/><rect x=\"80\" y=\"80\" width=\"100\" height=\"50\" class=\"fn\"/><rect x=\"92\" y=\"70\" width=\"22\" height=\"18\" rx=\"2\" class=\"fw\"/><rect x=\"92\" y=\"70\" width=\"22\" height=\"18\" rx=\"2\" class=\"k1\"/><rect x=\"124\" y=\"74\" width=\"20\" height=\"16\" rx=\"2\" class=\"fw\"/><rect x=\"124\" y=\"74\" width=\"20\" height=\"16\" rx=\"2\" class=\"k1\"/><rect x=\"152\" y=\"70\" width=\"20\" height=\"18\" rx=\"2\" class=\"fw\"/><rect x=\"152\" y=\"70\" width=\"20\" height=\"18\" rx=\"2\" class=\"k1\"/><rect x=\"196\" y=\"20\" width=\"10\" height=\"100\" rx=\"5\" class=\"fw\"/><rect x=\"196\" y=\"20\" width=\"10\" height=\"100\" rx=\"5\" class=\"k1\"/><circle cx=\"201\" cy=\"122\" r=\"8\" class=\"pos\"/><line x1=\"201\" y1=\"118\" x2=\"201\" y2=\"90\" class=\"r w3\"/><text x=\"214\" y=\"94\" text-anchor=\"start\" class=\"tn\">0 °C</text><polygon points=\"120,160 130,140 140,160\" class=\"dot\"/><text x=\"70\" y=\"154\" text-anchor=\"end\" class=\"to\">heat in</text><text x=\"214\" y=\"112\" text-anchor=\"start\" class=\"ts\">stays</text></svg>",
      "cap": "Ice melting over a flame"
    },
    {
      "type": "predict",
      "q": "Two identical black spheres are kept, one at 27 °C and the other at 327 °C. Predict the ratio of the power each radiates.",
      "hint": "Stefan's law uses which temperature scale? Convert both temperatures before you compare them.",
      "answer": "Power radiated $\\propto T^4$ with $T$ in kelvin. The temperatures are 300 K and 600 K, so the ratio of powers is $\\left(\\dfrac{600}{300}\\right)^4 = 16$. The hotter sphere radiates 16 times as much, not 12 times as the Celsius numbers would suggest.",
      "fig": "<svg viewBox=\"0 0 300 160\"><circle cx=\"80\" cy=\"70\" r=\"24\" class=\"fn\"/><circle cx=\"80\" cy=\"70\" r=\"24\" class=\"k\"/><circle cx=\"220\" cy=\"70\" r=\"24\" class=\"fo\"/><circle cx=\"220\" cy=\"70\" r=\"24\" class=\"a\"/><line x1=\"80\" y1=\"40\" x2=\"80\" y2=\"22\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"70\" x2=\"128\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"70\" x2=\"32\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"220\" y1=\"40\" x2=\"220\" y2=\"16\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"250\" y1=\"70\" x2=\"276\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"190\" y1=\"70\" x2=\"164\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"120\" text-anchor=\"middle\" class=\"tn\">27 °C</text><text x=\"220\" y=\"120\" text-anchor=\"middle\" class=\"to\">327 °C</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"t\">Ratio of power radiated?</text></svg>",
      "cap": "Two identical black spheres"
    }
  ],
  "worked": [
    {
      "title": "Ice in water: check before you solve",
      "level": "Board 3 marks · JEE Main",
      "q": "0.20 kg of ice at 0 °C is dropped into 0.30 kg of water at 20 °C in an insulated vessel of negligible heat capacity. Find the final temperature and the final contents. Take $s_{water} = 4186$ J kg⁻¹ K⁻¹ and $L_f = 3.33 \\times 10^{5}$ J/kg.",
      "hard": "The usual equation, heat lost $=$ heat gained with one unknown $T$, gives an answer below 0 °C, which is impossible here. The real question is whether all the ice can melt.",
      "steps": [
        {
          "move": "Read",
          "think": "The water is the hot side, the ice is the cold side. The ice must first melt at 0 °C before its water can warm up. So the first job is to see whether the warm water can melt it all.",
          "write": "Compare heat available (water down to 0 °C) with heat needed (all ice melted)."
        },
        {
          "move": "Do",
          "think": "Most heat the water can give: cool it all the way to 0 °C. Heat needed to melt all the ice: $mL_f$.",
          "write": "Available $= 0.30 \\times 4186 \\times 20 = 2.51 \\times 10^{4}$ J; needed $= 0.20 \\times 3.33 \\times 10^{5} = 6.66 \\times 10^{4}$ J",
          "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"100\" y=\"30\" width=\"70\" height=\"24\" class=\"fg\"/><rect x=\"100\" y=\"30\" width=\"70\" height=\"24\" class=\"g\"/><text x=\"178\" y=\"47\" text-anchor=\"start\" class=\"tg\">2.51 × 10⁴ J</text><text x=\"92\" y=\"47\" text-anchor=\"end\" class=\"tn\">available</text><rect x=\"100\" y=\"74\" width=\"186\" height=\"24\" class=\"fo\"/><rect x=\"100\" y=\"74\" width=\"186\" height=\"24\" class=\"a\"/><text x=\"193\" y=\"91\" text-anchor=\"middle\" class=\"to\">6.66 × 10⁴ J</text><text x=\"92\" y=\"91\" text-anchor=\"end\" class=\"tn\">needed</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"tr\">Not enough to melt all the ice</text></svg>",
          "cap": "Heat the water can give against heat to melt all the ice"
        },
        {
          "move": "Reason",
          "think": "Available is much less than needed. So the water reaches 0 °C before all the ice melts, and then heat stops flowing, since both are at 0 °C. If I had written one equation for $T$, I would have got about $-20$ °C, a sign I had missed this.",
          "write": "Not all the ice melts: final temperature $= 0$ °C."
        },
        {
          "move": "Do",
          "think": "How much ice melts? All the available heat goes into melting.",
          "write": "$m_{melted} = \\dfrac{2.51 \\times 10^{4}}{3.33 \\times 10^{5}} = 0.075$ kg $= 75$ g"
        },
        {
          "move": "Check",
          "think": "Ice left $= 200 - 75 = 125$ g. Water $= 300 + 75 = 375$ g. Total still 500 g. The final temperature, 0 °C, lies between 0 °C and 20 °C, as it must.",
          "write": "125 g ice $+$ 375 g water $= 500$ g ✓",
          "fig": "<svg viewBox=\"0 0 300 178\"><path d=\"M50 40V150H180V40\" class=\"k\"/><rect x=\"50\" y=\"70\" width=\"130\" height=\"80\" class=\"fn\"/><line x1=\"50\" y1=\"70\" x2=\"180\" y2=\"70\" class=\"k1\"/><rect x=\"68\" y=\"62\" width=\"24\" height=\"20\" rx=\"2\" class=\"fw\"/><rect x=\"68\" y=\"62\" width=\"24\" height=\"20\" rx=\"2\" class=\"k1\"/><rect x=\"120\" y=\"63\" width=\"22\" height=\"18\" rx=\"2\" class=\"fw\"/><rect x=\"120\" y=\"63\" width=\"22\" height=\"18\" rx=\"2\" class=\"k1\"/><text x=\"192\" y=\"70\" text-anchor=\"start\" class=\"tn\">125 g ice</text><text x=\"192\" y=\"110\" text-anchor=\"start\" class=\"tn\">375 g water</text><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"tg\">both at 0 °C</text></svg>",
          "cap": "Final state: ice and water together at 0 °C"
        }
      ],
      "answer": "The final temperature is 0 °C. Only about 75 g of the ice melts, leaving 125 g of ice floating in 375 g of water.",
      "carry": "With ice or steam, compare the heat available with the heat needed for the whole change of state before writing an equation. If the answer lies outside the starting temperatures, a change of state was missed.",
      "fig": "<svg viewBox=\"0 0 300 180\"><path d=\"M40 40V150H170V40\" class=\"k\"/><rect x=\"40\" y=\"70\" width=\"130\" height=\"80\" class=\"fn\"/><line x1=\"40\" y1=\"70\" x2=\"170\" y2=\"70\" class=\"k1\"/><rect x=\"56\" y=\"62\" width=\"24\" height=\"20\" rx=\"2\" class=\"fw\"/><rect x=\"56\" y=\"62\" width=\"24\" height=\"20\" rx=\"2\" class=\"k1\"/><rect x=\"94\" y=\"66\" width=\"22\" height=\"18\" rx=\"2\" class=\"fw\"/><rect x=\"94\" y=\"66\" width=\"22\" height=\"18\" rx=\"2\" class=\"k1\"/><rect x=\"130\" y=\"60\" width=\"24\" height=\"22\" rx=\"2\" class=\"fw\"/><rect x=\"130\" y=\"60\" width=\"24\" height=\"22\" rx=\"2\" class=\"k1\"/><text x=\"182\" y=\"66\" text-anchor=\"start\" class=\"tn\">0.20 kg ice</text><text x=\"182\" y=\"82\" text-anchor=\"start\" class=\"ts\">at 0 °C</text><text x=\"182\" y=\"112\" text-anchor=\"start\" class=\"tn\">0.30 kg water</text><text x=\"182\" y=\"128\" text-anchor=\"start\" class=\"ts\">at 20 °C</text><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"ts\">insulated vessel</text></svg>",
      "cap": "Ice at 0 °C dropped into warm water"
    },
    {
      "title": "Why volume expands three times as fast",
      "level": "Board 3 marks (derivation)",
      "q": "Show that for an isotropic solid the coefficient of volume expansion is three times the coefficient of linear expansion, $\\alpha_V = 3\\alpha_l$.",
      "hard": "Expanding $(1 + \\alpha_l \\Delta T)^3$ gives four terms, and the key step is knowing which ones may be thrown away and why.",
      "steps": [
        {
          "move": "Picture",
          "think": "Take a cube of the solid with side $l$. Isotropic means it expands the same in every direction, so after heating it is still a cube, just a bigger one.",
          "write": "Before: side $l$, volume $V = l^3$. After: side $l + \\Delta l$."
        },
        {
          "move": "Recall",
          "think": "Linear expansion gives the new side.",
          "write": "$\\Delta l = \\alpha_l\\, l\\,\\Delta T$, so new side $= l(1 + \\alpha_l \\Delta T)$"
        },
        {
          "move": "Do",
          "think": "Cube the new side and expand the bracket.",
          "write": "$V + \\Delta V = l^3 (1 + \\alpha_l\\Delta T)^3 = V\\left[1 + 3\\alpha_l\\Delta T + 3(\\alpha_l\\Delta T)^2 + (\\alpha_l\\Delta T)^3\\right]$"
        },
        {
          "move": "Idea",
          "think": "$\\alpha_l$ is about $10^{-5}$ per kelvin, so even for 100 K, $\\alpha_l\\Delta T$ is about $10^{-3}$. Its square is about $10^{-6}$ and its cube $10^{-9}$, far too small to matter.",
          "write": "Drop the square and cube terms: $\\Delta V = 3\\alpha_l\\, V\\,\\Delta T$",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"20\" y=\"30\" text-anchor=\"start\" class=\"tn\">3αΔT</text><text x=\"140\" y=\"30\" text-anchor=\"start\" class=\"tn\">≈ 3 × 10⁻³</text><text x=\"250\" y=\"30\" text-anchor=\"start\" class=\"tg\">keep</text><text x=\"20\" y=\"58\" text-anchor=\"start\" class=\"tn\">3(αΔT)²</text><text x=\"140\" y=\"58\" text-anchor=\"start\" class=\"tn\">≈ 3 × 10⁻⁶</text><text x=\"250\" y=\"58\" text-anchor=\"start\" class=\"tr\">drop</text><text x=\"20\" y=\"86\" text-anchor=\"start\" class=\"tn\">(αΔT)³</text><text x=\"140\" y=\"86\" text-anchor=\"start\" class=\"tn\">≈ 10⁻⁹</text><text x=\"250\" y=\"86\" text-anchor=\"start\" class=\"tr\">drop</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"ts\">for αΔT ≈ 10⁻³ (α ≈ 10⁻⁵ K⁻¹, ΔT = 100 K)</text></svg>",
          "cap": "Each power of αΔT is a thousand times smaller"
        },
        {
          "move": "Do",
          "think": "Compare with the definition of the volume coefficient.",
          "write": "$\\Delta V = \\alpha_V V \\Delta T \\Rightarrow \\alpha_V = 3\\alpha_l$"
        },
        {
          "move": "Check",
          "think": "Numbers: copper, $\\alpha_l = 1.7 \\times 10^{-5}$ K⁻¹, heated by 100 K. Exact: $(1.0017)^3 - 1 = 0.005109$. Approximate: $3 \\times 0.0017 = 0.005100$. They differ by less than 0.2%, so dropping the small terms was safe.",
          "write": "0.005109 against 0.005100 ✓"
        }
      ],
      "answer": "$\\Delta V = V\\left[(1 + \\alpha_l\\Delta T)^3 - 1\\right] \\approx 3\\alpha_l V \\Delta T$, so $\\alpha_V = 3\\alpha_l$ (and in the same way the area coefficient is $2\\alpha_l$).",
      "carry": "When a small quantity is raised to powers, keep only the first-order term, but say why: estimate the size of what you drop.",
      "fig": "<svg viewBox=\"0 0 300 175\"><path d=\"M70 150V58H164V150Z M70 58L96 38H190L164 58 M190 38V130L164 150\" class=\"m d\"/><rect x=\"70\" y=\"70\" width=\"82\" height=\"80\" class=\"fs\"/><polygon points=\"70,70 92,52 174,52 152,70\" class=\"fs\"/><polygon points=\"152,70 174,52 174,132 152,150\" class=\"fs\"/><path d=\"M70 70H152V150H70Z M70 70L92 52H174L152 70 M174 52V132L152 150\" class=\"k\"/><text x=\"60\" y=\"112\" text-anchor=\"end\" class=\"tn\">l</text><path d=\"M64 70V150 M60 70h8 M60 150h8\" class=\"k1\"/><text x=\"240\" y=\"46\" text-anchor=\"middle\" class=\"ts\">dashed:</text><text x=\"240\" y=\"62\" text-anchor=\"middle\" class=\"ts\">after heating</text><text x=\"240\" y=\"78\" text-anchor=\"middle\" class=\"ts\">side l(1 + αΔT)</text></svg>",
      "cap": "A cube of side l grows to side l(1 + αΔT)"
    },
    {
      "title": "Two rods in series",
      "level": "Board 3 marks · JEE Main",
      "q": "A copper rod and a steel rod, each 10 cm long and of cross-section 1.0 cm², are joined end to end and lagged so that no heat escapes from the sides. The free end of the copper rod is kept at 100 °C and that of the steel rod at 0 °C. Taking $K_{copper} = 385$ and $K_{steel} = 50.2$ W m⁻¹ K⁻¹, find the temperature of the junction in the steady state and the rate of heat flow.",
      "hard": "Two unknowns, the junction temperature and the heat current, and only one rod per equation. The key is to see what must be the same in both rods.",
      "steps": [
        {
          "move": "Picture",
          "think": "Heat enters at the hot end, crosses the copper, passes the junction, crosses the steel and leaves at the cold end. The sides are lagged, so no heat leaks out on the way.",
          "write": "100 °C, copper, junction at $T$, steel, 0 °C"
        },
        {
          "move": "Reason",
          "think": "Steady state: the junction temperature no longer changes. That can only happen if heat enters the junction as fast as it leaves. So the same heat current $H$ flows through both rods.",
          "write": "$H_{copper} = H_{steel}$"
        },
        {
          "move": "Do",
          "think": "Write $H = KA\\,\\Delta T/L$ for each rod. $A$ and $L$ are the same for both and cancel.",
          "write": "$385 (100 - T) = 50.2 (T - 0) \\Rightarrow T = \\dfrac{385 \\times 100}{385 + 50.2} = 88.5$ °C",
          "fig": "<svg viewBox=\"0 0 300 185\"><line x1=\"40\" y1=\"150\" x2=\"260\" y2=\"150\" class=\"k1\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"150\" class=\"k1\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"150\" class=\"m d\"/><path d=\"M40 40L150 52.7L260 150\" class=\"a\"/><circle cx=\"40\" cy=\"40\" r=\"3.5\" class=\"dot\"/><circle cx=\"150\" cy=\"52.7\" r=\"3.5\" class=\"dot\"/><circle cx=\"260\" cy=\"150\" r=\"3.5\" class=\"dot\"/><text x=\"46\" y=\"30\" text-anchor=\"start\" class=\"tr\">100 °C</text><text x=\"156\" y=\"44\" text-anchor=\"start\" class=\"to\">88.5 °C</text><text x=\"266\" y=\"168\" text-anchor=\"end\" class=\"tn\">0 °C</text><text x=\"95\" y=\"168\" text-anchor=\"middle\" class=\"tn\">copper</text><text x=\"205\" y=\"168\" text-anchor=\"middle\" class=\"tn\">steel</text><text x=\"95\" y=\"82\" text-anchor=\"middle\" class=\"ts\">drop 11.5</text><text x=\"206\" y=\"116\" text-anchor=\"end\" class=\"ts\">drop 88.5</text></svg>",
          "cap": "Temperature along the rods: steel takes most of the drop"
        },
        {
          "move": "Do",
          "think": "Now the heat current through either rod, in SI units: $A = 1.0 \\times 10^{-4}$ m², $L = 0.10$ m.",
          "write": "$H = \\dfrac{385 \\times 1.0 \\times 10^{-4} \\times (100 - 88.5)}{0.10} = 4.4$ W"
        },
        {
          "move": "Check",
          "think": "Through the steel: $\\dfrac{50.2 \\times 10^{-4} \\times 88.5}{0.10} = 4.4$ W. The same, good. Steel is the poorer conductor, so it takes most of the temperature drop (88.5 °C out of 100 °C), just as the larger resistor in a series circuit takes most of the voltage.",
          "write": "4.4 W through each rod ✓"
        }
      ],
      "answer": "The junction settles at about 88.5 °C, and heat flows through the rods at about 4.4 W.",
      "carry": "In the steady state, the heat current is the same through every part in series. Treat $L/KA$ as a thermal resistance: the poorest conductor takes the biggest temperature drop.",
      "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"52\" y=\"52\" width=\"192\" height=\"40\" class=\"m d\"/><rect x=\"58\" y=\"60\" width=\"90\" height=\"24\" class=\"fo\"/><rect x=\"58\" y=\"60\" width=\"90\" height=\"24\" class=\"k\"/><rect x=\"148\" y=\"60\" width=\"90\" height=\"24\" class=\"fn\"/><rect x=\"148\" y=\"60\" width=\"90\" height=\"24\" class=\"k\"/><line x1=\"70\" y1=\"36\" x2=\"226\" y2=\"36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"28\" text-anchor=\"middle\" class=\"to\">heat flow H</text><text x=\"103\" y=\"76\" text-anchor=\"middle\" class=\"tn\">copper</text><text x=\"193\" y=\"76\" text-anchor=\"middle\" class=\"tn\">steel</text><text x=\"48\" y=\"76\" text-anchor=\"end\" class=\"tr\">100 °C</text><text x=\"252\" y=\"76\" text-anchor=\"start\" class=\"tn\">0 °C</text><circle cx=\"148\" cy=\"72\" r=\"4\" class=\"dot\"/><text x=\"148\" y=\"112\" text-anchor=\"middle\" class=\"to\">T?</text><text x=\"103\" y=\"132\" text-anchor=\"middle\" class=\"ts\">K = 385</text><text x=\"193\" y=\"132\" text-anchor=\"middle\" class=\"ts\">K = 50.2</text><text x=\"148\" y=\"152\" text-anchor=\"middle\" class=\"ts\">10 cm each, 1.0 cm²</text></svg>",
      "cap": "Copper and steel rods joined end to end, sides lagged"
    }
  ],
  "stuck": [
    {
      "move": "Draw the heating curve",
      "how": "Sketch temperature against heat supplied. Sloping parts are $Q = ms\\,\\Delta T$; flat parts are changes of state, $Q = mL$. Each stage becomes one simple step.",
      "eg": "Ice at $-10$ °C to steam at 100 °C: slope, flat at 0 °C, slope, flat at 100 °C. Add four terms.",
      "fig": "<svg viewBox=\"0 0 260 180\"><line x1=\"30\" y1=\"160\" x2=\"252\" y2=\"160\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"160\" x2=\"30\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"252\" y=\"176\" text-anchor=\"end\" class=\"ts\">heat Q</text><text x=\"36\" y=\"19\" text-anchor=\"start\" class=\"ts\">T</text><path d=\"M30 150L45 122L100 122L170 52L246 52\" class=\"a\"/><text x=\"50\" y=\"138\" text-anchor=\"start\" class=\"ts\">melts at 0 °C</text><text x=\"150\" y=\"44\" text-anchor=\"start\" class=\"ts\">boils at 100 °C</text><text x=\"142\" y=\"100\" text-anchor=\"start\" class=\"tn\">water</text><text x=\"34\" y=\"112\" text-anchor=\"start\" class=\"tn\">ice</text></svg>",
      "cap": "Sloping parts: Q = msΔT. Flat parts: Q = mL (not to scale)"
    },
    {
      "move": "Write the energy balance",
      "how": "In an insulated system no heat is lost, so every joule given out by the hot side is taken in by the cold side. Write both sides as positive amounts.",
      "eg": "Metal into a calorimeter: $m_1 s_1 (T_1 - T) = (m_2 s_2 + m_c s_c)(T - T_2)$.",
      "fig": "<svg viewBox=\"0 0 260 110\"><rect x=\"4\" y=\"14\" width=\"116\" height=\"52\" rx=\"8\" class=\"fo\"/><text x=\"62\" y=\"37\" text-anchor=\"middle\" class=\"to\">heat lost</text><text x=\"62\" y=\"53\" text-anchor=\"middle\" class=\"ts\">by the hot body</text><text x=\"130\" y=\"44\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"140\" y=\"14\" width=\"116\" height=\"52\" rx=\"8\" class=\"fn\"/><text x=\"198\" y=\"37\" text-anchor=\"middle\" class=\"tn\">heat gained</text><text x=\"198\" y=\"53\" text-anchor=\"middle\" class=\"ts\">cold + calorimeter</text><text x=\"130\" y=\"96\" text-anchor=\"middle\" class=\"ts\">write both sides as positive amounts</text></svg>",
      "cap": "In an insulated system, heat lost = heat gained"
    },
    {
      "move": "Borrow the circuit pattern",
      "how": "Heat current through a rod behaves like electric current through a resistor: $H = \\Delta T / R$ with thermal resistance $R = L/(KA)$.",
      "eg": "Rods end to end are resistors in series: add $R_1 + R_2$, and the same $H$ flows through both.",
      "fig": "<svg viewBox=\"0 0 260 150\"><rect x=\"30\" y=\"22\" width=\"90\" height=\"18\" class=\"fo\"/><rect x=\"30\" y=\"22\" width=\"90\" height=\"18\" class=\"k\"/><rect x=\"120\" y=\"22\" width=\"90\" height=\"18\" class=\"fn\"/><rect x=\"120\" y=\"22\" width=\"90\" height=\"18\" class=\"k\"/><text x=\"75\" y=\"56\" text-anchor=\"middle\" class=\"ts\">rod 1</text><text x=\"165\" y=\"56\" text-anchor=\"middle\" class=\"ts\">rod 2</text><line x1=\"20\" y1=\"96\" x2=\"40\" y2=\"96\" class=\"k\"/><path d=\"M40 96h7l7 -8l7 8l7 -8l7 8l7 -8l7 8l7 -8l7 8L110 96\" class=\"k\"/><line x1=\"110\" y1=\"96\" x2=\"130\" y2=\"96\" class=\"k\"/><path d=\"M130 96h7l7 -8l7 8l7 -8l7 8l7 -8l7 8l7 -8l7 8L200 96\" class=\"k\"/><line x1=\"200\" y1=\"96\" x2=\"220\" y2=\"96\" class=\"k\"/><text x=\"75\" y=\"122\" text-anchor=\"middle\" class=\"tn\">L₁/K₁A</text><text x=\"165\" y=\"122\" text-anchor=\"middle\" class=\"tn\">L₂/K₂A</text><text x=\"130\" y=\"144\" text-anchor=\"middle\" class=\"to\">H = ΔT / (R₁ + R₂)</text></svg>",
      "cap": "Rods in series behave like resistors in series"
    },
    {
      "move": "Try an extreme case",
      "how": "Make one mass huge or tiny, or one conductivity huge. See whether your answer behaves sensibly there.",
      "eg": "Drop a hot coin into a big bucket of water: the final temperature should be almost the water's own. Your formula should agree.",
      "fig": "<svg viewBox=\"0 0 260 160\"><path d=\"M50 40V140H210V40\" class=\"k\"/><rect x=\"50\" y=\"60\" width=\"160\" height=\"80\" class=\"fn\"/><line x1=\"50\" y1=\"60\" x2=\"210\" y2=\"60\" class=\"k1\"/><circle cx=\"130\" cy=\"30\" r=\"7\" class=\"fo\"/><circle cx=\"130\" cy=\"30\" r=\"7\" class=\"a\"/><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"142\" y=\"32\" text-anchor=\"start\" class=\"to\">hot coin</text><text x=\"130\" y=\"104\" text-anchor=\"middle\" class=\"tn\">big bucket of water</text><text x=\"130\" y=\"156\" text-anchor=\"middle\" class=\"tg\">final T ≈ the water's own</text></svg>",
      "cap": "A tiny hot body in a lot of water barely warms it"
    },
    {
      "move": "Ask: Celsius or kelvin?",
      "how": "A temperature difference is the same in °C and K. An actual temperature in a gas law or a radiation law must be in kelvin.",
      "eg": "27 °C to 327 °C is 300 K to 600 K: power radiated rises $2^4 = 16$ times.",
      "fig": "<svg viewBox=\"0 0 260 120\"><text x=\"130\" y=\"28\" text-anchor=\"middle\" class=\"tn\">27 °C = 300 K</text><text x=\"130\" y=\"52\" text-anchor=\"middle\" class=\"tn\">327 °C = 600 K</text><line x1=\"130\" y1=\"62\" x2=\"130\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"130\" y=\"104\" text-anchor=\"middle\" class=\"tg\">(600/300)⁴ = 16</text></svg>",
      "cap": "Change to kelvin before using T⁴"
    },
    {
      "move": "Fill the gap with the same material",
      "how": "If a body has a hole or a gap, imagine it filled with the same material. The filled body simply grows in every direction.",
      "eg": "A hole in a heated plate grows as a disc of that metal would, so a metal lid stuck on a glass jar loosens under hot water: its rim grows more than the glass neck, because metal expands more than glass.",
      "fig": "<svg viewBox=\"0 0 260 160\"><rect x=\"30\" y=\"20\" width=\"200\" height=\"120\" class=\"fs\"/><rect x=\"30\" y=\"20\" width=\"200\" height=\"120\" class=\"k\"/><circle cx=\"130\" cy=\"80\" r=\"34\" class=\"fw\"/><circle cx=\"130\" cy=\"80\" r=\"34\" class=\"k\"/><circle cx=\"130\" cy=\"80\" r=\"26\" class=\"fo\"/><circle cx=\"130\" cy=\"80\" r=\"26\" class=\"a d\"/><line x1=\"130\" y1=\"80\" x2=\"162\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"130\" y1=\"80\" x2=\"98\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"130\" y=\"152\" text-anchor=\"middle\" class=\"ts\">imagine the hole filled with the same metal</text></svg>",
      "cap": "The hole grows just as a disc of the metal would"
    }
  ],
  "checks": [
    "The final temperature of a mixture lies between the starting temperatures; if it does not, a change of state was missed.",
    "Kelvin in $PV = \\mu RT$, $\\sigma T^4$ and $\\lambda_m T$; a temperature difference is the same in °C and K.",
    "Units: $s$ in J kg⁻¹ K⁻¹, $L$ in J kg⁻¹, $K$ in W m⁻¹ K⁻¹. Change grams to kilograms and cm² to m².",
    "In the steady state the heat current is the same through every slab or rod joined in series."
  ],
  "life": {
    "examples": [
      {
        "title": "Linear expansion",
        "q": "A steel rail is 12 m long at 20 °C. How much longer is it at 50 °C? Take $\\alpha = 1.2 \\times 10^{-5}$ K⁻¹.",
        "life": "Railway rails laid in short lengths have small gaps at the joints, so that they can expand on hot summer days without buckling.",
        "solve": "The real thing says: a rail grows by a few millimetres. Prove it: $\\Delta L = \\alpha L \\Delta T = 1.2 \\times 10^{-5} \\times 12 \\times 30 = 4.3 \\times 10^{-3}$ m, about 4 mm.",
        "cap": "A small gap at the joint leaves room for each 12 m rail to grow",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"70\" width=\"136\" height=\"14\" class=\"fs\"/><rect x=\"10\" y=\"70\" width=\"136\" height=\"14\" class=\"k\"/><rect x=\"154\" y=\"70\" width=\"136\" height=\"14\" class=\"fs\"/><rect x=\"154\" y=\"70\" width=\"136\" height=\"14\" class=\"k\"/><rect x=\"30\" y=\"84\" width=\"30\" height=\"10\" class=\"fn\"/><rect x=\"30\" y=\"84\" width=\"30\" height=\"10\" class=\"k1\"/><rect x=\"100\" y=\"84\" width=\"30\" height=\"10\" class=\"fn\"/><rect x=\"100\" y=\"84\" width=\"30\" height=\"10\" class=\"k1\"/><rect x=\"170\" y=\"84\" width=\"30\" height=\"10\" class=\"fn\"/><rect x=\"170\" y=\"84\" width=\"30\" height=\"10\" class=\"k1\"/><rect x=\"240\" y=\"84\" width=\"30\" height=\"10\" class=\"fn\"/><rect x=\"240\" y=\"84\" width=\"30\" height=\"10\" class=\"k1\"/><path d=\"M146 56H154 M146 52v8 M154 52v8\" class=\"a\"/><text x=\"150\" y=\"44\" text-anchor=\"middle\" class=\"to\">gap</text><path d=\"M10 112H146 M10 108v8 M146 108v8\" class=\"k1\"/><text x=\"78\" y=\"130\" text-anchor=\"middle\" class=\"tn\">12 m at 20 °C</text><text x=\"222\" y=\"130\" text-anchor=\"middle\" class=\"ts\">grows 4.3 mm at 50 °C</text></svg>"
      },
      {
        "title": "Newton's law of cooling",
        "q": "Food cools from 94 °C to 86 °C in 2 minutes in a room at 20 °C. How long will it take to cool from 71 °C to 69 °C?",
        "life": "A cup of hot tea cools quickly at first, then more and more slowly as it gets closer to room temperature.",
        "solve": "The real thing says: nearer room temperature, each degree takes longer. Prove it: rate $= K(T_{av} - T_s)$. First interval: $\\dfrac{8}{2} = K(90 - 20)$, so $K = \\dfrac{4}{70}$ per minute. Second: $\\dfrac{2}{t} = \\dfrac{4}{70}(70 - 20)$, so $t = 0.7$ min $= 42$ s. That is 21 s per degree, against 15 s per degree at the start.",
        "cap": "Steep at first, then flatter as it nears the room temperature",
        "fig": "<svg viewBox=\"0 0 300 182\"><line x1=\"40\" y1=\"160\" x2=\"285\" y2=\"160\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"285\" y=\"176\" text-anchor=\"end\" class=\"ts\">time (min)</text><text x=\"46\" y=\"19\" text-anchor=\"start\" class=\"ts\">T (°C)</text><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"150\" class=\"m d\"/><text x=\"276\" y=\"144\" text-anchor=\"end\" class=\"ts\">room 20 °C</text><polyline points=\"40.0,39.0 47.5,45.2 55.0,51.0 62.5,56.5 70.0,61.7 77.5,66.6 85.0,71.2 92.5,75.6 100.0,79.7 107.5,83.6 115.0,87.3 122.5,90.8 130.0,94.1 137.5,97.2 145.0,100.1 152.5,102.9 160.0,105.5 167.5,108.0 175.0,110.3 182.5,112.5 190.0,114.6 197.5,116.6 205.0,118.4 212.5,120.2 220.0,121.8 227.5,123.4 235.0,124.9 242.5,126.3 250.0,127.6 257.5,128.8 265.0,130.0\" class=\"a\"/><circle cx=\"40\" cy=\"39\" r=\"3.5\" class=\"dot\"/><circle cx=\"55\" cy=\"51\" r=\"3.5\" class=\"dot\"/><circle cx=\"88.9\" cy=\"73.5\" r=\"3.5\" class=\"dot\"/><circle cx=\"94.1\" cy=\"76.5\" r=\"3.5\" class=\"dot\"/><text x=\"64\" y=\"44\" text-anchor=\"start\" class=\"to\">94 to 86 °C: 2 min</text><text x=\"104\" y=\"74\" text-anchor=\"start\" class=\"to\">71 to 69 °C: 42 s</text><text x=\"36\" y=\"43\" text-anchor=\"end\" class=\"ts\">94</text></svg>"
      },
      {
        "title": "Wien's displacement law",
        "q": "The Sun's radiation is strongest at a wavelength of about $5.0 \\times 10^{-7}$ m. Estimate the temperature of its surface.",
        "life": "A blacksmith's iron rod glows dull red when it is hot, then orange and yellow, and nearly white when it is very hot.",
        "solve": "The real thing says: the hotter the body, the more its light shifts towards shorter wavelengths. Prove it: $\\lambda_m T = 2.9 \\times 10^{-3}$ m K, so $T = \\dfrac{2.9 \\times 10^{-3}}{5.0 \\times 10^{-7}} = 5.8 \\times 10^{3}$ K. The Sun, peaking in the visible, is far hotter than glowing iron.",
        "cap": "Hotter body: a taller peak at a shorter wavelength",
        "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"30\" y1=\"150\" x2=\"285\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"150\" x2=\"30\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"285\" y=\"166\" text-anchor=\"end\" class=\"ts\">wavelength λ</text><text x=\"36\" y=\"19\" text-anchor=\"start\" class=\"ts\">intensity</text><path d=\"M44 150.0 L48 150.0 L52 150.0 L56 150.0 L60 149.8 L64 149.2 L68 147.6 L72 144.4 L76 139.2 L80 132.0 L84 123.0 L88 112.6 L92 101.5 L96 90.1 L100 79.1 L104 68.8 L108 59.6 L112 51.6 L116 44.9 L120 39.6 L124 35.5 L128 32.6 L132 30.9 L136 30.1 L140 30.1 L144 30.9 L148 32.3 L152 34.2 L156 36.6 L160 39.2 L164 42.1 L168 45.2 L172 48.4 L176 51.7 L180 55.1 L184 58.5 L188 61.8 L192 65.1 L196 68.4 L200 71.6 L204 74.7 L208 77.8 L212 80.7 L216 83.5 L220 86.3 L224 88.9 L228 91.5 L232 93.9 L236 96.2 L240 98.5 L244 100.6 L248 102.7 L252 104.7 L256 106.5 L260 108.3 L264 110.1 L268 111.7 L272 113.3\" class=\"a\"/><path d=\"M44 150.0 L68 150.0 L72 149.9 L76 149.7 L80 149.3 L84 148.6 L88 147.6 L92 146.3 L96 144.7 L100 142.8 L104 140.7 L108 138.4 L112 136.1 L116 133.8 L120 131.5 L124 129.3 L128 127.2 L132 125.4 L136 123.7 L140 122.3 L144 121.0 L148 120.0 L152 119.2 L156 118.6 L160 118.1 L164 117.8 L168 117.7 L172 117.7 L176 117.8 L180 118.0 L184 118.4 L188 118.8 L192 119.2 L196 119.7 L200 120.3 L204 120.9 L208 121.5 L212 122.2 L216 122.9 L220 123.6 L224 124.3 L228 125.0 L232 125.7 L236 126.4 L240 127.0 L244 127.7 L248 128.4 L252 129.1 L256 129.7 L260 130.3 L264 130.9 L268 131.5 L272 132.1\" class=\"k\"/><line x1=\"137.7\" y1=\"30\" x2=\"137.7\" y2=\"150\" class=\"m d\"/><line x1=\"170\" y1=\"117.7\" x2=\"170\" y2=\"150\" class=\"m d\"/><text x=\"137.7\" y=\"164\" text-anchor=\"middle\" class=\"to\">λm</text><text x=\"170\" y=\"164\" text-anchor=\"middle\" class=\"tn\">λm</text><text x=\"150\" y=\"24\" text-anchor=\"start\" class=\"to\">hotter</text><text x=\"176\" y=\"110\" text-anchor=\"start\" class=\"tn\">cooler</text></svg>"
      }
    ]
  }
};
