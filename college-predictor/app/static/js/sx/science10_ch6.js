/* Science Studio (CBSE Class 10), Chapter 6 Control and Coordination: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 6; agrees with the lesson page static/js/science10_ch6.js. Diagrams are simplified schematics. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var PINK = '#ffdede';
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function lead(px, py, lx, ly) { return F.line(px, py, lx, ly, { c: C.mut, w: 0.9 }) + F.dot(px, py, C.ink, 1.6); }
  function blob(pts, o) {
    var n = pts.length, d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]), i;
    for (i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += ' C' + r1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + r1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + r1(p2[0]) + ' ' + r1(p2[1]);
    }
    return F.path(d + ' Z', o);
  }
  function rell(cx, cy, rx, ry, a, fill, c, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')" fill="' + fill + '" stroke="' + c + '" stroke-width="' + (w || 1.4) + '"/>'; }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 6, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }) + F.lab(x + w / 2, y + h / 2, t, { s: o.s || 10, b: 1, c: o.tc || C.navy }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figNeuron() {
    var s = '';
    [[24, 32, 10, 22], [10, 22, 4, 16], [10, 22, 5, 29], [22, 46, 8, 52], [8, 52, 3, 47], [8, 52, 6, 60], [30, 28, 26, 16], [26, 16, 20, 11], [40, 50, 44, 62]].forEach(function (l) { s += F.line(l[0], l[1], l[2], l[3], { c: C.navy, w: 1.3 }); });
    s += F.line(46, 40, 160, 40, { c: C.navy, w: 3 });
    [[160, 40, 176, 30], [160, 40, 180, 40], [160, 40, 176, 50], [168, 40, 172, 34]].forEach(function (l) { s += F.line(l[0], l[1], l[2], l[3], { c: C.navy, w: 1.4 }); });
    [[176, 30], [180, 40], [176, 50]].forEach(function (p) { s += F.circ(p[0], p[1], 3, { fill: C.or2, c: C.navy, w: 1.1 }); });
    s += blob([[22, 30], [36, 25], [48, 36], [44, 50], [30, 54], [20, 44]], { fill: C.f2, c: C.navy, w: 1.4 }) + F.circ(33, 40, 5, { fill: '#ffffff', c: C.navy, w: 1.1 }) + F.dot(33, 40, C.navy, 2);
    s += F.arrow(84, 27, 150, 27, { c: C.or, w: 1.6, h: 6 }) + N(122, 16, 'impulse', { c: C.or, b: 1 });
    s += lead(26, 17, 40, 10) + N(42, 10, 'dendrites', { a: 'start' }) + lead(34, 52, 34, 66) + N(34, 74, 'cell body') + lead(100, 41, 100, 60) + N(100, 68, 'axon') + lead(178, 46, 176, 66) + N(168, 74, 'nerve ending');
    return F.svg(200, 82, s, 'a neuron: dendrites pick up the message, it passes through the cell body and along the axon to the nerve ending');
  }
  function figSynapse() {
    var s = F.line(4, 44, 62, 44, { c: C.navy, w: 3 }) + F.path('M62 38 Q64 28 80 28 Q96 28 96 44 Q96 60 80 60 Q64 60 62 50 Z', { fill: C.f2, c: C.navy, w: 1.4 });
    s += F.path('M186 30 L118 30 Q106 30 106 44 Q106 58 118 58 L186 58', { fill: C.f1, c: C.navy, w: 1.4 });
    [[86, 36], [88, 46], [84, 52], [99, 38], [101, 47], [99, 54]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 2.2); });
    s += F.arrow(20, 34, 50, 34, { c: C.or, w: 1.4, h: 5 }) + F.arrow(130, 44, 170, 44, { c: C.or, w: 1.4, h: 5 });
    s += lead(101, 30, 101, 16) + N(101, 9, 'synapse', { b: 1, c: C.or }) + N(34, 76, 'nerve ending') + N(150, 76, 'next neuron') + N(36, 22, 'electrical', { s: 9.5, c: C.mut }) + N(150, 20, 'electrical', { s: 9.5, c: C.mut });
    return F.svg(190, 84, s, 'a synapse: at the nerve ending the impulse releases chemicals that cross the small gap and start a new impulse in the next neuron');
  }
  function figReflex() {
    var s = '';
    s += F.path('M10 46 Q4 38 10 28 Q12 36 16 34 Q14 42 10 46 Z', { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(22, 28, 18, 24, { r: 5, fill: C.or2, c: C.navy, w: 1.2 });
    s += F.ell(40, 100, 18, 9, PINK, C.bad) + N(40, 100, 'muscle', { s: 9, c: C.bad, b: 1 });
    s += F.circ(148, 58, 28, { fill: C.f1, c: C.navy, w: 1.5 }) + F.path('M136 46 Q148 54 160 46 Q166 58 160 70 Q148 62 136 70 Q130 58 136 46 Z', { fill: C.f3, c: C.navy, w: 1 });
    s += F.path('M38 40 Q88 20 128 42', { c: C.or, w: 2 }) + F.arrow(118, 36.5, 128, 42, { c: C.or, w: 2, h: 6 });
    s += F.line(129, 44, 130, 70, { c: C.vio, w: 2 }) + F.dot(129, 44, C.vio, 2.4) + F.dot(130, 70, C.vio, 2.4);
    s += F.path('M130 72 Q88 96 60 100', { c: C.navy, w: 2 }) + F.arrow(70, 98.7, 58, 100, { c: C.navy, w: 2, h: 6 });
    s += F.arrow(148, 30, 148, 6, { c: C.mut, w: 1.2, h: 5, dash: 1 }) + N(156, 8, 'to brain', { a: 'start', c: C.mut });
    s += N(31, 20, 'receptor') + N(98, 18, 'sensory neuron', { c: C.or, b: 1 }) + N(100, 116, 'motor neuron', { c: C.navy, b: 1 }) + N(40, 120, 'effector') +
      lead(131, 62, 140, 92) + N(150, 98, 'relay neuron', { c: C.vio, b: 1 }) + N(180, 40, 'spinal', { a: 'start' }) + N(180, 50, 'cord', { a: 'start' });
    return F.svg(216, 128, s, 'the reflex arc: a receptor in the skin, a sensory neuron to the spinal cord, a relay neuron, and a motor neuron to the muscle, the effector; a message also goes up to the brain');
  }
  function figBrain() {
    var s = '';
    s += F.path('M114 112 L117 140', { c: C.navy, w: 11 }) + F.path('M114 112 L117 140', { c: C.ok2, w: 8 });
    s += blob([[134, 92], [160, 84], [178, 92], [176, 108], [156, 114], [134, 106]], { fill: C.f2, c: C.navy, w: 1.4 });
    s += F.path('M142 96 Q158 90 172 96 M140 102 Q158 96 174 103 M144 108 Q158 104 168 109', { c: C.navy, w: 0.9 });
    s += F.ell(112, 105, 10, 7, C.or2, C.amber) + F.ell(106, 94, 10, 6, '#fff6dc', C.amber);
    s += blob([[22, 62], [26, 34], [52, 16], [92, 10], [134, 16], [164, 34], [176, 58], [166, 80], [140, 88], [110, 86], [80, 90], [50, 88], [30, 78]], { fill: C.f1, c: C.navy, w: 1.6 });
    s += F.path('M46 40 Q60 30 70 44 M90 26 Q100 40 114 32 M128 44 Q142 36 150 52 M58 66 Q74 56 86 70 M110 60 Q126 54 136 70', { c: C.f3, w: 1.3 });
    s += T(96, 48, 'fore-brain') + N(96, 61, 'thinking', { s: 9.5, c: C.mut });
    s += lead(100, 95, 92, 96) + N(90, 96, 'mid-brain', { a: 'end' }) + lead(104, 108, 98, 108) + N(96, 108, 'pons', { a: 'end' }) + lead(115, 120, 106, 120) + N(104, 120, 'medulla', { a: 'end' }) +
      lead(117, 134, 112, 134) + N(110, 134, 'spinal cord', { a: 'end' }) + lead(168, 106, 170, 122) + N(170, 129, 'cerebellum');
    return F.svg(200, 142, s, 'the human brain from the side, simplified: the large fore-brain, the mid-brain, and the hind-brain with the pons, cerebellum and medulla, which continues as the spinal cord');
  }
  function figTwoWays() {
    var s = F.line(10, 36, 84, 36, { c: C.navy, w: 2.4 }) + F.circ(90, 36, 5, { fill: C.f2, c: C.navy, w: 1.2 }) + F.arrow(14, 24, 70, 24, { c: C.or, w: 1.6, h: 6 });
    s += T(50, 56, 'nerve') + N(50, 70, 'fast, electrical', { s: 9 }) + N(50, 81, 'connected cells only', { s: 9, c: C.mut });
    s += F.path('M112 30 L188 30 M112 44 L188 44', { c: C.bad, w: 1.6 });
    [[122, 37], [140, 37], [158, 37], [176, 37]].forEach(function (p) { s += F.dot(p[0], p[1], C.ok, 2.6); });
    s += F.arrow(120, 20, 180, 20, { c: C.ok, w: 1.4, h: 5 }) + T(150, 56, 'hormone', { c: C.ok }) + N(150, 70, 'slow, in the blood', { s: 9 }) + N(150, 81, 'reaches all cells', { s: 9, c: C.mut });
    return F.svg(196, 88, s, 'nerve impulses are fast but reach only cells joined to nerves; hormones travel more slowly in the blood but reach all cells');
  }
  function figGlands() {
    var s = '';
    s += F.circ(85, 24, 18, { fill: '#ffffff', c: C.mut, w: 1.3 }) + F.rect(78, 41, 14, 12, { fill: '#ffffff', c: C.mut, w: 1.2 }) + F.rect(52, 52, 66, 96, { r: 22, fill: '#ffffff', c: C.mut, w: 1.3 });
    s += F.circ(85, 28, 3.2, { fill: C.or, c: C.or, w: 1 });
    s += rell(81, 50, 4, 3, 0, C.ok2, C.ok, 1.2) + rell(89, 50, 4, 3, 0, C.ok2, C.ok, 1.2);
    s += F.ell(80, 84, 14, 4, C.or2, C.amber);
    s += F.ell(70, 104, 6, 9, PINK, C.bad) + F.ell(100, 104, 6, 9, PINK, C.bad) + F.path('M64 95 L70 90 L76 95 Z', { fill: C.amber, c: C.amber, w: 1 }) + F.path('M94 95 L100 90 L106 95 Z', { fill: C.amber, c: C.amber, w: 1 });
    s += F.circ(78, 134, 3.5, { fill: C.f3, c: C.navy, w: 1 }) + F.circ(92, 134, 3.5, { fill: C.f3, c: C.navy, w: 1 });
    s += lead(84, 28, 52, 26) + N(50, 26, 'pituitary', { a: 'end' }) + lead(78, 50, 52, 50) + N(50, 50, 'thyroid', { a: 'end' }) + lead(67, 84, 52, 84) + N(50, 84, 'pancreas', { a: 'end' }) +
      lead(104, 93, 120, 90) + N(122, 90, 'adrenal', { a: 'start' }) + lead(106, 106, 120, 108) + N(122, 108, 'kidney', { a: 'start', c: C.mut }) +
      lead(95, 134, 120, 132) + N(122, 128, 'ovaries', { a: 'start' }) + N(122, 138, 'or testes', { a: 'start' });
    return F.svg(176, 152, s, 'the main endocrine glands: pituitary in the head, thyroid in the neck, pancreas below the stomach, adrenal glands on top of the kidneys, and ovaries in females or testes in males');
  }
  function figFeedback() {
    var s = box(56, 4, 80, 20, 'sugar rises', { fill: PINK, c: C.bad, tc: C.bad, s: 9.5 }) + box(110, 52, 84, 20, 'more insulin', { s: 9.5 }) +
      box(56, 100, 80, 20, 'sugar falls', { fill: C.ok2, c: C.ok, tc: C.ok, s: 9.5 }) + box(2, 52, 80, 20, 'less insulin', { fill: '#ffffff', s: 9.5 });
    s += F.path('M136 14 Q156 18 156 48', { c: C.navy, w: 1.5 }) + F.arrow(156, 44, 156, 51, { c: C.navy, w: 1.5, h: 6 });
    s += F.path('M156 73 Q156 106 140 110', { c: C.navy, w: 1.5 }) + F.arrow(143, 109.5, 137, 110, { c: C.navy, w: 1.5, h: 6 });
    s += F.path('M56 110 Q38 106 38 76', { c: C.navy, w: 1.5 }) + F.arrow(38, 80, 38, 73, { c: C.navy, w: 1.5, h: 6 });
    s += F.path('M38 51 Q38 18 52 14', { c: C.navy, w: 1.5 }) + F.arrow(49, 14.5, 55, 14, { c: C.navy, w: 1.5, h: 6 });
    return F.svg(196, 124, s, 'feedback control of insulin: rising blood sugar makes the pancreas release more insulin, the sugar falls, and less insulin is released');
  }
  function figMimosa() {
    var s = '', i;
    s += F.line(8, 40, 84, 40, { c: C.ok, w: 1.6 }) + F.line(106, 40, 182, 40, { c: C.ok, w: 1.6 });
    for (i = 0; i < 6; i++) {
      var x = 16 + i * 12;
      s += F.ell(x, 30, 3.4, 8, C.ok2, C.ok) + F.ell(x, 50, 3.4, 8, C.ok2, C.ok);
      s += F.ell(116 + i * 12, 36.5, 6, 2.4, C.ok2, C.ok) + F.ell(116 + i * 12, 43.5, 6, 2.4, C.ok2, C.ok);
    }
    s += F.arrow(88, 40, 102, 40, { c: C.or, w: 1.4, h: 5 }) + T(46, 72, 'open') + T(144, 72, 'folded', { c: C.or }) + N(95, 88, 'touch: cells lose water, no growth', { s: 9.5, c: C.mut });
    return F.svg(190, 96, s, 'leaflets of the touch-sensitive plant fold up when touched: the cells change shape by changing their water content, without growth');
  }
  function figPhotoT() {
    var s = '', k;
    s += F.rect(40, 74, 56, 48, { r: 4, fill: C.water, c: C.navy, w: 1.4 }) + F.line(36, 74, 100, 74, { c: C.navy, w: 2 });
    s += F.path('M68 74 Q68 44 104 32', { c: C.ok, w: 2.6 }) + rell(98, 30, 9, 3.5, -20, C.ok2, C.ok) + rell(106, 40, 9, 3.5, 30, C.ok2, C.ok);
    s += F.path('M68 74 Q66 96 48 112 M68 80 Q60 100 54 116 M68 78 Q74 94 66 114', { c: C.amber, w: 1.6 });
    s += F.circ(176, 30, 9, { fill: C.or2, c: C.amber, w: 1.4 });
    for (k = 0; k < 3; k++) s += F.arrow(162, 22 + k * 10, 128, 22 + k * 10, { c: C.amber, w: 1.2, h: 5 });
    s += N(176, 52, 'light', { c: C.amber, b: 1 }) + N(128, 66, 'shoot', { a: 'start', s: 9.5, c: C.ok, b: 1 }) + N(128, 77, 'to light', { a: 'start', s: 9.5, c: C.ok, b: 1 }) +
      N(104, 98, 'root: away', { a: 'start', s: 9.5, c: C.amber, b: 1 }) + N(104, 109, 'from light', { a: 'start', s: 9.5, c: C.amber, b: 1 });
    return F.svg(190, 126, s, 'phototropism: with light from one side, the shoot bends towards the light and the root bends away from it');
  }
  function figGeo() {
    var s = F.ell(70, 56, 9, 6, C.or2, C.amber);
    s += F.path('M78 54 Q118 52 124 16', { c: C.ok, w: 2.6 }) + rell(118, 12, 8, 3, -30, C.ok2, C.ok) + rell(130, 14, 8, 3, 30, C.ok2, C.ok);
    s += F.path('M62 58 Q34 62 32 104', { c: C.amber, w: 2.2 });
    s += F.arrow(186, 30, 186, 88, { c: C.mut, w: 1.6, h: 6 }) + N(176, 100, 'gravity', { c: C.mut });
    s += N(138, 40, 'shoot', { a: 'start', s: 9.5, c: C.ok, b: 1 }) + N(138, 51, 'grows up', { a: 'start', s: 9.5, c: C.ok, b: 1 });
    s += N(40, 108, 'root grows down', { a: 'start', s: 9.5, c: C.amber, b: 1 });
    return F.svg(196, 116, s, 'geotropism: a seedling laid on its side grows its root downward, towards gravity, and its shoot upward, away from it');
  }
  function figAuxin() {
    var s = '', k, t;
    s += F.path('M64 120 Q64 60 36 22 L58 10 Q94 54 96 120 Z', { fill: C.ok2, c: C.ok, w: 1.6 });
    for (k = 0; k < 6; k++) {
      t = 0.15 + k * 0.14;
      var x = (1 - t) * (1 - t) * 96 + 2 * t * (1 - t) * 94 + t * t * 58, y = (1 - t) * (1 - t) * 120 + 2 * t * (1 - t) * 54 + t * t * 10;
      s += F.dot(x - 8, y + 2, C.or, 2.6);
    }
    for (k = 0; k < 3; k++) s += F.arrow(4, 40 + k * 14, 30, 40 + k * 14, { c: C.amber, w: 1.2, h: 5 });
    s += N(18, 92, 'light', { c: C.amber, b: 1 }) + N(108, 40, 'auxin moves to', { a: 'start', s: 9.5, c: C.or, b: 1 }) + N(108, 51, 'the shady side', { a: 'start', s: 9.5, c: C.or, b: 1 }) +
      N(108, 80, 'cells there', { a: 'start', s: 9.5 }) + N(108, 91, 'grow longer', { a: 'start', s: 9.5 }) + N(108, 110, 'so it bends', { a: 'start', s: 9.5, c: C.ok, b: 1 });
    return F.svg(190, 124, s, 'auxin made at the shoot tip moves to the shady side; the cells there grow longer, so the shoot bends towards the light');
  }
  function figTendril() {
    var s = '', k;
    s += F.path('M10 80 Q50 60 88 58', { c: C.ok, w: 2.2 });
    for (k = 0; k < 3; k++) s += '<path d="M88 ' + (58 - k * 12) + ' A12 5 0 0 1 112 ' + (58 - k * 12) + '" fill="none" stroke="' + C.ok + '" stroke-width="2" stroke-dasharray="3 3"/>';
    s += F.rect(94, 6, 12, 98, { r: 3, fill: '#f3e3c8', c: C.amber, w: 1.3 });
    for (k = 0; k < 3; k++) s += '<path d="M112 ' + (58 - k * 12) + ' A12 5 0 0 1 88 ' + (46 - k * 12) + '" fill="none" stroke="' + C.ok + '" stroke-width="2.2"/>';
    s += lead(40, 68, 34, 86) + N(30, 94, 'tendril', { c: C.ok, b: 1 }) + lead(106, 90, 122, 90) + N(124, 90, 'support', { a: 'start' });
    s += N(120, 16, 'far side', { a: 'start', s: 9 }) + N(120, 26, 'grows faster', { a: 'start', s: 9 }) + N(120, 36, 'so it coils', { a: 'start', s: 9 });
    return F.svg(198, 108, s, 'a pea tendril coils round a support: the side touching it grows more slowly than the side away from it');
  }
  function figHub(big) {
    var w = big ? 230 : 196, h = big ? 150 : 130, s = '';
    s += box(4, h / 2 - 22, 58, 22, 'stimulus', { fill: '#ffffff', s: 10 }) + box(w - 62, h / 2 - 22, 58, 22, 'response', { fill: C.or2, c: C.or, tc: C.or, s: 10 });
    s += box(w / 2 - 34, 8, 68, 22, 'nerves', { s: 10.5 }) + box(w / 2 - 34, h - 58, 68, 22, 'hormones', { fill: C.ok2, c: C.ok, tc: C.ok, s: 10.5 });
    s += N(w / 2, 40, 'fast, electrical', { s: 9, c: C.mut }) + N(w / 2, h - 26, 'slow, chemical', { s: 9, c: C.mut });
    s += F.arrow(46, h / 2 - 23, w / 2 - 36, 22, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(46, h / 2 + 1, w / 2 - 36, h - 50, { c: C.ok, w: 1.5, h: 6 });
    s += F.arrow(w / 2 + 36, 22, w - 46, h / 2 - 23, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(w / 2 + 36, h - 50, w - 46, h / 2 + 1, { c: C.ok, w: 1.5, h: 6 });
    s += N(w / 2, h - 8, 'plants: hormones and water movement', { s: 9, c: C.ok, b: 1 });
    return F.svg(w, h, s, 'a stimulus is answered by a response through two systems: fast electrical nerves and slower chemical hormones; plants use hormones and changes in water content');
  }

  window.SX = {
    studio: 'science10', id: 'ch6',

    sheet: {
      title: 'Control and Coordination',
      sub: 'Neurons, the reflex arc, the brain, hormones in animals, and movements and hormones in plants, on one page.',
      parts: [
        { name: 'Animals: nerves and hormones', panels: [
          { name: 'Receptors and the nervous system', fig: figHub(),
            pts: ['Receptors are specialised tips of nerve cells in sense organs', 'Olfactory receptors (nose): smell. Gustatory receptors (tongue): taste', 'CNS: brain and spinal cord', 'PNS: cranial nerves (from the brain) and spinal nerves (from the spinal cord)'] },
          { name: 'The neuron', fig: figNeuron(), f: ['dendrite → cell body → axon → nerve ending'],
            pts: ['A chemical reaction at the dendrite tip sets off an electrical impulse', 'The impulse travels one way, from dendrite to axon end'] },
          { name: 'Synapse', fig: figSynapse(),
            pts: ['At the axon end the impulse releases chemicals', 'They cross the gap and start a new impulse in the next neuron', 'Neurons pass impulses to muscle cells and glands in the same way'] },
          { name: 'Reflex arc', fig: figReflex(), f: ['receptor → sensory neuron → relay neuron → motor neuron → effector'],
            pts: ['Reflex action: sudden, automatic, without thinking', 'The arc is in the spinal cord, because thinking in the brain is too slow', 'A message also goes to the brain, so we become aware of it'] },
          { name: 'The human brain', fig: figBrain(),
            pts: ['Fore-brain: thinking; sensory and association areas; voluntary muscles; hunger centre', 'Mid-brain and hind-brain: many involuntary actions', 'Medulla: blood pressure, salivation, vomiting', 'Cerebellum: precise voluntary actions, posture and balance'] },
          { name: 'Muscles, and why hormones too', fig: figTwoWays(),
            pts: ['Muscle cells have special proteins that change shape and arrangement, so the cells shorten', 'Voluntary muscles: by choice; involuntary: for example in the gut', 'Impulses reach only connected cells, and a cell must reset before the next one', 'Hormones reach all cells and act steadily'] },
          { name: 'Hormones and glands', fig: figGlands(), f: ['endocrine gland → blood → target organ'],
            pts: ['Growth hormone (pituitary): growth; lack in childhood causes dwarfism', 'Thyroxin (thyroid): carbohydrate, protein and fat metabolism', 'Insulin (pancreas): blood sugar; too little causes diabetes', 'Testosterone (testes), oestrogen (ovaries): changes at puberty', 'Hypothalamus: releasing hormones that make the pituitary act'] },
          { name: 'Adrenaline', given: 'adrenal glands, above the kidneys', f: ['fight or flight: prepares the body for an emergency'],
            pts: ['Heart beats faster: more oxygen to the muscles', 'Less blood to the gut and skin, more to the skeletal muscles', 'Breathing rate rises: diaphragm and rib muscles contract more'] },
          { name: 'Feedback, iodine and goitre', fig: figFeedback(),
            pts: ['Blood sugar rises: pancreas makes more insulin; as it falls, less insulin', 'The thyroid needs iodine to make thyroxin', 'Too little iodine: goitre, a swollen neck. Iodised salt prevents it'] }
        ] },
        { name: 'Plants', panels: [
          { name: 'Two kinds of movement', fig: figMimosa(),
            pts: ['No nerves or muscles in plants', 'Touch-sensitive plant: leaves fold, no growth; cells change water content', 'Information passes cell to cell by electrical-chemical means', 'Tropisms are slow, directional and depend on growth'] },
          { name: 'Phototropism', fig: figPhotoT(),
            pts: ['Shoot bends towards light', 'Root bends away from light', 'Hydrotropism: roots towards water. Chemotropism: pollen tube towards the ovule'] },
          { name: 'Geotropism', fig: figGeo(),
            pts: ['Root grows down, towards gravity', 'Shoot grows up, away from gravity'] },
          { name: 'Plant hormones', fig: figAuxin(),
            pts: ['Auxin: made at the shoot tip; cells grow longer; bending to light', 'Gibberellins: growth of the stem', 'Cytokinins: cell division; high in fruits and seeds', 'Abscisic acid: inhibits growth; wilting of leaves'] },
          { name: 'Tendrils', fig: figTendril(),
            pts: ['Pea tendrils are sensitive to touch', 'The part touching the support grows more slowly, so the tendril coils round it'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Sensory brings in (to the spinal cord), motor moves out (to the muscle)', 'Cerebellum: balance and precision (cycling, walking straight). Medulla: involuntary (vomiting)', 'Growth or no growth? Mimosa: no growth. Tropisms and tendrils: growth'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Drawing the impulse from axon to dendrite', 'Saying the impulse crosses the synapse as electricity: it crosses as chemicals', 'Putting the brain at the centre of a reflex arc', 'Saying auxin moves to the lit side: it moves to the shady side', 'Saying adrenaline comes from the kidneys: the adrenal glands sit on top of them'] },
        { kind: 'key', title: 'Tropisms by stimulus', items: ['Photo: light', 'Geo: gravity', 'Hydro: water', 'Chemo: chemicals, such as the pollen tube to the ovule'] }
      ]
    },

    tips: {
      title: 'Control and Coordination',
      tagline: 'Find the stimulus, follow the message, name the response.',
      about: { text: 'A body must answer changes around it in a controlled way. Animals use <b>nerves</b>, fast electrical impulses along neurons, and <b>hormones</b>, slower chemical messages carried in the blood. Plants have no nerves: they move by changing the water in their cells or by growing, guided by <b>plant hormones</b>.', fig: figHub() },
      example: { text: 'You touch a hot pan. Heat receptors in the skin start an impulse; the sensory neuron carries it to the spinal cord; a relay neuron passes it to a motor neuron; the motor neuron makes the arm muscle (effector) contract and the hand pulls back. The brain learns of it a moment later.', fig: figReflex() },
      remember: ['Impulse direction: dendrite → cell body → axon → nerve ending', 'Hormones travel in the blood, never along nerves', 'Mimosa’s folding is not a tropism'],
      tips: [
        { icon: 'bolt', col: 'or', title: 'Follow the impulse', how: 'Say the parts in the order the message meets them, and say how it crosses each gap.', fig: figNeuron(),
          ex: ['dendrite → cell body → axon → nerve ending', 'Across the synapse by chemicals, then electrical again in the next neuron'] },
        { icon: 'loop', col: 'navy', title: 'Five parts of a reflex arc', how: 'Receptor, sensory neuron, relay neuron, motor neuron, effector. The centre is the spinal cord, not the brain.', fig: figReflex(),
          ex: ['Knee tapped: the leg jerks before you think', 'Why the spinal cord? The brain’s thinking route is too slow for danger'] },
        { icon: 'target', col: 'vio', title: 'Match the action to the brain part', how: 'Thinking, feeling hungry and voluntary moves: fore-brain. Smooth, balanced moves: cerebellum. Automatic body jobs: medulla.', fig: figBrain(),
          ex: ['Riding a bicycle, walking straight: cerebellum', 'Vomiting, salivation, blood pressure: medulla', 'Feeling full after a meal: fore-brain'] },
        { icon: 'swap', col: 'teal', title: 'Nerves or hormones?', how: 'Nerves: fast, short-lived, only joined cells. Hormones: slow, long-lasting, every cell the blood reaches.', fig: figTwoWays(),
          ex: ['Pulling a hand back: nerves', 'Growth over years, puberty: hormones'] },
        { icon: 'search', col: 'amber', title: 'Gland, hormone, job', how: 'Learn the table in four columns: hormone, gland, where it is, what it does. Then learn the effect of too little.', fig: figGlands(),
          ex: ['Too little growth hormone in childhood: dwarfism', 'Too little iodine: goitre. Too little insulin: diabetes'] },
        { icon: 'loop', col: 'ok', title: 'Feedback turns itself off', how: 'A hormone corrects the change that caused its release, so its own result reduces how much more is made.', fig: figFeedback(),
          ex: ['After a meal: sugar up → insulin up → sugar down → insulin down'] },
        { icon: 'compass', col: 'navy', title: 'Name the tropism by its stimulus', how: 'Prefix = stimulus. Towards it is positive, away from it is negative.', fig: figPhotoT(),
          ex: ['Shoot to light: positive phototropism', 'Root down: positive geotropism; shoot up: negative geotropism', 'Pollen tube to the ovule: chemotropism'] },
        { icon: 'leaf', col: 'ok', title: 'Auxin runs from the light', how: 'Light from one side: auxin collects on the shady side, those cells lengthen more, and the tip curves towards the light.', fig: figAuxin(),
          ex: ['Lit side: cells shorter. Shady side: cells longer', 'So the shoot bends towards the light'] },
        { icon: 'split', col: 'or', title: 'Growth or water?', how: 'Ask first whether the movement needs growth. Quick and reversible: water change. Slow and directional: growth.', fig: figMimosa(),
          ex: ['Mimosa folding on touch: water change, no growth', 'Tendril coiling: growth, the far side grows faster'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Labelled diagram', note: 'Neuron, reflex arc, brain', fig: figNeuron() },
        { name: 'Hormone table', note: 'Gland, hormone, function, deficiency', fig: figGlands() },
        { name: 'Plant movement', note: 'Tropism, auxin, Mimosa, tendril', fig: figGeo() }
      ] },
      checklist: ['Can you draw and label a neuron and show the direction of the impulse?', 'Can you draw a reflex arc and say why it is in the spinal cord?', 'Can you give the jobs of the fore-brain, cerebellum and medulla?', 'Can you name each gland, its hormone and its job?', 'Can you explain how adrenaline prepares the body for an emergency?', 'Can you explain how auxin bends a shoot towards light?'],
      motto: 'Sense it, pass it on, respond.'
    },

    map: {
      title: 'Control and Coordination',
      theme: 'Sense, signal, respond',
      big: 'Every response starts with a stimulus that a receptor picks up. Animals pass the message by fast nerve impulses or by slower hormones in the blood; plants, without nerves, use plant hormones and changes in the water in their cells.',
      hub: { name: 'Two ways to send a message', fig: figHub(1), f: ['nerves: fast, electrical, joined cells only', 'hormones: slow, chemical, reach all cells'] },
      nodes: [
        { name: 'Neuron', fig: figNeuron(), key: 'dendrite → cell body → axon', note: 'Crosses the synapse as chemicals.' },
        { name: 'Reflex arc', fig: figReflex(), key: 'receptor → sensory → relay → motor → effector', note: 'Formed in the spinal cord, for speed.' },
        { name: 'The brain', fig: figBrain(), key: 'fore-, mid- and hind-brain', note: 'Cerebellum balances, medulla runs automatic jobs.' },
        { name: 'Animal hormones', fig: figGlands(), key: 'gland → blood → target', note: 'Adrenaline, insulin, thyroxin, growth hormone.' },
        { name: 'Feedback', fig: figFeedback(), key: 'more sugar, more insulin', note: 'The result controls the release.' },
        { name: 'Plant movements', fig: figMimosa(), key: 'water change or growth', note: 'Mimosa folds; tendrils coil.' },
        { name: 'Tropisms', fig: figPhotoT(), key: 'photo, geo, hydro, chemo', note: 'Slow, directional growth.' },
        { name: 'Plant hormones', fig: figAuxin(), key: 'auxin, gibberellins, cytokinins, abscisic acid', note: 'Auxin to the shady side bends the shoot.' }
      ],
      links: [[0, 1, 'neurons join to form'], [0, 2, 'networks of neurons form'], [2, 3, 'hypothalamus and pituitary link to'], [3, 4, 'kept in balance by'], [7, 6, 'auxin brings about'], [5, 6, 'growth movements are']],
      flow: { title: 'How to answer a coordination question', steps: ['Name the stimulus and the receptor', 'Say whether nerves or hormones carry the message', 'Trace the path with arrows', 'Name the effector or target organ', 'Describe the response'] },
      numbers: [['5', 'parts of a reflex arc'], ['3', 'main parts of the brain'], ['4', 'plant hormones in NCERT'], ['4', 'tropisms by stimulus']],
      connect: { before: ['Class 9: tissues (nervous and muscular tissue)'], after: ['Chapter 7: hormones at puberty', 'Chapter 10: the eye, a sense organ'] }
    }
  };
})();
