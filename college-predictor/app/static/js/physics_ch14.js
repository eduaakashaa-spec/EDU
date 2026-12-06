/* Physics Studio · Chapter 14 · Semiconductor Electronics (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit IX Electronic Devices, 7 marks): energy bands in conductors, semiconductors and insulators (qualitative ideas only);
   intrinsic and extrinsic semiconductors (p and n type), p-n junction; semiconductor diode: I-V characteristics in forward and reverse bias, diode as a rectifier.
   Special purpose diodes, the Zener regulator and logic gates are not in the 2025-26 text and are labelled enrichment. Apostrophes use ’.
   Constants used: h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C, k = 1.38 × 10⁻²³ J/K. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-30) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -2 && p <= 4) s = (+x.toFixed(Math.max(0, d - p))).toString();
    else { var m = x / Math.pow(10, p); s = m.toFixed(d - 1) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  var HC = 6.63e-34 * 3e8 / 1.6e-19 * 1e9;   /* hc in eV nm = 1243.1 */
  var KB = 1.38e-23 / 1.6e-19;               /* Boltzmann constant in eV/K */
  var NI = 1.5e16;                           /* intrinsic carrier density of Si at room temperature, per m³ */
  var ENR = ' (enrichment, beyond CBSE 2025-26)';

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'bands', icon: '🎚️', name: 'Energy bands: conductors, semiconductors and insulators',
      idea: 'In one atom the electron energies are sharp levels. In a crystal the levels of billions of atoms merge into bands. The top filled band is the valence band, and above it is the conduction band, with a forbidden gap E_g between them. A solid conducts only if its electrons have empty levels to move into. Metals have a partly filled band or overlapping bands, insulators have a wide gap, and semiconductors have a narrow one. The syllabus asks for qualitative ideas only.',
      f: [['E_g = E_C − E_V', 'energy gap: the bottom of the conduction band minus the top of the valence band, usually in eV'], ['1 eV = 1.6 × 10⁻¹⁹ J', 'convert a gap from eV to joule'], ['Conductor: E_g = 0', 'bands overlap, or the conduction band is partly filled'], ['Semiconductor: E_g < 3 eV', 'Si is 1.1 eV and Ge is 0.67 eV'], ['Insulator: E_g > 3 eV', 'diamond is about 5.4 eV; the 3 eV line is a rule of thumb'], ['λ = hc / E_g', 'enrichment, beyond CBSE 2025-26: longest wavelength that can lift an electron across the gap. hc = 1243 eV nm, so Si gives about 1130 nm and Ge about 1855 nm']],
      rules: [['A solid conducts if electrons have empty levels nearby: a partly filled band (metal) or a small gap (semiconductor)', 'At 0 K a pure semiconductor is an insulator: the valence band is full and the conduction band is empty. It conducts only after heat lifts some electrons across the gap.'],
        ['A smaller gap gives more free carriers at the same temperature: Ge (0.67 eV) has more than Si (1.1 eV)', 'This is for pure crystals at the same temperature. Doping changes the picture (topic 3).'],
        ['With rising temperature the resistance of a metal rises, but that of a pure semiconductor falls', 'A metal has more collisions; a semiconductor gains many more carriers. Graph questions: copper rises, germanium falls (2022-23 Q3 is tagged to Chapter 3).'],
        ['A completely full band carries no net current', 'So the valence band of an insulator carries none. A band that is only partly filled can conduct.'],
        ['The 3 eV boundary is a rule of thumb', 'A few wide-gap materials near the boundary still behave as semiconductors.']],
      hooks: [['“Gap: none, small, big”', 'Conductor, semiconductor, insulator.'], ['“Full band, no flow”', 'Conduction needs empty states to move into.']],
      mist: ['Drawing a gap for a metal. There is none: the bands overlap or are partly filled.', 'Saying electrons in a full valence band carry current.', 'Mixing up the forbidden gap with the depletion region of a junction.'],
      board: 'Distinguish conductors, semiconductors and insulators on the basis of energy bands, with a labelled diagram of each (qualitative only). The p-type band diagram is asked in 2024-25 Q25 (I).', jee: 'Gap sizes and resistivity trends; the wavelength that can excite carriers across a gap (enrichment).', sim: 'bands' },
    { id: 'intrinsic', icon: '💎', name: 'Intrinsic (pure) semiconductors: electrons and holes',
      idea: 'Silicon and germanium atoms each have four valence electrons and form four covalent bonds. At room temperature heat breaks a few bonds. Each broken bond frees an electron and leaves a hole, a missing electron that behaves like a positive carrier. In a pure crystal the two are always created in pairs, so n_e = n_h = n_i. Both carry current, in opposite directions of motion but in the same direction of conventional current.',
      f: [['n_e = n_h = n_i', 'pure crystal: equal numbers of free electrons and holes. For Si, n_i is about 1.5 × 10¹⁶ per m³ at room temperature'], ['I = I_e + I_h', 'total current is the electron current plus the hole current'], ['n_i ∝ e^{-E_g / 2kT}', 'enrichment, beyond CBSE 2025-26: carriers rise steeply with temperature and fall steeply with a bigger gap'], ['σ = e (n_e μ_e + n_h μ_h)', 'enrichment, beyond CBSE 2025-26: conductivity from the carrier densities and the mobilities μ']],
      rules: [['In a pure semiconductor, holes matter as much as electrons: n_e = n_h', 'In a doped crystal one kind dominates (topic 3).'],
        ['Heating a pure semiconductor lowers its resistance', 'The opposite of a metal. With a fixed supply the current would rise, so in 2022-23 Q23 the variable resistor R must be increased to keep the ammeter reading constant.'],
        ['Electrons and holes move in opposite directions in a field, but both currents add', 'The electrons move against the field and the holes move along it. Because their charges have opposite signs, both give conventional current in the same direction.'],
        ['A hole is not a particle in the nucleus: it is a missing electron in a bond', 'It “moves” when a neighbouring bound electron hops into the vacancy. Holes are less mobile than free electrons in Si and Ge.']],
      hooks: [['“Pairs are born together”', 'One free electron and one hole every time a bond breaks.'], ['“Metal warms, resistance climbs; semiconductor warms, resistance falls”', 'More collisions in a metal, many more carriers in a semiconductor.']],
      mist: ['Saying the resistance of a pure semiconductor rises with temperature.', 'Calling a hole a positive proton.', 'Writing n_e ≠ n_h for a pure crystal.'],
      board: 'Heating a pure semiconductor in a circuit and what to change to hold the current constant (2022-23 Q23); electron-hole pairs and conductivity.', jee: 'Carrier densities in a pure crystal, temperature dependence of resistance, and I = I_e + I_h.', sim: 'bands' },
    { id: 'extrinsic', icon: '🧪', name: 'Extrinsic semiconductors: n-type and p-type doping',
      idea: 'Doping adds a very small amount of impurity to a pure crystal. A pentavalent atom (P, As, Sb) makes four bonds and has one electron left over, which is free at room temperature: an n-type crystal with electrons as majority carriers. A trivalent atom (B, Al, In) has one bond short, which is a hole: a p-type crystal with holes as the majority. Both kinds stay electrically neutral overall. A few doping atoms per few million silicon atoms raise the conductivity enormously.',
      f: [['n_e n_h = n_i²', 'at one temperature the product is fixed, so more electrons means fewer holes'], ['n_e ≈ N_D', 'n-type: free electrons are about equal to the donor density N_D (when N_D is far above n_i)'], ['n_h = n_i² / n_e', 'n-type: the minority hole density, for example N_D = 10²² per m³ in Si gives about 2.25 × 10¹⁰ per m³'], ['n_h ≈ N_A', 'p-type: holes are about equal to the acceptor density N_A'], ['n_Si = 5 × 10²⁸ per m³', 'silicon atoms per cubic metre (NCERT value), to turn a doping density into a fraction of atoms']],
      rules: [['n-type has electrons as majority carriers (donors are pentavalent); p-type has holes as the majority (acceptors are trivalent)', 'Both are neutral overall. “n-type” does not mean negatively charged.'],
        ['The donor level lies just below the conduction band; the acceptor level lies just above the valence band', 'Both gaps are far smaller than E_g, so at room temperature almost every dopant is ionised. At 0 K the donor electrons stay on the donor level.'],
        ['Doping raises the conductivity, but it does not always raise the number of electrons (2022-23 Q16)', 'p-type doping adds holes, and since n_e n_h = n_i² the electron count actually falls. So Assertion true, Reason false.'],
        ['The carriers that dopants supply depend strongly on the doping level (2024-25 Q11, answer A)', 'The thermally generated minority carriers depend on temperature and on E_g, and they grow as the crystal is heated.'],
        ['The minority carriers are few, but they are not zero', 'n_e n_h = n_i² fixes how few. They carry the reverse current of a diode (topic 5).']],
      hooks: [['“n for Negative carriers, p for Positive carriers”', 'n-type: majority are electrons. p-type: majority are holes.'], ['“Five gives one extra, three leaves one short”', 'Pentavalent gives an electron, trivalent gives a hole.'], ['“Donors donate electrons, acceptors accept them”', 'Donor atoms become positive ions, acceptor atoms become negative ions.']],
      mist: ['Saying an n-type crystal carries a net negative charge.', 'Putting the acceptor level near the conduction band.', 'Ignoring the minority carriers.'],
      board: 'p-type energy band diagram at T = 0 K and at room temperature (2024-25 Q25 (I)); doping and conductivity (2022-23 Q16, 2024-25 Q11).', jee: 'Majority and minority carrier densities from n_e n_h = n_i², and which dopants give n-type and p-type.', sim: 'dope' },
    { id: 'junction', icon: '🔗', name: 'The p-n junction: depletion region and barrier potential',
      idea: 'Make one crystal p-type on one side and n-type on the other. Holes diffuse from p to n and electrons from n to p, and they recombine near the junction. This leaves fixed ions: negative acceptor ions on the p side and positive donor ions on the n side. This layer, with no mobile carriers, is the depletion region. Its field points from n to p and creates a barrier potential V₀ that stops further diffusion. Diffusion and drift balance, and the net current is zero.',
      f: [['I_net = I_diff − I_drift = 0', 'unbiased junction in equilibrium: the diffusion current equals the drift current'], ['V₀ ≈ 0.7 V (Si),  0.3 V (Ge)', 'typical barrier potentials of an unbiased junction'], ['E ≈ V₀ / W', 'enrichment, beyond CBSE 2025-26: average field across a depletion width W. An assumed width of 0.5 μm with 0.7 V gives 1.4 × 10⁶ V/m']],
      rules: [['The depletion region has no mobile carriers, only fixed ions: negative on the p side and positive on the n side', 'It is empty of mobile charge, not of charge. The p and n parts outside it stay neutral.'],
        ['The built-in field points from the n side to the p side, so the barrier stops majority carriers crossing', 'It helps minority carriers to cross (drift). That drift current balances the diffusion current.'],
        ['Diffusion current flows from p to n; drift current flows from n to p (conventional current)', 'In the unbiased state they are equal and the net current is zero. Bias breaks the balance.'],
        ['A junction cannot be made by pressing a p slab against an n slab (2023-24 Q14: Assertion and Reason both true, Reason explains)', 'The surface roughness is much larger than the spacing between atoms, so carriers cannot flow continuously across. The junction is formed inside a single crystal.']],
      hooks: [['“Diffusion pushes across, drift pulls back”', 'At equilibrium they cancel.'], ['“Depletion means no carriers, not no charge”', 'Fixed ions stay behind.']],
      mist: ['Saying the depletion region has no charge at all.', 'Drawing the built-in field from p to n.', 'Saying a battery is needed to create the barrier.'],
      board: 'How the barrier potential is formed in a p-n junction (2024-25 Q25 alternative for visually impaired candidates); why slabs cannot be pressed together (2023-24 Q14); the barrier against width graph for different biasing (2022-23 Q23 OR).', jee: 'Direction of the built-in field and the effect of bias on the barrier and the width of the depletion region.', sim: 'junction' },
    { id: 'iv', icon: '📈', name: 'Diode in forward and reverse bias: the I–V characteristic',
      idea: 'In forward bias the p side is joined to the positive terminal and the n side to the negative. The applied voltage opposes the built-in barrier, the depletion region narrows, and the current is negligible until the voltage passes the knee (about 0.7 V for Si, 0.3 V for Ge), after which it climbs steeply, in milliamperes. In reverse bias the barrier grows, the region widens, and only a tiny reverse saturation current of minority carriers flows, a few microamperes in the textbook graph. A diode conducts one way only, so it is a non-ohmic device.',
      f: [['V_B = V₀ − V_f', 'forward bias: the barrier is lowered by the applied voltage V_f'], ['V_B = V₀ + V_r', 'reverse bias: the barrier is raised by the applied voltage V_r'], ['I = (E − V_k) / R', 'series circuit with a forward diode of knee V_k: E = 3.5 V, V_k = 0.5 V and R = 100 Ω give 30 mA (2023-24 Q29 (i))'], ['R_dc = V / I', 'static resistance at a point on the curve'], ['r_d = ΔV / ΔI', 'dynamic resistance: the reciprocal of the slope, small in forward bias and huge in reverse bias'], ['I = I_s (e^{eV / kT} − 1)', 'enrichment, beyond CBSE 2025-26: ideal diode equation. kT/e is about 0.026 V at 300 K, with k = 1.38 × 10⁻²³ J/K']],
      rules: [['Forward bias: the p side is at the higher potential. Reverse bias: the n side is at the higher potential', 'Compare the potentials at the two ends of the diode, not the battery drawing, when there are two batteries (2023-24 Q29 (ii)).'],
        ['Below the knee voltage the forward current is negligible', 'An ideal diode has zero resistance in forward bias and infinite resistance in reverse bias, with no knee.'],
        ['The reverse current is nearly constant, a few microamperes in the textbook graph, because minority carriers carry it', 'It grows with temperature. At a large reverse voltage the diode breaks down.'],
        ['A diode is a non-ohmic device: the I–V graph is not a straight line through the origin', 'Near one point the curve is almost straight, which gives the dynamic resistance (2023-24 Q29 (iii): non-ohmic).'],
        ['In a circuit, a conducting silicon diode drops about V_k, so I = (E − V_k)/R', 'If the battery is smaller than V_k, or the diode is reversed, I is nearly zero.']],
      hooks: [['“Plus to p, forward goes”', 'Positive terminal on the p side means forward bias.'], ['“Knee, then climb”', 'Nothing below the knee, a steep rise above it.'], ['“Reverse: wide wall, thin trickle”', 'Wider depletion region, a few microamperes of minority carriers.']],
      mist: ['Writing I = E/R and forgetting the knee voltage.', 'Saying the reverse current is exactly zero.', 'Calling the diode ohmic.', 'Drawing mA and μA on one scale: textbook graphs use a different scale for each direction.'],
      board: 'Draw and explain the I–V characteristic in forward and reverse bias (2022-23 Q35 (iii) OR); knee voltage and the series-circuit current, reverse-biased circuit and ratio of forward to reverse resistance (2023-24 Q29, answers d, c, c, d); depletion width in forward and reverse bias, and when a bulb with an ideal diode glows (2024-25 Q25).', jee: 'Series diode circuits with an ideal diode or a given knee voltage, and which diode is forward biased.', sim: 'iv' },
    { id: 'rect', icon: '🔁', name: 'Diode as a rectifier: half-wave and full-wave',
      idea: 'A rectifier changes alternating current into current that flows one way. A half-wave rectifier uses one diode, which conducts in each positive half cycle only, so the output has one pulse per input cycle at the same frequency. A full-wave rectifier uses two diodes on a centre-tapped transformer (or four in a bridge): D₁ conducts in one half cycle and D₂ in the other, so there are two pulses per cycle and the output frequency doubles. The output is pulsating DC, and a capacitor filter smooths it.',
      f: [['f_out = f_in', 'half-wave rectifier: 50 Hz in gives 50 Hz out'], ['f_out = 2 f_in', 'full-wave rectifier: 50 Hz in gives 100 Hz out, and 60 Hz gives 120 Hz'], ['V_out(peak) = V_s(peak) − V_d', 'peak output after the drop V_d of a conducting diode: about 0.7 V for Si, 0 for an ideal diode'], ['V_dc = V₀ / π', 'enrichment, beyond CBSE 2025-26: mean output of an ideal half-wave rectifier with peak V₀'], ['V_dc = 2 V₀ / π', 'enrichment, beyond CBSE 2025-26: mean output of an ideal full-wave rectifier, twice the half-wave value'], ['τ = R C', 'capacitor filter: a large RC compared with the pulse period gives a small ripple. The filter is in NCERT and in 2024-25 Q22, but the syllabus text lists only the rectifier']],
      rules: [['Half-wave: one pulse per cycle, so the output frequency equals the input frequency. Full-wave: two pulses per cycle, so the frequency doubles', 'The rectifier does not change the frequency of the source. Only the pulse rate of the output differs.'],
        ['The load current flows in one direction only', 'It is pulsating DC, not a steady level. A filter is needed for steady DC.'],
        ['In a centre-tap full-wave rectifier each diode works on half of the secondary winding', 'If the tap is shifted towards D₁, D₁ gets the smaller section, so its humps are smaller and the humps from D₂ are larger (2024-25 Q22 (II)).'],
        ['A silicon diode costs about 0.7 V, so the output peak is lower than the input peak', 'The effect matters for small voltages. In a bridge two diodes conduct at once (enrichment).'],
        ['A capacitor filter charges to the peak and discharges slowly while the diode is off', 'A larger RC gives smaller ripple, but then the diode conducts only in short bursts near each peak.']],
      hooks: [['“One hump, same rate; two humps, double rate”', 'Half-wave: f. Full-wave: 2f.'], ['“A diode is a one-way valve for current”', 'It passes the half cycle that forward-biases it.']],
      mist: ['Saying the half-wave output frequency is 2f.', 'Saying a full-wave rectifier gives steady DC with no filter.', 'Drawing the output of a diode with both half cycles above and below zero.'],
      board: 'Name the device and draw the full-wave rectifier circuit (2023-24 Q17); identify the full-wave rectifier X and filter Y in a block diagram and draw both outputs, and the output with the tap shifted (2024-25 Q22); working and output frequencies for 60 Hz input (2024-25 Q22, visually impaired alternative).', jee: 'Output waveform and frequency of half-wave, full-wave and bridge circuits, and a capacitor filter.', sim: 'rect' },
    { id: 'special', icon: '💡', name: 'Special-purpose diodes: Zener, LED, photodiode, solar cell' + ENR,
      idea: 'These are p-n junctions tuned for one job. A Zener diode is heavily doped and is used in reverse bias at its breakdown voltage, where it holds the voltage almost constant. An LED is forward biased: electrons and holes recombine and release photons whose energy is about the gap. A photodiode is reverse biased: light with photon energy at least E_g makes pairs and the current follows the light. A solar cell has no bias: light on the junction produces an emf. The 2022-23 case study (Q35) used an LED, but these devices are not in the official 2025-26 syllabus text.',
      f: [['λ = hc / E_g', 'wavelength emitted by an LED: hc = 1243 eV nm, so a 1.8 eV gap gives about 690 nm (red) and 3.1 eV gives about 401 nm'], ['hν ≥ E_g', 'a photon can make an electron-hole pair in a photodiode or solar cell only if its energy is at least the gap'], ['V_out = V_Z', 'Zener regulator: the output equals the Zener voltage while the diode is in breakdown'], ['I_R = (V_in − V_Z) / R_s', 'current through the series resistor R_s of a Zener regulator: 12 V in, V_Z = 6 V and 200 Ω give 30 mA'], ['I_R = I_Z + I_L', 'that current splits between the Zener and the load: with a 600 Ω load, I_L = 10 mA and I_Z = 20 mA']],
      rules: [['Bias: LED forward, photodiode reverse, Zener reverse (at breakdown), solar cell none', 'A Zener biased forward behaves like an ordinary diode.'],
        ['An LED glows only when forward biased above its turn-on voltage; reversed, it stays dark (2022-23 Q35 (iii))', 'Its turn-on voltage is larger than that of silicon, roughly the gap in volts.'],
        ['Visible LEDs use compound semiconductors, since Si and Ge have gaps that give infrared light (2022-23 Q35 (i) and (ii): gap from 1.8 eV to 3 eV for visible light)', 'This is an LED fact, which is enrichment for the 2025-26 board syllabus.'],
        ['A Zener regulator needs R_s to limit the current', 'Without R_s the Zener current is not limited and the diode is damaged.']],
      hooks: [['“LED forward, photodiode reverse”', 'One makes light, the other detects it.'], ['“Zener holds the voltage, the resistor takes the rest”', 'V_in − V_Z falls across R_s.']],
      mist: ['Forward-biasing a Zener regulator.', 'Using the LED gap in the wrong unit: convert eV to wavelength with hc = 1243 eV nm.', 'Forgetting the series resistor.'],
      board: 'Not in the CBSE 2025-26 syllabus text, though an LED case study appeared in 2022-23 Q35. Learn the bias of each device and the gap for visible light.', jee: 'Zener regulator and clipper circuits appear among the 2026 tagged topics; the Zener current from the supply, series resistor and load.', sim: 'iv' },
    { id: 'gates', icon: '🔢', name: 'Logic gates: OR, AND, NOT, NAND, NOR' + ENR,
      idea: 'A logic gate turns input levels, 1 (high) and 0 (low), into an output level. OR gives 1 if any input is 1, AND gives 1 only if all inputs are 1, and NOT flips its single input. NAND is AND followed by NOT, and NOR is OR followed by NOT. NAND alone can make every other gate, which is why it is called universal. Logic gates are not in the CBSE 2025-26 syllabus text, but JEE Main 2026 asks about them.',
      f: [['Y = A + B', 'OR gate: output 1 if either input is 1'], ['Y = A · B', 'AND gate: output 1 only if both inputs are 1'], ['Y = \\overline{A}', 'NOT gate: the output is the opposite of the input'], ['Y = \\overline{A · B}', 'NAND gate: 0 only when both inputs are 1'], ['Y = \\overline{A + B}', 'NOR gate: 1 only when both inputs are 0'], ['\\overline{A · B} = \\overline{A} + \\overline{B}', 'De Morgan’s rule: used to turn a NAND of inverted inputs into an OR']],
      rules: [['AND is 1 only for 11; OR is 0 only for 00; NAND and NOR are the opposites of AND and OR', 'NOT has a single input.'],
        ['NAND is universal: tie its inputs together for NOT; NAND then NAND-as-NOT gives AND; NAND of the inverted inputs gives OR', 'NOT needs 1 NAND, AND needs 2, OR needs 3.'],
        ['Tying both inputs of a NAND or a NOR together turns it into a NOT', 'For a NAND, Y = NOT(A · A) = NOT A. The same holds for a NOR.'],
        ['In positive logic, 1 is the higher voltage and 0 the lower', 'Negative logic swaps the meaning.']],
      hooks: [['“AND needs all, OR needs any”', 'Then NAND and NOR are the opposites.'], ['“NAND builds everything”', 'NOT, AND and OR can all be made from NAND gates.']],
      mist: ['Mixing up the NAND and NOR tables.', 'Forgetting that NOT has one input.', 'Counting the bubble on the symbol as a separate gate.'],
      board: 'Not in the CBSE 2025-26 syllabus text, so do not spend board-exam time on it.', jee: 'NAND combinations, the output of a gate network for given inputs and truth tables are among the 2026 tagged topics.', sim: 'gates' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'bands', icon: '🎚️', title: 'Energy bands and carriers', desc: 'Conductor, silicon, germanium and diamond: the gap, how heat and light lift electrons, and what a hole is.' },
    { id: 'dope', icon: '🧪', title: 'Doping: n-type and p-type', desc: 'Choose the dopant and its density: majority and minority carriers from n_e n_h = n_i², with the band diagram at 0 K and at room temperature.' },
    { id: 'junction', icon: '🔗', title: 'p-n junction under bias', desc: 'Slide the bias: the depletion region, the barrier potential, the carrier motion and the battery polarity.' },
    { id: 'iv', icon: '📈', title: 'Diode I–V characteristic', desc: 'A moving point on the forward and reverse curve, with the resistances and a battery-and-resistor circuit.' },
    { id: 'rect', icon: '🔁', title: 'Rectifier waveforms', desc: 'Half-wave and full-wave, an ideal or silicon diode, a shifted centre tap and a capacitor filter.' },
    { id: 'gates', icon: '🔢', title: 'Logic gates' + ENR, desc: 'Set the inputs of OR, AND, NOT, NAND and NOR and read the output and the truth table.' }
  ];
  var S = { bmat: 'Si', bT: 300, bE: 1.5, dtype: 'n', dexp: 22, dT: 300, jV: 0, imat: 'Si', iV: 0.7, iIr: 5, iE: 5, iR: 430, rtype: 'half', rdiode: 'ideal', rfil: 0, rV: 10, rf: 50, rtap: 0.5, rtau: 30, gg: 'AND', gA: 1, gB: 1 };
  var state = { tab: 'start', topic: 'bands', sim: 'bands' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label.replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>') + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  /* canvas text; _x or _xy draws a real subscript so no raw underscore is shown */
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var sub = p[0] === '_'; g.font = sub ? fs : f; g.fillText(sub ? p.slice(1) : p, cx, sub ? y + size * 0.25 : y); cx += wd[i]; });
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function ring(g, x, y, col, r) { g.strokeStyle = col; g.lineWidth = 1.6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); g.stroke(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  function wavy(g, x1, y, x2, col, amp) { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); for (var x = x1; x <= x2; x += 2) { var yy = y + Math.sin((x - x1) / 5) * amp; if (x === x1) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke(); }

  /* 1 · energy bands */
  var MAT = { Cu: { n: 'Copper (conductor)', g: 0 }, Si: { n: 'Silicon', g: 1.1 }, Ge: { n: 'Germanium', g: 0.67 }, C: { n: 'Diamond (insulator)', g: 5.4 } };
  SIM.bands = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('bmat', [['Cu', 'Conductor (copper)'], ['Si', 'Silicon 1.1 eV'], ['Ge', 'Germanium 0.67 eV'], ['C', 'Diamond 5.4 eV']], S.bmat, 'or') + '</div>' + slider('bT', 'temperature T (K)', 100, 600, 10) + slider('bE', 'photon energy hν (eV)', 0.1, 6, 0.1) + canvas('cv-b', 320) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = outEl('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, m = MAT[S.bmat], Eg = m.g, T = S.bT, Eph = S.bE, i, j;
      var ppe = 20, cb0 = 24, cb1 = 84, vt = cb1 + ppe * Eg, vb1 = vt + 76, xl = 74, xr = W - 24, xa = xl + (xr - xl) * 0.38;
      arrow(g, 34, vb1 + 4, 34, 14, '#14213d', 1.5); lab(g, 'E', 24, 22, '#14213d', 'right', 'bold 12px sans-serif');
      var rel = Eg > 0 ? Math.exp(-Eg / (2 * KB * T)) / Math.exp(-1.1 / (2 * KB * 300)) : 0;
      var nd = Eg > 0 ? Math.max(0, Math.min(12, Math.round(3 + 1.5 * Math.log10(rel)))) : 0;
      var absorb = Eg > 0 && Eph >= Eg;
      if (Eg === 0) {
        g.fillStyle = 'rgba(42,107,224,.13)'; g.fillRect(xl, cb0, xr - xl, vb1 - cb0); g.strokeStyle = '#2a6be0'; g.lineWidth = 1.5; g.strokeRect(xl, cb0, xr - xl, vb1 - cb0);
        var ym = cb0 + (vb1 - cb0) * 0.45; line(g, xl, ym, xr, ym, '#14213d', 1.5, [6, 4]); lab(g, 'highest filled level', xr - 4, ym - 5, '#14213d', 'right', '10px sans-serif');
        for (i = 0; i < 9; i++) for (j = 0; j < 4; j++) dot(g, xl + 14 + i * ((xr - xl - 28) / 8), ym + 12 + j * 14, '#ff6b0a', 3.5);
        for (i = 0; i < 9; i++) ring(g, xl + 14 + i * ((xr - xl - 28) / 8), ym - 18 - (i % 2) * 22, '#9aa6c4', 3.5);
        lab(g, 'one partly filled band (or overlapping bands)', (xl + xr) / 2, cb0 + 14, '#2a6be0', 'center', 'bold 11px sans-serif'); lab(g, 'empty levels just above: electrons move freely', (xl + xr) / 2, cb0 + 28, '#5b6785', 'center', '10px sans-serif');
      } else {
        g.fillStyle = 'rgba(42,107,224,.13)'; g.fillRect(xl, cb0, xr - xl, cb1 - cb0); g.strokeStyle = '#2a6be0'; g.lineWidth = 1.5; g.strokeRect(xl, cb0, xr - xl, cb1 - cb0);
        g.fillStyle = 'rgba(255,107,10,.13)'; g.fillRect(xl, vt, xr - xl, vb1 - vt); g.strokeStyle = '#ff6b0a'; g.strokeRect(xl, vt, xr - xl, vb1 - vt);
        lab(g, 'conduction band', xr - 6, cb0 + 14, '#2a6be0', 'right', 'bold 11px sans-serif'); lab(g, 'E_C', xl - 6, cb1 + 4, '#2a6be0', 'right', '11px sans-serif');
        lab(g, 'valence band', xr - 6, vb1 - 6, '#c2410c', 'right', 'bold 11px sans-serif'); lab(g, 'E_V', xl - 6, vt + 4, '#c2410c', 'right', '11px sans-serif');
        var ng = 12, holes = nd;
        for (i = 0; i < ng; i++) for (j = 0; j < 3; j++) { var ex = xl + 12 + i * ((xr - xl - 24) / (ng - 1)), ey = vt + 28 + j * 13; if (j === 0 && i < holes) ring(g, ex, vt + 12, '#c2410c', 3.5); else dot(g, ex, ey, '#ff6b0a', 3.5); }
        for (i = 0; i < ng; i++) if (i < holes) ring(g, xl + 12 + i * ((xr - xl - 24) / (ng - 1)), vt + 12, '#c2410c', 3.5);
        for (i = 0; i < nd; i++) { var cx = xl + 14 + i * ((xr - xl - 28) / 11), cy2 = cb1 - 12 - (i % 3) * 13; dot(g, cx, cy2, '#2a6be0', 3.8); if (nd > 0) arrow(g, xl + 12 + i * ((xr - xl - 24) / (ng - 1)), vt + 8, cx, Math.min(cy2 + 6, vt - 4), 'rgba(42,107,224,.28)', 1); }
        var gm = (cb1 + vt) / 2; line(g, xr - 30, cb1, xr - 30, vt, '#14213d', 1.5); line(g, xr - 36, cb1, xr - 24, cb1, '#14213d', 1.5); line(g, xr - 36, vt, xr - 24, vt, '#14213d', 1.5);
        if (ppe * Eg > 26) lab(g, 'E_g = ' + sci(Eg, 3) + ' eV', xr - 40, gm + 4, '#14213d', 'right', 'bold 11px sans-serif'); else lab(g, 'E_g = ' + sci(Eg, 3) + ' eV (gap)', xr - 40, cb0 - 6, '#14213d', 'right', 'bold 11px sans-serif');
        if (absorb) { wavy(g, xl + 6, vt + 12, xa - 10, '#e5484d', 3); lab(g, 'photon hν = ' + sci(Eph, 2) + ' eV', xl + 8, cb0 - 6, '#e5484d', 'left', '10px sans-serif'); arrow(g, xa, vt + 8, xa, cb1 - 4, '#e5484d', 2.5); dot(g, xa, cb1 - 10, '#e5484d', 4.5); ring(g, xa, vt + 12, '#c2410c', 4.5); if (ppe * Eg > 60) { lab(g, 'electron jumps up', xa + 8, gm + 4, '#e5484d', 'left', '10px sans-serif'); lab(g, 'hole left behind', xa + 8, vt + 38, '#c2410c', 'left', '10px sans-serif'); } }
      }
      lab(g, 'blue: conduction electrons · open circles: holes (schematic)', 8, H - 6, '#5b6785', 'left', '10px sans-serif');
      var rho = Eg === 0 ? 'metals: low resistivity, which rises with temperature' : Eg < 3 ? 'semiconductor: its resistance falls as it warms, because the carriers multiply' : 'insulator: almost no carriers at any ordinary temperature';
      o.innerHTML = '<div class="oc-eq">' + esc(m.n) + ': E_g = <b>' + (Eg === 0 ? '0 (no gap)' : sci(Eg, 3) + ' eV') + '</b> = ' + (Eg === 0 ? '0' : sci(Eg * 1.6e-19, 3) + ' J') + ' · ' + rho + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + (Eg === 0 ? 'Carriers: free electrons are always present. ' : 'Thermal carriers relative to Si at 300 K: n ∝ e^(−E_g/2kT), here <b>' + sci(rel, 3) + '</b> at T = ' + T + ' K (about ' + nd + ' schematic dots, +3 dots per factor 100; k = 1.38 × 10⁻²³ J/K) · ') +
        'Photon: λ = hc/E = 1243 eV nm / ' + sci(Eph, 2) + ' eV = <b>' + sci(HC / Eph, 4) + ' nm</b></div>' +
        '<div class="oc-good">' + (Eg === 0 ? 'A metal has no gap to cross, so the photon energy does not decide whether it conducts.' : absorb ? 'hν = ' + sci(Eph, 2) + ' eV ≥ E_g = ' + sci(Eg, 3) + ' eV: the photon can lift one electron from the valence band to the conduction band. This makes an electron-hole pair, and the arrow points upward because the electron gains energy. The longest wavelength that can do it is hc/E_g = ' + sci(HC / Eg, 4) + ' nm.' : 'hν = ' + sci(Eph, 2) + ' eV < E_g = ' + sci(Eg, 3) + ' eV: this photon cannot lift an electron across the gap. Only heat can, and only a few electrons gain enough energy.') + '</div>' +
        '<p class="oc-small">Teaching model. The gaps (Si 1.1 eV, Ge 0.67 eV, diamond 5.4 eV) are the usual textbook values; the carrier estimate and the photon wavelength are enrichment, beyond CBSE 2025-26, and use h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C. Gap heights are drawn to scale at 20 px per eV; the band thickness is not.</p>';
    }
  };

  /* 2 · doping */
  SIM.dope = {
    html: function () { return '<div class="oc-ctl"><label>Crystal</label>' + pills('dtype', [['n', 'n-type (phosphorus donors)'], ['p', 'p-type (boron acceptors)']], S.dtype, 'or') + '</div><div class="oc-ctl"><label>Temperature</label>' + pills('dT', [[0, '0 K'], [300, 'Room temperature']], S.dT) + '</div>' + slider('dexp', 'doping density N = 10<sup>x</sup> per m³, x =', 19, 24, 0.5) + canvas('cv-d', 380) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = outEl('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, n = S.dtype === 'n', N = Math.pow(10, S.dexp), hot = S.dT > 0, i, j;
      var maj = N / 2 + Math.sqrt(N * N / 4 + NI * NI), mino = NI * NI / maj, nd = Math.round(1 + 7 * (S.dexp - 19) / 5);
      var cols = 7, rows = 3, sx = (W - 60) / (cols - 1), sy = 40, x0 = 30, y0 = 34, order = [10, 3, 17, 6, 14, 1, 19, 8];
      lab(g, 'crystal lattice (schematic: real doping is far more dilute)', 8, 14, '#14213d', 'left', 'bold 11px sans-serif');
      function P(k) { return [x0 + (k % cols) * sx, y0 + Math.floor(k / cols) * sy + 8]; }
      for (i = 0; i < cols * rows; i++) { var p = P(i); if (i % cols < cols - 1) line(g, p[0], p[1], p[0] + sx, p[1], '#c9d2e8', 2); if (i + cols < cols * rows) line(g, p[0], p[1], p[0], p[1] + sy, '#c9d2e8', 2); }
      for (i = 0; i < cols * rows; i++) { var q = P(i), di = order.slice(0, nd).indexOf(i); if (di < 0) { dot(g, q[0], q[1], '#9aa6c4', 10); lab(g, 'Si', q[0], q[1] + 4, '#fff', 'center', 'bold 10px sans-serif'); } else { dot(g, q[0], q[1], n ? '#ff6b0a' : '#7c3aed', 11); lab(g, n ? 'P' : 'B', q[0] - 3, q[1] + 4, '#fff', 'center', 'bold 11px sans-serif'); if (hot) lab(g, n ? '+' : '−', q[0] + 12, q[1] - 7, n ? '#c2410c' : '#7c3aed', 'left', 'bold 12px sans-serif'); }
        if (di >= 0) { if (n) { if (hot) dot(g, q[0] + 16, q[1] - 14, '#2a6be0', 4); else dot(g, q[0] + 9, q[1] + 9, '#2a6be0', 3.5); } else { var hx = q[0] + sx / 2, hy = q[1]; if (hx > W - 12) hx = q[0] - sx / 2; if (hot) ring(g, hx, hy, '#c2410c', 5); else { g.setLineDash([3, 3]); ring(g, hx, hy, '#9aa6c4', 5); g.setLineDash([]); } } } }
      lab(g, n ? (hot ? 'each P atom frees one electron (blue) and becomes a fixed +' : 'at 0 K the extra electron stays bound to its P atom') : (hot ? 'each B atom gives one hole (open circle), and becomes a fixed −' : 'at 0 K the vacancy next to B is not yet a mobile hole'), 8, 3 * sy + y0 + 4, '#5b6785', 'left', '10px sans-serif');
      var by = 188, cb0 = by, cb1 = by + 24, vt = by + 92, vb1 = vt + 26, xl = 60, xr = W - 16, lvl = n ? cb1 + 12 : vt - 12;
      lab(g, 'energy bands', 8, by - 6, '#14213d', 'left', 'bold 11px sans-serif');
      g.fillStyle = 'rgba(42,107,224,.13)'; g.fillRect(xl, cb0, xr - xl, cb1 - cb0); g.strokeStyle = '#2a6be0'; g.lineWidth = 1.5; g.strokeRect(xl, cb0, xr - xl, cb1 - cb0);
      g.fillStyle = 'rgba(255,107,10,.13)'; g.fillRect(xl, vt, xr - xl, vb1 - vt); g.strokeStyle = '#ff6b0a'; g.strokeRect(xl, vt, xr - xl, vb1 - vt);
      lab(g, 'E_C', 8, cb1 + 4, '#2a6be0'); lab(g, 'E_V', 8, vt + 4, '#c2410c'); lab(g, 'conduction band', xr - 6, cb0 + 16, '#2a6be0', 'right', '10px sans-serif'); lab(g, 'valence band', xr - 6, vb1 - 8, '#c2410c', 'right', '10px sans-serif');
      line(g, xl, lvl, xr, lvl, '#14213d', 1.5, [6, 4]); lab(g, n ? 'donor level E_D (just below E_C)' : 'acceptor level E_A (just above E_V)', xl + 6, lvl + (n ? 14 : -5), '#14213d', 'left', '10px sans-serif');
      var xe = [xl + 50, xl + 100, xl + 150, xl + 200].filter(function (x) { return x < xr - 110; });
      if (n) { xe.forEach(function (x, k) { if (hot) { dot(g, x, cb1 - 12 - (k % 2) * 6, '#2a6be0', 4); arrow(g, x, lvl - 3, x, cb1 - 4, 'rgba(42,107,224,.55)', 1.5); ring(g, x, lvl, '#9aa6c4', 3.5); } else dot(g, x, lvl, '#2a6be0', 4); }); }
      else { xe.forEach(function (x, k) { for (j = 0; j < 2; j++) if (!(hot && j === 0)) dot(g, x, vt + 8 + j * 9 + 2, '#ff6b0a', 3.5); if (hot) { ring(g, x, vt + 6, '#c2410c', 4); arrow(g, x + 14, vt + 4, x + 14, lvl + 3, 'rgba(255,107,10,.7)', 1.5); dot(g, x + 14, lvl, '#ff6b0a', 3.5); } else ring(g, x + 14, lvl, '#9aa6c4', 3.5); }); }
      lab(g, n ? (hot ? 'electrons rise from E_D to the conduction band' : 'electrons sit on E_D; conduction band empty') : (hot ? 'valence electrons rise to E_A, leaving holes' : 'valence band full, E_A empty: no holes yet'), 8, H - 6, '#5b6785', 'left', '10px sans-serif');
      var fr = 5e28 / N;
      o.innerHTML = '<div class="oc-eq">' + (n ? 'n-type: donor density N_D' : 'p-type: acceptor density N_A') + ' = 10<sup>' + S.dexp + '</sup> per m³ = <b>' + sci(N, 3) + '</b> · one dopant atom for every <b>' + sci(fr, 3) + '</b> Si atoms (Si: 5 × 10²⁸ atoms per m³)</div>' +
        (hot ? '<div class="oc-eq" style="margin-top:6px">Majority (' + (n ? 'electrons' : 'holes') + ') ≈ N = <b>' + sci(maj, 3) + ' per m³</b> · minority (' + (n ? 'holes' : 'electrons') + ') = n_i²/majority = (1.5 × 10¹⁶)² / ' + sci(maj, 3) + ' = <b>' + sci(mino, 3) + ' per m³</b> · product n_e n_h = ' + sci(maj * mino, 3) + ' = n_i² · majority is <b>' + sci(maj / NI, 3) + '</b> times the pure-crystal value n_i = 1.5 × 10¹⁶ per m³</div>' + '<div class="oc-good">' + (n ? 'More electrons means fewer holes: the hole density is far below n_i. ' : 'More holes means fewer electrons: the electron density is far below n_i, so doping with an acceptor lowers the electron count (2022-23 Q16). ') + 'The conductivity rises because the majority carriers are so numerous. The crystal as a whole stays neutral: each free carrier is balanced by a fixed ion of the opposite sign.</div>'
          : '<div class="oc-good">Ideal 0 K: the dopant electrons (or vacancies) have no thermal energy to become free, so there are almost no mobile carriers and the crystal behaves as an insulator. Switch to room temperature to see the carriers.</div>') +
        '<p class="oc-small">Room temperature values: n_i = 1.5 × 10¹⁶ per m³ for Si (NCERT value). We assume every dopant is ionised, which is close to true at room temperature because the donor and acceptor levels lie very close to their bands. The number of dopant atoms drawn is schematic only. Band picture at 0 K and at room temperature: the 2024-25 Q25 (I) p-type diagram.</p>';
    }
  };

  /* 3 · p-n junction under bias */
  var V0 = 0.7;
  SIM.junction = {
    html: function () { return slider('jV', 'applied bias V (V): positive is forward, negative is reverse', -5, 0.65, 0.05) + canvas('cv-j', 452) + '<div class="oc-out" id="o-j"></div>'; },
    update: function () {
      var o = outEl('#o-j'), C = ctx2d('cv-j'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, V = S.jV, VB = V0 - V, rel = Math.sqrt(VB / V0), i, j;
      var xl = 20, xr = W - 20, cx = W / 2, sy0 = 70, sy1 = 140, hw = Math.min(30 * rel, W / 2 - 52), fwd = V > 0.001, rev = V < -0.001;
      g.fillStyle = 'rgba(42,107,224,.07)'; g.fillRect(xl, sy0, cx - xl, sy1 - sy0); g.fillStyle = 'rgba(255,107,10,.07)'; g.fillRect(cx, sy0, xr - cx, sy1 - sy0);
      g.fillStyle = 'rgba(154,166,196,.35)'; g.fillRect(cx - hw, sy0, 2 * hw, sy1 - sy0); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.strokeRect(xl, sy0, xr - xl, sy1 - sy0);
      line(g, cx - hw, sy0, cx - hw, sy1, '#5b6785', 1, [4, 3]); line(g, cx + hw, sy0, cx + hw, sy1, '#5b6785', 1, [4, 3]);
      lab(g, 'p-type', xl + 4, 16, '#2a6be0', 'left', 'bold 12px sans-serif'); lab(g, 'n-type', xr - 4, 16, '#c2410c', 'right', 'bold 12px sans-serif');
      var ys = [sy0 + 16, sy0 + 35, sy0 + 54];
      for (i = cx - hw - 14; i > xl + 6; i -= 24) ys.forEach(function (y) { ring(g, i, y, '#2a6be0', 4.5); });
      for (i = cx + hw + 14; i < xr - 6; i += 24) ys.forEach(function (y) { dot(g, i, y, '#ff6b0a', 4.5); });
      function ion(x, y, pos) { g.fillStyle = pos ? '#e5484d' : '#7c3aed'; g.fillRect(x - 5.5, y - 5.5, 11, 11); lab(g, pos ? '+' : '−', x, y + 4, '#fff', 'center', 'bold 11px sans-serif'); }
      for (i = cx - 9; i > cx - hw + 4; i -= 15) ys.forEach(function (y) { ion(i, y, false); });
      for (i = cx + 9; i < cx + hw - 4; i += 15) ys.forEach(function (y) { ion(i, y, true); });
      lab(g, 'depletion region', cx, sy0 - 6, '#5b6785', 'center', '10px sans-serif');
      var ay = 48;
      if (fwd) { arrow(g, xl + 34, ay, Math.max(xl + 50, cx - hw - 6), ay, '#2a6be0', 2); lab(g, 'holes →', xl + 4, ay - 4, '#2a6be0', 'left', '10px sans-serif'); arrow(g, xr - 34, ay, Math.min(xr - 50, cx + hw + 6), ay, '#ff6b0a', 2); lab(g, '← electrons', xr - 4, ay - 4, '#c2410c', 'right', '10px sans-serif'); }
      else if (rev) { arrow(g, cx - hw - 6, ay, Math.max(xl + 36, cx - hw - 36), ay, '#2a6be0', 2); arrow(g, cx + hw + 6, ay, Math.min(xr - 36, cx + hw + 36), ay, '#ff6b0a', 2); }
      var wy = 192, bx = cx;
      line(g, xl + 12, sy1, xl + 12, wy, '#14213d', 2); line(g, xr - 12, sy1, xr - 12, wy, '#14213d', 2);
      if (!fwd && !rev) { line(g, xl + 12, wy, xr - 12, wy, '#14213d', 2); lab(g, 'no battery: V = 0', cx, wy - 6, '#5b6785', 'center', '11px sans-serif'); }
      else {
        line(g, xl + 12, wy, bx - 10, wy, '#14213d', 2); line(g, bx + 10, wy, xr - 12, wy, '#14213d', 2);
        var lpos = fwd;   /* forward: the long (+) plate is on the left, joined to the p side */
        line(g, bx - 10, wy - (lpos ? 16 : 9), bx - 10, wy + (lpos ? 16 : 9), '#14213d', lpos ? 3 : 4); line(g, bx + 10, wy - (lpos ? 9 : 16), bx + 10, wy + (lpos ? 9 : 16), '#14213d', lpos ? 4 : 3);
        lab(g, lpos ? '+' : '−', bx - 20, wy - 8, lpos ? '#e5484d' : '#2a6be0', 'right', 'bold 14px sans-serif'); lab(g, lpos ? '−' : '+', bx + 20, wy - 8, lpos ? '#2a6be0' : '#e5484d', 'left', 'bold 14px sans-serif');
        lab(g, 'battery ' + sci(Math.abs(V), 2) + ' V', bx, wy + 32, '#5b6785', 'center', '10px sans-serif');
        if (fwd) { arrow(g, xl + 12, wy - 8, xl + 12, sy1 + 16, '#1a8f5a', 2.5); arrow(g, xr - 12, sy1 + 16, xr - 12, wy - 8, '#1a8f5a', 2.5); lab(g, 'conventional current', xl + 18, wy - 24, '#1a8f5a', 'left', '10px sans-serif'); }
        else { g.setLineDash([3, 3]); arrow(g, xl + 12, sy1 + 16, xl + 12, wy - 8, '#9aa6c4', 1.5); arrow(g, xr - 12, wy - 8, xr - 12, sy1 + 16, '#9aa6c4', 1.5); g.setLineDash([]); lab(g, 'tiny reverse current', xl + 18, wy - 24, '#5b6785', 'left', '10px sans-serif'); }
      }
      var gy0 = 408, gk = 24, gx0 = xl, gx1 = xr, ytop = gy0 - gk * VB;
      lab(g, 'potential of the n side above the p side', xl, 238, '#14213d', 'left', 'bold 11px sans-serif');
      line(g, gx0, gy0, gx1, gy0, '#14213d', 1.5); line(g, gx0, gy0 + 4, gx0, gy0 - gk * 5.8, '#14213d', 1.5);
      g.strokeStyle = '#ff6b0a'; g.lineWidth = 3; g.beginPath(); g.moveTo(gx0, gy0); g.lineTo(cx - hw, gy0);
      for (i = 0; i <= 40; i++) { var u = i / 40, s = u * u * (3 - 2 * u); g.lineTo(cx - hw + u * 2 * hw, gy0 - gk * VB * s); } g.lineTo(gx1, ytop); g.stroke();
      line(g, cx + hw, ytop, cx + hw + 10, ytop, '#c2410c', 1, [3, 3]); line(g, gx0, ytop, cx - hw, ytop, '#c2410c', 1, [4, 4]);
      lab(g, 'V_B = V₀ − V = ' + sci(VB, 3) + ' V', gx0 + 6, Math.max(ytop - 6, 256), '#c2410c', 'left', 'bold 11px sans-serif'); lab(g, 'p side', gx0 + 4, gy0 + 16, '#2a6be0', 'left', '10px sans-serif'); lab(g, 'n side', gx1 - 4, gy0 + 16, '#c2410c', 'right', '10px sans-serif'); lab(g, 'position across the junction', cx, gy0 + 16, '#5b6785', 'center', '10px sans-serif');
      lab(g, 'blue open circles: holes · orange dots: electrons · squares: fixed ions', 8, H - 4, '#5b6785', 'left', '10px sans-serif');
      var st = fwd ? 'Forward bias: the + terminal is on the p side. The applied field opposes the built-in field, so the barrier falls from 0.70 V to ' + sci(VB, 3) + ' V and the depletion region narrows. More majority carriers cross, so the diffusion current exceeds the drift current. Near the knee (about 0.7 V) the current rises steeply.' : rev ? 'Reverse bias: the + terminal is on the n side. The applied field adds to the built-in field, so the barrier rises to ' + sci(VB, 3) + ' V and the depletion region widens. Majority carriers are pulled away from the junction; only the few minority carriers drift across, giving a tiny, almost constant reverse saturation current.' : 'No bias: diffusion current and drift current are equal and opposite, so the net current is zero. The barrier V₀ is about 0.7 V for silicon.';
      o.innerHTML = '<div class="oc-eq">V = <b>' + sci(V, 3) + ' V</b> (' + (fwd ? 'forward' : rev ? 'reverse' : 'unbiased') + ') · barrier V_B = V₀ − V = 0.70 − (' + sci(V, 3) + ') = <b>' + sci(VB, 3) + ' V</b> · depletion width relative to unbiased = √(V_B / V₀) = <b>' + sci(rel, 3) + '</b></div><div class="oc-good">' + st + '</div>' +
        '<p class="oc-small">Teaching model for silicon with V₀ = 0.70 V. The forward slider stops at 0.65 V, just below V₀. The relative width √(V_B / V₀) is for an abrupt junction (enrichment, beyond CBSE 2025-26); the board needs only “narrower in forward bias, wider in reverse bias”. The potential graph uses 24 px per volt, so the 0.7 V barrier looks small beside a 5.7 V reverse barrier.</p>';
    }
  };

  /* 4 · diode I-V characteristic (teaching curve) */
  var VKN = { Si: 0.7, Ge: 0.3 }, RF = 10, SM = 0.03;
  function sp(x) { return x > 30 ? x : Math.log(1 + Math.exp(x)); }
  function diodeI(V, vk, ir) { if (V >= 0) return SM / RF * (sp((V - vk) / SM) - sp(-vk / SM)); return -ir * 1e-6 * (1 - Math.exp(V / 0.05)); }
  function diodeG(V, vk, ir) { if (V >= 0) return 1 / RF / (1 + Math.exp(-(V - vk) / SM)); return ir * 1e-6 / 0.05 * Math.exp(V / 0.05); }
  SIM.iv = {
    html: function () { return '<div class="oc-ctl"><label>Diode</label>' + pills('imat', [['Si', 'Silicon, knee 0.7 V'], ['Ge', 'Germanium, knee 0.3 V']], S.imat, 'or') + '</div>' + slider('iV', 'voltage across the diode V (V)', -10, 1, 0.05) + slider('iIr', 'reverse saturation current I_r (μA)', 1, 10, 1) + canvas('cv-i', 330) + '<div class="oc-out" id="o-i"></div><h3 class="oc-sub" style="margin-top:14px">Diode in a circuit: battery E and resistor R</h3>' + slider('iE', 'battery E (V): positive forward-biases the diode', -10, 10, 0.5) + slider('iR', 'resistor R (Ω)', 100, 1000, 10) + '<div class="oc-out" id="o-i2"></div>'; },
    update: function () {
      var o = outEl('#o-i'), o2 = outEl('#o-i2'), C = ctx2d('cv-i'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, vk = VKN[S.imat], ir = S.iIr, V = S.iV, I = diodeI(V, vk, ir), i;
      var xl = 44, xr = W - 14, xz = xl + (xr - xl) * 0.52, yz = 196, hf = 150, hr = 104, fmax = 0.05, rmax = 10e-6;
      function XV(v) { return v >= 0 ? xz + v / 1 * (xr - xz) : xz + v / 10 * (xz - xl); }
      function YI(a) { return a >= 0 ? yz - Math.min(a / fmax, 1.06) * hf : yz + Math.min(-a / rmax, 1.06) * hr; }
      line(g, xl, yz, xr, yz, '#14213d', 1.5); line(g, xz, yz - hf - 10, xz, yz + hr + 8, '#14213d', 1.5);
      for (i = 10; i <= 50; i += 10) { line(g, xz - 4, YI(i / 1000), xz + 4, YI(i / 1000), '#14213d', 1); lab(g, i + ' mA', xz - 7, YI(i / 1000) + 4, '#5b6785', 'right', '10px sans-serif'); line(g, xz + 4, YI(i / 1000), xr, YI(i / 1000), '#eef1f8', 1); }
      for (i = 2; i <= 10; i += 4) { line(g, xz - 4, YI(-i * 1e-6), xz + 4, YI(-i * 1e-6), '#14213d', 1); lab(g, '−' + i + ' μA', xz - 7, YI(-i * 1e-6) + 4, '#5b6785', 'right', '10px sans-serif'); }
      [-10, -5].forEach(function (v) { line(g, XV(v), yz - 4, XV(v), yz + 4, '#14213d', 1); lab(g, String(v).replace('-', '−') + ' V', XV(v), yz - 8, '#5b6785', 'center', '10px sans-serif'); });
      [0.5, 1].forEach(function (v) { line(g, XV(v), yz - 4, XV(v), yz + 4, '#14213d', 1); lab(g, v + ' V', XV(v), yz + 16, '#5b6785', 'center', '10px sans-serif'); });
      g.strokeStyle = '#2a6be0'; g.lineWidth = 3; g.beginPath(); var first = true;
      for (i = -10; i <= 1.0001; i += (i < 0 ? 0.05 : 0.005)) { var vv = Math.min(i, 1), cx = XV(vv), cy = YI(diodeI(vv, vk, ir)); if (first) { g.moveTo(cx, cy); first = false; } else g.lineTo(cx, cy); } g.stroke();
      line(g, XV(vk), yz, XV(vk), YI(diodeI(vk, vk, ir)), '#1a8f5a', 1, [4, 3]); lab(g, 'knee V_k = ' + vk + ' V', XV(vk) - 4, yz + 30, '#1a8f5a', 'right', '10px sans-serif');
      lab(g, 'forward bias: mA scale (clipped at 50 mA)', xr, 16, '#2a6be0', 'right', 'bold 10px sans-serif'); lab(g, 'reverse bias: μA scale', xl, H - 6, '#5b6785', 'left', 'bold 10px sans-serif'); lab(g, 'V', xr, yz - 6, '#5b6785', 'right', '11px sans-serif'); lab(g, 'I', xz + 8, yz - hf - 4, '#5b6785', 'left', '11px sans-serif');
      var px = XV(V), py = YI(I); line(g, px, yz, px, py, '#e5484d', 1, [3, 3]); dot(g, px, py, '#e5484d', 6);
      var Ia = Math.abs(I), Rdc = Ia > 1e-15 && Math.abs(V) > 1e-9 ? V / I : NaN, G = diodeG(V, vk, ir), rd = 1 / G, fw = V > 0.0001, rv = V < -0.0001;
      var Itxt = Ia >= 1e-3 ? sci(Ia * 1000, 3) + ' mA' : sci(Ia * 1e6, 3) + ' μA';
      o.innerHTML = '<div class="oc-eq">' + esc(S.imat) + ' diode at V = <b>' + sci(V, 3) + ' V</b> (' + (fw ? 'forward' : rv ? 'reverse' : 'unbiased') + ') → I = <b>' + (rv ? '−' : '') + Itxt + '</b> · static R = V/I = <b>' + (isNaN(Rdc) ? '–' : sci(Rdc, 3) + ' Ω') + '</b> · dynamic r_d = ΔV/ΔI = <b>' + (rd > 1e9 ? '> 10⁹ Ω' : sci(rd, 3) + ' Ω') + '</b></div>' +
        '<div class="oc-good">' + (fw ? (V < vk * 0.85 ? 'Forward bias but still below the knee V_k = ' + vk + ' V: the current is small, because the barrier has not yet been overcome.' : 'Forward bias at or above the knee: the current is in milliamperes and rises steeply, so r_d is small (about 20 Ω at the knee, falling towards ' + RF + ' Ω well above it, in this model).') : rv ? 'Reverse bias: only the reverse saturation current of minority carriers flows, about ' + ir + ' μA here, and it hardly changes with V. R and r_d are huge. Compare with forward bias, where the current is a thousand times larger.' : 'V = 0: no current. The unbiased junction is in balance.') + '</div>' +
        '<p class="oc-small">Teaching curve, not a measurement: below the knee almost nothing flows, above it the current rises with a forward resistance of about 10 Ω (smoothed over 0.03 V), and in reverse the current rises to −I_r within about 0.1 V and stays there. Textbooks draw the forward half in mA and the reverse half in μA, as here, so the two halves use different current scales. The reverse current is set by the slider and is far smaller in many real silicon diodes. Breakdown is not drawn. The ideal-diode (Shockley) equation is enrichment, beyond CBSE 2025-26.</p>';
      if (o2) {
        var E = S.iE, R = S.iR, Ic = (E - vk) / R, wk = E > vk;
        o2.innerHTML = '<div class="oc-eq">E = ' + sci(E, 3) + ' V, R = ' + R + ' Ω, ' + esc(S.imat) + ' diode (V_k = ' + vk + ' V): ' + (wk ? 'forward biased and conducting → I = (E − V_k)/R = (' + sci(E, 3) + ' − ' + vk + ') / ' + R + ' = <b>' + sci(Ic * 1000, 3) + ' mA</b>' : E > 0 ? 'forward biased, but E ≤ V_k, so the diode does not conduct → I ≈ <b>0</b>' : 'reverse biased (the n side is at the higher potential) → I ≈ <b>0</b> (only the few μA of reverse saturation current)') + '</div>' +
          '<p class="oc-small">Constant-drop model: a conducting diode keeps V_k across it. Check with 2023-24 Q29 (i): E = 3.5 V, V_k = 0.5 V and R = 100 Ω give 30 mA.</p>';
      }
    }
  };

  /* 5 · rectifier */
  SIM.rect = {
    html: function () {
      var full = S.rtype === 'full';
      return '<div class="oc-ctl"><label>Rectifier</label>' + pills('rtype', [['half', 'Half-wave (1 diode)'], ['full', 'Full-wave (centre tap, 2 diodes)']], S.rtype, 'or') + '</div><div class="oc-ctl"><label>Diode</label>' + pills('rdiode', [['ideal', 'Ideal (no drop)'], ['si', 'Silicon (0.7 V drop)']], S.rdiode) + '</div><div class="oc-ctl"><label>Filter</label>' + pills('rfil', [[0, 'No filter'], [1, 'Capacitor filter']], S.rfil) + '</div>' +
        slider('rV', full ? 'peak voltage of each half of the secondary with the tap in the middle (V)' : 'peak input voltage (V)', 2, 24, 1) + slider('rf', 'input frequency f (Hz)', 25, 100, 5) + (full ? slider('rtap', 'D1 share of the winding (0.5 = centre)', 0.3, 0.7, 0.05) : '') + (S.rfil ? slider('rtau', 'filter time constant RC (ms)', 5, 100, 5) : '') + canvas('cv-r', 440) + '<div class="oc-out" id="o-r"></div>';
    },
    update: function () {
      var o = outEl('#o-r'), C = ctx2d('cv-r'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, full = S.rtype === 'full', Vd = S.rdiode === 'si' ? 0.7 : 0, f = S.rf, Tp = 1 / f, tmax = 3 * Tp, Vh = S.rV, a = full ? S.rtap : 1, P1 = full ? 2 * Vh * a : Vh, P2 = full ? 2 * Vh * (1 - a) : 0, i;
      var ymax = Math.max(P1, P2, 1), k = 74 / ymax, xl = 46, xw = W - 62, cy = 112, zo = 396, N = 720, dt = tmax / N, w = 2 * Math.PI * f;
      function X(t) { return xl + t / tmax * xw; }
      var rect = [], who = [], vc = [], c = 0, tau = S.rtau / 1000;
      for (i = 0; i <= N; i++) { var t = i * dt, s = Math.sin(w * t), r1 = Math.max(P1 * s - Vd, 0), r2 = full ? Math.max(-P2 * s - Vd, 0) : 0, r = r1 + r2; rect.push(r); who.push(r1 > 0 ? 1 : r2 > 0 ? 2 : 0); if (r >= c) c = r; else c *= Math.exp(-dt / tau); vc.push(c); }
      lab(g, full ? 'voltage at the two ends of the secondary, measured from the centre tap' : 'input voltage from the source', 8, 14, '#14213d', 'left', 'bold 11px sans-serif');
      line(g, xl, cy, xl + xw, cy, '#14213d', 1.5); line(g, xl, cy - 78, xl, cy + 78, '#14213d', 1.5);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.2; g.beginPath(); for (i = 0; i <= N; i++) { var y1 = cy - P1 * Math.sin(w * i * dt) * k; if (i) g.lineTo(X(i * dt), y1); else g.moveTo(X(0), y1); } g.stroke();
      if (full) { g.strokeStyle = '#7c3aed'; g.setLineDash([6, 4]); g.beginPath(); for (i = 0; i <= N; i++) { var y2 = cy + P2 * Math.sin(w * i * dt) * k; if (i) g.lineTo(X(i * dt), y2); else g.moveTo(X(0), y2); } g.stroke(); g.setLineDash([]); lab(g, 'D1 end (peak ' + sci(P1, 3) + ' V)', xl + xw, 32, '#2a6be0', 'right', '10px sans-serif'); lab(g, 'D2 end (peak ' + sci(P2, 3) + ' V)', xl + xw, cy + 92, '#7c3aed', 'right', '10px sans-serif'); }
      else lab(g, 'peak ' + sci(P1, 3) + ' V', xl + xw, 32, '#2a6be0', 'right', '10px sans-serif');
      lab(g, 'v (V)', xl + 6, 32, '#5b6785', 'left', '10px sans-serif');
      lab(g, 'output across the load resistor', 8, 232, '#14213d', 'left', 'bold 11px sans-serif');
      line(g, xl, zo, xl + xw, zo, '#14213d', 1.5); line(g, xl, zo - 160, xl, zo, '#14213d', 1.5);
      for (i = 0; i < N; i++) { if (!rect[i] && !rect[i + 1]) continue; g.fillStyle = who[i + 1] === 2 ? 'rgba(124,58,237,.25)' : 'rgba(42,107,224,.25)'; g.fillRect(X(i * dt), zo - Math.max(rect[i], rect[i + 1]) * k, Math.max(1, xw / N + 0.6), Math.max(rect[i], rect[i + 1]) * k); }
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); for (i = 0; i <= N; i++) { if (i) g.lineTo(X(i * dt), zo - rect[i] * k); else g.moveTo(X(0), zo - rect[0] * k); } g.stroke();
      if (S.rfil) { g.strokeStyle = '#ff6b0a'; g.lineWidth = 2.6; g.beginPath(); for (i = 0; i <= N; i++) { if (i) g.lineTo(X(i * dt), zo - vc[i] * k); else g.moveTo(X(0), zo - vc[0] * k); } g.stroke(); lab(g, 'orange: with capacitor filter', xl + xw, zo - 148, '#c2410c', 'right', '10px sans-serif'); }
      lab(g, 'output (V)', xl + 6, zo - 146, '#5b6785', 'left', '10px sans-serif');
      for (i = 0; i <= 3; i++) { line(g, X(i * Tp), zo, X(i * Tp), zo + 5, '#14213d', 1); lab(g, sci(i * Tp * 1000, 3), X(i * Tp), zo + 17, '#5b6785', 'center', '10px sans-serif'); }
      lab(g, 'time t (ms): three input cycles', xl + xw / 2, H - 6, '#5b6785', 'center', '10px sans-serif');
      var n0 = Math.round(2 * Tp / dt), n1 = Math.min(N, Math.round(3 * Tp / dt)), mean = 0, mx = 0, mn = 1e9, cnt = 0, arr = S.rfil ? vc : rect;
      for (i = n0; i < n1; i++) { mean += arr[i]; mx = Math.max(mx, arr[i]); mn = Math.min(mn, arr[i]); cnt++; } mean /= cnt;
      var peakOut = Math.max.apply(null, rect), fout = full ? 2 * f : f, ideal = Vd === 0 && !S.rfil && (!full || Math.abs(a - 0.5) < 1e-9);
      o.innerHTML = '<div class="oc-eq">Input f = <b>' + f + ' Hz</b> (T = ' + sci(Tp * 1000, 3) + ' ms) → output pulse rate f_out = ' + (full ? '2f' : 'f') + ' = <b>' + fout + ' Hz</b> (pulse period ' + sci(1000 / fout, 3) + ' ms) · peak output = ' + (full ? 'larger section peak' : 'V_s peak') + ' − V_d = ' + sci(Math.max(P1, P2), 3) + ' − ' + sci(Vd, 2) + ' = <b>' + sci(Math.max(P1, P2) - Vd, 3) + ' V</b>' + (full && Math.abs(a - 0.5) > 1e-9 ? ' (the other diode gives ' + sci(Math.min(P1, P2) - Vd, 3) + ' V)' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Mean output over the last input cycle = <b>' + sci(mean, 3) + ' V</b>' + (ideal ? ' · check (enrichment): ' + (full ? '2V₀/π = 2 × ' + sci(Vh, 3) + ' / π' : 'V₀/π = ' + sci(Vh, 3) + ' / π') + ' = ' + sci((full ? 2 : 1) * Vh / Math.PI, 3) + ' V' : '') + (S.rfil ? ' · ripple (peak to peak) in that cycle = <b>' + sci(mx - mn, 3) + ' V</b>' : '') + '</div>' +
        '<div class="oc-good">' + (full ? 'D₁ conducts while its end is positive (blue humps) and D₂ while the other end is positive (violet humps). The current through the load always flows the same way, and there are two humps per input cycle, so the output frequency is doubled.' + (Math.abs(a - 0.5) > 1e-9 ? ' The tap is off centre, so the section that has fewer turns gives the smaller hump (2024-25 Q22 (II)).' : '') : 'The diode conducts only while the input is positive (forward bias) and blocks the negative half cycle, so there is one hump per input cycle and the output frequency equals the input frequency.') + (S.rfil ? ' The capacitor charges to each peak and discharges through the load between peaks; a larger RC gives a flatter output.' : ' The output is pulsating DC. Turn on the filter to smooth it.') + '</div>' +
        '<p class="oc-small">Teaching model. Each conducting diode drops 0 V (ideal) or 0.7 V (silicon), and the load takes the rest. The capacitor filter is in NCERT and in 2024-25 Q22, though the syllabus text lists only the rectifier; the mean-value check is enrichment, beyond CBSE 2025-26. Both graphs share one vertical scale. A bridge rectifier (four diodes) is not drawn.</p>';
    }
  };

  /* 6 · logic gates (enrichment) */
  function gateOut(gt, a, b) { return gt === 'AND' ? a & b : gt === 'OR' ? a | b : gt === 'NOT' ? 1 - a : gt === 'NAND' ? 1 - (a & b) : 1 - (a | b); }
  SIM.gates = {
    html: function () { return '<div class="oc-ctl"><label>Gate</label>' + pills('gg', [['AND', 'AND'], ['OR', 'OR'], ['NOT', 'NOT'], ['NAND', 'NAND'], ['NOR', 'NOR']], S.gg, 'or') + '</div><div class="oc-ctl"><label>Input A</label>' + pills('gA', [[0, 'A = 0'], [1, 'A = 1']], S.gA) + '</div>' + (S.gg === 'NOT' ? '' : '<div class="oc-ctl"><label>Input B</label>' + pills('gB', [[0, 'B = 0'], [1, 'B = 1']], S.gB) + '</div>') + canvas('cv-g', 170) + '<div class="oc-out" id="o-g"></div>'; },
    update: function () {
      var o = outEl('#o-g'), C = ctx2d('cv-g'); if (!o || !C) return;
      var g = C.g, W = C.w, gt = S.gg, A = S.gA, B = S.gB, two = gt !== 'NOT', Y = gateOut(gt, A, B), gw = 90, gh = 70, x = W / 2 - gw / 2 - 10, y = 50, bub = gt === 'NAND' || gt === 'NOR' || gt === 'NOT', col = function (v) { return v ? '#1a8f5a' : '#9aa6c4'; };
      var ya = two ? y + gh * 0.3 : y + gh / 2, yb = y + gh * 0.7, xo = x + gw + (bub ? 10 : 0);
      g.lineWidth = 2.5; g.strokeStyle = col(A); g.beginPath(); g.moveTo(24, ya); g.lineTo(x + (gt === 'OR' || gt === 'NOR' ? 8 : 0), ya); g.stroke(); lab(g, 'A = ' + A, 22, ya - 7, col(A), 'left', 'bold 12px sans-serif');
      if (two) { g.strokeStyle = col(B); g.beginPath(); g.moveTo(24, yb); g.lineTo(x + (gt === 'OR' || gt === 'NOR' ? 8 : 0), yb); g.stroke(); lab(g, 'B = ' + B, 22, yb + 16, col(B), 'left', 'bold 12px sans-serif'); }
      g.beginPath();
      if (gt === 'AND' || gt === 'NAND') { g.moveTo(x, y); g.lineTo(x + gw * 0.5, y); g.arc(x + gw * 0.5, y + gh / 2, gh / 2, -Math.PI / 2, Math.PI / 2); g.lineTo(x, y + gh); g.closePath(); }
      else if (gt === 'OR' || gt === 'NOR') { g.moveTo(x, y); g.quadraticCurveTo(x + gw * 0.7, y, x + gw, y + gh / 2); g.quadraticCurveTo(x + gw * 0.7, y + gh, x, y + gh); g.quadraticCurveTo(x + gw * 0.25, y + gh / 2, x, y); }
      else { g.moveTo(x, y); g.lineTo(x + gw, y + gh / 2); g.lineTo(x, y + gh); g.closePath(); }
      g.fillStyle = '#f6f8fd'; g.fill(); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.stroke();
      if (bub) { g.beginPath(); g.arc(x + gw + 5, y + gh / 2, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); g.stroke(); }
      g.strokeStyle = col(Y); g.lineWidth = 2.5; g.beginPath(); g.moveTo(xo, y + gh / 2); g.lineTo(Math.min(W - 70, xo + 70), y + gh / 2); g.stroke(); lab(g, 'Y = ' + Y, Math.min(W - 66, xo + 76), y + gh / 2 + 5, col(Y), 'left', 'bold 14px sans-serif');
      lab(g, gt + ' gate' + (bub && gt !== 'NOT' ? ' (the small circle means NOT)' : ''), W / 2, 150, '#5b6785', 'center', '11px sans-serif');
      var rows = two ? [[0, 0], [0, 1], [1, 0], [1, 1]] : [[0], [1]];
      var tbl = '<table class="oc-tbl" style="max-width:260px"><tr><th>A</th>' + (two ? '<th>B</th>' : '') + '<th>Y</th></tr>' + rows.map(function (r) { var yy = gateOut(gt, r[0], r[1] || 0), on = r[0] === A && (!two || r[1] === B); return '<tr' + (on ? ' style="background:#fff1e4;font-weight:700"' : '') + '><td>' + r[0] + '</td>' + (two ? '<td>' + r[1] + '</td>' : '') + '<td>' + yy + '</td></tr>'; }).join('') + '</table>';
      var expl = { AND: 'AND: Y = 1 only when both inputs are 1.', OR: 'OR: Y = 1 when at least one input is 1.', NOT: 'NOT: the output is the opposite of the input.', NAND: 'NAND: AND followed by NOT, so Y = 0 only when both inputs are 1. It is a universal gate.', NOR: 'NOR: OR followed by NOT, so Y = 1 only when both inputs are 0.' };
      o.innerHTML = '<div class="oc-eq">' + (two ? 'A = ' + A + ', B = ' + B : 'A = ' + A) + ' → ' + gt + ' → Y = <b>' + Y + '</b></div><div class="oc-scroll" style="margin-top:8px">' + tbl + '</div><div class="oc-good">' + expl[gt] + '</div><p class="oc-small">Enrichment, beyond CBSE 2025-26: logic gates are not in the official syllabus text but are asked in JEE Main. Positive logic: 1 is the higher voltage. Green wire: 1, grey wire: 0. NOT from a NAND: tie both inputs together, Y = NOT(A · A) = NOT A.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Semiconductor Electronics';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Semiconductor Electronics is Unit IX, Electronic Devices, on its own: CBSE gives it ' + (ANA ? ANA.unit : 7) + ' marks. The chapter is one story: a crystal with a gap, doped to give carriers, joined into a junction that conducts one way, and used to rectify. Learn the story in that order, then the formulas. Topics 7 and 8 (special-purpose diodes and logic gates) are enrichment, beyond CBSE 2025-26, but JEE Main asks about them.</p>' +
      '<ol class="oc-steps"><li><b>Bands.</b> Conductor, semiconductor, insulator by the size of the gap. Use the bands lab: heat the crystal and shine photons on it.</li>' +
      '<li><b>Pure and doped crystals.</b> Electrons and holes, then n-type and p-type. Use the doping lab and check that more electrons means fewer holes.</li>' +
      '<li><b>The p-n junction.</b> Depletion region and barrier potential. Use the junction lab and slide the bias both ways.</li>' +
      '<li><b>I–V characteristic.</b> Forward knee, reverse trickle, and the current in a battery-and-resistor circuit with a diode.</li>' +
      '<li><b>Rectifier.</b> Half-wave and full-wave waveforms, the output frequency, a shifted centre tap and a filter.</li>' +
      '<li><b>Enrichment.</b> Zener, LED and photodiode, then logic gates, if you are preparing for JEE.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['E_g < 3 eV', 'semiconductor gap; insulators have a bigger gap, conductors none'], ['n_e n_h = n_i²', 'electrons times holes is fixed at one temperature'], ['I = I_e + I_h', 'both carriers carry current'], ['V_B = V₀ − V_f', 'barrier in forward bias; in reverse bias it rises to V₀ + V_r'], ['I = (E − V_k) / R', 'series circuit with a forward diode'], ['f_out = 2 f_in', 'full-wave rectifier output frequency; a half-wave rectifier gives f_in']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + ocTex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Diagrams and one-line reasons</h3><p>Board questions on this chapter lean on band diagrams, doping, the depletion region under bias, the I–V characteristic and rectifier circuits and waveforms. See the Past papers tab for the exact questions. Draw the diagram first and label the polarity.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Circuit and gate problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Tagged topics include Zener and clipper circuits, NAND gate combinations and logic-gate outputs, so enrichment topics 7 and 8 are worth your time.' : 'Diode circuits, Zener regulators and logic gates.') + '</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Conductor, semiconductor and insulator side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Conductor</th><th>Semiconductor</th><th>Insulator</th></tr>' +
      [['Energy gap', 'zero (bands overlap or partly filled)', 'below 3 eV (Si 1.1, Ge 0.67)', 'above 3 eV (diamond 5.4)'], ['Effect of heating', 'resistance rises', 'resistance falls', 'almost no carriers at any ordinary temperature'], ['Free carriers', 'electrons, always', 'electrons and holes, few', 'almost none']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td><td>' + rich(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Forward and reverse bias side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Forward bias</th><th>Reverse bias</th></tr>' +
      [['Connection', 'p to +, n to −', 'p to −, n to +'], ['Barrier', 'lowered: V₀ − V', 'raised: V₀ + V'], ['Depletion region', 'narrower', 'wider'], ['Current', 'mA, rises steeply above the knee', 'a few μA, nearly constant (minority carriers)'], ['Resistance', 'low', 'very high']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and values used</h3><div class="oc-grid oc-g4">' + [['Silicon', 'E_g 1.1 eV, knee about 0.7 V, n_i 1.5 × 10¹⁶ per m³'], ['Germanium', 'E_g 0.67 eV, knee about 0.3 V'], ['Constants', 'h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C, k = 1.38 × 10⁻²³ J/K'], ['Photon energy', 'hc = 1243 eV nm (enrichment)']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + esc(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 14 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question against their answer keys, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Unit IX, Electronic Devices (this chapter alone)</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 14 per paper, not counting internal-choice alternatives (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Semiconductor Electronics questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 14 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) are the internal-choice alternative and are not counted in the marks per paper. The 2022-23 Q35 case study is about the LED, so parts of it are enrichment, but its alternative part asks for the diode I–V characteristic. The 2022-23 Q3 graph question (copper, germanium, nichrome) is tagged to Chapter 3. The 2021-22 Term 2 paper did contain questions on this chapter, but it is not tagged here: the tagging covers the three CBSE sample papers 2022-23 to 2024-25, and the 2025-26 paper continues the 2024-25 scheme. Answers quoted come from the official marking schemes.</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['The diode as a rectifier: circuit, output waveform and frequency', '2023-24 Q17; 2024-25 Q22.'], ['The p-n junction under bias: barrier, depletion width and I–V behaviour', '2022-23 Q23 (OR) and Q35 (OR); 2023-24 Q29; 2024-25 Q25.'], ['Doping and the carriers it creates, and the p-type band diagram', '2022-23 Q16; 2024-25 Q11 and Q25.'], ['Behaviour of a pure semiconductor on heating', '2022-23 Q23.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">Check the table above for the exact wording. Every sample paper carried 7 marks from this chapter.</p>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Semiconductor Electronics across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Semiconductor Electronics practice.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Clear diagrams with the polarity marked earn most of the marks in this chapter.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Energy band diagrams of a conductor, a semiconductor and an insulator, with E_g marked (qualitative).', 'Intrinsic and extrinsic semiconductors: n-type with donors, p-type with acceptors, and the p-type band diagram at 0 K and at room temperature.', 'How the depletion region and the barrier potential form in a p-n junction.', 'Forward and reverse bias: the polarity, the change in barrier and depletion width, and the V–I characteristic with the knee and the reverse saturation current.', 'The current in a series circuit with a forward diode, I = (E − V_k)/R, and how to decide which diode is reverse biased.', 'The half-wave and full-wave rectifier circuits, the output waveforms, and the output frequency (f and 2f).', 'The capacitor filter: why it smooths the output.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Label p and n, the + and − of the battery, and the direction of the current in every circuit you draw.', 'For the V–I graph, label both axes, mark the knee voltage, and show the reverse current on its own (μA) scale.', 'Draw the rectifier output waveform directly under the input, with matching time axes.', 'In a band diagram label E_C, E_V and the donor or acceptor level, and show the electrons or holes.', 'State the reason in one line: for example “reverse bias widens the depletion region, so only minority carriers drift”.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Decide first which diodes are forward biased: compare the potentials at the ends.', 'For an ideal diode treat it as a wire (forward) or a gap (reverse), then solve the resistor circuit.', 'For a Zener circuit: I_R = (V_in − V_Z)/R_s, then I_Z = I_R − I_L (enrichment).', 'For gate networks, write the output of each gate in order; NAND alone builds every other gate (enrichment).', 'Use n_e n_h = n_i² for doped crystals.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 3: bands, pure and doped crystals. Bands and doping labs. Draw the three band diagrams and both doped-crystal band diagrams from memory.'], ['Days 4 to 7', 'Topics 4 to 6: the junction, the I–V curve and the rectifier. Junction, I–V and rectifier labs. Write the I–V characteristic and the full-wave circuit with its waveform from memory, then do the past-paper questions. Topics 7 and 8 are enrichment: read them last, mainly for JEE.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? ocTex(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function subs(h) { return h.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); }
  function outEl(sel) { var el = $(sel); if (!el) return null; return { set innerHTML(h) { el.innerHTML = subs(h); } }; }
  var RER = ['rtype', 'rfil', 'gg'];
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
