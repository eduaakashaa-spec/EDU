/* Physics Studio (TN Class 12), Unit 4: Electromagnetic Induction and Alternating Current (Volume 1). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  var PI = Math.PI, MU0 = 4 * Math.PI * 1e-7;

  /* drawing helpers (brand palette: ink, navy, orange, muted, success, red) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', OK = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  /* subscripts in SVG labels: X_L is drawn as X with a lowered small L */
  function subs(s) {
    s = String(s); var re = /([A-Za-zεΦφωθ])_([A-Za-z0-9]+)/g, out = '', last = 0, cur = 0, m, pend = '';
    function flush(t) { if (!t) return; out += cur ? '<tspan dy="' + (-cur) + '">' + t + '</tspan>' : t; cur = 0; }
    while ((m = re.exec(s))) {
      if (m.index > 0 && /[A-Za-z0-9]/.test(s.charAt(m.index - 1))) continue;
      flush(s.slice(last, m.index) + m[1]);
      out += '<tspan dy="' + (3 - cur) + '" font-size="0.75em">' + m[2] + '</tspan>'; cur = 3; last = re.lastIndex;
    }
    flush(s.slice(last));
    return out;
  }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + subs(s) + '</text>'; }
  function arr(x1, y1, x2, y2, c, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, s = 4.5, ca = Math.cos(a), sa = Math.sin(a);
    return ln(x1, y1, x2 - h * 0.7 * ca, y2 - h * 0.7 * sa, c, w, dash) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * ca + s * sa) + ',' + r1(y2 - h * sa - s * ca) + ' ' + r1(x2 - h * ca - s * sa) + ',' + r1(y2 - h * sa + s * ca) + '" fill="' + (c || INK) + '"/>';
  }
  function dim(x1, y1, x2, y2, c) { return arr((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c || MUT, 1.3) + arr((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c || MUT, 1.3); }
  function pth(d, c, w, fill, dash) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function circ(x, y, r, c, fill, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"/>'; }
  function zz(x1, x2, y, c) { var w = (x2 - x1) / 6, p = [x1 + ',' + y]; for (var i = 0; i < 6; i++) p.push(r1(x1 + w * (i + 0.5)) + ',' + (y + (i % 2 ? 7 : -7))); p.push(x2 + ',' + y); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.2"/>'; }
  function zzV(x, y1, y2, c) { var h = (y2 - y1) / 6, p = [x + ',' + y1]; for (var i = 0; i < 6; i++) p.push((x + (i % 2 ? 7 : -7)) + ',' + r1(y1 + h * (i + 0.5))); p.push(x + ',' + y2); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.2"/>'; }
  function coilH(x1, x2, y, n, c) { var w = (x2 - x1) / n, d = 'M' + x1 + ' ' + y; for (var i = 0; i < n; i++) d += ' a' + r1(w / 2) + ' ' + r1(w / 2) + ' 0 0 1 ' + r1(w) + ' 0'; return pth(d, c || NAVY, 2.2); }
  function coilV(x, y1, y2, n, c) { var h = (y2 - y1) / n, d = 'M' + x + ' ' + y1; for (var i = 0; i < n; i++) d += ' a' + r1(h / 2) + ' ' + r1(h / 2) + ' 0 0 1 0 ' + r1(h); return pth(d, c || NAVY, 2.2); }
  function capH(x, y) { return ln(x - 5, y - 14, x - 5, y + 14, INK, 3) + ln(x + 5, y - 14, x + 5, y + 14, INK, 3); }
  function capV(x, y) { return ln(x - 15, y - 5, x + 15, y - 5, INK, 3) + ln(x - 15, y + 5, x + 15, y + 5, INK, 3); }
  function acs(x, y) { return circ(x, y, 15, INK, '#fff') + pth('M' + (x - 9) + ' ' + y + ' q4.5 -11 9 0 t9 0', OR, 2); }
  function cross(x, y, c) { return ln(x - 4, y - 4, x + 4, y + 4, c || MUT, 1.4) + ln(x - 4, y + 4, x + 4, y - 4, c || MUT, 1.4); }
  function sinPath(x0, y0, wpx, amp, cycles, fn) { var d = '', n = 120; for (var i = 0; i <= n; i++) { var t = i / n, x = x0 + wpx * t, y = y0 - amp * fn(2 * PI * cycles * t); d += (i ? ' L' : 'M') + r1(x) + ' ' + r1(y); } return d; }

  /* Faraday's first experiment with Lenz's law */
  var FIG_FAR = (function () {
    var s = frame(560, 270), k;
    s += tx(20, 28, 'Faraday’s first experiment (magnet and coil)', { b: 1, c: NAVY, fs: 13 });
    s += '<rect x="40" y="105" width="70" height="40" fill="' + NAVY + '"/><rect x="110" y="105" width="70" height="40" fill="' + OR + '"/>';
    s += tx(75, 130, 'S', { mid: 1, b: 1, c: '#fff', fs: 14 }) + tx(145, 130, 'N', { mid: 1, b: 1, c: '#fff', fs: 14 });
    s += arr(60, 88, 175, 88, OR, 2.4) + tx(117, 76, 'magnet moves towards the coil', { mid: 1, c: OR });
    s += pth('M180 115 Q215 100 252 96', MUT, 1.2, null, '4 3') + pth('M180 125 L252 125', MUT, 1.2, null, '4 3') + pth('M180 135 Q215 150 252 154', MUT, 1.2, null, '4 3');
    for (k = 0; k < 8; k++) s += '<ellipse cx="' + (262 + 16 * k) + '" cy="125" rx="7" ry="42" fill="none" stroke="' + NAVY + '" stroke-width="2"/>';
    s += tx(236, 130, 'N', { mid: 1, b: 1, c: OR, fs: 14 }) + tx(236, 70, 'near face', { mid: 1, c: OR }) + tx(236, 56, 'becomes N', { mid: 1, c: OR });
    s += ln(262, 167, 262, 215, NAVY) + ln(262, 215, 300, 215, NAVY) + circ(316, 215, 16, INK, '#fff') + tx(316, 220, 'G', { mid: 1, b: 1 }) + ln(332, 215, 374, 215, NAVY) + ln(374, 215, 374, 167, NAVY);
    s += arr(340, 228, 366, 228, OK, 2) + tx(353, 246, 'induced i', { mid: 1, c: OK });
    s += tx(318, 62, 'coil', { mid: 1, b: 1, c: NAVY });
    s += tx(395, 100, 'Magnet in: flux rises,', { c: INK }) + tx(395, 116, 'G kicks one way.', { c: INK });
    s += tx(395, 140, 'Magnet out: flux falls,', { c: INK }) + tx(395, 156, 'G kicks the other way.', { c: INK });
    s += tx(395, 180, 'Magnet at rest: no kick.', { c: INK }) + tx(395, 200, 'Faster: bigger kick.', { c: INK });
    s += tx(20, 258, 'Induced current makes the near face N, repelling the approaching N pole (Lenz’s law).', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* rod sliding on rails in a field into the page */
  var FIG_ROD = (function () {
    var s = frame(560, 290), x, y;
    s += tx(20, 28, 'Motional emf: rod PQ slides on rails', { b: 1, c: NAVY, fs: 13 }) + tx(540, 28, 'B into the page (×)', { end: 1, c: MUT });
    for (x = 100; x <= 460; x += 40) for (y = 98; y <= 190; y += 30) if (Math.abs(x - 340) > 12) s += cross(x, y);
    s += ln(60, 70, 480, 70, INK, 2.5) + ln(60, 210, 480, 210, INK, 2.5) + ln(60, 70, 60, 105) + zzV(60, 105, 175) + ln(60, 175, 60, 210);
    s += tx(42, 145, 'R', { mid: 1, b: 1, c: OR, fs: 14 });
    s += ln(340, 60, 340, 220, OR, 6) + tx(340, 52, 'P', { mid: 1, b: 1 }) + tx(340, 238, 'Q', { mid: 1, b: 1 });
    s += dim(362, 74, 362, 206) + tx(372, 160, 'l', { b: 1, c: MUT, fs: 14 });
    s += arr(380, 112, 440, 112, NAVY, 2.4) + tx(450, 116, 'v', { b: 1, c: NAVY, fs: 14 });
    s += arr(328, 186, 268, 186, RED, 2.4) + tx(262, 178, 'F = Bil (opposes v)', { end: 1, c: RED });
    s += arr(240, 62, 190, 62, OK, 2) + tx(215, 52, 'i', { mid: 1, b: 1, c: OK }) + arr(190, 222, 240, 222, OK, 2) + tx(215, 240, 'i', { mid: 1, b: 1, c: OK });
    s += tx(20, 262, 'Flux into the page grows, so i is anticlockwise; P is at the higher potential.', { c: MUT });
    s += tx(20, 280, 'ε = Blv,  i = Blv/R,  power needed to keep it moving = B²l²v²/R = i²R', { b: 1, c: INK });
    return s + '</svg>';
  })();

  /* two long coaxial solenoids */
  var FIG_SOL = (function () {
    var s = frame(560, 260), k;
    s += tx(20, 28, 'Two long coaxial solenoids of the same length l', { b: 1, c: NAVY, fs: 13 });
    s += ln(80, 70, 460, 70, MUT, 1, '4 3') + ln(80, 190, 460, 190, MUT, 1, '4 3');
    for (k = 0; k < 24; k++) s += '<ellipse cx="' + (84 + 16 * k) + '" cy="130" rx="5" ry="60" fill="none" stroke="' + NAVY + '" stroke-width="1.8"/>';
    for (k = 0; k < 31; k++) s += '<ellipse cx="' + (90 + 12 * k) + '" cy="130" rx="3.5" ry="24" fill="none" stroke="' + OR + '" stroke-width="1.8"/>';
    s += tx(80, 56, 'Solenoid 1 (outer): n₁ turns per metre, area A₁, current i₁', { c: NAVY, b: 1 });
    s += tx(80, 210, 'Solenoid 2 (inner): n₂ turns per metre, area A₂ (smaller than A₁)', { c: OR, b: 1 });
    s += dim(80, 228, 460, 228) + tx(270, 248, 'l', { mid: 1, b: 1, c: MUT, fs: 14 });
    s += tx(472, 118, 'B₁ = μ₀n₁i₁', { c: INK, b: 1 }) + tx(472, 136, 'fills A₁,', { c: MUT }) + tx(472, 152, 'links A₂', { c: MUT });
    return s + '</svg>';
  })();

  /* end view of the rotating coil and the emf it gives */
  var FIG_GEN = (function () {
    var s = frame(560, 270), th = 50 * PI / 180, cx = 140, cy = 130, px = Math.sin(th), py = Math.cos(th);
    s += tx(20, 28, 'Coil turning in a uniform field (end view)', { b: 1, c: NAVY, fs: 13 });
    s += '<rect x="20" y="55" width="40" height="150" fill="' + OR + '"/><rect x="220" y="55" width="40" height="150" fill="' + NAVY + '"/>';
    s += tx(40, 135, 'N', { mid: 1, b: 1, c: '#fff', fs: 14 }) + tx(240, 135, 'S', { mid: 1, b: 1, c: '#fff', fs: 14 });
    s += arr(64, 70, 216, 70, MUT, 1.4) + arr(64, 192, 216, 192, MUT, 1.4) + tx(140, 64, 'B', { mid: 1, b: 1, c: MUT });
    s += ln(cx - 50 * px, cy - 50 * py, cx + 50 * px, cy + 50 * py, OR, 5);
    s += circ(cx - 50 * px, cy - 50 * py, 6, INK, '#fff', 1.6) + '<circle cx="' + r1(cx - 50 * px) + '" cy="' + r1(cy - 50 * py) + '" r="2" fill="' + INK + '"/>';
    s += circ(cx + 50 * px, cy + 50 * py, 6, INK, '#fff', 1.6) + cross(cx + 50 * px, cy + 50 * py, INK);
    s += arr(cx, cy, cx + 58 * Math.cos(th), cy - 58 * Math.sin(th), NAVY, 2.2) + tx(cx + 62 * Math.cos(th), cy - 62 * Math.sin(th) - 4, 'normal', { c: NAVY, b: 1 });
    s += ln(cx, cy, cx + 62, cy, MUT, 1.2, '4 3') + pth('M' + (cx + 26) + ' ' + cy + ' A26 26 0 0 0 ' + r1(cx + 26 * Math.cos(th)) + ' ' + r1(cy - 26 * Math.sin(th)), INK, 1.4);
    s += tx(cx + 30, cy - 4, 'θ = ωt', { c: INK, b: 1 });
    s += tx(140, 228, 'axis of rotation through the centre,', { mid: 1, c: MUT }) + tx(140, 244, 'perpendicular to the page', { mid: 1, c: MUT });
    var ox = 300, oy = 140;
    s += arr(ox, oy, 548, oy, INK, 1.4) + arr(ox, 222, ox, 52, INK, 1.4) + tx(ox - 6, 60, 'ε', { end: 1, b: 1, fs: 14 }) + tx(540, oy + 18, 'ωt', { end: 1, b: 1 });
    s += pth(sinPath(ox, oy, 230, 62, 1, Math.sin), OR, 2.4);
    s += ln(ox - 4, oy - 62, ox + 60, oy - 62, MUT, 1, '3 3') + tx(ox - 6, oy - 58, 'ε_m', { end: 1, c: MUT }) + tx(ox - 6, oy + 66, '−ε_m', { end: 1, c: MUT });
    s += tx(ox + 115, oy + 16, 'π', { mid: 1 }) + tx(ox + 230, oy - 8, '2π', { mid: 1 });
    s += tx(424, 44, 'ε = NBAω sin ωt,  ε_m = NBAω', { mid: 1, b: 1, c: INK });
    s += tx(300, 240, 'θ = 0: flux largest, ε = 0', { c: MUT }) + tx(300, 256, 'θ = 90°: flux zero, ε = ε_m', { c: MUT });
    return s + '</svg>';
  })();

  /* transformer */
  var FIG_TRANS = (function () {
    var s = frame(560, 280), k;
    s += tx(20, 28, 'Transformer (core type)', { b: 1, c: NAVY, fs: 13 });
    s += '<path d="M170 55 H390 V225 H170 Z M210 95 V185 H350 V95 Z" fill="#DCE3F2" fill-rule="evenodd" stroke="' + NAVY + '" stroke-width="1.5"/>';
    for (k = 0; k < 9; k++) s += '<ellipse cx="190" cy="' + (84 + 14 * k) + '" rx="28" ry="6" fill="none" stroke="' + OR + '" stroke-width="2.2"/>';
    for (k = 0; k < 17; k++) s += '<ellipse cx="370" cy="' + (72 + 8.5 * k) + '" rx="28" ry="5" fill="none" stroke="' + OK + '" stroke-width="2"/>';
    s += ln(162, 84, 80, 84, OR) + ln(80, 84, 80, 125, OR) + acs(80, 140) + ln(80, 155, 80, 196, OR) + ln(80, 196, 162, 196, OR);
    s += tx(56, 145, 'Vₚ', { end: 1, b: 1 }) + arr(110, 76, 140, 76, OR, 1.8) + tx(125, 68, 'Iₚ', { mid: 1, b: 1, c: OR });
    s += ln(398, 72, 480, 72, OK) + ln(480, 72, 480, 105) + zzV(480, 105, 175) + ln(480, 175, 480, 208) + ln(480, 208, 398, 208, OK);
    s += tx(492, 145, 'load', { b: 1, c: OR }) + tx(455, 145, 'Vₛ', { end: 1, b: 1 }) + arr(420, 64, 450, 64, OK, 1.8) + tx(435, 56, 'Iₛ', { mid: 1, b: 1, c: OK });
    s += tx(190, 246, 'primary: Nₚ turns', { mid: 1, b: 1, c: OR }) + tx(370, 246, 'secondary: Nₛ turns', { mid: 1, b: 1, c: OK });
    s += arr(240, 75, 320, 75, NAVY, 2) + arr(320, 205, 240, 205, NAVY, 2) + tx(280, 48, 'flux Φ in the core', { mid: 1, c: NAVY, b: 1 });
    s += tx(280, 268, 'laminated soft iron core; step-up when Nₛ is more than Nₚ', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* sinusoidal AC and its phasor */
  var FIG_WAVE = (function () {
    var s = frame(560, 260), cx = 95, cy = 130, R = 62, a = 40 * PI / 180, tx0 = cx + R * Math.cos(a), ty0 = cy - R * Math.sin(a);
    s += tx(20, 28, 'Phasor and waveform of v = V_m sin ωt', { b: 1, c: NAVY, fs: 13 });
    s += circ(cx, cy, R, MUT, 'none', 1.2) + ln(cx - R - 8, cy, cx + R + 8, cy, MUT, 1) + ln(cx, cy - R - 8, cx, cy + R + 8, MUT, 1);
    s += arr(cx, cy, tx0, ty0, OR, 2.6) + tx(cx + 8, cy - 40, 'V_m', { b: 1, c: OR });
    s += pth('M' + (cx + 22) + ' ' + cy + ' A22 22 0 0 0 ' + r1(cx + 22 * Math.cos(a)) + ' ' + r1(cy - 22 * Math.sin(a)), INK, 1.3) + tx(cx + 26, cy - 6, 'ωt', { b: 1, fs: 11 });
    s += ln(tx0, ty0, 205, ty0, NAVY, 1.2, '4 3') + tx(cx, cy + R + 24, 'rotates anticlockwise at ω', { mid: 1, c: MUT });
    var ox = 205, oy = 130, W = 330, A = R;
    s += arr(ox, oy, 548, oy, INK, 1.4) + arr(ox, 214, ox, 46, INK, 1.4) + tx(ox - 6, 54, 'v', { end: 1, b: 1, fs: 14 }) + tx(546, oy + 18, 't', { end: 1, b: 1 });
    s += pth(sinPath(ox, oy, W, A, 1, Math.sin), OR, 2.4) + '<circle cx="' + r1(ox + W * a / (2 * PI)) + '" cy="' + r1(ty0) + '" r="4" fill="' + NAVY + '"/>';
    s += ln(ox, oy - A, ox + W, oy - A, MUT, 1, '2 3') + tx(ox + 4, oy - A - 6, 'V_m', { c: MUT, b: 1 });
    s += ln(ox, oy - A * 0.7071, ox + W, oy - A * 0.7071, OK, 1.4, '6 4') + tx(ox + W, oy - A * 0.7071 - 6, 'V_rms = 0.707 V_m', { end: 1, c: OK, b: 1 });
    s += tx(ox + W / 2, oy + 16, 'T/2', { mid: 1 }) + tx(ox + W, oy - 8, 'T', { mid: 1 }) + tx(ox + W * 0.75, oy + A + 18, '−V_m', { mid: 1, c: MUT });
    s += tx(20, 236, 'The height of the phasor tip gives the instantaneous value v.', { c: MUT }) + tx(20, 252, 'Mean value: 0.637 V_m over a half cycle, zero over a full cycle.', { c: MUT });
    return s + '</svg>';
  })();

  /* phasors for pure R, pure L and pure C */
  var FIG_PH = (function () {
    var s = frame(560, 240);
    s += tx(20, 28, 'Phasor diagrams (voltage v = V_m sin ωt drawn along the x-axis)', { b: 1, c: NAVY, fs: 13 });
    s += tx(95, 62, 'Pure R', { mid: 1, b: 1 }) + arr(40, 118, 150, 118, NAVY, 2.4) + tx(154, 112, 'V_m', { b: 1, c: NAVY }) + arr(40, 134, 118, 134, OR, 2.4) + tx(122, 146, 'I_m', { b: 1, c: OR });
    s += tx(95, 186, 'in phase', { mid: 1, c: OK, b: 1 }) + tx(95, 204, 'R does not depend on f', { mid: 1, c: MUT });
    s += tx(280, 62, 'Pure L', { mid: 1, b: 1 }) + arr(240, 90, 340, 90, NAVY, 2.4) + tx(344, 94, 'V_m', { b: 1, c: NAVY }) + arr(240, 90, 240, 168, OR, 2.4) + tx(248, 168, 'I_m', { b: 1, c: OR });
    s += pth('M258 90 A18 18 0 0 1 240 108', INK, 1.2) + tx(262, 114, 'π/2', { fs: 11 });
    s += tx(280, 186, 'I lags V by π/2', { mid: 1, c: RED, b: 1 }) + tx(280, 204, 'X_L = ωL', { mid: 1, c: MUT });
    s += tx(465, 62, 'Pure C', { mid: 1, b: 1 }) + arr(425, 160, 525, 160, NAVY, 2.4) + tx(510, 176, 'V_m', { b: 1, c: NAVY }) + arr(425, 160, 425, 82, OR, 2.4) + tx(433, 88, 'I_m', { b: 1, c: OR });
    s += pth('M443 160 A18 18 0 0 0 425 142', INK, 1.2) + tx(447, 140, 'π/2', { fs: 11 });
    s += tx(465, 200, 'I leads V by π/2', { mid: 1, c: OK, b: 1 }) + tx(465, 218, 'X_C = 1/(ωC)', { mid: 1, c: MUT });
    s += tx(20, 230, 'Phasors turn anticlockwise.', { c: MUT });
    return s + '</svg>';
  })();

  /* series RLC circuit and its phasor diagram */
  var FIG_RLC = (function () {
    var s = frame(560, 290), ox = 320, oy = 160;
    s += tx(20, 28, 'Series RLC circuit and its phasor diagram', { b: 1, c: NAVY, fs: 13 });
    s += ln(40, 80, 60, 80) + zz(60, 105, 80) + ln(105, 80, 125, 80) + coilH(125, 185, 80, 5) + ln(185, 80, 213, 80) + capH(218, 80) + ln(223, 80, 260, 80);
    s += ln(40, 80, 40, 210) + ln(260, 80, 260, 210) + ln(40, 210, 135, 210) + acs(150, 210) + ln(165, 210, 260, 210);
    s += tx(82, 64, 'R', { mid: 1, b: 1, c: OR }) + tx(155, 62, 'L', { mid: 1, b: 1, c: NAVY }) + tx(218, 62, 'C', { mid: 1, b: 1 });
    s += tx(82, 104, 'V_R', { mid: 1, c: MUT }) + tx(155, 104, 'V_L', { mid: 1, c: MUT }) + tx(218, 104, 'V_C', { mid: 1, c: MUT });
    s += arr(32, 120, 32, 160, OK, 2) + tx(22, 145, 'i', { end: 1, b: 1, c: OK });
    s += tx(150, 244, 'v = V_m sin ωt', { mid: 1, b: 1 });
    s += arr(ox, oy, 545, oy, MUT, 1.4) + tx(545, oy + 18, 'I_m (reference)', { end: 1, c: MUT });
    s += arr(ox, oy, 440, oy, OR, 3) + tx(380, oy + 18, 'V_R = I_m R', { mid: 1, c: OR, b: 1 });
    s += arr(ox, oy, ox, 50, NAVY, 2.4) + tx(ox - 6, 58, 'V_L', { end: 1, c: NAVY, b: 1 });
    s += arr(ox, oy, ox, 210, RED, 2.4) + tx(ox - 6, 214, 'V_C', { end: 1, c: RED, b: 1 });
    s += ln(ox + 3, oy, ox + 3, 100, OK, 4) + tx(ox + 8, 98, 'V_L − V_C', { c: OK, b: 1 });
    s += ln(440, oy, 440, 100, MUT, 1, '4 3') + ln(ox, 100, 440, 100, MUT, 1, '4 3') + arr(ox, oy, 440, 100, INK, 3) + tx(446, 96, 'V_m', { b: 1, fs: 14 });
    s += pth('M' + (ox + 40) + ' ' + oy + ' A40 40 0 0 0 ' + r1(ox + 40 * Math.cos(Math.atan(60 / 120))) + ' ' + r1(oy - 40 * Math.sin(Math.atan(60 / 120))), INK, 1.3) + tx(ox + 44, oy - 8, 'φ', { b: 1, fs: 14 });
    s += tx(20, 264, 'V_m² = V_R² + (V_L − V_C)²,  Z = √(R² + (X_L − X_C)²),  tan φ = (X_L − X_C)/R', { c: INK }) + tx(20, 281, 'Drawn for X_L greater than X_C, so the current lags the voltage by φ.', { c: MUT });
    return s + '</svg>';
  })();

  /* wattful and wattless components of the current */
  var FIG_POW = (function () {
    var s = frame(560, 250), ox = 70, oy = 80, a = 35 * PI / 180, L = 200, ix = ox + L * Math.cos(a), iy = oy + L * Math.sin(a);
    s += tx(20, 28, 'Splitting the current into wattful and wattless parts', { b: 1, c: NAVY, fs: 13 });
    s += arr(ox, oy, 430, oy, NAVY, 1.8) + tx(436, oy + 4, 'V_rms', { b: 1, c: NAVY });
    s += arr(ox, oy, ix, oy, OR, 4) + tx((ox + ix) / 2, oy - 10, 'I_rms cos φ (wattful)', { mid: 1, b: 1, c: OR });
    s += arr(ix, oy, ix, iy, OK, 2.2, '6 4') + tx(ix + 8, (oy + iy) / 2 + 4, 'I_rms sin φ (wattless)', { b: 1, c: OK });
    s += arr(ox, oy, ix, iy, INK, 2.6) + tx(ix - 70, iy + 12, 'I_rms (lags V by φ)', { end: 1, b: 1 });
    s += pth('M' + (ox + 45) + ' ' + oy + ' A45 45 0 0 1 ' + r1(ox + 45 * Math.cos(a)) + ' ' + r1(oy + 45 * Math.sin(a)), INK, 1.3) + tx(ox + 52, oy + 22, 'φ', { b: 1, fs: 14 });
    s += tx(270, 190, 'Wattful part gives P = V_rms I_rms cos φ', { c: INK }) + tx(270, 206, 'Wattless part gives zero average power', { c: INK });
    s += tx(20, 236, 'P = V_rms I_rms cos φ; power factor cos φ = R/Z = true power / apparent power', { c: INK });
    return s + '</svg>';
  })();

  /* LC circuit and energy sharing */
  var FIG_LC = (function () {
    var s = frame(560, 260), i, dE = '', dB = '', ox = 250, oy = 200, W = 290, H = 110;
    s += tx(20, 28, 'LC oscillations: energy moves between C and L', { b: 1, c: NAVY, fs: 13 });
    s += ln(60, 70, 200, 70) + ln(60, 70, 60, 120) + capV(60, 125) + ln(60, 130, 60, 190) + ln(60, 190, 200, 190) + ln(200, 70, 200, 90) + coilV(200, 90, 170, 5) + ln(200, 170, 200, 190);
    s += tx(84, 114, '+Q_m', { b: 1, c: OR }) + tx(84, 146, '−Q_m', { b: 1, c: NAVY }) + tx(34, 130, 'C', { end: 1, b: 1, fs: 14 }) + tx(222, 134, 'L', { b: 1, fs: 14 });
    s += tx(130, 222, 'start: q = Q_m, i = 0', { mid: 1, c: MUT });
    for (i = 0; i <= 100; i++) { var t = i / 100, x = ox + W * t, ce = Math.cos(2 * PI * t); dE += (i ? ' L' : 'M') + r1(x) + ' ' + r1(oy - H * ce * ce); dB += (i ? ' L' : 'M') + r1(x) + ' ' + r1(oy - H * (1 - ce * ce)); }
    s += arr(ox, oy, 550, oy, INK, 1.4) + arr(ox, oy + 10, ox, 62, INK, 1.4) + tx(ox - 4, 72, 'U', { end: 1, b: 1, fs: 14 }) + tx(548, oy + 18, 't', { end: 1, b: 1 });
    s += pth(dE, OR, 2.4) + pth(dB, NAVY, 2.4) + ln(ox, oy - H, ox + W, oy - H, INK, 1.4, '6 4');
    s += tx(ox + W / 2, oy - H - 8, 'total U = Q_m²/2C (constant)', { mid: 1, b: 1 });
    s += tx(ox + W * 0.25, oy + 16, 'T/4', { mid: 1 }) + tx(ox + W * 0.5, oy + 16, 'T/2', { mid: 1 }) + tx(ox + W * 0.75, oy + 16, '3T/4', { mid: 1 }) + tx(ox + W, oy + 16, 'T', { mid: 1 });
    s += tx(300, 236, 'U_E = q²/2C', { b: 1, c: OR }) + tx(410, 236, 'U_B = ½Li²', { b: 1, c: NAVY });
    s += tx(20, 252, 'T = 2π√(LC). The energies swing twice in every period of the charge.', { c: MUT });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u4',
    name: 'TN Class 12 Physics',
    lead: 'This unit explains how a changing magnetic flux makes an emf (Faraday and Lenz), and how that one idea runs generators, transformers and every AC circuit at home. The first half is induction: flux, motional emf, eddy currents, self and mutual inductance, the AC generator and the transformer. The second half is alternating current: rms values, phasors, R, L and C in AC circuits, resonance, power factor and LC oscillations. It is a long unit with many derivations, so learn each one as numbered steps with its diagram, and practise the numericals until the units come out right by habit.',
    path: [
      ['Fix the basics', 'Learn Φ = BA cos θ (θ with the normal), Faraday’s two laws and Lenz’s law. Do the flux and emf numericals in the induction lab until they are quick.'],
      ['Induction derivations', 'Write out ε = Blv from the Lorentz force, L of a long solenoid, energy ½Li², M of coaxial solenoids, the sliding rod energy balance and the rotating coil emf. Each is a sure 3 or 5 marks.'],
      ['Machines', 'Learn the AC generator (stator, rotor, single and three-phase) and the transformer (principle, construction, working, ratio, losses, efficiency, transmission) as full 5-mark answers with diagrams.'],
      ['AC values and single elements', 'Derive the mean and rms values. Then do R, L and C alone: equations, phase, reactance and phasor diagram. Use the sorting lab to fix lead and lag.'],
      ['Series RLC, resonance and power', 'Learn the phasor derivation of Z and φ, the resonance condition and Q factor, the average power and wattless current. Play with the resonance curve lab, then do the AC calculator.'],
      ['LC oscillations and revision', 'Learn the energy conservation proof and the spring-mass analogy. Finish with the quiz, the flashcards and one timed 5-mark answer a day.']
    ],
    cold: [
      ['$\\varepsilon = -\\frac{d(N\\Phi_B)}{dt}$', 'Faraday’s law; the minus sign is Lenz’s law. Flux $\\Phi_B = BA\\cos\\theta$, θ measured from the normal.'],
      ['$\\varepsilon = Blv$', 'Motional emf of a rod; a rod turning about one end gives $\\frac{1}{2}B\\omega l^{2}$, a turning coil gives $NBA\\omega\\sin\\omega t$.'],
      ['$L = \\mu_0 n^{2}Al$, $M = \\mu_0 n_1 n_2 A_2 l$', 'Self-inductance of a long solenoid and mutual inductance of two coaxial solenoids; energy stored $\\frac{1}{2}Li^{2}$.'],
      ['$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$', 'The transformer ratio K; efficiency = output power / input power.'],
      ['$I_{rms} = \\frac{I_m}{\\sqrt{2}}$, $I_{av} = \\frac{2I_m}{\\pi}$', 'rms is 0.707 of the peak; the mean over a half cycle is 0.637 of the peak.'],
      ['$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$, $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$', 'Impedance and resonance; $X_L = \\omega L$, $X_C = \\frac{1}{\\omega C}$, $P = V_{rms}I_{rms}\\cos\\phi$.']
    ],
    topics: [
      {
        id: 'flux', icon: '🧲', name: 'Magnetic flux, Faraday’s laws and Lenz’s law', sec: '4.1.1 to 4.1.5',
        idea: '<p>Magnetic flux $\\Phi_B$ through a surface measures how much magnetic field passes through it. For a uniform field, $\\Phi_B = BA\\cos\\theta$, where θ is the angle between the field and the <b>normal</b> to the surface (not the surface itself). Flux is a scalar; its SI unit is the weber (Wb), and 1 Wb = 1 T m².</p>' +
          '<p>Faraday showed two ways to get a current with no battery in the circuit: move a magnet towards or away from a coil (first experiment), or switch on or off the current in a second coil placed nearby (second experiment). In both, the flux linked with the coil changes. <b>First law:</b> whenever the flux linked with a closed circuit changes, an emf is induced, and it lasts only as long as the change goes on. <b>Second law:</b> the size of the induced emf equals the rate of change of flux linkage, $\\varepsilon = -\\frac{d(N\\Phi_B)}{dt}$.</p>' +
          '<p><b>Lenz’s law</b> gives the direction: the induced current flows so as to oppose the cause that produces it. Push a north pole into a coil and the near face of the coil becomes a north pole, which pushes back. You must do work against this push, and that work is what appears as electrical energy, so Lenz’s law is the law of conservation of energy at work. For a conductor moving in a field, <b>Fleming’s right hand rule</b> gives the direction quickly: hold the thumb, forefinger and middle finger of the right hand at right angles; forefinger along the field, thumb along the motion, and the middle finger shows the induced current.</p>',
        fig: FIG_FAR, cap: 'Moving the magnet changes the flux through the coil and the galvanometer kicks. The induced current makes the near face a north pole, opposing the approach.',
        f: [
          ['Magnetic flux', '$\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$; for a uniform field $\\Phi_B = BA\\cos\\theta$, θ between B and the normal'],
          ['Unit of flux', 'weber (Wb); $1\\,\\text{Wb} = 1\\,\\text{T m}^{2}$'],
          ['Flux linkage', '$N\\Phi_B$ for a coil of N turns'],
          ['Faraday’s law', '$\\varepsilon = -\\frac{d(N\\Phi_B)}{dt}$; average emf $= N\\frac{\\Delta\\Phi_B}{\\Delta t}$ in size'],
          ['Lenz’s law', 'the induced current opposes the change in flux that produces it (conservation of energy)'],
          ['Fleming’s right hand rule', 'forefinger: field; thumb: motion of the conductor; middle finger: induced current'],
          ['Ways to change the flux', 'change B, change the area A, or change the angle θ']
        ],
        ex: [
          ['A coil of 200 turns and area 100 cm² is held with its plane perpendicular to a uniform field of 0.5 T. The field falls to zero in 0.1 s. Find the average emf induced.',
            '$A = 100\\,\\text{cm}^{2} = 1\\times10^{-2}\\,\\text{m}^{2}$. Plane perpendicular to B, so the normal is along B and θ = 0.<br>Initial flux per turn: $\\Phi_1 = BA = 0.5\\times10^{-2} = 5\\times10^{-3}\\,\\text{Wb}$; final flux $\\Phi_2 = 0$.<br>$\\varepsilon = N\\frac{\\Delta\\Phi}{\\Delta t} = \\frac{200\\times5\\times10^{-3}}{0.1}$<br><b>ε = 10 V</b>.'],
          ['The flux through each turn of a 50-turn coil varies as Φ = (3t² + 2t) mWb, with t in second. Find the emf at t = 2 s.',
            '$\\varepsilon = -N\\frac{d\\Phi}{dt} = -50\\,(6t + 2)\\times10^{-3}\\,\\text{V}$.<br>At t = 2 s: $6t + 2 = 14$, so $\\varepsilon = -50\\times14\\times10^{-3}$.<br><b>Magnitude 0.7 V</b>; the minus sign says it opposes the rise in flux.'],
          ['A square loop of side 10 cm lies in a field of 0.4 T with its plane at 30° to the field. Find the flux through it.',
            'Angle with the normal: θ = 90° − 30° = 60°. $A = (0.1)^{2} = 0.01\\,\\text{m}^{2}$.<br>$\\Phi = BA\\cos\\theta = 0.4\\times0.01\\times\\cos 60^{\\circ}$<br><b>Φ = 2 × 10⁻³ Wb</b>.']
        ],
        rules: [
          ['Measure θ from the normal', 'If the question gives the angle between the field and the plane of the coil, use θ = 90° minus that angle. Plane perpendicular to B gives the largest flux; plane parallel to B gives zero.'],
          ['No change, no emf', 'A large but steady flux induces nothing. A bar magnet spun about its own axis inside a coil gives no emf, because the flux through the coil does not change.']
        ],
        hooks: [
          ['Lenz is a stubborn guard', 'Whatever you do to the flux, increase it or decrease it, the induced current tries to undo it.'],
          ['Right hand for generators', 'Thumb: the push (motion). Forefinger: the field. Middle finger: the current made. The left hand rule is for motors (force).']
        ],
        mist: ['Taking θ as the angle between B and the plane of the coil.', 'Forgetting to convert cm² to m² (1 cm² = 10⁻⁴ m²).', 'Mixing up the right hand rule (induced current) with the left hand rule (force on a current).'],
        board: 'Part I asks the unit of flux, the statement of Lenz’s law and the rule for the direction of the induced current. Part II and III ask you to state Faraday’s laws or Lenz’s law, and to show that Lenz’s law follows from conservation of energy. Short numericals on $BA\\cos\\theta$ and $N\\Delta\\Phi/\\Delta t$ come in every paper.',
        ask: ['1 mark: SI unit of magnetic flux', '2 marks: state Faraday’s laws', '2 marks: state Lenz’s law', '3 marks: Lenz’s law and conservation of energy', '3 marks: numerical on induced emf'],
        lab: 'indlab'
      },
      {
        id: 'motion', icon: '🌀', name: 'Motional emf and eddy currents', sec: '4.1.6 and 4.2',
        idea: '<p>When a conductor moves through a magnetic field, its free electrons move with it, and the magnetic Lorentz force pushes them along the conductor. Charge piles up at the two ends until the electric field it creates balances the magnetic push. The potential difference that results is the <b>motional emf</b>: $\\varepsilon = Blv$ for a rod of length l moving with speed v, when l, v and B are at right angles to one another.</p>' +
          '<p>If a bulk piece of metal (not a thin wire) cuts through a field, or sits in a changing field, the induced currents flow in closed whirls inside the metal. These are <b>eddy currents</b> (Foucault currents), and by Lenz’s law they oppose the motion or change. A metal plate swinging between the poles of a magnet stops quickly; cut slots in it and it swings almost freely, because the slots break the paths of the eddies.</p>' +
          '<ul><li><b>Drawback:</b> eddy currents heat the cores of transformers, motors and generators and waste energy. Laminated cores (thin sheets insulated by varnish) cut this loss.</li>' +
          '<li><b>Uses:</b> the induction stove (eddy currents heat the metal vessel), eddy current brakes in electric trains, eddy current testing to find hidden cracks in metal parts, and electromagnetic damping, which makes a galvanometer coil come to rest at once (dead-beat).</li></ul>',
        fig: FIG_ROD, cap: 'The rod PQ, the rails and the resistor R form a loop whose area grows as the rod moves. The induced current makes the field push back on the rod.',
        f: [
          ['Lorentz force on an electron in the rod', '$\\vec{F}_B = -e(\\vec{v}\\times\\vec{B})$, directed along the rod'],
          ['Balance of forces', '$eE = evB$, so $E = vB$'],
          ['Motional emf', '$\\varepsilon = El = Blv$ (B, l and v mutually perpendicular)'],
          ['Rod rotating about one end', '$\\varepsilon = \\frac{1}{2}B\\omega l^{2}$'],
          ['Eddy currents', 'closed loops of induced current inside a bulk conductor; they oppose the cause (Lenz)'],
          ['Reducing eddy loss', 'laminated cores: thin sheets insulated from one another']
        ],
        der: [
          { h: 'Motional emf from the Lorentz force: $\\varepsilon = Blv$',
            steps: [
              'Take a conducting rod PQ of length l moving with velocity $\\vec{v}$ in a uniform field $\\vec{B}$ (into the page), with l, v and B mutually perpendicular (see the figure). The free electrons in the rod move with it.',
              'Each electron feels the magnetic Lorentz force $\\vec{F}_B = -e(\\vec{v}\\times\\vec{B})$. This force acts along the rod, from P towards Q, so electrons gather at Q and P is left positive.',
              'The separated charges set up an electric field $\\vec{E}$ in the rod, from P to Q. It pushes each electron with a force $F_E = eE$, opposite to $F_B$.',
              'Charge keeps piling up until the two forces balance: $eE = evB$, so $E = vB$.',
              'The potential difference between the ends is the emf: $\\varepsilon = El = (vB)l$. The rod acts like a cell with P as its positive terminal.'
            ],
            res: '$\\varepsilon = Blv$' },
          { h: 'Emf across a rod rotating about one end: $\\varepsilon = \\frac{1}{2}B\\omega l^{2}$',
            steps: [
              'A rod OA of length l turns with angular velocity ω about the end O, in a plane perpendicular to a uniform field B.',
              'Take a small element of length dx at a distance x from O. Its speed is $v = \\omega x$.',
              'Emf across this element: $d\\varepsilon = Bv\\,dx = B\\omega x\\,dx$.',
              'All the elements are in series, so add their emfs: $\\varepsilon = \\int_{0}^{l} B\\omega x\\,dx = B\\omega\\left[\\frac{x^{2}}{2}\\right]_{0}^{l}$.'
            ],
            res: '$\\varepsilon = \\frac{1}{2}B\\omega l^{2}$, the same as for a rod moving with the speed of its midpoint, $\\omega l/2$' }
        ],
        ex: [
          ['A rod of length 0.5 m slides at 4 m s⁻¹ on rails joined by a 2 Ω resistor, in a field of 0.3 T perpendicular to the rails. Find the emf, the current, the force needed to keep it moving and the power.',
            '$\\varepsilon = Blv = 0.3\\times0.5\\times4 = 0.6\\,\\text{V}$.<br>$i = \\varepsilon/R = 0.6/2 = 0.3\\,\\text{A}$.<br>$F = Bil = 0.3\\times0.3\\times0.5 = 0.045\\,\\text{N}$.<br>$P = Fv = 0.045\\times4 = 0.18\\,\\text{W}$; check: $i^{2}R = 0.09\\times2 = 0.18\\,\\text{W}$.<br><b>0.6 V, 0.3 A, 0.045 N, 0.18 W</b>: the mechanical power equals the heat produced.'],
          ['A metal rod 1 m long turns at 10 revolutions per second about one end, in a plane perpendicular to a field of 0.2 T. Find the emf between its ends.',
            '$\\omega = 2\\pi f = 2\\pi\\times10 = 62.83\\,\\text{rad s}^{-1}$.<br>$\\varepsilon = \\frac{1}{2}B\\omega l^{2} = \\frac{1}{2}\\times0.2\\times62.83\\times1^{2}$<br><b>ε = 6.28 V</b>.'],
          ['A stone and a metal ball of the same size are dropped together from the same height through a region of strong magnetic field. Which reaches the ground first? Why?',
            'The <b>stone</b>. As the metal ball falls through the field, the flux through it changes and eddy currents are set up in it. By Lenz’s law they oppose its motion, so it falls more slowly. The stone, an insulator, has no eddy currents.']
        ],
        rules: [
          ['ε = Blv needs all three at right angles', 'If the rod moves parallel to B, or along its own length, there is no emf. At other angles use only the perpendicular components.'],
          ['Slots and laminations weaken eddies', 'They break the large current loops into small ones. The loss falls a great deal but never to zero.']
        ],
        hooks: [
          ['Electrons ride the rod', 'Moving rod, moving charges; moving charges in B feel a force; that push along the rod is the emf.'],
          ['Eddies are brakes', 'Every eddy current opposes the motion that makes it: brakes, damping and the slowed metal ball all come from this.']
        ],
        mist: ['Using the tip speed for a rotating rod: the average speed is ωl/2, so the emf is ½Bωl², not Bωl².', 'Saying eddy currents are always harmful: brakes, induction stoves, damping and crack testing all use them.', 'Saying that laminating a core reduces hysteresis loss: it reduces eddy current loss.'],
        board: 'Deriving $\\varepsilon = Blv$ from the Lorentz force is a regular 3-mark question. Eddy currents come as "what are eddy currents? give applications" for 2 or 3 marks, and as one-mark questions on laminated cores, induction stoves and dead-beat galvanometers.',
        ask: ['2 marks: what are eddy currents?', '3 marks: derive ε = Blv using the Lorentz force', '3 marks: four applications of eddy currents', '1 mark: why a transformer core is laminated'],
        lab: 'indlab'
      },
      {
        id: 'induct', icon: '🔁', name: 'Self-induction and mutual induction', sec: '4.3 (4.3.1 to 4.3.4)',
        idea: '<p>When the current in a coil changes, its own flux changes, and an emf is induced in the same coil. This is <b>self-induction</b>. The flux linkage is proportional to the current, $N\\Phi_B = Li$, where L is the <b>self-inductance</b> (coefficient of self-induction). The induced emf is $\\varepsilon = -L\\frac{di}{dt}$; it opposes the change in current, so it is called a back emf. Inductance is the electrical version of inertia: it resists any change in current, just as mass resists a change in velocity.</p>' +
          '<p>When the current in one coil changes, an emf is induced in a coil placed near it. This is <b>mutual induction</b>: $N_2\\Phi_{21} = M_{21}i_1$ and $\\varepsilon_2 = -M_{21}\\frac{di_1}{dt}$. For any pair of coils $M_{12} = M_{21} = M$. The unit of both L and M is the henry (H).</p>' +
          '<p>Self-inductance depends on the number of turns, the area, the length and the core material, never on the current. Mutual inductance depends on these and also on the distance between the coils and how they face each other. An inductor also stores energy in its magnetic field: $U_B = \\frac{1}{2}Li^{2}$.</p>',
        fig: FIG_SOL, cap: 'The field of the outer solenoid fills its whole cross-section, but it can link the inner solenoid only over the inner area A₂. That is why A₂ appears in M.',
        f: [
          ['Self-inductance', '$L = \\frac{N\\Phi_B}{i}$; $\\varepsilon = -L\\frac{di}{dt}$'],
          ['One henry', 'the inductance of a coil in which a current changing at 1 A s⁻¹ induces 1 V; $1\\,\\text{H} = 1\\,\\text{Wb A}^{-1} = 1\\,\\text{V s A}^{-1}$'],
          ['Long solenoid', '$L = \\mu_0 n^{2}Al = \\frac{\\mu_0 N^{2}A}{l}$; with a core, $L = \\mu_0\\mu_r n^{2}Al$'],
          ['Energy stored', '$U_B = \\frac{1}{2}Li^{2}$; energy density $u_B = \\frac{B^{2}}{2\\mu_0}$'],
          ['Mutual induction', '$N_2\\Phi_{21} = Mi_1$, $\\varepsilon_2 = -M\\frac{di_1}{dt}$'],
          ['Coaxial solenoids', '$M = \\mu_0 n_1 n_2 A_2 l$ ($A_2$: area of the inner one); with a core, $M = \\mu_0\\mu_r n_1 n_2 A_2 l$'],
          ['Dimensions of L and M', '$[\\text{ML}^{2}\\text{T}^{-2}\\text{A}^{-2}]$']
        ],
        der: [
          { h: 'Self-inductance of a long solenoid',
            steps: [
              'Take a long solenoid of length l, area of cross-section A and n turns per unit length, carrying a current i. Neglecting the ends, the field inside is uniform: $B = \\mu_0 ni$.',
              'Flux through each turn: $\\Phi_B = BA = \\mu_0 niA$.',
              'Total number of turns $N = nl$, so the flux linkage is $N\\Phi_B = (nl)(\\mu_0 niA) = \\mu_0 n^{2}Al\\,i$.',
              'Compare with $N\\Phi_B = Li$: $L = \\mu_0 n^{2}Al$.',
              'If the solenoid is filled with a material of relative permeability $\\mu_r$, replace $\\mu_0$ by $\\mu = \\mu_0\\mu_r$: $L = \\mu_0\\mu_r n^{2}Al$.'
            ],
            res: '$L = \\mu_0 n^{2}Al$; it depends only on the turns, the size and the core, not on the current' },
          { h: 'Energy stored in an inductor',
            steps: [
              'As the current in an inductor grows from zero, the back emf $\\varepsilon = -L\\frac{di}{dt}$ opposes the growth, so the source must do work against it.',
              'In a short time dt the work done is $dW = -\\varepsilon i\\,dt = L\\frac{di}{dt}\\,i\\,dt = Li\\,di$.',
              'Total work as the current rises from 0 to i: $W = \\int_{0}^{i} Li\\,di = \\frac{1}{2}Li^{2}$.',
              'This work is stored in the magnetic field of the inductor: $U_B = \\frac{1}{2}Li^{2}$.',
              'For a long solenoid, $L = \\mu_0 n^{2}Al$ and $B = \\mu_0 ni$, so $U_B = \\frac{1}{2}\\mu_0 n^{2}Al\\,i^{2} = \\frac{B^{2}}{2\\mu_0}\\times Al$.',
              'Dividing by the volume Al of the solenoid gives the energy per unit volume: $u_B = \\frac{B^{2}}{2\\mu_0}$.'
            ],
            res: '$U_B = \\frac{1}{2}Li^{2}$ and $u_B = \\frac{B^{2}}{2\\mu_0}$' },
          { h: 'Mutual inductance of two long coaxial solenoids',
            steps: [
              'Two long solenoids of the same length l are wound one over the other on the same axis. Solenoid 1 (outer) has $n_1$ turns per unit length and area $A_1$; solenoid 2 (inner) has $n_2$ turns per unit length and area $A_2$, with $A_2 \\lt A_1$.',
              '<b>Current in solenoid 1.</b> A current $i_1$ sets up $B_1 = \\mu_0 n_1 i_1$ inside solenoid 1. This field passes through each turn of solenoid 2 over its area $A_2$.',
              'Flux linkage with solenoid 2: $N_2\\Phi_{21} = (n_2 l)(\\mu_0 n_1 i_1 A_2) = \\mu_0 n_1 n_2 A_2 l\\,i_1$. Comparing with $N_2\\Phi_{21} = M_{21}i_1$: $M_{21} = \\mu_0 n_1 n_2 A_2 l$.',
              '<b>Current in solenoid 2.</b> A current $i_2$ sets up $B_2 = \\mu_0 n_2 i_2$, but only inside solenoid 2, that is over the area $A_2$. Outside it the field is nearly zero.',
              'Flux linkage with solenoid 1: $N_1\\Phi_{12} = (n_1 l)(\\mu_0 n_2 i_2 A_2) = \\mu_0 n_1 n_2 A_2 l\\,i_2$, so $M_{12} = \\mu_0 n_1 n_2 A_2 l$.',
              'Hence $M_{12} = M_{21} = M$. If the space is filled with a material of relative permeability $\\mu_r$: $M = \\mu_0\\mu_r n_1 n_2 A_2 l$.'
            ],
            res: '$M = \\mu_0 n_1 n_2 A_2 l$, and $M_{12} = M_{21}$' }
        ],
        ex: [
          ['An air-cored solenoid has 500 turns, length 50 cm and area of cross-section 10 cm². Find its self-inductance. If the current rises steadily from 0 to 2 A in 0.01 s, find the back emf and the final energy stored.',
            '$L = \\frac{\\mu_0 N^{2}A}{l} = \\frac{4\\pi\\times10^{-7}\\times500^{2}\\times10\\times10^{-4}}{0.5} = 6.28\\times10^{-4}\\,\\text{H}$ (0.628 mH).<br>$\\varepsilon = L\\frac{di}{dt} = 6.28\\times10^{-4}\\times\\frac{2}{0.01} = 0.126\\,\\text{V}$.<br>$U = \\frac{1}{2}Li^{2} = \\frac{1}{2}\\times6.28\\times10^{-4}\\times2^{2} = 1.26\\times10^{-3}\\,\\text{J}$.<br><b>L = 0.628 mH, ε = 0.126 V, U = 1.26 mJ</b>.'],
          ['When the current in one coil rises steadily from 1 A to 5 A in 0.2 s, an emf of 40 mV is induced in a nearby coil. Find the mutual inductance, and the flux linkage with the second coil when the first carries 3 A.',
            '$\\frac{di_1}{dt} = \\frac{5 - 1}{0.2} = 20\\,\\text{A s}^{-1}$.<br>$M = \\frac{\\varepsilon_2}{di_1/dt} = \\frac{40\\times10^{-3}}{20} = 2\\times10^{-3}\\,\\text{H}$.<br>$N_2\\Phi_{21} = Mi_1 = 2\\times10^{-3}\\times3 = 6\\times10^{-3}\\,\\text{Wb}$.<br><b>M = 2 mH; flux linkage 6 × 10⁻³ Wb</b>.'],
          ['Two coaxial solenoids, each 0.5 m long, have 2000 and 3000 turns per metre. The inner one has a radius of 2 cm. Find their mutual inductance.',
            '$A_2 = \\pi r^{2} = \\pi\\times(0.02)^{2} = 1.257\\times10^{-3}\\,\\text{m}^{2}$.<br>$M = \\mu_0 n_1 n_2 A_2 l = 4\\pi\\times10^{-7}\\times2000\\times3000\\times1.257\\times10^{-3}\\times0.5$<br><b>M = 4.74 × 10⁻³ H = 4.74 mH</b>.']
        ],
        rules: [
          ['L belongs to the coil, not to the current', 'Doubling the current doubles the flux linkage, but L stays the same. Only N, A, l or the core can change L.'],
          ['$M_{12} = M_{21}$ always', 'Even for two very different coils the mutual inductance is the same both ways; the emfs differ only if the rates of change of current differ.']
        ],
        hooks: [
          ['L is electrical inertia', 'Mass resists a change of velocity; inductance resists a change of current. Even the energy looks alike: ½Li² and ½mv².'],
          ['Turns count twice', 'Double the turns on the same length: B doubles and the number of turns linked doubles, so L becomes four times.']
        ],
        mist: ['Writing L = μ₀nAl, without the square on n.', 'Using the outer area A₁ in M for coaxial solenoids: the common flux is only over the inner area A₂.', 'Dropping the minus sign in ε = −L di/dt in a derivation. In a numerical, give the size and say that the emf opposes the change.'],
        board: 'The self-inductance of a long solenoid and the mutual inductance of two coaxial solenoids are favourite 3 and 5-mark derivations, and the energy stored in an inductor is a 3-mark derivation. Part I asks the unit and dimensions of inductance. Numericals ask L from N, A, l and μr, the back emf, or M from a measured emf.',
        ask: ['1 mark: SI unit and dimensions of inductance', '3 marks: energy stored in an inductor', '3 marks: self-inductance of a long solenoid', '5 marks: mutual inductance of two long coaxial solenoids', '2 marks: factors on which mutual inductance depends'],
        lab: 'indlab'
      },
      {
        id: 'gen', icon: '⚙️', name: 'Methods of producing emf and the AC generator', sec: '4.4 and 4.5 (4.5.2 to 4.5.8)',
        idea: '<p>Faraday’s law with $\\Phi_B = BA\\cos\\theta$ shows three ways to induce an emf: change the field B, change the area A, or change the angle θ between the field and the normal. Changing B happens in a transformer. Changing A is the rod sliding on rails, and its energy balance shows that the mechanical work done becomes electrical energy. Changing θ, by turning a coil in a steady field, is how an AC generator works.</p>' +
          '<p>For a coil of N turns and area A turning with angular velocity ω, θ = ωt and the flux linkage is $NBA\\cos\\omega t$. The emf is $\\varepsilon = NBA\\omega\\sin\\omega t = \\varepsilon_m\\sin\\omega t$, a sinusoidal alternating emf of peak value $\\varepsilon_m = NBA\\omega$. It is zero when the plane of the coil is perpendicular to the field (flux largest) and largest when the plane is parallel to the field (flux zero).</p>' +
          '<p>An <b>AC generator (alternator)</b> changes mechanical energy into electrical energy on this principle. Its two main parts are the <b>stator</b> (the fixed part, carrying the armature windings) and the <b>rotor</b> (the turning part, carrying the field magnets, fed with DC). Power-station alternators use a stationary armature and a rotating field because:</p>' +
          '<ul><li>the output is taken straight from fixed terminals, with no sliding contacts carrying the large current;</li><li>a fixed armature is easier to insulate for very high voltages;</li><li>only a small, low-voltage DC needs to reach the rotor, through two slip rings;</li><li>a fixed armature winding can be built more rigidly, so it stands up to the large mechanical forces better.</li></ul>' +
          '<p>A <b>single-phase</b> alternator has one armature winding and gives one alternating emf. A <b>three-phase</b> alternator has three separate windings placed 120° apart, giving three emfs of the same size and frequency, each 120° behind the one before. For the same size of machine, a three-phase alternator gives more power, costs less per unit of power, and its power is cheaper to transmit.</p>',
        fig: FIG_GEN, cap: 'Left: the normal to the coil makes an angle θ = ωt with B. Right: the emf this produces, ε = NBAω sin ωt.',
        f: [
          ['Changing B', '$\\varepsilon = -NA\\cos\\theta\\,\\frac{dB}{dt}$ (A and θ fixed)'],
          ['Changing A (rod on rails)', '$\\varepsilon = Blv$; power to move the rod $= \\frac{B^{2}l^{2}v^{2}}{R}$ = Joule heat per second'],
          ['Changing θ (turning coil)', '$\\varepsilon = NBA\\omega\\sin\\omega t$; $\\varepsilon_m = NBA\\omega$'],
          ['Angular velocity', '$\\omega = 2\\pi f$; for a speed in rpm, $\\omega = \\frac{2\\pi\\times\\text{rpm}}{60}$'],
          ['Three-phase emfs', '$e_1 = E_m\\sin\\omega t$, $e_2 = E_m\\sin(\\omega t - \\frac{2\\pi}{3})$, $e_3 = E_m\\sin(\\omega t - \\frac{4\\pi}{3})$'],
          ['Stator and rotor', 'stator: fixed, carries the armature windings; rotor: turns, carries the field magnets']
        ],
        der: [
          { h: 'Emf by changing the area, and conservation of energy',
            steps: [
              'A conducting rod PQ of length l slides with constant velocity v on two parallel rails joined by a resistance R. A uniform field B is perpendicular to the plane of the rails. When the rod is a distance x from the closed end, the area of the loop is lx.',
              'Flux through the loop: $\\Phi_B = Blx$. Induced emf: $\\varepsilon = -\\frac{d\\Phi_B}{dt} = -Bl\\frac{dx}{dt} = -Blv$; its size is Blv.',
              'Induced current: $i = \\frac{Blv}{R}$.',
              'The rod carries this current in the field, so it feels a force $F = Bil = \\frac{B^{2}l^{2}v}{R}$ opposite to v (Lenz’s law).',
              'To keep v constant an equal outside force must act. Mechanical power supplied: $P = Fv = \\frac{B^{2}l^{2}v^{2}}{R}$.',
              'Heat produced per second in the circuit: $i^{2}R = \\left(\\frac{Blv}{R}\\right)^{2}R = \\frac{B^{2}l^{2}v^{2}}{R}$.',
              'The two are equal: the mechanical energy put in becomes electrical energy, which becomes heat. Energy is conserved.'
            ],
            res: '$\\varepsilon = Blv$; mechanical power $\\frac{B^{2}l^{2}v^{2}}{R}$ = Joule heat per second' },
          { h: 'Emf of a coil turning in a uniform field: $\\varepsilon = \\varepsilon_m\\sin\\omega t$',
            steps: [
              'A coil of N turns, each of area A, turns with uniform angular velocity ω about an axis perpendicular to a uniform field B. At t = 0 the plane of the coil is perpendicular to B, so its normal is along B.',
              'At time t the normal has turned through θ = ωt. Flux linkage: $N\\Phi_B = NBA\\cos\\omega t$.',
              'By Faraday’s law: $\\varepsilon = -\\frac{d}{dt}(NBA\\cos\\omega t) = NBA\\omega\\sin\\omega t$.',
              'The emf is largest when $\\sin\\omega t = 1$, that is when the plane of the coil is parallel to B: $\\varepsilon_m = NBA\\omega$. So $\\varepsilon = \\varepsilon_m\\sin\\omega t$.',
              'Through a load R the current is $i = \\frac{\\varepsilon_m}{R}\\sin\\omega t = I_m\\sin\\omega t$. The emf and current reverse every half turn: an alternating emf of frequency $f = \\frac{\\omega}{2\\pi}$.'
            ],
            res: '$\\varepsilon = NBA\\omega\\sin\\omega t$, with peak $\\varepsilon_m = NBA\\omega$' }
        ],
        ex: [
          ['A coil of 100 turns, each of area 0.02 m², turns at 3000 rpm in a uniform field of 0.5 T. Find the peak emf, and the emf at the instant the plane of the coil makes 60° with the field.',
            '$\\omega = \\frac{2\\pi\\times3000}{60} = 100\\pi = 314.2\\,\\text{rad s}^{-1}$.<br>$\\varepsilon_m = NBA\\omega = 100\\times0.5\\times0.02\\times314.2 = 314.2\\,\\text{V}$.<br>Plane at 60° to B means the normal is at θ = 30° to B: $\\varepsilon = \\varepsilon_m\\sin 30^{\\circ} = 314.2\\times0.5$.<br><b>Peak 314 V; at that instant 157 V</b>.'],
          ['A coil of 50 turns and area 40 cm² has its normal along a field that rises steadily from 0.1 T to 0.5 T in 0.02 s. Find the emf.',
            '$\\varepsilon = NA\\frac{\\Delta B}{\\Delta t} = 50\\times40\\times10^{-4}\\times\\frac{0.5 - 0.1}{0.02} = 50\\times4\\times10^{-3}\\times20$<br><b>ε = 4 V</b> (B changes; A and θ stay fixed).'],
          ['In a three-phase alternator the first emf is $e_1 = E_m\\sin\\omega t$. Find all three emfs at the instant ωt = 90° and add them.',
            '$e_1 = E_m\\sin 90^{\\circ} = E_m$.<br>$e_2 = E_m\\sin(90^{\\circ} - 120^{\\circ}) = E_m\\sin(-30^{\\circ}) = -\\frac{E_m}{2}$.<br>$e_3 = E_m\\sin(90^{\\circ} - 240^{\\circ}) = E_m\\sin(-150^{\\circ}) = -\\frac{E_m}{2}$.<br>Sum $= E_m - \\frac{E_m}{2} - \\frac{E_m}{2} =$ <b>0</b>, as it is at every instant.']
        ],
        rules: [
          ['Zero flux, largest emf', 'In a turning coil the emf is largest when the flux is zero (plane parallel to B) and zero when the flux is largest. The emf follows the rate of change of flux, not the flux.'],
          ['Faster turning gives more, and faster', 'Doubling ω doubles the peak emf (NBAω) and also doubles the frequency.']
        ],
        hooks: [
          ['Stator stays, rotor rotates', 'In big alternators the heavy, high-voltage armature stays still; only the light, low-voltage field winding turns.'],
          ['Three phases, 120° apart', 'Three windings, three emfs, each a third of a turn behind the last; at any instant they add to zero.']
        ],
        mist: ['Writing ε<sub>m</sub> = NBAf instead of NBAω (the 2π is lost).', 'Using the speed in rpm directly as ω: convert with ω = 2π × rpm/60.', 'Saying the emf is largest when the plane of the coil is perpendicular to the field.'],
        board: 'The turning coil derivation $\\varepsilon = NBA\\omega\\sin\\omega t$ is a 3-mark favourite and the heart of the 5-mark AC generator answer (principle, construction, working). The advantages of the stationary armature and of three-phase alternators come for 2 or 3 marks, and the sliding rod energy balance is a 3-mark "show that energy is conserved".',
        ask: ['3 marks: emf of a coil turning in a uniform field', '5 marks: single-phase AC generator', '3 marks: advantages of a stationary armature and rotating field', '2 marks: advantages of a three-phase alternator', '3 marks: energy conservation for a rod sliding on rails'],
        lab: 'genlab'
      },
      {
        id: 'trans', icon: '🔌', name: 'Transformer and long distance transmission', sec: '4.6 (4.6.1 to 4.6.3)',
        idea: '<p>A <b>transformer</b> changes an alternating voltage from one value to another at the same frequency. It works on <b>mutual induction</b>. Two coils, the primary and the secondary, are wound on a laminated soft iron core, which carries nearly all the flux of one coil through the other. A <b>step-up</b> transformer has more turns on the secondary ($N_s \\gt N_p$); a <b>step-down</b> transformer has fewer.</p>' +
          '<p>The alternating current in the primary sets up an alternating flux in the core. The same flux links every turn of both coils, so the emf per turn is the same in both and $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = K$, the transformation ratio. In an ideal transformer, power in = power out, $V_pI_p = V_sI_s$, so the current changes the opposite way: $\\frac{I_p}{I_s} = \\frac{N_s}{N_p}$. A transformer does not work on steady DC: a steady current makes a steady flux, and a steady flux induces nothing.</p>' +
          '<p>Real transformers lose a little energy through <b>core loss</b> (hysteresis and eddy currents), <b>copper loss</b> ($I^{2}R$ heating of the windings) and <b>flux leakage</b>. The efficiency $\\eta = \\frac{\\text{output power}}{\\text{input power}}\\times100\\%$ of a good transformer is above 90%. Transformers make long distance transmission possible: power is sent at a very high voltage and a small current, so the line loss $I^{2}R$ is small, and is stepped down near the users.</p>',
        fig: FIG_TRANS, cap: 'The alternating flux in the laminated core links both coils. The secondary here has more turns, so this is a step-up transformer.',
        f: [
          ['Principle', 'mutual induction between two coils on a common core'],
          ['Transformation ratio', '$K = \\frac{V_s}{V_p} = \\frac{N_s}{N_p}$; step-up: K greater than 1; step-down: K less than 1'],
          ['Ideal transformer', '$V_pI_p = V_sI_s$, so $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$'],
          ['Efficiency', '$\\eta = \\frac{V_sI_s}{V_pI_p}\\times100\\%$'],
          ['Losses and cures', 'hysteresis: silicon steel core; eddy currents: laminated core; copper loss: thick wires; flux leakage: coils wound one over the other'],
          ['Line loss', '$P_{\\text{loss}} = I^{2}R$ with $I = \\frac{P}{V}$; ten times the voltage gives one hundredth of the loss']
        ],
        der: [
          { h: 'Transformation ratio of a transformer',
            steps: [
              'An alternating voltage $V_p$ is applied to the primary of $N_p$ turns. The current sets up an alternating flux in the core. Let $\\Phi_B$ be the flux through each turn at an instant; with no leakage, it is the same for every turn of both coils.',
              'Emf induced in the primary by this flux (self-induction): $\\varepsilon_p = -N_p\\frac{d\\Phi_B}{dt}$. With negligible resistance, the applied voltage balances this back emf, so $V_p = N_p\\frac{d\\Phi_B}{dt}$ in size.',
              'Emf induced in the secondary (mutual induction): $\\varepsilon_s = -N_s\\frac{d\\Phi_B}{dt}$, and on open circuit $V_s = N_s\\frac{d\\Phi_B}{dt}$ in size.',
              'Divide the two: $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = K$.',
              'In an ideal transformer there is no loss, so input power = output power: $V_pI_p = V_sI_s$, which gives $\\frac{V_s}{V_p} = \\frac{I_p}{I_s}$.'
            ],
            res: '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = K$: the voltage goes up by the same factor that the current goes down' }
        ],
        ex: [
          ['A step-down transformer changes 230 V to 11.5 V. Its primary has 1000 turns. Find the number of turns in the secondary, and the primary current when the secondary gives 2 A (ideal transformer).',
            '$N_s = N_p\\frac{V_s}{V_p} = 1000\\times\\frac{11.5}{230} = 50$ turns.<br>$I_p = I_s\\frac{V_s}{V_p} = 2\\times\\frac{11.5}{230} = 0.1\\,\\text{A}$.<br><b>50 turns; 0.1 A</b> (K = 0.05).'],
          ['A transformer takes 2.5 A from 230 V mains and delivers 12 A at 46 V. Find its efficiency.',
            'Input power $= V_pI_p = 230\\times2.5 = 575\\,\\text{W}$. Output power $= V_sI_s = 46\\times12 = 552\\,\\text{W}$.<br>$\\eta = \\frac{552}{575}\\times100\\%$<br><b>η = 96%</b>; the other 23 W are lost as heat.'],
          ['1 MW of power is sent through lines of total resistance 10 Ω. Find the power lost when it is sent at 20 kV and at 200 kV.',
            'At 20 kV: $I = \\frac{P}{V} = \\frac{10^{6}}{2\\times10^{4}} = 50\\,\\text{A}$; loss $= I^{2}R = 50^{2}\\times10 = 25\\,\\text{kW}$ (2.5%).<br>At 200 kV: $I = 5\\,\\text{A}$; loss $= 5^{2}\\times10 = 250\\,\\text{W}$ (0.025%).<br><b>25 kW and 250 W</b>: ten times the voltage, one hundredth of the loss.']
        ],
        rules: [
          ['A transformer changes V and I, never the power or the frequency', 'A step-up transformer gives more volts but fewer amperes; it can never give out more power than it takes in.'],
          ['No DC', 'On a steady DC supply there is no output, and the primary (low resistance) may draw a large current and burn.']
        ],
        hooks: [
          ['More turns, more volts, fewer amps', 'Turns ratio = voltage ratio = the current ratio turned upside down.'],
          ['Four losses, four cures', 'Hysteresis: silicon steel. Eddy currents: laminations. Copper: thick wire. Leakage: one coil wound over the other.']
        ],
        mist: ['Writing I<sub>s</sub>/I<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub> (the current ratio is the inverse).', 'Saying laminations reduce hysteresis loss.', 'Saying high-voltage transmission cuts the loss because the line resistance falls: it is the current that falls.'],
        board: 'A 5-mark question asks the principle, construction and working of a transformer with the derivation of the ratio. Energy losses and their remedies (3 marks), efficiency (2 marks) and why AC is sent at high voltage (3 marks) are frequent. Numericals use the turns ratio, the current ratio and efficiency.',
        ask: ['5 marks: principle, construction and working of a transformer', '3 marks: energy losses in a transformer', '2 marks: efficiency of a transformer', '3 marks: advantage of AC in long distance transmission', '1 mark: why a transformer does not work on DC'],
        lab: 'genlab'
      },
      {
        id: 'acval', icon: '〰️', name: 'Alternating current: mean value, rms value and phasors', sec: '4.7 (4.7.1 to 4.7.3, phasors)',
        idea: '<p>An alternating voltage changes its size all the time and reverses its direction at regular intervals. A sinusoidal voltage is written $v = V_m\\sin\\omega t$, where $V_m$ is the peak value (amplitude), $\\omega = 2\\pi f$ the angular frequency, f the frequency and $T = 1/f$ the period. Household supply in India is 230 V (rms) at 50 Hz.</p>' +
          '<p>The current is positive for half the time and negative for the other half, so its average over a full cycle is zero. Two other averages are used:</p>' +
          '<ul><li><b>Mean (average) value:</b> the average over one half cycle, $I_{av} = \\frac{2I_m}{\\pi} = 0.637\\,I_m$.</li>' +
          '<li><b>RMS (effective) value:</b> the square root of the mean of $i^{2}$ over a full cycle, $I_{rms} = \\frac{I_m}{\\sqrt{2}} = 0.707\\,I_m$. It is the steady current that would produce the same heat in a resistor in the same time. AC ammeters and voltmeters read rms values.</li></ul>' +
          '<p>A <b>phasor</b> is a vector that rotates anticlockwise about the origin with angular velocity ω. Its length is the peak value and its projection on the y-axis gives the instantaneous value. A <b>phasor diagram</b> shows the voltage and current phasors together, so the phase difference between them can be seen at a glance.</p>',
        fig: FIG_WAVE, cap: 'The rotating phasor (left) traces the sine wave (right). The rms line sits at 0.707 of the peak.',
        f: [
          ['Sinusoidal AC', '$v = V_m\\sin\\omega t$, $i = I_m\\sin\\omega t$; $\\omega = 2\\pi f = \\frac{2\\pi}{T}$'],
          ['Mean value (half cycle)', '$I_{av} = \\frac{2I_m}{\\pi} = 0.637\\,I_m$; over a full cycle the mean is zero'],
          ['RMS value', '$I_{rms} = \\frac{I_m}{\\sqrt{2}} = 0.707\\,I_m$; $V_{rms} = 0.707\\,V_m$'],
          ['Indian mains', '$V_{rms} = 230\\,\\text{V}$, so $V_m = \\sqrt{2}\\times230 \\approx 325\\,\\text{V}$; f = 50 Hz, T = 0.02 s'],
          ['Phasor', 'a rotating vector: length = peak value, angle = ωt, projection on the y-axis = instantaneous value']
        ],
        der: [
          { h: 'Mean (average) value of AC',
            steps: [
              'Take $i = I_m\\sin\\omega t = I_m\\sin\\theta$ with θ = ωt. Over a full cycle the positive and negative halves cancel, so average over one half cycle, from θ = 0 to π.',
              '$I_{av} = \\frac{1}{\\pi}\\int_{0}^{\\pi} I_m\\sin\\theta\\,d\\theta = \\frac{I_m}{\\pi}\\left[-\\cos\\theta\\right]_{0}^{\\pi}$.',
              '$= \\frac{I_m}{\\pi}\\left[-\\cos\\pi + \\cos 0\\right] = \\frac{I_m}{\\pi}(1 + 1) = \\frac{2I_m}{\\pi}$.',
              '$I_{av} = 0.637\\,I_m$. In the same way, $V_{av} = 0.637\\,V_m$.'
            ],
            res: '$I_{av} = \\frac{2I_m}{\\pi} = 0.637\\,I_m$' },
          { h: 'RMS (effective) value of AC',
            steps: [
              'Square the current: $i^{2} = I_m^{2}\\sin^{2}\\theta$, which is never negative.',
              'Mean of $i^{2}$ over one full cycle: $\\frac{1}{2\\pi}\\int_{0}^{2\\pi} I_m^{2}\\sin^{2}\\theta\\,d\\theta$.',
              'Use $\\sin^{2}\\theta = \\frac{1 - \\cos 2\\theta}{2}$: the mean is $\\frac{I_m^{2}}{2\\pi}\\left[\\frac{\\theta}{2} - \\frac{\\sin 2\\theta}{4}\\right]_{0}^{2\\pi} = \\frac{I_m^{2}}{2\\pi}\\times\\pi = \\frac{I_m^{2}}{2}$.',
              'Take the square root: $I_{rms} = \\sqrt{\\frac{I_m^{2}}{2}} = \\frac{I_m}{\\sqrt{2}}$.',
              'So $I_{rms} = 0.707\\,I_m$, and in the same way $V_{rms} = 0.707\\,V_m$.'
            ],
            res: '$I_{rms} = \\frac{I_m}{\\sqrt{2}} = 0.707\\,I_m$' }
        ],
        ex: [
          ['An alternating voltage is v = 325 sin 100πt volt. Find the peak value, the rms value, the frequency, the period and the mean value over a half cycle.',
            '$V_m = 325\\,\\text{V}$; $V_{rms} = \\frac{325}{\\sqrt{2}} = 229.8 \\approx 230\\,\\text{V}$.<br>$\\omega = 100\\pi = 2\\pi f$, so $f = 50\\,\\text{Hz}$ and $T = \\frac{1}{50} = 0.02\\,\\text{s}$.<br>$V_{av} = 0.637\\times325 = 207\\,\\text{V}$.<br><b>325 V, 230 V, 50 Hz, 0.02 s, 207 V</b>.'],
          ['A current is i = 10 sin 100πt ampere. Find its value at t = 1/600 s, and the first instant at which it reaches its peak.',
            'At $t = \\frac{1}{600}\\,\\text{s}$: $\\omega t = \\frac{100\\pi}{600} = \\frac{\\pi}{6}$, so $i = 10\\sin 30^{\\circ} = 5\\,\\text{A}$.<br>Peak when $100\\pi t = \\frac{\\pi}{2}$: $t = \\frac{1}{200}\\,\\text{s} = 5\\,\\text{ms}$.<br><b>5 A; 5 ms</b>.'],
          ['An alternating current of peak value 5 A flows through a 10 Ω resistor. Find the average power turned into heat.',
            '$I_{rms} = \\frac{5}{\\sqrt{2}}\\,\\text{A}$, so $I_{rms}^{2} = 12.5\\,\\text{A}^{2}$.<br>$P = I_{rms}^{2}R = 12.5\\times10$<br><b>P = 125 W</b> (not $I_m^{2}R$ = 250 W).']
        ],
        rules: [
          ['Meters read rms', 'When a question says "a 230 V supply" or "an ammeter reads 2 A", those are rms values. Multiply by √2 for the peak.'],
          ['The mean is over a half cycle', 'Over a full cycle the mean of a sine wave is zero; the factor 0.637 is for one half cycle.']
        ],
        hooks: [
          ['0.637, then 0.707, then 1', 'Mean, rms, peak: always in this order for a sine wave, av below rms below peak.'],
          ['Phasor = clock hand', 'A hand of length V<sub>m</sub> turning anticlockwise; its height above the centre is v at that instant.']
        ],
        mist: ['Writing I<sub>rms</sub> = I<sub>m</sub>/2.', 'Taking ω as the frequency: ω = 2πf, so ω = 314 rad s⁻¹ means f = 50 Hz.', 'Putting the rms value where the instantaneous value i = I<sub>m</sub> sin ωt is needed.'],
        board: 'The mean and rms derivations are 3-mark questions. Part I asks the relation between the rms and peak values and what an AC voltmeter reads. Numericals give an equation such as v = 311 sin 314t and ask the peak and rms values, frequency, period and the value at an instant.',
        ask: ['1 mark: rms value in terms of the peak value', '3 marks: derive the mean value of AC', '3 marks: derive the rms value of AC', '2 marks: what is a phasor?', '3 marks: numerical from v = V<sub>m</sub> sin ωt'],
        lab: 'genlab'
      },
      {
        id: 'rlc1', icon: '🧭', name: 'AC through a pure resistor, inductor and capacitor', sec: '4.7.4 to 4.7.6',
        idea: '<p>Apply $v = V_m\\sin\\omega t$ to each element on its own and use Kirchhoff’s loop rule.</p>' +
          '<ul><li><b>Pure resistor:</b> $i = \\frac{V_m}{R}\\sin\\omega t$. Current and voltage are <b>in phase</b>. R does not depend on the frequency.</li>' +
          '<li><b>Pure inductor:</b> the source voltage balances the back emf, so $V_m\\sin\\omega t = L\\frac{di}{dt}$, which gives $i = I_m\\sin(\\omega t - \\pi/2)$ with $I_m = \\frac{V_m}{\\omega L}$. The current <b>lags</b> the voltage by π/2. The opposition $X_L = \\omega L = 2\\pi fL$ is the <b>inductive reactance</b>. It rises with frequency and is zero for DC, so an inductor lets DC through but opposes AC.</li>' +
          '<li><b>Pure capacitor:</b> $q = CV_m\\sin\\omega t$ and $i = \\frac{dq}{dt}$ give $i = I_m\\sin(\\omega t + \\pi/2)$ with $I_m = \\frac{V_m}{1/\\omega C}$. The current <b>leads</b> the voltage by π/2. The <b>capacitive reactance</b> $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}$ falls as the frequency rises and is infinite for DC, so a capacitor blocks DC but lets AC through.</li></ul>' +
          '<p>Reactance is measured in ohm, like resistance, but a pure inductor or capacitor takes no average power: it stores energy for a quarter cycle and gives it back in the next.</p>',
        fig: FIG_PH, cap: 'Phasor diagrams with the voltage along the x-axis: in phase for R, current a quarter turn behind for L, a quarter turn ahead for C.',
        f: [
          ['Pure R', '$i = I_m\\sin\\omega t$, $I_m = \\frac{V_m}{R}$: in phase'],
          ['Pure L', '$i = I_m\\sin(\\omega t - \\frac{\\pi}{2})$, $I_m = \\frac{V_m}{X_L}$: current lags by π/2'],
          ['Inductive reactance', '$X_L = \\omega L = 2\\pi fL$ (Ω); $X_L \\propto f$'],
          ['Pure C', '$i = I_m\\sin(\\omega t + \\frac{\\pi}{2})$, $I_m = \\frac{V_m}{X_C}$: current leads by π/2'],
          ['Capacitive reactance', '$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}$ (Ω); $X_C \\propto \\frac{1}{f}$'],
          ['For steady DC (f = 0)', '$X_L = 0$, so an inductor passes DC; $X_C$ is infinite, so a capacitor blocks DC']
        ],
        der: [
          { h: 'AC through a pure resistor',
            steps: [
              'A source $v = V_m\\sin\\omega t$ is connected across a resistor R. The voltage drop across R is $V_R = iR$.',
              'Kirchhoff’s loop rule: $v - V_R = 0$, so $V_m\\sin\\omega t = iR$.',
              '$i = \\frac{V_m}{R}\\sin\\omega t = I_m\\sin\\omega t$, where $I_m = \\frac{V_m}{R}$.',
              'v and i are both $\\sin\\omega t$ with no phase difference: they pass through zero and reach their peaks together. In the phasor diagram they lie along the same line.'
            ],
            res: '$i = I_m\\sin\\omega t$: voltage and current are in phase' },
          { h: 'AC through a pure inductor: inductive reactance',
            steps: [
              'A source $v = V_m\\sin\\omega t$ is connected across a pure inductor L (no resistance). The changing current induces a back emf $\\varepsilon = -L\\frac{di}{dt}$.',
              'Loop rule: $v + \\varepsilon = 0$, so $V_m\\sin\\omega t = L\\frac{di}{dt}$, that is $di = \\frac{V_m}{L}\\sin\\omega t\\,dt$.',
              'Integrate: $i = \\frac{V_m}{L}\\int\\sin\\omega t\\,dt = \\frac{V_m}{\\omega L}(-\\cos\\omega t)$; the constant of integration is zero, as there is no steady current.',
              'Since $-\\cos\\omega t = \\sin(\\omega t - \\frac{\\pi}{2})$: $i = I_m\\sin(\\omega t - \\frac{\\pi}{2})$, where $I_m = \\frac{V_m}{\\omega L}$.',
              'Comparing with $I_m = \\frac{V_m}{R}$, the inductor offers an opposition $X_L = \\omega L = 2\\pi fL$, the inductive reactance. The current lags the voltage by π/2.'
            ],
            res: '$i = \\frac{V_m}{X_L}\\sin(\\omega t - \\frac{\\pi}{2})$ with $X_L = \\omega L$: the current lags by π/2' },
          { h: 'AC through a pure capacitor: capacitive reactance',
            steps: [
              'A source $v = V_m\\sin\\omega t$ is connected across a capacitor C. If q is the charge on it at time t, the voltage across it is $\\frac{q}{C}$.',
              'Loop rule: $v - \\frac{q}{C} = 0$, so $q = CV_m\\sin\\omega t$.',
              'Current: $i = \\frac{dq}{dt} = CV_m\\omega\\cos\\omega t = \\frac{V_m}{1/\\omega C}\\cos\\omega t$.',
              'Since $\\cos\\omega t = \\sin(\\omega t + \\frac{\\pi}{2})$: $i = I_m\\sin(\\omega t + \\frac{\\pi}{2})$, where $I_m = \\frac{V_m}{1/\\omega C}$.',
              'The capacitor offers an opposition $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}$, the capacitive reactance. The current leads the voltage by π/2.'
            ],
            res: '$i = \\frac{V_m}{X_C}\\sin(\\omega t + \\frac{\\pi}{2})$ with $X_C = \\frac{1}{\\omega C}$: the current leads by π/2' }
        ],
        ex: [
          ['A coil of inductance 0.2 H and negligible resistance is connected to a 230 V, 50 Hz supply. Find its reactance and the rms current. What happens to the current at 100 Hz?',
            '$X_L = 2\\pi fL = 2\\pi\\times50\\times0.2 = 62.83\\,\\Omega$.<br>$I_{rms} = \\frac{V_{rms}}{X_L} = \\frac{230}{62.83} = 3.66\\,\\text{A}$.<br>At 100 Hz, $X_L = 125.7\\,\\Omega$ and the current halves to 1.83 A.<br><b>62.8 Ω; 3.66 A; 1.83 A</b>.'],
          ['A 50 µF capacitor is connected to a 230 V, 50 Hz supply. Find its reactance, the rms current and the peak current.',
            '$X_C = \\frac{1}{2\\pi fC} = \\frac{1}{2\\pi\\times50\\times50\\times10^{-6}} = 63.66\\,\\Omega$.<br>$I_{rms} = \\frac{230}{63.66} = 3.61\\,\\text{A}$; $I_m = \\sqrt{2}\\times3.61 = 5.11\\,\\text{A}$.<br><b>63.7 Ω; 3.61 A; 5.11 A</b>.'],
          ['At what frequency does a 0.1 H inductor have a reactance of 100 Ω?',
            '$X_L = 2\\pi fL$, so $f = \\frac{X_L}{2\\pi L} = \\frac{100}{2\\pi\\times0.1}$<br><b>f = 159.2 Hz</b>.']
        ],
        rules: [
          ['L passes low frequencies, C passes high ones', 'X<sub>L</sub> rises with f and X<sub>C</sub> falls with f. At very high frequency an inductor nearly blocks the current and a capacitor nearly shorts.'],
          ['Exactly 90° only for pure elements', 'A real coil has some resistance, so the current in it lags by less than 90°.']
        ],
        hooks: [
          ['ELI the ICE man', 'In an inductor (L), E (voltage) comes before I: the current lags. In a capacitor (C), I comes before E: the current leads.'],
          ['Reactance is resistance that depends on f', 'X<sub>L</sub> = 2πfL grows with f; X<sub>C</sub> = 1/(2πfC) shrinks with f; both are in ohm.']
        ],
        mist: ['Writing X<sub>C</sub> = 2πfC (it is the reciprocal).', 'Forgetting to change µF and mH into F and H.', 'Saying that a fully charged capacitor lets DC through.'],
        board: 'Each of the three single-element circuits is a 3-mark derivation: equations for v and i, the phase relation and the reactance, with a phasor diagram. Part I asks which element makes the current lead or lag and what happens to $X_L$ or $X_C$ for DC. Short numericals ask a reactance or an rms current.',
        ask: ['3 marks: AC through a pure inductor', '3 marks: AC through a pure capacitor', '1 mark: unit of reactance', '2 marks: why a capacitor blocks DC', '2 marks: find X<sub>L</sub> or X<sub>C</sub>'],
        lab: 'phasesort'
      },
      {
        id: 'rlc', icon: '📻', name: 'Series RLC circuit, resonance and Q factor', sec: '4.7.7 to 4.7.9',
        idea: '<p>In a series RLC circuit the same current flows through R, L and C. Take the current phasor as the reference. Then $V_R$ is in phase with it, $V_L$ leads it by π/2 and $V_C$ lags it by π/2. $V_L$ and $V_C$ point in opposite directions, so the net reactive voltage is $V_L - V_C$, and the supply voltage is the phasor sum $V_m = \\sqrt{V_R^{2} + (V_L - V_C)^{2}}$.</p>' +
          '<p>Dividing by $I_m$ gives the <b>impedance</b> $Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$, the total opposition to AC, and the phase angle $\\tan\\phi = \\frac{X_L - X_C}{R}$. If $X_L \\gt X_C$ the circuit is inductive and the current lags the voltage by φ. If $X_C \\gt X_L$ it is capacitive and the current leads. If $X_L = X_C$ it behaves as a pure resistor.</p>' +
          '<p>That last case is <b>resonance</b>. It happens at $\\omega_r = \\frac{1}{\\sqrt{LC}}$, that is $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$. Z is then smallest (Z = R) and the current largest (I = V/R). The tuning circuit of a radio or TV uses this: turning the tuning capacitor changes $f_r$ until it matches the wanted station. The <b>Q factor</b> tells how much the voltage across L (or C) is magnified at resonance: $Q = \\frac{V_L}{V} = \\frac{\\omega_rL}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$. A small R gives a high Q and a tall, sharp resonance curve.</p>',
        fig: FIG_RLC, cap: 'With the current as reference, V<sub>L</sub> points up and V<sub>C</sub> down; their difference and V<sub>R</sub> add to give the supply voltage V<sub>m</sub> at angle φ.',
        f: [
          ['Impedance', '$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$; $I_m = \\frac{V_m}{Z}$, $I_{rms} = \\frac{V_{rms}}{Z}$'],
          ['Phase angle', '$\\tan\\phi = \\frac{X_L - X_C}{R} = \\frac{V_L - V_C}{V_R}$'],
          ['Nature of the circuit', 'X<sub>L</sub> greater than X<sub>C</sub>: inductive, current lags; X<sub>C</sub> greater than X<sub>L</sub>: capacitive, current leads; X<sub>L</sub> = X<sub>C</sub>: resistive, in phase'],
          ['Resonant frequency', '$\\omega_r = \\frac{1}{\\sqrt{LC}}$, $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$'],
          ['At resonance', 'Z = R (least), I = V/R (largest), φ = 0; $V_L$ and $V_C$ are equal and opposite'],
          ['Q factor', '$Q = \\frac{\\omega_rL}{R} = \\frac{1}{\\omega_rCR} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$ (a pure number)']
        ],
        der: [
          { h: 'Impedance and phase angle of a series RLC circuit',
            steps: [
              'R, L and C are in series with a source $v = V_m\\sin\\omega t$, so the same current flows through all three. Let $V_R = I_mR$, $V_L = I_mX_L$ and $V_C = I_mX_C$ be the peak voltages across them.',
              'Draw the current phasor $I_m$ along the x-axis as the reference. $V_R$ is in phase with it (along x), $V_L$ leads it by π/2 (along +y) and $V_C$ lags it by π/2 (along −y). (Draw the phasor diagram here.)',
              'Taking $V_L \\gt V_C$, the net voltage along y is $V_L - V_C$. The resultant is the source voltage: $V_m = \\sqrt{V_R^{2} + (V_L - V_C)^{2}}$.',
              'Substitute: $V_m = \\sqrt{(I_mR)^{2} + (I_mX_L - I_mX_C)^{2}} = I_m\\sqrt{R^{2} + (X_L - X_C)^{2}}$.',
              'So $I_m = \\frac{V_m}{Z}$, where $Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$ is the impedance (unit ohm).',
              'The angle φ between $V_m$ and $I_m$ is the phase angle: $\\tan\\phi = \\frac{V_L - V_C}{V_R} = \\frac{X_L - X_C}{R}$. Here the voltage leads the current by φ, so $i = I_m\\sin(\\omega t - \\phi)$.',
              'If $X_C \\gt X_L$ the current leads the voltage by φ, $i = I_m\\sin(\\omega t + \\phi)$; if $X_L = X_C$, φ = 0 and the circuit is purely resistive.'
            ],
            res: '$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$ and $\\tan\\phi = \\frac{X_L - X_C}{R}$' },
          { h: 'Resonance in a series RLC circuit',
            steps: [
              'The current is $I = \\frac{V}{Z}$ with $Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$. As the source frequency rises, $X_L = \\omega L$ rises and $X_C = \\frac{1}{\\omega C}$ falls.',
              'At one frequency they become equal: $X_L = X_C$, that is $\\omega_rL = \\frac{1}{\\omega_rC}$.',
              'So $\\omega_r^{2} = \\frac{1}{LC}$, giving $\\omega_r = \\frac{1}{\\sqrt{LC}}$ and $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$.',
              'At this frequency Z = R, its least value, so the current $I = \\frac{V}{R}$ is the largest, and it is in phase with the voltage.',
              'Below $f_r$ the circuit is capacitive; above $f_r$ it is inductive. A graph of current against frequency rises to a peak at $f_r$ (the resonance curve); the smaller R, the taller and sharper the peak.'
            ],
            res: '$f_r = \\frac{1}{2\\pi\\sqrt{LC}}$; at resonance Z = R and the current is largest' },
          { h: 'Q factor of a series resonant circuit',
            steps: [
              'At resonance the current is largest, $I_m = \\frac{V_m}{R}$, so the voltages across L and C, $I_mX_L$ and $I_mX_C$, can be much larger than the supply voltage. Being equal and opposite, they cancel each other.',
              'The Q factor is the ratio of the voltage across L (or C) at resonance to the applied voltage: $Q = \\frac{I_mX_L}{I_mR} = \\frac{\\omega_rL}{R}$.',
              'Put $\\omega_r = \\frac{1}{\\sqrt{LC}}$: $Q = \\frac{L}{R\\sqrt{LC}} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.',
              'Using the capacitor instead gives the same value: $Q = \\frac{1}{\\omega_rCR}$.',
              'Q has no unit. A high Q (small R) means a sharp resonance, which lets a receiver pick one station out of many close ones.'
            ],
            res: '$Q = \\frac{\\omega_rL}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$' }
        ],
        ex: [
          ['A series circuit has R = 30 Ω, X<sub>L</sub> = 80 Ω and X<sub>C</sub> = 40 Ω, on a 100 V (rms) supply. Find Z, the current, the phase angle and the voltage across each element.',
            '$Z = \\sqrt{30^{2} + (80 - 40)^{2}} = \\sqrt{900 + 1600} = 50\\,\\Omega$.<br>$I = \\frac{100}{50} = 2\\,\\text{A}$.<br>$\\tan\\phi = \\frac{40}{30} = 1.333$, so $\\phi = 53.1^{\\circ}$; inductive, the current lags.<br>$V_R = 60\\,\\text{V}$, $V_L = 160\\,\\text{V}$, $V_C = 80\\,\\text{V}$. Check: $\\sqrt{60^{2} + (160 - 80)^{2}} = 100\\,\\text{V}$.<br><b>50 Ω, 2 A, 53.1° lag</b>; note that $V_L$ is more than the supply voltage.'],
          ['A 100 mH inductor, a 10 µF capacitor and a 10 Ω resistor are in series across a 20 V (rms) variable-frequency source. Find the resonant frequency, the current at resonance, the Q factor and the voltage across L at resonance.',
            '$f_r = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{0.1\\times10^{-5}}} = \\frac{1}{2\\pi\\times10^{-3}} = 159.2\\,\\text{Hz}$.<br>$I = \\frac{V}{R} = \\frac{20}{10} = 2\\,\\text{A}$.<br>$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{10}\\sqrt{\\frac{0.1}{10^{-5}}} = \\frac{100}{10} = 10$.<br>$V_L = QV = 10\\times20 = 200\\,\\text{V}$.<br><b>159 Hz, 2 A, Q = 10, 200 V</b>.'],
          ['The tuning coil of a radio has L = 250 µH. What capacitance tunes it to a station at 1 MHz?',
            '$f_r = \\frac{1}{2\\pi\\sqrt{LC}}$, so $C = \\frac{1}{4\\pi^{2}f^{2}L} = \\frac{1}{4\\pi^{2}\\times(10^{6})^{2}\\times250\\times10^{-6}}$<br><b>C = 1.01 × 10⁻¹⁰ F ≈ 101 pF</b>.']
        ],
        rules: [
          ['Resonance needs both L and C', 'An RL or RC circuit has no resonance: its current only falls or rises steadily as the frequency changes.'],
          ['Voltages add as phasors, not as numbers', 'V<sub>R</sub> + V<sub>L</sub> + V<sub>C</sub> is not the supply voltage. Each of V<sub>L</sub> and V<sub>C</sub> can even be larger than the supply.']
        ],
        hooks: [
          ['At resonance the reactances cancel', 'X<sub>L</sub> = X<sub>C</sub>, so Z = R, the current peaks and φ = 0.'],
          ['High Q, sharp peak', 'Q = (1/R)√(L/C): lower the resistance to sharpen the tuning.']
        ],
        mist: ['Adding R, X<sub>L</sub> and X<sub>C</sub> as plain numbers instead of using Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²).', 'Writing f<sub>r</sub> = 1/√(LC): that is ω<sub>r</sub>; f<sub>r</sub> has 2π in the denominator.', 'Saying the current is zero at resonance in a series circuit (it is largest).'],
        board: 'The series RLC 5-mark question asks the phasor diagram, impedance, phase angle and the three cases; resonance and the Q factor are 3-mark items. Numericals ask Z, I, φ, $f_r$ and Q. Part I asks the condition for resonance and the impedance at resonance.',
        ask: ['5 marks: series RLC circuit: impedance and phase angle', '3 marks: resonance and its condition', '3 marks: Q factor', '2 marks: find the resonant frequency', '1 mark: impedance at resonance'],
        lab: 'reslab'
      },
      {
        id: 'power', icon: '💡', name: 'Power in AC circuits, power factor and wattless current', sec: '4.8',
        idea: '<p>In an AC circuit both v and i change from instant to instant, so the power $p = vi$ changes too. What matters is its average over a cycle. With $v = V_m\\sin\\omega t$ and $i = I_m\\sin(\\omega t + \\phi)$, the average power is $P_{av} = V_{rms}I_{rms}\\cos\\phi$.</p>' +
          '<p>The product $V_{rms}I_{rms}$ is the <b>apparent power</b> (unit volt ampere, VA). The <b>true power</b> actually used is $V_{rms}I_{rms}\\cos\\phi$ (unit watt). Their ratio $\\cos\\phi$ is the <b>power factor</b>; for a series RLC circuit $\\cos\\phi = \\frac{R}{Z}$.</p>' +
          '<ul><li>Pure resistor: φ = 0, cos φ = 1, so $P = V_{rms}I_{rms}$.</li><li>Pure inductor or pure capacitor: φ = π/2, cos φ = 0, so P = 0 even though a current flows.</li><li>Series RLC: cos φ = R/Z; at resonance cos φ = 1 and the power is largest.</li></ul>' +
          '<p>Split $I_{rms}$ into $I_{rms}\\cos\\phi$ along the voltage and $I_{rms}\\sin\\phi$ at right angles to it. Only the first part does work. The part $I_{rms}\\sin\\phi$, which takes no average power, is the <b>wattless current</b>. A load with a low power factor draws a large current for little useful power, and that current heats the supply lines. The same idea explains why a coil of large inductance and small resistance can cut down an alternating current while wasting very little energy.</p>',
        fig: FIG_POW, cap: 'Only the part of the current in phase with the voltage (I cos φ) carries power. The part at right angles (I sin φ) is wattless.',
        f: [
          ['Instantaneous power', '$p = vi$'],
          ['Average (true) power', '$P_{av} = V_{rms}I_{rms}\\cos\\phi = \\frac{V_mI_m}{2}\\cos\\phi$ (W)'],
          ['Apparent power', '$V_{rms}I_{rms}$ (VA)'],
          ['Power factor', '$\\cos\\phi = \\frac{R}{Z} = \\frac{\\text{true power}}{\\text{apparent power}}$; between 0 and 1'],
          ['Wattful (active) current', '$I_{rms}\\cos\\phi$, in phase with the voltage'],
          ['Wattless current', '$I_{rms}\\sin\\phi$, 90° out of phase with the voltage; average power zero'],
          ['Series circuit check', '$P_{av} = I_{rms}^{2}R$: only the resistance uses power'],
          ['AC over DC', 'advantages: cheaper to generate, line losses can be cut by stepping the voltage up with transformers, easily changed to DC with rectifiers; disadvantages: not suitable for charging batteries, electroplating or electric traction, and high-voltage AC is more dangerous to work with']
        ],
        der: [
          { h: 'Average power in an AC circuit',
            steps: [
              'Let $v = V_m\\sin\\omega t$ and $i = I_m\\sin(\\omega t + \\phi)$, where φ is the phase angle between them.',
              'Instantaneous power: $p = vi = V_mI_m\\sin\\omega t\\,\\sin(\\omega t + \\phi)$.',
              'Expand $\\sin(\\omega t + \\phi) = \\sin\\omega t\\cos\\phi + \\cos\\omega t\\sin\\phi$: $p = V_mI_m\\left[\\sin^{2}\\omega t\\cos\\phi + \\sin\\omega t\\cos\\omega t\\sin\\phi\\right]$.',
              'Average over a complete cycle: the mean of $\\sin^{2}\\omega t$ is $\\frac{1}{2}$, and the mean of $\\sin\\omega t\\cos\\omega t = \\frac{1}{2}\\sin 2\\omega t$ is zero.',
              '$P_{av} = \\frac{V_mI_m}{2}\\cos\\phi = \\frac{V_m}{\\sqrt{2}}\\cdot\\frac{I_m}{\\sqrt{2}}\\cos\\phi = V_{rms}I_{rms}\\cos\\phi$.',
              'Special cases: pure R (φ = 0): $P = V_{rms}I_{rms}$. Pure L or pure C (φ = π/2): P = 0. Series RLC: $\\cos\\phi = \\frac{R}{Z}$, and at resonance cos φ = 1.'
            ],
            res: '$P_{av} = V_{rms}I_{rms}\\cos\\phi$; power factor cos φ' },
          { h: 'Wattless current',
            steps: [
              'Draw $V_{rms}$ along the x-axis and let $I_{rms}$ lag it by φ (the argument is the same for a leading current).',
              'Resolve the current into $I_{rms}\\cos\\phi$ along $V_{rms}$ and $I_{rms}\\sin\\phi$ perpendicular to it.',
              'The component in phase with the voltage gives the power $V_{rms}(I_{rms}\\cos\\phi)$, which is the whole average power.',
              'The perpendicular component is 90° out of phase with the voltage, so its average power is $V_{rms}I_{rms}\\sin\\phi\\cos 90^{\\circ} = 0$.',
              'So $I_{rms}\\sin\\phi$ is called the wattless current, and $I_{rms}\\cos\\phi$ the wattful (active) current.'
            ],
            res: 'wattless current $= I_{rms}\\sin\\phi$; wattful current $= I_{rms}\\cos\\phi$' }
        ],
        ex: [
          ['For the circuit with R = 30 Ω, Z = 50 Ω and I = 2 A on a 100 V (rms) supply, find the power factor, the apparent power and the true power.',
            'Power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50} = 0.6$.<br>Apparent power $= V_{rms}I_{rms} = 100\\times2 = 200\\,\\text{VA}$.<br>True power $= V_{rms}I_{rms}\\cos\\phi = 200\\times0.6 = 120\\,\\text{W}$; check: $I^{2}R = 4\\times30 = 120\\,\\text{W}$.<br><b>0.6, 200 VA, 120 W</b>.'],
          ['A circuit draws 5 A (rms) from a 220 V supply, with the current lagging the voltage by 60°. Find the average power, the wattful current and the wattless current.',
            '$P = V_{rms}I_{rms}\\cos\\phi = 220\\times5\\times0.5 = 550\\,\\text{W}$.<br>Wattful current $= I\\cos\\phi = 5\\times0.5 = 2.5\\,\\text{A}$.<br>Wattless current $= I\\sin\\phi = 5\\times0.866 = 4.33\\,\\text{A}$.<br><b>550 W, 2.5 A, 4.33 A</b>.'],
          ['A motor takes 2 A from a 230 V supply and uses 368 W. Find its power factor and phase angle.',
            '$\\cos\\phi = \\frac{P}{V_{rms}I_{rms}} = \\frac{368}{230\\times2} = \\frac{368}{460} = 0.8$.<br>$\\phi = \\cos^{-1}0.8 = 36.9^{\\circ}$.<br><b>Power factor 0.8; φ = 36.9°</b>.']
        ],
        rules: [
          ['A current can flow with no power used', 'A pure inductor or capacitor takes energy in one quarter cycle and returns it in the next, so its average power is zero.'],
          ['cos φ = R/Z is for a series circuit', 'In general, find the power factor as P divided by $V_{rms}I_{rms}$.']
        ],
        hooks: [
          ['Wattful = cosine, wattless = sine', 'The part of the current along V (cos φ) does the work; the part at right angles (sin φ) only moves energy to and fro.'],
          ['True power ≤ apparent power', 'Watts can never be more than volt amperes; the power factor is the fraction that does real work.']
        ],
        mist: ['Using peak values in P = VI cos φ without the factor ½.', 'Giving apparent power in watt (its unit is volt ampere).', 'Writing the wattless current as I cos φ.'],
        board: 'Deriving the average power and discussing the special cases is a 5-mark (sometimes 3-mark) question. Power factor and wattless current are 2-mark definitions, and Part I asks the power factor of a pure inductor, a pure resistor or a circuit at resonance. Numericals ask the power and power factor from R, Z or φ.',
        ask: ['5 marks: average power in an AC circuit, with special cases', '2 marks: define power factor', '2 marks: what is wattless current?', '3 marks: numerical on power and power factor', '1 mark: power factor of a pure inductor'],
        lab: 'aclab'
      },
      {
        id: 'lc', icon: '🔋', name: 'LC oscillations and conservation of energy', sec: '4.9',
        idea: '<p>Charge a capacitor C and connect it across an inductor L of negligible resistance. The capacitor discharges through the coil, and the growing current stores energy in the coil’s magnetic field. When the capacitor is empty the current is largest, and the inductor’s back emf keeps it flowing, charging the capacitor the other way. The process repeats, so the charge and the current oscillate. These are <b>LC oscillations</b> (electrical oscillations).</p>' +
          '<p>The energy moves back and forth between the electric field of the capacitor, $U_E = \\frac{q^{2}}{2C}$, and the magnetic field of the inductor, $U_B = \\frac{1}{2}Li^{2}$. With no resistance the total stays fixed at $\\frac{Q_m^{2}}{2C}$: <b>energy is conserved</b>. The charge varies as $q = Q_m\\cos\\omega t$, with $\\omega = \\frac{1}{\\sqrt{LC}}$, so the frequency is $f = \\frac{1}{2\\pi\\sqrt{LC}}$.</p>' +
          '<p>The circuit behaves just like a mass on a spring doing simple harmonic motion: charge is like displacement, current like velocity, L like mass and 1/C like the spring constant. In a real circuit the resistance turns some energy into heat at every swing, so the oscillations slowly die away (damped oscillations).</p>',
        fig: FIG_LC, cap: 'Electric energy (orange) and magnetic energy (navy) take turns; their sum stays constant.',
        f: [
          ['Electric energy in C', '$U_E = \\frac{q^{2}}{2C}$'],
          ['Magnetic energy in L', '$U_B = \\frac{1}{2}Li^{2}$'],
          ['Total energy (conserved)', '$U = \\frac{q^{2}}{2C} + \\frac{1}{2}Li^{2} = \\frac{Q_m^{2}}{2C} = \\frac{1}{2}LI_m^{2}$'],
          ['Charge and current', '$q = Q_m\\cos\\omega t$, $i = \\frac{dq}{dt} = -Q_m\\omega\\sin\\omega t$, $I_m = Q_m\\omega$'],
          ['Frequency', '$\\omega = \\frac{1}{\\sqrt{LC}}$, $f = \\frac{1}{2\\pi\\sqrt{LC}}$'],
          ['Analogy with a spring and mass', 'q like x, i like v, L like m, 1/C like k; ½Li² like ½mv², q²/2C like ½kx²']
        ],
        der: [
          { h: 'Conservation of energy in LC oscillations',
            steps: [
              'At any instant the total energy is $U = U_E + U_B = \\frac{q^{2}}{2C} + \\frac{1}{2}Li^{2}$. Check it at three stages.',
              '<b>Stage 1</b> (start): q = Q<sub>m</sub> and i = 0. $U = \\frac{Q_m^{2}}{2C}$, all electric.',
              '<b>Stage 2</b> (capacitor fully discharged): q = 0 and i = I<sub>m</sub>. $U = \\frac{1}{2}LI_m^{2}$. With $I_m = Q_m\\omega$ and $\\omega^{2} = \\frac{1}{LC}$: $U = \\frac{1}{2}LQ_m^{2}\\cdot\\frac{1}{LC} = \\frac{Q_m^{2}}{2C}$, all magnetic.',
              '<b>Stage 3</b> (any instant t): $q = Q_m\\cos\\omega t$ and $i = \\frac{dq}{dt} = -Q_m\\omega\\sin\\omega t$.',
              '$U_E = \\frac{Q_m^{2}\\cos^{2}\\omega t}{2C}$ and $U_B = \\frac{1}{2}LQ_m^{2}\\omega^{2}\\sin^{2}\\omega t = \\frac{Q_m^{2}\\sin^{2}\\omega t}{2C}$, using $L\\omega^{2} = \\frac{1}{C}$.',
              '$U = \\frac{Q_m^{2}}{2C}\\left(\\cos^{2}\\omega t + \\sin^{2}\\omega t\\right) = \\frac{Q_m^{2}}{2C}$.',
              'The total is the same at every instant; only its form changes. Energy is conserved in LC oscillations. (Sketch the graph of $U_E$, $U_B$ and U against t.)'
            ],
            res: '$U = \\frac{q^{2}}{2C} + \\frac{1}{2}Li^{2} = \\frac{Q_m^{2}}{2C}$, a constant' },
          { h: 'Angular frequency of LC oscillations by comparing with a spring-mass system',
            steps: [
              '<b>Qualitative comparison.</b> A block of mass m on a spring of force constant k stores potential energy $\\frac{1}{2}kx^{2}$ in the spring and kinetic energy $\\frac{1}{2}mv^{2}$ in the block. An LC circuit stores electric energy $\\frac{q^{2}}{2C}$ in the capacitor and magnetic energy $\\frac{1}{2}Li^{2}$ in the inductor.',
              'Matching the two energies term by term: displacement x corresponds to charge q, velocity v to current i, mass m to inductance L, and force constant k to $\\frac{1}{C}$.',
              'The angular frequency of the spring-mass system is $\\omega = \\sqrt{\\frac{k}{m}}$. Replacing k by $\\frac{1}{C}$ and m by L gives $\\omega = \\frac{1}{\\sqrt{LC}}$.',
              '<b>Quantitative treatment.</b> The total energy of the LC circuit, $U = \\frac{q^{2}}{2C} + \\frac{1}{2}Li^{2}$, is constant, so $\\frac{dU}{dt} = 0$. With $i = \\frac{dq}{dt}$: $\\frac{q}{C}\\frac{dq}{dt} + L\\frac{dq}{dt}\\frac{d^{2}q}{dt^{2}} = 0$, that is $\\frac{d^{2}q}{dt^{2}} + \\frac{1}{LC}q = 0$. (For the block, the same steps give $\\frac{d^{2}x}{dt^{2}} + \\frac{k}{m}x = 0$.)',
              'Its solution is $q = Q_m\\cos(\\omega t + \\phi)$, and the current $i = \\frac{dq}{dt} = -Q_m\\omega\\sin(\\omega t + \\phi)$ is also sinusoidal. Differentiating q twice: $\\frac{d^{2}q}{dt^{2}} = -\\omega^{2}Q_m\\cos(\\omega t + \\phi) = -\\omega^{2}q$.',
              'Substituting: $-\\omega^{2}q + \\frac{1}{LC}q = 0$, so $\\omega^{2} = \\frac{1}{LC}$, giving $\\omega = \\frac{1}{\\sqrt{LC}}$ and $f = \\frac{1}{2\\pi\\sqrt{LC}}$, the same as the qualitative result. With q = Q<sub>m</sub> at t = 0, φ = 0.'
            ],
            res: '$\\omega = \\frac{1}{\\sqrt{LC}}$, $f = \\frac{1}{2\\pi\\sqrt{LC}}$ and $q = Q_m\\cos\\omega t$' }
        ],
        ex: [
          ['A 50 µF capacitor charged to 200 µC is connected across a 20 mH inductor. Find the angular frequency, the frequency, the total energy and the peak current.',
            '$\\omega = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.02\\times5\\times10^{-5}}} = \\frac{1}{\\sqrt{10^{-6}}} = 1000\\,\\text{rad s}^{-1}$; $f = \\frac{1000}{2\\pi} = 159.2\\,\\text{Hz}$.<br>$U = \\frac{Q_m^{2}}{2C} = \\frac{(2\\times10^{-4})^{2}}{2\\times5\\times10^{-5}} = 4\\times10^{-4}\\,\\text{J}$.<br>$I_m = Q_m\\omega = 2\\times10^{-4}\\times1000 = 0.2\\,\\text{A}$; check: $\\frac{1}{2}LI_m^{2} = \\frac{1}{2}\\times0.02\\times0.04 = 4\\times10^{-4}\\,\\text{J}$.<br><b>1000 rad s⁻¹, 159 Hz, 0.4 mJ, 0.2 A</b>.'],
          ['In the same circuit, find the charge on the capacitor when the energy is shared equally between C and L, and the first instant at which this happens.',
            '$U_E = \\frac{U}{2}$: $\\frac{q^{2}}{2C} = \\frac{1}{2}\\cdot\\frac{Q_m^{2}}{2C}$, so $q = \\frac{Q_m}{\\sqrt{2}} = \\frac{200}{1.414} = 141\\,\\mu\\text{C}$.<br>$\\cos\\omega t = \\frac{1}{\\sqrt{2}}$ gives $\\omega t = \\frac{\\pi}{4}$, so $t = \\frac{\\pi}{4\\times1000} = 7.85\\times10^{-4}\\,\\text{s}$.<br><b>141 µC, at t = 0.785 ms (one eighth of a period)</b>.']
        ],
        rules: [
          ['The energies swing twice as fast as the charge', 'q and i repeat every period T, but U<sub>E</sub> and U<sub>B</sub> each repeat every T/2, because they depend on q² and i².'],
          ['Ideal only', 'A real LC circuit loses energy in its resistance, so the oscillations die out; an oscillator circuit has to keep feeding energy in.']
        ],
        hooks: [
          ['Capacitor = stretched spring, inductor = moving mass', 'At the ends of a swing all the energy is in the spring (capacitor full); at the middle it is all in the moving mass (current largest).']
        ],
        mist: ['Saying the current is largest when the capacitor is fully charged (it is zero then).', 'Writing f = 1/√(LC): that is ω.', 'Taking the energy of an inductor as Li² instead of ½Li².'],
        board: 'Showing that energy is conserved in LC oscillations is a regular 5-mark (or 3-mark) question, and the comparison with a spring-mass system comes as a 3-mark table of analogies or a 5-mark question that also finds ω = 1/√(LC) from the comparison. Part I asks the frequency of LC oscillations and where the energy is at a given stage.',
        ask: ['5 marks: show that energy is conserved in LC oscillations', '3 marks: analogies between LC oscillations and SHM', '5 marks: angular frequency of LC oscillations by comparison with a spring-mass system', '2 marks: what are LC oscillations?', '1 mark: frequency of LC oscillations'],
        lab: 'lclab'
      }
    ],
    sheet: [
      { h: 'Electromagnetic induction', head: ['Quantity', 'Formula'], rows: [
        ['Magnetic flux', '$\\Phi_B = BA\\cos\\theta$ (θ between B and the normal)'],
        ['Faraday’s law', '$\\varepsilon = -\\frac{d(N\\Phi_B)}{dt}$'],
        ['Motional emf', '$\\varepsilon = Blv$; rod turning about one end: $\\frac{1}{2}B\\omega l^{2}$'],
        ['Turning coil', '$\\varepsilon = NBA\\omega\\sin\\omega t$, $\\varepsilon_m = NBA\\omega$'],
        ['Self-induction', '$N\\Phi_B = Li$, $\\varepsilon = -L\\frac{di}{dt}$'],
        ['Long solenoid', '$L = \\mu_0\\mu_r n^{2}Al$'],
        ['Energy in an inductor', '$U_B = \\frac{1}{2}Li^{2}$, $u_B = \\frac{B^{2}}{2\\mu_0}$'],
        ['Mutual induction', '$\\varepsilon_2 = -M\\frac{di_1}{dt}$; coaxial solenoids $M = \\mu_0 n_1 n_2 A_2 l$'],
        ['Rod on rails', 'power $= \\frac{B^{2}l^{2}v^{2}}{R}$ = Joule heat per second']
      ] },
      { h: 'Transformer and AC values', head: ['Quantity', 'Formula'], rows: [
        ['Transformer ratio', '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = K$'],
        ['Efficiency', '$\\eta = \\frac{\\text{output power}}{\\text{input power}}\\times100\\%$'],
        ['Line loss', '$I^{2}R$ with $I = P/V$'],
        ['Angular frequency', '$\\omega = 2\\pi f = \\frac{2\\pi}{T}$'],
        ['Mean value (half cycle)', '$I_{av} = \\frac{2I_m}{\\pi} = 0.637\\,I_m$'],
        ['RMS value', '$I_{rms} = \\frac{I_m}{\\sqrt{2}} = 0.707\\,I_m$']
      ] },
      { h: 'AC circuits', head: ['Quantity', 'Formula'], rows: [
        ['Reactances', '$X_L = \\omega L = 2\\pi fL$; $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}$'],
        ['Impedance', '$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$, $I = V/Z$'],
        ['Phase angle', '$\\tan\\phi = \\frac{X_L - X_C}{R}$'],
        ['Resonance', '$f_r = \\frac{1}{2\\pi\\sqrt{LC}}$; Z = R'],
        ['Q factor', '$Q = \\frac{\\omega_rL}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$'],
        ['Average power', '$P = V_{rms}I_{rms}\\cos\\phi$; power factor $\\cos\\phi = R/Z$'],
        ['Wattless current', '$I_{rms}\\sin\\phi$'],
        ['LC oscillations', '$\\omega = \\frac{1}{\\sqrt{LC}}$; $U = \\frac{q^{2}}{2C} + \\frac{1}{2}Li^{2} = \\frac{Q_m^{2}}{2C}$']
      ] },
      { h: 'Units and dimensions', head: ['Quantity', 'SI unit', 'Dimensions'], rows: [
        ['Magnetic flux', 'weber (Wb) = T m²', '$[\\text{ML}^{2}\\text{T}^{-2}\\text{A}^{-1}]$'],
        ['Magnetic field', 'tesla (T) = Wb m⁻²', '$[\\text{MT}^{-2}\\text{A}^{-1}]$'],
        ['Induced emf', 'volt (V)', '$[\\text{ML}^{2}\\text{T}^{-3}\\text{A}^{-1}]$'],
        ['Self and mutual inductance', 'henry (H) = Wb A⁻¹ = V s A⁻¹ = Ω s', '$[\\text{ML}^{2}\\text{T}^{-2}\\text{A}^{-2}]$'],
        ['Reactance, impedance', 'ohm (Ω)', '$[\\text{ML}^{2}\\text{T}^{-3}\\text{A}^{-2}]$'],
        ['Apparent power', 'volt ampere (VA)', '$[\\text{ML}^{2}\\text{T}^{-3}]$'],
        ['Q factor, power factor, K', 'no unit', 'dimensionless']
      ] },
      { h: 'Constants and standard values', head: ['Constant or value', 'Value'], rows: [
        ['Permeability of free space', '$\\mu_0 = 4\\pi\\times10^{-7}\\,\\text{H m}^{-1}$'],
        ['Charge of an electron', '$e = 1.6\\times10^{-19}\\,\\text{C}$'],
        ['Indian mains', '230 V (rms), 50 Hz; peak about 325 V; T = 0.02 s'],
        ['Useful numbers', '$\\frac{1}{\\sqrt{2}} = 0.707$, $\\frac{2}{\\pi} = 0.637$, $\\sqrt{2} = 1.414$, $2\\pi\\times50 = 314$'],
        ['Prefixes', '1 mH = 10⁻³ H, 1 µH = 10⁻⁶ H, 1 µF = 10⁻⁶ F, 1 pF = 10⁻¹² F, 1 cm² = 10⁻⁴ m²']
      ] },
      { h: 'Laws and definitions', head: ['Term', 'What it says'], rows: [
        ['Faraday’s first law', 'an emf is induced whenever the flux linked with a circuit changes; it lasts while the change lasts'],
        ['Faraday’s second law', 'the induced emf equals the rate of change of flux linkage'],
        ['Lenz’s law', 'the induced current opposes the cause that produces it'],
        ['Fleming’s right hand rule', 'forefinger: field, thumb: motion, middle finger: induced current'],
        ['Self-inductance (1 H)', 'emf of 1 V induced when the current changes at 1 A s⁻¹'],
        ['RMS value', 'the steady current that gives the same heat in a resistor in the same time'],
        ['Resonance', 'X<sub>L</sub> = X<sub>C</sub>; impedance least, current largest, in phase'],
        ['Q factor', 'voltage across L or C at resonance divided by the applied voltage'],
        ['Power factor', 'cos φ = true power / apparent power'],
        ['Wattless current', 'the component I sin φ of the current, which uses no power']
      ] }
    ],
    labs: [
      {
        id: 'indlab', icon: '🧲', title: 'Induction calculator', type: 'calc',
        desc: 'Fresh numericals on flux, Faraday’s law, motional emf, self and mutual inductance and the energy in an inductor, with the board-style working.',
        gens: [
          { name: 'Flux through a coil', gen: function (R) {
            var B = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8]), Acm = R.pick([50, 100, 150, 200, 250, 400]), k = R.int(0, 1), ang = k ? R.pick([30, 45, 60, 90]) : R.pick([0, 30, 45, 60]), th = k ? 90 - ang : ang, A = Acm * 1e-4, phi = B * A * Math.cos(th * PI / 180), ans = phi * 1000;
            return { q: 'A flat coil of area <b>' + Acm + ' cm²</b> lies in a uniform field of <b>' + B + ' T</b>, with ' + (k ? 'its <b>plane</b> at <b>' + ang + '°</b> to the field' : 'its <b>normal</b> at <b>' + ang + '°</b> to the field') + '. Find the flux through one turn, in milliweber.', ans: ans, unit: 'mWb', dp: 3,
              steps: (k ? 'The angle is given with the plane, so θ (with the normal) = 90° − ' + ang + '° = ' + th + '°.<br>' : 'θ = ' + th + '° (angle between B and the normal).<br>') + 'A = ' + Acm + ' cm² = ' + fm(A, 4) + ' m².<br>$\\Phi = BA\\cos\\theta$ = ' + B + ' × ' + fm(A, 4) + ' × cos ' + th + '° = ' + sci(phi, 3) + ' Wb = <b>' + fm(ans, 3) + ' mWb</b>.' }; } },
          { name: 'Faraday’s law: average emf', gen: function (R) {
            var N = R.pick([50, 100, 200, 250, 500]), Acm = R.pick([20, 40, 50, 100]), b1 = R.pick([0.1, 0.2, 0.3]), db = R.pick([0.2, 0.4, 0.5, 1]), b2 = Math.round((b1 + db) * 100) / 100, dt = R.pick([0.05, 0.1, 0.2, 0.4]), dPhi = Acm * 1e-4 * db, e = N * dPhi / dt;
            return { q: 'A coil of <b>' + N + ' turns</b>, each of area <b>' + Acm + ' cm²</b>, has its plane perpendicular to a magnetic field that rises steadily from <b>' + b1 + ' T</b> to <b>' + b2 + ' T</b> in <b>' + dt + ' s</b>. Find the emf induced.', ans: e, unit: 'V', dp: 3,
              steps: 'Plane perpendicular to B, so θ = 0 and Φ = BA per turn.<br>ΔΦ = A ΔB = ' + fm(Acm * 1e-4, 4) + ' × (' + b2 + ' − ' + b1 + ') = ' + sci(dPhi, 3) + ' Wb.<br>$\\varepsilon = N\\frac{\\Delta\\Phi}{\\Delta t}$ = ' + N + ' × ' + sci(dPhi, 3) + ' / ' + dt + ' = <b>' + fm(e, 3) + ' V</b>.' }; } },
          { name: 'Motional emf of a rod', gen: function (R) {
            var B = R.pick([0.2, 0.25, 0.4, 0.5, 0.8]), l = R.pick([0.2, 0.25, 0.4, 0.5, 1]), v = R.int(2, 20), e = B * l * v, k = R.int(0, 1), Rr = R.pick([0.5, 1, 2, 4, 5]);
            if (k === 0) return { q: 'A straight rod of length <b>' + l + ' m</b> moves at <b>' + v + ' m s⁻¹</b> at right angles to its length and to a uniform field of <b>' + B + ' T</b>. Find the emf between its ends.', ans: e, unit: 'V', dp: 3,
              steps: '$\\varepsilon = Blv$ = ' + B + ' × ' + l + ' × ' + v + ' = <b>' + fm(e, 3) + ' V</b>.' };
            return { q: 'A rod of length <b>' + l + ' m</b> slides at <b>' + v + ' m s⁻¹</b> on rails joined by a <b>' + Rr + ' Ω</b> resistor, in a field of <b>' + B + ' T</b> perpendicular to the rails. Find the current in the circuit (rails and rod of negligible resistance).', ans: e / Rr, unit: 'A', dp: 3,
              steps: '$\\varepsilon = Blv$ = ' + B + ' × ' + l + ' × ' + v + ' = ' + fm(e, 3) + ' V.<br>$i = \\frac{\\varepsilon}{R}$ = ' + fm(e, 3) + ' / ' + Rr + ' = <b>' + fm(e / Rr, 3) + ' A</b>.' }; } },
          { name: 'Rod turning about one end', gen: function (R) {
            var B = R.pick([0.1, 0.2, 0.3, 0.5]), l = R.pick([0.5, 1, 1.2, 1.5, 2]), f = R.int(2, 20), w = 2 * PI * f, e = 0.5 * B * w * l * l;
            return { q: 'A metal rod <b>' + l + ' m</b> long turns at <b>' + f + ' revolutions per second</b> about one end, in a plane perpendicular to a uniform field of <b>' + B + ' T</b>. Find the emf between its ends.', ans: e, unit: 'V', dp: 3,
              steps: 'ω = 2πf = 2π × ' + f + ' = ' + fm(w, 2) + ' rad s⁻¹.<br>$\\varepsilon = \\frac{1}{2}B\\omega l^{2}$ = 0.5 × ' + B + ' × ' + fm(w, 2) + ' × ' + l + '² = <b>' + fm(e, 3) + ' V</b>.' }; } },
          { name: 'Self-inductance of a solenoid', gen: function (R) {
            var N = R.pick([200, 300, 400, 500, 800, 1000]), l = R.pick([0.2, 0.25, 0.4, 0.5, 0.6]), rc = R.pick([1, 1.5, 2, 2.5, 3]), mr = R.pick([1, 1, 1, 100, 400, 800]), A = PI * rc * rc * 1e-4, L = MU0 * mr * N * N * A / l, big = L >= 1, ans = big ? L : L * 1000, u = big ? 'H' : 'mH', dp = big ? 3 : ans < 1 ? 4 : 2;
            return { q: 'A solenoid <b>' + l + ' m</b> long has <b>' + N + ' turns</b> on a core of radius <b>' + rc + ' cm</b>' + (mr === 1 ? ' (air core)' : ', filled with a material of relative permeability <b>' + mr + '</b>') + '. Find its self-inductance' + (big ? ', in henry.' : ' in millihenry.'), ans: ans, unit: u, dp: dp,
              steps: 'A = πr² = π × (' + fm(rc / 100, 3) + ')² = ' + sci(A, 3) + ' m².<br>$L = \\frac{\\mu_0\\mu_r N^{2}A}{l}$ = 4π × 10⁻⁷ × ' + mr + ' × ' + N + '² × ' + sci(A, 3) + ' / ' + l + ' = ' + (big ? '<b>' + fm(L, 3) + ' H</b>.' : sci(L, 3) + ' H = <b>' + fm(ans, dp) + ' mH</b>.') }; } },
          { name: 'Back emf in a coil', gen: function (R) {
            var L = R.pick([10, 20, 50, 100, 200, 500]), i1 = R.pick([0, 1, 2]), i2 = i1 + R.pick([1, 2, 3, 4, 5]), dt = R.pick([0.01, 0.02, 0.05, 0.1]), rate = (i2 - i1) / dt, e = L * 1e-3 * rate;
            return { q: 'The current in a coil of self-inductance <b>' + L + ' mH</b> rises steadily from <b>' + i1 + ' A</b> to <b>' + i2 + ' A</b> in <b>' + dt + ' s</b>. Find the size of the back emf.', ans: e, unit: 'V', dp: 3,
              steps: '$\\frac{di}{dt}$ = (' + i2 + ' − ' + i1 + ') / ' + dt + ' = ' + fm(rate, 2) + ' A s⁻¹.<br>$|\\varepsilon| = L\\frac{di}{dt}$ = ' + fm(L * 1e-3, 3) + ' × ' + fm(rate, 2) + ' = <b>' + fm(e, 3) + ' V</b>, opposing the rise.' }; } },
          { name: 'Energy stored in an inductor', gen: function (R) {
            var L = R.pick([10, 20, 50, 100, 200, 500]), i = R.pick([0.5, 1, 2, 3, 4, 5]), U = 0.5 * L * 1e-3 * i * i, ans = U * 1000;
            return { q: 'Find the energy stored in a <b>' + L + ' mH</b> inductor carrying a steady current of <b>' + i + ' A</b>, in millijoule.', ans: ans, unit: 'mJ', dp: 3,
              steps: '$U = \\frac{1}{2}Li^{2}$ = 0.5 × ' + fm(L * 1e-3, 3) + ' × ' + i + '² = ' + sci(U, 4) + ' J = <b>' + fm(ans, 3) + ' mJ</b>.' }; } },
          { name: 'Mutual inductance', gen: function (R) {
            var k = R.int(0, 1);
            if (k === 0) {
              var M = R.pick([1, 2, 2.5, 4, 5, 8, 10, 20]), dI = R.pick([2, 3, 4, 5, 6]), dt = R.pick([0.01, 0.02, 0.05, 0.1, 0.2]), rate = dI / dt, emV = Math.round(M * rate * 100) / 100, ans = emV / rate;
              return { q: 'When the current in one coil changes steadily by <b>' + dI + ' A</b> in <b>' + dt + ' s</b>, an emf of <b>' + emV + ' mV</b> is induced in a neighbouring coil. Find the mutual inductance in millihenry.', ans: ans, unit: 'mH', dp: 3,
                steps: '$\\frac{di_1}{dt}$ = ' + dI + ' / ' + dt + ' = ' + fm(rate, 2) + ' A s⁻¹.<br>$M = \\frac{\\varepsilon_2}{di_1/dt}$ = ' + fm(emV / 1000, 5) + ' / ' + fm(rate, 2) + ' = ' + sci(ans / 1000, 3) + ' H = <b>' + fm(ans, 3) + ' mH</b>.' };
            }
            var n1 = R.pick([1000, 1500, 2000, 2500, 3000]), n2 = R.pick([2000, 3000, 4000, 5000]), rc = R.pick([1, 1.5, 2, 2.5]), l = R.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), A2 = PI * rc * rc * 1e-4, Mh = MU0 * n1 * n2 * A2 * l;
            return { q: 'Two coaxial solenoids, each <b>' + l + ' m</b> long, have <b>' + n1 + '</b> and <b>' + n2 + '</b> turns per metre (outer and inner). The inner one has a radius of <b>' + rc + ' cm</b>. Find their mutual inductance in millihenry.', ans: Mh * 1000, unit: 'mH', dp: 3,
              steps: '$A_2 = \\pi r^{2}$ = π × (' + fm(rc / 100, 3) + ')² = ' + sci(A2, 3) + ' m².<br>$M = \\mu_0 n_1 n_2 A_2 l$ = 4π × 10⁻⁷ × ' + n1 + ' × ' + n2 + ' × ' + sci(A2, 3) + ' × ' + l + ' = ' + sci(Mh, 3) + ' H = <b>' + fm(Mh * 1000, 3) + ' mH</b>.' }; } }
        ]
      },
      {
        id: 'genlab', icon: '⚙️', title: 'Generator, transformer and AC values', type: 'calc',
        desc: 'Peak emf of a generator, transformer turns, currents and efficiency, line loss, and peak, rms and mean values of AC.',
        gens: [
          { name: 'AC generator emf', gen: function (R) {
            var N = R.pick([50, 100, 200, 500]), A = R.pick([0.01, 0.02, 0.05, 0.1]), B = R.pick([0.1, 0.2, 0.4, 0.5]), rpm = R.pick([600, 900, 1200, 1500, 3000]), w = 2 * PI * rpm / 60, em = N * B * A * w, k = R.int(0, 1), a = R.pick([30, 45, 60]);
            var base = 'ω = 2π × ' + rpm + ' / 60 = ' + fm(w, 2) + ' rad s⁻¹.<br>$\\varepsilon_m = NBA\\omega$ = ' + N + ' × ' + B + ' × ' + A + ' × ' + fm(w, 2) + ' = ' + fm(em, 2) + ' V.';
            if (k === 0) return { q: 'A coil of <b>' + N + ' turns</b>, each of area <b>' + A + ' m²</b>, turns at <b>' + rpm + ' rpm</b> in a uniform field of <b>' + B + ' T</b>. Find the peak emf.', ans: em, unit: 'V', dp: 2, steps: base.replace(fm(em, 2) + ' V.', '<b>' + fm(em, 2) + ' V</b>.') };
            var e = em * Math.cos(a * PI / 180);
            return { q: 'A coil of <b>' + N + ' turns</b>, each of area <b>' + A + ' m²</b>, turns at <b>' + rpm + ' rpm</b> in a field of <b>' + B + ' T</b>. Find the emf at the instant the <b>plane</b> of the coil makes <b>' + a + '°</b> with the field.', ans: e, unit: 'V', dp: 2,
              steps: base + '<br>Plane at ' + a + '° to B means the normal is at θ = ' + (90 - a) + '° to B.<br>$\\varepsilon = \\varepsilon_m\\sin\\theta$ = ' + fm(em, 2) + ' × sin ' + (90 - a) + '° = <b>' + fm(e, 2) + ' V</b>.' }; } },
          { name: 'Transformer: turns, voltage, current', gen: function (R) {
            var Np = R.pick([100, 200, 400, 500, 1000, 2000]), kk = R.pick([[1, 20], [1, 10], [1, 5], [1, 2], [2, 1], [4, 1], [5, 1], [10, 1], [20, 1]]), K = kk[0] / kk[1], Ns = Np * kk[0] / kk[1], Vp = R.pick([12, 24, 110, 220, 230, 240]), Vs = Vp * kk[0] / kk[1], k = R.int(0, 2), Is = R.pick([0.5, 1, 2, 5]), Ip = Is * kk[0] / kk[1];
            var kind = K > 1 ? 'step-up' : 'step-down';
            if (k === 0) return { q: 'A transformer has <b>' + Np + '</b> turns in its primary and <b>' + Ns + '</b> turns in its secondary. Find the secondary voltage when the primary is connected to <b>' + Vp + ' V</b> AC.', ans: Vs, unit: 'V', dp: 2,
              steps: '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p}$, so $V_s = V_p\\frac{N_s}{N_p}$ = ' + Vp + ' × ' + Ns + ' / ' + Np + ' = <b>' + fm(Vs, 2) + ' V</b> (a ' + kind + ' transformer, K = ' + fm(K, 2) + ').' };
            if (k === 1) return { q: 'A ' + kind + ' transformer changes <b>' + Vp + ' V</b> to <b>' + fm(Vs, 2) + ' V</b>. Its primary has <b>' + Np + '</b> turns. How many turns are on the secondary?', ans: Ns, unit: 'turns', dp: 0,
              steps: '$N_s = N_p\\frac{V_s}{V_p}$ = ' + Np + ' × ' + fm(Vs, 2) + ' / ' + Vp + ' = <b>' + Ns + ' turns</b>.' };
            return { q: 'An ideal transformer has <b>' + Np + '</b> primary turns and <b>' + Ns + '</b> secondary turns. The secondary delivers <b>' + Is + ' A</b>. Find the primary current.', ans: Ip, unit: 'A', dp: 3,
              steps: 'Ideal: $V_pI_p = V_sI_s$, so $\\frac{I_p}{I_s} = \\frac{V_s}{V_p} = \\frac{N_s}{N_p}$.<br>$I_p = I_s\\frac{N_s}{N_p}$ = ' + Is + ' × ' + Ns + ' / ' + Np + ' = <b>' + fm(Ip, 3) + ' A</b>.' }; } },
          { name: 'Transformer efficiency', gen: function (R) {
            var Vp = R.pick([220, 230, 240]), Ip = R.pick([1, 2, 2.5, 4, 5]), Vs = R.pick([11, 22, 24, 44, 110]), eta = R.pick([80, 85, 88, 90, 92, 95, 96, 98]), Pin = Vp * Ip, Is = Math.round(Pin * eta / 100 / Vs * 100) / 100, Pout = Vs * Is, ans = Pout / Pin * 100;
            return { q: 'A transformer takes <b>' + Ip + ' A</b> from a <b>' + Vp + ' V</b> supply and delivers <b>' + Is + ' A</b> at <b>' + Vs + ' V</b>. Find its efficiency in percent.', ans: ans, unit: '%', dp: 1,
              steps: 'Input power = $V_pI_p$ = ' + Vp + ' × ' + Ip + ' = ' + fm(Pin, 1) + ' W.<br>Output power = $V_sI_s$ = ' + Vs + ' × ' + Is + ' = ' + fm(Pout, 2) + ' W.<br>$\\eta = \\frac{\\text{output}}{\\text{input}}\\times100$ = ' + fm(Pout, 2) + ' / ' + fm(Pin, 1) + ' × 100 = <b>' + fm(ans, 1) + ' %</b>.' }; } },
          { name: 'Power lost in transmission lines', gen: function (R) {
            var P = R.pick([1, 2, 5]), V = R.pick([11, 22, 33, 66, 110]), Rl = R.pick([2, 4, 5, 10]), I = P * 1e6 / (V * 1e3), loss = I * I * Rl, ans = loss / 1000;
            return { q: '<b>' + P + ' MW</b> of power is sent at <b>' + V + ' kV</b> through lines of total resistance <b>' + Rl + ' Ω</b>. Find the power lost in the lines, in kilowatt.', ans: ans, unit: 'kW', dp: 3,
              steps: '$I = \\frac{P}{V}$ = ' + P + ' × 10⁶ / (' + V + ' × 10³) = ' + fm(I, 2) + ' A.<br>Loss = $I^{2}R$ = ' + fm(I, 2) + '² × ' + Rl + ' = ' + fm(loss, 0) + ' W = <b>' + fm(ans, 3) + ' kW</b> (' + fm(loss / (P * 1e6) * 100, 3) + '% of the power sent).' }; } },
          { name: 'Peak, rms and mean values', gen: function (R) {
            var k = R.int(0, 3), Im = R.pick([1, 2, 5, 10, 15, 20]);
            if (k === 0) { var Vr = R.pick([110, 220, 230, 240]), Vm = Vr * Math.SQRT2;
              return { q: 'An AC voltmeter reads <b>' + Vr + ' V</b> on a sinusoidal supply. Find the peak voltage.', ans: Vm, unit: 'V', dp: 1, steps: 'Meters read rms. $V_m = \\sqrt{2}\\,V_{rms}$ = 1.414 × ' + Vr + ' = <b>' + fm(Vm, 1) + ' V</b>.' }; }
            if (k === 1) return { q: 'A sinusoidal current has a peak value of <b>' + Im + ' A</b>. Find its rms value.', ans: Im / Math.SQRT2, unit: 'A', dp: 3, steps: '$I_{rms} = \\frac{I_m}{\\sqrt{2}}$ = 0.707 × ' + Im + ' = <b>' + fm(Im / Math.SQRT2, 3) + ' A</b>.' };
            if (k === 2) return { q: 'A sinusoidal current has a peak value of <b>' + Im + ' A</b>. Find its mean value over a half cycle.', ans: 2 * Im / PI, unit: 'A', dp: 3, steps: '$I_{av} = \\frac{2I_m}{\\pi}$ = 0.637 × ' + Im + ' = <b>' + fm(2 * Im / PI, 3) + ' A</b>.' };
            var t = R.pick([1, 2, 2.5, 3, 4, 5]), deg = 18 * t, i = Im * Math.sin(deg * PI / 180);
            return { q: 'A current is given by <b>i = ' + Im + ' sin 100πt</b> ampere. Find its value at <b>t = ' + t + ' ms</b>.', ans: i, unit: 'A', dp: 3,
              steps: 'ωt = 100π × ' + fm(t / 1000, 4) + ' = ' + fm(t / 10, 2) + 'π rad = ' + fm(deg, 1) + '°.<br>i = ' + Im + ' × sin ' + fm(deg, 1) + '° = <b>' + fm(i, 3) + ' A</b>.' }; } }
        ]
      },
      {
        id: 'aclab', icon: '📻', title: 'AC circuit calculator', type: 'calc',
        desc: 'Reactance, impedance, phase angle, resonant frequency, Q factor, power, power factor, wattless current and LC oscillations.',
        gens: [
          { name: 'Inductive reactance', gen: function (R) {
            var L = R.pick([0.05, 0.1, 0.2, 0.5, 1]), f = R.pick([50, 60, 100, 200, 500, 1000]), XL = 2 * PI * f * L, k = R.int(0, 1), V = R.pick([10, 20, 50, 100, 220]);
            if (k === 0) return { q: 'Find the reactance of a <b>' + L + ' H</b> inductor at <b>' + f + ' Hz</b>.', ans: XL, unit: 'Ω', dp: 2, steps: '$X_L = 2\\pi fL$ = 2π × ' + f + ' × ' + L + ' = <b>' + fm(XL, 2) + ' Ω</b>.' };
            return { q: 'A <b>' + L + ' H</b> inductor of negligible resistance is connected to a <b>' + V + ' V</b> (rms), <b>' + f + ' Hz</b> supply. Find the rms current' + (V / XL < 1 ? ' in milliampere.' : ', in ampere.'), ans: V / XL < 1 ? V / XL * 1000 : V / XL, unit: V / XL < 1 ? 'mA' : 'A', dp: V / XL < 1 ? 2 : 3,
              steps: '$X_L = 2\\pi fL$ = 2π × ' + f + ' × ' + L + ' = ' + fm(XL, 2) + ' Ω.<br>$I_{rms} = \\frac{V_{rms}}{X_L}$ = ' + V + ' / ' + fm(XL, 2) + ' = ' + (V / XL < 1 ? fm(V / XL, 5) + ' A = <b>' + fm(V / XL * 1000, 2) + ' mA</b>.' : '<b>' + fm(V / XL, 3) + ' A</b>.') }; } },
          { name: 'Capacitive reactance', gen: function (R) {
            var C = R.pick([1, 2, 5, 10, 20, 50, 100]), f = R.pick([50, 60, 100, 200, 500, 1000]), XC = 1 / (2 * PI * f * C * 1e-6), k = R.int(0, 1), V = R.pick([10, 20, 50, 100, 230]);
            if (k === 0) return { q: 'Find the reactance of a <b>' + C + ' µF</b> capacitor at <b>' + f + ' Hz</b>.', ans: XC, unit: 'Ω', dp: 2, steps: '$X_C = \\frac{1}{2\\pi fC}$ = 1 / (2π × ' + f + ' × ' + C + ' × 10⁻⁶) = <b>' + fm(XC, 2) + ' Ω</b>.' };
            return { q: 'A <b>' + C + ' µF</b> capacitor is connected to a <b>' + V + ' V</b> (rms), <b>' + f + ' Hz</b> supply. Find the rms current' + (V / XC < 1 ? ' in milliampere.' : ', in ampere.'), ans: V / XC < 1 ? V / XC * 1000 : V / XC, unit: V / XC < 1 ? 'mA' : 'A', dp: V / XC < 1 ? 2 : 3,
              steps: '$X_C = \\frac{1}{2\\pi fC}$ = 1 / (2π × ' + f + ' × ' + C + ' × 10⁻⁶) = ' + fm(XC, 2) + ' Ω.<br>$I_{rms} = \\frac{V_{rms}}{X_C}$ = ' + V + ' / ' + fm(XC, 2) + ' = ' + (V / XC < 1 ? fm(V / XC, 5) + ' A = <b>' + fm(V / XC * 1000, 2) + ' mA</b>.' : '<b>' + fm(V / XC, 3) + ' A</b>.') }; } },
          { name: 'Series RLC: Z, I and φ', gen: function (R) {
            var Rr = R.pick([10, 20, 30, 40, 50, 60, 80]), XC = R.pick([40, 50, 60, 80, 100, 120]), XL = XC + R.pick([-30, -20, 20, 30, 40, 60, 80]), V = R.pick([50, 100, 110, 200, 220, 230]), d = XL - XC, Z = Math.sqrt(Rr * Rr + d * d), I = V / Z, ph = Math.atan(Math.abs(d) / Rr) * 180 / PI, k = R.int(0, 2);
            var head = 'A series circuit has <b>R = ' + Rr + ' Ω</b>, <b>X<sub>L</sub> = ' + XL + ' Ω</b> and <b>X<sub>C</sub> = ' + XC + ' Ω</b>', zst = '$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$ = √(' + Rr + '² + (' + XL + ' − ' + XC + ')²) = √' + (Rr * Rr + d * d) + ' = ' + fm(Z, 2) + ' Ω.';
            if (k === 0) return { q: head + '. Find its impedance.', ans: Z, unit: 'Ω', dp: 2, steps: zst.replace(fm(Z, 2) + ' Ω.', '<b>' + fm(Z, 2) + ' Ω</b>.') };
            if (k === 1) return { q: head + ', on a <b>' + V + ' V</b> (rms) supply. Find the rms current.', ans: I, unit: 'A', dp: 3, steps: zst + '<br>$I = \\frac{V}{Z}$ = ' + V + ' / ' + fm(Z, 2) + ' = <b>' + fm(I, 3) + ' A</b>.' };
            return { q: head + '. Find the phase angle between the current and the voltage, in degree, and say whether the current leads or lags.', ans: ph, unit: '°', dp: 1,
              steps: '$\\tan\\phi = \\frac{X_L - X_C}{R}$ = (' + XL + ' − ' + XC + ') / ' + Rr + ' = ' + fm(d / Rr, 4) + '.<br>φ = tan⁻¹(' + fm(Math.abs(d) / Rr, 4) + ') = <b>' + fm(ph, 1) + '°</b>; ' + (d > 0 ? 'X<sub>L</sub> is greater, so the circuit is inductive and the current lags.' : 'X<sub>C</sub> is greater, so the circuit is capacitive and the current leads.') }; } },
          { name: 'Resonant frequency', gen: function (R) {
            var L = R.pick([1, 2, 5, 10, 20, 50, 100, 200, 500]), C = R.pick([0.1, 0.5, 1, 2, 5, 10, 20, 50]), LC = L * 1e-3 * C * 1e-6, fr = 1 / (2 * PI * Math.sqrt(LC));
            return { q: 'A series RLC circuit has <b>L = ' + L + ' mH</b> and <b>C = ' + C + ' µF</b>. Find its resonant frequency.', ans: fr, unit: 'Hz', dp: 1,
              steps: 'LC = ' + fm(L * 1e-3, 3) + ' × ' + C + ' × 10⁻⁶ = ' + sci(LC, 3) + ' s².<br>$f_r = \\frac{1}{2\\pi\\sqrt{LC}}$ = 1 / (2π × ' + sci(Math.sqrt(LC), 3) + ') = <b>' + fm(fr, 1) + ' Hz</b>.' }; } },
          { name: 'Q factor', gen: function (R) {
            var Rr = R.pick([2, 5, 10, 20, 50, 100]), L = R.pick([10, 20, 50, 100, 200]), C = R.pick([1, 2, 5, 10, 20]), Q = Math.sqrt(L * 1e-3 / (C * 1e-6)) / Rr;
            return { q: 'Find the Q factor of a series resonant circuit with <b>R = ' + Rr + ' Ω</b>, <b>L = ' + L + ' mH</b> and <b>C = ' + C + ' µF</b>.', ans: Q, unit: '', dp: 3,
              steps: '$\\frac{L}{C}$ = ' + fm(L * 1e-3, 3) + ' / (' + C + ' × 10⁻⁶) = ' + fm(L * 1e-3 / (C * 1e-6), 1) + ' Ω², so $\\sqrt{L/C}$ = ' + fm(Math.sqrt(L * 1e-3 / (C * 1e-6)), 3) + ' Ω.<br>$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$ = ' + fm(Math.sqrt(L * 1e-3 / (C * 1e-6)), 3) + ' / ' + Rr + ' = <b>' + fm(Q, 3) + '</b> (no unit).' }; } },
          { name: 'Power, power factor, wattless current', gen: function (R) {
            var k = R.int(0, 2);
            if (k === 0) { var V = R.pick([100, 200, 220, 230, 240]), I = R.pick([0.5, 1, 2, 2.5, 4, 5, 10]), pf = R.pick([0.5, 0.6, 0.707, 0.8, 0.866, 0.9, 1]), P = V * I * pf;
              return { q: 'A circuit draws <b>' + I + ' A</b> (rms) from a <b>' + V + ' V</b> (rms) supply at a power factor of <b>' + pf + '</b>. Find the average power.', ans: P, unit: 'W', dp: 1, steps: '$P = V_{rms}I_{rms}\\cos\\phi$ = ' + V + ' × ' + I + ' × ' + pf + ' = <b>' + fm(P, 1) + ' W</b>.' }; }
            if (k === 1) { var tr = R.pick([[3, 4], [6, 8], [8, 6], [5, 12], [12, 5], [8, 15], [4, 3]]), s = R.pick([5, 10, 20]), Rr = tr[0] * s, X = tr[1] * s, Z = Math.sqrt(Rr * Rr + X * X);
              return { q: 'A series circuit has a resistance of <b>' + Rr + ' Ω</b> and a net reactance (X<sub>L</sub> − X<sub>C</sub>) of <b>' + X + ' Ω</b>. Find its power factor.', ans: Rr / Z, unit: '', dp: 3, steps: '$Z = \\sqrt{R^{2} + X^{2}}$ = √(' + Rr + '² + ' + X + '²) = ' + fm(Z, 2) + ' Ω.<br>$\\cos\\phi = \\frac{R}{Z}$ = ' + Rr + ' / ' + fm(Z, 2) + ' = <b>' + fm(Rr / Z, 3) + '</b>.' }; }
            var Ir = R.pick([2, 4, 5, 8, 10]), ph = R.pick([30, 45, 60]), w = Ir * Math.sin(ph * PI / 180);
            return { q: 'An rms current of <b>' + Ir + ' A</b> lags the voltage by <b>' + ph + '°</b>. Find the wattless component of the current.', ans: w, unit: 'A', dp: 3, steps: 'Wattless current = $I_{rms}\\sin\\phi$ = ' + Ir + ' × sin ' + ph + '° = <b>' + fm(w, 3) + ' A</b>. (The wattful part is ' + Ir + ' × cos ' + ph + '° = ' + fm(Ir * Math.cos(ph * PI / 180), 3) + ' A.)' }; } },
          { name: 'LC oscillations', gen: function (R) {
            var k = R.int(0, 2), Q = R.pick([50, 100, 200, 400, 500]), C = R.pick([1, 2, 5, 10, 20, 50]), L = R.pick([1, 2, 5, 10, 20, 50, 100, 200, 500]), w = 1 / Math.sqrt(L * 1e-3 * C * 1e-6), U = Math.pow(Q * 1e-6, 2) / (2 * C * 1e-6);
            if (k === 0) return { q: 'A <b>' + C + ' µF</b> capacitor holding a charge of <b>' + Q + ' µC</b> is connected across an inductor. Find the total energy of the LC oscillations, in millijoule.', ans: U * 1000, unit: 'mJ', dp: 3,
              steps: '$U = \\frac{Q_m^{2}}{2C}$ = (' + Q + ' × 10⁻⁶)² / (2 × ' + C + ' × 10⁻⁶) = ' + sci(U, 3) + ' J = <b>' + fm(U * 1000, 3) + ' mJ</b>, the same at every instant.' };
            if (k === 1) return { q: 'Find the frequency of oscillation of an LC circuit with <b>L = ' + L + ' mH</b> and <b>C = ' + C + ' µF</b>.', ans: w / (2 * PI), unit: 'Hz', dp: 1,
              steps: '$\\omega = \\frac{1}{\\sqrt{LC}}$ = 1 / √(' + fm(L * 1e-3, 3) + ' × ' + C + ' × 10⁻⁶) = ' + fm(w, 1) + ' rad s⁻¹.<br>$f = \\frac{\\omega}{2\\pi}$ = <b>' + fm(w / (2 * PI), 1) + ' Hz</b>.' };
            return { q: 'A capacitor of <b>' + C + ' µF</b> charged to <b>' + Q + ' µC</b> discharges through an inductor of <b>' + L + ' mH</b>. Find the peak current' + (Q * 1e-6 * w < 1 ? ', in milliampere.' : ', in ampere.'), ans: Q * 1e-6 * w < 1 ? Q * 1e-6 * w * 1000 : Q * 1e-6 * w, unit: Q * 1e-6 * w < 1 ? 'mA' : 'A', dp: Q * 1e-6 * w < 1 ? 2 : 3,
              steps: '$\\omega = \\frac{1}{\\sqrt{LC}}$ = ' + fm(w, 1) + ' rad s⁻¹.<br>$I_m = Q_m\\omega$ = ' + Q + ' × 10⁻⁶ × ' + fm(w, 1) + ' = ' + (Q * 1e-6 * w < 1 ? fm(Q * 1e-6 * w, 5) + ' A = <b>' + fm(Q * 1e-6 * w * 1000, 2) + ' mA</b>.' : '<b>' + fm(Q * 1e-6 * w, 3) + ' A</b>.') }; } }
        ]
      },
      {
        id: 'reslab', icon: '📈', title: 'LCR resonance curve', type: 'custom',
        desc: 'Slide the source frequency and watch the current in a series LCR circuit climb to a peak at resonance. Change R, L and C to move the peak and to make it sharper or flatter.',
        html: function (S) {
          if (S.R == null) { S.R = 20; S.L = 100; S.C = 10; S.f = 100; }
          var sl = function (k, lab, mn, mx, st, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b> ' + u + '</label>'; };
          return '<p class="oc-small">A 20 V (rms) source of variable frequency drives R, L and C in series. The orange curve is the rms current at each frequency; the navy dot is the frequency you have chosen and the dashed line marks resonance. The grey curve is the same circuit with twice the resistance, for comparison.</p>' +
            sl('f', 'Source frequency f', 10, 1200, 1, 'Hz') + sl('R', 'Resistance R', 5, 200, 5, 'Ω') + sl('L', 'Inductance L', 20, 500, 10, 'mH') + sl('C', 'Capacitance C', 1, 50, 1, 'µF') +
            '<div class="oc-ctl"><label>Jump to</label><button type="button" class="oc-pill" data-act="half">half of f<sub>r</sub></button><button type="button" class="oc-pill" data-act="res">f<sub>r</sub> (resonance)</button><button type="button" class="oc-pill" data-act="dbl">twice f<sub>r</sub></button></div>' +
            '<canvas id="rescv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="resout" class="oc-out"></div>';
        },
        update: function (S, api) {
          var o = api.$('#resout'); if (!o) return;
          var V = 20, Rr = +S.R, L = S.L * 1e-3, C = S.C * 1e-6, f = +S.f, n = api.num;
          var cur = function (R0) { return function (x) { if (x <= 0) return 0; var w = 2 * Math.PI * x, d = w * L - 1 / (w * C); return V / Math.sqrt(R0 * R0 + d * d); }; };
          var fr = 1 / (2 * Math.PI * Math.sqrt(L * C)), w = 2 * Math.PI * f, XL = w * L, XC = 1 / (w * C), Z = Math.sqrt(Rr * Rr + (XL - XC) * (XL - XC)), I = V / Z, ph = Math.atan((XL - XC) / Rr) * 180 / Math.PI, Q = Math.sqrt(L / C) / Rr, Imax = V / Rr;
          if (api.plot) api.plot('rescv', { x: [0, 1200], y: [0, Imax * 1.15], fns: [{ f: cur(2 * Rr), col: '#9AA3B8', w: 1.6 }, { f: cur(Rr), col: '#FF6B0A' }],
            segs: fr <= 1200 ? [{ x1: fr, y1: 0, x2: fr, y2: Imax, col: '#0E3A8A', dash: [5, 4] }] : [],
            pts: [{ x: f, y: I, col: '#0E3A8A', label: n(I, 3) + ' A' }] });
          var nat = Math.abs(XL - XC) < 0.02 * Math.max(XL, XC) ? 'at resonance: X<sub>L</sub> and X<sub>C</sub> are (almost) equal, so Z is about R and the current is largest' : XL > XC ? 'inductive (f above f<sub>r</sub>): the current lags the voltage' : 'capacitive (f below f<sub>r</sub>): the current leads the voltage';
          var rows = [['X<sub>L</sub> = 2πfL', n(XL, 1) + ' Ω'], ['X<sub>C</sub> = 1/(2πfC)', n(XC, 1) + ' Ω'], ['Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²)', n(Z, 1) + ' Ω'], ['I<sub>rms</sub> = V/Z', n(I, 3) + ' A (largest possible, V/R = ' + n(Imax, 3) + ' A)'], ['Phase angle φ', n(Math.abs(ph), 1) + '°'], ['Power factor R/Z', n(Rr / Z, 3)], ['Average power I²R', n(I * I * Rr, 2) + ' W'], ['Voltages (rms)', 'V<sub>R</sub> = ' + n(I * Rr, 1) + ' V, V<sub>L</sub> = ' + n(I * XL, 1) + ' V, V<sub>C</sub> = ' + n(I * XC, 1) + ' V']];
          o.innerHTML = '<div class="oc-eq">f<sub>r</sub> = 1/(2π√(LC)) = ' + n(fr, 1) + ' Hz' + (fr > 1200 ? ' (off the graph: raise L or C)' : '') + ' · Q = (1/R)√(L/C) = ' + n(Q, 2) + '</div>' +
            '<div class="oc-scroll"><table class="oc-tbl">' + rows.map(function (r) { return '<tr><td><b style="color:var(--navy)">' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join('') + '</table></div>' +
            '<p class="oc-small">The circuit is ' + nat + '. Lower R to make the peak taller and sharper (higher Q). Near resonance V<sub>L</sub> and V<sub>C</sub> can be much bigger than the 20 V supply, yet they cancel each other.</p>';
        },
        act: function (a, S) { var fr = 1 / (2 * Math.PI * Math.sqrt(S.L * 1e-3 * S.C * 1e-6)), t = a === 'half' ? fr / 2 : a === 'dbl' ? fr * 2 : fr; S.f = Math.max(10, Math.min(1200, Math.round(t))); }
      },
      {
        id: 'phasesort', icon: '🧭', title: 'Leads, lags or in phase?', type: 'sort',
        desc: 'For each AC circuit, decide whether the current leads the voltage, lags it, or is in phase with it.',
        cats: ['Current lags voltage', 'Current leads voltage', 'In phase'],
        items: [
          ['A pure inductor across an AC source', 0, 'The source must balance the back emf L di/dt, which makes the current lag by π/2.'],
          ['A pure capacitor across an AC source', 1, 'The capacitor’s voltage builds up only after charge has flowed, so the current leads by π/2.'],
          ['A pure resistor across an AC source', 2, 'i = v/R at every instant, so they rise and fall together.'],
          ['Series RLC with X<sub>L</sub> = 80 Ω and X<sub>C</sub> = 40 Ω', 0, 'X<sub>L</sub> is greater than X<sub>C</sub>, so the circuit is inductive and tan φ = (X<sub>L</sub> − X<sub>C</sub>)/R is positive: the current lags.'],
          ['Series RLC with X<sub>L</sub> = 30 Ω and X<sub>C</sub> = 90 Ω', 1, 'X<sub>C</sub> is greater than X<sub>L</sub>, so the circuit is capacitive and the current leads.'],
          ['Series RLC at its resonant frequency', 2, 'X<sub>L</sub> = X<sub>C</sub>, so Z = R and φ = 0.'],
          ['A resistor in series with an inductor (RL circuit)', 0, 'Only inductive reactance is present, so the current lags by an angle between 0 and π/2.'],
          ['A resistor in series with a capacitor (RC circuit)', 1, 'Only capacitive reactance is present, so the current leads by an angle between 0 and π/2.'],
          ['Series RLC driven below its resonant frequency', 1, 'Below f<sub>r</sub>, X<sub>C</sub> is bigger than X<sub>L</sub>, so the circuit behaves as capacitive.'],
          ['Series RLC driven above its resonant frequency', 0, 'Above f<sub>r</sub>, X<sub>L</sub> is bigger than X<sub>C</sub>, so the circuit behaves as inductive.'],
          ['An electric heater element on the mains', 2, 'A heating element is almost a pure resistance, with a power factor close to 1.']
        ]
      },
      {
        id: 'lclab', icon: '🔋', title: 'One LC oscillation, in order', type: 'order',
        desc: 'Put the stages of one complete LC oscillation in order, starting from a fully charged capacitor.',
        items: [
          'The capacitor is fully charged (q = Q<sub>m</sub>) and the current is zero: all the energy is electric, Q<sub>m</sub>²/2C.',
          'The capacitor discharges through the inductor; the current grows and energy moves into the magnetic field.',
          'The capacitor is empty (q = 0) and the current is largest (I<sub>m</sub>): all the energy is magnetic, ½LI<sub>m</sub>².',
          'The inductor keeps the current flowing, charging the capacitor with the opposite polarity; the current falls.',
          'The capacitor is fully charged the other way (q = −Q<sub>m</sub>) and the current is zero again.',
          'The capacitor discharges in the reverse direction; the current is largest the other way when q = 0.',
          'The capacitor charges back to its first polarity: one full period T = 2π√(LC) is complete.'
        ],
        done: 'That is one full LC oscillation. With no resistance it would repeat for ever, with the total energy unchanged.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'flux', q: 'The SI unit of magnetic flux is', o: ['tesla', 'weber', 'henry', 'ampere per metre'], a: 1, why: 'Flux = BA cos θ, so its unit is T m², called the weber (Wb). The tesla is the unit of B and the henry is the unit of inductance.' },
      { t: 'MCQ', topic: 'flux', q: 'A coil of area A is placed in a uniform field B with its plane parallel to the field. The flux through it is', o: ['BA', 'BA/2', 'zero', 'BA/√2'], a: 2, why: 'With the plane parallel to B, the normal is at 90° to B, so Φ = BA cos 90° = 0.' },
      { t: 'MCQ', topic: 'flux', q: 'Lenz’s law is a consequence of the law of conservation of', o: ['charge', 'momentum', 'mass', 'energy'], a: 3, why: 'The induced current opposes the change, so work must be done against it; that work becomes electrical energy. If it aided the change, energy would be created from nothing.' },
      { t: 'MCQ', topic: 'flux', q: 'In Fleming’s right hand rule, the middle finger points along', o: ['the induced current', 'the magnetic field', 'the motion of the conductor', 'the force on the conductor'], a: 0, why: 'Forefinger: field; thumb: motion of the conductor; middle finger: induced current.' },
      { t: 'MCQ', topic: 'motion', q: 'A rod 2 m long moves at 5 m s⁻¹ at right angles to a uniform field of 0.1 T and to its own length. The emf across its ends is', o: ['0.25 V', '10 V', '1 V', '0.1 V'], a: 2, why: 'ε = Blv = 0.1 × 2 × 5 = 1 V.' },
      { t: 'MCQ', topic: 'motion', q: 'Eddy current loss in the core of a transformer is reduced by', o: ['using a laminated core', 'using a solid iron core', 'using thick copper wire', 'raising the frequency'], a: 0, why: 'Thin sheets insulated from one another break the large eddy current loops. Thick wire reduces copper loss, not eddy loss.' },
      { t: 'MCQ', topic: 'induct', q: 'For a long solenoid of fixed length and area of cross-section, the self-inductance is proportional to (N = total number of turns)', o: ['N', 'N²', '1/N', '√N'], a: 1, why: 'L = μ₀N²A/l: more turns give a stronger field and also more turns for that field to link.' },
      { t: 'MCQ', topic: 'induct', q: 'One henry is the same as', o: ['1 V A s⁻¹', '1 Ω s⁻¹', '1 V s A⁻¹', '1 Wb A'], a: 2, why: 'From ε = L di/dt, L = ε/(di/dt), so 1 H = 1 V / (1 A s⁻¹) = 1 V s A⁻¹ (= 1 Wb A⁻¹ = 1 Ω s).' },
      { t: 'MCQ', topic: 'induct', q: 'An inductor of 2 H carries a steady current of 3 A. The energy stored in it is', o: ['9 J', '3 J', '6 J', '18 J'], a: 0, why: 'U = ½Li² = ½ × 2 × 3² = 9 J.' },
      { t: 'MCQ', topic: 'gen', q: 'In the large alternators used in power stations,', o: ['the field magnets rotate and the armature is stationary', 'the armature rotates and the field magnets are stationary', 'both the armature and the field magnets rotate', 'neither part moves; the core vibrates'], a: 0, why: 'A stationary armature is easy to insulate and its large output is taken from fixed terminals; only a small DC goes to the rotating field.' },
      { t: 'MCQ', topic: 'gen', q: 'In a three-phase alternator, the three emfs differ in phase by', o: ['60°', '90°', '180°', '120°'], a: 3, why: 'The three windings are placed 120° apart, so each emf is 120° (2π/3) behind the one before.' },
      { t: 'MCQ', topic: 'trans', q: 'An ideal step-up transformer has K = 10. Its primary takes 5 A from a 220 V supply. The secondary current is', o: ['50 A', '5 A', '2200 A', '0.5 A'], a: 3, why: 'I<sub>s</sub> = I<sub>p</sub>/K = 5/10 = 0.5 A; the voltage rises to 2200 V and the power stays 1100 W.' },
      { t: 'MCQ', topic: 'trans', q: 'Hysteresis loss in a transformer is reduced by', o: ['laminating the core', 'making the core of silicon steel', 'winding the secondary over the primary', 'using thick wires'], a: 1, why: 'Silicon steel has a narrow hysteresis loop, so little energy is lost in each cycle of magnetisation. Lamination cuts eddy loss; winding one coil over the other cuts flux leakage.' },
      { t: 'MCQ', topic: 'acval', q: 'The rms value of the voltage v = 311 sin 314t volt is about', o: ['311 V', '198 V', '220 V', '157 V'], a: 2, why: 'V<sub>rms</sub> = V<sub>m</sub>/√2 = 311 × 0.707 ≈ 220 V.' },
      { t: 'MCQ', topic: 'rlc1', q: 'In a circuit containing only a capacitor, the current', o: ['lags the voltage by π/2', 'is in phase with the voltage', 'leads the voltage by π', 'leads the voltage by π/2'], a: 3, why: 'q = CV_m sin ωt gives i = dq/dt = I<sub>m</sub> sin(ωt + π/2).' },
      { t: 'MCQ', topic: 'rlc1', q: 'The capacitive reactance offered to a steady direct current is', o: ['zero', 'infinite', 'equal to 1/C', 'equal to C'], a: 1, why: 'For DC, f = 0, so X<sub>C</sub> = 1/(2πfC) becomes infinite: a capacitor blocks DC.' },
      { t: 'MCQ', topic: 'rlc', q: 'A series RLC circuit has L = 0.1 H and C = 10 µF. Its resonant frequency is about', o: ['15.9 Hz', '1000 Hz', '159 Hz', '1590 Hz'], a: 2, why: 'f<sub>r</sub> = 1/(2π√(LC)) = 1/(2π√(10⁻⁶)) = 1/(2π × 10⁻³) ≈ 159 Hz. (1000 is ω<sub>r</sub> in rad s⁻¹.)' },
      { t: 'MCQ', topic: 'rlc', q: 'At resonance, the impedance of a series RLC circuit is', o: ['equal to R, its least value', 'at its largest value', 'zero', 'equal to X<sub>L</sub> + X<sub>C</sub>'], a: 0, why: 'X<sub>L</sub> = X<sub>C</sub>, so Z = √(R² + 0) = R, the smallest value Z can take.' },
      { t: 'MCQ', topic: 'power', q: 'The power factor of a circuit containing only a pure inductor is', o: ['1', '0.5', '0.707', '0'], a: 3, why: 'The current lags by 90°, so cos φ = cos 90° = 0 and no average power is used.' },
      { t: 'MCQ', topic: 'power', q: 'The wattless component of an alternating current is', o: ['$I_{rms}\\cos\\phi$', '$I_{rms}\\sin\\phi$', '$I_{rms}\\tan\\phi$', '$I_{rms}/\\sqrt{2}$'], a: 1, why: 'The component at 90° to the voltage, I<sub>rms</sub> sin φ, takes no average power.' },
      { t: 'MCQ', topic: 'lc', q: 'In an ideal LC circuit, at the instant the capacitor is fully discharged,', o: ['the current is zero', 'all the energy is in the capacitor', 'the current is largest and all the energy is magnetic', 'the total energy is zero'], a: 2, why: 'With q = 0 the electric energy is zero, so the whole energy Q<sub>m</sub>²/2C is in the inductor as ½LI<sub>m</sub>², with the current at its peak.' },
      { t: 'AR', topic: 'flux', as: 'An emf is induced in a coil whenever the flux linked with it changes, even if the coil is not part of a closed circuit.', re: 'Faraday’s law gives the induced emf as the rate of change of flux linkage; a closed path is needed only for a current to flow.', a: 0, why: 'Both are true, and R explains A: the emf depends only on dΦ/dt; closing the circuit merely lets a current flow.' },
      { t: 'AR', topic: 'trans', as: 'The core of a transformer is laminated.', re: 'Laminating the core reduces hysteresis loss.', a: 2, why: 'A is true, but R is false: lamination reduces eddy current loss. Hysteresis loss is reduced by using silicon steel.' },
      { t: 'AR', topic: 'acval', as: 'The rms value of a sinusoidal alternating current is 0.707 times its peak value.', re: 'The average value of a sinusoidal alternating current over a complete cycle is zero.', a: 1, why: 'Both statements are true, but the zero full-cycle average does not explain the factor 0.707, which comes from averaging i² and taking the square root.' },
      { t: 'AR', topic: 'rlc', as: 'At resonance in a series RLC circuit, the voltage across the inductor is always less than the supply voltage.', re: 'At resonance, the voltages across L and C are equal in size and opposite in phase.', a: 3, why: 'A is false: at resonance V<sub>L</sub> = Q × V, which is often many times the supply voltage. R is true: V<sub>L</sub> and V<sub>C</sub> cancel, so the supply sees only R.' },
      { t: 'SA', m: 2, topic: 'flux', q: 'State Faraday’s laws of electromagnetic induction.',
        sol: '<p><b>First law:</b> whenever the magnetic flux linked with a closed circuit changes, an emf is induced in it, and it lasts only as long as the change in flux continues.</p><p><b>Second law:</b> the size of the induced emf is equal to the rate of change of flux linkage: $\\varepsilon = -\\frac{d(N\\Phi_B)}{dt}$, where the minus sign shows that the emf opposes the change (Lenz’s law).</p>' },
      { t: 'SA', m: 2, topic: 'flux', q: 'State Lenz’s law. The north pole of a bar magnet is pushed towards a closed coil. What polarity does the near face of the coil take, and why?',
        sol: '<p><b>Lenz’s law:</b> the direction of the induced current is such that it opposes the cause that produces it.</p><p>The near face of the coil becomes a <b>north pole</b>. The induced current (anticlockwise as seen from the magnet) makes this face north so that it repels the approaching north pole and opposes the increase in flux. Work done against this repulsion becomes electrical energy.</p>' },
      { t: 'SA', m: 2, topic: 'motion', q: 'What are eddy currents? Give two applications.',
        sol: '<p>When a bulk piece of metal is placed in a changing magnetic flux, or moves in a field, induced currents flow in closed loops inside it, like whirlpools. These are <b>eddy currents</b> (Foucault currents); they oppose the change that produces them.</p><p>Applications (any two): induction stove, eddy current brakes in electric trains, eddy current testing for hidden cracks, electromagnetic damping in galvanometers.</p>' },
      { t: 'SA', m: 2, topic: 'induct', q: 'Define the self-inductance of a coil. Define its SI unit.',
        sol: '<p>The self-inductance L of a coil is the flux linkage with the coil per unit current in it: $L = \\frac{N\\Phi_B}{i}$. Equivalently, it is the emf induced in the coil per unit rate of change of current: $L = \\frac{-\\varepsilon}{di/dt}$.</p><p>Its unit is the <b>henry</b>: a coil has a self-inductance of 1 H if an emf of 1 V is induced in it when the current changes at 1 A s⁻¹ (1 H = 1 V s A⁻¹ = 1 Wb A⁻¹).</p>' },
      { t: 'SA', m: 2, topic: 'trans', q: 'A transformer takes 4 A from a 220 V supply and delivers 20 A at 42 V. Find its efficiency.',
        sol: '<p>Input power $= V_pI_p = 220\\times4 = 880\\,\\text{W}$.</p><p>Output power $= V_sI_s = 42\\times20 = 840\\,\\text{W}$.</p><p>$\\eta = \\frac{840}{880}\\times100\\% = $ <b>95.5%</b>.</p>' },
      { t: 'SA', m: 2, topic: 'acval', q: 'Define the rms value of an alternating current. How is it related to the peak value?',
        sol: '<p>The rms (root mean square) or effective value of an alternating current is the square root of the mean of the squares of its instantaneous values over a complete cycle. It equals the steady current that would produce the same heat in a given resistor in the same time.</p><p>$I_{rms} = \\frac{I_m}{\\sqrt{2}} = 0.707\\,I_m$.</p>' },
      { t: 'SA', m: 2, topic: 'rlc1', q: 'Find the reactance of a 25 µF capacitor at 50 Hz and at 200 Hz.',
        sol: '<p>$X_C = \\frac{1}{2\\pi fC}$.</p><p>At 50 Hz: $X_C = \\frac{1}{2\\pi\\times50\\times25\\times10^{-6}} = $ <b>127.3 Ω</b>.</p><p>At 200 Hz (four times the frequency): $X_C = \\frac{127.3}{4} = $ <b>31.8 Ω</b>. The reactance falls as the frequency rises.</p>' },
      { t: 'SA', m: 2, topic: 'power', q: 'What is wattless current? When is the whole current wattless?',
        sol: '<p>If the current $I_{rms}$ differs in phase from the voltage by φ, it can be split into $I_{rms}\\cos\\phi$ along the voltage and $I_{rms}\\sin\\phi$ at 90° to it. The component $I_{rms}\\sin\\phi$ takes no average power and is called the <b>wattless current</b>.</p><p>The whole current is wattless when φ = 90°, that is in a circuit with only a pure inductor or only a pure capacitor (power factor zero).</p>' },
      { t: 'SA', m: 3, topic: 'motion', q: 'Using the Lorentz force, show that the emf across a rod of length l moving with velocity v perpendicular to a uniform field B is Blv.',
        sol: '<ol><li>Draw the rod PQ moving to the right in a field into the page; its free electrons move with it at velocity v.</li><li>Each electron feels the Lorentz force $\\vec{F}_B = -e(\\vec{v}\\times\\vec{B})$, of size evB, along the rod from P towards Q. Electrons collect at Q and P becomes positive.</li><li>The separated charges set up an electric field E from P to Q, which pushes electrons back with a force eE.</li><li>In the steady state the forces balance: $eE = evB$, so $E = vB$.</li><li>The potential difference across the rod is the emf: $\\varepsilon = El = Blv$.</li></ol>' },
      { t: 'SA', m: 3, topic: 'induct', q: 'Derive an expression for the energy stored in an inductor carrying a current i. Hence obtain the energy density of a magnetic field.',
        sol: '<ol><li>When the current grows, the back emf $\\varepsilon = -L\\frac{di}{dt}$ opposes it, so the source does work against it.</li><li>Work in time dt: $dW = -\\varepsilon i\\,dt = Li\\,di$.</li><li>Total work from 0 to i: $W = \\int_{0}^{i} Li\\,di = \\frac{1}{2}Li^{2}$. This is stored as magnetic energy: $U_B = \\frac{1}{2}Li^{2}$.</li><li>For a long solenoid, $L = \\mu_0 n^{2}Al$ and $B = \\mu_0 ni$, so $U_B = \\frac{B^{2}}{2\\mu_0}\\times Al$.</li><li>Dividing by the volume Al: energy density $u_B = \\frac{B^{2}}{2\\mu_0}$.</li></ol>' },
      { t: 'SA', m: 3, topic: 'gen', q: 'Give the advantages of an alternator with a stationary armature and a rotating field.',
        sol: '<ol><li>The current is drawn directly from fixed terminals on the stator, without brushes or slip rings carrying the large output current.</li><li>A stationary armature is easier to insulate, so very high voltages can be produced.</li><li>Only a small, low-voltage direct current has to be fed to the rotating field winding, through two slip rings.</li><li>The stationary armature winding can be made mechanically more rigid, so it withstands the large forces on it.</li></ol>' },
      { t: 'SA', m: 3, topic: 'trans', q: 'Explain the energy losses in a transformer and how each can be reduced.',
        sol: '<ol><li><b>Core (iron) losses:</b> (a) <i>hysteresis loss</i>, the energy lost in magnetising the core back and forth every cycle; reduced by using a core of silicon steel. (b) <i>Eddy current loss</i>, heating by eddy currents in the core; reduced by using a laminated core.</li><li><b>Copper loss:</b> I²R heating in the resistance of the windings; reduced by using thick wires of low resistance.</li><li><b>Flux leakage:</b> not all the flux of the primary links the secondary; reduced by winding the two coils one over the other.</li></ol>' },
      { t: 'SA', m: 3, topic: 'acval', q: 'An alternating voltage is given by v = 200 sin 100πt volt. Find (i) the peak and rms values, (ii) the frequency and period, (iii) the voltage at t = 1/300 s.',
        sol: '<p>(i) $V_m = 200\\,\\text{V}$; $V_{rms} = \\frac{200}{\\sqrt{2}} = 141.4\\,\\text{V}$.</p><p>(ii) $\\omega = 100\\pi = 2\\pi f$, so $f = 50\\,\\text{Hz}$ and $T = \\frac{1}{f} = 0.02\\,\\text{s}$.</p><p>(iii) $\\omega t = \\frac{100\\pi}{300} = \\frac{\\pi}{3}$, so $v = 200\\sin 60^{\\circ} = 200\\times0.866 = $ <b>173.2 V</b>.</p>' },
      { t: 'SA', m: 3, topic: 'rlc', q: 'A series RLC circuit has R = 20 Ω, L = 50 mH and C = 20 µF. Find its resonant frequency and Q factor.',
        sol: '<p>$\\omega_r = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.05\\times20\\times10^{-6}}} = \\frac{1}{\\sqrt{10^{-6}}} = 1000\\,\\text{rad s}^{-1}$.</p><p>$f_r = \\frac{\\omega_r}{2\\pi} = \\frac{1000}{2\\pi} = $ <b>159.2 Hz</b>.</p><p>$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{20}\\sqrt{\\frac{0.05}{20\\times10^{-6}}} = \\frac{\\sqrt{2500}}{20} = \\frac{50}{20} = $ <b>2.5</b>. (Check: $\\frac{\\omega_rL}{R} = \\frac{1000\\times0.05}{20} = 2.5$.)</p>' },
      { t: 'SA', m: 3, topic: 'power', q: 'A coil of resistance 30 Ω and inductive reactance 40 Ω is connected to a 200 V (rms), 50 Hz supply. Find the current, the power factor and the power used.',
        sol: '<p>$Z = \\sqrt{R^{2} + X_L^{2}} = \\sqrt{30^{2} + 40^{2}} = 50\\,\\Omega$.</p><p>$I_{rms} = \\frac{V_{rms}}{Z} = \\frac{200}{50} = $ <b>4 A</b>.</p><p>Power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50} = $ <b>0.6</b> (current lagging).</p><p>$P = V_{rms}I_{rms}\\cos\\phi = 200\\times4\\times0.6 = $ <b>480 W</b> (check: $I^{2}R = 16\\times30 = 480\\,\\text{W}$).</p>' },
      { t: 'SA', m: 3, topic: 'lc', q: 'Write any three analogies between LC oscillations and the oscillations of a mass on a spring.',
        sol: '<table class="oc-tbl"><tr><th>Spring and mass</th><th>LC circuit</th></tr><tr><td>Displacement x</td><td>Charge q</td></tr><tr><td>Velocity v</td><td>Current i</td></tr><tr><td>Mass m</td><td>Inductance L</td></tr><tr><td>Force constant k</td><td>1/C</td></tr><tr><td>Kinetic energy ½mv²</td><td>Magnetic energy ½Li²</td></tr><tr><td>Potential energy ½kx²</td><td>Electric energy q²/2C</td></tr></table><p>Any three rows earn the marks. Both systems obey an equation of the form $\\frac{d^{2}x}{dt^{2}} = -\\omega^{2}x$, with $\\omega = \\sqrt{k/m}$ and $\\omega = \\frac{1}{\\sqrt{LC}}$.</p>' },
      { t: 'SA', m: 5, topic: 'induct', q: 'Obtain an expression for the mutual inductance between two long coaxial solenoids, and show that M₁₂ = M₂₁.',
        sol: '<p><i>Diagram:</i> draw two coaxial solenoids of the same length l, the inner one (2) inside the outer one (1), and mark n₁, A₁, n₂, A₂ and l.</p><ol><li>Solenoid 1 (outer): $n_1$ turns per unit length, area $A_1$. Solenoid 2 (inner): $n_2$ turns per unit length, area $A_2$, with $A_2 \\lt A_1$.</li><li><b>Current $i_1$ in solenoid 1.</b> Field inside it: $B_1 = \\mu_0 n_1 i_1$. It passes through each turn of solenoid 2 over the area $A_2$.</li><li>Flux linkage with solenoid 2: $N_2\\Phi_{21} = (n_2 l)(\\mu_0 n_1 i_1 A_2) = \\mu_0 n_1 n_2 A_2 l\\,i_1$.</li><li>Since $N_2\\Phi_{21} = M_{21}i_1$: $M_{21} = \\mu_0 n_1 n_2 A_2 l$.</li><li><b>Current $i_2$ in solenoid 2.</b> Its field $B_2 = \\mu_0 n_2 i_2$ exists only inside solenoid 2, over the area $A_2$.</li><li>Flux linkage with solenoid 1: $N_1\\Phi_{12} = (n_1 l)(\\mu_0 n_2 i_2 A_2) = \\mu_0 n_1 n_2 A_2 l\\,i_2$, so $M_{12} = \\mu_0 n_1 n_2 A_2 l$.</li><li>Hence $M_{12} = M_{21} = M = \\mu_0 n_1 n_2 A_2 l$.</li><li>With a medium of relative permeability $\\mu_r$ inside: $M = \\mu_0\\mu_r n_1 n_2 A_2 l$. M depends on the turns, the common area, the length, the medium and the relative position of the coils.</li></ol>' },
      { t: 'SA', m: 5, topic: 'gen', q: 'Explain the principle, construction and working of a single-phase AC generator, and obtain the expression for the emf.',
        sol: '<p><b>Principle:</b> electromagnetic induction. When the flux linked with a coil changes, an emf is induced in it; a coil and a magnetic field in relative rotation give a sinusoidal emf.</p><p><b>Construction</b> (draw the stator with armature windings and the rotor with N and S field poles): the <i>stator</i> is the fixed part, a laminated core with slots holding the armature windings; the <i>rotor</i> carries the field magnets (electromagnets fed with DC through two slip rings) and is turned by a turbine. In a single-phase alternator the armature conductors are joined to form one circuit.</p><p><b>Working and emf:</b></p><ol><li>As the rotor turns, the flux linked with the armature coil changes. Take a coil of N turns, area A, in a field B, with relative angular velocity ω; at t = 0 its plane is perpendicular to B.</li><li>At time t the angle between the field and the normal is θ = ωt, so the flux linkage is $NBA\\cos\\omega t$.</li><li>$\\varepsilon = -\\frac{d}{dt}(NBA\\cos\\omega t) = NBA\\omega\\sin\\omega t = \\varepsilon_m\\sin\\omega t$, with $\\varepsilon_m = NBA\\omega$.</li><li>The emf is zero when the plane of the coil is perpendicular to B and largest when it is parallel to B; it reverses every half rotation, so it is alternating, with frequency $f = \\frac{\\omega}{2\\pi}$.</li><li>Draw the graph of ε against ωt: one sine wave per rotation of a two-pole field.</li></ol>' },
      { t: 'SA', m: 5, topic: 'trans', q: 'Explain the principle, construction and working of a transformer. Derive the relation between the voltages, currents and number of turns, and define its efficiency.',
        sol: '<p><b>Principle:</b> mutual induction between two coils wound on a common core.</p><p><b>Construction</b> (draw the core with primary and secondary windings): two coils, the primary ($N_p$ turns) and the secondary ($N_s$ turns), are wound on a closed laminated core of soft iron (silicon steel), insulated from each other. Step-up: $N_s \\gt N_p$; step-down: $N_s \\lt N_p$.</p><p><b>Working:</b></p><ol><li>An alternating voltage $V_p$ on the primary sets up an alternating flux in the core, which links every turn of both coils. Let the flux per turn be $\\Phi_B$.</li><li>Back emf in the primary: $\\varepsilon_p = -N_p\\frac{d\\Phi_B}{dt}$; for a coil of negligible resistance $V_p = N_p\\frac{d\\Phi_B}{dt}$ in size.</li><li>Emf in the secondary: $\\varepsilon_s = -N_s\\frac{d\\Phi_B}{dt}$, so $V_s = N_s\\frac{d\\Phi_B}{dt}$ in size.</li><li>Dividing: $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = K$, the transformation ratio.</li><li>For an ideal transformer, input power = output power: $V_pI_p = V_sI_s$, so $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$. A step-up transformer raises the voltage and lowers the current by the same factor.</li></ol><p><b>Efficiency:</b> $\\eta = \\frac{\\text{output power}}{\\text{input power}}\\times100\\% = \\frac{V_sI_s}{V_pI_p}\\times100\\%$. It is less than 100% because of hysteresis, eddy current, copper and flux leakage losses.</p>' },
      { t: 'SA', m: 5, topic: 'rlc', q: 'A resistor R, an inductor L and a capacitor C are connected in series to an AC source v = V<sub>m</sub> sin ωt. Using a phasor diagram, obtain the impedance and the phase angle. Discuss the three cases: X<sub>L</sub> greater than X<sub>C</sub>, X<sub>L</sub> less than X<sub>C</sub>, and X<sub>L</sub> equal to X<sub>C</sub>.',
        sol: '<p><i>Diagram:</i> draw the series circuit and the phasor diagram with $I_m$ along the x-axis, $V_R$ along it, $V_L$ up, $V_C$ down and the resultant $V_m$ at angle φ.</p><ol><li>The same current flows through R, L and C. Peak voltages: $V_R = I_mR$ (in phase with I), $V_L = I_mX_L$ (leads I by π/2), $V_C = I_mX_C$ (lags I by π/2).</li><li>Taking $V_L \\gt V_C$, the net voltage along y is $V_L - V_C$, and $V_m = \\sqrt{V_R^{2} + (V_L - V_C)^{2}}$.</li><li>$V_m = I_m\\sqrt{R^{2} + (X_L - X_C)^{2}}$, so $I_m = \\frac{V_m}{Z}$ with impedance $Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$.</li><li>Phase angle: $\\tan\\phi = \\frac{V_L - V_C}{V_R} = \\frac{X_L - X_C}{R}$.</li></ol><p><b>Cases:</b> (a) $X_L \\gt X_C$: φ is positive, the circuit is inductive, the voltage leads the current: $i = I_m\\sin(\\omega t - \\phi)$. (b) $X_L \\lt X_C$: the circuit is capacitive and the current leads the voltage: $i = I_m\\sin(\\omega t + \\phi)$. (c) $X_L = X_C$: φ = 0, Z = R, the circuit is purely resistive and the current is largest; this is resonance, at $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$.</p>' },
      { t: 'SA', m: 5, topic: 'power', q: 'Derive an expression for the average power in an AC circuit. Discuss the power in a pure resistor, a pure inductor (or capacitor) and a series RLC circuit.',
        sol: '<ol><li>Let $v = V_m\\sin\\omega t$ and $i = I_m\\sin(\\omega t + \\phi)$.</li><li>Instantaneous power: $p = vi = V_mI_m\\sin\\omega t\\,\\sin(\\omega t + \\phi)$.</li><li>Expand: $p = V_mI_m\\left[\\sin^{2}\\omega t\\cos\\phi + \\sin\\omega t\\cos\\omega t\\sin\\phi\\right]$.</li><li>Over a complete cycle the mean of $\\sin^{2}\\omega t$ is ½ and the mean of $\\sin\\omega t\\cos\\omega t$ is 0.</li><li>$P_{av} = \\frac{V_mI_m}{2}\\cos\\phi = V_{rms}I_{rms}\\cos\\phi$. Here $V_{rms}I_{rms}$ is the apparent power (VA) and cos φ is the power factor.</li></ol><p><b>Cases:</b> (i) Pure resistor: φ = 0, cos φ = 1, $P = V_{rms}I_{rms}$, the largest possible. (ii) Pure inductor or capacitor: φ = π/2, cos φ = 0, P = 0; the current is wattless. (iii) Series RLC: $\\cos\\phi = \\frac{R}{Z}$, so $P = V_{rms}I_{rms}\\frac{R}{Z} = I_{rms}^{2}R$; at resonance Z = R, cos φ = 1 and the power is largest.</p>' },
      { t: 'SA', m: 5, topic: 'lc', q: 'What are LC oscillations? Show that the total energy is conserved during LC oscillations.',
        sol: '<p>When a charged capacitor is connected across an inductor (of negligible resistance), the charge and current oscillate as energy passes back and forth between the capacitor’s electric field and the inductor’s magnetic field. These are LC oscillations, with $\\omega = \\frac{1}{\\sqrt{LC}}$. (Draw the LC circuit and, if time allows, the graph of $U_E$ and $U_B$ against t.)</p><ol><li>Total energy at any instant: $U = \\frac{q^{2}}{2C} + \\frac{1}{2}Li^{2}$.</li><li><b>Case 1</b>, q = Q<sub>m</sub>, i = 0: $U = \\frac{Q_m^{2}}{2C}$ (all electric).</li><li><b>Case 2</b>, q = 0, i = I<sub>m</sub>: $U = \\frac{1}{2}LI_m^{2} = \\frac{1}{2}LQ_m^{2}\\omega^{2} = \\frac{Q_m^{2}}{2C}$, using $I_m = Q_m\\omega$ and $\\omega^{2} = \\frac{1}{LC}$ (all magnetic).</li><li><b>Case 3</b>, any instant: $q = Q_m\\cos\\omega t$, $i = -Q_m\\omega\\sin\\omega t$. Then $U_E = \\frac{Q_m^{2}\\cos^{2}\\omega t}{2C}$ and $U_B = \\frac{1}{2}LQ_m^{2}\\omega^{2}\\sin^{2}\\omega t = \\frac{Q_m^{2}\\sin^{2}\\omega t}{2C}$.</li><li>$U = \\frac{Q_m^{2}}{2C}(\\cos^{2}\\omega t + \\sin^{2}\\omega t) = \\frac{Q_m^{2}}{2C}$.</li><li>The total energy is the same in every case, so energy is conserved; it only changes between electric and magnetic forms.</li></ol>' }
    ],
    cards: [
      ['Magnetic flux', '$\\Phi_B = BA\\cos\\theta$, θ between B and the normal; unit weber (T m²).'],
      ['Faraday’s second law', '$\\varepsilon = -\\frac{d(N\\Phi_B)}{dt}$; the minus sign is Lenz’s law.'],
      ['Lenz’s law', 'The induced current opposes the cause that produces it; it follows from conservation of energy.'],
      ['Fleming’s right hand rule', 'Forefinger: field. Thumb: motion of the conductor. Middle finger: induced current.'],
      ['Motional emf', '$\\varepsilon = Blv$; for a rod rotating about one end, $\\varepsilon = \\frac{1}{2}B\\omega l^{2}$.'],
      ['Eddy currents', 'Whirling induced currents in bulk metal. Used in induction stoves, brakes, crack testing and damping; reduced by laminating.'],
      ['Self-inductance of a long solenoid', '$L = \\mu_0 n^{2}Al = \\frac{\\mu_0N^{2}A}{l}$; unit henry (V s A⁻¹).'],
      ['Energy in an inductor', '$U_B = \\frac{1}{2}Li^{2}$; energy density $u_B = \\frac{B^{2}}{2\\mu_0}$.'],
      ['Mutual inductance of coaxial solenoids', '$M = \\mu_0 n_1 n_2 A_2 l$, with $A_2$ the area of the inner solenoid; $M_{12} = M_{21}$.'],
      ['Three ways to induce an emf', 'Change B, change the area A, or change the angle θ between B and the normal.'],
      ['AC generator emf', '$\\varepsilon = NBA\\omega\\sin\\omega t$, peak $\\varepsilon_m = NBA\\omega$.'],
      ['Three-phase alternator', 'Three windings 120° apart give three emfs 120° out of phase.'],
      ['Transformer ratio', '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = K$; K greater than 1 for step-up.'],
      ['Transformer losses and cures', 'Hysteresis: silicon steel. Eddy current: lamination. Copper: thick wire. Flux leakage: coils one over the other.'],
      ['Why transmit at high voltage', 'For the same power, current falls as voltage rises, and the line loss $I^{2}R$ falls with the square of the current.'],
      ['Mean and rms values', '$I_{av} = \\frac{2I_m}{\\pi} = 0.637\\,I_m$ over a half cycle; $I_{rms} = \\frac{I_m}{\\sqrt{2}} = 0.707\\,I_m$.'],
      ['Pure R, L and C', 'R: in phase. L: current lags by π/2, $X_L = \\omega L$. C: current leads by π/2, $X_C = \\frac{1}{\\omega C}$.'],
      ['Series RLC impedance', '$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}$, $\\tan\\phi = \\frac{X_L - X_C}{R}$.'],
      ['Resonance', '$X_L = X_C$, $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$, Z = R least, current largest, φ = 0.'],
      ['Q factor', '$Q = \\frac{\\omega_rL}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$; the voltage magnification at resonance.'],
      ['Average power', '$P = V_{rms}I_{rms}\\cos\\phi$; power factor $\\cos\\phi = \\frac{R}{Z}$.'],
      ['Wattless current', '$I_{rms}\\sin\\phi$; the whole current is wattless in a pure L or pure C (φ = 90°).'],
      ['LC oscillations', '$\\omega = \\frac{1}{\\sqrt{LC}}$; total energy $\\frac{Q_m^{2}}{2C}$ stays constant, passing between C and L.']
    ],
    exam: {
      intro: 'Unit 4 is one of the longest in Volume 1 and supplies questions in every part of the paper: one-mark questions on rules and units, short definitions in Part II, numericals on transformers, reactance and resonance in Part III, and descriptive or derivation answers (AC generator, transformer, series RLC, mutual inductance, LC energy) in Part IV.',
      steps: [
        'Learn the induction ideas first in one sitting: flux, Faraday’s laws, Lenz’s law with its energy argument, Fleming’s rule and motional emf.',
        'Group the derivations by method: flux linkage per unit current (L and M); rate of change of flux (generator, transformer, changing area); phasors (R, L, C and RLC); time averages (mean, rms and power).',
        'For the two big descriptive answers, the AC generator and the transformer, use the headings principle, construction, working and formula, and practise the diagram until it takes under two minutes.',
        'Work the numericals daily: transformer turns and efficiency, rms and peak values, reactance, impedance, resonant frequency and power factor.',
        'Use the resonance lab to see why the current peaks at $f_r$ and how R changes the sharpness; then the LC order lab to fix the energy cycle.'
      ],
      present: [
        'Write the formula, substitute with units, then give the answer with its unit; for phase, say who leads and by how much.',
        'In phasor answers draw the current phasor along the x-axis for a series circuit and mark $V_R$, $V_L$, $V_C$, the resultant and φ.',
        'Where a sign matters (Lenz’s law, back emf), say in words what the induced current or emf opposes.'
      ],
      traps: [
        'Taking θ in $\\Phi_B = BA\\cos\\theta$ as the angle between B and the plane of the coil; it is the angle between B and the normal.',
        'Saying lamination reduces hysteresis loss; it reduces eddy current loss. Silicon steel reduces hysteresis loss.',
        'Mixing up which element leads: in an inductor the voltage leads the current; in a capacitor the current leads the voltage.',
        'Giving the resonant angular frequency 1/√(LC) when the frequency in hertz is asked; divide by 2π.',
        'Using the area of the outer solenoid in the mutual inductance of coaxial solenoids; only the inner area $A_2$ carries the common flux.',
        'Using peak values in $P = V_{rms}I_{rms}\\cos\\phi$, or forgetting the power factor.'
      ],
      plan: [
        ['Week 1', 'Topics 1 to 3: flux, Faraday and Lenz, motional emf, eddy currents, self and mutual inductance. Write the L, energy and M derivations twice and work the induction calculator.'],
        ['Week 2', 'Topics 4 to 6: methods of inducing emf, AC generator, transformer, mean and rms values. Practise both descriptive answers with diagrams and work the generator and transformer calculator.'],
        ['Week 3', 'Topics 7 to 10: pure R, L, C, series RLC, resonance and Q, power, LC oscillations. Use the resonance lab, the phase sort and the AC calculator.'],
        ['Before the exam', 'Do all the practice questions on paper with timed 5-mark answers, then revise the cards and the formula sheet.']
      ]
    }
  };
})();
