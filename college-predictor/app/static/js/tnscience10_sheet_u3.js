/* Science Studio (TN Class 10), Unit 3: Thermal Physics. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u3',
  sub: 'Temperature and its scales, heat and thermal equilibrium, linear, superficial and cubical expansion, real and apparent expansion of liquids, the three gas laws and the ideal gas equation, with every formula boxed.',
  parts: [
    { h: 'Part A: Temperature and heat', panels: [
      { t: 'Temperature and its scales', given: 'Temperature: the degree of hotness or coldness of a body; SI unit kelvin (K)',
        fig: '<svg viewBox="0 0 260 170" font-family="Plus Jakarta Sans, sans-serif"><g font-size="12" font-weight="800" fill="#0E3A8A" text-anchor="middle"><text x="115" y="14">Celsius</text><text x="195" y="14">Kelvin</text></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="110" y="22" width="10" height="134" rx="5" fill="#FFFFFF" stroke="#5A6278"/><rect x="190" y="22" width="10" height="134" rx="5" fill="#FFFFFF" stroke="#5A6278"/></g>' +
          '<rect x="113" y="72" width="4" height="84" fill="#C23A3A"/><rect x="193" y="72" width="4" height="84" fill="#C23A3A"/><circle cx="115" cy="156" r="9" fill="url(#tsg-ball-red)"/><circle cx="195" cy="156" r="9" fill="url(#tsg-ball-red)"/>' +
          '<g stroke="#0E3A8A" stroke-width="2"><path d="M104 35H126M104 85H126M104 135H126M184 35H206M184 85H206M184 135H206"/></g><path d="M100 104L130 110M180 104L210 110" stroke="#5A6278" stroke-width="1.2"/>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="6" y="39">steam point</text><text x="6" y="89">ice point</text><text x="6" y="139">absolute zero</text></g>' +
          '<g font-size="10.5" font-weight="700" fill="#C23A3A"><text x="130" y="39">100 °C</text><text x="130" y="89">0 °C</text><text x="130" y="139">−273 °C</text><text x="210" y="39">373 K</text><text x="210" y="89">273 K</text><text x="210" y="139">0 K</text></g></svg>',
        cap: 'Not to scale between the ice point and absolute zero.',
        box: ['$T = t + 273$ (kelvin from Celsius)', '$F = \\dfrac{9}{5}C + 32$', '1 K = 1/273.16 of the temperature of the triple point of water'],
        pts: ['Absolute zero: 0 K = −273 °C, the lowest possible temperature.', 'Write K, not °K. A kelvin reading is never negative.', 'A change of 1 K is the same as a change of 1 °C. Celsius and Fahrenheit agree at −40.'] },
      { t: 'Heat and thermal equilibrium', given: 'Heat: energy that flows because of a difference in temperature; SI unit joule (J)',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><defs><linearGradient id="u3-g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F08A6A"/><stop offset="1" stop-color="#C23A3A"/></linearGradient></defs>' +
          '<g filter="url(#tsg-shadow)"><rect x="30" y="50" width="80" height="50" fill="url(#u3-g1)" stroke="#8A2626"/><path d="M30 50L42 40H122L110 50Z" fill="#F6C9A3" stroke="#8A2626"/>' +
          '<rect x="110" y="50" width="80" height="50" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M110 50L122 40H202L190 50Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M190 50L202 40V90L190 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g font-size="12" font-weight="800" text-anchor="middle"><text x="70" y="72" fill="#FFFFFF">hot</text><text x="70" y="90" fill="#FFFFFF">80 °C</text><text x="150" y="72" fill="#0E3A8A">cold</text><text x="150" y="90" fill="#0E3A8A">20 °C</text></g>' +
          '<line x1="60" y1="26" x2="160" y2="26" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/><text x="110" y="18" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">heat flows</text>' +
          '<text x="130" y="122" font-size="10.5" fill="#0E1B3D" text-anchor="middle">until both reach the same temperature</text></svg>',
        box: ['heat flows from <b>higher</b> to <b>lower</b> temperature', '1 calorie ≈ 4.186 J (about 4.2 J)'],
        pts: ['<b>Thermal equilibrium</b>: no net flow of heat, because the bodies are at the same temperature.', 'Heat given to a body can raise its temperature, expand it, or change its state.', 'Heat is energy on the move; temperature is how hot a body is.'] }
    ] },
    { h: 'Part B: Thermal expansion', panels: [
      { t: 'Linear expansion', given: '$L_0$ = original length, $\\Delta L$ = increase in length, $\\Delta T$ = rise in temperature',
        fig: '<svg viewBox="0 0 260 120" font-family="Plus Jakarta Sans, sans-serif"><text x="130" y="22" font-size="10.5" fill="#5A6278" text-anchor="middle">a rod gets longer when heated</text>' +
          '<path d="M190 43H220M190 67H220" stroke="#FF6B0A" stroke-width="1.4" stroke-dasharray="4 3"/><ellipse cx="220" cy="55" rx="6" ry="12" fill="none" stroke="#FF6B0A" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<ellipse cx="40" cy="55" rx="6" ry="12" fill="#9AA3B5" stroke="#5A6278"/><rect x="40" y="43" width="150" height="24" fill="url(#tsg-metal)"/><ellipse cx="190" cy="55" rx="6" ry="12" fill="#F2F4F8" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<path d="M40 70V92M190 70V92M220 70V92" stroke="#5A6278" stroke-dasharray="2 2"/><line x1="43" y1="86" x2="187" y2="86" stroke="#0E3A8A" stroke-width="1.5" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/><line x1="192" y1="86" x2="218" y2="86" stroke="#C24E00" stroke-width="1.5" marker-start="url(#tsa-or-s)" marker-end="url(#tsa-or)"/>' +
          '<g font-size="12" font-weight="800" text-anchor="middle"><text x="115" y="106" fill="#0E3A8A">L₀</text><text x="205" y="106" fill="#C24E00">ΔL</text></g></svg>',
        box: ['$\\dfrac{\\Delta L}{L_0} = \\alpha_L \\Delta T$', '$\\alpha_L$: coefficient of linear expansion, unit K⁻¹'],
        pts: ['Steel about 1.2 × 10⁻⁵ K⁻¹, aluminium about 2.4 × 10⁻⁵ K⁻¹.', 'Divide by the <b>original</b> length L₀, not the new length.'] },
      { t: 'Superficial expansion', given: '$A_0$ = original area, $\\Delta A$ = increase in area',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><text x="130" y="20" font-size="10.5" fill="#5A6278" text-anchor="middle">a plate gets a larger area</text>' +
          '<g filter="url(#tsg-shadow)"><path d="M40 90L80 50H190L150 90Z" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M40 90H150V96H40Z" fill="#9AA3B5" stroke="#5A6278"/><path d="M150 90L190 50V56L150 96Z" fill="#7F889B" stroke="#5A6278"/></g>' +
          '<path d="M28 100L74 40H212L166 100Z" fill="none" stroke="#FF6B0A" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<text x="115" y="75" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">A₀</text><text x="130" y="120" font-size="10.5" font-weight="700" fill="#C24E00" text-anchor="middle">A₀ + ΔA after heating</text></svg>',
        box: ['$\\dfrac{\\Delta A}{A_0} = \\alpha_A \\Delta T$', '$\\alpha_A$: coefficient of superficial expansion, unit K⁻¹'],
        pts: ['Superficial means “of the surface”: the increase in area of a plate or sheet.'] },
      { t: 'Cubical expansion', given: '$V_0$ = original volume, $\\Delta V$ = increase in volume',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="80" y="55" width="60" height="60" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M80 55L100 38H160L140 55Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M140 55L160 38V98L140 115Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g fill="none" stroke="#FF6B0A" stroke-width="1.4" stroke-dasharray="4 3"><rect x="74" y="50" width="72" height="72"/><path d="M74 50L98 30H170L146 50M146 122L170 102V30"/></g>' +
          '<text x="110" y="91" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">V₀</text><text x="178" y="80" font-size="11" font-weight="700" fill="#C24E00">V₀ + ΔV</text>' +
          '<text x="130" y="136" font-size="10" fill="#5A6278" text-anchor="middle">dashed: after heating (exaggerated)</text></svg>',
        box: ['$\\dfrac{\\Delta V}{V_0} = \\alpha_V \\Delta T$', '$\\alpha_V$: coefficient of cubical expansion, unit K⁻¹'],
        pts: ['The increase in volume of a block or a ball.', 'For the same rise in temperature, gases expand most, then liquids, then solids.'] },
      { t: 'Expansion in daily life', given: 'Solids grow a little when heated, so builders leave room for it',
        fig: '<svg viewBox="0 0 280 120" font-family="Plus Jakarta Sans, sans-serif"><g fill="#A86B3C" stroke="#6B4423"><rect x="24" y="42" width="14" height="56"/><rect x="74" y="42" width="14" height="56"/><rect x="124" y="42" width="14" height="56"/><rect x="174" y="42" width="14" height="56"/><rect x="224" y="42" width="14" height="56"/></g>' +
          '<g fill="url(#tsg-metal)" stroke="#5A6278" filter="url(#tsg-shadow)"><rect x="10" y="51" width="136" height="9"/><rect x="154" y="51" width="116" height="9"/><rect x="10" y="80" width="136" height="9"/><rect x="154" y="80" width="116" height="9"/></g>' +
          '<path d="M150 28V48M150 92V100" stroke="#C24E00" stroke-width="1.4"/><circle cx="150" cy="55.5" r="7" fill="none" stroke="#C24E00" stroke-width="1.4"/><circle cx="150" cy="84.5" r="7" fill="none" stroke="#C24E00" stroke-width="1.4"/>' +
          '<text x="150" y="22" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">gap for expansion</text><text x="140" y="114" font-size="10.5" fill="#5A6278" text-anchor="middle">railway track seen from above</text></svg>',
        pts: ['A small gap is left between rails, so they do not bend in summer.', 'Bridges and concrete roads have expansion joints.', 'Overhead power wires are left slack, so they do not snap when they contract in winter.'] },
      { t: 'Real and apparent expansion', wide: true, given: 'A liquid is heated in a container, and the container expands too',
        fig: '<svg viewBox="0 0 280 175" font-family="Plus Jakarta Sans, sans-serif"><circle cx="100" cy="105" r="40" fill="url(#tsg-water)" stroke="#5A6278" stroke-width="1.6" filter="url(#tsg-shadow)"/>' +
          '<rect x="93" y="12" width="14" height="58" fill="url(#tsg-glass)" stroke="#5A6278"/><rect x="96" y="44" width="8" height="26" fill="#7DBBE8"/><rect x="88" y="64" width="24" height="9" rx="2" fill="#6B4423"/>' +
          '<g stroke-width="1.6"><path d="M108 30H124" stroke="#1F8B5C"/><path d="M108 44H124" stroke="#0E3A8A"/><path d="M108 58H124" stroke="#C23A3A"/></g>' +
          '<g font-size="10.5" font-weight="700"><text x="128" y="34" fill="#1F8B5C">L₃ final level</text><text x="128" y="48" fill="#0E3A8A">L₁ start</text><text x="128" y="62" fill="#C23A3A">L₂ first dip</text></g>' +
          '<path d="M90 172Q100 146 110 172Z" fill="url(#tsg-ball-or)"/><text x="118" y="168" font-size="10.5" fill="#5A6278">heat</text>' +
          '<g font-size="10.5" font-weight="700" fill="#0E1B3D"><text x="150" y="100">apparent = L₁ to L₃</text><text x="150" y="118">real = L₂ to L₃</text></g><text x="150" y="136" font-size="10" fill="#5A6278">flask expands first:</text><text x="150" y="149" font-size="10" fill="#5A6278">level dips, then rises</text></svg>',
        box: ['real expansion = apparent expansion + expansion of the container', 'apparent: from L₁ to L₃; real: from L₂ to L₃'],
        pts: ['The level first <b>falls</b> (the flask gets the heat and expands first), then <b>rises</b> (the liquid expands).', 'Real expansion is always the larger one.', 'Coefficients of real and apparent expansion: rise in volume per unit volume per kelvin, unit K⁻¹.'] }
    ] },
    { h: 'Part C: Gas laws and the ideal gas', panels: [
      { t: 'Boyle’s law', given: 'Constant temperature, fixed mass of gas',
        fig: '<svg viewBox="0 0 300 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M30 137V16" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M28 135H166" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<path d="M42 26.7L44 42.1L46 53.8L49 66.6L52 75.9L56 85L61 93.1L67 99.9L75 106.1L85 111.4L97 115.6L110 118.8L125 121.3L140 123.2L155 124.6" fill="none" stroke="#FF6B0A" stroke-width="2.6"/>' +
          '<path d="M182 137V16" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M180 135H292" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M182 135L276 34" stroke="#FF6B0A" stroke-width="2.6"/>' +
          '<g font-size="12" font-weight="800" fill="#0E1B3D" text-anchor="middle"><text x="18" y="30">P</text><text x="160" y="152">V</text><text x="171" y="30">P</text><text x="280" y="152">1/V</text></g>' +
          '<g font-size="10.5" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="105" y="14">P against V: a curve</text><text x="250" y="120">straight line</text></g></svg>',
        box: ['$P \\propto \\dfrac{1}{V}$', '$PV$ = constant', '$P_1 V_1 = P_2 V_2$'],
        pts: ['Halve the volume and the pressure doubles (squeeze a closed syringe).', 'P against V is a curve; P against 1/V is a straight line through the origin.'] },
      { t: 'Charles’s law', given: 'Constant pressure, fixed mass of gas, $T$ in kelvin',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M18 130H270" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M180 132V14" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<path d="M43.5 130L180 53.6" stroke="#FF6B0A" stroke-width="2" stroke-dasharray="5 4"/><path d="M180 53.6L240 20" stroke="#FF6B0A" stroke-width="2.8"/><circle cx="43.5" cy="130" r="4" fill="#C23A3A"/><circle cx="180" cy="53.6" r="3" fill="#0E1B3D"/>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="44" y="148" font-weight="700" fill="#C23A3A">−273 °C (0 K)</text><text x="180" y="148">0 °C</text><text x="70" y="80" fill="#5A6278">extended back</text></g>' +
          '<text x="262" y="148" font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="end">t (°C)</text><text x="190" y="22" font-size="12" font-weight="800" fill="#0E1B3D">V</text></svg>',
        box: ['$V \\propto T$', '$\\dfrac{V}{T}$ = constant; $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$'],
        pts: ['V against t (°C) is a straight line; extended back, it meets V = 0 at −273 °C. That is how absolute zero was first found.', 'A balloon shrinks in a fridge.', '27 °C to 54 °C does not double the volume: use 300 K and 327 K.'] },
      { t: 'Avogadro’s law', given: 'Constant pressure and temperature; $n$ = number of atoms or molecules',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><text x="8" y="14" font-size="10.5" fill="#5A6278">same P and T</text><path d="M70 94V120M180 96V120" stroke="#5A6278" stroke-width="1.2"/>' +
          '<ellipse cx="70" cy="62" rx="26" ry="32" fill="url(#tsg-ball-red)" filter="url(#tsg-shadow)"/><ellipse cx="180" cy="56" rx="33" ry="40" fill="url(#tsg-ball-red)" filter="url(#tsg-shadow)"/><path d="M66 98H74L70 93ZM176 100H184L180 95Z" fill="#8A2626"/>' +
          '<g fill="#FFFFFF"><circle cx="62" cy="50" r="3"/><circle cx="80" cy="56" r="3"/><circle cx="64" cy="72" r="3"/><circle cx="80" cy="78" r="3"/>' +
          '<circle cx="166" cy="36" r="3"/><circle cx="188" cy="34" r="3"/><circle cx="198" cy="52" r="3"/><circle cx="172" cy="54" r="3"/><circle cx="160" cy="68" r="3"/><circle cx="184" cy="70" r="3"/><circle cx="200" cy="76" r="3"/><circle cx="174" cy="84" r="3"/></g>' +
          '<g font-size="10.5" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="70" y="134">n molecules, V</text><text x="180" y="134">2n molecules, 2V</text></g></svg>',
        box: ['$V \\propto n$', '$\\dfrac{V}{n}$ = constant'],
        pts: ['Blowing more air into a balloon makes it bigger.', 'Equal volumes of all gases at the same T and P hold equal numbers of molecules.', '1 mole of any gas at STP occupies 22.4 L.'] },
      { t: 'Ideal gas equation', given: 'Ideal gas: its molecules do not interact. Real gases behave nearly so at low pressure and high temperature',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="70" y="10" width="10" height="46" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<ellipse cx="75" cy="140" rx="45" ry="8" fill="#7F9DD8" stroke="#0E3A8A"/><rect x="30" y="50" width="90" height="90" fill="url(#tsg-cyl)" opacity=".85"/><path d="M30 50V140M120 50V140" stroke="#0E3A8A" stroke-width="1.4"/>' +
          '<rect x="30" y="54" width="90" height="10" fill="url(#tsg-metal)" stroke="#5A6278"/><ellipse cx="75" cy="54" rx="45" ry="7" fill="#E9EDF3" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<g fill="url(#tsg-ball-red)"><circle cx="48" cy="84" r="4.5"/><circle cx="86" cy="80" r="4.5"/><circle cx="104" cy="102" r="4.5"/><circle cx="58" cy="114" r="4.5"/><circle cx="92" cy="126" r="4.5"/><circle cx="76" cy="100" r="4.5"/></g>' +
          '<g stroke="#0E3A8A" stroke-width="1.2"><line x1="52" y1="84" x2="62" y2="78" marker-end="url(#tsa-navy)"/><line x1="104" y1="106" x2="108" y2="118" marker-end="url(#tsa-navy)"/><line x1="54" y1="114" x2="42" y2="120" marker-end="url(#tsa-navy)"/></g>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="134" y="66"><tspan font-weight="800">P</tspan>: pressure (Pa)</text><text x="134" y="86"><tspan font-weight="800">V</tspan>: volume (m³)</text><text x="134" y="106"><tspan font-weight="800">T</tspan>: temperature (K)</text><text x="134" y="126"><tspan font-weight="800">μ</tspan>: number of moles</text></g></svg>',
        box: ['$PV = nkT$ ($n$ molecules)', '$PV = \\mu RT$ ($\\mu$ moles)', '$R = N_A k = 8.31$ J mol⁻¹ K⁻¹'],
        pts: ['Derivation: Boyle $V \\propto \\dfrac{1}{P}$, Charles $V \\propto T$, Avogadro $V \\propto n$, so $PV \\propto nT$, that is $PV = nkT$.', 'Put $n = \\mu N_A$: $PV = \\mu N_A kT = \\mu RT$.', 'Use SI units: P in Pa, V in m³ (1 L = 10⁻³ m³), T in K.'] },
      { t: 'Constants and units', given: 'Values to remember for this unit',
        head: ['Quantity', 'Value or unit'],
        rows: [['Universal gas constant R', '8.31 J mol⁻¹ K⁻¹'], ['Boltzmann constant k', '1.38 × 10⁻²³ J K⁻¹'], ['Avogadro number Nₐ', '6.023 × 10²³ per mole'], ['Molar volume at STP', '22.4 L'], ['Coefficients of expansion', 'K⁻¹'], ['Pressure', 'Pa = N m⁻²'], ['Heat', 'J (1 cal ≈ 4.186 J)']],
        pts: ['Check: 6.023 × 10²³ × 1.38 × 10⁻²³ ≈ 8.31, so R = Nₐk.'] }
    ] }
  ],
  tricks: [
    'K = °C + 273, but a temperature difference needs no 273: a rise of 50 °C is a rise of 50 K.',
    'BT, CP, APT: Boyle keeps T fixed, Charles keeps P fixed, Avogadro keeps P and T fixed.',
    'R = A + C: Real expansion = Apparent expansion + Container’s expansion.',
    'Gas sums: litres × 10⁻³ for m³, kPa × 1000 for Pa, °C + 273 for K.',
    'L, A, V: linear, superficial (area), cubical (volume), in order of dimensions.'
  ],
  tips: [
    'State each gas law with its condition: constant temperature (Boyle) or constant pressure (Charles).',
    'Derive PV = μRT in steps: write the three proportionalities, combine them, then put $n = \\mu N_A$.',
    'Draw the flask experiment with L₁, L₂ and L₃ marked and the burner below.',
    'Change every temperature to kelvin before using a gas law, and box the answer with its unit.'
  ],
  mist: [
    'Writing °K instead of K.',
    'Adding 273 to a temperature difference.',
    'Swapping real and apparent expansion, or measuring real expansion from L₁.',
    'Saying heat flows from the body with more heat; it flows from higher temperature to lower.',
    'Using litres with R = 8.31 J mol⁻¹ K⁻¹.',
    'Giving the unit of α as °C instead of K⁻¹.'
  ]
};
