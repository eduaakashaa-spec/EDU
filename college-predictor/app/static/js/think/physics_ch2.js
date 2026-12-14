/* Physics Studio (Class 12), Chapter 2 Electrostatic Potential and Capacitance: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: k = 9 x 10^9 N m^2 C^-2, epsilon_0 = 8.85 x 10^-12 C^2 N^-1 m^-2, e = 1.6 x 10^-19 C (the same values as the chapter's lesson page). */
window.TK = {
  "studio": "physics",
  "id": "ch2",
  "model": {
    "name": "Height, signs, what is fixed, energy",
    "idea": "Think of potential as a height map for charges: a scalar you add with signs, with the field always pointing downhill. For capacitors, first decide what stays fixed (the charge or the voltage), then follow the energy.",
    "steps": [
      {
        "k": "Scalar or vector?",
        "ask": "Am I asked for a potential or an energy (add with signs), or for a field or a force (add as arrows)?",
        "tip": "Potential and potential energy have no direction, so there are no components to resolve. But every charge keeps its sign."
      },
      {
        "k": "Fix the zero and the signs",
        "ask": "Where is the potential taken as zero, and what is the sign of each charge?",
        "tip": "Take $V = 0$ at infinity unless told otherwise. Put the sign of $q$ into $kq/r$: a negative charge gives a negative potential."
      },
      {
        "k": "Use energy, not the path",
        "ask": "Can I go straight from the start to the end with energy, instead of following the path?",
        "tip": "The work done by the field is $q(V_A - V_B)$ by any path. The gain in kinetic energy equals this work."
      },
      {
        "k": "Decide what is fixed",
        "ask": "Is the battery still connected (voltage fixed) or removed (charge fixed)? Is some charge trapped on isolated plates?",
        "tip": "Battery on: $V$ stays. Battery off: $Q$ stays. When capacitors are joined, the total charge on an isolated set of plates is conserved."
      },
      {
        "k": "Reduce the network",
        "ask": "Which capacitors carry the same charge (series) and which have the same voltage (parallel)?",
        "tip": "Reduce one step at a time to a single $C$, then work backwards to find each $Q$ and each $V$."
      },
      {
        "k": "Check it",
        "ask": "Do the units come out right, and does a simple case give back a known answer?",
        "tip": "Put $K = 1$ or remove a slab: you must get back $C = \\varepsilon_0 A/d$. Energy is lost, never gained, when charge is shared."
      }
    ],
    "cues": [
      [
        "the battery is disconnected, then something is changed",
        "the charge $Q$ stays the same; use $U = \\dfrac{Q^2}{2C}$"
      ],
      [
        "the battery stays connected",
        "the voltage $V$ stays the same; use $U = \\dfrac{1}{2}CV^2$, and the battery supplies or takes back charge"
      ],
      [
        "speed of a charge after it moves between two points",
        "energy conservation: gain in kinetic energy $= q(V_A - V_B)$"
      ],
      [
        "work done along an equipotential or round a closed path",
        "zero, with no calculation"
      ],
      [
        "a slab placed between the plates",
        "think of layers in series: $C = \\dfrac{\\varepsilon_0 A}{d - t + t/K}$ (a metal slab acts as $K \\to \\infty$)"
      ],
      [
        "two charged capacitors or conductors are joined",
        "they reach one common potential, the total charge is conserved, and some energy is lost as heat"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 185\"><line x1=\"10\" y1=\"100\" x2=\"290\" y2=\"100\" class=\"m d\"/><text x=\"288\" y=\"92\" text-anchor=\"end\" class=\"ts\">V = 0</text><path d=\"M10 96 C50 92 70 25 90 25 C110 25 125 95 150 100 C175 105 190 160 210 160 C230 160 250 108 290 104\" class=\"k\"/><circle cx=\"90\" cy=\"100\" r=\"9\" class=\"pos\"/><text x=\"90\" y=\"104.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"210\" cy=\"100\" r=\"9\" class=\"neg\"/><text x=\"210\" y=\"104.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"90\" y=\"15\" text-anchor=\"middle\" class=\"tr\">+q: hill</text><text x=\"210\" y=\"180\" text-anchor=\"middle\" class=\"tn\">−q: pit</text><circle cx=\"118\" cy=\"60.6\" r=\"5\" class=\"dot\"/><line x1=\"129\" y1=\"55\" x2=\"142.5\" y2=\"81.8\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"149\" y=\"72\" text-anchor=\"start\" class=\"to\">E: downhill</text><text x=\"110\" y=\"56\" text-anchor=\"end\" class=\"tr\">+</text></svg>",
    "cap": "Potential as height: + charges are hills, − charges are pits, and E points downhill"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why is the electric field always at right angles to an equipotential surface?",
      "hint": "Move a small test charge a short distance along the surface. How much work is needed, given that the potential does not change? What would a field component along the surface do to that work?",
      "answer": "Moving a charge $q$ along the surface needs no work, because the potential is the same everywhere on it ($W = q\\,\\Delta V = 0$). If the field had a component along the surface, that component would do work on the charge as it moved. So the field has no component along the surface: it is perpendicular to it, pointing towards lower potential.",
      "fig": "<svg viewBox=\"0 0 290 180\"><circle cx=\"95\" cy=\"90\" r=\"38\" class=\"m d\"/><circle cx=\"95\" cy=\"90\" r=\"66\" class=\"m d\"/><line x1=\"109\" y1=\"90\" x2=\"177\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"102\" y1=\"102.1\" x2=\"136\" y2=\"161\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"88\" y1=\"102.1\" x2=\"54\" y2=\"161\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"81\" y1=\"90\" x2=\"13\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"88\" y1=\"77.9\" x2=\"54\" y2=\"19\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"102\" y1=\"77.9\" x2=\"136\" y2=\"19\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"95\" cy=\"90\" r=\"11\" class=\"pos\"/><text x=\"95\" y=\"94.5\" text-anchor=\"middle\" class=\"tw\">+</text><path d=\"M161 82 H169 V90\" class=\"k1\"/><path d=\"M161 90 A66 66 0 0 0 152.9 58.4\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"172\" y=\"44\" text-anchor=\"start\" class=\"to\">move along it:</text><text x=\"172\" y=\"60\" text-anchor=\"start\" class=\"to\">W = qΔV = ?</text><text x=\"145\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Dashed circles: equipotential surfaces</text></svg>",
      "cap": "Field lines cross the equipotentials at right angles"
    },
    {
      "type": "flaw",
      "q": "A student says: \"At the midpoint of a $+q$ and $-q$ pair the potential is zero, so the electric field there is also zero, and a charge placed there feels no force.\" Where is the flaw?",
      "hint": "The field is related to how fast the potential changes, not to its value. On a hill, can you stand at sea level on a slope?",
      "answer": "Zero potential does not mean zero field. The field is the downhill slope of the potential, $E = -dV/dr$, not its value. At the midpoint, the field of $+q$ points away from it, towards $-q$, and the field of $-q$ also points towards $-q$. The two add, so the field is not zero and a charge there feels a force along the line towards $-q$ (for a positive test charge).",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"10\" y1=\"85\" x2=\"280\" y2=\"85\" class=\"m\"/><path d=\"M14 72 C50 66 66 46 72 15\" class=\"k1\"/><path d=\"M95 15 C120 60 170 110 195 155\" class=\"k\"/><path d=\"M218 155 C224 124 240 104 276 98\" class=\"k1\"/><circle cx=\"80\" cy=\"85\" r=\"11\" class=\"pos\"/><text x=\"80\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"210\" cy=\"85\" r=\"11\" class=\"neg\"/><text x=\"210\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"80\" y=\"113\" text-anchor=\"middle\" class=\"tr\">+q</text><text x=\"210\" y=\"113\" text-anchor=\"middle\" class=\"tn\">−q</text><circle cx=\"145\" cy=\"85\" r=\"4.5\" class=\"dot\"/><line x1=\"128\" y1=\"128\" x2=\"142\" y2=\"92\" class=\"m d\"/><text x=\"115\" y=\"142\" text-anchor=\"middle\" class=\"to\">V = 0 at M</text><text x=\"285\" y=\"30\" text-anchor=\"end\" class=\"ts\">graph of V along the line</text><text x=\"145\" y=\"170\" text-anchor=\"middle\" class=\"ts\">Is a steep slope a zero field?</text></svg>",
      "cap": "V is zero at M, but the graph of V is steep there"
    },
    {
      "type": "whatif",
      "q": "A parallel-plate capacitor is charged and the battery is removed. The plates are then pulled apart to twice the gap. What happens to $C$, $Q$, $V$, the field between the plates and the stored energy? Where does any extra energy come from?",
      "hint": "Once the battery is removed, which quantity cannot change? Which of the formulas for the field contains the gap $d$, and which does not?",
      "answer": "$Q$ stays the same because the charge has nowhere to go. $C = \\varepsilon_0 A/d$ halves, so $V = Q/C$ doubles. The field $E = \\sigma/\\varepsilon_0 = Q/(\\varepsilon_0 A)$ does not change. The energy $U = Q^2/2C$ doubles. The extra energy comes from the work you do pulling the plates apart against their attraction.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"50\" y1=\"30\" x2=\"50\" y2=\"120\" class=\"r w4\"/><line x1=\"85\" y1=\"30\" x2=\"85\" y2=\"120\" class=\"k w4\"/><text x=\"50\" y=\"22\" text-anchor=\"middle\" class=\"tr\">+Q</text><text x=\"85\" y=\"22\" text-anchor=\"middle\" class=\"tn\">−Q</text><path d=\"M50 133H85 M50 129v8 M85 129v8\" class=\"m\"/><text x=\"67.5\" y=\"147\" text-anchor=\"middle\" class=\"tn\">d</text><line x1=\"100\" y1=\"75\" x2=\"152\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"126\" y=\"64\" text-anchor=\"middle\" class=\"to\">pull apart</text><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"120\" class=\"r w4\"/><line x1=\"240\" y1=\"30\" x2=\"240\" y2=\"120\" class=\"k w4\"/><text x=\"170\" y=\"22\" text-anchor=\"middle\" class=\"tr\">+Q</text><text x=\"240\" y=\"22\" text-anchor=\"middle\" class=\"tn\">−Q</text><path d=\"M170 133H240 M170 129v8 M240 129v8\" class=\"m\"/><text x=\"205\" y=\"147\" text-anchor=\"middle\" class=\"tn\">2d</text><text x=\"145\" y=\"162\" text-anchor=\"middle\" class=\"ts\">Battery removed before pulling</text></svg>",
      "cap": "Same charge, twice the gap, no battery"
    },
    {
      "type": "predict",
      "q": "A capacitor is charged and the battery is removed. A dielectric slab is held near the edge of the gap. Predict: is the slab pulled into the gap or pushed out?",
      "hint": "With $Q$ fixed, how does the stored energy $Q^2/2C$ change as more of the slab enters? Which way does a system move by itself: towards higher or lower energy?",
      "answer": "It is pulled in. As the slab enters, $C$ increases, so with $Q$ fixed the energy $Q^2/2C$ decreases. A system moves by itself towards lower energy, so the slab is drawn into the gap. In terms of forces: the field near the edge polarises the slab, and its induced charges are attracted by the opposite charges on the nearby plates.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"40\" y1=\"50\" x2=\"170\" y2=\"50\" class=\"r w4\"/><line x1=\"40\" y1=\"120\" x2=\"170\" y2=\"120\" class=\"k w4\"/><text x=\"105\" y=\"40\" text-anchor=\"middle\" class=\"tr\">+ + + + + + +</text><text x=\"105\" y=\"140\" text-anchor=\"middle\" class=\"tn\">− − − − − − −</text><line x1=\"70\" y1=\"56\" x2=\"70\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"105\" y1=\"56\" x2=\"105\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"56\" x2=\"140\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M172 56 C192 70 192 100 172 114\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"205\" y=\"68\" width=\"65\" height=\"34\" class=\"fn\"/><rect x=\"205\" y=\"68\" width=\"65\" height=\"34\" class=\"k1\"/><text x=\"237\" y=\"90\" text-anchor=\"middle\" class=\"tn\">K</text><line x1=\"232\" y1=\"58\" x2=\"196\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"240\" y=\"46\" text-anchor=\"middle\" class=\"to\">pulled in?</text><line x1=\"232\" y1=\"112\" x2=\"268\" y2=\"112\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"236\" y=\"130\" text-anchor=\"middle\" class=\"to\">or pushed out?</text><text x=\"145\" y=\"163\" text-anchor=\"middle\" class=\"ts\">Battery removed: Q fixed</text></svg>",
      "cap": "A slab held at the edge of a charged capacitor"
    },
    {
      "type": "compare",
      "q": "Compare the effect on capacitance of a metal slab and of a dielectric slab, each of thickness $t$ (less than the gap $d$), placed parallel to the plates.",
      "hint": "What is the field inside a conductor in equilibrium? What is the field inside a dielectric? Which one leaves a smaller \"effective gap\"?",
      "answer": "Both increase $C$. In the dielectric the field is reduced to $E_0/K$, so $C = \\dfrac{\\varepsilon_0 A}{d - t + t/K}$. In the metal the field is zero, so only the air gap $d - t$ counts and $C = \\dfrac{\\varepsilon_0 A}{d - t}$, which is larger. The metal behaves like a dielectric with $K \\to \\infty$. In both cases the position of the slab inside the gap does not matter.",
      "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"25\" y=\"65\" width=\"100\" height=\"40\" class=\"fn\"/><rect x=\"25\" y=\"65\" width=\"100\" height=\"40\" class=\"k1\"/><line x1=\"25\" y1=\"30\" x2=\"125\" y2=\"30\" class=\"r w4\"/><line x1=\"25\" y1=\"130\" x2=\"125\" y2=\"130\" class=\"k w4\"/><line x1=\"45\" y1=\"35\" x2=\"45\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"75\" y1=\"35\" x2=\"75\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"45\" y1=\"110\" x2=\"45\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"75\" y1=\"110\" x2=\"75\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"105\" y1=\"110\" x2=\"105\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"45\" y1=\"70\" x2=\"45\" y2=\"100\" class=\"k1 d\" marker-end=\"url(#ar)\"/><text x=\"85\" y=\"90\" text-anchor=\"middle\" class=\"tn\">E₀/K</text><rect x=\"165\" y=\"65\" width=\"100\" height=\"40\" class=\"fs\"/><rect x=\"165\" y=\"65\" width=\"100\" height=\"40\" class=\"k1\"/><line x1=\"165\" y1=\"30\" x2=\"265\" y2=\"30\" class=\"r w4\"/><line x1=\"165\" y1=\"130\" x2=\"265\" y2=\"130\" class=\"k w4\"/><line x1=\"185\" y1=\"35\" x2=\"185\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"215\" y1=\"35\" x2=\"215\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"245\" y1=\"35\" x2=\"245\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"185\" y1=\"110\" x2=\"185\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"215\" y1=\"110\" x2=\"215\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"245\" y1=\"110\" x2=\"245\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"215\" y=\"90\" text-anchor=\"middle\" class=\"tn\">E = 0</text><text x=\"75\" y=\"150\" text-anchor=\"middle\" class=\"ts\">dielectric slab</text><text x=\"215\" y=\"150\" text-anchor=\"middle\" class=\"ts\">metal slab</text><text x=\"145\" y=\"170\" text-anchor=\"middle\" class=\"ts\">Which leaves the smaller effective gap?</text></svg>",
      "cap": "Air: E₀. Dielectric: E₀/K. Metal: zero."
    },
    {
      "type": "why",
      "q": "The field inside a charged hollow metal sphere is zero. Why is the potential inside not zero as well?",
      "hint": "The field is the slope of the potential. If the slope is zero everywhere inside, what can you say about the potential from one point to the next?",
      "answer": "Since $E = -dV/dr = 0$ inside, the potential does not change from point to point inside. So it keeps the value it has at the surface, $kQ/R$. A zero slope means a flat region, not zero height. The potential is zero only at infinity, where we chose it to be.",
      "fig": "<svg viewBox=\"0 0 290 170\"><circle cx=\"120\" cy=\"85\" r=\"58\" class=\"fs\"/><circle cx=\"120\" cy=\"85\" r=\"58\" class=\"k\"/><circle cx=\"178\" cy=\"85\" r=\"7\" class=\"pos\"/><text x=\"178\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"161.01219330881975\" cy=\"126.01219330881975\" r=\"7\" class=\"pos\"/><text x=\"161.01219330881975\" y=\"130.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"120\" cy=\"143\" r=\"7\" class=\"pos\"/><text x=\"120\" y=\"147.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"78.98780669118025\" cy=\"126.01219330881976\" r=\"7\" class=\"pos\"/><text x=\"78.98780669118025\" y=\"130.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"62\" cy=\"85\" r=\"7\" class=\"pos\"/><text x=\"62\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"78.98780669118023\" cy=\"43.987806691180246\" r=\"7\" class=\"pos\"/><text x=\"78.98780669118023\" y=\"48.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"119.99999999999999\" cy=\"27\" r=\"7\" class=\"pos\"/><text x=\"119.99999999999999\" y=\"31.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"161.01219330881975\" cy=\"43.98780669118023\" r=\"7\" class=\"pos\"/><text x=\"161.01219330881975\" y=\"48.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"188\" y1=\"85\" x2=\"218\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"52\" y1=\"85\" x2=\"22\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"120\" y=\"68\" text-anchor=\"middle\" class=\"tg\">E = 0</text><circle cx=\"105\" cy=\"95\" r=\"4.5\" class=\"dot\"/><text x=\"113\" y=\"99\" text-anchor=\"start\" class=\"to\">P: V = ?</text><text x=\"285\" y=\"160\" text-anchor=\"end\" class=\"tn\">surface: V = kQ/R</text></svg>",
      "cap": "E is zero everywhere inside. Is V zero too?"
    },
    {
      "type": "real",
      "q": "Why is it safer to stay inside a car during a lightning storm, and why are delicate instruments often kept inside closed metal boxes?",
      "hint": "Think of a hollow conductor with nothing charged inside it. Where do the charges on a conductor sit, and what is the field in its cavity?",
      "answer": "Charges on a conductor settle on its outer surface, and the field inside an empty cavity of a conductor is zero, whatever happens outside. This is electrostatic shielding. The metal body of a car acts roughly like such a closed conductor, so a lightning current flows over the outside of the metal to the ground. A metal box protects instruments from outside electric fields in the same way. (The rubber tyres are not the reason.)"
    },
    {
      "type": "whatif",
      "q": "A charged capacitor is connected across an identical uncharged capacitor. Charge is conserved. What happens to the total stored energy?",
      "hint": "Write the energy as $Q^2/2C$ before joining. After joining, how much charge sits on each capacitor? Add the two energies.",
      "answer": "Before: $U = \\dfrac{Q^2}{2C}$. After joining, each capacitor holds $Q/2$, so the total is $2 \\times \\dfrac{(Q/2)^2}{2C} = \\dfrac{Q^2}{4C}$. Half the energy is lost. It goes as heat in the connecting wires (and some as electromagnetic radiation) while the charge flows. The loss does not depend on how small the wire resistance is.",
      "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"50\" y1=\"30\" x2=\"135\" y2=\"30\" class=\"k1\"/><line x1=\"135\" y1=\"30\" x2=\"152\" y2=\"16\" class=\"k1\"/><circle cx=\"156\" cy=\"30\" r=\"2.5\" class=\"ink\"/><line x1=\"156\" y1=\"30\" x2=\"240\" y2=\"30\" class=\"k1\"/><line x1=\"50\" y1=\"30\" x2=\"50\" y2=\"70\" class=\"k1\"/><line x1=\"50\" y1=\"80\" x2=\"50\" y2=\"120\" class=\"k1\"/><line x1=\"240\" y1=\"30\" x2=\"240\" y2=\"70\" class=\"k1\"/><line x1=\"240\" y1=\"80\" x2=\"240\" y2=\"120\" class=\"k1\"/><line x1=\"50\" y1=\"120\" x2=\"240\" y2=\"120\" class=\"k1\"/><line x1=\"36\" y1=\"70\" x2=\"64\" y2=\"70\" class=\"r w3\"/><line x1=\"36\" y1=\"80\" x2=\"64\" y2=\"80\" class=\"k w3\"/><line x1=\"226\" y1=\"70\" x2=\"254\" y2=\"70\" class=\"k w3\"/><line x1=\"226\" y1=\"80\" x2=\"254\" y2=\"80\" class=\"k w3\"/><text x=\"70\" y=\"66\" text-anchor=\"start\" class=\"tr\">+Q</text><text x=\"70\" y=\"94\" text-anchor=\"start\" class=\"tn\">−Q</text><text x=\"220\" y=\"79\" text-anchor=\"end\" class=\"ts\">uncharged</text><text x=\"30\" y=\"79\" text-anchor=\"end\" class=\"tn\">C</text><text x=\"260\" y=\"79\" text-anchor=\"start\" class=\"tn\">C</text><text x=\"145\" y=\"47\" text-anchor=\"middle\" class=\"ts\">switch</text><text x=\"145\" y=\"143\" text-anchor=\"middle\" class=\"ts\">Close the switch: what happens to the energy?</text></svg>",
      "cap": "A charged and an uncharged capacitor, about to be joined"
    }
  ],
  "worked": [
    {
      "title": "Slab inserted after the battery is removed",
      "level": "Board 3 marks · JEE Main",
      "q": "A parallel-plate capacitor has plates of area $0.04$ m² separated by $4$ mm of air. It is charged to $200$ V and the battery is then disconnected. A dielectric slab of thickness $2$ mm and dielectric constant $K = 4$ is now placed between the plates, parallel to them. Find the new capacitance, the new potential difference and the change in stored energy. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻².",
      "hard": "Three things change at once, and it is tempting to keep the voltage at $200$ V. The slab also fills only half the gap, so $C = K C_0$ does not apply.",
      "steps": [
        {
          "move": "Read",
          "think": "The battery is disconnected before the slab goes in. So the charge on the plates is trapped: $Q$ stays the same. The voltage is free to change.",
          "write": "Battery off: $Q$ fixed."
        },
        {
          "move": "Picture",
          "think": "Across the gap there is $2$ mm of air and $2$ mm of slab. The field in the air is $E_0$ and in the slab $E_0/K$. That is like two capacitors in series.",
          "write": "$C = \\dfrac{\\varepsilon_0 A}{d - t + t/K}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"70\" width=\"170\" height=\"45\" class=\"fn\"/><line x1=\"40\" y1=\"70\" x2=\"210\" y2=\"70\" class=\"m d\"/><line x1=\"40\" y1=\"25\" x2=\"210\" y2=\"25\" class=\"r w4\"/><line x1=\"40\" y1=\"115\" x2=\"210\" y2=\"115\" class=\"k w4\"/><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"65\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"125\" y1=\"30\" x2=\"125\" y2=\"65\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"65\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"82\" x2=\"80\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"125\" y1=\"82\" x2=\"125\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"170\" y1=\"82\" x2=\"170\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"220\" y=\"52\" text-anchor=\"start\" class=\"tn\">air: E₀</text><text x=\"220\" y=\"97\" text-anchor=\"start\" class=\"tn\">slab: E₀/4</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">Layers in series: C = ε₀A/(d − t + t/K)</text></svg>",
          "cap": "Two layers: like two capacitors in series"
        },
        {
          "move": "Do",
          "think": "First the original capacitance and charge, in SI units.",
          "write": "$C_0 = \\dfrac{8.85 \\times 10^{-12} \\times 0.04}{4 \\times 10^{-3}} = 8.85 \\times 10^{-11}$ F; $Q = C_0V_0 = 1.77 \\times 10^{-8}$ C"
        },
        {
          "move": "Do",
          "think": "Now the new capacitance. The bottom is $4 - 2 + 2/4 = 2.5$ mm. Since $Q$ is fixed, $V = Q/C$, so $V$ falls by the factor $2.5/4$.",
          "write": "$C = \\dfrac{8.85 \\times 10^{-12} \\times 0.04}{2.5 \\times 10^{-3}} = 1.416 \\times 10^{-10}$ F; $V = \\dfrac{Q}{C} = 125$ V"
        },
        {
          "move": "Do",
          "think": "Energy before and after. With $Q$ fixed, the energy falls by the same factor $0.625$.",
          "write": "$U_0 = \\dfrac{1}{2}C_0V_0^2 = 1.77 \\times 10^{-6}$ J; $U = \\dfrac{1}{2}QV = 1.106 \\times 10^{-6}$ J; decrease $= 6.6 \\times 10^{-7}$ J"
        },
        {
          "move": "Check",
          "think": "Check the voltage another way, from the fields. In air $E_0 = 200/0.004 = 5 \\times 10^4$ V/m, unchanged because $Q$ is unchanged. In the slab it is a quarter of that. Add field times thickness for each layer.",
          "write": "$5 \\times 10^4 \\times 0.002 + 1.25 \\times 10^4 \\times 0.002 = 100 + 25 = 125$ V ✓",
          "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"20\" y=\"30\" width=\"200\" height=\"34\" class=\"fo\"/><rect x=\"20\" y=\"30\" width=\"200\" height=\"34\" class=\"k1\"/><rect x=\"220\" y=\"30\" width=\"50\" height=\"34\" class=\"fn\"/><rect x=\"220\" y=\"30\" width=\"50\" height=\"34\" class=\"k1\"/><text x=\"120\" y=\"52\" text-anchor=\"middle\" class=\"to\">air: 100 V</text><text x=\"245\" y=\"52\" text-anchor=\"middle\" class=\"tn\">25 V</text><text x=\"120\" y=\"82\" text-anchor=\"middle\" class=\"ts\">5 × 10⁴ V/m × 2 mm</text><text x=\"245\" y=\"82\" text-anchor=\"middle\" class=\"ts\">slab</text><path d=\"M20 96H270 M20 92v8 M270 92v8\" class=\"m\"/><text x=\"145\" y=\"122\" text-anchor=\"middle\" class=\"tg\">Total: 100 + 25 = 125 V ✓</text></svg>",
          "cap": "Field times thickness, layer by layer"
        }
      ],
      "answer": "New capacitance $1.42 \\times 10^{-10}$ F (about $142$ pF, up from $88.5$ pF); new voltage $125$ V; the stored energy falls from $1.77 \\times 10^{-6}$ J to $1.11 \\times 10^{-6}$ J, a decrease of about $6.6 \\times 10^{-7}$ J (the slab is pulled in, so the field does work on it).",
      "carry": "Before any formula, decide what is fixed: battery off means $Q$, battery on means $V$. A partly filled gap is a set of layers in series, and adding field times thickness for each layer is a quick check.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"50\" y=\"63\" width=\"160\" height=\"45\" class=\"fn\"/><rect x=\"50\" y=\"63\" width=\"160\" height=\"45\" class=\"k1\"/><text x=\"130\" y=\"90\" text-anchor=\"middle\" class=\"tn\">slab: K = 4, 2 mm</text><line x1=\"50\" y1=\"40\" x2=\"210\" y2=\"40\" class=\"r w4\"/><line x1=\"50\" y1=\"130\" x2=\"210\" y2=\"130\" class=\"k w4\"/><text x=\"130\" y=\"28\" text-anchor=\"middle\" class=\"tr\">+Q</text><text x=\"130\" y=\"150\" text-anchor=\"middle\" class=\"tn\">−Q</text><path d=\"M228 40V130 M224 40h8 M224 130h8\" class=\"m\"/><text x=\"235\" y=\"89\" text-anchor=\"start\" class=\"tn\">4 mm</text><text x=\"290\" y=\"22\" text-anchor=\"end\" class=\"ts\">A = 0.04 m²</text><text x=\"150\" y=\"170\" text-anchor=\"middle\" class=\"ts\">Charged to 200 V, then the battery is removed</text></svg>",
      "cap": "Charged to 200 V, then the battery is removed and the slab put in"
    },
    {
      "title": "Energy stored in a capacitor and the energy density",
      "level": "NCERT text · JEE Main (CBSE 2025-26 asks the formulas, not this derivation)",
      "q": "Show that the energy stored in a capacitor of capacitance $C$ charged to a potential difference $V$ is $\\dfrac{1}{2}CV^2$. Hence show that the energy per unit volume in the field of a parallel-plate capacitor is $\\dfrac{1}{2}\\varepsilon_0E^2$.",
      "hard": "Students write $U = QV$, which is twice too big. The voltage is not $V$ all the time: it builds up from zero as the charge is added.",
      "steps": [
        {
          "move": "Picture",
          "think": "Charging is like carrying small bits of charge from one plate to the other. Early on the plates are almost uncharged, so each bit is easy to move. Later the voltage is higher and each bit costs more work.",
          "write": "At some moment the charge is $q$ and the voltage is $q/C$.",
          "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"120\" class=\"r w4\"/><line x1=\"190\" y1=\"30\" x2=\"190\" y2=\"120\" class=\"k w4\"/><path d=\"M186 26 C170 6 130 6 114 26\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"40\" text-anchor=\"middle\" class=\"to\">dq</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"tn\">V = q/C</text><text x=\"110\" y=\"140\" text-anchor=\"middle\" class=\"tr\">+q</text><text x=\"190\" y=\"140\" text-anchor=\"middle\" class=\"tn\">−q</text><text x=\"205\" y=\"66\" text-anchor=\"start\" class=\"ts\">each dq</text><text x=\"205\" y=\"81\" text-anchor=\"start\" class=\"ts\">costs more</text><text x=\"205\" y=\"96\" text-anchor=\"start\" class=\"ts\">as q grows</text></svg>",
          "cap": "Each new bit dq is carried against a bigger voltage"
        },
        {
          "move": "Plan",
          "think": "The voltage changes as the charge grows, so I cannot just multiply. I will add the work for each tiny bit $dq$.",
          "write": "Work to move $dq$: $dW = \\dfrac{q}{C}\\,dq$"
        },
        {
          "move": "Do",
          "think": "Add all the bits from $0$ to the final charge $Q$. This is the area of the triangle under the $V$ against $q$ line.",
          "write": "$U = \\displaystyle\\int_0^Q \\dfrac{q}{C}\\,dq = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV$",
          "fig": "<svg viewBox=\"0 0 300 170\"><polygon points=\"40,140 240,140 240,40\" class=\"fo\"/><polygon points=\"140,140 150,140 150,85 140,90\" class=\"fn\"/><path d=\"M140 140 V90 M150 140 V85\" class=\"k1\"/><line x1=\"40\" y1=\"140\" x2=\"240\" y2=\"40\" class=\"a\"/><line x1=\"240\" y1=\"40\" x2=\"240\" y2=\"140\" class=\"m d\"/><line x1=\"40\" y1=\"40\" x2=\"240\" y2=\"40\" class=\"m d\"/><line x1=\"40\" y1=\"140\" x2=\"282\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"14\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"48\" y=\"16\" text-anchor=\"start\" class=\"ts\">voltage</text><text x=\"286\" y=\"144\" text-anchor=\"start\" class=\"tn\">q</text><text x=\"34\" y=\"44\" text-anchor=\"end\" class=\"tn\">V</text><text x=\"240\" y=\"156\" text-anchor=\"middle\" class=\"tn\">Q</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"to\">dq</text><text x=\"130\" y=\"60\" text-anchor=\"middle\" class=\"to\">dW = (q/C) dq</text><text x=\"185\" y=\"128\" text-anchor=\"middle\" class=\"tg\">area = ½QV</text></svg>",
          "cap": "Total work = area of the triangle under the line"
        },
        {
          "move": "Idea",
          "think": "Where is this energy kept? Between the plates, in the field. For a parallel-plate capacitor, I can write $C$ and $V$ in terms of the field and the volume $Ad$.",
          "write": "$C = \\dfrac{\\varepsilon_0 A}{d}$, $V = Ed$",
          "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"60\" y=\"32\" width=\"160\" height=\"76\" class=\"fo\"/><line x1=\"60\" y1=\"30\" x2=\"220\" y2=\"30\" class=\"r w4\"/><line x1=\"60\" y1=\"110\" x2=\"220\" y2=\"110\" class=\"k w4\"/><line x1=\"95\" y1=\"36\" x2=\"95\" y2=\"104\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"36\" x2=\"140\" y2=\"104\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"185\" y1=\"36\" x2=\"185\" y2=\"104\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"74\" text-anchor=\"start\" class=\"tn\">E</text><path d=\"M45 30V110 M41 30h8 M41 110h8\" class=\"m\"/><text x=\"38\" y=\"74\" text-anchor=\"end\" class=\"tn\">d</text><text x=\"230\" y=\"64\" text-anchor=\"start\" class=\"ts\">volume</text><text x=\"230\" y=\"80\" text-anchor=\"start\" class=\"tn\">A × d</text><text x=\"140\" y=\"132\" text-anchor=\"middle\" class=\"ts\">Energy per volume: u = ½ε₀E²</text></svg>",
          "cap": "The energy is stored in the field between the plates"
        },
        {
          "move": "Do",
          "think": "Substitute, then divide by the volume between the plates.",
          "write": "$U = \\dfrac{1}{2}\\dfrac{\\varepsilon_0 A}{d}(Ed)^2 = \\dfrac{1}{2}\\varepsilon_0E^2 \\times Ad$, so $u = \\dfrac{U}{Ad} = \\dfrac{1}{2}\\varepsilon_0E^2$"
        },
        {
          "move": "Check",
          "think": "Units of $\\varepsilon_0E^2$: (C² N⁻¹ m⁻²)(N² C⁻²) gives N m⁻², which is J m⁻³, energy per volume. Good. And the factor one half matches the triangle under the graph.",
          "write": "$[\\varepsilon_0E^2] = $ N m⁻² $=$ J m⁻³ ✓"
        }
      ],
      "answer": "$U = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV$, and the energy density in the field is $u = \\dfrac{1}{2}\\varepsilon_0E^2$ (with a dielectric filling the gap, $\\dfrac{1}{2}K\\varepsilon_0E^2$).",
      "carry": "When a quantity builds up gradually, add small steps (or find the area under the graph) instead of multiplying final values. The half in $\\dfrac{1}{2}CV^2$ is the triangle.",
      "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"60\" y1=\"30\" x2=\"145\" y2=\"30\" class=\"k1\"/><line x1=\"158\" y1=\"30\" x2=\"240\" y2=\"30\" class=\"k1\"/><line x1=\"145\" y1=\"15\" x2=\"145\" y2=\"45\" class=\"r w3\"/><line x1=\"158\" y1=\"15\" x2=\"158\" y2=\"45\" class=\"k w3\"/><line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"110\" class=\"k1\"/><line x1=\"240\" y1=\"30\" x2=\"240\" y2=\"110\" class=\"k1\"/><line x1=\"60\" y1=\"110\" x2=\"146\" y2=\"110\" class=\"k1\"/><line x1=\"153\" y1=\"110\" x2=\"240\" y2=\"110\" class=\"k1\"/><line x1=\"146\" y1=\"98\" x2=\"146\" y2=\"122\" class=\"k1\"/><line x1=\"153\" y1=\"104\" x2=\"153\" y2=\"116\" class=\"k w3\"/><text x=\"138\" y=\"24\" text-anchor=\"end\" class=\"tr\">+Q</text><text x=\"165\" y=\"24\" text-anchor=\"start\" class=\"tn\">−Q</text><text x=\"152\" y=\"64\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"138\" y=\"102\" text-anchor=\"end\" class=\"tr\">+</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"tn\">V</text></svg>",
      "cap": "A cell charges the capacitor to a voltage V"
    },
    {
      "title": "Two charged spheres joined by a wire",
      "level": "JEE Main · HOTS",
      "q": "Two isolated metal spheres of radii $1$ cm and $3$ cm, far apart, are joined by a long thin wire. A total charge of $8$ nC is shared between them. Find the charge on each sphere, their common potential and the ratio of their surface charge densities. Take $k = 9 \\times 10^9$ N m² C⁻².",
      "hard": "It is tempting to think the bigger sphere has the bigger charge density, or that the charge is shared equally. The key fact is hidden in the word \"joined\".",
      "steps": [
        {
          "move": "Read",
          "think": "Joined by a wire means charge flows until there is no reason to flow any more, that is, until both spheres are at the same potential. Far apart means each sphere behaves as if alone.",
          "write": "Same potential: $\\dfrac{kq_1}{R_1} = \\dfrac{kq_2}{R_2}$; $q_1 + q_2 = 8$ nC."
        },
        {
          "move": "Recall",
          "think": "The potential of an isolated conducting sphere is $kq/R$. So equal potentials need the charges in the ratio of the radii.",
          "write": "$\\dfrac{q_1}{q_2} = \\dfrac{R_1}{R_2} = \\dfrac{1}{3}$"
        },
        {
          "move": "Do",
          "think": "Split $8$ nC in the ratio $1 : 3$.",
          "write": "$q_1 = 2$ nC, $q_2 = 6$ nC"
        },
        {
          "move": "Do",
          "think": "The common potential, from either sphere. Convert to coulombs and metres.",
          "write": "$V = \\dfrac{9 \\times 10^9 \\times 2 \\times 10^{-9}}{0.01} = 1800$ V",
          "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"70\" y1=\"65\" x2=\"190\" y2=\"65\" class=\"k1\"/><circle cx=\"60\" cy=\"65\" r=\"10\" class=\"fo\"/><circle cx=\"60\" cy=\"65\" r=\"10\" class=\"k\"/><circle cx=\"220\" cy=\"65\" r=\"30\" class=\"fo\"/><circle cx=\"220\" cy=\"65\" r=\"30\" class=\"k\"/><text x=\"60\" y=\"100\" text-anchor=\"middle\" class=\"to\">2 nC</text><text x=\"220\" y=\"115\" text-anchor=\"middle\" class=\"to\">6 nC</text><text x=\"130\" y=\"57\" text-anchor=\"middle\" class=\"ts\">wire</text><text x=\"60\" y=\"30\" text-anchor=\"middle\" class=\"tg\">V = 1800 V</text><text x=\"220\" y=\"22\" text-anchor=\"middle\" class=\"tg\">V = 1800 V</text></svg>",
          "cap": "Joined spheres share one potential, not one charge"
        },
        {
          "move": "Reason",
          "think": "Charge density is charge over area $4\\pi R^2$. The charge goes as $R$, the area as $R^2$, so the density goes as $1/R$: the small sphere has the larger density.",
          "write": "$\\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{q_1/R_1^2}{q_2/R_2^2} = \\dfrac{2/1}{6/9} = 3 = \\dfrac{R_2}{R_1}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"70\" cy=\"70\" r=\"10\" class=\"fs\"/><circle cx=\"70\" cy=\"70\" r=\"10\" class=\"k\"/><circle cx=\"215\" cy=\"70\" r=\"30\" class=\"fs\"/><circle cx=\"215\" cy=\"70\" r=\"30\" class=\"k\"/><line x1=\"82\" y1=\"70\" x2=\"124\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"58\" y1=\"70\" x2=\"16\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"58\" x2=\"70\" y2=\"22\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"70\" y1=\"82\" x2=\"70\" y2=\"118\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"247\" y1=\"70\" x2=\"261\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"183\" y1=\"70\" x2=\"169\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"215\" y1=\"38\" x2=\"215\" y2=\"24\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"215\" y1=\"102\" x2=\"215\" y2=\"116\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"140\" text-anchor=\"middle\" class=\"ts\">1 cm, 2 nC</text><text x=\"215\" y=\"140\" text-anchor=\"middle\" class=\"ts\">3 cm, 6 nC</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tg\">σ₁ : σ₂ = 3 : 1</text></svg>",
          "cap": "Smaller sphere: three times the charge density and the field just outside"
        },
        {
          "move": "Check",
          "think": "Big sphere: $9 \\times 10^9 \\times 6 \\times 10^{-9}/0.03 = 1800$ V, the same. And the charges add to $8$ nC.",
          "write": "$\\dfrac{kq_2}{R_2} = 1800$ V ✓; $2 + 6 = 8$ nC ✓"
        }
      ],
      "answer": "The $1$ cm sphere carries $2$ nC and the $3$ cm sphere $6$ nC; both are at $1800$ V. The smaller sphere has three times the surface charge density ($\\sigma_1 : \\sigma_2 = 3 : 1$), so the field just outside it is also three times larger.",
      "carry": "Conductors joined together share one potential, not one charge. Since $\\sigma \\propto 1/R$, charge crowds where a surface curves most sharply, which is why sharp points leak charge and lightning conductors are pointed.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"70\" y1=\"65\" x2=\"190\" y2=\"65\" class=\"k1\"/><circle cx=\"60\" cy=\"65\" r=\"10\" class=\"fs\"/><circle cx=\"60\" cy=\"65\" r=\"10\" class=\"k\"/><circle cx=\"220\" cy=\"65\" r=\"30\" class=\"fs\"/><circle cx=\"220\" cy=\"65\" r=\"30\" class=\"k\"/><text x=\"60\" y=\"100\" text-anchor=\"middle\" class=\"ts\">R₁ = 1 cm</text><text x=\"220\" y=\"115\" text-anchor=\"middle\" class=\"ts\">R₂ = 3 cm</text><text x=\"130\" y=\"57\" text-anchor=\"middle\" class=\"ts\">long thin wire</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Total charge 8 nC</text></svg>",
      "cap": "Two far-apart spheres joined by a thin wire"
    }
  ],
  "stuck": [
    {
      "move": "Ask what is fixed",
      "how": "Before any formula, ask which quantity cannot change: the charge on an isolated plate, the voltage of a connected battery, or the total energy.",
      "eg": "Battery removed, plates pulled apart: $Q$ is fixed, so $V$ and $U$ must rise as $C$ falls.",
      "fig": "<svg viewBox=\"0 0 280 150\"><line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"120\" class=\"r w4\"/><line x1=\"160\" y1=\"30\" x2=\"160\" y2=\"120\" class=\"k w4\"/><text x=\"100\" y=\"22\" text-anchor=\"middle\" class=\"tr\">+Q</text><text x=\"160\" y=\"22\" text-anchor=\"middle\" class=\"tn\">−Q</text><line x1=\"92\" y1=\"75\" x2=\"62\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"168\" y1=\"75\" x2=\"198\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"272\" y=\"66\" text-anchor=\"end\" class=\"ts\">battery</text><text x=\"272\" y=\"81\" text-anchor=\"end\" class=\"ts\">removed</text><text x=\"140\" y=\"142\" text-anchor=\"middle\" class=\"tn\">Q fixed: C falls, so V = Q/C rises</text></svg>",
      "cap": "Battery off, plates pulled apart: Q cannot change"
    },
    {
      "move": "Use energy instead of force",
      "how": "If the force changes along the way, skip it. Energy only needs the start and the end.",
      "eg": "An electron accelerated through $500$ V: $\\dfrac{1}{2}mv^2 = eV$ gives $v \\approx 1.3 \\times 10^7$ m/s, with no need to know the field.",
      "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"115\" class=\"k w4\"/><line x1=\"240\" y1=\"20\" x2=\"240\" y2=\"115\" class=\"r w4\"/><text x=\"60\" y=\"132\" text-anchor=\"middle\" class=\"tn\">0 V</text><text x=\"240\" y=\"132\" text-anchor=\"middle\" class=\"tr\">500 V</text><circle cx=\"80\" cy=\"75\" r=\"9\" class=\"neg\"/><text x=\"80\" y=\"79.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"95\" y1=\"75\" x2=\"222\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"62\" text-anchor=\"middle\" class=\"to\">½mv² = eV</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tg\">v ≈ 1.3 × 10⁷ m/s</text></svg>",
      "cap": "Only the start and end potentials matter"
    },
    {
      "move": "Redraw it as a circuit",
      "how": "Turn awkward capacitor shapes into capacitors in series or in parallel.",
      "eg": "A slab filling the gap in layers: capacitors in series. A slab filling only half the plate area, side by side with air: two capacitors in parallel.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"30\" y=\"65\" width=\"90\" height=\"35\" class=\"fn\"/><line x1=\"30\" y1=\"30\" x2=\"120\" y2=\"30\" class=\"k w3\"/><line x1=\"30\" y1=\"100\" x2=\"120\" y2=\"100\" class=\"k w3\"/><line x1=\"30\" y1=\"65\" x2=\"120\" y2=\"65\" class=\"m d\"/><rect x=\"175\" y=\"30\" width=\"45\" height=\"70\" class=\"fn\"/><line x1=\"175\" y1=\"30\" x2=\"265\" y2=\"30\" class=\"k w3\"/><line x1=\"175\" y1=\"100\" x2=\"265\" y2=\"100\" class=\"k w3\"/><line x1=\"220\" y1=\"30\" x2=\"220\" y2=\"100\" class=\"m d\"/><text x=\"75\" y=\"122\" text-anchor=\"middle\" class=\"tn\">layers: series</text><text x=\"220\" y=\"122\" text-anchor=\"middle\" class=\"tn\">side by side: parallel</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"ts\">Redraw a slab as two capacitors</text></svg>",
      "cap": "Layers act in series; side-by-side parts act in parallel"
    },
    {
      "move": "Hunt for symmetry",
      "how": "Look for points that must be at the same potential, or charges at equal distances.",
      "eg": "Four equal charges at the corners of a square: the potential at the centre is $4kq/r$ straight away, with no angles at all.",
      "fig": "<svg viewBox=\"0 0 260 170\"><rect x=\"60\" y=\"25\" width=\"100\" height=\"100\" class=\"m d\"/><line x1=\"110\" y1=\"75\" x2=\"60\" y2=\"25\" class=\"m d\"/><line x1=\"110\" y1=\"75\" x2=\"160\" y2=\"25\" class=\"m d\"/><line x1=\"110\" y1=\"75\" x2=\"60\" y2=\"125\" class=\"m d\"/><line x1=\"110\" y1=\"75\" x2=\"160\" y2=\"125\" class=\"m d\"/><circle cx=\"60\" cy=\"25\" r=\"11\" class=\"pos\"/><text x=\"60\" y=\"29.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"25\" r=\"11\" class=\"pos\"/><text x=\"160\" y=\"29.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"60\" cy=\"125\" r=\"11\" class=\"pos\"/><text x=\"60\" y=\"129.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"125\" r=\"11\" class=\"pos\"/><text x=\"160\" y=\"129.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"110\" cy=\"75\" r=\"4\" class=\"dot\"/><text x=\"93\" y=\"46\" text-anchor=\"start\" class=\"tn\">r</text><text x=\"185\" y=\"70\" text-anchor=\"start\" class=\"tg\">V = 4kq/r</text><text x=\"185\" y=\"88\" text-anchor=\"start\" class=\"ts\">no angles</text><text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"ts\">Potentials add as plain numbers</text></svg>",
      "cap": "Every charge is the same distance r from the centre"
    },
    {
      "move": "Try an extreme case",
      "how": "Push a quantity to zero or to infinity. Your formula must still make sense there.",
      "eg": "In $C = \\dfrac{\\varepsilon_0 A}{d - t + t/K}$, put $t = 0$ or $K = 1$ to get back $\\dfrac{\\varepsilon_0 A}{d}$, and $K \\to \\infty$ to get the metal slab $\\dfrac{\\varepsilon_0 A}{d - t}$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">C = ε₀A/(d − t + t/K)</text><line x1=\"120\" y1=\"36\" x2=\"75\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"180\" y1=\"36\" x2=\"225\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"10\" y=\"86\" width=\"125\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"72.5\" y=\"107\" text-anchor=\"middle\" class=\"tn\">t = 0 or K = 1</text><text x=\"72.5\" y=\"126\" text-anchor=\"middle\" class=\"ts\">gives ε₀A/d</text><rect x=\"165\" y=\"86\" width=\"125\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"227.5\" y=\"107\" text-anchor=\"middle\" class=\"tn\">K → ∞ (metal)</text><text x=\"227.5\" y=\"126\" text-anchor=\"middle\" class=\"ts\">gives ε₀A/(d − t)</text></svg>",
      "cap": "Push t, K to their limits: the formula must give known results"
    },
    {
      "move": "Picture a height map",
      "how": "Draw the potential as a landscape: positive charges are hills, negative charges are pits, the field runs downhill and equipotentials are contour lines.",
      "eg": "A positive charge released near a $+q$ and $-q$ pair rolls away from the hill and towards the pit, gaining kinetic energy as it goes.",
      "fig": "<svg viewBox=\"0 0 280 170\"><circle cx=\"80\" cy=\"85\" r=\"22\" class=\"m d\"/><circle cx=\"80\" cy=\"85\" r=\"40\" class=\"m d\"/><circle cx=\"200\" cy=\"85\" r=\"22\" class=\"m d\"/><circle cx=\"200\" cy=\"85\" r=\"40\" class=\"m d\"/><path d=\"M92 76 C120 45 160 45 188 76\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M92 94 C120 125 160 125 188 94\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"94\" y1=\"85\" x2=\"186\" y2=\"85\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"80\" cy=\"85\" r=\"11\" class=\"pos\"/><text x=\"80\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"200\" cy=\"85\" r=\"11\" class=\"neg\"/><text x=\"200\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">−</text><circle cx=\"140\" cy=\"53\" r=\"5\" class=\"dot\"/><line x1=\"146\" y1=\"53\" x2=\"168\" y2=\"53\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"140\" y=\"20\" text-anchor=\"middle\" class=\"to\">+ charge rolls downhill</text><text x=\"80\" y=\"145\" text-anchor=\"middle\" class=\"tr\">+q: hill</text><text x=\"200\" y=\"145\" text-anchor=\"middle\" class=\"tn\">−q: pit</text><text x=\"140\" y=\"165\" text-anchor=\"middle\" class=\"ts\">Dashed: contour lines (equipotentials)</text></svg>",
      "cap": "Seen from above: equipotentials are contour lines"
    }
  ],
  "checks": [
    "Potential and potential energy are scalars: add them with their signs, never as vectors.",
    "Convert pF, nF and µF to farads, and mm and cm² to metres and m², before using $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻².",
    "Capacitors in series give less than the smallest one; in parallel, the sum. This is the opposite of resistors.",
    "Sharing charge between capacitors always loses energy, and a dielectric ($K \\ge 1$) can only increase capacitance."
  ],
  "life": {
    "examples": [
      {
        "title": "Charge crowds at sharp points",
        "q": "Two metal spheres of radii $1$ cm and $3$ cm, far apart, are joined by a long thin wire and share a charge of $8$ nC. Compare their surface charge densities.",
        "life": "A lightning conductor on a tall building ends in a sharp metal point. Charge on a conductor crowds at its most sharply curved parts, so the field near the point is very strong.",
        "solve": "The real thing says: the sharper (smaller) end gets the larger charge density. Prove it: joined conductors share one potential, so $kq_1/R_1 = kq_2/R_2$ and $q \\propto R$, giving $2$ nC and $6$ nC. Then $\\sigma = q/4\\pi R^2 \\propto 1/R$, so $\\sigma_1/\\sigma_2 = R_2/R_1 = 3$: the $1$ cm sphere has three times the charge density, and three times the field just outside.",
        "cap": "Charge crowds at the sharp tip, so the field there is strongest",
        "fig": "<svg viewBox=\"0 0 300 180\"><rect x=\"110\" y=\"80\" width=\"80\" height=\"80\" class=\"fs\"/><rect x=\"110\" y=\"80\" width=\"80\" height=\"80\" class=\"k\"/><line x1=\"20\" y1=\"160\" x2=\"280\" y2=\"160\" class=\"k1\"/><line x1=\"150\" y1=\"80\" x2=\"150\" y2=\"46\" class=\"k w3\"/><polygon points=\"145,48 155,48 150,36\" class=\"ink\"/><circle cx=\"150\" cy=\"29\" r=\"3.5\" class=\"pos\"/><circle cx=\"140\" cy=\"38\" r=\"3.5\" class=\"pos\"/><circle cx=\"160\" cy=\"38\" r=\"3.5\" class=\"pos\"/><circle cx=\"140\" cy=\"50\" r=\"3.5\" class=\"pos\"/><circle cx=\"160\" cy=\"50\" r=\"3.5\" class=\"pos\"/><circle cx=\"122\" cy=\"76\" r=\"3.5\" class=\"pos\"/><circle cx=\"178\" cy=\"76\" r=\"3.5\" class=\"pos\"/><line x1=\"150\" y1=\"23\" x2=\"150\" y2=\"6\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"135\" y1=\"32\" x2=\"120\" y2=\"21\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"165\" y1=\"32\" x2=\"180\" y2=\"21\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"186\" y=\"20\" text-anchor=\"start\" class=\"to\">very strong E</text><text x=\"100\" y=\"100\" text-anchor=\"end\" class=\"ts\">flat roof:</text><text x=\"100\" y=\"114\" text-anchor=\"end\" class=\"ts\">thin charge</text><text x=\"150\" y=\"176\" text-anchor=\"middle\" class=\"ts\">Red dots: charge on the conductor</text></svg>"
      },
      {
        "title": "Energy stored in a capacitor",
        "q": "A $150\\,\\mu$F capacitor in a camera flash unit is charged to $300$ V. How much energy does it store? If all of it is given to the flash tube in $1$ ms, what is the average power?",
        "life": "A camera flash gun (the kind with a xenon flash tube) charges a capacitor from small batteries over a few seconds, through a circuit that raises the voltage, then empties it through the tube in about a thousandth of a second.",
        "solve": "The real thing says: a capacitor can take in energy slowly and give it out very fast. Prove it: $U = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2} \\times 150 \\times 10^{-6} \\times 300^2 = 6.75$ J. Given out in $10^{-3}$ s, the average power is $6.75/10^{-3} \\approx 6.8$ kW, far more than the small batteries could supply directly.",
        "cap": "Slow charge in, fast energy out",
        "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"8\" y=\"40\" width=\"84\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"50\" y=\"61\" text-anchor=\"middle\" class=\"tn\">batteries</text><text x=\"50\" y=\"80\" text-anchor=\"middle\" class=\"ts\">charge it slowly</text><line x1=\"94\" y1=\"65\" x2=\"120\" y2=\"65\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"122\" y1=\"65\" x2=\"140\" y2=\"65\" class=\"k1\"/><line x1=\"140\" y1=\"45\" x2=\"140\" y2=\"85\" class=\"r w3\"/><line x1=\"152\" y1=\"45\" x2=\"152\" y2=\"85\" class=\"k w3\"/><line x1=\"152\" y1=\"65\" x2=\"170\" y2=\"65\" class=\"k1\"/><text x=\"146\" y=\"105\" text-anchor=\"middle\" class=\"tn\">150 µF</text><text x=\"146\" y=\"121\" text-anchor=\"middle\" class=\"tn\">300 V</text><line x1=\"172\" y1=\"65\" x2=\"200\" y2=\"65\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"204\" y=\"40\" width=\"88\" height=\"50\" rx=\"8\" class=\"fo\"/><text x=\"248\" y=\"61\" text-anchor=\"middle\" class=\"tn\">flash tube</text><text x=\"248\" y=\"80\" text-anchor=\"middle\" class=\"ts\">about 1 ms</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"tg\">U = ½CV² = 6.75 J</text></svg>"
      },
      {
        "title": "Energy gained across a potential difference",
        "q": "An electron starts from rest and is accelerated through a potential difference of $25$ kV. Find the kinetic energy it gains, in joules.",
        "life": "In a hospital X-ray tube, electrons leave a hot filament and are accelerated through tens of thousands of volts towards a metal target, where they produce X-rays.",
        "solve": "The real thing says: the energy each electron gains is set by the voltage alone, not by the shape of the tube or the distance. Prove it: the work done by the field is $q(V_A - V_B)$ by any path, so $\\dfrac{1}{2}mv^2 = eV = 1.6 \\times 10^{-19} \\times 25\\,000 = 4.0 \\times 10^{-15}$ J.",
        "cap": "Each electron gains eV of kinetic energy across the tube",
        "fig": "<svg viewBox=\"0 0 300 160\"><ellipse cx=\"150\" cy=\"70\" rx=\"130\" ry=\"45\" class=\"fn\"/><ellipse cx=\"150\" cy=\"70\" rx=\"130\" ry=\"45\" class=\"k1\"/><rect x=\"38\" y=\"58\" width=\"14\" height=\"24\" class=\"fw\"/><rect x=\"38\" y=\"58\" width=\"14\" height=\"24\" class=\"k\"/><polygon points=\"228,46 250,46 250,96 218,96\" class=\"ink\"/><line x1=\"58\" y1=\"70\" x2=\"214\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"135\" y=\"62\" text-anchor=\"middle\" class=\"to\">electrons</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">25 kV across the tube</text><line x1=\"222\" y1=\"98\" x2=\"196\" y2=\"140\" class=\"g\" marker-end=\"url(#ag)\"/><line x1=\"234\" y1=\"98\" x2=\"214\" y2=\"140\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"186\" y=\"152\" text-anchor=\"end\" class=\"tg\">X-rays</text><text x=\"52\" y=\"135\" text-anchor=\"middle\" class=\"tn\">filament (−)</text><text x=\"262\" y=\"128\" text-anchor=\"middle\" class=\"tr\">target (+)</text></svg>"
      }
    ]
  }
};
