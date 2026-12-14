/* Physics Studio (Class 11), Chapter 7 Gravitation: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). G = 6.67 × 10⁻¹¹ N m² kg⁻², g = 9.8 m/s², R_E = 6.4 × 10⁶ m. */
window.TK = {
  "studio": "physics11",
  "id": "ch7",
  "model": {
    "name": "Centre to centre, force or energy, then ratios",
    "idea": "Almost every question in this chapter is either about a pull (force, field, $g$, the speed of an orbit) or about energy (potential, escape, the energy of an orbit). Measure every distance from the centre, decide which of the two you need, swap $GM$ for $gR^2$, and compare by ratios so the big constants cancel.",
    "steps": [
      {
        "k": "Measure from the centre",
        "ask": "What is $r$, the distance from the centre of the planet, not from its surface?",
        "tip": "At a height $h$ above the surface, $r = R + h$. Forgetting the $R$ is the commonest slip."
      },
      {
        "k": "Force or energy?",
        "ask": "Is the question about a pull, an acceleration or an orbit, or about a launch, an escape or energy needed?",
        "tip": "Force and field go as $\\frac{1}{r^2}$. Potential, potential energy and orbit energy go as $\\frac{1}{r}$."
      },
      {
        "k": "Write the one equation",
        "ask": "For an orbit, what supplies the centripetal force? For a launch, what is the energy at the start and at the end?",
        "tip": "Orbit: $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$. Launch: $\\frac{1}{2}mv^2 - \\dfrac{GMm}{r}$ stays constant."
      },
      {
        "k": "Swap $GM$ for $gR^2$",
        "ask": "Can I replace $GM$ by $gR^2$ and avoid the mass of the earth and $G$?",
        "tip": "With $g = 9.8$ m/s² and $R = 6.4 \\times 10^6$ m the numbers stay small and the answer needs no $G$."
      },
      {
        "k": "Compare by ratios",
        "ask": "Am I comparing two planets, two heights or two orbits?",
        "tip": "Write the formula for each and divide: constants cancel and only the ratios of $M$, $R$ or $r$ remain."
      },
      {
        "k": "Check it",
        "ask": "Is the energy of a bound body negative? Does $g$ fall both above and below the surface? Is the size sensible?",
        "tip": "Useful sizes: $v_e = 11.2$ km/s, low-orbit speed $7.9$ km/s, low-orbit period about $85$ minutes."
      }
    ],
    "cues": [
      [
        "a height $h$ above the surface",
        "$r = R + h$; use $g\\left(1 - \\frac{2h}{R}\\right)$ only if $h$ is much smaller than $R$"
      ],
      [
        "below the surface, at a depth $d$",
        "only the mass nearer the centre pulls: $g\\left(1 - \\frac{d}{R}\\right)$, zero at the centre"
      ],
      [
        "least speed to leave the planet for ever",
        "energy: $\\frac{1}{2}mv_e^2 = \\dfrac{GMm}{R}$, so $v_e = \\sqrt{2gR}$"
      ],
      [
        "a satellite in a circular orbit",
        "gravity is the centripetal force: $v = \\sqrt{\\dfrac{GM}{r}}$ and $T = \\dfrac{2\\pi r}{v}$"
      ],
      [
        "energy to put a satellite in orbit or move it higher",
        "difference of total energies, with $E = -\\dfrac{GMm}{2r}$ in orbit"
      ],
      [
        "periods or distances of bodies circling the same Sun or planet",
        "Kepler's third law as a ratio: $T^2 \\propto a^3$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 180\"><circle cx=\"80\" cy=\"95\" r=\"55\" class=\"fn\"/><circle cx=\"80\" cy=\"95\" r=\"55\" class=\"k\"/><circle cx=\"80\" cy=\"95\" r=\"3\" class=\"ink\"/><line x1=\"80\" y1=\"95\" x2=\"150\" y2=\"28\" class=\"k1\"/><rect x=\"143\" y=\"24\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"143\" y=\"24\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"137\" y1=\"28\" x2=\"143\" y2=\"28\" class=\"k1\"/><line x1=\"157\" y1=\"28\" x2=\"163\" y2=\"28\" class=\"k1\"/><text x=\"108\" y=\"58\" text-anchor=\"end\" class=\"tn\">r</text><line x1=\"80\" y1=\"168\" x2=\"80\" y2=\"102\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"88\" y=\"172\" text-anchor=\"start\" class=\"ts\">centre</text><rect x=\"190\" y=\"40\" width=\"104\" height=\"46\" rx=\"8\" class=\"fo\"/><text x=\"242\" y=\"61\" text-anchor=\"middle\" class=\"tn\">force</text><text x=\"242\" y=\"80\" text-anchor=\"middle\" class=\"ts\">∝ 1/r²</text><rect x=\"190\" y=\"100\" width=\"104\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"242\" y=\"121\" text-anchor=\"middle\" class=\"tn\">energy</text><text x=\"242\" y=\"140\" text-anchor=\"middle\" class=\"ts\">∝ 1/r</text></svg>",
    "cap": "Measure r from the centre; force goes as 1/r², energy as 1/r"
  },
  "critical": [
    {
      "type": "why",
      "q": "The earth pulls a falling apple with exactly the same force as the apple pulls the earth. Why then do we see the apple fall to the earth, and not the earth rise to the apple?",
      "hint": "Equal forces do not mean equal accelerations. What else decides the acceleration?",
      "answer": "By Newton's third law the two forces are equal and opposite. But acceleration is force divided by mass. For a $100$ g apple the force is about $0.98$ N, which gives the apple $9.8$ m/s², while the earth of mass $6.0 \\times 10^{24}$ kg gets only about $1.6 \\times 10^{-25}$ m/s², far too small to notice. Both do move towards each other; only the apple's motion can be seen.",
      "fig": "<svg viewBox=\"0 0 290 150\"><path d=\"M10 140 Q145 100 280 140\" class=\"k\"/><path d=\"M10 140 Q145 100 280 140 L280 150 L10 150 Z\" class=\"fn\"/><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"tn\">earth</text><circle cx=\"145\" cy=\"40\" r=\"9\" class=\"fo\"/><circle cx=\"145\" cy=\"40\" r=\"9\" class=\"k1\"/><text x=\"160\" y=\"38\" text-anchor=\"start\" class=\"ts\">apple</text><line x1=\"145\" y1=\"52\" x2=\"145\" y2=\"82\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"137\" y=\"72\" text-anchor=\"end\" class=\"tr\">F</text><line x1=\"170\" y1=\"118\" x2=\"170\" y2=\"88\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"178\" y=\"100\" text-anchor=\"start\" class=\"tr\">F</text></svg>",
      "cap": "Equal and opposite pulls"
    },
    {
      "type": "predict",
      "q": "At the same place on the earth, you weigh yourself at the surface, at the bottom of a mine $2$ km deep, and on top of a mountain $2$ km high. Predict the order of the readings, from largest to smallest.",
      "hint": "Does $g$ rise or fall as you go down from the surface? As you go up? Compare $\\frac{d}{R}$ with $\\frac{2h}{R}$ for the same small distance.",
      "answer": "The surface reading is the largest, because $g$ is greatest at the surface. Going down, $g = g_0\\left(1 - \\frac{d}{R}\\right)$: only the mass nearer the centre pulls. Going up, $g \\approx g_0\\left(1 - \\frac{2h}{R}\\right)$: you are farther from all of the mass. For the same $2$ km, the fall going up is twice the fall going down. So the order is surface, then mine, then mountain (in an ideal uniform earth; real rocks change this a little).",
      "fig": "<svg viewBox=\"0 0 300 170\"><line x1=\"10\" y1=\"100\" x2=\"290\" y2=\"100\" class=\"k\"/><line x1=\"14\" y1=\"101\" x2=\"7\" y2=\"108\" class=\"m\"/><line x1=\"26\" y1=\"101\" x2=\"19\" y2=\"108\" class=\"m\"/><line x1=\"38\" y1=\"101\" x2=\"31\" y2=\"108\" class=\"m\"/><line x1=\"50\" y1=\"101\" x2=\"43\" y2=\"108\" class=\"m\"/><line x1=\"62\" y1=\"101\" x2=\"55\" y2=\"108\" class=\"m\"/><line x1=\"74\" y1=\"101\" x2=\"67\" y2=\"108\" class=\"m\"/><line x1=\"86\" y1=\"101\" x2=\"79\" y2=\"108\" class=\"m\"/><line x1=\"98\" y1=\"101\" x2=\"91\" y2=\"108\" class=\"m\"/><line x1=\"110\" y1=\"101\" x2=\"103\" y2=\"108\" class=\"m\"/><line x1=\"122\" y1=\"101\" x2=\"115\" y2=\"108\" class=\"m\"/><line x1=\"134\" y1=\"101\" x2=\"127\" y2=\"108\" class=\"m\"/><line x1=\"146\" y1=\"101\" x2=\"139\" y2=\"108\" class=\"m\"/><line x1=\"158\" y1=\"101\" x2=\"151\" y2=\"108\" class=\"m\"/><line x1=\"170\" y1=\"101\" x2=\"163\" y2=\"108\" class=\"m\"/><line x1=\"182\" y1=\"101\" x2=\"175\" y2=\"108\" class=\"m\"/><line x1=\"194\" y1=\"101\" x2=\"187\" y2=\"108\" class=\"m\"/><line x1=\"206\" y1=\"101\" x2=\"199\" y2=\"108\" class=\"m\"/><line x1=\"218\" y1=\"101\" x2=\"211\" y2=\"108\" class=\"m\"/><line x1=\"230\" y1=\"101\" x2=\"223\" y2=\"108\" class=\"m\"/><line x1=\"242\" y1=\"101\" x2=\"235\" y2=\"108\" class=\"m\"/><line x1=\"254\" y1=\"101\" x2=\"247\" y2=\"108\" class=\"m\"/><line x1=\"266\" y1=\"101\" x2=\"259\" y2=\"108\" class=\"m\"/><line x1=\"278\" y1=\"101\" x2=\"271\" y2=\"108\" class=\"m\"/><polygon points=\"200,100 240,30 280,100\" class=\"fs\"/><path d=\"M200 100 L240 30 L280 100\" class=\"k\"/><circle cx=\"240\" cy=\"30\" r=\"5\" class=\"dot\"/><text x=\"240\" y=\"20\" text-anchor=\"middle\" class=\"to\">top: 2 km up</text><rect x=\"66\" y=\"100\" width=\"18\" height=\"56\" class=\"fw\"/><rect x=\"66\" y=\"100\" width=\"18\" height=\"56\" class=\"k1\"/><circle cx=\"75\" cy=\"152\" r=\"5\" class=\"dot\"/><text x=\"92\" y=\"152\" text-anchor=\"start\" class=\"to\">mine: 2 km down</text><circle cx=\"140\" cy=\"100\" r=\"5\" class=\"dot\"/><text x=\"140\" y=\"90\" text-anchor=\"middle\" class=\"to\">surface</text><text x=\"150\" y=\"166\" text-anchor=\"middle\" class=\"t\">Which reads most? Which least?</text></svg>",
      "cap": "Same place, three heights: surface, mine, mountain"
    },
    {
      "type": "whatif",
      "q": "What if the earth shrank to half its radius, keeping the same mass? What would happen to $g$ at its surface, to the escape speed, and to the length of the year?",
      "hint": "Write $g$ and $v_e$ in terms of $M$ and $R$. For the year, ask which masses and distances decide the earth's orbit round the Sun.",
      "answer": "$g = \\dfrac{GM}{R^2}$, so halving $R$ makes $g$ four times larger. $v_e = \\sqrt{\\dfrac{2GM}{R}}$, so it grows by $\\sqrt{2}$, to about $15.8$ km/s. The year does not change: the orbit depends on the Sun's mass and the earth's distance from the Sun, and the earth's pull on the Sun is the same as long as its mass and distance are the same, whatever its size.",
      "fig": "<svg viewBox=\"0 0 290 150\"><circle cx=\"70\" cy=\"70\" r=\"50\" class=\"fn\"/><circle cx=\"70\" cy=\"70\" r=\"50\" class=\"k\"/><circle cx=\"70\" cy=\"70\" r=\"3\" class=\"ink\"/><path d=\"M70 132h50 M70 128v8 M120 128v8\" class=\"k1\"/><text x=\"95\" y=\"147\" text-anchor=\"middle\" class=\"tn\">R</text><circle cx=\"210\" cy=\"70\" r=\"25\" class=\"fo\"/><circle cx=\"210\" cy=\"70\" r=\"25\" class=\"k\"/><circle cx=\"210\" cy=\"70\" r=\"3\" class=\"ink\"/><path d=\"M210 132h25 M210 128v8 M235 128v8\" class=\"k1\"/><text x=\"222.5\" y=\"147\" text-anchor=\"middle\" class=\"tn\">R/2</text><text x=\"70\" y=\"56\" text-anchor=\"middle\" class=\"tn\">M</text><text x=\"210\" y=\"56\" text-anchor=\"middle\" class=\"tn\">M</text><line x1=\"132\" y1=\"70\" x2=\"172\" y2=\"70\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"260\" y=\"30\" text-anchor=\"end\" class=\"t\">g? vₑ? year?</text></svg>",
      "cap": "The same mass squeezed into half the radius"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"A satellite in a higher orbit has more total energy, so it must be moving faster than one in a lower orbit.\" Where is the flaw?",
      "hint": "Write the speed from gravity being the centripetal force. Then write the kinetic, potential and total energy, and see which ones grow with $r$.",
      "answer": "From $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, $v = \\sqrt{\\dfrac{GM}{r}}$: a higher orbit is slower. The total energy $E = -\\dfrac{GMm}{2r}$ is indeed larger (less negative) for a larger $r$, but that is because the potential energy $-\\dfrac{GMm}{r}$ rises by twice as much as the kinetic energy $\\dfrac{GMm}{2r}$ falls. More total energy does not mean more kinetic energy.",
      "fig": "<svg viewBox=\"0 0 290 180\"><circle cx=\"120\" cy=\"95\" r=\"30\" class=\"fn\"/><circle cx=\"120\" cy=\"95\" r=\"30\" class=\"k\"/><circle cx=\"120\" cy=\"95\" r=\"3\" class=\"ink\"/><circle cx=\"120\" cy=\"95\" r=\"50\" class=\"m d\"/><circle cx=\"120\" cy=\"95\" r=\"82\" class=\"m d\"/><rect x=\"163\" y=\"91\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"163\" y=\"91\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"157\" y1=\"95\" x2=\"163\" y2=\"95\" class=\"k1\"/><line x1=\"177\" y1=\"95\" x2=\"183\" y2=\"95\" class=\"k1\"/><rect x=\"195\" y=\"91\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"195\" y=\"91\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"189\" y1=\"95\" x2=\"195\" y2=\"95\" class=\"k1\"/><line x1=\"209\" y1=\"95\" x2=\"215\" y2=\"95\" class=\"k1\"/><text x=\"176\" y=\"80\" text-anchor=\"start\" class=\"ts\">low</text><text x=\"210\" y=\"80\" text-anchor=\"start\" class=\"ts\">high</text><text x=\"285\" y=\"170\" text-anchor=\"end\" class=\"to\">Which is faster?</text></svg>",
      "cap": "Two circular orbits round the same earth"
    },
    {
      "type": "compare",
      "q": "Compare how $g$ changes as you go up from the earth's surface and as you go down towards its centre. Sketch $g$ against the distance $r$ from the centre.",
      "hint": "Inside, how much of the earth's mass pulls on you, and how does it depend on $r$? Outside, all the mass pulls: how does the pull depend on $r$?",
      "answer": "Inside a uniform earth, only the sphere of radius $r$ below you pulls, and its mass grows as $r^3$, so $g = \\dfrac{GM r}{R^3}$: a straight line from zero at the centre. Outside, all the mass pulls and $g = \\dfrac{GM}{r^2}$: it falls off as an inverse square. The graph rises in a straight line to its peak at the surface, then falls along a curve that never quite reaches zero.",
      "fig": "<svg viewBox=\"0 0 300 170\"><circle cx=\"90\" cy=\"85\" r=\"65\" class=\"fn\"/><circle cx=\"90\" cy=\"85\" r=\"65\" class=\"k\"/><circle cx=\"90\" cy=\"85\" r=\"3\" class=\"ink\"/><circle cx=\"90\" cy=\"85\" r=\"32\" class=\"fo\"/><circle cx=\"90\" cy=\"85\" r=\"32\" class=\"a\"/><circle cx=\"122\" cy=\"85\" r=\"5\" class=\"dot\"/><text x=\"112\" y=\"74\" text-anchor=\"end\" class=\"to\">inside</text><circle cx=\"210\" cy=\"85\" r=\"5\" class=\"dot\"/><text x=\"210\" y=\"74\" text-anchor=\"middle\" class=\"tn\">outside</text><line x1=\"90\" y1=\"85\" x2=\"210\" y2=\"85\" class=\"m d\"/><text x=\"150\" y=\"165\" text-anchor=\"middle\" class=\"t\">How does g change with r?</text></svg>",
      "cap": "Inside, only the mass nearer the centre pulls"
    },
    {
      "type": "why",
      "q": "Why is the total energy of a satellite in a circular orbit negative? What does the negative sign tell us?",
      "hint": "Where is the zero of potential energy taken? Compare the sizes of the kinetic and the potential energy in orbit.",
      "answer": "Potential energy is taken as zero when the bodies are infinitely far apart, and gravity pulls them together, so at any finite distance $U = -\\dfrac{GMm}{r}$ is negative. In orbit $K = \\dfrac{GMm}{2r}$, exactly half the size of $U$, so $E = K + U = -\\dfrac{GMm}{2r}$. A negative total energy means the satellite is bound: we must supply at least $\\dfrac{GMm}{2r}$ to free it completely."
    },
    {
      "type": "real",
      "q": "The Moon has almost no atmosphere, while the earth keeps a thick one. Use escape speed to explain why.",
      "hint": "Work out the Moon's escape speed from its mass and radius, and compare it with the earth's. What do gas molecules do all the time?",
      "answer": "Gas molecules move fast in random directions, and some always move much faster than the average. The Moon's escape speed is $\\sqrt{\\dfrac{2GM}{R}} \\approx 2.4$ km/s, roughly a fifth of the earth's $11.2$ km/s. Over long times, enough molecules reach that speed and leave the Moon for good, so it has lost its gases. The earth's much larger escape speed holds most of its air."
    },
    {
      "type": "predict",
      "q": "Imagine a straight tunnel drilled through the centre of the earth, from one side to the other, with no air and a uniform earth. A stone is dropped into it. Predict its motion. Where is it fastest, and does it stop at the centre?",
      "hint": "Inside the earth, which way does the pull on the stone point, and how does its size change with the distance from the centre?",
      "answer": "Inside, the pull always points towards the centre and its size is proportional to the distance from the centre, $mg\\frac{r}{R}$. So the stone speeds up all the way to the centre, where the pull is zero but the speed is greatest. It does not stop there: it goes on, slows down as the pull now acts against it, just reaches the far surface, and falls back. It keeps moving to and fro between the two ends.",
      "fig": "<svg viewBox=\"0 0 280 175\"><circle cx=\"130\" cy=\"90\" r=\"75\" class=\"fn\"/><circle cx=\"130\" cy=\"90\" r=\"75\" class=\"k\"/><circle cx=\"130\" cy=\"90\" r=\"3\" class=\"ink\"/><rect x=\"124\" y=\"15\" width=\"12\" height=\"150\" class=\"fw\"/><rect x=\"124\" y=\"15\" width=\"12\" height=\"150\" class=\"k1\"/><circle cx=\"130\" cy=\"24\" r=\"5\" class=\"fo\"/><circle cx=\"130\" cy=\"24\" r=\"5\" class=\"a\"/><line x1=\"142\" y1=\"24\" x2=\"142\" y2=\"54\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"48\" text-anchor=\"start\" class=\"ts\">dropped</text><circle cx=\"130\" cy=\"90\" r=\"3\" class=\"ink\"/><text x=\"150\" y=\"94\" text-anchor=\"start\" class=\"ts\">centre</text><text x=\"276\" y=\"165\" text-anchor=\"end\" class=\"t\">Fastest where?</text></svg>",
      "cap": "A tunnel straight through the centre"
    }
  ],
  "worked": [
    {
      "title": "Putting a satellite into orbit",
      "level": "Board 5 marks · JEE Main",
      "q": "A $200$ kg satellite is to circle the earth at a height of $3600$ km. Find its orbital speed, its period, and the least energy needed to put it there from the surface (ignore the earth's spin and air). Take $g = 9.8$ m/s², $R = 6.4 \\times 10^6$ m.",
      "hard": "Three answers from one picture, and each needs the radius of the orbit, not the height. The energy part tempts you to add only the kinetic energy or only $mgh$; both are wrong.",
      "steps": [
        {
          "move": "Picture",
          "think": "The orbit radius is measured from the centre of the earth: $6400 + 3600 = 10\\,000$ km. I will use $GM = gR^2$ so I do not need $G$ or the mass of the earth.",
          "write": "$r = 1.0 \\times 10^7$ m, $GM = gR^2 = 9.8 \\times (6.4 \\times 10^6)^2 = 4.014 \\times 10^{14}$ m³ s⁻²",
          "fig": "<svg viewBox=\"0 0 300 120\"><line x1=\"20\" y1=\"70\" x2=\"280\" y2=\"70\" class=\"k1\"/><circle cx=\"20\" cy=\"70\" r=\"4\" class=\"ink\"/><text x=\"20\" y=\"88\" text-anchor=\"middle\" class=\"ts\">centre</text><line x1=\"120\" y1=\"60\" x2=\"120\" y2=\"80\" class=\"k\"/><text x=\"120\" y=\"52\" text-anchor=\"middle\" class=\"ts\">surface</text><rect x=\"269\" y=\"66\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"269\" y=\"66\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"263\" y1=\"70\" x2=\"269\" y2=\"70\" class=\"k1\"/><line x1=\"283\" y1=\"70\" x2=\"289\" y2=\"70\" class=\"k1\"/><path d=\"M20 104h100 M20 100v8 M120 100v8\" class=\"k1\"/><text x=\"70\" y=\"98\" text-anchor=\"middle\" class=\"tn\">6400 km</text><path d=\"M120 104h150 M120 100v8 M270 100v8\" class=\"a\"/><text x=\"195\" y=\"98\" text-anchor=\"middle\" class=\"to\">3600 km</text><path d=\"M20 26h250 M20 22v8 M270 22v8\" class=\"g\"/><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tg\">r = 10 000 km</text></svg>",
          "cap": "r = R + h = 10 000 km"
        },
        {
          "move": "Recall",
          "think": "Gravity supplies the centripetal force, so the speed depends only on $r$.",
          "write": "$\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, so $v = \\sqrt{\\dfrac{GM}{r}}$"
        },
        {
          "move": "Do",
          "think": "Speed, then period from one lap of length $2\\pi r$.",
          "write": "$v = \\sqrt{4.014 \\times 10^7} = 6.34 \\times 10^3$ m/s; $T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi \\times 10^7}{6336} \\approx 9.92 \\times 10^3$ s $\\approx 2.75$ h"
        },
        {
          "move": "Plan",
          "think": "For the energy I compare totals. At the surface, at rest: only potential energy, $-\\dfrac{GMm}{R}$. In orbit: $E = -\\dfrac{GMm}{2r}$, which already includes the kinetic energy. The energy needed is the difference.",
          "write": "$\\Delta E = -\\dfrac{GMm}{2r} - \\left(-\\dfrac{GMm}{R}\\right) = GMm\\left(\\dfrac{1}{R} - \\dfrac{1}{2r}\\right)$",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"165\" x2=\"40\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"46\" y=\"14\" text-anchor=\"start\" class=\"ts\">E (10⁹ J)</text><line x1=\"40\" y1=\"30\" x2=\"280\" y2=\"30\" class=\"m d\"/><text x=\"276\" y=\"25\" text-anchor=\"end\" class=\"ts\">0 (far away)</text><line x1=\"40\" y1=\"70\" x2=\"160\" y2=\"70\" class=\"k\"/><text x=\"166\" y=\"74\" text-anchor=\"start\" class=\"tn\">in orbit: −4.01</text><line x1=\"40\" y1=\"155\" x2=\"160\" y2=\"155\" class=\"k\"/><text x=\"166\" y=\"159\" text-anchor=\"start\" class=\"tn\">surface: −12.54</text><line x1=\"100\" y1=\"153\" x2=\"100\" y2=\"74\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"106\" y=\"118\" text-anchor=\"start\" class=\"tg\">ΔE = 8.53</text></svg>",
          "cap": "Energy needed = orbit total minus surface total"
        },
        {
          "move": "Do",
          "think": "Put in the numbers, with $m = 200$ kg.",
          "write": "$\\Delta E = 4.014 \\times 10^{14} \\times 200 \\times (1.5625 - 0.5) \\times 10^{-7} \\approx 8.53 \\times 10^9$ J"
        },
        {
          "move": "Check",
          "think": "The speed is below the low-orbit $7.9$ km/s, as a higher orbit should be, and the period is longer than $85$ minutes. In orbit, $K = 4.01 \\times 10^9$ J and $U = -8.03 \\times 10^9$ J: $U$ is $-2K$, as it must be. The plain $mgh$ would give $200 \\times 9.8 \\times 3.6 \\times 10^6 \\approx 7.1 \\times 10^9$ J for the climb alone, an overestimate because $g$ weakens with height.",
          "write": "$K : U : E = 4.01 : -8.03 : -4.01$ (in $10^9$ J), that is $1 : -2 : -1$ ✓"
        }
      ],
      "answer": "Orbital speed about $6.34$ km/s; period about $9.9 \\times 10^3$ s (about $2.75$ hours); least energy from the surface about $8.5 \\times 10^9$ J.",
      "carry": "Always change a height into a radius from the centre first. For the energy of a launch, compare total energies: at rest on the surface, $-\\frac{GMm}{R}$; in orbit, $-\\frac{GMm}{2r}$.",
      "fig": "<svg viewBox=\"0 0 300 210\"><circle cx=\"100\" cy=\"110\" r=\"60\" class=\"fn\"/><circle cx=\"100\" cy=\"110\" r=\"60\" class=\"k\"/><circle cx=\"100\" cy=\"110\" r=\"3\" class=\"ink\"/><circle cx=\"100\" cy=\"110\" r=\"95\" class=\"m d\"/><rect x=\"160.2\" y=\"38.8\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"160.2\" y=\"38.8\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"154.2\" y1=\"42.8\" x2=\"160.2\" y2=\"42.8\" class=\"k1\"/><line x1=\"174.2\" y1=\"42.8\" x2=\"180.2\" y2=\"42.8\" class=\"k1\"/><line x1=\"100\" y1=\"110\" x2=\"142.4\" y2=\"67.6\" class=\"k1\"/><line x1=\"142.4\" y1=\"67.6\" x2=\"167.2\" y2=\"42.8\" class=\"a w3\"/><line x1=\"100\" y1=\"110\" x2=\"160\" y2=\"110\" class=\"k1\"/><text x=\"130\" y=\"124\" text-anchor=\"middle\" class=\"tn\">R</text><text x=\"116\" y=\"82\" text-anchor=\"end\" class=\"tn\">r</text><text x=\"160\" y=\"62\" text-anchor=\"start\" class=\"to\">h</text><text x=\"205\" y=\"30\" text-anchor=\"start\" class=\"tn\">200 kg</text><text x=\"205\" y=\"95\" text-anchor=\"start\" class=\"tn\">R = 6400 km</text><text x=\"205\" y=\"115\" text-anchor=\"start\" class=\"to\">h = 3600 km</text><text x=\"205\" y=\"135\" text-anchor=\"start\" class=\"tg\">r = R + h</text></svg>",
      "cap": "Orbit 3600 km up: r is measured from the centre"
    },
    {
      "title": "The same g above and below the surface",
      "level": "JEE Main · HOTS",
      "q": "At what depth below the earth's surface is $g$ the same as at a height $\\frac{R}{2}$ above it? Take the earth as a uniform sphere of radius $R = 6400$ km.",
      "hard": "The quick formula $g\\left(1 - \\frac{2h}{R}\\right)$ is tempting, but here it gives $g = 0$ at $h = \\frac{R}{2}$, which is nonsense. The height is not small, so the exact formula is needed.",
      "steps": [
        {
          "move": "Read",
          "think": "Two places, one above and one below, with the same $g$. Above: is $h$ small compared with $R$? No, it is half of $R$.",
          "write": "$h = \\frac{R}{2}$ is not small: use the exact inverse square."
        },
        {
          "move": "Recall",
          "think": "Above the surface, $g$ goes as $\\frac{1}{r^2}$ with $r = R + h$. Below, only the mass nearer the centre pulls, and $g$ falls in a straight line.",
          "write": "$g_h = g\\dfrac{R^2}{(R + h)^2}$, $g_d = g\\left(1 - \\dfrac{d}{R}\\right)$"
        },
        {
          "move": "Do",
          "think": "At $h = \\frac{R}{2}$ the distance from the centre is $\\frac{3R}{2}$.",
          "write": "$g_h = g\\dfrac{R^2}{(3R/2)^2} = \\dfrac{4g}{9}$"
        },
        {
          "move": "Do",
          "think": "Set the depth formula equal to this.",
          "write": "$1 - \\dfrac{d}{R} = \\dfrac{4}{9}$, so $d = \\dfrac{5R}{9} = \\dfrac{5 \\times 6400}{9} \\approx 3560$ km"
        },
        {
          "move": "Check",
          "think": "The depth is less than $R$, so the point is inside the earth: good. The quick formula would have given $1 - 2 \\times \\frac{1}{2} = 0$, an impossible $g$ at a finite height: a sign that it was the wrong tool. The value $\\frac{4}{9}$ is between $0$ and $1$, as $g$ above the surface must be.",
          "write": "$g_d = g\\left(1 - \\dfrac{5}{9}\\right) = \\dfrac{4g}{9} = g_h$ ✓",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"150\" x2=\"282\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"28\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"110\" y2=\"50\" class=\"a\"/><polyline points=\"110,50 117,67.4 124,80.6 131,90.8 138,99 145,105.6 152,110.9 159,115.4 166,119.1 173,122.3 180,125 187,127.3 194,129.3 201,131.1 208,132.6 215,134 222,135.2 229,136.3 236,137.2 243,138.1 250,138.9 257,139.6 264,140.2\" class=\"a\"/><line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"50\" class=\"m d\"/><text x=\"110\" y=\"164\" text-anchor=\"middle\" class=\"tn\">R</text><text x=\"34\" y=\"54\" text-anchor=\"end\" class=\"tn\">g</text><text x=\"280\" y=\"164\" text-anchor=\"end\" class=\"ts\">r</text><line x1=\"40\" y1=\"105.6\" x2=\"270\" y2=\"105.6\" class=\"g d\"/><circle cx=\"71.1\" cy=\"105.6\" r=\"4.5\" class=\"dot\"/><circle cx=\"145\" cy=\"105.6\" r=\"4.5\" class=\"dot\"/><text x=\"266\" y=\"100\" text-anchor=\"end\" class=\"tg\">4g/9</text><line x1=\"71.1\" y1=\"105.6\" x2=\"71.1\" y2=\"150\" class=\"m d\"/><line x1=\"145\" y1=\"105.6\" x2=\"145\" y2=\"150\" class=\"m d\"/><text x=\"71.1\" y=\"164\" text-anchor=\"middle\" class=\"tg\">4R/9</text><text x=\"145\" y=\"164\" text-anchor=\"middle\" class=\"tg\">3R/2</text></svg>",
          "cap": "One g value, two places: inside at 4R/9 from the centre, outside at 3R/2"
        }
      ],
      "answer": "At a depth $d = \\frac{5R}{9}$, about $3560$ km below the surface, where $g$ is $\\frac{4}{9}$ of its surface value.",
      "carry": "An approximation is a tool with a range. Before using $1 - \\frac{2h}{R}$, ask whether $h$ is really small; if the answer comes out absurd, go back to the exact law.",
      "fig": "<svg viewBox=\"0 0 290 165\"><circle cx=\"110\" cy=\"110\" r=\"50\" class=\"fn\"/><circle cx=\"110\" cy=\"110\" r=\"50\" class=\"k\"/><circle cx=\"110\" cy=\"110\" r=\"3\" class=\"ink\"/><circle cx=\"110\" cy=\"35\" r=\"5\" class=\"dot\"/><text x=\"120\" y=\"38\" text-anchor=\"start\" class=\"to\">height R/2</text><line x1=\"110\" y1=\"110\" x2=\"110\" y2=\"35\" class=\"m d\"/><circle cx=\"110\" cy=\"88\" r=\"5\" class=\"dot\"/><line x1=\"116\" y1=\"88\" x2=\"172\" y2=\"88\" class=\"m d\"/><text x=\"176\" y=\"92\" text-anchor=\"start\" class=\"to\">depth d = ?</text><text x=\"285\" y=\"160\" text-anchor=\"end\" class=\"tn\">same g at both</text><text x=\"166\" y=\"132\" text-anchor=\"middle\" class=\"tn\">R</text></svg>",
      "cap": "A point R/2 above the surface and a point at an unknown depth"
    },
    {
      "title": "Thrown up at half the escape speed",
      "level": "JEE Main · Board 3 marks",
      "q": "A body is thrown straight up from the earth's surface with half the escape speed. How high does it rise above the surface? Ignore air.",
      "hard": "The habit $v^2 = 2gh$ gives an answer quickly, but it assumes $g$ stays the same all the way up. At such speeds the body rises thousands of kilometres, where gravity is much weaker.",
      "steps": [
        {
          "move": "Read",
          "think": "Launch at $v = \\frac{v_e}{2}$, rise to a greatest height $h$ where the speed is zero. Gravity changes with height, so energy with $-\\frac{GMm}{r}$ is the right tool.",
          "write": "$v = \\dfrac{v_e}{2}$, so $v^2 = \\dfrac{v_e^2}{4} = \\dfrac{2gR}{4} = \\dfrac{gR}{2}$"
        },
        {
          "move": "Recall",
          "think": "Total energy at launch equals total energy at the top. I will write $GM = gR^2$ and cancel $m$.",
          "write": "$\\frac{1}{2}v^2 - \\dfrac{gR^2}{R} = 0 - \\dfrac{gR^2}{R + h}$"
        },
        {
          "move": "Do",
          "think": "Put $\\frac{1}{2}v^2 = \\frac{gR}{4}$ and simplify.",
          "write": "$\\dfrac{gR}{4} - gR = -\\dfrac{gR^2}{R + h}$, so $\\dfrac{3}{4} = \\dfrac{R}{R + h}$, giving $R + h = \\dfrac{4R}{3}$ and $h = \\dfrac{R}{3}$"
        },
        {
          "move": "Check",
          "think": "$\\frac{R}{3} \\approx 2130$ km. The constant-$g$ formula gives $h = \\frac{v^2}{2g} = \\frac{R}{4} = 1600$ km, smaller, which makes sense: gravity is really weaker up there, so the body goes higher. The lesson formula $h = \\frac{Rv^2}{v_e^2 - v^2}$ gives $R \\times \\frac{1/4}{3/4} = \\frac{R}{3}$ too.",
          "write": "$h = R \\times \\dfrac{1/4}{1 - 1/4} = \\dfrac{R}{3} \\approx 2.13 \\times 10^6$ m ✓",
          "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M10 150 Q150 110 290 150\" class=\"k\"/><path d=\"M10 150 Q150 110 290 150 L290 165 L10 165 Z\" class=\"fn\"/><line x1=\"60\" y1=\"50\" x2=\"240\" y2=\"50\" class=\"g\"/><text x=\"246\" y=\"54\" text-anchor=\"start\" class=\"tg\">R/3</text><line x1=\"60\" y1=\"72\" x2=\"240\" y2=\"72\" class=\"m d\"/><text x=\"246\" y=\"76\" text-anchor=\"start\" class=\"ts\">R/4</text><text x=\"150\" y=\"42\" text-anchor=\"middle\" class=\"tg\">true (energy with −GMm/r)</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"ts\">constant g: too low</text><circle cx=\"150\" cy=\"122\" r=\"6\" class=\"fo\"/><circle cx=\"150\" cy=\"122\" r=\"6\" class=\"k1\"/></svg>",
          "cap": "Weaker gravity higher up: the true height is greater"
        }
      ],
      "answer": "It rises to a height $\\frac{R}{3}$, about $2130$ km above the surface.",
      "carry": "For big heights and big speeds, use energy with $-\\frac{GMm}{r}$, not $mgh$. Check against the small-height formula: the true answer should be a little larger.",
      "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M10 150 Q150 110 290 150\" class=\"k\"/><path d=\"M10 150 Q150 110 290 150 L290 165 L10 165 Z\" class=\"fn\"/><text x=\"230\" y=\"156\" text-anchor=\"middle\" class=\"tn\">earth</text><circle cx=\"150\" cy=\"122\" r=\"6\" class=\"fo\"/><circle cx=\"150\" cy=\"122\" r=\"6\" class=\"k1\"/><line x1=\"150\" y1=\"112\" x2=\"150\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"92\" text-anchor=\"start\" class=\"to\">v = vₑ/2</text><line x1=\"110\" y1=\"30\" x2=\"190\" y2=\"30\" class=\"m d\"/><text x=\"196\" y=\"34\" text-anchor=\"start\" class=\"ts\">highest point</text><path d=\"M110 30v92 M106 30h8 M106 122h8\" class=\"k1\"/><text x=\"104\" y=\"80\" text-anchor=\"end\" class=\"tn\">h = ?</text></svg>",
      "cap": "Thrown straight up at half the escape speed"
    }
  ],
  "stuck": [
    {
      "move": "Draw it from the centre",
      "how": "Draw the planet with its centre marked, and measure every distance from that centre. Mark $R$, $h$ and $r$ separately.",
      "eg": "A satellite $3600$ km up: the drawing shows $r = 6400 + 3600 = 10\\,000$ km, not $3600$ km.",
      "fig": "<svg viewBox=\"0 0 280 160\"><circle cx=\"90\" cy=\"95\" r=\"55\" class=\"fn\"/><circle cx=\"90\" cy=\"95\" r=\"55\" class=\"k\"/><circle cx=\"90\" cy=\"95\" r=\"3\" class=\"ink\"/><rect x=\"183\" y=\"26\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"183\" y=\"26\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"177\" y1=\"30\" x2=\"183\" y2=\"30\" class=\"k1\"/><line x1=\"197\" y1=\"30\" x2=\"203\" y2=\"30\" class=\"k1\"/><line x1=\"90\" y1=\"95\" x2=\"190\" y2=\"30\" class=\"k1\"/><circle cx=\"136.1\" cy=\"65\" r=\"3\" class=\"dot\"/><text x=\"118\" y=\"92\" text-anchor=\"start\" class=\"tn\">R</text><text x=\"170\" y=\"58\" text-anchor=\"start\" class=\"to\">h</text><text x=\"150\" y=\"26\" text-anchor=\"end\" class=\"tg\">r = R + h</text></svg>",
      "cap": "R, h and r drawn separately"
    },
    {
      "move": "Compare by ratios",
      "how": "Write the formula for both cases and divide. $G$ and other constants cancel, and only the changes remain.",
      "eg": "A planet with twice the earth's mass and twice its radius: $\\dfrac{g_p}{g} = 2 \\times \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{2}$.",
      "fig": "<svg viewBox=\"0 0 300 140\"><circle cx=\"60\" cy=\"55\" r=\"24\" class=\"fn\"/><circle cx=\"60\" cy=\"55\" r=\"24\" class=\"k\"/><circle cx=\"60\" cy=\"55\" r=\"3\" class=\"ink\"/><text x=\"60\" y=\"102\" text-anchor=\"middle\" class=\"tn\">M, R</text><circle cx=\"210\" cy=\"55\" r=\"44\" class=\"fo\"/><circle cx=\"210\" cy=\"55\" r=\"44\" class=\"k\"/><circle cx=\"210\" cy=\"55\" r=\"3\" class=\"ink\"/><text x=\"210\" y=\"122\" text-anchor=\"middle\" class=\"tn\">2M, 2R</text><line x1=\"100\" y1=\"55\" x2=\"150\" y2=\"55\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"125\" y=\"46\" text-anchor=\"middle\" class=\"ts\">g × 2 ÷ 4</text><text x=\"150\" y=\"135\" text-anchor=\"middle\" class=\"tg\">g on the new planet = g/2</text></svg>",
      "cap": "Divide the two formulas: the constants cancel"
    },
    {
      "move": "Try an extreme case",
      "how": "Push a quantity to zero, to $R$ or to infinity. If the formula gives nonsense there, you have used it outside its range.",
      "eg": "$g\\left(1 - \\frac{2h}{R}\\right)$ at $h = R$ gives $-g$, impossible; the exact $\\dfrac{gR^2}{(2R)^2} = \\dfrac{g}{4}$ is right.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"40\" y1=\"120\" x2=\"280\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"190\" x2=\"40\" y2=\"30\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"64\" text-anchor=\"end\" class=\"tn\">g</text><text x=\"276\" y=\"136\" text-anchor=\"end\" class=\"ts\">h</text><line x1=\"40\" y1=\"60\" x2=\"200\" y2=\"180\" class=\"r d\"/><polyline points=\"40.0,60.0 56.0,70.4 72.0,78.3 88.0,84.5 104.0,89.4 120.0,93.3 136.0,96.6 152.0,99.2 168.0,101.5 184.0,103.4 200.0,105.0\" class=\"a\"/><line x1=\"200\" y1=\"105\" x2=\"200\" y2=\"120\" class=\"m d\"/><text x=\"200\" y=\"134\" text-anchor=\"middle\" class=\"tn\">h = R</text><text x=\"206\" y=\"100\" text-anchor=\"start\" class=\"to\">g/4 (exact)</text><text x=\"194\" y=\"190\" text-anchor=\"end\" class=\"tr\">−g: impossible</text><text x=\"126\" y=\"112\" text-anchor=\"middle\" class=\"ts\">R/2</text></svg>",
      "cap": "The straight-line shortcut goes negative: a warning sign"
    },
    {
      "move": "Let the units guide you",
      "how": "Combine the given quantities so that the units come out right. It gives the form of the answer, up to a number.",
      "eg": "From $G$ (m³ kg⁻¹ s⁻²), $M$ (kg) and $R$ (m), only $\\sqrt{\\dfrac{GM}{R}}$ is a speed, so both $v_e$ and the orbital speed have this form.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"10\" width=\"95\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"52.5\" y=\"31\" text-anchor=\"middle\" class=\"tn\">G</text><text x=\"52.5\" y=\"50\" text-anchor=\"middle\" class=\"ts\">m³ kg⁻¹ s⁻²</text><rect x=\"110\" y=\"10\" width=\"60\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"140\" y=\"31\" text-anchor=\"middle\" class=\"tn\">M</text><text x=\"140\" y=\"50\" text-anchor=\"middle\" class=\"ts\">kg</text><rect x=\"180\" y=\"10\" width=\"50\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"205\" y=\"31\" text-anchor=\"middle\" class=\"tn\">R</text><text x=\"205\" y=\"50\" text-anchor=\"middle\" class=\"ts\">m</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"to\">√(GM/R) has units m/s</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">so vₑ and the orbit speed look like it</text></svg>",
      "cap": "Only one combination of G, M and R is a speed"
    },
    {
      "move": "Use conservation of energy",
      "how": "When gravity changes along the way, do not chase forces. Equate the total energy at the start and at the end.",
      "eg": "Escape: the body just reaches infinity with zero speed, so $\\frac{1}{2}mv_e^2 - \\dfrac{GMm}{R} = 0$.",
      "fig": "<svg viewBox=\"0 0 300 140\"><circle cx=\"50\" cy=\"80\" r=\"40\" class=\"fn\"/><circle cx=\"50\" cy=\"80\" r=\"40\" class=\"k\"/><circle cx=\"50\" cy=\"80\" r=\"3\" class=\"ink\"/><circle cx=\"96\" cy=\"80\" r=\"6\" class=\"fo\"/><circle cx=\"96\" cy=\"80\" r=\"6\" class=\"k1\"/><line x1=\"104\" y1=\"80\" x2=\"150\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"126\" y=\"70\" text-anchor=\"middle\" class=\"to\">vₑ</text><line x1=\"160\" y1=\"80\" x2=\"260\" y2=\"80\" class=\"m d\"/><line x1=\"262\" y1=\"80\" x2=\"286\" y2=\"80\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"250\" y=\"70\" text-anchor=\"end\" class=\"ts\">v → 0 far away</text><text x=\"170\" y=\"125\" text-anchor=\"middle\" class=\"tn\">½mvₑ² − GMm/R = 0</text></svg>",
      "cap": "Escape: total energy at launch must be at least zero"
    },
    {
      "move": "Borrow from another chapter",
      "how": "Ask whether a law from an earlier chapter fits. Gravity along the line to the Sun gives no torque about the Sun.",
      "eg": "From Chapter 6: angular momentum about the Sun is conserved, so $v_p r_p = v_a r_a$ and a planet is fastest when nearest.",
      "fig": "<svg viewBox=\"0 0 300 165\"><ellipse cx=\"160\" cy=\"72\" rx=\"125\" ry=\"60\" class=\"k1\"/><circle cx=\"50.3\" cy=\"72\" r=\"8\" class=\"fo\"/><circle cx=\"50.3\" cy=\"72\" r=\"8\" class=\"a\"/><circle cx=\"35\" cy=\"72\" r=\"5\" class=\"ink\"/><circle cx=\"285\" cy=\"72\" r=\"5\" class=\"ink\"/><line x1=\"35\" y1=\"72\" x2=\"35\" y2=\"24\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"42\" y=\"22\" text-anchor=\"start\" class=\"tg\">v_p</text><line x1=\"285\" y1=\"72\" x2=\"285\" y2=\"94\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"296\" y=\"126\" text-anchor=\"end\" class=\"tn\">v_a</text><text x=\"160\" y=\"158\" text-anchor=\"middle\" class=\"to\">v_p r_p = v_a r_a</text><text x=\"160\" y=\"76\" text-anchor=\"middle\" class=\"ts\">F points to the Sun</text></svg>",
      "cap": "No torque about the Sun: v r is the same at both ends"
    }
  ],
  "checks": [
    "Measure every distance from the centre of the planet: $r = R + h$.",
    "Force and field go as $\\frac{1}{r^2}$; potential, potential energy and orbit energy go as $\\frac{1}{r}$.",
    "Gravitational potential, potential energy and the total energy of a bound orbit are all negative.",
    "Know the sizes: $g = 9.8$ m/s², $v_e = 11.2$ km/s, low-orbit speed about $7.9$ km/s, low-orbit period about $85$ minutes."
  ],
  "life": {
    "examples": [
      {
        "title": "g at a height",
        "q": "Find the acceleration due to gravity at a height of $400$ km above the earth's surface. Take $g = 9.8$ m/s² at the surface and $R = 6400$ km.",
        "life": "The International Space Station circles the earth about $400$ km up, and the astronauts on board float about inside it.",
        "solve": "The floating makes it look as if $g$ is zero up there. The chapter says otherwise. Prove it: $g_h = g\\dfrac{R^2}{(R + h)^2} = 9.8 \\times \\left(\\dfrac{6400}{6800}\\right)^2 \\approx 8.7$ m/s², about $89\\%$ of the surface value. The astronauts float because they and the station fall round the earth together.",
        "cap": "At 400 km up, g is still about 8.7 m/s²",
        "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M10 150 Q150 90 290 150\" class=\"k\"/><path d=\"M10 150 Q150 90 290 150 L290 165 L10 165 Z\" class=\"fn\"/><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"tn\">earth, R = 6400 km</text><path d=\"M10 80 Q150 20 290 80\" class=\"m d\"/><rect x=\"143\" y=\"46\" width=\"14\" height=\"8\" rx=\"1\" class=\"fo\"/><rect x=\"143\" y=\"46\" width=\"14\" height=\"8\" rx=\"1\" class=\"k1\"/><line x1=\"137\" y1=\"50\" x2=\"143\" y2=\"50\" class=\"k1\"/><line x1=\"157\" y1=\"50\" x2=\"163\" y2=\"50\" class=\"k1\"/><line x1=\"150\" y1=\"60\" x2=\"150\" y2=\"104\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"160\" y=\"88\" text-anchor=\"start\" class=\"to\">g ≈ 8.7 m/s²</text><path d=\"M60 66v62 M56 66h8 M56 128h8\" class=\"k1\"/><text x=\"66\" y=\"101\" text-anchor=\"start\" class=\"tn\">400 km</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"ts\">space station</text></svg>"
      },
      {
        "title": "Fastest when nearest",
        "q": "A planet is at a distance $r_p$ from the Sun at its nearest point and $r_a$ at its farthest. Compare its speeds at these two points.",
        "life": "Halley's comet sweeps quickly round the Sun when it is close, then spends most of its long orbit (about $76$ years) moving slowly far out beyond the planets.",
        "solve": "The real thing says: fast near the Sun, slow far away. Prove it: the Sun's pull acts along the line to the Sun, so it gives no torque about the Sun and $mvr$ is the same at the two points (where the velocity is at right angles to the radius). So $v_p r_p = v_a r_a$, and $\\dfrac{v_p}{v_a} = \\dfrac{r_a}{r_p}$: the nearer point has the larger speed.",
        "cap": "Same mvr at both ends: fast when near, slow when far",
        "fig": "<svg viewBox=\"0 0 300 170\"><ellipse cx=\"160\" cy=\"72\" rx=\"125\" ry=\"60\" class=\"k1\"/><circle cx=\"50.3\" cy=\"72\" r=\"8\" class=\"fo\"/><circle cx=\"50.3\" cy=\"72\" r=\"8\" class=\"a\"/><text x=\"62\" y=\"76\" text-anchor=\"start\" class=\"to\">Sun</text><circle cx=\"35\" cy=\"72\" r=\"5\" class=\"ink\"/><circle cx=\"285\" cy=\"72\" r=\"5\" class=\"ink\"/><line x1=\"35\" y1=\"72\" x2=\"35\" y2=\"24\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"42\" y=\"22\" text-anchor=\"start\" class=\"tg\">fast</text><line x1=\"285\" y1=\"72\" x2=\"285\" y2=\"94\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"296\" y=\"126\" text-anchor=\"end\" class=\"tn\">slow</text><path d=\"M50.3 146h234.7 M50.3 142v8 M285 142v8\" class=\"m\"/><text x=\"167.65\" y=\"160\" text-anchor=\"middle\" class=\"ts\">far point: r_a</text><path d=\"M35 146h15.299999999999997 M35 142v8 M50.3 142v8\" class=\"m\"/><text x=\"42.65\" y=\"160\" text-anchor=\"middle\" class=\"ts\"></text><text x=\"30\" y=\"160\" text-anchor=\"middle\" class=\"ts\">r_p</text></svg>"
      },
      {
        "title": "g on the Moon",
        "q": "The Moon has mass $7.35 \\times 10^{22}$ kg and radius $1.74 \\times 10^6$ m. Find $g$ on its surface and compare it with $9.8$ m/s².",
        "life": "Films of the Apollo astronauts on the Moon show them moving in slow, high hops, even in their heavy space suits.",
        "solve": "The real thing says: gravity there is much weaker. Prove it: $g_M = \\dfrac{GM}{R^2} = \\dfrac{6.67 \\times 10^{-11} \\times 7.35 \\times 10^{22}}{(1.74 \\times 10^6)^2} \\approx 1.62$ m/s², about one sixth of $9.8$ m/s². The astronauts' mass is the same, but their weight is one sixth.",
        "cap": "On the Moon g is about 1.62 m/s², one sixth of the earth's",
        "fig": "<svg viewBox=\"0 0 300 150\"><path d=\"M10 130 Q150 118 290 130\" class=\"k\"/><path d=\"M10 130 Q150 118 290 130 L290 150 L10 150 Z\" class=\"fs\"/><circle cx=\"80\" cy=\"132\" r=\"8\" class=\"fw\"/><circle cx=\"80\" cy=\"132\" r=\"8\" class=\"m\"/><circle cx=\"220\" cy=\"128\" r=\"6\" class=\"fw\"/><circle cx=\"220\" cy=\"128\" r=\"6\" class=\"m\"/><path d=\"M40 124 Q150 20 260 124\" class=\"a d\"/><circle cx=\"150\" cy=\"44\" r=\"9\" class=\"fw\"/><circle cx=\"150\" cy=\"44\" r=\"9\" class=\"k1\"/><rect x=\"143\" y=\"52\" width=\"14\" height=\"18\" rx=\"3\" class=\"fw\"/><rect x=\"143\" y=\"52\" width=\"14\" height=\"18\" rx=\"3\" class=\"k1\"/><line x1=\"150\" y1=\"76\" x2=\"150\" y2=\"96\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"tr\">g = 1.62 m/s²</text><text x=\"10\" y=\"24\" text-anchor=\"start\" class=\"to\">slow, high hop</text></svg>"
      }
    ]
  }
};
