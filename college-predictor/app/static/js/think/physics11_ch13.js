/* Physics Studio (Class 11), Chapter 13 Oscillations: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch13",
  "model": {
    "name": "Mean position, restoring force, ω, start, circle",
    "idea": "Every oscillation question has the same skeleton. Find where the body rests, show that a small push away brings a force back proportional to the push, read $\\omega$ from that force, fix the amplitude and phase from how the motion starts, then use the reference circle for times and energy for speeds.",
    "steps": [
      {
        "k": "Find the mean position",
        "ask": "Where is the net force on the body zero?",
        "tip": "For a hanging spring that is where $kx_0 = mg$, not where the spring has its natural length."
      },
      {
        "k": "Displace it and find the restoring force",
        "ask": "If I move it a small distance $x$ from the mean position, what net force pulls it back?",
        "tip": "It is SHM only if the force is $F = -kx$: proportional to $x$ and towards the mean position. For a pendulum this needs a small angle."
      },
      {
        "k": "Read off ω",
        "ask": "What plays the part of the spring constant, and what plays the part of the mass?",
        "tip": "$\\omega = \\sqrt{k/m}$ and $T = 2\\pi\\sqrt{m/k}$. For a simple pendulum $\\omega^2 = g/L$."
      },
      {
        "k": "Fix A and φ from the start",
        "ask": "Where is the body at $t = 0$, and which way is it moving?",
        "tip": "With $x = A\\cos(\\omega t + \\phi)$: released from rest at $x = +A$ means $\\phi = 0$. Released from rest, that position is an extreme, so its distance from the mean position is $A$."
      },
      {
        "k": "Circle for time, energy for speed",
        "ask": "Is the question about how long something takes, or about speed at a position?",
        "tip": "Time: angle swept on the reference circle divided by $\\omega$. Speed: $v = \\omega\\sqrt{A^2 - x^2}$, from $\\frac{1}{2}kA^2 = \\frac{1}{2}kx^2 + \\frac{1}{2}mv^2$."
      }
    ],
    "cues": [
      [
        "released from rest",
        "that point is an extreme position: its distance from the mean position is the amplitude"
      ],
      [
        "time taken to go from one position to another",
        "reference circle: find the angle the rotating radius sweeps, then $t = \\theta/\\omega$"
      ],
      [
        "speed at a given displacement",
        "energy: $v = \\omega\\sqrt{A^2 - x^2}$"
      ],
      [
        "kinetic energy equals potential energy",
        "$x = A/\\sqrt{2} \\approx 0.71A$, not $A/2$"
      ],
      [
        "mass hung on a vertical spring",
        "same period as on a horizontal spring, $2\\pi\\sqrt{m/k}$; only the mean position moves down by $mg/k$"
      ],
      [
        "pendulum on another planet, or of a different length",
        "$T = 2\\pi\\sqrt{L/g}$: use ratios, $T \\propto \\sqrt{L}$ and $T \\propto 1/\\sqrt{g}$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"12\" y1=\"40\" x2=\"12\" y2=\"100\" class=\"k w3\"/><polyline points=\"12,70 20,70 22.6,77 27.7,63 32.8,77 37.9,63 43.1,77 48.2,63 53.3,77 58.4,63 63.6,77 68.7,63 73.8,77 78.9,63 84.1,77 89.2,63 94.3,77 99.4,63 102,70 110,70\" class=\"k1\"/><rect x=\"110\" y=\"55\" width=\"30\" height=\"30\" class=\"fs\"/><rect x=\"110\" y=\"55\" width=\"30\" height=\"30\" class=\"k\"/><line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"120\" class=\"m d\"/><text x=\"100\" y=\"136\" text-anchor=\"middle\" class=\"tn\">O</text><line x1=\"12\" y1=\"101\" x2=\"160\" y2=\"101\" class=\"k1\"/><line x1=\"100\" y1=\"112\" x2=\"123\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"112\" y=\"128\" text-anchor=\"middle\" class=\"tn\">x</text><line x1=\"118\" y1=\"44\" x2=\"82\" y2=\"44\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"100\" y=\"32\" text-anchor=\"start\" class=\"to\">F = −kx</text><circle cx=\"232\" cy=\"70\" r=\"48\" class=\"m\"/><line x1=\"170\" y1=\"70\" x2=\"296\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"232\" y1=\"70\" x2=\"271.3\" y2=\"42.5\" class=\"a\"/><circle cx=\"271.3\" cy=\"42.5\" r=\"4\" class=\"dot\"/><line x1=\"271.3\" y1=\"42.5\" x2=\"271.3\" y2=\"70\" class=\"m d\"/><circle cx=\"271.3\" cy=\"70\" r=\"4\" class=\"ink\"/><path d=\"M246 70 A14 14 0 0 0 243.5 62\" class=\"a\"/><text x=\"250\" y=\"67\" text-anchor=\"start\" class=\"to\">ωt</text><text x=\"232\" y=\"136\" text-anchor=\"middle\" class=\"ts\">shadow does SHM</text><text x=\"150\" y=\"165\" text-anchor=\"middle\" class=\"tn\">ω = √(k/m)</text></svg>",
    "cap": "Restoring force back towards O; the shadow of a turning radius does the same motion"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why does the period of a simple pendulum not depend on the mass of its bob?",
      "hint": "Two things depend on the mass: the force that pulls the bob back, and how hard the bob is to accelerate. How does each one grow with mass?",
      "answer": "The restoring force is $mg\\sin\\theta$, which is proportional to the mass. The inertia that resists the acceleration is also the mass. In $ma = -mg\\sin\\theta$ the mass cancels, leaving an acceleration that depends only on $g$, $L$ and the angle, so $\\omega^2 = g/L$. It is the same reason all bodies fall with the same acceleration.",
      "fig": "<svg viewBox=\"0 0 290 180\"><line x1=\"30\" y1=\"15\" x2=\"260\" y2=\"15\" class=\"k w3\"/><line x1=\"90\" y1=\"15\" x2=\"122.4\" y2=\"114.9\" class=\"k1\"/><circle cx=\"122.4\" cy=\"114.9\" r=\"7\" class=\"fw\"/><circle cx=\"122.4\" cy=\"114.9\" r=\"7\" class=\"k1\"/><line x1=\"200\" y1=\"15\" x2=\"232.4\" y2=\"114.9\" class=\"k1\"/><circle cx=\"232.4\" cy=\"114.9\" r=\"15\" class=\"fo\"/><circle cx=\"232.4\" cy=\"114.9\" r=\"15\" class=\"k1\"/><text x=\"122.4\" y=\"138.9\" text-anchor=\"middle\" class=\"ts\">light bob</text><text x=\"232.4\" y=\"146.9\" text-anchor=\"middle\" class=\"ts\">heavy bob</text><text x=\"145\" y=\"174\" text-anchor=\"middle\" class=\"tn\">same L: same period?</text></svg>",
      "cap": "Same string length, bobs of very different mass"
    },
    {
      "type": "predict",
      "q": "Two identical pendulums are pulled aside, one by 5° and one by 10°, and released at the same moment. Predict which one reaches the lowest point first.",
      "hint": "The one pulled further has further to go, but it is also pulled back harder. For small angles, does the period depend on the amplitude?",
      "answer": "They arrive together. For small angles the motion is simple harmonic, and the period of SHM does not depend on the amplitude. Each takes a quarter of a period to reach the lowest point. The 10° pendulum has twice as far to go, but the restoring force is twice as big all the way, so it moves twice as fast at every matching stage.",
      "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"20\" y1=\"12\" x2=\"270\" y2=\"12\" class=\"k w3\"/><line x1=\"85\" y1=\"12\" x2=\"85\" y2=\"140\" class=\"m d\"/><line x1=\"205\" y1=\"12\" x2=\"205\" y2=\"140\" class=\"m d\"/><line x1=\"85\" y1=\"12\" x2=\"95.5\" y2=\"131.5\" class=\"k1\"/><circle cx=\"95.5\" cy=\"131.5\" r=\"8\" class=\"fo\"/><circle cx=\"95.5\" cy=\"131.5\" r=\"8\" class=\"k1\"/><line x1=\"205\" y1=\"12\" x2=\"225.8\" y2=\"130.2\" class=\"k1\"/><circle cx=\"225.8\" cy=\"130.2\" r=\"8\" class=\"fo\"/><circle cx=\"225.8\" cy=\"130.2\" r=\"8\" class=\"k1\"/><text x=\"85\" y=\"158\" text-anchor=\"middle\" class=\"tn\">5°</text><text x=\"205\" y=\"158\" text-anchor=\"middle\" class=\"tn\">10°</text><text x=\"145\" y=\"76\" text-anchor=\"middle\" class=\"ts\">which reaches</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"ts\">the bottom first?</text></svg>",
      "cap": "Released together from 5° and from 10°"
    },
    {
      "type": "flaw",
      "q": "A student says: \"At the mean position the speed is greatest, so the acceleration must be greatest there too.\" Where is the flaw?",
      "hint": "Acceleration depends on the force. What is the restoring force at the mean position? Large speed and large acceleration are not the same thing.",
      "answer": "In SHM $a = -\\omega^2x$, so the acceleration depends on the displacement, not the speed. At the mean position $x = 0$, so the force and the acceleration are zero, while the speed is greatest, $\\omega A$. At the extremes it is the other way round: the speed is zero and the acceleration is greatest, $\\omega^2A$. A car at a steady 100 km/h also has a large speed and zero acceleration.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"20\" y1=\"30\" x2=\"20\" y2=\"100\" class=\"k w3\"/><polyline points=\"20,65 28,65 30.5,72 35.4,58 40.4,72 45.3,58 50.3,72 55.2,58 60.1,72 65.1,58 70,72 75,58 79.9,72 84.9,58 89.8,72 94.8,58 99.7,72 104.6,58 109.6,72 114.5,58 117,65 125,65\" class=\"k1\"/><rect x=\"125\" y=\"50\" width=\"34\" height=\"30\" class=\"fs\"/><rect x=\"125\" y=\"50\" width=\"34\" height=\"30\" class=\"k\"/><line x1=\"20\" y1=\"81\" x2=\"270\" y2=\"81\" class=\"k1\"/><line x1=\"142\" y1=\"22\" x2=\"142\" y2=\"110\" class=\"m d\"/><text x=\"142\" y=\"124\" text-anchor=\"middle\" class=\"ts\">mean position</text><line x1=\"164\" y1=\"40\" x2=\"240\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"204\" y=\"30\" text-anchor=\"middle\" class=\"tn\">v = v_max</text><text x=\"250\" y=\"70\" text-anchor=\"middle\" class=\"to\">a = ?</text></svg>",
      "cap": "At the mean position, moving fastest"
    },
    {
      "type": "whatif",
      "q": "What if the amplitude of a spring–block oscillator is doubled? Say what happens to the period, the greatest speed and the total energy.",
      "hint": "Which of the three depends on the amplitude at all? Use $T = 2\\pi\\sqrt{m/k}$, $v_{max} = \\omega A$ and $E = \\frac{1}{2}kA^2$.",
      "answer": "The period does not change, because $T = 2\\pi\\sqrt{m/k}$ has no amplitude in it. The greatest speed doubles, $v_{max} = \\omega A$: the block has twice as far to go in the same time. The total energy becomes four times as large, because $E = \\frac{1}{2}kA^2$ depends on the square of the amplitude.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"145\" y1=\"44\" x2=\"145\" y2=\"80\" class=\"m d\"/><line x1=\"145\" y1=\"109\" x2=\"145\" y2=\"145\" class=\"m d\"/><path d=\"M110 40 H180 M110 35 V45 M180 35 V45\" class=\"k1\"/><text x=\"145\" y=\"28\" text-anchor=\"middle\" class=\"tn\">swings from −A to +A</text><rect x=\"132\" y=\"48\" width=\"26\" height=\"22\" class=\"fs\"/><rect x=\"132\" y=\"48\" width=\"26\" height=\"22\" class=\"k1\"/><path d=\"M75 105 H215 M75 100 V110 M215 100 V110\" class=\"a\"/><text x=\"145\" y=\"93\" text-anchor=\"middle\" class=\"to\">swings from −2A to +2A</text><rect x=\"132\" y=\"113\" width=\"26\" height=\"22\" class=\"fs\"/><rect x=\"132\" y=\"113\" width=\"26\" height=\"22\" class=\"k1\"/><text x=\"250\" y=\"70\" text-anchor=\"middle\" class=\"ts\">T? v_max? E?</text></svg>",
      "cap": "The same spring and block, swinging twice as far"
    },
    {
      "type": "compare",
      "q": "A spring–block oscillator and a simple pendulum both have a period of 1 s on Earth. Both are taken to the Moon, where $g$ is about $1.62$ m/s². Compare their periods there.",
      "hint": "Which of the two formulas, $2\\pi\\sqrt{m/k}$ or $2\\pi\\sqrt{L/g}$, contains $g$? What provides the restoring force in each?",
      "answer": "The spring–block period stays 1 s, because the restoring force comes from the spring and $T = 2\\pi\\sqrt{m/k}$ has no $g$ in it. The pendulum is pulled back by gravity, so its period grows: $T = 1 \\times \\sqrt{9.8/1.62} \\approx 2.46$ s. A pendulum clock would run slow on the Moon; a spring-driven one would not.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"30\" y1=\"15\" x2=\"120\" y2=\"15\" class=\"k w3\"/><polyline points=\"75,15 75,23 68,25 82,29 68,33 82,37 68,41 82,45 68,49 82,53 68,57 82,61 68,65 82,69 68,73 82,77 68,81 82,85 75,87 75,95\" class=\"k1\"/><rect x=\"60\" y=\"95\" width=\"30\" height=\"26\" class=\"fs\"/><rect x=\"60\" y=\"95\" width=\"30\" height=\"26\" class=\"k\"/><text x=\"75\" y=\"140\" text-anchor=\"middle\" class=\"tn\">spring–block</text><line x1=\"170\" y1=\"15\" x2=\"260\" y2=\"15\" class=\"k w3\"/><line x1=\"215\" y1=\"15\" x2=\"215\" y2=\"115\" class=\"k1\"/><circle cx=\"215\" cy=\"115\" r=\"10\" class=\"fo\"/><circle cx=\"215\" cy=\"115\" r=\"10\" class=\"k1\"/><text x=\"215\" y=\"140\" text-anchor=\"middle\" class=\"tn\">pendulum</text><text x=\"145\" y=\"162\" text-anchor=\"middle\" class=\"ts\">Earth: 1 s each. Moon: g = 1.62 m/s²</text></svg>",
      "cap": "Both tick once a second on Earth. On the Moon?"
    },
    {
      "type": "why",
      "q": "A ball dropped on a hard floor keeps bouncing to the same height, so its motion repeats. Why is this periodic motion not simple harmonic motion?",
      "hint": "In SHM, how must the force change as the body moves away from its mean position? What is the force on the ball for most of its flight?",
      "answer": "SHM needs a restoring force proportional to the displacement from a mean position, $F = -kx$. In the air the force on the ball is its weight, $mg$, the same at every height. It does not grow with distance from any mean position, so the motion is periodic but not simple harmonic. Its height against time is a chain of parabolas, not a sine curve."
    },
    {
      "type": "real",
      "q": "An old pendulum clock with a brass pendulum rod keeps good time in winter. Why does it lose time in summer?",
      "hint": "What happens to the length of a metal rod when it warms up? How does the period depend on the length?",
      "answer": "In summer the brass rod expands, so the pendulum becomes slightly longer. Since $T = 2\\pi\\sqrt{L/g}$, a longer pendulum swings more slowly, and the clock counts fewer ticks per real hour: it loses time. Brass expands by about $1.9 \\times 10^{-5}$ of its length per kelvin, so 20 °C warmer makes $L$ about 0.04 percent longer and $T$ about 0.02 percent longer, roughly 16 s lost per day. Good clocks use rods built so the expansions cancel.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"90\" y=\"8\" width=\"110\" height=\"160\" rx=\"8\" class=\"fw\"/><rect x=\"90\" y=\"8\" width=\"110\" height=\"160\" rx=\"8\" class=\"k\"/><circle cx=\"145\" cy=\"38\" r=\"22\" class=\"fw\"/><circle cx=\"145\" cy=\"38\" r=\"22\" class=\"k1\"/><line x1=\"145\" y1=\"38\" x2=\"145\" y2=\"24\" class=\"k1\"/><line x1=\"145\" y1=\"38\" x2=\"155\" y2=\"44\" class=\"k1\"/><line x1=\"145\" y1=\"62\" x2=\"145\" y2=\"140\" class=\"k\"/><circle cx=\"145\" cy=\"148\" r=\"10\" class=\"fo\"/><circle cx=\"145\" cy=\"148\" r=\"10\" class=\"k1\"/><path d=\"M210 62 V140 M205 62 H215 M205 140 H215\" class=\"a\"/><text x=\"220\" y=\"96\" text-anchor=\"start\" class=\"to\">L</text><text x=\"220\" y=\"112\" text-anchor=\"start\" class=\"ts\">grows</text><text x=\"45\" y=\"96\" text-anchor=\"middle\" class=\"ts\">summer:</text><text x=\"45\" y=\"112\" text-anchor=\"middle\" class=\"ts\">warmer</text></svg>",
      "cap": "A brass rod gets a little longer in summer"
    },
    {
      "type": "predict",
      "q": "A block on a spring oscillates with a frequency of 2 Hz. Predict how many times per second its kinetic energy reaches its greatest value.",
      "hint": "Where is the kinetic energy greatest? How many times does the block pass that point in one full oscillation?",
      "answer": "Four times per second. The kinetic energy is greatest at the mean position, and the block passes the mean position twice in each oscillation, once in each direction. With 2 oscillations per second that makes 4 maxima, so the kinetic energy (and the potential energy) varies at twice the frequency of the motion."
    }
  ],
  "worked": [
    {
      "title": "Time between two positions in SHM",
      "level": "JEE Main · Board 3 marks",
      "q": "A particle moves in SHM with amplitude 4 cm and period 2 s. Find the shortest time it takes to go from $x = +2$ cm to $x = -2$ cm, and its speed at $x = +2$ cm.",
      "hard": "The particle is not moving at a steady speed, so distance divided by an average speed gives the wrong time. The neat route is through the reference circle, which students often skip.",
      "steps": [
        {
          "move": "Read",
          "think": "$A = 4$ cm, $T = 2$ s, so $\\omega = 2\\pi/T = \\pi$ rad/s. They want a time, so I think of the reference circle. They also want a speed at a position, so I think of energy.",
          "write": "$\\omega = \\pi$ rad/s, $A = 4$ cm"
        },
        {
          "move": "Picture",
          "think": "A point goes round a circle of radius 4 cm at $\\omega$. Its shadow on the x-axis does the SHM. The shadow is at $+2$ cm when the radius makes an angle $\\theta$ with $\\cos\\theta = 2/4$.",
          "write": "$\\cos\\theta_1 = \\frac{1}{2} \\Rightarrow \\theta_1 = 60°$; $\\cos\\theta_2 = -\\frac{1}{2} \\Rightarrow \\theta_2 = 120°$",
          "fig": "<svg viewBox=\"0 0 300 175\"><circle cx=\"150\" cy=\"85\" r=\"60\" class=\"m\"/><line x1=\"76\" y1=\"85\" x2=\"226\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"85\" x2=\"180\" y2=\"33\" class=\"k\"/><line x1=\"150\" y1=\"85\" x2=\"120\" y2=\"33\" class=\"k\"/><circle cx=\"180\" cy=\"33\" r=\"4\" class=\"dot\"/><circle cx=\"120\" cy=\"33\" r=\"4\" class=\"dot\"/><line x1=\"180\" y1=\"33\" x2=\"180\" y2=\"85\" class=\"m d\"/><line x1=\"120\" y1=\"33\" x2=\"120\" y2=\"85\" class=\"m d\"/><text x=\"180\" y=\"103\" text-anchor=\"middle\" class=\"tn\">+2</text><text x=\"120\" y=\"103\" text-anchor=\"middle\" class=\"tn\">−2</text><text x=\"216\" y=\"101\" text-anchor=\"start\" class=\"ts\">+4</text><text x=\"84\" y=\"101\" text-anchor=\"end\" class=\"ts\">−4</text><path d=\"M166 85 A16 16 0 0 0 158 71.1\" class=\"k1\"/><text x=\"185\" y=\"81\" text-anchor=\"start\" class=\"tn\">60°</text><text x=\"188\" y=\"27\" text-anchor=\"start\" class=\"ts\">cos θ = ½</text><text x=\"112\" y=\"27\" text-anchor=\"end\" class=\"ts\">cos θ = −½</text></svg>",
          "cap": "Positions become angles on a circle of radius A"
        },
        {
          "move": "Do",
          "think": "Going straight from $+2$ to $-2$, the radius sweeps from 60° to 120°: that is 60°, or $\\pi/3$ rad. Time is angle over $\\omega$.",
          "write": "$t = \\dfrac{\\pi/3}{\\pi} = \\dfrac{1}{3}$ s, which is $T/6$",
          "fig": "<svg viewBox=\"0 0 300 175\"><circle cx=\"150\" cy=\"85\" r=\"60\" class=\"m\"/><line x1=\"76\" y1=\"85\" x2=\"226\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M180 33 A60 60 0 0 0 120 33\" class=\"a w3\"/><line x1=\"150\" y1=\"85\" x2=\"180\" y2=\"33\" class=\"k1\"/><line x1=\"150\" y1=\"85\" x2=\"120\" y2=\"33\" class=\"k1\"/><circle cx=\"180\" cy=\"33\" r=\"4\" class=\"dot\"/><circle cx=\"120\" cy=\"33\" r=\"4\" class=\"dot\"/><text x=\"150\" y=\"15\" text-anchor=\"middle\" class=\"to\">π/3 rad</text><text x=\"150\" y=\"168\" text-anchor=\"middle\" class=\"tg\">t = (π/3) ÷ π = 1/3 s</text></svg>",
          "cap": "The radius sweeps 60°, a sixth of a turn"
        },
        {
          "move": "Do",
          "think": "Speed at $x = 2$ cm, from $v = \\omega\\sqrt{A^2 - x^2}$.",
          "write": "$v = \\pi\\sqrt{16 - 4} = \\pi\\sqrt{12} \\approx 10.9$ cm/s"
        },
        {
          "move": "Check",
          "think": "The half-way stretch from $+A/2$ to $-A/2$ is the fast middle part, so it should take less than half of the $T/2$ needed for the whole trip from $+A$ to $-A$. $T/6$ is less than $T/4$: good. The speed is a bit below $v_{max} = 4\\pi \\approx 12.6$ cm/s, as it should be away from the centre.",
          "write": "$\\frac{1}{3}$ s $\\lt \\frac{1}{2}$ s ✓; $10.9 \\lt 12.6$ cm/s ✓"
        }
      ],
      "answer": "The shortest time is $\\dfrac{1}{3}$ s ($T/6$), and the speed at $x = +2$ cm is $\\pi\\sqrt{12} \\approx 10.9$ cm/s.",
      "carry": "For times in SHM, turn positions into angles on the reference circle and divide the angle swept by $\\omega$. For speeds at a position, use energy.",
      "fig": "<svg viewBox=\"0 0 300 115\"><line x1=\"20\" y1=\"60\" x2=\"290\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"38\" y1=\"55\" x2=\"38\" y2=\"65\" class=\"k1\"/><text x=\"38\" y=\"82\" text-anchor=\"middle\" class=\"ts\">−4</text><line x1=\"94\" y1=\"55\" x2=\"94\" y2=\"65\" class=\"k1\"/><text x=\"94\" y=\"82\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"150\" y1=\"55\" x2=\"150\" y2=\"65\" class=\"k1\"/><text x=\"150\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"206\" y1=\"55\" x2=\"206\" y2=\"65\" class=\"k1\"/><text x=\"206\" y=\"82\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"262\" y1=\"55\" x2=\"262\" y2=\"65\" class=\"k1\"/><text x=\"262\" y=\"82\" text-anchor=\"middle\" class=\"ts\">4</text><circle cx=\"206\" cy=\"60\" r=\"5\" class=\"dot\"/><line x1=\"206\" y1=\"46\" x2=\"94\" y2=\"46\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"36\" text-anchor=\"middle\" class=\"to\">shortest time from +2 to −2 cm?</text><text x=\"282\" y=\"82\" text-anchor=\"middle\" class=\"ts\">cm</text><text x=\"150\" y=\"106\" text-anchor=\"middle\" class=\"tn\">x = A cos(ωt + φ)</text></svg>",
      "cap": "Amplitude 4 cm, period 2 s"
    },
    {
      "title": "A block bobbing on a vertical spring",
      "level": "Board 3 marks · JEE Main",
      "q": "A 0.5 kg block hung from a spring stretches it by 4.9 cm and rests. It is pulled down a further 3 cm and released. Find (a) the spring constant, (b) the period, (c) the greatest speed and (d) the greatest and least force the spring exerts. Take $g = 9.8$ m/s².",
      "hard": "There are two lengths, 4.9 cm and 3 cm, and it is easy to put the wrong one in the wrong place. Gravity seems to change the motion, but it only moves the mean position.",
      "steps": [
        {
          "move": "Read",
          "think": "The 4.9 cm stretch is the equilibrium, the mean position. The extra 3 cm, released from rest, is the amplitude. Keep them apart.",
          "write": "$x_0 = 0.049$ m (equilibrium stretch), $A = 0.03$ m"
        },
        {
          "move": "Recall",
          "think": "At rest the spring force balances the weight. Measured from the new mean position, the net force is $-kx$, so the motion is SHM with the usual $\\omega$; gravity only shifted the centre.",
          "write": "$kx_0 = mg$, $\\omega = \\sqrt{k/m}$"
        },
        {
          "move": "Do",
          "think": "(a) and (b).",
          "write": "$k = \\dfrac{0.5 \\times 9.8}{0.049} = 100$ N/m; $T = 2\\pi\\sqrt{\\dfrac{0.5}{100}} \\approx 0.444$ s"
        },
        {
          "move": "Do",
          "think": "(c) The greatest speed is at the mean position: $\\omega A$, with $\\omega = \\sqrt{200} \\approx 14.1$ rad/s.",
          "write": "$v_{max} = 14.14 \\times 0.03 \\approx 0.42$ m/s"
        },
        {
          "move": "Do",
          "think": "(d) The spring force depends on the total stretch. Lowest point: $4.9 + 3 = 7.9$ cm. Highest point: $4.9 - 3 = 1.9$ cm, still stretched, so the spring never goes slack.",
          "write": "$F_{max} = 100 \\times 0.079 = 7.9$ N; $F_{min} = 100 \\times 0.019 = 1.9$ N",
          "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"10\" y=\"20\" width=\"130\" height=\"60\" rx=\"8\" class=\"fo\"/><text x=\"75\" y=\"47\" text-anchor=\"middle\" class=\"to\">lowest point</text><text x=\"75\" y=\"63\" text-anchor=\"middle\" class=\"ts\">stretch 4.9 + 3 = 7.9 cm</text><rect x=\"160\" y=\"20\" width=\"130\" height=\"60\" rx=\"8\" class=\"fn\"/><text x=\"225\" y=\"47\" text-anchor=\"middle\" class=\"tn\">highest point</text><text x=\"225\" y=\"63\" text-anchor=\"middle\" class=\"ts\">stretch 4.9 − 3 = 1.9 cm</text><text x=\"75\" y=\"110\" text-anchor=\"middle\" class=\"tg\">F = 7.9 N</text><text x=\"225\" y=\"110\" text-anchor=\"middle\" class=\"tg\">F = 1.9 N</text><text x=\"150\" y=\"145\" text-anchor=\"middle\" class=\"tn\">average 4.9 N = mg</text></svg>",
          "cap": "Spring force uses the total stretch"
        },
        {
          "move": "Check",
          "think": "The two forces average to $4.9$ N, which is the weight, $0.5 \\times 9.8$: right, because the mean position is where the spring holds the weight. Also $T = 2\\pi\\sqrt{x_0/g} = 2\\pi\\sqrt{0.049/9.8} \\approx 0.444$ s: same.",
          "write": "$(7.9 + 1.9)/2 = 4.9$ N $= mg$ ✓"
        }
      ],
      "answer": "(a) $k = 100$ N/m. (b) $T \\approx 0.444$ s. (c) $v_{max} \\approx 0.42$ m/s. (d) Greatest spring force 7.9 N (at the lowest point), least 1.9 N (at the highest point).",
      "carry": "For a vertical spring, find the mean position from $kx_0 = mg$, measure the amplitude from there, and remember that the spring force uses the total stretch while the SHM uses the displacement from the mean position.",
      "fig": "<svg viewBox=\"0 0 300 185\"><line x1=\"40\" y1=\"12\" x2=\"120\" y2=\"12\" class=\"k w3\"/><polyline points=\"80,12 80,20 73,22.3 87,27 73,31.7 87,36.3 73,41 87,45.7 73,50.3 87,55 73,59.7 87,64.3 73,69 87,73.7 73,78.3 87,83 73,87.7 87,92.3 73,97 87,101.7 80,104 80,112\" class=\"k1\"/><rect x=\"65\" y=\"112\" width=\"30\" height=\"26\" class=\"fs\"/><rect x=\"65\" y=\"112\" width=\"30\" height=\"26\" class=\"k\"/><text x=\"80\" y=\"155\" text-anchor=\"middle\" class=\"tn\">0.5 kg</text><line x1=\"130\" y1=\"62\" x2=\"222\" y2=\"62\" class=\"m d\"/><text x=\"226\" y=\"66\" text-anchor=\"start\" class=\"ts\">natural end</text><line x1=\"100\" y1=\"112\" x2=\"222\" y2=\"112\" class=\"m d\"/><text x=\"226\" y=\"116\" text-anchor=\"start\" class=\"ts\">at rest</text><path d=\"M190 62 V112 M185 62 H195 M185 112 H195\" class=\"k1\"/><text x=\"184\" y=\"92\" text-anchor=\"end\" class=\"tn\">4.9 cm</text><path d=\"M210 112 V142 M205 142 H215\" class=\"a\"/><line x1=\"210\" y1=\"112\" x2=\"210\" y2=\"142\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"216\" y=\"136\" text-anchor=\"start\" class=\"to\">3 cm</text><text x=\"216\" y=\"154\" text-anchor=\"start\" class=\"ts\">then release</text></svg>",
      "cap": "Hung, stretched 4.9 cm, then pulled 3 cm further"
    },
    {
      "title": "The simple pendulum is SHM for small angles",
      "level": "Board 5 marks (derivation)",
      "q": "A bob of mass $m$ hangs from a light string of length $L$. Show that for small angles it moves in simple harmonic motion, and find its period.",
      "hard": "The bob moves on an arc, not a straight line, and the restoring force contains $\\sin\\theta$, not $\\theta$. Both need careful handling.",
      "steps": [
        {
          "move": "Picture",
          "think": "Pull the bob to angle $\\theta$. Two forces act: tension along the string and weight $mg$ straight down. Split the weight along the string ($mg\\cos\\theta$) and along the arc ($mg\\sin\\theta$). The tension has no part along the arc.",
          "write": "Restoring force along the arc $= mg\\sin\\theta$, towards the lowest point",
          "fig": "<svg viewBox=\"0 0 300 210\"><line x1=\"60\" y1=\"12\" x2=\"180\" y2=\"12\" class=\"k w3\"/><line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"150\" class=\"m d\"/><line x1=\"120\" y1=\"12\" x2=\"170.7\" y2=\"120.8\" class=\"k1\"/><circle cx=\"170.7\" cy=\"120.8\" r=\"9\" class=\"fo\"/><circle cx=\"170.7\" cy=\"120.8\" r=\"9\" class=\"k1\"/><line x1=\"170.7\" y1=\"120.8\" x2=\"170.7\" y2=\"200.8\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"164.7\" y=\"200.8\" text-anchor=\"end\" class=\"tn\">mg</text><line x1=\"170.7\" y1=\"120.8\" x2=\"201.4\" y2=\"186.5\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"207.4\" y=\"192.5\" text-anchor=\"start\" class=\"ts\">mg cos θ</text><line x1=\"170.7\" y1=\"120.8\" x2=\"140.1\" y2=\"135\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"134.7\" y=\"164.8\" text-anchor=\"end\" class=\"to\">mg sin θ</text></svg>",
          "cap": "Only the part of the weight along the arc pulls the bob back"
        },
        {
          "move": "Recall",
          "think": "For rotation about the support, torque equals moment of inertia times angular acceleration. The arm of $mg\\sin\\theta$ is $L$, and $I = mL^2$ for a point bob.",
          "write": "$\\tau = -mgL\\sin\\theta$ and $\\tau = I\\alpha = mL^2\\alpha$"
        },
        {
          "move": "Do",
          "think": "Set them equal. The minus sign says the torque turns the bob back towards $\\theta = 0$.",
          "write": "$mL^2\\alpha = -mgL\\sin\\theta \\Rightarrow \\alpha = -\\dfrac{g}{L}\\sin\\theta$"
        },
        {
          "move": "Idea",
          "think": "This is not yet SHM, because of the $\\sin\\theta$. For small angles in radians, $\\sin\\theta \\approx \\theta$ (at 10° the error is only about 0.5 percent).",
          "write": "$\\alpha \\approx -\\dfrac{g}{L}\\theta$, the SHM form $\\alpha = -\\omega^2\\theta$",
          "fig": "<svg viewBox=\"0 0 300 180\"><line x1=\"40\" y1=\"150\" x2=\"272\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"20\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"165\" text-anchor=\"end\" class=\"tn\">θ (rad)</text><line x1=\"40\" y1=\"150\" x2=\"250.1\" y2=\"37.5\" class=\"m d\"/><polyline points=\"40,150 44.6,147.5 49.2,145.1 53.8,142.6 58.3,140.2 62.9,137.8 67.5,135.4 72.1,133 76.7,130.6 81.3,128.2 85.8,125.9 90.4,123.6 95,121.3 99.6,119 104.2,116.8 108.7,114.6 113.3,112.5 117.9,110.4 122.5,108.3 127.1,106.3 131.7,104.3 136.3,102.4 140.8,100.5 145.4,98.7 150,97 154.6,95.3 159.2,93.6 163.8,92 168.3,90.5 172.9,89 177.5,87.6 182.1,86.3 186.7,85 191.3,83.9 195.8,82.7 200.4,81.7 205,80.7 209.6,79.8 214.2,79 218.7,78.2 223.3,77.6 227.9,77 232.5,76.4 237.1,76 241.7,75.6 246.3,75.4 250.8,75.2 255.4,75 260,75\" class=\"a\"/><text x=\"238.9\" y=\"41.5\" text-anchor=\"end\" class=\"tn\">θ</text><text x=\"250.1\" y=\"93\" text-anchor=\"middle\" class=\"to\">sin θ</text><rect x=\"40\" y=\"127.5\" width=\"42\" height=\"22.5\" class=\"fg\"/><line x1=\"40\" y1=\"150\" x2=\"82\" y2=\"127.5\" class=\"g\"/><text x=\"61\" y=\"168\" text-anchor=\"middle\" class=\"tg\">small: same</text></svg>",
          "cap": "For small angles, sin θ and θ are almost the same"
        },
        {
          "move": "Do",
          "think": "Read off $\\omega$ and turn it into the period.",
          "write": "$\\omega = \\sqrt{\\dfrac{g}{L}}$, $\\quad T = 2\\pi\\sqrt{\\dfrac{L}{g}}$"
        },
        {
          "move": "Check",
          "think": "Units: $\\sqrt{\\text{m}/(\\text{m s}^{-2})}$ = s. The mass cancelled, as it should. A longer string gives a slower swing, which matches experience. For $L = 1$ m, $T \\approx 2$ s.",
          "write": "$T = 2\\pi\\sqrt{1/9.8} \\approx 2.0$ s for 1 m ✓"
        }
      ],
      "answer": "For small angles $\\alpha = -(g/L)\\theta$, which is SHM with $\\omega = \\sqrt{g/L}$, so $T = 2\\pi\\sqrt{L/g}$, independent of the mass and (for small swings) of the amplitude.",
      "carry": "To prove SHM, write the restoring force or torque, bring it to the form (acceleration) $= -(\\text{constant}) \\times$ (displacement), using a small-angle step if needed, and read $\\omega^2$ as that constant.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"90\" y1=\"12\" x2=\"210\" y2=\"12\" class=\"k w3\"/><line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"150\" class=\"m d\"/><line x1=\"150\" y1=\"12\" x2=\"198.7\" y2=\"132.5\" class=\"k1\"/><circle cx=\"198.7\" cy=\"132.5\" r=\"10\" class=\"fo\"/><circle cx=\"198.7\" cy=\"132.5\" r=\"10\" class=\"k1\"/><path d=\"M150 52 A40 40 0 0 0 165 49.1\" class=\"k1\"/><text x=\"160\" y=\"66\" text-anchor=\"start\" class=\"tn\">θ</text><text x=\"122\" y=\"80\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"212\" y=\"140\" text-anchor=\"start\" class=\"tn\">m</text></svg>",
      "cap": "A bob of mass m on a string of length L, pulled to angle θ"
    }
  ],
  "stuck": [
    {
      "move": "Draw the reference circle",
      "how": "Draw a circle of radius $A$ and let its radius turn at $\\omega$. The shadow of its tip on a diameter does the SHM. Positions become angles.",
      "eg": "From $x = A/2$ to $x = -A/2$, the radius turns from 60° to 120°, so the time is $(\\pi/3)/\\omega = T/6$.",
      "fig": "<svg viewBox=\"0 0 280 162\"><circle cx=\"140\" cy=\"80\" r=\"55\" class=\"m\"/><line x1=\"71\" y1=\"80\" x2=\"211\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M167.5 32.4 A55 55 0 0 0 112.5 32.4\" class=\"a w3\"/><circle cx=\"167.5\" cy=\"32.4\" r=\"4\" class=\"dot\"/><circle cx=\"112.5\" cy=\"32.4\" r=\"4\" class=\"dot\"/><line x1=\"167.5\" y1=\"32.4\" x2=\"167.5\" y2=\"80\" class=\"m d\"/><line x1=\"112.5\" y1=\"32.4\" x2=\"112.5\" y2=\"80\" class=\"m d\"/><text x=\"167.5\" y=\"98\" text-anchor=\"middle\" class=\"tn\">A/2</text><text x=\"112.5\" y=\"98\" text-anchor=\"middle\" class=\"tn\">−A/2</text><text x=\"140\" y=\"156\" text-anchor=\"middle\" class=\"tg\">time = T/6</text></svg>",
      "cap": "From A/2 to −A/2: the radius turns from 60° to 120°"
    },
    {
      "move": "Test the extreme points",
      "how": "Check a formula at the mean position and at the extremes, where you already know the answer.",
      "eg": "$v = \\omega\\sqrt{A^2 - x^2}$ gives $v = 0$ at $x = \\pm A$ and $v = \\omega A$ at $x = 0$. Both right, so the formula is believable.",
      "fig": "<svg viewBox=\"0 0 280 160\"><line x1=\"20\" y1=\"130\" x2=\"270\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"130\" x2=\"140\" y2=\"16\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266\" y=\"146\" text-anchor=\"end\" class=\"tn\">x</text><text x=\"132\" y=\"22\" text-anchor=\"end\" class=\"tn\">v</text><polyline points=\"40,130 45,98.8 50,86.4 55,77.3 60,70 65,63.9 70,58.6 75,54 80,50 85,46.5 90,43.4 95,40.7 100,38.3 105,36.3 110,34.6 115,33.2 120,32 125,31.1 130,30.5 135,30.1 140,30 145,30.1 150,30.5 155,31.1 160,32 165,33.2 170,34.6 175,36.3 180,38.3 185,40.7 190,43.4 195,46.5 200,50 205,54 210,58.6 215,63.9 220,70 225,77.3 230,86.4 235,98.8 240,130\" class=\"a\"/><circle cx=\"40\" cy=\"130\" r=\"4\" class=\"dot\"/><circle cx=\"240\" cy=\"130\" r=\"4\" class=\"dot\"/><circle cx=\"140\" cy=\"30\" r=\"4\" class=\"dot\"/><text x=\"40\" y=\"148\" text-anchor=\"middle\" class=\"tn\">−A</text><text x=\"240\" y=\"148\" text-anchor=\"middle\" class=\"tn\">+A</text><text x=\"148\" y=\"26\" text-anchor=\"start\" class=\"tg\">ωA</text></svg>",
      "cap": "Speed against position: zero at the ends, ωA in the middle"
    },
    {
      "move": "Guess the form from units",
      "how": "If you forget a formula, combine the quantities it can depend on so that the units come out right.",
      "eg": "A pendulum's period can depend on $L$ (m), $g$ (m/s²) and $m$ (kg). Only $\\sqrt{L/g}$ gives seconds, and no power of $m$ can be cancelled, so the mass cannot appear.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"5\" y=\"12\" width=\"60\" height=\"44\" rx=\"8\" class=\"fn\"/><text x=\"35\" y=\"31\" text-anchor=\"middle\" class=\"tn\">L</text><text x=\"35\" y=\"47\" text-anchor=\"middle\" class=\"ts\">m</text><rect x=\"75\" y=\"12\" width=\"60\" height=\"44\" rx=\"8\" class=\"fn\"/><text x=\"105\" y=\"31\" text-anchor=\"middle\" class=\"tn\">g</text><text x=\"105\" y=\"47\" text-anchor=\"middle\" class=\"ts\">m/s²</text><rect x=\"145\" y=\"12\" width=\"60\" height=\"44\" rx=\"8\" class=\"fn\"/><text x=\"175\" y=\"31\" text-anchor=\"middle\" class=\"tn\">m</text><text x=\"175\" y=\"47\" text-anchor=\"middle\" class=\"ts\">kg</text><text x=\"215\" y=\"40\" text-anchor=\"middle\" class=\"t\">→</text><rect x=\"228\" y=\"12\" width=\"66\" height=\"44\" rx=\"8\" class=\"fg\"/><text x=\"261\" y=\"40\" text-anchor=\"middle\" class=\"tg\">√(L/g)</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">no way to cancel kg, so m cannot appear</text></svg>",
      "cap": "Only √(L/g) comes out in seconds"
    },
    {
      "move": "Use energy conservation",
      "how": "Total energy $\\frac{1}{2}kA^2$ stays the same; at any position it is shared between kinetic and potential energy.",
      "eg": "Where is $K = U$? Each is half of $\\frac{1}{2}kA^2$, so $\\frac{1}{2}kx^2 = \\frac{1}{4}kA^2$, giving $x = A/\\sqrt{2}$.",
      "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"30\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"140\" x2=\"150\" y2=\"18\" class=\"k1\"/><polyline points=\"40,30 45.5,40.7 51,50.9 56.5,60.5 62,69.6 67.5,78.1 73,86.1 78.5,93.5 84,100.4 89.5,106.7 95,112.5 100.5,117.7 106,122.4 111.5,126.5 117,130.1 122.5,133.1 128,135.6 133.5,137.5 139,138.9 144.5,139.7 150,140 155.5,139.7 161,138.9 166.5,137.5 172,135.6 177.5,133.1 183,130.1 188.5,126.5 194,122.4 199.5,117.7 205,112.5 210.5,106.7 216,100.4 221.5,93.5 227,86.1 232.5,78.1 238,69.6 243.5,60.5 249,50.9 254.5,40.7 260,30\" class=\"k\"/><line x1=\"40\" y1=\"30\" x2=\"260\" y2=\"30\" class=\"m d\"/><text x=\"264\" y=\"34\" text-anchor=\"start\" class=\"tn\">E</text><line x1=\"227.78174593052023\" y1=\"140\" x2=\"227.78174593052023\" y2=\"30\" class=\"a\"/><circle cx=\"227.8\" cy=\"85\" r=\"4\" class=\"dot\"/><text x=\"219.8\" y=\"125\" text-anchor=\"end\" class=\"tn\">U</text><text x=\"219.8\" y=\"50\" text-anchor=\"end\" class=\"to\">K</text><text x=\"227.8\" y=\"156\" text-anchor=\"middle\" class=\"to\">A/√2</text><text x=\"90\" y=\"60\" text-anchor=\"middle\" class=\"ts\">U = ½kx²</text></svg>",
      "cap": "At x = A/√2 the energy is shared equally"
    },
    {
      "move": "Borrow the spring pattern",
      "how": "Write the net force as $-(\\text{something})x$ for a small displacement. That something plays the part of $k$, so $\\omega^2$ = something divided by the mass.",
      "eg": "A block between two springs $k_1$ and $k_2$: moved by $x$, one spring pulls and the other pushes, so $F = -(k_1 + k_2)x$ and $\\omega = \\sqrt{(k_1 + k_2)/m}$.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"15\" y1=\"30\" x2=\"15\" y2=\"100\" class=\"k w3\"/><line x1=\"285\" y1=\"30\" x2=\"285\" y2=\"100\" class=\"k w3\"/><polyline points=\"15,65 23,65 26.5,72 33.4,58 40.3,72 47.3,58 54.2,72 61.1,58 68,72 75,58 81.9,72 88.8,58 95.8,72 102.7,58 109.6,72 116.5,58 120,65 128,65\" class=\"k1\"/><polyline points=\"172,65 180,65 183.5,72 190.4,58 197.3,72 204.3,58 211.2,72 218.1,58 225,72 232,58 238.9,72 245.8,58 252.8,72 259.7,58 266.6,72 273.5,58 277,65 285,65\" class=\"k1\"/><rect x=\"128\" y=\"50\" width=\"44\" height=\"30\" class=\"fs\"/><rect x=\"128\" y=\"50\" width=\"44\" height=\"30\" class=\"k\"/><text x=\"70\" y=\"46\" text-anchor=\"middle\" class=\"tn\">k₁</text><text x=\"230\" y=\"46\" text-anchor=\"middle\" class=\"tn\">k₂</text><line x1=\"15\" y1=\"81\" x2=\"285\" y2=\"81\" class=\"k1\"/><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"to\">F = −(k₁ + k₂)x</text></svg>",
      "cap": "Move the block by x: one spring pulls, the other pushes, both back"
    },
    {
      "move": "Simplify for small angles",
      "how": "When a $\\sin\\theta$ or $\\tan\\theta$ stops the equation from looking like SHM, try $\\sin\\theta \\approx \\theta$ (in radians) for small angles.",
      "eg": "At 10°, $\\theta = 0.1745$ rad and $\\sin\\theta = 0.1736$: the difference is about 0.5 percent, so the pendulum is very nearly SHM.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"30\" y=\"10\" width=\"240\" height=\"26\" class=\"fn\"/><text x=\"70\" y=\"28\" text-anchor=\"middle\" class=\"tn\">θ</text><text x=\"150\" y=\"28\" text-anchor=\"middle\" class=\"tn\">θ (rad)</text><text x=\"230\" y=\"28\" text-anchor=\"middle\" class=\"tn\">sin θ</text><text x=\"70\" y=\"54\" text-anchor=\"middle\" class=\"tg\">5°</text><text x=\"150\" y=\"54\" text-anchor=\"middle\" class=\"tg\">0.0873</text><text x=\"230\" y=\"54\" text-anchor=\"middle\" class=\"tg\">0.0872</text><line x1=\"30\" y1=\"36\" x2=\"270\" y2=\"36\" class=\"m\"/><text x=\"70\" y=\"80\" text-anchor=\"middle\" class=\"tg\">10°</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"tg\">0.1745</text><text x=\"230\" y=\"80\" text-anchor=\"middle\" class=\"tg\">0.1736</text><line x1=\"30\" y1=\"62\" x2=\"270\" y2=\"62\" class=\"m\"/><text x=\"70\" y=\"106\" text-anchor=\"middle\" class=\"tr\">30°</text><text x=\"150\" y=\"106\" text-anchor=\"middle\" class=\"tr\">0.5236</text><text x=\"230\" y=\"106\" text-anchor=\"middle\" class=\"tr\">0.5000</text><line x1=\"30\" y1=\"88\" x2=\"270\" y2=\"88\" class=\"m\"/><rect x=\"30\" y=\"10\" width=\"240\" height=\"104\" class=\"k1\"/><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"ts\">close for small angles, not for 30°</text></svg>",
      "cap": "sin θ is close to θ for small angles, in radians"
    }
  ],
  "checks": [
    "Angles inside $\\sin$ and $\\cos$ are in radians: $\\omega t$ is in radians, not degrees.",
    "Speed is greatest at the mean position, acceleration is greatest at the extremes, and acceleration always points opposite to the displacement.",
    "The period of SHM does not depend on the amplitude; for a pendulum this holds only for small angles.",
    "$K = U$ at $x = A/\\sqrt{2} \\approx 0.71A$, and kinetic energy repeats at twice the frequency of the motion."
  ],
  "life": {
    "examples": [
      {
        "title": "The seconds pendulum",
        "q": "Find the length of a simple pendulum whose period is exactly 2 s, so that each swing from one side to the other takes 1 s. Take $g = 9.8$ m/s².",
        "life": "Tall pendulum clocks (grandfather clocks) have a pendulum close to 1 m long. Each swing takes one second, which is why they tick once a second.",
        "solve": "The real thing says: about a metre. Prove it: $T = 2\\pi\\sqrt{L/g}$, so $L = \\dfrac{gT^2}{4\\pi^2} = \\dfrac{9.8 \\times 4}{4\\pi^2} \\approx 0.993$ m. One full period is two swings, so each swing takes 1 s.",
        "cap": "A pendulum about 0.99 m long: one tick per second",
        "fig": "<svg viewBox=\"0 0 300 185\"><rect x=\"110\" y=\"5\" width=\"80\" height=\"175\" rx=\"6\" class=\"fw\"/><rect x=\"110\" y=\"5\" width=\"80\" height=\"175\" rx=\"6\" class=\"k\"/><circle cx=\"150\" cy=\"32\" r=\"20\" class=\"fw\"/><circle cx=\"150\" cy=\"32\" r=\"20\" class=\"k1\"/><line x1=\"150\" y1=\"32\" x2=\"150\" y2=\"20\" class=\"k1\"/><line x1=\"150\" y1=\"32\" x2=\"160\" y2=\"38\" class=\"k1\"/><line x1=\"150\" y1=\"55\" x2=\"150\" y2=\"162\" class=\"m d\"/><line x1=\"150\" y1=\"55\" x2=\"171.8\" y2=\"157.7\" class=\"k1\"/><circle cx=\"171.8\" cy=\"157.7\" r=\"9\" class=\"fo\"/><circle cx=\"171.8\" cy=\"157.7\" r=\"9\" class=\"k1\"/><path d=\"M205 55 V160 M200 55 H210 M200 160 H210\" class=\"a\"/><text x=\"214\" y=\"104\" text-anchor=\"start\" class=\"to\">0.99 m</text><text x=\"214\" y=\"120\" text-anchor=\"start\" class=\"tn\">T = 2 s</text><text x=\"55\" y=\"104\" text-anchor=\"middle\" class=\"ts\">one swing</text><text x=\"55\" y=\"120\" text-anchor=\"middle\" class=\"ts\">= 1 s</text></svg>"
      },
      {
        "title": "Period and mass on a spring",
        "q": "A car body of mass 900 kg bobs up and down on its springs. Four passengers add 300 kg. By what factor does the period of the bounce change? Treat it as a spring–block system and ignore the shock absorbers.",
        "life": "A car full of passengers bobs up and down more slowly after a speed breaker than the same car when it is empty.",
        "solve": "The real thing says: heavier, slower bounce. Prove it: $T = 2\\pi\\sqrt{m/k}$ with the same springs, so $\\dfrac{T_2}{T_1} = \\sqrt{\\dfrac{1200}{900}} \\approx 1.15$. The bounce takes about 15 percent longer.",
        "cap": "Same springs, more mass: a slower bounce",
        "fig": "<svg viewBox=\"0 0 300 170\"><path d=\"M40 80 L70 80 L95 50 L190 50 L220 80 L260 80 L260 110 L40 110 Z\" class=\"fs\"/><path d=\"M40 80 L70 80 L95 50 L190 50 L220 80 L260 80 L260 110 L40 110 Z\" class=\"k\"/><circle cx=\"120\" cy=\"70\" r=\"7\" class=\"fn\"/><circle cx=\"120\" cy=\"70\" r=\"7\" class=\"k1\"/><circle cx=\"145\" cy=\"70\" r=\"7\" class=\"fn\"/><circle cx=\"145\" cy=\"70\" r=\"7\" class=\"k1\"/><circle cx=\"170\" cy=\"70\" r=\"7\" class=\"fn\"/><circle cx=\"170\" cy=\"70\" r=\"7\" class=\"k1\"/><circle cx=\"195\" cy=\"76\" r=\"6\" class=\"fn\"/><circle cx=\"195\" cy=\"76\" r=\"6\" class=\"k1\"/><polyline points=\"85,110 85,113.5 79,115.3 91,118.8 79,122.3 91,125.8 79,129.3 91,132.8 79,136.3 91,139.8 85,141.5 85,145\" class=\"k1\"/><polyline points=\"215,110 215,113.5 209,115.3 221,118.8 209,122.3 221,125.8 209,129.3 221,132.8 209,136.3 221,139.8 215,141.5 215,145\" class=\"k1\"/><circle cx=\"85\" cy=\"150\" r=\"10\" class=\"fw\"/><circle cx=\"85\" cy=\"150\" r=\"10\" class=\"k\"/><circle cx=\"215\" cy=\"150\" r=\"10\" class=\"fw\"/><circle cx=\"215\" cy=\"150\" r=\"10\" class=\"k\"/><line x1=\"20\" y1=\"161\" x2=\"280\" y2=\"161\" class=\"k1\"/><text x=\"150\" y=\"24\" text-anchor=\"middle\" class=\"tn\">m: 900 kg → 1200 kg</text><line x1=\"275\" y1=\"70\" x2=\"275\" y2=\"100\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"275\" y1=\"100\" x2=\"275\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/></svg>"
      },
      {
        "title": "Period depends on length",
        "q": "Two swings in a park hang on chains 2.5 m and 1.6 m long. Treating each as a simple pendulum, find their periods for small swings and compare them.",
        "life": "In a park, a swing with long chains goes back and forth more slowly than a swing with short chains.",
        "solve": "The real thing says: the longer swing is slower. Prove it: $T = 2\\pi\\sqrt{L/g}$ gives $2\\pi\\sqrt{2.5/9.8} \\approx 3.17$ s and $2\\pi\\sqrt{1.6/9.8} \\approx 2.54$ s. The ratio is $\\sqrt{2.5/1.6} = 1.25$, so the longer swing takes a quarter longer for each swing.",
        "cap": "Longer chains, longer period",
        "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"20\" y1=\"12\" x2=\"280\" y2=\"12\" class=\"k w4\"/><line x1=\"90\" y1=\"12\" x2=\"123.9\" y2=\"147.8\" class=\"k1\"/><rect x=\"109.9\" y=\"147.8\" width=\"28\" height=\"6\" class=\"fo\"/><rect x=\"109.9\" y=\"147.8\" width=\"28\" height=\"6\" class=\"k1\"/><line x1=\"210\" y1=\"12\" x2=\"231.8\" y2=\"99.3\" class=\"k1\"/><rect x=\"217.8\" y=\"99.3\" width=\"28\" height=\"6\" class=\"fo\"/><rect x=\"217.8\" y=\"99.3\" width=\"28\" height=\"6\" class=\"k1\"/><text x=\"70\" y=\"90\" text-anchor=\"end\" class=\"tn\">2.5 m</text><text x=\"200\" y=\"66\" text-anchor=\"end\" class=\"tn\">1.6 m</text><text x=\"110\" y=\"168\" text-anchor=\"middle\" class=\"tg\">T ≈ 3.17 s</text><text x=\"232\" y=\"126\" text-anchor=\"middle\" class=\"tg\">T ≈ 2.54 s</text></svg>"
      }
    ]
  }
};
