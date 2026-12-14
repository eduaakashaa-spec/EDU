/* Physics Studio (Class 12), Chapter 8 Electromagnetic Waves: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: c = 3 x 10^8 m/s, epsilon_0 = 8.85 x 10^-12 C^2 N^-1 m^-2, mu_0 = 4 pi x 10^-7 T m/A. */
window.TK = {
  "studio": "physics",
  "id": "ch8",
  "model": {
    "name": "Changing field, wave, band",
    "idea": "This chapter rests on one symmetry: a changing magnetic field makes an electric field (Faraday), and a changing electric field makes a magnetic field (Maxwell's displacement current). Each keeps the other going, so the pair travels as a wave that needs no medium. For any question, find which field is changing, apply the wave rules, then place the wave in the spectrum to say what it does.",
    "steps": [
      {
        "k": "Find the changing field",
        "ask": "Which field is changing with time here, E or B, and where?",
        "tip": "In the gap of a charging capacitor no charge flows, but $E$ is growing. That changing electric flux is a displacement current, $I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$."
      },
      {
        "k": "Keep the current continuous",
        "ask": "Does the current in the wire carry on across the gap?",
        "tip": "For a charging capacitor, the displacement current in the gap equals the conduction current in the wires, $I_d = I_c$. That is what makes Ampère's law work everywhere."
      },
      {
        "k": "Fix the directions",
        "ask": "Which way do $\\vec E$, $\\vec B$ and the wave point?",
        "tip": "All three are at right angles to each other, and the wave travels along $\\vec E \\times \\vec B$. That is why EM waves are transverse."
      },
      {
        "k": "Speed, frequency, wavelength",
        "ask": "Is the wave in vacuum, and which of $f$ or $\\lambda$ is given?",
        "tip": "$c = f\\lambda$ with $c = 3 \\times 10^8$ m/s for every band in vacuum. The frequency is set by the source; the speed by the medium."
      },
      {
        "k": "Place it in the spectrum",
        "ask": "Which band is this, and what does that band do to matter?",
        "tip": "Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays: wavelength falls and frequency rises in that order. Uses follow from where the band sits."
      }
    ],
    "cues": [
      [
        "a capacitor is charging: current or field in the gap",
        "displacement current $I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$, equal to the current in the wires"
      ],
      [
        "find the wavelength or frequency of a wave",
        "$c = f\\lambda$ with $c = 3 \\times 10^8$ m/s, then name the band"
      ],
      [
        "direction of $\\vec E$, $\\vec B$ or of travel",
        "all three perpendicular; the wave moves along $\\vec E \\times \\vec B$"
      ],
      [
        "which wave is used for a job (radar, killing germs, bone pictures, remote control)",
        "place the job in the spectrum: microwaves, ultraviolet, X-rays, infrared"
      ],
      [
        "how EM waves are produced",
        "an accelerated (for example, oscillating) charge; the wave has the same frequency as the oscillation"
      ],
      [
        "$E_0$ given, find $B_0$",
        "$B_0 = E_0/c$ in vacuum (in the NCERT text and exercises; also common in JEE)"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"14\" y1=\"95\" x2=\"288\" y2=\"95\" class=\"m\" marker-end=\"url(#am)\"/><polyline points=\"20,95 20.6,97.5 21.3,100 22,102.4 22.7,104.7 23.5,106.9 24.4,108.9 25.4,110.8 26.5,112.4 27.7,113.8 29.1,115 30.6,115.9 32.2,116.6 34,116.9 36,117 38.1,116.8 40.4,116.3 42.8,115.5 45.4,114.5 48.1,113.2 50.9,111.6 53.9,109.9 56.9,107.9 60.1,105.8 63.3,103.6 66.6,101.2 70,98.8 73.3,96.3 76.7,93.7 80,91.2 83.4,88.8 86.7,86.4 89.9,84.2 93.1,82.1 96.1,80.1 99.1,78.4 101.9,76.8 104.6,75.5 107.2,74.5 109.6,73.7 111.9,73.2 114,73 116,73.1 117.8,73.4 119.4,74.1 120.9,75 122.3,76.2 123.5,77.6 124.6,79.2 125.6,81.1 126.5,83.1 127.3,85.3 128,87.6 128.7,90 129.4,92.5 130,95 130.6,97.5 131.3,100 132,102.4 132.7,104.7 133.5,106.9 134.4,108.9 135.4,110.8 136.5,112.4 137.7,113.8 139.1,115 140.6,115.9 142.2,116.6 144,116.9 146,117 148.1,116.8 150.4,116.3 152.8,115.5 155.4,114.5 158.1,113.2 160.9,111.6 163.9,109.9 166.9,107.9 170.1,105.8 173.3,103.6 176.6,101.2 180,98.8 183.3,96.3 186.7,93.7 190,91.2 193.4,88.8 196.7,86.4 199.9,84.2 203.1,82.1 206.1,80.1 209.1,78.4 211.9,76.8 214.6,75.5 217.2,74.5 219.6,73.7 221.9,73.2 224,73 226,73.1 227.8,73.4 229.4,74.1 230.9,75 232.3,76.2 233.5,77.6 234.6,79.2 235.6,81.1 236.5,83.1 237.3,85.3 238,87.6 238.7,90 239.4,92.5 240,95\" class=\"k\"/><polyline points=\"20,95 22,89.5 24,84.1 26,78.9 28,73.8 30,69 32,64.6 34,60.6 36,57 38,53.9 40,51.3 42,49.3 44,48 46,47.2 48,47 50,47.5 52,48.6 54,50.3 56,52.5 58,55.4 60,58.7 62,62.5 64,66.8 66,71.4 68,76.3 70,81.5 72,86.8 74,92.3 76,97.7 78,103.2 80,108.5 82,113.7 84,118.6 86,123.2 88,127.5 90,131.3 92,134.6 94,137.5 96,139.7 98,141.4 100,142.5 102,143 104,142.8 106,142 108,140.7 110,138.7 112,136.1 114,133 116,129.4 118,125.4 120,121 122,116.2 124,111.1 126,105.9 128,100.5 130,95 132,89.5 134,84.1 136,78.9 138,73.8 140,69 142,64.6 144,60.6 146,57 148,53.9 150,51.3 152,49.3 154,48 156,47.2 158,47 160,47.5 162,48.6 164,50.3 166,52.5 168,55.4 170,58.7 172,62.5 174,66.8 176,71.4 178,76.3 180,81.5 182,86.8 184,92.3 186,97.7 188,103.2 190,108.5 192,113.7 194,118.6 196,123.2 198,127.5 200,131.3 202,134.6 204,137.5 206,139.7 208,141.4 210,142.5 212,143 214,142.8 216,142 218,140.7 220,138.7 222,136.1 224,133 226,129.4 228,125.4 230,121 232,116.2 234,111.1 236,105.9 238,100.5 240,95\" class=\"a\"/><line x1=\"47.5\" y1=\"95\" x2=\"47.5\" y2=\"51\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"47.5\" y1=\"95\" x2=\"35.5\" y2=\"117\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"56\" y=\"42\" text-anchor=\"start\" class=\"to\">E</text><text x=\"24\" y=\"134\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"293\" y=\"112\" text-anchor=\"end\" class=\"tg\">travel</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"ts\">changing E makes B, changing B makes E</text><text x=\"150\" y=\"180\" text-anchor=\"middle\" class=\"tn\">E ⊥ B ⊥ travel, speed c in vacuum</text></svg>",
    "cap": "E and B change together, at right angles, and the pair moves along E × B"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why does an electromagnetic wave need both a changing electric field and a changing magnetic field? Could a wave be made of a changing electric field alone?",
      "hint": "What does a changing electric field always produce, by Maxwell's idea? And what does a changing magnetic field always produce, by Faraday's law?",
      "answer": "A changing electric field always produces a magnetic field (the displacement current idea), and a changing magnetic field always produces an electric field (Faraday's law). So a changing E cannot exist alone: it creates a changing B, which creates a changing E further along, and so on. The two fields keep regenerating each other, and that self-sustaining pair moving through space is the electromagnetic wave."
    },
    {
      "type": "predict",
      "q": "A charged particle moves in a straight line at a constant velocity. Predict: does it give out electromagnetic waves?",
      "hint": "What kind of motion of a charge does the chapter say produces radiation? Is constant velocity that kind of motion?",
      "answer": "No. A charge at rest or moving at a steady velocity carries its fields along with it but does not radiate. Only an accelerated charge, for example one oscillating back and forth or going round in a circle, produces electromagnetic waves. An oscillating charge radiates at its own frequency of oscillation."
    },
    {
      "type": "whatif",
      "q": "Charges in a transmitting aerial oscillate at some frequency. What if that frequency is doubled? What happens to the frequency, the speed and the wavelength of the waves sent out into air?",
      "hint": "Which of these three is set by the source, and which is set by the space the wave travels through? Then use $c = f\\lambda$.",
      "answer": "The wave's frequency equals the frequency of the oscillating charges, so it doubles. The speed is set by the medium, so it stays about $3 \\times 10^8$ m/s in air. From $c = f\\lambda$, the wavelength must halve. The wave moves towards the higher-frequency end of the spectrum.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"30\" y1=\"18\" x2=\"30\" y2=\"72\" class=\"k w3\"/><text x=\"20\" y=\"30\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"20\" y=\"66\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"30\" y=\"88\" text-anchor=\"middle\" class=\"tn\">f</text><polyline points=\"42,45 44,42.7 46,40.4 48,38.3 50,36.3 52,34.6 54,33.2 56,32.1 58,31.4 60,31 62,31.1 64,31.5 66,32.3 68,33.5 70,35 72,36.8 74,38.8 76,41 78,43.2 80,45.6 82,47.9 84,50.2 86,52.3 88,54.1 90,55.8 92,57.1 94,58.1 96,58.8 98,59 100,58.8 102,58.3 104,57.4 106,56.2 108,54.6 110,52.7 112,50.7 114,48.5 116,46.2 118,43.8 120,41.5 122,39.3 124,37.3 126,35.4 128,33.8 130,32.6 132,31.7 134,31.2 136,31 138,31.2 140,31.9 142,32.9 144,34.2 146,35.9 148,37.7 150,39.8 152,42.1 154,44.4 156,46.8 158,49 160,51.2 162,53.2 164,55 166,56.5 168,57.7 170,58.5 172,58.9 174,59 176,58.6 178,57.9 180,56.8 182,55.4 184,53.7 186,51.7 188,49.6 190,47.3 192,45 194,42.7 196,40.4 198,38.3 200,36.3 202,34.6 204,33.2 206,32.1 208,31.4 210,31 212,31.1 214,31.5 216,32.3 218,33.5 220,35 222,36.8 224,38.8 226,41 228,43.2 230,45.6 232,47.9 234,50.2 236,52.3 238,54.1 240,55.8 242,57.1 244,58.1 246,58.8 248,59 250,58.8 252,58.3 254,57.4 256,56.2 258,54.6 260,52.7 262,50.7 264,48.5 266,46.2 268,43.8 270,41.5\" class=\"k1\"/><path d=\"M60.75 22v6 M135.75 22v6 M60.75 25h75\" class=\"a\"/><text x=\"98\" y=\"18\" text-anchor=\"middle\" class=\"to\">λ</text><line x1=\"30\" y1=\"104\" x2=\"30\" y2=\"158\" class=\"k w3\"/><text x=\"20\" y=\"116\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"20\" y=\"152\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"42\" y=\"136\" text-anchor=\"start\" class=\"to\">2f</text><text x=\"160\" y=\"126\" text-anchor=\"middle\" class=\"tn\">speed = ?</text><text x=\"160\" y=\"146\" text-anchor=\"middle\" class=\"tn\">λ = ?</text></svg>",
      "cap": "The source sets f. What happens to the speed and to λ when f doubles?"
    },
    {
      "type": "flaw",
      "q": "A student says: \"While a capacitor is charging, no charge crosses the gap between the plates, so there is no magnetic field around the gap.\" Where is the flaw?",
      "hint": "Is anything changing in the gap while the capacitor charges? What did Maxwell say a changing electric flux is equivalent to?",
      "answer": "While the capacitor charges, the electric field in the gap keeps growing, so the electric flux is changing. Maxwell showed that a changing electric flux acts like a current, the displacement current $\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$, and it produces a magnetic field just as a real current does. In the gap it equals the current in the wires, so there is a magnetic field around the gap, curling round it like the field around the wire.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"10\" y1=\"85\" x2=\"125\" y2=\"85\" class=\"k\"/><line x1=\"171\" y1=\"85\" x2=\"280\" y2=\"85\" class=\"k\"/><line x1=\"40\" y1=\"70\" x2=\"85\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"62\" y=\"60\" text-anchor=\"middle\" class=\"to\">I</text><line x1=\"205\" y1=\"70\" x2=\"250\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"228\" y=\"60\" text-anchor=\"middle\" class=\"to\">I</text><rect x=\"125\" y=\"35\" width=\"6\" height=\"100\" class=\"ink\"/><rect x=\"165\" y=\"35\" width=\"6\" height=\"100\" class=\"ink\"/><text x=\"118\" y=\"30\" text-anchor=\"middle\" class=\"tr\">+q</text><text x=\"180\" y=\"30\" text-anchor=\"middle\" class=\"tn\">−q</text><line x1=\"133\" y1=\"52\" x2=\"162\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"133\" y1=\"74\" x2=\"162\" y2=\"74\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"133\" y1=\"96\" x2=\"162\" y2=\"96\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"133\" y1=\"118\" x2=\"162\" y2=\"118\" class=\"k1\" marker-end=\"url(#ar)\"/><ellipse cx=\"148\" cy=\"85\" rx=\"12\" ry=\"68\" class=\"m d\"/><text x=\"148\" y=\"168\" text-anchor=\"middle\" class=\"to\">loop round the gap: B here?</text></svg>",
      "cap": "No charge crosses the gap, but the field in it is growing"
    },
    {
      "type": "compare",
      "q": "Compare sound waves in air with electromagnetic waves: what do they need to travel, which way do they vibrate, and how fast do they go?",
      "hint": "Can sound cross a vacuum? Can light? For each wave, what is actually vibrating, and is it along the direction of travel or across it?",
      "answer": "Sound in air is a longitudinal wave: air molecules vibrate back and forth along the direction of travel, so it needs a medium and cannot cross a vacuum; its speed in air is about 340 m/s. An EM wave is transverse: the electric and magnetic fields vibrate at right angles to the direction of travel. It needs no medium, crosses vacuum at $3 \\times 10^8$ m/s, and, because it is transverse, it can be polarised, which sound in air cannot."
    },
    {
      "type": "real",
      "q": "Too much ultraviolet light from the Sun causes sunburn, yet radio waves pass through our bodies all day with no such effect. Why?",
      "hint": "Where are these two bands in the spectrum? How does the energy that the wave can deliver in one tiny packet change with frequency?",
      "answer": "Ultraviolet has a frequency millions of times higher than radio waves. Light delivers its energy in tiny packets (photons, met in Chapter 11) whose energy is proportional to frequency, so each ultraviolet packet carries enough energy to break chemical bonds in the molecules of skin cells, which damages them. A radio-wave packet carries far too little energy to do that. This is also why the ozone layer, which absorbs most of the Sun's ultraviolet, matters so much.",
      "fig": "<svg viewBox=\"0 0 300 135\"><rect x=\"15\" y=\"30\" width=\"62\" height=\"26\" class=\"fo\"/><rect x=\"77\" y=\"30\" width=\"42\" height=\"26\" class=\"fs\"/><rect x=\"119\" y=\"30\" width=\"30\" height=\"26\" class=\"fs\"/><rect x=\"149\" y=\"30\" width=\"22\" height=\"26\" class=\"fs\"/><rect x=\"171\" y=\"30\" width=\"34\" height=\"26\" class=\"fo\"/><rect x=\"205\" y=\"30\" width=\"40\" height=\"26\" class=\"fs\"/><rect x=\"245\" y=\"30\" width=\"40\" height=\"26\" class=\"fs\"/><rect x=\"15\" y=\"30\" width=\"270\" height=\"26\" class=\"k1\"/><path d=\"M77 30v26 M119 30v26 M149 30v26 M171 30v26 M205 30v26 M245 30v26\" class=\"k1\"/><text x=\"46\" y=\"47\" text-anchor=\"middle\" class=\"to\">radio</text><text x=\"98\" y=\"47\" text-anchor=\"middle\" class=\"ts\">micro</text><text x=\"134\" y=\"47\" text-anchor=\"middle\" class=\"ts\">IR</text><text x=\"188\" y=\"47\" text-anchor=\"middle\" class=\"to\">UV</text><text x=\"225\" y=\"47\" text-anchor=\"middle\" class=\"ts\">X</text><text x=\"265\" y=\"47\" text-anchor=\"middle\" class=\"ts\">γ</text><text x=\"160\" y=\"22\" text-anchor=\"middle\" class=\"ts\">visible</text><line x1=\"160\" y1=\"25\" x2=\"160\" y2=\"30\" class=\"m\"/><line x1=\"20\" y1=\"76\" x2=\"280\" y2=\"76\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">frequency rises, wavelength falls</text><text x=\"15\" y=\"110\" text-anchor=\"start\" class=\"tn\">radio: up to about 10⁹ Hz</text><text x=\"285\" y=\"128\" text-anchor=\"end\" class=\"tn\">UV: about 10¹⁵ Hz</text></svg>",
      "cap": "Where the two bands sit in the spectrum"
    },
    {
      "type": "real",
      "q": "Food in a microwave oven gets hot, but a dry glass bowl holding it often stays only warm. Why the difference?",
      "hint": "What is in most food that is not in dry glass? What do microwaves at the oven's frequency do to those molecules?",
      "answer": "Most food contains water, and water absorbs microwaves of the oven's frequency well. The changing electric field of the wave keeps twisting the water molecules back and forth, and this jostling raises the temperature of the food. Dry glass contains almost no water and absorbs very little of the microwave energy, so it heats mainly by contact with the hot food.",
      "fig": "<svg viewBox=\"0 0 280 165\"><rect x=\"20\" y=\"10\" width=\"240\" height=\"135\" rx=\"6\" class=\"k\"/><polyline points=\"95,20 98.5,22 100,24 98.5,26 95,28 91.5,30 90,32 91.5,34 95,36 98.5,38 100,40 98.5,42 95,44 91.5,46 90,48 91.5,50 95,52 98.5,54 100,56 98.5,58 95,60 91.5,62 90,64 91.5,66 95,68 98.5,70\" class=\"a\" marker-end=\"url(#ao)\"/><polyline points=\"125,20 128.5,22 130,24 128.5,26 125,28 121.5,30 120,32 121.5,34 125,36 128.5,38 130,40 128.5,42 125,44 121.5,46 120,48 121.5,50 125,52 128.5,54 130,56 128.5,58 125,60 121.5,62 120,64 121.5,66 125,68 128.5,70\" class=\"a\" marker-end=\"url(#ao)\"/><polyline points=\"155,20 158.5,22 160,24 158.5,26 155,28 151.5,30 150,32 151.5,34 155,36 158.5,38 160,40 158.5,42 155,44 151.5,46 150,48 151.5,50 155,52 158.5,54 160,56 158.5,58 155,60 151.5,62 150,64 151.5,66 155,68 158.5,70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"166\" y=\"44\" text-anchor=\"start\" class=\"to\">microwaves</text><path d=\"M86 82 L194 82 L176 128 L104 128 Z\" class=\"fs\"/><path d=\"M93 82 L187 82 L180 100 L100 100 Z\" class=\"fo\"/><path d=\"M86 82 L194 82 L176 128 L104 128 Z\" class=\"k\"/><text x=\"140\" y=\"95\" text-anchor=\"middle\" class=\"to\">wet food</text><text x=\"140\" y=\"119\" text-anchor=\"middle\" class=\"tn\">dry glass</text><text x=\"140\" y=\"160\" text-anchor=\"middle\" class=\"ts\">food has water, glass has almost none</text></svg>",
      "cap": "Same waves, same time: which one gets hot?"
    },
    {
      "type": "predict",
      "q": "A greenhouse has a glass roof. Sunlight passes in and warms the soil. Predict whether the heat given out by the warm soil escapes through the glass as easily as the sunlight came in.",
      "hint": "The Sun is very hot and the soil is only at about room temperature. In which part of the spectrum does each one radiate most? Does glass treat all wavelengths the same way?",
      "answer": "It does not escape easily. The very hot Sun gives out mostly visible and near-infrared light, which passes through glass. The warm soil radiates at much longer infrared wavelengths, and glass absorbs most of that long-wavelength infrared instead of letting it through. So energy comes in easily but has trouble getting out, and the inside warms up. Gases such as carbon dioxide do the same for the whole Earth: the greenhouse effect.",
      "fig": "<svg viewBox=\"0 0 290 180\"><circle cx=\"32\" cy=\"30\" r=\"16\" class=\"dot\"/><path d=\"M100 100 L185 50 L270 100\" class=\"k1\"/><path d=\"M100 100 V150 M270 100 V150\" class=\"k1\"/><text x=\"252\" y=\"66\" text-anchor=\"start\" class=\"tn\">glass</text><rect x=\"100\" y=\"142\" width=\"170\" height=\"10\" class=\"fs\"/><line x1=\"20\" y1=\"152\" x2=\"280\" y2=\"152\" class=\"k\"/><text x=\"185\" y=\"170\" text-anchor=\"middle\" class=\"ts\">warm soil</text><line x1=\"48\" y1=\"40\" x2=\"150\" y2=\"138\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"8\" y=\"104\" text-anchor=\"start\" class=\"to\">visible and</text><text x=\"8\" y=\"120\" text-anchor=\"start\" class=\"to\">near infrared</text><polyline points=\"232,138 236.3,136 236.3,134 232,132 227.7,130 227.7,128 232,126 236.3,124 236.3,122 232,120 227.7,118 227.7,116 232,114 236.3,112 236.3,110 232,108 227.7,106 227.7,104 232,102 236.3,100 236.3,98 232,96 227.7,94 227.7,92\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"222\" y=\"118\" text-anchor=\"end\" class=\"tn\">long</text><text x=\"222\" y=\"132\" text-anchor=\"end\" class=\"tn\">infrared</text><text x=\"222\" y=\"98\" text-anchor=\"end\" class=\"to\">?</text></svg>",
      "cap": "Sunlight comes in through the glass. Can the soil's heat get out as easily?"
    }
  ],
  "worked": [
    {
      "title": "Why Maxwell added the displacement current",
      "level": "Board 3 marks (concept and derivation) · JEE Main (full Ampère-Maxwell law)",
      "q": "Show that Ampère's circuital law, $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I$, gives two different answers for the same loop near a charging parallel-plate capacitor. Then show that adding a displacement current $I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$ removes the problem, and that $I_d$ equals the conduction current $I$.",
      "hard": "The difficulty is not the algebra. It is seeing that Ampère's law lets you choose any surface bounded by the loop, and that two good surfaces disagree.",
      "steps": [
        {
          "move": "Picture",
          "think": "A wire carrying current $I$ into one plate of a capacitor. A circular loop around the wire, just before the plate. Ampère's law needs the current through a surface whose edge is this loop.",
          "write": "Loop around the wire near the plate; current $I$ charging the plate."
        },
        {
          "move": "Reason",
          "think": "Surface 1: a flat disc filling the loop. The wire pierces it, so the current through it is $I$. Surface 2: a pot shape with the same rim, bulging out between the plates. No wire passes through it, and no charge crosses the gap, so the current through it is zero.",
          "write": "Surface 1: $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I$. Surface 2: $\\oint \\vec B \\cdot d\\vec l = 0$. Same loop, two answers.",
          "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"10\" y1=\"80\" x2=\"170\" y2=\"80\" class=\"k\"/><line x1=\"216\" y1=\"80\" x2=\"292\" y2=\"80\" class=\"k\"/><rect x=\"170\" y=\"30\" width=\"6\" height=\"100\" class=\"ink\"/><rect x=\"210\" y=\"30\" width=\"6\" height=\"100\" class=\"ink\"/><ellipse cx=\"110\" cy=\"80\" rx=\"10\" ry=\"34\" class=\"fn\"/><ellipse cx=\"110\" cy=\"80\" rx=\"10\" ry=\"34\" class=\"k\"/><path d=\"M110 46 C150 46 192 40 192 80 C192 120 150 114 110 114\" class=\"a d\"/><line x1=\"24\" y1=\"66\" x2=\"64\" y2=\"66\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"44\" y=\"56\" text-anchor=\"middle\" class=\"to\">I</text><text x=\"110\" y=\"20\" text-anchor=\"middle\" class=\"tn\">S1 (flat disc): current I</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"to\">S2 (through the gap): current 0</text></svg>",
          "cap": "Same rim, two surfaces: the wire pierces one, the other passes through the gap"
        },
        {
          "move": "Idea",
          "think": "Something is going on in the gap that the law has missed. Between the plates, the electric field is growing while the capacitor charges. Maxwell's idea: a changing electric flux counts as a current.",
          "write": "Add $I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$: $\\oint \\vec B \\cdot d\\vec l = \\mu_0(I + I_d)$"
        },
        {
          "move": "Do",
          "think": "Find the flux in the gap. With charge $q$ on plates of area $A$, the field is $q/(\\varepsilon_0 A)$, so the flux is field times area.",
          "write": "$E = \\dfrac{q}{\\varepsilon_0 A}$, $\\Phi_E = EA = \\dfrac{q}{\\varepsilon_0}$"
        },
        {
          "move": "Do",
          "think": "Now the displacement current. The $\\varepsilon_0$ cancels and the rate of change of charge on the plate is just the current in the wire.",
          "write": "$I_d = \\varepsilon_0\\dfrac{d}{dt}\\left(\\dfrac{q}{\\varepsilon_0}\\right) = \\dfrac{dq}{dt} = I$",
          "fig": "<svg viewBox=\"0 0 300 120\"><line x1=\"10\" y1=\"60\" x2=\"130\" y2=\"60\" class=\"k\"/><line x1=\"176\" y1=\"60\" x2=\"292\" y2=\"60\" class=\"k\"/><rect x=\"130\" y=\"15\" width=\"6\" height=\"90\" class=\"ink\"/><rect x=\"170\" y=\"15\" width=\"6\" height=\"90\" class=\"ink\"/><line x1=\"30\" y1=\"46\" x2=\"90\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"60\" y=\"36\" text-anchor=\"middle\" class=\"to\">I</text><line x1=\"200\" y1=\"46\" x2=\"260\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"230\" y=\"36\" text-anchor=\"middle\" class=\"to\">I</text><line x1=\"139\" y1=\"40\" x2=\"164\" y2=\"40\" class=\"g d\" marker-end=\"url(#ag)\"/><line x1=\"139\" y1=\"60\" x2=\"164\" y2=\"60\" class=\"g d\" marker-end=\"url(#ag)\"/><line x1=\"139\" y1=\"80\" x2=\"164\" y2=\"80\" class=\"g d\" marker-end=\"url(#ag)\"/><text x=\"152\" y=\"114\" text-anchor=\"middle\" class=\"tg\">gap: I<tspan dy=\"3\" class=\"ts\">d</tspan><tspan dy=\"-3\"> = dq/dt = I</tspan></text></svg>",
          "cap": "Conduction current in the wires, an equal displacement current in the gap"
        },
        {
          "move": "Check",
          "think": "Surface 1 has $I$ and no changing flux; surface 2 has no $I$ but $I_d = I$. Both now give $\\mu_0 I$. And when the capacitor is fully charged, $q$ stops changing, so both $I$ and $I_d$ are zero. Consistent.",
          "write": "Surface 1: $\\mu_0 I$; Surface 2: $\\mu_0 I_d = \\mu_0 I$ ✓"
        }
      ],
      "answer": "Without $I_d$ the flat surface gives $\\mu_0 I$ and the surface through the gap gives 0. With $\\oint \\vec B \\cdot d\\vec l = \\mu_0(I + I_d)$ and $I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt} = \\dfrac{dq}{dt} = I$, both surfaces give $\\mu_0 I$. The current is continuous: conduction current in the wires, displacement current in the gap.",
      "carry": "When a law gives two answers for the same situation, the law is missing a piece. Look for what is changing where the answers disagree.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"10\" y1=\"80\" x2=\"170\" y2=\"80\" class=\"k\"/><line x1=\"216\" y1=\"80\" x2=\"292\" y2=\"80\" class=\"k\"/><rect x=\"170\" y=\"30\" width=\"6\" height=\"100\" class=\"ink\"/><rect x=\"210\" y=\"30\" width=\"6\" height=\"100\" class=\"ink\"/><text x=\"163\" y=\"24\" text-anchor=\"middle\" class=\"tr\">+q</text><text x=\"225\" y=\"24\" text-anchor=\"middle\" class=\"tn\">−q</text><line x1=\"24\" y1=\"66\" x2=\"64\" y2=\"66\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"44\" y=\"56\" text-anchor=\"middle\" class=\"to\">I</text><ellipse cx=\"110\" cy=\"80\" rx=\"10\" ry=\"34\" class=\"k\"/><text x=\"110\" y=\"132\" text-anchor=\"middle\" class=\"tn\">loop</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"ts\">Ampère: ∮B·dl = μ₀ × (current through a surface)</text></svg>",
      "cap": "One loop, and the capacitor it sits beside"
    },
    {
      "title": "Displacement current in a charging capacitor",
      "level": "Board 3 marks · JEE Main",
      "q": "A parallel-plate capacitor has circular plates of radius $10$ cm, $2.0$ mm apart, with air between them. It is being charged by a steady current of $0.20$ A. Find (a) its capacitance, (b) the rate at which the voltage across it rises, and (c) the displacement current between the plates. (d) Find the magnetic field between the plates at the rim of the plates. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}$ and $\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A.",
      "hard": "Part (c) looks as if it needs a long calculation of the changing field, but it is the same as the current in the wires. Part (d) uses Ampère's law with the displacement current in place of a wire.",
      "steps": [
        {
          "move": "Read",
          "think": "Radius, gap and charging current are given. Convert everything to SI first.",
          "write": "$r = 0.10$ m, $d = 2.0 \\times 10^{-3}$ m, $I = 0.20$ A; $A = \\pi r^2 = 0.0314\\text{ m}^2$"
        },
        {
          "move": "Do",
          "think": "Capacitance of a parallel-plate capacitor in air.",
          "write": "$C = \\dfrac{\\varepsilon_0 A}{d} = \\dfrac{8.85 \\times 10^{-12} \\times 0.0314}{2.0 \\times 10^{-3}} \\approx 1.39 \\times 10^{-10}\\text{ F}$ (139 pF)"
        },
        {
          "move": "Do",
          "think": "Since $q = CV$, the current $I = dq/dt = C\\,dV/dt$.",
          "write": "$\\dfrac{dV}{dt} = \\dfrac{I}{C} = \\dfrac{0.20}{1.39 \\times 10^{-10}} \\approx 1.44 \\times 10^{9}\\text{ V/s}$"
        },
        {
          "move": "Reason",
          "think": "The displacement current in the gap equals the conduction current in the wires. Let me confirm: $\\varepsilon_0 A\\,dE/dt$ with $E = V/d$ is $\\dfrac{\\varepsilon_0 A}{d}\\dfrac{dV}{dt} = C\\dfrac{dV}{dt} = I$.",
          "write": "$I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt} = C\\dfrac{dV}{dt} = 0.20\\text{ A}$"
        },
        {
          "move": "Do",
          "think": "Part (d), JEE level: take a circle of radius $r$ at the rim, between the plates. All of $I_d$ passes through it, so Ampère's law with $I_d$ works like a wire of current $I_d$.",
          "write": "$B \\times 2\\pi r = \\mu_0 I_d \\Rightarrow B = \\dfrac{\\mu_0 I_d}{2\\pi r} = \\dfrac{4\\pi \\times 10^{-7} \\times 0.20}{2\\pi \\times 0.10} = 4.0 \\times 10^{-7}\\text{ T}$",
          "fig": "<svg viewBox=\"0 0 300 175\"><circle cx=\"110\" cy=\"85\" r=\"55\" class=\"fn\"/><circle cx=\"110\" cy=\"85\" r=\"55\" class=\"k1\"/><circle cx=\"110\" cy=\"65\" r=\"6\" class=\"k1\"/><circle cx=\"110\" cy=\"65\" r=\"1.8\" class=\"ink\"/><circle cx=\"90\" cy=\"85\" r=\"6\" class=\"k1\"/><circle cx=\"90\" cy=\"85\" r=\"1.8\" class=\"ink\"/><circle cx=\"130\" cy=\"85\" r=\"6\" class=\"k1\"/><circle cx=\"130\" cy=\"85\" r=\"1.8\" class=\"ink\"/><circle cx=\"110\" cy=\"105\" r=\"6\" class=\"k1\"/><circle cx=\"110\" cy=\"105\" r=\"1.8\" class=\"ink\"/><polyline points=\"172,74.1 171.5,71.5 170.9,69 170.2,66.6 169.4,64.1 168.5,61.7 167.6,59.4 166.5,57.1 165.3,54.8 164,52.6 162.6,50.4 161.2,48.3 159.6,46.2 158,44.2 156.3,42.3 154.5,40.5 152.7,38.7 150.8,37 148.8,35.4 146.7,33.8 144.6,32.4 142.4,31 140.2,29.7 137.9,28.5 135.6,27.4 133.3,26.5 130.9,25.6 128.4,24.8 126,24.1 123.5,23.5 120.9,23\" class=\"a\" marker-end=\"url(#ao)\"/><polyline points=\"48,95.9 48.5,98.5 49.1,101 49.8,103.4 50.6,105.9 51.5,108.3 52.4,110.6 53.5,112.9 54.7,115.2 56,117.4 57.4,119.6 58.8,121.7 60.4,123.8 62,125.8 63.7,127.7 65.5,129.5 67.3,131.3 69.2,133 71.2,134.6 73.3,136.2 75.4,137.6 77.6,139 79.8,140.3 82.1,141.5 84.4,142.6 86.7,143.5 89.1,144.4 91.6,145.2 94,145.9 96.5,146.5 99.1,147\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"178\" y=\"40\" text-anchor=\"start\" class=\"to\">B</text><line x1=\"110\" y1=\"85\" x2=\"149\" y2=\"46\" class=\"m d\"/><text x=\"124\" y=\"52\" text-anchor=\"end\" class=\"tn\">r</text><text x=\"180\" y=\"92\" text-anchor=\"start\" class=\"tn\">I<tspan dy=\"3\" class=\"ts\">d</tspan><tspan dy=\"-3\"> = 0.20 A</tspan></text><text x=\"180\" y=\"108\" text-anchor=\"start\" class=\"ts\">out of the page</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"tg\">B × 2πr = μ₀I<tspan dy=\"3\" class=\"ts\">d</tspan><tspan dy=\"-3\"></tspan></text></svg>",
          "cap": "End view: the displacement current comes out of the page over the plate area, and B circles it at the rim"
        },
        {
          "move": "Check",
          "think": "Units: $\\varepsilon_0 A/d$ is in farad; A divided by F gives V/s. The field at the rim equals the field the wire itself would make at 10 cm, which makes sense because the same current passes through both circles.",
          "write": "$\\dfrac{\\text{A}}{\\text{F}} = \\dfrac{\\text{C/s}}{\\text{C/V}} = \\text{V/s}$ ✓"
        }
      ],
      "answer": "(a) $C \\approx 1.39 \\times 10^{-10}$ F (139 pF). (b) $dV/dt \\approx 1.44 \\times 10^{9}$ V/s. (c) $I_d = 0.20$ A, equal to the charging current. (d) $B = 4.0 \\times 10^{-7}$ T at the rim of the plates.",
      "carry": "For a charging capacitor, $I_d = C\\,dV/dt = I$. Treat the displacement current exactly like a real current when you use Ampère's law.",
      "fig": "<svg viewBox=\"0 0 300 168\"><line x1=\"10\" y1=\"80\" x2=\"137\" y2=\"80\" class=\"k\"/><line x1=\"163\" y1=\"80\" x2=\"292\" y2=\"80\" class=\"k\"/><rect x=\"137\" y=\"25\" width=\"6\" height=\"110\" class=\"ink\"/><rect x=\"157\" y=\"25\" width=\"6\" height=\"110\" class=\"ink\"/><line x1=\"30\" y1=\"66\" x2=\"80\" y2=\"66\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"55\" y=\"56\" text-anchor=\"middle\" class=\"to\">I = 0.20 A</text><path d=\"M180 80 V25 M175 80h10 M175 25h10\" class=\"m\"/><text x=\"188\" y=\"56\" text-anchor=\"start\" class=\"tn\">r = 10 cm</text><path d=\"M143 146 h14 M143 141v10 M157 141v10\" class=\"m\"/><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"ts\">d = 2.0 mm (not to scale)</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"ts\">air</text></svg>",
      "cap": "Circular plates, radius 10 cm, 2.0 mm apart, charged at 0.20 A"
    },
    {
      "title": "Reading a wave from its equation",
      "level": "JEE Main",
      "q": "The electric field of an electromagnetic wave in vacuum is $E_y = 60\\sin(0.50 \\times 10^{3}\\,x + 1.5 \\times 10^{11}\\,t)$ V/m, with $x$ in metres and $t$ in seconds. Find the wavelength, the frequency, the direction of travel and the band it belongs to. Then write the magnetic field of the wave.",
      "hard": "The plus sign inside the sine is easy to misread, and finding the direction of $\\vec B$ needs the cross product rule, not a guess.",
      "steps": [
        {
          "move": "Read",
          "think": "Compare with $E_0\\sin(kx + \\omega t)$. So $k$, $\\omega$ and $E_0$ can be read off directly.",
          "write": "$E_0 = 60$ V/m, $k = 5.0 \\times 10^{2}\\text{ m}^{-1}$, $\\omega = 1.5 \\times 10^{11}\\text{ rad/s}$"
        },
        {
          "move": "Do",
          "think": "Wavelength from $k$, frequency from $\\omega$. Then check the speed is $c$.",
          "write": "$\\lambda = \\dfrac{2\\pi}{k} \\approx 1.26 \\times 10^{-2}\\text{ m}$; $f = \\dfrac{\\omega}{2\\pi} \\approx 2.39 \\times 10^{10}\\text{ Hz}$; $\\dfrac{\\omega}{k} = 3.0 \\times 10^{8}$ m/s"
        },
        {
          "move": "Reason",
          "think": "The phase is $kx + \\omega t$. To keep the phase fixed as $t$ grows, $x$ must decrease. So the wave moves along $-x$. A wavelength of about 1.3 cm is between 1 mm and 0.1 m, so it is a microwave.",
          "write": "Travels along $-x$; band: microwaves.",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"15\" y1=\"70\" x2=\"288\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"284\" y=\"62\" text-anchor=\"end\" class=\"tn\">x</text><polyline points=\"20,70 22,66.3 24,62.7 26,59.2 28,55.8 30,52.5 32,49.4 34,46.6 36,44 38,41.7 40,39.7 42,38 44,36.7 46,35.8 48,35.2 50,35 52,35.2 54,35.8 56,36.7 58,38 60,39.7 62,41.7 64,44 66,46.6 68,49.4 70,52.5 72,55.8 74,59.2 76,62.7 78,66.3 80,70 82,73.7 84,77.3 86,80.8 88,84.2 90,87.5 92,90.6 94,93.4 96,96 98,98.3 100,100.3 102,102 104,103.3 106,104.2 108,104.8 110,105 112,104.8 114,104.2 116,103.3 118,102 120,100.3 122,98.3 124,96 126,93.4 128,90.6 130,87.5 132,84.2 134,80.8 136,77.3 138,73.7 140,70 142,66.3 144,62.7 146,59.2 148,55.8 150,52.5 152,49.4 154,46.6 156,44 158,41.7 160,39.7 162,38 164,36.7 166,35.8 168,35.2 170,35 172,35.2 174,35.8 176,36.7 178,38 180,39.7 182,41.7 184,44 186,46.6 188,49.4 190,52.5 192,55.8 194,59.2 196,62.7 198,66.3 200,70 202,73.7 204,77.3 206,80.8 208,84.2 210,87.5 212,90.6 214,93.4 216,96 218,98.3 220,100.3 222,102 224,103.3 226,104.2 228,104.8 230,105 232,104.8 234,104.2 236,103.3 238,102 240,100.3 242,98.3 244,96 246,93.4 248,90.6 250,87.5 252,84.2 254,80.8 256,77.3 258,73.7 260,70 262,66.3 264,62.7 266,59.2 268,55.8 270,52.5\" class=\"a\"/><polyline points=\"20,39.7 22,38 24,36.7 26,35.8 28,35.2 30,35 32,35.2 34,35.8 36,36.7 38,38 40,39.7 42,41.7 44,44 46,46.6 48,49.4 50,52.5 52,55.8 54,59.2 56,62.7 58,66.3 60,70 62,73.7 64,77.3 66,80.8 68,84.2 70,87.5 72,90.6 74,93.4 76,96 78,98.3 80,100.3 82,102 84,103.3 86,104.2 88,104.8 90,105 92,104.8 94,104.2 96,103.3 98,102 100,100.3 102,98.3 104,96 106,93.4 108,90.6 110,87.5 112,84.2 114,80.8 116,77.3 118,73.7 120,70 122,66.3 124,62.7 126,59.2 128,55.8 130,52.5 132,49.4 134,46.6 136,44 138,41.7 140,39.7 142,38 144,36.7 146,35.8 148,35.2 150,35 152,35.2 154,35.8 156,36.7 158,38 160,39.7 162,41.7 164,44 166,46.6 168,49.4 170,52.5 172,55.8 174,59.2 176,62.7 178,66.3 180,70 182,73.7 184,77.3 186,80.8 188,84.2 190,87.5 192,90.6 194,93.4 196,96 198,98.3 200,100.3 202,102 204,103.3 206,104.2 208,104.8 210,105 212,104.8 214,104.2 216,103.3 218,102 220,100.3 222,98.3 224,96 226,93.4 228,90.6 230,87.5 232,84.2 234,80.8 236,77.3 238,73.7 240,70 242,66.3 244,62.7 246,59.2 248,55.8 250,52.5 252,49.4 254,46.6 256,44 258,41.7 260,39.7 262,38 264,36.7 266,35.8 268,35.2 270,35\" class=\"k1 d\"/><line x1=\"50\" y1=\"24\" x2=\"30\" y2=\"24\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"56\" y=\"28\" text-anchor=\"start\" class=\"tg\">crest moves to −x</text><text x=\"20\" y=\"132\" text-anchor=\"start\" class=\"to\">orange: t = 0</text><text x=\"280\" y=\"132\" text-anchor=\"end\" class=\"tn\">dashed: a moment later</text></svg>",
          "cap": "Phase kx + ωt: as t grows, the same crest sits at a smaller x"
        },
        {
          "move": "Do",
          "think": "Size of B: divide by $c$. Direction: when $\\vec E$ is along $+y$, $\\vec E \\times \\vec B$ must point along $-x$. Since $\\hat y \\times \\hat z = +\\hat x$, I need $\\vec B$ along $-z$ at that instant.",
          "write": "$B_0 = \\dfrac{E_0}{c} = \\dfrac{60}{3.0 \\times 10^{8}} = 2.0 \\times 10^{-7}\\text{ T}$; $B_z = -2.0 \\times 10^{-7}\\sin(0.50 \\times 10^{3}\\,x + 1.5 \\times 10^{11}\\,t)$ T",
          "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"140\" y1=\"95\" x2=\"250\" y2=\"95\" class=\"m d\"/><text x=\"256\" y=\"99\" text-anchor=\"start\" class=\"ts\">+x</text><line x1=\"140\" y1=\"95\" x2=\"92\" y2=\"143\" class=\"m d\"/><text x=\"86\" y=\"156\" text-anchor=\"middle\" class=\"ts\">+z</text><line x1=\"140\" y1=\"95\" x2=\"140\" y2=\"22\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"28\" text-anchor=\"start\" class=\"to\">E (+y)</text><line x1=\"140\" y1=\"95\" x2=\"50\" y2=\"95\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"46\" y=\"86\" text-anchor=\"start\" class=\"tg\">travel (−x)</text><line x1=\"140\" y1=\"95\" x2=\"186\" y2=\"49\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"192\" y=\"50\" text-anchor=\"start\" class=\"tn\">B (−z)</text><text x=\"205\" y=\"165\" text-anchor=\"middle\" class=\"tn\">ŷ × (−ẑ) = −x̂</text></svg>",
          "cap": "E along +y and travel along −x need B along −z"
        },
        {
          "move": "Check",
          "think": "$\\hat y \\times (-\\hat z) = -\\hat x$, the direction of travel. $E$ and $B$ have the same phase, as they must in a travelling wave. $f \\lambda = 2.39 \\times 10^{10} \\times 1.26 \\times 10^{-2} \\approx 3.0 \\times 10^{8}$ m/s.",
          "write": "$\\hat y \\times (-\\hat z) = -\\hat x$ ✓"
        }
      ],
      "answer": "$\\lambda \\approx 1.26$ cm, $f \\approx 2.39 \\times 10^{10}$ Hz (about 24 GHz), travelling along $-x$: a microwave. $B_z = -2.0 \\times 10^{-7}\\sin(0.50 \\times 10^{3}\\,x + 1.5 \\times 10^{11}\\,t)$ T, so $B_0 = 2.0 \\times 10^{-7}$ T.",
      "carry": "In $\\sin(kx \\pm \\omega t)$, a minus sign means travel along $+x$ and a plus sign along $-x$. Then fix $\\vec B$ so that $\\vec E \\times \\vec B$ points the way the wave goes.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"20\" y1=\"80\" x2=\"285\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"140\" x2=\"150\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"80\" x2=\"112\" y2=\"118\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"282\" y=\"72\" text-anchor=\"end\" class=\"tn\">x</text><text x=\"158\" y=\"18\" text-anchor=\"start\" class=\"tn\">y</text><text x=\"106\" y=\"130\" text-anchor=\"middle\" class=\"tn\">z</text><polyline points=\"30,80 32,75.8 34,71.7 36,67.6 38,63.7 40,60 42,56.5 44,53.2 46,50.3 48,47.6 50,45.4 52,43.5 54,42 56,40.9 58,40.2 60,40 62,40.2 64,40.9 66,42 68,43.5 70,45.4 72,47.6 74,50.3 76,53.2 78,56.5 80,60 82,63.7 84,67.6 86,71.7 88,75.8 90,80 92,84.2 94,88.3 96,92.4 98,96.3 100,100 102,103.5 104,106.8 106,109.7 108,112.4 110,114.6 112,116.5 114,118 116,119.1 118,119.8 120,120 122,119.8 124,119.1 126,118 128,116.5 130,114.6 132,112.4 134,109.7 136,106.8 138,103.5 140,100 142,96.3 144,92.4 146,88.3 148,84.2 150,80 152,75.8 154,71.7 156,67.6 158,63.7 160,60 162,56.5 164,53.2 166,50.3 168,47.6 170,45.4 172,43.5 174,42 176,40.9 178,40.2 180,40 182,40.2 184,40.9 186,42 188,43.5 190,45.4 192,47.6 194,50.3 196,53.2 198,56.5 200,60 202,63.7 204,67.6 206,71.7 208,75.8 210,80 212,84.2 214,88.3 216,92.4 218,96.3 220,100 222,103.5 224,106.8 226,109.7 228,112.4 230,114.6 232,116.5 234,118 236,119.1 238,119.8 240,120 242,119.8 244,119.1 246,118 248,116.5 250,114.6 252,112.4 254,109.7 256,106.8 258,103.5 260,100 262,96.3 264,92.4 266,88.3 268,84.2 270,80\" class=\"a\"/><text x=\"58\" y=\"32\" text-anchor=\"start\" class=\"to\">E₀ = 60 V/m</text><text x=\"230\" y=\"140\" text-anchor=\"middle\" class=\"tn\">travel: + or − x ?</text></svg>",
      "cap": "E_y = 60 sin(0.50 × 10³ x + 1.5 × 10¹¹ t) V/m: which way does it go?"
    }
  ],
  "stuck": [
    {
      "move": "Draw the three arrows",
      "how": "Draw $\\vec E$, $\\vec B$ and the direction of travel as three perpendicular arrows, then check the right-hand rule for $\\vec E \\times \\vec B$.",
      "eg": "Wave along $+z$ with $\\vec E$ along $+x$: $\\hat x \\times \\hat y = \\hat z$, so $\\vec B$ is along $+y$.",
      "fig": "<svg viewBox=\"0 0 260 175\"><line x1=\"120\" y1=\"105\" x2=\"225\" y2=\"105\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"214\" y=\"96\" text-anchor=\"end\" class=\"to\">E (+x)</text><line x1=\"120\" y1=\"105\" x2=\"120\" y2=\"18\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"128\" y=\"24\" text-anchor=\"start\" class=\"tn\">B (+y)</text><line x1=\"120\" y1=\"105\" x2=\"62\" y2=\"163\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"76\" y=\"168\" text-anchor=\"start\" class=\"tg\">travel (+z)</text><text x=\"240\" y=\"160\" text-anchor=\"end\" class=\"tn\">x̂ × ŷ = ẑ</text></svg>",
      "cap": "Wave along +z, E along +x: B must be along +y"
    },
    {
      "move": "Look for the two-answer test",
      "how": "If a law gives two different answers for the same loop or the same point, something is missing from it. Find what changes where they disagree.",
      "eg": "Ampère's law near a capacitor: the flat surface and the surface through the gap disagree, until you add the displacement current.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"10\" y1=\"70\" x2=\"160\" y2=\"70\" class=\"k\"/><line x1=\"206\" y1=\"70\" x2=\"272\" y2=\"70\" class=\"k\"/><rect x=\"160\" y=\"25\" width=\"6\" height=\"90\" class=\"ink\"/><rect x=\"200\" y=\"25\" width=\"6\" height=\"90\" class=\"ink\"/><ellipse cx=\"100\" cy=\"70\" rx=\"9\" ry=\"30\" class=\"fn\"/><ellipse cx=\"100\" cy=\"70\" rx=\"9\" ry=\"30\" class=\"k\"/><path d=\"M100 40 C140 40 182 36 182 70 C182 104 140 100 100 100\" class=\"a d\"/><text x=\"80\" y=\"22\" text-anchor=\"middle\" class=\"tn\">flat: μ₀I</text><text x=\"186\" y=\"140\" text-anchor=\"middle\" class=\"to\">through the gap: 0</text></svg>",
      "cap": "Same loop, two surfaces, two answers: something is missing"
    },
    {
      "move": "Use the symmetry",
      "how": "Whatever a changing B does, a changing E does the mirror image. Use the familiar half to guess the other half.",
      "eg": "A changing B makes a curling E (Faraday), so a changing E between capacitor plates makes a curling B around the gap.",
      "fig": "<svg viewBox=\"0 0 300 175\"><circle cx=\"50\" cy=\"65\" r=\"6\" class=\"k1\"/><line x1=\"46.28\" y1=\"61.28\" x2=\"53.72\" y2=\"68.72\" class=\"k1\"/><line x1=\"46.28\" y1=\"68.72\" x2=\"53.72\" y2=\"61.28\" class=\"k1\"/><circle cx=\"80\" cy=\"65\" r=\"6\" class=\"k1\"/><line x1=\"76.28\" y1=\"61.28\" x2=\"83.72\" y2=\"68.72\" class=\"k1\"/><line x1=\"76.28\" y1=\"68.72\" x2=\"83.72\" y2=\"61.28\" class=\"k1\"/><circle cx=\"50\" cy=\"95\" r=\"6\" class=\"k1\"/><line x1=\"46.28\" y1=\"91.28\" x2=\"53.72\" y2=\"98.72\" class=\"k1\"/><line x1=\"46.28\" y1=\"98.72\" x2=\"53.72\" y2=\"91.28\" class=\"k1\"/><circle cx=\"80\" cy=\"95\" r=\"6\" class=\"k1\"/><line x1=\"76.28\" y1=\"91.28\" x2=\"83.72\" y2=\"98.72\" class=\"k1\"/><line x1=\"76.28\" y1=\"98.72\" x2=\"83.72\" y2=\"91.28\" class=\"k1\"/><polyline points=\"23.7,95 25.7,99.7 28.2,104.2 31.3,108.3 34.8,112 38.7,115.3 43,118.1 47.6,120.4 52.4,122.2 57.4,123.3 62.4,123.9 67.6,123.9 72.6,123.3 77.6,122.2 82.4,120.4 87,118.1 91.3,115.3 95.2,112 98.7,108.3 101.8,104.2 104.3,99.7 106.3,95 107.8,90.1 108.7,85.1 109,80 108.7,74.9 107.8,69.9 106.3,65 104.3,60.3 101.8,55.8 98.7,51.7 95.2,48 91.3,44.7 87,41.9 82.4,39.6 77.6,37.8 72.6,36.7 67.6,36.1 62.4,36.1 57.4,36.7 52.4,37.8 47.6,39.6 43,41.9 38.7,44.7 34.8,48 31.3,51.7 28.2,55.8 25.7,60.3 23.7,65\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"118\" y=\"38\" text-anchor=\"start\" class=\"to\">E</text><text x=\"65\" y=\"148\" text-anchor=\"middle\" class=\"ts\">B into page, growing</text><text x=\"65\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Faraday</text><circle cx=\"220\" cy=\"65\" r=\"6\" class=\"k1\"/><line x1=\"216.28\" y1=\"61.28\" x2=\"223.72\" y2=\"68.72\" class=\"k1\"/><line x1=\"216.28\" y1=\"68.72\" x2=\"223.72\" y2=\"61.28\" class=\"k1\"/><circle cx=\"250\" cy=\"65\" r=\"6\" class=\"k1\"/><line x1=\"246.28\" y1=\"61.28\" x2=\"253.72\" y2=\"68.72\" class=\"k1\"/><line x1=\"246.28\" y1=\"68.72\" x2=\"253.72\" y2=\"61.28\" class=\"k1\"/><circle cx=\"220\" cy=\"95\" r=\"6\" class=\"k1\"/><line x1=\"216.28\" y1=\"91.28\" x2=\"223.72\" y2=\"98.72\" class=\"k1\"/><line x1=\"216.28\" y1=\"98.72\" x2=\"223.72\" y2=\"91.28\" class=\"k1\"/><circle cx=\"250\" cy=\"95\" r=\"6\" class=\"k1\"/><line x1=\"246.28\" y1=\"91.28\" x2=\"253.72\" y2=\"98.72\" class=\"k1\"/><line x1=\"246.28\" y1=\"98.72\" x2=\"253.72\" y2=\"91.28\" class=\"k1\"/><polyline points=\"276.3,95 274.3,99.7 271.8,104.2 268.7,108.3 265.2,112 261.3,115.3 257,118.1 252.4,120.4 247.6,122.2 242.6,123.3 237.6,123.9 232.4,123.9 227.4,123.3 222.4,122.2 217.6,120.4 213,118.1 208.7,115.3 204.8,112 201.3,108.3 198.2,104.2 195.7,99.7 193.7,95 192.2,90.1 191.3,85.1 191,80 191.3,74.9 192.2,69.9 193.7,65 195.7,60.3 198.2,55.8 201.3,51.7 204.8,48 208.7,44.7 213,41.9 217.6,39.6 222.4,37.8 227.4,36.7 232.4,36.1 237.6,36.1 242.6,36.7 247.6,37.8 252.4,39.6 257,41.9 261.3,44.7 265.2,48 268.7,51.7 271.8,55.8 274.3,60.3 276.3,65\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"288\" y=\"38\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"235\" y=\"148\" text-anchor=\"middle\" class=\"ts\">E into page, growing</text><text x=\"235\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Maxwell</text></svg>",
      "cap": "Faraday and Maxwell are mirror images: a growing field is circled by the other field"
    },
    {
      "move": "Check with units",
      "how": "Make sure every current comes out in ampere and every speed in m/s.",
      "eg": "$\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$: C² N⁻¹ m⁻² times N m² C⁻¹ per second gives C/s, which is A.",
      "fig": "<svg viewBox=\"0 0 300 108\"><rect x=\"5\" y=\"10\" width=\"85\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"47.5\" y=\"31\" text-anchor=\"middle\" class=\"tn\">ε₀</text><text x=\"47.5\" y=\"50\" text-anchor=\"middle\" class=\"ts\">C² N⁻¹ m⁻²</text><text x=\"100\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"110\" y=\"10\" width=\"100\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"160\" y=\"31\" text-anchor=\"middle\" class=\"tn\">dΦ<tspan dy=\"3\" class=\"ts\">E</tspan><tspan dy=\"-3\">/dt</tspan></text><text x=\"160\" y=\"50\" text-anchor=\"middle\" class=\"ts\">N m² C⁻¹ s⁻¹</text><text x=\"220\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"230\" y=\"10\" width=\"65\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"262\" y=\"31\" text-anchor=\"middle\" class=\"tg\">C/s</text><text x=\"262\" y=\"50\" text-anchor=\"middle\" class=\"tg\">= A</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">So ε₀dΦ<tspan dy=\"3\" class=\"ts\">E</tspan><tspan dy=\"-3\">/dt is measured in ampere</tspan></text></svg>",
      "cap": "ε₀ times the rate of change of electric flux comes out in ampere"
    },
    {
      "move": "Turn a number into a band",
      "how": "Given $f$ or $\\lambda$, convert with $c = f\\lambda$ and compare with the band edges you know.",
      "eg": "100 MHz gives $\\lambda = 3$ m: a radio wave. 24 GHz gives about 1.3 cm: a microwave.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"15\" y=\"40\" width=\"110\" height=\"26\" class=\"fo\"/><rect x=\"125\" y=\"40\" width=\"90\" height=\"26\" class=\"fn\"/><rect x=\"215\" y=\"40\" width=\"70\" height=\"26\" class=\"fs\"/><rect x=\"15\" y=\"40\" width=\"270\" height=\"26\" class=\"k1\"/><path d=\"M125 40v26 M215 40v26\" class=\"k1\"/><text x=\"70\" y=\"57\" text-anchor=\"middle\" class=\"tn\">radio</text><text x=\"170\" y=\"57\" text-anchor=\"middle\" class=\"tn\">microwave</text><text x=\"250\" y=\"57\" text-anchor=\"middle\" class=\"ts\">infrared</text><text x=\"125\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0.1 m</text><text x=\"215\" y=\"82\" text-anchor=\"middle\" class=\"ts\">1 mm</text><line x1=\"70\" y1=\"16\" x2=\"70\" y2=\"36\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"78\" y=\"18\" text-anchor=\"start\" class=\"to\">100 MHz: λ = 3 m</text><line x1=\"160\" y1=\"112\" x2=\"160\" y2=\"70\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"160\" y=\"128\" text-anchor=\"middle\" class=\"tg\">24 GHz: λ ≈ 1.3 cm</text></svg>",
      "cap": "Convert with c = fλ, then place λ against the band edges"
    },
    {
      "move": "Try the steady case",
      "how": "Make the change stop. Every changing-field effect must then vanish, and your answer should go to zero.",
      "eg": "A fully charged capacitor: $q$ is constant, so $I = 0$ and $I_d = 0$; no field curls round the gap.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"40\" y1=\"140\" x2=\"275\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"158\" text-anchor=\"end\" class=\"tn\">t</text><text x=\"32\" y=\"24\" text-anchor=\"end\" class=\"tn\">q</text><polyline points=\"40,140 44,131.1 48,122.9 52,115.4 56,108.6 60,102.3 64,96.6 68,91.4 72,86.6 76,82.2 80,78.2 84,74.5 88,71.1 92,68.1 96,65.3 100,62.7 104,60.3 108,58.2 112,56.2 116,54.4 120,52.7 124,51.2 128,49.9 132,48.6 136,47.4 140,46.4 144,45.4 148,44.5 152,43.7 156,43 160,42.3 164,41.7 168,41.1 172,40.6 176,40.1 180,39.7 184,39.3 188,38.9 192,38.6 196,38.3 200,38 204,37.7 208,37.5 212,37.3 216,37.1 220,36.9 224,36.8 228,36.6 232,36.5 236,36.3 240,36.2 244,36.1 248,36 252,35.9 256,35.9 260,35.8 264,35.7 268,35.7\" class=\"a\"/><line x1=\"40\" y1=\"35\" x2=\"270\" y2=\"35\" class=\"m d\"/><text x=\"78\" y=\"128\" text-anchor=\"start\" class=\"tn\">steep: I = I<tspan dy=\"3\" class=\"ts\">d</tspan><tspan dy=\"-3\"></tspan></text><text x=\"268\" y=\"26\" text-anchor=\"end\" class=\"tg\">flat: I = I<tspan dy=\"3\" class=\"ts\">d</tspan><tspan dy=\"-3\"> = 0</tspan></text></svg>",
      "cap": "When the charge stops changing, the current and the displacement current both fall to zero"
    }
  ],
  "checks": [
    "In vacuum every band travels at $c = 3 \\times 10^8$ m/s, and $f\\lambda = c$.",
    "$\\vec E$, $\\vec B$ and the direction of travel are mutually perpendicular, with travel along $\\vec E \\times \\vec B$.",
    "For a charging capacitor $I_d = I_c$; for a steady (fully charged) capacitor both are zero.",
    "Order of wavelength: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays, from longest to shortest."
  ],
  "life": {
    "examples": [
      {
        "title": "Wavelength to band",
        "q": "A source gives out electromagnetic waves of wavelength $940$ nm. Find their frequency and name the band.",
        "life": "A TV remote sends out flashes that our eyes cannot see from the small LED at its front. Most remotes use infrared of wavelength about 940 nm.",
        "solve": "The real thing says: invisible, just past red, so expect infrared. Prove it: $f = c/\\lambda = (3 \\times 10^8)/(940 \\times 10^{-9}) \\approx 3.2 \\times 10^{14}$ Hz. The wavelength is longer than red light (about 700 nm) and much shorter than 1 mm, so the band is infrared.",
        "cap": "Invisible flashes just beyond red: infrared",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"40\" width=\"44\" height=\"100\" rx=\"10\" class=\"fs\"/><rect x=\"20\" y=\"40\" width=\"44\" height=\"100\" rx=\"10\" class=\"k\"/><circle cx=\"42\" cy=\"44\" r=\"5\" class=\"dot\"/><circle cx=\"32\" cy=\"70\" r=\"5\" class=\"k1\"/><circle cx=\"52\" cy=\"70\" r=\"5\" class=\"k1\"/><circle cx=\"32\" cy=\"90\" r=\"5\" class=\"k1\"/><circle cx=\"52\" cy=\"90\" r=\"5\" class=\"k1\"/><polyline points=\"52,30 54,25.7 56,22.7 58,22.1 60,24 62,27.7 64,32.3 66,36 68,37.9 70,37.3 72,34.3 74,30 76,25.7 78,22.7 80,22.1 82,24 84,27.7 86,32.3 88,36 90,37.9 92,37.3 94,34.3 96,30 98,25.7 100,22.7 102,22.1 104,24 106,27.7 108,32.3 110,36 112,37.9 114,37.3 116,34.3 118,30 120,25.7 122,22.7 124,22.1 126,24 128,27.7 130,32.3 132,36 134,37.9 136,37.3 138,34.3 140,30 142,25.7 144,22.7 146,22.1 148,24 150,27.7 152,32.3 154,36 156,37.9 158,37.3 160,34.3 162,30 164,25.7 166,22.7 168,22.1 170,24 172,27.7 174,32.3 176,36 178,37.9 180,37.3 182,34.3 184,30 186,25.7 188,22.7 190,22.1\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"122\" y=\"14\" text-anchor=\"middle\" class=\"to\">λ ≈ 940 nm</text><rect x=\"200\" y=\"10\" width=\"80\" height=\"52\" rx=\"4\" class=\"fn\"/><rect x=\"200\" y=\"10\" width=\"80\" height=\"52\" rx=\"4\" class=\"k\"/><text x=\"240\" y=\"41\" text-anchor=\"middle\" class=\"tn\">TV</text><text x=\"195\" y=\"100\" text-anchor=\"middle\" class=\"ts\">visible: 400 to 700 nm</text><text x=\"195\" y=\"118\" text-anchor=\"middle\" class=\"ts\">940 nm is past red</text><text x=\"195\" y=\"140\" text-anchor=\"middle\" class=\"tg\">f ≈ 3.2 × 10¹⁴ Hz</text></svg>"
      },
      {
        "title": "Radio band from the dial",
        "q": "An FM radio can be tuned to any station between $88$ MHz and $108$ MHz. What range of wavelengths does it receive?",
        "life": "FM stations in India are found between 88 and 108 MHz on the radio dial, in cars and in phone FM apps.",
        "solve": "The real thing says: radio, so expect wavelengths of metres. Prove it: $\\lambda = c/f$. At 88 MHz, $\\lambda = (3 \\times 10^8)/(88 \\times 10^6) \\approx 3.4$ m. At 108 MHz, $\\lambda \\approx 2.8$ m. So the set receives waves about 2.8 m to 3.4 m long, well inside the radio band (longer than 0.1 m). The higher the frequency on the dial, the shorter the wavelength.",
        "cap": "FM waves are about 3 m long",
        "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M30 140 L45 40 L60 140 M36 100 H54 M40 70 H50\" class=\"k\"/><circle cx=\"45\" cy=\"36\" r=\"4\" class=\"dot\"/><polyline points=\"60,60 62,57.5 64,55.1 66,52.8 68,50.8 70,49.1 72,47.7 74,46.7 76,46.1 78,46 80,46.4 82,47.1 84,48.3 86,49.9 88,51.8 90,53.9 92,56.3 94,58.7 96,61.3 98,63.7 100,66.1 102,68.2 104,70.1 106,71.7 108,72.9 110,73.6 112,74 114,73.9 116,73.3 118,72.3 120,70.9 122,69.2 124,67.2 126,64.9 128,62.5 130,60 132,57.5 134,55.1 136,52.8 138,50.8 140,49.1 142,47.7 144,46.7 146,46.1 148,46 150,46.4 152,47.1 154,48.3 156,49.9 158,51.8 160,53.9 162,56.3 164,58.7 166,61.3 168,63.7 170,66.1 172,68.2 174,70.1 176,71.7 178,72.9 180,73.6 182,74 184,73.9 186,73.3 188,72.3 190,70.9 192,69.2 194,67.2 196,64.9 198,62.5 200,60\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M77.5 30v8 M147.5 30v8 M77.5 34h70\" class=\"a\"/><text x=\"112\" y=\"26\" text-anchor=\"middle\" class=\"to\">λ ≈ 3 m</text><rect x=\"210\" y=\"45\" width=\"72\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"210\" y=\"45\" width=\"72\" height=\"44\" rx=\"6\" class=\"k\"/><text x=\"246\" y=\"72\" text-anchor=\"middle\" class=\"tn\">FM</text><line x1=\"246\" y1=\"45\" x2=\"260\" y2=\"18\" class=\"k1\"/><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"tn\">88 MHz: λ ≈ 3.4 m</text><text x=\"150\" y=\"138\" text-anchor=\"middle\" class=\"tn\">108 MHz: λ ≈ 2.8 m</text><text x=\"150\" y=\"158\" text-anchor=\"middle\" class=\"tg\">all longer than 0.1 m: radio</text></svg>"
      },
      {
        "title": "EM waves need no medium",
        "q": "The Sun is $1.5 \\times 10^{11}$ m from the Earth. How long does its light take to reach us, and how can it cross the nearly empty space between?",
        "life": "The sunlight reaching your eyes left the Sun about 8 minutes earlier, after crossing millions of kilometres of almost empty space.",
        "solve": "The real thing says: light crosses space with nothing to carry it. Prove it: an EM wave is a changing E and B field that keep making each other, so it needs no medium and travels at $c$ in vacuum. Time $t = d/c = (1.5 \\times 10^{11})/(3 \\times 10^8) = 500$ s, about 8 minutes 20 seconds.",
        "cap": "Across nearly empty space at c: about 500 s",
        "fig": "<svg viewBox=\"0 0 300 140\"><circle cx=\"40\" cy=\"60\" r=\"28\" class=\"fo\"/><circle cx=\"40\" cy=\"60\" r=\"28\" class=\"a\"/><text x=\"40\" y=\"64\" text-anchor=\"middle\" class=\"to\">Sun</text><circle cx=\"262\" cy=\"60\" r=\"12\" class=\"fn\"/><circle cx=\"262\" cy=\"60\" r=\"12\" class=\"k\"/><text x=\"262\" y=\"92\" text-anchor=\"middle\" class=\"tn\">Earth</text><line x1=\"72\" y1=\"60\" x2=\"246\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"50\" text-anchor=\"middle\" class=\"to\">light at c</text><path d=\"M40 108 H262 M40 103v10 M262 103v10\" class=\"m\"/><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">1.5 × 10¹¹ m</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tg\">t = d/c = 500 s ≈ 8 min 20 s</text></svg>"
      }
    ]
  }
};
