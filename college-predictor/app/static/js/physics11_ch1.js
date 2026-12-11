/* Physics Studio (Class 11) · Chapter 1 · Units and Measurements (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s² (pendulum error lab). SI defining constants: Δν(Cs) = 9 192 631 770 Hz, c = 299 792 458 m/s, h = 6.626 070 15 × 10⁻³⁴ J s,
   e = 1.602 176 634 × 10⁻¹⁹ C, k = 1.380 649 × 10⁻²³ J/K, N_A = 6.022 140 76 × 10²³ per mol, K_cd = 683 lm/W. Vernier: 10 divisions = 9 mm (least count 0.1 mm).
   Screw gauge: pitch 0.5 mm, 50 circular divisions (least count 0.01 mm). Errors and measuring instruments are JEE Main extensions, marked JEE. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G0 = 9.8;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  function p10(n) { return '10' + String(n).split('').map(function (c) { return SUP[c]; }).join(''); }
  function supn(n) { return n === Math.round(n) ? String(n).split('').map(function (c) { return SUP[c]; }).join('') : '^(' + n + ')'; }
  function dimStr(d) { var s = ['M', 'L', 'T'].map(function (c, i) { return d[i] === 0 ? '' : c + (d[i] === 1 ? '' : supn(d[i])); }).filter(function (x) { return x; }).join(' '); return '[' + (s || 'M⁰ L⁰ T⁰') + ']'; }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'si', icon: '📏', name: 'Physical quantities and the SI system',
      idea: 'To measure is to compare with a standard called a unit. A measurement is a number times a unit. Seven base quantities have base units; every other quantity has a derived unit built from them. Since 2019 each SI base unit is defined by fixing the value of a constant of nature, so the units can be reproduced anywhere.',
      f: [['Measurement = n u', 'n is the numerical value, u the unit; the product n u stays the same when the unit changes'], ['n₁ u₁ = n₂ u₂', 'a bigger unit gives a smaller number'],
        ['Seven base units: metre, kilogram, second, ampere, kelvin, mole, candela', 'length, mass, time, electric current, thermodynamic temperature, amount of substance, luminous intensity'],
        ['θ = arc / radius', 'plane angle in radian (rad), a ratio of two lengths, so dimensionless'], ['Ω = area / r²', 'solid angle in steradian (sr), also dimensionless'],
        ['Second: Δν(Cs) = 9 192 631 770 Hz', 'the caesium-133 hyperfine frequency fixes the second'], ['Metre: c = 299 792 458 m/s', 'the speed of light in vacuum fixes the metre'], ['Kilogram: h = 6.626 070 15 × 10⁻³⁴ J s', 'the Planck constant fixes the kilogram'],
        ['Ampere: e = 1.602 176 634 × 10⁻¹⁹ C', 'the elementary charge fixes the ampere'], ['Kelvin: k = 1.380 649 × 10⁻²³ J/K', 'the Boltzmann constant fixes the kelvin'], ['Mole: N_A = 6.022 140 76 × 10²³ per mol', 'the Avogadro constant fixes the mole']],
      rules: [['A unit must be well defined, easy to reproduce, and must not change with time or place', 'Old artefact standards (a metal bar, a metal cylinder) could change; constants of nature do not.'],
        ['Base units are independent; derived units are products and ratios of base units', 'Some derived units have their own names: newton, joule, watt, pascal, hertz, coulomb, volt.'],
        ['Radian and steradian have units but no dimensions', 'A quantity can be dimensionless and still have a unit.'],
        ['Unit symbols named after people start with a capital (N, J, W, Pa, K, A); the full name does not (newton, joule)', 'Symbols take no plural and no full stop: 5 kg, not 5 kgs or 5 kg.']],
      hooks: [['“Many Kings Sit And Keep Money Carefully”', 'metre, kilogram, second, ampere, kelvin, mole, candela.'], ['“A number without a unit is not a measurement”', 'Every answer needs its unit.']],
      mist: ['Writing units with a plural s or a capital letter in the full name (5 Newtons).', 'Calling the radian a base unit, or saying a dimensionless quantity can have no unit.', 'Using the old definitions (platinum cylinder for the kilogram) as the current ones.'],
      board: 'Name the seven base quantities and their units with symbols; base against derived units; define radian and steradian; why a standard unit is needed. Short one-mark and two-mark questions in the Class 11 annual exam.', jee: 'Rarely asked directly; the SI definitions and the dimensionless supplementary units appear as statement-type questions.', sim: 'scale' },
    { id: 'prefix', icon: '🔟', name: 'Prefixes, unit conversion and orders of magnitude',
      idea: 'Physics covers sizes from the proton to the observable universe, so powers of ten and prefixes keep the numbers manageable. Converting units is multiplying by 1 written in a useful way, for example (1000 m / 1 km).',
      f: [['1 km/h = 5/18 m/s', 'multiply km/h by 5/18 to get m/s; multiply m/s by 18/5 to get km/h'], ['1 g/cm³ = 1000 kg/m³', 'density conversion'], ['1 Å = 10⁻¹⁰ m', 'angstrom, for atomic sizes'], ['1 fm = 10⁻¹⁵ m', 'fermi (femtometre), for nuclear sizes'],
        ['1 AU = 1.496 × 10¹¹ m', 'astronomical unit: mean Earth to Sun distance'], ['1 ly = 9.46 × 10¹⁵ m', 'light year: the distance light travels in one year, a unit of length, not time'], ['1 parsec = 3.08 × 10¹⁶ m', 'about 3.26 light years'],
        ['1 u = 1.66 × 10⁻²⁷ kg', 'unified atomic mass unit'], ['1 L = 10⁻³ m³ = 1000 cm³', 'litre'], ['1 m² = 10⁴ cm²; 1 m³ = 10⁶ cm³', 'square or cube the conversion factor along with the unit']],
      rules: [['Prefixes go in steps of 1000: kilo, mega, giga, tera upward; milli, micro, nano, pico, femto downward', 'centi (10⁻²) and deci (10⁻¹) are the common exceptions to the step of 1000.'],
        ['When a unit is squared or cubed, the conversion factor is squared or cubed too', '1 cm² is 10⁻⁴ m², not 10⁻² m².'],
        ['Order of magnitude: write the number as a × 10ᵇ with 1 ≤ a < 10; the order is b', 'Many books round up to b + 1 when a is more than about 3.2 (√10): check which convention the question uses.'],
        ['Convert everything to SI before substituting in a formula', 'Unless every term uses the same non-SI unit and it cancels.']],
      hooks: [['“5 by 18 to slow the number down”', 'km/h to m/s makes the number smaller: 72 km/h = 20 m/s.'], ['“milli, micro, nano, pico, femto: 3, 6, 9, 12, 15”', 'Negative powers of ten in order.'], ['“A light year is a ruler, not a clock”', 'It measures distance.']],
      mist: ['Converting cm² or cm³ with the factor for cm.', 'Treating the light year as a unit of time.', 'Mixing mm, cm and m in one formula without converting.'],
      board: 'Fill-in-the-blank conversions (the NCERT exercise style: 1 kg m² s⁻² in g cm² s⁻², 1 m in light years, km/h to m/s), prefixes, and comparing orders of magnitude.', jee: 'Conversions hidden inside numericals; orders of magnitude for estimates.', sim: 'scale' },
    { id: 'sig', icon: '🔢', name: 'Significant figures: the counting rules',
      idea: 'Every measurement has reliable digits plus one last digit that is uncertain. Together these are the significant figures. They tell the reader how precise the measurement was, so they must not be changed by merely changing the unit.',
      f: [['All non-zero digits are significant', '2.357 has four'], ['Zeros between non-zero digits are significant', '2.005 has four'], ['Leading zeros are not significant', '0.002308 has four: 2, 3, 0, 8'],
        ['Trailing zeros after a decimal point are significant', '3.500 and 0.06900 have four each'], ['Trailing zeros in a number with no decimal point are not significant', '12 300 has three, unless it is stated as a measured value'],
        ['Scientific notation a × 10ᵇ: count the digits of a only', '4.700 × 10³ m has four; the power of ten never counts'], ['Exact numbers have infinitely many significant figures', 'the 2 in d = 2r, the 2π in T = 2π√(l/g), a count of 20 oscillations']],
      rules: [['Changing the unit does not change the number of significant figures', '2.308 cm = 0.02308 m = 23.08 mm: four in each.'],
        ['Use scientific notation to remove the doubt about trailing zeros', '4.700 m = 4.700 × 10³ mm (four figures); writing 4700 mm would suggest only two.'],
        ['For a number less than 1, the zero before the decimal point and the zeros just after it never count', '0.1250 has four: the last zero counts, the first does not.'],
        ['More significant figures means a more precise measurement', 'Precision is set by the least count of the instrument, not by the calculator.']],
      hooks: [['“Leading zeros are placeholders; trailing zeros after a decimal are promises”', 'A written 0 at the end says you measured it.'], ['“The power of ten is only the address”', 'Count the digits in front of it.']],
      mist: ['Counting the zeros in 0.007 as significant.', 'Dropping the zero in 2.50 and so claiming less precision than was measured.', 'Thinking a unit change alters the count.'],
      board: 'State the number of significant figures in given values (the NCERT exercise list); explain why trailing zeros matter; write a value in scientific notation. One-mark and two-mark questions.', jee: 'Counting significant figures in a reading taken with a given least count.', sim: 'sig' },
    { id: 'round', icon: '🧮', name: 'Arithmetic with significant figures and rounding off',
      idea: 'A calculated result cannot be more precise than the least precise measurement that went into it. Two separate rules apply: one for multiplying and dividing, another for adding and subtracting.',
      f: [['Multiply or divide: keep as many significant figures as the least precise value', '4.237 g / 2.51 cm³ = 1.69 g cm⁻³ (three)'], ['Add or subtract: keep as many decimal places as the value with the fewest', '436.32 + 227.2 + 0.301 = 663.8 (one decimal place)'],
        ['Digit dropped > 5: raise the last kept digit by 1', '2.746 to three figures is 2.75'], ['Digit dropped < 5: leave the last kept digit', '1.743 to three figures is 1.74'],
        ['Digit dropped = 5 exactly: make the last kept digit even', '2.745 becomes 2.74; 2.735 becomes 2.74'], ['In a multi-step calculation keep one extra digit in the middle steps', 'round off only at the end']],
      rules: [['Products and quotients follow significant figures; sums and differences follow decimal places', 'Using the wrong rule for the operation is the most common slip.'],
        ['Subtracting two nearly equal numbers can destroy significant figures', '12.9 − 7.06 = 5.8, only two figures although both values had three.'],
        ['Exact numbers (2, π taken to enough digits, counted values) do not limit the result', 'Only measured values set the limit.'],
        ['The “make it even” rule applies only when the dropped part is exactly 5', '2.7451 is more than halfway, so it rounds up to 2.75.']],
      hooks: [['“Times and divide: count figures. Plus and minus: count places”', 'Two operations, two rules.'], ['“Exactly five? Go to the even neighbour”', '2.745 to 2.74, 2.735 to 2.74.']],
      mist: ['Writing every digit the calculator shows.', 'Applying the significant-figure rule to an addition.', 'Rounding at every step and collecting rounding error.'],
      board: 'Add, subtract, multiply or divide given measurements and report the answer to the correct significant figures (area of a sheet, density of a body, total mass). Two-mark and three-mark numericals.', jee: 'The final answer of an experiment-based question reported to the right number of figures.', sim: 'sig' },
    { id: 'dims', icon: '🧱', name: 'Dimensions and dimensional formulae',
      idea: 'The dimensions of a quantity say how it is built from the base quantities: the powers of mass [M], length [L], time [T] and, when needed, current [A], temperature [K], amount [mol] and luminous intensity [cd]. Dimensions describe the nature of a quantity, not its size.',
      f: [['[v] = [L T⁻¹]', 'speed and velocity'], ['[a] = [L T⁻²]', 'acceleration, also g'], ['[F] = [M L T⁻²]', 'force, weight, tension'], ['[p] = [M L T⁻¹]', 'momentum and impulse'],
        ['[W] = [M L² T⁻²]', 'work, energy, heat and also torque'], ['[P] = [M L² T⁻³]', 'power'], ['[pressure] = [M L⁻¹ T⁻²]', 'pressure, stress, modulus of elasticity, energy per unit volume'],
        ['[G] = [M⁻¹ L³ T⁻²]', 'gravitational constant, from F = G m₁ m₂ / r²'], ['[h] = [M L² T⁻¹]', 'Planck constant and angular momentum'], ['[η] = [M L⁻¹ T⁻¹]', 'coefficient of viscosity'], ['[S] = [M T⁻²]', 'surface tension, spring constant'],
        ['[ν] = [T⁻¹]', 'frequency, angular frequency, angular velocity, velocity gradient'], ['[density] = [M L⁻³]', 'mass per unit volume']],
      rules: [['To find a dimensional formula, start from the simplest defining equation', 'Pressure = force / area gives [M L T⁻²]/[L²] = [M L⁻¹ T⁻²].'],
        ['Quantities with the same dimensions need not be the same physical quantity', 'Work and torque are both [M L² T⁻²]; frequency and angular velocity are both [T⁻¹].'],
        ['Pure numbers, ratios of like quantities and the arguments of sin, cos, log and exponentials are dimensionless', 'Angle, strain, refractive index, relative density, π.'],
        ['Constants can have dimensions', 'G, h, k and the gas constant R all do; only numerical constants like 2π do not.']],
      hooks: [['“Force is MLT⁻²; multiply by L for work, divide by L² for pressure”', 'One formula gives the next.'], ['“Same dimensions, different meanings: work and torque”', 'The usual match-the-pair trap.']],
      mist: ['Writing the dimensions of a unit name (N or J) instead of M, L and T.', 'Forgetting that G, h and other physical constants have dimensions.', 'Giving a dimension to an angle or a trigonometric function.'],
      board: 'Write the dimensional formula of given quantities (G, pressure, energy, Planck constant); name quantities with the same dimensions; name dimensionless quantities. One-mark and two-mark questions.', jee: 'Match-the-column on dimensions, including electrical and magnetic quantities with [A]; pairs with identical dimensions; dimensions of combinations such as h/e² or RC.', sim: 'conv' },
    { id: 'homog', icon: '⚖️', name: 'Homogeneity: checking an equation',
      idea: 'You can add, subtract or equate only quantities of the same dimensions. So every term of a correct physical equation must have the same dimensions. This is the principle of homogeneity, and it is a fast first test of any formula.',
      f: [['Every term on both sides has the same dimensions', 'the principle of homogeneity of dimensions'], ['x = x₀ + v₀ t + (1/2) a t²', 'each term is [L]: consistent'], ['(1/2) m v² = m g h', 'both sides are [M L² T⁻²]: consistent'],
        ['v = u + a t²', 'a t² is [L], not [L T⁻¹]: wrong'], ['y = A sin(ω t − k x)', 'ω t and k x must be dimensionless, so [ω] = [T⁻¹] and [k] = [L⁻¹]'],
        ['(P + a / V²)(V − b) = R T', 'a / V² must be a pressure and b a volume: [a] = [M L⁵ T⁻²], [b] = [L³]']],
      rules: [['A dimensionally wrong equation is certainly wrong', 'This direction of the test is completely reliable.'],
        ['A dimensionally correct equation is not necessarily right', 'It cannot catch a wrong number (1/2 against 2) or a wrong sign, and s = u t + a t² passes although the 1/2 is missing.'],
        ['The argument of sin, cos, tan, log or an exponential must be dimensionless', 'This fixes the dimensions of constants inside such functions.'],
        ['Quantities joined by + or − must have identical dimensions', 'Use this to find the dimensions of unknown constants term by term.']],
      hooks: [['“Apples only add to apples”', 'Each term must be the same kind of quantity.'], ['“Dimensions can prove you wrong, never prove you right”', 'The test is one-way.']],
      mist: ['Claiming an equation is correct because it is dimensionally consistent.', 'Checking only the first term on the right and ignoring the rest.', 'Forgetting that the angle inside a sine has no dimensions.'],
      board: 'Check the dimensional consistency of a given equation, term by term, and state the conclusion carefully (the NCERT exercise on (1/2)mv² = mgh and on a list of candidate kinetic-energy formulas). Two-mark and three-mark questions.', jee: 'Find the dimensions of constants in an equation such as F = a t + b t², the van der Waals equation or v = A sin(B t) with exponentials.', sim: 'dim' },
    { id: 'deduce', icon: '🔍', name: 'Deducing relations and converting units with dimensions',
      idea: 'If you can guess which quantities a result depends on, matching the powers of M, L and T on both sides gives the form of the relation. The same matching converts a value from one system of units to another.',
      f: [['T = k l^a g^b m^c gives a = 1/2, b = −1/2, c = 0', 'so T = k √(l / g); k = 2π comes from theory or experiment, not from dimensions'], ['n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c', 'converting a quantity of dimensions [M^a L^b T^c] to a new system of units'],
        ['1 N = 10⁵ dyne', 'force, [M L T⁻²]: 1000 × 100'], ['1 J = 10⁷ erg', 'energy, [M L² T⁻²]: 1000 × 100²'], ['1 Pa = 10 dyne/cm²', 'pressure, [M L⁻¹ T⁻²]: 1000 / 100'],
        ['G = 6.67 × 10⁻¹¹ N m² kg⁻² = 6.67 × 10⁻⁸ dyne cm² g⁻²', '[M⁻¹ L³ T⁻²]: 100³ / 1000'], ['Planck length = √(h G / c³)', 'JEE: units built from constants; similarly Planck time = √(h G / c⁵) and Planck mass = √(h c / G)']],
      rules: [['The method works only when the result is a product of powers of the chosen quantities', 'It cannot give sums like s = ut + (1/2)at², or sine, log and exponential forms.'],
        ['Dimensionless constants cannot be found', 'The 2π in the pendulum formula or the 1/2 in kinetic energy must come from elsewhere.'],
        ['With only M, L and T you can solve for at most three unknown powers', 'A result that depends on four or more quantities cannot be fixed by mechanics dimensions alone.'],
        ['In unit conversion the bigger unit goes with the smaller number', 'n₁u₁ = n₂u₂; the ratios in the formula are old unit over new unit.']],
      hooks: [['“Guess the quantities, match the powers, accept an unknown k”', 'The three steps of deducing a relation.'], ['“Old over new, raised to the dimension”', 'n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c.']],
      mist: ['Claiming the constant k is 1 because dimensions did not show it.', 'Inverting the ratio in a unit conversion (new over old).', 'Trying to derive a formula that contains a sum of terms.'],
      board: 'Derive the time period of a simple pendulum by dimensions; convert joule to erg or a calorie to a new system with units α kg, β m, γ s (NCERT exercise); state two limitations of dimensional analysis. Three-mark questions in the Class 11 annual exam.', jee: 'Quantities expressed in terms of new base quantities (force, velocity and time as base; or G, h and c); Planck units; unknown powers in a product formula.', sim: 'dim' },
    { id: 'error', icon: '🎯', name: 'Errors in measurement (JEE)',
      idea: 'No measurement is exact. The error is the difference between the measured and the true value; because the true value is unknown, the mean of many readings stands in for it. Errors combine by simple rules when measured quantities are added, multiplied or raised to powers. This section is not in the rationalised NCERT chapter but is in the JEE Main syllabus.',
      f: [['a_mean = (a₁ + a₂ + … + a_n) / n', 'the best estimate of the true value'], ['Δa_i = a_i − a_mean', 'absolute error of each reading; use its magnitude'], ['Δa_mean = (|Δa₁| + |Δa₂| + … + |Δa_n|) / n', 'mean absolute error; report a = a_mean ± Δa_mean'],
        ['Relative error = Δa_mean / a_mean', 'percentage error = relative error × 100'], ['Z = A ± B: ΔZ = ΔA + ΔB', 'sum or difference: absolute errors add'], ['Z = A B or A / B: ΔZ / Z = ΔA / A + ΔB / B', 'product or quotient: relative errors add'],
        ['Z = A^p B^q / C^r: ΔZ / Z = p ΔA / A + q ΔB / B + r ΔC / C', 'each relative error is multiplied by the magnitude of its power, and all add'], ['g = 4π² L / T²: Δg / g = ΔL / L + 2 ΔT / T', 'pendulum experiment; with n oscillations timed, ΔT / T = Δt / t']],
      rules: [['Errors always add, even when the quantities subtract or divide', 'You take the worst case: Z = A − B still has ΔZ = ΔA + ΔB.'],
        ['The quantity raised to the highest power needs the most careful measurement', 'In g = 4π²L/T² the period counts twice, so time many oscillations.'],
        ['Systematic errors shift every reading the same way; random errors scatter them', 'Repeating and averaging reduces random error only; a zero error stays until you correct it.'],
        ['Accuracy is closeness to the true value; precision is the resolution or repeatability', 'A reading can be very precise and still inaccurate if the instrument has a zero error.'],
        ['The least count error is taken as the least count of the instrument', 'Some treatments use half the least count: follow the question.']],
      hooks: [['“Errors never cancel: add them all”', 'Plus, minus, times or divide, the errors add.'], ['“Power in front”', 'The power of each quantity multiplies its relative error.'], ['“Accurate hits the bullseye; precise hits the same spot”', 'Two different ideas.']],
      mist: ['Subtracting errors when the quantities are subtracted or divided.', 'Forgetting to multiply by the power (the 2 for T² or 1/2 for a square root).', 'Quoting an error with more significant figures than it deserves; one, at most two.'],
      board: 'Not in the rationalised NCERT chapter. Your school may still set a short question on types of errors or percentage error if it teaches the topic: check your school’s syllabus.', jee: 'Percentage error in a quantity such as g, density, Young’s modulus or resistivity from the errors in the measured values; mean absolute error from a set of readings.', sim: 'err' },
    { id: 'instr', icon: '🔧', name: 'Least count, vernier calipers and screw gauge (JEE)',
      idea: 'The least count is the smallest value an instrument can measure. A vernier scale and a screw thread both divide the smallest main-scale division into finer steps. Every reading must be corrected for the zero error. These instruments are part of the JEE Main experimental skills and of the Class 11 practical work.',
      f: [['Vernier least count = 1 MSD − 1 VSD', 'if n vernier divisions match (n − 1) main-scale divisions, least count = 1 MSD / n'], ['Vernier reading = MSR + (coinciding vernier division × least count)', 'MSR is the main-scale reading just before the vernier zero'],
        ['Screw gauge least count = pitch / number of circular divisions', 'pitch is the distance moved in one full rotation'], ['Screw gauge reading = linear scale reading + (circular scale reading × least count)', 'the circular division in line with the reference line'],
        ['Correct reading = observed reading − zero error', 'subtract the zero error with its sign'], ['Common values: vernier 0.1 mm (0.01 cm); screw gauge 0.01 mm (0.001 cm)', 'with 10 vernier divisions on 9 mm, and pitch 0.5 mm with 50 divisions or 1 mm with 100']],
      rules: [['Zero error is positive when the instrument reads more than zero with the jaws closed, negative when it reads less', 'Positive error is subtracted; negative error ends up added, because you subtract a negative number.'],
        ['For a negative zero error on a vernier, the value is −(n − coinciding division) × least count', 'With 10 divisions and the 7th coinciding, the zero error is −0.3 mm.'],
        ['Always turn a screw gauge the same way while taking a reading', 'This avoids backlash error from play in the thread.'],
        ['A measured value is written to the least count, no further', '5.3 mm on a vernier of least count 0.1 mm; 5.32 mm on a screw gauge of least count 0.01 mm.']],
      hooks: [['“Correct = observed minus zero error, sign included”', 'One rule for both signs.'], ['“Main scale gives the bulk, vernier gives the fraction”', 'Reading = MSR + VSR × LC.']],
      mist: ['Adding a positive zero error instead of subtracting it.', 'Reading the main scale at the edge of the vernier instead of at its zero mark.', 'Using the vernier division number as millimetres without multiplying by the least count.'],
      board: 'Asked in practical exams and the viva: least count, zero error and a sample reading of a vernier calipers and a screw gauge.', jee: 'Reading a vernier or screw gauge with a non-standard scale, zero-error correction, and the percentage error that follows from the least count.', sim: 'vern' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'scale', icon: '🔭', title: 'Powers of ten ruler', desc: 'Slide through the range of lengths, masses and times in nature. See the power of ten, the SI prefix and what is that big.' },
    { id: 'conv', icon: '🔄', title: 'Unit converter by dimensions', desc: 'Convert force, energy, pressure, power, density or G to CGS or to your own system of units using n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ.' },
    { id: 'sig', icon: '🔢', title: 'Significant figures calculator', desc: 'Set two measured values. See which digits are significant and how the sum, difference, product and quotient must be rounded.' },
    { id: 'dim', icon: '🧱', title: 'Deduce a formula by dimensions', desc: 'Choose the powers of each quantity until the dimensions of both sides match: pendulum, wave on a string, centripetal force, viscous drag.' },
    { id: 'err', icon: '🎯', title: 'Pendulum error lab (JEE)', desc: 'Measure g with a simple pendulum. See how the errors in length and time combine, and why you time many oscillations.' },
    { id: 'vern', icon: '🔧', title: 'Vernier calipers and screw gauge (JEE)', desc: 'Set a length and a zero error. Read the main scale and the vernier or circular scale, then correct the reading.' }
  ];
  var SC = {
    len: ['Length', 'm', 0, -15, 26, [[-15, 'size of a proton'], [-14, 'size of an atomic nucleus'], [-10, 'size of a hydrogen atom'], [-8, 'length of a typical virus'], [-7, 'wavelength of light'], [-5, 'size of a red blood cell'], [-4, 'thickness of a sheet of paper'], [-2, 'width of a finger'], [0, 'height of a child'], [2, 'length of a football field'], [4, 'height of Mount Everest above sea level'], [7, 'radius of the Earth'], [8, 'distance of the Moon from the Earth'], [11, 'distance of the Sun from the Earth'], [13, 'distance of Pluto from the Sun'], [16, 'one light year (9.46 × 10¹⁵ m)'], [21, 'size of our galaxy'], [22, 'distance to the Andromeda galaxy'], [26, 'distance to the edge of the observable universe']]],
    mass: ['Mass', 'g', 3, -30, 55, [[-30, 'electron'], [-27, 'proton'], [-25, 'uranium atom'], [-13, 'red blood cell'], [-9, 'dust particle'], [-6, 'rain drop'], [-5, 'mosquito'], [-3, 'grape'], [2, 'human'], [3, 'car'], [5, 'large passenger aircraft'], [23, 'Moon'], [25, 'Earth'], [30, 'Sun'], [41, 'Milky Way galaxy'], [55, 'observable universe']]],
    time: ['Time', 's', 0, -22, 17, [[-22, 'time for light to cross a nucleus'], [-15, 'period of a light wave'], [-10, 'period of a microwave'], [-6, 'period of a radio wave'], [-3, 'period of a sound wave'], [-1, 'blink of an eye'], [0, 'time between heartbeats'], [2, 'light travelling from the Sun to the Earth (about 500 s)'], [5, 'one rotation of the Earth (a day)'], [7, 'one revolution of the Earth (a year)'], [9, 'a human life span'], [11, 'age of the Egyptian pyramids'], [17, 'age of the universe']]]
  };
  var PFX = { 18: ['exa', 'E'], 15: ['peta', 'P'], 12: ['tera', 'T'], 9: ['giga', 'G'], 6: ['mega', 'M'], 3: ['kilo', 'k'], 0: ['', ''], '-3': ['milli', 'm'], '-6': ['micro', 'μ'], '-9': ['nano', 'n'], '-12': ['pico', 'p'], '-15': ['femto', 'f'], '-18': ['atto', 'a'] };
  var QD = { force: ['Force', [1, 1, -2], 'N', 'dyne'], energy: ['Energy', [1, 2, -2], 'J', 'erg'], pressure: ['Pressure', [1, -1, -2], 'Pa', 'dyne/cm²'], power: ['Power', [1, 2, -3], 'W', 'erg/s'], density: ['Density', [1, -3, 0], 'kg/m³', 'g/cm³'], G: ['Constant G', [-1, 3, -2], 'N m²/kg²', 'dyne cm²/g²'] };
  var DT = {
    pend: ['Period of a pendulum', 'T', [0, 0, 1], [['length l', [0, 1, 0]], ['gravity g', [0, 1, -2]], ['mass m', [1, 0, 0]]], [0.5, -0.5, 0], 'T = k √(l/g). The period does not depend on the mass of the bob. Dimensions cannot give k; theory gives k = 2π.'],
    wave: ['Speed of a wave on a string', 'v', [0, 1, -1], [['tension F', [1, 1, -2]], ['mass per unit length μ', [1, -1, 0]], ['length l', [0, 1, 0]]], [0.5, -0.5, 0], 'v = k √(F/μ). The speed does not depend on the length of the string. Theory gives k = 1.'],
    cent: ['Centripetal force', 'F', [1, 1, -2], [['mass m', [1, 0, 0]], ['speed v', [0, 1, -1]], ['radius r', [0, 1, 0]]], [1, 2, -1], 'F = k m v²/r. Theory gives k = 1.'],
    drag: ['Viscous drag on a sphere', 'F', [1, 1, -2], [['viscosity η', [1, -1, -1]], ['radius r', [0, 1, 0]], ['speed v', [0, 1, -1]]], [1, 1, 1], 'F = k η r v. This is Stokes’ law; theory gives k = 6π.']
  };
  var S = { sq: 'len', sx: 0, cq: 'force', csys: 'cgs', cn: 1, ca: 2, cb: 2, cg: 2, sa: 1250, sad: 2, sb: 31, sbd: 1, dtar: 'pend', da: 1, db: 1, dc: 1, eL: 100, edL: 1, en: 20, edt: 0.1,
    vmode: 'vern', vx: 23.7, vz: 0, sgx: 3.27, sgz: 0 };
  var state = { tab: 'start', topic: 'si', sim: 'scale' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · powers of ten */
  function prefixed(n, sym) { var p = 3 * Math.floor(n / 3); if (!PFX[p]) return ''; var m = Math.pow(10, n - p); return m + ' ' + PFX[p][1] + sym + (PFX[p][0] ? ' (' + PFX[p][0] + ')' : ''); }
  SIM.scale = {
    html: function () { var q = SC[S.sq]; S.sx = Math.max(q[3], Math.min(q[4], S.sx)); return '<div class="oc-ctl"><label>Quantity</label>' + pills('sq', [['len', 'Length (m)'], ['mass', 'Mass (kg)'], ['time', 'Time (s)']], S.sq, 'or') + '</div>' + slider('sx', 'power of ten', q[3], q[4], 1) + canvas('cv-s', 150) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var q = SC[S.sq], n = S.sx, C = ctx2d('cv-s'), o = $('#o-s'); if (!C || !o) return; var g = C.g, W = C.w, H = C.h, x0 = 30, xw = W - 60, yy = 92, lo = q[3], hi = q[4];
      var X = function (e) { return x0 + (e - lo) / (hi - lo) * xw; }, near = q[5].slice().sort(function (a, b) { return Math.abs(a[0] - n) - Math.abs(b[0] - n); })[0];
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 + xw, yy); g.stroke(); g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#5b6785';
      for (var e = Math.ceil(lo / 5) * 5; e <= hi; e += 5) { g.fillRect(X(e) - 0.5, yy, 1, 8); g.fillText(p10(e), X(e), yy + 22); }
      q[5].forEach(function (it) { g.fillStyle = it === near ? '#1a8f5a' : '#2a6be0'; g.beginPath(); g.arc(X(it[0]), yy, it === near ? 6 : 3.5, 0, 7); g.fill(); });
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.moveTo(X(n), yy - 8); g.lineTo(X(n) - 7, yy - 24); g.lineTo(X(n) + 7, yy - 24); g.closePath(); g.fill();
      g.fillStyle = '#c2410c'; g.font = 'bold 14px sans-serif'; g.textAlign = X(n) < 110 ? 'left' : X(n) > W - 110 ? 'right' : 'center'; g.fillText(p10(n) + ' ' + (S.sq === 'mass' ? 'kg' : q[1]), X(n), yy - 32);
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('small', x0, H - 8); g.textAlign = 'right'; g.fillText('large', x0 + xw, H - 8); g.textAlign = 'center'; g.fillText(q[0] + ' on a scale of powers of ten: each step is 10 times bigger', W / 2, 16);
      var pf = prefixed(n + q[2], q[1]), span = hi - lo, d = near[0] - n;
      o.innerHTML = '<div class="oc-eq">' + p10(n) + ' ' + (S.sq === 'mass' ? 'kg' : q[1]) + (pf ? ' = <b>' + pf + '</b>' : ' (beyond the usual prefixes: use the power of ten)') + '</div>' +
        '<div class="oc-good">Nearest marker: ' + esc(near[1]) + ', about ' + p10(near[0]) + ' ' + (S.sq === 'mass' ? 'kg' : q[1]) + (d === 0 ? '.' : ', which is ' + p10(Math.abs(d)) + ' times ' + (d > 0 ? 'bigger' : 'smaller') + ' than your value.') + '</div>' +
        '<p class="oc-why">The ' + q[0].toLowerCase() + 's marked here span ' + span + ' orders of magnitude, from ' + p10(lo) + ' to ' + p10(hi) + ' ' + (S.sq === 'mass' ? 'kg' : q[1]) + '. An order of magnitude is one power of ten. Prefixes step by 1000: every third power of ten gets a new prefix.' + (S.sq === 'mass' ? ' Mass prefixes attach to the gram, not the kilogram: 10⁻⁶ kg is 1 mg, not 1 μkg.' : '') + '</p>' +
        '<p class="oc-small">Values are rounded to the nearest power of ten, as in the usual textbook tables of the range of lengths, masses and time intervals.</p>';
    }
  };

  /* 2 · unit converter */
  SIM.conv = {
    html: function () { return '<div class="oc-ctl"><label>Quantity</label>' + pills('cq', Object.keys(QD).map(function (k) { return [k, QD[k][0]]; }), S.cq) + '</div><div class="oc-ctl"><label>New system of units</label>' + pills('csys', [['cgs', 'CGS (g, cm, s)'], ['own', 'My own units (α kg, β m, γ s)']], S.csys, 'or') + '</div>' + slider('cn', 'value in SI units n₁', 1, 100, 1) +
      (S.csys === 'own' ? slider('ca', 'new mass unit α (kg)', 0.5, 10, 0.5) + slider('cb', 'new length unit β (m)', 0.5, 10, 0.5) + slider('cg', 'new time unit γ (s)', 0.5, 10, 0.5) : '') + canvas('cv-c', 190) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var q = QD[S.cq], d = q[1], own = S.csys === 'own', U = own ? [S.ca, S.cb, S.cg] : [1e-3, 1e-2, 1], C = ctx2d('cv-c'), o = $('#o-c'); if (!C || !o) return;
      var fac = [0, 1, 2].map(function (i) { return Math.pow(1 / U[i], d[i]); }), tot = fac[0] * fac[1] * fac[2], n2 = S.cn * tot, g = C.g, W = C.w, H = C.h, mid = H / 2 + 4, bw = Math.min(90, W / 5), names = ['M', 'L', 'T'], cols = ['#e5484d', '#2a6be0', '#1a8f5a'];
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, mid); g.lineTo(W - 20, mid); g.stroke(); g.font = '12px sans-serif'; g.textAlign = 'center';
      [0, 1, 2].forEach(function (i) { var cx = W * (i + 1) / 4, hgt = d[i] * 22; g.fillStyle = cols[i]; g.fillRect(cx - bw / 2, hgt > 0 ? mid - hgt : mid, bw, Math.abs(hgt)); g.fillStyle = '#14213d'; g.font = 'bold 14px sans-serif'; g.fillText(names[i] + ' power ' + (d[i] > 0 ? '+' : '') + d[i], cx, d[i] >= 0 ? mid + 18 : mid - 10); g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.fillText('(' + names[i] + '₁/' + names[i] + '₂)' + supn(d[i]) + ' = ' + sci(fac[i]), cx, d[i] >= 0 ? mid + 34 : mid - 26); });
      g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText(q[0] + ': dimensions ' + dimStr(d), 20, 16);
      o.innerHTML = '<div class="oc-eq">' + esc(q[0]) + ' ' + dimStr(d) + ' · old units: 1 kg, 1 m, 1 s · new units: ' + (own ? S.ca + ' kg, ' + S.cb + ' m, ' + S.cg + ' s' : '1 g, 1 cm, 1 s') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">n₂ = n₁ (M₁/M₂)' + supn(d[0]) + ' (L₁/L₂)' + supn(d[1]) + ' (T₁/T₂)' + supn(d[2]) + ' = ' + S.cn + ' × ' + sci(fac[0]) + ' × ' + sci(fac[1]) + ' × ' + sci(fac[2]) + ' = <b>' + sci(n2) + '</b> ' + (own ? 'new units' : q[3]) + '</div>' +
        '<div class="oc-good">1 ' + q[2] + ' = ' + sci(tot) + ' ' + (own ? 'units of the new system' : q[3]) + '. ' + (tot > 1 ? 'The new unit is smaller, so the number is bigger.' : tot < 1 ? 'The new unit is bigger, so the number is smaller.' : 'The new unit is the same size.') + '</div>' +
        (S.cq === 'G' ? '<p class="oc-why">For G itself: 6.67 × 10⁻¹¹ N m² kg⁻² becomes ' + sci(6.67e-11 * tot) + ' ' + (own ? 'in the new units' : 'dyne cm² g⁻²') + '.</p>' : S.cq === 'energy' && own ? '<p class="oc-why">The NCERT exercise: 1 calorie = 4.2 J becomes 4.2 α⁻¹ β⁻² γ² in a system with units α kg, β m and γ s. With your sliders that is ' + sci(4.2 * tot) + ' new units.</p>' : '') +
        '<p class="oc-small">The ratios are old unit over new unit. A unit that enters with a negative power (time in a force, length in a pressure) works the other way round.</p>';
    }
  };

  /* 3 · significant figures */
  function nsf(m, d) { var s = String(m); if (d === 0) s = s.replace(/0+$/, ''); return s.length || 1; }
  function roundHE(x, sc) { var y = x * sc, f = Math.floor(y + 1e-9), df = y - f, tie = Math.abs(df - 0.5) < 1e-7; return { v: (tie ? (f % 2 === 0 ? f : f + 1) : Math.round(y)) / sc, tie: tie }; }
  function toSF(x, n) {
    if (x === 0) return { s: '0', tie: false }; var p = Math.floor(Math.log10(Math.abs(x)) + 1e-12), r = roundHE(x, Math.pow(10, n - 1 - p)), v = r.v, p2 = Math.floor(Math.log10(Math.abs(v)) + 1e-12), dec = n - 1 - p2;
    return { s: dec >= 0 ? v.toFixed(dec) : (v / Math.pow(10, p2)).toFixed(n - 1) + ' × ' + p10(p2), tie: r.tie };
  }
  SIM.sig = {
    html: function () { return slider('sa', 'A: digits', 1, 9999, 1) + slider('sad', 'A: decimal places', 0, 3, 1) + slider('sb', 'B: digits', 1, 9999, 1) + slider('sbd', 'B: decimal places', 0, 3, 1) + canvas('cv-g', 130) + '<div class="oc-out" id="o-g"></div>'; },
    update: function () {
      var C = ctx2d('cv-g'), o = $('#o-g'); if (!C || !o) return; var A = S.sa / Math.pow(10, S.sad), B = S.sb / Math.pow(10, S.sbd), sA = A.toFixed(S.sad), sB = B.toFixed(S.sbd), nA = nsf(S.sa, S.sad), nB = nsf(S.sb, S.sbd), g = C.g, W = C.w;
      function draw(str, dec, x, y, lab, n) {
        var first = str.search(/[1-9]/), last = dec === 0 ? str.replace(/0+$/, '').length - 1 : str.length - 1, cx = x; g.font = 'bold 34px monospace'; g.textAlign = 'left';
        for (var i = 0; i < str.length; i++) { var ch = str[i], on = ch !== '.' && i >= first && i <= last; g.fillStyle = ch === '.' ? '#14213d' : on ? '#ff6b0a' : '#b9bfcc'; g.fillText(ch, cx, y); cx += 22; }
        g.font = '12px sans-serif'; g.fillStyle = '#5b6785'; g.fillText(lab + ': ' + n + ' significant figure' + (n > 1 ? 's' : '') + ', ' + dec + ' decimal place' + (dec === 1 ? '' : 's'), x, y + 20);
      }
      draw(sA, S.sad, 24, 48, 'A = ' + sA, nA); draw(sB, S.sbd, Math.max(W / 2, 250), 48, 'B = ' + sB, nB);
      g.font = '11px sans-serif'; g.fillStyle = '#ff6b0a'; g.textAlign = 'left'; g.fillText('■ significant', 24, 104); g.fillStyle = '#b9bfcc'; g.fillText('■ not significant (placeholder zeros)', 110, 104);
      var dp = Math.min(S.sad, S.sbd), ns = Math.min(nA, nB), sum = roundHE(A + B, Math.pow(10, dp)), dif = roundHE(A - B, Math.pow(10, dp)), pr = toSF(A * B, ns), qu = toSF(A / B, ns), tie = sum.tie || dif.tie || pr.tie || qu.tie;
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Operation</th><th>Calculator shows</th><th>Rule</th><th>Report</th></tr>' +
        '<tr><td>A + B</td><td>' + (+(A + B).toFixed(6)) + '</td><td>fewest decimal places: ' + dp + '</td><td><b>' + sum.v.toFixed(dp) + '</b></td></tr>' +
        '<tr><td>A − B</td><td>' + (+(A - B).toFixed(6)) + '</td><td>fewest decimal places: ' + dp + '</td><td><b>' + dif.v.toFixed(dp) + '</b></td></tr>' +
        '<tr><td>A × B</td><td>' + (+(A * B).toPrecision(9)) + '</td><td>fewest significant figures: ' + ns + '</td><td><b>' + pr.s + '</b></td></tr>' +
        '<tr><td>A ÷ B</td><td>' + (+(A / B).toPrecision(9)) + '</td><td>fewest significant figures: ' + ns + '</td><td><b>' + qu.s + '</b></td></tr></table></div>' +
        '<div class="oc-good">Sums and differences follow decimal places; products and quotients follow significant figures. The result can never be more precise than the weaker of the two measurements.</div>' +
        (tie ? '<p class="oc-why">One result here had exactly 5 as the part to drop, so it was rounded to make the last kept digit even.</p>' : '') +
        '<p class="oc-small">A whole number with trailing zeros and no decimal point (for example 1200) is counted here by the textbook rule: those zeros are not significant. For sums it is still treated as known to the units place. Results too large to show without doubtful zeros are written in scientific notation.</p>';
    }
  };

  /* 4 · deduce a formula */
  SIM.dim = {
    html: function () { var t = DT[S.dtar]; return '<div class="oc-ctl"><label>Find a formula for</label>' + pills('dtar', Object.keys(DT).map(function (k) { return [k, DT[k][0]]; }), S.dtar, 'or') + '</div>' + slider('da', 'power a of ' + t[3][0][0], -2, 2, 0.5) + slider('db', 'power b of ' + t[3][1][0], -2, 2, 0.5) + slider('dc', 'power c of ' + t[3][2][0], -2, 2, 0.5) + canvas('cv-m', 200) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var t = DT[S.dtar], pw = [S.da, S.db, S.dc], C = ctx2d('cv-m'), o = $('#o-m'); if (!C || !o) return;
      var rhs = [0, 1, 2].map(function (i) { return pw[0] * t[3][0][1][i] + pw[1] * t[3][1][1][i] + pw[2] * t[3][2][1][i]; }), ok = rhs.every(function (v, i) { return Math.abs(v - t[2][i]) < 1e-9; }), g = C.g, W = C.w, H = C.h, mid = H / 2, u = 20, names = ['M', 'L', 'T'];
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, mid); g.lineTo(W - 20, mid); g.stroke(); g.font = '12px sans-serif'; g.textAlign = 'center';
      [0, 1, 2].forEach(function (i) {
        var cx = W * (i + 1) / 4, a = t[2][i], b = Math.max(-4, Math.min(4, rhs[i])), same = Math.abs(rhs[i] - a) < 1e-9;
        g.fillStyle = '#14213d'; g.fillRect(cx - 44, a > 0 ? mid - a * u : mid, 40, Math.abs(a * u) || 2); g.fillStyle = same ? '#1a8f5a' : '#ff6b0a'; g.fillRect(cx + 4, b > 0 ? mid - b * u : mid, 40, Math.abs(b * u) || 2);
        g.fillStyle = '#14213d'; g.font = 'bold 13px sans-serif'; g.fillText(names[i] + ': needs ' + a + ', you have ' + (+rhs[i].toFixed(2)), cx, H - 10); g.font = '12px sans-serif';
      });
      g.textAlign = 'left'; g.fillStyle = '#14213d'; g.fillText('■ left side (' + t[1] + ')', 20, 16); g.fillStyle = '#c2410c'; g.fillText('■ right side (your powers)', 150, 16);
      var sym = t[3].map(function (x) { return x[0].split(' ').pop(); });
      o.innerHTML = '<div class="oc-eq">' + t[1] + ' = k ' + sym[0] + supn(pw[0]) + ' ' + sym[1] + supn(pw[1]) + ' ' + sym[2] + supn(pw[2]) + ' · left side ' + dimStr(t[2]) + ' · right side ' + dimStr(rhs.map(function (v) { return +v.toFixed(2); })) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + t[3].map(function (x) { return esc(x[0]) + ' ' + dimStr(x[1]); }).join(' · ') + '</div>' +
        (ok ? '<div class="oc-good">Dimensions match. ' + esc(t[5]) + '</div>' : '<div class="oc-alert">Not homogeneous yet: the powers of ' + names.filter(function (n, i) { return Math.abs(rhs[i] - t[2][i]) > 1e-9; }).join(', ') + ' differ. Equate the powers of M, L and T on both sides and solve for a, b and c.</div>') +
        '<p class="oc-why">Three base dimensions give three equations, so three unknown powers can be found, and no more. The dimensionless constant k is invisible to this method, and so is any formula that is a sum of terms or contains a sine, a log or an exponential.</p>';
    }
  };

  /* 5 · pendulum error lab */
  SIM.err = {
    html: function () { return slider('eL', 'length L (cm)', 20, 150, 5) + slider('edL', 'error in length ΔL (mm)', 1, 10, 1) + slider('en', 'oscillations timed n', 1, 50, 1) + slider('edt', 'stopwatch least count Δt (s)', 0.1, 1, 0.1) + canvas('cv-e', 170) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var C = ctx2d('cv-e'), o = $('#o-e'); if (!C || !o) return; var L = S.eL / 100, dL = S.edL / 1000, n = S.en, dt = S.edt, Tp = 2 * Math.PI * Math.sqrt(L / G0), t = n * Tp, rL = dL / L, rT = dt / t, rg = rL + 2 * rT, g = C.g, W = C.w, x0 = 150, xw = W - x0 - 70, mx = Math.max(rg, 0.02);
      g.font = '12px sans-serif'; g.textAlign = 'right';
      [['ΔL / L', rL, '#2a6be0'], ['2 Δt / t', 2 * rT, '#e5484d'], ['Δg / g (sum)', rg, '#ff6b0a']].forEach(function (r, i) { var y = 30 + i * 44; g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText(r[0], x0 - 10, y + 16); g.fillStyle = r[2]; g.fillRect(x0, y, Math.max(2, r[1] / mx * xw), 24); g.textAlign = 'left'; g.fillStyle = '#14213d'; g.fillText(sci(r[1] * 100) + ' %', x0 + Math.max(2, r[1] / mx * xw) + 8, y + 16); });
      g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('Contribution of each measurement to the percentage error in g', 20, 16);
      o.innerHTML = '<div class="oc-eq">T = 2π√(L/g) = ' + sci(Tp) + ' s · time for ' + n + ' oscillation' + (n > 1 ? 's' : '') + ' t = ' + sci(t) + ' s · g = 4π²L/T² = 4π²n²L/t²</div>' +
        '<div class="oc-eq" style="margin-top:6px">Δg/g = ΔL/L + 2Δt/t = ' + sci(rL) + ' + 2 × ' + sci(rT) + ' = ' + sci(rg) + ' → <b>' + sci(rg * 100) + ' %</b> · Δg = ' + sci(rg * G0) + ' m/s²</div>' +
        '<div class="oc-good">Result: g = (' + G0 + ' ± ' + sci(rg * G0, 1) + ') m/s². ' + (2 * rT > rL ? 'The timing error dominates: time more oscillations to shrink it.' : 'The length error dominates now: a finer scale would help more than a better stopwatch.') + '</div>' +
        '<p class="oc-why">The period enters as T², so its relative error counts twice. Timing n oscillations does not change Δt but makes t n times longer, so Δt/t falls as 1/n. Errors add even though T² is in the denominator: you always take the worst case.</p>' +
        '<p class="oc-small">The pendulum is taken to swing with the ideal period for g = 9.8 m/s²; only the measuring errors are modelled. The least count is used as the error of each instrument.</p>';
    }
  };

  /* 6 · vernier calipers and screw gauge */
  SIM.vern = {
    html: function () { return '<div class="oc-ctl"><label>Instrument</label>' + pills('vmode', [['vern', 'Vernier calipers'], ['screw', 'Screw gauge']], S.vmode, 'or') + '</div>' + (S.vmode === 'vern' ? slider('vx', 'true length (mm)', 0, 40, 0.1) + slider('vz', 'zero error (mm)', -0.5, 0.5, 0.1) : slider('sgx', 'true diameter (mm)', 0, 10, 0.01) + slider('sgz', 'zero error (mm)', -0.05, 0.05, 0.01)) + canvas('cv-v', 180) + '<div class="oc-out" id="o-v"></div>'; },
    update: function () {
      var C = ctx2d('cv-v'), o = $('#o-v'); if (!C || !o) return; var g = C.g, W = C.w, H = C.h, k; g.font = '11px sans-serif'; g.textAlign = 'center';
      if (S.vmode === 'vern') {
        var P = Math.round((S.vx + S.vz) * 10), msr = Math.floor(P / 10), vsd = P - 10 * msr, pos = P / 10, s = Math.max(10, Math.min(16, W / 44)), v0 = pos - 7, ym = 70, X = function (mm) { return (mm - v0) * s; };
        g.fillStyle = '#eef2fb'; g.fillRect(0, ym - 44, W, 44); g.strokeStyle = '#14213d'; g.lineWidth = 1; g.strokeRect(0, ym - 44, W, 44);
        for (k = Math.ceil(v0); X(k) < W; k++) { var big = k % 10 === 0, half = k % 5 === 0; g.fillStyle = '#14213d'; g.fillRect(X(k) - 0.5, ym - (big ? 22 : half ? 16 : 10), 1, big ? 22 : half ? 16 : 10); if (half) g.fillText(k, X(k), ym - 28); }
        g.fillStyle = '#fff4e8'; g.fillRect(X(pos) - 8, ym, 9 * s + 16, 46); g.strokeStyle = '#c2410c'; g.strokeRect(X(pos) - 8, ym, 9 * s + 16, 46);
        for (k = 0; k <= 10; k++) { var hit = k === vsd; g.fillStyle = hit ? '#1a8f5a' : '#c2410c'; g.fillRect(X(pos + 0.9 * k) - (hit ? 1.5 : 0.5), ym, hit ? 3 : 1, k % 5 === 0 ? 18 : 12); if (k % 5 === 0 || hit) g.fillText(k, X(pos + 0.9 * k), ym + 32); }
        g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('main scale (mm)', 8, ym - 50); g.fillText('vernier scale: 10 divisions = 9 mm', 8, ym + 62); g.fillStyle = '#1a8f5a'; g.fillText('green: the vernier division that lines up with a main-scale mark', 8, H - 10);
        var obs = P / 10;
        o.innerHTML = '<div class="oc-eq">Least count = 1 MSD − 1 VSD = 1 − 0.9 = 0.1 mm · main-scale reading = ' + msr + ' mm · coinciding vernier division = ' + vsd + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Observed = ' + msr + ' + ' + vsd + ' × 0.1 = ' + obs.toFixed(1) + ' mm · zero error = ' + (S.vz > 0 ? '+' : '') + S.vz + ' mm · correct = observed − zero error = <b>' + (obs - S.vz).toFixed(1) + ' mm</b></div>' +
          (msr < 0 ? '<div class="oc-alert">With the jaws nearly closed and a negative zero error, the vernier zero lies to the left of the main-scale zero. Division ' + vsd + ' coincides, so the reading is −(10 − ' + vsd + ') × 0.1 = ' + obs.toFixed(1) + ' mm.</div>' : '') +
          '<p class="oc-why">Read the main scale at the zero of the vernier, not at the edge of the jaw. The zero error is what the instrument reads with the jaws closed; set the length to 0 to see it. A positive zero error is subtracted, a negative one is added.</p>';
      } else {
        var Q = Math.round((S.sgx + S.sgz) * 100), m = Math.floor(Q / 50), csr = Q - 50 * m, lsr = m * 0.5, ps = Q / 100, sc = Math.max(24, Math.min(40, W / 18)), w0 = ps - 5, yr = 70, XX = function (mm) { return (mm - w0) * sc + 10; };
        g.fillStyle = '#eef2fb'; g.fillRect(0, yr - 30, XX(ps), 60); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, yr); g.lineTo(XX(ps), yr); g.stroke();
        for (k = Math.max(0, Math.ceil(w0 * 2)); k <= m; k++) { var whole = k % 2 === 0; g.fillStyle = '#14213d'; g.fillRect(XX(k / 2) - 0.5, whole ? yr - 14 : yr, 1, 14); if (whole) g.fillText(k / 2, XX(k / 2), yr - 18); }
        g.fillStyle = '#fff4e8'; g.fillRect(XX(ps), yr - 62, 130, 124); g.strokeStyle = '#c2410c'; g.strokeRect(XX(ps), yr - 62, 130, 124);
        for (k = -6; k <= 6; k++) { var dv = ((csr + k) % 50 + 50) % 50, yy = yr - k * 9; g.fillStyle = k === 0 ? '#1a8f5a' : '#c2410c'; g.fillRect(XX(ps), yy - (k === 0 ? 1.5 : 0.5), dv % 5 === 0 ? 22 : 12, k === 0 ? 3 : 1); if (dv % 5 === 0 || k === 0) { g.textAlign = 'left'; g.fillText(dv, XX(ps) + 28, yy + 4); g.textAlign = 'center'; } }
        g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('linear scale (mm): whole millimetres above the line, half millimetres below', 8, H - 26); g.fillText('thimble: 50 circular divisions; green is the division on the reference line', 8, H - 10);
        var ob = Q / 100;
        o.innerHTML = '<div class="oc-eq">Least count = pitch / divisions = 0.5 / 50 = 0.01 mm · linear scale reading = ' + lsr.toFixed(1) + ' mm · circular scale reading = ' + csr + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Observed = ' + lsr.toFixed(1) + ' + ' + csr + ' × 0.01 = ' + ob.toFixed(2) + ' mm · zero error = ' + (S.sgz > 0 ? '+' : '') + S.sgz + ' mm · correct = observed − zero error = <b>' + (ob - S.sgz).toFixed(2) + ' mm</b></div>' +
          (m < 0 ? '<div class="oc-alert">Negative zero error: with the studs touching, the zero of the circular scale has gone past the reference line. Division ' + csr + ' is on the line, so the reading is −(50 − ' + csr + ') × 0.01 = ' + ob.toFixed(2) + ' mm.</div>' : '') +
          '<p class="oc-why">One full turn of the thimble moves it one pitch (0.5 mm) along the sleeve, and the 50 divisions split that turn into steps of 0.01 mm. Check whether the half-millimetre mark has appeared before adding the circular reading. Turn the screw in one direction only, to avoid backlash error.</p>';
      }
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  function jeeRow() { return ANA && ANA.jee && ANA.main && ANA.jee[ANA.main] ? ANA.jee[ANA.main] : null; }

  function renderStart() {
    var ce = jeeRow();
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 1 is the grammar of physics: units, significant figures and dimensions are used in every later physics chapter. It is short and scoring, and the habits it builds (a unit with every answer, the right number of figures, a dimension check) save marks all year.</p>' +
      '<ol class="oc-steps"><li><b>The SI system.</b> Learn the seven base quantities and units, and that each is now defined by a fixed constant. Use the powers of ten ruler to get a feel for prefixes and the range of sizes.</li>' +
      '<li><b>Significant figures.</b> Learn the counting rules, then the two arithmetic rules: decimal places for sums, significant figures for products. Practise in the calculator simulation.</li>' +
      '<li><b>Dimensions.</b> Build the dimensional formulae of force, energy, power, pressure and G from their defining equations until you can write them without thinking.</li>' +
      '<li><b>Three uses of dimensions.</b> Check an equation, convert a unit, deduce a relation. Know the limits of the method.</li>' +
      '<li><b>JEE extensions.</b> Combination of errors, least count, vernier calipers and screw gauge. These are in the JEE Main syllabus and in your practical work, though not in the rationalised NCERT chapter.</li></ol>' +
      '<h3 class="oc-sub">Six results to know cold</h3><div class="oc-grid oc-g3">' + [['[F] = [M L T⁻²]', 'force: the root of most dimensional formulae'], ['[E] = [M L² T⁻²]', 'work, energy and torque'], ['n₁u₁ = n₂u₂', 'bigger unit, smaller number'], ['× ÷ : fewest significant figures', 'products and quotients'], ['+ − : fewest decimal places', 'sums and differences'], ['ΔZ/Z = pΔA/A + qΔB/B', 'errors add, powers multiply (JEE)']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Short questions, exact rules</h3><p>Expect one-mark to three-mark questions: count significant figures, round a calculated result, write a dimensional formula, check an equation, derive the pendulum formula, convert a unit. Each school sets its own Class 11 paper, so ask your teacher which sections are included.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Dimensions and errors</h3><p>Questions come from dimensional formulae and matching, the dimensions of constants in an equation, percentage error in a derived quantity, and vernier or screw gauge readings. They are quick marks if the rules are automatic.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every rule and formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">SI prefixes</h3><div class="oc-grid oc-g4">' + [['tera (T)', '10¹²'], ['giga (G)', '10⁹'], ['mega (M)', '10⁶'], ['kilo (k)', '10³'], ['centi (c)', '10⁻²'], ['milli (m)', '10⁻³'], ['micro (μ)', '10⁻⁶'], ['nano (n)', '10⁻⁹'], ['pico (p)', '10⁻¹²'], ['femto (f)', '10⁻¹⁵'], ['1 Å', '10⁻¹⁰ m'], ['1 light year', '9.46 × 10¹⁵ m']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Dimensionless quantities</h3><p>Plane angle, solid angle, strain, relative density, refractive index, the coefficient of friction, π and every pure number, and the argument of any sine, cosine, logarithm or exponential.</p>' +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers a skill this chapter is examined on.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = jeeRow(), L = ANA.links || {}, nm = esc(ANA.main || 'this chapter');
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 1 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to tag. This page shows the marks the CBSE Class 11 curriculum gives to this part of the syllabus, and how often the chapter was asked in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks for ' + esc(ANA.unit_label || 'this group of units') + '. CBSE gives one figure for the group, not for each chapter. Each school sets its own Class 11 paper, so the split inside the group can differ: ask your teacher.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + nm + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">No JEE Main 2026 count is available for this chapter right now.</p></div>') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard questions in JEE Main 2026</p></div>' : '') + '</div>';
    if (ce && ce.pp && ce.pp.length) {
      var mx = Math.max.apply(null, ce.pp) || 1, names = ANA.shift_names || [];
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + nm + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>';
    }
    if (ce && ce.topics && ce.topics.length) html += '<h3 class="oc-sub">🎯 What JEE Main asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    html += '<h3 class="oc-sub">🧭 What this means for you</h3><ul class="oc-list"><li class="oc-rule"><b>School exam</b><span class="oc-small">Significant figures and dimensional analysis are the NCERT core of this chapter. Short, rule-based questions: learn the rules exactly.</span></li><li class="oc-rule"><b>JEE Main</b><span class="oc-small">Add errors in measurement, least count, vernier calipers and screw gauge. They are in the JEE Main syllabus although the rationalised NCERT chapter leaves them out.</span></li></ul>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows ' + nm + ' separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign this chapter from the JEE Physics bank.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, with their topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The results and methods to know by heart</h3><ol class="oc-steps">' +
      ['The seven SI base quantities, their units and symbols, and the two dimensionless units (radian, steradian).', 'The five counting rules for significant figures, with one example of each.', 'The two arithmetic rules (decimal places for + and −, significant figures for × and ÷) and the rounding rule for an exact 5.', 'Dimensional formulae of force, work, power, pressure, momentum, G and the Planck constant, each built from a defining equation.', 'The pendulum derivation by dimensions: T = k√(l/g), with the reason k cannot be found.', 'Unit conversion with n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c: joule to erg, newton to dyne.', 'For JEE: the three error-combination rules, and the reading and zero-error correction of a vernier calipers and a screw gauge.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the unit with every numerical answer; a bare number loses the mark.', 'Round only the final answer, and say which rule you used (significant figures or decimal places).', 'In a dimension check, write the dimensions of every term, then state the conclusion: “dimensionally consistent”, not “correct”.', 'In a derivation by dimensions, state the assumption (which quantities the result depends on) and end with the limitation about the constant k.', 'Use square brackets for dimensions, [M L T⁻²], and powers of M, L, T in that order.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For matching questions, reduce each quantity to M, L, T (and A) through one simple formula you trust.', 'For constants inside an equation, use homogeneity term by term; anything inside sin, log or an exponential is dimensionless.', 'For percentage error, write the formula as a product of powers first; then add the relative errors, each multiplied by its power.', 'For vernier and screw gauge questions, find the least count first, then the reading, then subtract the zero error with its sign.', 'Check the answer options for significant figures: the least count decides how many digits a reading can have.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: SI units, prefixes and conversions, significant figures and rounding. Powers of ten ruler and the significant figures calculator. Do the NCERT exercises on significant figures and conversions.'], ['Days 4 to 7', 'Topics 5 to 9: dimensional formulae, checking equations, deducing relations, then the JEE extensions on errors and instruments. Converter, formula-deducing, error and vernier simulations. Finish with the NCERT dimension exercises and ten JEE questions on errors.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['sq', 'csys', 'dtar', 'vmode'].indexOf(d.pill) > -1) return rerender();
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
