/* Answer writing: Tamil Nadu SSLC (Class 10) Science, English medium (Science Studio, TN Class 10). Drawn by static/js/answer_writing.js;
   shape in tools/answer_writing/check.js. Units and notation follow the Samacheer Kalvi Class 10 Science textbook (Units 1 to 23).
   Questions are written in the style of the TN SSLC paper by EduAakashaA; they are not copied from any past paper, and the marking schemes
   are illustrative, not the board's own. The paper design is in app/data/tnscience10_weights.py and the source line below. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" fill="' + INK + '">' + s + '</text>'; }
  function ln(d, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 2) + '"/>'; }
  function zz(y) { return ln('M145 ' + y + ' l5 -6 l10 12 l10 -12 l10 12 l10 -12 l5 6'); } // a resistor from x 145 to x 195

  // Q33: three resistors in parallel across a battery. meters: key K and ammeter A drawn; cur: currents I, I1, I2, I3 marked.
  function circuit(meters, cur) {
    return '<svg viewBox="0 0 300 150" role="img" aria-label="Circuit: resistors R1, R2 and R3 connected in parallel between two common points, joined to a battery' +
      (meters ? ', a plug key K and an ammeter A in the main line' : ' only, with no key or ammeter') +
      (cur ? '. The main current I divides into I1, I2 and I3 in the three resistors' : '. No currents are marked') + '">' +
      ln('M110 25 V95 M230 25 V95') +
      [25, 60, 95].map(function (y, i) {
        return ln('M110 ' + y + ' H145 M195 ' + y + ' H230') + zz(y) + tx(161, y - 10, 'R<tspan font-size="8" dy="3">' + (i + 1) + '</tspan>') +
          (cur ? tx(116, y - 5, 'I<tspan font-size="8" dy="3">' + (i + 1) + '</tspan>', 10) : '');
      }).join('') +
      ln('M110 60 H40 V130 H80 M88 130 H' + (meters ? '128' : '270') + ' M230 60 H270 V130') +
      ln('M80 118 V142', 2) + ln('M88 124 V136', 3.5) + tx(76, 112, '+ V') +
      (meters ? '<circle cx="131" cy="130" r="3" fill="none" stroke="' + INK + '" stroke-width="1.5"/>' + ln('M134 129 L150 120', 1.8) +
        '<circle cx="153" cy="130" r="3" fill="none" stroke="' + INK + '" stroke-width="1.5"/>' + tx(136, 146, 'K') +
        ln('M156 130 H191 M209 130 H270') + '<circle cx="200" cy="130" r="9" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(196, 134, 'A') : '') +
      (cur ? tx(48, 54, 'I →', 11) : '') + '</svg>';
  }

  // Q35: structure of a neuron, as four students drew it. lv 0 rough, 1 no myelin sheath, 2 full with six labels, 3 full with eight labels.
  function neuron(lv) {
    var full = lv >= 2, labels = [
      ['dendrites', 2, 12, 'M30 15 L24 29'], ['cyton', 86, 34, 'M88 36 L74 56'], ['nucleus', 30, 136, 'M64 127 L60 77'],
      ['axon', 196, 108, 'M206 99 L240 72'], ['myelin sheath', 92, 46, 'M116 49 L108 63'], ['node of Ranvier', 172, 30, 'M190 33 L161 63'],
      ['Nissl’s granules', 92, 132, 'M100 122 L72 84'], ['synaptic knob', 240, 114, 'M274 104 L272 90']
    ];
    var show = lv === 0 ? [] : lv === 1 ? [0, 1, 2, 3] : lv === 2 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6, 7];
    return '<svg viewBox="0 0 320 140" role="img" aria-label="Neuron drawn by the student: a cyton with branched dendrites and a long axon' +
      (full ? ' covered by a myelin sheath in segments, with gaps (nodes of Ranvier), ending in fine branches with synaptic knobs' :
        lv === 1 ? ' with no myelin sheath drawn, ending in branched terminals' : ' drawn as a plain line, with no nucleus, myelin sheath or terminals') +
      '. Labels: ' + (lv === 0 ? 'cell body, axon' : show.map(function (i) { return labels[i][0]; }).join(', ')) + '">' +
      '<circle cx="60" cy="70" r="20" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      ln('M44 58 L28 42 L16 40 M28 42 L24 28 M42 82 L26 98 L12 100 M26 98 L22 112 M60 50 L58 32 L50 20 M58 32 L66 20 M52 89 L48 108', 1.8) +
      (lv === 0 ? ln('M80 70 H260') + tx(70, 30, 'cell body') + ln('M78 32 L66 52', 1) + tx(200, 96, 'axon') + ln('M210 86 L210 72', 1) :
        '<circle cx="60" cy="70" r="7" fill="none" stroke="' + INK + '" stroke-width="1.5"/>' +
        (full ? [[50, 60], [70, 58], [49, 80], [71, 82], [66, 63], [54, 84]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="1.4" fill="' + INK + '"/>'; }).join('') : '') +
        ln('M80 70 H250') +
        (full ? [92, 128, 164, 200].map(function (x) { return '<rect x="' + x + '" y="63" width="30" height="14" rx="6" fill="none" stroke="' + INK + '" stroke-width="1.6"/>'; }).join('') : '') +
        ln('M250 70 L270 56 M250 70 L272 70 M250 70 L270 84', 1.8) +
        [[272, 54], [275, 70], [272, 86]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="3" fill="none" stroke="' + INK + '" stroke-width="1.5"/>'; }).join('') +
        show.map(function (i) { var l = labels[i]; return tx(l[1], l[2], l[0]) + ln(l[3], 1); }).join('')) + '</svg>';
  }
  var P2 = 'Part II', P3 = 'Part III', P4 = 'Part IV';

  window.AW = {
    studio: 'tnscience10',
    pattern: {
      paper: 'Science theory paper (SSLC)', total: 75, time: '3 hours',
      extra: 'There are 15 minutes before writing starts to read the paper and check your particulars (the 2026 paper ran from 10 am to 1.15 pm). The other 25 marks are the practical exam, held in your school',
      rows: [
        ['I', '1 to 12', 'Multiple choice: answer all; write the option code and the answer', 1, 12],
        ['II', '13 to 22', 'Short answers: answer any 7 of 10, and Q22 is compulsory', 2, 14],
        ['III', '23 to 32', 'Answers in a paragraph, or problems: answer any 7 of 10, and Q32 is compulsory', 4, 28],
        ['IV', '33 to 35', 'Long answers: Q33 Physics, Q34 Chemistry, Q35 Biology, each an either-or choice', 7, 21]
      ],
      choice: 'Part I: all 12. Parts II and III: any seven of ten, and the compulsory question (Q22 in Part II, Q32 in Part III) must be one of your seven. Part IV: all three questions, choosing one of the two options in each; an option is often split into (i), (ii) and (iii). The paper’s own instructions: write and underline in blue or black ink, draw diagrams in pencil, and in Part IV draw diagrams wherever necessary.',
      source: 'Every source below was read on 13 December 2026. The four parts, the question numbers, the compulsory Q22 and Q32, the either-or Part IV (its Q33, Q34 and Q35 are Physics, Chemistry and Biology questions), the option code in Part I and the printed instructions on ink, pencil and diagrams: the 2023 SSLC Science paper (75 marks, 3 hours), a copy on docs.aglasem.com. The same design in EduAakashaA’s exam notes for this studio (from pw.live, careers360.com and writebyhand.co.in), and the same marks per part (12, 14, 28, 21, with 7 of 10 in Parts II and III) on getmyuni.com, Tamil Nadu 10th Science Exam Pattern (updated 1 September 2025). The 10 am to 1.15 pm timing on 30 March 2026, with writing from 10.15 am after time to read and check particulars, the 25 practical marks, and the warning about missing units and poorly labelled diagrams: careers360.com’s live report on the 2026 Science paper. Terms and values on this page (6.023 × 10<sup>23</sup>, R<sub>P</sub>, tetrarch, cyton, synaptic knob, the lens formula and sign convention): copies of the Samacheer Kalvi Class 10 Science textbook on brainkart.com. The Directorate of Government Examinations’ own pages on dge.tn.gov.in could not be opened from here, and we found no published valuation scheme, so the marks on the sheets below are illustrative.',
      marking: [
        'We found no published valuation scheme for SSLC Science. The schemes on this page split each answer into value points, as step marking usually works, so write each point where the examiner can see it.',
        'In a problem, write the given data, the formula, the substitution and the answer with its unit on separate lines. Careers360’s report on the 2026 paper lists missing units in numericals among the ways students lose marks.',
        'The paper asks for diagrams in pencil and, in Part IV, “wherever necessary”. The same report lists poorly labelled diagrams too, so label every part you name in the answer.',
        'A chemical equation should be balanced, with correct formulas, and the type of reaction named when the question asks for it.',
        'The paper is set on the Samacheer Kalvi textbook, so definitions, terms and values are safest in the book’s words: tetrarch, cyton, Nissl’s granules, R<sub>P</sub>, 6.023 × 10<sup>23</sup>.'
      ]
    },
    questions: [
      {
        ch: 'Unit 7 · Atoms and Molecules', sec: P2, marks: 2, kind: 'Problem',
        q: 'Calculate the number of moles and the number of atoms present in 46 g of sodium. (Atomic mass of Na = 23)',
        scheme: [
          ['Number of moles = mass/atomic mass = 46/23', 0.5],
          ['= 2 moles', 0.5],
          ['Number of atoms = number of moles × Avogadro number (6.023 × 10<sup>23</sup>)', 0.5],
          ['= 2 × 6.023 × 10<sup>23</sup> = 1.2046 × 10<sup>24</sup> atoms', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Turned the mole formula upside down, so every number after it is wrong. The half mark is for the second step, which is the right method applied to the wrong number of moles.', lines: [
            { t: '14) No. of moles = atomic mass/mass = 23/46', k: 'no', n: 'upside down: mass/atomic mass' },
            { t: '= 0.5 mole', k: 'no' },
            { t: 'No. of atoms = 0.5 × 6.023 × 10<sup>23</sup>', m: 0.5, k: 'half', n: 'right step, wrong moles' },
            { t: '= 3.0115 × 10<sup>23</sup> atoms', k: 'no' }
          ] },
          medium: { score: 1, why: 'The moles are right. Then the moles were divided by the Avogadro number instead of multiplied, giving less than one atom in 46 g of sodium. That alone should have rung a bell.', lines: [
            'Ans 14) Mass of Na = 46 g, atomic mass = 23',
            { t: 'No. of moles = mass/atomic mass = 46/23', m: 0.5, k: 'ok' },
            { t: '= 2 moles', m: 0.5, k: 'ok' },
            { t: 'No. of atoms = 2/6.023 × 10<sup>23</sup>', k: 'no', n: 'multiply by N<sub>A</sub>, not divide' },
            { t: '= 3.32 × 10<sup>−24</sup> atoms', k: 'no', n: 'less than one atom?' }
          ] },
          good: { score: 1.5, why: 'Every step is right until the last line, where 12.046 × 10<sup>23</sup> was rewritten as 1.2046 × 10<sup>23</sup>. Moving the decimal point one place left must raise the power by one. Stopping at 12.046 × 10<sup>23</sup>, as the book’s own solved problems often do, would have been safe.', lines: [
            'Ans 14) Given: mass = 46 g, atomic mass of Na = 23',
            { t: 'No. of moles = mass/atomic mass = 46/23 = 2', m: 1, k: 'ok' },
            { t: 'No. of atoms = moles × 6.023 × 10<sup>23</sup>', m: 0.5, k: 'ok' },
            '= 2 × 6.023 × 10<sup>23</sup>',
            { box: '= 1.2046 × 10<sup>23</sup> atoms', k: 'care', n: '10<sup>24</sup>: the power slipped' }
          ] },
          excellent: { score: 2, why: 'Data, formula, substitution and answer for each part, with the textbook value of the Avogadro number and both answers boxed: 2 moles and the number of atoms.', lines: [
            'Ans 14) Given: mass of Na = 46 g, atomic mass = 23',
            { t: 'No. of moles = mass/atomic mass = 46/23', m: 0.5, k: 'ok' },
            { box: '= 2 moles', m: 0.5, k: 'ok' },
            { t: 'No. of atoms = no. of moles × 6.023 × 10<sup>23</sup>', m: 0.5, k: 'ok' },
            '= 2 × 6.023 × 10<sup>23</sup> = 12.046 × 10<sup>23</sup>',
            { box: '= 1.2046 × 10<sup>24</sup> atoms', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'One mole of any element is its atomic mass in grams and holds 6.023 × 10<sup>23</sup> atoms. So moles = mass/atomic mass, and atoms = moles × 6.023 × 10<sup>23</sup>. Poor inverted the first relation and Medium the second; a sense of size (46 g of a metal holds a huge number of atoms) catches both. The book prints 6.023 × 10<sup>23</sup>; the modern value is 6.022 × 10<sup>23</sup>. Use the book’s value here.',
          question: 'The question asks for two things, moles and atoms, so it carries two answers. A 2-mark problem is four half-mark steps here, which is why even Poor’s second line earned something.'
        }
      },
      {
        ch: 'Unit 12 · Plant Anatomy and Plant Physiology', sec: P2, marks: 2, kind: 'Differences',
        q: 'Write any two differences between a dicot root and a monocot root.',
        scheme: [
          ['First difference, stated for both roots: xylem tetrarch (four groups) in a dicot root, polyarch (many groups) in a monocot root', 1],
          ['Second difference, stated for both roots: pith absent in an old dicot root (present only when young), present in a monocot root; or conjunctive tissue parenchyma in a dicot root, sclerenchyma in a monocot root; or secondary growth present in a dicot root, absent in a monocot root', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote about seeds and leaves, not roots. The one root fact (four xylem groups) is right but given for the dicot root alone, so it earns half. A difference names a feature and states it for both roots.', lines: [
            { t: '15) Dicot has two cotyledons, monocot has one.', k: 'no', n: 'that is the seed, not the root' },
            { t: 'Monocot leaves have parallel venation.', k: 'no', n: 'not the root' },
            { t: 'Dicot root has 4 xylem groups.', m: 0.5, k: 'half', n: 'and the monocot root?' }
          ] },
          medium: { score: 1, why: 'One correct difference in the book’s terms. The second one belongs to the stem: scattered vascular bundles are a feature of the monocot stem, not the root.', lines: [
            'Ans 15) Dicot root | Monocot root',
            { t: '1. Xylem: tetrarch | polyarch', m: 1, k: 'ok' },
            { t: '2. Vascular bundles in a ring | scattered', k: 'no', n: 'that is the stem' }
          ] },
          good: { score: 1.5, why: 'Two real differences laid out well, but the first is vague. “Fewer” and “more” do not tell the examiner how many; tetrarch and polyarch do.', lines: [
            'Ans 15) Character | Dicot root | Monocot root',
            { t: '1. Xylem groups | fewer | more', m: 0.5, k: 'half', n: 'name them: tetrarch, polyarch' },
            { t: '2. Pith | absent in old root | present', m: 1, k: 'ok' }
          ] },
          excellent: { score: 2, why: 'A three-column table: the feature, then the dicot root and the monocot root side by side, in the textbook’s terms. A third difference is added in case one is not accepted.', lines: [
            'Ans 15) Character | Dicot root | Monocot root',
            { t: '1. Xylem | tetrarch (4 groups) | polyarch (many)', m: 1, k: 'ok' },
            { t: '2. Pith | absent in an old root | present, stores starch', m: 1, k: 'ok' },
            '3. Conjunctive tissue | parenchyma | sclerenchyma'
          ] }
        },
        gap: {
          concept: 'Root, stem and leaf of dicots and monocots each have their own table in the book. Medium borrowed a stem feature; Poor answered about the whole plant. Learn the root table as root facts: xylem groups, pith, conjunctive tissue.',
          question: '“Differences between X and Y” wants each point to name the feature and state it for both. A table with a Character column does that automatically, and one extra row is cheap insurance.'
        }
      },
      {
        ch: 'Unit 2 · Optics', sec: P3, marks: 4, kind: 'Problem',
        q: 'An object 4 cm high is placed 15 cm in front of a convex lens of focal length 10 cm. Find the position, size and nature of the image.',
        scheme: [
          ['Data with the sign convention: u = −15 cm, f = +10 cm, h = +4 cm', 0.5],
          ['Lens formula 1/f = 1/v − 1/u', 0.5],
          ['1/v = 1/10 − 1/15 = 1/30, so v = +30 cm, with the unit', 1],
          ['Magnification m = h′/h = v/u = 30/(−15) = −2', 1],
          ['Size of the image h′ = m × h = −8 cm', 0.5],
          ['Nature: real, inverted, magnified, 30 cm on the other side of the lens', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Knew both formulas but used no signs, so u went in as +15 and the image came out virtual. The two half marks are for the formulas; every value after them is wrong.', lines: [
            { t: '25) u = 15 cm, f = 10 cm, h = 4 cm', k: 'no', n: 'signs? u = −15 cm' },
            { t: '1/f = 1/v − 1/u', m: 0.5, k: 'ok' },
            { t: '1/v = 1/10 + 1/15 = 5/30, v = 6 cm', k: 'no', n: 'u taken as +15' },
            { t: 'm = v/u = 6/15 = 0.4', m: 0.5, k: 'half', n: 'formula right, values wrong' },
            { t: 'h′ = 0.4 × 4 = 1.6 cm. Virtual, erect, small.', k: 'no' }
          ] },
          medium: { score: 2, why: 'The image position is found correctly with signs. Then the magnification was written as u/v. For a lens m = v/u, and an object between F and 2F always gives a magnified image, not a diminished one.', lines: [
            { t: 'Ans 25) u = −15 cm, f = +10 cm, h = 4 cm', m: 0.5, k: 'ok' },
            { t: '1/f = 1/v − 1/u', m: 0.5, k: 'ok' },
            '1/v = 1/f + 1/u = 1/10 − 1/15 = 1/30',
            { t: 'v = 30 cm', m: 1, k: 'ok' },
            { t: 'm = u/v = −15/30 = −0.5', k: 'no', n: 'for a lens m = v/u' },
            { t: 'h′ = −0.5 × 4 = −2 cm. Real, inverted, diminished', k: 'no', n: 'follows the wrong m' }
          ] },
          good: { score: 3.5, why: 'A model solution with one slip: v was written as 30 with no unit. The position of the image is a length, so the line earns only half of its mark.', lines: [
            { t: 'Ans 25) u = −15 cm, f = +10 cm, h = +4 cm', m: 0.5, k: 'ok' },
            { t: 'Lens formula: 1/f = 1/v − 1/u', m: 0.5, k: 'ok' },
            '1/v = 1/f + 1/u = 1/10 − 1/15 = (3 − 2)/30 = 1/30',
            { t: 'v = 30', m: 0.5, k: 'care', n: 'unit? v = +30 cm' },
            { t: 'm = v/u = 30/(−15) = −2', m: 1, k: 'ok' },
            { t: 'h′ = m × h = −2 × 4 = −8 cm', m: 0.5, k: 'ok' },
            { t: 'Real, inverted, magnified, behind the lens', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 4, why: 'Signs set before anything else, the formula, the working, v boxed with its sign and unit, then m, h′ and the nature, which agrees with the numbers: v positive means real, m negative means inverted.', lines: [
            { t: 'Ans 25) Given: h = +4 cm, u = −15 cm, f = +10 cm', m: 0.5, k: 'ok' },
            { t: 'Lens formula: 1/f = 1/v − 1/u', m: 0.5, k: 'ok' },
            '1/v = 1/f + 1/u = 1/10 + 1/(−15)',
            '= (3 − 2)/30 = 1/30',
            { box: 'v = +30 cm', m: 1, k: 'ok' },
            { t: 'm = h′/h = v/u = 30/(−15) = −2', m: 1, k: 'ok' },
            { box: 'h′ = m × h = −2 × 4 = −8 cm', m: 0.5, k: 'ok' },
            { t: 'Image: 30 cm on the other side of the lens, real,', m: 0.5, k: 'ok' },
            'inverted and magnified (twice the size of the object).'
          ] }
        },
        gap: {
          concept: 'The sign convention is part of the physics: distances are measured from the optical centre, and those measured against the direction of the incident light are negative. With u = −15 cm, v comes out positive, so the image is real. Poor’s missing sign turned a real image into a virtual one; Medium knew the signs but swapped v/u.',
          question: '“Position, size and nature” is three answers: v, h′ and a description. Medium and Poor gave a nature that contradicted their own numbers; checking it against the signs of v and m would have shown the error.'
        }
      },
      {
        ch: 'Unit 10 · Types of Chemical Reactions', sec: P3, marks: 4, kind: 'Equations',
        q: 'Write a balanced chemical equation for each of the following and name the type of reaction. (i) Calcium carbonate is heated strongly. (ii) A piece of zinc is dropped into copper sulphate solution. (iii) Silver nitrate solution is added to sodium chloride solution. (iv) Hydrogen burns in oxygen.',
        scheme: [
          ['(i) CaCO<sub>3</sub> → CaO + CO<sub>2</sub> (heat): thermal decomposition (equation ½, type ½)', 1],
          ['(ii) Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu: single displacement (equation ½, type ½)', 1],
          ['(iii) AgNO<sub>3</sub> + NaCl → AgCl↓ + NaNO<sub>3</sub>: double displacement, precipitation (equation ½, type ½)', 1],
          ['(iv) 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O: combination (balanced equation ½, type ½)', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Two equations are right, but both types are wrong, and (iii) and (iv) are left without equations. Each part has two half marks; this sheet collects only two of the eight.', lines: [
            { t: '26) (i) CaCO<sub>3</sub> → CaO + CO<sub>2</sub>', m: 0.5, k: 'ok' },
            { t: 'Combination reaction', k: 'no', n: 'one breaks into two: decomposition' },
            { t: '(ii) Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu', m: 0.5, k: 'ok' },
            { t: 'Double displacement', k: 'no', n: 'only Zn swaps with Cu: single' },
            { t: '(iii) A white precipitate is formed.', k: 'no', n: 'equation and type?' }
          ] },
          medium: { score: 2.5, why: 'Every equation except (iv) is right, but two types are confused: in (ii) only one element changes place, and (iii) has no acid or base. In (iv) hydrogen and oxygen were written as atoms, not as the molecules H<sub>2</sub> and O<sub>2</sub>.', lines: [
            { t: 'Ans 26) (i) CaCO<sub>3</sub> → CaO + CO<sub>2</sub> (heat)', m: 0.5, k: 'ok' },
            { t: 'Decomposition reaction', m: 0.5, k: 'ok' },
            { t: '(ii) Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu', m: 0.5, k: 'ok' },
            { t: 'Double displacement reaction', k: 'no', n: 'single displacement' },
            { t: '(iii) AgNO<sub>3</sub> + NaCl → AgCl↓ + NaNO<sub>3</sub>', m: 0.5, k: 'ok' },
            { t: 'Neutralisation reaction', k: 'no', n: 'no acid or base: precipitation' },
            { t: '(iv) 2H + O → H<sub>2</sub>O', k: 'no', n: 'gases are H<sub>2</sub> and O<sub>2</sub>' },
            { t: 'Combination reaction', m: 0.5, k: 'ok' }
          ] },
          good: { score: 3.5, why: 'All four types are right and three equations are balanced. The last equation was left as H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O, with two oxygen atoms on the left and one on the right.', lines: [
            { t: 'Ans 26) (i) CaCO<sub>3</sub> → CaO + CO<sub>2</sub> (heat)', m: 0.5, k: 'ok' },
            { t: 'Thermal decomposition reaction', m: 0.5, k: 'ok' },
            { t: '(ii) Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu', m: 0.5, k: 'ok' },
            { t: 'Single displacement reaction', m: 0.5, k: 'ok' },
            { t: '(iii) AgNO<sub>3</sub> + NaCl → AgCl↓ + NaNO<sub>3</sub>', m: 0.5, k: 'ok' },
            { t: 'Double displacement (precipitation)', m: 0.5, k: 'ok' },
            { t: '(iv) H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O', k: 'care', n: 'not balanced: 2H<sub>2</sub> + O<sub>2</sub>' },
            { t: 'Combination reaction', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 4, why: 'Each part on its own line: the balanced equation with states and the condition, then the type with the reason in a few words. The atoms of (iv) are counted to prove the balance.', lines: [
            { t: 'Ans 26) (i) CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) (heat)', m: 0.5, k: 'ok' },
            { t: 'Thermal decomposition: one compound splits on heating', m: 0.5, k: 'ok' },
            { t: '(ii) Zn(s) + CuSO<sub>4</sub>(aq) → ZnSO<sub>4</sub>(aq) + Cu(s)', m: 0.5, k: 'ok' },
            { t: 'Single displacement: zinc displaces copper', m: 0.5, k: 'ok' },
            { t: '(iii) AgNO<sub>3</sub>(aq) + NaCl(aq) → AgCl(s)↓ + NaNO<sub>3</sub>(aq)', m: 0.5, k: 'ok' },
            { t: 'Double displacement (precipitation): ions swap', m: 0.5, k: 'ok' },
            { t: '(iv) 2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(l)', m: 0.5, k: 'ok' },
            { t: 'Combination: two reactants form one product', m: 0.5, k: 'ok' },
            'Check (iv): H 4 = 4, O 2 = 2 ✓'
          ] }
        },
        gap: {
          concept: 'The type follows from the equation: one reactant into two products is decomposition, an element swapping into a compound is single displacement, two compounds swapping ions is double displacement, two reactants into one product is combination. Medium named types from memory instead of reading them off the equation.',
          question: 'Each part asks for two things, an equation and a type, so a 4-mark question here is eight half marks. Poor’s “a white precipitate is formed” describes what is seen, which the question did not ask for.'
        }
      },
      {
        ch: 'Unit 4 · Electricity', sec: P4, marks: 7, kind: 'Derivation',
        q: '(i) Obtain an expression for the effective resistance R<sub>P</sub> of three resistors R<sub>1</sub>, R<sub>2</sub> and R<sub>3</sub> connected in parallel. Draw the circuit diagram. (ii) Resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel across a 6 V battery. Find the effective resistance and the current drawn from the battery.',
        scheme: [
          ['(i) Circuit diagram: R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub> in parallel across a battery, with a key and ammeter in the main line, and the currents I, I<sub>1</sub>, I<sub>2</sub>, I<sub>3</sub> marked', 1],
          ['The same potential difference V is across each resistor; the current divides: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>', 1],
          ['Ohm’s law: I<sub>1</sub> = V/R<sub>1</sub>, I<sub>2</sub> = V/R<sub>2</sub>, I<sub>3</sub> = V/R<sub>3</sub>, and for the combination I = V/R<sub>P</sub>', 1],
          ['V/R<sub>P</sub> = V/R<sub>1</sub> + V/R<sub>2</sub> + V/R<sub>3</sub>, so 1/R<sub>P</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>', 1],
          ['(ii) 1/R<sub>P</sub> = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 1', 1],
          ['R<sub>P</sub> = 1 Ω', 1],
          ['I = V/R<sub>P</sub> = 6/1 = 6 A', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'No diagram, and the series formula used for a parallel circuit, so both the result of (i) and R<sub>P</sub> in (ii) are wrong. The two half marks are for the equal voltage and the step I = V/R<sub>P</sub>. “V = IR” alone, not applied to any resistor, earns nothing.', lines: [
            { t: '33 (a) (i) In parallel, the voltage is the same.', m: 0.5, k: 'half', n: 'and I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>?' },
            { t: 'By Ohm’s law V = IR.', n: 'not applied to each resistor: no mark' },
            { t: 'So R<sub>P</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>', k: 'no', n: 'that is series' },
            { t: '(ii) R<sub>P</sub> = 2 + 3 + 6 = 11 Ω', k: 'no' },
            { t: 'I = V/R<sub>P</sub> = 6/11 = 0.55 A', m: 0.5, k: 'half', n: 'method right, R<sub>P</sub> wrong' }
          ] },
          medium: { score: 2.5, why: 'Started well, then wrote R<sub>P</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>: ohms on the left, 1/ohm on the right. In (ii) the sum happens to be exactly 1, and 1/1 = 1, so 1 Ω and 6 A look right by luck. For two 4 Ω resistors the same formula gives 0.5 Ω, not 2 Ω. A right number from a wrong formula earns nothing; only the step I = V/R<sub>P</sub> earns half a mark.', lines: [
            { fig: circuit(false, false), m: 0.5, k: 'half', n: 'no key, ammeter or currents' },
            '33 (a) (i) Same V across R<sub>1</sub>, R<sub>2</sub> and R<sub>3</sub>.',
            { t: 'Current divides: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>', m: 1, k: 'ok' },
            { t: 'I<sub>1</sub> = V/R<sub>1</sub>, I<sub>2</sub> = V/R<sub>2</sub>, I<sub>3</sub> = V/R<sub>3</sub>', m: 0.5, k: 'half', n: 'and I = V/R<sub>P</sub>?' },
            { t: 'So R<sub>P</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>', k: 'no', n: 'it is 1/R<sub>P</sub>' },
            { t: '(ii) R<sub>P</sub> = 1/2 + 1/3 + 1/6 = 1 Ω', k: 'no', n: '1 only because the sum is 1: no mark' },
            { t: 'I = V/R<sub>P</sub> = 6/1 = 6 A', m: 0.5, k: 'half', n: '½ for I = V/R<sub>P</sub>; 6 A not credited' }
          ] },
          good: { score: 6, why: 'A correct derivation and a correct problem. The diagram does not mark the currents the derivation uses, and the final current was written in volts: two small leaks, half a mark each.', lines: [
            { fig: circuit(true, false), m: 0.5, k: 'half', n: 'mark I, I<sub>1</sub>, I<sub>2</sub>, I<sub>3</sub>' },
            '33 (a) (i) Parallel: the same p.d. V across each resistor.',
            { t: 'Current divides: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>', m: 1, k: 'ok' },
            'Ohm’s law: I<sub>1</sub> = V/R<sub>1</sub>, I<sub>2</sub> = V/R<sub>2</sub>, I<sub>3</sub> = V/R<sub>3</sub>',
            { t: 'and for the combination I = V/R<sub>P</sub>', m: 1, k: 'ok' },
            'V/R<sub>P</sub> = V/R<sub>1</sub> + V/R<sub>2</sub> + V/R<sub>3</sub>',
            { box: '1/R<sub>P</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>', m: 1, k: 'ok' },
            { t: '(ii) 1/R<sub>P</sub> = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 1', m: 1, k: 'ok' },
            { t: 'R<sub>P</sub> = 1 Ω', m: 1, k: 'ok' },
            { t: 'I = V/R<sub>P</sub> = 6/1 = 6 V', m: 0.5, k: 'care', n: 'current is in A, not V' }
          ] },
          excellent: { score: 7, why: 'The diagram comes first with every current marked, each step of the derivation on its own line, the result boxed, then the problem in four lines with units and a check that the branch currents add up.', lines: [
            { fig: circuit(true, true), m: 1, k: 'ok' },
            '33 (a) (i) R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub> in parallel: the same p.d. V',
            { t: 'across each. The current divides: I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>', m: 1, k: 'ok' },
            'Ohm’s law: I<sub>1</sub> = V/R<sub>1</sub>, I<sub>2</sub> = V/R<sub>2</sub>, I<sub>3</sub> = V/R<sub>3</sub>',
            { t: 'and for the whole combination I = V/R<sub>P</sub>', m: 1, k: 'ok' },
            'So V/R<sub>P</sub> = V/R<sub>1</sub> + V/R<sub>2</sub> + V/R<sub>3</sub>. Dividing by V,',
            { box: '1/R<sub>P</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>', m: 1, k: 'ok' },
            { t: '(ii) 1/R<sub>P</sub> = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 1', m: 1, k: 'ok' },
            { box: 'R<sub>P</sub> = 1 Ω', m: 1, k: 'ok' },
            { box: 'I = V/R<sub>P</sub> = 6 V/1 Ω = 6 A', m: 1, k: 'ok' },
            'Check: I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub> = 3 + 2 + 1 = 6 A ✓ (R<sub>P</sub> &lt; 2 Ω)'
          ] }
        },
        gap: {
          concept: 'In parallel the voltage is shared and the currents add, so the reciprocals add: 1/R<sub>P</sub> = Σ 1/R, and R<sub>P</sub> is always less than the smallest resistance. Poor used the series rule; Medium got the reciprocal wrong and was rescued only by numbers whose sum is 1.',
          question: 'Q33 is the Physics question of Part IV, so it comes as (a) or (b) and you write one option in full. This option has two sub-parts and asks for a diagram, so the circuit, the derivation and the problem each carry their own marks.'
        }
      },
      {
        ch: 'Unit 15 · Nervous System', sec: P4, marks: 7, kind: 'Diagram',
        q: '(i) Draw the structure of a neuron and label any four parts. (ii) Describe the cyton, the dendrites and the axon. (iii) What is a synapse?',
        scheme: [
          ['(i) Neuron drawn: cyton with nucleus, branched dendrites, an axon with myelin sheath in segments, fine branches ending in synaptic knobs', 1],
          ['Any four correct labels (dendrites, cyton, nucleus, Nissl’s granules, axon, myelin sheath, node of Ranvier, synaptic knob), ½ each', 2],
          ['(ii) Cyton: the cell body, with a central nucleus and cytoplasm containing Nissl’s granules', 1],
          ['Dendrites: short branched fibres from the cyton that carry impulses towards the cyton', 1],
          ['Axon: a single long fibre covered by the myelin sheath, with gaps called nodes of Ranvier, ending in fine branches with synaptic knobs; it carries impulses away from the cyton', 1],
          ['(iii) Synapse: the junction between the synaptic knob of the axon of one neuron and the dendrite of the next, across which the impulse passes', 1]
        ],
        sheets: {
          poor: { score: 2, why: 'A rough diagram with two correct labels, and the three parts listed but not described. A synapse joins two neurons; the joint of a nerve and a muscle is a different junction.', lines: [
            { fig: neuron(0), m: 1.5, k: 'half', n: 'no nucleus, myelin or terminals; 2 labels' },
            { t: '35 (a) A neuron has cell body, dendrites, axon.', m: 0.5, k: 'half', n: 'describe each part' },
            { t: '(iii) Synapse is where a nerve meets a muscle.', k: 'no', n: 'junction of two neurons' }
          ] },
          medium: { score: 4.5, why: 'Four correct labels, but no myelin sheath or nodes of Ranvier drawn, and the descriptions of the cyton and axon leave those parts out too. The synapse is placed between a neuron and a muscle, which is wrong.', lines: [
            { fig: neuron(1), m: 2.5, k: 'half', n: 'no myelin sheath or nodes' },
            { t: '35 (a) (ii) Cyton: the cell body with a nucleus.', m: 0.5, k: 'half', n: 'Nissl’s granules?' },
            'Dendrites: short branches of the cyton; they',
            { t: 'carry impulses towards the cyton.', m: 1, k: 'ok' },
            { t: 'Axon: a long fibre; carries impulses away.', m: 0.5, k: 'half', n: 'myelin sheath, nodes, synaptic knobs?' },
            { t: '(iii) Synapse: gap between a neuron and a muscle.', k: 'no', n: 'between two neurons' }
          ] },
          good: { score: 6, why: 'A full diagram with six labels and a full description of the cyton and axon. The direction in the dendrites line was reversed in a hurry (the axon line shows the student knew it), and the synapse is not described in terms of the parts that meet.', lines: [
            { fig: neuron(2), m: 3, k: 'ok' },
            '35 (a) (ii) Cyton: cell body with a central nucleus and',
            { t: 'cytoplasm with Nissl’s granules.', m: 1, k: 'ok' },
            'Dendrites: short branched fibres of the cyton;',
            { t: 'they carry impulses away from the cyton.', m: 0.5, k: 'care', n: 'towards the cyton' },
            'Axon: one long fibre covered by myelin sheath,',
            'with gaps called nodes of Ranvier; ends in synaptic',
            { t: 'knobs; carries impulses away from the cyton.', m: 1, k: 'ok' },
            { t: '(iii) Synapse: the junction between two neurons.', m: 0.5, k: 'half', n: 'which parts meet?' }
          ] },
          excellent: { score: 7, why: 'The diagram is drawn first, in pencil, with eight labels; each part is described with what it contains and which way it carries the impulse; the synapse names the two parts that meet.', lines: [
            { fig: neuron(3), m: 3, k: 'ok' },
            '35 (a) (ii) Cyton (cell body): a central nucleus and',
            { t: 'cytoplasm with Nissl’s granules.', m: 1, k: 'ok' },
            'Dendrites: short, branched fibres from the cyton;',
            { t: 'they carry impulses towards the cyton.', m: 1, k: 'ok' },
            'Axon: a single long fibre covered by the myelin',
            'sheath, with gaps called nodes of Ranvier; it ends in',
            'fine branches with synaptic knobs, and it carries',
            { t: 'impulses away from the cyton.', m: 1, k: 'ok' },
            'Path: dendrite → cyton → axon → synaptic knob',
            '(iii) Synapse: the junction between the synaptic knob',
            'of the axon of one neuron and the dendrite of the',
            { t: 'next neuron.', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A neuron carries the impulse one way: in through the dendrites, through the cyton, out along the axon to its synaptic knobs, and across the synapse to the next neuron’s dendrites. Knowing that path gives the right direction for each part and the right definition of a synapse; Poor and Medium had neither.',
          question: 'This option has three sub-parts: a diagram, three descriptions and a definition. The diagram alone carries 3 of the 7 marks, so it is drawn first and labelled with the same words used in (ii).'
        }
      }
    ],
    tips: [
      { t: 'Use the reading time to choose', d: 'Read the whole paper before writing. Tick your seven in Part II and your seven in Part III, and decide the option you will write for each of Q33, Q34 and Q35.' },
      { t: 'Count the compulsory question in your seven', d: 'Q22 in Part II and Q32 in Part III are compulsory. Tick them first; then choose six more in each part.' },
      { t: 'Choose each Part IV option by its sub-parts', d: 'Q33 is Physics, Q34 Chemistry and Q35 Biology. Read every sub-part of both options and pick the one where you can write every step, equation and diagram.' },
      { t: 'Problems in four lines', d: 'Given data with units and signs, the formula, the substitution, and the answer boxed with its unit (cm, Ω, A, mol). A correct formula written out is a step the examiner can credit.' },
      { t: 'Diagrams in pencil, labels in the book’s words', d: 'The paper asks for pencil diagrams. Use straight label lines, and the same names you use in the answer: cyton, Nissl’s granules, node of Ranvier.' },
      { t: 'Balance every equation', d: 'Write correct formulas first (H<sub>2</sub>, O<sub>2</sub>, CuSO<sub>4</sub>), then balance, then count the atoms on both sides once.' },
      { t: 'Differences as a table', d: 'A Character column, then the two things compared, one row per difference. Write one row more than asked for.' },
      { t: 'Number exactly as the paper', d: 'Write 33 (a) (ii), not just 33, so the examiner knows the option you chose and the sub-part each line answers.' },
      { t: 'Answer only seven', d: 'An eighth answer in Part II or III uses time you need for the three 7-mark answers. The paper asks for seven.' }
    ],
    common: [
      { m: 'Using no signs in the lens formula, so u goes in as +15 cm.', fix: 'Set the signs before substituting: u = −15 cm for a real object, f = +10 cm for a convex lens.' },
      { m: 'Writing m = u/v for a lens.', fix: 'For a lens m = h′/h = v/u. A negative m means the image is inverted.' },
      { m: 'Writing the series formula, or R<sub>P</sub> instead of 1/R<sub>P</sub>, for resistors in parallel.', fix: '1/R<sub>P</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>. Take the reciprocal at the end; R<sub>P</sub> is less than the smallest resistance.' },
      { m: 'Dividing by the Avogadro number to find the number of atoms.', fix: 'Atoms = moles × 6.023 × 10<sup>23</sup>. Moles = mass/atomic mass, not the other way up.' },
      { m: 'Naming the type of reaction from memory.', fix: 'Read it off the equation: one into two is decomposition, one element swapping in is single displacement, two compounds swapping ions is double displacement.' },
      { m: 'Giving a stem feature as a root difference.', fix: 'Scattered vascular bundles belong to the monocot stem. For roots: xylem tetrarch or polyarch, pith absent (old dicot root) or present, conjunctive tissue parenchyma or sclerenchyma.' },
      { m: 'Calling a synapse the junction of a nerve and a muscle.', fix: 'A synapse joins the synaptic knob of one neuron’s axon to the dendrite of the next neuron.' }
    ],
    careless: [
      { m: 'Losing a power of ten: 12.046 × 10<sup>23</sup> rewritten as 1.2046 × 10<sup>23</sup>.', fix: 'When the decimal point moves one place left, the power goes up by one: 1.2046 × 10<sup>24</sup>.' },
      { m: 'A final answer with no unit, or the wrong one: v = 30, I = 6 V.', fix: 'Box every answer with its unit: v = +30 cm, I = 6 A.' },
      { m: 'An equation left unbalanced: H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O.', fix: 'Count each element on both sides: 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O.' },
      { m: 'Writing a direction backwards: dendrites carry impulses “away from” the cyton.', fix: 'Say the path once before writing: dendrite → cyton → axon → synaptic knob.' },
      { m: 'Mixing the two options of an either-or: (a)(i) with (b)(ii).', fix: 'Write the option letter in every answer number, such as 35 (a) (ii), and keep to one option.' },
      { m: 'Leaving out the compulsory question.', fix: 'Tick Q22 and Q32 on the question paper during the reading time, and count them in your seven.' }
    ],
    info: {
      title: 'How a full-mark SSLC Science answer is built',
      anatomy: [
        'Choose: in the reading time, your seven in Part II, seven in Part III, and one option each for Q33, Q34, Q35.',
        'Number: 33 (a) (ii), exactly as in the paper.',
        'Draw: the diagram first, in pencil, labelled in the book’s words.',
        'Problem: given with signs and units, formula, substitution, answer boxed with its unit.',
        'Equation: correct formulas, balanced, type named when asked.',
        'Check: Q22 and Q32 done, units written, atoms counted.'
      ],
      time: [['Part I · 12 × 1 mark', '15 min'], ['Part II · 7 × 2 marks', '30 min'], ['Part III · 7 × 4 marks', '55 min'], ['Part IV · 3 × 7 marks', '65 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option code and the answer'], ['2 marks', 'a definition, two differences or a short problem, 3 to 5 lines'], ['4 marks', 'a problem or explanation, 6 to 10 lines, with a figure if it helps'], ['7 marks', 'one option in full, every sub-part, about a page with a diagram']],
      verbs: [['Define', 'the textbook statement, with every condition in it'], ['Differences', 'a table: feature, then both things, one row each'], ['Calculate / Find', 'given, formula, substitution, answer with unit'], ['Obtain / Derive', 'every step from the law to the result, result boxed'], ['Draw and label', 'a pencil diagram, labels with straight lines'], ['Write the balanced equation', 'correct formulas, atoms counted'], ['Name the type', 'read it off the equation'], ['Describe', 'each part: what it has and what it does']],
      slips: ['A power of ten lost', 'An answer with no unit, or the wrong one', 'Equations not balanced', 'A direction written backwards', 'The compulsory question left out'],
      motto: 'Choose seven, draw it, balance it, give it a unit.'
    }
  };
})();
