/* Physics Studio (Class 12), Chapter 7 Alternating Current: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Convention as in the lesson: v = V_0 sin(wt), i = I_0 sin(wt - phi), phi > 0 inductive (current lags). */
window.TK = {
  "studio": "physics",
  "id": "ch7",
  "model": {
    "name": "Phasors first, numbers second",
    "idea": "In an AC circuit every voltage and current goes up and down at the same frequency, so only two things matter: how big each one is, and how far ahead or behind it is. Find the reactances, draw the phasors, add the voltages as arrows, and only then work out the current, the power or the resonance.",
    "steps": [
      {
        "k": "Peak or rms?",
        "ask": "Is each number given a peak value or an rms value?",
        "tip": "Meter readings and ratings such as 230 V are rms. $V_0 = \\sqrt2\\,V_{rms}$. Use the same kind on both sides of every equation."
      },
      {
        "k": "Find the reactances",
        "ask": "What are $X_L = \\omega L$ and $X_C = \\dfrac{1}{\\omega C}$ at this frequency?",
        "tip": "Use $\\omega = 2\\pi f$, not $f$. An inductor resists high frequencies; a capacitor resists low frequencies."
      },
      {
        "k": "Draw the phasors",
        "ask": "Which voltage is in step with the current, which leads it and which lags it?",
        "tip": "In a series circuit the current is common, so draw it along the x-axis. $V_R$ along it, $V_L$ straight up ($90^\\circ$ ahead), $V_C$ straight down ($90^\\circ$ behind)."
      },
      {
        "k": "Impedance and phase",
        "ask": "Is the circuit inductive, capacitive, or at resonance?",
        "tip": "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$ and $\\tan\\phi = \\dfrac{X_L - X_C}{R}$. $X_L \\gt X_C$: current lags. $X_L \\lt X_C$: current leads. Equal: resonance."
      },
      {
        "k": "Power",
        "ask": "Which part of the circuit actually takes energy and keeps it?",
        "tip": "Only the resistance. $P = V_{rms}I_{rms}\\cos\\phi = I_{rms}^2R$. Ideal L and C store energy and give it back each cycle."
      },
      {
        "k": "Check it",
        "ask": "Do the voltages add as arrows, and is the power factor between 0 and 1?",
        "tip": "The readings across R, L and C can add to more than the supply. Check $V^2 = V_R^2 + (V_L - V_C)^2$ instead."
      }
    ],
    "cues": [
      [
        "resonance, or the current is maximum",
        "$X_L = X_C$, $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $Z = R$, power factor 1"
      ],
      [
        "voltmeter readings across R, L and C",
        "add them as phasors: $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$, never as plain numbers"
      ],
      [
        "power factor, or wattless current",
        "$\\cos\\phi = R/Z$; a pure L or C takes no average power"
      ],
      [
        "step-up or step-down transformer",
        "$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$, and for an ideal transformer $V_pI_p = V_sI_s$"
      ],
      [
        "a bulb in series with a coil or a capacitor, and something is changed",
        "find what happens to $X_L$ or $X_C$ first, then to the current and the brightness"
      ],
      [
        "steady DC applied to L or C",
        "$f = 0$: $X_L = 0$ (only the wire's resistance), $X_C$ infinite (no steady current)"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"60\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"284\" y=\"114\" text-anchor=\"start\" class=\"tn\">I</text><line x1=\"60\" y1=\"110\" x2=\"170\" y2=\"110\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"115\" y=\"128\" text-anchor=\"middle\" class=\"tn\">VR</text><line x1=\"60\" y1=\"110\" x2=\"60\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"52\" y=\"36\" text-anchor=\"end\" class=\"tn\">VL</text><line x1=\"60\" y1=\"110\" x2=\"60\" y2=\"150\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"52\" y=\"154\" text-anchor=\"end\" class=\"tn\">VC</text><line x1=\"60\" y1=\"70\" x2=\"170\" y2=\"70\" class=\"m d\"/><line x1=\"170\" y1=\"110\" x2=\"170\" y2=\"70\" class=\"m d\"/><text x=\"178\" y=\"94\" text-anchor=\"start\" class=\"ts\">VL − VC</text><line x1=\"60\" y1=\"110\" x2=\"168\" y2=\"71\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"176\" y=\"64\" text-anchor=\"start\" class=\"to\">V</text><path d=\"M96 110 A36 36 0 0 0 93.8 97.7\" class=\"k1\"/><text x=\"104\" y=\"104\" text-anchor=\"middle\" class=\"tn\">φ</text><text x=\"150\" y=\"182\" text-anchor=\"middle\" class=\"tn\">V² = VR² + (VL − VC)²</text></svg>",
    "cap": "Current along the axis; VR with it, VL up, VC down. Add them as arrows."
  },
  "critical": [
    {
      "type": "why",
      "q": "The average of a sine-wave current over a full cycle is zero, yet it heats a wire. Why do we describe AC by its rms value and not by its average?",
      "hint": "Does the heating in a resistor depend on $i$ or on $i^2$? Can $i^2$ ever be negative?",
      "answer": "The average current over a cycle is zero because it flows one way for half the cycle and the other way for the other half. But the heating power is $i^2R$, and $i^2$ is positive in both halves, so heat is produced all the time. The rms value, $I_0/\\sqrt2$, is the steady DC current that would give the same heating in the same resistor. That is the useful number, which is why meters read rms.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"30\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"165\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"106\" text-anchor=\"end\" class=\"tn\">t</text><polyline points=\"30,90 32.9,85.3 35.8,80.6 38.6,76 41.5,71.5 44.4,67 47.3,62.8 50.1,58.7 53,54.7 55.9,51 58.8,47.6 61.6,44.4 64.5,41.5 67.4,38.8 70.3,36.5 73.1,34.6 76,32.9 78.9,31.7 81.8,30.7 84.6,30.2 87.5,30 90.4,30.2 93.3,30.7 96.1,31.7 99,32.9 101.9,34.6 104.8,36.5 107.6,38.8 110.5,41.5 113.4,44.4 116.3,47.6 119.1,51 122,54.7 124.9,58.7 127.8,62.8 130.6,67 133.5,71.5 136.4,76 139.3,80.6 142.1,85.3 145,90 147.9,94.7 150.8,99.4 153.6,104 156.5,108.5 159.4,113 162.3,117.2 165.1,121.3 168,125.3 170.9,129 173.8,132.4 176.6,135.6 179.5,138.5 182.4,141.2 185.3,143.5 188.1,145.4 191,147.1 193.9,148.3 196.8,149.3 199.6,149.8 202.5,150 205.4,149.8 208.3,149.3 211.1,148.3 214,147.1 216.9,145.4 219.8,143.5 222.6,141.2 225.5,138.5 228.4,135.6 231.3,132.4 234.1,129 237,125.3 239.9,121.3 242.8,117.2 245.6,113 248.5,108.5 251.4,104 254.3,99.4 257.1,94.7 260,90\" class=\"k\"/><polyline points=\"30,90 32.9,89.6 35.8,88.5 38.6,86.7 41.5,84.3 44.4,81.2 47.3,77.6 50.1,73.6 53,69.3 55.9,64.7 58.8,60 61.6,55.3 64.5,50.7 67.4,46.4 70.3,42.4 73.1,38.8 76,35.7 78.9,33.3 81.8,31.5 84.6,30.4 87.5,30 90.4,30.4 93.3,31.5 96.1,33.3 99,35.7 101.9,38.8 104.8,42.4 107.6,46.4 110.5,50.7 113.4,55.3 116.3,60 119.1,64.7 122,69.3 124.9,73.6 127.8,77.6 130.6,81.2 133.5,84.3 136.4,86.7 139.3,88.5 142.1,89.6 145,90 147.9,89.6 150.8,88.5 153.6,86.7 156.5,84.3 159.4,81.2 162.3,77.6 165.1,73.6 168,69.3 170.9,64.7 173.8,60 176.6,55.3 179.5,50.7 182.4,46.4 185.3,42.4 188.1,38.8 191,35.7 193.9,33.3 196.8,31.5 199.6,30.4 202.5,30 205.4,30.4 208.3,31.5 211.1,33.3 214,35.7 216.9,38.8 219.8,42.4 222.6,46.4 225.5,50.7 228.4,55.3 231.3,60 234.1,64.7 237,69.3 239.9,73.6 242.8,77.6 245.6,81.2 248.5,84.3 251.4,86.7 254.3,88.5 257.1,89.6 260,90\" class=\"a\"/><text x=\"76\" y=\"18\" text-anchor=\"middle\" class=\"to\">i²</text><text x=\"200\" y=\"162\" text-anchor=\"middle\" class=\"tn\">i</text><text x=\"40\" y=\"162\" text-anchor=\"start\" class=\"ts\">average of i = 0</text></svg>",
      "cap": "i swings both ways; i² never goes below zero"
    },
    {
      "type": "predict",
      "q": "A bulb and a coil are connected in series to an AC supply, and the bulb glows. An iron rod is slowly pushed into the coil. Predict what happens to the brightness of the bulb.",
      "hint": "What does an iron core do to the inductance of a coil? And what does inductance do to the reactance at a fixed frequency?",
      "answer": "The bulb gets dimmer. Iron greatly increases the inductance $L$ of the coil, so the reactance $X_L = \\omega L$ goes up. The impedance $\\sqrt{R^2 + X_L^2}$ rises, so the current falls, and the bulb gets less power. Pulling the rod out makes it bright again.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"40\" y1=\"40\" x2=\"128\" y2=\"40\" class=\"k1\"/><circle cx=\"140\" cy=\"40\" r=\"11\" class=\"fo\"/><circle cx=\"140\" cy=\"40\" r=\"11\" class=\"k\"/><line x1=\"133\" y1=\"33\" x2=\"147\" y2=\"47\" class=\"k1\"/><line x1=\"133\" y1=\"47\" x2=\"147\" y2=\"33\" class=\"k1\"/><line x1=\"152\" y1=\"40\" x2=\"240\" y2=\"40\" class=\"k1\"/><line x1=\"240\" y1=\"40\" x2=\"240\" y2=\"130\" class=\"k1\"/><line x1=\"240\" y1=\"130\" x2=\"170\" y2=\"130\" class=\"k1\"/><path d=\"M110 130 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0\" class=\"k\"/><line x1=\"110\" y1=\"130\" x2=\"40\" y2=\"130\" class=\"k1\"/><line x1=\"40\" y1=\"130\" x2=\"40\" y2=\"99\" class=\"k1\"/><circle cx=\"40\" cy=\"85\" r=\"14\" class=\"fw\"/><circle cx=\"40\" cy=\"85\" r=\"14\" class=\"k\"/><text x=\"40\" y=\"90\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"40\" y1=\"71\" x2=\"40\" y2=\"40\" class=\"k1\"/><rect x=\"185\" y=\"142\" width=\"60\" height=\"12\" rx=\"2\" class=\"fs\"/><rect x=\"185\" y=\"142\" width=\"60\" height=\"12\" rx=\"2\" class=\"k1\"/><line x1=\"180\" y1=\"148\" x2=\"150\" y2=\"148\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"215\" y=\"170\" text-anchor=\"middle\" class=\"ts\">iron rod</text><text x=\"140\" y=\"22\" text-anchor=\"middle\" class=\"to\">brightness?</text><text x=\"143\" y=\"116\" text-anchor=\"middle\" class=\"ts\">coil</text></svg>",
      "cap": "Bulb and coil in series; an iron rod goes into the coil"
    },
    {
      "type": "whatif",
      "q": "A series LCR circuit is at resonance. What if the supply frequency is doubled, keeping the voltage the same? Does the circuit become inductive or capacitive, and does the current rise or fall?",
      "hint": "At resonance $X_L = X_C$. How does each reactance change when $f$ is doubled?",
      "answer": "At resonance $X_L = X_C$; call each $X$. Doubling the frequency doubles $X_L$ to $2X$ and halves $X_C$ to $X/2$. Now $X_L \\gt X_C$, so the circuit is inductive and the current lags the voltage. The impedance becomes $\\sqrt{R^2 + (1.5X)^2}$, which is more than $R$, so the current falls from its maximum value.",
      "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"35\" y1=\"155\" x2=\"280\" y2=\"155\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"35\" y1=\"155\" x2=\"35\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"172\" text-anchor=\"end\" class=\"tn\">f</text><text x=\"42\" y=\"18\" text-anchor=\"start\" class=\"tn\">X</text><line x1=\"35\" y1=\"155\" x2=\"270\" y2=\"37.5\" class=\"k\"/><text x=\"240\" y=\"34\" text-anchor=\"end\" class=\"tn\">XL</text><polyline points=\"70,39.3 73.3,49.3 76.7,57.8 80,65 83.3,71.2 86.7,76.6 90,81.4 93.3,85.6 96.7,89.3 100,92.7 103.3,95.7 106.7,98.5 110,101 113.3,103.3 116.7,105.4 120,107.4 123.3,109.2 126.7,110.8 130,112.4 133.3,113.8 136.7,115.2 140,116.4 143.3,117.6 146.7,118.7 150,119.8 153.3,120.8 156.7,121.7 160,122.6 163.3,123.4 166.7,124.2 170,125 173.3,125.7 176.7,126.4 180,127.1 183.3,127.7 186.7,128.3 190,128.9 193.3,129.4 196.7,129.9 200,130.5 203.3,130.9 206.7,131.4 210,131.9 213.3,132.3 216.7,132.7 220,133.1 223.3,133.5 226.7,133.9 230,134.2 233.3,134.6 236.7,134.9 240,135.2 243.3,135.6 246.7,135.9 250,136.2 253.3,136.5 256.7,136.7 260,137 263.3,137.3 266.7,137.5 270,137.8\" class=\"a\"/><text x=\"262\" y=\"128\" text-anchor=\"end\" class=\"to\">XC</text><circle cx=\"125\" cy=\"110\" r=\"4.5\" class=\"dot\"/><line x1=\"125\" y1=\"110\" x2=\"125\" y2=\"155\" class=\"m d\"/><text x=\"125\" y=\"172\" text-anchor=\"middle\" class=\"tn\">f₀</text><line x1=\"215\" y1=\"55\" x2=\"215\" y2=\"155\" class=\"m d\"/><text x=\"215\" y=\"172\" text-anchor=\"middle\" class=\"tn\">2f₀</text><text x=\"222\" y=\"92\" text-anchor=\"start\" class=\"to\">?</text></svg>",
      "cap": "At resonance the two reactances are equal"
    },
    {
      "type": "flaw",
      "q": "In a series LCR circuit, voltmeters read $60$ V across R, $120$ V across L and $40$ V across C. A student says the supply voltage must be $60 + 120 + 40 = 220$ V. Where is the flaw?",
      "hint": "These three voltages are not in step with each other. Which ones point in opposite directions on a phasor diagram, and which one is at right angles to them?",
      "answer": "The three voltages reach their peaks at different times, so they must be added as phasors. $V_L$ and $V_C$ are opposite, so they partly cancel: $120 - 40 = 80$ V. That is at right angles to $V_R$. So $V = \\sqrt{60^2 + 80^2} = 100$ V, not 220 V. Each meter reading is correct; only the plain adding is wrong.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"30\" y1=\"45\" x2=\"60\" y2=\"45\" class=\"k1\"/><path d=\"M60 45 h6 l3 -6 l6 12 l6 -12 l6 12 l6 -12 l3 6 h8\" class=\"k\"/><line x1=\"104\" y1=\"45\" x2=\"125\" y2=\"45\" class=\"k1\"/><path d=\"M125 45 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0\" class=\"k\"/><line x1=\"173\" y1=\"45\" x2=\"205\" y2=\"45\" class=\"k1\"/><line x1=\"205\" y1=\"33\" x2=\"205\" y2=\"57\" class=\"k w3\"/><line x1=\"213\" y1=\"33\" x2=\"213\" y2=\"57\" class=\"k w3\"/><line x1=\"213\" y1=\"45\" x2=\"270\" y2=\"45\" class=\"k1\"/><line x1=\"270\" y1=\"45\" x2=\"270\" y2=\"125\" class=\"k1\"/><line x1=\"270\" y1=\"125\" x2=\"164\" y2=\"125\" class=\"k1\"/><circle cx=\"150\" cy=\"125\" r=\"14\" class=\"fw\"/><circle cx=\"150\" cy=\"125\" r=\"14\" class=\"k\"/><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"136\" y1=\"125\" x2=\"30\" y2=\"125\" class=\"k1\"/><line x1=\"30\" y1=\"125\" x2=\"30\" y2=\"45\" class=\"k1\"/><text x=\"82\" y=\"28\" text-anchor=\"middle\" class=\"tn\">60 V</text><text x=\"149\" y=\"72\" text-anchor=\"middle\" class=\"tn\">120 V</text><text x=\"209\" y=\"24\" text-anchor=\"middle\" class=\"tn\">40 V</text><text x=\"150\" y=\"157\" text-anchor=\"middle\" class=\"tn\">supply = ?</text><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"to\">Do they just add?</text></svg>",
      "cap": "Three honest meter readings"
    },
    {
      "type": "compare",
      "q": "To run a tube light from a 230 V supply, you need to reduce the current. Compare using a resistor and using a coil (a choke) for this.",
      "hint": "Both can make the current small. Which of them turns electrical energy into heat, and which only stores and returns it?",
      "answer": "Both raise the impedance and so cut the current. A resistor does it by turning energy into heat, $I^2R$, which is wasted. An ideal coil does it with its reactance: the current lags its voltage by $90^\\circ$, so its average power is zero. It stores energy in its magnetic field for part of each cycle and gives it back. A real choke has a little resistance, so it wastes a little, but far less than a resistor would.",
      "fig": "<svg viewBox=\"0 0 290 160\"><circle cx=\"25\" cy=\"50\" r=\"14\" class=\"fw\"/><circle cx=\"25\" cy=\"50\" r=\"14\" class=\"k\"/><text x=\"25\" y=\"55\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"39\" y1=\"50\" x2=\"60\" y2=\"50\" class=\"k1\"/><path d=\"M60 50 h6 l3 -6 l6 12 l6 -12 l6 12 l6 -12 l3 6 h8\" class=\"k\"/><line x1=\"104\" y1=\"50\" x2=\"125\" y2=\"50\" class=\"k1\"/><rect x=\"125\" y=\"42\" width=\"50\" height=\"16\" rx=\"8\" class=\"fn\"/><rect x=\"125\" y=\"42\" width=\"50\" height=\"16\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"ts\">tube light</text><text x=\"82\" y=\"78\" text-anchor=\"middle\" class=\"tn\">resistor</text><circle cx=\"25\" cy=\"115\" r=\"14\" class=\"fw\"/><circle cx=\"25\" cy=\"115\" r=\"14\" class=\"k\"/><text x=\"25\" y=\"120\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"39\" y1=\"115\" x2=\"60\" y2=\"115\" class=\"k1\"/><path d=\"M60 115 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0\" class=\"k\"/><line x1=\"108\" y1=\"115\" x2=\"125\" y2=\"115\" class=\"k1\"/><rect x=\"125\" y=\"107\" width=\"50\" height=\"16\" rx=\"8\" class=\"fn\"/><rect x=\"125\" y=\"107\" width=\"50\" height=\"16\" rx=\"8\" class=\"k1\"/><text x=\"84\" y=\"143\" text-anchor=\"middle\" class=\"tn\">choke (coil)</text><text x=\"236\" y=\"76\" text-anchor=\"middle\" class=\"to\">Which one</text><text x=\"236\" y=\"92\" text-anchor=\"middle\" class=\"to\">wastes</text><text x=\"236\" y=\"108\" text-anchor=\"middle\" class=\"to\">energy?</text></svg>",
      "cap": "Two ways to cut the current"
    },
    {
      "type": "real",
      "q": "Household mains in India is called 230 V. Why must the insulation on the wires be able to withstand well over 230 V?",
      "hint": "Is 230 V the highest value the voltage ever reaches, or a kind of average? How is it related to the peak?",
      "answer": "The 230 V is the rms value. A sine wave rises above its rms value for part of every cycle: its peak is $\\sqrt2 \\times 230 \\approx 325$ V. So the insulation must stand at least about 325 V between the live wire and earth, plus a safety margin for surges.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"35\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"35\" y1=\"165\" x2=\"35\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"106\" text-anchor=\"end\" class=\"tn\">t</text><text x=\"42\" y=\"18\" text-anchor=\"start\" class=\"tn\">v</text><polyline points=\"35,90 37.9,84.9 40.8,79.8 43.6,74.8 46.5,69.9 49.4,65.1 52.3,60.5 55.1,56 58,51.8 60.9,47.8 63.8,44 66.6,40.6 69.5,37.4 72.4,34.6 75.3,32.1 78.1,29.9 81,28.2 83.9,26.8 86.8,25.8 89.6,25.2 92.5,25 95.4,25.2 98.3,25.8 101.1,26.8 104,28.2 106.9,29.9 109.8,32.1 112.6,34.6 115.5,37.4 118.4,40.6 121.3,44 124.1,47.8 127,51.8 129.9,56 132.8,60.5 135.6,65.1 138.5,69.9 141.4,74.8 144.3,79.8 147.1,84.9 150,90 152.9,95.1 155.8,100.2 158.6,105.2 161.5,110.1 164.4,114.9 167.3,119.5 170.1,124 173,128.2 175.9,132.2 178.8,136 181.6,139.4 184.5,142.6 187.4,145.4 190.3,147.9 193.1,150.1 196,151.8 198.9,153.2 201.8,154.2 204.6,154.8 207.5,155 210.4,154.8 213.3,154.2 216.1,153.2 219,151.8 221.9,150.1 224.8,147.9 227.6,145.4 230.5,142.6 233.4,139.4 236.3,136 239.1,132.2 242,128.2 244.9,124 247.8,119.5 250.6,114.9 253.5,110.1 256.4,105.2 259.3,100.2 262.1,95.1 265,90\" class=\"k\"/><line x1=\"35\" y1=\"44\" x2=\"270\" y2=\"44\" class=\"g d\"/><text x=\"272\" y=\"40\" text-anchor=\"end\" class=\"tg\">230 V rms</text><circle cx=\"92.5\" cy=\"25\" r=\"4.5\" class=\"dot\"/><text x=\"100\" y=\"22\" text-anchor=\"start\" class=\"to\">peak = ?</text></svg>",
      "cap": "The 230 V is not the highest value"
    },
    {
      "type": "why",
      "q": "No charge ever crosses the gap between the plates of a capacitor. Why, then, does an AC current flow in a circuit with a capacitor, while steady DC does not?",
      "hint": "What happens to the charge on the plates when the supply voltage keeps rising and falling? Do the wires need charge to cross the gap to carry a current?",
      "answer": "With AC, the plates are charged one way, then discharged, then charged the other way, again and again. Charge flows back and forth in the wires on both sides all the time, so there is a current in the circuit even though no charge crosses the gap. With steady DC, the capacitor charges once and then the current stops, so $X_C = \\dfrac{1}{\\omega C}$ is infinite when $\\omega = 0$."
    },
    {
      "type": "predict",
      "q": "A series LCR circuit is at resonance with a supply of 20 V rms. Can the voltage across the inductor alone be more than 20 V? Predict, then explain.",
      "hint": "At resonance the current is $V/R$. The voltage across L is that current times $X_L$. What happens to $V_L$ and $V_C$ together?",
      "answer": "Yes. At resonance $V_L$ and $V_C$ are equal and opposite, so they cancel and the whole supply voltage appears across R, giving $I = V/R$. But $V_L = IX_L = \\dfrac{V X_L}{R}$, which is bigger than $V$ whenever $X_L \\gt R$. For example, with $R = 10\\,\\Omega$ and $X_L = X_C = 50\\,\\Omega$: $I = 2$ A and $V_L = V_C = 100$ V, five times the supply."
    }
  ],
  "worked": [
    {
      "title": "A series LCR circuit, fully solved",
      "level": "Board 5 marks · JEE Main",
      "q": "A series circuit has a resistor of $30\\,\\Omega$, an inductor of reactance $40\\,\\Omega$ and a capacitor of reactance $80\\,\\Omega$, all measured at 50 Hz. It is connected to a 200 V rms, 50 Hz supply. Find (a) the impedance and rms current, (b) the rms voltage across each part, (c) the power factor and average power, (d) whether the current leads or lags, and (e) the frequency at which the circuit would be at resonance.",
      "hard": "The voltages across the parts add up to far more than 200 V, which looks wrong. And part (e) seems to need L and C, which are not given.",
      "steps": [
        {
          "move": "Read",
          "think": "Reactances are given at 50 Hz, so I do not need L and C for parts (a) to (d). The supply is in rms, so my answers will be rms too.",
          "write": "$R = 30\\,\\Omega$, $X_L = 40\\,\\Omega$, $X_C = 80\\,\\Omega$, $V = 200$ V rms"
        },
        {
          "move": "Do",
          "think": "Impedance first, then current.",
          "write": "$Z = \\sqrt{30^2 + (40 - 80)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega$; $I = \\dfrac{200}{50} = 4.0\\text{ A}$",
          "fig": "<svg viewBox=\"0 0 270 175\"><line x1=\"30\" y1=\"40\" x2=\"120\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"75\" y=\"30\" text-anchor=\"middle\" class=\"tn\">R = 30 Ω</text><line x1=\"120\" y1=\"40\" x2=\"120\" y2=\"160\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"128\" y=\"104\" text-anchor=\"start\" class=\"tn\">XL − XC = −40 Ω</text><line x1=\"30\" y1=\"40\" x2=\"119\" y2=\"158\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"66\" y=\"120\" text-anchor=\"end\" class=\"to\">Z = 50 Ω</text><path d=\"M60 40 A30 30 0 0 1 48 64\" class=\"k1\"/><text x=\"64\" y=\"64\" text-anchor=\"middle\" class=\"tn\">φ</text></svg>",
          "cap": "R = 30, XL − XC = −40: a 3-4-5 triangle"
        },
        {
          "move": "Do",
          "think": "Each voltage is the common current times that part's resistance or reactance.",
          "write": "$V_R = 120$ V, $V_L = 160$ V, $V_C = 320$ V"
        },
        {
          "move": "Reason",
          "think": "$X_C \\gt X_L$, so the circuit is capacitive and the current leads. Power factor is $R/Z$.",
          "write": "$\\cos\\phi = \\dfrac{30}{50} = 0.6$; $\\tan\\phi = \\dfrac{40 - 80}{30} = -\\dfrac43$, current leads by about $53^\\circ$; $P = 200 \\times 4.0 \\times 0.6 = 480\\text{ W}$",
          "fig": "<svg viewBox=\"0 0 300 205\"><line x1=\"40\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"284\" y=\"84\" text-anchor=\"start\" class=\"tn\">I</text><line x1=\"40\" y1=\"80\" x2=\"82\" y2=\"80\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"64\" y=\"72\" text-anchor=\"start\" class=\"tn\">VR 120</text><line x1=\"40\" y1=\"80\" x2=\"40\" y2=\"24\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"48\" y=\"28\" text-anchor=\"start\" class=\"tn\">VL 160</text><line x1=\"40\" y1=\"80\" x2=\"40\" y2=\"192\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"48\" y=\"196\" text-anchor=\"start\" class=\"tn\">VC 320</text><line x1=\"82\" y1=\"80\" x2=\"82\" y2=\"136\" class=\"m d\"/><line x1=\"40\" y1=\"136\" x2=\"82\" y2=\"136\" class=\"m d\"/><line x1=\"40\" y1=\"80\" x2=\"81\" y2=\"135\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"92\" y=\"150\" text-anchor=\"start\" class=\"to\">V = 200 V</text><path d=\"M55 80 A15 15 0 0 1 49 92\" class=\"k1\"/><text x=\"58\" y=\"100\" text-anchor=\"start\" class=\"tn\">53°</text><text x=\"190\" y=\"120\" text-anchor=\"middle\" class=\"ts\">net: 160 V down</text><text x=\"190\" y=\"136\" text-anchor=\"middle\" class=\"tg\">current leads</text></svg>",
          "cap": "V lags the current by 53°, so the current leads"
        },
        {
          "move": "Idea",
          "think": "Part (e) without L and C: $X_L$ grows in proportion to $f$ and $X_C$ falls as $1/f$. At a new frequency $f_0$ they are $40\\dfrac{f_0}{50}$ and $80\\dfrac{50}{f_0}$. Set them equal.",
          "write": "$40\\dfrac{f_0}{50} = 80\\dfrac{50}{f_0} \\Rightarrow f_0^2 = 2 \\times 50^2 \\Rightarrow f_0 = 50\\sqrt2 \\approx 70.7\\text{ Hz}$",
          "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"35\" y1=\"160\" x2=\"280\" y2=\"160\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"35\" y1=\"160\" x2=\"35\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"178\" text-anchor=\"end\" class=\"tn\">f (Hz)</text><text x=\"42\" y=\"18\" text-anchor=\"start\" class=\"tn\">X (Ω)</text><line x1=\"35\" y1=\"160\" x2=\"255\" y2=\"50\" class=\"k\"/><text x=\"250\" y=\"42\" text-anchor=\"end\" class=\"tn\">XL</text><polyline points=\"83,26.7 86.1,34.8 89.2,42 92.4,48.4 95.5,54.2 98.6,59.3 101.7,64 104.8,68.3 107.9,72.2 111.1,75.8 114.2,79.2 117.3,82.2 120.4,85.1 123.5,87.7 126.6,90.2 129.8,92.5 132.9,94.6 136,96.6 139.1,98.5 142.2,100.3 145.3,102 148.5,103.6 151.6,105.1 154.7,106.5 157.8,107.9 160.9,109.2 164,110.4 167.2,111.6 170.3,112.7 173.4,113.8 176.5,114.8 179.6,115.7 182.7,116.7 185.9,117.6 189,118.4 192.1,119.3 195.2,120 198.3,120.8 201.4,121.5 204.6,122.3 207.7,122.9 210.8,123.6 213.9,124.2 217,124.8 220.1,125.4 223.3,126 226.4,126.6 229.5,127.1 232.6,127.6 235.7,128.1 238.8,128.6 242,129.1 245.1,129.5 248.2,130 251.3,130.4 254.4,130.8 257.5,131.2 260.7,131.6 263.8,132 266.9,132.4 270,132.8\" class=\"a\"/><text x=\"270\" y=\"122\" text-anchor=\"end\" class=\"to\">XC</text><circle cx=\"115\" cy=\"120\" r=\"4\" class=\"dot\"/><text x=\"108\" y=\"112\" text-anchor=\"end\" class=\"ts\">40</text><circle cx=\"115\" cy=\"80\" r=\"4\" class=\"dot\"/><text x=\"121\" y=\"76\" text-anchor=\"start\" class=\"ts\">80</text><line x1=\"115\" y1=\"126\" x2=\"115\" y2=\"160\" class=\"m d\"/><text x=\"115\" y=\"176\" text-anchor=\"middle\" class=\"ts\">50</text><circle cx=\"148.1\" cy=\"103.4\" r=\"5\" class=\"dot\"/><line x1=\"148.1\" y1=\"110\" x2=\"148.1\" y2=\"160\" class=\"g d\"/><text x=\"160\" y=\"176\" text-anchor=\"middle\" class=\"tg\">70.7</text></svg>",
          "cap": "Scale the reactances: they meet at about 70.7 Hz"
        },
        {
          "move": "Check",
          "think": "The three voltages add to 600 V as plain numbers, but as phasors $\\sqrt{120^2 + (160 - 320)^2} = \\sqrt{14400 + 25600} = 200$ V, the supply. Power also equals $I^2R = 16 \\times 30 = 480$ W. Resonance above 50 Hz makes sense, because at 50 Hz $X_C$ is too big, and raising $f$ shrinks it.",
          "write": "$\\sqrt{120^2 + (160 - 320)^2} = 200$ V ✓; $I^2R = 480$ W ✓"
        }
      ],
      "answer": "(a) $Z = 50\\,\\Omega$, $I = 4.0$ A rms. (b) $V_R = 120$ V, $V_L = 160$ V, $V_C = 320$ V. (c) Power factor $0.6$, $P = 480$ W. (d) Capacitive: the current leads the voltage by about $53^\\circ$. (e) $f_0 = 50\\sqrt2 \\approx 70.7$ Hz.",
      "carry": "Voltages in AC add as phasors. And when reactances are given at one frequency, scale them ($X_L \\propto f$, $X_C \\propto 1/f$) instead of finding L and C.",
      "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"30\" y1=\"45\" x2=\"60\" y2=\"45\" class=\"k1\"/><path d=\"M60 45 h6 l3 -6 l6 12 l6 -12 l6 12 l6 -12 l3 6 h8\" class=\"k\"/><line x1=\"104\" y1=\"45\" x2=\"125\" y2=\"45\" class=\"k1\"/><path d=\"M125 45 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0\" class=\"k\"/><line x1=\"173\" y1=\"45\" x2=\"205\" y2=\"45\" class=\"k1\"/><line x1=\"205\" y1=\"33\" x2=\"205\" y2=\"57\" class=\"k w3\"/><line x1=\"213\" y1=\"33\" x2=\"213\" y2=\"57\" class=\"k w3\"/><line x1=\"213\" y1=\"45\" x2=\"270\" y2=\"45\" class=\"k1\"/><line x1=\"270\" y1=\"45\" x2=\"270\" y2=\"125\" class=\"k1\"/><line x1=\"270\" y1=\"125\" x2=\"164\" y2=\"125\" class=\"k1\"/><circle cx=\"150\" cy=\"125\" r=\"14\" class=\"fw\"/><circle cx=\"150\" cy=\"125\" r=\"14\" class=\"k\"/><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"tn\">~</text><line x1=\"136\" y1=\"125\" x2=\"30\" y2=\"125\" class=\"k1\"/><line x1=\"30\" y1=\"125\" x2=\"30\" y2=\"45\" class=\"k1\"/><text x=\"82\" y=\"28\" text-anchor=\"middle\" class=\"tn\">R = 30 Ω</text><text x=\"149\" y=\"72\" text-anchor=\"middle\" class=\"tn\">XL = 40 Ω</text><text x=\"209\" y=\"24\" text-anchor=\"middle\" class=\"tn\">XC = 80 Ω</text><text x=\"150\" y=\"157\" text-anchor=\"middle\" class=\"tn\">200 V rms, 50 Hz</text></svg>",
      "cap": "Series R, L and C on a 200 V, 50 Hz supply"
    },
    {
      "title": "Why AC power has a cos φ in it",
      "level": "Board 3 marks (derivation)",
      "q": "A voltage $v = V_0\\sin\\omega t$ drives a current $i = I_0\\sin(\\omega t - \\phi)$ in a circuit. Show that the average power over a cycle is $P = V_{rms}I_{rms}\\cos\\phi$. Use it to explain why an ideal inductor takes no average power.",
      "hard": "It looks like heavy trigonometry. In fact it needs one product formula and one fact about averages.",
      "steps": [
        {
          "move": "Recall",
          "think": "The power at any instant is $vi$. I need its average over one full period.",
          "write": "$p = vi = V_0I_0\\sin\\omega t\\,\\sin(\\omega t - \\phi)$"
        },
        {
          "move": "Plan",
          "think": "A product of two sines is hard to average. The identity $\\sin A\\sin B = \\frac12[\\cos(A - B) - \\cos(A + B)]$ turns it into a constant plus a wave.",
          "write": "$p = \\dfrac{V_0I_0}{2}\\left[\\cos\\phi - \\cos(2\\omega t - \\phi)\\right]$"
        },
        {
          "move": "Reason",
          "think": "The first term does not change with time. The second term is a cosine at frequency $2\\omega$; over one full period it is positive as much as negative, so its average is zero.",
          "write": "Average of $\\cos(2\\omega t - \\phi)$ over a cycle $= 0$",
          "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"30\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"170\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"126\" text-anchor=\"end\" class=\"tn\">t</text><text x=\"38\" y=\"18\" text-anchor=\"start\" class=\"tn\">p</text><polyline points=\"30,110 32.4,114.6 34.9,118.8 37.3,122.4 39.8,125.3 42.2,127.6 44.7,129.1 47.1,129.9 49.6,129.9 52,129.1 54.4,127.6 56.9,125.3 59.3,122.4 61.8,118.8 64.2,114.6 66.7,110 69.1,105 71.6,99.7 74,94.2 76.4,88.6 78.9,83.1 81.3,77.6 83.8,72.5 86.2,67.6 88.7,63.2 91.1,59.4 93.6,56.1 96,53.5 98.4,51.5 100.9,50.4 103.3,50 105.8,50.4 108.2,51.5 110.7,53.5 113.1,56.1 115.6,59.4 118,63.2 120.4,67.6 122.9,72.5 125.3,77.6 127.8,83.1 130.2,88.6 132.7,94.2 135.1,99.7 137.6,105 140,110 142.4,114.6 144.9,118.8 147.3,122.4 149.8,125.3 152.2,127.6 154.7,129.1 157.1,129.9 159.6,129.9 162,129.1 164.4,127.6 166.9,125.3 169.3,122.4 171.8,118.8 174.2,114.6 176.7,110 179.1,105 181.6,99.7 184,94.2 186.4,88.6 188.9,83.1 191.3,77.6 193.8,72.5 196.2,67.6 198.7,63.2 201.1,59.4 203.6,56.1 206,53.5 208.4,51.5 210.9,50.4 213.3,50 215.8,50.4 218.2,51.5 220.7,53.5 223.1,56.1 225.6,59.4 228,63.2 230.4,67.6 232.9,72.5 235.3,77.6 237.8,83.1 240.2,88.6 242.7,94.2 245.1,99.7 247.6,105 250,110\" class=\"k\"/><line x1=\"30\" y1=\"90\" x2=\"265\" y2=\"90\" class=\"g d\"/><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"tg\">average = (V₀I₀/2) cos φ</text></svg>",
          "cap": "p = constant + a wave at 2ω; the wave averages to zero"
        },
        {
          "move": "Do",
          "think": "So only the constant term survives. Then split $\\frac12$ as $\\frac{1}{\\sqrt2}\\cdot\\frac{1}{\\sqrt2}$ to get rms values.",
          "write": "$P = \\dfrac{V_0I_0}{2}\\cos\\phi = \\dfrac{V_0}{\\sqrt2}\\cdot\\dfrac{I_0}{\\sqrt2}\\cos\\phi = V_{rms}I_{rms}\\cos\\phi$"
        },
        {
          "move": "Reason",
          "think": "For an ideal inductor the current lags by $90^\\circ$, so $\\phi = 90^\\circ$ and $\\cos\\phi = 0$. Energy flows into the coil's field for a quarter cycle and back out in the next quarter.",
          "write": "Ideal L: $\\phi = 90^\\circ \\Rightarrow P = 0$. Ideal C: $\\phi = -90^\\circ \\Rightarrow P = 0$.",
          "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"30\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"165\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"106\" text-anchor=\"end\" class=\"tn\">t</text><text x=\"38\" y=\"18\" text-anchor=\"start\" class=\"tn\">p</text><polyline points=\"30,90 32.4,97 34.9,103.8 37.3,110.3 39.8,116.5 42.2,122.1 44.7,127.2 47.1,131.5 49.6,134.9 52,137.6 54.4,139.2 56.9,140 59.3,139.7 61.8,138.5 64.2,136.4 66.7,133.3 69.1,129.4 71.6,124.7 74,119.4 76.4,113.5 78.9,107.1 81.3,100.4 83.8,93.5 86.2,86.5 88.7,79.6 91.1,72.9 93.6,66.5 96,60.6 98.4,55.3 100.9,50.6 103.3,46.7 105.8,43.6 108.2,41.5 110.7,40.3 113.1,40 115.6,40.8 118,42.4 120.4,45.1 122.9,48.5 125.3,52.8 127.8,57.9 130.2,63.5 132.7,69.7 135.1,76.2 137.6,83 140,90 142.4,97 144.9,103.8 147.3,110.3 149.8,116.5 152.2,122.1 154.7,127.2 157.1,131.5 159.6,134.9 162,137.6 164.4,139.2 166.9,140 169.3,139.7 171.8,138.5 174.2,136.4 176.7,133.3 179.1,129.4 181.6,124.7 184,119.4 186.4,113.5 188.9,107.1 191.3,100.4 193.8,93.5 196.2,86.5 198.7,79.6 201.1,72.9 203.6,66.5 206,60.6 208.4,55.3 210.9,50.6 213.3,46.7 215.8,43.6 218.2,41.5 220.7,40.3 223.1,40 225.6,40.8 228,42.4 230.4,45.1 232.9,48.5 235.3,52.8 237.8,57.9 240.2,63.5 242.7,69.7 245.1,76.2 247.6,83 250,90\" class=\"k\"/><text x=\"112\" y=\"32\" text-anchor=\"middle\" class=\"tg\">energy in</text><text x=\"72\" y=\"160\" text-anchor=\"middle\" class=\"tr\">back out</text><text x=\"205\" y=\"160\" text-anchor=\"middle\" class=\"tn\">average 0</text></svg>",
          "cap": "Pure L: energy in for a quarter cycle, back in the next"
        },
        {
          "move": "Check",
          "think": "For a pure resistor $\\phi = 0$, so $P = V_{rms}I_{rms}$, which is the DC-like result. And $\\cos\\phi$ is between 0 and 1, so $P$ can never be more than $V_{rms}I_{rms}$.",
          "write": "Resistor: $\\cos 0 = 1$, $P = V_{rms}I_{rms}$ ✓"
        }
      ],
      "answer": "$P = \\dfrac{V_0I_0}{2}\\cos\\phi = V_{rms}I_{rms}\\cos\\phi$. For an ideal inductor $\\phi = 90^\\circ$, so $\\cos\\phi = 0$ and the average power is zero: the coil stores energy for a quarter cycle and returns it in the next.",
      "carry": "To average a product of waves, rewrite it as a constant plus a wave. The wave averages to zero; the constant is the answer.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"30\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"150\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"96\" text-anchor=\"end\" class=\"tn\">t</text><polyline points=\"30,80 33,73.5 36,67.2 39,61 42,55 45,49.4 48,44.3 51,39.6 54,35.5 57,32 60,29.2 63,27.1 66,25.7 69,25 72,25.2 75,26.1 78,27.7 81,30.1 84,33.1 87,36.8 90,41.1 93,45.9 96,51.3 99,57 102,63 105,69.3 108,75.7 111,82.2 114,88.6 117,94.9 120,101 123,106.9 126,112.3 129,117.3 132,121.8 135,125.7 138,129 141,131.6 144,133.5 147,134.6 150,135 153,134.6 156,133.5 159,131.6 162,129 165,125.7 168,121.8 171,117.3 174,112.3 177,106.9 180,101 183,94.9 186,88.6 189,82.2 192,75.7 195,69.3 198,63 201,57 204,51.3 207,45.9 210,41.1 213,36.8 216,33.1 219,30.1 222,27.7 225,26.1 228,25.2 231,25 234,25.7 237,27.1 240,29.2 243,32 246,35.5 249,39.6 252,44.3 255,49.4 258,55 261,61 264,67.2 267,73.5 270,80\" class=\"k\"/><polyline points=\"30,110.3 33,108 36,105.4 39,102.4 42,99.1 45,95.5 48,91.7 51,87.7 54,83.7 57,79.5 60,75.4 63,71.4 66,67.5 69,63.7 72,60.2 75,56.9 78,54 81,51.4 84,49.2 87,47.5 90,46.2 93,45.4 96,45 99,45.1 102,45.8 105,46.9 108,48.4 111,50.4 114,52.8 117,55.6 120,58.7 123,62.1 126,65.8 129,69.6 132,73.6 135,77.7 138,81.8 141,85.9 144,89.9 147,93.8 150,97.5 153,100.9 156,104.1 159,106.9 162,109.4 165,111.4 168,113 171,114.1 174,114.8 177,115 180,114.7 183,113.9 186,112.7 189,111 192,108.8 195,106.3 198,103.4 201,100.2 204,96.7 207,93 210,89.1 213,85 216,80.9 219,76.8 222,72.7 225,68.7 228,64.9 231,61.3 234,58 237,54.9 240,52.2 243,49.9 246,48 249,46.6 252,45.6 255,45.1 258,45 261,45.5 264,46.4 267,47.8 270,49.7\" class=\"a\"/><text x=\"212\" y=\"52\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"212\" y=\"120\" text-anchor=\"start\" class=\"to\">i</text><line x1=\"70\" y1=\"25\" x2=\"70\" y2=\"10\" class=\"m d\"/><line x1=\"96.7\" y1=\"45\" x2=\"96.7\" y2=\"10\" class=\"m d\"/><line x1=\"70\" y1=\"12\" x2=\"96.7\" y2=\"12\" class=\"g\"/><text x=\"104\" y=\"16\" text-anchor=\"start\" class=\"tg\">φ</text></svg>",
      "cap": "The current lags the voltage by φ"
    },
    {
      "title": "Why power lines use very high voltage",
      "level": "Board 3 marks · JEE Main",
      "q": "A generator produces 22 kW at 220 V. The power must be sent to a town through lines with a total resistance of $0.50\\,\\Omega$. Find the power lost in the lines (a) if it is sent at 220 V, and (b) if an ideal transformer first steps it up to 11 kV. Also give the turns ratio and the currents on both sides of the transformer.",
      "hard": "Students often use $P = V^2/R$ with the supply voltage and get the loss growing with voltage, which is backwards. The question is which voltage and which current belong to the line.",
      "steps": [
        {
          "move": "Read",
          "think": "The power to be sent is fixed at 22 kW. The loss in the line is $I^2R_{line}$, where $I$ is the current in the line. The 220 V or 11 kV is not the voltage across the line, so $V^2/R$ with these values would be wrong.",
          "write": "$P = 22\\,000$ W, $R_{line} = 0.50\\,\\Omega$; loss $= I^2R_{line}$, with $I = P/V$"
        },
        {
          "move": "Do",
          "think": "Case (a): sending at 220 V.",
          "write": "$I = \\dfrac{22\\,000}{220} = 100\\text{ A}$; loss $= 100^2 \\times 0.50 = 5000\\text{ W}$ (about 23 percent)",
          "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"5\" y=\"30\" width=\"80\" height=\"54\" rx=\"8\" class=\"fo\"/><text x=\"45\" y=\"54\" text-anchor=\"middle\" class=\"tn\">220 V</text><text x=\"45\" y=\"70\" text-anchor=\"middle\" class=\"ts\">100 A</text><line x1=\"85\" y1=\"45\" x2=\"215\" y2=\"45\" class=\"r w3\"/><line x1=\"85\" y1=\"70\" x2=\"215\" y2=\"70\" class=\"r w3\"/><text x=\"150\" y=\"36\" text-anchor=\"middle\" class=\"tr\">I = 100 A</text><rect x=\"215\" y=\"30\" width=\"80\" height=\"54\" rx=\"8\" class=\"fs\"/><text x=\"255\" y=\"61.5\" text-anchor=\"middle\" class=\"tn\">town</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"tr\">loss = 100² × 0.5 = 5000 W</text></svg>",
          "cap": "At 220 V a large current flows in the line"
        },
        {
          "move": "Do",
          "think": "Case (b): the ideal transformer keeps $VI$ the same, so the line current drops by the same factor the voltage rises.",
          "write": "Turns ratio $\\dfrac{N_s}{N_p} = \\dfrac{11\\,000}{220} = 50$; $I_s = \\dfrac{22\\,000}{11\\,000} = 2.0\\text{ A}$; $I_p = 100$ A",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"45\" width=\"62\" height=\"50\" rx=\"8\" class=\"fo\"/><text x=\"35\" y=\"67\" text-anchor=\"middle\" class=\"tn\">220 V</text><text x=\"35\" y=\"83\" text-anchor=\"middle\" class=\"ts\">100 A</text><line x1=\"66\" y1=\"60\" x2=\"96\" y2=\"60\" class=\"k1\"/><line x1=\"66\" y1=\"80\" x2=\"96\" y2=\"80\" class=\"k1\"/><path d=\"M100 52 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12\" class=\"k\"/><line x1=\"112\" y1=\"45\" x2=\"112\" y2=\"95\" class=\"k1\"/><line x1=\"118\" y1=\"45\" x2=\"118\" y2=\"95\" class=\"k1\"/><path d=\"M130 40 a6 6 0 0 0 0 12 a6 6 0 0 0 0 12 a6 6 0 0 0 0 12 a6 6 0 0 0 0 12 a6 6 0 0 0 0 12\" class=\"k\"/><text x=\"115\" y=\"120\" text-anchor=\"middle\" class=\"tn\">1 : 50</text><line x1=\"136\" y1=\"50\" x2=\"290\" y2=\"50\" class=\"k1\"/><line x1=\"136\" y1=\"90\" x2=\"290\" y2=\"90\" class=\"k1\"/><text x=\"212\" y=\"42\" text-anchor=\"middle\" class=\"tg\">11 kV, 2.0 A</text><text x=\"212\" y=\"78\" text-anchor=\"middle\" class=\"ts\">line</text><text x=\"212\" y=\"140\" text-anchor=\"middle\" class=\"tg\">loss = 2² × 0.5 = 2.0 W</text></svg>",
          "cap": "Step up 50 times: the line current drops 50 times"
        },
        {
          "move": "Do",
          "think": "Now the loss with the much smaller line current.",
          "write": "loss $= 2.0^2 \\times 0.50 = 2.0\\text{ W}$"
        },
        {
          "move": "Check",
          "think": "The current fell by 50 times, so the loss should fall by $50^2 = 2500$ times: $5000/2500 = 2$ W. It matches. Also, in case (a) the line itself would drop $100 \\times 0.5 = 50$ V, leaving the town only about 170 V, another reason it fails.",
          "write": "$\\dfrac{5000}{2.0} = 2500 = 50^2$ ✓"
        }
      ],
      "answer": "(a) At 220 V: line current 100 A, loss 5000 W (about 23 percent of the power). (b) At 11 kV: turns ratio 1 : 50, primary current 100 A, line (secondary) current 2.0 A, loss only 2.0 W.",
      "carry": "For a fixed power, line loss $= \\left(\\dfrac{P}{V}\\right)^2R$. Raising the voltage $k$ times cuts the loss $k^2$ times. That is the whole reason transformers exist in power grids.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"5\" y=\"40\" width=\"80\" height=\"54\" rx=\"8\" class=\"fo\"/><text x=\"45\" y=\"64\" text-anchor=\"middle\" class=\"tn\">22 kW</text><text x=\"45\" y=\"80\" text-anchor=\"middle\" class=\"ts\">220 V</text><line x1=\"85\" y1=\"55\" x2=\"215\" y2=\"55\" class=\"k\"/><line x1=\"85\" y1=\"80\" x2=\"215\" y2=\"80\" class=\"k\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">line: 0.50 Ω in total</text><rect x=\"215\" y=\"40\" width=\"80\" height=\"54\" rx=\"8\" class=\"fs\"/><text x=\"255\" y=\"71.5\" text-anchor=\"middle\" class=\"tn\">town</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"to\">loss = I² × 0.50 Ω</text></svg>",
      "cap": "Generator, line, town"
    }
  ],
  "stuck": [
    {
      "move": "Draw the phasor diagram",
      "how": "Put the current along the x-axis (it is common in series). Draw $V_R$ along it, $V_L$ up, $V_C$ down, then add.",
      "eg": "$V_R = 60$, $V_L = 120$, $V_C = 40$: the net vertical arrow is 80, so the supply is $\\sqrt{60^2 + 80^2} = 100$ V.",
      "fig": "<svg viewBox=\"0 0 280 175\"><line x1=\"70\" y1=\"130\" x2=\"270\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"272\" y=\"146\" text-anchor=\"end\" class=\"tn\">I</text><line x1=\"70\" y1=\"130\" x2=\"118\" y2=\"130\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"94\" y=\"148\" text-anchor=\"middle\" class=\"tn\">VR 60</text><line x1=\"70\" y1=\"130\" x2=\"70\" y2=\"34\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"62\" y=\"40\" text-anchor=\"end\" class=\"tn\">VL 120</text><line x1=\"70\" y1=\"130\" x2=\"70\" y2=\"162\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"62\" y=\"166\" text-anchor=\"end\" class=\"tn\">VC 40</text><line x1=\"118\" y1=\"130\" x2=\"118\" y2=\"66\" class=\"m d\"/><line x1=\"70\" y1=\"66\" x2=\"118\" y2=\"66\" class=\"m d\"/><text x=\"126\" y=\"100\" text-anchor=\"start\" class=\"ts\">80</text><line x1=\"70\" y1=\"130\" x2=\"117\" y2=\"67\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"128\" y=\"60\" text-anchor=\"start\" class=\"to\">V = 100 V</text></svg>",
      "cap": "VL and VC cancel to 80, then Pythagoras gives 100 V"
    },
    {
      "move": "Try the extreme frequencies",
      "how": "Let $f$ go to 0 and to a very large value. Each part must behave sensibly at both ends.",
      "eg": "At $f = 0$ a capacitor is an open switch and an inductor is a plain wire; at very high $f$ it is the other way round.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"100\" y=\"10\" width=\"95\" height=\"30\" rx=\"4\" class=\"fn\"/><text x=\"147\" y=\"30\" text-anchor=\"middle\" class=\"tn\">capacitor</text><rect x=\"200\" y=\"10\" width=\"95\" height=\"30\" rx=\"4\" class=\"fn\"/><text x=\"247\" y=\"30\" text-anchor=\"middle\" class=\"tn\">inductor</text><rect x=\"5\" y=\"45\" width=\"90\" height=\"40\" rx=\"4\" class=\"fs\"/><text x=\"50\" y=\"70\" text-anchor=\"middle\" class=\"tn\">f → 0</text><rect x=\"100\" y=\"45\" width=\"95\" height=\"40\" rx=\"4\" class=\"fo\"/><text x=\"147\" y=\"70\" text-anchor=\"middle\" class=\"to\">open switch</text><rect x=\"200\" y=\"45\" width=\"95\" height=\"40\" rx=\"4\" class=\"fg\"/><text x=\"247\" y=\"70\" text-anchor=\"middle\" class=\"tg\">plain wire</text><rect x=\"5\" y=\"90\" width=\"90\" height=\"40\" rx=\"4\" class=\"fs\"/><text x=\"50\" y=\"115\" text-anchor=\"middle\" class=\"tn\">f very high</text><rect x=\"100\" y=\"90\" width=\"95\" height=\"40\" rx=\"4\" class=\"fg\"/><text x=\"147\" y=\"115\" text-anchor=\"middle\" class=\"tg\">plain wire</text><rect x=\"200\" y=\"90\" width=\"95\" height=\"40\" rx=\"4\" class=\"fo\"/><text x=\"247\" y=\"115\" text-anchor=\"middle\" class=\"to\">open switch</text></svg>",
      "cap": "At the two ends of the frequency range"
    },
    {
      "move": "Use the right triangle",
      "how": "Impedance, voltage and power all form the same right triangle with angle $\\phi$. Read $\\cos\\phi$ or $\\tan\\phi$ straight off it.",
      "eg": "$R = 30$, $X_L - X_C = -40$: a 3-4-5 triangle, so $Z = 50\\,\\Omega$ and $\\cos\\phi = 0.6$.",
      "fig": "<svg viewBox=\"0 0 260 175\"><line x1=\"40\" y1=\"40\" x2=\"130\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"85\" y=\"30\" text-anchor=\"middle\" class=\"tn\">R = 30</text><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"160\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"138\" y=\"104\" text-anchor=\"start\" class=\"tn\">−40</text><line x1=\"40\" y1=\"40\" x2=\"129\" y2=\"158\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"76\" y=\"120\" text-anchor=\"end\" class=\"to\">Z = 50</text><path d=\"M70 40 A30 30 0 0 1 58 64\" class=\"k1\"/><text x=\"74\" y=\"64\" text-anchor=\"middle\" class=\"tn\">φ</text><text x=\"200\" y=\"150\" text-anchor=\"middle\" class=\"tg\">cos φ = 30/50</text><text x=\"200\" y=\"166\" text-anchor=\"middle\" class=\"tg\">= 0.6</text></svg>",
      "cap": "The impedance triangle gives Z and cos φ at once"
    },
    {
      "move": "Follow the energy",
      "how": "Ask which part actually turns electrical energy into something else. Only resistance does, on average.",
      "eg": "A circuit with only L and C takes zero average power, however large the current.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"10\" y=\"25\" width=\"70\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"45\" y=\"47\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"45\" y=\"63\" text-anchor=\"middle\" class=\"ts\">stores</text><line x1=\"84\" y1=\"42\" x2=\"112\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"112\" y1=\"58\" x2=\"84\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"116\" y=\"25\" width=\"70\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"151\" y=\"47\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"151\" y=\"63\" text-anchor=\"middle\" class=\"ts\">stores</text><rect x=\"210\" y=\"25\" width=\"80\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"250\" y=\"47\" text-anchor=\"middle\" class=\"tg\">R</text><text x=\"250\" y=\"63\" text-anchor=\"middle\" class=\"ts\">heat</text><text x=\"98\" y=\"104\" text-anchor=\"middle\" class=\"tn\">average power 0</text><text x=\"250\" y=\"104\" text-anchor=\"middle\" class=\"tg\">I²R</text></svg>",
      "cap": "L and C hand energy back; only R keeps it"
    },
    {
      "move": "Scale instead of recomputing",
      "how": "If only the frequency changes, scale each reactance: $X_L$ in proportion to $f$, $X_C$ in proportion to $1/f$.",
      "eg": "$X_L = 40\\,\\Omega$ and $X_C = 80\\,\\Omega$ at 50 Hz: they are equal when $f$ is $\\sqrt2$ times larger, about 70.7 Hz.",
      "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"35\" y1=\"160\" x2=\"280\" y2=\"160\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"35\" y1=\"160\" x2=\"35\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"178\" text-anchor=\"end\" class=\"tn\">f (Hz)</text><text x=\"42\" y=\"18\" text-anchor=\"start\" class=\"tn\">X (Ω)</text><line x1=\"35\" y1=\"160\" x2=\"255\" y2=\"50\" class=\"k\"/><text x=\"250\" y=\"42\" text-anchor=\"end\" class=\"tn\">XL</text><polyline points=\"83,26.7 86.1,34.8 89.2,42 92.4,48.4 95.5,54.2 98.6,59.3 101.7,64 104.8,68.3 107.9,72.2 111.1,75.8 114.2,79.2 117.3,82.2 120.4,85.1 123.5,87.7 126.6,90.2 129.8,92.5 132.9,94.6 136,96.6 139.1,98.5 142.2,100.3 145.3,102 148.5,103.6 151.6,105.1 154.7,106.5 157.8,107.9 160.9,109.2 164,110.4 167.2,111.6 170.3,112.7 173.4,113.8 176.5,114.8 179.6,115.7 182.7,116.7 185.9,117.6 189,118.4 192.1,119.3 195.2,120 198.3,120.8 201.4,121.5 204.6,122.3 207.7,122.9 210.8,123.6 213.9,124.2 217,124.8 220.1,125.4 223.3,126 226.4,126.6 229.5,127.1 232.6,127.6 235.7,128.1 238.8,128.6 242,129.1 245.1,129.5 248.2,130 251.3,130.4 254.4,130.8 257.5,131.2 260.7,131.6 263.8,132 266.9,132.4 270,132.8\" class=\"a\"/><text x=\"270\" y=\"122\" text-anchor=\"end\" class=\"to\">XC</text><circle cx=\"148.1\" cy=\"103.4\" r=\"5\" class=\"dot\"/><line x1=\"148.1\" y1=\"110\" x2=\"148.1\" y2=\"160\" class=\"g d\"/><text x=\"148\" y=\"176\" text-anchor=\"middle\" class=\"tg\">70.7 = 50 × √2</text></svg>",
      "cap": "XL grows with f, XC shrinks as 1/f"
    },
    {
      "move": "Check with units",
      "how": "Every reactance must come out in ohm.",
      "eg": "$\\omega L$: per second times V s/A gives V/A, which is ohm. $\\dfrac{1}{\\omega C}$: one over (per second times C/V) gives V s/C, also ohm.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"10\" width=\"60\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"35\" y=\"32\" text-anchor=\"middle\" class=\"tn\">ω</text><text x=\"35\" y=\"48\" text-anchor=\"middle\" class=\"ts\">s⁻¹</text><text x=\"73\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"81\" y=\"10\" width=\"80\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"121\" y=\"32\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"121\" y=\"48\" text-anchor=\"middle\" class=\"ts\">H = V s/A</text><text x=\"170\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"179\" y=\"10\" width=\"116\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"237\" y=\"32\" text-anchor=\"middle\" class=\"tg\">V/A = Ω</text><text x=\"237\" y=\"50\" text-anchor=\"middle\" class=\"ts\">a reactance</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">1/(ωC): 1/(s⁻¹ × C/V) = V s/C = Ω</text></svg>",
      "cap": "ωL comes out in ohm"
    }
  ],
  "checks": [
    "Use rms with rms and peak with peak: 230 V mains is rms, with a peak of about 325 V.",
    "Use $\\omega = 2\\pi f$ in $X_L = \\omega L$ and $X_C = 1/(\\omega C)$; 50 Hz gives $\\omega \\approx 314$ rad/s.",
    "Voltages across series parts add as phasors: check $V^2 = V_R^2 + (V_L - V_C)^2$.",
    "The power factor is between 0 and 1, and an ideal transformer gives $V_pI_p = V_sI_s$."
  ],
  "life": {
    "examples": [
      {
        "title": "rms and peak values",
        "q": "An electric iron is rated 1000 W at 230 V (rms). Find its resistance, the rms current, and the peak values of the current and the voltage.",
        "life": "The 230 V written on an iron or a geyser is an rms value. The mains voltage in an Indian home actually swings between about $+325$ V and $-325$ V, going through 50 full cycles every second.",
        "solve": "The real thing says: 230 V heats the iron as a steady 230 V would, even though the voltage keeps changing. Prove it: $R = \\dfrac{V_{rms}^2}{P} = \\dfrac{230^2}{1000} \\approx 52.9\\,\\Omega$; $I_{rms} = \\dfrac{P}{V_{rms}} \\approx 4.35$ A. Peaks: $I_0 = \\sqrt2 \\times 4.35 \\approx 6.15$ A and $V_0 = \\sqrt2 \\times 230 \\approx 325$ V.",
        "cap": "The rms line sits below the peak by a factor √2",
        "fig": "<svg viewBox=\"0 0 290 180\"><line x1=\"35\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"35\" y1=\"168\" x2=\"35\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"278\" y=\"106\" text-anchor=\"end\" class=\"tn\">t</text><text x=\"42\" y=\"18\" text-anchor=\"start\" class=\"tn\">v</text><polyline points=\"35,90 37.9,84.9 40.8,79.8 43.6,74.8 46.5,69.9 49.4,65.1 52.3,60.5 55.1,56 58,51.8 60.9,47.8 63.8,44 66.6,40.6 69.5,37.4 72.4,34.6 75.3,32.1 78.1,29.9 81,28.2 83.9,26.8 86.8,25.8 89.6,25.2 92.5,25 95.4,25.2 98.3,25.8 101.1,26.8 104,28.2 106.9,29.9 109.8,32.1 112.6,34.6 115.5,37.4 118.4,40.6 121.3,44 124.1,47.8 127,51.8 129.9,56 132.8,60.5 135.6,65.1 138.5,69.9 141.4,74.8 144.3,79.8 147.1,84.9 150,90 152.9,95.1 155.8,100.2 158.6,105.2 161.5,110.1 164.4,114.9 167.3,119.5 170.1,124 173,128.2 175.9,132.2 178.8,136 181.6,139.4 184.5,142.6 187.4,145.4 190.3,147.9 193.1,150.1 196,151.8 198.9,153.2 201.8,154.2 204.6,154.8 207.5,155 210.4,154.8 213.3,154.2 216.1,153.2 219,151.8 221.9,150.1 224.8,147.9 227.6,145.4 230.5,142.6 233.4,139.4 236.3,136 239.1,132.2 242,128.2 244.9,124 247.8,119.5 250.6,114.9 253.5,110.1 256.4,105.2 259.3,100.2 262.1,95.1 265,90\" class=\"k\"/><line x1=\"35\" y1=\"44\" x2=\"270\" y2=\"44\" class=\"g d\"/><text x=\"272\" y=\"40\" text-anchor=\"end\" class=\"tg\">230 V rms</text><circle cx=\"92.5\" cy=\"25\" r=\"4.5\" class=\"dot\"/><text x=\"100\" y=\"22\" text-anchor=\"start\" class=\"to\">+325 V</text><circle cx=\"207.5\" cy=\"155\" r=\"4.5\" class=\"dot\"/><text x=\"222\" y=\"166\" text-anchor=\"start\" class=\"to\">−325 V</text><text x=\"42\" y=\"174\" text-anchor=\"start\" class=\"ts\">1 cycle = 1/50 s</text></svg>"
      },
      {
        "title": "The step-down transformer",
        "q": "An ideal transformer steps 11 kV down to 230 V. Its primary has 5500 turns. Find the number of secondary turns, and the primary current when the secondary supplies 110 A.",
        "life": "The transformer on a pole or a platform near your street takes in power at 11 kV from the distribution line and gives out the low voltage, about 230 V, that houses use.",
        "solve": "The real thing says: fewer turns on the house side, and a small current on the high-voltage side. Prove it: $\\dfrac{N_s}{N_p} = \\dfrac{V_s}{V_p}$ gives $N_s = 5500 \\times \\dfrac{230}{11\\,000} = 115$ turns. Ideal: $V_pI_p = V_sI_s$, so $I_p = \\dfrac{230 \\times 110}{11\\,000} = 2.3$ A.",
        "cap": "Many turns on the 11 kV side, few on the 230 V side",
        "fig": "<svg viewBox=\"0 0 290 170\"><text x=\"50\" y=\"40\" text-anchor=\"middle\" class=\"tn\">11 kV</text><text x=\"50\" y=\"58\" text-anchor=\"middle\" class=\"ts\">2.3 A</text><line x1=\"20\" y1=\"70\" x2=\"110\" y2=\"70\" class=\"k1\"/><line x1=\"20\" y1=\"130\" x2=\"110\" y2=\"130\" class=\"k1\"/><path d=\"M110 70 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10\" class=\"k\"/><line x1=\"126\" y1=\"60\" x2=\"126\" y2=\"140\" class=\"k1\"/><line x1=\"133\" y1=\"60\" x2=\"133\" y2=\"140\" class=\"k1\"/><path d=\"M150 85 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10\" class=\"k\"/><line x1=\"110\" y1=\"130\" x2=\"110\" y2=\"130\" class=\"k1\"/><line x1=\"150\" y1=\"85\" x2=\"270\" y2=\"85\" class=\"k1\"/><line x1=\"150\" y1=\"115\" x2=\"270\" y2=\"115\" class=\"k1\"/><text x=\"85\" y=\"156\" text-anchor=\"middle\" class=\"ts\">5500 turns</text><text x=\"178\" y=\"156\" text-anchor=\"middle\" class=\"ts\">115 turns</text><text x=\"230\" y=\"75\" text-anchor=\"middle\" class=\"tg\">230 V</text><text x=\"230\" y=\"135\" text-anchor=\"middle\" class=\"ts\">110 A</text><text x=\"130\" y=\"30\" text-anchor=\"middle\" class=\"ts\">core</text></svg>"
      },
      {
        "title": "Resonance in an LC circuit",
        "q": "The tuning circuit of a radio has an inductance of $200\\,\\mu\\text{H}$. Over what range must its capacitance vary to tune from 800 kHz to 1200 kHz?",
        "life": "Turning the tuning knob of an AM (medium-wave) radio turns a variable capacitor in an LC circuit. You hear the station whose frequency matches the circuit’s resonant frequency.",
        "solve": "The real thing says: changing $C$ moves the resonant frequency, and a larger $C$ means a lower frequency. Prove it: $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$, so $C = \\dfrac{1}{4\\pi^2 f_0^2 L}$. At 800 kHz, $C \\approx 198$ pF; at 1200 kHz, $C \\approx 88$ pF. So $C$ must vary from about 88 pF to 198 pF.",
        "cap": "The knob changes C, and so the resonant frequency",
        "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"60\" y1=\"40\" x2=\"60\" y2=\"60\" class=\"k1\"/><path d=\"M60 60 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 12\" class=\"k\"/><line x1=\"60\" y1=\"120\" x2=\"60\" y2=\"140\" class=\"k1\"/><text x=\"48\" y=\"94\" text-anchor=\"end\" class=\"tn\">L</text><line x1=\"60\" y1=\"40\" x2=\"160\" y2=\"40\" class=\"k1\"/><line x1=\"60\" y1=\"140\" x2=\"160\" y2=\"140\" class=\"k1\"/><line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"86\" class=\"k1\"/><line x1=\"160\" y1=\"94\" x2=\"160\" y2=\"140\" class=\"k1\"/><line x1=\"146\" y1=\"86\" x2=\"174\" y2=\"86\" class=\"k w3\"/><line x1=\"146\" y1=\"94\" x2=\"174\" y2=\"94\" class=\"k w3\"/><line x1=\"140\" y1=\"110\" x2=\"180\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"188\" y=\"80\" text-anchor=\"start\" class=\"to\">C (knob)</text><text x=\"110\" y=\"165\" text-anchor=\"middle\" class=\"tn\">f₀ = 1/(2π√(LC))</text><text x=\"230\" y=\"120\" text-anchor=\"middle\" class=\"tg\">88 to 198 pF</text><text x=\"230\" y=\"136\" text-anchor=\"middle\" class=\"ts\">1200 to 800 kHz</text></svg>"
      }
    ]
  }
};
