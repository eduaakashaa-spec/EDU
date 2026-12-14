/* Physics Studio (Class 11), Chapter 9 Mechanical Properties of Fluids: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch9",
  "model": {
    "name": "Family, two points, one law, check",
    "idea": "Fluid questions come in three families: a fluid at rest (pressure grows with depth and spreads by Pascal's law), a fluid that flows (continuity keeps the volume flow, Bernoulli keeps the energy), and the forces at a surface or between layers (surface tension and viscosity). Name the family, choose two points, write the law between them, then check.",
    "steps": [
      {
        "k": "Name the family",
        "ask": "Is the fluid at rest, is it flowing, or is the question about its surface or its drag?",
        "tip": "At rest: $P = P_a + \\rho g h$ and Pascal's law. Flowing: $A v$ and Bernoulli. Surface: $S$, $2S/r$ and capillary rise. Drag: Stokes' law."
      },
      {
        "k": "Choose two points",
        "ask": "Where do I know everything, and where is the unknown?",
        "tip": "A free surface open to the air is at $P_a$. In one connected liquid at rest, points on the same level have the same pressure."
      },
      {
        "k": "Write the law between them",
        "ask": "What is conserved, or what is balanced, between my two points?",
        "tip": "Continuity is conservation of mass. Bernoulli is conservation of energy for each unit volume. Hydrostatics is Bernoulli with $v = 0$."
      },
      {
        "k": "Balance the forces",
        "ask": "Has the motion become steady, or has the liquid stopped rising?",
        "tip": "Terminal velocity: weight $=$ upthrust $+$ viscous drag. Capillary rise: the surface tension pull holds up the weight of the column."
      },
      {
        "k": "Check",
        "ask": "Absolute or gauge pressure? Radius or diameter? One surface or two?",
        "tip": "Every 10 m of water adds about 1 atm. A soap bubble has two surfaces, a drop has one."
      }
    ],
    "cues": [
      [
        "total or absolute pressure at a depth",
        "$P = P_a + \\rho g h$; leave out $P_a$ for gauge pressure"
      ],
      [
        "a small piston and a large piston",
        "Pascal: the same pressure on both, so $\\dfrac{F_2}{F_1} = \\dfrac{A_2}{A_1}$"
      ],
      [
        "a pipe narrows, or a nozzle on a hose",
        "continuity $A_1 v_1 = A_2 v_2$ first, then Bernoulli for the pressure"
      ],
      [
        "a hole in the side of a tank",
        "Torricelli: $v = \\sqrt{2gh}$, with $h$ measured down from the free surface"
      ],
      [
        "a ball falling through oil at a steady speed",
        "terminal velocity: weight $=$ upthrust $+ 6\\pi\\eta a v$"
      ],
      [
        "liquid rises or falls in a narrow tube",
        "$h = \\dfrac{2S\\cos\\theta}{\\rho g a}$: the thinner the tube, the taller the column"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"18\" y=\"46\" width=\"64\" height=\"54\" class=\"fn\"/><path d=\"M18 30V100H82V30\" class=\"k\"/><line x1=\"18\" y1=\"46\" x2=\"82\" y2=\"46\" class=\"k1\"/><circle cx=\"40\" cy=\"84\" r=\"4\" class=\"dot\"/><path d=\"M62 46V84 M58 46h8 M58 84h8\" class=\"k1\"/><text x=\"68\" y=\"70\" text-anchor=\"start\" class=\"tn\">h</text><text x=\"50\" y=\"122\" text-anchor=\"middle\" class=\"tn\">at rest</text><text x=\"50\" y=\"138\" text-anchor=\"middle\" class=\"ts\">P = Pₐ + ρgh</text><polygon points=\"104,46 136,46 152,58 196,58 196,82 152,82 136,94 104,94\" class=\"fn\"/><path d=\"M104 46H136L152 58H196 M104 94H136L152 82H196\" class=\"k\"/><line x1=\"110\" y1=\"70\" x2=\"130\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"158\" y1=\"70\" x2=\"192\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"tn\">flowing</text><text x=\"150\" y=\"138\" text-anchor=\"middle\" class=\"ts\">Av, Bernoulli</text><rect x=\"216\" y=\"72\" width=\"68\" height=\"28\" class=\"fn\"/><path d=\"M216 62V100H284V62\" class=\"k\"/><rect x=\"245\" y=\"50\" width=\"10\" height=\"46\" class=\"fn\"/><path d=\"M245 30V96 M255 30V96\" class=\"k1\"/><line x1=\"216\" y1=\"72\" x2=\"245\" y2=\"72\" class=\"k1\"/><line x1=\"255\" y1=\"72\" x2=\"284\" y2=\"72\" class=\"k1\"/><text x=\"250\" y=\"122\" text-anchor=\"middle\" class=\"tn\">surface, drag</text><text x=\"250\" y=\"138\" text-anchor=\"middle\" class=\"ts\">S, 2S/r, 6πηav</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"to\">Name the family, then pick two points</text></svg>",
    "cap": "Three families: at rest, flowing, and surface or drag"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is the wall of a dam built much thicker at the bottom than at the top?",
      "hint": "How does the pressure of water change as you go deeper? Would a longer lake behind the dam change the pressure at a given depth?",
      "answer": "The gauge pressure of water at depth $h$ is $\\rho g h$, so it grows steadily with depth and is largest at the base. The force on each square metre of the wall is therefore largest at the bottom, and the wall must be strongest there. The pressure depends only on the depth, not on how far back the lake stretches.",
      "fig": "<svg viewBox=\"0 0 300 180\"><rect x=\"20\" y=\"40\" width=\"150\" height=\"110\" class=\"fn\"/><line x1=\"20\" y1=\"40\" x2=\"170\" y2=\"40\" class=\"k1\"/><polygon points=\"170,30 192,30 236,150 170,150\" class=\"fs\"/><polygon points=\"170,30 192,30 236,150 170,150\" class=\"k\"/><line x1=\"10\" y1=\"150\" x2=\"290\" y2=\"150\" class=\"k\"/><line x1=\"19\" y1=\"150\" x2=\"13\" y2=\"157\" class=\"m\"/><line x1=\"28\" y1=\"150\" x2=\"22\" y2=\"157\" class=\"m\"/><line x1=\"37\" y1=\"150\" x2=\"31\" y2=\"157\" class=\"m\"/><line x1=\"46\" y1=\"150\" x2=\"40\" y2=\"157\" class=\"m\"/><line x1=\"55\" y1=\"150\" x2=\"49\" y2=\"157\" class=\"m\"/><line x1=\"64\" y1=\"150\" x2=\"58\" y2=\"157\" class=\"m\"/><line x1=\"73\" y1=\"150\" x2=\"67\" y2=\"157\" class=\"m\"/><line x1=\"82\" y1=\"150\" x2=\"76\" y2=\"157\" class=\"m\"/><line x1=\"91\" y1=\"150\" x2=\"85\" y2=\"157\" class=\"m\"/><line x1=\"100\" y1=\"150\" x2=\"94\" y2=\"157\" class=\"m\"/><line x1=\"109\" y1=\"150\" x2=\"103\" y2=\"157\" class=\"m\"/><line x1=\"118\" y1=\"150\" x2=\"112\" y2=\"157\" class=\"m\"/><line x1=\"127\" y1=\"150\" x2=\"121\" y2=\"157\" class=\"m\"/><line x1=\"136\" y1=\"150\" x2=\"130\" y2=\"157\" class=\"m\"/><line x1=\"145\" y1=\"150\" x2=\"139\" y2=\"157\" class=\"m\"/><line x1=\"154\" y1=\"150\" x2=\"148\" y2=\"157\" class=\"m\"/><line x1=\"163\" y1=\"150\" x2=\"157\" y2=\"157\" class=\"m\"/><line x1=\"172\" y1=\"150\" x2=\"166\" y2=\"157\" class=\"m\"/><line x1=\"181\" y1=\"150\" x2=\"175\" y2=\"157\" class=\"m\"/><line x1=\"190\" y1=\"150\" x2=\"184\" y2=\"157\" class=\"m\"/><line x1=\"199\" y1=\"150\" x2=\"193\" y2=\"157\" class=\"m\"/><line x1=\"208\" y1=\"150\" x2=\"202\" y2=\"157\" class=\"m\"/><line x1=\"217\" y1=\"150\" x2=\"211\" y2=\"157\" class=\"m\"/><line x1=\"226\" y1=\"150\" x2=\"220\" y2=\"157\" class=\"m\"/><line x1=\"235\" y1=\"150\" x2=\"229\" y2=\"157\" class=\"m\"/><line x1=\"244\" y1=\"150\" x2=\"238\" y2=\"157\" class=\"m\"/><line x1=\"253\" y1=\"150\" x2=\"247\" y2=\"157\" class=\"m\"/><line x1=\"262\" y1=\"150\" x2=\"256\" y2=\"157\" class=\"m\"/><line x1=\"271\" y1=\"150\" x2=\"265\" y2=\"157\" class=\"m\"/><line x1=\"280\" y1=\"150\" x2=\"274\" y2=\"157\" class=\"m\"/><line x1=\"289\" y1=\"150\" x2=\"283\" y2=\"157\" class=\"m\"/><path d=\"M40 40V150 M36 40h8 M36 150h8\" class=\"k1\"/><text x=\"48\" y=\"100\" text-anchor=\"start\" class=\"tn\">h</text><text x=\"95\" y=\"30\" text-anchor=\"middle\" class=\"ts\">lake</text><text x=\"203\" y=\"22\" text-anchor=\"middle\" class=\"tn\">dam</text><text x=\"150\" y=\"176\" text-anchor=\"middle\" class=\"t\">Why so thick at the base?</text></svg>",
      "cap": "A dam holding back a lake of depth h"
    },
    {
      "type": "predict",
      "q": "In a hydraulic lift, the large piston has 10 times the diameter of the small one. Predict the force gained, and how far the small piston must be pushed to raise a car by 1 cm.",
      "hint": "By Pascal's law the same pressure acts on both pistons. The oil that leaves one cylinder must enter the other: what does that say about volumes?",
      "answer": "Ten times the diameter means 100 times the area, so the force on the large piston is 100 times the force applied. The oil pushed out of the small cylinder enters the large one, $A_1 x_1 = A_2 x_2$, so the small piston must move 100 cm, that is 1 m, to raise the car 1 cm. The work in equals the work out: force is gained, energy is not.",
      "fig": "<svg viewBox=\"0 0 300 190\"><polygon points=\"40,70 60,70 60,140 120,140 120,90 260,90 260,160 40,160\" class=\"fn\"/><path d=\"M40 60V160H260V80 M60 60V140H120V80\" class=\"k\"/><rect x=\"40\" y=\"62\" width=\"20\" height=\"8\" class=\"fs\"/><rect x=\"40\" y=\"62\" width=\"20\" height=\"8\" class=\"k\"/><rect x=\"120\" y=\"82\" width=\"140\" height=\"8\" class=\"fs\"/><rect x=\"120\" y=\"82\" width=\"140\" height=\"8\" class=\"k\"/><line x1=\"50\" y1=\"28\" x2=\"50\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"58\" y=\"38\" text-anchor=\"start\" class=\"to\">F</text><rect x=\"160\" y=\"56\" width=\"60\" height=\"26\" rx=\"3\" class=\"fs\"/><rect x=\"160\" y=\"56\" width=\"60\" height=\"26\" rx=\"3\" class=\"k\"/><text x=\"190\" y=\"74\" text-anchor=\"middle\" class=\"t\">car</text><text x=\"90\" y=\"154\" text-anchor=\"middle\" class=\"ts\">oil</text><text x=\"50\" y=\"178\" text-anchor=\"middle\" class=\"ts\">diameter d</text><text x=\"190\" y=\"178\" text-anchor=\"middle\" class=\"ts\">diameter 10d</text></svg>",
      "cap": "Two pistons share one enclosed oil (not to scale)"
    },
    {
      "type": "flaw",
      "q": "A student says: “Where a pipe narrows, the water is squeezed into less space, so its pressure in the narrow part must be higher.” Where is the flaw?",
      "hint": "Use continuity first: is the water faster or slower in the narrow part? Then ask what force speeds the water up as it enters that part.",
      "answer": "By continuity, $A_1 v_1 = A_2 v_2$, the water moves faster in the narrow part. To speed it up, there must be a net forward force on it, so the pressure behind it (in the wide part) must be higher than the pressure ahead (in the narrow part). Bernoulli's equation at one level says the same: where $v$ is larger, $P$ is smaller.",
      "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"20,56 140,56 170,68 280,68 280,92 170,92 140,104 20,104\" class=\"fn\"/><path d=\"M20 56H140L170 68H280 M20 104H140L170 92H280\" class=\"k\"/><line x1=\"40\" y1=\"80\" x2=\"90\" y2=\"80\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"195\" y1=\"80\" x2=\"255\" y2=\"80\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"44\" text-anchor=\"middle\" class=\"ts\">wide</text><text x=\"225\" y=\"56\" text-anchor=\"middle\" class=\"ts\">narrow</text><text x=\"80\" y=\"132\" text-anchor=\"middle\" class=\"tn\">P₁</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"to\">higher or lower?</text><text x=\"225\" y=\"132\" text-anchor=\"middle\" class=\"tn\">P₂</text></svg>",
      "cap": "Water speeds up into the narrow part"
    },
    {
      "type": "whatif",
      "q": "Water spurts from a small hole in the side of an open tank. What if the tank were filled to the same level with mercury instead? What happens to the speed of the jet?",
      "hint": "Write Bernoulli's equation between the free surface and the hole. Both points are open to the air. Does the density survive?",
      "answer": "The speed stays the same. Between the free surface and the hole, both at pressure $P_a$, Bernoulli's equation gives $\\rho g h = \\frac{1}{2}\\rho v^2$, and $\\rho$ cancels, so $v = \\sqrt{2gh}$ for any liquid. Mercury is heavier, but there is also more mass to speed up, just as all bodies fall with the same acceleration.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"40\" y=\"40\" width=\"70\" height=\"110\" class=\"fn\"/><path d=\"M40 28V150H110V28\" class=\"k\"/><line x1=\"40\" y1=\"40\" x2=\"110\" y2=\"40\" class=\"k1\"/><line x1=\"20\" y1=\"150\" x2=\"290\" y2=\"150\" class=\"k\"/><line x1=\"29\" y1=\"150\" x2=\"23\" y2=\"157\" class=\"m\"/><line x1=\"38\" y1=\"150\" x2=\"32\" y2=\"157\" class=\"m\"/><line x1=\"47\" y1=\"150\" x2=\"41\" y2=\"157\" class=\"m\"/><line x1=\"56\" y1=\"150\" x2=\"50\" y2=\"157\" class=\"m\"/><line x1=\"65\" y1=\"150\" x2=\"59\" y2=\"157\" class=\"m\"/><line x1=\"74\" y1=\"150\" x2=\"68\" y2=\"157\" class=\"m\"/><line x1=\"83\" y1=\"150\" x2=\"77\" y2=\"157\" class=\"m\"/><line x1=\"92\" y1=\"150\" x2=\"86\" y2=\"157\" class=\"m\"/><line x1=\"101\" y1=\"150\" x2=\"95\" y2=\"157\" class=\"m\"/><line x1=\"110\" y1=\"150\" x2=\"104\" y2=\"157\" class=\"m\"/><line x1=\"119\" y1=\"150\" x2=\"113\" y2=\"157\" class=\"m\"/><line x1=\"128\" y1=\"150\" x2=\"122\" y2=\"157\" class=\"m\"/><line x1=\"137\" y1=\"150\" x2=\"131\" y2=\"157\" class=\"m\"/><line x1=\"146\" y1=\"150\" x2=\"140\" y2=\"157\" class=\"m\"/><line x1=\"155\" y1=\"150\" x2=\"149\" y2=\"157\" class=\"m\"/><line x1=\"164\" y1=\"150\" x2=\"158\" y2=\"157\" class=\"m\"/><line x1=\"173\" y1=\"150\" x2=\"167\" y2=\"157\" class=\"m\"/><line x1=\"182\" y1=\"150\" x2=\"176\" y2=\"157\" class=\"m\"/><line x1=\"191\" y1=\"150\" x2=\"185\" y2=\"157\" class=\"m\"/><line x1=\"200\" y1=\"150\" x2=\"194\" y2=\"157\" class=\"m\"/><line x1=\"209\" y1=\"150\" x2=\"203\" y2=\"157\" class=\"m\"/><line x1=\"218\" y1=\"150\" x2=\"212\" y2=\"157\" class=\"m\"/><line x1=\"227\" y1=\"150\" x2=\"221\" y2=\"157\" class=\"m\"/><line x1=\"236\" y1=\"150\" x2=\"230\" y2=\"157\" class=\"m\"/><line x1=\"245\" y1=\"150\" x2=\"239\" y2=\"157\" class=\"m\"/><line x1=\"254\" y1=\"150\" x2=\"248\" y2=\"157\" class=\"m\"/><line x1=\"263\" y1=\"150\" x2=\"257\" y2=\"157\" class=\"m\"/><line x1=\"272\" y1=\"150\" x2=\"266\" y2=\"157\" class=\"m\"/><line x1=\"281\" y1=\"150\" x2=\"275\" y2=\"157\" class=\"m\"/><line x1=\"290\" y1=\"150\" x2=\"284\" y2=\"157\" class=\"m\"/><path d=\"M60 40V110 M56 40h8 M56 110h8\" class=\"k1\"/><text x=\"66\" y=\"80\" text-anchor=\"start\" class=\"tn\">h</text><path d=\"M110 110 Q155 110 200 150\" class=\"a\"/><line x1=\"110\" y1=\"110\" x2=\"140\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"146\" y=\"104\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"220\" y=\"60\" text-anchor=\"middle\" class=\"tn\">water, or</text><text x=\"220\" y=\"78\" text-anchor=\"middle\" class=\"tn\">mercury?</text><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"t\">Same depth h: same speed?</text></svg>",
      "cap": "A jet from a hole at depth h"
    },
    {
      "type": "compare",
      "q": "Heating honey or engine oil makes it flow much more easily, but heating air makes it slightly more viscous. Compare the two cases: why do they go opposite ways?",
      "hint": "In a liquid, what holds one layer back from sliding over another? In a gas, the molecules are far apart: how does one layer drag on the next?",
      "answer": "In a liquid, viscosity comes mainly from the attraction between neighbouring molecules. Heating gives the molecules more energy to break free, so the layers slide more easily and the viscosity falls. In a gas, the molecules hardly attract each other; the drag comes from molecules jumping between layers and carrying momentum with them. Heating makes them move faster and carry more momentum across, so the viscosity of a gas rises."
    },
    {
      "type": "real",
      "q": "In a strong storm, the roofs of some houses are lifted off even though the wind blows horizontally across them. Explain.",
      "hint": "Compare the speed of the air just above the roof with the air inside the house. What does Bernoulli's principle say about the pressures?",
      "answer": "The wind moves fast over the roof, while the air inside the house is nearly still. By Bernoulli's principle, faster-moving air at about the same level has a lower pressure, so the pressure above the roof falls below the pressure inside. This pressure difference acts on the large area of the roof and gives a big upward force, which can lift a light roof off.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"80\" y=\"90\" width=\"140\" height=\"70\" class=\"fs\"/><rect x=\"80\" y=\"90\" width=\"140\" height=\"70\" class=\"k\"/><polygon points=\"70,90 150,52 230,90\" class=\"fo\"/><polygon points=\"70,90 150,52 230,90\" class=\"k\"/><line x1=\"40\" y1=\"160\" x2=\"260\" y2=\"160\" class=\"k\"/><line x1=\"49\" y1=\"160\" x2=\"43\" y2=\"167\" class=\"m\"/><line x1=\"58\" y1=\"160\" x2=\"52\" y2=\"167\" class=\"m\"/><line x1=\"67\" y1=\"160\" x2=\"61\" y2=\"167\" class=\"m\"/><line x1=\"76\" y1=\"160\" x2=\"70\" y2=\"167\" class=\"m\"/><line x1=\"85\" y1=\"160\" x2=\"79\" y2=\"167\" class=\"m\"/><line x1=\"94\" y1=\"160\" x2=\"88\" y2=\"167\" class=\"m\"/><line x1=\"103\" y1=\"160\" x2=\"97\" y2=\"167\" class=\"m\"/><line x1=\"112\" y1=\"160\" x2=\"106\" y2=\"167\" class=\"m\"/><line x1=\"121\" y1=\"160\" x2=\"115\" y2=\"167\" class=\"m\"/><line x1=\"130\" y1=\"160\" x2=\"124\" y2=\"167\" class=\"m\"/><line x1=\"139\" y1=\"160\" x2=\"133\" y2=\"167\" class=\"m\"/><line x1=\"148\" y1=\"160\" x2=\"142\" y2=\"167\" class=\"m\"/><line x1=\"157\" y1=\"160\" x2=\"151\" y2=\"167\" class=\"m\"/><line x1=\"166\" y1=\"160\" x2=\"160\" y2=\"167\" class=\"m\"/><line x1=\"175\" y1=\"160\" x2=\"169\" y2=\"167\" class=\"m\"/><line x1=\"184\" y1=\"160\" x2=\"178\" y2=\"167\" class=\"m\"/><line x1=\"193\" y1=\"160\" x2=\"187\" y2=\"167\" class=\"m\"/><line x1=\"202\" y1=\"160\" x2=\"196\" y2=\"167\" class=\"m\"/><line x1=\"211\" y1=\"160\" x2=\"205\" y2=\"167\" class=\"m\"/><line x1=\"220\" y1=\"160\" x2=\"214\" y2=\"167\" class=\"m\"/><line x1=\"229\" y1=\"160\" x2=\"223\" y2=\"167\" class=\"m\"/><line x1=\"238\" y1=\"160\" x2=\"232\" y2=\"167\" class=\"m\"/><line x1=\"247\" y1=\"160\" x2=\"241\" y2=\"167\" class=\"m\"/><line x1=\"256\" y1=\"160\" x2=\"250\" y2=\"167\" class=\"m\"/><line x1=\"265\" y1=\"160\" x2=\"259\" y2=\"167\" class=\"m\"/><line x1=\"20\" y1=\"38\" x2=\"280\" y2=\"38\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"40\" y1=\"22\" x2=\"260\" y2=\"22\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"to\">fast wind</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tn\">still air</text></svg>",
      "cap": "Fast wind above the roof, still air inside"
    },
    {
      "type": "why",
      "q": "Small raindrops and tiny drops of mercury are nearly spherical, but a large pool of mercury on a table is flat. Why?",
      "hint": "Which shape has the least surface area for a given volume? As a drop gets bigger, which grows faster: its weight or the surface forces?",
      "answer": "Surface tension makes a liquid surface behave like a stretched skin that shrinks to the least area, and for a given volume the sphere has the least area. For a small drop, surface tension wins and the drop is round. Weight grows with the volume, as $r^3$, much faster than the surface forces, so for a large pool gravity wins and pulls it flat.",
      "fig": "<svg viewBox=\"0 0 300 100\"><line x1=\"20\" y1=\"58\" x2=\"280\" y2=\"58\" class=\"k\"/><line x1=\"29\" y1=\"58\" x2=\"23\" y2=\"65\" class=\"m\"/><line x1=\"38\" y1=\"58\" x2=\"32\" y2=\"65\" class=\"m\"/><line x1=\"47\" y1=\"58\" x2=\"41\" y2=\"65\" class=\"m\"/><line x1=\"56\" y1=\"58\" x2=\"50\" y2=\"65\" class=\"m\"/><line x1=\"65\" y1=\"58\" x2=\"59\" y2=\"65\" class=\"m\"/><line x1=\"74\" y1=\"58\" x2=\"68\" y2=\"65\" class=\"m\"/><line x1=\"83\" y1=\"58\" x2=\"77\" y2=\"65\" class=\"m\"/><line x1=\"92\" y1=\"58\" x2=\"86\" y2=\"65\" class=\"m\"/><line x1=\"101\" y1=\"58\" x2=\"95\" y2=\"65\" class=\"m\"/><line x1=\"110\" y1=\"58\" x2=\"104\" y2=\"65\" class=\"m\"/><line x1=\"119\" y1=\"58\" x2=\"113\" y2=\"65\" class=\"m\"/><line x1=\"128\" y1=\"58\" x2=\"122\" y2=\"65\" class=\"m\"/><line x1=\"137\" y1=\"58\" x2=\"131\" y2=\"65\" class=\"m\"/><line x1=\"146\" y1=\"58\" x2=\"140\" y2=\"65\" class=\"m\"/><line x1=\"155\" y1=\"58\" x2=\"149\" y2=\"65\" class=\"m\"/><line x1=\"164\" y1=\"58\" x2=\"158\" y2=\"65\" class=\"m\"/><line x1=\"173\" y1=\"58\" x2=\"167\" y2=\"65\" class=\"m\"/><line x1=\"182\" y1=\"58\" x2=\"176\" y2=\"65\" class=\"m\"/><line x1=\"191\" y1=\"58\" x2=\"185\" y2=\"65\" class=\"m\"/><line x1=\"200\" y1=\"58\" x2=\"194\" y2=\"65\" class=\"m\"/><line x1=\"209\" y1=\"58\" x2=\"203\" y2=\"65\" class=\"m\"/><line x1=\"218\" y1=\"58\" x2=\"212\" y2=\"65\" class=\"m\"/><line x1=\"227\" y1=\"58\" x2=\"221\" y2=\"65\" class=\"m\"/><line x1=\"236\" y1=\"58\" x2=\"230\" y2=\"65\" class=\"m\"/><line x1=\"245\" y1=\"58\" x2=\"239\" y2=\"65\" class=\"m\"/><line x1=\"254\" y1=\"58\" x2=\"248\" y2=\"65\" class=\"m\"/><line x1=\"263\" y1=\"58\" x2=\"257\" y2=\"65\" class=\"m\"/><line x1=\"272\" y1=\"58\" x2=\"266\" y2=\"65\" class=\"m\"/><line x1=\"281\" y1=\"58\" x2=\"275\" y2=\"65\" class=\"m\"/><circle cx=\"50\" cy=\"49\" r=\"9\" class=\"fn\"/><circle cx=\"50\" cy=\"49\" r=\"9\" class=\"k1\"/><circle cx=\"84\" cy=\"51\" r=\"7\" class=\"fn\"/><circle cx=\"84\" cy=\"51\" r=\"7\" class=\"k1\"/><circle cx=\"110\" cy=\"54\" r=\"4\" class=\"fn\"/><circle cx=\"110\" cy=\"54\" r=\"4\" class=\"k1\"/><path d=\"M150 58 C150 42 160 40 180 40 H250 C270 40 280 42 280 58 Z\" class=\"fn\"/><path d=\"M150 58 C150 42 160 40 180 40 H250 C270 40 280 42 280 58\" class=\"k\"/><text x=\"70\" y=\"84\" text-anchor=\"middle\" class=\"ts\">small drops: round</text><text x=\"215\" y=\"84\" text-anchor=\"middle\" class=\"ts\">large pool: flat</text></svg>",
      "cap": "Small drops are round, a big pool is flat"
    },
    {
      "type": "predict",
      "q": "A clean glass capillary tube is dipped first into water and then into mercury. Predict what the liquid does inside the tube each time, and the shape of the surface in the tube.",
      "hint": "Is the angle of contact with glass acute or obtuse for each liquid? What sign does $\\cos\\theta$ have in $h = \\dfrac{2S\\cos\\theta}{\\rho g a}$?",
      "answer": "Water wets glass ($\\theta$ close to 0°), so $\\cos\\theta$ is positive: water rises in the tube and its surface is concave, curving down in the middle. Mercury does not wet glass ($\\theta$ about 140°), so $\\cos\\theta$ is negative: mercury is pushed down below the outside level and its surface is convex, bulging up in the middle.",
      "fig": "<svg viewBox=\"0 0 300 180\"><rect x=\"30\" y=\"100\" width=\"90\" height=\"50\" class=\"fn\"/><path d=\"M30 80V150H120V80\" class=\"k\"/><line x1=\"30\" y1=\"100\" x2=\"70\" y2=\"100\" class=\"k1\"/><line x1=\"80\" y1=\"100\" x2=\"120\" y2=\"100\" class=\"k1\"/><path d=\"M70 30V140 M80 30V140\" class=\"k1\"/><text x=\"92\" y=\"70\" text-anchor=\"start\" class=\"to\">?</text><rect x=\"180\" y=\"100\" width=\"90\" height=\"50\" class=\"fs\"/><path d=\"M180 80V150H270V80\" class=\"k\"/><line x1=\"180\" y1=\"100\" x2=\"220\" y2=\"100\" class=\"k1\"/><line x1=\"230\" y1=\"100\" x2=\"270\" y2=\"100\" class=\"k1\"/><path d=\"M220 30V140 M230 30V140\" class=\"k1\"/><text x=\"242\" y=\"70\" text-anchor=\"start\" class=\"to\">?</text><text x=\"75\" y=\"170\" text-anchor=\"middle\" class=\"tn\">water</text><text x=\"225\" y=\"170\" text-anchor=\"middle\" class=\"tn\">mercury</text></svg>",
      "cap": "The same glass tube dipped in two liquids"
    }
  ],
  "worked": [
    {
      "title": "A pipe that narrows",
      "level": "Board 3 marks · JEE Main",
      "q": "Water flows steadily through a horizontal pipe. In the wide part the diameter is 4.0 cm, the speed is 2.0 m/s and the pressure is $1.6 \\times 10^{5}$ Pa. Find the speed and the pressure in a narrow part of diameter 2.0 cm. Take the density of water as 1000 kg/m³ and ignore viscosity.",
      "hard": "Two laws are needed, one after the other, and the order matters. Many students use the ratio of diameters instead of areas, or expect the pressure to rise where the pipe is narrow.",
      "steps": [
        {
          "move": "Read",
          "think": "Two unknowns: speed and pressure in the narrow part. Continuity gives the speed. Then Bernoulli, with that speed, gives the pressure. The pipe is horizontal, so the $\\rho g h$ terms are equal and drop out.",
          "write": "Plan: continuity, then Bernoulli at one level."
        },
        {
          "move": "Do",
          "think": "Continuity: $A_1 v_1 = A_2 v_2$. Area goes as diameter squared, so half the diameter means one quarter of the area and four times the speed.",
          "write": "$v_2 = v_1 \\left(\\dfrac{d_1}{d_2}\\right)^2 = 2.0 \\times \\left(\\dfrac{4.0}{2.0}\\right)^2 = 8.0$ m/s",
          "fig": "<svg viewBox=\"0 0 300 160\"><circle cx=\"80\" cy=\"60\" r=\"30\" class=\"fn\"/><circle cx=\"80\" cy=\"60\" r=\"30\" class=\"k\"/><circle cx=\"210\" cy=\"60\" r=\"15\" class=\"fn\"/><circle cx=\"210\" cy=\"60\" r=\"15\" class=\"k\"/><line x1=\"122\" y1=\"60\" x2=\"180\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"108\" text-anchor=\"middle\" class=\"ts\">d = 4.0 cm</text><text x=\"210\" y=\"108\" text-anchor=\"middle\" class=\"ts\">d = 2.0 cm</text><text x=\"80\" y=\"126\" text-anchor=\"middle\" class=\"tn\">area 4 units</text><text x=\"210\" y=\"126\" text-anchor=\"middle\" class=\"tn\">area 1 unit</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"tg\">speed: 2.0 to 8.0 m/s</text></svg>",
          "cap": "Half the diameter: a quarter of the area, four times the speed"
        },
        {
          "move": "Recall",
          "think": "Bernoulli along a streamline, same height on both sides.",
          "write": "$P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2$"
        },
        {
          "move": "Do",
          "think": "Find the pressure drop first, then subtract it.",
          "write": "$P_1 - P_2 = \\frac{1}{2} \\times 1000 \\times (8.0^2 - 2.0^2) = 500 \\times 60 = 3.0 \\times 10^{4}$ Pa, so $P_2 = 1.6 \\times 10^{5} - 0.3 \\times 10^{5} = 1.3 \\times 10^{5}$ Pa",
          "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"50\" y=\"38\" width=\"70\" height=\"112\" class=\"fn\"/><rect x=\"50\" y=\"38\" width=\"70\" height=\"112\" class=\"k1\"/><rect x=\"50\" y=\"36.6\" width=\"70\" height=\"1.4\" class=\"fo\"/><rect x=\"50\" y=\"36.6\" width=\"70\" height=\"1.4\" class=\"a\"/><rect x=\"180\" y=\"59\" width=\"70\" height=\"91\" class=\"fn\"/><rect x=\"180\" y=\"59\" width=\"70\" height=\"91\" class=\"k1\"/><rect x=\"180\" y=\"36.6\" width=\"70\" height=\"22.4\" class=\"fo\"/><rect x=\"180\" y=\"36.6\" width=\"70\" height=\"22.4\" class=\"a\"/><line x1=\"40\" y1=\"36.6\" x2=\"254\" y2=\"36.6\" class=\"g d\"/><text x=\"258\" y=\"40\" text-anchor=\"start\" class=\"tg\">same</text><text x=\"258\" y=\"54\" text-anchor=\"start\" class=\"tg\">total</text><text x=\"85\" y=\"100\" text-anchor=\"middle\" class=\"tn\">P</text><text x=\"85\" y=\"116\" text-anchor=\"middle\" class=\"tn\">1.60</text><text x=\"85\" y=\"28\" text-anchor=\"middle\" class=\"to\">0.02</text><text x=\"215\" y=\"110\" text-anchor=\"middle\" class=\"tn\">P</text><text x=\"215\" y=\"126\" text-anchor=\"middle\" class=\"tn\">1.30</text><text x=\"215\" y=\"53\" text-anchor=\"middle\" class=\"to\">0.32</text><line x1=\"30\" y1=\"150\" x2=\"270\" y2=\"150\" class=\"k1\"/><text x=\"85\" y=\"166\" text-anchor=\"middle\" class=\"tn\">wide</text><text x=\"215\" y=\"166\" text-anchor=\"middle\" class=\"tn\">narrow</text><text x=\"150\" y=\"184\" text-anchor=\"middle\" class=\"ts\">navy: P    orange: ½ρv²</text></svg>",
          "cap": "P + ½ρv² is the same in both parts (in 10⁵ Pa)"
        },
        {
          "move": "Check",
          "think": "The water speeds up, so it needs a push from behind: the pressure must fall going into the narrow part. It does. The new pressure is still well above zero, so the answer is possible. Units: kg/m³ times m²/s² is Pa.",
          "write": "Faster flow, lower pressure, $P_2 \\gt 0$ ✓"
        }
      ],
      "answer": "In the narrow part the water flows at 8.0 m/s and its pressure is $1.3 \\times 10^{5}$ Pa, lower than in the wide part by $3.0 \\times 10^{4}$ Pa.",
      "carry": "In flow problems, use continuity for the speeds first and Bernoulli for the pressures second. Speed goes as $1/d^2$, not $1/d$.",
      "fig": "<svg viewBox=\"0 0 300 160\"><polygon points=\"20,56 140,56 170,68 280,68 280,92 170,92 140,104 20,104\" class=\"fn\"/><path d=\"M20 56H140L170 68H280 M20 104H140L170 92H280\" class=\"k\"/><line x1=\"40\" y1=\"80\" x2=\"100\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"195\" y1=\"80\" x2=\"255\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"24\" text-anchor=\"middle\" class=\"tn\">v₁ = 2.0 m/s</text><text x=\"80\" y=\"42\" text-anchor=\"middle\" class=\"ts\">P₁ = 1.6 × 10⁵ Pa</text><text x=\"80\" y=\"122\" text-anchor=\"middle\" class=\"ts\">d = 4.0 cm</text><text x=\"225\" y=\"48\" text-anchor=\"middle\" class=\"to\">v₂ = ?  P₂ = ?</text><text x=\"225\" y=\"112\" text-anchor=\"middle\" class=\"ts\">d = 2.0 cm</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"ts\">horizontal pipe, water</text></svg>",
      "cap": "Wide part known, narrow part to find"
    },
    {
      "title": "Terminal velocity of a falling ball",
      "level": "Board 5 marks (derivation)",
      "q": "A small sphere of radius $a$ and density $\\rho$ falls from rest through a liquid of density $\\sigma$ and viscosity $\\eta$. Derive its terminal velocity. Then find it for a copper ball of radius 2.0 mm ($\\rho = 8.9 \\times 10^{3}$ kg/m³) in oil ($\\sigma = 1.5 \\times 10^{3}$ kg/m³, $\\eta = 0.99$ Pa s), with $g = 9.8$ m/s².",
      "hard": "Three forces act, one of which grows with speed, so the motion is not uniformly accelerated. Students often forget the upthrust, or use the diameter for $a$.",
      "steps": [
        {
          "move": "Picture",
          "think": "Draw the ball and its forces. Weight down. Upthrust up, the weight of liquid it pushes aside. Viscous drag up, opposite to its motion, and growing with speed.",
          "write": "Down: $\\frac{4}{3}\\pi a^3 \\rho g$. Up: $\\frac{4}{3}\\pi a^3 \\sigma g$ and $6\\pi\\eta a v$",
          "fig": "<svg viewBox=\"0 0 300 180\"><circle cx=\"110\" cy=\"90\" r=\"16\" class=\"fs\"/><circle cx=\"110\" cy=\"90\" r=\"16\" class=\"k\"/><line x1=\"110\" y1=\"108\" x2=\"110\" y2=\"166\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"118\" y=\"152\" text-anchor=\"start\" class=\"to\">weight (4/3)πa³ρg</text><line x1=\"100\" y1=\"74\" x2=\"100\" y2=\"48\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"92\" y=\"54\" text-anchor=\"end\" class=\"tn\">upthrust</text><text x=\"92\" y=\"70\" text-anchor=\"end\" class=\"ts\">(4/3)πa³σg</text><line x1=\"120\" y1=\"74\" x2=\"120\" y2=\"42\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"128\" y=\"50\" text-anchor=\"start\" class=\"tn\">drag 6πηav</text><text x=\"128\" y=\"66\" text-anchor=\"start\" class=\"ts\">grows with v</text></svg>",
          "cap": "Weight down; upthrust and drag up"
        },
        {
          "move": "Reason",
          "think": "At the start $v = 0$, so there is no drag and the ball speeds up. As $v$ grows, the drag grows, so the net force shrinks. At some speed the forces balance; after that there is no acceleration and the speed stays fixed.",
          "write": "Terminal velocity: net force $= 0$",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"18\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"280\" y=\"166\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"46\" y=\"22\" text-anchor=\"start\" class=\"ts\">v</text><line x1=\"40\" y1=\"48\" x2=\"280\" y2=\"48\" class=\"m d\"/><path d=\"M40 150 C80 80 120 56 270 51\" class=\"a\"/><text x=\"36\" y=\"52\" text-anchor=\"end\" class=\"tn\">vₜ</text><text x=\"110\" y=\"106\" text-anchor=\"start\" class=\"ts\">drag grows, net force shrinks</text></svg>",
          "cap": "Speed rises, then levels off at the terminal velocity"
        },
        {
          "move": "Do",
          "think": "Set weight equal to upthrust plus drag and solve for $v$. One power of $a$ and the $\\pi$ cancel.",
          "write": "$6\\pi\\eta a v_t = \\frac{4}{3}\\pi a^3 (\\rho - \\sigma) g \\Rightarrow v_t = \\dfrac{2a^2(\\rho - \\sigma)g}{9\\eta}$"
        },
        {
          "move": "Do",
          "think": "Now the numbers, with $a$ in metres: 2.0 mm is $2.0 \\times 10^{-3}$ m, and $\\rho - \\sigma = 7.4 \\times 10^{3}$ kg/m³.",
          "write": "$v_t = \\dfrac{2 \\times (2.0 \\times 10^{-3})^2 \\times 7.4 \\times 10^{3} \\times 9.8}{9 \\times 0.99} = 6.5 \\times 10^{-2}$ m/s"
        },
        {
          "move": "Check",
          "think": "Units: m² (kg/m³)(m/s²) / (Pa s) $=$ m/s. A few centimetres a second through thick oil is sensible. And if the ball were less dense than the liquid, $\\rho - \\sigma$ would be negative and $v_t$ would point upward, like an air bubble rising through water. The formula handles that too.",
          "write": "Unit m/s; $v_t \\propto a^2$ ✓"
        }
      ],
      "answer": "$v_t = \\dfrac{2a^2(\\rho - \\sigma)g}{9\\eta}$. For the copper ball in oil, $v_t \\approx 6.5$ cm/s.",
      "carry": "When a force grows with speed, the body speeds up until the forces balance. Set the net force to zero at that moment and solve: that is the steady speed.",
      "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"110\" y=\"20\" width=\"80\" height=\"150\" class=\"fo\"/><rect x=\"110\" y=\"20\" width=\"80\" height=\"150\" class=\"k1\"/><circle cx=\"150\" cy=\"66\" r=\"9\" class=\"fs\"/><circle cx=\"150\" cy=\"66\" r=\"9\" class=\"k\"/><line x1=\"150\" y1=\"80\" x2=\"150\" y2=\"116\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"104\" text-anchor=\"start\" class=\"to\">v</text><text x=\"102\" y=\"40\" text-anchor=\"end\" class=\"tn\">oil: σ, η</text><text x=\"200\" y=\"62\" text-anchor=\"start\" class=\"ts\">ball: radius a,</text><text x=\"200\" y=\"76\" text-anchor=\"start\" class=\"ts\">density ρ</text><text x=\"150\" y=\"184\" text-anchor=\"middle\" class=\"ts\">released from rest</text></svg>",
      "cap": "A ball falling through oil"
    },
    {
      "title": "Where does the jet land?",
      "level": "JEE Main · HOTS",
      "q": "An open tank standing on level ground is filled with water to a height $H = 2.0$ m. A small hole is made in its side at a depth $h = 0.50$ m below the water surface. (a) How far from the tank does the jet hit the ground? (b) At what depth should the hole be for the jet to land farthest away? Take $g = 9.8$ m/s².",
      "hard": "Two chapters meet: the speed comes from Bernoulli, but the landing point comes from projectile motion. And the best hole is neither at the top, where the jet is slow, nor at the bottom, where it has no time to travel.",
      "steps": [
        {
          "move": "Picture",
          "think": "The jet leaves the hole horizontally. The hole is $h$ below the surface and $H - h$ above the ground. Depth sets the speed; height above the ground sets the time of flight.",
          "write": "Depth of hole $h = 0.50$ m, height above ground $H - h = 1.5$ m"
        },
        {
          "move": "Recall",
          "think": "Torricelli's law from Bernoulli between the free surface and the hole. Then a horizontal throw: time to fall a height $y$ is $\\sqrt{2y/g}$.",
          "write": "$v = \\sqrt{2gh}$, $t = \\sqrt{\\dfrac{2(H - h)}{g}}$, $R = v t$"
        },
        {
          "move": "Do",
          "think": "Multiply the two and simplify: the $g$ cancels.",
          "write": "$R = \\sqrt{2gh} \\times \\sqrt{\\dfrac{2(H - h)}{g}} = 2\\sqrt{h(H - h)} = 2\\sqrt{0.50 \\times 1.5} = 1.73$ m"
        },
        {
          "move": "Idea",
          "think": "For the largest $R$ I need the largest product $h(H - h)$. The two factors always add up to $H$. Two numbers with a fixed sum have the largest product when they are equal.",
          "write": "Largest when $h = H - h$, that is $h = H/2 = 1.0$ m",
          "fig": "<svg viewBox=\"0 0 300 178\"><line x1=\"40\" y1=\"150\" x2=\"285\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"285\" y=\"166\" text-anchor=\"end\" class=\"ts\">h (m)</text><text x=\"46\" y=\"19\" text-anchor=\"start\" class=\"ts\">R (m)</text><path d=\"M40 150 A100 100 0 0 1 240 150\" class=\"a\"/><line x1=\"90\" y1=\"63.4\" x2=\"190\" y2=\"63.4\" class=\"m d\"/><circle cx=\"90\" cy=\"63.4\" r=\"3.5\" class=\"dot\"/><circle cx=\"190\" cy=\"63.4\" r=\"3.5\" class=\"dot\"/><circle cx=\"140\" cy=\"50\" r=\"3.5\" class=\"dot\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"150\" class=\"m d\"/><text x=\"140\" y=\"40\" text-anchor=\"middle\" class=\"tg\">largest: 2.0 m at h = 1.0</text><text x=\"115\" y=\"80\" text-anchor=\"middle\" class=\"ts\">equal R</text><text x=\"90\" y=\"166\" text-anchor=\"middle\" class=\"ts\">0.5</text><text x=\"140\" y=\"166\" text-anchor=\"middle\" class=\"ts\">1.0</text><text x=\"190\" y=\"166\" text-anchor=\"middle\" class=\"ts\">1.5</text><text x=\"240\" y=\"166\" text-anchor=\"middle\" class=\"ts\">2.0</text></svg>",
          "cap": "Range against depth of the hole, for H = 2.0 m"
        },
        {
          "move": "Do",
          "think": "Put $h = H/2$ back in.",
          "write": "$R_{max} = 2\\sqrt{\\dfrac{H}{2} \\times \\dfrac{H}{2}} = H = 2.0$ m"
        },
        {
          "move": "Check",
          "think": "Extreme cases: a hole at the surface ($h = 0$) gives no speed and $R = 0$; a hole at the very bottom ($h = H$) gives no fall time and $R = 0$. So a best depth in between makes sense. Also, swapping $h$ and $H - h$ gives the same $R$: holes at 0.5 m and 1.5 m below the surface throw water to the same spot.",
          "write": "$R = 0$ at both ends, largest in the middle ✓",
          "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"70\" y=\"40\" width=\"60\" height=\"130\" class=\"fn\"/><path d=\"M70 28V170H130V28\" class=\"k\"/><line x1=\"70\" y1=\"40\" x2=\"130\" y2=\"40\" class=\"k1\"/><line x1=\"10\" y1=\"170\" x2=\"290\" y2=\"170\" class=\"k\"/><line x1=\"19\" y1=\"170\" x2=\"13\" y2=\"177\" class=\"m\"/><line x1=\"28\" y1=\"170\" x2=\"22\" y2=\"177\" class=\"m\"/><line x1=\"37\" y1=\"170\" x2=\"31\" y2=\"177\" class=\"m\"/><line x1=\"46\" y1=\"170\" x2=\"40\" y2=\"177\" class=\"m\"/><line x1=\"55\" y1=\"170\" x2=\"49\" y2=\"177\" class=\"m\"/><line x1=\"64\" y1=\"170\" x2=\"58\" y2=\"177\" class=\"m\"/><line x1=\"73\" y1=\"170\" x2=\"67\" y2=\"177\" class=\"m\"/><line x1=\"82\" y1=\"170\" x2=\"76\" y2=\"177\" class=\"m\"/><line x1=\"91\" y1=\"170\" x2=\"85\" y2=\"177\" class=\"m\"/><line x1=\"100\" y1=\"170\" x2=\"94\" y2=\"177\" class=\"m\"/><line x1=\"109\" y1=\"170\" x2=\"103\" y2=\"177\" class=\"m\"/><line x1=\"118\" y1=\"170\" x2=\"112\" y2=\"177\" class=\"m\"/><line x1=\"127\" y1=\"170\" x2=\"121\" y2=\"177\" class=\"m\"/><line x1=\"136\" y1=\"170\" x2=\"130\" y2=\"177\" class=\"m\"/><line x1=\"145\" y1=\"170\" x2=\"139\" y2=\"177\" class=\"m\"/><line x1=\"154\" y1=\"170\" x2=\"148\" y2=\"177\" class=\"m\"/><line x1=\"163\" y1=\"170\" x2=\"157\" y2=\"177\" class=\"m\"/><line x1=\"172\" y1=\"170\" x2=\"166\" y2=\"177\" class=\"m\"/><line x1=\"181\" y1=\"170\" x2=\"175\" y2=\"177\" class=\"m\"/><line x1=\"190\" y1=\"170\" x2=\"184\" y2=\"177\" class=\"m\"/><line x1=\"199\" y1=\"170\" x2=\"193\" y2=\"177\" class=\"m\"/><line x1=\"208\" y1=\"170\" x2=\"202\" y2=\"177\" class=\"m\"/><line x1=\"217\" y1=\"170\" x2=\"211\" y2=\"177\" class=\"m\"/><line x1=\"226\" y1=\"170\" x2=\"220\" y2=\"177\" class=\"m\"/><line x1=\"235\" y1=\"170\" x2=\"229\" y2=\"177\" class=\"m\"/><line x1=\"244\" y1=\"170\" x2=\"238\" y2=\"177\" class=\"m\"/><line x1=\"253\" y1=\"170\" x2=\"247\" y2=\"177\" class=\"m\"/><line x1=\"262\" y1=\"170\" x2=\"256\" y2=\"177\" class=\"m\"/><line x1=\"271\" y1=\"170\" x2=\"265\" y2=\"177\" class=\"m\"/><line x1=\"280\" y1=\"170\" x2=\"274\" y2=\"177\" class=\"m\"/><line x1=\"289\" y1=\"170\" x2=\"283\" y2=\"177\" class=\"m\"/><path d=\"M130 72.5 Q186.3 72.5 242.6 170\" class=\"a\"/><path d=\"M130 137.5 Q186.3 137.5 242.6 170\" class=\"a\"/><circle cx=\"242.6\" cy=\"170\" r=\"4\" class=\"dot\"/><text x=\"290\" y=\"150\" text-anchor=\"end\" class=\"tg\">same R</text><text x=\"62\" y=\"76\" text-anchor=\"end\" class=\"ts\">0.50 m</text><text x=\"62\" y=\"141\" text-anchor=\"end\" class=\"ts\">1.5 m</text><text x=\"100\" y=\"16\" text-anchor=\"middle\" class=\"ts\">depth of each hole</text></svg>",
          "cap": "Holes 0.50 m and 1.5 m deep throw water to the same spot"
        }
      ],
      "answer": "(a) The jet lands $2\\sqrt{h(H - h)} \\approx 1.7$ m from the tank (speed 3.1 m/s, time of flight 0.55 s). (b) The range is greatest, equal to $H = 2.0$ m, when the hole is halfway down, at $h = H/2 = 1.0$ m.",
      "carry": "When a question joins two chapters, use each law for its own part (Bernoulli for the speed, projectile motion for the path), then combine. Test the answer at the two extreme cases.",
      "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"70\" y=\"40\" width=\"60\" height=\"130\" class=\"fn\"/><path d=\"M70 28V170H130V28\" class=\"k\"/><line x1=\"70\" y1=\"40\" x2=\"130\" y2=\"40\" class=\"k1\"/><line x1=\"10\" y1=\"170\" x2=\"290\" y2=\"170\" class=\"k\"/><line x1=\"19\" y1=\"170\" x2=\"13\" y2=\"177\" class=\"m\"/><line x1=\"28\" y1=\"170\" x2=\"22\" y2=\"177\" class=\"m\"/><line x1=\"37\" y1=\"170\" x2=\"31\" y2=\"177\" class=\"m\"/><line x1=\"46\" y1=\"170\" x2=\"40\" y2=\"177\" class=\"m\"/><line x1=\"55\" y1=\"170\" x2=\"49\" y2=\"177\" class=\"m\"/><line x1=\"64\" y1=\"170\" x2=\"58\" y2=\"177\" class=\"m\"/><line x1=\"73\" y1=\"170\" x2=\"67\" y2=\"177\" class=\"m\"/><line x1=\"82\" y1=\"170\" x2=\"76\" y2=\"177\" class=\"m\"/><line x1=\"91\" y1=\"170\" x2=\"85\" y2=\"177\" class=\"m\"/><line x1=\"100\" y1=\"170\" x2=\"94\" y2=\"177\" class=\"m\"/><line x1=\"109\" y1=\"170\" x2=\"103\" y2=\"177\" class=\"m\"/><line x1=\"118\" y1=\"170\" x2=\"112\" y2=\"177\" class=\"m\"/><line x1=\"127\" y1=\"170\" x2=\"121\" y2=\"177\" class=\"m\"/><line x1=\"136\" y1=\"170\" x2=\"130\" y2=\"177\" class=\"m\"/><line x1=\"145\" y1=\"170\" x2=\"139\" y2=\"177\" class=\"m\"/><line x1=\"154\" y1=\"170\" x2=\"148\" y2=\"177\" class=\"m\"/><line x1=\"163\" y1=\"170\" x2=\"157\" y2=\"177\" class=\"m\"/><line x1=\"172\" y1=\"170\" x2=\"166\" y2=\"177\" class=\"m\"/><line x1=\"181\" y1=\"170\" x2=\"175\" y2=\"177\" class=\"m\"/><line x1=\"190\" y1=\"170\" x2=\"184\" y2=\"177\" class=\"m\"/><line x1=\"199\" y1=\"170\" x2=\"193\" y2=\"177\" class=\"m\"/><line x1=\"208\" y1=\"170\" x2=\"202\" y2=\"177\" class=\"m\"/><line x1=\"217\" y1=\"170\" x2=\"211\" y2=\"177\" class=\"m\"/><line x1=\"226\" y1=\"170\" x2=\"220\" y2=\"177\" class=\"m\"/><line x1=\"235\" y1=\"170\" x2=\"229\" y2=\"177\" class=\"m\"/><line x1=\"244\" y1=\"170\" x2=\"238\" y2=\"177\" class=\"m\"/><line x1=\"253\" y1=\"170\" x2=\"247\" y2=\"177\" class=\"m\"/><line x1=\"262\" y1=\"170\" x2=\"256\" y2=\"177\" class=\"m\"/><line x1=\"271\" y1=\"170\" x2=\"265\" y2=\"177\" class=\"m\"/><line x1=\"280\" y1=\"170\" x2=\"274\" y2=\"177\" class=\"m\"/><line x1=\"289\" y1=\"170\" x2=\"283\" y2=\"177\" class=\"m\"/><path d=\"M56 40V170 M52 40h8 M52 170h8\" class=\"k1\"/><text x=\"50\" y=\"108\" text-anchor=\"end\" class=\"tn\">H</text><path d=\"M84 40V72.5 M80 40h8 M80 72.5h8\" class=\"k1\"/><text x=\"90\" y=\"60\" text-anchor=\"start\" class=\"tn\">h</text><path d=\"M130 72.5 Q186.3 72.5 242.6 170\" class=\"a\"/><path d=\"M130 188H242.6 M130 184v8 M242.6 184v8\" class=\"k1\"/><text x=\"250\" y=\"192\" text-anchor=\"start\" class=\"to\">R?</text><text x=\"290\" y=\"20\" text-anchor=\"end\" class=\"ts\">H = 2.0 m, h = 0.50 m</text></svg>",
      "cap": "Hole 0.50 m below the surface of 2.0 m of water"
    }
  ],
  "stuck": [
    {
      "move": "Draw a column and its forces",
      "how": "Take a small cylinder of the fluid and draw the forces on it: pressure on the top, pressure on the bottom, its weight. At rest, they balance.",
      "eg": "A column of height $h$ and area $A$: $P A = P_a A + \\rho g h A$, so $P = P_a + \\rho g h$.",
      "fig": "<svg viewBox=\"0 0 260 170\"><rect x=\"110\" y=\"50\" width=\"60\" height=\"80\" class=\"fn\"/><rect x=\"110\" y=\"50\" width=\"60\" height=\"80\" class=\"k1\"/><line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"30\" text-anchor=\"start\" class=\"to\">Pₐ A</text><line x1=\"140\" y1=\"160\" x2=\"140\" y2=\"134\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"148\" y=\"156\" text-anchor=\"start\" class=\"tn\">P A</text><line x1=\"140\" y1=\"76\" x2=\"140\" y2=\"104\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"178\" y=\"94\" text-anchor=\"start\" class=\"tn\">weight</text><text x=\"178\" y=\"108\" text-anchor=\"start\" class=\"tn\">ρghA</text><path d=\"M96 50V130 M92 50h8 M92 130h8\" class=\"k1\"/><text x=\"90\" y=\"94\" text-anchor=\"end\" class=\"tn\">h</text></svg>",
      "cap": "The pressures and the weight on a column balance"
    },
    {
      "move": "Pick one level and equate",
      "how": "In one connected liquid at rest, every point on the same level has the same pressure. Choose a level that passes through a point you know.",
      "eg": "In a U-tube with two liquids, equate the pressures at the level of the surface where they meet: $\\rho_1 g h_1 = \\rho_2 g h_2$.",
      "fig": "<svg viewBox=\"0 0 260 195\"><polygon points=\"60,110 84,110 84,140 150,140 150,66 174,66 174,164 60,164\" class=\"fn\"/><rect x=\"60\" y=\"50\" width=\"24\" height=\"60\" class=\"fo\"/><path d=\"M60 30V164H174V30 M84 30V140H150V30\" class=\"k\"/><line x1=\"40\" y1=\"110\" x2=\"200\" y2=\"110\" class=\"m d\"/><path d=\"M48 50V110 M44 50h8 M44 110h8\" class=\"k1\"/><text x=\"42\" y=\"84\" text-anchor=\"end\" class=\"tn\">h₁</text><path d=\"M186 66V110 M182 66h8 M182 110h8\" class=\"k1\"/><text x=\"194\" y=\"92\" text-anchor=\"start\" class=\"tn\">h₂</text><text x=\"72\" y=\"24\" text-anchor=\"middle\" class=\"to\">oil</text><text x=\"117\" y=\"157\" text-anchor=\"middle\" class=\"ts\">water</text><text x=\"204\" y=\"114\" text-anchor=\"start\" class=\"ts\">equal P</text><text x=\"130\" y=\"188\" text-anchor=\"middle\" class=\"tn\">ρ₁ g h₁ = ρ₂ g h₂</text></svg>",
      "cap": "Equate pressures on the level of the interface"
    },
    {
      "move": "Test with units",
      "how": "If you cannot recall a formula, check its units, or build it from the quantities it can depend on.",
      "eg": "Stokes' drag $6\\pi\\eta a v$: Pa s $\\times$ m $\\times$ m/s $=$ (N/m²)(m²) $=$ N. It is a force, as it must be.",
      "fig": "<svg viewBox=\"0 0 260 100\"><rect x=\"4\" y=\"14\" width=\"40\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"24\" y=\"35\" text-anchor=\"middle\" class=\"tn\">6π</text><text x=\"24\" y=\"51\" text-anchor=\"middle\" class=\"ts\">no unit</text><text x=\"52\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"60\" y=\"14\" width=\"44\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"82\" y=\"35\" text-anchor=\"middle\" class=\"tn\">η</text><text x=\"82\" y=\"51\" text-anchor=\"middle\" class=\"ts\">Pa s</text><text x=\"112\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"120\" y=\"14\" width=\"34\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"137\" y=\"35\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"137\" y=\"51\" text-anchor=\"middle\" class=\"ts\">m</text><text x=\"162\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"170\" y=\"14\" width=\"44\" height=\"48\" rx=\"8\" class=\"fn\"/><text x=\"192\" y=\"35\" text-anchor=\"middle\" class=\"tn\">v</text><text x=\"192\" y=\"51\" text-anchor=\"middle\" class=\"ts\">m/s</text><text x=\"222\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"230\" y=\"14\" width=\"26\" height=\"48\" rx=\"8\" class=\"fg\"/><text x=\"243\" y=\"44\" text-anchor=\"middle\" class=\"tg\">N</text><text x=\"130\" y=\"88\" text-anchor=\"middle\" class=\"tn\">(N/m²)(s)(m)(m/s) = N</text></svg>",
      "cap": "The units of Stokes' drag come out as newtons"
    },
    {
      "move": "Try an extreme case",
      "how": "Set a speed to zero, a depth to zero or a radius to zero. The answer must make sense there.",
      "eg": "Put $v = 0$ everywhere in Bernoulli's equation and it becomes $P_1 - P_2 = \\rho g (h_2 - h_1)$: the pressure-at-depth law.",
      "fig": "<svg viewBox=\"0 0 260 130\"><text x=\"130\" y=\"28\" text-anchor=\"middle\" class=\"tn\">P + ½ρv² + ρgh = const</text><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"138\" y=\"60\" text-anchor=\"start\" class=\"to\">set v = 0</text><text x=\"130\" y=\"94\" text-anchor=\"middle\" class=\"tg\">P + ρgh = const</text><text x=\"130\" y=\"116\" text-anchor=\"middle\" class=\"ts\">the pressure-at-depth law</text></svg>",
      "cap": "With v = 0, Bernoulli gives the pressure at a depth"
    },
    {
      "move": "What goes in must come out",
      "how": "For a liquid in steady flow, the volume passing each cross-section per second is the same. Use this before anything else.",
      "eg": "Water falling from a tap speeds up, so the stream gets narrower as it falls: $A v$ stays the same.",
      "fig": "<svg viewBox=\"0 0 260 180\"><rect x=\"90\" y=\"10\" width=\"60\" height=\"14\" rx=\"3\" class=\"fs\"/><rect x=\"90\" y=\"10\" width=\"60\" height=\"14\" rx=\"3\" class=\"k\"/><rect x=\"110\" y=\"24\" width=\"20\" height=\"10\" class=\"fs\"/><rect x=\"110\" y=\"24\" width=\"20\" height=\"10\" class=\"k\"/><polygon points=\"112,34 128,34 123,150 117,150\" class=\"fn\"/><polygon points=\"112,34 128,34 123,150 117,150\" class=\"k1\"/><line x1=\"150\" y1=\"46\" x2=\"150\" y2=\"62\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"58\" text-anchor=\"start\" class=\"ts\">slow, wide</text><line x1=\"150\" y1=\"112\" x2=\"150\" y2=\"148\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"136\" text-anchor=\"start\" class=\"ts\">fast, narrow</text><text x=\"130\" y=\"172\" text-anchor=\"middle\" class=\"tn\">A₁v₁ = A₂v₂</text></svg>",
      "cap": "The falling stream speeds up and gets narrower"
    },
    {
      "move": "Borrow a solved pattern",
      "how": "Ask which simple motion this looks like and reuse its result.",
      "eg": "The jet from a hole at depth $h$ moves at $\\sqrt{2gh}$: the same speed as a stone dropped from the water surface to the hole.",
      "fig": "<svg viewBox=\"0 0 260 175\"><circle cx=\"60\" cy=\"30\" r=\"6\" class=\"dot\"/><line x1=\"60\" y1=\"36\" x2=\"60\" y2=\"110\" class=\"m d\"/><line x1=\"60\" y1=\"110\" x2=\"60\" y2=\"140\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"68\" y=\"134\" text-anchor=\"start\" class=\"to\">√(2gh)</text><path d=\"M40 30V110 M36 30h8 M36 110h8\" class=\"k1\"/><text x=\"34\" y=\"74\" text-anchor=\"end\" class=\"tn\">h</text><rect x=\"140\" y=\"30\" width=\"60\" height=\"120\" class=\"fn\"/><path d=\"M140 18V150H200V18\" class=\"k\"/><line x1=\"140\" y1=\"30\" x2=\"200\" y2=\"30\" class=\"k1\"/><path d=\"M156 30V110 M152 30h8 M152 110h8\" class=\"k1\"/><text x=\"162\" y=\"74\" text-anchor=\"start\" class=\"tn\">h</text><line x1=\"200\" y1=\"110\" x2=\"236\" y2=\"110\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"236\" y=\"128\" text-anchor=\"middle\" class=\"to\">√(2gh)</text><text x=\"130\" y=\"168\" text-anchor=\"middle\" class=\"tn\">Same drop h, same speed</text></svg>",
      "cap": "A jet from depth h moves like a stone dropped through h"
    }
  ],
  "checks": [
    "Absolute pressure $= P_a + \\rho g h$; gauge pressure leaves out $P_a$. Every 10 m of water adds about 1 atm.",
    "Use the radius, not the diameter, in $\\pi r^2$, in $6\\pi\\eta a v$ and in $h = \\dfrac{2S\\cos\\theta}{\\rho g a}$.",
    "Count the surfaces: a drop or an air bubble in a liquid has excess pressure $2S/r$, a soap bubble $4S/r$.",
    "In Bernoulli's equation measure heights vertically and keep every term in pascals (J/m³)."
  ],
  "life": {
    "examples": [
      {
        "title": "Narrow opening, fast flow",
        "q": "Water leaves a hose of diameter 2.0 cm at 1.0 m/s. What is its speed through a nozzle of diameter 0.50 cm?",
        "life": "Covering part of the mouth of a garden hose with your thumb makes the water shoot out faster and farther.",
        "solve": "The real thing says: a smaller opening gives a faster stream. Prove it: continuity, $A_1 v_1 = A_2 v_2$, so $v_2 = 1.0 \\times (2.0/0.50)^2 = 16$ m/s.",
        "cap": "The same water per second through a smaller opening must move faster",
        "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"20\" y=\"60\" width=\"130\" height=\"36\" class=\"fn\"/><path d=\"M20 60H150 M20 96H150\" class=\"k\"/><ellipse cx=\"152\" cy=\"72\" rx=\"8\" ry=\"14\" class=\"fo\"/><ellipse cx=\"152\" cy=\"72\" rx=\"8\" ry=\"14\" class=\"a\"/><line x1=\"40\" y1=\"78\" x2=\"100\" y2=\"78\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"158\" y1=\"92\" x2=\"286\" y2=\"92\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"225\" y=\"82\" text-anchor=\"middle\" class=\"to\">16 m/s</text><text x=\"85\" y=\"50\" text-anchor=\"middle\" class=\"ts\">d = 2.0 cm, v = 1.0 m/s</text><text x=\"152\" y=\"120\" text-anchor=\"middle\" class=\"ts\">thumb leaves 0.50 cm</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"tn\">A₁v₁ = A₂v₂</text></svg>"
      },
      {
        "title": "Pascal's law multiplies force",
        "q": "The two pistons of a hydraulic lift have radii 5.0 cm and 15 cm. What force on the small piston lifts a car of mass 1350 kg?",
        "life": "At a car service station, a mechanic raises a whole car on a hydraulic lift, and a hydraulic jack lets one person lift a car with a hand lever.",
        "solve": "The real thing says: a small force can hold a large load. Prove it: the same pressure acts on both pistons, so $F_1 = F_2 \\dfrac{A_1}{A_2} = 1350 \\times 9.8 \\times \\dfrac{1}{9} = 1470$ N.",
        "cap": "The same pressure on both pistons; the area ratio is 9",
        "fig": "<svg viewBox=\"0 0 300 190\"><polygon points=\"40,80 60,80 60,140 150,140 150,100 210,100 210,160 40,160\" class=\"fn\"/><path d=\"M40 62V160H210V92 M60 62V140H150V92\" class=\"k\"/><rect x=\"40\" y=\"72\" width=\"20\" height=\"8\" class=\"fs\"/><rect x=\"40\" y=\"72\" width=\"20\" height=\"8\" class=\"k\"/><rect x=\"150\" y=\"92\" width=\"60\" height=\"8\" class=\"fs\"/><rect x=\"150\" y=\"92\" width=\"60\" height=\"8\" class=\"k\"/><line x1=\"50\" y1=\"38\" x2=\"50\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"58\" y=\"48\" text-anchor=\"start\" class=\"to\">F₁ = ?</text><rect x=\"152\" y=\"66\" width=\"56\" height=\"18\" rx=\"4\" class=\"fs\"/><rect x=\"152\" y=\"66\" width=\"56\" height=\"18\" rx=\"4\" class=\"k\"/><polygon points=\"162,66 170,54 192,54 200,66\" class=\"fs\"/><polygon points=\"162,66 170,54 192,54 200,66\" class=\"k\"/><circle cx=\"164\" cy=\"87\" r=\"5\" class=\"fw\"/><circle cx=\"164\" cy=\"87\" r=\"5\" class=\"k\"/><circle cx=\"196\" cy=\"87\" r=\"5\" class=\"fw\"/><circle cx=\"196\" cy=\"87\" r=\"5\" class=\"k\"/><text x=\"216\" y=\"60\" text-anchor=\"start\" class=\"tn\">1350 kg</text><text x=\"100\" y=\"154\" text-anchor=\"middle\" class=\"ts\">oil</text><text x=\"50\" y=\"178\" text-anchor=\"middle\" class=\"ts\">r = 5.0 cm</text><text x=\"180\" y=\"178\" text-anchor=\"middle\" class=\"ts\">r = 15 cm</text></svg>"
      },
      {
        "title": "Capillary rise",
        "q": "Water rises 3.0 cm in a clean glass capillary of radius 0.50 mm. How high will it rise in a tube of radius 0.25 mm?",
        "life": "The cotton wick of an oil lamp (diya) draws oil up to the flame through the narrow gaps between its fibres.",
        "solve": "The real thing says: narrow channels pull liquid up. Prove it: $h = \\dfrac{2S\\cos\\theta}{\\rho g a}$, so $h a$ is constant for the same liquid and glass. Half the radius gives twice the height: 6.0 cm.",
        "cap": "Oil climbs the wick through its narrow gaps",
        "fig": "<svg viewBox=\"0 0 300 180\"><path d=\"M60 100 Q150 150 240 100 Z\" class=\"fo\"/><path d=\"M60 100 Q150 150 240 100 Z\" class=\"k\"/><line x1=\"128\" y1=\"120\" x2=\"164\" y2=\"72\" class=\"k w3\"/><polygon points=\"160,72 172,72 176,54 166,30 156,54\" class=\"dot\"/><line x1=\"116\" y1=\"108\" x2=\"146\" y2=\"68\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"186\" y=\"60\" text-anchor=\"start\" class=\"to\">oil rises</text><text x=\"186\" y=\"76\" text-anchor=\"start\" class=\"ts\">through narrow</text><text x=\"186\" y=\"90\" text-anchor=\"start\" class=\"ts\">gaps in the wick</text><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"tn\">h ∝ 1/a: narrower gaps, higher rise</text></svg>"
      }
    ]
  }
};
