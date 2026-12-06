/* Physics Studio · Chapter 7 · Alternating Current (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26): alternating currents, peak and rms value; reactance and impedance; LCR series circuit (phasors only), resonance,
   power in AC circuits, power factor, wattless current; AC generator, transformer. Anything else is labelled enrichment. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-9) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -2 && p <= 4) s = (+x.toFixed(Math.max(0, d - p))).toString();
    else { var m = x / Math.pow(10, p); s = m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  var DEG = Math.PI / 180;

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'ac', icon: '〰️', name: 'Alternating voltage and current: peak and rms values',
      idea: 'An alternating voltage keeps reversing, usually as a sine wave. Its mean over a whole cycle is zero, so we describe it by its peak value or by its rms value: the steady DC value that would heat a resistor equally. Indian mains is 230 V rms at 50 Hz, so its peak is about 325 V.',
      f: [['v = V₀ sin ωt,  i = I₀ sin ωt', 'sinusoidal AC; V₀ and I₀ are the peak values'], ['ω = 2π f = 2π / T', 'angular frequency in rad/s; 50 Hz gives about 314 rad/s'], ['I_rms = I₀ / √2', 'rms current, about 0.707 I₀; for a sine wave only'], ['V_rms = V₀ / √2', 'rms voltage; 230 V rms means a peak of about 325 V'], ['P = I_rms² R = V_rms² / R', 'mean heating power in a resistor: this is how rms is defined'], ['I_avg = 2 I₀ / π', 'enrichment, beyond CBSE 2025-26: mean over a half cycle, about 0.637 I₀. The mean over a full cycle is zero']],
      rules: [['An AC ammeter or voltmeter reads rms values, and “230 V” on the mains is an rms figure', 'The rms value is the DC value that gives the same heating in a resistor. The factor 1/√2 holds for a sine wave only.'],
        ['The mean of a sinusoidal current over one full cycle is zero, so it is no use for finding power', 'Over a half cycle the mean is not zero (about 0.637 I₀), but it is still not the rms value. The half-cycle mean is enrichment, beyond CBSE 2025-26.'],
        ['Heating depends on the square of the current, so the direction does not matter', 'Mean power in a resistor is I_rms² R, not (mean current)² R.']],
      hooks: [['“Root of the Mean of the Square”', 'Square the values, average them, then take the square root: peak ÷ √2 for a sine wave.'], ['“230 V is not the top: 325 V is”', 'Peak = 1.414 × rms.']],
      mist: ['Putting the peak voltage in P = V²/R, which gives twice the mean power.', 'Dividing the peak by 2 instead of √2 to get the rms value.', 'Using 1/√2 for a wave that is not a sine wave (non-sinusoidal rms is enrichment, beyond CBSE 2025-26).'],
      board: 'Define peak and rms values and relate them; convert between rms, peak and mean power in a resistor.', jee: 'Peak, rms and power for a resistor; the reading of an AC meter. Rms of other waveforms is enrichment, beyond CBSE 2025-26.', sim: 'wave' },
    { id: 'elements', icon: '🔌', name: 'AC through a resistor, an inductor and a capacitor',
      idea: 'In a resistor the current is in step with the voltage. In an ideal inductor the current lags the voltage by a quarter cycle (90°). In an ideal capacitor the current leads the voltage by a quarter cycle. Inductors and capacitors oppose AC with a reactance, measured in ohm, that depends on the frequency.',
      f: [['I₀ = V₀ / R', 'resistor: i is in phase with v; R does not depend on frequency'], ['X_L = ω L = 2π f L', 'inductive reactance in ohm: it grows with frequency and is zero for steady DC'], ['I₀ = V₀ / X_L', 'ideal inductor: current lags the voltage by π/2, i = I₀ sin(ωt − π/2)'], ['X_C = 1 / ω C = 1 / (2π f C)', 'capacitive reactance in ohm: it falls as frequency rises and is infinite for steady DC'], ['I₀ = V₀ / X_C', 'ideal capacitor: current leads the voltage by π/2, i = I₀ sin(ωt + π/2)']],
      rules: [['In an inductor the current lags the voltage; in a capacitor the current leads the voltage', 'This is for ideal elements. A real coil has resistance, so its lag is less than 90°.'],
        ['An inductor passes steady DC but chokes high frequencies; a capacitor blocks steady DC but passes high frequencies', 'An ideal coil at DC is limited only by the resistance of its wire.'],
        ['Reactance is not resistance: an ideal L or C stores energy and returns it, and dissipates none', 'The mean power in an ideal L or C over a whole cycle is zero.'],
        ['Use peak with peak and rms with rms: V₀/I₀ = V_rms/I_rms = reactance', 'Never divide a peak voltage by an rms current.']],
      hooks: [['“ELI the ICE man”', 'ELI: in an inductor (L) the voltage (E) leads the current (I). ICE: in a capacitor (C) the current (I) leads the voltage (E).'], ['“L lets low frequencies through, C lets high ones”', 'X_L rises with f, X_C falls with f.']],
      mist: ['Saying the current leads the voltage in an inductor.', 'Writing X_C = ωC: the reciprocal is missing.', 'Forgetting the 2π when the frequency is given in hertz.'],
      board: 'Obtain the current in a pure capacitor and in a pure inductor, show the phase difference of π/2 and draw v and i against t (2022-23 Q28 and its OR); graphs of X_L and X_C against frequency, and identifying a device from its phase (2023-24 Q33).', jee: 'RC and RL circuits when the frequency changes; the 2026 tagged questions include an RC series frequency-change current ratio.', sim: 'phasor' },
    { id: 'lcr', icon: '🔗', name: 'Series LCR circuit: phasors, impedance and phase angle',
      idea: 'In a series circuit the same current flows through R, L and C. The voltages across them are not in step, so they are added as phasors (rotating arrows), not as plain numbers. The result is the impedance Z and the angle φ between the supply voltage and the current. The syllabus asks for phasors only, not the differential equation.',
      f: [['V₀² = V_R² + (V_L − V_C)²', 'phasor sum of peak voltages: V_R = I₀R, V_L = I₀X_L, V_C = I₀X_C'], ['Z = √(R² + (X_L − X_C)²)', 'impedance in ohm, with V₀ = I₀ Z'], ['I₀ = V₀ / Z', 'peak current'], ['tan φ = (X_L − X_C) / R', 'φ is the angle by which the supply voltage leads the current'], ['i = I₀ sin(ωt − φ)', 'for v = V₀ sin ωt. φ > 0: inductive, current lags. φ < 0: capacitive, current leads']],
      rules: [['V_L and V_C are 180° apart, so they subtract: use V_L − V_C, and V_R is at 90° to both', 'Adding V_R + V_L + V_C as plain numbers is wrong. The supply voltage is the phasor sum.'],
        ['If X_L > X_C the circuit is inductive and the current lags the supply voltage; if X_C > X_L the current leads', 'If X_L = X_C the circuit behaves as a pure resistor (resonance).'],
        ['Z is the hypotenuse of a triangle with sides R and (X_L − X_C)', 'Z is not R + X_L + X_C.'],
        ['V_L or V_C alone can be larger than the supply voltage', 'No law is broken: they are 180° apart and partly cancel. This is dramatic near resonance.'],
        ['Equal voltages across R, L and C (10 V each) mean the supply is 10 V and R = X_L = X_C', 'Short the capacitor and Z = R√2, so the inductor voltage is 10/√2 ≈ 7.1 V (2024-25 Q6).']],
      hooks: [['“Draw the triangle: R across, X up for L and down for C”', 'Z is the slanted side and φ is the angle at the corner.'], ['“Start from the current: it is the same everywhere”', 'Take I as the reference phasor, then V_R along it, V_L 90° ahead, V_C 90° behind.']],
      mist: ['Writing Z = R + X_L + X_C.', 'Getting the sign of φ wrong: the voltage leads the current when X_L > X_C.', 'Mixing ω and f in X_L = ωL and X_C = 1/ωC.'],
      board: 'Phasor diagram of a series LCR circuit and the derivation of impedance and phase angle (2023-24 Q33 OR); a numerical on the voltages across L and C (2024-25 Q6).', jee: 'LCR phase differences and the power factor from the reactance difference both appear among the 2026 tagged topics.', sim: 'lcr' },
    { id: 'reson', icon: '📻', name: 'Resonance in a series LCR circuit',
      idea: 'At one frequency X_L equals X_C. They cancel, the impedance falls to its smallest value, which is R, and the current is largest. This is resonance, and it is how a radio picks out one station. The resonant frequency depends on L and C only.',
      f: [['ω₀ = 1 / √(LC)', 'resonant angular frequency, where X_L = X_C'], ['f₀ = 1 / (2π √(LC))', 'resonant frequency; it does not depend on R'], ['Z = R,  I₀ = V₀ / R', 'at resonance: smallest impedance, largest current, φ = 0, power factor 1'], ['V_L = V_C = I₀ X_L', 'voltages across L and C at resonance; each can be larger than V₀'], ['ω₀ L = 1 / (ω₀ C)', 'the resonance condition']],
      rules: [['Resonance needs X_L = X_C, and the frequency f₀ depends on L and C only, not on R', 'Changing R changes the height and sharpness of the peak, not its position.'],
        ['A smaller R gives a taller, narrower current peak; a larger R gives a lower, flatter one', 'Compare two curves for R₁ < R₂ (2023-24 Q33 OR): the smaller resistance gives the larger peak current V₀/R.'],
        ['Below f₀ the circuit is capacitive (current leads); above f₀ it is inductive (current lags)', 'At f₀ the current and the supply voltage are in phase.'],
        ['At resonance V_L and V_C can each be larger than the supply voltage', 'They are 180° apart and cancel exactly, so the supply sees only R. Energy passes back and forth between L and C; none is created.'],
        ['A real circuit never has R = 0', 'With R = 0 the formula would give an infinite current; the wire and the coil always have some resistance.']],
      hooks: [['“At resonance the reactances cancel and only R is left”', 'Z = R, current largest, φ = 0.'], ['“L and C set where, R sets how tall”', 'f₀ depends on L and C; R controls the height of the peak.']],
      mist: ['Saying the resonant frequency depends on R.', 'Saying the supply voltage equals V_L + V_C at resonance: it equals V_R.', 'Drawing the peak in a different place for a different R: it stays at f₀.'],
      board: 'Condition and frequency of resonance; the current against frequency curve for two resistances and its explanation (2023-24 Q33 OR); the voltages across L and C at resonance.', jee: 'Find f₀ from L and C, the reactance at resonance (a 2026 tagged topic), and compare currents at two frequencies.', sim: 'res' },
    { id: 'power', icon: '⚡', name: 'Power in AC circuits, power factor and wattless current',
      idea: 'In an AC circuit the instantaneous power v × i swings above and below zero. The useful mean power is V_rms I_rms cos φ, and cos φ is the power factor. In an ideal inductor or capacitor φ = 90°, so the mean power is zero and the current is called wattless.',
      f: [['P = V_rms I_rms cos φ', 'mean power over a cycle; φ is the phase angle between v and i'], ['cos φ = R / Z', 'power factor, a number between 0 and 1'], ['P = I_rms² R', 'the same power, because V_rms cos φ = I_rms R'], ['p = v i = V₀ I₀ sin ωt sin(ωt − φ)', 'instantaneous power; its mean is ½ V₀ I₀ cos φ'], ['I_rms sin φ', 'the wattless component of the current: 90° out of phase with the voltage, it does no net work']],
      rules: [['Power factor = cos φ = R/Z. It is 1 for a resistor and at resonance, and 0 for an ideal L or C', 'It never exceeds 1. Whether the current leads or lags must be stated separately, because cos φ does not show it.'],
        ['Power is used up only in R', 'Over a whole cycle an ideal L or C takes in energy and returns all of it: mean power zero, current wattless.'],
        ['A low power factor is wasteful: for the same power the current is I = P / (V cos φ)', 'The loss in the supply lines goes as I², so halving cos φ for the same power and voltage makes the line loss four times larger.'],
        ['V_rms I_rms is the apparent power (volt-ampere; enrichment), not the mean power', 'They are equal only when φ = 0.']],
      hooks: [['“cos φ is the resistive share of the impedance”', 'cos φ = R / Z.'], ['“Wattless: current without work”', 'The I sin φ part moves energy to and fro and does none.']],
      mist: ['Using peak values in P = V I cos φ: the answer is twice the mean power.', 'Calling the current in an ideal inductor zero. It is not zero; it is wattless.', 'Using P = V_rms I_rms with no cos φ for a circuit that has reactance.'],
      board: 'Mean power in an AC circuit and the power factor; why the mean power in a pure inductor or capacitor is zero; wattless current; numericals with P = V_rms I_rms cos φ.', jee: 'Power factor from the reactance difference (a 2026 tagged topic), power at and away from resonance, and what a capacitor does to an inductive load.', sim: 'pow' },
    { id: 'gen', icon: '🔄', name: 'AC generator',
      idea: 'A coil of N turns and area A turns at constant angular speed ω in a uniform magnetic field B. The flux through it keeps changing, so Faraday’s law gives an alternating emf of the same frequency as the rotation. The electrical energy comes from the mechanical work that turns the coil.',
      f: [['Φ = N B A cos ωt', 'flux linked with the coil, taking t = 0 when the plane of the coil is perpendicular to B'], ['e = −dΦ/dt = N B A ω sin ωt', 'Faraday’s law with Lenz’s sign'], ['e₀ = N B A ω', 'peak emf, reached when the plane of the coil is parallel to B'], ['f = ω / 2π', 'the emf has the rotation frequency']],
      rules: [['The emf is zero when the coil is perpendicular to B (flux largest) and largest when it is parallel to B (flux zero)', 'The emf follows the rate of change of flux, not the flux itself. This is for t measured from the perpendicular position.'],
        ['The peak emf is proportional to N, B, A and ω. Doubling the speed doubles both the frequency and the peak emf', 'More turns, a bigger field or a bigger area raise the peak only, not the frequency.'],
        ['The emf reverses twice in every rotation, which is why the output alternates', 'Slip rings and brushes carry the output to the circuit.'],
        ['No energy is created: the electrical energy comes from the mechanical work that turns the coil', 'When current is drawn, Lenz’s law makes the coil harder to turn (2024-25 Q32 (I) asks for the source of energy).']],
      hooks: [['“Flux largest, emf zero; flux zero, emf largest”', 'e = −dΦ/dt.'], ['“Faster means bigger and more often”', 'Speed raises both the peak emf and the frequency.']],
      mist: ['Saying the emf is largest when the flux is largest.', 'Leaving out the number of turns N in e₀ = NBAω.', 'Using e = NBAω sin ωt without saying where t = 0 is.'],
      board: 'Principle, a labelled diagram, the derivation of e = NBAω sin ωt, and the source of energy (2024-25 Q32 (I)).', jee: 'Emf of a rotating coil at a given angle, the peak emf from N, B, A and ω, and the link with Chapter 6.', sim: 'gentrans' },
    { id: 'trans', icon: '🔋', name: 'Transformer',
      idea: 'A transformer changes an AC voltage using mutual induction between two coils wound on a common soft-iron core. The primary has N_p turns and the secondary N_s. An ideal transformer loses no power, so when the voltage goes up the current comes down in the same ratio.',
      f: [['V_s / V_p = N_s / N_p', 'voltage ratio of an ideal transformer'], ['I_p / I_s = V_s / V_p = N_s / N_p', 'ideal transformer: the current ratio is the inverse of the voltage ratio'], ['V_p I_p = V_s I_s', 'ideal transformer: power out equals power in'], ['k = N_s / N_p', 'turns ratio: k > 1 steps the voltage up, k < 1 steps it down'], ['η = P_out / P_in', 'enrichment, beyond CBSE 2025-26: efficiency numericals. A real transformer has η below 1']],
      rules: [['A transformer works on AC only', 'With steady DC the flux in the core does not change and nothing is induced in the secondary (apart from a brief pulse when the current is switched on or off).'],
        ['A step-up transformer raises the voltage and lowers the current in the same ratio', 'It does not violate conservation of energy: the power out cannot exceed the power in (2024-25 Q32 (II) (c)).'],
        ['Power is transmitted at high voltage so that the current, and the heating loss I²R in the lines, is small', 'In 2023-24 Q9 the correct choice is (d): reduction of current and power loss both.'],
        ['A real transformer loses some energy: eddy currents in the core, flux leakage, resistance of the windings and hysteresis in the core', 'A laminated core reduces eddy currents and soft iron reduces hysteresis. The 2024-25 marking scheme gives eddy-current and flux-leakage losses as two sources. Loss and efficiency numericals are enrichment.']],
      hooks: [['“Volts and amps trade places”', 'Step-up: more volts, fewer amps; the power stays the same for an ideal transformer.'], ['“More turns, more volts”', 'V_s / V_p = N_s / N_p.']],
      mist: ['Writing I_s / I_p = N_s / N_p: the current ratio is inverted.', 'Saying a transformer can step up power.', 'Connecting a transformer to a DC supply and expecting an output.'],
      board: 'Principle with a diagram, the ideal-transformer ratios, two sources of energy loss and why a step-up transformer does not violate energy conservation (2024-25 Q32 (II)); why power is sent at high voltage (2023-24 Q9).', jee: 'Turns-ratio numericals, the primary current for a given load, and a transformer feeding a lamp or resistor. Loss and efficiency numerics are enrichment.', sim: 'gentrans' },
    { id: 'qf', icon: '🎚️', name: 'Quality factor and bandwidth (enrichment, beyond CBSE 2025-26)',
      idea: 'The width of the resonance peak shows how well a circuit picks out one frequency. The quality factor Q measures that sharpness. These ideas are not in the CBSE 2025-26 syllabus text, so treat them as enrichment for JEE-style problems.',
      f: [['Q = ω₀ L / R = 1 / (ω₀ R C)', 'quality factor of a series LCR circuit; it has no unit'], ['Q = V_L / V₀', 'at resonance: the voltage across L (or C) divided by the supply voltage'], ['Δω = R / L', 'bandwidth: the width of the current curve between the half-power points, where I₀ = I₀(max)/√2'], ['Q = ω₀ / Δω = f₀ / Δf', 'a large Q means a narrow, sharp peak']],
      rules: [['A smaller R means a larger Q and a sharper peak', 'A very large Q also means very large voltages across L and C at resonance.'],
        ['The bandwidth Δω = R/L does not depend on C', 'The half-power points are where the current has fallen to 1/√2 of its largest value.'],
        ['Q is defined at resonance', 'Away from resonance the ratio ωL/R is not the quality factor.']],
      hooks: [['“Big Q, thin peak”', 'Q = f₀ / Δf.']],
      mist: ['Using ωL/R at a frequency other than resonance and calling it Q.', 'Mixing Δω and Δf: Δf = Δω / 2π.'],
      board: 'Not in the CBSE 2025-26 syllabus text, so do not spend board-exam time on it.', jee: 'Q and bandwidth numericals from given R, L and C.', sim: 'res' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'wave', icon: '〰️', title: 'AC waveform: peak, rms, frequency', desc: 'A sinusoidal voltage across a resistor: peak, rms, period and mean power, with the half-cycle mean as enrichment.' },
    { id: 'phasor', icon: '🎡', title: 'Phasors for R, L and C', desc: 'A moving phasor pair with the v and i graphs: see which one peaks first for a resistor, inductor and capacitor.' },
    { id: 'lcr', icon: '📐', title: 'Series LCR phasors and impedance triangle', desc: 'Change R, L, C and f: the voltage phasors, the impedance triangle, Z and the phase angle.' },
    { id: 'res', icon: '📻', title: 'Resonance curve', desc: 'Current against frequency for a series LCR circuit, the effect of R, and the voltages across L and C at resonance.' },
    { id: 'pow', icon: '⚡', title: 'Power and power factor', desc: 'Instantaneous and mean power over cycles for any R and net reactance, with cos φ and the wattless current.' },
    { id: 'gentrans', icon: '🔄', title: 'AC generator and transformer', desc: 'A rotating coil and its emf, or an ideal transformer with its turns ratio, voltages and currents.' }
  ];
  var S = { wV: 325, wf: 50, wR: 100, pel: 'L', pf: 50, wt: 60, pplay: 0, lR: 100, lL: 300, lC: 30, lf: 40, rR: 25, rf: 45, qR: 100, qX: 100, gmode: 'gen', gN: 100, gB: 0.2, gA: 200, gf: 50, gth: 60, tVp: 12, tNp: 100, tNs: 500, tRL: 100 };
  var state = { tab: 'start', topic: 'ac', sim: 'wave' }, animId = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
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
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function stopAnim() { if (animId) { cancelAnimationFrame(animId); animId = 0; } }
  function tick() {
    animId = 0;
    if (state.tab !== 'sims' || state.sim !== 'phasor' || !S.pplay || !$('#cv-p')) return;
    S.wt = (S.wt + 2) % 360; var inp = $('[data-k="wt"]'), sh = $('[data-show="wt"]'); if (inp) inp.value = S.wt; if (sh) sh.textContent = S.wt;
    SIM.phasor.update();
  }
  function ensureAnim() { if (S.pplay && !animId && state.tab === 'sims' && state.sim === 'phasor') animId = requestAnimationFrame(tick); }
  var SIM = {};

  /* 1 · AC waveform: peak, rms, frequency */
  SIM.wave = {
    html: function () { return slider('wV', 'peak voltage V₀ (V)', 10, 400, 5) + slider('wf', 'frequency f (Hz)', 25, 200, 5) + slider('wR', 'resistor R (Ω)', 10, 500, 10) + canvas('cv-w', 345) + '<div class="oc-out" id="o-w"></div>'; },
    update: function () {
      var o = $('#o-w'), C = ctx2d('cv-w'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, V0 = S.wV, f = S.wf, R = S.wR, w = 2 * Math.PI * f, Tp = 1 / f, Vr = V0 / Math.SQRT2, I0 = V0 / R, Ir = I0 / Math.SQRT2, P = Vr * Ir, tmax = 0.04;
      var x0 = 58, xw = W - 78, cy = 88, a1 = 58, base = 288, h2 = 84, i, px;
      function X(t) { return x0 + t / tmax * xw; }
      line(g, x0, cy, x0 + xw, cy, '#14213d', 1.5); line(g, x0, cy - a1 - 8, x0, cy + a1 + 8, '#14213d', 1.5);
      line(g, x0, cy - a1, x0 + xw, cy - a1, '#e3e8f3', 1); line(g, x0, cy + a1, x0 + xw, cy + a1, '#e3e8f3', 1);
      line(g, x0, cy - a1 / Math.SQRT2, x0 + xw, cy - a1 / Math.SQRT2, '#1a8f5a', 1, [5, 4]); line(g, x0, cy + a1 / Math.SQRT2, x0 + xw, cy + a1 / Math.SQRT2, '#1a8f5a', 1, [5, 4]);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (px = 0; px <= xw; px += 2) { var t = px / xw * tmax, y = cy - Math.sin(w * t) * a1; if (px) g.lineTo(x0 + px, y); else g.moveTo(x0 + px, y); } g.stroke();
      lab(g, 'v (V): peak +' + sci(V0, 3) + ' V', x0 + 4, cy - a1 - 5, '#2a6be0'); lab(g, 'peak −' + sci(V0, 3) + ' V', x0 + 4, cy + a1 + 12, '#2a6be0');
      lab(g, 'rms ' + sci(Vr, 4) + ' V', x0 + xw - 4, cy - a1 / Math.SQRT2 - 4, '#1a8f5a', 'right');
      var xe = Math.min(X(Tp), x0 + xw); line(g, x0, cy + a1 + 30, xe, cy + a1 + 30, '#c2410c', 1.5); line(g, x0, cy + a1 + 25, x0, cy + a1 + 35, '#c2410c', 1.5); line(g, xe, cy + a1 + 25, xe, cy + a1 + 35, '#c2410c', 1.5);
      lab(g, 'T = ' + sci(Tp * 1000, 3) + ' ms', Math.max(x0 + 2, Math.min(xe + 8, x0 + xw - 80)), cy + a1 + 34, '#c2410c');
      line(g, x0, base, x0 + xw, base, '#14213d', 1.5); line(g, x0, base - h2 - 8, x0, base, '#14213d', 1.5);
      var pk = V0 * V0 / R; g.fillStyle = 'rgba(255,107,10,.18)'; g.beginPath(); g.moveTo(x0, base); for (px = 0; px <= xw; px += 2) { var tt = px / xw * tmax, v = V0 * Math.sin(w * tt); g.lineTo(x0 + px, base - v * v / R / pk * h2); } g.lineTo(x0 + xw, base); g.closePath(); g.fill();
      g.strokeStyle = '#ff6b0a'; g.lineWidth = 2; g.beginPath(); for (px = 0; px <= xw; px += 2) { var t3 = px / xw * tmax, v3 = V0 * Math.sin(w * t3), y3 = base - v3 * v3 / R / pk * h2; if (px) g.lineTo(x0 + px, y3); else g.moveTo(x0 + px, y3); } g.stroke();
      line(g, x0, base - h2 / 2, x0 + xw, base - h2 / 2, '#e5484d', 1.5, [6, 4]);
      lab(g, 'mean power ' + sci(P, 3) + ' W', x0 + xw - 4, base - h2 / 2 - 5, '#e5484d', 'right'); lab(g, 'peak V₀²/R = ' + sci(pk, 4) + ' W', x0 + 6, base - h2 - 4, '#c2410c'); lab(g, 'p = v²/R (W)', x0 + 4, base - h2 - 16, '#14213d');
      for (i = 0; i <= 4; i++) { var xx = x0 + i / 4 * xw; line(g, xx, base, xx, base + 5, '#14213d', 1); lab(g, String(i * 10), xx, base + 18, '#5b6785', 'center'); }
      lab(g, 'time t (ms)', x0 + xw / 2, H - 8, '#5b6785', 'center');
      o.innerHTML = '<div class="oc-eq">ω = 2πf = <b>' + sci(w, 4) + ' rad/s</b> · T = 1/f = <b>' + sci(Tp * 1000, 3) + ' ms</b> · V<sub>rms</sub> = V₀/√2 = <b>' + sci(Vr, 4) + ' V</b> · I₀ = V₀/R = <b>' + sci(I0, 3) + ' A</b> · I<sub>rms</sub> = I₀/√2 = <b>' + sci(Ir, 4) + ' A</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Mean power P = V<sub>rms</sub> I<sub>rms</sub> = I<sub>rms</sub>² R = <b>' + sci(P, 3) + ' W</b> = ½ V₀I₀ = ' + sci(V0 * I0 / 2, 3) + ' W · mean of v over a full cycle = <b>0</b></div>' +
        '<p class="oc-why">An AC meter reads rms values. The lower graph is the power v²/R in the resistor: it is never negative, and its mean is exactly half its peak. That is why V<sub>rms</sub>² = V₀²/2, so V<sub>rms</sub> = V₀/√2. The green dashed lines mark ±V<sub>rms</sub>.</p>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26: the mean of |v| over a half cycle is 2V₀/π = ' + sci(2 * V0 / Math.PI, 4) + ' V (about 0.637 V₀), which is not the rms value. Indian mains is 230 V rms (peak about 325 V) at 50 Hz. The 1/√2 factor is for a sine wave only.</p>';
    }
  };

  /* 2 · phasors for R, L and C */
  SIM.phasor = {
    html: function () { return '<div class="oc-ctl"><label>Element</label>' + pills('pel', [['R', 'Resistor 100 Ω'], ['L', 'Inductor 0.3 H'], ['C', 'Capacitor 30 µF']], S.pel, 'or') + '</div><div class="oc-ctl"><label>Motion</label>' + pills('pplay', [[0, 'Pause'], [1, 'Play']], S.pplay) + '</div>' + slider('pf', 'frequency f (Hz)', 5, 200, 5) + slider('wt', 'phase angle ωt (°)', 0, 359, 1) + canvas('cv-p', 280) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, el = S.pel, f = S.pf, w = 2 * Math.PI * f, V0 = 10, R = 100, L = 0.3, Cc = 30e-6;
      var X = el === 'R' ? R : el === 'L' ? w * L : 1 / (w * Cc), I0 = V0 / X, ph = el === 'R' ? 0 : el === 'L' ? Math.PI / 2 : -Math.PI / 2;
      var th = S.wt * DEG, cx = W * 0.2, cy = H / 2 + 6, r = Math.min(W * 0.17, H * 0.34, 90), i;
      g.strokeStyle = '#d7deee'; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
      line(g, cx - r - 12, cy, cx + r + 12, cy, '#9aa6c4', 1); line(g, cx, cy - r - 12, cx, cy + r + 12, '#9aa6c4', 1);
      var vx = cx + r * Math.cos(th), vy = cy - r * Math.sin(th), ia = th - ph, ix = cx + 0.78 * r * Math.cos(ia), iy = cy - 0.78 * r * Math.sin(ia);
      if (ph !== 0) { g.strokeStyle = '#c2410c'; g.lineWidth = 1.5; g.beginPath(); if (ph > 0) g.arc(cx, cy, 0.34 * r, -th, -ia, false); else g.arc(cx, cy, 0.34 * r, -ia, -th, false); g.stroke(); }
      arrow(g, cx, cy, ix, iy, '#e5484d', 3); arrow(g, cx, cy, vx, vy, '#2a6be0', 3);
      lab(g, 'V', vx + (Math.cos(th) >= 0 ? 6 : -14), vy - 4, '#2a6be0', 'left', 'bold 13px sans-serif'); lab(g, 'I', ix + (Math.cos(ia) >= 0 ? 6 : -12), iy - 4, '#e5484d', 'left', 'bold 13px sans-serif');
      lab(g, 'phasors turn anticlockwise', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var xs = W * 0.47, xw = W - xs - 30, A = r;
      function XP(u) { return xs + u / (2 * Math.PI) * xw; }
      line(g, xs, cy, xs + xw, cy, '#14213d', 1.5); line(g, xs, cy - A - 10, xs, cy + A + 10, '#14213d', 1.5);
      for (i = 1; i <= 4; i++) { line(g, XP(i * Math.PI / 2), cy - 4, XP(i * Math.PI / 2), cy + 4, '#14213d', 1); lab(g, i * 90 + '°', XP(i * Math.PI / 2), cy + 17, '#5b6785', 'center', '10px sans-serif'); }
      g.lineWidth = 2.5; g.strokeStyle = '#2a6be0'; g.beginPath(); for (i = 0; i <= 120; i++) { var u = i / 120 * 2 * Math.PI, y = cy - A * Math.sin(u); if (i) g.lineTo(XP(u), y); else g.moveTo(XP(u), y); } g.stroke();
      g.strokeStyle = '#e5484d'; g.beginPath(); for (i = 0; i <= 120; i++) { var u2 = i / 120 * 2 * Math.PI, y2 = cy - 0.78 * A * Math.sin(u2 - ph); if (i) g.lineTo(XP(u2), y2); else g.moveTo(XP(u2), y2); } g.stroke();
      var cxp = XP(th); line(g, cxp, cy - A - 8, cxp, cy + A + 8, '#9aa6c4', 1, [3, 3]); line(g, vx, vy, cxp, vy, '#9fbdf0', 1, [3, 3]); line(g, ix, iy, cxp, iy, '#f2a3a6', 1, [3, 3]);
      dot(g, cxp, cy - A * Math.sin(th), '#2a6be0', 5); dot(g, cxp, cy - 0.78 * A * Math.sin(th - ph), '#e5484d', 5);
      lab(g, 'v', xs + 6, cy - A - 14, '#2a6be0', 'left', 'bold 12px sans-serif'); lab(g, 'i', xs + 22, cy - A - 14, '#e5484d', 'left', 'bold 12px sans-serif'); lab(g, 'ωt', xs + xw, cy - 8, '#5b6785', 'right');
      var P = 0, n = 360; for (i = 0; i < n; i++) { var uu = (i + 0.5) / n * 2 * Math.PI; P += V0 * Math.sin(uu) * I0 * Math.sin(uu - ph); } P /= n;
      var vpk = 90, ipk = ((90 + ph / DEG) % 360 + 360) % 360, tq = 1000 / (4 * f);
      var xl = el === 'R' ? 'R = ' + sci(R, 3) + ' Ω' : el === 'L' ? 'X<sub>L</sub> = 2πfL = ' + sci(X, 4) + ' Ω' : 'X<sub>C</sub> = 1/(2πfC) = ' + sci(X, 4) + ' Ω';
      o.innerHTML = '<div class="oc-eq">' + xl + ' · I₀ = V₀/' + (el === 'R' ? 'R' : el === 'L' ? 'X<sub>L</sub>' : 'X<sub>C</sub>') + ' = ' + sci(V0, 3) + ' V / ' + sci(X, 4) + ' Ω = <b>' + sci(I0, 3) + ' A</b> · at ωt = ' + S.wt + '°: v = <b>' + sci(V0 * Math.sin(th), 3) + ' V</b>, i = <b>' + sci(I0 * Math.sin(th - ph), 3) + ' A</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Voltage peaks at ωt = ' + vpk + '° · current peaks at ωt = <b>' + sci(ipk, 3) + '°</b>' + (ipk === 0 ? ' (= 360°, which is a quarter cycle before the voltage peak)' : '') + ' · mean power over a cycle = <b>' + sci(P, 3) + ' W</b> (peak voltage 10 V is used throughout)</div>' +
        '<div class="oc-good">' + (el === 'R' ? 'Resistor: the current is in phase with the voltage. Both reach their peaks together, and the mean power is V<sub>rms</sub>I<sub>rms</sub> = V₀I₀/2 = ' + sci(V0 * I0 / 2, 3) + ' W.' : el === 'L' ? 'Inductor: the current lags the voltage by 90°. The voltage peaks first and the current peak follows a quarter cycle later (T/4 = ' + sci(tq, 3) + ' ms). Raise f and X<sub>L</sub> rises, so the current falls. The mean power is zero.' : 'Capacitor: the current leads the voltage by 90°. The current peaks first, a quarter cycle (T/4 = ' + sci(tq, 3) + ' ms) before the voltage. Raise f and X<sub>C</sub> falls, so the current rises. The mean power is zero.') + '</div>' +
        '<p class="oc-small">The current phasor is drawn at 0.78 of the voltage phasor length so both are visible; each graph is drawn to its own scale. Ideal elements only: a real coil also has resistance.</p>';
      ensureAnim();
    }
  };

  /* 3 · series LCR phasors and impedance triangle */
  SIM.lcr = {
    html: function () { return slider('lR', 'resistance R (Ω)', 10, 500, 10) + slider('lL', 'inductance L (mH)', 10, 1000, 10) + slider('lC', 'capacitance C (µF)', 1, 100, 1) + slider('lf', 'frequency f (Hz)', 10, 200, 5) + canvas('cv-l', window.innerWidth < 600 ? 480 : 290) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, R = S.lR, L = S.lL * 1e-3, Cc = S.lC * 1e-6, f = S.lf, w = 2 * Math.PI * f, V0 = 100;
      var XL = w * L, XC = 1 / (w * Cc), X = XL - XC, Z = Math.hypot(R, X), I0 = V0 / Z, phi = Math.atan2(X, R), VR = I0 * R, VL = I0 * XL, VC = I0 * XC, f0 = 1 / (2 * Math.PI * Math.sqrt(L * Cc));
      var nar = W < 560, ox = 34, oy = nar ? H * 0.27 : H / 2 + 8, vm = Math.max(VL, VC, V0, VR), k = nar ? Math.min((H * 0.25 - 14) / vm, (W - 90) / V0) : Math.min((H / 2 - 34) / vm, (W * 0.4 - 30) / V0);
      lab(g, 'voltage phasors (I is the reference)', ox, 16, '#14213d', 'left', 'bold 11px sans-serif');
      line(g, ox - 6, oy, ox + V0 * k + 14, oy, '#d7deee', 1);
      arrow(g, ox, oy, ox + VR * k + 16, oy, '#f2a3a6', 1.5); lab(g, 'I', ox + VR * k + 20, oy + 4, '#e5484d', 'left', 'bold 11px sans-serif');
      arrow(g, ox, oy, ox, oy - VL * k, '#2a6be0', 2.5); lab(g, 'V_L', ox - 5, oy - VL * k + 10, '#2a6be0', 'right');
      arrow(g, ox, oy, ox, oy + VC * k, '#7c3aed', 2.5); lab(g, 'V_C', ox - 5, oy + VC * k - 4, '#7c3aed', 'right');
      arrow(g, ox, oy, ox + VR * k, oy, '#1a8f5a', 3); lab(g, 'V_R', ox + VR * k / 2 - 8, oy + 15, '#1a8f5a');
      line(g, ox + VR * k, oy, ox + VR * k, oy - (VL - VC) * k, '#ff6b0a', 1.5, [4, 3]); lab(g, 'V_L − V_C', ox + VR * k + 5, oy - (VL - VC) * k / 2, '#c2410c');
      arrow(g, ox, oy, ox + VR * k, oy - (VL - VC) * k, '#14213d', 3); lab(g, 'V₀ = ' + sci(V0, 3) + ' V', ox + VR * k + 5, oy - (VL - VC) * k + (X >= 0 ? -6 : 14), '#14213d', 'left', 'bold 11px sans-serif');
      var zx = nar ? 40 : W * 0.58, zy = nar ? H * 0.8 : H / 2 + 8, kz = nar ? Math.min((W - 190) / R, (H * 0.17) / Math.max(Math.abs(X), 1), 1.6) : Math.min((W * 0.38) / R, (H / 2 - 40) / Math.max(Math.abs(X), 1), 1.6);
      lab(g, 'impedance triangle', zx, nar ? H * 0.5 + 8 : 16, '#14213d', 'left', 'bold 11px sans-serif');
      line(g, zx, zy, zx + R * kz, zy, '#1a8f5a', 3); line(g, zx + R * kz, zy, zx + R * kz, zy - X * kz, X >= 0 ? '#2a6be0' : '#7c3aed', 3); line(g, zx, zy, zx + R * kz, zy - X * kz, '#14213d', 3);
      lab(g, 'R = ' + sci(R, 3) + ' Ω', zx + R * kz / 2, zy + (X >= 0 ? 16 : -8), '#1a8f5a', 'center'); lab(g, 'X_L − X_C = ' + sci(X, 3) + ' Ω', zx + R * kz + 6, zy - X * kz / 2, X >= 0 ? '#2a6be0' : '#7c3aed');
      lab(g, 'Z = ' + sci(Z, 4) + ' Ω', zx + R * kz / 2 - 6, zy - X * kz / 2 + (X >= 0 ? -10 : 18), '#14213d', 'right', 'bold 11px sans-serif');
      if (Math.abs(phi) > 0.01) { g.strokeStyle = '#c2410c'; g.lineWidth = 1.5; g.beginPath(); g.arc(zx, zy, 28, 0, -phi, phi > 0); g.stroke(); }
      lab(g, 'φ = ' + sci(phi / DEG, 3) + '°', zx + 32, zy + (X >= 0 ? -6 : 14), '#c2410c');
      var kind = Math.abs(X) < 0.005 * R ? 'resonance: X_L = X_C, so the circuit acts as a pure resistor and the current is in phase with the voltage' : X > 0 ? 'X_L > X_C: inductive, the current lags the supply voltage by ' + sci(phi / DEG, 3) + '°' : 'X_C > X_L: capacitive, the current leads the supply voltage by ' + sci(-phi / DEG, 3) + '°';
      o.innerHTML = '<div class="oc-eq">ω = ' + sci(w, 4) + ' rad/s · X<sub>L</sub> = ωL = <b>' + sci(XL, 4) + ' Ω</b> · X<sub>C</sub> = 1/ωC = <b>' + sci(XC, 4) + ' Ω</b> · Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) = <b>' + sci(Z, 4) + ' Ω</b> · I₀ = V₀/Z = <b>' + sci(I0, 4) + ' A</b> · φ = tan⁻¹((X<sub>L</sub> − X<sub>C</sub>)/R) = <b>' + sci(phi / DEG, 3) + '°</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">V<sub>R</sub> = I₀R = ' + sci(VR, 4) + ' V · V<sub>L</sub> = I₀X<sub>L</sub> = ' + sci(VL, 4) + ' V · V<sub>C</sub> = I₀X<sub>C</sub> = ' + sci(VC, 4) + ' V · check: √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²) = <b>' + sci(Math.hypot(VR, VL - VC), 4) + ' V</b> = V₀ · resonant frequency of this circuit f₀ = ' + sci(f0, 4) + ' Hz</div>' +
        '<div class="oc-good">' + rich(kind) + '.' + (Math.max(VL, VC) > V0 * 1.0001 ? ' Notice that V<sub>L</sub> or V<sub>C</sub> by itself can be larger than the supply voltage ' + sci(V0, 3) + ' V: the two are 180° apart and largely cancel.' : '') + '</div>' +
        '<p class="oc-small">Peak values, supply V₀ = 100 V (fixed). The same current flows through all three elements. Phasors only, as the syllabus asks. Orange dashes: the difference V<sub>L</sub> − V<sub>C</sub> added to V<sub>R</sub> at right angles.</p>';
    }
  };

  /* 4 · resonance curve */
  SIM.res = {
    html: function () { return slider('rR', 'resistance R (Ω)', 10, 200, 5) + slider('rf', 'frequency f (Hz)', 10, 120, 1) + canvas('cv-r', 290) + '<div class="oc-out" id="o-r"></div>'; },
    update: function () {
      var o = $('#o-r'), C = ctx2d('cv-r'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, R = S.rR, L = 0.3, Cc = 30e-6, V0 = 100, f = S.rf, fmin = 10, fmax = 120, ymax = 11, i;
      var f0 = 1 / (2 * Math.PI * Math.sqrt(L * Cc)), w0 = 2 * Math.PI * f0, x0 = 52, xw = W - 70, yb = H - 42, yh = H - 70;
      function Xp(ff) { return x0 + (ff - fmin) / (fmax - fmin) * xw; }
      function Ip(ff, r) { var w = 2 * Math.PI * ff; return V0 / Math.hypot(r, w * L - 1 / (w * Cc)); }
      function Yp(a) { return yb - Math.min(a, ymax) / ymax * yh; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 10; i += 2) { line(g, x0, Yp(i), x0 + xw, Yp(i), '#eef1f8', 1); lab(g, String(i), x0 - 6, Yp(i) + 4, '#5b6785', 'right'); }
      for (i = 20; i <= 120; i += 20) { line(g, Xp(i), yb, Xp(i), yb + 5, '#14213d', 1); lab(g, String(i), Xp(i), yb + 18, '#5b6785', 'center'); }
      lab(g, 'frequency f (Hz)', x0 + xw / 2, H - 6, '#5b6785', 'center'); g.save(); g.translate(13, yb - yh / 2); g.rotate(-Math.PI / 2); lab(g, 'peak current I₀ (A)', 0, 0, '#5b6785', 'center'); g.restore();
      function curve(r, col, dash) { g.strokeStyle = col; g.lineWidth = dash ? 2 : 3; if (dash) g.setLineDash(dash); g.beginPath(); for (var j = 0; j <= 220; j++) { var ff = fmin + (fmax - fmin) * j / 220, yy = Yp(Ip(ff, r)); if (j) g.lineTo(Xp(ff), yy); else g.moveTo(Xp(ff), yy); } g.stroke(); g.setLineDash([]); }
      curve(2 * R, '#ff6b0a', [6, 4]); curve(R, '#2a6be0');
      line(g, Xp(f0), yb, Xp(f0), yb - yh, '#1a8f5a', 1.5, [4, 4]); lab(g, 'f₀ = ' + sci(f0, 4) + ' Hz', Xp(f0) + 6, yb - yh + 12, '#1a8f5a');
      lab(g, 'R = ' + R + ' Ω', x0 + 12, yb - yh + 12, '#2a6be0', 'left', 'bold 11px sans-serif'); lab(g, '2R = ' + 2 * R + ' Ω (dashed)', x0 + 12, yb - yh + 28, '#c2410c');
      var Ic = Ip(f, R); line(g, Xp(f), yb, Xp(f), Yp(Ic), '#e5484d', 1, [3, 3]); dot(g, Xp(f), Yp(Ic), '#e5484d', 5.5);
      var w = 2 * Math.PI * f, XL = w * L, XC = 1 / (w * Cc), X = XL - XC, Z = Math.hypot(R, X), phi = Math.atan2(X, R), Im = V0 / R, VLr = Im * w0 * L, near = Math.abs(X) < 0.02 * R;
      o.innerHTML = '<div class="oc-eq">L = 300 mH, C = 30 µF → f₀ = 1/(2π√(LC)) = <b>' + sci(f0, 4) + ' Hz</b> (it does not depend on R) · at f = ' + f + ' Hz: X<sub>L</sub> = ' + sci(XL, 4) + ' Ω, X<sub>C</sub> = ' + sci(XC, 4) + ' Ω, Z = ' + sci(Z, 4) + ' Ω, I₀ = <b>' + sci(Ic, 4) + ' A</b>, φ = ' + sci(phi / DEG, 3) + '°</div>' +
        '<div class="oc-eq" style="margin-top:6px">At resonance: Z = R, I₀ = V₀/R = <b>' + sci(Im, 4) + ' A</b>, power factor 1 · V<sub>L</sub> = V<sub>C</sub> = I₀X<sub>L</sub> = <b>' + sci(VLr, 4) + ' V</b>, which is ' + sci(VLr / V0, 3) + ' times the ' + V0 + ' V supply</div>' +
        '<p class="oc-why">' + (near ? 'This frequency is within a step of resonance: X<sub>L</sub> ≈ X<sub>C</sub>, so the circuit acts as a pure resistor.' : f < f0 ? 'Below f₀, X<sub>C</sub> > X<sub>L</sub>: the circuit is capacitive and the current leads the voltage.' : 'Above f₀, X<sub>L</sub> > X<sub>C</sub>: the circuit is inductive and the current lags the voltage.') + ' Raise R and the peak drops and flattens, but it stays at f₀. The voltage across L can exceed the supply because it is cancelled by the voltage across C; no energy is created. R is never zero in a real circuit: R = 0 would give an infinite current.</p>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26: Q = ω₀L/R = ' + sci(w0 * L / R, 3) + ' (the ratio V<sub>L</sub>/V₀ at resonance) and the half-power bandwidth Δf = R/2πL = ' + sci(R / (2 * Math.PI * L), 3) + ' Hz. Teaching values; the vertical axis is clipped at 11 A.</p>';
    }
  };

  /* 5 · power and power factor */
  SIM.pow = {
    html: function () { return slider('qR', 'resistance R (Ω)', 10, 200, 10) + slider('qX', 'net reactance X<sub>L</sub> − X<sub>C</sub> (Ω): positive is inductive', -300, 300, 10) + canvas('cv-q', 340) + '<div class="oc-out" id="o-q"></div>'; },
    update: function () {
      var o = $('#o-q'), C = ctx2d('cv-q'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, R = S.qR, X = S.qX, Vr = 230, Z = Math.hypot(R, X), Ir = Vr / Z, phi = Math.atan2(X, R), cs = R / Z, P = Vr * Ir * cs, Sa = Vr * Ir, i, px;
      var x0 = 40, xw = W - 56, cy = 76, a1 = 50, zero = 268, sc = 70;
      function U(px2) { return px2 / xw * 4 * Math.PI; }
      line(g, x0, cy, x0 + xw, cy, '#14213d', 1.5); line(g, x0, cy - a1 - 8, x0, cy + a1 + 8, '#14213d', 1.5);
      g.lineWidth = 2.5; g.strokeStyle = '#2a6be0'; g.beginPath(); for (px = 0; px <= xw; px += 2) { var y = cy - Math.sin(U(px)) * a1; if (px) g.lineTo(x0 + px, y); else g.moveTo(x0 + px, y); } g.stroke();
      g.strokeStyle = '#e5484d'; g.beginPath(); for (px = 0; px <= xw; px += 2) { var y2 = cy - Math.sin(U(px) - phi) * a1; if (px) g.lineTo(x0 + px, y2); else g.moveTo(x0 + px, y2); } g.stroke();
      lab(g, 'v', x0 + 6, cy - a1 - 12, '#2a6be0', 'left', 'bold 12px sans-serif'); lab(g, 'i', x0 + 22, cy - a1 - 12, '#e5484d', 'left', 'bold 12px sans-serif');
      lab(g, Math.abs(phi) < 0.5 * DEG ? 'in phase' : phi > 0 ? 'current lags by ' + sci(phi / DEG, 3) + '°' : 'current leads by ' + sci(-phi / DEG, 3) + '°', x0 + xw, cy - a1 - 12, '#c2410c', 'right', 'bold 11px sans-serif');
      line(g, x0, zero, x0 + xw, zero, '#14213d', 1.5); line(g, x0, zero - sc - 10, x0, zero + sc * 0.55, '#14213d', 1.5);
      for (px = 0; px < xw; px++) { var p = Math.sin(U(px)) * Math.sin(U(px) - phi); g.fillStyle = p >= 0 ? 'rgba(26,143,90,.35)' : 'rgba(229,72,77,.4)'; g.fillRect(x0 + px, p >= 0 ? zero - p * sc : zero, 1.2, Math.abs(p) * sc); }
      g.strokeStyle = '#1a8f5a'; g.lineWidth = 2; g.beginPath(); for (px = 0; px <= xw; px += 2) { var p2 = Math.sin(U(px)) * Math.sin(U(px) - phi); if (px) g.lineTo(x0 + px, zero - p2 * sc); else g.moveTo(x0 + px, zero - p2 * sc); } g.stroke();
      line(g, x0, zero - cs / 2 * sc, x0 + xw, zero - cs / 2 * sc, '#14213d', 1.5, [6, 4]);
      lab(g, 'dashed: mean power = ' + sci(P, 4) + ' W, cos φ = ' + sci(cs, 3), x0 + 4, zero - sc - 18, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'p = v i: green to the load, red back to the source', x0 + 4, zero - sc - 5, '#5b6785', 'left', '10px sans-serif');
      for (i = 0; i <= 4; i++) { var xx = x0 + i / 4 * xw; line(g, xx, zero, xx, zero + 5, '#14213d', 1); lab(g, i * 180 + '°', xx, zero + 18, '#5b6785', 'center'); }
      lab(g, 'ωt', x0 + xw / 2, H - 8, '#5b6785', 'center');
      var Ineed = 1000 / (230 * cs), I1 = 1000 / 230;
      o.innerHTML = '<div class="oc-eq">Z = √(R² + X²) = <b>' + sci(Z, 4) + ' Ω</b> · I<sub>rms</sub> = V<sub>rms</sub>/Z = <b>' + sci(Ir, 4) + ' A</b> (supply 230 V rms) · φ = tan⁻¹(X/R) = <b>' + sci(phi / DEG, 3) + '°</b> · power factor cos φ = R/Z = <b>' + sci(cs, 3) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">P = V<sub>rms</sub> I<sub>rms</sub> cos φ = <b>' + sci(P, 4) + ' W</b> = I<sub>rms</sub>² R = ' + sci(Ir * Ir * R, 4) + ' W · apparent power V<sub>rms</sub>I<sub>rms</sub> = ' + sci(Sa, 4) + ' VA · wattless component I<sub>rms</sub> |sin φ| = <b>' + sci(Ir * Math.abs(Math.sin(phi)), 3) + ' A</b></div>' +
        '<p class="oc-why">' + (Math.abs(X) < 1e-9 ? 'X = 0: a pure resistor, or a series LCR circuit exactly at resonance. cos φ = 1 and all the apparent power is real power.' : Math.abs(X) > 8 * R ? 'The reactance is much larger than R: cos φ is small, so nearly all the current is wattless. For an ideal L or C (R → 0) the mean power would be zero.' : 'The current has a part in phase with the voltage (does the work) and a wattless part 90° out of phase (it only stores and returns energy).') +
        ' To deliver 1000 W at 230 V the supplier needs I = P/(V cos φ) = <b>' + sci(Ineed, 3) + ' A</b> (instead of ' + sci(I1, 3) + ' A at cos φ = 1), so the I²R loss in the lines is ' + sci(1 / (cs * cs), 3) + ' times larger.</p><p class="oc-small">Both graphs use normalised heights: v and i drawn to the same size, and p = v i drawn as sin ωt sin(ωt − φ). The mean of the green curve is ½ cos φ of its largest possible height, which gives P = V<sub>rms</sub> I<sub>rms</sub> cos φ.</p>';
    }
  };

  /* 6 · AC generator and transformer */
  SIM.gentrans = {
    html: function () {
      var m = S.gmode === 'gen';
      return '<div class="oc-ctl"><label>Device</label>' + pills('gmode', [['gen', 'AC generator'], ['tr', 'Transformer (ideal)']], S.gmode, 'or') + '</div>' +
        (m ? slider('gN', 'turns N', 10, 500, 10) + slider('gB', 'field B (T)', 0.05, 1, 0.05) + slider('gA', 'coil area A (cm²)', 50, 500, 10) + slider('gf', 'rotation frequency f (Hz)', 5, 100, 5) + slider('gth', 'angle ωt between the area vector and B (°)', 0, 360, 5) + canvas('cv-g', window.innerWidth < 600 ? 470 : 280)
          : slider('tVp', 'primary voltage V<sub>p</sub> (V, rms)', 1, 240, 1) + slider('tNp', 'primary turns N<sub>p</sub>', 50, 500, 10) + slider('tNs', 'secondary turns N<sub>s</sub>', 50, 1000, 10) + slider('tRL', 'load resistance R (Ω)', 10, 500, 10) + canvas('cv-g', 300)) + '<div class="oc-out" id="o-g"></div>';
    },
    update: function () { if (S.gmode === 'gen') SIM.gentrans.gen(); else SIM.gentrans.tr(); },
    gen: function () {
      var o = $('#o-g'), C = ctx2d('cv-g'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, N = S.gN, B = S.gB, A = S.gA * 1e-4, f = S.gf, w = 2 * Math.PI * f, th = S.gth * DEG, Phi0 = N * B * A, e0 = Phi0 * w, i;
      var nar = W < 560, cx = nar ? W * 0.5 : W * 0.22, cy = nar ? 92 : H / 2 + 4, R = nar ? 58 : Math.min(W * 0.17, 70), bx2 = nar ? W - 12 : W * 0.44, cyP = nar ? 340 : cy;
      for (i = -2; i <= 2; i++) arrow(g, 10, cy + i * (nar ? 22 : 28), bx2, cy + i * (nar ? 22 : 28), 'rgba(42,107,224,.45)', 1.5); lab(g, 'B', bx2 - 4, cy - (nar ? 54 : 66), '#2a6be0', 'right', 'bold 12px sans-serif');
      var nx = Math.cos(th), ny = Math.sin(th), px1 = cx - R * (-ny), py1 = cy + R * nx, px2 = cx + R * (-ny), py2 = cy - R * nx;
      line(g, px1, py1, px2, py2, '#14213d', 5); dot(g, px1, py1, '#c2410c', 6); dot(g, px2, py2, '#c2410c', 6); dot(g, cx, cy, '#14213d', 3);
      arrow(g, cx, cy, cx + 0.62 * R * nx, cy - 0.62 * R * ny, '#1a8f5a', 2.5); lab(g, 'area vector', cx + 0.7 * R * nx + (nx >= 0 ? 4 : -4), cy - 0.7 * R * ny - 4, '#1a8f5a', nx >= 0 ? 'left' : 'right');
      if (S.gth > 0 && S.gth < 360) { g.strokeStyle = '#c2410c'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 24, 0, -th, true); g.stroke(); }
      lab(g, 'end view of the coil (axis out of the page)', cx, nar ? cy + 74 : H - 8, '#5b6785', 'center', '10px sans-serif');
      var xs = nar ? 44 : W * 0.52, xw = nar ? W - xs - 30 : W - xs - 30, A1 = nar ? 72 : Math.min(H * 0.32, 78), cy0 = cy; cy = cyP;
      function XP(u) { return xs + u / (2 * Math.PI) * xw; }
      line(g, xs, cy, xs + xw, cy, '#14213d', 1.5); line(g, xs, cy - A1 - 12, xs, cy + A1 + 12, '#14213d', 1.5);
      for (i = 1; i <= 4; i++) { line(g, XP(i * Math.PI / 2), cy - 4, XP(i * Math.PI / 2), cy + 4, '#14213d', 1); lab(g, i * 90 + '°', XP(i * Math.PI / 2), cy + 17, '#5b6785', 'center', '10px sans-serif'); }
      g.lineWidth = 2.5; g.strokeStyle = '#2a6be0'; g.beginPath(); for (i = 0; i <= 120; i++) { var u = i / 120 * 2 * Math.PI, y = cy - A1 * Math.cos(u); if (i) g.lineTo(XP(u), y); else g.moveTo(XP(u), y); } g.stroke();
      g.strokeStyle = '#e5484d'; g.beginPath(); for (i = 0; i <= 120; i++) { var u2 = i / 120 * 2 * Math.PI, y2 = cy - A1 * Math.sin(u2); if (i) g.lineTo(XP(u2), y2); else g.moveTo(XP(u2), y2); } g.stroke();
      var cxp = XP(th); line(g, cxp, cy - A1 - 8, cxp, cy + A1 + 8, '#9aa6c4', 1, [3, 3]); dot(g, cxp, cy - A1 * Math.cos(th), '#2a6be0', 5); dot(g, cxp, cy - A1 * Math.sin(th), '#e5484d', 5);
      lab(g, 'flux Φ = NBA cos ωt', xs + 6, cy - A1 - (nar ? 28 : 14), '#2a6be0', 'left', 'bold 11px sans-serif'); lab(g, 'emf e = NBAω sin ωt', nar ? xs + 6 : xs + xw, cy - A1 - (nar ? 13 : 14), '#e5484d', nar ? 'left' : 'right', 'bold 11px sans-serif'); lab(g, 'ωt', xs + xw, cy - 8, '#5b6785', 'right');
      var Phi = Phi0 * Math.cos(th), e = e0 * Math.sin(th), flat = Math.abs(Math.sin(th)) < 1e-9, para = Math.abs(Math.cos(th)) < 1e-9;
      o.innerHTML = '<div class="oc-eq">ω = 2πf = <b>' + sci(w, 4) + ' rad/s</b> · flux Φ = NBA cos ωt = <b>' + sci(Phi, 3) + ' Wb</b> (largest value NBA = ' + sci(Phi0, 3) + ' Wb) · emf e = NBAω sin ωt = <b>' + sci(e, 4) + ' V</b> · peak emf e₀ = NBAω = <b>' + sci(e0, 4) + ' V</b> · rms emf = e₀/√2 = ' + sci(e0 / Math.SQRT2, 4) + ' V · period T = ' + sci(1000 / f, 3) + ' ms</div>' +
        '<p class="oc-why">' + (flat ? 'ωt = ' + S.gth + '°: the plane of the coil is perpendicular to B, so the flux is at its largest and the emf is zero (the flux is not changing at that instant).' : para ? 'ωt = ' + S.gth + '°: the plane of the coil is parallel to B. The flux is zero but changing fastest, so the emf is at its largest value in magnitude.' : 'The emf follows the rate of change of flux, e = −dΦ/dt, not the flux itself.') + ' Doubling the rotation frequency doubles both the frequency and the peak emf; doubling N, B or A doubles the peak emf only. The energy comes from the mechanical work that turns the coil.</p><p class="oc-small">Angle ωt is measured from the position where the plane of the coil is perpendicular to B (the area vector along B). Slip rings and brushes (not drawn) carry the emf to the outside circuit.</p>';
    },
    tr: function () {
      var o = $('#o-g'), C = ctx2d('cv-g'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, Vp = S.tVp, Np = S.tNp, Ns = S.tNs, RL = S.tRL, k = Ns / Np, Vs = Vp * k, Is = Vs / RL, Ip = Is * k, Pin = Vp * Ip, Pout = Vs * Is, i;
      var cl = W * 0.3, cr = W * 0.7, ct = 24, cb = H - 78, th = 18;
      g.fillStyle = '#cfd6e6'; g.fillRect(cl, ct, cr - cl, cb - ct); g.fillStyle = '#fff'; g.fillRect(cl + th, ct + th, cr - cl - 2 * th, cb - ct - 2 * th - 0);
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.strokeRect(cl, ct, cr - cl, cb - ct); g.strokeRect(cl + th, ct + th, cr - cl - 2 * th, cb - ct - 2 * th);
      function wind(xc, n, col) { var m = Math.max(3, Math.min(18, Math.round(n / 28))), y1 = ct + 34, y2 = cb - 20; for (i = 0; i < m; i++) { var yy = y1 + (y2 - y1) * i / (m - 1); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(xc - th / 2 - 8, yy - 4); g.lineTo(xc + th / 2 + 8, yy + 4); g.stroke(); } }
      wind(cl + th / 2, Np, '#2a6be0'); wind(cr - th / 2, Ns, '#e5484d');
      arrow(g, cl + th + 12, ct + th / 2 + 2, cr - th - 12, ct + th / 2 + 2, '#1a8f5a', 2); lab(g, 'alternating flux', W / 2, (ct + cb) / 2 - 2, '#1a8f5a', 'center', '10px sans-serif'); lab(g, 'in the iron core', W / 2, (ct + cb) / 2 + 11, '#1a8f5a', 'center', '10px sans-serif');
      lab(g, 'primary', cl - 24, ct + 14, '#2a6be0', 'right', 'bold 11px sans-serif'); lab(g, 'N_p = ' + Np, cl - 24, ct + 28, '#2a6be0', 'right'); lab(g, 'V_p = ' + sci(Vp, 3) + ' V', cl - 24, ct + 46, '#14213d', 'right'); lab(g, 'I_p = ' + sci(Ip, 3) + ' A', cl - 24, ct + 60, '#14213d', 'right');
      lab(g, 'secondary', cr + 24, ct + 14, '#e5484d', 'left', 'bold 11px sans-serif'); lab(g, 'N_s = ' + Ns, cr + 24, ct + 28, '#e5484d', 'left'); lab(g, 'V_s = ' + sci(Vs, 3) + ' V', cr + 24, ct + 46, '#14213d', 'left'); lab(g, 'I_s = ' + sci(Is, 3) + ' A', cr + 24, ct + 60, '#14213d', 'left'); lab(g, 'R = ' + RL + ' Ω', cr + 24, ct + 76, '#14213d', 'left');
      var bx = W * 0.12, bw = W * 0.76, mx = Math.max(Pin, Pout, 1e-9), by = H - 62;
      lab(g, 'power in  V_p × I_p = ' + sci(Pin, 4) + ' W', bx, by - 4, '#2a6be0'); g.fillStyle = '#2a6be0'; g.fillRect(bx, by, Math.max(2, Pin / mx * bw), 12);
      lab(g, 'power out  V_s × I_s = ' + sci(Pout, 4) + ' W', bx, by + 28, '#e5484d'); g.fillStyle = '#e5484d'; g.fillRect(bx, by + 32, Math.max(2, Pout / mx * bw), 12);
      o.innerHTML = '<div class="oc-eq">Turns ratio k = N<sub>s</sub>/N<sub>p</sub> = <b>' + sci(k, 3) + '</b> → V<sub>s</sub> = V<sub>p</sub>N<sub>s</sub>/N<sub>p</sub> = <b>' + sci(Vs, 4) + ' V</b> · I<sub>s</sub> = V<sub>s</sub>/R = <b>' + sci(Is, 4) + ' A</b> · I<sub>p</sub> = I<sub>s</sub>N<sub>s</sub>/N<sub>p</sub> = <b>' + sci(Ip, 4) + ' A</b> · V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub> = <b>' + sci(Pin, 4) + ' W</b></div>' +
        '<div class="oc-good">' + (Math.abs(k - 1) < 1e-9 ? 'N<sub>s</sub> = N<sub>p</sub>: the voltage and current are unchanged.' : k > 1 ? 'N<sub>s</sub> > N<sub>p</sub>: a step-up transformer. The voltage is multiplied by ' + sci(k, 3) + ' and the current is divided by ' + sci(k, 3) + '. The power is not increased, so there is no conflict with conservation of energy.' : 'N<sub>s</sub> < N<sub>p</sub>: a step-down transformer. The voltage is divided by ' + sci(1 / k, 3) + ' and the current is multiplied by ' + sci(1 / k, 3) + '.') + '</div>' +
        '<p class="oc-small">Ideal transformer: no losses, so power out equals power in. A real one loses a little energy to eddy currents in the core, flux leakage, the resistance of the windings and hysteresis; loss and efficiency numerics are enrichment, beyond CBSE 2025-26. It works on AC only: steady DC gives no changing flux and no secondary voltage.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Alternating Current', KEY2 = 'Electromagnetic Induction';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Alternating Current is the second half of Unit IV with Chapter 6. CBSE gives Units IV and V together (Chapters 6, 7 and 8) ' + (ANA ? ANA.unit : 18) + ' marks. The chapter is built on one idea: in L and C the current and the voltage are out of step, so we add them as phasors. Learn the phase rules first, then the formulas.</p>' +
      '<ol class="oc-steps"><li><b>Peak and rms.</b> What an AC meter reads and why. Use the waveform lab and watch the mean power equal half the peak power.</li>' +
      '<li><b>R, L and C on AC.</b> Which of the current and the voltage peaks first. Use the phasor lab: set it to the capacitor and check that the current peak comes first.</li>' +
      '<li><b>Series LCR.</b> Phasor diagram, impedance triangle, Z and φ. Change R, L, C and f until you can predict the sign of φ.</li>' +
      '<li><b>Resonance.</b> f₀ = 1/(2π√LC), the effect of R on the peak, and the voltages across L and C.</li>' +
      '<li><b>Power.</b> P = V<sub>rms</sub> I<sub>rms</sub> cos φ, the power factor and the wattless current.</li>' +
      '<li><b>Generator and transformer.</b> e = NBAω sin ωt and the ideal-transformer ratios, with the source of energy and the losses in words.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['X_L = ω L,  X_C = 1 / ω C', 'reactances in ohm'], ['Z = √(R² + (X_L − X_C)²)', 'series LCR impedance'], ['f₀ = 1 / (2π √(LC))', 'resonant frequency'], ['P = V_rms I_rms cos φ', 'mean power in an AC circuit'], ['V_s / V_p = N_s / N_p = I_p / I_s', 'ideal transformer'], ['e = N B A ω sin ωt', 'emf of an AC generator']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + ocTex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Derivations and phase reasoning</h3><p>Board questions on this chapter lean on phase relations, the LCR phasor diagram and impedance, resonance curves, the generator and the transformer. See the Past papers tab for the exact questions. Always say which of the current and the voltage leads.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Numerical problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Tagged topics include LCR phase differences, power factor, RC frequency change and reactance at resonance.' : 'LCR phase, power factor, resonance and transformer numericals.') + ' Chapter 6 (Electromagnetic Induction) is the neighbouring chapter.</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">R, L and C side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Resistor</th><th>Ideal inductor</th><th>Ideal capacitor</th></tr>' +
      [['Opposition to AC', 'R (any frequency)', 'X_L = ωL, rises with f', 'X_C = 1/ωC, falls with f'], ['Phase of current', 'in phase with v', 'lags v by 90° (π/2)', 'leads v by 90° (π/2)'], ['Steady DC (f = 0)', 'R', 'X_L = 0, passes DC', 'X_C infinite, blocks DC'], ['Mean power over a cycle', 'V_rms I_rms', 'zero', 'zero'], ['Power factor cos φ', '1', '0', '0']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td><td>' + rich(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['Indian mains', '230 V rms, 50 Hz (peak about 325 V)'], ['Reactance, impedance', 'ohm (Ω)'], ['Apparent power', 'volt-ampere (VA)'], ['Magnetic flux', 'weber (Wb)']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], ce2 = ANA.jee[KEY2], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 7 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units IV and V together (Chapters 6, 7 and 8); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>marks from Chapter 7 per paper, not counting internal-choice alternatives (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Alternating Current questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + (ce2 ? '. The neighbouring chapter, Electromagnetic Induction, had ' + ce2.n + '.' : '') + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 7 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) are the internal-choice alternative and are not counted in the marks per paper. The 2022-23 Q7 bulb question is about how the reactance of a coil depends on its iron core, so it is tagged here; it also depends on self-inductance (Chapter 6). Rectifier questions (AC to DC with a diode) belong to semiconductors, the average drift velocity over an AC cycle (2024-25 Q21) is tagged to Chapter 3, and the displacement current question (2024-25 Q5) belongs to Chapter 8. The 2021-22 paper was Term 2 and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['Phase relation of the current and voltage in a capacitor and an inductor', '2022-23 Q28 and its OR; 2023-24 Q33 (c).'], ['Series LCR circuit: phasor diagram, impedance and voltages', '2023-24 Q33 and its OR; 2024-25 Q6.'], ['The transformer, including why power is sent at high voltage and its working', '2023-24 Q9; 2024-25 Q32 (OR).']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">The AC generator was asked once, in 2024-25 Q32.</p>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Alternating Current across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Alternating Current practice together with Chapter 6.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Phase reasoning and clean diagrams earn the marks in this chapter.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Peak and rms values, I_rms = I₀/√2 and V_rms = V₀/√2, and what an AC meter reads.', 'The current in a pure resistor, inductor and capacitor, with the phase relation and the v and i graphs.', 'X_L = ωL and X_C = 1/ωC, and their graphs against frequency.', 'The phasor diagram of a series LCR circuit and the derivation of Z and tan φ.', 'The resonance condition, f₀ = 1/(2π√LC), and the current against frequency curve for two values of R.', 'The mean power P = V_rms I_rms cos φ, the power factor and the wattless current.', 'The AC generator: principle, diagram and e = NBAω sin ωt, with the source of energy.', 'The transformer: principle, V_s/V_p = N_s/N_p = I_p/I_s for an ideal one, two energy losses, and why a step-up transformer does not violate energy conservation.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the v and i graphs on the same axes and label which one peaks first.', 'In the phasor diagram, mark V_R along I, V_L 90° ahead and V_C 90° behind, then the resultant.', 'State the phase as “the current leads (or lags) the voltage by π/2”.', 'For a resonance curve, label both axes, mark f₀, and make the smaller resistance the taller curve.', 'Start a derivation from the supply, v = V₀ sin ωt, and show the integration step.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Find X_L and X_C first, then Z and φ: most LCR questions need nothing more.', 'At resonance Z = R and the power factor is 1: check for it before doing any algebra.', 'Power: use I_rms² R, or V_rms I_rms cos φ with cos φ = R/Z.', 'In a transformer, power in equals power out (ideal): current goes inversely with voltage.', 'Check units: ω = 2πf, and do not mix peak and rms.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: rms values, R, L and C on AC, the series LCR circuit and resonance. Waveform, phasor, LCR and resonance labs. Ten numericals on X_L, X_C, Z and f₀.'], ['Days 4 to 7', 'Topics 5 to 7: power factor, the generator and the transformer. Power and generator or transformer labs. Write the phasor derivation and the transformer answer from memory, then do the past-paper questions. Topic 8 is enrichment: read it last.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? ocTex(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab; if (tab !== 'sims') stopAnim();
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
    if (d.sim) { state.sim = d.sim; stopAnim(); show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (['gmode'].indexOf(d.pill) > -1) return rerender();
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
