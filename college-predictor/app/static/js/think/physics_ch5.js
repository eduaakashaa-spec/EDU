/* Physics Studio (Class 12), Chapter 5 Magnetism and Matter: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: mu_0 = 4 pi x 10^-7 T m/A. */
window.TK = {
  "studio": "physics",
  "id": "ch5",
  "model": {
    "name": "Find the dipole, then ask the material",
    "idea": "Every magnet in this chapter, a bar magnet, a compass needle, a current loop or even an atom, is a magnetic dipole with a moment $\\vec m$. Find the moment, work out what an outside field does to it (torque and energy), then ask how the material responds: does it add to the field, push it out, or hold on to it?",
    "steps": [
      {
        "k": "Spot the dipole",
        "ask": "What is the magnetic moment here, how big is it, and which way does it point?",
        "tip": "Inside a bar magnet $\\vec m$ points from S to N. A loop or solenoid has $m = NIA$, along the normal given by the right-hand rule."
      },
      {
        "k": "Borrow from electrostatics",
        "ask": "What would the answer be for an electric dipole in an electric field?",
        "tip": "Swap $p$ for $m$, $E$ for $B$ and $\\dfrac{1}{4\\pi\\varepsilon_0}$ for $\\dfrac{\\mu_0}{4\\pi}$. Axial and equatorial fields, torque and energy carry over. What does not carry over: there are no separate magnetic poles."
      },
      {
        "k": "Angle, torque and energy",
        "ask": "What is the angle $\\theta$ between $\\vec m$ and $\\vec B$, and is the magnet being turned towards the field or away from it?",
        "tip": "$\\tau = mB\\sin\\theta$ and $U = -mB\\cos\\theta$. The work you do is the rise in $U$. Both $\\theta = 0^\\circ$ and $\\theta = 180^\\circ$ give zero torque, but only $0^\\circ$ is stable."
      },
      {
        "k": "Separate H, M and B",
        "ask": "Which field is set by the current in the windings alone, and which includes the response of the core?",
        "tip": "$H = nI$ comes from the current only. The core adds $M = \\chi H$. The total is $B = \\mu_0(H + M) = \\mu_0\\mu_r H$."
      },
      {
        "k": "Classify the material",
        "ask": "Is $\\chi$ small and negative, small and positive, or very large?",
        "tip": "Diamagnetic: small negative, weakly repelled, lines pushed out. Paramagnetic: small positive, weakly attracted, falls as $1/T$. Ferromagnetic: very large, domains, becomes paramagnetic above its Curie temperature."
      },
      {
        "k": "Check it",
        "ask": "Do the units work, and do the field lines close?",
        "tip": "$m$ in A m² (same as J/T), $M$ and $H$ in A/m, $B$ in T, $\\chi$ and $\\mu_r$ have no unit. The net flux through any closed surface must be zero."
      }
    ],
    "cues": [
      [
        "work needed to turn a magnet in a field",
        "the change in potential energy: $W = mB(\\cos\\theta_1 - \\cos\\theta_2)$"
      ],
      [
        "torque on a magnet or a compass needle",
        "$\\tau = mB\\sin\\theta$, with $\\theta$ measured from $\\vec B$ to $\\vec m$, not from the magnet's surface"
      ],
      [
        "field far away on the axis or on the equator of a magnet",
        "the electric dipole results with $p \\to m$: axial $\\dfrac{\\mu_0}{4\\pi}\\dfrac{2m}{r^3}$, equatorial half of that"
      ],
      [
        "solenoid with a core: find H, M and B",
        "$H = nI$ first, then $M = \\chi H$, then $B = \\mu_0(H + M)$"
      ],
      [
        "the temperature of a sample is changed",
        "paramagnet: Curie's law $\\chi = C/T$; ferromagnet: domains break up above the Curie temperature; diamagnet: hardly any change"
      ],
      [
        "a magnet is cut into pieces",
        "every piece is a complete dipole with its own N and S; find the new pole strength and length, then $m$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"12\" y1=\"14\" x2=\"288\" y2=\"14\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"186\" x2=\"288\" y2=\"186\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"32\" text-anchor=\"end\" class=\"tn\">B</text><polygon points=\"58.6,134.5 103.7,103 116.3,121 71.3,152.6\" class=\"fn\"/><polygon points=\"103.7,103 148.7,71.4 161.4,89.5 116.3,121\" class=\"fo\"/><polygon points=\"58.6,134.5 148.7,71.4 161.4,89.5 71.3,152.6\" class=\"k1\"/><text x=\"85.2\" y=\"133.9\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"134.8\" y=\"99.1\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"156.7\" y1=\"79.3\" x2=\"181.3\" y2=\"62.1\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"186.7\" y=\"54.2\" text-anchor=\"middle\" class=\"to\">m</text><line x1=\"110\" y1=\"112\" x2=\"215\" y2=\"112\" class=\"m d\"/><path d=\"M158 112 A48 48 0 0 0 149.3 84.5\" class=\"k1\"/><text x=\"169.9\" y=\"96\" text-anchor=\"middle\" class=\"tn\">θ</text><path d=\"M179 23.7 A112 112 0 0 1 213.8 70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"217.4\" y=\"50\" text-anchor=\"middle\" class=\"to\">τ</text><text x=\"196\" y=\"146\" text-anchor=\"start\" class=\"tn\">τ = mB sin θ</text><text x=\"196\" y=\"166\" text-anchor=\"start\" class=\"tn\">U = −mB cos θ</text></svg>",
    "cap": "Find m, measure θ from B, then the torque turns m towards B."
  },
  "critical": [
    {
      "type": "flaw",
      "q": "A student says: \"Draw a closed surface around just the N pole of a bar magnet. Field lines only leave the N pole, so the net magnetic flux through this surface is positive.\" Where is the flaw?",
      "hint": "Your closed surface must cut through the body of the magnet. Which way do the field lines run inside the magnet?",
      "answer": "Magnetic field lines do not end at the poles. Inside the magnet they run from S to N, so where the closed surface cuts through the magnet, lines enter it. Every line that leaves through the outside part of the surface has entered through the part that cuts the magnet. The net flux is zero, as Gauss's law for magnetism says: there are no isolated magnetic poles.",
      "fig": "<svg viewBox=\"0 0 290 185\"><polygon points=\"75,85 145,85 145,115 75,115\" class=\"fn\"/><polygon points=\"145,85 215,85 215,115 145,115\" class=\"fo\"/><polygon points=\"75,85 215,85 215,115 75,115\" class=\"k1\"/><text x=\"106.5\" y=\"104.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"183.5\" y=\"104.5\" text-anchor=\"middle\" class=\"tr\">N</text><path d=\"M205 85 C205 35 85 35 85 85\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M205 115 C205 165 85 165 85 115\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"216\" y1=\"100\" x2=\"272\" y2=\"100\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"18\" y1=\"100\" x2=\"72\" y2=\"100\" class=\"m\" marker-end=\"url(#am)\"/><ellipse cx=\"215\" cy=\"100\" rx=\"42\" ry=\"46\" class=\"a d\"/><text x=\"228\" y=\"34\" text-anchor=\"middle\" class=\"to\">closed surface</text><text x=\"164\" y=\"80\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"178\" text-anchor=\"middle\" class=\"ts\">Which way do lines run inside the magnet?</text></svg>",
      "cap": "A closed surface round the N end has to cut through the magnet"
    },
    {
      "type": "predict",
      "q": "A small bar of bismuth and a small bar of aluminium are hung, one at a time, near one pole of a strong electromagnet, where the field is stronger close to the pole. Predict what each bar does.",
      "hint": "One of these is diamagnetic and the other is paramagnetic. What is the sign of $\\chi$ for each, and which way does each type move in a field that is not uniform?",
      "answer": "Bismuth is diamagnetic ($\\chi$ small and negative): its induced moment opposes the field, so it is weakly pushed away from the pole, towards the region of weaker field. Aluminium is paramagnetic ($\\chi$ small and positive): its atomic moments line up a little with the field, so it is weakly pulled towards the pole, into the stronger field. Both effects are tiny compared with iron, which is why you need a strong magnet to see them.",
      "fig": "<svg viewBox=\"0 0 290 185\"><polygon points=\"15,40 70,40 105,92 70,144 15,144\" class=\"fs\"/><polygon points=\"15,40 70,40 105,92 70,144 15,144\" class=\"k\"/><text x=\"50\" y=\"97\" text-anchor=\"middle\" class=\"tr\">N</text><text x=\"55\" y=\"165\" text-anchor=\"middle\" class=\"ts\">electromagnet pole</text><line x1=\"108\" y1=\"92\" x2=\"278\" y2=\"92\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"107\" y1=\"88\" x2=\"275\" y2=\"30\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"107\" y1=\"96\" x2=\"275\" y2=\"154\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"165\" y=\"52\" width=\"36\" height=\"14\" rx=\"3\" class=\"fn\"/><rect x=\"165\" y=\"52\" width=\"36\" height=\"14\" rx=\"3\" class=\"k1\"/><text x=\"183\" y=\"44\" text-anchor=\"middle\" class=\"tn\">bismuth</text><text x=\"214\" y=\"63\" text-anchor=\"start\" class=\"to\">?</text><rect x=\"165\" y=\"118\" width=\"36\" height=\"14\" rx=\"3\" class=\"fo\"/><rect x=\"165\" y=\"118\" width=\"36\" height=\"14\" rx=\"3\" class=\"k1\"/><text x=\"183\" y=\"148\" text-anchor=\"middle\" class=\"tn\">aluminium</text><text x=\"214\" y=\"129\" text-anchor=\"start\" class=\"to\">?</text><text x=\"124\" y=\"68\" text-anchor=\"middle\" class=\"ts\">strong</text><text x=\"262\" y=\"108\" text-anchor=\"middle\" class=\"ts\">weak</text></svg>",
      "cap": "The field is strongest close to the pole tip"
    },
    {
      "type": "whatif",
      "q": "A paramagnetic sample in a weak field is cooled from 300 K to 150 K, with the field kept the same. What happens to its magnetisation? And what happens to an iron nail heated above its Curie temperature?",
      "hint": "For the paramagnet, what disturbs the lining up of the atomic moments? For iron, what holds the moments together in domains, and what can break that?",
      "answer": "Thermal motion jumbles the atomic moments of a paramagnet. Curie's law, $\\chi = C/T$, says halving the temperature doubles $\\chi$, so in the same weak field the magnetisation $M = \\chi H$ doubles. Iron above its Curie temperature (about 1043 K) loses its domains: thermal agitation beats the interaction that lines neighbouring moments up, so it becomes merely paramagnetic and is attracted only very weakly.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"12\" y1=\"18\" x2=\"278\" y2=\"18\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"148\" x2=\"278\" y2=\"148\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"276\" y=\"36\" text-anchor=\"end\" class=\"tn\">B</text><rect x=\"70\" y=\"42\" width=\"150\" height=\"86\" rx=\"8\" class=\"fs\"/><rect x=\"70\" y=\"42\" width=\"150\" height=\"86\" rx=\"8\" class=\"k\"/><line x1=\"88\" y1=\"70\" x2=\"110\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"60\" x2=\"128\" y2=\"84\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"160\" y1=\"66\" x2=\"140\" y2=\"74\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"180\" y1=\"58\" x2=\"202\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"108\" x2=\"112\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"146\" y1=\"112\" x2=\"168\" y2=\"104\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"112\" x2=\"184\" y2=\"96\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"168\" text-anchor=\"middle\" class=\"to\">Cool from 300 K to 150 K, same B:  M = ?</text></svg>",
      "cap": "Thermal motion keeps the atomic moments jumbled"
    },
    {
      "type": "compare",
      "q": "Compare an electric dipole and a bar magnet: what is the same about them, and what is the field inside each like?",
      "hint": "Think of the formulas for torque and energy in a uniform field. Then think about the direction of the field between the charges of a dipole, and the direction of the field lines inside a magnet.",
      "answer": "Outside, far away, the two fields have the same shape, and in a uniform field both feel no net force, a torque $\\tau = pE\\sin\\theta$ or $mB\\sin\\theta$, and energy $-pE\\cos\\theta$ or $-mB\\cos\\theta$. Inside they differ. Between the charges of an electric dipole, $\\vec E$ runs from $+q$ to $-q$, opposite to $\\vec p$, because the lines start and end on charges. Inside a bar magnet, $\\vec B$ runs from S to N, along $\\vec m$, because magnetic lines have no ends and must close through the magnet.",
      "fig": "<svg viewBox=\"0 0 290 165\"><circle cx=\"40\" cy=\"75\" r=\"13\" class=\"neg\"/><text x=\"40\" y=\"79.5\" text-anchor=\"middle\" class=\"tw\">−</text><circle cx=\"115\" cy=\"75\" r=\"13\" class=\"pos\"/><text x=\"115\" y=\"79.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"55\" y1=\"75\" x2=\"100\" y2=\"75\" class=\"m d\"/><line x1=\"40\" y1=\"108\" x2=\"113\" y2=\"108\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"77\" y=\"126\" text-anchor=\"middle\" class=\"tn\">p</text><text x=\"77\" y=\"40\" text-anchor=\"middle\" class=\"to\">E in the middle?</text><text x=\"77\" y=\"154\" text-anchor=\"middle\" class=\"ts\">electric dipole</text><polygon points=\"165,63 220,63 220,87 165,87\" class=\"fn\"/><polygon points=\"220,63 275,63 275,87 220,87\" class=\"fo\"/><polygon points=\"165,63 275,63 275,87 165,87\" class=\"k1\"/><text x=\"189.8\" y=\"79.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"250.3\" y=\"79.5\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"165\" y1=\"108\" x2=\"273\" y2=\"108\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"220\" y=\"126\" text-anchor=\"middle\" class=\"tn\">m</text><text x=\"220\" y=\"40\" text-anchor=\"middle\" class=\"to\">B inside?</text><text x=\"220\" y=\"154\" text-anchor=\"middle\" class=\"ts\">bar magnet</text></svg>",
      "cap": "Same outside, but look at the field in the middle"
    },
    {
      "type": "why",
      "q": "Why does a soft-iron core inside a solenoid make the field hundreds of times stronger, while a copper core of the same size hardly changes it?",
      "hint": "Compare the relative permeability of iron and copper. What does the core add to $H = nI$?",
      "answer": "The current sets $H = nI$ whatever the core. The core adds its own magnetisation $M = \\chi H$, so $B = \\mu_0\\mu_r H$. Iron is ferromagnetic: its domains line up with the field, $\\chi$ is in the hundreds or thousands, and $B$ grows by that factor. Copper is diamagnetic with $\\chi$ about $-10^{-5}$, so $\\mu_r$ is almost exactly 1 and $B$ is very slightly smaller than without a core.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"15\" y=\"55\" width=\"115\" height=\"34\" class=\"fo\"/><rect x=\"15\" y=\"55\" width=\"115\" height=\"34\" class=\"k1\"/><line x1=\"18.3\" y1=\"50\" x2=\"28.1\" y2=\"94\" class=\"k\"/><line x1=\"34.7\" y1=\"50\" x2=\"44.6\" y2=\"94\" class=\"k\"/><line x1=\"51.1\" y1=\"50\" x2=\"61\" y2=\"94\" class=\"k\"/><line x1=\"67.6\" y1=\"50\" x2=\"77.4\" y2=\"94\" class=\"k\"/><line x1=\"84\" y1=\"50\" x2=\"93.9\" y2=\"94\" class=\"k\"/><line x1=\"100.4\" y1=\"50\" x2=\"110.3\" y2=\"94\" class=\"k\"/><line x1=\"116.9\" y1=\"50\" x2=\"126.7\" y2=\"94\" class=\"k\"/><text x=\"72\" y=\"112\" text-anchor=\"middle\" class=\"tn\">iron core</text><text x=\"72\" y=\"128\" text-anchor=\"middle\" class=\"ts\">μr in the hundreds</text><rect x=\"160\" y=\"55\" width=\"115\" height=\"34\" class=\"fn\"/><rect x=\"160\" y=\"55\" width=\"115\" height=\"34\" class=\"k1\"/><line x1=\"163.3\" y1=\"50\" x2=\"173.1\" y2=\"94\" class=\"k\"/><line x1=\"179.7\" y1=\"50\" x2=\"189.6\" y2=\"94\" class=\"k\"/><line x1=\"196.1\" y1=\"50\" x2=\"206\" y2=\"94\" class=\"k\"/><line x1=\"212.6\" y1=\"50\" x2=\"222.4\" y2=\"94\" class=\"k\"/><line x1=\"229\" y1=\"50\" x2=\"238.9\" y2=\"94\" class=\"k\"/><line x1=\"245.4\" y1=\"50\" x2=\"255.3\" y2=\"94\" class=\"k\"/><line x1=\"261.9\" y1=\"50\" x2=\"271.7\" y2=\"94\" class=\"k\"/><text x=\"217\" y=\"112\" text-anchor=\"middle\" class=\"tn\">copper core</text><text x=\"217\" y=\"128\" text-anchor=\"middle\" class=\"ts\">μr ≈ 1</text><text x=\"72\" y=\"36\" text-anchor=\"middle\" class=\"to\">B = ?</text><text x=\"217\" y=\"36\" text-anchor=\"middle\" class=\"to\">B = ?</text><text x=\"145\" y=\"158\" text-anchor=\"middle\" class=\"tn\">H = nI is set by the current alone</text></svg>",
      "cap": "Same turns, same current, so the same H in both"
    },
    {
      "type": "whatif",
      "q": "A bar magnet sits in a uniform field with its moment pointing exactly opposite to the field. There is no torque on it. What happens if it is nudged slightly?",
      "hint": "Zero torque means equilibrium, but what kind? Compare the potential energy at this position with the energy at nearby angles.",
      "answer": "At $\\theta = 180^\\circ$, $U = -mB\\cos\\theta = +mB$, the highest possible energy. A small nudge to $\\theta$ just less than $180^\\circ$ gives a torque $mB\\sin\\theta$ that turns the magnet further away from $180^\\circ$, towards lower energy. So it swings round towards $\\theta = 0^\\circ$, where $U = -mB$. The equilibrium at $180^\\circ$ is unstable; the one at $0^\\circ$ is stable.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"12\" y1=\"16\" x2=\"278\" y2=\"16\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"150\" x2=\"278\" y2=\"150\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"276\" y=\"34\" text-anchor=\"end\" class=\"tn\">B</text><polygon points=\"220,94 165,94 165,72 220,72\" class=\"fn\"/><polygon points=\"165,94 110,94 110,72 165,72\" class=\"fo\"/><polygon points=\"220,94 110,94 110,72 220,72\" class=\"k1\"/><text x=\"195.3\" y=\"87.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"134.8\" y=\"87.5\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"108\" y1=\"83\" x2=\"78\" y2=\"83\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"66\" y=\"75\" text-anchor=\"middle\" class=\"to\">m</text><path d=\"M91.4 90.7 A74 74 0 0 0 94.6 105.9\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"74\" y=\"118\" text-anchor=\"middle\" class=\"ts\">small nudge</text><text x=\"232\" y=\"122\" text-anchor=\"middle\" class=\"tn\">θ = 180°</text><text x=\"232\" y=\"140\" text-anchor=\"middle\" class=\"tn\">τ = 0</text></svg>",
      "cap": "m points exactly opposite to B: no torque, but what kind of balance?"
    },
    {
      "type": "why",
      "q": "Diamagnetism is said to be present in every material. Why, then, are aluminium and iron attracted by a magnet instead of repelled?",
      "hint": "Where does diamagnetism come from, and is it strong or weak? What extra thing do the atoms of aluminium and iron have?",
      "answer": "When a field is switched on, the orbital motion of electrons in every atom changes slightly so that it opposes the change, like a tiny Lenz effect. This gives a small moment opposite to the field in all materials. Atoms of paramagnetic and ferromagnetic materials also have their own permanent moments, which line up with the field. That effect is much bigger, so it hides the weak diamagnetism and the net result is attraction."
    },
    {
      "type": "real",
      "q": "Why do heating a permanent magnet strongly, or hammering it hard, weaken it?",
      "hint": "A permanent magnet is strong because its domains point mostly one way. What do heat and violent shaking do to that order?",
      "answer": "A magnet is strong because most of its domains are lined up in one direction. Heating gives the atomic moments more random thermal motion, so the order is lost, completely above the Curie temperature. Hammering shakes the domains and their walls so that they shift and point in random directions. When the magnet cools or the shaking stops, there is no outside field to line them up again, so the magnetism does not come back by itself."
    }
  ],
  "worked": [
    {
      "title": "Torque, energy and work for a magnet in a field",
      "level": "NCERT exercise · JEE Main (CBSE treats this torque qualitatively)",
      "q": "A bar magnet of magnetic moment $2.5\\text{ A m}^2$ is held at $60^\\circ$ to a uniform magnetic field of $0.16\\text{ T}$. Find (a) the torque on it, (b) its potential energy, and (c) the work needed to turn it slowly until its moment points exactly opposite to the field.",
      "hard": "The signs of energy trip people up. Students often write the work as $mB$ or $2mB$ from memory, but those are only for turning from $0^\\circ$.",
      "steps": [
        {
          "move": "Read",
          "think": "Moment and field are given, with the angle between them. Three things to find: torque, energy, and work from $60^\\circ$ to $180^\\circ$.",
          "write": "$m = 2.5\\text{ A m}^2$, $B = 0.16\\text{ T}$, $\\theta_1 = 60^\\circ$, $\\theta_2 = 180^\\circ$"
        },
        {
          "move": "Recall",
          "think": "Torque is $mB\\sin\\theta$. Energy is $-mB\\cos\\theta$, taking zero energy at $90^\\circ$. The work I do turning it slowly is the rise in energy.",
          "write": "$\\tau = mB\\sin\\theta$, $U = -mB\\cos\\theta$, $W = U_2 - U_1$"
        },
        {
          "move": "Do",
          "think": "First $mB = 2.5 \\times 0.16 = 0.40$ J. Then torque and energy at $60^\\circ$.",
          "write": "$\\tau = 0.40 \\times \\sin 60^\\circ = 0.40 \\times 0.866 = 0.35\\text{ N m}$; $U_1 = -0.40 \\times \\cos 60^\\circ = -0.20\\text{ J}$",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"12\" y1=\"16\" x2=\"288\" y2=\"16\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"160\" x2=\"288\" y2=\"160\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"34\" text-anchor=\"end\" class=\"tn\">B</text><polygon points=\"71.3,143.3 96.3,100 113.7,110 88.7,153.3\" class=\"fn\"/><polygon points=\"96.3,100 121.3,56.7 138.7,66.7 113.7,110\" class=\"fo\"/><polygon points=\"71.3,143.3 121.3,56.7 138.7,66.7 88.7,153.3\" class=\"k1\"/><text x=\"91.3\" y=\"133.3\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"118.8\" y=\"85.7\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"131\" y1=\"60\" x2=\"144\" y2=\"37.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"136\" y=\"42\" text-anchor=\"end\" class=\"to\">m</text><line x1=\"105\" y1=\"105\" x2=\"200\" y2=\"105\" class=\"m d\"/><path d=\"M141 105 A36 36 0 0 0 123 73.8\" class=\"k1\"/><text x=\"156.9\" y=\"84\" text-anchor=\"middle\" class=\"tn\">60°</text><path d=\"M148.1 49.8 A70 70 0 0 1 169.9 78.8\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"178\" y=\"70\" text-anchor=\"start\" class=\"to\">τ = 0.35 N m</text><text x=\"178\" y=\"128\" text-anchor=\"start\" class=\"tn\">U₁ = −0.20 J</text></svg>",
          "cap": "The torque turns m towards B"
        },
        {
          "move": "Do",
          "think": "At $180^\\circ$, $\\cos\\theta = -1$, so the energy is $+0.40$ J. I must not drop the minus sign of $\\cos 180^\\circ$.",
          "write": "$U_2 = -0.40 \\times (-1) = +0.40\\text{ J}$; $W = 0.40 - (-0.20) = 0.60\\text{ J}$",
          "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"40\" y1=\"100\" x2=\"280\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"172\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"284\" y=\"94\" text-anchor=\"end\" class=\"tn\">θ</text><text x=\"48\" y=\"18\" text-anchor=\"start\" class=\"tn\">U (J)</text><polyline points=\"40,170 43.7,169.9 47.3,169.6 51,169.1 54.7,168.5 58.3,167.6 62,166.6 65.7,165.4 69.3,163.9 73,162.4 76.7,160.6 80.3,158.7 84,156.6 87.7,154.4 91.3,152 95,149.5 98.7,146.8 102.3,144.1 106,141.1 109.7,138.1 113.3,135 117,131.8 120.7,128.5 124.3,125.1 128,121.6 131.7,118.1 135.3,114.6 139,111 142.7,107.3 146.3,103.7 150,100 153.7,96.3 157.3,92.7 161,89 164.7,85.4 168.3,81.9 172,78.4 175.7,74.9 179.3,71.5 183,68.2 186.7,65 190.3,61.9 194,58.9 197.7,55.9 201.3,53.2 205,50.5 208.7,48 212.3,45.6 216,43.4 219.7,41.3 223.3,39.4 227,37.6 230.7,36.1 234.3,34.6 238,33.4 241.7,32.4 245.3,31.5 249,30.9 252.7,30.4 256.3,30.1 260,30\" class=\"k\"/><line x1=\"36\" y1=\"30\" x2=\"44\" y2=\"30\" class=\"k1\"/><line x1=\"36\" y1=\"170\" x2=\"44\" y2=\"170\" class=\"k1\"/><text x=\"32\" y=\"34\" text-anchor=\"end\" class=\"ts\">+0.4</text><text x=\"32\" y=\"174\" text-anchor=\"end\" class=\"ts\">−0.4</text><line x1=\"113.3\" y1=\"96\" x2=\"113.3\" y2=\"104\" class=\"k1\"/><text x=\"113.3\" y=\"90\" text-anchor=\"middle\" class=\"ts\">60°</text><text x=\"260\" y=\"118\" text-anchor=\"middle\" class=\"ts\">180°</text><circle cx=\"113.3\" cy=\"135\" r=\"4.5\" class=\"dot\"/><text x=\"122\" y=\"150\" text-anchor=\"start\" class=\"to\">−0.20</text><circle cx=\"260\" cy=\"30\" r=\"4.5\" class=\"dot\"/><line x1=\"222\" y1=\"135\" x2=\"222\" y2=\"34\" class=\"g\" marker-end=\"url(#ag)\"/><line x1=\"226\" y1=\"30\" x2=\"254\" y2=\"30\" class=\"m d\"/><line x1=\"116\" y1=\"135\" x2=\"222\" y2=\"135\" class=\"m d\"/><text x=\"216\" y=\"124\" text-anchor=\"end\" class=\"tg\">W = 0.60 J</text></svg>",
          "cap": "U = −mB cos θ rises from −0.20 J to +0.40 J"
        },
        {
          "move": "Check",
          "think": "Same answer from the formula $mB(\\cos\\theta_1 - \\cos\\theta_2) = 0.40 \\times (0.5 + 1) = 0.60$ J. It is positive, which makes sense: I am turning the magnet away from the field, towards its highest energy. It is less than $2mB = 0.80$ J because the magnet started at $60^\\circ$, not $0^\\circ$.",
          "write": "$0.40 \\times (0.5 - (-1)) = 0.60\\text{ J}$ ✓"
        }
      ],
      "answer": "(a) Torque $= 0.35$ N m (more exactly $0.346$ N m). (b) $U = -0.20$ J. (c) Work needed $= 0.60$ J.",
      "carry": "Work done on a dipole is always the change in $U = -mB\\cos\\theta$. Write both energies with their signs, then subtract, instead of remembering special cases.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"12\" y1=\"16\" x2=\"288\" y2=\"16\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"160\" x2=\"288\" y2=\"160\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"34\" text-anchor=\"end\" class=\"tn\">B = 0.16 T</text><polygon points=\"71.3,143.3 96.3,100 113.7,110 88.7,153.3\" class=\"fn\"/><polygon points=\"96.3,100 121.3,56.7 138.7,66.7 113.7,110\" class=\"fo\"/><polygon points=\"71.3,143.3 121.3,56.7 138.7,66.7 88.7,153.3\" class=\"k1\"/><text x=\"91.3\" y=\"133.3\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"118.8\" y=\"85.7\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"131\" y1=\"60\" x2=\"144\" y2=\"37.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"136\" y=\"42\" text-anchor=\"end\" class=\"to\">m</text><line x1=\"105\" y1=\"105\" x2=\"200\" y2=\"105\" class=\"m d\"/><path d=\"M141 105 A36 36 0 0 0 123 73.8\" class=\"k1\"/><text x=\"156.9\" y=\"84\" text-anchor=\"middle\" class=\"tn\">60°</text><text x=\"180\" y=\"80\" text-anchor=\"start\" class=\"tn\">m = 2.5 A m²</text></svg>",
      "cap": "The moment makes 60° with the field"
    },
    {
      "title": "A solenoid with an iron core: H, M and B",
      "level": "Board 3 marks · JEE Main",
      "q": "A long solenoid with 500 turns per metre carries a current of $1.5\\text{ A}$. Its core has relative permeability 800. Find (a) the magnetic intensity $H$, (b) the magnetisation $M$ of the core, (c) the field $B$ inside, and (d) the extra current that would be needed in the windings, with no core, to give the same $B$. Take $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m/A}$.",
      "hard": "There are three fields with similar names, $H$, $M$ and $B$. Students mix up which one the current fixes and which one the core changes.",
      "steps": [
        {
          "move": "Read",
          "think": "Turns per metre, current, and $\\mu_r$ are given. Four quantities to find, and the last one is the extra current that does the job of the core.",
          "write": "$n = 500\\text{ m}^{-1}$, $I = 1.5\\text{ A}$, $\\mu_r = 800$"
        },
        {
          "move": "Recall",
          "think": "The current in the windings fixes $H$, whatever the core. The core then adds $M = \\chi H$ with $\\chi = \\mu_r - 1$. The total is $B = \\mu_0(H + M)$.",
          "write": "$H = nI$, $\\chi = \\mu_r - 1$, $M = \\chi H$, $B = \\mu_0\\mu_r H$",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"4\" y=\"30\" width=\"62\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"35\" y=\"52\" text-anchor=\"middle\" class=\"tn\">I</text><text x=\"35\" y=\"68\" text-anchor=\"middle\" class=\"ts\">current</text><line x1=\"68\" y1=\"55\" x2=\"82\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"84\" y=\"30\" width=\"62\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"115\" y=\"52\" text-anchor=\"middle\" class=\"tn\">H = nI</text><text x=\"115\" y=\"68\" text-anchor=\"middle\" class=\"ts\">A/m</text><line x1=\"148\" y1=\"55\" x2=\"162\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"164\" y=\"30\" width=\"62\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"195\" y=\"52\" text-anchor=\"middle\" class=\"tn\">M = χH</text><text x=\"195\" y=\"68\" text-anchor=\"middle\" class=\"ts\">core adds</text><line x1=\"228\" y1=\"55\" x2=\"238\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"240\" y=\"30\" width=\"56\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"268\" y=\"52\" text-anchor=\"middle\" class=\"tg\">B</text><text x=\"268\" y=\"68\" text-anchor=\"middle\" class=\"ts\">μ₀(H + M)</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"tn\">χ = μr − 1 = 799</text></svg>",
          "cap": "Work out the three fields in this order"
        },
        {
          "move": "Do",
          "think": "Work out $H$ and $M$ first.",
          "write": "$H = 500 \\times 1.5 = 750\\text{ A/m}$; $\\chi = 799$; $M = 799 \\times 750 \\approx 5.99 \\times 10^{5}\\text{ A/m}$"
        },
        {
          "move": "Do",
          "think": "Now $B$. Without the core it would be only $\\mu_0 H$, about $9.4 \\times 10^{-4}$ T, so I expect something 800 times bigger.",
          "write": "$B = 4\\pi \\times 10^{-7} \\times 800 \\times 750 \\approx 0.754\\text{ T}$"
        },
        {
          "move": "Idea",
          "think": "Part (d): with no core, $B = \\mu_0 n(I + I_m)$. Compare with $B = \\mu_0(H + M) = \\mu_0(nI + M)$. So the core acts like an extra current $I_m$ with $nI_m = M$.",
          "write": "$I_m = \\dfrac{M}{n} = \\dfrac{5.99 \\times 10^{5}}{500} \\approx 1.2 \\times 10^{3}\\text{ A}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"10\" y=\"40\" width=\"110\" height=\"34\" class=\"fo\"/><rect x=\"10\" y=\"40\" width=\"110\" height=\"34\" class=\"k1\"/><line x1=\"13.7\" y1=\"35\" x2=\"24.7\" y2=\"79\" class=\"k\"/><line x1=\"32\" y1=\"35\" x2=\"43\" y2=\"79\" class=\"k\"/><line x1=\"50.3\" y1=\"35\" x2=\"61.3\" y2=\"79\" class=\"k\"/><line x1=\"68.7\" y1=\"35\" x2=\"79.7\" y2=\"79\" class=\"k\"/><line x1=\"87\" y1=\"35\" x2=\"98\" y2=\"79\" class=\"k\"/><line x1=\"105.3\" y1=\"35\" x2=\"116.3\" y2=\"79\" class=\"k\"/><text x=\"65\" y=\"98\" text-anchor=\"middle\" class=\"tn\">core μr = 800</text><text x=\"65\" y=\"114\" text-anchor=\"middle\" class=\"ts\">I = 1.5 A</text><text x=\"150\" y=\"62\" text-anchor=\"middle\" class=\"tn\">=</text><rect x=\"180\" y=\"40\" width=\"110\" height=\"34\" class=\"fw\"/><rect x=\"180\" y=\"40\" width=\"110\" height=\"34\" class=\"k1\"/><line x1=\"183.7\" y1=\"35\" x2=\"194.7\" y2=\"79\" class=\"k\"/><line x1=\"202\" y1=\"35\" x2=\"213\" y2=\"79\" class=\"k\"/><line x1=\"220.3\" y1=\"35\" x2=\"231.3\" y2=\"79\" class=\"k\"/><line x1=\"238.7\" y1=\"35\" x2=\"249.7\" y2=\"79\" class=\"k\"/><line x1=\"257\" y1=\"35\" x2=\"268\" y2=\"79\" class=\"k\"/><line x1=\"275.3\" y1=\"35\" x2=\"286.3\" y2=\"79\" class=\"k\"/><text x=\"235\" y=\"98\" text-anchor=\"middle\" class=\"tn\">no core</text><text x=\"235\" y=\"114\" text-anchor=\"middle\" class=\"ts\">I + Im</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tg\">n Im = M  ⇒  Im ≈ 1.2 × 10³ A</text></svg>",
          "cap": "The core does the job of a huge extra current"
        },
        {
          "move": "Check",
          "think": "Units: $H$ and $M$ in A/m, $\\mu_0$ times A/m gives T. And $I + I_m = 1.5 + 1198.5 = 1200$ A, which is exactly $800 \\times 1.5$ A, as it must be for $\\mu_r = 800$.",
          "write": "$I + I_m = 1200\\text{ A} = \\mu_r I$ ✓"
        }
      ],
      "answer": "(a) $H = 750$ A/m. (b) $M \\approx 5.99 \\times 10^{5}$ A/m. (c) $B \\approx 0.754$ T. (d) About $1.2 \\times 10^{3}$ A of extra current (1198.5 A): the core does the work of a huge current.",
      "carry": "The current fixes $H$; the material decides $M$; $B$ is the sum, $\\mu_0(H + M)$. Do them in that order.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"50\" width=\"220\" height=\"40\" class=\"fs\"/><rect x=\"40\" y=\"50\" width=\"220\" height=\"40\" class=\"k1\"/><line x1=\"44\" y1=\"45\" x2=\"56\" y2=\"95\" class=\"k\"/><line x1=\"64\" y1=\"45\" x2=\"76\" y2=\"95\" class=\"k\"/><line x1=\"84\" y1=\"45\" x2=\"96\" y2=\"95\" class=\"k\"/><line x1=\"104\" y1=\"45\" x2=\"116\" y2=\"95\" class=\"k\"/><line x1=\"124\" y1=\"45\" x2=\"136\" y2=\"95\" class=\"k\"/><line x1=\"144\" y1=\"45\" x2=\"156\" y2=\"95\" class=\"k\"/><line x1=\"164\" y1=\"45\" x2=\"176\" y2=\"95\" class=\"k\"/><line x1=\"184\" y1=\"45\" x2=\"196\" y2=\"95\" class=\"k\"/><line x1=\"204\" y1=\"45\" x2=\"216\" y2=\"95\" class=\"k\"/><line x1=\"224\" y1=\"45\" x2=\"236\" y2=\"95\" class=\"k\"/><line x1=\"244\" y1=\"45\" x2=\"256\" y2=\"95\" class=\"k\"/><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"tn\">core: μr = 800</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tn\">n = 500 turns per m, I = 1.5 A</text></svg>",
      "cap": "The current fixes H; the core adds M"
    },
    {
      "title": "Which bar is the magnet?",
      "level": "Board 2 marks · HOTS",
      "q": "You have two identical-looking iron bars. One is a magnet and the other is plain unmagnetised iron. With nothing else (no thread, no compass, no other magnet), how can you find which one is the magnet?",
      "hard": "Both bars attract each other whichever ends you bring together, so the obvious test tells you nothing. You need to use where a magnet's strength lies.",
      "steps": [
        {
          "move": "Read",
          "think": "Two bars, one magnet. Any magnet attracts iron, and iron attracts a magnet back, so simply touching them together cannot tell me which is which.",
          "write": "End-to-end attraction happens in every arrangement: no use."
        },
        {
          "move": "Recall",
          "think": "The field of a bar magnet is strongest near its poles, at the ends, and weakest at the middle, on its equator. A plain iron bar has no poles of its own.",
          "write": "Magnet: strong at the ends, very weak at the middle.",
          "fig": "<svg viewBox=\"0 0 290 170\"><polygon points=\"75,73 145,73 145,97 75,97\" class=\"fn\"/><polygon points=\"145,73 215,73 215,97 145,97\" class=\"fo\"/><polygon points=\"75,73 215,73 215,97 75,97\" class=\"k1\"/><text x=\"106.5\" y=\"89.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"183.5\" y=\"89.5\" text-anchor=\"middle\" class=\"tr\">N</text><path d=\"M215 78 C230 40 60 40 75 78\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M215 92 C230 130 60 130 75 92\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"217\" y1=\"85\" x2=\"270\" y2=\"85\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"214\" y1=\"75\" x2=\"258\" y2=\"42\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"214\" y1=\"95\" x2=\"258\" y2=\"128\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"20\" y1=\"85\" x2=\"72\" y2=\"85\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"32\" y1=\"42\" x2=\"75\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"32\" y1=\"128\" x2=\"75\" y2=\"95\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"258\" y=\"26\" text-anchor=\"middle\" class=\"to\">strong</text><text x=\"32\" y=\"26\" text-anchor=\"middle\" class=\"to\">strong</text><text x=\"145\" y=\"158\" text-anchor=\"middle\" class=\"tn\">middle: very weak</text></svg>",
          "cap": "Lines crowd at the ends, almost none leave the middle"
        },
        {
          "move": "Idea",
          "think": "So test the middle. Hold bar A flat and touch one end of bar B to the middle of bar A. Then swap roles.",
          "write": "Touch the end of one bar to the middle of the other, then swap."
        },
        {
          "move": "Reason",
          "think": "If B is the magnet, its pole touches the middle of A, the plain iron, and attracts it strongly. If A is the magnet, the end of plain iron B touches the middle of the magnet, where the field is weak, so there is hardly any pull.",
          "write": "Strong pull: the bar whose end you are using is the magnet. Hardly any pull: the bar whose middle you are touching is the magnet.",
          "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"30\" y=\"30\" width=\"140\" height=\"22\" rx=\"3\" class=\"fs\"/><rect x=\"30\" y=\"30\" width=\"140\" height=\"22\" rx=\"3\" class=\"k1\"/><text x=\"48\" y=\"46\" text-anchor=\"middle\" class=\"tn\">A</text><rect x=\"89\" y=\"52\" width=\"22\" height=\"90\" rx=\"3\" class=\"fs\"/><rect x=\"89\" y=\"52\" width=\"22\" height=\"90\" rx=\"3\" class=\"k1\"/><text x=\"100\" y=\"132\" text-anchor=\"middle\" class=\"tn\">B</text><circle cx=\"100\" cy=\"52\" r=\"4.5\" class=\"dot\"/><text x=\"185\" y=\"70\" text-anchor=\"start\" class=\"tg\">strong pull:</text><text x=\"185\" y=\"86\" text-anchor=\"start\" class=\"ts\">B is the magnet</text><text x=\"185\" y=\"118\" text-anchor=\"start\" class=\"tr\">hardly any:</text><text x=\"185\" y=\"134\" text-anchor=\"start\" class=\"ts\">A is the magnet</text><text x=\"145\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Then swap: the result must reverse</text></svg>",
          "cap": "Touch the end of B to the middle of A"
        },
        {
          "move": "Check",
          "think": "Swapping the bars should give the opposite result, which confirms the test. It also fits Gauss's law thinking: a magnet's field lines leave and enter near the ends, not at its middle.",
          "write": "Two tests give opposite results ✓"
        }
      ],
      "answer": "Touch one end of bar B to the middle of bar A. If there is a strong attraction, B is the magnet. If there is almost none, A is the magnet (its middle has very little pull). Swap the bars to confirm.",
      "carry": "When the obvious test cannot tell two cases apart, look for a place where the two cases behave differently. For a magnet, that place is its middle.",
      "fig": "<svg viewBox=\"0 0 280 120\"><rect x=\"20\" y=\"40\" width=\"110\" height=\"22\" rx=\"3\" class=\"fs\"/><rect x=\"20\" y=\"40\" width=\"110\" height=\"22\" rx=\"3\" class=\"k1\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" class=\"tn\">A</text><rect x=\"150\" y=\"40\" width=\"110\" height=\"22\" rx=\"3\" class=\"fs\"/><rect x=\"150\" y=\"40\" width=\"110\" height=\"22\" rx=\"3\" class=\"k1\"/><text x=\"205\" y=\"55\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"140\" y=\"95\" text-anchor=\"middle\" class=\"to\">One is a magnet. Which?</text></svg>",
      "cap": "Two bars that look the same"
    }
  ],
  "stuck": [
    {
      "move": "Draw the two arrows",
      "how": "Draw $\\vec m$ and $\\vec B$ from one point and mark the angle between them. Torque, energy and work all come from this angle.",
      "eg": "A needle at $30^\\circ$ east of the field: draw $\\vec B$, draw $\\vec m$ at $30^\\circ$, then $\\tau = mB\\sin 30^\\circ$.",
      "fig": "<svg viewBox=\"0 0 260 170\"><line x1=\"90\" y1=\"150\" x2=\"90\" y2=\"22\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"98\" y=\"30\" text-anchor=\"start\" class=\"tn\">B</text><line x1=\"90\" y1=\"150\" x2=\"152.5\" y2=\"41.7\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"165.5\" y=\"38.1\" text-anchor=\"middle\" class=\"to\">m</text><path d=\"M90 100 A50 50 0 0 1 115 106.7\" class=\"k1\"/><text x=\"105.5\" y=\"87.9\" text-anchor=\"middle\" class=\"tn\">30°</text><text x=\"170\" y=\"160\" text-anchor=\"middle\" class=\"tn\">τ = mB sin 30°</text></svg>",
      "cap": "Two arrows from one point, and the angle between them"
    },
    {
      "move": "Borrow the electric pattern",
      "how": "Ask what the same question would be for an electric dipole. Solve that, then swap the symbols.",
      "eg": "Equatorial field of a short magnet: the electric result $\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p}{r^3}$ becomes $\\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^3}$.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"5\" y=\"20\" width=\"125\" height=\"56\" rx=\"8\" class=\"fn\"/><text x=\"67.5\" y=\"45\" text-anchor=\"middle\" class=\"tn\">p/r³ × 1/4πε₀</text><text x=\"67.5\" y=\"61\" text-anchor=\"middle\" class=\"ts\">dipole: E</text><line x1=\"136\" y1=\"48\" x2=\"164\" y2=\"48\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"170\" y=\"20\" width=\"125\" height=\"56\" rx=\"8\" class=\"fg\"/><text x=\"232\" y=\"44\" text-anchor=\"middle\" class=\"tg\">m/r³ × μ₀/4π</text><text x=\"232\" y=\"62\" text-anchor=\"middle\" class=\"ts\">short magnet: B</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"tn\">p → m,  E → B,  1/4πε₀ → μ₀/4π</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"ts\">both on the equator</text></svg>",
      "cap": "Solve the electric version, then swap the symbols"
    },
    {
      "move": "Try the extreme angles",
      "how": "Put $\\theta = 0^\\circ$, $90^\\circ$ and $180^\\circ$ into your answer. The torque and energy must make sense at each.",
      "eg": "At $0^\\circ$ and $180^\\circ$ the torque is zero; the energy is $-mB$ and $+mB$, so only $0^\\circ$ is stable.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"12\" y1=\"14\" x2=\"288\" y2=\"14\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"32\" text-anchor=\"end\" class=\"tn\">B</text><polygon points=\"18,62 50,62 50,78 18,78\" class=\"fn\"/><polygon points=\"50,62 82,62 82,78 50,78\" class=\"fo\"/><polygon points=\"18,62 82,62 82,78 18,78\" class=\"k1\"/><polygon points=\"142,102 142,70 158,70 158,102\" class=\"fn\"/><polygon points=\"142,70 142,38 158,38 158,70\" class=\"fo\"/><polygon points=\"142,102 142,38 158,38 158,102\" class=\"k1\"/><polygon points=\"282,78 250,78 250,62 282,62\" class=\"fn\"/><polygon points=\"250,78 218,78 218,62 250,62\" class=\"fo\"/><polygon points=\"282,78 218,78 218,62 282,62\" class=\"k1\"/><line x1=\"28\" y1=\"46\" x2=\"72\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"172\" y1=\"92\" x2=\"172\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"272\" y1=\"46\" x2=\"228\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"180\" y=\"74\" text-anchor=\"start\" class=\"to\">m</text><text x=\"50\" y=\"118\" text-anchor=\"middle\" class=\"tn\">0°</text><text x=\"150\" y=\"118\" text-anchor=\"middle\" class=\"tn\">90°</text><text x=\"250\" y=\"118\" text-anchor=\"middle\" class=\"tn\">180°</text><text x=\"50\" y=\"138\" text-anchor=\"middle\" class=\"ts\">τ = 0</text><text x=\"150\" y=\"138\" text-anchor=\"middle\" class=\"ts\">τ = mB</text><text x=\"250\" y=\"138\" text-anchor=\"middle\" class=\"ts\">τ = 0</text><text x=\"50\" y=\"156\" text-anchor=\"middle\" class=\"ts\">U = −mB</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">U = 0</text><text x=\"250\" y=\"156\" text-anchor=\"middle\" class=\"ts\">U = +mB</text><text x=\"50\" y=\"172\" text-anchor=\"middle\" class=\"tg\">stable</text><text x=\"250\" y=\"172\" text-anchor=\"middle\" class=\"tr\">unstable</text></svg>",
      "cap": "Test 0°, 90° and 180°"
    },
    {
      "move": "Check with units",
      "how": "If you forget a formula, make the units match. A wrong formula often has the wrong unit.",
      "eg": "$mB$ has units of A m² times T, which is N m or J, so $mB$ can be a torque or an energy, while $m/B$ cannot.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"10\" width=\"70\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"40\" y=\"32\" text-anchor=\"middle\" class=\"tn\">m</text><text x=\"40\" y=\"48\" text-anchor=\"middle\" class=\"ts\">A m²</text><text x=\"84\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"93\" y=\"10\" width=\"92\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"139\" y=\"32\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"139\" y=\"48\" text-anchor=\"middle\" class=\"ts\">T = N/(A m)</text><text x=\"194\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"203\" y=\"10\" width=\"92\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"249\" y=\"32\" text-anchor=\"middle\" class=\"tg\">N m</text><text x=\"249\" y=\"50\" text-anchor=\"middle\" class=\"ts\">torque or J</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">m/B would give A² m³/N: no such quantity here</text></svg>",
      "cap": "mB comes out in N m, the unit of torque and of energy"
    },
    {
      "move": "Follow the lines round",
      "how": "Magnetic field lines never end. Follow one all the way round, through the magnet, and it shows you the flux and the field direction.",
      "eg": "Inside a bar magnet the lines run from S to N, so the flux through any closed surface is zero.",
      "fig": "<svg viewBox=\"0 0 290 180\"><polygon points=\"85,73 145,73 145,97 85,97\" class=\"fn\"/><polygon points=\"145,73 205,73 205,97 145,97\" class=\"fo\"/><polygon points=\"85,73 205,73 205,97 85,97\" class=\"k1\"/><text x=\"98\" y=\"89.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"192\" y=\"89.5\" text-anchor=\"middle\" class=\"tr\">N</text><path d=\"M205 80 C215 25 75 25 85 80\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M205 90 C215 145 75 145 85 90\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"110\" y1=\"85\" x2=\"180\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"66\" text-anchor=\"middle\" class=\"to\">inside</text><ellipse cx=\"145\" cy=\"85\" rx=\"118\" ry=\"70\" class=\"k1 d\"/><text x=\"145\" y=\"174\" text-anchor=\"middle\" class=\"tg\">Lines out = lines in: net flux 0</text></svg>",
      "cap": "Every line closes through the magnet, S to N inside"
    },
    {
      "move": "Shrink to the atom",
      "how": "Picture each atom as a tiny current loop with its own moment. Ask what the outside field and the temperature do to these little loops.",
      "eg": "Ferromagnet: whole regions (domains) of loops already point together; a field just grows the domains that point its way.",
      "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"12\" y=\"20\" width=\"110\" height=\"80\" class=\"fs\"/><rect x=\"12\" y=\"20\" width=\"110\" height=\"80\" class=\"k1\"/><line x1=\"67\" y1=\"20\" x2=\"67\" y2=\"100\" class=\"k1\"/><line x1=\"12\" y1=\"60\" x2=\"122\" y2=\"60\" class=\"k1\"/><line x1=\"25\" y1=\"40\" x2=\"55\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"95\" y1=\"52\" x2=\"95\" y2=\"28\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"55\" y1=\"72\" x2=\"30\" y2=\"88\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"82\" y1=\"80\" x2=\"110\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"67\" y=\"118\" text-anchor=\"middle\" class=\"ts\">no field</text><line x1=\"135\" y1=\"60\" x2=\"165\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"178\" y=\"20\" width=\"110\" height=\"80\" class=\"fs\"/><rect x=\"178\" y=\"20\" width=\"110\" height=\"80\" class=\"k1\"/><line x1=\"258\" y1=\"20\" x2=\"258\" y2=\"100\" class=\"k1\"/><line x1=\"258\" y1=\"60\" x2=\"288\" y2=\"60\" class=\"k1\"/><line x1=\"192\" y1=\"60\" x2=\"242\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"217\" y=\"50\" text-anchor=\"middle\" class=\"to\">grows</text><line x1=\"273\" y1=\"52\" x2=\"273\" y2=\"28\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"266\" y1=\"80\" x2=\"282\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"233\" y=\"118\" text-anchor=\"middle\" class=\"ts\">field B on</text><line x1=\"178\" y1=\"140\" x2=\"288\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"178\" y=\"158\" text-anchor=\"start\" class=\"tn\">B</text></svg>",
      "cap": "A field grows the domains that already point its way"
    }
  ],
  "checks": [
    "Inside a magnet $\\vec m$ and $\\vec B$ both point from S to N; outside, the lines go from N round to S.",
    "$U = -mB\\cos\\theta$ is lowest when $\\vec m$ is along $\\vec B$; the work you do is $U_{final} - U_{initial}$.",
    "Units: $m$ in A m² (J/T), $M$ and $H$ in A/m, $B$ in T; $\\chi$ and $\\mu_r$ have no unit.",
    "Diamagnetic $\\chi$ is negative but never below $-1$, so $\\mu_r$ is never negative; a large $\\chi$ means a ferromagnet."
  ],
  "life": {
    "examples": [
      {
        "title": "A magnetic dipole in a uniform field",
        "q": "A magnetic needle of moment $m$ can turn freely in a uniform field $\\vec B$. Show that it is in stable equilibrium at $\\theta = 0^\\circ$ and in unstable equilibrium at $\\theta = 180^\\circ$.",
        "life": "A compass needle always comes to rest along the magnetic field where it is (roughly north to south). Flick it aside and it swings back, rocks a little, and settles in the same direction.",
        "solve": "The real thing says: there is a torque pulling the needle back towards $\\vec B$, and lined up is the lowest-energy position. Prove it: $\\tau = mB\\sin\\theta$ turns $\\vec m$ towards $\\vec B$ for every $\\theta$ between $0^\\circ$ and $180^\\circ$. $U = -mB\\cos\\theta$ is least, $-mB$, at $0^\\circ$, so a flicked needle returns there: stable. At $180^\\circ$, $U = +mB$ is the greatest, so the smallest nudge makes the needle swing right round: unstable.",
        "cap": "The torque turns the needle back along B",
        "fig": "<svg viewBox=\"0 0 280 190\"><circle cx=\"120\" cy=\"98\" r=\"80\" class=\"fs\"/><circle cx=\"120\" cy=\"98\" r=\"80\" class=\"k\"/><text x=\"120\" y=\"33\" text-anchor=\"middle\" class=\"tn\">N</text><text x=\"120\" y=\"172\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"52\" y=\"102\" text-anchor=\"middle\" class=\"tn\">W</text><text x=\"188\" y=\"102\" text-anchor=\"middle\" class=\"tn\">E</text><line x1=\"240\" y1=\"170\" x2=\"240\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"248\" y=\"40\" text-anchor=\"start\" class=\"tn\">B</text><polygon points=\"94,53 126.1,94.5 120,98 113.9,101.5\" class=\"pos\"/><polygon points=\"146,143 126.1,94.5 120,98 113.9,101.5\" class=\"fn\"/><polygon points=\"94,53 126.1,94.5 146,143 113.9,101.5\" class=\"k1\"/><circle cx=\"120\" cy=\"98\" r=\"3\" class=\"ink\"/><path d=\"M94.6 48.1 A56 56 0 0 1 113.2 42.4\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"81.8\" y=\"49.1\" text-anchor=\"middle\" class=\"to\">τ</text><line x1=\"120\" y1=\"98\" x2=\"120\" y2=\"40\" class=\"m d\"/><path d=\"M120 68 A30 30 0 0 0 105 72\" class=\"k1\"/><text x=\"110.3\" y=\"59.2\" text-anchor=\"middle\" class=\"tn\">θ</text></svg>"
      },
      {
        "title": "Ferro, para and diamagnetic materials",
        "q": "The susceptibilities of iron, aluminium and copper are about $10^{3}$, $+2.3 \\times 10^{-5}$ and $-1 \\times 10^{-5}$. Classify each material and say how it behaves near a strong magnet.",
        "life": "A fridge magnet sticks firmly to the door of a steel almirah or a fridge, but it will not stay on an aluminium vessel or a copper pot.",
        "solve": "The real thing says: iron responds hugely, aluminium and copper hardly at all. Prove it: $M = \\chi H$, so in the same field iron is magnetised about $10^{3}/(2.3 \\times 10^{-5}) \\approx 4 \\times 10^{7}$ times more than aluminium. Iron is ferromagnetic: strongly attracted. Aluminium is paramagnetic ($\\chi$ small and positive): very weakly attracted. Copper is diamagnetic ($\\chi$ small and negative): very weakly repelled. Both weak effects are far too small to hold up a fridge magnet.",
        "cap": "Same magnet, very different χ",
        "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"15\" y=\"15\" width=\"110\" height=\"130\" class=\"fs\"/><rect x=\"15\" y=\"15\" width=\"110\" height=\"130\" class=\"k\"/><line x1=\"70\" y1=\"15\" x2=\"70\" y2=\"145\" class=\"k1\"/><circle cx=\"60\" cy=\"80\" r=\"3\" class=\"ink\"/><circle cx=\"80\" cy=\"80\" r=\"3\" class=\"ink\"/><rect x=\"92\" y=\"50\" width=\"18\" height=\"26\" rx=\"3\" class=\"fo\"/><rect x=\"92\" y=\"50\" width=\"18\" height=\"26\" rx=\"3\" class=\"k1\"/><text x=\"101\" y=\"100\" text-anchor=\"middle\" class=\"tg\">sticks</text><text x=\"70\" y=\"164\" text-anchor=\"middle\" class=\"ts\">steel almirah</text><text x=\"70\" y=\"182\" text-anchor=\"middle\" class=\"tn\">χ ≈ 10³</text><path d=\"M170 70 L260 70 L250 140 L180 140 Z\" class=\"fn\"/><path d=\"M170 70 L260 70 L250 140 L180 140 Z\" class=\"k\"/><rect x=\"268\" y=\"26\" width=\"18\" height=\"26\" rx=\"3\" class=\"fo\"/><rect x=\"268\" y=\"26\" width=\"18\" height=\"26\" rx=\"3\" class=\"k1\"/><line x1=\"277\" y1=\"58\" x2=\"277\" y2=\"128\" class=\"r\" marker-end=\"url(#am)\"/><text x=\"215\" y=\"108\" text-anchor=\"middle\" class=\"tr\">falls off</text><text x=\"215\" y=\"164\" text-anchor=\"middle\" class=\"ts\">aluminium vessel</text><text x=\"215\" y=\"182\" text-anchor=\"middle\" class=\"tn\">χ ≈ 2 × 10⁻⁵</text></svg>"
      },
      {
        "title": "A solenoid with a soft-iron core",
        "q": "A long solenoid has 1000 turns per metre and carries $1.0\\text{ A}$. Find the field $B$ inside it (a) with air inside, (b) with a soft-iron core of relative permeability 1000.",
        "life": "Cranes in scrapyards lift heaps of iron scrap with a big electromagnet: a coil wound on a soft-iron core. When the current is switched off, the scrap drops.",
        "solve": "The real thing says: the iron core makes the field far stronger, and soft iron does not stay magnetised. Prove it: $H = nI = 1000\\text{ A/m}$. (a) $B = \\mu_0 H = 4\\pi \\times 10^{-7} \\times 1000 \\approx 1.26 \\times 10^{-3}\\text{ T}$. (b) $B = \\mu_0\\mu_r H \\approx 1.26\\text{ T}$, a thousand times more. Switch off the current and $H = 0$; soft iron keeps almost none of its magnetisation, so the load falls.",
        "cap": "Coil sets H; the soft-iron core multiplies B",
        "fig": "<svg viewBox=\"0 0 290 190\"><line x1=\"145\" y1=\"4\" x2=\"145\" y2=\"30\" class=\"k\"/><rect x=\"105\" y=\"30\" width=\"80\" height=\"14\" class=\"fs\"/><rect x=\"105\" y=\"30\" width=\"80\" height=\"14\" class=\"k1\"/><rect x=\"105\" y=\"52\" width=\"80\" height=\"40\" class=\"fo\"/><rect x=\"105\" y=\"52\" width=\"80\" height=\"40\" class=\"k1\"/><line x1=\"107.7\" y1=\"47\" x2=\"115.7\" y2=\"97\" class=\"k\"/><line x1=\"121\" y1=\"47\" x2=\"129\" y2=\"97\" class=\"k\"/><line x1=\"134.3\" y1=\"47\" x2=\"142.3\" y2=\"97\" class=\"k\"/><line x1=\"147.7\" y1=\"47\" x2=\"155.7\" y2=\"97\" class=\"k\"/><line x1=\"161\" y1=\"47\" x2=\"169\" y2=\"97\" class=\"k\"/><line x1=\"174.3\" y1=\"47\" x2=\"182.3\" y2=\"97\" class=\"k\"/><text x=\"96\" y=\"77\" text-anchor=\"end\" class=\"tn\">soft iron</text><text x=\"198\" y=\"66\" text-anchor=\"start\" class=\"tn\">coil: H = nI</text><line x1=\"145\" y1=\"100\" x2=\"145\" y2=\"128\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"198\" y=\"116\" text-anchor=\"start\" class=\"to\">B = μ₀μr nI</text><rect x=\"98\" y=\"134\" width=\"30\" height=\"12\" rx=\"2\" class=\"fs\"/><rect x=\"98\" y=\"134\" width=\"30\" height=\"12\" rx=\"2\" class=\"k1\"/><rect x=\"132\" y=\"136\" width=\"40\" height=\"10\" rx=\"2\" class=\"fs\"/><rect x=\"132\" y=\"136\" width=\"40\" height=\"10\" rx=\"2\" class=\"k1\"/><rect x=\"110\" y=\"148\" width=\"26\" height=\"12\" rx=\"2\" class=\"fs\"/><rect x=\"110\" y=\"148\" width=\"26\" height=\"12\" rx=\"2\" class=\"k1\"/><rect x=\"140\" y=\"149\" width=\"34\" height=\"11\" rx=\"2\" class=\"fs\"/><rect x=\"140\" y=\"149\" width=\"34\" height=\"11\" rx=\"2\" class=\"k1\"/><text x=\"145\" y=\"180\" text-anchor=\"middle\" class=\"ts\">iron scrap</text><text x=\"198\" y=\"150\" text-anchor=\"start\" class=\"ts\">switch off:</text><text x=\"198\" y=\"165\" text-anchor=\"start\" class=\"ts\">the scrap drops</text></svg>"
      }
    ]
  }
};
