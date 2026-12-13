/* Science Studio (TN Class 10), Unit 15 Nervous System: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Science, Unit 15. The figures are simplified schematics: the neuron is multipolar, the brain is a side view
   with the front on the left, and the spinal cord is a cross section with the dorsal side at the top. Every figure is a function,
   so each place gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink }, o || {})); }
  function B(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  function lead(px, py, lx, ly, t, a, o) {
    o = o || {}; a = a || 'start';
    var ey = a === 'middle' ? ly - (ly > py ? 6 : -6) : ly;
    return F.line(px, py, lx, ey, { c: C.mut, w: 0.8 }) + F.dot(px, py, C.ink, 1.5) + F.lab(lx + (a === 'start' ? 2 : a === 'end' ? -2 : 0), ly, t, { s: o.s || 9, c: o.c || C.ink, a: a, b: o.b });
  }
  // a nerve cell body with short branched dendrites at the given angles
  function cyton(cx, cy, r, angs, len) {
    var s = '', pts = [], k;
    for (k = 0; k < 12; k++) { var p = pol(cx, cy, k % 2 ? r * 0.8 : r, k * 30); pts.push(p); }
    angs.forEach(function (d) {
      var a = pol(cx, cy, r * 0.8, d), b = pol(cx, cy, r + len, d), m = pol(cx, cy, r + len * 0.55, d);
      s += F.line(a[0], a[1], b[0], b[1], { c: C.navy, w: 1.4 });
      var b1 = [m[0] + (b[0] - m[0]) * 0.2, m[1] + (b[1] - m[1]) * 0.2];
      var e1 = pol(b1[0], b1[1], len * 0.4, d + 35), e2 = pol(b1[0], b1[1], len * 0.4, d - 35);
      s += F.line(b1[0], b1[1], e1[0], e1[1], { c: C.navy, w: 1 }) + F.line(b1[0], b1[1], e2[0], e2[1], { c: C.navy, w: 1 });
    });
    return s + F.poly(pts, { fill: C.f1, c: C.navy, w: 1.4 });
  }
  function myelin(x0, x1, y, seg, gap) {
    var s = '', x = x0;
    while (x + seg <= x1 + 0.1) { s += F.rect(x, y - 6, seg, 12, { r: 5, fill: C.or2, c: C.or, w: 1 }); x += seg + gap; }
    return s;
  }

  // ---- neurons
  function figNeuron() {
    var s = '', cy = 62;
    s += F.line(80, cy, 240, cy, { c: C.navy, w: 2 });
    s += myelin(96, 218, cy, 26, 6);
    s += F.ell(141, cy - 6, 5, 2.6, C.amber, C.amber);
    [[264, 40], [270, 62], [264, 84]].forEach(function (p) { s += F.line(240, cy, p[0], p[1], { c: C.navy, w: 1.4 }) + F.circ(p[0], p[1], 4.5, { fill: C.vio, c: C.vio, w: 1 }); });
    s += cyton(66, cy, 16, [125, 160, 195, 230, 270], 18);
    s += F.circ(66, cy, 6, { fill: C.f2, c: C.navy, w: 1 }) + F.dot(66, cy, C.navy, 1.6);
    [[56, 56], [74, 70], [58, 70], [76, 54]].forEach(function (p) { s += F.dot(p[0], p[1], C.vio, 1.4); });
    s += lead(47, 35, 28, 12, 'dendrites', 'middle') + lead(66, 58, 70, 12, 'nucleus', 'middle') + lead(109, 56, 124, 12, 'myelin sheath', 'middle');
    s += lead(141, 56, 170, 28, 'Schwann cell', 'start') + lead(262, 44, 262, 12, 'axon terminals', 'middle');
    s += lead(60, 73, 30, 100, 'cyton', 'middle') + lead(74, 70, 90, 100, 'Nissl’s granules', 'middle');
    s += lead(157, cy, 157, 114, 'node of Ranvier', 'middle') + lead(230, cy, 226, 100, 'axon', 'middle') + lead(266, 87, 266, 114, 'synaptic knob', 'middle');
    s += F.arrow(150, 128, 214, 128, { c: C.or, w: 1.4, h: 5 }) + T(146, 128, 'impulse', { a: 'end', s: 9, c: C.or });
    return F.svg(300, 136, s, 'a multipolar neuron: branched dendrites bring impulses to the cyton, which holds the nucleus and Nissl’s granules; one long axon, wrapped in a myelin sheath made by Schwann cells with gaps called nodes of Ranvier, carries the impulse away to the axon terminals and their synaptic knobs');
  }
  function figTypes() {
    var s = '';
    s += F.circ(42, 40, 9, { fill: C.f1, c: C.navy, w: 1.4 }) + F.dot(42, 40, C.navy, 2) + F.line(42, 49, 42, 76, { c: C.navy, w: 1.6 });
    s += F.line(110, 44, 96, 44, { c: C.navy, w: 1.4 }) + F.line(96, 44, 88, 36, { c: C.navy, w: 1 }) + F.line(96, 44, 88, 52, { c: C.navy, w: 1 });
    s += F.circ(118, 44, 8, { fill: C.f1, c: C.navy, w: 1.4 }) + F.dot(118, 44, C.navy, 2) + F.line(126, 44, 156, 44, { c: C.navy, w: 1.6 });
    s += cyton(206, 34, 9, [100, 150, 200, 30, 330], 9) + F.dot(206, 34, C.navy, 2) + F.line(206, 43, 206, 76, { c: C.navy, w: 1.6 });
    s += B(42, 92, 'unipolar', { s: 10 }) + T(42, 104, 'one process', { s: 9 });
    s += B(122, 92, 'bipolar', { s: 10 }) + T(122, 104, 'two: retina', { s: 9 });
    s += B(206, 92, 'multipolar', { s: 10 }) + T(206, 104, 'many dendrites', { s: 9 });
    return F.svg(250, 112, s, 'neurons by shape: a unipolar neuron has one process from its cyton, a bipolar neuron has one dendrite and one axon (as in the retina), and a multipolar neuron has many dendrites and one axon');
  }
  function figSynapse() {
    var s = '', k;
    s += F.path('M6 46 L46 46 Q58 20 94 20 Q124 20 124 52 Q124 84 94 84 Q58 84 46 58 L6 58 Z', { c: C.navy, w: 1.4, fill: C.f1 });
    [[78, 38], [96, 34], [104, 52], [86, 58], [100, 70], [80, 72], [112, 40]].forEach(function (p) { s += F.circ(p[0], p[1], 5, { fill: C.or2, c: C.or, w: 1 }) + F.dot(p[0] - 1.5, p[1], C.or, 0.8) + F.dot(p[0] + 1.5, p[1] + 1, C.or, 0.8); });
    for (k = 0; k < 5; k++) s += F.dot(128 + (k % 2) * 4, 40 + k * 6, C.or, 1.2);
    s += F.path('M138 10 L234 10 L234 94 L138 94 Z', { c: C.navy, w: 1.4, fill: C.ok2 });
    [32, 46, 60, 74].forEach(function (y) { s += F.rect(138, y - 3, 4, 6, { fill: C.ok, c: C.ok, w: 0.6 }); });
    s += lead(20, 58, 16, 84, 'axon', 'middle') + lead(80, 72, 40, 100, 'vesicles hold the', 'start', { s: 8.5 }) + T(42, 111, 'neurotransmitter', { a: 'start', s: 8.5 });
    s += lead(96, 22, 70, 10, 'synaptic knob', 'end') + lead(131, 82, 150, 108, 'synaptic cleft', 'start', { s: 8.5 });
    s += T(186, 46, 'next', { s: 9, c: C.ok, b: 1 }) + T(186, 58, 'neuron', { s: 9, c: C.ok, b: 1 }) + lead(142, 32, 196, 24, 'receptors', 'start', { s: 8.5 });
    s += F.arrow(150, 78, 220, 78, { c: C.or, w: 1.4, h: 5 }) + T(185, 88, 'one way only', { s: 8.5, c: C.or });
    return F.svg(248, 118, s, 'a synapse: the impulse reaches the synaptic knob at the end of an axon, vesicles there release a neurotransmitter such as acetylcholine into the narrow synaptic cleft, and it acts on receptors of the next neuron, so the message crosses in one direction only');
  }

  // ---- protection and the brain
  function figMeninges() {
    var s = '', x0 = 10, x1 = 140, k;
    s += F.rect(x0, 10, x1 - x0, 20, { fill: C.f2, c: C.navy, w: 1 });
    for (k = 0; k < 13; k++) s += F.line(x0 + 4 + k * 10, 28, x0 + 12 + k * 10, 12, { c: C.f3, w: 0.8 });
    s += F.rect(x0, 30, x1 - x0, 8, { fill: C.navy, c: C.navy, w: 0.6 });
    s += F.rect(x0, 38, x1 - x0, 6, { fill: C.f1, c: C.vio, w: 0.8 });
    for (k = 0; k < 13; k++) s += F.line(x0 + 6 + k * 10, 44, x0 + 10 + k * 10, 54, { c: C.vio, w: 0.6 });
    s += F.rect(x0, 44, x1 - x0, 16, { fill: C.water, c: 'none' }) + F.line(x0, 44, x1, 44, { c: C.vio, w: 0.8 });
    for (k = 0; k < 13; k++) s += F.line(x0 + 6 + k * 10, 44, x0 + 10 + k * 10, 60, { c: C.vio, w: 0.6 });
    s += F.rect(x0, 60, x1 - x0, 3, { fill: C.bad, c: C.bad, w: 0.4 });
    var d = 'M' + x0 + ' 63'; for (k = 0; k <= 13; k++) d += ' Q' + (x0 + 5 + k * 10) + ' ' + (k % 2 ? 70 : 63) + ' ' + (x0 + 10 + k * 10) + ' 63';
    s += F.rect(x0, 63, x1 - x0, 47, { fill: C.or2, c: 'none' }) + F.path(d, { c: C.bad, w: 1 });
    s += T(75, 90, 'brain', { s: 10, b: 1, c: C.or });
    s += lead(x1 - 6, 20, 150, 12, 'skull (cranium)', 'start') + lead(x1 - 4, 34, 150, 28, 'dura mater: tough', 'start');
    s += lead(x1 - 4, 41, 150, 44, 'arachnoid: web-like', 'start') + lead(x1 - 8, 54, 150, 60, 'CSF: cushion', 'start');
    s += lead(x1 - 4, 61.5, 150, 76, 'pia mater: delicate', 'start');
    s += T(75, 118, 'outside in: D, A, P', { s: 9, b: 1, c: C.navy });
    return F.svg(252, 124, s, 'the coverings of the brain from outside in: the bony skull, the tough dura mater, the web-like arachnoid mater, a space filled with cerebrospinal fluid, and the delicate pia mater lying on the brain');
  }
  function figBrain() {
    var s = '', ox = 100;
    function X(x) { return ox + x; }
    s += F.path('M' + X(4) + ' 86 Q' + X(-6) + ' 34 ' + X(50) + ' 20 Q' + X(100) + ' 8 ' + X(132) + ' 30 Q' + X(156) + ' 50 ' + X(140) + ' 86 Q' + X(120) + ' 98 ' + X(84) + ' 96 L' + X(30) + ' 98 Q' + X(8) + ' 98 ' + X(4) + ' 86 Z', { c: C.navy, w: 1.6, fill: C.f1 });
    s += F.path('M' + X(18) + ' 46 Q' + X(30) + ' 36 ' + X(40) + ' 48 M' + X(56) + ' 28 Q' + X(66) + ' 40 ' + X(78) + ' 30 M' + X(96) + ' 24 Q' + X(104) + ' 40 ' + X(118) + ' 34 M' + X(124) + ' 54 Q' + X(136) + ' 50 ' + X(140) + ' 62', { c: C.f3, w: 1.2 });
    s += F.path('M' + X(34) + ' 70 Q' + X(72) + ' 50 ' + X(112) + ' 70', { c: C.f3, w: 5 });
    s += F.ell(X(78), 80, 11, 7, C.f2, C.navy) + F.ell(X(64), 92, 8, 5, C.or2, C.or);
    s += F.ell(X(118), 104, 24, 13, C.f2, C.navy);
    [98, 104, 110].forEach(function (y) { s += F.path('M' + X(98) + ' ' + y + ' Q' + X(118) + ' ' + (y - 4) + ' ' + X(138) + ' ' + y, { c: C.navy, w: 0.7 }); });
    s += F.rect(X(74), 94, 14, 12, { r: 3, fill: C.ok2, c: C.ok, w: 1 });
    s += F.ell(X(82), 116, 11, 9, C.f2, C.navy);
    s += F.poly([[X(74), 124], [X(90), 124], [X(87), 146], [X(77), 146]], { fill: C.or2, c: C.or, w: 1 });
    s += F.rect(X(78), 146, 8, 18, { fill: C.or2, c: C.or, w: 1 });
    s += lead(X(30), 40, 78, 30, 'cerebrum', 'end') + lead(X(52), 61, 78, 48, 'corpus callosum', 'end', { s: 8.5 });
    s += lead(X(74), 80, 78, 66, 'thalamus', 'end') + lead(X(60), 92, 78, 84, 'hypothalamus', 'end');
    s += lead(X(76), 100, 78, 102, 'midbrain', 'end') + lead(X(78), 116, 78, 120, 'pons', 'end');
    s += lead(X(130), 96, 254, 90, 'cerebellum', 'start') + lead(X(86), 134, 254, 126, 'medulla', 'start') + T(256, 137, 'oblongata', { a: 'start', s: 9 });
    s += lead(X(84), 158, 254, 158, 'spinal cord', 'start');
    return F.svg(312, 170, s, 'side view of the human brain with the front on the left: the large folded cerebrum with the corpus callosum joining its hemispheres, the thalamus and the hypothalamus below it, the midbrain, the pons and the medulla oblongata running down into the spinal cord, and the cerebellum at the back below the cerebrum');
  }
  function figJobs() {
    return F.svg(244, 132, F.grid(4, 4, [76, 164], 15.5, [['Part', 'Main job'], ['cerebrum', 'thinking, memory, will, senses'], ['thalamus', 'relays pain, touch, heat'], ['hypothalamus', 'temperature, hunger, thirst'], ['midbrain', 'reflexes of sight and hearing'], ['cerebellum', 'balance and coordination'], ['pons', 'relay; helps breathing'], ['medulla', 'heart beat, breathing, BP']], { s: 9 }),
      'jobs of the parts of the brain: the cerebrum for thinking, memory, will and the senses; the thalamus relays sensations; the hypothalamus controls temperature, hunger and thirst; the midbrain controls reflexes of sight and hearing; the cerebellum keeps balance; the pons relays and helps breathing; the medulla controls heart beat, breathing and blood pressure');
  }

  // ---- spinal cord and reflexes
  function grey(cx, cy, k) {
    k = k || 1;
    function P(x, y) { return r1(cx + x * k) + ' ' + r1(cy + y * k); }
    return F.path('M' + P(0, -8) + ' Q' + P(-12, -24) + ' ' + P(-22, -28) + ' Q' + P(-28, -20) + ' ' + P(-16, -6) + ' Q' + P(-32, 6) + ' ' + P(-28, 22) + ' Q' + P(-14, 26) + ' ' + P(-6, 10) + ' L' + P(6, 10) + ' Q' + P(14, 26) + ' ' + P(28, 22) + ' Q' + P(32, 6) + ' ' + P(16, -6) + ' Q' + P(28, -20) + ' ' + P(22, -28) + ' Q' + P(12, -24) + ' ' + P(0, -8) + ' Z', { c: C.mut, w: 1, fill: C.f3 });
  }
  function figCord() {
    var s = '', cx = 120, cy = 64;
    s += F.path('M70 54 Q50 44 40 40', { c: C.navy, w: 2.4 }) + F.ell(52, 46, 9, 6, C.amber, C.navy);
    s += F.path('M78 80 Q56 74 40 62', { c: C.navy, w: 2.4 }) + F.path('M40 40 Q30 50 40 62', { c: C.navy, w: 1 }) + F.line(36, 51, 6, 51, { c: C.navy, w: 4 });
    s += F.ell(cx, cy, 46, 36, C.paper, C.navy) + grey(cx, cy, 1.05) + F.circ(cx, cy + 2, 2.6, { fill: C.water, c: C.navy, w: 0.8 });
    s += lead(52, 46, 40, 14, 'dorsal root ganglion', 'start', { s: 8.5 }) + lead(64, 50, 4, 30, 'dorsal root', 'start', { s: 8.5 });
    s += lead(66, 79, 4, 92, 'ventral root', 'start', { s: 8.5 }) + lead(16, 51, 4, 110, 'spinal nerve: mixed', 'start', { s: 8.5 });
    s += lead(cx + 20, cy + 14, 172, 100, 'grey matter: inside', 'start', { s: 8.5 }) + lead(cx + 40, cy - 16, 172, 40, 'white matter: outside', 'start', { s: 8.5 });
    s += lead(cx, cy + 2, 172, 70, 'central canal', 'start', { s: 8.5 });
    return F.svg(276, 118, s, 'cross section of the spinal cord: grey matter shaped like a butterfly inside, white matter outside, a central canal in the middle; sensory fibres enter by the dorsal root with its ganglion, motor fibres leave by the ventral root, and the two join as a mixed spinal nerve');
  }
  function figArc() {
    var s = '', cx = 212, cy = 66;
    s += F.ell(cx, cy, 44, 36, C.paper, C.navy) + grey(cx, cy, 1);
    s += F.path('M10 30 Q30 18 60 24 L92 28', { c: C.f3, w: 10 }) + F.path('M10 100 Q30 92 60 98 L96 104', { c: C.or2, w: 14 });
    s += F.circ(16, 28, 4, { fill: C.ok, c: C.ok, w: 1 });
    s += F.path('M20 28 Q60 20 110 28 Q140 32 150 36', { c: C.blue, w: 1.8 }) + F.ell(150, 36, 8, 5, C.amber, C.navy) + F.dot(150, 36, C.blue, 2.2);
    s += F.path('M158 37 Q176 40 192 46', { c: C.blue, w: 1.8 });
    s += F.line(194, 50, 196, 76, { c: C.vio, w: 2 }) + F.dot(194, 50, C.vio, 2) + F.dot(196, 76, C.vio, 2);
    s += F.dot(194, 84, C.or, 3.4) + F.path('M190 86 Q160 96 120 100 L60 100', { c: C.or, w: 1.8 });
    s += F.arrow(64, 22, 84, 26, { c: C.blue, w: 1.4, h: 5 }) + F.arrow(110, 100, 90, 100, { c: C.or, w: 1.4, h: 5 });
    function num(x, y, n) { return F.circ(x, y, 7, { fill: C.navy, c: C.navy, w: 1 }) + T(x, y, String(n), { s: 9, b: 1, c: '#fff' }); }
    s += num(16, 12, 1) + num(108, 14, 2) + num(184, 64, 3) + num(150, 108, 4) + num(36, 118, 5);
    s += T(4, 136, '1 receptor (skin),  2 sensory neuron,  3 interneuron,', { a: 'start', s: 8.5 }) + T(4, 148, '4 motor neuron,  5 effector (muscle)', { a: 'start', s: 8.5 });
    s += T(cx, 20, 'spinal cord', { s: 9, b: 1, c: C.navy });
    return F.svg(264, 154, s, 'a spinal reflex arc: (1) a receptor in the skin picks up the stimulus, (2) a sensory neuron with its cell body in the dorsal root ganglion carries the impulse into the spinal cord, (3) an interneuron in the grey matter passes it on, (4) a motor neuron carries the command out by the ventral root, (5) the effector muscle responds');
  }
  function figANS() {
    return F.svg(244, 140, F.grid(4, 4, [66, 84, 90], 17, [['', 'Sympathetic', 'Parasympathetic'], ['for', 'fight or flight', 'rest and digest'], ['heart beat', 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'widen', 'narrow'], ['digestion', 'slows', 'speeds up'], ['nerves from', 'thoracic, lumbar', 'brain, sacral']], { s: 9 }) +
      T(122, 134, 'same organs, opposite effects', { s: 9, c: C.mut }),
      'the two parts of the autonomic nervous system act on the same organs in opposite ways: sympathetic for fight or flight (faster heart beat and breathing, wider pupils, slower digestion; nerves from the thoracic and lumbar cord) and parasympathetic for rest and digest (the reverse; nerves from the brain and the sacral cord)');
  }
  function figHub() {
    var s = '', k;
    s += F.circ(64, 26, 20, { fill: C.f1, c: C.navy, w: 1.4 }) + F.ell(64, 24, 13, 9, C.f2, C.navy);
    s += F.line(64, 34, 64, 128, { c: C.navy, w: 4 });
    for (k = 0; k < 7; k++) { var y = 52 + k * 11; s += F.line(64, y, 44, y + 6, { c: C.or, w: 1.2 }) + F.line(64, y, 84, y + 6, { c: C.or, w: 1.2 }); }
    [[52, 32], [76, 32], [56, 40], [72, 40]].forEach(function (p) { s += F.line(p[0], p[1], p[0] + (p[0] < 64 ? -10 : 10), p[1] + 6, { c: C.ok, w: 1.2 }); });
    s += lead(70, 18, 120, 12, 'brain', 'start') + lead(64, 110, 120, 104, 'spinal cord', 'start');
    s += lead(82, 46, 120, 38, 'cranial nerves: 12 pairs', 'start', { c: C.ok }) + lead(84, 80, 120, 72, 'spinal nerves: 31 pairs', 'start', { c: C.or });
    s += B(160, 138, 'CNS decides, PNS carries', { s: 9.5 });
    return F.svg(244, 146, s, 'the nervous system: the brain and spinal cord form the central nervous system; 12 pairs of cranial nerves from the brain and 31 pairs of spinal nerves from the cord form the peripheral nervous system');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u15',

    tips: {
      title: 'Nervous System',
      tagline: 'Dendrites in, axon out; the cord acts first, the brain learns later.',
      about: { text: 'The nervous system collects messages, decides and gives commands. Its unit is the <b>neuron</b>. The <b>brain</b> and <b>spinal cord</b> form the central nervous system; 12 pairs of cranial and 31 pairs of spinal nerves form the peripheral system; the autonomic system runs the organs without our will. Most marks come from three diagrams: the neuron, the brain and the reflex arc.', fig: figHub() },
      example: { text: 'Count the peripheral nerves: $12$ pairs of cranial nerves $+ \\ 31$ pairs of spinal nerves $= 43$ pairs, that is $43 \\times 2 = 86$ nerves in all. The path of an impulse in one neuron: dendrite, cyton, axon, axon terminal, synaptic knob; then across the synapse by acetylcholine to the next dendrite.', fig: figNeuron() },
      remember: ['Along a neuron the message is electrical; across a synapse it is chemical', 'Brain: grey matter outside. Spinal cord: grey matter inside', 'Every spinal nerve is mixed; cranial nerves may be sensory, motor or mixed'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Dendrites in, axon out', how: 'Dendrites deliver impulses to the cyton; the single axon carries them away. Myelin, laid down by Schwann cells, insulates the axon and speeds the impulse; the bare gaps are the nodes of Ranvier.', fig: figNeuron(),
          ex: ['Cyton: nucleus and Nissl’s granules', 'Synaptic knob: stores the neurotransmitter'] },
        { icon: 'split', col: 'teal', title: 'One, two, many; SAME', how: 'By shape, count the processes from the cyton: unipolar, bipolar, multipolar. By job: Sensory neurons are Afferent (towards the CNS), Motor neurons are Efferent (away from it); interneurons stay inside.', fig: figTypes(),
          ex: ['Bipolar neurons: in the retina', 'Interneurons link sensory to motor neurons'] },
        { icon: 'bolt', col: 'or', title: 'Electrical along, chemical across', how: 'Neurons do not touch. At the synapse the knob releases a neurotransmitter such as acetylcholine into the cleft, and it starts an impulse in the next neuron. Only the knob releases it, so the traffic is one way.', fig: figSynapse(),
          ex: ['Path: dendrite, cyton, axon, terminal, synapse', 'Synaptic cleft: the tiny gap between two neurons'] },
        { icon: 'layers', col: 'vio', title: 'DAP from outside in', how: 'Under the bone come three meninges: Dura mater (durable), Arachnoid mater (web-like), Pia mater (delicate, on the brain). Cerebrospinal fluid fills the space under the arachnoid and cushions the brain.', fig: figMeninges(),
          ex: ['CSF also fills the ventricles and the central canal', 'CSF: shock absorber, carries food and wastes'] },
        { icon: 'search', col: 'navy', title: 'Cerebrum thinks, cerebellum balances', how: 'Both start with cereb: the bigger name is the bigger part. Cerebrum: intelligence, memory, will, voluntary actions. Cerebellum: balance, posture and smooth movement.', fig: figBrain(),
          ex: ['Corpus callosum joins the two hemispheres', 'Each hemisphere: frontal, parietal, temporal, occipital lobes'] },
        { icon: 'check', col: 'ok', title: 'Medulla minds the machinery', how: 'Learn one job line for each part. The medulla runs life support: heart beat, breathing, blood pressure, and swallowing, coughing, sneezing, vomiting. The hypothalamus is the thermostat and links to the pituitary.', fig: figJobs(),
          ex: ['Thalamus: the relay station for sensations', 'Midbrain: reflexes of sight and hearing'] },
        { icon: 'ring', col: 'amber', title: 'The cord is inside out', how: 'In the spinal cord the grey matter is inside, shaped like a butterfly, and the white matter outside: the reverse of the brain. Sensory fibres come in by the dorsal root; motor fibres leave by the ventral root.', fig: figCord(),
          ex: ['12 pairs from the head, 31 from the back', 'Dorsal root ganglion: cell bodies of sensory neurons'] },
        { icon: 'loop', col: 'or', title: 'Rats Smell Interesting Meat Everywhere', how: 'Five links of a reflex arc, always in this order: Receptor, Sensory neuron, Interneuron, Motor neuron, Effector. The spinal cord acts first, so the hand moves before you feel the pain.', fig: figArc(),
          ex: ['Spinal reflexes: pulling back from heat, knee jerk', 'Brain reflexes: blinking, narrowing the pupil in bright light'] },
        { icon: 'scale', col: 'teal', title: 'S for stress, P for peace', how: 'The autonomic system has two parts that act on the same organs in opposite ways. Sympathetic: fight or flight. Parasympathetic: rest and digest.', fig: figANS(),
          ex: ['Sympathetic: heart faster, pupils widen', 'Parasympathetic: more saliva and digestive juices'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'The part that keeps balance, the gap between two neurons, the number of cranial or spinal nerves, the outer meninx' },
        { name: '2 marks (Part II)', note: 'Define a reflex action; jobs of the cerebrum, medulla or hypothalamus; why the impulse is one way' },
        { name: '4 marks (Part III)', note: 'Structure of a neuron with a diagram, the reflex arc, the spinal cord, the autonomic system', fig: figArc() },
        { name: '7 marks (Part IV)', note: 'The human brain: its parts and their jobs with a labelled diagram', fig: figBrain() }
      ] },
      checklist: ['Can you draw and label a neuron with the direction of the impulse?', 'Can you explain how the impulse crosses a synapse?', 'Can you name the meninges from outside in and give the jobs of CSF?', 'Can you label the brain and give one job for each part?', 'Can you draw a reflex arc with its five parts in order?'],
      motto: 'Receptor to effector, in five links.'
    },

    map: {
      title: 'Nervous System',
      theme: 'Neurons carry it, brain and cord decide',
      big: 'Messages travel as electrical impulses along neurons and cross synapses by chemicals. The brain and spinal cord, wrapped in meninges and cushioned by CSF, take in the messages and send out commands, through nerves to muscles and glands. Reflexes take a short cut through the spinal cord.',
      hub: { name: 'The nervous system', fig: figHub(), f: ['CNS: brain and spinal cord', 'PNS: 12 pairs of cranial and 31 pairs of spinal nerves'] },
      nodes: [
        { name: 'Neuron', fig: figNeuron(), key: 'Dendrites, cyton, axon', note: 'Myelin sheath, nodes of Ranvier, synaptic knob.' },
        { name: 'Kinds of neurons', fig: figTypes(), key: 'Uni, bi, multipolar', note: 'Sensory afferent, motor efferent, interneurons.' },
        { name: 'Synapse', fig: figSynapse(), key: 'Chemical, one way', note: 'Acetylcholine crosses the synaptic cleft.' },
        { name: 'Protection', fig: figMeninges(), key: 'Bone, meninges, CSF', note: 'Dura, arachnoid, pia from outside in.' },
        { name: 'The brain', fig: figBrain(), key: 'Fore, mid and hindbrain', note: 'Cerebrum thinks, cerebellum balances, medulla runs the organs.' },
        { name: 'Spinal cord and nerves', fig: figCord(), key: 'Grey inside, white outside', note: 'Dorsal root sensory, ventral root motor.' },
        { name: 'Reflex arc', fig: figArc(), key: 'Five links', note: 'Receptor, sensory, interneuron, motor, effector.' },
        { name: 'Autonomic system', fig: figANS(), key: 'Sympathetic and parasympathetic', note: 'Fight or flight against rest and digest.' }
      ],
      links: [[0, 2, 'axon terminals end at'], [0, 1, 'grouped by shape and job into'], [3, 4, 'cover and cushion'], [4, 5, 'medulla continues as'], [5, 6, 'is the centre of a'], [1, 6, 'sensory, inter and motor neurons form'], [4, 7, 'involuntary organs are run by']],
      flow: { title: 'Touching a hot plate', steps: ['Heat receptors in the skin are stimulated', 'A sensory neuron carries the impulse to the spinal cord', 'An interneuron in the grey matter passes it on', 'A motor neuron carries the command to the arm muscle', 'The muscle pulls the hand away; the brain feels the pain later'] },
      numbers: [['12 pairs', 'cranial nerves, from the brain'], ['31 pairs', 'spinal nerves, all mixed'], ['43 pairs', 'nerves in the PNS in all'], ['3', 'meninges: dura, arachnoid, pia'], ['4', 'lobes in each cerebral hemisphere'], ['5', 'links in a reflex arc']],
      connect: { before: ['Unit 13: the rabbit brain', 'Earlier classes: the sense organs'], after: ['Unit 16: hormones, the other control system', 'Higher classes: neural control and coordination'] }
    }
  };
})();
