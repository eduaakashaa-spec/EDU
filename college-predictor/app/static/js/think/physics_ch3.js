/* Physics Studio (Class 12), Chapter 3 Current Electricity: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: e = 1.6 x 10^-19 C, electron mass 9.1 x 10^-31 kg (the same values as the chapter's lesson page). */
window.TK = {
  "studio": "physics",
  "id": "ch3",
  "model": {
    "name": "Nodes, sharing, balance, two conservation laws",
    "idea": "Every circuit question rests on two conservation laws: charge does not pile up anywhere, and the energy the cells give each coulomb is used up round every loop. Mark the nodes, see what is shared, remove what is balanced, and use Kirchhoff's rules for the rest.",
    "steps": [
      {
        "k": "Redraw and mark the nodes",
        "ask": "Which points are joined by plain wire, and so are really the same point?",
        "tip": "Points joined by a wire with no resistance are at the same potential. A resistor with both ends on the same node carries no current."
      },
      {
        "k": "See what is shared",
        "ask": "Do these parts carry the same current (series) or have the same voltage across them (parallel)?",
        "tip": "Same current: resistances add and $I^2R$ compares the powers. Same voltage: reciprocals add and $V^2/R$ compares the powers."
      },
      {
        "k": "Look for balance",
        "ask": "Are any two points forced to be at the same potential?",
        "tip": "In a Wheatstone bridge with $P/Q = R/S$, the middle arm carries no current: remove it and combine the rest."
      },
      {
        "k": "Kirchhoff for the rest",
        "ask": "How many unknown currents are there, and do I have that many independent equations?",
        "tip": "Junction rule at the nodes, loop rule round independent loops. Guess the directions; a negative answer only means the current flows the other way."
      },
      {
        "k": "Do not forget the cell's inside",
        "ask": "Does the cell have internal resistance, and is it giving out current or being charged?",
        "tip": "Giving out current: $V = \\varepsilon - Ir$. Being charged: $V = \\varepsilon + Ir$."
      },
      {
        "k": "Check it",
        "ask": "Do the currents balance at every node, and does the power given by the cells equal the power used?",
        "tip": "A quick power balance catches most sign slips in loop equations."
      }
    ],
    "cues": [
      [
        "drift speed of the electrons in a wire",
        "$I = neAv_d$, with the area in m²"
      ],
      [
        "a wire is stretched or drawn out",
        "the volume stays the same, so $R \\propto l^2$: $n$ times longer gives $n^2R$"
      ],
      [
        "bulbs with power ratings",
        "find $R = V^2/P$ for each first; in series the larger $R$ glows brighter, in parallel the smaller"
      ],
      [
        "terminal voltage, or a voltmeter across a cell",
        "$I = \\dfrac{\\varepsilon}{R + r}$, then $V = \\varepsilon - Ir$"
      ],
      [
        "the galvanometer shows no deflection",
        "a balanced bridge: $P/Q = R/S$, and no current in the middle arm"
      ],
      [
        "the resistance changes as a wire heats up",
        "$R_T = R_0[1 + \\alpha(T - T_0)]$; on a fixed supply voltage, $R$ is found from $V/I$ at each temperature"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"15\" y1=\"85\" x2=\"62\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"75\" y1=\"80\" x2=\"118\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"75\" y1=\"90\" x2=\"118\" y2=\"128\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"85\" r=\"3.5\" class=\"ink\"/><text x=\"36\" y=\"77\" text-anchor=\"middle\" class=\"to\">I₁</text><text x=\"104\" y=\"72\" text-anchor=\"start\" class=\"to\">I₂</text><text x=\"104\" y=\"108\" text-anchor=\"start\" class=\"to\">I₃</text><text x=\"70\" y=\"160\" text-anchor=\"middle\" class=\"tn\">I₁ = I₂ + I₃</text><line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"80\" class=\"k1\"/><line x1=\"148\" y1=\"80\" x2=\"172\" y2=\"80\" class=\"k1\"/><line x1=\"154\" y1=\"87\" x2=\"166\" y2=\"87\" class=\"k w3\"/><line x1=\"160\" y1=\"87\" x2=\"160\" y2=\"130\" class=\"k1\"/><line x1=\"160\" y1=\"40\" x2=\"195\" y2=\"40\" class=\"k1\"/><path d=\"M195 40 L199.6 34 L208.8 46 L217.9 34 L227.1 46 L236.3 34 L245.4 46 L250 40\" class=\"k1\"/><line x1=\"250\" y1=\"40\" x2=\"285\" y2=\"40\" class=\"k1\"/><line x1=\"285\" y1=\"40\" x2=\"285\" y2=\"65\" class=\"k1\"/><path d=\"M285 65 L279 68.3 L291 75 L279 81.7 L291 88.3 L279 95 L291 101.7 L285 105\" class=\"k1\"/><line x1=\"285\" y1=\"105\" x2=\"285\" y2=\"130\" class=\"k1\"/><line x1=\"160\" y1=\"130\" x2=\"285\" y2=\"130\" class=\"k1\"/><path d=\"M210 82 A16 16 0 1 1 234 82\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"222\" y=\"115\" text-anchor=\"middle\" class=\"to\">ΣΔV = 0</text><text x=\"222\" y=\"160\" text-anchor=\"middle\" class=\"tn\">rises = drops</text><text x=\"70\" y=\"20\" text-anchor=\"middle\" class=\"ts\">at a node</text><text x=\"222\" y=\"20\" text-anchor=\"middle\" class=\"ts\">round a loop</text></svg>",
    "cap": "Charge is conserved at every node; energy is conserved round every loop"
  },
  "critical": [
    {
      "type": "why",
      "q": "Electrons drift along a wire at only about a millimetre per second. Why then does a bulb light almost at once when you close the switch?",
      "hint": "Do the electrons near the switch have to travel all the way to the bulb? What has to be set up along the whole wire for every electron to start moving?",
      "answer": "The wire, including the filament, is already full of free electrons. Closing the switch sets up the electric field along the whole circuit almost at the speed of light. Electrons everywhere, including those in the filament, start to drift at almost the same moment, so the current in the filament begins at once. No electron has to travel from the switch to the bulb.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"30\" y1=\"40\" x2=\"70\" y2=\"40\" class=\"k1\"/><circle cx=\"70\" cy=\"40\" r=\"3.5\" class=\"ink\"/><line x1=\"70\" y1=\"40\" x2=\"92\" y2=\"38\" class=\"k1\"/><circle cx=\"92\" cy=\"40\" r=\"3.5\" class=\"ink\"/><line x1=\"92\" y1=\"40\" x2=\"260\" y2=\"40\" class=\"k1\"/><line x1=\"260\" y1=\"40\" x2=\"260\" y2=\"76\" class=\"k1\"/><circle cx=\"260\" cy=\"90\" r=\"14\" class=\"fw\"/><circle cx=\"260\" cy=\"90\" r=\"14\" class=\"k1\"/><line x1=\"250.2\" y1=\"80.2\" x2=\"269.8\" y2=\"99.8\" class=\"k1\"/><line x1=\"250.2\" y1=\"99.8\" x2=\"269.8\" y2=\"80.2\" class=\"k1\"/><line x1=\"260\" y1=\"104\" x2=\"260\" y2=\"140\" class=\"k1\"/><line x1=\"30\" y1=\"140\" x2=\"260\" y2=\"140\" class=\"k1\"/><line x1=\"30\" y1=\"40\" x2=\"30\" y2=\"85\" class=\"k1\"/><line x1=\"18\" y1=\"85\" x2=\"42\" y2=\"85\" class=\"k1\"/><line x1=\"24\" y1=\"92\" x2=\"36\" y2=\"92\" class=\"k w3\"/><line x1=\"30\" y1=\"92\" x2=\"30\" y2=\"140\" class=\"k1\"/><circle cx=\"110\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"145\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"180\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"215\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"245\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"60\" cy=\"140\" r=\"2.5\" class=\"ink\"/><circle cx=\"95\" cy=\"140\" r=\"2.5\" class=\"ink\"/><circle cx=\"130\" cy=\"140\" r=\"2.5\" class=\"ink\"/><circle cx=\"165\" cy=\"140\" r=\"2.5\" class=\"ink\"/><circle cx=\"200\" cy=\"140\" r=\"2.5\" class=\"ink\"/><circle cx=\"235\" cy=\"140\" r=\"2.5\" class=\"ink\"/><circle cx=\"125\" cy=\"40\" r=\"4\" class=\"dot\"/><line x1=\"122\" y1=\"28\" x2=\"100\" y2=\"28\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"112\" y=\"20\" text-anchor=\"middle\" class=\"to\">drift ≈ 1 mm/s</text><text x=\"185\" y=\"60\" text-anchor=\"middle\" class=\"ts\">about 2 m to the bulb</text><text x=\"145\" y=\"163\" text-anchor=\"middle\" class=\"ts\">Yet the bulb lights at once. Why?</text></svg>",
      "cap": "The electrons drift slowly, yet the bulb lights at once"
    },
    {
      "type": "whatif",
      "q": "A copper wire carries a steady current. Along one short part it is thinner, with half the cross-sectional area. In that part, what happens to the current, the current density, the drift speed and the electric field?",
      "hint": "In a steady current, can charge pile up at the place where the wire narrows? Then use $J = I/A$, $J = nev_d$ and $J = \\sigma E$.",
      "answer": "The current is the same, because charge cannot pile up in a steady state. The current density $J = I/A$ doubles. The drift speed $v_d = J/(ne)$ doubles, since $n$ is the same for copper. The field $E = J/\\sigma$ also doubles, so the thin part has twice the voltage drop per metre and heats up more.",
      "fig": "<svg viewBox=\"0 0 290 140\"><polygon points=\"20,50 110,50 110,60 180,60 180,50 270,50 270,90 180,90 180,80 110,80 110,90 20,90\" class=\"fs\"/><path d=\"M20 50 H110 V60 H180 V50 H270 M20 90 H110 V80 H180 V90 H270\" class=\"k1\"/><line x1=\"25\" y1=\"35\" x2=\"85\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"55\" y=\"27\" text-anchor=\"middle\" class=\"tn\">I</text><line x1=\"200\" y1=\"35\" x2=\"260\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"230\" y=\"27\" text-anchor=\"middle\" class=\"tn\">I</text><text x=\"65\" y=\"108\" text-anchor=\"middle\" class=\"ts\">area A</text><text x=\"145\" y=\"108\" text-anchor=\"middle\" class=\"ts\">area A/2</text><text x=\"225\" y=\"108\" text-anchor=\"middle\" class=\"ts\">area A</text><text x=\"145\" y=\"130\" text-anchor=\"middle\" class=\"to\">In the thin part: J, drift speed, E?</text></svg>",
      "cap": "One current, two cross-sections"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"$R = V/I$, so if I double the voltage across a wire, its resistance doubles.\" Where is the flaw?",
      "hint": "What does the resistance of a wire actually depend on? What happens to the current when the voltage doubles?",
      "answer": "Resistance depends on the material, the length, the area and the temperature: $R = \\rho l/A$. For an ohmic wire at a fixed temperature, doubling $V$ doubles $I$, so $V/I$ stays the same. The formula $R = V/I$ is a way to measure $R$, not a rule for what $R$ depends on. (If the wire heats up a lot, $R$ changes because of the temperature, not because of $V$ itself.)"
    },
    {
      "type": "predict",
      "q": "A $60$ W and a $100$ W bulb, both rated for $220$ V, are joined in series across a $220$ V supply. Predict which one glows brighter.",
      "hint": "Use the rating to find each bulb's resistance. In series, which quantity is the same for both bulbs, and which power formula uses it?",
      "answer": "From $R = V^2/P$, the $60$ W bulb has about $807\\,\\Omega$ and the $100$ W bulb $484\\,\\Omega$. In series they carry the same current, so $P = I^2R$ is larger for the larger resistance: the $60$ W bulb glows brighter. Taking the resistances as fixed, $I \\approx 0.17$ A and the bulbs give about $23$ W and $14$ W, both dimmer than in normal use.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"40\" y1=\"40\" x2=\"97\" y2=\"40\" class=\"k1\"/><circle cx=\"110\" cy=\"40\" r=\"13\" class=\"fw\"/><circle cx=\"110\" cy=\"40\" r=\"13\" class=\"k1\"/><line x1=\"100.9\" y1=\"30.9\" x2=\"119.1\" y2=\"49.1\" class=\"k1\"/><line x1=\"100.9\" y1=\"49.1\" x2=\"119.1\" y2=\"30.9\" class=\"k1\"/><line x1=\"123\" y1=\"40\" x2=\"167\" y2=\"40\" class=\"k1\"/><circle cx=\"180\" cy=\"40\" r=\"13\" class=\"fw\"/><circle cx=\"180\" cy=\"40\" r=\"13\" class=\"k1\"/><line x1=\"170.9\" y1=\"30.9\" x2=\"189.1\" y2=\"49.1\" class=\"k1\"/><line x1=\"170.9\" y1=\"49.1\" x2=\"189.1\" y2=\"30.9\" class=\"k1\"/><line x1=\"193\" y1=\"40\" x2=\"250\" y2=\"40\" class=\"k1\"/><line x1=\"40\" y1=\"40\" x2=\"40\" y2=\"120\" class=\"k1\"/><line x1=\"250\" y1=\"40\" x2=\"250\" y2=\"120\" class=\"k1\"/><line x1=\"40\" y1=\"120\" x2=\"132\" y2=\"120\" class=\"k1\"/><circle cx=\"145\" cy=\"120\" r=\"12\" class=\"fw\"/><circle cx=\"145\" cy=\"120\" r=\"12\" class=\"k1\"/><text x=\"145\" y=\"125\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"157\" y1=\"120\" x2=\"250\" y2=\"120\" class=\"k1\"/><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"tn\">60 W</text><text x=\"180\" y=\"18\" text-anchor=\"middle\" class=\"tn\">100 W</text><text x=\"145\" y=\"72\" text-anchor=\"middle\" class=\"ts\">both rated 220 V</text><text x=\"145\" y=\"95\" text-anchor=\"middle\" class=\"to\">same current in both</text><text x=\"145\" y=\"147\" text-anchor=\"middle\" class=\"ts\">220 V supply</text></svg>",
      "cap": "Two bulbs in series on a 220 V supply"
    },
    {
      "type": "compare",
      "q": "When heated, the resistivity of copper rises but the resistivity of silicon, a semiconductor, falls. Compare the reasons.",
      "hint": "Use $\\rho = \\dfrac{m}{ne^2\\tau}$. When the temperature rises, which of $n$ and $\\tau$ changes a lot in a metal, and which in a semiconductor?",
      "answer": "In both, the ions vibrate more when hot, so collisions are more frequent and $\\tau$ falls, which raises $\\rho$. In a metal $n$ hardly changes, so this is the whole story and $\\rho$ rises. In a semiconductor, heat frees many more charge carriers, so $n$ rises very steeply, much more than $\\tau$ falls, and $\\rho$ falls overall.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"25\" y1=\"115\" x2=\"128\" y2=\"115\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"25\" y1=\"115\" x2=\"25\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M25 95 L120 48\" class=\"k\"/><text x=\"33\" y=\"24\" text-anchor=\"start\" class=\"tn\">ρ</text><text x=\"126\" y=\"130\" text-anchor=\"middle\" class=\"tn\">T</text><line x1=\"165\" y1=\"115\" x2=\"270\" y2=\"115\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"165\" y1=\"115\" x2=\"165\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M170 30 C190 80 220 105 265 108\" class=\"k\"/><text x=\"173\" y=\"24\" text-anchor=\"start\" class=\"tn\">ρ</text><text x=\"268\" y=\"130\" text-anchor=\"middle\" class=\"tn\">T</text><text x=\"75\" y=\"145\" text-anchor=\"middle\" class=\"ts\">copper (a metal)</text><text x=\"215\" y=\"145\" text-anchor=\"middle\" class=\"ts\">silicon</text></svg>",
      "cap": "Heated copper: ρ rises. Heated silicon: ρ falls. Use ρ = m/(ne²τ)."
    },
    {
      "type": "real",
      "q": "Why is electric power sent over long distances at very high voltages, hundreds of kilovolts?",
      "hint": "For a fixed power $P = VI$, how does the current depend on the voltage? How does the heat lost in the line depend on the current?",
      "answer": "For a fixed power, $I = P/V$, so a higher voltage means a smaller current. The heat lost in the line is $I^2R = \\dfrac{P^2R}{V^2}$. Raising the voltage $10$ times cuts the current $10$ times and the line loss $100$ times. Transformers step the voltage up before sending and down again before use.",
      "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tn\">The same power P is sent along the line</text><rect x=\"5\" y=\"40\" width=\"72\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"41\" y=\"61\" text-anchor=\"middle\" class=\"tn\">step up</text><text x=\"41\" y=\"80\" text-anchor=\"middle\" class=\"ts\">V high</text><line x1=\"77\" y1=\"65\" x2=\"120\" y2=\"65\" class=\"k1\"/><path d=\"M120 65 L124.2 59 L132.5 71 L140.8 59 L149.2 71 L157.5 59 L165.8 71 L170 65\" class=\"k1\"/><line x1=\"170\" y1=\"65\" x2=\"213\" y2=\"65\" class=\"k1\"/><rect x=\"213\" y=\"40\" width=\"72\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"249\" y=\"61\" text-anchor=\"middle\" class=\"tn\">step down</text><text x=\"249\" y=\"80\" text-anchor=\"middle\" class=\"ts\">to homes</text><text x=\"145\" y=\"52\" text-anchor=\"middle\" class=\"ts\">line R</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"to\">Why step the voltage up first?</text></svg>",
      "cap": "The power is sent at high voltage and stepped down near the homes"
    },
    {
      "type": "real",
      "q": "When a car's starter motor is switched on, the headlights dim for a moment. Why?",
      "hint": "The starter motor draws a very large current from the battery. What happens to the voltage lost inside the battery?",
      "answer": "The terminal voltage is $V = \\varepsilon - Ir$. The starter motor draws a very large current, so the lost voltage $Ir$ inside the battery becomes large even though $r$ is small. The terminal voltage falls, and the headlights, connected across the same terminals, get less voltage and dim until the motor stops.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"20\" y=\"50\" width=\"70\" height=\"82\" class=\"m d\"/><line x1=\"55\" y1=\"40\" x2=\"55\" y2=\"70\" class=\"k1\"/><line x1=\"43\" y1=\"70\" x2=\"67\" y2=\"70\" class=\"k1\"/><line x1=\"49\" y1=\"77\" x2=\"61\" y2=\"77\" class=\"k w3\"/><line x1=\"55\" y1=\"77\" x2=\"55\" y2=\"95\" class=\"k1\"/><path d=\"M55 95 L49 97.5 L61 102.5 L49 107.5 L61 112.5 L49 117.5 L61 122.5 L55 125\" class=\"k1\"/><line x1=\"55\" y1=\"125\" x2=\"55\" y2=\"140\" class=\"k1\"/><text x=\"72\" y=\"74\" text-anchor=\"start\" class=\"tn\">ε</text><text x=\"66\" y=\"114\" text-anchor=\"start\" class=\"tn\">r</text><line x1=\"55\" y1=\"40\" x2=\"230\" y2=\"40\" class=\"k1\"/><line x1=\"55\" y1=\"140\" x2=\"230\" y2=\"140\" class=\"k1\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"77\" class=\"k1\"/><circle cx=\"150\" cy=\"90\" r=\"13\" class=\"fw\"/><circle cx=\"150\" cy=\"90\" r=\"13\" class=\"k1\"/><line x1=\"140.9\" y1=\"80.9\" x2=\"159.1\" y2=\"99.1\" class=\"k1\"/><line x1=\"140.9\" y1=\"99.1\" x2=\"159.1\" y2=\"80.9\" class=\"k1\"/><line x1=\"150\" y1=\"103\" x2=\"150\" y2=\"140\" class=\"k1\"/><line x1=\"230\" y1=\"40\" x2=\"230\" y2=\"74\" class=\"k1\"/><circle cx=\"230\" cy=\"90\" r=\"16\" class=\"fo\"/><circle cx=\"230\" cy=\"90\" r=\"16\" class=\"k1\"/><text x=\"230\" y=\"95\" text-anchor=\"middle\" class=\"tn\">M</text><line x1=\"230\" y1=\"106\" x2=\"230\" y2=\"140\" class=\"k1\"/><line x1=\"170\" y1=\"28\" x2=\"214\" y2=\"28\" class=\"a w3\" marker-end=\"url(#ao)\"/><text x=\"192\" y=\"18\" text-anchor=\"middle\" class=\"to\">very large I</text><text x=\"55\" y=\"160\" text-anchor=\"middle\" class=\"ts\">battery</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"ts\">headlights</text><text x=\"235\" y=\"160\" text-anchor=\"middle\" class=\"ts\">starter motor</text></svg>",
      "cap": "Headlights and starter motor share the battery terminals"
    },
    {
      "type": "why",
      "q": "Kirchhoff's loop rule says the voltage changes round any closed loop add up to zero. Why must this be true?",
      "hint": "Start at a point, walk round the loop and come back to the same point. Can a single point have two different potentials?",
      "answer": "Each point in a circuit has one value of potential. If you go round a loop and return to the start, you are back at the same potential, so the rises and drops must cancel. In energy terms: the energy the cells give each coulomb is exactly the energy it gives up in the resistors, so the loop rule is conservation of energy (the junction rule is conservation of charge)."
    }
  ],
  "worked": [
    {
      "title": "Two cells in parallel feeding a resistor",
      "level": "Board 3 marks · JEE Main",
      "q": "A cell of emf $12$ V and internal resistance $2\\,\\Omega$, and a cell of emf $6$ V and internal resistance $2\\,\\Omega$, are joined in parallel (positive to positive) across a $4\\,\\Omega$ resistor. Find the current through each cell and through the resistor.",
      "hard": "The cells push against each other, and most students assume both cells must be giving out current. One of them is not.",
      "steps": [
        {
          "move": "Picture",
          "think": "Three branches between the same two nodes: cell 1 with $2\\,\\Omega$, cell 2 with $2\\,\\Omega$, and the $4\\,\\Omega$ resistor. I guess both cells push current up through themselves and it all comes down through the resistor.",
          "write": "Currents $I_1$, $I_2$ up through the cells; $I_1 + I_2$ through $4\\,\\Omega$ (junction rule).",
          "fig": "<svg viewBox=\"0 0 300 155\"><line x1=\"65\" y1=\"30\" x2=\"265\" y2=\"30\" class=\"k1\"/><line x1=\"65\" y1=\"140\" x2=\"265\" y2=\"140\" class=\"k1\"/><line x1=\"65\" y1=\"30\" x2=\"65\" y2=\"62\" class=\"k1\"/><line x1=\"53\" y1=\"62\" x2=\"77\" y2=\"62\" class=\"k1\"/><line x1=\"59\" y1=\"69\" x2=\"71\" y2=\"69\" class=\"k w3\"/><line x1=\"65\" y1=\"69\" x2=\"65\" y2=\"90\" class=\"k1\"/><path d=\"M65 90 L59 92.9 L71 98.8 L59 104.6 L71 110.4 L59 116.3 L71 122.1 L65 125\" class=\"k1\"/><line x1=\"65\" y1=\"125\" x2=\"65\" y2=\"140\" class=\"k1\"/><text x=\"81\" y=\"60\" text-anchor=\"start\" class=\"tn\">12 V</text><text x=\"77\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"165\" y1=\"30\" x2=\"165\" y2=\"62\" class=\"k1\"/><line x1=\"153\" y1=\"62\" x2=\"177\" y2=\"62\" class=\"k1\"/><line x1=\"159\" y1=\"69\" x2=\"171\" y2=\"69\" class=\"k w3\"/><line x1=\"165\" y1=\"69\" x2=\"165\" y2=\"90\" class=\"k1\"/><path d=\"M165 90 L159 92.9 L171 98.8 L159 104.6 L171 110.4 L159 116.3 L171 122.1 L165 125\" class=\"k1\"/><line x1=\"165\" y1=\"125\" x2=\"165\" y2=\"140\" class=\"k1\"/><text x=\"181\" y=\"60\" text-anchor=\"start\" class=\"tn\">6 V</text><text x=\"177\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"265\" y1=\"30\" x2=\"265\" y2=\"60\" class=\"k1\"/><path d=\"M265 60 L259 64.2 L271 72.5 L259 80.8 L271 89.2 L259 97.5 L271 105.8 L265 110\" class=\"k1\"/><line x1=\"265\" y1=\"110\" x2=\"265\" y2=\"140\" class=\"k1\"/><text x=\"277\" y=\"90\" text-anchor=\"start\" class=\"ts\">4 Ω</text><circle cx=\"165\" cy=\"30\" r=\"3.5\" class=\"ink\"/><circle cx=\"165\" cy=\"140\" r=\"3.5\" class=\"ink\"/><line x1=\"43\" y1=\"122\" x2=\"43\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"37\" y=\"106\" text-anchor=\"end\" class=\"to\">I₁</text><line x1=\"143\" y1=\"122\" x2=\"143\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"137\" y=\"106\" text-anchor=\"end\" class=\"to\">I₂</text><line x1=\"243\" y1=\"68\" x2=\"243\" y2=\"108\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"237\" y=\"92\" text-anchor=\"end\" class=\"to\">I₁ + I₂</text></svg>",
          "cap": "Guess: both cells push current up; it all comes down through 4 Ω"
        },
        {
          "move": "Plan",
          "think": "Two unknowns, so two loop equations. Loop A: cell 1 and the resistor. Loop B: cell 2 and the resistor. Going along the current through a resistor is a drop.",
          "write": "A: $12 - 2I_1 - 4(I_1 + I_2) = 0$. B: $6 - 2I_2 - 4(I_1 + I_2) = 0$.",
          "fig": "<svg viewBox=\"0 0 300 172\"><line x1=\"65\" y1=\"30\" x2=\"265\" y2=\"30\" class=\"k1\"/><line x1=\"65\" y1=\"140\" x2=\"265\" y2=\"140\" class=\"k1\"/><line x1=\"65\" y1=\"30\" x2=\"65\" y2=\"62\" class=\"k1\"/><line x1=\"53\" y1=\"62\" x2=\"77\" y2=\"62\" class=\"k1\"/><line x1=\"59\" y1=\"69\" x2=\"71\" y2=\"69\" class=\"k w3\"/><line x1=\"65\" y1=\"69\" x2=\"65\" y2=\"90\" class=\"k1\"/><path d=\"M65 90 L59 92.9 L71 98.8 L59 104.6 L71 110.4 L59 116.3 L71 122.1 L65 125\" class=\"k1\"/><line x1=\"65\" y1=\"125\" x2=\"65\" y2=\"140\" class=\"k1\"/><text x=\"81\" y=\"60\" text-anchor=\"start\" class=\"tn\">12 V</text><text x=\"77\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"165\" y1=\"30\" x2=\"165\" y2=\"62\" class=\"k1\"/><line x1=\"153\" y1=\"62\" x2=\"177\" y2=\"62\" class=\"k1\"/><line x1=\"159\" y1=\"69\" x2=\"171\" y2=\"69\" class=\"k w3\"/><line x1=\"165\" y1=\"69\" x2=\"165\" y2=\"90\" class=\"k1\"/><path d=\"M165 90 L159 92.9 L171 98.8 L159 104.6 L171 110.4 L159 116.3 L171 122.1 L165 125\" class=\"k1\"/><line x1=\"165\" y1=\"125\" x2=\"165\" y2=\"140\" class=\"k1\"/><text x=\"181\" y=\"60\" text-anchor=\"start\" class=\"tn\">6 V</text><text x=\"177\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"265\" y1=\"30\" x2=\"265\" y2=\"60\" class=\"k1\"/><path d=\"M265 60 L259 64.2 L271 72.5 L259 80.8 L271 89.2 L259 97.5 L271 105.8 L265 110\" class=\"k1\"/><line x1=\"265\" y1=\"110\" x2=\"265\" y2=\"140\" class=\"k1\"/><text x=\"277\" y=\"90\" text-anchor=\"start\" class=\"ts\">4 Ω</text><circle cx=\"165\" cy=\"30\" r=\"3.5\" class=\"ink\"/><circle cx=\"165\" cy=\"140\" r=\"3.5\" class=\"ink\"/><path d=\"M47 38 H257 V132 H47 Z\" class=\"a d\"/><line x1=\"110\" y1=\"38\" x2=\"140\" y2=\"38\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"80\" text-anchor=\"middle\" class=\"to\">loop A</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"to\">A: 12 − 2I₁ − 4(I₁ + I₂) = 0</text></svg>",
          "cap": "Loop A: cell 1 and the 4 Ω resistor (loop B is the same with cell 2)"
        },
        {
          "move": "Do",
          "think": "Tidy them up and solve.",
          "write": "$6I_1 + 4I_2 = 12$ and $4I_1 + 6I_2 = 6$, giving $I_1 = 2.4$ A, $I_2 = -0.6$ A"
        },
        {
          "move": "Reason",
          "think": "The minus sign is not a mistake. It means $0.6$ A flows the other way through the $6$ V cell: in at its positive terminal. The stronger cell is charging the weaker one while also driving the resistor.",
          "write": "Cell 2 is being charged by $0.6$ A. Resistor: $2.4 - 0.6 = 1.8$ A.",
          "fig": "<svg viewBox=\"0 0 300 172\"><line x1=\"65\" y1=\"30\" x2=\"265\" y2=\"30\" class=\"k1\"/><line x1=\"65\" y1=\"140\" x2=\"265\" y2=\"140\" class=\"k1\"/><line x1=\"65\" y1=\"30\" x2=\"65\" y2=\"62\" class=\"k1\"/><line x1=\"53\" y1=\"62\" x2=\"77\" y2=\"62\" class=\"k1\"/><line x1=\"59\" y1=\"69\" x2=\"71\" y2=\"69\" class=\"k w3\"/><line x1=\"65\" y1=\"69\" x2=\"65\" y2=\"90\" class=\"k1\"/><path d=\"M65 90 L59 92.9 L71 98.8 L59 104.6 L71 110.4 L59 116.3 L71 122.1 L65 125\" class=\"k1\"/><line x1=\"65\" y1=\"125\" x2=\"65\" y2=\"140\" class=\"k1\"/><text x=\"81\" y=\"60\" text-anchor=\"start\" class=\"tn\">12 V</text><text x=\"77\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"165\" y1=\"30\" x2=\"165\" y2=\"62\" class=\"k1\"/><line x1=\"153\" y1=\"62\" x2=\"177\" y2=\"62\" class=\"k1\"/><line x1=\"159\" y1=\"69\" x2=\"171\" y2=\"69\" class=\"k w3\"/><line x1=\"165\" y1=\"69\" x2=\"165\" y2=\"90\" class=\"k1\"/><path d=\"M165 90 L159 92.9 L171 98.8 L159 104.6 L171 110.4 L159 116.3 L171 122.1 L165 125\" class=\"k1\"/><line x1=\"165\" y1=\"125\" x2=\"165\" y2=\"140\" class=\"k1\"/><text x=\"181\" y=\"60\" text-anchor=\"start\" class=\"tn\">6 V</text><text x=\"177\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"265\" y1=\"30\" x2=\"265\" y2=\"60\" class=\"k1\"/><path d=\"M265 60 L259 64.2 L271 72.5 L259 80.8 L271 89.2 L259 97.5 L271 105.8 L265 110\" class=\"k1\"/><line x1=\"265\" y1=\"110\" x2=\"265\" y2=\"140\" class=\"k1\"/><text x=\"277\" y=\"90\" text-anchor=\"start\" class=\"ts\">4 Ω</text><circle cx=\"165\" cy=\"30\" r=\"3.5\" class=\"ink\"/><circle cx=\"165\" cy=\"140\" r=\"3.5\" class=\"ink\"/><line x1=\"43\" y1=\"122\" x2=\"43\" y2=\"84\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"37\" y=\"106\" text-anchor=\"end\" class=\"tg\">2.4 A</text><line x1=\"143\" y1=\"84\" x2=\"143\" y2=\"122\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"137\" y=\"106\" text-anchor=\"end\" class=\"tr\">0.6 A</text><line x1=\"243\" y1=\"68\" x2=\"243\" y2=\"108\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"237\" y=\"92\" text-anchor=\"end\" class=\"tg\">1.8 A</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" class=\"tr\">6 V cell: current goes in at its + end</text></svg>",
          "cap": "The answer: the 6 V cell is being charged"
        },
        {
          "move": "Check",
          "think": "Check with the parallel-cells formula: $\\varepsilon_{eq} = \\dfrac{\\varepsilon_1r_2 + \\varepsilon_2r_1}{r_1 + r_2} = \\dfrac{24 + 12}{4} = 9$ V and $r_{eq} = 1\\,\\Omega$. Also check the power: cell 1 gives $12 \\times 2.4 = 28.8$ W, cell 2 takes $6 \\times 0.6 = 3.6$ W, and the heat is $2.4^2 \\times 2 + 0.6^2 \\times 2 + 1.8^2 \\times 4 = 25.2$ W.",
          "write": "$I = \\dfrac{9}{4 + 1} = 1.8$ A ✓; $28.8 - 3.6 = 25.2$ W ✓"
        }
      ],
      "answer": "$2.4$ A flows out of the $12$ V cell, $0.6$ A flows backwards into the $6$ V cell (it is being charged), and $1.8$ A flows through the $4\\,\\Omega$ resistor. The voltage across the resistor is $7.2$ V.",
      "carry": "Guess every current direction and let the algebra correct you: a negative answer is information, not an error. Finish with a power balance or a second method.",
      "fig": "<svg viewBox=\"0 0 300 155\"><line x1=\"65\" y1=\"30\" x2=\"265\" y2=\"30\" class=\"k1\"/><line x1=\"65\" y1=\"140\" x2=\"265\" y2=\"140\" class=\"k1\"/><line x1=\"65\" y1=\"30\" x2=\"65\" y2=\"62\" class=\"k1\"/><line x1=\"53\" y1=\"62\" x2=\"77\" y2=\"62\" class=\"k1\"/><line x1=\"59\" y1=\"69\" x2=\"71\" y2=\"69\" class=\"k w3\"/><line x1=\"65\" y1=\"69\" x2=\"65\" y2=\"90\" class=\"k1\"/><path d=\"M65 90 L59 92.9 L71 98.8 L59 104.6 L71 110.4 L59 116.3 L71 122.1 L65 125\" class=\"k1\"/><line x1=\"65\" y1=\"125\" x2=\"65\" y2=\"140\" class=\"k1\"/><text x=\"81\" y=\"60\" text-anchor=\"start\" class=\"tn\">12 V</text><text x=\"77\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"165\" y1=\"30\" x2=\"165\" y2=\"62\" class=\"k1\"/><line x1=\"153\" y1=\"62\" x2=\"177\" y2=\"62\" class=\"k1\"/><line x1=\"159\" y1=\"69\" x2=\"171\" y2=\"69\" class=\"k w3\"/><line x1=\"165\" y1=\"69\" x2=\"165\" y2=\"90\" class=\"k1\"/><path d=\"M165 90 L159 92.9 L171 98.8 L159 104.6 L171 110.4 L159 116.3 L171 122.1 L165 125\" class=\"k1\"/><line x1=\"165\" y1=\"125\" x2=\"165\" y2=\"140\" class=\"k1\"/><text x=\"181\" y=\"60\" text-anchor=\"start\" class=\"tn\">6 V</text><text x=\"177\" y=\"112\" text-anchor=\"start\" class=\"ts\">2 Ω</text><line x1=\"265\" y1=\"30\" x2=\"265\" y2=\"60\" class=\"k1\"/><path d=\"M265 60 L259 64.2 L271 72.5 L259 80.8 L271 89.2 L259 97.5 L271 105.8 L265 110\" class=\"k1\"/><line x1=\"265\" y1=\"110\" x2=\"265\" y2=\"140\" class=\"k1\"/><text x=\"277\" y=\"90\" text-anchor=\"start\" class=\"ts\">4 Ω</text><circle cx=\"165\" cy=\"30\" r=\"3.5\" class=\"ink\"/><circle cx=\"165\" cy=\"140\" r=\"3.5\" class=\"ink\"/></svg>",
      "cap": "Two cells in parallel across a 4 Ω resistor"
    },
    {
      "title": "Drift velocity, current and resistivity",
      "level": "Board 5 marks (derivation)",
      "q": "Using the idea of drift velocity, show that the current in a conductor is $I = neAv_d$. Hence show that the resistivity of the material is $\\rho = \\dfrac{m}{ne^2\\tau}$, where $\\tau$ is the relaxation time.",
      "hard": "The electrons move very fast and randomly, so it is not obvious how a tiny steady drift can be found, or why the random motion does not count.",
      "steps": [
        {
          "move": "Picture",
          "think": "Free electrons dart about at high speed and keep colliding with the ions. With no field, their velocities point every way and average to zero. A field $E$ adds a small push opposite to $E$ between collisions.",
          "write": "Acceleration $a = -\\dfrac{eE}{m}$; after a collision, $\\vec v = \\vec v_i - \\dfrac{e\\vec E}{m}t$",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"110\" y1=\"18\" x2=\"190\" y2=\"18\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"198\" y=\"22\" text-anchor=\"start\" class=\"tn\">E</text><path d=\"M240 65 L215 40 L200 85 L170 55 L160 95 L130 50 L120 80 L90 45 L75 90 L55 60\" class=\"k1\"/><circle cx=\"215\" cy=\"40\" r=\"2.5\" class=\"ink\"/><circle cx=\"200\" cy=\"85\" r=\"2.5\" class=\"ink\"/><circle cx=\"170\" cy=\"55\" r=\"2.5\" class=\"ink\"/><circle cx=\"160\" cy=\"95\" r=\"2.5\" class=\"ink\"/><circle cx=\"130\" cy=\"50\" r=\"2.5\" class=\"ink\"/><circle cx=\"120\" cy=\"80\" r=\"2.5\" class=\"ink\"/><circle cx=\"90\" cy=\"45\" r=\"2.5\" class=\"ink\"/><circle cx=\"75\" cy=\"90\" r=\"2.5\" class=\"ink\"/><circle cx=\"240\" cy=\"65\" r=\"4.5\" class=\"dot\"/><circle cx=\"55\" cy=\"60\" r=\"4.5\" class=\"dot\"/><text x=\"248\" y=\"69\" text-anchor=\"start\" class=\"ts\">start</text><text x=\"47\" y=\"64\" text-anchor=\"end\" class=\"ts\">end</text><line x1=\"240\" y1=\"112\" x2=\"58\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"to\">net drift speed = eEτ/m</text></svg>",
          "cap": "Fast random motion with a slow drift against E"
        },
        {
          "move": "Reason",
          "think": "Average over all electrons. The random velocities $\\vec v_i$ average to zero, and the average time since the last collision is the relaxation time $\\tau$.",
          "write": "$\\vec v_d = -\\dfrac{e\\vec E}{m}\\tau$, so $v_d = \\dfrac{eE\\tau}{m}$"
        },
        {
          "move": "Do",
          "think": "Now count charge crossing an area $A$. In time $\\Delta t$, electrons within a distance $v_d\\Delta t$ cross it, that is, those in a volume $Av_d\\Delta t$.",
          "write": "Charge $= ne \\times Av_d\\Delta t$, so $I = \\dfrac{\\Delta Q}{\\Delta t} = neAv_d$",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"40\" y1=\"35\" x2=\"250\" y2=\"35\" class=\"m\"/><line x1=\"40\" y1=\"105\" x2=\"250\" y2=\"105\" class=\"m\"/><rect x=\"90\" y=\"35\" width=\"110\" height=\"70\" class=\"fo\"/><ellipse cx=\"200\" cy=\"70\" rx=\"12\" ry=\"35\" class=\"fo\"/><ellipse cx=\"200\" cy=\"70\" rx=\"12\" ry=\"35\" class=\"k1\"/><ellipse cx=\"90\" cy=\"70\" rx=\"12\" ry=\"35\" class=\"fn\"/><ellipse cx=\"90\" cy=\"70\" rx=\"12\" ry=\"35\" class=\"k\"/><circle cx=\"120\" cy=\"55\" r=\"3\" class=\"neg\"/><circle cx=\"150\" cy=\"80\" r=\"3\" class=\"neg\"/><circle cx=\"175\" cy=\"50\" r=\"3\" class=\"neg\"/><circle cx=\"135\" cy=\"92\" r=\"3\" class=\"neg\"/><circle cx=\"185\" cy=\"88\" r=\"3\" class=\"neg\"/><line x1=\"76\" y1=\"70\" x2=\"46\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"ts\">All electrons in here cross area A in time Δt</text><text x=\"90\" y=\"75\" text-anchor=\"middle\" class=\"tn\">A</text><path d=\"M102 118H200 M102 114v8 M200 114v8\" class=\"m\"/><text x=\"160\" y=\"134\" text-anchor=\"middle\" class=\"ts\">length = drift speed × Δt</text></svg>",
          "cap": "Electrons within one drift length of A cross it in time Δt"
        },
        {
          "move": "Do",
          "think": "Write the current density and put in $v_d$. It comes out proportional to $E$, which is Ohm's law in vector form, $J = \\sigma E = E/\\rho$.",
          "write": "$J = \\dfrac{I}{A} = nev_d = \\dfrac{ne^2\\tau}{m}E$, so $\\sigma = \\dfrac{ne^2\\tau}{m}$ and $\\rho = \\dfrac{m}{ne^2\\tau}$"
        },
        {
          "move": "Check",
          "think": "Does it make sense? More free electrons or longer times between collisions should conduct better, and they do. With copper's values ($n = 8.5 \\times 10^{28}$ m⁻³, $\\rho = 1.7 \\times 10^{-8}\\,\\Omega$ m), $\\tau = m/(ne^2\\rho)$ comes out about $2.5 \\times 10^{-14}$ s, a sensibly tiny time.",
          "write": "$\\tau = \\dfrac{9.1 \\times 10^{-31}}{8.5 \\times 10^{28} \\times (1.6 \\times 10^{-19})^2 \\times 1.7 \\times 10^{-8}} \\approx 2.5 \\times 10^{-14}$ s ✓"
        }
      ],
      "answer": "$v_d = \\dfrac{eE\\tau}{m}$, $I = neAv_d$, and $\\rho = \\dfrac{m}{ne^2\\tau}$. The resistivity depends on the material ($n$) and on the temperature (through $\\tau$), not on the length or thickness of the wire.",
      "carry": "To turn a microscopic picture into a formula, count how many carriers cross a surface in a short time: number per volume times the volume swept. The same counting gives flow rates everywhere in physics.",
      "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"20\" y=\"40\" width=\"260\" height=\"40\" class=\"fs\"/><rect x=\"20\" y=\"40\" width=\"260\" height=\"40\" class=\"k1\"/><line x1=\"110\" y1=\"25\" x2=\"190\" y2=\"25\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"198\" y=\"29\" text-anchor=\"start\" class=\"tn\">E</text><circle cx=\"80\" cy=\"60\" r=\"7\" class=\"neg\"/><text x=\"80\" y=\"64.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"70\" y1=\"60\" x2=\"50\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"160\" cy=\"60\" r=\"7\" class=\"neg\"/><text x=\"160\" y=\"64.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"150\" y1=\"60\" x2=\"130\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"240\" cy=\"60\" r=\"7\" class=\"neg\"/><text x=\"240\" y=\"64.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"230\" y1=\"60\" x2=\"210\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"98\" x2=\"190\" y2=\"98\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"198\" y=\"102\" text-anchor=\"start\" class=\"tn\">I</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"ts\">Electrons drift opposite to E</text></svg>",
      "cap": "A field E along the wire; the electrons drift the other way"
    },
    {
      "title": "How hot does the heating element get?",
      "level": "Board 3 marks · JEE Main",
      "q": "A heating element is connected to a $230$ V supply. When first switched on at a room temperature of $27\\,^\\circ$C it draws $4.6$ A. After some time the current settles at $4.0$ A. Find the steady temperature of the element, taking the average temperature coefficient of resistance over this range as $1.70 \\times 10^{-4}\\,^\\circ\\text{C}^{-1}$.",
      "hard": "The current changes, so it feels as if the current is the unknown. In fact the supply voltage is what stays fixed, and the resistance is what changes with temperature.",
      "steps": [
        {
          "move": "Read",
          "think": "The supply is fixed at $230$ V. The current falls because the element heats up and its resistance rises. So I need the resistance at the start and at the end.",
          "write": "Fixed: $V = 230$ V. Changing: $R$, because of $T$."
        },
        {
          "move": "Do",
          "think": "Resistance from $V/I$ at each moment.",
          "write": "$R_{27} = \\dfrac{230}{4.6} = 50\\,\\Omega$; $R_T = \\dfrac{230}{4.0} = 57.5\\,\\Omega$",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"15\" y=\"20\" width=\"125\" height=\"55\" rx=\"8\" class=\"fn\"/><text x=\"77.5\" y=\"41\" text-anchor=\"middle\" class=\"tn\">cold: 50 Ω</text><text x=\"77.5\" y=\"60\" text-anchor=\"middle\" class=\"ts\">230 ÷ 4.6</text><rect x=\"160\" y=\"20\" width=\"125\" height=\"55\" rx=\"8\" class=\"fo\"/><text x=\"222.5\" y=\"41\" text-anchor=\"middle\" class=\"tn\">hot: 57.5 Ω</text><text x=\"222.5\" y=\"60\" text-anchor=\"middle\" class=\"ts\">230 ÷ 4.0</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">Fixed V: smaller current means bigger R</text></svg>",
          "cap": "On a fixed voltage, a smaller current means a bigger resistance"
        },
        {
          "move": "Recall",
          "think": "The resistance rises in a straight line with temperature, measured from the reference resistance at $27\\,^\\circ$C.",
          "write": "$R_T = R_{27}[1 + \\alpha(T - 27)]$"
        },
        {
          "move": "Do",
          "think": "Solve for the rise in temperature. Note that $R_T/R_{27} = I_{27}/I_T = 1.15$, so the rise is $0.15/\\alpha$.",
          "write": "$T - 27 = \\dfrac{R_T - R_{27}}{R_{27}\\alpha} = \\dfrac{7.5}{50 \\times 1.70 \\times 10^{-4}} \\approx 882\\,^\\circ$C"
        },
        {
          "move": "Check",
          "think": "The answer is a rise of $882$ degrees, not the final temperature: add the room temperature. Around $900\\,^\\circ$C is red hot, which is right for a heating element. And a positive $\\alpha$ with a rising $R$ gives a rise in $T$, as it should.",
          "write": "$T \\approx 27 + 882 = 909\\,^\\circ$C ✓",
          "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"45\" y1=\"140\" x2=\"285\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"45\" y1=\"140\" x2=\"45\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"55\" y1=\"110\" x2=\"260\" y2=\"40\" class=\"k\"/><circle cx=\"55\" cy=\"110\" r=\"4.5\" class=\"dot\"/><circle cx=\"260\" cy=\"40\" r=\"4.5\" class=\"dot\"/><line x1=\"260\" y1=\"40\" x2=\"260\" y2=\"140\" class=\"m d\"/><line x1=\"55\" y1=\"110\" x2=\"55\" y2=\"140\" class=\"m d\"/><line x1=\"45\" y1=\"40\" x2=\"260\" y2=\"40\" class=\"m d\"/><line x1=\"45\" y1=\"110\" x2=\"55\" y2=\"110\" class=\"m d\"/><text x=\"55\" y=\"156\" text-anchor=\"middle\" class=\"ts\">27 °C</text><text x=\"260\" y=\"156\" text-anchor=\"middle\" class=\"tg\">909 °C</text><text x=\"40\" y=\"114\" text-anchor=\"end\" class=\"ts\">50</text><text x=\"40\" y=\"44\" text-anchor=\"end\" class=\"ts\">57.5</text><text x=\"52\" y=\"14\" text-anchor=\"start\" class=\"ts\">R (Ω)</text><text x=\"292\" y=\"136\" text-anchor=\"end\" class=\"tn\">T</text><text x=\"170\" y=\"122\" text-anchor=\"middle\" class=\"to\">R = R₂₇[1 + α(T − 27)]</text></svg>",
          "cap": "R rises in a straight line with temperature"
        }
      ],
      "answer": "The steady temperature is about $909\\,^\\circ$C (a rise of about $882\\,^\\circ$C above room temperature).",
      "carry": "On a fixed supply, current and resistance move in opposite directions: $R_2/R_1 = I_1/I_2$. Always decide what stays fixed before choosing a formula, and remember to add the starting temperature back.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"40\" y1=\"30\" x2=\"120\" y2=\"30\" class=\"k1\"/><path d=\"M120 30 L125 23 L135 37 L145 23 L155 37 L165 23 L175 37 L180 30\" class=\"a\"/><line x1=\"180\" y1=\"30\" x2=\"260\" y2=\"30\" class=\"k1\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"52\" class=\"k1\"/><circle cx=\"40\" cy=\"65\" r=\"13\" class=\"fw\"/><circle cx=\"40\" cy=\"65\" r=\"13\" class=\"k1\"/><text x=\"40\" y=\"70\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"40\" y1=\"78\" x2=\"40\" y2=\"100\" class=\"k1\"/><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"100\" class=\"k1\"/><line x1=\"40\" y1=\"100\" x2=\"260\" y2=\"100\" class=\"k1\"/><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"ts\">heating element</text><text x=\"62\" y=\"70\" text-anchor=\"start\" class=\"tn\">230 V</text><text x=\"150\" y=\"123\" text-anchor=\"middle\" class=\"tn\">cold (27 °C): 4.6 A    hot: 4.0 A</text></svg>",
      "cap": "A heating element on a fixed 230 V supply"
    }
  ],
  "stuck": [
    {
      "move": "Redraw with nodes",
      "how": "Shrink every plain wire to a single dot. Parts that looked tangled often turn out to be simply in parallel.",
      "eg": "A resistor whose two ends are joined by a plain wire sits between two points of the same node: it is shorted and carries no current.",
      "fig": "<svg viewBox=\"0 0 280 120\"><line x1=\"20\" y1=\"60\" x2=\"70\" y2=\"60\" class=\"k1\"/><line x1=\"210\" y1=\"60\" x2=\"260\" y2=\"60\" class=\"k1\"/><line x1=\"70\" y1=\"60\" x2=\"70\" y2=\"30\" class=\"k1\"/><line x1=\"70\" y1=\"30\" x2=\"110\" y2=\"30\" class=\"k1\"/><path d=\"M110 30 L115 24 L125 36 L135 24 L145 36 L155 24 L165 36 L170 30\" class=\"k1\"/><line x1=\"170\" y1=\"30\" x2=\"210\" y2=\"30\" class=\"k1\"/><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"60\" class=\"k1\"/><line x1=\"70\" y1=\"60\" x2=\"70\" y2=\"90\" class=\"k1\"/><line x1=\"70\" y1=\"90\" x2=\"210\" y2=\"90\" class=\"k1\"/><line x1=\"210\" y1=\"90\" x2=\"210\" y2=\"60\" class=\"k1\"/><circle cx=\"70\" cy=\"60\" r=\"3.5\" class=\"ink\"/><circle cx=\"210\" cy=\"60\" r=\"3.5\" class=\"ink\"/><text x=\"140\" y=\"16\" text-anchor=\"middle\" class=\"tn\">R</text><text x=\"140\" y=\"106\" text-anchor=\"middle\" class=\"ts\">plain wire</text><text x=\"140\" y=\"66\" text-anchor=\"middle\" class=\"to\">no current in R</text><text x=\"60\" y=\"52\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"220\" y=\"52\" text-anchor=\"start\" class=\"tn\">B</text></svg>",
      "cap": "R and a plain wire join the same two points: R is shorted"
    },
    {
      "move": "Look for balance or symmetry",
      "how": "Find points that must be at the same potential. A resistor between them carries no current and can be removed.",
      "eg": "Bridge arms $10$, $20$, $15$ and $30\\,\\Omega$: $10/20 = 15/30$, so drop the middle arm and combine $(10 + 20)$ in parallel with $(15 + 30)$ to get $18\\,\\Omega$.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"5\" y1=\"90\" x2=\"25\" y2=\"90\" class=\"k1\"/><line x1=\"25\" y1=\"90\" x2=\"100\" y2=\"35\" class=\"k1\"/><line x1=\"100\" y1=\"35\" x2=\"175\" y2=\"90\" class=\"k1\"/><line x1=\"25\" y1=\"90\" x2=\"100\" y2=\"145\" class=\"k1\"/><line x1=\"100\" y1=\"145\" x2=\"175\" y2=\"90\" class=\"k1\"/><line x1=\"175\" y1=\"90\" x2=\"186\" y2=\"90\" class=\"k1\"/><rect x=\"51.5\" y=\"57\" width=\"22\" height=\"11\" class=\"fn\" transform=\"rotate(-36.25 62.5 62.5)\"/><rect x=\"51.5\" y=\"57\" width=\"22\" height=\"11\" class=\"k1\" transform=\"rotate(-36.25 62.5 62.5)\"/><rect x=\"126.5\" y=\"57\" width=\"22\" height=\"11\" class=\"fn\" transform=\"rotate(36.25 137.5 62.5)\"/><rect x=\"126.5\" y=\"57\" width=\"22\" height=\"11\" class=\"k1\" transform=\"rotate(36.25 137.5 62.5)\"/><rect x=\"51.5\" y=\"112\" width=\"22\" height=\"11\" class=\"fn\" transform=\"rotate(36.25 62.5 117.5)\"/><rect x=\"51.5\" y=\"112\" width=\"22\" height=\"11\" class=\"k1\" transform=\"rotate(36.25 62.5 117.5)\"/><rect x=\"126.5\" y=\"112\" width=\"22\" height=\"11\" class=\"fn\" transform=\"rotate(-36.25 137.5 117.5)\"/><rect x=\"126.5\" y=\"112\" width=\"22\" height=\"11\" class=\"k1\" transform=\"rotate(-36.25 137.5 117.5)\"/><line x1=\"100\" y1=\"35\" x2=\"100\" y2=\"79\" class=\"k1\"/><line x1=\"100\" y1=\"101\" x2=\"100\" y2=\"145\" class=\"k1\"/><circle cx=\"100\" cy=\"90\" r=\"11\" class=\"fw\"/><circle cx=\"100\" cy=\"90\" r=\"11\" class=\"k1\"/><text x=\"100\" y=\"94.5\" text-anchor=\"middle\" class=\"tn\">G</text><circle cx=\"25\" cy=\"90\" r=\"3.5\" class=\"ink\"/><circle cx=\"175\" cy=\"90\" r=\"3.5\" class=\"ink\"/><circle cx=\"100\" cy=\"35\" r=\"3.5\" class=\"ink\"/><circle cx=\"100\" cy=\"145\" r=\"3.5\" class=\"ink\"/><text x=\"55\" y=\"55\" text-anchor=\"end\" class=\"tn\">10 Ω</text><text x=\"145\" y=\"55\" text-anchor=\"start\" class=\"tn\">20 Ω</text><text x=\"55\" y=\"135\" text-anchor=\"end\" class=\"tn\">15 Ω</text><text x=\"145\" y=\"135\" text-anchor=\"start\" class=\"tn\">30 Ω</text><text x=\"194\" y=\"52\" text-anchor=\"start\" class=\"tn\">10/20 = 15/30</text><text x=\"194\" y=\"70\" text-anchor=\"start\" class=\"ts\">balanced: no</text><text x=\"194\" y=\"84\" text-anchor=\"start\" class=\"ts\">current in G</text><text x=\"194\" y=\"120\" text-anchor=\"start\" class=\"ts\">(10+20) ∥ (15+30)</text><text x=\"194\" y=\"140\" text-anchor=\"start\" class=\"tg\">= 18 Ω</text></svg>",
      "cap": "Balanced bridge: drop the middle arm"
    },
    {
      "move": "Use conservation",
      "how": "Charge in equals charge out at a node, and energy given equals energy used round a loop. Each gives an equation for free.",
      "eg": "At a node with $3$ A coming in and $1$ A leaving along one branch, the other branch must carry $2$ A out.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"20\" y1=\"70\" x2=\"112\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"126\" y1=\"64\" x2=\"200\" y2=\"25\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"126\" y1=\"76\" x2=\"200\" y2=\"115\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"120\" cy=\"70\" r=\"3.5\" class=\"ink\"/><text x=\"60\" y=\"62\" text-anchor=\"middle\" class=\"tn\">3 A in</text><text x=\"206\" y=\"28\" text-anchor=\"start\" class=\"tn\">1 A out</text><text x=\"206\" y=\"122\" text-anchor=\"start\" class=\"tg\">? = 2 A out</text></svg>",
      "cap": "What comes in must go out"
    },
    {
      "move": "Guess, then let the sign decide",
      "how": "Do not wait to know the true directions. Mark any direction for each current, write the equations, and read the signs at the end.",
      "eg": "Two cells in parallel: a negative current in the weaker cell simply shows it is being charged.",
      "fig": "<svg viewBox=\"0 0 290 135\"><line x1=\"70\" y1=\"20\" x2=\"70\" y2=\"55\" class=\"k1\"/><line x1=\"58\" y1=\"55\" x2=\"82\" y2=\"55\" class=\"k1\"/><line x1=\"64\" y1=\"62\" x2=\"76\" y2=\"62\" class=\"k w3\"/><line x1=\"70\" y1=\"62\" x2=\"70\" y2=\"110\" class=\"k1\"/><line x1=\"50\" y1=\"100\" x2=\"50\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"44\" y=\"75\" text-anchor=\"end\" class=\"to\">I₂</text><text x=\"135\" y=\"58\" text-anchor=\"middle\" class=\"tn\">I₂ = −0.6 A</text><line x1=\"105\" y1=\"72\" x2=\"165\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"135\" y=\"92\" text-anchor=\"middle\" class=\"ts\">flip it</text><line x1=\"240\" y1=\"20\" x2=\"240\" y2=\"55\" class=\"k1\"/><line x1=\"228\" y1=\"55\" x2=\"252\" y2=\"55\" class=\"k1\"/><line x1=\"234\" y1=\"62\" x2=\"246\" y2=\"62\" class=\"k w3\"/><line x1=\"240\" y1=\"62\" x2=\"240\" y2=\"110\" class=\"k1\"/><line x1=\"220\" y1=\"40\" x2=\"220\" y2=\"100\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"214\" y=\"75\" text-anchor=\"end\" class=\"tg\">0.6 A</text><text x=\"256\" y=\"58\" text-anchor=\"start\" class=\"ts\">6 V</text><text x=\"60\" y=\"128\" text-anchor=\"middle\" class=\"ts\">my guess</text><text x=\"230\" y=\"128\" text-anchor=\"middle\" class=\"ts\">real direction</text></svg>",
      "cap": "A minus sign only means the current runs the other way"
    },
    {
      "move": "Try the extreme cases",
      "how": "Set a resistance to zero or to infinity. A correct answer must lie between the two limits.",
      "eg": "For a cell, $R = 0$ gives the short-circuit current $\\varepsilon/r$ and an open circuit gives $V = \\varepsilon$; any real terminal voltage is between $0$ and $\\varepsilon$.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"40\" y1=\"130\" x2=\"284\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"130\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"40\" x2=\"280\" y2=\"40\" class=\"m d\"/><text x=\"34\" y=\"44\" text-anchor=\"end\" class=\"tn\">ε</text><path d=\"M40 130 C70 70 140 48 280 43\" class=\"k\"/><circle cx=\"40\" cy=\"130\" r=\"4.5\" class=\"dot\"/><text x=\"46\" y=\"150\" text-anchor=\"start\" class=\"ts\">R = 0: V = 0, I = ε/r</text><text x=\"278\" y=\"30\" text-anchor=\"end\" class=\"ts\">R → ∞: V → ε</text><text x=\"292\" y=\"146\" text-anchor=\"end\" class=\"tn\">R</text><text x=\"48\" y=\"18\" text-anchor=\"start\" class=\"tn\">V</text></svg>",
      "cap": "Every real terminal voltage lies between 0 and ε"
    },
    {
      "move": "Work with ratios",
      "how": "If many quantities stay the same, write the new value over the old one. Most of the data cancels.",
      "eg": "A wire stretched to $3$ times its length: $R \\propto l^2$ at fixed volume, so $R$ becomes $9$ times, with no need for $\\rho$ or $A$.",
      "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"20\" y=\"40\" width=\"60\" height=\"30\" class=\"fs\"/><rect x=\"20\" y=\"40\" width=\"60\" height=\"30\" class=\"k1\"/><line x1=\"86\" y1=\"55\" x2=\"106\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"112\" y=\"46.5\" width=\"178\" height=\"17\" class=\"fs\"/><rect x=\"112\" y=\"46.5\" width=\"178\" height=\"17\" class=\"k1\"/><text x=\"50\" y=\"92\" text-anchor=\"middle\" class=\"tn\">l, A: R</text><text x=\"200\" y=\"92\" text-anchor=\"middle\" class=\"tn\">3l, A/3</text><text x=\"200\" y=\"116\" text-anchor=\"middle\" class=\"tg\">R × 3 × 3 = 9R</text></svg>",
      "cap": "Same volume: 3 times longer, one third the area, 9 times the resistance"
    }
  ],
  "checks": [
    "At every node, the total current in equals the total current out.",
    "The power given by the cells equals the power used in all the resistances, internal ones included.",
    "Series resistance is more than the largest resistor; parallel resistance is less than the smallest.",
    "Convert mm² to m² (1 mm² is $10^{-6}$ m²) before using $I = neAv_d$ or $R = \\rho l/A$."
  ],
  "life": {
    "examples": [
      {
        "title": "Potential drop along a wire",
        "q": "A bare aluminium power line of cross-section $300$ mm² carries a current of $400$ A. Find the potential difference between two points on it $5$ cm apart. ($\\rho = 2.7 \\times 10^{-8}\\,\\Omega$ m)",
        "life": "A bird can sit on a single bare overhead power line without harm, as long as it touches nothing else at the same time.",
        "solve": "The real thing says: the bird's two feet must be at almost the same potential. Prove it: $5$ cm of line has $R = \\dfrac{\\rho l}{A} = \\dfrac{2.7 \\times 10^{-8} \\times 0.05}{3 \\times 10^{-4}} = 4.5 \\times 10^{-6}\\,\\Omega$, so $V = IR = 400 \\times 4.5 \\times 10^{-6} = 1.8 \\times 10^{-3}$ V. With under $2$ mV across its body, almost no current goes through the bird. Touching another wire or the pole at the same time could put a large voltage across it.",
        "cap": "The feet are 5 cm apart on the same wire, so the voltage between them is tiny",
        "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"90\" x2=\"290\" y2=\"90\" class=\"k w3\"/><line x1=\"20\" y1=\"76\" x2=\"80\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"50\" y=\"68\" text-anchor=\"middle\" class=\"tn\">I = 400 A</text><polygon points=\"126,58 104,50 108,66\" class=\"fs\"/><polygon points=\"126,58 104,50 108,66\" class=\"k1\"/><ellipse cx=\"150\" cy=\"62\" rx=\"26\" ry=\"14\" class=\"fs\"/><ellipse cx=\"150\" cy=\"62\" rx=\"26\" ry=\"14\" class=\"k1\"/><circle cx=\"174\" cy=\"46\" r=\"9\" class=\"fs\"/><circle cx=\"174\" cy=\"46\" r=\"9\" class=\"k1\"/><polygon points=\"182,43 193,47 182,50\" class=\"ink\"/><circle cx=\"176\" cy=\"44\" r=\"1.5\" class=\"ink\"/><line x1=\"140\" y1=\"75\" x2=\"138\" y2=\"90\" class=\"k1\"/><line x1=\"160\" y1=\"75\" x2=\"162\" y2=\"90\" class=\"k1\"/><path d=\"M138 104H162 M138 100v8 M162 100v8\" class=\"m\"/><text x=\"150\" y=\"118\" text-anchor=\"middle\" class=\"tn\">5 cm</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"tg\">V across the feet ≈ 1.8 mV</text></svg>"
      },
      {
        "title": "Heat in series: P = I²R",
        "q": "A heater element of resistance $50\\,\\Omega$ is connected to a $230$ V supply through copper leads of total resistance $0.05\\,\\Omega$. Compare the heat produced each second in the element and in the leads.",
        "life": "The coil of an electric room heater glows red hot, while the cord that carries the same current to it only gets slightly warm.",
        "solve": "The real thing says: with the same current, the larger resistance gets almost all the heat. Prove it: the element and the leads are in series, so the current is the same, $I = \\dfrac{230}{50.05} \\approx 4.6$ A, and $P = I^2R$ is proportional to $R$: about $1056$ W in the element and only about $1.1$ W in the leads, a ratio of $1000 : 1$.",
        "cap": "Same current everywhere; the heat goes where the resistance is",
        "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"40\" y1=\"35\" x2=\"140\" y2=\"35\" class=\"k1\"/><path d=\"M140 35 L146.7 28 L160 42 L173.3 28 L186.7 42 L200 28 L213.3 42 L220 35\" class=\"a\"/><line x1=\"220\" y1=\"35\" x2=\"250\" y2=\"35\" class=\"k1\"/><line x1=\"250\" y1=\"35\" x2=\"250\" y2=\"115\" class=\"k1\"/><line x1=\"40\" y1=\"115\" x2=\"250\" y2=\"115\" class=\"k1\"/><line x1=\"40\" y1=\"35\" x2=\"40\" y2=\"62\" class=\"k1\"/><circle cx=\"40\" cy=\"75\" r=\"13\" class=\"fw\"/><circle cx=\"40\" cy=\"75\" r=\"13\" class=\"k1\"/><text x=\"40\" y=\"80\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"40\" y1=\"88\" x2=\"40\" y2=\"115\" class=\"k1\"/><text x=\"180\" y=\"18\" text-anchor=\"middle\" class=\"to\">element 50 Ω</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"tn\">same current I</text><text x=\"62\" y=\"80\" text-anchor=\"start\" class=\"ts\">230 V</text><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"ts\">copper leads: 0.05 Ω in all</text><text x=\"150\" y=\"157\" text-anchor=\"middle\" class=\"tg\">Heat ∝ R: 1000 : 1</text></svg>"
      },
      {
        "title": "Internal resistance of a cell",
        "q": "A cell of emf $1.5$ V lights a $3\\,\\Omega$ torch bulb. Find the current and the power in the bulb when the cell's internal resistance is (a) $0.5\\,\\Omega$ (a new cell) and (b) $3\\,\\Omega$ (an old cell).",
        "life": "A used torch cell can still show a voltage not far below $1.5$ V on a meter that draws almost no current, yet the torch glows dimly. One big reason: a cell's internal resistance rises as it is used up.",
        "solve": "The real thing says: what matters is the voltage while current flows. Prove it: $I = \\dfrac{\\varepsilon}{R + r}$. (a) $I = 1.5/3.5 \\approx 0.43$ A, terminal voltage $1.5 - 0.43 \\times 0.5 \\approx 1.29$ V, bulb power $I^2R \\approx 0.55$ W. (b) $I = 1.5/6 = 0.25$ A, terminal voltage $0.75$ V, bulb power $\\approx 0.19$ W, about a third. With no current drawn, $Ir = 0$, so a meter that draws almost no current reads nearly the full emf either way.",
        "cap": "Same emf and same 3 Ω bulb; only the internal resistance differs",
        "fig": "<svg viewBox=\"0 0 300 155\"><line x1=\"20\" y1=\"40\" x2=\"130\" y2=\"40\" class=\"k1\"/><line x1=\"20\" y1=\"110\" x2=\"130\" y2=\"110\" class=\"k1\"/><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"63\" class=\"k1\"/><circle cx=\"130\" cy=\"75\" r=\"12\" class=\"fw\"/><circle cx=\"130\" cy=\"75\" r=\"12\" class=\"k1\"/><line x1=\"121.6\" y1=\"66.6\" x2=\"138.4\" y2=\"83.4\" class=\"k1\"/><line x1=\"121.6\" y1=\"83.4\" x2=\"138.4\" y2=\"66.6\" class=\"k1\"/><line x1=\"130\" y1=\"87\" x2=\"130\" y2=\"110\" class=\"k1\"/><line x1=\"20\" y1=\"40\" x2=\"20\" y2=\"56\" class=\"k1\"/><line x1=\"8\" y1=\"56\" x2=\"32\" y2=\"56\" class=\"k1\"/><line x1=\"14\" y1=\"63\" x2=\"26\" y2=\"63\" class=\"k w3\"/><line x1=\"20\" y1=\"63\" x2=\"20\" y2=\"78\" class=\"k1\"/><path d=\"M20 78 L14 79.8 L26 83.5 L14 87.2 L26 90.8 L14 94.5 L26 98.2 L20 100\" class=\"k1\"/><line x1=\"20\" y1=\"100\" x2=\"20\" y2=\"110\" class=\"k1\"/><text x=\"36\" y=\"62\" text-anchor=\"start\" class=\"ts\">1.5 V</text><text x=\"32\" y=\"93\" text-anchor=\"start\" class=\"ts\">r = 0.5 Ω</text><line x1=\"138\" y1=\"61.1\" x2=\"142\" y2=\"54.2\" class=\"a\"/><line x1=\"143.9\" y1=\"67\" x2=\"150.8\" y2=\"63\" class=\"a\"/><line x1=\"146\" y1=\"75\" x2=\"154\" y2=\"75\" class=\"a\"/><line x1=\"143.9\" y1=\"83\" x2=\"150.8\" y2=\"87\" class=\"a\"/><line x1=\"138\" y1=\"88.9\" x2=\"142\" y2=\"95.8\" class=\"a\"/><line x1=\"178\" y1=\"40\" x2=\"275\" y2=\"40\" class=\"k1\"/><line x1=\"178\" y1=\"110\" x2=\"275\" y2=\"110\" class=\"k1\"/><line x1=\"275\" y1=\"40\" x2=\"275\" y2=\"63\" class=\"k1\"/><circle cx=\"275\" cy=\"75\" r=\"12\" class=\"fw\"/><circle cx=\"275\" cy=\"75\" r=\"12\" class=\"k1\"/><line x1=\"266.6\" y1=\"66.6\" x2=\"283.4\" y2=\"83.4\" class=\"k1\"/><line x1=\"266.6\" y1=\"83.4\" x2=\"283.4\" y2=\"66.6\" class=\"k1\"/><line x1=\"275\" y1=\"87\" x2=\"275\" y2=\"110\" class=\"k1\"/><line x1=\"178\" y1=\"40\" x2=\"178\" y2=\"56\" class=\"k1\"/><line x1=\"166\" y1=\"56\" x2=\"190\" y2=\"56\" class=\"k1\"/><line x1=\"172\" y1=\"63\" x2=\"184\" y2=\"63\" class=\"k w3\"/><line x1=\"178\" y1=\"63\" x2=\"178\" y2=\"78\" class=\"k1\"/><path d=\"M178 78 L172 79.8 L184 83.5 L172 87.2 L184 90.8 L172 94.5 L184 98.2 L178 100\" class=\"k1\"/><line x1=\"178\" y1=\"100\" x2=\"178\" y2=\"110\" class=\"k1\"/><text x=\"194\" y=\"62\" text-anchor=\"start\" class=\"ts\">1.5 V</text><text x=\"190\" y=\"93\" text-anchor=\"start\" class=\"ts\">r = 3 Ω</text><text x=\"75\" y=\"24\" text-anchor=\"middle\" class=\"ts\">new cell</text><text x=\"226\" y=\"24\" text-anchor=\"middle\" class=\"ts\">old cell</text><text x=\"75\" y=\"130\" text-anchor=\"middle\" class=\"tn\">I = 0.43 A</text><text x=\"75\" y=\"147\" text-anchor=\"middle\" class=\"tg\">bulb: 0.55 W</text><text x=\"226\" y=\"130\" text-anchor=\"middle\" class=\"tn\">I = 0.25 A</text><text x=\"226\" y=\"147\" text-anchor=\"middle\" class=\"tr\">bulb: 0.19 W</text></svg>"
      }
    ]
  }
};
