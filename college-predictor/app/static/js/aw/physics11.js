/* Answer writing: CBSE Class 11 Physics (Physics Studio, Class 11). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Class 11 has no board exam: the school sets the year-end paper on CBSE's Class XI curriculum. Questions are written in CBSE style by EduAakashaA;
   the marking schemes are illustrative, in the style of the CBSE marking schemes. */
(function () {
  var INK = '#1B2E7A';
  function T(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" fill="' + INK + '">' + s + '</text>'; }
  function P(d, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>'; }

  // Projectile at 30 degrees, drawn to scale: range 200 px (x 20 to 220), so H = R tan30/4 = 28.9 px (apex y 61.1);
  // quadratic control point (120, 32.3), so the curve leaves the ground at 30 degrees (slope 57.7/100).
  var traj = '<svg viewBox="0 0 240 116" role="img" aria-label="Path of the ball: a parabola from launch to landing on level ground, launched at 30 degrees with speed u, maximum height H at the middle, range R along the ground">' +
    P('M10 90 H230', 1.5) + P('M20 90 Q120 32.3 220 90', 2.5) +
    P('M20 90 L63.3 65', 2) + P('M55.3 65.7 L63.3 65 L58.7 71.6', 2) + T(60, 58, 'u', 12) +
    P('M45 90 A25 25 0 0 0 41.65 77.5', 1.5) + T(48, 87, '30°') +
    P('M120 61.1 V90', 1, ' stroke-dasharray="4 3"') + T(124, 80, 'H') +
    P('M20 100 H220 M20 96 V104 M220 96 V104', 1.2) + T(116, 113, 'R', 12) + '</svg>';

  // Block A on the table, string over a pulley at the edge, block B hanging.
  var setup = '<svg viewBox="0 0 240 130" role="img" aria-label="Block A of mass 4 kg on a rough horizontal table, coefficient of kinetic friction 0.25, tied by a string over a light pulley at the edge of the table to block B of mass 2 kg hanging freely">' +
    '<rect x="10" y="50" width="160" height="6" fill="none" stroke="' + INK + '" stroke-width="2"/>' + P('M20 56 V125 M160 56 V125', 2) +
    '<rect x="50" y="24" width="50" height="26" fill="none" stroke="' + INK + '" stroke-width="2"/>' + T(56, 42, 'A  4 kg', 12) + T(52, 72, 'μ = 0.25', 12) +
    P('M100 34 H178', 1.5) + '<circle cx="178" cy="42" r="8" fill="none" stroke="' + INK + '" stroke-width="2"/>' + P('M170 50 L178 42', 1.5) +
    P('M186 42 V80', 1.5) + '<rect x="174" y="80" width="24" height="26" fill="none" stroke="' + INK + '" stroke-width="2"/>' + T(182, 97, 'B', 12) + T(204, 97, '2 kg', 12) + '</svg>';

  // Free-body diagrams of A and B. full: false leaves out N and the weight of A.
  // Not to one scale, but in the right order on each block: on A, f (10 N) is shorter than T (16.7 N); on B, T is shorter than W (20 N), as B accelerates down.
  function fbd(full) {
    return '<svg viewBox="0 0 260 130" role="img" aria-label="Free-body diagrams. Block A: tension T to the right and friction f = 10 N to the left' +
      (full ? ', normal reaction N = 40 N up and weight 40 N down' : '') + '. Block B: tension T up and weight 20 N down">' +
      '<rect x="55" y="52" width="30" height="26" fill="none" stroke="' + INK + '" stroke-width="2"/>' + T(65, 70, 'A', 12) +
      P('M85 65 H125') + P('M119 60 l6 5 l-6 5') + T(129, 69, 'T', 12) +
      P('M55 65 H31') + P('M37 60 l-6 5 l6 5') + T(8, 58, 'f = 10 N') +
      (full ? P('M70 52 V14') + P('M65 20 l5 -6 l5 6') + T(76, 24, 'N = 40 N') +
        P('M70 78 V116') + P('M65 110 l5 6 l5 -6') + T(76, 112, 'W = 40 N') : '') +
      '<rect x="185" y="52" width="26" height="26" fill="none" stroke="' + INK + '" stroke-width="2"/>' + T(194, 70, 'B', 12) +
      P('M198 52 V20') + P('M193 26 l5 -6 l5 6') + T(204, 30, 'T', 12) +
      P('M198 78 V116') + P('M193 110 l5 6 l5 -6') + T(204, 112, 'W = 20 N') + '</svg>';
  }

  // Isotherm with V2 = 2 V1: origin (30,110); V1 at 60 px, V2 at 120 px; P 80 px at V1 and 40 px at V2 (PV constant).
  // The quadratic's control point (110, 56.7) is where the tangents at the two ends meet (slopes -P/V).
  var pv = '<svg viewBox="0 0 240 130" role="img" aria-label="P-V graph of an isothermal expansion: the pressure falls along a curve from volume V1 to V2, and the shaded area under the curve is the work done W">' +
    '<path d="M90 110 L90 30 Q110 56.7 150 70 L150 110 Z" fill="' + INK + '" fill-opacity="0.12" stroke="none"/>' +
    P('M30 110 H225 M30 110 V10', 1.5) + P('M219 105 l6 5 l-6 5 M25 16 l5 -6 l5 6', 1.5) +
    P('M90 30 Q110 56.7 150 70', 2.5) + P('M90 30 V110 M150 70 V110', 1, ' stroke-dasharray="4 3"') +
    T(14, 20, 'P', 12) + T(226, 124, 'V', 12) + T(84, 124, 'V₁') + T(144, 124, 'V₂') + T(96, 98, 'W = area') + T(124, 46, 'isothermal') + '</svg>';

  var B = 'Section B', C = 'Section C';

  window.AW = {
    studio: 'physics11',
    pattern: {
      paper: 'Physics theory paper (year-end exam)', total: 70, time: '3 hours',
      extra: 'The other 30 of the 100 marks are for the practical exam. Class 11 has no board exam: your school sets this paper on CBSE’s Class XI curriculum, and it may or may not follow the Class 12 board pattern shown in the table',
      rows: [
        ['A', '1 to 16', '12 multiple-choice and 4 assertion-reason questions', 1, 16],
        ['B', '17 to 21', 'Short answers', 2, 10],
        ['C', '22 to 28', 'Short answers', 3, 21],
        ['D', '29 and 30', 'Case-based questions', 4, 8],
        ['E', '31 to 33', 'Long answers', 5, 15]
      ],
      choice: 'CBSE’s Class XI curriculum fixes only the total (70 marks in 3 hours) and the typology: about 27 marks (38%) for remembering and understanding, 22 (32%) for applying, and 21 (30%) for analysing, evaluating and creating. It sets no sections, calls its template only a sample, and refers to the Class XII sample paper, so the rows above are that paper’s. In it all 33 questions are compulsory, with an internal choice in two questions of Section B, one of Section C and all three of Section E, and calculators are not allowed. Check your school’s own pattern.',
      source: 'Marks, time, unit marks and typology: CBSE curriculum, Physics (Code No. 042), Class XI-XII (2026-27), Course Structure of Class XI and Question Paper Design, on cbseacademic.nic.in. The curriculum gives no sections or question types, so the rows are modelled on the Class 12 board pattern: CBSE Sample Question Paper 2026-27, Physics (042), Class XII, General Instructions, on cbseacademic.nic.in. Both read on 13 December 2026.',
      marking: [
        'CBSE’s typology gives about 38% of the marks to remembering and understanding, 32% to applying and 30% to analysing, evaluating and creating, so a paper on this design mixes laws and definitions, numericals, and questions that ask you to reason or compare.',
        'The Class XI course structure gives its 70 marks to blocks of units, not to single units: 23 to Units I to III (measurement, kinematics, laws of motion), 17 to Units IV to VI (work and energy, rotation, gravitation), 20 to Units VII to IX (bulk matter, thermodynamics, kinetic theory) and 10 to Unit X (oscillations and waves).',
        'In the schemes on this page a numerical is marked in steps (formula, substitution, answer with unit), so the method keeps its marks when the last number slips.',
        'In the schemes on this page a derivation is marked step by step from the law it starts with; a final formula written from memory, or reached by a wrong route, earns nothing for the steps.',
        'In the Newton’s law scheme on this page the free-body diagrams earn a mark of their own, and so do the equations of motion.',
        'In the reasoning scheme on this page the marks go to the cause (the formula and what changes in it), not to a bare yes or no.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 1 · Units and Measurements', sec: B, marks: 2, kind: 'Dimensional analysis',
        q: 'The value of the gravitational constant G in SI units is 6.67 × 10<sup>−11</sup> N m<sup>2</sup> kg<sup>−2</sup>. Using the method of dimensions, find its value in CGS units.',
        scheme: [
          ['Dimensional formula of G from F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>: [M<sup>−1</sup>L<sup>3</sup>T<sup>−2</sup>]', 0.5],
          ['n<sub>2</sub> = n<sub>1</sub>[M<sub>1</sub>/M<sub>2</sub>]<sup>a</sup>[L<sub>1</sub>/L<sub>2</sub>]<sup>b</sup>[T<sub>1</sub>/T<sub>2</sub>]<sup>c</sup> with a = −1, b = 3, c = −2', 0.5],
          ['Substitution with M<sub>1</sub>/M<sub>2</sub> = 1 kg/1 g = 10<sup>3</sup>, L<sub>1</sub>/L<sub>2</sub> = 1 m/1 cm = 10<sup>2</sup>, T<sub>1</sub>/T<sub>2</sub> = 1', 0.5],
          ['G = 6.67 × 10<sup>−8</sup> cm<sup>3</sup> g<sup>−1</sup> s<sup>−2</sup> (dyne cm<sup>2</sup> g<sup>−2</sup>), with the unit', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'Converted the newton and left the metre and the kilogram as they were, so the answer is in mixed units. The question asked for the method of dimensions, and no dimensional formula appears.', lines: [
            'Q.17 G = Fr<sup>2</sup>/m<sub>1</sub>m<sub>2</sub>',
            { t: '1 N = 10<sup>5</sup> dyne', k: 'no', n: 'm² and kg⁻² must change too' },
            { t: 'G = 6.67 × 10<sup>−11</sup> × 10<sup>5</sup> = 6.67 × 10<sup>−6</sup>', k: 'no', n: 'not the method of dimensions' }
          ] },
          medium: { score: 1, why: 'The dimensions and the conversion formula are right, but the ratios are upside down: system 1 is the one you start from, SI here, so M<sub>1</sub>/M<sub>2</sub> is 1 kg/1 g. A value a million times too small should have looked wrong.', lines: [
            'Ans 17 G = Fr<sup>2</sup>/m<sup>2</sup>',
            { t: '[G] = [MLT<sup>−2</sup>][L<sup>2</sup>]/[M<sup>2</sup>] = [M<sup>−1</sup>L<sup>3</sup>T<sup>−2</sup>]', m: 0.5, k: 'ok' },
            { t: 'n<sub>2</sub> = n<sub>1</sub>[M<sub>1</sub>/M<sub>2</sub>]<sup>−1</sup>[L<sub>1</sub>/L<sub>2</sub>]<sup>3</sup>[T<sub>1</sub>/T<sub>2</sub>]<sup>−2</sup>', m: 0.5, k: 'ok' },
            { t: 'M<sub>1</sub>/M<sub>2</sub> = 1 g/1 kg = 10<sup>−3</sup>, L<sub>1</sub>/L<sub>2</sub> = 10<sup>−2</sup>', k: 'no', n: 'system 1 is SI: 1 kg/1 g = 10³' },
            { t: 'n<sub>2</sub> = 6.67 × 10<sup>−11</sup> × 10<sup>3</sup> × 10<sup>−6</sup> = 6.67 × 10<sup>−14</sup>', k: 'no' }
          ] },
          good: { score: 1.5, why: 'Every step is right up to the last line, where the powers of ten were added wrongly: −11 − 3 + 6 is −8, not −7. The answer mark is lost to arithmetic.', lines: [
            'Ans 17 F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>, so [G] = [F][L<sup>2</sup>]/[M<sup>2</sup>]',
            { t: '[G] = [M<sup>−1</sup>L<sup>3</sup>T<sup>−2</sup>]', m: 0.5, k: 'ok' },
            { t: 'n<sub>2</sub> = n<sub>1</sub>[M<sub>1</sub>/M<sub>2</sub>]<sup>−1</sup>[L<sub>1</sub>/L<sub>2</sub>]<sup>3</sup>[T<sub>1</sub>/T<sub>2</sub>]<sup>−2</sup>', m: 0.5, k: 'ok' },
            { t: '= 6.67 × 10<sup>−11</sup> × (10<sup>3</sup>)<sup>−1</sup> × (10<sup>2</sup>)<sup>3</sup> × 1', m: 0.5, k: 'ok' },
            { t: 'G = 6.67 × 10<sup>−7</sup> cm<sup>3</sup> g<sup>−1</sup> s<sup>−2</sup>', k: 'care', n: '−11 − 3 + 6 = −8' }
          ] },
          excellent: { score: 2, why: 'The dimensional formula from Newton’s law, the conversion formula with its powers, each ratio written as SI unit over CGS unit, and the answer boxed with its CGS unit.', lines: [
            'Ans 17 F = Gm<sub>1</sub>m<sub>2</sub>/r<sup>2</sup>, so G = Fr<sup>2</sup>/(m<sub>1</sub>m<sub>2</sub>)',
            { t: '[G] = [MLT<sup>−2</sup>][L<sup>2</sup>]/[M<sup>2</sup>] = [M<sup>−1</sup>L<sup>3</sup>T<sup>−2</sup>]', m: 0.5, k: 'ok' },
            'a = −1, b = 3, c = −2. System 1: SI, system 2: CGS',
            { t: 'n<sub>2</sub> = n<sub>1</sub>[M<sub>1</sub>/M<sub>2</sub>]<sup>a</sup>[L<sub>1</sub>/L<sub>2</sub>]<sup>b</sup>[T<sub>1</sub>/T<sub>2</sub>]<sup>c</sup>', m: 0.5, k: 'ok' },
            'M<sub>1</sub>/M<sub>2</sub> = 1 kg/1 g = 10<sup>3</sup>, L<sub>1</sub>/L<sub>2</sub> = 1 m/1 cm = 10<sup>2</sup>',
            { t: 'n<sub>2</sub> = 6.67 × 10<sup>−11</sup> × (10<sup>3</sup>)<sup>−1</sup> × (10<sup>2</sup>)<sup>3</sup> × 1<sup>−2</sup>', m: 0.5, k: 'ok' },
            '= 6.67 × 10<sup>−11 − 3 + 6</sup>',
            { box: 'G = 6.67 × 10<sup>−8</sup> cm<sup>3</sup> g<sup>−1</sup> s<sup>−2</sup>', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A quantity is the same whatever unit measures it, so n<sub>1</sub>u<sub>1</sub> = n<sub>2</sub>u<sub>2</sub>: a smaller unit needs a bigger number. The CGS unit of G is a thousand times smaller than the SI unit, so the number must grow. Medium knew the formula but not this idea, so it did not see that its ratios were upside down.',
          question: '“Using the method of dimensions” asks for two things on the page: the dimensional formula of G and the conversion n<sub>2</sub> = n<sub>1</sub>[M<sub>1</sub>/M<sub>2</sub>]<sup>a</sup>[L<sub>1</sub>/L<sub>2</sub>]<sup>b</sup>[T<sub>1</sub>/T<sub>2</sub>]<sup>c</sup>. Poor converted one unit from memory and showed neither.'
        }
      },
      {
        ch: 'Chapter 3 · Motion in a Plane', sec: C, marks: 3, kind: 'Numerical',
        q: 'A ball is thrown from level ground with a speed of 20 m s<sup>−1</sup> at an angle of 30° above the horizontal. Find (a) its time of flight, (b) the maximum height it reaches, (c) its horizontal range. Take g = 10 m s<sup>−2</sup> and neglect air resistance.',
        scheme: [
          ['(a) T = 2u sinθ/g (½); 2 × 20 × ½/10 = 2 s (½)', 1],
          ['(b) H = u<sup>2</sup>sin<sup>2</sup>θ/2g (½); 400 × ¼/20 = 5 m (½)', 1],
          ['(c) R = u<sup>2</sup>sin 2θ/g or u cosθ × T (½); 400 × (√3/2)/10 = 20√3 ≈ 34.6 m (½)', 1]
        ],
        sheets: {
          poor: { score: 0, why: 'In (a) the time to reach the top was given as the time of flight, so the formula is wrong and earns nothing, just as Medium’s H without the 2 earns nothing. Then the whole 20 m s<sup>−1</sup> went to the vertical motion in (b) and to the horizontal motion in (c).', lines: [
            { t: 'Q.23 (a) T = u sinθ/g = 20 × ½/10 = 1 s', k: 'no', n: 'time to the top only: T = 2u sinθ/g' },
            { t: '(b) H = u<sup>2</sup>/2g = 400/20 = 20 m', k: 'no', n: 'only u sinθ is vertical' },
            { t: '(c) R = u × T = 20 × 1 = 20 m', k: 'no', n: 'u cosθ, and the full time' }
          ] },
          medium: { score: 1.5, why: 'Part (a) is complete. In (b) the formula was remembered without the 2 in 2g, so H is doubled; it comes from v<sup>2</sup> = u<sup>2</sup> − 2gs and is safer derived than remembered. In (c) sin 60° was taken as ½.', lines: [
            'Ans 23 (a) T = 2u sinθ/g',
            { t: '= 2 × 20 × 0.5/10 = 2 s', m: 1, k: 'ok' },
            { t: '(b) H = u<sup>2</sup>sin<sup>2</sup>θ/g = 400 × 0.25/10 = 10 m', k: 'no', n: 'from v² = u² − 2gH: it is 2g' },
            { t: '(c) R = u<sup>2</sup>sin 2θ/g = 400 × sin 60°/10', m: 0.5, k: 'half' },
            { t: 'R = 400 × 0.5/10 = 20 m', k: 'care', n: 'sin 60° = √3/2, not ½' }
          ] },
          good: { score: 2.5, why: 'The right formula in every part, but in (b) sin 30° was not squared, so H came out as 10 m in place of 5 m. Half a mark for the formula; the answer mark is lost.', lines: [
            'Ans 23 u = 20 m s<sup>−1</sup>, θ = 30°, g = 10 m s<sup>−2</sup>',
            { t: '(a) T = 2u sinθ/g = 2 × 20 × ½/10 = 2 s', m: 1, k: 'ok' },
            { t: '(b) H = u<sup>2</sup>sin<sup>2</sup>θ/2g', m: 0.5, k: 'half' },
            { t: '= 400 × 0.5/20 = 10 m', k: 'care', n: 'sin²30° = 0.25: square it' },
            { t: '(c) R = u<sup>2</sup>sin 2θ/g = 400 × (√3/2)/10 = 20√3 ≈ 34.6 m', m: 1, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Resolves the velocity first, so each part is one short line of vertical or horizontal motion. A sketch fixes the symbols, every answer is boxed with its unit, and the range is checked with the formula.', lines: [
            'Ans 23 u = 20 m s<sup>−1</sup>, θ = 30°, g = 10 m s<sup>−2</sup>',
            { fig: traj },
            'u<sub>x</sub> = u cos 30° = 10√3 m s<sup>−1</sup>, u<sub>y</sub> = u sin 30° = 10 m s<sup>−1</sup>',
            '(a) T = 2u<sub>y</sub>/g = 2 × 10/10',
            { box: 'T = 2 s', m: 1, k: 'ok' },
            '(b) At the top v<sub>y</sub> = 0: H = u<sub>y</sub><sup>2</sup>/2g = 100/20',
            { box: 'H = 5 m', m: 1, k: 'ok' },
            '(c) R = u<sub>x</sub> × T = 10√3 × 2',
            { box: 'R = 20√3 m ≈ 34.6 m', m: 1, k: 'ok' },
            'Check: R = u<sup>2</sup>sin 2θ/g = 400 × 0.866/10 = 34.6 m ✓'
          ] }
        },
        gap: {
          concept: 'A projectile is two motions at once: steady motion sideways at u cosθ, and free fall up and down that starts at u sinθ. Poor gave the whole speed to the vertical motion in (b) and to the horizontal motion in (c). Excellent split the velocity first, and every formula follows from that split.',
          question: 'Three quantities, a mark each, and the question fixes g = 10 m s<sup>−2</sup>. Excellent kept (a), (b) and (c) apart and boxed each with its unit, so a slip in one part could not spread to the next. In Poor’s answer the wrong time in (a) carried into (c).'
        }
      },
      {
        ch: 'Chapter 4 · Laws of Motion', sec: C, marks: 3, kind: 'Numerical with a diagram',
        q: 'A block A of mass 4 kg rests on a rough horizontal table. It is tied to a light string that passes over a light, frictionless pulley at the edge of the table and carries a block B of mass 2 kg hanging freely, as shown. The coefficient of kinetic friction between A and the table is 0.25. The blocks are released and move. Draw the free-body diagram of each block, and find the acceleration of the blocks and the tension in the string. Take g = 10 m s<sup>−2</sup>.',
        fig: setup,
        scheme: [
          ['Free-body diagrams: A with m<sub>A</sub>g = 40 N down, N = 40 N up, T towards the pulley, friction f = μN = 10 N opposite; B with m<sub>B</sub>g = 20 N down and T up', 1],
          ['Equations of motion: T − f = m<sub>A</sub>a for A and m<sub>B</sub>g − T = m<sub>B</sub>a for B', 1],
          ['a = 10/6 = 5/3 ≈ 1.67 m s<sup>−2</sup>', 0.5],
          ['T = 50/3 ≈ 16.7 N', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'No free-body diagrams. Found the friction and then left it out of the net force, and took the tension equal to the weight of B, as if B were at rest. A hanging block that speeds up downward pulls on the string with less than its weight.', lines: [
            { t: 'Q.25 Friction f = μm<sub>A</sub>g = 0.25 × 4 × 10 = 10 N', m: 0.5, k: 'half', n: 'now use it' },
            { t: 'a = F/m = 2 × 10/(4 + 2) = 3.33 m s<sup>−2</sup>', k: 'no', n: 'net force is 20 − 10 N' },
            { t: 'T = m<sub>B</sub>g = 2 × 10 = 20 N', k: 'no', n: 'B accelerates: T &lt; m<sub>B</sub>g' }
          ] },
          medium: { score: 1.5, why: 'The equation for the whole system gives a correctly, but the forces are only listed, not drawn, and the tension is taken as the weight of B. To find T you must write the equation of one block.', lines: [
            { t: 'Ans 25 On A: T, friction 10 N. On B: T, 20 N', m: 0.5, k: 'half', n: 'draw them; N and m<sub>A</sub>g missing' },
            { t: 'Whole system: (m<sub>A</sub> + m<sub>B</sub>)a = m<sub>B</sub>g − f', m: 0.5, k: 'half', n: 'fine for a; T needs one block' },
            { t: '6a = 20 − 10, a = 1.67 m s<sup>−2</sup>', m: 0.5, k: 'ok' },
            { t: 'T = m<sub>B</sub>g = 20 N', k: 'no', n: 'B is accelerating' }
          ] },
          good: { score: 2.5, why: 'Correct equations and answers. The diagram of A shows only the horizontal forces, but a free-body diagram shows every force on the body, so the normal reaction and the weight that fix the friction are missing. Half the diagram mark.', lines: [
            { fig: fbd(false), m: 0.5, k: 'half', n: 'A: N and m<sub>A</sub>g?' },
            'f = μm<sub>A</sub>g = 0.25 × 40 = 10 N',
            'A: T − f = m<sub>A</sub>a, so T − 10 = 4a',
            { t: 'B: m<sub>B</sub>g − T = m<sub>B</sub>a, so 20 − T = 2a', m: 1, k: 'ok' },
            { t: 'Adding: 10 = 6a, a = 5/3 ≈ 1.67 m s<sup>−2</sup>', m: 0.5, k: 'ok' },
            { t: 'T = 10 + 4 × 5/3 = 50/3 ≈ 16.7 N', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'A sign convention, both free-body diagrams with every force named, one equation per block, both answers boxed with units, and a check in the equation that was not used to find T.', lines: [
            'Ans 25 Positive: direction of motion (A to the right, B down)',
            { fig: fbd(true), m: 1, k: 'ok' },
            'N = m<sub>A</sub>g = 40 N, so f = μN = 0.25 × 40 = 10 N',
            'A: T − f = m<sub>A</sub>a ⇒ T − 10 = 4a ... (1)',
            { t: 'B: m<sub>B</sub>g − T = m<sub>B</sub>a ⇒ 20 − T = 2a ... (2)', m: 1, k: 'ok' },
            '(1) + (2): 10 = 6a',
            { box: 'a = 5/3 m s<sup>−2</sup> ≈ 1.67 m s<sup>−2</sup>', m: 0.5, k: 'ok' },
            { box: 'T = 10 + 4 × 5/3 = 50/3 N ≈ 16.7 N', m: 0.5, k: 'ok' },
            'Check in (2): 20 − 16.7 = 3.3 ≈ 2 × 1.67 ✓'
          ] }
        },
        gap: {
          concept: 'Newton’s second law is written for one body at a time, with only the forces on that body. Poor and Medium thought the string pulls with the full weight of B; Excellent’s equation for B shows why it is less: m<sub>B</sub>g − T is what accelerates B.',
          question: 'The question asks for three things: a free-body diagram of each block, the acceleration and the tension. Medium skipped the diagrams and Good drew only part of one, though the diagram marks were there to be taken.'
        }
      },
      {
        ch: 'Chapter 7 · Gravitation', sec: C, marks: 3, kind: 'Derivation',
        q: 'Define escape speed. Derive an expression for the escape speed of a body from the surface of the Earth and show that it does not depend on the mass of the body. Find its value, taking g = 9.8 m s<sup>−2</sup> and the radius of the Earth R = 6.4 × 10<sup>6</sup> m.',
        scheme: [
          ['Definition: the minimum speed with which a body must be projected from the surface so that it escapes the Earth’s gravitational field (reaches infinity)', 0.5],
          ['Work to take m from R to infinity W = ∫ GMm/r<sup>2</sup> dr = GMm/R, so ½mv<sub>e</sub><sup>2</sup> = GMm/R', 1],
          ['v<sub>e</sub> = √(2GM/R) = √(2gR), using GM = gR<sup>2</sup>', 0.5],
          ['m cancels, so v<sub>e</sub> does not depend on the mass of the body', 0.5],
          ['v<sub>e</sub> = √(2 × 9.8 × 6.4 × 10<sup>6</sup>) = 1.12 × 10<sup>4</sup> m s<sup>−1</sup> = 11.2 km s<sup>−1</sup>', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The definition earns its half mark. The derivation uses mgh as if g stayed 9.8 m s<sup>−2</sup> all the way out to a height R, which it does not, so the formula that comes out looking right earns nothing. The number uses R in km.', lines: [
            'Q.27 Escape speed: the minimum speed needed',
            { t: 'to escape from the Earth’s gravity.', m: 0.5, k: 'ok' },
            { t: 'mgh = ½mv<sup>2</sup>, with h = R', k: 'no', n: 'g is not constant up to height R' },
            { t: 'v = √(2gR) = √(2 × 9.8 × 6400) = 354 m/s', k: 'no', n: 'wrong route; and R in metres' }
          ] },
          medium: { score: 1, why: 'Right definition, and the energy equation is right though it never shows where GMm/R comes from. Then the ½ was dropped, which gives the orbital speed, not the escape speed. The question also asked to show that the result does not depend on the mass; that line is missing.', lines: [
            'Ans 27 Escape speed is the minimum speed with which a body',
            { t: 'must be thrown to escape the Earth’s gravitational pull.', m: 0.5, k: 'ok' },
            { t: 'KE = work needed: ½mv<sup>2</sup> = GMm/R', m: 0.5, k: 'half', n: 'where does GMm/R come from?' },
            { t: 'v<sup>2</sup> = GM/R, v = √(GM/R) = √(gR)', k: 'no', n: 'v² = 2GM/R: the ½ was lost' },
            { t: 'v = √(9.8 × 6.4 × 10<sup>6</sup>) ≈ 7.9 km s<sup>−1</sup>', k: 'no', n: 'that is the orbital speed' }
          ] },
          good: { score: 2.5, why: 'A complete derivation. In the last line the square root was taken of 1.2544 but not of 10<sup>8</sup>, giving 1.12 × 10<sup>8</sup> m s<sup>−1</sup>, about a third of the speed of light and ten thousand times too big. One look at the size of the answer would have caught it.', lines: [
            'Ans 27 Escape speed: the least speed with which a body must',
            { t: 'be projected from the surface to escape to infinity.', m: 0.5, k: 'ok' },
            'Work to take m from R to ∞: W = ∫<sub>R</sub><sup>∞</sup> GMm/r<sup>2</sup> dr = GMm/R',
            { t: '½mv<sub>e</sub><sup>2</sup> = GMm/R', m: 1, k: 'ok' },
            { t: 'v<sub>e</sub> = √(2GM/R) = √(2gR), as GM = gR<sup>2</sup>', m: 0.5, k: 'ok' },
            { t: 'm cancels, so v<sub>e</sub> does not depend on the mass.', m: 0.5, k: 'ok' },
            'v<sub>e</sub> = √(2 × 9.8 × 6.4 × 10<sup>6</sup>) = √(1.2544 × 10<sup>8</sup>)',
            { t: 'v<sub>e</sub> = 1.12 × 10<sup>8</sup> m s<sup>−1</sup>', k: 'care', n: '√10⁸ = 10⁴; a third of c?' }
          ] },
          excellent: { score: 3, why: 'A definition with the word “minimum”, the work to infinity found by integration, the energy condition, the result in both forms, the mass cancelling stated in words, and the value boxed with its unit.', lines: [
            'Ans 27 Escape speed is the minimum speed with which a body',
            { t: 'must be projected from the Earth’s surface to escape to infinity.', m: 0.5, k: 'ok' },
            'At distance r the force on m is GMm/r<sup>2</sup>. Work to take m',
            'from R to ∞: W = ∫<sub>R</sub><sup>∞</sup> (GMm/r<sup>2</sup>) dr = GMm/R',
            { t: 'For the minimum speed, KE = W: ½mv<sub>e</sub><sup>2</sup> = GMm/R', m: 1, k: 'ok' },
            { box: 'v<sub>e</sub> = √(2GM/R) = √(2gR), since GM = gR<sup>2</sup>', m: 0.5, k: 'ok' },
            { t: 'm cancels: v<sub>e</sub> does not depend on the mass of the body.', m: 0.5, k: 'ok' },
            'v<sub>e</sub> = √(2 × 9.8 × 6.4 × 10<sup>6</sup>) = √(1.2544 × 10<sup>8</sup>)',
            { box: 'v<sub>e</sub> = 1.12 × 10<sup>4</sup> m s<sup>−1</sup> ≈ 11.2 km s<sup>−1</sup>', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Gravity weakens as 1/r<sup>2</sup>, so the work to escape is GMm/R, found by integrating, not mgR from a constant g. Poor reached the right formula by a wrong route and earned nothing for it. Medium had the right energy equation but lost the factor 2 that separates escape speed from orbital speed (v<sub>e</sub> = √2 v<sub>o</sub>).',
          question: 'Four things are asked: define, derive, show it does not depend on the mass, and find the value. Medium stopped before the third. Excellent gave each its own line, so the examiner can tick all four.'
        }
      },
      {
        ch: 'Chapter 13 · Oscillations', sec: B, marks: 2, kind: 'Reasoning',
        q: 'A pendulum clock keeps correct time at sea level. It is taken to the top of a high mountain. Will it gain time or lose time there? Explain with the help of the relevant formula.',
        scheme: [
          ['Time period of a simple pendulum T = 2π√(l/g)', 0.5],
          ['g decreases with height: g<sub>h</sub> = GM/(R + h)<sup>2</sup> is less than g at the surface', 0.5],
          ['l is unchanged and g is smaller, so T increases', 0.5],
          ['Each swing takes longer, so the clock runs slow: it loses time', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote the right formula, then looked only at the length and the bob and forgot that g is in the formula too, and is smaller on a mountain.', lines: [
            { t: 'Q.19 T = 2π√(l/g)', m: 0.5, k: 'ok' },
            { t: 'l and the bob are the same, so T does not change.', k: 'no', n: 'g changes with height' },
            { t: 'The clock keeps correct time.', k: 'no' }
          ] },
          medium: { score: 1, why: 'The formula and the change in g are right, but T was made to follow g the wrong way. With g under the root in the denominator, a smaller g gives a longer period.', lines: [
            { t: 'Ans 19 T = 2π√(l/g)', m: 0.5, k: 'ok' },
            { t: 'g decreases with height.', m: 0.5, k: 'ok' },
            { t: 'So T decreases', k: 'no', n: 'g is in the denominator: T increases' },
            { t: 'and the clock gains time.', k: 'no' }
          ] },
          good: { score: 1.5, why: 'All the physics is right until the last step, and that step is the answer the question asked for. A pendulum that swings more slowly ticks fewer times in an hour, so the clock loses time.', lines: [
            { t: 'Ans 19 T = 2π√(l/g)', m: 0.5, k: 'ok' },
            { t: 'On a mountain g = GM/(R + h)<sup>2</sup> is less than at sea level.', m: 0.5, k: 'ok' },
            { t: 'g decreases, so T increases.', m: 0.5, k: 'ok' },
            { t: 'Longer swings, so the clock gains time.', k: 'no', n: 'longer period: fewer ticks, it lags' }
          ] },
          excellent: { score: 2, why: 'The formula, what changes, which way T goes, and what a longer period does to the clock, each on its own line, ending with the words the question asked for.', lines: [
            { t: 'Ans 19 For a simple pendulum T = 2π√(l/g).', m: 0.5, k: 'ok' },
            { t: 'At height h, g<sub>h</sub> = GM/(R + h)<sup>2</sup>, which is less than g.', m: 0.5, k: 'ok' },
            { t: 'l is unchanged and g is smaller, so T increases.', m: 0.5, k: 'ok' },
            'Each swing takes longer, so in one real hour the clock',
            { t: 'counts fewer seconds: it runs slow and loses time.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Only g changes on the mountain, and T varies as 1/√g. Medium turned the relation upside down, and Good did not connect a longer period with a slower clock: the clock counts swings, so fewer swings means less time shown.',
          question: 'The question asks “gain or lose?” and “explain with the formula”. Poor used the formula without looking at every symbol in it. Good explained well but got wrong the one word the question asked for.'
        }
      },
      {
        ch: 'Chapter 11 · Thermodynamics', sec: 'Section E', marks: 5, kind: 'Long answer',
        q: '(a) State the first law of thermodynamics. Derive an expression for the work done by n moles of an ideal gas when it expands isothermally at temperature T from volume V<sub>1</sub> to volume V<sub>2</sub>. (b) Two moles of an ideal gas at 300 K expand isothermally to twice their volume. Find the work done by the gas and the heat it absorbs. (R = 8.3 J mol<sup>−1</sup> K<sup>−1</sup>, ln 2 = 0.693)',
        scheme: [
          ['(a) First law: ΔQ = ΔU + ΔW (heat supplied = increase in internal energy + work done by the system)', 1],
          ['(a) W = ∫P dV from V<sub>1</sub> to V<sub>2</sub>, with P = nRT/V', 1],
          ['(a) T constant, so W = nRT ln(V<sub>2</sub>/V<sub>1</sub>)', 1],
          ['(b) W = 2 × 8.3 × 300 × 0.693 ≈ 3451 J ≈ 3.45 × 10<sup>3</sup> J', 1],
          ['(b) Isothermal, ideal gas: ΔU = 0, so ΔQ = W (½); ΔQ ≈ 3.45 × 10<sup>3</sup> J absorbed (½)', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Stated conservation of energy in general, not the first law in terms of heat, internal energy and work. Used W = PΔV, which needs a constant pressure. The half mark in (b) is for seeing that ΔU = 0 makes the heat equal to the work.', lines: [
            { t: 'Q.32 (a) Energy can neither be created nor destroyed.', m: 0.5, k: 'half', n: 'write ΔQ = ΔU + ΔW' },
            { t: 'W = PΔV = P(V<sub>2</sub> − V<sub>1</sub>)', k: 'no', n: 'P falls as the gas expands' },
            { t: '(b) W = nRT = 2 × 8.3 × 300 = 4980 J', k: 'no', n: 'W = nRT ln(V₂/V₁)' },
            { t: 'Isothermal so ΔU = 0, Q = W = 4980 J', m: 0.5, k: 'half', n: 'right idea, wrong W' }
          ] },
          medium: { score: 3, why: 'The law and the set-up are right, but the integration is skipped and the result written with “log”. In (b) the common logarithm was used although the question gave ln 2, so W is less than half the right value. The first-law step in (b) is right.', lines: [
            'Ans 32 (a) First law: ΔQ = ΔU + ΔW, heat given to a',
            { t: 'system = rise in internal energy + work done by it.', m: 1, k: 'ok' },
            { t: 'W = ∫P dV, P = nRT/V', m: 1, k: 'ok' },
            { t: 'W = nRT log(V<sub>2</sub>/V<sub>1</sub>)', m: 0.5, k: 'half', n: 'ln; and show the integration' },
            { t: '(b) W = 2 × 8.3 × 300 × log 2 = 4980 × 0.301 = 1499 J', k: 'care', n: 'ln 2 = 0.693 was given' },
            { t: 'ΔU = 0, so Q = W = 1499 J', m: 0.5, k: 'half', n: 'right idea, wrong W' }
          ] },
          good: { score: 4, why: 'Part (a) and the work in (b) are complete. Then isothermal was mixed up with adiabatic: a constant temperature means ΔU = 0, not ΔQ = 0, so the gas absorbs heat equal to the work it does.', lines: [
            'Ans 32 (a) First law: ΔQ = ΔU + ΔW, where ΔW is the',
            { t: 'work done by the system.', m: 1, k: 'ok' },
            'dW = P dV and P = nRT/V for an ideal gas',
            { t: 'W = ∫ nRT dV/V from V<sub>1</sub> to V<sub>2</sub>, T constant', m: 1, k: 'ok' },
            { t: 'W = nRT ln(V<sub>2</sub>/V<sub>1</sub>)', m: 1, k: 'ok' },
            { t: '(b) W = 2 × 8.3 × 300 × 0.693 ≈ 3451 J', m: 1, k: 'ok' },
            { t: 'Temperature constant, so no heat is exchanged: Q = 0.', k: 'no', n: 'that is adiabatic; here ΔU = 0, Q = W' }
          ] },
          excellent: { score: 5, why: 'The law in words and symbols, the integral set up and done with T taken outside, a P-V sketch showing W as the area, then (b) with the given ln 2, ΔU = 0 stated with its reason, and both answers boxed with units.', lines: [
            'Ans 32 (a) First law: heat supplied to a system equals the',
            'increase in its internal energy plus the work done by it:',
            { box: 'ΔQ = ΔU + ΔW', m: 1, k: 'ok' },
            'For a small expansion dV: dW = P dV, and PV = nRT',
            { t: 'W = ∫<sub>V₁</sub><sup>V₂</sup> P dV = ∫<sub>V₁</sub><sup>V₂</sup> (nRT/V) dV', m: 1, k: 'ok' },
            'T constant: W = nRT [ln V] from V<sub>1</sub> to V<sub>2</sub>',
            { box: 'W = nRT ln(V<sub>2</sub>/V<sub>1</sub>)', m: 1, k: 'ok' },
            { fig: pv },
            '(b) n = 2 mol, T = 300 K, V<sub>2</sub>/V<sub>1</sub> = 2',
            'W = 2 × 8.3 × 300 × ln 2 = 4980 × 0.693',
            { box: 'W ≈ 3451 J ≈ 3.45 × 10<sup>3</sup> J', m: 1, k: 'ok' },
            'Isothermal: T is constant, so for an ideal gas ΔU = 0',
            { box: 'ΔQ = 0 + W ≈ 3.45 × 10<sup>3</sup> J of heat absorbed', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'In an isothermal expansion the pressure falls as the volume grows, so the work is the area under a curve, found by integration, not PΔV. And because the internal energy of an ideal gas depends only on its temperature, ΔU = 0, so every joule of work is paid for by heat taken in. Good confused this with an adiabatic change, where Q = 0.',
          question: 'Part (b) asks for two answers, the work and the heat, and hands you ln 2 = 0.693. Medium did not use the value given. Good gave both answers but did not check the heat against the first law it had just stated in (a).'
        }
      }
    ],
    tips: [
      { t: 'Free-body diagram first', d: 'In any Newton’s law problem, draw each body on its own with every force on it named (weight, normal reaction, tension, friction). Then write ΣF = ma for that body along its direction of motion.' },
      { t: 'Resolve before you use a formula', d: 'For a projectile write u cosθ and u sinθ first. Time and height come from the vertical motion, range from the horizontal motion.' },
      { t: 'Dimensions in square brackets', d: 'Write [M<sup>−1</sup>L<sup>3</sup>T<sup>−2</sup>] in full. Use dimensions to check any formula you are unsure of: both sides must match.' },
      { t: 'State a sign convention', d: 'Say once which direction is positive (the direction of motion is usually easiest). It keeps the signs in your equations honest.' },
      { t: 'Name the law before you use it', d: 'Write “by the first law”, “by the work-energy theorem” or “by conservation of angular momentum” before the equation. The law is often a value point.' },
      { t: 'Use the constants the paper gives', d: 'If the paper gives g = 10 m s<sup>−2</sup>, R = 8.3 J mol<sup>−1</sup> K<sup>−1</sup> or ln 2 = 0.693, use exactly those, so your numbers match the scheme.' },
      { t: 'Convert to SI on the data line', d: 'Change km to m, mm<sup>2</sup> to m<sup>2</sup>, g to kg and °C to K where you list the data, before any substitution.' },
      { t: 'Ask if the answer makes sense', d: 'An escape speed of 10<sup>8</sup> m s<sup>−1</sup> (it is about 11 km s<sup>−1</sup>), a hanging block accelerating faster than g, or a tension larger than the weight of a block that is speeding up downward all mean a slip.' },
      { t: 'Answer the exact question in words', d: 'If it asks “gain or lose?” or “does it depend on mass?”, end with that word in a sentence, not only an equation.' },
      { t: 'Keep 15 minutes to check', d: 'Check that every part is answered, every final answer has a unit, and in an internal choice only one option is answered.' }
    ],
    common: [
      { m: 'Taking the tension as the weight of the hanging block when the blocks accelerate.', fix: 'Write m<sub>B</sub>g − T = m<sub>B</sub>a for the hanging block: T is less than m<sub>B</sub>g whenever it speeds up downward.' },
      { m: 'Using the whole speed u for the vertical or the horizontal motion of a projectile.', fix: 'Vertical: u sinθ, slowed by g. Horizontal: u cosθ, constant.' },
      { m: 'Deriving escape speed from mgh with h = R.', fix: 'g falls off as 1/r<sup>2</sup>. Integrate GMm/r<sup>2</sup> from R to infinity: W = GMm/R.' },
      { m: 'Writing √(GM/R) for the escape speed.', fix: 'That is the orbital speed near the surface. Escape speed is √(2GM/R), √2 times larger.' },
      { m: 'Using W = PΔV for an isothermal expansion.', fix: 'The pressure changes: W = ∫P dV = nRT ln(V<sub>2</sub>/V<sub>1</sub>).' },
      { m: 'Saying no heat is absorbed in an isothermal change.', fix: 'Q = 0 is adiabatic. Isothermal, ideal gas: ΔU = 0, so Q = W.' },
      { m: 'Turning the ratios upside down in a unit conversion.', fix: 'In n<sub>2</sub> = n<sub>1</sub>[M<sub>1</sub>/M<sub>2</sub>]<sup>a</sup>..., system 1 is the one you start from: SI to CGS means 1 kg/1 g.' },
      { m: 'Thinking a pendulum with a longer period makes a clock go fast.', fix: 'Longer period, fewer ticks in an hour: the clock is slow and loses time.' }
    ],
    careless: [
      { m: 'Not squaring sinθ in H = u<sup>2</sup>sin<sup>2</sup>θ/2g.', fix: 'Write sin<sup>2</sup>30° = (½)<sup>2</sup> = ¼ as its own step.' },
      { m: 'Taking sin 60° as ½ or cos 60° as √3/2.', fix: 'Learn the table both ways: sin 30° = cos 60° = ½, sin 60° = cos 30° = √3/2.' },
      { m: 'Taking the square root of the number but not of the power of ten.', fix: 'Halve the power: √(10<sup>8</sup>) = 10<sup>4</sup>. Make the power even first if it is odd.' },
      { m: 'Adding powers of ten wrongly: 10<sup>−11</sup> × 10<sup>−3</sup> × 10<sup>6</sup>.', fix: 'Add the exponents in one line, −11 − 3 + 6 = −8, before writing the answer.' },
      { m: 'Using log<sub>10</sub> 2 = 0.301 when the formula needs ln 2 = 0.693.', fix: '∫dV/V = ln V, so the work has ln. If you use log<sub>10</sub>, multiply by 2.303; if the paper gives ln 2, use that.' },
      { m: 'Putting R = 6400 (km) into √(2gR).', fix: 'Convert to metres on the data line: R = 6.4 × 10<sup>6</sup> m.' },
      { m: 'No unit on the final answer.', fix: 'Box every final answer with its unit before you move on.' }
    ],
    info: {
      title: 'How a full-mark Class 11 physics answer is built',
      anatomy: [
        'Read: underline the command word and every part asked.',
        'Draw: a free-body diagram, a path or a P-V graph where it helps.',
        'Given: the data in SI units, with the constants the paper gives.',
        'Law: name it and write it before using it.',
        'Steps: one per line, units carried through.',
        'Answer: boxed, with unit, and the question answered in words.'
      ],
      time: [['Section A · 16 × 1 mark', '20 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 7 × 3 marks', '50 min'], ['Section D · 2 case-based × 4', '20 min'], ['Section E · 3 × 5 marks', '55 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, or one line'], ['2 marks', 'a short numerical or two reasons, 4 to 5 lines'], ['3 marks', 'a diagram and 6 to 8 lines of steps'], ['5 marks', 'part by part, about a page with a diagram or graph']],
      verbs: [['State', 'the law in exact words, and its equation'], ['Define', 'what the quantity is, with words like “minimum”'], ['Derive', 'every step from the starting law to the result'], ['Using dimensions', 'the dimensional formula, then the working'], ['Calculate / Find', 'formula, substitution, answer with unit'], ['Draw the free-body diagram', 'one body, every force named'], ['Explain', 'the cause, with the formula that shows it'], ['Show that', 'the line where it becomes true, in words']],
      slips: ['sin<sup>2</sup>θ written as sinθ', 'sin 60° and cos 60° swapped', 'Powers of ten under a root or added wrongly', 'log<sub>10</sub> used for ln', 'km or mm<sup>2</sup> left unconverted', 'No unit on the final answer'],
      motto: 'Diagram, law, steps, unit. Every time.'
    }
  };
})();
