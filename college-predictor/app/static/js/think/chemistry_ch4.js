/* Chemistry Studio (Class 12), Chapter 4 The d- and f-Block Elements: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "chemistry",
  "id": "ch4",
  "model": {
    "name": "Configuration, stable set, property",
    "idea": "Almost every question in this chapter is an electron-count question in disguise. Write the d (or f) configuration of the atom or ion, look for an extra-stable set (d⁰, d⁵, d¹⁰, or f⁰, f⁷, f¹⁴), then read the property off it: oxidation state, electrode potential, colour, magnetism, size or catalytic power.",
    "steps": [
      {
        "k": "Write the configuration",
        "ask": "Is it the atom or an ion? Which electrons does an ion lose first?",
        "tip": "Atoms fill 4s before 3d, but ions lose the 4s electrons first. Remember the two exceptions: Cr is 3d⁵4s¹ and Cu is 3d¹⁰4s¹."
      },
      {
        "k": "Count d electrons and unpaired ones",
        "ask": "How many d electrons does the ion have, and how many are unpaired by Hund's rule?",
        "tip": "Quick count for a first-series ion: electrons left minus 18. Then d¹ to d⁵ have that many unpaired, d⁶ to d⁹ have 10 minus that many."
      },
      {
        "k": "Look for a stable set",
        "ask": "Does gaining or losing an electron reach, or break, a d⁰, d⁵ or d¹⁰ set?",
        "tip": "A change that reaches a stable set is easy (low ionisation enthalpy, favourable E°). A change that breaks one is hard."
      },
      {
        "k": "Link to the property asked",
        "ask": "Is the question really about bonding energy, size, redox, colour or magnetism?",
        "tip": "Unpaired d electrons give paramagnetism and colour, and strengthen metallic bonding. Poorly shielding d and f electrons make atoms and ions smaller."
      },
      {
        "k": "Test against anchor facts",
        "ask": "Does my answer agree with the facts I am sure of?",
        "tip": "Anchors: Mn shows +2 to +7, only Cu has a positive E°(M²⁺/M), Zn²⁺ and Sc³⁺ are colourless, Mn²⁺ is 5.92 BM, Zr and Hf are 160 and 159 pm."
      }
    ],
    "cues": [
      [
        "an ion is a strong oxidising or reducing agent (Mn³⁺, Cr²⁺, Ce⁴⁺, Eu²⁺)",
        "write the configuration it reaches after the change: d⁵, d³ (half-filled $t_{2g}$), f⁰, f⁷ or f¹⁴ drives it"
      ],
      [
        "magnetic moment, paramagnetic or BM",
        "count the unpaired electrons of the ion, then $\\mu = \\sqrt{n(n+2)}$ BM"
      ],
      [
        "coloured or colourless ion",
        "d⁰ and d¹⁰ have no d–d transition; a partly filled d set absorbs visible light"
      ],
      [
        "an irregular value at Cr, Mn, Cu or Zn",
        "a d⁵ or d¹⁰ set is being formed or broken at that step"
      ],
      [
        "Zr and Hf (or any 4d and 5d pair) are alike",
        "lanthanoid contraction: 4f electrons shield poorly, so the expected size increase is cancelled"
      ],
      [
        "equation for KMnO₄ or K₂Cr₂O₇",
        "electrons taken per ion: MnO₄⁻ takes 5 in acid, 3 in neutral, 1 in strong alkali; Cr₂O₇²⁻ takes 6 in acid"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Fe³⁺ = [Ar] 3d⁵</text><rect x=\"105\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"105\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M114 46V34l-3.5 4.5\" class=\"a\"/><rect x=\"123\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"123\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M132 46V34l-3.5 4.5\" class=\"a\"/><rect x=\"141\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"141\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M150 46V34l-3.5 4.5\" class=\"a\"/><rect x=\"159\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"159\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M168 46V34l-3.5 4.5\" class=\"a\"/><rect x=\"177\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"177\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M186 46V34l-3.5 4.5\" class=\"a\"/><text x=\"100\" y=\"45\" text-anchor=\"end\" class=\"ts\">3d</text><line x1=\"150\" y1=\"58\" x2=\"58\" y2=\"96\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"150\" y1=\"58\" x2=\"150\" y2=\"96\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"150\" y1=\"58\" x2=\"242\" y2=\"96\" class=\"m\" marker-end=\"url(#am)\"/><rect x=\"10\" y=\"100\" width=\"92\" height=\"56\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"100\" width=\"92\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"56\" y=\"122\" text-anchor=\"middle\" class=\"tn\">5 unpaired</text><text x=\"56\" y=\"142\" text-anchor=\"middle\" class=\"ts\">μ = 5.92 BM</text><rect x=\"105\" y=\"100\" width=\"90\" height=\"56\" rx=\"8\" class=\"fo\"/><rect x=\"105\" y=\"100\" width=\"90\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"to\">half-filled</text><text x=\"150\" y=\"142\" text-anchor=\"middle\" class=\"ts\">extra stable</text><rect x=\"198\" y=\"100\" width=\"92\" height=\"56\" rx=\"8\" class=\"fg\"/><rect x=\"198\" y=\"100\" width=\"92\" height=\"56\" rx=\"8\" class=\"k1\"/><text x=\"244\" y=\"122\" text-anchor=\"middle\" class=\"tg\">Fe²⁺ → Fe³⁺</text><text x=\"244\" y=\"142\" text-anchor=\"middle\" class=\"ts\">is easy</text><text x=\"150\" y=\"186\" text-anchor=\"middle\" class=\"ts\">One configuration, several properties</text></svg>",
    "cap": "Write the d set first; the properties follow from it."
  },
  "critical": [
    {
      "type": "why",
      "q": "The enthalpy of atomisation of vanadium is 515 kJ/mol, near the top of the 3d series, but that of zinc is only 126 kJ/mol, the lowest. Why?",
      "hint": "What holds the atoms of a metal together? Which electrons of a transition metal can join in, and how many unpaired d electrons do V (3d³4s²) and Zn (3d¹⁰4s²) have?",
      "answer": "In transition metals the (n−1)d electrons take part in metallic bonding along with the ns electrons. The more unpaired d electrons an atom can share, the stronger the bonding, so the more energy is needed to pull the atoms apart. Vanadium has three unpaired 3d electrons to share, so its bonding is strong. Zinc has a full 3d¹⁰ set with no unpaired d electrons, so only the 4s electrons bond and its enthalpy of atomisation is the lowest in the series.",
      "fig": "<svg viewBox=\"0 0 300 190\"><text x=\"12\" y=\"16\" text-anchor=\"start\" class=\"ts\">ΔaH (kJ/mol)</text><line x1=\"28\" y1=\"160\" x2=\"292\" y2=\"160\" class=\"k1\"/><rect x=\"36\" y=\"81.76\" width=\"17\" height=\"78.24\" class=\"fn\"/><rect x=\"36\" y=\"81.76\" width=\"17\" height=\"78.24\" class=\"k1\"/><text x=\"44.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Sc</text><rect x=\"61\" y=\"46.480000000000004\" width=\"17\" height=\"113.52\" class=\"fn\"/><rect x=\"61\" y=\"46.480000000000004\" width=\"17\" height=\"113.52\" class=\"k1\"/><text x=\"69.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Ti</text><rect x=\"86\" y=\"36.400000000000006\" width=\"17\" height=\"123.6\" class=\"fo\"/><rect x=\"86\" y=\"36.400000000000006\" width=\"17\" height=\"123.6\" class=\"a\"/><text x=\"94.5\" y=\"175\" text-anchor=\"middle\" class=\"to\">V</text><text x=\"94.5\" y=\"30.400000000000006\" text-anchor=\"middle\" class=\"to\">515</text><rect x=\"111\" y=\"64.72\" width=\"17\" height=\"95.28\" class=\"fn\"/><rect x=\"111\" y=\"64.72\" width=\"17\" height=\"95.28\" class=\"k1\"/><text x=\"119.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Cr</text><rect x=\"136\" y=\"92.56\" width=\"17\" height=\"67.44\" class=\"fn\"/><rect x=\"136\" y=\"92.56\" width=\"17\" height=\"67.44\" class=\"k1\"/><text x=\"144.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Mn</text><rect x=\"161\" y=\"60.16\" width=\"17\" height=\"99.84\" class=\"fn\"/><rect x=\"161\" y=\"60.16\" width=\"17\" height=\"99.84\" class=\"k1\"/><text x=\"169.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Fe</text><rect x=\"186\" y=\"58\" width=\"17\" height=\"102\" class=\"fn\"/><rect x=\"186\" y=\"58\" width=\"17\" height=\"102\" class=\"k1\"/><text x=\"194.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Co</text><rect x=\"211\" y=\"56.8\" width=\"17\" height=\"103.2\" class=\"fn\"/><rect x=\"211\" y=\"56.8\" width=\"17\" height=\"103.2\" class=\"k1\"/><text x=\"219.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Ni</text><rect x=\"236\" y=\"78.64\" width=\"17\" height=\"81.36\" class=\"fn\"/><rect x=\"236\" y=\"78.64\" width=\"17\" height=\"81.36\" class=\"k1\"/><text x=\"244.5\" y=\"175\" text-anchor=\"middle\" class=\"ts\">Cu</text><rect x=\"261\" y=\"129.76\" width=\"17\" height=\"30.24\" class=\"fo\"/><rect x=\"261\" y=\"129.76\" width=\"17\" height=\"30.24\" class=\"a\"/><text x=\"269.5\" y=\"175\" text-anchor=\"middle\" class=\"to\">Zn</text><text x=\"269.5\" y=\"123.75999999999999\" text-anchor=\"middle\" class=\"to\">126</text></svg>",
      "cap": "Enthalpy of atomisation across the 3d series (NCERT values)"
    },
    {
      "type": "predict",
      "q": "Cr²⁺ and Mn³⁺ both have the configuration 3d⁴. Predict which one is a reducing agent and which is an oxidising agent in water.",
      "hint": "Write the configuration Cr²⁺ reaches if it loses one electron, and the one Mn³⁺ reaches if it gains one. Is either of those extra stable?",
      "answer": "Cr²⁺ losing an electron gives Cr³⁺, which is d³ with a half-filled $t_{2g}$ level in water, a very stable arrangement. So Cr²⁺ gives away electrons easily: a reducing agent ($E^\\circ$ of Cr³⁺/Cr²⁺ is −0.41 V). Mn³⁺ gaining an electron gives Mn²⁺, which is d⁵, a half-filled d set. So Mn³⁺ takes electrons easily: an oxidising agent ($E^\\circ$ of Mn³⁺/Mn²⁺ is +1.57 V). The same d count gives opposite behaviour because each ion moves towards its own stable set.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"72\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Cr²⁺  3d⁴</text><rect x=\"27\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"27\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M36 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"45\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"45\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M54 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"63\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"63\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M72 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"81\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"81\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M90 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"99\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"99\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><line x1=\"72\" y1=\"58\" x2=\"72\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"80\" y=\"78\" text-anchor=\"start\" class=\"to\">lose e⁻</text><text x=\"72\" y=\"112\" text-anchor=\"middle\" class=\"ts\">Cr³⁺ is d ?</text><text x=\"218\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Mn³⁺  3d⁴</text><rect x=\"173\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"173\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M182 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"191\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"191\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M200 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"209\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"209\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M218 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"227\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"227\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M236 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"245\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"245\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><line x1=\"218\" y1=\"58\" x2=\"218\" y2=\"90\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"226\" y=\"78\" text-anchor=\"start\" class=\"to\">gain e⁻</text><text x=\"218\" y=\"112\" text-anchor=\"middle\" class=\"ts\">Mn²⁺ is d ?</text><text x=\"145\" y=\"142\" text-anchor=\"middle\" class=\"ts\">Which new set is extra stable?</text></svg>",
      "cap": "Two d⁴ ions. Where does each one want to go?"
    },
    {
      "type": "whatif",
      "q": "Atomic size normally grows down a group because a new shell is added. Yet zirconium (4d) is 160 pm and hafnium (5d) is 159 pm. What if the lanthanoid contraction did not happen? How would Hf compare with Zr?",
      "hint": "Between Zr and Hf in the periodic table, which fourteen elements are slipped in? How well do their 4f electrons shield the outer electrons from the nucleus?",
      "answer": "Between Zr and Hf come the fourteen lanthanoids, which fill the 4f subshell. The 4f electrons shield one another poorly, so the effective nuclear charge rises and the size shrinks steadily across them. This shrinking almost exactly cancels the increase expected from the extra shell, so Hf (159 pm) ends up the same size as Zr (160 pm). Without the contraction Hf would be clearly larger than Zr, its chemistry would differ more, and the two metals would be much easier to separate.",
      "fig": "<svg viewBox=\"0 0 300 185\"><text x=\"12\" y=\"16\" text-anchor=\"start\" class=\"ts\">metallic radius (pm)</text><line x1=\"20\" y1=\"150\" x2=\"290\" y2=\"150\" class=\"k1\"/><rect x=\"40\" y=\"47.10000000000001\" width=\"30\" height=\"102.89999999999999\" class=\"fn\"/><rect x=\"40\" y=\"47.10000000000001\" width=\"30\" height=\"102.89999999999999\" class=\"k1\"/><text x=\"55\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Ti</text><text x=\"55\" y=\"41.10000000000001\" text-anchor=\"middle\" class=\"ts\">147</text><rect x=\"100\" y=\"38\" width=\"30\" height=\"112\" class=\"fn\"/><rect x=\"100\" y=\"38\" width=\"30\" height=\"112\" class=\"k1\"/><text x=\"115\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Zr</text><text x=\"115\" y=\"32\" text-anchor=\"middle\" class=\"ts\">160</text><rect x=\"150\" y=\"60\" width=\"70\" height=\"86\" rx=\"6\" class=\"fo\"/><rect x=\"150\" y=\"60\" width=\"70\" height=\"86\" rx=\"6\" class=\"a\"/><text x=\"185\" y=\"92\" text-anchor=\"middle\" class=\"to\">La to Lu</text><text x=\"185\" y=\"110\" text-anchor=\"middle\" class=\"ts\">4f fills</text><text x=\"185\" y=\"126\" text-anchor=\"middle\" class=\"ts\">here</text><rect x=\"240\" y=\"38.7\" width=\"30\" height=\"111.3\" class=\"fn\"/><rect x=\"240\" y=\"38.7\" width=\"30\" height=\"111.3\" class=\"k1\"/><text x=\"255\" y=\"166\" text-anchor=\"middle\" class=\"tn\">Hf</text><text x=\"255\" y=\"32.7\" text-anchor=\"middle\" class=\"ts\">159</text><text x=\"55\" y=\"180\" text-anchor=\"middle\" class=\"ts\">3d</text><text x=\"115\" y=\"180\" text-anchor=\"middle\" class=\"ts\">4d</text><text x=\"255\" y=\"180\" text-anchor=\"middle\" class=\"ts\">5d</text></svg>",
      "cap": "Fourteen lanthanoids sit between Zr and Hf"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"Fe is [Ar] 3d⁶4s², so Fe²⁺ is [Ar] 3d⁴4s² and has 4 unpaired electrons.\" The count of 4 is right. Where is the flaw, and why does it matter?",
      "hint": "When a 3d atom forms a positive ion, which electrons leave first? Try the student's method on Fe³⁺ and compare with its magnetic moment of 5.92 BM.",
      "answer": "Ions lose the 4s electrons first, so Fe²⁺ is [Ar] 3d⁶, not 3d⁴4s². The answer of 4 unpaired is right only by luck: 3d⁶ has one pair and four single electrons, and 3d⁴ also has four. The method fails elsewhere: it would make Fe³⁺ 3d³4s² with 3 unpaired electrons, but Fe³⁺ is really 3d⁵ with 5 unpaired electrons, which fits its moment of 5.92 BM.",
      "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Fe atom</text><rect x=\"60\" y=\"40\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"60\" y=\"40\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M66 56V44l-3.5 4.5\" class=\"k\"/><path d=\"M72 44V56l3.5 -4.5\" class=\"k\"/><rect x=\"78\" y=\"40\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"78\" y=\"40\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M87 56V44l-3.5 4.5\" class=\"k\"/><rect x=\"96\" y=\"40\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"96\" y=\"40\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M105 56V44l-3.5 4.5\" class=\"k\"/><rect x=\"114\" y=\"40\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"114\" y=\"40\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M123 56V44l-3.5 4.5\" class=\"k\"/><rect x=\"132\" y=\"40\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"132\" y=\"40\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M141 56V44l-3.5 4.5\" class=\"k\"/><text x=\"105\" y=\"76\" text-anchor=\"middle\" class=\"ts\">3d</text><rect x=\"190\" y=\"40\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"190\" y=\"40\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M196 56V44l-3.5 4.5\" class=\"k\"/><path d=\"M202 44V56l3.5 -4.5\" class=\"k\"/><text x=\"199\" y=\"76\" text-anchor=\"middle\" class=\"ts\">4s</text><text x=\"145\" y=\"106\" text-anchor=\"middle\" class=\"to\">Fe → Fe²⁺</text><text x=\"145\" y=\"124\" text-anchor=\"middle\" class=\"to\">Which two electrons leave first?</text></svg>",
      "cap": "The iron atom: 3d⁶ 4s²"
    },
    {
      "type": "compare",
      "q": "Compare the oxidation states of the lanthanoids and the actinoids. Why do early actinoids reach +6 (U) and +7 (Np), while lanthanoids keep mainly to +3?",
      "hint": "Compare how close in energy the 5f, 6d and 7s levels are with the 4f, 5d and 6s levels. Which f orbitals are buried more deeply inside the atom?",
      "answer": "In the actinoids the 5f, 6d and 7s levels have very similar energies, and 5f orbitals are less buried than 4f orbitals, so a varying number of electrons can be used in bonding: Th +4, Pa +5, U +6, Np +7, with +3 also common. In the lanthanoids the 4f electrons are buried deep inside and take little part in bonding, so after the 6s electrons and one more are lost, +3 is the usual state. Lanthanoids show +2 or +4 only when that gives an extra-stable f⁰, f⁷ or f¹⁴ set, as in Ce⁴⁺, Eu²⁺ and Yb²⁺."
    },
    {
      "type": "real",
      "q": "In the school laboratory a KMnO₄ titration is always acidified with dilute sulphuric acid, never with hydrochloric acid. Why?",
      "hint": "Acidified permanganate is a strong oxidising agent. Can it oxidise chloride ions? If it did, what would happen to the volume of KMnO₄ you read off the burette?",
      "answer": "Acidified permanganate ($E^\\circ$ = +1.52 V for MnO₄⁻/Mn²⁺) is strong enough to oxidise chloride ions to chlorine gas ($E^\\circ$ = +1.36 V for Cl₂/Cl⁻). With HCl, part of the KMnO₄ would be used up oxidising the acid instead of the sample, so the burette reading would be too high and the result wrong. Dilute sulphuric acid is not oxidised by permanganate, so every drop of KMnO₄ reacts with the sample.",
      "fig": "<svg viewBox=\"0 0 290 195\"><rect x=\"132\" y=\"10\" width=\"16\" height=\"92\" class=\"fo\"/><rect x=\"132\" y=\"10\" width=\"16\" height=\"92\" class=\"k1\"/><path d=\"M137 102h6v14h-6z\" class=\"k1\"/><text x=\"158\" y=\"40\" text-anchor=\"start\" class=\"to\">KMnO₄</text><text x=\"158\" y=\"56\" text-anchor=\"start\" class=\"ts\">burette</text><path d=\"M118 120h44v18l30 42h-104l30 -42z\" class=\"fs\"/><path d=\"M118 120h44v18l30 42h-104l30 -42z\" class=\"k\"/><text x=\"140\" y=\"172\" text-anchor=\"middle\" class=\"ts\">sample</text><text x=\"40\" y=\"140\" text-anchor=\"middle\" class=\"tn\">dil. H₂SO₄ ?</text><text x=\"245\" y=\"140\" text-anchor=\"middle\" class=\"tn\">HCl ?</text></svg>",
      "cap": "Which acid is safe to add to the flask?"
    },
    {
      "type": "predict",
      "q": "Predict which of these aqua ions are coloured: Sc³⁺, Ti³⁺, Ti⁴⁺, Ni²⁺, Zn²⁺.",
      "hint": "Count the 3d electrons of each ion. For an electron to absorb visible light by jumping from one d orbital to another, what must the d set be like?",
      "answer": "Sc³⁺ and Ti⁴⁺ are 3d⁰ and Zn²⁺ is 3d¹⁰: there is either no d electron to jump or no empty d orbital to jump into, so they are colourless. Ti³⁺ (3d¹) is purple and Ni²⁺ (3d⁸) is green: each has a partly filled d set, so an electron can absorb part of visible light and move to a higher d orbital. We see the complementary colour of the light absorbed."
    },
    {
      "type": "compare",
      "q": "The second ionisation enthalpy of Cr (1592 kJ/mol) is higher than that of Mn (1509 kJ/mol), although Mn has the larger nuclear charge. Why?",
      "hint": "Write the configurations of Cr⁺ and Mn⁺. Which electron is removed in the second ionisation in each case, and from what kind of set?",
      "answer": "Cr is 3d⁵4s¹, so Cr⁺ is 3d⁵: the second electron has to come out of a stable half-filled d⁵ set, which costs extra energy. Mn is 3d⁵4s², so Mn⁺ is 3d⁵4s¹: the second electron is the single 4s electron, which leaves easily and leaves behind the stable d⁵ set in Mn²⁺. So the second ionisation enthalpy of Cr is higher than that of Mn.",
      "fig": "<svg viewBox=\"0 0 290 150\"><text x=\"20\" y=\"44\" text-anchor=\"start\" class=\"tn\">Cr</text><rect x=\"50\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"50\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M59 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"68\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"68\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M77 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"86\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"86\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M95 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"104\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"104\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M113 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"122\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"122\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M131 46V34l-3.5 4.5\" class=\"k\"/><rect x=\"160\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"160\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M169 46V34l-3.5 4.5\" class=\"k\"/><text x=\"95\" y=\"66\" text-anchor=\"middle\" class=\"ts\">3d</text><text x=\"169\" y=\"66\" text-anchor=\"middle\" class=\"ts\">4s</text><text x=\"20\" y=\"104\" text-anchor=\"start\" class=\"tn\">Mn</text><rect x=\"50\" y=\"90\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"50\" y=\"90\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M59 106V94l-3.5 4.5\" class=\"k\"/><rect x=\"68\" y=\"90\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"68\" y=\"90\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M77 106V94l-3.5 4.5\" class=\"k\"/><rect x=\"86\" y=\"90\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"86\" y=\"90\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M95 106V94l-3.5 4.5\" class=\"k\"/><rect x=\"104\" y=\"90\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"104\" y=\"90\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M113 106V94l-3.5 4.5\" class=\"k\"/><rect x=\"122\" y=\"90\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"122\" y=\"90\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M131 106V94l-3.5 4.5\" class=\"k\"/><rect x=\"160\" y=\"90\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"160\" y=\"90\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M166 106V94l-3.5 4.5\" class=\"k\"/><path d=\"M172 94V106l3.5 -4.5\" class=\"k\"/><text x=\"95\" y=\"126\" text-anchor=\"middle\" class=\"ts\">3d</text><text x=\"169\" y=\"126\" text-anchor=\"middle\" class=\"ts\">4s</text><text x=\"240\" y=\"74\" text-anchor=\"middle\" class=\"to\">Remove two</text><text x=\"240\" y=\"90\" text-anchor=\"middle\" class=\"to\">electrons:</text><text x=\"240\" y=\"106\" text-anchor=\"middle\" class=\"to\">which ones?</text></svg>",
      "cap": "The atoms: Cr is 3d⁵4s¹, Mn is 3d⁵4s²"
    }
  ],
  "worked": [
    {
      "title": "Which ion has a moment of 4.90 BM?",
      "level": "Board 3 marks · JEE Main",
      "q": "The spin-only magnetic moment of an aqua ion M²⁺ of the first transition series is 4.90 BM. (a) How many unpaired electrons does it have? (b) Which two M²⁺ ions fit? (c) Using $E^\\circ$(M³⁺/M²⁺) = −0.41 V for Cr and +0.77 V for Fe, say which of the two is the stronger reducing agent.",
      "hard": "The formula has to be used backwards, and a count of unpaired electrons fits two different d counts. Many students stop at one ion, or count the 4s electrons that the ion no longer has.",
      "steps": [
        {
          "move": "Read",
          "think": "They give $\\mu$ and want $n$ first. Then the ion, then a redox comparison using the two $E^\\circ$ values.",
          "write": "Given: $\\mu = 4.90$ BM, ion M²⁺, 3d series."
        },
        {
          "move": "Recall",
          "think": "Spin-only formula. I will square both sides so the root goes away.",
          "write": "$\\mu = \\sqrt{n(n+2)} \\Rightarrow n(n+2) = \\mu^2$"
        },
        {
          "move": "Do",
          "think": "$4.90^2$ is about 24.0. Which whole number times (itself plus 2) gives 24? 4 times 6. I could solve the quadratic, but trying small whole numbers is quicker.",
          "write": "$n^2 + 2n = 24.0 \\Rightarrow n = 4$ (since $4 \\times 6 = 24$)",
          "fig": "<svg viewBox=\"0 0 300 100\"><text x=\"28\" y=\"30\" text-anchor=\"middle\" class=\"tn\">n</text><text x=\"28\" y=\"60\" text-anchor=\"middle\" class=\"tn\">n(n+2)</text><rect x=\"72\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"fw\"/><rect x=\"72\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\" class=\"t\">1</text><text x=\"90\" y=\"60\" text-anchor=\"middle\" class=\"t\">3</text><rect x=\"116\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"fw\"/><rect x=\"116\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"134\" y=\"30\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"134\" y=\"60\" text-anchor=\"middle\" class=\"t\">8</text><rect x=\"160\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"fw\"/><rect x=\"160\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"178\" y=\"30\" text-anchor=\"middle\" class=\"t\">3</text><text x=\"178\" y=\"60\" text-anchor=\"middle\" class=\"t\">15</text><rect x=\"204\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"fo\"/><rect x=\"204\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"a\"/><text x=\"222\" y=\"30\" text-anchor=\"middle\" class=\"to\">4</text><text x=\"222\" y=\"60\" text-anchor=\"middle\" class=\"to\">24</text><rect x=\"248\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"fw\"/><rect x=\"248\" y=\"14\" width=\"36\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"266\" y=\"30\" text-anchor=\"middle\" class=\"t\">5</text><text x=\"266\" y=\"60\" text-anchor=\"middle\" class=\"t\">35</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">μ² = 4.90² ≈ 24.0</text></svg>",
          "cap": "Only n = 4 gives n(n + 2) = 24"
        },
        {
          "move": "Reason",
          "think": "Four unpaired electrons: d⁴ (four singles) or d⁶ (one pair and four singles). For M²⁺ the d count is (Z − 2) − 18. d⁴ needs Z = 24, which is Cr. d⁶ needs Z = 26, which is Fe. I must not forget the d⁶ case.",
          "write": "d⁴: Cr²⁺ (Z = 24). d⁶: Fe²⁺ (Z = 26).",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"14\" y=\"34\" text-anchor=\"start\" class=\"tn\">d⁴</text><rect x=\"44\" y=\"20\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"44\" y=\"20\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M53 36V24l-3.5 4.5\" class=\"k\"/><rect x=\"62\" y=\"20\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"62\" y=\"20\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M71 36V24l-3.5 4.5\" class=\"k\"/><rect x=\"80\" y=\"20\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"80\" y=\"20\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M89 36V24l-3.5 4.5\" class=\"k\"/><rect x=\"98\" y=\"20\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"98\" y=\"20\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M107 36V24l-3.5 4.5\" class=\"k\"/><rect x=\"116\" y=\"20\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"116\" y=\"20\" width=\"18\" height=\"20\" class=\"k1\"/><text x=\"150\" y=\"34\" text-anchor=\"start\" class=\"tn\">Cr²⁺ (Z = 24)</text><text x=\"14\" y=\"84\" text-anchor=\"start\" class=\"tn\">d⁶</text><rect x=\"44\" y=\"70\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"44\" y=\"70\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M50 86V74l-3.5 4.5\" class=\"k\"/><path d=\"M56 74V86l3.5 -4.5\" class=\"k\"/><rect x=\"62\" y=\"70\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"62\" y=\"70\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M71 86V74l-3.5 4.5\" class=\"k\"/><rect x=\"80\" y=\"70\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"80\" y=\"70\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M89 86V74l-3.5 4.5\" class=\"k\"/><rect x=\"98\" y=\"70\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"98\" y=\"70\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M107 86V74l-3.5 4.5\" class=\"k\"/><rect x=\"116\" y=\"70\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"116\" y=\"70\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M125 86V74l-3.5 4.5\" class=\"k\"/><text x=\"150\" y=\"84\" text-anchor=\"start\" class=\"tn\">Fe²⁺ (Z = 26)</text><text x=\"150\" y=\"113\" text-anchor=\"middle\" class=\"to\">both: 4 single electrons</text></svg>",
          "cap": "Four unpaired electrons: d⁴ or d⁶"
        },
        {
          "move": "Reason",
          "think": "A more negative $E^\\circ$(M³⁺/M²⁺) means M³⁺ is hard to reduce, so M²⁺ is easily oxidised, so it is a stronger reducing agent. −0.41 V is more negative than +0.77 V. It also fits the configurations: Cr²⁺ goes to d³ with a half-filled $t_{2g}$ level.",
          "write": "Cr²⁺ is the stronger reducing agent ($-0.41 \\text{ V} \\lt +0.77 \\text{ V}$).",
          "fig": "<svg viewBox=\"0 0 300 160\"><line x1=\"70\" y1=\"150\" x2=\"70\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"78\" y=\"20\" text-anchor=\"start\" class=\"ts\">E° (V)</text><line x1=\"64\" y1=\"100\" x2=\"76\" y2=\"100\" class=\"k1\"/><text x=\"58\" y=\"104\" text-anchor=\"end\" class=\"ts\">0</text><line x1=\"64\" y1=\"40\" x2=\"76\" y2=\"40\" class=\"k\"/><text x=\"58\" y=\"44\" text-anchor=\"end\" class=\"tn\">+0.77</text><text x=\"86\" y=\"44\" text-anchor=\"start\" class=\"tn\">Fe³⁺/Fe²⁺</text><line x1=\"64\" y1=\"132\" x2=\"76\" y2=\"132\" class=\"a\"/><text x=\"58\" y=\"136\" text-anchor=\"end\" class=\"to\">−0.41</text><text x=\"86\" y=\"136\" text-anchor=\"start\" class=\"to\">Cr³⁺/Cr²⁺</text><line x1=\"250\" y1=\"50\" x2=\"250\" y2=\"128\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"244\" y=\"82\" text-anchor=\"end\" class=\"ts\">M²⁺ more</text><text x=\"244\" y=\"96\" text-anchor=\"end\" class=\"ts\">easily</text><text x=\"244\" y=\"110\" text-anchor=\"end\" class=\"ts\">oxidised</text></svg>",
          "cap": "The more negative E°(M³⁺/M²⁺), the stronger M²⁺ is as a reductant"
        },
        {
          "move": "Check",
          "think": "Put $n = 4$ back: $\\sqrt{4 \\times 6} = \\sqrt{24}$, which is 4.899, so 4.90 BM. Both ions are paramagnetic with four unpaired electrons, as needed.",
          "write": "$\\sqrt{24} = 4.90$ BM ✓"
        }
      ],
      "answer": "(a) $n = 4$. (b) Cr²⁺ (3d⁴) and Fe²⁺ (3d⁶). (c) Cr²⁺, because its $E^\\circ$(M³⁺/M²⁺) is negative (−0.41 V): it is easily oxidised to the stable d³ Cr³⁺.",
      "carry": "Run the moment formula backwards by squaring: $n(n+2) = \\mu^2$. Then remember that one value of $n$ (1 to 4) fits two d counts, $n$ and $10 - n$, so look for both ions.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"30\" width=\"90\" height=\"46\" rx=\"8\" class=\"fn\"/><rect x=\"10\" y=\"30\" width=\"90\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"55\" y=\"58\" text-anchor=\"middle\" class=\"tn\">M²⁺ (aq)</text><line x1=\"104\" y1=\"53\" x2=\"146\" y2=\"53\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"150\" y=\"30\" width=\"140\" height=\"46\" rx=\"8\" class=\"fo\"/><rect x=\"150\" y=\"30\" width=\"140\" height=\"46\" rx=\"8\" class=\"k1\"/><text x=\"220\" y=\"50\" text-anchor=\"middle\" class=\"to\">μ = 4.90 BM</text><text x=\"220\" y=\"67\" text-anchor=\"middle\" class=\"ts\">n = ?   M = ?</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">first transition series, spin-only</text></svg>",
      "cap": "Measured: 4.90 BM. Find n, then the ion."
    },
    {
      "title": "Balancing dichromate with iron(II)",
      "level": "Board 3 marks",
      "q": "Write the balanced ionic equation for the oxidation of iron(II) ions by acidified potassium dichromate, starting from half-equations. How many moles of Fe²⁺ does one mole of Cr₂O₇²⁻ oxidise, and why is it not 3?",
      "hard": "The equation has many species, and students often write a 3-electron change because chromium goes from +6 to +3. Without a method the H⁺ and H₂O never come out right.",
      "steps": [
        {
          "move": "Read",
          "think": "Acid medium, dichromate is the oxidant, Fe²⁺ is the reductant. In acid, orange dichromate goes to green Cr³⁺ and Fe²⁺ goes to Fe³⁺.",
          "write": "Cr₂O₇²⁻ → Cr³⁺ and Fe²⁺ → Fe³⁺ (acid)"
        },
        {
          "move": "Recall",
          "think": "Chromium in dichromate: 2x + 7(−2) = −2, so x = +6. Each Cr gains 3 electrons to become +3. But there are two Cr atoms in one ion, so 6 electrons in all. That is the trap.",
          "write": "Cr: +6 → +3, two Cr atoms, so 6e⁻ per Cr₂O₇²⁻",
          "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"20\" y=\"20\" width=\"90\" height=\"36\" rx=\"6\" class=\"fo\"/><rect x=\"20\" y=\"20\" width=\"90\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"65\" y=\"43\" text-anchor=\"middle\" class=\"to\">Cr (+6)</text><rect x=\"20\" y=\"68\" width=\"90\" height=\"36\" rx=\"6\" class=\"fo\"/><rect x=\"20\" y=\"68\" width=\"90\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"65\" y=\"91\" text-anchor=\"middle\" class=\"to\">Cr (+6)</text><line x1=\"114\" y1=\"38\" x2=\"186\" y2=\"38\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"tn\">+3e⁻</text><line x1=\"114\" y1=\"86\" x2=\"186\" y2=\"86\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"78\" text-anchor=\"middle\" class=\"tn\">+3e⁻</text><rect x=\"190\" y=\"20\" width=\"90\" height=\"36\" rx=\"6\" class=\"fg\"/><rect x=\"190\" y=\"20\" width=\"90\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"235\" y=\"43\" text-anchor=\"middle\" class=\"tg\">Cr³⁺</text><rect x=\"190\" y=\"68\" width=\"90\" height=\"36\" rx=\"6\" class=\"fg\"/><rect x=\"190\" y=\"68\" width=\"90\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"235\" y=\"91\" text-anchor=\"middle\" class=\"tg\">Cr³⁺</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"to\">total: 6e⁻ per Cr₂O₇²⁻</text></svg>",
          "cap": "Two Cr atoms, three electrons each"
        },
        {
          "move": "Plan",
          "think": "Balance the dichromate half in a fixed order: Cr atoms, then electrons, then O with H₂O, then H with H⁺. Seven O atoms need 7 H₂O, which need 14 H⁺.",
          "write": "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O"
        },
        {
          "move": "Do",
          "think": "Each Fe²⁺ gives one electron, so six of them supply the six electrons. Add the two halves; the electrons cancel.",
          "write": "6Fe²⁺ → 6Fe³⁺ + 6e⁻, so Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O"
        },
        {
          "move": "Check",
          "think": "Atoms: 2 Cr, 7 O, 14 H, 6 Fe on each side. Charge on the left: −2 + 14 + 12 = +24. On the right: +6 + 18 = +24. Balanced.",
          "write": "Charge: $-2 + 14 + 12 = +24$ and $6 + 18 = +24$ ✓",
          "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"50\" y=\"10\" width=\"70\" height=\"26\" class=\"fn\"/><rect x=\"50\" y=\"10\" width=\"70\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"10\" width=\"65\" height=\"26\" class=\"fn\"/><rect x=\"120\" y=\"10\" width=\"65\" height=\"26\" class=\"k1\"/><rect x=\"185\" y=\"10\" width=\"65\" height=\"26\" class=\"fn\"/><rect x=\"185\" y=\"10\" width=\"65\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"28\" text-anchor=\"middle\" class=\"tn\"></text><text x=\"152.5\" y=\"28\" text-anchor=\"middle\" class=\"tn\">left</text><text x=\"217.5\" y=\"28\" text-anchor=\"middle\" class=\"tn\">right</text><rect x=\"50\" y=\"36\" width=\"70\" height=\"26\" class=\"fw\"/><rect x=\"50\" y=\"36\" width=\"70\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"36\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"120\" y=\"36\" width=\"65\" height=\"26\" class=\"k1\"/><rect x=\"185\" y=\"36\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"185\" y=\"36\" width=\"65\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"54\" text-anchor=\"middle\" class=\"tn\">Cr</text><text x=\"152.5\" y=\"54\" text-anchor=\"middle\" class=\"t\">2</text><text x=\"217.5\" y=\"54\" text-anchor=\"middle\" class=\"t\">2</text><rect x=\"50\" y=\"62\" width=\"70\" height=\"26\" class=\"fw\"/><rect x=\"50\" y=\"62\" width=\"70\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"62\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"120\" y=\"62\" width=\"65\" height=\"26\" class=\"k1\"/><rect x=\"185\" y=\"62\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"185\" y=\"62\" width=\"65\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"80\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"152.5\" y=\"80\" text-anchor=\"middle\" class=\"t\">7</text><text x=\"217.5\" y=\"80\" text-anchor=\"middle\" class=\"t\">7</text><rect x=\"50\" y=\"88\" width=\"70\" height=\"26\" class=\"fw\"/><rect x=\"50\" y=\"88\" width=\"70\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"88\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"120\" y=\"88\" width=\"65\" height=\"26\" class=\"k1\"/><rect x=\"185\" y=\"88\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"185\" y=\"88\" width=\"65\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"106\" text-anchor=\"middle\" class=\"tn\">H</text><text x=\"152.5\" y=\"106\" text-anchor=\"middle\" class=\"t\">14</text><text x=\"217.5\" y=\"106\" text-anchor=\"middle\" class=\"t\">14</text><rect x=\"50\" y=\"114\" width=\"70\" height=\"26\" class=\"fw\"/><rect x=\"50\" y=\"114\" width=\"70\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"114\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"120\" y=\"114\" width=\"65\" height=\"26\" class=\"k1\"/><rect x=\"185\" y=\"114\" width=\"65\" height=\"26\" class=\"fw\"/><rect x=\"185\" y=\"114\" width=\"65\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"132\" text-anchor=\"middle\" class=\"tn\">Fe</text><text x=\"152.5\" y=\"132\" text-anchor=\"middle\" class=\"t\">6</text><text x=\"217.5\" y=\"132\" text-anchor=\"middle\" class=\"t\">6</text><rect x=\"50\" y=\"140\" width=\"70\" height=\"26\" class=\"fw\"/><rect x=\"50\" y=\"140\" width=\"70\" height=\"26\" class=\"k1\"/><rect x=\"120\" y=\"140\" width=\"65\" height=\"26\" class=\"fg\"/><rect x=\"120\" y=\"140\" width=\"65\" height=\"26\" class=\"k1\"/><rect x=\"185\" y=\"140\" width=\"65\" height=\"26\" class=\"fg\"/><rect x=\"185\" y=\"140\" width=\"65\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"158\" text-anchor=\"middle\" class=\"tn\">charge</text><text x=\"152.5\" y=\"158\" text-anchor=\"middle\" class=\"tg\">+24</text><text x=\"217.5\" y=\"158\" text-anchor=\"middle\" class=\"tg\">+24</text><text x=\"270\" y=\"153\" text-anchor=\"middle\" class=\"tg\">✓</text></svg>",
          "cap": "Count every atom and the charge on both sides"
        }
      ],
      "answer": "Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O. One mole of dichromate oxidises 6 moles of Fe²⁺, because the ion contains two Cr atoms and each gains 3 electrons.",
      "carry": "Count electrons per ion, not per atom, and balance in the same order every time: atoms of the metal, electrons, O with H₂O, H with H⁺, then check the charge.",
      "fig": "<svg viewBox=\"0 0 300 130\"><path d=\"M20 30v70h80v-70\" class=\"fo\"/><path d=\"M20 30v70h80v-70\" class=\"k\"/><text x=\"60\" y=\"60\" text-anchor=\"middle\" class=\"to\">Cr₂O₇²⁻</text><text x=\"60\" y=\"78\" text-anchor=\"middle\" class=\"ts\">+ H⁺</text><text x=\"60\" y=\"120\" text-anchor=\"middle\" class=\"ts\">orange</text><line x1=\"110\" y1=\"65\" x2=\"186\" y2=\"65\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"148\" y=\"55\" text-anchor=\"middle\" class=\"tn\">+ Fe²⁺</text><path d=\"M200 30v70h80v-70\" class=\"fg\"/><path d=\"M200 30v70h80v-70\" class=\"k\"/><text x=\"240\" y=\"60\" text-anchor=\"middle\" class=\"tg\">Cr³⁺</text><text x=\"240\" y=\"78\" text-anchor=\"middle\" class=\"ts\">+ Fe³⁺</text><text x=\"240\" y=\"120\" text-anchor=\"middle\" class=\"ts\">green</text></svg>",
      "cap": "Orange dichromate oxidises Fe²⁺ and turns green"
    },
    {
      "title": "Counting paramagnetic d- and f-block ions",
      "level": "JEE Main",
      "q": "How many of these ions are paramagnetic? Sc³⁺, Ti³⁺, Cu⁺, Zn²⁺, Co²⁺, La³⁺, Ce⁴⁺, Gd³⁺, Yb²⁺, Lu³⁺ (Z: Sc 21, Ti 22, Co 27, Cu 29, Zn 30, La 57, Ce 58, Gd 64, Yb 70, Lu 71).",
      "hard": "Ten ions from two blocks, and the f-block configurations look frightening. A slow configuration for each one wastes time and invites mistakes.",
      "steps": [
        {
          "move": "Read",
          "think": "Paramagnetic means at least one unpaired electron. So I only need the d or f count of each ion, then ask: is it empty, full, or in between?",
          "write": "Paramagnetic if the d or f set is neither empty nor full (for these ions)."
        },
        {
          "move": "Idea",
          "think": "A shortcut: these cations have lost all their outer s electrons, so the electrons left over after the noble-gas core are all d (or f) electrons. Electrons left = Z − charge. Subtract 18 for [Ar] or 54 for [Xe].",
          "write": "d count = (Z − charge) − 18; f count = (Z − charge) − 54",
          "fig": "<svg viewBox=\"0 0 300 110\"><text x=\"150\" y=\"24\" text-anchor=\"middle\" class=\"tn\">count = (Z − charge) − core</text><text x=\"150\" y=\"44\" text-anchor=\"middle\" class=\"ts\">core: 18 for [Ar], 54 for [Xe]</text><rect x=\"40\" y=\"58\" width=\"220\" height=\"36\" rx=\"8\" class=\"fo\"/><rect x=\"40\" y=\"58\" width=\"220\" height=\"36\" rx=\"8\" class=\"a\"/><text x=\"150\" y=\"81\" text-anchor=\"middle\" class=\"to\">Gd³⁺: 64 − 3 − 54 = 7, so 4f⁷</text></svg>",
          "cap": "One line gives the d or f count"
        },
        {
          "move": "Do",
          "think": "d-block: Sc³⁺ 21 − 3 − 18 = 0. Ti³⁺ 22 − 3 − 18 = 1. Cu⁺ 29 − 1 − 18 = 10. Zn²⁺ 30 − 2 − 18 = 10. Co²⁺ 27 − 2 − 18 = 7.",
          "write": "d⁰, d¹, d¹⁰, d¹⁰, d⁷: only Ti³⁺ and Co²⁺ have unpaired electrons."
        },
        {
          "move": "Do",
          "think": "f-block: La³⁺ 57 − 3 − 54 = 0. Ce⁴⁺ 58 − 4 − 54 = 0. Gd³⁺ 64 − 3 − 54 = 7. Yb²⁺ 70 − 2 − 54 = 14. Lu³⁺ 71 − 3 − 54 = 14.",
          "write": "f⁰, f⁰, f⁷, f¹⁴, f¹⁴: only Gd³⁺ has unpaired electrons."
        },
        {
          "move": "Check",
          "think": "The empty and full sets are exactly the ones the chapter calls extra stable, and they match the facts: Sc³⁺ and Zn²⁺ are colourless, Ce⁴⁺ is f⁰, Yb²⁺ is f¹⁴. Count: Ti³⁺, Co²⁺, Gd³⁺.",
          "write": "Paramagnetic: Ti³⁺, Co²⁺, Gd³⁺, so 3 ✓",
          "fig": "<svg viewBox=\"0 0 300 138\"><rect x=\"10\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"10\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"35\" y=\"29\" text-anchor=\"middle\" class=\"tn\">Sc³⁺</text><text x=\"35\" y=\"47\" text-anchor=\"middle\" class=\"ts\">d⁰</text><rect x=\"67\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"fo\"/><rect x=\"67\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"a\"/><text x=\"92\" y=\"29\" text-anchor=\"middle\" class=\"to\">Ti³⁺</text><text x=\"92\" y=\"47\" text-anchor=\"middle\" class=\"ts\">d¹</text><rect x=\"124\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"124\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"149\" y=\"29\" text-anchor=\"middle\" class=\"tn\">Cu⁺</text><text x=\"149\" y=\"47\" text-anchor=\"middle\" class=\"ts\">d¹⁰</text><rect x=\"181\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"181\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"206\" y=\"29\" text-anchor=\"middle\" class=\"tn\">Zn²⁺</text><text x=\"206\" y=\"47\" text-anchor=\"middle\" class=\"ts\">d¹⁰</text><rect x=\"238\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"fo\"/><rect x=\"238\" y=\"10\" width=\"50\" height=\"46\" rx=\"6\" class=\"a\"/><text x=\"263\" y=\"29\" text-anchor=\"middle\" class=\"to\">Co²⁺</text><text x=\"263\" y=\"47\" text-anchor=\"middle\" class=\"ts\">d⁷</text><rect x=\"10\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"10\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"35\" y=\"85\" text-anchor=\"middle\" class=\"tn\">La³⁺</text><text x=\"35\" y=\"103\" text-anchor=\"middle\" class=\"ts\">f⁰</text><rect x=\"67\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"67\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"92\" y=\"85\" text-anchor=\"middle\" class=\"tn\">Ce⁴⁺</text><text x=\"92\" y=\"103\" text-anchor=\"middle\" class=\"ts\">f⁰</text><rect x=\"124\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"fo\"/><rect x=\"124\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"a\"/><text x=\"149\" y=\"85\" text-anchor=\"middle\" class=\"to\">Gd³⁺</text><text x=\"149\" y=\"103\" text-anchor=\"middle\" class=\"ts\">f⁷</text><rect x=\"181\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"181\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"206\" y=\"85\" text-anchor=\"middle\" class=\"tn\">Yb²⁺</text><text x=\"206\" y=\"103\" text-anchor=\"middle\" class=\"ts\">f¹⁴</text><rect x=\"238\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"fw\"/><rect x=\"238\" y=\"66\" width=\"50\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"263\" y=\"85\" text-anchor=\"middle\" class=\"tn\">Lu³⁺</text><text x=\"263\" y=\"103\" text-anchor=\"middle\" class=\"ts\">f¹⁴</text><text x=\"150\" y=\"131\" text-anchor=\"middle\" class=\"to\">orange: paramagnetic (3 ions)</text></svg>",
          "cap": "Only the partly filled sets are paramagnetic"
        }
      ],
      "answer": "Three: Ti³⁺ (3d¹), Co²⁺ (3d⁷) and Gd³⁺ (4f⁷). The other seven have empty (d⁰, f⁰) or full (d¹⁰, f¹⁴) sets and are diamagnetic.",
      "carry": "For a transition or inner-transition cation, (Z − charge) minus the noble-gas core gives the d or f count in one line. Empty and full sets mean diamagnetic; anything in between means paramagnetic.",
      "fig": "<svg viewBox=\"0 0 300 130\"><text x=\"10\" y=\"22\" text-anchor=\"start\" class=\"ts\">d-block</text><text x=\"10\" y=\"82\" text-anchor=\"start\" class=\"ts\">f-block</text><rect x=\"10\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"10\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"35\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Sc³⁺</text><rect x=\"67\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"67\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"92\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Ti³⁺</text><rect x=\"124\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"124\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"149\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Cu⁺</text><rect x=\"181\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"181\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"206\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Zn²⁺</text><rect x=\"238\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"238\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"263\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Co²⁺</text><rect x=\"10\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"10\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"35\" y=\"110\" text-anchor=\"middle\" class=\"tn\">La³⁺</text><rect x=\"67\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"67\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"92\" y=\"110\" text-anchor=\"middle\" class=\"tn\">Ce⁴⁺</text><rect x=\"124\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"124\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"149\" y=\"110\" text-anchor=\"middle\" class=\"tn\">Gd³⁺</text><rect x=\"181\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"181\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"206\" y=\"110\" text-anchor=\"middle\" class=\"tn\">Yb²⁺</text><rect x=\"238\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"238\" y=\"90\" width=\"50\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"263\" y=\"110\" text-anchor=\"middle\" class=\"tn\">Lu³⁺</text></svg>",
      "cap": "Ten ions from the d- and f-blocks"
    }
  ],
  "stuck": [
    {
      "move": "Draw the orbital boxes",
      "how": "Five boxes for d (seven for f), filled one arrow at a time by Hund's rule. The picture shows the unpaired electrons and any stable set at a glance.",
      "eg": "For Mn²⁺ (3d⁵), five boxes with one arrow each: five unpaired electrons, a half-filled set, $\\mu$ = 5.92 BM.",
      "fig": "<svg viewBox=\"0 0 260 120\"><text x=\"130\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Mn²⁺ = [Ar] 3d⁵</text><rect x=\"85\" y=\"32\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"85\" y=\"32\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M94 48V36l-3.5 4.5\" class=\"a\"/><rect x=\"103\" y=\"32\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"103\" y=\"32\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M112 48V36l-3.5 4.5\" class=\"a\"/><rect x=\"121\" y=\"32\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"121\" y=\"32\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M130 48V36l-3.5 4.5\" class=\"a\"/><rect x=\"139\" y=\"32\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"139\" y=\"32\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M148 48V36l-3.5 4.5\" class=\"a\"/><rect x=\"157\" y=\"32\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"157\" y=\"32\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M166 48V36l-3.5 4.5\" class=\"a\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" class=\"ts\">five single electrons</text><text x=\"130\" y=\"100\" text-anchor=\"middle\" class=\"tg\">n = 5, μ = √35 = 5.92 BM</text></svg>",
      "cap": "Mn²⁺: one arrow in each of the five boxes"
    },
    {
      "move": "Look for the pattern in d⁰, d⁵ and d¹⁰",
      "how": "When a value in the 3d table breaks the trend, find which element has, or reaches, an empty, half-filled or full set.",
      "eg": "Mn and Zn break the trend in enthalpy of atomisation and in $E^\\circ$(M²⁺/M): Mn²⁺ is d⁵ and Zn²⁺ is d¹⁰.",
      "fig": "<svg viewBox=\"0 0 280 170\"><text x=\"10\" y=\"16\" text-anchor=\"start\" class=\"ts\">ΔaH (kJ/mol)</text><line x1=\"20\" y1=\"140\" x2=\"272\" y2=\"140\" class=\"k1\"/><polyline points=\"32,68.28 58,35.94 84,26.700000000000003 110,52.66 136,78.18 162,48.480000000000004 188,46.5 214,45.400000000000006 240,65.42 266,112.28\" class=\"k1\"/><circle cx=\"32\" cy=\"68.28\" r=\"3\" class=\"neg\"/><text x=\"32\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Sc</text><circle cx=\"58\" cy=\"35.94\" r=\"3\" class=\"neg\"/><text x=\"58\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Ti</text><circle cx=\"84\" cy=\"26.700000000000003\" r=\"3\" class=\"neg\"/><text x=\"84\" y=\"155\" text-anchor=\"middle\" class=\"ts\">V</text><circle cx=\"110\" cy=\"52.66\" r=\"3\" class=\"neg\"/><text x=\"110\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Cr</text><circle cx=\"136\" cy=\"78.18\" r=\"5\" class=\"dot\"/><text x=\"136\" y=\"155\" text-anchor=\"middle\" class=\"to\">Mn</text><circle cx=\"162\" cy=\"48.480000000000004\" r=\"3\" class=\"neg\"/><text x=\"162\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Fe</text><circle cx=\"188\" cy=\"46.5\" r=\"3\" class=\"neg\"/><text x=\"188\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Co</text><circle cx=\"214\" cy=\"45.400000000000006\" r=\"3\" class=\"neg\"/><text x=\"214\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Ni</text><circle cx=\"240\" cy=\"65.42\" r=\"3\" class=\"neg\"/><text x=\"240\" y=\"155\" text-anchor=\"middle\" class=\"ts\">Cu</text><circle cx=\"266\" cy=\"112.28\" r=\"5\" class=\"dot\"/><text x=\"266\" y=\"155\" text-anchor=\"middle\" class=\"to\">Zn</text><text x=\"136\" y=\"100\" text-anchor=\"middle\" class=\"to\">d⁵</text><text x=\"256\" y=\"108\" text-anchor=\"end\" class=\"to\">d¹⁰</text></svg>",
      "cap": "The dips sit at d⁵ (Mn) and d¹⁰ (Zn)"
    },
    {
      "move": "Try an extreme case",
      "how": "Test your rule on the simplest ions: empty d⁰ and full d¹⁰. A correct rule must give a sensible answer there.",
      "eg": "Your colour rule must say Sc³⁺ (d⁰) and Zn²⁺ (d¹⁰) are colourless, and your moment rule must give $\\mu = 0$ for both.",
      "fig": "<svg viewBox=\"0 0 280 120\"><text x=\"70\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Sc³⁺  d⁰</text><rect x=\"25\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"25\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><rect x=\"43\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"43\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><rect x=\"61\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"61\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><rect x=\"79\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"79\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><rect x=\"97\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"97\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Zn²⁺  d¹⁰</text><rect x=\"165\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"165\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M171 46V34l-3.5 4.5\" class=\"k\"/><path d=\"M177 34V46l3.5 -4.5\" class=\"k\"/><rect x=\"183\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"183\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M189 46V34l-3.5 4.5\" class=\"k\"/><path d=\"M195 34V46l3.5 -4.5\" class=\"k\"/><rect x=\"201\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"201\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M207 46V34l-3.5 4.5\" class=\"k\"/><path d=\"M213 34V46l3.5 -4.5\" class=\"k\"/><rect x=\"219\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"219\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M225 46V34l-3.5 4.5\" class=\"k\"/><path d=\"M231 34V46l3.5 -4.5\" class=\"k\"/><rect x=\"237\" y=\"30\" width=\"18\" height=\"20\" class=\"fw\"/><rect x=\"237\" y=\"30\" width=\"18\" height=\"20\" class=\"k1\"/><path d=\"M243 46V34l-3.5 4.5\" class=\"k\"/><path d=\"M249 34V46l3.5 -4.5\" class=\"k\"/><text x=\"70\" y=\"76\" text-anchor=\"middle\" class=\"ts\">nothing to jump</text><text x=\"210\" y=\"76\" text-anchor=\"middle\" class=\"ts\">nowhere to jump</text><text x=\"140\" y=\"106\" text-anchor=\"middle\" class=\"tg\">μ = 0 and colourless, both</text></svg>",
      "cap": "Test any rule on d⁰ and d¹⁰ first"
    },
    {
      "move": "Borrow a solved pattern",
      "how": "Reuse a method you already trust from a textbook example: same steps, new species.",
      "eg": "Balance MnO₄⁻ with Fe²⁺ exactly like Cr₂O₇²⁻ with Fe²⁺: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O, then 5Fe²⁺ to supply 5 electrons.",
      "fig": "<svg viewBox=\"0 0 300 125\"><rect x=\"10\" y=\"10\" width=\"280\" height=\"34\" rx=\"6\" class=\"fs\"/><rect x=\"10\" y=\"10\" width=\"280\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"32\" text-anchor=\"middle\" class=\"t\">Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O</text><line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"74\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"158\" y=\"66\" text-anchor=\"start\" class=\"to\">same steps</text><rect x=\"10\" y=\"80\" width=\"280\" height=\"34\" rx=\"6\" class=\"fo\"/><rect x=\"10\" y=\"80\" width=\"280\" height=\"34\" rx=\"6\" class=\"a\"/><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"t\">MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O</text></svg>",
      "cap": "Same four moves, new oxidant"
    },
    {
      "move": "Work backwards from the data",
      "how": "When the question gives a measured value, turn the formula round and get the electron count from it.",
      "eg": "$\\mu$ = 3.87 BM gives $n(n+2) = 15$, so $n = 3$: a d³ ion such as Cr³⁺, or a d⁷ ion such as Co²⁺.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"3\" y=\"30\" width=\"72\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"3\" y=\"30\" width=\"72\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"39\" y=\"55\" text-anchor=\"middle\" class=\"tn\">μ = 3.87</text><line x1=\"76\" y1=\"50\" x2=\"84\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"86\" y=\"30\" width=\"80\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"86\" y=\"30\" width=\"80\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"126\" y=\"55\" text-anchor=\"middle\" class=\"tn\">n(n+2)=15</text><line x1=\"167\" y1=\"50\" x2=\"178\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"180\" y=\"30\" width=\"48\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"180\" y=\"30\" width=\"48\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"204\" y=\"55\" text-anchor=\"middle\" class=\"tn\">n = 3</text><line x1=\"229\" y1=\"50\" x2=\"240\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"242\" y=\"30\" width=\"52\" height=\"40\" rx=\"6\" class=\"fg\"/><rect x=\"242\" y=\"30\" width=\"52\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"268\" y=\"55\" text-anchor=\"middle\" class=\"tg\">d³, d⁷</text><text x=\"150\" y=\"95\" text-anchor=\"middle\" class=\"ts\">for example Cr³⁺ or Co²⁺</text></svg>",
      "cap": "Turn the formula round: from μ back to n"
    },
    {
      "move": "Check the charge balance",
      "how": "In any half-equation or ionic equation, add up the charges on each side. If they differ, an electron or an H⁺ is missing.",
      "eg": "MnO₄⁻ + 8H⁺ + 5e⁻: −1 + 8 − 5 = +2, which matches Mn²⁺ on the right.",
      "fig": "<svg viewBox=\"0 0 280 120\"><text x=\"30\" y=\"34\" text-anchor=\"middle\" class=\"t\">MnO₄⁻</text><text x=\"68\" y=\"34\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"100\" y=\"34\" text-anchor=\"middle\" class=\"t\">8H⁺</text><text x=\"132\" y=\"34\" text-anchor=\"middle\" class=\"t\">+</text><text x=\"162\" y=\"34\" text-anchor=\"middle\" class=\"t\">5e⁻</text><text x=\"205\" y=\"34\" text-anchor=\"middle\" class=\"t\">→</text><text x=\"245\" y=\"34\" text-anchor=\"middle\" class=\"t\">Mn²⁺</text><text x=\"30\" y=\"62\" text-anchor=\"middle\" class=\"tn\">−1</text><text x=\"100\" y=\"62\" text-anchor=\"middle\" class=\"tn\">+8</text><text x=\"162\" y=\"62\" text-anchor=\"middle\" class=\"tn\">−5</text><text x=\"245\" y=\"62\" text-anchor=\"middle\" class=\"tg\">+2</text><line x1=\"20\" y1=\"74\" x2=\"180\" y2=\"74\" class=\"m\"/><text x=\"100\" y=\"96\" text-anchor=\"middle\" class=\"tg\">total = +2</text><text x=\"245\" y=\"96\" text-anchor=\"middle\" class=\"tg\">✓ equal</text></svg>",
      "cap": "Add the charges on each side"
    }
  ],
  "checks": [
    "Ions lose 4s electrons first: for a first-series ion, the d count is (Z − charge) − 18. Fe²⁺ is 3d⁶, Cu²⁺ is 3d⁹.",
    "Spin-only moment $\\mu = \\sqrt{n(n+2)}$ BM, so a 3d ion lies between 0 and 5.92 BM ($n$ at most 5).",
    "In every redox equation both the atoms and the total charge must balance. Cr₂O₇²⁻ takes 6 electrons; MnO₄⁻ takes 5 in acid.",
    "d⁰ and d¹⁰ ions are diamagnetic and have no d–d colour (KMnO₄ is purple for another reason, charge transfer)."
  ],
  "life": {
    "examples": [
      {
        "title": "Coloured and colourless ions",
        "q": "Why is an aqueous solution of Cu²⁺ coloured, while a solution of Zn²⁺ is colourless?",
        "life": "Copper sulphate crystals (blue vitriol) and their solution are blue, while zinc sulphate (white vitriol) is white and dissolves to give a colourless solution.",
        "solve": "The real thing says: copper ions absorb some visible light, zinc ions absorb none. Prove it: Cu²⁺ is 3d⁹, so one d orbital is only half full and an electron can absorb visible light and jump between d orbitals (a d–d transition); we see the complementary colour, blue. Zn²⁺ is 3d¹⁰: every d orbital is full, so no d–d jump is possible and no visible light is absorbed.",
        "cap": "Partly filled d set: coloured. Full d set: colourless.",
        "fig": "<svg viewBox=\"0 0 300 175\"><path d=\"M40 40v90h80v-90\" class=\"fn\"/><path d=\"M40 40v90h80v-90\" class=\"k\"/><text x=\"80\" y=\"76\" text-anchor=\"middle\" class=\"tn\">CuSO₄ (aq)</text><text x=\"80\" y=\"96\" text-anchor=\"middle\" class=\"ts\">blue</text><path d=\"M180 40v90h80v-90\" class=\"fw\"/><path d=\"M180 40v90h80v-90\" class=\"k\"/><text x=\"220\" y=\"76\" text-anchor=\"middle\" class=\"tn\">ZnSO₄ (aq)</text><text x=\"220\" y=\"96\" text-anchor=\"middle\" class=\"ts\">colourless</text><text x=\"80\" y=\"152\" text-anchor=\"middle\" class=\"to\">Cu²⁺: 3d⁹</text><text x=\"220\" y=\"152\" text-anchor=\"middle\" class=\"tn\">Zn²⁺: 3d¹⁰</text><text x=\"80\" y=\"168\" text-anchor=\"middle\" class=\"ts\">d–d jump possible</text><text x=\"220\" y=\"168\" text-anchor=\"middle\" class=\"ts\">no d–d jump</text><text x=\"80\" y=\"28\" text-anchor=\"middle\" class=\"ts\">absorbs some light</text><text x=\"220\" y=\"28\" text-anchor=\"middle\" class=\"ts\">absorbs none</text></svg>"
      },
      {
        "title": "Dichromate as an oxidising agent",
        "q": "What colour change shows that acidified K₂Cr₂O₇ has acted as an oxidising agent, and how many electrons does each Cr₂O₇²⁻ ion take?",
        "life": "Older breath-alcohol testers, such as the Breathalyzer used by traffic police from the 1950s, used acidified potassium dichromate: its orange colour turns green when alcohol in a driver's breath is oxidised.",
        "solve": "The real thing says: orange to green means the dichromate has been reduced, and the alcohol has given it electrons. Prove it: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O. Orange Cr(VI) becomes green Cr³⁺; each of the two Cr atoms gains 3 electrons, so one Cr₂O₇²⁻ takes 6.",
        "cap": "Orange Cr(VI) turns to green Cr³⁺ as alcohol is oxidised",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"40\" y=\"50\" width=\"220\" height=\"40\" rx=\"20\" class=\"fw\"/><path d=\"M70 52h80v36h-80z\" class=\"fg\"/><path d=\"M150 52h90v36h-90z\" class=\"fo\"/><rect x=\"40\" y=\"50\" width=\"220\" height=\"40\" rx=\"20\" class=\"k\"/><text x=\"110\" y=\"75\" text-anchor=\"middle\" class=\"tg\">Cr³⁺</text><text x=\"195\" y=\"75\" text-anchor=\"middle\" class=\"to\">Cr₂O₇²⁻</text><line x1=\"4\" y1=\"70\" x2=\"36\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"10\" y=\"40\" text-anchor=\"start\" class=\"ts\">breath</text><text x=\"110\" y=\"112\" text-anchor=\"middle\" class=\"tg\">green</text><text x=\"195\" y=\"112\" text-anchor=\"middle\" class=\"to\">orange</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"tn\">6e⁻ taken per Cr₂O₇²⁻</text></svg>"
      },
      {
        "title": "Transition metals as catalysts",
        "q": "Why are transition metals and their compounds good catalysts? Explain with the Fe³⁺ catalysed reaction between iodide and persulphate ions.",
        "life": "The catalytic converter in a car's exhaust uses small amounts of platinum, palladium and rhodium to turn poisonous carbon monoxide into carbon dioxide, and the metals are not used up.",
        "solve": "The real thing says: a little transition metal speeds up a reaction again and again without being used up. Prove it: transition metals can change their oxidation state and can bond reactant molecules on their surface, which gives a path of lower activation energy. With Fe³⁺: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, then 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻. The Fe³⁺ used in the first step comes back in the second.",
        "cap": "The metal surface speeds the change and comes out unchanged",
        "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"90\" y=\"30\" width=\"120\" height=\"70\" rx=\"10\" class=\"fs\"/><rect x=\"90\" y=\"30\" width=\"120\" height=\"70\" rx=\"10\" class=\"k\"/><line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"100\" class=\"m\"/><line x1=\"130\" y1=\"30\" x2=\"130\" y2=\"100\" class=\"m\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"100\" class=\"m\"/><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"100\" class=\"m\"/><line x1=\"190\" y1=\"30\" x2=\"190\" y2=\"100\" class=\"m\"/><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"to\">Pt, Pd, Rh</text><line x1=\"20\" y1=\"65\" x2=\"84\" y2=\"65\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"48\" y=\"55\" text-anchor=\"middle\" class=\"tn\">CO</text><line x1=\"216\" y1=\"65\" x2=\"284\" y2=\"65\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"250\" y=\"55\" text-anchor=\"middle\" class=\"tg\">CO₂</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"ts\">catalytic converter</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"tn\">transition-metal surface</text><text x=\"150\" y=\"163\" text-anchor=\"middle\" class=\"ts\">lower activation energy, not used up</text></svg>"
      }
    ]
  }
};
