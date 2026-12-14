/* Physics Studio (Class 12), Chapter 1 Electric Charges and Fields: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics",
  "id": "ch1",
  "model": {
    "name": "Charges, symmetry, tool, add, check",
    "idea": "Every question in this chapter is about one thing: what a set of charges does to the space around it. Find the charges, look for symmetry, pick the right tool, add the effects as vectors, then check the answer makes sense.",
    "steps": [
      {
        "k": "Map the charges",
        "ask": "Which charges are there, where are they, and what sign is each?",
        "tip": "Sketch them. Mark every sign and every distance before you write a formula."
      },
      {
        "k": "Look for symmetry",
        "ask": "If I rotate or reflect this picture, does it look the same?",
        "tip": "Equal charges placed evenly cancel some components. A sphere, a long wire or a flat sheet calls for Gauss's law."
      },
      {
        "k": "Pick the tool",
        "ask": "Point charges, a symmetric spread of charge, or a dipole far away?",
        "tip": "Point charges: Coulomb's law. Symmetric spread: Gauss's law. Dipole: the dipole formulas."
      },
      {
        "k": "Add as vectors",
        "ask": "What does each charge do on its own, and in which direction?",
        "tip": "Superposition: find each force or field separately, then add components, never just magnitudes."
      },
      {
        "k": "Check it",
        "ask": "Are the units right, and does a far-away or simple case give a sensible answer?",
        "tip": "Far away, any small charged object looks like a point charge carrying its total charge."
      }
    ],
    "cues": [
      [
        "net force on one charge in a group",
        "superposition: draw each force separately, then add components"
      ],
      [
        "the field is zero at some point",
        "the two fields must be equal and opposite there, so first decide which region can work"
      ],
      [
        "flux through a closed surface",
        "Gauss's law: only the charge inside counts, $\\phi = q_{in}/\\varepsilon_0$, whatever the shape"
      ],
      [
        "long wire, flat sheet or spherical shell",
        "Gauss's law with a surface that matches the shape (cylinder, pillbox, sphere)"
      ],
      [
        "dipole in a uniform field",
        "net force zero; torque $\\tau = pE\\sin\\theta$ turns it to line up with the field"
      ],
      [
        "charge at the centre or corner of a cube",
        "symmetry: share the total flux equally among identical faces"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><path d=\"M92 120 C120 85 180 85 208 120\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M92 140 C120 175 180 175 208 140\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M87 117 C110 72 190 72 213 117\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"94\" y1=\"130\" x2=\"205\" y2=\"130\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"66\" y1=\"130\" x2=\"26\" y2=\"130\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"69\" y1=\"120\" x2=\"38\" y2=\"99\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"69\" y1=\"140\" x2=\"38\" y2=\"161\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"276\" y1=\"130\" x2=\"237\" y2=\"130\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"266\" y1=\"99\" x2=\"233\" y2=\"120\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"266\" y1=\"161\" x2=\"233\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"80\" cy=\"130\" r=\"14\" class=\"pos\"/><text x=\"80\" y=\"134.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"220\" cy=\"130\" r=\"14\" class=\"neg\"/><text x=\"220\" y=\"134.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"80\" y=\"178\" text-anchor=\"middle\" class=\"tr\">+q</text><text x=\"220\" y=\"178\" text-anchor=\"middle\" class=\"tn\">−q</text><line x1=\"150\" y1=\"40\" x2=\"172\" y2=\"12\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"40\" x2=\"172\" y2=\"68\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"40\" x2=\"200\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"150\" cy=\"40\" r=\"4\" class=\"dot\"/><text x=\"140\" y=\"36\" text-anchor=\"end\" class=\"tn\">P</text><text x=\"178\" y=\"16\" text-anchor=\"start\" class=\"tn\">E₁</text><text x=\"178\" y=\"70\" text-anchor=\"start\" class=\"tn\">E₂</text><text x=\"206\" y=\"44\" text-anchor=\"start\" class=\"to\">E</text></svg>",
    "cap": "Each charge gives its own arrow at P. Add them as vectors."
  },
  "critical": [
    {
      "type": "why",
      "q": "Why can two electric field lines never cross each other?",
      "hint": "At a crossing point, how many tangents (directions) would there be? How many directions can the force on a test charge have at one point?",
      "answer": "The tangent to a field line gives the direction of the field at that point. If two lines crossed, the field at the crossing would have two directions at once. But a test charge placed there feels one force in one direction, so the field has only one direction at each point. Hence lines cannot cross.",
      "fig": "<svg viewBox=\"0 0 300 175\"><path d=\"M40 140 C100 100 200 60 260 20\" class=\"k1\"/><path d=\"M40 20 C100 60 200 100 260 140\" class=\"k1\"/><line x1=\"150\" y1=\"80\" x2=\"192\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"150\" y1=\"80\" x2=\"192\" y2=\"101\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"150\" cy=\"80\" r=\"4.5\" class=\"dot\"/><text x=\"140\" y=\"84\" text-anchor=\"end\" class=\"tn\">P</text><text x=\"203\" y=\"74\" text-anchor=\"start\" class=\"to\">this way?</text><text x=\"203\" y=\"97\" text-anchor=\"start\" class=\"to\">or this way?</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"ts\">A test charge at P feels one force, in one direction</text></svg>",
      "cap": "If lines crossed, P would have two field directions"
    },
    {
      "type": "predict",
      "q": "A rubbed plastic comb picks up small bits of neutral paper. Predict: would it still pick them up if the comb had the opposite charge? Explain.",
      "hint": "The paper is neutral overall, but can its charges shift a little? Which shifted charges end up nearer the comb, and is the field stronger near the comb or far from it?",
      "answer": "Yes. The comb's field pulls the opposite charges in the paper slightly towards it and pushes like charges slightly away, so the paper is polarised. The opposite charges are now nearer the comb, where the field is stronger, so the attraction on them is bigger than the repulsion on the farther like charges. The net force is attraction. Reversing the comb's charge reverses the polarisation too, so the result is the same: attraction either way.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"30\" y=\"25\" width=\"60\" height=\"125\" rx=\"10\" class=\"fn\"/><rect x=\"30\" y=\"25\" width=\"60\" height=\"125\" rx=\"10\" class=\"k1\"/><text x=\"60\" y=\"55\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"60\" y=\"80\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"60\" y=\"105\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"60\" y=\"130\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"60\" y=\"167\" text-anchor=\"middle\" class=\"ts\">charged comb</text><rect x=\"170\" y=\"70\" width=\"60\" height=\"40\" rx=\"4\" class=\"fw\"/><rect x=\"170\" y=\"70\" width=\"60\" height=\"40\" rx=\"4\" class=\"k1\"/><text x=\"181\" y=\"95\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"219\" y=\"95\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"200\" y=\"128\" text-anchor=\"middle\" class=\"ts\">neutral paper</text><line x1=\"165\" y1=\"90\" x2=\"105\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"122\" y=\"80\" text-anchor=\"middle\" class=\"to\">strong pull</text><line x1=\"236\" y1=\"90\" x2=\"262\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"60\" text-anchor=\"middle\" class=\"ts\">weak push</text></svg>",
      "cap": "The near charges feel the stronger field"
    },
    {
      "type": "whatif",
      "q": "A point charge sits inside a closed surface. What happens to (a) the total flux through the surface and (b) the field at points on the surface if the charge is moved to another spot, still inside?",
      "hint": "Gauss's law talks about the total flux, not about the field at each point. Which one depends on where exactly the charge is?",
      "answer": "(a) The total flux stays the same, $q/\\varepsilon_0$, because it depends only on the charge enclosed. (b) The field at points on the surface does change: points the charge moved closer to get a stronger field, points it moved away from get a weaker one. The changes balance so that the total flux is unchanged.",
      "fig": "<svg viewBox=\"0 0 290 190\"><path d=\"M60 90 C60 30 160 20 220 45 C280 70 270 150 200 155 C130 160 60 150 60 90 Z\" class=\"fs\"/><path d=\"M60 90 C60 30 160 20 220 45 C280 70 270 150 200 155 C130 160 60 150 60 90 Z\" class=\"k\"/><circle cx=\"115\" cy=\"95\" r=\"11\" class=\"m d\"/><text x=\"115\" y=\"99\" text-anchor=\"middle\" class=\"ts\">q</text><line x1=\"130\" y1=\"96\" x2=\"182\" y2=\"99\" class=\"m d\" marker-end=\"url(#am)\"/><circle cx=\"200\" cy=\"100\" r=\"11\" class=\"pos\"/><text x=\"200\" y=\"104.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"200\" y1=\"86\" x2=\"200\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"214\" y1=\"100\" x2=\"248\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"114\" x2=\"200\" y2=\"146\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"188\" y1=\"92\" x2=\"160\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"180\" text-anchor=\"middle\" class=\"tn\">Total flux? Field on the surface?</text></svg>",
      "cap": "The same charge, moved to a new spot inside"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"There is no charge inside this closed surface, so by Gauss's law the flux is zero, so the electric field is zero everywhere on the surface.\" Where is the flaw?",
      "hint": "Zero total flux could mean no field at all, or it could mean something else. Picture a closed box placed in a uniform field.",
      "answer": "Zero net flux only means that as much flux leaves the surface as enters it. The field itself can be non-zero everywhere on the surface. For example, a closed box in a uniform field: lines enter one face and leave the opposite face, so the net flux is zero, but the field on those faces is not zero. The charges outside the surface still produce a field on it.",
      "fig": "<svg viewBox=\"0 0 290 180\"><rect x=\"100\" y=\"40\" width=\"90\" height=\"90\" class=\"fs\"/><rect x=\"100\" y=\"40\" width=\"90\" height=\"90\" class=\"k\"/><line x1=\"20\" y1=\"55\" x2=\"272\" y2=\"55\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"85\" x2=\"272\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"115\" x2=\"272\" y2=\"115\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"tn\">q inside = 0</text><text x=\"70\" y=\"148\" text-anchor=\"middle\" class=\"to\">flux in</text><text x=\"222\" y=\"148\" text-anchor=\"middle\" class=\"tg\">flux out</text><text x=\"145\" y=\"170\" text-anchor=\"middle\" class=\"t\">Net flux 0. Is E zero on the faces?</text></svg>",
      "cap": "A closed box in a uniform field: what goes in comes out"
    },
    {
      "type": "compare",
      "q": "Compare how the field of a point charge and the field of an infinite plane sheet of charge change as you move away. Why are they so different?",
      "hint": "Think of field lines. From a point, they spread out over a sphere. From an infinite sheet, do they spread out at all?",
      "answer": "A point charge: $E = \\dfrac{q}{4\\pi\\varepsilon_0 r^2}$, so doubling the distance makes the field four times weaker, because the same field lines spread over a sphere of area $4\\pi r^2$. An infinite sheet: $E = \\dfrac{\\sigma}{2\\varepsilon_0}$, the same at every distance, because its field lines are parallel and do not spread out, so their density stays the same.",
      "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"91\" y1=\"90\" x2=\"133\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"86.3\" y1=\"78.7\" x2=\"116\" y2=\"49\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"75\" y1=\"74\" x2=\"75\" y2=\"32\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"63.7\" y1=\"78.7\" x2=\"34\" y2=\"49\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"59\" y1=\"90\" x2=\"17\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"63.7\" y1=\"101.3\" x2=\"34\" y2=\"131\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"75\" y1=\"106\" x2=\"75\" y2=\"148\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"86.3\" y1=\"101.3\" x2=\"116\" y2=\"131\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"75\" cy=\"90\" r=\"13\" class=\"pos\"/><text x=\"75\" y=\"94.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"75\" y=\"172\" text-anchor=\"middle\" class=\"tn\">point charge</text><line x1=\"205\" y1=\"20\" x2=\"205\" y2=\"160\" class=\"r w4\"/><line x1=\"210\" y1=\"35\" x2=\"270\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"210\" y1=\"70\" x2=\"270\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"210\" y1=\"105\" x2=\"270\" y2=\"105\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"210\" y1=\"140\" x2=\"270\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"35\" x2=\"158\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"70\" x2=\"158\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"105\" x2=\"158\" y2=\"105\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"140\" x2=\"158\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"214\" y=\"172\" text-anchor=\"middle\" class=\"tn\">infinite sheet</text></svg>",
      "cap": "Point: lines spread out. Sheet: lines stay parallel."
    },
    {
      "type": "why",
      "q": "Inside a uniformly charged thin spherical shell, the field is zero, even at a point very close to one side of the shell. Why does the nearby charge not win?",
      "hint": "Use Gauss's law with a sphere inside the shell: how much charge does it enclose? For intuition, compare a small nearby patch of the shell with a large distant patch.",
      "answer": "Gauss's law: a spherical Gaussian surface inside the shell encloses no charge, and by symmetry the field on it would be radial and equal everywhere, so $E \\times 4\\pi r^2 = 0$ and $E = 0$. Intuition: the charge on the near side is close but small in area, the charge on the far side is far but large in area. Since the field falls as $1/r^2$ and the area seen grows as $r^2$, the two effects cancel exactly.",
      "fig": "<svg viewBox=\"0 0 300 190\"><circle cx=\"145\" cy=\"95\" r=\"70\" class=\"m\"/><line x1=\"213.5\" y1=\"80.4\" x2=\"114.9\" y2=\"158.2\" class=\"m d\"/><line x1=\"213.5\" y1=\"109.6\" x2=\"114.9\" y2=\"31.8\" class=\"m d\"/><path d=\"M213.5 80.4 A70 70 0 0 1 213.5 109.6\" class=\"a w5\"/><path d=\"M114.9 158.2 A70 70 0 0 1 114.9 31.8\" class=\"k w5\"/><circle cx=\"195\" cy=\"95\" r=\"4.5\" class=\"dot\"/><text x=\"195\" y=\"80\" text-anchor=\"middle\" class=\"tn\">P</text><text x=\"222\" y=\"99\" text-anchor=\"start\" class=\"to\">near, small</text><text x=\"70\" y=\"99\" text-anchor=\"end\" class=\"tn\">far, large</text><text x=\"145\" y=\"184\" text-anchor=\"middle\" class=\"tg\">The two effects cancel: E = 0 inside</text></svg>",
      "cap": "Near patch: close but small. Far patch: far but large."
    },
    {
      "type": "real",
      "q": "You get small shocks from door handles and hear crackles when taking off a sweater much more on dry winter days than on humid monsoon days. Why?",
      "hint": "How does charge build up in the first place? What does a thin layer of moisture on surfaces do to that charge?",
      "answer": "Rubbing (walking on a carpet, pulling off a sweater) transfers electrons, so charge builds up on you and your clothes. In humid air, a thin film of water on surfaces conducts the charge away (it leaks to the ground and the air), so not much builds up. In dry air the charge stays, builds up, and is released as a spark when you touch a conductor such as a door handle."
    },
    {
      "type": "predict",
      "q": "A small electric dipole is placed near a positive point charge, with its dipole moment pointing directly away from the charge. Predict the net force and the torque on the dipole.",
      "hint": "The dipole moment points from the negative end to the positive end. Which end is nearer the point charge, and where is the field stronger?",
      "answer": "The negative end is nearer the point charge, so it is attracted with a larger force (the field is stronger closer in); the positive end, farther away, is repelled with a smaller force. Net force: towards the point charge, that is, towards the stronger field. The torque is zero because the dipole moment is along the field. This is why a non-uniform field gives a dipole a net force, while a uniform field gives none.",
      "fig": "<svg viewBox=\"0 0 290 185\"><line x1=\"66\" y1=\"90\" x2=\"110\" y2=\"90\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"62\" y1=\"78\" x2=\"100\" y2=\"52\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"62\" y1=\"102\" x2=\"100\" y2=\"128\" class=\"m\" marker-end=\"url(#am)\"/><circle cx=\"50\" cy=\"90\" r=\"16\" class=\"pos\"/><text x=\"50\" y=\"94.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"50\" y=\"122\" text-anchor=\"middle\" class=\"tr\">+Q</text><line x1=\"160\" y1=\"90\" x2=\"200\" y2=\"90\" class=\"k\"/><circle cx=\"150\" cy=\"90\" r=\"10\" class=\"neg\"/><text x=\"150\" y=\"94.5\" text-anchor=\"middle\" class=\"tw\">−</text><circle cx=\"210\" cy=\"90\" r=\"10\" class=\"pos\"/><text x=\"210\" y=\"94.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"150\" y1=\"118\" x2=\"210\" y2=\"118\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"180\" y=\"134\" text-anchor=\"middle\" class=\"tn\">p</text><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"t\">Net force? Torque?</text></svg>",
      "cap": "The dipole points away from +Q, along the field"
    }
  ],
  "worked": [
    {
      "title": "Where is the electric field zero?",
      "level": "Board 3 marks · JEE Main",
      "q": "A charge of $+9\\,\\mu\\text{C}$ is at $x = 0$ and a charge of $-1\\,\\mu\\text{C}$ is at $x = 20\\text{ cm}$. Find the point on the x-axis where the net electric field is zero.",
      "hard": "There are three regions on the line, and the wrong choice gives an equation with no sensible answer. Most students jump straight to the algebra.",
      "steps": [
        {
          "move": "Read",
          "think": "They want a point where the two fields cancel. That needs equal sizes and opposite directions at the same point.",
          "write": "Need $E_1 = E_2$ and opposite directions."
        },
        {
          "move": "Picture",
          "think": "Let me draw the line: $+9$ on the left, $-1$ on the right. Three regions: left of $+9$, between them, right of $-1$.",
          "write": "Regions: $x \\lt 0$, $0 \\lt x \\lt 20$, $x \\gt 20$ (cm).",
          "fig": "<svg viewBox=\"0 0 300 105\"><rect x=\"10\" y=\"50\" width=\"50\" height=\"24\" class=\"fs\"/><rect x=\"60\" y=\"50\" width=\"100\" height=\"24\" class=\"fn\"/><rect x=\"160\" y=\"50\" width=\"132\" height=\"24\" class=\"fo\"/><line x1=\"10\" y1=\"62\" x2=\"292\" y2=\"62\" class=\"k1\"/><circle cx=\"60\" cy=\"62\" r=\"13\" class=\"pos\"/><text x=\"60\" y=\"66.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"62\" r=\"13\" class=\"neg\"/><text x=\"160\" y=\"66.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"35\" y=\"96\" text-anchor=\"middle\" class=\"ts\">I: left</text><text x=\"110\" y=\"96\" text-anchor=\"middle\" class=\"ts\">II: between</text><text x=\"226\" y=\"96\" text-anchor=\"middle\" class=\"ts\">III: right of −1</text><text x=\"60\" y=\"36\" text-anchor=\"middle\" class=\"tr\">+9</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" class=\"tn\">−1</text></svg>",
          "cap": "Three regions to test"
        },
        {
          "move": "Plan",
          "think": "Between them: the field of $+9$ points right (away from it) and the field of $-1$ also points right (towards it). Same direction, so no cancelling. Left of $+9$: directions are opposite, but I am closer to the bigger charge, so its field always wins. Right of $-1$: directions are opposite and I am closer to the smaller charge, so the sizes can balance.",
          "write": "Only $x \\gt 20$ cm works: closer to the smaller charge, outside the pair.",
          "fig": "<svg viewBox=\"0 0 300 118\"><line x1=\"10\" y1=\"72\" x2=\"292\" y2=\"72\" class=\"m\"/><circle cx=\"60\" cy=\"72\" r=\"11\" class=\"pos\"/><text x=\"60\" y=\"76.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"72\" r=\"11\" class=\"neg\"/><text x=\"160\" y=\"76.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"35\" y1=\"30\" x2=\"10\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"35\" y1=\"44\" x2=\"49\" y2=\"44\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"30\" x2=\"140\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"44\" x2=\"126\" y2=\"44\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"226\" y1=\"30\" x2=\"248\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"226\" y1=\"44\" x2=\"206\" y2=\"44\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"35\" y=\"98\" text-anchor=\"middle\" class=\"tr\">✗</text><text x=\"110\" y=\"98\" text-anchor=\"middle\" class=\"tr\">✗</text><text x=\"226\" y=\"98\" text-anchor=\"middle\" class=\"tg\">✓</text><text x=\"35\" y=\"112\" text-anchor=\"middle\" class=\"ts\">+9 wins</text><text x=\"110\" y=\"112\" text-anchor=\"middle\" class=\"ts\">same direction</text><text x=\"226\" y=\"112\" text-anchor=\"middle\" class=\"ts\">sizes can match</text></svg>",
          "cap": "Orange: field of +9. Navy: field of −1."
        },
        {
          "move": "Do",
          "think": "Let the point be $d$ beyond the $-1$ charge. Equate the sizes; $k$ and $10^{-6}$ cancel, so I can keep cm and microcoulombs.",
          "write": "$\\dfrac{9}{(20+d)^2} = \\dfrac{1}{d^2} \\Rightarrow \\dfrac{3}{20+d} = \\dfrac{1}{d} \\Rightarrow 3d = 20 + d \\Rightarrow d = 10$ cm"
        },
        {
          "move": "Check",
          "think": "At $x = 30$ cm: $9/30^2 = 0.01$ and $1/10^2 = 0.01$. Equal, and the directions are opposite there. Taking square roots, I used the positive root, which matches the region I chose.",
          "write": "$\\dfrac{9}{900} = \\dfrac{1}{100}$ ✓",
          "fig": "<svg viewBox=\"0 0 300 118\"><line x1=\"10\" y1=\"52\" x2=\"292\" y2=\"52\" class=\"k1\"/><circle cx=\"60\" cy=\"52\" r=\"11\" class=\"pos\"/><text x=\"60\" y=\"56.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"52\" r=\"11\" class=\"neg\"/><text x=\"160\" y=\"56.5\" text-anchor=\"middle\" class=\"tw\">−</text><circle cx=\"210\" cy=\"52\" r=\"6\" class=\"dot\"/><text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"to\">E = 0</text><path d=\"M160 72h50 M160 68v8 M210 68v8\" class=\"g\"/><text x=\"185\" y=\"88\" text-anchor=\"middle\" class=\"tg\">10 cm</text><path d=\"M60 98h150 M60 94v8 M210 94v8\" class=\"m\"/><text x=\"135\" y=\"113\" text-anchor=\"middle\" class=\"ts\">30 cm from +9</text></svg>",
          "cap": "The balance point"
        }
      ],
      "answer": "The field is zero at $x = 30$ cm, that is, 10 cm beyond the $-1\\,\\mu\\text{C}$ charge, on the side away from the $+9\\,\\mu\\text{C}$ charge.",
      "carry": "Decide the region before you write the equation. For unlike charges the zero-field point is outside the pair, nearer the smaller charge. For like charges it is between them, nearer the smaller charge.",
      "fig": "<svg viewBox=\"0 0 300 105\"><line x1=\"10\" y1=\"62\" x2=\"292\" y2=\"62\" class=\"k1\"/><circle cx=\"60\" cy=\"62\" r=\"13\" class=\"pos\"/><text x=\"60\" y=\"66.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"62\" r=\"13\" class=\"neg\"/><text x=\"160\" y=\"66.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"60\" y=\"36\" text-anchor=\"middle\" class=\"tr\">+9 μC</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" class=\"tn\">−1 μC</text><line x1=\"60\" y1=\"80\" x2=\"60\" y2=\"86\" class=\"k1\"/><line x1=\"160\" y1=\"80\" x2=\"160\" y2=\"86\" class=\"k1\"/><text x=\"60\" y=\"100\" text-anchor=\"middle\" class=\"ts\">x = 0</text><text x=\"160\" y=\"100\" text-anchor=\"middle\" class=\"ts\">x = 20 cm</text></svg>",
      "cap": "20 cm apart on the x-axis"
    },
    {
      "title": "A charge at the corner of a cube",
      "level": "JEE Main · HOTS",
      "q": "A point charge $q$ is placed (a) at the centre of a cube, and (b) exactly at one corner of the cube. In each case find the electric flux through the whole cube and through each face.",
      "hard": "Part (b) has no symmetry inside one cube, and Gauss's law seems to need the charge to be inside. The trick is to change the shape you think about.",
      "steps": [
        {
          "move": "Recall",
          "think": "Gauss's law: total flux through a closed surface is the charge inside divided by $\\varepsilon_0$.",
          "write": "$\\phi = q_{in}/\\varepsilon_0$"
        },
        {
          "move": "Do",
          "think": "Part (a): the charge is fully inside and the six faces look exactly the same from the centre, so they share the flux equally.",
          "write": "Whole cube: $q/\\varepsilon_0$. Each face: $\\dfrac{q}{6\\varepsilon_0}$"
        },
        {
          "move": "Idea",
          "think": "Part (b): the charge sits on the corner, so only part of its flux goes into my cube. What if I build a bigger shape around the charge that is symmetric? Eight identical cubes meeting at that corner make one big cube with the charge at its centre.",
          "write": "Imagine 8 cubes around the corner: charge at the centre of a cube of side $2a$.",
          "fig": "<svg viewBox=\"0 0 300 205\"><path d=\"M115 70h55v55h-55z\" class=\"fo\"/><path d=\"M115 70h55l22.5-17.5h-55z\" class=\"fo\"/><path d=\"M170 70l22.5-17.5v55l-22.5 17.5z\" class=\"fo\"/><path d=\"M60 70h110v110h-110z M60 70l45-35h110l-45 35 M170 180l45-35v-110\" class=\"k\"/><path d=\"M105 35v110h110 M105 145l-45 35\" class=\"m d\"/><path d=\"M115 70v110 M60 125h110 M115 70l45-35 M82.5 52.5h110 M170 125l45-35 M192.5 52.5v110\" class=\"k1\"/><circle cx=\"137.5\" cy=\"107.5\" r=\"6\" class=\"dot\"/><text x=\"146\" y=\"112\" text-anchor=\"start\" class=\"to\">q</text><text x=\"150\" y=\"199\" text-anchor=\"middle\" class=\"tn\">Each small cube gets 1/8 of q/ε₀</text></svg>",
          "cap": "8 cubes around the corner make one big cube with q at its centre"
        },
        {
          "move": "Do",
          "think": "The big cube gets all the flux, $q/\\varepsilon_0$, and the eight small cubes are identical, so each gets one eighth.",
          "write": "Flux through our cube $= \\dfrac{1}{8}\\cdot\\dfrac{q}{\\varepsilon_0} = \\dfrac{q}{8\\varepsilon_0}$"
        },
        {
          "move": "Reason",
          "think": "Which faces carry it? Three faces of our cube meet at the charge. Field lines from the charge run along those faces, never through them, so their flux is zero. The other three faces are alike, so they share the flux equally.",
          "write": "3 faces touching the charge: 0. The 3 far faces: $\\dfrac{q}{24\\varepsilon_0}$ each",
          "fig": "<svg viewBox=\"0 0 300 185\"><path d=\"M170 70l45-35v100l-45 35z\" class=\"fg\"/><path d=\"M70 70h100v100h-100z M70 70l45-35h100l-45 35 M170 170l45-35v-100\" class=\"k\"/><path d=\"M115 35v100h100 M115 135l-45 35\" class=\"m d\"/><line x1=\"70\" y1=\"70\" x2=\"112\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"70\" cy=\"70\" r=\"6\" class=\"dot\"/><text x=\"62\" y=\"66\" text-anchor=\"end\" class=\"to\">q</text><text x=\"148\" y=\"158\" text-anchor=\"middle\" class=\"tn\">0</text><text x=\"142\" y=\"57\" text-anchor=\"middle\" class=\"tn\">0</text><text x=\"193\" y=\"108\" text-anchor=\"middle\" class=\"tg\">q/24ε₀</text><text x=\"150\" y=\"182\" text-anchor=\"middle\" class=\"ts\">front, top, left: 0 · the far three share q/8ε₀</text></svg>",
          "cap": "Faces that meet at q carry no flux"
        },
        {
          "move": "Check",
          "think": "Add up: $3 \\times 0 + 3 \\times \\dfrac{q}{24\\varepsilon_0} = \\dfrac{q}{8\\varepsilon_0}$. Matches the whole-cube value.",
          "write": "$0 + 0 + 0 + 3 \\times \\dfrac{q}{24\\varepsilon_0} = \\dfrac{q}{8\\varepsilon_0}$ ✓"
        }
      ],
      "answer": "(a) Whole cube $q/\\varepsilon_0$; each face $q/(6\\varepsilon_0)$. (b) Whole cube $q/(8\\varepsilon_0)$; the three faces meeting at the charge carry zero flux, and each of the other three faces carries $q/(24\\varepsilon_0)$.",
      "carry": "When a shape has no symmetry, build a bigger shape that does, solve that, then share the answer out among the identical pieces.",
      "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"30\" y=\"60\" width=\"70\" height=\"70\" class=\"fs\"/><path d=\"M30 60h70v70h-70z M30 60l28-22h70l-28 22 M100 130l28-22v-70\" class=\"k1\"/><path d=\"M58 38v70h70 M58 108l-28 22\" class=\"m d\"/><circle cx=\"79\" cy=\"84\" r=\"5.5\" class=\"dot\"/><text x=\"88\" y=\"88\" text-anchor=\"start\" class=\"to\">q</text><text x=\"79\" y=\"160\" text-anchor=\"middle\" class=\"ts\">(a) centre</text><rect x=\"170\" y=\"60\" width=\"70\" height=\"70\" class=\"fs\"/><path d=\"M170 60h70v70h-70z M170 60l28-22h70l-28 22 M240 130l28-22v-70\" class=\"k1\"/><path d=\"M198 38v70h70 M198 108l-28 22\" class=\"m d\"/><circle cx=\"170\" cy=\"130\" r=\"5.5\" class=\"dot\"/><text x=\"162\" y=\"134\" text-anchor=\"end\" class=\"to\">q</text><text x=\"219\" y=\"160\" text-anchor=\"middle\" class=\"ts\">(b) corner</text></svg>",
      "cap": "(a) q at the centre  (b) q at a corner"
    },
    {
      "title": "Field of a long charged wire, by Gauss's law",
      "level": "Board 5 marks (derivation)",
      "q": "Using Gauss's law, find the electric field at a distance $r$ from an infinitely long straight wire with uniform linear charge density $\\lambda$.",
      "hard": "A derivation feels like a memory test. It is really four decisions: the direction of the field, the shape of the Gaussian surface, which parts of it carry flux, and the charge inside.",
      "steps": [
        {
          "move": "Picture",
          "think": "A long straight wire. If I rotate it about its own axis or slide it along, it looks the same. So the field cannot prefer any direction except straight out from the wire, and its size can depend only on $r$.",
          "write": "By symmetry, $\\vec E$ is radial (perpendicular to the wire) and has the same size at the same $r$."
        },
        {
          "move": "Plan",
          "think": "I need a closed surface on which the field is either along the normal with constant size, or parallel to the surface. A cylinder around the wire does that.",
          "write": "Gaussian surface: a cylinder of radius $r$ and length $l$, coaxial with the wire.",
          "fig": "<svg viewBox=\"0 0 300 192\"><path d=\"M90 50h120 M90 140h120\" class=\"k1\"/><ellipse cx=\"90\" cy=\"95\" rx=\"16\" ry=\"45\" class=\"fn\"/><ellipse cx=\"90\" cy=\"95\" rx=\"16\" ry=\"45\" class=\"k1\"/><ellipse cx=\"210\" cy=\"95\" rx=\"16\" ry=\"45\" class=\"k1\"/><line x1=\"20\" y1=\"95\" x2=\"270\" y2=\"95\" class=\"k w3\"/><line x1=\"120\" y1=\"88\" x2=\"120\" y2=\"28\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"180\" y1=\"88\" x2=\"180\" y2=\"28\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"120\" y1=\"102\" x2=\"120\" y2=\"160\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"180\" y1=\"102\" x2=\"180\" y2=\"160\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"to\">Curved side: E points straight out</text><text x=\"262\" y=\"40\" text-anchor=\"middle\" class=\"ts\">ends: no flux</text><path d=\"M90 172h120 M90 167v10 M210 167v10\" class=\"k1\"/><text x=\"150\" y=\"189\" text-anchor=\"middle\" class=\"tn\">length l</text><line x1=\"60\" y1=\"95\" x2=\"60\" y2=\"50\" class=\"m d\"/><text x=\"54\" y=\"75\" text-anchor=\"end\" class=\"tn\">r</text></svg>",
          "cap": "A cylinder that matches the wire"
        },
        {
          "move": "Do",
          "think": "On the two flat ends the field is parallel to the surface, so no flux. On the curved surface the field is along the normal and has the same size everywhere.",
          "write": "$\\phi = E \\times 2\\pi r l$ (ends give 0)"
        },
        {
          "move": "Do",
          "think": "The charge inside is the charge on length $l$ of the wire. Now apply Gauss's law and solve for $E$.",
          "write": "$E \\times 2\\pi r l = \\dfrac{\\lambda l}{\\varepsilon_0} \\Rightarrow E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$"
        },
        {
          "move": "Check",
          "think": "The length $l$ cancelled, good, because I chose it freely. Units: C/m divided by (C² N⁻¹ m⁻² times m) gives N/C. The field falls as $1/r$, slower than a point charge, which makes sense because a long wire is a lot of charge spread out.",
          "write": "Direction: radially outward for $\\lambda \\gt 0$, inward for $\\lambda \\lt 0$."
        }
      ],
      "answer": "$E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$, directed radially outward from the wire if $\\lambda$ is positive (inward if negative).",
      "carry": "Every Gauss's law derivation is the same four moves: symmetry gives the direction, pick a surface that matches it, keep only the parts that carry flux, then use the charge inside.",
      "fig": "<svg viewBox=\"0 0 300 120\"><line x1=\"10\" y1=\"90\" x2=\"290\" y2=\"90\" class=\"k w4\"/><text x=\"50\" y=\"108\" text-anchor=\"middle\" class=\"tr\">+ + +</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"tr\">+ + +</text><text x=\"250\" y=\"108\" text-anchor=\"middle\" class=\"tr\">+ + +</text><line x1=\"150\" y1=\"90\" x2=\"150\" y2=\"34\" class=\"m d\"/><circle cx=\"150\" cy=\"30\" r=\"5\" class=\"dot\"/><text x=\"158\" y=\"66\" text-anchor=\"start\" class=\"tn\">r</text><text x=\"160\" y=\"30\" text-anchor=\"start\" class=\"to\">E = ?</text><text x=\"276\" y=\"80\" text-anchor=\"middle\" class=\"tn\">λ</text></svg>",
      "cap": "A long wire, and a point at distance r"
    }
  ],
  "stuck": [
    {
      "move": "Draw it, with every sign",
      "how": "A sketch turns words into something you can look at. Mark each charge, its sign, the distances, and the point you care about.",
      "eg": "For three charges, draw two separate arrows at the charge in question before you try to add anything.",
      "fig": "<svg viewBox=\"0 0 260 200\"><line x1=\"50\" y1=\"165\" x2=\"130\" y2=\"75\" class=\"m d\"/><line x1=\"210\" y1=\"165\" x2=\"130\" y2=\"75\" class=\"m d\"/><line x1=\"130\" y1=\"75\" x2=\"159\" y2=\"41\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"75\" x2=\"101\" y2=\"41\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"130\" y1=\"75\" x2=\"130\" y2=\"14\" class=\"a d\" marker-end=\"url(#ao)\"/><circle cx=\"50\" cy=\"165\" r=\"13\" class=\"pos\"/><text x=\"50\" y=\"169.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"210\" cy=\"165\" r=\"13\" class=\"pos\"/><text x=\"210\" y=\"169.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"130\" cy=\"75\" r=\"13\" class=\"pos\"/><text x=\"130\" y=\"79.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"50\" y=\"193\" text-anchor=\"middle\" class=\"tn\">q₁</text><text x=\"210\" y=\"193\" text-anchor=\"middle\" class=\"tn\">q₂</text><text x=\"150\" y=\"84\" text-anchor=\"start\" class=\"tn\">q₃</text><text x=\"166\" y=\"42\" text-anchor=\"start\" class=\"tn\">F₁</text><text x=\"94\" y=\"42\" text-anchor=\"end\" class=\"tn\">F₂</text><text x=\"140\" y=\"18\" text-anchor=\"start\" class=\"to\">total F</text></svg>",
      "cap": "Two arrows on q₃ first, then add them"
    },
    {
      "move": "Hunt for symmetry",
      "how": "Ask what stays the same if you rotate or reflect the picture. Symmetry often gives part of the answer for free.",
      "eg": "Four equal charges at the corners of a square: the field at the centre is zero, with no calculation.",
      "fig": "<svg viewBox=\"0 0 260 170\"><rect x=\"60\" y=\"30\" width=\"100\" height=\"100\" class=\"m d\"/><line x1=\"110\" y1=\"80\" x2=\"134\" y2=\"104\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"80\" x2=\"86\" y2=\"104\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"80\" x2=\"134\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"80\" x2=\"86\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"60\" cy=\"30\" r=\"13\" class=\"pos\"/><text x=\"60\" y=\"34.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"30\" r=\"13\" class=\"pos\"/><text x=\"160\" y=\"34.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"60\" cy=\"130\" r=\"13\" class=\"pos\"/><text x=\"60\" y=\"134.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"130\" r=\"13\" class=\"pos\"/><text x=\"160\" y=\"134.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"110\" cy=\"80\" r=\"4\" class=\"dot\"/><text x=\"190\" y=\"76\" text-anchor=\"start\" class=\"tg\">E = 0</text><text x=\"190\" y=\"94\" text-anchor=\"start\" class=\"ts\">at the centre</text><text x=\"110\" y=\"162\" text-anchor=\"middle\" class=\"ts\">Four equal charges, one at each corner</text></svg>",
      "cap": "Opposite arrows cancel in pairs"
    },
    {
      "move": "Guess the form from units",
      "how": "If you cannot recall a formula, combine the given quantities so the units come out right. It tells you the shape of the answer.",
      "eg": "From $\\lambda$, $\\varepsilon_0$ and $r$, only $\\lambda/(\\varepsilon_0 r)$ gives N/C, so the wire's field goes as $1/r$.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"10\" width=\"60\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"35\" y=\"31\" text-anchor=\"middle\" class=\"tn\">λ</text><text x=\"35\" y=\"50\" text-anchor=\"middle\" class=\"ts\">C/m</text><text x=\"75\" y=\"40\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"85\" y=\"10\" width=\"90\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"130\" y=\"31\" text-anchor=\"middle\" class=\"tn\">ε₀</text><text x=\"130\" y=\"50\" text-anchor=\"middle\" class=\"ts\">C²/(N m²)</text><text x=\"185\" y=\"40\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"195\" y=\"10\" width=\"40\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"215\" y=\"31\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"215\" y=\"50\" text-anchor=\"middle\" class=\"ts\">m</text><text x=\"245\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"255\" y=\"10\" width=\"40\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"275\" y=\"40\" text-anchor=\"middle\" class=\"tg\">N/C</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"tn\">So E ∝ λ/(ε₀r): the field falls as 1/r</text></svg>",
      "cap": "Only one way to combine them gives N/C"
    },
    {
      "move": "Try an extreme case",
      "how": "Make a distance very large or very small, or set one charge to zero. The answer must still make sense there.",
      "eg": "Very far from a charged sphere, the field must look like a point charge, $q/(4\\pi\\varepsilon_0 r^2)$.",
      "fig": "<svg viewBox=\"0 0 300 120\"><circle cx=\"55\" cy=\"55\" r=\"26\" class=\"fo\"/><circle cx=\"55\" cy=\"55\" r=\"26\" class=\"a\"/><text x=\"44\" y=\"70\" text-anchor=\"middle\" class=\"to\">q</text><line x1=\"55\" y1=\"55\" x2=\"74\" y2=\"37\" class=\"k1\"/><text x=\"72\" y=\"30\" text-anchor=\"middle\" class=\"ts\">R</text><line x1=\"84\" y1=\"55\" x2=\"252\" y2=\"55\" class=\"m d\"/><circle cx=\"258\" cy=\"55\" r=\"4.5\" class=\"dot\"/><text x=\"266\" y=\"59\" text-anchor=\"start\" class=\"tn\">P</text><text x=\"170\" y=\"47\" text-anchor=\"middle\" class=\"tn\">r ≫ R</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tn\">E ≈ q/(4πε₀r²), just like a point charge</text></svg>",
      "cap": "Far away, the sphere shrinks to a dot"
    },
    {
      "move": "Borrow a solved pattern",
      "how": "Ask which textbook example this looks like. Reuse its picture and its first step.",
      "eg": "A charged sheet or shell problem: start with the same Gaussian surface as the derivation in the book.",
      "fig": "<svg viewBox=\"0 0 280 172\"><line x1=\"140\" y1=\"12\" x2=\"140\" y2=\"150\" class=\"r w4\"/><text x=\"150\" y=\"24\" text-anchor=\"start\" class=\"tr\">+σ</text><rect x=\"100\" y=\"62\" width=\"80\" height=\"46\" class=\"fs\"/><path d=\"M100 62h80M100 108h80\" class=\"k\"/><ellipse cx=\"100\" cy=\"85\" rx=\"8\" ry=\"23\" class=\"k\"/><ellipse cx=\"180\" cy=\"85\" rx=\"8\" ry=\"23\" class=\"k\"/><line x1=\"190\" y1=\"85\" x2=\"246\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"90\" y1=\"85\" x2=\"34\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"252\" y=\"89\" text-anchor=\"start\" class=\"to\">E</text><text x=\"28\" y=\"89\" text-anchor=\"end\" class=\"to\">E</text><line x1=\"146\" y1=\"32\" x2=\"196\" y2=\"32\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"134\" y1=\"32\" x2=\"84\" y2=\"32\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"146\" y1=\"136\" x2=\"196\" y2=\"136\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"134\" y1=\"136\" x2=\"84\" y2=\"136\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"166\" text-anchor=\"middle\" class=\"ts\">Flux leaves only through the two flat ends</text></svg>",
      "cap": "The same pillbox the book uses for a sheet"
    },
    {
      "move": "Build a bigger shape, or split it",
      "how": "If a shape is awkward, complete it into a symmetric one, solve that, then share the answer out. Or split a hard shape into easy pieces.",
      "eg": "A charge at a cube's corner: eight cubes around it make one big cube with the charge at the centre.",
      "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"20\" y=\"50\" width=\"60\" height=\"60\" class=\"fs\"/><rect x=\"20\" y=\"50\" width=\"60\" height=\"60\" class=\"k\"/><circle cx=\"80\" cy=\"50\" r=\"9\" class=\"pos\"/><text x=\"80\" y=\"54.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"50\" y=\"132\" text-anchor=\"middle\" class=\"ts\">q at a corner</text><line x1=\"100\" y1=\"80\" x2=\"140\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"120\" y=\"70\" text-anchor=\"middle\" class=\"to\">× 8</text><rect x=\"160\" y=\"20\" width=\"120\" height=\"120\" class=\"fs\"/><rect x=\"160\" y=\"20\" width=\"120\" height=\"120\" class=\"k\"/><path d=\"M220 20v120M160 80h120\" class=\"k1\"/><circle cx=\"220\" cy=\"80\" r=\"9\" class=\"pos\"/><text x=\"220\" y=\"84.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"220\" y=\"155\" text-anchor=\"middle\" class=\"ts\">q at the centre</text><text x=\"220\" y=\"13\" text-anchor=\"middle\" class=\"ts\">front view</text></svg>",
      "cap": "Eight small cubes make one big cube with q at its centre"
    }
  ],
  "checks": [
    "Field points away from positive charges and towards negative charges; the force on a negative charge is opposite to $\\vec E$.",
    "Convert $\\mu$C to C ($\\times 10^{-6}$) and cm to m before using $k = 9 \\times 10^9$ N m² C⁻².",
    "Units: field in N/C (same as V/m), flux in N m² C⁻¹.",
    "Far away, any small charged object should look like a point charge carrying its total charge."
  ],
  "life": {
    "examples": [
      {
        "title": "Field inside a charged shell",
        "q": "A thin spherical shell carries charge $Q$. What is the electric field at a point inside it?",
        "life": "People inside a car with a metal roof, or inside an aircraft, are safe when lightning strikes it, because the charge spreads over the metal outside. (Chapter 2 explains in full why conductors shield.)",
        "solve": "The real thing says: no field inside. Prove it: draw a Gaussian sphere inside the shell. It encloses no charge, so the flux through it is zero, and by symmetry $E$ is the same all over it, so $E = 0$.",
        "cap": "Charge sits on the metal skin, the inside stays field free",
        "fig": "<svg viewBox=\"0 0 300 170\"><path d=\"M40 120 L40 96 Q44 86 70 83 L100 60 Q105 55 120 55 L185 55 Q195 55 205 65 L225 83 Q256 86 262 96 L262 120 Z\" class=\"fs\"/><path d=\"M40 120 L40 96 Q44 86 70 83 L100 60 Q105 55 120 55 L185 55 Q195 55 205 65 L225 83 Q256 86 262 96 L262 120 Z\" class=\"k\"/><path d=\"M108 82 L124 64 L148 64 L148 82 Z M158 64 L183 64 L199 82 L158 82 Z\" class=\"k1\"/><polygon points=\"140,2 160,2 151,22 163,22 139,50 146,30 134,30\" class=\"dot\"/><text x=\"115\" y=\"51\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"190\" y=\"51\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"244\" y=\"81\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"48\" y=\"86\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"30\" y=\"112\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"272\" y=\"112\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"150\" y=\"107\" text-anchor=\"middle\" class=\"tg\">E = 0 inside</text><line x1=\"20\" y1=\"136\" x2=\"282\" y2=\"136\" class=\"k1\"/><circle cx=\"85\" cy=\"122\" r=\"14\" class=\"fw\"/><circle cx=\"85\" cy=\"122\" r=\"14\" class=\"k\"/><circle cx=\"220\" cy=\"122\" r=\"14\" class=\"fw\"/><circle cx=\"220\" cy=\"122\" r=\"14\" class=\"k\"/><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"ts\">The charge stays on the outside</text></svg>"
      },
      {
        "title": "A dipole near a charged object",
        "q": "A small dipole sits in the non-uniform field of a positive charge, with $\\vec p$ along the field. Which way is the net force on it?",
        "life": "A balloon rubbed on dry hair sticks to a wall, though the wall has no net charge. The balloon's field polarises the wall, so its molecules act like tiny dipoles lined up with that field.",
        "solve": "The wall and the balloon pull together, so predict: each dipole is pulled towards the charge, where the field is stronger. Prove it: the end of the dipole nearer the charge carries the opposite sign and feels a bigger force (the field is stronger there) than the like end farther away, so the net force points towards the charge.",
        "cap": "The wall's tiny dipoles are pulled towards the charged balloon",
        "fig": "<svg viewBox=\"0 0 300 175\"><ellipse cx=\"85\" cy=\"78\" rx=\"42\" ry=\"52\" class=\"fo\"/><ellipse cx=\"85\" cy=\"78\" rx=\"42\" ry=\"52\" class=\"k\"/><path d=\"M85 130 L80 140 L88 150 L82 166\" class=\"k1\"/><text x=\"105\" y=\"58\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"115\" y=\"82\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"105\" y=\"106\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"85\" y=\"82\" text-anchor=\"middle\" class=\"ts\">balloon</text><rect x=\"190\" y=\"10\" width=\"40\" height=\"150\" class=\"fs\"/><path d=\"M190 10v150\" class=\"k\"/><text x=\"198\" y=\"52\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"216\" y=\"52\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"198\" y=\"86\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"216\" y=\"86\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"198\" y=\"120\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"216\" y=\"120\" text-anchor=\"middle\" class=\"tn\">−</text><line x1=\"184\" y1=\"150\" x2=\"142\" y2=\"150\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"160\" y=\"168\" text-anchor=\"middle\" class=\"to\">pull</text><text x=\"265\" y=\"74\" text-anchor=\"middle\" class=\"ts\">neutral</text><text x=\"265\" y=\"88\" text-anchor=\"middle\" class=\"ts\">wall</text></svg>"
      },
      {
        "title": "Two oppositely charged sheets",
        "q": "Two large parallel sheets carry $+\\sigma$ and $-\\sigma$. Find the field between them and outside them.",
        "life": "Some inkjet printers, like the ones that print dates on food packets, give each ink drop a charge and steer it between two charged plates.",
        "solve": "The plates must make a strong, even field between them and almost none outside. Prove it: each sheet gives $\\sigma/2\\varepsilon_0$. Between them the two fields point the same way and add to $\\sigma/\\varepsilon_0$; outside they point opposite ways and cancel.",
        "cap": "An even field between the plates steers each charged drop",
        "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"80\" y1=\"40\" x2=\"220\" y2=\"40\" class=\"r w4\"/><line x1=\"80\" y1=\"120\" x2=\"220\" y2=\"120\" class=\"k w4\"/><text x=\"100\" y=\"30\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"200\" y=\"30\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"100\" y=\"140\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"200\" y=\"140\" text-anchor=\"middle\" class=\"tn\">−</text><line x1=\"105\" y1=\"48\" x2=\"105\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"195\" y1=\"48\" x2=\"195\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M14 80 L80 80 Q150 80 220 100 L284 118\" class=\"a d\"/><circle cx=\"14\" cy=\"80\" r=\"5\" class=\"dot\"/><text x=\"12\" y=\"68\" text-anchor=\"start\" class=\"ts\">charged drop</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" class=\"tg\">Between: E = σ/ε₀. Outside: 0.</text></svg>"
      }
    ]
  }
};
