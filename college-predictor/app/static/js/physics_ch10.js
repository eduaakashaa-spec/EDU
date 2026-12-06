/* Physics Studio · Chapter 10 · Wave Optics (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: c = 3 × 10⁸ m/s. Wavelengths are in vacuum unless a medium is stated. Apostrophes use ’.
   CBSE 2025-26 syllabus (Physics 042, Chapter 10, checked against the official curriculum PDF): wave front and Huygens’ principle, reflection and refraction of a
   plane wave at a plane surface using wave fronts, proof of the laws of reflection and refraction using Huygens’ principle, interference, Young’s double slit
   experiment and expression for fringe width (no derivation, final expression only), coherent sources and sustained interference of light, diffraction due to a
   single slit, width of central maxima (qualitative treatment only).
   Polarisation, Malus’ law, Brewster’s law, resolving power, the intensity formula for two sources and the thin-sheet fringe shift are NOT in that text and are
   labelled enrichment. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tx = function (s) { return esc(s).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };   /* plain text with _x converted to a real subscript */
  var DEG = Math.PI / 180, ENR = '(enrichment, beyond CBSE 2025-26)';
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  function mm(m) { return sci(m * 1e3, 3) + ' mm'; }   /* metres to a millimetre string */
  var HP = [[400, 275], [450, 240], [490, 180], [530, 120], [570, 60], [600, 35], [650, 10], [700, 0]];
  function hue(nm) { var i; if (nm <= 400) return 275; if (nm >= 700) return 0; for (i = 1; i < HP.length; i++) if (nm <= HP[i][0]) return HP[i - 1][1] + (HP[i][1] - HP[i - 1][1]) * (nm - HP[i - 1][0]) / (HP[i][0] - HP[i - 1][0]); return 0; }
  function hsl(nm, l) { return 'hsl(' + hue(nm) + ',100%,' + l + '%)'; }
  function f1(x) { return (+x.toFixed(1)).toString(); }
  function f2(x) { return (+x.toFixed(2)).toString(); }
  function rat(x) { return Math.abs(x - 1.5) < 1e-9 ? '1.5' : '2/3'; }
  function f3(x) { return (+x.toFixed(3)).toString(); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'wavefront', icon: '🌊', name: 'Wavefronts, rays and Huygens’ principle',
      idea: 'A wavefront is a surface on which every point of the wave is at the same phase at the same instant. A ray shows the direction in which the wave travels and is perpendicular to the wavefront at each point. Huygens’ principle: every point of a wavefront acts as a source of secondary wavelets that spread with the speed of the wave. The new wavefront a short time later is the common tangent (envelope) of these wavelets in the forward direction.',
      f: [['v = f λ', 'speed = frequency × wavelength; the frequency is fixed by the source and does not change when the wave enters another medium'], ['λ₂ / λ₁ = v₂ / v₁', 'at a boundary the wavelength is proportional to the speed, because f does not change'], ['n = c / v', 'refractive index of a medium; c = 3 × 10⁸ m/s in vacuum'], ['s = v t', 'distance a wavelet spreads in time t; use it to find the radius of each secondary wavelet in a Huygens drawing']],
      rules: [['A ray is perpendicular to the wavefront at every point', 'This holds in ordinary (isotropic) media. In some crystals the ray and the wavefront normal differ, which is beyond this syllabus.'],
        ['A point source gives spherical wavefronts; a very distant source gives plane wavefronts', 'Far from the source a small patch of a spherical wavefront is almost plane, which is why sunlight is treated as a plane wave.'],
        ['Draw the new wavefront as the common tangent to the secondary wavelets, never through their centres', 'Only the forward envelope counts. Huygens’ simple construction does not explain why there is no backward wave; that needs the full theory, beyond this syllabus.'],
        ['The frequency never changes when a wave enters a new medium; the speed and the wavelength do', 'In glass v = c/n and λ = λ₀/n.']],
      hooks: [['“Wavefront is the front of equal phase; the ray is its normal”', 'Wavefront = surface of constant phase. Ray = direction of travel, at right angles to it.'], ['“Every point is a new source; the envelope is the new front”', 'Huygens in one line.']],
      mist: ['Saying that a ray and a wavefront are the same thing.', 'Drawing the new wavefront through the centres of the wavelets instead of touching them.', 'Saying that the frequency of light changes in glass.'],
      board: 'Define a wavefront and say how it differs from a ray (2023-24 Q31, the alternative option).', jee: 'Mostly conceptual: the shape of the wavefront for a point source, a distant source or after a lens. The Wave Optics questions in the JEE 2026 data are on interference and diffraction.', sim: 'huygens' },
    { id: 'refl', icon: '🪞', name: 'Reflection and refraction of a plane wave using wavefronts (Huygens’ proof)',
      idea: 'A plane wavefront AB meets the surface and touches it at A first. While point B travels to C, the wavelet from A spreads out. For reflection the wavelet stays in the same medium and its radius equals BC, so triangles ABC and AEC are congruent and i = r. For refraction the radius is AE = v₂t while BC = v₁t, so sin i = BC/AC and sin r = AE/AC, which gives sin i / sin r = v₁/v₂, a constant. That constant is n₂/n₁, Snell’s law. A wave going into a slower (denser) medium bends towards the normal.',
      f: [['i = r', 'law of reflection: both angles are measured from the normal, and the incident ray, reflected ray and normal lie in one plane'], ['sin i / sin r = v₁ / v₂', 'Snell’s law as the Huygens construction gives it; medium 1 is where the wave comes from'], ['sin i / sin r = n₂ / n₁', 'the same law in refractive indices, because v = c/n'], ['n₁ sin i = n₂ sin r', 'the form used in numericals'], ['sin i_c = n₂ / n₁', 'critical angle for a wave going from the denser medium 1 into the rarer medium 2; at larger angles there is no refracted wavefront (total internal reflection, Chapter 9)']],
      rules: [['Entering a denser medium the wave slows down and bends towards the normal; entering a rarer medium it speeds up and bends away', 'At normal incidence it does not bend at all, but its speed and wavelength still change.'],
        ['In a Huygens drawing the wavelet from A has radius v × t and the new wavefront is the tangent from C to that circle', 'The radius AE is perpendicular to the wavefront CE at the point where it touches.'],
        ['Reflection changes neither the speed, the wavelength nor the frequency', 'A phase jump can occur on reflection from a denser medium; that is beyond this syllabus.'],
        ['Going from denser to rarer, if sin i / sin r would make sin r larger than 1, no refracted wavefront exists', 'This applies only on the denser side, for angles above the critical angle: the wave is totally reflected.']],
      hooks: [['“Same time t: BC = v₁t and AE = v₂t”', 'The two distances are covered in the same time, so their ratio is the ratio of the speeds.'], ['“sin i over sin r is v₁ over v₂”', 'First medium on top.']],
      mist: ['Writing sin i / sin r = v₂ / v₁, upside down.', 'Measuring angles from the surface instead of from the normal.', 'Drawing the secondary wavelets in the wrong medium, or the refracted wavefront through the wavelet centres.'],
      board: 'Proof of the laws of reflection and refraction by Huygens’ construction: draw the incident wavefront AB, refracted wavefront CE and show sin i / sin r = v₁/v₂ = constant (2023-24 Q31, alternative option, for a wave going from a denser to a rarer medium).', jee: 'Snell’s law and total internal reflection numericals are mostly met in Chapter 9; here the idea is the wavefront picture and the change of wavelength.', sim: 'huygens' },
    { id: 'coh', icon: '🤝', name: 'Superposition, coherent sources and sustained interference',
      idea: 'When two waves meet, their displacements add (superposition). If the waves keep a constant phase difference they are coherent, and the pattern of bright and dark places stays fixed: that is sustained interference. Two separate bulbs are not coherent, because their phases change at random. Young’s idea was to split one wavefront with two slits so that the two sources always have the same phase to start with.',
      f: [['y = y₁ + y₂', 'principle of superposition: the resultant displacement is the sum of the individual displacements'], ['φ = 2π Δ / λ', 'phase difference φ from a path difference Δ'], ['Δ = n λ', 'constructive interference (bright), n = 0, ±1, ±2, ... for sources that are in phase'], ['Δ = (2n + 1) λ / 2', 'destructive interference (dark), the same sources']],
      rules: [['Bright where the path difference is a whole number of wavelengths; dark where it is an odd number of half-wavelengths', 'This is for two sources that are in phase, as in the double slit. A built-in phase offset between the sources shifts which places are bright.'],
        ['Two independent light sources (two bulbs, two torches) give no sustained interference', 'They still add their intensities, I = I₁ + I₂, with no fringes.'],
        ['Coherent sources have the same frequency and a constant phase difference', 'Having the same frequency alone is not enough: the phase difference must also stay fixed.'],
        ['Interference moves energy from the dark places to the bright places; it does not create or destroy it', 'The average intensity over the pattern equals the sum of the separate intensities.'],
        ['Phase difference = 2π / λ × path difference', 'If the two waves travel through different media, use the optical path (refractive index × distance).']],
      hooks: [['“Whole wavelengths are bright, half wavelengths are dark”', 'Δ = nλ bright, Δ = (n + ½)λ dark.'], ['“One wavefront, two slits, always in step”', 'Why Young’s slits are coherent.']],
      mist: ['Calling any two light sources coherent.', 'Using Δ = nλ for the dark fringes.', 'Adding the intensities where the waves are coherent, instead of adding the displacements.'],
      board: 'Coherent sources and sustained interference are named in the syllabus text. Be ready to say why two bulbs cannot show fringes.', jee: 'Path difference to phase difference, then to the intensity (JEE 2026 data: “ydse intensity path difference”).', sim: 'phase' },
    { id: 'yds', icon: '🔦', name: 'Young’s double slit experiment and fringe width',
      idea: 'Light from one narrow slit falls on two close slits S₁ and S₂, which act as two coherent sources a distance d apart. On a screen a distance D away you see alternate bright and dark bands of equal width. At a point at height y above the centre the path difference is Δ = d y / D. Bright where Δ = nλ, dark where Δ = (n + ½)λ. The distance between two neighbouring bright (or dark) fringes is the fringe width β = λD/d. The CBSE 2025-26 syllabus asks only for this final expression, not its derivation.',
      f: [['Δ = d y / D', 'path difference at height y on the screen (d ≪ D and small angles)'], ['y_n = n λ D / d', 'position of the nth bright fringe, n = 0 at the centre'], ['y_n = (2n + 1) λ D / (2 d)', 'position of the nth dark fringe, n = 0 is the first dark fringe, halfway between the centre and the first bright one'], ['β = λ D / d', 'fringe width: the distance between two successive bright (or two successive dark) fringes'], ['θ = λ / d', 'angular fringe width in radians: the angle between successive fringes seen from the slits; it does not depend on D'], ['β′ = β / n', 'fringe width when the whole apparatus is immersed in a medium of index n ' + ENR]],
      rules: [['β = λD/d: the fringes are wider for longer wavelength, larger screen distance and smaller slit separation', 'This needs d much smaller than D and points near the centre (small angles).'],
        ['All the fringes of one colour are equally wide and equally spaced', 'With white light the central fringe is white and the others are coloured, with violet on the inner edge and red on the outer edge.'],
        ['Doubling D doubles β; halving d doubles β; red fringes are wider than blue', 'If D and d change by the same factor, β does not change (2022-23 Q17: both reduced to one third).'],
        ['Angular width θ = λ/d does not depend on D; the linear width β = θ D does', 'Keep θ in radians: 0.1° is 0.1 × π/180 rad (2023-24 Q31).'],
        ['In water or glass the wavelength becomes λ/n, so the fringe pattern shrinks by the factor n', 'The frequency and the colour stay the same ' + ENR + '.']],
      hooks: [['“Lambda D over d”', 'Wavelength and distance on top, slit gap at the bottom.'], ['“Close slits, wide fringes”', 'Bring the slits closer (smaller d) and the pattern spreads out.'], ['“Dark is halfway”', 'The first dark fringe sits at β/2 from the centre.']],
      mist: ['Writing β = λd/D, with the distance and the slit gap swapped.', 'Mixing up the fringe width β with the position nβ of the nth fringe.', 'Using 0.1° in the formula θ = λ/d without converting it to radians.'],
      board: 'Fringe width: final expression β = λD/d only (no derivation needed by the syllabus text). 2022-23 Q17 (both d and D reduced to 1/3), 2023-24 Q31 (d = λ/θ = 3.4 × 10⁻⁴ m for 600 nm and 0.1°), 2024-25 Q18 (dark fringe with two wavelengths).', jee: 'Fringe width and fringe-count numericals, white-light fringes and the thin-sheet shift (JEE 2026 data: “ydse fringe shift with thin sheet”).', sim: 'yds', sim2: 'beta' },
    { id: 'inten', icon: '📊', name: 'Intensity in the double slit and the thin-sheet shift (enrichment, beyond CBSE 2025-26)',
      idea: 'The CBSE sample papers have asked for the intensity at a given path difference, so it is worth knowing the result even though the syllabus text does not list it. Two coherent waves of intensity I₁ and I₂ with phase difference φ give I = I₁ + I₂ + 2√(I₁I₂) cos φ. For two equal sources of intensity I₀ this is 4I₀ cos²(φ/2): 4I₀ at the bright fringes, 0 at the dark ones, and an average of 2I₀. If a thin transparent sheet of index n and thickness t covers one slit, that wave is delayed by an extra optical path (n − 1)t, and the whole pattern moves towards the covered slit.',
      f: [['I = I₁ + I₂ + 2√(I₁ I₂) cos φ', 'intensity of two coherent waves with phase difference φ ' + ENR], ['I = 4 I₀ cos²(φ / 2)', 'two equal sources, each of intensity I₀ alone ' + ENR], ['I_max = 4 I₀', 'at the bright fringes, equal sources; I_min = 0 at the dark ones ' + ENR], ['I_max / I_min = (√(I₁) + √(I₂))² / (√(I₁) − √(I₂))²', 'unequal sources: the dark fringes stop being fully dark ' + ENR], ['y₀ = (n − 1) t D / d', 'shift of the central fringe when a sheet of index n and thickness t covers one slit; it moves towards that slit ' + ENR], ['Shift in fringes = (n − 1) t / λ', 'the same shift counted in fringe widths; β does not change ' + ENR]],
      rules: [['The brightest fringe has four times the intensity of one source alone, not twice', 'For unequal sources I_max = (√(I₁) + √(I₂))². The average over the pattern is still I₁ + I₂.'],
        ['Path difference λ/4 means phase difference π/2 and intensity 2I₀; path difference λ/8 means I/I_max = cos²(π/8) = 0.85', 'These are the sample-paper cases (2024-25 Q18 option II and 2022-23 Q10). Both assume two equal sources.'],
        ['A thin sheet over one slit shifts the whole pattern towards that slit by (n − 1)tD/d', 'The fringe width is unchanged. Covering the other slit moves it the other way.']],
      hooks: [['“Four I-naught at the top, zero at the bottom”', 'Equal sources: I = 4I₀cos²(φ/2).'], ['“Sheet slows one path, pattern follows the slow slit”', 'The shift is towards the covered slit.']],
      mist: ['Saying the maximum intensity is 2I₀ (that is the average).', 'Using the path difference instead of the phase difference inside the cosine.', 'Shifting the pattern away from the covered slit.'],
      board: 'The syllabus text names only the fringe width. The sample papers still asked the intensity at a given path difference: 2022-23 Q10 and 2024-25 Q18 (option II). Learn I = 4I₀cos²(φ/2) as a one-line result.', jee: 'JEE 2026 data lists “ydse intensity path difference” and “ydse fringe shift with thin sheet”: both belong here.', sim: 'phase', sim2: 'yds' },
    { id: 'diff', icon: '🕳️', name: 'Diffraction at a single slit and the width of the central maximum',
      idea: 'When light passes through a slit about as narrow as a fraction of a millimetre, it spreads into the shadow region and forms a pattern: a broad, bright central maximum with fainter, narrower maxima on both sides. The first dark band on each side is where the waves from the two halves of the slit cancel, at a sin θ = λ. The central maximum is therefore 2λ/a wide in angle, or 2λD/a on a screen at distance D. Each secondary maximum is half as wide. The CBSE 2025-26 syllabus asks for a qualitative treatment only.',
      f: [['a sin θ = λ', 'first minimum on each side of the centre; a is the slit width'], ['θ ≈ λ / a', 'angle of the first minimum in radians, for small θ'], ['2θ = 2 λ / a', 'angular width of the central maximum'], ['W = 2 λ D / a', 'linear width of the central maximum on a screen at distance D'], ['W_sec = λ D / a', 'width of each secondary maximum: half the width of the central one'], ['a sin θ = m λ', 'mth minimum, m = 1, 2, 3, ... ' + ENR], ['I = I₀ (sin α / α)², α = π a sin θ / λ', 'intensity pattern ' + ENR + '; the first two secondary maxima are about 4.7 % and 1.7 % of the central one']],
      rules: [['A narrower slit makes a wider central maximum (W = 2λD/a)', 'The formula is for small angles. If a is about λ or less there is no dark band at all and the light spreads over the whole forward half-plane.'],
        ['The central maximum is twice as wide as each secondary maximum and much brighter', 'The secondary maxima have width λD/a and get fainter away from the centre (2022-23 Q33).'],
        ['Angular width ∝ λ / a: red light spreads more than blue for the same slit', 'If the width falls by 30 %, the new wavelength is 0.7 of the old one: 0.7 × 6000 Å = 4200 Å (2022-23 Q24).'],
        ['Diffraction is easy to see when the opening is comparable to the wavelength', 'Sound (λ about a metre) bends round a door; light (λ about 5 × 10⁻⁷ m) needs a slit of a fraction of a millimetre.'],
        ['Every kind of wave diffracts, sound as well as light', '2024-25 Q4 asked this, and Q10 asked that the colours on a CD come from diffraction.']],
      hooks: [['“Narrow slit, wide spread”', 'Smaller a gives a larger θ = λ/a.'], ['“Centre is double”', 'Central maximum = 2 × secondary maximum in width.']],
      mist: ['Using the width of the central maximum as λD/a instead of 2λD/a.', 'Saying a wider slit gives a wider pattern.', 'Mixing up the single-slit minimum a sin θ = λ with the double-slit maximum d sin θ = nλ.'],
      board: 'Single slit, qualitative: the graph of intensity against angle with the central maximum twice as wide as a secondary one (2022-23 Q33), and the angular width ∝ λ/a (2022-23 Q24).', jee: 'JEE 2026 data lists “single slit angular width” and “single slit separation between minima”: both use a sin θ = mλ.', sim: 'sslit' },
    { id: 'cmp', icon: '⚖️', name: 'Interference and diffraction patterns compared',
      idea: 'Both patterns are the same physics, the superposition of waves, but they come from different sources of waves. In the double slit you add the waves from two narrow slits. In diffraction you add a continuous family of wavelets from every point of one slit. The patterns differ in how wide and how bright the fringes are.',
      f: [['β = λ D / d', 'interference: equally wide fringes'], ['W = 2 λ D / a', 'diffraction: the central maximum is twice as wide as the rest']],
      rules: [['Interference: equally spaced fringes of nearly equal brightness. Diffraction: a wide, bright central maximum, with the others narrower and fading', 'In a real double slit each slit also diffracts, so the fringes fade away from the centre ' + ENR + '.'],
        ['Interference comes from the superposition of waves from two coherent sources; diffraction from a continuous family of wavelets across one opening', 'This is the second difference in the 2022-23 marking scheme.'],
        ['Both redistribute energy; neither makes or destroys it', 'The dark places lose exactly what the bright places gain.']],
      hooks: [['“Interference: even stripes. Diffraction: a fat middle”', 'The first thing to look at in a pattern.'], ['“Two slits add two waves, one slit adds a crowd”', 'The second difference.']],
      mist: ['Writing only one difference when two are asked.', 'Saying diffraction needs two slits.', 'Saying interference fringes get fainter like diffraction ones in an ideal double slit.'],
      board: 'Two differences between an interference and a diffraction pattern: 2022-23 Q33 (alternative option) and 2023-24 Q31 (alternative option). Also 2024-25 Q4 and Q10 (where diffraction occurs).', jee: 'Mostly conceptual; identify which formula applies, β = λD/d or a sin θ = mλ.', sim: 'sslit', sim2: 'yds' },
    { id: 'pol', icon: '🕶️', name: 'Polarisation, Malus’ law and Brewster’s law (enrichment, beyond CBSE 2025-26)',
      idea: 'Light waves are transverse, so the electric field can point in different directions at right angles to the beam. In unpolarised light it points in all directions. A polariser lets through only the component along its axis, giving plane polarised light. A second polariser (the analyser) at an angle θ passes the fraction cos²θ of the intensity (Malus’ law). Light reflected from glass or water at the Brewster angle, where tan i_B = n, is completely plane polarised. None of this is listed in the CBSE 2025-26 syllabus text, and no sample paper from 2022-23 to 2024-25 asked it.',
      f: [['I = I₀ / 2', 'unpolarised light of intensity I₀ through an ideal polariser ' + ENR], ['I = I₀ cos²θ', 'Malus’ law: plane polarised light of intensity I₀ through an analyser whose axis is at angle θ to the polarisation ' + ENR], ['tan i_B = n', 'Brewster’s law: the angle of incidence i_B at which the reflected light is fully polarised, n = n₂/n₁ ' + ENR], ['i_B + r = 90°', 'at the Brewster angle the reflected and refracted rays are at right angles ' + ENR]],
      rules: [['Unpolarised light through one ideal polariser loses half its intensity', 'Plane polarised light through a polariser can lose anything from none to all of it, I₀cos²θ.'],
        ['Two crossed polarisers (θ = 90°) block the light', 'Put a third polariser at 45° between them and some light comes through: 0.5 × cos²45° × cos²45° = 12.5 % of the original.'],
        ['Only transverse waves can be polarised', 'Sound in air is longitudinal and cannot be polarised.'],
        ['At the Brewster angle the reflected light is fully polarised, perpendicular to the plane of incidence', 'The refracted light is only partly polarised.']],
      hooks: [['“Half for unpolarised, cos-squared for the rest”', 'I₀/2 first, then I₀cos²θ.'], ['“Tan i-B equals n”', 'The Brewster angle for glass of n = 1.5 is about 56.3°.']],
      mist: ['Writing I = I₀ cos θ without the square.', 'Forgetting the factor ½ for the first polariser.', 'Saying the refracted ray is the one fully polarised at the Brewster angle.'],
      board: 'Not part of the CBSE 2025-26 syllabus text, and none of the three sample papers asked it. Keep it as enrichment.', jee: 'Practice material: intensities through a stack of polarisers and the Brewster angle.', sim: 'polar' },
    { id: 'res', icon: '🔭', name: 'Diffraction limit and resolving power (enrichment, beyond CBSE 2025-26)',
      idea: 'Because of diffraction, a telescope or microscope cannot form a perfect point image of a point source: each image is a small diffraction pattern. Two sources can be seen as separate only if their patterns do not overlap too much. For a telescope of aperture D the smallest angular separation that can be resolved is about 1.22λ/D, so a larger aperture and a shorter wavelength resolve better. Resolving power is not listed in the Chapter 10 text of the CBSE 2025-26 syllabus.',
      f: [['Δθ = 1.22 λ / D', 'limit of resolution of a telescope of aperture D, in radians ' + ENR], ['R = 1 / Δθ', 'resolving power: the reciprocal of the smallest angle that can be resolved ' + ENR]],
      rules: [['A bigger aperture or a shorter wavelength gives a smaller Δθ, so a better view', 'Example: D = 0.1 m and λ = 550 nm give Δθ = 1.22 × 550 × 10⁻⁹ / 0.1 = 6.7 × 10⁻⁶ rad.'],
        ['Magnifying more cannot help if the limit is set by diffraction', 'It only makes the blur bigger.']],
      hooks: [['“Wide mirror, short wave, sharp eyes”', 'Larger D and smaller λ resolve more.']],
      mist: ['Putting the wavelength in the denominator.', 'Thinking that more magnification always shows more detail.'],
      board: 'Not part of the CBSE 2025-26 syllabus text. Read it once and move on.', jee: 'Occasional conceptual use of the diffraction limit. Not tagged in the JEE 2026 data for this chapter.' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'huygens', icon: '🌊', title: 'Huygens’ construction: reflection and refraction', desc: 'A plane wavefront meets a surface. The secondary wavelets and the new wavefront show i = r and sin i / sin r = v₁/v₂.' },
    { id: 'phase', icon: '🌀', title: 'Path difference, phase and intensity (the intensity part is enrichment, beyond CBSE 2025-26)', desc: 'Two coherent waves add. Change the path difference and see the phase, the resultant wave and the intensity.' },
    { id: 'yds', icon: '🔦', title: 'Young’s double slit (the thin-sheet option is enrichment, beyond CBSE 2025-26)', desc: 'Change the wavelength, the slit separation and the screen distance. See the fringes, the intensity graph and β = λD/d.' },
    { id: 'beta', icon: '↔️', title: 'Fringe width: compare two set-ups', desc: 'Change D, d, the colour or the medium and compare the new fringe width with a fixed reference set-up (2022-23 Q17).' },
    { id: 'sslit', icon: '🕳️', title: 'Single-slit diffraction', desc: 'Change the slit width, the colour and the distance. See the central maximum, the minima and the widths.' },
    { id: 'polar', icon: '🕶️', title: 'Polarisation: Malus and Brewster (enrichment, beyond CBSE 2025-26)', desc: 'Turn the analyser and read I = ½I₀cos²θ, or find the Brewster angle of glass.' }
  ];
  var S = { hmode: 'dense', hi: 30, pd: 0.125, pr: 1, yl: 600, yd: 0.5, yD: 1, ysh: 'off', yt: 5, bl: 600, bD: 1 / 3, bd: 1 / 3, bn: 1, sl: 600, sa: 0.2, sD: 1, sg: 0, pm: 'malus', pa: 30, pn: 1.5, pi: 56.3 };
  var state = { tab: 'start', topic: 'wavefront', sim: 'huygens' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · Huygens construction */
  SIM.huygens = {
    html: function () { return '<div class="oc-ctl"><label>Surface</label>' + pills('hmode', [['refl', 'Reflection'], ['dense', 'Refraction: air to glass (n = 1.5)'], ['rare', 'Refraction: glass to air']], S.hmode, 'or') + '</div>' + slider('hi', 'angle of incidence i (°)', 5, 80, 1) + canvas('cv-hu', 300) + '<div class="oc-out" id="o-hu"></div>'; },
    update: function () {
      var o = $('#o-hu'), X = ctx2d('cv-hu'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, mode = S.hmode, i = S.hi * DEG, n21 = mode === 'dense' ? 1.5 : mode === 'rare' ? 1 / 1.5 : 1;
      var yb = H * 0.5, s = Math.min(W * 0.4, H * 0.4), xA = W * 0.3, xC = xA + s, si = Math.sin(i), ci = Math.cos(i), sr = mode === 'refl' ? si : si / n21, tir = mode === 'rare' && sr > 1, refl = mode === 'refl' || tir;
      var r = refl ? i : Math.asin(sr), AE = refl ? s * si : s * sr, k, f;
      if (mode === 'dense') { g.fillStyle = 'rgba(42,107,224,.10)'; g.fillRect(0, yb, W, H - yb); } else if (mode === 'rare') { g.fillStyle = 'rgba(42,107,224,.10)'; g.fillRect(0, 0, W, yb); }
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#5b6785';
      g.fillText(mode === 'dense' ? 'Medium 1: air (rarer), speed c' : mode === 'rare' ? 'Medium 1: glass (denser), speed c/1.5' : 'Medium 1', 8, 16);
      if (mode !== 'refl') g.fillText(mode === 'dense' ? 'Medium 2: glass (denser), speed c/1.5' : 'Medium 2: air (rarer), speed c', 8, H - 8);
      line(g, 0, yb, W, yb, '#14213d', 2.5); line(g, xA, yb - 0.55 * s, xA, yb + 0.55 * s, '#8a93ad', 1, [4, 4]);
      var Bx = xC - s * si * si, By = yb - s * si * ci;   /* B on the incident wavefront, level with the surface at C along the ray */
      arrow(g, xA - 0.7 * s * si, yb - 0.7 * s * ci, xA, yb, '#2a6be0', 2); arrow(g, Bx - 0.3 * s * si, By - 0.3 * s * ci, xC, yb, '#2a6be0', 2);
      line(g, xA, yb, Bx, By, '#2a6be0', 3);
      var ex, ey, dirY = refl ? -1 : 1;
      if (refl) { ex = xA + s * si * si; ey = yb - s * si * ci; } else { ex = xA + AE * Math.sin(r); ey = yb + AE * Math.cos(r); }
      g.strokeStyle = 'rgba(90,100,130,.7)'; g.lineWidth = 1;
      [0, 0.25, 0.5, 0.75].forEach(function (fr) { var px = xA + fr * s, rad = (1 - fr) * AE; if (rad < 1) return; g.beginPath(); if (dirY > 0) g.arc(px, yb, rad, 0, Math.PI); else g.arc(px, yb, rad, Math.PI, 2 * Math.PI); g.stroke(); });
      line(g, xC, yb, ex, ey, '#e5484d', 3); arrow(g, xA, yb, ex + (ex - xA) * 0.35, ey + (ey - yb) * 0.35, '#e5484d', 2);
      g.font = 'bold 12px sans-serif'; g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText('A', xA - 8, yb + 14); g.fillText('C', xC + 8, yb + 14); g.fillStyle = '#2a6be0'; g.fillText('B', Bx - 8, By - 4); g.fillStyle = '#e5484d'; g.fillText('E', ex + 9, ey + (dirY > 0 ? 12 : -4));
      g.font = '12px sans-serif'; g.fillStyle = '#2a6be0'; g.fillText('i', xA - 40 * Math.sin(i / 2) - 2, yb - 40 * Math.cos(i / 2)); g.fillStyle = '#e5484d';
      if (refl) g.fillText('r', xA + 40 * Math.sin(i / 2) + 4, yb - 40 * Math.cos(i / 2)); else g.fillText('r', xA + 40 * Math.sin(r / 2) + 4, yb + 44 * Math.cos(r / 2));
      var res;
      if (mode === 'refl') res = '<div class="oc-eq">Reflection: the wavelet from A has radius AE = BC, so the right triangles ABC and AEC are congruent: <b>r = i = ' + f1(S.hi) + '°</b>. Speed and wavelength do not change.</div>';
      else if (tir) res = '<div class="oc-eq">Going from glass to air: sin r = sin i / (2/3) = ' + f2(Math.sin(i) * 1.5) + ' is more than 1, so <b>no refracted wavefront exists</b>. The wave is totally reflected (i is above the critical angle ' + f1(Math.asin(1 / 1.5) / DEG) + '°); the figure shows the reflected wavefront.</div>';
      else { var v1 = mode === 'dense' ? 3e8 : 2e8, v2 = mode === 'dense' ? 2e8 : 3e8; res = '<div class="oc-eq">In time t: BC = v₁t and AE = v₂t. sin i = BC/AC, sin r = AE/AC, so sin i / sin r = v₁/v₂ = ' + rat(v1 / v2) + ' = n₂/n₁. Here sin r = sin ' + f1(S.hi) + '° / ' + rat(v1 / v2) + ' = ' + (si / (v1 / v2)).toFixed(4) + ', so <b>r = ' + f2(r / DEG) + '°</b>.</div><div class="oc-eq" style="margin-top:6px">v₁ = ' + sci(v1) + ' m/s, v₂ = ' + sci(v2) + ' m/s (taking c = 3 × 10⁸ m/s and n = 1.5). The frequency is unchanged, so the wavelength changes in the ratio λ₂/λ₁ = v₂/v₁ = ' + rat(v2 / v1) + '. The ray bends ' + (r < i ? 'towards' : 'away from') + ' the normal.</div>'; }
      o.innerHTML = res + '<p class="oc-small">Blue: incident wavefront AB and rays. Grey arcs: secondary wavelets, each started when the incident wavefront reached its centre. Red: the new wavefront CE touching them, and the ray from A to E. The wavelets are drawn at the instant B reaches C. Angles are measured from the dashed normal.</p>';
    }
  };

  /* 2 · phase, path difference, intensity */
  SIM.phase = {
    html: function () { return '<div class="oc-ctl"><label>Path difference Δ</label>' + pills('pdset', [[0.125, 'λ/8 (2022-23 Q10)'], [0.25, 'λ/4 (2024-25 Q18 option II)'], [0.5, 'λ/2'], [1, 'λ']], S.pd, 'or') + '</div>' + slider('pd', 'path difference Δ (in wavelengths λ)', 0, 3, 0.025) + slider('pr', 'I₂ / I₁ (second source relative to the first)', 0.1, 1, 0.05) + canvas('cv-ph', 250) + '<div class="oc-out" id="o-ph"></div>'; },
    update: function () {
      var o = $('#o-ph'), X = ctx2d('cv-ph'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, phi = 2 * Math.PI * S.pd, a1 = 1, a2 = Math.sqrt(S.pr), x0 = 40, x1 = W - 12, y0 = H * 0.5, sc = (H * 0.42) / (1 + a2), x;
      line(g, x0 - 10, y0, x1, y0, '#cbd2e3', 1);
      function curve(fn, col, wd) { g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); for (x = x0; x <= x1; x += 2) { var t = (x - x0) / (x1 - x0) * 4 * Math.PI, y = y0 - sc * fn(t); if (x === x0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
      curve(function (t) { return a1 * Math.sin(t); }, '#2a6be0', 1.8); curve(function (t) { return a2 * Math.sin(t - phi); }, '#e5484d', 1.8); curve(function (t) { return a1 * Math.sin(t) + a2 * Math.sin(t - phi); }, '#14213d', 3);
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#2a6be0'; g.fillText('wave 1', 6, 14); g.fillStyle = '#e5484d'; g.fillText('wave 2 (lags by Δ)', 6, 28); g.fillStyle = '#14213d'; g.fillText('resultant (sum)', 6, 42);
      g.textAlign = 'right'; g.fillStyle = '#5b6785'; g.fillText('time (two periods shown)', W - 8, H - 8);
      var I1 = 1, I2 = S.pr, I = I1 + I2 + 2 * Math.sqrt(I1 * I2) * Math.cos(phi), Imax = Math.pow(1 + a2, 2), Imin = Math.pow(1 - a2, 2), fr = S.pd - Math.floor(S.pd + 1e-9), kind;
      if (fr < 0.005 || fr > 0.995) kind = 'constructive: bright (Δ = nλ)'; else if (Math.abs(fr - 0.5) < 0.005) kind = (S.pr === 1 ? 'destructive: dark (Δ = (n + ½)λ)' : 'minimum (Δ = (n + ½)λ), not fully dark because the sources are unequal'); else kind = 'in between';
      var note = S.pr === 1 && Math.abs(S.pd - 0.125) < 1e-9 ? ' This is the 2022-23 Q10 case: I/I_max = cos²(π/8) = 0.85 (answer (iv)).' : S.pr === 1 && Math.abs(S.pd - 0.25) < 1e-9 ? ' This is the 2024-25 Q18 option II case: each source has intensity I, so the intensity here is 2I.' : '';
      o.innerHTML = '<div class="oc-eq">φ = 2π Δ/λ = 2π × ' + f3(S.pd) + ' = <b>' + f2(phi) + ' rad</b> (' + f1(phi / DEG) + '°) · ' + kind + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">I = I₁ + I₂ + 2√(I₁I₂) cos φ = ' + f2(I1) + ' + ' + f2(I2) + ' + ' + f2(2 * Math.sqrt(I1 * I2)) + ' × ' + f2(Math.cos(phi)) + ' = <b>' + f2(I) + ' I₁</b> · I_max = ' + f2(Imax) + ' I₁, I_min = ' + f2(Imin) + ' I₁ · <b>I / I_max = ' + f2(I / Imax) + '</b></div>' +
        '<p class="oc-why">' + (S.pr === 1 ? 'With equal sources I = 4I₀cos²(φ/2), where I₀ = I₁ is the intensity of one source alone.' : 'With unequal sources the minimum does not reach zero.') + note + ' The intensity formula is enrichment, beyond CBSE 2025-26 (the sample papers still ask it). Average over a whole pattern: I₁ + I₂.</p>';
    }
  };

  /* 3 · Young's double slit */
  SIM.yds = {
    html: function () { return '<div class="oc-ctl"><label>Thin sheet over slit S₁ (enrichment, beyond CBSE 2025-26)</label>' + pills('ysh', [['off', 'No sheet'], ['on', 'Sheet of index 1.5 over S₁']], S.ysh, 'or') + '</div>' + slider('yl', 'wavelength λ (nm)', 400, 700, 10) + slider('yd', 'slit separation d (mm)', 0.1, 1, 0.05) + slider('yD', 'screen distance D (m)', 0.5, 3, 0.1) + (S.ysh === 'on' ? slider('yt', 'sheet thickness t (μm)', 0, 20, 1) : '') + canvas('cv-yd', 330) + '<div class="oc-out" id="o-yd"></div>'; },
    update: function () {
      var o = $('#o-yd'), X = ctx2d('cv-yd'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, lam = S.yl * 1e-9, d = S.yd * 1e-3, D = S.yD, beta = lam * D / d, on = S.ysh === 'on', shift = on ? 0.5 * S.yt * 1e-6 : 0, y0 = shift * D / d;
      var win = 12, yc = H / 2, ppm = (H - 64) / (2 * win), sx = Math.max(52, W * 0.15), stx = Math.max(150, W * 0.36), stw = Math.max(40, W * 0.12), gx0 = stx + stw + 8, gw = Math.min(W - gx0 - 8, 200), py, ym, I, k;
      function Iof(ymm) { return Math.pow(Math.cos(Math.PI * (d * ymm * 1e-3 / D - shift) / lam), 2); }
      g.fillStyle = '#000'; g.fillRect(stx, yc - win * ppm, stw, 2 * win * ppm);
      for (py = Math.round(yc - win * ppm); py < yc + win * ppm; py++) { ym = (yc - py - 0.5) / ppm; I = Iof(ym); g.fillStyle = hsl(S.yl, 50 * I); g.fillRect(stx, py, stw, 1); }
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(gx0, yc - win * ppm); for (py = yc - win * ppm; py <= yc + win * ppm; py += 1) { ym = (yc - py) / ppm; g.lineTo(gx0 + Iof(ym) * gw, py); } g.stroke();
      line(g, gx0, yc - win * ppm, gx0, yc + win * ppm, '#8a93ad', 1);
      g.font = '10px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'right';
      for (ym = -12; ym <= 12; ym += 4) { py = yc - ym * ppm; line(g, stx - 4, py, stx, py, '#5b6785', 1); g.fillText((ym > 0 ? '+' : '') + ym, stx - 6, py + 3); }
      g.textAlign = 'center'; g.fillText('y (mm)', stx - 18, yc - win * ppm - 14); g.fillText('screen', stx + stw / 2, yc - win * ppm - 14); g.fillText('intensity', gx0 + gw / 2, yc - win * ppm - 14);
      for (k = -40; k <= 40; k++) { ym = y0 * 1e3 + k * beta * 1e3; if (Math.abs(ym) <= win) line(g, stx + stw + 1, yc - ym * ppm, stx + stw + 6, yc - ym * ppm, '#e5484d', 1.5); }
      g.textAlign = 'left'; g.fillStyle = '#e5484d'; if (Math.abs(y0 * 1e3) <= win) g.fillText('n = 0', gx0 + 8, yc - y0 * 1e3 * ppm - 4);
      var s1 = yc - 24, s2 = yc + 24; g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.moveTo(sx, yc - win * ppm); g.lineTo(sx, s1 - 4); g.moveTo(sx, s1 + 4); g.lineTo(sx, s2 - 4); g.moveTo(sx, s2 + 4); g.lineTo(sx, yc + win * ppm); g.stroke();
      line(g, sx, s1, stx, yc - y0 * 1e3 * ppm, 'rgba(90,100,130,.5)', 1, [3, 3]); line(g, sx, s2, stx, yc - y0 * 1e3 * ppm, 'rgba(90,100,130,.5)', 1, [3, 3]);
      if (on) { g.fillStyle = 'rgba(42,107,224,.35)'; g.fillRect(sx + 6, s1 - 8, 12, 16); g.font = '10px sans-serif'; g.fillStyle = '#2a6be0'; g.textAlign = 'left'; g.fillText('sheet', sx + 4, s1 - 12); }
      g.font = 'bold 11px sans-serif'; g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText('S₁', sx - 8, s1 + 4); g.fillText('S₂', sx - 8, s2 + 4); g.textAlign = 'left'; g.font = '10px sans-serif'; g.fillStyle = '#5b6785'; g.fillText('d', sx + 4, yc + 3); g.fillText('D →', sx + 8, yc + 52);
      g.fillText('+y is on the S₁ side', 4, H - 6);
      var cnt = 0; for (k = -2000; k <= 2000; k++) { ym = y0 * 1e3 + k * beta * 1e3; if (Math.abs(ym) <= win) cnt++; }
      o.innerHTML = '<div class="oc-eq">β = λD/d = (' + sci(lam) + ' × ' + S.yD + ') / (' + sci(d) + ') = <b>' + sci(beta) + ' m = ' + mm(beta) + '</b> · angular width λ/d = ' + sci(lam / d) + ' rad · first dark fringe at β/2 = ' + mm(beta / 2) + ' from the central fringe</div>' +
        '<div class="oc-eq" style="margin-top:6px">Path difference at y: Δ = d y / D. At y = β it is ' + sci(d * beta / D) + ' m = λ ✓. Bright fringes in the ±12 mm window: ' + cnt + '.</div>' +
        (on ? '<div class="oc-eq" style="margin-top:6px">Sheet (n − 1)t = 0.5 × ' + S.yt + ' μm = ' + sci(shift * 1e6, 3) + ' μm of extra path: the whole pattern moves towards S₁ by y₀ = (n − 1)tD/d = <b>' + mm(y0) + '</b> = ' + f2(shift / lam) + ' fringe widths. β is unchanged. (Enrichment, beyond CBSE 2025-26.)</div>' : '') +
        '<p class="oc-small">Ideal two-slit pattern I = 4I₀cos²(πΔ/λ) with equal slits, scaled to 1; the width of each slit is ignored. Red ticks mark the bright-fringe centres. The window is fixed at ±12 mm so you can see β change.</p>';
    }
  };

  /* 4 · fringe width: compare two set-ups */
  SIM.beta = {
    html: function () { var F = [[1 / 3, '× 1/3'], [1 / 2, '× 1/2'], [1, '× 1'], [2, '× 2'], [3, '× 3']]; return '<div class="oc-card" style="margin:0 0 10px"><b>Reference set-up A:</b> λ = 600 nm, d = 0.5 mm, D = 1 m, in air. <b>Set-up B</b> (change it below):</div><div class="oc-ctl"><label>Colour of B (nm)</label>' + pills('bl', [[400, '400'], [500, '500'], [600, '600'], [700, '700']], S.bl, 'or') + '</div><div class="oc-ctl"><label>Screen distance D of B</label>' + pills('bD', F, S.bD) + '</div><div class="oc-ctl"><label>Slit separation d of B</label>' + pills('bd', F, S.bd) + '</div><div class="oc-ctl"><label>Medium of B</label>' + pills('bn', [[1, 'Air'], [1.33, 'Water (n = 1.33)']], S.bn) + '</div>' + canvas('cv-bt', 190) + '<div class="oc-out" id="o-bt"></div>'; },
    update: function () {
      var o = $('#o-bt'), X = ctx2d('cv-bt'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, win = 8, xc = W / 2, ppm = (W - 40) / (2 * win), k, px;
      var lA = 600e-9, dA = 0.5e-3, DA = 1, bA = lA * DA / dA, lB = S.bl * 1e-9 / S.bn, DB = S.bD, dB = 0.5e-3 * S.bd, bB = lB * DB / dB, ratio = bB / bA;
      function strip(y, h, nm, lam, D, d, lab, b) {
        g.fillStyle = '#000'; g.fillRect(xc - win * ppm, y, 2 * win * ppm, h);
        for (px = Math.round(xc - win * ppm); px < xc + win * ppm; px++) { var ym = (px + 0.5 - xc) / ppm * 1e-3, I = Math.pow(Math.cos(Math.PI * d * ym / (lam * D)), 2); g.fillStyle = hsl(nm, 50 * I); g.fillRect(px, y, 1, h); }
        g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#14213d'; g.fillText(lab, 6, y - 6);
        var x1 = xc, x2 = xc + b * 1e3 * ppm; if (x2 < xc + win * ppm) { line(g, x1, y + h + 8, x2, y + h + 8, '#e5484d', 2); line(g, x1, y + h + 4, x1, y + h + 12, '#e5484d', 2); line(g, x2, y + h + 4, x2, y + h + 12, '#e5484d', 2); g.fillStyle = '#e5484d'; g.textAlign = 'center'; g.fillText('β = ' + mm(b), Math.min(W - 44, Math.max(44, (x1 + x2) / 2)), y + h + 22); } else { g.fillStyle = '#e5484d'; g.textAlign = 'left'; g.fillText('β = ' + mm(b) + ' (beyond the ±8 mm window)', 6, y + h + 22); }
      }
      strip(26, 40, 600, lA, DA, dA, 'A (reference)', bA); strip(116, 40, S.bl, lB, DB, dB, 'B', bB);
      var same = Math.abs(ratio - 1) < 1e-9;
      o.innerHTML = '<div class="oc-eq">β<sub>A</sub> = λD/d = ' + mm(bA) + ' · B: λ′ = ' + S.bl + ' nm' + (S.bn > 1 ? ' / 1.33 = ' + f1(S.bl / S.bn) + ' nm (in water)' : '') + ', D′ = ' + f3(DB) + ' m, d′ = ' + f3(dB * 1e3) + ' mm → β<sub>B</sub> = <b>' + mm(bB) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">β<sub>B</sub> / β<sub>A</sub> = (λ′/λ)(D′/D)(d/d′) = ' + f3(lB / lA) + ' × ' + f3(DB / DA) + ' × ' + f3(dA / dB) + ' = <b>' + f3(ratio) + '</b>' + (same ? ': the fringe width does not change' : '') + '</div>' +
        '<p class="oc-why">' + (same ? 'D and d changed by the same factor, so D/d is unchanged: this is 2022-23 Q17 (both reduced to 1/3). The reason given there, “β ∝ d/D”, is false, because β = λD/d.' : 'Fringe width is proportional to λ and D and inversely proportional to d, not to d/D.') + ' The water option is enrichment, beyond CBSE 2025-26: the wavelength in water is λ/n, so every fringe width falls by the factor n. The colour shown stays that of the same frequency.</p>';
    }
  };

  /* 5 · single slit */
  SIM.sslit = {
    html: function () { return '<div class="oc-ctl"><label>Display</label>' + pills('sg', [[0, 'True brightness'], [1, 'Brightened to show the faint maxima']], S.sg, 'or') + '</div>' + slider('sl', 'wavelength λ (nm)', 400, 700, 10) + slider('sa', 'slit width a (mm)', 0.05, 0.5, 0.01) + slider('sD', 'screen distance D (m)', 0.5, 2.5, 0.1) + canvas('cv-ss', 270) + '<div class="oc-out" id="o-ss"></div>'; },
    update: function () {
      var o = $('#o-ss'), X = ctx2d('cv-ss'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, lam = S.sl * 1e-9, a = S.sa * 1e-3, D = S.sD, win = 20, x0 = 24, ppm = (W - 2 * x0) / (2 * win), xc = W / 2, px, ym, al, I, th = lam / a, wc = 2 * lam * D / a, m1 = lam * D / a;
      function Iof(y) { al = Math.PI * a * y * 1e-3 / (lam * D); return Math.abs(al) < 1e-9 ? 1 : Math.pow(Math.sin(al) / al, 2); }
      g.fillStyle = '#000'; g.fillRect(x0, 22, W - 2 * x0, 50);
      for (px = x0; px < W - x0; px++) { I = Iof((px + 0.5 - xc) / ppm); if (S.sg) I = Math.pow(I, 0.4); g.fillStyle = hsl(S.sl, 50 * I); g.fillRect(px, 22, 1, 50); }
      var gy0 = 90, gh = H - 120; line(g, x0, gy0 + gh, W - x0, gy0 + gh, '#8a93ad', 1); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); for (px = x0; px <= W - x0; px++) { var yy = gy0 + gh - Iof((px - xc) / ppm) * gh; if (px === x0) g.moveTo(px, yy); else g.lineTo(px, yy); } g.stroke();
      g.font = '10px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'center'; for (ym = -20; ym <= 20; ym += 10) { line(g, xc + ym * ppm, gy0 + gh, xc + ym * ppm, gy0 + gh + 4, '#5b6785', 1); g.fillText((ym > 0 ? '+' : '') + ym, xc + ym * ppm, gy0 + gh + 15); }
      g.fillText('y (mm)', W - 30, gy0 + gh + 28); g.fillText('screen', xc, 16);
      [-1, 1].forEach(function (sgn) { var mx = xc + sgn * m1 * 1e3 * ppm; if (Math.abs(m1 * 1e3) <= win) line(g, mx, 22, mx, gy0 + gh, '#e5484d', 1, [4, 3]); });
      if (m1 * 1e3 <= win) { arrow(g, xc, gy0 + 14, xc + m1 * 1e3 * ppm, gy0 + 14, '#e5484d', 1.5); arrow(g, xc, gy0 + 14, xc - m1 * 1e3 * ppm, gy0 + 14, '#e5484d', 1.5); g.fillStyle = '#e5484d'; g.textAlign = 'center'; g.fillText('central maximum: W = ' + mm(wc), xc, gy0 - 8); } else { g.fillStyle = '#e5484d'; g.textAlign = 'center'; g.fillText('first minima lie beyond the ±20 mm window', xc, gy0 + 28); }
      o.innerHTML = '<div class="oc-eq">First minimum: a sin θ = λ, θ ≈ λ/a = ' + sci(lam) + ' / ' + sci(a) + ' = <b>' + sci(th) + ' rad</b> · angular width of the central maximum 2λ/a = <b>' + sci(2 * th) + ' rad</b> (' + f2(2 * th / DEG) + '°)</div>' +
        '<div class="oc-eq" style="margin-top:6px">On the screen: W = 2λD/a = <b>' + mm(wc) + '</b> · first minima at ±' + mm(m1) + ' · each secondary maximum is λD/a = ' + mm(m1) + ' wide, half the central one.</div>' +
        '<p class="oc-why">Halve the slit width and the central maximum doubles; going from red to blue narrows it in the ratio of the wavelengths. In 2022-23 Q24 a 30 % smaller angular width means λ′ = 0.7 × 6000 Å = 4200 Å. The faint maxima (about 4.5 % and 1.6 % of the centre) are enrichment, beyond CBSE 2025-26; the syllabus asks for a qualitative treatment only. Small angles are assumed.</p>';
    }
  };

  /* 6 · polarisation (enrichment) */
  SIM.polar = {
    html: function () { var m = S.pm === 'malus'; return '<div class="oc-ctl"><label>Show</label>' + pills('pm', [['malus', 'Malus’ law (two Polaroids)'], ['brew', 'Brewster angle']], S.pm, 'or') + '</div>' + (m ? slider('pa', 'angle θ between the two pass axes (°)', 0, 90, 1) : slider('pn', 'refractive index n of the glass', 1.2, 2, 0.01) + slider('pi', 'angle of incidence i (°)', 10, 80, 0.1) + '<div class="oc-ctl"><label>Shortcut</label>' + pills('bset', [['go', 'Set i to the Brewster angle']], '', 'or') + '</div>') + canvas('cv-po', m ? 210 : 280) + '<div class="oc-out" id="o-po"></div>'; },
    update: function () {
      var o = $('#o-po'), X = ctx2d('cv-po'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, k;
      if (S.pm === 'malus') {
        var th = S.pa * DEG, cy = H * 0.45, xs = W * 0.1, xp = W * 0.34, xa = W * 0.62, xo = W * 0.88, L = 30, I1 = 50, I2 = 50 * Math.pow(Math.cos(th), 2);
        for (k = 0; k < 6; k++) { var an = k * Math.PI / 6; line(g, xs - 14 * Math.cos(an), cy - 14 * Math.sin(an), xs + 14 * Math.cos(an), cy + 14 * Math.sin(an), '#8a93ad', 1.5); }
        arrow(g, xs + 22, cy, xp - 12, cy, '#c9cfe0', 2); arrow(g, xp + 12, cy, xa - 12, cy, '#c9cfe0', 2); arrow(g, xa + 12, cy, xo - 24, cy, '#c9cfe0', 2);
        g.fillStyle = 'rgba(42,107,224,.12)'; g.strokeStyle = '#2a6be0'; g.lineWidth = 1.5; g.fillRect(xp - 8, cy - 45, 16, 90); g.strokeRect(xp - 8, cy - 45, 16, 90); for (k = -3; k <= 3; k++) line(g, xp + k * 2, cy - 40, xp + k * 2, cy + 40, '#2a6be0', 1);
        g.fillStyle = 'rgba(229,72,77,.12)'; g.strokeStyle = '#e5484d'; g.fillRect(xa - 8, cy - 45, 16, 90); g.strokeRect(xa - 8, cy - 45, 16, 90); var ux = Math.sin(th), uy = -Math.cos(th);
        line(g, xa - 38 * ux, cy - 38 * uy, xa + 38 * ux, cy + 38 * uy, '#e5484d', 2);
        g.font = '10px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#14213d'; g.fillText('unpolarised', xs, cy + 38); g.fillText('Polaroid 1', xp, cy + 62); g.fillText('(axis vertical)', xp, cy + 74); g.fillText('Polaroid 2', xa, cy + 62); g.fillText('(axis at θ)', xa, cy + 74);
        g.strokeStyle = g.fillStyle = '#2a6be0'; g.lineWidth = 2; arrow(g, (xp + xa) / 2, cy + L, (xp + xa) / 2, cy - L, '#2a6be0', 2); arrow(g, (xp + xa) / 2, cy - L, (xp + xa) / 2, cy + L, '#2a6be0', 2);
        var Lo = L * Math.cos(th); if (Lo > 2) { arrow(g, xo - Lo * ux, cy - Lo * uy, xo + Lo * ux, cy + Lo * uy, '#e5484d', 2); arrow(g, xo + Lo * ux, cy + Lo * uy, xo - Lo * ux, cy - Lo * uy, '#e5484d', 2); }
        g.fillStyle = '#5b6785'; g.fillText('I₀ = 100', xs, cy - 24); g.fillText('after 1: ' + f1(I1), (xp + xa) / 2, cy - 40); g.fillText('after 2: ' + f1(I2), xo, cy - 40);
        o.innerHTML = '<div class="oc-eq">I₀ = 100 (arbitrary units) → after Polaroid 1: I₀/2 = <b>' + f1(I1) + '</b> → after Polaroid 2: I = (I₀/2) cos²θ = 50 × cos²' + S.pa + '° = <b>' + f2(I2) + '</b></div><p class="oc-why">At θ = 0 the second Polaroid passes everything; at θ = 90° (crossed) it blocks everything. Arrows show the electric field: the amplitude falls by cos θ, so the intensity falls by cos²θ. Enrichment, beyond CBSE 2025-26.</p>';
      } else {
        var n = S.pn, i = S.pi * DEG, sr = Math.sin(i) / n, r = Math.asin(sr), yb = H * 0.5, ox = W * 0.5, Lr = Math.min(W * 0.4, H * 0.4), si = Math.sin(i), ci = Math.cos(i), iB = Math.atan(n), near = Math.abs(S.pi * DEG - iB) < 0.0009, between = Math.PI - i - r;
        g.fillStyle = 'rgba(42,107,224,.10)'; g.fillRect(0, yb, W, H - yb); line(g, 0, yb, W, yb, '#14213d', 2.5); line(g, ox, yb - 0.45 * H, ox, yb + 0.45 * H, '#8a93ad', 1, [4, 4]);
        g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#5b6785'; g.fillText('air', 8, 16); g.fillText('glass, n = ' + f2(n), 8, H - 8);
        arrow(g, ox - Lr * si, yb - Lr * ci, ox, yb, '#2a6be0', 2.5); arrow(g, ox, yb, ox + Lr * si, yb - Lr * ci, '#e5484d', 2.5); arrow(g, ox, yb, ox + Lr * sr, yb + Lr * Math.cos(r), '#1a8f5a', 2.5);
        g.font = '12px sans-serif'; g.fillStyle = '#2a6be0'; g.fillText('i', ox - 44 * Math.sin(i / 2) - 4, yb - 44 * Math.cos(i / 2)); g.fillStyle = '#1a8f5a'; g.fillText('r', ox + 40 * Math.sin(r / 2) + 6, yb + 46 * Math.cos(r / 2));
        g.strokeStyle = near ? '#1a8f5a' : '#8a93ad'; g.lineWidth = near ? 2.5 : 1.5; g.beginPath(); g.arc(ox, yb, 30, -(Math.PI / 2 - i), Math.PI / 2 - r); g.stroke();
        g.fillStyle = near ? '#1a8f5a' : '#5b6785'; g.font = 'bold 11px sans-serif'; g.textAlign = 'left'; g.fillText(f1(between / DEG) + '°', ox + 38, yb + 14);
        var px, py; if (near) { g.fillStyle = '#e5484d'; for (k = 1; k <= 3; k++) { px = ox + Lr * si * k / 4; py = yb - Lr * ci * k / 4; g.beginPath(); g.arc(px, py, 3.5, 0, 2 * Math.PI); g.fill(); g.beginPath(); g.arc(px, py, 6, 0, 2 * Math.PI); g.strokeStyle = '#e5484d'; g.lineWidth = 1; g.stroke(); } }
        g.textAlign = 'right'; g.fillStyle = near ? '#e5484d' : '#5b6785'; g.font = '11px sans-serif'; g.fillText(near ? 'reflected ray: fully plane polarised (dots: field ⟂ page)' : 'reflected ray: partly polarised', W - 8, 16);
        o.innerHTML = '<div class="oc-eq">Brewster angle: tan i_B = n = ' + f2(n) + ' → <b>i_B = ' + f2(iB / DEG) + '°</b> · here i = ' + f1(S.pi) + '°, sin r = sin i / n → r = ' + f2(r / DEG) + '° · angle between the reflected and refracted rays = 180° − i − r = <b>' + f1(between / DEG) + '°</b></div><p class="oc-why">' + (near ? 'At the Brewster angle i + r = 90°, so the reflected and refracted rays are at right angles and the reflected light is completely plane polarised.' : 'Move i towards the Brewster angle and watch the angle between the two rays reach 90°.') + ' Enrichment, beyond CBSE 2025-26.</p>';
      }
    }
  };

  /* custom pills */
  var CUSTOM = {
    pdset: function (v) { S.pd = +v; return rerender(); },
    bset: function () { S.pi = Math.round(Math.atan(S.pn) / DEG * 10) / 10; return rerender(); }
  };
  var RERENDER = ['hmode_none', 'ysh', 'pm'];

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Wave Optics';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY], pm = ANA ? ANA.papers.map(function (p) { return p.marks; }) : [];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Wave Optics asks you to picture light as a wave: wavefronts, interference in Young’s double slit and diffraction at a single slit. ' + (pm.length ? 'In the three CBSE sample papers it carried ' + pm.join(', ') + ' marks (see the Past papers tab for the optional questions). ' : '') + 'The syllabus wants the final expression for fringe width (no derivation) and only a qualitative treatment of diffraction. Polarisation and resolving power are not in the CBSE 2025-26 text and are marked enrichment here.</p>' +
      '<ol class="oc-steps"><li><b>Wavefronts and Huygens.</b> What a wavefront is, and how secondary wavelets give the next wavefront. Use the Huygens lab.</li>' +
      '<li><b>Reflection and refraction by wavefronts.</b> Prove i = r and sin i / sin r = v₁/v₂ with the construction.</li>' +
      '<li><b>Coherence and path difference.</b> Δ = nλ is bright, Δ = (n + ½)λ is dark. Use the path-difference lab.</li>' +
      '<li><b>Young’s double slit.</b> β = λD/d with every case of changing λ, D and d. Use the double-slit and fringe-width labs.</li>' +
      '<li><b>Single-slit diffraction.</b> The central maximum is 2λD/a wide, twice a secondary maximum. Use the diffraction lab.</li>' +
      '<li><b>Compare, then extras.</b> Interference against diffraction, then the intensity formula and the thin-sheet shift (JEE).</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['β = λD/d', 'fringe width in Young’s double slit'], ['Δ = nλ  or  (n + ½)λ', 'bright or dark'], ['W = 2λD/a', 'width of the central maximum, single slit'], ['sin i / sin r = v₁/v₂', 'Snell’s law from Huygens’ construction'], ['λ ∝ v, f fixed', 'in a new medium only v and λ change'], ['I = 4I₀cos²(φ/2)', 'two equal coherent sources (enrichment, beyond CBSE 2025-26)']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short questions and a proof</h3><p>The sample papers asked about the fringe width and intensity in Young’s double slit, the central maximum of a single slit, the differences between interference and diffraction, and once the Huygens proof of Snell’s law. Check the Papers tab for the exact questions.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Mostly double slit and single slit</h3><p>' + (ce ? 'JEE Main 2026 had ' + ce.n + ' questions on this chapter, ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Topics seen include ' + esc(ce.topics.join('; ')) + '.' : 'Practise fringe width, fringe shift with a thin sheet, intensity at a given path difference and single-slit minima.') + '</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 wording. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Typical sizes (to check an answer)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Quantity</th><th>Example value</th><th>From</th></tr>' +
      [['Fringe width', 'λ = 600 nm, d = 0.5 mm, D = 1 m gives 1.2 mm', 'β = λD/d'], ['Angular fringe width', 'λ = 600 nm and 0.1° gives d = 3.4 × 10⁻⁴ m', 'θ = λ/d, with 0.1° = 1.745 × 10⁻³ rad'], ['Central maximum (single slit)', 'λ = 600 nm, a = 0.2 mm, D = 1 m gives 6 mm', 'W = 2λD/a'], ['Intensity at Δ = λ/8, equal sources', '0.85 of the maximum', 'cos²(π/8) (enrichment)'], ['Intensity at Δ = λ/4, equal sources', '2I₀', '4I₀cos²(π/4) (enrichment)']].map(function (r) { return '<tr><td><b>' + tx(r[0]) + '</b></td><td>' + tx(r[1]) + '</td><td>' + tx(r[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['c', '3 × 10⁸ m/s'], ['1 nm', '10⁻⁹ m'], ['1 Å', '10⁻¹⁰ m'], ['visible λ', 'about 400 nm to 700 nm']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 10 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Unit VI Optics (Chapters 9 and 10 together); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 10 per paper, counting the main options only (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Wave Optics questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 10 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b>' + (r.opt ? '<br><span class="oc-small">option</span>' : '') + '</td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Where a question is split between chapters only the Chapter 10 marks are counted (2022-23 Q33 also has a prism part for Chapter 9). 2023-24 Q31 is a Chapter 10 question only as the alternative option. No sample paper from these three years asked about polarisation or resolving power. The 2021-22 Term 2 paper did contain questions on this chapter, but it is not tagged here: the tagging covers the three CBSE sample papers 2022-23 to 2024-25, and the 2025-26 paper continues the 2024-25 scheme.</p>';
    html += '<h3 class="oc-sub">🔁 What came up in these papers</h3><ul class="oc-list">' +
      [['Young’s double slit: path difference and intensity, fringe width, the dark fringe with two wavelengths', '2022-23 Q10 and Q17, 2023-24 Q31 (option), 2024-25 Q18.'], ['Single slit: angular width and the central maximum', '2022-23 Q24 and Q33.'], ['Interference against diffraction, and where diffraction occurs', '2022-23 Q33 (option), 2023-24 Q31 (option), 2024-25 Q4 and Q10.'], ['Wavefront against ray, and Huygens’ proof of Snell’s law', '2023-24 Q31 (option).']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Wave Optics across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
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
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Short numericals and short proofs: most marks come from careful use of three formulas and a clean diagram.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['A wavefront (a surface of constant phase), how it differs from a ray, and Huygens’ principle.', 'Huygens’ construction for reflection and refraction, ending in i = r and sin i / sin r = v₁/v₂.', 'Coherent sources and why two bulbs give no sustained fringes.', 'Path difference for bright and dark fringes, and β = λD/d with how it changes with λ, D and d.', 'Single slit: a sin θ = λ for the first minimum, central maximum 2λ/a in angle and 2λD/a on the screen, twice a secondary maximum.', 'Two differences between an interference pattern and a diffraction pattern.'].map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For a Huygens proof, draw the surface, the incident wavefront AB, the wavelet from A and the tangent CE, and state which medium is denser.', 'Convert degrees to radians before using θ = λ/d, and wavelength units (nm, Å) to metres.', 'Write the formula first (β = λD/d), then substitute with units.', 'Give two differences when two are asked: equal fringe widths against a wide central maximum, and two sources against a continuous family of wavelets.', 'For a ratio question, say which quantities stay fixed: if D and d change by the same factor, β does not change.'].map(function (t) { return '<li>✅ ' + tx(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Thin sheet over a slit: shift = (n − 1)tD/d towards that slit (enrichment, beyond CBSE 2025-26).', 'Intensity at a point: I = I_max cos²(φ/2) with φ = 2πΔ/λ, for equal sources (enrichment).', 'Single slit: minima at a sin θ = mλ, so the separation between minima is λD/a.', 'Apparatus in a liquid: use λ/n for the wavelength.'].map(function (t) { return '<li>⚡ ' + tx(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A four-day plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 and 2: wavefronts and the Huygens proofs. Draw both constructions from memory three times. Huygens lab.'], ['Day 2', 'Topics 3 and 4: path difference, bright and dark fringes and β = λD/d. Double-slit and fringe-width labs. Ten numericals.'], ['Day 3', 'Topics 6 and 7: single slit and the comparison with interference. Diffraction lab. 2022-23 Q24 and Q33.'], ['Day 4', 'Topic 5 (intensity and thin sheet, for JEE and the sample-paper intensity questions), then the Past papers tab. Skip topics 8 and 9 (enrichment) if short of time.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + tx(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (RERENDER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    if (k === 'pd') $$('[data-pill="pdset"]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === S.pd)); });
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
