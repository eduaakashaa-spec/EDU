/* Chemistry Studio (Class 12), Chapter 2 Electrochemistry: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry",
  "id": "ch2",
  "model": {
    "name": "Who gives, who takes, how hard",
    "idea": "Every question in this chapter is about electrons: who gives them up, who takes them, and how hard they are pushed. Split the reaction into two halves, rank the halves by $E^{\\circ}$, count the electrons, then pick the one tool the question needs: Nernst, Gibbs energy, Faraday or conductance.",
    "steps": [
      {
        "k": "Split into two halves",
        "ask": "What is oxidised (loses electrons) and what is reduced (gains them)?",
        "tip": "Oxidation happens at the anode, reduction at the cathode. Write both half-reactions before anything else."
      },
      {
        "k": "Rank by E°",
        "ask": "Which half-reaction has the more positive reduction potential?",
        "tip": "The higher $E^{\\circ}$ is the cathode (it is reduced). Then $E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$, both taken straight from the table."
      },
      {
        "k": "Count the electrons",
        "ask": "How many electrons cancel when the two halves are added?",
        "tip": "That number is $n$ for the whole balanced equation. Never multiply $E^{\\circ}$ by it."
      },
      {
        "k": "Pick the tool",
        "ask": "Concentrations, energy, mass deposited, or how well a solution conducts?",
        "tip": "Not 1 M: Nernst. Work, $\\Delta G$ or $K$: $\\Delta G^{\\circ} = -nFE^{\\circ}$. Current and time: Faraday. Resistance: $\\kappa$ and $\\Lambda_m$."
      },
      {
        "k": "Check signs and units",
        "ask": "Do $E$ and $\\Delta G$ have opposite signs? Is time in seconds and $\\Delta G$ in joules?",
        "tip": "A positive $E_{cell}$ always goes with a negative $\\Delta G$: the reaction is spontaneous."
      }
    ],
    "cues": [
      [
        "E° values are given: will this reaction happen?",
        "write it as a cell and find $E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$; positive means yes"
      ],
      [
        "concentrations are not 1 M, or a pH is given",
        "Nernst equation $E = E^{\\circ} - \\dfrac{0.059}{n}\\log Q$, products over reactants, solids left out"
      ],
      [
        "maximum work, Gibbs energy or equilibrium constant",
        "$\\Delta G^{\\circ} = -nFE^{\\circ}$ and $\\log K = \\dfrac{nE^{\\circ}}{0.059}$"
      ],
      [
        "current, time and mass deposited",
        "$Q = It$, then $m = \\dfrac{MIt}{nF}$ with $F = 96\\,500$ C/mol"
      ],
      [
        "limiting molar conductivity of a weak electrolyte",
        "Kohlrausch's law: add and subtract three strong electrolytes so the extra ions cancel"
      ],
      [
        "which product forms in electrolysis of a solution",
        "compare each ion with water: at the cathode, ions with $E^{\\circ}$ below $-0.83$ V lose to water"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 212\"><rect x=\"30\" y=\"94\" width=\"90\" height=\"66\" class=\"fn\"/><path d=\"M30 70v90h90v-90\" class=\"k\"/><rect x=\"180\" y=\"94\" width=\"90\" height=\"66\" class=\"fo\"/><path d=\"M180 70v90h90v-90\" class=\"k\"/><rect x=\"53\" y=\"54\" width=\"8\" height=\"84\" class=\"ink\"/><rect x=\"239\" y=\"54\" width=\"8\" height=\"84\" class=\"ink\"/><path d=\"M57 54V26H243V54\" class=\"k1\"/><path d=\"M104 116V74H196V116\" class=\"m w5\"/><line x1=\"112\" y1=\"26\" x2=\"192\" y2=\"26\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"152\" y=\"18\" text-anchor=\"middle\" class=\"to\">e⁻</text><text x=\"75\" y=\"186\" text-anchor=\"middle\" class=\"tn\">Zn: anode (−)</text><text x=\"225\" y=\"186\" text-anchor=\"middle\" class=\"tn\">Cu: cathode (+)</text><text x=\"75\" y=\"202\" text-anchor=\"middle\" class=\"ts\">oxidation</text><text x=\"225\" y=\"202\" text-anchor=\"middle\" class=\"ts\">reduction</text><text x=\"150\" y=\"64\" text-anchor=\"middle\" class=\"ts\">salt bridge</text></svg>",
    "cap": "Electrons leave the anode, where oxidation happens, and enter the cathode. E°cell = E°(cathode) − E°(anode)."
  },
  "critical": [
    {
      "type": "why",
      "q": "On diluting a solution of KCl, its conductivity $\\kappa$ falls but its molar conductivity $\\Lambda_m$ rises. Why do the two move in opposite directions?",
      "hint": "Conductivity is for 1 cm³ of solution. Molar conductivity is for one mole of electrolyte, however much solution it is spread through. What happens to the number of ions in 1 cm³ on dilution, and to how freely each ion moves?",
      "answer": "Conductivity is the conductance of 1 cm³ of solution. On dilution that 1 cm³ holds fewer ions, so $\\kappa$ falls. Molar conductivity, $\\Lambda_m = \\kappa \\times 1000/c$, counts all the ions from one mole. On dilution the ions are farther apart, pull on each other less and move more freely, so one mole carries current better and $\\Lambda_m$ rises.",
      "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"30\" y=\"30\" width=\"90\" height=\"90\" class=\"fn\"/><rect x=\"30\" y=\"30\" width=\"90\" height=\"90\" class=\"k1\"/><circle cx=\"50\" cy=\"50\" r=\"5\" class=\"pos\"/><circle cx=\"80\" cy=\"45\" r=\"5\" class=\"neg\"/><circle cx=\"105\" cy=\"60\" r=\"5\" class=\"pos\"/><circle cx=\"45\" cy=\"85\" r=\"5\" class=\"neg\"/><circle cx=\"75\" cy=\"75\" r=\"5\" class=\"pos\"/><circle cx=\"100\" cy=\"100\" r=\"5\" class=\"neg\"/><circle cx=\"55\" cy=\"108\" r=\"5\" class=\"pos\"/><circle cx=\"88\" cy=\"108\" r=\"5\" class=\"neg\"/><text x=\"75\" y=\"140\" text-anchor=\"middle\" class=\"tn\">concentrated</text><line x1=\"132\" y1=\"75\" x2=\"160\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"146\" y=\"52\" text-anchor=\"middle\" class=\"ts\">add</text><text x=\"146\" y=\"64\" text-anchor=\"middle\" class=\"ts\">water</text><rect x=\"170\" y=\"30\" width=\"90\" height=\"90\" class=\"fn\"/><rect x=\"170\" y=\"30\" width=\"90\" height=\"90\" class=\"k1\"/><circle cx=\"195\" cy=\"55\" r=\"5\" class=\"pos\"/><circle cx=\"235\" cy=\"95\" r=\"5\" class=\"neg\"/><text x=\"215\" y=\"140\" text-anchor=\"middle\" class=\"tn\">dilute</text><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"ts\">Fewer ions per cm³, but each moves more freely</text></svg>",
      "cap": "The same 1 cm³ before and after dilution"
    },
    {
      "type": "why",
      "q": "For KCl, plotting $\\Lambda_m$ against $\\sqrt{c}$ and extending the line to $c = 0$ gives $\\Lambda^{\\circ}_m$. Why can't the same be done for ethanoic acid?",
      "hint": "Sketch both graphs. Is the ethanoic acid graph a straight line near $c = 0$, and what keeps changing as it is diluted?",
      "answer": "KCl is a strong electrolyte: it is fully ionised at all concentrations, and $\\Lambda_m$ rises gently and almost linearly with falling $\\sqrt{c}$, so the line can be extended. Ethanoic acid is a weak electrolyte: on dilution more and more of it ionises, so $\\Lambda_m$ shoots up steeply near $c = 0$ and the graph is not a straight line. Its limit cannot be read off, so we use Kohlrausch's law instead.",
      "fig": "<svg viewBox=\"0 0 290 180\"><line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"150\" x2=\"266\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"24\" text-anchor=\"end\" class=\"tn\">Λm</text><text x=\"250\" y=\"170\" text-anchor=\"middle\" class=\"tn\">√c</text><line x1=\"70\" y1=\"54\" x2=\"250\" y2=\"96\" class=\"k\"/><line x1=\"40\" y1=\"47\" x2=\"70\" y2=\"54\" class=\"k d\"/><circle cx=\"40\" cy=\"47\" r=\"4\" class=\"dot\"/><text x=\"48\" y=\"40\" text-anchor=\"start\" class=\"to\">Λ°m(KCl)</text><text x=\"200\" y=\"74\" text-anchor=\"middle\" class=\"tn\">KCl</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"tr\">ethanoic acid: ?</text></svg>",
      "cap": "KCl gives a straight line to extend. What about ethanoic acid?"
    },
    {
      "type": "predict",
      "q": "Aqueous NaCl is electrolysed with inert (platinum) electrodes. Predict what forms at the cathode, what forms at the anode, and what happens to the pH of the solution.",
      "hint": "At the cathode, compare reducing Na⁺ ($E^{\\circ} = -2.71$ V) with reducing water ($E^{\\circ} = -0.83$ V). At the anode, chloride and water compete, and oxygen needs a large overpotential.",
      "answer": "Cathode: water is reduced, because $-0.83$ V is far higher than $-2.71$ V: $2\\text{H}_2\\text{O} + 2e^- \\to \\text{H}_2 + 2\\text{OH}^-$, so hydrogen gas forms. Anode: chlorine forms, $2\\text{Cl}^- \\to \\text{Cl}_2 + 2e^-$, because oxygen would need a large overpotential. Na⁺ and the OH⁻ made at the cathode stay in solution, so NaOH builds up and the pH rises.",
      "fig": "<svg viewBox=\"0 0 290 185\"><rect x=\"70\" y=\"82\" width=\"150\" height=\"78\" class=\"fn\"/><path d=\"M70 60v100h150v-100\" class=\"k\"/><rect x=\"106\" y=\"44\" width=\"8\" height=\"100\" class=\"m w3\"/><rect x=\"176\" y=\"44\" width=\"8\" height=\"100\" class=\"m w3\"/><path d=\"M110 44V22H130 M160 22H180V44\" class=\"k1\"/><path d=\"M130 17V27 M140 12V32 M150 17V27 M160 12V32\" class=\"k\"/><text x=\"130\" y=\"10\" text-anchor=\"end\" class=\"tn\">−</text><text x=\"164\" y=\"10\" text-anchor=\"start\" class=\"tr\">+</text><text x=\"70\" y=\"54\" text-anchor=\"end\" class=\"tn\">cathode</text><text x=\"222\" y=\"54\" text-anchor=\"start\" class=\"tr\">anode</text><text x=\"145\" y=\"120\" text-anchor=\"middle\" class=\"tn\">Na⁺  Cl⁻  H₂O</text><text x=\"110\" y=\"178\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"180\" y=\"178\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"145\" y=\"178\" text-anchor=\"middle\" class=\"ts\">pH ?</text></svg>",
      "cap": "Inert platinum electrodes in aqueous NaCl"
    },
    {
      "type": "whatif",
      "q": "In a Daniell cell, Zn | Zn²⁺ || Cu²⁺ | Cu, what happens to the emf if (a) the Cu²⁺ solution is made ten times more concentrated, and (b) the salt bridge is taken out?",
      "hint": "(a) Write $Q$ for the cell reaction and put it in the Nernst equation with $n = 2$. (b) What does the salt bridge let move between the two beakers?",
      "answer": "(a) $Q = [\\text{Zn}^{2+}]/[\\text{Cu}^{2+}]$, so ten times more Cu²⁺ makes $Q$ ten times smaller. $E$ rises by $\\dfrac{0.059}{2}\\log 10 = 0.0295$ V, a small rise. (b) The salt bridge lets ions move so that each beaker stays electrically neutral. Without it, the zinc beaker soon has extra positive charge and the copper beaker extra negative charge, the flow of electrons stops, and the current drops to zero.",
      "fig": "<svg viewBox=\"0 0 290 185\"><rect x=\"25\" y=\"90\" width=\"90\" height=\"60\" class=\"fn\"/><path d=\"M25 70v80h90v-80\" class=\"k\"/><rect x=\"175\" y=\"90\" width=\"90\" height=\"60\" class=\"fo\"/><path d=\"M175 70v80h90v-80\" class=\"k\"/><rect x=\"48\" y=\"54\" width=\"8\" height=\"74\" class=\"ink\"/><rect x=\"234\" y=\"54\" width=\"8\" height=\"74\" class=\"ink\"/><path d=\"M52 54V26H238V54\" class=\"k1\"/><path d=\"M99 116V74H191V116\" class=\"m w5\"/><line x1=\"108\" y1=\"26\" x2=\"188\" y2=\"26\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"18\" text-anchor=\"middle\" class=\"to\">e⁻</text><text x=\"52\" y=\"170\" text-anchor=\"middle\" class=\"tn\">Zn²⁺: 1 M</text><text x=\"232\" y=\"170\" text-anchor=\"middle\" class=\"to\">[Cu²⁺] × 10</text><text x=\"145\" y=\"64\" text-anchor=\"middle\" class=\"ts\">salt bridge</text></svg>",
      "cap": "Daniell cell: what if [Cu²⁺] goes up ten times?"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"Ag⁺ + e⁻ → Ag has $E^{\\circ} = 0.80$ V. In the cell reaction Cu + 2Ag⁺ → Cu²⁺ + 2Ag, two silver ions are reduced, so I use $2 \\times 0.80 = 1.60$ V, and $E^{\\circ}_{cell} = 1.60 - 0.34 = 1.26$ V.\" Where is the flaw?",
      "hint": "Does the voltage of a battery change if you make it bigger? Which quantities depend on how much reacts, and which do not?",
      "answer": "$E^{\\circ}$ is an intensive property: it measures how strongly each electron is pushed, not how many electrons move. Doubling the half-reaction does not change it. The correct value is $E^{\\circ}_{cell} = 0.80 - 0.34 = 0.46$ V. What does depend on the amount is $\\Delta G^{\\circ} = -nFE^{\\circ}$, through $n = 2$."
    },
    {
      "type": "compare",
      "q": "Compare a galvanic cell with an electrolytic cell: the energy change, the sign of $\\Delta G$ for the reaction inside, and the sign (charge) of the anode.",
      "hint": "In one cell the reaction runs by itself and pushes electrons out; in the other an outside battery forces the reaction to run. Where do electrons leave each cell?",
      "answer": "Galvanic: chemical energy becomes electrical energy, the reaction is spontaneous ($\\Delta G \\lt 0$), and the anode, where oxidation releases electrons into the wire, is negative. Electrolytic: electrical energy drives a non-spontaneous reaction ($\\Delta G \\gt 0$), and the anode is connected to the positive terminal of the battery, which pulls electrons out of it. In both, oxidation happens at the anode and reduction at the cathode."
    },
    {
      "type": "real",
      "q": "Iron sheets coated with zinc (galvanised iron) do not rust even when scratched, but a tin-coated iron can rusts quickly once its coating is scratched. Explain using $E^{\\circ}$ values: Zn²⁺/Zn $-0.76$ V, Fe²⁺/Fe $-0.44$ V, Sn²⁺/Sn $-0.14$ V.",
      "hint": "At a scratch, the two metals touch in moist air and form a small cell. Which metal becomes the anode, the one that gets oxidised?",
      "answer": "The metal with the lower $E^{\\circ}$ is oxidised. Zinc ($-0.76$ V) is lower than iron ($-0.44$ V), so at a scratch zinc is the anode and corrodes instead of the iron: this is sacrificial protection. Tin ($-0.14$ V) is higher than iron, so at a scratch iron becomes the anode and corrodes, often faster than bare iron because the tin acts as a large cathode.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"15\" y=\"70\" width=\"120\" height=\"30\" class=\"fs\"/><rect x=\"15\" y=\"70\" width=\"120\" height=\"30\" class=\"k1\"/><rect x=\"15\" y=\"58\" width=\"120\" height=\"12\" class=\"fn\"/><rect x=\"60\" y=\"58\" width=\"16\" height=\"12\" class=\"fw\"/><text x=\"75\" y=\"90\" text-anchor=\"middle\" class=\"tn\">iron</text><text x=\"105\" y=\"50\" text-anchor=\"middle\" class=\"ts\">zinc coat</text><text x=\"75\" y=\"122\" text-anchor=\"middle\" class=\"tn\">Zn −0.76 V</text><text x=\"75\" y=\"138\" text-anchor=\"middle\" class=\"tn\">Fe −0.44 V</text><text x=\"36\" y=\"40\" text-anchor=\"middle\" class=\"to\">scratch</text><line x1=\"46\" y1=\"44\" x2=\"64\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"155\" y=\"70\" width=\"120\" height=\"30\" class=\"fs\"/><rect x=\"155\" y=\"70\" width=\"120\" height=\"30\" class=\"k1\"/><rect x=\"155\" y=\"58\" width=\"120\" height=\"12\" class=\"fg\"/><rect x=\"200\" y=\"58\" width=\"16\" height=\"12\" class=\"fw\"/><text x=\"215\" y=\"90\" text-anchor=\"middle\" class=\"tn\">iron</text><text x=\"245\" y=\"50\" text-anchor=\"middle\" class=\"ts\">tin coat</text><text x=\"215\" y=\"122\" text-anchor=\"middle\" class=\"tn\">Sn −0.14 V</text><text x=\"215\" y=\"138\" text-anchor=\"middle\" class=\"tn\">Fe −0.44 V</text><text x=\"145\" y=\"162\" text-anchor=\"middle\" class=\"ts\">Lower E° is oxidised first</text></svg>",
      "cap": "Moist air at a scratch: which metal is oxidised?"
    },
    {
      "type": "predict",
      "q": "Can a 1 M AgNO₃ solution be stored in a copper vessel? Predict using $E^{\\circ}(\\text{Ag}^+/\\text{Ag}) = +0.80$ V and $E^{\\circ}(\\text{Cu}^{2+}/\\text{Cu}) = +0.34$ V.",
      "hint": "Write the reaction between the vessel and the solution as a cell. Which half would be the cathode, and is $E^{\\circ}_{cell}$ positive?",
      "answer": "The possible reaction is Cu + 2Ag⁺ → Cu²⁺ + 2Ag. Silver is the cathode, so $E^{\\circ}_{cell} = 0.80 - 0.34 = +0.46$ V, which is positive, so the reaction is spontaneous. The copper vessel would dissolve, the solution would turn blue and silver would deposit. So it cannot be stored in copper.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M80 30 V130 H210 V30\" class=\"r w4\"/><rect x=\"83\" y=\"50\" width=\"124\" height=\"78\" class=\"fn\"/><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"tn\">Ag⁺  NO₃⁻</text><text x=\"222\" y=\"70\" text-anchor=\"start\" class=\"tr\">copper</text><text x=\"222\" y=\"86\" text-anchor=\"start\" class=\"tr\">vessel</text><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">Ag⁺/Ag +0.80 V · Cu²⁺/Cu +0.34 V</text></svg>",
      "cap": "AgNO₃ solution stored in a copper vessel"
    }
  ],
  "worked": [
    {
      "title": "Emf of a cell that is not at 1 M",
      "level": "Board 3 marks · JEE Main",
      "q": "Find the emf of the cell Zn | Zn²⁺(0.0010 M) || Ag⁺(0.10 M) | Ag at 298 K, and the Gibbs energy change of the cell reaction. $E^{\\circ}(\\text{Zn}^{2+}/\\text{Zn}) = -0.76$ V, $E^{\\circ}(\\text{Ag}^+/\\text{Ag}) = +0.80$ V, $F = 96\\,500$ C/mol, $2.303RT/F = 0.059$ V.",
      "hard": "Silver's half-reaction has one electron, so students write $n = 1$ and forget to square $[\\text{Ag}^+]$. Both come from balancing the whole reaction first.",
      "steps": [
        {
          "move": "Read",
          "think": "The cell diagram puts zinc on the left (anode) and silver on the right (cathode). Concentrations are not 1 M, so I need Nernst.",
          "write": "Anode: Zn → Zn²⁺ + 2e⁻. Cathode: Ag⁺ + e⁻ → Ag."
        },
        {
          "move": "Plan",
          "think": "Zinc gives 2 electrons, silver takes 1. To make the electrons cancel I need two silver ions. So $n = 2$, and the 2 in front of Ag⁺ becomes a square in $Q$.",
          "write": "Zn + 2Ag⁺ → Zn²⁺ + 2Ag, $n = 2$, $Q = \\dfrac{[\\text{Zn}^{2+}]}{[\\text{Ag}^+]^2}$",
          "fig": "<svg viewBox=\"0 0 290 110\"><circle cx=\"40\" cy=\"55\" r=\"16\" class=\"fs\"/><circle cx=\"40\" cy=\"55\" r=\"16\" class=\"k1\"/><text x=\"40\" y=\"59\" text-anchor=\"middle\" class=\"tn\">Zn</text><line x1=\"60\" y1=\"45\" x2=\"150\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"60\" y1=\"65\" x2=\"150\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"105\" y=\"28\" text-anchor=\"middle\" class=\"to\">e⁻</text><text x=\"105\" y=\"92\" text-anchor=\"middle\" class=\"to\">e⁻</text><circle cx=\"170\" cy=\"30\" r=\"13\" class=\"pos\"/><text x=\"170\" y=\"34\" text-anchor=\"middle\" class=\"tw\">Ag⁺</text><circle cx=\"170\" cy=\"80\" r=\"13\" class=\"pos\"/><text x=\"170\" y=\"84\" text-anchor=\"middle\" class=\"tw\">Ag⁺</text><text x=\"200\" y=\"50\" text-anchor=\"start\" class=\"tg\">n = 2</text><text x=\"200\" y=\"68\" text-anchor=\"start\" class=\"to\">Q has [Ag⁺]²</text></svg>",
          "cap": "Two silver ions take the two electrons from one zinc atom"
        },
        {
          "move": "Do",
          "think": "Standard emf: cathode minus anode, values straight from the table, no doubling.",
          "write": "$E^{\\circ}_{cell} = 0.80 - (-0.76) = 1.56$ V"
        },
        {
          "move": "Do",
          "think": "Now $Q$ and the Nernst equation. $\\log 0.1 = -1$, so the correction is added.",
          "write": "$Q = \\dfrac{0.0010}{(0.10)^2} = 0.10$; $E = 1.56 - \\dfrac{0.059}{2}\\log 0.10 = 1.56 + 0.0295 = 1.59$ V"
        },
        {
          "move": "Do",
          "think": "Gibbs energy uses the actual emf and $n = 2$. Volts times coulombs give joules.",
          "write": "$\\Delta G = -nFE = -2 \\times 96\\,500 \\times 1.5895 \\approx -3.07 \\times 10^5$ J $= -307$ kJ"
        },
        {
          "move": "Check",
          "think": "$Q \\lt 1$ means there are relatively more reactants than at standard conditions, so the reaction is pushed forward a little harder: $E$ should be slightly above $E^{\\circ}$. It is. $E$ is positive and $\\Delta G$ is negative: spontaneous, as a working cell must be.",
          "write": "$1.59 \\gt 1.56$ ✓, $E \\gt 0$ and $\\Delta G \\lt 0$ ✓",
          "fig": "<svg viewBox=\"0 0 290 90\"><line x1=\"20\" y1=\"45\" x2=\"270\" y2=\"45\" class=\"k1\"/><line x1=\"70\" y1=\"39\" x2=\"70\" y2=\"51\" class=\"k1\"/><line x1=\"220\" y1=\"39\" x2=\"220\" y2=\"51\" class=\"k1\"/><circle cx=\"100\" cy=\"45\" r=\"5\" class=\"fn\"/><circle cx=\"100\" cy=\"45\" r=\"5\" class=\"k1\"/><circle cx=\"190\" cy=\"45\" r=\"6\" class=\"dot\"/><text x=\"70\" y=\"70\" text-anchor=\"middle\" class=\"ts\">1.54</text><text x=\"220\" y=\"70\" text-anchor=\"middle\" class=\"ts\">1.61 V</text><text x=\"100\" y=\"30\" text-anchor=\"middle\" class=\"tn\">E° 1.56</text><text x=\"190\" y=\"30\" text-anchor=\"middle\" class=\"to\">E 1.59</text><line x1=\"108\" y1=\"45\" x2=\"182\" y2=\"45\" class=\"a\" marker-end=\"url(#ao)\"/></svg>",
          "cap": "Q is less than 1, so E is a little above E°"
        }
      ],
      "answer": "$E_{cell} \\approx 1.59$ V (1.5895 V) and $\\Delta G \\approx -307$ kJ per mole of reaction (Zn + 2Ag⁺ → Zn²⁺ + 2Ag).",
      "carry": "Balance the whole cell reaction before you touch Nernst: it gives you $n$ and the powers in $Q$ at the same time. $E^{\\circ}$ is never multiplied; $\\Delta G$ always is, through $n$.",
      "fig": "<svg viewBox=\"0 0 290 185\"><rect x=\"25\" y=\"90\" width=\"90\" height=\"60\" class=\"fn\"/><path d=\"M25 70v80h90v-80\" class=\"k\"/><rect x=\"175\" y=\"90\" width=\"90\" height=\"60\" class=\"fs\"/><path d=\"M175 70v80h90v-80\" class=\"k\"/><rect x=\"48\" y=\"54\" width=\"8\" height=\"74\" class=\"ink\"/><rect x=\"234\" y=\"54\" width=\"8\" height=\"74\" class=\"ink\"/><path d=\"M52 54V26H238V54\" class=\"k1\"/><path d=\"M99 116V74H191V116\" class=\"m w5\"/><line x1=\"108\" y1=\"26\" x2=\"188\" y2=\"26\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"148\" y=\"18\" text-anchor=\"middle\" class=\"to\">e⁻</text><text x=\"52\" y=\"170\" text-anchor=\"middle\" class=\"tn\">Zn²⁺ 0.0010 M</text><text x=\"238\" y=\"170\" text-anchor=\"middle\" class=\"tn\">Ag⁺ 0.10 M</text><text x=\"42\" y=\"60\" text-anchor=\"end\" class=\"tn\">Zn</text><text x=\"248\" y=\"60\" text-anchor=\"start\" class=\"tn\">Ag</text></svg>",
      "cap": "Zn | Zn²⁺(0.0010 M) || Ag⁺(0.10 M) | Ag"
    },
    {
      "title": "How much does a weak acid ionise?",
      "level": "Board 3 marks · JEE Main ($K_a$ part)",
      "q": "A conductivity cell of cell constant 0.50 cm⁻¹ filled with 0.0010 M ethanoic acid has a resistance of 10 100 Ω. Find $\\Lambda_m$, the degree of dissociation, and the dissociation constant $K_a$. Limiting molar conductivities (S cm² mol⁻¹): HCl 425.9, CH₃COONa 91.0, NaCl 126.4.",
      "hard": "Three different formulas are chained, the units of $\\Lambda_m$ trip many students, and $\\Lambda^{\\circ}_m$ of the acid is not given directly: you must build it.",
      "steps": [
        {
          "move": "Recall",
          "think": "Resistance and cell constant give conductivity. Conductivity and concentration give molar conductivity. For a weak electrolyte, $\\alpha$ is $\\Lambda_m$ over $\\Lambda^{\\circ}_m$.",
          "write": "$\\kappa = \\dfrac{G^*}{R}$, $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}$, $\\alpha = \\dfrac{\\Lambda_m}{\\Lambda^{\\circ}_m}$"
        },
        {
          "move": "Do",
          "think": "Conductivity in S cm⁻¹, then molar conductivity with $c$ in mol/L: the 1000 turns litres into cm³.",
          "write": "$\\kappa = \\dfrac{0.50}{10\\,100} = 4.95 \\times 10^{-5}$ S cm⁻¹; $\\Lambda_m = \\dfrac{4.95 \\times 10^{-5} \\times 1000}{0.0010} = 49.5$ S cm² mol⁻¹"
        },
        {
          "move": "Idea",
          "think": "I cannot extrapolate for a weak acid. But H⁺ comes with Cl⁻ in HCl, and CH₃COO⁻ comes with Na⁺ in sodium ethanoate. Add those two and the extra Na⁺ and Cl⁻ are exactly NaCl, so subtract NaCl.",
          "write": "$\\Lambda^{\\circ}_m(\\text{CH}_3\\text{COOH}) = 425.9 + 91.0 - 126.4 = 390.5$ S cm² mol⁻¹",
          "fig": "<svg viewBox=\"0 0 300 124\"><rect x=\"4\" y=\"30\" width=\"62\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"30\" width=\"62\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"35\" y=\"50\" text-anchor=\"middle\" class=\"tn\">HCl</text><text x=\"35\" y=\"68\" text-anchor=\"middle\" class=\"ts\">H⁺ Cl⁻</text><text x=\"74\" y=\"58\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"82\" y=\"30\" width=\"92\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"82\" y=\"30\" width=\"92\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"128\" y=\"50\" text-anchor=\"middle\" class=\"tn\">CH₃COONa</text><text x=\"128\" y=\"68\" text-anchor=\"middle\" class=\"ts\">CH₃COO⁻ Na⁺</text><text x=\"182\" y=\"58\" text-anchor=\"middle\" class=\"t\">−</text><rect x=\"190\" y=\"30\" width=\"62\" height=\"46\" rx=\"8\" class=\"fs\"/><rect x=\"190\" y=\"30\" width=\"62\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"221\" y=\"50\" text-anchor=\"middle\" class=\"tn\">NaCl</text><text x=\"221\" y=\"68\" text-anchor=\"middle\" class=\"ts\">Na⁺ Cl⁻</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tg\">leaves H⁺ + CH₃COO⁻</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"tg\">425.9 + 91.0 − 126.4 = 390.5</text></svg>",
          "cap": "The unwanted Na⁺ and Cl⁻ cancel out"
        },
        {
          "move": "Do",
          "think": "Now the fraction that is ionised.",
          "write": "$\\alpha = \\dfrac{49.5}{390.5} = 0.127$, about 12.7%"
        },
        {
          "move": "Do",
          "think": "For $K_a$: at equilibrium, $[\\text{H}^+] = [\\text{CH}_3\\text{COO}^-] = c\\alpha$ and the acid left is $c(1 - \\alpha)$.",
          "write": "$K_a = \\dfrac{c\\alpha^2}{1 - \\alpha} = \\dfrac{0.0010 \\times 0.127^2}{0.873} \\approx 1.84 \\times 10^{-5}$"
        },
        {
          "move": "Check",
          "think": "$\\alpha$ is between 0 and 1 and small, as it should be for a weak acid. The known $K_a$ of ethanoic acid is about $1.8 \\times 10^{-5}$, so the answer is in the right place.",
          "write": "$0 \\lt 0.127 \\lt 1$ ✓, $K_a \\approx 1.8 \\times 10^{-5}$ ✓"
        }
      ],
      "answer": "$\\Lambda_m = 49.5$ S cm² mol⁻¹, $\\alpha \\approx 0.127$ (12.7%) and $K_a \\approx 1.84 \\times 10^{-5}$. (The $K_a$ step uses Ostwald's dilution law, which is beyond the CBSE syllabus line but common in JEE.)",
      "carry": "For a weak electrolyte, build $\\Lambda^{\\circ}_m$ from strong electrolytes so that every unwanted ion appears once with a plus and once with a minus.",
      "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"20\" y=\"50\" width=\"150\" height=\"90\" class=\"fn\"/><path d=\"M20 30v110h150v-110\" class=\"k\"/><rect x=\"60\" y=\"50\" width=\"8\" height=\"70\" class=\"ink\"/><rect x=\"122\" y=\"50\" width=\"8\" height=\"70\" class=\"ink\"/><path d=\"M64 50V20 M126 50V20\" class=\"k1\"/><path d=\"M68 132H122 M68 127v10 M122 127v10\" class=\"g\"/><text x=\"95\" y=\"156\" text-anchor=\"middle\" class=\"tg\">l</text><text x=\"182\" y=\"60\" text-anchor=\"start\" class=\"tn\">G* = l/A</text><text x=\"182\" y=\"78\" text-anchor=\"start\" class=\"tn\">= 0.50 cm⁻¹</text><text x=\"95\" y=\"14\" text-anchor=\"middle\" class=\"to\">R = 10 100 Ω</text><text x=\"182\" y=\"108\" text-anchor=\"start\" class=\"ts\">0.0010 M</text><text x=\"182\" y=\"122\" text-anchor=\"start\" class=\"ts\">CH₃COOH</text></svg>",
      "cap": "A conductivity cell: plates of area A, a distance l apart"
    },
    {
      "title": "Electrolysis of CuSO₄: platinum or copper electrodes?",
      "level": "Board 3 to 5 marks",
      "q": "Aqueous CuSO₄ is electrolysed with a current of 0.50 A for 1930 s, (a) with platinum electrodes and (b) with copper electrodes. In each case say what happens at each electrode and to the solution, and find the mass of copper deposited ($M = 63.5$ g/mol, $F = 96\\,500$ C/mol).",
      "hard": "The same solution gives different anode products depending on the electrode, and students often forget that water competes with the ions.",
      "steps": [
        {
          "move": "Read",
          "think": "Two set-ups, same solution, same current. The cathode should behave the same both times; the anode is where the electrode material matters.",
          "write": "Ions present: Cu²⁺, SO₄²⁻, and water (H⁺, OH⁻)."
        },
        {
          "move": "Reason",
          "think": "Cathode: Cu²⁺ has $E^{\\circ} = +0.34$ V, much higher than water's $-0.83$ V, so copper is reduced, not water. This is true for both set-ups.",
          "write": "Cathode (both): Cu²⁺ + 2e⁻ → Cu",
          "fig": "<svg viewBox=\"0 0 290 150\"><line x1=\"70\" y1=\"140\" x2=\"70\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"64\" y1=\"40\" x2=\"76\" y2=\"40\" class=\"k1\"/><line x1=\"64\" y1=\"72\" x2=\"76\" y2=\"72\" class=\"k1\"/><line x1=\"64\" y1=\"124\" x2=\"76\" y2=\"124\" class=\"k1\"/><text x=\"84\" y=\"44\" text-anchor=\"start\" class=\"to\">Cu²⁺/Cu  +0.34 V</text><text x=\"84\" y=\"60\" text-anchor=\"start\" class=\"tg\">reduced</text><text x=\"84\" y=\"76\" text-anchor=\"start\" class=\"ts\">H⁺/H₂  0.00 V</text><text x=\"84\" y=\"128\" text-anchor=\"start\" class=\"tn\">H₂O/H₂  −0.83 V</text><text x=\"58\" y=\"20\" text-anchor=\"end\" class=\"tn\">E°</text></svg>",
          "cap": "At the cathode, Cu²⁺ wins easily over water"
        },
        {
          "move": "Reason",
          "think": "Anode with platinum: Pt is not attacked. Sulphate is very hard to oxidise, so water is oxidised and gives oxygen and H⁺. Copper ions are removed and acid is left behind.",
          "write": "(a) Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻. Blue colour fades; solution becomes acidic (H₂SO₄)."
        },
        {
          "move": "Reason",
          "think": "Anode with copper: the copper anode itself is easier to oxidise than water, so it dissolves. Every Cu²⁺ removed at the cathode is replaced at the anode.",
          "write": "(b) Anode: Cu → Cu²⁺ + 2e⁻. No gas; [Cu²⁺] and the colour stay the same; the anode loses what the cathode gains.",
          "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"60\" width=\"210\" height=\"70\" class=\"fn\"/><path d=\"M40 40v90h210v-90\" class=\"k\"/><rect x=\"81\" y=\"20\" width=\"8\" height=\"100\" class=\"ink\"/><rect x=\"201\" y=\"20\" width=\"8\" height=\"100\" class=\"ink\"/><text x=\"85\" y=\"146\" text-anchor=\"middle\" class=\"tn\">cathode</text><text x=\"85\" y=\"162\" text-anchor=\"middle\" class=\"ts\">gains Cu</text><text x=\"205\" y=\"146\" text-anchor=\"middle\" class=\"tr\">anode</text><text x=\"205\" y=\"162\" text-anchor=\"middle\" class=\"ts\">loses Cu</text><line x1=\"195\" y1=\"90\" x2=\"100\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"147\" y=\"80\" text-anchor=\"middle\" class=\"to\">Cu²⁺</text><text x=\"147\" y=\"116\" text-anchor=\"middle\" class=\"ts\">colour stays</text></svg>",
          "cap": "With copper electrodes, copper just moves from anode to cathode"
        },
        {
          "move": "Do",
          "think": "Mass of copper: charge first, then moles of electrons, then two electrons per copper.",
          "write": "$Q = 0.50 \\times 1930 = 965$ C $= 0.0100$ F; $m = \\dfrac{63.5 \\times 965}{2 \\times 96\\,500} = 0.3175 \\approx 0.318$ g"
        },
        {
          "move": "Check",
          "think": "The same charge passes in both set-ups, so the same copper deposits. In (b) the anode loses the same 0.318 g: this is how copper is refined and objects are electroplated.",
          "write": "0.0100 mol e⁻ → 0.00500 mol Cu → 0.318 g ✓"
        }
      ],
      "answer": "(a) Pt electrodes: copper deposits at the cathode, oxygen is given off at the anode, the blue colour fades and the solution becomes acidic. (b) Cu electrodes: copper deposits at the cathode and the copper anode dissolves, so the solution is unchanged. In both cases 0.318 g of copper is deposited.",
      "carry": "In electrolysis, list every species that could react at each electrode, including water and the electrode itself, then choose the easiest: highest $E^{\\circ}$ at the cathode, easiest oxidation at the anode.",
      "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"15\" y=\"70\" width=\"120\" height=\"70\" class=\"fn\"/><path d=\"M15 50v90h120v-90\" class=\"k\"/><rect x=\"41\" y=\"30\" width=\"8\" height=\"100\" class=\"m w3\"/><rect x=\"101\" y=\"30\" width=\"8\" height=\"100\" class=\"m w3\"/><text x=\"75\" y=\"160\" text-anchor=\"middle\" class=\"tn\">(a) Pt</text><text x=\"45\" y=\"24\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"105\" y=\"24\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"75\" y=\"110\" text-anchor=\"middle\" class=\"ts\">CuSO₄</text><rect x=\"165\" y=\"70\" width=\"120\" height=\"70\" class=\"fn\"/><path d=\"M165 50v90h120v-90\" class=\"k\"/><rect x=\"191\" y=\"30\" width=\"8\" height=\"100\" class=\"ink\"/><rect x=\"251\" y=\"30\" width=\"8\" height=\"100\" class=\"ink\"/><text x=\"225\" y=\"160\" text-anchor=\"middle\" class=\"tn\">(b) Cu</text><text x=\"195\" y=\"24\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"255\" y=\"24\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"225\" y=\"110\" text-anchor=\"middle\" class=\"ts\">CuSO₄</text><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"to\">0.50 A for 1930 s</text></svg>",
      "cap": "Same solution and current: platinum electrodes (a), copper electrodes (b)"
    }
  ],
  "stuck": [
    {
      "move": "Draw the cell",
      "how": "Sketch two beakers, the wire and the salt bridge. Mark the anode, the cathode and the direction of electron flow.",
      "eg": "In the Daniell cell, electrons leave zinc, go through the wire and enter copper; ions, not electrons, move in the salt bridge.",
      "fig": "<svg viewBox=\"0 0 300 185\"><rect x=\"30\" y=\"90\" width=\"90\" height=\"60\" class=\"fn\"/><path d=\"M30 70v80h90v-80\" class=\"k\"/><rect x=\"180\" y=\"90\" width=\"90\" height=\"60\" class=\"fo\"/><path d=\"M180 70v80h90v-80\" class=\"k\"/><rect x=\"53\" y=\"54\" width=\"8\" height=\"74\" class=\"ink\"/><rect x=\"239\" y=\"54\" width=\"8\" height=\"74\" class=\"ink\"/><path d=\"M57 54V26H243V54\" class=\"k1\"/><path d=\"M104 116V74H196V116\" class=\"m w5\"/><line x1=\"112\" y1=\"26\" x2=\"192\" y2=\"26\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"152\" y=\"18\" text-anchor=\"middle\" class=\"to\">e⁻ in the wire</text><line x1=\"162\" y1=\"88\" x2=\"138\" y2=\"88\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"57\" y=\"172\" text-anchor=\"middle\" class=\"tn\">Zn anode</text><text x=\"243\" y=\"172\" text-anchor=\"middle\" class=\"tn\">Cu cathode</text><text x=\"150\" y=\"64\" text-anchor=\"middle\" class=\"ts\">← anions</text></svg>",
      "cap": "Electrons move in the wire; in the salt bridge, anions drift towards the anode"
    },
    {
      "move": "Put E° on a ladder",
      "how": "Write the reduction potentials on a vertical line from low to high. The higher one is reduced, the lower one is oxidised.",
      "eg": "Ag⁺/Ag $+0.80$, Cu²⁺/Cu $+0.34$, Zn²⁺/Zn $-0.76$: any metal is oxidised by the ions of a metal above it.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"70\" y1=\"160\" x2=\"70\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"60\" y=\"22\" text-anchor=\"end\" class=\"tn\">E°</text><line x1=\"64\" y1=\"30\" x2=\"76\" y2=\"30\" class=\"k1\"/><text x=\"84\" y=\"34\" text-anchor=\"start\" class=\"tn\">Ag⁺/Ag  +0.80</text><line x1=\"64\" y1=\"62\" x2=\"76\" y2=\"62\" class=\"k1\"/><text x=\"84\" y=\"66\" text-anchor=\"start\" class=\"tn\">Cu²⁺/Cu  +0.34</text><line x1=\"64\" y1=\"85\" x2=\"76\" y2=\"85\" class=\"k1\"/><text x=\"84\" y=\"89\" text-anchor=\"start\" class=\"ts\">H⁺/H₂  0.00</text><line x1=\"64\" y1=\"140\" x2=\"76\" y2=\"140\" class=\"k1\"/><text x=\"84\" y=\"144\" text-anchor=\"start\" class=\"tn\">Zn²⁺/Zn  −0.76</text><line x1=\"205\" y1=\"136\" x2=\"205\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"212\" y=\"100\" text-anchor=\"start\" class=\"to\">e⁻ flow up</text></svg>",
      "cap": "Higher on the ladder is reduced; lower is oxidised"
    },
    {
      "move": "Let the units guide you",
      "how": "Write the unit of every quantity. The formula must turn the given units into the asked unit.",
      "eg": "$\\kappa$ in S cm⁻¹ times $1000/c$ with $c$ in mol per 1000 cm³ gives S cm² mol⁻¹: that is why the 1000 is there.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"4\" y=\"15\" width=\"66\" height=\"48\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"15\" width=\"66\" height=\"48\" rx=\"8\" class=\"k1\"/><text x=\"37\" y=\"35\" text-anchor=\"middle\" class=\"tn\">κ</text><text x=\"37\" y=\"54\" text-anchor=\"middle\" class=\"ts\">S cm⁻¹</text><text x=\"78\" y=\"44\" text-anchor=\"middle\" class=\"t\">×</text><rect x=\"86\" y=\"15\" width=\"64\" height=\"48\" rx=\"8\" class=\"fn\"/><rect x=\"86\" y=\"15\" width=\"64\" height=\"48\" rx=\"8\" class=\"k1\"/><text x=\"118\" y=\"35\" text-anchor=\"middle\" class=\"tn\">1000</text><text x=\"118\" y=\"54\" text-anchor=\"middle\" class=\"ts\">cm³/L</text><text x=\"158\" y=\"44\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"166\" y=\"15\" width=\"50\" height=\"48\" rx=\"8\" class=\"fn\"/><rect x=\"166\" y=\"15\" width=\"50\" height=\"48\" rx=\"8\" class=\"k1\"/><text x=\"191\" y=\"35\" text-anchor=\"middle\" class=\"tn\">c</text><text x=\"191\" y=\"54\" text-anchor=\"middle\" class=\"ts\">mol/L</text><text x=\"224\" y=\"44\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"232\" y=\"15\" width=\"64\" height=\"48\" rx=\"8\" class=\"fg\"/><rect x=\"232\" y=\"15\" width=\"64\" height=\"48\" rx=\"8\" class=\"k1\"/><text x=\"264\" y=\"35\" text-anchor=\"middle\" class=\"tg\">Λm</text><text x=\"264\" y=\"54\" text-anchor=\"middle\" class=\"ts\">S cm²/mol</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tn\">Check the units before the numbers</text></svg>",
      "cap": "The 1000 turns litres into cm³"
    },
    {
      "move": "Try the extreme case",
      "how": "Push the cell to the end of its life. A flat battery has stopped pushing electrons.",
      "eg": "At equilibrium $E = 0$ and $Q = K$, so Nernst gives $\\log K = \\dfrac{nE^{\\circ}}{0.059}$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"40\" y1=\"135\" x2=\"40\" y2=\"15\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"135\" x2=\"266\" y2=\"135\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"34\" y=\"24\" text-anchor=\"end\" class=\"tn\">E</text><text x=\"240\" y=\"154\" text-anchor=\"middle\" class=\"ts\">time</text><path d=\"M40 40 C110 50 160 110 250 134\" class=\"a\"/><circle cx=\"250\" cy=\"134\" r=\"5\" class=\"dot\"/><text x=\"250\" y=\"60\" text-anchor=\"end\" class=\"tg\">E = 0, Q = K</text><line x1=\"240\" y1=\"66\" x2=\"248\" y2=\"124\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"48\" y=\"34\" text-anchor=\"start\" class=\"tn\">E°</text></svg>",
      "cap": "A flat battery: E has fallen to zero and Q = K"
    },
    {
      "move": "Conserve the charge",
      "how": "The same charge flows through every cell joined in series. Count moles of electrons, then share them out.",
      "eg": "1.08 g of Ag (0.0100 mol, one electron each) means 0.0100 mol e⁻, so a Cu²⁺ cell in series gets 0.00500 mol, 0.318 g of Cu.",
      "fig": "<svg viewBox=\"0 0 300 166\"><rect x=\"20\" y=\"86\" width=\"110\" height=\"60\" class=\"fn\"/><path d=\"M20 66v80h110v-80\" class=\"k\"/><rect x=\"46\" y=\"50\" width=\"8\" height=\"86\" class=\"ink\"/><rect x=\"96\" y=\"50\" width=\"8\" height=\"86\" class=\"ink\"/><text x=\"75\" y=\"161\" text-anchor=\"middle\" class=\"tn\">AgNO₃: 1.08 g Ag</text><rect x=\"170\" y=\"86\" width=\"110\" height=\"60\" class=\"fs\"/><path d=\"M170 66v80h110v-80\" class=\"k\"/><rect x=\"196\" y=\"50\" width=\"8\" height=\"86\" class=\"ink\"/><rect x=\"246\" y=\"50\" width=\"8\" height=\"86\" class=\"ink\"/><text x=\"225\" y=\"161\" text-anchor=\"middle\" class=\"to\">CuSO₄: ? g Cu</text><path d=\"M50 50V28H144 M156 28H250V50 M100 50V44H200V50\" class=\"k1\"/><path d=\"M144 19V37 M156 23V33\" class=\"k\"/><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tg\">0.0100 mol e⁻ through each</text></svg>",
      "cap": "Same charge through both cells in series"
    },
    {
      "move": "Build it from pieces",
      "how": "If a value cannot be measured directly, add and subtract values you know so that the unwanted parts cancel.",
      "eg": "$\\Lambda^{\\circ}_m$(ethanoic acid) $= \\Lambda^{\\circ}_m$(HCl) $+ \\Lambda^{\\circ}_m$(CH₃COONa) $- \\Lambda^{\\circ}_m$(NaCl).",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"4\" y=\"20\" width=\"70\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"20\" width=\"70\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"39\" y=\"45\" text-anchor=\"middle\" class=\"tn\">HCl</text><text x=\"82\" y=\"45\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"90\" y=\"20\" width=\"90\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"90\" y=\"20\" width=\"90\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"135\" y=\"45\" text-anchor=\"middle\" class=\"tn\">CH₃COONa</text><text x=\"188\" y=\"45\" text-anchor=\"middle\" class=\"t\">−</text><rect x=\"196\" y=\"20\" width=\"70\" height=\"40\" rx=\"8\" class=\"fs\"/><rect x=\"196\" y=\"20\" width=\"70\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"231\" y=\"45\" text-anchor=\"middle\" class=\"tn\">NaCl</text><text x=\"145\" y=\"86\" text-anchor=\"middle\" class=\"tg\">gives Λ°m of CH₃COOH</text></svg>",
      "cap": "Add two, take one away: only H⁺ and CH₃COO⁻ are left"
    }
  ],
  "checks": [
    "$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$ with both as reduction potentials; never multiply $E^{\\circ}$ by a coefficient.",
    "$E_{cell} \\gt 0$ goes with $\\Delta G \\lt 0$ and $K \\gt 1$; work out $\\Delta G$ in J, then change to kJ.",
    "Time in seconds and current in amperes give charge in coulombs; 1 F $= 96\\,500$ C is one mole of electrons.",
    "$\\Lambda_m$ in S cm² mol⁻¹ needs $\\kappa$ in S cm⁻¹ and $c$ in mol/L, with the factor 1000."
  ],
  "life": {
    "examples": [
      {
        "title": "Lead storage battery",
        "q": "The lead storage battery works by Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O, with $n = 2$ and an emf of about 2.0 V per cell. What happens to the acid as it discharges, and what is the maximum electrical work per mole of lead used?",
        "life": "Many homes keep a lead-acid battery for the power inverter. As it discharges, its acid becomes less dense, which is why a technician checks it with a hydrometer.",
        "solve": "The real thing says: the acid gets weaker as the battery runs down. Prove it: the reaction uses up H₂SO₄ and makes water, so the acid becomes more dilute and less dense. Work: $w_{max} = nFE = 2 \\times 96\\,500 \\times 2.0 = 386\\,000$ J $= 386$ kJ per mole of Pb.",
        "cap": "Discharging uses up sulphuric acid, so its density falls",
        "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"40\" y=\"40\" width=\"150\" height=\"100\" rx=\"6\" class=\"fs\"/><rect x=\"40\" y=\"40\" width=\"150\" height=\"100\" rx=\"6\" class=\"k1\"/><rect x=\"60\" y=\"28\" width=\"20\" height=\"12\" class=\"pos\"/><rect x=\"150\" y=\"28\" width=\"20\" height=\"12\" class=\"ink\"/><text x=\"70\" y=\"22\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"160\" y=\"22\" text-anchor=\"middle\" class=\"tn\">−</text><line x1=\"90\" y1=\"50\" x2=\"90\" y2=\"130\" class=\"k1\"/><line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"130\" class=\"k1\"/><text x=\"65\" y=\"95\" text-anchor=\"middle\" class=\"tn\">PbO₂</text><text x=\"115\" y=\"95\" text-anchor=\"middle\" class=\"to\">H₂SO₄</text><text x=\"165\" y=\"95\" text-anchor=\"middle\" class=\"tn\">Pb</text><line x1=\"225\" y1=\"40\" x2=\"225\" y2=\"130\" class=\"k w3\"/><circle cx=\"225\" cy=\"136\" r=\"7\" class=\"fo\"/><circle cx=\"225\" cy=\"136\" r=\"7\" class=\"a\"/><text x=\"225\" y=\"160\" text-anchor=\"middle\" class=\"ts\">hydrometer</text><text x=\"115\" y=\"160\" text-anchor=\"middle\" class=\"ts\">about 2 V per cell</text></svg>"
      },
      {
        "title": "Faraday’s first law",
        "q": "A spoon is silver-plated using a current of 2.0 A. How long must the current flow to deposit 1.08 g of silver? ($M = 108$ g/mol, $F = 96\\,500$ C/mol)",
        "life": "Silver-plated utensils and gold-plated jewellery are made by electroplating: the object is made the cathode in a solution of the metal’s ions, and the metal is deposited on it.",
        "solve": "The real thing says: more current for more time gives a thicker coat. Prove it: Ag⁺ + e⁻ → Ag, so 1.08 g $= 0.0100$ mol of Ag needs 0.0100 mol of electrons, $Q = 0.0100 \\times 96\\,500 = 965$ C. Then $t = Q/I = 965/2.0 = 482.5$ s, about 8 minutes.",
        "cap": "The spoon is the cathode; Ag⁺ ions are reduced on it",
        "fig": "<svg viewBox=\"0 0 290 175\"><rect x=\"50\" y=\"80\" width=\"190\" height=\"75\" class=\"fn\"/><path d=\"M50 60v95h190v-95\" class=\"k\"/><rect x=\"70\" y=\"40\" width=\"12\" height=\"105\" class=\"fs\"/><rect x=\"70\" y=\"40\" width=\"12\" height=\"105\" class=\"k1\"/><text x=\"76\" y=\"170\" text-anchor=\"middle\" class=\"ts\">silver anode</text><ellipse cx=\"190\" cy=\"125\" rx=\"16\" ry=\"12\" class=\"fw\"/><ellipse cx=\"190\" cy=\"125\" rx=\"16\" ry=\"12\" class=\"k\"/><line x1=\"190\" y1=\"113\" x2=\"190\" y2=\"40\" class=\"k\"/><text x=\"200\" y=\"170\" text-anchor=\"middle\" class=\"tn\">spoon (cathode)</text><line x1=\"100\" y1=\"115\" x2=\"166\" y2=\"120\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"130\" y=\"106\" text-anchor=\"middle\" class=\"to\">Ag⁺</text><path d=\"M76 40V26H190V40\" class=\"k1\"/><text x=\"135\" y=\"18\" text-anchor=\"middle\" class=\"tn\">2.0 A</text></svg>"
      },
      {
        "title": "Corrosion as a cell",
        "q": "Rusting starts with 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O. Find $E^{\\circ}_{cell}$ using $E^{\\circ}(\\text{Fe}^{2+}/\\text{Fe}) = -0.44$ V and $E^{\\circ}(\\text{O}_2/\\text{H}_2\\text{O}) = +1.23$ V, and say why salt water speeds it up.",
        "life": "Iron gates, grills and vehicles rust much faster in coastal cities such as Chennai or Mumbai, where the air carries salty spray, than in dry places inland.",
        "solve": "The real thing says: salty moisture makes iron rust faster. Prove it: a drop of water on iron is a tiny cell. $E^{\\circ}_{cell} = 1.23 - (-0.44) = 1.67$ V, large and positive, so rusting is spontaneous. The cell needs ions to carry current through the water drop; dissolved salt supplies many ions, so the current flows more easily and the iron is eaten faster.",
        "cap": "A water drop on iron: the anode under the drop, the cathode at its edge",
        "fig": "<svg viewBox=\"0 0 290 160\"><rect x=\"20\" y=\"100\" width=\"250\" height=\"30\" class=\"fs\"/><rect x=\"20\" y=\"100\" width=\"250\" height=\"30\" class=\"k1\"/><text x=\"145\" y=\"120\" text-anchor=\"middle\" class=\"tn\">iron</text><path d=\"M60 100 C80 30 210 30 230 100 Z\" class=\"fn\"/><path d=\"M60 100 C80 30 210 30 230 100\" class=\"k1\"/><text x=\"145\" y=\"80\" text-anchor=\"middle\" class=\"tr\">Fe → Fe²⁺ + 2e⁻</text><text x=\"40\" y=\"60\" text-anchor=\"middle\" class=\"to\">O₂</text><text x=\"252\" y=\"60\" text-anchor=\"middle\" class=\"to\">O₂</text><line x1=\"48\" y1=\"66\" x2=\"66\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"244\" y1=\"66\" x2=\"226\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"150\" text-anchor=\"middle\" class=\"ts\">salt water: more ions, faster current</text></svg>"
      }
    ]
  }
};
