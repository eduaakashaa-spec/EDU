/* Physics Studio (Class 11), Chapter 1 Units and Measurement: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Follows the rationalised NCERT chapter (SI units, significant figures, dimensions). Errors in measurement are not in that chapter:
   they appear once, marked enrichment (JEE Main). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function small(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }

  // ---- figures (each a function, so every place gets its own copy)
  // the seven SI base quantities and units
  function figSI() {
    var rows = [['Quantity', 'Unit', 'Symbol'], ['length', 'metre', 'm'], ['mass', 'kilogram', 'kg'], ['time', 'second', 's'], ['electric current', 'ampere', 'A'],
      ['temperature', 'kelvin', 'K'], ['amount of substance', 'mole', 'mol'], ['luminous intensity', 'candela', 'cd']];
    return F.svg(210, 124, F.grid(4, 4, [104, 58, 44], 14.5, rows, { s: 9.5 }), 'table of the seven SI base quantities with their units and symbols');
  }
  // plane angle and solid angle
  function figAngle() {
    var cx = 22, cy = 96, r = 80, th = 0.6, s = '';
    var ax = cx + r, ay = cy, bx = cx + r * Math.cos(th), by = cy - r * Math.sin(th);
    s += F.line(cx, cy, ax, ay, { c: C.navy }) + F.line(cx, cy, bx, by, { c: C.navy }) +
      F.path('M' + ax + ' ' + ay + ' A' + r + ' ' + r + ' 0 0 0 ' + bx.toFixed(1) + ' ' + by.toFixed(1), { c: C.or, w: 2.4 }) +
      F.angle(cx, cy, 20, 0, th * 180 / Math.PI, 'θ', { c: C.navy }) + M(cx + r / 2, cy + 9, 'r') + M(cx + r + 9, cy - 24, 's') + F.dot(cx, cy) +
      T(58, 12, 'θ = s / r  (rad)', { s: 10.5 });
    // solid angle: a cone from a point to a patch of area A on a sphere of radius r
    var px = 132, py = 92;
    s += F.line(px, py, 190, 50, { c: C.navy, w: 1.3 }) + F.line(px, py, 190, 98, { c: C.navy, w: 1.3 }) + F.ell(190, 74, 7, 24, 'rgba(255,107,10,.25)', C.or) + F.dot(px, py) +
      M(160, 106, 'r') + M(198, 52, 'A', { s: 12 }) + T(160, 12, 'Ω = A / r²  (sr)', { s: 10.5 });
    return F.svg(210, 112, s, 'plane angle theta equals arc length s over radius r in radian; solid angle omega equals area A over r squared in steradian');
  }
  // 1 m squared is 10 to the 4 square centimetres
  function figSquare() {
    var x0 = 20, y0 = 14, a = 80, s = F.rect(x0, y0, a, a, { fill: C.f1, c: C.navy }), i;
    for (i = 1; i < 10; i++) s += F.line(x0 + i * a / 10, y0, x0 + i * a / 10, y0 + a, { c: C.f3, w: 0.6 }) + F.line(x0, y0 + i * a / 10, x0 + a, y0 + i * a / 10, { c: C.f3, w: 0.6 });
    s += M(x0 + a / 2, y0 + a + 10, '1 m = 100 cm', { s: 11 }) + T(156, 34, '1 m²', { s: 12 }) + T(156, 52, '= 100 × 100 cm²', { s: 10, b: 0, c: C.ink }) +
      T(156, 70, '= 10⁴ cm²', { s: 12, c: C.or }) + small(156, 92, 'square the factor', { c: C.mut });
    return F.svg(210, 118, s, 'a square of side 1 metre holds 100 by 100 squares of side 1 centimetre, so 1 square metre is ten thousand square centimetres');
  }
  // counting significant figures in 0.002308 and in 4.700 × 10³
  function figSig() {
    var s = '', d = ['0', '.', '0', '0', '2', '3', '0', '8'], x = 16, i;
    for (i = 0; i < d.length; i++) {
      var sig = i >= 4, w = d[i] === '.' ? 8 : 18;
      if (d[i] !== '.') s += F.rect(x, 18, w, 22, { fill: sig ? C.f2 : '#f1f1f1', c: sig ? C.navy : C.f3, w: 1.1, r: 3 });
      s += F.lab(x + w / 2, 30, d[i], { s: 14, b: 1, c: sig ? C.navy : C.mut });
      x += w + 3;
    }
    s += F.line(16, 46, 81, 46, { c: C.mut, w: 1.2 }) + small(48, 56, 'placeholders', { c: C.mut }) + F.line(89, 46, 173, 46, { c: C.navy, w: 1.6 }) + small(131, 56, '4 significant', { c: C.navy, b: 1 });
    s += T(105, 82, '4.700 × 10³ m: also 4', { s: 11.5 }) + small(105, 98, 'the power of ten never counts', { c: C.mut });
    return F.svg(210, 108, s, 'in 0.002308 the leading zeros are placeholders and the digits 2, 3, 0, 8 are the four significant figures; 4.700 times ten cubed also has four');
  }
  // rounding off an exact 5: to the even neighbour (drawn to scale on a number line)
  function figRound() {
    var X = function (v) { return 18 + (v - 2.73) / 0.03 * 174; }, s = '', k;
    s += F.line(X(2.73), 60, X(2.76), 60, { c: C.mut, w: 1.3 });
    for (k = 0; k <= 6; k++) { var v = 2.73 + k * 0.005, big = k % 2 === 0; s += F.line(X(v), 60 - (big ? 6 : 3), X(v), 60 + (big ? 6 : 3), { c: C.mut, w: 1 }); if (big) s += F.lab(X(v), 76, v.toFixed(2), { s: 10, c: C.ink }); }
    s += F.dot(X(2.735), 60, C.or, 3.4) + F.dot(X(2.745), 60, C.or, 3.4) + F.dot(X(2.74), 60, C.ok, 4);
    s += F.path('M' + X(2.735).toFixed(1) + ' 54 Q' + X(2.7375).toFixed(1) + ' 36 ' + (X(2.74) - 2).toFixed(1) + ' 52', { c: C.or, w: 1.4 }) + F.arrow(X(2.74) - 6, 47, X(2.74) - 2, 53, { c: C.or, h: 6, w: 1.2 });
    s += F.path('M' + X(2.745).toFixed(1) + ' 54 Q' + X(2.7425).toFixed(1) + ' 36 ' + (X(2.74) + 2).toFixed(1) + ' 52', { c: C.or, w: 1.4 }) + F.arrow(X(2.74) + 6, 47, X(2.74) + 2, 53, { c: C.or, h: 6, w: 1.2 });
    s += small(4, 22, '2.735: odd 3, up', { a: 'start', c: C.or }) + small(206, 22, '2.745: even 4, drop', { a: 'end', c: C.or });
    s += T(105, 98, 'both round to 2.74', { s: 11, c: C.ok });
    return F.svg(210, 108, s, 'on a number line 2.735 rounds up to 2.74 because 3 is odd, and 2.745 rounds down to 2.74 because 4 is even');
  }
  // dimensions grow from force: times L gives work, over L squared gives pressure, over T gives power
  function figDims() {
    function box(x, y, w, top, dim, col) { return F.rect(x, y, w, 30, { fill: col === C.or ? C.or2 : C.f1, c: col || C.navy, r: 5, w: 1.3 }) + T(x + w / 2, y + 10, top, { s: 9.5, c: col || C.navy }) + small(x + w / 2, y + 22, dim, { s: 9.5 }); }
    var s = box(64, 6, 82, 'force', '[M L T⁻²]', C.or) + box(4, 66, 82, 'work, energy', '[M L² T⁻²]') + box(124, 66, 82, 'pressure', '[M L⁻¹ T⁻²]') + box(4, 120, 82, 'power', '[M L² T⁻³]');
    s += F.arrow(88, 37, 56, 64, { c: C.navy, w: 1.3, h: 6 }) + F.arrow(122, 37, 154, 64, { c: C.navy, w: 1.3, h: 6 }) + F.arrow(45, 97, 45, 118, { c: C.navy, w: 1.3, h: 6 });
    s += small(58, 46, '× L', { c: C.or, b: 1, a: 'end' }) + small(152, 46, '÷ L²', { c: C.or, b: 1, a: 'start' }) + small(52, 108, '÷ T', { c: C.or, b: 1, a: 'start' }) +
      small(162, 118, 'stress, modulus:', { s: 9.5, c: C.mut }) + small(162, 130, 'same as pressure', { s: 9.5, c: C.mut });
    return F.svg(210, 154, s, 'dimensional formulae grow from force: times length gives work, divided by area gives pressure, work divided by time gives power');
  }
  // homogeneity: every term of x = x0 + v0 t + half a t squared is a length
  function figHomog() {
    var s = '', xs = [22, 64, 108, 164], tx = ['x', 'x₀', 'v₀t', '½at²'];
    s += T(43, 22, '=', { s: 14, c: C.ink }) + T(86, 22, '+', { s: 14, c: C.ink }) + T(136, 22, '+', { s: 14, c: C.ink });
    xs.forEach(function (x, i) { s += M(x, 22, tx[i], { s: 14, c: C.navy }) + F.arrow(x, 32, x, 46, { c: C.mut, w: 1.1, h: 5 }) + F.rect(x - 15, 50, 30, 20, { fill: C.ok2, c: C.ok, r: 4, w: 1.2 }) + T(x, 60, '[L]', { s: 10.5, c: C.ok }); });
    s += T(105, 88, 'v = u + at²  ✗', { s: 11, c: C.bad }) + small(105, 102, 'at² is [L], v is [L T⁻¹]', { c: C.bad });
    return F.svg(210, 110, s, 'each term of x equals x nought plus v nought t plus half a t squared has the dimension of length, so it is consistent; v equals u plus a t squared is not');
  }
  // simple pendulum: what T can depend on
  function figPend() {
    var px = 70, py = 14, l = 78, a = 22 * Math.PI / 180, bx = px + l * Math.sin(a), by = py + l * Math.cos(a), s = '';
    s += F.rect(30, 6, 80, 8, { fill: C.f2, c: C.navy, w: 1.2 }) + F.line(px, py, px, py + l + 6, { c: C.mut, w: 1, dash: 1 }) + F.line(px, py, bx, by, { c: C.ink, w: 1.4 });
    s += F.angle(px, py, 22, 270, 292, '', { c: C.mut }) + M((px + bx) / 2 + 9, (py + by) / 2 - 4, 'l') + '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="9" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>' +
      M(bx - 15, by + 9, 'm') + F.vec(bx, by + 12, bx, by + 28, 'g', { c: C.navy, oy: -2, ox: 8 });
    s += T(154, 34, 'T = k lᵃ gᵇ mᶜ', { s: 10.5 }) + small(154, 54, 'a = ½, b = −½, c = 0', { c: C.ink }) + T(154, 78, 'T = k √(l / g)', { s: 11, c: C.or }) + small(154, 96, 'k = 2π from theory', { c: C.mut });
    return F.svg(210, 134, s, 'a simple pendulum of length l and bob mass m with g pointing down; matching dimensions gives T proportional to the square root of l over g');
  }
  // unit conversion with dimensions: joule to erg
  function figConv() {
    var s = F.rect(6, 10, 70, 44, { fill: C.f1, c: C.navy, r: 6 }) + T(41, 24, 'SI', { s: 10, c: C.mut }) + T(41, 41, '1 J', { s: 13 }) +
      F.rect(134, 10, 70, 44, { fill: C.or2, c: C.or, r: 6 }) + T(169, 24, 'CGS', { s: 10, c: C.mut }) + T(169, 41, '10⁷ erg', { s: 13, c: C.or }) + F.arrow(80, 32, 130, 32, { c: C.or, w: 1.6 });
    s += small(105, 72, '1 kg m² s⁻² = (10³ g)(10² cm)² s⁻²', { s: 10 }) + small(105, 88, '= 10³ × 10⁴ g cm² s⁻² = 10⁷ erg', { s: 10 }) + T(105, 106, 'old over new, to the power', { s: 10, c: C.navy });
    return F.svg(210, 116, s, 'one joule is one kilogram metre squared per second squared, which is ten to the seven gram centimetre squared per second squared, ten million erg');
  }
  // km/h and m/s
  function figKmh() {
    var s = F.rect(8, 18, 70, 34, { fill: C.f1, c: C.navy, r: 6 }) + T(43, 35, '72 km/h', { s: 12 }) + F.rect(132, 18, 70, 34, { fill: C.ok2, c: C.ok, r: 6 }) + T(167, 35, '20 m/s', { s: 12, c: C.ok });
    s += F.arrow(82, 28, 128, 28, { c: C.or, w: 1.5, h: 6 }) + F.arrow(128, 44, 82, 44, { c: C.navy, w: 1.5, h: 6 }) + small(105, 14, '× 5/18', { c: C.or, b: 1 }) + small(105, 58, '× 18/5', { c: C.navy, b: 1 });
    s += small(105, 80, '1 km/h = 1000 m / 3600 s = 5/18 m/s', { s: 10 });
    return F.svg(210, 92, s, 'multiply kilometres per hour by five eighteenths to get metres per second; 72 kilometres per hour is 20 metres per second');
  }
  // the two arithmetic rules
  function figRules() {
    var s = F.rect(4, 8, 98, 70, { fill: C.f1, c: C.navy, r: 6 }) + T(53, 22, '× and ÷', { s: 12 }) + small(53, 40, 'fewest significant', { s: 9.5 }) + small(53, 52, 'figures', { s: 9.5 }) + small(53, 68, '4.237/2.51 = 1.69', { s: 9.5, c: C.or });
    s += F.rect(108, 8, 98, 70, { fill: C.ok2, c: C.ok, r: 6 }) + T(157, 22, '+ and −', { s: 12, c: C.ok }) + small(157, 40, 'fewest decimal', { s: 9.5 }) + small(157, 52, 'places', { s: 9.5 }) + small(157, 68, '12.9 − 7.06 = 5.8', { s: 9.5, c: C.or });
    return F.svg(210, 86, s, 'multiply or divide: keep the fewest significant figures; add or subtract: keep the fewest decimal places');
  }
  // errors (enrichment): accuracy and precision on two targets
  function figTarget() {
    function tgt(cx, cy, pts) {
      var s = F.circ(cx, cy, 30, { fill: '#ffffff', c: C.f3, w: 1.2 }) + F.circ(cx, cy, 19, { c: C.f3, w: 1.2 }) + F.circ(cx, cy, 8, { fill: C.or2, c: C.or, w: 1.2 });
      pts.forEach(function (p) { s += F.dot(cx + p[0], cy + p[1], C.navy, 2.6); }); return s;
    }
    var s = tgt(55, 42, [[17, -15], [20, -12], [15, -11], [19, -17]]) + tgt(165, 42, [[2, -1], [-2, 2], [1, 3], [-1, -2]]);
    s += small(55, 86, 'precise only', { s: 9.5, c: C.ink }) + small(165, 86, 'accurate and precise', { s: 9.5, c: C.ok });
    return F.svg(220, 96, s, 'two targets: readings grouped tightly away from the centre are precise but not accurate; readings grouped at the centre are accurate and precise');
  }
  // the hub: a rod measured with a centimetre scale, drawn to scale
  function figHub() {
    var x0 = 20, u = 38, s = '', k;
    s += F.rect(x0 - 8, 70, 5 * u + 16, 34, { fill: '#fdf3df', c: C.amber, w: 1.3, r: 3 });
    for (k = 0; k <= 50; k++) { var x = x0 + k * u / 10, h = k % 10 === 0 ? 14 : k % 5 === 0 ? 10 : 6; s += F.line(x, 70, x, 70 + h, { c: C.ink, w: k % 10 === 0 ? 1.2 : 0.7 }); if (k % 10 === 0) s += F.lab(x, 96, String(k / 10), { s: 10, c: C.ink }); }
    s += F.rect(x0, 50, 4.7 * u, 16, { fill: C.f2, c: C.navy, w: 1.4, r: 2 }) + F.line(x0 + 4.7 * u, 46, x0 + 4.7 * u, 84, { c: C.or, w: 1.4, dash: 1 });
    s += T(x0 + 4.7 * u + 4, 40, '4.70 cm', { s: 12, c: C.or, a: 'end' }) + small(226, 62, 'cm', { c: C.mut, a: 'end' });
    s += T(115, 16, 'measurement = n × u', { s: 12.5 }) + small(115, 122, '4.70 cm = 0.0470 m: three', { c: C.ink }) + small(115, 136, 'significant figures either way', { c: C.ink });
    return F.svg(230, 146, s, 'a rod measured as 4.70 centimetres on a centimetre scale; written as 0.0470 metre it still has three significant figures');
  }

  window.SX = {
    studio: 'physics11', id: 'ch1',

    sheet: {
      title: 'Units and Measurement',
      sub: 'SI units, significant figures and dimensional analysis, on one page. Dimensions and unit conversion are asked often in JEE Main and NEET.',
      parts: [
        { name: 'Units and significant figures', panels: [
          { name: 'SI base units', fig: figSI(), f: ['Measurement $= n\\,u$', '$n_1 u_1 = n_2 u_2$'],
            pts: ['A bigger unit gives a smaller number', 'Derived units are products and ratios of base units: N, J, W, Pa', 'Since 2019 each base unit is fixed by a constant of nature, for example $c$ for the metre'] },
          { name: 'Plane and solid angle', fig: figAngle(), f: ['$d\\theta = \\dfrac{ds}{r}$ rad', '$d\\Omega = \\dfrac{dA}{r^2}$ sr'],
            pts: ['Ratios of like quantities: units, but no dimensions', 'Full circle $2\\pi$ rad; whole sphere $4\\pi$ sr'] },
          { name: 'Prefixes and conversion', fig: figSquare(), f: ['$1$ km/h $= \\dfrac{5}{18}$ m/s', '$1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3$'],
            pts: ['milli, micro, nano, pico: $10^{-3}, 10^{-6}, 10^{-9}, 10^{-12}$', 'kilo, mega, giga: $10^{3}, 10^{6}, 10^{9}$', 'Square or cube the factor with the unit'] },
          { name: 'Counting significant figures', fig: figSig(),
            pts: ['Non-zero digits and zeros between them count', 'Leading zeros never count: $0.002308$ has 4', 'Trailing zeros after a decimal point count: $3.500$ has 4', 'In $a \\times 10^{b}$ count only the digits of $a$', 'A change of unit never changes the count'] },
          { name: 'Arithmetic rules', fig: figRules(), f: ['$4.237\\ \\text{g} \\div 2.51\\ \\text{cm}^3 = 1.69\\ \\text{g cm}^{-3}$', '$436.32 + 227.2 + 0.301 = 663.8$'],
            pts: ['Multiply or divide: fewest significant figures', 'Add or subtract: fewest decimal places', 'Exact numbers (the 2 in $2r$, a count) do not limit the answer'] },
          { name: 'Rounding off', fig: figRound(),
            pts: ['Dropped digit more than 5: raise the last digit', 'Less than 5: leave it', 'Exactly 5: leave an even digit, raise an odd one', 'Keep one extra digit in middle steps'] }
        ] },
        { name: 'Dimensions', panels: [
          { name: 'Dimensional formula', fig: figDims(), f: ['$[F] = [\\mathrm{M\\,L\\,T^{-2}}]$', '$[G] = [\\mathrm{M^{-1}\\,L^{3}\\,T^{-2}}]$', '$[h] = [\\mathrm{M\\,L^{2}\\,T^{-1}}]$'],
            pts: ['Powers of M, L, T (and A, K, mol, cd) in a quantity', 'Angle, strain, refractive index: dimensionless', 'Constants such as $G$ and $h$ have dimensions; $2\\pi$ does not'] },
          { name: 'Homogeneity', fig: figHomog(), f: ['Every term has the same dimensions'],
            pts: ['Only like quantities can be added, subtracted or equated', 'Arguments of sin, log and $e^x$ are dimensionless', 'Wrong dimensions: surely wrong. Right dimensions: not proof of right'] },
          { name: 'Deducing a relation', fig: figPend(), f: ['$T = k\\sqrt{\\dfrac{l}{g}}$'],
            pts: ['Guess the quantities, write powers, match M, L and T', '$k$ (here $2\\pi$) is not found by dimensions'] },
          { name: 'Converting units', fig: figConv(), f: ['$n_2 = n_1\\left[\\dfrac{M_1}{M_2}\\right]^{a}\\left[\\dfrac{L_1}{L_2}\\right]^{b}\\left[\\dfrac{T_1}{T_2}\\right]^{c}$', '$1$ N $= 10^{5}$ dyne'],
            pts: ['$G = 6.67 \\times 10^{-11}$ SI $= 6.67 \\times 10^{-8}$ CGS'] },
          { name: 'Limits of dimensional analysis', f: ['Cannot find $\\tfrac{1}{2}$, $2\\pi$ or any pure number'],
            pts: ['Fails for sums such as $s = ut + \\tfrac{1}{2}at^2$', 'Fails for sin, log and exponential relations', 'M, L and T give at most three equations, so three unknown powers'] },
          { name: 'Errors (enrichment, JEE Main)', fig: figTarget(), f: ['$Z = A \\pm B$: $\\Delta Z = \\Delta A + \\Delta B$', '$Z = \\dfrac{A^{p}B^{q}}{C^{r}}$: $\\dfrac{\\Delta Z}{Z} = p\\dfrac{\\Delta A}{A} + q\\dfrac{\\Delta B}{B} + r\\dfrac{\\Delta C}{C}$'],
            pts: ['Not in the rationalised NCERT chapter', 'Errors always add, even for a difference or a quotient'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['km/h to m/s: $\\times \\dfrac{5}{18}$, so $72$ km/h $= 20$ m/s', 'Force is $[\\mathrm{M\\,L\\,T^{-2}}]$: $\\times$ L for work, $\\div$ L² for pressure', 'Old unit over new unit, raised to the dimension'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Converting cm² with the factor for cm: $1\\ \\text{cm}^2 = 10^{-4}\\ \\text{m}^2$, not $10^{-2}$', 'Counting leading zeros as significant', 'Saying a formula is correct because its dimensions match', 'Using the significant-figure rule for an addition'] },
        { kind: 'key', title: 'Same dimensions', items: ['Work, energy, torque: $[\\mathrm{M\\,L^{2}\\,T^{-2}}]$', 'Pressure, stress, modulus: $[\\mathrm{M\\,L^{-1}\\,T^{-2}}]$', 'Frequency, angular velocity: $[\\mathrm{T^{-1}}]$', 'Planck constant, angular momentum: $[\\mathrm{M\\,L^{2}\\,T^{-1}}]$'] }
      ]
    },

    tips: {
      title: 'Units and Measurement',
      tagline: 'A number without a unit is not a measurement, and an equation is only as good as its dimensions.',
      about: { text: 'Every measurement is a <b>number times a unit</b>. The SI system has seven base units; all others are built from them. <b>Significant figures</b> show how precise a value is, and <b>dimensions</b> show what a quantity is made of, so you can check and even build formulas.', fig: figHub() },
      example: { text: 'A sheet is $4.234$ m long and $1.005$ m wide. Area $= 4.234 \\times 1.005 = 4.25517$, which is $4.255\\ \\text{m}^2$ to four significant figures, because both lengths have four.', fig: figRules() },
      remember: ['Convert every value to SI before you substitute', 'Count figures for $\\times, \\div$; count decimal places for $+, -$', 'Dimensions can prove a formula wrong, never prove it right'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Multiply by one', how: 'A conversion factor is 1 written usefully, such as $\\dfrac{1000\\ \\text{m}}{1\\ \\text{km}}$. For speed, km/h $\\times \\dfrac{5}{18}$ gives m/s.', fig: figKmh(),
          ex: ['$90$ km/h $= 90 \\times \\dfrac{5}{18} = 25$ m/s', '$15$ m/s $= 15 \\times \\dfrac{18}{5} = 54$ km/h'] },
        { icon: 'ruler', col: 'or', title: 'Square or cube the factor', how: 'When the unit is squared or cubed, so is its conversion factor.', fig: figSquare(),
          ex: ['$1\\ \\text{cm}^3 = (10^{-2}\\ \\text{m})^3 = 10^{-6}\\ \\text{m}^3$', '$1\\ \\text{g/cm}^3 = \\dfrac{10^{-3}\\ \\text{kg}}{10^{-6}\\ \\text{m}^3} = 1000\\ \\text{kg/m}^3$'] },
        { icon: 'search', col: 'ok', title: 'Count the figures', how: 'Skip leading zeros, keep zeros between digits, keep trailing zeros after a decimal point. In $a \\times 10^{b}$ look only at $a$.', fig: figSig(),
          ex: ['$0.0006032\\ \\text{m}^2$: 4', '$2.64 \\times 10^{24}$ kg: 3', '$0.2370\\ \\text{g cm}^{-3}$: 4'] },
        { icon: 'sigma', col: 'teal', title: 'Pick the right rule', how: 'Products and quotients follow significant figures. Sums and differences follow decimal places.', fig: figRules(),
          ex: ['$4.234 \\times 1.005 \\times 0.0201 = 0.085529$, so $0.0855\\ \\text{m}^3$ (three figures, set by $0.0201$)', '$12.9 - 7.06 = 5.84$, reported as $5.8$'] },
        { icon: 'scale', col: 'vio', title: 'An exact 5 goes even', how: 'If the digit you drop is exactly 5, leave the last digit if it is even and raise it if it is odd.', fig: figRound(),
          ex: ['$2.745 \\to 2.74$ and $2.735 \\to 2.74$', '$2.7451 \\to 2.75$: more than half, so it rounds up'] },
        { icon: 'layers', col: 'amber', title: 'Build dimensions from force', how: 'Learn $[F] = [\\mathrm{M\\,L\\,T^{-2}}]$ and grow the rest from a defining equation.', fig: figDims(),
          ex: ['$[P] = \\dfrac{[F]}{[A]} = [\\mathrm{M\\,L^{-1}\\,T^{-2}}]$', '$[G] = \\dfrac{[F][r^2]}{[m^2]} = [\\mathrm{M^{-1}\\,L^{3}\\,T^{-2}}]$'] },
        { icon: 'check', col: 'navy', title: 'Check every term', how: 'Write the dimensions under each term. One term that differs means the equation is wrong.', fig: figHomog(),
          ex: ['$\\tfrac{1}{2}mv^2 = mgh$: both sides $[\\mathrm{M\\,L^{2}\\,T^{-2}}]$, consistent', '$v = u + at^2$: $[at^2] = [\\mathrm{L}]$, so it is wrong'] },
        { icon: 'target', col: 'or', title: 'Match the powers', how: 'Write the result as $k \\times$ (product of powers), equate the powers of M, L and T, and solve.', fig: figPend(),
          ex: ['$T = k\\,l^{a}g^{b}m^{c}$: M gives $c = 0$; T gives $-2b = 1$, so $b = -\\tfrac{1}{2}$', 'L gives $a + b = 0$, so $a = \\tfrac{1}{2}$ and $T = k\\sqrt{l/g}$'] },
        { icon: 'loop', col: 'ok', title: 'Old over new, to the power', how: 'For a quantity $[\\mathrm{M^{a}\\,L^{b}\\,T^{c}}]$, multiply by (old unit / new unit) raised to each power.', fig: figConv(),
          ex: ['$1$ J $= 1 \\times (10^{3})^{1}(10^{2})^{2} = 10^{7}$ erg', '$G$: $6.67 \\times 10^{-11} \\times (10^{3})^{-1}(10^{2})^{3} = 6.67 \\times 10^{-8}\\ \\text{dyne cm}^2\\ \\text{g}^{-2}$'] }
      ],
      types: { title: 'Same dimensions, different quantities', items: [
        { name: 'Work and torque', note: '$[\\mathrm{M\\,L^{2}\\,T^{-2}}]$', fig: figDims() },
        { name: 'Pressure and stress', note: '$[\\mathrm{M\\,L^{-1}\\,T^{-2}}]$' },
        { name: 'Angle and strain', note: 'dimensionless, ratios of like quantities', fig: figAngle() }
      ] },
      checklist: ['Can you name the seven SI base quantities, units and symbols?', 'Can you count significant figures and round an exact 5 correctly?', 'Can you write the dimensional formula of force, energy, pressure, $G$ and $h$?', 'Can you test an equation for homogeneity term by term?', 'Can you derive $T = k\\sqrt{l/g}$ and convert joule to erg by dimensions?', 'Can you state three limits of dimensional analysis?'],
      motto: 'Unit first, figures second, dimensions always.'
    },

    map: {
      title: 'Units and Measurement',
      theme: 'Every measurement is a number times a unit',
      big: 'A measurement compares a quantity with a standard unit. Significant figures record how precisely it was measured. Dimensions record what the quantity is made of, which lets you check a formula, deduce one, and convert between unit systems.',
      hub: { name: 'Measurement', fig: figHub(), f: ['Measurement $= n\\,u$', '$n_1 u_1 = n_2 u_2$', '$[Q] = [\\mathrm{M^{a}\\,L^{b}\\,T^{c}}]$'] },
      nodes: [
        { name: 'SI base units', fig: figSI(), key: 'm, kg, s, A, K, mol, cd', note: 'Fixed by constants of nature since 2019.' },
        { name: 'Prefixes and conversion', fig: figSquare(), key: '$1$ km/h $= \\dfrac{5}{18}$ m/s', note: 'Square or cube the factor with the unit.' },
        { name: 'Significant figures', fig: figSig(), key: 'reliable digits $+$ one uncertain', note: 'Leading zeros never count.' },
        { name: 'Arithmetic and rounding', fig: figRound(), key: '$\\times, \\div$: figures; $+, -$: places', note: 'An exact 5 goes to the even neighbour.' },
        { name: 'Dimensions', fig: figDims(), key: '$[F] = [\\mathrm{M\\,L\\,T^{-2}}]$', note: 'Powers of the base quantities.' },
        { name: 'Homogeneity', fig: figHomog(), key: 'every term alike', note: 'A fast first test of any formula.' },
        { name: 'Deducing relations', fig: figPend(), key: '$T = k\\sqrt{l/g}$', note: 'Pure numbers like $2\\pi$ stay unknown.' },
        { name: 'Converting units', key: '$1$ J $= 10^{7}$ erg', note: 'Old over new, raised to the dimension.' }
      ],
      links: [[0, 1, 'are scaled by'], [2, 3, 'decide how to report'], [4, 5, 'let you check'], [4, 6, 'matching powers gives'], [4, 7, 'also give'], [1, 2, 'a unit change never alters']],
      flow: { title: 'How to check a formula with dimensions', steps: ['Write each quantity in SI', 'Replace each by its dimensional formula', 'Collect the powers of M, L and T in every term', 'Compare the terms: any mismatch means wrong', 'Remember: a match does not fix numbers such as $\\tfrac{1}{2}$ or $2\\pi$'] },
      numbers: [['7', 'SI base units'], ['$\\dfrac{5}{18}$', 'km/h to m/s'], ['$10^{7}$', 'erg in one joule'], ['$10^{5}$', 'dyne in one newton'], ['$299\\,792\\,458$ m/s', '$c$, fixes the metre'], ['$9\\,192\\,631\\,770$ Hz', 'caesium frequency, fixes the second']],
      connect: { before: ['Class 10: SI units and powers of ten'], after: ['Every later chapter: unit and dimension checks', 'Chapter 2: kinematics in SI units'] }
    }
  };
})();
