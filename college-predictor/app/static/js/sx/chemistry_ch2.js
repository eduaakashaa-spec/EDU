/* Chemistry Studio (Class 12), Chapter 2 Electrochemistry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 and the rationalised NCERT chapter, as on the lesson page static/js/chemistry_ch2.js. Constants: F = 96 500 C/mol,
   2.303RT/F = 0.059 V at 298 K, E° and limiting ionic conductivities from the NCERT tables. */
(function () {
  var F = window.SX_FIG, C = F.C, ACID = '#fff1d6', ZN = '#9aa6bf', CU = '#d9a066';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // a small ion: a circle with its sign
  function ion(x, y, sg) { var c = sg === '+' ? C.bad : C.navy; return F.circ(x, y, 6, { fill: sg === '+' ? '#ffdede' : '#dde7fb', c: c, w: 1.2 }) + F.lab(x, y + 0.5, sg, { s: 9, b: 1, c: c }); }

  // ---- figures (each a function, so every place gets its own copy)
  function fDaniell() { return F.cell({ an: 'Zn (−)', cat: 'Cu (+)', ansol: 'Zn²⁺', catsol: 'Cu²⁺', label: 'Daniell cell: a zinc anode in zinc sulphate and a copper cathode in copper sulphate, joined by a salt bridge; electrons flow from zinc to copper through the wire' }); }
  function fSHE() {
    var s = F.beakerFrag(20, 44, 92, 74, { level: 0.68, fill: ACID }) + F.rect(56, 22, 20, 74, { c: C.navy, w: 1.4 }) + F.rect(60, 96, 12, 12, { fill: '#c8ccd6', c: C.ink, w: 1.2 }) +
      F.circ(56, 100, 2.5, { c: C.navy, w: 1 }) + F.circ(77, 94, 3, { c: C.navy, w: 1 }) + F.circ(54, 88, 2, { c: C.navy, w: 1 }) + F.arrow(66, 4, 66, 20, { c: C.or, w: 1.6, h: 5 }) +
      F.line(72, 100, 118, 100, { c: C.mut, w: 1 }) + F.line(96, 84, 118, 84, { c: C.mut, w: 1 }) +
      T(78, 10, 'H₂ gas, 1 bar', { a: 'start', s: 10 }) + T(122, 100, 'Pt foil', { a: 'start', s: 10 }) + T(122, 84, 'H⁺, 1 M', { a: 'start', s: 10 }) + T(95, 126, 'E° = 0.00 V by definition', { s: 10, c: C.bad });
    return F.svg(190, 134, s, 'the standard hydrogen electrode: hydrogen gas at 1 bar bubbles over a platinum foil dipped in a solution of hydrogen ions at 1 M');
  }
  function fSeries() {
    var rows = [['F₂/F⁻', '+2.87'], ['Ag⁺/Ag', '+0.80'], ['Cu²⁺/Cu', '+0.34'], ['H⁺/H₂', '0.00'], ['Zn²⁺/Zn', '−0.76'], ['Li⁺/Li', '−3.05']], s = F.line(80, 8, 80, 122, { c: C.mut, w: 1.6 });
    rows.forEach(function (r, i) { var y = 14 + i * 20; s += F.dot(80, y, i === 3 ? C.bad : C.navy, 3) + T(72, y, r[0], { a: 'end', s: 10.5 }) + T(88, y, r[1], { a: 'start', s: 10.5, c: i === 3 ? C.bad : C.or }); });
    s += F.arrow(136, 108, 136, 22, { c: C.teal, w: 1.6, h: 6, both: 1 }) + T(144, 14, 'stronger', { a: 'start', s: 9.5, c: C.teal }) + T(144, 26, 'oxidant', { a: 'start', s: 9.5, c: C.teal }) +
      T(144, 104, 'stronger', { a: 'start', s: 9.5, c: C.teal }) + T(144, 116, 'reductant', { a: 'start', s: 9.5, c: C.teal });
    return F.svg(200, 130, s, 'the electrochemical series: standard reduction potentials from fluorine at plus 2.87 V down to lithium at minus 3.05 V');
  }
  function fNernst() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'log Q', y: 'E cell', label: 'cell potential falls in a straight line as log Q rises, slope minus 0.059 over n; it reaches zero when Q equals K',
      extra: F.line(30, 26, 150, 100, { c: C.or, w: 2.2 }) + F.dot(30, 26, C.navy, 3) + T(40, 18, 'E°', { a: 'start', c: C.navy }) + T(100, 40, 'slope = −0.059/n', { a: 'start', s: 9.5, b: 0, c: C.ink }) +
        F.dot(150, 100, C.bad, 3.4) + T(150, 112, 'log K', { c: C.bad, s: 10 }) + T(156, 84, 'E = 0', { a: 'start', c: C.bad, s: 10 }) });
  }
  function fTri() {
    function box(x, y, t) { return F.rect(x - 26, y - 11, 52, 22, { fill: C.f1, c: C.navy, w: 1.3, r: 6 }) + T(x, y, t, { s: 11.5 }); }
    var s = F.line(88, 30, 50, 84, { c: C.mut, w: 1.4 }) + F.line(112, 30, 150, 84, { c: C.mut, w: 1.4 }) + F.line(66, 96, 134, 96, { c: C.mut, w: 1.4 }) +
      box(100, 20, 'ΔG°') + box(40, 96, 'E°cell') + box(160, 96, 'K') +
      T(60, 52, '−nFE°', { a: 'end', s: 10, c: C.or }) + T(140, 52, '−RT ln K', { a: 'start', s: 10, c: C.or }) + T(100, 116, 'log K = nE°/0.059', { s: 9.5, c: C.or, b: 0 });
    return F.svg(200, 124, s, 'the triangle linking standard Gibbs energy, standard cell potential and the equilibrium constant');
  }
  function fElectrolysis() {
    var s = F.beakerFrag(30, 50, 130, 68, { level: 0.82 }) + F.rect(56, 36, 9, 72, { fill: ZN, c: C.ink, w: 1.2 }) + F.rect(126, 36, 9, 72, { fill: ZN, c: C.ink, w: 1.2 }) +
      F.path('M60 36 L60 20 L91 20', { c: C.ink, w: 1.4 }) + F.path('M99 20 L130 20 L130 36', { c: C.ink, w: 1.4 }) + F.cellSym(95, 20) +
      ion(84, 78, '−') + F.arrow(78, 78, 68, 78, { c: C.navy, w: 1.2, h: 4 }) + ion(108, 94, '+') + F.arrow(114, 94, 124, 94, { c: C.bad, w: 1.2, h: 4 }) +
      T(60, 128, 'anode (+)', { s: 10 }) + T(131, 128, 'cathode (−)', { s: 10 });
    return F.svg(190, 136, s, 'electrolysis: an outside battery drives anions to the positive anode and cations to the negative cathode');
  }
  function fCondCell() {
    var s = F.rect(40, 26, 110, 70, { fill: C.water, c: C.navy, w: 1.2 }) + F.rect(48, 34, 8, 54, { fill: '#c8ccd6', c: C.ink, w: 1.2 }) + F.rect(134, 34, 8, 54, { fill: '#c8ccd6', c: C.ink, w: 1.2 }) +
      F.arrow(58, 62, 132, 62, { c: C.or, w: 1.3, h: 5, both: 1 }) + F.mlab(95, 52, 'l') + F.mlab(30, 60, 'A') + T(95, 112, 'cell constant G* = l / A', { s: 10.5 }) +
      F.path('M52 34 L52 12 L138 12 L138 34', { c: C.ink, w: 1.3 }) + F.circ(95, 12, 8, { fill: '#ffffff', c: C.ink, w: 1.3 }) + T(95, 12.5, 'Ω', { s: 10 });
    return F.svg(190, 122, s, 'a conductivity cell: two electrodes of area A a distance l apart in the solution; their resistance is measured');
  }
  function fLambda() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: '√C', y: 'Λm', label: 'molar conductivity against root concentration: a strong electrolyte falls gently in a straight line, a weak electrolyte rises sharply on dilution',
      extra: F.line(30, 40, 50, 44, { c: C.navy, w: 1.6, dash: 1 }) + F.line(50, 44, 176, 70, { c: C.navy, w: 2.2 }) + F.curve([[31, 12], [36, 50], [48, 80], [90, 92], [176, 96]], { c: C.or, w: 2.2 }) +
        T(44, 32, 'Λ°m', { a: 'start', s: 10 }) + T(176, 46, 'strong (KCl)', { a: 'end', s: 10 }) + T(176, 84, 'weak (CH₃COOH)', { a: 'end', s: 10, c: C.or }) });
  }
  function fKohl() {
    var s = F.rect(20, 40, 140, 22, { fill: C.f2, c: C.navy, w: 1.3 }) + F.rect(160, 40, 16, 22, { fill: C.or2, c: C.or, w: 1.3 }) +
      T(90, 51, 'λ°(H⁺) = 349.6', { s: 10.5 }) + T(176, 28, 'λ°(CH₃COO⁻) = 40.9', { a: 'end', s: 10, c: C.or }) + F.line(168, 33, 168, 40, { c: C.or, w: 1 }) +
      F.path('M20 70 L20 76 L176 76 L176 70', { c: C.mut, w: 1.2 }) + T(98, 90, 'Λ°m(CH₃COOH) = 390.5', { s: 10.5, c: C.bad });
    return F.svg(190, 102, s, 'Kohlrausch law: the limiting molar conductivity of ethanoic acid is the sum of the limiting conductivities of its two ions, 349.6 plus 40.9 equals 390.5 S cm2 per mol');
  }
  function fDry() {
    var s = F.rect(20, 26, 70, 92, { fill: '#c8ccd6', c: C.ink, w: 1.4, r: 4 }) + F.rect(27, 32, 56, 80, { fill: '#e9e2cf', c: 'none', w: 0 }) + F.rect(38, 40, 34, 66, { fill: '#5b5b66', c: 'none', w: 0 }) +
      F.rect(49, 12, 12, 92, { fill: '#2b2b33', c: C.ink, w: 1 }) + F.rect(46, 8, 18, 6, { fill: '#c8ccd6', c: C.ink, w: 1 }) +
      F.line(64, 18, 100, 18, { c: C.mut, w: 1 }) + F.line(70, 60, 100, 60, { c: C.mut, w: 1 }) + F.line(80, 100, 100, 100, { c: C.mut, w: 1 }) + F.line(90, 116, 100, 116, { c: C.mut, w: 1 }) +
      T(104, 18, 'carbon rod (+)', { a: 'start', s: 10 }) + T(104, 60, 'MnO₂ and carbon', { a: 'start', s: 10 }) + T(104, 100, 'NH₄Cl, ZnCl₂ paste', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(104, 116, 'zinc can (−)', { a: 'start', s: 10 });
    return F.svg(200, 126, s, 'a dry cell: a zinc can as the anode, a carbon rod as the cathode in a paste of manganese dioxide and carbon, with an ammonium chloride and zinc chloride paste');
  }
  function fLead() {
    var s = F.rect(20, 30, 150, 84, { c: C.navy, w: 1.6 }) + F.rect(21, 46, 148, 67, { fill: ACID, c: 'none', w: 0 }), k;
    for (k = 0; k < 5; k++) s += F.rect(36 + k * 28, 22, 10, 84, { fill: k % 2 ? '#7a4a2a' : '#8c93a3', c: C.ink, w: 1 });
    s += T(41, 12, 'Pb (−)', { s: 10 }) + T(125, 12, 'PbO₂ (+)', { s: 10, c: '#7a4a2a' }) + T(95, 124, '38% H₂SO₄', { s: 10.5 });
    return F.svg(190, 132, s, 'a lead storage cell: lead plates (anode) alternate with lead dioxide plates (cathode) in 38 per cent sulphuric acid');
  }
  function fFuel() {
    var s = F.rect(30, 30, 130, 76, { c: C.navy, w: 1.6 }) + F.rect(56, 31, 78, 74, { fill: C.water, c: 'none', w: 0 }) + F.rect(48, 30, 8, 76, { fill: '#5b5b66', c: C.ink, w: 1 }) + F.rect(134, 30, 8, 76, { fill: '#5b5b66', c: C.ink, w: 1 }) +
      F.arrow(20, 50, 46, 50, { c: C.or, w: 1.6, h: 5 }) + F.arrow(170, 50, 144, 50, { c: C.teal, w: 1.6, h: 5 }) + F.arrow(95, 106, 95, 122, { c: C.navy, w: 1.4, h: 5 }) +
      T(26, 18, 'H₂ in', { s: 10, c: C.or }) + T(166, 18, 'O₂ in', { s: 10, c: C.teal }) + T(95, 66, 'KOH', { s: 10.5 }) + T(102, 126, 'H₂O out', { s: 10, a: 'start' }) +
      T(52, 116, 'anode', { s: 9.5, b: 0, c: C.ink }) + T(160, 116, 'cathode', { s: 9.5, b: 0, c: C.ink });
    return F.svg(190, 134, s, 'a hydrogen and oxygen fuel cell: hydrogen fed to the anode and oxygen to the cathode through a hot potassium hydroxide solution; water is the product');
  }
  function fRust() {
    var s = F.rect(10, 90, 170, 22, { fill: '#b9bfcc', c: C.ink, w: 1.3 }) + F.path('M38 90 Q95 22 152 90 Z', { fill: C.water, c: C.navy, w: 1.4 }) +
      F.arrow(84, 100, 46, 100, { c: C.or, w: 1.3, h: 4 }) + F.arrow(106, 100, 144, 100, { c: C.or, w: 1.3, h: 4 }) + F.rect(30, 84, 14, 6, { fill: '#b5562a', c: 'none', w: 0 }) + F.rect(146, 84, 14, 6, { fill: '#b5562a', c: 'none', w: 0 }) +
      T(95, 70, 'anode', { s: 10 }) + T(95, 82, 'Fe → Fe²⁺', { s: 10, c: C.bad }) + T(95, 101, 'e⁻', { s: 9.5, c: C.or }) + T(8, 16, 'edge: O₂ + 4H⁺ + 4e⁻ → 2H₂O', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + F.line(40, 22, 44, 82, { c: C.mut, w: 1 }) +
      T(28, 124, 'rust', { s: 10, c: '#b5562a' }) + T(118, 124, 'Fe₂O₃·xH₂O at the edge', { s: 9.5, b: 0, c: C.ink });
    return F.svg(190, 132, s, 'rusting under a drop of water: iron is oxidised in the middle of the drop, electrons flow through the metal to the edge where oxygen is reduced and rust forms');
  }

  window.SX = {
    studio: 'chemistry', id: 'ch2',

    sheet: {
      title: 'Electrochemistry',
      sub: 'Galvanic cells, electrode potentials, the Nernst equation, Gibbs energy, conductance, Kohlrausch’s law, electrolysis, batteries and corrosion, on one page.',
      parts: [
        { name: 'Cells and potentials', panels: [
          { name: 'Galvanic (Daniell) cell', fig: fDaniell(), f: ['$\\mathrm{Zn(s)\\,|\\,Zn^{2+}(aq)\\,||\\,Cu^{2+}(aq)\\,|\\,Cu(s)}$', '$E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode} = 1.10\\ \\text{V}$'],
            pts: ['Anode: oxidation, negative; cathode: reduction, positive', 'Electrons flow anode to cathode in the wire', 'Salt bridge (KCl or $\\mathrm{KNO_3}$ in agar) completes the circuit and keeps each half neutral'] },
          { name: 'Standard hydrogen electrode', fig: fSHE(), f: ['$\\mathrm{Pt(s)\\,|\\,H_2(g, 1\\ bar)\\,|\\,H^+(aq, 1\\ M)}$', '$E^\\circ = 0.00$ V'],
            pts: ['Every $E^\\circ$ is a reduction potential measured against the SHE', 'Standard: 1 M ions, 1 bar gas, 298 K'] },
          { name: 'Electrochemical series', fig: fSeries(),
            pts: ['Higher $E^\\circ$: stronger oxidising agent ($\\mathrm{F_2}$ strongest)', 'Lower $E^\\circ$: stronger reducing agent (Li strongest)', 'A metal with negative $E^\\circ$ gives $\\mathrm{H_2}$ with dilute acid; Cu and Ag do not', 'Lower $E^\\circ$ metal displaces a higher one from its salt'] },
          { name: 'Nernst equation', given: 'at 298 K', fig: fNernst(), f: ['$E_{cell} = E^\\circ_{cell} - \\dfrac{0.059}{n}\\log Q$', '$E(\\mathrm{M^{n+}/M}) = E^\\circ - \\dfrac{0.059}{n}\\log\\dfrac{1}{[\\mathrm{M^{n+}}]}$'],
            pts: ['$Q$: products over reactants; leave out solids and pure liquids', 'Hydrogen electrode: $E = -0.059\\ \\text{pH}$'] },
          { name: 'Gibbs energy and $K$', fig: fTri(), f: ['$\\Delta_r G^\\circ = -nFE^\\circ_{cell}$', '$\\Delta_r G^\\circ = -2.303RT\\log K$', '$\\log K = \\dfrac{nE^\\circ_{cell}}{0.059}$'],
            pts: ['$E^\\circ_{cell} \\gt 0$: $\\Delta G^\\circ \\lt 0$, spontaneous, $K \\gt 1$', '$F = 96\\,500\\ \\text{C mol}^{-1}$; $\\Delta G$ is extensive, $E$ is not'] },
          { name: 'Electrolysis and Faraday’s laws', fig: fElectrolysis(), f: ['$Q = It$', '$w = ZIt = \\dfrac{M}{nF}\\,It$', '$\\dfrac{w_1}{w_2} = \\dfrac{M_1/n_1}{M_2/n_2}$'],
            pts: ['1 F = charge on 1 mol of electrons = 96 500 C', 'Aqueous NaCl: $\\mathrm{H_2}$ at the cathode, $\\mathrm{Cl_2}$ at the anode (overpotential of oxygen), NaOH left'] }
        ] },
        { name: 'Conductance, cells and corrosion', panels: [
          { name: 'Resistance and conductivity', fig: fCondCell(), f: ['$R = \\rho\\,\\dfrac{l}{A}$', '$\\kappa = \\dfrac{1}{\\rho} = \\dfrac{G^*}{R}$', '$G^* = \\dfrac{l}{A}$'],
            pts: ['$\\kappa$ in S $\\text{cm}^{-1}$ or S $\\text{m}^{-1}$; $G^*$ found with KCl of known $\\kappa$', 'Use AC to avoid electrolysis at the electrodes'] },
          { name: 'Molar conductivity', fig: fLambda(), f: ['$\\Lambda_m = \\dfrac{\\kappa \\times 1000}{C}$ (S $\\text{cm}^2\\,\\text{mol}^{-1}$, $C$ in mol/L)', 'Strong: $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{C}$'],
            pts: ['On dilution $\\kappa$ falls (fewer ions per mL) but $\\Lambda_m$ rises', 'Weak electrolytes: $\\Lambda_m^\\circ$ cannot be found by extrapolation; use Kohlrausch'] },
          { name: 'Kohlrausch’s law', fig: fKohl(), f: ['$\\Lambda_m^\\circ = \\nu_+\\lambda_+^\\circ + \\nu_-\\lambda_-^\\circ$', '$\\Lambda^\\circ_{\\mathrm{CH_3COOH}} = \\Lambda^\\circ_{\\mathrm{HCl}} + \\Lambda^\\circ_{\\mathrm{CH_3COONa}} - \\Lambda^\\circ_{\\mathrm{NaCl}}$', '$\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}$'],
            pts: ['Each ion adds its own limiting conductivity at infinite dilution'] },
          { name: 'Primary cells', fig: fDry(), f: ['Dry cell: $\\mathrm{MnO_2 + NH_4^+ + e^- \\rightarrow MnO(OH) + NH_3}$', 'Mercury cell: $\\mathrm{Zn(Hg) + HgO \\rightarrow ZnO + Hg}$'],
            pts: ['Dry cell about 1.5 V; zinc can is the anode', 'Mercury cell 1.35 V, steady: no ions in the overall reaction', 'Primary: cannot be recharged'] },
          { name: 'Lead storage battery', fig: fLead(), f: ['$\\mathrm{Pb + PbO_2 + 2H_2SO_4 \\rightarrow 2PbSO_4 + 2H_2O}$'],
            pts: ['Secondary: recharged by passing current the other way', 'Anode Pb, cathode grid packed with $\\mathrm{PbO_2}$', 'Acid is used up on discharge, so density falls'] },
          { name: 'Fuel cell', fig: fFuel(), f: ['$\\mathrm{O_2 + 2H_2O + 4e^- \\rightarrow 4OH^-}$', '$\\mathrm{2H_2 + 4OH^- \\rightarrow 4H_2O + 4e^-}$', 'Overall: $\\mathrm{2H_2 + O_2 \\rightarrow 2H_2O}$'],
            pts: ['About 70% efficient, no pollution; used in the Apollo programme', 'Porous carbon electrodes with Pt or Pd catalyst'] },
          { name: 'Corrosion of iron', fig: fRust(), f: ['$\\mathrm{2Fe + O_2 + 4H^+ \\rightarrow 2Fe^{2+} + 2H_2O}$', '$E^\\circ_{cell} = 1.23 - (-0.44) = 1.67$ V'],
            pts: ['An electrochemical cell on the metal surface', 'Prevent: paint (barrier), galvanising with Zn, sacrificial Mg or Zn blocks'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Lower $E^\\circ$ is the anode: "LOAN", left oxidation anode negative', '$0.059/n$ per tenfold change in $Q$', 'Never multiply $E^\\circ$ by the coefficients of the equation; do multiply $\\Delta G^\\circ$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Changing the sign of $E^\\circ$ for the anode and then subtracting it again', 'Putting solids into $Q$ in the Nernst equation', 'Forgetting $\\times 1000$ in $\\Lambda_m$ when $\\kappa$ is in S $\\text{cm}^{-1}$', 'Using the wrong $n$: count electrons in the balanced overall equation'] },
        { kind: 'key', title: 'Values to know', items: ['$F = 96\\,500$ C/mol; $2.303RT/F = 0.059$ V', '$E^\\circ$: Zn $-0.76$, Cu $+0.34$, Ag $+0.80$ V', '$\\lambda^\\circ$: $\\mathrm{H^+}$ 349.6, $\\mathrm{CH_3COO^-}$ 40.9 S $\\text{cm}^2\\,\\text{mol}^{-1}$', 'Dry cell 1.5 V; mercury cell 1.35 V'] }
      ]
    },

    tips: {
      title: 'Electrochemistry',
      tagline: 'Find the anode, count the electrons, then every formula is a plug-in.',
      about: { text: 'A galvanic cell turns the Gibbs energy of a redox reaction into electrical work; an electrolytic cell uses outside electrical energy to drive a reaction. <b>Electrode potentials</b> tell you which way electrons go, the Nernst equation corrects them for concentration, and conductance measures how well ions carry the current.', fig: fDaniell() },
      example: { text: 'Daniell cell: $E^\\circ_{cell} = 0.34 - (-0.76) = 1.10$ V, so $\\Delta_r G^\\circ = -nFE^\\circ = -2 \\times 96\\,500 \\times 1.10 = -212\\,300$ J $= -212.3$ kJ per mole of reaction. Negative, so the cell reaction is spontaneous.', fig: fTri() },
      remember: ['Write both half-cells as reductions and use $E^\\circ_{cathode} - E^\\circ_{anode}$', '$n$ is the number of electrons transferred in the balanced equation', 'Units: $\\kappa$ in S $\\text{cm}^{-1}$, $C$ in mol/L, $\\Lambda_m$ in S $\\text{cm}^2\\,\\text{mol}^{-1}$'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Anode is the lower $E^\\circ$', how: 'Of the two reduction potentials, the lower one is reversed and becomes the anode. Subtract as they are listed; do not double $E^\\circ$ when you double an equation.', fig: fSeries(),
          ex: ['$\\mathrm{Cu + 2Ag^+ \\rightarrow Cu^{2+} + 2Ag}$', '$E^\\circ = 0.80 - 0.34 = 0.46$ V (not $2 \\times 0.80$)'] },
        { icon: 'sigma', col: 'or', title: 'Nernst in three moves', how: 'Write the overall reaction and $n$, build $Q$ from ions only, then subtract $\\dfrac{0.059}{n}\\log Q$.', fig: fNernst(),
          ex: ['$\\mathrm{Ni + 2Ag^+(0.002\\ M) \\rightarrow Ni^{2+}(0.160\\ M) + 2Ag}$, $E^\\circ = 1.05$ V', '$E = 1.05 - \\dfrac{0.059}{2}\\log\\dfrac{0.160}{(0.002)^2} = 1.05 - 0.136 = 0.914$ V'] },
        { icon: 'bolt', col: 'ok', title: 'Gibbs energy from $E^\\circ$', how: 'Use $\\Delta_r G^\\circ = -nFE^\\circ_{cell}$ with $F = 96\\,500$ and give the answer in kJ. A positive $E^\\circ$ always means a negative $\\Delta G^\\circ$.', fig: fTri(),
          ex: ['$\\mathrm{Cu + 2Ag^+}$: $n = 2$, $E^\\circ = 0.46$ V', '$\\Delta_r G^\\circ = -2 \\times 96\\,500 \\times 0.46 = -88.8$ kJ/mol'] },
        { icon: 'scale', col: 'teal', title: 'Equilibrium constant in one line', how: 'At equilibrium $E_{cell} = 0$, so $\\log K = \\dfrac{nE^\\circ_{cell}}{0.059}$. A cell of about 1 V gives a huge $K$.', fig: fNernst(),
          ex: ['Daniell cell: $\\log K = \\dfrac{2 \\times 1.10}{0.059} = 37.3$', '$K \\approx 1.9 \\times 10^{37}$'] },
        { icon: 'drop', col: 'vio', title: 'pH from a hydrogen electrode', how: 'For $\\mathrm{2H^+ + 2e^- \\rightarrow H_2}$ at 1 bar, $E = -\\dfrac{0.059}{2}\\log\\dfrac{1}{[\\mathrm{H^+}]^2} = -0.059\\ \\text{pH}$.', fig: fSHE(),
          ex: ['pH 10: $E = -0.059 \\times 10 = -0.59$ V', 'pH 0 (1 M acid): $E = 0$, the SHE itself'] },
        { icon: 'ruler', col: 'amber', title: 'From resistance to $\\Lambda_m$', how: 'Cell constant $G^* = R\\kappa$ from a standard KCl solution; then $\\kappa = G^*/R$ for the sample and $\\Lambda_m = \\dfrac{\\kappa \\times 1000}{C}$.', fig: fCondCell(),
          ex: ['$0.1$ M KCl, $\\kappa = 0.0129$ S $\\text{cm}^{-1}$', '$\\Lambda_m = \\dfrac{0.0129 \\times 1000}{0.1} = 129$ S $\\text{cm}^2\\,\\text{mol}^{-1}$'] },
        { icon: 'plus', col: 'navy', title: 'Kohlrausch for a weak acid', how: 'Add the limiting ionic conductivities, or combine three strong electrolytes so the spectator ions cancel. Then $\\alpha = \\Lambda_m / \\Lambda_m^\\circ$.', fig: fKohl(),
          ex: ['$\\Lambda_m^\\circ(\\mathrm{CH_3COOH}) = 349.6 + 40.9 = 390.5$', 'If $\\Lambda_m = 39.05$: $\\alpha = \\dfrac{39.05}{390.5} = 0.10$'] },
        { icon: 'battery', col: 'or', title: 'Faraday: charge to moles', how: 'Change charge to moles of electrons ($Q/F$), divide by $n$ for moles of metal, multiply by $M$.', fig: fElectrolysis(),
          ex: ['$2$ A for $965$ s through $\\mathrm{CuSO_4}$: $Q = 1930$ C $= 0.02$ mol $e^-$', 'Cu: $0.01$ mol $\\times 63.5 = 0.635$ g'] }
      ],
      types: { title: 'Cells at a glance', items: [
        { name: 'Primary: dry cell', note: 'about 1.5 V, not rechargeable', fig: fDry() },
        { name: 'Secondary: lead storage', note: 'rechargeable, $\\mathrm{PbSO_4}$ on discharge', fig: fLead() },
        { name: 'Fuel cell', note: '$\\mathrm{H_2}$ and $\\mathrm{O_2}$ in, water out', fig: fFuel() },
        { name: 'Electrolytic cell', note: 'outside source drives a non-spontaneous change', fig: fElectrolysis() }
      ] },
      checklist: ['Can you write the cell notation and the half-reactions of a galvanic cell?', 'Can you define $E^\\circ$ and describe the standard hydrogen electrode?', 'Can you apply the Nernst equation and find $E$, a concentration or the pH?', 'Can you relate $E^\\circ$, $\\Delta G^\\circ$ and $K$?', 'Can you explain how $\\kappa$ and $\\Lambda_m$ change with dilution, with the graph?', 'Can you state Kohlrausch’s law and use it for a weak acid?', 'Can you write the reactions of the dry cell, mercury cell, lead battery, fuel cell and rusting?'],
      motto: 'Lower potential loses electrons: find it first.'
    },

    map: {
      title: 'Electrochemistry',
      theme: 'Redox reactions trade chemical and electrical energy',
      big: 'In a galvanic cell a spontaneous redox reaction pushes electrons through a wire, and its cell potential measures the driving force: $\\Delta G^\\circ = -nFE^\\circ$. In electrolysis an outside source reverses the flow. Ions in solution carry the current, and their conductivity tells you how many there are and how free they are.',
      hub: { name: 'The electrochemical cell', fig: fDaniell(), f: ['$E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}$', '$\\Delta_r G^\\circ = -nFE^\\circ_{cell}$', '$E = E^\\circ - \\dfrac{0.059}{n}\\log Q$'] },
      nodes: [
        { name: 'Electrode potential', fig: fSHE(), key: '$E^\\circ(\\mathrm{H^+/H_2}) = 0$', note: 'All potentials are reductions against the SHE.' },
        { name: 'Electrochemical series', fig: fSeries(), key: 'Li $-3.05$ to $\\mathrm{F_2}$ $+2.87$ V', note: 'Predicts displacement and the anode.' },
        { name: 'Nernst equation', fig: fNernst(), key: '$E = E^\\circ - \\dfrac{0.059}{n}\\log Q$', note: 'Concentration changes the potential.' },
        { name: 'Gibbs energy and $K$', fig: fTri(), key: '$\\log K = \\dfrac{nE^\\circ}{0.059}$', note: 'Positive $E^\\circ$ means spontaneous.' },
        { name: 'Conductance', fig: fLambda(), key: '$\\Lambda_m = \\dfrac{1000\\,\\kappa}{C}$', note: '$\\Lambda_m$ rises on dilution.' },
        { name: 'Kohlrausch’s law', key: '$\\Lambda_m^\\circ = \\nu_+\\lambda_+^\\circ + \\nu_-\\lambda_-^\\circ$', note: 'Gives $\\Lambda_m^\\circ$ and $\\alpha$ of weak electrolytes.' },
        { name: 'Electrolysis', fig: fElectrolysis(), key: '$w = \\dfrac{M}{nF}It$', note: 'Faraday’s laws relate charge to mass.' },
        { name: 'Batteries and corrosion', fig: fRust(), key: 'dry, mercury, lead, fuel cell', note: 'Rusting is a cell on the metal surface.' }
      ],
      links: [[0, 1, 'ranking them gives'], [2, 3, 'at equilibrium $E = 0$ gives'], [4, 5, 'at infinite dilution use'], [1, 7, 'explains the anode in'], [6, 4, 'current is carried by ions as in']],
      flow: { title: 'How to solve a cell problem', steps: ['Write both couples as reductions with their $E^\\circ$', 'Lower $E^\\circ$ is the anode; find $E^\\circ_{cell}$', 'Balance the overall reaction and read $n$', 'Build $Q$ and use the Nernst equation', 'Find $\\Delta G^\\circ = -nFE^\\circ$ or $\\log K = nE^\\circ/0.059$'] },
      numbers: [['96 500 C', 'one faraday, a mole of electrons'], ['$0.059$ V', '$2.303RT/F$ at 298 K'], ['$1.10$ V', 'Daniell cell'], ['$349.6$', '$\\lambda^\\circ$ of $\\mathrm{H^+}$, S $\\text{cm}^2\\,\\text{mol}^{-1}$'], ['$1.35$ V', 'mercury cell'], ['about 70%', 'fuel cell efficiency']],
      connect: { before: ['Redox reactions and equilibrium (Class 11)', 'Chapter 1: solutions and their ions'], after: ['Chapter 4: $E^\\circ$ trends of the 3d metals', 'Chapter 3: rates of electrode reactions'] }
    }
  };
})();
