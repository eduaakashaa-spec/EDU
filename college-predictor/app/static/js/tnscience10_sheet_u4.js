/* Science Studio (TN Class 10), Unit 4: Electricity. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u4',
  sub: 'Current, potential difference, Ohm’s law, resistivity, series and parallel, heating effect, power, the unit of energy and domestic circuits, with every formula boxed.',
  parts: [
    { h: 'Part A: Charge, current and potential difference', panels: [
      { t: 'Electric current', given: '$I$ = current, $Q$ = charge, $t$ = time, $n$ = number of electrons, $e$ = charge of one electron',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><ellipse cx="34" cy="75" rx="9" ry="20" fill="#E7A673" stroke="#C46A2B"/><rect x="34" y="55" width="196" height="40" fill="url(#tsg-copper)"/><ellipse cx="230" cy="75" rx="9" ry="20" fill="#F6C9A3" stroke="#C46A2B" filter="url(#tsg-shadow)"/>' +
          '<g font-size="10" font-weight="700" fill="#fff" text-anchor="middle"><circle cx="70" cy="75" r="8" fill="url(#tsg-ball)"/><text x="70" y="79">−</text><circle cx="110" cy="75" r="8" fill="url(#tsg-ball)"/><text x="110" y="79">−</text><circle cx="150" cy="75" r="8" fill="url(#tsg-ball)"/><text x="150" y="79">−</text><circle cx="190" cy="75" r="8" fill="url(#tsg-ball)"/><text x="190" y="79">−</text></g>' +
          '<line x1="205" y1="38" x2="60" y2="38" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="132" y="30" font-size="11.5" fill="#0E3A8A" text-anchor="middle">electrons drift this way</text>' +
          '<line x1="60" y1="114" x2="205" y2="114" stroke="#FF6B0A" stroke-width="2.5" marker-end="url(#tsa-or)"/><text x="132" y="134" font-size="11.5" fill="#C24E00" text-anchor="middle" font-weight="700">conventional current I</text></svg>',
        box: ['$I = \\dfrac{Q}{t}$', '$Q = ne$, with $e = 1.6 \\times 10^{-19}\\ \\text{C}$', '1 ampere = 1 coulomb per second'],
        pts: ['Current is measured with an <b>ammeter</b>, joined in series.', 'Conventional current flows from + to −, opposite to the electrons.', '1 C holds 6.25 × 10¹⁸ electrons.'] },
      { t: 'Potential difference', given: '$V$ = potential difference, $W$ = work done, $Q$ = charge moved',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M50 30V16H190V41M190 85V134H50V125" fill="none" stroke="#0E1B3D" stroke-width="2"/><path d="M190 25H236V57M236 83V112H190" fill="none" stroke="#0E1B3D" stroke-width="2"/>' +
          '<rect x="30" y="40" width="40" height="85" fill="url(#tsg-cyl)" stroke="#0E3A8A" filter="url(#tsg-shadow)"/><ellipse cx="50" cy="125" rx="20" ry="6" fill="#7F9DD8" stroke="#0E3A8A"/><ellipse cx="50" cy="40" rx="20" ry="6" fill="#F3F7FE" stroke="#0E3A8A"/><rect x="44" y="29" width="12" height="11" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<text x="78" y="48" font-size="15" font-weight="800" fill="#C23A3A">+</text><text x="78" y="122" font-size="17" font-weight="800" fill="#0E3A8A">−</text><text x="50" y="88" font-size="10.5" fill="#0E3A8A" text-anchor="middle" font-weight="700">cell</text>' +
          '<circle cx="190" cy="62" r="21" fill="url(#tsg-ball-or)" opacity=".9"/><path d="M182 66l4-8 4 8 4-8 4 8" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="181" y="80" width="18" height="10" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<circle cx="236" cy="70" r="13" fill="#fff" stroke="#0E3A8A" stroke-width="2"/><text x="236" y="75" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">V</text><text x="164" y="66" font-size="11" fill="#5A6278" text-anchor="end">bulb</text><text x="160" y="148" font-size="10.5" fill="#5A6278" text-anchor="middle">voltmeter in parallel</text></svg>',
        box: ['$V = \\dfrac{W}{Q}$', '1 volt = 1 joule per coulomb', '$W = VQ$'],
        pts: ['Measured with a <b>voltmeter</b>, joined in parallel across the part.', 'Charge flows only when there is a potential difference.'] },
      { t: 'Circuit symbols to draw', wide: true,
        fig: '<svg viewBox="0 0 320 150" font-family="Plus Jakarta Sans, sans-serif"><g stroke="#0E1B3D" stroke-width="2" fill="none">' +
          '<path d="M10 35H34M42 35H66"/><path d="M34 21V49" stroke-width="1.6"/><path d="M42 27V43" stroke-width="4"/>' +
          '<path d="M90 35H104M112 35H118M126 35H140"/><path d="M104 21V49M118 21V49" stroke-width="1.6"/><path d="M112 27V43M126 27V43" stroke-width="4"/>' +
          '<path d="M170 35H186M206 26L186 35M206 35H222"/><circle cx="186" cy="35" r="2.6" fill="#0E1B3D"/><circle cx="206" cy="35" r="2.6" fill="#0E1B3D"/>' +
          '<path d="M246 35H256L260 27L266 43L272 27L278 43L284 27L290 43L294 35H306"/>' +
          '<path d="M10 105H26L30 97L36 113L42 97L48 113L54 97L58 105H70"/><path d="M22 120L60 88" stroke="#FF6B0A" marker-end="url(#tsa-or)"/>' +
          '<path d="M90 105H101M127 105H140"/><path d="M170 105H181M207 105H222"/><path d="M246 105H257M283 105H306"/></g>' +
          '<circle cx="114" cy="105" r="13" fill="#fff" stroke="#0E3A8A" stroke-width="2"/><text x="114" y="110" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">A</text>' +
          '<circle cx="194" cy="105" r="13" fill="#fff" stroke="#0E3A8A" stroke-width="2"/><text x="194" y="110" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">V</text>' +
          '<circle cx="270" cy="105" r="13" fill="#FFF0E6" stroke="#0E3A8A" stroke-width="2"/><path d="M261 96L279 114M279 96L261 114" stroke="#0E3A8A" stroke-width="2"/>' +
          '<g font-size="11" fill="#5A6278" text-anchor="middle"><text x="38" y="68">cell</text><text x="115" y="68">battery</text><text x="196" y="68">switch (open)</text><text x="276" y="68">resistor</text><text x="40" y="140">rheostat</text><text x="115" y="140">ammeter</text><text x="195" y="140">voltmeter</text><text x="272" y="140">bulb</text></g></svg>',
        cap: 'The longer thin line of a cell is the positive terminal.',
        pts: ['Ammeter in <b>series</b>, voltmeter in <b>parallel</b>.', 'A rheostat changes the resistance, and so the current, in a circuit.', 'Draw wires as straight lines with a ruler, and mark + and − on the cell.'] }
    ] },
    { h: 'Part B: Ohm’s law and resistance', panels: [
      { t: 'Ohm’s law', given: 'At constant temperature, $V \\propto I$',
        fig: '<svg viewBox="0 0 240 170" font-family="Plus Jakarta Sans, sans-serif"><path d="M35 148V14" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M33 145H226" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<path d="M35 145L205 30" stroke="#FF6B0A" stroke-width="3"/><path d="M95 104.4H165V57.1" fill="none" stroke="#0E3A8A" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<text x="130" y="119" font-size="12" fill="#0E3A8A" text-anchor="middle">ΔI</text><text x="171" y="85" font-size="12" fill="#0E3A8A">ΔV</text>' +
          '<text x="44" y="22" font-size="12" font-weight="700" fill="#0E1B3D">V (volt)</text><text x="224" y="164" font-size="12" font-weight="700" fill="#0E1B3D" text-anchor="end">I (ampere)</text>' +
          '<text x="150" y="138" font-size="12" font-weight="700" fill="#C24E00" text-anchor="middle">slope = R</text><circle cx="35" cy="145" r="3" fill="#0E1B3D"/><text x="27" y="160" font-size="11" fill="#5A6278">O</text></svg>',
        box: ['$V = IR$', '$R = \\dfrac{V}{I}$, $I = \\dfrac{V}{R}$', 'unit of R: ohm (Ω) = V/A'],
        pts: ['The V–I graph is a straight line through the origin.', 'Its slope (ΔV ÷ ΔI) gives the resistance.', 'Holds only while the temperature stays the same.'] },
      { t: 'Resistance and resistivity', given: '$\\rho$ = resistivity, $L$ = length, $A$ = area of cross-section',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><ellipse cx="40" cy="62" rx="12" ry="26" fill="#9AA3B5" stroke="#5A6278"/><rect x="40" y="36" width="180" height="52" fill="url(#tsg-metal)"/><ellipse cx="220" cy="62" rx="12" ry="26" fill="#F2F4F8" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<ellipse cx="220" cy="62" rx="12" ry="26" fill="#FF6B0A" opacity=".22"/><path d="M40 108H220" stroke="#0E3A8A" stroke-width="1.8" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/><text x="130" y="126" font-size="13" font-weight="700" fill="#0E3A8A" text-anchor="middle">length L</text>' +
          '<path d="M236 30L226 44" stroke="#C24E00" stroke-width="1.6" marker-end="url(#tsa-or)"/><text x="240" y="26" font-size="12" font-weight="700" fill="#C24E00" text-anchor="end">area A</text><text x="130" y="67" font-size="12" fill="#0E1B3D" text-anchor="middle" font-weight="700">wire of one material</text></svg>',
        box: ['$R = \\rho \\dfrac{L}{A}$', '$\\rho = \\dfrac{RA}{L}$, unit ohm metre (Ω m)'],
        pts: ['R goes up with length and down with thickness.', 'ρ depends only on the material and its temperature, not on its size.', 'Change mm² to m²: 1 mm² = 10⁻⁶ m².'] },
      { t: 'Conductance and conductivity', given: '$G$ = conductance, $\\sigma$ = conductivity',
        box: ['$G = \\dfrac{1}{R}$, unit ohm⁻¹ (mho) or siemens (S)', '$\\sigma = \\dfrac{1}{\\rho}$, unit ohm⁻¹ m⁻¹ (mho m⁻¹)'],
        head: ['Material', 'ρ (Ω m)', 'Used for'],
        rows: [['Copper', '1.7 × 10⁻⁸', 'connecting wires'], ['Aluminium', '2.8 × 10⁻⁸', 'power lines'], ['Tungsten', '5.6 × 10⁻⁸', 'bulb filament'], ['Nichrome', '1.1 × 10⁻⁶', 'heating coils']],
        pts: ['Good conductors have low ρ and high σ; insulators the reverse.'] },
      { t: 'Resistors in series', given: 'One path: the same current through every resistor',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M30 49H16V115H118M128 115H238V49H218M78 49H100M148 49H170" fill="none" stroke="#0E1B3D" stroke-width="2"/>' +
          '<path d="M118 101V129" stroke="#0E1B3D" stroke-width="1.6"/><path d="M128 107V123" stroke="#0E1B3D" stroke-width="4"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="30" y="40" width="40" height="18" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M30 40L38 34H78L70 40Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M70 40L78 34V52L70 58Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="100" y="40" width="40" height="18" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M100 40L108 34H148L140 40Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M140 40L148 34V52L140 58Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="170" y="40" width="40" height="18" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M170 40L178 34H218L210 40Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M210 40L218 34V52L210 58Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g font-size="12" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="52" y="26">R₁</text><text x="122" y="26">R₂</text><text x="192" y="26">R₃</text></g>' +
          '<path d="M150 92H210" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/><text x="176" y="82" font-size="11.5" font-weight="700" fill="#C24E00" text-anchor="middle">same I</text><text x="123" y="138" font-size="11" fill="#5A6278" text-anchor="middle">battery</text></svg>',
        box: ['$R_s = R_1 + R_2 + R_3$', '$V = V_1 + V_2 + V_3$', '$I$ is the same in each'],
        pts: ['$R_s$ is more than the largest resistor.', 'If one part breaks, the whole circuit stops.'] },
      { t: 'Resistors in parallel', given: 'Several paths: the same potential difference across each',
        fig: '<svg viewBox="0 0 240 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M70 34V104M178 34V104M70 34H100M70 69H100M70 104H100M148 34H178M148 69H178M148 104H178M70 104V136H112M124 136H178V104" fill="none" stroke="#0E1B3D" stroke-width="2"/>' +
          '<path d="M112 123V149" stroke="#0E1B3D" stroke-width="1.6"/><path d="M124 129V143" stroke="#0E1B3D" stroke-width="4"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="100" y="25" width="40" height="18" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M100 25L108 19H148L140 25Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M140 25L148 19V37L140 43Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="100" y="60" width="40" height="18" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M100 60L108 54H148L140 60Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M140 60L148 54V72L140 78Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="100" y="95" width="40" height="18" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M100 95L108 89H148L140 95Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M140 95L148 89V107L140 113Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g font-size="12" font-weight="700" fill="#0E3A8A"><text x="186" y="38">R₁</text><text x="186" y="73">R₂</text><text x="186" y="108">R₃</text></g><text x="34" y="74" font-size="11.5" font-weight="700" fill="#C24E00" text-anchor="middle">same</text><text x="34" y="88" font-size="11.5" font-weight="700" fill="#C24E00" text-anchor="middle">V</text></svg>',
        box: ['$\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}$', 'Two resistors: $R_p = \\dfrac{R_1 R_2}{R_1 + R_2}$', '$I = I_1 + I_2 + I_3$'],
        pts: ['$R_p$ is less than the smallest resistor.', 'Each branch works on its own: this is how homes are wired.'] }
    ] },
    { h: 'Part C: Heat, power and the home', panels: [
      { t: 'Heating effect (Joule’s law)', given: '$H$ = heat in joule, $I$ = current, $R$ = resistance, $t$ = time in seconds',
        fig: '<svg viewBox="0 0 240 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M92 18V100M122 18V100" fill="none" stroke="#0E1B3D" stroke-width="2"/><path d="M92 18H80M122 18H134" stroke="#0E1B3D" stroke-width="2"/><text x="107" y="14" font-size="10.5" fill="#5A6278" text-anchor="middle">to cell</text>' +
          '<ellipse cx="110" cy="140" rx="58" ry="9" fill="#7DBBE8" stroke="#0E3A8A"/><rect x="52" y="72" width="116" height="68" fill="url(#tsg-water)"/><ellipse cx="110" cy="72" rx="58" ry="9" fill="#CFE8FA" stroke="#5A6278"/>' +
          '<path d="M92 100c0 8 6 8 6 0s6-8 6 0 6 8 6 0 6-8 6 0 6 8 6 0" fill="none" stroke="#C23A3A" stroke-width="3"/>' +
          '<rect x="52" y="40" width="116" height="100" fill="url(#tsg-glass)" opacity=".35"/><path d="M52 40V140M168 40V140" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="110" cy="40" rx="58" ry="9" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<rect x="146" y="20" width="7" height="104" rx="3.5" fill="#fff" stroke="#5A6278"/><rect x="148" y="70" width="3" height="54" fill="#C23A3A"/><circle cx="149.5" cy="126" r="6" fill="url(#tsg-ball-red)"/>' +
          '<g font-size="11" fill="#0E1B3D"><text x="160" y="16">thermometer</text><text x="176" y="112">water</text><text x="20" y="120" font-weight="700" fill="#C23A3A">coil</text></g><path d="M44 116L86 104" stroke="#C23A3A" stroke-width="1.4" marker-end="url(#tsa-red)"/></svg>',
        box: ['$H = I^2 R t$', 'also $H = VIt = \\dfrac{V^2}{R}t$'],
        pts: ['Heat ∝ I², ∝ R and ∝ t.', 'Used in the heater, electric iron, kettle, bulb filament and fuse.', 'Heating coils use nichrome: high ρ, high melting point.'] },
      { t: 'Electric fuse', given: 'A safety device joined in series with the live wire',
        fig: '<svg viewBox="0 0 240 120" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="30" y="52" width="180" height="40" rx="6" fill="url(#tsg-paper)" stroke="#5A6278"/><path d="M30 52L48 36H228L210 52Z" fill="#FFFFFF" stroke="#5A6278"/><path d="M210 52L228 36V76L210 92Z" fill="#E8DFC8" stroke="#5A6278"/></g>' +
          '<circle cx="62" cy="44" r="9" fill="url(#tsg-ball-grey)"/><circle cx="186" cy="44" r="9" fill="url(#tsg-ball-grey)"/><path d="M62 44C100 30 150 58 186 44" fill="none" stroke="#C46A2B" stroke-width="2.2"/>' +
          '<text x="124" y="22" font-size="12" font-weight="700" fill="#C24E00" text-anchor="middle">fuse wire (tin and lead)</text><path d="M124 26L124 38" stroke="#C24E00" stroke-width="1.4" marker-end="url(#tsa-or)"/>' +
          '<text x="120" y="77" font-size="11.5" fill="#5A6278" text-anchor="middle">porcelain fuse carrier</text><text x="120" y="112" font-size="11" fill="#0E3A8A" text-anchor="middle">melts and breaks the circuit on overload</text></svg>',
        pts: ['Fuse wire: alloy of tin and lead, with a <b>low melting point</b>.', 'Too much current heats it until it melts, cutting off the supply.', 'Homes now also use an <b>MCB</b>, which trips by itself.'] },
      { t: 'Electric power', given: '$P$ = power in watt, $W$ = energy used, $t$ = time',
        fig: '<svg viewBox="0 0 220 160" font-family="Plus Jakarta Sans, sans-serif"><circle cx="90" cy="64" r="52" fill="url(#tsg-ball-or)" opacity=".18"/><circle cx="90" cy="64" r="36" fill="url(#tsg-glass)" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<path d="M80 98V74M100 98V74" stroke="#5A6278" stroke-width="1.4"/><path d="M80 74l4-9 4 9 4-9 4 9 4-9" fill="none" stroke="#FF6B0A" stroke-width="2.4"/>' +
          '<rect x="74" y="98" width="32" height="26" rx="3" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M74 105H106M74 112H106M74 119H106" stroke="#5A6278"/><path d="M82 124H98L94 134H86Z" fill="#0E1B3D"/>' +
          '<rect x="142" y="48" width="68" height="40" rx="8" fill="#0E3A8A"/><text x="176" y="65" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">60 W</text><text x="176" y="81" font-size="11.5" fill="#FFB27A" text-anchor="middle">220 V</text><text x="176" y="106" font-size="10.5" fill="#5A6278" text-anchor="middle">rating</text></svg>',
        box: ['$P = \\dfrac{W}{t} = VI$', '$P = I^2 R = \\dfrac{V^2}{R}$', '1 kW = 1000 W'],
        pts: ['From a rating: $R = \\dfrac{V^2}{P}$ and $I = \\dfrac{P}{V}$.', 'A 60 W, 220 V bulb has R = 220² ÷ 60 ≈ 807 Ω.'] },
      { t: 'Electrical energy and the unit', given: '$E$ = energy, $P$ = power, $t$ = time',
        fig: '<svg viewBox="0 0 240 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="40" y="34" width="140" height="92" rx="6" fill="url(#tsg-paper)" stroke="#5A6278"/><path d="M40 34L56 20H196L180 34Z" fill="#fff" stroke="#5A6278"/><path d="M180 34L196 20V112L180 126Z" fill="#E8DFC8" stroke="#5A6278"/></g>' +
          '<rect x="54" y="48" width="112" height="30" rx="4" fill="#0E1B3D"/><text x="110" y="69" font-family="JetBrains Mono, monospace" font-size="17" font-weight="700" fill="#7CCB9E" text-anchor="middle" letter-spacing="2">04527</text>' +
          '<text x="110" y="96" font-size="12" font-weight="700" fill="#0E3A8A" text-anchor="middle">kWh</text><circle cx="110" cy="112" r="5" fill="url(#tsg-ball-red)"/><text x="110" y="138" font-size="11" fill="#5A6278" text-anchor="middle">energy meter at home</text></svg>',
        box: ['$E = P \\times t$', '1 kWh = 1 unit = 3.6 × 10⁶ J', 'units = power in kW × hours'],
        pts: ['A 100 W bulb for 10 hours uses 1 kWh, that is 1 unit.', 'Bill = units × rate per unit (₹).'] },
      { t: 'Domestic electric circuit', wide: true, given: 'Supply in India: alternating current at 220 V and 50 Hz',
        fig: '<svg viewBox="0 0 320 165" font-family="Plus Jakarta Sans, sans-serif"><path d="M20 30H300" stroke="#C23A3A" stroke-width="3"/><path d="M20 70H300" stroke="#0E1B3D" stroke-width="3"/><path d="M20 110H290V136" fill="none" stroke="#1F8B5C" stroke-width="3"/>' +
          '<g font-size="11" font-weight="700"><text x="20" y="22" fill="#C23A3A">live</text><text x="20" y="62" fill="#0E1B3D">neutral</text><text x="20" y="102" fill="#1F8B5C">earth</text></g>' +
          '<rect x="58" y="22" width="34" height="16" rx="3" fill="#FFF0E6" stroke="#C23A3A"/><text x="75" y="34" font-size="10" font-weight="700" fill="#C23A3A" text-anchor="middle">fuse</text>' +
          '<path d="M130 30V46M130 52V70" stroke="#0E1B3D" stroke-width="2"/><circle cx="130" cy="58" r="10" fill="url(#tsg-ball-or)"/><path d="M200 30V44M200 56V70" stroke="#0E1B3D" stroke-width="2"/><rect x="188" y="44" width="24" height="12" rx="2" fill="url(#tsg-face)" stroke="#0E3A8A"/>' +
          '<path d="M262 30V44M262 56V70" stroke="#0E1B3D" stroke-width="2"/><rect x="246" y="44" width="32" height="12" rx="2" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M276 56V110" stroke="#1F8B5C" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<path d="M276 136H304L298 148H282Z" fill="#9AA3B5" stroke="#5A6278"/><g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="130" y="88">bulb</text><text x="200" y="88">heater</text><text x="250" y="88">iron</text><text x="250" y="160">earth plate</text></g>' +
          '<text x="140" y="140" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">all appliances in parallel</text></svg>',
        cap: 'Older Indian wiring colours: red live, black neutral, green earth.',
        pts: ['Fuse and switch go in the <b>live</b> wire.', 'Appliances are in <b>parallel</b>, so each gets the full 220 V and has its own switch.', 'The <b>earth</b> wire joins metal bodies to the ground, so a leak cannot shock you.', '<b>Overloading</b>: too many appliances on one circuit. <b>Short circuit</b>: live and neutral touch.'] },
      { t: 'LED bulb and LED television', given: 'LED: light-emitting diode',
        fig: '<svg viewBox="0 0 240 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M84 92V128M104 92V118" stroke="#9AA3B5" stroke-width="3"/><rect x="74" y="86" width="40" height="8" rx="2" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<path d="M76 86V56a18 18 0 0 1 36 0V86Z" fill="url(#tsg-glass)" stroke="#C24E00" filter="url(#tsg-shadow)"/><path d="M76 86V56a18 18 0 0 1 36 0V86Z" fill="#FF6B0A" opacity=".25"/>' +
          '<text x="80" y="134" font-size="10.5" fill="#0E1B3D" text-anchor="end">+ long leg</text><text x="108" y="134" font-size="10.5" fill="#0E1B3D">− short leg</text>' +
          '<path d="M150 60H166M186 60H202" stroke="#0E1B3D" stroke-width="2"/><path d="M166 48V72L186 60Z" fill="#0E3A8A"/><path d="M186 48V72" stroke="#0E1B3D" stroke-width="2.4"/><path d="M176 42L188 28M184 46L196 32" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/><text x="176" y="94" font-size="11" fill="#5A6278" text-anchor="middle">LED symbol</text></svg>',
        pts: ['Gives light when current flows through it the right way round.', 'Uses much less power and gives off little heat.', 'Lasts long and has no mercury.', 'LED televisions use LEDs to light the screen, so they are thin and use less power.'] }
    ] }
  ],
  tricks: [
    'Stretch a wire to n times its length: its resistance becomes n² times (the volume stays the same).',
    'n equal resistors R: in series nR, in parallel R ÷ n, so series ÷ parallel = n².',
    'Two in parallel: product over sum. Two equal ones give half.',
    'Bulbs on the same voltage: more watts means less resistance.',
    'Two bulbs in series: the lower-watt bulb glows brighter (larger R, same I).'
  ],
  tips: [
    'Write the formula, put in the numbers with units, then give the answer with its unit.',
    'Change minutes and hours to seconds for H = I²Rt; keep hours for kWh.',
    'In a mixed circuit, solve the parallel part first, then add the series part.',
    'Label every resistor, the cell terminals, the ammeter and the voltmeter in diagrams.'
  ],
  mist: [
    'Adding parallel resistances like series ones.',
    'Stopping at 1/Rp and forgetting to turn it over.',
    'Using watts instead of kilowatts when working out units.',
    'Putting the fuse or switch in the neutral wire.',
    'Joining the voltmeter in series or the ammeter in parallel.'
  ]
};
