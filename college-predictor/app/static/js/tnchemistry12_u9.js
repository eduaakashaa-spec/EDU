/* Chemistry Studio (TN Class 12), Unit 9: Electro Chemistry (Volume 2). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sgn(x, d) { return (x >= 0 ? '+' : '') + fm(x, d); }
  function lg(x) { return Math.log(x) / Math.LN10; }
  var F = 96500, K59 = 0.0591;

  /* standard reduction potentials (V, 298 K) used in the labs: the values of the electrochemical series */
  var FM = [
    { el: 'Ag', M: 107.9, n: 1, src: 'silver nitrate solution', half: 'Ag⁺ + e⁻ → Ag' },
    { el: 'Cu', M: 63.5, n: 2, src: 'copper sulfate solution', half: 'Cu²⁺ + 2e⁻ → Cu' },
    { el: 'Zn', M: 65.4, n: 2, src: 'zinc sulfate solution', half: 'Zn²⁺ + 2e⁻ → Zn' },
    { el: 'Ni', M: 58.7, n: 2, src: 'nickel sulfate solution', half: 'Ni²⁺ + 2e⁻ → Ni' },
    { el: 'Al', M: 27.0, n: 3, src: 'molten Al₂O₃ (in cryolite)', half: 'Al³⁺ + 3e⁻ → Al' },
    { el: 'Cr', M: 52.0, n: 3, src: 'a Cr³⁺ salt solution', half: 'Cr³⁺ + 3e⁻ → Cr' },
    { el: 'Au', M: 197.0, n: 3, src: 'AuCl₃ solution', half: 'Au³⁺ + 3e⁻ → Au' }
  ];
  var GRX = [
    ['Zn + Cu²⁺ → Zn²⁺ + Cu (Daniell)', 1.10, 2],
    ['Cu + 2Ag⁺ → Cu²⁺ + 2Ag', 0.46, 2],
    ['Zn + 2Ag⁺ → Zn²⁺ + 2Ag', 1.56, 2],
    ['Mg + Cu²⁺ → Mg²⁺ + Cu', 2.71, 2],
    ['Fe + Cu²⁺ → Fe²⁺ + Cu', 0.78, 2],
    ['Ni + 2Ag⁺ → Ni²⁺ + 2Ag', 1.05, 2],
    ['2Cr + 3Cu²⁺ → 2Cr³⁺ + 3Cu', 1.08, 6],
    ['2H₂ + O₂ → 2H₂O (fuel cell)', 1.23, 4],
    ['Fe²⁺ + Ag⁺ → Fe³⁺ + Ag', 0.03, 1],
    ['2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂', 0.23, 2],
    ['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂', 0.27, 2]
  ];
  var MET = [
    { m: 'Zn', ion: 'Zn²⁺', n: 2, E: -0.76, M: 65.4, s: 'ZnSO₄' },
    { m: 'Cu', ion: 'Cu²⁺', n: 2, E: 0.34, M: 63.5, s: 'CuSO₄' },
    { m: 'Ag', ion: 'Ag⁺', n: 1, E: 0.80, M: 107.9, s: 'AgNO₃' },
    { m: 'Fe', ion: 'Fe²⁺', n: 2, E: -0.44, M: 55.8, s: 'FeSO₄' },
    { m: 'Ni', ion: 'Ni²⁺', n: 2, E: -0.25, M: 58.7, s: 'NiSO₄' },
    { m: 'Pb', ion: 'Pb²⁺', n: 2, E: -0.13, M: 207.2, s: 'Pb(NO₃)₂' },
    { m: 'Mg', ion: 'Mg²⁺', n: 2, E: -2.37, M: 24.3, s: 'MgSO₄' },
    { m: 'Sn', ion: 'Sn²⁺', n: 2, E: -0.14, M: 118.7, s: 'SnCl₂' }
  ];

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8';
  var FF = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + FF + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function rc(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="1.6"/>'; }
  function ci(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 1.6) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function zig(x1, y1, x2, y2, c) {   /* a resistor drawn along a straight wire: zigzag over the middle part */
    var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux, pts = [x1 + ',' + y1], k;
    var s0 = L * 0.3, s1 = L * 0.7, nz = 6;
    pts.push((x1 + ux * s0).toFixed(1) + ',' + (y1 + uy * s0).toFixed(1));
    for (k = 1; k <= nz; k++) { var s = s0 + (s1 - s0) * (k - 0.5) / nz, sg = k % 2 ? 7 : -7; pts.push((x1 + ux * s + px * sg).toFixed(1) + ',' + (y1 + uy * s + py * sg).toFixed(1)); }
    pts.push((x1 + ux * s1).toFixed(1) + ',' + (y1 + uy * s1).toFixed(1));
    pts.push(x2 + ',' + y2);
    return '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + (c || INK) + '" stroke-width="2"/>';
  }
  function beaker(x, y, w, h, liq, fill) {   /* open beaker with liquid up to liq px below the rim */
    return '<rect x="' + (x + 2) + '" y="' + (y + liq) + '" width="' + (w - 4) + '" height="' + (h - liq - 2) + '" fill="' + (fill || '#DCE8FA') + '"/>' +
      '<path d="M' + x + ' ' + y + ' L' + x + ' ' + (y + h - 8) + ' Q' + x + ' ' + (y + h) + ' ' + (x + 8) + ' ' + (y + h) + ' L' + (x + w - 8) + ' ' + (y + h) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 8) + ' L' + (x + w) + ' ' + y + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  function bubbles(pts) { return pts.map(function (p) { return ci(p[0], p[1], p[2] || 3, '#FFFFFF', MUT, 1); }).join(''); }

  /* 1. conductivity cell and the Wheatstone bridge used to measure its resistance */
  var FIG_CELL = (function () {
    var s = frame(560, 300);
    s += tx(140, 26, 'Conductivity cell', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(410, 26, 'Wheatstone bridge (ac source)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(140, 50, 'cell constant = l/A (m⁻¹)', { mid: 1, b: 1, fs: 12 });
    s += beaker(40, 82, 200, 188, 38);
    s += ln(104, 150, 104, 72, INK, 2) + ln(176, 150, 176, 72, INK, 2) + ci(104, 69, 4, '#FFFFFF') + ci(176, 69, 4, '#FFFFFF');
    s += rc(100, 150, 8, 90, '#9AA3B5', INK) + rc(172, 150, 8, 90, '#9AA3B5', INK);
    s += tx(140, 196, 'solution', { mid: 1, c: NAVY, fs: 11 });
    s += arr(140, 252, 110, 252, OR, 1.6) + arr(140, 252, 170, 252, OR, 1.6) + tx(140, 246, 'l', { mid: 1, b: 1, c: OR });
    s += tx(140, 288, 'Two Pt plates, area A each, a distance l apart', { mid: 1, c: MUT, fs: 11 });
    /* bridge: A top, B left, C right, D bottom */
    var A = [410, 62], B = [330, 150], C = [490, 150], D = [410, 236];
    s += zig(A[0], A[1], B[0], B[1]) + zig(A[0], A[1], C[0], C[1]) + zig(B[0], B[1], D[0], D[1]) + zig(C[0], C[1], D[0], D[1]);
    s += tx(356, 96, 'P', { b: 1, end: 1 }) + tx(464, 96, 'Q', { b: 1 }) + tx(358, 210, 'R (the cell)', { b: 1, end: 1, fs: 11 }) + tx(462, 210, 'S (variable)', { b: 1, fs: 11 });
    s += ln(B[0], 150, 398, 150, INK, 1.6) + ln(422, 150, C[0], 150, INK, 1.6) + ci(410, 150, 12, '#FFFFFF', NAVY, 2) + tx(410, 154, 'D', { mid: 1, b: 1, c: NAVY });
    s += ln(410, 62, 538, 62, INK, 1.6) + ln(538, 62, 538, 136, INK, 1.6) + ci(538, 150, 14, '#FFFFFF', OR, 2) + tx(538, 155, '~', { mid: 1, b: 1, c: OR, fs: 14 }) + ln(538, 164, 538, 236, INK, 1.6) + ln(538, 236, 410, 236, INK, 1.6);
    s += [A, B, C, D].map(function (p) { return ci(p[0], p[1], 3, INK, INK); }).join('');
    s += tx(410, 266, 'At balance (no sound in detector D): P/Q = R/S', { mid: 1, fs: 11 }) + tx(410, 284, 'so R = (P/Q) × S, and κ = (l/A)/R', { mid: 1, fs: 11, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* 2. molar conductivity against √C: strong and weak electrolytes */
  var FIG_PLOT = (function () {
    var s = frame(560, 300), x0 = 70, y0 = 250, x1 = 520, y1 = 44;
    s += arr(x0, y0, x1 + 14, y0, INK, 1.6) + arr(x0, y0, x0, y1 - 10, INK, 1.6);
    s += tx(x1 + 8, y0 + 22, '√C', { end: 1, b: 1 }) + tx(x0 - 8, y1 - 2, 'Λₘ', { end: 1, b: 1 });
    /* KCl: straight line, extrapolated (dashed) to the axis */
    s += ln(x0, 128, 110, 135, NAVY, 2, '6 4') + ln(110, 135, 500, 196, NAVY, 2.4);
    s += ci(x0, 128, 4, NAVY, NAVY) + arr(124, 116, 80, 126, NAVY, 1.2) + tx(130, 118, 'Λ°ₘ (KCl): the intercept', { c: NAVY, fs: 11, b: 1 });
    s += tx(300, 126, 'KCl, a strong electrolyte:', { c: NAVY, fs: 11, b: 1 }) + tx(300, 141, 'almost a straight line, slope −k', { c: NAVY, fs: 11 });
    /* CH3COOH: steep rise at low concentration */
    var p = [], x;
    for (x = 74; x <= 500; x += 4) p.push(x + ',' + (238 - 172 * Math.exp(-(x - 74) / 40)).toFixed(1));
    s += '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + OR + '" stroke-width="2.4"/>';
    s += tx(130, 60, 'CH₃COOH, a weak electrolyte:', { c: OR, fs: 11, b: 1 }) + tx(130, 75, 'rises steeply as C → 0; cannot be extrapolated', { c: OR, fs: 11 });
    s += tx(515, 222, 'weak acid: Λₘ stays low until very dilute', { end: 1, c: MUT, fs: 11 });
    s += tx(290, 284, 'Kohlrausch: Λₘ = Λ°ₘ − k√C holds for strong electrolytes only', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. Daniell cell */
  var FIG_DAN = (function () {
    var s = frame(560, 330);
    s += beaker(50, 120, 160, 160, 30) + beaker(350, 120, 160, 160, 30, '#D8ECF6');
    /* salt bridge: an inverted U tube */
    s += '<path d="M170 170 L170 100 Q170 84 186 84 L374 84 Q390 84 390 100 L390 170" fill="none" stroke="' + MUT + '" stroke-width="18" stroke-linejoin="round"/>';
    s += '<path d="M170 170 L170 100 Q170 84 186 84 L374 84 Q390 84 390 100 L390 170" fill="none" stroke="#F4E9C8" stroke-width="13" stroke-linejoin="round"/>';
    s += tx(280, 104, 'salt bridge (KCl in agar)', { mid: 1, b: 1, fs: 11, c: MUT });
    /* electrodes */
    s += rc(96, 72, 16, 178, '#A8B3C7', INK) + rc(450, 72, 16, 178, '#D98A4E', INK);
    s += tx(104, 268, 'Zn', { mid: 1, b: 1 }) + tx(458, 268, 'Cu', { mid: 1, b: 1 });
    s += tx(130, 214, 'ZnSO₄(aq)', { fs: 11, c: NAVY }) + tx(370, 214, 'CuSO₄(aq)', { fs: 11, c: NAVY });
    /* external circuit with voltmeter */
    s += ln(104, 72, 104, 40, INK, 1.8) + ln(104, 40, 262, 40, INK, 1.8) + ln(298, 40, 458, 40, INK, 1.8) + ln(458, 40, 458, 72, INK, 1.8);
    s += ci(280, 40, 18, '#FFFFFF', NAVY, 2) + tx(280, 45, 'V', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += arr(150, 30, 230, 30, OR, 2) + tx(150, 24, 'e⁻ flow', { c: OR, b: 1, fs: 11 });
    s += tx(30, 72, 'Anode (−)', { b: 1, c: RED }) + tx(30, 88, 'oxidation', { c: RED, fs: 11 });
    s += tx(530, 72, 'Cathode (+)', { end: 1, b: 1, c: GRN }) + tx(530, 88, 'reduction', { end: 1, c: GRN, fs: 11 });
    s += tx(130, 300, 'Zn(s) → Zn²⁺(aq) + 2e⁻', { mid: 1, fs: 12, c: RED, b: 1 }) + tx(430, 300, 'Cu²⁺(aq) + 2e⁻ → Cu(s)', { mid: 1, fs: 12, c: GRN, b: 1 });
    s += tx(280, 320, 'Zn | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu     E° = 1.10 V', { mid: 1, fs: 12, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* 4. standard hydrogen electrode */
  var FIG_SHE = (function () {
    var s = frame(560, 300);
    s += beaker(40, 110, 220, 160, 26);
    s += tx(150, 258, '1 M HCl (H⁺ activity = 1)', { mid: 1, fs: 11, c: NAVY });
    /* glass tube with side arm */
    s += '<path d="M120 40 L120 220 M180 40 L180 220" stroke="' + MUT + '" stroke-width="2" fill="none"/>';
    s += ln(180, 70, 236, 70, MUT, 2) + ln(180, 82, 236, 82, MUT, 2);
    s += arr(300, 76, 240, 76, NAVY, 2) + tx(306, 72, 'H₂ gas in,', { b: 1, c: NAVY, fs: 11 }) + tx(306, 87, '1 atm (1 bar), 298 K', { c: NAVY, fs: 11 });
    /* platinum wire and foil */
    s += ln(150, 20, 150, 186, INK, 2) + ci(150, 18, 4, '#FFFFFF') + rc(136, 186, 28, 30, '#3B3F4A', INK);
    s += bubbles([[128, 228], [172, 230], [140, 240, 2], [162, 244, 2.5], [150, 232, 2]]);
    s += ln(164, 200, 300, 160, MUT, 1) + tx(306, 156, 'Pt foil coated with platinum black', { fs: 11 }) + tx(306, 171, '(adsorbs H₂, speeds up the electrode reaction)', { fs: 11, c: MUT });
    s += ln(154, 120, 300, 120, MUT, 1) + tx(306, 124, 'Pt wire sealed in the glass tube', { fs: 11 });
    s += tx(306, 214, 'Reduction: 2H⁺(aq) + 2e⁻ ⇌ H₂(g)', { b: 1, fs: 12, c: GRN });
    s += tx(306, 234, 'E° = 0.00 V by convention', { b: 1, fs: 12, c: GRN });
    s += tx(306, 258, 'Written as anode: Pt | H₂(1 atm) | H⁺(1 M)', { fs: 11, c: MUT });
    s += tx(306, 276, 'Written as cathode: H⁺(1 M) | H₂(1 atm) | Pt', { fs: 11, c: MUT });
    return s + '</svg>';
  })();

  /* 5. electrolysis of molten NaCl */
  var FIG_ELEC = (function () {
    var s = frame(560, 300);
    s += tx(280, 24, 'Electrolysis of molten NaCl (inert electrodes)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* battery */
    s += ln(150, 56, 262, 56, INK, 1.8) + ln(298, 56, 410, 56, INK, 1.8) + ln(262, 44, 262, 68, INK, 3) + ln(274, 50, 274, 62, INK, 5) + ln(286, 44, 286, 68, INK, 3) + ln(298, 50, 298, 62, INK, 5);
    s += tx(280, 86, 'dc source', { mid: 1, fs: 11, c: MUT });
    s += ln(150, 56, 150, 116, INK, 1.8) + ln(410, 56, 410, 116, INK, 1.8);
    s += beaker(80, 110, 400, 160, 30, '#FBE3CF');
    s += rc(138, 116, 24, 130, '#7D8597', INK) + rc(398, 116, 24, 130, '#7D8597', INK);
    s += tx(120, 104, 'Cathode (−)', { end: 1, b: 1, c: NAVY }) + tx(440, 104, 'Anode (+)', { b: 1, c: RED });
    s += tx(280, 158, 'molten NaCl: Na⁺ and Cl⁻', { mid: 1, fs: 12, b: 1 });
    s += arr(250, 188, 176, 188, NAVY, 2) + tx(256, 192, 'Na⁺', { b: 1, c: NAVY }) + arr(310, 214, 384, 214, RED, 2) + tx(272, 218, 'Cl⁻', { b: 1, c: RED });
    s += bubbles([[390, 150], [432, 170], [436, 140, 2.5], [388, 196, 2.5], [434, 206]]);
    s += tx(150, 292, 'Na⁺(l) + e⁻ → Na(l)', { mid: 1, b: 1, c: NAVY }) + tx(410, 292, '2Cl⁻(l) → Cl₂(g) + 2e⁻', { mid: 1, b: 1, c: RED });
    return s + '</svg>';
  })();

  /* 6. Leclanche (dry) cell, cross-section */
  var FIG_LECL = (function () {
    var s = frame(560, 320);
    s += rc(170, 60, 160, 230, '#A8B3C7', INK, 6);          /* zinc can */
    s += rc(182, 70, 136, 208, '#E9E2C8', MUT, 4);           /* NH4Cl + ZnCl2 paste */
    s += rc(206, 82, 88, 184, '#3B3F4A', INK, 4);            /* MnO2 + carbon */
    s += rc(242, 46, 16, 214, '#9A9FA8', INK, 3);            /* graphite rod */
    s += rc(236, 34, 28, 14, '#C9A24A', INK, 3);             /* brass cap */
    s += tx(250, 26, '+', { mid: 1, b: 1, c: GRN, fs: 14 });
    s += tx(250, 310, '− (zinc container)', { mid: 1, b: 1, c: RED, fs: 12 });
    s += ln(264, 40, 360, 40, MUT, 1) + tx(366, 44, 'brass cap (+ terminal)', { fs: 11 });
    s += ln(258, 120, 360, 90, MUT, 1) + tx(366, 94, 'graphite rod: cathode', { fs: 11, b: 1, c: GRN });
    s += ln(290, 160, 360, 140, MUT, 1) + tx(366, 136, 'MnO₂ + powdered carbon', { fs: 11 }) + tx(366, 151, '(the cathode mix, the depolariser)', { fs: 11, c: MUT });
    s += ln(312, 210, 360, 200, MUT, 1) + tx(366, 196, 'moist paste of NH₄Cl and ZnCl₂', { fs: 11 }) + tx(366, 211, '(the electrolyte)', { fs: 11, c: MUT });
    s += ln(176, 230, 150, 230, MUT, 1) + tx(144, 226, 'zinc can:', { end: 1, fs: 11, b: 1, c: RED }) + tx(144, 241, 'the anode', { end: 1, fs: 11, c: RED });
    s += tx(26, 90, 'Anode: Zn → Zn²⁺ + 2e⁻', { fs: 11, c: RED });
    s += tx(26, 120, 'emf about 1.5 V', { fs: 12, b: 1, c: NAVY });
    s += tx(366, 250, 'Cathode: 2NH₄⁺ + 2MnO₂ + 2e⁻', { fs: 11, c: GRN }) + tx(380, 265, '→ Mn₂O₃ + 2NH₃ + H₂O', { fs: 11, c: GRN });
    return s + '</svg>';
  })();

  /* 7. lead storage cell */
  var FIG_LEAD = (function () {
    var s = frame(560, 300);
    s += beaker(110, 70, 340, 190, 22, '#E3ECF6');
    [150, 230, 310, 390].forEach(function (x, i) { var pb = i % 2 === 0; s += rc(x, 60, 22, 180, pb ? '#8C93A3' : '#7A4A2E', INK, 2); });
    s += ln(161, 60, 161, 44, INK, 2) + ln(321, 60, 321, 44, INK, 2) + ln(161, 44, 321, 44, INK, 2);
    s += ln(241, 60, 241, 36, INK, 2) + ln(401, 60, 401, 36, INK, 2) + ln(241, 36, 401, 36, INK, 2);
    s += tx(20, 48, 'Anode (−): spongy Pb', { fs: 11, b: 1, c: RED });
    s += tx(540, 28, 'Cathode (+): PbO₂ on Pb grid', { end: 1, fs: 11, b: 1, c: GRN });
    [150, 230, 310, 390].forEach(function (x, i) { s += tx(x + 11, 254, i % 2 === 0 ? 'Pb' : 'PbO₂', { mid: 1, fs: 10, b: 1, c: i % 2 === 0 ? RED : GRN }); });
    s += tx(280, 274, 'electrolyte: 38% (by mass) H₂SO₄, density about 1.2 g mL⁻¹', { mid: 1, fs: 11, c: NAVY });
    s += tx(280, 292, 'Discharge uses up H₂SO₄ and forms PbSO₄ on both plates; charging reverses it', { mid: 1, fs: 11, c: MUT });
    return s + '</svg>';
  })();

  /* 8. hydrogen-oxygen fuel cell */
  var FIG_FUEL = (function () {
    var s = frame(560, 300);
    s += tx(280, 24, 'H₂–O₂ fuel cell (aqueous KOH electrolyte)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += rc(120, 70, 320, 170, '#E3ECF6', INK, 6);
    s += rc(170, 70, 20, 170, '#3B3F4A', INK) + rc(370, 70, 20, 170, '#3B3F4A', INK);
    s += tx(280, 150, 'KOH(aq)', { mid: 1, b: 1, c: NAVY }) + tx(280, 168, 'OH⁻ ions carry charge', { mid: 1, fs: 11, c: MUT });
    s += arr(330, 190, 230, 190, NAVY, 1.8) + tx(280, 208, 'OH⁻', { mid: 1, fs: 11, b: 1, c: NAVY });
    s += arr(40, 110, 164, 110, OR, 2) + tx(40, 102, 'H₂ in', { b: 1, c: OR });
    s += arr(520, 110, 396, 110, OR, 2) + tx(520, 102, 'O₂ in', { end: 1, b: 1, c: OR });
    s += arr(164, 210, 60, 210, NAVY, 2) + tx(40, 228, 'H₂O out', { b: 1, c: NAVY, fs: 11 });
    s += ln(180, 70, 180, 50, INK, 1.8) + ln(380, 70, 380, 50, INK, 1.8) + ln(180, 50, 262, 50, INK, 1.8) + ln(298, 50, 380, 50, INK, 1.8) + rc(262, 42, 36, 16, '#FFFFFF', NAVY) + tx(280, 54, 'load', { mid: 1, fs: 10, c: NAVY });
    s += tx(150, 258, 'Anode (−): porous graphite (Ni, NiO)', { mid: 1, fs: 11, c: RED, b: 1 }) + tx(410, 258, 'Cathode (+): porous graphite (Ni, NiO)', { mid: 1, fs: 11, c: GRN, b: 1 });
    s += tx(150, 276, '2H₂ + 4OH⁻ → 4H₂O + 4e⁻', { mid: 1, fs: 11, c: RED }) + tx(410, 276, 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', { mid: 1, fs: 11, c: GRN });
    s += tx(280, 294, 'Overall: 2H₂ + O₂ → 2H₂O', { mid: 1, fs: 11, b: 1 });
    return s + '</svg>';
  })();

  /* 9. rusting under a water drop */
  var FIG_RUST = (function () {
    var s = frame(560, 300);
    s += tx(280, 24, 'Rusting: a tiny galvanic cell under a water drop', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += rc(30, 200, 500, 40, '#A8B3C7', INK, 2) + tx(280, 226, 'iron', { mid: 1, b: 1, c: INK });
    s += '<path d="M120 200 Q150 104 280 100 Q410 104 440 200 Z" fill="#D8ECF6" stroke="' + NAVY + '" stroke-width="2"/>';
    s += tx(280, 70, 'air: O₂ and CO₂', { mid: 1, c: MUT, fs: 11 });
    s += arr(280, 76, 280, 98, MUT, 1.4);
    /* anode in the middle, cathode at the edges */
    s += rc(250, 188, 60, 12, RED, RED);
    s += tx(280, 150, 'Anode (centre, less O₂):', { mid: 1, b: 1, c: RED, fs: 11 }) + tx(280, 165, 'Fe → Fe²⁺ + 2e⁻', { mid: 1, c: RED, fs: 11 });
    s += rc(132, 192, 36, 8, '#B5651D', '#B5651D') + rc(392, 192, 36, 8, '#B5651D', '#B5651D');
    s += arr(256, 246, 156, 246, OR, 1.8) + arr(304, 246, 404, 246, OR, 1.8) + tx(280, 262, 'electrons travel through the metal', { mid: 1, c: OR, fs: 11, b: 1 });
    s += tx(26, 130, 'Cathode (edge, more O₂):', { b: 1, c: GRN, fs: 11 }) + tx(26, 145, 'O₂ + 4H⁺ + 4e⁻ → 2H₂O', { c: GRN, fs: 11 });
    s += ln(110, 150, 140, 190, GRN, 1);
    s += tx(534, 130, 'rust forms here:', { end: 1, b: 1, c: '#8A4A12', fs: 11 }) + tx(534, 145, 'Fe₂O₃·xH₂O', { end: 1, c: '#8A4A12', fs: 11 });
    s += ln(470, 150, 420, 190, '#8A4A12', 1);
    s += tx(280, 286, 'Overall: 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O, E = 0.44 + 1.23 = 1.67 V', { mid: 1, fs: 11, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* 10. cathodic protection with a sacrificial anode */
  var FIG_SAC = (function () {
    var s = frame(560, 260);
    s += tx(280, 24, 'Cathodic protection: a sacrificial Mg anode', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += rc(20, 90, 520, 150, '#EADCC0', HAIR, 4) + tx(30, 110, 'moist soil (electrolyte)', { fs: 11, c: MUT });
    s += rc(60, 170, 300, 30, '#A8B3C7', INK, 14) + tx(210, 190, 'buried iron pipe: cathode, protected', { mid: 1, b: 1, fs: 11 });
    s += rc(440, 150, 50, 60, '#C8CCD4', INK, 4) + tx(465, 184, 'Mg', { mid: 1, b: 1 });
    s += ln(210, 170, 210, 60, INK, 1.8) + ln(210, 60, 465, 60, INK, 1.8) + ln(465, 60, 465, 150, INK, 1.8) + tx(338, 52, 'insulated copper wire', { mid: 1, fs: 11, c: MUT });
    s += arr(440, 76, 236, 76, OR, 1.8) + tx(338, 92, 'e⁻ flow from Mg to iron', { mid: 1, fs: 11, b: 1, c: OR });
    s += tx(465, 226, 'Mg → Mg²⁺ + 2e⁻', { mid: 1, fs: 11, b: 1, c: RED }) + tx(496, 184, 'corrodes', { fs: 11, c: RED });
    s += tx(210, 226, 'iron only receives electrons', { mid: 1, fs: 11, c: GRN, b: 1 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u9', name: 'Class 12 Chemistry (TN)',
    lead: 'Electro Chemistry links chemical reactions with electricity, in both directions. The first half is about how solutions of ions carry current: resistivity, conductivity, molar conductivity, the cell constant, how conductivity changes on dilution, and Kohlrausch’s law. The second half is about cells: the Daniell cell, cell notation, the standard hydrogen electrode, emf, the link between emf, ΔG and K, and the Nernst equation, followed by electrolysis and Faraday’s laws, batteries and corrosion. Almost every topic gives a numerical, so learn each formula with its units, then practise in the four calculators until the conversions (mol L⁻¹ to mol m⁻³, minutes to seconds, J to kJ) are automatic.',
    path: [
      ['Conductance and its units', 'Learn R, ρ, conductance, κ and the cell constant with their SI units, then molar and equivalent conductivity. Practise the κ and Λₘ generators in the conductivity calculator until the factor 10⁻³ is automatic.'],
      ['Measurement and dilution', 'Draw the conductivity cell and the Wheatstone bridge, then the two graphs of Λₘ against √C. Learn why κ falls but Λₘ rises on dilution, and the Debye–Hückel–Onsager equation.'],
      ['Kohlrausch’s law', 'State the law, then do the three applications: Λ°ₘ of a weak electrolyte, the degree of dissociation (with Kₐ), and the solubility of a sparingly soluble salt.'],
      ['Galvanic cells and emf', 'Draw the Daniell cell, write cell notation, describe the standard hydrogen electrode and use the electrochemical series to find E°cell and predict reactions.'],
      ['Thermodynamics and Nernst', 'Derive the Nernst equation and the relation between E° and K from ΔG = −nFE. Work the Nernst and ΔG°/K calculators.'],
      ['Electrolysis, batteries, corrosion', 'Learn Faraday’s two laws with m = ZIt and work the Faraday calculator. Then learn each battery with its anode, cathode, electrolyte and reactions, and the mechanism of rusting with the methods of protection.'],
      ['Practise and revise', 'Answer every practice question on paper (the 5-mark ones in full), sort the cells and batteries in the two sorting labs, then go through the memory cards.']
    ],
    cold: [
      ['Conductivity and molar conductivity', '$\\kappa = \\frac{1}{R}\\left(\\frac{l}{A}\\right)$ in S m⁻¹; $\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ in S m² mol⁻¹, with M in mol L⁻¹. κ falls on dilution, Λₘ rises.'],
      ['Kohlrausch’s law', 'At infinite dilution each ion contributes its own limiting molar conductivity: Λ°ₘ = x λ°(cation) + y λ°(anion). It gives Λ°ₘ of weak electrolytes, $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$ and the solubility of sparingly soluble salts.'],
      ['Cell emf', '$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$ (both as reduction potentials). Anode: oxidation, on the left in cell notation. A positive emf means the cell reaction is spontaneous.'],
      ['ΔG, E and K', '$\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$ and $E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K$ at 298 K, with F = 96500 C mol⁻¹.'],
      ['Nernst equation', '$E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$ at 298 K; for one electrode Mⁿ⁺|M, $E = E^{\\circ} + \\frac{0.0591}{n}\\log C$, with C = [Mⁿ⁺].'],
      ['Faraday’s laws', '$m = ZIt$ with $Z = \\frac{\\text{molar mass}}{nF}$; for the same charge, masses are proportional to equivalent masses. One faraday (96500 C) is the charge on one mole of electrons.']
    ],
    topics: [
      {
        id: 'cond', icon: '🔌', name: 'Conductance of electrolytic solutions: resistivity, conductivity and cell constant', sec: '9.1',
        idea: '<p>Electricity is carried in two ways. In <b>metallic (electronic) conductors</b> such as copper, the current is a flow of electrons and the metal is not changed chemically. In <b>electrolytic (ionic) conductors</b>, such as a solution of NaCl in water or molten NaCl, the current is carried by <b>ions moving in opposite directions</b>, and chemical changes take place at the electrodes. Electrolytic conductance increases with temperature, whereas metallic conductance decreases.</p><p>A solution placed between two electrodes obeys <b>Ohm’s law</b>, V = IR. Its resistance R is directly proportional to the distance l between the electrodes and inversely proportional to their area A:</p><p>$R = \\rho\\frac{l}{A}$</p><ul><li><b>Resistivity ρ</b> (specific resistance) is the resistance of the solution between electrodes of unit area kept a unit distance apart. Unit: Ω m.</li><li><b>Conductance</b> is the reciprocal of resistance, $\\frac{1}{R}$ (the book writes it as C; many books write G). Unit: siemens, S (= Ω⁻¹, older name mho).</li><li><b>Conductivity κ</b> (kappa, specific conductance) is the reciprocal of resistivity: $\\kappa = \\frac{1}{\\rho} = \\frac{1}{R}\\left(\\frac{l}{A}\\right)$. It is the conductance of a cube of solution of edge 1 m. Unit: S m⁻¹.</li><li><b>Cell constant</b> is $\\frac{l}{A}$, fixed for a given conductivity cell. Unit: m⁻¹. So $\\kappa = \\frac{\\text{cell constant}}{R}$.</li></ul><p>Conductivity depends on how many ions there are in a unit volume and how fast they move, so it is a property of the <b>solution</b>, not of the cell.</p>',
        f: [
          ['Ohm’s law', 'V = IR; R in ohm (Ω)'],
          ['Resistance', '$R = \\rho\\frac{l}{A}$: proportional to the length l, inversely proportional to the area A'],
          ['Resistivity ρ', 'resistance between electrodes of unit area a unit distance apart; unit Ω m'],
          ['Conductance', '$\\frac{1}{R}$; unit siemens (S) = Ω⁻¹ = mho'],
          ['Conductivity κ', '$\\kappa = \\frac{1}{\\rho} = \\frac{1}{R}\\times\\frac{l}{A}$; unit S m⁻¹ (1 S cm⁻¹ = 100 S m⁻¹)'],
          ['Cell constant', '$\\frac{l}{A}$, unit m⁻¹; $\\kappa = \\frac{\\text{cell constant}}{R}$']
        ],
        ex: [
          ['A conductivity cell has two platinum electrodes of area 4.5 × 10⁻⁴ m² each, 1.5 × 10⁻² m apart. The resistance of an electrolyte solution in it is 15 Ω. Find the cell constant and the conductivity of the solution.', 'Cell constant $= \\frac{l}{A} = \\frac{1.5\\times10^{-2}}{4.5\\times10^{-4}} = 33.33\\,\\text{m}^{-1}$.<br>$\\kappa = \\frac{1}{R}\\times\\frac{l}{A} = \\frac{33.33}{15} = $ <b>2.22 S m⁻¹</b>.'],
          ['A solution in a cell of cell constant 120 m⁻¹ has a resistance of 500 Ω. Find its conductance, conductivity and resistivity.', 'Conductance $= \\frac{1}{R} = \\frac{1}{500} = 2\\times10^{-3}\\,\\text{S}$.<br>$\\kappa = \\frac{120}{500} = $ <b>0.24 S m⁻¹</b>.<br>$\\rho = \\frac{1}{\\kappa} = \\frac{1}{0.24} = $ <b>4.17 Ω m</b>.']
        ],
        rules: [['Conductivity is per cube of 1 m edge; conductance is for the whole cell.', 'Change the cell and the conductance changes, but κ of the same solution stays the same, because the cell constant takes care of the geometry.'], ['Electrolytic conductance rises with temperature.', 'Ions move faster and interionic attraction weakens. A metal behaves the other way: its resistance rises with temperature.']],
        hooks: [['κ = (l/A) ÷ R', 'Conductivity is the cell constant divided by the resistance you measure.'], ['ρ in Ω m, κ in S m⁻¹, l/A in m⁻¹', 'Reciprocal quantities have reciprocal units.']],
        mist: ['Writing the cell constant as A/l. It is l/A, in m⁻¹.', 'Mixing S cm⁻¹ and S m⁻¹: 1 S cm⁻¹ = 100 S m⁻¹, not 0.01.', 'Saying that conductivity depends on the size of the cell. It is a property of the solution; the measured conductance depends on the cell.'],
        board: 'One-mark questions on units (S m⁻¹, Ω m, m⁻¹) and definitions; 2-mark definitions of resistivity, conductivity and cell constant; short numericals finding κ from R and the cell constant.',
        ask: ['1 mark: the SI unit of conductivity is ...', '2 marks: define cell constant; give its unit', '2 marks: find κ from R, l and A', '3 marks: distinguish metallic and electrolytic conduction'],
        lab: 'condlab'
      },
      {
        id: 'molar', icon: '🧮', name: 'Molar conductivity and equivalent conductance', sec: '9.1.1 and 9.1.2',
        idea: '<p>Conductivity κ depends on concentration, so to compare electrolytes fairly we need a quantity per mole. <b>Molar conductivity Λₘ</b> is the conductance of a volume V of solution containing <b>one mole of the electrolyte</b>, kept between two electrodes 1 m apart (with area large enough to hold that volume).</p><p>$\\Lambda_m = \\kappa V$, and since a solution of molarity M contains one mole in $\\frac{10^{-3}}{M}$ m³,</p><p>$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$, unit S m² mol⁻¹ (κ in S m⁻¹, M in mol L⁻¹ = mol dm⁻³).</p><p>If the concentration C is in mol m⁻³, simply $\\Lambda_m = \\frac{\\kappa}{C}$. Tables often give Λₘ in S cm² mol⁻¹; 1 S cm² mol⁻¹ = 10⁻⁴ S m² mol⁻¹.</p><p><b>Equivalent conductance Λ</b> is the conductance of a volume of solution containing one gram equivalent of the electrolyte between electrodes 1 m apart: $\\Lambda = \\frac{\\kappa\\times10^{-3}}{N}$, with N the normality. Unit: S m² (g equiv)⁻¹. For an electrolyte whose ions carry a total charge z per formula unit on each side (z = 2 for CaCl₂), N = zM and $\\Lambda = \\frac{\\Lambda_m}{z}$.</p>',
        f: [
          ['Molar conductivity', '$\\Lambda_m = \\kappa V = \\frac{\\kappa\\times10^{-3}}{M}$, S m² mol⁻¹'],
          ['With C in mol m⁻³', '$\\Lambda_m = \\frac{\\kappa}{C}$ (1 mol L⁻¹ = 1000 mol m⁻³)'],
          ['Equivalent conductance', '$\\Lambda = \\frac{\\kappa\\times10^{-3}}{N}$, S m² (g equiv)⁻¹'],
          ['Normality', 'N = M × (total positive charge per formula unit): 0.1 M CaCl₂ is 0.2 N'],
          ['Unit change', '1 S cm² mol⁻¹ = 10⁻⁴ S m² mol⁻¹']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Show that $\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$',
            steps: [
              'Conductivity κ is the conductance of 1 m³ of solution (a cube of edge 1 m).',
              'Molar conductivity is the conductance of the volume V (in m³) that contains one mole of the electrolyte, kept between electrodes 1 m apart. Spreading the same solution over a larger cross-section multiplies the conductance by V: $\\Lambda_m = \\kappa V$.',
              'A solution of molarity M contains M moles in 1 dm³ = 10⁻³ m³, so one mole is contained in $V = \\frac{10^{-3}}{M}$ m³.',
              'Substituting, $\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$. With κ in S m⁻¹ and M in mol dm⁻³ the unit is S m² mol⁻¹.'
            ],
            res: '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ S m² mol⁻¹; in the same way $\\Lambda = \\frac{\\kappa\\times10^{-3}}{N}$.'
          }
        ],
        ex: [
          ['The conductivity of a 0.025 M solution of calcium chloride at 25 °C is 12.04 × 10⁻² S m⁻¹. Find its molar conductivity.', '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M} = \\frac{12.04\\times10^{-2}\\times10^{-3}}{0.025}$<br>$= 4.816\\times10^{-3}$ = <b>481.6 × 10⁻⁵ S m² mol⁻¹</b>.'],
          ['Find the equivalent conductance of the same 0.025 M CaCl₂ solution.', 'Each CaCl₂ gives Ca²⁺ (charge 2), so N = 2 × 0.025 = 0.05 N.<br>$\\Lambda = \\frac{\\kappa\\times10^{-3}}{N} = \\frac{12.04\\times10^{-2}\\times10^{-3}}{0.05} = $ <b>2.408 × 10⁻³ S m² (g equiv)⁻¹</b>, which is half of Λₘ.'],
          ['The conductivity of 0.01 M KCl at 298 K is 14.114 × 10⁻² S m⁻¹. Calculate its molar conductivity.', '$\\Lambda_m = \\frac{14.114\\times10^{-2}\\times10^{-3}}{0.01} = $ <b>1.4114 × 10⁻² S m² mol⁻¹</b> (= 141.14 S cm² mol⁻¹).']
        ],
        rules: [['Always put the 10⁻³ in when M is in mol L⁻¹.', 'It converts litres to cubic metres. Forgetting it makes Λₘ a thousand times too large.'], ['Λₘ and Λ are equal only for 1:1 electrolytes.', 'For NaCl, N = M. For CaCl₂ or Na₂SO₄, N = 2M, so Λ is half of Λₘ; for AlCl₃, a third.']],
        hooks: [['Λₘ = κ × (volume holding one mole)', 'Divide κ by the concentration in mol m⁻³.'], ['“Per mole” puts mol⁻¹ in the unit', 'S m² mol⁻¹: κ (S m⁻¹) times volume per mole (m³ mol⁻¹).']],
        mist: ['Dividing by M in mol L⁻¹ without the 10⁻³ factor.', 'Writing the unit of Λₘ as S m⁻¹ mol⁻¹ instead of S m² mol⁻¹.', 'Using molarity in place of normality for equivalent conductance of CaCl₂ or Al₂(SO₄)₃.'],
        board: 'A favourite 2- or 3-mark numerical (Λₘ from κ and concentration), and a 2-mark definition of molar or equivalent conductance with units.',
        ask: ['1 mark: unit of molar conductivity', '2 marks: define molar conductivity', '3 marks: find Λₘ and Λ for a CaCl₂ solution'],
        lab: 'condlab'
      },
      {
        id: 'measure', icon: '🌉', name: 'Factors affecting conductance and measuring conductivity', sec: '9.1.3 and 9.1.4',
        idea: '<p><b>Factors that affect electrolytic conductance</b></p><ol><li><b>Interionic attraction</b>: the stronger the attraction between oppositely charged ions, the lower the conductance.</li><li><b>Solvent</b>: a solvent of higher dielectric constant separates the ions better and gives higher conductance.</li><li><b>Viscosity</b>: conductance is inversely proportional to the viscosity of the medium.</li><li><b>Temperature</b>: conductance increases with temperature; the ions gain kinetic energy and the attraction between them weakens.</li><li><b>Dilution</b>: molar conductance increases on dilution. For a strong electrolyte interionic attraction falls; for a weak electrolyte the degree of dissociation rises.</li></ol><p><b>Measuring conductivity.</b> The solution is taken in a <b>conductivity cell</b>: two platinum electrodes coated with platinum black, fixed a definite distance apart. Its resistance is found with a <b>Wheatstone bridge</b> (figure): P and Q are fixed resistances, S is a variable resistance and the cell is the fourth arm R. An <b>alternating current</b> source (about 1000 Hz) is used, not dc, because dc would electrolyse the solution and polarise the electrodes, changing the concentration and the resistance. The detector D is a headphone or an ac galvanometer. S is adjusted until no current flows through D; then</p><p>$\\frac{P}{Q} = \\frac{R}{S}$, so $R = \\frac{P}{Q}\\times S$.</p><p>The <b>cell constant</b> is found first with a standard KCl solution of known κ: cell constant = κ(KCl) × R(KCl). The same cell then gives the conductivity of any solution: $\\kappa = \\frac{\\text{cell constant}}{R}$.</p>',
        fig: FIG_CELL, cap: 'Left: a conductivity cell, two platinised Pt plates of area A a distance l apart. Right: the Wheatstone bridge with an ac source; at balance the detector is silent and R = (P/Q) × S.',
        f: [
          ['Bridge balance', '$\\frac{P}{Q} = \\frac{R}{S}$, $R = \\frac{P}{Q}\\times S$'],
          ['Cell constant from standard KCl', 'cell constant = κ(KCl) × R(KCl)'],
          ['Conductivity of the sample', '$\\kappa = \\frac{\\text{cell constant}}{R}$'],
          ['Why ac', 'dc electrolyses the solution and polarises the electrodes; ac avoids both'],
          ['Factors', 'interionic attraction, dielectric constant of solvent, viscosity, temperature, dilution']
        ],
        ex: [
          ['A conductivity cell filled with 0.1 M KCl (κ = 1.3 S m⁻¹) has a resistance of 190 Ω at 25 °C. The same cell filled with 0.003 M NaCl has a resistance of 6.3 kΩ. Find the cell constant, the conductivity and the molar conductivity of the NaCl solution.', 'Cell constant = κ × R = 1.3 × 190 = 247 m⁻¹.<br>$\\kappa(\\text{NaCl}) = \\frac{247}{6300} = 3.921\\times10^{-2}\\,\\text{S m}^{-1}$.<br>$\\Lambda_m = \\frac{3.921\\times10^{-2}\\times10^{-3}}{0.003} = $ <b>1.307 × 10⁻² S m² mol⁻¹</b>.'],
          ['In a Wheatstone bridge, P = 100 Ω and Q = 1000 Ω. Balance is reached when the variable resistance S is 2400 Ω. Find the resistance of the conductivity cell. If its cell constant is 96 m⁻¹, find κ.', '$R = \\frac{P}{Q}\\times S = \\frac{100}{1000}\\times2400 = 240\\,\\Omega$.<br>$\\kappa = \\frac{96}{240} = $ <b>0.40 S m⁻¹</b>.'],
          ['Give two reasons why conductance of an electrolyte solution increases when it is warmed.', 'Ions gain kinetic energy and move faster; the attraction between oppositely charged ions (and the viscosity of the solvent) decreases, so ions move more freely.']
        ],
        rules: [['Measure the cell constant with standard KCl, never by a ruler.', 'The platinised plates are not perfect flat plates, so l/A is found from a solution of known κ.'], ['Use ac, not dc, in the bridge.', 'With dc the solution would be electrolysed and gas would collect on the electrodes, so the resistance would drift.']],
        hooks: [['P over Q equals R over S', 'Balance condition of the bridge, with R the cell.'], ['Dielectric up, viscosity down, temperature up: conductance up', 'The three factors that help ions move.']],
        mist: ['Using a dc source for the conductivity bridge.', 'Saying conductance increases with viscosity: it decreases.', 'Forgetting to convert kΩ to Ω.'],
        board: 'A 3-mark question on measuring conductivity (figure, bridge condition, why ac); one-mark questions on factors; the KCl and NaCl cell numerical is a standard 3-mark problem.',
        ask: ['1 mark: why is ac used to measure conductivity?', '2 marks: factors affecting electrolytic conductance', '3 marks: describe the measurement of conductivity of a solution', '3 marks: cell constant from KCl, then κ and Λₘ of NaCl'],
        lab: 'condlab'
      },
      {
        id: 'dilution', icon: '📉', name: 'Variation of molar conductivity with concentration; Debye–Hückel–Onsager equation', sec: '9.2 and 9.2.1',
        idea: '<p>On dilution, <b>conductivity κ decreases</b> because there are fewer ions in each cubic metre. <b>Molar conductivity Λₘ increases</b>, because Λₘ counts the ions from a whole mole, and these ions move more freely when they are farther apart. As the concentration approaches zero, Λₘ approaches a limiting value, the <b>limiting molar conductivity Λ°ₘ</b> (molar conductivity at infinite dilution), where interionic interactions become negligible.</p><p><b>Strong electrolytes</b> (KCl, NaCl, HCl) are completely ionised at all concentrations. Kohlrausch found that their Λₘ falls linearly with the square root of concentration:</p><p>$\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$</p><p>A plot of Λₘ against √C is a straight line of slope −k; extending it to C = 0 gives Λ°ₘ as the intercept. At high concentration Λₘ is low because of strong interionic attraction and the drag of the solvent sheath round each ion.</p><p><b>Weak electrolytes</b> (CH₃COOH, NH₄OH) ionise only partly. Their Λₘ is low at ordinary concentrations and rises steeply only at very low concentration, where the degree of dissociation rises sharply. The curve cannot be extrapolated to find Λ°ₘ; Kohlrausch’s law is used instead.</p><p><b>Debye–Hückel–Onsager equation</b> (for strong uni-univalent electrolytes such as NaCl):</p><p>$\\Lambda_m = \\Lambda_m^{\\circ} - (A + B\\Lambda_m^{\\circ})\\sqrt{C}$</p><p>A and B depend only on the solvent (its dielectric constant D and viscosity η) and the temperature T: $A = \\frac{82.4}{\\sqrt{DT}\\,\\eta}$ and $B = \\frac{8.20\\times10^{5}}{(DT)^{3/2}}$. It explains the slope k of Kohlrausch’s empirical line. Two effects slow an ion: the <b>relaxation (asymmetry) effect</b>, in which the oppositely charged ionic atmosphere left behind a moving ion pulls it back, and the <b>electrophoretic effect</b>, in which the ion moves against a stream of solvent dragged along by its ionic atmosphere. The equation holds well for dilute solutions.</p>',
        fig: FIG_PLOT, cap: 'Λₘ against √C. A strong electrolyte (KCl) gives a nearly straight line whose intercept is Λ°ₘ. A weak electrolyte (CH₃COOH) stays low and climbs steeply only near zero concentration, so its Λ°ₘ cannot be read off the graph.',
        f: [
          ['On dilution', 'κ decreases (fewer ions per m³); Λₘ increases (ions freer, and for weak electrolytes more dissociation)'],
          ['Kohlrausch’s empirical relation', '$\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$, strong electrolytes'],
          ['Limiting molar conductivity', 'Λ°ₘ: molar conductivity at infinite dilution (C → 0)'],
          ['Debye–Hückel–Onsager', '$\\Lambda_m = \\Lambda_m^{\\circ} - (A + B\\Lambda_m^{\\circ})\\sqrt{C}$; A and B depend on solvent and temperature only'],
          ['Two retarding effects', 'relaxation (asymmetry) effect and electrophoretic effect']
        ],
        ex: [
          ['The molar conductivity of KCl is 146.95 × 10⁻⁴ S m² mol⁻¹ at 0.001 M and 141.27 × 10⁻⁴ S m² mol⁻¹ at 0.01 M. Assuming $\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$, find k and Λ°ₘ.', '√C: 0.03162 and 0.1000.<br>$k = \\frac{146.95 - 141.27}{0.1000 - 0.03162} = \\frac{5.68}{0.06838} = 83.07$ (in units of 10⁻⁴ S m² mol⁻¹ per √(mol L⁻¹)).<br>$\\Lambda_m^{\\circ} = 146.95 + 83.07\\times0.03162 = $ <b>149.6 × 10⁻⁴ S m² mol⁻¹</b>, close to the accepted 149.86 × 10⁻⁴ (the true graph bends slightly).'],
          ['Using the data above, show that κ of KCl falls on dilution even though Λₘ rises.', 'κ = Λₘ × C (C in mol m⁻³).<br>0.01 M (10 mol m⁻³): κ = 141.27 × 10⁻⁴ × 10 = 0.1413 S m⁻¹.<br>0.001 M (1 mol m⁻³): κ = 146.95 × 10⁻⁴ × 1 = 0.0147 S m⁻¹.<br>On tenfold dilution κ falls nearly tenfold, while Λₘ rises by about 4%.']
        ],
        rules: [['κ and Λₘ move in opposite directions on dilution.', 'κ counts ions per cubic metre (falls); Λₘ counts ions from one mole (rises).'], ['Extrapolation works only for strong electrolytes.', 'For weak electrolytes Λₘ shoots up near C = 0, so the curve cannot be extended reliably.']],
        hooks: [['Strong: straight line. Weak: steep hockey stick.', 'The two graphs of Λₘ against √C.'], ['A and B: solvent and temperature only', 'They do not depend on which strong 1:1 electrolyte is used.']],
        mist: ['Saying conductivity increases on dilution.', 'Plotting Λₘ against C instead of √C.', 'Finding Λ°ₘ of acetic acid by extrapolating its graph.'],
        board: 'A 2- or 3-mark question on why Λₘ increases with dilution with the graph for strong and weak electrolytes; the Debye–Hückel–Onsager equation is a 2-mark “write and explain the terms” question.',
        ask: ['1 mark: on dilution conductivity ...', '2 marks: write the Debye–Hückel–Onsager equation', '3 marks: explain the variation of Λₘ with concentration for strong and weak electrolytes, with graphs']
      },
      {
        id: 'kohl', icon: '➕', name: 'Kohlrausch’s law and its applications', sec: '9.2.2',
        idea: '<p><b>Kohlrausch’s law of independent migration of ions</b>: at infinite dilution, the limiting molar conductivity of an electrolyte is equal to the sum of the limiting molar conductivities of its constituent ions. For an electrolyte AₓBᵧ that gives x cations and y anions,</p><p>$(\\Lambda_m^{\\circ})_{A_xB_y} = x(\\lambda_m^{\\circ})_{A^{y+}} + y(\\lambda_m^{\\circ})_{B^{x-}}$</p><p><b>Evidence.</b> The difference between Λ°ₘ of two salts with a common anion is the same whatever the anion: Λ°ₘ(KCl) − Λ°ₘ(NaCl) = 149.86 − 126.45 = 23.41 (× 10⁻⁴ S m² mol⁻¹), and the same 23.4 appears for KBr − NaBr and KNO₃ − NaNO₃. So K⁺ always contributes 23.4 more than Na⁺: each ion migrates independently at infinite dilution.</p><p><b>Applications</b></p><ol><li><b>Λ°ₘ of a weak electrolyte.</b> It cannot be found by extrapolation, so it is built from three strong electrolytes: Λ°ₘ(CH₃COOH) = Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl). The Na⁺ and Cl⁻ terms cancel, leaving λ°(H⁺) + λ°(CH₃COO⁻).</li><li><b>Degree of dissociation α of a weak electrolyte</b>: $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$, where Λₘ is measured at the concentration of interest. Then, by Ostwald’s dilution law, $K_a = \\frac{\\alpha^2 C}{1 - \\alpha}$.</li><li><b>Solubility of a sparingly soluble salt</b> such as AgCl or BaSO₄. Its saturated solution is so dilute that Λₘ ≈ Λ°ₘ (from ionic values). Measure κ of the saturated solution and subtract κ of the water used. Then solubility $C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$ mol L⁻¹ and, for AgCl, $K_{sp} = C^2$.</li></ol>',
        f: [
          ['Kohlrausch’s law', 'Λ°ₘ = x λ°(cation) + y λ°(anion), for AₓBᵧ at infinite dilution'],
          ['Λ°ₘ of acetic acid', 'Λ°ₘ(CH₃COOH) = Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl) = 91.0 + 425.9 − 126.4 = 390.5 × 10⁻⁴ S m² mol⁻¹'],
          ['Degree of dissociation', '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$'],
          ['Ostwald’s dilution law', '$K_a = \\frac{\\alpha^2 C}{1-\\alpha}$ (≈ α²C when α is small)'],
          ['Solubility from conductivity', '$C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$ mol L⁻¹, with κ = κ(solution) − κ(water)'],
          ['Some λ° values (× 10⁻⁴ S m² mol⁻¹, 298 K)', 'H⁺ 349.6, OH⁻ 199.1, K⁺ 73.5, Na⁺ 50.1, Ag⁺ 61.9, Cl⁻ 76.3, CH₃COO⁻ 40.9, Ba²⁺ 127.2, SO₄²⁻ 160.0']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Relation between the degree of dissociation of a weak acid and its dissociation constant (Ostwald’s dilution law)',
            steps: [
              'Let C mol L⁻¹ of a weak acid HA dissociate to the extent α: HA ⇌ H⁺ + A⁻.',
              'At equilibrium: [HA] = C(1 − α), [H⁺] = Cα, [A⁻] = Cα.',
              'Kₐ = [H⁺][A⁻]/[HA] $= \\frac{C\\alpha\\cdot C\\alpha}{C(1-\\alpha)} = \\frac{\\alpha^2 C}{1-\\alpha}$.',
              'From conductivity, $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$, with Λ°ₘ from Kohlrausch’s law.',
              'Substituting, $K_a = \\frac{\\Lambda_m^2 C}{\\Lambda_m^{\\circ}(\\Lambda_m^{\\circ} - \\Lambda_m)}$.'
            ],
            res: '$K_a = \\frac{\\alpha^2 C}{1-\\alpha} = \\frac{\\Lambda_m^2 C}{\\Lambda_m^{\\circ}(\\Lambda_m^{\\circ} - \\Lambda_m)}$'
          }
        ],
        ex: [
          ['Λ°ₘ of HCl, CH₃COONa and NaCl are 425.9, 91.0 and 126.4 (× 10⁻⁴ S m² mol⁻¹). Find Λ°ₘ of acetic acid.', 'Λ°ₘ(CH₃COOH) = Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl)<br>= 91.0 + 425.9 − 126.4 = <b>390.5 × 10⁻⁴ S m² mol⁻¹</b>.'],
          ['The conductivity of 0.01 M acetic acid is 1.63 × 10⁻² S m⁻¹. Using Λ°ₘ = 390.5 × 10⁻⁴ S m² mol⁻¹, find the degree of dissociation and the dissociation constant.', '$\\Lambda_m = \\frac{1.63\\times10^{-2}\\times10^{-3}}{0.01} = 1.63\\times10^{-3} = 16.3\\times10^{-4}\\,\\text{S m}^2\\,\\text{mol}^{-1}$.<br>$\\alpha = \\frac{16.3}{390.5} = 0.0417$ (about 4.2% dissociated).<br>$K_a = \\frac{\\alpha^2 C}{1-\\alpha} = \\frac{0.0417^2\\times0.01}{0.9583} = $ <b>1.82 × 10⁻⁵</b>.'],
          ['A saturated solution of AgCl at 298 K has κ = 3.40 × 10⁻⁴ S m⁻¹; the water used has κ = 1.54 × 10⁻⁴ S m⁻¹. λ°(Ag⁺) = 61.9 and λ°(Cl⁻) = 76.3 (× 10⁻⁴ S m² mol⁻¹). Find the solubility and Ksp of AgCl.', 'κ(AgCl) = 3.40 × 10⁻⁴ − 1.54 × 10⁻⁴ = 1.86 × 10⁻⁴ S m⁻¹.<br>Λ°ₘ(AgCl) = 61.9 + 76.3 = 138.2 × 10⁻⁴ S m² mol⁻¹.<br>$C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}} = \\frac{1.86\\times10^{-4}\\times10^{-3}}{1.382\\times10^{-2}} = 1.35\\times10^{-5}\\,\\text{mol L}^{-1}$.<br>$K_{sp} = C^2 = $ <b>1.81 × 10⁻¹⁰</b>.']
        ],
        rules: [['Choose three strong electrolytes so that the unwanted ions cancel.', 'For CH₃COOH: CH₃COONa + HCl − NaCl. For NH₄OH: NH₄Cl + NaOH − NaCl.'], ['Count each ion as often as it appears in the formula.', 'Λ°ₘ(CaCl₂) = λ°(Ca²⁺) + 2λ°(Cl⁻); Λ°ₘ(Na₂SO₄) = 2λ°(Na⁺) + λ°(SO₄²⁻).']],
        hooks: [['Add the salt and the acid, subtract the common salt', 'CH₃COONa + HCl − NaCl leaves CH₃COOH.'], ['α = measured over limiting', 'Λₘ at that concentration divided by Λ°ₘ.']],
        mist: ['Putting Λₘ (at a concentration) into the Kohlrausch sum instead of Λ°ₘ.', 'Forgetting to subtract κ of water in solubility problems.', 'Mixing 10⁻⁴ S m² mol⁻¹ values with S m² mol⁻¹ values in one sum.'],
        board: 'Statement of the law (2 marks); the three applications are a common 5-mark question; Λ°ₘ of a weak electrolyte and α or Kₐ from conductivity are standard 3-mark numericals.',
        ask: ['1 mark: Kohlrausch’s law is used to find ...', '2 marks: state Kohlrausch’s law', '3 marks: Λ°ₘ of CH₃COOH from strong electrolytes', '5 marks: applications of Kohlrausch’s law'],
        lab: 'condlab'
      },
      {
        id: 'galvanic', icon: '🔋', name: 'Electrochemical cells: the Daniell cell, salt bridge and cell notation', sec: '9.3, 9.3.1 and 9.3.2',
        idea: '<p>An <b>electrochemical cell</b> is a device that interconverts chemical energy and electrical energy. A <b>galvanic (voltaic) cell</b> converts the chemical energy of a <b>spontaneous</b> redox reaction into electrical energy; an <b>electrolytic cell</b> uses electrical energy to drive a non-spontaneous reaction.</p><p><b>The Daniell cell.</b> A zinc rod dips into ZnSO₄ solution and a copper rod into CuSO₄ solution, in separate beakers. The rods are joined by a wire through a voltmeter, and the solutions by a <b>salt bridge</b>, an inverted U tube of agar-agar gel with KCl (or KNO₃, NH₄NO₃).</p><ul><li><b>Anode (negative)</b>: zinc is oxidised, Zn(s) → Zn²⁺(aq) + 2e⁻. The electrons are left on the zinc rod.</li><li><b>Cathode (positive)</b>: Cu²⁺ ions take electrons from the copper rod and are reduced, Cu²⁺(aq) + 2e⁻ → Cu(s).</li><li>Electrons flow through the <b>external wire from zinc to copper</b>; conventional current flows from copper to zinc.</li><li>Cell reaction: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s); with 1 M solutions the emf is 1.10 V.</li></ul><p><b>Role of the salt bridge</b>: it completes the inner circuit, lets ions move so that each solution stays electrically neutral (Cl⁻ moves towards the zinc side, K⁺ towards the copper side), and prevents the two solutions from mixing. Without it the current stops almost at once.</p><p><b>Cell notation (IUPAC)</b>: the anode is written on the <b>left</b>, the cathode on the <b>right</b>; a single vertical bar | is a phase boundary; a double bar || is the salt bridge; the emf is written on the right of the diagram. Daniell cell: Zn(s) | Zn²⁺(aq, 1 M) || Cu²⁺(aq, 1 M) | Cu(s), E° = 1.10 V.</p>',
        fig: FIG_DAN, cap: 'The Daniell cell. Zinc is oxidised at the anode (−); Cu²⁺ is reduced at the cathode (+). Electrons travel through the wire from Zn to Cu; ions in the salt bridge keep both solutions neutral.',
        f: [
          ['Galvanic cell', 'spontaneous redox reaction → electrical energy'],
          ['Anode (galvanic)', 'oxidation; negative terminal; written on the left'],
          ['Cathode (galvanic)', 'reduction; positive terminal; written on the right'],
          ['Salt bridge', 'completes the circuit, keeps the solutions neutral, stops mixing; KCl or KNO₃ in agar gel'],
          ['Cell notation', 'anode | anode solution || cathode solution | cathode; | phase boundary, || salt bridge'],
          ['Daniell cell', 'Zn | Zn²⁺ (1 M) || Cu²⁺ (1 M) | Cu, E° = 1.10 V']
        ],
        rx: [
          ['Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'Daniell cell reaction; E°cell = 0.34 − (−0.76) = 1.10 V'],
          ['2Cr(s) + 3Cu²⁺(aq) → 2Cr³⁺(aq) + 3Cu(s)', 'n = 6; cell: Cr | Cr³⁺ || Cu²⁺ | Cu'],
          ['Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)', 'n = 2; cell: Cu | Cu²⁺ || Ag⁺ | Ag, E° = 0.80 − 0.34 = 0.46 V']
        ],
        der: [
          {
            kind: 'Process', h: 'Construction and working of the Daniell cell',
            fig: FIG_DAN,
            steps: [
              'A zinc rod is dipped in 1 M ZnSO₄ solution and a copper rod in 1 M CuSO₄ solution in two separate beakers.',
              'The two solutions are connected by a salt bridge (KCl in agar gel); the two rods are connected by a wire through a voltmeter.',
              'At the anode, zinc is oxidised: Zn(s) → Zn²⁺(aq) + 2e⁻. The zinc rod becomes the negative electrode and slowly dissolves.',
              'The electrons flow through the external wire to the copper rod. At the cathode, Cu²⁺(aq) + 2e⁻ → Cu(s); copper is deposited and the blue colour of the solution fades.',
              'As Zn²⁺ accumulates in one beaker and SO₄²⁻ is left over in the other, Cl⁻ ions from the salt bridge move into the zinc half-cell and K⁺ ions into the copper half-cell, keeping both solutions neutral.',
              'The voltmeter reads 1.10 V for 1 M solutions at 298 K. The cell is written Zn | Zn²⁺ (1 M) || Cu²⁺ (1 M) | Cu.'
            ],
            res: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E° = 1.10 V'
          }
        ],
        ex: [
          ['Write the cell notation, the half-reactions and n for the cell based on 2Cr(s) + 3Cu²⁺(aq) → 2Cr³⁺(aq) + 3Cu(s).', 'Anode (oxidation): 2Cr(s) → 2Cr³⁺(aq) + 6e⁻.<br>Cathode (reduction): 3Cu²⁺(aq) + 6e⁻ → 3Cu(s).<br>n = 6. Cell: <b>Cr(s) | Cr³⁺(aq) || Cu²⁺(aq) | Cu(s)</b>.'],
          ['For the cell Ni(s) | Ni²⁺(aq) || Ag⁺(aq) | Ag(s), write the electrode reactions, the cell reaction and the direction of electron flow.', 'Anode: Ni(s) → Ni²⁺(aq) + 2e⁻. Cathode: 2Ag⁺(aq) + 2e⁻ → 2Ag(s).<br>Cell reaction: Ni(s) + 2Ag⁺(aq) → Ni²⁺(aq) + 2Ag(s).<br>Electrons flow in the wire from Ni to Ag.']
        ],
        rules: [['Anode on the left, oxidation at the anode.', 'In a galvanic cell the anode is negative because electrons are released there.'], ['Multiply half-reactions to equalise electrons, but never the electrode potentials.', 'E° is an intensive property: 2Cr → 2Cr³⁺ has the same E° as Cr → Cr³⁺.']],
        hooks: [['An Ox, Red Cat', 'ANode: OXidation; REDuction: CAThode.'], ['LOAN: Left is Oxidation, Anode, Negative', 'Reading a cell diagram in a galvanic cell.']],
        mist: ['Writing the cathode on the left in cell notation.', 'Saying the salt bridge carries electrons. It carries ions; electrons go through the wire.', 'Calling the anode positive in a galvanic cell.'],
        board: 'A 3-mark or 5-mark question on the Daniell cell (figure, reactions, salt bridge); writing cell notation from a reaction is a common 2-mark question; one-mark questions on the function of the salt bridge.',
        ask: ['1 mark: function of the salt bridge', '2 marks: write the cell notation for a given reaction', '3 marks: explain the working of the Daniell cell', '5 marks: Daniell cell with figure and cell notation'],
        lab: 'cellsort'
      },
      {
        id: 'emf', icon: '⚡', name: 'emf of a cell, electrode potential and the standard hydrogen electrode', sec: '9.3.3 and 9.3.4',
        idea: '<p>When a metal dips into a solution of its ions, there is a tendency either for the metal to lose electrons (oxidation) or for the ions to gain them (reduction). The potential difference set up between the electrode and its solution is the <b>electrode potential</b>. When concentrations are 1 M, gases are at 1 atm (1 bar) and the temperature is 298 K, it is the <b>standard electrode potential E°</b>. By the IUPAC convention, electrode potentials are written as <b>reduction potentials</b>.</p><p>The <b>emf (electromotive force) of a cell</b> is the potential difference between its two electrodes when no current is drawn. It is the driving force that pushes electrons from anode to cathode:</p><p>$E_{cell} = E_{cathode} - E_{anode}$ (both reduction potentials), or in the book’s form, $E_{cell} = (E_{ox})_{anode} + (E_{red})_{cathode}$. The two are the same because $(E_{ox})_{anode} = -(E_{red})_{anode}$.</p><p>A single electrode potential cannot be measured alone; only a difference can. So a reference electrode is chosen and given the value zero: the <b>standard hydrogen electrode (SHE)</b>. It is a platinum foil coated with platinum black, dipping into 1 M HCl (H⁺ activity 1), with pure hydrogen gas at 1 atm bubbled over it at 298 K. Its electrode reaction is 2H⁺(aq) + 2e⁻ ⇌ H₂(g) and E° = 0.00 V by definition. It can act as anode or cathode depending on the other electrode.</p><p><b>Measuring E° of zinc.</b> The cell Zn | Zn²⁺ (1 M) || H⁺ (1 M) | H₂ (1 atm) | Pt has an emf of 0.76 V, and zinc is the anode (it is oxidised and H₂ is evolved at the SHE). So the oxidation potential of zinc is +0.76 V and its <b>standard reduction potential is −0.76 V</b>.</p><p><b>Measuring E° of copper.</b> In Pt | H₂ (1 atm) | H⁺ (1 M) || Cu²⁺ (1 M) | Cu the emf is 0.34 V with copper as the cathode, so E°(Cu²⁺|Cu) = +0.34 V.</p><p>IUPAC definition: the electrode potential of an electrode is the emf of a cell in which the electrode on the left is the standard hydrogen electrode and the electrode on the right is the electrode in question.</p>',
        fig: FIG_SHE, cap: 'The standard hydrogen electrode: H₂ at 1 atm bubbles over platinised platinum in 1 M H⁺ at 298 K. Its potential is taken as exactly zero, and every other electrode potential is measured against it.',
        f: [
          ['emf of a cell', '$E_{cell} = E_{cathode} - E_{anode}$ (reduction potentials); positive for a working galvanic cell'],
          ['Book’s form', '$E_{cell} = (E_{ox})_{anode} + (E_{red})_{cathode}$'],
          ['Standard conditions', '1 M solutions, gases at 1 atm (1 bar), 298 K'],
          ['SHE', 'Pt (platinum black) | H₂ (1 atm) | H⁺ (1 M), E° = 0.00 V'],
          ['Zinc and copper', 'E°(Zn²⁺|Zn) = −0.76 V; E°(Cu²⁺|Cu) = +0.34 V; Daniell cell E° = 0.34 − (−0.76) = 1.10 V'],
          ['Unit', 'volt (V); E° does not change when a half-reaction is multiplied by a number']
        ],
        ex: [
          ['The cell Zn | Zn²⁺ (1 M) || H⁺ (1 M) | H₂ (1 atm) | Pt has emf 0.76 V. Find the standard reduction potential of zinc.', 'Zinc is the anode (left). $E^{\\circ}_{cell} = E^{\\circ}_{SHE} - E^{\\circ}_{Zn}$, so $0.76 = 0 - E^{\\circ}_{Zn}$.<br><b>E°(Zn²⁺|Zn) = −0.76 V</b> (its oxidation potential is +0.76 V).'],
          ['Calculate E°cell for Mg | Mg²⁺ (1 M) || Ag⁺ (1 M) | Ag, given E°(Mg²⁺|Mg) = −2.37 V and E°(Ag⁺|Ag) = +0.80 V. Write the cell reaction.', '$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = 0.80 - (-2.37) = $ <b>3.17 V</b>.<br>Cell reaction: Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s). The Ag half-reaction is doubled but E° is not.']
        ],
        rules: [['Cathode minus anode, both as reduction potentials.', 'If you use the book’s form, change the sign of the anode’s reduction potential to get its oxidation potential, then add.'], ['Never multiply E° by the coefficients.', 'E° is the same whether one or three moles react; only n changes.']],
        hooks: [['SHE = zero, by agreement', 'Every table value is a cell emf measured against the SHE.'], ['Right minus left', 'E°cell = E°(right electrode) − E°(left electrode) when the cell is written correctly.']],
        mist: ['Adding the two reduction potentials instead of subtracting.', 'Doubling E° of Ag⁺|Ag because two Ag⁺ ions react.', 'Saying the SHE always acts as the anode.'],
        board: 'A 2- or 3-mark question on the SHE (construction, figure, why it is a reference); one-mark questions on E° values and sign; 2-mark numericals of E°cell.',
        ask: ['1 mark: the potential of the SHE is ...', '2 marks: define standard electrode potential', '3 marks: describe the SHE and how E° of zinc is measured with it']
      },
      {
        id: 'series', icon: '📶', name: 'Electrochemical series and its applications', sec: 'Electrochemical series (end of the unit)',
        idea: '<p>Arranging the standard reduction potentials of electrodes in order gives the <b>electrochemical series</b>. Electrodes with large negative E° (Li, K, Na, Mg, Al, Zn) are at the top; the SHE is at zero; electrodes with large positive E° (Ag, Br₂, Cl₂, F₂) are at the bottom.</p><ul><li><b>Lower (more negative) E°</b>: the metal loses electrons easily: a strong <b>reducing agent</b>. Lithium (−3.04 V) is the strongest reducing agent in solution.</li><li><b>Higher (more positive) E°</b>: the species gains electrons easily: a strong <b>oxidising agent</b>. Fluorine (+2.87 V) is the strongest oxidising agent.</li></ul><p><b>Applications</b></p><ol><li><b>Relative strengths</b> of oxidising and reducing agents.</li><li><b>Displacement</b>: a metal with lower E° displaces a metal with higher E° from a solution of its salt. Zinc displaces copper from CuSO₄ solution; copper cannot displace zinc.</li><li><b>Reaction with dilute acids</b>: metals with negative E° (Zn, Fe, Mg) liberate H₂ from dilute HCl or H₂SO₄; metals with positive E° (Cu, Ag, Au) do not.</li><li><b>Feasibility of a redox reaction</b>: work out E°cell = E°(species reduced) − E°(species oxidised). If it is positive, ΔG° is negative and the reaction is spontaneous.</li><li><b>Storing solutions</b>: CuSO₄ solution cannot be stored in a zinc or iron vessel (the vessel would dissolve), but can be stored in a silver vessel.</li></ol>',
        f: [
          ['Strong reducing agents', 'top of the series, large negative E°: Li (−3.04), K (−2.93), Na (−2.71), Mg (−2.37), Al (−1.66), Zn (−0.76)'],
          ['Strong oxidising agents', 'bottom of the series, large positive E°: Ag⁺ (+0.80), Br₂ (+1.09), Cl₂ (+1.36), F₂ (+2.87)'],
          ['Displacement rule', 'a metal displaces any metal below it (higher E°) from its salt solution'],
          ['H₂ from acids', 'only metals with E° below 0 (below hydrogen) liberate H₂ from dilute acids'],
          ['Feasibility', 'E°cell = E°(reduced) − E°(oxidised) > 0 means spontaneous']
        ],
        rx: [
          ['Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)', 'displacement: E° = 0.34 − (−0.76) = +1.10 V, spontaneous'],
          ['Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)', 'zinc (E° = −0.76 V) liberates hydrogen from dilute acid'],
          ['Cu(s) + 2HCl(aq) → no reaction', 'copper (E° = +0.34 V) is below hydrogen; E°cell would be −0.34 V'],
          ['Cl₂(g) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(l)', 'E° = 1.36 − 1.09 = +0.27 V: chlorine oxidises bromide']
        ],
        ex: [
          ['Can a solution of CuSO₄ be stored in an iron vessel? E°(Fe²⁺|Fe) = −0.44 V, E°(Cu²⁺|Cu) = +0.34 V.', 'For Fe + Cu²⁺ → Fe²⁺ + Cu, E°cell = 0.34 − (−0.44) = +0.78 V, positive, so the reaction is spontaneous: iron would dissolve and copper would deposit. <b>No, it cannot be stored in iron.</b>'],
          ['Predict whether Ag⁺ can oxidise Fe²⁺ to Fe³⁺. E°(Ag⁺|Ag) = 0.80 V, E°(Fe³⁺|Fe²⁺) = 0.77 V.', 'Ag⁺ + Fe²⁺ → Ag + Fe³⁺: E°cell = 0.80 − 0.77 = <b>+0.03 V</b>. Positive, so yes, under standard conditions, though only slightly favoured.']
        ],
        rules: [['Higher up (more negative), better reducer; lower down (more positive), better oxidiser.', 'The reduced form of a top couple reacts with the oxidised form of a lower couple.'], ['Hydrogen is the dividing line for acids.', 'Metals above it (negative E°) give H₂ with dilute acids; those below do not.']],
        hooks: [['Lithium loses, fluorine finds', 'Li gives up electrons most easily, F₂ grabs them most strongly.'], ['Top reacts with bottom', 'A spontaneous reaction runs from the reducer high in the table to the oxidiser below it.']],
        mist: ['Saying that a metal of higher E° displaces one of lower E°. It is the other way round.', 'Thinking copper dissolves in dilute HCl with H₂ evolution.', 'Mixing up the order of reduced and oxidised species when computing E°cell.'],
        board: 'One-mark questions on which metal displaces which, which gives H₂ with acid, or which is the strongest oxidising agent; a 3-mark “applications of the electrochemical series” question; 2-mark “can CuSO₄ be stored in ...” problems.',
        ask: ['1 mark: the strongest reducing agent among ...', '2 marks: can CuSO₄ solution be kept in a zinc vessel?', '3 marks: applications of the electrochemical series'],
        lab: 'nernstlab'
      },
      {
        id: 'thermo', icon: '♨️', name: 'Thermodynamics of cell reactions: ΔG, emf and the equilibrium constant', sec: '9.4',
        idea: '<p>In a galvanic cell, n moles of electrons (per mole of reaction) are pushed through a potential difference E. One mole of electrons carries one <b>faraday</b> of charge, F = 96500 C mol⁻¹ (6.023 × 10²³ × 1.602 × 10⁻¹⁹ C ≈ 96487 C, rounded). So the electrical work the cell can do is</p><p>electrical energy = nFE, and the maximum (useful) work done by the system is $W_{max} = -nFE_{cell}$.</p><p>The maximum useful work at constant temperature and pressure is the decrease in Gibbs free energy, so</p><p>$\\Delta G = -nFE_{cell}$, and under standard conditions $\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$.</p><p>For a spontaneous reaction ΔG must be negative, so <b>E must be positive</b>. Combining with the thermodynamic relation $\\Delta G^{\\circ} = -RT\\ln K_{eq}$ gives</p><p>$E^{\\circ}_{cell} = \\frac{2.303RT}{nF}\\log K_{eq}$, which at 298 K is $E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K_{eq}$.</p><p>A large positive E° means a very large K: the Daniell cell reaction (E° = 1.10 V) has K of about 10³⁷, so it goes practically to completion.</p>',
        f: [
          ['Faraday constant', 'F = 96500 C mol⁻¹, the charge of one mole of electrons'],
          ['Electrical work', 'nFE; maximum work $W_{max} = -nFE_{cell}$'],
          ['Gibbs energy', '$\\Delta G = -nFE_{cell}$; $\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$ (J mol⁻¹)'],
          ['Equilibrium constant', '$\\Delta G^{\\circ} = -RT\\ln K = -2.303RT\\log K$'],
          ['E° and K', '$E^{\\circ}_{cell} = \\frac{2.303RT}{nF}\\log K = \\frac{0.0591}{n}\\log K$ at 298 K'],
          ['Signs', 'spontaneous: E° > 0, ΔG° < 0, K > 1; non-spontaneous: E° < 0, ΔG° > 0, K < 1']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive the relation between the standard emf of a cell and the equilibrium constant of its reaction',
            steps: [
              'The maximum useful work a cell can do equals the decrease in free energy: $\\Delta G = -nFE_{cell}$. Under standard conditions, $\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$.',
              'From thermodynamics, the standard free energy change is related to the equilibrium constant by $\\Delta G^{\\circ} = -RT\\ln K_{eq}$.',
              'Equating the two expressions: $-nFE^{\\circ}_{cell} = -RT\\ln K_{eq}$, so $E^{\\circ}_{cell} = \\frac{RT}{nF}\\ln K_{eq} = \\frac{2.303RT}{nF}\\log K_{eq}$.',
              'At 298 K, with R = 8.314 J K⁻¹ mol⁻¹ and F = 96500 C mol⁻¹: $\\frac{2.303\\times8.314\\times298}{96500} = 0.0591$ V.',
              'Therefore $E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K_{eq}$, or $\\log K_{eq} = \\frac{nE^{\\circ}_{cell}}{0.0591}$.'
            ],
            res: '$E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K_{eq}$ at 298 K'
          }
        ],
        ex: [
          ['Calculate ΔG° and the equilibrium constant at 298 K for the Daniell cell reaction, E° = 1.10 V.', 'n = 2. $\\Delta G^{\\circ} = -nFE^{\\circ} = -2\\times96500\\times1.10 = -212300\\,\\text{J mol}^{-1}$ = <b>−212.3 kJ mol⁻¹</b>.<br>$\\log K = \\frac{nE^{\\circ}}{0.0591} = \\frac{2\\times1.10}{0.0591} = 37.23$, so <b>K = 1.7 × 10³⁷</b>.'],
          ['For Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s), E°(Ag⁺|Ag) = 0.80 V and E°(Cu²⁺|Cu) = 0.34 V. Find E°cell, ΔG° and log K at 298 K.', 'E°cell = 0.80 − 0.34 = 0.46 V; n = 2.<br>$\\Delta G^{\\circ} = -2\\times96500\\times0.46 = -88780$ J mol⁻¹ = <b>−88.78 kJ mol⁻¹</b>.<br>$\\log K = \\frac{2\\times0.46}{0.0591} = $ <b>15.57</b>, K = 3.7 × 10¹⁵.'],
          ['The standard emf of a cell with n = 2 is 0.295 V at 298 K. Find the equilibrium constant of its reaction.', '$\\log K = \\frac{2\\times0.295}{0.0591} = 9.983$, so <b>K = 9.6 × 10⁹</b>.']
        ],
        rules: [['Use ΔG° in joules when R is 8.314 J K⁻¹ mol⁻¹.', 'Convert to kJ only at the end; keep the minus sign.'], ['n is the number of electrons in the balanced cell reaction.', 'For 2Cr + 3Cu²⁺ it is 6, not 2 or 3.']],
        hooks: [['Minus n F E', 'ΔG = −nFE: positive E, negative ΔG, spontaneous.'], ['0.0591 over n, times log K', 'The bridge from volts to equilibrium constants at 298 K.']],
        mist: ['Dropping the minus sign in ΔG° = −nFE°.', 'Using F = 96500 but leaving E in mV.', 'Taking n as the number of moles of metal instead of moles of electrons.'],
        board: 'A 2-mark relation (ΔG = −nFE), a 3-mark derivation of E° = (0.0591/n) log K, and frequent 3-mark numericals of ΔG° or K from E°.',
        ask: ['1 mark: for a spontaneous cell reaction ΔG is ...', '2 marks: relation between ΔG and emf', '3 marks: derive the relation between E° and K', '3 marks: ΔG° and K for a given cell'],
        lab: 'gklab'
      },
      {
        id: 'nernst', icon: '📐', name: 'Nernst equation', sec: '9.4.1',
        idea: '<p>The emf of a cell depends on the concentrations of the species in it. The <b>Nernst equation</b> gives this dependence. For a general cell reaction xA + yB → lC + mD,</p><p>$E_{cell} = E^{\\circ}_{cell} - \\frac{2.303RT}{nF}\\log Q$, where Q = [C]ˡ[D]ᵐ / [A]ˣ[B]ʸ is the reaction quotient.</p><p>At 298 K this becomes $E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$.</p><p>Pure solids and liquids (metals, water) do not appear in Q. For the <b>Daniell cell</b>, Q = [Zn²⁺]/[Cu²⁺], so $E_{cell} = 1.10 - \\frac{0.0591}{2}\\log Q$: the emf rises when [Cu²⁺] is larger and falls as Zn²⁺ builds up. At equilibrium E = 0 and Q = K, which gives back $E^{\\circ} = \\frac{0.0591}{n}\\log K$.</p><p><b>Single electrode.</b> For the reduction Mⁿ⁺(aq) + ne⁻ → M(s), Q = 1/[Mⁿ⁺], so $E = E^{\\circ} - \\frac{0.0591}{n}\\log\\frac{1}{C} = E^{\\circ} + \\frac{0.0591}{n}\\log C$, where C is the concentration of Mⁿ⁺ in mol L⁻¹.</p><p><b>Hydrogen electrode.</b> For 2H⁺ + 2e⁻ → H₂ (1 atm), $E = -0.0591\\,\\text{pH}$, so the emf of a hydrogen electrode measures pH.</p>',
        f: [
          ['Nernst equation', '$E_{cell} = E^{\\circ}_{cell} - \\frac{2.303RT}{nF}\\log Q$'],
          ['At 298 K', '$E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$'],
          ['Daniell cell', '$E = 1.10 - \\frac{0.0591}{2}\\log Q$, with Q = [Zn²⁺]/[Cu²⁺]'],
          ['Single electrode Mⁿ⁺|M', '$E = E^{\\circ} + \\frac{0.0591}{n}\\log C$, C = [Mⁿ⁺]'],
          ['Hydrogen electrode', '$E = -0.0591\\,\\text{pH}$ (H₂ at 1 atm, 298 K)'],
          ['At equilibrium', 'E = 0 and Q = K: $E^{\\circ} = \\frac{0.0591}{n}\\log K$']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive the Nernst equation for the emf of a cell',
            steps: [
              'Consider the cell reaction xA + yB ⇌ lC + mD. From thermodynamics, the free energy change at any concentrations is $\\Delta G = \\Delta G^{\\circ} + RT\\ln Q$, where Q = [C]ˡ[D]ᵐ/[A]ˣ[B]ʸ.',
              'For a cell, $\\Delta G = -nFE_{cell}$ and $\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$.',
              'Substituting: $-nFE_{cell} = -nFE^{\\circ}_{cell} + RT\\ln Q$.',
              'Dividing the whole equation by −nF: $E_{cell} = E^{\\circ}_{cell} - \\frac{RT}{nF}\\ln Q = E^{\\circ}_{cell} - \\frac{2.303RT}{nF}\\log Q$. This is the Nernst equation.',
              'At 298 K, $\\frac{2.303RT}{F} = \\frac{2.303\\times8.314\\times298}{96500} = 0.0591$ V, so $E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$.'
            ],
            res: '$E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log\\frac{[C]^l[D]^m}{[A]^x[B]^y}$ at 298 K'
          }
        ],
        ex: [
          ['Calculate the emf of the cell Zn | Zn²⁺ (0.1 M) || Cu²⁺ (0.01 M) | Cu at 298 K. E° = 1.10 V.', 'n = 2; Q = [Zn²⁺]/[Cu²⁺] = 0.1/0.01 = 10.<br>$E = 1.10 - \\frac{0.0591}{2}\\log10 = 1.10 - 0.02955 = $ <b>1.07 V</b>.'],
          ['Calculate the emf of Cu(s) | Cu²⁺ (0.25 M) || Fe³⁺ (0.005 M), Fe²⁺ (0.1 M) | Pt(s) at 25 °C. E°(Fe³⁺|Fe²⁺) = 0.77 V, E°(Cu²⁺|Cu) = 0.34 V.', 'Cell reaction: Cu(s) + 2Fe³⁺(aq) → Cu²⁺(aq) + 2Fe²⁺(aq); n = 2.<br>E°cell = 0.77 − 0.34 = 0.43 V.<br>Q = [Cu²⁺][Fe²⁺]² / [Fe³⁺]² = 0.25 × (0.1)² / (0.005)² = 0.0025 / 2.5 × 10⁻⁵ = 100.<br>$E = 0.43 - \\frac{0.0591}{2}\\log100 = 0.43 - 0.0591 = $ <b>0.371 V</b>.'],
          ['Find the potential of a hydrogen electrode (H₂ at 1 atm) dipping in a solution of pH 3 at 298 K.', '$E = -0.0591\\times\\text{pH} = -0.0591\\times3 = $ <b>−0.177 V</b>.'],
          ['Find the reduction potential of Cu²⁺ (0.01 M) | Cu at 298 K. E° = 0.34 V.', '$E = E^{\\circ} + \\frac{0.0591}{2}\\log C = 0.34 + 0.02955\\times(-2) = $ <b>0.281 V</b>.']
        ],
        rules: [['Products over reactants in Q, solids and water left out.', 'For a metal electrode only the ion concentration appears.'], ['Diluting the anode solution or concentrating the cathode solution raises the emf.', 'Both make Q smaller, so the term subtracted from E° is smaller (or negative).']],
        hooks: [['E = E° minus 0.0591 over n log Q', 'Say it as one line until it is automatic.'], ['Q = 1 gives E = E°', 'Standard conditions are just the special case of the Nernst equation.']],
        mist: ['Writing Q upside down (reactants over products).', 'Putting [Zn] and [Cu] (solids) into Q.', 'Forgetting to divide 0.0591 by n.'],
        board: 'The derivation of the Nernst equation is a regular 3- or 5-mark question; numericals on emf at given concentrations appear almost every year (3 marks).',
        ask: ['1 mark: the value of 2.303RT/F at 298 K', '2 marks: write the Nernst equation for the Daniell cell', '3 marks: emf of a cell at given concentrations', '5 marks: derive the Nernst equation and apply it'],
        lab: 'nernstlab'
      },
      {
        id: 'electrolysis', icon: '🧲', name: 'Electrolytic cell, electrolysis and Faraday’s laws', sec: 'Electrolytic cell and electrolysis; Faraday’s laws of electrolysis (after 9.4.1)',
        idea: '<p>An <b>electrolytic cell</b> uses electrical energy from an external source to bring about a <b>non-spontaneous</b> redox reaction. This is <b>electrolysis</b>. Two inert electrodes (platinum or graphite) dip into a molten or dissolved electrolyte and are joined to a dc source.</p><p><b>Electrolysis of molten NaCl.</b> Na⁺ ions move to the cathode and are reduced to liquid sodium; Cl⁻ ions move to the anode and are oxidised to chlorine gas:</p><ul><li>Cathode (reduction): Na⁺(l) + e⁻ → Na(l), E° = −2.71 V</li><li>Anode (oxidation): 2Cl⁻(l) → Cl₂(g) + 2e⁻, E° = −1.36 V (oxidation potential)</li><li>Overall: 2Na⁺(l) + 2Cl⁻(l) → 2Na(l) + Cl₂(g), E° = −4.07 V</li></ul><p>The negative E° shows that the reaction is non-spontaneous, so an external voltage greater than 4.07 V must be applied. In an electrolytic cell the <b>cathode is negative</b> (it is joined to the negative terminal of the source) and the <b>anode is positive</b>, the reverse of a galvanic cell; but oxidation still happens at the anode and reduction at the cathode.</p><p><b>Faraday’s first law</b>: the mass of a substance liberated at an electrode is directly proportional to the quantity of charge passed: m ∝ Q, so m = ZQ = ZIt, where Z is the <b>electrochemical equivalent</b>, the mass liberated by 1 coulomb.</p><p>Since n moles of electrons (nF coulombs) liberate one mole of the substance, $Z = \\frac{\\text{molar mass}}{nF} = \\frac{\\text{equivalent mass}}{96500}$.</p><p><b>Faraday’s second law</b>: when the same quantity of charge is passed through solutions of different electrolytes (in series), the masses liberated are proportional to their electrochemical equivalents, that is, to their equivalent masses: $\\frac{m_1}{m_2} = \\frac{Z_1}{Z_2} = \\frac{E_1}{E_2}$.</p>',
        fig: FIG_ELEC, cap: 'Electrolysis of molten NaCl. The cathode is joined to the negative terminal; Na⁺ is reduced there to liquid sodium. Cl⁻ is oxidised at the positive anode to chlorine gas.',
        f: [
          ['Charge', 'Q = It (coulomb = ampere × second)'],
          ['Faraday’s first law', '$m = ZIt$'],
          ['Electrochemical equivalent', '$Z = \\frac{\\text{molar mass}}{nF} = \\frac{\\text{equivalent mass}}{96500}$, g C⁻¹'],
          ['Mass in one step', '$m = \\frac{M I t}{nF}$, n = electrons per ion discharged'],
          ['Faraday’s second law', '$\\frac{m_1}{m_2} = \\frac{E_1}{E_2}$ (equivalent masses) for the same charge'],
          ['One faraday', '96500 C = charge on 1 mol of electrons; deposits 1 g equivalent of any substance']
        ],
        rx: [
          ['2NaCl(l) → 2Na(l) + Cl₂(g)', 'electrolysis of molten NaCl; needs more than 4.07 V'],
          ['Cu²⁺(aq) + 2e⁻ → Cu(s)', 'electroplating or refining of copper: 2 F deposit 63.5 g'],
          ['Ag⁺(aq) + e⁻ → Ag(s)', 'silver plating: 1 F deposits 107.9 g'],
          ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', '5 F are needed to reduce one mole of permanganate']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Express the mass deposited in terms of current, time and molar mass',
            steps: [
              'For the electrode reaction Mⁿ⁺ + ne⁻ → M, one mole of M needs n moles of electrons.',
              'The charge on one mole of electrons is 1 F = 96500 C, so one mole of M needs nF coulombs.',
              'A charge Q = It therefore deposits $\\frac{It}{nF}$ moles of M, and its mass is $m = \\frac{MIt}{nF}$, M being the molar mass.',
              'Comparing with Faraday’s first law m = ZIt gives $Z = \\frac{M}{nF} = \\frac{M/n}{96500} = \\frac{\\text{equivalent mass}}{96500}$.'
            ],
            res: '$m = \\frac{MIt}{nF}$ and $Z = \\frac{\\text{equivalent mass}}{96500}$ g C⁻¹'
          }
        ],
        ex: [
          ['A solution of silver nitrate is electrolysed for 20 minutes with a current of 2 A. Calculate the mass of silver deposited at the cathode (Ag = 107.9).', 'Q = It = 2 × 20 × 60 = 2400 C.<br>Ag⁺ + e⁻ → Ag, so n = 1 and $Z = \\frac{107.9}{96500} = 1.118\\times10^{-3}$ g C⁻¹.<br>m = ZQ = 1.118 × 10⁻³ × 2400 = <b>2.68 g</b>.'],
          ['How much copper is deposited from CuSO₄ solution by a current of 3 A passed for 30 minutes? (Cu = 63.5)', 'Q = 3 × 1800 = 5400 C. Cu²⁺ + 2e⁻ → Cu, n = 2.<br>$m = \\frac{63.5\\times5400}{2\\times96500} = $ <b>1.777 g</b>.'],
          ['The same charge is passed through AgNO₃ and CuSO₄ solutions in series. If 1.08 g of silver is deposited, how much copper is deposited? (Ag = 107.9, Cu = 63.5)', 'Second law: $\\frac{m_{Cu}}{m_{Ag}} = \\frac{63.5/2}{107.9/1} = \\frac{31.75}{107.9}$.<br>$m_{Cu} = 1.08\\times\\frac{31.75}{107.9} = $ <b>0.318 g</b>.'],
          ['How many faradays are required to reduce 1 mol of Cr₂O₇²⁻ to Cr³⁺?', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O: each Cr goes from +6 to +3, two Cr atoms, so <b>6 F</b> (6 × 96500 = 579000 C).']
        ],
        rules: [['Time in seconds, current in amperes.', 'Convert minutes and hours first; Q comes out in coulombs.'], ['n is the charge on the ion discharged.', 'Ag⁺ n = 1, Cu²⁺ n = 2, Al³⁺ n = 3; for gases, count the electrons per molecule (H₂: 2, Cl₂: 2, O₂: 4).']],
        hooks: [['Mighty Is The Faraday: m = MIt/nF', 'The one-line mass formula.'], ['Electrolytic: cathode negative, anode positive', 'The anode is still where oxidation happens.']],
        mist: ['Using minutes in Q = It.', 'Using the molar mass instead of the equivalent mass in the second law.', 'Calling the anode negative in an electrolytic cell.'],
        board: 'Statements of Faraday’s two laws (2 marks); Faraday numericals of 3 marks almost every year; electrolysis of molten NaCl with the electrode reactions (3 marks); differences between galvanic and electrolytic cells.',
        ask: ['1 mark: charge needed to deposit one mole of Al', '2 marks: state Faraday’s first law; define electrochemical equivalent', '3 marks: mass of metal deposited by a given current and time', '3 marks: electrolysis of molten NaCl'],
        lab: 'faradaylab'
      },
      {
        id: 'battery', icon: '🔦', name: 'Batteries: Leclanche, mercury button, lead storage, lithium-ion and fuel cells', sec: 'Batteries (after Faraday’s laws)',
        idea: '<p>A <b>battery</b> is one galvanic cell, or several in series, that converts stored chemical energy into electrical energy. <b>Primary batteries</b> cannot be recharged: the reaction cannot be reversed by passing current (Leclanche dry cell, mercury button cell). <b>Secondary batteries</b> can be recharged by passing current in the opposite direction (lead storage battery, lithium-ion battery). A <b>fuel cell</b> is a galvanic cell to which the reactants (fuel and oxidant) are supplied continuously.</p><p><b>1. Leclanche (dry) cell</b> (emf about 1.5 V): anode, the zinc container; cathode, a graphite rod in contact with MnO₂; electrolyte, a moist paste of NH₄Cl and ZnCl₂. Anode: Zn → Zn²⁺ + 2e⁻. At the cathode, NH₄⁺ is reduced, 2NH₄⁺ + 2e⁻ → 2NH₃ + H₂, and the hydrogen is removed by MnO₂, H₂ + 2MnO₂ → Mn₂O₃ + H₂O. Overall: Zn + 2NH₄⁺ + 2MnO₂ → Zn²⁺ + Mn₂O₃ + H₂O + 2NH₃. Used in torches, clocks and remote controls.</p><p><b>2. Mercury button cell</b> (emf about 1.35 V): anode, zinc amalgamated with mercury; cathode, HgO mixed with graphite; electrolyte, a paste of KOH and ZnO. Overall: Zn + HgO → ZnO + Hg. No ion appears in the overall reaction, so the voltage stays constant during use. Used in pacemakers, electronic watches and cameras.</p><p><b>3. Lead storage battery</b> (about 2 V per cell; six cells give 12 V): anode, spongy lead; cathode, a lead grid packed with PbO₂; electrolyte, 38% (by mass) H₂SO₄. During discharge both plates become coated with PbSO₄ and H₂SO₄ is used up, so the density of the acid falls. Recharging with an external source reverses the reactions. Used in automobiles, trains and inverters.</p><p><b>4. Lithium-ion battery</b>: anode, porous graphite holding lithium; cathode, a transition metal oxide such as CoO₂; electrolyte, a lithium salt in an organic solvent. During discharge Li⁺ ions move from the anode to the cathode through the electrolyte while electrons go round the outer circuit; charging sends them back. Overall: Li + CoO₂ → LiCoO₂. Light and rechargeable (a typical cell gives about 3.7 V); used in mobile phones, laptops and digital cameras.</p><p><b>5. H₂–O₂ fuel cell</b>: porous graphite electrodes containing Ni and NiO, aqueous KOH electrolyte at about 200 °C and 20 to 40 atm. H₂ is fed to the anode and O₂ to the cathode. Overall: 2H₂ + O₂ → 2H₂O. The chemical energy is converted directly into electricity, so efficiency is high, and the only product is water: fuel cells powered the Apollo spacecraft, whose crews drank the water.</p>',
        fig: FIG_LECL, cap: 'Leclanche dry cell in cross-section. The zinc can is the anode; the graphite rod in a mix of MnO₂ and carbon is the cathode; the electrolyte is a moist paste of NH₄Cl and ZnCl₂.',
        figs: [{ svg: FIG_LEAD, cap: 'Lead storage cell: plates of spongy lead (anode) alternate with plates of PbO₂ (cathode) in 38% sulfuric acid.' }, { svg: FIG_FUEL, cap: 'Hydrogen-oxygen fuel cell: H₂ is oxidised at the anode, O₂ is reduced at the cathode, OH⁻ ions carry the charge through KOH, and water is the only product.' }],
        f: [
          ['Primary cell', 'cannot be recharged: Leclanche, mercury button cell'],
          ['Secondary cell', 'rechargeable: lead storage, lithium-ion'],
          ['Leclanche cell', 'Zn anode | NH₄Cl + ZnCl₂ paste | MnO₂ + graphite cathode; about 1.5 V'],
          ['Mercury button cell', 'Zn(Hg) anode | KOH + ZnO paste | HgO + graphite cathode; about 1.35 V, constant'],
          ['Lead storage cell', 'spongy Pb anode | 38% H₂SO₄ | PbO₂ cathode; about 2 V per cell'],
          ['Lithium-ion', 'graphite (Li) anode | Li salt in organic solvent | CoO₂ cathode'],
          ['Fuel cell', 'H₂ and O₂ fed continuously; KOH electrolyte; product water']
        ],
        rx: [
          ['Zn(s) + 2NH₄⁺(aq) + 2MnO₂(s) → Zn²⁺(aq) + Mn₂O₃(s) + H₂O(l) + 2NH₃(aq)', 'Leclanche cell, overall'],
          ['Zn(Hg) + 2OH⁻ → ZnO(s) + H₂O(l) + 2e⁻ ; HgO(s) + H₂O(l) + 2e⁻ → Hg(l) + 2OH⁻', 'mercury button cell, anode and cathode; overall Zn + HgO → ZnO + Hg'],
          ['Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻', 'lead storage cell, anode on discharge'],
          ['PbO₂(s) + 4H⁺(aq) + SO₄²⁻(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l)', 'lead storage cell, cathode on discharge'],
          ['Pb(s) + PbO₂(s) + 4H⁺(aq) + 2SO₄²⁻(aq) → 2PbSO₄(s) + 2H₂O(l)', 'lead storage cell, overall on discharge; reversed on charging'],
          ['Li(s) + CoO₂(s) → LiCoO₂(s)', 'lithium-ion cell, overall on discharge (anode Li → Li⁺ + e⁻)'],
          ['2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻ ; O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)', 'H₂–O₂ fuel cell, anode and cathode; overall 2H₂ + O₂ → 2H₂O']
        ],
        der: [
          {
            kind: 'Process', h: 'Discharging and recharging of the lead storage battery',
            fig: FIG_LEAD,
            steps: [
              'Construction: spongy lead plates (anode) alternate with lead grids packed with PbO₂ (cathode); they dip into 38% sulfuric acid (density about 1.2 g mL⁻¹ in the book).',
              'Discharge, anode: Pb(s) → Pb²⁺(aq) + 2e⁻, and the Pb²⁺ at once forms insoluble PbSO₄ on the plate: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻.',
              'Discharge, cathode: PbO₂(s) + 4H⁺(aq) + SO₄²⁻(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l).',
              'Overall discharge: Pb + PbO₂ + 4H⁺ + 2SO₄²⁻ → 2PbSO₄ + 2H₂O. Sulfuric acid is consumed and water is formed, so the density of the electrolyte falls; this is how the state of charge is checked.',
              'Recharging: an external dc source is connected (positive to the PbO₂ plate). The reactions run in reverse: 2PbSO₄ + 2H₂O → Pb + PbO₂ + 4H⁺ + 2SO₄²⁻, restoring the plates and the acid.',
              'Each cell gives about 2 V; six cells in series make the 12 V battery of a car.'
            ],
            res: 'Discharge: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O; charging reverses it.'
          }
        ],
        ex: [
          ['Why does the voltage of a mercury button cell stay constant during its life, while that of a Leclanche cell falls?', 'In the mercury cell the overall reaction Zn + HgO → ZnO + Hg involves only solids and a liquid; no ion concentration changes, so by the Nernst equation E stays at E°. In the Leclanche cell the concentrations of NH₄⁺ and Zn²⁺ change as it works, so the emf falls.'],
          ['How can the state of charge of a car battery be tested?', 'Measure the density of the acid with a hydrometer. Discharge uses up H₂SO₄ and forms water, so a low density means a discharged battery.']
        ],
        rules: [['A secondary cell can be recharged only because its products stay on the electrodes.', 'PbSO₄ sticks to both plates; in a Leclanche cell the products disperse and the reaction cannot be reversed.'], ['In a fuel cell the electrodes are not used up.', 'The reactants are fed in from outside, so it works as long as fuel is supplied.']],
        hooks: [['Leclanche 1.5, mercury 1.35, lead 2', 'The three voltages the book gives.'], ['Pb and PbO₂ both end as PbSO₄', 'The heart of the lead storage battery.']],
        mist: ['Calling the lead storage battery a primary cell.', 'Saying the anode of the dry cell is the graphite rod. The zinc can is the anode.', 'Writing H₂ as a product of the overall Leclanche reaction: MnO₂ removes it as water (H₂ + 2MnO₂ → Mn₂O₃ + H₂O).'],
        board: 'A 5-mark either-or on the lead storage battery or on any two batteries with reactions; 3-mark questions on the fuel cell, the mercury cell or the lithium-ion cell; one-mark questions on which cell is used where.',
        ask: ['1 mark: the electrolyte in a Leclanche cell', '2 marks: primary and secondary batteries', '3 marks: H₂–O₂ fuel cell with reactions', '5 marks: lead storage battery, discharge and recharge'],
        lab: 'battsort'
      },
      {
        id: 'corrosion', icon: '🧱', name: 'Corrosion: an electrochemical process, and its prevention', sec: 'Corrosion (after Batteries)',
        idea: '<p><b>Corrosion</b> is the gradual, spontaneous destruction of a metal by chemical or electrochemical reaction with its environment. The rusting of iron, the tarnishing of silver (black Ag₂S) and the green coating on copper are examples. Corrosion costs a great deal every year in bridges, ships, pipes and vehicles.</p><p><b>Electrochemical mechanism of rusting.</b> Rusting needs both oxygen and water. A drop of water on iron forms a tiny galvanic cell (figure). The part of the iron under the middle of the drop gets less oxygen and acts as the <b>anode</b>; the edge of the drop, in contact with more air, acts as the <b>cathode</b>.</p><ul><li>Anode: 2Fe(s) → 2Fe²⁺(aq) + 4e⁻ (oxidation potential 0.44 V). The electrons flow through the metal to the cathode area.</li><li>Cathode: O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l) (E° = 1.23 V). The H⁺ comes from carbonic acid formed by CO₂ dissolved in the water.</li><li>Overall: 2Fe(s) + O₂(g) + 4H⁺(aq) → 2Fe²⁺(aq) + 2H₂O(l), E° = 0.44 + 1.23 = 1.67 V; positive, so spontaneous.</li><li>Ions move through the water drop to complete the circuit. Fe²⁺ is further oxidised by air to Fe³⁺, which forms hydrated iron(III) oxide, <b>rust, Fe₂O₃·xH₂O</b>.</li></ul><p>Rusting is faster in salt water and acidic air (more ions, better conduction) and where iron touches a less active metal such as copper.</p><p><b>Protection of metals from corrosion</b></p><ol><li><b>Coating</b>: painting, oiling or greasing keeps out air and water.</li><li><b>Galvanising</b>: coating iron with zinc. Zinc is a stronger reducing agent (E° −0.76 V against −0.44 V), so even if the coating is scratched, zinc corrodes in preference to iron.</li><li><b>Cathodic protection (sacrificial anode)</b>: a more easily oxidised metal such as Mg or Zn is joined to the iron object (ship hulls, buried pipelines). It acts as the anode and corrodes; the iron becomes the cathode and is protected. Unlike galvanising, the whole surface need not be covered.</li><li><b>Passivation</b>: treating the metal with a strong oxidising agent such as concentrated HNO₃ forms a thin protective oxide layer.</li><li><b>Alloy formation</b>: alloying iron with more anodic metals such as chromium (stainless steel) reduces its tendency to corrode.</li></ol>',
        fig: FIG_RUST, cap: 'Rusting as an electrochemical cell: iron under the centre of the drop (less oxygen) is the anode; the edge (more oxygen) is the cathode; electrons travel through the metal and rust deposits near the edge.',
        figs: [{ svg: FIG_SAC, cap: 'Cathodic protection: a magnesium block joined to a buried iron pipe corrodes in place of the iron, which only receives electrons.' }],
        f: [
          ['Corrosion', 'spontaneous destruction of a metal by its environment; rusting is electrochemical'],
          ['Anode reaction', '2Fe → 2Fe²⁺ + 4e⁻ (E°ox = 0.44 V)'],
          ['Cathode reaction', 'O₂ + 4H⁺ + 4e⁻ → 2H₂O (E°red = 1.23 V)'],
          ['Overall emf', '0.44 + 1.23 = 1.67 V: spontaneous'],
          ['Rust', 'hydrated iron(III) oxide, Fe₂O₃·xH₂O'],
          ['Prevention', 'coating, galvanising, cathodic protection, passivation, alloying']
        ],
        rx: [
          ['2Fe(s) → 2Fe²⁺(aq) + 4e⁻', 'anode (oxidation) in rusting'],
          ['O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)', 'cathode (reduction); H⁺ from H₂CO₃'],
          ['2Fe(s) + O₂(g) + 4H⁺(aq) → 2Fe²⁺(aq) + 2H₂O(l)', 'overall cell reaction, E° = 1.67 V'],
          ['4Fe²⁺(aq) + O₂(g) + 4H⁺(aq) → 4Fe³⁺(aq) + 2H₂O(l)', 'further oxidation by air'],
          ['2Fe³⁺(aq) + 4H₂O(l) → Fe₂O₃·H₂O(s) + 6H⁺(aq)', 'formation of rust (written with x = 1, as in the book)']
        ],
        der: [
          {
            kind: 'Process', h: 'Electrochemical mechanism of the rusting of iron',
            fig: FIG_RUST,
            steps: [
              'A drop of water containing dissolved O₂ and CO₂ (which forms carbonic acid, H₂CO₃ ⇌ H⁺ + HCO₃⁻) sits on the iron surface and acts as the electrolyte.',
              'Anode (centre of the drop, less oxygen): iron is oxidised, 2Fe(s) → 2Fe²⁺(aq) + 4e⁻. The electrons travel through the metal to the edge of the drop.',
              'Cathode (edge of the drop, more oxygen): O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l).',
              'Overall: 2Fe(s) + O₂(g) + 4H⁺(aq) → 2Fe²⁺(aq) + 2H₂O(l); E° = 0.44 + 1.23 = 1.67 V, so the process is spontaneous. Ions moving through the drop complete the circuit.',
              'Fe²⁺ is oxidised further: 4Fe²⁺ + O₂ + 4H⁺ → 4Fe³⁺ + 2H₂O, and Fe³⁺ hydrolyses to hydrated iron(III) oxide, Fe₂O₃·xH₂O, the reddish-brown rust.'
            ],
            res: 'Rust is Fe₂O₃·xH₂O, formed through a galvanic cell set up under a water drop.'
          }
        ],
        ex: [
          ['Explain why galvanised iron does not rust even when the zinc coating is scratched.', 'Zinc (E° = −0.76 V) is more easily oxidised than iron (E° = −0.44 V). At the scratch, zinc acts as the anode and corrodes, and iron acts as the cathode, which only receives electrons. So the iron is protected until the zinc is used up.'],
          ['Why does a ship’s hull rust faster in sea water than an iron gate in a dry place?', 'Sea water contains dissolved salts that make it a good electrolyte, so the tiny galvanic cells on the iron conduct well and rusting is fast. In dry air there is too little water to act as the electrolyte.']
        ],
        rules: [['Rusting needs both air and water.', 'Iron kept in dry air, or in boiled water with an oil layer (no oxygen), does not rust.'], ['The protecting metal must be more reactive (lower E°) than iron.', 'Tin plating protects only while unbroken; once scratched, iron (lower E° than tin) corrodes faster.']],
        hooks: [['Middle of the drop is the anode', 'Less oxygen there; rust appears near the edge.'], ['Sacrifice the more active metal', 'Mg or Zn corrodes so iron is saved.']],
        mist: ['Saying the part of the iron with more oxygen is the anode. It is the cathode.', 'Writing rust as Fe₃O₄ or FeO.', 'Thinking galvanising works only as a barrier. Zinc also protects as a sacrificial anode.'],
        board: 'A 3-mark or 5-mark question on the electrochemical theory of rusting with reactions; methods of prevention (3 marks); one-mark questions on galvanising and sacrificial anodes.',
        ask: ['1 mark: which metal is used as a sacrificial anode?', '2 marks: what is corrosion?', '3 marks: methods of preventing corrosion', '5 marks: electrochemical mechanism of rusting']
      }
    ],
    sheet: [
      {
        h: 'Formulas', head: ['Quantity', 'Formula', 'Unit'],
        rows: [
          ['Resistance', '$R = \\rho\\frac{l}{A}$', 'Ω'],
          ['Conductance', '$\\frac{1}{R}$', 'S (Ω⁻¹)'],
          ['Conductivity', '$\\kappa = \\frac{1}{\\rho} = \\frac{1}{R}\\cdot\\frac{l}{A}$', 'S m⁻¹'],
          ['Cell constant', '$\\frac{l}{A} = \\kappa R$', 'm⁻¹'],
          ['Molar conductivity', '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$', 'S m² mol⁻¹'],
          ['Equivalent conductance', '$\\Lambda = \\frac{\\kappa\\times10^{-3}}{N}$', 'S m² (g equiv)⁻¹'],
          ['Kohlrausch (empirical)', '$\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$', 'S m² mol⁻¹'],
          ['Debye–Hückel–Onsager', '$\\Lambda_m = \\Lambda_m^{\\circ} - (A + B\\Lambda_m^{\\circ})\\sqrt{C}$', 'S m² mol⁻¹'],
          ['Degree of dissociation', '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$', 'no unit'],
          ['Ostwald’s dilution law', '$K_a = \\frac{\\alpha^2 C}{1-\\alpha}$', 'usually written without a unit'],
          ['Solubility', '$C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$', 'mol L⁻¹'],
          ['Cell emf', '$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$', 'V'],
          ['Free energy', '$\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$', 'J mol⁻¹'],
          ['E° and K (298 K)', '$E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K$', 'V'],
          ['Nernst (298 K)', '$E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$', 'V'],
          ['Hydrogen electrode', '$E = -0.0591\\,\\text{pH}$', 'V'],
          ['Faraday’s first law', '$m = ZIt = \\frac{MIt}{nF}$', 'g'],
          ['Faraday’s second law', '$\\frac{m_1}{m_2} = \\frac{E_1}{E_2}$', 'no unit']
        ]
      },
      {
        h: 'Standard reduction potentials at 298 K (electrochemical series)', head: ['Electrode reaction (reduction)', 'E° (V)'],
        rows: [
          ['Li⁺ + e⁻ → Li', '−3.04'],
          ['K⁺ + e⁻ → K', '−2.93'],
          ['Ca²⁺ + 2e⁻ → Ca', '−2.87'],
          ['Na⁺ + e⁻ → Na', '−2.71'],
          ['Mg²⁺ + 2e⁻ → Mg', '−2.37'],
          ['Al³⁺ + 3e⁻ → Al', '−1.66'],
          ['Zn²⁺ + 2e⁻ → Zn', '−0.76'],
          ['Cr³⁺ + 3e⁻ → Cr', '−0.74'],
          ['Fe²⁺ + 2e⁻ → Fe', '−0.44'],
          ['Ni²⁺ + 2e⁻ → Ni', '−0.25'],
          ['Sn²⁺ + 2e⁻ → Sn', '−0.14'],
          ['Pb²⁺ + 2e⁻ → Pb', '−0.13'],
          ['2H⁺ + 2e⁻ → H₂', '0.00'],
          ['Cu²⁺ + 2e⁻ → Cu', '+0.34'],
          ['I₂ + 2e⁻ → 2I⁻', '+0.54'],
          ['Fe³⁺ + e⁻ → Fe²⁺', '+0.77'],
          ['Ag⁺ + e⁻ → Ag', '+0.80'],
          ['Br₂ + 2e⁻ → 2Br⁻', '+1.09'],
          ['O₂ + 4H⁺ + 4e⁻ → 2H₂O', '+1.23'],
          ['Cl₂ + 2e⁻ → 2Cl⁻', '+1.36'],
          ['F₂ + 2e⁻ → 2F⁻', '+2.87']
        ],
        note: 'Going down the table the oxidising power of the left-hand species increases; going up, the reducing power of the right-hand species increases. A metal displaces any metal below it from a solution of its salt.'
      },
      {
        h: 'Limiting ionic molar conductivities at 298 K', head: ['Ion', 'λ° (× 10⁻⁴ S m² mol⁻¹)'],
        rows: [['H⁺', '349.6'], ['OH⁻', '199.1'], ['K⁺', '73.5'], ['NH₄⁺', '73.5'], ['Na⁺', '50.1'], ['Ag⁺', '61.9'], ['Ca²⁺', '119.0'], ['Mg²⁺', '106.0'], ['Ba²⁺', '127.2'], ['Cl⁻', '76.3'], ['Br⁻', '78.1'], ['NO₃⁻', '71.4'], ['CH₃COO⁻', '40.9'], ['HCOO⁻', '54.6'], ['SO₄²⁻', '160.0']],
        note: 'H⁺ and OH⁻ are unusually fast because they move by passing protons along hydrogen-bonded water molecules. 1 S cm² mol⁻¹ = 10⁻⁴ S m² mol⁻¹.'
      },
      {
        h: 'Batteries at a glance', head: ['Battery', 'Anode', 'Cathode', 'Electrolyte', 'emf, use'],
        rows: [
          ['Leclanche (primary)', 'zinc container', 'graphite rod in MnO₂', 'NH₄Cl + ZnCl₂ paste', 'about 1.5 V; torches, clocks'],
          ['Mercury button (primary)', 'Zn amalgam', 'HgO + graphite', 'KOH + ZnO paste', 'about 1.35 V, constant; pacemakers, watches'],
          ['Lead storage (secondary)', 'spongy Pb', 'PbO₂ on Pb grid', '38% H₂SO₄', 'about 2 V per cell; cars, inverters'],
          ['Lithium-ion (secondary)', 'porous graphite (Li)', 'CoO₂', 'Li salt in organic solvent', 'about 3.7 V; phones, laptops'],
          ['H₂–O₂ fuel cell', 'porous graphite (Ni, NiO), H₂ fed', 'porous graphite (Ni, NiO), O₂ fed', 'KOH(aq), 200 °C, 20–40 atm', 'spacecraft; product water']
        ]
      },
      {
        h: 'Galvanic cell and electrolytic cell', head: ['Galvanic (voltaic) cell', 'Electrolytic cell'],
        rows: [
          ['Chemical energy → electrical energy', 'Electrical energy → chemical energy'],
          ['Spontaneous reaction, ΔG negative, E positive', 'Non-spontaneous reaction driven by an external source'],
          ['Anode negative, cathode positive', 'Anode positive, cathode negative'],
          ['Two half-cells joined by a salt bridge', 'Usually both electrodes in one vessel; no salt bridge'],
          ['Example: Daniell cell, dry cell', 'Example: electrolysis of molten NaCl, electroplating']
        ],
        note: 'In both, oxidation happens at the anode and reduction at the cathode.'
      },
      {
        h: 'Constants and conversions', head: ['Quantity', 'Value'],
        rows: [
          ['Faraday constant F', '96500 C mol⁻¹ (charge of one mole of electrons)'],
          ['Gas constant R', '8.314 J K⁻¹ mol⁻¹'],
          ['2.303RT/F at 298 K', '0.0591 V'],
          ['Concentration', '1 mol L⁻¹ = 1 mol dm⁻³ = 1000 mol m⁻³'],
          ['Molar conductivity', '1 S cm² mol⁻¹ = 10⁻⁴ S m² mol⁻¹'],
          ['Conductivity', '1 S cm⁻¹ = 100 S m⁻¹'],
          ['Molar volume of a gas at STP (used here)', '22.4 L mol⁻¹']
        ]
      }
    ],
    labs: [
      {
        id: 'condlab', icon: '🧪', title: 'Conductivity and Kohlrausch calculator', desc: 'Fresh numbers every time: cell constant and κ, molar conductivity, Λ°ₘ from ionic values, Λ°ₘ of a weak electrolyte, α and Kₐ, and the solubility of a sparingly soluble salt.', type: 'calc',
        gens: [
          { name: 'Cell constant, then κ', gen: function (R) {
            var std = R.pick([[0.1, 1.29], [0.01, 0.141], [0.02, 0.277]]), G = R.pick([60, 80, 100, 120, 150, 200, 250]), R1 = Math.round(G / std[1]), cc = std[1] * R1, R2 = R.pick([150, 300, 520, 800, 1200, 2500, 4000]), k = cc / R2;
            return { q: 'A conductivity cell filled with <b>' + std[0] + ' M KCl</b> (κ = ' + std[1] + ' S m⁻¹) has a resistance of <b>' + R1 + ' Ω</b>. Filled with a sample solution, the same cell has a resistance of <b>' + R2 + ' Ω</b>. Find the conductivity of the sample.', ans: k, unit: 'S m⁻¹', dp: 4,
              steps: 'Cell constant = κ(KCl) × R(KCl) = ' + std[1] + ' × ' + R1 + ' = ' + fm(cc, 2) + ' m⁻¹.<br>$\\kappa = \\frac{\\text{cell constant}}{R}$ = ' + fm(cc, 2) + ' / ' + R2 + ' = <b>' + fm(k, 4) + ' S m⁻¹</b>.' }; } },
          { name: 'Molar conductivity', gen: function (R) {
            var C = R.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1]), L0 = R.int(60, 145), kap = +(L0 * C * 0.1).toPrecision(3), L = kap * 10 / C, salt = R.pick(['NaCl', 'KCl', 'KNO₃', 'AgNO₃', 'NH₄Cl']);
            return { q: 'The conductivity of a <b>' + C + ' M</b> solution of ' + salt + ' is <b>' + sci(kap, 3) + ' S m⁻¹</b>. Find its molar conductivity, in units of 10⁻⁴ S m² mol⁻¹.', ans: L, unit: '× 10⁻⁴ S m² mol⁻¹', dp: 2,
              steps: '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ = ' + sci(kap, 3) + ' × 10⁻³ / ' + C + '<br>= ' + sci(L * 1e-4, 4) + ' S m² mol⁻¹ = <b>' + fm(L, 2) + ' × 10⁻⁴ S m² mol⁻¹</b> (' + fm(L, 2) + ' S cm² mol⁻¹).' }; } },
          { name: 'Λ°ₘ of a salt (Kohlrausch)', gen: function (R) {
            var LAM = { 'H⁺': 349.6, 'OH⁻': 199.1, 'K⁺': 73.5, 'NH₄⁺': 73.5, 'Na⁺': 50.1, 'Ag⁺': 61.9, 'Ca²⁺': 119.0, 'Mg²⁺': 106.0, 'Ba²⁺': 127.2, 'Cl⁻': 76.3, 'NO₃⁻': 71.4, 'CH₃COO⁻': 40.9, 'SO₄²⁻': 160.0 };
            var s = R.pick([['NaCl', 'Na⁺', 1, 'Cl⁻', 1], ['KNO₃', 'K⁺', 1, 'NO₃⁻', 1], ['AgNO₃', 'Ag⁺', 1, 'NO₃⁻', 1], ['CaCl₂', 'Ca²⁺', 1, 'Cl⁻', 2], ['MgCl₂', 'Mg²⁺', 1, 'Cl⁻', 2], ['BaCl₂', 'Ba²⁺', 1, 'Cl⁻', 2], ['Na₂SO₄', 'Na⁺', 2, 'SO₄²⁻', 1], ['K₂SO₄', 'K⁺', 2, 'SO₄²⁻', 1], ['MgSO₄', 'Mg²⁺', 1, 'SO₄²⁻', 1], ['BaSO₄', 'Ba²⁺', 1, 'SO₄²⁻', 1], ['CH₃COONa', 'Na⁺', 1, 'CH₃COO⁻', 1], ['Ba(OH)₂', 'Ba²⁺', 1, 'OH⁻', 2], ['NH₄Cl', 'NH₄⁺', 1, 'Cl⁻', 1]]);
            var a = LAM[s[1]], b = LAM[s[3]], L = s[2] * a + s[4] * b;
            return { q: 'Using λ°(' + s[1] + ') = ' + fm(a, 1) + ' and λ°(' + s[3] + ') = ' + fm(b, 1) + ' (× 10⁻⁴ S m² mol⁻¹), find Λ°ₘ of <b>' + s[0] + '</b> in units of 10⁻⁴ S m² mol⁻¹.', ans: L, unit: '× 10⁻⁴ S m² mol⁻¹', dp: 1, tol: 0.005,
              steps: 'Kohlrausch’s law: Λ°ₘ(' + s[0] + ') = ' + (s[2] > 1 ? s[2] + ' ' : '') + 'λ°(' + s[1] + ') + ' + (s[4] > 1 ? s[4] + ' ' : '') + 'λ°(' + s[3] + ')<br>= ' + (s[2] > 1 ? s[2] + ' × ' : '') + fm(a, 1) + ' + ' + (s[4] > 1 ? s[4] + ' × ' : '') + fm(b, 1) + ' = <b>' + fm(L, 1) + ' × 10⁻⁴ S m² mol⁻¹</b>.' }; } },
          { name: 'Λ°ₘ of a weak electrolyte', gen: function (R) {
            var c = R.pick([['CH₃COOH', 'CH₃COONa', 91.0, 'HCl', 425.9, 'NaCl', 126.4], ['CH₃COOH', 'CH₃COOK', 114.4, 'HCl', 425.9, 'KCl', 149.8], ['NH₄OH', 'NH₄Cl', 149.8, 'NaOH', 249.2, 'NaCl', 126.4], ['HCOOH', 'HCOONa', 104.7, 'HCl', 425.9, 'NaCl', 126.4]]), L = c[2] + c[4] - c[6];
            return { q: 'Λ°ₘ of ' + c[1] + ', ' + c[3] + ' and ' + c[5] + ' are ' + fm(c[2], 1) + ', ' + fm(c[4], 1) + ' and ' + fm(c[6], 1) + ' (× 10⁻⁴ S m² mol⁻¹). Find Λ°ₘ of the weak electrolyte <b>' + c[0] + '</b>.', ans: L, unit: '× 10⁻⁴ S m² mol⁻¹', dp: 1, tol: 0.005,
              steps: 'Λ°ₘ(' + c[0] + ') = Λ°ₘ(' + c[1] + ') + Λ°ₘ(' + c[3] + ') − Λ°ₘ(' + c[5] + ')<br>= ' + fm(c[2], 1) + ' + ' + fm(c[4], 1) + ' − ' + fm(c[6], 1) + ' = <b>' + fm(L, 1) + ' × 10⁻⁴ S m² mol⁻¹</b>.<br>The ions of the third electrolyte cancel the unwanted ions of the first two.' }; } },
          { name: 'α and Kₐ of a weak acid', gen: function (R) {
            var acid = R.pick([['CH₃COOH', 390.5, 1.8e-5], ['HCOOH', 404.2, 1.8e-4]]), C = R.pick([0.001, 0.005, 0.01, 0.02, 0.05, 0.1]), Ka0 = acid[2];
            var a0 = (-Ka0 + Math.sqrt(Ka0 * Ka0 + 4 * Ka0 * C)) / (2 * C), kap = +(a0 * acid[1] * C * 0.1).toPrecision(3), L = kap * 10 / C, al = L / acid[1], Ka = al * al * C / (1 - al), k = R.int(0, 1);
            var head = 'The conductivity of <b>' + C + ' M ' + acid[0] + '</b> is <b>' + sci(kap, 3) + ' S m⁻¹</b>, and Λ°ₘ(' + acid[0] + ') = ' + fm(acid[1], 1) + ' × 10⁻⁴ S m² mol⁻¹. ';
            var st = '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ = ' + sci(kap, 3) + ' × 10⁻³ / ' + C + ' = ' + fm(L, 3) + ' × 10⁻⁴ S m² mol⁻¹.<br>$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$ = ' + fm(L, 3) + ' / ' + fm(acid[1], 1) + ' = ' + fm(al, 4) + '.';
            if (k === 0) return { q: head + 'Find its degree of dissociation α.', ans: al, unit: '', dp: 4, steps: st.replace(fm(al, 4) + '.', '<b>' + fm(al, 4) + '</b> (' + fm(al * 100, 2) + '% dissociated).') };
            return { q: head + 'Find its dissociation constant Kₐ, as a number times 10⁻⁵.', ans: Ka / 1e-5, unit: '× 10⁻⁵', dp: 3, show: sci(Ka, 3),
              steps: st + '<br>$K_a = \\frac{\\alpha^2 C}{1-\\alpha}$ = ' + fm(al, 4) + '² × ' + C + ' / (1 − ' + fm(al, 4) + ') = <b>' + sci(Ka, 3) + '</b> = ' + fm(Ka / 1e-5, 3) + ' × 10⁻⁵.' }; } },
          { name: 'Solubility from conductivity', gen: function (R) {
            var salt = R.pick([['AgCl', 61.9, 76.3, 'Ag⁺', 'Cl⁻'], ['BaSO₄', 127.2, 160.0, 'Ba²⁺', 'SO₄²⁻']]), L0 = salt[1] + salt[2], s0 = R.real(1.0, 1.4, 2) * 1e-5;
            var ks = +(s0 * 1e3 * L0 * 1e-4).toPrecision(3), kw = R.pick([1.2, 1.5, 1.6, 2.0]) * 1e-4, ksol = +(ks + kw).toPrecision(3), kk = ksol - kw, s = kk * 1e-3 / (L0 * 1e-4), ksp = s * s;
            return { q: 'A saturated solution of <b>' + salt[0] + '</b> at 298 K has conductivity <b>' + sci(ksol, 2) + ' S m⁻¹</b>; the water used has conductivity <b>' + sci(kw, 2) + ' S m⁻¹</b>. λ°(' + salt[3] + ') = ' + fm(salt[1], 1) + ' and λ°(' + salt[4] + ') = ' + fm(salt[2], 1) + ' (× 10⁻⁴ S m² mol⁻¹). Find the solubility of ' + salt[0] + ' as a number times 10⁻⁵ mol L⁻¹.', ans: s / 1e-5, unit: '× 10⁻⁵ mol L⁻¹', dp: 3, show: sci(s, 3) + ' mol L⁻¹',
              steps: 'κ(' + salt[0] + ') = ' + sci(ksol, 2) + ' − ' + sci(kw, 2) + ' = ' + sci(kk, 2) + ' S m⁻¹.<br>Λ°ₘ(' + salt[0] + ') = ' + fm(salt[1], 1) + ' + ' + fm(salt[2], 1) + ' = ' + fm(L0, 1) + ' × 10⁻⁴ S m² mol⁻¹.<br>$C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$ = ' + sci(kk, 2) + ' × 10⁻³ / ' + sci(L0 * 1e-4, 4) + ' = <b>' + sci(s, 3) + ' mol L⁻¹</b>.<br>$K_{sp} = C^2$ = ' + sci(ksp, 3) + '.' }; } }
        ]
      },
      {
        id: 'nernstlab', icon: '📐', title: 'Nernst equation calculator', desc: 'New numbers each time: the Daniell cell at any concentrations, a single electrode potential, the hydrogen electrode and pH, and a general cell built from the electrochemical series.', type: 'calc',
        gens: [
          { name: 'Daniell cell', gen: function (R) {
            var cs = [0.001, 0.01, 0.05, 0.1, 0.2, 0.5, 1], c1 = R.pick(cs), c2 = R.pick(cs), Q = c1 / c2, E = 1.10 - K59 / 2 * lg(Q);
            return { q: 'Find the emf at 298 K of the cell <b>Zn | Zn²⁺ (' + c1 + ' M) || Cu²⁺ (' + c2 + ' M) | Cu</b>. E°cell = 1.10 V.', ans: E, unit: 'V', dp: 4, tol: 0.003,
              steps: 'Zn + Cu²⁺ → Zn²⁺ + Cu, n = 2. Q = [Zn²⁺]/[Cu²⁺] = ' + c1 + ' / ' + c2 + ' = ' + fm(Q, 4) + '; log Q = ' + fm(lg(Q), 4) + '.<br>$E = E^{\\circ} - \\frac{0.0591}{2}\\log Q$ = 1.10 − 0.02955 × (' + fm(lg(Q), 4) + ') = <b>' + fm(E, 4) + ' V</b>.' }; } },
          { name: 'Single electrode potential', gen: function (R) {
            var m = R.pick(MET), c = R.pick([0.001, 0.005, 0.01, 0.05, 0.1, 0.5]), E = m.E + K59 / m.n * lg(c);
            return { q: 'Find the reduction potential at 298 K of the electrode <b>' + m.ion + ' (' + c + ' M) | ' + m.m + '</b>. E°(' + m.ion + '|' + m.m + ') = ' + sgn(m.E, 2) + ' V.', ans: E, unit: 'V', dp: 4, tol: 0.01,
              steps: m.ion + ' + ' + (m.n > 1 ? m.n : '') + 'e⁻ → ' + m.m + ', n = ' + m.n + '.<br>$E = E^{\\circ} + \\frac{0.0591}{n}\\log C$ = ' + fm(m.E, 2) + ' + (0.0591/' + m.n + ') × log ' + c + ' = ' + fm(m.E, 2) + ' + (' + fm(K59 / m.n * lg(c), 4) + ') = <b>' + fm(E, 4) + ' V</b>.' }; } },
          { name: 'Hydrogen electrode and pH', gen: function (R) {
            var k = R.int(0, 1);
            if (k === 0) { var pH = R.int(1, 13), E = -K59 * pH;
              return { q: 'A hydrogen electrode (H₂ at 1 atm) dips into a solution of <b>pH ' + pH + '</b> at 298 K. Find its reduction potential.', ans: E, unit: 'V', dp: 4, tol: 0.01, steps: '2H⁺ + 2e⁻ → H₂: E = −(0.0591/2) log(1/[H⁺]²) = −0.0591 pH<br>= −0.0591 × ' + pH + ' = <b>' + fm(E, 4) + ' V</b>.' }; }
            var p = R.real(1.5, 12.5, 1), Ed = +(-K59 * p).toFixed(4), pp = -Ed / K59;
            return { q: 'The reduction potential of a hydrogen electrode (H₂ at 1 atm) in a solution at 298 K is <b>' + fm(Ed, 4) + ' V</b>. Find the pH of the solution.', ans: pp, unit: '', dp: 2, tol: 0.01, steps: '$E = -0.0591\\,\\text{pH}$, so pH = −E / 0.0591 = ' + fm(-Ed, 4) + ' / 0.0591 = <b>' + fm(pp, 2) + '</b>.' }; } },
          { name: 'General cell', gen: function (R) {
            var a, c, tries = 0;
            do { a = R.pick(MET); c = R.pick(MET); tries++; } while ((a === c || Math.abs(a.E - c.E) < 0.1) && tries < 50);
            if (a.E > c.E) { var t = a; a = c; c = t; }
            var cs = [0.001, 0.01, 0.05, 0.1, 0.5, 1], ca = R.pick(cs), cc = R.pick(cs), n = a.n === c.n ? a.n : a.n * c.n, xa = n / a.n, xc = n / c.n;
            var Q = Math.pow(ca, xa) / Math.pow(cc, xc), E0 = c.E - a.E, E = E0 - K59 / n * lg(Q);
            var co = function (x, s) { return (x > 1 ? x : '') + s; };
            return { q: 'Find the emf at 298 K of the cell <b>' + a.m + ' | ' + a.ion + ' (' + ca + ' M) || ' + c.ion + ' (' + cc + ' M) | ' + c.m + '</b>. E°(' + a.ion + '|' + a.m + ') = ' + sgn(a.E, 2) + ' V, E°(' + c.ion + '|' + c.m + ') = ' + sgn(c.E, 2) + ' V.', ans: E, unit: 'V', dp: 4, tol: 0.003, show: fm(E, 4) + ' V',
              steps: 'Anode: ' + co(xa, a.m) + ' → ' + co(xa, a.ion) + ' + ' + n + 'e⁻. Cathode: ' + co(xc, c.ion) + ' + ' + n + 'e⁻ → ' + co(xc, c.m) + '.<br>Cell reaction: ' + co(xa, a.m) + ' + ' + co(xc, c.ion) + ' → ' + co(xa, a.ion) + ' + ' + co(xc, c.m) + ', n = ' + n + '.<br>E°cell = ' + fm(c.E, 2) + ' − (' + fm(a.E, 2) + ') = ' + fm(E0, 2) + ' V.<br>Q = [' + a.ion + ']' + (xa > 1 ? sup(xa) : '') + ' / [' + c.ion + ']' + (xc > 1 ? sup(xc) : '') + ' = ' + sci(Q, 3) + '; log Q = ' + fm(lg(Q), 4) + '.<br>$E = E^{\\circ} - \\frac{0.0591}{n}\\log Q$ = ' + fm(E0, 2) + ' − (0.0591/' + n + ') × (' + fm(lg(Q), 4) + ') = <b>' + fm(E, 4) + ' V</b>.' }; } }
        ]
      },
      {
        id: 'faradaylab', icon: '⚖️', title: 'Faraday’s laws calculator', desc: 'New numbers each time: mass deposited, time or current needed, the second law, volume of gas liberated, and the number of faradays for a change.', type: 'calc',
        gens: [
          { name: 'Mass deposited', gen: function (R) {
            var m = R.pick(FM), I = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), tm = R.pick([10, 15, 20, 30, 40, 45, 60, 90]), Q = I * tm * 60, ms = m.M * Q / (m.n * F);
            return { q: 'A current of <b>' + I + ' A</b> is passed for <b>' + tm + ' minutes</b> through ' + m.src + '. Find the mass of ' + m.el + ' deposited at the cathode (' + m.el + ' = ' + m.M + ').', ans: ms, unit: 'g', dp: 4,
              steps: 'Q = It = ' + I + ' × ' + tm + ' × 60 = ' + Q + ' C.<br>' + m.half + ', n = ' + m.n + '.<br>$m = \\frac{MIt}{nF}$ = ' + m.M + ' × ' + Q + ' / (' + m.n + ' × 96500) = <b>' + fm(ms, 4) + ' g</b>.' }; } },
          { name: 'Time needed', gen: function (R) {
            var m = R.pick(FM), ms = R.pick([0.5, 1, 1.5, 2, 2.5, 3]), I = R.pick([1, 2, 2.5, 3, 4, 5, 10]), t = ms * m.n * F / (m.M * I);
            return { q: 'How long (in minutes) must a current of <b>' + I + ' A</b> be passed through ' + m.src + ' to deposit <b>' + ms + ' g</b> of ' + m.el + '? (' + m.el + ' = ' + m.M + ')', ans: t / 60, unit: 'min', dp: 2,
              steps: '$t = \\frac{m\\,nF}{MI}$ = ' + ms + ' × ' + m.n + ' × 96500 / (' + m.M + ' × ' + I + ') = ' + fm(t, 1) + ' s = <b>' + fm(t / 60, 2) + ' min</b>.' }; } },
          { name: 'Current needed', gen: function (R) {
            var m = R.pick(FM), ms = R.pick([0.25, 0.5, 1, 1.5, 2]), tm = R.pick([15, 20, 30, 45, 60, 120]), I = ms * m.n * F / (m.M * tm * 60);
            return { q: 'What steady current is needed to deposit <b>' + ms + ' g</b> of ' + m.el + ' from ' + m.src + ' in <b>' + tm + ' minutes</b>? (' + m.el + ' = ' + m.M + ')', ans: I, unit: 'A', dp: 4,
              steps: 'Charge needed: Q = $\\frac{m\\,nF}{M}$ = ' + ms + ' × ' + m.n + ' × 96500 / ' + m.M + ' = ' + fm(ms * m.n * F / m.M, 1) + ' C.<br>I = Q/t = ' + fm(ms * m.n * F / m.M, 1) + ' / (' + tm + ' × 60) = <b>' + fm(I, 4) + ' A</b>.' }; } },
          { name: 'Second law', gen: function (R) {
            var a, b, tries = 0; do { a = R.pick(FM); b = R.pick(FM); tries++; } while (a === b && tries < 50);
            var m1 = R.pick([0.5, 1.08, 1.5, 2, 2.16, 3]), e1 = a.M / a.n, e2 = b.M / b.n, m2 = m1 * e2 / e1;
            return { q: 'The same quantity of electricity is passed through ' + a.src + ' and ' + b.src + ' connected in series. If <b>' + m1 + ' g</b> of ' + a.el + ' is deposited, what mass of ' + b.el + ' is deposited? (' + a.el + ' = ' + a.M + ', ' + b.el + ' = ' + b.M + ')', ans: m2, unit: 'g', dp: 4,
              steps: 'Equivalent masses: ' + a.el + ' = ' + a.M + '/' + a.n + ' = ' + fm(e1, 3) + '; ' + b.el + ' = ' + b.M + '/' + b.n + ' = ' + fm(e2, 3) + '.<br>$\\frac{m_2}{m_1} = \\frac{E_2}{E_1}$, so m = ' + m1 + ' × ' + fm(e2, 3) + ' / ' + fm(e1, 3) + ' = <b>' + fm(m2, 4) + ' g</b>.' }; } },
          { name: 'Volume of gas at STP', gen: function (R) {
            var g = R.pick([['hydrogen', 'H₂', 'the cathode, from dilute H₂SO₄', 2, '2H⁺ + 2e⁻ → H₂'], ['oxygen', 'O₂', 'the anode, from dilute H₂SO₄', 4, '2H₂O → O₂ + 4H⁺ + 4e⁻'], ['chlorine', 'Cl₂', 'the anode, from molten NaCl', 2, '2Cl⁻ → Cl₂ + 2e⁻']]), I = R.pick([0.5, 1, 2, 2.5, 3, 5]), tm = R.pick([10, 20, 30, 60, 90]), Q = I * tm * 60, mol = Q / (g[3] * F), V = mol * 22400;
            return { q: 'A current of <b>' + I + ' A</b> is passed for <b>' + tm + ' minutes</b>. What volume of ' + g[0] + ' (in mL at STP) is liberated at ' + g[2] + '? (molar volume 22.4 L)', ans: V, unit: 'mL', dp: 1,
              steps: 'Q = ' + I + ' × ' + tm + ' × 60 = ' + Q + ' C.<br>' + g[4] + ': ' + g[3] + ' F give 1 mol of ' + g[1] + '.<br>Moles of ' + g[1] + ' = ' + Q + ' / (' + g[3] + ' × 96500) = ' + sci(mol, 4) + ' mol.<br>V = ' + sci(mol, 4) + ' × 22400 mL = <b>' + fm(V, 1) + ' mL</b>.' }; } },
          { name: 'Number of faradays', gen: function (R) {
            var c = R.pick([['Al³⁺ to Al', 3, 'Al³⁺ + 3e⁻ → Al'], ['Cu²⁺ to Cu', 2, 'Cu²⁺ + 2e⁻ → Cu'], ['MnO₄⁻ to Mn²⁺', 5, 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O'], ['Cr₂O₇²⁻ to Cr³⁺', 6, 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O'], ['MnO₄⁻ to MnO₂', 3, 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻'], ['Fe³⁺ to Fe²⁺', 1, 'Fe³⁺ + e⁻ → Fe²⁺'], ['H₂O to O₂ (per mole of O₂)', 4, '2H₂O → O₂ + 4H⁺ + 4e⁻']]), n = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]), Fn = n * c[1];
            return { q: 'How many faradays are needed to convert <b>' + n + ' mol</b> of ' + c[0] + '?', ans: Fn, unit: 'F', dp: 2,
              steps: c[2] + ': ' + c[1] + ' F per mole.<br>' + n + ' × ' + c[1] + ' = <b>' + fm(Fn, 2) + ' F</b> = ' + fm(Fn * F, 0) + ' C.' }; } }
        ]
      },
      {
        id: 'gklab', icon: '♨️', title: 'ΔG°, K and E° calculator', desc: 'New numbers each time: ΔG° from E°, log K from E°, E° from K, ΔG° from K and E° from ΔG°, all at 298 K.', type: 'calc',
        gens: [
          { name: 'ΔG° from E°', gen: function (R) {
            var r = R.pick(GRX), G = -r[2] * F * r[1] / 1000;
            return { q: 'For the cell reaction <b>' + r[0] + '</b>, E°cell = ' + fm(r[1], 2) + ' V. Find ΔG° in kJ mol⁻¹.', ans: G, unit: 'kJ mol⁻¹', dp: 2, tol: 0.005,
              steps: 'n = ' + r[2] + ' (electrons transferred).<br>$\\Delta G^{\\circ} = -nFE^{\\circ}$ = −' + r[2] + ' × 96500 × ' + fm(r[1], 2) + ' = ' + fm(G * 1000, 0) + ' J mol⁻¹ = <b>' + fm(G, 2) + ' kJ mol⁻¹</b>.' }; } },
          { name: 'log K from E°', gen: function (R) {
            var r = R.pick(GRX), L = r[2] * r[1] / K59;
            return { q: 'For the reaction <b>' + r[0] + '</b>, E°cell = ' + fm(r[1], 2) + ' V at 298 K. Find log K (the equilibrium constant’s logarithm, base 10).', ans: L, unit: '', dp: 2, tol: 0.005,
              steps: '$\\log K = \\frac{nE^{\\circ}}{0.0591}$ = ' + r[2] + ' × ' + fm(r[1], 2) + ' / 0.0591 = <b>' + fm(L, 2) + '</b>.<br>K = 10^' + fm(L, 2) + ' = ' + sci(Math.pow(10, L), 2) + '.' }; } },
          { name: 'E° from K', gen: function (R) {
            var n = R.pick([1, 2, 3]), p = R.int(2, 30), mm = R.pick([1, 2, 3, 5, 8]), lk = lg(mm) + p, E = K59 / n * lk;
            return { q: 'The equilibrium constant of a cell reaction with n = <b>' + n + '</b> is <b>' + mm + ' × 10' + sup(p) + '</b> at 298 K. Find E°cell.', ans: E, unit: 'V', dp: 4, tol: 0.005,
              steps: 'log K = log ' + mm + ' + ' + p + ' = ' + fm(lk, 4) + '.<br>$E^{\\circ} = \\frac{0.0591}{n}\\log K$ = 0.0591 / ' + n + ' × ' + fm(lk, 4) + ' = <b>' + fm(E, 4) + ' V</b>.' }; } },
          { name: 'ΔG° from K', gen: function (R) {
            var p = R.int(2, 25), mm = R.pick([1, 2, 4, 5]), lk = lg(mm) + p, G = -2.303 * 8.314 * 298 * lk / 1000;
            return { q: 'The equilibrium constant of a reaction at 298 K is <b>' + mm + ' × 10' + sup(p) + '</b>. Find ΔG° in kJ mol⁻¹. (R = 8.314 J K⁻¹ mol⁻¹)', ans: G, unit: 'kJ mol⁻¹', dp: 2, tol: 0.005,
              steps: '$\\Delta G^{\\circ} = -2.303RT\\log K$ = −2.303 × 8.314 × 298 × ' + fm(lk, 4) + ' = ' + fm(G * 1000, 0) + ' J mol⁻¹ = <b>' + fm(G, 2) + ' kJ mol⁻¹</b>.' }; } },
          { name: 'E° from ΔG°', gen: function (R) {
            var n = R.pick([1, 2, 3, 4, 6]), G = -R.int(20, 450), E = -G * 1000 / (n * F);
            return { q: 'A cell reaction in which <b>' + n + '</b> electrons are transferred has ΔG° = <b>' + fm(G, 0) + ' kJ mol⁻¹</b>. Find E°cell.', ans: E, unit: 'V', dp: 4, tol: 0.005,
              steps: '$E^{\\circ} = -\\frac{\\Delta G^{\\circ}}{nF}$ = −(' + fm(G, 0) + ' × 1000) / (' + n + ' × 96500) = <b>' + fm(E, 4) + ' V</b>.' }; } }
        ]
      },
      {
        id: 'cellsort', icon: '🔀', title: 'Galvanic, electrolytic or both?', desc: 'Sort each statement to the kind of cell it describes. Some are true of both.', type: 'sort',
        cats: ['Galvanic cell', 'Electrolytic cell', 'Both'],
        items: [
          ['Converts chemical energy into electrical energy', 0, 'A galvanic cell harnesses a spontaneous redox reaction to drive a current.'],
          ['Converts electrical energy into chemical energy', 1, 'An electrolytic cell uses an external source to drive a non-spontaneous reaction.'],
          ['The anode is the negative electrode', 0, 'In a galvanic cell electrons are released at the anode, so it is negative.'],
          ['The anode is the positive electrode', 1, 'In an electrolytic cell the anode is joined to the positive terminal of the source.'],
          ['Oxidation takes place at the anode', 2, 'By definition the anode is where oxidation happens, in every kind of cell.'],
          ['Reduction takes place at the cathode', 2, 'By definition the cathode is where reduction happens, in every kind of cell.'],
          ['The cell reaction is spontaneous and ΔG is negative', 0, 'A working galvanic cell has a positive emf, so ΔG = −nFE is negative.'],
          ['Needs an external dc source to work', 1, 'The source supplies the energy for the non-spontaneous change.'],
          ['Two half-cells joined by a salt bridge', 0, 'The Daniell cell needs a salt bridge to complete the circuit and keep the solutions neutral.'],
          ['Used to obtain sodium from molten NaCl', 1, 'Na⁺ + e⁻ → Na is non-spontaneous (E° = −2.71 V) and needs electrolysis.'],
          ['Used for electroplating and refining metals', 1, 'Metal is deposited at the cathode by passing current from a source.'],
          ['Example: Zn | Zn²⁺ || Cu²⁺ | Cu', 0, 'The Daniell cell, emf 1.10 V.'],
          ['The amount of substance changed obeys Faraday’s laws', 2, 'The mass changed at an electrode depends on the charge passed, whichever way the cell works.'],
          ['Electrons flow through the external circuit from the anode side to the cathode side', 2, 'In both, electrons leave the anode through the outer circuit and arrive at the cathode (through the source, in an electrolytic cell).']
        ]
      },
      {
        id: 'battsort', icon: '🔋', title: 'Primary, secondary or fuel cell?', desc: 'Sort each battery, electrode or use to the kind of cell it belongs to.', type: 'sort',
        cats: ['Primary cell', 'Secondary cell', 'Fuel cell'],
        items: [
          ['Leclanche dry cell', 0, 'Its reaction cannot be reversed by passing current, so it is not rechargeable.'],
          ['Mercury button cell', 0, 'Zn + HgO → ZnO + Hg; used once and thrown away.'],
          ['Lead storage battery', 1, 'PbSO₄ formed on both plates is turned back into Pb and PbO₂ on charging.'],
          ['Lithium-ion battery', 1, 'Li⁺ ions shuttle back to the graphite anode when it is charged.'],
          ['H₂ and O₂ with an aqueous KOH electrolyte', 2, 'The hydrogen-oxygen fuel cell.'],
          ['Reactants are supplied continuously from outside', 2, 'A fuel cell works as long as fuel and oxidant are fed in.'],
          ['Recharged by passing current in the reverse direction', 1, 'That is what makes a battery secondary.'],
          ['The zinc container is the anode', 0, 'The Leclanche cell: the zinc can dissolves as it works.'],
          ['Used in pacemakers and electronic watches', 0, 'The mercury button cell, with its steady 1.35 V.'],
          ['Used in cars, trains and inverters', 1, 'The 12 V lead storage battery.'],
          ['Porous graphite electrodes containing Ni and NiO', 2, 'The inert electrodes of the H₂–O₂ fuel cell.'],
          ['LiCoO₂ forms at the cathode during discharge', 1, 'Li + CoO₂ → LiCoO₂ in the lithium-ion cell.'],
          ['Its only product is water; used in spacecraft', 2, '2H₂ + O₂ → 2H₂O, pollution-free.']
        ]
      },
      {
        id: 'nernstorder', icon: '🧩', title: 'Deriving the Nernst equation, in order', desc: 'Put the steps of the derivation in the order you would write them in a 3- or 5-mark answer.', type: 'order',
        items: [
          'For the cell reaction xA + yB → lC + mD, write ΔG = ΔG° + RT ln Q, with Q = [C]ˡ[D]ᵐ / [A]ˣ[B]ʸ.',
          'For a cell, ΔG = −nFE and ΔG° = −nFE°.',
          'Substitute: −nFE = −nFE° + RT ln Q.',
          'Divide every term by −nF: E = E° − (RT/nF) ln Q.',
          'Change to base-10 logarithms: E = E° − (2.303RT/nF) log Q.',
          'Put R = 8.314 J K⁻¹ mol⁻¹, T = 298 K, F = 96500 C mol⁻¹: E = E° − (0.0591/n) log Q.'
        ],
        done: 'That is the Nernst equation, ready for any cell at 298 K.'
      },
      {
        id: 'eqbalance', icon: '⚗️', title: 'Balance the cell and battery reactions', desc: 'Balance the overall reactions of the cells, batteries, electrolysis and rusting in this unit.', type: 'balance',
        eqs: [
          { s: [['Pb', { Pb: 1 }], ['PbO₂', { Pb: 1, O: 2 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }]], p: [['PbSO₄', { Pb: 1, S: 1, O: 4 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 2, 2, 2], note: 'Lead storage battery, discharge' },
          { s: [['Zn', { Zn: 1 }], ['MnO₂', { Mn: 1, O: 2 }], ['NH₄Cl', { N: 1, H: 4, Cl: 1 }]], p: [['ZnCl₂', { Zn: 1, Cl: 2 }], ['Mn₂O₃', { Mn: 2, O: 3 }], ['NH₃', { N: 1, H: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 2, 1, 1, 2, 1], note: 'Leclanche cell, written with whole salts' },
          { s: [['Zn', { Zn: 1 }], ['HgO', { Hg: 1, O: 1 }]], p: [['ZnO', { Zn: 1, O: 1 }], ['Hg', { Hg: 1 }]], ans: [1, 1, 1, 1], note: 'Mercury button cell' },
          { s: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], p: [['H₂O', { H: 2, O: 1 }]], ans: [2, 1, 2], note: 'Hydrogen-oxygen fuel cell' },
          { s: [['Li', { Li: 1 }], ['CoO₂', { Co: 1, O: 2 }]], p: [['LiCoO₂', { Li: 1, Co: 1, O: 2 }]], ans: [1, 1, 1], note: 'Lithium-ion cell, discharge' },
          { s: [['NaCl', { Na: 1, Cl: 1 }]], p: [['Na', { Na: 1 }], ['Cl₂', { Cl: 2 }]], ans: [2, 2, 1], note: 'Electrolysis of molten NaCl' },
          { s: [['H₂O', { H: 2, O: 1 }]], p: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], ans: [2, 2, 1], note: 'Electrolysis of acidified water' },
          { s: [['Fe', { Fe: 1 }], ['O₂', { O: 2 }], ['H₂O', { H: 2, O: 1 }]], p: [['Fe(OH)₂', { Fe: 1, O: 2, H: 2 }]], ans: [2, 1, 2, 2], note: 'First stage of rusting' },
          { s: [['Fe(OH)₂', { Fe: 1, O: 2, H: 2 }], ['O₂', { O: 2 }], ['H₂O', { H: 2, O: 1 }]], p: [['Fe(OH)₃', { Fe: 1, O: 3, H: 3 }]], ans: [4, 1, 2, 4], note: 'Fe(II) hydroxide oxidised by air; Fe(OH)₃ loses water to give rust' }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'cond', q: 'The SI unit of conductivity (specific conductance) is', o: ['Ω m', 'S m⁻¹', 'S m² mol⁻¹', 'm⁻¹'], a: 1, why: '$\\kappa = \\frac{1}{\\rho}$ and ρ is in Ω m, so κ is in Ω⁻¹ m⁻¹ = S m⁻¹. Ω m is resistivity, S m² mol⁻¹ is molar conductivity and m⁻¹ is the cell constant.' },
      { t: 'MCQ', topic: 'cond', q: 'The cell constant of a conductivity cell is', o: ['A/l', 'l × A', 'l/A', 'R/κ'], a: 2, why: 'Cell constant = l/A (distance between the electrodes divided by their area), unit m⁻¹. It also equals κR, not R/κ.' },
      { t: 'MCQ', topic: 'molar', q: 'The conductivity of a 0.02 M solution of an electrolyte is 2.4 × 10⁻² S m⁻¹. Its molar conductivity is', o: ['1.2 × 10⁻³ S m² mol⁻¹', '1.2 S m² mol⁻¹', '1.2 × 10⁻⁶ S m² mol⁻¹', '4.8 × 10⁻⁴ S m² mol⁻¹'], a: 0, why: '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M} = \\frac{2.4\\times10^{-2}\\times10^{-3}}{0.02} = 1.2\\times10^{-3}\\,\\text{S m}^2\\,\\text{mol}^{-1}$.' },
      { t: 'MCQ', topic: 'measure', q: 'Alternating current is used to measure the resistance of an electrolyte solution because', o: ['it gives a larger current', 'it avoids electrolysis of the solution and polarisation of the electrodes', 'direct current cannot pass through a solution', 'it keeps the solution warm'], a: 1, why: 'Direct current would decompose the electrolyte and collect products on the electrodes, changing the resistance during the measurement. A rapidly alternating current prevents this.' },
      { t: 'MCQ', topic: 'dilution', q: 'When a solution of KCl is diluted,', o: ['κ increases and Λₘ decreases', 'both κ and Λₘ increase', 'κ decreases and Λₘ increases', 'both κ and Λₘ decrease'], a: 2, why: 'There are fewer ions per unit volume, so κ falls; but the ions from one mole move more freely, so Λₘ rises towards Λ°ₘ.' },
      { t: 'MCQ', topic: 'kohl', q: 'Λ°ₘ of acetic acid can be calculated as', o: ['Λ°ₘ(CH₃COONa) + Λ°ₘ(NaCl) − Λ°ₘ(HCl)', 'Λ°ₘ(HCl) + Λ°ₘ(NaCl) − Λ°ₘ(CH₃COONa)', 'Λ°ₘ(CH₃COONa) − Λ°ₘ(HCl) − Λ°ₘ(NaCl)', 'Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl)'], a: 3, why: 'λ°(CH₃COO⁻) + λ°(Na⁺) + λ°(H⁺) + λ°(Cl⁻) − λ°(Na⁺) − λ°(Cl⁻) = λ°(H⁺) + λ°(CH₃COO⁻) = Λ°ₘ(CH₃COOH).' },
      { t: 'MCQ', topic: 'kohl', q: 'λ°(Ca²⁺) = 119.0 and λ°(Cl⁻) = 76.3 (× 10⁻⁴ S m² mol⁻¹). Λ°ₘ of CaCl₂ in the same units is', o: ['195.3', '271.6', '314.3', '228.6'], a: 1, why: 'Λ°ₘ(CaCl₂) = λ°(Ca²⁺) + 2λ°(Cl⁻) = 119.0 + 2 × 76.3 = 271.6. The chloride ion is counted twice.' },
      { t: 'MCQ', topic: 'dilution', q: 'In the Debye–Hückel–Onsager equation, the constants A and B depend on', o: ['the nature of the electrolyte only', 'the concentration of the solution', 'the nature of the solvent and the temperature only', 'the area of the electrodes'], a: 2, why: 'A and B are fixed by the dielectric constant and viscosity of the solvent and by the temperature; they are the same for every strong uni-univalent electrolyte in that solvent.' },
      { t: 'MCQ', topic: 'galvanic', q: 'The salt bridge in a Daniell cell', o: ['keeps both solutions electrically neutral and completes the inner circuit', 'carries electrons from zinc to copper', 'supplies Cu²⁺ ions to the cathode', 'prevents the zinc from dissolving'], a: 0, why: 'Ions from the salt bridge move into the two half-cells (Cl⁻ to the zinc side, K⁺ to the copper side), keeping them neutral and completing the circuit. Electrons travel only through the external wire.' },
      { t: 'MCQ', topic: 'emf', q: 'E°(Zn²⁺|Zn) = −0.76 V and E°(Cu²⁺|Cu) = +0.34 V. The standard emf of the Daniell cell is', o: ['−1.10 V', '0.42 V', '1.10 V', '−0.42 V'], a: 2, why: '$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode} = 0.34 - (-0.76) = 1.10$ V.' },
      { t: 'MCQ', topic: 'series', q: 'Which of these metals liberates hydrogen gas from dilute hydrochloric acid?', o: ['Cu', 'Ag', 'Au', 'Zn'], a: 3, why: 'Zinc has a negative reduction potential (−0.76 V): it is above hydrogen in the series and reduces H⁺ to H₂. Cu, Ag and Au have positive E° and do not.' },
      { t: 'MCQ', topic: 'series', q: 'The strongest oxidising agent among the following is', o: ['F₂', 'Cl₂', 'Li⁺', 'Ag⁺'], a: 0, why: 'F₂ has the highest standard reduction potential (+2.87 V), so it gains electrons most readily. Li⁺ (−3.04 V) is the weakest oxidising agent.' },
      { t: 'MCQ', topic: 'thermo', q: 'For the Daniell cell (E° = 1.10 V, n = 2), ΔG° is about', o: ['−212.3 kJ mol⁻¹', '−106.2 kJ mol⁻¹', '+212.3 kJ mol⁻¹', '−21.2 kJ mol⁻¹'], a: 0, why: '$\\Delta G^{\\circ} = -nFE^{\\circ} = -2\\times96500\\times1.10 = -212300$ J mol⁻¹ = −212.3 kJ mol⁻¹.' },
      { t: 'MCQ', topic: 'nernst', q: 'The value of $\\frac{2.303RT}{F}$ at 298 K is', o: ['0.591 V', '8.314 V', '0.0296 V', '0.0591 V'], a: 3, why: '$\\frac{2.303\\times8.314\\times298}{96500} = 0.0591$ V. Dividing it by n = 2 gives 0.0296 V.' },
      { t: 'MCQ', topic: 'electrolysis', q: 'The number of faradays needed to deposit one mole of aluminium from Al³⁺ is', o: ['1', '2', '3', '6'], a: 2, why: 'Al³⁺ + 3e⁻ → Al: three moles of electrons, that is 3 F, per mole of Al.' },
      { t: 'MCQ', topic: 'electrolysis', q: 'The charge needed to deposit 1.08 g of silver from AgNO₃ solution is (Ag = 108)', o: ['96.5 C', '965 C', '9650 C', '1930 C'], a: 1, why: '1.08 g is 0.01 mol of Ag; Ag⁺ + e⁻ → Ag needs 0.01 F = 0.01 × 96500 = 965 C.' },
      { t: 'MCQ', topic: 'battery', q: 'The electrolyte used in the lead storage battery is', o: ['dilute HCl', 'aqueous KOH', '38% (by mass) H₂SO₄', 'a paste of NH₄Cl'], a: 2, why: 'The lead storage battery uses about 38% sulfuric acid. KOH is used in the fuel cell and mercury cell; NH₄Cl paste in the Leclanche cell.' },
      { t: 'MCQ', topic: 'battery', q: 'The mercury button cell is used in', o: ['automobiles', 'inverters', 'trains', 'pacemakers and electronic watches'], a: 3, why: 'Its small size and steady voltage (about 1.35 V) suit pacemakers, watches and cameras. Lead storage batteries serve cars, trains and inverters.' },
      { t: 'MCQ', topic: 'corrosion', q: 'Which metal can be used as a sacrificial anode to protect an iron pipe?', o: ['Cu', 'Mg', 'Sn', 'Ag'], a: 1, why: 'Magnesium (E° = −2.37 V) is more easily oxidised than iron (−0.44 V), so it corrodes in place of the iron. Cu, Sn and Ag are less active than iron.' },
      { t: 'MCQ', topic: 'corrosion', q: 'Chemically, rust is', o: ['Fe₃O₄', 'FeO', 'Fe(OH)₂', 'Fe₂O₃·xH₂O'], a: 3, why: 'Rust is hydrated iron(III) oxide, Fe₂O₃·xH₂O, formed when Fe²⁺ from the anode is oxidised further by air.' },
      { t: 'MCQ', topic: 'nernst', q: 'The emf of the cell Zn | Zn²⁺ || Cu²⁺ | Cu increases when', o: ['the concentration of Cu²⁺ is increased', 'the concentration of Zn²⁺ is increased', 'the zinc rod is made larger', 'the salt bridge is removed'], a: 0, why: '$E = 1.10 - \\frac{0.0591}{2}\\log Q$ with Q = [Zn²⁺]/[Cu²⁺]. A larger [Cu²⁺] makes Q smaller, so E increases. The size of the rod does not appear; removing the salt bridge stops the cell.' },
      { t: 'AR', topic: 'dilution', as: 'The molar conductivity of acetic acid increases steeply when its solution is made very dilute.', re: 'The degree of dissociation of a weak electrolyte increases on dilution.', a: 0, why: 'Both are true, and R explains A: at low concentration far more acid molecules ionise, so the number of ions from one mole rises sharply.' },
      { t: 'AR', topic: 'galvanic', as: 'In a galvanic cell the anode is the negative electrode.', re: 'Reduction takes place at the anode.', a: 2, why: 'A is true: oxidation at the anode leaves electrons on it, making it negative. R is false: reduction takes place at the cathode.' },
      { t: 'AR', topic: 'battery', as: 'The lead storage battery is a primary cell.', re: 'The reactions of the lead storage battery can be reversed by passing current in the opposite direction.', a: 3, why: 'A is false: because its reactions can be reversed (R, true), it is a secondary (rechargeable) cell.' },
      { t: 'AR', topic: 'corrosion', as: 'Galvanised iron does not rust even when its zinc coating is scratched.', re: 'Zinc has a more positive standard reduction potential than iron.', a: 2, why: 'A is true. R is false: zinc (−0.76 V) has a more negative E° than iron (−0.44 V), and that is exactly why zinc is oxidised in preference and protects the iron.' },
      { t: 'SA', m: 2, topic: 'cond', q: 'Define cell constant. How is it related to the conductivity and the resistance of a solution?', sol: '<p>The cell constant of a conductivity cell is the ratio of the distance between its electrodes to their area of cross-section, $\\frac{l}{A}$; unit m⁻¹.</p><p>$\\kappa = \\frac{1}{R}\\times\\frac{l}{A}$, so cell constant = κR. It is found by measuring R for a standard KCl solution of known κ.</p>' },
      { t: 'SA', m: 2, topic: 'molar', q: 'Define molar conductivity. Write its relation with conductivity.', sol: '<p>Molar conductivity Λₘ is the conductance of the volume of solution that contains one mole of the electrolyte, placed between two electrodes 1 m apart.</p><p>$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ S m² mol⁻¹, where κ is in S m⁻¹ and M is the molarity in mol L⁻¹.</p>' },
      { t: 'SA', m: 2, topic: 'kohl', q: 'State Kohlrausch’s law. Write the expression for Λ°ₘ of Al₂(SO₄)₃.', sol: '<p>At infinite dilution, the limiting molar conductivity of an electrolyte is equal to the sum of the limiting molar conductivities of its constituent ions (each ion migrates independently).</p><p>Λ°ₘ(Al₂(SO₄)₃) = 2λ°(Al³⁺) + 3λ°(SO₄²⁻).</p>' },
      { t: 'SA', m: 2, topic: 'dilution', q: 'Write the Debye–Hückel–Onsager equation and explain the terms.', sol: '<p>$\\Lambda_m = \\Lambda_m^{\\circ} - (A + B\\Lambda_m^{\\circ})\\sqrt{C}$, for strong uni-univalent electrolytes.</p><p>Λₘ: molar conductivity at concentration C; Λ°ₘ: limiting molar conductivity; A and B: constants that depend only on the solvent (dielectric constant, viscosity) and the temperature.</p>' },
      { t: 'SA', m: 2, topic: 'galvanic', q: 'Write the cell notation and the half-cell reactions for the cell in which the reaction Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s) takes place.', sol: '<p>Anode (oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻. Cathode (reduction): 2Ag⁺(aq) + 2e⁻ → 2Ag(s).</p><p>Cell notation: Zn(s) | Zn²⁺(aq) || Ag⁺(aq) | Ag(s). E° = 0.80 − (−0.76) = 1.56 V.</p>' },
      { t: 'SA', m: 2, topic: 'electrolysis', q: 'State Faraday’s first and second laws of electrolysis.', sol: '<p>First law: the mass of a substance liberated at an electrode during electrolysis is directly proportional to the quantity of charge passed: m = ZIt, Z being the electrochemical equivalent.</p><p>Second law: when the same quantity of charge is passed through solutions of different electrolytes, the masses of substances liberated are proportional to their electrochemical equivalents (equivalent masses): m₁/m₂ = Z₁/Z₂.</p>' },
      { t: 'SA', m: 2, topic: 'battery', q: 'Distinguish between primary and secondary batteries with one example each.', sol: '<p>Primary battery: the cell reaction cannot be reversed, so it cannot be recharged; it is discarded after use. Example: Leclanche dry cell (or mercury button cell).</p><p>Secondary battery: the cell reaction can be reversed by passing current in the opposite direction, so it can be recharged many times. Example: lead storage battery (or lithium-ion battery).</p>' },
      { t: 'SA', m: 2, topic: 'corrosion', q: 'Why does galvanised iron resist corrosion even when the zinc layer is broken?', sol: '<p>Zinc has a more negative reduction potential (−0.76 V) than iron (−0.44 V), so it is the stronger reducing agent.</p><p>Where the coating is broken, zinc acts as the anode and is oxidised; iron acts as the cathode and does not corrode until the zinc is used up (sacrificial protection).</p>' },
      { t: 'SA', m: 3, topic: 'measure', q: 'A conductivity cell filled with 0.1 M KCl solution (κ = 1.29 S m⁻¹) has a resistance of 100 Ω. When filled with 0.02 M solution of an electrolyte its resistance is 520 Ω. Calculate the cell constant, the conductivity and the molar conductivity of the 0.02 M solution.', sol: '<p>Cell constant = κ(KCl) × R(KCl) = 1.29 × 100 = 129 m⁻¹.</p><p>$\\kappa = \\frac{129}{520} = 0.248\\,\\text{S m}^{-1}$.</p><p>$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M} = \\frac{0.248\\times10^{-3}}{0.02} = 1.24\\times10^{-2}\\,\\text{S m}^2\\,\\text{mol}^{-1}$.</p>' },
      { t: 'SA', m: 3, topic: 'kohl', q: 'The conductivity of 0.05 M acetic acid at 298 K is 3.68 × 10⁻² S m⁻¹. Calculate its molar conductivity, degree of dissociation and dissociation constant. Λ°ₘ(CH₃COOH) = 390.5 × 10⁻⁴ S m² mol⁻¹.', sol: '<p>$\\Lambda_m = \\frac{3.68\\times10^{-2}\\times10^{-3}}{0.05} = 7.36\\times10^{-4}\\,\\text{S m}^2\\,\\text{mol}^{-1}$.</p><p>$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}} = \\frac{7.36}{390.5} = 0.01885$.</p><p>$K_a = \\frac{\\alpha^2 C}{1-\\alpha} = \\frac{(0.01885)^2\\times0.05}{0.98115} = 1.81\\times10^{-5}$.</p>' },
      { t: 'SA', m: 3, topic: 'nernst', q: 'Calculate the emf of the cell Ni | Ni²⁺ (0.01 M) || Ag⁺ (0.002 M) | Ag at 298 K. E°(Ni²⁺|Ni) = −0.25 V, E°(Ag⁺|Ag) = +0.80 V.', sol: '<p>Cell reaction: Ni(s) + 2Ag⁺(aq) → Ni²⁺(aq) + 2Ag(s); n = 2.</p><p>E°cell = 0.80 − (−0.25) = 1.05 V.</p><p>Q = [Ni²⁺]/[Ag⁺]² = 0.01/(0.002)² = 2500; log Q = 3.398.</p><p>$E = 1.05 - \\frac{0.0591}{2}\\times3.398 = 1.05 - 0.100 = 0.950$ V.</p>' },
      { t: 'SA', m: 3, topic: 'thermo', q: 'Derive the relation between the standard emf of a cell and the equilibrium constant of the cell reaction. Calculate K for a reaction with n = 2 and E° = 0.295 V at 298 K.', sol: '<p>$\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$ and $\\Delta G^{\\circ} = -RT\\ln K = -2.303RT\\log K$.</p><p>Equating: $E^{\\circ}_{cell} = \\frac{2.303RT}{nF}\\log K$; at 298 K, $E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K$.</p><p>$\\log K = \\frac{2\\times0.295}{0.0591} = 9.983$, so K = 9.6 × 10⁹.</p>' },
      { t: 'SA', m: 3, topic: 'electrolysis', q: 'How long will it take to deposit 2 g of copper from CuSO₄ solution with a current of 2.5 A? (Cu = 63.5) Also give the electrochemical equivalent of copper.', sol: '<p>Cu²⁺ + 2e⁻ → Cu, n = 2. $Z = \\frac{63.5}{2\\times96500} = 3.29\\times10^{-4}$ g C⁻¹.</p><p>$t = \\frac{m}{ZI} = \\frac{m\\,nF}{MI} = \\frac{2\\times2\\times96500}{63.5\\times2.5} = 2431.5$ s.</p><p>t = 40.5 minutes.</p>' },
      { t: 'SA', m: 3, topic: 'emf', q: 'Describe the standard hydrogen electrode. How is it used to find the standard electrode potential of zinc?', sol: '<p>The SHE is a platinum foil coated with platinum black, dipping into 1 M HCl (H⁺ activity 1); pure H₂ gas at 1 atm is bubbled over it at 298 K. Electrode reaction 2H⁺ + 2e⁻ ⇌ H₂; its potential is taken as 0.00 V. (Draw the figure.)</p><p>It is coupled with a Zn electrode in 1 M Zn²⁺: Zn | Zn²⁺ (1 M) || H⁺ (1 M) | H₂ (1 atm) | Pt. The emf is 0.76 V and zinc is the anode.</p><p>$E^{\\circ}_{cell} = E^{\\circ}_{SHE} - E^{\\circ}_{Zn}$, so $E^{\\circ}_{Zn} = 0 - 0.76 = -0.76$ V.</p>' },
      { t: 'SA', m: 3, topic: 'series', q: 'Give three applications of the electrochemical series.', sol: '<ol><li>Relative strength of oxidising and reducing agents: the lower the E°, the stronger the reducing agent (Li); the higher the E°, the stronger the oxidising agent (F₂).</li><li>Displacement reactions: a metal with lower E° displaces a metal with higher E° from its salt solution, e.g. Zn displaces Cu from CuSO₄.</li><li>Liberation of hydrogen: metals with negative E° (Zn, Fe, Mg) liberate H₂ from dilute acids; Cu, Ag do not.</li><li>Feasibility: a redox reaction is spontaneous if E°cell = E°(reduced) − E°(oxidised) is positive.</li></ol>' },
      { t: 'SA', m: 5, topic: 'kohl', q: 'State Kohlrausch’s law and explain its applications.', sol: '<p><b>Law</b>: at infinite dilution the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its ions: $(\\Lambda_m^{\\circ})_{A_xB_y} = x\\lambda^{\\circ}_{+} + y\\lambda^{\\circ}_{-}$. Evidence: Λ°ₘ(KCl) − Λ°ₘ(NaCl) = 23.41 × 10⁻⁴ S m² mol⁻¹, the same for any common anion.</p><p><b>1. Λ°ₘ of a weak electrolyte</b>: it cannot be found by extrapolating the Λₘ–√C graph, so Λ°ₘ(CH₃COOH) = Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl) = 91.0 + 425.9 − 126.4 = 390.5 × 10⁻⁴ S m² mol⁻¹.</p><p><b>2. Degree of dissociation</b>: $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$; then the dissociation constant $K_a = \\frac{\\alpha^2 C}{1-\\alpha}$.</p><p><b>3. Solubility of a sparingly soluble salt</b> (AgCl): measure κ of the saturated solution and subtract κ of water. Since the solution is very dilute, Λₘ ≈ Λ°ₘ = λ°(Ag⁺) + λ°(Cl⁻). Solubility $C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$ mol L⁻¹, and $K_{sp} = C^2$.</p>' },
      { t: 'SA', m: 5, topic: 'nernst', q: 'Derive the Nernst equation. Use it to calculate the emf of Zn | Zn²⁺ (0.1 M) || Cu²⁺ (0.01 M) | Cu at 298 K (E° = 1.10 V).', sol: '<p>For the cell reaction xA + yB → lC + mD, $\\Delta G = \\Delta G^{\\circ} + RT\\ln Q$, with Q = [C]ˡ[D]ᵐ/[A]ˣ[B]ʸ.</p><p>Since $\\Delta G = -nFE_{cell}$ and $\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$: $-nFE_{cell} = -nFE^{\\circ}_{cell} + RT\\ln Q$.</p><p>Dividing by −nF: $E_{cell} = E^{\\circ}_{cell} - \\frac{2.303RT}{nF}\\log Q$.</p><p>At 298 K: $E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$.</p><p><b>Application</b>: Zn + Cu²⁺ → Zn²⁺ + Cu, n = 2, Q = [Zn²⁺]/[Cu²⁺] = 0.1/0.01 = 10.</p><p>$E = 1.10 - \\frac{0.0591}{2}\\log10 = 1.10 - 0.0296 = 1.0704$ V ≈ 1.07 V.</p>' },
      { t: 'SA', m: 5, topic: 'battery', q: 'Explain the construction and working of (i) the lead storage battery and (ii) the H₂–O₂ fuel cell, with the electrode reactions.', sol: '<p><b>(i) Lead storage battery.</b> Anode: spongy lead; cathode: lead grid packed with PbO₂; electrolyte: 38% H₂SO₄. Each cell gives about 2 V; six in series give 12 V.</p><p>Discharge, anode: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻. Cathode: PbO₂(s) + 4H⁺(aq) + SO₄²⁻(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l).</p><p>Overall: Pb + PbO₂ + 4H⁺ + 2SO₄²⁻ → 2PbSO₄ + 2H₂O. The acid is used up and its density falls. On recharging the reactions are reversed.</p><p><b>(ii) H₂–O₂ fuel cell.</b> Porous graphite electrodes containing Ni and NiO; electrolyte aqueous KOH at about 200 °C and 20–40 atm. H₂ is fed to the anode and O₂ to the cathode continuously.</p><p>Anode: 2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻. Cathode: O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq). Overall: 2H₂ + O₂ → 2H₂O.</p><p>Advantages: high efficiency, pollution-free (only water), works as long as fuel is supplied; used in spacecraft.</p>' },
      { t: 'SA', m: 5, topic: 'corrosion', q: 'Explain the electrochemical mechanism of the rusting of iron. Describe three methods of preventing corrosion.', sol: '<p><b>Mechanism.</b> (Draw a water drop on iron.) The water drop with dissolved O₂ and CO₂ acts as an electrolyte, forming a tiny galvanic cell.</p><p>Anode (centre, less O₂): 2Fe(s) → 2Fe²⁺(aq) + 4e⁻ (E°ox = 0.44 V). Electrons flow through the metal.</p><p>Cathode (edge, more O₂): O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l) (E° = 1.23 V); H⁺ from H₂CO₃.</p><p>Overall: 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O, E° = 1.67 V, spontaneous. Fe²⁺ is oxidised further to Fe³⁺, which forms rust, Fe₂O₃·xH₂O.</p><p><b>Prevention</b> (any three): (1) coating with paint, oil or grease; (2) galvanising with zinc, which corrodes in preference to iron; (3) cathodic protection by joining a sacrificial Mg or Zn anode; (4) passivation with concentrated HNO₃; (5) alloying, e.g. stainless steel (Fe with Cr).</p>' }
    ],
    cards: [
      ['Conductivity κ', '$\\kappa = \\frac{1}{\\rho} = \\frac{1}{R}\\cdot\\frac{l}{A}$, unit S m⁻¹.'],
      ['Cell constant', 'l/A, unit m⁻¹; found as κ(KCl) × R(KCl).'],
      ['Molar conductivity', '$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$, unit S m² mol⁻¹.'],
      ['Equivalent conductance', '$\\Lambda = \\frac{\\kappa\\times10^{-3}}{N}$, unit S m² (g equiv)⁻¹.'],
      ['Why ac in the bridge?', 'dc would electrolyse the solution and polarise the electrodes.'],
      ['Effect of dilution', 'κ decreases; Λₘ increases towards Λ°ₘ.'],
      ['Kohlrausch’s empirical relation', '$\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$, strong electrolytes only.'],
      ['Debye–Hückel–Onsager', '$\\Lambda_m = \\Lambda_m^{\\circ} - (A + B\\Lambda_m^{\\circ})\\sqrt{C}$; A, B depend on solvent and T.'],
      ['Kohlrausch’s law', 'At infinite dilution, Λ°ₘ = sum of the λ° of the ions, each counted as often as it appears.'],
      ['Λ°ₘ of CH₃COOH', 'Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl) = 390.5 × 10⁻⁴ S m² mol⁻¹.'],
      ['Degree of dissociation', '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$; $K_a = \\frac{\\alpha^2 C}{1-\\alpha}$.'],
      ['Solubility of AgCl', '$C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$ mol L⁻¹; Ksp = C².'],
      ['Daniell cell', 'Zn | Zn²⁺ (1 M) || Cu²⁺ (1 M) | Cu, E° = 1.10 V.'],
      ['Salt bridge', 'KCl in agar; completes the circuit, keeps the solutions neutral, stops mixing.'],
      ['Cell notation', 'Anode left, cathode right; | phase boundary; || salt bridge.'],
      ['SHE', 'Pt (platinum black) | H₂ (1 atm) | H⁺ (1 M); E° = 0.00 V.'],
      ['E°cell', '$E^{\\circ}_{cathode} - E^{\\circ}_{anode}$ (reduction potentials).'],
      ['Electrochemical series: top and bottom', 'Li (−3.04 V) strongest reducer; F₂ (+2.87 V) strongest oxidiser.'],
      ['ΔG and emf', '$\\Delta G^{\\circ} = -nFE^{\\circ}$; spontaneous when E° is positive.'],
      ['E° and K', '$E^{\\circ} = \\frac{0.0591}{n}\\log K$ at 298 K.'],
      ['Nernst equation', '$E = E^{\\circ} - \\frac{0.0591}{n}\\log Q$ at 298 K.'],
      ['Hydrogen electrode', '$E = -0.0591\\,\\text{pH}$'],
      ['Faraday’s first law', '$m = ZIt$, $Z = \\frac{\\text{molar mass}}{nF}$.'],
      ['Faraday’s second law', 'Same charge: m₁/m₂ = E₁/E₂ (equivalent masses).'],
      ['Electrolysis of molten NaCl', 'Cathode: Na⁺ + e⁻ → Na; anode: 2Cl⁻ → Cl₂ + 2e⁻; needs more than 4.07 V.'],
      ['Leclanche cell', 'Zn can anode, graphite + MnO₂ cathode, NH₄Cl + ZnCl₂ paste; about 1.5 V.'],
      ['Mercury button cell', 'Zn + HgO → ZnO + Hg; about 1.35 V, constant; pacemakers, watches.'],
      ['Lead storage battery', 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O; about 2 V per cell; rechargeable.'],
      ['Lithium-ion cell', 'Li + CoO₂ → LiCoO₂; graphite anode, Li salt in organic solvent.'],
      ['H₂–O₂ fuel cell', 'KOH electrolyte; 2H₂ + O₂ → 2H₂O; fuel supplied continuously.'],
      ['Rusting, anode and cathode', 'Anode: Fe → Fe²⁺ + 2e⁻ (less O₂). Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O (more O₂).'],
      ['Preventing corrosion', 'Coating, galvanising, sacrificial anode, passivation, alloying.']
    ],
    exam: {
      intro: 'Electro Chemistry is a long, numerical-heavy unit of Volume 2. It supplies numericals in every part (κ and Λₘ, Kohlrausch, Nernst, ΔG° and K, Faraday), two derivations that recur as long answers (Nernst equation, E° and K), and descriptive answers on the Daniell cell, the SHE, batteries and corrosion. Most marks are lost on units and powers of ten, not on ideas.',
      steps: [
        'For every numerical, write the formula first, then substitute with units, then box the answer with its unit. Convert minutes to seconds and kJ to J before you start.',
        'In conductivity problems, write $\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ every time so that the 10⁻³ is never forgotten.',
        'For any cell, first write the anode and cathode half-reactions, balance electrons to find n, then compute E°cell = E°cathode − E°anode.',
        'For the Nernst equation, write Q as products over reactants, leaving out solids, before you put in numbers.',
        'For batteries, learn a fixed pattern: anode, cathode, electrolyte, anode reaction, cathode reaction, overall reaction, emf, use.',
        'For corrosion, draw the water drop, label anode (centre) and cathode (edge), and write the three reactions and the rust formula.'
      ],
      present: [
        'Draw neat labelled figures for the Daniell cell, SHE, conductivity cell, dry cell and rusting; a figure often carries a mark of its own.',
        'Number the steps of derivations and box the final equation: $E = E^{\\circ} - \\frac{0.0591}{n}\\log Q$ and $E^{\\circ} = \\frac{0.0591}{n}\\log K$.',
        'Write physical states (s), (l), (g), (aq) in cell reactions and cell notation.',
        'In comparison questions (galvanic and electrolytic cells, primary and secondary cells), use a two-column table.'
      ],
      traps: [
        'Writing the cell constant as A/l, or the unit of Λₘ as S m⁻¹.',
        'Multiplying E° by the stoichiometric coefficient when a half-reaction is doubled.',
        'Calling the anode positive in a galvanic cell, or forgetting that it is positive in an electrolytic cell.',
        'Using the molar mass instead of the equivalent mass in Faraday’s second law, or minutes instead of seconds in Q = It.',
        'Extrapolating the graph of a weak electrolyte to get Λ°ₘ instead of using Kohlrausch’s law.',
        'Saying the more oxygenated part of iron is the anode in rusting.'
      ],
      plan: [
        ['Day 1', 'Resistivity, conductivity, cell constant, molar and equivalent conductivity; measurement and factors. Work the first three conductivity generators.'],
        ['Day 2', 'Variation with dilution, Debye–Hückel–Onsager, Kohlrausch’s law and its three applications; finish the conductivity calculator.'],
        ['Day 3', 'Daniell cell, cell notation, SHE, emf and the electrochemical series; ΔG°, K and the Nernst equation with derivations. Work the Nernst and ΔG° calculators and the order lab.'],
        ['Day 4', 'Electrolysis and Faraday’s laws (Faraday calculator), batteries and corrosion; the two sorting labs and the balance lab; then all practice questions and the memory cards.']
      ]
    }
  };
})();
