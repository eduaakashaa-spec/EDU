/* Science Studio (TN Class 10), Unit 5: Acoustics. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u5',
  sub: 'Sound as a longitudinal wave, the hearing ranges, the speed of sound and what changes it, reflection, echo and SONAR, and the Doppler effect, with every formula boxed.',
  parts: [
    { h: 'Part A: Sound as a wave', panels: [
      { t: 'Sound is a longitudinal wave', given: 'Compression: particles crowded (high pressure). Rarefaction: particles spread out (low pressure)',
        fig: '<svg viewBox="0 0 290 150" font-family="Plus Jakarta Sans, sans-serif">' +
          '<path d="M14 44V100a10 10 0 0 0 20 0V44h-5V100a5 5 0 0 1 -10 0V44Z" fill="url(#tsg-metal)" stroke="#5A6278" filter="url(#tsg-shadow)"/><rect x="21" y="110" width="6" height="30" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<g stroke="#0E3A8A" stroke-width="2"><path d="M56 44V104M60.4 44V104M65.9 44V104M73.1 44V104M82.1 44V104M92.4 44V104M103.1 44V104M113.1 44V104M121.5 44V104M128.1 44V104M133.1 44V104M137.4 44V104M142.1 44V104M148.1 44V104M155.9 44V104"/>' +
          '<path d="M165.4 44V104M176 44V104M186.6 44V104M196.1 44V104M203.9 44V104M209.9 44V104M214.6 44V104M218.9 44V104M223.9 44V104M230.5 44V104M238.9 44V104M248.9 44V104M259.6 44V104M269.9 44V104"/></g>' +
          '<g font-size="12.5" font-weight="800" text-anchor="middle"><text x="137" y="36" fill="#C24E00">C</text><text x="217" y="36" fill="#C24E00">C</text><text x="97" y="36" fill="#1F8B5C">R</text><text x="177" y="36" fill="#1F8B5C">R</text></g>' +
          '<path d="M177 118H140" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><path d="M177 118H214" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><text x="177" y="136" font-size="13" font-weight="700" fill="#0E1B3D" text-anchor="middle">λ</text>' +
          '<text x="24" y="30" font-size="10.5" fill="#5A6278" text-anchor="middle">fork</text><path d="M58 140H116" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="62" y="132" font-size="10.5" fill="#C24E00">wave travels</text></svg>',
        cap: 'The lines are layers of air. λ is the distance from one compression to the next.',
        box: ['Sound needs a medium; it cannot travel through a vacuum.', 'Particles vibrate <b>along</b> the direction the wave travels.'],
        pts: ['A vibrating body (tuning fork) makes compressions and rarefactions.', 'Particles only vibrate about their places; they do not travel to your ear.'] },
      { t: 'Longitudinal and transverse waves',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M12 72H248" stroke="#5A6278" stroke-dasharray="4 3"/>' +
          '<path d="M20 72Q47.5 4 75 72T130 72T185 72T240 72" fill="none" stroke="#0E3A8A" stroke-width="2.6"/>' +
          '<circle cx="157.5" cy="38" r="7" fill="url(#tsg-ball-or)"/><path d="M174 40V64" stroke="#C24E00" stroke-width="1.6" marker-end="url(#tsa-or)"/><path d="M174 40V16" stroke="#C24E00" stroke-width="1.6" marker-end="url(#tsa-or)"/>' +
          '<text x="40" y="34" font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="end">crest</text><text x="102.5" y="124" font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="middle">trough</text>' +
          '<text x="182" y="30" font-size="10.5" fill="#C24E00">particle</text><text x="182" y="43" font-size="10.5" fill="#C24E00">up, down</text>' +
          '<path d="M150 138H228" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="142" y="142" font-size="10.5" fill="#0E3A8A" text-anchor="end">wave travels</text></svg>',
        cap: 'A transverse wave on a stretched string.',
        head: ['', 'Longitudinal', 'Transverse'],
        rows: [['Particles vibrate', 'along the direction of travel', 'at right angles to it'], ['Made of', 'compressions, rarefactions', 'crests, troughs'], ['Example', 'sound in air', 'wave on a string']],
        pts: ['Sound in air is always longitudinal; in solids both kinds can travel.'] },
      { t: 'Wavelength, frequency, amplitude', given: '$v$ = speed, $n$ = frequency (Hz), $\\lambda$ = wavelength (m), $T$ = time period (s)',
        fig: '<svg viewBox="0 0 270 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M24 140V12" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M22 75H258" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<path d="M24 75Q51.5 3 79 75T134 75T189 75T244 75" fill="none" stroke="#FF6B0A" stroke-width="2.6"/>' +
          '<path d="M51.5 74V44" stroke="#0E3A8A" stroke-width="1.6" marker-end="url(#tsa-navy)"/><text x="44" y="64" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="end">a</text>' +
          '<path d="M106.5 116V130M216.5 116V130" stroke="#5A6278"/><path d="M161.5 124H108" stroke="#0E1B3D" stroke-width="1.4" marker-end="url(#tsa-navy)"/><path d="M161.5 124H215" stroke="#0E1B3D" stroke-width="1.4" marker-end="url(#tsa-navy)"/><text x="161.5" y="142" font-size="13" font-weight="800" fill="#0E1B3D" text-anchor="middle">λ</text>' +
          '<text x="30" y="14" font-size="10.5" fill="#5A6278">displacement</text><text x="256" y="66" font-size="10.5" fill="#5A6278" text-anchor="end">distance</text></svg>',
        box: ['$v = n\\lambda$', '$T = \\dfrac{1}{n}$, so $v = \\dfrac{\\lambda}{T}$'],
        pts: ['Amplitude decides <b>loudness</b>; frequency decides <b>pitch</b>.', 'Frequency is fixed by the source: in a new medium only v and λ change.', '512 Hz at 340 m/s: λ = 340 ÷ 512 = 0.664 m.'] },
      { t: 'Hearing ranges', wide: true, given: 'Sound waves are grouped by their frequency',
        fig: '<svg viewBox="0 0 300 130" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M10 58L20 50H290L280 58Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M280 58L290 50V80L280 88Z" fill="url(#tsg-side)" stroke="#0E3A8A"/>' +
          '<rect x="10" y="58" width="74" height="30" fill="#9AA3B5"/><rect x="84" y="58" width="116" height="30" fill="#1F8B5C"/><rect x="200" y="58" width="80" height="30" fill="#0E3A8A"/></g>' +
          '<g font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle"><text x="47" y="77" font-size="11">infrasonic</text><text x="142" y="77">audible</text><text x="240" y="77" font-size="11">ultrasonic</text></g>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="84" y="104">20 Hz</text><text x="200" y="104">20 kHz</text></g><path d="M84 88V94M200 88V94" stroke="#0E1B3D" stroke-width="1.6"/>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="47" y="40">earthquakes</text><text x="142" y="40">human ear</text><text x="242" y="40">bats, dolphins</text></g>' +
          '<path d="M30 120H150" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="160" y="124" font-size="10.5" fill="#C24E00">frequency rises</text></svg>',
        head: ['Kind', 'Frequency', 'Heard by'],
        rows: [['Infrasonic', 'below 20 Hz', 'not by us (made by earthquakes, some large animals)'], ['Audible (sonic)', '20 Hz to 20,000 Hz', 'a healthy human ear'], ['Ultrasonic', 'above 20 kHz', 'bats, dolphins, dogs; not us']],
        pts: ['Infra is under, ultra is over, like infrared and ultraviolet.', '<b>Supersonic</b> is a speed faster than sound, not a frequency.'] },
      { t: 'Uses of ultrasound', given: 'Very short wavelength: a narrow beam that reflects well, even off small objects',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><path d="M14 60Q26 44 38 56Q44 50 50 56Q62 44 74 60Q66 62 62 72Q56 64 50 70Q44 74 38 70Q32 64 26 72Q22 62 14 60Z" fill="#0E1B3D" filter="url(#tsg-shadow)"/>' +
          '<path d="M80 50H200" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/><path d="M200 74H82" stroke="#1F8B5C" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#tsa-green)"/>' +
          '<ellipse cx="226" cy="62" rx="9" ry="5" fill="url(#tsg-ball-grey)"/><ellipse cx="222" cy="55" rx="6" ry="3" fill="#CFE8FA" stroke="#5A6278"/><ellipse cx="230" cy="55" rx="6" ry="3" fill="#CFE8FA" stroke="#5A6278"/>' +
          '<text x="140" y="42" font-size="11.5" font-weight="700" fill="#C24E00" text-anchor="middle">ultrasound sent</text><text x="140" y="92" font-size="11.5" font-weight="700" fill="#1F8B5C" text-anchor="middle">echo comes back</text>' +
          '<g font-size="11" fill="#5A6278" text-anchor="middle"><text x="44" y="94">bat</text><text x="226" y="84">insect</text></g><text x="130" y="120" font-size="10.5" fill="#0E3A8A" text-anchor="middle">bats find their way and food by echoes</text></svg>',
        box: ['SONAR: depth of the sea, submarines, shoals of fish', 'Ultrasonography: internal organs, baby in the womb', 'Echocardiography: images of the heart'],
        pts: ['Also used to clean small parts and to find cracks in metal blocks.', 'Bats, dolphins and dogs hear ultrasound; we cannot.'] }
    ] },
    { h: 'Part B: Speed of sound', panels: [
      { t: 'Speed in solids, liquids, gases', given: 'Closely packed, strongly bound particles pass the vibration on fastest',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="22" y="58" width="52" height="52" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M22 58L32 48H84L74 58Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M74 58L84 48V100L74 110Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g fill="url(#tsg-ball-grey)"><circle cx="31" cy="67" r="5"/><circle cx="42" cy="67" r="5"/><circle cx="53" cy="67" r="5"/><circle cx="64" cy="67" r="5"/><circle cx="31" cy="78" r="5"/><circle cx="42" cy="78" r="5"/><circle cx="53" cy="78" r="5"/><circle cx="64" cy="78" r="5"/><circle cx="31" cy="89" r="5"/><circle cx="42" cy="89" r="5"/><circle cx="53" cy="89" r="5"/><circle cx="64" cy="89" r="5"/><circle cx="31" cy="100" r="5"/><circle cx="42" cy="100" r="5"/><circle cx="53" cy="100" r="5"/><circle cx="64" cy="100" r="5"/></g>' +
          '<ellipse cx="150" cy="110" rx="32" ry="7" fill="#7DBBE8" stroke="#0E3A8A"/><rect x="118" y="70" width="64" height="40" fill="url(#tsg-water)"/><ellipse cx="150" cy="70" rx="32" ry="7" fill="#CFE8FA" stroke="#5A6278"/><rect x="118" y="46" width="64" height="64" fill="url(#tsg-glass)" opacity=".35"/><path d="M118 46V110M182 46V110" stroke="#5A6278" stroke-width="1.4"/><ellipse cx="150" cy="46" rx="32" ry="7" fill="none" stroke="#5A6278" stroke-width="1.4"/>' +
          '<g fill="url(#tsg-ball)"><circle cx="132" cy="82" r="4.5"/><circle cx="150" cy="86" r="4.5"/><circle cx="168" cy="80" r="4.5"/><circle cx="140" cy="98" r="4.5"/><circle cx="160" cy="100" r="4.5"/></g>' +
          '<ellipse cx="250" cy="110" rx="32" ry="7" fill="#DCE6F7" stroke="#5A6278"/><rect x="218" y="46" width="64" height="64" fill="url(#tsg-glass)" opacity=".45"/><path d="M218 46V110M282 46V110" stroke="#5A6278" stroke-width="1.4"/><ellipse cx="250" cy="46" rx="32" ry="7" fill="#F3F7FE" stroke="#5A6278" stroke-width="1.4"/>' +
          '<g fill="url(#tsg-ball-or)"><circle cx="232" cy="66" r="3.5"/><circle cx="266" cy="76" r="3.5"/><circle cx="240" cy="98" r="3.5"/></g>' +
          '<g font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="50" y="132">solid</text><text x="150" y="132">liquid</text><text x="250" y="132">gas</text></g>' +
          '<g font-size="10.5" fill="#C24E00" text-anchor="middle"><text x="50" y="146">fastest</text><text x="150" y="146">water ~1500 m/s</text><text x="250" y="146">air 331 m/s</text></g><text x="150" y="20" font-size="11" fill="#0E3A8A" text-anchor="middle">speed of sound falls from left to right</text></svg>',
        cap: 'Air value at 0 °C.',
        box: ['Fastest in solids, then liquids, slowest in gases', 'No sound in a vacuum'],
        pts: ['Ear on a railway rail: you hear the train in the rail first.', 'We see lightning before we hear thunder: light is far faster.'] },
      { t: 'What changes the speed in a gas', given: '$d$ = density, $T$ = absolute temperature in kelvin',
        head: ['Factor', 'Effect on the speed'],
        rows: [['Density higher', 'slower: $v \\propto \\dfrac{1}{\\sqrt{d}}$'], ['Temperature higher', 'faster: $v \\propto \\sqrt{T}$'], ['Humidity higher', 'faster (humid air is less dense)'], ['Pressure (same temperature)', 'no change']],
        pts: ['Pressure has no effect because density changes in the same ratio.', 'Water vapour is lighter than air, so humid air is <b>less</b> dense.', 'Sound is faster on a hot, humid day.'] },
      { t: 'Temperature and speed: the sums', given: '$v_0$ = speed at 0 °C = 331 m/s, $T$ in °C for the first rule, in kelvin for the second',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M40 140V14" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M38 135H246" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<path d="M40 130.8L220 27.6" stroke="#FF6B0A" stroke-width="3"/><path d="M40 53.4H175V135" fill="none" stroke="#0E3A8A" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="175" cy="53.4" r="4.5" fill="url(#tsg-ball)"/><circle cx="40" cy="130.8" r="3.5" fill="#0E1B3D"/>' +
          '<g font-size="11" fill="#0E1B3D" text-anchor="end"><text x="35" y="134">331</text><text x="35" y="57">349.3</text></g><text x="175" y="151" font-size="11" fill="#0E1B3D" text-anchor="middle">30</text><text x="40" y="151" font-size="11" fill="#0E1B3D" text-anchor="middle">0</text>' +
          '<text x="48" y="18" font-size="11.5" font-weight="700" fill="#0E1B3D">v (m/s)</text><text x="244" y="152" font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="end">T (°C)</text>' +
          '<text x="122" y="126" font-size="10.5" font-weight="700" fill="#C24E00" text-anchor="middle">0.61 m/s per °C</text></svg>',
        box: ['$v_{T} = v_{0} + 0.61\\,T$', '$\\dfrac{v_2}{v_1} = \\sqrt{\\dfrac{T_2}{T_1}}$ (kelvin)'],
        pts: ['At 30 °C: 331 + 0.61 × 30 = 349.3 m/s.', '300 m/s at 27 °C becomes 300 × √(400 ÷ 300) = 346.4 m/s at 127 °C.', 'Add 273 before using the square-root rule.'] }
    ] },
    { h: 'Part C: Reflection, echo and SONAR', panels: [
      { t: 'Laws of reflection of sound',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M40 16L50 8H250L240 16Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><rect x="40" y="16" width="200" height="10" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M240 16L250 8V18L240 26Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<path d="M140 26V88" stroke="#5A6278" stroke-dasharray="4 3"/><text x="140" y="100" font-size="10.5" fill="#5A6278" text-anchor="middle">normal</text>' +
          '<path d="M70 120L124 48M210 120L156 48" stroke="#E8DFC8" stroke-width="14" stroke-linecap="round"/>' +
          '<path d="M66 125L136 31" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><path d="M142 28L212 121" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<text x="124" y="66" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">i</text><text x="156" y="66" font-size="13" font-weight="800" fill="#0E3A8A" text-anchor="middle">r</text>' +
          '<rect x="136" y="106" width="8" height="42" fill="url(#tsg-metal)" stroke="#5A6278"/><text x="150" y="146" font-size="10.5" fill="#5A6278">screen</text>' +
          '<circle cx="58" cy="134" r="10" fill="#FBF7EE" stroke="#0E3A8A" stroke-width="2"/><path d="M58 134V127M58 134H63" stroke="#0E3A8A" stroke-width="1.6"/><text x="58" y="157" font-size="10.5" fill="#0E1B3D" text-anchor="middle">clock</text>' +
          '<path d="M216 128q12 -4 14 8q2 12 -10 14" fill="none" stroke="#0E3A8A" stroke-width="2.4"/><text x="236" y="157" font-size="10.5" fill="#0E1B3D" text-anchor="middle">ear</text></svg>',
        cap: 'The tick is loudest when angle i equals angle r.',
        box: ['$\\angle i = \\angle r$ (measured from the normal)', 'Incident sound, reflected sound and the normal lie in one plane.'],
        pts: ['Sound needs a large, hard reflector (its wavelength is long).', 'Denser boundary (wall): a compression returns as a compression.', 'Rarer boundary (open end of a pipe): a compression returns as a rarefaction.'] },
      { t: 'Multiple reflection at work',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M20 130V60Q140 0 260 60V130" fill="none" stroke="#0E3A8A" stroke-width="3"/><path d="M14 130H266" stroke="#5A6278" stroke-width="2"/>' +
          '<text x="140" y="22" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">curved ceiling</text>' +
          '<path d="M46 98L108 34" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/><path d="M110 33L206 116" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/>' +
          '<path d="M50 100L168 34" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/><path d="M170 33L240 114" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/>' +
          '<circle cx="40" cy="100" r="8" fill="url(#tsg-ball-or)"/><path d="M40 108V128" stroke="#0E1B3D" stroke-width="2.4"/>' +
          '<g fill="url(#tsg-face)" stroke="#0E3A8A"><rect x="196" y="120" width="14" height="10"/><rect x="216" y="120" width="14" height="10"/><rect x="236" y="120" width="14" height="10"/></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="44" y="145">speaker</text><text x="222" y="145">audience</text></g></svg>',
        cap: 'A curved ceiling spreads sound evenly to every seat.',
        pts: ['<b>Megaphone</b> and horn: send sound forward in one direction.', '<b>Stethoscope</b>: heartbeat reaches the ears by reflections in the tube.', '<b>Concert halls</b>: curved ceilings and a sound board behind the speaker.', '<b>Whispering gallery</b>: Gol Gumbaz, Karnataka; a whisper travels round the curved wall.'] },
      { t: 'Echo', given: '$d$ = distance of the reflector, $v$ = speed of sound, $t$ = time for the echo',
        fig: '<svg viewBox="0 0 280 145" font-family="Plus Jakarta Sans, sans-serif"><path d="M8 110H272" stroke="#5A6278" stroke-width="2"/><path d="M216 110L222 34L238 24L258 30L270 110Z" fill="url(#tsg-paper)" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<circle cx="36" cy="44" r="9" fill="url(#tsg-ball-or)"/><path d="M36 53V84M36 84L26 108M36 84L46 108M36 62L50 56M36 62L52 64" fill="none" stroke="#0E1B3D" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M62 56H210" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/><path d="M210 76H62" stroke="#1F8B5C" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#tsa-green)"/>' +
          '<text x="136" y="48" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">sound: d</text><text x="136" y="92" font-size="11" font-weight="700" fill="#1F8B5C" text-anchor="middle">echo: d back</text>' +
          '<path d="M127 124H38" stroke="#0E3A8A" stroke-width="1.6" marker-end="url(#tsa-navy)"/><path d="M127 124H216" stroke="#0E3A8A" stroke-width="1.6" marker-end="url(#tsa-navy)"/><text x="127" y="140" font-size="11.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">distance d</text><text x="243" y="104" font-size="10.5" fill="#5A6278" text-anchor="middle">cliff</text></svg>',
        box: ['$2d = vt$, so $d = \\dfrac{vt}{2}$', 'Minimum distance $= \\dfrac{344 \\times 0.1}{2} = 17.2$ m'],
        pts: ['Persistence of hearing: a sound stays in the brain for about 0.1 s.', 'Echo needs: reflector at least 17.2 m away, large and hard, loud sound.', 'Clap near a cliff, echo after 2 s at 340 m/s: d = 340 m.'] },
      { t: 'SONAR: depth of the sea', given: 'SONAR: sound navigation and ranging, using ultrasound',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="6" y="50" width="268" height="92" fill="url(#tsg-water)" opacity=".75"/><path d="M6 50q10 -5 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t8 0" fill="none" stroke="#0E3A8A" stroke-width="1.6"/>' +
          '<path d="M6 142q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t28 0V158H6Z" fill="url(#tsg-paper)" stroke="#5A6278"/>' +
          '<g filter="url(#tsg-shadow)"><path d="M86 38H196L182 56H100Z" fill="url(#tsg-metal)" stroke="#0E1B3D"/><rect x="124" y="22" width="38" height="16" fill="url(#tsg-face)" stroke="#0E3A8A"/></g>' +
          '<path d="M118 58L136 134" stroke="#FF6B0A" stroke-width="2.4" marker-end="url(#tsa-or)"/><path d="M146 136L164 60" stroke="#1F8B5C" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#tsa-green)"/>' +
          '<g font-size="12" font-weight="800" text-anchor="middle"><text x="108" y="74" fill="#C24E00">T</text><text x="176" y="74" fill="#1F8B5C">R</text></g>' +
          '<path d="M240 97V58" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><path d="M240 97V136" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><text x="248" y="102" font-size="12.5" font-weight="800" fill="#0E1B3D">d</text>' +
          '<text x="56" y="104" font-size="11.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">d = vt ÷ 2</text><text x="214" y="30" font-size="10.5" fill="#5A6278">ship</text><text x="28" y="155" font-size="10.5" fill="#0E1B3D">sea bed</text></svg>',
        cap: 'T: transmitter sends ultrasound. R: receiver picks up the echo after time t.',
        box: ['Depth $d = \\dfrac{vt}{2}$, $v$ = speed in sea water', 'Echo after 4 s at 1500 m/s: $d = \\dfrac{1500 \\times 4}{2} = 3000$ m'],
        pts: ['Also finds submarines and shoals of fish.', 'Use the speed of sound in water (about 1500 m/s), not in air.'] }
    ] },
    { h: 'Part D: Doppler effect', panels: [
      { t: 'The Doppler effect', given: 'Change in the apparent frequency heard, due to relative motion of the source and the listener',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><g fill="none" stroke="#0E3A8A" stroke-width="1.6"><circle cx="100" cy="75" r="60"/><circle cx="110" cy="75" r="45"/><circle cx="120" cy="75" r="30"/><circle cx="130" cy="75" r="15"/></g>' +
          '<circle cx="140" cy="75" r="9" fill="url(#tsg-ball-or)"/><text x="140" y="79" font-size="10" font-weight="800" fill="#fff" text-anchor="middle">S</text><path d="M150 118H186" stroke="#C24E00" stroke-width="2" marker-end="url(#tsa-or)"/><text x="194" y="122" font-size="10.5" fill="#C24E00">S moves</text>' +
          '<circle cx="226" cy="75" r="9" fill="url(#tsg-ball-gr)"/><text x="226" y="79" font-size="10" font-weight="800" fill="#fff" text-anchor="middle">A</text><circle cx="20" cy="75" r="9" fill="url(#tsg-ball)"/><text x="20" y="79" font-size="10" font-weight="800" fill="#fff" text-anchor="middle">B</text>' +
          '<text x="256" y="50" font-size="10.5" font-weight="700" fill="#1F8B5C" text-anchor="end">A: higher pitch</text><text x="6" y="142" font-size="10.5" font-weight="700" fill="#0E3A8A">B: lower pitch</text></svg>',
        cap: 'Waves crowd ahead of a moving source (shorter λ) and stretch behind it.',
        box: ['Coming closer: pitch rises', 'Moving apart: pitch falls'],
        pts: ['Ambulance siren: high pitch coming, low pitch going.', 'The real frequency of the source does not change.', 'Named after Christian Johann Doppler, an Austrian physicist.'] },
      { t: 'Doppler formulas', wide: true, given: '$n$ = real frequency, $n^{\\prime}$ = apparent frequency, $v$ = speed of sound, $v_S$ = speed of the source, $v_L$ = speed of the listener',
        fig: '<svg viewBox="0 0 320 110" font-family="Plus Jakarta Sans, sans-serif"><path d="M70 60H250" stroke="#5A6278" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#tsa-navy)"/><text x="160" y="52" font-size="11" fill="#5A6278" text-anchor="middle">sound travels from S to L</text>' +
          '<circle cx="50" cy="60" r="13" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><text x="50" y="65" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">S</text>' +
          '<circle cx="270" cy="60" r="13" fill="url(#tsg-ball-gr)" filter="url(#tsg-shadow)"/><text x="270" y="65" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">L</text>' +
          '<path d="M36 26H92" stroke="#C24E00" stroke-width="2.2" marker-end="url(#tsa-or)"/><text x="100" y="30" font-size="11.5" font-weight="700" fill="#C24E00">vS towards L</text>' +
          '<path d="M284 94H228" stroke="#1F8B5C" stroke-width="2.2" marker-end="url(#tsa-green)"/><text x="210" y="98" font-size="11.5" font-weight="700" fill="#1F8B5C" text-anchor="end">vL towards S</text></svg>',
        head: ['Case', 'Apparent frequency'],
        rows: [['Source towards listener (at rest)', '$n^{\\prime} = \\dfrac{v}{v - v_S}\\,n$'], ['Source away from listener', '$n^{\\prime} = \\dfrac{v}{v + v_S}\\,n$'], ['Listener towards source (at rest)', '$n^{\\prime} = \\dfrac{v + v_L}{v}\\,n$'], ['Listener away from source', '$n^{\\prime} = \\dfrac{v - v_L}{v}\\,n$'], ['Both towards each other', '$n^{\\prime} = \\dfrac{v + v_L}{v - v_S}\\,n$'], ['Both away from each other', '$n^{\\prime} = \\dfrac{v - v_L}{v + v_S}\\,n$']],
        pts: ['$v_S$ goes in the denominator, $v_L$ in the numerator.', 'Wind of speed W along the sound: use $v + W$; against it: $v - W$.', '500 Hz source at 30 m/s towards you, v = 330 m/s: n′ = 330 ÷ 300 × 500 = 550 Hz.'] },
      { t: 'No Doppler effect, and uses',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><circle cx="130" cy="72" r="54" fill="none" stroke="#0E3A8A" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M130 72H174" stroke="#5A6278" stroke-width="1.4"/><text x="150" y="66" font-size="11.5" font-weight="700" fill="#5A6278" text-anchor="middle">r</text>' +
          '<circle cx="130" cy="72" r="11" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><text x="130" y="76" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">S</text>' +
          '<circle cx="184" cy="72" r="10" fill="url(#tsg-ball-gr)"/><text x="184" y="76" font-size="10.5" font-weight="800" fill="#fff" text-anchor="middle">L</text><path d="M200 70V34" stroke="#1F8B5C" stroke-width="2" marker-end="url(#tsa-green)"/>' +
          '<text x="130" y="144" font-size="11" fill="#0E3A8A" text-anchor="middle">distance r stays the same</text></svg>',
        cap: 'L moves in a circle round S: no change in pitch.',
        pts: ['No effect when both are at rest, or move with the same velocity in the same direction.', 'No effect when the motion is at right angles to the line joining them, or in a circle round each other.', 'Uses: police speed guns, RADAR and SONAR (speed of aircraft and submarines), tracking satellites.'] }
    ] }
  ],
  tricks: [
    'Very nice lambs: v = nλ. Know any two, find the third.',
    'There and back, divide by two: every echo and SONAR sum is d = vt ÷ 2.',
    'One tenth of a second gives 17.2 m: 344 × 0.1 ÷ 2.',
    'Hot air hurries: 0.61 m/s faster for every degree Celsius.',
    'Doppler: closer means higher, apart means lower. Approaching source makes the denominator smaller (v − vS).'
  ],
  tips: [
    'Draw the longitudinal wave with C, R and λ marked: easy diagram marks.',
    'In every sum write the formula, the given values with units, then the answer with its unit.',
    'For a Doppler sum, first decide who moves and whether they come closer or move apart, then pick the formula.',
    'Learn the audible range, the 17.2 m rule and two uses of ultrasound word for word: they come as one-mark questions.',
    'For the 4-mark difference between longitudinal and transverse waves, give at least three points.'
  ],
  mist: [
    'Measuring λ from a compression to the next rarefaction: that is only half a wavelength.',
    'Forgetting to divide by 2 in echo sums, or using the speed in air for SONAR in water.',
    'Putting °C into the square-root rule instead of kelvin.',
    'Writing the audible range as 20 Hz to 2000 Hz; the top is 20,000 Hz.',
    'Putting $v_S$ in the numerator, or using a plus sign for a source that comes closer.',
    'Saying humid air is denser than dry air; it is less dense, so sound is faster.'
  ]
};
