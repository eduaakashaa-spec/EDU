/* Physics Studio (Class 12), Chapter 12 Atoms: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants: E1 = -13.6 eV, a0 = 0.529 x 10^-10 m, hc = 1240 eV nm (as in the lesson page), e^2/(4 pi eps0) = 1.44 MeV fm,
   m = 9.1 x 10^-31 kg, e = 1.6 x 10^-19 C, h = 6.63 x 10^-34 J s, eps0 = 8.85 x 10^-12 C^2 N^-1 m^-2.
   CBSE 2025-26 scope: alpha scattering, Rutherford's model, Bohr model (radius, speed, energy of the nth orbit), hydrogen spectra (qualitative).
   Distance of closest approach is beyond the board syllabus text and is labelled JEE. */
window.TK = {
  "studio": "physics",
  "id": "ch12",
  "model": {
    "name": "Picture the orbit, quantise, find the gap, turn it into a photon",
    "idea": "Almost every question in this chapter is about energy: the energy an alpha particle carries towards a nucleus, or the energy of an electron on one rung of the hydrogen ladder. Choose the right picture, use how things scale with $n$, find the energy gap, and only then turn it into a wavelength or a distance.",
    "steps": [
      {
        "k": "Choose the picture",
        "ask": "Is this about a charged particle flying past a nucleus, or about an electron in a fixed Bohr orbit?",
        "tip": "Scattering is classical: Coulomb repulsion and energy conservation. The hydrogen atom needs Bohr's rules: special orbits, no radiation in them, photons only at a jump."
      },
      {
        "k": "Write the two Bohr conditions",
        "ask": "What supplies the centripetal force, and which quantity is quantised?",
        "tip": "Force: $\\dfrac{mv^2}{r} = \\dfrac{e^2}{4\\pi\\varepsilon_0 r^2}$. Quantisation: $mvr = \\dfrac{nh}{2\\pi}$. Every orbit formula comes from these two lines."
      },
      {
        "k": "Scale with n, do not recompute",
        "ask": "How does the quantity I want depend on $n$?",
        "tip": "$r \\propto n^2$, $v \\propto 1/n$, $E \\propto -1/n^2$. A ratio between two orbits needs only these powers, never the full constants."
      },
      {
        "k": "Find the gap on the ladder",
        "ask": "Which two levels are involved, and is the electron going up or down?",
        "tip": "Down gives out a photon, up takes one in. $\\Delta E = 13.6\\left(\\dfrac{1}{n_f^2} - \\dfrac{1}{n_i^2}\\right)$ eV, and the gap must match exactly unless the atom is ionised."
      },
      {
        "k": "Turn energy into light",
        "ask": "What wavelength does this energy gap give, and in which region is it?",
        "tip": "$\\lambda\\,(\\text{nm}) = \\dfrac{1240}{\\Delta E\\,(\\text{eV})}$. Visible light is about 1.8 eV to 3.1 eV. The lower level names the series."
      },
      {
        "k": "Check signs and sizes",
        "ask": "Is the bound energy negative, is $K$ positive, and does the size make sense?",
        "tip": "$K = -E$ and $U = 2E$. Orbits are a fraction of a nanometre; nuclei are a few femtometres."
      }
    ],
    "cues": [
      [
        "most alpha particles go straight through the foil",
        "most of the atom is empty space"
      ],
      [
        "a very few alpha particles bounce back",
        "a tiny, heavy, positive nucleus; only a nearly head-on approach can turn an alpha particle round"
      ],
      [
        "ratio of radius, speed or energy for two orbits",
        "scaling: $r \\propto n^2$, $v \\propto 1/n$, $E \\propto -1/n^2$, so the constants cancel"
      ],
      [
        "kinetic or potential energy of the electron",
        "$K = -E$ and $U = 2E$ for any Bohr orbit"
      ],
      [
        "wavelength of a spectral line, or which series it belongs to",
        "energy gap first, then $\\lambda = hc/\\Delta E$; the lower level decides the series"
      ],
      [
        "ionisation energy, or the electron is removed",
        "take it to $n = \\infty$, where $E = 0$: from level $n$ it needs $13.6/n^2$ eV"
      ],
      [
        "distance of closest approach (JEE)",
        "energy conservation in a head-on approach: all the kinetic energy becomes electric potential energy"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 212\"><circle cx=\"70\" cy=\"100\" r=\"54\" class=\"m\"/><circle cx=\"70\" cy=\"100\" r=\"24\" class=\"m\"/><circle cx=\"70\" cy=\"100\" r=\"6\" class=\"m\"/><circle cx=\"70\" cy=\"100\" r=\"4\" class=\"pos\"/><text x=\"70\" y=\"104.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"70\" y=\"72\" text-anchor=\"middle\" class=\"ts\">n = 2</text><text x=\"70\" y=\"42\" text-anchor=\"middle\" class=\"ts\">n = 3</text><circle cx=\"124\" cy=\"100\" r=\"4.5\" class=\"neg\"/><line x1=\"121\" y1=\"108\" x2=\"97\" y2=\"108\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M118 92 L120.7 92.3 L122.7 92.1 L123.5 91 L123.2 89 L122.1 86.5 L121 84 L120.7 82.1 L121.5 81 L123.5 80.7 L126.2 81.1 L128.9 81.4 L130.9 81.2 L131.7 80.1 L131.4 78.1 L130.3 75.6 L129.2 73.1 L128.9 71.1 L129.7 70 L131.7 69.8 L134.4 70.1 L137.1 70.5 L139.1 70.2 L139.9 69.1 L139.6 67.2 L138.5 64.7 L137.4 62.2 L137.1 60.2 L137.9 59.1 L139.9 58.9 L142.6 59.2 L148 52\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"190\" y1=\"185\" x2=\"250\" y2=\"185\" class=\"k1\"/><line x1=\"190\" y1=\"65\" x2=\"250\" y2=\"65\" class=\"k1\"/><line x1=\"190\" y1=\"42.8\" x2=\"250\" y2=\"42.8\" class=\"k1\"/><line x1=\"190\" y1=\"35\" x2=\"250\" y2=\"35\" class=\"k1\"/><line x1=\"190\" y1=\"25\" x2=\"250\" y2=\"25\" class=\"m d\"/><text x=\"185\" y=\"189\" text-anchor=\"end\" class=\"ts\">n = 1</text><text x=\"185\" y=\"69\" text-anchor=\"end\" class=\"ts\">n = 2</text><text x=\"185\" y=\"46.8\" text-anchor=\"end\" class=\"ts\">n = 3</text><text x=\"185\" y=\"29\" text-anchor=\"end\" class=\"ts\">∞</text><text x=\"255\" y=\"189\" text-anchor=\"start\" class=\"ts\">−13.6</text><text x=\"255\" y=\"69\" text-anchor=\"start\" class=\"ts\">−3.4</text><text x=\"255\" y=\"46.8\" text-anchor=\"start\" class=\"ts\">−1.51</text><text x=\"255\" y=\"29\" text-anchor=\"start\" class=\"ts\">0 eV</text><line x1=\"220\" y1=\"42.8\" x2=\"220\" y2=\"65\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"226\" y=\"58\" text-anchor=\"start\" class=\"to\">ΔE</text><text x=\"150\" y=\"206\" text-anchor=\"middle\" class=\"tn\">Find the gap ΔE, then λ = 1240/ΔE nm</text></svg>",
    "cap": "Orbits grow as n²; levels crowd together near 0; one jump gives one photon"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why did Rutherford's experiment need a very thin gold foil? What would go wrong with a thick foil?",
      "hint": "Rutherford wanted each alpha particle to meet at most one nucleus closely. In a thick foil, how many nuclei could one alpha particle pass near?",
      "answer": "The conclusions rest on single scattering: each large deflection is caused by one close meeting with one nucleus. In a thick foil an alpha particle could be deflected a little by many nuclei one after another, and many small deflections could add up to a large angle. Then a large angle would no longer prove that one tiny, heavy nucleus did it. A very thin foil makes multiple scattering rare, so the angle tells us about a single nucleus.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"80\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"80\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"80\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"80\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"80\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"80\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"80\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"88\" cy=\"115\" r=\"2.5\" class=\"neg\"/><line x1=\"15\" y1=\"50\" x2=\"68\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"15\" y1=\"70\" x2=\"68\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"15\" y1=\"90\" x2=\"68\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"40\" y=\"40\" text-anchor=\"middle\" class=\"to\">α</text><text x=\"84\" y=\"140\" text-anchor=\"middle\" class=\"t\">thin foil</text><circle cx=\"196\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"196\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"196\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"196\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"196\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"196\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"196\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"204\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"212\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"220\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"228\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"236\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"244\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"252\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"260\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"268\" cy=\"115\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"25\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"40\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"55\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"70\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"85\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"100\" r=\"2.5\" class=\"neg\"/><circle cx=\"276\" cy=\"115\" r=\"2.5\" class=\"neg\"/><line x1=\"140\" y1=\"50\" x2=\"184\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"70\" x2=\"184\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"140\" y1=\"90\" x2=\"184\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"162\" y=\"40\" text-anchor=\"middle\" class=\"to\">α</text><text x=\"236\" y=\"140\" text-anchor=\"middle\" class=\"t\">thick foil</text></svg>",
      "cap": "Thin foil: a few layers of nuclei. Thick foil: very many."
    },
    {
      "type": "whatif",
      "q": "In a hydrogen atom the electron jumps from $n = 1$ to $n = 2$. What happens to its kinetic energy, its potential energy and its total energy?",
      "hint": "Write $E$ for both levels first. Then use $K = -E$ and $U = 2E$.",
      "answer": "$E$ goes from $-13.6$ eV to $-3.4$ eV, so the total energy rises by 10.2 eV. Using $K = -E$, the kinetic energy falls from 13.6 eV to 3.4 eV (the electron is slower in a bigger orbit). Using $U = 2E$, the potential energy rises from $-27.2$ eV to $-6.8$ eV. The potential energy rises by 20.4 eV, twice as much as the kinetic energy falls, so the total rises by 10.2 eV, the energy of the photon absorbed.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"70\" cy=\"75\" r=\"60\" class=\"m\"/><circle cx=\"70\" cy=\"75\" r=\"15\" class=\"m\"/><circle cx=\"70\" cy=\"75\" r=\"5\" class=\"pos\"/><text x=\"70\" y=\"79.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"85\" cy=\"75\" r=\"4.5\" class=\"neg\"/><line x1=\"91\" y1=\"75\" x2=\"125\" y2=\"75\" class=\"k1 d\" marker-end=\"url(#ar)\"/><path d=\"M175 18 L172.3 16.9 L170 16.5 L168.4 17.4 L167.6 19.6 L167.3 22.5 L166.9 25.5 L166.1 27.6 L164.6 28.5 L162.3 28.2 L159.6 27.1 L156.8 26 L154.5 25.6 L153 26.5 L152.2 28.7 L151.8 31.6 L151.5 34.6 L150.7 36.7 L149.1 37.6 L146.8 37.3 L144.1 36.2 L141.4 35.1 L139.1 34.7 L137.5 35.6 L136.7 37.8 L136.4 40.7 L136 43.7 L135.2 45.8 L133.7 46.7 L131.4 46.4 L128.7 45.3 L125.9 44.1 L123.6 43.8 L122.1 44.7 L121.3 46.9 L120.9 49.8 L120.6 52.7 L119.8 54.9 L118.2 55.8 L115.9 55.5 L113.2 54.3 L110.5 53.2 L108.2 52.9 L106.6 53.8 L105.8 56 L105.5 58.9 L105.1 61.8 L104.3 64 L102.8 64.9 L100.5 64.6 L97.8 63.4 L90 68\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"178\" y=\"28\" text-anchor=\"start\" class=\"to\">photon in</text><text x=\"160\" y=\"104\" text-anchor=\"start\" class=\"tn\">n = 1: E = −13.6 eV</text><text x=\"160\" y=\"124\" text-anchor=\"start\" class=\"tn\">n = 2: E = −3.4 eV</text><text x=\"160\" y=\"144\" text-anchor=\"start\" class=\"to\">K and U: ?</text></svg>",
      "cap": "The electron takes in a photon and moves to the bigger orbit"
    },
    {
      "type": "predict",
      "q": "A gas of hydrogen atoms is excited so that every atom is in the $n = 4$ level. Predict how many different spectral lines can appear as they return to the ground state, and which series they belong to.",
      "hint": "List every possible downward jump that starts from 4 or from any level below it. Then sort the jumps by the level where they end.",
      "answer": "The possible jumps are 4 to 3, 4 to 2, 4 to 1, 3 to 2, 3 to 1 and 2 to 1: six different lines. The three ending on $n = 1$ (4 to 1, 3 to 1, 2 to 1) are Lyman lines in the ultraviolet. The two ending on $n = 2$ (4 to 2 at about 486 nm, 3 to 2 at about 656 nm) are Balmer lines in the visible. The one ending on $n = 3$ (4 to 3) is a Paschen line in the infrared. One atom gives only one jump at a time; many atoms together give all six lines.",
      "fig": "<svg viewBox=\"0 0 300 200\"><line x1=\"90\" y1=\"180\" x2=\"210\" y2=\"180\" class=\"k\"/><line x1=\"90\" y1=\"56.3\" x2=\"210\" y2=\"56.3\" class=\"k\"/><line x1=\"90\" y1=\"33.3\" x2=\"210\" y2=\"33.3\" class=\"k\"/><line x1=\"90\" y1=\"25.3\" x2=\"210\" y2=\"25.3\" class=\"k\"/><line x1=\"90\" y1=\"15\" x2=\"210\" y2=\"15\" class=\"m d\"/><text x=\"84\" y=\"184\" text-anchor=\"end\" class=\"tn\">n = 1</text><text x=\"84\" y=\"60.3\" text-anchor=\"end\" class=\"tn\">n = 2</text><text x=\"84\" y=\"27.3\" text-anchor=\"end\" class=\"to\">n = 4</text><text x=\"216\" y=\"41.3\" text-anchor=\"start\" class=\"tn\">n = 3</text><text x=\"216\" y=\"15\" text-anchor=\"start\" class=\"ts\">n = ∞</text><circle cx=\"110\" cy=\"25.3\" r=\"3.5\" class=\"dot\"/><circle cx=\"130\" cy=\"25.3\" r=\"3.5\" class=\"dot\"/><circle cx=\"150\" cy=\"25.3\" r=\"3.5\" class=\"dot\"/><circle cx=\"170\" cy=\"25.3\" r=\"3.5\" class=\"dot\"/><circle cx=\"190\" cy=\"25.3\" r=\"3.5\" class=\"dot\"/><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"ts\">How many different ways down?</text></svg>",
      "cap": "All the atoms start on the n = 4 rung (levels drawn to scale)"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"$E_n = -13.6/n^2$ eV, so the energy decreases as $n$ increases. Hence an electron in a higher orbit is more tightly bound.\" Find the flaw.",
      "hint": "Put in $n = 1$ and $n = 3$. Which number is larger, $-13.6$ or $-1.51$? How much energy is needed to free the electron from each?",
      "answer": "The size $13.6/n^2$ gets smaller as $n$ rises, but because of the minus sign the energy itself gets larger: $-1.51$ eV is higher than $-13.6$ eV. The energy needed to free the electron is $13.6/n^2$ eV, which is 13.6 eV from $n = 1$ but only 1.51 eV from $n = 3$. So an electron in a higher orbit is less tightly bound, not more."
    },
    {
      "type": "compare",
      "q": "Compare the Lyman series and the Balmer series of hydrogen. Why are all Lyman photons more energetic than all Balmer photons?",
      "hint": "Look at where each series ends on the energy ladder, and at how big the gap from $n = 1$ to $n = 2$ is compared with the whole of the ladder above $n = 2$.",
      "answer": "Both are sets of lines made by electrons falling down the same ladder. Lyman lines end on $n = 1$ and lie in the ultraviolet; Balmer lines end on $n = 2$ and are mostly visible. The smallest Lyman photon (2 to 1) already carries 10.2 eV, while the largest Balmer photon (from $n = \\infty$ to 2) carries only 3.4 eV, because the gap between $n = 1$ and $n = 2$ is bigger than the whole of the ladder above $n = 2$. So every Lyman line has more energy and a shorter wavelength than every Balmer line.",
      "fig": "<svg viewBox=\"0 0 300 215\"><line x1=\"60\" y1=\"185\" x2=\"250\" y2=\"185\" class=\"k1\"/><line x1=\"60\" y1=\"57.5\" x2=\"250\" y2=\"57.5\" class=\"k1\"/><line x1=\"60\" y1=\"33.9\" x2=\"250\" y2=\"33.9\" class=\"k1\"/><line x1=\"60\" y1=\"25.6\" x2=\"250\" y2=\"25.6\" class=\"k1\"/><line x1=\"60\" y1=\"15\" x2=\"250\" y2=\"15\" class=\"m d\"/><text x=\"54\" y=\"189\" text-anchor=\"end\" class=\"tn\">n = 1</text><text x=\"54\" y=\"61.5\" text-anchor=\"end\" class=\"tn\">n = 2</text><text x=\"256\" y=\"39.9\" text-anchor=\"start\" class=\"ts\">n = 3</text><text x=\"256\" y=\"16\" text-anchor=\"start\" class=\"ts\">n = ∞</text><line x1=\"90\" y1=\"57.5\" x2=\"90\" y2=\"183\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"110\" y1=\"33.9\" x2=\"110\" y2=\"183\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"130\" y1=\"15\" x2=\"130\" y2=\"183\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"180\" y1=\"33.9\" x2=\"180\" y2=\"55.5\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"200\" y1=\"25.6\" x2=\"200\" y2=\"55.5\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"220\" y1=\"15\" x2=\"220\" y2=\"55.5\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"110\" y=\"205\" text-anchor=\"middle\" class=\"to\">Lyman</text><text x=\"200\" y=\"80\" text-anchor=\"middle\" class=\"tn\">Balmer</text></svg>",
      "cap": "Lyman lines end on n = 1; Balmer lines end on n = 2 (to scale)"
    },
    {
      "type": "why",
      "q": "Why is the total energy of the electron in a Bohr orbit negative? Does the negative sign have any physical meaning?",
      "hint": "Where is the zero of potential energy taken? What would you have to do to the electron to make its total energy zero?",
      "answer": "The zero of potential energy is taken with the electron and nucleus infinitely far apart. Bringing the electron in, the attraction does work, so the potential energy becomes negative, and it is twice as large as the kinetic energy, so the total is negative. The minus sign means the electron is bound: you must supply energy (13.6 eV from the ground state) to free it. If the zero were chosen differently, $U$ and $E$ would shift but $K$ and all energy differences would stay the same.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"30\" y1=\"165\" x2=\"30\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"30\" y1=\"40\" x2=\"290\" y2=\"40\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"36\" y=\"18\" text-anchor=\"start\" class=\"tn\">U</text><text x=\"284\" y=\"30\" text-anchor=\"middle\" class=\"tn\">r</text><path d=\"M45 140 L50 115 L55 100 L60 90 L70 77.5 L80 70 L100 61.4 L130 55 L160 51.5 L200 48.8 L240 47.1 L285 45.9\" class=\"k\"/><line x1=\"30\" y1=\"70\" x2=\"80\" y2=\"70\" class=\"a d\"/><circle cx=\"80\" cy=\"70\" r=\"4\" class=\"dot\"/><text x=\"88\" y=\"92\" text-anchor=\"start\" class=\"to\">total energy E: below 0</text><text x=\"160\" y=\"30\" text-anchor=\"middle\" class=\"tg\">U = 0 when far apart</text><text x=\"150\" y=\"160\" text-anchor=\"start\" class=\"tn\">U = −e²/(4πε₀r)</text></svg>",
      "cap": "Potential energy is taken as zero when the two are far apart"
    },
    {
      "type": "real",
      "q": "When sunlight is spread into a spectrum, there are dark lines at some wavelengths, including one at about 656 nm. What does this tell astronomers, and why are the lines dark?",
      "hint": "Which hydrogen jump gives a photon near 656 nm? Can an atom take in a photon of the same energy as one it could give out?",
      "answer": "The 656 nm line is the Balmer line from the jump between $n = 3$ and $n = 2$ in hydrogen. Hydrogen atoms in the cooler outer layers of the Sun absorb photons of exactly that energy from the light coming up from below, which lifts electrons from $n = 2$ to $n = 3$. Fewer photons of that wavelength reach us, so a dark line appears. Since every element has its own set of energy gaps, the pattern of dark lines tells astronomers which elements are present in the Sun and stars.",
      "fig": "<svg viewBox=\"0 0 300 135\"><circle cx=\"35\" cy=\"40\" r=\"22\" class=\"fo\"/><circle cx=\"35\" cy=\"40\" r=\"22\" class=\"a\"/><text x=\"35\" y=\"78\" text-anchor=\"middle\" class=\"ts\">Sun</text><line x1=\"62\" y1=\"40\" x2=\"112\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"60\" y=\"64\" width=\"230\" height=\"28\" class=\"fo\"/><rect x=\"60\" y=\"64\" width=\"230\" height=\"28\" class=\"k1\"/><line x1=\"256.3\" y1=\"64\" x2=\"256.3\" y2=\"92\" class=\"k w3\"/><line x1=\"60\" y1=\"92\" x2=\"60\" y2=\"98\" class=\"k1\"/><text x=\"60\" y=\"112\" text-anchor=\"middle\" class=\"ts\">400</text><line x1=\"136.7\" y1=\"92\" x2=\"136.7\" y2=\"98\" class=\"k1\"/><text x=\"136.7\" y=\"112\" text-anchor=\"middle\" class=\"ts\">500</text><line x1=\"213.3\" y1=\"92\" x2=\"213.3\" y2=\"98\" class=\"k1\"/><text x=\"213.3\" y=\"112\" text-anchor=\"middle\" class=\"ts\">600</text><line x1=\"290\" y1=\"92\" x2=\"290\" y2=\"98\" class=\"k1\"/><text x=\"290\" y=\"112\" text-anchor=\"middle\" class=\"ts\">700</text><text x=\"256\" y=\"56\" text-anchor=\"middle\" class=\"tn\">656 nm</text><text x=\"175\" y=\"130\" text-anchor=\"middle\" class=\"ts\">wavelength (nm)</text></svg>",
      "cap": "Sunlight spread out: a dark gap at about 656 nm"
    },
    {
      "type": "predict",
      "q": "Photons of energy 10.2 eV, 11.0 eV and 15.0 eV fall on hydrogen atoms in the ground state. Predict which photons are absorbed and what happens to each atom.",
      "hint": "List the gaps from $n = 1$: to $n = 2$, to $n = 3$, and to $n = \\infty$. A photon is taken in only if its energy matches a gap, with one exception.",
      "answer": "The gaps from the ground state are 10.2 eV (to $n = 2$), 12.09 eV (to $n = 3$), and so on up to 13.6 eV (to $n = \\infty$). The 10.2 eV photon matches the first gap and is absorbed, lifting the electron to $n = 2$. The 11.0 eV photon matches no gap, so it is not absorbed and passes on. The 15.0 eV photon is more than 13.6 eV, so it ionises the atom: the electron leaves with about $15.0 - 13.6 = 1.4$ eV of kinetic energy. Above 13.6 eV any energy works, because a free electron can have any kinetic energy.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"140\" y1=\"160\" x2=\"195\" y2=\"160\" class=\"k\"/><line x1=\"140\" y1=\"55\" x2=\"195\" y2=\"55\" class=\"k\"/><line x1=\"140\" y1=\"35.6\" x2=\"195\" y2=\"35.6\" class=\"k\"/><line x1=\"140\" y1=\"20\" x2=\"195\" y2=\"20\" class=\"m d\"/><text x=\"200\" y=\"164\" text-anchor=\"start\" class=\"ts\">n = 1: −13.6 eV</text><text x=\"200\" y=\"59\" text-anchor=\"start\" class=\"ts\">n = 2: −3.4 eV</text><text x=\"200\" y=\"41.6\" text-anchor=\"start\" class=\"ts\">n = 3: −1.51 eV</text><text x=\"200\" y=\"18\" text-anchor=\"start\" class=\"ts\">∞: 0</text><circle cx=\"167\" cy=\"160\" r=\"5\" class=\"dot\"/><path d=\"M10 85 L11.8 87.4 L13.6 88.8 L15.5 88.8 L17.3 87.4 L19.1 85 L20.9 82.6 L22.7 81.2 L24.5 81.2 L26.4 82.6 L28.2 85 L30 87.4 L31.8 88.8 L33.6 88.8 L35.4 87.4 L37.3 85 L39.1 82.6 L40.9 81.2 L42.7 81.2 L44.5 82.6 L46.3 85 L48.2 87.4 L50 88.8 L51.8 88.8 L53.6 87.4 L55.4 85 L57.2 82.6 L59.1 81.2 L60.9 81.2 L62.7 82.6 L64.5 85 L66.3 87.4 L68.1 88.8 L70 88.8 L71.8 87.4 L73.6 85 L75.4 82.6 L77.2 81.2 L79 81.2 L80.9 82.6 L82.7 85 L84.5 87.4 L86.3 88.8 L88.1 88.8 L89.9 87.4 L91.8 85 L93.6 82.6 L95.4 81.2 L97.2 81.2 L99 82.6 L100.8 85 L102.7 87.4 L104.5 88.8 L106.3 88.8 L108.1 87.4 L109.9 85 L111.7 82.6 L113.6 81.2 L115.4 81.2 L117.2 82.6 L119 85 L128 85\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"60\" y=\"75\" text-anchor=\"middle\" class=\"to\">10.2 eV</text><path d=\"M10 115 L11.6 117.4 L13.1 118.8 L14.7 118.8 L16.2 117.4 L17.8 115 L19.3 112.6 L20.9 111.2 L22.5 111.2 L24 112.6 L25.6 115 L27.1 117.4 L28.7 118.8 L30.2 118.8 L31.8 117.4 L33.4 115 L34.9 112.6 L36.5 111.2 L38 111.2 L39.6 112.6 L41.1 115 L42.7 117.4 L44.3 118.8 L45.8 118.8 L47.4 117.4 L48.9 115 L50.5 112.6 L52 111.2 L53.6 111.2 L55.2 112.6 L56.7 115 L58.3 117.4 L59.8 118.8 L61.4 118.8 L62.9 117.4 L64.5 115 L66.1 112.6 L67.6 111.2 L69.2 111.2 L70.7 112.6 L72.3 115 L73.8 117.4 L75.4 118.8 L77 118.8 L78.5 117.4 L80.1 115 L81.6 112.6 L83.2 111.2 L84.7 111.2 L86.3 112.6 L87.9 115 L89.4 117.4 L91 118.8 L92.5 118.8 L94.1 117.4 L95.6 115 L97.2 112.6 L98.8 111.2 L100.3 111.2 L101.9 112.6 L103.4 115 L105 117.4 L106.5 118.8 L108.1 118.8 L109.7 117.4 L111.2 115 L112.8 112.6 L114.3 111.2 L115.9 111.2 L117.4 112.6 L119 115 L128 115\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"60\" y=\"105\" text-anchor=\"middle\" class=\"to\">11.0 eV</text><path d=\"M10 145 L11.2 147.4 L12.4 148.8 L13.6 148.8 L14.8 147.4 L16.1 145 L17.3 142.6 L18.5 141.2 L19.7 141.2 L20.9 142.6 L22.1 145 L23.3 147.4 L24.5 148.8 L25.7 148.8 L27 147.4 L28.2 145 L29.4 142.6 L30.6 141.2 L31.8 141.2 L33 142.6 L34.2 145 L35.4 147.4 L36.6 148.8 L37.9 148.8 L39.1 147.4 L40.3 145 L41.5 142.6 L42.7 141.2 L43.9 141.2 L45.1 142.6 L46.3 145 L47.5 147.4 L48.8 148.8 L50 148.8 L51.2 147.4 L52.4 145 L53.6 142.6 L54.8 141.2 L56 141.2 L57.2 142.6 L58.4 145 L59.7 147.4 L60.9 148.8 L62.1 148.8 L63.3 147.4 L64.5 145 L65.7 142.6 L66.9 141.2 L68.1 141.2 L69.3 142.6 L70.6 145 L71.8 147.4 L73 148.8 L74.2 148.8 L75.4 147.4 L76.6 145 L77.8 142.6 L79 141.2 L80.2 141.2 L81.5 142.6 L82.7 145 L83.9 147.4 L85.1 148.8 L86.3 148.8 L87.5 147.4 L88.7 145 L89.9 142.6 L91.1 141.2 L92.4 141.2 L93.6 142.6 L94.8 145 L96 147.4 L97.2 148.8 L98.4 148.8 L99.6 147.4 L100.8 145 L102 142.6 L103.3 141.2 L104.5 141.2 L105.7 142.6 L106.9 145 L108.1 147.4 L109.3 148.8 L110.5 148.8 L111.7 147.4 L112.9 145 L114.2 142.6 L115.4 141.2 L116.6 141.2 L117.8 142.6 L119 145 L128 145\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"60\" y=\"135\" text-anchor=\"middle\" class=\"to\">15.0 eV</text></svg>",
      "cap": "Three photons arrive at an atom in its ground state"
    }
  ],
  "worked": [
    {
      "title": "Work backwards from a photon",
      "level": "Board 3 marks · JEE Main",
      "q": "An electron in a hydrogen atom falls from an excited state to the first excited state and gives out a photon of energy 2.55 eV. Find (a) the starting level, (b) the wavelength of the photon and its region, and (c) the ratio of the orbit radius and of the electron's speed, before and after the jump. Use $hc = 1240$ eV nm.",
      "hard": "The question gives the end of the story (the photon) and asks for the start. Students also mix up \"first excited state\" with $n = 1$.",
      "steps": [
        {
          "move": "Read",
          "think": "First excited state means the first level above the ground state, so $n = 2$, not $n = 1$. That is where the electron ends. The photon carries away the energy difference.",
          "write": "$n_f = 2$, $E_2 = -3.4$ eV; photon energy $= E_i - E_2 = 2.55$ eV"
        },
        {
          "move": "Plan",
          "think": "Work backwards: the starting energy is the final energy plus what the photon took away. Then find which $n$ gives that energy.",
          "write": "$E_i = E_2 + 2.55 = -3.4 + 2.55 = -0.85$ eV",
          "fig": "<svg viewBox=\"0 0 300 180\"><line x1=\"60\" y1=\"20\" x2=\"180\" y2=\"20\" class=\"m d\"/><line x1=\"60\" y1=\"55\" x2=\"180\" y2=\"55\" class=\"k\"/><line x1=\"60\" y1=\"160\" x2=\"180\" y2=\"160\" class=\"k\"/><text x=\"186\" y=\"24\" text-anchor=\"start\" class=\"ts\">0</text><text x=\"186\" y=\"59\" text-anchor=\"start\" class=\"tg\">−0.85 eV</text><text x=\"186\" y=\"164\" text-anchor=\"start\" class=\"tn\">−3.4 eV (n = 2)</text><line x1=\"120\" y1=\"55\" x2=\"120\" y2=\"158\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"114\" y=\"112\" text-anchor=\"end\" class=\"to\">2.55 eV</text><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"tg\">Eᵢ = −3.4 + 2.55 = −0.85 eV</text></svg>",
          "cap": "Top of the ladder, zoomed in"
        },
        {
          "move": "Do",
          "think": "$-13.6/n^2 = -0.85$ gives $n^2 = 16$. A whole number, which is a good sign I read the question correctly.",
          "write": "$n_i^2 = \\dfrac{13.6}{0.85} = 16 \\Rightarrow n_i = 4$"
        },
        {
          "move": "Do",
          "think": "Wavelength from the energy. About 486 nm is blue-green, inside the visible range of 400 nm to 700 nm. It ends on $n = 2$, so it is a Balmer line.",
          "write": "$\\lambda = \\dfrac{1240}{2.55} \\approx 486$ nm (visible, Balmer series)",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"40\" y=\"30\" width=\"220\" height=\"28\" class=\"fo\"/><rect x=\"40\" y=\"30\" width=\"220\" height=\"28\" class=\"k1\"/><line x1=\"103\" y1=\"24\" x2=\"103\" y2=\"64\" class=\"k w3\"/><line x1=\"40\" y1=\"58\" x2=\"40\" y2=\"64\" class=\"k1\"/><text x=\"40\" y=\"78\" text-anchor=\"middle\" class=\"ts\">400</text><line x1=\"113.3\" y1=\"58\" x2=\"113.3\" y2=\"64\" class=\"k1\"/><text x=\"113.3\" y=\"78\" text-anchor=\"middle\" class=\"ts\">500</text><line x1=\"186.7\" y1=\"58\" x2=\"186.7\" y2=\"64\" class=\"k1\"/><text x=\"186.7\" y=\"78\" text-anchor=\"middle\" class=\"ts\">600</text><line x1=\"260\" y1=\"58\" x2=\"260\" y2=\"64\" class=\"k1\"/><text x=\"260\" y=\"78\" text-anchor=\"middle\" class=\"ts\">700</text><text x=\"103\" y=\"18\" text-anchor=\"middle\" class=\"tn\">486 nm</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tg\">visible: a Balmer line</text></svg>",
          "cap": "486 nm sits inside the visible band"
        },
        {
          "move": "Reason",
          "think": "For the ratios I do not need any constants, only how $r$ and $v$ scale with $n$.",
          "write": "$\\dfrac{r_4}{r_2} = \\dfrac{4^2}{2^2} = 4$, $\\dfrac{v_4}{v_2} = \\dfrac{2}{4} = \\dfrac{1}{2}$",
          "fig": "<svg viewBox=\"0 0 300 190\"><circle cx=\"90\" cy=\"95\" r=\"80\" class=\"m\"/><circle cx=\"90\" cy=\"95\" r=\"20\" class=\"m\"/><circle cx=\"90\" cy=\"95\" r=\"5\" class=\"pos\"/><text x=\"90\" y=\"99.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"90\" cy=\"15\" r=\"4.5\" class=\"neg\"/><circle cx=\"90\" cy=\"75\" r=\"4.5\" class=\"neg\"/><line x1=\"96\" y1=\"15\" x2=\"118\" y2=\"15\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"96\" y1=\"75\" x2=\"138\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"124\" y=\"19\" text-anchor=\"start\" class=\"to\">v₄</text><text x=\"142\" y=\"79\" text-anchor=\"start\" class=\"to\">v₂</text><text x=\"185\" y=\"80\" text-anchor=\"start\" class=\"tn\">r₄ = 4 r₂</text><text x=\"185\" y=\"104\" text-anchor=\"start\" class=\"tn\">v₄ = v₂/2</text><text x=\"185\" y=\"130\" text-anchor=\"start\" class=\"ts\">r ∝ n², v ∝ 1/n</text></svg>",
          "cap": "Bigger orbit, slower electron"
        },
        {
          "move": "Check",
          "think": "Forward check: $13.6\\left(\\dfrac{1}{4} - \\dfrac{1}{16}\\right) = 13.6 \\times \\dfrac{3}{16} = 2.55$ eV. The electron goes to a smaller orbit and speeds up, which matches $v \\propto 1/n$.",
          "write": "$13.6 \\times \\dfrac{3}{16} = 2.55$ eV ✓"
        }
      ],
      "answer": "(a) $n = 4$. (b) $\\lambda \\approx 486$ nm, visible (blue-green), a Balmer line. (c) $r_4 : r_2 = 4 : 1$ and $v_4 : v_2 = 1 : 2$, so the orbit shrinks to a quarter and the speed doubles.",
      "carry": "When a question gives the photon and asks for the level, work backwards on the energy ladder: add the photon energy to the lower level. A whole number for $n$ confirms the reading.",
      "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"90\" y1=\"180\" x2=\"210\" y2=\"180\" class=\"k\"/><line x1=\"90\" y1=\"56.3\" x2=\"210\" y2=\"56.3\" class=\"k w3\"/><line x1=\"90\" y1=\"15\" x2=\"210\" y2=\"15\" class=\"m d\"/><text x=\"216\" y=\"184\" text-anchor=\"start\" class=\"ts\">n = 1</text><text x=\"216\" y=\"54.3\" text-anchor=\"start\" class=\"tn\">n = 2</text><text x=\"216\" y=\"68.3\" text-anchor=\"start\" class=\"ts\">first excited</text><text x=\"216\" y=\"19\" text-anchor=\"start\" class=\"ts\">0</text><text x=\"150\" y=\"33\" text-anchor=\"middle\" class=\"to\">start: ?</text><line x1=\"150\" y1=\"38\" x2=\"150\" y2=\"54\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M165 64 L165 67 L165.6 69.4 L167.1 70.6 L169.5 70.7 L172.5 70 L175.5 69.4 L177.9 69.5 L179.4 70.7 L180 73 L180 76.1 L180 79.1 L180.6 81.5 L182.1 82.7 L184.5 82.8 L187.5 82.1 L190.5 81.5 L192.9 81.6 L194.4 82.8 L195 85.1 L195 88.2 L195 91.2 L195.6 93.6 L197.1 94.8 L199.5 94.8 L202.5 94.2 L205.5 93.6 L207.9 93.7 L209.4 94.9 L210 97.2 L210 100.3 L210 103.3 L210.6 105.6 L212.1 106.9 L214.5 106.9 L217.5 106.3 L220.5 105.7 L222.9 105.8 L224.4 107 L225 109.3 L225 112.4 L232 118\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"200\" y=\"136\" text-anchor=\"start\" class=\"to\">2.55 eV</text></svg>",
      "cap": "It ends on n = 2 and gives out 2.55 eV. Where did it start?"
    },
    {
      "title": "Radius and energy of the nth orbit (derivation)",
      "level": "Board 5 marks (derivation)",
      "q": "Using Bohr's postulates, derive expressions for the radius of the nth orbit and the total energy of the electron in that orbit for a hydrogen atom.",
      "hard": "There are two equations and two unknowns ($r$ and $v$). Students substitute in the wrong order and get lost in powers of $\\pi$ and $h$.",
      "steps": [
        {
          "move": "Recall",
          "think": "Two facts. The Coulomb attraction is the centripetal force, and the angular momentum is a whole number times $h/2\\pi$.",
          "write": "(1) $\\dfrac{mv^2}{r} = \\dfrac{e^2}{4\\pi\\varepsilon_0 r^2}$, (2) $mvr = \\dfrac{nh}{2\\pi}$"
        },
        {
          "move": "Plan",
          "think": "I want $r$ alone, so I should get rid of $v$. Equation (2) gives $v$ simply, so I put it into (1). Then the energy follows from $K$ and $U$.",
          "write": "From (2): $v = \\dfrac{nh}{2\\pi m r}$"
        },
        {
          "move": "Do",
          "think": "Multiply (1) by $r$ first to tidy it: $mv^2 r = \\dfrac{e^2}{4\\pi\\varepsilon_0}$. Now put in $v$.",
          "write": "$m r \\cdot \\dfrac{n^2 h^2}{4\\pi^2 m^2 r^2} = \\dfrac{e^2}{4\\pi\\varepsilon_0} \\Rightarrow r_n = \\dfrac{\\varepsilon_0 n^2 h^2}{\\pi m e^2}$"
        },
        {
          "move": "Do",
          "think": "Energy. From (1), $K = \\tfrac{1}{2}mv^2 = \\dfrac{e^2}{8\\pi\\varepsilon_0 r}$, and $U = -\\dfrac{e^2}{4\\pi\\varepsilon_0 r}$. Add them, then put in $r_n$.",
          "write": "$E_n = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r_n} = -\\dfrac{m e^4}{8\\varepsilon_0^2 n^2 h^2}$",
          "fig": "<svg viewBox=\"0 0 300 190\"><line x1=\"20\" y1=\"80\" x2=\"280\" y2=\"80\" class=\"k1\"/><text x=\"276\" y=\"74\" text-anchor=\"end\" class=\"ts\">0</text><rect x=\"45\" y=\"40\" width=\"40\" height=\"40\" class=\"fg\"/><rect x=\"45\" y=\"40\" width=\"40\" height=\"40\" class=\"g\"/><rect x=\"125\" y=\"80\" width=\"40\" height=\"80\" class=\"fn\"/><rect x=\"125\" y=\"80\" width=\"40\" height=\"80\" class=\"k1\"/><rect x=\"205\" y=\"80\" width=\"40\" height=\"40\" class=\"fo\"/><rect x=\"205\" y=\"80\" width=\"40\" height=\"40\" class=\"a\"/><text x=\"65\" y=\"32\" text-anchor=\"middle\" class=\"tg\">K = e²/8πε₀r</text><text x=\"145\" y=\"176\" text-anchor=\"middle\" class=\"tn\">U = −e²/4πε₀r</text><text x=\"225\" y=\"136\" text-anchor=\"middle\" class=\"to\">E = K + U</text><text x=\"225\" y=\"152\" text-anchor=\"middle\" class=\"to\">= −e²/8πε₀r</text></svg>",
          "cap": "K is half the size of U, so E = −K"
        },
        {
          "move": "Check",
          "think": "Powers of $n$: $r \\propto n^2$ and $E \\propto -1/n^2$, as expected. Numbers for $n = 1$ with $m = 9.1 \\times 10^{-31}$ kg, $e = 1.6 \\times 10^{-19}$ C, $h = 6.63 \\times 10^{-34}$ J s, $\\varepsilon_0 = 8.85 \\times 10^{-12}$: about $5.3 \\times 10^{-11}$ m and about $-13.5$ eV. More precise constants give $0.529 \\times 10^{-10}$ m and $-13.6$ eV.",
          "write": "$r_1 \\approx 0.53 \\times 10^{-10}$ m, $E_1 \\approx -13.6$ eV ✓",
          "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"5\" y=\"8\" width=\"290\" height=\"26\" class=\"fn\"/><rect x=\"5\" y=\"34\" width=\"290\" height=\"72\" class=\"fw\"/><rect x=\"5\" y=\"34\" width=\"290\" height=\"72\" class=\"k1\"/><path d=\"M75 8 V106 M150 8 V106 M225 8 V106 M5 58 H295 M5 82 H295\" class=\"k1\"/><text x=\"40\" y=\"26\" text-anchor=\"middle\" class=\"tn\">n</text><text x=\"112\" y=\"26\" text-anchor=\"middle\" class=\"tn\">1</text><text x=\"187\" y=\"26\" text-anchor=\"middle\" class=\"tn\">2</text><text x=\"260\" y=\"26\" text-anchor=\"middle\" class=\"tn\">3</text><text x=\"40\" y=\"51\" text-anchor=\"middle\" class=\"tn\">r</text><text x=\"112\" y=\"51\" text-anchor=\"middle\" class=\"t\">a₀</text><text x=\"187\" y=\"51\" text-anchor=\"middle\" class=\"t\">4a₀</text><text x=\"260\" y=\"51\" text-anchor=\"middle\" class=\"t\">9a₀</text><text x=\"40\" y=\"75\" text-anchor=\"middle\" class=\"tn\">E (eV)</text><text x=\"112\" y=\"75\" text-anchor=\"middle\" class=\"t\">−13.6</text><text x=\"187\" y=\"75\" text-anchor=\"middle\" class=\"t\">−3.4</text><text x=\"260\" y=\"75\" text-anchor=\"middle\" class=\"t\">−1.51</text><text x=\"40\" y=\"99\" text-anchor=\"middle\" class=\"tn\">v</text><text x=\"112\" y=\"99\" text-anchor=\"middle\" class=\"t\">v₁</text><text x=\"187\" y=\"99\" text-anchor=\"middle\" class=\"t\">v₁/2</text><text x=\"260\" y=\"99\" text-anchor=\"middle\" class=\"t\">v₁/3</text></svg>",
          "cap": "The scaling with n, ready to use"
        }
      ],
      "answer": "$r_n = \\dfrac{\\varepsilon_0 n^2 h^2}{\\pi m e^2} = n^2 a_0$ with $a_0 = 0.529 \\times 10^{-10}$ m, and $E_n = -\\dfrac{m e^4}{8\\varepsilon_0^2 n^2 h^2} = -\\dfrac{13.6}{n^2}$ eV.",
      "carry": "With two equations in $r$ and $v$, use the simpler one to remove $v$. And once you have $r$, the energy needs no new physics: $E = -K = U/2$.",
      "fig": "<svg viewBox=\"0 0 300 170\"><circle cx=\"100\" cy=\"85\" r=\"60\" class=\"m d\"/><circle cx=\"100\" cy=\"85\" r=\"11\" class=\"pos\"/><text x=\"100\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">+</text><circle cx=\"160\" cy=\"85\" r=\"8\" class=\"neg\"/><text x=\"160\" y=\"89.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"160\" y1=\"75\" x2=\"160\" y2=\"28\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"167\" y=\"36\" text-anchor=\"start\" class=\"tn\">v</text><line x1=\"150\" y1=\"85\" x2=\"120\" y2=\"85\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"136\" y=\"77\" text-anchor=\"middle\" class=\"to\">F</text><line x1=\"100\" y1=\"85\" x2=\"58\" y2=\"127\" class=\"k1\"/><text x=\"72\" y=\"112\" text-anchor=\"end\" class=\"tn\">r</text><text x=\"100\" y=\"165\" text-anchor=\"middle\" class=\"ts\">nucleus +e, electron −e</text><text x=\"184\" y=\"110\" text-anchor=\"start\" class=\"tn\">F = e²/(4πε₀r²)</text><text x=\"184\" y=\"134\" text-anchor=\"start\" class=\"tn\">mvr = nh/2π</text></svg>",
      "cap": "Coulomb pull gives the centripetal force; angular momentum is quantised"
    },
    {
      "title": "How close does an alpha particle get?",
      "level": "JEE Main (beyond the 2025-26 board syllabus)",
      "q": "An alpha particle of kinetic energy 7.7 MeV is fired head-on at a gold nucleus ($Z = 79$). Find the distance of closest approach. Compare it with the radius of the gold nucleus ($A = 197$, $R = R_0 A^{1/3}$ with $R_0 = 1.2$ fm). Use $\\dfrac{e^2}{4\\pi\\varepsilon_0} = 1.44$ MeV fm.",
      "hard": "There is no force-and-acceleration route that is easy here, and many students forget that the alpha particle carries $2e$, not $e$.",
      "steps": [
        {
          "move": "Picture",
          "think": "Head-on means the alpha particle slows down along a straight line, stops for an instant at the closest point, then comes back. At that instant it has no kinetic energy left. I treat the heavy gold nucleus as fixed.",
          "write": "At closest approach $d_0$: kinetic energy $= 0$.",
          "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"20\" y1=\"50\" x2=\"170\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"170\" y1=\"72\" x2=\"20\" y2=\"72\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"182\" cy=\"61\" r=\"6\" class=\"dot\"/><text x=\"182\" y=\"40\" text-anchor=\"middle\" class=\"to\">K = 0 here</text><circle cx=\"260\" cy=\"61\" r=\"20\" class=\"pos\"/><text x=\"260\" y=\"65.5\" text-anchor=\"middle\" class=\"tw\">+</text><path d=\"M182 100 H260 M182 94 V106 M260 94 V106\" class=\"g\"/><text x=\"221\" y=\"120\" text-anchor=\"middle\" class=\"tg\">d₀</text><text x=\"70\" y=\"100\" text-anchor=\"middle\" class=\"ts\">in, then out</text></svg>",
          "cap": "It stops for an instant at d₀, then comes back"
        },
        {
          "move": "Recall",
          "think": "Energy conservation: the starting kinetic energy all becomes electric potential energy of two charges, $2e$ and $Ze$.",
          "write": "$K = \\dfrac{(2e)(Ze)}{4\\pi\\varepsilon_0 d_0}$",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"55\" y=\"30\" width=\"50\" height=\"90\" class=\"fo\"/><rect x=\"55\" y=\"30\" width=\"50\" height=\"90\" class=\"a\"/><text x=\"80\" y=\"80\" text-anchor=\"middle\" class=\"to\">K</text><text x=\"80\" y=\"140\" text-anchor=\"middle\" class=\"ts\">far away</text><line x1=\"120\" y1=\"75\" x2=\"175\" y2=\"75\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"190\" y=\"30\" width=\"50\" height=\"90\" class=\"fn\"/><rect x=\"190\" y=\"30\" width=\"50\" height=\"90\" class=\"k1\"/><text x=\"215\" y=\"80\" text-anchor=\"middle\" class=\"tn\">U</text><text x=\"215\" y=\"140\" text-anchor=\"middle\" class=\"ts\">at d₀</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">K = 2Ze²/(4πε₀d₀)</text></svg>",
          "cap": "All the kinetic energy turns into potential energy"
        },
        {
          "move": "Plan",
          "think": "Rather than convert MeV to joule, use the shortcut $1.44$ MeV fm, which keeps everything in MeV and fm.",
          "write": "$d_0 = \\dfrac{2Z \\times 1.44\\ \\text{MeV fm}}{K}$"
        },
        {
          "move": "Do",
          "think": "Put in the numbers.",
          "write": "$d_0 = \\dfrac{2 \\times 79 \\times 1.44}{7.7} \\approx 29.5$ fm $\\approx 3.0 \\times 10^{-14}$ m"
        },
        {
          "move": "Do",
          "think": "Gold's radius: $197^{1/3}$ is a bit less than 6, since $6^3 = 216$. It comes to about 5.82.",
          "write": "$R = 1.2 \\times 197^{1/3} \\approx 7.0$ fm",
          "fig": "<svg viewBox=\"0 0 300 130\"><circle cx=\"50\" cy=\"60\" r=\"28\" class=\"fn\"/><circle cx=\"50\" cy=\"60\" r=\"28\" class=\"k\"/><text x=\"42\" y=\"56\" text-anchor=\"middle\" class=\"tn\">Au</text><circle cx=\"168\" cy=\"60\" r=\"5\" class=\"dot\"/><text x=\"168\" y=\"48\" text-anchor=\"middle\" class=\"to\">α turns back</text><path d=\"M50 105 H168 M50 99 V111 M168 99 V111\" class=\"g\"/><text x=\"109\" y=\"124\" text-anchor=\"middle\" class=\"tg\">d₀ ≈ 29.5 fm</text><path d=\"M50 60 L69.8 79.8\" class=\"k1\"/><text x=\"50\" y=\"20\" text-anchor=\"middle\" class=\"tn\">R ≈ 7.0 fm</text><text x=\"240\" y=\"64\" text-anchor=\"middle\" class=\"ts\">1 fm = 10⁻¹⁵ m</text></svg>",
          "cap": "Drawn to scale: the turning point is about 4 nuclear radii out"
        },
        {
          "move": "Check",
          "think": "$d_0$ is about four times $R$, so the alpha particle turns back before it touches the nucleus, and treating the nucleus as a point charge was fair. The answer, tens of femtometres, is thousands of times smaller than an atom ($10^{-10}$ m), which is what the experiment showed.",
          "write": "$d_0 \\approx 29.5$ fm $\\gt R \\approx 7$ fm ✓"
        }
      ],
      "answer": "The distance of closest approach is about 29.5 fm ($3.0 \\times 10^{-14}$ m). The gold nucleus has a radius of about 7 fm, so the alpha particle stops about four nuclear radii away and turns back; this gives an upper limit on the size of the nucleus.",
      "carry": "When a particle stops and turns back, use energy conservation at the turning point, not forces. And always use the charge of each body: $2e$ for an alpha particle and $Ze$ for the nucleus.",
      "fig": "<svg viewBox=\"0 0 300 120\"><circle cx=\"30\" cy=\"60\" r=\"9\" class=\"pos\"/><text x=\"30\" y=\"64.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"12\" y=\"92\" text-anchor=\"start\" class=\"ts\">α: charge 2e</text><line x1=\"44\" y1=\"60\" x2=\"140\" y2=\"60\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"92\" y=\"48\" text-anchor=\"middle\" class=\"to\">K = 7.7 MeV</text><path d=\"M170 60 H250 M170 54 V66\" class=\"m d\"/><circle cx=\"250\" cy=\"60\" r=\"20\" class=\"pos\"/><text x=\"250\" y=\"64.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"250\" y=\"100\" text-anchor=\"middle\" class=\"ts\">gold: Ze, Z = 79</text><text x=\"198\" y=\"50\" text-anchor=\"middle\" class=\"to\">d₀ = ?</text></svg>",
      "cap": "Head-on: the alpha particle comes straight at the gold nucleus"
    }
  ],
  "stuck": [
    {
      "move": "Draw the energy ladder",
      "how": "Sketch the levels with their energies: $-13.6$, $-3.4$, $-1.51$, $-0.85$ eV and 0 at the top. Many questions become a matter of measuring between two rungs.",
      "eg": "A 12.09 eV photon on ground-state hydrogen: $-13.6 + 12.09 = -1.51$ eV, which is the $n = 3$ rung, so the electron goes to $n = 3$.",
      "fig": "<svg viewBox=\"0 0 300 180\"><line x1=\"80\" y1=\"165\" x2=\"200\" y2=\"165\" class=\"k\"/><line x1=\"80\" y1=\"52.5\" x2=\"200\" y2=\"52.5\" class=\"k\"/><line x1=\"80\" y1=\"31.7\" x2=\"200\" y2=\"31.7\" class=\"k\"/><line x1=\"80\" y1=\"15\" x2=\"200\" y2=\"15\" class=\"m d\"/><text x=\"206\" y=\"169\" text-anchor=\"start\" class=\"ts\">n = 1: −13.6</text><text x=\"206\" y=\"56.5\" text-anchor=\"start\" class=\"ts\">n = 2: −3.4</text><text x=\"206\" y=\"35.7\" text-anchor=\"start\" class=\"tg\">n = 3: −1.51</text><text x=\"206\" y=\"19\" text-anchor=\"start\" class=\"ts\">0</text><line x1=\"140\" y1=\"165\" x2=\"140\" y2=\"33.7\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"134\" y=\"110\" text-anchor=\"end\" class=\"to\">12.09 eV</text></svg>",
      "cap": "Climb the ladder: 12.09 eV lands on n = 3"
    },
    {
      "move": "Use ratios, not full formulas",
      "how": "Write how the quantity depends on $n$, then divide. The constants cancel and the arithmetic becomes tiny.",
      "eg": "Radius of $n = 3$ compared with $n = 2$: $9/4 = 2.25$ times bigger, with no need for $a_0$.",
      "fig": "<svg viewBox=\"0 0 300 175\"><circle cx=\"90\" cy=\"88\" r=\"72\" class=\"k1\"/><circle cx=\"90\" cy=\"88\" r=\"32\" class=\"k1\"/><circle cx=\"90\" cy=\"88\" r=\"5\" class=\"pos\"/><text x=\"90\" y=\"92.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"90\" y=\"52\" text-anchor=\"middle\" class=\"ts\">n = 2</text><text x=\"90\" y=\"12\" text-anchor=\"middle\" class=\"ts\">n = 3</text><text x=\"180\" y=\"80\" text-anchor=\"start\" class=\"tn\">r₃ / r₂ = 3² / 2²</text><text x=\"180\" y=\"104\" text-anchor=\"start\" class=\"tg\">= 9/4 = 2.25</text></svg>",
      "cap": "r ∝ n²: no constants needed"
    },
    {
      "move": "Try the extreme case",
      "how": "Let $n$ go to infinity, or let the energy become very large or very small, and see what the answer must do.",
      "eg": "As $n \\to \\infty$, $E \\to 0$ and the electron is free. So the shortest Lyman wavelength comes from a 13.6 eV jump: $1240/13.6 \\approx 91$ nm.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"70\" y1=\"165\" x2=\"190\" y2=\"165\" class=\"k\"/><line x1=\"70\" y1=\"52.5\" x2=\"190\" y2=\"52.5\" class=\"k1\"/><line x1=\"70\" y1=\"15\" x2=\"190\" y2=\"15\" class=\"m d\"/><text x=\"196\" y=\"19\" text-anchor=\"start\" class=\"ts\">n = ∞, E = 0</text><text x=\"196\" y=\"169\" text-anchor=\"start\" class=\"ts\">n = 1</text><text x=\"196\" y=\"56.5\" text-anchor=\"start\" class=\"ts\">n = 2</text><line x1=\"130\" y1=\"15\" x2=\"130\" y2=\"163\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"124\" y=\"100\" text-anchor=\"end\" class=\"to\">13.6 eV</text><text x=\"196\" y=\"110\" text-anchor=\"start\" class=\"tg\">λ = 1240/13.6</text><text x=\"196\" y=\"128\" text-anchor=\"start\" class=\"tg\">≈ 91 nm</text></svg>",
      "cap": "From n = ∞ down to n = 1: the biggest Lyman photon"
    },
    {
      "move": "Work backwards",
      "how": "If the question gives the photon or the end state, start from there and walk back to the start.",
      "eg": "A 1.89 eV photon ending on $n = 2$: the start is $-3.4 + 1.89 = -1.51$ eV, which is $n = 3$.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"50\" y1=\"40\" x2=\"170\" y2=\"40\" class=\"k\"/><line x1=\"50\" y1=\"120\" x2=\"170\" y2=\"120\" class=\"k\"/><text x=\"176\" y=\"44\" text-anchor=\"start\" class=\"tg\">−1.51 eV: n = 3</text><text x=\"176\" y=\"124\" text-anchor=\"start\" class=\"tn\">−3.4 eV: n = 2</text><line x1=\"90\" y1=\"40\" x2=\"90\" y2=\"118\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"84\" y=\"84\" text-anchor=\"end\" class=\"to\">1.89 eV out</text><line x1=\"130\" y1=\"120\" x2=\"130\" y2=\"42\" class=\"g d\" marker-end=\"url(#ag)\"/><text x=\"136\" y=\"84\" text-anchor=\"start\" class=\"tg\">add back</text><text x=\"130\" y=\"145\" text-anchor=\"middle\" class=\"ts\">top of the ladder, zoomed in</text></svg>",
      "cap": "Start from the end state and add the photon back"
    },
    {
      "move": "Use conservation of energy",
      "how": "When something stops, turns round, or is emitted, write the energy before equal to the energy after.",
      "eg": "Closest approach: the alpha particle's kinetic energy all becomes $\\dfrac{2Ze^2}{4\\pi\\varepsilon_0 d_0}$ at the turning point.",
      "fig": "<svg viewBox=\"0 0 300 120\"><circle cx=\"25\" cy=\"50\" r=\"9\" class=\"pos\"/><text x=\"25\" y=\"54.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"38\" y1=\"50\" x2=\"150\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"90\" y=\"38\" text-anchor=\"middle\" class=\"to\">K</text><circle cx=\"165\" cy=\"50\" r=\"5\" class=\"dot\"/><text x=\"165\" y=\"76\" text-anchor=\"middle\" class=\"to\">stops</text><circle cx=\"255\" cy=\"50\" r=\"20\" class=\"pos\"/><text x=\"255\" y=\"54.5\" text-anchor=\"middle\" class=\"tw\">+</text><text x=\"255\" y=\"90\" text-anchor=\"middle\" class=\"tn\">Ze</text><text x=\"25\" y=\"76\" text-anchor=\"middle\" class=\"tn\">2e</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"tn\">K = 2Ze²/(4πε₀d₀)</text></svg>",
      "cap": "Kinetic energy at the start = potential energy at the turning point"
    },
    {
      "move": "Check the region from the energy",
      "how": "Know the energy windows: visible light is about 1.8 eV to 3.1 eV. An answer far outside the window of its series signals a slip.",
      "eg": "A Balmer line must carry between 1.89 eV and 3.4 eV. If you get 10 eV for a jump ending on $n = 2$, you used the wrong level.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"20\" y1=\"100\" x2=\"292\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"96\" x2=\"20\" y2=\"104\" class=\"k1\"/><text x=\"20\" y=\"118\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"58\" y1=\"96\" x2=\"58\" y2=\"104\" class=\"k1\"/><text x=\"58\" y=\"118\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"96\" y1=\"96\" x2=\"96\" y2=\"104\" class=\"k1\"/><text x=\"96\" y=\"118\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"134\" y1=\"96\" x2=\"134\" y2=\"104\" class=\"k1\"/><text x=\"134\" y=\"118\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"172\" y1=\"96\" x2=\"172\" y2=\"104\" class=\"k1\"/><text x=\"172\" y=\"118\" text-anchor=\"middle\" class=\"ts\">8</text><line x1=\"210\" y1=\"96\" x2=\"210\" y2=\"104\" class=\"k1\"/><text x=\"210\" y=\"118\" text-anchor=\"middle\" class=\"ts\">10</text><line x1=\"248\" y1=\"96\" x2=\"248\" y2=\"104\" class=\"k1\"/><text x=\"248\" y=\"118\" text-anchor=\"middle\" class=\"ts\">12</text><line x1=\"286\" y1=\"96\" x2=\"286\" y2=\"104\" class=\"k1\"/><text x=\"286\" y=\"118\" text-anchor=\"middle\" class=\"ts\">14</text><text x=\"292\" y=\"90\" text-anchor=\"end\" class=\"ts\">eV</text><rect x=\"54.2\" y=\"12\" width=\"24.7\" height=\"18\" class=\"fg\"/><rect x=\"54.2\" y=\"12\" width=\"24.7\" height=\"18\" class=\"g\"/><text x=\"84.9\" y=\"26\" text-anchor=\"start\" class=\"tg\">visible</text><rect x=\"55.9\" y=\"38\" width=\"28.7\" height=\"18\" class=\"fo\"/><rect x=\"55.9\" y=\"38\" width=\"28.7\" height=\"18\" class=\"a\"/><text x=\"90.6\" y=\"52\" text-anchor=\"start\" class=\"to\">Balmer</text><rect x=\"32.5\" y=\"64\" width=\"16.1\" height=\"18\" class=\"fn\"/><rect x=\"32.5\" y=\"64\" width=\"16.1\" height=\"18\" class=\"k1\"/><text x=\"54.7\" y=\"78\" text-anchor=\"start\" class=\"tn\">Paschen</text><rect x=\"213.8\" y=\"64\" width=\"64.6\" height=\"18\" class=\"fn\"/><rect x=\"213.8\" y=\"64\" width=\"64.6\" height=\"18\" class=\"k\"/><text x=\"207.8\" y=\"78\" text-anchor=\"end\" class=\"tn\">Lyman</text></svg>",
      "cap": "Each series has its own energy window"
    }
  ],
  "checks": [
    "A bound electron has negative total energy; $K$ is positive and equals $-E$, and $U = 2E$.",
    "Radius goes as $n^2$, not $n$: $r_3 = 9 \\times 0.529 \\times 10^{-10} \\approx 4.76 \\times 10^{-10}$ m.",
    "Photon energies in hydrogen: Lyman 10.2 eV to 13.6 eV (ultraviolet), Balmer 1.89 eV to 3.4 eV (mostly visible), Paschen 0.66 eV to 1.51 eV (infrared).",
    "Bigger energy gap means shorter wavelength: $\\lambda\\,(\\text{nm}) = 1240/\\Delta E\\,(\\text{eV})$."
  ],
  "life": {
    "examples": [
      {
        "title": "Each atom has its own colours",
        "q": "Find the wavelength of the light given out when the electron in a hydrogen atom falls from $n = 3$ to $n = 2$. Why does hydrogen give out only certain wavelengths, not a rainbow?",
        "life": "When salty water or dal boils over onto a blue gas-stove flame, the flame flashes bright yellow-orange. The yellow comes from sodium atoms in the salt, which give out light of one particular wavelength, about 589 nm.",
        "solve": "The real thing says: hot atoms give out sharp colours that belong to the element. Prove it for hydrogen: $\\Delta E = 13.6\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = 1.89$ eV, so $\\lambda = \\dfrac{1240}{1.89} \\approx 656$ nm, a single sharp red line. Only certain energy levels exist, so only certain gaps, so only certain wavelengths.",
        "cap": "One element, one set of energy gaps, one set of colours",
        "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"20\" y=\"130\" width=\"110\" height=\"12\" class=\"fs\"/><rect x=\"20\" y=\"130\" width=\"110\" height=\"12\" class=\"k1\"/><path d=\"M45 128 Q52 95 60 128 Z M70 128 Q78 85 86 128 Z M96 128 Q104 98 110 128 Z\" class=\"fn\"/><path d=\"M45 128 Q52 95 60 128 M70 128 Q78 85 86 128 M96 128 Q104 98 110 128\" class=\"k1\"/><text x=\"75\" y=\"162\" text-anchor=\"middle\" class=\"ts\">gas flame: blue</text><rect x=\"170\" y=\"130\" width=\"110\" height=\"12\" class=\"fs\"/><rect x=\"170\" y=\"130\" width=\"110\" height=\"12\" class=\"k1\"/><path d=\"M190 128 Q200 70 212 128 Z M218 128 Q228 55 240 128 Z M246 128 Q255 80 264 128 Z\" class=\"fo\"/><path d=\"M190 128 Q200 70 212 128 M218 128 Q228 55 240 128 M246 128 Q255 80 264 128\" class=\"a\"/><text x=\"225\" y=\"162\" text-anchor=\"middle\" class=\"ts\">salt water spills: yellow</text><text x=\"225\" y=\"28\" text-anchor=\"middle\" class=\"to\">sodium: λ ≈ 589 nm</text><text x=\"225\" y=\"44\" text-anchor=\"middle\" class=\"to\">ΔE = 1240/λ ≈ 2.1 eV</text></svg>"
      },
      {
        "title": "Absorb one big photon, give out smaller ones",
        "q": "A hydrogen atom in the ground state absorbs a photon of 12.09 eV. Which level does the electron reach? If it returns to $n = 1$ by way of $n = 2$, what photons does it give out?",
        "life": "Inside a tube light, mercury atoms give out mostly invisible ultraviolet light. The white coating on the inside of the glass absorbs this ultraviolet and gives out visible light, whose photons each carry less energy.",
        "solve": "The real thing says: one high-energy photon in can come out as lower-energy photons. Prove it for hydrogen: $-13.6 + 12.09 = -1.51$ eV, which is $n = 3$. Going down, $3 \\to 2$ gives 1.89 eV ($\\lambda \\approx 656$ nm, visible red) and $2 \\to 1$ gives 10.2 eV ($\\lambda \\approx 122$ nm, ultraviolet). Check: $1.89 + 10.2 = 12.09$ eV.",
        "cap": "Ultraviolet in, visible out: each visible photon carries less energy",
        "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"10\" y=\"40\" width=\"280\" height=\"70\" rx=\"30\" class=\"fw\"/><rect x=\"10\" y=\"40\" width=\"280\" height=\"70\" rx=\"30\" class=\"k\"/><rect x=\"18\" y=\"48\" width=\"264\" height=\"54\" rx=\"24\" class=\"fs\"/><rect x=\"18\" y=\"48\" width=\"264\" height=\"54\" rx=\"24\" class=\"m\"/><circle cx=\"90\" cy=\"75\" r=\"5\" class=\"dot\"/><text x=\"90\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Hg atom</text><path d=\"M98 77 L99.1 79.6 L100.3 81.4 L101.9 81.7 L103.7 80.6 L105.8 78.7 L107.8 76.7 L109.7 75.6 L111.2 76 L112.5 77.7 L113.5 80.4 L114.6 83 L115.8 84.7 L117.4 85.1 L119.3 84 L121.3 82 L123.3 80.1 L125.2 79 L126.8 79.3 L128 81.1 L129.1 83.7 L130.1 86.3 L131.4 88.1 L132.9 88.4 L134.8 87.3 L136.8 85.4 L138.9 83.4 L140.7 82.3 L142.3 82.7 L143.5 84.4 L144.6 87.1 L145.7 89.7 L146.9 91.4 L148.5 91.8 L150.3 90.7 L152.4 88.7 L154.4 86.8 L156.3 85.7 L157.8 86 L159.1 87.8 L160.1 90.4 L161.2 93 L162.4 94.8 L164 95.1 L165.9 94 L167.9 92.1 L170 90.1 L171.8 89 L173.4 89.4 L174.6 91.1 L175.7 93.8 L176.7 96.4 L178 98.1 L179.5 98.5 L181.4 97.4 L183.4 95.4 L185.5 93.5 L187.3 92.4 L188.9 92.7 L190.1 94.5 L191.2 97.1 L200 99\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"198\" y=\"72\" text-anchor=\"start\" class=\"to\">UV, 254 nm</text><text x=\"150\" y=\"30\" text-anchor=\"middle\" class=\"ts\">white coating inside the glass</text><path d=\"M200 108 L198.4 110.3 L197.6 112.2 L198.1 113.6 L200 114.4 L202.8 114.9 L205.5 115.5 L207.4 116.3 L208 117.7 L207.2 119.6 L205.6 121.9 L203.9 124.1 L203.1 126.1 L203.7 127.5 L205.6 128.3 L208.3 128.8 L211.1 129.3 L213 130.2 L213.5 131.6 L212.7 133.5 L211.1 135.8 L209.5 138 L208.7 140 L209.2 141.3 L211.1 142.2 L213.9 142.7 L216.6 143.2 L218.5 144.1 L219.1 145.5 L218.3 147.4 L216.7 149.6 L220 158\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M240 108 L238.4 110.3 L237.6 112.2 L238.1 113.6 L240 114.4 L242.8 114.9 L245.5 115.5 L247.4 116.3 L248 117.7 L247.2 119.6 L245.6 121.9 L243.9 124.1 L243.1 126.1 L243.7 127.5 L245.6 128.3 L248.3 128.8 L251.1 129.3 L253 130.2 L253.5 131.6 L252.7 133.5 L251.1 135.8 L249.5 138 L248.7 140 L249.2 141.3 L251.1 142.2 L253.9 142.7 L256.6 143.2 L258.5 144.1 L259.1 145.5 L258.3 147.4 L256.7 149.6 L260 158\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"16\" y=\"130\" text-anchor=\"start\" class=\"to\">UV photon: hν ≈ 4.9 eV</text><text x=\"16\" y=\"148\" text-anchor=\"start\" class=\"tn\">visible: 1.8 to 3.1 eV</text></svg>"
      },
      {
        "title": "Lines you cannot see",
        "q": "Show that every line of the Paschen series of hydrogen (jumps that end on $n = 3$) is invisible to the human eye.",
        "life": "A TV remote sends its signal as flashes of infrared light. You cannot see the bulb at its tip flash, but many phone cameras pick it up and show it as a flickering light on the screen.",
        "solve": "The real thing says: photons with less energy than red light, about 1.8 eV, cannot be seen. Prove it: the biggest Paschen photon comes from $n = \\infty$ to $n = 3$ and carries $\\dfrac{13.6}{9} = 1.51$ eV, so $\\lambda = \\dfrac{1240}{1.51} \\approx 820$ nm, longer than 700 nm. Every other Paschen line carries even less energy, so all of them are infrared.",
        "cap": "Below about 1.8 eV per photon, the eye sees nothing",
        "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"15\" y=\"70\" width=\"70\" height=\"28\" rx=\"6\" class=\"fs\"/><rect x=\"15\" y=\"70\" width=\"70\" height=\"28\" rx=\"6\" class=\"k\"/><circle cx=\"90\" cy=\"84\" r=\"5\" class=\"fo\"/><circle cx=\"90\" cy=\"84\" r=\"5\" class=\"a\"/><text x=\"50\" y=\"115\" text-anchor=\"middle\" class=\"ts\">TV remote</text><path d=\"M98 80 L99.9 81.9 L101.5 83 L102.7 82.6 L103.6 80.9 L104.2 78.3 L104.8 75.7 L105.6 74 L106.9 73.6 L108.5 74.7 L110.3 76.6 L112.2 78.5 L113.8 79.6 L115 79.2 L115.9 77.5 L116.5 74.9 L117.1 72.3 L118 70.5 L119.2 70.2 L120.8 71.3 L122.7 73.2 L124.5 75.1 L126.1 76.2 L127.4 75.8 L128.2 74.1 L128.8 71.5 L129.4 68.9 L130.3 67.1 L131.5 66.8 L133.1 67.9 L135 69.8 L136.9 71.7 L138.5 72.8 L139.7 72.4 L140.6 70.7 L141.2 68.1 L141.8 65.5 L142.6 63.7 L143.8 63.4 L145.5 64.5 L147.3 66.4 L156 64\" class=\"m\" marker-end=\"url(#am)\"/><path d=\"M98 90 L98 92.8 L98.4 94.8 L99.7 95.7 L101.8 95.3 L104.3 94.1 L106.9 93 L108.9 92.6 L110.2 93.4 L110.6 95.5 L110.6 98.3 L110.6 101.1 L111.1 103.1 L112.3 103.9 L114.4 103.5 L116.9 102.4 L119.5 101.3 L121.5 100.9 L122.8 101.7 L123.3 103.7 L123.2 106.5 L123.2 109.3 L123.7 111.4 L124.9 112.2 L127 111.8 L129.5 110.7 L132.1 109.5 L134.2 109.1 L135.4 110 L135.9 112 L135.9 114.8 L135.8 117.6 L136.3 119.6 L137.6 120.5 L139.6 120.1 L142.2 118.9 L144.7 117.8 L146.8 117.4 L148 118.2 L148.5 120.3 L148.5 123.1 L156 128\" class=\"m\" marker-end=\"url(#am)\"/><ellipse cx=\"182\" cy=\"62\" rx=\"20\" ry=\"11\" class=\"fw\"/><ellipse cx=\"182\" cy=\"62\" rx=\"20\" ry=\"11\" class=\"k1\"/><circle cx=\"182\" cy=\"62\" r=\"5\" class=\"neg\"/><text x=\"208\" y=\"66\" text-anchor=\"start\" class=\"tr\">eye: nothing</text><rect x=\"165\" y=\"108\" width=\"34\" height=\"54\" rx=\"5\" class=\"fn\"/><rect x=\"165\" y=\"108\" width=\"34\" height=\"54\" rx=\"5\" class=\"k\"/><circle cx=\"182\" cy=\"135\" r=\"6\" class=\"fo\"/><circle cx=\"182\" cy=\"135\" r=\"6\" class=\"a\"/><text x=\"206\" y=\"132\" text-anchor=\"start\" class=\"ts\">phone camera:</text><text x=\"206\" y=\"148\" text-anchor=\"start\" class=\"tg\">a glow</text><text x=\"16\" y=\"20\" text-anchor=\"start\" class=\"tn\">infrared, about 940 nm</text><text x=\"16\" y=\"36\" text-anchor=\"start\" class=\"tn\">hν ≈ 1.3 eV</text></svg>"
      }
    ]
  }
};
