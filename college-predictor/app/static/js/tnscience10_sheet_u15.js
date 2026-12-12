/* Science Studio (TN Class 10), Unit 15: Nervous System. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u15',
  sub: 'The neuron and its types, the nerve impulse and synapse, CNS, PNS and ANS, the meninges, the brain, the spinal cord and nerves, the autonomic system and the reflex arc.',
  parts: [
    { h: 'Part A: The neuron and the nerve impulse', panels: [
      { t: 'Structure of a neuron', wide: true, given: 'Neuron: the structural and functional unit of the nervous system',
        fig: '<svg viewBox="0 0 320 160" font-family="Plus Jakarta Sans, sans-serif"><g stroke="#0E3A8A" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M40 58L24 40L12 36M24 40L22 26"/><path d="M38 80L20 92L10 90M20 92L16 102"/><path d="M52 50L54 30L44 20M54 30L66 22"/><path d="M60 92L64 108L78 112"/><path d="M34 68H14"/></g>' +
          '<path d="M38 56C46 44 66 44 72 56C82 62 82 78 72 86C64 98 46 98 38 88C30 80 30 64 38 56Z" fill="url(#tsg-face)" stroke="#0E3A8A" stroke-width="2" filter="url(#tsg-shadow)"/><circle cx="55" cy="71" r="8" fill="#FBF7EE" stroke="#0E3A8A" stroke-width="1.4"/><circle cx="55" cy="71" r="3" fill="#0E3A8A"/>' +
          '<g fill="#FF6B0A"><circle cx="43" cy="64" r="2"/><circle cx="44" cy="82" r="2"/><circle cx="67" cy="60" r="2"/><circle cx="68" cy="82" r="2"/></g>' +
          '<path d="M78 71H252" stroke="#0E3A8A" stroke-width="2.6"/><g fill="url(#tsg-copper)" stroke="#C46A2B" filter="url(#tsg-shadow)"><rect x="92" y="62" width="30" height="18" rx="8"/><rect x="128" y="62" width="30" height="18" rx="8"/><rect x="164" y="62" width="30" height="18" rx="8"/><rect x="200" y="62" width="30" height="18" rx="8"/></g>' +
          '<g stroke="#0E3A8A" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M252 71L276 50M252 71H282M252 71L276 92"/></g><g fill="url(#tsg-ball-gr)"><circle cx="279" cy="47" r="5.5"/><circle cx="286" cy="71" r="5.5"/><circle cx="279" cy="95" r="5.5"/></g>' +
          '<g font-size="10.5"><text x="4" y="14" font-weight="700" fill="#0E3A8A">dendrites</text><text x="107" y="44" text-anchor="middle" font-weight="700" fill="#C24E00">myelin sheath</text><text x="240" y="44" text-anchor="middle" font-weight="700" fill="#0E3A8A">axon</text><text x="316" y="20" text-anchor="end" fill="#0E1B3D">axon terminals</text>' +
          '<text x="161" y="102" text-anchor="middle" fill="#0E1B3D">node of Ranvier</text><text x="316" y="122" text-anchor="end" font-weight="700" fill="#1F8B5C">synaptic knobs</text><text x="4" y="136" font-weight="700" fill="#0E3A8A">cyton with nucleus</text><text x="4" y="150" fill="#5A6278">and Nissl’s granules</text>' +
          '<text x="136" y="140" fill="#5A6278">direction of impulse</text></g><path d="M136 150H236" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M107 48V61M240 48V69M161 91V73M292 24L278 44M300 112L284 100M40 125L48 95"/></g></svg>',
        box: ['dendrites → cyton → axon → axon terminal → synaptic knob', 'dendrites carry impulses <b>towards</b> the cyton; the axon carries them <b>away</b>'],
        pts: ['Myelin sheath: fatty cover made by <b>Schwann cells</b>; it insulates and speeds up the impulse.', 'Nodes of Ranvier: gaps in the myelin sheath; the impulse jumps from node to node.', 'Grey matter = cell bodies; white matter = myelinated fibres.'] },
      { t: 'Structural types of neurons', given: 'Count the processes coming out of the cell body',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><g fill="url(#tsg-face)" stroke="#0E3A8A" stroke-width="1.6" filter="url(#tsg-shadow)"><circle cx="50" cy="50" r="13"/><ellipse cx="150" cy="60" rx="10" ry="14"/><circle cx="250" cy="56" r="14"/></g>' +
          '<g stroke="#0E3A8A" stroke-width="2" fill="none" stroke-linecap="round"><path d="M50 63V104M50 104L40 114M50 104L60 114M50 104V116"/>' +
          '<path d="M150 46V18M150 18L140 10M150 18L160 10M150 74V106M150 106L140 116M150 106L160 116"/>' +
          '<path d="M250 70V108M250 108L240 116M250 108L260 116M238 48L222 34M222 34L216 22M222 34L210 36M262 48L278 34M278 34L284 22M278 34L290 36M250 42V20M250 20L242 12M250 20L258 12M237 62L220 70M263 62L280 70"/></g>' +
          '<g font-size="10.5" text-anchor="middle"><text x="50" y="132" font-weight="700" fill="#0E3A8A">unipolar</text><text x="50" y="146" fill="#5A6278">one process</text><text x="150" y="132" font-weight="700" fill="#0E3A8A">bipolar</text><text x="150" y="146" fill="#5A6278">retina of the eye</text>' +
          '<text x="250" y="132" font-weight="700" fill="#0E3A8A">multipolar</text><text x="250" y="146" fill="#5A6278">brain, spinal cord</text></g></svg>',
        box: ['Unipolar: one process', 'Bipolar: one dendrite and one axon', 'Multipolar: many dendrites and one axon'],
        pts: ['Most neurons of the brain and spinal cord are multipolar.'] },
      { t: 'Functional types of neurons', given: 'Afferent = arriving at the CNS; efferent = exiting the CNS',
        head: ['Neuron', 'Carries impulses'],
        rows: [['Sensory (afferent)', 'receptor → brain or spinal cord'], ['Motor (efferent)', 'brain or spinal cord → effector (muscle or gland)'], ['Interneuron', 'inside the CNS: links sensory and motor neurons']],
        pts: ['“SAME”: Sensory Afferent, Motor Efferent.', 'Interneurons never leave the brain or spinal cord.'] },
      { t: 'Path of the nerve impulse', given: 'Nerve impulse: an electrical message travelling along a neuron',
        fig: '<svg viewBox="0 0 300 120" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="2" y="34" width="56" height="34" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="66" y="34" width="44" height="34" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="118" y="34" width="44" height="34" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="170" y="34" width="56" height="34" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="234" y="34" width="62" height="34" rx="8" fill="#E3F2EA" stroke="#1F8B5C"/></g><g fill="#FF6B0A"><path d="M59 46L65 51L59 56Z"/><path d="M111 46L117 51L111 56Z"/><path d="M163 46L169 51L163 56Z"/><path d="M227 46L233 51L227 56Z"/></g><g font-size="10.5" fill="#0E3A8A" text-anchor="middle"><text x="30" y="55">dendrite</text><text x="88" y="55">cyton</text><text x="140" y="55">axon</text><text x="198" y="49">axon</text><text x="198" y="62">terminal</text><text x="265" y="49" fill="#1F8B5C">synaptic</text><text x="265" y="62" fill="#1F8B5C">knob</text></g>' +
          '<text x="150" y="20" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">“Don’t Cross Any Traffic Signals”</text><text x="150" y="94" font-size="10.5" fill="#5A6278" text-anchor="middle">along a neuron the message is electrical</text>' +
          '<text x="150" y="110" font-size="10.5" fill="#5A6278" text-anchor="middle">across a synapse it is chemical</text></svg>',
        box: ['dendrite → cyton → axon → axon terminal → synaptic knob'],
        pts: ['Impulses travel one way only.', 'From the synaptic knob the message crosses a synapse to the next neuron.'] },
      { t: 'Synapse', given: 'The junction between two neurons; they do not touch',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="0" y="66" width="74" height="16" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M72 64Q90 30 128 38Q144 74 128 110Q90 118 72 84Z" fill="url(#tsg-face)" stroke="#0E3A8A" stroke-width="1.8" filter="url(#tsg-shadow)"/>' +
          '<g fill="#FFFFFF" stroke="#FF6B0A" stroke-width="1.4"><circle cx="104" cy="56" r="7"/><circle cx="118" cy="76" r="7"/><circle cx="100" cy="92" r="7"/><circle cx="96" cy="72" r="5"/></g><g fill="#FF6B0A"><circle cx="102" cy="55" r="1.6"/><circle cx="106" cy="58" r="1.6"/><circle cx="117" cy="74" r="1.6"/><circle cx="120" cy="78" r="1.6"/><circle cx="99" cy="91" r="1.6"/><circle cx="102" cy="94" r="1.6"/></g>' +
          '<g fill="#FF6B0A"><circle cx="139" cy="64" r="2"/><circle cx="143" cy="74" r="2"/><circle cx="139" cy="84" r="2"/><circle cx="144" cy="92" r="2"/></g>' +
          '<path d="M150 34Q144 74 150 116H240V34Z" fill="url(#tsg-flesh)" stroke="#C46A2B" stroke-width="1.8"/><g fill="#0E3A8A"><rect x="146.5" y="58" width="5" height="8"/><rect x="146" y="76" width="5" height="8"/><rect x="147" y="94" width="5" height="8"/></g>' +
          '<g font-size="10.5"><text x="4" y="58" fill="#0E3A8A" font-weight="700">axon</text><text x="100" y="24" text-anchor="middle" font-weight="700" fill="#0E3A8A">synaptic knob</text><text x="200" y="24" text-anchor="middle" fill="#0E1B3D">synaptic cleft</text>' +
          '<text x="196" y="80" text-anchor="middle" font-weight="700" fill="#8A3B12">next</text><text x="196" y="93" text-anchor="middle" font-weight="700" fill="#8A3B12">neuron</text><text x="60" y="134" fill="#C24E00">vesicles of acetylcholine</text></g>' +
          '<path d="M180 28L145 60" stroke="#5A6278" stroke-width="1.1"/><path d="M96 124L100 100" stroke="#5A6278" stroke-width="1.1"/><path d="M40 150H230" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="276" y="154" font-size="10.5" fill="#0E3A8A" text-anchor="end">one way</text></svg>',
        box: ['along a neuron: electrical; across a synapse: chemical', 'neurotransmitter, for example <b>acetylcholine</b>'],
        pts: ['Synaptic cleft: the tiny gap at a synapse.', 'Only the synaptic knob releases the neurotransmitter, so traffic is one way.'] }
    ] },
    { h: 'Part B: Brain, spinal cord and nerves', panels: [
      { t: 'Organisation of the nervous system',
        fig: '<svg viewBox="0 0 320 150" font-family="Plus Jakarta Sans, sans-serif"><rect x="104" y="6" width="112" height="26" rx="8" fill="#0E3A8A" filter="url(#tsg-shadow)"/><text x="160" y="23" font-size="11.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Nervous system</text>' +
          '<path d="M160 32V42M56 42H264M56 42V54M160 42V54M264 42V54" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<g filter="url(#tsg-shadow)"><rect x="6" y="56" width="100" height="88" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="110" y="56" width="100" height="88" rx="8" fill="#FFF0E6" stroke="#FF6B0A"/><rect x="214" y="56" width="100" height="88" rx="8" fill="#E3F2EA" stroke="#1F8B5C"/></g>' +
          '<g font-size="11.5" font-weight="700" text-anchor="middle"><text x="56" y="74" fill="#0E3A8A">CNS</text><text x="160" y="74" fill="#C24E00">PNS</text><text x="264" y="74" fill="#1F8B5C">ANS</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="56" y="96">brain</text><text x="56" y="112">spinal cord</text>' +
          '<text x="160" y="92">cranial nerves</text><text x="160" y="105" fill="#5A6278">12 pairs</text><text x="160" y="122">spinal nerves</text><text x="160" y="135" fill="#5A6278">31 pairs</text>' +
          '<text x="264" y="96">sympathetic</text><text x="264" y="112">parasympathetic</text><text x="264" y="130" fill="#5A6278">involuntary</text></g></svg>',
        box: ['CNS decides; PNS carries messages', 'ANS runs the organs without your will'],
        pts: ['The spinal cord is part of the CNS, not the PNS.', 'Brain in the cranium; spinal cord in the vertebral column.'] },
      { t: 'Meninges and CSF', given: 'Three membranes cover the brain and spinal cord',
        fig: '<svg viewBox="0 0 300 160" font-family="Plus Jakarta Sans, sans-serif"><rect x="10" y="14" width="140" height="22" fill="url(#tsg-paper)" stroke="#9A8C6A"/><g stroke="#C9BFA5" stroke-width="1"><path d="M24 18L18 32M44 18L38 32M64 18L58 32M84 18L78 32M104 18L98 32M124 18L118 32M144 18L138 32"/></g>' +
          '<rect x="10" y="37" width="140" height="10" fill="#7F9DD8" stroke="#0E3A8A"/><rect x="10" y="50" width="140" height="5" fill="#B7C3E6" stroke="#0E3A8A" stroke-width=".8"/>' +
          '<rect x="10" y="55" width="140" height="18" fill="url(#tsg-water)"/><g stroke="#0E3A8A" stroke-width=".8" opacity=".5"><path d="M30 55V73M60 55V73M90 55V73M120 55V73"/></g><rect x="10" y="73" width="140" height="4" fill="#E58A8A"/>' +
          '<path d="M10 77H150V146H10Z" fill="url(#tsg-flesh)"/><path d="M20 90Q35 80 50 92T80 92T110 92T140 90M18 112Q34 102 50 114T80 114T110 114T142 112" fill="none" stroke="#C46A2B" stroke-width="1.2"/>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="172" y="22">cranium (skull)</text><text x="172" y="44" font-weight="700" fill="#0E3A8A">dura mater</text><text x="172" y="64" font-weight="700" fill="#0E3A8A">arachnoid mater</text><text x="172" y="84" font-weight="700" fill="#1C6FB0">CSF</text>' +
          '<text x="172" y="104" font-weight="700" fill="#C23A3A">pia mater</text><text x="172" y="134">brain</text></g>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M168 19L150 24M168 41L150 42M168 61L150 53M168 81L150 64M168 101L150 75M168 131L150 120"/></g><text x="80" y="158" font-size="10.5" fill="#5A6278" text-anchor="middle">outside to inside</text></svg>',
        box: ['outer to inner: <b>dura mater, arachnoid mater, pia mater</b> (“DAP”)', 'CSF between arachnoid and pia, in the ventricles and central canal'],
        pts: ['CSF cushions the brain against jolts, like an airbag.', 'Dura = durable (tough); pia = gentle (delicate).'] },
      { t: 'The human brain', wide: true, given: 'Forebrain (cerebrum, thalamus, hypothalamus), midbrain, hindbrain (cerebellum, pons, medulla oblongata)',
        fig: '<svg viewBox="0 0 340 184" font-family="Plus Jakarta Sans, sans-serif"><g transform="translate(80 6) scale(0.5)">' +
          '<path d="M80 200C60 110 150 40 270 40C390 40 480 100 470 185C468 200 455 205 440 203L330 196C315 198 300 200 290 196L250 205C200 212 140 215 110 212C92 210 82 206 80 200Z" fill="#E8EEF9" stroke="#0E3A8A" stroke-width="4"/>' +
          '<g fill="none" stroke="#0E3A8A" stroke-width="2.4" opacity=".45"><path d="M190 70C205 85 225 80 235 62"/><path d="M300 62C315 80 335 78 350 64"/><path d="M400 95C410 110 430 110 440 125"/><path d="M130 120C150 130 160 115 175 128"/></g>' +
          '<path d="M175 150C220 112 330 112 385 150" fill="none" stroke="#FF6B0A" stroke-width="14" stroke-linecap="round"/><ellipse cx="290" cy="165" rx="30" ry="16" fill="#FFE3D1" stroke="#FF6B0A" stroke-width="3"/>' +
          '<ellipse cx="252" cy="192" rx="20" ry="9" fill="#FBF7EE" stroke="#FF6B0A" stroke-width="3"/><path d="M248 201L244 214" stroke="#FF6B0A" stroke-width="3"/><circle cx="243" cy="222" r="9" fill="url(#tsg-ball-or)"/>' +
          '<path d="M295 196H335V226H295Z" fill="#DCE3F2" stroke="#0E3A8A" stroke-width="3"/><ellipse cx="312" cy="246" rx="30" ry="20" fill="#DCE3F2" stroke="#0E3A8A" stroke-width="3"/><path d="M290 264H334L326 300H298Z" fill="#DCE3F2" stroke="#0E3A8A" stroke-width="3"/><rect x="299" y="300" width="26" height="36" fill="#DCE3F2" stroke="#0E3A8A" stroke-width="3"/>' +
          '<ellipse cx="405" cy="245" rx="60" ry="36" fill="url(#tsg-leaf)" stroke="#1F8B5C" stroke-width="3"/><g fill="none" stroke="#1F8B5C" stroke-width="2.4"><path d="M360 238C385 223 425 223 450 238"/><path d="M362 253C390 240 422 240 448 253"/><path d="M372 267C392 259 420 259 440 267"/></g></g>' +
          '<g font-size="10.5" fill="#0E1B3D"><text x="4" y="26" font-weight="700" fill="#0E3A8A">cerebrum</text><text x="4" y="44" font-weight="700" fill="#C24E00">corpus callosum</text><text x="4" y="62">thalamus</text><text x="4" y="80">hypothalamus</text><text x="4" y="98">pituitary gland</text><text x="4" y="116">midbrain</text>' +
          '<text x="4" y="134">pons</text><text x="4" y="152">medulla oblongata</text><text x="4" y="170">spinal cord</text><text x="336" y="178" text-anchor="end" font-weight="700" fill="#1F8B5C">cerebellum</text>' +
          '<text x="120" y="12" fill="#5A6278">front</text><text x="300" y="12" fill="#5A6278" text-anchor="end">back</text></g>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M62 23L150 48M104 41L190 66M56 59L214 88M80 77L200 101M94 95L197 117M58 112L228 108M34 131L222 129M114 149L231 147M74 167L234 165M300 170L288 140"/></g></svg>',
        cap: 'The brain cut down the middle, seen from the side.',
        pts: ['<b>Cerebrum</b>: the largest part; its two halves are joined by the corpus callosum.', 'Brain stem = midbrain + pons + medulla oblongata, leading into the spinal cord.', 'Grey matter is outside in the brain, inside in the spinal cord.'] },
      { t: 'Parts of the brain and their jobs', wide: true,
        head: ['Region', 'Part', 'Job'],
        rows: [['Forebrain', 'Cerebrum', 'intelligence, memory, thinking, will; voluntary actions; senses'], ['Forebrain', 'Thalamus', 'relay centre for sensory impulses (pain, touch, temperature)'], ['Forebrain', 'Hypothalamus', 'body temperature, hunger, thirst, sleep, emotions; controls the pituitary'], ['Midbrain', 'Corpora quadrigemina', 'reflexes of sight and hearing'], ['Hindbrain', 'Cerebellum', 'balance, posture, coordination of voluntary movements'], ['Hindbrain', 'Pons', 'relays impulses; helps regulate breathing'], ['Hindbrain', 'Medulla oblongata', 'heart beat, breathing, blood pressure; swallowing, coughing, sneezing, vomiting']],
        pts: ['Balance = cerebellum; thinking = cerebrum.', '“Medulla minds the machinery”: life support.'] },
      { t: 'Spinal cord and nerves', given: 'The spinal cord continues from the medulla, inside the vertebral column',
        fig: '<svg viewBox="0 0 300 170" font-family="Plus Jakarta Sans, sans-serif"><ellipse cx="120" cy="86" rx="56" ry="46" fill="#FBF7EE" stroke="#0E3A8A" stroke-width="2" filter="url(#tsg-shadow)"/>' +
          '<path d="M106 61Q96 43 90 51Q86 67 102 83Q86 101 90 119Q98 127 108 109L114 97H126L132 109Q142 127 150 119Q154 101 138 83Q154 67 150 51Q144 43 134 61L126 75H114Z" fill="#9AA3B5" stroke="#5A6278"/><circle cx="120" cy="86" r="3.5" fill="#FFFFFF" stroke="#0E3A8A"/>' +
          '<path d="M146 54Q166 44 184 43" fill="none" stroke="#1F8B5C" stroke-width="3"/><ellipse cx="196" cy="43" rx="12" ry="8" fill="url(#tsg-ball-gr)"/><path d="M207 46Q222 60 232 82" fill="none" stroke="#1F8B5C" stroke-width="3"/>' +
          '<path d="M148 114Q196 116 232 90" fill="none" stroke="#0E3A8A" stroke-width="3"/><path d="M232 86H292" stroke="#5A4AA8" stroke-width="5"/>' +
          '<g font-size="10.5"><text x="4" y="30" fill="#0E1B3D">white matter</text><text x="4" y="148" fill="#0E1B3D">grey matter</text><text x="120" y="164" text-anchor="middle" fill="#0E1B3D">central canal</text>' +
          '<text x="148" y="14" font-weight="700" fill="#1F8B5C">dorsal root (sensory)</text><text x="214" y="38" fill="#1F8B5C">ganglion</text><text x="252" y="64" font-weight="700" fill="#5A4AA8">spinal</text><text x="252" y="77" font-weight="700" fill="#5A4AA8">nerve</text><text x="296" y="138" text-anchor="end" font-weight="700" fill="#0E3A8A">ventral root (motor)</text></g>' +
          '<g stroke="#5A6278" stroke-width="1.1"><path d="M60 32L76 60M50 140L96 116M120 153V90M164 18L162 47M232 128L196 112"/></g></svg>',
        box: ['spinal cord: grey matter <b>inside</b>, white matter outside', 'cranial nerves: 12 pairs (sensory, motor or mixed)', 'spinal nerves: 31 pairs (all mixed)'],
        pts: ['Sensory fibres enter by the dorsal root; motor fibres leave by the ventral root.', 'Central canal runs down the middle, filled with CSF.'] }
    ] },
    { h: 'Part C: Autonomic system and reflexes', panels: [
      { t: 'Autonomic nervous system', given: 'Controls involuntary organs; two parts with opposite effects',
        fig: '<svg viewBox="0 0 280 130" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M18 56Q70 10 122 56Q70 102 18 56Z" fill="#FFFFFF" stroke="#0E1B3D" stroke-width="1.6"/><path d="M158 56Q210 10 262 56Q210 102 158 56Z" fill="#FFFFFF" stroke="#0E1B3D" stroke-width="1.6"/></g>' +
          '<circle cx="70" cy="56" r="22" fill="url(#tsg-ball-gr)"/><circle cx="70" cy="56" r="13" fill="#0E1B3D"/><circle cx="210" cy="56" r="22" fill="url(#tsg-ball-gr)"/><circle cx="210" cy="56" r="4.5" fill="#0E1B3D"/>' +
          '<g font-size="10.5" text-anchor="middle"><text x="70" y="104" font-weight="700" fill="#C23A3A">sympathetic</text><text x="70" y="119" fill="#5A6278">pupil dilates</text><text x="210" y="104" font-weight="700" fill="#1F8B5C">parasympathetic</text><text x="210" y="119" fill="#5A6278">pupil constricts</text></g></svg>',
        head: ['Organ', 'Sympathetic', 'Parasympathetic'],
        rows: [['Heart beat', 'faster', 'slower'], ['Breathing', 'faster', 'slower'], ['Digestion, saliva', 'slows', 'speeds up'], ['Nerves arise from', 'thoracic and lumbar cord', 'brain and sacral cord']],
        pts: ['Sympathetic: “fight or flight”. Parasympathetic: “rest and digest”.'] },
      { t: 'Reflex arc', wide: true, given: 'Reflex action: a sudden, automatic, involuntary response to a stimulus',
        fig: '<svg viewBox="0 0 340 180" font-family="Plus Jakarta Sans, sans-serif"><ellipse cx="250" cy="84" rx="50" ry="42" fill="#FBF7EE" stroke="#0E3A8A" stroke-width="2" filter="url(#tsg-shadow)"/>' +
          '<path d="M238 63Q229 47 224 54Q220 68 234 82Q220 98 224 114Q231 121 240 105L245 95H255L260 105Q269 121 276 114Q280 98 266 82Q280 68 276 54Q271 47 262 63L255 75H245Z" fill="#9AA3B5" stroke="#5A6278"/><circle cx="250" cy="84" r="3" fill="#FFFFFF" stroke="#0E3A8A"/>' +
          '<rect x="10" y="32" width="40" height="18" rx="3" fill="url(#tsg-flesh)" stroke="#C46A2B"/><circle cx="46" cy="41" r="3.5" fill="#FF6B0A"/>' +
          '<path d="M50 41C100 42 140 48 166 52" fill="none" stroke="#FF6B0A" stroke-width="2.6" marker-end="url(#tsa-or)"/><ellipse cx="182" cy="53" rx="12" ry="8" fill="url(#tsg-ball-or)"/><path d="M194 54C212 56 226 60 236 66" fill="none" stroke="#FF6B0A" stroke-width="2.6" marker-end="url(#tsa-or)"/>' +
          '<path d="M242 70C252 78 252 88 246 98" fill="none" stroke="#1F8B5C" stroke-width="2.6" marker-end="url(#tsa-green)"/><circle cx="242" cy="102" r="4.5" fill="#0E3A8A"/>' +
          '<path d="M238 104C214 114 180 122 150 128C120 134 90 142 72 148" fill="none" stroke="#0E3A8A" stroke-width="2.6" marker-end="url(#tsa-navy)"/><ellipse cx="44" cy="152" rx="26" ry="11" fill="url(#tsg-flesh)" stroke="#C23A3A"/>' +
          '<g font-size="10.5"><text x="4" y="20" fill="#0E1B3D">receptor (skin)</text><text x="62" y="66" font-weight="700" fill="#C24E00">sensory neuron</text><text x="182" y="32" text-anchor="middle" fill="#0E1B3D">dorsal root ganglion</text>' +
          '<text x="336" y="20" text-anchor="end" font-weight="700" fill="#1F8B5C">interneuron</text><text x="250" y="146" text-anchor="middle" font-weight="700" fill="#0E3A8A">spinal cord</text><text x="118" y="158" font-weight="700" fill="#0E3A8A">motor neuron</text><text x="4" y="176" font-weight="700" fill="#C23A3A">effector (muscle)</text></g>' +
          '<path d="M300 24L250 80" stroke="#5A6278" stroke-width="1.1"/></svg>',
        box: ['receptor → sensory neuron → interneuron (spinal cord) → motor neuron → effector'],
        pts: ['“Rats Smell Interesting Meat Everywhere”: the five links in order.', 'The spinal cord acts first, so the hand moves before you feel the pain.', 'Sensory neuron cell body: in the dorsal root ganglion.'] },
      { t: 'Spinal and brain reflexes', given: 'Some reflexes are run by the spinal cord, some by the brain',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><rect x="10" y="86" width="90" height="12" rx="3" fill="url(#tsg-paper)" stroke="#9A8C6A"/><path d="M20 98V146M90 98V146" stroke="#9A8C6A" stroke-width="5"/>' +
          '<path d="M16 72L118 76" stroke="#E7B48F" stroke-width="22" stroke-linecap="round"/><path d="M122 80L132 140" stroke="#E7B48F" stroke-width="16" stroke-linecap="round"/><path d="M124 82L182 128" stroke="#E7B48F" stroke-width="16" stroke-linecap="round" opacity=".45"/>' +
          '<circle cx="124" cy="70" r="8" fill="url(#tsg-ball-grey)"/><path d="M196 46L150 86" stroke="#8A6A45" stroke-width="4" stroke-linecap="round"/><rect x="138" y="80" width="22" height="12" rx="3" fill="url(#tsg-metal)" stroke="#5A6278" transform="rotate(-41 149 86)"/>' +
          '<path d="M160 124Q182 110 194 96" fill="none" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="10.5"><text x="252" y="40" text-anchor="end" fill="#0E1B3D">tap below the knee</text><text x="252" y="128" text-anchor="end" font-weight="700" fill="#C24E00">leg kicks</text><text x="252" y="142" text-anchor="end" fill="#5A6278">forward</text><text x="16" y="44" font-weight="700" fill="#0E3A8A">knee jerk</text></g></svg>',
        head: ['Controlled by', 'Examples'],
        rows: [['Spinal cord', 'knee jerk; pulling the hand from a hot object'], ['Brain', 'blinking; narrowing of the pupil in bright light']],
        pts: ['The effector is a muscle or gland that carries out the response.'] }
    ] }
  ],
  tricks: [
    'Dendrites deliver to the cyton; the axon carries away.',
    'DAP from outside in: Dura, Arachnoid, Pia.',
    '12 from the head, 31 from the back: 43 pairs of nerves in all.',
    'S for Stress (sympathetic), P for Peace (parasympathetic).',
    'Cord is “inside-out”: grey in, white out. Brain: grey out, white in.',
    'Thermostat, hunger, thirst, sleep: the hypothalamus.'
  ],
  tips: [
    'Label the neuron fully: dendrites, cyton, nucleus, Nissl’s granules, axon, myelin sheath, node of Ranvier, axon terminals, synaptic knobs.',
    'Draw the reflex arc with arrows showing the direction of the impulse, and name all five links.',
    'In the brain table questions, match each part with one clear job.',
    'For the meninges, always give the order from outside to inside.',
    'Give acetylcholine as the example of a neurotransmitter.'
  ],
  mist: [
    'Calling the cerebellum the largest part of the brain: the cerebrum is.',
    'Writing 31 pairs of cranial nerves and 12 pairs of spinal nerves (the other way round).',
    'Saying dendrites carry impulses away from the cyton.',
    'Saying the thalamus controls hunger and thirst: that is the hypothalamus.',
    'Saying the sympathetic system slows the heart.',
    'Saying neurons touch at a synapse: there is a gap.'
  ]
};
