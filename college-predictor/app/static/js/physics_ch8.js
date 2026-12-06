/* Physics Studio · Chapter 8 · Electromagnetic Waves (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: c = 3 × 10⁸ m/s, ε₀ = 8.854 × 10⁻¹² C²/(N m²), μ₀ = 4π × 10⁻⁷ T m/A, h = 6.626 × 10⁻³⁴ J s, e = 1.602 × 10⁻¹⁹ C. Apostrophes use ’.
   CBSE 2025-26 syllabus: basic idea of displacement current, EM waves, their characteristics, transverse nature (qualitative idea only), the spectrum and elementary facts about uses.
   Anything beyond that wording is labelled enrichment. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tx = function (s) { return esc(s).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };   /* plain text with _x converted to a real subscript */
  var C = 3e8, EPS0 = 8.854e-12, MU0 = 4 * Math.PI * 1e-7, PLANCK = 6.626e-34, QE = 1.602e-19;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  function len(l) { /* wavelength with a sensible unit */
    if (l >= 0.1) return sci(l, 3) + ' m'; if (l >= 1e-3) return sci(l / 1e-3, 3) + ' mm'; if (l >= 1e-6) return sci(l / 1e-6, 3) + ' μm';
    if (l >= 1e-9) return sci(l / 1e-9, 3) + ' nm'; if (l >= 1e-12) return sci(l / 1e-12, 3) + ' pm'; return sci(l / 1e-15, 3) + ' fm';
  }
  function eV(e) { return e >= 1e6 ? sci(e / 1e6, 3) + ' MeV' : e >= 1e3 ? sci(e / 1e3, 3) + ' keV' : e >= 1 ? sci(e, 3) + ' eV' : e >= 1e-3 ? sci(e / 1e-3, 3) + ' meV' : sci(e / 1e-6, 3) + ' μeV'; }

  /* ------------------------------------------------------------------ the seven bands (conventional, approximate, overlapping; long to short wavelength) */
  var BANDS = [
    { id: 'radio', name: 'Radio waves', short: 'Radio', hi: 3, lo: -1, col: '#8d99ae', src: 'electrons oscillating rapidly in aerials and oscillator circuits', det: 'aerials and tuned circuits', use: 'radio and TV broadcasting, mobile communication' },
    { id: 'micro', name: 'Microwaves', short: 'Micro', hi: -1, lo: -3, col: '#43aa8b', src: 'special valves such as the klystron and magnetron', det: 'microwave receivers and diodes', use: 'radar, microwave ovens, satellite and long-distance links' },
    { id: 'ir', name: 'Infrared', short: 'IR', hi: -3, lo: Math.log10(7e-7), col: '#e5484d', src: 'vibrating atoms and molecules, and hot bodies', det: 'thermal detectors (for example a thermopile) and infrared film or sensors', use: 'heating, TV remote controls, night vision, studying the greenhouse effect' },
    { id: 'vis', name: 'Visible light', short: 'Vis', hi: Math.log10(7e-7), lo: Math.log10(4e-7), col: '#f9c74f', src: 'electrons in atoms moving to lower energy levels, and hot bodies such as the Sun', det: 'the human eye, photographic film, photocells', use: 'seeing, photography, optical communication' },
    { id: 'uv', name: 'Ultraviolet', short: 'UV', hi: Math.log10(4e-7), lo: -9, col: '#7b2cbf', src: 'the Sun, special lamps and very hot bodies', det: 'photocells and fluorescent materials', use: 'killing germs in water purifiers, LASIK eye surgery, checking security marks' },
    { id: 'xr', name: 'X-rays', short: 'X-ray', hi: -9, lo: -12, col: '#2a6be0', src: 'fast electrons striking a metal target in an X-ray tube', det: 'photographic plates and ionisation or scintillation detectors', use: 'imaging bones and teeth, studying crystal structure, baggage scanners' },
    { id: 'gm', name: 'Gamma rays', short: 'γ', hi: -12, lo: -13.5, col: '#14213d', src: 'radioactive nuclei and nuclear transitions', det: 'Geiger counters and scintillation detectors', use: 'cancer radiotherapy, sterilising equipment' }
  ];
  function bandOf(lx) { for (var i = 0; i < BANDS.length; i++) if (lx <= BANDS[i].hi + 1e-9 && lx > BANDS[i].lo + 1e-9) return i; return lx > 3 ? 0 : 6; }
  BANDS.forEach(function (b) { b.mid = Math.round(((Math.min(b.hi, 3) + Math.max(b.lo, -13)) / 2) * 10) / 10; });
  BANDS[6].mid = -13;
  function hueOf(nm) { return Math.max(0, Math.min(270, 270 * (700 - nm) / 300)); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'disp', icon: '🔌', name: 'Displacement current (the capacitor calculation is standard NCERT)',
      idea: 'In a charging capacitor, charge flows in the wires but no charge crosses the gap between the plates. Maxwell said that a changing electric field in the gap acts like a current there. This displacement current makes the total current continuous, so Ampère’s circuital law works for any surface drawn across the circuit.',
      f: [['I_d = ε₀ dΦ_E / dt', 'displacement current: ε₀ times the rate of change of electric flux'], ['Φ_E = E A', 'flux of a uniform field through plates of area A; between the plates E = V / d'], ['I_d = I_c', 'for a charging capacitor the displacement current in the gap equals the conduction current in the wires'], ['I_d = C dV / dt', 'the same value from the capacitance; C = ε₀ A / d'], ['∮ B · dl = μ₀ (I_c + I_d)', 'Ampère–Maxwell law (enrichment, beyond CBSE 2025-26)']],
      rules: [['Displacement current exists wherever the electric flux is changing', 'It is not a flow of charge. Between plates with a steady voltage E is constant, so I_d = 0.'],
        ['In a charging capacitor the displacement current in the gap equals the conduction current in the wires', 'This is for the ideal parallel-plate capacitor with a uniform field and no fringing.'],
        ['The displacement current points along the change of E', 'When the capacitor discharges E falls, so I_d reverses and again matches the current in the wires.'],
        ['A displacement current produces a magnetic field, just as a conduction current does', 'It is not made of moving charges, so the two are different things with the same magnetic effect.']],
      hooks: [['“Wires carry the flow, the gap carries the change”', 'I_c in the wires, I_d from the changing E in the gap.'], ['“Maxwell’s patch for Ampère”', 'Adding I_d keeps the current continuous through a capacitor.']],
      mist: ['Saying that no current exists in the gap because no charge crosses it.', 'Using I_d = ε₀ A dV/dt and forgetting the plate separation d: it is ε₀ A / d times dV/dt.', 'Forgetting that I_d is zero when the voltage is steady.'],
      board: 'Basic idea of displacement current and why Maxwell introduced it. The numerical I_d = (ε₀ A / d) dV/dt was asked in 2024-25 Q5.', jee: 'Displacement current from a given rate of change of voltage or field, and its equality with the conduction current. JEE 2026 had a question of this kind.', sim: 'displacement' },
    { id: 'maxwell', icon: '📜', name: 'Maxwell’s equations and the prediction of waves (the full equations are enrichment, beyond CBSE 2025-26)',
      idea: 'Four laws describe all of electricity and magnetism. Maxwell added the displacement current to one of them. The result: changing electric and magnetic fields can sustain each other as a wave, and its speed 1/√(μ₀ε₀) equals the measured speed of light. So light is an electromagnetic wave.',
      f: [['∮ E · dA = Q / ε₀', 'Gauss’s law for electricity'], ['∮ B · dA = 0', 'Gauss’s law for magnetism: no isolated poles'], ['∮ E · dl = − dΦ_B / dt', 'Faraday’s law: a changing B makes an E'], ['∮ B · dl = μ₀ (I_c + I_d)', 'Ampère–Maxwell law: a current or a changing E makes a B'], ['c = 1 / √(μ₀ ε₀)', 'speed of EM waves in vacuum, about 3 × 10⁸ m/s']],
      rules: [['A changing B produces an E, and a changing E produces a B', 'Both need a change with time. Steady fields do not make waves.'],
        ['An accelerated charge radiates EM waves; a charge at rest or in uniform motion does not', 'A charge in uniform circular motion is accelerated, so it does radiate.'],
        ['In vacuum the speed is c = 1/√(μ₀ε₀), about 3 × 10⁸ m/s', 'In a material the speed is 1/√(με), which is smaller.']],
      hooks: [['“Change in E makes B, change in B makes E: the wave carries itself”', 'This self-sustaining pair is the EM wave.'], ['“Speed from the two constants of free space”', 'c = 1/√(μ₀ε₀).']],
      mist: ['Writing μ₀ε₀ the wrong way up inside the formula for c.', 'Saying a steady current produces a wave.'],
      board: 'Only the idea: changing fields give EM waves and light is one of them. Writing the four equations is not part of the CBSE 2025-26 syllabus text.', jee: 'Dimension and value of 1/√(μ₀ε₀), and which equation says what.', sim: 'medium' },
    { id: 'nature', icon: '〰️', name: 'Electromagnetic waves: characteristics and transverse nature',
      idea: 'An EM wave is a travelling pattern of electric and magnetic fields. The two fields point at right angles to each other and to the direction of travel, so the wave is transverse. They rise and fall together, in phase. The wave needs no medium and travels at c = 3 × 10⁸ m/s in vacuum.',
      f: [['c = f λ', 'speed = frequency × wavelength'], ['Direction of c: along E × B', 'E, B and the direction of travel are mutually perpendicular'], ['E₀ = c B₀', 'amplitudes in vacuum (enrichment, beyond CBSE 2025-26)'], ['E_y = E₀ sin(kx − ωt)', 'electric field of a wave moving along +x (enrichment, beyond CBSE 2025-26)'], ['B_z = B₀ sin(kx − ωt)', 'magnetic field, same phase; E_y × B_z points along +x (enrichment)']],
      rules: [['E, B and the direction of travel are mutually perpendicular, and c is along E × B', 'Read which axis the figure gives for E and for B before you answer (2023-24 Q10).'],
        ['E and B reach their maximum and minimum at the same time: they are in phase', 'This is for a plane wave in vacuum. In a conductor the fields are not in phase.'],
        ['EM waves need no medium and travel at c in vacuum', 'In a material the speed falls to c/n and the frequency does not change.'],
        ['The energy of an EM wave is shared equally between the electric and magnetic fields', 'This is for a plane wave in vacuum (2022-23 Q8).'],
        ['EM waves are not deflected by electric or magnetic fields', 'They carry no charge. They can still push charges that absorb them.'],
        ['Accelerated or oscillating charges produce EM waves', 'A charge at rest, or moving steadily, does not radiate.']],
      hooks: [['“E cross B shows the way”', 'c points along E × B.'], ['“In step, at right angles, no medium needed”', 'in phase, E ⟂ B ⟂ c, travels through vacuum']],
      mist: ['Drawing E and B parallel, or one at its peak while the other is zero.', 'Saying EM waves are longitudinal, or that they need a medium.', 'Giving the direction of travel along E or along B.'],
      board: 'Which statement about EM waves is false (2022-23 Q8: the false one said E and B are parallel). Direction of travel from an E and B diagram (2023-24 Q10).', jee: 'Direction of E from a given B and c using cross products, and the ratio of electric to magnetic force on a moving charge. Both kinds appear in the JEE 2026 data.', sim: 'wave' },
    { id: 'energy', icon: '💡', name: 'Energy, intensity and momentum (enrichment, beyond CBSE 2025-26)',
      idea: 'EM waves carry energy and momentum through empty space. The energy per unit volume is shared equally by the electric and magnetic fields. When a wave is absorbed it pushes on the surface with a tiny radiation pressure, which is why a solar sail can work.',
      f: [['u_E = ½ ε₀ E²', 'electric energy density'], ['u_B = B² / (2μ₀)', 'magnetic energy density'], ['u_E = u_B', 'equal at every point of a plane wave in vacuum'], ['I = ½ ε₀ c E₀²', 'average intensity (power per unit area) of a plane wave'], ['p = U / c', 'momentum carried by energy U'], ['P_rad = I / c', 'pressure on a perfect absorber at normal incidence; 2I/c for a perfect reflector']],
      rules: [['Average intensity is proportional to the square of the amplitude, I ∝ E₀²', 'Doubling E₀ makes the intensity four times.'],
        ['The average energy density u = I / c', 'This is the energy in each cubic metre of the beam.'],
        ['Radiation pressure is I/c on a perfect absorber and 2I/c on a perfect reflector at normal incidence', 'Real surfaces lie between the two.']],
      hooks: [['“Half and half”', 'Half the energy is electric and half is magnetic.'], ['“Light pushes: pressure is intensity over c”', 'P = I/c for an absorber.']],
      mist: ['Using E₀ instead of E₀² in the intensity.', 'Forgetting that the same wave has B₀ = E₀/c, so B₀ is tiny in tesla.'],
      board: 'Not part of the CBSE 2025-26 syllabus text. Keep only the idea that EM waves carry energy and momentum.', jee: 'Practice material: intensity from E₀ or B₀, radiation pressure and momentum transfer.', sim: 'wave' },
    { id: 'spectrum', icon: '🌈', name: 'The electromagnetic spectrum: order, ranges and photon energy',
      idea: 'All EM waves are the same kind of wave. Only the frequency and wavelength differ. From the longest wavelength to the shortest the order is radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. Shorter wavelength means higher frequency and higher photon energy. The band edges are conventional and overlap.',
      f: [['c = f λ', 'the same relation for every band in vacuum'], ['E = h f', 'photon energy (enrichment; photons are met again in Chapter 11)'], ['E (eV) = 1240 / λ (nm)', '(enrichment) a quick form of E = hc/λ; use it only for λ in nanometres'], ['Order of wavelength: radio > microwave > infrared > visible > ultraviolet > X-rays > gamma rays', 'frequency and photon energy rise in the opposite order']],
      rules: [['Longer wavelength means lower frequency and lower photon energy', 'This is in vacuum. In a material the frequency stays fixed and the wavelength shrinks.'],
        ['Use the order radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays when asked to arrange the bands', 'The edges are conventional and differ between books, so learn the order, not edge values, unless the question gives numbers.'],
        ['Every band travels at c in vacuum', 'In a material the speed depends on frequency (dispersion), which is how a prism splits white light.'],
        ['Visible light is a very narrow band, about 400 nm to 700 nm', 'Books quote slightly different limits and eyes differ a little.'],
        ['X-ray and gamma-ray ranges overlap', 'By one common convention the difference is origin: X-rays from electrons, gamma rays from nuclei.']],
      hooks: [['“Radio, Micro, Infra, Visible, Ultra, X, Gamma: long to short”', 'Wavelength falls and frequency and energy rise along the list.'], ['“Short wave, strong photon”', 'E = hf, so shorter λ means more energy per photon.']],
      mist: ['Putting infrared on the short-wavelength side of visible light.', 'Saying X-rays have a longer wavelength than ultraviolet.', 'Thinking different bands travel at different speeds in vacuum.'],
      board: 'Arrange wavelengths of three bands and name them from their uses (2022-23 Q19). Name the band from a property or use (2023-24 Q27).', jee: 'Frequency from wavelength with c = fλ, and photon energy in eV from E = 1240/λ (nm).', sim: 'spectrum', sim2: 'order' },
    { id: 'uses', icon: '📡', name: 'Sources, detectors and uses of each band (elementary facts)',
      idea: 'Each band is made in a different way and does a different job. For the board, know one method of production and two or three uses for each band.',
      f: [['E = h f', 'photon energy: decides which atomic or molecular process can absorb the wave'], ['λ = c / f', 'wavelength from frequency, for example a 100 MHz radio station']],
      rules: [['Radio waves: produced by electrons oscillating rapidly in aerials and circuits; used in radio and TV broadcasting and mobile communication', 'Mobile phone signals sit near the radio and microwave boundary, so books label them differently.'],
        ['Microwaves: produced by special valves such as the klystron and magnetron; used in radar, microwave ovens and satellite links', 'An oven works because the frequency is one that the water in food absorbs well.'],
        ['Infrared: produced by vibrating atoms and molecules and by hot bodies; used for heating, remote controls and night vision', 'It is called the heat radiation, but any wave heats what absorbs it.'],
        ['Visible light: produced when electrons in atoms drop to lower energy levels; the only band the eye detects', 'It is a very small slice of the spectrum.'],
        ['Ultraviolet: produced by the Sun, special lamps and very hot bodies; used to kill germs in water purifiers and in LASIK surgery; absorbed by the ozone layer', 'Too much ultraviolet harms skin and eyes.'],
        ['X-rays: produced when fast electrons hit a metal target; used to image bones and to study crystal structure', 'High doses damage tissue, so exposure is kept small.'],
        ['Gamma rays: emitted by radioactive nuclei; used in radiotherapy and to sterilise equipment', 'X-ray and gamma-ray ranges overlap, so origin is the usual way to tell them apart.']],
      hooks: [['“Aerial, valve, vibration, jump, sun-lamp, target, nucleus”', 'Production of radio, microwave, infrared, visible, ultraviolet, X-ray, gamma, in order.'], ['“Ozone takes UV, crystals show X-rays, heat is IR”', 'The three parts of 2023-24 Q27.']],
      mist: ['Giving the same production method for every band.', 'Mixing ultraviolet (germs, ozone) with X-rays (bones, crystals).', 'Naming infrared as the band that cooks food in a microwave oven.'],
      board: 'Name the band from a use or production and state one method of production (2022-23 Q19, 2023-24 Q27 and 2024-25 Q7).', jee: 'Mostly conceptual. Numerical questions use c = fλ and E = hf.', sim: 'sources' },
    { id: 'medium', icon: '🔍', name: 'Speed and wavelength in a medium (enrichment, beyond CBSE 2025-26)',
      idea: 'When a wave enters glass or water its frequency stays the same, its speed falls to v = c/n and its wavelength shrinks to λ₀/n. Maxwell’s theory gives v = 1/√(με), so the refractive index is n = c/v = √(μ_r ε_r).',
      f: [['v = 1 / √(μ ε)', 'speed of EM waves in a medium of permeability μ and permittivity ε'], ['n = c / v', 'refractive index'], ['n = √(μ_r ε_r)', 'from the relative values at the wave’s frequency'], ['λ = λ₀ / n', 'wavelength in the medium; λ₀ is the vacuum wavelength']],
      rules: [['The frequency is fixed by the source and does not change at a boundary', 'The speed and the wavelength both change.'],
        ['In a transparent material v = c/n is smaller than c', 'For ordinary transparent materials n is greater than 1.'],
        ['Use ε_r and μ_r at the wave’s own frequency', 'The static ε_r of water is about 80, but at visible frequencies water has n of about 1.33.']],
      hooks: [['“Frequency is the passport: it never changes at the border”', 'Only v and λ change in a new medium.'], ['“Slower in glass, shorter in glass”', 'v = c/n and λ = λ₀/n.']],
      mist: ['Saying the frequency of light changes in glass.', 'Using the static dielectric constant to find n for light.'],
      board: 'Not in the Chapter 8 wording of the CBSE 2025-26 syllabus. The idea v = c/n belongs to Chapter 9.', jee: 'Speed, wavelength and frequency of light in a medium of given n.', sim: 'medium' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'displacement', icon: '🔌', title: 'Displacement current in a capacitor', desc: 'A charging parallel-plate capacitor: the conduction current in the wires and the displacement current in the gap are equal.' },
    { id: 'wave', icon: '〰️', title: 'The travelling EM wave', desc: 'E, B and the direction of travel in an animated wave. Change the frequency and amplitude and check c = fλ.' },
    { id: 'spectrum', icon: '🌈', title: 'Spectrum explorer', desc: 'Slide along the wavelength axis to read the band, frequency and photon energy. Click a band for its source and uses.' },
    { id: 'sources', icon: '📡', title: 'Sources, detectors and uses matcher', desc: 'Read a clue and pick the band it describes. Each answer shows the source, detector and uses.' },
    { id: 'medium', icon: '🔍', title: 'Speed in a medium (enrichment)', desc: 'c = 1/√(μ₀ε₀), then watch the speed and wavelength change in glass or water while the frequency stays fixed.' },
    { id: 'order', icon: '↕️', title: 'Order and compare', desc: 'Click the bands in order of wavelength, frequency or photon energy, like the 2022-23 Q19 question.' }
  ];
  var S = { da: 10, dd: 0.1, dr: 100, dmode: 'charging', wx: 8, we: 100, wrun: 1, sx: -6.3, qi: 0, qa: -1, qs: 0, qt: 0, mmed: 1.5, mw: 600, oi: 0, oseq: [], ook: null };
  var state = { tab: 'start', topic: 'disp', sim: 'displacement' }, raf = 0, phase = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · displacement current */
  SIM.displacement = {
    html: function () { return '<div class="oc-ctl"><label>Capacitor</label>' + pills('dmode', [['charging', 'Charging (voltage rising)'], ['steady', 'Steady voltage']], S.dmode, 'or') + '</div>' + slider('da', 'plate area A (cm²)', 1, 100, 1) + slider('dd', 'plate separation d (mm)', 0.1, 5, 0.1) + slider('dr', 'rate of rise of voltage dV/dt (× 10⁶ V/s)', 1, 200, 1) + canvas('cv-dp', 240) + '<div class="oc-out" id="o-dp"></div>'; },
    update: function () {
      var o = $('#o-dp'), X = ctx2d('cv-dp'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, A = S.da * 1e-4, d = S.dd * 1e-3, rate = S.dmode === 'charging' ? S.dr * 1e6 : 0;
      var Cap = EPS0 * A / d, dEdt = rate / d, dPhi = A * dEdt, Id = EPS0 * dPhi, Ic = Cap * rate, on = rate > 0, cy = H * 0.45, xl = W * 0.4, xr = W * 0.6, i;
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(16, cy); g.lineTo(xl, cy); g.moveTo(xr, cy); g.lineTo(W - 16, cy); g.stroke();
      g.lineWidth = 6; g.beginPath(); g.moveTo(xl, cy - 52); g.lineTo(xl, cy + 52); g.moveTo(xr, cy - 52); g.lineTo(xr, cy + 52); g.stroke();
      g.font = 'bold 16px sans-serif'; g.textAlign = 'center'; for (i = -2; i <= 2; i++) { if (i === 0) continue; g.fillStyle = '#e5484d'; g.fillText('+', xl - 12, cy + i * 18 + 5); g.fillStyle = '#2a6be0'; g.fillText('−', xr + 12, cy + i * 18 + 5); }
      for (i = -2; i <= 2; i++) arrow(g, xl + 6, cy + i * 18 + 0, xr - 6, cy + i * 18, on ? '#2a6be0' : '#b8c0d4', on ? 2.5 : 1.5);
      g.font = '12px sans-serif'; g.fillStyle = '#2a6be0'; g.fillText(on ? 'E points from + to −, and is growing' : 'E is steady: not changing', (xl + xr) / 2, cy + 74);
      g.fillStyle = '#1a8f5a'; g.textAlign = 'left'; if (on) { arrow(g, 24, cy - 14, xl - 24, cy - 14, '#1a8f5a', 3); arrow(g, xr + 24, cy - 14, W - 24, cy - 14, '#1a8f5a', 3); g.fillText('current in wire', 28, cy - 22); g.fillText('current in wire', xr + 28, cy - 22); g.textAlign = 'center'; g.fillStyle = '#c2410c'; g.fillText('displacement current in the gap, same direction', (xl + xr) / 2, cy - 66); arrow(g, xl + 20, cy - 56, xr - 20, cy - 56, '#c2410c', 3); } else { g.fillText('no current in the wires', 24, cy - 14); g.textAlign = 'center'; g.fillStyle = '#5b6785'; g.fillText('displacement current is 0 as well', (xl + xr) / 2, cy - 62); }
      var bw = W * 0.5, mx = Math.max(Ic, 1e-30); g.textAlign = 'left'; g.fillStyle = '#5b6785'; g.fillText('conduction current in the wires', 20, H - 46); g.fillStyle = '#1a8f5a'; g.fillRect(20, H - 40, on ? bw : 0, 10); g.fillStyle = '#5b6785'; g.fillText('displacement current in the gap', 20, H - 20); g.fillStyle = '#c2410c'; g.fillRect(20, H - 14, on ? bw * Id / mx : 0, 10);
      o.innerHTML = '<div class="oc-eq">C = ε₀A/d = <b>' + sci(Cap * 1e12, 3) + ' pF</b> · dE/dt = (dV/dt)/d = ' + sci(dEdt) + ' V/(m s) · dΦ<sub>E</sub>/dt = A dE/dt = ' + sci(dPhi) + ' V m/s</div>' +
        '<div class="oc-eq" style="margin-top:6px">Displacement current I<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt = <b>' + sci(Id) + ' A</b> · conduction current I<sub>c</sub> = C dV/dt = <b>' + sci(Ic) + ' A</b> · ' + (on ? 'equal' : 'both zero') + '.</div>' +
        '<p class="oc-why">' + (on ? 'Charge flows in the wires and piles up on the plates, but none crosses the gap. The changing field E in the gap carries on the current in the circuit, so the total current is continuous. With A = 10 cm², d = 0.1 mm and dV/dt = 100 × 10⁶ V/s, I<sub>d</sub> comes to about 8.85 × 10⁻³ A, the answer to 2024-25 Q5 (these inputs are an illustration chosen to give that answer).' : 'The voltage is steady, so the charge on the plates and the field E do not change: there is no current in the wires and no displacement current.') + '</p><p class="oc-small">Ideal parallel plates with a uniform field and no fringing. The arrows show conventional current.</p>';
    }
  };

  /* 2 · travelling EM wave */
  function drawWave() {
    var o = $('#o-w'), X = ctx2d('cv-w'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, f = Math.pow(10, S.wx), lam = C / f, E0 = S.we, B0 = E0 / C, x0 = 56, L = (W - 70) / 2.5, y0 = H * 0.55, Ae = 22 + 40 * E0 / 500, Ab = Ae, kx = 0.55, i, s, x;
    g.strokeStyle = '#8a93ad'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0 - 20, y0); g.lineTo(W - 14, y0); g.stroke();
    function sv(xx) { return Math.sin(2 * Math.PI * (xx - x0) / L - phase); }
    g.lineWidth = 2.5; g.strokeStyle = '#2a6be0'; g.beginPath(); for (x = x0; x <= W - 20; x += 2) { s = sv(x); if (x === x0) g.moveTo(x, y0 - Ae * s); else g.lineTo(x, y0 - Ae * s); } g.stroke();
    g.strokeStyle = '#e5484d'; g.beginPath(); for (x = x0; x <= W - 20; x += 2) { s = sv(x); if (x === x0) g.moveTo(x - kx * Ab * s, y0 + kx * Ab * s); else g.lineTo(x - kx * Ab * s, y0 + kx * Ab * s); } g.stroke();
    for (i = 0; i <= 20; i++) { x = x0 + i * L / 8; if (x > W - 22) break; s = sv(x); if (Math.abs(s) > 0.06) { arrow(g, x, y0, x, y0 - Ae * s, 'rgba(42,107,224,.85)', 1.6); arrow(g, x, y0, x - kx * Ab * s, y0 + kx * Ab * s, 'rgba(229,72,77,.85)', 1.6); } }
    arrow(g, 14, 22, 62, 22, '#14213d', 3); g.fillStyle = '#14213d'; g.font = 'bold 12px sans-serif'; g.textAlign = 'left'; g.fillText('c (along E × B)', 68, 26);
    var tx0 = 22, ty0 = H - 18; arrow(g, tx0, ty0, tx0 + 34, ty0, '#14213d', 1.5); arrow(g, tx0, ty0, tx0, ty0 - 34, '#2a6be0', 1.5); arrow(g, tx0, ty0, tx0 - 14, ty0 + 14, '#e5484d', 1.5);
    g.font = '11px sans-serif'; g.fillStyle = '#14213d'; g.fillText('x: travel', tx0 + 38, ty0 + 4); g.fillStyle = '#2a6be0'; g.fillText('y: E (blue)', tx0 + 4, ty0 - 38); g.fillStyle = '#e5484d'; g.fillText('z: B (red, toward you)', tx0 + 18, ty0 + 14);
    g.fillStyle = '#5b6785'; g.textAlign = 'right'; g.fillText('2.5 wavelengths drawn; E and B on different scales', W - 14, H - 8);
    var bi = bandOf(Math.log10(lam)), I = 0.5 * EPS0 * C * E0 * E0;
    o.innerHTML = '<div class="oc-eq">f = ' + sci(f) + ' Hz · λ = c/f = <b>' + len(lam) + '</b> (' + sci(lam) + ' m) · check: fλ = ' + sci(f * lam) + ' m/s = c · period T = 1/f = ' + sci(1 / f) + ' s · band: <b>' + BANDS[bi].name + '</b></div>' +
      '<div class="oc-eq" style="margin-top:6px">E₀ = ' + sci(E0) + ' V/m → B₀ = E₀/c = <b>' + sci(B0) + ' T</b> (' + sci(B0 / 1e-9, 3) + ' nT) · E₀/B₀ = ' + sci(E0 / B0) + ' m/s</div>' +
      '<div class="oc-eq" style="margin-top:6px">Enrichment (beyond CBSE 2025-26): average intensity I = ½ε₀cE₀² = ' + sci(I) + ' W/m² · energy density u = I/c = ' + sci(I / C) + ' J/m³ · radiation pressure on an absorber I/c = ' + sci(I / C) + ' Pa</div>' +
      '<p class="oc-why">E (blue, along y) and B (red, along z, toward you) are in step and at right angles. The wave moves along +x, the direction of E × B: y × z = x. The wavelength drawn is the same for every setting, so read the real λ from the numbers.</p>';
  }
  SIM.wave = {
    html: function () { return '<div class="oc-ctl"><label>Animation</label>' + pills('wrun', [[1, 'Moving'], [0, 'Frozen']], S.wrun, 'or') + '</div>' + slider('wx', 'log₁₀ of the frequency f (Hz)', 6, 18, 0.5) + slider('we', 'electric amplitude E₀ (V/m)', 1, 500, 1) + canvas('cv-w', 270) + '<div class="oc-out" id="o-w"></div>'; },
    update: function () { drawWave(); if (!raf) loop(); }
  };

  /* 3 · spectrum explorer */
  SIM.spectrum = {
    html: function () { return '<div class="oc-ctl"><label>Jump to a band</label>' + pills('sband', BANDS.map(function (b, i) { return [i, b.short]; }), bandOf(S.sx), 'or') + '</div>' + slider('sx', 'log₁₀ of the wavelength λ (m)', -13, 3, 0.1) + canvas('cv-s', 250) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var o = $('#o-s'), X = ctx2d('cv-s'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, xL = 24, xR = W - 24, y1 = 66, hh = 34, i, lx = S.sx, lam = Math.pow(10, lx), f = C / lam, E = PLANCK * f / QE, bi = bandOf(lx), B = BANDS[bi];
      function px(l) { return xL + (3 - l) / 16.5 * (xR - xL); }
      BANDS.forEach(function (b, k) { var a = px(Math.min(b.hi, 3)), z = px(Math.max(b.lo, -13.5)); g.fillStyle = b.col; g.globalAlpha = k === bi ? 1 : 0.55; g.fillRect(a, y1, z - a, hh); g.globalAlpha = 1; if (k === bi) { g.strokeStyle = '#14213d'; g.lineWidth = 2; g.strokeRect(a, y1, z - a, hh); } });
      g.font = '11px sans-serif'; g.textAlign = 'center'; BANDS.forEach(function (b, k) { var a = px(Math.min(b.hi, 3)), z = px(Math.max(b.lo, -13.5)), cx = (a + z) / 2; if (b.id === 'vis') { g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, y1); g.lineTo(cx, y1 - 22); g.stroke(); g.fillStyle = '#14213d'; g.fillText(b.short, cx, y1 - 26); } else { g.fillStyle = (b.id === 'gm' || b.id === 'uv' || b.id === 'xr') ? '#fff' : '#14213d'; g.fillText(b.short, cx, y1 + hh / 2 + 4); } });
      g.fillStyle = '#14213d'; g.font = '10px sans-serif'; g.fillText('upper row: wavelength λ in m · lower row: frequency f in Hz', W / 2, y1 + hh + 62);
      for (i = 3; i >= -13; i--) { var tx = px(i); g.strokeStyle = '#14213d'; g.lineWidth = 1; g.beginPath(); g.moveTo(tx, y1 + hh); g.lineTo(tx, y1 + hh + (i % 2 === 0 ? 7 : 4)); g.stroke(); if (i % (W < 500 ? 4 : 2) === 0 && i > -13) { g.fillStyle = '#5b6785'; g.fillText('10' + String(i).split('').map(function (c) { return SUP[c]; }).join(''), tx, y1 + hh + 19); g.fillText('3×10' + String(8 - i).split('').map(function (c) { return SUP[c]; }).join(''), tx, y1 + hh + 40); } }
      var mx = px(lx); g.fillStyle = '#c2410c'; g.beginPath(); g.moveTo(mx, y1 + hh + 2); g.lineTo(mx - 6, y1 + hh + 13); g.lineTo(mx + 6, y1 + hh + 13); g.closePath(); g.fill(); g.strokeStyle = '#c2410c'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx, y1 - 4); g.lineTo(mx, y1 + hh + 2); g.stroke();
      var vy = y1 + hh + 92, vx0 = xL + 30, vw = xR - xL - 60; g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('visible light, magnified (400 to 700 nm, approximate colours)', vx0, vy - 5);
      for (i = 0; i < vw; i += 2) { g.fillStyle = 'hsl(' + hueOf(400 + 300 * i / vw) + ',90%,55%)'; g.fillRect(vx0 + i, vy, 2, 16); }
      var nm = lam * 1e9; if (nm >= 400 && nm <= 700) { var vm = vx0 + (nm - 400) / 300 * vw; g.fillStyle = '#14213d'; g.beginPath(); g.moveTo(vm, vy + 16); g.lineTo(vm - 5, vy + 25); g.lineTo(vm + 5, vy + 25); g.closePath(); g.fill(); }
      var near = BANDS.some(function (b) { return b.hi < 3 && Math.abs(lx - b.hi) < 0.05; });
      o.innerHTML = '<div class="oc-eq">λ = ' + len(lam) + ' · f = c/λ = <b>' + sci(f) + ' Hz</b> · photon energy E = hf = <b>' + eV(E) + '</b> · band: <b>' + B.name + '</b></div>' +
        '<div class="oc-good"><b>' + B.name + '</b> (conventional range ' + (bi === 0 ? 'λ longer than about 0.1 m' : bi === 6 ? 'λ shorter than about 10⁻¹² m' : 'about ' + len(Math.pow(10, B.lo)) + ' to ' + len(Math.pow(10, B.hi))) + '). Produced by ' + esc(B.src) + '. Detected by ' + esc(B.det) + '. Used for ' + esc(B.use) + '.</div>' +
        (near ? '<p class="oc-small">You are close to a band edge. The edges are conventional and books differ, so a wave here may be given either name.</p>' : '') +
        '<p class="oc-small">Moving right: λ falls, f rises, and the photon energy rises. Click anywhere on the bar to jump there. Band limits are approximate and overlap; this uses c = 3 × 10⁸ m/s.</p>';
    }
  };

  /* 4 · sources and detectors matcher */
  var CLUES = [
    ['Produced by electrons oscillating rapidly in an aerial', 0], ['Made by a klystron valve or a magnetron', 1], ['Used in radar for aircraft navigation', 1], ['Produced by vibrating atoms and molecules; called heat radiation', 2],
    ['Used in the remote control of a TV', 2], ['The only band that the human eye detects', 3], ['Absorbed by the ozone layer in the atmosphere', 4], ['Used in water purifiers to kill germs', 4],
    ['Produced when fast electrons strike a metal target in an X-ray tube', 5], ['Used to study the structure of crystals', 5], ['Emitted by radioactive nuclei; used in radiotherapy', 6], ['The band with the longest wavelength', 0], ['The band with the highest frequency in the spectrum', 6], ['Used to cook food in an oven by being absorbed by water', 1]
  ];
  function drawBands(g, W, hl, labels) { /* seven equal boxes in spectrum order */
    var bw = (W - 28) / 7, i; g.font = '12px sans-serif'; g.textAlign = 'center';
    BANDS.forEach(function (b, k) { var x = 14 + k * bw; g.globalAlpha = hl[k] === undefined ? 0.55 : 1; g.fillStyle = b.col; g.fillRect(x + 2, 40, bw - 4, 56); g.globalAlpha = 1; if (hl[k] === 'ok') { g.strokeStyle = '#1a8f5a'; g.lineWidth = 4; g.strokeRect(x + 2, 40, bw - 4, 56); } else if (hl[k] === 'bad') { g.strokeStyle = '#e5484d'; g.lineWidth = 4; g.strokeRect(x + 2, 40, bw - 4, 56); } g.fillStyle = (b.id === 'vis' || b.id === 'micro') ? '#14213d' : '#fff'; g.fillText(b.short, x + bw / 2, 72); if (labels && labels[k]) { g.fillStyle = '#c2410c'; g.font = 'bold 15px sans-serif'; g.fillText(labels[k], x + bw / 2, 116); g.font = '12px sans-serif'; } });
    g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('longer wavelength, lower frequency', 14, 24); g.textAlign = 'right'; g.fillText('shorter wavelength, higher frequency and energy', W - 14, 24);
    arrow(g, 14, 32, W - 14, 32, '#8a93ad', 1.5);
  }
  SIM.sources = {
    html: function () { var q = CLUES[S.qi % CLUES.length]; return '<div class="oc-card" style="margin:0 0 10px"><span class="oc-chip or">Clue ' + (S.qi % CLUES.length + 1) + ' of ' + CLUES.length + '</span><p style="margin:8px 0 0;font-weight:600;color:var(--navy)">' + esc(q[0]) + '</p></div><div class="oc-ctl"><label>Which band?</label>' + pills('qa', BANDS.map(function (b, i) { return [i, b.short]; }), S.qa, 'or') + '<button type="button" class="oc-pill" data-pill="qnext" data-v="1">Next clue →</button></div>' + canvas('cv-q', 150) + '<div class="oc-out" id="o-q"></div>'; },
    update: function () {
      var o = $('#o-q'), X = ctx2d('cv-q'); if (!o || !X) return; var q = CLUES[S.qi % CLUES.length], hl = {};
      if (S.qa >= 0) { hl[q[1]] = 'ok'; if (S.qa !== q[1]) hl[S.qa] = 'bad'; }
      drawBands(X.g, X.w, hl, null);
      var msg = 'Pick the band that matches the clue. Score so far: ' + S.qs + ' of ' + S.qt + '.';
      if (S.qa >= 0) { var b = BANDS[q[1]]; msg = (S.qa === q[1] ? '<div class="oc-good"><b>Correct: ' + b.name + '.</b> ' : '<div class="oc-eq" style="color:#b42318"><b>Not quite. The answer is ' + b.name + '.</b> ') + 'Source: ' + esc(b.src) + '. Detector: ' + esc(b.det) + '. Uses: ' + esc(b.use) + '.</div><p class="oc-small">Score so far: ' + S.qs + ' of ' + S.qt + '.</p>'; }
      o.innerHTML = msg + '<p class="oc-small">Methods of production are the usual textbook ones. Clues that name two bands’ uses are avoided on purpose, but real devices can use more than one band.</p>';
    }
  };

  /* 5 · speed in a medium */
  var MEDS = [[1, 'Vacuum or air, n = 1'], [1.33, 'Water, n ≈ 1.33'], [1.5, 'Glass, n ≈ 1.5'], [2.42, 'Diamond, n ≈ 2.42']];
  function drawMedium() {
    var o = $('#o-md'), X = ctx2d('cv-md'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, n = S.mmed, l0 = S.mw * 1e-9, f = C / l0, v = C / n, ln = l0 / n, xb = W * 0.4, cy = H * 0.5, A = 46, Lp = 96, x;
    g.fillStyle = 'rgba(42,107,224,.12)'; g.fillRect(xb, 10, W - xb - 10, H - 20); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xb, 10); g.lineTo(xb, H - 10); g.stroke();
    g.strokeStyle = '#b8c0d4'; g.lineWidth = 1; g.beginPath(); g.moveTo(14, cy); g.lineTo(W - 10, cy); g.stroke();
    g.lineWidth = 2.5; g.strokeStyle = '#e5484d'; g.beginPath(); for (x = 14; x <= xb; x += 2) { var yy = cy - A * Math.sin(2 * Math.PI * (x - xb) / Lp - phase); if (x === 14) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke();
    g.strokeStyle = '#2a6be0'; g.beginPath(); for (x = xb; x <= W - 10; x += 1) { var y2 = cy - A * Math.sin(2 * Math.PI * (x - xb) / (Lp / n) - phase); if (x === xb) g.moveTo(x, y2); else g.lineTo(x, y2); } g.stroke();
    g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#e5484d'; g.fillText('vacuum: λ₀', 18, 22); g.fillStyle = '#2a6be0'; g.fillText('medium: λ = λ₀/n (' + (n === 1 ? 'same' : 'shorter') + ')', xb + 8, 22);
    g.fillStyle = '#5b6785'; g.fillText('same frequency on both sides: the waves keep in step at the boundary', 18, H - 12);
    var mu = MU0 * EPS0;
    o.innerHTML = '<div class="oc-eq">In vacuum: v = 1/√(μ₀ε₀) = 1/√(' + sci(MU0) + ' × ' + sci(EPS0) + ') = <b>' + sci(1 / Math.sqrt(mu), 4) + ' m/s</b> ≈ 3 × 10⁸ m/s = c</div>' +
      '<div class="oc-eq" style="margin-top:6px">Vacuum wavelength λ₀ = ' + len(l0) + ' → f = c/λ₀ = <b>' + sci(f) + ' Hz</b> (the same in the medium) · v = c/n = <b>' + sci(v) + ' m/s</b> · λ = λ₀/n = <b>' + len(ln) + '</b> · check: f × λ = ' + sci(f * ln) + ' m/s = v</div>' +
      '<p class="oc-why">Frequency belongs to the source and does not change. Speed and wavelength both shrink by the factor n. In a non-magnetic transparent medium n = √(μ<sub>r</sub>ε<sub>r</sub>) ≈ √ε<sub>r</sub>, using ε<sub>r</sub> at the wave’s own frequency: the static ε<sub>r</sub> of water (about 80) gives the wrong answer for light.</p><p class="oc-small">Enrichment, beyond CBSE 2025-26. The wave on the right is drawn with a fixed amplitude and is not to scale; n values are typical for visible light.</p>';
  }
  SIM.medium = {
    html: function () { return '<div class="oc-ctl"><label>Medium</label>' + pills('mmed', MEDS, S.mmed, 'or') + '</div>' + slider('mw', 'vacuum wavelength λ₀ (nm)', 400, 700, 10) + canvas('cv-md', 220) + '<div class="oc-out" id="o-md"></div>'; },
    update: function () { drawMedium(); if (!raf) loop(); }
  };
  function loop() {
    var ok = state.tab === 'sims' && ((state.sim === 'wave' && $('#cv-w')) || (state.sim === 'medium' && $('#cv-md'))); if (!ok) { raf = 0; return; }
    if (state.sim === 'wave') { if (S.wrun) { phase += 0.05; drawWave(); } } else { phase += 0.05; drawMedium(); }
    raf = requestAnimationFrame(loop);
  }

  /* 6 · order and compare */
  var PUZ = [
    { q: 'Arrange in ascending order of wavelength (shortest first)', key: 'lam', bands: [1, 4, 2] },
    { q: 'Arrange in ascending order of frequency (lowest first)', key: 'freq', bands: [5, 0, 3] },
    { q: 'Arrange in ascending order of photon energy (lowest first)', key: 'en', bands: [6, 2, 4] },
    { q: 'Arrange in ascending order of wavelength (shortest first)', key: 'lam', bands: [0, 6, 3, 5] },
    { q: 'Arrange in ascending order of frequency (lowest first)', key: 'freq', bands: [1, 6, 2, 4] }
  ];
  function correctOrder(p) { return p.bands.slice().sort(function (a, b) { return p.key === 'lam' ? b - a : a - b; }); }
  SIM.order = {
    html: function () { var p = PUZ[S.oi % PUZ.length]; return '<div class="oc-card" style="margin:0 0 10px"><span class="oc-chip or">Question ' + (S.oi % PUZ.length + 1) + ' of ' + PUZ.length + '</span><p style="margin:8px 0 0;font-weight:600;color:var(--navy)">' + p.q + '. Click the bands one by one.</p></div><div class="oc-ctl">' + p.bands.map(function (b) { return '<button type="button" class="oc-pill or" data-pill="opick" data-v="' + b + '" aria-pressed="' + (S.oseq.indexOf(b) > -1) + '">' + BANDS[b].name + '</button>'; }).join('') + '<button type="button" class="oc-pill" data-pill="oreset" data-v="1">Clear</button><button type="button" class="oc-pill" data-pill="onext" data-v="1">Next question →</button></div>' + canvas('cv-o', 150) + '<div class="oc-out" id="o-o"></div>'; },
    update: function () {
      var o = $('#o-o'), X = ctx2d('cv-o'); if (!o || !X) return; var p = PUZ[S.oi % PUZ.length], co = correctOrder(p), lab = {}, hl = {}, done = S.oseq.length === p.bands.length;
      S.oseq.forEach(function (b, i) { lab[b] = String(i + 1); }); p.bands.forEach(function (b) { hl[b] = done ? (S.ook ? 'ok' : 'bad') : (lab[b] ? 'ok' : 'none'); });
      drawBands(X.g, X.w, hl, lab);
      var m = 'Your order so far: ' + (S.oseq.length ? S.oseq.map(function (b) { return BANDS[b].name; }).join(' → ') : 'none yet') + '.';
      if (done) {
        var why = p.key === 'lam' ? 'Wavelength falls steadily from radio to gamma, so take the bands from the right-hand end of the strip toward the left.' : p.key === 'freq' ? 'Frequency rises steadily from radio to gamma, so follow the strip from left to right.' : 'Photon energy E = hf rises with frequency, so follow the strip from left to right.';
        m = (S.ook ? '<div class="oc-good"><b>Correct.</b> ' : '<div class="oc-eq" style="color:#b42318"><b>Not quite.</b> ') + 'Answer: ' + co.map(function (b) { return BANDS[b].name; }).join(' → ') + '. ' + why + ' This uses the conventional, non-overlapping ranges of each band.</div>';
      }
      o.innerHTML = m + '<p class="oc-small">Strip order: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays. Band edges are conventional, and X-ray and gamma-ray ranges overlap, so the order is by band.</p>';
    }
  };

  /* custom pills (quiz and matcher) */
  var CUSTOM = {
    sband: function (v) { S.sx = BANDS[+v].mid; return rerender(); },
    qa: function (v) { var q = CLUES[S.qi % CLUES.length]; if (S.qa < 0) { S.qt++; if (+v === q[1]) S.qs++; } S.qa = +v; return rerender(); },
    qnext: function () { S.qi++; S.qa = -1; return rerender(); },
    opick: function (v) { var p = PUZ[S.oi % PUZ.length]; v = +v; if (S.oseq.length >= p.bands.length || S.oseq.indexOf(v) > -1) return; S.oseq.push(v); if (S.oseq.length === p.bands.length) S.ook = S.oseq.join() === correctOrder(p).join(); return rerender(); },
    oreset: function () { S.oseq = []; S.ook = null; return rerender(); },
    onext: function () { S.oi++; S.oseq = []; S.ook = null; return rerender(); }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Electromagnetic Waves';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Electromagnetic Waves is a short, mostly conceptual chapter. In the three CBSE sample papers it carried 3, 4 and 2 marks, all in short questions. Learn the properties of the wave, the order of the spectrum, and one source and use for each band. The CBSE syllabus asks for only a basic idea of displacement current and a qualitative picture of the wave. The wave equations, energy density and radiation pressure here are enrichment.</p>' +
      '<ol class="oc-steps"><li><b>Displacement current.</b> Why a charging capacitor needs it, and how to calculate it. Use the capacitor lab.</li>' +
      '<li><b>The idea of EM waves.</b> Changing E and B sustain each other, and the speed 1/√(μ₀ε₀) matches light (enrichment for the equations).</li>' +
      '<li><b>The wave itself.</b> E, B and c at right angles, c along E × B, in phase, no medium needed. Use the animated wave.</li>' +
      '<li><b>The spectrum.</b> Seven bands in order of wavelength, with frequency and photon energy. Use the explorer and the order game.</li>' +
      '<li><b>Sources and uses.</b> One way of producing and two uses for each band. Use the matcher until you score full marks.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['c along E × B', 'E, B and the direction of travel are mutually perpendicular'], ['c = f λ', 'for every band, in vacuum'], ['I<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt', 'displacement current; equals I<sub>c</sub> for a charging capacitor'], ['E = h f', 'shorter wavelength, more energy per photon'], ['radio → gamma', 'wavelength falls, frequency rises'], ['c = 1/√(μ₀ε₀)', 'about 3 × 10⁸ m/s (enrichment)']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short questions</h3><p>The sample papers asked about the spectrum in each of the three years, about the properties or direction of the wave in two, and about displacement current in one. Learn the named bands with their sources and uses, and the three properties that are easiest to test.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Short, mostly easy' + (ce ? '' : '') + '</h3><p>' + (ce ? 'JEE Main 2026 had ' + ce.n + ' questions on this chapter, ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Topics seen include ' + esc(ce.topics.join('; ')) + '. Practise cross products for the directions of E, B and c.' : 'Practise cross products for the directions of E, B and c.') + '</p></div></div>';
  }

  function bandRow(b, i) {
    var lamHi = i === 0 ? '> 0.1 m' : len(Math.pow(10, b.hi)), lamLo = Math.pow(10, b.lo);
    var rng = i === 0 ? 'longer than about 0.1 m' : i === 6 ? 'shorter than about 1 pm' : len(lamLo) + ' to ' + len(Math.pow(10, b.hi));
    var fr = i === 0 ? 'below about ' + sci(C / 0.1, 1) + ' Hz' : i === 6 ? 'above about ' + sci(C / 1e-12, 1) + ' Hz' : sci(C / Math.pow(10, b.hi), 2) + ' to ' + sci(C / lamLo, 2) + ' Hz';
    var en = i === 0 ? 'below about ' + eV(PLANCK * C / 0.1 / QE) : i === 6 ? 'above about ' + eV(PLANCK * C / 1e-12 / QE) : eV(PLANCK * C / Math.pow(10, b.hi) / QE) + ' to ' + eV(PLANCK * C / lamLo / QE);
    return '<tr><td><b>' + b.name + '</b></td><td>' + rng + '</td><td>' + fr + '</td><td>' + en + '</td><td>' + esc(b.src) + '</td><td>' + esc(b.use) + '</td></tr>';
  }
  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 wording. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">The spectrum at a glance</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Band</th><th>Wavelength (approximate)</th><th>Frequency (approximate)</th><th>Photon energy</th><th>Produced by</th><th>Uses</th></tr>' + BANDS.map(bandRow).join('') + '</table></div>' +
      '<p class="oc-small">Ranges are conventional and approximate; books draw the edges a little differently and the bands overlap. Frequencies use c = 3 × 10⁸ m/s.</p>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['c', '3 × 10⁸ m/s'], ['ε₀', '8.854 × 10⁻¹² C²/(N m²)'], ['μ₀', '4π × 10⁻⁷ T m/A'], ['h', '6.626 × 10⁻³⁴ J s']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 8 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units IV and V (Chapters 6, 7 and 8 together); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 8 per paper (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Electromagnetic Waves questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 8 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Questions on light as a wave (interference, diffraction, polarisation) belong to Chapter 10 and are not tagged here; for example 2024-25 Q4 on diffraction. The 2021-22 paper was Term 2 and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 What came up in these papers</h3><ul class="oc-list">' +
      [['Name a band from its use or method of production, or order the bands', '2022-23 Q19, 2023-24 Q27 and 2024-25 Q7: one in each of the three sample papers.'], ['Properties of an EM wave and the direction of travel from E and B', '2022-23 Q8, 2023-24 Q10.'], ['Displacement current of a capacitor from dV/dt', '2024-25 Q5.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Electromagnetic Waves across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign practice on this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">A small chapter, so every mark should be safe.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['What displacement current is, why Maxwell introduced it, and I_d = ε₀ dΦ_E/dt.', 'That I_d equals I_c for a charging capacitor, and how to find it from dV/dt.', 'The properties of an EM wave: transverse, E and B perpendicular and in phase, c along E × B, no medium needed, speed c in vacuum.', 'The seven bands in order of wavelength, and how frequency and photon energy change along the list.', 'One method of production and two uses for each band.', 'c = fλ and E = hf for quick numericals.'].map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For a direction question, write E, B and c as a right-handed set and say “along E × B”.', 'When naming a band, give the name and one use or production method, as asked.', 'In an arrangement question, write the order and the direction: “ascending wavelength: UV, infrared, microwave”.', 'Show the formula I_d = (ε₀A/d) dV/dt before substituting.', 'Give only the standard uses: do not invent extras.'].map(function (t) { return '<li>✅ ' + tx(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Find the direction of E or B with the cross product: c ∥ E × B.', 'Use E₀ = cB₀ to switch between amplitudes (enrichment).', 'Ratio of electric to magnetic force on a moving charge: qE against q v B, with E = cB.', 'Photon energy: E (eV) = 1240 / λ (nm).'].map(function (t) { return '<li>⚡ ' + tx(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A three-day plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 3: displacement current, the idea of the wave and its properties. Capacitor and wave labs. Five numericals on I_d.'], ['Days 2 and 3', 'Topics 4 to 7: skip enrichment if short of time, then the spectrum, sources and uses. Spectrum, matcher and order labs. Write the band table from memory, then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + tx(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return SIMS.filter(function (s) { return s.id === id; })[0]; });
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + tx(t.idea) + '</p>' + sims.map(function (sim) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + tx(r[0]) + '</b><span class="exc">' + tx(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + tx(h[0]) + '</b><span>' + tx(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + tx(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + tx(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + tx(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that appeared in the CBSE sample papers or the JEE data.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + tx(x[1]) + ' · ' + tx(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + tx(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + tx(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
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
    if (e.target && e.target.id === 'cv-s') { var r = e.target.getBoundingClientRect(), lx = 3 - ((e.clientX - r.left - 24) / (r.width - 48)) * 16.5; S.sx = Math.round(Math.max(-13, Math.min(3, lx)) * 10) / 10; return rerender(); }
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      if (CUSTOM[d.pill]) return CUSTOM[d.pill](d.v);
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (['dmode', 'mmed'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    if (k === 'sx') $$('[data-pill="sband"]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === bandOf(S.sx))); });
    SIM[state.sim].update();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
