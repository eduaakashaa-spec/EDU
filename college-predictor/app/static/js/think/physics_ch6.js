/* Physics Studio (Class 12), Chapter 6 Electromagnetic Induction: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: mu_0 = 4 pi x 10^-7 T m/A. */
window.TK = {
  "studio": "physics",
  "id": "ch6",
  "model": {
    "name": "Flux, change, size, direction, energy",
    "idea": "Every question in this chapter asks one thing: is the magnetic flux through a circuit changing, and how fast? Write the flux, find what is making it change, get the size of the emf from Faraday's law and its direction from Lenz's law, then check that no energy is coming from nowhere.",
    "steps": [
      {
        "k": "Write the flux",
        "ask": "What is $\\Phi = BA\\cos\\theta$ here, and what is $\\theta$ measured from?",
        "tip": "$\\theta$ is the angle between $\\vec B$ and the normal to the loop (the area vector), not the plane of the loop. For $N$ turns, use the flux linkage $N\\Phi$."
      },
      {
        "k": "Find what changes",
        "ask": "Is it $B$, the area $A$, or the angle $\\theta$ that changes with time?",
        "tip": "Moving magnet or changing current nearby: $B$ changes. Sliding rod: $A$ changes. Rotating coil: $\\theta$ changes. No change, no emf, however strong the field."
      },
      {
        "k": "Size from Faraday",
        "ask": "How fast is the flux linkage changing?",
        "tip": "$|\\varepsilon| = N\\dfrac{d\\Phi}{dt}$. For a rod, $\\varepsilon = Blv$. The charge that flows, $Q = N\\Delta\\Phi/R$, does not depend on how fast the change happens."
      },
      {
        "k": "Direction from Lenz",
        "ask": "Is the flux growing or shrinking, and which way must the induced field point to fight that change?",
        "tip": "Growing flux: induced field opposite to the original. Shrinking flux: induced field the same way. Then the right-hand grip rule gives the current."
      },
      {
        "k": "Energy check",
        "ask": "Who does the work that ends up as heat in the circuit?",
        "tip": "The induced current always makes a force that opposes the motion. The mechanical power you put in equals $I^2R$ in the circuit."
      }
    ],
    "cues": [
      [
        "a magnet falls through a coil or a ring",
        "Lenz: the ring opposes both the approach and the leaving, so the magnet falls with an acceleration less than $g$"
      ],
      [
        "a rod slides on rails in a field",
        "$\\varepsilon = Blv$, $I = Blv/R$, and a retarding force $\\dfrac{B^2l^2v}{R}$ on the rod"
      ],
      [
        "the charge that flows through a coil",
        "$Q = \\dfrac{N\\Delta\\Phi}{R}$: only the total change in flux matters, not the time"
      ],
      [
        "a coil rotating in a uniform field",
        "$\\varepsilon = NBA\\omega\\sin\\omega t$; the emf is largest when the plane of the coil is parallel to $\\vec B$"
      ],
      [
        "the current in one coil changes, find the emf in another",
        "mutual induction: $\\varepsilon_2 = -M\\dfrac{dI_1}{dt}$"
      ],
      [
        "a spark when a switch is opened",
        "self-induction: $\\varepsilon = -L\\dfrac{dI}{dt}$ is large because the current falls very quickly"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><circle cx=\"95\" cy=\"95\" r=\"55\" class=\"fs\"/><circle cx=\"95\" cy=\"95\" r=\"55\" class=\"k\"/><text x=\"65\" y=\"74\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"65\" y=\"99\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"65\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"95\" y=\"74\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"95\" y=\"99\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"95\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"74\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"99\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><path d=\"M143.3 135.5 A63 63 0 0 0 143.3 54.5\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M46.7 54.5 A63 63 0 0 0 46.7 135.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"165\" y=\"99\" text-anchor=\"start\" class=\"to\">I</text><text x=\"95\" y=\"180\" text-anchor=\"middle\" class=\"ts\">loop in the page</text><text x=\"234\" y=\"30\" text-anchor=\"middle\" class=\"tn\">Φ = BA cos θ</text><text x=\"234\" y=\"48\" text-anchor=\"middle\" class=\"ts\">B into page, growing</text><line x1=\"234\" y1=\"56\" x2=\"234\" y2=\"74\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"234\" y=\"92\" text-anchor=\"middle\" class=\"tn\">|ε| = N dΦ/dt</text><line x1=\"234\" y1=\"100\" x2=\"234\" y2=\"118\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"234\" y=\"136\" text-anchor=\"middle\" class=\"to\">Lenz: I fights it</text><text x=\"234\" y=\"154\" text-anchor=\"middle\" class=\"ts\">induced B out of page</text></svg>",
    "cap": "Flux into the page is growing, so the induced current makes a field out of the page."
  },
  "critical": [
    {
      "type": "why",
      "q": "Why must there be a minus sign in Faraday's law? What would go wrong if the induced current helped the change instead of opposing it?",
      "hint": "Push a magnet towards a coil. If the induced current attracted the magnet, what would happen to the magnet's speed, and to the current after that?",
      "answer": "The minus sign is Lenz's law: the induced emf opposes the change in flux that causes it. If the induced current helped the change, a magnet nudged towards a coil would be pulled in faster, which would induce a bigger current, which would pull harder, and so on. The magnet would gain kinetic energy and the coil would produce heat with no work done by anyone. That breaks conservation of energy, so the induced current must oppose the change.",
      "fig": "<svg viewBox=\"0 0 290 160\"><polygon points=\"30,68 80,68 80,92 30,92\" class=\"fn\"/><polygon points=\"80,68 130,68 130,92 80,92\" class=\"fo\"/><polygon points=\"30,68 130,68 130,92 30,92\" class=\"k1\"/><text x=\"52.5\" y=\"84.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"107.5\" y=\"84.5\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"55\" y1=\"48\" x2=\"105\" y2=\"48\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"40\" text-anchor=\"middle\" class=\"tn\">push</text><ellipse cx=\"215\" cy=\"80\" rx=\"12\" ry=\"48\" class=\"k\"/><text x=\"215\" y=\"24\" text-anchor=\"middle\" class=\"ts\">coil</text><text x=\"165\" y=\"75\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"to\">Push or pull on the magnet?</text></svg>",
      "cap": "Does the coil push the magnet back or pull it in?"
    },
    {
      "type": "predict",
      "q": "A strong small magnet is dropped down a long vertical copper pipe, and then down a plastic pipe of the same size. Predict how the two falls compare.",
      "hint": "Think of the copper pipe as a stack of closed copper rings. What happens in the rings just below and just above the falling magnet? Can the plastic pipe do the same?",
      "answer": "In the copper pipe the magnet falls much more slowly. Each ring of copper below the magnet sees its flux increasing and each ring above sees it decreasing, so currents are induced in them. By Lenz's law these currents oppose the relative motion: the ring below pushes the magnet up and the ring above pulls it up. Plastic is an insulator, so no current flows and the magnet falls freely, as in air. (Currents swirling in a solid piece of metal like this are called eddy currents; the lesson treats them as enrichment, beyond the board syllabus.)",
      "fig": "<svg viewBox=\"0 0 280 190\"><rect x=\"55\" y=\"15\" width=\"50\" height=\"150\" class=\"fo\"/><rect x=\"55\" y=\"15\" width=\"50\" height=\"150\" class=\"k\"/><line x1=\"55\" y1=\"40\" x2=\"105\" y2=\"40\" class=\"m d\"/><line x1=\"55\" y1=\"65\" x2=\"105\" y2=\"65\" class=\"m d\"/><line x1=\"55\" y1=\"90\" x2=\"105\" y2=\"90\" class=\"m d\"/><line x1=\"55\" y1=\"115\" x2=\"105\" y2=\"115\" class=\"m d\"/><line x1=\"55\" y1=\"140\" x2=\"105\" y2=\"140\" class=\"m d\"/><polygon points=\"87,35 87,50 73,50 73,35\" class=\"fn\"/><polygon points=\"87,50 87,65 73,65 73,50\" class=\"fo\"/><polygon points=\"87,35 87,65 73,65 73,35\" class=\"k1\"/><line x1=\"80\" y1=\"75\" x2=\"80\" y2=\"105\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"92\" y=\"98\" text-anchor=\"start\" class=\"to\">?</text><text x=\"80\" y=\"182\" text-anchor=\"middle\" class=\"tn\">copper</text><rect x=\"175\" y=\"15\" width=\"50\" height=\"150\" class=\"fw\"/><rect x=\"175\" y=\"15\" width=\"50\" height=\"150\" class=\"k\"/><polygon points=\"207,35 207,50 193,50 193,35\" class=\"fn\"/><polygon points=\"207,50 207,65 193,65 193,50\" class=\"fo\"/><polygon points=\"207,35 207,65 193,65 193,35\" class=\"k1\"/><line x1=\"200\" y1=\"75\" x2=\"200\" y2=\"105\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"212\" y=\"98\" text-anchor=\"start\" class=\"to\">?</text><text x=\"200\" y=\"182\" text-anchor=\"middle\" class=\"tn\">plastic</text></svg>",
      "cap": "Think of the copper pipe as a stack of rings"
    },
    {
      "type": "whatif",
      "q": "A metal rod slides at a steady speed across a uniform magnetic field, at right angles to it. What if the rod is not touching any circuit at all? Is there still an emf? Do you still need a force to keep it moving?",
      "hint": "The magnetic force on the free electrons in the rod does not need a circuit. What happens to those electrons, and does any current keep flowing?",
      "answer": "Yes, there is still an emf $Blv$ between the ends. The magnetic force pushes electrons towards one end until the electric field from the separated charges balances it, so the ends stay at a potential difference $Blv$. But no current flows after that brief moment, so there is no magnetic force $BIl$ on the rod. On a frictionless track, no force is needed to keep it moving at a steady speed: no current, no heat, no work.",
      "fig": "<svg viewBox=\"0 0 280 170\"><text x=\"30\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"30\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"30\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"30\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"58\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"58\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"58\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"58\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"86\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"86\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"86\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"86\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"198\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"198\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"198\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"198\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"226\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"226\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"226\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"226\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"94\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"124\" text-anchor=\"middle\" class=\"ts\">×</text><line x1=\"120\" y1=\"22\" x2=\"120\" y2=\"128\" class=\"k w4\"/><text x=\"128\" y=\"22\" text-anchor=\"start\" class=\"tn\">P</text><text x=\"128\" y=\"134\" text-anchor=\"start\" class=\"tn\">Q</text><line x1=\"126\" y1=\"76\" x2=\"176\" y2=\"76\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"95\" text-anchor=\"middle\" class=\"to\">v</text><text x=\"140\" y=\"160\" text-anchor=\"middle\" class=\"to\">emf between P and Q? force needed?</text></svg>",
      "cap": "A rod moving across the field, joined to nothing"
    },
    {
      "type": "flaw",
      "q": "A student says: \"At the instant the plane of a rotating coil is parallel to the magnetic field, no flux passes through it, so the induced emf must be zero at that instant.\" Where is the flaw?",
      "hint": "The emf depends on the flux, or on how fast the flux is changing? Sketch $\\Phi = NBA\\cos\\omega t$ and look at its slope where it crosses zero.",
      "answer": "The emf depends on the rate of change of flux, not on the flux itself. With $\\Phi = NBA\\cos\\omega t$, the emf is $NBA\\omega\\sin\\omega t$. When the plane is parallel to $\\vec B$, $\\omega t = 90^\\circ$: the flux is zero, but it is changing fastest there (the cosine graph is steepest where it crosses zero), so the emf is at its maximum, $NBA\\omega$.",
      "fig": "<svg viewBox=\"0 0 290 180\"><line x1=\"30\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"160\" x2=\"30\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"24\" y=\"22\" text-anchor=\"end\" class=\"tn\">Φ</text><text x=\"278\" y=\"106\" text-anchor=\"end\" class=\"tn\">t</text><polyline points=\"30,30 33.4,30.3 36.7,31.1 40.1,32.5 43.4,34.4 46.8,36.8 50.1,39.7 53.5,43 56.9,46.8 60.2,51 63.6,55.5 66.9,60.4 70.3,65.5 73.6,70.9 77,76.4 80.4,82.1 83.7,87.8 87.1,93.5 90.4,99.3 93.8,104.9 97.1,110.4 100.5,115.7 103.9,120.8 107.2,125.6 110.6,130 113.9,134.1 117.3,137.8 120.6,141.1 124,143.8 127.4,146.1 130.7,147.9 134.1,149.1 137.4,149.8 140.8,150 144.1,149.6 147.5,148.6 150.9,147.1 154.2,145.1 157.6,142.6 160.9,139.6 164.3,136.1 167.6,132.3 171,128 174.4,123.4 177.7,118.4 181.1,113.2 184.4,107.8 187.8,102.3 191.1,96.6 194.5,90.9 197.9,85.1 201.2,79.4 204.6,73.8 207.9,68.3 211.3,63.1 214.6,58.1 218,53.4 221.4,49 224.7,45 228.1,41.4 231.4,38.2 234.8,35.6 238.1,33.4 241.5,31.8 244.9,30.6 248.2,30.1 251.6,30.1 254.9,30.6 258.3,31.7 261.6,33.3 265,35.4\" class=\"k\"/><line x1=\"65\" y1=\"55.7\" x2=\"105\" y2=\"124.3\" class=\"a d\"/><circle cx=\"85\" cy=\"90\" r=\"5\" class=\"dot\"/><text x=\"100\" y=\"62\" text-anchor=\"start\" class=\"to\">plane ∥ B: Φ = 0</text><text x=\"100\" y=\"78\" text-anchor=\"start\" class=\"ts\">how steep here?</text><text x=\"50\" y=\"24\" text-anchor=\"start\" class=\"ts\">plane ⊥ B</text><text x=\"30\" y=\"176\" text-anchor=\"start\" class=\"tn\">Φ = NBA cos ωt</text></svg>",
      "cap": "Where Φ crosses zero, look at how steep it is"
    },
    {
      "type": "compare",
      "q": "A magnet is pushed into a coil once quickly and once slowly, ending in the same position. Compare the induced emf, the charge that flows and the heat produced in the two cases.",
      "hint": "Which quantities depend on $\\Delta\\Phi$ alone, and which depend on $\\Delta\\Phi$ and $\\Delta t$ together?",
      "answer": "The flux change $\\Delta\\Phi$ is the same both times. The emf, $N\\Delta\\Phi/\\Delta t$, is larger when the push is quick. The charge, $Q = N\\Delta\\Phi/R$, is exactly the same, because $\\Delta t$ cancels. The heat is larger when the push is quick: for a steady rate it is $\\dfrac{\\varepsilon^2}{R}\\Delta t = \\dfrac{(N\\Delta\\Phi)^2}{R\\,\\Delta t}$, so halving the time doubles the heat, and you do more work pushing the magnet in.",
      "fig": "<svg viewBox=\"0 0 290 168\"><line x1=\"15\" y1=\"120\" x2=\"140\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"15\" y1=\"120\" x2=\"15\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"77\" y=\"162\" text-anchor=\"middle\" class=\"tn\">quick push</text><path d=\"M15 105 H55 L75 40 H135\" class=\"k\"/><line x1=\"55\" y1=\"125\" x2=\"55\" y2=\"131\" class=\"k1\"/><line x1=\"75\" y1=\"125\" x2=\"75\" y2=\"131\" class=\"k1\"/><text x=\"65\" y=\"144\" text-anchor=\"middle\" class=\"ts\">Δt</text><line x1=\"155\" y1=\"120\" x2=\"280\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"155\" y1=\"120\" x2=\"155\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"217\" y=\"162\" text-anchor=\"middle\" class=\"tn\">slow push</text><path d=\"M155 105 H175 L255 40 H275\" class=\"k\"/><line x1=\"175\" y1=\"125\" x2=\"175\" y2=\"131\" class=\"k1\"/><line x1=\"255\" y1=\"125\" x2=\"255\" y2=\"131\" class=\"k1\"/><text x=\"215\" y=\"144\" text-anchor=\"middle\" class=\"ts\">Δt</text><line x1=\"145\" y1=\"105\" x2=\"145\" y2=\"42\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"145\" y=\"16\" text-anchor=\"middle\" class=\"tg\">same ΔΦ</text><text x=\"22\" y=\"30\" text-anchor=\"start\" class=\"tn\">Φ</text><text x=\"162\" y=\"30\" text-anchor=\"start\" class=\"tn\">Φ</text></svg>",
      "cap": "The same change in flux, made fast or slow"
    },
    {
      "type": "real",
      "q": "When you switch off a circuit containing a large electromagnet, a spark often jumps across the switch. Why?",
      "hint": "How fast does the current fall when the switch opens? What does a coil do when its current changes quickly?",
      "answer": "When the switch opens, the current tries to fall to zero in a very short time, so $dI/dt$ is huge. The coil's self-induced emf, $\\varepsilon = -L\\,dI/dt$, opposes this fall and can be very large, much bigger than the battery voltage. That large emf across the tiny gap of the opening switch can break down the air, and the current keeps flowing for a moment as a spark."
    },
    {
      "type": "real",
      "q": "A phone placed on a wireless charging pad charges with no wire between them. How does energy get across, and why must the pad use alternating current, not steady DC?",
      "hint": "There is a coil in the pad and a coil in the phone. What links them, and what must happen to it for an emf to appear in the phone's coil?",
      "answer": "This is mutual induction. An alternating current in the pad's coil makes a changing magnetic flux, part of which passes through the coil in the phone and induces an emf there, $\\varepsilon_2 = -M\\,dI_1/dt$. A steady DC current would make a steady flux, so $dI_1/dt = 0$ and there would be no emf in the phone, except for a brief pulse when the current is switched on or off.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"50\" y=\"30\" width=\"150\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"50\" y=\"30\" width=\"150\" height=\"30\" rx=\"6\" class=\"k1\"/><ellipse cx=\"125\" cy=\"45\" rx=\"45\" ry=\"8\" class=\"k1\"/><ellipse cx=\"125\" cy=\"45\" rx=\"30\" ry=\"5\" class=\"k1\"/><text x=\"214\" y=\"50\" text-anchor=\"start\" class=\"ts\">phone coil</text><rect x=\"40\" y=\"115\" width=\"170\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"115\" width=\"170\" height=\"30\" rx=\"6\" class=\"k1\"/><ellipse cx=\"125\" cy=\"130\" rx=\"45\" ry=\"8\" class=\"k\"/><ellipse cx=\"125\" cy=\"130\" rx=\"30\" ry=\"5\" class=\"k\"/><text x=\"220\" y=\"135\" text-anchor=\"start\" class=\"ts\">pad coil</text><path d=\"M100 125 C90 90 90 70 100 50\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M150 125 C160 90 160 70 150 50\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"125\" y=\"92\" text-anchor=\"middle\" class=\"ts\">flux</text><text x=\"125\" y=\"166\" text-anchor=\"middle\" class=\"tn\">AC in the pad coil</text><text x=\"22\" y=\"92\" text-anchor=\"start\" class=\"ts\">gap</text></svg>",
      "cap": "Two coils, no wire between them"
    },
    {
      "type": "predict",
      "q": "Two flat coils face each other on the same axis. A current is switched on in coil 1, flowing clockwise as seen by someone looking along the axis from behind coil 2. Predict the direction of the current induced in coil 2 at that moment, and whether the coils attract or repel.",
      "hint": "Switching on means the flux through coil 2 is growing. The induced field must fight that growth. Then recall what currents in the same and opposite directions do to each other.",
      "answer": "The flux through coil 2 is growing, so the induced current in coil 2 makes a field opposite to coil 1's field: it flows anticlockwise as seen by the same observer. Currents in opposite directions repel, so coil 2 is pushed away from coil 1, which also fights the change. When the current in coil 1 is switched off, everything reverses: coil 2 gets a clockwise current and the coils attract."
    }
  ],
  "worked": [
    {
      "title": "A rod sliding on rails",
      "level": "Board 5 marks · JEE Main",
      "q": "Two smooth parallel rails lie flat in the plane of the page, $0.40$ m apart, joined at their left ends by a $2.0\\,\\Omega$ resistor. A uniform field of $0.50$ T points into the page. A metal rod lies across the rails and is pulled to the right at a steady $5.0$ m/s. The rod and rails have negligible resistance. Find the emf, the current and its direction, the force needed to keep the rod moving, and show that energy is conserved.",
      "hard": "The numbers are easy. What makes it a 5-mark question is getting the direction of the current and the force right, and linking the mechanical work to the heat.",
      "steps": [
        {
          "move": "Picture",
          "think": "A rectangle: resistor on the left, rod on the right, rails top and bottom, field into the page everywhere. As the rod moves right, the area of the loop grows.",
          "write": "$B = 0.50$ T (into page), $l = 0.40$ m, $v = 5.0$ m/s, $R = 2.0\\,\\Omega$"
        },
        {
          "move": "Do",
          "think": "The flux grows at the rate $Blv$, so that is the emf. Then Ohm's law gives the current.",
          "write": "$\\varepsilon = Blv = 0.50 \\times 0.40 \\times 5.0 = 1.0\\text{ V}$; $I = \\dfrac{1.0}{2.0} = 0.50\\text{ A}$"
        },
        {
          "move": "Reason",
          "think": "Direction: the flux into the page is growing, so the induced field must point out of the page inside the loop. Out of the page inside a loop means an anticlockwise current. So the current flows up the rod, from the bottom rail to the top rail. Checking with the force on charges: $q\\vec v \\times \\vec B$ with $\\vec v$ to the right and $\\vec B$ into the page points up the page. They agree.",
          "write": "Current anticlockwise: up the rod, through the resistor from top to bottom.",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"40\" x2=\"285\" y2=\"40\" class=\"k\"/><line x1=\"40\" y1=\"130\" x2=\"285\" y2=\"130\" class=\"k\"/><path d=\"M40 40 V69 l8 4 l-16 8 l16 8 l-16 8 l16 8 l-8 4 V130\" class=\"k\"/><line x1=\"200\" y1=\"32\" x2=\"200\" y2=\"138\" class=\"k w4\"/><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"ts\">B into page, flux growing</text><line x1=\"188\" y1=\"118\" x2=\"188\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"180\" y1=\"52\" x2=\"70\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"62\" y1=\"58\" x2=\"62\" y2=\"114\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"118\" x2=\"178\" y2=\"118\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"125\" y=\"82\" text-anchor=\"middle\" class=\"tn\">induced B</text><text x=\"125\" y=\"98\" text-anchor=\"middle\" class=\"tn\">out of page</text><text x=\"210\" y=\"89\" text-anchor=\"start\" class=\"to\">I</text><line x1=\"206\" y1=\"155\" x2=\"250\" y2=\"155\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"159\" text-anchor=\"start\" class=\"tn\">v</text></svg>",
          "cap": "Anticlockwise: up the rod, down through R"
        },
        {
          "move": "Do",
          "think": "A current-carrying rod in a field feels $BIl$. Its direction is $I\\vec l \\times \\vec B$: up the page crossed with into the page gives to the left, against the motion, as Lenz says. So I must pull with an equal force to the right to keep the speed steady.",
          "write": "$F = BIl = 0.50 \\times 0.50 \\times 0.40 = 0.10\\text{ N}$ (needed to the right)",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"40\" x2=\"285\" y2=\"40\" class=\"k\"/><line x1=\"40\" y1=\"130\" x2=\"285\" y2=\"130\" class=\"k\"/><path d=\"M40 40 V69 l8 4 l-16 8 l16 8 l-16 8 l16 8 l-8 4 V130\" class=\"k\"/><line x1=\"200\" y1=\"32\" x2=\"200\" y2=\"138\" class=\"k w4\"/><line x1=\"188\" y1=\"118\" x2=\"188\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"182\" y=\"120\" text-anchor=\"end\" class=\"to\">I</text><line x1=\"196\" y1=\"85\" x2=\"146\" y2=\"85\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"81\" text-anchor=\"end\" class=\"tn\">BIl</text><text x=\"140\" y=\"97\" text-anchor=\"end\" class=\"tn\">0.10 N</text><line x1=\"204\" y1=\"85\" x2=\"240\" y2=\"85\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"246\" y=\"81\" text-anchor=\"start\" class=\"tg\">pull</text><text x=\"246\" y=\"97\" text-anchor=\"start\" class=\"tg\">0.10 N</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"ts\">Steady speed: the two forces balance</text></svg>",
          "cap": "The field pushes the rod back; you pull it on"
        },
        {
          "move": "Check",
          "think": "Energy: the power I supply is $Fv$; the heat produced per second in the resistor is $I^2R$. They should be equal.",
          "write": "$Fv = 0.10 \\times 5.0 = 0.50\\text{ W}$; $I^2R = 0.25 \\times 2.0 = 0.50\\text{ W}$ ✓",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"54\" rx=\"8\" class=\"fn\"/><text x=\"70\" y=\"44\" text-anchor=\"middle\" class=\"tn\">Fv = 0.50 W</text><text x=\"70\" y=\"60\" text-anchor=\"middle\" class=\"ts\">you pull the rod</text><line x1=\"136\" y1=\"47\" x2=\"164\" y2=\"47\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"170\" y=\"20\" width=\"120\" height=\"54\" rx=\"8\" class=\"fg\"/><text x=\"230\" y=\"44\" text-anchor=\"middle\" class=\"tg\">I²R = 0.50 W</text><text x=\"230\" y=\"62\" text-anchor=\"middle\" class=\"ts\">heat in R</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tn\">No energy from nowhere</text></svg>",
          "cap": "Power in equals heat out"
        }
      ],
      "answer": "emf $= 1.0$ V; current $= 0.50$ A, anticlockwise (up the rod); a force of $0.10$ N to the right is needed. The mechanical power $0.50$ W equals the heat produced in the resistor, $0.50$ W.",
      "carry": "For any moving conductor, get the direction twice (Lenz and the force on charges) and make sure they agree; then check that $Fv = I^2R$.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"46\" y1=\"40\" x2=\"285\" y2=\"40\" class=\"k\"/><line x1=\"46\" y1=\"130\" x2=\"285\" y2=\"130\" class=\"k\"/><path d=\"M46 40 V69 l8 4 l-16 8 l16 8 l-16 8 l16 8 l-8 4 V130\" class=\"k\"/><line x1=\"200\" y1=\"32\" x2=\"200\" y2=\"138\" class=\"k w4\"/><text x=\"80\" y=\"67\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"80\" y=\"92\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"80\" y=\"117\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"110\" y=\"67\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"110\" y=\"92\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"110\" y=\"117\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"140\" y=\"67\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"140\" y=\"92\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"140\" y=\"117\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"67\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"92\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"117\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"281\" y=\"67\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"281\" y=\"92\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"281\" y=\"117\" text-anchor=\"middle\" class=\"ts\">×</text><line x1=\"200\" y1=\"155\" x2=\"240\" y2=\"155\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"192\" y=\"159\" text-anchor=\"end\" class=\"to\">v = 5.0 m/s</text><text x=\"34\" y=\"89\" text-anchor=\"end\" class=\"tn\">R</text><text x=\"34\" y=\"105\" text-anchor=\"end\" class=\"ts\">2.0 Ω</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tn\">B = 0.50 T into page</text><text x=\"210\" y=\"93\" text-anchor=\"start\" class=\"ts\">l = 0.40 m</text></svg>",
      "cap": "Rod on rails, field into the page"
    },
    {
      "title": "Flipping a coil over",
      "level": "Board 3 marks · JEE Main",
      "q": "A square coil of side $10$ cm has 50 turns and resistance $5.0\\,\\Omega$. It lies with its plane perpendicular to a uniform field of $0.40$ T. It is turned through $180^\\circ$ about one of its sides in $0.10$ s. Find the average emf, the average current, and the charge that flows. What changes if the coil is turned in $0.05$ s instead?",
      "hard": "After half a turn the flux has the same size as before, so many students say the change is zero. The flux has reversed, not vanished.",
      "steps": [
        {
          "move": "Read",
          "think": "Start: plane perpendicular to $\\vec B$, so the normal is along $\\vec B$, $\\theta = 0^\\circ$. End: turned by $180^\\circ$, so $\\theta = 180^\\circ$.",
          "write": "$N = 50$, $A = 0.10^2 = 0.010\\text{ m}^2$, $B = 0.40$ T, $R = 5.0\\,\\Omega$, $\\Delta t = 0.10$ s"
        },
        {
          "move": "Recall",
          "think": "Flux per turn is $BA\\cos\\theta$. Average emf is $N\\Delta\\Phi/\\Delta t$, and the charge is $N\\Delta\\Phi/R$.",
          "write": "$\\Phi_1 = +BA$, $\\Phi_2 = BA\\cos 180^\\circ = -BA$"
        },
        {
          "move": "Do",
          "think": "The flux goes from $+BA$ to $-BA$, so the size of the change is $2BA$ per turn, not zero.",
          "write": "$|\\Delta\\Phi| = 2BA = 2 \\times 0.40 \\times 0.010 = 0.0080\\text{ Wb}$; $N|\\Delta\\Phi| = 0.40\\text{ Wb}$",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"12\" y1=\"20\" x2=\"288\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"145\" x2=\"288\" y2=\"145\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"38\" text-anchor=\"end\" class=\"tn\">B</text><line x1=\"80\" y1=\"55\" x2=\"80\" y2=\"115\" class=\"k w5\"/><line x1=\"84\" y1=\"85\" x2=\"124\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"132\" text-anchor=\"middle\" class=\"tn\">Φ₁ = +BA</text><circle cx=\"80\" cy=\"115\" r=\"4\" class=\"dot\"/><line x1=\"220\" y1=\"55\" x2=\"220\" y2=\"115\" class=\"k w5\"/><line x1=\"216\" y1=\"85\" x2=\"176\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"132\" text-anchor=\"middle\" class=\"tn\">Φ₂ = −BA</text><circle cx=\"220\" cy=\"115\" r=\"4\" class=\"dot\"/><text x=\"150\" y=\"52\" text-anchor=\"middle\" class=\"ts\">turn 180°</text><line x1=\"130\" y1=\"60\" x2=\"170\" y2=\"60\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"tg\">|ΔΦ| = 2BA per turn</text></svg>",
          "cap": "Half a turn reverses the flux: the change is 2BA"
        },
        {
          "move": "Do",
          "think": "Now the emf, the current and the charge.",
          "write": "$\\varepsilon_{avg} = \\dfrac{0.40}{0.10} = 4.0\\text{ V}$; $I_{avg} = \\dfrac{4.0}{5.0} = 0.80\\text{ A}$; $Q = \\dfrac{0.40}{5.0} = 0.080\\text{ C}$"
        },
        {
          "move": "Reason",
          "think": "If the turn takes $0.05$ s, the emf and current double, but the charge depends only on $N\\Delta\\Phi/R$, so it stays the same.",
          "write": "$0.05$ s: $\\varepsilon_{avg} = 8.0$ V, $I_{avg} = 1.6$ A, $Q = 0.080$ C (unchanged)",
          "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"20\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"140\" x2=\"20\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"28\" y=\"18\" text-anchor=\"start\" class=\"tn\">NΦ</text><text x=\"284\" y=\"74\" text-anchor=\"end\" class=\"tn\">t</text><path d=\"M20 40 H40 L140 120 H270\" class=\"k\"/><path d=\"M20 40 H40 L90 120 H270\" class=\"a\"/><text x=\"104\" y=\"52\" text-anchor=\"start\" class=\"to\">0.05 s</text><text x=\"152\" y=\"108\" text-anchor=\"start\" class=\"tn\">0.10 s</text><line x1=\"268\" y1=\"40\" x2=\"268\" y2=\"118\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"262\" y=\"60\" text-anchor=\"end\" class=\"tg\">same ΔΦ</text><text x=\"150\" y=\"155\" text-anchor=\"middle\" class=\"tn\">Q = NΔΦ/R does not depend on Δt</text></svg>",
          "cap": "A faster flip: bigger emf, same charge"
        },
        {
          "move": "Check",
          "think": "Charge is also $I_{avg}\\Delta t$: $0.80 \\times 0.10 = 0.080$ C and $1.6 \\times 0.05 = 0.080$ C. Units: Wb/s is V.",
          "write": "$0.80 \\times 0.10 = 1.6 \\times 0.05 = 0.080\\text{ C}$ ✓"
        }
      ],
      "answer": "Average emf $= 4.0$ V, average current $= 0.80$ A, charge $= 0.080$ C. In $0.05$ s: emf $8.0$ V and current $1.6$ A, but the charge is still $0.080$ C.",
      "carry": "Flux has a sign. A coil turned through $180^\\circ$ has a flux change of $2BA$ per turn, and the charge that flows depends only on that change.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"12\" y1=\"20\" x2=\"288\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"140\" x2=\"288\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"38\" text-anchor=\"end\" class=\"tn\">B = 0.40 T</text><line x1=\"110\" y1=\"45\" x2=\"110\" y2=\"115\" class=\"k w5\"/><line x1=\"114\" y1=\"80\" x2=\"160\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"166\" y=\"84\" text-anchor=\"start\" class=\"to\">normal</text><circle cx=\"110\" cy=\"115\" r=\"4\" class=\"dot\"/><text x=\"98\" y=\"120\" text-anchor=\"end\" class=\"ts\">axis</text><text x=\"110\" y=\"40\" text-anchor=\"middle\" class=\"ts\">coil (edge on)</text><text x=\"225\" y=\"112\" text-anchor=\"middle\" class=\"tn\">50 turns, 10 cm side</text></svg>",
      "cap": "The coil starts face-on to the field"
    },
    {
      "title": "Mutual inductance of two coplanar loops",
      "level": "Board 3 marks (2023-24 sample paper type)",
      "q": "A small circular loop of radius $r$ lies at the centre of a large circular loop of radius $R$, in the same plane, with $R \\gg r$. Find the mutual inductance of the pair. Then find its value for $r = 2.0$ cm and $R = 20$ cm.",
      "hard": "You can send the current through either loop, and one choice leads to a calculation you cannot do at board level. Choosing well is the whole question.",
      "steps": [
        {
          "move": "Picture",
          "think": "A big ring with a tiny ring at its centre, both flat in one plane. The tiny ring is so small that any field across it is nearly the same everywhere on it.",
          "write": "Large loop radius $R$, small loop radius $r$, coplanar, concentric, $R \\gg r$."
        },
        {
          "move": "Plan",
          "think": "Option one: current in the small loop, and find the flux through the big loop. But the small loop's field across the big area is far from uniform, and I cannot integrate that easily. Option two: current in the big loop. Its field at its own centre is a standard result and is nearly uniform over the tiny loop. Since $M_{12} = M_{21}$, both give the same $M$, so I choose option two.",
          "write": "Pass current $I$ through the large loop (allowed because $M_{12} = M_{21}$).",
          "fig": "<svg viewBox=\"0 0 300 156\"><circle cx=\"75\" cy=\"65\" r=\"50\" class=\"m d\"/><circle cx=\"75\" cy=\"65\" r=\"9\" class=\"fo\"/><circle cx=\"75\" cy=\"65\" r=\"9\" class=\"a\"/><text x=\"75\" y=\"134\" text-anchor=\"middle\" class=\"ts\">I in small loop:</text><text x=\"80\" y=\"148\" text-anchor=\"middle\" class=\"tr\">flux in big loop? ✗</text><circle cx=\"225\" cy=\"65\" r=\"50\" class=\"fo\"/><circle cx=\"225\" cy=\"65\" r=\"50\" class=\"a\"/><circle cx=\"225\" cy=\"65\" r=\"9\" class=\"fw\"/><circle cx=\"225\" cy=\"65\" r=\"9\" class=\"k1\"/><text x=\"225\" y=\"134\" text-anchor=\"middle\" class=\"ts\">I in big loop:</text><text x=\"220\" y=\"148\" text-anchor=\"middle\" class=\"tg\">B at centre known ✓</text></svg>",
          "cap": "Put the current in the loop whose field you know"
        },
        {
          "move": "Recall",
          "think": "Field at the centre of a circular loop of radius $R$ carrying $I$.",
          "write": "$B = \\dfrac{\\mu_0 I}{2R}$, perpendicular to the plane"
        },
        {
          "move": "Do",
          "think": "This field is perpendicular to the small loop and nearly uniform over it, so the flux through it is just $B$ times its area. Then $M$ is flux per unit current.",
          "write": "$\\Phi = \\dfrac{\\mu_0 I}{2R}\\pi r^2 \\Rightarrow M = \\dfrac{\\Phi}{I} = \\dfrac{\\mu_0\\pi r^2}{2R}$",
          "fig": "<svg viewBox=\"0 0 280 190\"><circle cx=\"140\" cy=\"95\" r=\"65\" class=\"k\"/><path d=\"M196.3 127.5 A65 65 0 0 0 196.3 62.5\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M83.7 62.5 A65 65 0 0 0 83.7 127.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"213\" y=\"99\" text-anchor=\"start\" class=\"to\">I</text><circle cx=\"140\" cy=\"95\" r=\"16\" class=\"fg\"/><circle cx=\"140\" cy=\"95\" r=\"16\" class=\"k\"/><circle cx=\"132\" cy=\"87\" r=\"2\" class=\"ink\"/><circle cx=\"132\" cy=\"95\" r=\"2\" class=\"ink\"/><circle cx=\"132\" cy=\"103\" r=\"2\" class=\"ink\"/><circle cx=\"140\" cy=\"87\" r=\"2\" class=\"ink\"/><circle cx=\"140\" cy=\"95\" r=\"2\" class=\"ink\"/><circle cx=\"140\" cy=\"103\" r=\"2\" class=\"ink\"/><circle cx=\"148\" cy=\"87\" r=\"2\" class=\"ink\"/><circle cx=\"148\" cy=\"95\" r=\"2\" class=\"ink\"/><circle cx=\"148\" cy=\"103\" r=\"2\" class=\"ink\"/><text x=\"140\" y=\"20\" text-anchor=\"middle\" class=\"tn\">B = μ₀I/2R (out of page)</text><text x=\"140\" y=\"182\" text-anchor=\"middle\" class=\"tg\">Φ = (μ₀I/2R) πr²</text></svg>",
          "cap": "Over the small loop the big loop’s field is nearly uniform"
        },
        {
          "move": "Do",
          "think": "Put in numbers with $\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A.",
          "write": "$M = \\dfrac{4\\pi \\times 10^{-7} \\times \\pi \\times (0.020)^2}{2 \\times 0.20} \\approx 3.9 \\times 10^{-9}\\text{ H}$"
        },
        {
          "move": "Check",
          "think": "Units: $\\mu_0$ is in H/m and $r^2/R$ is in m, so $M$ is in H. $M$ grows with the small loop's area and falls as the big loop gets bigger, because its central field gets weaker. Both make sense.",
          "write": "$\\dfrac{\\text{H}}{\\text{m}} \\times \\text{m} = \\text{H}$ ✓"
        }
      ],
      "answer": "$M = \\dfrac{\\mu_0\\pi r^2}{2R}$. For $r = 2.0$ cm and $R = 20$ cm, $M \\approx 3.9 \\times 10^{-9}$ H (about 4 nH).",
      "carry": "Mutual inductance is the same whichever coil carries the current. Always put the current in the coil whose field you can find easily.",
      "fig": "<svg viewBox=\"0 0 280 175\"><circle cx=\"140\" cy=\"85\" r=\"72\" class=\"fs\"/><circle cx=\"140\" cy=\"85\" r=\"72\" class=\"k\"/><circle cx=\"140\" cy=\"85\" r=\"12\" class=\"fw\"/><circle cx=\"140\" cy=\"85\" r=\"12\" class=\"k\"/><line x1=\"140\" y1=\"85\" x2=\"191\" y2=\"34\" class=\"k1\"/><text x=\"172\" y=\"66\" text-anchor=\"start\" class=\"tn\">R</text><text x=\"118\" y=\"89\" text-anchor=\"end\" class=\"tn\">r</text><text x=\"140\" y=\"172\" text-anchor=\"middle\" class=\"ts\">R ≫ r, both flat in the page</text></svg>",
      "cap": "A tiny loop at the centre of a large one, same plane"
    }
  ],
  "stuck": [
    {
      "move": "Draw the flux arrow",
      "how": "Draw the loop, its normal and the field. Then write in words whether the flux through it is growing or shrinking.",
      "eg": "Magnet's N pole moving towards a loop: the flux pointing away from the magnet is growing, so the induced field points back towards the magnet.",
      "fig": "<svg viewBox=\"0 0 290 160\"><polygon points=\"20,68 70,68 70,92 20,92\" class=\"fn\"/><polygon points=\"70,68 120,68 120,92 70,92\" class=\"fo\"/><polygon points=\"20,68 120,68 120,92 20,92\" class=\"k1\"/><text x=\"42.5\" y=\"84.5\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"97.5\" y=\"84.5\" text-anchor=\"middle\" class=\"tr\">N</text><line x1=\"45\" y1=\"48\" x2=\"95\" y2=\"48\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"tn\">v</text><ellipse cx=\"205\" cy=\"80\" rx=\"10\" ry=\"45\" class=\"k\"/><text x=\"205\" y=\"145\" text-anchor=\"middle\" class=\"ts\">loop</text><line x1=\"160\" y1=\"66\" x2=\"240\" y2=\"66\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"246\" y=\"70\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"244\" y=\"86\" text-anchor=\"start\" class=\"ts\">grows</text><line x1=\"250\" y1=\"98\" x2=\"155\" y2=\"98\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"188\" y=\"120\" text-anchor=\"end\" class=\"to\">induced B</text></svg>",
      "cap": "The N pole comes closer: the flux to the right grows"
    },
    {
      "move": "Ask what is changing",
      "how": "Write $\\Phi = BA\\cos\\theta$ and circle the quantity that changes with time. That tells you which formula to use.",
      "eg": "A coil spinning at $\\omega$: $\\theta = \\omega t$ changes, so $\\Phi = NBA\\cos\\omega t$ and $\\varepsilon = NBA\\omega\\sin\\omega t$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"12\" y1=\"18\" x2=\"150\" y2=\"18\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"12\" y1=\"132\" x2=\"150\" y2=\"132\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"36\" text-anchor=\"end\" class=\"tn\">B</text><line x1=\"55\" y1=\"40.4\" x2=\"95\" y2=\"109.6\" class=\"k w4\"/><line x1=\"75\" y1=\"75\" x2=\"120\" y2=\"49\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"75\" y1=\"75\" x2=\"130\" y2=\"75\" class=\"m d\"/><path d=\"M101 75 A26 26 0 0 0 97.5 62\" class=\"k1\"/><text x=\"110.2\" y=\"67.5\" text-anchor=\"middle\" class=\"tn\">θ</text><text x=\"225\" y=\"66\" text-anchor=\"middle\" class=\"tn\">Φ = NBA cos θ</text><text x=\"225\" y=\"96\" text-anchor=\"middle\" class=\"tn\">θ = <tspan class=\"to\">ωt</tspan> changes</text></svg>",
      "cap": "For a spinning coil it is the angle that changes"
    },
    {
      "move": "Try an extreme case",
      "how": "Stop the motion, or turn it to a direction where nothing should happen. Your answer must give zero there.",
      "eg": "A rod moving along its own length, or along $\\vec B$, cuts no field lines: $\\varepsilon = 0$. A magnet resting inside a coil: no emf.",
      "fig": "<svg viewBox=\"0 0 290 165\"><text x=\"25\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"52\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"52\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"52\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"52\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"115\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"115\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"115\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"115\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"142\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"142\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"142\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"142\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"169\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"169\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"169\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"169\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"277\" y=\"29\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"277\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"277\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"277\" y=\"119\" text-anchor=\"middle\" class=\"ts\">×</text><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"120\" class=\"k w4\"/><line x1=\"86\" y1=\"75\" x2=\"126\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"150\" text-anchor=\"middle\" class=\"tn\">ε = Blv</text><line x1=\"210\" y1=\"50\" x2=\"210\" y2=\"130\" class=\"k w4\"/><line x1=\"222\" y1=\"110\" x2=\"222\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"210\" y=\"150\" text-anchor=\"middle\" class=\"tg\">ε = 0</text></svg>",
      "cap": "Moving along its own length, the rod cuts no lines"
    },
    {
      "move": "Follow the energy",
      "how": "Ask where the energy for the induced current comes from. The force that resists the motion is what makes you do that work.",
      "eg": "Pulling a rod at speed $v$: $Fv = I^2R$, so the retarding force must be $\\dfrac{B^2l^2v}{R}$.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"5\" y=\"15\" width=\"88\" height=\"54\" rx=\"8\" class=\"fn\"/><text x=\"49\" y=\"39\" text-anchor=\"middle\" class=\"tn\">Fv</text><text x=\"49\" y=\"55\" text-anchor=\"middle\" class=\"ts\">you pull</text><line x1=\"97\" y1=\"42\" x2=\"107\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"110\" y=\"15\" width=\"80\" height=\"54\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"39\" text-anchor=\"middle\" class=\"tn\">ε = Blv</text><text x=\"150\" y=\"55\" text-anchor=\"middle\" class=\"ts\">rod</text><line x1=\"194\" y1=\"42\" x2=\"204\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"207\" y=\"15\" width=\"88\" height=\"54\" rx=\"8\" class=\"fg\"/><text x=\"251\" y=\"39\" text-anchor=\"middle\" class=\"tg\">I²R</text><text x=\"251\" y=\"57\" text-anchor=\"middle\" class=\"ts\">heat</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tn\">Fv = I²R  ⇒  F = B²l²v/R</text></svg>",
      "cap": "The work you do pulling the rod becomes heat"
    },
    {
      "move": "Swap the coils",
      "how": "Mutual inductance is the same both ways. If one coil's field is hard to find, put the current in the other one.",
      "eg": "Small loop inside a big loop: use the big loop's field at its centre, $\\dfrac{\\mu_0 I}{2R}$.",
      "fig": "<svg viewBox=\"0 0 260 188\"><circle cx=\"110\" cy=\"95\" r=\"65\" class=\"k\"/><path d=\"M166.3 127.5 A65 65 0 0 0 166.3 62.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"182\" y=\"99\" text-anchor=\"start\" class=\"to\">I</text><circle cx=\"110\" cy=\"95\" r=\"12\" class=\"fg\"/><circle cx=\"110\" cy=\"95\" r=\"12\" class=\"k\"/><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"tg\">B = μ₀I/2R at the centre</text><text x=\"110\" y=\"182\" text-anchor=\"middle\" class=\"ts\">small loop sits in a known field</text></svg>",
      "cap": "Easy choice: the big loop’s field at its centre"
    },
    {
      "move": "Check with units",
      "how": "Make sure every emf you write comes out in volts.",
      "eg": "$Blv$: T times m times m/s gives Wb/s, which is V. $L\\,dI/dt$: H times A/s gives V.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"10\" width=\"52\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"31\" y=\"32\" text-anchor=\"middle\" class=\"tn\">B</text><text x=\"31\" y=\"48\" text-anchor=\"middle\" class=\"ts\">T</text><text x=\"64\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"71\" y=\"10\" width=\"52\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"97\" y=\"32\" text-anchor=\"middle\" class=\"tn\">l</text><text x=\"97\" y=\"48\" text-anchor=\"middle\" class=\"ts\">m</text><text x=\"130\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"137\" y=\"10\" width=\"52\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"163\" y=\"32\" text-anchor=\"middle\" class=\"tn\">v</text><text x=\"163\" y=\"48\" text-anchor=\"middle\" class=\"ts\">m/s</text><text x=\"196\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"203\" y=\"10\" width=\"92\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"249\" y=\"32\" text-anchor=\"middle\" class=\"tg\">Wb/s</text><text x=\"249\" y=\"50\" text-anchor=\"middle\" class=\"ts\">= V</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">L dI/dt: H × A/s = V as well</text></svg>",
      "cap": "Tesla × metre × metre per second gives volt"
    }
  ],
  "checks": [
    "In $\\Phi = BA\\cos\\theta$, $\\theta$ is measured from the normal to the loop; a coil whose plane is perpendicular to $\\vec B$ has the largest flux.",
    "Lenz's law opposes the change in flux, not the field itself: shrinking flux gives an induced field in the same direction as the original.",
    "Units: 1 Wb = 1 T m², 1 V = 1 Wb/s, 1 H = 1 V s/A.",
    "The magnetic force on a conductor carrying induced current always opposes its motion, and the mechanical power in equals $I^2R$."
  ],
  "life": {
    "examples": [
      {
        "title": "Motional emf in a rod",
        "q": "A straight metal rod $35$ m long moves at $250$ m/s, at right angles to its length, through a magnetic field of $3.0 \\times 10^{-5}$ T that is perpendicular to both the rod and its velocity. Find the emf between its ends. Does a current flow?",
        "life": "An aircraft in flight carries its metal wings through the Earth’s magnetic field, so a small emf, a fraction of a volt, appears between the two wing tips.",
        "solve": "The real thing says: an emf appears, but nothing in the plane is heated by a current from it. Prove it: $\\varepsilon = Blv = 3.0 \\times 10^{-5} \\times 35 \\times 250 \\approx 0.26$ V. The wing is a rod that is not part of any closed circuit, so charges shift to the tips only until the electric field balances the magnetic force; after that no current flows.",
        "cap": "The wings are a rod cutting the vertical part of the field",
        "fig": "<svg viewBox=\"0 0 290 185\"><text x=\"40\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"40\" y=\"58\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"67\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"67\" y=\"58\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"94\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"94\" y=\"58\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"196\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"196\" y=\"58\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"223\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"223\" y=\"58\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"58\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"18\" y=\"46\" text-anchor=\"middle\" class=\"tn\">B</text><polygon points=\"145,20 153,40 153,110 145,118 137,110 137,40\" class=\"fw\"/><polygon points=\"145,20 153,40 153,110 145,118 137,110 137,40\" class=\"k1\"/><polygon points=\"30,100 137,72 153,72 260,100 260,108 153,92 137,92 30,108\" class=\"fn\"/><polygon points=\"30,100 137,72 153,72 260,100 260,108 153,92 137,92 30,108\" class=\"k1\"/><line x1=\"165\" y1=\"40\" x2=\"165\" y2=\"8\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"172\" y=\"18\" text-anchor=\"start\" class=\"to\">v</text><line x1=\"30\" y1=\"125\" x2=\"260\" y2=\"125\" class=\"g\"/><line x1=\"30\" y1=\"120\" x2=\"30\" y2=\"130\" class=\"g\"/><line x1=\"260\" y1=\"120\" x2=\"260\" y2=\"130\" class=\"g\"/><text x=\"145\" y=\"142\" text-anchor=\"middle\" class=\"tg\">l = 35 m</text><text x=\"145\" y=\"178\" text-anchor=\"middle\" class=\"tn\">ε = Blv ≈ 0.26 V between the wing tips</text></svg>"
      },
      {
        "title": "A coil rotating in a field (AC generator)",
        "q": "A coil of 100 turns and area $0.010\\text{ m}^2$ rotates at 50 revolutions per second about an axis perpendicular to a uniform field of $0.50$ T. Find the peak emf, and the position of the coil when the emf is greatest.",
        "life": "In a power-station generator or a bicycle dynamo, magnets and coils turn relative to each other, so the flux through the coils rises and falls and an alternating emf appears. India’s grid runs at 50 Hz: 50 full cycles every second.",
        "solve": "The real thing says: steady turning gives a voltage that goes up and down at the turning frequency. Prove it: $\\Phi = NBA\\cos\\omega t$, so $\\varepsilon = NBA\\omega\\sin\\omega t$. With $\\omega = 2\\pi \\times 50 \\approx 314$ rad/s, $\\varepsilon_0 = 100 \\times 0.50 \\times 0.010 \\times 314 \\approx 157$ V. It is greatest when $\\sin\\omega t = 1$, that is, when the plane of the coil is parallel to $\\vec B$.",
        "cap": "The flux through the turning coil rises and falls 50 times a second",
        "fig": "<svg viewBox=\"0 0 290 180\"><path d=\"M15 30 H70 V150 H15 Z\" class=\"fo\"/><path d=\"M15 30 H70 V150 H15 Z\" class=\"k\"/><text x=\"42\" y=\"95\" text-anchor=\"middle\" class=\"tr\">N</text><path d=\"M220 30 H275 V150 H220 Z\" class=\"fn\"/><path d=\"M220 30 H275 V150 H220 Z\" class=\"k\"/><text x=\"248\" y=\"95\" text-anchor=\"middle\" class=\"tn\">S</text><line x1=\"74\" y1=\"40\" x2=\"214\" y2=\"40\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"74\" y1=\"140\" x2=\"214\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"212\" y=\"32\" text-anchor=\"end\" class=\"tn\">B</text><polygon points=\"115,65 175,75 175,115 115,105\" class=\"fw\"/><polygon points=\"115,65 175,75 175,115 115,105\" class=\"k\"/><line x1=\"145\" y1=\"60\" x2=\"145\" y2=\"122\" class=\"m d\"/><path d=\"M125 55.4 A40 40 0 0 1 165 55.4\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"176\" y=\"62\" text-anchor=\"start\" class=\"to\">ω</text><text x=\"145\" y=\"170\" text-anchor=\"middle\" class=\"tn\">ε = NBAω sin ωt</text></svg>"
      },
      {
        "title": "Mutual induction needs a changing current",
        "q": "Two coils have mutual inductance $M = 2.0\\,\\mu\\text{H}$. The current in coil 1 is $I_1 = I_0\\sin\\omega t$ with $I_0 = 1.0$ A and frequency 100 kHz. Find the peak emf induced in coil 2. What would it be for a steady current of 1.0 A?",
        "life": "A phone placed on a wireless charging pad charges with no wire between them: a coil in the pad carries a rapidly alternating current, and a coil inside the phone picks up an emf.",
        "solve": "The real thing says: the pad must use a changing current, and a fast-changing one works well. Prove it: $\\varepsilon_2 = -M\\dfrac{dI_1}{dt} = -M I_0\\omega\\cos\\omega t$, so the peak is $M I_0\\omega = 2.0 \\times 10^{-6} \\times 1.0 \\times 2\\pi \\times 10^{5} \\approx 1.3$ V. A steady 1.0 A has $dI_1/dt = 0$, so $\\varepsilon_2 = 0$.",
        "cap": "AC in the pad coil, emf in the phone coil",
        "fig": "<svg viewBox=\"0 0 290 188\"><rect x=\"50\" y=\"28\" width=\"150\" height=\"34\" rx=\"6\" class=\"fn\"/><rect x=\"50\" y=\"28\" width=\"150\" height=\"34\" rx=\"6\" class=\"k1\"/><ellipse cx=\"125\" cy=\"45\" rx=\"45\" ry=\"8\" class=\"k1\"/><text x=\"214\" y=\"42\" text-anchor=\"start\" class=\"tn\">coil 2</text><text x=\"214\" y=\"56\" text-anchor=\"start\" class=\"ts\">(phone)</text><rect x=\"40\" y=\"115\" width=\"170\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"115\" width=\"170\" height=\"30\" rx=\"6\" class=\"k1\"/><ellipse cx=\"125\" cy=\"130\" rx=\"45\" ry=\"8\" class=\"k\"/><text x=\"220\" y=\"126\" text-anchor=\"start\" class=\"tn\">coil 1</text><text x=\"220\" y=\"140\" text-anchor=\"start\" class=\"ts\">(pad)</text><path d=\"M100 122 C90 95 90 75 100 52\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M150 122 C160 95 160 75 150 52\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"125\" y=\"92\" text-anchor=\"middle\" class=\"tn\">M</text><text x=\"125\" y=\"162\" text-anchor=\"middle\" class=\"ts\">I₁ = I₀ sin ωt</text><text x=\"125\" y=\"180\" text-anchor=\"middle\" class=\"to\">ε₂ = −M dI₁/dt</text></svg>"
      }
    ]
  }
};
