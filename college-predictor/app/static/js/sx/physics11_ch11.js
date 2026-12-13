/* Physics Studio (Class 11), Chapter 11 Thermodynamics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   P-V figures are drawn to scale from the gas laws: isotherms P = k/V, adiabats P = k/V^γ (γ = 5/3, a monatomic gas). */
(function () {
  var F = window.SX_FIG, C = F.C, G = 5 / 3;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a filled arrowhead at (x, y) pointing along the screen angle a
  function hd(x, y, a, c) {
    var h = 7;
    return '<path d="M' + r1(x + h * 0.5 * Math.cos(a)) + ' ' + r1(y + h * 0.5 * Math.sin(a)) + ' L' + r1(x - h * 0.5 * Math.cos(a) - 3.6 * Math.sin(a)) + ' ' + r1(y - h * 0.5 * Math.sin(a) + 3.6 * Math.cos(a)) +
      ' L' + r1(x - h * 0.5 * Math.cos(a) + 3.6 * Math.sin(a)) + ' ' + r1(y - h * 0.5 * Math.sin(a) - 3.6 * Math.cos(a)) + ' Z" fill="' + (c || C.or) + '"/>';
  }
  // P-V axes from the origin: o.x, o.y the largest V and P shown, o.m = [left, right, top, bottom] margins.
  // body(g): g.X, g.Y map data to the figure; g.c(fn, a, b, q) draws P = fn(V) for V from a to b; g.h(fn, v, dir, c) puts a head on it at v;
  // g.s(v1, p1, v2, p2, q) draws a straight step with a head in the middle
  function pv(o, body) {
    var w = o.w, h = o.h, m = o.m || [22, 12, 12, 18], bx = m[0], by = m[2], bw = w - m[0] - m[1], bh = h - m[2] - m[3], s = '';
    var g = { X: function (v) { return bx + v / o.x * bw; }, Y: function (p) { return by + bh - p / o.y * bh; } };
    g.c = function (fn, a, b, q) {
      q = q || {}; var d = '', N = 60, i;
      for (i = 0; i <= N; i++) { var v = a + (b - a) * i / N; d += (i ? ' L' : 'M') + r1(g.X(v)) + ' ' + r1(g.Y(fn(v))); }
      return F.path(d, { c: q.c || C.or, w: q.w || 2, dash: q.dash });
    };
    g.h = function (fn, v, dir, c) {
      var e = o.x * 0.01, x1 = g.X(v - e), y1 = g.Y(fn(v - e)), x2 = g.X(v + e), y2 = g.Y(fn(v + e)), a = Math.atan2(y2 - y1, x2 - x1) + (dir < 0 ? Math.PI : 0);
      return hd(g.X(v), g.Y(fn(v)), a, c);
    };
    g.s = function (v1, p1, v2, p2, q) {
      q = q || {}; var x1 = g.X(v1), y1 = g.Y(p1), x2 = g.X(v2), y2 = g.Y(p2);
      return F.line(x1, y1, x2, y2, { c: q.c || C.or, w: q.w || 2 }) + (q.nohead ? '' : hd((x1 + x2) / 2, (y1 + y2) / 2, Math.atan2(y2 - y1, x2 - x1), q.c));
    };
    g.pt = function (v, p, t, dx, dy, c) { return F.dot(g.X(v), g.Y(p), c || C.navy, 3) + (t ? T(g.X(v) + (dx || 0), g.Y(p) + (dy || 0), t, { s: 10.5 }) : ''); };
    var x0 = bx, y0 = by + bh;
    s += F.line(x0, y0, bx + bw + 4, y0, { c: C.mut, w: 1.1 }) + F.line(x0, y0, x0, by - 4, { c: C.mut, w: 1.1 }) +
      '<path d="M' + r1(bx + bw + 10) + ' ' + y0 + ' l-7 -3.5 v7 z M' + x0 + ' ' + r1(by - 10) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.lab(bx + bw + 4, y0 + 10, 'V', { s: 10.5, c: C.mut, it: 1, a: 'end' }) + F.lab(x0 - 9, by + 2, 'P', { s: 10.5, c: C.mut, it: 1 });
    return F.svg(w, h, s + body(g), o.label);
  }
  function iso(k) { return function (v) { return k / v; }; }
  function adi(k) { return function (v) { return k / Math.pow(v, G); }; }

  // ---- figures (each a function, so every place gets its own copy)
  function figZeroth() {
    return F.svg(200, 98, F.rect(10, 12, 50, 34, { fill: '#ffe9dc', c: C.or, r: 4 }) + T(35, 29, 'A') + F.rect(140, 12, 50, 34, { fill: '#ffe9dc', c: C.or, r: 4 }) + T(165, 29, 'B') +
      F.rect(75, 54, 50, 26, { fill: C.f1, c: C.navy, r: 4 }) + T(100, 67, 'C') + T(100, 90, 'C is the thermometer', { s: 10, b: 0, c: C.ink }) +
      F.arrow(56, 48, 80, 56, { c: C.navy, w: 1.4, h: 5, both: 1 }) + F.arrow(144, 48, 120, 56, { c: C.navy, w: 1.4, h: 5, both: 1 }) +
      T(40, 64, 'same T', { s: 10 }) + T(160, 64, 'same T', { s: 10 }) + F.arrow(66, 29, 134, 29, { c: C.or, w: 1.4, h: 5, both: 1, dash: 1 }) + T(100, 19, 'so same T', { s: 10, c: C.or }),
    'Zeroth law: A and B are each in thermal equilibrium with C, so A and B are in thermal equilibrium with each other');
  }
  function figPiston() {
    var s = F.path('M50 18 L50 100 L120 100 L120 18', { c: C.navy, w: 2.2 }) + F.rect(52, 40, 66, 8, { fill: C.f3, c: C.navy, w: 1.2 }) + F.line(85, 40, 85, 14, { c: C.navy, w: 2.4 });
    [[62, 60], [78, 70], [100, 58], [108, 84], [66, 88], [90, 90], [96, 74], [72, 76]].forEach(function (p) { s += F.dot(p[0], p[1], C.blue, 2.4); });
    s += T(85, 64, 'U', { c: C.navy, s: 12 }) + F.arrow(132, 54, 132, 24, { c: C.or, w: 1.8, h: 6 }) + T(140, 34, 'W by gas', { a: 'start', s: 10, c: C.or }) +
      F.arrow(85, 124, 85, 104, { c: C.bad, w: 1.8, h: 6 }) + T(95, 116, 'Q in', { a: 'start', s: 10, c: C.bad });
    return F.svg(196, 128, s, 'gas in a cylinder: heat Q flows in at the base, the gas pushes the piston up and does work W, and its internal energy U can change');
  }
  function figSplit() {
    return F.svg(196, 92, F.rect(8, 32, 58, 28, { fill: '#ffe3e3', c: C.bad, r: 4 }) + T(37, 46, 'ΔQ in', { c: C.bad }) +
      F.arrow(68, 42, 118, 22, { c: C.mut, w: 1.6, h: 6 }) + F.arrow(68, 50, 118, 70, { c: C.mut, w: 1.6, h: 6 }) +
      F.rect(122, 8, 68, 28, { fill: C.f1, c: C.navy, r: 4 }) + T(156, 22, 'ΔU stored') + F.rect(122, 56, 68, 28, { fill: '#ffe9dc', c: C.or, r: 4 }) + T(156, 70, 'ΔW done', { c: C.or }),
    'First law: the heat supplied splits into a rise in internal energy and the work done by the gas');
  }
  function figCpCv() {
    function cyl(x, py, lock) {
      var s = F.path('M' + x + ' 26 L' + x + ' 96 L' + (x + 60) + ' 96 L' + (x + 60) + ' 26', { c: C.navy, w: 2 }) + F.rect(x + 2, py, 56, 7, { fill: C.f3, c: C.navy, w: 1.2 });
      var i; for (i = 0; i < 6; i++) s += F.dot(x + 10 + (i % 3) * 20, py + 22 + Math.floor(i / 3) * 22, C.blue, 2.3);
      s += lock ? F.rect(x - 4, py - 4, 6, 5, { fill: C.ink, c: C.ink, w: 1 }) + F.rect(x + 58, py - 4, 6, 5, { fill: C.ink, c: C.ink, w: 1 }) : F.arrow(x + 30, py - 2, x + 30, py - 18, { c: C.or, w: 1.6, h: 5 });
      return s;
    }
    return F.svg(200, 118, cyl(18, 40, 1) + cyl(122, 40, 0) + T(48, 14, 'V fixed') + T(152, 12, 'P fixed') +
      T(48, 108, 'all heat to U', { s: 10, b: 0, c: C.ink }) + T(152, 108, 'heat to U + work', { s: 10, b: 0, c: C.ink }),
    'heating at constant volume (piston locked) and at constant pressure (piston free to rise): constant pressure needs more heat because the gas also does work');
  }
  function figArea(lab) {
    var f = iso(2.4);
    return pv({ w: 190, h: 120, x: 3.6, y: 2.8, label: 'work done by a gas is the area under its P-V curve; here an isothermal expansion from V to 2V' }, function (g) {
      var d = 'M' + r1(g.X(1.2)) + ' ' + r1(g.Y(0)), i, v;
      for (i = 0; i <= 40; i++) { v = 1.2 + 1.2 * i / 40; d += ' L' + r1(g.X(v)) + ' ' + r1(g.Y(f(v))); }
      d += ' L' + r1(g.X(2.4)) + ' ' + r1(g.Y(0)) + ' Z';
      return '<path d="' + d + '" fill="rgba(255,107,10,.16)" stroke="none"/>' + g.c(f, 0.95, 3.4, { c: C.f3, w: 1.2, dash: 1 }) + g.c(f, 1.2, 2.4) + g.h(f, 1.8, 1) +
        g.pt(1.2, 2, 'A', 2, -10) + g.pt(2.4, 1, 'B', 8, -9) + T(g.X(1.8), g.Y(0.42), lab || 'W = area', { s: 10, c: C.or }) + M(g.X(1.2), g.Y(0) + 9, 'V', { s: 11 }) + M(g.X(2.4), g.Y(0) + 9, '2V', { s: 11 });
    });
  }
  function figIsotherms() {
    return pv({ w: 190, h: 124, x: 4.4, y: 3, m: [22, 12, 12, 18], label: 'isotherms PV = constant are rectangular hyperbolas; the hotter the gas, the further its isotherm from the axes' }, function (g) {
      var s = '';
      [[0.6, 'T₁', 3], [1.5, 'T₂', 3.6], [2.8, 'T₃', 4.2]].forEach(function (k) { s += g.c(iso(k[0]), k[0] / 2.9, k[2], { w: 1.8 }) + T(g.X(k[2]) + 4, g.Y(k[0] / k[2]), k[1], { a: 'start', s: 10.5, c: C.or }); });
      return s + T(g.X(2.6), g.Y(2.65), 'T₃ > T₂ > T₁', { s: 10.5 });
    });
  }
  function figIsoAd() {
    var V0 = 2, P0 = 1, Y = 2.6;
    return pv({ w: 196, h: 128, x: 4.4, y: Y, label: 'an isotherm and an adiabat through the same point A: the adiabat is steeper, gamma times the slope of the isotherm' }, function (g) {
      var fi = iso(V0 * P0), fa = adi(P0 * Math.pow(V0, G));
      return g.c(fi, V0 * P0 / Y, 4.2, { c: C.navy, w: 1.8 }) + g.c(fa, V0 * Math.pow(P0 / Y, 1 / G), 4.2, { c: C.or, w: 2 }) + g.pt(V0, P0, 'A', 8, -10) +
        T(g.X(1.42), g.Y(2.25), 'adiabat', { a: 'start', s: 10.5, c: C.or }) + T(g.X(3.55), g.Y(1.0), 'isotherm', { s: 10.5 }) + T(g.X(3.05), g.Y(1.85), 'steeper by γ', { s: 10, b: 0, c: C.ink });
    });
  }
  function figProc() {
    return pv({ w: 196, h: 124, x: 4.2, y: 2.8, label: 'from state A an isobaric step is a horizontal line with work P times delta V, and an isochoric step is a vertical line with no work' }, function (g) {
      return '<rect x="' + r1(g.X(1.4)) + '" y="' + r1(g.Y(1.3)) + '" width="' + r1(g.X(3.4) - g.X(1.4)) + '" height="' + r1(g.Y(0) - g.Y(1.3)) + '" fill="rgba(255,107,10,.14)"/>' +
        g.s(1.4, 1.3, 3.4, 1.3) + g.s(1.4, 1.3, 1.4, 2.5, { c: C.navy }) + g.pt(1.4, 1.3, 'A', -9, 6) +
        T(g.X(2.4), g.Y(1.3) - 10, 'isobaric', { s: 10, c: C.or }) + T(g.X(2.4), g.Y(0.55), 'W = PΔV', { s: 10.5, c: C.or }) +
        T(g.X(1.4) + 8, g.Y(2.25), 'isochoric', { a: 'start', s: 10 }) + T(g.X(1.4) + 8, g.Y(1.95), 'W = 0', { a: 'start', s: 10, b: 0, c: C.ink });
    });
  }
  function figCycle() {
    return pv({ w: 190, h: 122, x: 4, y: 3, label: 'a clockwise rectangular cycle on a P-V diagram: the net work done by the gas is the area inside the loop' }, function (g) {
      return '<rect x="' + r1(g.X(1)) + '" y="' + r1(g.Y(2.4)) + '" width="' + r1(g.X(3.2) - g.X(1)) + '" height="' + r1(g.Y(1) - g.Y(2.4)) + '" fill="rgba(14,58,138,.10)"/>' +
        g.s(1, 2.4, 3.2, 2.4) + g.s(3.2, 2.4, 3.2, 1) + g.s(3.2, 1, 1, 1) + g.s(1, 1, 1, 2.4) +
        T(g.X(1) - 7, g.Y(2.4) - 7, 'A', { s: 10.5 }) + T(g.X(3.2) + 7, g.Y(2.4) - 7, 'B', { s: 10.5 }) + T(g.X(3.2) + 7, g.Y(1) + 8, 'C', { s: 10.5 }) + T(g.X(1) - 7, g.Y(1) + 8, 'D', { s: 10.5 }) +
        T(g.X(2.1), g.Y(1.85), 'W net = area', { s: 10.5 }) + T(g.X(2.1), g.Y(1.45), 'clockwise', { s: 10, b: 0, c: C.ink });
    });
  }
  function figEngine() {
    function eng(x, ok) {
      var s = F.rect(x, 8, 72, 20, { fill: '#ffe3e3', c: C.bad, r: 3 }) + T(x + 36, 18.5, 'hot T₁', { s: 10, c: C.bad }) + F.circ(x + 36, 58, 13, { fill: C.f1, c: C.navy }) + T(x + 36, 58.5, 'E', { s: 11 }) +
        F.arrow(x + 36, 29, x + 36, 43, { c: C.bad, w: 1.6, h: 5 }) + T(x + 26, 37, 'Q₁', { s: 10, a: 'end', c: C.bad }) + F.arrow(x + 50, 58, x + 76, 58, { c: C.or, w: 1.6, h: 5 }) + T(x + 64, 48, 'W', { s: 10, c: C.or });
      if (ok) s += F.arrow(x + 36, 72, x + 36, 88, { c: C.blue, w: 1.6, h: 5 }) + T(x + 26, 80, 'Q₂', { s: 10, a: 'end', c: C.blue }) + F.rect(x, 90, 72, 20, { fill: C.f1, c: C.blue, r: 3 }) + T(x + 36, 100.5, 'cold T₂', { s: 10, c: C.blue });
      else s += F.line(x + 22, 44, x + 50, 72, { c: C.bad, w: 2.4 }) + F.line(x + 50, 44, x + 22, 72, { c: C.bad, w: 2.4 }) + T(x + 36, 94, 'not possible', { s: 10, c: C.bad });
      return s;
    }
    return F.svg(200, 116, eng(8, 0) + eng(112, 1), 'Kelvin-Planck statement: an engine cannot turn all the heat from a hot reservoir into work; it must reject some heat Q2 to a cold reservoir');
  }
  function figCarnot() {
    var T1 = 1.5, T2 = 1, V1 = 1, V2 = 2, V3 = V2 * Math.pow(T1 / T2, 1 / (G - 1)), V4 = V1 * Math.pow(T1 / T2, 1 / (G - 1));
    var k12 = T1, k34 = T2, a23 = (T1 / V2) * Math.pow(V2, G), a41 = (T1 / V1) * Math.pow(V1, G);
    return pv({ w: 200, h: 136, x: 4.2, y: 1.75, label: 'the Carnot cycle on a P-V diagram: isothermal expansion 1 to 2 at T1, adiabatic expansion 2 to 3, isothermal compression 3 to 4 at T2, adiabatic compression 4 to 1' }, function (g) {
      var f12 = iso(k12), f34 = iso(k34), f23 = adi(a23), f41 = adi(a41);
      return g.c(f12, V1, V2) + g.h(f12, 1.5, 1) + g.c(f23, V2, V3, { c: C.navy }) + g.h(f23, 2.8, 1, C.navy) + g.c(f34, V4, V3, { c: C.blue }) + g.h(f34, 2.75, -1, C.blue) +
        g.c(f41, V1, V4, { c: C.navy }) + g.h(f41, 1.42, -1, C.navy) +
        g.pt(V1, f12(V1), '1', -8, -4) + g.pt(V2, f12(V2), '2', 7, -7) + g.pt(V3, f34(V3), '3', 7, -6) + g.pt(V4, f34(V4), '4', -4, 10) +
        F.arrow(g.X(1.5), g.Y(f12(1.5)) - 24, g.X(1.5), g.Y(f12(1.5)) - 6, { c: C.bad, w: 1.5, h: 5 }) + T(g.X(1.5) + 8, g.Y(f12(1.5)) - 20, 'Q₁ in at T₁', { a: 'start', s: 10, c: C.bad }) +
        F.arrow(g.X(2.4), g.Y(f34(2.4)) + 3, g.X(2.4), g.Y(f34(2.4)) + 18, { c: C.blue, w: 1.5, h: 5 }) + T(g.X(2.4) - 6, g.Y(f34(2.4)) + 12, 'Q₂ out at T₂', { a: 'end', s: 10, c: C.blue });
    });
  }
  function figHub() {
    var A = [2, 1.5];
    return pv({ w: 236, h: 152, x: 4, y: 2.5, m: [22, 54, 12, 18], label: 'four processes starting from one state A on a P-V diagram: isochoric (vertical), isobaric (horizontal), isothermal and the steeper adiabatic expansion' }, function (g) {
      var fi = iso(A[0] * A[1]), fa = adi(A[1] * Math.pow(A[0], G));
      return g.s(A[0], A[1], A[0], 2.35, { c: C.vio }) + g.s(A[0], A[1], 3.8, A[1], { c: C.ok }) + g.c(fi, A[0], 3.8, { c: C.navy }) + g.h(fi, 3, 1, C.navy) + g.c(fa, A[0], 3.8) + g.h(fa, 3, 1) +
        g.c(fi, 1.25, A[0], { c: C.f3, w: 1.2, dash: 1 }) + g.pt(A[0], A[1], 'A', -9, 6) +
        T(g.X(A[0]) + 7, g.Y(2.3), 'isochoric', { a: 'start', s: 10, c: C.vio }) + T(g.X(3.8) + 4, g.Y(A[1]), 'isobaric', { a: 'start', s: 10, c: C.ok }) +
        T(g.X(3.8) + 4, g.Y(fi(3.8)), 'isotherm', { a: 'start', s: 10 }) + T(g.X(3.8) + 4, g.Y(fa(3.8)), 'adiabat', { a: 'start', s: 10, c: C.or });
    });
  }
  // the small P-V sketches for the four processes
  function mini(kind) {
    return pv({ w: 120, h: 90, x: 4, y: 3, m: [18, 8, 10, 16], label: kind + ' process on a P-V diagram' }, function (g) {
      if (kind === 'isothermal') return g.c(iso(2.4), 1, 3.4, { c: C.navy }) + g.h(iso(2.4), 2.1, 1, C.navy);
      if (kind === 'adiabatic') return g.c(iso(2.4), 1, 3.4, { c: C.f3, w: 1.2, dash: 1 }) + g.c(adi(2.4), 1, 3.4) + g.h(adi(2.4), 1.6, 1);
      if (kind === 'isobaric') return g.s(1, 1.6, 3.4, 1.6, { c: C.ok });
      if (kind === 'isochoric') return g.s(2, 0.8, 2, 2.6, { c: C.vio });
      return g.s(1, 2.4, 3, 2.4) + g.s(3, 2.4, 3, 1) + g.s(3, 1, 1, 1) + g.s(1, 1, 1, 2.4);
    });
  }

  window.SX = {
    studio: 'physics11', id: 'ch11',

    sheet: {
      title: 'Thermodynamics',
      sub: 'The Zeroth and First laws, specific heats, the four processes on a P-V diagram, the Second law and the Carnot engine, on one page.',
      parts: [
        { name: 'Equilibrium, energy and the First law', panels: [
          { name: 'Zeroth law', fig: figZeroth(), f: ['If $T_A = T_C$ and $T_B = T_C$, then $T_A = T_B$'],
            pts: ['Thermal equilibrium: no net heat flow, equal temperatures', 'Diathermic wall lets heat through; adiabatic wall does not', 'The Zeroth law gives us temperature'] },
          { name: 'Heat, work and internal energy', fig: figPiston(), f: ['$\\Delta W = P\\,\\Delta V$', '$W = \\int_{V_1}^{V_2} P\\,dV$'],
            pts: ['$U$: kinetic plus potential energy of the molecules; a state variable', 'Heat and work are energy in transit; both depend on the path', 'Ideal gas: $U$ depends on $T$ only'] },
          { name: 'First law', fig: figSplit(), f: ['$\\Delta Q = \\Delta U + \\Delta W$', '$\\Delta U = nC_v\\,\\Delta T$ (ideal gas, any process)'],
            pts: ['$\\Delta Q$ positive: heat into the system', '$\\Delta W$ positive: work done by the system', 'Energy conservation; it does not fix the direction of a process'] },
          { name: 'Specific heats of a gas', fig: figCpCv(), f: ['$C_p - C_v = R$', '$\\gamma = \\dfrac{C_p}{C_v}$, $C_v = \\dfrac{R}{\\gamma - 1}$'],
            pts: ['Monatomic: $C_v = \\tfrac{3}{2}R$, $\\gamma = \\tfrac{5}{3}$', 'Diatomic: $C_v = \\tfrac{5}{2}R$, $\\gamma = \\tfrac{7}{5}$', '$C_p \\gt C_v$: at constant $P$ the gas also does work'] },
          { name: 'State variables and the P-V diagram', fig: figArea(), f: ['$PV = nRT$', '$W$ = area under the P-V curve'],
            pts: ['Intensive: $P$, $T$, density. Extensive: $V$, $U$, mass', 'Quasi-static: so slow that the gas is in equilibrium at every step', 'Only a quasi-static process is a curve on the P-V diagram'] }
        ] },
        { name: 'Thermodynamic processes', panels: [
          { name: 'Isothermal', given: '$T$ constant', fig: figIsotherms(), f: ['$PV = \\text{constant}$', '$W = nRT\\ln\\dfrac{V_2}{V_1}$', '$\\Delta U = 0$, so $\\Delta Q = \\Delta W$'],
            pts: ['Slow change, walls in contact with a large reservoir', 'Hotter gas: isotherm further from the axes'] },
          { name: 'Adiabatic', given: '$\\Delta Q = 0$', fig: figIsoAd(), f: ['$PV^{\\gamma} = \\text{constant}$, $TV^{\\gamma - 1} = \\text{constant}$', '$W = \\dfrac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\dfrac{nR(T_1 - T_2)}{\\gamma - 1}$'],
            pts: ['$\\Delta U = -\\Delta W$: expansion cools, compression heats', 'Slope of an adiabat $= \\gamma \\times$ slope of the isotherm'] },
          { name: 'Isobaric and isochoric', fig: figProc(), f: ['Isobaric: $W = P(V_2 - V_1) = nR\\,\\Delta T$, $\\Delta Q = nC_p\\,\\Delta T$', 'Isochoric: $W = 0$, $\\Delta Q = \\Delta U = nC_v\\,\\Delta T$'],
            pts: ['Isochoric: no work, but heat still flows'] },
          { name: 'Cyclic process', fig: figCycle(), f: ['$\\Delta U = 0$, so $\\Delta Q_{net} = W_{net}$', '$W_{net}$ = area of the loop'],
            pts: ['Clockwise on P-V: net work done by the gas', 'Anticlockwise: net work done on the gas'] }
        ] },
        { name: 'Second law and the Carnot engine', panels: [
          { name: 'Second law', fig: figEngine(),
            pts: ['Kelvin-Planck: no process whose sole result is taking heat from a reservoir and turning all of it into work', 'Clausius: no process whose sole result is passing heat from a colder body to a hotter one'] },
          { name: 'Reversible and irreversible', pts: ['Reversible: run backwards, system and surroundings both return to the start', 'Needs a quasi-static change with no dissipation', 'Irreversible: friction, free expansion, heat flow across a finite temperature difference'] },
          { name: 'Carnot engine', given: '$T$ in kelvin', fig: figCarnot(), f: ['$\\eta = \\dfrac{W}{Q_1} = 1 - \\dfrac{Q_2}{Q_1}$', '$\\dfrac{Q_2}{Q_1} = \\dfrac{T_2}{T_1}$, so $\\eta = 1 - \\dfrac{T_2}{T_1}$'],
            pts: ['Isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression', 'Same for every working substance; no engine between $T_1$ and $T_2$ does better'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Isothermal: same $T$, same $U$, so $\\Delta Q = \\Delta W$', 'Isobaric heating: $\\Delta U : W : \\Delta Q = C_v : R : C_p$ (diatomic $5 : 2 : 7$)', 'Carnot: heats go as kelvin temperatures, $Q_2 / Q_1 = T_2 / T_1$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Celsius in $PV = nRT$ or in $\\eta = 1 - T_2/T_1$: use kelvin', 'Writing $\\Delta Q = 0$ for an isothermal process (that is adiabatic)', 'Using $\\gamma$ as the power of $V$ with $T$: it is $\\gamma - 1$', 'Mixing the chemistry sign ($w$ done on the system) with the physics one'] },
        { kind: 'key', title: 'Values to know', items: ['$R = 8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$, 1 cal = 4.186 J', '1 atm = $1.013 \\times 10^{5}$ Pa, 1 L = $10^{-3}$ m³', 'NCERT writes $\\mu$ for the number of moles; this sheet uses $n$'] }
      ]
    },

    tips: {
      title: 'Thermodynamics',
      tagline: 'Sketch the process, balance the energy, use kelvin.',
      about: { text: 'Thermodynamics follows energy as <b>heat</b> and <b>work</b> cross the boundary of a system, usually a gas in a cylinder. The First law keeps the account, each process has its own rule on the P-V diagram, and the Second law limits how much heat any engine can turn into work.', fig: figPiston() },
      example: { text: 'One mole of an ideal gas at $300$ K expands isothermally to twice its volume. $\\Delta U = 0$, so $\\Delta Q = W = nRT\\ln 2 = 8.314 \\times 300 \\times 0.693 \\approx 1.73$ kJ. All the heat taken in becomes work.', fig: figArea('W = Q') },
      remember: ['Temperatures in kelvin in every formula', '$\\Delta U = nC_v\\,\\Delta T$ for an ideal gas in every process', 'Expansion: $W$ positive. Compression: $W$ negative', 'A regular chapter in JEE Main and NEET: most questions read a P-V diagram and apply the First law'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Keep the energy account', how: 'Write $\\Delta Q = \\Delta U + \\Delta W$ with signs: heat in is positive, work done by the gas is positive. Fill in the two you know.', fig: figSplit(),
          ex: ['$500$ J of heat in, gas does $200$ J of work: $\\Delta U = 500 - 200 = 300$ J', '$300$ J of work done on the gas, $120$ J of heat leaves: $\\Delta U = -120 - (-300) = +180$ J'] },
        { icon: 'graph', col: 'or', title: 'Work is an area', how: 'On P-V axes the work done by the gas is the area under the path. Moving right (expansion) it is positive; moving left it is negative.', fig: figProc(),
          ex: ['Constant $P = 2 \\times 10^{5}$ Pa, $V$ from $1$ L to $4$ L', '$W = 2 \\times 10^{5} \\times 3 \\times 10^{-3} = 600$ J'] },
        { icon: 'flame', col: 'ok', title: '$\\Delta U$ needs only $\\Delta T$', how: 'For an ideal gas $\\Delta U = nC_v\\,\\Delta T$ in every process, even at constant pressure. Find $\\Delta U$ first, then the rest.', fig: figCpCv(),
          ex: ['$2$ mol of a diatomic gas, $300$ K to $350$ K at constant $P$', '$\\Delta U = 2 \\times \\tfrac{5}{2} \\times 8.314 \\times 50 = 2078.5$ J', '$\\Delta Q = 2 \\times \\tfrac{7}{2} \\times 8.314 \\times 50 = 2909.9$ J, $W = 831.4$ J'] },
        { icon: 'clock', col: 'teal', title: 'Isothermal: heat equals work', how: '$T$ fixed means $U$ fixed, so every joule of heat in leaves as work. Use $W = nRT\\ln(V_2/V_1)$, or $2.303\\,nRT\\log_{10}(V_2/V_1)$.', fig: figIsotherms(),
          ex: ['$2$ mol at $400$ K, volume tripled', '$W = 2 \\times 8.314 \\times 400 \\times \\ln 3 \\approx 7.31$ kJ $= \\Delta Q$'] },
        { icon: 'bolt', col: 'vio', title: 'Adiabatic: use $TV^{\\gamma-1}$', how: 'No heat flows, so the gas pays for its work out of $U$. Pick the form of the law that holds the two quantities in the question.', fig: figIsoAd(),
          ex: ['Monatomic gas at $300$ K squeezed to $\\tfrac{1}{8}$ of its volume', '$T_2 = 300 \\times 8^{2/3} = 300 \\times 4 = 1200$ K'] },
        { icon: 'target', col: 'amber', title: 'The adiabat is steeper', how: 'Isotherm slope $-P/V$, adiabat slope $-\\gamma P/V$. From one start, an adiabatic compression ends at a higher pressure.', fig: figIsoAd(),
          ex: ['Halve the volume of air ($\\gamma = 1.4$) from $P_0$', 'Isothermal: $2P_0$; adiabatic: $2^{1.4}P_0 \\approx 2.64P_0$'] },
        { icon: 'loop', col: 'navy', title: 'A cycle: read the loop', how: 'Over a full cycle $\\Delta U = 0$, so net heat in equals net work, the area inside the loop. Clockwise on P-V axes means work done by the gas.', fig: figCycle(),
          ex: ['Rectangle: $P$ from $100$ to $300$ kPa, $V$ from $10$ to $30$ L, clockwise', '$W = 200 \\times 10^{3} \\times 20 \\times 10^{-3} = 4000$ J $= \\Delta Q_{net}$'] },
        { icon: 'swap', col: 'or', title: 'Carnot: change to kelvin first', how: 'Add $273$ to each Celsius temperature, then $\\eta = 1 - T_2/T_1$. The work is $\\eta Q_1$ and the heat rejected is $Q_1 - W$.', fig: figCarnot(),
          ex: ['Source 127 °C, sink 27 °C: $\\eta = 1 - \\tfrac{300}{400} = 0.25$', '$Q_1 = 2000$ J gives $W = 500$ J and $Q_2 = 1500$ J'] }
      ],
      types: { title: 'The processes at a glance', items: [
        { name: 'Isothermal', note: '$\\Delta U = 0$, $\\Delta Q = W$', fig: mini('isothermal') },
        { name: 'Adiabatic', note: '$\\Delta Q = 0$, $W = -\\Delta U$', fig: mini('adiabatic') },
        { name: 'Isobaric', note: '$W = P\\,\\Delta V$', fig: mini('isobaric') },
        { name: 'Isochoric', note: '$W = 0$, $\\Delta Q = \\Delta U$', fig: mini('isochoric') },
        { name: 'Cyclic', note: '$\\Delta U = 0$, $W$ = loop area', fig: mini('cyclic') }
      ] },
      checklist: ['Can you state the Zeroth law, the First law and both statements of the Second law?', 'Can you prove $C_p - C_v = R$ from the First law?', 'Can you derive the work done in isothermal and adiabatic processes?', 'Can you draw an isotherm and an adiabat through one point and say which is steeper?', 'Can you draw the Carnot cycle, name its four steps and write $\\eta = 1 - T_2/T_1$?'],
      motto: 'Draw it on P-V, then balance the energy.'
    },

    map: {
      title: 'Thermodynamics',
      theme: 'Heat in, energy stored, work out',
      big: 'Heat and work are two ways of moving energy into or out of a system. The First law keeps the account, $\\Delta Q = \\Delta U + \\Delta W$. The P-V diagram shows each process and its work. The Second law says no engine turns all its heat into work, and the Carnot engine sets the best possible efficiency.',
      hub: { name: 'The First law on a P-V diagram', fig: figHub(), f: ['$\\Delta Q = \\Delta U + \\Delta W$', '$\\Delta U = nC_v\\,\\Delta T$', '$W = \\int P\\,dV$ = area under the curve'] },
      nodes: [
        { name: 'Zeroth law', fig: figZeroth(), key: 'Equal $T$ means thermal equilibrium', note: 'It defines temperature and makes thermometers work.' },
        { name: 'Heat, work and $U$', fig: figPiston(), key: '$\\Delta W = P\\,\\Delta V$', note: '$U$ is a state variable; $Q$ and $W$ depend on the path.' },
        { name: 'First law', fig: figSplit(), key: '$\\Delta Q = \\Delta U + \\Delta W$', note: 'Conservation of energy for heat and work.' },
        { name: 'Specific heats', fig: figCpCv(), key: '$C_p - C_v = R$', note: '$\\gamma = 5/3$ monatomic, $7/5$ diatomic.' },
        { name: 'Isothermal and adiabatic', fig: figIsoAd(), key: '$PV$ or $PV^{\\gamma}$ constant', note: 'The adiabat is $\\gamma$ times steeper.' },
        { name: 'Isobaric, isochoric, cyclic', fig: figCycle(), key: '$W = P\\,\\Delta V$, $0$, loop area', note: 'In a cycle $\\Delta U = 0$.' },
        { name: 'Second law', fig: figEngine(), key: 'No engine has $\\eta = 1$', note: 'Kelvin-Planck and Clausius statements.' },
        { name: 'Carnot engine', fig: figCarnot(), key: '$\\eta = 1 - \\dfrac{T_2}{T_1}$', note: 'Reversible, the best between two temperatures.' }
      ],
      links: [[0, 1, 'gives the temperature that fixes $U$ in'], [1, 2, 'heat and work balance in'], [2, 3, 'at constant $V$ and constant $P$ gives'], [2, 4, 'with $\\Delta U = 0$ or $\\Delta Q = 0$ gives'], [2, 5, 'with $P$ fixed, $V$ fixed or a closed loop gives'], [4, 7, 'two isotherms and two adiabats make'], [6, 7, 'sets the limit reached by']],
      flow: { title: 'How to solve a process problem', steps: ['Convert to SI: kelvin, pascal, cubic metre', 'Sketch the process on P-V axes and mark what stays constant', 'Find $\\Delta U = nC_v\\,\\Delta T$', 'Find $W$ from the process formula or the area', 'Get the last quantity from $\\Delta Q = \\Delta U + \\Delta W$'] },
      numbers: [['$8.314$', '$R$ in J mol⁻¹ K⁻¹'], ['$4.186$ J', 'one calorie'], ['$5/3$', '$\\gamma$ of a monatomic gas'], ['$7/5$', '$\\gamma$ of a diatomic gas'], ['$101.3$ J', 'one litre atmosphere'], ['$0$', '$\\Delta U$ over any complete cycle']],
      connect: { before: ['Chapter 5: work, energy and power', 'Chapter 10: thermal properties of matter'], after: ['Chapter 12: kinetic theory', 'Chemistry Class 11: thermodynamics (sign of $w$ differs)'] }
    }
  };
})();
