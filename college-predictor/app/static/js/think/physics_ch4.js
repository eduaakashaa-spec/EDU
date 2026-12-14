/* Physics Studio (Class 12), Chapter 4 Moving Charges and Magnetism: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: mu_0 = 4 pi x 10^-7 T m/A, e = 1.6 x 10^-19 C, proton mass 1.67 x 10^-27 kg, electron mass 9.1 x 10^-31 kg. */
window.TK = {
  "studio": "physics",
  "id": "ch4",
  "model": {
    "name": "Direction first, then size, then symmetry",
    "idea": "Most magnetism questions are really about direction: currents make fields that curl round them, and a field pushes moving charges sideways, at right angles to both the motion and the field. Fix every direction with a right-hand rule first, then find the size, using symmetry or Ampère's law where you can.",
    "steps": [
      {
        "k": "Draw the directions",
        "ask": "Which way does the current or the charge move, and which way does $\\vec B$ point?",
        "tip": "Use ⊗ for into the page and ⊙ for out of it. Write each direction as $\\hat i$, $\\hat j$ or $\\hat k$ before you think about sizes."
      },
      {
        "k": "Making a field, or feeling one?",
        "ask": "Am I finding the field made by a current, or the force or torque on a charge or current placed in a field?",
        "tip": "Making: Biot-Savart law or Ampère's law, with the right-hand thumb rule. Feeling: $\\vec F = q\\vec v \\times \\vec B$ or $\\vec F = I\\vec l \\times \\vec B$."
      },
      {
        "k": "Cross product for the direction",
        "ask": "What is $\\vec v \\times \\vec B$ (or $\\vec l \\times \\vec B$), and is the charge negative?",
        "tip": "Only the part of $\\vec v$ across $\\vec B$ matters; the part along $\\vec B$ feels nothing. For an electron, reverse the answer."
      },
      {
        "k": "Pick the size formula",
        "ask": "Is it a long wire, the centre of a coil, a solenoid, a moving charge or a loop in a field?",
        "tip": "Long wire $\\mu_0I/2\\pi r$; coil centre $\\mu_0NI/2R$; long solenoid $\\mu_0nI$; circle $r = mv/qB$; loop $\\tau = NIAB\\sin\\theta$."
      },
      {
        "k": "Remember: no work",
        "ask": "Could the speed or the kinetic energy change here?",
        "tip": "A magnetic force is always at right angles to the velocity, so it only turns the motion. Any change of speed must come from an electric field."
      },
      {
        "k": "Check it",
        "ask": "Is the field in tesla, and does a second rule give the same direction?",
        "tip": "Check one direction with Fleming's left-hand rule as well as the cross product. Check a special case: along $\\vec B$ the force must be zero."
      }
    ],
    "cues": [
      [
        "a charge enters a uniform field at right angles",
        "a circle: $r = \\dfrac{mv}{qB}$ and $T = \\dfrac{2\\pi m}{qB}$, which does not depend on the speed"
      ],
      [
        "a charge enters at an angle to the field",
        "split $v$: $v\\sin\\theta$ goes round, $v\\cos\\theta$ carries on, giving a helix of pitch $v\\cos\\theta \\times T$"
      ],
      [
        "a charge passes straight through crossed E and B fields (velocity selector, JEE)",
        "the forces cancel: $qE = qvB$, so $v = E/B$"
      ],
      [
        "two long parallel wires",
        "same direction attract, opposite directions repel; $\\dfrac{F}{l} = \\dfrac{\\mu_0I_1I_2}{2\\pi d}$"
      ],
      [
        "field inside a thick wire, or any very symmetric current",
        "Ampère's law round a circle, counting only the current enclosed"
      ],
      [
        "a current loop or coil in a uniform field",
        "no net force; torque $\\tau = NIAB\\sin\\theta$, with $\\theta$ measured from the normal"
      ],
      [
        "convert a galvanometer",
        "ammeter: a small shunt in parallel; voltmeter: a large resistance in series"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 185\"><text x=\"25\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"50\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"75\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"100\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"200\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"34\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"50\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"75\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"59\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"84\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"50\" y=\"84\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"75\" y=\"84\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"84\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"84\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"84\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"109\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"50\" y=\"109\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"75\" y=\"109\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"109\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"109\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"109\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"50\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"75\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"100\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"25\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"50\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"75\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"100\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"150\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"175\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"200\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"159\" text-anchor=\"middle\" class=\"ts\">×</text><circle cx=\"150\" cy=\"85\" r=\"52\" class=\"m d\"/><circle cx=\"150\" cy=\"137\" r=\"9\" class=\"pos\"/><text x=\"150\" y=\"141.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"160\" y1=\"137\" x2=\"200\" y2=\"137\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"205\" y=\"141\" text-anchor=\"start\" class=\"tn\">v</text><line x1=\"150\" y1=\"127\" x2=\"150\" y2=\"99\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"157\" y=\"116\" text-anchor=\"start\" class=\"to\">F</text><text x=\"150\" y=\"78\" text-anchor=\"middle\" class=\"to\">F ⊥ v</text><text x=\"8\" y=\"14\" text-anchor=\"start\" class=\"ts\">B into the page</text><text x=\"150\" y=\"180\" text-anchor=\"middle\" class=\"ts\">Turns the charge, never changes its speed</text></svg>",
    "cap": "The force is always at right angles to v, so it turns the charge but never speeds it up"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why can a magnetic field never change the kinetic energy of a charged particle?",
      "hint": "What is the angle between $\\vec F = q\\vec v \\times \\vec B$ and $\\vec v$? What does that angle make the power $\\vec F \\cdot \\vec v$?",
      "answer": "The force $q\\vec v \\times \\vec B$ is always at right angles to $\\vec v$, so the power $\\vec F \\cdot \\vec v$ is zero at every instant. No work is done, so the kinetic energy and the speed stay constant. The force can only change the direction of motion, which is why the path bends into a circle or a helix.",
      "fig": "<svg viewBox=\"0 0 260 150\"><line x1=\"119\" y1=\"95\" x2=\"180\" y2=\"95\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"86\" x2=\"110\" y2=\"35\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M110 79 H126 V95\" class=\"k1\"/><circle cx=\"110\" cy=\"95\" r=\"9\" class=\"pos\"/><text x=\"110\" y=\"99.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"186\" y=\"99\" text-anchor=\"start\" class=\"tn\">v</text><text x=\"118\" y=\"42\" text-anchor=\"start\" class=\"to\">F = qv × B</text><text x=\"130\" y=\"140\" text-anchor=\"middle\" class=\"ts\">Angle between F and v: 90°. So F·v = ?</text></svg>",
      "cap": "F and v are at right angles at every instant"
    },
    {
      "type": "predict",
      "q": "A proton and an electron enter the same uniform magnetic field with the same speed, at right angles to it. Predict which one moves in the bigger circle, which way each one turns, and which takes longer for one revolution.",
      "hint": "Use $r = \\dfrac{mv}{qB}$ and $T = \\dfrac{2\\pi m}{qB}$. The charges have the same size but opposite signs. Which quantity is very different?",
      "answer": "The charges have equal size, so with the same $v$ and $B$, both $r$ and $T$ are proportional to the mass. The proton is about $1840$ times heavier, so its circle is about $1840$ times larger and each revolution takes about $1840$ times longer. Because the charges are opposite, the force on each is in the opposite direction, so they go round in opposite senses.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"125\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"150\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"175\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"200\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"150\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"175\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"200\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"64\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"150\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"175\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"200\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"89\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"125\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"175\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"225\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"250\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"275\" y=\"114\" text-anchor=\"middle\" class=\"ts\">×</text><line x1=\"100\" y1=\"25\" x2=\"100\" y2=\"135\" class=\"m d\"/><circle cx=\"60\" cy=\"50\" r=\"9\" class=\"pos\"/><text x=\"60\" y=\"54.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"72\" y1=\"50\" x2=\"112\" y2=\"50\" class=\"k\" marker-end=\"url(#ar)\"/><circle cx=\"60\" cy=\"110\" r=\"9\" class=\"neg\"/><text x=\"60\" y=\"114.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"72\" y1=\"110\" x2=\"112\" y2=\"110\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"60\" y=\"30\" text-anchor=\"middle\" class=\"tr\">proton</text><text x=\"60\" y=\"136\" text-anchor=\"middle\" class=\"tn\">electron</text><text x=\"92\" y=\"45\" text-anchor=\"end\" class=\"tn\">v</text><text x=\"92\" y=\"105\" text-anchor=\"end\" class=\"tn\">v</text><text x=\"200\" y=\"18\" text-anchor=\"middle\" class=\"ts\">B into the page</text><text x=\"200\" y=\"146\" text-anchor=\"middle\" class=\"ts\">mass ratio ≈ 1840</text></svg>",
      "cap": "Same speed, same size of charge, very different masses"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"Two long parallel wires carrying currents in the same direction repel each other, because like charges repel.\" Where is the flaw?",
      "hint": "Find the direction of the field of wire 1 at wire 2 with the thumb rule, then use $I\\vec l \\times \\vec B$ for wire 2. Are the wires charged at all?",
      "answer": "Currents in the same direction attract. The field of wire 1 at wire 2, combined with $I\\vec l \\times \\vec B$, gives a force on wire 2 towards wire 1, and the same argument pulls wire 1 towards wire 2. The rule about like charges does not apply: the wires are electrically neutral overall, and this is a magnetic force between moving charges, not an electrostatic one.",
      "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"90\" y1=\"145\" x2=\"90\" y2=\"15\" class=\"k w3\" marker-end=\"url(#ar)\"/><line x1=\"190\" y1=\"145\" x2=\"190\" y2=\"15\" class=\"k w3\" marker-end=\"url(#ar)\"/><circle cx=\"55\" cy=\"80\" r=\"7\" class=\"fw\"/><circle cx=\"55\" cy=\"80\" r=\"7\" class=\"k1\"/><circle cx=\"55\" cy=\"80\" r=\"2\" class=\"ink\"/><circle cx=\"125\" cy=\"80\" r=\"7\" class=\"fw\"/><circle cx=\"125\" cy=\"80\" r=\"7\" class=\"k1\"/><line x1=\"120.8\" y1=\"75.8\" x2=\"129.2\" y2=\"84.2\" class=\"k1\"/><line x1=\"120.8\" y1=\"84.2\" x2=\"129.2\" y2=\"75.8\" class=\"k1\"/><circle cx=\"172\" cy=\"80\" r=\"7\" class=\"fw\"/><circle cx=\"172\" cy=\"80\" r=\"7\" class=\"k1\"/><line x1=\"167.8\" y1=\"75.8\" x2=\"176.2\" y2=\"84.2\" class=\"k1\"/><line x1=\"167.8\" y1=\"84.2\" x2=\"176.2\" y2=\"75.8\" class=\"k1\"/><text x=\"55\" y=\"62\" text-anchor=\"middle\" class=\"ts\">B₁</text><text x=\"125\" y=\"62\" text-anchor=\"middle\" class=\"ts\">B₁</text><text x=\"205\" y=\"64\" text-anchor=\"start\" class=\"ts\">B₁: into page</text><text x=\"240\" y=\"110\" text-anchor=\"middle\" class=\"to\">F on wire 2?</text><text x=\"90\" y=\"160\" text-anchor=\"middle\" class=\"tn\">wire 1: I₁</text><text x=\"190\" y=\"160\" text-anchor=\"middle\" class=\"tn\">wire 2: I₂</text></svg>",
      "cap": "Wire 1 makes a field at wire 2. Which way is the force on wire 2?"
    },
    {
      "type": "whatif",
      "q": "In a moving-coil galvanometer, the number of turns of the coil is doubled, using the same kind of wire. What happens to the current sensitivity and to the voltage sensitivity?",
      "hint": "Current sensitivity is $\\dfrac{NAB}{k}$. Voltage sensitivity divides this by the coil's resistance. What happens to that resistance when there is twice as much wire?",
      "answer": "The current sensitivity $\\dfrac{NAB}{k}$ doubles, because the torque per ampere doubles. But twice the turns means about twice the length of wire, so the coil resistance $R$ roughly doubles too. The voltage sensitivity $\\dfrac{NAB}{kR}$ therefore stays about the same. More turns do not always mean a more sensitive voltmeter.",
      "fig": "<svg viewBox=\"0 0 290 150\"><path d=\"M20 30 H100 V48 A40 40 0 0 0 100 102 V120 H20 Z\" class=\"fs\"/><path d=\"M20 30 H100 V48 A40 40 0 0 0 100 102 V120 H20 Z\" class=\"k1\"/><path d=\"M270 30 H190 V48 A40 40 0 0 1 190 102 V120 H270 Z\" class=\"fs\"/><path d=\"M270 30 H190 V48 A40 40 0 0 1 190 102 V120 H270 Z\" class=\"k1\"/><circle cx=\"145\" cy=\"75\" r=\"20\" class=\"fn\"/><circle cx=\"145\" cy=\"75\" r=\"20\" class=\"k1\"/><rect x=\"117\" y=\"52\" width=\"56\" height=\"46\" class=\"a\"/><text x=\"45\" y=\"80\" text-anchor=\"middle\" class=\"tn\">N</text><text x=\"245\" y=\"80\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"to\">coil: N turns → 2N turns</text><text x=\"145\" y=\"142\" text-anchor=\"middle\" class=\"ts\">Twice the wire: what about R?</text></svg>",
      "cap": "A coil turning between curved magnet poles"
    },
    {
      "type": "compare",
      "q": "Compare the electric force and the magnetic force on a charged particle: when each acts, in which direction, and whether each can change the particle's speed.",
      "hint": "Does a charge at rest feel each force? Is each force along the field or across it? Think about the work each one can do.",
      "answer": "The electric force $q\\vec E$ acts even on a charge at rest, points along the field (opposite for a negative charge) and can do work, so it can speed a charge up or slow it down. The magnetic force $q\\vec v \\times \\vec B$ acts only on a moving charge, and not at all if it moves along the field. It points across both $\\vec v$ and $\\vec B$, so it does no work and only turns the charge.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"15\" y1=\"35\" x2=\"125\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"15\" y1=\"115\" x2=\"125\" y2=\"115\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"45\" cy=\"75\" r=\"9\" class=\"pos\"/><text x=\"45\" y=\"79.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"57\" y1=\"75\" x2=\"105\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"110\" y=\"79\" text-anchor=\"start\" class=\"to\">F</text><text x=\"130\" y=\"39\" text-anchor=\"start\" class=\"tn\">E</text><text x=\"45\" y=\"98\" text-anchor=\"middle\" class=\"ts\">at rest</text><text x=\"170\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"192\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"214\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"236\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"258\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"280\" y=\"39\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"61\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"280\" y=\"61\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"83\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"280\" y=\"83\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"105\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"280\" y=\"105\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"170\" y=\"127\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"192\" y=\"127\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"214\" y=\"127\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"236\" y=\"127\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"258\" y=\"127\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"280\" y=\"127\" text-anchor=\"middle\" class=\"ts\">×</text><circle cx=\"195\" cy=\"100\" r=\"9\" class=\"pos\"/><text x=\"195\" y=\"104.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"207\" y1=\"100\" x2=\"245\" y2=\"100\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"104\" text-anchor=\"start\" class=\"tn\">v</text><line x1=\"195\" y1=\"90\" x2=\"195\" y2=\"52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"202\" y=\"62\" text-anchor=\"start\" class=\"to\">F</text><text x=\"70\" y=\"16\" text-anchor=\"middle\" class=\"tn\">electric</text><text x=\"225\" y=\"16\" text-anchor=\"middle\" class=\"tn\">magnetic</text><text x=\"70\" y=\"140\" text-anchor=\"middle\" class=\"to\">F = qE</text><text x=\"225\" y=\"140\" text-anchor=\"middle\" class=\"to\">F = qv × B</text></svg>",
      "cap": "Electric force: along E, even at rest. Magnetic force: across v and B."
    },
    {
      "type": "real",
      "q": "Charged particles from the Sun reach the Earth's atmosphere mostly near the magnetic poles, where they cause the auroras. Why near the poles and not evenly everywhere?",
      "hint": "Split each particle's velocity into a part along the Earth's field and a part across it. What path does that give? Where do the Earth's field lines enter the ground?",
      "answer": "The part of the velocity across the field makes the particle go round in a circle, while the part along the field is unaffected. Together they give a helix that winds along a field line. So the particles are guided along the Earth's field lines, and these dip down into the atmosphere near the magnetic poles. That is where the particles hit the air and make it glow. Near the equator the field lines run parallel to the ground, so the particles are mostly turned away.",
      "fig": "<svg viewBox=\"0 0 290 175\"><path d=\"M171.7 72.4 L174.9 72 L178.2 71.9 L181.4 72.1 L184.6 72.6 L187.7 73.4 L190.6 74.6 L193.4 76 L195.9 77.7 L198.2 79.7 L200.2 81.8 L201.9 84.2 L203.2 86.8 L204.2 89.4 L204.8 92.2 L205 95 L204.8 97.8 L204.2 100.6 L203.2 103.2 L201.9 105.8 L200.2 108.2 L198.2 110.3 L195.9 112.3 L193.4 114 L190.6 115.4 L187.7 116.6 L184.6 117.4 L181.4 117.9 L178.2 118.1 L174.9 118 L171.7 117.6\" class=\"m\"/><path d=\"M118.3 72.4 L115.1 72 L111.8 71.9 L108.6 72.1 L105.4 72.6 L102.3 73.4 L99.4 74.6 L96.6 76 L94.1 77.7 L91.8 79.7 L89.8 81.8 L88.1 84.2 L86.8 86.8 L85.8 89.4 L85.2 92.2 L85 95 L85.2 97.8 L85.8 100.6 L86.8 103.2 L88.1 105.8 L89.8 108.2 L91.8 110.3 L94.1 112.3 L96.6 114 L99.4 115.4 L102.3 116.6 L105.4 117.4 L108.6 117.9 L111.8 118.1 L115.1 118 L118.3 117.6\" class=\"m\"/><path d=\"M166.8 67.6 L172 65 L177.5 62.9 L183.4 61.4 L189.6 60.5 L195.8 60.4 L201.9 61 L207.9 62.3 L213.6 64.5 L218.9 67.3 L223.5 70.8 L227.5 74.9 L230.7 79.4 L233.1 84.4 L234.5 89.6 L235 95 L234.5 100.4 L233.1 105.6 L230.7 110.6 L227.5 115.1 L223.5 119.2 L218.9 122.7 L213.6 125.5 L207.9 127.7 L201.9 129 L195.8 129.6 L189.6 129.5 L183.4 128.6 L177.5 127.1 L172 125 L166.8 122.4\" class=\"m\"/><path d=\"M123.2 67.6 L118 65 L112.5 62.9 L106.6 61.4 L100.4 60.5 L94.2 60.4 L88.1 61 L82.1 62.3 L76.4 64.5 L71.1 67.3 L66.5 70.8 L62.5 74.9 L59.3 79.4 L56.9 84.4 L55.5 89.6 L55 95 L55.5 100.4 L56.9 105.6 L59.3 110.6 L62.5 115.1 L66.5 119.2 L71.1 122.7 L76.4 125.5 L82.1 127.7 L88.1 129 L94.2 129.6 L100.4 129.5 L106.6 128.6 L112.5 127.1 L118 125 L123.2 122.4\" class=\"m\"/><path d=\"M163.2 65.1 L169.8 59.7 L177.6 54.9 L186.3 50.8 L195.7 47.6 L205.6 45.6 L215.8 45 L226 45.7 L235.9 47.8 L245.3 51.4 L253.7 56.3 L261 62.5 L267 69.6 L271.4 77.6 L274.1 86.2 L275 95 L274.1 103.8 L271.4 112.4 L267 120.4 L261 127.5 L253.7 133.7 L245.3 138.6 L235.9 142.2 L226 144.3 L215.8 145 L205.6 144.4 L195.7 142.4 L186.3 139.2 L177.6 135.1 L169.8 130.3 L163.2 124.9\" class=\"m\"/><path d=\"M126.8 65.1 L120.2 59.7 L112.4 54.9 L103.7 50.8 L94.3 47.6 L84.4 45.6 L74.2 45 L64 45.7 L54.1 47.8 L44.7 51.4 L36.3 56.3 L29 62.5 L23 69.6 L18.6 77.6 L15.9 86.2 L15 95 L15.9 103.8 L18.6 112.4 L23 120.4 L29 127.5 L36.3 133.7 L44.7 138.6 L54.1 142.2 L64 144.3 L74.2 145 L84.4 144.4 L94.3 142.4 L103.7 139.2 L112.4 135.1 L120.2 130.3 L126.8 124.9\" class=\"m\"/><circle cx=\"145\" cy=\"95\" r=\"35\" class=\"fn\"/><circle cx=\"145\" cy=\"95\" r=\"35\" class=\"k\"/><text x=\"145\" y=\"99\" text-anchor=\"middle\" class=\"tn\">Earth</text><path d=\"M222 45 L222 48 L221.8 50.5 L221.3 52.2 L220.6 52.7 L219.4 52.2 L218 50.5 L216.4 48.3 L214.6 45.7 L213 43.5 L211.6 41.8 L210.4 41.3 L209.7 41.8 L209.2 43.5 L209 46 L209 49 L209 52 L208.8 54.5 L208.3 56.2 L207.6 56.7 L206.4 56.2 L205 54.5 L203.4 52.3 L201.6 49.7 L200 47.5 L198.6 45.8 L197.4 45.3 L196.7 45.8 L196.2 47.5 L196 50 L196 53 L196 56 L195.8 58.5 L195.3 60.2 L194.6 60.7 L193.4 60.2 L192 58.5 L190.4 56.3 L188.6 53.7 L187 51.5 L185.6 49.8 L184.4 49.3 L183.7 49.8 L183.2 51.5 L183 54 L183 57 L183 60 L182.8 62.5 L182.3 64.2 L181.6 64.7 L180.4 64.2 L179 62.5 L177.4 60.3 L175.6 57.7 L174 55.5 L172.6 53.8 L171.4 53.3 L170.7 53.8 L170.2 55.5 L170 58 L170 61\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"232\" y=\"28\" text-anchor=\"middle\" class=\"to\">charged particle</text><text x=\"145\" y=\"170\" text-anchor=\"middle\" class=\"ts\">Grey: the Earth's field lines</text></svg>",
      "cap": "Charged particles wind along the field lines into the polar regions"
    },
    {
      "type": "why",
      "q": "Why is the torque on a current loop greatest when the plane of the loop is parallel to the magnetic field, and zero when the loop faces the field?",
      "hint": "In $\\tau = NIAB\\sin\\theta$, which direction is the angle $\\theta$ measured from: the plane of the loop or its normal?",
      "answer": "$\\theta$ is the angle between the magnetic moment (along the normal to the loop) and $\\vec B$. When the plane is parallel to $\\vec B$, the normal is at $90^\\circ$ to it, so $\\sin\\theta = 1$ and the torque is greatest. When the loop faces the field, the normal is along $\\vec B$, $\\sin\\theta = 0$, and the forces on opposite sides lie in the plane of the loop and pull it outwards without turning it.",
      "fig": "<svg viewBox=\"0 0 290 165\"><line x1=\"40\" y1=\"75\" x2=\"110\" y2=\"75\" class=\"k w3\"/><line x1=\"75\" y1=\"75\" x2=\"75\" y2=\"32\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"82\" y=\"40\" text-anchor=\"start\" class=\"to\">n̂</text><line x1=\"215\" y1=\"40\" x2=\"215\" y2=\"110\" class=\"k w3\"/><line x1=\"215\" y1=\"75\" x2=\"262\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"264\" y=\"70\" text-anchor=\"start\" class=\"to\">n̂</text><line x1=\"20\" y1=\"125\" x2=\"130\" y2=\"125\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"20\" y1=\"140\" x2=\"130\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"160\" y1=\"125\" x2=\"270\" y2=\"125\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"160\" y1=\"140\" x2=\"270\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"145\" y=\"136\" text-anchor=\"middle\" class=\"ts\">B</text><text x=\"75\" y=\"16\" text-anchor=\"middle\" class=\"tn\">plane along B</text><text x=\"215\" y=\"16\" text-anchor=\"middle\" class=\"tn\">loop faces B</text><text x=\"75\" y=\"98\" text-anchor=\"middle\" class=\"ts\">loop seen edge-on</text><text x=\"145\" y=\"160\" text-anchor=\"middle\" class=\"ts\">Is θ measured from the plane or from n̂?</text></svg>",
      "cap": "Mark the normal n̂ before you use τ = NIAB sin θ"
    },
    {
      "type": "whatif",
      "q": "An electron moves in a circle in a uniform magnetic field. What happens to the radius and the period if (a) its speed is doubled, (b) instead, the field is doubled?",
      "hint": "Write $r = \\dfrac{mv}{eB}$ and $T = \\dfrac{2\\pi m}{eB}$, and see which quantities appear in each.",
      "answer": "(a) The radius doubles, because $r \\propto v$, but the period stays the same, because $T$ does not contain $v$: the faster electron goes round a bigger circle in the same time. (b) The radius halves and the period halves too, so the frequency doubles, because both $r$ and $T$ are proportional to $1/B$."
    }
  ],
  "worked": [
    {
      "title": "A proton on a helix",
      "level": "Board 3 marks · JEE Main",
      "q": "A proton moving at $2.0 \\times 10^6$ m/s enters a uniform magnetic field of $0.10$ T, with its velocity at $60^\\circ$ to the field. Find the radius of its helical path, the time for one turn and the pitch of the helix. Take $m_p = 1.67 \\times 10^{-27}$ kg and $e = 1.6 \\times 10^{-19}$ C.",
      "hard": "There are two components of velocity, and each one goes into a different formula. Using the full speed in the radius, or the wrong trigonometric ratio, is the usual slip.",
      "steps": [
        {
          "move": "Picture",
          "think": "Split the velocity. The part along $\\vec B$ feels no force and carries the proton forward. The part across $\\vec B$ makes it go round. Together: a helix along the field.",
          "write": "$v_\\parallel = v\\cos 60^\\circ = 1.0 \\times 10^6$ m/s; $v_\\perp = v\\sin 60^\\circ = 1.73 \\times 10^6$ m/s",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"60\" y1=\"112\" x2=\"108\" y2=\"28.9\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"112\" x2=\"108\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"108\" y1=\"112\" x2=\"108\" y2=\"30.9\" class=\"a d\" marker-end=\"url(#ao)\"/><circle cx=\"60\" cy=\"112\" r=\"8\" class=\"pos\"/><text x=\"60\" y=\"116.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"78\" y=\"68.4\" text-anchor=\"end\" class=\"tn\">v</text><text x=\"84\" y=\"130\" text-anchor=\"middle\" class=\"to\">v∥ = v cos 60°</text><text x=\"115\" y=\"74.4\" text-anchor=\"start\" class=\"to\">v⊥ = v sin 60°</text><line x1=\"170\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"144\" text-anchor=\"start\" class=\"tn\">B</text></svg>",
          "cap": "Along B: v cos 60°. Across B: v sin 60°."
        },
        {
          "move": "Recall",
          "think": "The circle comes only from $v_\\perp$. The period does not depend on the speed at all.",
          "write": "$r = \\dfrac{mv_\\perp}{eB}$, $T = \\dfrac{2\\pi m}{eB}$, pitch $= v_\\parallel T$"
        },
        {
          "move": "Do",
          "think": "Radius first.",
          "write": "$r = \\dfrac{1.67 \\times 10^{-27} \\times 1.73 \\times 10^6}{1.6 \\times 10^{-19} \\times 0.10} \\approx 0.18$ m"
        },
        {
          "move": "Do",
          "think": "Then the period, and the distance moved along the field in that time.",
          "write": "$T = \\dfrac{2\\pi \\times 1.67 \\times 10^{-27}}{1.6 \\times 10^{-20}} \\approx 6.56 \\times 10^{-7}$ s; pitch $= 1.0 \\times 10^6 \\times 6.56 \\times 10^{-7} \\approx 0.66$ m",
          "fig": "<svg viewBox=\"0 0 300 155\"><line x1=\"20\" y1=\"75\" x2=\"280\" y2=\"75\" class=\"m d\"/><line x1=\"262\" y1=\"75\" x2=\"285\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M30 40 L36 40.3 L41.9 41.1 L47.6 42.5 L53.3 44.3 L58.6 46.7 L63.7 49.5 L68.5 52.7 L72.9 56.2 L76.9 60.1 L80.5 64.2 L83.7 68.4 L86.3 72.8 L88.5 77.2 L90.3 81.6 L91.5 85.8 L92.3 89.9 L92.7 93.8 L92.7 97.3 L92.3 100.5 L91.6 103.3 L90.7 105.7 L89.4 107.5 L88.1 108.9 L86.6 109.7 L85 110 L83.4 109.7 L81.9 108.9 L80.6 107.5 L79.3 105.7 L78.4 103.3 L77.7 100.5 L77.3 97.3 L77.3 93.8 L77.7 89.9 L78.5 85.8 L79.7 81.6 L81.5 77.2 L83.7 72.8 L86.3 68.4 L89.5 64.2 L93.1 60.1 L97.1 56.2 L101.5 52.7 L106.3 49.5 L111.4 46.7 L116.7 44.3 L122.4 42.5 L128.1 41.1 L134 40.3 L140 40 L146 40.3 L151.9 41.1 L157.6 42.5 L163.3 44.3 L168.6 46.7 L173.7 49.5 L178.5 52.7 L182.9 56.2 L186.9 60.1 L190.5 64.2 L193.7 68.4 L196.3 72.8 L198.5 77.2 L200.3 81.6 L201.5 85.8 L202.3 89.9 L202.7 93.8 L202.7 97.3 L202.3 100.5 L201.6 103.3 L200.7 105.7 L199.4 107.5 L198.1 108.9 L196.6 109.7 L195 110 L193.4 109.7 L191.9 108.9 L190.6 107.5 L189.3 105.7 L188.4 103.3 L187.7 100.5 L187.3 97.3 L187.3 93.8 L187.7 89.9 L188.5 85.8 L189.7 81.6 L191.5 77.2 L193.7 72.8 L196.3 68.4 L199.5 64.2 L203.1 60.1 L207.1 56.2 L211.5 52.7 L216.3 49.5 L221.4 46.7 L226.7 44.3 L232.4 42.5 L238.1 41.1 L244 40.3 L250 40\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M14 40V75 M10 40h8 M10 75h8\" class=\"m\"/><text x=\"20\" y=\"62\" text-anchor=\"start\" class=\"tn\">r</text><path d=\"M85 128H195 M85 124v8 M195 124v8\" class=\"m\"/><text x=\"140\" y=\"142\" text-anchor=\"middle\" class=\"tn\">pitch ≈ 0.66 m</text><text x=\"292\" y=\"18\" text-anchor=\"end\" class=\"ts\">r ≈ 0.18 m, T ≈ 6.6 × 10⁻⁷ s</text><text x=\"292\" y=\"92\" text-anchor=\"end\" class=\"ts\">B</text></svg>",
          "cap": "A helix: radius from v⊥, pitch from v∥"
        },
        {
          "move": "Check",
          "think": "Special cases: at $90^\\circ$ the pitch would be zero (a flat circle), and at $0^\\circ$ the radius would be zero (a straight line). My formulas give both. One more check: in one period the proton goes once round the circle ($2\\pi r \\approx 1.14$ m) while moving one pitch along $\\vec B$, so the ratio of the two distances must equal the ratio of the two velocity components.",
          "write": "Ratio check: $\\dfrac{\\text{pitch}}{2\\pi r} = \\dfrac{v_\\parallel}{v_\\perp} = \\dfrac{1}{\\sqrt 3} \\approx 0.58$, and $0.66/1.14 \\approx 0.58$ ✓"
        }
      ],
      "answer": "Radius about $0.18$ m, time for one turn about $6.6 \\times 10^{-7}$ s, pitch about $0.66$ m.",
      "carry": "Whenever the velocity is at an angle to $\\vec B$, split it at once: the component across $\\vec B$ sets the radius, the component along $\\vec B$ sets the pitch, and the period ignores both.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"15\" y1=\"20\" x2=\"285\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"15\" y1=\"80\" x2=\"285\" y2=\"80\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"15\" y1=\"140\" x2=\"285\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"292\" y=\"14\" text-anchor=\"end\" class=\"ts\">B = 0.10 T</text><line x1=\"70\" y1=\"110\" x2=\"150\" y2=\"110\" class=\"m d\"/><line x1=\"77\" y1=\"98\" x2=\"112\" y2=\"37\" class=\"k\" marker-end=\"url(#ar)\"/><circle cx=\"70\" cy=\"110\" r=\"9\" class=\"pos\"/><text x=\"70\" y=\"114.5\" text-anchor=\"middle\" class=\"tw\">+</text><path d=\"M100 110 A30 30 0 0 0 85 84\" class=\"a\"/><text x=\"104\" y=\"100\" text-anchor=\"start\" class=\"to\">60°</text><text x=\"118\" y=\"46\" text-anchor=\"start\" class=\"tn\">v = 2.0 × 10⁶ m/s</text></svg>",
      "cap": "A proton enters the field at 60° to B"
    },
    {
      "title": "Field inside and outside a thick wire, by Ampère's law",
      "level": "Board 5 marks (derivation)",
      "q": "A long straight wire of radius $a$ carries a steady current $I$ spread uniformly over its cross-section. Using Ampère's circuital law, find the magnetic field at a distance $r$ from the axis (i) outside the wire, $r \\gt a$, and (ii) inside it, $r \\lt a$. Sketch how $B$ varies with $r$.",
      "hard": "Inside the wire it is easy to use the whole current $I$ by habit. Ampère's law only counts the current that actually passes through your loop.",
      "steps": [
        {
          "move": "Picture",
          "think": "The wire looks the same if I turn it about its axis or slide it along. So the field lines must be circles round the axis, with the same size of $B$ everywhere on a circle of radius $r$.",
          "write": "By symmetry, $\\vec B$ is along the circle (tangential) and depends only on $r$."
        },
        {
          "move": "Plan",
          "think": "Choose the Amperian loop to match: a circle of radius $r$ about the axis. Then $\\vec B$ is along $d\\vec l$ everywhere and has the same size, so the line integral is just $B$ times the length.",
          "write": "$\\oint \\vec B \\cdot d\\vec l = B \\times 2\\pi r = \\mu_0 I_{enc}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"85\" cy=\"75\" r=\"30\" class=\"fs\"/><circle cx=\"85\" cy=\"75\" r=\"30\" class=\"k\"/><circle cx=\"85\" cy=\"75\" r=\"15\" class=\"a d\"/><circle cx=\"85\" cy=\"75\" r=\"55\" class=\"a d\"/><circle cx=\"85\" cy=\"75\" r=\"6\" class=\"fw\"/><circle cx=\"85\" cy=\"75\" r=\"6\" class=\"k1\"/><circle cx=\"85\" cy=\"75\" r=\"2\" class=\"ink\"/><path d=\"M112.5 27.4 A55 55 0 0 0 57.5 27.4\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"40\" text-anchor=\"start\" class=\"ts\">outside loop: all of I</text><text x=\"150\" y=\"112\" text-anchor=\"start\" class=\"ts\">inside loop: I r²/a²</text><text x=\"150\" y=\"145\" text-anchor=\"middle\" class=\"ts\">B is the same all round each circle</text></svg>",
          "cap": "Amperian circles inside and outside, matched to the symmetry"
        },
        {
          "move": "Do",
          "think": "Outside, the loop encloses the whole current.",
          "write": "(i) $B \\times 2\\pi r = \\mu_0 I \\Rightarrow B = \\dfrac{\\mu_0 I}{2\\pi r}$"
        },
        {
          "move": "Do",
          "think": "Inside, the current is spread evenly over the area $\\pi a^2$, so the loop encloses only the fraction $\\pi r^2/\\pi a^2$ of it.",
          "write": "(ii) $I_{enc} = I\\dfrac{r^2}{a^2}$, so $B \\times 2\\pi r = \\mu_0 I\\dfrac{r^2}{a^2} \\Rightarrow B = \\dfrac{\\mu_0 I r}{2\\pi a^2}$"
        },
        {
          "move": "Reason",
          "think": "So $B$ grows in a straight line from zero at the axis, reaches its largest value at the surface, then falls as $1/r$. Example: $I = 20$ A, $a = 2$ mm gives $2.0 \\times 10^{-3}$ T at the surface, $1.0 \\times 10^{-3}$ T at $a/2$ and $1.33 \\times 10^{-3}$ T at $3a/2$.",
          "write": "Graph: straight line up to $r = a$, then a $1/r$ curve. $B(3a/2) : B(a/2) = 4 : 3$.",
          "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"40\" y1=\"140\" x2=\"290\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"110\" y2=\"40\" class=\"k\"/><path d=\"M110 40 L114.4 45.9 L118.8 51.1 L123.1 55.8 L127.5 60 L131.9 63.8 L136.3 67.3 L140.6 70.4 L145 73.3 L149.4 76 L153.8 78.5 L158.1 80.7 L162.5 82.9 L166.9 84.8 L171.3 86.7 L175.6 88.4 L180 90 L184.4 91.5 L188.8 92.9 L193.1 94.3 L197.5 95.6 L201.9 96.8 L206.3 97.9 L210.6 99 L215 100 L219.4 101 L223.8 101.9 L228.1 102.8 L232.5 103.6 L236.9 104.4 L241.3 105.2 L245.6 106 L250 106.7 L254.4 107.3 L258.8 108 L263.1 108.6 L267.5 109.2 L271.9 109.8 L276.3 110.4 L280.6 110.9 L285 111.4\" class=\"k\"/><line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"140\" class=\"m d\"/><circle cx=\"110\" cy=\"40\" r=\"4\" class=\"dot\"/><text x=\"110\" y=\"156\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"118\" y=\"34\" text-anchor=\"start\" class=\"ts\">μ₀I/2πa at the surface</text><text x=\"85\" y=\"110\" text-anchor=\"start\" class=\"to\">∝ r</text><text x=\"200\" y=\"122\" text-anchor=\"middle\" class=\"to\">∝ 1/r</text><text x=\"46\" y=\"16\" text-anchor=\"start\" class=\"tn\">B</text><text x=\"292\" y=\"132\" text-anchor=\"end\" class=\"tn\">r</text></svg>",
          "cap": "B rises in a straight line inside, then falls as 1/r outside"
        },
        {
          "move": "Check",
          "think": "At $r = a$ both answers must agree, because the field cannot jump at the surface: both give $\\dfrac{\\mu_0 I}{2\\pi a}$. At the axis, $r = 0$, no current is enclosed, so $B = 0$, which matches.",
          "write": "$\\dfrac{\\mu_0 I a}{2\\pi a^2} = \\dfrac{\\mu_0 I}{2\\pi a}$ ✓"
        }
      ],
      "answer": "Outside: $B = \\dfrac{\\mu_0 I}{2\\pi r}$ (falls as $1/r$). Inside: $B = \\dfrac{\\mu_0 I r}{2\\pi a^2}$ (rises linearly from zero). The field is greatest at the surface, $\\dfrac{\\mu_0 I}{2\\pi a}$, and its lines are circles round the axis.",
      "carry": "Ampère's law works like Gauss's law: use symmetry for the direction, choose a loop that matches it, and count only what is enclosed. Always check that inside and outside answers agree at the boundary.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"80\" cy=\"75\" r=\"35\" class=\"fs\"/><circle cx=\"80\" cy=\"75\" r=\"35\" class=\"k\"/><circle cx=\"80\" cy=\"75\" r=\"7\" class=\"fw\"/><circle cx=\"80\" cy=\"75\" r=\"7\" class=\"k1\"/><circle cx=\"80\" cy=\"75\" r=\"2\" class=\"ink\"/><line x1=\"80\" y1=\"68\" x2=\"80\" y2=\"40\" class=\"k1\"/><text x=\"86\" y=\"56\" text-anchor=\"start\" class=\"tn\">a</text><line x1=\"115\" y1=\"75\" x2=\"180\" y2=\"75\" class=\"m d\"/><circle cx=\"180\" cy=\"75\" r=\"4.5\" class=\"dot\"/><text x=\"186\" y=\"79\" text-anchor=\"start\" class=\"tn\">(i) outside</text><circle cx=\"90\" cy=\"98\" r=\"4.5\" class=\"dot\"/><line x1=\"94\" y1=\"101\" x2=\"128\" y2=\"112\" class=\"m d\"/><text x=\"132\" y=\"116\" text-anchor=\"start\" class=\"tn\">(ii) inside</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">Current I spread evenly over the cross-section</text></svg>",
      "cap": "Cross-section of a thick wire, current out of the page"
    },
    {
      "title": "Field at the centre of a hairpin wire",
      "level": "JEE Main · HOTS",
      "q": "A very long wire carrying a current $I = 10$ A is bent into a hairpin: two long straight parallel parts joined by a semicircle of radius $R = 5$ cm, the straight parts touching the semicircle at its ends. Find the magnetic field at the centre of the semicircle. ($\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A)",
      "hard": "There is no formula in the book for this shape. You have to break it into pieces you know, and a half-infinite wire is not in the book either.",
      "steps": [
        {
          "move": "Picture",
          "think": "Centre O. Current goes up the left straight part, round the semicircle over the top, and down the right straight part. O is level with the ends of both straight parts, at distance $R$ from each.",
          "write": "Three pieces: left half-line, semicircle, right half-line, each at distance $R$ from O."
        },
        {
          "move": "Idea",
          "think": "Superposition: find each piece's field at O and add. For a straight part that starts level with O and runs off to infinity, use symmetry: a full infinite wire is two such halves, mirror images about the line through O, and each gives the same contribution.",
          "write": "Half-infinite wire, O level with its end: $B = \\dfrac{1}{2} \\times \\dfrac{\\mu_0 I}{2\\pi R} = \\dfrac{\\mu_0 I}{4\\pi R}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"100\" y1=\"10\" x2=\"100\" y2=\"75\" class=\"a w3\"/><line x1=\"100\" y1=\"75\" x2=\"100\" y2=\"140\" class=\"k w3\"/><line x1=\"100\" y1=\"75\" x2=\"160\" y2=\"75\" class=\"m d\"/><circle cx=\"160\" cy=\"75\" r=\"4.5\" class=\"dot\"/><text x=\"130\" y=\"70\" text-anchor=\"middle\" class=\"tn\">R</text><text x=\"168\" y=\"79\" text-anchor=\"start\" class=\"tn\">O</text><text x=\"108\" y=\"28\" text-anchor=\"start\" class=\"to\">top half</text><text x=\"108\" y=\"128\" text-anchor=\"start\" class=\"tn\">bottom half</text><text x=\"242\" y=\"100\" text-anchor=\"middle\" class=\"ts\">each half gives</text><text x=\"242\" y=\"118\" text-anchor=\"middle\" class=\"tn\">½ × μ₀I/2πR</text></svg>",
          "cap": "A full infinite wire is two mirror-image halves"
        },
        {
          "move": "Recall",
          "think": "Every element of a circular loop is at the same distance from the centre and gives a field in the same direction, so half a loop gives half the field of a full loop.",
          "write": "Semicircle: $B = \\dfrac{1}{2} \\times \\dfrac{\\mu_0 I}{2R} = \\dfrac{\\mu_0 I}{4R}$"
        },
        {
          "move": "Reason",
          "think": "Directions, with the thumb rule. Left part, current up, O to its right: field into the page. Semicircle carried clockwise as seen: into the page. Right part, current down, O to its left: also into the page. All three add.",
          "write": "All three into the page: $B = \\dfrac{\\mu_0 I}{4R} + 2 \\times \\dfrac{\\mu_0 I}{4\\pi R} = \\dfrac{\\mu_0 I}{4\\pi R}(\\pi + 2)$",
          "fig": "<svg viewBox=\"0 0 300 178\"><path d=\"M110 172 V80 A40 40 0 0 1 190 80 V172\" class=\"k w3\"/><line x1=\"98\" y1=\"150\" x2=\"98\" y2=\"115\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"202\" y1=\"115\" x2=\"202\" y2=\"150\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"92\" y=\"136\" text-anchor=\"end\" class=\"to\">I</text><text x=\"208\" y=\"136\" text-anchor=\"start\" class=\"to\">I</text><circle cx=\"150\" cy=\"80\" r=\"7\" class=\"fw\"/><circle cx=\"150\" cy=\"80\" r=\"7\" class=\"k1\"/><line x1=\"145.8\" y1=\"75.8\" x2=\"154.2\" y2=\"84.2\" class=\"k1\"/><line x1=\"145.8\" y1=\"84.2\" x2=\"154.2\" y2=\"75.8\" class=\"k1\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\" class=\"to\">all three</text><text x=\"150\" y=\"121\" text-anchor=\"middle\" class=\"to\">into page</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tg\">B = μ₀I(π + 2)/4πR</text></svg>",
          "cap": "All three pieces give a field into the page at O"
        },
        {
          "move": "Do",
          "think": "Put in the numbers. $\\dfrac{\\mu_0 I}{4\\pi R} = \\dfrac{10^{-7} \\times 10}{0.05}$.",
          "write": "$\\dfrac{\\mu_0 I}{4\\pi R} = 2 \\times 10^{-5}$ T, so $B = 2 \\times 10^{-5} \\times 5.14 \\approx 1.03 \\times 10^{-4}$ T"
        },
        {
          "move": "Check",
          "think": "Size check: the answer should be more than the semicircle alone, $\\dfrac{\\mu_0 I}{4R} = 6.3 \\times 10^{-5}$ T, and less than a full loop plus a full infinite wire would give. It is. Units: $\\mu_0 I/R$ is in tesla.",
          "write": "$6.3 \\times 10^{-5} \\lt 1.03 \\times 10^{-4}$ T, as expected ✓"
        }
      ],
      "answer": "$B = \\dfrac{\\mu_0 I}{4\\pi R}(\\pi + 2) \\approx 1.0 \\times 10^{-4}$ T, directed into the page for the current sense described (out of the page if the current is reversed).",
      "carry": "Break an odd shape into pieces whose fields you know, find each piece's direction separately, then add. Symmetry can give a new result from an old one: half of a symmetric source gives half the field.",
      "fig": "<svg viewBox=\"0 0 300 178\"><path d=\"M110 172 V80 A40 40 0 0 1 190 80 V172\" class=\"k w3\"/><line x1=\"98\" y1=\"150\" x2=\"98\" y2=\"115\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"202\" y1=\"115\" x2=\"202\" y2=\"150\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"92\" y=\"136\" text-anchor=\"end\" class=\"to\">I</text><text x=\"208\" y=\"136\" text-anchor=\"start\" class=\"to\">I</text><circle cx=\"150\" cy=\"80\" r=\"4.5\" class=\"dot\"/><text x=\"158\" y=\"84\" text-anchor=\"start\" class=\"tn\">O</text><line x1=\"150\" y1=\"80\" x2=\"178.3\" y2=\"51.7\" class=\"m d\"/><text x=\"158\" y=\"58\" text-anchor=\"end\" class=\"tn\">R</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tn\">I = 10 A, R = 5 cm</text><text x=\"150\" y=\"165\" text-anchor=\"middle\" class=\"ts\">long parts</text></svg>",
      "cap": "Two long straight parts joined by a semicircle; O is its centre"
    }
  ],
  "stuck": [
    {
      "move": "Draw axes and use unit vectors",
      "how": "Put the directions on $x$, $y$ and $z$ and work out the cross product with $\\hat i$, $\\hat j$, $\\hat k$. It is slower than a hand rule but never wrong.",
      "eg": "An electron moving along $+x$ in a field along $+y$: $\\hat i \\times \\hat j = \\hat k$, and the charge is negative, so the force is along $-z$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"87\" y1=\"90\" x2=\"150\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"83\" x2=\"80\" y2=\"22\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"80\" cy=\"90\" r=\"6\" class=\"fw\"/><circle cx=\"80\" cy=\"90\" r=\"6\" class=\"k1\"/><circle cx=\"80\" cy=\"90\" r=\"2\" class=\"ink\"/><text x=\"154\" y=\"94\" text-anchor=\"start\" class=\"tn\">x (v)</text><text x=\"86\" y=\"24\" text-anchor=\"start\" class=\"tn\">y (B)</text><text x=\"72\" y=\"112\" text-anchor=\"start\" class=\"ts\">z: out of page</text><text x=\"200\" y=\"40\" text-anchor=\"start\" class=\"tn\">î × ĵ = k̂</text><text x=\"200\" y=\"60\" text-anchor=\"start\" class=\"ts\">electron: × (−1)</text><text x=\"200\" y=\"84\" text-anchor=\"start\" class=\"to\">F along −z</text><circle cx=\"210\" cy=\"110\" r=\"7\" class=\"fw\"/><circle cx=\"210\" cy=\"110\" r=\"7\" class=\"k1\"/><line x1=\"205.8\" y1=\"105.8\" x2=\"214.2\" y2=\"114.2\" class=\"k1\"/><line x1=\"205.8\" y1=\"114.2\" x2=\"214.2\" y2=\"105.8\" class=\"k1\"/><text x=\"222\" y=\"114\" text-anchor=\"start\" class=\"ts\">into page</text></svg>",
      "cap": "An electron along +x in a field along +y: force along −z"
    },
    {
      "move": "Split it into pieces",
      "how": "Break a complicated wire into straight parts and arcs, find each field, then add with directions.",
      "eg": "A wire bent into a semicircle with straight ends: the field at the centre is the semicircle's field plus the two straight parts' fields.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"30\" y1=\"100\" x2=\"30\" y2=\"42\" class=\"k w3\" marker-end=\"url(#ar)\"/><circle cx=\"55\" cy=\"40\" r=\"3.5\" class=\"dot\"/><text x=\"55\" y=\"32\" text-anchor=\"middle\" class=\"tn\">O</text><path d=\"M100 80 A25 25 0 0 1 150 80\" class=\"k w3\"/><circle cx=\"125\" cy=\"80\" r=\"3.5\" class=\"dot\"/><text x=\"125\" y=\"96\" text-anchor=\"middle\" class=\"tn\">O</text><line x1=\"230\" y1=\"42\" x2=\"230\" y2=\"100\" class=\"k w3\" marker-end=\"url(#ar)\"/><circle cx=\"205\" cy=\"40\" r=\"3.5\" class=\"dot\"/><text x=\"205\" y=\"32\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"80\" y=\"75\" text-anchor=\"middle\" class=\"tn\">+</text><text x=\"175\" y=\"75\" text-anchor=\"middle\" class=\"tn\">+</text><text x=\"40\" y=\"122\" text-anchor=\"middle\" class=\"ts\">μ₀I/4πR</text><text x=\"125\" y=\"122\" text-anchor=\"middle\" class=\"ts\">μ₀I/4R</text><text x=\"220\" y=\"122\" text-anchor=\"middle\" class=\"ts\">μ₀I/4πR</text></svg>",
      "cap": "Find each piece's field at O, then add"
    },
    {
      "move": "Use symmetry",
      "how": "Ask what stays the same when you rotate, slide or reflect the set-up. Symmetry gives the direction of the field and often a shortcut to its size.",
      "eg": "Half of an infinite straight wire, with the point level with its end, gives exactly half of $\\dfrac{\\mu_0 I}{2\\pi r}$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"100\" y1=\"10\" x2=\"100\" y2=\"75\" class=\"a w3\"/><line x1=\"100\" y1=\"75\" x2=\"100\" y2=\"140\" class=\"k w3\"/><line x1=\"100\" y1=\"75\" x2=\"160\" y2=\"75\" class=\"m d\"/><circle cx=\"160\" cy=\"75\" r=\"4.5\" class=\"dot\"/><text x=\"130\" y=\"70\" text-anchor=\"middle\" class=\"tn\">R</text><text x=\"168\" y=\"79\" text-anchor=\"start\" class=\"tn\">O</text><text x=\"108\" y=\"28\" text-anchor=\"start\" class=\"to\">top half</text><text x=\"108\" y=\"128\" text-anchor=\"start\" class=\"tn\">bottom half</text><text x=\"242\" y=\"100\" text-anchor=\"middle\" class=\"ts\">each half gives</text><text x=\"242\" y=\"118\" text-anchor=\"middle\" class=\"tn\">½ × μ₀I/2πR</text></svg>",
      "cap": "Mirror-image halves give equal shares of the field"
    },
    {
      "move": "Split the velocity",
      "how": "Resolve the velocity along and across the field. Each part behaves simply on its own.",
      "eg": "A proton at $60^\\circ$ to $\\vec B$: $v\\sin 60^\\circ$ sets the radius of the circle, $v\\cos 60^\\circ$ sets the pitch of the helix.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"60\" y1=\"112\" x2=\"108\" y2=\"28.9\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"112\" x2=\"108\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"108\" y1=\"112\" x2=\"108\" y2=\"30.9\" class=\"a d\" marker-end=\"url(#ao)\"/><circle cx=\"60\" cy=\"112\" r=\"8\" class=\"pos\"/><text x=\"60\" y=\"116.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"78\" y=\"68.4\" text-anchor=\"end\" class=\"tn\">v</text><text x=\"84\" y=\"130\" text-anchor=\"middle\" class=\"to\">v∥ = v cos 60°</text><text x=\"115\" y=\"74.4\" text-anchor=\"start\" class=\"to\">v⊥ = v sin 60°</text><line x1=\"170\" y1=\"140\" x2=\"280\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"286\" y=\"144\" text-anchor=\"start\" class=\"tn\">B</text></svg>",
      "cap": "Each part of the velocity does one simple thing"
    },
    {
      "move": "Try a special angle",
      "how": "Put the angle at $0^\\circ$ or $90^\\circ$ and see what your formula says. It must match what you know.",
      "eg": "In $\\tau = NIAB\\sin\\theta$: a loop facing the field ($\\theta = 0^\\circ$) has no torque; a loop edge-on to the field has the most.",
      "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"40\" y1=\"120\" x2=\"284\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M40 120 L46.1 113 L52.2 106.1 L58.3 99.3 L64.4 92.6 L70.6 86.2 L76.7 80 L82.8 74.1 L88.9 68.6 L95 63.4 L101.1 58.7 L107.2 54.5 L113.3 50.7 L119.4 47.5 L125.6 44.8 L131.7 42.7 L137.8 41.2 L143.9 40.3 L150 40 L156.1 40.3 L162.2 41.2 L168.3 42.7 L174.4 44.8 L180.6 47.5 L186.7 50.7 L192.8 54.5 L198.9 58.7 L205 63.4 L211.1 68.6 L217.2 74.1 L223.3 80 L229.4 86.2 L235.6 92.6 L241.7 99.3 L247.8 106.1 L253.9 113 L260 120\" class=\"k\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"120\" class=\"m d\"/><circle cx=\"150\" cy=\"40\" r=\"4\" class=\"dot\"/><text x=\"40\" y=\"136\" text-anchor=\"middle\" class=\"ts\">0°</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"ts\">90°</text><text x=\"260\" y=\"136\" text-anchor=\"middle\" class=\"ts\">180°</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"to\">θ = 90°: largest τ</text><text x=\"40\" y=\"154\" text-anchor=\"start\" class=\"ts\">θ = 0: loop faces B, τ = 0</text><text x=\"46\" y=\"18\" text-anchor=\"start\" class=\"tn\">τ</text><text x=\"290\" y=\"116\" text-anchor=\"end\" class=\"tn\">θ</text></svg>",
      "cap": "The torque follows sin θ: zero facing the field, largest edge-on"
    },
    {
      "move": "Use what is conserved",
      "how": "A magnetic field cannot change a particle's speed, so speed and kinetic energy are fixed while it moves in $\\vec B$. Get the speed from energy before it enters.",
      "eg": "A charge accelerated through a voltage $V$: $qV = \\dfrac{1}{2}mv^2$ gives $v$, then $r = \\dfrac{mv}{qB} = \\dfrac{\\sqrt{2mqV}}{qB}$.",
      "fig": "<svg viewBox=\"0 0 300 165\"><text x=\"122\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"144\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"166\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"188\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"210\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"232\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"276\" y=\"24\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"122\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"144\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"166\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"188\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"210\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"232\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"276\" y=\"46\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"144\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"166\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"188\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"210\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"232\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"276\" y=\"68\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"90\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"276\" y=\"90\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"144\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"166\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"188\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"210\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"232\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"276\" y=\"112\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"122\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"144\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"166\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"188\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"210\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"232\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"254\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><text x=\"276\" y=\"134\" text-anchor=\"middle\" class=\"ts\">×</text><line x1=\"100\" y1=\"15\" x2=\"100\" y2=\"145\" class=\"m d\"/><line x1=\"20\" y1=\"95\" x2=\"20\" y2=\"145\" class=\"r w3\"/><line x1=\"60\" y1=\"95\" x2=\"60\" y2=\"145\" class=\"k w3\"/><text x=\"20\" y=\"88\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"60\" y=\"88\" text-anchor=\"middle\" class=\"tn\">−</text><circle cx=\"30\" cy=\"120\" r=\"6\" class=\"pos\"/><text x=\"30\" y=\"124.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"38\" y1=\"120\" x2=\"88\" y2=\"120\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M90 120 A40 40 0 0 0 90 40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"40\" y=\"70\" text-anchor=\"middle\" class=\"tn\">V</text><text x=\"146\" y=\"84\" text-anchor=\"start\" class=\"ts\">speed stays v</text><text x=\"40\" y=\"160\" text-anchor=\"middle\" class=\"to\">qV = ½mv²</text><text x=\"200\" y=\"160\" text-anchor=\"middle\" class=\"to\">then r = mv/qB</text></svg>",
      "cap": "Get the speed from energy first; B then only bends the path"
    }
  ],
  "checks": [
    "For a negative charge such as an electron, reverse the force direction you get for a positive charge.",
    "The angle in $\\tau = NIAB\\sin\\theta$ is between the normal to the loop and $\\vec B$, not between the plane and $\\vec B$.",
    "Use turns per metre $n$ in the solenoid field $\\mu_0 nI$, but the total turns $N$ at the centre of a coil, $\\dfrac{\\mu_0 NI}{2R}$.",
    "A magnetic force alone never changes the speed: if your answer has the speed changing in a pure magnetic field, look again."
  ],
  "life": {
    "examples": [
      {
        "title": "Torque on a current loop",
        "q": "A rectangular coil of $100$ turns, $2$ cm by $1.5$ cm, carries a current of $0.5$ A in a uniform magnetic field of $0.1$ T. Find the largest torque on it.",
        "life": "The small motor in a battery-run toy car turns because its current-carrying coil sits between the poles of a permanent magnet.",
        "solve": "The real thing says: a loop in a field is turned, not pushed along. Prove it: the two sides across the field feel equal and opposite forces, so the net force is zero, but the forces act along different lines and form a couple. $\\tau = NIAB\\sin\\theta$ is largest when the plane of the coil lies along $\\vec B$ ($\\theta = 90^\\circ$): $\\tau = 100 \\times 0.5 \\times 3 \\times 10^{-4} \\times 0.1 = 1.5 \\times 10^{-3}$ N m.",
        "cap": "Opposite forces on the two sides make the coil turn about its axis",
        "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"15\" y=\"40\" width=\"45\" height=\"90\" class=\"fs\"/><rect x=\"15\" y=\"40\" width=\"45\" height=\"90\" class=\"k1\"/><rect x=\"240\" y=\"40\" width=\"45\" height=\"90\" class=\"fs\"/><rect x=\"240\" y=\"40\" width=\"45\" height=\"90\" class=\"k1\"/><text x=\"37\" y=\"90\" text-anchor=\"middle\" class=\"tn\">N</text><text x=\"262\" y=\"90\" text-anchor=\"middle\" class=\"tn\">S</text><line x1=\"65\" y1=\"30\" x2=\"235\" y2=\"30\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"65\" y1=\"140\" x2=\"235\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"ts\">B</text><rect x=\"100\" y=\"50\" width=\"100\" height=\"70\" class=\"k w3\"/><line x1=\"150\" y1=\"42\" x2=\"150\" y2=\"128\" class=\"m d\"/><line x1=\"100\" y1=\"102\" x2=\"100\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"200\" y1=\"68\" x2=\"200\" y2=\"100\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"108\" y=\"92\" text-anchor=\"start\" class=\"to\">I</text><text x=\"192\" y=\"92\" text-anchor=\"end\" class=\"to\">I</text><circle cx=\"80\" cy=\"85\" r=\"7\" class=\"fw\"/><circle cx=\"80\" cy=\"85\" r=\"7\" class=\"k1\"/><line x1=\"75.8\" y1=\"80.8\" x2=\"84.2\" y2=\"89.2\" class=\"k1\"/><line x1=\"75.8\" y1=\"89.2\" x2=\"84.2\" y2=\"80.8\" class=\"k1\"/><circle cx=\"220\" cy=\"85\" r=\"7\" class=\"fw\"/><circle cx=\"220\" cy=\"85\" r=\"7\" class=\"k1\"/><circle cx=\"220\" cy=\"85\" r=\"2\" class=\"ink\"/><text x=\"80\" y=\"108\" text-anchor=\"middle\" class=\"tn\">F</text><text x=\"220\" y=\"108\" text-anchor=\"middle\" class=\"tn\">F</text><text x=\"150\" y=\"165\" text-anchor=\"middle\" class=\"ts\">Equal, opposite forces: a couple turns the coil</text></svg>"
      },
      {
        "title": "Force on a current in a magnetic field",
        "q": "A coil whose wire has a total length of $4.0$ m sits in a radial magnetic field of $1.0$ T, at right angles to the wire everywhere. Find the force on the coil when the current is $0.5$ A. What happens when the current reverses?",
        "life": "In a loudspeaker, the sound signal is a current that keeps changing direction in a coil sitting in a magnet's field. The coil is fixed to the cone, so the cone is pushed back and forth and moves the air.",
        "solve": "The real thing says: reverse the current and the push reverses. Prove it: on each bit of wire $\\vec F = I\\vec l \\times \\vec B$. Every bit is at right angles to $\\vec B$, and the forces all point along the axis, so they add: $F = IlB = 0.5 \\times 4.0 \\times 1.0 = 2.0$ N. Reversing $I$ reverses $\\vec F$, so an alternating current makes the cone vibrate.",
        "cap": "Current across a radial field: the push is along the axis, towards the cone here",
        "fig": "<svg viewBox=\"0 0 300 178\"><rect x=\"30\" y=\"30\" width=\"10\" height=\"120\" class=\"fs\"/><rect x=\"30\" y=\"30\" width=\"10\" height=\"120\" class=\"k1\"/><rect x=\"40\" y=\"30\" width=\"80\" height=\"25\" class=\"fs\"/><rect x=\"40\" y=\"30\" width=\"80\" height=\"25\" class=\"k1\"/><rect x=\"40\" y=\"75\" width=\"80\" height=\"30\" class=\"fs\"/><rect x=\"40\" y=\"75\" width=\"80\" height=\"30\" class=\"k1\"/><rect x=\"40\" y=\"125\" width=\"80\" height=\"25\" class=\"fs\"/><rect x=\"40\" y=\"125\" width=\"80\" height=\"25\" class=\"k1\"/><text x=\"80\" y=\"95\" text-anchor=\"middle\" class=\"tn\">N</text><text x=\"80\" y=\"47\" text-anchor=\"middle\" class=\"tn\">S</text><text x=\"80\" y=\"142\" text-anchor=\"middle\" class=\"tn\">S</text><line x1=\"70\" y1=\"74\" x2=\"70\" y2=\"57\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"106\" x2=\"70\" y2=\"123\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"62\" y=\"69\" text-anchor=\"end\" class=\"ts\">B</text><circle cx=\"105\" cy=\"65\" r=\"6\" class=\"fw\"/><circle cx=\"105\" cy=\"65\" r=\"6\" class=\"k1\"/><line x1=\"101.4\" y1=\"61.4\" x2=\"108.6\" y2=\"68.6\" class=\"k1\"/><line x1=\"101.4\" y1=\"68.6\" x2=\"108.6\" y2=\"61.4\" class=\"k1\"/><circle cx=\"105\" cy=\"115\" r=\"6\" class=\"fw\"/><circle cx=\"105\" cy=\"115\" r=\"6\" class=\"k1\"/><circle cx=\"105\" cy=\"115\" r=\"2\" class=\"ink\"/><line x1=\"111\" y1=\"65\" x2=\"150\" y2=\"65\" class=\"k1\"/><line x1=\"111\" y1=\"115\" x2=\"150\" y2=\"115\" class=\"k1\"/><path d=\"M150 65 L245 25 M150 115 L245 155\" class=\"k1\"/><line x1=\"245\" y1=\"25\" x2=\"245\" y2=\"155\" class=\"m d\"/><line x1=\"150\" y1=\"90\" x2=\"200\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"206\" y=\"94\" text-anchor=\"start\" class=\"to\">F</text><text x=\"262\" y=\"94\" text-anchor=\"start\" class=\"ts\">cone</text><text x=\"80\" y=\"172\" text-anchor=\"middle\" class=\"ts\">magnet</text><text x=\"185\" y=\"172\" text-anchor=\"middle\" class=\"ts\">coil on the cone</text></svg>"
      },
      {
        "title": "Field inside a long solenoid",
        "q": "A long solenoid has $2000$ turns per metre. What current is needed to make a field of $1.5$ T inside it? ($\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A)",
        "life": "The MRI scanner in a hospital has a large superconducting coil around the tunnel where the patient lies. It carries hundreds of amperes and makes a steady, even field, commonly $1.5$ T (many scanners use $3$ T).",
        "solve": "The real thing says: a long coil gives a strong, even field inside, set by the turns per metre and the current. Prove it: $B = \\mu_0 nI$, so $I = \\dfrac{B}{\\mu_0 n} = \\dfrac{1.5}{4\\pi \\times 10^{-7} \\times 2000} \\approx 600$ A. That is why the coil is superconducting: in an ordinary copper coil, such a current would waste a huge amount of power as heat.",
        "cap": "Many turns around the tunnel: an even field along the axis",
        "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"20\" y=\"112\" width=\"260\" height=\"8\" class=\"fs\"/><rect x=\"20\" y=\"112\" width=\"260\" height=\"8\" class=\"k1\"/><ellipse cx=\"60\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"75\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"90\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"105\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"120\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"135\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"150\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"165\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"180\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"195\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"210\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"225\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><ellipse cx=\"240\" cy=\"80\" rx=\"8\" ry=\"45\" class=\"k1\"/><line x1=\"50\" y1=\"80\" x2=\"252\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"258\" y=\"84\" text-anchor=\"start\" class=\"to\">B</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tg\">B = μ₀nI ≈ 1.5 T inside</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">patient table</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">n = 2000 turns per metre, I ≈ 600 A</text></svg>"
      }
    ]
  }
};
