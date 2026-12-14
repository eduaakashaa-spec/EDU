/* Physics Studio (Class 12), Chapter 9 Ray Optics and Optical Instruments: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Sign convention: New Cartesian, as in the lesson page. Distances from the pole or optical centre, positive along the incident light (light from the left). */
window.TK = {
  "studio": "physics",
  "id": "ch9",
  "model": {
    "name": "Follow the light, fix the signs, chain the images",
    "idea": "Every question in this chapter follows light from the object through one surface after another. Decide which way the light travels, put in every sign before you calculate, use the formula for that surface, let each image be the object for the next surface, and then read the nature of the image from the signs.",
    "steps": [
      {
        "k": "Follow the light",
        "ask": "Which way does the light travel, and which surfaces (mirror, curved surface, lens, prism face) does it meet, in order?",
        "tip": "Draw the light coming from the left. With the New Cartesian convention, that direction is positive and every distance is measured from the pole or optical centre."
      },
      {
        "k": "Fix the signs first",
        "ask": "Which of $u$, $v$, $f$ and $R$ are negative here?",
        "tip": "A real object has $u$ negative. A concave mirror and a concave lens have $f$ negative; a convex mirror and a convex lens have $f$ positive. Put the signs in before you solve, never afterwards."
      },
      {
        "k": "Pick the formula for this surface",
        "ask": "Is it a mirror, one curved boundary, a thin lens, a prism, or an instrument?",
        "tip": "Mirror: $\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$. Lens: $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$. One curved boundary: $\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$."
      },
      {
        "k": "Chain the images",
        "ask": "Does the light meet another surface after this one?",
        "tip": "The image from the first surface is the object for the next. Measure the new $u$ from the new pole. Lenses in contact: simply add the powers."
      },
      {
        "k": "Read the signs",
        "ask": "What do the signs of $v$ and $m$ tell me about the image?",
        "tip": "For one lens or mirror, $m$ negative means real and inverted, $m$ positive means virtual and erect. A mirror's real image has $v$ negative (in front); a lens's real image has $v$ positive (beyond the lens)."
      },
      {
        "k": "Check with a sketch",
        "ask": "Does a quick two-ray diagram, or a far-away object, agree with my answer?",
        "tip": "For an object very far away, the image must form at the focus: $v = f$."
      }
    ],
    "cues": [
      [
        "object at $2F$ of a lens, or at $C$ of a concave mirror",
        "the image is at the same distance on the other side (or at $C$), real, inverted and the same size"
      ],
      [
        "light goes from glass or water into air at a large angle",
        "check total internal reflection first: compare $i$ with $i_c$, where $\\sin i_c = 1/n$"
      ],
      [
        "the lens is put in water or another liquid",
        "lens maker's formula with $n_{lens}/n_{liquid}$ in place of $n$"
      ],
      [
        "two thin lenses in contact",
        "add the powers with their signs: $P = P_1 + P_2$"
      ],
      [
        "minimum deviation in a prism",
        "the path is symmetric: $i = e$ and $r_1 = r_2 = A/2$"
      ],
      [
        "microscope or telescope in normal adjustment",
        "final image at infinity; for a telescope $m = f_o/f_e$ and the tube length is $f_o + f_e$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"10\" y1=\"92\" x2=\"292\" y2=\"92\" class=\"m\"/><path d=\"M100 44 C112 68 112 116 100 140 C88 116 88 68 100 44 Z\" class=\"fn\"/><path d=\"M100 44 C112 68 112 116 100 140 C88 116 88 68 100 44 Z\" class=\"k1\"/><line x1=\"22\" y1=\"92\" x2=\"22\" y2=\"68\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"256\" y1=\"92\" x2=\"256\" y2=\"141\" class=\"g\" marker-end=\"url(#ag)\"/><polyline points=\"22,68 100,68 256,140\" class=\"a\"/><polyline points=\"22,68 256,140\" class=\"a\"/><line x1=\"152\" y1=\"88\" x2=\"152\" y2=\"96\" class=\"k1\"/><text x=\"152\" y=\"84\" text-anchor=\"middle\" class=\"ts\">F</text><line x1=\"48\" y1=\"88\" x2=\"48\" y2=\"96\" class=\"k1\"/><text x=\"48\" y=\"109\" text-anchor=\"middle\" class=\"ts\">F</text><text x=\"4\" y=\"128\" text-anchor=\"start\" class=\"tn\">u = −30 cm</text><text x=\"263\" y=\"122\" text-anchor=\"start\" class=\"tg\">I</text><text x=\"22\" y=\"60\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"248\" y=\"86\" text-anchor=\"end\" class=\"tn\">v = +60 cm</text><line x1=\"150\" y1=\"16\" x2=\"260\" y2=\"16\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"146\" y=\"20\" text-anchor=\"end\" class=\"ts\">light, + direction</text><text x=\"150\" y=\"182\" text-anchor=\"middle\" class=\"tg\">m = v/u = −2: real, inverted</text></svg>",
    "cap": "Distances from the lens: along the light is +, against it is −. Then the formula and the signs tell the image."
  },
  "critical": [
    {
      "type": "why",
      "q": "A diamond and a piece of glass are cut into exactly the same shape. Why does the diamond sparkle so much more?",
      "hint": "Sparkle comes from light that is trapped inside and comes out only at a few places. What decides how easily light is trapped by total internal reflection? Compare $n = 2.42$ for diamond with $n = 1.5$ for glass.",
      "answer": "Light inside is trapped by total internal reflection whenever it meets a face at more than the critical angle. For diamond $\\sin i_c = 1/2.42$, so $i_c \\approx 24.4^\\circ$; for glass $i_c \\approx 41.8^\\circ$. With the much smaller critical angle, most rays inside a diamond are totally reflected again and again and escape only through a few faces in bright beams. The cut of the diamond is chosen to make this happen as often as possible.",
      "fig": "<svg viewBox=\"0 0 300 165\"><polygon points=\"115,30 185,30 240,50 150,127.5 60,50\" class=\"fn\"/><polygon points=\"115,30 185,30 240,50 150,127.5 60,50\" class=\"k\"/><line x1=\"60\" y1=\"50\" x2=\"240\" y2=\"50\" class=\"k1\"/><polyline points=\"172,6 172,108.6 118.8,100.6 99,35.8 93.2,10.5\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"182\" y=\"112.6\" text-anchor=\"start\" class=\"to\">41°</text><text x=\"108.8\" y=\"106.6\" text-anchor=\"end\" class=\"to\">58°</text><text x=\"150\" y=\"158\" text-anchor=\"middle\" class=\"ts\">angles of incidence at the back faces</text><text x=\"294\" y=\"140\" text-anchor=\"end\" class=\"tn\">n = 2.42</text></svg>",
      "cap": "A ray that enters the top meets the back faces at these angles"
    },
    {
      "type": "predict",
      "q": "The lower half of a convex lens is covered with black paper, and the lens is used to form an image of a candle on a screen. Predict what you see on the screen.",
      "hint": "Pick any point on the candle flame. How many rays from that point does the lens use to make its image point? Do you need all of them?",
      "answer": "The full image of the candle still forms, in the same place and at the same size. Every point of the object sends rays to every part of the lens, and the uncovered half alone brings them together at the same image point. Only half as much light now reaches the image, so it is dimmer. Covering part of a lens changes the brightness, not the shape of the image.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"10\" y1=\"92\" x2=\"280\" y2=\"92\" class=\"m\"/><rect x=\"40\" y=\"60\" width=\"12\" height=\"32\" class=\"fs\"/><rect x=\"40\" y=\"60\" width=\"12\" height=\"32\" class=\"k1\"/><ellipse cx=\"46\" cy=\"50\" rx=\"6\" ry=\"10\" class=\"dot\"/><text x=\"46\" y=\"112\" text-anchor=\"middle\" class=\"ts\">candle</text><path d=\"M150 40 C162 66 162 118 150 144 C138 118 138 66 150 40 Z\" class=\"fn\"/><path d=\"M150 40 C162 66 162 118 150 144 C138 118 138 66 150 40 Z\" class=\"k1\"/><rect x=\"140\" y=\"92\" width=\"20\" height=\"54\" class=\"ink\"/><text x=\"168\" y=\"140\" text-anchor=\"start\" class=\"tn\">covered</text><line x1=\"262\" y1=\"30\" x2=\"262\" y2=\"150\" class=\"k w3\"/><text x=\"262\" y=\"22\" text-anchor=\"middle\" class=\"ts\">screen</text><text x=\"240\" y=\"70\" text-anchor=\"middle\" class=\"to\">?</text></svg>",
      "cap": "The lower half of the lens is covered. What reaches the screen?"
    },
    {
      "type": "whatif",
      "q": "A convex glass lens ($n = 1.5$) has a focal length of 20 cm in air. What happens to its focal length if it is placed (a) in water ($n = 1.33$), and (b) in a clear liquid with $n = 1.6$?",
      "hint": "The lens bends light only because its refractive index differs from that of its surroundings. In the lens maker's formula replace $(n - 1)$ with $(n_{lens}/n_{liquid} - 1)$. The radii do not change, so compare the two factors.",
      "answer": "(a) In air the factor is $1.5 - 1 = 0.5$. In water it is $1.5/1.33 - 1 \\approx 0.128$, about four times smaller, so $f$ becomes about 4 times longer: $f \\approx 20 \\times 0.5/0.128 \\approx 78$ cm. The lens is still converging, but weaker. (b) In the liquid the factor is $1.5/1.6 - 1 = -0.0625$, which is negative, so $f = 20 \\times 0.5/(-0.0625) = -160$ cm. The same convex lens now diverges light, because it is less dense optically than its surroundings.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M50 30 V140 H240 V30\" class=\"k\"/><rect x=\"51\" y=\"58\" width=\"188\" height=\"81\" class=\"fn\"/><path d=\"M145 66 C163 82 163 116 145 132 C127 116 127 82 145 66 Z\" class=\"fw\"/><path d=\"M145 66 C163 82 163 116 145 132 C127 116 127 82 145 66 Z\" class=\"k\"/><text x=\"145\" y=\"52\" text-anchor=\"middle\" class=\"ts\">liquid surface</text><text x=\"180\" y=\"96\" text-anchor=\"start\" class=\"tn\">lens</text><text x=\"180\" y=\"112\" text-anchor=\"start\" class=\"tn\">n = 1.5</text><text x=\"60\" y=\"156\" text-anchor=\"start\" class=\"to\">(a) water 1.33   (b) liquid 1.6</text><text x=\"10\" y=\"18\" text-anchor=\"start\" class=\"tn\">in air: f = 20 cm</text></svg>",
      "cap": "Same lens, three surroundings: air, water, a denser liquid"
    },
    {
      "type": "flaw",
      "q": "A student solves: \"Concave mirror, $f = +15$ cm, object at 10 cm, so $u = -10$ cm. $\\dfrac{1}{v} = \\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{1}{6}$, so $v = +6$ cm: a real image.\" Find the mistake and give the correct image.",
      "hint": "With the New Cartesian convention, on which side of a concave mirror is its focus? What sign does that give $f$? Then ask: where is the object compared with $F$?",
      "answer": "The focus of a concave mirror lies in front of it, against the positive direction, so $f = -15$ cm, not $+15$ cm. Then $\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u} = -\\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{1}{30}$, so $v = +30$ cm: the image is 30 cm behind the mirror, so it is virtual. $m = -v/u = -30/(-10) = +3$: erect and three times the size. This fits the rule that an object between $P$ and $F$ of a concave mirror gives a virtual, erect, magnified image.",
      "fig": "<svg viewBox=\"0 0 290 155\"><line x1=\"10\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"m\"/><polyline points=\"259.1,141.6 261.2,135.6 263,129.6 264.7,123.5 266.1,117.4 267.3,111.3 268.2,105.1 269,98.8 269.6,92.6 269.9,86.3 270,80 269.9,73.7 269.6,67.4 269,61.2 268.2,54.9 267.3,48.7 266.1,42.6 264.7,36.5 263,30.4 261.2,24.4 259.1,18.4\" class=\"k w3\"/><line x1=\"90\" y1=\"76\" x2=\"90\" y2=\"84\" class=\"k1\"/><text x=\"90\" y=\"97\" text-anchor=\"middle\" class=\"ts\">C</text><line x1=\"180\" y1=\"76\" x2=\"180\" y2=\"84\" class=\"k1\"/><text x=\"180\" y=\"97\" text-anchor=\"middle\" class=\"ts\">F</text><text x=\"282\" y=\"76\" text-anchor=\"end\" class=\"tn\">P</text><line x1=\"210\" y1=\"80\" x2=\"210\" y2=\"56\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"210\" y=\"48\" text-anchor=\"middle\" class=\"tn\">O</text><path d=\"M180 104 H268 M180 99v10 M268 99v10\" class=\"m\"/><text x=\"224\" y=\"120\" text-anchor=\"middle\" class=\"ts\">15 cm</text><path d=\"M210 130 H262 M210 125v10 M262 125v10\" class=\"m\"/><text x=\"236\" y=\"146\" text-anchor=\"middle\" class=\"ts\">10 cm</text><line x1=\"40\" y1=\"20\" x2=\"130\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"136\" y=\"24\" text-anchor=\"start\" class=\"ts\">light, + direction</text></svg>",
      "cap": "Object 10 cm in front of a concave mirror whose focus is 15 cm in front"
    },
    {
      "type": "compare",
      "q": "Compare a compound microscope and an astronomical telescope. What is the same about them, and what is different about their objectives?",
      "hint": "Both have an objective and an eyepiece. Think about where the object is in each case (very close, or very far), and what focal length the objective needs to do its job.",
      "answer": "Same: in both, the objective forms a real, inverted image and the eyepiece acts as a magnifying glass on that image; in normal adjustment the final image is at infinity. Different: a microscope views a tiny object placed just beyond the focus of an objective of very small focal length, so the objective itself magnifies a lot. A telescope views a very distant object, and its objective has a large focal length and a large aperture, so it makes a bigger image and collects more light. That is why $m = f_o/f_e$ for a telescope (large $f_o$, small $f_e$), while for a microscope both focal lengths are small."
    },
    {
      "type": "real",
      "q": "Car side mirrors are convex and often carry the warning \"Objects in the mirror are closer than they appear\". Why convex, and why the warning?",
      "hint": "What kind of image does a convex mirror always form? Think about how much of the road you can see, and how big a car looks in the image.",
      "answer": "A convex mirror always gives a virtual, erect, diminished image for every object position, so a small mirror shows a wide view of the road behind and the image is never upside down. Because the image is smaller than the car would look in a plane mirror, the brain judges the car to be farther away than it really is. Hence the warning."
    },
    {
      "type": "predict",
      "q": "A ray falls normally on one face of an equilateral glass prism ($n = 1.5$). Predict whether it comes out of the second face.",
      "hint": "At normal incidence, $r_1 = 0$. Use $r_1 + r_2 = A$ to find the angle at which the ray meets the second face, and compare it with the critical angle of glass.",
      "answer": "At the first face the ray goes straight in, so $r_1 = 0$ and $r_2 = A - r_1 = 60^\\circ$. The critical angle of glass is $\\sin^{-1}(1/1.5) \\approx 41.8^\\circ$. Since $60^\\circ \\gt 41.8^\\circ$, the ray is totally reflected at the second face and does not come out there. The reflected ray meets the third face along its normal and leaves through it without bending.",
      "fig": "<svg viewBox=\"0 0 290 192\"><polygon points=\"150,22 68,164 232,164\" class=\"fn\"/><polygon points=\"150,22 68,164 232,164\" class=\"k\"/><line x1=\"54.9\" y1=\"46.7\" x2=\"115.6\" y2=\"81.7\" class=\"a\"/><line x1=\"115.6\" y1=\"81.7\" x2=\"218.9\" y2=\"141.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"184.2\" y1=\"161.3\" x2=\"253.5\" y2=\"121.3\" class=\"m d\"/><text x=\"194.9\" y=\"146.3\" text-anchor=\"end\" class=\"to\">60°</text><text x=\"248.9\" y=\"133.3\" text-anchor=\"start\" class=\"to\">?</text><text x=\"150\" y=\"184\" text-anchor=\"middle\" class=\"ts\">n = 1.5, all angles 60°</text><text x=\"46\" y=\"40\" text-anchor=\"start\" class=\"ts\">normal incidence</text></svg>",
      "cap": "The ray goes straight in, then meets the second face at 60°"
    },
    {
      "type": "why",
      "q": "An air bubble inside a glass block can be shaped exactly like a biconvex lens, yet it spreads light out like a concave lens. Why?",
      "hint": "A lens bends light because of a difference in refractive index. In the lens maker's formula, what is the \"lens\" here and what is the \"surrounding medium\"?",
      "answer": "Here the lens is air ($n = 1$) and the surroundings are glass ($n = 1.5$). The lens maker's factor is $n_{lens}/n_{medium} - 1 = 1/1.5 - 1 \\approx -0.33$, which is negative, so the focal length is negative and the bubble diverges light. A convex shape converges light only when the lens is optically denser than what surrounds it.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"20\" y=\"20\" width=\"250\" height=\"110\" class=\"fs\"/><rect x=\"20\" y=\"20\" width=\"250\" height=\"110\" class=\"k1\"/><path d=\"M160 35 C185 55 185 95 160 115 C135 95 135 55 160 35 Z\" class=\"fw\"/><path d=\"M160 35 C185 55 185 95 160 115 C135 95 135 55 160 35 Z\" class=\"k\"/><line x1=\"30\" y1=\"55\" x2=\"138\" y2=\"55\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"30\" y1=\"75\" x2=\"136\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"30\" y1=\"95\" x2=\"136\" y2=\"95\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"220\" y=\"80\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"160\" y=\"146\" text-anchor=\"middle\" class=\"tn\">air bubble, n = 1</text><text x=\"70\" y=\"120\" text-anchor=\"middle\" class=\"ts\">glass n = 1.5</text></svg>",
      "cap": "A lens-shaped air bubble inside glass: parallel light arrives"
    }
  ],
  "worked": [
    {
      "title": "Two lenses apart: an image that sits on the object",
      "level": "JEE Main · Board HOTS",
      "q": "An object is placed 30 cm to the left of a convex lens of focal length 20 cm. A concave lens of focal length 20 cm is placed 30 cm to the right of the convex lens. Find the position, nature and magnification of the final image.",
      "hard": "The light heading for the first image is caught by the second lens before it gets there. Many students then use the wrong sign for the second object distance.",
      "steps": [
        {
          "move": "Read",
          "think": "Two lenses, not in contact, so I cannot just add powers. I must go lens by lens. Convex: $f_1 = +20$ cm. Concave: $f_2 = -20$ cm.",
          "write": "$u_1 = -30$ cm, $f_1 = +20$ cm; $f_2 = -20$ cm, lenses 30 cm apart."
        },
        {
          "move": "Do",
          "think": "First lens alone. The object is between $F$ and $2F$, so I expect a real image beyond $2F$.",
          "write": "$\\dfrac{1}{v_1} = \\dfrac{1}{f_1} + \\dfrac{1}{u_1} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{1}{60}$, so $v_1 = +60$ cm, $m_1 = \\dfrac{v_1}{u_1} = -2$"
        },
        {
          "move": "Picture",
          "think": "That image would be 60 cm right of lens 1, but lens 2 is only 30 cm away. So the rays are still converging when they reach lens 2, aiming at a point 30 cm beyond it. That point is a virtual object for lens 2, on the outgoing side, so its distance is positive. I reject $u_2 = -30$: that would mean a real object on the left.",
          "write": "Object for lens 2: $u_2 = +30$ cm (virtual object).",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"6\" y1=\"112\" x2=\"294\" y2=\"112\" class=\"m\"/><path d=\"M95 70 C107 91 107 133 95 154 C83 133 83 91 95 70 Z\" class=\"fn\"/><path d=\"M95 70 C107 91 107 133 95 154 C83 133 83 91 95 70 Z\" class=\"k1\"/><path d=\"M165 70 L181 70 C174 91 174 133 181 154 L165 154 C172 133 172 91 165 70 Z\" class=\"fn\"/><path d=\"M165 70 L181 70 C174 91 174 133 181 154 L165 154 C172 133 172 91 165 70 Z\" class=\"k1\"/><line x1=\"17\" y1=\"112\" x2=\"17\" y2=\"98\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"17\" y=\"130\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"95\" y=\"62\" text-anchor=\"middle\" class=\"tn\">L₁</text><text x=\"173\" y=\"62\" text-anchor=\"middle\" class=\"tn\">L₂</text><polyline points=\"17,98 95,98 173,119\" class=\"a\"/><polyline points=\"17,98 173,126\" class=\"a\"/><line x1=\"173\" y1=\"119\" x2=\"251\" y2=\"140\" class=\"a d\"/><line x1=\"173\" y1=\"126\" x2=\"251\" y2=\"140\" class=\"a d\"/><line x1=\"251\" y1=\"112\" x2=\"251\" y2=\"139\" class=\"m d\" marker-end=\"url(#am)\"/><text x=\"251\" y=\"156\" text-anchor=\"middle\" class=\"to\">I₁</text><path d=\"M173 30 H251 M251 25v10\" class=\"g\"/><text x=\"212\" y=\"20\" text-anchor=\"middle\" class=\"tg\">u₂ = +30 cm</text></svg>",
          "cap": "L1 alone would form its image 60 cm away, but L2 catches the light first: that image is a virtual object for L2"
        },
        {
          "move": "Do",
          "think": "Now the lens formula for lens 2, distances from lens 2.",
          "write": "$\\dfrac{1}{v_2} = \\dfrac{1}{f_2} + \\dfrac{1}{u_2} = -\\dfrac{1}{20} + \\dfrac{1}{30} = -\\dfrac{1}{60}$, so $v_2 = -60$ cm, $m_2 = \\dfrac{v_2}{u_2} = \\dfrac{-60}{30} = -2$"
        },
        {
          "move": "Reason",
          "think": "The image is 60 cm to the left of lens 2. Lens 2 is 30 cm right of lens 1, so the image is 30 cm left of lens 1, exactly where the object is. Total magnification is the product.",
          "write": "$m = m_1 m_2 = (-2)(-2) = +4$",
          "fig": "<svg viewBox=\"0 0 300 192\"><line x1=\"6\" y1=\"112\" x2=\"294\" y2=\"112\" class=\"m\"/><path d=\"M95 70 C107 91 107 133 95 154 C83 133 83 91 95 70 Z\" class=\"fn\"/><path d=\"M95 70 C107 91 107 133 95 154 C83 133 83 91 95 70 Z\" class=\"k1\"/><path d=\"M165 70 L181 70 C174 91 174 133 181 154 L165 154 C172 133 172 91 165 70 Z\" class=\"fn\"/><path d=\"M165 70 L181 70 C174 91 174 133 181 154 L165 154 C172 133 172 91 165 70 Z\" class=\"k1\"/><line x1=\"17\" y1=\"112\" x2=\"17\" y2=\"98\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"17\" y=\"130\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"95\" y=\"62\" text-anchor=\"middle\" class=\"tn\">L₁</text><text x=\"173\" y=\"62\" text-anchor=\"middle\" class=\"tn\">L₂</text><polyline points=\"17,98 95,98 173,119 292,167.1\" class=\"a\"/><polyline points=\"17,98 173,126 270,169.5\" class=\"a\"/><line x1=\"173\" y1=\"119\" x2=\"17\" y2=\"56\" class=\"g d\"/><line x1=\"173\" y1=\"126\" x2=\"17\" y2=\"56\" class=\"g d\"/><line x1=\"17\" y1=\"112\" x2=\"17\" y2=\"57\" class=\"g d\" marker-end=\"url(#ag)\"/><text x=\"8\" y=\"186\" text-anchor=\"start\" class=\"tg\">final image: m = +4, virtual, erect</text></svg>",
          "cap": "After L2 the rays spread out as if from a point 60 cm to its left: the object's own place, 4 times taller and upright"
        },
        {
          "move": "Check",
          "think": "Image on the incoming side of lens 2 means virtual. $m$ positive means erect, which fits: two inversions undo each other. A concave lens spreading converging light so it seems to come from farther back also makes sense.",
          "write": "Final image: virtual, erect, 4 times the size, at the object's own position ✓"
        }
      ],
      "answer": "The final image is virtual, erect and magnified 4 times ($m = +4$). It forms 60 cm to the left of the concave lens, which is 30 cm to the left of the convex lens, at the same place as the object.",
      "carry": "In a chain of lenses, place each image on the axis first. If the next lens catches the light before that image forms, the image is a virtual object and its $u$ is positive.",
      "fig": "<svg viewBox=\"0 0 300 185\"><line x1=\"6\" y1=\"112\" x2=\"294\" y2=\"112\" class=\"m\"/><path d=\"M95 70 C107 91 107 133 95 154 C83 133 83 91 95 70 Z\" class=\"fn\"/><path d=\"M95 70 C107 91 107 133 95 154 C83 133 83 91 95 70 Z\" class=\"k1\"/><path d=\"M165 70 L181 70 C174 91 174 133 181 154 L165 154 C172 133 172 91 165 70 Z\" class=\"fn\"/><path d=\"M165 70 L181 70 C174 91 174 133 181 154 L165 154 C172 133 172 91 165 70 Z\" class=\"k1\"/><line x1=\"17\" y1=\"112\" x2=\"17\" y2=\"98\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"17\" y=\"130\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"95\" y=\"62\" text-anchor=\"middle\" class=\"tn\">L₁</text><text x=\"173\" y=\"62\" text-anchor=\"middle\" class=\"tn\">L₂</text><line x1=\"147\" y1=\"108\" x2=\"147\" y2=\"116\" class=\"k1\"/><text x=\"147\" y=\"129\" text-anchor=\"middle\" class=\"ts\">F₁</text><path d=\"M17 162 H95 M17 157v10 M95 157v10\" class=\"m\"/><text x=\"56\" y=\"178\" text-anchor=\"middle\" class=\"ts\">30 cm</text><path d=\"M95 162 H173 M173 157v10\" class=\"m\"/><text x=\"134\" y=\"178\" text-anchor=\"middle\" class=\"ts\">30 cm</text><text x=\"223\" y=\"40\" text-anchor=\"middle\" class=\"to\">final image?</text></svg>",
      "cap": "Convex lens f = +20 cm, then a concave lens f = −20 cm, 30 cm apart"
    },
    {
      "title": "Lens maker's formula from two surfaces",
      "level": "Board 5 marks (derivation)",
      "q": "A thin lens of refractive index $n_2$ is placed in a medium of refractive index $n_1$. Its surfaces have radii of curvature $R_1$ and $R_2$. Starting from refraction at a single spherical surface, derive the lens maker's formula.",
      "hard": "There are two surfaces, two sets of refractive indices and an intermediate image that never forms. Students lose the thread of which $n$ goes where.",
      "steps": [
        {
          "move": "Recall",
          "think": "For one spherical surface, with light going from index $n_1$ into $n_2$: image side term first, object side term second.",
          "write": "$\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$"
        },
        {
          "move": "Picture",
          "think": "Light from an object $O$ meets surface 1 (radius $R_1$) and would form an image $I_1$ inside glass. Before that happens it meets surface 2 (radius $R_2$) and comes out into the medium again. The lens is thin, so I measure everything from the same optical centre.",
          "write": "Surface 1: medium to glass. $I_1$ is the object for surface 2. Surface 2: glass to medium.",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"8\" y1=\"80\" x2=\"292\" y2=\"80\" class=\"m\"/><path d=\"M146 36 C136 56 136 104 146 124 H154 C164 104 164 56 154 36 Z\" class=\"fn\"/><path d=\"M146 36 C136 56 136 104 146 124 M154 36 C164 56 164 104 154 124 M146 36 H154 M146 124 H154\" class=\"k\"/><polyline points=\"30,80 142,46 158,50.3\" class=\"a\"/><polyline points=\"30,80 142,114 158,109.7\" class=\"a\"/><line x1=\"158\" y1=\"50.3\" x2=\"180\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"158\" y1=\"109.7\" x2=\"180\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"158\" y1=\"50.3\" x2=\"270\" y2=\"80\" class=\"a d\"/><line x1=\"158\" y1=\"109.7\" x2=\"270\" y2=\"80\" class=\"a d\"/><circle cx=\"30\" cy=\"80\" r=\"3.5\" class=\"ink\"/><text x=\"30\" y=\"100\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"180\" cy=\"80\" r=\"3.5\" class=\"ink\"/><text x=\"180\" y=\"100\" text-anchor=\"middle\" class=\"tg\">I</text><text x=\"270\" y=\"100\" text-anchor=\"middle\" class=\"to\">I₁</text><text x=\"296\" y=\"62\" text-anchor=\"end\" class=\"ts\">never forms</text></svg>",
          "cap": "Surface 1 alone would send the light to I1. Surface 2 bends it again, to I."
        },
        {
          "move": "Do",
          "think": "Surface 1: from $n_1$ into $n_2$, object at $u$, image at $v_1$.",
          "write": "$\\dfrac{n_2}{v_1} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R_1}$ ...(1)"
        },
        {
          "move": "Do",
          "think": "Surface 2: now the light goes from $n_2$ back into $n_1$, its object is at $v_1$, the final image at $v$. Swap the roles of the indices.",
          "write": "$\\dfrac{n_1}{v} - \\dfrac{n_2}{v_1} = \\dfrac{n_1 - n_2}{R_2}$ ...(2)"
        },
        {
          "move": "Idea",
          "think": "If I add (1) and (2), the $n_2/v_1$ terms cancel. That removes the intermediate image I never needed.",
          "write": "$n_1\\left(\\dfrac{1}{v} - \\dfrac{1}{u}\\right) = (n_2 - n_1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$"
        },
        {
          "move": "Reason",
          "think": "An object at infinity gives an image at the focus: $u = -\\infty$, $v = f$. Divide by $n_1$ and write $n_{21} = n_2/n_1$.",
          "write": "$\\dfrac{1}{f} = (n_{21} - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$, and then $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$"
        },
        {
          "move": "Check",
          "think": "Test it on a biconvex glass lens in air with both radii 20 cm: the first surface bulges towards the light, so $R_1 = +20$ cm, and the second has $R_2 = -20$ cm. I expect a converging lens.",
          "write": "$\\dfrac{1}{f} = 0.5 \\times \\left(\\dfrac{1}{20} + \\dfrac{1}{20}\\right) = \\dfrac{1}{20}$, $f = +20$ cm ✓",
          "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"8\" y1=\"78\" x2=\"292\" y2=\"78\" class=\"m\"/><polyline points=\"150,38 147.4,42 145.2,46 143.3,50 141.7,54 140.4,58 139.3,62 138.5,66 137.9,70 137.6,74 137.4,78 137.6,82 137.9,86 138.5,90 139.3,94 140.4,98 141.7,102 143.3,106 145.2,110 147.4,114 150,118\" class=\"k\"/><polyline points=\"150,38 152.6,42 154.8,46 156.7,50 158.3,54 159.6,58 160.7,62 161.5,66 162.1,70 162.4,74 162.6,78 162.4,82 162.1,86 161.5,90 160.7,94 159.6,98 158.3,102 156.7,106 154.8,110 152.6,114 150,118\" class=\"k\"/><circle cx=\"207.4\" cy=\"78\" r=\"3\" class=\"ink\"/><circle cx=\"92.6\" cy=\"78\" r=\"3\" class=\"ink\"/><text x=\"207.4\" y=\"96\" text-anchor=\"middle\" class=\"tn\">C₁</text><text x=\"92.6\" y=\"96\" text-anchor=\"middle\" class=\"tn\">C₂</text><line x1=\"137.4\" y1=\"122\" x2=\"207.4\" y2=\"122\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"137.4\" y=\"140\" text-anchor=\"start\" class=\"tg\">R₁ = +20 cm</text><line x1=\"162.6\" y1=\"26\" x2=\"92.6\" y2=\"26\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"107.6\" y=\"16\" text-anchor=\"middle\" class=\"to\">R₂ = −20 cm</text><line x1=\"222\" y1=\"50\" x2=\"286\" y2=\"50\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"254\" y=\"44\" text-anchor=\"middle\" class=\"ts\">light</text><text x=\"294\" y=\"154\" text-anchor=\"end\" class=\"tn\">f = +20 cm</text></svg>",
          "cap": "Biconvex, both radii 20 cm: the first centre lies along the light (+), the second against it (−)"
        }
      ],
      "answer": "$\\dfrac{1}{f} = \\left(\\dfrac{n_2}{n_1} - 1\\right)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$, which for a lens in air ($n_1 = 1$, $n_2 = n$) becomes $\\dfrac{1}{f} = (n - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$. Together with it, the thin lens formula $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$.",
      "carry": "For any system of surfaces, write one equation per surface with the previous image as the new object, then add them so the intermediate images cancel.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"8\" y1=\"80\" x2=\"292\" y2=\"80\" class=\"m\"/><path d=\"M140 30 C128 50 128 110 140 130 H160 C172 110 172 50 160 30 Z\" class=\"fn\"/><path d=\"M140 30 C128 50 128 110 140 130 M160 30 C172 50 172 110 160 130 M140 30 H160 M140 130 H160\" class=\"k\"/><text x=\"62\" y=\"50\" text-anchor=\"middle\" class=\"tn\">n₁</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"to\">n₂</text><text x=\"240\" y=\"50\" text-anchor=\"middle\" class=\"tn\">n₁</text><text x=\"116\" y=\"112\" text-anchor=\"end\" class=\"tn\">R₁</text><text x=\"184\" y=\"112\" text-anchor=\"start\" class=\"tn\">R₂</text><circle cx=\"30\" cy=\"80\" r=\"3.5\" class=\"ink\"/><text x=\"30\" y=\"100\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">surface 1, then surface 2</text></svg>",
      "cap": "Thin lens of index n₂ in a medium n₁, surfaces of radii R₁ and R₂"
    },
    {
      "title": "Compound microscope: start from the eye and work back",
      "level": "Board 3 marks (NCERT exercise)",
      "q": "A compound microscope has an objective of focal length 2.0 cm and an eyepiece of focal length 6.25 cm, placed 15 cm apart. Where should the object be placed so that the final image forms at the least distance of distinct vision (25 cm)? Find the magnifying power.",
      "hard": "The question gives the end of the light's journey (the final image), not the start. Going forwards from the object needs an unknown, so most students get stuck.",
      "steps": [
        {
          "move": "Read",
          "think": "I know the final image position, both focal lengths and the separation. The unknown is the object position. So I should start at the eyepiece and work backwards.",
          "write": "$f_o = 2.0$ cm, $f_e = 6.25$ cm, separation 15 cm, final image at $v_e = -25$ cm."
        },
        {
          "move": "Do",
          "think": "Eyepiece: it is a magnifying glass, so its object (the first image) must be inside its focal length. Solve the lens formula for $u_e$.",
          "write": "$\\dfrac{1}{u_e} = \\dfrac{1}{v_e} - \\dfrac{1}{f_e} = -\\dfrac{1}{25} - \\dfrac{1}{6.25} = -\\dfrac{5}{25}$, so $u_e = -5$ cm",
          "fig": "<svg viewBox=\"0 0 300 158\"><line x1=\"6\" y1=\"56\" x2=\"294\" y2=\"56\" class=\"m\"/><path d=\"M110 26 C122 41 122 71 110 86 C98 71 98 41 110 26 Z\" class=\"fn\"/><path d=\"M110 26 C122 41 122 71 110 86 C98 71 98 41 110 26 Z\" class=\"k1\"/><path d=\"M245 20 C257 38 257 74 245 92 C233 74 233 38 245 20 Z\" class=\"fn\"/><path d=\"M245 20 C257 38 257 74 245 92 C233 74 233 38 245 20 Z\" class=\"k1\"/><line x1=\"200\" y1=\"56\" x2=\"200\" y2=\"71\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"208\" y=\"46\" text-anchor=\"end\" class=\"tn\">first image</text><polyline points=\"200,72 245,72 296,57.5\" class=\"a\"/><polyline points=\"200,72 245,56 296,37.9\" class=\"a\"/><line x1=\"245\" y1=\"72\" x2=\"20\" y2=\"136\" class=\"g d\"/><line x1=\"245\" y1=\"56\" x2=\"20\" y2=\"136\" class=\"g d\"/><line x1=\"20\" y1=\"56\" x2=\"20\" y2=\"135\" class=\"g d\" marker-end=\"url(#ag)\"/><text x=\"28\" y=\"150\" text-anchor=\"start\" class=\"tg\">final image, 25 cm in front</text><path d=\"M200 104 H245 M200 99v10 M245 99v10\" class=\"m\"/><text x=\"222.5\" y=\"120\" text-anchor=\"middle\" class=\"tn\">5 cm</text></svg>",
          "cap": "Eyepiece first: the first image must sit 5 cm in front of it, inside its focal length"
        },
        {
          "move": "Reason",
          "think": "The first image is 5 cm in front of the eyepiece. The lenses are 15 cm apart, so that image is 10 cm beyond the objective.",
          "write": "$v_o = 15 - 5 = 10$ cm"
        },
        {
          "move": "Do",
          "think": "Objective: find where the object must be to put its image at 10 cm.",
          "write": "$\\dfrac{1}{u_o} = \\dfrac{1}{v_o} - \\dfrac{1}{f_o} = \\dfrac{1}{10} - \\dfrac{1}{2} = -\\dfrac{2}{5}$, so $u_o = -2.5$ cm",
          "fig": "<svg viewBox=\"0 0 300 142\"><line x1=\"6\" y1=\"56\" x2=\"294\" y2=\"56\" class=\"m\"/><path d=\"M110 26 C122 41 122 71 110 86 C98 71 98 41 110 26 Z\" class=\"fn\"/><path d=\"M110 26 C122 41 122 71 110 86 C98 71 98 41 110 26 Z\" class=\"k1\"/><path d=\"M245 20 C257 38 257 74 245 92 C233 74 233 38 245 20 Z\" class=\"fn\"/><path d=\"M245 20 C257 38 257 74 245 92 C233 74 233 38 245 20 Z\" class=\"k1\"/><line x1=\"87.5\" y1=\"56\" x2=\"87.5\" y2=\"47\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"83.5\" y=\"42\" text-anchor=\"end\" class=\"tn\">object</text><polyline points=\"87.5,48 110,48 200,88\" class=\"a\"/><polyline points=\"87.5,48 200,88\" class=\"a\"/><line x1=\"200\" y1=\"56\" x2=\"200\" y2=\"87\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"200\" y=\"103\" text-anchor=\"middle\" class=\"tg\">first image</text><path d=\"M87.5 118 H110 M87.5 113v10 M110 113v10\" class=\"m\"/><text x=\"83.5\" y=\"134\" text-anchor=\"end\" class=\"tn\">2.5 cm</text><path d=\"M110 118 H200 M200 113v10\" class=\"m\"/><text x=\"161\" y=\"134\" text-anchor=\"middle\" class=\"tn\">10 cm</text></svg>",
          "cap": "Then the objective: an image 10 cm away needs the object 2.5 cm in front (heights not to scale)"
        },
        {
          "move": "Do",
          "think": "Magnifying power: objective magnification times the eyepiece magnification for an image at the near point.",
          "write": "$|m_o| = \\dfrac{v_o}{|u_o|} = \\dfrac{10}{2.5} = 4$, $m_e = 1 + \\dfrac{D}{f_e} = 1 + \\dfrac{25}{6.25} = 5$, $|M| = 4 \\times 5 = 20$"
        },
        {
          "move": "Check",
          "think": "The object at 2.5 cm is just beyond $f_o = 2$ cm, as it should be for a microscope. The eyepiece factor checks another way: $v_e/u_e = -25/(-5) = 5$. The final image is inverted, since only the objective inverts.",
          "write": "Object 2.5 cm in front of the objective; $M = 20$ (final image inverted) ✓"
        }
      ],
      "answer": "The object should be 2.5 cm in front of the objective. The magnifying power is 20 (the final image is inverted).",
      "carry": "When a question fixes where the final image is, start from the end of the optical system and work backwards to the object.",
      "fig": "<svg viewBox=\"0 0 300 135\"><line x1=\"6\" y1=\"56\" x2=\"294\" y2=\"56\" class=\"m\"/><path d=\"M110 26 C122 41 122 71 110 86 C98 71 98 41 110 26 Z\" class=\"fn\"/><path d=\"M110 26 C122 41 122 71 110 86 C98 71 98 41 110 26 Z\" class=\"k1\"/><path d=\"M245 20 C257 38 257 74 245 92 C233 74 233 38 245 20 Z\" class=\"fn\"/><path d=\"M245 20 C257 38 257 74 245 92 C233 74 233 38 245 20 Z\" class=\"k1\"/><text x=\"110\" y=\"18\" text-anchor=\"middle\" class=\"tn\">objective</text><text x=\"245\" y=\"14\" text-anchor=\"middle\" class=\"tn\">eyepiece</text><path d=\"M110 108 H245 M110 103v10 M245 103v10\" class=\"m\"/><text x=\"177.5\" y=\"126\" text-anchor=\"middle\" class=\"ts\">15 cm</text><line x1=\"20\" y1=\"22\" x2=\"20\" y2=\"100\" class=\"g d\"/><text x=\"26\" y=\"122\" text-anchor=\"start\" class=\"tg\">final image here</text><text x=\"102\" y=\"40\" text-anchor=\"end\" class=\"to\">object ?</text></svg>",
      "cap": "Objective f = 2.0 cm, eyepiece f = 6.25 cm, 15 cm apart; final image 25 cm from the eyepiece"
    }
  ],
  "stuck": [
    {
      "move": "Draw two easy rays",
      "how": "Before any formula, draw just two rays: one parallel to the axis, and one through the optical centre or the pole. Their crossing shows roughly where the image is and whether it is real.",
      "eg": "For an object between $F$ and the lens, the two rays spread out after the lens, so the image must be virtual and on the object's side.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"8\" y1=\"112\" x2=\"284\" y2=\"112\" class=\"m\"/><path d=\"M170 57 C182 84.5 182 139.5 170 167 C158 139.5 158 84.5 170 57 Z\" class=\"fn\"/><path d=\"M170 57 C182 84.5 182 139.5 170 167 C158 139.5 158 84.5 170 57 Z\" class=\"k1\"/><line x1=\"134\" y1=\"112\" x2=\"134\" y2=\"92\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"108\" x2=\"110\" y2=\"116\" class=\"k1\"/><text x=\"110\" y=\"129\" text-anchor=\"middle\" class=\"ts\">F</text><line x1=\"230\" y1=\"108\" x2=\"230\" y2=\"116\" class=\"k1\"/><text x=\"230\" y=\"129\" text-anchor=\"middle\" class=\"ts\">F</text><polyline points=\"134,92 170,92 284,130\" class=\"a\" marker-end=\"url(#ao)\"/><polyline points=\"134,92 236,148.7\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"170\" y1=\"92\" x2=\"80\" y2=\"62\" class=\"g d\"/><line x1=\"134\" y1=\"92\" x2=\"80\" y2=\"62\" class=\"g d\"/><line x1=\"80\" y1=\"112\" x2=\"80\" y2=\"63\" class=\"g d\" marker-end=\"url(#ag)\"/><text x=\"80\" y=\"52\" text-anchor=\"middle\" class=\"tg\">virtual image</text></svg>",
      "cap": "Object inside F: the two rays spread out, so the image is virtual, on the object's side"
    },
    {
      "move": "Try an extreme case",
      "how": "Move the object very far away or put it exactly at the focus. A correct formula and a correct answer must behave sensibly there.",
      "eg": "An object at infinity must give $v = f$; an object at $F$ must give an image at infinity, as in a telescope or microscope in normal adjustment.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"8\" y1=\"75\" x2=\"284\" y2=\"75\" class=\"m\"/><path d=\"M110 25 C122 50 122 100 110 125 C98 100 98 50 110 25 Z\" class=\"fn\"/><path d=\"M110 25 C122 50 122 100 110 125 C98 100 98 50 110 25 Z\" class=\"k1\"/><polyline points=\"14,45 110,45 200,75\" class=\"a\"/><polyline points=\"14,60 110,60 200,75\" class=\"a\"/><polyline points=\"14,90 110,90 200,75\" class=\"a\"/><polyline points=\"14,105 110,105 200,75\" class=\"a\"/><circle cx=\"200\" cy=\"75\" r=\"4\" class=\"dot\"/><text x=\"208\" y=\"70\" text-anchor=\"start\" class=\"tg\">F: v = f</text><text x=\"10\" y=\"130\" text-anchor=\"start\" class=\"ts\">from very far away</text></svg>",
      "cap": "An object at infinity sends parallel light: it must meet at F, so v = f"
    },
    {
      "move": "Reverse the light",
      "how": "Light paths are reversible. If light can go from A to B, it can go back from B to A along the same path. This often gives a second answer for free.",
      "eg": "In a prism, the angles $i$ and $e$ can be swapped and the deviation stays the same, which is why minimum deviation needs $i = e$.",
      "fig": "<svg viewBox=\"0 0 300 175\"><polygon points=\"150,24 72,159.1 228,159.1\" class=\"fn\"/><polygon points=\"150,24 72,159.1 228,159.1\" class=\"k\"/><line x1=\"68.7\" y1=\"106.9\" x2=\"111\" y2=\"91.5\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"111\" y1=\"91.5\" x2=\"188.4\" y2=\"90.6\" class=\"a\"/><line x1=\"188.4\" y1=\"90.6\" x2=\"231.4\" y2=\"103.9\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"231.4\" y1=\"89.9\" x2=\"199.2\" y2=\"79.9\" class=\"k1 d\" marker-end=\"url(#ar)\"/><text x=\"64.7\" y=\"111.9\" text-anchor=\"end\" class=\"to\">i = 50°</text><text x=\"235.4\" y=\"108.9\" text-anchor=\"start\" class=\"to\">e ≈ 47°</text><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"tn\">reverse the arrows: 47° in, 50° out</text></svg>",
      "cap": "Run the light backwards: e becomes i and the deviation is the same"
    },
    {
      "move": "Work backwards",
      "how": "If the question tells you where the final image is, start from the last surface and go back towards the object.",
      "eg": "A microscope with the final image at 25 cm: use the eyepiece first to find the first image, then the objective.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"4\" y=\"10\" width=\"66\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"37\" y=\"31\" text-anchor=\"middle\" class=\"tn\">object</text><text x=\"37\" y=\"50\" text-anchor=\"middle\" class=\"ts\">u = ?</text><rect x=\"84\" y=\"10\" width=\"66\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"117\" y=\"31\" text-anchor=\"middle\" class=\"tn\">objective</text><text x=\"117\" y=\"50\" text-anchor=\"middle\" class=\"ts\">step 2</text><rect x=\"164\" y=\"10\" width=\"62\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"195\" y=\"31\" text-anchor=\"middle\" class=\"tn\">eyepiece</text><text x=\"195\" y=\"50\" text-anchor=\"middle\" class=\"ts\">step 1</text><rect x=\"240\" y=\"10\" width=\"56\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"268\" y=\"31\" text-anchor=\"middle\" class=\"tg\">image</text><text x=\"268\" y=\"50\" text-anchor=\"middle\" class=\"ts\">25 cm</text><line x1=\"239\" y1=\"35\" x2=\"228\" y2=\"35\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"163\" y1=\"35\" x2=\"152\" y2=\"35\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"83\" y1=\"35\" x2=\"72\" y2=\"35\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"20\" y1=\"84\" x2=\"280\" y2=\"84\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"ts\">the light goes this way; you solve the other way</text></svg>",
      "cap": "Given the final image? Solve from the eye back to the object"
    },
    {
      "move": "Split into simple surfaces",
      "how": "A complicated system is a row of simple pieces. Solve one piece at a time, using each image as the next object.",
      "eg": "A lens is two refracting surfaces, which is how the lens maker's formula is derived. A glass sphere is also two surfaces.",
      "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"8\" y1=\"75\" x2=\"292\" y2=\"75\" class=\"m\"/><path d=\"M120 30 C106 50 106 100 120 120\" class=\"k\"/><path d=\"M180 30 C194 50 194 100 180 120\" class=\"k\"/><text x=\"112\" y=\"22\" text-anchor=\"middle\" class=\"tn\">surface 1</text><text x=\"188\" y=\"22\" text-anchor=\"middle\" class=\"tn\">surface 2</text><polyline points=\"20,75 110,45 184,58.9 228,75\" class=\"a\"/><line x1=\"184\" y1=\"58.9\" x2=\"270\" y2=\"75\" class=\"a d\"/><circle cx=\"270\" cy=\"75\" r=\"3.5\" class=\"dot\"/><text x=\"270\" y=\"95\" text-anchor=\"middle\" class=\"to\">I₁</text><text x=\"292\" y=\"112\" text-anchor=\"end\" class=\"to\">object for 2</text><circle cx=\"20\" cy=\"75\" r=\"3.5\" class=\"ink\"/><text x=\"20\" y=\"95\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"228\" cy=\"75\" r=\"3.5\" class=\"ink\"/><text x=\"228\" y=\"60\" text-anchor=\"middle\" class=\"tg\">I</text><text x=\"150\" y=\"135\" text-anchor=\"middle\" class=\"ts\">thin lens: measure both from the same centre</text></svg>",
      "cap": "A lens is two surfaces: the first one's image is the second one's object"
    },
    {
      "move": "Use what stays the same",
      "how": "Look for a quantity that does not change along the path. For refraction through flat parallel layers, $n \\sin\\theta$ stays the same at every boundary.",
      "eg": "Light going from air through a glass slab into water: the angle in water depends only on the angle in air and on $n_{water}$, not on the glass.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"10\" y=\"62\" width=\"280\" height=\"50\" class=\"fs\"/><rect x=\"10\" y=\"112\" width=\"280\" height=\"54\" class=\"fn\"/><line x1=\"10\" y1=\"62\" x2=\"290\" y2=\"62\" class=\"k1\"/><line x1=\"10\" y1=\"112\" x2=\"290\" y2=\"112\" class=\"k1\"/><polyline points=\"100,16 154.8,62 184.5,112 222.6,166\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"154.8\" y1=\"36\" x2=\"154.8\" y2=\"88\" class=\"m d\"/><line x1=\"184.5\" y1=\"86\" x2=\"184.5\" y2=\"138\" class=\"m d\"/><text x=\"14\" y=\"40\" text-anchor=\"start\" class=\"tn\">air: 50°</text><text x=\"14\" y=\"92\" text-anchor=\"start\" class=\"tn\">glass 1.5: 30.7°</text><text x=\"14\" y=\"146\" text-anchor=\"start\" class=\"tn\">water 1.33: 35.2°</text><text x=\"286\" y=\"92\" text-anchor=\"end\" class=\"tg\">n sin θ fixed</text></svg>",
      "cap": "n sin θ is the same in every flat layer, so the glass drops out"
    }
  ],
  "checks": [
    "A real object has $u$ negative. A concave mirror and a concave lens have $f$ negative; a convex lens and a convex mirror have $f$ positive.",
    "For a single lens or mirror, $m$ negative means real and inverted, $m$ positive means virtual and erect.",
    "Power $P = 1/f$ needs $f$ in metres: a 25 cm convex lens has $P = +4$ D.",
    "Angles of incidence, reflection, refraction and emergence are measured from the normal, never from the surface."
  ],
  "life": {
    "examples": [
      {
        "title": "Total internal reflection in a fibre",
        "q": "An optical fibre has a glass core of refractive index $1.50$ surrounded by a cladding of refractive index $1.44$. Find the smallest angle of incidence at the core-cladding boundary for which light stays inside the core.",
        "life": "Fibre broadband brings the internet into many homes as flashes of light travelling inside a hair-thin glass core.",
        "solve": "The real thing says: the light follows the fibre along its whole length, even where the cable curves gently, so it must be totally reflected at the boundary again and again. Prove it: total internal reflection needs light going from the denser core towards the rarer cladding at more than the critical angle. $\\sin i_c = \\dfrac{1.44}{1.50} = 0.96$, so $i_c \\approx 73.7^\\circ$. Every ray that meets the boundary at more than $73.7^\\circ$ stays in the core.",
        "cap": "Each bounce meets the boundary at more than the critical angle",
        "fig": "<svg viewBox=\"0 0 300 156\"><rect x=\"10\" y=\"40\" width=\"280\" height=\"22\" class=\"fs\"/><rect x=\"10\" y=\"62\" width=\"280\" height=\"30\" class=\"fn\"/><rect x=\"10\" y=\"92\" width=\"280\" height=\"22\" class=\"fs\"/><line x1=\"10\" y1=\"62\" x2=\"290\" y2=\"62\" class=\"k1\"/><line x1=\"10\" y1=\"92\" x2=\"290\" y2=\"92\" class=\"k1\"/><polyline points=\"10,77 80.6,62 221.7,92 285,78.5\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"80.6\" y1=\"30\" x2=\"80.6\" y2=\"104\" class=\"m d\"/><text x=\"88.6\" y=\"36\" text-anchor=\"start\" class=\"to\">78°</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"ts\">cladding n = 1.44</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tn\">core n = 1.50, between the lines</text><text x=\"150\" y=\"148\" text-anchor=\"middle\" class=\"tg\">i<tspan dy=\"3\" class=\"ts\">c</tspan><tspan dy=\"-3\"> = 73.7°, so 78° is trapped</tspan></text></svg>"
      },
      {
        "title": "The magnifying glass",
        "q": "A convex lens of focal length $10$ cm is used as a magnifying glass, with the image at the near point, $25$ cm from the eye. Where must the object be, and what is the magnification?",
        "life": "A magnifying glass held close to small print, such as the dose printed on a medicine strip, shows the letters upright and enlarged.",
        "solve": "The real thing says: upright and enlarged, so the image is virtual and on the same side as the object, with the object inside the focal length. Prove it: $v = -25$ cm and $f = +10$ cm, so $\\dfrac{1}{u} = \\dfrac{1}{v} - \\dfrac{1}{f} = -\\dfrac{1}{25} - \\dfrac{1}{10} = -\\dfrac{7}{50}$ and $u \\approx -7.1$ cm, inside $F$. Then $m = \\dfrac{v}{u} = \\dfrac{-25}{-7.14} = +3.5$, the same as $1 + \\dfrac{D}{f} = 1 + \\dfrac{25}{10}$.",
        "cap": "Print just inside F gives an upright image 3.5 times bigger, 25 cm away",
        "fig": "<svg viewBox=\"0 0 300 195\"><line x1=\"8\" y1=\"122\" x2=\"292\" y2=\"122\" class=\"m\"/><path d=\"M212 78 C224 100 224 144 212 166 C200 144 200 100 212 78 Z\" class=\"fn\"/><path d=\"M212 78 C224 100 224 144 212 166 C200 144 200 100 212 78 Z\" class=\"k1\"/><line x1=\"186.3\" y1=\"122\" x2=\"186.3\" y2=\"110\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"176\" y1=\"118\" x2=\"176\" y2=\"126\" class=\"k1\"/><text x=\"176\" y=\"139\" text-anchor=\"middle\" class=\"ts\">F</text><line x1=\"248\" y1=\"118\" x2=\"248\" y2=\"126\" class=\"k1\"/><text x=\"248\" y=\"114\" text-anchor=\"middle\" class=\"ts\">F</text><polyline points=\"186.3,110 212,110 290,136\" class=\"a\" marker-end=\"url(#ao)\"/><polyline points=\"186.3,110 290,158.4\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"212\" y1=\"110\" x2=\"122\" y2=\"80\" class=\"g d\"/><line x1=\"186.3\" y1=\"110\" x2=\"122\" y2=\"80\" class=\"g d\"/><line x1=\"122\" y1=\"122\" x2=\"122\" y2=\"81\" class=\"g d\" marker-end=\"url(#ag)\"/><text x=\"116\" y=\"86\" text-anchor=\"end\" class=\"tg\">image 3.5×</text><text x=\"180.3\" y=\"156\" text-anchor=\"middle\" class=\"tn\">print</text><path d=\"M122 172 H212 M122 167v10 M212 167v10\" class=\"m\"/><text x=\"167\" y=\"188\" text-anchor=\"middle\" class=\"ts\">25 cm</text></svg>"
      },
      {
        "title": "Apparent depth",
        "q": "A tank is filled with water to a height of $12.5$ cm. The apparent depth of a needle lying at the bottom, seen from above, is $9.4$ cm. What is the refractive index of water?",
        "life": "A swimming pool, or a bucket of water with a coin at the bottom, looks shallower than it really is when you look down into it.",
        "solve": "The real thing says: the bottom seems raised, so light from it must bend away from the normal as it leaves the water. Prove it: for viewing from almost straight above, $n = \\dfrac{\\text{real depth}}{\\text{apparent depth}} = \\dfrac{12.5}{9.4} \\approx 1.33$. In the same way a pool 2 m deep looks only about $2/1.33 \\approx 1.5$ m deep.",
        "cap": "Light leaving the water bends away from the normal, so the needle seems higher",
        "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"40\" y=\"62\" width=\"150\" height=\"125\" class=\"fn\"/><path d=\"M40 50 V187 H190 V50\" class=\"k\"/><line x1=\"40\" y1=\"62\" x2=\"190\" y2=\"62\" class=\"k1\"/><circle cx=\"100\" cy=\"184\" r=\"3.5\" class=\"ink\"/><line x1=\"100\" y1=\"184\" x2=\"120\" y2=\"62\" class=\"a\"/><line x1=\"120\" y1=\"62\" x2=\"131.2\" y2=\"10\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"120\" y1=\"62\" x2=\"100\" y2=\"155.1\" class=\"g d\"/><circle cx=\"100\" cy=\"155.1\" r=\"3.5\" class=\"dot\"/><line x1=\"120\" y1=\"22\" x2=\"120\" y2=\"102\" class=\"m d\"/><path d=\"M206 62 V187 M201 62h10 M201 187h10\" class=\"k1\"/><text x=\"214\" y=\"137\" text-anchor=\"start\" class=\"tn\">real</text><text x=\"214\" y=\"153\" text-anchor=\"start\" class=\"tn\">12.5 cm</text><path d=\"M284 62 V155.1 M279 62h10 M279 155.1h10\" class=\"g\"/><text x=\"276\" y=\"92\" text-anchor=\"end\" class=\"tg\">looks</text><text x=\"276\" y=\"108\" text-anchor=\"end\" class=\"tg\">9.4 cm</text><text x=\"139.2\" y=\"22\" text-anchor=\"start\" class=\"tn\">eye</text><text x=\"60\" y=\"44\" text-anchor=\"middle\" class=\"ts\">air</text><text x=\"70\" y=\"173\" text-anchor=\"middle\" class=\"tn\">needle</text></svg>"
      }
    ]
  }
};
