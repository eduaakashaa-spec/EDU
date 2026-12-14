/* Science Studio (TN Class 10), Unit 2: Optics. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u2',
  sub: 'Refraction and Snell’s law, dispersion, scattering, convex and concave lenses with their ray diagrams, the lens formula and power, the human eye and its defects, and microscopes and telescopes.',
  parts: [
    { h: 'Part A: Refraction, dispersion and scattering', panels: [
      { t: 'Refraction and Snell’s law', given: '$i$ = angle of incidence, $r$ = angle of refraction (both from the normal), $\\mu$ = refractive index, $c$ and $v$ = speed of light in vacuum and in the medium',
        fig: '<svg viewBox="0 0 260 165" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="60" y="55" width="170" height="60" fill="url(#tsg-glass)" stroke="#5A6278"/><path d="M60 55L74 45H244L230 55Z" fill="#EAF3FC" stroke="#5A6278"/><path d="M230 55L244 45V105L230 115Z" fill="#BFD6EE" stroke="#5A6278"/></g>' +
          '<path d="M120 20V140M154.5 95V142" stroke="#0E3A8A" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<line x1="75" y1="15" x2="99" y2="36.3" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><path d="M99 36.3L120 55L154.5 115L199.5 155" fill="none" stroke="#FF6B0A" stroke-width="2"/><line x1="120" y1="55" x2="137" y2="84.6" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="154.5" y1="115" x2="180" y2="137.7" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="12.5" font-weight="800" fill="#C24E00"><text x="108" y="42">i</text><text x="124" y="82">r</text></g>' +
          '<g font-size="10.5" fill="#5A6278"><text x="126" y="24">normal</text><text x="200" y="28">air</text><text x="196" y="92" font-weight="700" fill="#0E3A8A">glass</text><text x="30" y="140">air</text></g>' +
          '<g font-size="10" fill="#0E1B3D"><text x="8" y="44">incident ray</text><text x="66" y="96">refracted</text><text x="66" y="108">ray</text><text x="180" y="158" text-anchor="end">emergent ray</text></g></svg>',
        box: ['$\\dfrac{\\sin i}{\\sin r} = \\dfrac{\\mu_2}{\\mu_1}$; from air: $\\dfrac{\\sin i}{\\sin r} = \\mu$', '$\\mu = \\dfrac{c}{v}$ (no unit)'],
        pts: ['Rarer to denser (air to glass): bends <b>towards</b> the normal. Denser to rarer: <b>away</b> from it.', 'The incident ray, the refracted ray and the normal lie in the same plane.', 'μ: water 1.33, kerosene 1.44, glass 1.5, diamond 2.42. c = 3 × 10⁸ m s⁻¹.'] },
      { t: 'Dispersion of light', given: 'Splitting of white light into its seven colours',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M140 20L80 130H200Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.4" filter="url(#tsg-shadow)"/>' +
          '<line x1="14" y1="95" x2="62" y2="85" stroke="#5A6278" stroke-width="2.4" marker-end="url(#tsa-navy)"/><path d="M62 85L110 75" stroke="#5A6278" stroke-width="2.4"/>' +
          '<path d="M110 75L168.8 72.8L272 92" fill="none" stroke="#D62828" stroke-width="1.8"/><path d="M110 75L170.2 75.4L270.3 101.7" fill="none" stroke="#FF8A1E" stroke-width="1.8"/><path d="M110 75L171.6 77.9L268.7 111.3" fill="none" stroke="#E8C21C" stroke-width="1.8"/><path d="M110 75L173 80.5L267 121" fill="none" stroke="#1F8B5C" stroke-width="1.8"/><path d="M110 75L174.4 83.1L265.3 130.7" fill="none" stroke="#1E73E8" stroke-width="1.8"/><path d="M110 75L175.8 85.6L263.7 140.3" fill="none" stroke="#3F3FBF" stroke-width="1.8"/><path d="M110 75L177.2 88.2L262 150" fill="none" stroke="#7B2FBE" stroke-width="1.8"/>' +
          '<g font-size="11" font-weight="700"><text x="14" y="114" fill="#5A6278">white light</text><text x="240" y="80" fill="#D62828">red</text><text x="230" y="157" fill="#7B2FBE" text-anchor="end">violet</text><text x="140" y="120" fill="#0E3A8A" text-anchor="middle">prism</text></g></svg>',
        cap: 'Red is bent the least, so it is at the top of the spectrum; violet is bent the most.',
        box: ['VIBGYOR: violet, indigo, blue, green, yellow, orange, red', 'violet (about 400 nm) bends most; red (about 700 nm) bends least'],
        pts: ['Glass has a slightly different refractive index for each colour (wavelength).', 'In vacuum all colours travel at the same speed.', '<b>Rainbow</b>: raindrops act as tiny prisms; seen opposite the sun after rain.'] },
      { t: 'Rayleigh scattering', given: 'Scattering by particles much smaller than the wavelength, such as the molecules of air',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><circle cx="30" cy="45" r="18" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><text x="30" y="80" font-size="10.5" fill="#5A6278" text-anchor="middle">sun</text>' +
          '<path d="M50 45H210" stroke="#FFE08A" stroke-width="7"/><line x1="214" y1="45" x2="268" y2="45" stroke="#D62828" stroke-width="2" marker-end="url(#tsa-red)"/><text x="240" y="34" font-size="10.5" font-weight="700" fill="#D62828" text-anchor="middle">red goes on</text>' +
          '<g stroke="#1E73E8" stroke-width="1.6"><line x1="95" y1="45" x2="86" y2="20" marker-end="url(#tsa-navy)"/><line x1="95" y1="45" x2="82" y2="70" marker-end="url(#tsa-navy)"/><line x1="150" y1="45" x2="164" y2="20" marker-end="url(#tsa-navy)"/><line x1="150" y1="45" x2="150" y2="94" marker-end="url(#tsa-navy)"/><line x1="205" y1="45" x2="198" y2="20" marker-end="url(#tsa-navy)"/><line x1="205" y1="45" x2="214" y2="70" marker-end="url(#tsa-navy)"/></g>' +
          '<g fill="#0E3A8A"><circle cx="95" cy="45" r="4"/><circle cx="150" cy="45" r="4"/><circle cx="205" cy="45" r="4"/></g><text x="222" y="88" font-size="10.5" fill="#0E3A8A" text-anchor="middle">air molecules</text>' +
          '<g fill="none" stroke="#0E1B3D" stroke-width="1.8"><circle cx="150" cy="106" r="6"/><path d="M150 112V130L144 144M150 130L156 144M142 118H158"/></g><text x="166" y="124" font-size="10.5" font-weight="700" fill="#1E73E8">you see blue</text>' +
          '<text x="62" y="128" font-size="12" font-weight="800" fill="#0E3A8A" text-anchor="middle">S ∝ 1/λ⁴</text></svg>',
        box: ['$S \\propto \\dfrac{1}{\\lambda^4}$', 'violet and blue are scattered most, red least', 'Violet is scattered even more than blue, but sunlight contains less violet and our eyes are more sensitive to blue, so the sky looks blue.'],
        pts: ['So the sky looks <b>blue</b> by day.', 'At sunrise and sunset light crosses a much thicker layer of air, the blue is scattered away, and the sun looks <b>red</b>.'] },
      { t: 'Types of scattering', given: 'Elastic: frequency unchanged. Inelastic: frequency changes',
        head: ['Type', 'Caused by', 'Example'],
        rows: [['Rayleigh', 'particles much smaller than λ (air molecules)', 'blue sky, red sunset'], ['Mie', 'particles equal to or larger than λ (dust, droplets)', 'white clouds'], ['Tyndall', 'colloidal particles', 'beam seen in a dusty room'], ['Raman (inelastic)', 'molecules of a liquid or gas', 'new lines in the scattered light']],
        pts: ['Rayleigh, Mie and Tyndall are <b>elastic</b>; only Raman scattering is <b>inelastic</b>.', 'Raman lines: <b>Stokes</b> lines have lower frequency, <b>anti-Stokes</b> lines higher. Sir C. V. Raman won the Nobel Prize in Physics in 1930.'] }
    ] },
    { h: 'Part B: Lenses and ray diagrams', panels: [
      { t: 'Parts of a lens', given: 'Convex lens: thick in the middle, converges light. Concave lens: thin in the middle, diverges light',
        fig: '<svg viewBox="0 0 300 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M10 72H290" stroke="#0E1B3D" stroke-width="1.4"/><path d="M150 22Q168 72 150 122Q132 72 150 22Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.4" filter="url(#tsg-shadow)"/>' +
          '<path d="M20 40H150L235 94.4M20 56H150L235 83.2M20 104H150L235 49.6" fill="none" stroke="#FF6B0A" stroke-width="1.6"/><g stroke="#FF6B0A" stroke-width="1.6"><line x1="20" y1="40" x2="80" y2="40" marker-end="url(#tsa-or)"/><line x1="20" y1="56" x2="80" y2="56" marker-end="url(#tsa-or)"/><line x1="20" y1="104" x2="80" y2="104" marker-end="url(#tsa-or)"/></g>' +
          '<g fill="#0E1B3D"><circle cx="50" cy="72" r="2.6"/><circle cx="100" cy="72" r="2.6"/><circle cx="150" cy="72" r="2.6"/><circle cx="200" cy="72" r="3" fill="#C23A3A"/><circle cx="250" cy="72" r="2.6"/></g>' +
          '<g font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="50" y="88">2F₁</text><text x="100" y="88">F₁</text><text x="160" y="88">O</text><text x="204" y="88" fill="#C23A3A">F₂</text><text x="252" y="88">2F₂</text></g>' +
          '<path d="M150 112V122M200 106V122" stroke="#5A6278" stroke-dasharray="2 2"/><line x1="153" y1="118" x2="197" y2="118" stroke="#0E3A8A" stroke-width="1.4" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/><text x="175" y="134" font-size="11.5" font-weight="800" fill="#0E3A8A" text-anchor="middle">f</text>' +
          '<text x="150" y="14" font-size="11" fill="#5A6278" text-anchor="middle">convex lens: parallel rays meet at F₂</text></svg>',
        box: ['O: optical centre (a ray through it goes straight on)', 'F: principal focus; $f$ = OF, the focal length', 'convex: $f$ positive; concave: $f$ negative'],
        pts: ['C₁, C₂: centres of curvature; the principal axis passes through them. Some diagrams mark them 2F₁ and 2F₂.', 'Aperture: the width of the lens.'] },
      { t: 'Ray diagram: convex lens', wide: true, given: 'Object AB between F₁ and 2F₁',
        fig: '<svg viewBox="0 0 320 170" font-family="Plus Jakarta Sans, sans-serif"><path d="M6 85H314" stroke="#0E1B3D" stroke-width="1.4"/><path d="M160 18Q180 85 160 152Q140 85 160 18Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.4" filter="url(#tsg-shadow)"/>' +
          '<g fill="none" stroke-width="1.6"><path d="M132 55H160L280 145" stroke="#0E3A8A"/><path d="M130 70L280 145" stroke="#1F8B5C"/><path d="M130 100L160 145H280" stroke="#C23A3A"/></g>' +
          '<g stroke-width="1.6"><line x1="100" y1="55" x2="132" y2="55" stroke="#0E3A8A" marker-end="url(#tsa-navy)"/><line x1="160" y1="55" x2="220" y2="100" stroke="#0E3A8A" marker-end="url(#tsa-navy)"/><line x1="100" y1="55" x2="130" y2="70" stroke="#1F8B5C" marker-end="url(#tsa-green)"/><line x1="160" y1="85" x2="220" y2="115" stroke="#1F8B5C" marker-end="url(#tsa-green)"/><line x1="100" y1="55" x2="130" y2="100" stroke="#C23A3A" marker-end="url(#tsa-red)"/><line x1="160" y1="145" x2="220" y2="145" stroke="#C23A3A" marker-end="url(#tsa-red)"/></g>' +
          '<line x1="100" y1="85" x2="100" y2="57" stroke="#0E1B3D" stroke-width="3" marker-end="url(#tsa-navy)"/><line x1="280" y1="85" x2="280" y2="143" stroke="#FF6B0A" stroke-width="3" marker-end="url(#tsa-or)"/>' +
          '<g fill="#0E1B3D"><circle cx="80" cy="85" r="2.4"/><circle cx="120" cy="85" r="2.4"/><circle cx="200" cy="85" r="2.4"/><circle cx="240" cy="85" r="2.4"/></g>' +
          '<g font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="80" y="100">2F₁</text><text x="114" y="100">F₁</text><text x="200" y="100">F₂</text><text x="240" y="100">2F₂</text><text x="100" y="47">A</text><text x="100" y="100">B</text><text x="280" y="160" fill="#C24E00">A′</text><text x="280" y="78" fill="#C24E00">B′</text></g><text x="165" y="80" font-size="11" font-weight="700" fill="#0E3A8A">O</text>' +
          '<g font-size="10" font-weight="800"><text x="140" y="50" fill="#0E3A8A">1</text><text x="222" y="133" fill="#1F8B5C">2</text><text x="196" y="140" fill="#C23A3A">3</text></g>' +
          '<text x="6" y="20" font-size="10.5" fill="#5A6278">object between F₁ and 2F₁</text><g font-size="11" font-weight="700" fill="#C24E00" text-anchor="end"><text x="316" y="26">image beyond 2F₂:</text><text x="316" y="40">real, inverted, enlarged</text></g></svg>',
        box: ['Ray 1: parallel to the axis, then through F₂', 'Ray 2: through O, goes straight on', 'Ray 3: through F₁, then parallel to the axis'],
        pts: ['Any two rays fix the image; draw arrows on every ray.', 'The three rays meet at A′, the top of the image.'] },
      { t: 'Convex lens: image for each position', wide: true, given: 'Where the image forms as the object moves towards the lens',
        head: ['Object at', 'Image at', 'Size', 'Nature'],
        rows: [['infinity', 'F₂', 'highly diminished, point-sized', 'real, inverted'], ['beyond 2F₁', 'between F₂ and 2F₂', 'diminished', 'real, inverted'], ['2F₁', '2F₂', 'same size', 'real, inverted'], ['between F₁ and 2F₁', 'beyond 2F₂', 'enlarged', 'real, inverted'], ['F₁', 'infinity', 'highly enlarged', 'real, inverted'], ['between F₁ and O', 'same side as the object', 'enlarged', 'virtual, erect']],
        pts: ['Only one position gives a virtual image: object between F₁ and O (magnifying glass).'] },
      { t: 'Ray diagram: concave lens', given: 'The image is always virtual, erect and diminished, between F₁ and O',
        fig: '<svg viewBox="0 0 300 170" font-family="Plus Jakarta Sans, sans-serif"><path d="M6 90H294" stroke="#0E1B3D" stroke-width="1.4"/><path d="M170 30L190 30Q176 90 190 150L170 150Q184 90 170 30Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.4" filter="url(#tsg-shadow)"/>' +
          '<path d="M115 40H180L220 6.7" fill="none" stroke="#0E3A8A" stroke-width="1.6"/><path d="M180 40L120 90" stroke="#0E3A8A" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M115 65L180 90L280 128.5" fill="none" stroke="#1F8B5C" stroke-width="1.6"/>' +
          '<g stroke-width="1.6"><line x1="50" y1="40" x2="115" y2="40" stroke="#0E3A8A" marker-end="url(#tsa-navy)"/><line x1="180" y1="40" x2="208" y2="16.7" stroke="#0E3A8A" marker-end="url(#tsa-navy)"/><line x1="50" y1="40" x2="115" y2="65" stroke="#1F8B5C" marker-end="url(#tsa-green)"/><line x1="180" y1="90" x2="240" y2="113.1" stroke="#1F8B5C" marker-end="url(#tsa-green)"/></g>' +
          '<line x1="50" y1="90" x2="50" y2="42" stroke="#0E1B3D" stroke-width="3" marker-end="url(#tsa-navy)"/><line x1="139" y1="90" x2="139" y2="74.5" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g fill="#0E1B3D"><circle cx="120" cy="90" r="2.4"/><circle cx="240" cy="90" r="2.4"/></g>' +
          '<g font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="120" y="106">F₁</text><text x="240" y="82">F₂</text><text x="50" y="33">A</text><text x="50" y="106">B</text><text x="168" y="106" text-anchor="end">O</text></g>' +
          '<text x="150" y="162" font-size="10.5" font-weight="700" fill="#C24E00" text-anchor="middle">image (orange): virtual, erect, diminished</text></svg>',
        box: ['Ray 1: parallel to the axis, then bends away as if it came from F₁', 'Ray 2: through O, goes straight on'],
        pts: ['Draw the backward extension of the bent ray as a dashed line to F₁.', 'Object at infinity: a point-sized image at F₁.'] },
      { t: 'Lens formula and sign convention', given: '$u$ = object distance, $v$ = image distance, $f$ = focal length, all measured from O; $h$, $h\'$ = heights of object and image',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M140 30Q154 75 140 120Q126 75 140 30Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.2"/>' +
          '<line x1="140" y1="75" x2="262" y2="75" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><line x1="140" y1="75" x2="18" y2="75" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><line x1="140" y1="75" x2="140" y2="14" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/><line x1="140" y1="75" x2="140" y2="136" stroke="#0E1B3D" stroke-width="1.6" marker-end="url(#tsa-navy)"/>' +
          '<g font-size="16" font-weight="800" text-anchor="middle"><text x="250" y="66" fill="#1F8B5C">+</text><text x="30" y="66" fill="#C23A3A">−</text><text x="154" y="24" fill="#1F8B5C">+</text><text x="154" y="136" fill="#C23A3A">−</text></g>' +
          '<line x1="20" y1="30" x2="76" y2="30" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="20" y="22" font-size="10.5" font-weight="700" fill="#C24E00">incident light</text>' +
          '<line x1="80" y1="75" x2="80" y2="50" stroke="#0E3A8A" stroke-width="2.4" marker-end="url(#tsa-navy)"/><text x="80" y="90" font-size="10.5" fill="#0E3A8A" text-anchor="middle">object</text><text x="146" y="90" font-size="11" font-weight="700" fill="#0E1B3D">O</text>' +
          '<g font-size="10" fill="#5A6278"><text x="200" y="92" text-anchor="middle">along the light</text><text x="40" y="112" text-anchor="middle">against</text></g></svg>',
        box: ['$\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$', '$m = \\dfrac{h\'}{h} = \\dfrac{v}{u}$'],
        pts: ['u is always negative; v is positive for a real image.', 'm negative: real and inverted. m positive: virtual and erect.', 'Lens maker’s formula: $\\dfrac{1}{f} = (\\mu - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$'] },
      { t: 'Power of a lens', given: '$P$ = power, $f$ = focal length in metres',
        fig: '<svg viewBox="0 0 280 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M8 75H130M140 75H272" stroke="#0E1B3D" stroke-width="1.2" stroke-dasharray="3 3"/>' +
          '<path d="M70 30Q96 75 70 120Q44 75 70 30Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.4" filter="url(#tsg-shadow)"/><path d="M180 30Q190 75 180 120Q170 75 180 30Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.4" filter="url(#tsg-shadow)"/>' +
          '<path d="M12 50H70L126 85M12 100H70L126 65M140 50H180L264 76.3M140 100H180L264 73.8" fill="none" stroke="#FF6B0A" stroke-width="1.6"/>' +
          '<g fill="#C23A3A"><circle cx="110" cy="75" r="3"/><circle cx="260" cy="75" r="3"/></g><g font-size="11" font-weight="700" fill="#C23A3A" text-anchor="middle"><text x="110" y="100">F</text><text x="258" y="100">F</text></g>' +
          '<g font-size="10" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="72" y="134">thick: f short, P large</text><text x="206" y="134">thin: f long, P small</text></g></svg>',
        box: ['$P = \\dfrac{1}{f}$ (f in metres)', 'unit: dioptre (D); 1 D is the power of a lens of focal length 1 m'],
        pts: ['Convex lens: positive power. Concave lens: negative power.', 'f = 25 cm = 0.25 m: P = 1 ÷ 0.25 = +4 D (convex).'] }
    ] },
    { h: 'Part C: The eye and optical instruments', panels: [
      { t: 'The human eye', wide: true, given: 'The eye lens forms a real, inverted image on the retina',
        fig: '<svg viewBox="0 0 320 170" font-family="Plus Jakarta Sans, sans-serif"><path d="M228 76L300 68V94L228 96Z" fill="url(#tsg-flesh)" stroke="#B5655A"/><circle cx="170" cy="85" r="62" fill="#F7FAFE" stroke="#0E3A8A" stroke-width="1.6" filter="url(#tsg-shadow)"/>' +
          '<path d="M199 34.8A58 58 0 0 1 199 135.2" fill="none" stroke="#C23A3A" stroke-width="3"/><path d="M122 50Q88 85 122 120Z" fill="#DCEEFB" stroke="#0E3A8A" stroke-width="1.4"/>' +
          '<path d="M12 74H128L228 85M12 96H128L228 85" fill="none" stroke="#FF6B0A" stroke-width="1.2"/>' +
          '<rect x="122" y="56" width="4" height="17" fill="#6B4423"/><rect x="122" y="97" width="4" height="17" fill="#6B4423"/><ellipse cx="132" cy="85" rx="9" ry="22" fill="url(#tsg-glass)" stroke="#0E3A8A"/>' +
          '<ellipse cx="132" cy="57" rx="5" ry="6" fill="url(#tsg-flesh)" stroke="#B5655A"/><ellipse cx="132" cy="113" rx="5" ry="6" fill="url(#tsg-flesh)" stroke="#B5655A"/>' +
          '<g stroke="#5A6278" stroke-width="1"><path d="M44 38L102 64M70 146L110 104M100 18L123 57M156 18L135 51M86 86H119M148 152L139 100M248 34L214 49M270 106V96"/></g>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="8" y="40">cornea</text><text x="8" y="152">aqueous humour</text><text x="96" y="14" text-anchor="middle">iris</text><text x="176" y="14" text-anchor="middle">ciliary muscle</text><text x="70" y="89" text-anchor="middle">pupil</text><text x="156" y="164" text-anchor="middle">eye lens</text><text x="250" y="34">retina</text><text x="240" y="118">optic nerve</text></g>' +
          '<g font-size="10" fill="#5A6278" text-anchor="middle"><text x="178" y="118">vitreous</text><text x="178" y="129">humour</text></g></svg>',
        box: ['near point 25 cm, far point at infinity (normal eye)', 'power of accommodation: the eye lens changes its focal length'],
        pts: ['The cornea does most of the bending of light.', 'The iris adjusts the pupil: small in bright light, large in dim light.', 'The ciliary muscles change the thickness of the eye lens: thick for near objects, thin for far ones.', 'The optic nerve carries signals to the brain, which sees the object upright.'] },
      { t: 'Myopia (short-sightedness)', given: 'Near objects clear, far objects blurred',
        fig: '<svg viewBox="0 0 300 196" font-family="Plus Jakarta Sans, sans-serif"><text x="8" y="14" font-size="10.5" font-weight="700" fill="#0E3A8A">myopia: eyeball too long</text><g transform="translate(0,12)">' +
          '<ellipse cx="190" cy="42" rx="62" ry="32" fill="#F7FAFE" stroke="#0E3A8A" stroke-width="1.4"/><path d="M234 19.5A62 32 0 0 1 234 64.5" fill="none" stroke="#C23A3A" stroke-width="2.6"/><ellipse cx="138" cy="42" rx="5" ry="15" fill="url(#tsg-glass)" stroke="#0E3A8A"/>' +
          '<path d="M14 32H138L248 46.3M14 52H138L248 37.7" fill="none" stroke="#FF6B0A" stroke-width="1.4"/><circle cx="215" cy="42" r="3" fill="#C23A3A"/>' +
          '<text x="190" y="88" font-size="10" fill="#C23A3A" text-anchor="middle">image forms in front of the retina</text><path d="M10 98H290" stroke="#E8DFC8" stroke-width="1.6"/>' +
          '<ellipse cx="190" cy="135" rx="62" ry="32" fill="#F7FAFE" stroke="#0E3A8A" stroke-width="1.4"/><path d="M234 112.5A62 32 0 0 1 234 157.5" fill="none" stroke="#C23A3A" stroke-width="2.6"/><ellipse cx="138" cy="135" rx="5" ry="15" fill="url(#tsg-glass)" stroke="#0E3A8A"/>' +
          '<path d="M64 115L76 115Q70 135 76 155L64 155Q70 135 64 115Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.2"/><text x="70" y="110" font-size="10" font-weight="700" fill="#0E3A8A" text-anchor="middle">concave lens</text>' +
          '<path d="M14 125H70L138 121L252 135M14 145H70L138 149L252 135" fill="none" stroke="#FF6B0A" stroke-width="1.4"/><circle cx="252" cy="135" r="3" fill="#1F8B5C"/>' +
          '</g><text x="190" y="191" font-size="10" font-weight="700" fill="#1F8B5C" text-anchor="middle">corrected: image on the retina</text></svg>',
        box: ['cause: eyeball too long, or eye lens too thick (f too short)', 'image of a far object forms <b>in front of</b> the retina', 'correction: <b>concave</b> lens, $f = -x$'],
        pts: ['x = far point of the defective eye (it comes nearer than infinity).'] },
      { t: 'Hypermetropia (long-sightedness)', given: 'Far objects clear, near objects blurred',
        fig: '<svg viewBox="0 0 300 196" font-family="Plus Jakarta Sans, sans-serif"><text x="8" y="14" font-size="10.5" font-weight="700" fill="#0E3A8A">hypermetropia: eyeball too short</text><g transform="translate(0,12)">' +
          '<ellipse cx="185" cy="42" rx="48" ry="32" fill="#F7FAFE" stroke="#0E3A8A" stroke-width="1.4"/><path d="M219 19.4A48 32 0 0 1 219 64.6" fill="none" stroke="#C23A3A" stroke-width="2.6"/><ellipse cx="145" cy="42" rx="5" ry="15" fill="url(#tsg-glass)" stroke="#0E3A8A"/>' +
          '<path d="M30 42L145 28L231 38.4M30 42L145 56L231 45.6" fill="none" stroke="#FF6B0A" stroke-width="1.4"/><path d="M231 38.4L258 42L231 45.6" fill="none" stroke="#FF6B0A" stroke-width="1.2" stroke-dasharray="3 2"/>' +
          '<circle cx="30" cy="42" r="3" fill="#0E1B3D"/><circle cx="258" cy="42" r="3" fill="#C23A3A"/><text x="8" y="66" font-size="10" fill="#0E1B3D">near object</text>' +
          '<text x="190" y="88" font-size="10" fill="#C23A3A" text-anchor="middle">image would form behind the retina</text><path d="M10 98H290" stroke="#E8DFC8" stroke-width="1.6"/>' +
          '<ellipse cx="185" cy="135" rx="48" ry="32" fill="#F7FAFE" stroke="#0E3A8A" stroke-width="1.4"/><path d="M219 112.4A48 32 0 0 1 219 157.6" fill="none" stroke="#C23A3A" stroke-width="2.6"/><ellipse cx="145" cy="135" rx="5" ry="15" fill="url(#tsg-glass)" stroke="#0E3A8A"/>' +
          '<path d="M90 115Q100 135 90 155Q80 135 90 115Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.2"/><text x="90" y="110" font-size="10" font-weight="700" fill="#0E3A8A" text-anchor="middle">convex lens</text>' +
          '<path d="M30 135L90 121H145L233 135M30 135L90 149H145L233 135" fill="none" stroke="#FF6B0A" stroke-width="1.4"/><circle cx="30" cy="135" r="3" fill="#0E1B3D"/><circle cx="233" cy="135" r="3" fill="#1F8B5C"/>' +
          '</g><text x="190" y="191" font-size="10" font-weight="700" fill="#1F8B5C" text-anchor="middle">corrected: image on the retina</text></svg>',
        box: ['cause: eyeball too short, or focal length of the eye lens too long', 'image of a near object forms <b>behind</b> the retina', 'correction: <b>convex</b> lens, $f = \\dfrac{dD}{d - D}$'],
        pts: ['d = near point of the defective eye (farther than 25 cm), D = 25 cm.'] },
      { t: 'Defects of vision at a glance', given: 'Cause and the lens that corrects each defect',
        head: ['Defect', 'Cause', 'Correction'],
        rows: [['Myopia', 'eyeball too long; image in front of the retina', 'concave lens'], ['Hypermetropia', 'eyeball too short; image behind the retina', 'convex lens'], ['Presbyopia', 'ciliary muscles weaken with age; lens less flexible', 'bifocal lens'], ['Astigmatism', 'cornea not perfectly spherical', 'cylindrical lens']],
        pts: ['Bifocal lens: concave in the upper part for distance, convex in the lower part for reading.'] },
      { t: 'Simple microscope', given: 'A convex lens of short focal length, with the object between F and the lens',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M8 90H272" stroke="#0E1B3D" stroke-width="1.4"/><path d="M150 40Q168 90 150 140Q132 90 150 40Z" fill="url(#tsg-glass)" stroke="#0E3A8A" stroke-width="1.4" filter="url(#tsg-shadow)"/>' +
          '<path d="M135 70H150L250 110M135 80L150 90L210 130" fill="none" stroke="#FF6B0A" stroke-width="1.6"/><path d="M150 70L75 40M120 70L75 40" stroke="#5A6278" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<g stroke="#FF6B0A" stroke-width="1.6"><line x1="120" y1="70" x2="138" y2="70" marker-end="url(#tsa-or)"/><line x1="150" y1="70" x2="215" y2="96" marker-end="url(#tsa-or)"/><line x1="120" y1="70" x2="136" y2="80.7" marker-end="url(#tsa-or)"/><line x1="150" y1="90" x2="190" y2="116.7" marker-end="url(#tsa-or)"/></g>' +
          '<line x1="120" y1="90" x2="120" y2="72" stroke="#0E3A8A" stroke-width="2.6" marker-end="url(#tsa-navy)"/><line x1="75" y1="90" x2="75" y2="42" stroke="#C24E00" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#tsa-or)"/>' +
          '<g fill="#0E1B3D"><circle cx="100" cy="90" r="2.4"/><circle cx="200" cy="90" r="2.4"/></g><g font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="98" y="106">F₁</text><text x="200" y="106">F₂</text></g>' +
          '<g font-size="10" fill="#0E3A8A"><text x="120" y="122" text-anchor="middle">object</text><text x="62" y="36" text-anchor="end" font-weight="700" fill="#C24E00">image</text></g><text x="146" y="18" font-size="10.5" font-weight="700" fill="#C24E00" text-anchor="middle">image: virtual, erect, enlarged</text></svg>',
        box: ['$m = 1 + \\dfrac{D}{f}$, with $D = 25$ cm', 'image: virtual, erect, enlarged, at the near point'],
        pts: ['Shorter focal length, greater magnification.', 'Used by watch repairers and jewellers, and to read very small print.'] },
      { t: 'Compound microscope and telescopes', given: 'Two convex lenses: an objective (near the object) and an eyepiece (near the eye)',
        head: ['Instrument', 'Objective', 'Final image'],
        rows: [['Compound microscope', 'short focal length', 'virtual, inverted, highly magnified'], ['Astronomical telescope', 'long focal length, large aperture', 'inverted'], ['Terrestrial telescope', 'with an extra erecting lens', 'upright']],
        pts: ['Microscope: to see tiny things such as cells and microbes. Telescope: to see distant things such as stars and planets.', 'Microscope: the objective has the shorter focal length. Telescope: the eyepiece has the shorter focal length.'] }
    ] }
  ],
  tricks: [
    'FST: going from a Fast medium to a Slow one, light bends Towards the normal.',
    'Myopia: Minus (concave) lens. Hypermetropia: plus (convex) lens.',
    'Concave lens image: VED (virtual, erect, diminished) every time.',
    'Power from f in cm: P = 100 ÷ f (25 cm gives 4 D; −50 cm gives −2 D).',
    'Short wavelength, big bend and big scatter: violet bends most in a prism; violet and blue scatter most in the sky.'
  ],
  tips: [
    'Ray diagrams: use a ruler, put arrows on every ray, draw virtual rays dashed, and label F₁, F₂, 2F₁, 2F₂ and O.',
    'Write the signs before the numbers: u negative; f positive for convex, negative for concave.',
    'Describe an image in three words: real or virtual, erect or inverted, enlarged or diminished.',
    'For eye defects, give the cause, where the image forms and the correcting lens, ideally as a table.',
    'Learn the reasons for the blue sky and the red sunset in two lines each.'
  ],
  mist: [
    'Measuring angles from the surface instead of the normal.',
    'Saying red bends the most in a prism.',
    'Putting u as positive, or using f in cm in P = 1/f.',
    'Swapping the lenses for myopia and hypermetropia.',
    'Drawing the ray through O bent at the lens.',
    'Saying the image on the retina is erect.'
  ]
};
