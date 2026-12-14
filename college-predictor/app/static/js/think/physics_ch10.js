/* Physics Studio (Class 12), Chapter 10 Wave Optics: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Wavelengths are in vacuum unless a medium is stated. Notation as in the lesson page: slit separation d, slit width a, screen distance D, fringe width beta. */
window.TK = {
  "studio": "physics",
  "id": "ch10",
  "model": {
    "name": "Path difference, phase, pattern",
    "idea": "Almost every question in this chapter asks how waves add up at one point. Find the sources of the waves, work out how much farther one wave travels than the other, turn that into a phase difference, decide bright or dark, and then see how the whole pattern stretches or shrinks when $\\lambda$, $D$, $d$ or $a$ changes.",
    "steps": [
      {
        "k": "Name the sources",
        "ask": "Are the waves coming from two coherent slits, from every point of one slit, or from a wavefront meeting a boundary?",
        "tip": "Two slits: interference, $\\beta = \\lambda D/d$. One slit: diffraction, central maximum $2\\lambda D/a$. A boundary: Huygens' wavelets of radius $vt$."
      },
      {
        "k": "Find the path difference",
        "ask": "How much farther does one wave travel than the other to reach this point?",
        "tip": "In the double slit, at height $y$ on the screen, the path difference is $\\Delta = yd/D$ (small angles, $d \\ll D$)."
      },
      {
        "k": "Turn it into phase",
        "ask": "What fraction of a wavelength is the path difference?",
        "tip": "Phase difference $\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta$. A path difference of $\\lambda$ is $2\\pi$: the waves are back in step."
      },
      {
        "k": "Decide bright or dark",
        "ask": "Do the waves arrive in step or out of step?",
        "tip": "Two in-phase slits: bright for $\\Delta = n\\lambda$, dark for $\\Delta = (n + \\frac{1}{2})\\lambda$. A single slit is the other way round at its first minimum: dark where $a\\sin\\theta = \\lambda$."
      },
      {
        "k": "Scale the pattern",
        "ask": "Which quantity changed, and does the pattern grow or shrink with it?",
        "tip": "Write $\\beta \\propto \\dfrac{\\lambda D}{d}$ and change one factor at a time. In a medium the wavelength becomes $\\lambda/n$."
      },
      {
        "k": "Check the size",
        "ask": "Is my answer a sensible size for visible light?",
        "tip": "With $\\lambda \\approx 500$ nm, $D \\approx 1$ m and $d \\approx 1$ mm, fringes are about half a millimetre apart. Angles must be in radians."
      }
    ],
    "cues": [
      [
        "the fringe width changes when something is altered",
        "$\\beta = \\lambda D/d$: change one factor at a time and keep the others"
      ],
      [
        "the whole apparatus is put in water",
        "the wavelength becomes $\\lambda/n$, so $\\beta$ becomes $\\beta/n$; the frequency does not change"
      ],
      [
        "two wavelengths, where do the bright fringes first coincide",
        "equal positions: $n_1\\lambda_1 = n_2\\lambda_2$ with the smallest whole numbers"
      ],
      [
        "width of the central maximum of a single slit",
        "angular width $2\\lambda/a$, linear width $2\\lambda D/a$, twice the width of the other maxima"
      ],
      [
        "prove the law of refraction using wavefronts",
        "in the same time $\\tau$: $BC = v_1\\tau$ in the first medium and $AE = v_2\\tau$ in the second"
      ],
      [
        "two independent bulbs or two separate torches",
        "not coherent: their phase difference changes at random, so no steady fringes"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><path d=\"M60 20 V73 M60 83 V113 M60 123 V140\" class=\"k w4\"/><line x1=\"270\" y1=\"12\" x2=\"270\" y2=\"140\" class=\"k w3\"/><line x1=\"60\" y1=\"98\" x2=\"270\" y2=\"98\" class=\"m d\"/><line x1=\"60\" y1=\"78\" x2=\"270\" y2=\"34\" class=\"k1\"/><line x1=\"60\" y1=\"118\" x2=\"270\" y2=\"34\" class=\"k1\"/><line x1=\"60\" y1=\"78\" x2=\"73.8\" y2=\"112.5\" class=\"m d\"/><line x1=\"60\" y1=\"118\" x2=\"73.8\" y2=\"112.5\" class=\"a w3\"/><circle cx=\"270\" cy=\"34\" r=\"4\" class=\"dot\"/><text x=\"262\" y=\"28\" text-anchor=\"end\" class=\"tn\">P</text><text x=\"52\" y=\"82\" text-anchor=\"end\" class=\"tn\">S<tspan dy=\"3\" class=\"ts\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"52\" y=\"122\" text-anchor=\"end\" class=\"tn\">S<tspan dy=\"3\" class=\"ts\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"84\" y=\"132\" text-anchor=\"middle\" class=\"to\">Δ</text><path d=\"M276 34 V98 M271 34h10 M271 98h10\" class=\"m\"/><text x=\"286\" y=\"70\" text-anchor=\"start\" class=\"tn\">y</text><text x=\"165\" y=\"112\" text-anchor=\"middle\" class=\"tn\">D</text><text x=\"24\" y=\"102\" text-anchor=\"middle\" class=\"tn\">d</text><text x=\"150\" y=\"158\" text-anchor=\"middle\" class=\"tn\">Δ = yd/D;  φ = 2πΔ/λ</text><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"tg\">bright: Δ = nλ   dark: Δ = (n + ½)λ</text></svg>",
    "cap": "Two coherent sources, one point P: the extra path Δ decides bright or dark"
  },
  "critical": [
    {
      "type": "why",
      "q": "Two identical sodium lamps shine on the same screen. Why do we never see interference fringes, even though the light has the same colour?",
      "hint": "For fringes to stay in one place, what must stay fixed between the two waves? Does each lamp control the phase of the light it sends out?",
      "answer": "Steady fringes need a constant phase difference between the two waves, that is, coherent sources. Light from a lamp is sent out by a huge number of atoms independently, in short bursts, so its phase changes at random many millions of times a second. The phase difference between two separate lamps changes just as randomly, so bright and dark places shift too fast for the eye to follow and average out. We see only uniform brightness, the sum of the two intensities.",
      "fig": "<svg viewBox=\"0 0 280 158\"><circle cx=\"50\" cy=\"45\" r=\"16\" class=\"fo\"/><circle cx=\"50\" cy=\"45\" r=\"16\" class=\"a\"/><circle cx=\"50\" cy=\"105\" r=\"16\" class=\"fo\"/><circle cx=\"50\" cy=\"105\" r=\"16\" class=\"a\"/><text x=\"50\" y=\"74\" text-anchor=\"middle\" class=\"ts\">lamp 1</text><text x=\"50\" y=\"135\" text-anchor=\"middle\" class=\"ts\">lamp 2</text><line x1=\"70\" y1=\"48\" x2=\"228\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"102\" x2=\"228\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"240\" y1=\"15\" x2=\"240\" y2=\"135\" class=\"k w3\"/><text x=\"256\" y=\"80\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"240\" y=\"148\" text-anchor=\"middle\" class=\"ts\">screen</text></svg>",
      "cap": "Two separate lamps of the same colour shine on one screen"
    },
    {
      "type": "predict",
      "q": "In a Young's double slit experiment, one of the two slits is suddenly covered. Predict what happens to the pattern on the screen.",
      "hint": "Interference needs two coherent sources. With one slit, is there anything left for the light to do as it passes through a narrow opening?",
      "answer": "The fine, equally spaced interference fringes disappear, because there is now only one source. The light still passes through one narrow slit, so the screen shows the single slit diffraction pattern: a broad central bright band with fainter bands on either side. Its overall brightness is less, since only one slit lets light through.",
      "fig": "<svg viewBox=\"0 0 280 158\"><path d=\"M90 15 V55 M90 63 V87 M90 95 V135\" class=\"k w4\"/><rect x=\"94\" y=\"84\" width=\"8\" height=\"14\" class=\"ink\"/><line x1=\"20\" y1=\"75\" x2=\"82\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"20\" y1=\"60\" x2=\"82\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"20\" y1=\"90\" x2=\"82\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"112\" y=\"95\" text-anchor=\"start\" class=\"tn\">covered</text><line x1=\"240\" y1=\"15\" x2=\"240\" y2=\"135\" class=\"k w3\"/><text x=\"200\" y=\"60\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"240\" y=\"148\" text-anchor=\"middle\" class=\"ts\">screen</text></svg>",
      "cap": "One of the two slits is covered"
    },
    {
      "type": "whatif",
      "q": "A double slit experiment gives a fringe width of 2.4 mm in air. What if the whole apparatus is placed in water ($n = 4/3$)?",
      "hint": "Which quantity in $\\beta = \\lambda D/d$ is changed by the water? Think about what happens to the speed and the frequency of light when it enters water.",
      "answer": "The frequency of light is fixed by the source, but its speed in water is $c/n$, so its wavelength becomes $\\lambda/n$. $D$ and $d$ do not change, so $\\beta$ becomes $\\beta/n = 2.4 \\div \\dfrac{4}{3} = 1.8$ mm. The fringes come closer together.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"20\" y=\"40\" width=\"250\" height=\"90\" class=\"fn\"/><path d=\"M20 30 V130 H270 V30\" class=\"k\"/><path d=\"M70 48 V76 M70 82 V88 M70 94 V122\" class=\"k w4\"/><line x1=\"240\" y1=\"48\" x2=\"240\" y2=\"122\" class=\"k w3\"/><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tn\">in air: β = 2.4 mm</text><text x=\"145\" y=\"112\" text-anchor=\"middle\" class=\"ts\">water, n = 4/3</text><text x=\"145\" y=\"80\" text-anchor=\"middle\" class=\"to\">β = ?</text><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"ts\">D and d unchanged</text></svg>",
      "cap": "The same slits and screen, now under water"
    },
    {
      "type": "flaw",
      "q": "A student argues: \"At the angle where $a\\sin\\theta = \\lambda$, the waves from the two edges of the single slit differ in path by one whole wavelength, so they arrive in phase. This point must be bright.\" Where is the flaw?",
      "hint": "A single slit is not two sources but a whole row of them. Split the slit into an upper half and a lower half. Pair each point in the upper half with the matching point in the lower half: what is their path difference?",
      "answer": "The edges are only two of the many wavelets. Divide the slit into two halves. Each point in the upper half has a partner exactly $a/2$ below it in the lower half, and their path difference is $\\dfrac{a}{2}\\sin\\theta = \\dfrac{\\lambda}{2}$. Every pair cancels, so the point is dark. This is the first minimum of the single slit pattern, not a maximum.",
      "fig": "<svg viewBox=\"0 0 290 162\"><path d=\"M60 10 V50 M60 110 V150\" class=\"k w4\"/><path d=\"M54 50 h12 M54 110 h12\" class=\"k1\"/><text x=\"46\" y=\"84\" text-anchor=\"end\" class=\"tn\">a</text><line x1=\"60\" y1=\"50\" x2=\"139.5\" y2=\"7.7\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"110\" x2=\"192.4\" y2=\"39.6\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"50\" x2=\"84.9\" y2=\"96.8\" class=\"m d\"/><line x1=\"60\" y1=\"110\" x2=\"84.9\" y2=\"96.8\" class=\"a w3\"/><line x1=\"60\" y1=\"110\" x2=\"230\" y2=\"110\" class=\"m d\"/><text x=\"196\" y=\"100\" text-anchor=\"middle\" class=\"tn\">θ</text><text x=\"96.9\" y=\"120.8\" text-anchor=\"start\" class=\"to\">edge path difference</text><text x=\"96.9\" y=\"136.8\" text-anchor=\"start\" class=\"to\">a sin θ = λ</text><text x=\"180\" y=\"154\" text-anchor=\"middle\" class=\"tn\">bright, as the student says?</text></svg>",
      "cap": "The student looks only at the two edges of the slit"
    },
    {
      "type": "compare",
      "q": "Compare the interference pattern from a double slit with the diffraction pattern from a single slit. Give two differences and one thing that is the same.",
      "hint": "Look at the widths and the brightness of the bands in each pattern. Then ask: how many sources of wavelets are added in each case?",
      "answer": "Differences: (1) In interference all the fringes are equally wide and, for ideal slits, equally bright. In diffraction the central maximum is twice as wide as the others and much brighter, and the others fade quickly. (2) Interference comes from adding the waves from two coherent sources; diffraction comes from adding a continuous family of wavelets from every point of one slit. Same: both are superposition of waves, and both only redistribute the light energy, moving it from dark places to bright ones."
    },
    {
      "type": "real",
      "q": "You can hear a friend talking in the next room through an open door, but you cannot see them. Both sound and light are waves. Why the difference?",
      "hint": "How much a wave bends round an opening depends on how its wavelength compares with the size of the opening. Estimate the wavelength of speech and of visible light.",
      "answer": "Diffraction is strong only when the opening is comparable to the wavelength. Speech has wavelengths of tens of centimetres to a few metres, similar to the width of a door, so sound spreads well round the edges into the room. Visible light has a wavelength of about $5 \\times 10^{-7}$ m, more than a million times smaller than the door, so it hardly spreads at all and travels almost in straight lines. You hear round the corner but see only in straight lines.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M10 70 H130 M180 70 H280 M130 70 V150\" class=\"k w4\"/><text x=\"155\" y=\"62\" text-anchor=\"middle\" class=\"ts\">door, about 1 m</text><circle cx=\"40\" cy=\"30\" r=\"9\" class=\"fo\"/><circle cx=\"40\" cy=\"30\" r=\"9\" class=\"a\"/><text x=\"40\" y=\"56\" text-anchor=\"middle\" class=\"to\">friend</text><circle cx=\"220\" cy=\"120\" r=\"9\" class=\"fn\"/><circle cx=\"220\" cy=\"120\" r=\"9\" class=\"k\"/><text x=\"220\" y=\"146\" text-anchor=\"middle\" class=\"tn\">you</text><text x=\"112\" y=\"22\" text-anchor=\"start\" class=\"tn\">speech: λ ≈ 0.1 to 3 m</text><text x=\"112\" y=\"42\" text-anchor=\"start\" class=\"tn\">light: λ ≈ 5 × 10⁻⁷ m</text></svg>",
      "cap": "Speech and light both reach the open door. Only one turns the corner."
    },
    {
      "type": "predict",
      "q": "A plane wavefront in air reaches the flat surface of a glass block at an angle. Using Huygens' wavelets, predict which way the wavefront turns inside the glass, and what happens to the wavelength.",
      "hint": "The end of the wavefront that enters the glass first sends out wavelets in glass. Is light faster or slower in glass? Compare how far that wavelet spreads with how far the other end travels in air in the same time.",
      "answer": "The wavelets in glass spread more slowly ($v = c/n$) than the part of the wavefront still in air. So the part in glass falls behind, and the wavefront turns so that it is more nearly parallel to the surface. The ray, which is perpendicular to the wavefront, bends towards the normal. The frequency stays the same, so the wavelength becomes shorter, $\\lambda/n$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"10\" y=\"90\" width=\"270\" height=\"62\" class=\"fn\"/><line x1=\"10\" y1=\"90\" x2=\"280\" y2=\"90\" class=\"k1\"/><line x1=\"60\" y1=\"90\" x2=\"150\" y2=\"14\" class=\"a w3\"/><line x1=\"90.8\" y1=\"35.2\" x2=\"137.1\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"135.8\" y1=\"-2.8\" x2=\"214.2\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"160\" y=\"18\" text-anchor=\"start\" class=\"to\">wavefront</text><text x=\"84\" y=\"130\" text-anchor=\"start\" class=\"ts\">glass: light is slower</text><text x=\"220\" y=\"70\" text-anchor=\"middle\" class=\"ts\">air</text><text x=\"120\" y=\"116\" text-anchor=\"middle\" class=\"to\">?</text></svg>",
      "cap": "A plane wavefront reaches glass at an angle. Which way does it turn inside?"
    },
    {
      "type": "whatif",
      "q": "In a single slit experiment, the slit is made narrower and narrower. What happens when the slit width $a$ becomes equal to the wavelength $\\lambda$?",
      "hint": "Use the condition for the first minimum, $a\\sin\\theta = \\lambda$. What angle does it give when $a = \\lambda$? Can $\\sin\\theta$ be larger than that?",
      "answer": "As $a$ shrinks the central maximum spreads out, since its half-angle obeys $\\sin\\theta = \\lambda/a$. When $a = \\lambda$, $\\sin\\theta = 1$ and $\\theta = 90^\\circ$, so the first minimum has moved all the way to the sides. The central maximum now fills the whole region in front of the slit and there are no dark bands: the slit behaves almost like a point source sending light in all forward directions."
    }
  ],
  "worked": [
    {
      "title": "Two colours: where do the bright fringes first meet?",
      "level": "Board 3 marks · JEE Main",
      "q": "Light containing two wavelengths, 600 nm and 450 nm, is used in a Young's double slit experiment with slit separation 1.0 mm and screen distance 1.5 m. Find (a) the fringe width for each wavelength, and (b) the least distance from the central maximum at which bright fringes of both wavelengths coincide.",
      "hard": "Part (b) has no formula of its own. Students try to add the two fringe widths or divide them, instead of asking what \"coincide\" means.",
      "steps": [
        {
          "move": "Read",
          "think": "Two patterns lie on top of each other on the same screen. Each has its own fringe width. Everything in SI units first.",
          "write": "$\\lambda_1 = 600 \\times 10^{-9}$ m, $\\lambda_2 = 450 \\times 10^{-9}$ m, $d = 1.0 \\times 10^{-3}$ m, $D = 1.5$ m"
        },
        {
          "move": "Do",
          "think": "Fringe width $\\beta = \\lambda D/d$ for each colour.",
          "write": "$\\beta_1 = \\dfrac{600 \\times 10^{-9} \\times 1.5}{10^{-3}} = 0.90$ mm, $\\beta_2 = \\dfrac{450 \\times 10^{-9} \\times 1.5}{10^{-3}} = 0.675$ mm"
        },
        {
          "move": "Reason",
          "think": "The centre ($y = 0$) is bright for both, but the question means the next place. Bright fringes of colour 1 are at $n_1\\beta_1$, of colour 2 at $n_2\\beta_2$. Coinciding means the same $y$. Since $\\beta \\propto \\lambda$, that is the same as $n_1\\lambda_1 = n_2\\lambda_2$.",
          "write": "$n_1 \\times 600 = n_2 \\times 450 \\Rightarrow 4n_1 = 3n_2$"
        },
        {
          "move": "Do",
          "think": "Smallest whole numbers: $n_1 = 3$, $n_2 = 4$. So the 3rd bright fringe of 600 nm sits on the 4th bright fringe of 450 nm.",
          "write": "$y = 3\\beta_1 = 3 \\times 0.90 = 2.7$ mm",
          "fig": "<svg viewBox=\"0 0 300 125\"><line x1=\"14\" y1=\"62\" x2=\"292\" y2=\"62\" class=\"k1\"/><line x1=\"30\" y1=\"62\" x2=\"30\" y2=\"44\" class=\"a w3\"/><text x=\"30\" y=\"38\" text-anchor=\"middle\" class=\"to\">0</text><line x1=\"102\" y1=\"62\" x2=\"102\" y2=\"44\" class=\"a w3\"/><text x=\"102\" y=\"38\" text-anchor=\"middle\" class=\"to\">1</text><line x1=\"174\" y1=\"62\" x2=\"174\" y2=\"44\" class=\"a w3\"/><text x=\"174\" y=\"38\" text-anchor=\"middle\" class=\"to\">2</text><line x1=\"246\" y1=\"62\" x2=\"246\" y2=\"44\" class=\"a w3\"/><text x=\"246\" y=\"38\" text-anchor=\"middle\" class=\"to\">3</text><line x1=\"30\" y1=\"62\" x2=\"30\" y2=\"80\" class=\"k w3\"/><text x=\"30\" y=\"94\" text-anchor=\"middle\" class=\"tn\">0</text><line x1=\"84\" y1=\"62\" x2=\"84\" y2=\"80\" class=\"k w3\"/><text x=\"84\" y=\"94\" text-anchor=\"middle\" class=\"tn\">1</text><line x1=\"138\" y1=\"62\" x2=\"138\" y2=\"80\" class=\"k w3\"/><text x=\"138\" y=\"94\" text-anchor=\"middle\" class=\"tn\">2</text><line x1=\"192\" y1=\"62\" x2=\"192\" y2=\"80\" class=\"k w3\"/><text x=\"192\" y=\"94\" text-anchor=\"middle\" class=\"tn\">3</text><line x1=\"246\" y1=\"62\" x2=\"246\" y2=\"80\" class=\"k w3\"/><text x=\"246\" y=\"94\" text-anchor=\"middle\" class=\"tn\">4</text><circle cx=\"246\" cy=\"62\" r=\"6\" class=\"fg\"/><circle cx=\"246\" cy=\"62\" r=\"6\" class=\"g\"/><text x=\"8\" y=\"14\" text-anchor=\"start\" class=\"to\">600 nm: every 0.90 mm</text><text x=\"292\" y=\"112\" text-anchor=\"end\" class=\"tn\">450 nm: every 0.675 mm</text><text x=\"246\" y=\"22\" text-anchor=\"middle\" class=\"tg\">2.7 mm</text><text x=\"8\" y=\"112\" text-anchor=\"start\" class=\"ts\">n = 0 at the centre</text></svg>",
          "cap": "Bright fringes of each colour along the screen: they first meet at 2.7 mm"
        },
        {
          "move": "Check",
          "think": "Work it out from the other colour as well: it must give the same place. Also, 0.9 mm and 0.675 mm fringes are a sensible size.",
          "write": "$4\\beta_2 = 4 \\times 0.675 = 2.7$ mm ✓"
        }
      ],
      "answer": "(a) $\\beta = 0.90$ mm for 600 nm and $0.675$ mm for 450 nm. (b) The bright fringes first coincide 2.7 mm from the central maximum (3rd bright fringe of 600 nm and 4th of 450 nm), and again on the other side at the same distance.",
      "carry": "Two patterns coincide where their positions are equal. Write each position as (whole number) times (fringe width), set them equal and find the smallest whole numbers.",
      "fig": "<svg viewBox=\"0 0 300 130\"><path d=\"M70 15 V52 M70 58 V72 M70 78 V115\" class=\"k w4\"/><line x1=\"270\" y1=\"15\" x2=\"270\" y2=\"115\" class=\"k w3\"/><line x1=\"14\" y1=\"50\" x2=\"62\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"14\" y1=\"80\" x2=\"62\" y2=\"80\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"10\" y=\"40\" text-anchor=\"start\" class=\"to\">600 nm</text><text x=\"10\" y=\"100\" text-anchor=\"start\" class=\"tn\">450 nm</text><path d=\"M70 124 H270 M70 119v10 M270 119v10\" class=\"m\"/><text x=\"170\" y=\"120\" text-anchor=\"middle\" class=\"tn\">D = 1.5 m</text><text x=\"84\" y=\"30\" text-anchor=\"start\" class=\"tn\">d = 1.0 mm</text><text x=\"262\" y=\"66\" text-anchor=\"end\" class=\"ts\">screen</text></svg>",
      "cap": "Two wavelengths through the same slits: d = 1.0 mm, D = 1.5 m"
    },
    {
      "title": "Snell's law from Huygens' principle",
      "level": "Board 3 to 5 marks (proof)",
      "q": "A plane wavefront passes from a medium in which light travels with speed $v_1$ into a medium in which it travels with speed $v_2$ (with $v_2 \\lt v_1$). Using Huygens' principle, prove the law of refraction.",
      "hard": "There are two triangles, two speeds and one time, and the angles of incidence and refraction have to be found between a wavefront and the surface, not between a ray and the normal.",
      "steps": [
        {
          "move": "Picture",
          "think": "Draw the surface. The incident wavefront $AB$ makes angle $i$ with it and touches it first at $A$. The angle between a wavefront and the surface equals the angle between the ray and the normal, because the ray is perpendicular to the wavefront.",
          "write": "Incident wavefront $AB$, angle $i$ with the surface $AC$."
        },
        {
          "move": "Plan",
          "think": "Let $\\tau$ be the time that point $B$ takes to reach the surface at $C$. In that same time, the wavelet from $A$ spreads into the second medium.",
          "write": "$BC = v_1\\tau$, and the wavelet from $A$ has radius $AE = v_2\\tau$."
        },
        {
          "move": "Recall",
          "think": "Huygens: the new wavefront is the common tangent to the wavelets. From $C$, draw the tangent $CE$ to the circle centred at $A$. Then $AE$ is perpendicular to $CE$, and $CE$ makes angle $r$ with the surface.",
          "write": "Refracted wavefront $CE$, angle $r$ with the surface.",
          "fig": "<svg viewBox=\"0 0 300 192\"><rect x=\"8\" y=\"100\" width=\"284\" height=\"92\" class=\"fn\"/><line x1=\"8\" y1=\"100\" x2=\"292\" y2=\"100\" class=\"k1\"/><text x=\"286\" y=\"20\" text-anchor=\"end\" class=\"ts\">medium 1, speed v₁</text><text x=\"286\" y=\"186\" text-anchor=\"end\" class=\"ts\">medium 2, speed v₂</text><line x1=\"60\" y1=\"100\" x2=\"130.2\" y2=\"16.3\" class=\"a\"/><line x1=\"29.4\" y1=\"74.3\" x2=\"60\" y2=\"100\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"119.5\" y1=\"7.3\" x2=\"130.2\" y2=\"16.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"130.2\" y1=\"16.3\" x2=\"230\" y2=\"100\" class=\"a d\" marker-end=\"url(#ao)\"/><text x=\"54\" y=\"114\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"234\" y=\"94\" text-anchor=\"start\" class=\"tn\">C</text><text x=\"132.2\" y=\"10.3\" text-anchor=\"start\" class=\"tn\">B</text><polyline points=\"-25.5,115.1 -24.1,121.7 -22.1,128.1 -19.7,134.4 -16.8,140.5 -13.4,146.3 -9.6,151.8 -5.4,157.1 -0.8,162 4.2,166.5 9.5,170.6 15.1,174.3 21,177.6 27.2,180.4 33.5,182.7 40,184.5 46.6,185.8 53.3,186.6 60,186.8 66.7,186.6 73.4,185.8 80,184.5 86.5,182.7 92.8,180.4 99,177.6 104.9,174.3 110.5,170.6 115.8,166.5 120.8,162 125.4,157.1 129.6,151.8 133.4,146.3 136.8,140.5 139.7,134.4 142.1,128.1 144.1,121.7 145.5,115.1\" class=\"m d\"/><line x1=\"230\" y1=\"100\" x2=\"104.3\" y2=\"174.6\" class=\"g w3\"/><line x1=\"60\" y1=\"100\" x2=\"104.3\" y2=\"174.6\" class=\"k1\"/><text x=\"96.3\" y=\"175.6\" text-anchor=\"end\" class=\"tn\">E</text><text x=\"76.2\" y=\"137.3\" text-anchor=\"end\" class=\"tn\">v<tspan dy=\"3\" class=\"ts\">2</tspan><tspan dy=\"-3\">τ</tspan></text><text x=\"188.1\" y=\"58.1\" text-anchor=\"start\" class=\"tn\">v<tspan dy=\"3\" class=\"ts\">1</tspan><tspan dy=\"-3\">τ</tspan></text><text x=\"164.3\" y=\"148.6\" text-anchor=\"start\" class=\"tg\">new wavefront CE</text></svg>",
          "cap": "In time τ the wavelet from A grows to radius v₂τ; the new wavefront CE touches it"
        },
        {
          "move": "Do",
          "think": "Two right-angled triangles share the hypotenuse $AC$: triangle $ABC$ with the right angle at $B$, and triangle $AEC$ with the right angle at $E$.",
          "write": "$\\sin i = \\dfrac{BC}{AC} = \\dfrac{v_1\\tau}{AC}$, $\\sin r = \\dfrac{AE}{AC} = \\dfrac{v_2\\tau}{AC}$",
          "fig": "<svg viewBox=\"0 0 300 192\"><rect x=\"8\" y=\"100\" width=\"284\" height=\"92\" class=\"fn\"/><line x1=\"8\" y1=\"100\" x2=\"292\" y2=\"100\" class=\"k1\"/><text x=\"286\" y=\"20\" text-anchor=\"end\" class=\"ts\">medium 1, speed v₁</text><text x=\"286\" y=\"186\" text-anchor=\"end\" class=\"ts\">medium 2, speed v₂</text><polygon points=\"60,100 130.2,16.3 230,100\" class=\"fo\"/><polygon points=\"60,100 104.3,174.6 230,100\" class=\"fg\"/><polygon points=\"60,100 130.2,16.3 230,100\" class=\"a\"/><polygon points=\"60,100 104.3,174.6 230,100\" class=\"g\"/><text x=\"54\" y=\"114\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"234\" y=\"94\" text-anchor=\"start\" class=\"tn\">C</text><text x=\"132.2\" y=\"10.3\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"96.3\" y=\"175.6\" text-anchor=\"end\" class=\"tn\">E</text><text x=\"292\" y=\"40\" text-anchor=\"end\" class=\"tn\">BC = v<tspan dy=\"3\" class=\"ts\">1</tspan><tspan dy=\"-3\">τ</tspan></text><text x=\"292\" y=\"58\" text-anchor=\"end\" class=\"to\">sin i = BC/AC</text><text x=\"292\" y=\"132\" text-anchor=\"end\" class=\"tg\">sin r = AE/AC</text><text x=\"292\" y=\"150\" text-anchor=\"end\" class=\"tn\">AE = v<tspan dy=\"3\" class=\"ts\">2</tspan><tspan dy=\"-3\">τ</tspan></text></svg>",
          "cap": "Two right triangles on the same side AC: right angles at B and at E"
        },
        {
          "move": "Do",
          "think": "Divide: $AC$ and $\\tau$ cancel, leaving a ratio of two speeds, which is a constant for the two media. Use $v = c/n$.",
          "write": "$\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1}$, so $n_1\\sin i = n_2\\sin r$"
        },
        {
          "move": "Check",
          "think": "Since $v_2 \\lt v_1$, $\\sin r \\lt \\sin i$: the ray bends towards the normal on entering the slower medium, as observed. The frequency is fixed, so the wavelengths are in the same ratio as the speeds.",
          "write": "$r \\lt i$ ✓; also $\\dfrac{\\lambda_1}{\\lambda_2} = \\dfrac{v_1}{v_2}$"
        }
      ],
      "answer": "In the time $\\tau$ that the wavefront moves $BC = v_1\\tau$, the wavelet from $A$ spreads $AE = v_2\\tau$. From the two right-angled triangles, $\\sin i = BC/AC$ and $\\sin r = AE/AC$, so $\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1}$, a constant. This is Snell's law, $n_1\\sin i = n_2\\sin r$.",
      "carry": "In a Huygens proof, everything hangs on one idea: in the same time, the wave covers distances in proportion to its speeds. Draw the two triangles on the common side and take the ratio.",
      "fig": "<svg viewBox=\"0 0 300 192\"><rect x=\"8\" y=\"100\" width=\"284\" height=\"92\" class=\"fn\"/><line x1=\"8\" y1=\"100\" x2=\"292\" y2=\"100\" class=\"k1\"/><text x=\"286\" y=\"20\" text-anchor=\"end\" class=\"ts\">medium 1, speed v₁</text><text x=\"286\" y=\"186\" text-anchor=\"end\" class=\"ts\">medium 2, speed v₂</text><line x1=\"60\" y1=\"100\" x2=\"130.2\" y2=\"16.3\" class=\"a w3\"/><line x1=\"29.4\" y1=\"74.3\" x2=\"60\" y2=\"100\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"119.5\" y1=\"7.3\" x2=\"130.2\" y2=\"16.3\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"130.2\" y1=\"16.3\" x2=\"230\" y2=\"100\" class=\"a d\" marker-end=\"url(#ao)\"/><text x=\"54\" y=\"114\" text-anchor=\"end\" class=\"tn\">A</text><text x=\"234\" y=\"94\" text-anchor=\"start\" class=\"tn\">C</text><text x=\"132.2\" y=\"10.3\" text-anchor=\"start\" class=\"tn\">B</text><polyline points=\"86,100 85.9,98.1 85.7,96.2 85.4,94.4 84.9,92.5 84.3,90.8 83.6,89 82.7,87.3 81.7,85.7 80.6,84.2 79.4,82.7 78.1,81.3 76.7,80.1\" class=\"k1\"/><text x=\"94\" y=\"92\" text-anchor=\"start\" class=\"tn\">i</text><text x=\"170.2\" y=\"46.3\" text-anchor=\"start\" class=\"ts\">B reaches C in time τ</text></svg>",
      "cap": "Wavefront AB meets the surface at angle i; A touches first"
    },
    {
      "title": "How narrow must each slit be?",
      "level": "JEE Main · NCERT example",
      "q": "In a double slit experiment the slits are 1.0 mm apart. Each slit also has a width $a$, so the double slit fringes are seen inside the central maximum of the single slit diffraction pattern. What should $a$ be so that the central diffraction maximum is exactly 10 double slit fringe widths wide?",
      "hard": "Two patterns from the same slits are mixed up, and neither $\\lambda$ nor $D$ is given. It looks as if data is missing.",
      "steps": [
        {
          "move": "Read",
          "think": "Two widths to compare: the width of the central diffraction maximum (set by the slit width $a$) and the double slit fringe width (set by the separation $d$). No $\\lambda$ or $D$, so they must cancel.",
          "write": "Need: width of central maximum $= 10 \\times \\beta$, with $d = 1.0$ mm."
        },
        {
          "move": "Recall",
          "think": "Angular width of the central maximum is $2\\lambda/a$. Angular width of one double slit fringe is $\\lambda/d$. Compare angles so that $D$ never appears.",
          "write": "Central maximum: $\\dfrac{2\\lambda}{a}$; one fringe: $\\dfrac{\\lambda}{d}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M40 10 V71 M40 79 V140\" class=\"k w4\"/><line x1=\"40\" y1=\"75\" x2=\"280\" y2=\"75\" class=\"m d\"/><line x1=\"40\" y1=\"75\" x2=\"270\" y2=\"15\" class=\"a\"/><line x1=\"40\" y1=\"75\" x2=\"270\" y2=\"135\" class=\"a\"/><line x1=\"40\" y1=\"75\" x2=\"270\" y2=\"69\" class=\"k1\"/><line x1=\"40\" y1=\"75\" x2=\"270\" y2=\"81\" class=\"k1\"/><text x=\"60\" y=\"22\" text-anchor=\"start\" class=\"to\">central maximum: 2λ/a</text><text x=\"150\" y=\"62\" text-anchor=\"start\" class=\"tn\">one fringe: λ/d</text></svg>",
          "cap": "Compare angles, so that D drops out"
        },
        {
          "move": "Do",
          "think": "Set the central maximum equal to ten fringes. $\\lambda$ cancels as expected.",
          "write": "$\\dfrac{2\\lambda}{a} = 10 \\times \\dfrac{\\lambda}{d} \\Rightarrow a = \\dfrac{2d}{10} = \\dfrac{d}{5}$"
        },
        {
          "move": "Do",
          "think": "Put in $d = 1.0$ mm.",
          "write": "$a = \\dfrac{1.0}{5} = 0.2$ mm"
        },
        {
          "move": "Check",
          "think": "Test with numbers: take $\\lambda = 600$ nm and $D = 1$ m. Then $\\beta = 0.6$ mm and the central maximum is $2\\lambda D/a = 6$ mm, which is 10 fringe widths. The slit width is smaller than the separation, as it must be for two separate slits. One honest detail: with $a = d/5$ the bright fringes numbered $\\pm 5$ fall exactly on the diffraction minima and vanish, so 9 bright fringes are seen across those 10 fringe widths.",
          "write": "$\\dfrac{6 \\text{ mm}}{0.6 \\text{ mm}} = 10$ ✓",
          "fig": "<svg viewBox=\"0 0 300 178\"><line x1=\"10\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"k1\"/><polyline points=\"12,115.8 13,115.8 14,115.9 15,115.9 16,116 17,116.1 18,116.2 19,116.3 20,116.4 21,116.5 22,116.6 23,116.7 24,116.9 25,117 26,117.2 27,117.3 28,117.5 29,117.6 30,117.8 31,117.9 32,118.1 33,118.2 34,118.4 35,118.5 36,118.7 37,118.8 38,119 39,119.1 40,119.3 41,119.4 42,119.5 43,119.6 44,119.7 45,119.8 46,119.9 47,119.9 48,120 49,120 50,120 51,120 52,120 53,119.9 54,119.8 55,119.7 56,119.6 57,119.5 58,119.3 59,119.1 60,118.9 61,118.6 62,118.4 63,118.1 64,117.7 65,117.3 66,116.9 67,116.5 68,116 69,115.5 70,115 71,114.4 72,113.8 73,113.1 74,112.4 75,111.7 76,111 77,110.2 78,109.3 79,108.5 80,107.5 81,106.6 82,105.6 83,104.6 84,103.6 85,102.5 86,101.4 87,100.2 88,99 89,97.8 90,96.6 91,95.3 92,94 93,92.7 94,91.3 95,89.9 96,88.5 97,87.1 98,85.7 99,84.2 100,82.7 101,81.2 102,79.7 103,78.2 104,76.6 105,75.1 106,73.5 107,72 108,70.4 109,68.9 110,67.3 111,65.7 112,64.2 113,62.6 114,61.1 115,59.6 116,58.1 117,56.6 118,55.1 119,53.6 120,52.2 121,50.8 122,49.4 123,48.1 124,46.7 125,45.4 126,44.2 127,42.9 128,41.7 129,40.6 130,39.5 131,38.4 132,37.4 133,36.4 134,35.5 135,34.6 136,33.8 137,33 138,32.3 139,31.6 140,31 141,30.4 142,29.9 143,29.5 144,29.1 145,28.8 146,28.5 147,28.3 148,28.1 149,28 150,28 151,28 152,28.1 153,28.3 154,28.5 155,28.8 156,29.1 157,29.5 158,29.9 159,30.4 160,31 161,31.6 162,32.3 163,33 164,33.8 165,34.6 166,35.5 167,36.4 168,37.4 169,38.4 170,39.5 171,40.6 172,41.7 173,42.9 174,44.2 175,45.4 176,46.7 177,48.1 178,49.4 179,50.8 180,52.2 181,53.6 182,55.1 183,56.6 184,58.1 185,59.6 186,61.1 187,62.6 188,64.2 189,65.7 190,67.3 191,68.9 192,70.4 193,72 194,73.5 195,75.1 196,76.6 197,78.2 198,79.7 199,81.2 200,82.7 201,84.2 202,85.7 203,87.1 204,88.5 205,89.9 206,91.3 207,92.7 208,94 209,95.3 210,96.6 211,97.8 212,99 213,100.2 214,101.4 215,102.5 216,103.6 217,104.6 218,105.6 219,106.6 220,107.5 221,108.5 222,109.3 223,110.2 224,111 225,111.7 226,112.4 227,113.1 228,113.8 229,114.4 230,115 231,115.5 232,116 233,116.5 234,116.9 235,117.3 236,117.7 237,118.1 238,118.4 239,118.6 240,118.9 241,119.1 242,119.3 243,119.5 244,119.6 245,119.7 246,119.8 247,119.9 248,120 249,120 250,120 251,120 252,120 253,119.9 254,119.9 255,119.8 256,119.7 257,119.6 258,119.5 259,119.4 260,119.3 261,119.1 262,119 263,118.8 264,118.7 265,118.5 266,118.4 267,118.2 268,118.1 269,117.9 270,117.8 271,117.6 272,117.5 273,117.3 274,117.2 275,117 276,116.9 277,116.7 278,116.6 279,116.5 280,116.4 281,116.3 282,116.2 283,116.1 284,116 285,115.9 286,115.9 287,115.8 288,115.8\" class=\"m d\"/><polyline points=\"12,116.2 13,116.7 14,117.3 15,118 16,118.6 17,119.2 18,119.6 19,119.9 20,120 21,119.9 22,119.7 23,119.3 24,118.9 25,118.5 26,118.1 27,117.9 28,117.7 29,117.7 30,117.8 31,118 32,118.3 33,118.6 34,118.9 35,119.3 36,119.6 37,119.8 38,119.9 39,120 40,120 41,120 42,120 43,119.9 44,119.9 45,119.9 46,119.9 47,119.9 48,120 49,120 50,120 51,120 52,120 53,119.9 54,119.9 55,119.9 56,119.9 57,119.9 58,119.9 59,120 60,120 61,120 62,119.8 63,119.6 64,119.2 65,118.7 66,118 67,117.2 68,116.4 69,115.6 70,115 71,114.5 72,114.4 73,114.5 74,115.1 75,115.9 76,116.9 77,118 78,119 79,119.7 80,120 81,119.7 82,118.6 83,116.8 84,114.3 85,111.2 86,107.8 87,104.3 88,101 89,98.4 90,96.6 91,95.9 92,96.5 93,98.3 94,101.2 95,105 96,109.1 97,113.2 98,116.7 99,119.1 100,120 101,119.1 102,116.2 103,111.4 104,105 105,97.5 106,89.6 107,81.9 108,75.2 109,70.1 110,67.3 111,67.1 112,69.5 113,74.5 114,81.5 115,89.8 116,98.6 117,106.9 118,113.8 119,118.4 120,120 121,118.3 122,113.3 123,105.2 124,94.7 125,82.7 126,70.4 127,58.8 128,49.2 129,42.5 130,39.5 131,40.4 132,45.3 133,53.6 134,64.7 135,77.3 136,90.2 137,102.1 138,111.6 139,117.8 140,120 141,117.8 142,111.4 143,101.3 144,88.6 145,74.4 146,60.1 147,47.2 148,36.9 149,30.3 150,28 151,30.3 152,36.9 153,47.2 154,60.1 155,74.4 156,88.6 157,101.3 158,111.4 159,117.8 160,120 161,117.8 162,111.6 163,102.1 164,90.2 165,77.3 166,64.7 167,53.6 168,45.3 169,40.4 170,39.5 171,42.5 172,49.2 173,58.8 174,70.4 175,82.7 176,94.7 177,105.2 178,113.3 179,118.3 180,120 181,118.4 182,113.8 183,106.9 184,98.6 185,89.8 186,81.5 187,74.5 188,69.5 189,67.1 190,67.3 191,70.1 192,75.2 193,81.9 194,89.6 195,97.5 196,105 197,111.4 198,116.2 199,119.1 200,120 201,119.1 202,116.7 203,113.2 204,109.1 205,105 206,101.2 207,98.3 208,96.5 209,95.9 210,96.6 211,98.4 212,101 213,104.3 214,107.8 215,111.2 216,114.3 217,116.8 218,118.6 219,119.7 220,120 221,119.7 222,119 223,118 224,116.9 225,115.9 226,115.1 227,114.5 228,114.4 229,114.5 230,115 231,115.6 232,116.4 233,117.2 234,118 235,118.7 236,119.2 237,119.6 238,119.8 239,120 240,120 241,120 242,119.9 243,119.9 244,119.9 245,119.9 246,119.9 247,119.9 248,120 249,120 250,120 251,120 252,120 253,119.9 254,119.9 255,119.9 256,119.9 257,119.9 258,120 259,120 260,120 261,120 262,119.9 263,119.8 264,119.6 265,119.3 266,118.9 267,118.6 268,118.3 269,118 270,117.8 271,117.7 272,117.7 273,117.9 274,118.1 275,118.5 276,118.9 277,119.3 278,119.7 279,119.9 280,120 281,119.9 282,119.6 283,119.2 284,118.6 285,118 286,117.3 287,116.7 288,116.2\" class=\"a\"/><path d=\"M50 134 H250 M50 129v10 M250 129v10\" class=\"g\"/><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"tg\">10 fringe widths</text><text x=\"250\" y=\"170\" text-anchor=\"middle\" class=\"ts\">5th: missing</text><text x=\"50\" y=\"170\" text-anchor=\"middle\" class=\"ts\">−5th: missing</text><text x=\"290\" y=\"16\" text-anchor=\"end\" class=\"ts\">grey: single slit envelope</text></svg>",
          "cap": "a = d/5: the central maximum holds 10 fringe widths; the ±5th fringes fall on the dark edges"
        }
      ],
      "answer": "Each slit should be $a = d/5 = 0.2$ mm wide. Then the central diffraction maximum, of angular width $2\\lambda/a$, spans exactly 10 fringe widths $\\lambda/d$, whatever the wavelength or screen distance.",
      "carry": "When two patterns share a screen, compare their angular widths. The wavelength and the screen distance then cancel, and only the slit sizes remain.",
      "fig": "<svg viewBox=\"0 0 300 140\"><path d=\"M100 10 V40 M100 52 V88 M100 100 V130\" class=\"k w4\"/><path d=\"M86 40 h28 M86 52 h28 M86 88 h28 M86 100 h28\" class=\"k1\"/><path d=\"M130 46 V94 M125 46h10 M125 94h10\" class=\"m\"/><text x=\"140\" y=\"74\" text-anchor=\"start\" class=\"tn\">d = 1.0 mm</text><text x=\"80\" y=\"50\" text-anchor=\"end\" class=\"to\">a</text><text x=\"80\" y=\"98\" text-anchor=\"end\" class=\"to\">a</text><line x1=\"20\" y1=\"70\" x2=\"80\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"232\" y=\"112\" text-anchor=\"middle\" class=\"to\">a = ?</text></svg>",
      "cap": "Two slits, each of width a, centres d = 1.0 mm apart"
    }
  ],
  "stuck": [
    {
      "move": "Draw both paths",
      "how": "Draw the two waves travelling from their sources to the point you care about, and mark the extra length one of them covers.",
      "eg": "For a point at height $y$ on the screen, the extra path from the farther slit is $d\\sin\\theta \\approx yd/D$.",
      "fig": "<svg viewBox=\"0 0 280 200\"><path d=\"M50 30 V64 M50 76 V124 M50 136 V170\" class=\"k w4\"/><line x1=\"50\" y1=\"70\" x2=\"132.6\" y2=\"13.7\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"130\" x2=\"157.4\" y2=\"56.8\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"70\" x2=\"77.9\" y2=\"111\" class=\"m d\"/><line x1=\"50\" y1=\"130\" x2=\"77.9\" y2=\"111\" class=\"a w3\"/><text x=\"91.9\" y=\"125\" text-anchor=\"start\" class=\"to\">d sin θ</text><text x=\"42\" y=\"104\" text-anchor=\"end\" class=\"tn\">d</text><text x=\"42\" y=\"74\" text-anchor=\"end\" class=\"tn\">S<tspan dy=\"3\" class=\"ts\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"42\" y=\"134\" text-anchor=\"end\" class=\"tn\">S<tspan dy=\"3\" class=\"ts\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"150\" y=\"192\" text-anchor=\"middle\" class=\"tn\">to P far away:  Δ = d sin θ ≈ yd/D</text><line x1=\"50\" y1=\"130\" x2=\"180\" y2=\"130\" class=\"m d\"/><text x=\"160\" y=\"124\" text-anchor=\"middle\" class=\"tn\">θ</text></svg>",
      "cap": "Drop a perpendicular from one slit: the leftover piece is the path difference"
    },
    {
      "move": "Turn everything into phase",
      "how": "If you are unsure whether a place is bright or dark, write the path difference as a fraction of $\\lambda$ and multiply by $2\\pi$.",
      "eg": "A path difference of $\\lambda/4$ is a phase difference of $\\pi/2$: neither fully bright nor dark.",
      "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"10\" y1=\"62\" x2=\"290\" y2=\"62\" class=\"m\"/><polyline points=\"20,62 22,58.7 24,55.3 26,52.1 28,49 30,46 32,43.2 34,40.6 36,38.2 38,36.1 40,34.3 42,32.8 44,31.6 46,30.7 48,30.2 50,30 52,30.2 54,30.7 56,31.6 58,32.8 60,34.3 62,36.1 64,38.2 66,40.6 68,43.2 70,46 72,49 74,52.1 76,55.3 78,58.7 80,62 82,65.3 84,68.7 86,71.9 88,75 90,78 92,80.8 94,83.4 96,85.8 98,87.9 100,89.7 102,91.2 104,92.4 106,93.3 108,93.8 110,94 112,93.8 114,93.3 116,92.4 118,91.2 120,89.7 122,87.9 124,85.8 126,83.4 128,80.8 130,78 132,75 134,71.9 136,68.7 138,65.3 140,62 142,58.7 144,55.3 146,52.1 148,49 150,46 152,43.2 154,40.6 156,38.2 158,36.1 160,34.3 162,32.8 164,31.6 166,30.7 168,30.2 170,30 172,30.2 174,30.7 176,31.6 178,32.8 180,34.3 182,36.1 184,38.2 186,40.6 188,43.2 190,46 192,49 194,52.1 196,55.3 198,58.7 200,62 202,65.3 204,68.7 206,71.9 208,75 210,78 212,80.8 214,83.4 216,85.8 218,87.9 220,89.7 222,91.2 224,92.4 226,93.3 228,93.8 230,94 232,93.8 234,93.3 236,92.4 238,91.2 240,89.7 242,87.9 244,85.8 246,83.4 248,80.8 250,78 252,75 254,71.9 256,68.7 258,65.3 260,62 262,58.7 264,55.3 266,52.1 268,49 270,46 272,43.2 274,40.6 276,38.2 278,36.1 280,34.3\" class=\"a\"/><polyline points=\"20,94 22,93.8 24,93.3 26,92.4 28,91.2 30,89.7 32,87.9 34,85.8 36,83.4 38,80.8 40,78 42,75 44,71.9 46,68.7 48,65.3 50,62 52,58.7 54,55.3 56,52.1 58,49 60,46 62,43.2 64,40.6 66,38.2 68,36.1 70,34.3 72,32.8 74,31.6 76,30.7 78,30.2 80,30 82,30.2 84,30.7 86,31.6 88,32.8 90,34.3 92,36.1 94,38.2 96,40.6 98,43.2 100,46 102,49 104,52.1 106,55.3 108,58.7 110,62 112,65.3 114,68.7 116,71.9 118,75 120,78 122,80.8 124,83.4 126,85.8 128,87.9 130,89.7 132,91.2 134,92.4 136,93.3 138,93.8 140,94 142,93.8 144,93.3 146,92.4 148,91.2 150,89.7 152,87.9 154,85.8 156,83.4 158,80.8 160,78 162,75 164,71.9 166,68.7 168,65.3 170,62 172,58.7 174,55.3 176,52.1 178,49 180,46 182,43.2 184,40.6 186,38.2 188,36.1 190,34.3 192,32.8 194,31.6 196,30.7 198,30.2 200,30 202,30.2 204,30.7 206,31.6 208,32.8 210,34.3 212,36.1 214,38.2 216,40.6 218,43.2 220,46 222,49 224,52.1 226,55.3 228,58.7 230,62 232,65.3 234,68.7 236,71.9 238,75 240,78 242,80.8 244,83.4 246,85.8 248,87.9 250,89.7 252,91.2 254,92.4 256,93.3 258,93.8 260,94 262,93.8 264,93.3 266,92.4 268,91.2 270,89.7 272,87.9 274,85.8 276,83.4 278,80.8 280,78\" class=\"k\"/><path d=\"M50 20 H80 M50 15v10 M80 15v10\" class=\"g\"/><text x=\"65\" y=\"12\" text-anchor=\"middle\" class=\"tg\">λ/4</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"tn\">Δ = λ/4  ⇒  φ = (2π/λ)(λ/4) = π/2</text></svg>",
      "cap": "A path difference of λ/4 shifts one wave by a quarter cycle: φ = π/2"
    },
    {
      "move": "Try an extreme case",
      "how": "Push one quantity to a limit and see if your answer behaves sensibly.",
      "eg": "If the slits are brought together ($d \\to 0$), $\\beta = \\lambda D/d$ becomes huge and the fringes spread out until the screen looks evenly lit.",
      "fig": "<svg viewBox=\"0 0 300 135\"><rect x=\"20\" y=\"22\" width=\"260\" height=\"24\" class=\"fn\"/><rect x=\"20\" y=\"22\" width=\"6\" height=\"24\" class=\"fo\"/><rect x=\"34\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"50\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"66\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"82\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"98\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"114\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"130\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"146\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"162\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"178\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"194\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"210\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"226\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"242\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"258\" y=\"22\" width=\"8\" height=\"24\" class=\"fo\"/><rect x=\"274\" y=\"22\" width=\"6\" height=\"24\" class=\"fo\"/><rect x=\"20\" y=\"22\" width=\"260\" height=\"24\" class=\"k1\"/><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">d large: β small</text><rect x=\"20\" y=\"80\" width=\"260\" height=\"24\" class=\"fn\"/><rect x=\"20\" y=\"80\" width=\"18\" height=\"24\" class=\"fo\"/><rect x=\"70\" y=\"80\" width=\"32\" height=\"24\" class=\"fo\"/><rect x=\"134\" y=\"80\" width=\"32\" height=\"24\" class=\"fo\"/><rect x=\"198\" y=\"80\" width=\"32\" height=\"24\" class=\"fo\"/><rect x=\"262\" y=\"80\" width=\"18\" height=\"24\" class=\"fo\"/><rect x=\"20\" y=\"80\" width=\"260\" height=\"24\" class=\"k1\"/><text x=\"150\" y=\"74\" text-anchor=\"middle\" class=\"to\">d small: β large</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"tg\">d → 0: one even glow</text></svg>",
      "cap": "Bring the slits closer and the fringes spread out"
    },
    {
      "move": "Use ratios, not numbers",
      "how": "Most \"what happens if\" questions need only a proportion. Write $\\beta \\propto \\lambda D/d$ or width $\\propto \\lambda/a$ and change one factor.",
      "eg": "Halve $d$ and double $D$: $\\beta$ becomes $2 \\times 2 = 4$ times larger, with no calculation of $\\beta$ itself.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"5\" y=\"10\" width=\"80\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"45\" y=\"31\" text-anchor=\"middle\" class=\"tn\">d ÷ 2</text><text x=\"45\" y=\"50\" text-anchor=\"middle\" class=\"ts\">β × 2</text><text x=\"96\" y=\"40\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"107\" y=\"10\" width=\"80\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"147\" y=\"31\" text-anchor=\"middle\" class=\"tn\">D × 2</text><text x=\"147\" y=\"50\" text-anchor=\"middle\" class=\"ts\">β × 2</text><text x=\"198\" y=\"40\" text-anchor=\"middle\" class=\"t\">⇒</text><rect x=\"209\" y=\"10\" width=\"86\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"252\" y=\"31\" text-anchor=\"middle\" class=\"tg\">β × 4</text><text x=\"252\" y=\"50\" text-anchor=\"middle\" class=\"ts\">no β needed</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">only the ratio matters</text></svg>",
      "cap": "β ∝ λD/d: change one factor at a time"
    },
    {
      "move": "Pair up the wavelets",
      "how": "For a single slit, split the slit into equal parts and pair each point with its partner in the next part. If every pair cancels, the point is dark.",
      "eg": "Two halves give the first minimum at $a\\sin\\theta = \\lambda$; four quarters give the second minimum at $a\\sin\\theta = 2\\lambda$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M80 10 V30 M80 130 V150\" class=\"k w4\"/><line x1=\"74\" y1=\"80\" x2=\"86\" y2=\"80\" class=\"k1\"/><text x=\"70\" y=\"56\" text-anchor=\"end\" class=\"ts\">top half</text><text x=\"70\" y=\"112\" text-anchor=\"end\" class=\"ts\">bottom half</text><circle cx=\"80\" cy=\"35\" r=\"3.5\" class=\"dot\"/><circle cx=\"80\" cy=\"85\" r=\"3.5\" class=\"neg\"/><path d=\"M90 35 C104 43 104 77 90 85\" class=\"m\"/><circle cx=\"80\" cy=\"50\" r=\"3.5\" class=\"dot\"/><circle cx=\"80\" cy=\"100\" r=\"3.5\" class=\"neg\"/><path d=\"M90 50 C112 58 112 92 90 100\" class=\"m\"/><circle cx=\"80\" cy=\"65\" r=\"3.5\" class=\"dot\"/><circle cx=\"80\" cy=\"115\" r=\"3.5\" class=\"neg\"/><path d=\"M90 65 C120 73 120 107 90 115\" class=\"m\"/><text x=\"132\" y=\"70\" text-anchor=\"start\" class=\"tn\">partners a/2 apart</text><text x=\"132\" y=\"88\" text-anchor=\"start\" class=\"to\">path difference λ/2</text><text x=\"132\" y=\"116\" text-anchor=\"start\" class=\"tg\">every pair cancels</text><text x=\"132\" y=\"134\" text-anchor=\"start\" class=\"tg\">a sin θ = λ: dark</text></svg>",
      "cap": "Halves paired point by point: each pair differs by λ/2 and cancels"
    },
    {
      "move": "Estimate the size",
      "how": "Put in typical values to see what a sensible answer looks like, then compare with yours.",
      "eg": "$\\lambda = 5 \\times 10^{-7}$ m, $D = 1$ m and $d = 10^{-3}$ m give $\\beta = 0.5$ mm. An answer in metres means a unit slip.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"5\" y=\"10\" width=\"72\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"41\" y=\"31\" text-anchor=\"middle\" class=\"tn\">λ</text><text x=\"41\" y=\"50\" text-anchor=\"middle\" class=\"ts\">5 × 10⁻⁷ m</text><text x=\"86\" y=\"40\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"95\" y=\"10\" width=\"56\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"123\" y=\"31\" text-anchor=\"middle\" class=\"tn\">D</text><text x=\"123\" y=\"50\" text-anchor=\"middle\" class=\"ts\">1 m</text><text x=\"160\" y=\"40\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"169\" y=\"10\" width=\"56\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"197\" y=\"31\" text-anchor=\"middle\" class=\"tn\">d</text><text x=\"197\" y=\"50\" text-anchor=\"middle\" class=\"ts\">10⁻³ m</text><text x=\"234\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"243\" y=\"10\" width=\"52\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"269\" y=\"31\" text-anchor=\"middle\" class=\"tg\">β</text><text x=\"269\" y=\"50\" text-anchor=\"middle\" class=\"ts\">0.5 mm</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">an answer in metres means a unit slip</text></svg>",
      "cap": "Typical values give fringes about half a millimetre apart"
    }
  ],
  "checks": [
    "Convert wavelengths to metres: 1 nm $= 10^{-9}$ m and 1 Å $= 10^{-10}$ m. Angles in $\\theta = \\lambda/d$ and $\\theta = \\lambda/a$ are in radians.",
    "In the double slit, the central fringe is bright and the first dark fringe is at $\\beta/2$ from the centre, not at $\\beta$.",
    "Single slit: dark where $a\\sin\\theta = n\\lambda$ with $n = 1, 2, 3, \\ldots$ (not bright); the central maximum is $2\\lambda D/a$ wide, twice the others.",
    "In a medium the frequency stays the same and the wavelength becomes $\\lambda/n$."
  ],
  "life": {
    "examples": [
      {
        "title": "Waves that cancel",
        "q": "Two coherent waves, each of intensity $I_0$, meet at a point. Find the resulting intensity when their path difference is (a) zero and (b) $\\lambda/2$.",
        "life": "Noise-cancelling earphones pick up steady outside noise, such as the hum of an aeroplane engine, and play a matching sound wave that is out of step with it, so the two largely cancel at your ear.",
        "solve": "The real thing says: two equal waves that are out of step can add up to almost nothing. Prove it: $I = 4I_0\\cos^2(\\phi/2)$ with $\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta$. (a) $\\Delta = 0$ gives $\\phi = 0$ and $I = 4I_0$. (b) $\\Delta = \\lambda/2$ gives $\\phi = \\pi$, and $\\cos(\\pi/2) = 0$, so $I = 0$.",
        "cap": "Noise and anti-noise half a wavelength apart: they add to almost zero",
        "fig": "<svg viewBox=\"0 0 300 170\"><text x=\"10\" y=\"26\" text-anchor=\"start\" class=\"tn\">outside noise</text><polyline points=\"130,22 132,19.5 134,17.1 136,14.9 138,13.1 140,11.6 142,10.6 144,10.1 146,10.1 148,10.6 150,11.6 152,13.1 154,14.9 156,17.1 158,19.5 160,22 162,24.5 164,26.9 166,29.1 168,30.9 170,32.4 172,33.4 174,33.9 176,33.9 178,33.4 180,32.4 182,30.9 184,29.1 186,26.9 188,24.5 190,22 192,19.5 194,17.1 196,14.9 198,13.1 200,11.6 202,10.6 204,10.1 206,10.1 208,10.6 210,11.6 212,13.1 214,14.9 216,17.1 218,19.5 220,22 222,24.5 224,26.9 226,29.1 228,30.9 230,32.4 232,33.4 234,33.9 236,33.9 238,33.4 240,32.4 242,30.9 244,29.1 246,26.9 248,24.5 250,22 252,19.5 254,17.1 256,14.9 258,13.1 260,11.6 262,10.6 264,10.1 266,10.1 268,10.6 270,11.6 272,13.1 274,14.9 276,17.1 278,19.5 280,22 282,24.5 284,26.9 286,29.1 288,30.9 290,32.4\" class=\"k\"/><text x=\"10\" y=\"64\" text-anchor=\"start\" class=\"to\">anti-noise</text><polyline points=\"130,72 132,74.5 134,76.9 136,79.1 138,80.9 140,82.4 142,83.4 144,83.9 146,83.9 148,83.4 150,82.4 152,80.9 154,79.1 156,76.9 158,74.5 160,72 162,69.5 164,67.1 166,64.9 168,63.1 170,61.6 172,60.6 174,60.1 176,60.1 178,60.6 180,61.6 182,63.1 184,64.9 186,67.1 188,69.5 190,72 192,74.5 194,76.9 196,79.1 198,80.9 200,82.4 202,83.4 204,83.9 206,83.9 208,83.4 210,82.4 212,80.9 214,79.1 216,76.9 218,74.5 220,72 222,69.5 224,67.1 226,64.9 228,63.1 230,61.6 232,60.6 234,60.1 236,60.1 238,60.6 240,61.6 242,63.1 244,64.9 246,67.1 248,69.5 250,72 252,74.5 254,76.9 256,79.1 258,80.9 260,82.4 262,83.4 264,83.9 266,83.9 268,83.4 270,82.4 272,80.9 274,79.1 276,76.9 278,74.5 280,72 282,69.5 284,67.1 286,64.9 288,63.1 290,61.6\" class=\"a\"/><text x=\"10\" y=\"80\" text-anchor=\"start\" class=\"ts\">out of step by λ/2</text><text x=\"10\" y=\"124\" text-anchor=\"start\" class=\"tg\">sum at the ear</text><line x1=\"130\" y1=\"120\" x2=\"290\" y2=\"120\" class=\"g w3\"/><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"tg\">φ = π: I = 4I₀ cos²(π/2) = 0</text></svg>"
      },
      {
        "title": "Width of the central maximum",
        "q": "Light of wavelength $600$ nm falls on a single slit of width $0.10$ mm. Find the width of the central bright band on a screen $1.0$ m away. What happens to it if the slit is made narrower?",
        "life": "Look at a lamp through a very narrow gap between two razor blades held side by side, as in the NCERT activity: you see a bright band with fainter bands beside it, and they spread out as the gap is made narrower.",
        "solve": "The real thing says: a narrower gap spreads the bands out. Prove it: width $= \\dfrac{2\\lambda D}{a} = \\dfrac{2 \\times 600 \\times 10^{-9} \\times 1.0}{0.10 \\times 10^{-3}} = 1.2 \\times 10^{-2}$ m, that is 12 mm. The width is proportional to $1/a$, so halving the slit width doubles it to 24 mm.",
        "cap": "A narrow slit spreads light into a central band 2λD/a wide",
        "fig": "<svg viewBox=\"0 0 300 165\"><circle cx=\"24\" cy=\"75\" r=\"12\" class=\"fo\"/><circle cx=\"24\" cy=\"75\" r=\"12\" class=\"a\"/><line x1=\"38\" y1=\"75\" x2=\"88\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M96 20 V70 L102 72 M96 130 V80 L102 78\" class=\"k w3\"/><text x=\"96\" y=\"12\" text-anchor=\"middle\" class=\"ts\">two blades</text><text x=\"112\" y=\"64\" text-anchor=\"start\" class=\"tn\">a = 0.10 mm</text><line x1=\"102\" y1=\"75\" x2=\"262\" y2=\"60\" class=\"a d\"/><line x1=\"102\" y1=\"75\" x2=\"262\" y2=\"90\" class=\"a d\"/><line x1=\"270\" y1=\"15\" x2=\"270\" y2=\"135\" class=\"k w3\"/><path d=\"M278 60 V90 M273 60h10 M273 90h10\" class=\"g\"/><text x=\"262\" y=\"112\" text-anchor=\"end\" class=\"tg\">12 mm</text><text x=\"186\" y=\"150\" text-anchor=\"middle\" class=\"tn\">λ = 600 nm, D = 1.0 m</text></svg>"
      },
      {
        "title": "Refraction of a wavefront",
        "q": "A plane wavefront crosses from a region where the wave travels at speed $v_1$ into one where it travels at $v_2 \\lt v_1$. Using Huygens' principle, show which way the wavefront turns.",
        "life": "Out at sea, waves often travel at an angle to the coast, but near the beach they turn until their crests run almost parallel to the shore, because water waves travel more slowly in shallow water.",
        "solve": "The real thing says: the wave turns towards the normal (straight into the beach) where it slows down. Prove it: in the time $\\tau$ that one end of the wavefront travels $v_1\\tau$ in the fast region, the wavelet from the other end spreads only $v_2\\tau$. The two right-angled triangles on the boundary give $\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} \\gt 1$, so $r \\lt i$: the wavefront turns to lie more nearly parallel to the boundary.",
        "cap": "Crests slow down in shallow water and swing round to face the beach",
        "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"8\" y=\"92\" width=\"284\" height=\"58\" class=\"fn\"/><rect x=\"8\" y=\"150\" width=\"284\" height=\"18\" class=\"fs\"/><line x1=\"8\" y1=\"92\" x2=\"292\" y2=\"92\" class=\"m d\"/><line x1=\"8\" y1=\"150\" x2=\"292\" y2=\"150\" class=\"k\"/><polyline points=\"113.6,47 60,92 12,112.1\" class=\"k\"/><polyline points=\"157.6,47 104,92 56,112.1\" class=\"k\"/><polyline points=\"201.6,47 148,92 100,112.1\" class=\"k\"/><polyline points=\"245.6,47 192,92 144,112.1\" class=\"k\"/><polyline points=\"289.6,47 236,92 188,112.1\" class=\"k\"/><line x1=\"250\" y1=\"20\" x2=\"266.7\" y2=\"39.9\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"250\" y1=\"116\" x2=\"259.3\" y2=\"138.1\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"12\" y=\"16\" text-anchor=\"start\" class=\"tn\">deep water: faster</text><text x=\"12\" y=\"140\" text-anchor=\"start\" class=\"tn\">shallow: slower</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" class=\"ts\">beach</text></svg>"
      }
    ]
  }
};
