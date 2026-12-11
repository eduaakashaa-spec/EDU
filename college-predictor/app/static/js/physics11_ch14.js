/* Physics Studio (Class 11) · Chapter 14 · Waves (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: R = 8.314 J/(mol K), 0 °C = 273.15 K, speed of sound in air at 0 °C = 331.3 m/s (from √(γRT/M) with γ = 1.40, M = 28.96 g/mol).
   Gases use ideal-gas teaching values of γ and M. A travelling wave is written the NCERT way, y = a sin(kx − ωt + φ). Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var RG = 8.314, T0K = 273.15, PI = Math.PI;
  var CH = { n: 14, title: 'Waves', bank: 'Waves', rer: ['smode'] };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  var tex = function (s) { return window.ocTex ? window.ocTex(s) : esc(s); };

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'types', icon: '🌊', name: 'Waves: transverse and longitudinal',
      idea: 'A wave carries energy and a pattern of disturbance from one place to another without carrying the matter itself. Each bit of the medium only oscillates about its own mean position. If it oscillates across the direction the wave travels, the wave is transverse; if it oscillates along that direction, the wave is longitudinal.',
      f: [['Transverse: oscillation ⟂ direction of travel', 'crests and troughs; needs a medium that resists a change of shape (shear), such as a string or a solid'], ['Longitudinal: oscillation ∥ direction of travel', 'compressions and rarefactions; needs a medium that resists a change of volume (bulk), so it travels in solids, liquids and gases'], ['v = ν λ', 'true for every kind of wave'], ['Mechanical waves need a medium', 'sound, waves on strings and water waves; electromagnetic waves do not, and travel through vacuum at c = 3 × 10⁸ m/s']],
      rules: [['Transverse mechanical waves travel only in solids and on strings; longitudinal waves travel in solids, liquids and gases', 'Fluids have no shear strength, so they cannot pass a transverse wave on through their bulk. Waves on a water surface are a mix of both kinds.'],
        ['Sound in air is longitudinal', 'In a solid, sound can travel as both longitudinal and transverse waves, and the two have different speeds.'],
        ['A wave moves energy, not matter', 'A leaf on a pond bobs up and down as the ripple passes; it is not carried to the bank.'],
        ['The speed of a mechanical wave is fixed by the medium, not by the source', 'The source fixes the frequency. So when a wave enters a new medium, ν stays the same while v and λ change.']],
      hooks: [['“Transverse goes across, longitudinal goes along”', 'The direction of the particle’s oscillation compared with the wave’s travel.'], ['“Source sets the frequency, medium sets the speed”', 'Wavelength is whatever is left: λ = v/ν.']],
      mist: ['Saying the particles of the medium travel with the wave.', 'Saying transverse mechanical waves can travel through a gas.', 'Changing the frequency when a wave passes from one medium to another.'],
      board: 'Define a wave; distinguish transverse and longitudinal waves with examples; say which kind is possible in solids, liquids and gases and why (NCERT Example 14.1 style); 1 to 2 marks.', jee: 'Mostly a background idea: identifying the type of wave and what stays fixed (frequency) when the medium changes.', sim: 'travel' },
    { id: 'relation', icon: '📝', name: 'Displacement relation of a progressive wave',
      idea: 'A travelling (progressive) sine wave is described by one function of position and time. At a fixed time it is a sine curve in space; at a fixed place it is a simple harmonic motion in time. The sign between the kx and ωt terms tells you which way the wave is going.',
      f: [['y(x, t) = a sin(kx − ωt + φ)', 'wave travelling in the +x direction; a is the amplitude, (kx − ωt + φ) the phase, φ the initial phase'], ['y(x, t) = a sin(kx + ωt + φ)', 'wave travelling in the −x direction'], ['k = 2π / λ', 'angular wave number (propagation constant), rad/m'], ['ω = 2π / T = 2πν', 'angular frequency, rad/s'], ['v = ω / k = ν λ = λ / T', 'wave speed: the speed of a point of fixed phase'], ['Phase difference = (2π / λ) × path difference', 'between two points Δx apart at the same instant; and 2π Δt / T between two instants at the same place']],
      rules: [['Opposite signs for kx and ωt: the wave goes towards +x. Same signs: towards −x', 'y = a sin(ωt − kx) also travels towards +x; what matters is that the two terms have opposite signs.'],
        ['Read k from the number multiplying x and ω from the number multiplying t', 'Then λ = 2π/k, ν = ω/2π and v = ω/k. Do not read λ or T directly from the equation.'],
        ['Any function of (x − vt) is a wave travelling towards +x; any function of (x + vt) travels towards −x', 'It does not have to be a sine. A function such as x² − (vt)² is not a travelling wave.'],
        ['Two points one wavelength apart are in phase; half a wavelength apart they are opposite', 'A path difference of λ is a phase difference of 2π.']],
      hooks: [['“Minus moves it forward, plus moves it back”', 'kx − ωt travels to +x; kx + ωt travels to −x.'], ['“k counts radians per metre, ω counts radians per second”', 'Divide them and you get metres per second: v = ω/k.']],
      mist: ['Reading the wavelength as the number in front of x; that number is k = 2π/λ.', 'Getting the direction of travel from the sign of only one term.', 'Mixing cm and m when x is given in cm in the equation.'],
      board: 'From an equation such as y = 0.005 sin(80.0x − 3.0t), find the amplitude, wavelength, period, frequency and the displacement at a given x and t (NCERT Example 14.2); write the equation of a wave from its given properties; 3 marks.', jee: 'Extracting v, λ and ν from an equation, direction of travel, phase difference between two points or two instants, and checking which of several functions can represent a travelling wave.', sim: 'travel' },
    { id: 'params', icon: '📏', name: 'Wave speed and particle velocity',
      idea: 'Two different speeds live in every wave. The wave speed is how fast the pattern moves along; it is constant in a given medium. The particle velocity is how fast a bit of the medium moves in its own oscillation; it changes all the time and is greatest as the particle passes its mean position.',
      f: [['v = ν λ', 'wave speed; fixed by the medium'], ['v_p = ∂y/∂t = −ω a cos(kx − ωt + φ)', 'particle velocity at position x and time t'], ['v_p(max) = ω a', 'maximum particle speed, at the mean position'], ['a_p(max) = ω² a', 'maximum particle acceleration, at the extreme positions'], ['v_p = −v × (slope ∂y/∂x)', 'particle velocity from the slope of the wave shape (JEE)'], ['v_p(max) / v = k a = 2π a / λ', 'ratio of maximum particle speed to wave speed']],
      rules: [['Wave speed is constant in a uniform medium; particle velocity varies simple harmonically', 'The two are in different directions for a transverse wave: the wave runs along the string while the particles move across it.'],
        ['For a wave moving to the right, a particle on the rising slope ahead of a crest is moving up', 'Use v_p = −v × slope: where the slope is negative, the particle moves up.'],
        ['Particles at a crest or a trough are momentarily at rest; particles at the mean position are fastest', 'The same as in any SHM.'],
        ['Changing the amplitude changes the particle speed but not the wave speed', 'For small amplitudes, where the medium behaves linearly.']],
      hooks: [['“The wave travels, the particles only wiggle”', 'v = νλ for the wave; ωa is the most a particle can do.'], ['“Particle velocity = minus wave velocity times slope”', 'Gives the direction of motion of any point on a snapshot.']],
      mist: ['Using v = νλ for the speed of a particle of the medium.', 'Saying a particle at the crest has the greatest speed.', 'Forgetting that the particle velocity of a longitudinal wave is along the direction of travel.'],
      board: 'Distinguish wave velocity and particle velocity; find the maximum particle speed and compare it with the wave speed for a given wave equation; 2 to 3 marks.', jee: 'Direction of motion of a marked particle on a snapshot, ratio of particle speed to wave speed, and slope-based questions.', sim: 'travel' },
    { id: 'string', icon: '🎸', name: 'Speed of a wave on a stretched string',
      idea: 'A pulse on a string runs faster when the string is tighter and slower when the string is heavier. The speed depends only on the tension and on the mass of each metre of string, not on how hard or how often you shake it.',
      f: [['v = √(T / μ)', 'T is the tension in N, μ the mass per unit length in kg/m'], ['μ = m / L', 'linear mass density; for a wire of density ρ and cross-section A, μ = ρA'], ['v = √(T / (ρ A))', 'in terms of the density and cross-section of the wire'], ['T = μ v²', 'tension needed for a given wave speed'], ['Hanging rope: v = √(g x)', 'at height x above the free lower end, because the tension there is the weight below (JEE)']],
      rules: [['The speed does not depend on the frequency or the amplitude of the wave', 'Shake the string faster and the wavelength gets shorter; the speed stays the same.'],
        ['Four times the tension doubles the speed; four times the mass per metre halves it', 'v ∝ √T and v ∝ 1/√μ.'],
        ['Use the mass per unit length, not the total mass', 'A 5 g wire 0.72 m long has μ = 6.9 × 10⁻³ kg/m. At 60 N the speed is about 93 m/s (NCERT Example 14.3).'],
        ['In a uniform string under uniform tension the speed is the same everywhere', 'In a rope hanging under its own weight the tension, and so the speed, increases towards the top.']],
      hooks: [['“Tight is fast, heavy is slow”', 'v = √(T/μ).'], ['“Tension over mu, under the root”', 'The same shape as √(stiffness ÷ inertia) for every wave speed.']],
      mist: ['Using the total mass of the string in place of the mass per unit length.', 'Leaving the mass in grams or the length in cm.', 'Confusing the tension T with the period T in the same problem.'],
      board: 'State the formula for the speed of a transverse wave on a stretched string and the factors it depends on (dimensional derivation); numerical such as NCERT Example 14.3; 2 to 3 marks.', jee: 'Speed and time of travel of a pulse on a string or a hanging rope, strings joined together, and the effect of changing tension or thickness.', sim: 'speed' },
    { id: 'sound', icon: '🔊', name: 'Speed of sound: Newton’s formula and the Laplace correction',
      idea: 'Sound is a longitudinal wave of compressions and rarefactions. Its speed depends on how stiff the medium is against squeezing and on how dense it is. Newton assumed the squeezing happens at constant temperature and got a value about 15 % too low. Laplace pointed out that the changes are too quick for heat to flow, so they are adiabatic, and that fixed the answer.',
      f: [['v = √(B / ρ)', 'longitudinal wave in a fluid; B is the bulk modulus, ρ the density'], ['v = √(Y / ρ)', 'longitudinal wave in a solid bar; Y is Young’s modulus'], ['Newton: v = √(P / ρ)', 'isothermal assumption (B = P); gives about 280 m/s for air at STP'], ['Laplace: v = √(γ P / ρ)', 'adiabatic (B = γP); gives about 331 m/s for air at STP, with γ = 7/5'], ['v = √(γ R T / M)', 'for an ideal gas; T in kelvin, M the molar mass in kg/mol'], ['v_t ≈ v₀ + 0.61 t', 'for air, t in °C: about 0.61 m/s more for each degree']],
      rules: [['The speed of sound in a gas depends on temperature, not on pressure', 'At a fixed temperature P/ρ is constant, so changing the pressure alone changes nothing. v ∝ √T (in kelvin).'],
        ['Sound is fastest in solids, slower in liquids, slowest in gases', 'Solids and liquids are denser, but they are far harder to compress, and the stiffness wins.'],
        ['Sound travels faster in moist air than in dry air', 'Water vapour is lighter than dry air, so humidity lowers the density.'],
        ['Lighter gases carry sound faster', 'v ∝ 1/√M at the same temperature: sound in hydrogen is nearly four times as fast as in air.']],
      hooks: [['“Newton was slow, Laplace added gamma”', '√(P/ρ) gives 280 m/s; √(γP/ρ) gives 331 m/s.'], ['“Sound cares about temperature, not pressure”', 'v ∝ √T.'], ['“Root of stiffness over density”', 'B, Y or γP on top; ρ below.']],
      mist: ['Using the temperature in °C in v ∝ √T; it must be in kelvin.', 'Saying sound travels faster at higher pressure.', 'Writing Newton’s formula as correct without the Laplace correction.', 'Using M in g/mol in √(γRT/M).'],
      board: 'Newton’s formula for the speed of sound in a gas, why it fails, and the Laplace correction; estimate the speed of sound in air at STP (NCERT Example 14.4); effect of temperature, pressure and humidity; 3 to 5 marks.', jee: 'Ratio of speeds in two gases or at two temperatures, the temperature at which the speed doubles, and the speed in solids and liquids from the modulus.', sim: 'speed' },
    { id: 'super', icon: '➕', name: 'Principle of superposition and interference',
      idea: 'When two waves meet, the displacement at each point is simply the sum of the two separate displacements. The waves pass through each other unchanged. Two waves of the same frequency and wavelength add up to a single wave whose amplitude depends on how far out of step they are.',
      f: [['y = y₁ + y₂', 'principle of superposition: displacements add algebraically'], ['y = 2a cos(φ/2) sin(kx − ωt + φ/2)', 'two equal waves of amplitude a with phase difference φ'], ['A = 2a cos(φ/2)', 'amplitude of the resultant of two equal waves'], ['A = √(a₁² + a₂² + 2 a₁ a₂ cos φ)', 'two waves of unequal amplitude'], ['Constructive: φ = 2nπ, path difference = nλ', 'amplitude a₁ + a₂'], ['Destructive: φ = (2n + 1)π, path difference = (n + ½)λ', 'amplitude |a₁ − a₂|; zero if the amplitudes are equal']],
      rules: [['In phase, the amplitudes add; exactly out of phase, they subtract', 'For any other phase difference use A² = a₁² + a₂² + 2a₁a₂ cos φ.'],
        ['The resultant has the same frequency and wavelength as the two waves', 'Only its amplitude and its phase are new. The new initial phase is φ/2 for equal amplitudes.'],
        ['Two pulses that cancel for an instant have not lost their energy', 'At that instant the string is flat but moving: the energy is all kinetic, and the pulses reappear.'],
        ['Superposition holds for small amplitudes', 'For very large disturbances the medium is no longer linear and the displacements do not simply add.']],
      hooks: [['“In step add, out of step subtract”', 'φ = 0 gives a₁ + a₂; φ = π gives |a₁ − a₂|.'], ['“Path difference λ is phase difference 2π”', 'Whole wavelengths build up, half wavelengths cancel.']],
      mist: ['Adding the amplitudes directly whatever the phase difference.', 'Using the phase difference in degrees inside a formula written for radians.', 'Saying energy is destroyed when two waves cancel at a point.'],
      board: 'State the principle of superposition; obtain the resultant of two waves of the same amplitude and frequency differing in phase by φ, and the conditions for constructive and destructive interference; 3 marks.', jee: 'Resultant amplitude for a given phase or path difference, ratio of maximum to minimum amplitude, and phase difference from path difference.', sim: 'super' },
    { id: 'reflect', icon: '↩️', name: 'Reflection of waves and standing waves',
      idea: 'A wave that meets a boundary is reflected. At a rigid end the reflected wave comes back upside down; at a free end it comes back the same way up. When the reflected wave meets the incoming one, the two can add up to a standing wave: a pattern that does not travel, with fixed points that never move (nodes) and points that move the most (antinodes).',
      f: [['Rigid boundary: y_r = −a sin(kx + ωt)', 'incident y_i = a sin(kx − ωt); reflected with a phase change of π'], ['Open (free) boundary: y_r = a sin(kx + ωt)', 'reflected with no phase change'], ['y(x, t) = 2a sin kx cos ωt', 'standing wave from two equal waves travelling in opposite directions'], ['Nodes: x = n λ / 2', 'n = 0, 1, 2, …; the amplitude is zero'], ['Antinodes: x = (n + ½) λ / 2', 'the amplitude is the largest, 2a'], ['Node to next node = λ / 2; node to next antinode = λ / 4', 'the spacings to remember']],
      rules: [['A rigid end is always a node; a free end is always an antinode', 'A string tied to a wall has a node at the wall. The open end of a pipe is a displacement antinode.'],
        ['Reflection at a rigid boundary reverses the wave (phase change π); at a free boundary it does not', 'A crest comes back as a trough from a fixed end, and as a crest from a free end.'],
        ['In a standing wave all particles between two neighbouring nodes move in phase', 'Particles on opposite sides of a node are exactly out of phase. In a travelling wave the phase changes steadily from point to point.'],
        ['A standing wave does not carry energy along the string', 'Energy is trapped between the nodes and only swings between kinetic and potential.']],
      hooks: [['“Fixed end flips, free end keeps”', 'Phase change π at a rigid boundary, none at an open one.'], ['“Nodes: no motion. Antinodes: all the motion”', 'Half a wavelength from node to node.']],
      mist: ['Taking the distance between two neighbouring nodes as a full wavelength; it is λ/2.', 'Writing a standing wave as a function of (kx − ωt): the x and t parts must be separate factors.', 'Saying all particles in a standing wave have the same amplitude.'],
      board: 'Reflection at a rigid and at an open boundary with the phase change; derive the standing-wave equation and the positions of nodes and antinodes; differences between travelling and standing waves; 3 to 5 marks.', jee: 'Identifying a standing wave from its equation, node and antinode positions, phase relations between particles, amplitude at a given point (2a sin kx).', sim: 'standing' },
    { id: 'modes', icon: '🎶', name: 'Normal modes: strings and air columns',
      idea: 'A string fixed at both ends or the air in a pipe can only hold standing waves that fit its length, so only certain frequencies are allowed. The lowest is the fundamental; the others are whole-number multiples of it. A pipe closed at one end is special: it can sound only the odd multiples.',
      f: [['String fixed at both ends: ν_n = n v / (2L)', 'n = 1, 2, 3, …; λ_n = 2L/n; all harmonics'], ['Fundamental of a string: ν₁ = (1 / 2L) √(T / μ)', 'the laws of stretched strings: ν ∝ 1/L, ν ∝ √T, ν ∝ 1/√μ'], ['Open pipe (both ends open): ν_n = n v / (2L)', 'n = 1, 2, 3, …; all harmonics'], ['Closed pipe (one end closed): ν = (2n − 1) v / (4L)', 'n = 1, 2, 3, …; only odd harmonics: ν₁, 3ν₁, 5ν₁, …'], ['Fundamental of a closed pipe = v / (4L)', 'half the fundamental of an open pipe of the same length'], ['Resonance tube: v = 2ν (l₂ − l₁)', 'l₁ and l₂ are the first two resonance lengths; the end correction cancels (JEE and practical)']],
      rules: [['The nth harmonic has frequency nν₁; the first overtone is the next allowed frequency above the fundamental', 'For a string or an open pipe the first overtone is the 2nd harmonic. For a closed pipe it is the 3rd harmonic.'],
        ['A closed pipe sounds only odd harmonics', 'The closed end must be a displacement node and the open end an antinode, so the pipe holds an odd number of quarter wavelengths.'],
        ['An open pipe sounds an octave above a closed pipe of the same length', 'v/2L against v/4L. Closing one end of an open pipe halves its fundamental.'],
        ['Displacement nodes are pressure antinodes, and the other way round', 'At the closed end the air cannot move but the pressure changes the most; at the open end the pressure stays at atmospheric.']],
      hooks: [['“String and open pipe: halves fit. Closed pipe: odd quarters fit”', 'L = nλ/2, or L = (2n − 1)λ/4.'], ['“Closed pipe is odd”', 'Only 1, 3, 5, … times the fundamental.'], ['“Long, loose and heavy means low”', 'ν₁ = (1/2L)√(T/μ).']],
      mist: ['Mixing up harmonics and overtones: the 2nd overtone of a closed pipe is its 5th harmonic.', 'Using v/2L for a pipe closed at one end.', 'Using the speed of sound in the formula for a string, or the string’s wave speed for the air column.', 'Forgetting that the sound heard in air from a string has the string’s frequency but the wavelength set by the speed of sound in air.'],
      board: 'Normal modes of a stretched string and of open and closed pipes with diagrams of the first three modes; show that a closed pipe has only odd harmonics; numericals on fundamental frequency and resonance (NCERT Example 14.5 style); 3 to 5 marks.', jee: 'Harmonics and overtones of strings and pipes, a pipe and a string in resonance, resonance-tube experiment, effect of changing tension, length or temperature on the frequency.', sim: 'pipes' },
    { id: 'beats', icon: '🥁', name: 'Beats',
      idea: 'Sound two notes of nearly the same frequency together and you hear one note that grows louder and softer at a steady rate. These regular rises and falls are beats. The number of beats each second equals the difference between the two frequencies.',
      f: [['ν_beat = |ν₁ − ν₂|', 'number of beats per second'], ['s = 2a cos(ω_b t) cos(ω_a t)', 'sum of two equal waves s₁ = a cos ω₁t and s₂ = a cos ω₂t at a point'], ['ω_a = (ω₁ + ω₂) / 2', 'the average angular frequency: the pitch you hear'], ['ω_b = (ω₁ − ω₂) / 2', 'the slow factor; the loudness peaks twice in each of its cycles, so the beat frequency is ν₁ − ν₂'], ['Beat period = 1 / |ν₁ − ν₂|', 'time between two loud moments']],
      rules: [['Beat frequency is the difference of the two frequencies, not half the difference', 'The amplitude factor has frequency (ν₁ − ν₂)/2, but the ear hears a maximum at each crest and each trough of it.'],
        ['Beats are heard clearly only when the two frequencies are close', 'If they differ by more than about 10 Hz the ear cannot follow the separate beats.'],
        ['Loading a tuning fork with wax lowers its frequency; filing its prongs raises it', 'This is how you decide whether the unknown fork is above or below the known one: load it and see whether the beats become fewer or more.'],
        ['Zero beats means the two frequencies are equal', 'Musicians tune an instrument by adjusting until the beats disappear.']],
      hooks: [['“Beats count the difference”', 'ν_beat = |ν₁ − ν₂|.'], ['“Wax lowers, filing raises”', 'Extra mass slows a fork; less mass speeds it up.']],
      mist: ['Giving the beat frequency as (ν₁ − ν₂)/2.', 'Giving two possible answers for the unknown frequency without using the wax or filing clue to choose.', 'Calling beats interference in space; beats are a variation in time at one place.'],
      board: 'Explain how beats are formed and show that the beat frequency is ν₁ − ν₂; numerical on finding an unknown frequency, including the effect of tightening a string or loading a fork (NCERT Example 14.6); 3 marks.', jee: 'Unknown frequency from beat counts before and after loading or filing, beats between two strings or two pipes when the tension, length or temperature changes slightly.', sim: 'beats' },
    { id: 'energy', icon: '💡', name: 'Energy, intensity and practical extras (JEE)',
      idea: 'A wave carries energy at a rate that goes as the square of its amplitude and the square of its frequency. These results sit just beyond the NCERT text but appear in JEE Main, along with the end correction of pipes. The Doppler effect is no longer in the Class 11 NCERT chapter or the JEE Main syllabus.',
      f: [['P = ½ μ ω² a² v', 'average power carried by a wave on a string'], ['I = 2π² ν² a² ρ v', 'intensity (power per unit area) of a sound wave; I ∝ a² ν²'], ['I ∝ a²', 'for a fixed frequency and medium'], ['I = I₁ + I₂ + 2 √(I₁ I₂) cos φ', 'intensity where two coherent waves overlap'], ['I_max / I_min = (a₁ + a₂)² / (a₁ − a₂)²', 'ratio of the greatest to the least intensity'], ['End correction e ≈ 0.6 r', 'effective length is L + e for a closed pipe and L + 2e for an open pipe of radius r']],
      rules: [['Double the amplitude, four times the intensity', 'I ∝ a². Two equal waves in phase give four times the intensity of one, not twice.'],
        ['For a point source the intensity falls as 1/r² and the amplitude as 1/r', 'For a line source the intensity falls as 1/r.'],
        ['The antinode of a real pipe lies a little outside the open end', 'So the measured resonance lengths are slightly shorter than the simple formula gives; using l₂ − l₁ removes the error.'],
        ['Interference redistributes energy; it does not create or destroy it', 'The average over bright and quiet places is still I₁ + I₂.']],
      hooks: [['“Intensity is amplitude squared”', 'I ∝ a².'], ['“Two in step make four”', 'Equal waves in phase: amplitude doubles, intensity quadruples.']],
      mist: ['Adding intensities when the question needs amplitudes added first (coherent waves in phase).', 'Taking I ∝ a instead of a².', 'Ignoring the end correction when the question gives the radius of the pipe.'],
      board: 'Not part of the Class 11 NCERT text. Your school paper may still ask why loudness depends on amplitude; check with your teacher. The Doppler effect has been removed from the chapter.', jee: 'Ratio of intensities from the ratio of amplitudes, I_max/I_min in interference, power transmitted on a string, and end correction in resonance-tube questions.', sim: 'super' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'travel', icon: '🌊', title: 'Travelling wave lab', desc: 'Set amplitude, wavelength and frequency and send the wave either way. Watch one particle of the medium: it only moves up and down while the pattern moves along.' },
    { id: 'speed', icon: '🎸', title: 'Wave speed: string and sound', desc: 'Speed on a stretched string from tension and mass per metre, or the speed of sound in a gas with Newton’s formula against the Laplace correction.' },
    { id: 'super', icon: '➕', title: 'Superposition of two waves', desc: 'Add two waves of the same frequency with a phase difference you choose. See the resultant amplitude go from the sum to the difference.' },
    { id: 'standing', icon: '🪢', title: 'Standing waves on a string', desc: 'Pick the harmonic of a string fixed at both ends. Nodes, antinodes, wavelength and frequency from the length, tension and mass per metre.' },
    { id: 'pipes', icon: '🎶', title: 'Organ pipes', desc: 'Open and closed pipes: the allowed standing waves, which harmonics are missing in a closed pipe, and how temperature shifts the note.' },
    { id: 'beats', icon: '🥁', title: 'Beats', desc: 'Two notes close in frequency. See the loudness rise and fall and count the beats in one second.' }
  ];
  var GAS = { air: ['Air', 1.40, 28.96], he: ['Helium', 1.667, 4.003], h2: ['Hydrogen', 1.41, 2.016], co2: ['Carbon dioxide', 1.30, 44.01] };
  var S = { ta: 3, tl: 2, tf: 0.5, tdir: 1, smode: 'string', sT: 60, smu: 7, sgas: 'air', stc: 0, pa1: 3, pa2: 3, pph: 60, gL: 1, gT: 60, gmu: 5, gn: 2, ptype: 'open', oL: 0.5, on: 1, otc: 20, bf1: 256, bf2: 252 };
  var state = { tab: 'start', topic: 'types', sim: 'travel' }, raf = 0, last = 0, clock = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function label(g, txt, x, y, col, al) { g.fillStyle = col || '#5b6785'; g.font = '11px sans-serif'; g.textAlign = al || 'center'; g.fillText(txt, x, y); }
  function curve(g, f, n, col, wd) { g.strokeStyle = col; g.lineWidth = wd || 2; g.beginPath(); for (var i = 0; i <= n; i++) { var p = f(i / n); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.stroke(); }
  function vsound(tc, gas) { var q = GAS[gas || 'air']; return Math.sqrt(q[1] * RG * (tc + T0K) / (q[2] * 1e-3)); }
  /* one animation loop for every simulation that has a draw(t, dt) method; it stops when the tab or the simulation has no animation */
  function loop(ts) {
    var s = SIM[state.sim];
    if (state.tab !== 'sims' || !s || !s.draw) { raf = 0; last = 0; return; }
    var dt = last ? Math.min(0.05, Math.max(0, (ts - last) / 1000)) : 0; last = ts; clock += dt;
    s.draw(clock, dt);
    raf = requestAnimationFrame(loop);
  }
  function play() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  var SIM = {};

  /* 1 · travelling wave y = a sin(kx ∓ ωt); the window shows 8 m of the medium */
  SIM.travel = {
    html: function () { return '<div class="oc-ctl"><label>Direction of travel</label>' + pills('tdir', [[1, 'Towards +x (kx − ωt)'], [-1, 'Towards −x (kx + ωt)']], S.tdir, 'or') + '</div>' + slider('ta', 'amplitude a (cm)', 1, 5, 0.5) + slider('tl', 'wavelength λ (m)', 0.5, 4, 0.1) + slider('tf', 'frequency ν (Hz)', 0.2, 2, 0.1) + canvas('cv-t', 230) + '<div class="oc-out" id="o-t"></div>'; },
    update: function () {
      var o = $('#o-t'); if (!o) return; var a = S.ta / 100, k = 2 * PI / S.tl, w = 2 * PI * S.tf, v = S.tf * S.tl;
      o.innerHTML = '<div class="oc-eq">k = 2π/λ = ' + sci(k) + ' rad/m · ω = 2πν = ' + sci(w) + ' rad/s · T = 1/ν = ' + sci(1 / S.tf) + ' s · wave speed v = νλ = ω/k = <b>' + sci(v) + ' m/s</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">y(x, t) = ' + sci(a) + ' sin(' + sci(k) + ' x ' + (S.tdir > 0 ? '−' : '+') + ' ' + sci(w) + ' t) m · maximum particle speed ωa = <b>' + sci(w * a) + ' m/s</b> · ratio ωa/v = ka = ' + sci(k * a) + '</div>' +
        '<div class="oc-good">The orange particle at x = 3 m only moves up and down, in simple harmonic motion, while the crest marker travels ' + (S.tdir > 0 ? 'to the right' : 'to the left') + ' at v. One wavelength passes any point in one period. Changing the amplitude changes the particle speed, not the wave speed.</div>' +
        '<p class="oc-small">In a real medium the speed is fixed by the medium, so raising ν would shorten λ. Here the two sliders are independent so that you can see v = νλ. The amplitude is drawn enlarged.</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-t'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 30, xw = W - 50, ym = H / 2 + 6, sc = (H / 2 - 40) / 5, k = 2 * PI / S.tl, w = 2 * PI * S.tf, d = S.tdir, a = S.ta, i;
      g.strokeStyle = '#d9d2c0'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ym); g.lineTo(x0 + xw, ym); g.stroke(); for (i = 0; i <= 8; i++) label(g, i + ' m', x0 + i * xw / 8, H - 6);
      curve(g, function (u) { return [x0 + u * xw, ym - a * sc * Math.sin(k * 8 * u - d * w * t)]; }, 320, '#2a6be0', 2.6);
      var v = S.tf * S.tl, xc = ((S.tl / 4 + d * v * t) % S.tl + S.tl) % S.tl;
      for (; xc <= 8; xc += S.tl) { var X = x0 + xc / 8 * xw; g.fillStyle = '#e5484d'; g.beginPath(); g.moveTo(X, ym - a * sc - 6); g.lineTo(X - 6, ym - a * sc - 18); g.lineTo(X + 6, ym - a * sc - 18); g.closePath(); g.fill(); }
      var xp = 3, yp = a * Math.sin(k * xp - d * w * t), vp = -d * w * a * Math.cos(k * xp - d * w * t), XP = x0 + xp / 8 * xw;
      g.strokeStyle = '#ff6b0a'; g.setLineDash([3, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(XP, ym - 5 * sc); g.lineTo(XP, ym + 5 * sc); g.stroke(); g.setLineDash([]);
      if (Math.abs(vp) > 0.3) arrow(g, XP + 12, ym - yp * sc, XP + 12, ym - yp * sc - Math.max(-34, Math.min(34, vp * 1.2)), '#1a8f5a', 2.2);
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(XP, ym - yp * sc, 6, 0, 7); g.fill();
      arrow(g, W / 2 - 40 * d, 18, W / 2 + 40 * d, 18, '#e5484d', 2); label(g, 'wave travels at ' + sci(v) + ' m/s', W / 2, 36, '#e5484d');
      label(g, 'particle at x = 3 m: y = ' + yp.toFixed(2) + ' cm, v = ' + vp.toFixed(1) + ' cm/s', 12, 14, '#c2410c', 'left');
    }
  };

  /* 2 · wave speed: v = √(T/μ) on a string; v = √(γRT/M) in a gas, against Newton’s √(RT/M) */
  SIM.speed = {
    html: function () { return '<div class="oc-ctl"><label>Medium</label>' + pills('smode', [['string', 'Stretched string'], ['gas', 'Sound in a gas']], S.smode, 'or') + '</div>' +
      (S.smode === 'string' ? slider('sT', 'tension T (N)', 5, 200, 5) + slider('smu', 'mass per unit length μ (g/m)', 0.5, 20, 0.5) : '<div class="oc-ctl"><label>Gas</label>' + pills('sgas', Object.keys(GAS).map(function (k) { return [k, GAS[k][0]]; }), S.sgas) + '</div>' + slider('stc', 'temperature (°C)', -40, 100, 5)) + canvas('cv-v', 220) + '<div class="oc-out" id="o-v"></div>'; },
    update: function () {
      var o = $('#o-v'), C = ctx2d('cv-v'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, x0 = 54, y0 = H - 32, xw = W - 84, yh = H - 56;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 12); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke();
      g.save(); g.translate(14, H / 2); g.rotate(-PI / 2); label(g, 'wave speed (m/s)', 0, 0); g.restore();
      if (S.smode === 'string') {
        var mu = S.smu * 1e-3, Tn = S.sT, v = Math.sqrt(Tn / mu), vm = Math.sqrt(200 / mu);
        label(g, 'tension T (0 to 200 N)', x0 + xw / 2, H - 8); label(g, sci(vm) + ' m/s', x0 + 4, 22, '#5b6785', 'left');
        curve(g, function (u) { return [x0 + u * xw, y0 - Math.sqrt(200 * u / mu) / vm * yh * 0.94]; }, 120, '#2a6be0', 2.6);
        g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(x0 + Tn / 200 * xw, y0 - v / vm * yh * 0.94, 6, 0, 7); g.fill();
        o.innerHTML = '<div class="oc-eq">μ = ' + sci(mu) + ' kg/m · v = √(T/μ) = √(' + Tn + ' / ' + sci(mu) + ') = <b>' + sci(v) + ' m/s</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">A pulse crosses 1 m of this string in ' + sci(1000 / v) + ' ms · on a 1 m string fixed at both ends the fundamental would be v/2L = ' + sci(v / 2) + ' Hz</div>' +
          '<div class="oc-good">The curve is a square root: four times the tension only doubles the speed. A heavier string (larger μ) lowers the whole curve. The speed does not depend on the frequency or the amplitude of the wave.</div>' +
          '<p class="oc-small">Try T = 60 N and μ = 7 g/m: about 93 m/s, close to NCERT Example 14.3 (a 5 g steel wire 0.72 m long).</p>';
      } else {
        var q = GAS[S.sgas], Tk = S.stc + T0K, M = q[2] * 1e-3, vl = Math.sqrt(q[1] * RG * Tk / M), vn = Math.sqrt(RG * Tk / M), top = Math.sqrt(q[1] * RG * (100 + T0K) / M) * 1.06, fx = function (tc) { return x0 + (tc + 40) / 140 * xw; };
        label(g, 'temperature (−40 to 100 °C)', x0 + xw / 2, H - 8); label(g, sci(top) + ' m/s', x0 + 4, 22, '#5b6785', 'left');
        curve(g, function (u) { var tc = -40 + 140 * u; return [fx(tc), y0 - Math.sqrt(q[1] * RG * (tc + T0K) / M) / top * yh]; }, 80, '#1a8f5a', 2.6);
        curve(g, function (u) { var tc = -40 + 140 * u; return [fx(tc), y0 - Math.sqrt(RG * (tc + T0K) / M) / top * yh]; }, 80, '#e5484d', 2);
        g.fillStyle = '#1a8f5a'; g.beginPath(); g.arc(fx(S.stc), y0 - vl / top * yh, 6, 0, 7); g.fill(); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(fx(S.stc), y0 - vn / top * yh, 5, 0, 7); g.fill();
        label(g, 'Laplace: √(γRT/M)', x0 + xw - 6, y0 - Math.sqrt(q[1] * RG * (100 + T0K) / M) / top * yh + 18, '#1a8f5a', 'right'); label(g, 'Newton: √(RT/M)', x0 + xw - 6, y0 - Math.sqrt(RG * (100 + T0K) / M) / top * yh + 18, '#e5484d', 'right');
        o.innerHTML = '<div class="oc-eq">' + q[0] + ': γ = ' + q[1] + ', M = ' + q[2] + ' g/mol, T = ' + sci(Tk, 3) + ' K</div>' +
          '<div class="oc-eq" style="margin-top:6px">Newton (isothermal) v = √(RT/M) = ' + sci(vn, 3) + ' m/s · Laplace (adiabatic) v = √(γRT/M) = <b>' + sci(vl, 3) + ' m/s</b> · ratio √γ = ' + sci(Math.sqrt(q[1]), 3) + '</div>' +
          '<div class="oc-good">For air at 0 °C Newton’s formula gives about 280 m/s and the Laplace correction gives about 331 m/s, which matches experiment. The speed rises as √T (in kelvin): for air that is close to 0.61 m/s for each °C. Pressure does not appear at all, because at a fixed temperature P/ρ = RT/M stays the same.</div>' +
          '<p class="oc-small">Ideal-gas values. P/ρ has been written as RT/M. Lighter gases (helium, hydrogen) carry sound much faster.</p>';
      }
    }
  };

  /* 3 · superposition: y₁ = a₁ sin(kx − ωt), y₂ = a₂ sin(kx − ωt + φ); λ = 2 m and ν = 0.5 Hz are fixed */
  SIM.super = {
    html: function () { return slider('pa1', 'amplitude a₁ (cm)', 0, 5, 0.5) + slider('pa2', 'amplitude a₂ (cm)', 0, 5, 0.5) + slider('pph', 'phase difference φ (degrees)', 0, 360, 15) + canvas('cv-u', 240) + '<div class="oc-out" id="o-u"></div>'; },
    update: function () {
      var o = $('#o-u'); if (!o) return; var a1 = S.pa1, a2 = S.pa2, ph = S.pph * PI / 180, A = Math.sqrt(Math.max(0, a1 * a1 + a2 * a2 + 2 * a1 * a2 * Math.cos(ph))), be = Math.atan2(a2 * Math.sin(ph), a1 + a2 * Math.cos(ph)), r = S.pph % 360;
      o.innerHTML = '<div class="oc-eq">A = √(a₁² + a₂² + 2a₁a₂ cos φ) = <b>' + sci(A) + ' cm</b> · largest possible a₁ + a₂ = ' + sci(a1 + a2) + ' cm · smallest |a₁ − a₂| = ' + sci(Math.abs(a1 - a2)) + ' cm</div>' +
        '<div class="oc-eq" style="margin-top:6px">Phase of the resultant ahead of wave 1 = ' + (A < 1e-9 ? 'not defined (no wave)' : sci(be * 180 / PI, 1) + '°') + ' · path difference = (φ/2π)λ = ' + sci(S.pph / 360) + ' λ · intensity compared with wave 1 alone = ' + (a1 ? sci(A * A / (a1 * a1)) + ' times' : 'not defined (a₁ = 0)') + '</div>' +
        (r === 0 ? '<div class="oc-good">In phase: constructive interference. The amplitudes add, and for equal waves the intensity is four times that of one wave.</div>' : r === 180 ? '<div class="oc-alert">Exactly out of phase: destructive interference. The amplitudes subtract' + (a1 === a2 ? ', and with equal amplitudes the waves cancel completely.' : '.') + '</div>' : '<div class="oc-good">The resultant (orange) has the same wavelength and frequency as the two waves. Only its amplitude and phase are new. For equal amplitudes A = 2a cos(φ/2).</div>') +
        '<p class="oc-small">Blue and green are the two waves; orange is their sum at every point. Both travel to the right with λ = 2 m and ν = 0.5 Hz.</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-u'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 20, xw = W - 40, ym = H / 2, sc = (H / 2 - 22) / 10, k = PI, w = PI, ph = S.pph * PI / 180;
      g.strokeStyle = '#d9d2c0'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ym); g.lineTo(x0 + xw, ym); g.stroke();
      curve(g, function (u) { return [x0 + u * xw, ym - S.pa1 * sc * Math.sin(k * 8 * u - w * t)]; }, 240, '#2a6be0', 1.6);
      curve(g, function (u) { return [x0 + u * xw, ym - S.pa2 * sc * Math.sin(k * 8 * u - w * t + ph)]; }, 240, '#1a8f5a', 1.6);
      curve(g, function (u) { return [x0 + u * xw, ym - sc * (S.pa1 * Math.sin(k * 8 * u - w * t) + S.pa2 * Math.sin(k * 8 * u - w * t + ph))]; }, 240, '#ff6b0a', 3);
      label(g, 'wave 1', 14, 14, '#2a6be0', 'left'); label(g, 'wave 2', 70, 14, '#1a8f5a', 'left'); label(g, 'resultant', 126, 14, '#ff6b0a', 'left');
    }
  };

  /* 4 · standing waves on a string fixed at both ends: ν_n = (n/2L)√(T/μ) */
  SIM.standing = {
    html: function () { return slider('gn', 'harmonic n', 1, 6, 1) + slider('gL', 'length L (m)', 0.5, 2, 0.1) + slider('gT', 'tension T (N)', 10, 200, 5) + slider('gmu', 'mass per unit length μ (g/m)', 1, 10, 0.5) + canvas('cv-g', 200) + '<div class="oc-out" id="o-g"></div>'; },
    update: function () {
      var o = $('#o-g'); if (!o) return; var n = S.gn, L = S.gL, v = Math.sqrt(S.gT / (S.gmu * 1e-3)), f1 = v / (2 * L), lam = 2 * L / n, hs = [];
      for (var i = 1; i <= 6; i++) hs.push((i === n ? '<b>' : '') + sci(i * f1) + (i === n ? '</b>' : ''));
      o.innerHTML = '<div class="oc-eq">v = √(T/μ) = ' + sci(v) + ' m/s · λ<sub>n</sub> = 2L/n = <b>' + sci(lam) + ' m</b> · ν<sub>n</sub> = nv/2L = <b>' + sci(n * f1) + ' Hz</b> (fundamental ν₁ = ' + sci(f1) + ' Hz)</div>' +
        '<div class="oc-eq" style="margin-top:6px">Nodes: ' + (n + 1) + ' (including the two fixed ends) · antinodes: ' + n + ' · node to node = λ/2 = ' + sci(lam / 2) + ' m · harmonics 1 to 6 (Hz): ' + hs.join(', ') + '</div>' +
        '<div class="oc-good">The string holds a whole number of half wavelengths: L = nλ/2. This is the ' + (n === 1 ? 'fundamental (first harmonic)' : n + (n === 2 ? 'nd' : n === 3 ? 'rd' : 'th') + ' harmonic, which is the ' + (n - 1) + (n === 2 ? 'st' : n === 3 ? 'nd' : n === 4 ? 'rd' : 'th') + ' overtone') + '. All points between two neighbouring nodes move together; points on either side of a node move opposite ways.</div>' +
        '<p class="oc-small">The motion is shown in slow motion and the amplitude is enlarged. N marks a node, A an antinode.</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-g'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 40, xw = W - 80, ym = H / 2, amp = H / 2 - 44, n = S.gn, c = Math.cos(2 * PI * 0.7 * t), i;
      g.fillStyle = '#b8864b'; g.fillRect(x0 - 8, ym - 40, 8, 80); g.fillRect(x0 + xw, ym - 40, 8, 80);
      g.setLineDash([4, 4]); [1, -1].forEach(function (s) { curve(g, function (u) { return [x0 + u * xw, ym - s * amp * Math.sin(n * PI * u)]; }, 200, '#c9c2b0', 1.2); }); g.setLineDash([]);
      curve(g, function (u) { return [x0 + u * xw, ym - amp * c * Math.sin(n * PI * u)]; }, 200, '#2a6be0', 3);
      for (i = 0; i <= n; i++) { g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + i * xw / n, ym, 4.5, 0, 7); g.fill(); label(g, 'N', x0 + i * xw / n, ym + 18, '#e5484d'); }
      for (i = 0; i < n; i++) label(g, 'A', x0 + (i + 0.5) * xw / n, ym - amp - 8, '#1a8f5a');
      label(g, 'L = ' + S.gL + ' m', x0 + xw / 2, H - 8); label(g, 'y = 2a sin kx cos ωt', W - 12, 14, '#5b6785', 'right');
    }
  };

  /* 5 · organ pipes: open ν_n = nv/2L; closed ν = (2n − 1)v/4L; v = √(γRT/M) for air */
  SIM.pipes = {
    html: function () { return '<div class="oc-ctl"><label>Pipe</label>' + pills('ptype', [['open', 'Open at both ends'], ['closed', 'Closed at one end']], S.ptype, 'or') + '</div>' + slider('on', 'mode number n', 1, 5, 1) + slider('oL', 'length L (m)', 0.2, 2, 0.05) + slider('otc', 'air temperature (°C)', 0, 40, 1) + canvas('cv-o', 190) + '<div class="oc-out" id="o-o"></div>'; },
    update: function () {
      var o = $('#o-o'); if (!o) return; var cl = S.ptype === 'closed', n = S.on, L = S.oL, v = vsound(S.otc), f1 = cl ? v / (4 * L) : v / (2 * L), hn = cl ? 2 * n - 1 : n, f = hn * f1, lam = v / f, list = [], i;
      for (i = 1; i <= 5; i++) { var hh = cl ? 2 * i - 1 : i; list.push((i === n ? '<b>' : '') + sci(hh * f1) + (i === n ? '</b>' : '')); }
      o.innerHTML = '<div class="oc-eq">Speed of sound at ' + S.otc + ' °C = ' + sci(v, 3) + ' m/s · fundamental ν₁ = ' + (cl ? 'v/4L' : 'v/2L') + ' = ' + sci(f1) + ' Hz</div>' +
        '<div class="oc-eq" style="margin-top:6px">This mode: ν = ' + (cl ? '(2n − 1)v/4L' : 'nv/2L') + ' = <b>' + sci(f) + ' Hz</b> (harmonic number ' + hn + ', ' + (n === 1 ? 'the fundamental' : 'overtone number ' + (n - 1)) + ') · λ = ' + sci(lam) + ' m · allowed frequencies (Hz): ' + list.join(', ') + '</div>' +
        (cl ? '<div class="oc-good">The closed end is a displacement node (N) and the open end an antinode (A), so the pipe holds an odd number of quarter wavelengths: L = (2n − 1)λ/4. Only the odd harmonics ν₁, 3ν₁, 5ν₁ … are present. The fundamental is half that of an open pipe of the same length.</div>' :
          '<div class="oc-good">Both open ends are displacement antinodes (A), so the pipe holds a whole number of half wavelengths: L = nλ/2. All harmonics ν₁, 2ν₁, 3ν₁ … are present, as for a string fixed at both ends.</div>') +
        '<p class="oc-small">The curves show how far the air moves to and fro along the pipe at each place (drawn sideways so it can be seen). Where the air moves least, the pressure changes most. The end correction is ignored. Warmer air raises every frequency, because v ∝ √T.</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-o'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 50, xw = W - 100, ym = H / 2, hh = 44, cl = S.ptype === 'closed', n = S.on, c = Math.cos(2 * PI * 0.7 * t), i;
      var f = cl ? function (u) { return Math.sin((2 * n - 1) * PI * u / 2); } : function (u) { return Math.cos(n * PI * u); };
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, ym - hh); g.lineTo(x0 + xw, ym - hh); g.moveTo(x0, ym + hh); g.lineTo(x0 + xw, ym + hh); if (cl) { g.moveTo(x0, ym - hh); g.lineTo(x0, ym + hh); } g.stroke();
      g.setLineDash([4, 4]); [1, -1].forEach(function (s) { curve(g, function (u) { return [x0 + u * xw, ym - s * (hh - 8) * f(u)]; }, 200, '#c9c2b0', 1.2); }); g.setLineDash([]);
      curve(g, function (u) { return [x0 + u * xw, ym - (hh - 8) * c * f(u)]; }, 200, '#2a6be0', 2.6);
      var m = cl ? 2 * n - 1 : 2 * n; /* nodes and antinodes sit a quarter wavelength apart */
      for (i = 0; i <= m; i++) { var u = i / m, node = cl ? i % 2 === 0 : i % 2 === 1; label(g, node ? 'N' : 'A', x0 + u * xw, ym + hh + 18, node ? '#e5484d' : '#1a8f5a'); if (node) { g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + u * xw, ym, 4, 0, 7); g.fill(); } }
      label(g, cl ? 'closed end' : 'open end', x0, ym - hh - 8, '#5b6785'); label(g, 'open end', x0 + xw, ym - hh - 8, '#5b6785');
    }
  };

  /* 6 · beats: s = a cos 2πν₁t + a cos 2πν₂t over one second */
  SIM.beats = {
    html: function () { return slider('bf1', 'frequency ν₁ (Hz)', 240, 270, 1) + slider('bf2', 'frequency ν₂ (Hz)', 240, 270, 1) + canvas('cv-b', 210) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, x0 = 16, xw = W - 32, ym = H / 2 - 4, amp = H / 2 - 30, f1 = S.bf1, f2 = S.bf2, fb = Math.abs(f1 - f2), n = Math.max(600, Math.round(xw * 5)), i;
      g.strokeStyle = '#d9d2c0'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ym); g.lineTo(x0 + xw, ym); g.stroke();
      curve(g, function (u) { return [x0 + u * xw, ym - amp * 0.5 * (Math.cos(2 * PI * f1 * u) + Math.cos(2 * PI * f2 * u))]; }, n, '#2a6be0', 1);
      [1, -1].forEach(function (s) { curve(g, function (u) { return [x0 + u * xw, ym - s * amp * Math.abs(Math.cos(PI * (f1 - f2) * u))]; }, 300, '#ff6b0a', 2.2); });
      for (i = 0; i <= 10; i++) label(g, (i / 10).toFixed(1) + (i === 10 ? ' s' : ''), x0 + i * xw / 10, H - 8);
      o.innerHTML = '<div class="oc-eq">Beat frequency = |ν₁ − ν₂| = <b>' + fb + ' per second</b>' + (fb ? ' · beat period = ' + sci(1 / fb) + ' s' : '') + ' · the note you hear has the average frequency (ν₁ + ν₂)/2 = ' + sci((f1 + f2) / 2, 3) + ' Hz</div>' +
        (fb === 0 ? '<div class="oc-good">The two frequencies are equal: no beats, just a steady note. This is how an instrument is tuned against a reference.</div>' : fb > 10 ? '<div class="oc-alert">With a difference of more than about 10 Hz the beats come too quickly for the ear to pick out one by one.</div>' : '<div class="oc-good">Count the loud bulges in the one-second window: there are ' + fb + '. The orange envelope 2a|cos π(ν₁ − ν₂)t| goes through one cycle at (ν₁ − ν₂)/2, but the loudness peaks twice in each cycle, so the beat frequency is the full difference.</div>') +
        '<p class="oc-why">Finding an unknown fork: if it gives ' + (fb || 4) + ' beats per second with a ' + f1 + ' Hz fork, it is either ' + (f1 - (fb || 4)) + ' Hz or ' + (f1 + (fb || 4)) + ' Hz. Load the unknown fork with a little wax (its frequency falls): if the beats become fewer it was the higher one, if they become more it was the lower one.</p>';
    }
  };

  /* ------------------------------------------------------------------ chapter pages: start, formula sheet, exam strategy */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    var ce = ANA && ANA.jee && ANA.jee[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Waves takes the oscillations of Chapter 13 and lets them travel. The chapter has three parts: describing one travelling wave, finding its speed in a string or in air, and adding waves together to get interference, standing waves and beats. It also prepares you for wave optics next year.</p>' +
      '<ol class="oc-steps"><li><b>Kinds of waves.</b> Transverse and longitudinal, and which media can carry each.</li>' +
      '<li><b>The wave equation y = a sin(kx − ωt + φ).</b> Learn to read a, k, ω, λ, ν, v and the direction of travel from it. Use the travelling wave lab.</li>' +
      '<li><b>Wave speed.</b> v = √(T/μ) for a string; Newton’s formula and the Laplace correction for sound. Try both in the wave speed simulation.</li>' +
      '<li><b>Superposition.</b> Add two waves with a phase difference and see when they build up or cancel.</li>' +
      '<li><b>Reflection and standing waves.</b> Nodes, antinodes, then the normal modes of strings, open pipes and closed pipes.</li>' +
      '<li><b>Beats.</b> The difference of two close frequencies, and how to find an unknown frequency.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['y = a sin(kx − ωt + φ)', 'a travelling wave'], ['v = νλ = ω/k', 'wave speed'], ['v = √(T/μ)', 'speed on a stretched string'], ['v = √(γP/ρ)', 'speed of sound in a gas (Laplace)'], ['ν<sub>n</sub> = nv/2L', 'string or open pipe; closed pipe (2n − 1)v/4L'], ['ν<sub>beat</sub> = |ν₁ − ν₂|', 'beats']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Read the equation, draw the modes</h3><p>Expect a wave equation to analyse, the Newton and Laplace story, diagrams of the modes of strings and pipes, the standing-wave derivation and a beats numerical. Your school sets its own paper, so follow your teacher’s blueprint.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Know what fits in the length</h3><p>Most questions are about which standing waves fit a string or a pipe, how the frequency changes with tension, length or temperature, and reading speed and direction from a wave equation.</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + [['Sound in air, 0 °C', 'about 331 m/s'], ['Sound in air, 20 °C', 'about 343 m/s'], ['Newton’s value', 'about 280 m/s (too low)'], ['γ for air', '1.40 (= 7/5)'], ['Sound in water', 'about 1480 m/s'], ['Sound in steel', 'about 5900 m/s'], ['Audible range', '20 Hz to 20 kHz'], ['k and ω', 'rad/m and rad/s']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The derivations to know by heart</h3><ol class="oc-steps">' +
      ['The meaning of each term in y = a sin(kx − ωt + φ), and v = ω/k = νλ from a point of fixed phase.', 'Speed of a transverse wave on a string, v = √(T/μ), by dimensional reasoning.', 'Newton’s formula v = √(P/ρ), why it gives 280 m/s, and the Laplace correction v = √(γP/ρ).', 'Resultant of two waves differing in phase by φ: y = 2a cos(φ/2) sin(kx − ωt + φ/2).', 'Standing wave y = 2a sin kx cos ωt, with the positions of nodes and antinodes.', 'Normal modes of a string, an open pipe and a closed pipe, with the first three diagrams of each.', 'Beats: s = 2a cos(ω_b t) cos(ω_a t) and beat frequency ν₁ − ν₂.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><ul class="oc-list" style="margin-top:10px">' +
      ['For a wave equation, first write k and ω, then get λ, ν and v from them.', 'State the direction of travel and give the reason (opposite or same signs).', 'In mode diagrams mark every node N and antinode A and write L in terms of λ.', 'In the Laplace correction say the words “adiabatic” and “no time for heat to flow”.', 'Convert g/m to kg/m, cm to m and °C to kelvin before calculating.', 'In beats questions give both possible frequencies, then use the clue to choose one.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Wave speed in one step: v = (number with t) ÷ (number with x).', 'Closed pipe: only odd harmonics; the pth overtone is the (2p + 1)th harmonic.', 'String or open pipe: the pth overtone is the (p + 1)th harmonic.', 'For small changes: Δν/ν = ½ ΔT/T for tension, and −ΔL/L for length.', 'Sound speed: v ∝ √T in kelvin, and it does not depend on pressure.', 'Resonance tube: use v = 2ν(l₂ − l₁) so the end correction drops out.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: kinds of waves, the wave equation, particle and wave velocity, speed on a string, speed of sound. Travelling wave and wave speed simulations. Analyse five wave equations and do the NCERT examples on speed.'], ['Week 2', 'Topics 6 to 10: superposition, reflection and standing waves, normal modes, beats, then the JEE extras. Superposition, standing wave, organ pipe and beats simulations. Draw the first three modes of a string and of both pipes from memory, then try a mixed set of JEE Main questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ shared pages: topics, simulations, exam weight, memory cards */
  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that exam questions come back to.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = ANA.jee && ANA.jee[ANA.main], L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter ' + CH.n + ' counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What can be measured is the share of marks the CBSE Class 11 curriculum gives this unit, and how often the chapter appeared in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks in the 70-mark theory paper for ' + esc(ANA.unit_label) + '. This figure is from the CBSE Class 11 curriculum; each school sets its own Class 11 paper, so the exact split can differ.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(ANA.main) + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among those JEE Main 2026 questions</p></div>' :
        '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">The JEE Main figures for this chapter are not available right now.</p></div>') + '</div>';
    if (ce) {
      var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(ANA.main) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' +
        ((ce.topics || []).length ? '<h3 class="oc-sub">🎯 What JEE Main 2026 asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows ' + esc(ANA.main) + ' separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a JEE Physics set on ' + esc(CH.bank) + ' once you finish this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan for the year ahead.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, each with topics, formulas, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (CH.rer.indexOf(d.pill) > -1) return rerender();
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
