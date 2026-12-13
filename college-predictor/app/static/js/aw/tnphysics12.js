/* Answer writing: Tamil Nadu State Board Class 12 (+2) Physics, English medium (Physics Studio, TN Class 12). Drawn by static/js/answer_writing.js;
   shape in tools/answer_writing/check.js. Units follow the Samacheer Kalvi +2 Physics textbook (Volumes 1 and 2) and its notation.
   Questions are written in TN board style by EduAakashaA; the marking schemes are illustrative, not the board's own. */
(function () {
  var INK = '#1B2E7A';
  var A2 = ' fill="none" stroke="' + INK + '" stroke-width="2"';
  var T = ' font-size="12" fill="' + INK + '"';
  var sheet = '<svg viewBox="0 0 260 126" role="img" aria-label="Infinite plane sheet of charge of surface charge density sigma, cut through the middle by a cylindrical Gaussian surface of length 2r; its two flat faces of area A lie on either side and E points away from the sheet through both faces">' +
    '<path d="M118 8 L142 20 V110 L118 98 Z"' + A2 + '/><text x="147" y="18"' + T + '>σ</text>' +
    '<ellipse cx="55" cy="58" rx="9" ry="22"' + A2 + '/><ellipse cx="205" cy="58" rx="9" ry="22"' + A2 + '/>' +
    '<path d="M55 36 H205 M55 80 H205" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<text x="60" y="30"' + T + '>A</text><text x="196" y="30"' + T + '>A</text>' +
    '<path d="M46 58 H14 M21 53 l-7 5 l7 5"' + A2 + '/><text x="18" y="50"' + T + '>E</text>' +
    '<path d="M214 58 H248 M241 53 l7 5 l-7 5"' + A2 + '/><text x="236" y="50"' + T + '>E</text>' +
    '<path d="M55 118 H205" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 3"/><text x="80" y="114"' + T + '>2r</text></svg>';
  function coil(full) {
    return '<svg viewBox="0 0 270 140" role="img" aria-label="Circular coil of radius R carrying current I, seen edge on; P on its axis at distance z from the centre O; elements dl at C (top) and D (bottom) are at distance r from P, and r makes angle phi with the axis' +
      (full ? '; dB from each element is perpendicular to r, their parts along the axis add to give B' : '') + '">' +
      '<ellipse cx="60" cy="70" rx="14" ry="50"' + A2 + '/><path d="M10 70 H210" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<text x="80" y="22"' + T + '>C (dl)</text><text x="80" y="128"' + T + '>D</text><text x="30" y="20"' + T + '>I</text>' +
      '<text x="48" y="84"' + T + '>O</text><path d="M60 70 V20" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 3"/><text x="64" y="50"' + T + '>R</text>' +
      '<path d="M60 20 L210 70 M60 120 L210 70" stroke="' + INK + '" stroke-width="1.5"/><text x="130" y="36"' + T + '>r</text><text x="132" y="84"' + T + '>z</text>' +
      '<circle cx="210" cy="70" r="3" fill="' + INK + '"/><text x="204" y="90"' + T + '>P</text>' +
      '<path d="M180 70 A30 30 0 0 1 181.5 60.5" fill="none" stroke="' + INK + '" stroke-width="1.5"/><text x="166" y="64"' + T + '>φ</text>' +
      (full ? '<path d="M210 70 L224 27 M217.7 33.3 L224 27 L225.3 35.9"' + A2 + '/><text x="228" y="26"' + T + '>dB</text>' +
        '<path d="M210 70 L224 113 M217.7 106.7 L224 113 L225.3 104.1"' + A2 + '/><text x="228" y="122"' + T + '>dB</text>' +
        '<path d="M212 70 H258 M251 65 l7 5 l-7 5" fill="none" stroke="' + INK + '" stroke-width="2.5"/><text x="246" y="62"' + T + '>B</text>' : '') + '</svg>';
  }
  var P2 = 'Part II', P3 = 'Part III', P4 = 'Part IV';

  window.AW = {
    studio: 'tnphysics12',
    pattern: {
      paper: 'Physics theory paper (+2)', total: 70, time: '3 hours',
      extra: 'There are 15 minutes before writing starts (10 to read the paper, 5 to check your particulars). The other 30 marks are the practical exam (20) and internal assessment (10)',
      rows: [
        ['I', '1 to 15', 'Multiple choice, all 15 answered (15 × 1 = 15)', 1, 15],
        ['II', '16 to 24', 'Short answers: answer 6 of 9 (6 × 2 = 12)', 2, 12],
        ['III', '25 to 33', 'Short answers and problems: answer 6 of 9 (6 × 3 = 18)', 3, 18],
        ['IV', '34 to 38', 'Long answers, derivations and problems, each with an either-or choice (5 × 5 = 25)', 5, 25]
      ],
      choice: 'Answer all 15 questions in Part I. In Parts II and III answer any six of the nine; one question in each part is reported to be compulsory, Question 24 and Question 33, so check the instructions on your paper. In Part IV answer all five questions, choosing option (a) or option (b) in each.',
      source: 'All secondary, because the Directorate of Government Examinations’ current pages could not be reached from here, read on 13 December 2026: the pattern and the compulsory questions from getmyuni.com, Tamil Nadu 12th Physics Exam Pattern 2026 (updated 12 March 2026); the paper of 13 March 2026, 10 am to 1.15 pm, from careers360.com and collegedekho.com; the step marks and the half mark for a missing unit from collegedekho.com’s live report on that paper; the reading and verification time from careers360.com’s report of the 2025 timetable; 70 theory, 20 practical and 10 internal marks from pw.live. The instruction on ink and pencil is from the board’s own March 2017 Physics paper on dge.tn.gov.in, set to an older pattern.',
      marking: [
        'Answers are valued step by step: in a problem, marks go to the formula, the substitution, the working and the answer with its unit, as a report on the 2026 paper describes.',
        'Write the given data and the right formula even when you cannot finish a problem: those steps can earn marks on their own.',
        'The same report warns that a final answer without its SI unit can cost half a mark.',
        'Step-by-step valuation applies to derivations too, so show the labelled diagram, each step and the result. The schemes on this page show one illustrative split of the marks.',
        'The board’s papers ask you to write and underline in blue or black ink and to draw diagrams in pencil.',
        'Questions are set from the Samacheer Kalvi textbook, so laws and definitions are safest in the book’s words and symbols.'
      ]
    },
    questions: [
      {
        ch: 'Unit 6 · Ray Optics', sec: P2, marks: 2, kind: 'Definition',
        q: 'Define critical angle. Write the two conditions for total internal reflection to take place.',
        scheme: [
          ['Critical angle i<sub>c</sub>: the angle of incidence in the denser medium for which the refracted ray grazes the boundary (angle of refraction 90°)', 1],
          ['Condition 1: light travels from a denser medium to a rarer medium', 0.5],
          ['Condition 2: the angle of incidence in the denser medium is greater than the critical angle', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Defined total internal reflection instead of the critical angle, and mixed it up with reflection at a mirror. The half mark is for the second condition.', lines: [
            '20) Critical angle is the angle at which',
            { t: 'light is totally reflected.', k: 'no', n: 'that is TIR, not i<sub>c</sub>' },
            'Conditions:',
            { t: '1. The surface must be polished like a mirror.', k: 'no', n: 'that is ordinary reflection' },
            { t: '2. Angle of incidence &gt; critical angle.', m: 0.5, k: 'ok' }
          ] },
          medium: { score: 1, why: 'Left out the medium in which the angle is measured, and wrote “equal to” for “greater than”. At exactly the critical angle the refracted ray only grazes the boundary.', lines: [
            'Ans 20) Critical angle: the angle of incidence for',
            { t: 'which the angle of refraction is 90°.', m: 0.5, k: 'half', n: 'in which medium? denser' },
            { t: '(i) Light travels from denser to rarer medium.', m: 0.5, k: 'ok' },
            { t: '(ii) Angle of incidence = critical angle.', k: 'no', n: 'greater than i<sub>c</sub>' }
          ] },
          good: { score: 1.5, why: 'A textbook definition, then the first condition written backwards in a hurry. The student knew it (the second condition names the denser medium), but the line as written is wrong.', lines: [
            'Ans 20) Critical angle i<sub>c</sub>: the angle of incidence in',
            'the denser medium for which the refracted ray',
            { t: 'grazes the boundary (r = 90°).', m: 1, k: 'ok' },
            { t: '(i) Light travels from rarer to denser medium.', k: 'care', n: 'reversed: denser to rarer' },
            { t: '(ii) i in the denser medium &gt; i<sub>c</sub>', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 2, why: 'The definition names the medium and the 90° refraction, and the two conditions are written as two separate points, so each value point is easy to find.', lines: [
            'Ans 20) Critical angle (i<sub>c</sub>): the angle of incidence',
            'in the denser medium for which the angle of',
            { t: 'refraction in the rarer medium is 90°.', m: 1, k: 'ok' },
            'Conditions for total internal reflection:',
            { t: '(i) light travels from a denser to a rarer medium', m: 0.5, k: 'ok' },
            { t: '(ii) angle of incidence i &gt; i<sub>c</sub>', m: 0.5, k: 'ok' },
            '(sin i<sub>c</sub> = 1/n; for glass, n = 1.5, i<sub>c</sub> = 41.8°)'
          ] }
        },
        gap: {
          concept: 'Total internal reflection happens only when light trying to leave a denser medium meets the boundary at more than i<sub>c</sub>. Poor confused it with reflection at a mirror; Medium did not see that at exactly i<sub>c</sub> the ray grazes the boundary rather than turning back.',
          question: 'The question asks for one definition and two conditions: three value points. Poor defined a different term, and a definition of the critical angle has to name the denser medium and the 90° refraction.'
        }
      },
      {
        ch: 'Unit 8 · Dual Nature of Radiation and Matter', sec: P2, marks: 2, kind: 'Problem',
        q: 'Calculate the de Broglie wavelength of an electron accelerated through a potential difference of 400 V.',
        scheme: [
          ['de Broglie relation λ = h/p, with p = √(2emV) because the electron gains kinetic energy eV', 0.5],
          ['λ = h/√(2emV), which for an electron gives λ = 12.27/√V Å', 0.5],
          ['Substitution: λ = 12.27/√400 = 12.27/20', 0.5],
          ['λ = 0.6135 Å (about 0.61 Å, or 6.1 × 10<sup>−11</sup> m), with the unit', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Read “400 V” as a speed of 400 m/s. The electron’s speed comes from the energy eV it gains, so every number after the first line is wrong.', lines: [
            { t: '24) λ = h/mv', m: 0.5, k: 'ok' },
            { t: 'v = 400 m/s', k: 'no', n: '400 V is a voltage, not a speed' },
            'λ = 6.63 × 10<sup>−34</sup>/(9.1 × 10<sup>−31</sup> × 400)',
            { t: 'λ = 1.8 × 10<sup>−6</sup> m', k: 'no' }
          ] },
          medium: { score: 1, why: 'The method is right, but the shortcut was remembered as 12.27/V. Dropping the square root makes the answer 20 times too small.', lines: [
            { t: 'Ans 24) λ = h/p, p = √(2emV)', m: 0.5, k: 'ok' },
            { t: 'λ = h/√(2emV) = 12.27/V Å', m: 0.5, k: 'half', n: '12.27/√V' },
            { t: 'λ = 12.27/400', k: 'no' },
            { t: 'λ = 0.0307 Å', k: 'no' }
          ] },
          good: { score: 1.5, why: 'Every step is right, then the unit was written as nm. The shortcut 12.27/√V gives ångström, so the answer as written is ten times too large.', lines: [
            { t: 'Ans 24) λ = h/p = h/√(2emV)', m: 0.5, k: 'ok' },
            { t: 'For an electron λ = 12.27/√V Å', m: 0.5, k: 'ok' },
            { t: 'λ = 12.27/√400 = 12.27/20', m: 0.5, k: 'ok' },
            { t: 'λ = 0.6135 nm', k: 'care', n: 'Å, not nm: 10 times too big' }
          ] },
          excellent: { score: 2, why: 'Starts from λ = h/p, shows where √V comes from, substitutes, and boxes the answer with ångström as its unit.', lines: [
            'Ans 24) Given: V = 400 V',
            { t: 'de Broglie: λ = h/p, and eV = p<sup>2</sup>/2m', m: 0.5, k: 'ok' },
            { t: 'λ = h/√(2emV) = 12.27/√V Å', m: 0.5, k: 'ok' },
            { t: 'λ = 12.27/√400 = 12.27/20', m: 0.5, k: 'ok' },
            { box: 'λ = 0.6135 Å ≈ 0.61 Å', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'An electron accelerated through V gains kinetic energy eV, so its momentum is √(2emV) and λ = h/√(2emV). Poor never made that link and used the voltage as a speed; Medium had the link but misremembered the shortcut.',
          question: 'Here it is set as Question 24, the number reported as compulsory in Part II, so it would have to be answered. The 2 marks are four half marks, so even Poor’s first line earned something.'
        }
      },
      {
        ch: 'Unit 1 · Electrostatics', sec: P3, marks: 3, kind: 'Derivation',
        q: 'Using Gauss’s law, obtain an expression for the electric field due to an infinite plane sheet of charge with uniform surface charge density σ.',
        scheme: [
          ['Diagram: the sheet, a cylindrical Gaussian surface through it with flat faces of area A, and E outward on both sides', 0.5],
          ['Flux: zero through the curved surface (E ⊥ dA); EA through each flat face, so the total flux is 2EA', 1],
          ['Charge enclosed Q<sub>encl</sub> = σA, and by Gauss’s law 2EA = σA/ε<sub>0</sub>', 1],
          ['E = σ/2ε<sub>0</sub>, along n̂ normal to the sheet, independent of the distance r', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote Gauss’s law, then chose a sphere for a flat sheet and jumped to a remembered result that belongs to a charged conductor. Only the statement of the law earns half a mark.', lines: [
            { t: '27) Gauss law: ∮E·dA = Q<sub>encl</sub>/ε<sub>0</sub>', m: 0.5, k: 'half', n: 'apply it: which surface?' },
            { t: 'Take a sphere: E × 4πr<sup>2</sup> = σA/ε<sub>0</sub>', k: 'no', n: 'a sheet needs a cylinder' },
            { t: 'E = σ/ε<sub>0</sub>', k: 'no', n: 'that is near a conductor' }
          ] },
          medium: { score: 1.5, why: 'A good diagram with both flat faces, and the curved surface handled correctly, but the flux was counted through one face only. The field leaves the cylinder through both ends, so the answer is twice too big.', lines: [
            { fig: sheet, m: 0.5, k: 'ok' },
            { t: 'Ans 27) Curved surface: E ⊥ dA, flux = 0', m: 0.5, k: 'half', n: 'and the two flat faces?' },
            { t: 'Flux through the face = EA', k: 'no', n: 'two faces: 2EA' },
            { t: 'Q<sub>encl</sub> = σA, so EA = σA/ε<sub>0</sub>', m: 0.5, k: 'half' },
            { t: 'E = σ/ε<sub>0</sub>', k: 'no' }
          ] },
          good: { score: 2.5, why: 'Every step is right and in the book’s order, but there is no diagram. In a Gauss’s law derivation the Gaussian surface must be drawn, and the figure carries its own half mark.', lines: [
            'Ans 27) σ = surface charge density. Gaussian',
            'surface: a cylinder of face area A, length 2r,',
            'through the sheet. By symmetry E ⊥ sheet.',
            { t: 'Curved surface: flux 0. Faces: EA + EA = 2EA', m: 1, k: 'ok' },
            { t: 'Q<sub>encl</sub> = σA. Gauss: 2EA = σA/ε<sub>0</sub>', m: 1, k: 'ok' },
            { t: 'E = σ/2ε<sub>0</sub>, along n̂, independent of r', m: 0.5, k: 'ok' },
            { t: 'no diagram drawn', k: 'no', n: 'draw the Gaussian cylinder' }
          ] },
          excellent: { score: 3, why: 'The Gaussian surface is drawn first, the flux is worked out face by face, and the result is boxed in vector form with what n̂ means and the fact that E does not depend on r.', lines: [
            { fig: sheet, m: 0.5, k: 'ok' },
            'Ans 27) Sheet of uniform charge density σ.',
            'Gaussian surface: a cylinder of face area A and',
            'length 2r, cut through the middle by the sheet.',
            'Curved surface: E ⊥ dA, so the flux through it is 0.',
            { t: 'Each flat face: E ∥ dA, flux EA. Total = 2EA', m: 1, k: 'ok' },
            { t: 'Q<sub>encl</sub> = σA. Gauss’s law: 2EA = σA/ε<sub>0</sub>', m: 1, k: 'ok' },
            { box: 'E = (σ/2ε<sub>0</sub>) n̂', m: 0.5, k: 'ok' },
            'n̂ points away from the sheet (σ &gt; 0); E is independent of r.'
          ] }
        },
        gap: {
          concept: 'The symmetry of the sheet decides everything: E is normal to it on both sides, so a cylinder through the sheet catches flux only at its two ends. Poor chose a sphere, which does not match that symmetry; Medium chose the right surface but counted one end.',
          question: '“Using Gauss’s law, obtain” wants the law applied to a surface you choose and draw. A remembered σ/2ε<sub>0</sub> on its own would earn at most the last half mark.'
        }
      },
      {
        ch: 'Unit 4 · Electromagnetic Induction and Alternating Current', sec: P3, marks: 3, kind: 'Problem',
        q: 'A step-down transformer converts 220 V to 22 V. Its primary coil has 2000 turns. (i) Find the number of turns in the secondary coil. (ii) When the secondary supplies a current of 4 A to a load, the primary draws 0.5 A. Find the efficiency of the transformer.',
        scheme: [
          ['(i) V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>, so N<sub>s</sub> = 2000 × 22/220 = 200 turns', 1],
          ['(ii) Output power V<sub>s</sub>I<sub>s</sub> = 22 × 4 = 88 W; input power V<sub>p</sub>I<sub>p</sub> = 220 × 0.5 = 110 W', 1],
          ['(ii) η = (output power/input power) × 100% = (88/110) × 100%', 0.5],
          ['η = 80%', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Turned the ratio upside down, so a step-down transformer got ten times more turns, then divided currents instead of powers. The half mark is for the efficiency formula.', lines: [
            { t: '33) N<sub>s</sub> = N<sub>p</sub> × V<sub>p</sub>/V<sub>s</sub> = 2000 × 220/22', k: 'no', n: 'inverted: step-down has fewer turns' },
            { t: 'N<sub>s</sub> = 20000', k: 'no' },
            { t: '(ii) η = output/input', m: 0.5, k: 'half', n: 'output and input power' },
            { t: '= 4/0.5 = 8', k: 'no', n: 'currents are not powers' }
          ] },
          medium: { score: 1.5, why: 'Part (i) is perfect. In (ii) the primary current was multiplied by the secondary voltage. Each coil’s power uses its own voltage and current, and an efficiency above 100% should have been the warning.', lines: [
            'Ans 33) V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>',
            { t: '(i) N<sub>s</sub> = 2000 × 22/220 = 200 turns', m: 1, k: 'ok' },
            { t: '(ii) Output = V<sub>s</sub>I<sub>s</sub> = 22 × 4 = 88 W', m: 0.5, k: 'half' },
            { t: 'Input = V<sub>s</sub>I<sub>p</sub> = 22 × 0.5 = 11 W', k: 'no', n: 'primary: V<sub>p</sub>I<sub>p</sub>' },
            { t: 'η = 88/11 = 800%', k: 'no', n: 'η above 100%? impossible' }
          ] },
          good: { score: 2.5, why: 'Correct physics throughout. The last line turned 0.8 into 0.8 %, a hundred times too small; writing “× 100%” in the formula prevents it.', lines: [
            'Ans 33) V<sub>p</sub> = 220 V, V<sub>s</sub> = 22 V, N<sub>p</sub> = 2000',
            { t: '(i) N<sub>s</sub> = N<sub>p</sub>V<sub>s</sub>/V<sub>p</sub> = 2000 × 22/220 = 200', m: 1, k: 'ok' },
            { t: '(ii) P<sub>out</sub> = 22 × 4 = 88 W, P<sub>in</sub> = 220 × 0.5 = 110 W', m: 1, k: 'ok' },
            { t: 'η = P<sub>out</sub>/P<sub>in</sub> = 88/110', m: 0.5, k: 'ok' },
            { t: 'η = 0.8 %', k: 'care', n: '0.8 = 80%: you dropped × 100' }
          ] },
          excellent: { score: 3, why: 'The data with units, the textbook ratio, each coil’s power on its own line, and the efficiency as a percentage, boxed.', lines: [
            'Ans 33) V<sub>p</sub> = 220 V, V<sub>s</sub> = 22 V, N<sub>p</sub> = 2000,',
            'I<sub>s</sub> = 4 A, I<sub>p</sub> = 0.5 A',
            '(i) V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>',
            { box: 'N<sub>s</sub> = 2000 × 22/220 = 200 turns', m: 1, k: 'ok' },
            { t: '(ii) Output power = V<sub>s</sub>I<sub>s</sub> = 22 × 4 = 88 W', m: 0.5, k: 'ok' },
            { t: 'Input power = V<sub>p</sub>I<sub>p</sub> = 220 × 0.5 = 110 W', m: 0.5, k: 'ok' },
            { t: 'η = (output power/input power) × 100% = (88/110) × 100%', m: 0.5, k: 'ok' },
            { box: 'η = 80%', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A transformer trades voltage for current coil by coil: V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>, and each coil’s power is its own V × I. A real transformer loses some power, so η is always below 100%, a check Poor and Medium could have used.',
          question: 'The word “step-down” already tells you N<sub>s</sub> is less than N<sub>p</sub>, and Poor’s 20000 turns contradicts it. Part (ii) asks for efficiency, which is written as a percentage.'
        }
      },
      {
        ch: 'Unit 3 · Magnetism and Magnetic Effects of Electric Current', sec: P4, marks: 5, kind: 'Derivation',
        q: 'Using the Biot-Savart law, obtain an expression for the magnetic field at a point on the axis of a circular coil of radius R carrying a current I. Hence write the magnetic field at the centre of the coil.',
        scheme: [
          ['Diagram: coil of radius R, current I, point P on the axis at distance z, elements dl at C and D diametrically opposite, dB and its components', 1],
          ['Biot-Savart law for the element at C: dB = (μ<sub>0</sub>/4π) I dl/r<sup>2</sup>, as dl ⊥ r, with r<sup>2</sup> = R<sup>2</sup> + z<sup>2</sup>', 1],
          ['The components dB cos φ perpendicular to the axis cancel in pairs (C and D); the components dB sin φ along the axis add, with sin φ = R/r', 1],
          ['B = ∮(μ<sub>0</sub>I dl/4πr<sup>2</sup>)(R/r) = (μ<sub>0</sub>IR/4πr<sup>3</sup>)(2πR) = μ<sub>0</sub>IR<sup>2</sup>/2(R<sup>2</sup> + z<sup>2</sup>)<sup>3/2</sup>, along the axis', 1.5],
          ['At the centre (z = 0): B = μ<sub>0</sub>I/2R', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Wrote the law, then the field of a long straight wire, which is a different conductor. The half mark at the end is for the field at the centre, remembered rather than obtained.', lines: [
            { t: '36 (a) Biot-Savart law: dB = (μ<sub>0</sub>/4π) I dl sin θ/r<sup>2</sup>', m: 0.5, k: 'half', n: 'apply it: what is r here?' },
            { t: 'On the axis B = μ<sub>0</sub>I/2πz', k: 'no', n: 'that is a straight wire' },
            { t: 'At the centre B = μ<sub>0</sub>I/2R', m: 0.5, k: 'ok' }
          ] },
          medium: { score: 2, why: 'Applied the law correctly and knew that the parts of dB perpendicular to the axis cancel in pairs, but then added the whole of each dB instead of its part along the axis, dB sin φ. The wrong formula happens to give μ<sub>0</sub>I/2R at z = 0, but a result read from a wrong formula earns no mark.', lines: [
            { fig: coil(false), m: 0.5, k: 'half', n: 'show dB and its components' },
            { t: '36 (a) dB = (μ<sub>0</sub>/4π) I dl/r<sup>2</sup>, r<sup>2</sup> = R<sup>2</sup> + z<sup>2</sup>', m: 1, k: 'ok' },
            { t: 'Parts of dB ⊥ axis cancel in pairs (C, D).', m: 0.5, k: 'half', n: 'and along the axis?' },
            'So B = ∮dB along the axis:',
            { t: 'B = μ<sub>0</sub>I(2πR)/4π(R<sup>2</sup> + z<sup>2</sup>)', k: 'no', n: 'only dB sin φ adds' },
            { t: 'B = μ<sub>0</sub>IR/2(R<sup>2</sup> + z<sup>2</sup>)', k: 'no' },
            { t: 'At the centre, z = 0: B = μ<sub>0</sub>I/2R', k: 'no', n: 'right by luck: wrong formula' }
          ] },
          good: { score: 4, why: 'A model derivation until the last step, where r<sup>3</sup> = (R<sup>2</sup> + z<sup>2</sup>)<sup>3/2</sup> was copied with the power 2/3. The boxed result is the value point the examiner looks for, so the slip costs a full mark. The centre field keeps its half mark: it follows from the correct line above, where r = R at z = 0.', lines: [
            { fig: coil(true), m: 1, k: 'ok' },
            '36 (a) At C, dl ⊥ r, so by the Biot-Savart law',
            { t: 'dB = μ<sub>0</sub>I dl/4πr<sup>2</sup>, r<sup>2</sup> = R<sup>2</sup> + z<sup>2</sup>', m: 1, k: 'ok' },
            'dB cos φ (⊥ axis) from C and D cancel;',
            { t: 'dB sin φ (along the axis) add. sin φ = R/r', m: 1, k: 'ok' },
            { t: 'B = ∮ μ<sub>0</sub>I dl R/4πr<sup>3</sup> = μ<sub>0</sub>IR(2πR)/4πr<sup>3</sup>', m: 0.5, k: 'ok' },
            { box: 'B = μ<sub>0</sub>IR<sup>2</sup>/2(R<sup>2</sup> + z<sup>2</sup>)<sup>2/3</sup>', k: 'care', n: '3/2, not 2/3' },
            { t: 'At the centre, z = 0: B = μ<sub>0</sub>I/2R', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Diagram first, every symbol defined, the cancelling pairs explained in words, the result boxed with its direction, and the centre field obtained from it by putting z = 0.', lines: [
            { fig: coil(true), m: 1, k: 'ok' },
            '36 (a) Coil of radius R, current I; P on the axis, OP = z.',
            'Element dl at C; CP = r, r<sup>2</sup> = R<sup>2</sup> + z<sup>2</sup>, and dl ⊥ r.',
            { t: 'Biot-Savart: dB = (μ<sub>0</sub>/4π) I dl sin 90°/r<sup>2</sup> = μ<sub>0</sub>I dl/4πr<sup>2</sup>', m: 1, k: 'ok' },
            'Resolve dB: dB cos φ ⊥ axis, dB sin φ along the axis.',
            { t: 'For C and D the dB cos φ parts cancel; dB sin φ parts add.', m: 1, k: 'ok' },
            'B = ∮ dB sin φ, with sin φ = R/r = R/(R<sup>2</sup> + z<sup>2</sup>)<sup>1/2</sup>',
            { t: 'B = (μ<sub>0</sub>IR/4πr<sup>3</sup>) ∮dl = (μ<sub>0</sub>IR/4πr<sup>3</sup>)(2πR)', m: 0.5, k: 'ok' },
            { box: 'B = μ<sub>0</sub>IR<sup>2</sup>/2(R<sup>2</sup> + z<sup>2</sup>)<sup>3/2</sup>, along the axis', m: 1, k: 'ok' },
            { t: 'At the centre, z = 0: B = μ<sub>0</sub>I/2R (N turns: μ<sub>0</sub>NI/2R)', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Every element of the coil is the same distance r from P, but each dB is tilted away from the axis. Pairing opposite elements is the key idea: the tilted parts cancel and only dB sin φ adds. Medium knew the tilted parts cancel but still added the whole of each dB; Poor reached for the straight-wire result.',
          question: 'This is a Part IV question, so it comes as (a) or (b) and you write one option in full. It also says “hence”, so the field at the centre must follow from your result by putting z = 0.'
        }
      },
      {
        ch: 'Unit 9 · Atomic and Nuclear Physics', sec: P4, marks: 5, kind: 'Long answer',
        q: 'Using Bohr’s postulates, obtain expressions for the radius and the total energy of the electron in the n<sup>th</sup> orbit of a hydrogen-like atom of atomic number Z.',
        scheme: [
          ['Quantisation of angular momentum: m v<sub>n</sub> r<sub>n</sub> = nh/2π', 1],
          ['Coulomb force provides the centripetal force: m v<sub>n</sub><sup>2</sup>/r<sub>n</sub> = (1/4πε<sub>0</sub>) Ze<sup>2</sup>/r<sub>n</sub><sup>2</sup>', 1],
          ['r<sub>n</sub> = (ε<sub>0</sub>h<sup>2</sup>/πme<sup>2</sup>)(n<sup>2</sup>/Z) = a<sub>0</sub>n<sup>2</sup>/Z, with a<sub>0</sub> = 0.529 Å', 1],
          ['KE<sub>n</sub> = ½mv<sub>n</sub><sup>2</sup> = Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>; U<sub>n</sub> = −Ze<sup>2</sup>/4πε<sub>0</sub>r<sub>n</sub>', 1],
          ['E<sub>n</sub> = KE<sub>n</sub> + U<sub>n</sub> = −(me<sup>4</sup>/8ε<sub>0</sub><sup>2</sup>h<sup>2</sup>)(Z<sup>2</sup>/n<sup>2</sup>) = −13.6 Z<sup>2</sup>/n<sup>2</sup> eV', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Stated the postulates, then wrote the two results for hydrogen from memory. With no steps and no Z they earn nothing; only the quantisation postulate earns its mark.', lines: [
            '37 (b) Bohr’s postulates: 1. The electron moves in',
            'circular orbits without radiating energy.',
            { t: '2. Angular momentum mvr = nh/2π', m: 1, k: 'ok' },
            { t: 'r<sub>n</sub> = 0.529 n<sup>2</sup> Å', k: 'no', n: 'no steps; where is Z?' },
            { t: 'E<sub>n</sub> = −13.6/n<sup>2</sup> eV', k: 'no', n: 'derive it, for any Z' }
          ] },
          medium: { score: 3, why: 'The radius is derived well, but without a<sub>0</sub>. Then the potential energy was taken as positive, so the total energy came out positive. The electron is attracted by the nucleus: its potential energy is negative.', lines: [
            { t: '37 (b) Postulate: m v<sub>n</sub> r<sub>n</sub> = nh/2π', m: 1, k: 'ok' },
            'Coulomb force gives the centripetal force:',
            { t: 'm v<sub>n</sub><sup>2</sup>/r<sub>n</sub> = Ze<sup>2</sup>/4πε<sub>0</sub>r<sub>n</sub><sup>2</sup>', m: 1, k: 'ok' },
            'Put v<sub>n</sub> = nh/2πmr<sub>n</sub>:',
            { t: 'r<sub>n</sub> = ε<sub>0</sub>h<sup>2</sup>n<sup>2</sup>/πmZe<sup>2</sup>', m: 0.5, k: 'half', n: 'and a<sub>0</sub> = 0.529 Å?' },
            { t: 'KE = Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>, PE = +Ze<sup>2</sup>/4πε<sub>0</sub>r<sub>n</sub>', m: 0.5, k: 'half', n: 'PE is negative: attraction' },
            { t: 'E<sub>n</sub> = 3Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>', k: 'no', n: 'a bound electron has E &lt; 0' }
          ] },
          good: { score: 4, why: 'The physics is all there, including the negative potential energy, but the subtraction ½ − 1 lost its minus sign. A positive energy would mean the electron is not bound, so the final value point is lost.', lines: [
            { t: '37 (b) Postulate: m v<sub>n</sub> r<sub>n</sub> = nh/2π ...(1)', m: 1, k: 'ok' },
            { t: 'm v<sub>n</sub><sup>2</sup>/r<sub>n</sub> = (1/4πε<sub>0</sub>) Ze<sup>2</sup>/r<sub>n</sub><sup>2</sup> ...(2)', m: 1, k: 'ok' },
            'From (1) and (2):',
            { t: 'r<sub>n</sub> = (ε<sub>0</sub>h<sup>2</sup>/πme<sup>2</sup>)(n<sup>2</sup>/Z) = a<sub>0</sub>n<sup>2</sup>/Z, a<sub>0</sub> = 0.529 Å', m: 1, k: 'ok' },
            { t: 'KE<sub>n</sub> = Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>, U<sub>n</sub> = −Ze<sup>2</sup>/4πε<sub>0</sub>r<sub>n</sub>', m: 1, k: 'ok' },
            { t: 'E<sub>n</sub> = KE<sub>n</sub> + U<sub>n</sub> = +Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>', k: 'care', n: 'sign! ½ − 1 = −½' },
            { t: 'E<sub>n</sub> = me<sup>4</sup>Z<sup>2</sup>/8ε<sub>0</sub><sup>2</sup>h<sup>2</sup>n<sup>2</sup> = 13.6 Z<sup>2</sup>/n<sup>2</sup> eV', k: 'no', n: 'must be negative' }
          ] },
          excellent: { score: 5, why: 'Sets out the atom, numbers the two key equations and uses them by number, boxes both results for any Z, and puts in the values the book quotes, a<sub>0</sub> = 0.529 Å and 13.6 eV.', lines: [
            '37 (b) Nucleus +Ze; electron of mass m, charge −e,',
            'in the n<sup>th</sup> orbit: radius r<sub>n</sub>, speed v<sub>n</sub>.',
            { t: 'Bohr: m v<sub>n</sub> r<sub>n</sub> = nh/2π ...(1)', m: 1, k: 'ok' },
            { t: 'm v<sub>n</sub><sup>2</sup>/r<sub>n</sub> = (1/4πε<sub>0</sub>) Ze<sup>2</sup>/r<sub>n</sub><sup>2</sup> ...(2)', m: 1, k: 'ok' },
            'From (1), v<sub>n</sub> = nh/2πmr<sub>n</sub>; put it in (2):',
            { box: 'r<sub>n</sub> = (ε<sub>0</sub>h<sup>2</sup>/πme<sup>2</sup>)(n<sup>2</sup>/Z) = a<sub>0</sub>n<sup>2</sup>/Z', m: 1, k: 'ok' },
            'a<sub>0</sub> = 0.529 Å (Bohr radius), so r<sub>n</sub> ∝ n<sup>2</sup>',
            'From (2): KE<sub>n</sub> = ½mv<sub>n</sub><sup>2</sup> = Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>',
            { t: 'U<sub>n</sub> = −Ze<sup>2</sup>/4πε<sub>0</sub>r<sub>n</sub> (attraction)', m: 1, k: 'ok' },
            'E<sub>n</sub> = KE<sub>n</sub> + U<sub>n</sub> = −Ze<sup>2</sup>/8πε<sub>0</sub>r<sub>n</sub>; put in r<sub>n</sub>:',
            { box: 'E<sub>n</sub> = −(me<sup>4</sup>/8ε<sub>0</sub><sup>2</sup>h<sup>2</sup>)(Z<sup>2</sup>/n<sup>2</sup>) = −13.6 Z<sup>2</sup>/n<sup>2</sup> eV', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Two equations do all the work: the quantum condition (1) and the force balance (2). The minus sign is physics, not algebra: the electron is bound, so its total energy is negative. Medium’s positive potential energy broke that, and Good lost it in the arithmetic.',
          question: '“Obtain expressions for the radius and the total energy” asks for two derived results for any Z. Poor gave two hydrogen values from memory with no steps, which answers neither part.'
        }
      }
    ],
    tips: [
      { t: 'Spend the 15 minutes on choosing', d: 'Before writing starts you get 10 minutes to read the paper and 5 to check your particulars. Use them to decide your six questions in Part II and in Part III, and the option, (a) or (b), for each Part IV question.' },
      { t: 'Count the compulsory question in your six', d: 'In Parts II and III one question is reported to be compulsory, Question 24 and Question 33. Check the instructions on your paper, answer it first, then choose five more.' },
      { t: 'Choose a Part IV option by its steps', d: 'Pick the option whose every step you can write, not the one whose title looks familiar. Then write only that option, labelled with its number and letter, such as 37 (b).' },
      { t: 'Given, formula, substitution, answer', d: 'Write every problem in these lines. Marks are given step by step, so the data and the right formula earn marks even if the arithmetic slips.' },
      { t: 'Use the textbook’s words and symbols', d: 'The questions are set from the Samacheer Kalvi textbook. Write laws and definitions as the book states them, with its symbols: V<sub>p</sub>, N<sub>s</sub>, Q<sub>encl</sub>, a<sub>0</sub>, U<sub>n</sub>.' },
      { t: 'Pencil for diagrams, ink for words', d: 'The board’s papers ask for blue or black ink to write and underline, and a pencil for diagrams. Label every length, angle and arrow you use later in the answer.' },
      { t: 'Box the final answer with its unit', d: 'One boxed result for each part, with its unit (Å, W, %) and, for a field, its direction.' },
      { t: 'Ask whether the answer is possible', d: 'An efficiency above 100%, a positive energy for a bound electron or a step-down transformer with more secondary turns means a line above it is wrong.' },
      { t: 'Keep 15 minutes to check', d: 'Check six answers in Part II and six in Part III, with the compulsory ones among them, one option for each Part IV question, and a unit on every final answer.' }
    ],
    common: [
      { m: 'Using the accelerating voltage V as if it were the speed v in λ = h/mv.', fix: 'The electron gains kinetic energy eV, so p = √(2emV) and λ = h/√(2emV) = 12.27/√V Å.' },
      { m: 'Remembering the shortcut as 12.27/V instead of 12.27/√V.', fix: 'Learn where it comes from: λ depends on 1/√V because p depends on √V.' },
      { m: 'Counting the flux through one face of the Gaussian cylinder for a charged sheet.', fix: 'The field leaves through both flat faces: total flux 2EA, so E = σ/2ε<sub>0</sub>.' },
      { m: 'Multiplying the primary current by the secondary voltage in a transformer.', fix: 'Each coil’s power is its own V × I: input V<sub>p</sub>I<sub>p</sub>, output V<sub>s</sub>I<sub>s</sub>.' },
      { m: 'Adding every dB along the axis of a circular coil, or writing the straight-wire field μ<sub>0</sub>I/2πz.', fix: 'Resolve dB: the parts perpendicular to the axis cancel in pairs, only dB sin φ adds.' },
      { m: 'Taking the potential energy of the electron in a Bohr orbit as positive.', fix: 'It is attracted by the nucleus: U<sub>n</sub> = −Ze<sup>2</sup>/4πε<sub>0</sub>r<sub>n</sub>, and E<sub>n</sub> is negative.' },
      { m: 'Writing a remembered result in Part IV with no derivation.', fix: 'The steps carry most of the 5 marks. Learn each derivation as a chain of five or six lines with its diagram.' }
    ],
    careless: [
      { m: 'Writing “rarer to denser” when you mean denser to rarer.', fix: 'Read each condition once against a picture of glass and air before you move on.' },
      { m: 'Writing the wrong unit: Å as nm, or 0.8 as 0.8 %.', fix: 'Write the unit the formula gives, and put “× 100%” in an efficiency formula.' },
      { m: 'Copying a power wrongly, such as 3/2 as 2/3.', fix: 'Read your boxed answer against the line before it.' },
      { m: 'Losing a minus sign in a subtraction.', fix: 'Work out ½ − 1 on its own line before writing the result.' },
      { m: 'Labelling a Part IV answer with the wrong option letter.', fix: 'Copy the question number and the letter, such as 36 (a), from the paper before you start.' },
      { m: 'Leaving out the compulsory question in Part II or Part III.', fix: 'Tick it on the question paper during the reading time and answer it first.' }
    ],
    info: {
      title: 'How a full-mark +2 Physics answer is built',
      anatomy: [
        'Choose: in the reading time, your six of nine and each Part IV option.',
        'Number: the question number and option, such as 36 (a).',
        'Draw: a labelled diagram in pencil, if the answer needs one.',
        'Given and formula: the data with units, then the law in the book’s words.',
        'Steps: one step per line, key equations numbered.',
        'Answer: boxed, with unit and direction.',
        'Check: compulsory questions done, every unit written.'
      ],
      time: [['Part I · 15 × 1 mark', '20 min'], ['Part II · 6 × 2 marks', '25 min'], ['Part III · 6 × 3 marks', '40 min'], ['Part IV · 5 × 5 marks', '80 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, written as the paper asks'], ['2 marks', 'a definition with its points, or a short problem, 4 to 5 lines'], ['3 marks', 'a short derivation or problem, 6 to 8 lines with a figure'], ['5 marks', 'one option in full, about a page with a diagram']],
      verbs: [['Define', 'the textbook definition, every condition in it'], ['State', 'the law in the book’s words'], ['Obtain', 'every step from the law to the result'], ['Derive', 'the same: steps, not a remembered result'], ['Calculate', 'given, formula, substitution, answer with unit'], ['Write the conditions', 'each condition as a separate point'], ['Draw', 'a labelled diagram in pencil'], ['Hence', 'use the result you have just obtained']],
      slips: ['Denser and rarer swapped', 'Å written as nm, or % without × 100', '3/2 copied as 2/3', 'A minus sign lost in a subtraction', 'The compulsory question left out'],
      motto: 'Choose well, show every step, box the answer.'
    }
  };
})();
