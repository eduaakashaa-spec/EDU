/* Chemistry Studio · Chapter 2 · Electrochemistry (members).
   Topics, formula sheet, eight simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Chemistry 043, Unit II, 9 marks of 70): redox reactions, EMF of a cell, standard electrode potential, Nernst equation and its application to chemical cells,
   relation between Gibbs energy change and EMF of a cell, conductance in electrolytic solutions, specific and molar conductivity, variations of conductivity with concentration,
   Kohlrausch’s law, electrolysis and laws of electrolysis (elementary idea), dry cell, electrolytic cells and galvanic cells, lead accumulator, fuel cells, corrosion.
   Anything else is labelled enrichment. Constants: F = 96 500 C/mol, R = 8.314 J/(mol K), T = 298 K, 2.303RT/F = 0.059 V, E° and ionic conductivities from the NCERT tables. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  /* formula or reaction through ocTex (KaTeX); chemical symbols are set upright */
  function fx(s, italic) {
    var h = window.ocTex ? window.ocTex(s) : esc(s);
    if (italic || h.charAt(0) !== '<') return h;
    return h.replace(/data-tex="([^"]*)"/, 'data-tex="\\mathrm{$1}"');
  }
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-12) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -2 && p <= 4) s = (+x.toFixed(Math.max(0, d - p))).toString();
    else { var m = x / Math.pow(10, p); s = m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  function sgn(x, d) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(d); }
  function fix(x, d) { return (x < 0 ? '−' : '') + Math.abs(x).toFixed(d); }
  var FARADAY = 96500, NERNST = 0.059;

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'cells', icon: '🔋', name: 'Redox reactions and electrochemical cells',
      idea: 'A redox reaction moves electrons from the species that is oxidised to the one that is reduced. Put the two halves in separate beakers, join them with a wire and a salt bridge, and the electrons are forced through the wire: that is a galvanic (voltaic) cell, which turns chemical energy into electrical energy. The Daniell cell (zinc and copper) is the standard example. An electrolytic cell does the opposite: an outside source drives a reaction that would not go by itself.',
      f: [['Zn(s) → Zn²⁺(aq) + 2e⁻', 'oxidation at the anode of the Daniell cell: zinc loses electrons and the zinc rod gets lighter', 'r'],
        ['Cu²⁺(aq) + 2e⁻ → Cu(s)', 'reduction at the cathode: copper deposits and the copper rod gets heavier', 'r'],
        ['Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'overall Daniell cell reaction: add the half-reactions so that the electrons cancel; atoms and charge must both balance', 'r'],
        ['Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', 'cell notation: anode on the left, cathode on the right, | is a phase boundary and || is the salt bridge', 'r']],
      rules: [['Oxidation is loss of electrons (the oxidation number rises) and reduction is gain of electrons (it falls); balance each half-reaction for atoms and for charge before adding them', 'Make the electrons lost equal the electrons gained; E° is not multiplied when you multiply a half-reaction.'], ['Oxidation happens at the anode and reduction at the cathode (An Ox, Red Cat), in every kind of cell', 'The signs are opposite in the two kinds of cell: in a galvanic cell the anode is negative and the cathode positive; in an electrolytic cell the anode is positive and the cathode negative. The names follow the process, not the sign.'],
        ['Electrons leave the anode, travel through the outside wire and enter the cathode', 'The conventional current runs the other way, from cathode to anode. Electrons never travel through the salt bridge: ions do.'],
        ['In the salt bridge, anions move toward the anode compartment and cations toward the cathode compartment', 'Oxidation makes extra positive ions at the anode and reduction uses them up at the cathode, so the bridge feeds anions to the anode side and cations to the cathode side. Without it each beaker becomes charged and the current stops almost at once.'],
        ['A salt bridge uses a salt whose ions move at nearly equal speeds and do not react with the solutions, such as KCl or KNO₃ in agar', 'KCl cannot be used with Ag⁺ or Pb²⁺ solutions because AgCl or PbCl₂ would precipitate: use KNO₃.'],
        ['The cell diagram has the anode on the left and the cathode on the right, so E°_{cell} = E°_{R} − E°_{L}', 'E° values are always tabulated for reduction, even for the half-cell that is actually oxidised in the cell.']],
      hooks: [['“An Ox, Red Cat”', 'Oxidation at the Anode, Reduction at the Cathode.'], ['“A before C: electrons run Anode to Cathode in the wire”', 'The ions carry the current inside the cell and the salt bridge.']],
      mist: ['Calling the anode positive in a galvanic cell.', 'Drawing electrons moving through the salt bridge or the solution.', 'Writing the cell diagram with the cathode on the left, which reverses the sign of E°_{cell}.'],
      board: 'Draw the cell, label the anode, cathode, direction of electrons and salt-bridge ions, and write the cell representation and the anode reaction (2024-25 Q19 and its visually-challenged version); write the cell for a given reaction (2021-22 Q10).', jee: 'Identify anode and cathode from half-cell data, write the cell notation and overall reaction, and decide spontaneity; the 2026 tagged topics include a spontaneous-cell question.', sim: 'cell' },
    { id: 'epot', icon: '📊', name: 'Electrode potential, the hydrogen electrode and the electrochemical series',
      idea: 'Each half-cell has a tendency to gain electrons, measured as its electrode potential. A single potential cannot be measured, so the standard hydrogen electrode (SHE) is given exactly 0.00 V and every other half-cell is measured against it. Standard values (1 M solutions, gases at 1 bar, 298 K) are tabulated as reduction potentials: that table is the electrochemical series. The EMF of a cell is the difference of two of them.',
      f: [['E°_{cell} = E°_{R} − E°_{L}', 'right (cathode, reduction) minus left (anode, oxidation); both E° values are taken as tabulated for reduction and are never multiplied by the number of electrons'],
        ['2H⁺(aq) + 2e⁻ → H₂(g)', 'the standard hydrogen electrode, Pt | H₂(g, 1 bar) | H⁺(aq, 1 M): E° = 0.00 V fixes the scale', 'r'],
        ['E°_{cell} = 0.34 − (−0.76) = 1.10 V', 'Daniell cell from E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V'],
        ['E°_{cell} > 0', 'the cell reaction as written is spontaneous under standard conditions; if E°_{cell} < 0 the reverse reaction is spontaneous']],
      rules: [['The more positive the E°, the stronger the oxidising agent (the species on the left of the couple); the more negative, the stronger the reducing agent (the species on the right)', 'In the NCERT table F₂ (+2.87 V) is the strongest oxidising agent and Li (−3.05 V) the strongest reducing agent.'],
        ['A metal with a negative E° (Zn, Fe, Mg) releases H₂ from dilute acid; a metal with a positive E° (Cu, Ag) does not', 'Copper does dissolve in nitric acid, but no H₂ is formed: NO₃⁻ is the oxidising agent (E° of NO₃⁻/NO about +0.97 V), not H⁺.'],
        ['A metal displaces from solution any metal with a more positive E°, so Zn displaces Cu²⁺ and Cu displaces Ag⁺', 'The most reactive metals (Na, K, Ca) react with the water first, so they cannot displace other metals from aqueous solution.'],
        ['Do not multiply E° by the number of electrons when you double a half-reaction: E° is an intensive property', 'ΔG° = −nFE° does depend on n, because ΔG° is extensive.'],
        ['E°_{cell} = E°_{R} − E°_{L} always uses two reduction potentials', 'Do not also flip the sign of E°_{L} before subtracting: that flips it twice.']],
      hooks: [['“Right minus Left”', 'E°_{cell} = E°_{R} − E°_{L}: cathode minus anode.'], ['“Bigger E°, bigger appetite for electrons”', 'The higher the E°, the more readily the ion on the left is reduced.']],
      mist: ['Multiplying E° by n when a half-reaction is doubled.', 'Subtracting in the wrong order, so a spontaneous cell shows a negative E°_{cell}.', 'Flipping the sign of E°_{L} and then subtracting as well.'],
      board: 'Use E° values to find E°_{cell}, to name the anode and the cathode, and to say which metal displaces another (2024-25 Q19 and its version for visually-challenged learners; 2023-24 Q16 compares E° of Cu²⁺/Cu with that of H⁺/H₂; 2023-24 Q31 (b) chooses Zn rather than Ni).', jee: 'Spontaneity from an E° table, comparing reducing power, and combining potentials (see the enrichment topic); the 2026 tagged topics include a spontaneous-cell question.', sim: 'series' },
    { id: 'nernst', icon: '📈', name: 'Nernst equation, Gibbs energy and equilibrium constant',
      idea: 'E° holds only for 1 M solutions. When concentrations change, the EMF changes by the Nernst equation: E falls as products build up and reaches zero when the cell reaches equilibrium (a flat battery). The same E° gives the standard Gibbs energy change and the equilibrium constant, which links electrochemistry to thermodynamics.',
      f: [['E_{cell} = E°_{cell} − (RT / nF) ln Q', 'Nernst equation at any temperature; Q is the reaction quotient of the cell reaction'],
        ['E_{cell} = E°_{cell} − (0.059 / n) log Q', 'at 298 K (R = 8.314, F = 96 500, so 2.303RT/F = 0.059 V): the form used in problems'],
        ['Q = [Zn²⁺] / [Cu²⁺]', 'for Zn + Cu²⁺ → Zn²⁺ + Cu: products on top, reactants below, solids left out, each concentration raised to its coefficient'],
        ['ΔG° = −nFE°_{cell}', 'standard Gibbs energy change in J per mole of reaction as written; F = 96 500 C/mol; ΔG° < 0 for a spontaneous cell'],
        ['ΔG = −nFE_{cell}', 'Gibbs energy change at the actual concentrations'],
        ['ΔG° = −RT ln K = −2.303 RT log K', 'link with the equilibrium constant K of the cell reaction'],
        ['log K = n E°_{cell} / 0.059', 'at 298 K; E_{cell} = 0 when the cell reaches equilibrium (Q = K)'],
        ['w_{max} = nFE_{cell}', 'maximum electrical work, in joule per mole of reaction, which equals −ΔG'],
        ['E(H⁺/H₂) = −0.059 pH', 'a hydrogen electrode with H₂ at 1 bar at 298 K: E = 0 − 0.059 log (1 / [H⁺])'],
        ['E_{cell} = (0.059 / n) log (C₂ / C₁)', 'enrichment, beyond CBSE 2025-26: concentration cell with identical electrodes and C₂ > C₁, so E°_{cell} = 0']],
      rules: [['In Q, products go on top and reactants at the bottom, each raised to its stoichiometric coefficient; solids, liquids and water are left out', 'Gases enter as partial pressures in bar. For 2Al + 3Cd²⁺ → 2Al³⁺ + 3Cd the quotient is [Al³⁺]² / [Cd²⁺]³.'],
        ['Use n for the whole balanced equation (total electrons transferred), not for one half-reaction', 'For 2Al + 3Cd²⁺ the electrons cancel as 2 × 3 = 3 × 2, so n = 6 (2021-22 Q10).'],
        ['More reactant (or less product) raises E; more product lowers it. At equilibrium E = 0', 'The effect is small: a tenfold change in concentration changes E by only 0.059/n volt, so E stays close to E° unless the concentrations are extreme.'],
        ['E° > 0 means ΔG° < 0 and K > 1; E° < 0 means K < 1', 'E° gives the direction only at 1 M. A cell with a slightly negative E° can still run forward if Q is small enough to make E positive.'],
        ['With log use 0.059/n; with ln use RT/nF, where RT/F = 0.0257 V at 298 K', 'Do not mix them: 2.303 × 0.0257 = 0.059.'],
        ['Keep the units straight in ΔG° = −nFE°: E in volt and F in C/mol give joule', 'Convert at the end: −2 × 96 500 × 1.10 = −212 300 J = −212.3 kJ per mole of reaction.']],
      hooks: [['“Q up, E down”', 'As products build up Q rises and E falls to zero at equilibrium.'], ['“Negative ΔG, positive E”', 'ΔG° = −nFE° flips the sign.'], ['“0.059 over n, minus log Q”', 'E = E° − (0.059/n) log Q.']],
      mist: ['Putting reactants on top in Q, which flips the sign of the correction.', 'Using n of one half-reaction instead of the total electrons.', 'Mixing joule and kilojoule in ΔG° = −nFE°.'],
      board: 'Nernst numericals for a cell reaction (2021-22 Q10: about 1.27 V), the pH from a hydrogen electrode (2022-23 Q33), ΔG° from E°_{cell} (2022-23 Q33 OR), the standard EMF from K (2024-25 Q28) and the work from a cell (2023-24 Q30).', jee: 'Nernst problems with changed concentrations or pH, finding E° or K from log K, ΔG from E and fuel-cell work; the 2026 tagged topics include the Nernst equation with the reaction quotient and with an Ag⁺ concentration.', sim: 'nernst' },
    { id: 'cond', icon: '💧', name: 'Conductance and molar conductivity: variation with concentration',
      idea: 'A solution conducts by the movement of ions, so its conductance depends on how many ions there are and how fast they move. Conductivity κ is the conductance of a 1 cm cube of solution. Molar conductivity Λ_m is the conductivity per mole of electrolyte, which lets solutions of different concentrations be compared. On dilution κ falls (fewer ions in each cm³) but Λ_m rises (the ions interfere less, and a weak electrolyte ionises more).',
      f: [['G = 1 / R', 'conductance in siemens (S = Ω⁻¹) is the reciprocal of the resistance'],
        ['κ = G* / R', 'conductivity from the cell constant G* = l / A (cm⁻¹) and the measured resistance R; the unit is S cm⁻¹ (S m⁻¹ in SI, and 1 S cm⁻¹ = 100 S m⁻¹)'],
        ['κ = 1 / ρ', 'conductivity is the reciprocal of the resistivity ρ, since R = ρ l / A'],
        ['Λ_m = κ × 1000 / c', 'molar conductivity in S cm² mol⁻¹ with κ in S cm⁻¹ and c in mol/L; in SI Λ_m = κ / c with c in mol m⁻³, and 1 S m² mol⁻¹ = 10⁴ S cm² mol⁻¹'],
        ['κ = Λ_m c / 1000', 'conductivity from molar conductivity: shows why κ falls on dilution even though Λ_m rises'],
        ['Λ_m = Λ°_m − A √c', 'strong electrolytes: Λ_m against √c is a straight line whose intercept is the limiting value Λ°_m. A depends on the solvent, the temperature and the type of electrolyte (1-1 such as NaCl, 2-1 such as CaCl₂, 2-2 such as MgSO₄)']],
      rules: [['Conductivity κ falls on dilution but molar conductivity Λ_m rises', 'κ falls because there are fewer ions per cm³; Λ_m rises because one mole is always counted and the ions are further apart (strong electrolyte) or more of the electrolyte ionises (weak electrolyte).'],
        ['A strong electrolyte shows a slow, nearly straight rise of Λ_m against √c; a weak electrolyte shows a steep rise at low concentration', 'The graph of a weak electrolyte does not become a straight line, so Λ°_m cannot be found by extrapolation: use Kohlrausch’s law.'],
        ['Electrolytes conduct better when heated; metals conduct worse', 'Ions move faster and (for a weak electrolyte) ionise more as the temperature rises, whereas the lattice vibrations of a hot metal obstruct its electrons. This is why a conductivity cell is kept in a thermostat.'],
        ['Check units before using Λ_m = κ × 1000 / c: κ in S cm⁻¹ and c in mol/L give S cm² mol⁻¹', 'In SI use κ in S m⁻¹ and c in mol m⁻³ (1 M = 1000 mol m⁻³) to get S m² mol⁻¹; the two units differ by a factor of 10⁴.'],
        ['Conductivity cells use alternating current', 'Direct current would discharge ions at the electrodes and change the solution, so the resistance would drift.']],
      hooks: [['“κ for the cube, Λ_m for the mole”', 'Conductivity is per cm³; molar conductivity is per mole.'], ['“Dilute: κ down, Λ_m up”', 'The two move in opposite directions.'], ['“Strong: a gentle line; weak: a cliff”', 'Λ_m against √c.']],
      mist: ['Mixing S m⁻¹ with mol/L, which puts the answer out by a factor of 10² or 10³.', 'Saying conductivity increases on dilution.', 'Extrapolating the graph of a weak electrolyte to find Λ°_m.'],
      board: 'Pick the strong electrolyte from the change of Λ_m on dilution and sketch the graphs (2021-22 Q2); the solution of highest conductivity (2023-24 Q1); κ from a cell constant and resistance (2023-24 Q23 (c)); the equation for strong electrolytes (2024-25 Q14).', jee: 'κ, Λ_m and cell-constant numericals with careful units; the trend of κ and Λ_m on dilution for strong and weak electrolytes.', sim: 'cond' },
    { id: 'kohl', icon: '🧮', name: 'Kohlrausch’s law and its applications',
      idea: 'At infinite dilution the ions do not interfere with each other, so each ion contributes a fixed amount to the limiting molar conductivity, whichever ion it is paired with. Kohlrausch’s law of independent migration of ions turns a table of ionic values into Λ°_m for any salt, and it is the only way to find Λ°_m of a weak electrolyte. With Λ°_m known, the degree of dissociation follows from α = Λ_m / Λ°_m.',
      f: [['Λ°_m = ν₊ λ°₊ + ν₋ λ°₋', 'Kohlrausch’s law: ν₊ and ν₋ are the numbers of cations and anions in the formula and λ° are the limiting ionic molar conductivities in S cm² mol⁻¹'],
        ['Λ°_m(MgCl₂) = λ°(Mg²⁺) + 2 λ°(Cl⁻)', '= 106.0 + 2 × 76.3 = 258.6 S cm² mol⁻¹; the 2023-24 paper runs this backwards to find λ°(Cl⁻) = 76.3'],
        ['Λ°_m(Al₂(SO₄)₃) = 2 λ°(Al³⁺) + 3 λ°(SO₄²⁻)', 'the expression asked in 2024-25 Q22 (b)'],
        ['Λ°_m(HAc) = Λ°_m(HCl) + Λ°_m(NaAc) − Λ°_m(NaCl)', 'with HAc = CH₃COOH and NaAc = CH₃COONa: 425.9 + 91.0 − 126.4 = 390.5 S cm² mol⁻¹ with the NCERT ionic values, so Λ°_m of a weak electrolyte comes from three strong ones'],
        ['α = Λ_m / Λ°_m', 'degree of dissociation (ionisation) of a weak electrolyte at concentration c'],
        ['K_a = c α² / (1 − α)', 'enrichment, beyond CBSE 2025-26: dissociation constant of a weak acid from conductance data (Ostwald’s dilution law)']],
      rules: [['Λ°_m of a salt is the sum of the limiting conductivities of its ions, each counted as many times as it appears in the formula', 'The ionic values are per mole of the ion, so Mg²⁺ is 106.0 and MgCl₂ is 106.0 + 2 × 76.3. If a table gives values per equivalent, multiply by the charge first.'],
        ['You cannot find Λ°_m of a weak electrolyte by extrapolation; use three strong electrolytes so that the unwanted ions cancel', 'For CH₃COOH take HCl + CH₃COONa − NaCl: Cl⁻ and Na⁺ cancel and H⁺ + CH₃COO⁻ is left.'],
        ['H⁺ has a much higher ionic conductivity (349.6) than other cations such as Na⁺ (50.1)', 'The reason (proton hopping between water molecules) is enrichment, beyond CBSE 2025-26; for the board just use the table value.'],
        ['α = Λ_m / Λ°_m is for weak electrolytes, with Λ_m measured at the concentration in question', 'A strong electrolyte is already completely dissociated; its Λ_m is below Λ°_m only because of attractions between the ions.']],
      hooks: [['“Ions are independent at infinite dilution”', 'so just add up the ionic values.'], ['“Add what you want, subtract what you don’t”', 'For CH₃COOH: HCl + CH₃COONa − NaCl.']],
      mist: ['Forgetting the coefficient, such as 2 λ°(Cl⁻) in MgCl₂.', 'Adding values in S cm² mol⁻¹ and S m² mol⁻¹ together (a factor of 10⁴).', 'Putting Λ_m at some concentration into the Kohlrausch sum instead of Λ°_m.'],
      board: 'λ° of an ion from a salt value (2023-24 Q23 (b)); Λ°_m of CH₃COOK or of NaCl from other values (2022-23 Q5 and its version for visually-challenged learners); the expression for Λ°_m of Al₂(SO₄)₃ (2024-25 Q22 (b)).', jee: 'Λ°_m from ionic data; α and K_a of a weak acid from Λ_m and Λ°_m (K_a is enrichment); numericals that combine κ, c and Λ_m.', sim: 'kohl' },
    { id: 'elec', icon: '⚡', name: 'Electrolysis and Faraday’s laws',
      idea: 'In an electrolytic cell an outside source forces a reaction that would not go by itself. The cathode (connected to the negative terminal) reduces cations and the anode (positive) oxidises anions. Faraday’s laws link the amount of substance to the charge passed. In water solutions the species discharged at each electrode depends on the electrode potentials, the concentrations and the electrode material, because H⁺ and H₂O are also competing.',
      f: [['Q = I t', 'charge in coulomb from the current in ampere and the time in second'],
        ['m = Z Q = Z I t', 'Faraday’s first law: the mass deposited is proportional to the charge; Z is the electrochemical equivalent in g/C'],
        ['m = M I t / (n F)', 'working form: M is the molar mass in g/mol, n the electrons per ion and F = 96 500 C/mol'],
        ['1 F = 96 500 C', 'charge of one mole of electrons; the exact value 96 485 C/mol is rounded to 96 500 in CBSE papers'],
        ['m₁ / m₂ = E₁ / E₂', 'Faraday’s second law: the same charge deposits masses in the ratio of their equivalent masses E = M / n'],
        ['V = Q × 22.4 / (n F)', 'volume in litre of a gas at 273 K and 1 atm (22.4 L/mol); n is 2 for H₂ and Cl₂ and 4 for O₂ per molecule'],
        ['2Cl⁻ → Cl₂ + 2e⁻', 'anode in molten NaCl and in aqueous NaCl: Cl₂ forms, although E° alone would favour O₂, because O₂ evolution needs a large overpotential', 'r'],
        ['2H₂O + 2e⁻ → H₂ + 2OH⁻', 'cathode in aqueous NaCl, E° = −0.83 V: easier than reducing Na⁺ (−2.71 V), so NaOH builds up in the solution', 'r'],
        ['Cu²⁺ + 2e⁻ → Cu', 'cathode in aqueous CuSO₄ or CuCl₂: E° = +0.34 V is higher than 0.00 V for H⁺, so copper deposits and no H₂ forms', 'r'],
        ['2H₂O → O₂ + 4H⁺ + 4e⁻', 'anode in aqueous CuSO₄ or dilute H₂SO₄ with inert electrodes: oxygen is evolved', 'r'],
        ['Cu → Cu²⁺ + 2e⁻', 'anode when the electrodes are copper: the anode dissolves, which is the basis of electrorefining and electroplating', 'r']],
      rules: [['At the cathode the species with the higher E° is reduced first; at the anode the species with the lower E° is oxidised first', 'Overpotential changes the order: in aqueous NaCl, Cl⁻ (E° 1.36 V) is oxidised before water (1.23 V) because O₂ evolution is slow.'],
        ['Metals with E° below −0.83 V (Na, K, Ca, Mg, Al) are not deposited from aqueous solution: H₂ forms at the cathode instead', 'They are made by electrolysing the molten salt, for example Na from molten NaCl. Zn (−0.76 V) can be deposited from water.'],
        ['With inert electrodes (Pt, graphite) the anode is not attacked; with an active electrode (Cu in CuSO₄, Ag in AgNO₃) the anode dissolves', 'Then the cathode gains the mass the anode loses and no gas forms. In 2023-24 Q16 (copper electrodes in CuSO₄) copper, not hydrogen, comes off at the cathode.'],
        ['Cells in series carry the same charge, so the masses deposited are in the ratio of the equivalent masses', 'This assumes every bit of the current does the one reaction; side reactions upset it.'],
        ['Convert to coulomb before using the laws: time in seconds and current in amperes', '1 A for 30 min is 1800 C, not 30 C.']],
      hooks: [['“Cations go to the Cathode, Anions to the Anode”', 'The cathode is negative in an electrolytic cell and attracts positive ions.'], ['“96 500 coulombs per mole of electrons”', 'Divide the charge by 96 500 to count moles of electrons.'], ['“Equivalent mass is M over n”', 'Cu: 63.5/2; Ag: 108/1; the masses from the same charge are in that ratio.']],
      mist: ['Using minutes in Q = I t.', 'Taking n = 1 for Cu²⁺ or Mg²⁺ (n = 2).', 'Saying sodium is obtained at the cathode from aqueous NaCl: hydrogen is.'],
      board: 'Products at each electrode for aqueous KCl (2022-23 Q33); inert electrodes with CuCl₂ and concentrated CuSO₄ (2024-25 Q22); the charge for 4.8 g of Mg and the Ca from the same charge (2022-23 Q33 OR); the assertion with copper electrodes (2023-24 Q16).', jee: 'Faraday numericals with cells in series, gas volumes at STP and the product at each electrode.', sim: 'electro' },
    { id: 'batt', icon: '🔌', name: 'Batteries and fuel cells',
      idea: 'A battery is a galvanic cell, or several in a pack. Primary cells (dry cell, mercury cell) are used once because their reactions cannot easily be reversed. A secondary cell (the lead accumulator) is recharged by passing current the other way, which reverses the reactions. A fuel cell turns the energy of a fuel directly into electricity, with the reactants fed in continuously from outside.',
      f: [['Zn(s) → Zn²⁺ + 2e⁻', 'dry cell (Leclanché), anode: the zinc container; the electrolyte is a paste of NH₄Cl and ZnCl₂', 'r'],
        ['MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃', 'dry cell, cathode: a graphite rod surrounded by MnO₂; about 1.5 V; the cell is not rechargeable', 'r'],
        ['Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 'mercury cell, anode: zinc amalgam in a KOH and ZnO paste (named in NCERT, not in the syllabus line, and asked in 2022-23 Q33)', 'r'],
        ['HgO + H₂O + 2e⁻ → Hg + 2OH⁻', 'mercury cell, cathode; overall Zn(Hg) + HgO → ZnO + Hg involves no ion, so the EMF stays constant at about 1.35 V', 'r'],
        ['Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻', 'lead accumulator on discharge, anode', 'r'],
        ['PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l)', 'lead accumulator on discharge, cathode', 'r'],
        ['Pb(s) + PbO₂(s) + 2H₂SO₄(aq) → 2PbSO₄(s) + 2H₂O(l)', 'overall on discharge: about 2 V per cell with roughly 38% H₂SO₄ by mass; recharging drives it backwards', 'r'],
        ['2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻', 'H₂–O₂ fuel cell (alkaline), anode', 'r'],
        ['O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)', 'fuel cell, cathode', 'r'],
        ['2H₂(g) + O₂(g) → 2H₂O(l)', 'overall: E° = 0.40 − (−0.83) = 1.23 V, n = 4, ΔG° = −4 × 96 500 × 1.23 = −474.8 kJ per 2 mol of H₂', 'r']],
      rules: [['In every cell the anode is where oxidation happens. On discharge the lead accumulator’s Pb plate is the anode (negative); on recharging the same plate is the cathode of an electrolytic cell', 'The Pb plate is the negative one in both modes: its name changes with the process, not its sign.'],
        ['A primary cell is not recharged; a secondary cell can be, because its products stay on the plates and the reactions are reversible', 'In the lead accumulator PbSO₄ sticks to both plates, which is why it can be turned back into Pb and PbO₂.'],
        ['The mercury cell keeps a constant voltage because its overall reaction involves no ion in solution, so the Nernst quotient does not change (2022-23 Q33 (a))', 'In the lead accumulator H₂SO₄ is used up on discharge, so the acid gets less dense: its density shows the state of charge. Mercury is poisonous, so used cells need careful disposal.'],
        ['The work from a cell is w_{max} = nFE per mole of reaction, with E and n from the same balanced equation', 'For the lead accumulator, 2 × 96 500 × 2.0 = 386 000 J = 386 kJ per mole of Pb used (2023-24 Q30).'],
        ['In a fuel cell the fuel and oxidant are supplied continuously and the product (water) leaves; the cell does not “run down”', 'NCERT quotes about 70% efficiency for a fuel cell against about 40% for a thermal power plant. Hydrogen has to be made first, so whether it is a green fuel depends on how it is produced (2023-24 Q30 (c) wants both sides).']],
      hooks: [['“Dry cell: Zn out, MnO₂ in, about 1.5 V”', 'Zn is the anode; the graphite rod carries the MnO₂ cathode.'], ['“Lead: PbSO₄ on both plates”', 'Discharge puts a white coat of PbSO₄ on both plates and uses up H₂SO₄.'], ['“Fuel cell: hydrogen in, water out”', '2H₂ + O₂ → 2H₂O with E° = 1.23 V.']],
      mist: ['Writing H₂SO₄ as unchanged in the lead accumulator: it is used up on discharge.', 'Calling the Pb plate the cathode while the battery is delivering current.', 'Writing PbSO₄ as ions: it is an insoluble solid on the plate.'],
      board: 'Lead accumulator reactions, the charge per mole of H₂SO₄ and the work from the cell (2023-24 Q30); why the mercury cell’s voltage is constant (2022-23 Q33 (a)); fuel cells as a green option (2023-24 Q30).', jee: 'The work and E° of the H₂–O₂ fuel cell (the 2026 tagged topics include a fuel-cell work question) and lead accumulator quantities.', sim: 'bat' },
    { id: 'corr', icon: '🛠️', name: 'Corrosion',
      idea: 'Corrosion is the slow electrochemical attack of a metal by its surroundings. Iron rusts because a tiny galvanic cell forms on its own surface: one spot becomes the anode and another spot, touched by moisture and oxygen, the cathode. Rust is hydrated iron(III) oxide. The electrochemical series tells us how to prevent it.',
      f: [['Fe(s) → Fe²⁺(aq) + 2e⁻', 'anode (the corroding spot), E°(Fe²⁺/Fe) = −0.44 V', 'r'],
        ['O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)', 'cathode in acidic moisture (H⁺ from dissolved CO₂): E° = +1.23 V. In neutral or basic moisture it is O₂ + 2H₂O + 4e⁻ → 4OH⁻ (E° = +0.40 V)', 'r'],
        ['2Fe(s) + O₂(g) + 4H⁺(aq) → 2Fe²⁺(aq) + 2H₂O(l)', 'overall: E°_{cell} = 1.23 − (−0.44) = 1.67 V, a large positive value, so rusting is spontaneous', 'r'],
        ['4Fe²⁺(aq) + O₂(g) + (4 + 2x)H₂O(l) → 2Fe₂O₃·xH₂O(s) + 8H⁺(aq)', 'further oxidation of Fe²⁺ gives rust, hydrated Fe₂O₃', 'r'],
        ['2Zn(s) + O₂(g) + 2H₂O(l) → 2Zn(OH)₂(s)', 'corrosion of zinc (2022-23 Q23): anode Zn → Zn²⁺ + 2e⁻, cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'r']],
      rules: [['Corrosion needs a metal that is a fairly strong reducing agent, moisture (the electrolyte) and oxygen', 'In dry air it is negligible. Salt water speeds it up because the ions make the moisture a better conductor.'],
        ['A metal with a lower E° than iron (Zn, Mg) protects iron even when the coating is scratched, because it becomes the anode and corrodes instead', 'A coating of a less reactive metal such as tin (E° −0.14 V) protects only while it is unbroken: once scratched, iron is the anode and rusts, typically faster than bare iron.'],
        ['Barrier protection (paint, grease, enamel, plastic) keeps oxygen and water away from the metal', 'It fails as soon as it is scratched, unless the coating is itself a more active metal.'],
        ['Sacrificial protection: connect the iron to a block of a more active metal such as Mg or Zn (pipes, ship hulls)', 'The block is used up and has to be replaced. 2023-24 Q31 (b): choose Zn, not Ni (−0.25 V), because only Zn has a lower E° than Fe (−0.44 V).'],
        ['Rust is hydrated iron(III) oxide, Fe₂O₃·xH₂O, not FeO or Fe(OH)₂', 'Fe²⁺ forms first at the anode and is then oxidised by oxygen.']],
      hooks: [['“Zinc dies so that iron may live”', 'The more active metal is sacrificed.'], ['“Tin is only skin deep”', 'Once the tin is scratched, the iron beneath rusts faster.']],
      mist: ['Saying tin plating still protects iron after it is scratched.', 'Writing the formula of rust as FeO.', 'Forgetting that both oxygen and water are needed.'],
      board: 'Anode, cathode and overall reaction for the corrosion of zinc (2022-23 Q23), and choosing Zn instead of Ni as the sacrificial electrode from E° values (2023-24 Q31 (b)).', jee: 'Spontaneity of a corrosion couple from E° values and which metal protects which.', sim: 'corr' },
    { id: 'extra', icon: '🎚️', name: 'Extras for JEE (enrichment, beyond CBSE 2025-26)',
      idea: 'JEE Main sometimes asks for ideas that the CBSE 2025-26 text leaves out. They are labelled enrichment here: E° values of couples are not additive although ΔG° values are, the temperature dependence of E gives ΔS°, a cell can be made from one metal in two concentrations, and E° of a cell gives the solubility product of a sparingly soluble salt.',
      f: [['n₃ E°₃ = n₁ E°₁ + n₂ E°₂', 'enrichment, beyond CBSE 2025-26: when two half-reactions add to a third, add the ΔG° values (−nFE°) and divide by the new n'],
        ['E°(Fe³⁺/Fe) = (2 × (−0.44) + 1 × 0.77) / 3 = −0.037 V', 'enrichment, beyond CBSE 2025-26: Fe³⁺ + e⁻ → Fe²⁺ (+0.77 V) then Fe²⁺ + 2e⁻ → Fe (−0.44 V) add to Fe³⁺ + 3e⁻ → Fe, with n = 3'],
        ['ΔS° = nF (dE° / dT)', 'enrichment, beyond CBSE 2025-26: the temperature coefficient of the cell EMF gives the entropy change of the cell reaction'],
        ['ΔH° = −nFE° + nFT (dE° / dT)', 'enrichment, beyond CBSE 2025-26: from ΔH° = ΔG° + TΔS°'],
        ['E°_{cell} = (0.059 / n) log K_{sp}', 'enrichment, beyond CBSE 2025-26: for Ag | Ag⁺ || Cl⁻ | AgCl | Ag, E° = 0.22 − 0.80 = −0.58 V gives log K_{sp} = −9.83 and K_{sp} ≈ 1.5 × 10⁻¹⁰']],
      rules: [['Combine couples through ΔG°, not through E°: n₃E°₃ = n₁E°₁ + n₂E°₂', 'E° can be added directly only if the number of electrons is the same in the half-reactions being combined; E°_{cell} = E°_{R} − E°_{L} is fine because the electrons cancel.'],
        ['If E° rises with temperature, ΔS° is positive (ΔS° = nF dE°/dT)', 'This needs a reversible cell and E measured at two temperatures.'],
        ['A concentration cell has E° = 0 and runs only because the two concentrations differ; it stops when they become equal', 'The dilute half-cell is the anode and the concentrated half-cell is the cathode. 2023-24 Q23 (a) uses the idea: two Zn | ZnSO₄ half-cells give a cell only if the concentrations differ.'],
        ['Rechargeable lithium-ion cells shuttle Li⁺ between a graphite and a metal-oxide electrode', 'They are not in the CBSE 2025-26 syllabus line (dry cell, lead accumulator, fuel cells), so no equations are given here.']],
      hooks: [['“Add the ΔGs, not the E°s”', 'Convert to −nFE°, add, and divide by the new n.'], ['“Dilute side is the anode”', 'In a concentration cell electrons flow from the dilute half-cell to the concentrated one.']],
      mist: ['Averaging two E° values without weighting by n.', 'Putting the concentrated half-cell on the anode side.', 'Spending board-exam time on these topics.'],
      board: 'Not in the CBSE 2025-26 syllabus text, so do not spend board-exam time on it. The only brush is the concentration remark in 2023-24 Q23 (a).', jee: 'E° of a third couple from two others, K or K_{sp} from a cell, concentration cells, and ΔS° from a temperature coefficient.', sim: 'nernst' }
  ];

  /* ------------------------------------------------------------------ data tables used by the simulations (NCERT values, 298 K) */
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return a * b / gcd(a, b); }
  var SUBD = { 2: '₂', 3: '₃', 4: '₄' };
  function ionOf(sym, z) { return sym + (z > 1 ? SUP[z] : '') + '⁺'; }
  function mc(sym, z, E, cell) { var ion = ionOf(sym, z); return { id: sym, metal: true, cell: cell, sym: sym, z: z, E: E, n: z, ox: ion, red: sym, ion: ion, l: [[1, ion + '(aq)']], r: [[1, sym + '(s)']] }; }
  var COUPLES = [
    { id: 'F2', E: 2.87, n: 2, ox: 'F₂', red: 'F⁻', l: [[1, 'F₂(g)']], r: [[2, 'F⁻(aq)']] },
    { id: 'Cl2', E: 1.36, n: 2, ox: 'Cl₂', red: 'Cl⁻', l: [[1, 'Cl₂(g)']], r: [[2, 'Cl⁻(aq)']] },
    { id: 'Br2', E: 1.09, n: 2, ox: 'Br₂', red: 'Br⁻', l: [[1, 'Br₂(l)']], r: [[2, 'Br⁻(aq)']] },
    mc('Ag', 1, 0.80, true),
    { id: 'Fe3', E: 0.77, n: 1, ox: 'Fe³⁺', red: 'Fe²⁺', l: [[1, 'Fe³⁺(aq)']], r: [[1, 'Fe²⁺(aq)']] },
    { id: 'I2', E: 0.54, n: 2, ox: 'I₂', red: 'I⁻', l: [[1, 'I₂(s)']], r: [[2, 'I⁻(aq)']] },
    mc('Cu', 2, 0.34, true),
    { id: 'H', E: 0.00, n: 2, ox: 'H⁺', red: 'H₂', l: [[2, 'H⁺(aq)']], r: [[1, 'H₂(g)']] },
    mc('Pb', 2, -0.13, true), mc('Sn', 2, -0.14, true), mc('Ni', 2, -0.25, true), mc('Fe', 2, -0.44, true), mc('Zn', 2, -0.76, true),
    mc('Al', 3, -1.66, true), mc('Mg', 2, -2.36, true), mc('Na', 1, -2.71, false)
  ];
  var CI = {}; COUPLES.forEach(function (c, i) { CI[c.id] = i; });
  var MET = COUPLES.filter(function (c) { return c.cell; }).reverse();   /* Mg, Al, Zn, Fe, Ni, Sn, Pb, Cu, Ag: increasing E° */
  var METCOL = { Mg: '#9aa6b2', Al: '#b8c0c8', Zn: '#8c98a6', Fe: '#5d6470', Ni: '#a8afb6', Sn: '#c6cbd2', Pb: '#6f7782', Cu: '#c8743a', Ag: '#d9dde2' };
  var SOLCOL = { Fe: '#e1f3d8', Ni: '#cdeccd', Cu: '#a9d3f5' };
  function term(k, sp) { return (k === 1 ? '' : k) + sp; }
  function side(list) { return list.map(function (x) { return term(x[0], x[1]); }).join(' + '); }
  function mul(list, m) { return list.map(function (x) { return [x[0] * m, x[1]]; }); }
  function halfRed(c, m) { return side(mul(c.l, m).concat([[c.n * m, 'e⁻']])) + ' → ' + side(mul(c.r, m)); }
  function halfOx(c, m) { return side(mul(c.r, m)) + ' → ' + side(mul(c.l, m).concat([[c.n * m, 'e⁻']])); }
  /* cat is reduced, an is oxidised; returns the balanced equation, electrons transferred and the multipliers */
  function combine(cat, an) {
    var L = lcm(cat.n, an.n), kc = L / cat.n, ka = L / an.n, net = {}, order = [];
    function add(sp, v) { if (!(sp in net)) { net[sp] = 0; order.push(sp); } net[sp] += v; }
    cat.l.forEach(function (x) { add(x[1], -x[0] * kc); }); cat.r.forEach(function (x) { add(x[1], x[0] * kc); });
    an.r.forEach(function (x) { add(x[1], -x[0] * ka); }); an.l.forEach(function (x) { add(x[1], x[0] * ka); });
    var lhs = [], rhs = []; order.forEach(function (sp) { if (net[sp] < 0) lhs.push([-net[sp], sp]); else if (net[sp] > 0) rhs.push([net[sp], sp]); });
    return { n: L, kc: kc, ka: ka, eq: side(lhs) + ' → ' + side(rhs) };
  }
  function r2(x) { return Math.round(x * 100) / 100; }
  function pow10(x) { return sci(Math.pow(10, x), 3); }

  var DEG = Math.PI / 180;
  var S = { c1: 0, c2: 0, cp: 50, sy: 0, na: 0, nc: -2, ph: 7, sr: CI.Zn, so: CI.Cu, lc: -2, kc: 3, ka: 0, km: 5.2, kcc: 0.1, es: 2, eI: 2, eT: 30, bt: 0, bm: 0, bp: 40, bh: 2, cc: 0, cs: 1, ce: 0 };
  S.c1 = MET.map(function (m) { return m.id; }).indexOf('Zn'); S.c2 = MET.map(function (m) { return m.id; }).indexOf('Cu');
  var state = { tab: 'start', topic: 'cells', sim: 'cell' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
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
  function rect(g, x, y, w, h, fill, stroke, lw) { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.strokeRect(x, y, w, h); } }
  function beaker(g, x, top, w, bot, water, wtop) { g.fillStyle = water; g.fillRect(x + 1, wtop, w - 2, bot - wtop); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, top); g.lineTo(x, bot); g.lineTo(x + w, bot); g.lineTo(x + w, top); g.stroke(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · galvanic cell builder */
  SIM.cell = {
    html: function () {
      var items = MET.map(function (m, i) { return [i, m.sym + ' (' + fix(m.E, 2) + ' V)']; });
      return '<div class="oc-ctl"><label>Half-cell 1: a metal dipping in 1 M of its own ions</label>' + pills('c1', items, S.c1, 'or') + '</div><div class="oc-ctl"><label>Half-cell 2</label>' + pills('c2', items, S.c2) + '</div>' + slider('cp', 'how far the reaction has gone (picture only, %)', 0, 100, 5) + canvas('cv-c', 330) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, A = MET[S.c1], B = MET[S.c2], same = A === B, an = A.E <= B.E ? A : B, ca = A.E <= B.E ? B : A, E = same ? 0 : r2(ca.E - an.E), p = S.cp / 100;
      var bw = W * 0.31, bx = [W * 0.06, W * 0.63], bt = H * 0.4, bb = H * 0.84, wtop = bt + 12, yw = H * 0.1, ytop = H * 0.3, i, who = [an, ca];
      for (i = 0; i < 2; i++) {
        var m = who[i], x0 = bx[i], cx = x0 + bw / 2, ew = same ? 14 : 14 * (i === 0 ? 1 - 0.45 * p : 1 + 0.45 * p);
        beaker(g, x0, bt, bw, bb, SOLCOL[m.id] || '#eaf2fb', wtop);
        rect(g, cx - ew / 2, H * 0.17, ew, bb - 8 - H * 0.17, METCOL[m.id], '#14213d', 1);
        line(g, cx, H * 0.17, cx, yw, '#14213d', 2);
        lab(g, m.ion, i === 0 ? cx - ew / 2 - 6 : cx + ew / 2 + 6, wtop + 40, '#14213d', i === 0 ? 'right' : 'left', 'bold 11px sans-serif');
        lab(g, same ? 'half-cell ' + (i + 1) : i === 0 ? 'ANODE (−)' : 'CATHODE (+)', cx, bb + 16, i === 0 ? '#c2410c' : '#1a8f5a', 'center', 'bold 11px sans-serif');
        lab(g, m.sym + ' | ' + m.ion + ' (1 M)', cx, bb + 31, '#5b6785', 'center', '10.5px sans-serif');
      }
      var cxA = bx[0] + bw / 2, cxC = bx[1] + bw / 2, xl = bx[0] + bw * 0.84, xr = bx[1] + bw * 0.16;
      line(g, cxA, yw, W / 2 - 17, yw, '#14213d', 2); line(g, W / 2 + 17, yw, cxC, yw, '#14213d', 2);
      g.fillStyle = '#fff'; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.arc(W / 2, yw, 16, 0, 7); g.fill(); g.stroke(); lab(g, 'V', W / 2, yw + 5, '#14213d', 'center', 'bold 14px sans-serif');
      lab(g, (same ? '0.00' : sgn(E, 2)) + ' V', W / 2, yw + 34, same ? '#9a3412' : '#14213d', 'center', 'bold 13px sans-serif');
      if (!same) { arrow(g, cxA + 14, yw - 7, W / 2 - 30, yw - 7, '#e5484d', 2); arrow(g, W / 2 + 22, yw - 7, cxC - 14, yw - 7, '#e5484d', 2); lab(g, 'e⁻', (cxA + W / 2) / 2 - 8, yw - 12, '#e5484d', 'center', 'bold 11px sans-serif'); lab(g, 'e⁻', (cxC + W / 2) / 2 + 8, yw - 12, '#e5484d', 'center', 'bold 11px sans-serif'); }
      var yl = H * 0.58; g.lineCap = 'round'; line(g, xl, yl, xl, ytop, '#8a7a52', 11); line(g, xl, ytop, xr, ytop, '#8a7a52', 11); line(g, xr, ytop, xr, yl, '#8a7a52', 11);
      line(g, xl, yl, xl, ytop, '#f3ead2', 7); line(g, xl, ytop, xr, ytop, '#f3ead2', 7); line(g, xr, ytop, xr, yl, '#f3ead2', 7); g.lineCap = 'butt';
      lab(g, 'salt bridge', W / 2, ytop - 10, '#8a7a52', 'center', 'bold 10.5px sans-serif');
      if (!same) { arrow(g, xl - 12, ytop + 10, xl - 12, ytop + 38, '#7c3aed', 2); lab(g, 'NO₃⁻', xl - 18, ytop + 26, '#7c3aed', 'right', 'bold 10.5px sans-serif'); arrow(g, xr + 12, ytop + 10, xr + 12, ytop + 38, '#2a6be0', 2); lab(g, 'K⁺', xr + 18, ytop + 26, '#2a6be0', 'left', 'bold 10.5px sans-serif'); }
      var html;
      if (same) {
        html = '<div class="oc-eq">E°<sub>cell</sub> = E°<sub>R</sub> − E°<sub>L</sub> = ' + fix(A.E, 2) + ' − (' + fix(A.E, 2) + ') = <b>0.00 V</b></div><div class="oc-good">Both half-cells are the same couple, so there is no difference in the tendency to gain electrons: no EMF and no current. A real cell needs two different couples (or two different concentrations).</div>';
      } else {
        var cb = combine(ca, an), dG = -cb.n * FARADAY * E / 1000, logK = cb.n * E / NERNST;
        html = '<div class="oc-eq">Cell notation: ' + an.sym + '(s) | ' + an.ion + '(aq, 1 M) || ' + ca.ion + '(aq, 1 M) | ' + ca.sym + '(s)</div>' +
          '<div class="oc-eq" style="margin-top:6px">Anode (oxidation, −): ' + halfOx(an, cb.ka) + '<br>Cathode (reduction, +): ' + halfRed(ca, cb.kc) + '<br>Overall: <b>' + cb.eq + '</b> (n = ' + cb.n + ')</div>' +
          '<div class="oc-eq" style="margin-top:6px">E°<sub>cell</sub> = E°<sub>R</sub> − E°<sub>L</sub> = ' + sgn(ca.E, 2) + ' − (' + sgn(an.E, 2) + ') = <b>' + sgn(E, 2) + ' V</b> · ΔG° = −nFE° = −' + cb.n + ' × 96 500 × ' + E.toFixed(2) + ' = <b>' + fix(dG, 1) + ' kJ</b> per mole of this reaction · K = 10<sup>nE°/0.059</sup> = 10<sup>' + logK.toFixed(1) + '</sup> = ' + sci(Math.pow(10, logK), 3) + '</div>' +
          '<div class="oc-good">The metal with the lower E° (' + an.sym + ', ' + sgn(an.E, 2) + ' V) is the anode and loses mass; the one with the higher E° (' + ca.sym + ', ' + sgn(ca.E, 2) + ' V) is the cathode and gains mass. Electrons run through the wire from ' + an.sym + ' to ' + ca.sym + '; in the salt bridge anions drift toward the anode compartment and cations toward the cathode compartment.</div>' +
          '<p class="oc-small">You can pick the two half-cells in either order: the sim always puts the anode on the left, as in the cell notation. ' + (an.id === 'Mg' || an.id === 'Al' || ca.id === 'Ag' || ca.id === 'Pb' ? (ca.id === 'Ag' || ca.id === 'Pb' ? 'A KNO₃ bridge is used because Cl⁻ would precipitate AgCl or PbCl₂. ' : '') + (an.id === 'Mg' || an.id === 'Al' ? 'Mg and Al also react with water, so this is an ideal textbook pairing. ' : '') : '') + 'Teaching model: standard NCERT E° values at 298 K and 1 M; the electrode thickness changes are for the picture only.</p>';
      }
      o.innerHTML = html;
    }
  };

  /* 2 · Nernst equation */
  var NS = [
    { pill: 'Zn | Cu', cell: 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', E0: 1.10, n: 2, an: 'Zn²⁺', ca: 'Cu²⁺', a: 1, c: 1, eq: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', q: function (x, y) { return '(' + x + ') / (' + y + ')'; }, qs: '[Zn²⁺] / [Cu²⁺]', src: '0.34 − (−0.76)' },
    { pill: 'Cu | Ag', cell: 'Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s)', E0: 0.46, n: 2, an: 'Cu²⁺', ca: 'Ag⁺', a: 1, c: 2, eq: 'Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)', q: function (x, y) { return '(' + x + ') / (' + y + ')²'; }, qs: '[Cu²⁺] / [Ag⁺]²', src: '0.80 − 0.34' },
    { pill: 'Al | Cd (2021-22 Q10)', cell: 'Al(s) | Al³⁺(aq) || Cd²⁺(aq) | Cd(s)', E0: 1.26, n: 6, an: 'Al³⁺', ca: 'Cd²⁺', a: 2, c: 3, eq: '2Al(s) + 3Cd²⁺(aq) → 2Al³⁺(aq) + 3Cd(s)', q: function (x, y) { return '(' + x + ')² / (' + y + ')³'; }, qs: '[Al³⁺]² / [Cd²⁺]³', src: '−0.40 − (−1.66)' },
    { pill: 'Hydrogen electrode and pH' }
  ];
  var NDEF = [[0, -2], [0, -1], [-2, -1]];
  SIM.nernst = {
    onpill: function (k) { if (k === 'sy' && S.sy < 3) { S.na = NDEF[S.sy][0]; S.nc = NDEF[S.sy][1]; } },
    html: function () {
      var d = NS[S.sy];
      return '<div class="oc-ctl"><label>Cell</label>' + pills('sy', NS.map(function (x, i) { return [i, x.pill]; }), S.sy, 'or') + '</div>' +
        (S.sy < 3 ? slider('na', 'log₁₀ [' + d.an + '] on the anode side (−2 means 0.01 M)', -4, 0, 0.5) + slider('nc', 'log₁₀ [' + d.ca + '] on the cathode side', -4, 0, 0.5) : slider('ph', 'pH around the hydrogen electrode (H₂ at 1 bar)', 0, 14, 0.5)) + canvas('cv-n', 310) + '<div class="oc-out" id="o-n"></div>';
    },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, d = NS[S.sy], x0 = 56, xw = W - 74, yb = H - 40, yh = H - 66, i;
      if (S.sy < 3) {
        var cA = Math.pow(10, S.na), cC = Math.pow(10, S.nc), logQ = d.a * S.na - d.c * S.nc, E = d.E0 - NERNST / d.n * logQ, logK = d.n * d.E0 / NERNST, dG = -d.n * FARADAY * E / 1000;
        var xmin = -12, xmax = logK + 12, ymin = -0.5, ymax = d.E0 + 0.5;
        var X = function (v) { return x0 + (v - xmin) / (xmax - xmin) * xw; }, Y = function (v) { return yb - (v - ymin) / (ymax - ymin) * yh; };
        line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
        var step = xmax - xmin > 100 ? 40 : xmax - xmin > 60 ? 20 : 10, t;
        for (t = Math.ceil(xmin / step) * step; t <= xmax; t += step) { line(g, X(t), yb, X(t), yb + 4, '#14213d', 1); lab(g, String(t), X(t), yb + 16, '#5b6785', 'center'); }
        for (t = 0; t <= ymax; t += 0.5) { line(g, x0, Y(t), x0 + xw, Y(t), t === 0 ? '#14213d' : '#eef1f8', t === 0 ? 1.5 : 1); lab(g, t.toFixed(1), x0 - 6, Y(t) + 4, '#5b6785', 'right'); }
        lab(g, 'E = 0: equilibrium, a flat battery', x0 + xw - 4, Y(0) - 5, '#c2410c', 'right');
        lab(g, 'log Q (reaction quotient)', x0 + xw / 2, H - 6, '#5b6785', 'center'); g.save(); g.translate(13, yb - yh / 2); g.rotate(-Math.PI / 2); lab(g, 'cell EMF E (V)', 0, 0, '#5b6785', 'center'); g.restore();
        g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(xmin), Y(d.E0 - NERNST / d.n * xmin)); g.lineTo(X(xmax), Y(d.E0 - NERNST / d.n * xmax)); g.stroke();
        dot(g, X(logK), Y(0), '#c2410c', 5); lab(g, 'log K = ' + logK.toFixed(1), X(logK) - 6, Y(0) + 16, '#c2410c', 'right', 'bold 11px sans-serif');
        dot(g, X(logQ), Y(E), '#e5484d', 6); lab(g, 'now: E = ' + fix(E, 3) + ' V', X(logQ) + 8, Y(E) - 8, '#e5484d', 'left', 'bold 11px sans-serif');
        var msg = E > 0.0005 ? 'E > 0: the cell reaction goes forward as written and the cell can deliver current.' : E < -0.0005 ? 'E < 0: the reverse reaction is the spontaneous one at these concentrations.' : 'E = 0: the cell is at equilibrium and delivers no current.';
        o.innerHTML = '<div class="oc-eq">' + d.cell + ' · reaction: <b>' + d.eq + '</b> · n = ' + d.n + ' · E° = ' + d.src + ' = ' + d.E0.toFixed(2) + ' V</div>' +
          '<div class="oc-eq" style="margin-top:6px">Q = ' + d.qs + ' = ' + d.q(sci(cA, 3), sci(cC, 3)) + ' = ' + sci(Math.pow(10, logQ), 3) + ' → log Q = <b>' + fix(logQ, 2) + '</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">E = E° − (0.059 / n) log Q = ' + d.E0.toFixed(2) + ' − (0.059 / ' + d.n + ') × (' + fix(logQ, 2) + ') = <b>' + fix(E, 4) + ' V</b> · ΔG = −nFE = −' + d.n + ' × 96 500 × ' + E.toFixed(4) + ' = <b>' + fix(dG, 1) + ' kJ</b> per mole of reaction</div>' +
          '<div class="oc-eq" style="margin-top:6px">log K = nE° / 0.059 = ' + d.n + ' × ' + d.E0.toFixed(2) + ' / 0.059 = <b>' + logK.toFixed(1) + '</b> → K = ' + pow10(logK) + '</div><div class="oc-good">' + msg + '</div>' +
          '<p class="oc-why">Move a slider by one step of 1 (a factor of 10 in concentration) and E changes by only 0.059/n = ' + (NERNST / d.n).toFixed(4) + ' V per unit of log Q (times the coefficient). That is why E stays close to E° for ordinary concentrations, and why the line only reaches zero at log Q = log K, very far to the right.</p>' +
          '<p class="oc-small">Teaching model at 298 K with 0.059 V (= 2.303RT/F) and F = 96 500 C/mol, E° from the NCERT table; concentrations stand in for activities. For the 2021-22 sample paper (Q10) choose Al | Cd and set [Al³⁺] = 0.01 M and [Cd²⁺] = 0.1 M: E = 1.26 − (0.059/6)(−1) = 1.2698 V, about 1.27 V.</p>';
      } else {
        var pH = S.ph, Eh = -NERNST * pH;
        var X2 = function (v) { return x0 + v / 14 * xw; }, Y2 = function (v) { return 44 + (0.1 - v) / 1.0 * (yb - 44); };
        line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, 36, x0, yb, '#14213d', 1.5);
        for (i = 0; i <= 14; i += 2) { line(g, X2(i), yb, X2(i), yb + 4, '#14213d', 1); lab(g, String(i), X2(i), yb + 16, '#5b6785', 'center'); }
        for (i = 0; i >= -0.9; i -= 0.3) { line(g, x0, Y2(i), x0 + xw, Y2(i), i === 0 ? '#14213d' : '#eef1f8', i === 0 ? 1.5 : 1); lab(g, fix(i, 1), x0 - 6, Y2(i) + 4, '#5b6785', 'right'); }
        lab(g, 'pH', x0 + xw / 2, H - 6, '#5b6785', 'center'); g.save(); g.translate(13, (yb + 36) / 2); g.rotate(-Math.PI / 2); lab(g, 'E(H⁺/H₂) (V)', 0, 0, '#5b6785', 'center'); g.restore();
        g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X2(0), Y2(0)); g.lineTo(X2(14), Y2(-NERNST * 14)); g.stroke();
        dot(g, X2(pH), Y2(Eh), '#e5484d', 6); lab(g, 'pH ' + pH + ': ' + fix(Eh, 3) + ' V', X2(pH) + (pH > 9 ? -8 : 8), Y2(Eh) - 9, '#e5484d', pH > 9 ? 'right' : 'left', 'bold 11px sans-serif');
        o.innerHTML = '<div class="oc-eq">Pt | H₂(g, 1 bar) | H⁺(aq) : 2H⁺ + 2e⁻ → H₂, n = 2, E° = 0.00 V, Q = p(H₂) / [H⁺]² = 1 / [H⁺]²</div>' +
          '<div class="oc-eq" style="margin-top:6px">E = 0 − (0.059 / 2) log (1 / [H⁺]²) = 0.059 log [H⁺] = <b>−0.059 × pH</b> = −0.059 × ' + pH + ' = <b>' + fix(Eh, 3) + ' V</b> · and the other way round: pH = −E / 0.059</div>' +
          '<div class="oc-good">Reading a potential gives the pH. For E = −0.59 V, pH = 0.59 / 0.059 = 10.0 (2022-23 Q33 (c)). At pH 14 the potential is ' + fix(-NERNST * 14, 2) + ' V, close to E°(H₂O/H₂) = −0.83 V for 2H₂O + 2e⁻ → H₂ + 2OH⁻.</div>' +
          '<p class="oc-small">The 2022-23 paper calls the solution HCl, but a pH of 10 cannot be an HCl solution: treat the question as a Nernst exercise. Teaching model at 298 K, H₂ at 1 bar, concentration in place of activity.</p>';
      }
    }
  };

  /* 3 · standard-potential series and spontaneity */
  SIM.series = {
    html: function () {
      var rl = COUPLES.map(function (c, i) { return [i, c.red]; }).reverse(), ol = COUPLES.map(function (c, i) { return [i, c.ox]; });
      return '<div class="oc-ctl"><label>Reducing agent (the species that gives up electrons)</label>' + pills('sr', rl, S.sr, 'or') + '</div><div class="oc-ctl"><label>Oxidising agent (the species that takes the electrons)</label>' + pills('so', ol, S.so) + '</div><div class="oc-out" id="o-s"></div><div id="ladder"></div>';
    },
    update: function () {
      var o = $('#o-s'); if (!o) return;
      var rc = COUPLES[S.sr], oc = COUPLES[S.so], same = rc === oc, E = same ? 0 : r2(oc.E - rc.E), html;
      if (same) {
        html = '<div class="oc-eq">Both choices are the same couple, ' + oc.ox + '/' + oc.red + ': E° = 0 and nothing happens.</div>';
      } else {
        var fwd = combine(oc, rc), n = fwd.n, dG = -n * FARADAY * E / 1000, logK = n * E / NERNST, ok = E > 0;
        html = '<div class="oc-eq">Reducing agent ' + rc.red + ' comes from the couple ' + rc.ox + '/' + rc.red + ' (E° = ' + sgn(rc.E, 2) + ' V); oxidising agent ' + oc.ox + ' comes from ' + oc.ox + '/' + oc.red + ' (E° = ' + sgn(oc.E, 2) + ' V)</div>' +
          '<div class="oc-eq" style="margin-top:6px">E°<sub>cell</sub> = E°(oxidising couple) − E°(reducing couple) = ' + sgn(oc.E, 2) + ' − (' + sgn(rc.E, 2) + ') = <b>' + sgn(E, 2) + ' V</b> · ΔG° = −' + n + ' × 96 500 × (' + sgn(E, 2) + ') = <b>' + fix(dG, 1) + ' kJ</b> per mole of the reaction below · log K = ' + logK.toFixed(1) + '</div>' +
          '<div class="oc-good" style="' + (ok ? '' : 'background:var(--bad2);border-color:#f2b8bb;color:var(--bad)') + '">' + (ok ? 'E° > 0: spontaneous. ' + fwd.eq : 'E° < 0: this reaction does not go on its own. The reverse is spontaneous: ' + combine(rc, oc).eq) + '</div>';
        if (rc.metal) { var eh = r2(0 - rc.E); html += '<p class="oc-why">Does ' + rc.sym + ' liberate H₂ from dilute acid? ' + rc.sym + ' + H⁺ → ' + rc.ox + ' + H₂ has E° = 0.00 − (' + sgn(rc.E, 2) + ') = ' + sgn(eh, 2) + ' V: <b>' + (eh > 0 ? 'yes' : eh < 0 ? 'no' : 'borderline') + '</b>.' + (rc.id === 'Cu' || rc.id === 'Ag' ? ' (Copper dissolves in nitric acid, but then NO₃⁻, not H⁺, is the oxidising agent.)' : '') + (rc.id === 'Na' ? ' (Sodium reacts violently with water itself.)' : '') + '</p>'; }
      }
      o.innerHTML = html + '<p class="oc-small">E°<sub>cell</sub> uses the two reduction potentials, never multiplied by n. Teaching model: standard NCERT E° values at 298 K, 1 M; the equations are balanced for atoms and charge. Very reactive metals also react with water.</p>';
      var rows = COUPLES.map(function (c, i) {
        var bg = i === S.so && i === S.sr ? '#eee8da' : i === S.so ? 'var(--ok2)' : i === S.sr ? 'var(--or2)' : '#fff', tag = i === S.so ? ' ← oxidising agent' : i === S.sr ? ' ← reducing agent' : '';
        return '<tr style="background:' + bg + '"><td style="white-space:nowrap"><b>' + sgn(c.E, 2) + '</b></td><td>' + side(c.l.concat([[c.n, 'e⁻']])) + ' → ' + side(c.r) + '<b style="color:var(--navy)">' + tag + '</b></td></tr>';
      }).join('');
      var L = $('#ladder'); if (L) L.innerHTML = '<h3 class="oc-sub" style="margin-top:14px">The series (NCERT values, E° in volt)</h3><p class="oc-small" style="margin:0 0 6px">Top: the strongest oxidising agent on the left (F₂). Bottom: the strongest reducing agent on the right (Na).</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>E°</th><th>Reduction half-reaction</th></tr>' + rows + '</table></div>';
    }
  };

  /* 4 · molar conductivity against square root of concentration */
  var KA = 1.8e-5, L0K = 149.8, L0A = 390.5, AK = 74;
  function weakLm(c) { var a = (-KA + Math.sqrt(KA * KA + 4 * KA * c)) / (2 * c); return { a: a, L: a * L0A }; }
  function strongLm(c) { return L0K - AK * Math.sqrt(c); }
  SIM.cond = {
    html: function () { return slider('lc', 'log₁₀ c (so −2 means 0.01 mol/L)', -4, -1, 0.1) + canvas('cv-d', 330) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, c = Math.pow(10, S.lc), sc = Math.sqrt(c), x0 = 50, xw = W - 66, yb = H - 40, yh = H - 62, xm = 0.35, ym = 420, i;
      var X = function (v) { return x0 + v / xm * xw; }, Y = function (v) { return yb - v / ym * yh; };
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 0.3; i += 0.1) { line(g, X(i), yb, X(i), yb + 4, '#14213d', 1); lab(g, i.toFixed(1), X(i), yb + 16, '#5b6785', 'center'); }
      for (i = 0; i <= 400; i += 100) { line(g, x0, Y(i), x0 + xw, Y(i), '#eef1f8', 1); lab(g, String(i), x0 - 6, Y(i) + 4, '#5b6785', 'right'); }
      lab(g, '√c (mol/L)^½', x0 + xw / 2, H - 6, '#5b6785', 'center'); g.save(); g.translate(12, yb - yh / 2); g.rotate(-Math.PI / 2); lab(g, 'Λ_m (S cm² mol⁻¹)', 0, 0, '#5b6785', 'center'); g.restore();
      line(g, x0, Y(L0K), x0 + xw, Y(L0K), '#9fbdf0', 1, [4, 4]); line(g, x0, Y(L0A), x0 + xw, Y(L0A), '#f2b38a', 1, [4, 4]);
      lab(g, 'Λ°_m (KCl) = 149.8', x0 + xw - 2, Y(L0K) - 5, '#2a6be0', 'right'); lab(g, 'Λ°_m (CH₃COOH) = 390.5', x0 + xw - 2, Y(L0A) - 5, '#c2410c', 'right');
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(0), Y(strongLm(0))); g.lineTo(X(xm), Y(strongLm(xm * xm))); g.stroke();
      g.strokeStyle = '#ff6b0a'; g.lineWidth = 2.5; g.beginPath(); for (i = 1; i <= 120; i++) { var xx = Math.pow(i / 120, 2) * xm, yy = weakLm(xx * xx).L; if (i === 1) g.moveTo(X(0), Y(L0A)); g.lineTo(X(xx), Y(yy)); } g.stroke();
      lab(g, 'KCl (strong): a straight line', X(0.13), Y(strongLm(0.0169)) + 17, '#2a6be0', 'left', 'bold 11px sans-serif'); lab(g, 'CH₃COOH (weak): steep', X(0.03) + 24, Y(250), '#c2410c', 'left', 'bold 11px sans-serif');
      var s1 = strongLm(c), w = weakLm(c); line(g, X(sc), yb, X(sc), yb - yh, '#9aa6c4', 1, [3, 3]); dot(g, X(sc), Y(s1), '#2a6be0', 5.5); dot(g, X(sc), Y(w.L), '#ff6b0a', 5.5);
      var c10 = c / 10, s10 = strongLm(c10), w10 = weakLm(c10);
      o.innerHTML = '<div class="oc-eq">c = ' + sci(c, 3) + ' mol/L, √c = ' + sci(sc, 3) + ' · <b>KCl</b>: Λ<sub>m</sub> = Λ°<sub>m</sub> − A√c = 149.8 − 74 × ' + sci(sc, 3) + ' = <b>' + sci(s1, 4) + '</b> S cm² mol⁻¹, κ = Λ<sub>m</sub>c/1000 = <b>' + sci(s1 * c / 1000, 3) + '</b> S cm⁻¹</div>' +
        '<div class="oc-eq" style="margin-top:6px"><b>CH₃COOH</b>: α = ' + sci(w.a, 3) + ' (from K<sub>a</sub> = 1.8 × 10⁻⁵), Λ<sub>m</sub> = αΛ°<sub>m</sub> = ' + sci(w.a, 3) + ' × 390.5 = <b>' + sci(w.L, 4) + '</b> S cm² mol⁻¹, κ = <b>' + sci(w.L * c / 1000, 3) + '</b> S cm⁻¹</div>' +
        '<div class="oc-good">Dilute this solution ten times (to ' + sci(c10, 3) + ' mol/L): Λ<sub>m</sub> of KCl rises by a factor of only ' + (s10 / s1).toFixed(3) + ', but Λ<sub>m</sub> of CH₃COOH rises by ' + (w10.L / w.L).toFixed(2) + ' because more of the acid ionises. κ falls for both (KCl by ' + (s1 * c / (s10 * c10)).toFixed(2) + ' times, CH₃COOH by ' + (w.L * c / (w10.L * c10)).toFixed(2) + ' times). This is how a strong electrolyte is told from a weak one (2021-22 Q2).</div>' +
        '<p class="oc-small">Teaching model at 298 K. Strong electrolyte: (enrichment, beyond CBSE 2025-26) Debye–Hückel–Onsager line with an illustrative A = 74 (S cm² mol⁻¹)/(mol/L)^½, good only for dilute solutions; Λ°<sub>m</sub>(KCl) = 73.5 + 76.3 = 149.8. Weak electrolyte: Λ°<sub>m</sub> = 349.6 + 40.9 = 390.5 from Kohlrausch’s law, with K<sub>a</sub> = 1.8 × 10⁻⁵ (Ostwald’s dilution law and K<sub>a</sub> are enrichment, beyond CBSE 2025-26) and the ionisation of water ignored.</p>';
    }
  };

  /* 5 · Kohlrausch's law */
  var CATS = [{ s: 'H⁺', sym: 'H', z: 1, l: 349.6 }, { s: 'Na⁺', sym: 'Na', z: 1, l: 50.1 }, { s: 'K⁺', sym: 'K', z: 1, l: 73.5 }, { s: 'Mg²⁺', sym: 'Mg', z: 2, l: 106.0 }, { s: 'Ca²⁺', sym: 'Ca', z: 2, l: 119.0 }];
  var ANS = [{ s: 'Cl⁻', sym: 'Cl', z: 1, l: 76.3 }, { s: 'Br⁻', sym: 'Br', z: 1, l: 78.1 }, { s: 'SO₄²⁻', sym: 'SO₄', z: 2, l: 160.0, poly: true }, { s: 'CH₃COO⁻', sym: 'CH₃COO', z: 1, l: 40.9, poly: true, ac: true }];
  function saltFormula(c, a) {
    var g = gcd(c.z, a.z), nc = a.z / g, na = c.z / g, cs = c.sym + (nc > 1 ? SUBD[nc] : '');
    if (a.ac) return na === 1 ? a.sym + cs : cs + '(' + a.sym + ')' + SUBD[na];
    return cs + (na > 1 ? (a.poly ? '(' + a.sym + ')' : a.sym) + SUBD[na] : a.sym);
  }
  function ionLam(c, a) { var g = gcd(c.z, a.z), nc = a.z / g, na = c.z / g; return { nc: nc, na: na, L: nc * c.l + na * a.l }; }
  SIM.kohl = {
    html: function () {
      return '<div class="oc-ctl"><label>Cation (limiting ionic conductivity λ° in S cm² mol⁻¹)</label>' + pills('kc', CATS.map(function (c, i) { return [i, c.s + ' ' + c.l.toFixed(1)]; }), S.kc, 'or') + '</div><div class="oc-ctl"><label>Anion</label>' + pills('ka', ANS.map(function (a, i) { return [i, a.s + ' ' + a.l.toFixed(1)]; }), S.ka) + '</div><div class="oc-out" id="o-k"></div>' +
        '<h3 class="oc-sub" style="margin-top:14px">Degree of dissociation of acetic acid from conductance</h3>' + slider('km', 'measured Λ_m of CH₃COOH (S cm² mol⁻¹)', 1, 100, 0.2) + slider('kcc', 'concentration of the solution (mol/L, used only for K_a)', 0.001, 0.1, 0.001) + '<div class="oc-out" id="o-k2"></div>';
    },
    update: function () {
      var o = $('#o-k'), o2 = $('#o-k2'); if (!o || !o2) return;
      var c = CATS[S.kc], a = ANS[S.ka], F = saltFormula(c, a), r = ionLam(c, a), weak = F === 'CH₃COOH';
      var terms = (r.nc > 1 ? r.nc + ' × ' : '') + c.l.toFixed(1) + ' + ' + (r.na > 1 ? r.na + ' × ' : '') + a.l.toFixed(1);
      o.innerHTML = '<div class="oc-eq">Salt: <b>' + F + '</b> · Λ°<sub>m</sub> = ν₊λ°₊ + ν₋λ°₋ = ' + (r.nc > 1 ? r.nc + ' λ°(' + c.s + ')' : 'λ°(' + c.s + ')') + ' + ' + (r.na > 1 ? r.na + ' λ°(' + a.s + ')' : 'λ°(' + a.s + ')') + ' = ' + terms + ' = <b>' + sci(r.L, 4) + ' S cm² mol⁻¹</b> = ' + sci(r.L * 1e-4, 4) + ' S m² mol⁻¹</div>' +
        '<div class="oc-good">' + (weak ? 'Acetic acid is a weak electrolyte: its Λ°<sub>m</sub> cannot be got by extrapolating a graph, so it is calculated from ionic values like this (or from three strong electrolytes, below).' : F === 'MgCl₂' ? 'This reproduces the 2023-24 sample-paper numbers: Λ°<sub>m</sub>(MgCl₂) = 106.0 + 2 × 76.3 = 258.6, so λ°(Cl⁻) = (258.6 − 106.0)/2 = 76.3.' : 'The ions migrate independently at infinite dilution, so each contributes its own λ°, counted once for every ion in the formula.') + '</div>';
      var hcl = ionLam(CATS[0], ANS[0]).L, nac = ionLam(CATS[1], ANS[3]).L, nacl = ionLam(CATS[1], ANS[0]).L, L0 = hcl + nac - nacl, al = S.km / L0, ka = S.kcc * al * al / (1 - al);
      o2.innerHTML = '<div class="oc-eq">Λ°<sub>m</sub>(CH₃COOH) = Λ°<sub>m</sub>(HCl) + Λ°<sub>m</sub>(CH₃COONa) − Λ°<sub>m</sub>(NaCl) = ' + hcl.toFixed(1) + ' + ' + nac.toFixed(1) + ' − ' + nacl.toFixed(1) + ' = <b>' + L0.toFixed(1) + ' S cm² mol⁻¹</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">α = Λ<sub>m</sub> / Λ°<sub>m</sub> = ' + S.km + ' / ' + L0.toFixed(1) + ' = <b>' + sci(al, 3) + '</b> (' + sci(al * 100, 3) + ' % ionised)' + (al >= 1 ? ' (α cannot exceed 1: Λ<sub>m</sub> is too large for acetic acid)' : ' · K<sub>a</sub> = cα²/(1 − α) = ' + sci(ka, 3) + ' (enrichment, beyond CBSE 2025-26)') + '</div>' +
        '<p class="oc-small">NCERT limiting ionic conductivities at 298 K. In the 2022-23 sample paper (Q5) rounded graph values give 390 + 150 − 425 = 115 S cm²/mol for Λ°<sub>m</sub>(CH₃COOK); with these table values it is ' + (73.5 + 40.9).toFixed(1) + '. The default Λ<sub>m</sub> = 5.2 with c = 0.1 mol/L gives α = 0.0133 and K<sub>a</sub> about 1.8 × 10⁻⁵ (K<sub>a</sub> is enrichment).</p>';
    }
  };

  /* 6 · electrolysis and Faraday's laws */
  var ES = [
    { pill: 'Molten NaCl', ci: 'Na⁺', ai: 'Cl⁻', fill: '#fff3d9', cat: { p: 'Na', M: 23, z: 1, rx: 'Na⁺ + e⁻ → Na', col: '#cfd6e2' }, an: { p: 'Cl₂', M: 71, z: 2, gas: true, rx: '2Cl⁻ → Cl₂ + 2e⁻' }, note: 'No water is present, so Na⁺ and Cl⁻ are the only ions: sodium forms at the cathode and chlorine at the anode. This is how sodium is made.' },
    { pill: 'Aqueous NaCl, inert electrodes', ci: 'Na⁺', ai: 'Cl⁻', fill: '#eaf2fb', cat: { p: 'H₂', M: 2, z: 2, gas: true, rx: '2H₂O + 2e⁻ → H₂ + 2OH⁻' }, an: { p: 'Cl₂', M: 71, z: 2, gas: true, rx: '2Cl⁻ → Cl₂ + 2e⁻' }, note: 'Water (E° = −0.83 V) is reduced instead of Na⁺ (−2.71 V), so H₂ comes off and OH⁻ builds up: the solution turns into NaOH. At the anode Cl⁻ is oxidised in preference to water because O₂ evolution needs a large overpotential. Overall 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂ (2022-23 Q33 with KCl).' },
    { pill: 'Aqueous CuSO₄, inert electrodes', ci: 'Cu²⁺', ai: 'SO₄²⁻', fill: '#a9d3f5', cat: { p: 'Cu', M: 63.5, z: 2, rx: 'Cu²⁺ + 2e⁻ → Cu', col: '#c8743a' }, an: { p: 'O₂', M: 32, z: 4, gas: true, rx: '2H₂O → O₂ + 4H⁺ + 4e⁻' }, note: 'Cu²⁺ (E° = +0.34 V) is reduced before H⁺ (0.00 V), so copper deposits. SO₄²⁻ is not oxidised: water gives O₂, and the solution becomes acidic and loses its blue colour. (The 2024-25 key writes S₂O₈²⁻ at the anode for concentrated CuSO₄; the usual NCERT answer is O₂.)' },
    { pill: 'Aqueous CuSO₄, copper electrodes', ci: 'Cu²⁺', ai: 'SO₄²⁻', fill: '#a9d3f5', cat: { p: 'Cu', M: 63.5, z: 2, rx: 'Cu²⁺ + 2e⁻ → Cu', col: '#c8743a' }, an: { p: 'Cu', M: 63.5, z: 2, dis: true, rx: 'Cu → Cu²⁺ + 2e⁻' }, note: 'An active anode dissolves more easily than water or sulfate is oxidised, so the anode loses exactly the mass the cathode gains and no gas forms. This is electrorefining and electroplating. In 2023-24 Q16 hydrogen is not released at the cathode.' },
    { pill: 'Dilute H₂SO₄, inert electrodes', ci: 'H⁺', ai: 'SO₄²⁻', fill: '#eaf2fb', cat: { p: 'H₂', M: 2, z: 2, gas: true, rx: '2H⁺ + 2e⁻ → H₂' }, an: { p: 'O₂', M: 32, z: 4, gas: true, rx: '2H₂O → O₂ + 4H⁺ + 4e⁻' }, note: 'This is the electrolysis of water: H₂ and O₂ are collected in a 2 : 1 volume ratio (for the same charge, twice as many moles of H₂ as of O₂, since n = 2 and 4).' },
    { pill: 'Aqueous AgNO₃, silver electrodes', ci: 'Ag⁺', ai: 'NO₃⁻', fill: '#eaf2fb', cat: { p: 'Ag', M: 108, z: 1, rx: 'Ag⁺ + e⁻ → Ag', col: '#d9dde2' }, an: { p: 'Ag', M: 108, z: 1, dis: true, rx: 'Ag → Ag⁺ + e⁻' }, note: 'Silver plating: the silver anode dissolves and the same mass of silver is deposited at the cathode.' },
    { pill: 'AgNO₃ and CuSO₄ cells in series', ser: true }
  ];
  SIM.electro = {
    html: function () { return '<div class="oc-ctl"><label>Electrolyte and electrodes</label>' + pills('es', ES.map(function (x, i) { return [i, x.pill]; }), S.es, 'or') + '</div>' + slider('eI', 'current I (A)', 0.5, 5, 0.5) + slider('eT', 'time t (minutes)', 1, 120, 1) + canvas('cv-e', 340) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, d = ES[S.es], Q = S.eI * S.eT * 60, ne = Q / FARADAY, vis = Math.min(1, Math.sqrt(Q / 36000)), i;
      function prod(p) { var mol = ne / p.z; return { mol: mol, mass: mol * p.M, vol: mol * 22.4 }; }
      var head = '<div class="oc-eq">Q = I t = ' + S.eI + ' A × (' + S.eT + ' × 60 s) = <b>' + sci(Q, 4) + ' C</b> · moles of electrons = Q / F = ' + sci(Q, 4) + ' / 96 500 = <b>' + sci(ne, 4) + ' mol</b></div>';
      if (d.ser) {
        var ag = prod({ z: 1, M: 108 }), cu = prod({ z: 2, M: 63.5 }), mx = Math.max(ag.mass, cu.mass), bx = 40, bw = W - 70;
        lab(g, 'the same charge Q = ' + sci(Q, 4) + ' C flows through both cells in series', W / 2, 24, '#14213d', 'center', 'bold 12px sans-serif');
        lab(g, 'Ag⁺ + e⁻ → Ag   (n = 1, M = 108)', bx, 70, '#5b6785'); rect(g, bx, 78, Math.max(3, ag.mass / mx * bw), 26, '#d9dde2', '#14213d', 1.5); lab(g, sci(ag.mass, 4) + ' g Ag', bx + 6, 96, '#14213d', 'left', 'bold 12px sans-serif');
        lab(g, 'Cu²⁺ + 2e⁻ → Cu   (n = 2, M = 63.5)', bx, 150, '#5b6785'); rect(g, bx, 158, Math.max(3, cu.mass / mx * bw), 26, '#c8743a', '#14213d', 1.5); lab(g, sci(cu.mass, 4) + ' g Cu', bx + 6, 176, '#fff', 'left', 'bold 12px sans-serif');
        lab(g, 'm(Ag) / m(Cu) = (108 / 1) / (63.5 / 2) = ' + (ag.mass / cu.mass).toFixed(3), W / 2, 240, '#c2410c', 'center', 'bold 12px sans-serif'); lab(g, 'ratio of the equivalent masses (Faraday’s second law)', W / 2, 258, '#5b6785', 'center');
        o.innerHTML = head + '<div class="oc-eq" style="margin-top:6px">Ag: m = M I t / (nF) = 108 × ' + sci(Q, 4) + ' / (1 × 96 500) = <b>' + sci(ag.mass, 4) + ' g</b> · Cu: m = 63.5 × ' + sci(Q, 4) + ' / (2 × 96 500) = <b>' + sci(cu.mass, 4) + ' g</b> · ratio = <b>' + (ag.mass / cu.mass).toFixed(3) + '</b></div><div class="oc-good">Same charge, different cells: the masses are in the ratio of the equivalent masses M/n. The ratio does not change when you change the current or the time.</div><p class="oc-small">Teaching model: F = 96 500 C/mol, M(Ag) = 108, M(Cu) = 63.5 g/mol, every coulomb used for the deposition (100% current efficiency).</p>';
        return;
      }
      var cx = W / 2, bl = W * 0.17, br = W * 0.83, bt = H * 0.4, bb = H * 0.84, wtop = bt + 12, xc = W * 0.34, xa = W * 0.66, ew = 12, yt = H * 0.2, yw = H * 0.1;
      beaker(g, bl, bt, br - bl, bb, d.fill, wtop);
      /* battery: long line = positive, short thick line = negative */
      line(g, cx + 6, yw - 14, cx + 6, yw + 14, '#14213d', 2); line(g, cx - 6, yw - 8, cx - 6, yw + 8, '#14213d', 5);
      line(g, xc + ew / 2, yt, xc + ew / 2, yw, '#14213d', 2); line(g, xc + ew / 2, yw, cx - 6, yw, '#14213d', 2); line(g, cx + 6, yw, xa + ew / 2, yw, '#14213d', 2); line(g, xa + ew / 2, yw, xa + ew / 2, yt, '#14213d', 2);
      lab(g, '−', cx - 14, yw - 14, '#2a6be0', 'right', 'bold 14px sans-serif'); lab(g, '+', cx + 14, yw - 14, '#c2410c', 'left', 'bold 14px sans-serif'); lab(g, 'DC source', cx, yw - 22, '#5b6785', 'center', '10.5px sans-serif');
      var cth = d.cat, an = d.an, cw = ew + (cth.col ? vis * 14 : 0), aw = an.dis ? ew * (1 - 0.5 * vis) : ew;
      if (cth.col) rect(g, xc - cw / 2 + ew / 2 - 0, yt + 40, cw, bb - 8 - yt - 40, cth.col, '#14213d', 1);
      rect(g, xc, yt, ew, bb - 8 - yt, '#8a929e', '#14213d', 1); rect(g, xa + (ew - aw) / 2, yt, aw, bb - 8 - yt, an.dis ? '#c8743a' : '#8a929e', '#14213d', 1);
      function bubbles(x, n) { for (var k = 0; k < n; k++) { var bxp = x + (k % 2 ? 11 : -11) + (k % 3) * 3, byp = wtop + 20 + (k * 17) % (bb - wtop - 60); g.strokeStyle = '#5b6785'; g.fillStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.beginPath(); g.arc(bxp, byp, 3 + (k % 3), 0, 7); g.fill(); g.stroke(); } }
      if (cth.gas) bubbles(xc + ew / 2, 3 + Math.round(vis * 6)); if (an.gas) bubbles(xa + ew / 2, 3 + Math.round(vis * 6));
      for (i = 0; i < 3; i++) { var yy = wtop + 40 + i * 34; lab(g, d.ci, xc + 30, yy, '#c2410c', 'left', 'bold 10.5px sans-serif'); arrow(g, xc + 28, yy + 7, xc + 14, yy + 7, '#c2410c', 1.5); lab(g, d.ai, xa - 30, yy, '#2a6be0', 'right', 'bold 10.5px sans-serif'); arrow(g, xa - 28, yy + 7, xa - 14, yy + 7, '#2a6be0', 1.5); }
      lab(g, 'CATHODE (−)', xc + ew / 2, bb + 15, '#2a6be0', 'center', 'bold 11px sans-serif'); lab(g, 'reduction', xc + ew / 2, bb + 29, '#5b6785', 'center', '10.5px sans-serif');
      lab(g, 'ANODE (+)', xa + ew / 2, bb + 15, '#c2410c', 'center', 'bold 11px sans-serif'); lab(g, 'oxidation', xa + ew / 2, bb + 29, '#5b6785', 'center', '10.5px sans-serif');
      lab(g, cth.p + (cth.gas ? ' bubbles' : ' deposits'), xc + ew / 2, bt - 8, '#14213d', 'center', 'bold 10.5px sans-serif'); lab(g, an.dis ? 'anode dissolves' : an.p + ' bubbles', xa + ew / 2, bt - 8, '#14213d', 'center', 'bold 10.5px sans-serif');
      var pc = prod(cth), pa = prod(an);
      function line2(p, x) { return (x.gas ? 'V = ' + sci(p.vol, 3) + ' L at 273 K, 1 atm (' + sci(p.mol, 3) + ' mol × 22.4)' : 'm = M I t / (nF) = ' + x.M + ' × ' + sci(Q, 4) + ' / (' + x.z + ' × 96 500) = <b>' + sci(p.mass, 4) + ' g</b>'); }
      var extra = '';
      if (S.es === 4) extra = ' · volume ratio V(H₂) : V(O₂) = ' + sci(pc.vol, 3) + ' : ' + sci(pa.vol, 3) + ' = ' + (pc.vol / pa.vol).toFixed(2) + ' : 1';
      if (S.es === 1) extra = ' · OH⁻ formed = ' + sci(ne, 3) + ' mol (the solution becomes NaOH)';
      o.innerHTML = head + '<div class="oc-eq" style="margin-top:6px">Cathode (−): ' + cth.rx + ' · n(' + cth.p + ') = n(e⁻) / ' + cth.z + ' = ' + sci(pc.mol, 3) + ' mol · ' + line2(pc, cth) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Anode (+): ' + an.rx + ' · ' + (an.dis ? 'copper or silver lost = ' + sci(pa.mass, 4) + ' g, the same as the cathode gains' : 'n(' + an.p + ') = n(e⁻) / ' + an.z + ' = ' + sci(pa.mol, 3) + ' mol · ' + line2(pa, an)) + extra + '</div>' +
        '<div class="oc-good">' + d.note + '</div><p class="oc-small">In an electrolytic cell the anode is positive and the cathode negative, the opposite of a galvanic cell; oxidation is still at the anode. Teaching model: F = 96 500 C/mol, molar masses Na 23, Cl₂ 71, H₂ 2, Cu 63.5, O₂ 32, Ag 108 g/mol, 22.4 L/mol for gases at 273 K and 1 atm, 100% current efficiency; bubbles and coatings are only qualitative.</p>';
    }
  };

  /* 7 · batteries and fuel cells */
  var BT = [
    { pill: 'Dry cell', name: 'Dry (Leclanché) cell, a primary cell', V: 'about 1.5 V', an: 'zinc container', ca: 'graphite rod in MnO₂ and carbon', el: 'paste of NH₄Cl and ZnCl₂', aCol: '#8c98a6', cCol: '#3a3a3a', rxA: 'Zn → Zn²⁺ + 2e⁻', rxC: 'MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃', ov: 'Zn + 2MnO₂ + 2NH₄⁺ → Zn²⁺ + 2MnO(OH) + 2NH₃', note: 'Not rechargeable. As it is used the paste changes and the voltage slowly falls. NCERT notes that the NH₃ formed binds Zn²⁺ as a complex ion.', b1: 'Zn left', b2: 'MnO₂ left' },
    { pill: 'Mercury cell', name: 'Mercury cell, a primary cell', V: 'about 1.35 V', an: 'zinc–mercury amalgam', ca: 'HgO and carbon', el: 'paste of KOH and ZnO', aCol: '#aeb7c2', cCol: '#9a9a9a', rxA: 'Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', rxC: 'HgO + H₂O + 2e⁻ → Hg + 2OH⁻', ov: 'Zn(Hg) + HgO → ZnO + Hg', note: 'The overall reaction involves no ion in the solution, so the EMF stays constant at about 1.35 V throughout its life (2022-23 Q33 (a)). Mercury is poisonous. Named in NCERT and asked in the 2022-23 sample paper, but not named in the syllabus line.', b1: 'Zn(Hg) left', b2: 'HgO left' },
    { pill: 'Lead accumulator', name: 'Lead accumulator, a secondary cell', V: 'about 2 V per cell', an: 'spongy lead', ca: 'lead(IV) oxide, PbO₂', el: 'about 38% H₂SO₄ by mass', aCol: '#6f7782', cCol: '#7a4a2a', rxA: 'Pb + SO₄²⁻ → PbSO₄ + 2e⁻', rxC: 'PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O', ov: 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O', rxA2: 'PbSO₄ + 2e⁻ → Pb + SO₄²⁻', rxC2: 'PbSO₄ + 2H₂O → PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻', ov2: '2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄', note: 'On discharge PbSO₄ coats both plates and H₂SO₄ is used up, so the acid becomes less dense. Recharging forces current the other way and reverses the reactions: the Pb plate is then the cathode of an electrolytic cell. Six cells in series give about 12 V.', b1: 'Pb and PbO₂ left', b2: 'PbSO₄ on the plates' },
    { pill: 'H₂–O₂ fuel cell', name: 'Hydrogen–oxygen fuel cell (alkaline)', V: 'E° = 1.23 V', an: 'porous electrode with catalyst, H₂ supplied', ca: 'porous electrode with catalyst, O₂ supplied', el: 'aqueous KOH', aCol: '#2d2d2d', cCol: '#2d2d2d', rxA: '2H₂ + 4OH⁻ → 4H₂O + 4e⁻', rxC: 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', ov: '2H₂ + O₂ → 2H₂O', note: 'The fuel and oxygen are fed in continuously and water leaves, so the cell does not run down while they are supplied. NCERT quotes about 70% efficiency for a fuel cell against about 40% for a thermal power plant. Whether hydrogen is a green fuel depends on how it is made (2023-24 Q30 (c)).' }
  ];
  SIM.bat = {
    onpill: function () { },
    html: function () {
      var rech = S.bt === 2 && S.bm === 1;
      return '<div class="oc-ctl"><label>Cell</label>' + pills('bt', BT.map(function (x, i) { return [i, x.pill]; }), S.bt, 'or') + '</div>' +
        (S.bt === 2 ? '<div class="oc-ctl"><label>Mode</label>' + pills('bm', [[0, 'Discharging (supplying current)'], [1, 'Recharging']], S.bm) + '</div>' : '') +
        (S.bt === 3 ? slider('bh', 'hydrogen supplied (mol of H₂)', 0.5, 5, 0.5) : slider('bp', rech ? 'how far the recharge has gone (picture only, %)' : 'how far the cell has been used (picture only, %)', 0, 100, 5)) + canvas('cv-b', 350) + '<div class="oc-out" id="o-b"></div>';
    },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, b = BT[S.bt], fuel = S.bt === 3, rech = S.bt === 2 && S.bm === 1, p = S.bp / 100;
      var bx0 = W * 0.12, bx1 = W * 0.88, by0 = H * 0.3, by1 = H * 0.62, xa = W * 0.28, xc = W * 0.66, ew = 16, yt = H * 0.18, yw = H * 0.09;
      rect(g, bx0, by0, bx1 - bx0, by1 - by0, '#eaf2fb', '#14213d', 2);
      rect(g, xa, yt, ew, by1 - 8 - yt, b.aCol, '#14213d', 1); rect(g, xc, yt, ew, by1 - 8 - yt, b.cCol, '#14213d', 1);
      line(g, xa + ew / 2, yt, xa + ew / 2, yw, '#14213d', 2); line(g, xc + ew / 2, yt, xc + ew / 2, yw, '#14213d', 2);
      line(g, xa + ew / 2, yw, W / 2 - 16, yw, '#14213d', 2); line(g, W / 2 + 16, yw, xc + ew / 2, yw, '#14213d', 2);
      g.fillStyle = '#fff'; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.arc(W / 2, yw, 14, 0, 7); g.fill(); g.stroke();
      if (rech) { lab(g, '− +', W / 2, yw + 4, '#14213d', 'center', 'bold 12px sans-serif'); lab(g, 'charger', W / 2, yw - 20, '#5b6785', 'center', '10.5px sans-serif'); arrow(g, W / 2 - 24, yw - 8, xa + ew + 6, yw - 8, '#e5484d', 2); arrow(g, xc - 6, yw - 8, W / 2 + 24, yw - 8, '#e5484d', 2); }
      else { line(g, W / 2 - 9, yw - 9, W / 2 + 9, yw + 9, '#14213d', 1.5); line(g, W / 2 - 9, yw + 9, W / 2 + 9, yw - 9, '#14213d', 1.5); lab(g, 'load', W / 2, yw - 20, '#5b6785', 'center', '10.5px sans-serif'); arrow(g, xa + ew + 6, yw - 8, W / 2 - 24, yw - 8, '#e5484d', 2); arrow(g, W / 2 + 24, yw - 8, xc - 6, yw - 8, '#e5484d', 2); }
      lab(g, 'e⁻', (xa + W / 2) / 2, yw - 14, '#e5484d', 'center', 'bold 11px sans-serif');
      var aName = rech ? 'PbO₂ plate (+): anode on charge' : b.an, cName = rech ? 'Pb plate (−): cathode on charge' : b.ca;
      if (rech) { lab(g, 'Pb', xa + ew / 2, by0 + 26, '#fff', 'center', 'bold 10px sans-serif'); }
      lab(g, '−', xa + ew / 2, by1 + 14, '#2a6be0', 'center', 'bold 14px sans-serif'); lab(g, '+', xc + ew / 2, by1 + 14, '#c2410c', 'center', 'bold 14px sans-serif');
      var ly = by1 + 36;
      if (rech) {
        lab(g, 'Left plate, Pb (−): CATHODE on charge (reduction)', 10, ly, '#2a6be0', 'left', 'bold 10.5px sans-serif'); lab(g, 'Right plate, PbO₂ (+): ANODE on charge (oxidation)', 10, ly + 16, '#c2410c', 'left', 'bold 10.5px sans-serif');
      } else {
        lab(g, 'Anode (−): ' + b.an, 10, ly, '#c2410c', 'left', 'bold 10.5px sans-serif'); lab(g, 'Cathode (+): ' + b.ca, 10, ly + 16, '#1a8f5a', 'left', 'bold 10.5px sans-serif');
      }
      lab(g, 'Electrolyte: ' + b.el, 10, ly + 32, '#5b6785', 'left', '10.5px sans-serif');
      if (fuel) {
        arrow(g, xa + ew / 2, yt - 4 + 8, xa + ew / 2, yt + 24, '#2a6be0', 2); lab(g, 'H₂ in', xa - 6, yt + 20, '#2a6be0', 'right', 'bold 10.5px sans-serif');
        arrow(g, xc + ew / 2, yt - 4 + 8, xc + ew / 2, yt + 24, '#1a8f5a', 2); lab(g, 'O₂ in', xc + ew + 6, yt + 20, '#1a8f5a', 'left', 'bold 10.5px sans-serif');
        arrow(g, W / 2, by1 - 30, W / 2, by1 + 4, '#7c3aed', 2); lab(g, 'H₂O out', W / 2 + 8, by1 - 8, '#7c3aed', 'left', 'bold 10.5px sans-serif');
      } else {
        var f1 = 1 - p, f2 = 1 - p, ty = ly + 56;
        if (S.bt === 2) { f1 = rech ? p : 1 - p; f2 = rech ? 1 - p : p; }
        lab(g, b.b1, 10, ty, '#5b6785'); rect(g, W * 0.46, ty - 10, Math.max(2, f1 * W * 0.46), 12, '#1a8f5a', '#14213d', 1);
        lab(g, b.b2, 10, ty + 20, '#5b6785'); rect(g, W * 0.46, ty + 10, Math.max(2, f2 * W * 0.46), 12, '#c2410c', '#14213d', 1);
        lab(g, 'schematic, not to scale', W - 8, by0 - 6, '#9aa6c4', 'right', '10px sans-serif');
      }
      var html = '<div class="oc-eq"><b>' + b.name + '</b> · EMF ' + b.V + '</div>';
      if (S.bt === 2) {
        html += '<div class="oc-eq" style="margin-top:6px">' + (rech ? 'Recharging: Pb plate (cathode): ' + b.rxA2 + '<br>PbO₂ plate (anode): ' + b.rxC2 + '<br>Overall: <b>' + b.ov2 + '</b>' : 'Discharging: Pb plate (anode, −): ' + b.rxA + '<br>PbO₂ plate (cathode, +): ' + b.rxC + '<br>Overall: <b>' + b.ov + '</b>') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Charge per mole of H₂SO₄ used on discharge = 96 500 C (2 mol e⁻ for 2 mol H₂SO₄) · work from one cell: w<sub>max</sub> = nFE = 2 × 96 500 × 2.0 = <b>386 000 J = 386 kJ</b> per mole of Pb used (2023-24 Q30)</div>';
      } else if (fuel) {
        var n = S.bh, ne = 2 * n, Q = ne * FARADAY, Wk = Q * 1.23 / 1000;
        html += '<div class="oc-eq" style="margin-top:6px">Anode (−): ' + b.rxA + '<br>Cathode (+): ' + b.rxC + '<br>Overall: <b>' + b.ov + '</b> · E° = 0.40 − (−0.83) = <b>1.23 V</b> (n = 4)</div>' +
          '<div class="oc-eq" style="margin-top:6px">ΔG° = −nFE° = −4 × 96 500 × 1.23 = <b>−474.8 kJ</b> per 2 mol H₂, which is −237.4 kJ per mole of H₂ · for ' + n + ' mol H₂: n(e⁻) = 2 × ' + n + ' = ' + ne + ' mol, Q = ' + ne + ' × 96 500 = <b>' + sci(Q, 4) + ' C</b>, maximum work = Q × E = ' + sci(Q, 4) + ' × 1.23 = <b>' + sci(Wk, 4) + ' kJ</b> · O₂ used = ' + sci(n / 2, 3) + ' mol, water formed = ' + n + ' mol = ' + sci(n * 18, 3) + ' g</div>';
      } else {
        html += '<div class="oc-eq" style="margin-top:6px">Anode (−): ' + b.rxA + '<br>Cathode (+): ' + b.rxC + '<br>Overall: <b>' + b.ov + '</b></div>';
      }
      o.innerHTML = html + '<div class="oc-good">' + b.note + '</div><p class="oc-small">Teaching model with the typical EMF values quoted in NCERT. F = 96 500 C/mol; E°(O₂/OH⁻) = +0.40 V and E°(H₂O/H₂) = −0.83 V give the fuel-cell E°. A real cell’s voltage depends on its condition; the bars and the picture are schematic.</p>';
    }
  };

  /* 8 · corrosion and its prevention */
  SIM.corr = {
    html: function () {
      return '<div class="oc-ctl"><label>Surface</label>' + pills('cc', [[0, 'Bare iron'], [1, 'Zinc-coated (galvanised)'], [2, 'Tin-coated']], S.cc, 'or') + '</div><div class="oc-ctl"><label>Coating</label>' + pills('cs', [[0, 'Intact'], [1, 'Scratched through to the iron']], S.cs) + '</div><div class="oc-ctl"><label>Surroundings</label>' + pills('ce', [[0, 'Moist air'], [1, 'Dry air']], S.ce) + '</div>' + canvas('cv-k', 330) + '<div class="oc-out" id="o-k3"></div>';
    },
    update: function () {
      var o = $('#o-k3'), C = ctx2d('cv-k'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, coat = S.cc, scr = coat === 0 ? 1 : S.cs, dry = S.ce === 1, x0 = W * 0.06, x1 = W * 0.94, yT = H * 0.5, yB = H * 0.64, gw = W * 0.1, gx = W / 2 - gw / 2, i;
      var COL = coat === 1 ? '#9fb4c8' : '#d3d7dd';
      rect(g, x0, yT, x1 - x0, yB - yT, '#6b7380', '#14213d', 1.5);
      if (coat > 0) { rect(g, x0, yT - 8, x1 - x0, 8, COL, '#14213d', 1); rect(g, x0, yB, x1 - x0, 8, COL, '#14213d', 1); if (scr) { rect(g, gx, yT - 9, gw, 9, '#fff'); } }
      lab(g, coat === 0 ? 'iron' : coat === 1 ? 'zinc coating on iron' : 'tin coating on iron', x0 + 4, yB + 26, '#5b6785', 'left', '10.5px sans-serif');
      var wet = !dry, rustOn = wet && ((coat === 0) || (coat === 2 && scr)), znOn = wet && coat === 1 && scr;
      if (wet) { g.fillStyle = 'rgba(120,180,240,.30)'; g.strokeStyle = '#6aa8e8'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(W / 2, yT - 8, W * 0.3, H * 0.2, 0, Math.PI, 2 * Math.PI); g.closePath(); g.fill(); g.stroke(); lab(g, 'water drop with dissolved O₂ and CO₂', W / 2, yT - H * 0.2 - 12, '#2a6be0', 'center', '10.5px sans-serif'); }
      if (rustOn) { g.fillStyle = '#b4531f'; g.beginPath(); g.ellipse(W / 2, yT, coat === 0 ? 20 : gw / 2, 8, 0, 0, 7); g.fill(); }
      var ymid = (yT + yB) / 2, exp = [];
      if (rustOn && coat === 0) {
        arrow(g, W / 2 - 24, ymid, W * 0.3, ymid, '#e5484d', 2); arrow(g, W / 2 + 24, ymid, W * 0.7, ymid, '#e5484d', 2); lab(g, 'e⁻', W * 0.4, ymid - 5, '#fff', 'center', 'bold 11px sans-serif'); lab(g, 'e⁻', W * 0.6, ymid - 5, '#fff', 'center', 'bold 11px sans-serif');
        arrow(g, W * 0.24, yT - H * 0.2 + 8, W * 0.24, yT - 10, '#1a8f5a', 2); arrow(g, W * 0.76, yT - H * 0.2 + 8, W * 0.76, yT - 10, '#1a8f5a', 2); lab(g, 'O₂', W * 0.24, yT - H * 0.2 + 2, '#1a8f5a', 'center', 'bold 10.5px sans-serif'); lab(g, 'O₂', W * 0.76, yT - H * 0.2 + 2, '#1a8f5a', 'center', 'bold 10.5px sans-serif');
        lab(g, 'ANODE: Fe → Fe²⁺ + 2e⁻', W / 2, yB + 44, '#c2410c', 'center', 'bold 11px sans-serif'); lab(g, 'CATHODE: O₂ is reduced here', W * 0.5, yB + 60, '#1a8f5a', 'center', 'bold 11px sans-serif');
        lab(g, 'rust, Fe₂O₃·xH₂O', W / 2, yT + 4 - 14, '#b4531f', 'center', 'bold 10.5px sans-serif');
      } else if (znOn) {
        arrow(g, gx - 8, ymid, gx + gw / 2 - 6, ymid, '#e5484d', 2); arrow(g, gx + gw + 8, ymid, gx + gw / 2 + 6, ymid, '#e5484d', 2); lab(g, 'e⁻', gx - 18, ymid - 6, '#fff', 'center', 'bold 11px sans-serif'); lab(g, 'e⁻', gx + gw + 18, ymid - 6, '#fff', 'center', 'bold 11px sans-serif');
        lab(g, 'ANODE (zinc): Zn → Zn²⁺ + 2e⁻', W / 2, yB + 44, '#c2410c', 'center', 'bold 11px sans-serif'); lab(g, 'CATHODE (exposed iron): O₂ is reduced, iron is protected', W / 2, yB + 60, '#1a8f5a', 'center', 'bold 10.5px sans-serif');
        lab(g, 'Zn²⁺', gx - 14, yT - 14, '#c2410c', 'right', 'bold 10.5px sans-serif');
      } else if (rustOn && coat === 2) {
        arrow(g, gx + gw / 2 - 10, ymid, gx - 14, ymid, '#e5484d', 2); arrow(g, gx + gw / 2 + 10, ymid, gx + gw + 14, ymid, '#e5484d', 2);
        lab(g, 'ANODE (exposed iron): Fe → Fe²⁺ + 2e⁻, rusts', W / 2, yB + 44, '#c2410c', 'center', 'bold 11px sans-serif'); lab(g, 'CATHODE (tin surface): O₂ is reduced', W / 2, yB + 60, '#1a8f5a', 'center', 'bold 11px sans-serif');
      } else if (dry) { lab(g, 'no water, so no electrolyte and no corrosion cell', W / 2, yB + 44, '#5b6785', 'center', 'bold 11px sans-serif'); }
      else { lab(g, 'the intact coating keeps water and O₂ off the iron: barrier protection', W / 2, yB + 44, '#1a8f5a', 'center', 'bold 11px sans-serif'); }
      var html;
      if (dry) html = '<div class="oc-eq">Dry air: there is no moisture to act as the electrolyte, so no corrosion cell can form and corrosion is negligible.</div>';
      else if (coat === 0) html = '<div class="oc-eq">Anode: Fe → Fe²⁺ + 2e⁻ (E° = −0.44 V) · Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = +1.23 V) · Overall: 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O<br>E°<sub>cell</sub> = 1.23 − (−0.44) = <b>+1.67 V</b>, so it is spontaneous; then 4Fe²⁺ + O₂ + (4 + 2x)H₂O → 2Fe₂O₃·xH₂O + 8H⁺ (rust)</div><div class="oc-good">A tiny galvanic cell forms on the iron surface itself: the rusting spot is the anode and the spot where oxygen is available is the cathode.</div>';
      else if (coat === 1 && !scr) html = '<div class="oc-eq">Zinc coating intact: the iron is cut off from water and oxygen (barrier protection).</div><div class="oc-good">Even when the coating is later scratched, zinc keeps protecting the iron: switch to “scratched” to see why.</div>';
      else if (coat === 1) html = '<div class="oc-eq">E°(Zn²⁺/Zn) = −0.76 V is lower than E°(Fe²⁺/Fe) = −0.44 V, so zinc is the anode: Zn → Zn²⁺ + 2e⁻ · cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O · E°<sub>cell</sub> = 1.23 − (−0.76) = <b>+1.99 V</b></div><div class="oc-good">The zinc is sacrificed and the exposed iron is the cathode, so it does not rust (sacrificial protection). This is why zinc coating, or a zinc or magnesium block, protects iron (2023-24 Q31 (b): Zn, not Ni).</div>';
      else if (!scr) html = '<div class="oc-eq">Tin coating intact: the iron is cut off from water and oxygen (barrier protection only).</div><div class="oc-good">Tin only works while it is unbroken: switch to “scratched” to see what happens.</div>';
      else html = '<div class="oc-eq">E°(Sn²⁺/Sn) = −0.14 V is higher than E°(Fe²⁺/Fe) = −0.44 V, so iron is the anode: Fe → Fe²⁺ + 2e⁻ · the tin surface is the cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O · E°<sub>cell</sub> = <b>+1.67 V</b></div><div class="oc-good">Once the tin is scratched the iron is the more reactive metal in the pair, so it corrodes, typically faster than bare iron would. Tin plating protects only while it is unbroken.</div>';
      o.innerHTML = html + '<p class="oc-small">Teaching model with standard NCERT E° values at 298 K; real corrosion depends on the electrolyte, pH, oxygen supply and temperature. Prevention also uses paint, grease, enamel and cathodic protection with sacrificial blocks.</p>';
    }
  };

  var SIMS = [
    { id: 'cell', icon: '🔋', title: 'Galvanic cell builder', desc: 'Pick two metals: see which is the anode and cathode, the direction of the electrons and the salt-bridge ions, E°, ΔG° and K.' },
    { id: 'nernst', icon: '📈', title: 'Nernst equation', desc: 'Change the concentrations in three cells (or the pH of a hydrogen electrode): E, Q, ΔG and K, and how E falls to zero at equilibrium.' },
    { id: 'series', icon: '📊', title: 'Electrochemical series and spontaneity', desc: 'Choose a reducing and an oxidising agent: E°cell, whether the reaction goes, the balanced equation and whether a metal liberates H₂.' },
    { id: 'cond', icon: '💧', title: 'Molar conductivity against √c', desc: 'A strong and a weak electrolyte: Λm, κ and α as you dilute, with the limiting values (the K_a line is enrichment, beyond CBSE 2025-26).' },
    { id: 'kohl', icon: '🧮', title: 'Kohlrausch’s law calculator', desc: 'Add the ionic conductivities of any cation and anion to get Λ°m, and find α for acetic acid (the K_a line is enrichment, beyond CBSE 2025-26).' },
    { id: 'electro', icon: '⚡', title: 'Electrolysis and Faraday’s laws', desc: 'Products at each electrode for six electrolytes, and the mass or gas volume for any current and time.' },
    { id: 'bat', icon: '🔌', title: 'Batteries and fuel cells', desc: 'Dry cell, mercury cell, lead accumulator (discharging and recharging) and the H₂–O₂ fuel cell, with the reactions and the work.' },
    { id: 'corr', icon: '🛠️', title: 'Corrosion and prevention', desc: 'Bare, zinc-coated and tin-coated iron, intact or scratched, in moist or dry air: who is the anode, who is protected.' }
  ];
  var RERENDER = ['sy', 'bt', 'bm'];

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Electrochemistry', MARKS = 9;
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };
  var ECOUPLES = [[2.87, 'F₂ + 2e⁻ → 2F⁻'], [1.51, 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O'], [1.36, 'Cl₂ + 2e⁻ → 2Cl⁻'], [1.33, 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O'], [1.23, 'O₂ + 4H⁺ + 4e⁻ → 2H₂O'], [1.09, 'Br₂ + 2e⁻ → 2Br⁻'], [0.97, 'NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O'], [0.80, 'Ag⁺ + e⁻ → Ag'], [0.77, 'Fe³⁺ + e⁻ → Fe²⁺'], [0.54, 'I₂ + 2e⁻ → 2I⁻'], [0.34, 'Cu²⁺ + 2e⁻ → Cu'], [0.00, '2H⁺ + 2e⁻ → H₂'], [-0.13, 'Pb²⁺ + 2e⁻ → Pb'], [-0.14, 'Sn²⁺ + 2e⁻ → Sn'], [-0.25, 'Ni²⁺ + 2e⁻ → Ni'], [-0.40, 'Cd²⁺ + 2e⁻ → Cd'], [-0.44, 'Fe²⁺ + 2e⁻ → Fe'], [-0.74, 'Cr³⁺ + 3e⁻ → Cr'], [-0.76, 'Zn²⁺ + 2e⁻ → Zn'], [-0.83, '2H₂O + 2e⁻ → H₂ + 2OH⁻'], [-1.66, 'Al³⁺ + 3e⁻ → Al'], [-2.36, 'Mg²⁺ + 2e⁻ → Mg'], [-2.71, 'Na⁺ + e⁻ → Na'], [-2.93, 'K⁺ + e⁻ → K'], [-3.05, 'Li⁺ + e⁻ → Li']];

  function fullPapers() { return ANA ? ANA.papers.filter(function (p) { return p.id !== '2021-22'; }) : []; }

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and reactions'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Electrochemistry is Unit II of the Class 12 Chemistry syllabus (CBSE 2025-26) and carries ' + MARKS + ' of the 70 marks. It joins chemistry to electricity and to energy: a spontaneous reaction can drive a current, and a current can drive a reaction. The chapter has three parts: cells and their EMF, conductance, and electrolysis with its applications. Learn the sign rules first, then the numbers.</p>' +
      '<ol class="oc-steps"><li><b>Cells.</b> Anode, cathode, the direction of the electrons and the salt-bridge ions. Use the galvanic cell builder: pick Zn and Cu, then Cu and Ag, and check which one is the anode each time.</li>' +
      '<li><b>E° and the series.</b> E°cell = E°right − E°left, and what the sign means. Use the series lab to predict which reactions go.</li>' +
      '<li><b>Nernst, ΔG and K.</b> How E changes with concentration, and how E° gives ΔG° and K. Drag the concentration sliders and watch E fall toward zero.</li>' +
      '<li><b>Conductance.</b> κ, Λm, cell constant and how they change on dilution for strong and weak electrolytes.</li>' +
      '<li><b>Kohlrausch’s law.</b> Add ionic values to get Λ°m, and find Λ°m of a weak electrolyte from three strong ones.</li>' +
      '<li><b>Electrolysis and Faraday.</b> Products at each electrode, and masses and gas volumes from the charge.</li>' +
      '<li><b>Batteries and corrosion.</b> Reactions of the dry cell, lead accumulator and fuel cell, and how zinc, tin and paint protect iron.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['E°_{cell} = E°_{R} − E°_{L}', 'cathode minus anode, reduction potentials'], ['ΔG° = −nFE°_{cell}', 'Gibbs energy from the EMF, F = 96 500 C/mol'], ['E = E° − (0.059 / n) log Q', 'Nernst equation at 298 K'], ['Λ_m = κ × 1000 / c', 'molar conductivity, S cm² mol⁻¹'], ['Λ°_m = ν₊ λ°₊ + ν₋ λ°₋', 'Kohlrausch’s law'], ['m = M I t / (n F)', 'Faraday’s law of electrolysis']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + fx(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short answers and numericals</h3><p>Board questions ask for cell diagrams, products of electrolysis, Kohlrausch and Nernst numericals, batteries and corrosion. See the Past papers tab for the exact questions. Name the anode and cathode and show the electron flow every time.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Numerical problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Tagged topics include spontaneity of a cell, the Nernst equation with the reaction quotient and with an Ag⁺ concentration, and fuel-cell work.' : 'Nernst, ΔG and K, Faraday, and conductance numericals.') + ' Chapter 1 (Solutions) and Chapter 3 (Chemical Kinetics) are the neighbouring chapters of the physical chemistry block.</p></div></div>';
  }

  function renderFormulas() {
    var ions = CATS.map(function (c) { return '<tr><td>' + c.s + '</td><td>' + c.l.toFixed(1) + '</td></tr>'; }).join(''), ans = ANS.map(function (c) { return '<tr><td>' + c.s + '</td><td>' + c.l.toFixed(1) + '</td></tr>'; }).join('');
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and reaction sheet</h2><p class="oc-lead">Every formula and reaction in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or reaction</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Galvanic cell and electrolytic cell side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Galvanic (voltaic) cell</th><th>Electrolytic cell</th></tr>' +
      [['Energy change', 'chemical to electrical', 'electrical to chemical'], ['Reaction', 'spontaneous (E°cell > 0)', 'forced by an outside source (E°cell < 0 for the reaction)'], ['Anode', 'oxidation, negative (−)', 'oxidation, positive (+)'], ['Cathode', 'reduction, positive (+)', 'reduction, negative (−)'], ['Electrons', 'anode to cathode through the wire', 'from the source into the cathode, out of the anode'], ['Example', 'Daniell cell, dry cell, lead accumulator on discharge', 'electrolysis of NaCl, electroplating, lead accumulator on recharge']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Standard electrode potentials (selected, NCERT, 298 K, as reduction)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>E° (V)</th><th>Half-reaction</th></tr>' + ECOUPLES.map(function (c) { return '<tr><td style="white-space:nowrap"><b>' + sgn(c[0], 2).replace('+0.00', '0.00') + '</b></td><td>' + esc(c[1]) + '</td></tr>'; }).join('') + '</table></div><p class="oc-small">Derived, not from the table: E°(O₂/OH⁻) = 1.23 − 0.83 = +0.40 V for O₂ + 2H₂O + 4e⁻ → 4OH⁻.</p>' +
      '<h3 class="oc-sub">Limiting ionic molar conductivities, λ° (S cm² mol⁻¹, 298 K)</h3><div class="oc-two"><div class="oc-scroll"><table class="oc-tbl"><tr><th>Cation</th><th>λ°</th></tr>' + ions + '</table></div><div class="oc-scroll"><table class="oc-tbl"><tr><th>Anion</th><th>λ°</th></tr>' + ans + '</table></div></div>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['Faraday constant F', '96 500 C/mol (exact 96 485)'], ['Gas constant R', '8.314 J/(mol K)'], ['2.303RT/F at 298 K', '0.059 V'], ['Molar volume of a gas', '22.4 L/mol at 273 K and 1 atm'], ['Conductance, conductivity', 'S (Ω⁻¹); S cm⁻¹ = 100 S m⁻¹'], ['Molar conductivity', 'S cm² mol⁻¹; 1 S m² mol⁻¹ = 10⁴ S cm² mol⁻¹'], ['Charge', 'C = A × s'], ['Gibbs energy', 'J per mole of reaction as written']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, full = fullPapers(), comp = full.map(function (p) { return p.marks; }), term = ANA.papers.filter(function (p) { return p.id === '2021-22'; })[0], avg = comp.length ? comp.reduce(function (a, b) { return a + b; }, 0) / comp.length : 0;
    var html = '<h2 class="oc-sec">Past papers: where Electrochemistry marks come from</h2><p class="oc-lead">The official CBSE Chemistry sample papers 2021-22 (Term 2) to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE syllabus</span><div class="oc-big" style="margin-top:8px">' + MARKS + '</div><p>marks of 70 for Unit II, Electrochemistry (CBSE 2025-26 course structure)</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (comp.length ? Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) : '–') + '</div><p>marks per full 70-mark paper (2022-23 to 2024-25; mean ' + avg.toFixed(1) + '), not counting internal-choice alternatives' + (term ? '. The 2021-22 Term 2 paper (35 marks) had ' + term.marks + '.' : '') + '</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Electrochemistry questions of ' + ANA.phys + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Electrochemistry question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) or (VI) are the internal-choice or visually-challenged alternative and are not counted in the marks per paper. The 2021-22 paper was Term 2 (35 marks); the 2025-26 paper (read from a Hindi copy of the paper) is tagged, but its marks are not used in the averages. 2023-24 Q31 is a seven-part “attempt any five” question of which only part (b), the sacrificial electrode, is Electrochemistry, so only 1 mark is counted; the rest belongs to the d- and f-block chapter. The 2022-23 case study on melting points of salt solutions is Solutions, and the 2021-22 electrodialysis question is a colloid topic not in the rationalised syllabus. Some marking schemes carry slips: the 2021-22 Q10 key writes the cell diagram with the electrodes reversed; the 2022-23 Q33 OR (c) key omits the minus sign of ΔG° (it is −55.97 kJ/mol); and the 2024-25 Q28 key writes −0.15 for +0.15 V, giving −1.66 V where the numbers give about −1.67 V. The 2022-23 Q33 (c) answer of pH 10 cannot belong to an HCl solution, so treat it as a Nernst exercise.</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['Kohlrausch’s law and ionic conductivities', '2022-23 Q5; 2023-24 Q23 (b); 2024-25 Q22 (b).'], ['How conductivity or molar conductivity changes with concentration, strong against weak electrolytes', '2021-22 Q2; 2023-24 Q1; 2024-25 Q14.'], ['Nernst equation, ΔG° and K from E°', '2021-22 Q10; 2022-23 Q33 and its OR; 2024-25 Q28.'], ['Products of electrolysis', '2022-23 Q33 (b); 2023-24 Q16; 2024-25 Q22 (a).'], ['Cells: diagram, anode and cathode, salt bridge', '2021-22 Q10; 2023-24 Q23 (a); 2024-25 Q19.'], ['Batteries and fuel cells', '2022-23 Q33 (a) (mercury cell); 2023-24 Q30 (lead accumulator and hydrogen).'], ['Corrosion and sacrificial protection', '2022-23 Q23; 2023-24 Q31 (b).']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">Check the table above for every question; no topic here should be assumed to repeat in a later paper.</p>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Electrochemistry across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Electrochemistry practice after you finish this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Clean diagrams, correct signs and units earn the marks in this chapter.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The Daniell cell: diagram, anode and cathode reactions, the overall reaction, the cell notation, the direction of the electrons and the salt-bridge ions.', 'E°cell = E°R − E°L, the hydrogen electrode, and how to read the electrochemical series.', 'The Nernst equation at 298 K, ΔG° = −nFE° and log K = nE°/0.059, with Q written correctly.', 'Conductivity, molar conductivity, the cell constant, the units, and the Λm against √c graphs for strong and weak electrolytes.', 'Kohlrausch’s law with ν₊ and ν₋, and Λ° of a weak electrolyte from three strong ones.', 'Faraday’s laws, m = M I t / (nF), and the products at each electrode for NaCl (molten and aqueous), CuSO₄ and dilute H₂SO₄.', 'The reactions of the dry cell, lead accumulator and H₂–O₂ fuel cell, and the mercury cell’s constant voltage.', 'Corrosion of iron: anode, cathode, overall reaction, rust, and sacrificial protection.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Label the anode and cathode in every cell diagram, with the direction of the electrons and the salt-bridge ions.', 'Write each half-reaction and balance atoms and charge; then add them so the electrons cancel.', 'In a Nernst or ΔG numerical write the formula, then substitute with units, and give the final answer with its sign and unit.', 'For electrolysis give the reaction at both electrodes and say why that species is discharged (E° or overpotential).', 'Write the cell notation with the anode on the left: Zn | Zn²⁺ || Cu²⁺ | Cu.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Find the anode and cathode first, then E°cell; a positive E°cell means the reaction as written is spontaneous.', 'In Nernst problems count n from the balanced equation and write Q from the stoichiometric coefficients.', 'For Faraday problems convert to coulomb first; for gases use n = 2 for H₂ and Cl₂ and n = 4 for O₂.', 'Add ΔG° values, not E° values, when combining half-reactions with different numbers of electrons (enrichment).', 'Check units: S cm² mol⁻¹ against S m² mol⁻¹ differ by 10⁴; joule against kilojoule in ΔG°.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 3: cells, E° and the series, the Nernst equation. Galvanic cell, series and Nernst labs. Ten numericals on E°cell, Q, ΔG° and K.'], ['Days 4 to 7', 'Topics 4 to 8: conductance, Kohlrausch, electrolysis, batteries and corrosion. Conductivity, Kohlrausch, electrolysis, battery and corrosion labs. Write the cell diagram, the lead accumulator and the corrosion reactions from memory, then do the past-paper questions. Topic 9 is enrichment: read it last.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and reactions</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula or reaction</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider or press a button and check your prediction against the numbers. They are teaching models with standard NCERT values, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula or reaction.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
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
      if (RERENDER.indexOf(d.pill) > -1) { if (SIM[state.sim].onpill) SIM[state.sim].onpill(d.pill); return rerender(); }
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
