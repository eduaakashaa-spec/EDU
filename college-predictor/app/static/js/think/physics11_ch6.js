/* Physics Studio (Class 11), Chapter 6 System of Particles and Rotational Motion: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). g = 9.8 m/s². */
window.TK = {
  "studio": "physics11",
  "id": "ch6",
  "model": {
    "name": "Centre of mass, axis, lever arm, then copy the straight line",
    "idea": "A body moves in two ways: its centre of mass travels like one particle pushed by the external forces, and the body turns about an axis. For the turning part, name the axis first; then torque, moment of inertia and angular momentum play the parts of force, mass and momentum.",
    "steps": [
      {
        "k": "Fix the system",
        "ask": "What is my system, and where is its centre of mass?",
        "tip": "Internal forces come in equal and opposite pairs, so they never move the centre of mass. Only external forces do."
      },
      {
        "k": "Name the axis",
        "ask": "About which axis or point am I taking torque, moment of inertia and angular momentum?",
        "tip": "In a balance problem choose the point where an unknown force acts: that force then has no torque."
      },
      {
        "k": "Find each lever arm",
        "ask": "How far is each force's line of action from the axis, measured at right angles?",
        "tip": "$\\tau = r_\\perp F$. Give each torque a sign: anticlockwise plus, clockwise minus (or the other way, but keep it)."
      },
      {
        "k": "Copy the straight-line law",
        "ask": "What would this question be for motion along a line?",
        "tip": "Force becomes torque, mass becomes $I$, $v$ becomes $\\omega$, $p$ becomes $L$. With constant $\\alpha$ the equations of motion keep their form."
      },
      {
        "k": "Look for what is conserved",
        "ask": "Is the external force zero? Is the external torque about my axis zero?",
        "tip": "Zero external force: the centre of mass keeps its velocity. Zero external torque: $I\\omega$ stays fixed, even if kinetic energy changes."
      },
      {
        "k": "Check it",
        "ask": "Did I name the axis, use rad/s, and give revolutions if they were asked?",
        "tip": "Torque is in N m, never in joules. Moment of inertia is never negative."
      }
    ],
    "cues": [
      [
        "a person walks on a boat or plank, or a shell explodes in flight",
        "no external horizontal force: the centre of mass stays put, or keeps its old path"
      ],
      [
        "a spinning body changes shape (arms pulled in, a child walks outwards)",
        "no external torque about the axis: $I_1\\omega_1 = I_2\\omega_2$; kinetic energy changes"
      ],
      [
        "a beam, ladder or bar at rest on supports",
        "$\\sum F = 0$ and $\\sum \\tau = 0$; take torques about the point with the most unknowns"
      ],
      [
        "rpm, revolutions, or speeds up steadily",
        "rotational kinematics with constant $\\alpha$; change rpm to rad/s first"
      ],
      [
        "a cord wound on a wheel with a weight hanging from it",
        "$mg - T = ma$, $TR = I\\alpha$ and $a = \\alpha R$ together"
      ],
      [
        "two equal and opposite forces not on one line",
        "a couple: net force zero, but it turns the body"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"30\" y1=\"135\" x2=\"275\" y2=\"55\" class=\"m d\"/><line x1=\"32\" y1=\"125\" x2=\"88\" y2=\"125\" class=\"k\"/><circle cx=\"32\" cy=\"125\" r=\"7\" class=\"fn\"/><circle cx=\"32\" cy=\"125\" r=\"7\" class=\"k1\"/><circle cx=\"88\" cy=\"125\" r=\"7\" class=\"fn\"/><circle cx=\"88\" cy=\"125\" r=\"7\" class=\"k1\"/><circle cx=\"60\" cy=\"125\" r=\"3.5\" class=\"dot\"/><line x1=\"136\" y1=\"120.2\" x2=\"164\" y2=\"71.8\" class=\"k\"/><circle cx=\"136\" cy=\"120.2\" r=\"7\" class=\"fn\"/><circle cx=\"136\" cy=\"120.2\" r=\"7\" class=\"k1\"/><circle cx=\"164\" cy=\"71.8\" r=\"7\" class=\"fn\"/><circle cx=\"164\" cy=\"71.8\" r=\"7\" class=\"k1\"/><circle cx=\"150\" cy=\"96\" r=\"3.5\" class=\"dot\"/><line x1=\"254\" y1=\"90.2\" x2=\"226\" y2=\"41.8\" class=\"k\"/><circle cx=\"254\" cy=\"90.2\" r=\"7\" class=\"fn\"/><circle cx=\"254\" cy=\"90.2\" r=\"7\" class=\"k1\"/><circle cx=\"226\" cy=\"41.8\" r=\"7\" class=\"fn\"/><circle cx=\"226\" cy=\"41.8\" r=\"7\" class=\"k1\"/><circle cx=\"240\" cy=\"66\" r=\"3.5\" class=\"dot\"/><path d=\"M130 60 C130 50 170 50 170 60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"to\">turning: τ = Iα about the axis</text><text x=\"170\" y=\"150\" text-anchor=\"middle\" class=\"tn\">centre of mass: M A = F (external)</text><text x=\"268\" y=\"46\" text-anchor=\"end\" class=\"ts\">path</text></svg>",
    "cap": "The centre of mass glides; the body turns about it"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is a door handle fixed at the edge far from the hinges? Why does the door not move at all if you push on it at the hinge line?",
      "hint": "The turning effect of a force depends on the force and on one distance. Which distance, and what is it for a push at the hinge?",
      "answer": "The turning effect is the torque $\\tau = r_\\perp F$, where $r_\\perp$ is the perpendicular distance from the hinge line to the line of the force. A handle far from the hinges gives a large $r_\\perp$, so a small force gives enough torque. A push at the hinge line has $r_\\perp = 0$, so its torque is zero and the door does not turn, however hard you push.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"120\" class=\"k\"/><line x1=\"40\" y1=\"24\" x2=\"33\" y2=\"31\" class=\"m\"/><line x1=\"40\" y1=\"36\" x2=\"33\" y2=\"43\" class=\"m\"/><line x1=\"40\" y1=\"48\" x2=\"33\" y2=\"55\" class=\"m\"/><line x1=\"40\" y1=\"60\" x2=\"33\" y2=\"67\" class=\"m\"/><line x1=\"40\" y1=\"72\" x2=\"33\" y2=\"79\" class=\"m\"/><line x1=\"40\" y1=\"84\" x2=\"33\" y2=\"91\" class=\"m\"/><line x1=\"40\" y1=\"96\" x2=\"33\" y2=\"103\" class=\"m\"/><line x1=\"40\" y1=\"108\" x2=\"33\" y2=\"115\" class=\"m\"/><circle cx=\"44\" cy=\"70\" r=\"5\" class=\"ink\"/><text x=\"52\" y=\"60\" text-anchor=\"start\" class=\"ts\">hinge</text><rect x=\"44\" y=\"66\" width=\"200\" height=\"8\" rx=\"2\" class=\"fs\"/><rect x=\"44\" y=\"66\" width=\"200\" height=\"8\" rx=\"2\" class=\"k\"/><circle cx=\"232\" cy=\"80\" r=\"4\" class=\"fo\"/><circle cx=\"232\" cy=\"80\" r=\"4\" class=\"k1\"/><text x=\"232\" y=\"58\" text-anchor=\"middle\" class=\"ts\">handle</text><line x1=\"232\" y1=\"130\" x2=\"232\" y2=\"86\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"226\" y=\"128\" text-anchor=\"end\" class=\"to\">push here</text><line x1=\"48\" y1=\"130\" x2=\"48\" y2=\"80\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"56\" y=\"128\" text-anchor=\"start\" class=\"tn\">at the hinge</text></svg>",
      "cap": "A door seen from above: two places to push"
    },
    {
      "type": "predict",
      "q": "A shell fired from level ground would land at a distance $R$. At the top of its path it explodes into two equal pieces. Just after the explosion one piece is at rest, so it falls straight down. Predict where the other piece lands.",
      "hint": "The explosion forces are internal. What does the centre of mass of the two pieces do, and when do the two pieces reach the ground?",
      "answer": "The explosion forces are internal, so the centre of mass keeps to the original path and lands at $R$. Both pieces start at the top with no vertical velocity, so they land together. The first piece falls straight down and lands at $\\frac{R}{2}$. For equal masses the centre of mass is midway between them, so $\\frac{1}{2}\\left(\\frac{R}{2} + x\\right) = R$, giving $x = \\frac{3R}{2}$ from the gun.",
      "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"10\" y1=\"140\" x2=\"290\" y2=\"140\" class=\"k\"/><line x1=\"14\" y1=\"141\" x2=\"7\" y2=\"148\" class=\"m\"/><line x1=\"26\" y1=\"141\" x2=\"19\" y2=\"148\" class=\"m\"/><line x1=\"38\" y1=\"141\" x2=\"31\" y2=\"148\" class=\"m\"/><line x1=\"50\" y1=\"141\" x2=\"43\" y2=\"148\" class=\"m\"/><line x1=\"62\" y1=\"141\" x2=\"55\" y2=\"148\" class=\"m\"/><line x1=\"74\" y1=\"141\" x2=\"67\" y2=\"148\" class=\"m\"/><line x1=\"86\" y1=\"141\" x2=\"79\" y2=\"148\" class=\"m\"/><line x1=\"98\" y1=\"141\" x2=\"91\" y2=\"148\" class=\"m\"/><line x1=\"110\" y1=\"141\" x2=\"103\" y2=\"148\" class=\"m\"/><line x1=\"122\" y1=\"141\" x2=\"115\" y2=\"148\" class=\"m\"/><line x1=\"134\" y1=\"141\" x2=\"127\" y2=\"148\" class=\"m\"/><line x1=\"146\" y1=\"141\" x2=\"139\" y2=\"148\" class=\"m\"/><line x1=\"158\" y1=\"141\" x2=\"151\" y2=\"148\" class=\"m\"/><line x1=\"170\" y1=\"141\" x2=\"163\" y2=\"148\" class=\"m\"/><line x1=\"182\" y1=\"141\" x2=\"175\" y2=\"148\" class=\"m\"/><line x1=\"194\" y1=\"141\" x2=\"187\" y2=\"148\" class=\"m\"/><line x1=\"206\" y1=\"141\" x2=\"199\" y2=\"148\" class=\"m\"/><line x1=\"218\" y1=\"141\" x2=\"211\" y2=\"148\" class=\"m\"/><line x1=\"230\" y1=\"141\" x2=\"223\" y2=\"148\" class=\"m\"/><line x1=\"242\" y1=\"141\" x2=\"235\" y2=\"148\" class=\"m\"/><line x1=\"254\" y1=\"141\" x2=\"247\" y2=\"148\" class=\"m\"/><line x1=\"266\" y1=\"141\" x2=\"259\" y2=\"148\" class=\"m\"/><line x1=\"278\" y1=\"141\" x2=\"271\" y2=\"148\" class=\"m\"/><path d=\"M20 140 Q130 -40 240 140\" class=\"m d\"/><circle cx=\"130\" cy=\"50\" r=\"6\" class=\"dot\"/><text x=\"130\" y=\"36\" text-anchor=\"middle\" class=\"to\">burst</text><line x1=\"130\" y1=\"58\" x2=\"130\" y2=\"136\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"124\" y=\"100\" text-anchor=\"end\" class=\"tn\">piece 1</text><line x1=\"138\" y1=\"50\" x2=\"178\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"184\" y=\"54\" text-anchor=\"start\" class=\"to\">piece 2</text><text x=\"20\" y=\"158\" text-anchor=\"middle\" class=\"ts\">gun</text><text x=\"130\" y=\"158\" text-anchor=\"middle\" class=\"tn\">R/2</text><text x=\"240\" y=\"158\" text-anchor=\"middle\" class=\"ts\">R</text><text x=\"280\" y=\"128\" text-anchor=\"middle\" class=\"to\">?</text></svg>",
      "cap": "The shell bursts at the top; one piece drops straight down"
    },
    {
      "type": "whatif",
      "q": "A child stands at the centre of a turntable that spins freely on a smooth axle. What if the child walks out to the edge? What happens to the spin and to the kinetic energy?",
      "hint": "Is there any external torque about the axle while the child walks? Where is the child's mass now compared with the axis?",
      "answer": "The axle is smooth and gravity acts parallel to the axis, so there is no external torque about the axis and $I\\omega$ stays constant. Walking outwards puts the child's mass farther from the axis, so $I$ grows and $\\omega$ falls: the turntable slows down. The kinetic energy $\\frac{L^2}{2I}$ also falls, because $L$ is fixed and $I$ has grown.",
      "fig": "<svg viewBox=\"0 0 290 160\"><circle cx=\"130\" cy=\"80\" r=\"62\" class=\"fs\"/><circle cx=\"130\" cy=\"80\" r=\"62\" class=\"k\"/><circle cx=\"130\" cy=\"80\" r=\"3\" class=\"ink\"/><circle cx=\"130\" cy=\"80\" r=\"8\" class=\"fo\"/><circle cx=\"130\" cy=\"80\" r=\"8\" class=\"a\"/><line x1=\"142\" y1=\"80\" x2=\"186\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"192\" cy=\"80\" r=\"6\" class=\"fw\"/><circle cx=\"192\" cy=\"80\" r=\"6\" class=\"m d\"/><text x=\"150\" y=\"68\" text-anchor=\"middle\" class=\"to\">walks out</text><path d=\"M85 22 C100 6 160 6 175 22\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"186\" y=\"20\" text-anchor=\"start\" class=\"tn\">ω</text><text x=\"230\" y=\"120\" text-anchor=\"middle\" class=\"t\">ω now?</text></svg>",
      "cap": "A freely spinning turntable, seen from above"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"The centre of mass of a body is always inside the body, at the place where most of its mass is.\" Where is the flaw?",
      "hint": "The centre of mass is a weighted average of positions. Can an average position be in a place where there is no mass? Think of a ring.",
      "answer": "The centre of mass is the mass-weighted average position, $X = \\dfrac{\\sum m_ix_i}{M}$, and an average can fall where there is no mass. For a uniform ring it is at the empty centre; for an L-shaped plate or a boomerang it lies outside the material. It is also not \"where most mass is\": it is a balance point, nearer the heavier parts but not inside them.",
      "fig": "<svg viewBox=\"0 0 280 150\"><circle cx=\"90\" cy=\"75\" r=\"50\" class=\"fw\"/><circle cx=\"90\" cy=\"75\" r=\"50\" class=\"k w4\"/><text x=\"90\" y=\"140\" text-anchor=\"middle\" class=\"ts\">thin uniform ring</text><text x=\"90\" y=\"80\" text-anchor=\"middle\" class=\"to\">?</text><path d=\"M180 30 h24 v70 h50 v24 h-74 z\" class=\"fs\"/><path d=\"M180 30 h24 v70 h50 v24 h-74 z\" class=\"k\"/><text x=\"217\" y=\"140\" text-anchor=\"middle\" class=\"ts\">L-shaped plate</text></svg>",
      "cap": "A uniform ring: where is its centre of mass?"
    },
    {
      "type": "compare",
      "q": "A thin ring and a disc have the same mass and the same radius. Each is spun from rest about its central axis by the same torque until it reaches the same angular speed $\\omega$. Compare the times taken and the kinetic energies.",
      "hint": "Write the moment of inertia of each. Then use $\\tau = I\\alpha$ for the time and $\\frac{1}{2}I\\omega^2$ for the energy.",
      "answer": "The ring has $I = MR^2$ and the disc $I = \\frac{1}{2}MR^2$, because all of the ring's mass is at the rim. With the same torque the ring's angular acceleration is half the disc's, so it takes twice as long to reach $\\omega$. At the same $\\omega$ the ring stores twice the kinetic energy, $\\frac{1}{2}MR^2\\omega^2$ against $\\frac{1}{4}MR^2\\omega^2$, and the torque must do twice the work on it.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"72\" cy=\"70\" r=\"45\" class=\"fw\"/><circle cx=\"72\" cy=\"70\" r=\"45\" class=\"k w4\"/><circle cx=\"72\" cy=\"70\" r=\"3\" class=\"ink\"/><text x=\"72\" y=\"132\" text-anchor=\"middle\" class=\"tn\">ring</text><circle cx=\"228\" cy=\"70\" r=\"45\" class=\"fn\"/><circle cx=\"228\" cy=\"70\" r=\"45\" class=\"k\"/><circle cx=\"228\" cy=\"70\" r=\"3\" class=\"ink\"/><text x=\"228\" y=\"132\" text-anchor=\"middle\" class=\"tn\">disc</text><path d=\"M50 16 C62 8 82 8 94 16\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M206 16 C218 8 238 8 250 16\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"74\" text-anchor=\"middle\" class=\"to\">same τ</text><text x=\"150\" y=\"148\" text-anchor=\"middle\" class=\"t\">Time to reach ω? Energy at ω?</text></svg>",
      "cap": "Same mass, same radius, same torque"
    },
    {
      "type": "why",
      "q": "Why are two conditions needed for a rigid body to be in equilibrium? Give a case where the net force is zero but the body is still not in equilibrium.",
      "hint": "A rigid body can move along a line and it can turn. Think of turning a steering wheel with both hands.",
      "answer": "A rigid body can speed up along a line and it can speed up in turning. $\\sum F = 0$ stops the first; $\\sum \\tau = 0$ stops the second, and neither follows from the other. Turning a steering wheel with both hands applies a couple: equal and opposite forces on opposite sides of the wheel. The net force is zero, but the torques add, so the wheel turns. So equilibrium needs both conditions.",
      "fig": "<svg viewBox=\"0 0 280 160\"><circle cx=\"140\" cy=\"80\" r=\"55\" class=\"fw\"/><circle cx=\"140\" cy=\"80\" r=\"55\" class=\"k w3\"/><line x1=\"85\" y1=\"80\" x2=\"195\" y2=\"80\" class=\"k1\"/><circle cx=\"140\" cy=\"80\" r=\"4\" class=\"ink\"/><line x1=\"85\" y1=\"80\" x2=\"85\" y2=\"130\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"78\" y=\"126\" text-anchor=\"end\" class=\"to\">F</text><line x1=\"195\" y1=\"80\" x2=\"195\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"202\" y=\"36\" text-anchor=\"start\" class=\"to\">F</text><text x=\"140\" y=\"152\" text-anchor=\"middle\" class=\"t\">net force = 0: in equilibrium?</text></svg>",
      "cap": "Two hands on a steering wheel"
    },
    {
      "type": "real",
      "q": "A tightrope walker often carries a long pole held across the body. How does the pole help the walker keep balance?",
      "hint": "A small sideways lean gives a torque that tips the walker about the rope. What does the pole change in $\\tau = I\\alpha$?",
      "answer": "When the walker leans a little, gravity gives a torque that starts to tip them about the rope. A long pole puts mass far from that axis, so it raises the moment of inertia $I$ a lot. For the same torque, $\\alpha = \\frac{\\tau}{I}$ is then much smaller, so the tipping is slow and the walker has time to shift and correct the lean.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"10\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"k1\"/><circle cx=\"150\" cy=\"60\" r=\"8\" class=\"fw\"/><circle cx=\"150\" cy=\"60\" r=\"8\" class=\"k1\"/><line x1=\"150\" y1=\"68\" x2=\"150\" y2=\"98\" class=\"k1\"/><line x1=\"150\" y1=\"98\" x2=\"142\" y2=\"120\" class=\"k1\"/><line x1=\"150\" y1=\"98\" x2=\"158\" y2=\"120\" class=\"k1\"/><line x1=\"150\" y1=\"74\" x2=\"141\" y2=\"52\" class=\"k1\"/><line x1=\"150\" y1=\"74\" x2=\"159\" y2=\"52\" class=\"k1\"/><line x1=\"40\" y1=\"50\" x2=\"260\" y2=\"50\" class=\"k w3\"/><circle cx=\"40\" cy=\"50\" r=\"5\" class=\"fs\"/><circle cx=\"40\" cy=\"50\" r=\"5\" class=\"k1\"/><circle cx=\"260\" cy=\"50\" r=\"5\" class=\"fs\"/><circle cx=\"260\" cy=\"50\" r=\"5\" class=\"k1\"/><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">rope (the axis for tipping)</text><path d=\"M118 40 C112 30 120 18 130 18\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"110\" y=\"22\" text-anchor=\"end\" class=\"ts\">lean</text></svg>",
      "cap": "A walker on a rope with a long pole"
    },
    {
      "type": "predict",
      "q": "Two equal balls joined by a light rod lie on smooth ice. You hit one ball sharply, at right angles to the rod. Predict how the centre of mass moves, and how the rod moves, after the hit.",
      "hint": "After the hit, is there any horizontal external force? Where is the centre of mass, and does the blow pass through it?",
      "answer": "After the hit there is no horizontal external force (the ice is smooth), so the centre of mass, at the middle of the rod, moves in a straight line at constant speed $\\frac{J}{2m}$ in the direction of the blow, where $J$ is the impulse. The blow did not pass through the centre of mass, so it also gave the rod a turning effect: the rod spins at a steady rate about its moving centre. The motion is the centre of mass gliding straight while the rod turns about it.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"70\" y1=\"60\" x2=\"220\" y2=\"60\" class=\"k w3\"/><circle cx=\"70\" cy=\"60\" r=\"12\" class=\"fn\"/><circle cx=\"70\" cy=\"60\" r=\"12\" class=\"k\"/><circle cx=\"220\" cy=\"60\" r=\"12\" class=\"fn\"/><circle cx=\"220\" cy=\"60\" r=\"12\" class=\"k\"/><circle cx=\"145\" cy=\"60\" r=\"4\" class=\"dot\"/><text x=\"145\" y=\"46\" text-anchor=\"middle\" class=\"ts\">centre of mass</text><line x1=\"220\" y1=\"120\" x2=\"220\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"228\" y=\"112\" text-anchor=\"start\" class=\"to\">blow J</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"t\">Motion after the hit?</text></svg>",
      "cap": "A sharp sideways blow on one end, on smooth ice"
    }
  ],
  "worked": [
    {
      "title": "A ladder against a smooth wall",
      "level": "Board 5 marks · JEE Main",
      "q": "A uniform ladder $5.0$ m long and of mass $20$ kg leans against a smooth vertical wall. Its foot is on the floor $3.0$ m from the wall. Find the force of the wall on the ladder and the normal force and friction of the floor. What is the least coefficient of friction that stops it slipping? Take $g = 9.8$ m/s².",
      "hard": "There are three unknown forces in two directions, and torque equations give different-looking answers about different points. The trick is to choose the point that removes the most unknowns.",
      "steps": [
        {
          "move": "Picture",
          "think": "The ladder touches the wall $4.0$ m up, since $3^2 + 4^2 = 5^2$. The wall is smooth, so it can only push horizontally, away from the wall. The floor gives an upward normal force $N$ and a friction $f$ towards the wall. The weight acts at the middle.",
          "write": "Forces: $R$ (wall, horizontal), $N$ and $f$ (floor), $W = 20 \\times 9.8 = 196$ N at the middle.",
          "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"20\" y1=\"170\" x2=\"210\" y2=\"170\" class=\"k\"/><line x1=\"24\" y1=\"171\" x2=\"17\" y2=\"178\" class=\"m\"/><line x1=\"36\" y1=\"171\" x2=\"29\" y2=\"178\" class=\"m\"/><line x1=\"48\" y1=\"171\" x2=\"41\" y2=\"178\" class=\"m\"/><line x1=\"60\" y1=\"171\" x2=\"53\" y2=\"178\" class=\"m\"/><line x1=\"72\" y1=\"171\" x2=\"65\" y2=\"178\" class=\"m\"/><line x1=\"84\" y1=\"171\" x2=\"77\" y2=\"178\" class=\"m\"/><line x1=\"96\" y1=\"171\" x2=\"89\" y2=\"178\" class=\"m\"/><line x1=\"108\" y1=\"171\" x2=\"101\" y2=\"178\" class=\"m\"/><line x1=\"120\" y1=\"171\" x2=\"113\" y2=\"178\" class=\"m\"/><line x1=\"132\" y1=\"171\" x2=\"125\" y2=\"178\" class=\"m\"/><line x1=\"144\" y1=\"171\" x2=\"137\" y2=\"178\" class=\"m\"/><line x1=\"156\" y1=\"171\" x2=\"149\" y2=\"178\" class=\"m\"/><line x1=\"168\" y1=\"171\" x2=\"161\" y2=\"178\" class=\"m\"/><line x1=\"180\" y1=\"171\" x2=\"173\" y2=\"178\" class=\"m\"/><line x1=\"192\" y1=\"171\" x2=\"185\" y2=\"178\" class=\"m\"/><line x1=\"204\" y1=\"171\" x2=\"197\" y2=\"178\" class=\"m\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"170\" class=\"k\"/><line x1=\"200\" y1=\"34\" x2=\"207\" y2=\"41\" class=\"m\"/><line x1=\"200\" y1=\"46\" x2=\"207\" y2=\"53\" class=\"m\"/><line x1=\"200\" y1=\"58\" x2=\"207\" y2=\"65\" class=\"m\"/><line x1=\"200\" y1=\"70\" x2=\"207\" y2=\"77\" class=\"m\"/><line x1=\"200\" y1=\"82\" x2=\"207\" y2=\"89\" class=\"m\"/><line x1=\"200\" y1=\"94\" x2=\"207\" y2=\"101\" class=\"m\"/><line x1=\"200\" y1=\"106\" x2=\"207\" y2=\"113\" class=\"m\"/><line x1=\"200\" y1=\"118\" x2=\"207\" y2=\"125\" class=\"m\"/><line x1=\"200\" y1=\"130\" x2=\"207\" y2=\"137\" class=\"m\"/><line x1=\"200\" y1=\"142\" x2=\"207\" y2=\"149\" class=\"m\"/><line x1=\"200\" y1=\"154\" x2=\"207\" y2=\"161\" class=\"m\"/><line x1=\"200\" y1=\"166\" x2=\"207\" y2=\"173\" class=\"m\"/><line x1=\"110\" y1=\"170\" x2=\"200\" y2=\"50\" class=\"k w3\"/><line x1=\"200\" y1=\"50\" x2=\"160\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"156\" y=\"54\" text-anchor=\"end\" class=\"to\">R</text><line x1=\"155\" y1=\"110\" x2=\"155\" y2=\"158\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"162\" y=\"150\" text-anchor=\"start\" class=\"tr\">W</text><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"120\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"104\" y=\"126\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"110\" y1=\"164\" x2=\"150\" y2=\"164\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"104\" y=\"167\" text-anchor=\"end\" class=\"tn\">f</text><circle cx=\"155\" cy=\"110\" r=\"3.5\" class=\"ink\"/></svg>",
          "cap": "Four forces: wall push R, weight W = 196 N, floor push N, friction f"
        },
        {
          "move": "Plan",
          "think": "If I take torques about the foot, both $N$ and $f$ pass through that point and drop out. Only $R$ and $W$ are left, so one equation gives $R$.",
          "write": "Torques about the foot."
        },
        {
          "move": "Do",
          "think": "The line of $R$ is horizontal, so its lever arm about the foot is the height $4.0$ m. The weight is vertical, at the middle, so its lever arm is half the horizontal distance: $1.5$ m. The two torques turn opposite ways.",
          "write": "$R \\times 4.0 = 196 \\times 1.5$, so $R = 73.5$ N",
          "fig": "<svg viewBox=\"0 0 300 205\"><line x1=\"20\" y1=\"170\" x2=\"210\" y2=\"170\" class=\"k\"/><line x1=\"24\" y1=\"171\" x2=\"17\" y2=\"178\" class=\"m\"/><line x1=\"36\" y1=\"171\" x2=\"29\" y2=\"178\" class=\"m\"/><line x1=\"48\" y1=\"171\" x2=\"41\" y2=\"178\" class=\"m\"/><line x1=\"60\" y1=\"171\" x2=\"53\" y2=\"178\" class=\"m\"/><line x1=\"72\" y1=\"171\" x2=\"65\" y2=\"178\" class=\"m\"/><line x1=\"84\" y1=\"171\" x2=\"77\" y2=\"178\" class=\"m\"/><line x1=\"96\" y1=\"171\" x2=\"89\" y2=\"178\" class=\"m\"/><line x1=\"108\" y1=\"171\" x2=\"101\" y2=\"178\" class=\"m\"/><line x1=\"120\" y1=\"171\" x2=\"113\" y2=\"178\" class=\"m\"/><line x1=\"132\" y1=\"171\" x2=\"125\" y2=\"178\" class=\"m\"/><line x1=\"144\" y1=\"171\" x2=\"137\" y2=\"178\" class=\"m\"/><line x1=\"156\" y1=\"171\" x2=\"149\" y2=\"178\" class=\"m\"/><line x1=\"168\" y1=\"171\" x2=\"161\" y2=\"178\" class=\"m\"/><line x1=\"180\" y1=\"171\" x2=\"173\" y2=\"178\" class=\"m\"/><line x1=\"192\" y1=\"171\" x2=\"185\" y2=\"178\" class=\"m\"/><line x1=\"204\" y1=\"171\" x2=\"197\" y2=\"178\" class=\"m\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"170\" class=\"k\"/><line x1=\"200\" y1=\"34\" x2=\"207\" y2=\"41\" class=\"m\"/><line x1=\"200\" y1=\"46\" x2=\"207\" y2=\"53\" class=\"m\"/><line x1=\"200\" y1=\"58\" x2=\"207\" y2=\"65\" class=\"m\"/><line x1=\"200\" y1=\"70\" x2=\"207\" y2=\"77\" class=\"m\"/><line x1=\"200\" y1=\"82\" x2=\"207\" y2=\"89\" class=\"m\"/><line x1=\"200\" y1=\"94\" x2=\"207\" y2=\"101\" class=\"m\"/><line x1=\"200\" y1=\"106\" x2=\"207\" y2=\"113\" class=\"m\"/><line x1=\"200\" y1=\"118\" x2=\"207\" y2=\"125\" class=\"m\"/><line x1=\"200\" y1=\"130\" x2=\"207\" y2=\"137\" class=\"m\"/><line x1=\"200\" y1=\"142\" x2=\"207\" y2=\"149\" class=\"m\"/><line x1=\"200\" y1=\"154\" x2=\"207\" y2=\"161\" class=\"m\"/><line x1=\"200\" y1=\"166\" x2=\"207\" y2=\"173\" class=\"m\"/><line x1=\"110\" y1=\"170\" x2=\"200\" y2=\"50\" class=\"k w3\"/><circle cx=\"110\" cy=\"170\" r=\"7\" class=\"fo\"/><circle cx=\"110\" cy=\"170\" r=\"7\" class=\"a\"/><line x1=\"200\" y1=\"50\" x2=\"160\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"180\" y=\"42\" text-anchor=\"middle\" class=\"to\">R</text><line x1=\"155\" y1=\"110\" x2=\"155\" y2=\"160\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"162\" y=\"140\" text-anchor=\"start\" class=\"tr\">W</text><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"50\" class=\"m d\"/><line x1=\"110\" y1=\"50\" x2=\"158\" y2=\"50\" class=\"m d\"/><path d=\"M60 50v120 M56 50h8 M56 170h8\" class=\"a\"/><text x=\"54\" y=\"114\" text-anchor=\"end\" class=\"to\">4.0 m</text><path d=\"M110 190h45 M110 186v8 M155 186v8\" class=\"r\"/><text x=\"132.5\" y=\"202\" text-anchor=\"middle\" class=\"tr\">1.5 m</text></svg>",
          "cap": "Lever arms about the foot: 4.0 m for R, 1.5 m for W"
        },
        {
          "move": "Do",
          "think": "Now the force conditions. Vertical: only $N$ and $W$. Horizontal: only $f$ and $R$.",
          "write": "$N = W = 196$ N, $f = R = 73.5$ N. Least $\\mu = \\dfrac{f}{N} = \\dfrac{73.5}{196} = 0.375$"
        },
        {
          "move": "Check",
          "think": "Check the torques about another point, the top of the ladder. There the lever arms are: $N$ acts $3.0$ m from the top horizontally, $f$ acts $4.0$ m below it, $W$ acts $1.5$ m away horizontally. If the net torque is zero there too, my numbers are right.",
          "write": "$196 \\times 3.0 = 588$ and $73.5 \\times 4.0 + 196 \\times 1.5 = 294 + 294 = 588$ ✓"
        }
      ],
      "answer": "The wall pushes with $73.5$ N. The floor gives $N = 196$ N upward and friction $73.5$ N towards the wall. The coefficient of friction must be at least $0.375$.",
      "carry": "In a balance problem, take torques about the point where the most unknown forces act. Then a second torque equation about another point is a free check.",
      "fig": "<svg viewBox=\"0 0 300 210\"><line x1=\"20\" y1=\"170\" x2=\"210\" y2=\"170\" class=\"k\"/><line x1=\"24\" y1=\"171\" x2=\"17\" y2=\"178\" class=\"m\"/><line x1=\"36\" y1=\"171\" x2=\"29\" y2=\"178\" class=\"m\"/><line x1=\"48\" y1=\"171\" x2=\"41\" y2=\"178\" class=\"m\"/><line x1=\"60\" y1=\"171\" x2=\"53\" y2=\"178\" class=\"m\"/><line x1=\"72\" y1=\"171\" x2=\"65\" y2=\"178\" class=\"m\"/><line x1=\"84\" y1=\"171\" x2=\"77\" y2=\"178\" class=\"m\"/><line x1=\"96\" y1=\"171\" x2=\"89\" y2=\"178\" class=\"m\"/><line x1=\"108\" y1=\"171\" x2=\"101\" y2=\"178\" class=\"m\"/><line x1=\"120\" y1=\"171\" x2=\"113\" y2=\"178\" class=\"m\"/><line x1=\"132\" y1=\"171\" x2=\"125\" y2=\"178\" class=\"m\"/><line x1=\"144\" y1=\"171\" x2=\"137\" y2=\"178\" class=\"m\"/><line x1=\"156\" y1=\"171\" x2=\"149\" y2=\"178\" class=\"m\"/><line x1=\"168\" y1=\"171\" x2=\"161\" y2=\"178\" class=\"m\"/><line x1=\"180\" y1=\"171\" x2=\"173\" y2=\"178\" class=\"m\"/><line x1=\"192\" y1=\"171\" x2=\"185\" y2=\"178\" class=\"m\"/><line x1=\"204\" y1=\"171\" x2=\"197\" y2=\"178\" class=\"m\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"170\" class=\"k\"/><line x1=\"200\" y1=\"34\" x2=\"207\" y2=\"41\" class=\"m\"/><line x1=\"200\" y1=\"46\" x2=\"207\" y2=\"53\" class=\"m\"/><line x1=\"200\" y1=\"58\" x2=\"207\" y2=\"65\" class=\"m\"/><line x1=\"200\" y1=\"70\" x2=\"207\" y2=\"77\" class=\"m\"/><line x1=\"200\" y1=\"82\" x2=\"207\" y2=\"89\" class=\"m\"/><line x1=\"200\" y1=\"94\" x2=\"207\" y2=\"101\" class=\"m\"/><line x1=\"200\" y1=\"106\" x2=\"207\" y2=\"113\" class=\"m\"/><line x1=\"200\" y1=\"118\" x2=\"207\" y2=\"125\" class=\"m\"/><line x1=\"200\" y1=\"130\" x2=\"207\" y2=\"137\" class=\"m\"/><line x1=\"200\" y1=\"142\" x2=\"207\" y2=\"149\" class=\"m\"/><line x1=\"200\" y1=\"154\" x2=\"207\" y2=\"161\" class=\"m\"/><line x1=\"200\" y1=\"166\" x2=\"207\" y2=\"173\" class=\"m\"/><line x1=\"110\" y1=\"170\" x2=\"200\" y2=\"50\" class=\"k w3\"/><circle cx=\"155\" cy=\"110\" r=\"3.5\" class=\"ink\"/><text x=\"140\" y=\"100\" text-anchor=\"end\" class=\"tn\">5.0 m, 20 kg</text><path d=\"M110 188h90 M110 184v8 M200 184v8\" class=\"k1\"/><text x=\"155\" y=\"203\" text-anchor=\"middle\" class=\"tn\">3.0 m</text><path d=\"M240 50v120 M236 50h8 M236 170h8\" class=\"k1\"/><text x=\"246\" y=\"114\" text-anchor=\"start\" class=\"tn\">4.0 m</text><line x1=\"200\" y1=\"50\" x2=\"240\" y2=\"50\" class=\"m d\"/><text x=\"225\" y=\"24\" text-anchor=\"middle\" class=\"ts\">smooth wall</text></svg>",
      "cap": "5.0 m ladder, foot 3.0 m from a smooth wall"
    },
    {
      "title": "Walking along a boat",
      "level": "JEE Main · Board 3 marks",
      "q": "A person of mass $60$ kg stands at one end of a boat of mass $140$ kg and length $4.0$ m. The boat is at rest on still water. The person walks to the other end. How far does the boat move? Ignore the drag of the water.",
      "hard": "There is no force you can put a number on: the person pushes the boat and the boat pushes back. Trying to use forces or speeds goes nowhere. The idea is that something does not move at all.",
      "steps": [
        {
          "move": "Read",
          "think": "The push between the feet and the boat is internal to the system \"person plus boat\". With no drag, there is no external horizontal force on the system, and everything starts at rest.",
          "write": "No external horizontal force, start at rest, so the centre of mass does not move."
        },
        {
          "move": "Picture",
          "think": "The person walks forward; the boat must slide back. Let the boat move back by $x$. The person moves $4.0$ m along the boat, so relative to the shore the person moves forward by $4.0 - x$.",
          "write": "Boat: $x$ backward. Person: $(4.0 - x)$ forward.",
          "fig": "<svg viewBox=\"0 0 300 205\"><path d=\"M10 82 Q15 78 20 82 Q25 86 30 82 Q35 78 40 82 Q45 86 50 82 Q55 78 60 82 Q65 86 70 82 Q75 78 80 82 Q85 86 90 82 Q95 78 100 82 Q105 86 110 82 Q115 78 120 82 Q125 86 130 82 Q135 78 140 82 Q145 86 150 82 Q155 78 160 82 Q165 86 170 82 Q175 78 180 82 Q185 86 190 82 Q195 78 200 82 Q205 86 210 82 Q215 78 220 82 Q225 86 230 82 Q235 78 240 82 Q245 86 250 82 Q255 78 260 82 Q265 86 270 82 Q275 78 280 82 Q285 86 290 82\" class=\"m\"/><path d=\"M60 62 h160 l-14 22 h-132 z\" class=\"fs\"/><path d=\"M60 62 h160 l-14 22 h-132 z\" class=\"k\"/><circle cx=\"60\" cy=\"20\" r=\"5.6\" class=\"fw\"/><circle cx=\"60\" cy=\"20\" r=\"5.6\" class=\"k1\"/><line x1=\"60\" y1=\"25.6\" x2=\"60\" y2=\"46.6\" class=\"k1\"/><line x1=\"60\" y1=\"46.6\" x2=\"54.4\" y2=\"62\" class=\"k1\"/><line x1=\"60\" y1=\"46.6\" x2=\"65.6\" y2=\"62\" class=\"k1\"/><line x1=\"60\" y1=\"29.799999999999997\" x2=\"54.4\" y2=\"43.8\" class=\"k1\"/><line x1=\"60\" y1=\"29.799999999999997\" x2=\"65.6\" y2=\"43.8\" class=\"k1\"/><text x=\"250\" y=\"56\" text-anchor=\"middle\" class=\"tn\">before</text><path d=\"M10 177 Q15 173 20 177 Q25 181 30 177 Q35 173 40 177 Q45 181 50 177 Q55 173 60 177 Q65 181 70 177 Q75 173 80 177 Q85 181 90 177 Q95 173 100 177 Q105 181 110 177 Q115 173 120 177 Q125 181 130 177 Q135 173 140 177 Q145 181 150 177 Q155 173 160 177 Q165 181 170 177 Q175 173 180 177 Q185 181 190 177 Q195 173 200 177 Q205 181 210 177 Q215 173 220 177 Q225 181 230 177 Q235 173 240 177 Q245 181 250 177 Q255 173 260 177 Q265 181 270 177 Q275 173 280 177 Q285 181 290 177\" class=\"m\"/><path d=\"M12 157 h160 l-14 22 h-132 z\" class=\"fs\"/><path d=\"M12 157 h160 l-14 22 h-132 z\" class=\"k\"/><circle cx=\"172\" cy=\"115\" r=\"5.6\" class=\"fw\"/><circle cx=\"172\" cy=\"115\" r=\"5.6\" class=\"k1\"/><line x1=\"172\" y1=\"120.6\" x2=\"172\" y2=\"141.6\" class=\"k1\"/><line x1=\"172\" y1=\"141.6\" x2=\"166.4\" y2=\"157\" class=\"k1\"/><line x1=\"172\" y1=\"141.6\" x2=\"177.6\" y2=\"157\" class=\"k1\"/><line x1=\"172\" y1=\"124.8\" x2=\"166.4\" y2=\"138.8\" class=\"k1\"/><line x1=\"172\" y1=\"124.8\" x2=\"177.6\" y2=\"138.8\" class=\"k1\"/><text x=\"250\" y=\"151\" text-anchor=\"middle\" class=\"tn\">after</text><line x1=\"116\" y1=\"10\" x2=\"116\" y2=\"190\" class=\"g d\"/><text x=\"120\" y=\"18\" text-anchor=\"start\" class=\"tg\">centre of mass</text><line x1=\"60\" y1=\"94\" x2=\"14\" y2=\"94\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"37\" y=\"89\" text-anchor=\"middle\" class=\"tn\">x</text><line x1=\"60\" y1=\"102\" x2=\"168\" y2=\"102\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"180\" y=\"106\" text-anchor=\"start\" class=\"to\">4.0 − x</text></svg>",
          "cap": "Before and after: the centre of mass stays on the dashed line"
        },
        {
          "move": "Plan",
          "think": "For the centre of mass to stay put, the mass times displacement forward must equal the mass times displacement backward.",
          "write": "$m(4.0 - x) = Mx$"
        },
        {
          "move": "Do",
          "think": "Put in the masses.",
          "write": "$60(4.0 - x) = 140x$, so $240 = 200x$ and $x = 1.2$ m"
        },
        {
          "move": "Check",
          "think": "The person moves $2.8$ m forward and the boat $1.2$ m back: together $4.0$ m, the length of the boat. Moments balance: $60 \\times 2.8 = 168$ and $140 \\times 1.2 = 168$. The heavier boat moves less, as it should. Extreme case: a very heavy boat would hardly move.",
          "write": "$2.8 + 1.2 = 4.0$ m and $60 \\times 2.8 = 140 \\times 1.2 = 168$ ✓"
        }
      ],
      "answer": "The boat moves $1.2$ m backwards, while the person moves $2.8$ m forwards relative to the shore.",
      "carry": "When there is no external force and everything starts at rest, look for the one thing that cannot move: the centre of mass. Then mass times displacement balances on the two sides.",
      "fig": "<svg viewBox=\"0 0 300 140\"><path d=\"M10 104 Q15 100 20 104 Q25 108 30 104 Q35 100 40 104 Q45 108 50 104 Q55 100 60 104 Q65 108 70 104 Q75 100 80 104 Q85 108 90 104 Q95 100 100 104 Q105 108 110 104 Q115 100 120 104 Q125 108 130 104 Q135 100 140 104 Q145 108 150 104 Q155 100 160 104 Q165 108 170 104 Q175 100 180 104 Q185 108 190 104 Q195 100 200 104 Q205 108 210 104 Q215 100 220 104 Q225 108 230 104 Q235 100 240 104 Q245 108 250 104 Q255 100 260 104 Q265 108 270 104 Q275 100 280 104 Q285 108 290 104\" class=\"m\"/><path d=\"M60 84 h160 l-14 22 h-132 z\" class=\"fs\"/><path d=\"M60 84 h160 l-14 22 h-132 z\" class=\"k\"/><circle cx=\"68\" cy=\"36\" r=\"6.4\" class=\"fw\"/><circle cx=\"68\" cy=\"36\" r=\"6.4\" class=\"k1\"/><line x1=\"68\" y1=\"42.4\" x2=\"68\" y2=\"66.4\" class=\"k1\"/><line x1=\"68\" y1=\"66.4\" x2=\"61.6\" y2=\"84\" class=\"k1\"/><line x1=\"68\" y1=\"66.4\" x2=\"74.4\" y2=\"84\" class=\"k1\"/><line x1=\"68\" y1=\"47.2\" x2=\"61.6\" y2=\"63.2\" class=\"k1\"/><line x1=\"68\" y1=\"47.2\" x2=\"74.4\" y2=\"63.2\" class=\"k1\"/><line x1=\"84\" y1=\"40\" x2=\"124\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"130\" y=\"44\" text-anchor=\"start\" class=\"to\">walks to the other end</text><path d=\"M60 124h160 M60 120v8 M220 120v8\" class=\"k1\"/><text x=\"140\" y=\"138\" text-anchor=\"middle\" class=\"tn\">4.0 m</text></svg>",
      "cap": "A 60 kg person at one end of a 140 kg, 4.0 m boat"
    },
    {
      "title": "Clay dropped on a spinning disc",
      "level": "Board 3 marks · JEE Main",
      "q": "A uniform disc of mass $4.0$ kg and radius $0.50$ m spins freely at $10$ rad/s about a vertical axis through its centre. A lump of clay of mass $1.0$ kg is dropped gently onto the rim and sticks there. Find the new angular speed and the kinetic energy lost.",
      "hard": "It feels as if energy should be conserved because nothing seems to push the disc. But the clay has to be dragged up to speed by friction on the disc, which is just like a sticking collision.",
      "steps": [
        {
          "move": "Recall",
          "think": "The clay falls straight down, and its weight and the push of the disc on it are vertical, parallel to the axis: they give no torque about the axis. The axle is smooth. So the angular momentum about the axis is conserved.",
          "write": "$I_1\\omega_1 = I_2\\omega_2$"
        },
        {
          "move": "Do",
          "think": "Disc: $\\frac{1}{2}MR^2$. The clay is small, so it is a point mass at distance $R$: it adds $mR^2$.",
          "write": "$I_1 = \\frac{1}{2} \\times 4.0 \\times 0.25 = 0.50$ kg m², $I_2 = 0.50 + 1.0 \\times 0.25 = 0.75$ kg m²",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"56\" rx=\"8\" class=\"fn\"/><text x=\"70\" y=\"41\" text-anchor=\"middle\" class=\"tn\">before: ½MR²</text><text x=\"70\" y=\"60\" text-anchor=\"middle\" class=\"ts\">0.50 kg m²</text><line x1=\"136\" y1=\"48\" x2=\"164\" y2=\"48\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"170\" y=\"20\" width=\"120\" height=\"56\" rx=\"8\" class=\"fo\"/><text x=\"230\" y=\"41\" text-anchor=\"middle\" class=\"tn\">½MR² + mR²</text><text x=\"230\" y=\"60\" text-anchor=\"middle\" class=\"ts\">0.75 kg m²</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">the clay is a point mass at distance R</text></svg>",
          "cap": "Moment of inertia before and after"
        },
        {
          "move": "Do",
          "think": "New angular speed from conservation.",
          "write": "$\\omega_2 = \\dfrac{0.50 \\times 10}{0.75} = 6.67$ rad/s"
        },
        {
          "move": "Do",
          "think": "Kinetic energy before and after.",
          "write": "$K_1 = \\frac{1}{2} \\times 0.50 \\times 10^2 = 25$ J, $K_2 = \\frac{1}{2} \\times 0.75 \\times 6.67^2 \\approx 16.7$ J. Lost: about $8.3$ J."
        },
        {
          "move": "Check",
          "think": "The disc slows down, which makes sense: it has to drag the clay along. The energy lost is one third: $\\frac{K_2}{K_1} = \\frac{I_1}{I_2} = \\frac{2}{3}$, because $K = \\frac{L^2}{2I}$ with $L$ fixed. The lost energy became heat when the clay slid on the disc before sticking.",
          "write": "$\\dfrac{K_2}{K_1} = \\dfrac{0.50}{0.75} = \\dfrac{2}{3}$ ✓",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"40\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k1\"/><rect x=\"80\" y=\"20\" width=\"50\" height=\"90\" class=\"fn\"/><rect x=\"80\" y=\"20\" width=\"50\" height=\"90\" class=\"k\"/><text x=\"105\" y=\"14\" text-anchor=\"middle\" class=\"tn\">25 J</text><rect x=\"190\" y=\"50\" width=\"50\" height=\"60\" class=\"fo\"/><rect x=\"190\" y=\"50\" width=\"50\" height=\"60\" class=\"a\"/><text x=\"215\" y=\"44\" text-anchor=\"middle\" class=\"to\">16.7 J</text><text x=\"105\" y=\"126\" text-anchor=\"middle\" class=\"tn\">before</text><text x=\"215\" y=\"126\" text-anchor=\"middle\" class=\"tn\">after</text></svg>",
          "cap": "L stays the same; the kinetic energy falls by one third"
        }
      ],
      "answer": "The disc slows to about $6.67$ rad/s. Its kinetic energy falls from $25$ J to about $16.7$ J, so about $8.3$ J (one third) is lost as heat.",
      "carry": "Conservation of angular momentum needs zero external torque about the axis, not zero force. Kinetic energy is a separate question: it can fall (sticking) or rise (a skater pulling the arms in).",
      "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"142\" class=\"m d\"/><ellipse cx=\"140\" cy=\"120\" rx=\"90\" ry=\"22\" class=\"fn\"/><ellipse cx=\"140\" cy=\"120\" rx=\"90\" ry=\"22\" class=\"k\"/><path d=\"M110 70 C110 60 170 60 170 70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"104\" y=\"66\" text-anchor=\"end\" class=\"to\">10 rad/s</text><circle cx=\"230\" cy=\"60\" r=\"7\" class=\"fo\"/><circle cx=\"230\" cy=\"60\" r=\"7\" class=\"k1\"/><line x1=\"230\" y1=\"70\" x2=\"230\" y2=\"96\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"240\" y=\"64\" text-anchor=\"start\" class=\"tn\">1.0 kg</text><text x=\"140\" y=\"162\" text-anchor=\"middle\" class=\"tn\">4.0 kg, R = 0.50 m</text><line x1=\"140\" y1=\"120\" x2=\"230\" y2=\"120\" class=\"k1\"/><text x=\"185\" y=\"114\" text-anchor=\"middle\" class=\"tn\">R</text></svg>",
      "cap": "Clay dropped onto the rim of a spinning disc"
    }
  ],
  "stuck": [
    {
      "move": "Draw each force where it acts",
      "how": "For rotation, where a force acts matters as much as how big it is. Draw each force at its point of action and extend its line.",
      "eg": "A ladder: the weight at the middle, the wall's push at the top, the floor's normal force and friction at the foot.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"20\" y1=\"170\" x2=\"210\" y2=\"170\" class=\"k\"/><line x1=\"24\" y1=\"171\" x2=\"17\" y2=\"178\" class=\"m\"/><line x1=\"36\" y1=\"171\" x2=\"29\" y2=\"178\" class=\"m\"/><line x1=\"48\" y1=\"171\" x2=\"41\" y2=\"178\" class=\"m\"/><line x1=\"60\" y1=\"171\" x2=\"53\" y2=\"178\" class=\"m\"/><line x1=\"72\" y1=\"171\" x2=\"65\" y2=\"178\" class=\"m\"/><line x1=\"84\" y1=\"171\" x2=\"77\" y2=\"178\" class=\"m\"/><line x1=\"96\" y1=\"171\" x2=\"89\" y2=\"178\" class=\"m\"/><line x1=\"108\" y1=\"171\" x2=\"101\" y2=\"178\" class=\"m\"/><line x1=\"120\" y1=\"171\" x2=\"113\" y2=\"178\" class=\"m\"/><line x1=\"132\" y1=\"171\" x2=\"125\" y2=\"178\" class=\"m\"/><line x1=\"144\" y1=\"171\" x2=\"137\" y2=\"178\" class=\"m\"/><line x1=\"156\" y1=\"171\" x2=\"149\" y2=\"178\" class=\"m\"/><line x1=\"168\" y1=\"171\" x2=\"161\" y2=\"178\" class=\"m\"/><line x1=\"180\" y1=\"171\" x2=\"173\" y2=\"178\" class=\"m\"/><line x1=\"192\" y1=\"171\" x2=\"185\" y2=\"178\" class=\"m\"/><line x1=\"204\" y1=\"171\" x2=\"197\" y2=\"178\" class=\"m\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"170\" class=\"k\"/><line x1=\"200\" y1=\"34\" x2=\"207\" y2=\"41\" class=\"m\"/><line x1=\"200\" y1=\"46\" x2=\"207\" y2=\"53\" class=\"m\"/><line x1=\"200\" y1=\"58\" x2=\"207\" y2=\"65\" class=\"m\"/><line x1=\"200\" y1=\"70\" x2=\"207\" y2=\"77\" class=\"m\"/><line x1=\"200\" y1=\"82\" x2=\"207\" y2=\"89\" class=\"m\"/><line x1=\"200\" y1=\"94\" x2=\"207\" y2=\"101\" class=\"m\"/><line x1=\"200\" y1=\"106\" x2=\"207\" y2=\"113\" class=\"m\"/><line x1=\"200\" y1=\"118\" x2=\"207\" y2=\"125\" class=\"m\"/><line x1=\"200\" y1=\"130\" x2=\"207\" y2=\"137\" class=\"m\"/><line x1=\"200\" y1=\"142\" x2=\"207\" y2=\"149\" class=\"m\"/><line x1=\"200\" y1=\"154\" x2=\"207\" y2=\"161\" class=\"m\"/><line x1=\"200\" y1=\"166\" x2=\"207\" y2=\"173\" class=\"m\"/><line x1=\"110\" y1=\"170\" x2=\"200\" y2=\"50\" class=\"k w3\"/><line x1=\"200\" y1=\"50\" x2=\"160\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"156\" y=\"54\" text-anchor=\"end\" class=\"to\">wall</text><line x1=\"155\" y1=\"110\" x2=\"155\" y2=\"158\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"162\" y=\"150\" text-anchor=\"start\" class=\"tr\">W</text><circle cx=\"155\" cy=\"110\" r=\"3.5\" class=\"ink\"/><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"120\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"104\" y=\"126\" text-anchor=\"end\" class=\"tn\">N</text><line x1=\"110\" y1=\"164\" x2=\"150\" y2=\"164\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"104\" y=\"167\" text-anchor=\"end\" class=\"tn\">f</text></svg>",
      "cap": "Each force drawn at the point where it acts"
    },
    {
      "move": "Choose a clever axis",
      "how": "In equilibrium the net torque is zero about every point. Pick the point that removes the forces you do not know.",
      "eg": "Take torques about the foot of the ladder: $N$ and $f$ both act there, so only the wall's push and the weight are left.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"20\" y1=\"170\" x2=\"210\" y2=\"170\" class=\"k\"/><line x1=\"24\" y1=\"171\" x2=\"17\" y2=\"178\" class=\"m\"/><line x1=\"36\" y1=\"171\" x2=\"29\" y2=\"178\" class=\"m\"/><line x1=\"48\" y1=\"171\" x2=\"41\" y2=\"178\" class=\"m\"/><line x1=\"60\" y1=\"171\" x2=\"53\" y2=\"178\" class=\"m\"/><line x1=\"72\" y1=\"171\" x2=\"65\" y2=\"178\" class=\"m\"/><line x1=\"84\" y1=\"171\" x2=\"77\" y2=\"178\" class=\"m\"/><line x1=\"96\" y1=\"171\" x2=\"89\" y2=\"178\" class=\"m\"/><line x1=\"108\" y1=\"171\" x2=\"101\" y2=\"178\" class=\"m\"/><line x1=\"120\" y1=\"171\" x2=\"113\" y2=\"178\" class=\"m\"/><line x1=\"132\" y1=\"171\" x2=\"125\" y2=\"178\" class=\"m\"/><line x1=\"144\" y1=\"171\" x2=\"137\" y2=\"178\" class=\"m\"/><line x1=\"156\" y1=\"171\" x2=\"149\" y2=\"178\" class=\"m\"/><line x1=\"168\" y1=\"171\" x2=\"161\" y2=\"178\" class=\"m\"/><line x1=\"180\" y1=\"171\" x2=\"173\" y2=\"178\" class=\"m\"/><line x1=\"192\" y1=\"171\" x2=\"185\" y2=\"178\" class=\"m\"/><line x1=\"204\" y1=\"171\" x2=\"197\" y2=\"178\" class=\"m\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"170\" class=\"k\"/><line x1=\"200\" y1=\"34\" x2=\"207\" y2=\"41\" class=\"m\"/><line x1=\"200\" y1=\"46\" x2=\"207\" y2=\"53\" class=\"m\"/><line x1=\"200\" y1=\"58\" x2=\"207\" y2=\"65\" class=\"m\"/><line x1=\"200\" y1=\"70\" x2=\"207\" y2=\"77\" class=\"m\"/><line x1=\"200\" y1=\"82\" x2=\"207\" y2=\"89\" class=\"m\"/><line x1=\"200\" y1=\"94\" x2=\"207\" y2=\"101\" class=\"m\"/><line x1=\"200\" y1=\"106\" x2=\"207\" y2=\"113\" class=\"m\"/><line x1=\"200\" y1=\"118\" x2=\"207\" y2=\"125\" class=\"m\"/><line x1=\"200\" y1=\"130\" x2=\"207\" y2=\"137\" class=\"m\"/><line x1=\"200\" y1=\"142\" x2=\"207\" y2=\"149\" class=\"m\"/><line x1=\"200\" y1=\"154\" x2=\"207\" y2=\"161\" class=\"m\"/><line x1=\"200\" y1=\"166\" x2=\"207\" y2=\"173\" class=\"m\"/><line x1=\"110\" y1=\"170\" x2=\"200\" y2=\"50\" class=\"k w3\"/><circle cx=\"110\" cy=\"170\" r=\"9\" class=\"fo\"/><circle cx=\"110\" cy=\"170\" r=\"9\" class=\"a\"/><text x=\"30\" y=\"150\" text-anchor=\"start\" class=\"to\">pivot here</text><line x1=\"110\" y1=\"170\" x2=\"110\" y2=\"120\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"110\" y1=\"164\" x2=\"150\" y2=\"164\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"200\" y1=\"50\" x2=\"160\" y2=\"50\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"156\" y=\"54\" text-anchor=\"end\" class=\"tn\">R</text><line x1=\"155\" y1=\"110\" x2=\"155\" y2=\"158\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"162\" y=\"152\" text-anchor=\"start\" class=\"tr\">W</text><text x=\"150\" y=\"196\" text-anchor=\"middle\" class=\"tn\">only R and W are left</text></svg>",
      "cap": "About the foot, N and f have no torque"
    },
    {
      "move": "Hunt for symmetry",
      "how": "For uniform bodies, the centre of mass sits on every line of symmetry. Where the lines cross, there it is.",
      "eg": "Three equal masses at the corners of an equilateral triangle: the centre of mass is at the centroid, with no sums at all.",
      "fig": "<svg viewBox=\"0 0 280 180\"><polygon points=\"70,150 210,150 140,28.8\" class=\"fs\"/><path d=\"M70 150 L210 150 L140 28.8 Z\" class=\"k1\"/><line x1=\"140\" y1=\"28.8\" x2=\"140\" y2=\"150\" class=\"m d\"/><line x1=\"70\" y1=\"150\" x2=\"175\" y2=\"89.4\" class=\"m d\"/><line x1=\"210\" y1=\"150\" x2=\"105\" y2=\"89.4\" class=\"m d\"/><circle cx=\"70\" cy=\"150\" r=\"8\" class=\"fn\"/><circle cx=\"70\" cy=\"150\" r=\"8\" class=\"k\"/><circle cx=\"210\" cy=\"150\" r=\"8\" class=\"fn\"/><circle cx=\"210\" cy=\"150\" r=\"8\" class=\"k\"/><circle cx=\"140\" cy=\"28.8\" r=\"8\" class=\"fn\"/><circle cx=\"140\" cy=\"28.8\" r=\"8\" class=\"k\"/><circle cx=\"140\" cy=\"109.6\" r=\"5\" class=\"dot\"/><text x=\"150\" y=\"114\" text-anchor=\"start\" class=\"to\">centroid</text><text x=\"140\" y=\"174\" text-anchor=\"middle\" class=\"ts\">three equal masses m</text></svg>",
      "cap": "Equal masses on a triangle: the centre of mass is the centroid"
    },
    {
      "move": "Copy the straight-line pattern",
      "how": "If you know how to do the problem for motion along a line, swap in the rotational partners and use the same equation.",
      "eg": "A wheel slowing steadily: copy $v^2 = u^2 + 2as$ as $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$, then divide $\\theta$ by $2\\pi$ for revolutions.",
      "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"30\" y=\"10\" width=\"240\" height=\"24\" class=\"fn\"/><rect x=\"30\" y=\"10\" width=\"240\" height=\"24\" class=\"k1\"/><text x=\"90\" y=\"27\" text-anchor=\"middle\" class=\"tn\">along a line</text><text x=\"210\" y=\"27\" text-anchor=\"middle\" class=\"to\">turning</text><text x=\"90\" y=\"54\" text-anchor=\"middle\" class=\"t\">x, v, a</text><text x=\"210\" y=\"54\" text-anchor=\"middle\" class=\"t\">θ, ω, α</text><text x=\"90\" y=\"76\" text-anchor=\"middle\" class=\"t\">F, m, p</text><text x=\"210\" y=\"76\" text-anchor=\"middle\" class=\"t\">τ, I, L</text><text x=\"90\" y=\"98\" text-anchor=\"middle\" class=\"t\">F = ma</text><text x=\"210\" y=\"98\" text-anchor=\"middle\" class=\"t\">τ = Iα</text><text x=\"90\" y=\"120\" text-anchor=\"middle\" class=\"t\">v² = u² + 2as</text><text x=\"210\" y=\"120\" text-anchor=\"middle\" class=\"to\">ω² = ω₀² + 2αθ</text><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"130\" class=\"m\"/><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">same form, constant acceleration</text></svg>",
      "cap": "Swap each straight-line quantity for its turning partner"
    },
    {
      "move": "Try an extreme case",
      "how": "Make a mass, a radius or a moment of inertia zero or very large. A correct formula must give a sensible answer there.",
      "eg": "A block on a cord round a wheel: $a = \\dfrac{mg}{m + I/R^2}$. A light wheel ($I \\to 0$) gives $a = g$; a very heavy wheel gives $a \\to 0$.",
      "fig": "<svg viewBox=\"0 0 300 165\"><circle cx=\"150\" cy=\"45\" r=\"30\" class=\"fn\"/><circle cx=\"150\" cy=\"45\" r=\"30\" class=\"k\"/><circle cx=\"150\" cy=\"45\" r=\"3\" class=\"ink\"/><line x1=\"180\" y1=\"45\" x2=\"180\" y2=\"110\" class=\"k1\"/><rect x=\"166\" y=\"110\" width=\"28\" height=\"22\" rx=\"2\" class=\"fs\"/><rect x=\"166\" y=\"110\" width=\"28\" height=\"22\" rx=\"2\" class=\"k\"/><line x1=\"210\" y1=\"112\" x2=\"210\" y2=\"140\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"218\" y=\"132\" text-anchor=\"start\" class=\"to\">a</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"tn\">a = mg / (m + I/R²)</text><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"tg\">I → 0: a = g</text><text x=\"70\" y=\"60\" text-anchor=\"middle\" class=\"tg\">I → ∞: a → 0</text></svg>",
      "cap": "Light wheel: free fall. Very heavy wheel: hardly moves."
    },
    {
      "move": "Ask what does not change",
      "how": "Look for a quantity that is conserved: the position of the centre of mass, the total momentum, or $I\\omega$ about an axis.",
      "eg": "A person walking on a boat on still water: the centre of mass of person plus boat stays fixed, so $m \\times$ (person's shift) $= M \\times$ (boat's shift).",
      "fig": "<svg viewBox=\"0 0 300 140\"><path d=\"M10 70 Q15 66 20 70 Q25 74 30 70 Q35 66 40 70 Q45 74 50 70 Q55 66 60 70 Q65 74 70 70 Q75 66 80 70 Q85 74 90 70 Q95 66 100 70 Q105 74 110 70 Q115 66 120 70 Q125 74 130 70 Q135 66 140 70 Q145 74 150 70 Q155 66 160 70 Q165 74 170 70 Q175 66 180 70 Q185 74 190 70 Q195 66 200 70 Q205 74 210 70 Q215 66 220 70 Q225 74 230 70 Q235 66 240 70 Q245 74 250 70 Q255 66 260 70 Q265 74 270 70 Q275 66 280 70 Q285 74 290 70\" class=\"m\"/><path d=\"M60 50 h160 l-14 22 h-132 z\" class=\"fs\"/><path d=\"M60 50 h160 l-14 22 h-132 z\" class=\"k\"/><circle cx=\"60\" cy=\"8\" r=\"5.6\" class=\"fw\"/><circle cx=\"60\" cy=\"8\" r=\"5.6\" class=\"k1\"/><line x1=\"60\" y1=\"13.600000000000001\" x2=\"60\" y2=\"34.6\" class=\"k1\"/><line x1=\"60\" y1=\"34.6\" x2=\"54.4\" y2=\"50\" class=\"k1\"/><line x1=\"60\" y1=\"34.6\" x2=\"65.6\" y2=\"50\" class=\"k1\"/><line x1=\"60\" y1=\"17.799999999999997\" x2=\"54.4\" y2=\"31.8\" class=\"k1\"/><line x1=\"60\" y1=\"17.799999999999997\" x2=\"65.6\" y2=\"31.8\" class=\"k1\"/><line x1=\"116\" y1=\"4\" x2=\"116\" y2=\"128\" class=\"g d\"/><text x=\"122\" y=\"14\" text-anchor=\"start\" class=\"tg\">fixed</text><line x1=\"60\" y1=\"92\" x2=\"20\" y2=\"92\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"40\" y=\"108\" text-anchor=\"middle\" class=\"tn\">boat back</text><line x1=\"160\" y1=\"92\" x2=\"210\" y2=\"92\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"186\" y=\"108\" text-anchor=\"middle\" class=\"to\">person on</text></svg>",
      "cap": "Person and boat move; the centre of mass stays still"
    }
  ],
  "checks": [
    "Name the axis every time: $I$, $\\tau$ and $L$ have no meaning without it.",
    "Change rpm to rad/s by multiplying by $\\dfrac{2\\pi}{60}$, and divide an angle by $2\\pi$ to get revolutions.",
    "Torque uses the perpendicular distance to the line of action; its unit is N m, never J.",
    "For the same mass and radius, ring ($MR^2$) $\\gt$ disc ($\\frac{1}{2}MR^2$) $\\gt$ solid sphere ($\\frac{2}{5}MR^2$). If your answers break this order, recheck."
  ],
  "life": {
    "examples": [
      {
        "title": "Arms in, spin up",
        "q": "A body spins freely at $\\omega$ about a fixed axis. It pulls its mass inwards so that its moment of inertia becomes half. What are the new angular speed and the new kinetic energy?",
        "life": "An ice skater spinning with arms stretched out turns much faster on pulling the arms in close to the body. A diver tucks into a ball to turn somersaults faster.",
        "solve": "The real thing says: smaller $I$, faster spin. Prove it: no external torque acts about the vertical axis, so $I\\omega$ is constant: $I\\omega = \\frac{I}{2}\\omega_2$ gives $\\omega_2 = 2\\omega$. The kinetic energy $\\frac{L^2}{2I}$ doubles, because $L$ is fixed and $I$ halves; the extra energy comes from the work the skater's muscles do in pulling the arms in.",
        "cap": "Same L: arms in halves I and doubles ω",
        "fig": "<svg viewBox=\"0 0 300 165\"><circle cx=\"80\" cy=\"74\" r=\"8.8\" class=\"fw\"/><circle cx=\"80\" cy=\"74\" r=\"8.8\" class=\"k1\"/><line x1=\"80\" y1=\"82.8\" x2=\"80\" y2=\"115.8\" class=\"k1\"/><line x1=\"80\" y1=\"115.8\" x2=\"71.2\" y2=\"140\" class=\"k1\"/><line x1=\"80\" y1=\"115.8\" x2=\"88.8\" y2=\"140\" class=\"k1\"/><line x1=\"51.4\" y1=\"87.2\" x2=\"108.6\" y2=\"87.2\" class=\"k1\"/><path d=\"M50 52 C50 42 110 42 110 52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"32\" text-anchor=\"middle\" class=\"to\">ω</text><text x=\"80\" y=\"158\" text-anchor=\"middle\" class=\"tn\">arms out: I</text><circle cx=\"220\" cy=\"74\" r=\"8.8\" class=\"fw\"/><circle cx=\"220\" cy=\"74\" r=\"8.8\" class=\"k1\"/><line x1=\"220\" y1=\"82.8\" x2=\"220\" y2=\"115.8\" class=\"k1\"/><line x1=\"220\" y1=\"115.8\" x2=\"211.2\" y2=\"140\" class=\"k1\"/><line x1=\"220\" y1=\"115.8\" x2=\"228.8\" y2=\"140\" class=\"k1\"/><line x1=\"220\" y1=\"89.4\" x2=\"211.2\" y2=\"111.4\" class=\"k1\"/><line x1=\"220\" y1=\"89.4\" x2=\"228.8\" y2=\"111.4\" class=\"k1\"/><path d=\"M206 52 C206 42 234 42 234 52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"32\" text-anchor=\"middle\" class=\"to\">2ω</text><text x=\"220\" y=\"158\" text-anchor=\"middle\" class=\"tn\">arms in: I/2</text><line x1=\"130\" y1=\"95\" x2=\"168\" y2=\"95\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"149\" y=\"86\" text-anchor=\"middle\" class=\"ts\">pull in</text></svg>"
      },
      {
        "title": "A longer lever arm needs less force",
        "q": "A tight nut needs a torque of $60$ N m to loosen it. What is the least force needed with a spanner $0.20$ m long? With one $0.40$ m long?",
        "life": "To loosen a stuck wheel nut, mechanics often slip a length of pipe over the spanner handle to make it longer.",
        "solve": "The real thing says: a longer handle needs less push. Prove it: the force is least when it is at right angles to the handle, so $\\tau = rF$. $F = \\dfrac{60}{0.20} = 300$ N with the short spanner and $\\dfrac{60}{0.40} = 150$ N with the long one: twice the length, half the force.",
        "cap": "Twice the handle length, half the force for the same torque",
        "fig": "<svg viewBox=\"0 0 300 156\"><polygon points=\"64,60 57,72.1 43,72.1 36,60 43,47.9 57,47.9\" class=\"fs\"/><polygon points=\"64,60 57,72.1 43,72.1 36,60 43,47.9 57,47.9\" class=\"k\"/><circle cx=\"50\" cy=\"60\" r=\"3\" class=\"ink\"/><rect x=\"56\" y=\"54\" width=\"84\" height=\"12\" rx=\"3\" class=\"fn\"/><rect x=\"56\" y=\"54\" width=\"84\" height=\"12\" rx=\"3\" class=\"k\"/><rect x=\"130\" y=\"52\" width=\"110\" height=\"16\" rx=\"3\" class=\"fw\"/><rect x=\"130\" y=\"52\" width=\"110\" height=\"16\" rx=\"3\" class=\"a\"/><text x=\"200\" y=\"46\" text-anchor=\"middle\" class=\"to\">pipe</text><line x1=\"138\" y1=\"72\" x2=\"138\" y2=\"112\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"144\" y=\"108\" text-anchor=\"start\" class=\"tn\">300 N</text><line x1=\"236\" y1=\"72\" x2=\"236\" y2=\"92\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"242\" y=\"90\" text-anchor=\"start\" class=\"tg\">150 N</text><path d=\"M50 120h88 M50 116v8 M138 116v8\" class=\"k1\"/><text x=\"94\" y=\"114\" text-anchor=\"middle\" class=\"tn\">0.20 m</text><path d=\"M50 134h186 M50 130v8 M236 130v8\" class=\"g\"/><text x=\"143\" y=\"149\" text-anchor=\"middle\" class=\"tg\">0.40 m</text><text x=\"50\" y=\"36\" text-anchor=\"middle\" class=\"ts\">nut</text></svg>"
      },
      {
        "title": "Balancing torques on a see-saw",
        "q": "Two children of masses $30$ kg and $20$ kg sit on a see-saw. The heavier child sits $1.0$ m from the pivot. Where must the lighter child sit to balance it?",
        "life": "On a park see-saw, a heavier child has to sit closer to the middle so that a lighter friend can balance them.",
        "solve": "The real thing says: the lighter child sits farther out. Prove it: for balance the torques about the pivot are equal and opposite, $30g \\times 1.0 = 20g \\times d$, so $d = 1.5$ m. The plank is uniform and pivoted at its centre, so its own weight gives no torque.",
        "cap": "Equal and opposite torques about the pivot",
        "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"20\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k w3\"/><polygon points=\"150,112 136,142 164,142\" class=\"fs\"/><polygon points=\"150,112 136,142 164,142\" class=\"k\"/><line x1=\"110\" y1=\"142\" x2=\"190\" y2=\"142\" class=\"k\"/><line x1=\"114\" y1=\"143\" x2=\"107\" y2=\"150\" class=\"m\"/><line x1=\"126\" y1=\"143\" x2=\"119\" y2=\"150\" class=\"m\"/><line x1=\"138\" y1=\"143\" x2=\"131\" y2=\"150\" class=\"m\"/><line x1=\"150\" y1=\"143\" x2=\"143\" y2=\"150\" class=\"m\"/><line x1=\"162\" y1=\"143\" x2=\"155\" y2=\"150\" class=\"m\"/><line x1=\"174\" y1=\"143\" x2=\"167\" y2=\"150\" class=\"m\"/><line x1=\"186\" y1=\"143\" x2=\"179\" y2=\"150\" class=\"m\"/><rect x=\"70\" y=\"82\" width=\"40\" height=\"26\" rx=\"3\" class=\"fo\"/><rect x=\"70\" y=\"82\" width=\"40\" height=\"26\" rx=\"3\" class=\"k\"/><text x=\"90\" y=\"76\" text-anchor=\"middle\" class=\"tn\">30 kg</text><rect x=\"220\" y=\"84\" width=\"40\" height=\"24\" rx=\"3\" class=\"fn\"/><rect x=\"220\" y=\"84\" width=\"40\" height=\"24\" rx=\"3\" class=\"k\"/><text x=\"240\" y=\"78\" text-anchor=\"middle\" class=\"tn\">20 kg</text><line x1=\"90\" y1=\"40\" x2=\"90\" y2=\"62\" class=\"m d\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"106\" class=\"m d\"/><line x1=\"240\" y1=\"40\" x2=\"240\" y2=\"62\" class=\"m d\"/><path d=\"M90 40h60 M90 36v8 M150 36v8\" class=\"k1\"/><text x=\"120\" y=\"34\" text-anchor=\"middle\" class=\"tn\">1.0 m</text><path d=\"M150 40h90 M150 36v8 M240 36v8\" class=\"a\"/><text x=\"195\" y=\"34\" text-anchor=\"middle\" class=\"to\">d = ?</text><line x1=\"90\" y1=\"116\" x2=\"90\" y2=\"146\" class=\"r\" marker-end=\"url(#ar)\"/><line x1=\"240\" y1=\"116\" x2=\"240\" y2=\"142\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"98\" y=\"140\" text-anchor=\"start\" class=\"tr\">30g</text><text x=\"248\" y=\"140\" text-anchor=\"start\" class=\"tr\">20g</text></svg>"
      }
    ]
  }
};
