/* Science Studio (TN Class 10), Unit 1: Laws of Motion. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u1',
  sub: 'Inertia, momentum, parallel forces, moments and couples, Newton’s three laws, impulse, conservation of momentum, rockets, gravitation, g and apparent weight in a lift, with every formula boxed.',
  parts: [
    { h: 'Part A: Inertia, momentum and turning forces', panels: [
      { t: 'Inertia and its three kinds', given: 'Inertia: the tendency of a body to stay as it is (at rest, in motion, or moving in the same direction)',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M78 70L86 136H134L142 70Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.4"/></g><ellipse cx="110" cy="136" rx="24" ry="5" fill="#CFE8FA" stroke="#5A6278"/>' +
          '<rect x="56" y="62" width="108" height="5" fill="url(#tsg-paper)" stroke="#5A6278"/><path d="M56 62L64 56H172L164 62Z" fill="#FFFFFF" stroke="#5A6278"/><path d="M164 62L172 56V61L164 67Z" fill="#E8DFC8" stroke="#5A6278"/>' +
          '<ellipse cx="114" cy="55" rx="12" ry="3.5" fill="#C46A2B"/><rect x="102" y="52" width="24" height="3" fill="url(#tsg-copper)"/><ellipse cx="114" cy="52" rx="12" ry="3.5" fill="#F6C9A3" stroke="#C46A2B"/>' +
          '<line x1="12" y1="64" x2="52" y2="64" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="30" y="54" font-size="11.5" font-weight="700" fill="#C24E00" text-anchor="middle">flick</text>' +
          '<line x1="178" y1="64" x2="226" y2="64" stroke="#5A6278" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#tsa-navy)"/><text x="210" y="48" font-size="11" fill="#5A6278" text-anchor="middle">card flies off</text>' +
          '<line x1="110" y1="80" x2="110" y2="118" stroke="#1F8B5C" stroke-width="2" marker-end="url(#tsa-green)"/><text x="150" y="108" font-size="11" fill="#1F8B5C">coin drops in</text>' +
          '<text x="130" y="156" font-size="11.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">inertia of rest keeps the coin still</text></svg>',
        head: ['Kind', 'Example'],
        rows: [['Inertia of rest', 'bus starts suddenly: you fall backward'], ['Inertia of motion', 'bus stops suddenly: you fall forward'], ['Inertia of direction', 'bus turns sharply: you are pushed sideways']],
        pts: ['Inertia depends only on <b>mass</b>: more mass, more inertia.', 'Inertia is a property of matter, not a force.'] },
      { t: 'Linear momentum and the first law', given: '$p$ = momentum, $m$ = mass, $v$ = velocity',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M14 113H246" stroke="#5A6278" stroke-width="2"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="50" y="60" width="100" height="40" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M50 60L64 48H164L150 60Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M150 60L164 48V88L150 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<circle cx="74" cy="104" r="9" fill="url(#tsg-ball-grey)"/><circle cx="128" cy="104" r="9" fill="url(#tsg-ball-grey)"/><text x="100" y="86" font-size="15" font-weight="800" fill="#0E3A8A" text-anchor="middle">m</text>' +
          '<line x1="176" y1="76" x2="232" y2="76" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="204" y="68" font-size="12.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">v</text>' +
          '<line x1="60" y1="30" x2="210" y2="30" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="135" y="21" font-size="12.5" font-weight="700" fill="#C24E00" text-anchor="middle">p = mv</text>' +
          '<text x="130" y="133" font-size="11" fill="#5A6278" text-anchor="middle">p points the same way as v</text></svg>',
        box: ['$p = mv$', 'unit kg m s⁻¹ (the same as N s)', '$\\Delta p = mv - mu = m(v - u)$'],
        pts: ['Momentum is a vector, along the velocity. A body at rest has zero momentum.', '<b>First law</b> (law of inertia): a body stays at rest or in uniform motion in a straight line unless an <b>unbalanced external force</b> acts on it.', 'Change km/h to m/s first: multiply by 5/18 (72 km/h = 20 m/s).'] },
      { t: 'Parallel forces and the resultant', given: 'Resultant: the single force that has the same effect as all the forces together',
        fig: '<svg viewBox="0 0 300 140" font-family="Plus Jakarta Sans, sans-serif"><g font-size="11" fill="#5A6278" text-anchor="middle"><text x="85" y="24">same direction</text><text x="235" y="24">opposite directions</text></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="30" y="50" width="50" height="40" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M30 50L40 42H90L80 50Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M80 50L90 42V82L80 90Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<line x1="86" y1="60" x2="124" y2="60" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="86" y1="80" x2="138" y2="80" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="11.5" font-weight="700" fill="#C24E00"><text x="128" y="64">F₁</text><text x="142" y="84">F₂</text></g><path d="M163 34V122" stroke="#E8DFC8" stroke-width="2"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="210" y="50" width="40" height="40" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M210 50L220 42H260L250 50Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M250 50L260 42V82L250 90Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<line x1="208" y1="62" x2="178" y2="62" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="256" y1="82" x2="294" y2="82" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="11.5" font-weight="700" fill="#C24E00" text-anchor="middle"><text x="192" y="52">F₁</text><text x="276" y="100">F₂</text></g>' +
          '<g font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="85" y="124">like: R = F₁ + F₂</text><text x="232" y="124">unlike: R = F₂ − F₁</text></g></svg>',
        box: ['Like (same direction): $R = F_1 + F_2$', 'Unlike (opposite): $R = F_2 - F_1$, along the bigger force'],
        pts: ['<b>Balanced</b> forces: resultant zero, so no change in rest or uniform motion (tug of war with equal pulls).', '<b>Unbalanced</b> forces: the body accelerates along the resultant.', 'Always give the direction of the resultant, not just its size.'] },
      { t: 'Moment of a force', given: '$\\tau$ = moment (torque), $F$ = force, $d$ = perpendicular distance from the axis to the line of the force',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="70" y="73" width="160" height="14" rx="5" fill="url(#tsg-metal)" stroke="#5A6278"/><circle cx="55" cy="80" r="26" fill="url(#tsg-metal)" stroke="#5A6278"/></g>' +
          '<polygon points="73,80 64,95.6 46,95.6 37,80 46,64.4 64,64.4" fill="#9AA3B5" stroke="#0E1B3D" stroke-width="1.4"/><circle cx="55" cy="80" r="4" fill="#0E1B3D"/>' +
          '<path d="M30 104A34.6 34.6 0 0 1 30 56" fill="none" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/><text x="55" y="38" font-size="11" fill="#5A6278" text-anchor="middle">axis (nut)</text>' +
          '<line x1="220" y1="16" x2="220" y2="68" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="230" y="40" font-size="13" font-weight="800" fill="#C24E00">F</text>' +
          '<path d="M55 108V120M220 90V120" stroke="#5A6278" stroke-dasharray="3 2"/><line x1="58" y1="114" x2="217" y2="114" stroke="#0E3A8A" stroke-width="1.5" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/>' +
          '<text x="138" y="134" font-size="11.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">d (perpendicular distance)</text></svg>',
        box: ['$\\tau = F \\times d$', 'unit: newton metre (N m)'],
        pts: ['A door handle is far from the hinges; a long spanner loosens a tight nut easily.', 'Put d in metres: 20 N at 25 cm gives 20 × 0.25 = 5 N m.'] },
      { t: 'Couple', given: 'Two equal and unlike parallel forces that do not act along the same line',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><circle cx="120" cy="82" r="52" fill="none" stroke="#0E3A8A" stroke-width="7" filter="url(#tsg-shadow)"/><path d="M68 82H172M120 82V134" stroke="#0E3A8A" stroke-width="4"/><circle cx="120" cy="82" r="10" fill="url(#tsg-ball)"/>' +
          '<line x1="120" y1="30" x2="180" y2="30" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="120" y1="134" x2="62" y2="134" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="13" font-weight="800" fill="#C24E00"><text x="166" y="22">F</text><text x="40" y="139">F</text></g>' +
          '<path d="M186 30H224M176 134H224" stroke="#5A6278" stroke-dasharray="3 2"/><line x1="218" y1="33" x2="218" y2="131" stroke="#0E3A8A" stroke-width="1.5" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/><text x="226" y="87" font-size="13" font-weight="800" fill="#0E3A8A">S</text>' +
          '<text x="130" y="156" font-size="11.5" font-weight="700" fill="#1F8B5C" text-anchor="middle">moment of couple = F × S</text></svg>',
        box: ['moment of a couple $= F \\times S$', '$S$ = arm of the couple (perpendicular distance between the forces)'],
        pts: ['A couple only turns a body; it does not move it from its place.', 'Examples: turning a steering wheel, a tap or a key, winding a clock spring.', '<b>Gears</b> change the speed, the direction and the turning effect of rotation.'] },
      { t: 'Principle of moments', given: 'For a body in equilibrium under several forces',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M14 136H246" stroke="#5A6278" stroke-width="2"/><path d="M130 108L114 136H146Z" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<rect x="20" y="101" width="220" height="7" fill="url(#tsg-paper)" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="32" y="71" width="36" height="30" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="172" y="67" width="36" height="34" fill="#FFE3CC" stroke="#C24E00"/></g>' +
          '<g font-size="10.5" font-weight="700" text-anchor="middle"><text x="50" y="90" fill="#0E3A8A">30 kg</text><text x="190" y="88" fill="#C24E00">40 kg</text></g>' +
          '<path d="M50 54V71M130 54V101M190 54V67" stroke="#5A6278" stroke-dasharray="3 2"/><line x1="53" y1="58" x2="127" y2="58" stroke="#0E3A8A" stroke-width="1.6" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/><line x1="133" y1="58" x2="187" y2="58" stroke="#C24E00" stroke-width="1.6" marker-start="url(#tsa-or-s)" marker-end="url(#tsa-or)"/>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="90" y="48" fill="#0E3A8A">d₁ = 2 m</text><text x="162" y="48" fill="#C24E00">d₂ = 1.5 m</text></g>' +
          '<text x="130" y="20" font-size="11" fill="#5A6278" text-anchor="middle">pivot (fulcrum) at the centre</text><text x="130" y="148" font-size="11" font-weight="700" fill="#1F8B5C" text-anchor="middle">30 × 2 = 40 × 1.5: balanced</text></svg>',
        box: ['sum of clockwise moments = sum of anticlockwise moments', '$F_1 d_1 = F_2 d_2$'],
        pts: ['A see-saw balances this way; g cancels, so you can use the masses.', 'The heavier child sits nearer the pivot.'] }
    ] },
    { h: 'Part B: Newton’s second and third laws', panels: [
      { t: 'Second law and F = ma', given: '$F$ = force, $m$ = mass, $a$ = acceleration, $u$ and $v$ = velocities before and after, $t$ = time',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><path d="M14 100H246" stroke="#5A6278" stroke-width="2"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="90" y="55" width="70" height="45" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M90 55L102 45H172L160 55Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M160 55L172 45V90L160 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<text x="125" y="83" font-size="15" font-weight="800" fill="#0E3A8A" text-anchor="middle">m</text>' +
          '<line x1="28" y1="78" x2="86" y2="78" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="55" y="70" font-size="13" font-weight="800" fill="#C24E00" text-anchor="middle">F</text>' +
          '<line x1="100" y1="26" x2="170" y2="26" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="178" y="30" font-size="12.5" font-weight="700" fill="#0E3A8A">a</text>' +
          '<text x="214" y="82" font-size="14" font-weight="800" fill="#0E3A8A" text-anchor="middle">F = ma</text>' +
          '<text x="130" y="122" font-size="10.5" fill="#5A6278" text-anchor="middle">1 N gives 1 kg an acceleration of 1 m/s²</text></svg>',
        box: ['Force ∝ rate of change of momentum', '$F = \\dfrac{mv - mu}{t} = m\\dfrac{(v - u)}{t} = ma$', '1 N = 1 kg m s⁻² = 10⁵ dyne'],
        pts: ['The change in momentum is in the direction of the force.', 'The second law gives a way to <b>measure</b> force.', 'A 1000 kg car going from 0 to 20 m/s in 10 s: a = 2 m s⁻², F = 2000 N.'] },
      { t: 'Impulse', given: '$J$ = impulse: the effect of a large force acting for a very short time',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="48" y="40" width="18" height="90" fill="#F6C9A3" stroke="#C23A3A" stroke-width="1.6"/><rect x="110" y="115" width="108" height="15" fill="#CFE8FA" stroke="#0E3A8A" stroke-width="1.6"/>' +
          '<path d="M40 132V14" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M38 130H246" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<text x="27" y="40" font-size="13" font-weight="800" fill="#0E1B3D" text-anchor="middle">F</text><text x="226" y="122" font-size="13" font-weight="800" fill="#0E1B3D" text-anchor="middle">t</text>' +
          '<g font-size="10.5"><text x="74" y="50" font-weight="700" fill="#C23A3A">hard floor</text><text x="74" y="64" fill="#C23A3A">short t, big F</text><text x="164" y="94" font-weight="700" fill="#0E3A8A" text-anchor="middle">soft landing</text><text x="164" y="108" fill="#0E3A8A" text-anchor="middle">long t, small F</text></g>' +
          '<text x="140" y="151" font-size="10.5" font-weight="700" fill="#1F8B5C" text-anchor="middle">equal areas: same impulse F × t = Δp</text></svg>',
        box: ['$J = F \\times t = \\Delta p = m(v - u)$', 'unit N s (the same as kg m s⁻¹)'],
        pts: ['Same change in momentum over a longer time means a smaller force.', 'So a cricketer pulls the hands back while catching; vehicles have shock absorbers; jumping onto sand hurts less.', 'A 0.15 kg ball at 20 m/s stopped in 0.05 s: F = 3 ÷ 0.05 = 60 N.'] },
      { t: 'Newton’s third law', given: 'For every action there is an equal and opposite reaction',
        fig: '<svg viewBox="0 0 260 125" font-family="Plus Jakarta Sans, sans-serif"><text x="130" y="22" font-size="10.5" fill="#5A6278" text-anchor="middle">equal and opposite, on different bodies</text>' +
          '<g filter="url(#tsg-shadow)"><rect x="40" y="45" width="75" height="40" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M40 45L50 37H125L115 45Z" fill="url(#tsg-top)" stroke="#0E3A8A"/>' +
          '<rect x="115" y="45" width="75" height="40" fill="#FFE3CC" stroke="#C24E00"/><path d="M115 45L125 37H200L190 45Z" fill="#FFF0E6" stroke="#C24E00"/><path d="M190 45L200 37V77L190 85Z" fill="#F6C9A3" stroke="#C24E00"/></g>' +
          '<g font-size="15" font-weight="800" text-anchor="middle"><text x="78" y="71" fill="#0E3A8A">A</text><text x="152" y="71" fill="#C24E00">B</text></g>' +
          '<line x1="110" y1="98" x2="52" y2="98" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/><line x1="120" y1="98" x2="178" y2="98" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="10.5" font-weight="700" text-anchor="middle"><text x="76" y="117" fill="#C23A3A">reaction on A</text><text x="160" y="117" fill="#C24E00">action on B</text></g></svg>',
        box: ['$F_{AB} = -F_{BA}$', 'action and reaction act on <b>two different bodies</b>'],
        pts: ['They never cancel, because they act on different bodies.', 'Walking: the foot pushes the ground back, the ground pushes you forward.', 'Also: swimming, a bird flying, rowing, rocket propulsion.'] },
      { t: 'Conservation of linear momentum', given: 'If no external force acts on a system, its total momentum stays constant',
        fig: '<svg viewBox="0 0 280 165" font-family="Plus Jakarta Sans, sans-serif"><g font-size="11" font-weight="700" fill="#0E3A8A"><text x="6" y="39">before</text><text x="6" y="92">during</text><text x="6" y="145">after</text></g><path d="M60 58H272M60 112H272" stroke="#E8DFC8" stroke-width="1.6"/>' +
          '<circle cx="100" cy="35" r="13" fill="url(#tsg-ball)"/><circle cx="200" cy="35" r="10" fill="url(#tsg-ball-or)"/><line x1="116" y1="35" x2="150" y2="35" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><line x1="213" y1="35" x2="234" y2="35" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="138" cy="86" r="13" fill="url(#tsg-ball)"/><circle cx="161" cy="86" r="10" fill="url(#tsg-ball-or)"/><line x1="122" y1="86" x2="94" y2="86" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/><line x1="174" y1="86" x2="202" y2="86" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/>' +
          '<circle cx="110" cy="140" r="13" fill="url(#tsg-ball)"/><circle cx="215" cy="140" r="10" fill="url(#tsg-ball-or)"/><line x1="126" y1="140" x2="150" y2="140" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><line x1="228" y1="140" x2="262" y2="140" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<g font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle"><text x="100" y="39">A</text><text x="200" y="39">B</text><text x="138" y="90">A</text><text x="161" y="90">B</text><text x="110" y="144">A</text><text x="215" y="144">B</text></g>' +
          '<g font-size="11.5" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="133" y="24">u₁</text><text x="224" y="24">u₂</text><text x="138" y="129">v₁</text><text x="245" y="129">v₂</text></g>' +
          '<text x="150" y="108" font-size="10.5" fill="#C23A3A" text-anchor="middle">equal and opposite forces</text></svg>',
        box: ['$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$'],
        pts: ['Proof: during contact, force on B = m₂(v₂ − u₂) ÷ t and force on A = m₁(v₁ − u₁) ÷ t (second law).', 'Third law: force on B = − force on A. Cancel t and rearrange.', '2 kg at 3 m/s hits 1 kg at rest and they move together: 6 = 3v, so v = 2 m/s.'] },
      { t: 'Recoil of a gun', given: '$m$, $v$: mass and velocity of the bullet; $M$, $V$: mass and velocity of the gun',
        fig: '<svg viewBox="0 0 260 125" font-family="Plus Jakarta Sans, sans-serif"><text x="130" y="18" font-size="10.5" fill="#5A6278" text-anchor="middle">before firing: total momentum = 0</text>' +
          '<g filter="url(#tsg-shadow)"><path d="M62 46L22 52L18 76H40L62 66Z" fill="#A86B3C" stroke="#6B4423"/><rect x="60" y="42" width="52" height="24" rx="3" fill="url(#tsg-metal)" stroke="#5A6278"/><rect x="110" y="47" width="92" height="10" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M80 66V76H94" fill="none" stroke="#5A6278" stroke-width="2"/></g>' +
          '<path d="M214 48H226A6 4 0 0 1 226 56H214Z" fill="url(#tsg-copper)" stroke="#C46A2B"/>' +
          '<line x1="196" y1="82" x2="246" y2="82" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="100" y1="82" x2="40" y2="82" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="216" y="100" fill="#C24E00">bullet: m, v</text><text x="70" y="100" fill="#C23A3A">gun recoils: M, V</text></g>' +
          '<text x="148" y="119" font-size="11.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">mv + MV = 0</text></svg>',
        box: ['$mv + MV = 0$', '$V = -\\dfrac{mv}{M}$'],
        pts: ['The minus sign shows that the gun moves backward.', 'A 10 g bullet at 500 m/s from a 5 kg gun: V = −(0.01 × 500) ÷ 5 = −1 m/s.', 'Change grams to kilograms first.'] },
      { t: 'Rocket propulsion', given: 'Based on Newton’s third law and the conservation of linear momentum',
        fig: '<svg viewBox="0 0 220 170" font-family="Plus Jakarta Sans, sans-serif"><path d="M66 128Q80 168 94 128Z" fill="url(#tsg-ball-or)"/><path d="M72 128Q80 152 88 128Z" fill="#FFE08A"/>' +
          '<g filter="url(#tsg-shadow)"><path d="M60 95L42 122H60Z" fill="#C23A3A" stroke="#8A2626"/><path d="M100 95L118 122H100Z" fill="#C23A3A" stroke="#8A2626"/><rect x="60" y="40" width="40" height="82" fill="url(#tsg-cyl)" stroke="#0E3A8A"/>' +
          '<path d="M60 40C62 22 74 10 80 6C86 10 98 22 100 40Z" fill="url(#tsg-ball-red)" stroke="#8A2626"/><path d="M68 122H92L96 130H64Z" fill="url(#tsg-metal)" stroke="#5A6278"/></g><circle cx="80" cy="62" r="7" fill="url(#tsg-glass)" stroke="#0E3A8A"/>' +
          '<line x1="150" y1="112" x2="150" y2="30" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><g font-size="10.5" font-weight="700" fill="#0E3A8A"><text x="158" y="58">rocket</text><text x="158" y="72">moves up</text><text x="158" y="86">(reaction)</text></g>' +
          '<g font-size="10.5" font-weight="700" fill="#C24E00"><text x="108" y="148">gases pushed</text><text x="108" y="162">out (action)</text></g></svg>',
        box: ['momentum of gases backward = momentum of rocket forward'],
        pts: ['Hot gases rush out of the nozzle (action); the rocket moves forward (reaction).', 'As the fuel burns, the mass of the rocket falls, so its velocity keeps rising.', 'It pushes its own exhaust, so it works in space with no air.'] }
    ] },
    { h: 'Part C: Gravitation, g and weight', panels: [
      { t: 'Universal law of gravitation', given: '$G$ = universal gravitational constant, $r$ = distance between the centres',
        fig: '<svg viewBox="0 0 260 125" font-family="Plus Jakarta Sans, sans-serif"><circle cx="60" cy="58" r="26" fill="url(#tsg-ball)" filter="url(#tsg-shadow)"/><circle cx="200" cy="58" r="16" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/>' +
          '<g font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle"><text x="60" y="63">m₁</text><text x="200" y="62">m₂</text></g>' +
          '<line x1="90" y1="58" x2="126" y2="58" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="180" y1="58" x2="144" y2="58" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="12.5" font-weight="800" fill="#C24E00" text-anchor="middle"><text x="106" y="48">F</text><text x="164" y="48">F</text></g>' +
          '<path d="M60 88V106M200 78V106" stroke="#5A6278" stroke-dasharray="3 2"/><line x1="63" y1="100" x2="197" y2="100" stroke="#0E3A8A" stroke-width="1.5" marker-start="url(#tsa-navy-s)" marker-end="url(#tsa-navy)"/>' +
          '<text x="130" y="119" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">r (between the centres)</text></svg>',
        box: ['$F = \\dfrac{G m_1 m_2}{r^2}$', '$G = 6.674 \\times 10^{-11}$ N m² kg⁻²'],
        pts: ['Every body attracts every other body: F ∝ m₁m₂ and F ∝ 1/r².', 'Double the distance and the force falls to one quarter.', 'Two people of 50 kg and 60 kg standing 1 m apart: only about 2 × 10⁻⁷ N.'] },
      { t: 'Acceleration due to gravity, g', given: '$g$ = acceleration due to gravity, $M$ = mass and $R$ = radius of the Earth',
        fig: '<svg viewBox="0 0 290 170" font-family="Plus Jakarta Sans, sans-serif"><circle cx="95" cy="98" r="62" fill="url(#tsg-ball)" filter="url(#tsg-shadow)"/><circle cx="95" cy="98" r="3" fill="#FFFFFF"/>' +
          '<path d="M98 98H157" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="4 3"/><text x="128" y="92" font-size="13" font-weight="800" fill="#FFFFFF" text-anchor="middle">R</text><text x="78" y="132" font-size="13" font-weight="800" fill="#FFFFFF" text-anchor="middle">M</text>' +
          '<rect x="88" y="24" width="14" height="12" fill="url(#tsg-face)" stroke="#0E3A8A"/><text x="108" y="30" font-size="12" font-weight="700" fill="#0E3A8A">m</text>' +
          '<line x1="95" y1="42" x2="95" y2="84" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="101" y="70" font-size="12" font-weight="800" fill="#FFFFFF">mg</text>' +
          '<text x="170" y="38" font-size="12" font-weight="800" fill="#0E3A8A">g = GM/R²</text>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="170" y="66">less up high</text><text x="170" y="84">less down a mine</text><text x="170" y="102">zero at the centre</text><text x="170" y="124">more at the poles</text><text x="170" y="138">than at the equator</text></g></svg>',
        box: ['$mg = \\dfrac{GMm}{R^2}$, so $g = \\dfrac{GM}{R^2}$', '$g = 9.8$ m s⁻² at the surface', '$M = \\dfrac{gR^2}{G} \\approx 5.98 \\times 10^{24}$ kg'],
        pts: ['g does not depend on the mass of the falling body.', 'A planet with twice the mass and twice the radius: g′ = g/2 = 4.9 m s⁻².', 'G is the same everywhere; g changes from place to place.'] },
      { t: 'Mass and weight', given: 'Weight is the force with which the Earth pulls a body: $W = mg$',
        box: ['$W = mg$'],
        head: ['Mass', 'Weight'],
        rows: [['quantity of matter', 'gravitational pull on the body'], ['scalar', 'vector, towards the centre of the Earth'], ['unit kg', 'unit N'], ['same everywhere', 'changes with g'], ['common balance', 'spring balance']],
        pts: ['A 60 kg person weighs 60 × 9.8 = 588 N on the Earth and 588 ÷ 6 = 98 N on the Moon; the mass stays 60 kg.'] },
      { t: 'Apparent weight in a lift', wide: true, given: 'Apparent weight = $R$, the push of the floor on you',
        fig: '<svg viewBox="0 0 320 165" font-family="Plus Jakarta Sans, sans-serif"><g stroke="#5A6278" stroke-width="1.5"><path d="M40 4V34M120 4V34M200 4V34M280 4V34"/></g>' +
          '<g filter="url(#tsg-shadow)" stroke="#0E3A8A"><rect x="12" y="34" width="56" height="84" fill="url(#tsg-face)"/><rect x="92" y="34" width="56" height="84" fill="url(#tsg-face)"/><rect x="172" y="34" width="56" height="84" fill="url(#tsg-face)"/><rect x="252" y="34" width="56" height="84" fill="url(#tsg-face)"/></g>' +
          '<g fill="none" stroke="#0E1B3D" stroke-width="2"><circle cx="34" cy="58" r="6"/><path d="M34 64V88L28 108M34 88L40 108M26 74H42"/><circle cx="114" cy="58" r="6"/><path d="M114 64V88L108 108M114 88L120 108M106 74H122"/>' +
          '<circle cx="194" cy="58" r="6"/><path d="M194 64V88L188 108M194 88L200 108M186 74H202"/><circle cx="274" cy="58" r="6"/><path d="M274 64V88L268 108M274 88L280 108M266 74H282"/></g>' +
          '<g stroke="#5A6278" stroke-width="3"><path d="M16 110H64M96 110H144M176 110H224"/><path d="M256 110H304" stroke-dasharray="4 4"/></g>' +
          '<line x1="136" y1="98" x2="136" y2="50" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="216" y1="50" x2="216" y2="98" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><line x1="296" y1="50" x2="296" y2="98" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/>' +
          '<g font-size="11.5" font-weight="800"><text x="140" y="80" fill="#C24E00">a</text><text x="220" y="80" fill="#C24E00">a</text><text x="300" y="80" fill="#C23A3A">g</text><text x="53" y="98" fill="#5A6278" font-size="9.5" text-anchor="middle">a = 0</text></g>' +
          '<g font-size="10.5" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="40" y="134">at rest</text><text x="120" y="134">up with a</text><text x="200" y="134">down with a</text><text x="280" y="134">free fall</text></g>' +
          '<g font-size="10" font-weight="700" text-anchor="middle"><text x="40" y="153" fill="#1F8B5C">R = mg</text><text x="120" y="153" fill="#1F8B5C">R = m(g + a)</text><text x="200" y="153" fill="#1F8B5C">R = m(g − a)</text><text x="280" y="153" fill="#C23A3A">R = 0</text></g></svg>',
        cap: 'The arrow shows the acceleration of the lift. What you feel as your weight is the push of the floor, R.',
        box: ['Accelerating up: $R = m(g + a)$, you feel heavier', 'Accelerating down: $R = m(g - a)$, you feel lighter', 'Falling freely: $a = g$, so $R = 0$ (weightless)'],
        pts: ['At rest or with <b>uniform velocity</b>, up or down: R = mg, no change.', '50 kg with a = 2 m s⁻²: 50 × 11.8 = 590 N going up, 50 × 7.8 = 390 N coming down.', 'Astronauts in orbit feel weightless: they and the craft fall freely together.'] }
    ] }
  ],
  tricks: [
    'km/h to m/s: multiply by 5/18 (36 → 10, 54 → 15, 72 → 20).',
    'Unit ladder: momentum and impulse kg m s⁻¹ = N s; force N = kg m s⁻²; moment N m.',
    'Lift: accelerating up adds a, accelerating down subtracts a, uniform velocity changes nothing.',
    'g on a planet goes as M ÷ R²: twice the mass and twice the radius gives half of g.',
    'Collisions and recoil: total momentum before = total momentum after, then solve for the one unknown.'
  ],
  tips: [
    'Learn the three laws, the conservation law and the law of gravitation word for word: they are the 2-mark definitions.',
    'For the 7-mark answer, practise the proof of conservation of momentum with the before, during and after sketch.',
    'Write the formula, put in the numbers with units, and box the answer with its unit (N, N s, N m, kg m s⁻¹).',
    'Draw the four lift sketches with the R and a arrows for the apparent weight question.',
    'For moments, change cm into m before you multiply.'
  ],
  mist: [
    'Writing the unit of momentum as kg m s⁻², or giving weight in kg.',
    'Saying action and reaction cancel each other.',
    'Taking 1 N = 10⁷ dyne (it is 10⁵ dyne).',
    'Mixing up G (a constant) and g (changes from place to place).',
    'Dropping the minus sign, or its meaning, in a recoil answer.',
    'Measuring d along the spanner instead of the perpendicular distance.'
  ]
};
