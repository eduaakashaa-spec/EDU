/* Physics Studio (Class 11), Chapter 3 Motion in a Plane: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch3",
  "model": {
    "name": "Split into x and y, share the time",
    "idea": "Every motion in a plane becomes two straight-line motions. Resolve every vector along x and y, solve each direction on its own with the Chapter 2 tools, join them only through the time they share, then put the answer back together as a vector with a size and a direction.",
    "steps": [
      {
        "k": "Choose the axes",
        "ask": "Which directions make the acceleration lie along one axis?",
        "tip": "For a projectile take x horizontal and y vertically up. Then $a_x = 0$ and $a_y = -g$."
      },
      {
        "k": "Resolve every vector",
        "ask": "What are the x and y parts of each velocity, force or displacement?",
        "tip": "$A_x = A\\cos\\theta$, $A_y = A\\sin\\theta$ with $\\theta$ measured from the x-axis. The signs of the parts tell you the quadrant."
      },
      {
        "k": "Solve each direction on its own",
        "ask": "What does the x motion do, and what does the y motion do?",
        "tip": "Horizontal: uniform velocity. Vertical: free fall. Use the equations of Chapter 2 on each line separately."
      },
      {
        "k": "Link them through time",
        "ask": "What do the two motions have in common?",
        "tip": "Only the time $t$. Find it from one direction (usually y), then use it in the other."
      },
      {
        "k": "Rebuild and check",
        "ask": "What are the size and direction of the result? Does a special angle give a sensible answer?",
        "tip": "$R = \\sqrt{R_x^2 + R_y^2}$, $\\tan\\alpha = R_y/R_x$. Test $\\theta = 0^\\circ$ or $90^\\circ$ in your formula."
      }
    ],
    "cues": [
      [
        "thrown at an angle, or a projectile",
        "x: uniform velocity $u\\cos\\theta$; y: $a = -g$ with $u\\sin\\theta$; the time links them"
      ],
      [
        "highest point of the path",
        "$v_y = 0$ there, but $v_x = u\\cos\\theta$ is not zero"
      ],
      [
        "the same range at two angles",
        "the angles are $\\theta$ and $90^\\circ - \\theta$, because $\\sin 2\\theta$ is the same"
      ],
      [
        "resultant of two vectors at an angle",
        "$R^2 = A^2 + B^2 + 2AB\\cos\\theta$, or add the x parts and the y parts"
      ],
      [
        "moving in a circle at constant speed",
        "still accelerating: $a = \\frac{v^2}{r} = \\omega^2 r$, towards the centre"
      ],
      [
        "three vectors add to zero",
        "they form a closed triangle, head to tail"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"20\" y1=\"160\" x2=\"290\" y2=\"160\" class=\"k1\"/><polyline points=\"60,160 63.8,154.7 67.5,149.7 71.3,145 75,140.6 78.8,136.4 82.5,132.5 86.3,128.8 90,125.4 93.8,122.3 97.5,119.5 101.3,116.9 105,114.6 108.8,112.6 112.5,110.9 116.3,109.4 120,108.2 123.8,107.2 127.5,106.5 131.3,106.1 135,106 138.8,106.1 142.5,106.5 146.3,107.2 150,108.2 153.8,109.4 157.5,110.9 161.3,112.6 165,114.6 168.8,116.9 172.5,119.5 176.3,122.3 180,125.4 183.8,128.8 187.5,132.5 191.3,136.4 195,140.6 198.8,145 202.5,149.7 206.3,154.7 210,160\" class=\"m d\"/><line x1=\"60\" y1=\"160\" x2=\"106\" y2=\"160\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"60\" y1=\"160\" x2=\"60\" y2=\"94\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"60\" y1=\"160\" x2=\"106\" y2=\"94\" class=\"k\" marker-end=\"url(#ar)\"/><path d=\"M82 160 A22 22 0 0 0 72.6 142\" class=\"m\"/><text x=\"84\" y=\"154\" text-anchor=\"start\" class=\"ts\">θ</text><text x=\"112\" y=\"90\" text-anchor=\"start\" class=\"tn\">u</text><text x=\"85\" y=\"178\" text-anchor=\"middle\" class=\"to\">u cos θ</text><text x=\"54\" y=\"128\" text-anchor=\"end\" class=\"to\">u sin θ</text><text x=\"218\" y=\"40\" text-anchor=\"start\" class=\"tn\">x: uniform</text><text x=\"218\" y=\"62\" text-anchor=\"start\" class=\"tn\">y: a = −g</text><text x=\"218\" y=\"84\" text-anchor=\"start\" class=\"tg\">share t</text></svg>",
    "cap": "Split the launch velocity; x and y share only the time"
  },
  "critical": [
    {
      "type": "why",
      "q": "A car goes round a circular track at a steady 40 km/h. Why do we say it is accelerating?",
      "hint": "Acceleration is the rate of change of velocity, not of speed. Is the velocity at one point of the circle the same vector as at another point?",
      "answer": "Velocity is a vector, and its direction is along the tangent, which keeps turning as the car goes round. So the velocity keeps changing even though its size does not, and a changing velocity means an acceleration. This centripetal acceleration, $\\frac{v^2}{r}$, points towards the centre of the circle.",
      "fig": "<svg viewBox=\"0 0 280 180\"><circle cx=\"110\" cy=\"90\" r=\"60\" class=\"m\"/><circle cx=\"110\" cy=\"90\" r=\"3\" class=\"dot\"/><circle cx=\"170\" cy=\"90\" r=\"5\" class=\"dot\"/><circle cx=\"110\" cy=\"30\" r=\"5\" class=\"dot\"/><line x1=\"170\" y1=\"90\" x2=\"170\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"30\" x2=\"60\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"182\" y=\"94\" text-anchor=\"start\" class=\"tn\">A</text><text x=\"116\" y=\"22\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"176\" y=\"50\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"70\" y=\"22\" text-anchor=\"middle\" class=\"tn\">v</text><text x=\"110\" y=\"172\" text-anchor=\"middle\" class=\"ts\">steady 40 km/h</text><text x=\"236\" y=\"120\" text-anchor=\"middle\" class=\"to\">a = ?</text></svg>",
      "cap": "Same speed at A and B. Same velocity?"
    },
    {
      "type": "predict",
      "q": "You sit in a train moving at a steady speed on a straight track and toss a coin straight up. Predict where it lands: in your hand, in front of you or behind you.",
      "hint": "Before you toss it, what horizontal velocity does the coin share with you and the train? Does anything change that velocity while it is in the air?",
      "answer": "In your hand. The coin already has the train's horizontal velocity, and no horizontal force acts on it in the air (ignoring air), so it keeps that velocity. You and the coin move forward by the same amount while it rises and falls. Only the vertical motion is new, and it brings the coin straight back down to you.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"30\" width=\"240\" height=\"100\" rx=\"6\" class=\"fs\"/><rect x=\"20\" y=\"30\" width=\"240\" height=\"100\" rx=\"6\" class=\"k\"/><circle cx=\"70\" cy=\"140\" r=\"9\" class=\"k1\"/><circle cx=\"210\" cy=\"140\" r=\"9\" class=\"k1\"/><line x1=\"200\" y1=\"16\" x2=\"260\" y2=\"16\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"194\" y=\"20\" text-anchor=\"end\" class=\"ts\">train velocity</text><circle cx=\"140\" cy=\"60\" r=\"5\" class=\"dot\"/><line x1=\"140\" y1=\"106\" x2=\"140\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"128\" y=\"106\" width=\"24\" height=\"8\" rx=\"2\" class=\"fn\"/><rect x=\"128\" y=\"106\" width=\"24\" height=\"8\" rx=\"2\" class=\"k1\"/><text x=\"140\" y=\"126\" text-anchor=\"middle\" class=\"ts\">hand</text><text x=\"128\" y=\"64\" text-anchor=\"end\" class=\"to\">lands where?</text></svg>",
      "cap": "A coin tossed straight up inside a steadily moving train"
    },
    {
      "type": "flaw",
      "q": "A student says: \"At the top of its path, a projectile has zero velocity and zero acceleration.\" Find the flaw.",
      "hint": "Think of the two directions separately. Which part of the velocity becomes zero at the top? Does gravity switch off there?",
      "answer": "Only the vertical part of the velocity is zero at the top. The horizontal part, $u\\cos\\theta$, never changes, so the velocity at the top is $u\\cos\\theta$, horizontal. The acceleration is $g$ downward at every point, including the top. Both are zero only for a ball thrown straight up ($\\theta = 90^\\circ$), and even then the acceleration is $g$.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"20\" y1=\"130\" x2=\"270\" y2=\"130\" class=\"k1\"/><polyline points=\"30,130 35.5,121.2 41,112.9 46.5,105 52,97.6 57.5,90.6 63,84.1 68.5,78 74,72.4 79.5,67.2 85,62.5 90.5,58.2 96,54.4 101.5,51 107,48.1 112.5,45.6 118,43.6 123.5,42 129,40.9 134.5,40.2 140,40 145.5,40.2 151,40.9 156.5,42 162,43.6 167.5,45.6 173,48.1 178.5,51 184,54.4 189.5,58.2 195,62.5 200.5,67.2 206,72.4 211.5,78 217,84.1 222.5,90.6 228,97.6 233.5,105 239,112.9 244.5,121.2 250,130\" class=\"k\"/><circle cx=\"140\" cy=\"40\" r=\"7\" class=\"fo\"/><circle cx=\"140\" cy=\"40\" r=\"7\" class=\"a\"/><text x=\"210\" y=\"40\" text-anchor=\"start\" class=\"to\">v = ?</text><text x=\"210\" y=\"60\" text-anchor=\"start\" class=\"to\">a = ?</text><text x=\"140\" y=\"146\" text-anchor=\"middle\" class=\"ts\">top of the path</text></svg>",
      "cap": "At the very top of the path"
    },
    {
      "type": "compare",
      "q": "Two balls are thrown with the same speed, one at $30^\\circ$ and one at $60^\\circ$ to the horizontal. Compare their ranges, greatest heights and times of flight.",
      "hint": "Range goes with $\\sin 2\\theta$, height with $\\sin^2\\theta$ and time with $\\sin\\theta$. Put in the two angles.",
      "answer": "Range: $\\sin 60^\\circ = \\sin 120^\\circ$, so the ranges are equal. Height: $\\sin^2 30^\\circ : \\sin^2 60^\\circ = \\frac{1}{4} : \\frac{3}{4} = 1 : 3$. Time: $\\sin 30^\\circ : \\sin 60^\\circ = 1 : \\sqrt{3}$. The steeper throw goes three times as high and stays up $\\sqrt{3}$ times as long, but lands at the same spot.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"20\" y1=\"120\" x2=\"260\" y2=\"120\" class=\"k1\"/><circle cx=\"50\" cy=\"120\" r=\"4\" class=\"dot\"/><line x1=\"50\" y1=\"120\" x2=\"153.9\" y2=\"60\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"16.1\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M80 120 A30 30 0 0 0 76 105\" class=\"m\"/><text x=\"88\" y=\"112\" text-anchor=\"start\" class=\"tn\">30°</text><text x=\"126\" y=\"24\" text-anchor=\"start\" class=\"to\">60°</text><text x=\"190\" y=\"80\" text-anchor=\"start\" class=\"tn\">same u</text><text x=\"140\" y=\"142\" text-anchor=\"middle\" class=\"ts\">range, height, time?</text></svg>",
      "cap": "Same speed, two launch angles"
    },
    {
      "type": "whatif",
      "q": "What if you double the launch speed of a projectile but keep the same angle? What happens to its range, its greatest height and its time of flight?",
      "hint": "Look at the power of $u$ in each formula.",
      "answer": "$R = \\frac{u^2\\sin 2\\theta}{g}$ and $H = \\frac{u^2\\sin^2\\theta}{2g}$ both depend on $u^2$, so each becomes 4 times as large. $T = \\frac{2u\\sin\\theta}{g}$ depends on $u$, so it doubles. The shape of the path stays similar but everything is scaled up."
    },
    {
      "type": "why",
      "q": "Why can three vectors of sizes 2, 3 and 7 units never add up to zero, whatever their directions?",
      "hint": "If three vectors add to zero, what shape do they make when drawn head to tail?",
      "answer": "Vectors that add to zero must close into a triangle when drawn head to tail. In any triangle each side is shorter than (or at most equal to) the sum of the other two. Here 7 is more than 2 + 3 = 5, so the 2 and 3 cannot reach across the 7. The smallest the sum can be is 7 − 3 − 2 = 2 units, with all three along one line.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"20\" y1=\"30\" x2=\"40\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"30\" y=\"50\" text-anchor=\"middle\" class=\"tn\">2</text><line x1=\"70\" y1=\"30\" x2=\"100\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"85\" y=\"50\" text-anchor=\"middle\" class=\"tn\">3</text><line x1=\"130\" y1=\"30\" x2=\"200\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"165\" y=\"50\" text-anchor=\"middle\" class=\"to\">7</text><text x=\"145\" y=\"84\" text-anchor=\"middle\" class=\"ts\">Arrange them head to tail</text><text x=\"145\" y=\"102\" text-anchor=\"middle\" class=\"ts\">in any directions</text></svg>",
      "cap": "Can these three make a closed triangle?"
    },
    {
      "type": "real",
      "q": "A fielder throws the ball from the boundary to the keeper. On level ground, why does a given throwing speed give the longest throw at about $45^\\circ$?",
      "hint": "A flatter throw has more horizontal speed. A steeper throw has more time in the air. Range is horizontal speed times time.",
      "answer": "Range $= (u\\cos\\theta)\\left(\\frac{2u\\sin\\theta}{g}\\right) = \\frac{u^2\\sin 2\\theta}{g}$. A low angle gives a large horizontal speed but little time; a high angle gives a lot of time but little horizontal speed. Their product $\\sin 2\\theta$ is largest when $2\\theta = 90^\\circ$, that is $\\theta = 45^\\circ$. A real throw leaves from shoulder height and meets air resistance, so the best angle in practice is a little lower."
    },
    {
      "type": "predict",
      "q": "A stone tied to a string is whirled in a horizontal circle, and the string snaps. Predict the direction in which the stone flies off.",
      "hint": "What is the direction of the stone's velocity at the instant the string breaks? Once the string is gone, what horizontal force acts on it?",
      "answer": "Along the tangent to the circle at the point where it was when the string broke, not outward along the radius. The string was supplying the inward pull that kept turning the velocity. Once it snaps there is no horizontal force, so the stone keeps the velocity it had at that instant, which was along the tangent (it also starts to fall under gravity).",
      "fig": "<svg viewBox=\"0 0 280 170\"><circle cx=\"110\" cy=\"85\" r=\"60\" class=\"m d\"/><circle cx=\"110\" cy=\"85\" r=\"4\" class=\"dot\"/><line x1=\"110\" y1=\"85\" x2=\"152\" y2=\"43\" class=\"k1\"/><circle cx=\"152\" cy=\"43\" r=\"7\" class=\"fo\"/><circle cx=\"152\" cy=\"43\" r=\"7\" class=\"a\"/><text x=\"162\" y=\"38\" text-anchor=\"start\" class=\"tn\">P</text><text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"ts\">whirled in a circle</text><text x=\"232\" y=\"90\" text-anchor=\"middle\" class=\"to\">which way?</text></svg>",
      "cap": "Seen from above: the string snaps at P"
    }
  ],
  "worked": [
    {
      "title": "A cricket ball thrown at 30°",
      "level": "Board 3 marks (NCERT example)",
      "q": "A cricket ball is thrown at a speed of 28 m/s in a direction $30^\\circ$ above the horizontal. Find (a) the greatest height, (b) the time taken to return to the same level and (c) the horizontal distance from the thrower to where it returns to that level. Take $g = 9.8$ m/s².",
      "hard": "Three answers from one throw, and each uses a different part of the motion. Students mix up $\\sin\\theta$, $\\sin^2\\theta$ and $\\sin 2\\theta$, or use the full speed where only one part belongs.",
      "steps": [
        {
          "move": "Read",
          "think": "Launch and landing at the same level, so the level-ground results apply. First split the velocity.",
          "write": "$u_x = 28\\cos 30^\\circ = 24.2$ m/s, $u_y = 28\\sin 30^\\circ = 14$ m/s",
          "fig": "<svg viewBox=\"0 0 280 130\"><line x1=\"60\" y1=\"110\" x2=\"181.2\" y2=\"110\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"60\" y1=\"110\" x2=\"60\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"60\" y1=\"110\" x2=\"181.2\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"181\" y1=\"110\" x2=\"181\" y2=\"40\" class=\"m d\"/><path d=\"M86 110 A26 26 0 0 0 82.5 97\" class=\"m\"/><text x=\"92\" y=\"104\" text-anchor=\"start\" class=\"ts\">30°</text><text x=\"120\" y=\"128\" text-anchor=\"middle\" class=\"to\">24.2 m/s</text><text x=\"54\" y=\"80\" text-anchor=\"end\" class=\"to\">14 m/s</text><text x=\"124\" y=\"64\" text-anchor=\"end\" class=\"tn\">28 m/s</text></svg>",
          "cap": "Split 28 m/s into its two parts"
        },
        {
          "move": "Plan",
          "think": "Height uses only the vertical motion: rise until $v_y = 0$. Time uses only the vertical motion: up and back to $y = 0$. Range uses the horizontal speed times that time.",
          "write": "$H = \\frac{u_y^2}{2g}$, $T = \\frac{2u_y}{g}$, $R = u_x T$"
        },
        {
          "move": "Do",
          "think": "Vertical part first. The numbers are friendly: $14^2 = 196$ and $2g = 19.6$.",
          "write": "$H = \\frac{196}{19.6} = 10.0$ m; $T = \\frac{28}{9.8} = 2.9$ s"
        },
        {
          "move": "Do",
          "think": "Range: I can use $u_x T$ or the formula. I will use the formula and check with the other.",
          "write": "$R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{784 \\times \\sin 60^\\circ}{9.8} = 80 \\times 0.866 = 69.3$ m $\\approx 69$ m",
          "fig": "<svg viewBox=\"0 0 290 146\"><line x1=\"10\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k1\"/><polyline points=\"30,110 35.8,106.8 41.5,103.7 47.3,100.8 53,98.1 58.8,95.6 64.5,93.2 70.3,90.9 76,88.9 81.8,87 87.5,85.3 93.3,83.7 99,82.3 104.8,81 110.5,80 116.3,79.1 122,78.3 127.8,77.7 133.5,77.3 139.3,77.1 145,77 150.8,77.1 156.5,77.3 162.3,77.7 168,78.3 173.8,79.1 179.5,80 185.3,81 191,82.3 196.8,83.7 202.5,85.3 208.3,87 214,88.9 219.8,90.9 225.5,93.2 231.3,95.6 237,98.1 242.8,100.8 248.5,103.7 254.3,106.8 260,110\" class=\"k\"/><line x1=\"145\" y1=\"110\" x2=\"145\" y2=\"77\" class=\"a d\"/><text x=\"145\" y=\"66\" text-anchor=\"middle\" class=\"to\">H = 10.0 m</text><line x1=\"30\" y1=\"126\" x2=\"258\" y2=\"126\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"145\" y=\"140\" text-anchor=\"middle\" class=\"tg\">R ≈ 69 m in T ≈ 2.9 s</text></svg>",
          "cap": "Height from the vertical part, range from both"
        },
        {
          "move": "Check",
          "think": "$u_x T = 24.25 \\times 2.857 = 69.3$ m, the same. Also, for $30^\\circ$, $\\tan\\theta = \\frac{4H}{R}$ should hold: $\\frac{40}{69.3} = 0.577 = \\tan 30^\\circ$.",
          "write": "$u_xT = 69.3$ m ✓; $\\frac{4H}{R} = 0.577 = \\tan 30^\\circ$ ✓"
        }
      ],
      "answer": "(a) Greatest height 10.0 m. (b) Time to return to the same level about 2.9 s. (c) Horizontal distance about 69 m.",
      "carry": "Split the launch velocity first. Height and time come from the vertical part alone; the range is the horizontal part times the time. Check with a second route.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"10\" y1=\"120\" x2=\"280\" y2=\"120\" class=\"k1\"/><polyline points=\"30,120 35.8,116.8 41.5,113.7 47.3,110.8 53,108.1 58.8,105.6 64.5,103.2 70.3,100.9 76,98.9 81.8,97 87.5,95.3 93.3,93.7 99,92.3 104.8,91 110.5,90 116.3,89.1 122,88.3 127.8,87.7 133.5,87.3 139.3,87.1 145,87 150.8,87.1 156.5,87.3 162.3,87.7 168,88.3 173.8,89.1 179.5,90 185.3,91 191,92.3 196.8,93.7 202.5,95.3 208.3,97 214,98.9 219.8,100.9 225.5,103.2 231.3,105.6 237,108.1 242.8,110.8 248.5,113.7 254.3,116.8 260,120\" class=\"m d\"/><line x1=\"30\" y1=\"120\" x2=\"90.6\" y2=\"85\" class=\"k\" marker-end=\"url(#ar)\"/><path d=\"M54 120 A24 24 0 0 0 50.8 108\" class=\"m\"/><text x=\"58\" y=\"116\" text-anchor=\"start\" class=\"ts\">30°</text><text x=\"70\" y=\"74\" text-anchor=\"end\" class=\"tn\">28 m/s</text><line x1=\"145\" y1=\"120\" x2=\"145\" y2=\"87\" class=\"a d\"/><text x=\"151\" y=\"110\" text-anchor=\"start\" class=\"to\">H?</text><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"to\">R?</text></svg>",
      "cap": "28 m/s at 30° above the horizontal"
    },
    {
      "title": "The path is a parabola, and the range formula",
      "level": "Board 5 marks (derivation)",
      "q": "A projectile is launched from the ground with speed $u$ at angle $\\theta$ above the horizontal. Show that its path is a parabola, and derive its horizontal range on level ground.",
      "hard": "The equations of $x$ and $y$ in time are easy. The step that feels hard is seeing that removing time gives the shape of the path.",
      "steps": [
        {
          "move": "Picture",
          "think": "Origin at the launch point, x horizontal, y up. Only gravity acts, straight down.",
          "write": "$a_x = 0$, $a_y = -g$; $u_x = u\\cos\\theta$, $u_y = u\\sin\\theta$"
        },
        {
          "move": "Do",
          "think": "Each direction is Chapter 2 motion: uniform in x, uniformly accelerated in y.",
          "write": "$x = (u\\cos\\theta)\\,t$; $\\quad y = (u\\sin\\theta)\\,t - \\frac{1}{2}gt^2$",
          "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"80\" y=\"40\" text-anchor=\"middle\" class=\"tn\">x = (u cos θ) t</text><line x1=\"20\" y1=\"56\" x2=\"140\" y2=\"56\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"76\" text-anchor=\"middle\" class=\"ts\">no acceleration</text><line x1=\"220\" y1=\"110\" x2=\"220\" y2=\"20\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"212\" y=\"64\" text-anchor=\"end\" class=\"tn\">y</text><line x1=\"252\" y1=\"36\" x2=\"252\" y2=\"76\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"260\" y=\"62\" text-anchor=\"start\" class=\"to\">g</text><text x=\"145\" y=\"132\" text-anchor=\"middle\" class=\"tn\">y = (u sin θ) t − ½gt²</text></svg>",
          "cap": "Two motions at once: uniform in x, free fall in y"
        },
        {
          "move": "Idea",
          "think": "The path is a relation between $x$ and $y$ with no time in it. So take $t$ from the x equation and put it into the y equation.",
          "write": "$t = \\frac{x}{u\\cos\\theta}$"
        },
        {
          "move": "Do",
          "think": "Substitute and simplify the first term to $\\tan\\theta$.",
          "write": "$y = x\\tan\\theta - \\frac{g}{2u^2\\cos^2\\theta}\\,x^2$"
        },
        {
          "move": "Reason",
          "think": "For a given throw, $\\tan\\theta$ and $\\frac{g}{2u^2\\cos^2\\theta}$ are constants. So $y = bx - cx^2$, a quadratic in $x$ with a negative $x^2$ term: a parabola opening downward.",
          "write": "$y = bx - cx^2$: a parabola.",
          "fig": "<svg viewBox=\"0 0 280 140\"><line x1=\"30\" y1=\"110\" x2=\"270\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"110\" x2=\"30\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266\" y=\"126\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"22\" y=\"22\" text-anchor=\"end\" class=\"ts\">y</text><polyline points=\"30,110 35.3,102.2 40.5,94.8 45.8,87.8 51,81.2 56.3,75 61.5,69.2 66.8,63.8 72,58.8 77.3,54.2 82.5,50 87.8,46.2 93,42.8 98.3,39.8 103.5,37.2 108.8,35 114,33.2 119.3,31.8 124.5,30.8 129.8,30.2 135,30 140.3,30.2 145.5,30.8 150.8,31.8 156,33.2 161.3,35 166.5,37.2 171.8,39.8 177,42.8 182.3,46.2 187.5,50 192.8,54.2 198,58.8 203.3,63.8 208.5,69.2 213.8,75 219,81.2 224.3,87.8 229.5,94.8 234.8,102.2 240,110\" class=\"k\"/><circle cx=\"30\" cy=\"110\" r=\"4\" class=\"dot\"/><circle cx=\"240\" cy=\"110\" r=\"4\" class=\"dot\"/><text x=\"30\" y=\"128\" text-anchor=\"middle\" class=\"tn\">0</text><text x=\"240\" y=\"128\" text-anchor=\"middle\" class=\"tg\">R</text><text x=\"135\" y=\"60\" text-anchor=\"middle\" class=\"tn\">y = bx − cx²</text></svg>",
          "cap": "y = bx − cx²: a downward parabola, back to y = 0 at R"
        },
        {
          "move": "Do",
          "think": "It lands where $y = 0$ again. One root is $x = 0$, the launch point; the other is the range.",
          "write": "$x\\left(\\tan\\theta - \\frac{gx}{2u^2\\cos^2\\theta}\\right) = 0 \\Rightarrow R = \\frac{2u^2\\sin\\theta\\cos\\theta}{g} = \\frac{u^2\\sin 2\\theta}{g}$"
        },
        {
          "move": "Check",
          "think": "Units: (m/s)² over m/s² gives m. Special angles: $\\theta = 90^\\circ$ gives $R = 0$, straight up and down, correct. $R$ is largest at $45^\\circ$, where $\\sin 2\\theta = 1$.",
          "write": "$\\frac{\\text{m}^2/\\text{s}^2}{\\text{m}/\\text{s}^2} = \\text{m}$ ✓; $R_{max} = \\frac{u^2}{g}$ at $45^\\circ$"
        }
      ],
      "answer": "$y = x\\tan\\theta - \\dfrac{g}{2u^2\\cos^2\\theta}x^2$, which has the form $y = bx - cx^2$, a parabola. Setting $y = 0$ gives the range $R = \\dfrac{u^2\\sin 2\\theta}{g}$.",
      "carry": "To find the shape of a path, write $x(t)$ and $y(t)$, then eliminate $t$. The roots of $y = 0$ give where the body is at the launch level.",
      "fig": "<svg viewBox=\"0 0 280 140\"><line x1=\"30\" y1=\"120\" x2=\"270\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"120\" x2=\"30\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"266\" y=\"136\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"22\" y=\"22\" text-anchor=\"end\" class=\"ts\">y</text><line x1=\"30\" y1=\"120\" x2=\"100\" y2=\"60\" class=\"k\" marker-end=\"url(#ar)\"/><path d=\"M52 120 A22 22 0 0 0 46.9 105.9\" class=\"m\"/><text x=\"58\" y=\"114\" text-anchor=\"start\" class=\"ts\">θ</text><text x=\"106\" y=\"58\" text-anchor=\"start\" class=\"tn\">u</text><line x1=\"200\" y1=\"50\" x2=\"200\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"208\" y=\"76\" text-anchor=\"start\" class=\"to\">g</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tn\">path?</text></svg>",
      "cap": "Launched from the origin with speed u at angle θ"
    },
    {
      "title": "Angle between two vectors from their resultant",
      "level": "JEE Main",
      "q": "The resultant of two vectors $\\vec P$ and $\\vec Q$ is perpendicular to $\\vec P$, and its size is half the size of $\\vec Q$. Find the angle between $\\vec P$ and $\\vec Q$.",
      "hard": "There are no numbers, only two conditions. Using $R^2 = P^2 + Q^2 + 2PQ\\cos\\theta$ alone gets messy. Choosing axes cleverly makes it two lines.",
      "steps": [
        {
          "move": "Read",
          "think": "Two facts: $\\vec R = \\vec P + \\vec Q$ is at $90^\\circ$ to $\\vec P$, and $R = \\frac{Q}{2}$. Unknown: the angle $\\theta$ from $\\vec P$ to $\\vec Q$.",
          "write": "$\\vec R \\perp \\vec P$, $R = \\frac{Q}{2}$; find $\\theta$."
        },
        {
          "move": "Picture",
          "think": "Put $\\vec P$ along the x-axis. Then $\\vec R$, being perpendicular to it, lies along the y-axis. $\\vec Q$ makes angle $\\theta$ with the x-axis.",
          "write": "$\\vec P = P\\hat i$; $\\vec Q = Q\\cos\\theta\\,\\hat i + Q\\sin\\theta\\,\\hat j$",
          "fig": "<svg viewBox=\"0 0 270 150\"><line x1=\"40\" y1=\"120\" x2=\"250\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"244\" y=\"136\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"30\" y=\"22\" text-anchor=\"end\" class=\"ts\">y</text><line x1=\"40\" y1=\"120\" x2=\"170\" y2=\"120\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"110\" y=\"138\" text-anchor=\"middle\" class=\"tn\">P</text><line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"45\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"50\" y=\"70\" text-anchor=\"start\" class=\"to\">R</text><text x=\"176\" y=\"64\" text-anchor=\"start\" class=\"tn\">Rₓ = 0</text><text x=\"176\" y=\"84\" text-anchor=\"start\" class=\"ts\">all of R on y</text></svg>",
          "cap": "P along x, so R lies along y"
        },
        {
          "move": "Plan",
          "think": "Add components. Since $\\vec R$ is along y, its x part is zero and its y part is its whole size.",
          "write": "x: $P + Q\\cos\\theta = 0$; y: $Q\\sin\\theta = R = \\frac{Q}{2}$"
        },
        {
          "move": "Do",
          "think": "The y equation gives $\\sin\\theta = \\frac{1}{2}$, so $\\theta$ is $30^\\circ$ or $150^\\circ$. I must not stop at the first one.",
          "write": "$\\sin\\theta = \\frac{1}{2} \\Rightarrow \\theta = 30^\\circ$ or $150^\\circ$"
        },
        {
          "move": "Reason",
          "think": "The x equation says $Q\\cos\\theta = -P$, which is negative because $P$ is a positive size. So $\\cos\\theta \\lt 0$, which rules out $30^\\circ$.",
          "write": "$\\cos\\theta \\lt 0 \\Rightarrow \\theta = 150^\\circ$; then $P = -Q\\cos 150^\\circ = \\frac{\\sqrt{3}}{2}Q$",
          "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"40\" y1=\"120\" x2=\"190\" y2=\"120\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"115\" y=\"140\" text-anchor=\"middle\" class=\"tn\">P</text><line x1=\"192\" y1=\"118\" x2=\"44\" y2=\"34\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"132\" y=\"66\" text-anchor=\"start\" class=\"tg\">Q</text><line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"38\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"32\" y=\"82\" text-anchor=\"end\" class=\"to\">R</text><line x1=\"190\" y1=\"120\" x2=\"250\" y2=\"120\" class=\"m d\"/><path d=\"M212 120 A22 22 0 0 0 170.9 109\" class=\"m\"/><text x=\"214\" y=\"100\" text-anchor=\"start\" class=\"tn\">150°</text></svg>",
          "cap": "P + Q = R closes the triangle: Q leans back at 150° to P"
        },
        {
          "move": "Check",
          "think": "Put the values into the resultant formula: $R^2 = P^2 + Q^2 + 2PQ\\cos\\theta = \\frac{3}{4}Q^2 + Q^2 - \\frac{3}{2}Q^2 = \\frac{1}{4}Q^2$, so $R = \\frac{Q}{2}$.",
          "write": "$R^2 = \\frac{3}{4}Q^2 + Q^2 - \\frac{3}{2}Q^2 = \\frac{Q^2}{4}$ ✓"
        }
      ],
      "answer": "The angle between $\\vec P$ and $\\vec Q$ is $150^\\circ$ (and then $P = \\frac{\\sqrt{3}}{2}Q$).",
      "carry": "Lay one axis along a vector the problem singles out. A perpendicular condition then becomes \"one component is zero\". When a sine gives two angles, use the other equation to choose.",
      "fig": "<svg viewBox=\"0 0 260 150\"><line x1=\"40\" y1=\"120\" x2=\"200\" y2=\"120\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"120\" y=\"140\" text-anchor=\"middle\" class=\"tn\">P</text><line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"28\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"32\" y=\"70\" text-anchor=\"end\" class=\"to\">R</text><rect x=\"40\" y=\"108\" width=\"12\" height=\"12\" class=\"k1\"/><text x=\"160\" y=\"60\" text-anchor=\"middle\" class=\"tn\">Q = ?</text><text x=\"160\" y=\"80\" text-anchor=\"middle\" class=\"ts\">|R| = |Q|/2</text></svg>",
      "cap": "R is perpendicular to P, and R = Q/2. Where does Q point?"
    }
  ],
  "stuck": [
    {
      "move": "Draw the axes and resolve",
      "how": "Draw the vector from the origin, drop lines to the axes, and write the two parts. A plane problem then becomes two line problems.",
      "eg": "A velocity of 20 m/s at $30^\\circ$: $v_x = 20\\cos 30^\\circ = 17.3$ m/s and $v_y = 20\\sin 30^\\circ = 10$ m/s.",
      "fig": "<svg viewBox=\"0 0 280 130\"><line x1=\"70\" y1=\"110\" x2=\"173.9\" y2=\"110\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"110\" x2=\"70\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"110\" x2=\"173.9\" y2=\"50\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"174\" y1=\"110\" x2=\"174\" y2=\"50\" class=\"m d\"/><line x1=\"70\" y1=\"50\" x2=\"174\" y2=\"50\" class=\"m d\"/><path d=\"M94 110 A24 24 0 0 0 90.8 98\" class=\"m\"/><text x=\"100\" y=\"104\" text-anchor=\"start\" class=\"ts\">30°</text><text x=\"122\" y=\"128\" text-anchor=\"middle\" class=\"to\">17.3 m/s</text><text x=\"64\" y=\"84\" text-anchor=\"end\" class=\"to\">10 m/s</text><text x=\"184\" y=\"46\" text-anchor=\"start\" class=\"tn\">20 m/s</text></svg>",
      "cap": "Drop lines to the axes to read the parts"
    },
    {
      "move": "Use the symmetry of the path",
      "how": "On level ground the path of a projectile is symmetric about its highest point. Use it to halve the work.",
      "eg": "The time to the top is half the time of flight, and the ball lands at the same angle below the horizontal as it was thrown above it.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"20\" y1=\"120\" x2=\"260\" y2=\"120\" class=\"k1\"/><polyline points=\"40,120 45,111.2 50,102.9 55,95 60,87.6 65,80.6 70,74.1 75,68 80,62.4 85,57.2 90,52.5 95,48.2 100,44.4 105,41 110,38.1 115,35.6 120,33.6 125,32 130,30.9 135,30.2 140,30 145,30.2 150,30.9 155,32 160,33.6 165,35.6 170,38.1 175,41 180,44.4 185,48.2 190,52.5 195,57.2 200,62.4 205,68 210,74.1 215,80.6 220,87.6 225,95 230,102.9 235,111.2 240,120\" class=\"k\"/><line x1=\"140\" y1=\"120\" x2=\"140\" y2=\"20\" class=\"m d\"/><line x1=\"40\" y1=\"120\" x2=\"70\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"210\" y1=\"80\" x2=\"240\" y2=\"120\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"76\" y=\"140\" text-anchor=\"middle\" class=\"tn\">t up</text><text x=\"204\" y=\"140\" text-anchor=\"middle\" class=\"tn\">t down</text><text x=\"140\" y=\"142\" text-anchor=\"middle\" class=\"t\">=</text></svg>",
      "cap": "The path is a mirror image about the top"
    },
    {
      "move": "Check the units",
      "how": "A formula you remember half-way can be tested by its units before you trust it.",
      "eg": "$R = \\frac{u^2\\sin 2\\theta}{g}$: (m²/s²) divided by (m/s²) gives m, a length, as a range should be.",
      "fig": "<svg viewBox=\"0 0 280 100\"><text x=\"140\" y=\"34\" text-anchor=\"middle\" class=\"tn\">R = u² sin 2θ / g</text><text x=\"150\" y=\"60\" text-anchor=\"middle\" class=\"ts\">(m²/s²) ÷ (m/s²) = m</text><text x=\"140\" y=\"88\" text-anchor=\"middle\" class=\"tg\">a length ✓</text></svg>",
      "cap": "A range must come out in metres"
    },
    {
      "move": "Try a special angle",
      "how": "Put $\\theta = 0^\\circ$ or $90^\\circ$ into a formula. You know what must happen in those cases.",
      "eg": "At $\\theta = 90^\\circ$ the ball goes straight up and down, so the range must be zero: $\\sin 180^\\circ = 0$ ✓.",
      "fig": "<svg viewBox=\"0 0 280 140\"><line x1=\"20\" y1=\"120\" x2=\"260\" y2=\"120\" class=\"k1\"/><line x1=\"80\" y1=\"118\" x2=\"80\" y2=\"30\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"116\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"88\" y=\"20\" text-anchor=\"middle\" class=\"tn\">θ = 90°</text><text x=\"180\" y=\"64\" text-anchor=\"middle\" class=\"tn\">sin 180° = 0</text><text x=\"180\" y=\"86\" text-anchor=\"middle\" class=\"tg\">so R = 0 ✓</text></svg>",
      "cap": "Straight up: the range must be zero"
    },
    {
      "move": "Borrow Chapter 2",
      "how": "Each direction of a projectile is a straight-line motion you have already solved.",
      "eg": "The vertical part is just a ball thrown up at $u\\sin\\theta$, so the greatest height is $\\frac{(u\\sin\\theta)^2}{2g}$.",
      "fig": "<svg viewBox=\"0 0 280 140\"><line x1=\"20\" y1=\"120\" x2=\"260\" y2=\"120\" class=\"k1\"/><polyline points=\"30,120 34,112.2 38,104.8 42,97.8 46,91.2 50,85 54,79.2 58,73.8 62,68.8 66,64.2 70,60 74,56.2 78,52.8 82,49.8 86,47.2 90,45 94,43.2 98,41.8 102,40.8 106,40.2 110,40 114,40.2 118,40.8 122,41.8 126,43.2 130,45 134,47.2 138,49.8 142,52.8 146,56.2 150,60 154,64.2 158,68.8 162,73.8 166,79.2 170,85 174,91.2 178,97.8 182,104.8 186,112.2 190,120\" class=\"m d\"/><line x1=\"110\" y1=\"120\" x2=\"110\" y2=\"44\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"118\" y=\"90\" text-anchor=\"start\" class=\"to\">u sin θ</text><text x=\"200\" y=\"40\" text-anchor=\"middle\" class=\"tn\">H = (u sin θ)²/2g</text><circle cx=\"110\" cy=\"36\" r=\"6\" class=\"fo\"/><circle cx=\"110\" cy=\"36\" r=\"6\" class=\"a\"/></svg>",
      "cap": "The vertical part is a Chapter 2 throw"
    },
    {
      "move": "Close the triangle",
      "how": "If vectors add to zero, draw them head to tail: they must form a closed shape. To subtract a vector, add its reverse.",
      "eg": "$\\vec A - \\vec B = \\vec A + (-\\vec B)$: flip $\\vec B$, then put its tail on the head of $\\vec A$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"30\" y1=\"110\" x2=\"130\" y2=\"110\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"128\" text-anchor=\"middle\" class=\"tn\">A</text><line x1=\"130\" y1=\"110\" x2=\"130\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"138\" y=\"70\" text-anchor=\"start\" class=\"to\">−B</text><line x1=\"30\" y1=\"110\" x2=\"128\" y2=\"42\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"66\" y=\"66\" text-anchor=\"end\" class=\"tg\">A − B</text><line x1=\"220\" y1=\"40\" x2=\"220\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"228\" y=\"78\" text-anchor=\"start\" class=\"tn\">B</text></svg>",
      "cap": "To subtract, flip B and add it head to tail"
    }
  ],
  "checks": [
    "With no air resistance the horizontal velocity of a projectile never changes: $v_x = u\\cos\\theta$ all along the path.",
    "Find the quadrant of a vector from the signs of its components, not from $\\tan^{-1}$ alone.",
    "$R = \\frac{u^2\\sin 2\\theta}{g}$, $H$ and $T$ in their usual forms hold only when the landing point is at the launch level.",
    "In uniform circular motion the acceleration $\\frac{v^2}{r}$ points to the centre; its direction keeps changing, so it is not a constant vector."
  ],
  "life": {
    "examples": [
      {
        "title": "The two motions are independent",
        "q": "Two balls sit at the edge of a table 1.25 m high. At the same instant one is dropped and the other is pushed off horizontally at 2 m/s. Which reaches the floor first, and how far from the table does the second land? ($g = 10$ m/s²)",
        "life": "Put two coins at the edge of a table and sweep a ruler so that one coin flies off sideways while the other just drops. You hear them hit the floor at the same moment.",
        "solve": "The real thing says: they land together, so the sideways speed does not change the fall. Prove it: both start with zero vertical velocity and fall with $g$, so $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 1.25}{10}} = 0.5$ s for both. The pushed ball keeps 2 m/s sideways, so it lands $2 \\times 0.5 = 1.0$ m from the table.",
        "cap": "One drops, one flies off: same fall time",
        "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"10\" y=\"30\" width=\"60\" height=\"10\" class=\"fs\"/><rect x=\"10\" y=\"30\" width=\"60\" height=\"10\" class=\"k\"/><line x1=\"20\" y1=\"40\" x2=\"20\" y2=\"140\" class=\"k1\"/><line x1=\"60\" y1=\"40\" x2=\"60\" y2=\"140\" class=\"k1\"/><line x1=\"10\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\"/><circle cx=\"76\" cy=\"26\" r=\"6\" class=\"fo\"/><circle cx=\"76\" cy=\"26\" r=\"6\" class=\"a\"/><line x1=\"76\" y1=\"40\" x2=\"76\" y2=\"132\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M76 26 Q170 26 196 136\" class=\"k d\"/><line x1=\"84\" y1=\"18\" x2=\"118\" y2=\"18\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"124\" y=\"22\" text-anchor=\"start\" class=\"tn\">2 m/s</text><text x=\"40\" y=\"156\" text-anchor=\"middle\" class=\"ts\">1.25 m</text><text x=\"136\" y=\"156\" text-anchor=\"middle\" class=\"tg\">1.0 m in 0.5 s</text><circle cx=\"76\" cy=\"138\" r=\"3\" class=\"dot\"/><circle cx=\"196\" cy=\"138\" r=\"3\" class=\"dot\"/></svg>"
      },
      {
        "title": "Best angle for range",
        "q": "For a given launch speed on level ground, at what angle is the range greatest, and which pairs of angles give equal ranges?",
        "life": "Tilt a garden hose up from flat: the jet lands farther and farther until the nozzle points at roughly 45°. Tilting it more makes the jet climb higher but land closer.",
        "solve": "The real thing says: the farthest throw is in the middle, near 45°. Prove it: $R = \\frac{u^2\\sin 2\\theta}{g}$ is largest when $\\sin 2\\theta = 1$, that is $\\theta = 45^\\circ$, giving $R_{max} = \\frac{u^2}{g}$. Since $\\sin 2\\theta = \\sin(180^\\circ - 2\\theta)$, the angles $\\theta$ and $90^\\circ - \\theta$ (such as $30^\\circ$ and $60^\\circ$) give the same range.",
        "cap": "45° goes farthest; 30° and 60° land at the same spot",
        "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"10\" y1=\"130\" x2=\"285\" y2=\"130\" class=\"k1\"/><rect x=\"14\" y=\"120\" width=\"22\" height=\"10\" rx=\"2\" class=\"fn\"/><rect x=\"14\" y=\"120\" width=\"22\" height=\"10\" rx=\"2\" class=\"k1\"/><polyline points=\"30,130 36,124.2 42,118.6 48,113.4 54,108.4 60,103.8 66,99.4 72,95.4 78,91.6 84,88.2 90,85 96,82.2 102,79.6 108,77.4 114,75.4 120,73.8 126,72.4 132,71.4 138,70.6 144,70.2 150,70 156,70.2 162,70.6 168,71.4 174,72.4 180,73.8 186,75.4 192,77.4 198,79.6 204,82.2 210,85 216,88.2 222,91.6 228,95.4 234,99.4 240,103.8 246,108.4 252,113.4 258,118.6 264,124.2 270,130\" class=\"g\"/><polyline points=\"30,130 35.2,127.1 40.4,124.3 45.6,121.7 50.8,119.2 56,116.9 61.2,114.7 66.4,112.7 71.6,110.8 76.8,109.1 82,107.5 87.2,106.1 92.4,104.8 97.6,103.7 102.8,102.7 108,101.9 113.2,101.2 118.4,100.7 123.6,100.3 128.8,100.1 134,100 139.2,100.1 144.4,100.3 149.6,100.7 154.8,101.2 160,101.9 165.2,102.7 170.4,103.7 175.6,104.8 180.8,106.1 186,107.5 191.2,109.1 196.4,110.8 201.6,112.7 206.8,114.7 212,116.9 217.2,119.2 222.4,121.7 227.6,124.3 232.8,127.1 238,130\" class=\"k1\"/><polyline points=\"30,130 35.2,121.2 40.4,112.9 45.6,105 50.8,97.6 56,90.6 61.2,84.1 66.4,78 71.6,72.4 76.8,67.2 82,62.5 87.2,58.2 92.4,54.4 97.6,51 102.8,48.1 108,45.6 113.2,43.6 118.4,42 123.6,40.9 128.8,40.2 134,40 139.2,40.2 144.4,40.9 149.6,42 154.8,43.6 160,45.6 165.2,48.1 170.4,51 175.6,54.4 180.8,58.2 186,62.5 191.2,67.2 196.4,72.4 201.6,78 206.8,84.1 212,90.6 217.2,97.6 222.4,105 227.6,112.9 232.8,121.2 238,130\" class=\"a\"/><text x=\"150\" y=\"32\" text-anchor=\"middle\" class=\"to\">60°</text><text x=\"150\" y=\"64\" text-anchor=\"middle\" class=\"tg\">45°</text><text x=\"150\" y=\"94\" text-anchor=\"middle\" class=\"tn\">30°</text><text x=\"238\" y=\"146\" text-anchor=\"middle\" class=\"ts\">same</text><text x=\"270\" y=\"146\" text-anchor=\"middle\" class=\"tg\">max</text></svg>"
      },
      {
        "title": "Resolving a pull",
        "q": "A suitcase is pulled with a force of 100 N along its handle, at $30^\\circ$ above the horizontal. Find the horizontal and vertical parts of the pull.",
        "life": "When you pull a wheeled suitcase by its slanting handle, only part of your pull moves it forward; the rest pulls upward on it. The steeper you hold the handle, the smaller the forward part.",
        "solve": "The real thing says: the pull splits into a forward part and an upward part. Prove it: $F_x = F\\cos 30^\\circ = 100 \\times 0.866 = 86.6$ N forward, and $F_y = F\\sin 30^\\circ = 100 \\times 0.5 = 50$ N upward. A steeper handle means a bigger angle and a smaller $\\cos\\theta$, so less forward pull.",
        "cap": "One pull, two parts: forward and upward",
        "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"10\" y1=\"140\" x2=\"285\" y2=\"140\" class=\"k1\"/><rect x=\"40\" y=\"80\" width=\"60\" height=\"52\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"80\" width=\"60\" height=\"52\" rx=\"6\" class=\"k\"/><circle cx=\"56\" cy=\"136\" r=\"5\" class=\"k1\"/><circle cx=\"86\" cy=\"136\" r=\"5\" class=\"k1\"/><line x1=\"100\" y1=\"96\" x2=\"150\" y2=\"68\" class=\"k w3\"/><line x1=\"150\" y1=\"68\" x2=\"219.3\" y2=\"28\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"226\" y=\"32\" text-anchor=\"start\" class=\"tn\">100 N</text><line x1=\"150\" y1=\"68\" x2=\"215\" y2=\"68\" class=\"m d\"/><path d=\"M176 68 A26 26 0 0 0 172.5 55\" class=\"m\"/><text x=\"180\" y=\"64\" text-anchor=\"start\" class=\"ts\">30°</text><line x1=\"140\" y1=\"112\" x2=\"224\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"182\" y=\"130\" text-anchor=\"middle\" class=\"to\">86.6 N</text><line x1=\"250\" y1=\"112\" x2=\"250\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"256\" y=\"96\" text-anchor=\"start\" class=\"to\">50 N</text></svg>"
      }
    ]
  }
};
