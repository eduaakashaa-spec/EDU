/* Science Studio (TN Class 10), Unit 17: Reproduction in Plants and Animals. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u17',
  sub: 'Asexual reproduction and vegetative propagation, the flower, pollen and pollination, the ovule and double fertilisation, the seed, human reproductive systems, the menstrual cycle, pregnancy and reproductive health.',
  parts: [
    { h: 'Part A: Asexual reproduction and vegetative propagation', panels: [
      { t: 'Modes of reproduction', given: 'Asexual: one parent, no gametes, offspring are clones. Sexual: male and female gametes fuse, so offspring vary.',
        head: ['Asexual method', 'Example'],
        rows: [['Fission', 'bacteria'], ['Budding', 'yeast'], ['Fragmentation', '<i>Spirogyra</i>'], ['Spores', 'bread mould']],
        pts: ['Vegetative propagation: a new plant from a root, stem or leaf.', 'It is quick and keeps the parent’s good qualities, but gives no variation.', 'Plants with few or no seeds, like banana, can be grown this way.'] },
      { t: 'Natural vegetative propagation', given: 'Root: sweet potato, dahlia. Stem: potato, ginger, onion. Leaf: <i>Bryophyllum</i>',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M80 30C122 30 142 50 140 72C138 96 116 112 80 110C42 110 20 94 20 70C20 48 40 30 80 30Z" fill="url(#tsg-leaf)" stroke="#1F8B5C" stroke-width="1.6" filter="url(#tsg-shadow)"/><path d="M24 70H136" stroke="#E3F2EA" stroke-width="1.6"/>' +
          '<g fill="#1F8B5C"><path d="M44 36l-4-8 6 3zM44 36l2-9 3 7z"/><path d="M80 30l-4-8 6 3zM80 30l2-9 3 7z"/><path d="M118 36l-4-8 6 3zM118 36l2-9 3 7z"/><path d="M139 70l6-5-1 7zM139 70l8 1-6 4z"/><path d="M21 70l-6-5 1 7zM21 70l-8 1 6 4z"/></g>' +
          '<g stroke="#8A6A45" stroke-width="1"><path d="M44 36l-1 6M80 30v6M118 36l1 6"/></g>' +
          '<ellipse cx="222" cy="74" rx="54" ry="34" fill="#C9A27A" stroke="#8A6A45" filter="url(#tsg-shadow)"/><g fill="#5A4030"><circle cx="196" cy="60" r="3"/><circle cx="236" cy="56" r="3"/><circle cx="252" cy="86" r="3"/></g>' +
          '<g stroke="#1F8B5C" stroke-width="2.4" fill="none"><path d="M196 58Q192 46 198 38"/><path d="M236 54Q238 42 232 34"/></g>' +
          '<g font-size="10.5" text-anchor="middle"><text x="80" y="132" font-weight="700" fill="#1F8B5C">Bryophyllum leaf</text><text x="80" y="146" fill="#5A6278">buds on the margin</text><text x="222" y="132" font-weight="700" fill="#8A6A45">potato tuber (stem)</text><text x="222" y="146" fill="#5A6278">eyes are buds</text></g></svg>',
        pts: ['Potato, ginger and onion are <b>stems</b>, not roots.', 'Sweet potato and dahlia are the root examples.'] },
      { t: 'Artificial vegetative propagation', given: 'Cutting (rose, sugarcane), layering (jasmine), grafting (mango)',
        fig: '<svg viewBox="0 0 300 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="0" y="128" width="300" height="32" fill="#F3E7D3"/>' +
          '<rect x="62" y="82" width="16" height="48" fill="#A0784F" stroke="#6E4E2E"/><path d="M66 130L56 152M70 130V156M74 130L86 152" stroke="#8A6A45" stroke-width="2"/><rect x="62" y="30" width="16" height="52" fill="#7FB36A" stroke="#1F8B5C"/>' +
          '<g fill="url(#tsg-leaf)" stroke="#1F8B5C"><path d="M62 40Q46 30 36 38Q48 48 62 40Z"/><path d="M78 54Q94 44 104 52Q92 62 78 54Z"/></g><rect x="58" y="74" width="24" height="14" rx="3" fill="#FF6B0A" opacity=".85"/>' +
          '<path d="M210 128V40" stroke="#6E4E2E" stroke-width="4"/><g fill="url(#tsg-leaf)" stroke="#1F8B5C"><path d="M210 44Q196 34 188 40Q198 50 210 44Z"/><path d="M210 60Q224 50 232 56Q222 66 210 60Z"/></g>' +
          '<path d="M210 78Q246 74 254 132Q258 112 274 100" fill="none" stroke="#6E4E2E" stroke-width="3.5"/><g fill="url(#tsg-leaf)" stroke="#1F8B5C"><path d="M274 100Q284 88 294 92Q286 104 274 100Z"/></g>' +
          '<path d="M250 136L244 148M254 137V152M258 136L264 148" stroke="#8A6A45" stroke-width="1.6"/>' +
          '<g font-size="10.5"><text x="70" y="14" text-anchor="middle" font-weight="700" fill="#0E3A8A">grafting</text><text x="210" y="14" text-anchor="middle" font-weight="700" fill="#0E3A8A">layering</text>' +
          '<text x="4" y="66" font-weight="700" fill="#1F8B5C">scion</text><text x="4" y="112" font-weight="700" fill="#6E4E2E">stock</text><text x="88" y="86" fill="#C24E00">tied</text><text x="166" y="152" fill="#5A6278">roots form</text></g>' +
          '<path d="M36 62L62 56M36 108L62 104" stroke="#5A6278" stroke-width="1.1"/></svg>',
        box: ['Grafting: scion (shoot) joined to stock (rooted plant)', 'Layering: a branch is bent into soil, roots, then is cut free'],
        pts: ['The scion decides the kind of fruit.', 'Cutting: a piece of stem planted in soil grows roots.'] }
    ] },
    { h: 'Part B: Sexual reproduction in flowering plants', panels: [
      { t: 'Parts of a flower (L.S.)', wide: true, given: 'Four whorls on the thalamus: calyx, corolla, androecium, gynoecium',
        fig: '<svg viewBox="0 0 320 210" font-family="Plus Jakarta Sans, sans-serif"><g transform="translate(10 0) scale(0.55)"><line x1="280" y1="306" x2="280" y2="368" stroke="#1F8B5C" stroke-width="10"/>' +
          '<path d="M246 292Q190 250 168 170Q215 200 256 280Z" fill="#FFD9C2" stroke="#FF6B0A" stroke-width="2.5"/><path d="M314 292Q370 250 392 170Q345 200 304 280Z" fill="#FFD9C2" stroke="#FF6B0A" stroke-width="2.5"/>' +
          '<path d="M240 300Q205 300 188 278Q215 282 248 292Z" fill="url(#tsg-leaf)" stroke="#1F8B5C"/><path d="M320 300Q355 300 372 278Q345 282 312 292Z" fill="url(#tsg-leaf)" stroke="#1F8B5C"/><ellipse cx="280" cy="300" rx="44" ry="12" fill="#A9D8BC" stroke="#1F8B5C" stroke-width="2"/>' +
          '<path d="M258 290Q240 240 236 194" fill="none" stroke="#0E1B3D" stroke-width="4"/><path d="M302 290Q320 240 324 194" fill="none" stroke="#0E1B3D" stroke-width="4"/><ellipse cx="236" cy="182" rx="9" ry="14" fill="url(#tsg-ball-or)"/><ellipse cx="324" cy="182" rx="9" ry="14" fill="url(#tsg-ball-or)"/>' +
          '<ellipse cx="280" cy="262" rx="26" ry="32" fill="url(#tsg-face)" stroke="#0E3A8A" stroke-width="3"/><g fill="url(#tsg-ball)"><ellipse cx="271" cy="250" rx="6" ry="8"/><ellipse cx="289" cy="250" rx="6" ry="8"/><ellipse cx="271" cy="274" rx="6" ry="8"/><ellipse cx="289" cy="274" rx="6" ry="8"/></g>' +
          '<line x1="280" y1="232" x2="280" y2="160" stroke="#0E3A8A" stroke-width="7"/><ellipse cx="280" cy="155" rx="17" ry="8" fill="#0E3A8A"/>' +
          '<g stroke="#5A6278" stroke-width="2"><path d="M266 154L155 124M180 190L155 167M229 184L155 207M243 245L155 250M205 288L155 294M282 180L415 120M304 252L415 238M290 272L415 272M322 303L415 314M284 342L415 352"/></g></g>' +
          '<g font-size="10.5" font-weight="700"><g text-anchor="end"><text x="92" y="71" fill="#0E3A8A">stigma</text><text x="92" y="94" fill="#C24E00">petal</text><text x="92" y="117" fill="#C24E00">anther</text><text x="92" y="140" fill="#0E1B3D">filament</text><text x="92" y="164" fill="#1F8B5C">sepal</text></g>' +
          '<text x="241" y="69" fill="#0E3A8A">style</text><text x="241" y="134" fill="#0E3A8A">ovary</text><text x="241" y="153" fill="#0E3A8A">ovule</text><text x="241" y="176" fill="#1F8B5C">thalamus</text><text x="241" y="197" fill="#1F8B5C">pedicel</text></g>' +
          '<g font-size="10.5" fill="#5A6278"><text x="4" y="16">stamen = anther + filament</text><text x="4" y="30">pistil = stigma + style + ovary</text></g></svg>',
        box: ['androecium (male): stamens; gynoecium (female): pistil', 'calyx and corolla: accessory whorls; androecium and gynoecium: essential whorls'],
        pts: ['Sepals protect the bud; petals attract insects.', 'Bisexual flower: both stamens and pistil (hibiscus, mustard). Unisexual: only one (papaya, cucumber).', 'The ovary holds the ovules.'] },
      { t: 'Pollen grain', given: 'Pollen mother cell (2n) → meiosis → 4 pollen grains (n)',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><g transform="scale(0.55)"><circle cx="180" cy="130" r="90" fill="#FFE9D6" stroke="#FF6B0A" stroke-width="9" stroke-dasharray="8 4" filter="url(#tsg-shadow)"/><circle cx="180" cy="130" r="80" fill="#FBF7EE" stroke="#0E3A8A" stroke-width="3"/>' +
          '<g fill="#FFFFFF" stroke="#FF6B0A" stroke-width="2.5"><circle cx="257.9" cy="175" r="8"/><circle cx="102.1" cy="175" r="8"/><circle cx="180" cy="40" r="8"/></g><ellipse cx="150" cy="150" rx="24" ry="18" fill="url(#tsg-ball)"/>' +
          '<ellipse cx="212" cy="108" rx="26" ry="13" fill="#FFD9C2" stroke="#FF6B0A" stroke-width="2.5"/><ellipse cx="212" cy="108" rx="9" ry="6" fill="#FF6B0A"/>' +
          '<g stroke="#5A6278" stroke-width="2"><path d="M249 72L295 51M258 116L295 91M236 110L295 131M172 155L295 193M262 178L295 233"/></g></g>' +
          '<g font-size="10.5"><text x="165" y="31" font-weight="700" fill="#C24E00">exine</text><text x="200" y="31" fill="#5A6278">(outer wall)</text><text x="165" y="53" font-weight="700" fill="#0E3A8A">intine</text><text x="204" y="53" fill="#5A6278">(inner wall)</text>' +
          '<text x="165" y="75" font-weight="700" fill="#C24E00">generative cell</text><text x="165" y="88" fill="#5A6278">(gives 2 male gametes)</text><text x="165" y="110" font-weight="700" fill="#0E3A8A">tube nucleus</text><text x="165" y="131" font-weight="700" fill="#0E1B3D">germ pore</text></g></svg>',
        box: ['exine (sporopollenin) with germ pores; thin intine inside', 'vegetative (tube) cell → pollen tube', 'generative cell → 2 male gametes'],
        pts: ['Pollen grains are haploid (n).'] },
      { t: 'Pollination', given: 'Transfer of pollen grains from the anther to the stigma',
        fig: '<svg viewBox="0 0 310 160" font-family="Plus Jakarta Sans, sans-serif"><g id="u17-fl"><path d="M60 94V124" stroke="#1F8B5C" stroke-width="3"/><path d="M38 50Q44 92 60 94Q76 92 82 50Q70 64 60 64Q50 64 38 50Z" fill="#FFD9C2" stroke="#FF6B0A"/>' +
          '<path d="M60 92V56M57 90L48 60M63 90L72 60" stroke="#0E1B3D" stroke-width="1.6"/><ellipse cx="60" cy="53" rx="6" ry="3.5" fill="#0E3A8A"/><ellipse cx="47" cy="57" rx="3.5" ry="5" fill="url(#tsg-ball-or)"/><ellipse cx="73" cy="57" rx="3.5" ry="5" fill="url(#tsg-ball-or)"/></g>' +
          '<path d="M44 50C34 22 62 18 60 42" fill="none" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/>' +
          '<g transform="translate(120 0)"><path d="M60 94V124" stroke="#1F8B5C" stroke-width="3"/><path d="M38 50Q44 92 60 94Q76 92 82 50Q70 64 60 64Q50 64 38 50Z" fill="#FFD9C2" stroke="#FF6B0A"/><path d="M60 92V56M57 90L48 60M63 90L72 60" stroke="#0E1B3D" stroke-width="1.6"/><ellipse cx="60" cy="53" rx="6" ry="3.5" fill="#0E3A8A"/><ellipse cx="47" cy="57" rx="3.5" ry="5" fill="url(#tsg-ball-or)"/><ellipse cx="73" cy="57" rx="3.5" ry="5" fill="url(#tsg-ball-or)"/></g>' +
          '<g transform="translate(200 0)"><path d="M60 94V124" stroke="#1F8B5C" stroke-width="3"/><path d="M38 50Q44 92 60 94Q76 92 82 50Q70 64 60 64Q50 64 38 50Z" fill="#FFD9C2" stroke="#FF6B0A"/><path d="M60 92V56M57 90L48 60M63 90L72 60" stroke="#0E1B3D" stroke-width="1.6"/><ellipse cx="60" cy="53" rx="6" ry="3.5" fill="#0E3A8A"/><ellipse cx="47" cy="57" rx="3.5" ry="5" fill="url(#tsg-ball-or)"/><ellipse cx="73" cy="57" rx="3.5" ry="5" fill="url(#tsg-ball-or)"/></g>' +
          '<path d="M194 50Q222 14 254 46" fill="none" stroke="#C23A3A" stroke-width="2" marker-end="url(#tsa-red)"/><rect x="0" y="124" width="310" height="2" fill="#C9BFA5"/>' +
          '<g font-size="10.5" text-anchor="middle"><text x="60" y="142" font-weight="700" fill="#0E3A8A">self-pollination</text><text x="60" y="155" fill="#5A6278">same flower or plant</text><text x="220" y="142" font-weight="700" fill="#0E3A8A">cross-pollination</text><text x="220" y="155" fill="#5A6278">flower on another plant</text></g></svg>',
        head: ['Agent', 'Example', 'Flower features'],
        rows: [['Wind', 'maize, grasses', 'small, dull; light dry pollen; feathery stigma'], ['Water', '<i>Vallisneria</i>', 'pollen carried by water'], ['Insects', 'sunflower', 'bright, scented, nectar; sticky pollen'], ['Birds', 'some flowers', 'pollen carried by birds']],
        pts: ['Cross-pollination gives variation; self-pollination keeps the parent’s characters.'] },
      { t: 'Ovule and embryo sac', given: 'Embryo sac: <b>7 cells, 8 nuclei</b>',
        fig: '<svg viewBox="0 0 350 176" font-family="Plus Jakarta Sans, sans-serif"><g transform="translate(60 0) scale(0.5)"><line x1="240" y1="50" x2="240" y2="10" stroke="#1F8B5C" stroke-width="12"/><path d="M225 300Q160 290 155 180Q160 60 240 50Q320 60 325 180Q320 290 255 300" fill="url(#tsg-paper)" stroke="#0E3A8A" stroke-width="4"/>' +
          '<path d="M230 292Q175 280 172 180Q177 75 240 68Q303 75 308 180Q305 280 250 292" fill="#FBF7EE" stroke="#0E3A8A" stroke-width="3"/><ellipse cx="240" cy="180" rx="58" ry="98" fill="#E8DFC8"/><ellipse cx="240" cy="185" rx="30" ry="80" fill="#FFFFFF" stroke="#FF6B0A" stroke-width="3"/>' +
          '<g fill="url(#tsg-ball-gr)"><circle cx="230" cy="122" r="8"/><circle cx="250" cy="122" r="8"/><circle cx="240" cy="137" r="8"/></g><g fill="url(#tsg-ball)"><circle cx="233" cy="185" r="6"/><circle cx="247" cy="185" r="6"/></g><circle cx="240" cy="234" r="10" fill="url(#tsg-ball-or)"/>' +
          '<g fill="#FFD9C2" stroke="#FF6B0A" stroke-width="2"><circle cx="231" cy="250" r="7"/><circle cx="249" cy="250" r="7"/></g><line x1="240" y1="342" x2="240" y2="262" stroke="#FF6B0A" stroke-width="5" opacity=".7"/><g fill="#C23A3A"><circle cx="240" cy="285" r="4"/><circle cx="240" cy="297" r="4"/></g>' +
          '<g stroke="#5A6278" stroke-width="2"><path d="M160 136L135 129M174 170L135 169M192 210L135 209M212 215L135 249M246 25L365 26M246 60L365 64M257 122L365 107M252 185L365 162M249 234L365 217M255 250L365 257M252 296L365 299M244 322L365 332"/></g></g>' +
          '<g font-size="10.5"><g text-anchor="end" font-weight="700"><text x="125" y="68" fill="#0E3A8A">outer integument</text><text x="125" y="88" fill="#0E3A8A">inner integument</text><text x="125" y="108" fill="#5A6278">nucellus</text><text x="125" y="128" fill="#C24E00">embryo sac</text></g>' +
          '<text x="245" y="17" fill="#1F8B5C">funicle</text><text x="245" y="36" fill="#0E3A8A">chalaza</text><text x="245" y="57" font-weight="700" fill="#1F8B5C">antipodals (3)</text><text x="245" y="85" font-weight="700" fill="#0E3A8A">polar nuclei (2)</text>' +
          '<text x="245" y="112" font-weight="700" fill="#C24E00">egg cell</text><text x="245" y="132" fill="#C24E00">synergids (2)</text><text x="245" y="153" fill="#0E3A8A">micropyle</text><text x="245" y="170" font-weight="700" fill="#C23A3A">pollen tube</text></g></svg>',
        box: ['micropylar end: egg + 2 synergids (egg apparatus)', 'centre: 2 polar nuclei; chalazal end: 3 antipodals'],
        pts: ['Megaspore mother cell (2n) → meiosis → 4 megaspores; 3 degenerate.', 'The pollen tube usually enters through the micropyle.'] },
      { t: 'Double fertilisation', given: 'The pollen tube releases <b>two</b> male gametes into the embryo sac',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><g font-size="10.5" font-weight="700" fill="#C24E00"><text x="4" y="14">syngamy</text><text x="4" y="82">triple fusion</text></g>' +
          '<g filter="url(#tsg-shadow)"><rect x="2" y="20" width="76" height="38" rx="8" fill="#FBE9E9" stroke="#C23A3A"/><rect x="96" y="20" width="76" height="38" rx="8" fill="#FFF0E6" stroke="#FF6B0A"/><rect x="198" y="20" width="100" height="38" rx="8" fill="#E3F2EA" stroke="#1F8B5C"/>' +
          '<rect x="2" y="88" width="76" height="38" rx="8" fill="#FBE9E9" stroke="#C23A3A"/><rect x="96" y="88" width="76" height="38" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="198" y="88" width="100" height="38" rx="8" fill="#FFF3D6" stroke="#E89A1C"/></g>' +
          '<g font-size="14" font-weight="700" fill="#5A6278" text-anchor="middle"><text x="87" y="44">+</text><text x="87" y="112">+</text></g><path d="M174 39H194" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M174 107H194" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<g font-size="10.5" text-anchor="middle" fill="#0E1B3D"><text x="40" y="36">male</text><text x="40" y="50">gamete (n)</text><text x="134" y="43">egg (n)</text><text x="248" y="36" font-weight="700" fill="#1F8B5C">zygote (2n)</text><text x="248" y="50">→ embryo</text>' +
          '<text x="40" y="104">male</text><text x="40" y="118">gamete (n)</text><text x="134" y="104">2 polar</text><text x="134" y="118">nuclei (n + n)</text><text x="248" y="104" font-weight="700" fill="#A66A00">PEN (3n)</text><text x="248" y="118">→ endosperm</text></g>' +
          '<text x="150" y="146" font-size="10.5" fill="#5A6278" text-anchor="middle">syngamy + triple fusion = double fertilisation</text></svg>',
        box: ['male gamete + egg → zygote (2n): <b>syngamy</b>', 'male gamete + 2 polar nuclei → primary endosperm nucleus (3n): <b>triple fusion</b>'],
        pts: ['Found only in flowering plants.', 'The two polar nuclei first fuse to form the secondary nucleus (2n).'] },
      { t: 'After fertilisation', given: 'Synergids and antipodals degenerate; sepals, petals, stamens, style and stigma usually wither',
        head: ['Before', 'After'],
        rows: [['Ovary', 'fruit'], ['Ovary wall', 'pericarp (fruit wall)'], ['Ovule', 'seed'], ['Integuments', 'seed coat'], ['Zygote (2n)', 'embryo'], ['Primary endosperm nucleus (3n)', 'endosperm (food for the embryo)']],
        pts: ['Embryo 2n, endosperm 3n: if 2n = 24, the endosperm has 36 chromosomes.'] },
      { t: 'Parts of a seed', given: 'Gram and bean: two cotyledons (dicot); maize and rice: one (monocot)',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M30 70Q30 30 70 32Q110 30 112 66Q112 104 76 106Q66 92 56 104Q30 104 30 70Z" fill="url(#tsg-copper)" stroke="#8A3B12" filter="url(#tsg-shadow)"/><ellipse cx="66" cy="99" rx="8" ry="3" fill="#3B2412"/><circle cx="80" cy="102" r="1.8" fill="#3B2412"/>' +
          '<path d="M160 70Q160 30 200 32Q240 30 242 66Q242 104 206 106Q196 92 186 104Q160 104 160 70Z" fill="url(#tsg-paper)" stroke="#A67C1A" stroke-width="1.6" filter="url(#tsg-shadow)"/>' +
          '<path d="M192 82L196 96L200 82Z" fill="#C9A27A" stroke="#8A6A45"/><g fill="#7FB36A" stroke="#1F8B5C"><path d="M196 82Q186 72 190 64Q198 72 196 82Z"/><path d="M196 82Q206 72 202 64Q194 72 196 82Z"/></g>' +
          '<g font-size="10.5"><text x="70" y="20" text-anchor="middle" font-weight="700" fill="#8A3B12">seed coat</text><text x="30" y="130" font-weight="700" fill="#3B2412">hilum</text><text x="84" y="130" fill="#3B2412">micropyle</text><text x="70" y="146" text-anchor="middle" fill="#5A6278">outside</text>' +
          '<text x="200" y="20" text-anchor="middle" font-weight="700" fill="#A67C1A">cotyledon</text><text x="252" y="76" font-weight="700" fill="#1F8B5C">plumule</text><text x="252" y="124" font-weight="700" fill="#8A6A45">radicle</text><text x="200" y="146" text-anchor="middle" fill="#5A6278">opened</text></g>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M46 120L62 102M92 120L81 104M250 72L202 70M250 120L199 92"/></g></svg>',
        box: ['plumule: future shoot; radicle: future root', 'cotyledons: seed leaves (store food)'],
        pts: ['Hilum: the scar where the seed was attached to the stalk.', 'Micropyle: a small pore in the seed coat.'] }
    ] },
    { h: 'Part C: Human reproduction', panels: [
      { t: 'Male reproductive system', given: 'Testes make sperms and the hormone testosterone',
        fig: '<svg viewBox="0 0 320 190" font-family="Plus Jakarta Sans, sans-serif"><g transform="translate(20 0) scale(0.55)"><ellipse cx="260" cy="80" rx="40" ry="32" fill="url(#tsg-paper)" stroke="#5A6278" stroke-width="2.5"/><ellipse cx="205" cy="120" rx="11" ry="20" fill="#FFD9C2" stroke="#FF6B0A" stroke-width="2.5" transform="rotate(20 205 120)"/><ellipse cx="315" cy="120" rx="11" ry="20" fill="#FFD9C2" stroke="#FF6B0A" stroke-width="2.5" transform="rotate(-20 315 120)"/>' +
          '<path d="M188 215Q180 300 230 298Q260 296 290 298Q340 300 332 215" fill="#FBF7EE" stroke="#5A6278" stroke-width="2.5"/><ellipse cx="216" cy="250" rx="15" ry="21" fill="url(#tsg-ball-or)"/><ellipse cx="304" cy="250" rx="15" ry="21" fill="url(#tsg-ball-or)"/>' +
          '<path d="M207 229Q192 250 204 271" fill="none" stroke="#C23A3A" stroke-width="6"/><path d="M313 229Q328 250 316 271" fill="none" stroke="#C23A3A" stroke-width="6"/><path d="M204 271Q186 240 186 200Q188 150 215 132Q240 122 252 138" fill="none" stroke="#0E3A8A" stroke-width="4"/><path d="M316 271Q334 240 334 200Q332 150 305 132Q280 122 268 138" fill="none" stroke="#0E3A8A" stroke-width="4"/>' +
          '<ellipse cx="260" cy="138" rx="22" ry="14" fill="#FFB27A" stroke="#FF6B0A" stroke-width="2"/><path d="M247 168L247 290Q260 308 273 290L273 168" fill="url(#tsg-flesh)" stroke="#5A6278" stroke-width="2.5"/><line x1="260" y1="112" x2="260" y2="300" stroke="#0E3A8A" stroke-width="5"/>' +
          '<g stroke="#5A6278" stroke-width="2"><path d="M194 115L170 108M186 190L170 168M196 245L170 238M212 262L170 280M205 296L170 320M298 72L350 64M282 137L350 138M262 200L350 198M272 288L350 303"/></g></g>' +
          '<g font-size="10.5" font-weight="700"><g text-anchor="end"><text x="110" y="62" fill="#C24E00">seminal vesicle</text><text x="110" y="93" fill="#0E3A8A">vas deferens</text><text x="110" y="106" font-weight="400" fill="#5A6278">(sperm duct)</text><text x="110" y="134" fill="#C23A3A">epididymis</text><text x="110" y="157" fill="#C24E00">testis</text><text x="110" y="179" fill="#5A6278">scrotum</text></g>' +
          '<text x="215" y="39" fill="#5A6278">urinary bladder</text><text x="215" y="79" fill="#C24E00">prostate gland</text><text x="215" y="112" fill="#0E3A8A">urethra</text><text x="215" y="170" fill="#0E1B3D">penis</text></g></svg>',
        box: ['testis → epididymis → vas deferens → urethra', 'seminiferous tubules: sperms; Leydig cells: testosterone'],
        pts: ['Scrotum keeps the testes 2 to 3 °C cooler than the body.', 'Seminal vesicles, prostate and Cowper’s glands add fluids: sperms + fluids = semen.', 'The urethra carries urine at some times and semen at others.'] },
      { t: 'Structure of a sperm', given: 'Head, middle piece and tail',
        fig: '<svg viewBox="0 0 300 110" font-family="Plus Jakarta Sans, sans-serif"><path d="M110 50C130 30 140 70 160 50S190 30 210 50S240 70 260 50S285 36 296 46" fill="none" stroke="#0E3A8A" stroke-width="2.4"/>' +
          '<rect x="62" y="44" width="48" height="12" rx="4" fill="#FFE3D1" stroke="#FF6B0A"/><path d="M66 44L72 56M74 44L80 56M82 44L88 56M90 44L96 56M98 44L104 56" stroke="#FF6B0A" stroke-width="1.6"/>' +
          '<ellipse cx="40" cy="50" rx="24" ry="15" fill="url(#tsg-face)" stroke="#0E3A8A" stroke-width="1.6" filter="url(#tsg-shadow)"/><path d="M22 40Q14 50 22 60Q18 50 22 40Z" fill="#FF6B0A" stroke="#C24E00"/><path d="M20 39Q10 50 20 61" fill="none" stroke="#FF6B0A" stroke-width="4"/><ellipse cx="44" cy="50" rx="13" ry="9" fill="url(#tsg-ball)"/>' +
          '<g font-size="10.5" text-anchor="middle" font-weight="700" fill="#0E3A8A"><text x="40" y="18">head</text><text x="86" y="30">middle piece</text><text x="200" y="22">tail (swims)</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="4" y="94" fill="#C24E00">acrosome</text><text x="78" y="104">nucleus</text><text x="104" y="90">mitochondria (energy)</text></g>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M22 84L17 58M80 94L46 58M112 80L96 56"/></g></svg>',
        box: ['acrosome: enzymes help the sperm enter the egg', 'middle piece: mitochondria give energy for the tail'],
        pts: ['The middle piece is the “power pack”.'] },
      { t: 'Female reproductive system', given: 'Ovaries make ova and the hormones oestrogen and progesterone',
        fig: '<svg viewBox="0 0 340 176" font-family="Plus Jakarta Sans, sans-serif"><g transform="translate(30 0) scale(0.55)"><path d="M222 96Q190 78 165 92Q150 104 152 122" fill="none" stroke="#0E3A8A" stroke-width="6"/><path d="M298 96Q330 78 355 92Q370 104 368 122" fill="none" stroke="#0E3A8A" stroke-width="6"/>' +
          '<g stroke="#0E3A8A" stroke-width="3"><path d="M152 122L142 128M152 122L147 133M152 122L155 134M152 122L162 131M368 122L358 131M368 122L365 134M368 122L373 133M368 122L378 128"/></g><path d="M193 138L222 125M327 138L298 125" stroke="#5A6278" stroke-width="2.5"/>' +
          '<ellipse cx="178" cy="140" rx="15" ry="10" fill="url(#tsg-ball)"/><ellipse cx="342" cy="140" rx="15" ry="10" fill="url(#tsg-ball)"/>' +
          '<path d="M220 90Q260 80 300 90Q305 150 275 195L245 195Q215 150 220 90Z" fill="url(#tsg-flesh)" stroke="#FF6B0A" stroke-width="3" filter="url(#tsg-shadow)"/><path d="M235 102Q260 96 285 102Q282 150 265 185L255 185Q238 150 235 102Z" fill="#FFFFFF" stroke="#C23A3A" stroke-width="3"/>' +
          '<path d="M245 195L275 195L272 215L248 215Z" fill="#FFD9C2" stroke="#FF6B0A" stroke-width="3"/><path d="M248 215L272 215L278 290L242 290Z" fill="#FBF7EE" stroke="#FF6B0A" stroke-width="3"/>' +
          '<g stroke="#5A6278" stroke-width="2"><path d="M185 84L135 70M145 130L135 125M166 146L135 165M280 135L390 172M290 165L390 215M274 205L390 245M276 260L390 280"/></g></g>' +
          '<g font-size="10.5" font-weight="700"><g text-anchor="end"><text x="101" y="37" fill="#0E3A8A">fallopian tube</text><text x="101" y="50" font-weight="400" fill="#5A6278">(oviduct)</text><text x="101" y="71" fill="#0E3A8A">fimbriae</text><text x="101" y="94" fill="#0E3A8A">ovary</text></g>' +
          '<text x="247" y="93" fill="#C23A3A">endometrium</text><text x="247" y="106" font-weight="400" fill="#5A6278">(inner lining)</text><text x="247" y="121" fill="#C24E00">uterus (womb)</text><text x="247" y="138" fill="#C24E00">cervix</text><text x="247" y="157" fill="#C24E00">vagina</text></g></svg>',
        box: ['ovary → fallopian tube → uterus → cervix → vagina', 'fertilisation: in the <b>fallopian tube</b>'],
        pts: ['Fimbriae catch the ovum released from the ovary.', 'The embryo implants in the endometrium and grows in the uterus.', 'Usually one ovum is released each month, from one ovary.'] },
      { t: 'Menstrual cycle (28 days)', wide: true, given: 'Day 1 is the first day of bleeding; menarche at about 11 to 13 years, menopause at about 45 to 50',
        fig: '<svg viewBox="0 0 340 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="20" y="44" width="53.6" height="32" fill="#C23A3A"/><rect x="73.6" y="44" width="85.7" height="32" fill="#FF6B0A"/><rect x="159.3" y="44" width="10.7" height="32" fill="#0E3A8A"/><rect x="170" y="44" width="150" height="32" fill="#1F8B5C"/></g>' +
          '<g font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle"><text x="47" y="64">1 to 5</text><text x="116" y="64">6 to 13</text><text x="245" y="64">15 to 28</text></g>' +
          '<g font-size="10.5" font-weight="700" text-anchor="middle"><text x="47" y="34" fill="#C23A3A">menstrual</text><text x="116" y="34" fill="#C24E00">follicular</text><text x="245" y="34" fill="#1F8B5C">luteal</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="26" y="90">day 1</text><text x="314" y="90">day 28</text></g>' +
          '<path d="M165 110V96" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="165" y="124" font-size="10.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">day 14: ovulation (LH surge)</text>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="100" y="142">FSH: oestrogen rebuilds lining</text><text x="262" y="142">progesterone keeps lining</text></g></svg>',
        head: ['Phase', 'Days', 'What happens'],
        rows: [['Menstrual', '1 to 5', 'progesterone low; lining shed with blood'], ['Follicular (proliferative)', '6 to 13', 'FSH: follicle grows; oestrogen rebuilds lining'], ['Ovulatory', 'about 14', 'LH surge: ovum released'], ['Luteal (secretory)', '15 to 28', 'corpus luteum makes progesterone; lining kept ready']],
        pts: ['If the ovum is not fertilised, progesterone falls and the next period begins.', 'In a cycle of L days, ovulation is about day L − 14.'] },
      { t: 'Fertilisation and pregnancy', given: 'Sperm meets ovum in the fallopian tube; the embryo implants in the uterus',
        fig: '<svg viewBox="0 0 310 170" font-family="Plus Jakarta Sans, sans-serif"><path d="M50 40Q90 28 130 40Q134 100 104 140H76Q46 100 50 40Z" fill="url(#tsg-flesh)" stroke="#C46A2B" stroke-width="1.6" filter="url(#tsg-shadow)"/><path d="M62 50Q90 42 118 50Q118 96 96 128H84Q62 96 62 50Z" fill="#FFF5F0" stroke="#C23A3A"/>' +
          '<path d="M128 44Q160 20 196 26Q214 30 214 50" fill="none" stroke="#0E3A8A" stroke-width="4"/><g stroke="#0E3A8A" stroke-width="2"><path d="M214 50L206 58M214 50L212 60M214 50L220 59M214 50L224 55"/></g><ellipse cx="226" cy="80" rx="18" ry="12" fill="url(#tsg-ball)"/>' +
          '<circle cx="218" cy="68" r="3.5" fill="#FF6B0A"/><circle cx="178" cy="24" r="4" fill="#FF6B0A"/><circle cx="148" cy="30" r="5" fill="url(#tsg-ball-or)"/><circle cx="111" cy="72" r="6" fill="url(#tsg-ball-or)"/>' +
          '<g font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle"><circle cx="240" cy="62" r="8" fill="#0E3A8A"/><text x="240" y="66">1</text><circle cx="182" cy="8" r="8" fill="#0E3A8A"/><text x="182" y="12">2</text><circle cx="140" cy="14" r="8" fill="#0E3A8A"/><text x="140" y="18">3</text><circle cx="120" cy="80" r="8" fill="#0E3A8A"/><text x="120" y="84">4</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="4" y="152">1 ovum released</text><text x="150" y="152">2 fertilised in the tube</text><text x="4" y="166">3 zygote divides</text><text x="150" y="166">4 implants in the lining</text></g></svg>',
        box: ['ovum + sperm → zygote (in the fallopian tube)', 'zygote divides → implants in the endometrium about a week later'],
        pts: ['<b>Placenta</b>: joins the baby (umbilical cord) to the mother; passes food and oxygen in, takes CO₂ and wastes out, and makes hormones.', 'The blood of mother and baby does not mix.', 'Pregnancy lasts about 9 months; oxytocin makes the uterus contract at birth.'] },
      { t: 'Reproductive health', given: 'Total physical, emotional, behavioural and social well-being in reproduction',
        box: ['menstrual hygiene: clean, change, wash, wrap', 'STDs: HIV/AIDS, syphilis, gonorrhoea'],
        pts: ['Change pads every few hours; wrap used pads in paper and put them in a dustbin, never in the toilet.', 'HIV spreads through infected blood, shared needles, sexual contact and from mother to baby; not by touch or shared food.', 'Family planning: barrier methods, pills, Copper-T, vasectomy, tubectomy.', 'Adolescent girls need iron-rich food to prevent anaemia.'] }
    ] }
  ],
  tricks: [
    'Calyx, corolla, androecium, gynoecium: “C, C, A, G” from outside to centre.',
    'Embryo sac “3 + 2 + 3”: egg and 2 synergids, 2 polar nuclei, 3 antipodals: 8 nuclei in 7 cells.',
    'Two male gametes, two fusions: one with the egg, one with the two polar nuclei.',
    'Ovule to seed, ovary to fruit.',
    'Phases in order “M, F, O, L”: menstrual, follicular, ovulation, luteal.',
    'FSH grows the follicle; the LH surge lets the egg go.'
  ],
  tips: [
    'Label the L.S. of a flower fully: stigma, style, ovary, ovule, anther, filament, petal, sepal, thalamus, pedicel.',
    'In the double fertilisation answer, give both fusions with their products and ploidy (2n and 3n).',
    'Draw the male and female systems as simple front views and label every organ on the path of the gametes.',
    'For the menstrual cycle, give each phase with its days and its hormone.',
    'Write “7 cells, 8 nuclei” for the embryo sac: examiners check this exact point.'
  ],
  mist: [
    'Calling pollination the same as fertilisation: pollination only brings pollen to the stigma.',
    'Saying the embryo sac has 8 cells: it has 8 nuclei in 7 cells.',
    'Writing the endosperm as diploid: it is triploid (3n).',
    'Calling the potato a root: it is an underground stem with buds (eyes).',
    'Saying fertilisation happens in the uterus: it happens in the fallopian tube.',
    'Saying the placenta mixes the blood of mother and baby.'
  ]
};
