/* Physics Studio (Class 12), Chapter 11 Dual Nature of Radiation and Matter: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js).
   Constants as in the lesson page: h = 6.63 x 10^-34 J s, c = 3 x 10^8 m/s, e = 1.6 x 10^-19 C, m_e = 9.1 x 10^-31 kg, m_p = 1.67 x 10^-27 kg.
   Quick form E (eV) = 1240 / lambda (nm); these constants give hc = 1243 eV nm. Frequency is written nu, work function phi_0, as in the lesson's quick sheet. */
window.TK = {
  "studio": "physics",
  "id": "ch11",
  "model": {
    "name": "Photon budget: energy in, work out, the rest is kinetic",
    "idea": "Most questions in this chapter are energy bookkeeping. One photon brings $h\\nu$, the metal keeps $\\phi_0$, and what is left is the most kinetic energy an electron can carry away. Anything that moves also has a wavelength $\\lambda = h/p$. First decide whether the question is about the energy of each photon or the number of photons, then choose eV or joule, then use the right relation.",
    "steps": [
      {
        "k": "Energy or number?",
        "ask": "Is the question about the energy of each photon (frequency, colour) or about how many photons arrive (intensity, power)?",
        "tip": "Frequency decides $K_{max}$ and $V_0$. Intensity decides the number of electrons, so the photocurrent."
      },
      {
        "k": "Choose your units",
        "ask": "Can I do the whole problem in eV?",
        "tip": "Use $E\\,(\\text{eV}) = \\dfrac{1240}{\\lambda\\,(\\text{nm})}$ and work in eV. Change to joule ($1\\text{ eV} = 1.6 \\times 10^{-19}$ J) only for a speed, a momentum or $h$ itself."
      },
      {
        "k": "Do the energy budget",
        "ask": "Is $h\\nu$ bigger than $\\phi_0$? If yes, how much is left over?",
        "tip": "If $h\\nu \\lt \\phi_0$ there is no emission at all, however bright the light. Otherwise $K_{max} = h\\nu - \\phi_0$ and $eV_0 = K_{max}$."
      },
      {
        "k": "Read the graph",
        "ask": "Which line or curve is this, and what do its slope, intercept and height mean?",
        "tip": "$V_0$ against $\\nu$: a straight line of slope $h/e$ that meets the $\\nu$ axis at $\\nu_0$. Current against voltage: the plateau shows intensity, the stopping point on the negative side shows frequency."
      },
      {
        "k": "Switch to matter waves",
        "ask": "What is the momentum of the particle, and what is held equal in the comparison?",
        "tip": "$\\lambda = \\dfrac{h}{p}$ with $p = \\sqrt{2mK}$ and $K = qV$ for a charge accelerated from rest. For an electron, $\\lambda \\approx \\dfrac{1.227}{\\sqrt{V}}$ nm."
      },
      {
        "k": "Check the size",
        "ask": "Is my answer a sensible size?",
        "tip": "Visible photons carry about 1.8 to 3.1 eV, work functions are about 2 to 6 eV, stopping potentials are a few volts, and a 100 V electron has $\\lambda \\approx 0.12$ nm."
      }
    ],
    "cues": [
      [
        "intensity doubled, frequency the same",
        "twice as many photons per second: the saturation current doubles, $K_{max}$ and $V_0$ do not change"
      ],
      [
        "stopping potential",
        "$eV_0 = K_{max} = h\\nu - \\phi_0$; $V_0$ in volts equals $K_{max}$ in eV"
      ],
      [
        "graph of $V_0$ against $\\nu$",
        "a straight line: slope $h/e$ (the same for every metal), meets the $\\nu$ axis at $\\nu_0$"
      ],
      [
        "two wavelengths with two stopping potentials",
        "write Einstein's equation twice and subtract to get rid of $\\phi_0$"
      ],
      [
        "particle accelerated through $V$ volts",
        "$K = qV$, then $\\lambda = \\dfrac{h}{\\sqrt{2mqV}}$"
      ],
      [
        "a photon and an electron with the same wavelength",
        "the same momentum $h/\\lambda$, but very different energies"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"15\" y=\"130\" width=\"140\" height=\"34\" class=\"fn\"/><rect x=\"15\" y=\"130\" width=\"140\" height=\"34\" class=\"k1\"/><text x=\"85\" y=\"152\" text-anchor=\"middle\" class=\"tn\">metal keeps φ₀</text><path d=\"M30 18 L28 21.1 L27.1 23.7 L27.9 25.7 L30.4 27 L33.9 28 L37.4 28.9 L39.9 30.2 L40.6 32.2 L39.7 34.9 L37.7 37.9 L35.8 41 L34.9 43.6 L35.6 45.6 L38.1 47 L41.6 47.9 L45.1 48.8 L47.6 50.1 L48.4 52.1 L47.5 54.8 L45.5 57.8 L43.5 60.9 L42.6 63.6 L43.4 65.5 L45.9 66.9 L49.4 67.8 L52.9 68.7 L55.4 70.1 L56.1 72.1 L55.2 74.7 L53.2 77.8 L51.3 80.8 L50.4 83.5 L51.1 85.5 L53.6 86.8 L57.1 87.7 L60.6 88.7 L63.1 90 L63.9 92 L63 94.6 L61 97.7 L59 100.7 L58.1 103.4 L58.9 105.4 L61.4 106.7 L64.9 107.7 L68.4 108.6 L70.8 109.9 L71.6 111.9 L70.7 114.6 L68.7 117.6 L72 126\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"40\" text-anchor=\"start\" class=\"to\">photon hν</text><line x1=\"98\" y1=\"126\" x2=\"132\" y2=\"62\" class=\"k\" marker-end=\"url(#ar)\"/><circle cx=\"138\" cy=\"50\" r=\"9\" class=\"neg\"/><text x=\"138\" y=\"54.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"150\" y=\"54\" text-anchor=\"start\" class=\"tn\">e⁻</text><rect x=\"180\" y=\"40\" width=\"40\" height=\"130\" class=\"fo\"/><rect x=\"180\" y=\"40\" width=\"40\" height=\"130\" class=\"a\"/><text x=\"200\" y=\"110\" text-anchor=\"middle\" class=\"to\">hν</text><text x=\"227\" y=\"110\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"235\" y=\"100\" width=\"46\" height=\"70\" class=\"fn\"/><rect x=\"235\" y=\"100\" width=\"46\" height=\"70\" class=\"k1\"/><rect x=\"235\" y=\"40\" width=\"46\" height=\"60\" class=\"fg\"/><rect x=\"235\" y=\"40\" width=\"46\" height=\"60\" class=\"g\"/><text x=\"258\" y=\"139\" text-anchor=\"middle\" class=\"tn\">φ₀</text><text x=\"258\" y=\"74\" text-anchor=\"middle\" class=\"tg\">Kₘₐₓ</text><text x=\"230\" y=\"190\" text-anchor=\"middle\" class=\"tn\">hν = φ₀ + Kₘₐₓ</text></svg>",
    "cap": "One photon brings hν: the metal keeps φ₀, the electron carries away the rest"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why could the wave theory of light not explain the threshold frequency, that is, why red light cannot free electrons from some metals however bright it is?",
      "hint": "In the wave picture, the energy of light is spread evenly over the wavefront and depends on its intensity. What should happen to an electron if you make the light brighter, or simply wait long enough?",
      "answer": "In the wave picture, energy arrives continuously and depends on intensity, not on frequency. So bright enough light of any frequency, or dim light shone for long enough, should give an electron the energy to escape: there should be no threshold. Experiments show that below $\\nu_0$ no electron comes out at all. The photon picture explains it: energy comes in packets of $h\\nu$, one packet goes to one electron, and if $h\\nu \\lt \\phi_0$ no single packet is enough, however many arrive.",
      "fig": "<svg viewBox=\"0 0 300 165\"><path d=\"M30 25 L28.1 27 L27 28.9 L27.4 30.3 L29.1 31.5 L31.8 32.4 L34.4 33.4 L36.2 34.5 L36.6 36 L35.5 37.8 L33.6 39.9 L31.7 41.9 L30.6 43.7 L31 45.2 L32.7 46.3 L35.4 47.3 L38 48.2 L39.8 49.4 L40.1 50.8 L39.1 52.7 L37.2 54.7 L35.2 56.7 L34.2 58.6 L34.5 60 L36.3 61.2 L38.9 62.1 L41.6 63.1 L43.4 64.2 L43.7 65.7 L42.7 67.5 L40.7 69.6 L38.8 71.6 L37.8 73.4 L38.1 74.9 L39.9 76 L42.5 77 L45.2 77.9 L46.9 79.1 L47.3 80.5 L46.2 82.4 L44.3 84.4 L42.4 86.4 L41.3 88.3 L41.7 89.7 L43.5 90.9 L46.1 91.8 L48.7 92.8 L50.5 93.9 L50.9 95.4 L49.8 97.2 L47.9 99.3 L50 108\" class=\"r\"/><path d=\"M55 25 L53.1 27 L52 28.9 L52.4 30.3 L54.1 31.5 L56.8 32.4 L59.4 33.4 L61.2 34.5 L61.6 36 L60.5 37.8 L58.6 39.9 L56.7 41.9 L55.6 43.7 L56 45.2 L57.7 46.3 L60.4 47.3 L63 48.2 L64.8 49.4 L65.1 50.8 L64.1 52.7 L62.2 54.7 L60.2 56.7 L59.2 58.6 L59.5 60 L61.3 61.2 L63.9 62.1 L66.6 63.1 L68.4 64.2 L68.7 65.7 L67.7 67.5 L65.7 69.6 L63.8 71.6 L62.8 73.4 L63.1 74.9 L64.9 76 L67.5 77 L70.2 77.9 L71.9 79.1 L72.3 80.5 L71.2 82.4 L69.3 84.4 L67.4 86.4 L66.3 88.3 L66.7 89.7 L68.5 90.9 L71.1 91.8 L73.7 92.8 L75.5 93.9 L75.9 95.4 L74.8 97.2 L72.9 99.3 L75 108\" class=\"r\"/><path d=\"M80 25 L78.1 27 L77 28.9 L77.4 30.3 L79.1 31.5 L81.8 32.4 L84.4 33.4 L86.2 34.5 L86.6 36 L85.5 37.8 L83.6 39.9 L81.7 41.9 L80.6 43.7 L81 45.2 L82.7 46.3 L85.4 47.3 L88 48.2 L89.8 49.4 L90.1 50.8 L89.1 52.7 L87.2 54.7 L85.2 56.7 L84.2 58.6 L84.5 60 L86.3 61.2 L88.9 62.1 L91.6 63.1 L93.4 64.2 L93.7 65.7 L92.7 67.5 L90.7 69.6 L88.8 71.6 L87.8 73.4 L88.1 74.9 L89.9 76 L92.5 77 L95.2 77.9 L96.9 79.1 L97.3 80.5 L96.2 82.4 L94.3 84.4 L92.4 86.4 L91.3 88.3 L91.7 89.7 L93.5 90.9 L96.1 91.8 L98.7 92.8 L100.5 93.9 L100.9 95.4 L99.8 97.2 L97.9 99.3 L100 108\" class=\"r\"/><path d=\"M105 25 L103.1 27 L102 28.9 L102.4 30.3 L104.1 31.5 L106.8 32.4 L109.4 33.4 L111.2 34.5 L111.6 36 L110.5 37.8 L108.6 39.9 L106.7 41.9 L105.6 43.7 L106 45.2 L107.7 46.3 L110.4 47.3 L113 48.2 L114.8 49.4 L115.1 50.8 L114.1 52.7 L112.2 54.7 L110.2 56.7 L109.2 58.6 L109.5 60 L111.3 61.2 L113.9 62.1 L116.6 63.1 L118.4 64.2 L118.7 65.7 L117.7 67.5 L115.7 69.6 L113.8 71.6 L112.8 73.4 L113.1 74.9 L114.9 76 L117.5 77 L120.2 77.9 L121.9 79.1 L122.3 80.5 L121.2 82.4 L119.3 84.4 L117.4 86.4 L116.3 88.3 L116.7 89.7 L118.5 90.9 L121.1 91.8 L123.7 92.8 L125.5 93.9 L125.9 95.4 L124.8 97.2 L122.9 99.3 L125 108\" class=\"r\"/><text x=\"78\" y=\"16\" text-anchor=\"middle\" class=\"tr\">bright red light</text><rect x=\"20\" y=\"112\" width=\"120\" height=\"22\" class=\"fn\"/><rect x=\"20\" y=\"112\" width=\"120\" height=\"22\" class=\"k1\"/><text x=\"80\" y=\"127\" text-anchor=\"middle\" class=\"ts\">metal</text><text x=\"80\" y=\"150\" text-anchor=\"middle\" class=\"t\">no electrons</text><path d=\"M205 25 L203.4 26.2 L202.5 27.2 L202.7 28 L203.9 28.7 L205.8 29.1 L207.7 29.6 L209 30.2 L209.1 31 L208.2 32.1 L206.7 33.2 L205.1 34.4 L204.2 35.5 L204.4 36.3 L205.6 36.9 L207.5 37.4 L209.4 37.8 L210.7 38.4 L210.8 39.3 L209.9 40.3 L208.4 41.5 L206.8 42.7 L205.9 43.7 L206.1 44.5 L207.3 45.1 L209.2 45.6 L211.1 46.1 L212.4 46.7 L212.5 47.5 L211.6 48.5 L210.1 49.7 L208.5 50.9 L207.6 51.9 L207.8 52.8 L209 53.4 L210.9 53.8 L212.8 54.3 L214 54.9 L214.2 55.7 L213.3 56.8 L211.8 58 L210.2 59.1 L209.3 60.2 L209.5 61 L210.7 61.6 L212.6 62.1 L214.5 62.6 L215.7 63.2 L215.9 64 L215 65 L213.4 66.2 L211.9 67.4 L211 68.4 L211.2 69.3 L212.4 69.9 L214.3 70.3 L216.2 70.8 L217.4 71.4 L217.6 72.2 L216.7 73.3 L215.1 74.5 L213.6 75.6 L212.7 76.7 L212.8 77.5 L214.1 78.1 L216 78.6 L217.9 79 L219.1 79.7 L219.3 80.5 L218.4 81.5 L216.8 82.7 L215.3 83.9 L214.4 84.9 L214.5 85.7 L215.8 86.3 L217.7 86.8 L219.6 87.3 L220.8 87.9 L221 88.7 L220.1 89.8 L218.5 90.9 L216.9 92.1 L216 93.2 L216.2 94 L217.5 94.6 L219.3 95.1 L221.2 95.5 L222.5 96.1 L222.7 97 L221.8 98 L220.2 99.2 L222 108\" class=\"k1\"/><text x=\"222\" y=\"16\" text-anchor=\"middle\" class=\"tn\">dim violet light</text><rect x=\"165\" y=\"112\" width=\"120\" height=\"22\" class=\"fn\"/><rect x=\"165\" y=\"112\" width=\"120\" height=\"22\" class=\"k1\"/><text x=\"225\" y=\"127\" text-anchor=\"middle\" class=\"ts\">same metal</text><line x1=\"240\" y1=\"108\" x2=\"262\" y2=\"62\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"266\" cy=\"54\" r=\"7\" class=\"neg\"/><text x=\"266\" y=\"58.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"225\" y=\"150\" text-anchor=\"middle\" class=\"t\">electrons come out</text></svg>",
      "cap": "What the experiment shows: brightness does not rescue red light"
    },
    {
      "type": "predict",
      "q": "Light of a fixed frequency above the threshold falls on a photocell. Its intensity is doubled. Predict what happens to (a) the saturation current, (b) the stopping potential, and (c) the maximum kinetic energy of the photoelectrons.",
      "hint": "Doubling the intensity at the same frequency changes one thing about the photons and leaves another unchanged. Which property of the photons decides each of (a), (b) and (c)?",
      "answer": "(a) The saturation current doubles, because twice as many photons arrive each second and so twice as many electrons are freed. (b) The stopping potential stays the same, and (c) so does $K_{max}$, because each photon still has the same energy $h\\nu$ and the work function has not changed: $K_{max} = h\\nu - \\phi_0 = eV_0$.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"55\" y=\"22\" width=\"190\" height=\"92\" rx=\"40\" class=\"fs\"/><rect x=\"55\" y=\"22\" width=\"190\" height=\"92\" rx=\"40\" class=\"k1\"/><rect x=\"82\" y=\"38\" width=\"10\" height=\"62\" class=\"ink\"/><rect x=\"208\" y=\"38\" width=\"10\" height=\"62\" class=\"ink\"/><text x=\"87\" y=\"30\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"213\" y=\"30\" text-anchor=\"middle\" class=\"tn\">A</text><path d=\"M150 4 L147.3 3.3 L145.2 3.3 L144 4.3 L143.9 6.5 L144.3 9.2 L144.8 12 L144.6 14.1 L143.5 15.2 L141.4 15.2 L138.7 14.5 L135.9 13.8 L133.8 13.8 L132.7 14.8 L132.5 16.9 L133 19.7 L133.4 22.5 L133.3 24.6 L132.2 25.6 L130 25.6 L127.3 24.9 L124.6 24.3 L122.5 24.2 L121.3 25.3 L121.2 27.4 L121.6 30.2 L122.1 33 L121.9 35.1 L120.8 36.1 L118.7 36.1 L116 35.4 L113.2 34.7 L111.1 34.7 L110 35.8 L109.8 37.9 L110.3 40.7 L110.7 43.4 L110.6 45.5 L109.5 46.6 L107.3 46.6 L104.6 45.9 L98 52\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M168 18 L164.9 17.5 L162.4 17.7 L160.8 19 L160.2 21.4 L160.1 24.5 L160 27.6 L159.4 30.1 L157.8 31.4 L155.3 31.6 L152.2 31.1 L149.2 30.6 L146.7 30.7 L145.1 32.1 L144.4 34.5 L144.3 37.6 L144.3 40.7 L143.6 43.1 L142 44.4 L139.5 44.6 L136.5 44.1 L133.4 43.6 L130.9 43.8 L129.3 45.1 L128.7 47.5 L128.6 50.7 L128.5 53.8 L127.9 56.2 L126.3 57.5 L123.8 57.7 L120.7 57.2 L117.6 56.7 L115.1 56.9 L113.5 58.2 L112.9 60.6 L112.8 63.7 L112.7 66.8 L112.1 69.3 L110.5 70.6 L108 70.8 L104.9 70.3 L98 76\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"100\" y1=\"88\" x2=\"200\" y2=\"88\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">electrons</text><path d=\"M87 100 V145 H132 M158 145 H186 M196 145 H213 V100\" class=\"k1\"/><circle cx=\"145\" cy=\"145\" r=\"13\" class=\"fw\"/><circle cx=\"145\" cy=\"145\" r=\"13\" class=\"k1\"/><text x=\"145\" y=\"149\" text-anchor=\"middle\" class=\"ts\">μA</text><line x1=\"188\" y1=\"137\" x2=\"188\" y2=\"153\" class=\"k1\"/><line x1=\"194\" y1=\"132\" x2=\"194\" y2=\"158\" class=\"k w3\"/><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"to\">Now: intensity × 2, same frequency</text></svg>",
      "cap": "Light on the emitter C; electrons cross to the collector A"
    },
    {
      "type": "whatif",
      "q": "The frequency of the light on a photocell is increased, while its intensity (energy arriving per second per unit area) is kept the same. What happens to the stopping potential and to the saturation current?",
      "hint": "If each photon now carries more energy but the total energy per second is unchanged, what must happen to the number of photons arriving per second?",
      "answer": "The stopping potential rises, because each photon now has more energy, so $K_{max} = h\\nu - \\phi_0$ is larger. For the saturation current, the NCERT experiment at the same intensity and different frequencies shows the same saturation current, and that is the answer a board examiner expects: saturation current is set by intensity, not by frequency. A deeper look (JEE): if intensity strictly means energy per second per unit area, the same energy is now carried by fewer, more energetic photons, so fewer electrons are freed each second and the saturation current would fall in proportion to $1/\\nu$ (assuming each photon has the same chance of freeing an electron). This is why \"intensity\" in this chapter is best thought of as photons per second."
    },
    {
      "type": "flaw",
      "q": "A student says: \"$K_{max} = h\\nu - \\phi_0$, so if I double the frequency, the stopping potential doubles.\" Test this with $\\phi_0 = 2$ eV and a photon energy of 3 eV, and find the flaw.",
      "hint": "Work out $V_0$ for a photon energy of 3 eV and then for 6 eV. Is $V_0$ proportional to $\\nu$, or is something subtracted first?",
      "answer": "With 3 eV photons, $eV_0 = 3 - 2 = 1$ eV, so $V_0 = 1$ V. Doubling the frequency gives 6 eV photons, so $eV_0 = 6 - 2 = 4$ eV and $V_0 = 4$ V: four times, not twice. The flaw is treating $V_0$ as proportional to $\\nu$. The graph of $V_0$ against $\\nu$ is a straight line that starts at $\\nu_0$, not at the origin, because the work function is subtracted first.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"50\" y=\"116\" width=\"40\" height=\"44\" class=\"fn\"/><rect x=\"50\" y=\"116\" width=\"40\" height=\"44\" class=\"k1\"/><rect x=\"50\" y=\"94\" width=\"40\" height=\"22\" class=\"fg\"/><rect x=\"50\" y=\"94\" width=\"40\" height=\"22\" class=\"g\"/><text x=\"70\" y=\"142\" text-anchor=\"middle\" class=\"tn\">2 eV</text><text x=\"70\" y=\"109\" text-anchor=\"middle\" class=\"tg\">1 eV</text><text x=\"70\" y=\"86\" text-anchor=\"middle\" class=\"tn\">3 eV photon</text><rect x=\"170\" y=\"116\" width=\"40\" height=\"44\" class=\"fn\"/><rect x=\"170\" y=\"116\" width=\"40\" height=\"44\" class=\"k1\"/><rect x=\"170\" y=\"28\" width=\"40\" height=\"88\" class=\"fo\"/><rect x=\"170\" y=\"28\" width=\"40\" height=\"88\" class=\"a\"/><text x=\"190\" y=\"142\" text-anchor=\"middle\" class=\"tn\">2 eV</text><text x=\"190\" y=\"76\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"190\" y=\"20\" text-anchor=\"middle\" class=\"tn\">6 eV photon</text><line x1=\"30\" y1=\"160\" x2=\"270\" y2=\"160\" class=\"k1\"/><text x=\"218\" y=\"142\" text-anchor=\"start\" class=\"ts\">φ₀ (metal)</text><text x=\"218\" y=\"76\" text-anchor=\"start\" class=\"ts\">K (electron)</text></svg>",
      "cap": "Each bar is one photon: φ₀ is taken first"
    },
    {
      "type": "compare",
      "q": "An electron and a proton are each accelerated from rest through the same potential difference $V$. Compare their kinetic energies, momenta and de Broglie wavelengths.",
      "hint": "Both have charge of size $e$. What does that tell you about the energy each gains? Then use $p = \\sqrt{2mK}$: which particle has the larger mass?",
      "answer": "Same kinetic energy: each gains $K = eV$, since their charges have the same size. Different momentum: $p = \\sqrt{2mK}$, so the far heavier proton has the larger momentum. So the proton has the shorter wavelength, since $\\lambda = h/p$. The ratio is $\\dfrac{\\lambda_e}{\\lambda_p} = \\sqrt{\\dfrac{m_p}{m_e}} \\approx 43$: the electron's wavelength is about 43 times longer.",
      "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"70\" class=\"k w3\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"70\" class=\"r w3\"/><text x=\"30\" y=\"22\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"tr\">+</text><circle cx=\"45\" cy=\"50\" r=\"6\" class=\"neg\"/><text x=\"45\" y=\"54.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"54\" y1=\"50\" x2=\"138\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"90\" y=\"66\" text-anchor=\"middle\" class=\"tn\">V</text><text x=\"165\" y=\"54\" text-anchor=\"start\" class=\"ts\">electron, mass mₑ</text><line x1=\"30\" y1=\"100\" x2=\"30\" y2=\"140\" class=\"r w3\"/><line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"140\" class=\"k w3\"/><text x=\"30\" y=\"92\" text-anchor=\"middle\" class=\"tr\">+</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"tn\">−</text><circle cx=\"48\" cy=\"120\" r=\"12\" class=\"pos\"/><text x=\"48\" y=\"124.5\" text-anchor=\"middle\" class=\"tw\">+</text><line x1=\"62\" y1=\"120\" x2=\"138\" y2=\"120\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"100\" y=\"136\" text-anchor=\"middle\" class=\"tn\">V</text><text x=\"165\" y=\"124\" text-anchor=\"start\" class=\"ts\">proton, 1836 mₑ</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"ts\">Both start from rest</text></svg>",
      "cap": "Same voltage, same size of charge, very different masses"
    },
    {
      "type": "real",
      "q": "A light sensor for an automatic door must respond to ordinary visible light. Why would a caesium-coated cathode ($\\phi_0 = 2.14$ eV) work, while a copper one ($\\phi_0 = 4.65$ eV) would not?",
      "hint": "Find the longest wavelength that can free an electron from each metal, using $E\\,(\\text{eV}) = 1240/\\lambda\\,(\\text{nm})$. Where does visible light lie, roughly 400 to 700 nm?",
      "answer": "The threshold wavelength is $\\lambda_0 = 1240/\\phi_0$ nm. For caesium it is about $1240/2.14 \\approx 580$ nm, so violet, blue, green and yellow light can all free electrons. For copper it is about $1240/4.65 \\approx 267$ nm, which is ultraviolet, so no visible light works. A sensor for visible light needs a metal with a small work function, such as an alkali metal.",
      "fig": "<svg viewBox=\"0 0 300 125\"><text x=\"20\" y=\"18\" text-anchor=\"start\" class=\"tn\">Cs: φ₀ = 2.14 eV</text><text x=\"280\" y=\"18\" text-anchor=\"end\" class=\"tn\">Cu: φ₀ = 4.65 eV</text><rect x=\"114.5\" y=\"45\" width=\"141.8\" height=\"28\" class=\"fo\"/><rect x=\"114.5\" y=\"45\" width=\"141.8\" height=\"28\" class=\"a\"/><text x=\"185\" y=\"63\" text-anchor=\"middle\" class=\"to\">visible</text><text x=\"67\" y=\"63\" text-anchor=\"middle\" class=\"ts\">ultraviolet</text><text x=\"270\" y=\"63\" text-anchor=\"middle\" class=\"ts\">IR</text><line x1=\"20\" y1=\"90\" x2=\"290\" y2=\"90\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"86\" x2=\"20\" y2=\"94\" class=\"k1\"/><text x=\"20\" y=\"108\" text-anchor=\"middle\" class=\"ts\">200</text><line x1=\"67.3\" y1=\"86\" x2=\"67.3\" y2=\"94\" class=\"k1\"/><text x=\"67.3\" y=\"108\" text-anchor=\"middle\" class=\"ts\">300</text><line x1=\"114.5\" y1=\"86\" x2=\"114.5\" y2=\"94\" class=\"k1\"/><text x=\"114.5\" y=\"108\" text-anchor=\"middle\" class=\"ts\">400</text><line x1=\"161.8\" y1=\"86\" x2=\"161.8\" y2=\"94\" class=\"k1\"/><text x=\"161.8\" y=\"108\" text-anchor=\"middle\" class=\"ts\">500</text><line x1=\"209.1\" y1=\"86\" x2=\"209.1\" y2=\"94\" class=\"k1\"/><text x=\"209.1\" y=\"108\" text-anchor=\"middle\" class=\"ts\">600</text><line x1=\"256.4\" y1=\"86\" x2=\"256.4\" y2=\"94\" class=\"k1\"/><text x=\"256.4\" y=\"108\" text-anchor=\"middle\" class=\"ts\">700</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"ts\">wavelength (nm)</text></svg>",
      "cap": "Visible light runs from about 400 nm to 700 nm"
    },
    {
      "type": "why",
      "q": "A cricket ball and an electron both have de Broglie wavelengths. Why do we see wave effects for electrons but never for a cricket ball?",
      "hint": "Estimate $\\lambda = h/(mv)$ for a ball of 0.15 kg moving at 30 m/s, and for an electron accelerated through 100 V. Then ask: what size must an obstacle be for a wave to show diffraction?",
      "answer": "For the ball, $\\lambda = \\dfrac{6.63 \\times 10^{-34}}{0.15 \\times 30} \\approx 1.5 \\times 10^{-34}$ m, far smaller than an atomic nucleus, so nothing can diffract it and no wave effect can ever be noticed. A 100 V electron has $\\lambda \\approx 0.12$ nm, about the spacing of atoms in a crystal, so a crystal diffracts electrons and their wave nature shows. Wave effects show only when the wavelength is comparable to the obstacles.",
      "fig": "<svg viewBox=\"0 0 300 150\"><circle cx=\"62\" cy=\"62\" r=\"24\" class=\"fo\"/><circle cx=\"62\" cy=\"62\" r=\"24\" class=\"a\"/><path d=\"M50 41 Q58 62 50 83 M74 41 Q66 62 74 83\" class=\"a d\"/><line x1=\"92\" y1=\"62\" x2=\"132\" y2=\"62\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"112\" y=\"52\" text-anchor=\"middle\" class=\"tn\">30 m/s</text><text x=\"62\" y=\"106\" text-anchor=\"middle\" class=\"t\">cricket ball</text><text x=\"62\" y=\"122\" text-anchor=\"middle\" class=\"ts\">m = 0.15 kg</text><line x1=\"175\" y1=\"40\" x2=\"175\" y2=\"84\" class=\"k w3\"/><line x1=\"265\" y1=\"40\" x2=\"265\" y2=\"84\" class=\"r w3\"/><text x=\"175\" y=\"32\" text-anchor=\"middle\" class=\"tn\">−</text><text x=\"265\" y=\"32\" text-anchor=\"middle\" class=\"tr\">+</text><circle cx=\"188\" cy=\"62\" r=\"6\" class=\"neg\"/><text x=\"188\" y=\"66.5\" text-anchor=\"middle\" class=\"tw\">−</text><line x1=\"197\" y1=\"62\" x2=\"253\" y2=\"62\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"220\" y=\"78\" text-anchor=\"middle\" class=\"tn\">100 V</text><text x=\"220\" y=\"106\" text-anchor=\"middle\" class=\"t\">electron</text><text x=\"220\" y=\"122\" text-anchor=\"middle\" class=\"ts\">from rest</text><text x=\"150\" y=\"145\" text-anchor=\"middle\" class=\"tn\">For each: λ = h/p = h/(mv)</text></svg>",
      "cap": "Two moving things, each with λ = h/p"
    },
    {
      "type": "predict",
      "q": "A photocell is held at exactly its stopping potential, so the current is zero. The light (same frequency) is now made ten times brighter. Predict whether a current flows.",
      "hint": "The stopping potential is set by the fastest electrons. Does making the light brighter make any electron faster?",
      "answer": "No current flows. A brighter light frees ten times as many electrons, but each photon still has the same energy, so the fastest electrons have the same $K_{max} = eV_0$. The collector voltage still turns back every one of them just before it arrives. The stopping potential depends on frequency, not on intensity.",
      "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"55\" y=\"40\" width=\"10\" height=\"80\" class=\"ink\"/><rect x=\"230\" y=\"40\" width=\"10\" height=\"80\" class=\"ink\"/><text x=\"60\" y=\"32\" text-anchor=\"middle\" class=\"tn\">C</text><text x=\"235\" y=\"32\" text-anchor=\"middle\" class=\"tn\">A</text><path d=\"M10 30 L9.3 32.5 L9.2 34.4 L10 35.3 L11.9 35.1 L14.4 34.2 L16.9 33.4 L18.8 33.2 L19.7 34 L19.6 35.9 L18.9 38.4 L18.1 41 L18 42.9 L18.9 43.7 L20.8 43.5 L23.3 42.7 L25.8 41.8 L27.7 41.6 L28.6 42.5 L28.5 44.3 L27.7 46.9 L27 49.4 L26.9 51.3 L27.8 52.2 L29.7 52 L32.2 51.1 L34.7 50.3 L36.6 50.1 L37.5 50.9 L37.3 52.8 L36.6 55.3 L35.9 57.9 L35.8 59.8 L36.6 60.6 L38.5 60.4 L41 59.6 L43.6 58.7 L45.4 58.5 L46.3 59.3 L46.2 61.2 L45.5 63.8 L52 70\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M8 74 L8 76.7 L8.5 78.7 L9.7 79.4 L11.6 78.9 L14 77.6 L16.4 76.3 L18.4 75.7 L19.6 76.4 L20.1 78.4 L20.1 81.1 L20.1 83.9 L20.6 85.8 L21.8 86.6 L23.7 86 L26.1 84.7 L28.5 83.4 L30.5 82.9 L31.7 83.6 L32.2 85.5 L32.2 88.3 L32.2 91 L32.6 93 L33.9 93.7 L35.8 93.2 L38.2 91.9 L40.6 90.5 L42.6 90 L43.8 90.7 L44.2 92.7 L44.3 95.4 L52 100\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"10\" y=\"16\" text-anchor=\"start\" class=\"to\">same ν</text><path d=\"M68 58 H204 L213 60 L217 66 L213 72 L204 74 H150\" class=\"k1\" marker-end=\"url(#ar)\"/><path d=\"M68 92 H174 L183 94 L187 100 L183 106 L174 108 H130\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"t\">A held at −V₀: current = 0</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"to\">Now the light is made 10 times brighter</text></svg>",
      "cap": "At V₀ even the fastest electrons turn back just short of A"
    }
  ],
  "worked": [
    {
      "title": "Two wavelengths, two stopping potentials",
      "level": "JEE Main",
      "q": "When light of wavelength $\\lambda$ falls on a metal, the stopping potential is $V_0$. When light of wavelength $2\\lambda$ falls on the same metal, the stopping potential is $V_0/4$. Find the threshold wavelength of the metal in terms of $\\lambda$.",
      "hard": "There are no numbers, and three unknowns seem to appear: $V_0$, $\\phi_0$ and $hc$. Students do not see which one to remove first.",
      "steps": [
        {
          "move": "Read",
          "think": "Same metal, so the same $\\phi_0$ both times. They want $\\lambda_0$, and $\\lambda_0 = hc/\\phi_0$. So I need $\\phi_0$ in terms of $hc/\\lambda$.",
          "write": "Find $\\phi_0$ as a multiple of $\\dfrac{hc}{\\lambda}$, then $\\lambda_0 = \\dfrac{hc}{\\phi_0}$."
        },
        {
          "move": "Recall",
          "think": "Einstein's equation in stopping potential form, written once for each wavelength.",
          "write": "$\\dfrac{hc}{\\lambda} = \\phi_0 + eV_0$ ...(1), $\\dfrac{hc}{2\\lambda} = \\phi_0 + \\dfrac{eV_0}{4}$ ...(2)"
        },
        {
          "move": "Plan",
          "think": "Subtracting removes $\\phi_0$ and leaves a link between $eV_0$ and $hc/\\lambda$. Then I can put that back into (1).",
          "write": "(1) minus (2): $\\dfrac{hc}{2\\lambda} = \\dfrac{3eV_0}{4}$, so $eV_0 = \\dfrac{2}{3}\\cdot\\dfrac{hc}{\\lambda}$",
          "fig": "<svg viewBox=\"0 0 300 180\"><rect x=\"60\" y=\"120\" width=\"50\" height=\"30\" class=\"fn\"/><rect x=\"60\" y=\"120\" width=\"50\" height=\"30\" class=\"k1\"/><rect x=\"60\" y=\"60\" width=\"50\" height=\"60\" class=\"fo\"/><rect x=\"60\" y=\"60\" width=\"50\" height=\"60\" class=\"a\"/><text x=\"85\" y=\"140\" text-anchor=\"middle\" class=\"tn\">φ₀</text><text x=\"85\" y=\"94\" text-anchor=\"middle\" class=\"to\">eV₀</text><text x=\"85\" y=\"50\" text-anchor=\"middle\" class=\"tn\">hc/λ</text><rect x=\"170\" y=\"120\" width=\"50\" height=\"30\" class=\"fn\"/><rect x=\"170\" y=\"120\" width=\"50\" height=\"30\" class=\"k1\"/><rect x=\"170\" y=\"105\" width=\"50\" height=\"15\" class=\"fo\"/><rect x=\"170\" y=\"105\" width=\"50\" height=\"15\" class=\"a\"/><text x=\"195\" y=\"140\" text-anchor=\"middle\" class=\"tn\">φ₀</text><text x=\"226\" y=\"112\" text-anchor=\"start\" class=\"to\">eV₀/4</text><text x=\"195\" y=\"96\" text-anchor=\"middle\" class=\"tn\">hc/2λ</text><line x1=\"40\" y1=\"120\" x2=\"280\" y2=\"120\" class=\"m d\"/><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"150\" class=\"k1\"/><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"to\">Subtract: φ₀ cancels</text></svg>",
          "cap": "The φ₀ part is the same in both: subtracting removes it"
        },
        {
          "move": "Do",
          "think": "Back into (1) to get $\\phi_0$, then the threshold wavelength.",
          "write": "$\\phi_0 = \\dfrac{hc}{\\lambda} - \\dfrac{2}{3}\\cdot\\dfrac{hc}{\\lambda} = \\dfrac{hc}{3\\lambda}$, so $\\lambda_0 = \\dfrac{hc}{\\phi_0} = 3\\lambda$"
        },
        {
          "move": "Check",
          "think": "Put the result into (2): the left side should equal the right side. Also, the longer wavelength $2\\lambda$ is still below the threshold $3\\lambda$, so emission really does happen in both cases, as the question says.",
          "write": "Left: $\\dfrac{hc}{2\\lambda}$. Right: $\\dfrac{hc}{3\\lambda} + \\dfrac{1}{4}\\cdot\\dfrac{2hc}{3\\lambda} = \\dfrac{hc}{3\\lambda} + \\dfrac{hc}{6\\lambda} = \\dfrac{hc}{2\\lambda}$ ✓",
          "fig": "<svg viewBox=\"0 0 300 115\"><rect x=\"30\" y=\"40\" width=\"180\" height=\"26\" class=\"fg\"/><text x=\"120\" y=\"32\" text-anchor=\"middle\" class=\"tg\">electrons emitted</text><text x=\"250\" y=\"32\" text-anchor=\"middle\" class=\"tr\">none</text><line x1=\"30\" y1=\"66\" x2=\"290\" y2=\"66\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"210\" y1=\"34\" x2=\"210\" y2=\"74\" class=\"r w3\"/><circle cx=\"90\" cy=\"66\" r=\"5\" class=\"dot\"/><circle cx=\"150\" cy=\"66\" r=\"5\" class=\"dot\"/><text x=\"90\" y=\"88\" text-anchor=\"middle\" class=\"to\">λ</text><text x=\"150\" y=\"88\" text-anchor=\"middle\" class=\"to\">2λ</text><text x=\"210\" y=\"88\" text-anchor=\"middle\" class=\"tr\">λ₀ = 3λ</text><text x=\"30\" y=\"88\" text-anchor=\"middle\" class=\"ts\">0</text><text x=\"276\" y=\"88\" text-anchor=\"middle\" class=\"ts\">λ</text></svg>",
          "cap": "Both wavelengths are shorter than λ₀ = 3λ"
        }
      ],
      "answer": "The threshold wavelength is $\\lambda_0 = 3\\lambda$ (the work function is $\\phi_0 = \\dfrac{hc}{3\\lambda}$).",
      "carry": "With two sets of data for the same metal, write Einstein's equation twice and subtract: the work function disappears.",
      "fig": "<svg viewBox=\"0 0 300 135\"><path d=\"M15 40 L16.7 42.9 L18.4 44.8 L20.1 44.8 L21.7 42.9 L23.4 40 L25.1 37.1 L26.8 35.2 L28.5 35.2 L30.2 37.1 L31.8 40 L33.5 42.9 L35.2 44.8 L36.9 44.8 L38.6 42.9 L40.3 40 L41.9 37.1 L43.6 35.2 L45.3 35.2 L47 37.1 L48.7 40 L50.4 42.9 L52 44.8 L53.7 44.8 L55.4 42.9 L57.1 40 L58.8 37.1 L60.5 35.2 L62.1 35.2 L63.8 37.1 L65.5 40 L67.2 42.9 L68.9 44.8 L70.6 44.8 L72.2 42.9 L73.9 40 L75.6 37.1 L77.3 35.2 L79 35.2 L80.7 37.1 L82.3 40 L84 42.9 L85.7 44.8 L87.4 44.8 L89.1 42.9 L90.8 40 L92.4 37.1 L94.1 35.2 L95.8 35.2 L97.5 37.1 L99.2 40 L100.9 42.9 L102.5 44.8 L104.2 44.8 L105.9 42.9 L107.6 40 L109.3 37.1 L111 35.2 L112.6 35.2 L114.3 37.1 L116 40 L125 40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"24\" text-anchor=\"middle\" class=\"to\">λ</text><path d=\"M15 95 L18.4 97.9 L21.7 99.8 L25.1 99.8 L28.5 97.9 L31.8 95 L35.2 92.1 L38.6 90.2 L41.9 90.2 L45.3 92.1 L48.7 95 L52 97.9 L55.4 99.8 L58.8 99.8 L62.1 97.9 L65.5 95 L68.9 92.1 L72.2 90.2 L75.6 90.2 L79 92.1 L82.3 95 L85.7 97.9 L89.1 99.8 L92.4 99.8 L95.8 97.9 L99.2 95 L102.5 92.1 L105.9 90.2 L109.3 90.2 L112.6 92.1 L116 95 L125 95\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"70\" y=\"79\" text-anchor=\"middle\" class=\"to\">2λ</text><rect x=\"128\" y=\"15\" width=\"30\" height=\"100\" class=\"fn\"/><rect x=\"128\" y=\"15\" width=\"30\" height=\"100\" class=\"k1\"/><text x=\"143\" y=\"130\" text-anchor=\"middle\" class=\"ts\">same metal</text><line x1=\"162\" y1=\"40\" x2=\"222\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"230\" y=\"44\" text-anchor=\"start\" class=\"tn\">V₀</text><line x1=\"162\" y1=\"95\" x2=\"177\" y2=\"95\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"185\" y=\"99\" text-anchor=\"start\" class=\"tn\">V₀/4</text></svg>",
      "cap": "Same metal, two wavelengths, two stopping potentials"
    },
    {
      "title": "From one photon to the shortest electron wavelength",
      "level": "Board 3 marks",
      "q": "Light of wavelength 310 nm falls on a metal surface of work function 2.0 eV. Find (a) the energy of each photon in eV, (b) the stopping potential, and (c) the minimum de Broglie wavelength of the emitted photoelectrons. Use $h = 6.63 \\times 10^{-34}$ J s, $c = 3 \\times 10^8$ m/s, $e = 1.6 \\times 10^{-19}$ C and $m_e = 9.1 \\times 10^{-31}$ kg.",
      "hard": "It joins the two halves of the chapter, photons and matter waves, and it switches between eV and joule. \"Minimum wavelength\" also trips students who forget that the electrons have a spread of speeds.",
      "steps": [
        {
          "move": "Read",
          "think": "Photon energy, then the energy budget, then a de Broglie wavelength. Minimum wavelength means maximum momentum, so I need the fastest electrons, the ones with $K_{max}$.",
          "write": "$\\lambda = 310$ nm, $\\phi_0 = 2.0$ eV; minimum $\\lambda_{dB}$ goes with $K_{max}$."
        },
        {
          "move": "Do",
          "think": "Photon energy in joule first with the given constants, then divide by $e$ to get eV.",
          "write": "$E = \\dfrac{hc}{\\lambda} = \\dfrac{6.63 \\times 10^{-34} \\times 3 \\times 10^{8}}{310 \\times 10^{-9}} = 6.42 \\times 10^{-19}$ J $= 4.01$ eV"
        },
        {
          "move": "Do",
          "think": "$h\\nu$ is bigger than $\\phi_0$, so electrons do come out. The leftover is $K_{max}$, and $V_0$ in volts equals $K_{max}$ in eV.",
          "write": "$K_{max} = 4.01 - 2.0 = 2.01$ eV, so $V_0 \\approx 2.0$ V",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"30\" y=\"20\" width=\"200.5\" height=\"26\" class=\"fo\"/><rect x=\"30\" y=\"20\" width=\"200.5\" height=\"26\" class=\"a\"/><text x=\"130\" y=\"38\" text-anchor=\"middle\" class=\"to\">photon: 4.01 eV</text><rect x=\"30\" y=\"62\" width=\"100\" height=\"26\" class=\"fn\"/><rect x=\"30\" y=\"62\" width=\"100\" height=\"26\" class=\"k1\"/><rect x=\"130\" y=\"62\" width=\"100.5\" height=\"26\" class=\"fg\"/><rect x=\"130\" y=\"62\" width=\"100.5\" height=\"26\" class=\"g\"/><text x=\"80\" y=\"80\" text-anchor=\"middle\" class=\"tn\">φ₀ = 2.0</text><text x=\"180\" y=\"80\" text-anchor=\"middle\" class=\"tg\">Kₘₐₓ = 2.01</text><text x=\"242\" y=\"80\" text-anchor=\"start\" class=\"ts\">eV</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"tn\">So V₀ ≈ 2.0 V</text></svg>",
          "cap": "The photon energy splits into φ₀ and Kₘₐₓ"
        },
        {
          "move": "Do",
          "think": "For the wavelength I need momentum in SI units, so convert $K_{max}$ to joule. Then $p = \\sqrt{2mK}$.",
          "write": "$K = 2.01 \\times 1.6 \\times 10^{-19} = 3.22 \\times 10^{-19}$ J, $p = \\sqrt{2 \\times 9.1 \\times 10^{-31} \\times 3.22 \\times 10^{-19}} = 7.65 \\times 10^{-25}$ kg m/s"
        },
        {
          "move": "Do",
          "think": "de Broglie: $\\lambda = h/p$.",
          "write": "$\\lambda_{min} = \\dfrac{6.63 \\times 10^{-34}}{7.65 \\times 10^{-25}} = 8.67 \\times 10^{-10}$ m $\\approx 0.87$ nm",
          "fig": "<svg viewBox=\"0 0 300 130\"><rect x=\"8\" y=\"8\" width=\"120\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"68\" y=\"35\" text-anchor=\"middle\" class=\"tn\">K = 2.01 eV</text><line x1=\"132\" y1=\"31\" x2=\"160\" y2=\"31\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"164\" y=\"8\" width=\"128\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"228\" y=\"35\" text-anchor=\"middle\" class=\"tn\">3.22 × 10⁻¹⁹ J</text><line x1=\"228\" y1=\"58\" x2=\"228\" y2=\"74\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"164\" y=\"78\" width=\"128\" height=\"46\" rx=\"8\" class=\"fn\"/><text x=\"228\" y=\"105\" text-anchor=\"middle\" class=\"tn\">p = 7.65 × 10⁻²⁵</text><line x1=\"160\" y1=\"101\" x2=\"132\" y2=\"101\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"8\" y=\"78\" width=\"120\" height=\"46\" rx=\"8\" class=\"fg\"/><text x=\"68\" y=\"105\" text-anchor=\"middle\" class=\"tg\">λ = 0.87 nm</text><text x=\"146\" y=\"94\" text-anchor=\"middle\" class=\"ts\">h/p</text><text x=\"236\" y=\"70\" text-anchor=\"start\" class=\"ts\">√(2mK)</text></svg>",
          "cap": "eV to joule, joule to momentum, momentum to wavelength"
        },
        {
          "move": "Check",
          "think": "Shortcut for an electron of energy $K$ in eV: $1.227/\\sqrt{K}$ nm. Also, 310 nm is ultraviolet, so about 4 eV per photon is right.",
          "write": "$\\dfrac{1.227}{\\sqrt{2.01}} = 0.865$ nm ✓"
        }
      ],
      "answer": "(a) Each photon carries about 4.0 eV ($6.42 \\times 10^{-19}$ J). (b) $K_{max} \\approx 2.0$ eV, so the stopping potential is about 2.0 V. (c) The fastest electrons have the shortest de Broglie wavelength, about $8.7 \\times 10^{-10}$ m (0.87 nm).",
      "carry": "Do the energy budget in eV, and change to joule only at the step that needs SI units, such as finding a momentum or a speed.",
      "fig": "<svg viewBox=\"0 0 300 130\"><path d=\"M15 20 L14.2 22.7 L14 24.8 L15 26 L17.1 26.2 L19.9 25.9 L22.7 25.6 L24.8 25.8 L25.8 27 L25.7 29.1 L24.8 31.8 L24 34.5 L23.9 36.6 L24.9 37.8 L27 38 L29.8 37.7 L32.6 37.4 L34.7 37.7 L35.6 38.8 L35.5 40.9 L34.7 43.6 L33.9 46.3 L33.7 48.4 L34.7 49.6 L36.8 49.9 L39.6 49.5 L42.4 49.2 L44.5 49.5 L45.5 50.7 L45.4 52.8 L44.5 55.5 L43.7 58.1 L43.6 60.3 L44.6 61.4 L46.7 61.7 L49.5 61.4 L52.3 61 L54.4 61.3 L55.3 62.5 L55.2 64.6 L54.4 67.3 L53.6 70 L53.4 72.1 L54.4 73.2 L56.5 73.5 L59.3 73.2 L62.1 72.9 L64.2 73.1 L65.2 74.3 L65.1 76.4 L64.2 79.1 L70 86\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"52\" y=\"34\" text-anchor=\"start\" class=\"to\">310 nm</text><rect x=\"10\" y=\"90\" width=\"150\" height=\"26\" class=\"fn\"/><rect x=\"10\" y=\"90\" width=\"150\" height=\"26\" class=\"k1\"/><text x=\"85\" y=\"107\" text-anchor=\"middle\" class=\"tn\">φ₀ = 2.0 eV</text><line x1=\"110\" y1=\"88\" x2=\"168\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><circle cx=\"176\" cy=\"34\" r=\"8\" class=\"neg\"/><text x=\"176\" y=\"38.5\" text-anchor=\"middle\" class=\"tw\">−</text><text x=\"190\" y=\"30\" text-anchor=\"start\" class=\"ts\">fastest electron</text><text x=\"190\" y=\"48\" text-anchor=\"start\" class=\"to\">smallest λ = ?</text></svg>",
      "cap": "A 310 nm photon on a metal with φ₀ = 2.0 eV"
    },
    {
      "title": "Reading the stopping potential graph",
      "level": "Board 3 marks · JEE Main",
      "q": "Starting from Einstein's photoelectric equation, show that the graph of stopping potential $V_0$ against frequency $\\nu$ is a straight line, and say what its slope and intercept give. For one metal, the line meets the $\\nu$ axis at $5.0 \\times 10^{14}$ Hz and passes through the point ($1.0 \\times 10^{15}$ Hz, 2.07 V). Find Planck's constant and the work function. Take $e = 1.6 \\times 10^{-19}$ C.",
      "hard": "It is half derivation and half data. Students know the equation but do not see that rearranging it already tells them what the slope and intercept mean.",
      "steps": [
        {
          "move": "Recall",
          "think": "Einstein's equation with the stopping potential in it.",
          "write": "$eV_0 = h\\nu - \\phi_0$"
        },
        {
          "move": "Reason",
          "think": "Divide by $e$ and compare with $y = mx + c$. $V_0$ is $y$, $\\nu$ is $x$. The slope $h/e$ has no metal in it, so all metals give parallel lines.",
          "write": "$V_0 = \\left(\\dfrac{h}{e}\\right)\\nu - \\dfrac{\\phi_0}{e}$: slope $\\dfrac{h}{e}$; $V_0 = 0$ at $\\nu_0 = \\dfrac{\\phi_0}{h}$",
          "fig": "<svg viewBox=\"0 0 300 185\"><line x1=\"40\" y1=\"100\" x2=\"288\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"175\" x2=\"40\" y2=\"10\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"282\" y=\"118\" text-anchor=\"middle\" class=\"tn\">ν</text><text x=\"46\" y=\"14\" text-anchor=\"start\" class=\"tn\">V₀</text><line x1=\"40\" y1=\"160\" x2=\"140\" y2=\"100\" class=\"m d\"/><line x1=\"140\" y1=\"100\" x2=\"255\" y2=\"31\" class=\"k\"/><circle cx=\"140\" cy=\"100\" r=\"5\" class=\"dot\"/><circle cx=\"40\" cy=\"160\" r=\"4\" class=\"dot\"/><text x=\"140\" y=\"118\" text-anchor=\"middle\" class=\"to\">ν₀</text><text x=\"48\" y=\"176\" text-anchor=\"start\" class=\"to\">−φ₀/e</text><text x=\"214\" y=\"74\" text-anchor=\"start\" class=\"to\">slope = h/e</text></svg>",
          "cap": "Rearranged, Einstein's equation is y = mx + c"
        },
        {
          "move": "Do",
          "think": "Slope from the two points on the line: the $\\nu$-axis point and the given point.",
          "write": "slope $= \\dfrac{2.07 - 0}{(10 - 5) \\times 10^{14}} = 4.14 \\times 10^{-15}$ V s",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"20\" y1=\"140\" x2=\"288\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"20\" y1=\"140\" x2=\"20\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"282\" y=\"128\" text-anchor=\"middle\" class=\"tn\">ν</text><text x=\"26\" y=\"16\" text-anchor=\"start\" class=\"tn\">V₀</text><path d=\"M110 140 L210 50\" class=\"k\"/><path d=\"M110 140 H210 V50\" class=\"a\"/><circle cx=\"110\" cy=\"140\" r=\"5\" class=\"dot\"/><circle cx=\"210\" cy=\"50\" r=\"5\" class=\"dot\"/><text x=\"216\" y=\"100\" text-anchor=\"start\" class=\"to\">rise 2.07 V</text><text x=\"160\" y=\"158\" text-anchor=\"middle\" class=\"to\">run 5.0 × 10¹⁴ Hz</text></svg>",
          "cap": "Rise over run on the straight line"
        },
        {
          "move": "Do",
          "think": "Multiply by $e$ to get $h$.",
          "write": "$h = 1.6 \\times 10^{-19} \\times 4.14 \\times 10^{-15} = 6.62 \\times 10^{-34}$ J s"
        },
        {
          "move": "Do",
          "think": "Work function from the threshold. In eV it is just slope times $\\nu_0$.",
          "write": "$\\dfrac{\\phi_0}{e} = \\dfrac{h}{e}\\nu_0 = 4.14 \\times 10^{-15} \\times 5.0 \\times 10^{14} = 2.07$ V, so $\\phi_0 = 2.07$ eV"
        },
        {
          "move": "Check",
          "think": "Neat: the given point is at $\\nu = 2\\nu_0$. There $eV_0 = 2h\\nu_0 - h\\nu_0 = h\\nu_0 = \\phi_0$, so $V_0$ in volts should equal $\\phi_0$ in eV. It does: both are 2.07. And $h$ is close to the accepted $6.63 \\times 10^{-34}$ J s.",
          "write": "At $\\nu = 2\\nu_0$: $V_0 = 2.07$ V $= \\phi_0/e$ ✓"
        }
      ],
      "answer": "$V_0 = (h/e)\\nu - \\phi_0/e$ is a straight line of slope $h/e$ that meets the $\\nu$ axis at the threshold frequency $\\nu_0 = \\phi_0/h$. From the data, the slope is $4.14 \\times 10^{-15}$ V s, so $h \\approx 6.62 \\times 10^{-34}$ J s, and $\\phi_0 = 2.07$ eV. A metal with a larger work function gives a parallel line shifted to higher frequencies.",
      "carry": "When a graph is asked, rearrange the law into the form $y = mx + c$ first. The slope and intercept then mean something physical, and you can read them straight off.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"40\" y1=\"140\" x2=\"288\" y2=\"140\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"282\" y=\"130\" text-anchor=\"middle\" class=\"tn\">ν</text><text x=\"46\" y=\"16\" text-anchor=\"start\" class=\"tn\">V₀ (V)</text><line x1=\"140\" y1=\"140\" x2=\"258\" y2=\"34\" class=\"k\"/><circle cx=\"140\" cy=\"140\" r=\"5\" class=\"dot\"/><circle cx=\"240\" cy=\"50\" r=\"5\" class=\"dot\"/><path d=\"M240 50 H40 M240 50 V140\" class=\"m d\"/><text x=\"34\" y=\"54\" text-anchor=\"end\" class=\"ts\">2.07</text><text x=\"140\" y=\"158\" text-anchor=\"middle\" class=\"ts\">5.0 × 10¹⁴ Hz</text><text x=\"240\" y=\"158\" text-anchor=\"middle\" class=\"ts\">1.0 × 10¹⁵ Hz</text><text x=\"34\" y=\"144\" text-anchor=\"end\" class=\"ts\">0</text></svg>",
      "cap": "Two points: the ν-axis crossing and one measured point"
    }
  ],
  "stuck": [
    {
      "move": "Write the energy budget",
      "how": "Whatever the question, write the photon's energy as the sum of what the metal takes and what the electron keeps. Then see which term is unknown.",
      "eg": "$h\\nu = \\phi_0 + K_{max}$: given $\\lambda$ and $V_0$, the only unknown is $\\phi_0$.",
      "fig": "<svg viewBox=\"0 0 300 105\"><rect x=\"5\" y=\"10\" width=\"82\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"46\" y=\"31\" text-anchor=\"middle\" class=\"tn\">hc/λ</text><text x=\"46\" y=\"50\" text-anchor=\"middle\" class=\"ts\">given λ</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"107\" y=\"10\" width=\"82\" height=\"50\" rx=\"8\" class=\"fo\"/><text x=\"148\" y=\"31\" text-anchor=\"middle\" class=\"tn\">φ₀</text><text x=\"148\" y=\"50\" text-anchor=\"middle\" class=\"ts\">unknown</text><text x=\"199\" y=\"40\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"209\" y=\"10\" width=\"86\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"252\" y=\"31\" text-anchor=\"middle\" class=\"tn\">eV₀</text><text x=\"252\" y=\"50\" text-anchor=\"middle\" class=\"ts\">given V₀</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"ts\">photon energy = metal's share + electron's share</text></svg>",
      "cap": "Write all three terms; only one is unknown"
    },
    {
      "move": "Subtract to remove an unknown",
      "how": "If two experiments share an unknown, write an equation for each and subtract.",
      "eg": "Two wavelengths on the same metal: subtracting the two Einstein equations removes $\\phi_0$ and leaves $h$ or $hc$.",
      "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"110\" y=\"30\" text-anchor=\"end\" class=\"tn\">hc/λ₁ =</text><text x=\"130\" y=\"30\" text-anchor=\"middle\" class=\"to\">φ₀</text><text x=\"148\" y=\"30\" text-anchor=\"start\" class=\"tn\">+ eV₁</text><text x=\"110\" y=\"58\" text-anchor=\"end\" class=\"tn\">hc/λ₂ =</text><text x=\"130\" y=\"58\" text-anchor=\"middle\" class=\"to\">φ₀</text><text x=\"148\" y=\"58\" text-anchor=\"start\" class=\"tn\">+ eV₂</text><line x1=\"118\" y1=\"34\" x2=\"142\" y2=\"20\" class=\"r\"/><line x1=\"118\" y1=\"62\" x2=\"142\" y2=\"48\" class=\"r\"/><line x1=\"40\" y1=\"72\" x2=\"240\" y2=\"72\" class=\"k1\"/><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tg\">hc(1/λ₁ − 1/λ₂) = e(V₁ − V₂)</text><text x=\"260\" y=\"45\" text-anchor=\"middle\" class=\"ts\">subtract</text></svg>",
      "cap": "Two experiments, one shared unknown"
    },
    {
      "move": "Try an extreme case",
      "how": "Look at the edge of what is allowed. The answer must make sense there.",
      "eg": "At exactly the threshold frequency, $K_{max} = 0$ and $V_0 = 0$. As a particle slows towards rest, $p \\to 0$ and its de Broglie wavelength grows without limit.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"110\" x2=\"288\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"12\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"282\" y=\"128\" text-anchor=\"middle\" class=\"tn\">ν</text><text x=\"46\" y=\"16\" text-anchor=\"start\" class=\"tn\">V₀</text><line x1=\"120\" y1=\"110\" x2=\"250\" y2=\"20\" class=\"k\"/><circle cx=\"120\" cy=\"110\" r=\"6\" class=\"dot\"/><text x=\"120\" y=\"128\" text-anchor=\"middle\" class=\"to\">ν₀</text><text x=\"126\" y=\"146\" text-anchor=\"start\" class=\"to\">Kₘₐₓ = 0, V₀ = 0</text><text x=\"78\" y=\"100\" text-anchor=\"middle\" class=\"ts\">no emission</text></svg>",
      "cap": "At the threshold the electron has nothing left over"
    },
    {
      "move": "Let units guide you",
      "how": "Check which combination of constants has the units you need. It often reveals the formula.",
      "eg": "$h$ (J s) divided by $e$ (C) gives V s, exactly the units of the slope of a $V_0$ against $\\nu$ graph.",
      "fig": "<svg viewBox=\"0 0 300 105\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"50\" y=\"31\" text-anchor=\"middle\" class=\"tn\">h</text><text x=\"50\" y=\"50\" text-anchor=\"middle\" class=\"ts\">J s</text><text x=\"105\" y=\"40\" text-anchor=\"middle\" class=\"t\">÷</text><rect x=\"120\" y=\"10\" width=\"60\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"150\" y=\"31\" text-anchor=\"middle\" class=\"tn\">e</text><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"ts\">C</text><text x=\"195\" y=\"40\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"210\" y=\"10\" width=\"80\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"250\" y=\"39\" text-anchor=\"middle\" class=\"tg\">V s</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"tn\">Exactly the slope of V₀ against ν</text></svg>",
      "cap": "J s ÷ C = V s: the units of the slope"
    },
    {
      "move": "Borrow the same chain",
      "how": "Many matter-wave questions use the same three links: voltage to energy, energy to momentum, momentum to wavelength.",
      "eg": "Electron, proton or alpha particle: $K = qV$, then $p = \\sqrt{2mK}$, then $\\lambda = h/p$. Only $m$ and $q$ change.",
      "fig": "<svg viewBox=\"0 0 300 95\"><rect x=\"4\" y=\"10\" width=\"56\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"32\" y=\"31\" text-anchor=\"middle\" class=\"tn\">V</text><text x=\"32\" y=\"50\" text-anchor=\"middle\" class=\"ts\">given</text><line x1=\"62\" y1=\"35\" x2=\"78\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"80\" y=\"10\" width=\"56\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"108\" y=\"31\" text-anchor=\"middle\" class=\"tn\">K</text><text x=\"108\" y=\"50\" text-anchor=\"middle\" class=\"ts\">= qV</text><line x1=\"138\" y1=\"35\" x2=\"154\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"156\" y=\"10\" width=\"64\" height=\"50\" rx=\"8\" class=\"fn\"/><text x=\"188\" y=\"31\" text-anchor=\"middle\" class=\"tn\">p</text><text x=\"188\" y=\"50\" text-anchor=\"middle\" class=\"ts\">= √(2mK)</text><line x1=\"222\" y1=\"35\" x2=\"238\" y2=\"35\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"240\" y=\"10\" width=\"56\" height=\"50\" rx=\"8\" class=\"fg\"/><text x=\"268\" y=\"31\" text-anchor=\"middle\" class=\"tg\">λ</text><text x=\"268\" y=\"50\" text-anchor=\"middle\" class=\"ts\">= h/p</text><text x=\"150\" y=\"85\" text-anchor=\"middle\" class=\"ts\">Only m and q change from particle to particle</text></svg>",
      "cap": "Four links, the same for every particle"
    },
    {
      "move": "Ask what is held equal",
      "how": "In a comparison, first find what is the same for both, then write each quantity in terms of it.",
      "eg": "Same speed: $\\lambda \\propto 1/m$. Same kinetic energy: $\\lambda \\propto 1/\\sqrt{m}$. Same momentum: same $\\lambda$.",
      "fig": "<svg viewBox=\"0 0 300 100\"><rect x=\"5\" y=\"10\" width=\"290\" height=\"28\" class=\"fn\"/><rect x=\"5\" y=\"38\" width=\"290\" height=\"40\" class=\"fw\"/><rect x=\"5\" y=\"38\" width=\"290\" height=\"40\" class=\"k1\"/><path d=\"M101.7 10 V78 M198.3 10 V78\" class=\"k1\"/><text x=\"53\" y=\"29\" text-anchor=\"middle\" class=\"tn\">same v</text><text x=\"150\" y=\"29\" text-anchor=\"middle\" class=\"tn\">same K</text><text x=\"247\" y=\"29\" text-anchor=\"middle\" class=\"tn\">same p</text><text x=\"53\" y=\"63\" text-anchor=\"middle\" class=\"to\">λ ∝ 1/m</text><text x=\"150\" y=\"63\" text-anchor=\"middle\" class=\"to\">λ ∝ 1/√m</text><text x=\"247\" y=\"63\" text-anchor=\"middle\" class=\"to\">same λ</text><text x=\"150\" y=\"95\" text-anchor=\"middle\" class=\"ts\">λ = h/p with p = mv = √(2mK)</text></svg>",
      "cap": "Decide what is equal, then compare"
    }
  ],
  "checks": [
    "Visible photons carry about 1.8 to 3.1 eV; work functions are about 2 to 6 eV; stopping potentials come out at a few volts.",
    "A negative $K_{max}$ in your working means no emission, not a negative energy.",
    "Convert eV to joule ($\\times 1.6 \\times 10^{-19}$) and nm to m ($\\times 10^{-9}$) before using $h$ in J s or finding a momentum.",
    "An electron accelerated through about 100 V has a de Broglie wavelength of about 0.12 nm, close to the spacing of atoms in a crystal."
  ],
  "life": {
    "examples": [
      {
        "title": "Photon energy, not brightness",
        "q": "Light of wavelength 700 nm, however bright, frees no electrons from potassium ($\\phi_0 = 2.30$ eV), but light of 300 nm does. Explain, and find $K_{max}$ for the 300 nm light.",
        "life": "You can sit in front of a glowing room heater for hours and only feel warm, yet a short time in strong midday sun can give you a sunburn. Sunburn is caused by the ultraviolet part of sunlight: each UV photon carries enough energy to damage molecules in skin cells, while each infrared photon from the heater carries too little, however many arrive.",
        "solve": "The real thing says: what matters is the energy of each photon, not how many arrive. Prove it with $E\\,(\\text{eV}) = 1240/\\lambda\\,(\\text{nm})$. At 700 nm, $E \\approx 1.77$ eV, less than 2.30 eV, so no single photon can free an electron, however bright the light. At 300 nm, $E \\approx 4.13$ eV, so electrons come out with $K_{max} = 4.13 - 2.30 = 1.83$ eV.",
        "cap": "Each photon acts alone: only a big enough hν does the damage",
        "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"20\" y=\"20\" width=\"70\" height=\"40\" rx=\"6\" class=\"fs\"/><rect x=\"20\" y=\"20\" width=\"70\" height=\"40\" rx=\"6\" class=\"k1\"/><path d=\"M30 32 H80 M30 40 H80 M30 48 H80\" class=\"r w3\"/><text x=\"55\" y=\"76\" text-anchor=\"middle\" class=\"ts\">room heater</text><path d=\"M40 86 L37.1 87.7 L35.2 89.4 L35.2 91.1 L37.1 92.8 L40 94.5 L42.9 96.2 L44.8 97.9 L44.8 99.6 L42.9 101.3 L40 103 L37.1 104.7 L35.2 106.4 L35.2 108.1 L37.1 109.8 L40 111.5 L42.9 113.2 L44.8 114.9 L44.8 116.6 L42.9 118.3 L40 120 L37.1 121.7 L35.2 123.4 L35.2 125.1 L37.1 126.8 L40 128.5 L42.9 130.2 L44.8 131.9 L44.8 133.6 L42.9 135.3 L40 137 L40 146\" class=\"r\"/><path d=\"M70 86 L67.1 87.7 L65.2 89.4 L65.2 91.1 L67.1 92.8 L70 94.5 L72.9 96.2 L74.8 97.9 L74.8 99.6 L72.9 101.3 L70 103 L67.1 104.7 L65.2 106.4 L65.2 108.1 L67.1 109.8 L70 111.5 L72.9 113.2 L74.8 114.9 L74.8 116.6 L72.9 118.3 L70 120 L67.1 121.7 L65.2 123.4 L65.2 125.1 L67.1 126.8 L70 128.5 L72.9 130.2 L74.8 131.9 L74.8 133.6 L72.9 135.3 L70 137 L70 146\" class=\"r\"/><text x=\"86\" y=\"92\" text-anchor=\"start\" class=\"tr\">infrared</text><text x=\"86\" y=\"108\" text-anchor=\"start\" class=\"tr\">hν below 1.8 eV</text><circle cx=\"262\" cy=\"38\" r=\"18\" class=\"fo\"/><circle cx=\"262\" cy=\"38\" r=\"18\" class=\"a\"/><text x=\"236\" y=\"42\" text-anchor=\"end\" class=\"ts\">midday sun</text><path d=\"M250 66 L247.6 66.7 L246.2 67.4 L246.2 68.1 L247.6 68.8 L250 69.6 L252.4 70.3 L253.8 71 L253.8 71.7 L252.4 72.4 L250 73.1 L247.6 73.8 L246.2 74.5 L246.2 75.2 L247.6 75.9 L250 76.7 L252.4 77.4 L253.8 78.1 L253.8 78.8 L252.4 79.5 L250 80.2 L247.6 80.9 L246.2 81.6 L246.2 82.3 L247.6 83 L250 83.8 L252.4 84.5 L253.8 85.2 L253.8 85.9 L252.4 86.6 L250 87.3 L247.6 88 L246.2 88.7 L246.2 89.4 L247.6 90.1 L250 90.9 L252.4 91.6 L253.8 92.3 L253.8 93 L252.4 93.7 L250 94.4 L247.6 95.1 L246.2 95.8 L246.2 96.5 L247.6 97.2 L250 98 L252.4 98.7 L253.8 99.4 L253.8 100.1 L252.4 100.8 L250 101.5 L247.6 102.2 L246.2 102.9 L246.2 103.6 L247.6 104.3 L250 105.1 L252.4 105.8 L253.8 106.5 L253.8 107.2 L252.4 107.9 L250 108.6 L247.6 109.3 L246.2 110 L246.2 110.7 L247.6 111.4 L250 112.2 L252.4 112.9 L253.8 113.6 L253.8 114.3 L252.4 115 L250 115.7 L247.6 116.4 L246.2 117.1 L246.2 117.8 L247.6 118.5 L250 119.3 L252.4 120 L253.8 120.7 L253.8 121.4 L252.4 122.1 L250 122.8 L247.6 123.5 L246.2 124.2 L246.2 124.9 L247.6 125.6 L250 126.4 L252.4 127.1 L253.8 127.8 L253.8 128.5 L252.4 129.2 L250 129.9 L247.6 130.6 L246.2 131.3 L246.2 132 L247.6 132.7 L250 133.5 L252.4 134.2 L253.8 134.9 L253.8 135.6 L252.4 136.3 L250 137 L250 146\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M275 66 L272.6 66.7 L271.2 67.4 L271.2 68.1 L272.6 68.8 L275 69.6 L277.4 70.3 L278.8 71 L278.8 71.7 L277.4 72.4 L275 73.1 L272.6 73.8 L271.2 74.5 L271.2 75.2 L272.6 75.9 L275 76.7 L277.4 77.4 L278.8 78.1 L278.8 78.8 L277.4 79.5 L275 80.2 L272.6 80.9 L271.2 81.6 L271.2 82.3 L272.6 83 L275 83.8 L277.4 84.5 L278.8 85.2 L278.8 85.9 L277.4 86.6 L275 87.3 L272.6 88 L271.2 88.7 L271.2 89.4 L272.6 90.1 L275 90.9 L277.4 91.6 L278.8 92.3 L278.8 93 L277.4 93.7 L275 94.4 L272.6 95.1 L271.2 95.8 L271.2 96.5 L272.6 97.2 L275 98 L277.4 98.7 L278.8 99.4 L278.8 100.1 L277.4 100.8 L275 101.5 L272.6 102.2 L271.2 102.9 L271.2 103.6 L272.6 104.3 L275 105.1 L277.4 105.8 L278.8 106.5 L278.8 107.2 L277.4 107.9 L275 108.6 L272.6 109.3 L271.2 110 L271.2 110.7 L272.6 111.4 L275 112.2 L277.4 112.9 L278.8 113.6 L278.8 114.3 L277.4 115 L275 115.7 L272.6 116.4 L271.2 117.1 L271.2 117.8 L272.6 118.5 L275 119.3 L277.4 120 L278.8 120.7 L278.8 121.4 L277.4 122.1 L275 122.8 L272.6 123.5 L271.2 124.2 L271.2 124.9 L272.6 125.6 L275 126.4 L277.4 127.1 L278.8 127.8 L278.8 128.5 L277.4 129.2 L275 129.9 L272.6 130.6 L271.2 131.3 L271.2 132 L272.6 132.7 L275 133.5 L277.4 134.2 L278.8 134.9 L278.8 135.6 L277.4 136.3 L275 137 L275 146\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"240\" y=\"127\" text-anchor=\"end\" class=\"to\">UV, 300 nm</text><text x=\"240\" y=\"143\" text-anchor=\"end\" class=\"to\">hν ≈ 4.1 eV</text><rect x=\"10\" y=\"150\" width=\"280\" height=\"14\" class=\"fo\"/><line x1=\"10\" y1=\"150\" x2=\"290\" y2=\"150\" class=\"k1\"/><text x=\"55\" y=\"183\" text-anchor=\"middle\" class=\"tn\">warm only</text><text x=\"262\" y=\"183\" text-anchor=\"middle\" class=\"tr\">sunburn</text><text x=\"160\" y=\"183\" text-anchor=\"middle\" class=\"ts\">skin</text></svg>"
      },
      {
        "title": "Photons per second in a beam",
        "q": "A laser gives out light of wavelength 650 nm with a power of 1.0 mW. Find the energy of each photon and the number of photons it gives out each second. Take $h = 6.63 \\times 10^{-34}$ J s and $c = 3 \\times 10^8$ m/s.",
        "life": "A typical red laser pointer gives out about 1 mW of light at a wavelength of about 650 nm. Its spot on the wall looks perfectly steady, with no sign of separate photons arriving.",
        "solve": "The real thing says: the number of photons each second must be enormous. Prove it: $E = \\dfrac{hc}{\\lambda} = \\dfrac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{650 \\times 10^{-9}} = 3.06 \\times 10^{-19}$ J, about 1.9 eV. Number each second $= \\dfrac{P}{E} = \\dfrac{1.0 \\times 10^{-3}}{3.06 \\times 10^{-19}} \\approx 3.3 \\times 10^{15}$. A brighter beam of the same colour has more photons each second, not bigger ones.",
        "cap": "A steady-looking beam is a huge stream of equal packets",
        "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"12\" y=\"58\" width=\"86\" height=\"22\" rx=\"10\" class=\"fs\"/><rect x=\"12\" y=\"58\" width=\"86\" height=\"22\" rx=\"10\" class=\"k\"/><rect x=\"40\" y=\"52\" width=\"16\" height=\"6\" class=\"fn\"/><rect x=\"40\" y=\"52\" width=\"16\" height=\"6\" class=\"k1\"/><text x=\"55\" y=\"98\" text-anchor=\"middle\" class=\"ts\">laser pointer</text><circle cx=\"110\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"128\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"146\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"164\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"182\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"200\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"218\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"236\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"254\" cy=\"69\" r=\"4\" class=\"dot\"/><circle cx=\"272\" cy=\"69\" r=\"4\" class=\"dot\"/><text x=\"190\" y=\"40\" text-anchor=\"middle\" class=\"tn\">650 nm, P = 1.0 mW</text><text x=\"190\" y=\"100\" text-anchor=\"middle\" class=\"to\">each photon: hν ≈ 1.9 eV</text><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"tg\">about 3.3 × 10¹⁵ photons every second</text></svg>"
      },
      {
        "title": "Electron waves see smaller things",
        "q": "An electron microscope uses electrons accelerated through 50 kV. Find their de Broglie wavelength and compare it with the wavelength of yellow light, 590 nm.",
        "life": "An electron microscope uses a beam of fast electrons instead of light, and it can show details such as most viruses, which are too small to be seen clearly with any ordinary light microscope.",
        "solve": "The real thing says: the electrons must have a far shorter wavelength than light. Prove it: $\\lambda = \\dfrac{h}{\\sqrt{2meV}} \\approx \\dfrac{1.227}{\\sqrt{V}}$ nm $= \\dfrac{1.227}{\\sqrt{50000}}$ nm $\\approx 5.5 \\times 10^{-12}$ m. Yellow light, $590 \\times 10^{-9}$ m, is about $10^5$ times longer, so the electron beam can show far finer detail. (At such speeds a small relativity correction applies, which this chapter leaves out.)",
        "cap": "Fast electrons have a wavelength about 100 000 times shorter than light",
        "fig": "<svg viewBox=\"0 0 300 192\"><rect x=\"30\" y=\"10\" width=\"60\" height=\"26\" rx=\"4\" class=\"fs\"/><rect x=\"30\" y=\"10\" width=\"60\" height=\"26\" rx=\"4\" class=\"k\"/><text x=\"60\" y=\"27\" text-anchor=\"middle\" class=\"tn\">50 kV</text><text x=\"98\" y=\"27\" text-anchor=\"start\" class=\"ts\">electron gun</text><line x1=\"60\" y1=\"36\" x2=\"60\" y2=\"150\" class=\"a d\"/><ellipse cx=\"60\" cy=\"70\" rx=\"28\" ry=\"7\" class=\"fn\"/><ellipse cx=\"60\" cy=\"70\" rx=\"28\" ry=\"7\" class=\"k1\"/><ellipse cx=\"60\" cy=\"110\" rx=\"28\" ry=\"7\" class=\"fn\"/><ellipse cx=\"60\" cy=\"110\" rx=\"28\" ry=\"7\" class=\"k1\"/><text x=\"98\" y=\"74\" text-anchor=\"start\" class=\"ts\">magnetic lenses</text><rect x=\"30\" y=\"150\" width=\"60\" height=\"8\" class=\"ink\"/><text x=\"60\" y=\"176\" text-anchor=\"middle\" class=\"ts\">sample</text><text x=\"140\" y=\"110\" text-anchor=\"start\" class=\"ts\">electrons:</text><text x=\"140\" y=\"126\" text-anchor=\"start\" class=\"to\">λ ≈ 5.5 × 10⁻¹² m</text><text x=\"140\" y=\"148\" text-anchor=\"start\" class=\"ts\">yellow light:</text><text x=\"140\" y=\"164\" text-anchor=\"start\" class=\"tn\">λ = 590 nm</text><text x=\"140\" y=\"184\" text-anchor=\"start\" class=\"ts\">about 10⁵ times longer</text></svg>"
      }
    ]
  }
};
