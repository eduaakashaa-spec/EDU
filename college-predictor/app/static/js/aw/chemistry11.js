/* Answer writing: CBSE Class 11 Chemistry (Chemistry Studio, Class 11). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Class 11 has no board exam: the school sets the year-end paper from CBSE's Class XI curriculum. The curriculum gives the marks, time and
   skill split but no sections, so the section rows are the Class 12 board pattern (CBSE Sample Question Paper 2026-27), as the source says.
   Questions are written in CBSE style by EduAakashaA; they are not copied from any past paper, and the marking schemes are illustrative. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }
  function lv(x1, x2, y) { return '<path d="M' + x1 + ' ' + y + ' H' + x2 + '" stroke="' + INK + '" stroke-width="2"/>'; }
  var sb = function (s) { return '<tspan font-size="9" dy="3">' + s + '</tspan>'; };
  function one(y, e) { return lv(100, 126, y) + (e ? tx(e === '↑' ? 109 : 104, y - 4, e, 13) : ''); }
  function two(y, e) { return lv(70, 96, y) + lv(130, 156, y) + tx(e === '↑' ? 79 : 74, y - 4, e, 13) + tx(e === '↑' ? 139 : 134, y - 4, e, 13); }
  // valence MOs of O2, lowest first: σ2s 176, σ*2s 150, σ2pz 122, π2p 96, π*2p 62, σ*2pz 30 (σ1s and σ*1s are full and not drawn)
  var mo = '<svg viewBox="0 0 300 202" role="img" aria-label="Molecular orbital energy diagram for the valence electrons of O2, lowest energy first: σ2s holds 2 electrons, σ*2s 2, σ2pz 2, π2px and π2py 2 each, π*2px and π*2py 1 each with parallel spins, and σ*2pz is empty. σ1s and σ*1s are full and not drawn.">' +
    '<path d="M22 186 V16 M17 24 L22 16 L27 24" fill="none" stroke="' + INK + '" stroke-width="1.5"/>' + tx(28, 22, 'E', 11) +
    one(176, '↑↓') + tx(170, 180, 'σ2s') +
    one(150, '↑↓') + tx(170, 154, 'σ*2s') +
    one(122, '↑↓') + tx(170, 126, 'σ2p' + sb('z')) +
    two(96, '↑↓') + tx(170, 100, 'π2p' + sb('x') + '<tspan dy="-3">, π2p</tspan>' + sb('y')) +
    two(62, '↑') + tx(170, 66, 'π*2p' + sb('x') + '<tspan dy="-3">, π*2p</tspan>' + sb('y')) +
    one(30) + tx(170, 34, 'σ*2p' + sb('z')) +
    tx(30, 199, 'σ1s, σ*1s full, not drawn; 2 unpaired', 10) + '</svg>';
  var B = 'Section B', C = 'Section C';

  window.AW = {
    studio: 'chemistry11',
    pattern: {
      paper: 'School year-end chemistry theory paper', total: 70, time: '3 hours',
      extra: 'Class 11 has no board exam: your school sets this paper from CBSE’s Class XI curriculum. The other 30 marks are the practical exam: volumetric analysis 8, salt analysis 8, a content-based experiment 6, project work 4, and class record and viva 4',
      rows: [
        ['A', '1 to 16', '12 multiple-choice and 4 assertion-reason questions', 1, 16],
        ['B', '17 to 21', 'Very short answers', 2, 10],
        ['C', '22 to 28', 'Short answers', 3, 21],
        ['D', '29 and 30', 'Case-based questions', 4, 8],
        ['E', '31 to 33', 'Long answers', 5, 15]
      ],
      choice: 'The curriculum gives the Class XI total and time, and its question paper design, common to Classes XI and XII, gives the split by skill, says there is no overall choice and that 33% internal choice is given in all sections, but sets out no sections or question types. The rows above are therefore the Class 12 board pattern of the CBSE 2026-27 sample paper (33 questions, all compulsory; log tables and calculators not allowed), which a school may follow for its Class 11 paper. Your school’s blueprint decides: its sections and number of questions may differ.',
      source: 'CBSE curriculum “Chemistry, Subject Code 043, Classes XI-XII (2026-27)” for the Class XI course structure (70 marks, 3 hours, unit marks), its question paper design and the practical marks; and, for the section rows only, the general instructions and Section A of the CBSE Sample Question Paper “Chemistry (Code 043), Class XII (2026-27)”. Both on cbseacademic.nic.in, read on 13 December 2026.',
      marking: [
        'The curriculum splits the 70 marks by skill, not by chapter: 28 marks (40%) for remembering and understanding, 21 (30%) for applying and 21 (30%) for analysing, evaluating and creating. So 42 marks ask you to use an idea, not only to recall it.',
        'It gives no chapter-wise weightage for the paper but asks that every chapter be covered. The course structure gives each unit its marks, from 11 for the basic principles of organic chemistry and 10 for hydrocarbons down to 4 for redox reactions. The six questions on this page cover seven of the nine units; Structure of Atom and Redox Reactions are not among them.',
        'General advice, in the style of CBSE marking schemes: a numerical is marked in steps (equation or formula, substitution, answer with sign and unit), so the method keeps its marks after an arithmetic slip, and a bare answer earns little.',
        'General advice: a “give reason” part is marked on the cause (the electronic configuration, size, repulsion, the stability of an intermediate), not on restating the fact the question gave you.',
        'General advice: in organic questions, treat the product, its IUPAC name and the reagent over the arrow as separate value points, and write all three.',
        'With internal choice in a third of each section, answer only one option of each choice.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 3 · Classification of Elements and Periodicity in Properties', sec: B, marks: 2, kind: 'Give reasons',
        q: 'Give reasons: (a) The first ionisation enthalpy of nitrogen (Z = 7) is higher than that of oxygen (Z = 8). (b) The electron gain enthalpy of fluorine is less negative than that of chlorine.',
        scheme: [
          ['(a) Configurations: N 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>, O 1s<sup>2</sup>2s<sup>2</sup>2p<sup>4</sup>', 0.5],
          ['(a) In N each 2p orbital holds one electron (half-filled, extra stable); in O two 2p electrons share an orbital, and their repulsion makes the fourth 2p electron easier to remove', 0.5],
          ['(b) F is very small, so the added electron enters the compact 2p subshell', 0.5],
          ['(b) It is strongly repelled by the electrons already there, so less energy is released than for Cl, whose added electron enters the larger 3p subshell', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'Both reasons are wrong. Size decreases across a period, so oxygen is the smaller atom, and in (b) electronegativity (the pull on shared electrons in a bond) was used in place of electron gain enthalpy (the energy released when an isolated atom gains an electron). No configuration was written, and that is where both answers lie.', lines: [
            { t: 'Q.17 (a) N is smaller than O, so its electrons are', k: 'no', n: 'O is smaller; use the 2p filling' },
            'held more tightly.',
            { t: '(b) F is more electronegative than Cl, so it gains', k: 'no', n: 'not electron gain enthalpy' },
            'an electron less easily.'
          ] },
          medium: { score: 1, why: 'Part (a) is complete. In (b) the reason is false, as fluorine is the most electronegative element, and it mixes up electronegativity and electron gain enthalpy, as Poor did. The answer lies in size: an electron added to the small 2p subshell of F is repelled more.', lines: [
            { t: 'Ans 17 (a) N: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>, O: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>4</sup>', m: 0.5, k: 'ok' },
            { t: 'N has a half-filled 2p subshell, which is extra stable,', m: 0.5, k: 'ok' },
            'so more energy is needed to remove an electron from N.',
            { t: '(b) Cl is more electronegative than F,', k: 'no', n: 'F is the most electronegative' },
            { t: 'so Cl gains an electron more easily.', k: 'no', n: 'the cause is size: 2p against 3p' }
          ] },
          good: { score: 1.5, why: 'Part (a) is complete, and (b) names the right cause, the small size of F, but jumps to the result without the step that links them: strong repulsion between the added electron and the electrons already in the compact 2p subshell.', lines: [
            { t: 'Ans 17 (a) N: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>, O: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>4</sup>', m: 0.5, k: 'ok' },
            { t: 'In O two 2p electrons are paired and repel, so the', m: 0.5, k: 'ok' },
            'fourth 2p electron of O is easier to remove.',
            { t: '(b) F is much smaller than Cl; the electron goes to 2p,', m: 0.5, k: 'ok' },
            { t: 'so F releases less energy.', k: 'no', n: 'why? repulsion in the small 2p' }
          ] },
          excellent: { score: 2, why: 'The configurations the question’s atomic numbers invite, the orbital filling that shows the difference, then size and repulsion for fluorine, each ending in the comparison asked.', lines: [
            { t: 'Ans 17 (a) N (Z = 7): 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>; O (Z = 8): 1s<sup>2</sup>2s<sup>2</sup>2p<sup>4</sup>', m: 0.5, k: 'ok' },
            'N: 2p ↑ ↑ ↑ half-filled, extra stable',
            'O: 2p ↑↓ ↑ ↑ two electrons share an orbital and repel,',
            { t: 'so O loses its fourth 2p electron more easily: IE N &gt; O', m: 0.5, k: 'ok' },
            { t: '(b) F is very small: the added e<sup>−</sup> enters the compact 2p', m: 0.5, k: 'ok' },
            'and is strongly repelled by the 2p electrons there,',
            { t: 'so less energy is released than for Cl (larger 3p).', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Ionisation enthalpy normally rises across a period, so nitrogen above oxygen is an exception, and exceptions are explained by configuration: three unpaired 2p electrons in N against a paired 2p orbital in O. For fluorine the cause is size: its 2p subshell is so compact that an added electron is strongly repelled. Poor reached for size in (a) and electronegativity in (b), the two most common wrong turns.',
          question: '“Give reasons” is marked on the cause, and the question gives the atomic numbers so you can write the configurations. Excellent used them; Poor ignored them, and Good named the cause in (b) without linking it to the result.'
        }
      },
      {
        ch: 'Chapter 6 · Equilibrium', sec: B, marks: 2, kind: 'Predict with reason',
        q: 'For the reaction N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g), Δ<sub>r</sub>H° = −92.4 kJ mol<sup>−1</sup>, predict, with a reason, the effect on the amount of NH<sub>3</sub> at equilibrium of (a) increasing the pressure, (b) increasing the temperature.',
        scheme: [
          ['(a) The equilibrium shifts forward: more NH<sub>3</sub>', 0.5],
          ['(a) Reason: the forward reaction lowers the number of moles of gas (4 → 2), which reduces the pressure (Le Chatelier’s principle)', 0.5],
          ['(b) The equilibrium shifts backward: less NH<sub>3</sub>', 0.5],
          ['(b) Reason: the forward reaction is exothermic, so the added heat is absorbed by the endothermic backward reaction (K<sub>c</sub> decreases)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Half a mark for the right direction in (a), with no reason. In (b) temperature is the one change that alters the equilibrium constant itself, so the amount of NH<sub>3</sub> cannot stay the same.', lines: [
            { t: 'Q.19 (a) The amount of NH<sub>3</sub> increases.', m: 0.5, k: 'ok', n: 'reason?' },
            { t: '(b) Temperature does not change an equilibrium,', k: 'no', n: 'it changes K itself' },
            { t: 'so the amount of NH<sub>3</sub> stays the same.', k: 'no' }
          ] },
          medium: { score: 1, why: 'Part (a) is complete. In (b) a faster rate was taken for a larger yield: heat speeds up both the forward and the backward reactions, and the sign of ΔH decides which way the equilibrium moves.', lines: [
            { t: 'Ans 19 (a) Forward shift, so more NH<sub>3</sub>,', m: 0.5, k: 'ok' },
            { t: 'as the moles of gas fall from 4 to 2.', m: 0.5, k: 'ok' },
            { t: '(b) A higher temperature makes the reaction faster,', k: 'no', n: 'rate is not the position' },
            { t: 'so more NH<sub>3</sub> is formed.', k: 'no', n: 'exothermic: less NH₃' }
          ] },
          good: { score: 1.5, why: 'The reasoning in both parts is right, but the last line says the opposite of what it follows from: a backward shift means less NH<sub>3</sub>. One word cost the result’s half mark.', lines: [
            { t: 'Ans 19 (a) Pressure ↑: shift to fewer gas moles (4 → 2),', m: 0.5, k: 'ok' },
            { t: 'so forward: more NH<sub>3</sub>.', m: 0.5, k: 'ok' },
            '(b) ΔH &lt; 0, the forward reaction is exothermic; heat',
            { t: 'favours the endothermic backward reaction,', m: 0.5, k: 'ok' },
            { t: 'so more NH<sub>3</sub> is formed.', k: 'care', n: 'backward shift: less NH₃' }
          ] },
          excellent: { score: 2, why: 'The two facts that decide everything (gas moles and the sign of ΔH) on the first line, then each part as cause, direction and the effect on NH<sub>3</sub>.', lines: [
            'Ans 19 4 mol gas → 2 mol gas; ΔH &lt; 0 (forward exothermic)',
            { t: '(a) Pressure ↑: the system shifts to fewer gas moles,', m: 0.5, k: 'ok' },
            { t: 'that is forward, so more NH<sub>3</sub>.', m: 0.5, k: 'ok' },
            { t: '(b) Temperature ↑: heat is absorbed by the endothermic', m: 0.5, k: 'ok' },
            'backward reaction (K<sub>c</sub> decreases),',
            { t: 'so the equilibrium shifts backward: less NH<sub>3</sub>.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Le Chatelier’s principle says which way the equilibrium moves; the reason is what that direction does to the change: fewer moles of gas to undo a rise in pressure, the endothermic direction to absorb added heat. Medium confused how fast equilibrium is reached with where it lies, and Poor forgot that temperature, unlike pressure, changes K<sub>c</sub>.',
          question: 'The question gives ΔH and an equation with gas moles on both sides because both are needed. “With a reason” makes the reason half of each part, as Poor’s single half mark shows.'
        }
      },
      {
        ch: 'Chapter 1 · Some Basic Concepts of Chemistry', sec: C, marks: 3, kind: 'Numerical',
        q: 'An organic compound contains 54.55% carbon and 9.09% hydrogen by mass, the rest being oxygen. Its molar mass is 88 g mol<sup>−1</sup>. Determine its empirical formula and molecular formula. (Atomic masses: C = 12, H = 1, O = 16)',
        scheme: [
          ['Oxygen by difference: 100 − (54.55 + 9.09) = 36.36%', 0.5],
          ['Moles in 100 g: C = 54.55/12 = 4.55, H = 9.09/1 = 9.09, O = 36.36/16 = 2.27', 0.5],
          ['Simplest ratio (divide by 2.27): C : H : O = 2 : 4 : 1, so the empirical formula is C<sub>2</sub>H<sub>4</sub>O', 1],
          ['Empirical formula mass = 44 g mol<sup>−1</sup>; n = 88/44 = 2', 0.5],
          ['Molecular formula = (C<sub>2</sub>H<sub>4</sub>O)<sub>2</sub> = C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Divided by the atomic numbers (6 and 8) instead of the atomic masses, so every later step is wrong. 88/42 is not a whole number, which should have shown that something had gone wrong. Half a mark for the oxygen by difference.', lines: [
            { t: 'Q.22 O = 100 − 63.64 = 36.36%', m: 0.5, k: 'ok' },
            { t: 'C = 54.55/6 = 9.09, H = 9.09/1 = 9.09, O = 36.36/8 = 4.55', k: 'no', n: 'atomic masses, not atomic numbers' },
            { t: 'C : H : O = 2 : 2 : 1, so C<sub>2</sub>H<sub>2</sub>O', k: 'no' },
            { t: 'n = 88/42 ≈ 2, molecular formula C<sub>4</sub>H<sub>4</sub>O<sub>2</sub>', k: 'no', n: 'n must be a whole number' }
          ] },
          medium: { score: 1.5, why: 'Found the moles correctly, but divided by 4.55 rather than the smallest value, 2.27, which left O = 0.5, then rounded 0.5 up to 1 instead of doubling the whole ratio to 2 : 4 : 1. Half a mark for the ratio, which is right but not yet whole. A molecular formula of mass 90 for a compound of molar mass 88 should have rung a bell.', lines: [
            { t: 'Ans 22 O = 100 − 54.55 − 9.09 = 36.36%', m: 0.5, k: 'ok' },
            { t: 'C 54.55/12 = 4.55, H 9.09/1 = 9.09, O 36.36/16 = 2.27', m: 0.5, k: 'ok' },
            { t: '÷ 4.55: C = 1, H = 2, O = 0.5', m: 0.5, k: 'half', n: 'right ratio; now ×2, do not round' },
            { t: 'O = 0.5 ≈ 1, empirical formula CH<sub>2</sub>O', k: 'no', n: '1 : 2 : 0.5 = 2 : 4 : 1' },
            { t: 'EF mass 30, n = 88/30 ≈ 3: C<sub>3</sub>H<sub>6</sub>O<sub>3</sub>', k: 'no', n: 'its mass is 90, not 88' }
          ] },
          good: { score: 2.5, why: 'Every step is right until the last line, where only carbon and hydrogen were doubled. C<sub>4</sub>H<sub>8</sub>O has a mass of 72, not 88; working out the mass of the final formula would have caught it.', lines: [
            { t: 'Ans 22 O = 100 − (54.55 + 9.09) = 36.36%', m: 0.5, k: 'ok' },
            { t: 'C 54.55/12 = 4.55, H 9.09/1 = 9.09, O 36.36/16 = 2.27', m: 0.5, k: 'ok' },
            { t: '÷ 2.27: C = 2, H = 4, O = 1; EF = C<sub>2</sub>H<sub>4</sub>O', m: 1, k: 'ok' },
            { t: 'EF mass = 24 + 4 + 16 = 44; n = 88/44 = 2', m: 0.5, k: 'ok' },
            { t: 'Molecular formula = C<sub>4</sub>H<sub>8</sub>O', k: 'care', n: '× 2 for every atom: C₄H₈O₂' }
          ] },
          excellent: { score: 3, why: 'Oxygen found first, a table from percentage to moles to whole-number ratio, both formulae stated, and the molecular formula checked against the molar mass given.', lines: [
            { t: 'Ans 22 O = 100 − (54.55 + 9.09) = 36.36%', m: 0.5, k: 'ok' },
            'Element | % | ÷ atomic mass | ÷ 2.27',
            'C | 54.55 | 54.55/12 = 4.55 | 2',
            'H | 9.09 | 9.09/1 = 9.09 | 4',
            { t: 'O | 36.36 | 36.36/16 = 2.27 | 1', m: 0.5, k: 'ok' },
            { t: 'Empirical formula: C<sub>2</sub>H<sub>4</sub>O', m: 1, k: 'ok' },
            { t: 'EF mass = 2(12) + 4(1) + 16 = 44; n = 88/44 = 2', m: 0.5, k: 'ok' },
            { box: 'Molecular formula = (C<sub>2</sub>H<sub>4</sub>O)<sub>2</sub> = C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>', m: 0.5, k: 'ok' },
            'Check: 4(12) + 8(1) + 2(16) = 88 ✓'
          ] }
        },
        gap: {
          concept: 'An empirical formula is a ratio of atoms, so the mass percentages must first become moles, using atomic masses, and the ratio must end in whole numbers. Poor used atomic numbers; Medium rounded 0.5 up to 1 instead of doubling the whole ratio.',
          question: 'The question asks for two formulae and gives the molar mass for the second, so the last step multiplies every subscript by n. Good doubled only two of them; a mass check against 88 finds that in seconds.'
        }
      },
      {
        ch: 'Chapter 4 · Chemical Bonding and Molecular Structure', sec: C, marks: 3, kind: 'MO theory',
        q: 'Write the molecular orbital electronic configuration of O<sub>2</sub> (atomic number of O = 8). Use it to find the bond orders of O<sub>2</sub>, O<sub>2</sub><sup>+</sup> and O<sub>2</sub><sup>−</sup>, arrange the three in increasing order of bond length, and state whether O<sub>2</sub> is paramagnetic or diamagnetic.',
        scheme: [
          ['O<sub>2</sub> (16 electrons): σ1s<sup>2</sup> σ*1s<sup>2</sup> σ2s<sup>2</sup> σ*2s<sup>2</sup> σ2p<sub>z</sub><sup>2</sup> (π2p<sub>x</sub><sup>2</sup> = π2p<sub>y</sub><sup>2</sup>) (π*2p<sub>x</sub><sup>1</sup> = π*2p<sub>y</sub><sup>1</sup>)', 1],
          ['Bond order of O<sub>2</sub> = (N<sub>b</sub> − N<sub>a</sub>)/2 = (10 − 6)/2 = 2', 0.5],
          ['O<sub>2</sub><sup>+</sup> (15 electrons): (10 − 5)/2 = 2.5; O<sub>2</sub><sup>−</sup> (17 electrons): (10 − 7)/2 = 1.5', 0.5],
          ['Bond length: O<sub>2</sub><sup>+</sup> &lt; O<sub>2</sub> &lt; O<sub>2</sub><sup>−</sup>, as a higher bond order means a shorter bond', 0.5],
          ['O<sub>2</sub> is paramagnetic: two unpaired electrons in π*2p<sub>x</sub> and π*2p<sub>y</sub>', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'Answered from the Lewis structure, which the question did not ask for and which cannot show the two unpaired electrons of O<sub>2</sub>. Without the MO configuration none of the bond orders can be found, so even the right bond order of 2 earns nothing here.', lines: [
            { t: 'Q.24 O<sub>2</sub> is O=O, so its bond order is 2.', k: 'no', n: 'the MO configuration was asked' },
            { t: 'O<sub>2</sub><sup>+</sup> has one bond less: 1; O<sub>2</sub><sup>−</sup> one more: 3', k: 'no', n: 'count bonding and antibonding e⁻' },
            { t: 'O<sub>2</sub> is diamagnetic, as all its electrons are paired.', k: 'no', n: 'MO: 2 unpaired e⁻ in π*' }
          ] },
          medium: { score: 1.5, why: 'Put both π* electrons into one orbital, against Hund’s rule, and so called O<sub>2</sub> diamagnetic: the very property MO theory is known for explaining. The bond orders are right, but a higher bond order means a shorter bond, not a longer one.', lines: [
            'Ans 24 O<sub>2</sub>: 16 electrons',
            { t: 'σ1s<sup>2</sup> σ*1s<sup>2</sup> σ2s<sup>2</sup> σ*2s<sup>2</sup> σ2p<sub>z</sub><sup>2</sup> π2p<sub>x</sub><sup>2</sup> π2p<sub>y</sub><sup>2</sup> π*2p<sub>x</sub><sup>2</sup>', m: 0.5, k: 'half', n: 'Hund: π*2px¹ π*2py¹' },
            { t: 'B.O. = (N<sub>b</sub> − N<sub>a</sub>)/2 = (10 − 6)/2 = 2', m: 0.5, k: 'ok' },
            { t: 'O<sub>2</sub><sup>+</sup> = (10 − 5)/2 = 2.5; O<sub>2</sub><sup>−</sup> = (10 − 7)/2 = 1.5', m: 0.5, k: 'ok' },
            { t: 'More bonds, longer bond: O<sub>2</sub><sup>−</sup> &lt; O<sub>2</sub> &lt; O<sub>2</sub><sup>+</sup>', k: 'no', n: 'higher B.O., shorter bond' },
            { t: 'All electrons are paired, so O<sub>2</sub> is diamagnetic.', k: 'no', n: 'π* electrons are unpaired' }
          ] },
          good: { score: 2.5, why: 'Everything that follows from the configuration is right, but the configuration uses the order for B<sub>2</sub>, C<sub>2</sub> and N<sub>2</sub>, with π2p below σ2p<sub>z</sub>. For O<sub>2</sub> and F<sub>2</sub>, σ2p<sub>z</sub> comes first, so half the mark for the configuration is lost.', lines: [
            'Ans 24 O<sub>2</sub>: 8 + 8 = 16 electrons',
            { t: 'σ1s<sup>2</sup> σ*1s<sup>2</sup> σ2s<sup>2</sup> σ*2s<sup>2</sup> (π2p<sub>x</sub><sup>2</sup> = π2p<sub>y</sub><sup>2</sup>) σ2p<sub>z</sub><sup>2</sup>', m: 0.5, k: 'half', n: 'for O₂, σ2pz is below π2p' },
            '(π*2p<sub>x</sub><sup>1</sup> = π*2p<sub>y</sub><sup>1</sup>)',
            { t: 'B.O. (O<sub>2</sub>) = (10 − 6)/2 = 2', m: 0.5, k: 'ok' },
            { t: 'O<sub>2</sub><sup>+</sup> (15 e<sup>−</sup>): (10 − 5)/2 = 2.5; O<sub>2</sub><sup>−</sup> (17 e<sup>−</sup>): (10 − 7)/2 = 1.5', m: 0.5, k: 'ok' },
            { t: 'Higher B.O., shorter bond: O<sub>2</sub><sup>+</sup> &lt; O<sub>2</sub> &lt; O<sub>2</sub><sup>−</sup>', m: 0.5, k: 'ok' },
            { t: 'Two unpaired e<sup>−</sup> in π*2p: paramagnetic', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Electrons counted, the configuration in the right order, a small energy diagram that makes the two unpaired electrons visible, then one line for each thing asked, with the reason for the bond-length order.', lines: [
            'Ans 24 O<sub>2</sub>: 8 + 8 = 16 electrons',
            'σ1s<sup>2</sup> σ*1s<sup>2</sup> σ2s<sup>2</sup> σ*2s<sup>2</sup> σ2p<sub>z</sub><sup>2</sup> (π2p<sub>x</sub><sup>2</sup> = π2p<sub>y</sub><sup>2</sup>)',
            { t: '(π*2p<sub>x</sub><sup>1</sup> = π*2p<sub>y</sub><sup>1</sup>)', m: 1, k: 'ok' },
            { fig: mo },
            { t: 'N<sub>b</sub> = 10, N<sub>a</sub> = 6: B.O. (O<sub>2</sub>) = (10 − 6)/2 = 2', m: 0.5, k: 'ok' },
            'O<sub>2</sub><sup>+</sup> (15 e<sup>−</sup>, one π* e<sup>−</sup> removed): (10 − 5)/2 = 2.5',
            { t: 'O<sub>2</sub><sup>−</sup> (17 e<sup>−</sup>, one π* e<sup>−</sup> added): (10 − 7)/2 = 1.5', m: 0.5, k: 'ok' },
            { t: 'B.O. ↑, bond length ↓: O<sub>2</sub><sup>+</sup> &lt; O<sub>2</sub> &lt; O<sub>2</sub><sup>−</sup>', m: 0.5, k: 'ok' },
            { box: 'O<sub>2</sub>: 2 unpaired e<sup>−</sup> in π*2p, so paramagnetic', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Bond order and magnetism come from the same MO configuration: count the bonding and antibonding electrons, and fill the two π*2p orbitals singly before pairing (Hund’s rule). The Lewis structure O=O gives the bond order 2 but shows every electron paired, which is why Poor called O<sub>2</sub> diamagnetic; Medium paired the π* electrons and reached the same wrong answer.',
          question: 'One sentence asks for four things: the configuration, three bond orders, an order of bond length and the magnetic nature. Excellent wrote a line for each. “Increasing order of bond length” wants the shortest bond first.'
        }
      },
      {
        ch: 'Chapter 5 · Chemical Thermodynamics', sec: C, marks: 3, kind: 'Numerical (Hess’s law)',
        q: 'Calculate the standard enthalpy of formation of ethane, C<sub>2</sub>H<sub>6</sub>(g), from the following data: Δ<sub>c</sub>H°(C<sub>2</sub>H<sub>6</sub>, g) = −1560.0 kJ mol<sup>−1</sup>, Δ<sub>f</sub>H°(CO<sub>2</sub>, g) = −393.5 kJ mol<sup>−1</sup>, Δ<sub>f</sub>H°(H<sub>2</sub>O, l) = −285.8 kJ mol<sup>−1</sup>.',
        scheme: [
          ['Combustion equation: C<sub>2</sub>H<sub>6</sub>(g) + 7/2 O<sub>2</sub>(g) → 2CO<sub>2</sub>(g) + 3H<sub>2</sub>O(l)', 0.5],
          ['Δ<sub>r</sub>H° = ΣΔ<sub>f</sub>H°(products) − ΣΔ<sub>f</sub>H°(reactants), with Δ<sub>f</sub>H°(O<sub>2</sub>) = 0', 0.5],
          ['Substitution: −1560.0 = [2(−393.5) + 3(−285.8)] − Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>)', 1],
          ['2(−393.5) + 3(−285.8) = −787.0 − 857.4 = −1644.4 kJ mol<sup>−1</sup>', 0.5],
          ['Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>) = −1644.4 + 1560.0 = −84.4 kJ mol<sup>−1</sup>, with sign and unit (adding the thermochemical equations by Hess’s law earns the same marks)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote the right relation but no equation, so the coefficients 2 and 3 never appeared, and Δ<sub>c</sub>H was treated as if it were the enthalpy of formation of a reactant. Half a mark for the relation.', lines: [
            { t: 'Q.26 ΔH = ΣΔ<sub>f</sub>H(products) − ΣΔ<sub>f</sub>H(reactants)', m: 0.5, k: 'ok' },
            { t: 'Δ<sub>f</sub>H(C<sub>2</sub>H<sub>6</sub>) = −393.5 − 285.8 − (−1560.0)', k: 'no', n: 'no equation: where are 2 and 3?' },
            { t: '= +880.7 kJ', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'Knew the relation, used the coefficients and summed the products correctly, but rearranged for Δ<sub>f</sub>H(C<sub>2</sub>H<sub>6</sub>) the wrong way round: it is ΣΔ<sub>f</sub>H(P) − Δ<sub>c</sub>H, not Δ<sub>c</sub>H − ΣΔ<sub>f</sub>H(P). Values put into a wrong relation earn no substitution mark, and the answer has the wrong sign. Putting +84.4 back into the relation gives −1644.4 − 84.4 = −1728.8, not −1560.0, which would have shown the slip.', lines: [
            { t: 'Ans 26 C<sub>2</sub>H<sub>6</sub> + 7/2 O<sub>2</sub> → 2CO<sub>2</sub> + 3H<sub>2</sub>O', m: 0.5, k: 'ok' },
            { t: 'Δ<sub>c</sub>H = ΣΔ<sub>f</sub>H(P) − ΣΔ<sub>f</sub>H(R)', m: 0.5, k: 'ok' },
            { t: 'ΣΔ<sub>f</sub>H(P) = 2(−393.5) + 3(−285.8) = −1644.4', m: 0.5, k: 'ok' },
            { t: 'so Δ<sub>f</sub>H(C<sub>2</sub>H<sub>6</sub>) = Δ<sub>c</sub>H − ΣΔ<sub>f</sub>H(P)', k: 'no', n: 'it is ΣΔfH(P) − ΔcH' },
            { t: '= −1560.0 − (−1644.4)', k: 'no', n: 'wrong relation: no substitution mark' },
            { t: '= +84.4 kJ mol<sup>−1</sup>', k: 'no', n: 'sign wrong: check it in the relation' }
          ] },
          good: { score: 2.5, why: 'The method is complete and every step is right except the last addition: −1644.4 + 1560.0 is −84.4. The sign is the whole point of an enthalpy, so the answer’s half mark goes with it.', lines: [
            { t: 'Ans 26 C<sub>2</sub>H<sub>6</sub>(g) + 7/2 O<sub>2</sub>(g) → 2CO<sub>2</sub>(g) + 3H<sub>2</sub>O(l)', m: 0.5, k: 'ok' },
            { t: 'Δ<sub>r</sub>H° = ΣΔ<sub>f</sub>H°(P) − ΣΔ<sub>f</sub>H°(R); Δ<sub>f</sub>H°(O<sub>2</sub>) = 0', m: 0.5, k: 'ok' },
            { t: '−1560.0 = [2(−393.5) + 3(−285.8)] − Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>)', m: 1, k: 'ok' },
            { t: '−1560.0 = −1644.4 − Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>)', m: 0.5, k: 'ok' },
            { t: 'Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>) = −1644.4 + 1560.0 = 84.4 kJ mol<sup>−1</sup>', k: 'care', n: '−1644.4 + 1560.0 = −84.4' }
          ] },
          excellent: { score: 3, why: 'The balanced equation first, so the coefficients are in view; the relation with O<sub>2</sub> set to zero; the substitution and the sum on separate lines; the answer boxed with sign and unit, then checked in the relation.', lines: [
            'Ans 26 Combustion: Δ<sub>c</sub>H° = −1560.0 kJ mol<sup>−1</sup>',
            { t: 'C<sub>2</sub>H<sub>6</sub>(g) + 7/2 O<sub>2</sub>(g) → 2CO<sub>2</sub>(g) + 3H<sub>2</sub>O(l)', m: 0.5, k: 'ok' },
            'Δ<sub>c</sub>H° = ΣΔ<sub>f</sub>H°(products) − ΣΔ<sub>f</sub>H°(reactants)',
            { t: '(Δ<sub>f</sub>H° of an element in its standard state, O<sub>2</sub>(g), is 0)', m: 0.5, k: 'ok' },
            { t: '−1560.0 = [2(−393.5) + 3(−285.8)] − [Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>) + 0]', m: 1, k: 'ok' },
            { t: '−1560.0 = −787.0 − 857.4 − Δ<sub>f</sub>H° = −1644.4 − Δ<sub>f</sub>H°', m: 0.5, k: 'ok' },
            { box: 'Δ<sub>f</sub>H°(C<sub>2</sub>H<sub>6</sub>) = −1644.4 + 1560.0 = −84.4 kJ mol<sup>−1</sup>', m: 0.5, k: 'ok' },
            'Check: −1644.4 − (−84.4) = −1560.0 ✓'
          ] }
        },
        gap: {
          concept: 'Hess’s law works because enthalpy is a state function: the formation of ethane from its elements can be pieced together from the formation of CO<sub>2</sub> and H<sub>2</sub>O and the reverse of the combustion. Each Δ<sub>f</sub>H° is per mole, so it is multiplied by its coefficient in the balanced equation. Poor never wrote the equation, so the 2 and the 3 were lost.',
          question: 'The question gives one Δ<sub>c</sub>H and two Δ<sub>f</sub>H values; only the combustion equation shows how they fit together. Medium rearranged for the unknown the wrong way round, and Good dropped a sign that a one-line check would have restored.'
        }
      },
      {
        ch: 'Chapters 8 and 9 · Organic Chemistry: Some Basic Principles and Techniques; Hydrocarbons', sec: 'Section E', marks: 5, kind: 'Reactions and IUPAC names',
        q: '(a) Write the main product, with its IUPAC name, when propene reacts with HBr (i) in the absence of a peroxide, (ii) in the presence of benzoyl peroxide. Explain the product of (i) in terms of the stability of the carbocation formed. (b) An alkene A (C<sub>5</sub>H<sub>10</sub>) on ozonolysis gives a mixture of propanone and ethanal. Write the structure and IUPAC name of A and the chemical equation for its ozonolysis.',
        scheme: [
          ['(a)(i) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>, 2-bromopropane (Markovnikov addition)', 1],
          ['(a)(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr →<sup>(C<sub>6</sub>H<sub>5</sub>CO)<sub>2</sub>O<sub>2</sub></sup> CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br, 1-bromopropane (peroxide effect)', 1],
          ['(a) H<sup>+</sup> adds to the CH<sub>2</sub> end to give the 2° carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>, more stable than the 1° carbocation CH<sub>3</sub>CH<sub>2</sub>C<sup>+</sup>H<sub>2</sub> because two alkyl groups release electrons (+I effect, hyperconjugation); Br<sup>−</sup> then attacks it', 1],
          ['(b) A is (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>: the two C=O carbons of the products joined by a double bond', 1],
          ['(b) IUPAC name: 2-methylbut-2-ene', 0.5],
          ['(b) (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub> →<sup>(i) O<sub>3</sub> (ii) Zn/H<sub>2</sub>O</sup> (CH<sub>3</sub>)<sub>2</sub>C=O + CH<sub>3</sub>CHO', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Remembered the Markovnikov product, but missed the peroxide effect, and the “reason” only names the rule the question asked to explain. In (b) a C<sub>5</sub>H<sub>10</sub> was guessed instead of worked back from the products: pent-2-ene gives propanal, not propanone.', lines: [
            'Q.31 (a)(i) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>',
            { t: '2-bromopropane', m: 1, k: 'ok' },
            { t: '(ii) The same product; the peroxide only speeds it up.', k: 'no', n: 'peroxide effect: 1-bromopropane' },
            { t: 'Reason: Markovnikov’s rule.', k: 'no', n: 'the rule is not the reason' },
            { t: '(b) A = CH<sub>3</sub>CH=CHCH<sub>2</sub>CH<sub>3</sub>, pent-2-ene', k: 'no', n: 'gives ethanal + propanal' },
            { t: 'A + O<sub>3</sub> → propanone + ethanal', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'Part (b) is worked back correctly, but its equation shows O<sub>3</sub> alone, without the zinc and water step, and loses its half mark. In (a) the peroxide effect is missed, and the reason only restates Markovnikov’s rule: the question asked for the carbocation behind it.', lines: [
            'Ans 31 (a)(i) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>',
            { t: '2-bromopropane', m: 1, k: 'ok' },
            { t: '(ii) With peroxide: CH<sub>3</sub>CHBrCH<sub>3</sub> again', k: 'no', n: 'peroxide effect: 1-bromopropane' },
            'Reason: the negative part (Br) goes to the carbon',
            { t: 'with fewer H atoms (Markovnikov’s rule).', k: 'no', n: 'that is the rule, not why' },
            '(b) (CH<sub>3</sub>)<sub>2</sub>C=O + O=CHCH<sub>3</sub>: join the C=O carbons',
            { t: 'A = (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>', m: 1, k: 'ok' },
            { t: '2-methylbut-2-ene', m: 0.5, k: 'ok' },
            { t: 'A + O<sub>3</sub> → (CH<sub>3</sub>)<sub>2</sub>CO + CH<sub>3</sub>CHO', k: 'no', n: 'reagents: (i) O₃ (ii) Zn/H₂O' }
          ] },
          good: { score: 4, why: 'Both products in (a) and the structure in (b) are right. The carbocation is named but not explained: the question asked why it is more stable. And the chain was numbered from the wrong end: the double bond is at C2 either way, so the methyl group decides, and it must get 2.', lines: [
            'Ans 31 (a)(i) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>',
            { t: '(2-bromopropane)', m: 1, k: 'ok' },
            '(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr →<sup>peroxide</sup> CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br',
            { t: '(1-bromopropane, anti-Markovnikov: peroxide effect)', m: 1, k: 'ok' },
            'Reason: H<sup>+</sup> adds to CH<sub>2</sub> to give CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>, the more',
            { t: 'stable 2° carbocation; Br<sup>−</sup> then attacks it.', m: 0.5, k: 'half', n: 'why more stable? +I, hyperconjugation' },
            { t: '(b) A = (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>', m: 1, k: 'ok' },
            { t: '3-methylbut-2-ene', k: 'care', n: 'number to give methyl 2: 2-methylbut-2-ene' },
            { t: 'A →<sup>(i) O<sub>3</sub> (ii) Zn/H<sub>2</sub>O</sup> (CH<sub>3</sub>)<sub>2</sub>C=O + CH<sub>3</sub>CHO', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Each product with its reagent and IUPAC name, the reason built on the carbocation and why it is more stable, and in (b) the structure worked back from the products, checked against C<sub>5</sub>H<sub>10</sub>, numbered and named, with both ozonolysis reagents on the arrow.', lines: [
            'Ans 31 (a)(i) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>',
            { t: '2-bromopropane (Markovnikov addition)', m: 1, k: 'ok' },
            '(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + HBr →<sup>(C<sub>6</sub>H<sub>5</sub>CO)<sub>2</sub>O<sub>2</sub></sup> CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br',
            { t: '1-bromopropane (peroxide effect, only with HBr)', m: 1, k: 'ok' },
            'Reason for (i): H<sup>+</sup> adds first, giving CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub> (2°),',
            'not CH<sub>3</sub>CH<sub>2</sub>C<sup>+</sup>H<sub>2</sub> (1°). The 2° ion is more stable: two',
            { t: 'CH<sub>3</sub> groups release electrons (+I, hyperconjugation).', m: 1, k: 'ok' },
            '(b) Join the C=O carbons: (CH<sub>3</sub>)<sub>2</sub>C=O + O=CHCH<sub>3</sub>',
            { t: 'A = (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub> (C<sub>5</sub>H<sub>10</sub> ✓)', m: 1, k: 'ok' },
            { t: 'C1 H<sub>3</sub>C, C2 C(CH<sub>3</sub>)=, C3 CH, C4 CH<sub>3</sub>: 2-methylbut-2-ene', m: 0.5, k: 'ok' },
            { t: 'A →<sup>(i) O<sub>3</sub> (ii) Zn/H<sub>2</sub>O</sup> (CH<sub>3</sub>)<sub>2</sub>C=O + CH<sub>3</sub>CHO', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Markovnikov’s rule is a result; the reason is the intermediate. H<sup>+</sup> adds first, to the carbon that leaves the more stable carbocation, and alkyl groups stabilise a carbocation by the +I effect and hyperconjugation. With a peroxide, HBr adds through free radicals instead, and the product is reversed. Poor and Medium knew the rule but not why, and both missed the peroxide effect.',
          question: 'Part (a) asks for two products with names and one explanation; part (b) for a structure, a name and an equation. Good lost half a mark to a name numbered from the wrong end, and Medium half a mark to an equation without its reagents.'
        }
      }
    ],
    tips: [
      { t: 'Configuration before reason', d: 'For any question on ionisation enthalpy, electron gain enthalpy or magnetism, write the electronic configuration first. The reason (a half-filled subshell, a paired orbital, an unpaired electron) is read off it, and the configuration often carries its own half mark.' },
      { t: 'Percent, moles, ratio, formula', d: 'In an empirical formula numerical, find any missing percentage by difference, divide by atomic masses, divide by the smallest, and make the ratio whole by multiplying (×2 for 0.5, ×3 for 0.33). Never round 0.5 to 1.' },
      { t: 'Check the formula’s mass', d: 'Work out the mass of your molecular formula and compare it with the molar mass given. If n is not a whole number, or the mass does not match, an earlier step is wrong.' },
      { t: 'Count electrons for MO theory', d: 'Write the total for the species first (O<sub>2</sub><sup>+</sup> 15, O<sub>2</sub> 16, O<sub>2</sub><sup>−</sup> 17), fill in the right order (σ2p<sub>z</sub> before π2p for O<sub>2</sub> and F<sub>2</sub>), put single electrons in the π* pair, then count N<sub>b</sub> and N<sub>a</sub>.' },
      { t: 'Hess’s law from the equation', d: 'Write the balanced equation, multiply each Δ<sub>f</sub>H° by its coefficient, set elements to zero, and put the answer back into the relation to check its sign.' },
      { t: 'Le Chatelier: direction, then why', d: 'Say which way the equilibrium shifts, what happens to the amount asked about, and why (moles of gas, sign of ΔH). Pressure and a catalyst do not change K; temperature does.' },
      { t: 'Explain through the intermediate', d: 'Markovnikov addition, and most “why this product” questions in organic chemistry, are explained by the stability of the carbocation or radical formed, using the +I effect, resonance or hyperconjugation. Naming the rule is not a reason.' },
      { t: 'Name in three steps', d: 'Longest chain that contains the multiple bond, number it to give the multiple bond the lowest locant, then the substituents the lowest locants. Number from the other end too, to check.' },
      { t: 'Work back from ozonolysis', d: 'Write the carbonyl products with their C=O groups facing each other, replace the two O atoms with one double bond, and check the result against the molecular formula given.' },
      { t: 'Keep 15 minutes to check', d: 'Check signs and units of every enthalpy, subscripts in every formula, the direction of every &lt; and &gt;, and that the last line answers the exact thing asked.' }
    ],
    common: [
      { m: 'Dividing mass percentages by atomic numbers instead of atomic masses.', fix: 'Moles = mass ÷ atomic mass: C 12, H 1, O 16, N 14.' },
      { m: 'Rounding a ratio such as 1 : 2 : 0.5 to 1 : 2 : 1.', fix: 'Multiply every term by the same whole number until all are whole: 2 : 4 : 1.' },
      { m: 'Explaining why nitrogen’s ionisation enthalpy exceeds oxygen’s by size.', fix: 'Oxygen is the smaller atom. The reason is the half-filled 2p subshell of N against the paired 2p electrons of O.' },
      { m: 'Treating electron gain enthalpy and electronegativity as the same thing.', fix: 'Electron gain enthalpy is the energy change when an isolated gaseous atom gains an electron; electronegativity is the pull on the shared electrons of a bond.' },
      { m: 'Pairing the two π* electrons of O<sub>2</sub>, or judging its magnetism from the Lewis structure.', fix: 'By Hund’s rule the π*2p<sub>x</sub> and π*2p<sub>y</sub> electrons stay unpaired, so O<sub>2</sub> is paramagnetic.' },
      { m: 'Thinking a higher bond order gives a longer bond.', fix: 'Higher bond order, stronger and shorter bond: O<sub>2</sub><sup>+</sup> &lt; O<sub>2</sub> &lt; O<sub>2</sub><sup>−</sup> in length.' },
      { m: 'Saying a higher temperature gives more product because the reaction is faster.', fix: 'Rate and position are different. For an exothermic reaction a higher temperature shifts the equilibrium backward and lowers K.' },
      { m: 'Leaving out the coefficients in Hess’s law, or treating Δ<sub>c</sub>H as a Δ<sub>f</sub>H.', fix: 'Write the balanced equation and multiply each Δ<sub>f</sub>H° by its coefficient; Δ<sub>c</sub>H is the ΔH of the whole equation.' },
      { m: 'Giving Markovnikov’s rule as its own reason, or applying the peroxide effect to HCl and HI.', fix: 'Explain with the carbocation’s stability; the peroxide effect is seen only with HBr.' }
    ],
    careless: [
      { m: 'Multiplying only some subscripts by n: C<sub>4</sub>H<sub>8</sub>O for (C<sub>2</sub>H<sub>4</sub>O)<sub>2</sub>.', fix: 'Multiply every subscript, then add up the mass of the final formula.' },
      { m: 'Dropping the minus sign of an enthalpy in the last line.', fix: 'Carry the sign on every line, and check the answer in the relation you started from.' },
      { m: 'A conclusion that contradicts its own reason (“shifts backward, so more NH<sub>3</sub>”).', fix: 'Reread the last line against the line before it.' },
      { m: 'Numbering a chain from the wrong end: 3-methylbut-2-ene.', fix: 'Number from both ends; when the multiple bond ties, the substituent decides.' },
      { m: 'An ozonolysis or reduction equation without its reagents.', fix: 'Write (i) O<sub>3</sub> (ii) Zn/H<sub>2</sub>O over the arrow, every time.' },
      { m: 'Mixing kJ and J in ΔG = ΔH − TΔS.', fix: 'ΔS is usually in J K<sup>−1</sup> mol<sup>−1</sup>: divide by 1000 before using it with ΔH in kJ.' }
    ],
    info: {
      title: 'How a full-mark Class 11 chemistry answer is built',
      anatomy: [
        'Read: underline the command word, the species named and every part asked.',
        'Start from the basis: a configuration, a balanced equation or a structure.',
        'Formula or principle: the relation, rule or law the answer rests on.',
        'Steps: one per line, signs, units and charges carried through.',
        'Answer: boxed with sign and unit, or the product with its IUPAC name.',
        'Check: mass of the formula, sign in the relation, locants from both ends.'
      ],
      time: [['Section A · 16 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 7 × 3 marks', '45 min'], ['Section D · 2 case-based × 4', '20 min'], ['Section E · 3 × 5 marks', '55 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option'], ['2 marks', 'two reasons or a short prediction, 4 to 6 lines'], ['3 marks', 'a numerical or an MO answer in 6 to 9 lines'], ['5 marks', 'part by part, about a page, every product named']],
      verbs: [['Give reason', 'the cause: configuration, size, repulsion or stability'], ['Calculate', 'equation, relation, substitution, answer with sign and unit'], ['Predict', 'the direction, the effect asked about, and why'], ['Write the configuration', 'the right order of orbitals, Hund’s rule kept'], ['Arrange', 'in the order asked, with the property that decides it'], ['Give the IUPAC name', 'longest chain, lowest locants, checked from both ends'], ['Identify', 'work back from the products and check the formula'], ['Explain', 'through the intermediate or the electrons, not the rule']],
      slips: ['Only some subscripts multiplied by n', 'A minus sign lost from ΔH', 'A conclusion that contradicts its reason', 'A chain numbered from the wrong end', 'Reagents left off the arrow'],
      motto: 'Configuration before reason, equation before Hess, carbocation before Markovnikov.'
    }
  };
})();
