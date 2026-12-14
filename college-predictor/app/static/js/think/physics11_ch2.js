/* Physics Studio (Class 11), Chapter 2 Motion in a Straight Line: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "physics11",
  "id": "ch2",
  "model": {
    "name": "Origin, signs, graph, equation, check",
    "idea": "Every straight-line problem is the same job. Fix an origin and a positive direction, give every quantity its sign, picture the motion as a graph, pick the one equation that leaves out what you neither know nor want, then check the answer against the picture.",
    "steps": [
      {
        "k": "Fix the origin and the positive direction",
        "ask": "Where is $x = 0$, and which way is positive?",
        "tip": "For up and down motion take upward as positive. Then $a = -g$ for the whole flight, going up and coming down."
      },
      {
        "k": "Give every quantity its sign",
        "ask": "Which of $v_0$, $v$, $a$ and the displacement point the negative way?",
        "tip": "Slowing down means $a$ and $v$ have opposite signs. It does not always mean that $a$ is negative."
      },
      {
        "k": "Picture it as a graph",
        "ask": "What do the $x$–$t$ and $v$–$t$ graphs look like?",
        "tip": "Slope of $x$–$t$ is velocity, slope of $v$–$t$ is acceleration, area under $v$–$t$ is displacement."
      },
      {
        "k": "Pick the equation",
        "ask": "Which quantity is neither given nor asked for?",
        "tip": "Use the equation that leaves it out: $v = v_0 + at$ has no $x$; $v^2 = v_0^2 + 2a(x - x_0)$ has no $t$."
      },
      {
        "k": "Check it",
        "ask": "Did the body turn back? Is the time positive and the sign sensible?",
        "tip": "If $v$ changes sign, distance and displacement differ: find the instant where $v = 0$."
      }
    ],
    "cues": [
      [
        "starts from rest, or comes to rest",
        "a number given in words: $v_0 = 0$ or $v = 0$"
      ],
      [
        "thrown up, maximum height",
        "at the top $v = 0$ but the acceleration is still $g$ downward"
      ],
      [
        "a graph is given",
        "slope gives the next quantity down ($x \\to v \\to a$), area gives the one above ($a \\to v \\to x$)"
      ],
      [
        "distance travelled, and the body turns back",
        "find $t$ where $v = 0$, work out each part, add them as positive numbers"
      ],
      [
        "average speed for two equal distances",
        "$\\frac{2v_1v_2}{v_1 + v_2}$, not the simple average: divide total distance by total time"
      ],
      [
        "how far it goes before stopping",
        "the equation without time: $0 = v_0^2 - 2ad$, so $d = \\frac{v_0^2}{2a}$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 176\"><line x1=\"14\" y1=\"60\" x2=\"286\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"54\" x2=\"40\" y2=\"66\" class=\"k\"/><text x=\"40\" y=\"82\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"276\" y=\"82\" text-anchor=\"middle\" class=\"tn\">+x</text><circle cx=\"150\" cy=\"60\" r=\"10\" class=\"fo\"/><circle cx=\"150\" cy=\"60\" r=\"10\" class=\"a\"/><line x1=\"162\" y1=\"40\" x2=\"206\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"212\" y=\"44\" text-anchor=\"start\" class=\"tn\">v = +6 m/s</text><line x1=\"138\" y1=\"40\" x2=\"98\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"92\" y=\"44\" text-anchor=\"end\" class=\"to\">a = −2 m/s²</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"tn\">v and a opposite signs: slowing down</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">Graphs: slopes give v and a, area gives x</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"ts\">Then pick the equation that leaves out the unknown</text></svg>",
    "cap": "Fix the origin and the + direction first; then every arrow has a sign"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why can the position–time graph of a real body never have a vertical part?",
      "hint": "What would the slope of a vertical line mean? How much time passes as you move along it?",
      "answer": "Along a vertical line the position changes while no time passes. Its slope, the velocity, would be infinite, which no real body can have. Also, at that one instant the body would be at many positions at once. So an $x$–$t$ graph can be steep, but never vertical.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"40\" y1=\"125\" x2=\"260\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"125\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"141\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"34\" y=\"25\" text-anchor=\"end\" class=\"ts\">x</text><path d=\"M40 110 Q90 100 130 80\" class=\"k\"/><line x1=\"130\" y1=\"80\" x2=\"130\" y2=\"40\" class=\"r w3\"/><path d=\"M130 40 Q180 30 240 28\" class=\"k\"/><text x=\"140\" y=\"62\" text-anchor=\"start\" class=\"tr\">vertical?</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">What would its slope mean?</text></svg>",
      "cap": "Could a body’s graph ever look like the red part?"
    },
    {
      "type": "flaw",
      "q": "A student says: \"At the highest point of its flight, a ball thrown straight up has zero velocity, so its acceleration is zero there too.\" Where is the flaw?",
      "hint": "Suppose both the velocity and the acceleration were zero at the top. What would the ball do in the next instant?",
      "answer": "The acceleration is $g$ downward throughout the flight, including at the top, because gravity still acts. The velocity is zero only for an instant. If the acceleration were also zero, the velocity would stay zero and the ball would hang in the air. It comes down because $a = -g$ makes $v$ negative immediately after the top.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"20\" y1=\"160\" x2=\"260\" y2=\"160\" class=\"k1\"/><path d=\"M100 150 L100 40\" class=\"m d\"/><line x1=\"84\" y1=\"140\" x2=\"84\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"116\" y1=\"60\" x2=\"116\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"100\" cy=\"30\" r=\"8\" class=\"fo\"/><circle cx=\"100\" cy=\"30\" r=\"8\" class=\"a\"/><text x=\"126\" y=\"26\" text-anchor=\"start\" class=\"tn\">v = 0</text><text x=\"126\" y=\"46\" text-anchor=\"start\" class=\"to\">a = ?</text><text x=\"72\" y=\"104\" text-anchor=\"end\" class=\"ts\">up</text><text x=\"128\" y=\"104\" text-anchor=\"start\" class=\"ts\">down</text></svg>",
      "cap": "At the top: v = 0. What is a there?"
    },
    {
      "type": "predict",
      "q": "A stone is dropped from rest from a tall tower. Ignoring air resistance, predict the ratio of the distances it falls in the 1st, 2nd and 3rd seconds.",
      "hint": "From rest, the total distance fallen grows as $t^2$. Find the totals after 1, 2 and 3 s, then subtract.",
      "answer": "Totals: $h = \\frac{1}{2}gt^2$ gives distances in the ratio 1 : 4 : 9 after 1, 2 and 3 s. The distances in each separate second are the differences: 1, 4 − 1 = 3, 9 − 4 = 5. So the ratio is 1 : 3 : 5 (with $g = 9.8$ m/s²: 4.9 m, 14.7 m, 24.5 m). This is Galileo's law of odd numbers.",
      "fig": "<svg viewBox=\"0 0 280 200\"><rect x=\"30\" y=\"10\" width=\"40\" height=\"185\" class=\"fs\"/><rect x=\"30\" y=\"10\" width=\"40\" height=\"185\" class=\"k\"/><line x1=\"80\" y1=\"14\" x2=\"80\" y2=\"194\" class=\"m d\"/><circle cx=\"80\" cy=\"16\" r=\"6\" class=\"fo\"/><circle cx=\"80\" cy=\"16\" r=\"6\" class=\"a\"/><circle cx=\"80\" cy=\"34\" r=\"6\" class=\"fo\"/><circle cx=\"80\" cy=\"34\" r=\"6\" class=\"a\"/><circle cx=\"80\" cy=\"88\" r=\"6\" class=\"fo\"/><circle cx=\"80\" cy=\"88\" r=\"6\" class=\"a\"/><circle cx=\"80\" cy=\"178\" r=\"6\" class=\"fo\"/><circle cx=\"80\" cy=\"178\" r=\"6\" class=\"a\"/><text x=\"96\" y=\"20\" text-anchor=\"start\" class=\"tn\">t = 0</text><text x=\"96\" y=\"38\" text-anchor=\"start\" class=\"tn\">1 s</text><text x=\"96\" y=\"92\" text-anchor=\"start\" class=\"tn\">2 s</text><text x=\"96\" y=\"182\" text-anchor=\"start\" class=\"tn\">3 s</text><text x=\"170\" y=\"62\" text-anchor=\"start\" class=\"to\">2nd second: ?</text><text x=\"170\" y=\"140\" text-anchor=\"start\" class=\"to\">3rd second: ?</text><text x=\"170\" y=\"28\" text-anchor=\"start\" class=\"ts\">1st: 4.9 m</text></svg>",
      "cap": "Where is the stone after 1, 2 and 3 seconds?"
    },
    {
      "type": "compare",
      "q": "A car goes 30 km east in 30 min, then 10 km west in 10 min. Compare its average speed and its average velocity for the whole trip.",
      "hint": "Which one uses the path length and which uses the displacement? Mark both legs on a number line.",
      "answer": "Total time is 40 min $= \\frac{2}{3}$ h. Path length is 30 + 10 = 40 km, so the average speed is $40 \\div \\frac{2}{3} = 60$ km/h. Displacement is 30 − 10 = 20 km east, so the average velocity is $20 \\div \\frac{2}{3} = 30$ km/h east. They differ because the car turned back; they are equal only for motion in one direction without turning.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"10\" y1=\"100\" x2=\"284\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"95\" x2=\"30\" y2=\"105\" class=\"k1\"/><text x=\"30\" y=\"122\" text-anchor=\"middle\" class=\"ts\">0 km</text><line x1=\"105\" y1=\"95\" x2=\"105\" y2=\"105\" class=\"k1\"/><text x=\"105\" y=\"122\" text-anchor=\"middle\" class=\"ts\">10 km</text><line x1=\"180\" y1=\"95\" x2=\"180\" y2=\"105\" class=\"k1\"/><text x=\"180\" y=\"122\" text-anchor=\"middle\" class=\"ts\">20 km</text><line x1=\"255\" y1=\"95\" x2=\"255\" y2=\"105\" class=\"k1\"/><text x=\"255\" y=\"122\" text-anchor=\"middle\" class=\"ts\">30 km</text><line x1=\"30\" y1=\"52\" x2=\"252\" y2=\"52\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"141\" y=\"42\" text-anchor=\"middle\" class=\"tn\">30 km in 30 min</text><line x1=\"255\" y1=\"78\" x2=\"183\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"176\" y=\"82\" text-anchor=\"end\" class=\"to\">10 km in 10 min</text><text x=\"276\" y=\"92\" text-anchor=\"end\" class=\"ts\">E</text></svg>",
      "cap": "30 km east, then 10 km back west"
    },
    {
      "type": "whatif",
      "q": "What if a body has a negative velocity and a negative acceleration at the same time? Is it speeding up or slowing down?",
      "hint": "Do not judge from the sign of the acceleration alone. Compare the signs of $v$ and $a$: do they point the same way?",
      "answer": "It is speeding up. Both point in the negative direction, so the acceleration acts along the motion and the size of the velocity grows. For example, a ball falling down with upward taken as positive has $v \\lt 0$ and $a = -g$, and it speeds up. A body slows down only when $v$ and $a$ have opposite signs.",
      "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"14\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"270\" y=\"102\" text-anchor=\"middle\" class=\"tn\">+x</text><line x1=\"230\" y1=\"74\" x2=\"230\" y2=\"86\" class=\"k\"/><text x=\"230\" y=\"102\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"150\" cy=\"80\" r=\"10\" class=\"fo\"/><circle cx=\"150\" cy=\"80\" r=\"10\" class=\"a\"/><line x1=\"138\" y1=\"56\" x2=\"80\" y2=\"56\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"72\" y=\"60\" text-anchor=\"end\" class=\"tn\">v</text><line x1=\"138\" y1=\"30\" x2=\"98\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"90\" y=\"34\" text-anchor=\"end\" class=\"to\">a</text><text x=\"145\" y=\"122\" text-anchor=\"middle\" class=\"tn\">Speeding up or slowing down?</text></svg>",
      "cap": "Velocity and acceleration both point the negative way"
    },
    {
      "type": "why",
      "q": "For uniform acceleration, the average velocity equals $\\frac{v_0 + v}{2}$. Why does this not work when the acceleration changes?",
      "hint": "Look at the $v$–$t$ graph for constant acceleration. What shape is the area under it? What if the graph were curved?",
      "answer": "With constant acceleration the $v$–$t$ graph is a straight line, so the area under it is a trapezium of area $\\frac{v_0 + v}{2} \\times t$. That area is the displacement, so the average velocity is the mean of the end values. If the acceleration changes, the graph curves, the area is no longer that trapezium, and the simple mean gives the wrong answer.",
      "fig": "<svg viewBox=\"0 0 280 160\"><polygon points=\"50,130 50,100 220,40 220,130\" class=\"fo\"/><line x1=\"50\" y1=\"130\" x2=\"260\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"130\" x2=\"50\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"146\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"44\" y=\"25\" text-anchor=\"end\" class=\"ts\">v</text><line x1=\"50\" y1=\"100\" x2=\"220\" y2=\"40\" class=\"k\"/><path d=\"M50 100 Q190 100 220 40\" class=\"r d\"/><text x=\"40\" y=\"104\" text-anchor=\"end\" class=\"tn\">v₀</text><text x=\"226\" y=\"38\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"to\">trapezium</text><text x=\"160\" y=\"152\" text-anchor=\"middle\" class=\"tr\">red: a changing</text></svg>",
      "cap": "Constant a: a straight v–t line. Changing a: a curve."
    },
    {
      "type": "real",
      "q": "To test reaction time, a friend holds a ruler and lets it drop without warning; you catch it after it has fallen 20 cm. Estimate your reaction time.",
      "hint": "During your reaction time the ruler falls freely from rest. Which equation links distance and time when the start is from rest?",
      "answer": "The ruler falls from rest, so $d = \\frac{1}{2}gt^2$ and $t = \\sqrt{\\frac{2d}{g}} = \\sqrt{\\frac{2 \\times 0.20}{9.8}} \\approx 0.20$ s. A typical reaction time is a few tenths of a second. In a car at 72 km/h (20 m/s) this means about 4 m travelled before the foot even reaches the brake.",
      "fig": "<svg viewBox=\"0 0 280 180\"><rect x=\"120\" y=\"10\" width=\"16\" height=\"110\" class=\"fs\"/><rect x=\"120\" y=\"10\" width=\"16\" height=\"110\" class=\"k\"/><line x1=\"120\" y1=\"20\" x2=\"128\" y2=\"20\" class=\"k1\"/><line x1=\"120\" y1=\"30\" x2=\"128\" y2=\"30\" class=\"k1\"/><line x1=\"120\" y1=\"40\" x2=\"128\" y2=\"40\" class=\"k1\"/><line x1=\"120\" y1=\"50\" x2=\"128\" y2=\"50\" class=\"k1\"/><line x1=\"120\" y1=\"60\" x2=\"128\" y2=\"60\" class=\"k1\"/><line x1=\"120\" y1=\"70\" x2=\"128\" y2=\"70\" class=\"k1\"/><line x1=\"120\" y1=\"80\" x2=\"128\" y2=\"80\" class=\"k1\"/><line x1=\"120\" y1=\"90\" x2=\"128\" y2=\"90\" class=\"k1\"/><line x1=\"120\" y1=\"100\" x2=\"128\" y2=\"100\" class=\"k1\"/><line x1=\"120\" y1=\"110\" x2=\"128\" y2=\"110\" class=\"k1\"/><line x1=\"110\" y1=\"120\" x2=\"146\" y2=\"120\" class=\"m d\"/><line x1=\"110\" y1=\"160\" x2=\"146\" y2=\"160\" class=\"m d\"/><line x1=\"160\" y1=\"122\" x2=\"160\" y2=\"158\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"168\" y=\"145\" text-anchor=\"start\" class=\"to\">20 cm</text><text x=\"90\" y=\"124\" text-anchor=\"end\" class=\"ts\">fingers</text><text x=\"90\" y=\"164\" text-anchor=\"end\" class=\"ts\">caught</text><text x=\"190\" y=\"40\" text-anchor=\"start\" class=\"tn\">starts at rest</text><text x=\"190\" y=\"60\" text-anchor=\"start\" class=\"to\">t = ?</text></svg>",
      "cap": "The ruler falls freely until you catch it"
    },
    {
      "type": "predict",
      "q": "A ball is thrown straight up and caught again at the same height. Taking upward as positive, predict the shape of its velocity–time graph.",
      "hint": "Is the acceleration constant through the flight? What does that say about the slope? What is the sign of $v$ on the way down?",
      "answer": "A single straight line with slope $-g$. It starts at $+v_0$, falls to zero at the top at $t = \\frac{v_0}{g}$, and keeps going down to $-v_0$ when caught at $t = \\frac{2v_0}{g}$. It crosses the time axis; it is not a V shape. The V shape belongs to the speed–time graph, because speed has no sign."
    }
  ],
  "worked": [
    {
      "title": "A ball thrown up from a building",
      "level": "Board 3 marks (NCERT example)",
      "q": "A ball is thrown vertically upward with a speed of 20 m/s from the top of a building 25.0 m high. Take $g = 10$ m/s² and ignore air resistance. Find (a) how high it rises above the ground, and (b) how long it takes to reach the ground, and its speed then.",
      "hard": "The ball goes up and then falls past its starting point, so signs decide everything. Students often split the trip into parts and lose track, or keep the wrong root of the quadratic.",
      "steps": [
        {
          "move": "Picture",
          "think": "Put the origin at the ground with up positive. The ball starts at $y_0 = 25$ m going up at 20 m/s; the acceleration is $-10$ m/s² the whole time.",
          "write": "$y_0 = 25$ m, $v_0 = +20$ m/s, $a = -10$ m/s²"
        },
        {
          "move": "Plan",
          "think": "(a) At the top $v = 0$; I want a height and have no time, so use the equation without $t$. (b) The ball ends at $y = 0$. One equation can cover the whole trip, because $a$ is the same going up and down.",
          "write": "(a) $v^2 = v_0^2 + 2a(y - y_0)$. (b) $y = y_0 + v_0t + \\frac{1}{2}at^2$ with $y = 0$."
        },
        {
          "move": "Do",
          "think": "Part (a): rise above the roof is $\\frac{v_0^2}{2g}$.",
          "write": "$0 = 400 - 20(y - 25) \\Rightarrow y - 25 = 20$ m, so $y_{max} = 45$ m above the ground.",
          "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"10\" y1=\"160\" x2=\"200\" y2=\"160\" class=\"k1\"/><rect x=\"40\" y=\"110\" width=\"50\" height=\"50\" class=\"fs\"/><rect x=\"40\" y=\"110\" width=\"50\" height=\"50\" class=\"k\"/><line x1=\"90\" y1=\"110\" x2=\"200\" y2=\"110\" class=\"m d\"/><line x1=\"70\" y1=\"20\" x2=\"200\" y2=\"20\" class=\"m d\"/><circle cx=\"76\" cy=\"20\" r=\"6\" class=\"fo\"/><circle cx=\"76\" cy=\"20\" r=\"6\" class=\"a\"/><text x=\"206\" y=\"24\" text-anchor=\"start\" class=\"tg\">45 m</text><text x=\"206\" y=\"114\" text-anchor=\"start\" class=\"tn\">25 m</text><text x=\"206\" y=\"164\" text-anchor=\"start\" class=\"tn\">0</text><line x1=\"160\" y1=\"108\" x2=\"160\" y2=\"24\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"154\" y=\"70\" text-anchor=\"end\" class=\"to\">20 m</text></svg>",
          "cap": "The top is 20 m above the roof"
        },
        {
          "move": "Do",
          "think": "Part (b): put $y = 0$. Divide by 5 to make the numbers small. Two roots: one is negative, which would be before the throw, so I reject it.",
          "write": "$0 = 25 + 20t - 5t^2 \\Rightarrow t^2 - 4t - 5 = 0 \\Rightarrow (t - 5)(t + 1) = 0 \\Rightarrow t = 5$ s"
        },
        {
          "move": "Do",
          "think": "Velocity at $t = 5$ s from $v = v_0 + at$. Negative means moving down, as expected.",
          "write": "$v = 20 - 10 \\times 5 = -30$ m/s, so the speed is 30 m/s, downward."
        },
        {
          "move": "Check",
          "think": "Split it as a check: 2 s up to the top (20/10), then a fall of 45 m from rest takes $\\sqrt{90/10} = 3$ s. Total 5 s. Speed after falling 45 m: $\\sqrt{2 \\times 10 \\times 45} = 30$ m/s. Both agree.",
          "write": "$2 + 3 = 5$ s ✓; $\\sqrt{900} = 30$ m/s ✓",
          "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"20\" y=\"30\" width=\"100\" height=\"26\" class=\"fn\"/><rect x=\"20\" y=\"30\" width=\"100\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"30\" width=\"150\" height=\"26\" class=\"fo\"/><rect x=\"120\" y=\"30\" width=\"150\" height=\"26\" class=\"a\"/><text x=\"70\" y=\"48\" text-anchor=\"middle\" class=\"tn\">up: 2 s</text><text x=\"195\" y=\"48\" text-anchor=\"middle\" class=\"to\">down 45 m: 3 s</text><text x=\"20\" y=\"76\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"120\" y=\"76\" text-anchor=\"middle\" class=\"ts\">2 s</text><text x=\"270\" y=\"76\" text-anchor=\"middle\" class=\"tg\">5 s</text><text x=\"145\" y=\"96\" text-anchor=\"middle\" class=\"tg\">v = −30 m/s at the ground</text></svg>",
          "cap": "2 s up, then 3 s down from 45 m: 5 s in all"
        }
      ],
      "answer": "(a) It rises to 45 m above the ground (20 m above the roof). (b) It reaches the ground after 5 s, with a speed of 30 m/s downward.",
      "carry": "With one sign convention and constant acceleration, one equation covers the whole flight, up and down. Reject a root only when it is outside the time the motion actually happens.",
      "fig": "<svg viewBox=\"0 0 280 180\"><line x1=\"10\" y1=\"170\" x2=\"270\" y2=\"170\" class=\"k1\"/><rect x=\"40\" y=\"80\" width=\"60\" height=\"90\" class=\"fs\"/><rect x=\"40\" y=\"80\" width=\"60\" height=\"90\" class=\"k\"/><text x=\"70\" y=\"130\" text-anchor=\"middle\" class=\"tn\">25 m</text><circle cx=\"84\" cy=\"72\" r=\"7\" class=\"fo\"/><circle cx=\"84\" cy=\"72\" r=\"7\" class=\"a\"/><line x1=\"84\" y1=\"62\" x2=\"84\" y2=\"22\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"92\" y=\"32\" text-anchor=\"start\" class=\"tn\">20 m/s</text><line x1=\"190\" y1=\"150\" x2=\"190\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"198\" y=\"112\" text-anchor=\"start\" class=\"tn\">up +</text><line x1=\"250\" y1=\"100\" x2=\"250\" y2=\"140\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"258\" y=\"128\" text-anchor=\"start\" class=\"to\">g</text><text x=\"30\" y=\"168\" text-anchor=\"end\" class=\"ts\">y = 0</text></svg>",
      "cap": "Origin at the ground, upward positive"
    },
    {
      "title": "Deriving $v^2 = v_0^2 + 2ax$ from the graph",
      "level": "Board 3 marks (derivation)",
      "q": "For a body moving with constant acceleration $a$, starting at $x = 0$ with velocity $v_0$, derive $v^2 = v_0^2 + 2ax$ using its velocity–time graph.",
      "hard": "A derivation seems to need a trick. It is really two facts from the graph: the slope is the acceleration and the area is the displacement. Then time is removed.",
      "steps": [
        {
          "move": "Picture",
          "think": "Constant acceleration means the $v$–$t$ graph is a straight line, rising from $v_0$ at $t = 0$ to $v$ at time $t$.",
          "write": "Straight line from $(0, v_0)$ to $(t, v)$."
        },
        {
          "move": "Recall",
          "think": "Two facts from the graph: the slope of $v$–$t$ is the acceleration, and the area under it is the displacement.",
          "write": "Slope: $a = \\frac{v - v_0}{t}$. Area: $x = $ area under the line.",
          "fig": "<svg viewBox=\"0 0 280 160\"><line x1=\"50\" y1=\"135\" x2=\"260\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"135\" x2=\"50\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"151\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"44\" y=\"25\" text-anchor=\"end\" class=\"ts\">v</text><line x1=\"50\" y1=\"100\" x2=\"220\" y2=\"40\" class=\"k\"/><line x1=\"50\" y1=\"100\" x2=\"220\" y2=\"100\" class=\"m d\"/><line x1=\"220\" y1=\"100\" x2=\"220\" y2=\"40\" class=\"a\"/><text x=\"135\" y=\"116\" text-anchor=\"middle\" class=\"tn\">t</text><text x=\"228\" y=\"76\" text-anchor=\"start\" class=\"to\">v − v₀</text><text x=\"120\" y=\"52\" text-anchor=\"middle\" class=\"to\">a = (v − v₀)/t</text></svg>",
          "cap": "The slope of the line is the acceleration"
        },
        {
          "move": "Do",
          "think": "The area under the line is a trapezium with parallel sides $v_0$ and $v$ and width $t$.",
          "write": "$x = \\frac{1}{2}(v_0 + v)\\,t$",
          "fig": "<svg viewBox=\"0 0 280 160\"><polygon points=\"50,135 50,100 220,40 220,135\" class=\"fg\"/><line x1=\"50\" y1=\"135\" x2=\"260\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"135\" x2=\"50\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"151\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"44\" y=\"25\" text-anchor=\"end\" class=\"ts\">v</text><line x1=\"50\" y1=\"100\" x2=\"220\" y2=\"40\" class=\"k\"/><line x1=\"220\" y1=\"40\" x2=\"220\" y2=\"135\" class=\"k1\"/><text x=\"44\" y=\"104\" text-anchor=\"end\" class=\"tn\">v₀</text><text x=\"226\" y=\"38\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"135\" y=\"118\" text-anchor=\"middle\" class=\"tg\">x = ½(v₀ + v)t</text></svg>",
          "cap": "The area under it is the displacement: a trapezium"
        },
        {
          "move": "Idea",
          "think": "The result I want has no $t$. So take $t$ from the slope fact and put it into the area fact.",
          "write": "$t = \\frac{v - v_0}{a}$"
        },
        {
          "move": "Do",
          "think": "Substitute and use $(v + v_0)(v - v_0) = v^2 - v_0^2$.",
          "write": "$x = \\frac{(v + v_0)(v - v_0)}{2a} = \\frac{v^2 - v_0^2}{2a} \\Rightarrow v^2 = v_0^2 + 2ax$"
        },
        {
          "move": "Check",
          "think": "Units: every term is m²/s², since $ax$ is (m/s²)(m). A special case: starting from rest gives $v = \\sqrt{2ax}$, the familiar free-fall result $\\sqrt{2gh}$.",
          "write": "m²/s² = m²/s² + (m/s²)(m) ✓"
        }
      ],
      "answer": "From the $v$–$t$ graph, $x = \\frac{1}{2}(v_0 + v)t$ and $t = \\frac{v - v_0}{a}$; eliminating $t$ gives $v^2 = v_0^2 + 2ax$.",
      "carry": "Every equation of uniform motion comes from the $v$–$t$ graph: its slope gives $a$, its area gives the displacement. To lose a quantity, solve one fact for it and put it into the other.",
      "fig": "<svg viewBox=\"0 0 280 160\"><line x1=\"50\" y1=\"135\" x2=\"260\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"135\" x2=\"50\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"151\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"44\" y=\"25\" text-anchor=\"end\" class=\"ts\">v</text><line x1=\"50\" y1=\"100\" x2=\"220\" y2=\"40\" class=\"k\"/><line x1=\"220\" y1=\"40\" x2=\"220\" y2=\"135\" class=\"m d\"/><text x=\"44\" y=\"104\" text-anchor=\"end\" class=\"tn\">v₀</text><text x=\"226\" y=\"38\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"220\" y=\"152\" text-anchor=\"middle\" class=\"tn\">t</text></svg>",
      "cap": "Constant acceleration: a straight v–t line"
    },
    {
      "title": "Distance and displacement when the body turns back",
      "level": "JEE Main · HOTS",
      "q": "A particle starts from $x = 0$ with velocity $+10$ m/s and has a constant acceleration of $-2$ m/s². Find its displacement and the distance it travels in the first 8 s.",
      "hard": "Putting $t = 8$ s straight into the equation gives the displacement, and most students stop there. The distance is different because the particle turns round partway.",
      "steps": [
        {
          "move": "Read",
          "think": "The velocity is positive and the acceleration negative, so it is slowing down. It may stop and come back within 8 s.",
          "write": "$v_0 = +10$ m/s, $a = -2$ m/s², $t = 8$ s"
        },
        {
          "move": "Plan",
          "think": "Find when $v = 0$. If that is before 8 s, the trip has two parts and the distance is the sum of their sizes.",
          "write": "$0 = 10 - 2t_1 \\Rightarrow t_1 = 5$ s, which is less than 8 s: it turns back."
        },
        {
          "move": "Do",
          "think": "Positions at the turning point and at 8 s, from $x = v_0t + \\frac{1}{2}at^2$.",
          "write": "$x(5) = 50 - 25 = 25$ m; $x(8) = 80 - 64 = 16$ m"
        },
        {
          "move": "Reason",
          "think": "Displacement is just where it ends: 16 m. Distance: 25 m out, then back from 25 m to 16 m, which is another 9 m.",
          "write": "Displacement $= +16$ m. Distance $= 25 + (25 - 16) = 34$ m.",
          "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"10\" y1=\"90\" x2=\"284\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"85\" x2=\"30\" y2=\"95\" class=\"k1\"/><text x=\"30\" y=\"110\" text-anchor=\"middle\" class=\"ts\">0 m</text><line x1=\"110\" y1=\"85\" x2=\"110\" y2=\"95\" class=\"k1\"/><text x=\"110\" y=\"110\" text-anchor=\"middle\" class=\"ts\">10 m</text><line x1=\"190\" y1=\"85\" x2=\"190\" y2=\"95\" class=\"k1\"/><text x=\"190\" y=\"110\" text-anchor=\"middle\" class=\"ts\">20 m</text><line x1=\"270\" y1=\"85\" x2=\"270\" y2=\"95\" class=\"k1\"/><text x=\"270\" y=\"110\" text-anchor=\"middle\" class=\"ts\">30 m</text><line x1=\"30\" y1=\"40\" x2=\"228\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"130\" y=\"30\" text-anchor=\"middle\" class=\"tn\">25 m out (0 to 5 s)</text><line x1=\"230\" y1=\"62\" x2=\"160\" y2=\"62\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"195\" y=\"78\" text-anchor=\"middle\" class=\"to\">9 m back</text></svg>",
          "cap": "Out to 25 m, then back to 16 m"
        },
        {
          "move": "Check",
          "think": "Areas on the $v$–$t$ graph: a triangle above the axis from 0 to 5 s, $\\frac{1}{2} \\times 5 \\times 10 = 25$; a triangle below from 5 to 8 s, where $v$ reaches $-6$ m/s: $\\frac{1}{2} \\times 3 \\times 6 = 9$. Net $25 - 9 = 16$, total $25 + 9 = 34$.",
          "write": "Net area 16 m ✓, total area 34 m ✓",
          "fig": "<svg viewBox=\"0 0 280 170\"><polygon points=\"40,70 40,30 140,70\" class=\"fg\"/><polygon points=\"140,70 200,94 200,70\" class=\"fo\"/><line x1=\"40\" y1=\"70\" x2=\"260\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"256\" y=\"86\" text-anchor=\"end\" class=\"ts\">t (s)</text><text x=\"48\" y=\"22\" text-anchor=\"start\" class=\"ts\">v</text><line x1=\"40\" y1=\"30\" x2=\"200\" y2=\"94\" class=\"k\"/><text x=\"34\" y=\"34\" text-anchor=\"end\" class=\"ts\">10</text><text x=\"140\" y=\"84\" text-anchor=\"middle\" class=\"ts\">5</text><text x=\"208\" y=\"66\" text-anchor=\"start\" class=\"ts\">8</text><text x=\"208\" y=\"100\" text-anchor=\"start\" class=\"ts\">−6</text><text x=\"78\" y=\"60\" text-anchor=\"middle\" class=\"tg\">25</text><text x=\"188\" y=\"81\" text-anchor=\"middle\" class=\"to\">9</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"tn\">net 16 m, total 34 m</text></svg>",
          "cap": "Areas: 25 above the axis, 9 below"
        }
      ],
      "answer": "Displacement $= 16$ m in the positive direction; distance travelled $= 34$ m (25 m out, then 9 m back).",
      "carry": "Before finding a distance, ask whether the velocity changes sign. If it does, split the motion at $v = 0$ and add the parts as positive numbers.",
      "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"10\" y1=\"80\" x2=\"284\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"74\" x2=\"40\" y2=\"86\" class=\"k\"/><text x=\"40\" y=\"102\" text-anchor=\"middle\" class=\"ts\">x = 0</text><text x=\"276\" y=\"102\" text-anchor=\"middle\" class=\"tn\">+x</text><circle cx=\"40\" cy=\"80\" r=\"9\" class=\"fo\"/><circle cx=\"40\" cy=\"80\" r=\"9\" class=\"a\"/><line x1=\"52\" y1=\"54\" x2=\"112\" y2=\"54\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"120\" y=\"58\" text-anchor=\"start\" class=\"tn\">v₀ = +10 m/s</text><line x1=\"80\" y1=\"30\" x2=\"50\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"88\" y=\"34\" text-anchor=\"start\" class=\"to\">a = −2 m/s²</text></svg>",
      "cap": "Moving forward, but the acceleration points back"
    }
  ],
  "stuck": [
    {
      "move": "Draw the velocity–time graph",
      "how": "When the words get confusing, sketch $v$ against $t$. Slopes and areas then give accelerations and distances without any formula to remember.",
      "eg": "A car speeds up, runs steady, then brakes: the distance is the area under the graph, a trapezium.",
      "fig": "<svg viewBox=\"0 0 280 140\"><polygon points=\"40,115 90,45 190,45 240,115\" class=\"fo\"/><line x1=\"40\" y1=\"115\" x2=\"266\" y2=\"115\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"115\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"264\" y=\"131\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"34\" y=\"25\" text-anchor=\"end\" class=\"ts\">v</text><polyline points=\"40,115 90,45 190,45 240,115\" class=\"k\"/><text x=\"140\" y=\"90\" text-anchor=\"middle\" class=\"to\">distance = area</text></svg>",
      "cap": "Speed up, cruise, brake: the distance is the shaded area"
    },
    {
      "move": "Use the symmetry of the flight",
      "how": "With no air resistance, the way up is a mirror image of the way down. Use this to halve the work.",
      "eg": "A ball thrown up at 15 m/s passes the same point on the way down at 15 m/s, and takes equal times up and down.",
      "fig": "<svg viewBox=\"0 0 280 170\"><line x1=\"20\" y1=\"140\" x2=\"260\" y2=\"140\" class=\"k1\"/><path d=\"M140 130 L140 30\" class=\"m d\"/><line x1=\"122\" y1=\"130\" x2=\"122\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"158\" y1=\"60\" x2=\"158\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"140\" cy=\"24\" r=\"7\" class=\"fo\"/><circle cx=\"140\" cy=\"24\" r=\"7\" class=\"a\"/><text x=\"114\" y=\"98\" text-anchor=\"end\" class=\"tn\">15 m/s up</text><text x=\"166\" y=\"98\" text-anchor=\"start\" class=\"tn\">15 m/s down</text><text x=\"140\" y=\"162\" text-anchor=\"middle\" class=\"ts\">same speed at the same height</text></svg>",
      "cap": "Up and down mirror each other"
    },
    {
      "move": "Check the units of every term",
      "how": "If you are unsure of a formula you wrote from memory, check that every term has the same unit.",
      "eg": "$v^2 = v_0^2 + 2ax$: m²/s² = m²/s² + (m/s²)(m). A version with $at^2$ in it would fail.",
      "fig": "<svg viewBox=\"0 0 300 96\"><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"tn\">v²</text><text x=\"78\" y=\"30\" text-anchor=\"middle\" class=\"t\">=</text><text x=\"118\" y=\"30\" text-anchor=\"middle\" class=\"tn\">v₀²</text><text x=\"160\" y=\"30\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"tn\">2ax</text><text x=\"40\" y=\"56\" text-anchor=\"middle\" class=\"ts\">m²/s²</text><text x=\"118\" y=\"56\" text-anchor=\"middle\" class=\"ts\">m²/s²</text><text x=\"220\" y=\"56\" text-anchor=\"middle\" class=\"ts\">(m/s²)(m)</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"tg\">all m²/s² ✓</text></svg>",
      "cap": "Every term must have the same unit"
    },
    {
      "move": "Try an extreme case",
      "how": "Set one quantity to zero or make it very large. The formula must still give something sensible.",
      "eg": "Put $a = 0$ in $x = v_0t + \\frac{1}{2}at^2$: you get $x = v_0t$, uniform motion, as it should be.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"40\" y1=\"125\" x2=\"260\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"125\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"141\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"34\" y=\"25\" text-anchor=\"end\" class=\"ts\">x</text><line x1=\"40\" y1=\"125\" x2=\"220\" y2=\"53\" class=\"g\"/><path d=\"M40 125 Q135 87 230 25\" class=\"k\"/><text x=\"226\" y=\"60\" text-anchor=\"start\" class=\"tg\">a = 0</text><text x=\"226\" y=\"22\" text-anchor=\"end\" class=\"tn\">a ≠ 0</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">x = v₀t + ½at² becomes x = v₀t</text></svg>",
      "cap": "With a = 0 the parabola straightens into a line"
    },
    {
      "move": "Run the film backwards",
      "how": "Motion with constant acceleration looks the same played in reverse, with the velocity reversed. A hard start can become an easy finish.",
      "eg": "A ball thrown up to a height $H$, played backwards, is a ball dropped from $H$. So it was thrown with speed $\\sqrt{2gH}$.",
      "fig": "<svg viewBox=\"0 0 290 166\"><line x1=\"10\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"k1\"/><line x1=\"20\" y1=\"30\" x2=\"270\" y2=\"30\" class=\"m d\"/><circle cx=\"80\" cy=\"30\" r=\"7\" class=\"fo\"/><circle cx=\"80\" cy=\"30\" r=\"7\" class=\"a\"/><line x1=\"80\" y1=\"132\" x2=\"80\" y2=\"44\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"14\" text-anchor=\"middle\" class=\"tn\">thrown up</text><circle cx=\"210\" cy=\"30\" r=\"7\" class=\"fo\"/><circle cx=\"210\" cy=\"30\" r=\"7\" class=\"a\"/><line x1=\"210\" y1=\"44\" x2=\"210\" y2=\"132\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"210\" y=\"14\" text-anchor=\"middle\" class=\"to\">dropped</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"tn\">H</text><text x=\"145\" y=\"158\" text-anchor=\"middle\" class=\"ts\">same speed √(2gH) at the ground</text></svg>",
      "cap": "Thrown up to H is the reverse of dropped from H"
    },
    {
      "move": "Split at the turning point",
      "how": "If the velocity changes sign, break the motion where $v = 0$ and handle each part on its own.",
      "eg": "For $v_0 = +10$ m/s and $a = -2$ m/s², the turn is at $t = 5$ s; work out 0 to 5 s and 5 to 8 s separately for the distance.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"40\" y1=\"70\" x2=\"260\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"256\" y=\"86\" text-anchor=\"end\" class=\"ts\">t</text><text x=\"34\" y=\"24\" text-anchor=\"end\" class=\"ts\">v</text><line x1=\"40\" y1=\"30\" x2=\"200\" y2=\"94\" class=\"k\"/><circle cx=\"140\" cy=\"70\" r=\"5\" class=\"dot\"/><line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"130\" class=\"a d\"/><text x=\"90\" y=\"140\" text-anchor=\"middle\" class=\"tn\">part 1</text><text x=\"190\" y=\"140\" text-anchor=\"middle\" class=\"tn\">part 2</text><text x=\"146\" y=\"24\" text-anchor=\"start\" class=\"to\">turn: v = 0</text></svg>",
      "cap": "Split where v = 0"
    }
  ],
  "checks": [
    "Fix the positive direction once. With upward positive, $a = -g$ for the whole flight, going up and coming down.",
    "Distance is never less than the size of the displacement; they are equal only if the body never turns back.",
    "Convert km/h to m/s by multiplying by $\\frac{5}{18}$ before using the equations: 72 km/h = 20 m/s.",
    "A time from a quadratic must lie within the motion; if both roots are positive, both can be real events, such as passing the same height going up and coming down."
  ],
  "life": {
    "examples": [
      {
        "title": "Braking distance and speed",
        "q": "With a constant braking deceleration, a car stops in 10 m from 36 km/h. How far does it need to stop from 72 km/h?",
        "life": "Road safety rules ask drivers to leave a much bigger gap at higher speeds, because a car going twice as fast needs about four times as far to brake to a stop.",
        "solve": "The real thing says: doubling the speed much more than doubles the braking distance. Prove it: with $v = 0$, $v^2 = v_0^2 - 2ad$ gives $d = \\frac{v_0^2}{2a}$, so $d \\propto v_0^2$. 36 km/h = 10 m/s, so $a = \\frac{100}{2 \\times 10} = 5$ m/s². At 72 km/h = 20 m/s, $d = \\frac{400}{10} = 40$ m: four times as far.",
        "cap": "Twice the speed, four times the braking distance",
        "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"10\" y1=\"56\" x2=\"280\" y2=\"56\" class=\"k1\"/><line x1=\"10\" y1=\"120\" x2=\"280\" y2=\"120\" class=\"k1\"/><rect x=\"14\" y=\"38\" width=\"30\" height=\"16\" rx=\"3\" class=\"fn\"/><rect x=\"14\" y=\"38\" width=\"30\" height=\"16\" rx=\"3\" class=\"k\"/><rect x=\"14\" y=\"102\" width=\"30\" height=\"16\" rx=\"3\" class=\"fo\"/><rect x=\"14\" y=\"102\" width=\"30\" height=\"16\" rx=\"3\" class=\"a\"/><line x1=\"46\" y1=\"34\" x2=\"104\" y2=\"34\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"75\" y=\"24\" text-anchor=\"middle\" class=\"tn\">10 m</text><line x1=\"46\" y1=\"96\" x2=\"276\" y2=\"96\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"160\" y=\"86\" text-anchor=\"middle\" class=\"to\">40 m</text><text x=\"250\" y=\"46\" text-anchor=\"end\" class=\"tn\">36 km/h</text><text x=\"28\" y=\"138\" text-anchor=\"start\" class=\"to\">72 km/h</text></svg>"
      },
      {
        "title": "Every body falls alike",
        "q": "A 1 kg ball and a 5 kg ball are dropped together from 20 m. Ignoring air resistance, which lands first, and after how long? ($g = 9.8$ m/s²)",
        "life": "In 1971, on the airless Moon, Apollo 15 astronaut David Scott dropped a hammer and a feather together, and they hit the ground at the same time.",
        "solve": "The real thing says: with no air, mass does not matter. Prove it: from rest, $h = \\frac{1}{2}gt^2$, so $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{40}{9.8}} \\approx 2.0$ s. No mass appears in it, so both balls land together. On Earth a feather lags behind only because of air resistance.",
        "cap": "With no air, the hammer and the feather land together",
        "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"10\" y1=\"150\" x2=\"280\" y2=\"150\" class=\"k1\"/><rect x=\"80\" y=\"30\" width=\"34\" height=\"10\" rx=\"2\" class=\"fs\"/><rect x=\"80\" y=\"30\" width=\"34\" height=\"10\" rx=\"2\" class=\"k\"/><line x1=\"97\" y1=\"40\" x2=\"97\" y2=\"64\" class=\"k w3\"/><text x=\"97\" y=\"20\" text-anchor=\"middle\" class=\"tn\">hammer</text><path d=\"M200 26 Q214 42 204 64 Q194 46 200 26\" class=\"a\"/><text x=\"204\" y=\"20\" text-anchor=\"middle\" class=\"to\">feather</text><line x1=\"97\" y1=\"74\" x2=\"97\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"204\" y1=\"74\" x2=\"204\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"tg\">same g</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">no air</text></svg>"
      },
      {
        "title": "Distance is the area under v–t",
        "q": "A metro train starts from rest, speeds up uniformly to 20 m/s in 20 s, runs at 20 m/s for 40 s, then slows uniformly to rest in 20 s. How far apart are the two stations?",
        "life": "A metro train between two stations speeds up, runs steadily, then slows down. Standing passengers feel a push only at the start and at the end, not in the steady middle.",
        "solve": "The real thing says: three stages, so the $v$–$t$ graph is a trapezium. Prove it: distance = area = $\\frac{1}{2} \\times 20 \\times 20 + 20 \\times 40 + \\frac{1}{2} \\times 20 \\times 20 = 200 + 800 + 200 = 1200$ m, that is 1.2 km.",
        "cap": "Speed up, run steady, slow down: a trapezium",
        "fig": "<svg viewBox=\"0 0 290 150\"><polygon points=\"40,120 90,50 190,50 240,120\" class=\"fg\"/><line x1=\"40\" y1=\"120\" x2=\"276\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"274\" y=\"136\" text-anchor=\"end\" class=\"ts\">t (s)</text><text x=\"34\" y=\"25\" text-anchor=\"end\" class=\"ts\">v</text><polyline points=\"40,120 90,50 190,50 240,120\" class=\"k\"/><text x=\"34\" y=\"54\" text-anchor=\"end\" class=\"ts\">20</text><text x=\"90\" y=\"136\" text-anchor=\"middle\" class=\"ts\">20</text><text x=\"190\" y=\"136\" text-anchor=\"middle\" class=\"ts\">60</text><text x=\"240\" y=\"136\" text-anchor=\"middle\" class=\"ts\">80</text><text x=\"70\" y=\"108\" text-anchor=\"middle\" class=\"tg\">200</text><text x=\"140\" y=\"92\" text-anchor=\"middle\" class=\"tg\">800</text><text x=\"210\" y=\"108\" text-anchor=\"middle\" class=\"tg\">200</text><text x=\"140\" y=\"36\" text-anchor=\"middle\" class=\"tn\">stations 1200 m apart</text></svg>"
      }
    ]
  }
};
