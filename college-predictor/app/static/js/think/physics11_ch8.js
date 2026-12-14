/* Physics Studio (Class 11), Chapter 8 Mechanical Properties of Solids: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch8",
  "model": {
    "name": "Kind, stress, strain, modulus, limit",
    "idea": "Every question in this chapter asks how much a solid gives under a force. Decide which kind of change it is (length, shape or volume), find the stress and the strain for that kind, join them with the matching modulus, then check that you are still below the elastic limit.",
    "steps": [
      {
        "k": "Name the kind of change",
        "ask": "Is the force changing the length, the shape or the volume of the body?",
        "tip": "A pull or push along the length goes with Young's modulus $Y$. A force along a face goes with the shear modulus $G$. A pressure from all sides goes with the bulk modulus $B$."
      },
      {
        "k": "Find the stress",
        "ask": "Which force does this part of the body carry, and on which area?",
        "tip": "Stress $= F/A$ with $A$ in m². Use the radius, not the diameter, in $\\pi r^2$. For shear, use the area of the face the force lies along."
      },
      {
        "k": "Find the strain",
        "ask": "What fractional change does that stress produce?",
        "tip": "$\\Delta L/L$, $\\Delta x/L$ or $\\Delta V/V$: always a pure number with no unit. $L$ is the original length."
      },
      {
        "k": "Join them with the modulus",
        "ask": "Which modulus links this stress to this strain?",
        "tip": "Modulus $=$ stress $\\div$ strain. For a wire this gives $\\Delta L = \\dfrac{FL}{AY}$: the wire acts like a stiff spring of constant $YA/L$."
      },
      {
        "k": "Check the limit and the size",
        "ask": "Is the stress below the yield strength, and is the strain small?",
        "tip": "Strains in metals are tiny, usually well under 1%. A stress above the yield strength means Hooke's law no longer holds and the wire may not return."
      }
    ],
    "cues": [
      [
        "two wires of the same material, compare the stretch",
        "ratios: $\\Delta L \\propto \\dfrac{FL}{r^2}$, so $Y$ cancels and no data on $Y$ is needed"
      ],
      [
        "wires joined end to end with loads hanging",
        "cut each wire: find the tension it carries, then add the extensions"
      ],
      [
        "a force along the top face of a block",
        "shear: area of the top face, $L$ is the height, $\\Delta x = \\dfrac{FL}{AG}$"
      ],
      [
        "a body deep under water, or squeezed from all sides",
        "bulk modulus: $\\dfrac{\\Delta V}{V} = \\dfrac{p}{B}$ in size, with $p = h\\rho g$"
      ],
      [
        "energy stored in a stretched wire",
        "$U = \\frac{1}{2} F\\,\\Delta L = \\frac{1}{2}\\times$ stress $\\times$ strain $\\times$ volume"
      ],
      [
        "greatest load, or least radius of a rope",
        "the stress, load $\\div$ area, must stay below the breaking or yield stress"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"28\" y=\"48\" width=\"44\" height=\"20\" class=\"fs\"/><rect x=\"28\" y=\"48\" width=\"44\" height=\"20\" class=\"k\"/><line x1=\"72\" y1=\"58\" x2=\"94\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"28\" y1=\"58\" x2=\"6\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"50\" y=\"112\" text-anchor=\"middle\" class=\"tn\">length</text><text x=\"50\" y=\"128\" text-anchor=\"middle\" class=\"to\">Young's Y</text><line x1=\"118\" y1=\"74\" x2=\"182\" y2=\"74\" class=\"k\"/><line x1=\"127\" y1=\"74\" x2=\"121\" y2=\"81\" class=\"m\"/><line x1=\"136\" y1=\"74\" x2=\"130\" y2=\"81\" class=\"m\"/><line x1=\"145\" y1=\"74\" x2=\"139\" y2=\"81\" class=\"m\"/><line x1=\"154\" y1=\"74\" x2=\"148\" y2=\"81\" class=\"m\"/><line x1=\"163\" y1=\"74\" x2=\"157\" y2=\"81\" class=\"m\"/><line x1=\"172\" y1=\"74\" x2=\"166\" y2=\"81\" class=\"m\"/><line x1=\"181\" y1=\"74\" x2=\"175\" y2=\"81\" class=\"m\"/><rect x=\"128\" y=\"44\" width=\"44\" height=\"30\" class=\"m d\"/><polygon points=\"128,74 138,44 182,44 172,74\" class=\"fs\"/><polygon points=\"128,74 138,44 182,44 172,74\" class=\"k\"/><line x1=\"146\" y1=\"34\" x2=\"178\" y2=\"34\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"tn\">shape</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"to\">shear G</text><rect x=\"233\" y=\"42\" width=\"34\" height=\"34\" class=\"fs\"/><rect x=\"233\" y=\"42\" width=\"34\" height=\"34\" class=\"k\"/><line x1=\"250\" y1=\"18\" x2=\"250\" y2=\"37\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"250\" y1=\"100\" x2=\"250\" y2=\"81\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"210\" y1=\"59\" x2=\"228\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"290\" y1=\"59\" x2=\"272\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"250\" y=\"112\" text-anchor=\"middle\" class=\"tn\">volume</text><text x=\"250\" y=\"128\" text-anchor=\"middle\" class=\"to\">bulk B</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"tn\">modulus = stress ÷ strain</text></svg>",
    "cap": "First decide what the force changes: length, shape or volume"
  },
  "critical": [
    {
      "type": "why",
      "q": "Rubber stretches far more easily than steel. Why, then, does a physicist say that steel is more elastic than rubber?",
      "hint": "In physics, how is elasticity measured: by how far a body stretches, or by how much stress is needed to produce a given strain?",
      "answer": "Elasticity is measured by the modulus, stress $\\div$ strain: the restoring stress a material sets up for each unit of strain. For the same strain, steel sets up a far larger restoring stress than rubber. Steel's Young's modulus is about $2 \\times 10^{11}$ Pa, while rubber's is thousands of times smaller. So steel is more elastic; rubber stretches more precisely because its modulus is so small.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"20\" x2=\"30\" y2=\"130\" class=\"k\"/><line x1=\"30\" y1=\"23\" x2=\"23\" y2=\"29\" class=\"m\"/><line x1=\"30\" y1=\"32\" x2=\"23\" y2=\"38\" class=\"m\"/><line x1=\"30\" y1=\"41\" x2=\"23\" y2=\"47\" class=\"m\"/><line x1=\"30\" y1=\"50\" x2=\"23\" y2=\"56\" class=\"m\"/><line x1=\"30\" y1=\"59\" x2=\"23\" y2=\"65\" class=\"m\"/><line x1=\"30\" y1=\"68\" x2=\"23\" y2=\"74\" class=\"m\"/><line x1=\"30\" y1=\"77\" x2=\"23\" y2=\"83\" class=\"m\"/><line x1=\"30\" y1=\"86\" x2=\"23\" y2=\"92\" class=\"m\"/><line x1=\"30\" y1=\"95\" x2=\"23\" y2=\"101\" class=\"m\"/><line x1=\"30\" y1=\"104\" x2=\"23\" y2=\"110\" class=\"m\"/><line x1=\"30\" y1=\"113\" x2=\"23\" y2=\"119\" class=\"m\"/><line x1=\"30\" y1=\"122\" x2=\"23\" y2=\"128\" class=\"m\"/><rect x=\"30\" y=\"32\" width=\"150\" height=\"18\" class=\"fn\"/><rect x=\"30\" y=\"32\" width=\"150\" height=\"18\" class=\"k\"/><rect x=\"180\" y=\"32\" width=\"30\" height=\"18\" class=\"m d\"/><line x1=\"214\" y1=\"41\" x2=\"262\" y2=\"41\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"268\" y=\"45\" text-anchor=\"start\" class=\"to\">F?</text><text x=\"105\" y=\"26\" text-anchor=\"middle\" class=\"tn\">steel</text><rect x=\"30\" y=\"92\" width=\"150\" height=\"18\" class=\"fo\"/><rect x=\"30\" y=\"92\" width=\"150\" height=\"18\" class=\"k\"/><rect x=\"180\" y=\"92\" width=\"30\" height=\"18\" class=\"m d\"/><line x1=\"214\" y1=\"101\" x2=\"262\" y2=\"101\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"268\" y=\"105\" text-anchor=\"start\" class=\"to\">F?</text><text x=\"105\" y=\"86\" text-anchor=\"middle\" class=\"tn\">rubber</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"t\">Same strain: which needs the bigger force?</text></svg>",
      "cap": "The same fractional stretch for both bars"
    },
    {
      "type": "predict",
      "q": "Two wires are made of the same steel. Wire B is twice as long as wire A and has twice its diameter. The same load hangs from each. Predict which stretches more, and by what factor.",
      "hint": "Write $\\Delta L = \\dfrac{FL}{AY}$. Which quantities are the same for both wires? When the diameter doubles, what happens to the area?",
      "answer": "$F$ and $Y$ are the same, so $\\Delta L \\propto \\dfrac{L}{d^2}$. For B the length is 2 times and $d^2$ is 4 times, so $\\Delta L_B = \\dfrac{2}{4}\\Delta L_A = \\frac{1}{2}\\Delta L_A$. Wire A, the short thin one, stretches twice as much as wire B.",
      "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"40\" y1=\"14\" x2=\"260\" y2=\"14\" class=\"k\"/><line x1=\"43\" y1=\"14\" x2=\"49\" y2=\"7\" class=\"m\"/><line x1=\"52\" y1=\"14\" x2=\"58\" y2=\"7\" class=\"m\"/><line x1=\"61\" y1=\"14\" x2=\"67\" y2=\"7\" class=\"m\"/><line x1=\"70\" y1=\"14\" x2=\"76\" y2=\"7\" class=\"m\"/><line x1=\"79\" y1=\"14\" x2=\"85\" y2=\"7\" class=\"m\"/><line x1=\"88\" y1=\"14\" x2=\"94\" y2=\"7\" class=\"m\"/><line x1=\"97\" y1=\"14\" x2=\"103\" y2=\"7\" class=\"m\"/><line x1=\"106\" y1=\"14\" x2=\"112\" y2=\"7\" class=\"m\"/><line x1=\"115\" y1=\"14\" x2=\"121\" y2=\"7\" class=\"m\"/><line x1=\"124\" y1=\"14\" x2=\"130\" y2=\"7\" class=\"m\"/><line x1=\"133\" y1=\"14\" x2=\"139\" y2=\"7\" class=\"m\"/><line x1=\"142\" y1=\"14\" x2=\"148\" y2=\"7\" class=\"m\"/><line x1=\"151\" y1=\"14\" x2=\"157\" y2=\"7\" class=\"m\"/><line x1=\"160\" y1=\"14\" x2=\"166\" y2=\"7\" class=\"m\"/><line x1=\"169\" y1=\"14\" x2=\"175\" y2=\"7\" class=\"m\"/><line x1=\"178\" y1=\"14\" x2=\"184\" y2=\"7\" class=\"m\"/><line x1=\"187\" y1=\"14\" x2=\"193\" y2=\"7\" class=\"m\"/><line x1=\"196\" y1=\"14\" x2=\"202\" y2=\"7\" class=\"m\"/><line x1=\"205\" y1=\"14\" x2=\"211\" y2=\"7\" class=\"m\"/><line x1=\"214\" y1=\"14\" x2=\"220\" y2=\"7\" class=\"m\"/><line x1=\"223\" y1=\"14\" x2=\"229\" y2=\"7\" class=\"m\"/><line x1=\"232\" y1=\"14\" x2=\"238\" y2=\"7\" class=\"m\"/><line x1=\"241\" y1=\"14\" x2=\"247\" y2=\"7\" class=\"m\"/><line x1=\"250\" y1=\"14\" x2=\"256\" y2=\"7\" class=\"m\"/><line x1=\"259\" y1=\"14\" x2=\"265\" y2=\"7\" class=\"m\"/><line x1=\"95\" y1=\"14\" x2=\"95\" y2=\"69\" class=\"k\"/><rect x=\"78\" y=\"69\" width=\"34\" height=\"26\" rx=\"3\" class=\"fs\"/><rect x=\"78\" y=\"69\" width=\"34\" height=\"26\" rx=\"3\" class=\"k\"/><text x=\"95\" y=\"86.5\" text-anchor=\"middle\" class=\"t\">M</text><text x=\"103\" y=\"45\" text-anchor=\"start\" class=\"tn\">A</text><text x=\"95\" y=\"117\" text-anchor=\"middle\" class=\"ts\">length L</text><text x=\"95\" y=\"132\" text-anchor=\"middle\" class=\"ts\">diameter d</text><line x1=\"205\" y1=\"14\" x2=\"205\" y2=\"124\" class=\"k w4\"/><rect x=\"188\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"fs\"/><rect x=\"188\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"k\"/><text x=\"205\" y=\"141.5\" text-anchor=\"middle\" class=\"t\">M</text><text x=\"215\" y=\"60\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"205\" y=\"168\" text-anchor=\"middle\" class=\"ts\">length 2L</text><text x=\"205\" y=\"183\" text-anchor=\"middle\" class=\"ts\">diameter 2d</text></svg>",
      "cap": "Same steel, same load: which wire stretches more?"
    },
    {
      "type": "whatif",
      "q": "A loaded wire is cut into two equal halves and the same load is hung from one half. What happens to (a) its Young's modulus and (b) its extension?",
      "hint": "Is $Y$ a property of the material or of this particular piece? In $\\Delta L = \\dfrac{FL}{AY}$, which quantity has changed?",
      "answer": "(a) Young's modulus does not change: it belongs to the material, not to the size or shape of the piece. (b) The extension halves, because $\\Delta L \\propto L$ when $F$, $A$ and $Y$ stay the same. Seen as a spring, the half wire has twice the force constant $YA/L$.",
      "fig": "<svg viewBox=\"0 0 300 180\"><line x1=\"40\" y1=\"14\" x2=\"130\" y2=\"14\" class=\"k\"/><line x1=\"43\" y1=\"14\" x2=\"49\" y2=\"7\" class=\"m\"/><line x1=\"52\" y1=\"14\" x2=\"58\" y2=\"7\" class=\"m\"/><line x1=\"61\" y1=\"14\" x2=\"67\" y2=\"7\" class=\"m\"/><line x1=\"70\" y1=\"14\" x2=\"76\" y2=\"7\" class=\"m\"/><line x1=\"79\" y1=\"14\" x2=\"85\" y2=\"7\" class=\"m\"/><line x1=\"88\" y1=\"14\" x2=\"94\" y2=\"7\" class=\"m\"/><line x1=\"97\" y1=\"14\" x2=\"103\" y2=\"7\" class=\"m\"/><line x1=\"106\" y1=\"14\" x2=\"112\" y2=\"7\" class=\"m\"/><line x1=\"115\" y1=\"14\" x2=\"121\" y2=\"7\" class=\"m\"/><line x1=\"124\" y1=\"14\" x2=\"130\" y2=\"7\" class=\"m\"/><line x1=\"85\" y1=\"14\" x2=\"85\" y2=\"124\" class=\"k\"/><rect x=\"68\" y=\"124\" width=\"34\" height=\"24\" rx=\"3\" class=\"fs\"/><rect x=\"68\" y=\"124\" width=\"34\" height=\"24\" rx=\"3\" class=\"k\"/><text x=\"85\" y=\"140.5\" text-anchor=\"middle\" class=\"t\">M</text><path d=\"M60 14V124 M56 14h8 M56 124h8\" class=\"k1\"/><text x=\"54\" y=\"74\" text-anchor=\"end\" class=\"tn\">L</text><text x=\"85\" y=\"168\" text-anchor=\"middle\" class=\"ts\">whole wire</text><line x1=\"170\" y1=\"14\" x2=\"260\" y2=\"14\" class=\"k\"/><line x1=\"173\" y1=\"14\" x2=\"179\" y2=\"7\" class=\"m\"/><line x1=\"182\" y1=\"14\" x2=\"188\" y2=\"7\" class=\"m\"/><line x1=\"191\" y1=\"14\" x2=\"197\" y2=\"7\" class=\"m\"/><line x1=\"200\" y1=\"14\" x2=\"206\" y2=\"7\" class=\"m\"/><line x1=\"209\" y1=\"14\" x2=\"215\" y2=\"7\" class=\"m\"/><line x1=\"218\" y1=\"14\" x2=\"224\" y2=\"7\" class=\"m\"/><line x1=\"227\" y1=\"14\" x2=\"233\" y2=\"7\" class=\"m\"/><line x1=\"236\" y1=\"14\" x2=\"242\" y2=\"7\" class=\"m\"/><line x1=\"245\" y1=\"14\" x2=\"251\" y2=\"7\" class=\"m\"/><line x1=\"254\" y1=\"14\" x2=\"260\" y2=\"7\" class=\"m\"/><line x1=\"215\" y1=\"14\" x2=\"215\" y2=\"69\" class=\"k\"/><rect x=\"198\" y=\"69\" width=\"34\" height=\"24\" rx=\"3\" class=\"fs\"/><rect x=\"198\" y=\"69\" width=\"34\" height=\"24\" rx=\"3\" class=\"k\"/><text x=\"215\" y=\"85.5\" text-anchor=\"middle\" class=\"t\">M</text><path d=\"M190 14V69 M186 14h8 M186 69h8\" class=\"k1\"/><text x=\"184\" y=\"46\" text-anchor=\"end\" class=\"tn\">L/2</text><text x=\"215\" y=\"168\" text-anchor=\"middle\" class=\"ts\">one half</text><text x=\"250\" y=\"112\" text-anchor=\"middle\" class=\"to\">Y? ΔL?</text></svg>",
      "cap": "Same load on the whole wire and on one half"
    },
    {
      "type": "flaw",
      "q": "A student writes: “Stress is measured in N/m², just like pressure, so stress is simply the pressure on the body.” Where is the flaw?",
      "hint": "Which way does a pressure always push on a surface? Can a stress pull, or act along a surface?",
      "answer": "Pressure always pushes at right angles on a surface. Stress is the restoring force per unit area set up inside a body, and it can be a pull (tensile), a push (compressive) or act along a surface (shearing). They share a unit but are different quantities. Only the hydraulic stress on a body squeezed equally from all sides is equal to a pressure.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"36\" y=\"44\" width=\"30\" height=\"30\" class=\"fs\"/><rect x=\"36\" y=\"44\" width=\"30\" height=\"30\" class=\"k\"/><line x1=\"51\" y1=\"20\" x2=\"51\" y2=\"39\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"51\" y1=\"98\" x2=\"51\" y2=\"79\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"12\" y1=\"59\" x2=\"31\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"90\" y1=\"59\" x2=\"71\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"51\" y=\"120\" text-anchor=\"middle\" class=\"tn\">pressure:</text><text x=\"51\" y=\"136\" text-anchor=\"middle\" class=\"ts\">pushes, normal</text><rect x=\"128\" y=\"48\" width=\"44\" height=\"22\" class=\"fs\"/><rect x=\"128\" y=\"48\" width=\"44\" height=\"22\" class=\"k\"/><line x1=\"172\" y1=\"59\" x2=\"196\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"128\" y1=\"59\" x2=\"104\" y2=\"59\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"tn\">tensile:</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"ts\">pulls</text><line x1=\"222\" y1=\"74\" x2=\"286\" y2=\"74\" class=\"k\"/><line x1=\"231\" y1=\"74\" x2=\"225\" y2=\"81\" class=\"m\"/><line x1=\"240\" y1=\"74\" x2=\"234\" y2=\"81\" class=\"m\"/><line x1=\"249\" y1=\"74\" x2=\"243\" y2=\"81\" class=\"m\"/><line x1=\"258\" y1=\"74\" x2=\"252\" y2=\"81\" class=\"m\"/><line x1=\"267\" y1=\"74\" x2=\"261\" y2=\"81\" class=\"m\"/><line x1=\"276\" y1=\"74\" x2=\"270\" y2=\"81\" class=\"m\"/><line x1=\"285\" y1=\"74\" x2=\"279\" y2=\"81\" class=\"m\"/><rect x=\"232\" y=\"46\" width=\"44\" height=\"28\" class=\"fs\"/><rect x=\"232\" y=\"46\" width=\"44\" height=\"28\" class=\"k\"/><line x1=\"240\" y1=\"38\" x2=\"274\" y2=\"38\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"254\" y=\"120\" text-anchor=\"middle\" class=\"tn\">shearing:</text><text x=\"254\" y=\"136\" text-anchor=\"middle\" class=\"ts\">along the face</text></svg>",
      "cap": "Stress can push, pull, or act along a face"
    },
    {
      "type": "compare",
      "q": "Compare the stress-strain curve of a ductile metal such as copper with that of a brittle material such as cast iron or glass. What is the same and what is different?",
      "hint": "Look at the start of each curve, then at what happens after the elastic limit. How far apart are the point of greatest stress and the point where it breaks?",
      "answer": "Both start with a straight part where stress is proportional to strain, and the slope of that part is Young's modulus. The difference comes after the elastic limit. Copper has a long plastic region: the ultimate strength point and the fracture point are far apart, so it can be drawn into wires. A brittle material breaks soon after the elastic limit, with these two points close together and almost no plastic region.",
      "fig": "<svg viewBox=\"0 0 300 195\"><line x1=\"40\" y1=\"165\" x2=\"285\" y2=\"165\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"165\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"285\" y=\"181\" text-anchor=\"end\" class=\"ts\">strain</text><text x=\"46\" y=\"19\" text-anchor=\"start\" class=\"ts\">stress</text><line x1=\"40\" y1=\"165\" x2=\"82\" y2=\"75\" class=\"a\"/><path d=\"M82 75 C88 64 96 60 108 58 C140 54 180 40 214 38 C236 37 252 44 262 56\" class=\"a\"/><line x1=\"160.3\" y1=\"47.3\" x2=\"105.3\" y2=\"165\" class=\"m d\"/><circle cx=\"82\" cy=\"75\" r=\"3.5\" class=\"dot\"/><text x=\"74\" y=\"78\" text-anchor=\"end\" class=\"tn\">A</text><circle cx=\"92.8\" cy=\"63.1\" r=\"3.5\" class=\"dot\"/><text x=\"88\" y=\"54\" text-anchor=\"end\" class=\"tn\">B</text><circle cx=\"214\" cy=\"38\" r=\"3.5\" class=\"dot\"/><text x=\"214\" y=\"28\" text-anchor=\"middle\" class=\"tn\">D</text><circle cx=\"262\" cy=\"56\" r=\"3.5\" class=\"dot\"/><text x=\"268\" y=\"56\" text-anchor=\"start\" class=\"tn\">E</text><text x=\"205\" y=\"72\" text-anchor=\"middle\" class=\"ts\">plastic region</text><text x=\"72\" y=\"182\" text-anchor=\"middle\" class=\"ts\">permanent set</text><text x=\"166\" y=\"116\" text-anchor=\"start\" class=\"to\">OA: slope = Y</text><text x=\"166\" y=\"130\" text-anchor=\"start\" class=\"ts\">A proportional limit</text><text x=\"166\" y=\"144\" text-anchor=\"start\" class=\"ts\">B yield, D ultimate</text><text x=\"166\" y=\"158\" text-anchor=\"start\" class=\"ts\">E fracture</text></svg>",
      "cap": "Landmarks on the curve of a metal wire"
    },
    {
      "type": "real",
      "q": "Why are the steel girders of bridges and tall buildings made with an I-shaped cross-section rather than as solid rectangles?",
      "hint": "For a beam loaded in the middle, does the sag depend more on its breadth or on its depth? When a beam bends, which layers are stretched or squeezed the most: the top and bottom, or the middle?",
      "answer": "The sag of a beam is $\\delta = \\dfrac{Wl^3}{4bd^3Y}$, so it falls as the cube of the depth $d$ but only as the first power of the breadth $b$. A deep beam is therefore stiff, but a very deep, thin one can buckle sideways. When a beam bends, its top and bottom layers carry the largest stress and the middle carries little. The I-section is deep, puts wide flanges where the stress is largest and keeps only a thin web in the middle, so it is stiff and strong for little material and weight.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"20\" y=\"50\" width=\"180\" height=\"16\" class=\"fs\"/><rect x=\"20\" y=\"50\" width=\"180\" height=\"16\" class=\"k\"/><polygon points=\"20,66 12,84 28,84\" class=\"fn\"/><polygon points=\"20,66 12,84 28,84\" class=\"k1\"/><polygon points=\"200,66 192,84 208,84\" class=\"fn\"/><polygon points=\"200,66 192,84 208,84\" class=\"k1\"/><line x1=\"110\" y1=\"14\" x2=\"110\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"118\" y=\"22\" text-anchor=\"start\" class=\"to\">W</text><path d=\"M20 70 Q110 98 200 70\" class=\"m d\"/><text x=\"110\" y=\"108\" text-anchor=\"middle\" class=\"ts\">sag δ</text><path d=\"M20 126H200 M20 122v8 M200 122v8\" class=\"k1\"/><text x=\"110\" y=\"144\" text-anchor=\"middle\" class=\"tn\">length l</text><rect x=\"232\" y=\"40\" width=\"50\" height=\"12\" class=\"fs\"/><rect x=\"232\" y=\"40\" width=\"50\" height=\"12\" class=\"k\"/><rect x=\"252\" y=\"52\" width=\"10\" height=\"50\" class=\"fs\"/><rect x=\"252\" y=\"52\" width=\"10\" height=\"50\" class=\"k\"/><rect x=\"232\" y=\"102\" width=\"50\" height=\"12\" class=\"fs\"/><rect x=\"232\" y=\"102\" width=\"50\" height=\"12\" class=\"k\"/><path d=\"M292 40V114 M288 40h8 M288 114h8\" class=\"k1\"/><text x=\"270\" y=\"132\" text-anchor=\"middle\" class=\"ts\">depth d</text><text x=\"257\" y=\"30\" text-anchor=\"middle\" class=\"ts\">flange</text><text x=\"257\" y=\"160\" text-anchor=\"middle\" class=\"ts\">cross-section</text></svg>",
      "cap": "A beam loaded at the middle sags; the girder is I-shaped"
    },
    {
      "type": "predict",
      "q": "A load of mass $M$ is hooked onto the end of a wire and let go. It bobs up and down and finally comes to rest with the wire stretched by $\\Delta L$. The load has lost gravitational energy $Mg\\,\\Delta L$. Predict how much of this is stored in the wire.",
      "hint": "As the wire stretches, does its pull stay equal to $Mg$, or does it grow from zero? What is the average force over the stretch?",
      "answer": "Only half, $\\frac{1}{2} Mg\\,\\Delta L$. The wire's pull grows steadily from 0 to $Mg$ as it stretches, so the work stored is the average force $\\frac{1}{2} Mg$ times $\\Delta L$, the area of the triangle under the force-extension graph. The other half first appears as kinetic energy of the bobbing load and is turned into heat as the oscillations die away.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"60\" y1=\"14\" x2=\"160\" y2=\"14\" class=\"k\"/><line x1=\"63\" y1=\"14\" x2=\"69\" y2=\"7\" class=\"m\"/><line x1=\"72\" y1=\"14\" x2=\"78\" y2=\"7\" class=\"m\"/><line x1=\"81\" y1=\"14\" x2=\"87\" y2=\"7\" class=\"m\"/><line x1=\"90\" y1=\"14\" x2=\"96\" y2=\"7\" class=\"m\"/><line x1=\"99\" y1=\"14\" x2=\"105\" y2=\"7\" class=\"m\"/><line x1=\"108\" y1=\"14\" x2=\"114\" y2=\"7\" class=\"m\"/><line x1=\"117\" y1=\"14\" x2=\"123\" y2=\"7\" class=\"m\"/><line x1=\"126\" y1=\"14\" x2=\"132\" y2=\"7\" class=\"m\"/><line x1=\"135\" y1=\"14\" x2=\"141\" y2=\"7\" class=\"m\"/><line x1=\"144\" y1=\"14\" x2=\"150\" y2=\"7\" class=\"m\"/><line x1=\"153\" y1=\"14\" x2=\"159\" y2=\"7\" class=\"m\"/><line x1=\"110\" y1=\"14\" x2=\"110\" y2=\"108\" class=\"k\"/><rect x=\"92\" y=\"76\" width=\"36\" height=\"24\" class=\"m d\"/><rect x=\"92\" y=\"108\" width=\"36\" height=\"26\" rx=\"3\" class=\"fs\"/><rect x=\"92\" y=\"108\" width=\"36\" height=\"26\" rx=\"3\" class=\"k\"/><text x=\"110\" y=\"125.5\" text-anchor=\"middle\" class=\"t\">M</text><path d=\"M150 88V120 M146 88h8 M146 120h8\" class=\"k1\"/><text x=\"158\" y=\"108\" text-anchor=\"start\" class=\"tn\">ΔL</text><text x=\"60\" y=\"92\" text-anchor=\"end\" class=\"ts\">start</text><text x=\"60\" y=\"124\" text-anchor=\"end\" class=\"ts\">at rest</text><text x=\"238\" y=\"60\" text-anchor=\"middle\" class=\"t\">load loses</text><text x=\"238\" y=\"78\" text-anchor=\"middle\" class=\"to\">Mg ΔL</text><text x=\"238\" y=\"108\" text-anchor=\"middle\" class=\"t\">wire stores</text><text x=\"238\" y=\"126\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Stored energy: all of it, or part?</text></svg>",
      "cap": "The load bobs, then settles a distance ΔL lower"
    },
    {
      "type": "why",
      "q": "Water has a bulk modulus of about $2.2 \\times 10^{9}$ Pa, yet it has no shear modulus at all. Why?",
      "hint": "Try to give some water a new shape with a small sideways force. Does it push back towards its old shape, or does it just keep flowing?",
      "answer": "A shear modulus needs a restoring stress when the shape is changed. A liquid flows under any shearing stress, however small, and never pushes back towards its old shape, so it has no shear modulus. When it is squeezed from all sides, though, its volume falls a little and it does push back, so it has a bulk modulus. This is why a fluid has only one modulus, the bulk modulus."
    }
  ],
  "worked": [
    {
      "title": "Two wires, two loads",
      "level": "Board 3 marks · JEE Main",
      "q": "A steel wire of length 2.0 m hangs from a ceiling and holds block A of mass 5.0 kg. A brass wire of length 1.0 m hangs from A and holds block B of mass 3.0 kg. Both wires have diameter 1.0 mm. Taking $Y_{steel} = 2.0 \\times 10^{11}$ Pa, $Y_{brass} = 0.91 \\times 10^{11}$ Pa and $g = 9.8$ m/s², find how far block B moves down when the loads are hung.",
      "hard": "The upper wire carries more than the block tied to it, and B moves by more than its own wire stretches. Students who give each wire only its own block, or forget that A's drop carries B down, get both wrong.",
      "steps": [
        {
          "move": "Read",
          "think": "Two wires in a chain. B moves down because the brass wire stretches and also because block A, which holds the brass wire, moves down when the steel wire stretches.",
          "write": "Drop of B $= \\Delta L_{steel} + \\Delta L_{brass}$"
        },
        {
          "move": "Picture",
          "think": "Let me cut the steel wire just below the ceiling. Everything below the cut is A, the brass wire and B, so the steel wire holds both blocks. Cut the brass wire: below it is only B.",
          "write": "$T_{steel} = (5.0 + 3.0) \\times 9.8 = 78.4$ N, $T_{brass} = 3.0 \\times 9.8 = 29.4$ N",
          "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"80\" y1=\"20\" x2=\"80\" y2=\"70\" class=\"k\"/><line x1=\"55\" y1=\"30\" x2=\"105\" y2=\"30\" class=\"m d\"/><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"6\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"88\" y=\"14\" text-anchor=\"start\" class=\"to\">78.4 N</text><rect x=\"62\" y=\"70\" width=\"36\" height=\"22\" rx=\"3\" class=\"fs\"/><rect x=\"62\" y=\"70\" width=\"36\" height=\"22\" rx=\"3\" class=\"k\"/><text x=\"80\" y=\"85.5\" text-anchor=\"middle\" class=\"t\">A</text><line x1=\"80\" y1=\"92\" x2=\"80\" y2=\"125\" class=\"k1 w3\"/><rect x=\"66\" y=\"125\" width=\"28\" height=\"20\" rx=\"3\" class=\"fs\"/><rect x=\"66\" y=\"125\" width=\"28\" height=\"20\" rx=\"3\" class=\"k\"/><text x=\"80\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">B</text><text x=\"80\" y=\"166\" text-anchor=\"middle\" class=\"ts\">steel holds A and B</text><line x1=\"220\" y1=\"90\" x2=\"220\" y2=\"125\" class=\"k1 w3\"/><line x1=\"195\" y1=\"90\" x2=\"245\" y2=\"90\" class=\"m d\"/><line x1=\"220\" y1=\"90\" x2=\"220\" y2=\"66\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"228\" y=\"74\" text-anchor=\"start\" class=\"to\">29.4 N</text><rect x=\"206\" y=\"125\" width=\"28\" height=\"20\" rx=\"3\" class=\"fs\"/><rect x=\"206\" y=\"125\" width=\"28\" height=\"20\" rx=\"3\" class=\"k\"/><text x=\"220\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">B</text><text x=\"220\" y=\"166\" text-anchor=\"middle\" class=\"ts\">brass holds B only</text><text x=\"150\" y=\"184\" text-anchor=\"middle\" class=\"tn\">Tension = weight of all below the cut</text></svg>",
          "cap": "Cut each wire and see what hangs below the cut"
        },
        {
          "move": "Recall",
          "think": "Extension of a wire: $\\Delta L = \\dfrac{TL}{AY}$. Both wires have the same area, from the radius 0.5 mm, not the diameter.",
          "write": "$A = \\pi (0.5 \\times 10^{-3})^2 = 7.85 \\times 10^{-7}$ m²"
        },
        {
          "move": "Do",
          "think": "Steel first, then brass. I keep everything in metres and newtons.",
          "write": "$\\Delta L_{steel} = \\dfrac{78.4 \\times 2.0}{7.85 \\times 10^{-7} \\times 2.0 \\times 10^{11}} = 1.0 \\times 10^{-3}$ m; $\\Delta L_{brass} = \\dfrac{29.4 \\times 1.0}{7.85 \\times 10^{-7} \\times 0.91 \\times 10^{11}} = 4.1 \\times 10^{-4}$ m"
        },
        {
          "move": "Do",
          "think": "Block A goes down by the steel stretch only. Block B goes down by both stretches added.",
          "write": "Drop of B $= 1.00 + 0.41 = 1.41$ mm",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"30\" y=\"44\" width=\"160\" height=\"22\" class=\"fo\"/><rect x=\"30\" y=\"44\" width=\"160\" height=\"22\" class=\"a\"/><rect x=\"190\" y=\"44\" width=\"66\" height=\"22\" class=\"fg\"/><rect x=\"190\" y=\"44\" width=\"66\" height=\"22\" class=\"g\"/><text x=\"110\" y=\"59\" text-anchor=\"middle\" class=\"to\">steel 1.00 mm</text><text x=\"223\" y=\"59\" text-anchor=\"middle\" class=\"tg\">0.41 mm</text><text x=\"223\" y=\"30\" text-anchor=\"middle\" class=\"tg\">brass</text><path d=\"M30 30H190 M30 26v8 M190 26v8\" class=\"a\"/><text x=\"110\" y=\"20\" text-anchor=\"middle\" class=\"to\">A drops 1.00 mm</text><path d=\"M30 82H256 M30 78v8 M256 78v8\" class=\"g\"/><text x=\"143\" y=\"102\" text-anchor=\"middle\" class=\"tg\">B drops 1.00 + 0.41 = 1.41 mm</text></svg>",
          "cap": "A drops by the steel stretch; B by both stretches"
        },
        {
          "move": "Check",
          "think": "Is Hooke's law safe? Stress in steel $= 78.4/7.85 \\times 10^{-7} = 1.0 \\times 10^{8}$ Pa, below its yield strength of about $2.5 \\times 10^{8}$ Pa. The strains are about $5 \\times 10^{-4}$, small as expected for metals. Sizes of about a millimetre are sensible.",
          "write": "Stress below the yield strength, strain about 0.05% ✓"
        }
      ],
      "answer": "Block B moves down by about 1.4 mm: 1.0 mm from the stretch of the steel wire (which carries 78.4 N) and 0.41 mm from the stretch of the brass wire (which carries 29.4 N).",
      "carry": "Before using $\\Delta L = \\dfrac{FL}{AY}$, cut each wire and ask what hangs below the cut. Wires in a chain carry different tensions, and their extensions add.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"70\" y1=\"12\" x2=\"170\" y2=\"12\" class=\"k\"/><line x1=\"73\" y1=\"12\" x2=\"79\" y2=\"5\" class=\"m\"/><line x1=\"82\" y1=\"12\" x2=\"88\" y2=\"5\" class=\"m\"/><line x1=\"91\" y1=\"12\" x2=\"97\" y2=\"5\" class=\"m\"/><line x1=\"100\" y1=\"12\" x2=\"106\" y2=\"5\" class=\"m\"/><line x1=\"109\" y1=\"12\" x2=\"115\" y2=\"5\" class=\"m\"/><line x1=\"118\" y1=\"12\" x2=\"124\" y2=\"5\" class=\"m\"/><line x1=\"127\" y1=\"12\" x2=\"133\" y2=\"5\" class=\"m\"/><line x1=\"136\" y1=\"12\" x2=\"142\" y2=\"5\" class=\"m\"/><line x1=\"145\" y1=\"12\" x2=\"151\" y2=\"5\" class=\"m\"/><line x1=\"154\" y1=\"12\" x2=\"160\" y2=\"5\" class=\"m\"/><line x1=\"163\" y1=\"12\" x2=\"169\" y2=\"5\" class=\"m\"/><line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"80\" class=\"k\"/><rect x=\"100\" y=\"80\" width=\"40\" height=\"26\" rx=\"3\" class=\"fs\"/><rect x=\"100\" y=\"80\" width=\"40\" height=\"26\" rx=\"3\" class=\"k\"/><text x=\"120\" y=\"97.5\" text-anchor=\"middle\" class=\"t\">A</text><line x1=\"120\" y1=\"106\" x2=\"120\" y2=\"150\" class=\"k1 w3\"/><rect x=\"104\" y=\"150\" width=\"32\" height=\"22\" rx=\"3\" class=\"fs\"/><rect x=\"104\" y=\"150\" width=\"32\" height=\"22\" rx=\"3\" class=\"k\"/><text x=\"120\" y=\"165.5\" text-anchor=\"middle\" class=\"t\">B</text><text x=\"128\" y=\"48\" text-anchor=\"start\" class=\"tn\">steel, 2.0 m</text><text x=\"128\" y=\"132\" text-anchor=\"start\" class=\"tn\">brass, 1.0 m</text><text x=\"146\" y=\"97\" text-anchor=\"start\" class=\"t\">5.0 kg</text><text x=\"142\" y=\"165\" text-anchor=\"start\" class=\"t\">3.0 kg</text><text x=\"150\" y=\"194\" text-anchor=\"middle\" class=\"ts\">Both wires: diameter 1.0 mm</text></svg>",
      "cap": "Steel wire above, brass wire below, two blocks"
    },
    {
      "title": "Energy stored in a stretched wire",
      "level": "Board 3 marks (derivation)",
      "q": "A wire of length $L$, area of cross-section $A$ and Young's modulus $Y$ is stretched by $l$ within its elastic limit. Show that the elastic potential energy stored is $U = \\frac{1}{2} \\times \\text{stress} \\times \\text{strain} \\times \\text{volume}$.",
      "hard": "The force is not constant: it grows as the wire stretches, so work $=$ force $\\times$ distance cannot be used directly. Students also lose the factor $\\frac{1}{2}$.",
      "steps": [
        {
          "move": "Recall",
          "think": "From Young's modulus, the force needed to hold the wire at an extension $x$ is proportional to $x$. So the wire behaves like a spring.",
          "write": "$F = \\dfrac{YA}{L}\\,x$"
        },
        {
          "move": "Picture",
          "think": "If I plot this force against the extension, I get a straight line from the origin to $\\left(l, \\dfrac{YAl}{L}\\right)$. The work done in stretching is the area under this line.",
          "write": "Work $=$ area of a triangle of base $l$ and height $F_{max} = \\dfrac{YAl}{L}$",
          "fig": "<svg viewBox=\"0 0 300 180\"><polygon points=\"50,150 220,150 220,42\" class=\"fo\"/><line x1=\"50\" y1=\"150\" x2=\"285\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"150\" x2=\"50\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"285\" y=\"166\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"56\" y=\"16\" text-anchor=\"start\" class=\"ts\">F</text><line x1=\"50\" y1=\"150\" x2=\"220\" y2=\"42\" class=\"a\"/><line x1=\"220\" y1=\"42\" x2=\"220\" y2=\"150\" class=\"m d\"/><line x1=\"220\" y1=\"42\" x2=\"50\" y2=\"42\" class=\"m d\"/><text x=\"220\" y=\"166\" text-anchor=\"middle\" class=\"tn\">l</text><text x=\"46\" y=\"46\" text-anchor=\"end\" class=\"tn\">YAl/L</text><text x=\"172\" y=\"132\" text-anchor=\"middle\" class=\"tg\">area = work</text></svg>",
          "cap": "Work done = area under the force-extension line"
        },
        {
          "move": "Do",
          "think": "Area of the triangle is half base times height. The same result comes from adding up $F\\,dx$ from 0 to $l$.",
          "write": "$U = \\frac{1}{2}\\, l \\times \\dfrac{YAl}{L} = \\dfrac{YAl^2}{2L}$"
        },
        {
          "move": "Idea",
          "think": "The target has stress, strain and volume in it. Stress is $\\dfrac{Yl}{L}$, strain is $\\dfrac{l}{L}$, volume is $AL$. Let me split my answer into exactly those pieces.",
          "write": "$U = \\frac{1}{2} \\times \\dfrac{Yl}{L} \\times \\dfrac{l}{L} \\times AL$",
          "fig": "<svg viewBox=\"0 0 300 92\"><text x=\"14\" y=\"44\" text-anchor=\"middle\" class=\"tn\">½</text><text x=\"30\" y=\"44\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"38\" y=\"18\" width=\"70\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"73\" y=\"39\" text-anchor=\"middle\" class=\"tn\">Yl/L</text><text x=\"73\" y=\"55\" text-anchor=\"middle\" class=\"ts\">stress</text><text x=\"116\" y=\"44\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"124\" y=\"18\" width=\"62\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"155\" y=\"39\" text-anchor=\"middle\" class=\"tn\">l/L</text><text x=\"155\" y=\"55\" text-anchor=\"middle\" class=\"ts\">strain</text><text x=\"194\" y=\"44\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"202\" y=\"18\" width=\"70\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"237\" y=\"39\" text-anchor=\"middle\" class=\"tn\">AL</text><text x=\"237\" y=\"55\" text-anchor=\"middle\" class=\"ts\">volume</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"to\">U = YAl²/2L</text></svg>",
          "cap": "Split the answer into the three named pieces"
        },
        {
          "move": "Do",
          "think": "Name each factor.",
          "write": "$U = \\frac{1}{2} \\times \\text{stress} \\times \\text{strain} \\times \\text{volume}$, so energy per unit volume $u = \\frac{1}{2}\\,\\text{stress} \\times \\text{strain}$"
        },
        {
          "move": "Check",
          "think": "Units: stress in Pa $=$ J/m³, strain has no unit, so $u$ is in J/m³ and $U$ in J. Numbers: steel wire, $L = 2$ m, $A = 1$ mm², $l = 1$ mm. Then $F_{max} = 100$ N and $\\frac{1}{2} \\times 100 \\times 10^{-3} = 0.05$ J. The formula gives $\\frac{1}{2} \\times 10^{8} \\times 5 \\times 10^{-4} \\times 2 \\times 10^{-6} = 0.05$ J. They agree.",
          "write": "Both ways: 0.05 J ✓"
        }
      ],
      "answer": "$U = \\dfrac{YAl^2}{2L} = \\frac{1}{2} \\times \\text{stress} \\times \\text{strain} \\times \\text{volume}$, and the energy stored per unit volume is $\\frac{1}{2} \\times \\text{stress} \\times \\text{strain}$.",
      "carry": "When a force grows steadily from zero, the work is the area under the force graph: half of the final force times the distance. This half appears again and again: springs, wires, capacitors.",
      "fig": "<svg viewBox=\"0 0 300 120\"><line x1=\"24\" y1=\"20\" x2=\"24\" y2=\"90\" class=\"k\"/><line x1=\"24\" y1=\"23\" x2=\"17\" y2=\"29\" class=\"m\"/><line x1=\"24\" y1=\"32\" x2=\"17\" y2=\"38\" class=\"m\"/><line x1=\"24\" y1=\"41\" x2=\"17\" y2=\"47\" class=\"m\"/><line x1=\"24\" y1=\"50\" x2=\"17\" y2=\"56\" class=\"m\"/><line x1=\"24\" y1=\"59\" x2=\"17\" y2=\"65\" class=\"m\"/><line x1=\"24\" y1=\"68\" x2=\"17\" y2=\"74\" class=\"m\"/><line x1=\"24\" y1=\"77\" x2=\"17\" y2=\"83\" class=\"m\"/><line x1=\"24\" y1=\"86\" x2=\"17\" y2=\"92\" class=\"m\"/><rect x=\"24\" y=\"44\" width=\"180\" height=\"12\" class=\"fn\"/><rect x=\"24\" y=\"44\" width=\"180\" height=\"12\" class=\"k\"/><rect x=\"204\" y=\"44\" width=\"34\" height=\"12\" class=\"m d\"/><line x1=\"242\" y1=\"50\" x2=\"286\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"264\" y=\"40\" text-anchor=\"middle\" class=\"to\">F</text><text x=\"114\" y=\"36\" text-anchor=\"middle\" class=\"ts\">area A, modulus Y</text><path d=\"M24 74H204 M24 70v8 M204 70v8\" class=\"k1\"/><text x=\"114\" y=\"92\" text-anchor=\"middle\" class=\"tn\">L</text><path d=\"M204 74H238 M204 70v8 M238 70v8\" class=\"k1\"/><text x=\"221\" y=\"92\" text-anchor=\"middle\" class=\"tn\">l</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"ts\">The pull grows from 0 as the wire stretches</text></svg>",
      "cap": "A wire of length L stretched by l"
    },
    {
      "title": "A wire that hangs under its own weight",
      "level": "JEE Main · HOTS",
      "q": "A uniform steel wire of length 50 m hangs vertically from its top end in a deep shaft. Taking $\\rho = 7.8 \\times 10^{3}$ kg/m³, $Y = 2.0 \\times 10^{11}$ Pa and $g = 9.8$ m/s², find (a) how much it stretches under its own weight, and (b) the greatest length such a wire could have before it breaks, if its breaking stress is $4.0 \\times 10^{8}$ Pa.",
      "hard": "There is no load at the end, and the tension is different at every height, so $\\Delta L = \\dfrac{FL}{AY}$ with one value of $F$ does not apply directly. The area is not even given.",
      "steps": [
        {
          "move": "Picture",
          "think": "Cut the wire at a height $y$ above its lower end. The piece below the cut hangs from it, so the tension there is the weight of that piece. At the bottom end there is nothing below, at the top the whole wire hangs.",
          "write": "Tension at height $y$: $T = \\rho A y g$, from 0 at the bottom to $\\rho A L g$ at the top",
          "fig": "<svg viewBox=\"0 0 300 195\"><line x1=\"40\" y1=\"16\" x2=\"120\" y2=\"16\" class=\"k\"/><line x1=\"43\" y1=\"16\" x2=\"49\" y2=\"9\" class=\"m\"/><line x1=\"52\" y1=\"16\" x2=\"58\" y2=\"9\" class=\"m\"/><line x1=\"61\" y1=\"16\" x2=\"67\" y2=\"9\" class=\"m\"/><line x1=\"70\" y1=\"16\" x2=\"76\" y2=\"9\" class=\"m\"/><line x1=\"79\" y1=\"16\" x2=\"85\" y2=\"9\" class=\"m\"/><line x1=\"88\" y1=\"16\" x2=\"94\" y2=\"9\" class=\"m\"/><line x1=\"97\" y1=\"16\" x2=\"103\" y2=\"9\" class=\"m\"/><line x1=\"106\" y1=\"16\" x2=\"112\" y2=\"9\" class=\"m\"/><line x1=\"115\" y1=\"16\" x2=\"121\" y2=\"9\" class=\"m\"/><line x1=\"80\" y1=\"16\" x2=\"80\" y2=\"170\" class=\"k\"/><line x1=\"56\" y1=\"100\" x2=\"104\" y2=\"100\" class=\"m d\"/><line x1=\"80\" y1=\"100\" x2=\"80\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"88\" y=\"88\" text-anchor=\"start\" class=\"to\">T</text><path d=\"M30 100V170 M26 100h8 M26 170h8\" class=\"k1\"/><text x=\"24\" y=\"140\" text-anchor=\"end\" class=\"tn\">y</text><line x1=\"150\" y1=\"170\" x2=\"290\" y2=\"170\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"170\" x2=\"150\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"290\" y=\"186\" text-anchor=\"end\" class=\"ts\">T</text><text x=\"156\" y=\"16\" text-anchor=\"start\" class=\"ts\">height</text><line x1=\"150\" y1=\"170\" x2=\"260\" y2=\"20\" class=\"a\"/><line x1=\"205\" y1=\"95\" x2=\"150\" y2=\"95\" class=\"m d\"/><line x1=\"205\" y1=\"95\" x2=\"205\" y2=\"170\" class=\"m d\"/><text x=\"205\" y=\"186\" text-anchor=\"middle\" class=\"tn\">W/2</text><text x=\"248\" y=\"22\" text-anchor=\"end\" class=\"tn\">W</text><text x=\"162\" y=\"186\" text-anchor=\"middle\" class=\"tn\">0</text></svg>",
          "cap": "Tension grows steadily from 0 at the bottom to W at the top"
        },
        {
          "move": "Idea",
          "think": "The tension grows in a straight line from 0 to $W = \\rho A L g$. A straight-line rise means I can use the average, $W/2$, for the whole wire. Each small piece $dy$ stretches by $\\dfrac{T\\,dy}{AY}$, and adding them up gives the same thing.",
          "write": "Average tension $= \\dfrac{W}{2} = \\dfrac{\\rho A L g}{2}$"
        },
        {
          "move": "Do",
          "think": "Put the average tension in the usual formula. The area $A$ cancels, which is why it was not given.",
          "write": "$\\Delta L = \\dfrac{(\\rho A L g/2)\\,L}{AY} = \\dfrac{\\rho g L^2}{2Y} = \\dfrac{7.8 \\times 10^{3} \\times 9.8 \\times 50^2}{2 \\times 2.0 \\times 10^{11}} = 4.8 \\times 10^{-4}$ m"
        },
        {
          "move": "Reason",
          "think": "Where would it break? The stress is largest at the top, where the whole weight hangs: stress $= \\dfrac{\\rho A L g}{A} = \\rho g L$. Again the area cancels: a thicker wire is heavier in exactly the same proportion.",
          "write": "Breaks when $\\rho g L_{max} = 4.0 \\times 10^{8}$ Pa"
        },
        {
          "move": "Do",
          "think": "Solve for the length.",
          "write": "$L_{max} = \\dfrac{4.0 \\times 10^{8}}{7.8 \\times 10^{3} \\times 9.8} = 5.2 \\times 10^{3}$ m, about 5.2 km"
        },
        {
          "move": "Check",
          "think": "The stretch is half of what it would be if the whole weight hung at the bottom end, which matches the average-tension idea. Units: (kg/m³)(m/s²)(m²)/(Pa) $=$ m. And 0.48 mm for 50 m of steel is a tiny strain, about $10^{-5}$, as expected.",
          "write": "$\\Delta L = \\dfrac{\\rho g L^2}{2Y}$ has the unit of length ✓"
        }
      ],
      "answer": "(a) $\\Delta L = \\dfrac{\\rho g L^2}{2Y} \\approx 4.8 \\times 10^{-4}$ m, about 0.48 mm. (b) The top breaks when $\\rho g L$ reaches the breaking stress, so $L_{max} \\approx 5.2$ km, whatever the thickness of the wire.",
      "carry": "When a force changes steadily along a body, cut the body, find the force at the cut, and use the average if it changes in a straight line. Then look for quantities that cancel.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"100\" y1=\"12\" x2=\"200\" y2=\"12\" class=\"k\"/><line x1=\"103\" y1=\"12\" x2=\"109\" y2=\"5\" class=\"m\"/><line x1=\"112\" y1=\"12\" x2=\"118\" y2=\"5\" class=\"m\"/><line x1=\"121\" y1=\"12\" x2=\"127\" y2=\"5\" class=\"m\"/><line x1=\"130\" y1=\"12\" x2=\"136\" y2=\"5\" class=\"m\"/><line x1=\"139\" y1=\"12\" x2=\"145\" y2=\"5\" class=\"m\"/><line x1=\"148\" y1=\"12\" x2=\"154\" y2=\"5\" class=\"m\"/><line x1=\"157\" y1=\"12\" x2=\"163\" y2=\"5\" class=\"m\"/><line x1=\"166\" y1=\"12\" x2=\"172\" y2=\"5\" class=\"m\"/><line x1=\"175\" y1=\"12\" x2=\"181\" y2=\"5\" class=\"m\"/><line x1=\"184\" y1=\"12\" x2=\"190\" y2=\"5\" class=\"m\"/><line x1=\"193\" y1=\"12\" x2=\"199\" y2=\"5\" class=\"m\"/><rect x=\"96\" y=\"12\" width=\"156\" height=\"164\" class=\"m d\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"166\" class=\"k\"/><path d=\"M176 12V166 M172 12h8 M172 166h8\" class=\"k1\"/><text x=\"184\" y=\"92\" text-anchor=\"start\" class=\"tn\">L = 50 m</text><circle cx=\"150\" cy=\"166\" r=\"3\" class=\"dot\"/><text x=\"142\" y=\"166\" text-anchor=\"end\" class=\"ts\">free end</text><text x=\"150\" y=\"194\" text-anchor=\"middle\" class=\"ts\">ρ = 7.8 × 10³ kg/m³, Y = 2.0 × 10¹¹ Pa</text></svg>",
      "cap": "A 50 m steel wire hanging in a shaft, nothing on its end"
    }
  ],
  "stuck": [
    {
      "move": "Cut it and draw the forces",
      "how": "Imagine a cut through the wire or rod at the place you care about. Everything below the cut hangs from it, so the tension there is the weight of everything below.",
      "eg": "Two blocks on two wires in a chain: the upper wire holds both blocks, the lower wire holds only the bottom block.",
      "fig": "<svg viewBox=\"0 0 260 170\"><line x1=\"70\" y1=\"12\" x2=\"150\" y2=\"12\" class=\"k\"/><line x1=\"73\" y1=\"12\" x2=\"79\" y2=\"5\" class=\"m\"/><line x1=\"82\" y1=\"12\" x2=\"88\" y2=\"5\" class=\"m\"/><line x1=\"91\" y1=\"12\" x2=\"97\" y2=\"5\" class=\"m\"/><line x1=\"100\" y1=\"12\" x2=\"106\" y2=\"5\" class=\"m\"/><line x1=\"109\" y1=\"12\" x2=\"115\" y2=\"5\" class=\"m\"/><line x1=\"118\" y1=\"12\" x2=\"124\" y2=\"5\" class=\"m\"/><line x1=\"127\" y1=\"12\" x2=\"133\" y2=\"5\" class=\"m\"/><line x1=\"136\" y1=\"12\" x2=\"142\" y2=\"5\" class=\"m\"/><line x1=\"145\" y1=\"12\" x2=\"151\" y2=\"5\" class=\"m\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"64\" class=\"k\"/><line x1=\"86\" y1=\"32\" x2=\"134\" y2=\"32\" class=\"m d\"/><text x=\"140\" y=\"36\" text-anchor=\"start\" class=\"to\">holds A + B</text><rect x=\"92\" y=\"64\" width=\"36\" height=\"24\" rx=\"3\" class=\"fs\"/><rect x=\"92\" y=\"64\" width=\"36\" height=\"24\" rx=\"3\" class=\"k\"/><text x=\"110\" y=\"80.5\" text-anchor=\"middle\" class=\"t\">A</text><line x1=\"110\" y1=\"88\" x2=\"110\" y2=\"124\" class=\"k\"/><line x1=\"86\" y1=\"106\" x2=\"134\" y2=\"106\" class=\"m d\"/><text x=\"140\" y=\"110\" text-anchor=\"start\" class=\"to\">holds B</text><rect x=\"94\" y=\"124\" width=\"32\" height=\"22\" rx=\"3\" class=\"fs\"/><rect x=\"94\" y=\"124\" width=\"32\" height=\"22\" rx=\"3\" class=\"k\"/><text x=\"110\" y=\"139.5\" text-anchor=\"middle\" class=\"t\">B</text><text x=\"130\" y=\"164\" text-anchor=\"middle\" class=\"ts\">Cut, then ask what is below</text></svg>",
      "cap": "Each cut holds everything below it"
    },
    {
      "move": "Compare with ratios",
      "how": "When two wires or bodies are compared, write the formula for each and divide. Everything that is the same cancels, often including the unknown modulus.",
      "eg": "Same steel, same load: $\\dfrac{\\Delta L_1}{\\Delta L_2} = \\dfrac{L_1/r_1^2}{L_2/r_2^2}$, and $Y$ never needs to be known.",
      "fig": "<svg viewBox=\"0 0 260 150\"><text x=\"130\" y=\"28\" text-anchor=\"middle\" class=\"tn\">ΔL₁ / ΔL₂ = (L₁ / r₁²) ÷ (L₂ / r₂²)</text><line x1=\"40\" y1=\"48\" x2=\"220\" y2=\"48\" class=\"k\"/><line x1=\"43\" y1=\"48\" x2=\"49\" y2=\"41\" class=\"m\"/><line x1=\"52\" y1=\"48\" x2=\"58\" y2=\"41\" class=\"m\"/><line x1=\"61\" y1=\"48\" x2=\"67\" y2=\"41\" class=\"m\"/><line x1=\"70\" y1=\"48\" x2=\"76\" y2=\"41\" class=\"m\"/><line x1=\"79\" y1=\"48\" x2=\"85\" y2=\"41\" class=\"m\"/><line x1=\"88\" y1=\"48\" x2=\"94\" y2=\"41\" class=\"m\"/><line x1=\"97\" y1=\"48\" x2=\"103\" y2=\"41\" class=\"m\"/><line x1=\"106\" y1=\"48\" x2=\"112\" y2=\"41\" class=\"m\"/><line x1=\"115\" y1=\"48\" x2=\"121\" y2=\"41\" class=\"m\"/><line x1=\"124\" y1=\"48\" x2=\"130\" y2=\"41\" class=\"m\"/><line x1=\"133\" y1=\"48\" x2=\"139\" y2=\"41\" class=\"m\"/><line x1=\"142\" y1=\"48\" x2=\"148\" y2=\"41\" class=\"m\"/><line x1=\"151\" y1=\"48\" x2=\"157\" y2=\"41\" class=\"m\"/><line x1=\"160\" y1=\"48\" x2=\"166\" y2=\"41\" class=\"m\"/><line x1=\"169\" y1=\"48\" x2=\"175\" y2=\"41\" class=\"m\"/><line x1=\"178\" y1=\"48\" x2=\"184\" y2=\"41\" class=\"m\"/><line x1=\"187\" y1=\"48\" x2=\"193\" y2=\"41\" class=\"m\"/><line x1=\"196\" y1=\"48\" x2=\"202\" y2=\"41\" class=\"m\"/><line x1=\"205\" y1=\"48\" x2=\"211\" y2=\"41\" class=\"m\"/><line x1=\"214\" y1=\"48\" x2=\"220\" y2=\"41\" class=\"m\"/><line x1=\"85\" y1=\"48\" x2=\"85\" y2=\"108\" class=\"k\"/><rect x=\"73\" y=\"108\" width=\"24\" height=\"16\" rx=\"2\" class=\"fs\"/><rect x=\"73\" y=\"108\" width=\"24\" height=\"16\" rx=\"2\" class=\"k\"/><text x=\"85\" y=\"140\" text-anchor=\"middle\" class=\"ts\">wire 1</text><line x1=\"175\" y1=\"48\" x2=\"175\" y2=\"92\" class=\"k w4\"/><rect x=\"163\" y=\"92\" width=\"24\" height=\"16\" rx=\"2\" class=\"fs\"/><rect x=\"163\" y=\"92\" width=\"24\" height=\"16\" rx=\"2\" class=\"k\"/><text x=\"175\" y=\"140\" text-anchor=\"middle\" class=\"ts\">wire 2</text><text x=\"130\" y=\"80\" text-anchor=\"middle\" class=\"tg\">Y cancels</text></svg>",
      "cap": "Divide the two formulas and Y cancels"
    },
    {
      "move": "Check the units",
      "how": "Strain has no unit, so every modulus has the unit of stress, the pascal. Use this to test a formula you half remember.",
      "eg": "Energy per unit volume $\\frac{1}{2} Y \\varepsilon^2$: Pa $\\times$ (no unit) $=$ N/m² $=$ J/m³. The units agree, so the form is possible.",
      "fig": "<svg viewBox=\"0 0 260 100\"><text x=\"12\" y=\"40\" text-anchor=\"middle\" class=\"tn\">½</text><text x=\"26\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"34\" y=\"14\" width=\"50\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"59\" y=\"35\" text-anchor=\"middle\" class=\"tn\">Y</text><text x=\"59\" y=\"51\" text-anchor=\"middle\" class=\"ts\">Pa</text><text x=\"92\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"100\" y=\"14\" width=\"64\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"132\" y=\"35\" text-anchor=\"middle\" class=\"tn\">ε²</text><text x=\"132\" y=\"51\" text-anchor=\"middle\" class=\"ts\">no unit</text><text x=\"172\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"182\" y=\"14\" width=\"70\" height=\"48\" rx=\"8\" class=\"fg\"/><text x=\"217\" y=\"44\" text-anchor=\"middle\" class=\"tg\">J/m³</text><text x=\"130\" y=\"88\" text-anchor=\"middle\" class=\"tn\">Pa = N/m² = J/m³</text></svg>",
      "cap": "Strain has no unit, so the units come from Y"
    },
    {
      "move": "Look at the two ends",
      "how": "If a quantity changes along a body, find it at the two ends first. A steady change from one end to the other can then be replaced by its average.",
      "eg": "A wire hanging under its own weight: tension 0 at the bottom, the whole weight $W$ at the top, so the average is $W/2$.",
      "fig": "<svg viewBox=\"0 0 260 192\"><line x1=\"40\" y1=\"30\" x2=\"120\" y2=\"30\" class=\"k\"/><line x1=\"43\" y1=\"30\" x2=\"49\" y2=\"23\" class=\"m\"/><line x1=\"52\" y1=\"30\" x2=\"58\" y2=\"23\" class=\"m\"/><line x1=\"61\" y1=\"30\" x2=\"67\" y2=\"23\" class=\"m\"/><line x1=\"70\" y1=\"30\" x2=\"76\" y2=\"23\" class=\"m\"/><line x1=\"79\" y1=\"30\" x2=\"85\" y2=\"23\" class=\"m\"/><line x1=\"88\" y1=\"30\" x2=\"94\" y2=\"23\" class=\"m\"/><line x1=\"97\" y1=\"30\" x2=\"103\" y2=\"23\" class=\"m\"/><line x1=\"106\" y1=\"30\" x2=\"112\" y2=\"23\" class=\"m\"/><line x1=\"115\" y1=\"30\" x2=\"121\" y2=\"23\" class=\"m\"/><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"165\" class=\"k\"/><polygon points=\"130,30 230,30 130,165\" class=\"fo\"/><polygon points=\"130,30 230,30 130,165\" class=\"a\"/><text x=\"180\" y=\"20\" text-anchor=\"middle\" class=\"to\">T = W at the top</text><text x=\"146\" y=\"165\" text-anchor=\"start\" class=\"tn\">T = 0 here</text><line x1=\"130\" y1=\"97.5\" x2=\"180\" y2=\"97.5\" class=\"m d\"/><text x=\"188\" y=\"101\" text-anchor=\"start\" class=\"tg\">W/2</text><text x=\"130\" y=\"186\" text-anchor=\"middle\" class=\"tg\">Average tension = W/2</text></svg>",
      "cap": "Find the value at each end, then take the average"
    },
    {
      "move": "Borrow the spring pattern",
      "how": "A wire within its elastic limit is a spring with force constant $k = YA/L$. Everything you know about springs then carries over.",
      "eg": "Energy stored $= \\frac{1}{2} k x^2 = \\dfrac{YA\\,l^2}{2L}$, exactly the result of the derivation.",
      "fig": "<svg viewBox=\"0 0 260 120\"><line x1=\"20\" y1=\"22\" x2=\"20\" y2=\"62\" class=\"k\"/><line x1=\"20\" y1=\"25\" x2=\"13\" y2=\"31\" class=\"m\"/><line x1=\"20\" y1=\"34\" x2=\"13\" y2=\"40\" class=\"m\"/><line x1=\"20\" y1=\"43\" x2=\"13\" y2=\"49\" class=\"m\"/><line x1=\"20\" y1=\"52\" x2=\"13\" y2=\"58\" class=\"m\"/><line x1=\"20\" y1=\"61\" x2=\"13\" y2=\"67\" class=\"m\"/><rect x=\"20\" y=\"37\" width=\"90\" height=\"10\" class=\"fn\"/><rect x=\"20\" y=\"37\" width=\"90\" height=\"10\" class=\"k\"/><line x1=\"110\" y1=\"42\" x2=\"130\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"65\" y=\"30\" text-anchor=\"middle\" class=\"ts\">wire</text><text x=\"147\" y=\"47\" text-anchor=\"middle\" class=\"tn\">⇔</text><line x1=\"170\" y1=\"22\" x2=\"170\" y2=\"62\" class=\"k\"/><line x1=\"170\" y1=\"25\" x2=\"163\" y2=\"31\" class=\"m\"/><line x1=\"170\" y1=\"34\" x2=\"163\" y2=\"40\" class=\"m\"/><line x1=\"170\" y1=\"43\" x2=\"163\" y2=\"49\" class=\"m\"/><line x1=\"170\" y1=\"52\" x2=\"163\" y2=\"58\" class=\"m\"/><line x1=\"170\" y1=\"61\" x2=\"163\" y2=\"67\" class=\"m\"/><path d=\"M170 42h5.833333333333333l5.833333333333333 -8l5.833333333333333 8l5.833333333333333 -8l5.833333333333333 8l5.833333333333333 -8l5.833333333333333 8l5.833333333333333 -8l5.833333333333333 8l5.833333333333333 -8l5.833333333333333 8L240 42\" class=\"k\"/><text x=\"205\" y=\"26\" text-anchor=\"middle\" class=\"ts\">spring</text><text x=\"130\" y=\"86\" text-anchor=\"middle\" class=\"to\">k = YA/L</text><text x=\"130\" y=\"108\" text-anchor=\"middle\" class=\"tn\">U = ½ k l² = YAl²/2L</text></svg>",
      "cap": "Within the elastic limit a wire is a spring"
    },
    {
      "move": "Start from what must not fail",
      "how": "For a design question, write the safety condition first: the stress must stay below the yield or breaking stress. Then work backwards to the size.",
      "eg": "A rope must hold $10^4$ kg with yield strength $3 \\times 10^8$ Pa: $A \\ge \\dfrac{9.8 \\times 10^4}{3 \\times 10^8} = 3.3 \\times 10^{-4}$ m², so $r \\ge 1.02$ cm, about 1 cm.",
      "fig": "<svg viewBox=\"0 0 260 175\"><line x1=\"40\" y1=\"14\" x2=\"120\" y2=\"14\" class=\"k\"/><line x1=\"43\" y1=\"14\" x2=\"49\" y2=\"7\" class=\"m\"/><line x1=\"52\" y1=\"14\" x2=\"58\" y2=\"7\" class=\"m\"/><line x1=\"61\" y1=\"14\" x2=\"67\" y2=\"7\" class=\"m\"/><line x1=\"70\" y1=\"14\" x2=\"76\" y2=\"7\" class=\"m\"/><line x1=\"79\" y1=\"14\" x2=\"85\" y2=\"7\" class=\"m\"/><line x1=\"88\" y1=\"14\" x2=\"94\" y2=\"7\" class=\"m\"/><line x1=\"97\" y1=\"14\" x2=\"103\" y2=\"7\" class=\"m\"/><line x1=\"106\" y1=\"14\" x2=\"112\" y2=\"7\" class=\"m\"/><line x1=\"115\" y1=\"14\" x2=\"121\" y2=\"7\" class=\"m\"/><line x1=\"80\" y1=\"14\" x2=\"80\" y2=\"104\" class=\"k w5\"/><rect x=\"60\" y=\"104\" width=\"40\" height=\"30\" rx=\"3\" class=\"fs\"/><rect x=\"60\" y=\"104\" width=\"40\" height=\"30\" rx=\"3\" class=\"k\"/><text x=\"80\" y=\"124\" text-anchor=\"middle\" class=\"t\">W</text><circle cx=\"190\" cy=\"56\" r=\"22\" class=\"fn\"/><circle cx=\"190\" cy=\"56\" r=\"22\" class=\"k\"/><line x1=\"190\" y1=\"56\" x2=\"212\" y2=\"56\" class=\"k1\"/><text x=\"201\" y=\"51\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"190\" y=\"94\" text-anchor=\"middle\" class=\"ts\">cross-section</text><text x=\"130\" y=\"156\" text-anchor=\"middle\" class=\"to\">W / (πr²) ≤ yield strength</text></svg>",
      "cap": "Write the condition first, then solve for the size"
    }
  ],
  "checks": [
    "Area in m²: 1 mm² $= 10^{-6}$ m², and use the radius, not the diameter, in $\\pi r^2$.",
    "Strain is a pure number and should be small for a metal (well under 1%); every modulus has the unit of stress, Pa.",
    "The stress should come out below the material's yield strength (steel about $2.5 \\times 10^{8}$ Pa); if not, Hooke's law no longer applies.",
    "Energy stored in a stretched wire is $\\frac{1}{2} F\\,\\Delta L$, never the full $F\\,\\Delta L$."
  ],
  "life": {
    "examples": [
      {
        "title": "Breaking load and area",
        "q": "Two wires of the same metal have diameters $d$ and $2d$. What is the ratio of the loads they can bear before breaking?",
        "life": "A single cotton thread snaps with a gentle pull, but a rope twisted from many such threads can lift a bucket of water from a well.",
        "solve": "The real thing says: more cross-section, more load. Prove it: a wire breaks when the stress $F/A$ reaches the breaking stress of the material, so the breaking load is (breaking stress) $\\times \\pi r^2$. Doubling the diameter makes the area 4 times, so the thicker wire bears 4 times the load. The length does not come in at all.",
        "cap": "Same material: the load it can bear grows with the area",
        "fig": "<svg viewBox=\"0 0 300 185\"><line x1=\"30\" y1=\"14\" x2=\"120\" y2=\"14\" class=\"k\"/><line x1=\"33\" y1=\"14\" x2=\"39\" y2=\"7\" class=\"m\"/><line x1=\"42\" y1=\"14\" x2=\"48\" y2=\"7\" class=\"m\"/><line x1=\"51\" y1=\"14\" x2=\"57\" y2=\"7\" class=\"m\"/><line x1=\"60\" y1=\"14\" x2=\"66\" y2=\"7\" class=\"m\"/><line x1=\"69\" y1=\"14\" x2=\"75\" y2=\"7\" class=\"m\"/><line x1=\"78\" y1=\"14\" x2=\"84\" y2=\"7\" class=\"m\"/><line x1=\"87\" y1=\"14\" x2=\"93\" y2=\"7\" class=\"m\"/><line x1=\"96\" y1=\"14\" x2=\"102\" y2=\"7\" class=\"m\"/><line x1=\"105\" y1=\"14\" x2=\"111\" y2=\"7\" class=\"m\"/><line x1=\"114\" y1=\"14\" x2=\"120\" y2=\"7\" class=\"m\"/><line x1=\"75\" y1=\"14\" x2=\"75\" y2=\"78\" class=\"k1\"/><rect x=\"62\" y=\"78\" width=\"26\" height=\"20\" rx=\"3\" class=\"fs\"/><rect x=\"62\" y=\"78\" width=\"26\" height=\"20\" rx=\"3\" class=\"k\"/><text x=\"75\" y=\"92\" text-anchor=\"middle\" class=\"t\">F</text><text x=\"75\" y=\"122\" text-anchor=\"middle\" class=\"tn\">one thread</text><text x=\"75\" y=\"140\" text-anchor=\"middle\" class=\"ts\">diameter d: area A</text><line x1=\"170\" y1=\"14\" x2=\"270\" y2=\"14\" class=\"k\"/><line x1=\"173\" y1=\"14\" x2=\"179\" y2=\"7\" class=\"m\"/><line x1=\"182\" y1=\"14\" x2=\"188\" y2=\"7\" class=\"m\"/><line x1=\"191\" y1=\"14\" x2=\"197\" y2=\"7\" class=\"m\"/><line x1=\"200\" y1=\"14\" x2=\"206\" y2=\"7\" class=\"m\"/><line x1=\"209\" y1=\"14\" x2=\"215\" y2=\"7\" class=\"m\"/><line x1=\"218\" y1=\"14\" x2=\"224\" y2=\"7\" class=\"m\"/><line x1=\"227\" y1=\"14\" x2=\"233\" y2=\"7\" class=\"m\"/><line x1=\"236\" y1=\"14\" x2=\"242\" y2=\"7\" class=\"m\"/><line x1=\"245\" y1=\"14\" x2=\"251\" y2=\"7\" class=\"m\"/><line x1=\"254\" y1=\"14\" x2=\"260\" y2=\"7\" class=\"m\"/><line x1=\"263\" y1=\"14\" x2=\"269\" y2=\"7\" class=\"m\"/><line x1=\"220\" y1=\"14\" x2=\"220\" y2=\"84\" class=\"k w5\"/><polygon points=\"196,84 244,84 238,122 202,122\" class=\"fn\"/><polygon points=\"196,84 244,84 238,122 202,122\" class=\"k\"/><text x=\"220\" y=\"108\" text-anchor=\"middle\" class=\"t\">4F</text><text x=\"220\" y=\"140\" text-anchor=\"middle\" class=\"tn\">rope</text><text x=\"220\" y=\"158\" text-anchor=\"middle\" class=\"ts\">diameter 2d: area 4A</text><text x=\"150\" y=\"180\" text-anchor=\"middle\" class=\"to\">breaking load = breaking stress × area</text></svg>"
      },
      {
        "title": "Shear changes shape",
        "q": "The bottom face of a block is fixed, and a force $F$ acts along its top face of area $A$. If the block has height $L$ and shear modulus $G$, how far does the top face move, and does the volume change?",
        "life": "Push the top cover of a thick book sideways while its bottom cover rests on the table: the pages slide over one another and the side of the book tilts, but the book keeps its thickness.",
        "solve": "The real thing says: the layers slide, the shape tilts, the volume stays. Prove it: shearing strain $= \\dfrac{\\Delta x}{L}$ and $G = \\dfrac{F/A}{\\Delta x/L}$, so $\\Delta x = \\dfrac{FL}{AG}$. A taller block (larger $L$) shifts more at the top for the same force. A shear only slants the faces, so the volume does not change.",
        "cap": "The top slides by Δx over the fixed bottom; the height stays L",
        "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"140\" x2=\"260\" y2=\"140\" class=\"k\"/><line x1=\"49\" y1=\"140\" x2=\"43\" y2=\"147\" class=\"m\"/><line x1=\"58\" y1=\"140\" x2=\"52\" y2=\"147\" class=\"m\"/><line x1=\"67\" y1=\"140\" x2=\"61\" y2=\"147\" class=\"m\"/><line x1=\"76\" y1=\"140\" x2=\"70\" y2=\"147\" class=\"m\"/><line x1=\"85\" y1=\"140\" x2=\"79\" y2=\"147\" class=\"m\"/><line x1=\"94\" y1=\"140\" x2=\"88\" y2=\"147\" class=\"m\"/><line x1=\"103\" y1=\"140\" x2=\"97\" y2=\"147\" class=\"m\"/><line x1=\"112\" y1=\"140\" x2=\"106\" y2=\"147\" class=\"m\"/><line x1=\"121\" y1=\"140\" x2=\"115\" y2=\"147\" class=\"m\"/><line x1=\"130\" y1=\"140\" x2=\"124\" y2=\"147\" class=\"m\"/><line x1=\"139\" y1=\"140\" x2=\"133\" y2=\"147\" class=\"m\"/><line x1=\"148\" y1=\"140\" x2=\"142\" y2=\"147\" class=\"m\"/><line x1=\"157\" y1=\"140\" x2=\"151\" y2=\"147\" class=\"m\"/><line x1=\"166\" y1=\"140\" x2=\"160\" y2=\"147\" class=\"m\"/><line x1=\"175\" y1=\"140\" x2=\"169\" y2=\"147\" class=\"m\"/><line x1=\"184\" y1=\"140\" x2=\"178\" y2=\"147\" class=\"m\"/><line x1=\"193\" y1=\"140\" x2=\"187\" y2=\"147\" class=\"m\"/><line x1=\"202\" y1=\"140\" x2=\"196\" y2=\"147\" class=\"m\"/><line x1=\"211\" y1=\"140\" x2=\"205\" y2=\"147\" class=\"m\"/><line x1=\"220\" y1=\"140\" x2=\"214\" y2=\"147\" class=\"m\"/><line x1=\"229\" y1=\"140\" x2=\"223\" y2=\"147\" class=\"m\"/><line x1=\"238\" y1=\"140\" x2=\"232\" y2=\"147\" class=\"m\"/><line x1=\"247\" y1=\"140\" x2=\"241\" y2=\"147\" class=\"m\"/><line x1=\"256\" y1=\"140\" x2=\"250\" y2=\"147\" class=\"m\"/><line x1=\"265\" y1=\"140\" x2=\"259\" y2=\"147\" class=\"m\"/><rect x=\"80\" y=\"80\" width=\"120\" height=\"60\" class=\"m d\"/><polygon points=\"80,140 104,80 224,80 200,140\" class=\"fs\"/><polygon points=\"80,140 104,80 224,80 200,140\" class=\"k\"/><line x1=\"88\" y1=\"120\" x2=\"208\" y2=\"120\" class=\"m\"/><line x1=\"96\" y1=\"100\" x2=\"216\" y2=\"100\" class=\"m\"/><line x1=\"120\" y1=\"48\" x2=\"200\" y2=\"48\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"160\" y=\"40\" text-anchor=\"middle\" class=\"to\">F</text><path d=\"M80 70H104 M80 66v8 M104 66v8\" class=\"k1\"/><text x=\"72\" y=\"74\" text-anchor=\"end\" class=\"tn\">Δx</text><path d=\"M60 80V140 M56 80h8 M56 140h8\" class=\"k1\"/><text x=\"54\" y=\"114\" text-anchor=\"end\" class=\"tn\">L</text><text x=\"250\" y=\"96\" text-anchor=\"middle\" class=\"ts\">top face</text><text x=\"250\" y=\"110\" text-anchor=\"middle\" class=\"ts\">area A</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"ts\">layers slide: shape changes, volume does not</text></svg>"
      },
      {
        "title": "Longer means thinner",
        "q": "A steel wire with Poisson's ratio 0.30 is stretched so that its length increases by 0.20%. By what percentage does its diameter change?",
        "life": "Pull a rubber band to make it longer and you can see it become thinner at the same time.",
        "solve": "The real thing says: as the length grows, the thickness shrinks. Prove it: Poisson's ratio is $\\dfrac{\\Delta d/d}{\\Delta L/L}$ in size, so the lateral strain is $0.30 \\times 0.20\\% = 0.060\\%$. The diameter decreases by 0.060%.",
        "cap": "Stretched: longer by ΔL, thinner by Δd",
        "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"40\" y=\"34\" width=\"140\" height=\"26\" rx=\"6\" class=\"fo\"/><rect x=\"40\" y=\"34\" width=\"140\" height=\"26\" rx=\"6\" class=\"a\"/><path d=\"M40 22H180 M40 18v8 M180 18v8\" class=\"k1\"/><text x=\"110\" y=\"14\" text-anchor=\"middle\" class=\"tn\">L</text><path d=\"M196 34V60 M192 34h8 M192 60h8\" class=\"k1\"/><text x=\"204\" y=\"51\" text-anchor=\"start\" class=\"tn\">d</text><line x1=\"36\" y1=\"112\" x2=\"14\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"40\" y=\"104\" width=\"196\" height=\"16\" rx=\"5\" class=\"fo\"/><rect x=\"40\" y=\"104\" width=\"196\" height=\"16\" rx=\"5\" class=\"a\"/><line x1=\"240\" y1=\"112\" x2=\"262\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M40 92H236 M40 88v8 M236 88v8\" class=\"k1\"/><text x=\"138\" y=\"84\" text-anchor=\"middle\" class=\"tn\">L + ΔL</text><path d=\"M276 104V120 M272 104h8 M272 120h8\" class=\"k1\"/><text x=\"268\" y=\"140\" text-anchor=\"middle\" class=\"tn\">d − Δd</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" class=\"ts\">lateral strain = 0.30 × longitudinal strain</text></svg>"
      }
    ]
  }
};
