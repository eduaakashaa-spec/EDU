/* Physics Studio (Class 11), Chapter 4 Laws of Motion: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch4",
  "model": {
    "name": "One body, its forces, F = ma on each axis",
    "idea": "Every problem in this chapter is solved the same way. Choose one body, draw every force acting on it and nothing else, lay one axis along its acceleration, write $F_{net} = ma$ along each axis, then link the bodies through the string, the contact or the conserved momentum.",
    "steps": [
      {
        "k": "Pick the body",
        "ask": "Whose motion do I want, and what touches it?",
        "tip": "Forces come from contact (normal force, friction, tension, a push) and from gravity. Nothing else."
      },
      {
        "k": "Draw only the forces on it",
        "ask": "Which forces act on this body, not by it?",
        "tip": "Never add $ma$ or a \"centripetal force\" as an extra arrow, and never draw a force this body exerts on something else."
      },
      {
        "k": "Choose the axes",
        "ask": "Which way will it accelerate?",
        "tip": "Put one axis along the acceleration: along the slope on an incline, horizontal (towards the centre) on a banked turn."
      },
      {
        "k": "Write F = ma on each axis",
        "ask": "What is the net force along each axis?",
        "tip": "Along the axis with no acceleration the forces balance. Along the other, net force $= ma$."
      },
      {
        "k": "Link and check",
        "ask": "What ties the bodies together, and is the answer sensible?",
        "tip": "A light string has one tension and joined bodies share one acceleration. Test a special case: $\\mu = 0$, $\\theta = 0$, or one mass zero."
      }
    ],
    "cues": [
      [
        "reading of a weighing machine in a lift",
        "the machine reads the normal force: $N = m(g + a)$ for upward acceleration"
      ],
      [
        "blocks joined by a string over a pulley",
        "one free-body diagram for each block, the same tension, the same size of acceleration"
      ],
      [
        "just about to slide",
        "static friction has reached its limit: $f = \\mu_s N$"
      ],
      [
        "turning on a level or banked road",
        "the net horizontal force towards the centre must be $\\frac{mv^2}{r}$; friction and the tilted normal force supply it"
      ],
      [
        "explosion, recoil or collision",
        "no external force along that direction, so total momentum is conserved"
      ],
      [
        "a large force for a short time",
        "impulse $= F\\Delta t = \\Delta p$, so $F_{avg} = \\frac{\\Delta p}{\\Delta t}$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><polygon points=\"20,175 250,175 250,42.2\" class=\"fs\"/><polygon points=\"20,175 250,175 250,42.2\" class=\"k1\"/><polygon points=\"120.3,117.1 149.7,100.1 132.7,70.7 103.3,87.7\" class=\"fn\"/><polygon points=\"120.3,117.1 149.7,100.1 132.7,70.7 103.3,87.7\" class=\"k\"/><line x1=\"126.5\" y1=\"93.9\" x2=\"126.5\" y2=\"155.9\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"132.5\" y=\"153.9\" text-anchor=\"start\" class=\"tn\">mg</text><line x1=\"126.5\" y1=\"93.9\" x2=\"97.5\" y2=\"43.7\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"93.5\" y=\"43.7\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"141.2\" y1=\"85.4\" x2=\"180.2\" y2=\"62.9\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"182.2\" y=\"54.9\" text-anchor=\"start\" class=\"to\">f</text><path d=\"M54 175 A34 34 0 0 0 49.4 158\" class=\"m\"/><text x=\"60\" y=\"168\" text-anchor=\"start\" class=\"ts\">30°</text><text x=\"246\" y=\"118\" text-anchor=\"end\" class=\"tn\">ΣF along: ma</text><text x=\"246\" y=\"138\" text-anchor=\"end\" class=\"tn\">ΣF across: 0</text></svg>",
    "cap": "One body, only the forces on it, axes along the motion"
  },
  "critical": [
    {
      "type": "real",
      "q": "Why is it easy to walk on a dry road but very hard to walk on ice?",
      "hint": "When you take a step, which way does your foot push on the ground? Then, by the third law, which way does the ground push on you, and what kind of force is that?",
      "answer": "To walk, your foot pushes backward on the ground. By the third law the ground pushes forward on your foot, and this forward push is friction. On a dry road friction can be large, so you get a good forward push. Ice has very little friction, so your foot slips backward and the ground can give you almost no forward force."
    },
    {
      "type": "flaw",
      "q": "A horse argues: \"When I pull the cart, the cart pulls me back with an equal and opposite force. The two cancel, so we can never move.\" Find the flaw.",
      "hint": "On which body does each of the two forces act? Forces can cancel only if they act on the same body.",
      "answer": "The pull of the horse acts on the cart and the pull of the cart acts on the horse. They act on different bodies, so they never cancel. The cart moves if the horse's pull on it is more than the friction on the cart. The horse moves forward because the ground pushes it forward (friction on its hooves) with a force larger than the cart's backward pull on it.",
      "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"10\" y1=\"100\" x2=\"280\" y2=\"100\" class=\"k1\"/><rect x=\"170\" y=\"50\" width=\"90\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"170\" y=\"50\" width=\"90\" height=\"44\" rx=\"6\" class=\"k\"/><text x=\"215\" y=\"76\" text-anchor=\"middle\" class=\"tn\">horse</text><rect x=\"20\" y=\"56\" width=\"80\" height=\"38\" rx=\"4\" class=\"fn\"/><rect x=\"20\" y=\"56\" width=\"80\" height=\"38\" rx=\"4\" class=\"k\"/><circle cx=\"40\" cy=\"100\" r=\"8\" class=\"k1\"/><circle cx=\"80\" cy=\"100\" r=\"8\" class=\"k1\"/><text x=\"60\" y=\"80\" text-anchor=\"middle\" class=\"tn\">cart</text><line x1=\"100\" y1=\"72\" x2=\"170\" y2=\"72\" class=\"k1\"/><line x1=\"104\" y1=\"46\" x2=\"140\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"112\" y=\"36\" text-anchor=\"start\" class=\"to\">on cart</text><line x1=\"166\" y1=\"118\" x2=\"130\" y2=\"118\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"176\" y=\"122\" text-anchor=\"start\" class=\"tn\">on horse</text></svg>",
      "cap": "Each pull acts on a different body"
    },
    {
      "type": "why",
      "q": "Why is it easier to pull a heavy roller with the handle tilted up than to push it with the handle tilted down at the same angle?",
      "hint": "Split your force into a horizontal part and a vertical part. In each case, does the vertical part add to the normal force from the ground or take away from it?",
      "answer": "When you pull at an angle $\\theta$ above the horizontal, the vertical part $F\\sin\\theta$ lifts a little, so the normal force becomes $mg - F\\sin\\theta$. When you push at $\\theta$ below the horizontal, it presses down, so the normal force is $mg + F\\sin\\theta$. Friction is proportional to the normal force, so pulling meets less friction and is easier.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"k1\"/><circle cx=\"60\" cy=\"100\" r=\"20\" class=\"fs\"/><circle cx=\"60\" cy=\"100\" r=\"20\" class=\"k\"/><line x1=\"60\" y1=\"100\" x2=\"120\" y2=\"66\" class=\"k w3\"/><line x1=\"120\" y1=\"66\" x2=\"146\" y2=\"51\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"50\" text-anchor=\"start\" class=\"to\">F</text><text x=\"70\" y=\"142\" text-anchor=\"middle\" class=\"tn\">pull</text><circle cx=\"240\" cy=\"100\" r=\"20\" class=\"fs\"/><circle cx=\"240\" cy=\"100\" r=\"20\" class=\"k\"/><line x1=\"240\" y1=\"100\" x2=\"180\" y2=\"66\" class=\"k w3\"/><line x1=\"166\" y1=\"58\" x2=\"192\" y2=\"73\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"196\" y=\"62\" text-anchor=\"start\" class=\"to\">F</text><text x=\"240\" y=\"142\" text-anchor=\"middle\" class=\"tn\">push</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Which is easier?</text></svg>",
      "cap": "Same force F at the same angle: pulled up, or pushed down"
    },
    {
      "type": "predict",
      "q": "A 60 kg person stands on a weighing machine in a lift. Predict the reading in newtons when the lift (a) moves up at constant speed, (b) accelerates downward at 2 m/s², (c) falls freely. ($g = 9.8$ m/s².)",
      "hint": "The machine reads the normal force $N$ on the person. Draw the two forces on the person, take upward positive and write $N - mg = ma$.",
      "answer": "(a) Constant speed means $a = 0$, so $N = mg = 588$ N, the true weight. (b) $a = -2$ m/s², so $N = m(g - 2) = 60 \\times 7.8 = 468$ N: the person feels lighter. (c) $a = -g$, so $N = 0$: the machine reads zero, and the person feels weightless although gravity still acts.",
      "fig": "<svg viewBox=\"0 0 280 180\"><rect x=\"60\" y=\"15\" width=\"120\" height=\"150\" class=\"fw\"/><rect x=\"60\" y=\"15\" width=\"120\" height=\"150\" class=\"k\"/><rect x=\"90\" y=\"145\" width=\"60\" height=\"12\" rx=\"2\" class=\"fn\"/><rect x=\"90\" y=\"145\" width=\"60\" height=\"12\" rx=\"2\" class=\"k1\"/><text x=\"120\" y=\"176\" text-anchor=\"middle\" class=\"ts\">machine reads N</text><circle cx=\"120\" cy=\"70\" r=\"10\" class=\"fs\"/><circle cx=\"120\" cy=\"70\" r=\"10\" class=\"k1\"/><rect x=\"108\" y=\"82\" width=\"24\" height=\"40\" rx=\"4\" class=\"fs\"/><rect x=\"108\" y=\"82\" width=\"24\" height=\"40\" rx=\"4\" class=\"k1\"/><line x1=\"114\" y1=\"122\" x2=\"114\" y2=\"145\" class=\"k1\"/><line x1=\"126\" y1=\"122\" x2=\"126\" y2=\"145\" class=\"k1\"/><line x1=\"215\" y1=\"60\" x2=\"215\" y2=\"110\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"223\" y=\"90\" text-anchor=\"start\" class=\"to\">a</text><text x=\"200\" y=\"30\" text-anchor=\"start\" class=\"tn\">60 kg</text></svg>",
      "cap": "A person on a weighing machine in a lift"
    },
    {
      "type": "compare",
      "q": "It takes a big push to start a heavy almirah sliding, but a smaller push keeps it sliding. Compare static and kinetic friction to explain this.",
      "hint": "Which kind of friction acts before the almirah starts moving, and how large can it get? Which kind acts once it slides?",
      "answer": "Before it moves, static friction adjusts to match your push, up to its limit $\\mu_s N$; you must exceed this limit to start it. Once it slides, kinetic friction $\\mu_k N$ acts, and $\\mu_k$ is less than $\\mu_s$ for the same surfaces. So a smaller force is enough to keep it moving at a steady speed.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"10\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k1\"/><rect x=\"110\" y=\"30\" width=\"70\" height=\"80\" rx=\"3\" class=\"fs\"/><rect x=\"110\" y=\"30\" width=\"70\" height=\"80\" rx=\"3\" class=\"k\"/><line x1=\"145\" y1=\"30\" x2=\"145\" y2=\"110\" class=\"k1\"/><line x1=\"50\" y1=\"70\" x2=\"106\" y2=\"70\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"50\" y=\"60\" text-anchor=\"start\" class=\"tn\">push</text><line x1=\"178\" y1=\"120\" x2=\"130\" y2=\"120\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"186\" y=\"124\" text-anchor=\"start\" class=\"to\">friction?</text><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"ts\">almirah</text></svg>",
      "cap": "Starting it versus keeping it going"
    },
    {
      "type": "whatif",
      "q": "A road curve is banked for a speed $v_0$, so that at $v_0$ no friction is needed. What if a car takes the curve more slowly than $v_0$? Which way does friction act on it?",
      "hint": "At a low speed the car needs less force towards the centre than the tilted normal force gives. Which way would it tend to slide if the road were perfectly smooth?",
      "answer": "Up the slope. At a lower speed the needed inward force $\\frac{mv^2}{r}$ is smaller, and the horizontal part of the normal force is more than enough, so on a smooth road the car would slide down and inward. Friction opposes this tendency, so it acts up the slope. Above $v_0$ the car tends to slide outward and up, so friction acts down the slope.",
      "fig": "<svg viewBox=\"0 0 290 160\"><polygon points=\"20,140 270,140 270,50\" class=\"fs\"/><polygon points=\"20,140 270,140 270,50\" class=\"k1\"/><polygon points=\"140,96.8 181.4,81.9 175.3,65 133.9,79.9\" class=\"fn\"/><polygon points=\"140,96.8 181.4,81.9 175.3,65 133.9,79.9\" class=\"k\"/><path d=\"M60 140 A40 40 0 0 0 57.6 126.3\" class=\"m\"/><text x=\"66\" y=\"134\" text-anchor=\"start\" class=\"ts\">θ</text><line x1=\"110\" y1=\"30\" x2=\"40\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"76\" y=\"22\" text-anchor=\"middle\" class=\"ts\">to centre</text><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"tn\">v less than v₀</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"to\">friction: up or down the slope?</text></svg>",
      "cap": "A banked curve, taken slower than its design speed"
    },
    {
      "type": "predict",
      "q": "A ball of mass $m$ hits a wall at speed $u$. In one case it stops dead; in another it bounces straight back at speed $u$. If the contact time is the same, predict in which case the wall feels the larger average force.",
      "hint": "Momentum is a vector. Find the change in momentum of the ball in each case, taking the direction towards the wall as positive.",
      "answer": "The bounce. If it stops, the change in momentum is $0 - mu$, of size $mu$. If it bounces back, it changes from $+mu$ to $-mu$, of size $2mu$. With the same contact time, average force $= \\frac{\\Delta p}{\\Delta t}$, so the bouncing ball pushes on the wall with twice the force.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"250\" y=\"10\" width=\"14\" height=\"130\" class=\"fs\"/><rect x=\"250\" y=\"10\" width=\"14\" height=\"130\" class=\"k\"/><circle cx=\"200\" cy=\"40\" r=\"7\" class=\"fo\"/><circle cx=\"200\" cy=\"40\" r=\"7\" class=\"a\"/><line x1=\"120\" y1=\"40\" x2=\"188\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tn\">u</text><text x=\"60\" y=\"44\" text-anchor=\"middle\" class=\"tn\">(a) stops</text><circle cx=\"200\" cy=\"106\" r=\"7\" class=\"fo\"/><circle cx=\"200\" cy=\"106\" r=\"7\" class=\"a\"/><line x1=\"120\" y1=\"96\" x2=\"188\" y2=\"96\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"188\" y1=\"118\" x2=\"120\" y2=\"118\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"88\" text-anchor=\"middle\" class=\"tn\">u</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"to\">u back</text><text x=\"60\" y=\"110\" text-anchor=\"middle\" class=\"tn\">(b) bounces</text></svg>",
      "cap": "Same ball, same contact time, two endings"
    },
    {
      "type": "why",
      "q": "Why do standing passengers in a bus fall forward when the bus brakes suddenly?",
      "hint": "Which part of the passenger is made to slow down with the bus, and by what force? What does the rest of the body tend to do?",
      "answer": "Friction from the floor slows the passenger's feet along with the bus. The upper body has no such force acting on it at once, so by inertia (the first law) it keeps moving forward at the old speed. The feet slow down and the upper body does not, so the passenger tips forward."
    }
  ],
  "worked": [
    {
      "title": "Block on a rough table pulled by a hanging block",
      "level": "Board 3 marks · JEE Main",
      "q": "A 4 kg block on a horizontal table is tied by a light string, passing over a smooth pulley at the edge of the table, to a 2 kg block hanging freely. The coefficient of friction between the 4 kg block and the table is 0.2 (take it for both static and kinetic friction). Find the acceleration of the blocks and the tension in the string. Take $g = 9.8$ m/s².",
      "hard": "Two bodies, two directions and friction. Students often treat the tension as equal to the hanging weight, or forget to check that the blocks move at all.",
      "steps": [
        {
          "move": "Picture",
          "think": "Draw each block on its own. The 4 kg block: tension $T$ forward, friction $f$ backward, weight and normal force up and down. The 2 kg block: tension $T$ up, weight $2g$ down.",
          "write": "4 kg: $N = 4g = 39.2$ N, $f = \\mu N$. 2 kg: $T$ up, $19.6$ N down.",
          "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"60\" width=\"60\" height=\"36\" rx=\"3\" class=\"fn\"/><rect x=\"40\" y=\"60\" width=\"60\" height=\"36\" rx=\"3\" class=\"k\"/><text x=\"70\" y=\"82\" text-anchor=\"middle\" class=\"tn\">4 kg</text><line x1=\"100\" y1=\"78\" x2=\"150\" y2=\"78\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"156\" y=\"82\" text-anchor=\"start\" class=\"tn\">T</text><line x1=\"40\" y1=\"78\" x2=\"10\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"14\" y=\"68\" text-anchor=\"start\" class=\"to\">f</text><line x1=\"70\" y1=\"60\" x2=\"70\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"78\" y=\"30\" text-anchor=\"start\" class=\"tn\">N</text><line x1=\"70\" y1=\"96\" x2=\"70\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"78\" y=\"136\" text-anchor=\"start\" class=\"tn\">39.2 N</text><rect x=\"220\" y=\"70\" width=\"40\" height=\"32\" rx=\"3\" class=\"fo\"/><rect x=\"220\" y=\"70\" width=\"40\" height=\"32\" rx=\"3\" class=\"a\"/><text x=\"240\" y=\"91\" text-anchor=\"middle\" class=\"to\">2 kg</text><line x1=\"240\" y1=\"70\" x2=\"240\" y2=\"26\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"248\" y=\"36\" text-anchor=\"start\" class=\"tn\">T</text><line x1=\"240\" y1=\"102\" x2=\"240\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"232\" y=\"146\" text-anchor=\"end\" class=\"tn\">19.6 N</text></svg>",
          "cap": "Separate free-body diagrams, one per block"
        },
        {
          "move": "Reason",
          "think": "Will it move at all? The hanging weight pulls with 19.6 N. The most friction the table can give is $0.2 \\times 39.2 = 7.84$ N. 19.6 is more, so the blocks slide and kinetic friction is 7.84 N.",
          "write": "$19.6$ N $\\gt \\mu_s N = 7.84$ N, so it moves; $f = 7.84$ N.",
          "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"20\" y=\"20\" width=\"200\" height=\"22\" class=\"fo\"/><rect x=\"20\" y=\"20\" width=\"200\" height=\"22\" class=\"a\"/><text x=\"120\" y=\"36\" text-anchor=\"middle\" class=\"to\">pull of 2 kg: 19.6 N</text><rect x=\"20\" y=\"60\" width=\"80\" height=\"22\" class=\"fn\"/><rect x=\"20\" y=\"60\" width=\"80\" height=\"22\" class=\"k1\"/><text x=\"108\" y=\"76\" text-anchor=\"start\" class=\"tn\">max friction 7.84 N</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"tg\">so the blocks slide</text></svg>",
          "cap": "The pull beats the most friction the table can give"
        },
        {
          "move": "Plan",
          "think": "A light string over a smooth pulley: the same $T$ on both blocks, and the same size of acceleration $a$. Take the direction of motion as positive for each block.",
          "write": "4 kg: $T - 7.84 = 4a$. 2 kg: $19.6 - T = 2a$."
        },
        {
          "move": "Do",
          "think": "Add the two equations: $T$ cancels, leaving the net driving force over the total mass.",
          "write": "$19.6 - 7.84 = 6a \\Rightarrow a = \\frac{11.76}{6} = 1.96$ m/s²"
        },
        {
          "move": "Do",
          "think": "Tension from the hanging block's equation.",
          "write": "$T = 2(9.8 - 1.96) = 15.68$ N $\\approx 15.7$ N"
        },
        {
          "move": "Check",
          "think": "Use the other block: $T - f = 15.68 - 7.84 = 7.84$ N, and $4a = 7.84$ N. They agree. Also $T$ is less than the hanging weight 19.6 N, as it must be, because the hanging block accelerates downward.",
          "write": "$15.68 - 7.84 = 4 \\times 1.96$ ✓; $T \\lt 19.6$ N ✓"
        }
      ],
      "answer": "Acceleration $= 1.96$ m/s²; tension $\\approx 15.7$ N (exactly 15.68 N).",
      "carry": "Draw a separate free-body diagram for each body, check whether static friction can hold it before using kinetic friction, and remember that the tension in a moving system is not equal to the hanging weight.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"10\" y=\"70\" width=\"200\" height=\"12\" class=\"fs\"/><rect x=\"10\" y=\"70\" width=\"200\" height=\"12\" class=\"k\"/><line x1=\"30\" y1=\"82\" x2=\"30\" y2=\"165\" class=\"k1\"/><line x1=\"190\" y1=\"82\" x2=\"190\" y2=\"165\" class=\"k1\"/><rect x=\"60\" y=\"36\" width=\"60\" height=\"34\" rx=\"3\" class=\"fn\"/><rect x=\"60\" y=\"36\" width=\"60\" height=\"34\" rx=\"3\" class=\"k\"/><text x=\"90\" y=\"58\" text-anchor=\"middle\" class=\"tn\">4 kg</text><circle cx=\"222\" cy=\"62\" r=\"12\" class=\"fw\"/><circle cx=\"222\" cy=\"62\" r=\"12\" class=\"k\"/><line x1=\"120\" y1=\"50\" x2=\"222\" y2=\"50\" class=\"k1\"/><line x1=\"234\" y1=\"62\" x2=\"234\" y2=\"110\" class=\"k1\"/><rect x=\"216\" y=\"110\" width=\"36\" height=\"30\" rx=\"3\" class=\"fo\"/><rect x=\"216\" y=\"110\" width=\"36\" height=\"30\" rx=\"3\" class=\"a\"/><text x=\"234\" y=\"130\" text-anchor=\"middle\" class=\"to\">2 kg</text><text x=\"90\" y=\"100\" text-anchor=\"middle\" class=\"ts\">μ = 0.2</text></svg>",
      "cap": "4 kg on a rough table, 2 kg hanging over a smooth pulley"
    },
    {
      "title": "Greatest safe speed on a banked road",
      "level": "Board 5 marks (derivation + NCERT example)",
      "q": "A road of radius $r$ is banked at angle $\\theta$, and the coefficient of static friction is $\\mu_s$. Derive the greatest safe speed. Then find the optimum speed (no friction needed) and the greatest speed for $r = 300$ m, $\\theta = 15^\\circ$, $\\mu_s = 0.2$, $g = 9.8$ m/s².",
      "hard": "The forces are tilted, friction can point up or down the slope, and the usual habit of resolving along the slope gives a wrong normal force here. The key is to resolve along the acceleration.",
      "steps": [
        {
          "move": "Picture",
          "think": "At the greatest speed the car tends to slide up and outward, so friction acts down the slope. Forces: weight $mg$ down, normal force $N$ perpendicular to the road, friction $f$ down the slope.",
          "write": "Forces on the car: $mg$, $N$ (tilted inward by $\\theta$), $f = \\mu_s N$ down the slope.",
          "fig": "<svg viewBox=\"0 0 290 170\"><polygon points=\"30,150 270,150 270,63\" class=\"fs\"/><polygon points=\"30,150 270,150 270,63\" class=\"k1\"/><circle cx=\"170\" cy=\"104\" r=\"5\" class=\"dot\"/><line x1=\"170\" y1=\"104\" x2=\"170\" y2=\"160\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"176\" y=\"160\" text-anchor=\"start\" class=\"tn\">mg</text><line x1=\"170\" y1=\"104\" x2=\"149.5\" y2=\"47.6\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"146\" y=\"46\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"170\" y1=\"104\" x2=\"113.6\" y2=\"124.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"108\" y=\"136\" text-anchor=\"end\" class=\"to\">f</text><path d=\"M70 150 A40 40 0 0 0 67.6 136.3\" class=\"m\"/><text x=\"76\" y=\"144\" text-anchor=\"start\" class=\"ts\">θ</text></svg>",
          "cap": "At the greatest speed, friction acts down the slope"
        },
        {
          "move": "Plan",
          "think": "The car moves in a horizontal circle, so its acceleration $\\frac{v^2}{r}$ is horizontal, towards the centre. Resolve horizontally and vertically, not along the slope.",
          "write": "Vertical: $N\\cos\\theta = mg + f\\sin\\theta$. Horizontal: $N\\sin\\theta + f\\cos\\theta = \\frac{mv^2}{r}$.",
          "fig": "<svg viewBox=\"0 0 290 170\"><circle cx=\"150\" cy=\"100\" r=\"5\" class=\"dot\"/><line x1=\"150\" y1=\"100\" x2=\"131.9\" y2=\"32.4\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"128\" y=\"36\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"32\" class=\"m d\" marker-end=\"url(#am)\"/><text x=\"156\" y=\"44\" text-anchor=\"start\" class=\"ts\">N cos θ</text><line x1=\"150\" y1=\"100\" x2=\"132\" y2=\"100\" class=\"m d\" marker-end=\"url(#am)\"/><line x1=\"110\" y1=\"162\" x2=\"40\" y2=\"162\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"110\" y=\"154\" text-anchor=\"middle\" class=\"tg\">a = v²/r to the centre</text><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"156\" y=\"136\" text-anchor=\"start\" class=\"tn\">mg</text><text x=\"126\" y=\"116\" text-anchor=\"end\" class=\"ts\">N sin θ</text></svg>",
          "cap": "Resolve along the acceleration: horizontal and vertical"
        },
        {
          "move": "Do",
          "think": "Put $f = \\mu_s N$, then divide the horizontal equation by the vertical one so that $N$ and $m$ cancel.",
          "write": "$\\frac{v^2}{rg} = \\frac{\\sin\\theta + \\mu_s\\cos\\theta}{\\cos\\theta - \\mu_s\\sin\\theta} \\Rightarrow v_{max} = \\sqrt{\\dfrac{rg(\\mu_s + \\tan\\theta)}{1 - \\mu_s\\tan\\theta}}$"
        },
        {
          "move": "Idea",
          "think": "The optimum speed is when no friction is needed: just put $\\mu_s = 0$.",
          "write": "$v_0 = \\sqrt{rg\\tan\\theta}$"
        },
        {
          "move": "Do",
          "think": "Numbers: $\\tan 15^\\circ = 0.268$, $rg = 2940$ m²/s².",
          "write": "$v_0 = \\sqrt{2940 \\times 0.268} = \\sqrt{788} = 28.1$ m/s. $v_{max} = \\sqrt{\\frac{2940 \\times 0.468}{1 - 0.0536}} = \\sqrt{1454} = 38.1$ m/s"
        },
        {
          "move": "Check",
          "think": "Special case $\\theta = 0$: the formula becomes $\\sqrt{\\mu_s rg}$, the level-road result. And $v_{max}$ is bigger than $v_0$, as friction now helps. In km/h, 38.1 m/s is about 137 km/h, a fast racetrack speed: sensible.",
          "write": "$\\theta = 0 \\Rightarrow v_{max} = \\sqrt{\\mu_s rg}$ ✓; $38.1 \\gt 28.1$ ✓"
        }
      ],
      "answer": "$v_{max} = \\sqrt{\\dfrac{rg(\\mu_s + \\tan\\theta)}{1 - \\mu_s\\tan\\theta}}$. For the given track, the optimum speed is about 28.1 m/s and the greatest safe speed about 38.1 m/s.",
      "carry": "For circular motion, resolve along the acceleration (towards the centre) and perpendicular to it. Decide the direction of friction from which way the body would slip without it.",
      "fig": "<svg viewBox=\"0 0 290 160\"><polygon points=\"30,140 270,140 270,54\" class=\"fs\"/><polygon points=\"30,140 270,140 270,54\" class=\"k1\"/><polygon points=\"150,97 191.4,82.2 186,67.1 144.6,81.9\" class=\"fn\"/><polygon points=\"150,97 191.4,82.2 186,67.1 144.6,81.9\" class=\"k\"/><path d=\"M70 140 A40 40 0 0 0 67.6 126.3\" class=\"m\"/><text x=\"76\" y=\"134\" text-anchor=\"start\" class=\"ts\">θ</text><line x1=\"120\" y1=\"30\" x2=\"40\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"22\" text-anchor=\"middle\" class=\"ts\">centre</text><text x=\"200\" y=\"28\" text-anchor=\"middle\" class=\"tn\">r = 300 m, θ = 15°</text><text x=\"200\" y=\"46\" text-anchor=\"middle\" class=\"tn\">μₛ = 0.2</text></svg>",
      "cap": "Cross-section of the banked road; the centre is to the left"
    },
    {
      "title": "A shell explodes into three equal pieces",
      "level": "JEE Main",
      "q": "A shell at rest explodes into three pieces of equal mass. Two of them fly off at right angles to each other, each with speed $v$. Find the speed and the direction of the third piece.",
      "hard": "Momentum must be added as vectors, and there are no forces given at all. Students who add speeds instead of vectors get $2v$, which is wrong.",
      "steps": [
        {
          "move": "Read",
          "think": "At rest before, so the total momentum is zero. The explosion forces are internal, so the total momentum is still zero just after.",
          "write": "$\\vec p_1 + \\vec p_2 + \\vec p_3 = 0$"
        },
        {
          "move": "Picture",
          "think": "Let each piece have mass $m$. Put piece 1 along x and piece 2 along y.",
          "write": "$\\vec p_1 = mv\\,\\hat i$, $\\vec p_2 = mv\\,\\hat j$",
          "fig": "<svg viewBox=\"0 0 260 160\"><circle cx=\"110\" cy=\"100\" r=\"6\" class=\"dot\"/><line x1=\"110\" y1=\"100\" x2=\"200\" y2=\"100\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"204\" y=\"104\" text-anchor=\"start\" class=\"tn\">mv</text><line x1=\"110\" y1=\"100\" x2=\"110\" y2=\"14\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"118\" y=\"22\" text-anchor=\"start\" class=\"tn\">mv</text><rect x=\"110\" y=\"88\" width=\"12\" height=\"12\" class=\"k1\"/><text x=\"170\" y=\"140\" text-anchor=\"middle\" class=\"to\">third piece?</text></svg>",
          "cap": "Two equal momenta at right angles"
        },
        {
          "move": "Do",
          "think": "Piece 3 must cancel the sum of the other two.",
          "write": "$\\vec p_3 = -mv\\,\\hat i - mv\\,\\hat j$, so $|\\vec p_3| = \\sqrt{2}\\,mv$"
        },
        {
          "move": "Do",
          "think": "Same mass $m$, so divide by $m$ for the speed. The direction is exactly opposite to the resultant of the other two, which is at $45^\\circ$ between them.",
          "write": "$v_3 = \\sqrt{2}\\,v$, at $135^\\circ$ to each of the other two pieces",
          "fig": "<svg viewBox=\"0 0 260 170\"><circle cx=\"130\" cy=\"80\" r=\"6\" class=\"dot\"/><line x1=\"130\" y1=\"80\" x2=\"210\" y2=\"80\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"214\" y=\"84\" text-anchor=\"start\" class=\"tn\">mv</text><line x1=\"130\" y1=\"80\" x2=\"130\" y2=\"10\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"138\" y=\"18\" text-anchor=\"start\" class=\"tn\">mv</text><line x1=\"130\" y1=\"80\" x2=\"50\" y2=\"160\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"62\" y=\"130\" text-anchor=\"end\" class=\"tg\">√2 mv</text><line x1=\"130\" y1=\"80\" x2=\"190\" y2=\"20\" class=\"m d\"/><path d=\"M156 80 A26 26 0 0 1 111.6 98.4\" class=\"m\"/><text x=\"160\" y=\"112\" text-anchor=\"start\" class=\"tn\">135°</text></svg>",
          "cap": "The third momentum closes the triangle: √2 mv, opposite"
        },
        {
          "move": "Check",
          "think": "x parts: $mv - mv = 0$. y parts: $mv - mv = 0$. Closed triangle of momenta ✓. Also $\\sqrt{2}v \\approx 1.41v$ is less than $2v$, as it should be for vectors at an angle.",
          "write": "$\\Sigma p_x = 0$, $\\Sigma p_y = 0$ ✓"
        }
      ],
      "answer": "The third piece moves with speed $\\sqrt{2}\\,v$, along the line bisecting the angle between the other two but in the opposite direction, that is, at $135^\\circ$ to each of them.",
      "carry": "In an explosion or collision, choose the whole system so that the big unknown forces are internal. Then add momenta as vectors, component by component.",
      "fig": "<svg viewBox=\"0 0 280 130\"><circle cx=\"70\" cy=\"65\" r=\"22\" class=\"fs\"/><circle cx=\"70\" cy=\"65\" r=\"22\" class=\"k\"/><text x=\"70\" y=\"104\" text-anchor=\"middle\" class=\"tn\">at rest: p = 0</text><line x1=\"110\" y1=\"65\" x2=\"150\" y2=\"65\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"190\" cy=\"65\" r=\"9\" class=\"fo\"/><circle cx=\"190\" cy=\"65\" r=\"9\" class=\"a\"/><circle cx=\"212\" cy=\"50\" r=\"9\" class=\"fo\"/><circle cx=\"212\" cy=\"50\" r=\"9\" class=\"a\"/><circle cx=\"212\" cy=\"80\" r=\"9\" class=\"fo\"/><circle cx=\"212\" cy=\"80\" r=\"9\" class=\"a\"/><text x=\"205\" y=\"112\" text-anchor=\"middle\" class=\"to\">m, m, m</text></svg>",
      "cap": "At rest, then three equal pieces"
    }
  ],
  "stuck": [
    {
      "move": "Draw the free-body diagram",
      "how": "Draw the body alone, as a dot or a box, and add one arrow for each force on it. Most mistakes vanish once every force is in the picture.",
      "eg": "A block on a rough incline: weight straight down, normal force perpendicular to the slope, friction along the slope opposite to the way it slides or tends to slide.",
      "fig": "<svg viewBox=\"0 0 280 160\"><polygon points=\"20,150 250,150 250,42.7\" class=\"fs\"/><polygon points=\"20,150 250,150 250,42.7\" class=\"k1\"/><polygon points=\"121.4,102.7 148.6,90 135.9,62.8 108.7,75.5\" class=\"fn\"/><polygon points=\"121.4,102.7 148.6,90 135.9,62.8 108.7,75.5\" class=\"k\"/><line x1=\"128.7\" y1=\"82.8\" x2=\"128.7\" y2=\"132.8\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"134.7\" y=\"130.8\" text-anchor=\"start\" class=\"tn\">mg</text><line x1=\"128.7\" y1=\"82.8\" x2=\"107.5\" y2=\"37.5\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"103.5\" y=\"37.5\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"142.3\" y1=\"76.4\" x2=\"178.5\" y2=\"59.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"182.5\" y=\"53.5\" text-anchor=\"start\" class=\"to\">f</text></svg>",
      "cap": "Weight down, N across the slope, friction along it"
    },
    {
      "move": "Choose the system wisely",
      "how": "If the forces between bodies are unknown, take the bodies together as one system. Those forces become internal and drop out.",
      "eg": "A force $F$ pushes two blocks in contact on a smooth floor: as one system, $a = \\frac{F}{m_1 + m_2}$, with no contact force needed.",
      "fig": "<svg viewBox=\"0 0 280 120\"><line x1=\"10\" y1=\"90\" x2=\"270\" y2=\"90\" class=\"k1\"/><rect x=\"90\" y=\"50\" width=\"50\" height=\"40\" rx=\"3\" class=\"fn\"/><rect x=\"90\" y=\"50\" width=\"50\" height=\"40\" rx=\"3\" class=\"k\"/><rect x=\"140\" y=\"60\" width=\"40\" height=\"30\" rx=\"3\" class=\"fs\"/><rect x=\"140\" y=\"60\" width=\"40\" height=\"30\" rx=\"3\" class=\"k\"/><text x=\"115\" y=\"76\" text-anchor=\"middle\" class=\"tn\">m₁</text><text x=\"160\" y=\"80\" text-anchor=\"middle\" class=\"tn\">m₂</text><line x1=\"40\" y1=\"70\" x2=\"86\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"40\" y=\"60\" text-anchor=\"start\" class=\"to\">F</text><rect x=\"84\" y=\"42\" width=\"102\" height=\"54\" rx=\"6\" class=\"m d\"/><text x=\"140\" y=\"114\" text-anchor=\"middle\" class=\"tg\">a = F/(m₁ + m₂)</text></svg>",
      "cap": "Take both blocks as one system"
    },
    {
      "move": "Check the units",
      "how": "Test any result by its units; a wrong formula often fails at once.",
      "eg": "$v = \\sqrt{\\mu rg}$: $\\mu$ has no unit and $rg$ is m × m/s² = m²/s², so the square root is m/s ✓.",
      "fig": "<svg viewBox=\"0 0 280 100\"><text x=\"140\" y=\"34\" text-anchor=\"middle\" class=\"tn\">v = √(μ r g)</text><text x=\"140\" y=\"60\" text-anchor=\"middle\" class=\"ts\">√(m × m/s²) = √(m²/s²) = m/s</text><text x=\"140\" y=\"88\" text-anchor=\"middle\" class=\"tg\">a speed ✓</text></svg>",
      "cap": "μ has no unit, so the speed comes out in m/s"
    },
    {
      "move": "Try an extreme case",
      "how": "Make one mass zero, make the masses equal, or make the angle zero. The answer must make sense there.",
      "eg": "Two masses over a pulley: $a = \\frac{(m_1 - m_2)g}{m_1 + m_2}$. With $m_2 = 0$, $a = g$ (free fall); with $m_1 = m_2$, $a = 0$ ✓.",
      "fig": "<svg viewBox=\"0 0 300 160\"><circle cx=\"70\" cy=\"30\" r=\"12\" class=\"fw\"/><circle cx=\"70\" cy=\"30\" r=\"12\" class=\"k\"/><line x1=\"58\" y1=\"30\" x2=\"58\" y2=\"90\" class=\"k1\"/><line x1=\"82\" y1=\"30\" x2=\"82\" y2=\"70\" class=\"k1\"/><rect x=\"46\" y=\"90\" width=\"24\" height=\"28\" rx=\"2\" class=\"fo\"/><rect x=\"46\" y=\"90\" width=\"24\" height=\"28\" rx=\"2\" class=\"a\"/><rect x=\"72\" y=\"70\" width=\"20\" height=\"22\" rx=\"2\" class=\"fn\"/><rect x=\"72\" y=\"70\" width=\"20\" height=\"22\" rx=\"2\" class=\"k1\"/><text x=\"58\" y=\"134\" text-anchor=\"middle\" class=\"to\">m₁</text><text x=\"98\" y=\"86\" text-anchor=\"start\" class=\"tn\">m₂</text><text x=\"200\" y=\"40\" text-anchor=\"middle\" class=\"tn\">a = (m₁ − m₂)g/(m₁ + m₂)</text><text x=\"200\" y=\"76\" text-anchor=\"middle\" class=\"tg\">m₂ = 0: a = g ✓</text><text x=\"200\" y=\"104\" text-anchor=\"middle\" class=\"tg\">m₁ = m₂: a = 0 ✓</text></svg>",
      "cap": "Test the formula at its extremes"
    },
    {
      "move": "Look for what is conserved",
      "how": "If you do not know the forces, ask what stays constant. With no external force, total momentum is conserved.",
      "eg": "Two skaters at rest push apart: total momentum stays zero, so $m_1v_1 = m_2v_2$ and the lighter skater moves faster.",
      "fig": "<svg viewBox=\"0 0 280 120\"><line x1=\"10\" y1=\"100\" x2=\"270\" y2=\"100\" class=\"k1\"/><circle cx=\"110\" cy=\"60\" r=\"14\" class=\"fs\"/><circle cx=\"110\" cy=\"60\" r=\"14\" class=\"k\"/><circle cx=\"160\" cy=\"64\" r=\"10\" class=\"fo\"/><circle cx=\"160\" cy=\"64\" r=\"10\" class=\"a\"/><line x1=\"94\" y1=\"60\" x2=\"40\" y2=\"60\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"60\" y=\"50\" text-anchor=\"middle\" class=\"tn\">v₁</text><line x1=\"172\" y1=\"64\" x2=\"250\" y2=\"64\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"214\" y=\"54\" text-anchor=\"middle\" class=\"to\">v₂</text><text x=\"140\" y=\"118\" text-anchor=\"middle\" class=\"tg\">m₁v₁ = m₂v₂</text></svg>",
      "cap": "Total momentum stays zero"
    },
    {
      "move": "Tilt the axes to fit the motion",
      "how": "Put one axis along the acceleration. Then one equation is a simple balance and the other is $F = ma$.",
      "eg": "On an incline take axes along and across the slope: $N = mg\\cos\\theta$ and $ma = mg\\sin\\theta - f$.",
      "fig": "<svg viewBox=\"0 0 280 160\"><polygon points=\"20,150 250,150 250,42.7\" class=\"fs\"/><polygon points=\"20,150 250,150 250,42.7\" class=\"k1\"/><polygon points=\"121.4,102.7 148.6,90 135.9,62.8 108.7,75.5\" class=\"fn\"/><polygon points=\"121.4,102.7 148.6,90 135.9,62.8 108.7,75.5\" class=\"k\"/><line x1=\"74.3\" y1=\"108.1\" x2=\"192.1\" y2=\"53.2\" class=\"m d\" marker-end=\"url(#am)\"/><line x1=\"128.7\" y1=\"82.8\" x2=\"105.4\" y2=\"32.9\" class=\"m d\" marker-end=\"url(#am)\"/><text x=\"188.1\" y=\"43.2\" text-anchor=\"middle\" class=\"tn\">x: ma</text><text x=\"99.4\" y=\"28.9\" text-anchor=\"end\" class=\"tn\">y: balance</text></svg>",
      "cap": "Axes along and across the slope"
    }
  ],
  "checks": [
    "Draw only forces that act on the chosen body. An action and its reaction act on different bodies, so they never appear on the same diagram.",
    "Static friction is at most $\\mu_s N$; it equals $\\mu_s N$ only when slipping is just about to start.",
    "The normal force equals $mg$ only on a level surface with no other vertical force and no vertical acceleration.",
    "Units: 1 N = 1 kg m/s², and impulse in N s equals change of momentum in kg m/s."
  ],
  "life": {
    "examples": [
      {
        "title": "Impulse: a longer stop, a smaller force",
        "q": "A 0.15 kg cricket ball moving at 20 m/s is brought to rest. Find the average force on it if it stops in (a) 0.01 s and (b) 0.1 s.",
        "life": "A fielder draws the hands back while catching a fast ball, and a car airbag works the same way: both make the stop take longer, so the force is smaller.",
        "solve": "The real thing says: the same stop spread over a longer time hurts less. Prove it: the change in momentum is fixed, $\\Delta p = 0.15 \\times 20 = 3$ kg m/s. $F_{avg} = \\frac{\\Delta p}{\\Delta t}$: (a) $\\frac{3}{0.01} = 300$ N, (b) $\\frac{3}{0.1} = 30$ N. Ten times the time, one tenth the force.",
        "cap": "Same change of momentum, spread over a longer time",
        "fig": "<svg viewBox=\"0 0 290 140\"><circle cx=\"40\" cy=\"50\" r=\"7\" class=\"fo\"/><circle cx=\"40\" cy=\"50\" r=\"7\" class=\"a\"/><line x1=\"52\" y1=\"50\" x2=\"92\" y2=\"50\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"tn\">20 m/s</text><rect x=\"110\" y=\"30\" width=\"10\" height=\"40\" rx=\"3\" class=\"fn\"/><rect x=\"110\" y=\"30\" width=\"10\" height=\"40\" rx=\"3\" class=\"k1\"/><text x=\"170\" y=\"46\" text-anchor=\"start\" class=\"tr\">0.01 s: 300 N</text><text x=\"170\" y=\"64\" text-anchor=\"start\" class=\"ts\">stiff hands</text><rect x=\"110\" y=\"98\" width=\"10\" height=\"30\" rx=\"3\" class=\"fg\"/><rect x=\"110\" y=\"98\" width=\"10\" height=\"30\" rx=\"3\" class=\"g\"/><line x1=\"124\" y1=\"112\" x2=\"154\" y2=\"112\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"170\" y=\"118\" text-anchor=\"start\" class=\"tg\">0.1 s: 30 N</text><text x=\"170\" y=\"134\" text-anchor=\"start\" class=\"ts\">hands drawn back</text></svg>"
      },
      {
        "title": "Banking a road",
        "q": "At what angle should a curve of radius 100 m be banked so that a car at 20 m/s (72 km/h) needs no friction to take it? ($g = 9.8$ m/s²)",
        "life": "Highway curves and racing tracks are built tilted, with the outer edge higher than the inner edge, so cars can turn without depending only on tyre friction.",
        "solve": "The real thing says: tilt the road so the normal force leans towards the centre. Prove it: with no friction, $N\\cos\\theta = mg$ and $N\\sin\\theta = \\frac{mv^2}{r}$, so $\\tan\\theta = \\frac{v^2}{rg} = \\frac{400}{980} = 0.41$ and $\\theta \\approx 22^\\circ$. Real highways tilt much less and also rely on friction.",
        "cap": "The tilted normal force supplies the push to the centre",
        "fig": "<svg viewBox=\"0 0 290 160\"><polygon points=\"30,140 270,140 270,43\" class=\"fs\"/><polygon points=\"30,140 270,140 270,43\" class=\"k1\"/><circle cx=\"170\" cy=\"83.4\" r=\"5\" class=\"dot\"/><line x1=\"170\" y1=\"83.4\" x2=\"147.5\" y2=\"27.8\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"144\" y=\"34\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"170\" y1=\"83.4\" x2=\"170\" y2=\"132\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"176\" y=\"132\" text-anchor=\"start\" class=\"tn\">mg</text><line x1=\"120\" y1=\"26\" x2=\"40\" y2=\"26\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"80\" y=\"18\" text-anchor=\"middle\" class=\"tg\">to centre</text><path d=\"M70 140 A40 40 0 0 0 67.1 125\" class=\"m\"/><text x=\"76\" y=\"132\" text-anchor=\"start\" class=\"ts\">θ</text><text x=\"222\" y=\"40\" text-anchor=\"middle\" class=\"ts\">outer edge</text></svg>"
      },
      {
        "title": "Recoil: momentum is conserved",
        "q": "A gun of mass 4 kg fires a 20 g bullet at 400 m/s. Find the recoil velocity of the gun.",
        "life": "Let go of a blown-up balloon with its neck open: the air rushes out backwards and the balloon shoots forwards.",
        "solve": "The real thing says: push something back and you move forward. Prove it: before firing the total momentum is zero, so after firing $0.02 \\times 400 + 4V = 0$, giving $V = -2$ m/s. The gun moves back at 2 m/s, opposite to the bullet.",
        "cap": "Air pushed back, balloon pushed forward",
        "fig": "<svg viewBox=\"0 0 290 130\"><ellipse cx=\"160\" cy=\"60\" rx=\"50\" ry=\"32\" class=\"fo\"/><ellipse cx=\"160\" cy=\"60\" rx=\"50\" ry=\"32\" class=\"a\"/><polygon points=\"110,60 100,52 100,68\" class=\"a\"/><line x1=\"96\" y1=\"60\" x2=\"40\" y2=\"60\" class=\"m d\" marker-end=\"url(#am)\"/><text x=\"60\" y=\"48\" text-anchor=\"middle\" class=\"ts\">air</text><line x1=\"214\" y1=\"60\" x2=\"270\" y2=\"60\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"48\" text-anchor=\"middle\" class=\"tn\">balloon</text><text x=\"145\" y=\"116\" text-anchor=\"middle\" class=\"tg\">total momentum stays 0</text></svg>"
      }
    ]
  }
};
