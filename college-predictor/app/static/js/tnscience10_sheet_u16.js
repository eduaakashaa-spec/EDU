/* Science Studio (TN Class 10), Unit 16: Plant and Animal Hormones. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u16',
  sub: 'Plant hormones (auxins, gibberellins, cytokinins, abscisic acid, ethylene) with Went’s experiment, and the human endocrine glands, their hormones and their disorders.',
  parts: [
    { h: 'Part A: Plant hormones', panels: [
      { t: 'Plant hormones: two groups', given: 'Phytohormone: a chemical made in small amounts that controls growth and development',
        fig: '<svg viewBox="0 0 300 140" font-family="Plus Jakarta Sans, sans-serif"><rect x="90" y="6" width="120" height="26" rx="8" fill="#0E3A8A" filter="url(#tsg-shadow)"/><text x="150" y="23" font-size="11.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Plant hormones</text>' +
          '<path d="M150 32V42M76 42H224M76 42V52M224 42V52" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="8" y="54" width="136" height="80" rx="8" fill="#E3F2EA" stroke="#1F8B5C"/><rect x="156" y="54" width="136" height="80" rx="8" fill="#FBE9E9" stroke="#C23A3A"/></g>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="76" y="72" fill="#1F8B5C">growth promoters</text><text x="224" y="72" fill="#C23A3A">growth inhibitors</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="76" y="92">auxins</text><text x="76" y="107">gibberellins</text><text x="76" y="122">cytokinins</text><text x="224" y="96">abscisic acid (ABA)</text><text x="224" y="114">ethylene</text></g></svg>',
        box: ['promoters: auxins, gibberellins, cytokinins', 'inhibitors: abscisic acid and ethylene'],
        pts: ['First clue: Charles and Francis Darwin saw the coleoptile tip of canary grass sense light.', 'Coleoptile: the sheath over the young shoot of grasses; its tip makes auxin.'] },
      { t: 'Phototropism', given: 'Bending of a shoot towards light',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="0" y="138" width="260" height="22" fill="#F3E7D3"/><circle cx="30" cy="40" r="16" fill="url(#tsg-ball-or)"/>' +
          '<g stroke="#FF6B0A" stroke-width="2"><path d="M52 42H84" marker-end="url(#tsa-or)"/><path d="M50 56L82 70" marker-end="url(#tsa-or)"/><path d="M50 26L82 18" marker-end="url(#tsa-or)"/></g>' +
          '<path d="M150 140C150 100 146 70 114 44" fill="none" stroke="#1F8B5C" stroke-width="14" stroke-linecap="round"/><path d="M150 140C150 100 146 70 114 44" fill="none" stroke="#7CCB9E" stroke-width="5" stroke-linecap="round" opacity=".6"/>' +
          '<g fill="#C24E00"><circle cx="160" cy="124" r="3"/><circle cx="160" cy="106" r="3"/><circle cx="158" cy="88" r="3"/><circle cx="152" cy="72" r="3"/><circle cx="142" cy="58" r="3"/></g>' +
          '<g font-size="10.5"><text x="30" y="80" text-anchor="middle" font-weight="700" fill="#C24E00">light</text><text x="172" y="80" font-weight="700" fill="#C24E00">auxin on the</text><text x="172" y="93" font-weight="700" fill="#C24E00">shaded side</text><text x="172" y="112" fill="#5A6278">cells there</text><text x="172" y="125" fill="#5A6278">grow longer</text>' +
          '<text x="96" y="20" font-weight="700" fill="#1F8B5C">bends towards light</text></g></svg>',
        box: ['light from one side → auxin moves to the shaded side', 'shaded side grows faster → shoot bends towards light'],
        pts: ['The tip senses the light; bending happens lower down.'] },
      { t: 'Went’s experiment', wide: true, given: 'F. W. Went (oat, <i>Avena</i>) showed that the influence from the tip is a chemical: auxin',
        fig: '<svg viewBox="0 44 364 120" font-family="Plus Jakarta Sans, sans-serif"><g transform="scale(0.65)"><path d="M15 205H545" stroke="#C9BFA5" stroke-width="3"/>' +
          '<rect x="55" y="150" width="70" height="24" fill="url(#tsg-paper)" stroke="#5A6278" stroke-width="2"/><path d="M76 150L76 122Q90 98 104 122L104 150Z" fill="url(#tsg-leaf)" stroke="#1F8B5C" stroke-width="2"/>' +
          '<g fill="#FF6B0A"><circle cx="70" cy="160" r="3.5"/><circle cx="84" cy="166" r="3.5"/><circle cx="98" cy="158" r="3.5"/><circle cx="111" cy="166" r="3.5"/></g><path d="M106 125L132 116" stroke="#5A6278" stroke-width="1.6"/><path d="M127 162L134 162" stroke="#5A6278" stroke-width="1.6"/>' +
          '<rect x="252" y="112" width="22" height="93" fill="url(#tsg-leaf)" stroke="#1F8B5C" stroke-width="2"/><rect x="252" y="99" width="12" height="13" fill="url(#tsg-paper)" stroke="#5A6278" stroke-width="2"/><g fill="#FF6B0A"><circle cx="256" cy="104" r="2.4"/><circle cx="261" cy="107" r="2.4"/></g>' +
          '<path d="M265 104L286 101" stroke="#5A6278" stroke-width="1.6"/><path d="M276 140L286 155" stroke="#5A6278" stroke-width="1.6"/>' +
          '<path d="M455 205L455 160Q455 122 488 106" fill="none" stroke="#1F8B5C" stroke-width="22"/><g transform="translate(488 106) rotate(64)"><rect x="-11" y="-13" width="12" height="13" fill="url(#tsg-paper)" stroke="#5A6278" stroke-width="2"/><g fill="#FF6B0A"><circle cx="-7" cy="-8" r="2.4"/><circle cx="-2" cy="-5" r="2.4"/></g></g></g>' +
          '<g font-size="10.5"><text x="88" y="78" font-weight="700" fill="#1F8B5C">cut tip</text><text x="88" y="110" font-weight="700" fill="#0E3A8A">agar block</text><text x="188" y="68" font-weight="700" fill="#0E3A8A">agar block</text><text x="188" y="104" font-weight="700" fill="#1F8B5C">tip removed</text></g>' +
          '<g font-size="10.5" text-anchor="middle"><text x="58" y="146" font-weight="700" fill="#0E1B3D">1. Tip on agar</text><text x="58" y="159" fill="#5A6278">auxin collects</text><text x="171" y="146" font-weight="700" fill="#0E1B3D">2. Block placed</text><text x="171" y="159" fill="#5A6278">on one side</text>' +
          '<text x="299" y="146" font-weight="700" fill="#0E1B3D">3. Bends away</text><text x="299" y="159" fill="#5A6278">from the block</text></g></svg>',
        box: ['block side grows faster → coleoptile bends <b>away</b> from the block', 'a plain agar block (control) causes no bending'],
        pts: ['Avena curvature test: the angle of bending measures the amount of auxin.', 'Darwin only covered the tip; Went collected the chemical in agar.'] },
      { t: 'Auxins', given: 'IAA (indole-3-acetic acid) is the natural auxin; NAA and 2,4-D are synthetic',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><rect x="0" y="126" width="280" height="24" fill="#F3E7D3"/><path d="M60 126V34" stroke="#1F8B5C" stroke-width="4"/><ellipse cx="60" cy="28" rx="5" ry="8" fill="url(#tsg-ball-gr)"/>' +
          '<g fill="url(#tsg-leaf)" stroke="#1F8B5C"><path d="M60 64Q46 57 36 62Q48 70 60 64Z"/><path d="M60 88Q74 81 84 86Q72 94 60 88Z"/><path d="M60 110Q46 103 36 108Q48 116 60 110Z"/></g><g fill="#FF6B0A"><circle cx="64" cy="61" r="3"/><circle cx="56" cy="85" r="3"/><circle cx="64" cy="107" r="3"/></g>' +
          '<path d="M200 126V58" stroke="#1F8B5C" stroke-width="4"/><path d="M190 58H210" stroke="#C23A3A" stroke-width="3"/><path d="M200 86L172 62M200 106L232 82" stroke="#1F8B5C" stroke-width="3"/><ellipse cx="170" cy="58" rx="4" ry="7" fill="url(#tsg-ball-gr)" transform="rotate(-40 170 58)"/><ellipse cx="235" cy="78" rx="4" ry="7" fill="url(#tsg-ball-gr)" transform="rotate(45 235 78)"/>' +
          '<g font-size="10.5"><text x="72" y="22" font-weight="700" fill="#1F8B5C">apical bud</text><text x="72" y="35" fill="#5A6278">(makes auxin)</text><text x="90" y="80" font-weight="700" fill="#C24E00">lateral buds</text><text x="90" y="93" fill="#C24E00">stay dormant</text>' +
          '<text x="212" y="52" font-weight="700" fill="#C23A3A">tip cut off</text><text x="192" y="118" text-anchor="end" fill="#1F8B5C" font-weight="700">side branches grow</text>' +
          '<text x="60" y="144" text-anchor="middle" fill="#0E1B3D" font-weight="700">tip present</text><text x="200" y="144" text-anchor="middle" fill="#0E1B3D" font-weight="700">tip removed</text></g><path d="M88 77L67 64" stroke="#5A6278" stroke-width="1.1"/></svg>',
        box: ['cell elongation: stems grow longer', '<b>apical dominance</b>: shoot tip stops lateral buds', '2,4-D: weedicide for broad-leaved weeds'],
        pts: ['Roots on stem cuttings; prevents early fall of leaves and fruits.', 'Seedless fruits without fertilisation (parthenocarpy).', 'Cut the top, get a bush: pruning ends apical dominance.'] },
      { t: 'Gibberellins', given: 'Kurosawa: bakanae (foolish seedling) disease of rice, caused by the fungus <i>Gibberella fujikuroi</i>',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M40 112H96L90 142H46Z" fill="url(#tsg-copper)" stroke="#8A3B12"/><path d="M160 112H216L210 142H166Z" fill="url(#tsg-copper)" stroke="#8A3B12"/></g>' +
          '<path d="M68 112V82" stroke="#1F8B5C" stroke-width="3.5"/><g fill="url(#tsg-leaf)" stroke="#1F8B5C"><path d="M68 92Q54 84 46 90Q56 98 68 92Z"/><path d="M68 86Q82 78 90 84Q80 92 68 86Z"/></g>' +
          '<path d="M188 112V18" stroke="#1F8B5C" stroke-width="3.5"/><g fill="url(#tsg-leaf)" stroke="#1F8B5C"><path d="M188 96Q174 88 166 94Q176 102 188 96Z"/><path d="M188 72Q202 64 210 70Q200 78 188 72Z"/><path d="M188 48Q174 40 166 46Q176 54 188 48Z"/><path d="M188 26Q202 18 210 24Q200 32 188 26Z"/></g>' +
          '<path d="M100 70H150" stroke="#FF6B0A" stroke-width="2.4" marker-end="url(#tsa-or)"/><text x="124" y="60" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">GA₃</text>' +
          '<g font-size="10.5" text-anchor="middle"><text x="68" y="156" font-weight="700" fill="#0E1B3D">dwarf plant</text><text x="188" y="156" font-weight="700" fill="#1F8B5C">grows tall</text></g></svg>',
        box: ['GA₃ (gibberellic acid): the common gibberellin', 'stem elongation: genetically dwarf plants grow tall', '<b>bolting</b>: rosette plants (cabbage) elongate before flowering'],
        pts: ['Breaks dormancy of seeds and buds; helps germination.', 'Bigger and seedless fruits, e.g. grapes.'] },
      { t: 'Cytokinins', given: 'Kinetin (Skoog and Miller) was the first found; zeatin is a natural cytokinin from maize',
        fig: '<svg viewBox="0 0 280 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M14 64Q66 14 124 64Q66 114 14 64Z" fill="#E8C76A" stroke="#A67C1A"/><path d="M152 64Q206 14 264 64Q206 114 152 64Z" fill="url(#tsg-leaf)" stroke="#1F8B5C"/></g>' +
          '<path d="M14 64H124M152 64H264" stroke="#FFFFFF" stroke-width="1.6" opacity=".8"/><g fill="#A67C1A" opacity=".5"><circle cx="50" cy="56" r="4"/><circle cx="84" cy="72" r="5"/><circle cx="96" cy="54" r="3"/></g>' +
          '<g font-size="10.5" text-anchor="middle"><text x="69" y="118" font-weight="700" fill="#A67C1A">without cytokinin</text><text x="69" y="132" fill="#5A6278">turns yellow (ages)</text><text x="208" y="118" font-weight="700" fill="#1F8B5C">with cytokinin</text><text x="208" y="132" fill="#5A6278">stays green longer</text></g></svg>',
        box: ['cell division (cytokinesis), with auxins', 'delays <b>senescence</b> (ageing) of leaves'],
        pts: ['Helps lateral buds grow: works against apical dominance.', 'Breaks dormancy of some seeds; forms shoots in tissue culture.'] },
      { t: 'Abscisic acid (ABA)', given: 'The <b>stress hormone</b>: a growth inhibitor',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M60 26C34 26 30 98 60 98C49 88 49 36 60 26Z" fill="url(#tsg-leaf)" stroke="#1F8B5C" stroke-width="1.6"/><path d="M60 26C86 26 90 98 60 98C71 88 71 36 60 26Z" fill="url(#tsg-leaf)" stroke="#1F8B5C" stroke-width="1.6"/>' +
          '<path d="M60 26C49 36 49 88 60 98C71 88 71 36 60 26Z" fill="#FFFFFF"/><path d="M60 26C49 36 49 88 60 98M60 26C71 36 71 88 60 98" fill="none" stroke="#0E3A8A" stroke-width="3"/>' +
          '<path d="M200 30C176 30 172 94 200 94C198 80 198 44 200 30Z" fill="#EEF1EC" stroke="#1F8B5C" stroke-width="1.6"/><path d="M200 30C224 30 228 94 200 94C202 80 202 44 200 30Z" fill="#EEF1EC" stroke="#1F8B5C" stroke-width="1.6"/><path d="M200 32V92" stroke="#0E3A8A" stroke-width="3"/>' +
          '<path d="M100 62H160" stroke="#C23A3A" stroke-width="2.4" marker-end="url(#tsa-red)"/><text x="130" y="52" font-size="11" font-weight="700" fill="#C23A3A" text-anchor="middle">ABA</text><text x="130" y="80" font-size="10.5" fill="#5A6278" text-anchor="middle">drought</text>' +
          '<g font-size="10.5" text-anchor="middle"><text x="60" y="122" font-weight="700" fill="#0E3A8A">stoma open</text><text x="200" y="122" font-weight="700" fill="#5A6278">stoma closed</text><text x="200" y="136" fill="#5A6278">less water lost</text></g></svg>',
        box: ['closes stomata in drought', 'keeps seeds and buds <b>dormant</b>', 'causes abscission (fall) of leaves, flowers, fruits'],
        pts: ['ABA and gibberellin work against each other.', 'Abscission is falling off, not absorption.'] },
      { t: 'Ethylene', given: 'The only <b>gaseous</b> plant hormone',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M30 44L50 28H210L190 44Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M190 44L210 28V100L190 116Z" fill="url(#tsg-side)" stroke="#0E3A8A"/><rect x="30" y="44" width="160" height="72" fill="url(#tsg-face)" stroke="#0E3A8A" opacity=".55"/></g>' +
          '<circle cx="66" cy="92" r="15" fill="#F2C230" stroke="#A67C1A"/><circle cx="116" cy="94" r="14" fill="url(#tsg-ball-gr)"/><circle cx="158" cy="94" r="14" fill="url(#tsg-ball-gr)"/>' +
          '<g fill="none" stroke="#A67C1A" stroke-width="1.6" stroke-dasharray="3 2"><path d="M80 80Q92 66 104 80"/><path d="M80 72Q118 46 146 80"/></g>' +
          '<g font-size="10.5"><text x="30" y="134" font-weight="700" fill="#A67C1A">ripe fruit</text><text x="120" y="134" fill="#1F8B5C" font-weight="700">ripen faster</text><text x="218" y="62" fill="#5A6278">closed</text><text x="218" y="75" fill="#5A6278">box</text><text x="92" y="20" fill="#A67C1A" font-weight="700">ethylene gas</text></g></svg>',
        box: ['ripens fruits (banana, mango)', 'speeds up ageing and fall of leaves and flowers', 'makes pineapple plants flower together'],
        pts: ['One ripe fruit in a closed box ripens the others: the gas spreads.'] }
    ] },
    { h: 'Part B: Endocrine glands: pituitary and thyroid', panels: [
      { t: 'Endocrine glands of the body', wide: true, given: 'Hormone: a chemical messenger from an endocrine gland, carried by the blood to a target organ, acting in small amounts',
        fig: '<svg viewBox="0 0 380 220" font-family="Plus Jakarta Sans, sans-serif"><g transform="translate(40 0) scale(0.5)"><ellipse cx="290" cy="72" rx="40" ry="48" fill="url(#tsg-paper)" stroke="#5A6278" stroke-width="3"/><path d="M276 117L276 145Q274 155 232 162Q202 168 200 198L206 330Q210 382 236 412L344 412Q370 382 374 330L380 198Q378 168 348 162Q306 155 304 145L304 117" fill="url(#tsg-paper)" stroke="#5A6278" stroke-width="3"/>' +
          '<circle cx="292" cy="92" r="7" fill="url(#tsg-ball-or)"/><ellipse cx="282" cy="132" rx="7" ry="10" fill="#0E3A8A" opacity=".85"/><ellipse cx="298" cy="132" rx="7" ry="10" fill="#0E3A8A" opacity=".85"/><rect x="282" y="130" width="16" height="5" fill="#0E3A8A" opacity=".85"/>' +
          '<g fill="#C23A3A"><circle cx="279" cy="126" r="3"/><circle cx="279" cy="139" r="3"/><circle cx="301" cy="126" r="3"/><circle cx="301" cy="139" r="3"/></g><ellipse cx="283" cy="188" rx="9" ry="15" fill="#1F8B5C" opacity=".8"/><ellipse cx="297" cy="188" rx="9" ry="15" fill="#1F8B5C" opacity=".8"/>' +
          '<ellipse cx="300" cy="245" rx="34" ry="8" fill="#FF6B0A" transform="rotate(-8 300 245)"/><ellipse cx="258" cy="292" rx="13" ry="22" fill="url(#tsg-flesh)" stroke="#5A6278"/><ellipse cx="322" cy="292" rx="13" ry="22" fill="url(#tsg-flesh)" stroke="#5A6278"/>' +
          '<path d="M248 272L258 262L268 272Z" fill="#C23A3A"/><path d="M312 272L322 262L332 272Z" fill="#C23A3A"/><ellipse cx="262" cy="372" rx="9" ry="6" fill="#0E3A8A" opacity=".6"/><ellipse cx="318" cy="372" rx="9" ry="6" fill="#0E3A8A" opacity=".6"/>' +
          '<g stroke="#5A6278" stroke-width="2"><path d="M285 92L190 80M277 139L190 140M250 268L190 262M305 132L390 122M306 188L390 186M334 243L390 242M327 372L390 368"/></g></g>' +
          '<g font-size="10.5"><g text-anchor="end"><text x="133" y="40" font-weight="700" fill="#0E3A8A">pituitary gland</text><text x="133" y="53" fill="#5A6278">(base of the brain)</text><text x="133" y="70" font-weight="700" fill="#C23A3A">parathyroid glands</text><text x="133" y="83" fill="#5A6278">(behind the thyroid)</text>' +
          '<text x="133" y="131" font-weight="700" fill="#C23A3A">adrenal glands</text><text x="133" y="144" fill="#5A6278">(on the kidneys)</text></g>' +
          '<text x="238" y="64" font-weight="700" fill="#0E3A8A">thyroid gland</text><text x="238" y="95" font-weight="700" fill="#1F8B5C">thymus</text><text x="238" y="108" fill="#5A6278">(behind breastbone)</text><text x="238" y="123" font-weight="700" fill="#C24E00">pancreas</text><text x="238" y="136" fill="#5A6278">(islets of Langerhans)</text>' +
          '<text x="238" y="186" font-weight="700" fill="#0E3A8A">ovaries (female)</text><text x="238" y="199" fill="#5A6278">testes (male)</text><text x="169" y="167" text-anchor="middle" fill="#5A6278">kidney</text></g></svg>',
        box: ['endocrine: ductless, hormones go straight into the blood', 'exocrine: secretion through a duct (salivary, sweat glands)', 'heterocrine: both (pancreas, gonads)'],
        pts: ['Hormones are controlled by feedback: a rising level slows the gland that stimulated it.'] },
      { t: 'Pituitary: the master gland', given: 'Pea-sized, at the base of the brain, joined to the hypothalamus by a stalk',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M20 10H240V30Q190 44 150 40Q120 38 80 44Q40 40 20 30Z" fill="url(#tsg-flesh)" stroke="#C46A2B"/><path d="M136 40V66M146 40V66" stroke="#C46A2B" stroke-width="2"/><rect x="136" y="40" width="10" height="28" fill="url(#tsg-flesh)"/>' +
          '<g filter="url(#tsg-shadow)"><ellipse cx="120" cy="92" rx="32" ry="26" fill="url(#tsg-ball-or)"/><ellipse cx="166" cy="90" rx="20" ry="21" fill="url(#tsg-ball)"/></g>' +
          '<g font-size="10.5"><text x="130" y="26" text-anchor="middle" font-weight="700" fill="#8A3B12">hypothalamus</text><text x="158" y="58" fill="#5A6278">stalk</text><text x="4" y="96" font-weight="700" fill="#C24E00">anterior lobe</text><text x="256" y="134" text-anchor="end" font-weight="700" fill="#0E3A8A">posterior lobe</text>' +
          '<text x="4" y="144" fill="#5A6278">front of the head on the left</text></g><path d="M84 92L92 92M220 126L176 106" stroke="#5A6278" stroke-width="1.1"/></svg>',
        head: ['Lobe', 'Hormones'],
        rows: [['Anterior', 'GH, TSH, ACTH, FSH, LH, prolactin'], ['Posterior', 'vasopressin (ADH), oxytocin']],
        pts: ['GH: too little in a child: <b>dwarfism</b>; too much: <b>gigantism</b>; too much in an adult: <b>acromegaly</b>.', 'Too little ADH: <b>diabetes insipidus</b> (much dilute urine, no sugar).', 'Oxytocin: uterus contracts at childbirth; helps release milk.'] },
      { t: 'Thyroid and parathyroid', given: 'Thyroid: butterfly-shaped, two lobes on either side of the trachea, joined by the isthmus',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><rect x="115" y="6" width="30" height="140" fill="url(#tsg-cyl)" stroke="#5A6278"/><g stroke="#9AA3B5" stroke-width="2"><path d="M115 20H145M115 32H145M115 44H145M115 56H145M115 120H145M115 132H145"/></g>' +
          '<g filter="url(#tsg-shadow)"><ellipse cx="100" cy="82" rx="18" ry="34" fill="url(#tsg-flesh)" stroke="#C46A2B"/><ellipse cx="160" cy="82" rx="18" ry="34" fill="url(#tsg-flesh)" stroke="#C46A2B"/><rect x="112" y="88" width="36" height="12" fill="url(#tsg-flesh)" stroke="#C46A2B"/></g>' +
          '<g fill="#C23A3A" opacity=".75" stroke="#8A1F1F" stroke-dasharray="2 1.5"><circle cx="96" cy="62" r="5"/><circle cx="96" cy="104" r="5"/><circle cx="164" cy="62" r="5"/><circle cx="164" cy="104" r="5"/></g>' +
          '<g font-size="10.5"><text x="4" y="30" font-weight="700" fill="#C46A2B">thyroid lobe</text><text x="4" y="128" font-weight="700" fill="#C23A3A">parathyroids</text><text x="4" y="141" fill="#5A6278">(4, at the back)</text><text x="256" y="22" text-anchor="end" fill="#5A6278">trachea</text><text x="256" y="128" text-anchor="end" fill="#C46A2B">isthmus</text></g>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M52 34L88 58M76 116L92 106M212 18L146 22M214 124L146 96"/></g></svg>',
        box: ['thyroxine (contains <b>iodine</b>): metabolic rate, growth, brain development', 'calcitonin lowers blood calcium; parathormone raises it'],
        head: ['Condition', 'Result'],
        rows: [['too little thyroxine, child', 'cretinism'], ['too little thyroxine, adult', 'myxoedema'], ['lack of iodine', 'simple goitre (iodised salt prevents it)'], ['too much thyroxine', 'Graves’ disease (bulging eyes)'], ['too little parathormone', 'tetany (muscle cramps)']] }
    ] },
    { h: 'Part C: Pancreas, adrenals, gonads and disorders', panels: [
      { t: 'Pancreas: insulin and glucagon', given: 'Islets of Langerhans: the endocrine part of the pancreas (a heterocrine gland)',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="4" y="12" width="84" height="40" rx="8" fill="#FBE9E9" stroke="#C23A3A"/><rect x="108" y="12" width="84" height="40" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="212" y="12" width="84" height="40" rx="8" fill="#E3F2EA" stroke="#1F8B5C"/>' +
          '<rect x="4" y="82" width="84" height="40" rx="8" fill="#FFF3D6" stroke="#E89A1C"/><rect x="108" y="82" width="84" height="40" rx="8" fill="#FFF0E6" stroke="#FF6B0A"/><rect x="212" y="82" width="84" height="40" rx="8" fill="#E3F2EA" stroke="#1F8B5C"/></g>' +
          '<g stroke-width="2"><path d="M88 32H104" stroke="#0E3A8A" marker-end="url(#tsa-navy)"/><path d="M192 32H208" stroke="#0E3A8A" marker-end="url(#tsa-navy)"/><path d="M88 102H104" stroke="#FF6B0A" marker-end="url(#tsa-or)"/><path d="M192 102H208" stroke="#FF6B0A" marker-end="url(#tsa-or)"/></g>' +
          '<g font-size="10.5" text-anchor="middle"><text x="46" y="29" fill="#C23A3A" font-weight="700">high</text><text x="46" y="43" fill="#0E1B3D">blood sugar</text><text x="150" y="29" fill="#0E3A8A" font-weight="700">beta cells</text><text x="150" y="43" fill="#0E1B3D">insulin</text>' +
          '<text x="254" y="29" fill="#1F8B5C" font-weight="700">glucose →</text><text x="254" y="43" fill="#0E1B3D">glycogen</text>' +
          '<text x="46" y="99" fill="#A66A00" font-weight="700">low</text><text x="46" y="113" fill="#0E1B3D">blood sugar</text><text x="150" y="99" fill="#C24E00" font-weight="700">alpha cells</text><text x="150" y="113" fill="#0E1B3D">glucagon</text>' +
          '<text x="254" y="99" fill="#1F8B5C" font-weight="700">glycogen →</text><text x="254" y="113" fill="#0E1B3D">glucose</text>' +
          '<text x="150" y="70" fill="#5A6278">sugar falls</text><text x="150" y="142" fill="#5A6278">sugar rises: kept steady</text></g></svg>',
        box: ['insulin (beta cells) <b>lowers</b> blood sugar', 'glucagon (alpha cells) <b>raises</b> blood sugar', 'too little insulin: <b>diabetes mellitus</b>'],
        pts: ['Diabetes mellitus: high blood sugar, sugar in urine, thirst, frequent urination.', 'Insulin is the only hormone that lowers blood sugar.'] },
      { t: 'Adrenal glands', given: 'Caps on top of the two kidneys (suprarenal glands): outer cortex, inner medulla',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M50 70Q30 70 30 100Q30 134 60 134Q78 134 80 118Q72 104 80 90Q78 70 50 70Z" fill="url(#tsg-flesh)" stroke="#8A3B12" filter="url(#tsg-shadow)"/>' +
          '<path d="M36 74L52 50L74 72Q56 66 36 74Z" fill="url(#tsg-ball-or)" stroke="#C24E00"/><path d="M74 60L150 30M74 68L150 112" stroke="#9AA3B5" stroke-dasharray="3 3"/>' +
          '<g filter="url(#tsg-shadow)"><ellipse cx="200" cy="70" rx="60" ry="44" fill="#FFE3D1" stroke="#FF6B0A" stroke-width="2"/></g><ellipse cx="200" cy="70" rx="30" ry="20" fill="#0E3A8A"/><text x="200" y="74" font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">medulla</text>' +
          '<g font-size="10.5"><text x="4" y="30" font-weight="700" fill="#C24E00">adrenal gland</text><text x="56" y="148" text-anchor="middle" fill="#8A3B12">kidney</text><text x="200" y="20" text-anchor="middle" font-weight="700" fill="#C24E00">cortex</text><text x="200" y="132" text-anchor="middle" fill="#5A6278">section of an adrenal gland</text></g>' +
          '<path d="M36 34L52 54M200 24V40" stroke="#5A6278" stroke-width="1.1"/></svg>',
        head: ['Part', 'Hormones', 'Job'],
        rows: [['Cortex', 'cortisol, aldosterone', 'use of food, reduces inflammation; salt and water balance'], ['Medulla', 'adrenaline, noradrenaline', 'emergency: fight or flight']],
        pts: ['Adrenaline raises heart rate, breathing, blood pressure and blood sugar.', 'Too little cortex hormone: Addison’s disease; too much cortisol: Cushing’s syndrome.'] },
      { t: 'Thymus and gonads', given: 'Testes and ovaries are heterocrine: they make gametes and hormones',
        head: ['Gland', 'Hormone', 'Job'],
        rows: [['Thymus', 'thymosin', 'T-lymphocytes mature: immunity'], ['Testes (Leydig cells)', 'testosterone', 'male secondary sexual characters'], ['Ovaries (follicle)', 'oestrogen', 'female secondary sexual characters'], ['Ovaries (corpus luteum)', 'progesterone', 'prepares uterine lining; maintains pregnancy']],
        pts: ['The thymus is large in children and shrinks after puberty.', 'Seminiferous tubules make sperms; Leydig cells make testosterone.'] },
      { t: 'Hormone disorders', wide: true,
        head: ['Disorder', 'Cause', 'Gland'],
        rows: [['Dwarfism', 'too little growth hormone in childhood', 'pituitary'], ['Gigantism', 'too much growth hormone in childhood', 'pituitary'], ['Acromegaly', 'too much growth hormone in adults', 'pituitary'], ['Diabetes insipidus', 'too little ADH (vasopressin)', 'pituitary'], ['Cretinism / myxoedema', 'too little thyroxine (child / adult)', 'thyroid'], ['Graves’ disease', 'too much thyroxine', 'thyroid'], ['Tetany', 'too little parathormone', 'parathyroid'], ['Diabetes mellitus', 'too little insulin', 'pancreas']],
        pts: ['Diabetes <b>insipidus</b> = ADH; diabetes <b>mellitus</b> = insulin.', 'Simple goitre comes from lack of iodine, not from too much hormone.'] }
    ] }
  ],
  tricks: [
    'Three promoters, two stoppers: auxin, gibberellin, cytokinin push growth; ABA and ethylene slow it.',
    'Gibberellin = giant: dwarf to tall, rosette to bolt.',
    'C for child, M for mature: cretinism in children, myxoedema in adults.',
    'In-sulin brings sugar IN to cells; glucagon brings it back when glucose is gone.',
    'Pro-gest-erone is pro gestation: it supports pregnancy.',
    'ABA: Abscission, Buds asleep, Arid (stomata shut).'
  ],
  tips: [
    'For Went’s experiment, draw all three stages and say that the coleoptile bends away from the agar block.',
    'Mark the endocrine glands on a body outline: pituitary, thyroid, parathyroid, thymus, pancreas, adrenals, gonads.',
    'In disorder questions, name the gland, the hormone and whether it is too much or too little.',
    'Write the source of each pancreatic hormone: beta cells insulin, alpha cells glucagon.',
    'Give one use for each plant hormone, e.g. 2,4-D as a weedicide, ethylene for ripening.'
  ],
  mist: [
    'Saying the coleoptile bends towards the agar block: it bends away.',
    'Calling ethylene or abscisic acid a growth promoter.',
    'Confusing diabetes insipidus (ADH) with diabetes mellitus (insulin).',
    'Saying glucagon is made by beta cells: alpha cells make it.',
    'Saying adrenaline comes from the adrenal cortex: it comes from the medulla.',
    'Saying auxins make lateral buds grow: they stop them.'
  ]
};
