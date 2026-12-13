/* Science Studio (CBSE Class 10), Chapter 10 The Human Eye and the Colourful World: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 10. The colour of the Sun at sunrise and sunset is left out (not in the CBSE syllabus).
   The eye figures treat the eye as one thin lens: each ray is drawn to the image the lens formula gives, so a defect and its correction
   put the image exactly where the text says. The prism and the raindrop are traced with Snell's law. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function mid(x1, y1, x2, y2, c, k) {
    k = k == null ? 0.5 : k;
    var x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k, a = Math.atan2(y2 - y1, x2 - x1), h = 6;
    return '<path d="M' + r1(x + h * 0.5 * Math.cos(a)) + ' ' + r1(y + h * 0.5 * Math.sin(a)) + ' L' + r1(x - h * 0.5 * Math.cos(a) - 3.2 * Math.sin(a)) + ' ' + r1(y - h * 0.5 * Math.sin(a) + 3.2 * Math.cos(a)) +
      ' L' + r1(x - h * 0.5 * Math.cos(a) + 3.2 * Math.sin(a)) + ' ' + r1(y - h * 0.5 * Math.sin(a) - 3.2 * Math.cos(a)) + ' Z" fill="' + c + '"/>';
  }
  function ray(x1, y1, x2, y2, c, o) { o = o || {}; return F.line(x1, y1, x2, y2, { c: c, w: o.w || 1.5, dash: o.dash }) + (o.noarrow ? '' : mid(x1, y1, x2, y2, c, o.k)); }
  // Snell's law in vector form: unit direction d meets a surface with unit normal nv pointing into the second medium; returns the new unit direction
  function refr(d, nv, n1, n2) {
    var ci = d[0] * nv[0] + d[1] * nv[1], k = n1 / n2, ct = Math.sqrt(1 - k * k * (1 - ci * ci));
    return [k * d[0] + (ct - k * ci) * nv[0], k * d[1] + (ct - k * ci) * nv[1]];
  }
  function deg(a) { return a * Math.PI / 180; }

  // ---- the eye as a fragment: centre (cx, cy), radius R; o.lens thickness of the eye lens; returns { s, Lx (lens), Rx (retina) }
  function eye(cx, cy, R, o) {
    o = o || {}; var Lx = cx - R * 0.58, th = o.th || 4, s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fbfdff" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += '<path d="M' + r1(cx - R * 0.8) + ' ' + r1(cy - R * 0.6) + ' Q' + r1(cx - R * 1.22) + ' ' + cy + ' ' + r1(cx - R * 0.8) + ' ' + r1(cy + R * 0.6) + '" fill="#e3effd" stroke="' + C.navy + '" stroke-width="1.4"/>';
    s += F.line(Lx - 4, cy - R * 0.62, Lx - 4, cy - R * 0.3, { c: C.amber, w: 2.4 }) + F.line(Lx - 4, cy + R * 0.3, Lx - 4, cy + R * 0.62, { c: C.amber, w: 2.4 });
    s += F.ell(Lx, cy, th, R * 0.34, '#dcecfb', C.navy);
    if (!o.nomus) s += F.line(Lx, cy - R * 0.34, Lx + 3, cy - R * 0.68, { c: C.bad, w: 1.6 }) + F.line(Lx, cy + R * 0.34, Lx + 3, cy + R * 0.68, { c: C.bad, w: 1.6 });
    s += '<path d="M' + r1(cx + R * Math.cos(deg(55))) + ' ' + r1(cy - R * Math.sin(deg(55))) + ' A' + R + ' ' + R + ' 0 0 1 ' + r1(cx + R * Math.cos(deg(55))) + ' ' + r1(cy + R * Math.sin(deg(55))) + '" fill="none" stroke="' + C.ok + '" stroke-width="3"/>';
    if (!o.nonerve) s += F.line(cx + R * 0.97, cy + R * 0.2, cx + R + 14, cy + R * 0.28, { c: C.mut, w: 1.4 }) + F.line(cx + R * 0.9, cy + R * 0.42, cx + R + 12, cy + R * 0.5, { c: C.mut, w: 1.4 });
    return { s: s, Lx: Lx, Rx: cx + R };
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figEye() {
    var e = eye(92, 60, 38, { th: 4.5 }), s = e.s;
    // an object far away on the left: two rays from its top cross at the lens and form a small inverted image on the retina
    s += ray(6, 44, e.Lx, 60 - 2, C.or, { k: 0.4 }) + ray(e.Lx, 58, e.Rx - 1, 68, C.or, { noarrow: 1 }) + F.line(e.Rx - 1, 60, e.Rx - 1, 68, { c: C.bad, w: 2.2 });
    s += T(40, 10, 'cornea', { s: 9.5, b: 0, c: C.ink }) + F.line(46, 15, 58, 34, { c: C.mut, w: 0.8 });
    s += T(26, 106, 'iris', { s: 9.5, b: 0, c: C.amber }) + F.line(34, 102, 66, 82, { c: C.mut, w: 0.8 });
    s += T(78, 112, 'eye lens', { s: 9.5, b: 0, c: C.ink }) + F.line(74, 106, 70, 74, { c: C.mut, w: 0.8 });
    s += T(108, 10, 'ciliary muscles', { s: 9.5, b: 0, c: C.bad }) + F.line(96, 15, 77, 36, { c: C.mut, w: 0.8 });
    s += T(170, 30, 'retina', { s: 9.5, b: 0, c: C.ok }) + F.line(158, 32, 124, 42, { c: C.mut, w: 0.8 });
    s += T(170, 94, 'optic nerve', { s: 9.5, b: 0, c: C.mut });
    return F.svg(200, 118, s, 'the human eye: cornea, iris, eye lens held by ciliary muscles, retina and optic nerve; the image on the retina is real and inverted');
  }
  function figAccom() {
    var a = eye(54, 50, 30, { th: 2.8, nonerve: 1 }), b = eye(152, 50, 30, { th: 6, nonerve: 1 }), s = a.s + b.s;
    // far object: parallel rays, thin lens; near object: diverging rays, thick lens; both focus on the retina
    [-7, 7].forEach(function (y) { s += F.line(4, 50 + y, a.Lx, 50 + y, { c: C.or, w: 1.3 }) + F.line(a.Lx, 50 + y, a.Rx, 50, { c: C.or, w: 1.3 }); });
    [-7, 7].forEach(function (y) { s += F.line(104, 50, b.Lx, 50 + y, { c: C.or, w: 1.3 }) + F.line(b.Lx, 50 + y, b.Rx, 50, { c: C.or, w: 1.3 }); });
    s += F.dot(104, 50, C.navy, 2.6);
    s += T(54, 94, 'far: relaxed', { s: 9.5, c: C.ink, b: 0 }) + T(54, 106, 'thin lens', { s: 9.5, c: C.or }) + T(150, 94, 'near: contracted', { s: 9.5, c: C.ink, b: 0 }) + T(150, 106, 'thick lens', { s: 9.5, c: C.or });
    return F.svg(200, 112, s, 'accommodation: for a distant object the ciliary muscles relax and the lens is thin; for a near object they contract and the lens is thicker, so both images fall on the retina');
  }
  // myopia: eye radius 28, eye lens 44 px in front of the retina, but its focus only 30 px behind the lens,
  // so the far point is 1/(1/30 − 1/44.2) ≈ 93 px away; a concave lens 16 px in front of the eye with f = −77 px sends parallel light out as if from there
  function figMyopia(only) {
    var s = '', R = 28, cA = 34, cB = 100, k, a = 8;
    var e1 = eye(164, cA, R, { th: 5, nonerve: 1 }), Lx = e1.Lx, dR = e1.Rx - Lx, fd = 30, D = 1 / (1 / fd - 1 / dR);
    s += e1.s;
    for (k = -1; k <= 1; k += 2) {
      var y = cA + k * a;
      s += ray(6, y, Lx, y, C.or, { k: 0.5 }) + F.line(Lx, y, Lx + fd, cA, { c: C.or, w: 1.4 }) + F.line(Lx + fd, cA, e1.Rx - 3, cA - k * a * (dR - 3 - fd) / fd, { c: C.or, w: 1.4 });
    }
    s += F.dot(Lx + fd, cA, C.bad, 2.6) + T(4, 10, 'image in front of retina', { s: 9, c: C.bad, a: 'start' });
    if (!only) {
      var e2 = eye(164, cB, R, { th: 5, nonerve: 1 }), sx = Lx - 16, fc = D - (Lx - sx);
      s += e2.s + F.lens(sx, cB, 14, { kind: 'concave' });
      for (k = -1; k <= 1; k += 2) {
        var yy = cB + k * 6, yL = yy + k * 6 / fc * (Lx - sx);
        s += ray(6, yy, sx, yy, C.ok, { k: 0.5 }) + F.line(sx, yy, Lx, yL, { c: C.ok, w: 1.4 }) + F.line(Lx, yL, e2.Rx - 1, cB, { c: C.ok, w: 1.4 });
      }
      s += F.dot(e2.Rx - 1, cB, C.ok, 2.6) + T(4, cB + 24, 'concave lens fixes it', { s: 9, c: C.ok, a: 'start' });
    }
    return F.svg(200, only ? 70 : 132, s, only ? 'myopia: parallel rays from a distant object meet in front of the retina' : 'myopia and its correction: parallel rays meet in front of the retina; a concave lens spreads them so that they meet on the retina');
  }
  // hypermetropia: eye lens 44 px in front of the retina, focused for a near point N′ 140 px away (f ≈ 33.6 px);
  // an object at N, 90 px away, would focus about 54 px behind the lens, past the retina; a convex lens 16 px in front (f ≈ 141 px) makes rays from N seem to come from N′
  function figHyper(only) {
    var s = '', R = 28, cA = 36, cB = 102, k, a = 7, e1 = eye(160, cA, R, { th: 4, nonerve: 1 }), Lx = e1.Lx, dR = e1.Rx - Lx;
    var Np = 140, fh = 1 / (1 / dR + 1 / Np), dN = 90, v = 1 / (1 / fh - 1 / dN), Nx = Lx - dN;
    s += e1.s + F.dot(Nx, cA, C.navy, 2.6) + T(Nx, cA + 12, 'N', { s: 10 });
    for (k = -1; k <= 1; k += 2) {
      var yL = cA + k * a, yR = yL - k * a * (dR - 3) / v;
      s += ray(Nx, cA, Lx, yL, C.or, { k: 0.5 }) + F.line(Lx, yL, e1.Rx - 3, yR, { c: C.or, w: 1.4 }) + F.line(e1.Rx - 3, yR, Lx + v, cA, { c: C.or, w: 1, dash: 1 });
    }
    s += F.dot(Lx + v, cA, C.bad, 2.4) + T(4, 10, 'image behind retina', { s: 9, c: C.bad, a: 'start' });
    if (!only) {
      var e2 = eye(160, cB, R, { th: 4, nonerve: 1 }), sx = Lx - 16, NpX = Lx - Np;
      s += e2.s + F.lens(sx, cB, 14, {}) + F.dot(Nx, cB, C.navy, 2.6) + T(Nx, cB + 12, 'N', { s: 10 });
      for (k = -1; k <= 1; k += 2) {
        var ys = cB + k * 6, yE = ys + k * 6 / (sx - NpX) * (Lx - sx);
        s += ray(Nx, cB, sx, ys, C.ok, { k: 0.5 }) + F.line(sx, ys, Lx, yE, { c: C.ok, w: 1.4 }) + F.line(Lx, yE, e2.Rx - 1, cB, { c: C.ok, w: 1.4 });
      }
      s += F.dot(e2.Rx - 1, cB, C.ok, 2.6) + T(4, cB + 24, 'convex lens fixes it', { s: 9, c: C.ok, a: 'start' });
    }
    return F.svg(200, only ? 72 : 134, s, only ? 'hypermetropia: rays from a near object at N would meet behind the retina' : 'hypermetropia and its correction: rays from N would meet behind the retina; a convex lens makes them meet on the retina');
  }
  function figBifocal() {
    var s = '<ellipse cx="62" cy="50" rx="44" ry="40" fill="#eef3fd" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.line(18, 54, 106, 54, { c: C.navy, w: 1.2 });
    s += T(62, 32, 'concave', { s: 10.5, c: C.navy }) + T(62, 44, 'for far', { s: 9.5, b: 0, c: C.ink }) + T(62, 68, 'convex', { s: 10.5, c: C.or }) + T(62, 80, 'for near', { s: 9.5, b: 0, c: C.ink });
    s += T(156, 40, 'presbyopia:', { s: 10, c: C.navy }) + T(156, 54, 'weak ciliary', { s: 9.5, b: 0, c: C.ink }) + T(156, 66, 'muscles, stiff', { s: 9.5, b: 0, c: C.ink }) + T(156, 78, 'lens with age', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 112, s + T(62, 104, 'bifocal lens', { s: 10, c: C.mut }), 'a bifocal lens: the upper part is concave for distant vision and the lower part convex for reading');
  }
  // a prism with apex at (ax, top), height hgt, equilateral; traces a ray of index n entering the left face at angle of incidence i (degrees)
  function prismPath(ax, top, hgt, n, iDeg, yEnter) {
    var s3 = Math.sqrt(3), half = hgt / s3, bl = [ax - half, top + hgt], br = [ax + half, top + hgt];
    var t = (yEnter - top) / hgt, P1 = [ax + (bl[0] - ax) * t, yEnter];
    // screen coordinates (y down): left face inward normal points right and down at 30 degrees below horizontal
    var nin = [Math.cos(deg(30)), Math.sin(deg(30))], dIn = [Math.cos(deg(30 - iDeg)), Math.sin(deg(30 - iDeg))];
    var d2 = refr(dIn, nin, 1, n);
    // meet the right face: points ax + (br - ax) * u
    var ex = br[0] - ax, ey = br[1] - top, den = d2[0] * ey - d2[1] * ex, uu = ((P1[0] - ax) * d2[1] - (P1[1] - top) * d2[0]) / (-den);
    var P2 = [ax + ex * uu, top + ey * uu], nout = [Math.cos(deg(-30)), Math.sin(deg(-30))];
    nout = [Math.cos(deg(30)), -Math.sin(deg(30))];
    var d3 = refr(d2, [nout[0], nout[1]], n, 1);
    return { P1: P1, P2: P2, dIn: dIn, d2: d2, d3: d3, bl: bl, br: br };
  }
  function figPrism(big) {
    var ax = 100, top = 14, hgt = 84, p = prismPath(ax, top, hgt, 1.5, 45, 62), s = '';
    s += F.poly([[ax, top], p.bl, p.br], { fill: '#e3effd' }) + T(ax, top + hgt - 8, 'glass', { s: 9.5, b: 0, c: C.navy });
    var L = 62, S0 = [p.P1[0] - L * p.dIn[0], p.P1[1] - L * p.dIn[1]], E = [p.P2[0] + 62 * p.d3[0], p.P2[1] + 62 * p.d3[1]];
    s += ray(S0[0], S0[1], p.P1[0], p.P1[1], C.or) + ray(p.P1[0], p.P1[1], p.P2[0], p.P2[1], C.or) + ray(p.P2[0], p.P2[1], E[0], E[1], C.or);
    // normals
    s += F.line(p.P1[0] - 20 * Math.cos(deg(30)), p.P1[1] - 20 * Math.sin(deg(30)), p.P1[0] + 14 * Math.cos(deg(30)), p.P1[1] + 14 * Math.sin(deg(30)), { c: C.mut, w: 1, dash: 1 });
    s += F.line(p.P2[0] - 14 * Math.cos(deg(30)), p.P2[1] + 14 * Math.sin(deg(30)), p.P2[0] + 20 * Math.cos(deg(30)), p.P2[1] - 20 * Math.sin(deg(30)), { c: C.mut, w: 1, dash: 1 });
    // incident ray carried straight on (dashed) to show the angle of deviation D
    var X2 = [p.P1[0] + 120 * p.dIn[0], p.P1[1] + 120 * p.dIn[1]];
    s += F.line(p.P1[0], p.P1[1], X2[0], X2[1], { c: C.mut, w: 1, dash: 1 });
    // angles (F.angle measures anticlockwise from +x with y up): incident ray comes from 180 + (30 − 45) = 165 in screen-up terms
    s += F.angle(p.P1[0], p.P1[1], 14, 150, 195, 'i', { s: 10.5 }) + F.angle(p.P2[0], p.P2[1], 14, -22.4, 30, 'e', { s: 10.5 });
    s += F.angle(ax, top, 12, 240, 300, 'A', { s: 10.5, c: C.navy });
    var dd = Math.atan2(-p.d3[1], p.d3[0]) * 180 / Math.PI, di = Math.atan2(-p.dIn[1], p.dIn[0]) * 180 / Math.PI;
    // deviation drawn where the emergent ray and the dashed line meet
    var t2 = ((p.P2[0] - p.P1[0]) * p.d3[1] - (p.P2[1] - p.P1[1]) * p.d3[0]) / (p.dIn[0] * p.d3[1] - p.dIn[1] * p.d3[0]), Q = [p.P1[0] + t2 * p.dIn[0], p.P1[1] + t2 * p.dIn[1]];
    s += F.angle(Q[0], Q[1], 22, dd, di, 'D', { s: 10.5, c: C.bad });
    return F.svg(big ? 210 : 200, 118, s, 'refraction through a glass prism: the ray bends towards the base at both faces; D is the angle of deviation between the incident ray and the emergent ray');
  }
  function figDisperse(big) {
    var ax = 80, top = 16, hgt = 80, s = '', cols = ['#c23a3a', '#ff6b0a', '#e0b000', '#1a8f5a', '#2f6fd6', '#3b2a8a', '#6b4fd6'], k;
    var p0 = prismPath(ax, top, hgt, 1.5, 45, 60);
    s += F.poly([[ax, top], p0.bl, p0.br], { fill: '#eef3fd' });
    var S0 = [p0.P1[0] - 50 * p0.dIn[0], p0.P1[1] - 50 * p0.dIn[1]];
    s += F.line(S0[0], S0[1], p0.P1[0], p0.P1[1], { c: C.ink, w: 2.4 }) + T(4, S0[1] - 20, 'white light', { s: 9, b: 0, c: C.ink, a: 'start' });
    // seven colours, index rising from red to violet (the spread is drawn larger than real glass gives)
    var ends = [];
    for (k = 0; k < 7; k++) {
      var p = prismPath(ax, top, hgt, 1.48 + k * 0.016, 45, 60), E = [p.P2[0] + 80 * p.d3[0], p.P2[1] + 80 * p.d3[1]];
      s += F.line(p.P1[0], p.P1[1], p.P2[0], p.P2[1], { c: cols[k], w: 1.1 }) + F.line(p.P2[0], p.P2[1], E[0], E[1], { c: cols[k], w: 1.6 }); ends.push(E);
    }
    s += T(ends[0][0] + 6, ends[0][1] - 4, 'R', { s: 10, c: cols[0], a: 'start' }) + T(ends[6][0] + 6, ends[6][1] + 2, 'V', { s: 10, c: cols[6], a: 'start' });
    s += T(100, 114, 'red bends least, violet most', { s: 10, c: C.navy });
    return F.svg(big ? 210 : 200, 120, s, 'dispersion: a glass prism splits white light into the spectrum VIBGYOR; red is deviated least and violet most');
  }
  // a raindrop: a ray enters near the top, refracts, reflects inside at the back and refracts out, about 42 degrees below the incoming direction
  function figDrop() {
    var cx = 118, cy = 46, R = 32, n = 1.333, b = 0.861, s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#dcecfb" stroke="' + C.navy + '" stroke-width="1.6"/>';
    var P1 = [cx - R * Math.sqrt(1 - b * b), cy - R * b], d1 = [1, 0];
    var nv = [(cx - P1[0]) / R, (cy - P1[1]) / R], d2 = refr(d1, nv, 1, n);
    var ox = P1[0] - cx, oy = P1[1] - cy, bb = ox * d2[0] + oy * d2[1], t = -2 * bb, P2 = [P1[0] + t * d2[0], P1[1] + t * d2[1]];
    var nr = [(P2[0] - cx) / R, (P2[1] - cy) / R], dot = d2[0] * nr[0] + d2[1] * nr[1], d3 = [d2[0] - 2 * dot * nr[0], d2[1] - 2 * dot * nr[1]];
    ox = P2[0] - cx; oy = P2[1] - cy; bb = ox * d3[0] + oy * d3[1]; t = -2 * bb; var P3 = [P2[0] + t * d3[0], P2[1] + t * d3[1]];
    s += ray(8, P1[1], P1[0], P1[1], C.ink, { w: 2 }) + T(8, P1[1] - 9, 'sunlight', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    s += ray(P1[0], P1[1], P2[0], P2[1], C.amber) + ray(P2[0], P2[1], P3[0], P3[1], C.amber);
    // red leaves about 42 degrees below the incoming direction, violet about 40 degrees
    [[42, '#c23a3a'], [40, '#6b4fd6']].forEach(function (c) {
      var a = deg(c[0]), E = [P3[0] - 40 * Math.cos(a), P3[1] + 40 * Math.sin(a)];
      s += F.line(P3[0], P3[1], E[0], E[1], { c: c[1], w: 1.8 });
    });
    s += T(cx + 8, 100, 'red at 42°', { s: 9.5, c: '#c23a3a', a: 'start' }) + T(cx + 8, 112, 'violet at 40°', { s: 9.5, c: '#6b4fd6', a: 'start' }) + T(cx + 8, 124, '(enrichment)', { s: 9, b: 0, c: C.mut, a: 'start' });
    s += T(cx + R + 6, cy, 'reflects', { s: 9.5, b: 0, c: C.navy, a: 'start' }) + T(cx + R + 6, cy + 11, 'inside', { s: 9.5, b: 0, c: C.navy, a: 'start' });
    return F.svg(200, 130, s, 'a raindrop: sunlight refracts and disperses on entering, reflects inside at the back, and refracts again on leaving; red leaves at about 42 degrees and violet at about 40 degrees to the incoming light (the angles are enrichment)');
  }
  function figRainbow() {
    var s = '', cols = ['#c23a3a', '#ff6b0a', '#e0b000', '#1a8f5a', '#2f6fd6', '#3b2a8a', '#6b4fd6'], k;
    for (k = 0; k < 7; k++) { var r = 76 - k * 4; s += '<path d="M' + (100 - r) + ' 100 A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 100" fill="none" stroke="' + cols[k] + '" stroke-width="3.6"/>'; }
    s += F.ground(8, 192, 100) + T(100, 116, 'red on the outside, violet inside', { s: 9.5, c: C.navy });
    s += '<circle cx="182" cy="16" r="9" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>' + T(168, 16, 'Sun behind you', { s: 9, b: 0, c: C.amber, a: 'end' });
    return F.svg(200, 122, s, 'a rainbow seen opposite the Sun: red is on the outside of the bow and violet on the inside');
  }
  function figStar(big) {
    var w = big ? 210 : 200, s = '', k;
    for (k = 0; k < 3; k++) s += '<path d="M4 ' + (60 + k * 14) + ' Q' + w / 2 + ' ' + (44 + k * 14) + ' ' + (w - 4) + ' ' + (60 + k * 14) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1" stroke-dasharray="4 3"/>';
    s += '<path d="M4 118 Q' + w / 2 + ' 92 ' + (w - 4) + ' 118 L' + (w - 4) + ' 124 L4 124 Z" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="1.4"/>';
    var O = [44, 108], S = [176, 40], Q = [112, 52];
    s += '<path d="M' + S[0] + ' ' + S[1] + ' Q' + Q[0] + ' ' + Q[1] + ' ' + O[0] + ' ' + O[1] + '" fill="none" stroke="' + C.or + '" stroke-width="1.6"/>' + mid(Q[0] + 2, Q[1] + 4, Q[0] - 6, Q[1] + 10, C.or);
    var dx = Q[0] - O[0], dy = Q[1] - O[1], A = [O[0] + dx * 1.55, O[1] + dy * 1.55];
    s += F.line(O[0], O[1], A[0], A[1], { c: C.mut, w: 1, dash: 1 });
    s += '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="4" fill="' + C.amber + '"/>' + T(S[0] + 2, S[1] + 13, 'real', { s: 9.5, c: C.amber });
    s += '<circle cx="' + r1(A[0]) + '" cy="' + r1(A[1]) + '" r="4" fill="none" stroke="' + C.amber + '" stroke-width="1.4"/>' + T(A[0], A[1] - 11, 'apparent', { s: 9.5, c: C.amber });
    s += F.dot(O[0], O[1], C.navy, 3) + T(O[0] - 6, O[1] - 10, 'you', { s: 9.5, b: 0, c: C.ink, a: 'end' });
    return F.svg(w, 124, s, 'atmospheric refraction: starlight bends as it comes down through denser air, so the star appears higher than its real position');
  }
  function figSunrise() {
    var s = F.ground(4, 196, 86);
    s += '<circle cx="168" cy="98" r="12" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>' + T(150, 100, 'real Sun', { s: 9.5, c: C.amber, a: 'end' }) + T(150, 112, 'below horizon', { s: 9.5, b: 0, c: C.mut, a: 'end' });
    s += '<circle cx="156" cy="52" r="12" fill="none" stroke="' + C.amber + '" stroke-width="1.4" stroke-dasharray="4 3"/>' + T(156, 30, 'seen here', { s: 9.5, c: C.amber });
    s += '<path d="M162 86 Q100 72 30 78" fill="none" stroke="' + C.or + '" stroke-width="1.6"/>' + mid(96, 74.6, 80, 75.2, C.or) + F.line(30, 78, 144, 56, { c: C.mut, w: 1, dash: 1 }) + F.dot(30, 78, C.navy, 3) + T(30, 64, 'you', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 118, s, 'advance sunrise: the Sun is still below the horizon but its light is bent by the air, so it is seen about 2 minutes early');
  }
  function figScatter() {
    var s = '<circle cx="22" cy="30" r="13" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>', k;
    s += F.line(36, 34, 186, 70, { c: C.amber, w: 2.2 }) + T(150, 90, 'red goes on', { s: 9.5, c: C.bad });
    s += F.arrow(150, 61, 186, 70, { c: C.bad, w: 1.6, h: 5 });
    [[70, 42], [100, 49], [128, 56]].forEach(function (p) {
      s += F.dot(p[0], p[1], C.navy, 3);
      for (k = 0; k < 5; k++) { var a = deg(50 + k * 65); s += F.arrow(p[0] + 4 * Math.cos(a), p[1] - 4 * Math.sin(a), p[0] + 15 * Math.cos(a), p[1] - 15 * Math.sin(a), { c: C.blue, w: 1.3, h: 4 }); }
    });
    s += T(100, 104, 'air molecules scatter blue most', { s: 9.5, c: C.blue });
    return F.svg(200, 112, s, 'scattering: the fine molecules of the air scatter blue light in all directions much more than red, so the sky looks blue; red light goes on almost straight');
  }
  function figTyndall() {
    var s = F.rect(10, 22, 180, 60, { fill: '#f1f3f8', c: C.mut, w: 1.2 }) + '<path d="M10 46 L190 40 L190 64 L10 58 Z" fill="#fff0c2" stroke="none"/>', k;
    for (k = 0; k < 26; k++) s += F.dot(18 + (k * 37) % 170, 28 + (k * 23) % 50, '#9fb8e8', 1.4);
    s += F.arrow(4, 52, 22, 52, { c: C.amber, w: 2, h: 5 }) + T(100, 14, 'beam seen from the side', { s: 9.5, c: C.navy }) + T(100, 96, 'fine particles in smoke or a colloid', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 104, s, 'the Tyndall effect: a beam of light becomes visible because fine particles in its path scatter light sideways');
  }
  function figPower() {
    return F.svg(200, 100, F.grid(6, 8, [62, 66, 60], 20, [['', 'Myopia', 'Hyper.'], ['sees', 'near', 'far'], ['image', 'in front', 'behind'], ['lens', 'concave', 'convex'], ['power', '−', '+']]), 'myopia and hypermetropia compared: what is seen clearly, where the image forms, the lens and the sign of its power');
  }
  function figTwinkle() {
    var s = '', k;
    for (k = 0; k < 4; k++) s += '<path d="M4 ' + (40 + k * 14) + ' Q50 ' + (34 + k * 14) + ' 100 ' + (42 + k * 14) + ' Q150 ' + (50 + k * 14) + ' 196 ' + (40 + k * 14) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1"/>';
    s += '<path d="M40 14 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1 Z" fill="' + C.amber + '"/>' + T(44, 104, 'star: twinkles', { s: 9.5, c: C.amber });
    s += '<circle cx="152" cy="22" r="10" fill="#f6d9b4" stroke="' + C.amber + '" stroke-width="1.4"/>' + T(150, 104, 'planet: steady', { s: 9.5, c: C.navy });
    s += F.line(44, 30, 40, 92, { c: C.or, w: 1.2, dash: 1 }) + F.line(44, 30, 50, 92, { c: C.or, w: 1.2, dash: 1 }) + F.line(152, 32, 148, 92, { c: C.ok, w: 1.2 }) + F.line(152, 32, 156, 92, { c: C.ok, w: 1.2 });
    return F.svg(200, 112, s, 'twinkling: a star is so far away that it is a point source, and moving air keeps shifting its light; a planet is an extended source, so the flicker averages out');
  }

  window.SX = {
    studio: 'science10', id: 'ch10',

    sheet: {
      title: 'The Human Eye and the Colourful World',
      sub: 'How the eye focuses, the defects of vision and their lenses, the prism, the rainbow, atmospheric refraction and scattering, on one page.',
      parts: [
        { name: 'The eye and its defects', panels: [
          { name: 'The human eye', fig: figEye(), f: ['Eyeball about $2.3$ cm across'],
            pts: ['Cornea: most of the refraction happens here', 'Iris controls the size of the pupil, which controls the light let in', 'Eye lens: fine adjustment of focus', 'Retina: real, inverted image; the optic nerve carries signals to the brain'] },
          { name: 'Power of accommodation', fig: figAccom(), f: ['Near point $\\approx 25$ cm', 'Far point $= \\infty$'],
            pts: ['Ability of the eye lens to change its focal length', 'Muscles relax: lens thin, $f$ longer (distant objects)', 'Muscles contract: lens thick, $f$ shorter (near objects)', 'Cataract: the lens turns milky and cloudy; treated by surgery'] },
          { name: 'Myopia (near-sightedness)', fig: figMyopia(), f: ['$f = -(\\text{far point})$, $P = \\dfrac{1}{f}$'],
            pts: ['Sees near objects clearly; far point less than infinity', 'Image of a distant object forms in front of the retina', 'Causes: too much curvature of the eye lens, or an elongated eyeball', 'Corrected by a concave lens (negative power)'] },
          { name: 'Hypermetropia (far-sightedness)', fig: figHyper(), f: ['$u = -25$ cm, $v = -(\\text{near point})$'],
            pts: ['Sees far objects clearly; near point more than 25 cm', 'Image of a near object would form behind the retina', 'Causes: focal length of the eye lens too long, or the eyeball too small', 'Corrected by a convex lens (positive power)'] },
          { name: 'Presbyopia', fig: figBifocal(),
            pts: ['Near point recedes with age', 'Cause: weakening ciliary muscles and a less flexible eye lens', 'Convex lens for reading; bifocals if the person is also myopic'] }
        ] },
        { name: 'Prism and the atmosphere', panels: [
          { name: 'Refraction through a prism', fig: figPrism(), f: ['$D$: angle of deviation'],
            pts: ['Two refracting faces at the angle of the prism $A$', 'The ray bends towards the base at both faces', 'Unlike a slab, the emergent ray is not parallel to the incident ray'] },
          { name: 'Dispersion', fig: figDisperse(),
            pts: ['White light splits into VIBGYOR: the spectrum', 'Each colour bends by a different amount: red least, violet most', 'A second prism held upside down recombines the colours into white (Newton)'] },
          { name: 'The rainbow', fig: figDrop(),
            pts: ['Tiny raindrops act like prisms', 'Refraction and dispersion, internal reflection, refraction again', 'Seen with the Sun behind you, after a shower'] },
          { name: 'Atmospheric refraction', fig: figStar(),
            pts: ['Air of changing optical density bends light gradually', 'A star near the horizon looks slightly higher than it is', 'The air above a fire makes objects behind it waver'] },
          { name: 'Twinkling, sunrise and sunset', fig: figSunrise(), f: ['$2$ min early $+$ $2$ min late'],
            pts: ['Stars twinkle: point sources whose light path keeps shifting', 'Planets do not: extended sources, the flicker averages out', 'Sun seen about 2 min before sunrise and after sunset; its disc looks flattened'] },
          { name: 'Scattering of light', fig: figScatter(),
            pts: ['Very fine particles scatter blue (short wavelength) most', 'Clear sky is blue; red is about 1.8 times the wavelength of blue', 'Danger lights are red: red is scattered least', 'Tyndall effect: a beam is seen in a smoky room or a forest canopy', 'Very high up, the sky looks dark: no air to scatter light'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Myopia: Minus lens. Hypermetropia: plus lens', 'Myopia lens power $= -\\dfrac{1}{\\text{far point in m}}$', 'Hypermetropia: $P = 4 - \\dfrac{1}{d}$ D, with near point $d$ in metres', 'Spectrum from the top: R O Y G B I V (VIBGYOR read upwards); red bends least'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying the image in myopia forms behind the retina: it forms in front', 'Using a convex lens for myopia or forgetting the minus sign in its power', 'Calling the rainbow a reflection only: it needs refraction, dispersion and internal reflection', 'Saying the sky is blue because of the sea or because of reflection: it is scattering'] },
        { kind: 'key', title: 'Numbers to know', items: ['Near point $25$ cm; far point infinity', 'Eyeball about $2.3$ cm in diameter', 'Sun seen about $2$ min early and $2$ min late', 'Red about $1.8$ times the wavelength of blue'] }
      ]
    },

    tips: {
      title: 'The Human Eye and the Colourful World',
      tagline: 'Find where the image falls, then pick the lens that moves it to the retina.',
      about: { text: 'The eye focuses light on the <b>retina</b> and changes its focal length by <b>accommodation</b>. When the image falls in front of or behind the retina, a concave or convex lens moves it back. Outside the eye, light is bent by a <b>prism</b> (dispersion), by raindrops (the rainbow) and by the air (atmospheric refraction), and it is <b>scattered</b> by fine particles.', fig: figEye() },
      example: { text: 'A myopic person cannot see beyond $1.2$ m. The lens must make a distant object seem to be at $1.2$ m, so $f = -1.2$ m and $P = \\dfrac{1}{-1.2} \\approx -0.83$ D, a concave lens.', fig: figMyopia() },
      remember: ['Myopia: image in front of the retina, concave lens, negative power', 'Hypermetropia: image behind the retina, convex lens, positive power', 'Blue scatters most, red least; red bends least in a prism'],
      tips: [
        { icon: 'eye', col: 'navy', title: 'Myopia lens in one line', how: 'The concave lens must send parallel light out as if from the far point. So its focal length is minus the far point.', fig: figMyopia(1),
          ex: ['Far point $80$ cm: $f = -0.8$ m, $P = -1.25$ D', 'Far point $2$ m: $P = -0.5$ D'] },
        { icon: 'ruler', col: 'or', title: 'Hypermetropia with the lens formula', how: 'Put the book at the normal near point, $u = -25$ cm, and its image at the person\'s near point, $v = -d$. Then $\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$.', fig: figHyper(1),
          ex: ['Near point $1$ m: $\\dfrac{1}{f} = -\\dfrac{1}{100} + \\dfrac{1}{25} = \\dfrac{3}{100}$', '$f = 33.3$ cm, $P = +3.0$ D. Shortcut: $4 - \\dfrac{1}{1} = 3$'] },
        { icon: 'loop', col: 'ok', title: 'Relax for far, squeeze for near', how: 'Looking far, the ciliary muscles relax and the lens gets thin. Looking near, they contract and the lens gets thick, so its focal length is shorter.', fig: figAccom(),
          ex: ['Reading at $5$ cm is impossible: closer than the near point of $25$ cm', 'With age the near point moves out: presbyopia'] },
        { icon: 'layers', col: 'vio', title: 'Red on top, violet at the base', how: 'In a prism with its apex up, every colour bends towards the base. Violet bends most, so it is lowest; red bends least, so it is highest.', fig: figDisperse(),
          ex: ['Order from the top: V I B G Y O R reversed, so R O Y G B I V', 'Newton: a second, inverted prism gives white light again'] },
        { icon: 'split', col: 'teal', title: 'Prism is not a slab', how: 'A slab has parallel faces, so the light comes out parallel. A prism\'s faces meet at angle $A$, so the light comes out turned through the angle of deviation $D$.', fig: figPrism(),
          ex: ['Glass, $n = 1.5$, $A = 60^\\circ$, $i = 45^\\circ$: $r_1 \\approx 28.1^\\circ$, $e \\approx 52.4^\\circ$', '$D = i + e - A \\approx 37.4^\\circ$ (enrichment)'] },
        { icon: 'star', col: 'amber', title: 'Point sources twinkle', how: 'A star is so far away that it is a point of light; the moving air shifts that point, so it flickers. A planet is a small disc, made of many points whose flickers cancel.', fig: figTwinkle(),
          ex: ['Stars twinkle, planets do not', 'A star near the horizon looks a little higher than it really is'] },
        { icon: 'clock', col: 'navy', title: 'Two plus two minutes', how: 'Bending in the air lets us see the Sun when it is still just below the horizon, both in the morning and in the evening.', fig: figSunrise(),
          ex: ['About $2$ min early at sunrise and $2$ min late at sunset', 'So the day is about $4$ min longer'] },
        { icon: 'globe', col: 'or', title: 'Small particles, blue light', how: 'Very fine particles, like air molecules, scatter short wavelengths (blue) far more than long ones (red). Larger particles scatter all colours and look white.', fig: figScatter(),
          ex: ['Sky blue; clouds white', 'Danger lights red: red is scattered least and is seen from far', 'Above the atmosphere the sky looks dark'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Defect and its lens', note: 'Name it, two causes, two ray diagrams, the power (5 marks)', fig: figHyper() },
        { name: 'Prism diagram', note: 'Mark $i$, $e$, $A$ and $D$, or draw the spectrum', fig: figPrism() },
        { name: 'Explain why', note: 'Twinkling, blue sky, red signals, early sunrise', fig: figStar() }
      ] },
      checklist: ['Can you label the eye and give the job of each part?', 'Can you define power of accommodation, near point and far point?', 'Can you draw myopia and hypermetropia with their corrections, and find the lens power?', 'Can you draw the path of light through a prism and mark the angle of deviation?', 'Can you explain dispersion, the rainbow, twinkling, advance sunrise and the blue sky?'],
      motto: 'Find the image, choose the lens; bend, split or scatter.'
    },

    map: {
      title: 'The Human Eye and the Colourful World',
      theme: 'Bending light, from the eye to the sky',
      big: 'Light that bends forms the image inside the eye; when it falls off the retina, a spectacle lens bends it back. The same bending splits white light in a prism and a raindrop, lifts the stars, and together with scattering colours the sky.',
      hub: { name: 'Refraction and scattering', fig: figDisperse(1), f: ['Eye: image on the retina, $25$ cm to $\\infty$', 'Spectacles: $P = \\dfrac{1}{f}$, $f$ in m', 'Red bends least; blue scatters most'] },
      nodes: [
        { name: 'The human eye', fig: figEye(), key: 'cornea, lens, retina', note: 'Real, inverted image on the retina.' },
        { name: 'Accommodation', fig: figAccom(), key: 'near point $25$ cm', note: 'Ciliary muscles change the focal length.' },
        { name: 'Myopia', fig: figMyopia(1), key: 'concave lens, $P \\lt 0$', note: 'Image in front of the retina.' },
        { name: 'Hypermetropia', fig: figHyper(1), key: 'convex lens, $P \\gt 0$', note: 'Image behind the retina; presbyopia too.' },
        { name: 'Prism', fig: figPrism(), key: 'deviation $D$', note: 'Bends towards the base at both faces.' },
        { name: 'Dispersion and rainbow', fig: figRainbow(), key: 'VIBGYOR', note: 'Raindrops refract, reflect inside, refract.' },
        { name: 'Atmospheric refraction', fig: figStar(), key: 'stars twinkle', note: 'Sun seen 2 min early and 2 min late.' },
        { name: 'Scattering', fig: figTyndall(), key: 'blue scattered most', note: 'Blue sky, red signals, Tyndall effect.' }
      ],
      links: [[0, 1, 'focuses by'], [1, 2, 'a far point too near gives'], [1, 3, 'a near point too far gives'], [4, 5, 'splits white light into'], [5, 7, 'colour by size of particle:'], [4, 6, 'the air acts as a weak prism:']],
      flow: { title: 'How to answer a defect-of-vision question', steps: ['Name the defect from what the person can see', 'Say where the image forms: in front of or behind the retina', 'Give two causes', 'Draw the defect and the corrected eye', 'Find the lens power with its sign'] },
      numbers: [['$25$ cm', 'near point of a normal eye'], ['$\\infty$', 'far point of a normal eye'], ['$2.3$ cm', 'diameter of the eyeball'], ['$2$ min', 'advance sunrise and delayed sunset'], ['$1.8$', 'red wavelength over blue wavelength']],
      connect: { before: ['Chapter 9: lenses, refraction and power'], after: ['Class 12: optical instruments, wave optics and the spectrum'] }
    }
  };
})();
