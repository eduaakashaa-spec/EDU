/* Answer writing: CBSE Class 12 Physics (Physics Studio, Class 12). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Questions are written in CBSE style by EduAakashaA; the marking schemes are illustrative, in the style of the CBSE marking schemes. */
(function () {
  var INK = '#1B2E7A';
  var ring = '<svg viewBox="0 0 220 120" role="img" aria-label="A magnet falling north pole first towards a copper ring; the upper face of the ring acts as a north pole and repels it">' +
    '<rect x="88" y="6" width="34" height="50" rx="3" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="99" y="24" font-size="13" fill="' + INK + '">S</text><text x="99" y="50" font-size="13" fill="' + INK + '">N</text>' +
    '<path d="M140 14 v34" stroke="' + INK + '" stroke-width="2"/><path d="M134 42 l6 8 l6 -8" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="150" y="36" font-size="12" fill="' + INK + '">falling</text>' +
    '<ellipse cx="105" cy="88" rx="62" ry="14" fill="none" stroke="' + INK + '" stroke-width="2.5"/><text x="8" y="80" font-size="12" fill="' + INK + '">upper face</text><text x="8" y="94" font-size="12" fill="' + INK + '">acts as N</text>' +
    '<text x="150" y="116" font-size="12" fill="' + INK + '">copper ring</text></svg>';
  var dip = '<svg viewBox="0 0 270 92" role="img" aria-label="Electric dipole: charge minus q at A and plus q at B, 2a apart, centre O; point P on the axis at distance r from O; E due to plus q points away from B, E due to minus q points back towards A">' +
    '<path d="M10 52 H262" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<circle cx="40" cy="52" r="7" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="30" y="76" font-size="12" fill="' + INK + '">A (−q)</text>' +
    '<circle cx="100" cy="52" r="7" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="90" y="76" font-size="12" fill="' + INK + '">B (+q)</text>' +
    '<text x="64" y="46" font-size="12" fill="' + INK + '">O</text><path d="M40 30 H100 M40 26 V34 M100 26 V34" stroke="' + INK + '" stroke-width="1.5"/><text x="62" y="24" font-size="12" fill="' + INK + '">2a</text>' +
    '<circle cx="210" cy="52" r="3" fill="' + INK + '"/><text x="205" y="76" font-size="12" fill="' + INK + '">P</text><path d="M70 88 H210" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 3"/><text x="136" y="86" font-size="12" fill="' + INK + '">r</text>' +
    '<path d="M214 40 H258 M252 35 l7 5 l-7 5" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="226" y="32" font-size="11" fill="' + INK + '">E+</text>' +
    '<path d="M206 40 H184 M190 35 l-7 5 l7 5" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="176" y="32" font-size="11" fill="' + INK + '">E−</text></svg>';
  function phasor(labels) {
    return '<svg viewBox="0 0 230 150" role="img" aria-label="Phasor diagram of a series LCR circuit: I and V_R along the x axis, V_L up, V_C down and longer, V_C minus V_L down, and the resultant v_m behind I by angle phi">' +
      '<path d="M40 70 H150 M143 65 l8 5 l-8 5" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="156" y="74" font-size="12" fill="' + INK + '">V<tspan font-size="9" dy="3">R</tspan><tspan dy="-3">, I</tspan></text>' +
      '<path d="M40 70 V30 M35 37 l5 -8 l5 8" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="46" y="34" font-size="12" fill="' + INK + '">V<tspan font-size="9" dy="3">L</tspan></text>' +
      '<path d="M40 70 V140 M35 133 l5 8 l5 -8" fill="none" stroke="' + INK + '" stroke-width="2"/><text x="46" y="142" font-size="12" fill="' + INK + '">V<tspan font-size="9" dy="3">C</tspan></text>' +
      (labels ? '<path d="M40 70 L150 100" stroke="' + INK + '" stroke-width="2.5"/><path d="M140 102.5 L150 100 L142.6 92.8" fill="none" stroke="' + INK + '" stroke-width="2.5"/><text x="112" y="116" font-size="12" fill="' + INK + '">v<tspan font-size="9" dy="3">m</tspan></text>' +
        '<path d="M150 70 V100" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 3"/><text x="156" y="90" font-size="10" fill="' + INK + '">V<tspan font-size="8" dy="3">C</tspan><tspan dy="-3">−V</tspan><tspan font-size="8" dy="3">L</tspan></text>' +
        '<path d="M100 70 A60 60 0 0 1 97.9 85.8" fill="none" stroke="' + INK + '" stroke-width="1.5"/><text x="103" y="82" font-size="11" fill="' + INK + '">φ</text>' : '') + '</svg>';
  }
  var B = 'Section B', C = 'Section C';

  window.AW = {
    studio: 'physics',
    pattern: {
      paper: 'Physics theory paper', total: 70, time: '3 hours', extra: 'The other 30 of the 100 marks are for the practical exam',
      rows: [
        ['A', '1 to 16', '12 multiple-choice and 4 assertion-reason questions', 1, 16],
        ['B', '17 to 21', 'Short answers', 2, 10],
        ['C', '22 to 28', 'Short answers', 3, 21],
        ['D', '29 and 30', 'Case-based questions, four parts each', 4, 8],
        ['E', '31 to 33', 'Long answers', 5, 15]
      ],
      choice: 'All 33 questions are compulsory and there is no overall choice. There is an internal choice in two questions of Section B, one of Section C and all three of Section E. Calculators are not allowed.',
      source: 'CBSE Sample Question Paper 2026-27, Physics (Theory), Class XII, and its marking scheme, on cbseacademic.nic.in, read on 13 December 2026.',
      marking: [
        'In a numerical the board’s scheme splits the marks into steps, often half a mark each (the 2-mark Q19 is four halves), so the formula and the substitution can earn marks even if the final number slips.',
        'In a derivation the marks are spread over the steps (Snell’s law from Huygens’ principle, Q26, is 1 + 1 for the derivation and 1 for the prediction), so a result written without its steps cannot collect them.',
        'A 5-mark question is marked part by part, 2 + 2 + 1 in all three Section E questions, so a part you can do is worth writing even if another part is hard.',
        'The scheme’s answer to a “why” question is the physical cause, so a bare yes or no is not what it marks.',
        'The scheme writes final answers with their unit (7.71 MeV per nucleon in Q24), so write yours the same way.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 6 · Electromagnetic Induction', sec: B, marks: 2, kind: 'Reasoning',
        q: 'A bar magnet is dropped, north pole first, through a horizontal copper ring held fixed. (a) State Lenz’s law. (b) Will the magnet fall with an acceleration equal to g? Give a reason.',
        scheme: [
          ['(a) The induced current flows in a direction that opposes the change in magnetic flux that produces it', 1],
          ['(b) No: its acceleration is less than g', 0.5],
          ['(b) Reason: the induced current in the ring opposes the motion of the magnet (repels it as it comes near, attracts it as it moves away)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote Faraday’s law in place of Lenz’s law, and thought copper being non-magnetic decides the answer. The half mark is only for the word “opposes”.', lines: [
            'Q.18 (a) Lenz law: e = −dφ/dt',
            { t: 'the induced emf opposes', m: 0.5, k: 'half', n: 'only “opposes”: what does it oppose?' },
            { t: '(b) Yes, it falls freely with g', k: 'no' },
            { t: 'because copper is not magnetic.', k: 'no', n: 'the induced current, not magnetism of copper' }
          ] },
          medium: { score: 1, why: 'Knows the answer is “less than g”, but the statement of the law is cut short and the reason is the wrong one.', lines: [
            'Ans 18 (a) The induced current',
            { t: 'opposes the change.', m: 0.5, k: 'half', n: 'change in what? say magnetic flux' },
            { t: '(b) No, a &lt; g', m: 0.5, k: 'ok' },
            { t: 'because the copper ring attracts the magnet.', k: 'no', n: 'copper is not magnetic' }
          ] },
          good: { score: 1.5, why: 'The law and the answer are right, but the student mixed up which face of the ring becomes a north pole, so the reason contradicts itself.', lines: [
            'Ans 18 (a) Lenz’s law: the direction of induced',
            'current is such that it opposes the change',
            { t: 'in magnetic flux that produces it.', m: 1, k: 'ok' },
            { t: '(b) No. a &lt; g', m: 0.5, k: 'ok' },
            { t: 'A N pole forms on the lower face of the ring,', k: 'care', n: 'upper face: it must face the magnet to repel' },
            'so it repels the falling magnet.'
          ] },
          excellent: { score: 2, why: 'A full statement, a clear “no”, and the reason for both halves of the fall, with a small diagram. Nothing for the examiner to guess.', lines: [
            'Ans 18 (a) Lenz’s law: the induced current flows',
            'in such a direction that it opposes the change',
            { t: 'in magnetic flux that produces it.', m: 1, k: 'ok' },
            { t: '(b) No, its acceleration is less than g.', m: 0.5, k: 'ok' },
            { fig: ring },
            'Approaching: upper face of ring acts as N, repels.',
            'Leaving: lower face acts as N, attracts the S end.',
            { t: 'Both oppose the motion, so a &lt; g.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Poor and Medium think the ring acts on the magnet because of what copper is made of. Good and Excellent know the force comes from the current induced in the ring, and Excellent uses Lenz’s law to work out the pole on each face.',
          question: 'The question asks for a reason, not only “yes” or “no”. The half mark for the reason goes only to an answer that names the induced current and says it opposes the motion.'
        }
      },
      {
        ch: 'Chapter 11 · Dual Nature of Radiation and Matter', sec: B, marks: 2, kind: 'Numerical',
        q: 'The work function of a metal is 2.0 eV. Light of wavelength 400 nm falls on it. Calculate the maximum kinetic energy of the photoelectrons emitted. (Take hc = 1240 eV nm.)',
        scheme: [
          ['Energy of a photon E = hc/λ', 0.5],
          ['E = 1240/400 = 3.1 eV', 0.5],
          ['Einstein’s equation: K<sub>max</sub> = E − φ<sub>0</sub>', 0.5],
          ['K<sub>max</sub> = 3.1 − 2.0 = 1.1 eV, with the unit', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Ignored the hc = 1240 eV nm given in the question, used SI values with λ still in nm, and never subtracted the work function.', lines: [
            { t: 'Q.19 E = hc/λ', m: 0.5, k: 'ok' },
            { t: '= 6.63×10<sup>−34</sup>×3×10<sup>8</sup>/400', k: 'no', n: 'λ in nm, not m' },
            { t: 'K = E = 4.97×10<sup>−28</sup> J', k: 'no', n: 'K = E − φ₀: work function not used' }
          ] },
          medium: { score: 1, why: 'Found the photon energy correctly, then added the work function. The work function is the energy used up in leaving the metal, so it is subtracted.', lines: [
            'Ans 19 E = hc/λ',
            { t: '= 1240/400 = 3.1 eV', m: 1, k: 'ok' },
            { t: 'K = E + φ<sub>0</sub> = 3.1 + 2.0', k: 'no', n: 'minus: φ₀ is used up' },
            { t: 'K = 5.1 eV', k: 'no' }
          ] },
          good: { score: 1.5, why: 'The physics is all correct. The final answer has no unit, which costs the last half mark.', lines: [
            'Ans 19 Given φ<sub>0</sub> = 2.0 eV, λ = 400 nm',
            { t: 'E = hc/λ = 1240/400 = 3.1 eV', m: 1, k: 'ok' },
            { t: 'K<sub>max</sub> = E − φ<sub>0</sub> = 3.1 − 2.0', m: 0.5, k: 'ok' },
            { t: 'K<sub>max</sub> = 1.1', k: 'care', n: 'unit? eV' }
          ] },
          excellent: { score: 2, why: 'Data, formula, substitution and the answer with its unit, each on its own line, using the value of hc the question gave.', lines: [
            'Ans 19 Given: φ<sub>0</sub> = 2.0 eV, λ = 400 nm, hc = 1240 eV nm',
            { t: 'Photon energy E = hc/λ = 1240/400', m: 0.5, k: 'ok' },
            { t: 'E = 3.1 eV', m: 0.5, k: 'ok' },
            { t: 'Einstein: K<sub>max</sub> = E − φ<sub>0</sub> = 3.1 − 2.0', m: 0.5, k: 'ok' },
            { box: 'K<sub>max</sub> = 1.1 eV', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The whole question is Einstein’s equation: the photon’s energy pays the work function first, and what is left is the kinetic energy. Medium added instead of subtracting; Poor never got to the equation.',
          question: 'The question hands you hc = 1240 eV nm so that you can work in eV and nm. Poor did not read the bracket and walked into a unit trap.'
        }
      },
      {
        ch: 'Chapter 2 · Electrostatic Potential and Capacitance', sec: C, marks: 3, kind: 'Numerical',
        q: 'Capacitors of 2 µF and 4 µF are connected in series across a 12 V battery. Find (a) the equivalent capacitance, (b) the charge on each capacitor, (c) the total energy stored.',
        scheme: [
          ['(a) 1/C = 1/C<sub>1</sub> + 1/C<sub>2</sub>, so C = 4/3 µF (about 1.33 µF)', 1],
          ['(b) Q = CV = (4/3 µF)(12 V) = 16 µC, the same on each capacitor in series', 1],
          ['(c) U = ½CV<sup>2</sup> (or Q<sup>2</sup>/2C or ½QV) = 96 µJ', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Used the parallel formula for a series connection, so every later number is wrong. Half a mark for using Q = CV; part (c) is missing.', lines: [
            { t: 'Q.24 (a) C = C<sub>1</sub> + C<sub>2</sub> = 2 + 4 = 6 µF', k: 'no', n: 'that is parallel' },
            { t: '(b) Q = CV', m: 0.5, k: 'half' },
            { t: '= 6 × 12 = 72 µC', k: 'no' },
            { gap: true }
          ] },
          medium: { score: 1.5, why: 'Got C right, then split the charge between the capacitors as if it divides. In series both capacitors carry the same charge. Used U = QV, which is twice the stored energy.', lines: [
            'Ans 24 (a) 1/C = 1/2 + 1/4 = 3/4',
            { t: 'C = 4/3 µF', m: 1, k: 'ok' },
            { t: '(b) Q = CV = 4/3 × 12 = 16 µC', m: 0.5, k: 'half' },
            { t: 'Q on each = 16/2 = 8 µC', k: 'no', n: 'same Q on each in series' },
            { t: '(c) U = QV = 16 × 12 = 192 µJ', k: 'no', n: 'U = ½QV' }
          ] },
          good: { score: 2.5, why: 'All the physics is right. In (c) the µ dropped out of the answer, so 96 µJ became 96 J, a million times too big. Half a mark for the method.', lines: [
            'Ans 24 Series: 1/C = 1/C<sub>1</sub> + 1/C<sub>2</sub> = 1/2 + 1/4',
            { t: 'C = 4/3 µF ≈ 1.33 µF', m: 1, k: 'ok' },
            { t: '(b) Q = CV = 4/3 × 12 = 16 µC on each', m: 1, k: 'ok' },
            { t: '(c) U = ½CV<sup>2</sup> = ½ × 4/3 × 144', m: 0.5, k: 'half' },
            { t: 'U = 96 J', k: 'care', n: 'µJ! you dropped 10⁻⁶' }
          ] },
          excellent: { score: 3, why: 'States the rule for series before using it, says why the charge is the same, carries the units through, and checks (c) a second way.', lines: [
            'Ans 24 C<sub>1</sub> = 2 µF, C<sub>2</sub> = 4 µF, V = 12 V',
            '(a) In series: 1/C = 1/C<sub>1</sub> + 1/C<sub>2</sub> = 1/2 + 1/4 = 3/4',
            { box: 'C = 4/3 µF ≈ 1.33 µF', m: 1, k: 'ok' },
            '(b) In series the same charge flows onto each.',
            { t: 'Q = CV = (4/3 µF)(12 V) = 16 µC on each', m: 1, k: 'ok' },
            '(c) U = ½CV<sup>2</sup> = ½ × (4/3 × 10<sup>−6</sup>) × 12<sup>2</sup>',
            { box: 'U = 96 × 10<sup>−6</sup> J = 96 µJ', m: 1, k: 'ok' },
            'Check: Q<sup>2</sup>/2C = 256/(8/3) = 96 µJ ✓'
          ] }
        },
        gap: {
          concept: 'Series and parallel are mirror images for capacitors: in series each capacitor carries the same charge Q (it is not split between them) and the capacitances combine like resistors in parallel. Medium knew the formula but not why it works, so (b) went wrong.',
          question: 'The question has three parts worth a mark each, and asks for the charge on each capacitor. Excellent answers exactly that, with a sentence saying why.'
        }
      },
      {
        ch: 'Chapter 1 · Electric Charges and Fields', sec: C, marks: 3, kind: 'Derivation',
        q: 'Derive an expression for the electric field at a point on the axial line of an electric dipole, at a distance r from its centre. Write the expression for a short dipole.',
        scheme: [
          ['Labelled diagram: −q and +q, separation 2a, point P on the axis at distance r from the centre', 0.5],
          ['Field at P due to +q and due to −q, with directions', 1],
          ['Net field E = (1/4πε<sub>0</sub>) 2pr/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>, along p', 1],
          ['Short dipole (r ≫ a): E = (1/4πε<sub>0</sub>) 2p/r<sup>3</sup>', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'No diagram and no steps. Added the two fields as if both charges were at the centre, then wrote the short-dipole result from memory, which earns only its own half mark.', lines: [
            { t: 'Q.25 E = kq/r<sup>2</sup> + kq/r<sup>2</sup> = 2kq/r<sup>2</sup>', k: 'no', n: 'distances are r − a and r + a' },
            { t: 'For short dipole E = 2kp/r<sup>3</sup>', m: 0.5, k: 'half' }
          ] },
          medium: { score: 1.5, why: 'The two fields are right, but there is no diagram, and the algebra stops before writing the result in terms of p. The short-dipole case is missing.', lines: [
            'Ans 25 Field due to +q: E<sub>+</sub> = kq/(r − a)<sup>2</sup> away from +q',
            { t: 'Field due to −q: E<sub>−</sub> = kq/(r + a)<sup>2</sup> towards −q', m: 1, k: 'ok' },
            'E = E<sub>+</sub> − E<sub>−</sub> = kq[(r + a)<sup>2</sup> − (r − a)<sup>2</sup>]/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>',
            { t: 'E = kq·4ar/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>', m: 0.5, k: 'half', n: 'in terms of p = 2qa? short dipole?' },
            { gap: true }
          ] },
          good: { score: 2.5, why: 'A complete derivation with a labelled diagram. In the last line r<sup>3</sup> became r<sup>2</sup>, a copying slip that costs the short-dipole half mark.', lines: [
            { fig: dip, m: 0.5, k: 'ok' },
            'E<sub>+</sub> = kq/(r − a)<sup>2</sup> along BP',
            { t: 'E<sub>−</sub> = kq/(r + a)<sup>2</sup> along PA', m: 1, k: 'ok' },
            'E = kq[1/(r − a)<sup>2</sup> − 1/(r + a)<sup>2</sup>]',
            '= kq·4ar/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>',
            { t: 'E = 2kpr/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>, p = 2qa', m: 1, k: 'ok' },
            { t: 'Short dipole: E = 2kp/r<sup>2</sup>', k: 'care', n: 'r³, not r²' }
          ] },
          excellent: { score: 3, why: 'Diagram first, each field with its distance and direction, the algebra in one clean line, the result in terms of p with its direction, then the short-dipole limit with the condition r ≫ a.', lines: [
            { fig: dip, m: 0.5, k: 'ok' },
            'k = 1/4πε<sub>0</sub>. At P, BP = r − a and AP = r + a',
            'E<sub>+</sub> = kq/(r − a)<sup>2</sup> along AB extended (away from +q)',
            { t: 'E<sub>−</sub> = kq/(r + a)<sup>2</sup> towards A (towards −q)', m: 1, k: 'ok' },
            'E = E<sub>+</sub> − E<sub>−</sub> = kq·4ar/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>',
            { box: 'E = (1/4πε<sub>0</sub>) 2pr/(r<sup>2</sup> − a<sup>2</sup>)<sup>2</sup>, along p', m: 1, k: 'ok' },
            { t: 'If r ≫ a: E = (1/4πε<sub>0</sub>) 2p/r<sup>3</sup>', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A dipole is two charges at different distances from P. Poor treated them as one point, so the fields seemed to add. Good and Excellent see that the nearer charge wins, which is why the field points along p.',
          question: '“Derive” means every step from the two fields to the result, and the question asks for two things: the general result and the short-dipole result. Medium stopped after the first.'
        }
      },
      {
        ch: 'Chapter 10 · Wave Optics', sec: B, marks: 2, kind: 'Distinguish',
        q: 'Write two points of difference between the interference pattern in Young’s double-slit experiment and the diffraction pattern due to a single slit.',
        scheme: [
          ['First difference, both patterns described (for example: interference fringes are of equal width; in diffraction the central maximum is twice as wide as the others)', 1],
          ['Second difference, both patterns described (for example: bright interference fringes are of nearly equal intensity; in diffraction the intensity of the secondary maxima falls off quickly)', 1]
        ],
        sheets: {
          poor: { score: 0, why: 'Defined the two words instead of comparing the two patterns. A definition is not a difference, so neither line earns a mark.', lines: [
            { t: 'Q.20 Interference: bright and dark bands.', k: 'no', n: 'both patterns have bands' },
            { t: 'Diffraction: bending of light around corners.', k: 'no', n: 'a definition, not a difference' }
          ] },
          medium: { score: 1, why: 'The first difference is complete. The second is vague: “brighter” compares the patterns as a whole, not how the intensity changes from fringe to fringe in each.', lines: [
            'Ans 20 (i) In interference all fringes have equal width,',
            { t: 'in diffraction central max is twice as wide.', m: 1, k: 'ok' },
            { t: '(ii) Interference fringes are brighter.', k: 'no', n: 'vague: how does intensity vary in each?' }
          ] },
          good: { score: 1.5, why: 'The second point describes only diffraction, so the examiner cannot give the full mark for a difference. Say what each pattern does.', lines: [
            'Ans 20 (i) Interference: fringes of equal width.',
            { t: 'Diffraction: central maximum twice as wide.', m: 1, k: 'ok' },
            { t: '(ii) In diffraction the intensity of the maxima decreases.', m: 0.5, k: 'half', n: 'and in interference?' }
          ] },
          excellent: { score: 2, why: 'Set out as a two-column comparison, so each row is visibly a difference with both sides named.', lines: [
            'Ans 20   Interference (YDSE)  |  Diffraction (single slit)',
            '(i) all fringes of equal width  |  central maximum',
            { t: '        twice as wide as the others', m: 1, k: 'ok' },
            '(ii) bright fringes of nearly equal intensity  |',
            { t: '        intensity of maxima falls off quickly', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Both patterns come from superposition: interference of waves from two coherent slits, diffraction of wavelets from different points of one slit. Knowing that is what lets Excellent predict how the widths and intensities differ.',
          question: '“Difference between” wants both sides of each point. Good wrote only the diffraction half of point (ii), and Poor answered “what is”, not “how do they differ”.'
        }
      },
      {
        ch: 'Chapter 7 · Alternating Current', sec: 'Section E', marks: 5, kind: 'Long answer',
        q: '(a) Draw the phasor diagram of a series LCR circuit connected to an ac source v = v<sub>m</sub> sin ωt. Use it to obtain the impedance of the circuit and the phase angle between the voltage and the current. (b) A series LCR circuit with L = 0.1 H, C = 10 µF and R = 10 Ω is connected to a 220 V variable-frequency source. Find the angular frequency at resonance and the rms current at resonance.',
        scheme: [
          ['(a) Phasor diagram: V<sub>R</sub> in phase with I, V<sub>L</sub> ahead of I by 90°, V<sub>C</sub> behind I by 90°, resultant v<sub>m</sub>', 1],
          ['(a) v<sub>m</sub><sup>2</sup> = V<sub>R</sub><sup>2</sup> + (V<sub>C</sub> − V<sub>L</sub>)<sup>2</sup>, so Z = √[R<sup>2</sup> + (X<sub>C</sub> − X<sub>L</sub>)<sup>2</sup>]', 1],
          ['(a) tan φ = (X<sub>C</sub> − X<sub>L</sub>)/R', 1],
          ['(b) ω<sub>0</sub> = 1/√(LC) = 1/√(0.1 × 10 × 10<sup>−6</sup>) = 1000 rad s<sup>−1</sup>', 1],
          ['(b) At resonance Z = R, so I<sub>rms</sub> = V/R = 220/10 = 22 A', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Part (a) has no diagram and a remembered impedance formula that is wrong. The one mark comes from part (b), where the resonance formula was known.', lines: [
            { t: 'Q.33 (a) Z = √(R<sup>2</sup> + X<sub>L</sub><sup>2</sup> + X<sub>C</sub><sup>2</sup>)', k: 'no', n: 'X<sub>L</sub> and X<sub>C</sub> oppose: subtract' },
            { t: '(b) ω<sub>0</sub> = 1/√LC = 1/√(0.1 × 10<sup>−5</sup>) = 1000 rad/s', m: 1, k: 'ok' },
            { t: 'I = V/Z = 220/√(10<sup>2</sup> + 100<sup>2</sup> + 100<sup>2</sup>)', k: 'no', n: 'at resonance Z = R' },
            { t: 'I ≈ 1.55 A', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'The diagram shows the three voltages but not the resultant v<sub>m</sub> or φ, and Z and tan φ are stated, not obtained. In (b) the formula for f<sub>0</sub> was written and called ω<sub>0</sub>.', lines: [
            { fig: phasor(false), m: 0.5, k: 'half', n: 'show v<sub>m</sub> and φ' },
            { t: 'Z = √[R<sup>2</sup> + (X<sub>C</sub> − X<sub>L</sub>)<sup>2</sup>]', m: 0.5, k: 'half', n: 'obtain it from the diagram' },
            { t: 'tan φ = (X<sub>C</sub> − X<sub>L</sub>)/R', m: 0.5, k: 'half', n: 'from the diagram?' },
            { t: '(b) ω<sub>0</sub> = 1/2π√LC = 159', k: 'care', n: 'that is f₀ in Hz' },
            { t: 'I = V/R = 220/10 = 22 A', m: 1, k: 'ok' }
          ] },
          good: { score: 4, why: 'A clear diagram and a correct derivation of Z, and part (b) is perfect. But the question also asked for the phase angle, and the answer never gives it: a whole mark lost to not reading to the end.', lines: [
            { fig: phasor(true), m: 1, k: 'ok' },
            'From the right triangle: v<sub>m</sub><sup>2</sup> = V<sub>R</sub><sup>2</sup> + (V<sub>C</sub> − V<sub>L</sub>)<sup>2</sup>',
            '= (i<sub>m</sub>R)<sup>2</sup> + (i<sub>m</sub>X<sub>C</sub> − i<sub>m</sub>X<sub>L</sub>)<sup>2</sup>',
            { t: 'Z = v<sub>m</sub>/i<sub>m</sub> = √[R<sup>2</sup> + (X<sub>C</sub> − X<sub>L</sub>)<sup>2</sup>]', m: 1, k: 'ok', n: 'and φ? it was asked' },
            { gap: true },
            { t: '(b) ω<sub>0</sub> = 1/√LC = 1/√(10<sup>−6</sup>) = 1000 rad/s', m: 1, k: 'ok' },
            { t: 'At resonance Z = R, I = 220/10 = 22 A', m: 1, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Labelled diagram, each relation read off it, both results of (a) boxed, and (b) with the resonance condition stated before the numbers. Each value point stands on its own line.', lines: [
            { fig: phasor(true), m: 1, k: 'ok' },
            'V<sub>R</sub> = i<sub>m</sub>R, in phase with I',
            'V<sub>L</sub> = i<sub>m</sub>X<sub>L</sub>, ahead of I by 90°',
            'V<sub>C</sub> = i<sub>m</sub>X<sub>C</sub>, behind I by 90°',
            'Right triangle: v<sub>m</sub><sup>2</sup> = V<sub>R</sub><sup>2</sup> + (V<sub>C</sub> − V<sub>L</sub>)<sup>2</sup>',
            { box: 'Z = v<sub>m</sub>/i<sub>m</sub> = √[R<sup>2</sup> + (X<sub>C</sub> − X<sub>L</sub>)<sup>2</sup>]', m: 1, k: 'ok' },
            { box: 'tan φ = (V<sub>C</sub> − V<sub>L</sub>)/V<sub>R</sub> = (X<sub>C</sub> − X<sub>L</sub>)/R', m: 1, k: 'ok' },
            '(b) Resonance: X<sub>L</sub> = X<sub>C</sub>, so ω<sub>0</sub> = 1/√(LC)',
            { t: 'ω<sub>0</sub> = 1/√(0.1 × 10 × 10<sup>−6</sup>) = 1/10<sup>−3</sup> = 1000 rad s<sup>−1</sup>', m: 1, k: 'ok' },
            { t: 'Z = R, so I<sub>rms</sub> = 220 V/10 Ω = 22 A', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'X<sub>L</sub> and X<sub>C</sub> are 180° apart on the phasor diagram, so they cancel each other in part. Poor added their squares because it had never drawn the diagram. At resonance they cancel completely and only R is left, which is the whole of part (b).',
          question: 'Part (a) asks for three things: the diagram, the impedance and the phase angle. Good answered two of them. Before you move on, tick off each thing the question asked for.'
        }
      }
    ],
    tips: [
      { t: 'Read the question twice, then underline', d: 'Underline the command word (derive, state, distinguish, calculate) and every “and”. Each “and” is often a separate value point.' },
      { t: 'Given, formula, substitution, answer', d: 'Write a numerical in these four lines. Each line can carry a step mark, so method marks survive an arithmetic slip.' },
      { t: 'Units on every line', d: 'Carry units through the substitution, not only at the end. It catches nm-versus-m and µ-versus-unit slips before they cost marks.' },
      { t: 'Draw first in a derivation', d: 'A labelled diagram often carries a mark of its own and fixes the symbols you will use. Label every distance, angle and direction you use later.' },
      { t: 'Box the final answer', d: 'One boxed answer per part, with its unit and, for vectors, its direction. The examiner should never search for it.' },
      { t: 'Number parts exactly as asked', d: 'Write (a), (b), (c) as in the paper. Each part is marked on its own, so a part you can do is still worth its marks.' },
      { t: 'Distinguish in two columns', d: 'For “difference between”, write a two-column table. Each row must say what both things do.' },
      { t: 'Use the data in the question', d: 'If the paper gives hc = 1240 eV nm or g = 10 m s<sup>−2</sup>, use it. Your answer will match the scheme and the arithmetic is easier.' },
      { t: 'Keep 15 minutes to check', d: 'Check that every part is answered, every final answer has a unit, and every internal choice question has only one option answered.' }
    ],
    common: [
      { m: 'Adding capacitances in series as if they were in parallel.', fix: 'Series capacitors: 1/C = 1/C₁ + 1/C₂. In series the same charge sits on each one.' },
      { m: 'Writing Faraday’s law when asked for Lenz’s law.', fix: 'Faraday gives the size of the emf; Lenz gives its direction: it opposes the change in flux.' },
      { m: 'Adding X<sub>L</sub> and X<sub>C</sub> in the impedance.', fix: 'They are 180° apart on the phasor diagram: Z = √[R<sup>2</sup> + (X<sub>C</sub> − X<sub>L</sub>)<sup>2</sup>].' },
      { m: 'Adding the work function in the photoelectric equation.', fix: 'K<sub>max</sub> = hν − φ<sub>0</sub>: the work function is used up in leaving the metal.' },
      { m: 'Treating both charges of a dipole as if they were at its centre.', fix: 'Use distances r − a and r + a; the nearer charge gives the larger field.' },
      { m: 'Defining the terms when a difference is asked.', fix: 'Compare a property of both, row by row: width, intensity, source.' },
      { m: 'Writing a remembered final formula with no derivation.', fix: 'The steps carry most of the marks. Learn the derivation as a chain of four or five lines.' }
    ],
    careless: [
      { m: 'Dropping the prefix: µJ written as J, nm used as m.', fix: 'Convert prefixes on the substitution line: 4/3 µF = 4/3 × 10<sup>−6</sup> F.' },
      { m: 'No unit on the final answer.', fix: 'Box every final answer with its unit before moving on.' },
      { m: 'Copying r<sup>3</sup> as r<sup>2</sup>, or a sign, from one line to the next.', fix: 'Read your last line once against the line before it.' },
      { m: 'Answering only one part of a two-part question.', fix: 'Tick off each thing asked, in the margin of the question paper.' },
      { m: 'Writing ω<sub>0</sub> when you mean f<sub>0</sub>.', fix: 'ω<sub>0</sub> = 1/√LC in rad s<sup>−1</sup>; f<sub>0</sub> = ω<sub>0</sub>/2π in Hz.' },
      { m: 'Arrows of vectors in the wrong direction in a figure.', fix: 'Field away from +q and towards −q: check each arrow once.' }
    ],
    info: {
      title: 'How a full-mark physics answer is built',
      anatomy: [
        'Read: underline the command word and every part asked.',
        'Draw: a labelled diagram, if the answer needs a figure.',
        'Given and formula: the data with units, then the law or formula.',
        'Steps: one step per line, units carried through.',
        'Answer: boxed, with unit and direction.',
        'Check: every part answered, every unit written.'
      ],
      time: [['Section A · 16 × 1 mark', '20 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 7 × 3 marks', '50 min'], ['Section D · 2 case-based × 4', '20 min'], ['Section E · 3 × 5 marks', '55 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, or one line'], ['2 marks', 'two points or a short numerical, 4 to 5 lines'], ['3 marks', 'a short derivation or numerical, 6 to 8 lines with a figure'], ['5 marks', 'part by part, about a page with a diagram']],
      verbs: [['State', 'the law or definition in exact words'], ['Derive', 'every step from the law to the result'], ['Explain', 'the cause, in a sentence or two'], ['Distinguish', 'both sides of each point'], ['Calculate', 'formula, substitution, answer with unit'], ['Draw', 'a labelled diagram, arrows and angles marked'], ['Give a reason', 'the physics that causes it, not yes or no'], ['Write the expression', 'the formula with its symbols named']],
      slips: ['Prefixes lost: µ, n, k', 'No unit on the final answer', 'A power or sign miscopied between lines', 'A part of the question left out', 'ω written for f'],
      motto: 'Steps earn marks. Show every one.'
    }
  };
})();
