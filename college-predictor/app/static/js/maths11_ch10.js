/* Maths Studio (Class 11): Chapter 10, Conic Sections. Content and labs for the shared engine maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number for use inside TeX (plain hyphen minus, no trailing zeros) */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  /* a number in brackets when negative, for substitution lines */
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  /* square root as TeX: whole number when exact, otherwise the root and a decimal */
  function rt(v) { var r = Math.sqrt(v); if (Math.abs(r - Math.round(r)) < 1e-9) return tn(r); return '\\sqrt{' + tn(v) + '} \\approx ' + tn(r, 3); }
  /* axes with the same scale on x and y */
  function sqAx(C, half, cx, cy) {
    var r = (C.w - 46) / (C.h - 34), xh, yh; cx = cx || 0; cy = cy || 0;
    if (r >= 1) { yh = half; xh = half * r; } else { xh = half; yh = half / r; }
    return H.axes(C, { xmin: cx - xh, xmax: cx + xh, ymin: cy - yh, ymax: cy + yh, xl: 'x', yl: 'y' });
  }
  function clip(C, ax) { var g = C.g; g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); }
  /* draw the line Ax + By + C = 0 across the plot */
  function drawL(C, ax, A, B, c, col, wd, dash) {
    var o = ax.o, g = C.g; clip(C, ax);
    if (Math.abs(B) > 1e-12) H.line(g, ax.X(o.xmin), ax.Y((-c - A * o.xmin) / B), ax.X(o.xmax), ax.Y((-c - A * o.xmax) / B), col, wd, dash);
    else if (Math.abs(A) > 1e-12) { var x = -c / A; H.line(g, ax.X(x), ax.t, ax.X(x), ax.b, col, wd, dash); }
    g.restore();
  }
  /* parametric curve p(t) = [x, y] for t0 ≤ t ≤ t1, lifting the pen where p is not finite or jumps far */
  function pcurve(C, ax, p, t0, t1, col, wd, n) {
    var g = C.g, i, pen = false, lim = 40 * (ax.o.xmax - ax.o.xmin), prev = null; n = n || 400; clip(C, ax); g.strokeStyle = col || NAVY; g.lineWidth = wd || 2.4; g.beginPath();
    for (i = 0; i <= n; i++) { var q = p(t0 + (t1 - t0) * i / n); if (!q || !isFinite(q[0]) || !isFinite(q[1]) || Math.abs(q[0]) > lim || Math.abs(q[1]) > lim || (prev && Math.hypot(q[0] - prev[0], q[1] - prev[1]) > lim / 8)) { pen = false; prev = null; continue; }
      if (pen) g.lineTo(ax.X(q[0]), ax.Y(q[1])); else g.moveTo(ax.X(q[0]), ax.Y(q[1])); pen = true; prev = q; }
    g.stroke(); g.restore();
  }
  function inView(ax, x, y) { var o = ax.o; return x >= o.xmin && x <= o.xmax && y >= o.ymin && y <= o.ymax; }
  function pt(C, ax, x, y, name, col, dx, dy) { if (!inView(ax, x, y)) return; H.dot(C.g, ax.X(x), ax.Y(y), col || OR, 4.5); if (name) H.labIn(C.g, name, ax.X(x) + (dx == null ? 7 : dx), ax.Y(y) + (dy == null ? -7 : dy), col || INK, 'left', 'bold 11px sans-serif', C.w); }
  /* " + 4x", " - 3y", " + 5" pieces of an equation */
  function term(c, v) { if (Math.abs(c) < 1e-12) return ''; var a = Math.abs(c); return (c < 0 ? ' - ' : ' + ') + (v && Math.abs(a - 1) < 1e-12 ? '' : tn(a)) + v; }
  function sq(v, h) { return Math.abs(h) < 1e-12 ? v + '^2' : '(' + v + (h < 0 ? ' + ' + tn(-h) : ' - ' + tn(h)) + ')^2'; }
  var SIM = {};

  /* ---- lab 1: slicing the double cone ---- */
  SIM.cone = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('kv', [['off', 'Plane misses the vertex'], ['on', 'Plane through the vertex']]) + '</div>' +
        H.slider('kal', 'semi-vertical angle of the cone, $\\alpha$ (degrees)', 15, 60, 5) + H.slider('kbe', 'angle between the plane and the axis, $\\beta$ (degrees)', 0, 90, 5) +
        H.canvas('cone-cv', 300) + '<div class="oc-out" id="cone-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('cone-cv'); if (!C) return;
      var g = C.g, al = +S.kal * Math.PI / 180, be = +S.kbe * Math.PI / 180, A = Math.round(+S.kal), B = Math.round(+S.kbe), on = S.kv === 'on', qx = on ? 0 : 0.5, qy = on ? 0 : -1.5, ax = sqAx(C, 3.2), T = 3.4, ta = Math.tan(al);
      g.fillStyle = 'rgba(14,58,138,.10)';
      [1, -1].forEach(function (s) { g.beginPath(); g.moveTo(ax.X(0), ax.Y(0)); g.lineTo(ax.X(-T * ta), ax.Y(s * T)); g.lineTo(ax.X(T * ta), ax.Y(s * T)); g.closePath(); g.fill(); });
      clip(C, ax); H.line(g, ax.X(-T * ta), ax.Y(-T), ax.X(T * ta), ax.Y(T), NAVY, 2); H.line(g, ax.X(T * ta), ax.Y(-T), ax.X(-T * ta), ax.Y(T), NAVY, 2); g.restore();
      H.line(g, ax.X(0), ax.t, ax.X(0), ax.b, GREY, 1.2, [4, 4]);
      var ux = Math.sin(be), uy = Math.cos(be);
      clip(C, ax); H.line(g, ax.X(qx - 8 * ux), ax.Y(qy - 8 * uy), ax.X(qx + 8 * ux), ax.Y(qy + 8 * uy), OR, 2.6); g.restore();
      var hits = [];
      if (!on) [1, -1].forEach(function (s) { var den = ux - s * ta * uy; if (Math.abs(den) > 1e-9) { var t = (s * ta * qy - qx) / den; hits.push([qx + t * ux, qy + t * uy]); } });
      hits.forEach(function (q) { pt(C, ax, q[0], q[1], '', VIO); });
      if (hits.length === 2 && hits[0][1] < 0 && hits[1][1] < 0) { clip(C, ax); H.line(g, ax.X(hits[0][0]), ax.Y(hits[0][1]), ax.X(hits[1][0]), ax.Y(hits[1][1]), VIO, 4); g.restore(); }
      H.labIn(g, 'vertex', ax.X(0) + 8, ax.Y(0) + 4, INK, 'left', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'axis', ax.X(0) + 6, ax.t + 12, GREY, 'left', '11px sans-serif', C.w);
      H.labIn(g, 'plane (edge on)', ax.r - 6, ax.b - 8, OR, 'right', 'bold 11px sans-serif', C.w);
      var kind, why, e = Math.cos(be) / Math.cos(al);
      if (!on) {
        if (B === 90) { kind = 'a circle'; why = 'The plane is at right angles to the axis.'; }
        else if (B > A) { kind = 'an ellipse'; why = 'The plane is tilted, but less steeply than the side of the cone, so it cuts right across one nappe (violet chord).'; }
        else if (B === A) { kind = 'a parabola'; why = 'The plane is parallel to one generator (side line) of the cone, so it never comes back to close the curve.'; }
        else { kind = 'a hyperbola'; why = 'The plane is steeper than the side of the cone, so it cuts both nappes: the curve has two branches.'; }
      } else {
        if (B > A) { kind = 'a point (the vertex)'; why = 'The plane meets the cone only at the vertex: a degenerate circle or ellipse.'; }
        else if (B === A) { kind = 'a straight line'; why = 'The plane touches the cone along one generator: a degenerate parabola.'; }
        else { kind = 'a pair of intersecting lines'; why = 'The plane passes through the vertex and cuts both nappes along two generators: a degenerate hyperbola.'; }
      }
      var L = ['<b>Compare the angles:</b> ' + H.tex('\\beta = ' + B + '^\\circ') + ', ' + H.tex('\\alpha = ' + A + '^\\circ') + ', so ' + H.tex(B === 90 ? '\\beta = 90^\\circ' : B > A ? '\\alpha < \\beta < 90^\\circ' : B === A ? '\\beta = \\alpha' : '0^\\circ \\le \\beta < \\alpha'),
        '<b>The section is ' + kind + '.</b> ' + why];
      if (!on) L.push('<b>Eccentricity</b> (enrichment): ' + H.tex('e = \\dfrac{\\cos\\beta}{\\cos\\alpha} = \\dfrac{\\cos ' + B + '^\\circ}{\\cos ' + A + '^\\circ} = ' + tn(e, 3)) + (B === 90 ? ', so ' + H.tex('e = 0') + ' for the circle.' : B === A ? ', so ' + H.tex('e = 1') + ' for the parabola.' : e < 1 ? ': less than 1 for the ellipse.' : ': more than 1 for the hyperbola.'));
      else L.push('Switch to "Plane misses the vertex" with the same angles to see the conic this case is a limit of.');
      out('cone-out', L);
    }
  };

  /* ---- lab 2: circle: centre and radius ---- */
  SIM.circle = {
    html: function () {
      var gen = S.cmode !== 'std';
      return '<div class="oc-ctl">' + H.pills('cmode', [['gen', 'From $x^2 + y^2 + 2gx + 2fy + c = 0$'], ['std', 'From the centre and radius']]) + '</div>' +
        (gen ? H.slider('cg', '$g$', -4, 4, 0.5) + H.slider('cf', '$f$', -4, 4, 0.5) + H.slider('cc', '$c$', -12, 12, 1)
          : H.slider('chh', 'centre: $h$', -4, 4, 0.5) + H.slider('ckk', 'centre: $k$', -4, 4, 0.5) + H.slider('crr', 'radius $r$', 0.5, 5, 0.5)) +
        H.canvas('circle-cv', 300) + '<div class="oc-out" id="circle-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('circle-cv'); if (!C) return;
      var g = C.g, L = [], h, k, r2;
      if (S.cmode === 'std') {
        h = +S.chh; k = +S.ckk; var r = +S.crr; r2 = r * r; var cc = h * h + k * k - r2;
        L.push('<b>Standard form:</b> ' + H.tex('(x - h)^2 + (y - k)^2 = r^2'));
        L.push(H.tex(sq('x', h) + ' + ' + sq('y', k) + ' = ' + tn(r2)));
        L.push('<b>Expand:</b> ' + H.tex('x^2' + term(-2 * h, 'x') + term(h * h, '') + ' + y^2' + term(-2 * k, 'y') + term(k * k, '') + ' = ' + tn(r2)));
        L.push('<b>General form:</b> ' + H.tex('x^2 + y^2' + term(-2 * h, 'x') + term(-2 * k, 'y') + term(cc, '') + ' = 0') + ', with ' + H.tex('g = ' + tn(-h)) + ', ' + H.tex('f = ' + tn(-k)) + ', ' + H.tex('c = ' + tn(cc)) + '.');
        L.push('Check: ' + H.tex('\\sqrt{g^2 + f^2 - c} = \\sqrt{' + tn(h * h + k * k) + ' - ' + tb(cc) + '} = ' + tn(r)) + ', the radius again.');
      } else {
        var gg = +S.cg, ff = +S.cf, c = +S.cc; h = -gg; k = -ff; r2 = gg * gg + ff * ff - c;
        L.push('<b>Equation:</b> ' + H.tex('x^2 + y^2' + term(2 * gg, 'x') + term(2 * ff, 'y') + term(c, '') + ' = 0'));
        L.push('Compare with ' + H.tex('x^2 + y^2 + 2gx + 2fy + c = 0') + ': ' + H.tex('g = ' + tn(gg)) + ', ' + H.tex('f = ' + tn(ff)) + ', ' + H.tex('c = ' + tn(c)) + '.');
        L.push('<b>Complete the squares:</b> ' + H.tex(sq('x', h) + ' + ' + sq('y', k)) + ' ' + H.tex('= g^2 + f^2 - c = ' + tn(gg * gg) + ' + ' + tn(ff * ff) + ' - ' + tb(c) + ' = ' + tn(r2)));
        L.push('<b>Centre</b> ' + H.tex('(-g, -f) = (' + tn(h) + ', ' + tn(k) + ')') + ' (change the signs of g and f).');
        if (r2 > 1e-12) L.push('<b>Radius</b> ' + H.tex('r = \\sqrt{g^2 + f^2 - c} = ' + rt(r2)) + '.');
        else if (Math.abs(r2) <= 1e-12) L.push(H.tex('g^2 + f^2 - c = 0') + ': the radius is 0. The equation gives only the point ' + H.tex('(' + tn(h) + ', ' + tn(k) + ')') + ', a <b>point circle</b>.');
        else L.push(H.tex('g^2 + f^2 - c = ' + tn(r2) + ' < 0') + ': a sum of two squares cannot be negative, so <b>no real point</b> satisfies the equation. It is not a real circle. Lower ' + H.tex('c') + '.');
      }
      var r0 = r2 > 0 ? Math.sqrt(r2) : 0, ax = sqAx(C, Math.max(4, Math.max(Math.abs(h), Math.abs(k)) + r0 + 0.8));
      if (r2 > 1e-12) { g.fillStyle = 'rgba(14,58,138,.08)'; g.beginPath(); g.arc(ax.X(h), ax.Y(k), ax.X(r0) - ax.X(0), 0, 2 * Math.PI); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 2.4; g.stroke();
        H.line(g, ax.X(h), ax.Y(k), ax.X(h + r0), ax.Y(k), OR, 2, [5, 4]); H.labIn(g, 'r = ' + H.fx(r0, 2), ax.X(h + r0 / 2), ax.Y(k) - 7, OR, 'center', 'bold 11px sans-serif', C.w); }
      pt(C, ax, h, k, 'centre (' + H.fx(h, 2) + ', ' + H.fx(k, 2) + ')', r2 < -1e-12 ? RED : VIO, 7, 16);
      out('circle-out', L);
    }
  };

  /* ---- lab 3: parabola: focus and directrix ---- */
  var PO = {
    r: { eq: function (f) { return 'y^2 = ' + f + 'x'; }, map: function (u, v) { return [u, v]; }, F: function (a) { return '(' + tn(a) + ', 0)'; }, D: function (a) { return 'x = ' + tn(-a); }, ax: 'the x-axis, y = 0', lr: function (a) { return '(' + tn(a) + ', \\pm ' + tn(2 * a) + ')'; }, dl: function (a) { return [1, 0, a]; } },
    l: { eq: function (f) { return 'y^2 = -' + f + 'x'; }, map: function (u, v) { return [-u, v]; }, F: function (a) { return '(' + tn(-a) + ', 0)'; }, D: function (a) { return 'x = ' + tn(a); }, ax: 'the x-axis, y = 0', lr: function (a) { return '(' + tn(-a) + ', \\pm ' + tn(2 * a) + ')'; }, dl: function (a) { return [1, 0, -a]; } },
    u: { eq: function (f) { return 'x^2 = ' + f + 'y'; }, map: function (u, v) { return [v, u]; }, F: function (a) { return '(0, ' + tn(a) + ')'; }, D: function (a) { return 'y = ' + tn(-a); }, ax: 'the y-axis, x = 0', lr: function (a) { return '(\\pm ' + tn(2 * a) + ', ' + tn(a) + ')'; }, dl: function (a) { return [0, 1, a]; } },
    d: { eq: function (f) { return 'x^2 = -' + f + 'y'; }, map: function (u, v) { return [v, -u]; }, F: function (a) { return '(0, ' + tn(-a) + ')'; }, D: function (a) { return 'y = ' + tn(a); }, ax: 'the y-axis, x = 0', lr: function (a) { return '(\\pm ' + tn(2 * a) + ', ' + tn(-a) + ')'; }, dl: function (a) { return [0, 1, -a]; } }
  };
  SIM.parab = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('po', [['r', '$y^2 = 4ax$'], ['l', '$y^2 = -4ax$'], ['u', '$x^2 = 4ay$'], ['d', '$x^2 = -4ay$']]) + '</div>' +
        H.slider('pa', '$a$', 0.5, 3, 0.25) + H.slider('pt', 'move P along the curve (parameter $t$)', -2, 2, 0.1) +
        H.canvas('parab-cv', 320) + '<div class="oc-out" id="parab-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('parab-cv'); if (!C) return;
      var g = C.g, o = PO[S.po] || PO.r, a = Math.max(0.25, +S.pa), t = +S.pt, cen = o.map(1.5 * a, 0), ax = sqAx(C, 4.4 * a, cen[0], cen[1]);
      var P = o.map(a * t * t, 2 * a * t), F = o.map(a, 0), M = o.map(-a, 2 * a * t), L1 = o.map(a, 2 * a), L2 = o.map(a, -2 * a), dl = o.dl(a);
      drawL(C, ax, dl[0], dl[1], dl[2], VIO, 2, [6, 4]);
      drawL(C, ax, (S.po === 'r' || S.po === 'l') ? 0 : 1, (S.po === 'r' || S.po === 'l') ? 1 : 0, 0, GREY, 1, [3, 4]);
      H.line(g, ax.X(L1[0]), ax.Y(L1[1]), ax.X(L2[0]), ax.Y(L2[1]), GREEN, 2);
      pcurve(C, ax, function (s) { return o.map(a * s * s, 2 * a * s); }, -4, 4, NAVY, 2.6);
      H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(F[0]), ax.Y(F[1]), OR, 2); H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(M[0]), ax.Y(M[1]), OR, 2, [5, 4]);
      pt(C, ax, F[0], F[1], 'S (focus)', RED, 7, 16); pt(C, ax, P[0], P[1], 'P', OR); pt(C, ax, M[0], M[1], 'M', VIO);
      H.labIn(g, 'directrix', ax.l + 6, ax.t + 12, VIO, 'left', 'bold 11px sans-serif', C.w);
      var four = tn(4 * a), PS = Math.hypot(P[0] - F[0], P[1] - F[1]), PM = Math.hypot(P[0] - M[0], P[1] - M[1]);
      out('parab-out', [
        '<b>Equation:</b> ' + H.tex(o.eq(four)) + '. Compare with the standard form: ' + H.tex('4a = ' + four) + ', so ' + H.tex('a = ' + tn(a)) + '.',
        '<b>Focus</b> ' + H.tex('S' + o.F(a)) + ', <b>directrix</b> ' + H.tex(o.D(a)) + ', <b>axis</b> ' + o.ax + ', <b>vertex</b> ' + H.tex('(0, 0)') + '.',
        '<b>Latus rectum</b> (green): length ' + H.tex('4a = ' + four) + ', end points ' + H.tex(o.lr(a)) + '.',
        '<b>P on the curve:</b> ' + H.tex('P(' + tn(P[0], 3) + ', ' + tn(P[1], 3) + ')') + '. Check: it satisfies ' + H.tex(o.eq(four)) + '.',
        H.tex('PS = \\sqrt{(' + tn(P[0] - F[0], 3) + ')^2 + (' + tn(P[1] - F[1], 3) + ')^2} = ' + tn(PS, 3)) + ' and ' + H.tex('PM = ' + tn(PM, 3)) + ' (distance to the directrix).',
        'They are equal for every point P: a parabola is the set of points <b>equally far from the focus and the directrix</b>, so its eccentricity is ' + H.tex('e = \\dfrac{PS}{PM} = 1') + '. Shortcut (JEE): ' + H.tex('PS = a + ' + (S.po === 'r' || S.po === 'l' ? '|x|' : '|y|') + ' = ' + tn(a + a * t * t, 3)) + '.'
      ]);
    }
  };

  /* ---- lab 4: ellipse: foci and the sum of distances ---- */
  SIM.ellipse = {
    html: function () {
      return H.slider('ea', 'semi-axis along x (square root of the number under $x^2$)', 1, 5, 0.5) + H.slider('eb', 'semi-axis along y (square root of the number under $y^2$)', 1, 5, 0.5) +
        H.slider('et', 'move P round the ellipse (angle $t$ in degrees)', 0, 355, 5) + H.canvas('ell-cv', 300) + '<div class="oc-out" id="ell-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('ell-cv'); if (!C) return;
      var g = C.g, p = +S.ea, q = +S.eb, t = +S.et * Math.PI / 180, hor = p >= q, a = Math.max(p, q), b = Math.min(p, q), c = Math.sqrt(a * a - b * b), e = c / a, ax = sqAx(C, a + 0.8);
      var F1 = hor ? [c, 0] : [0, c], F2 = hor ? [-c, 0] : [0, -c], P = [p * Math.cos(t), q * Math.sin(t)];
      g.fillStyle = 'rgba(14,58,138,.07)'; g.beginPath(); g.ellipse(ax.X(0), ax.Y(0), ax.X(p) - ax.X(0), ax.Y(0) - ax.Y(q), 0, 0, 2 * Math.PI); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 2.6; g.stroke();
      if (hor) H.line(g, ax.X(-a), ax.Y(0), ax.X(a), ax.Y(0), GREY, 1.6); else H.line(g, ax.X(0), ax.Y(-a), ax.X(0), ax.Y(a), GREY, 1.6);
      if (c > 1e-9) { var l = b * b / a; if (hor) H.line(g, ax.X(c), ax.Y(-l), ax.X(c), ax.Y(l), GREEN, 2); else H.line(g, ax.X(-l), ax.Y(c), ax.X(l), ax.Y(c), GREEN, 2); }
      H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(F1[0]), ax.Y(F1[1]), OR, 2); H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(F2[0]), ax.Y(F2[1]), VIO, 2);
      pt(C, ax, F1[0], F1[1], c > 1e-9 ? 'F₁' : 'F₁ = F₂ = centre', RED, 7, 16); if (c > 1e-9) pt(C, ax, F2[0], F2[1], 'F₂', RED, 7, 16); pt(C, ax, P[0], P[1], 'P', OR);
      var d1 = Math.hypot(P[0] - F1[0], P[1] - F1[1]), d2 = Math.hypot(P[0] - F2[0], P[1] - F2[1]), A2 = tn(p * p), B2 = tn(q * q);
      var L = ['<b>Equation:</b> ' + H.tex('\\dfrac{x^2}{' + A2 + '} + \\dfrac{y^2}{' + B2 + '} = 1')];
      if (Math.abs(p - q) < 1e-9) {
        L.push('The two denominators are equal, so this is the <b>circle</b> ' + H.tex('x^2 + y^2 = ' + A2) + ': ' + H.tex('c = 0') + ', both foci sit at the centre and ' + H.tex('e = 0') + '.');
      } else {
        L.push('The larger denominator, ' + H.tex(tn(a * a)) + ', is under ' + H.tex(hor ? 'x^2' : 'y^2') + ', so the <b>major axis is along the ' + (hor ? 'x' : 'y') + '-axis</b>: ' + H.tex('a = ' + tn(a)) + ', ' + H.tex('b = ' + tn(b)) + '.');
        L.push(H.tex('c^2 = a^2 - b^2 = ' + tn(a * a) + ' - ' + tn(b * b) + ' = ' + tn(c * c)) + ', ' + H.tex('c = ' + rt(c * c)));
        L.push('<b>Foci</b> ' + H.tex(hor ? '(\\pm ' + tn(c, 3) + ', 0)' : '(0, \\pm ' + tn(c, 3) + ')') + ', <b>vertices</b> ' + H.tex(hor ? '(\\pm ' + tn(a) + ', 0)' : '(0, \\pm ' + tn(a) + ')') + '. <b>Major axis</b> ' + H.tex('2a = ' + tn(2 * a)) + ', <b>minor axis</b> ' + H.tex('2b = ' + tn(2 * b)) + '.');
        L.push('<b>Eccentricity</b> ' + H.tex('e = \\dfrac{c}{a} = ' + tn(e, 3)) + ' (between 0 and 1). <b>Latus rectum</b> (green) ' + H.tex('\\dfrac{2b^2}{a} = \\dfrac{' + tn(2 * b * b) + '}{' + tn(a) + '} = ' + tn(2 * b * b / a, 3)) + '.');
      }
      L.push('<b>Sum of focal distances:</b> ' + H.tex('PF_1 + PF_2 = ' + tn(d1, 3) + ' + ' + tn(d2, 3) + ' = ' + tn(d1 + d2, 3)) + ', which is ' + H.tex('2a = ' + tn(2 * a)) + ' wherever P is.');
      if (c > 1e-9) L.push('JEE: the directrices are ' + H.tex((hor ? 'x' : 'y') + ' = \\pm\\dfrac{a}{e} = \\pm ' + tn(a / e, 3)) + '.');
      out('ell-out', L);
    }
  };

  /* ---- lab 5: hyperbola: foci and the difference of distances ---- */
  function ch(x) { return (Math.exp(x) + Math.exp(-x)) / 2; }
  function shh(x) { return (Math.exp(x) - Math.exp(-x)) / 2; }
  SIM.hyper = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('hor', [['x', '$\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$'], ['y', '$\\dfrac{y^2}{a^2} - \\dfrac{x^2}{b^2} = 1$']]) + ' ' + H.pills('hbr', [[1, 'Branch 1'], [-1, 'Branch 2']]) + '</div>' +
        H.slider('ha', '$a$ (under the positive term)', 0.5, 4, 0.5) + H.slider('hb', '$b$ (under the negative term)', 0.5, 4, 0.5) + H.slider('ht', 'move P along the branch', -1.5, 1.5, 0.1) +
        H.canvas('hyp-cv', 300) + '<div class="oc-out" id="hyp-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('hyp-cv'); if (!C) return;
      var g = C.g, a = +S.ha, b = +S.hb, t = +S.ht, s = +S.hbr === -1 ? -1 : 1, X = S.hor !== 'y', c = Math.sqrt(a * a + b * b), e = c / a;
      var W = function (u, v) { return X ? [u, v] : [v, u]; }, ax = sqAx(C, 1.15 * Math.max(c, a * ch(1.5), b * shh(1.5)) + 0.4);
      var m = X ? b / a : a / b;
      drawL(C, ax, m, -1, 0, GREY, 1.2, [5, 4]); drawL(C, ax, m, 1, 0, GREY, 1.2, [5, 4]);
      [1, -1].forEach(function (br) { pcurve(C, ax, function (k) { return W(br * a * ch(k), b * shh(k)); }, -3, 3, NAVY, 2.6); });
      var F1 = W(c, 0), F2 = W(-c, 0), P = W(s * a * ch(t), b * shh(t)), V1 = W(a, 0), V2 = W(-a, 0);
      H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(F1[0]), ax.Y(F1[1]), OR, 2); H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(F2[0]), ax.Y(F2[1]), VIO, 2);
      pt(C, ax, F1[0], F1[1], 'F₁', RED, 7, 16); pt(C, ax, F2[0], F2[1], 'F₂', RED, 7, 16); pt(C, ax, V1[0], V1[1], '', NAVY); pt(C, ax, V2[0], V2[1], '', NAVY); pt(C, ax, P[0], P[1], 'P', OR);
      var d1 = Math.hypot(P[0] - F1[0], P[1] - F1[1]), d2 = Math.hypot(P[0] - F2[0], P[1] - F2[1]), A2 = tn(a * a), B2 = tn(b * b);
      var L = ['<b>Equation:</b> ' + H.tex(X ? '\\dfrac{x^2}{' + A2 + '} - \\dfrac{y^2}{' + B2 + '} = 1' : '\\dfrac{y^2}{' + A2 + '} - \\dfrac{x^2}{' + B2 + '} = 1') + '. The positive term has ' + H.tex(X ? 'x^2' : 'y^2') + ', so the <b>transverse axis is along the ' + (X ? 'x' : 'y') + '-axis</b>.',
        H.tex('c^2 = a^2 + b^2 = ' + A2 + ' + ' + B2 + ' = ' + tn(c * c)) + ', ' + H.tex('c = ' + rt(c * c)) + ' (a plus sign here, unlike the ellipse).',
        '<b>Foci</b> ' + H.tex(X ? '(\\pm ' + tn(c, 3) + ', 0)' : '(0, \\pm ' + tn(c, 3) + ')') + ', <b>vertices</b> ' + H.tex(X ? '(\\pm ' + tn(a) + ', 0)' : '(0, \\pm ' + tn(a) + ')') + '. <b>Transverse axis</b> ' + H.tex('2a = ' + tn(2 * a)) + ', <b>conjugate axis</b> ' + H.tex('2b = ' + tn(2 * b)) + '.',
        '<b>Eccentricity</b> ' + H.tex('e = \\dfrac{c}{a} = ' + tn(e, 3)) + ' (always more than 1). <b>Latus rectum</b> ' + H.tex('\\dfrac{2b^2}{a} = ' + tn(2 * b * b / a, 3)) + '.',
        '<b>Difference of focal distances:</b> ' + H.tex('|PF_1 - PF_2| = |' + tn(d1, 3) + ' - ' + tn(d2, 3) + '| = ' + tn(Math.abs(d1 - d2), 3)) + ', which is ' + H.tex('2a = ' + tn(2 * a)) + ' on both branches.'];
      if (b > a) L.push('Here ' + H.tex('b > a') + '. That is allowed for a hyperbola: ' + H.tex('a') + ' is the number under the <b>positive</b> term, not the larger one.');
      else if (a === b) L.push(H.tex('a = b') + ': an <b>equilateral (rectangular) hyperbola</b> with ' + H.tex('e = \\sqrt{2}') + '.');
      L.push('JEE: the dashed lines are the asymptotes ' + H.tex('y = \\pm ' + tn(m, 3) + 'x') + '; the branches get closer and closer to them.');
      out('hyp-out', L);
    }
  };

  /* ---- lab 6: one definition for all conics: PS = e · PM ---- */
  SIM.ecc = {
    html: function () {
      return H.slider('xe', 'eccentricity $e$', 0.2, 2, 0.05) + H.slider('xd', 'distance from the focus to the directrix, $d$', 1, 3, 0.5) + H.slider('xth', 'direction of P from the focus (degrees)', -175, 180, 5) +
        '<div class="oc-ctl">' + H.btn('e1', 'Set $e = 1$') + ' ' + H.btn('eh', 'Set $e = 0.5$') + ' ' + H.btn('e2', 'Set $e = 1.5$') + '</div>' +
        H.canvas('ecc-cv', 320) + '<div class="oc-out" id="ecc-out"></div>';
    },
    act: function (n) { if (n === 'e1') S.xe = 1; if (n === 'eh') S.xe = 0.5; if (n === 'e2') S.xe = 1.5; },
    update: function () {
      var C = H.ctx2d('ecc-cv'); if (!C) return;
      var g = C.g, e = +S.xe, d = +S.xd, th = +S.xth * Math.PI / 180, ax = sqAx(C, 4 + d, 1, 0), par = Math.abs(e - 1) < 1e-9;
      drawL(C, ax, 1, 0, d, VIO, 2, [6, 4]);
      pcurve(C, ax, function (u) { var q = 1 - e * Math.cos(u); if (Math.abs(q) < 1e-3) return null; var r = e * d / q; return [r * Math.cos(u), r * Math.sin(u)]; }, -Math.PI, Math.PI, NAVY, 2.6, 1440);
      pt(C, ax, 0, 0, 'S (focus)', RED, 7, 16);
      H.labIn(C.g, 'directrix x = ' + H.fx(-d, 2), ax.X(-d) + 5, ax.t + 12, VIO, 'left', 'bold 11px sans-serif', C.w);
      var kind = e < 1 - 1e-9 ? 'an ellipse' : par ? 'a parabola' : 'a hyperbola';
      var L = ['<b>Rule:</b> the conic is every point P with ' + H.tex('PS = e \\cdot PM') + ', where S is the focus and PM is the distance from P to the directrix.',
        H.tex('e = ' + tn(e)) + (e < 1 - 1e-9 ? ' < 1' : par ? '' : ' > 1') + ', so the curve is <b>' + kind + '</b>.' + (e < 1 - 1e-9 ? ' The smaller e is, the rounder it gets: as e approaches 0 the ellipse approaches a circle.' : par ? ' The curve opens out and never closes.' : ' The curve has two branches, one on each side of the directrix.')];
      var q = 1 - e * Math.cos(th);
      if (Math.abs(q) < 1e-6) L.push('In this direction the point would be infinitely far away (the curve runs parallel to this direction). Turn the direction slider a little.');
      else {
        var r = e * d / q, P = [r * Math.cos(th), r * Math.sin(th)], PS = Math.abs(r), PM = Math.abs(P[0] + d);
        if (Math.abs(r) > 200) L.push('P is very far away in this direction (about ' + H.tex(tn(Math.abs(r), 0)) + ' units). Turn the direction slider a little.');
        else {
          H.line(g, ax.X(0), ax.Y(0), ax.X(P[0]), ax.Y(P[1]), OR, 2); H.line(g, ax.X(P[0]), ax.Y(P[1]), ax.X(-d), ax.Y(P[1]), OR, 2, [5, 4]);
          pt(C, ax, P[0], P[1], 'P', OR); pt(C, ax, -d, P[1], 'M', VIO, -18, -7);
          L.push(H.tex('P(' + tn(P[0], 3) + ', ' + tn(P[1], 3) + ')') + ': ' + H.tex('PS = ' + tn(PS, 3)) + ', ' + H.tex('PM = ' + tn(PM, 3)) + ', and ' + H.tex('\\dfrac{PS}{PM} = ' + tn(PS / PM, 3) + ' = e') + '.' + (r < 0 ? ' This P is on the far branch, behind the focus.' : ''));
        }
      }
      if (e < 1 - 1e-9) { var A = e * d / (1 - e * e); L.push('Enrichment: this ellipse has semi-major axis ' + H.tex('a = \\dfrac{ed}{1 - e^2} = ' + tn(A, 3)) + ' and ' + H.tex('c = ae = ' + tn(A * e, 3)) + '.'); }
      out('ecc-out', L);
    }
  };

  M11start({
    id: 'ch10', n: 10, title: 'Conic Sections',
    start: {
      lead: 'Slice a double cone with a plane and you get a circle, an ellipse, a parabola or a hyperbola. This chapter gives each curve a standard equation and reads off its features: centre or vertex, foci, axes, eccentricity and latus rectum. The skill is to look at an equation and know at once which curve it is, which way it opens and where its foci are.',
      steps: [
        ['See the cone first.', 'Learn how the tilt of the plane decides the curve, and the degenerate cases (a point, a line, a pair of lines).'],
        ['Start with the circle.', 'Standard form $(x - h)^2 + (y - k)^2 = r^2$, and reading the centre and radius from $x^2 + y^2 + 2gx + 2fy + c = 0$.'],
        ['Parabola: four standard forms.', 'Know $y^2 = \\pm 4ax$ and $x^2 = \\pm 4ay$ with the focus, directrix, axis and latus rectum of each.'],
        ['Ellipse: the larger denominator.', 'In $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ the major axis goes with the larger denominator. Use $c^2 = a^2 - b^2$.'],
        ['Hyperbola: the positive term.', 'In $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ the transverse axis goes with the positive term. Use $c^2 = a^2 + b^2$.'],
        ['Tie them together with eccentricity.', '$e = \\dfrac{c}{a}$: 0 for a circle, less than 1 for an ellipse, 1 for a parabola, more than 1 for a hyperbola.'],
        ['Then, for JEE, tangents and parametric forms.', 'Conditions of tangency, focal chords and asymptotes, marked JEE.']
      ],
      note: 'The CBSE 2025-26 syllabus lists: sections of a cone (circle, ellipse, parabola, hyperbola, and a point, a straight line and a pair of intersecting lines as degenerate cases), the standard equations and simple properties of the parabola, ellipse and hyperbola, and the standard equation of a circle. All conics here have the centre or vertex at the origin. Directrices of the ellipse and hyperbola, asymptotes, tangents and parametric forms are not in the textbook and are marked JEE.',
      facts: [
        ['(x - h)^2 + (y - k)^2 = r^2', 'Circle with centre $(h, k)$ and radius $r$'],
        ['y^2 = 4ax', 'Parabola: focus $(a, 0)$, directrix $x = -a$, latus rectum $4a$'],
        ['\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1,\\ c^2 = a^2 - b^2', 'Ellipse ($a > b$): foci $(\\pm c, 0)$'],
        ['\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1,\\ c^2 = a^2 + b^2', 'Hyperbola: foci $(\\pm c, 0)$'],
        ['e = \\dfrac{c}{a}', 'Eccentricity: $e < 1$ ellipse, $e = 1$ parabola, $e > 1$ hyperbola'],
        ['\\dfrac{2b^2}{a}', 'Length of the latus rectum of the ellipse and the hyperbola']
      ],
      board: ['Direct questions on every curve', 'School papers ask for the focus, directrix, vertices, eccentricity and latus rectum from an equation, and for the equation from given features. Expect a circle through given points, and a longer question on an ellipse or a hyperbola. Each value carries a mark, so list them neatly.'],
      jee: 'JEE Main asks about each conic separately: chords and tangents of the parabola, eccentricity and focal properties of the ellipse and the hyperbola, and circles with lines. The standard results of this chapter are the starting point of every such question.'
    },
    T: [
      { id: 'cone', icon: '🍦', name: 'Sections of a cone',
        idea: 'Take a double cone: a fixed vertical axis and a line (the generator) through a fixed point on it, the vertex, at a constant angle $\\alpha$, turned all the way round. Cut it with a plane that makes an angle $\\beta$ with the axis. If the plane does not pass through the vertex, you get a circle ($\\beta = 90^\\circ$), an ellipse ($\\alpha < \\beta < 90^\\circ$), a parabola ($\\beta = \\alpha$) or a hyperbola ($\\beta < \\alpha$). If the plane passes through the vertex, you get the <b>degenerate</b> cases: a point, a single line or a pair of intersecting lines.',
        f: [
          ['\\beta = 90^\\circ', 'Circle (plane at right angles to the axis)'],
          ['\\alpha < \\beta < 90^\\circ', 'Ellipse'],
          ['\\beta = \\alpha', 'Parabola (plane parallel to a generator)'],
          ['0^\\circ \\le \\beta < \\alpha', 'Hyperbola (plane cuts both nappes)'],
          ['\\text{through the vertex: } \\beta > \\alpha', 'A point (degenerate ellipse or circle)'],
          ['\\text{through the vertex: } \\beta = \\alpha', 'A straight line (degenerate parabola)'],
          ['\\text{through the vertex: } \\beta < \\alpha', 'A pair of intersecting lines (degenerate hyperbola)'],
          ['e = \\dfrac{\\cos\\beta}{\\cos\\alpha}', 'Enrichment: the eccentricity of the section, which explains the pattern $e = 0$, $e < 1$, $e = 1$, $e > 1$']
        ],
        ex: [
          { tag: '1 mark', q: 'A double cone has semi-vertical angle $30^\\circ$. A plane not through the vertex makes an angle of $45^\\circ$ with the axis. Name the section.',
            steps: ['$\\alpha = 30^\\circ$, $\\beta = 45^\\circ$.', '$\\alpha < \\beta < 90^\\circ$.'],
            ans: 'An ellipse.' },
          { tag: '1 mark', q: 'A plane through the vertex of a double cone makes an angle smaller than the semi-vertical angle with the axis. What is the section?',
            steps: ['Through the vertex with $\\beta < \\alpha$: the plane cuts both nappes along two generators.'],
            ans: 'A pair of intersecting straight lines (a degenerate hyperbola).' },
          { tag: 'Concept', q: 'A torch held straight down lights a round patch on the floor. What happens to the patch as the torch is tilted more and more?',
            steps: ['The beam is a cone and the floor is the cutting plane. Straight down, the floor is at right angles to the axis: a circle.', 'Tilted a little: an ellipse that gets longer.', 'When the edge of the beam becomes parallel to the floor: a parabola. Tilted further: one branch of a hyperbola.'],
            ans: 'Circle, then ellipse, then parabola, then hyperbola.' }
        ],
        rules: [
          ['Compare $\\beta$ with $\\alpha$.', 'Bigger $\\beta$ (flatter plane) gives a closed curve; equal gives a parabola; smaller gives a hyperbola. Only for planes that miss the vertex.'],
          ['A circle is a special ellipse.', 'Its plane is exactly at right angles to the axis, and its eccentricity is 0.'],
          ['Through the vertex, the curve collapses.', 'Point, line or pair of lines: these are the degenerate conics.']
        ],
        hooks: [
          ['Flat, tilted, parallel, steep.', 'Circle, ellipse, parabola, hyperbola as the plane turns from flat to steep.'],
          ['Parabola is parallel.', 'The plane is parallel to the side of the cone: both start with "para".']
        ],
        mist: ['Measuring $\\beta$ from the base instead of from the axis.', 'Forgetting the degenerate cases in a one-mark question.', 'Thinking a hyperbola is two parabolas. Its branches have a different shape and two foci.'],
        board: 'A one-mark question naming the section for given angles, or naming the degenerate conics.',
        jee: 'Rarely asked directly. The eccentricity pattern it explains is used everywhere.',
        sim: 'cone', sim2: 'ecc' },
      { id: 'circle', icon: '⭕', name: 'Circle',
        idea: 'A circle is the set of points at a fixed distance $r$ (the radius) from a fixed point $(h, k)$ (the centre). The distance formula gives $(x - h)^2 + (y - k)^2 = r^2$. Expanding gives $x^2 + y^2 + 2gx + 2fy + c = 0$: equal coefficients of $x^2$ and $y^2$ and no $xy$ term. To find the centre and radius, complete the squares.',
        f: [
          ['(x - h)^2 + (y - k)^2 = r^2', 'Circle with centre $(h, k)$ and radius $r$'],
          ['x^2 + y^2 = r^2', 'Centre at the origin'],
          ['x^2 + y^2 + 2gx + 2fy + c = 0', 'Expanded form of a circle'],
          ['\\text{centre } (-g, -f),\\ r = \\sqrt{g^2 + f^2 - c}', 'Reading the expanded form'],
          ['g^2 + f^2 - c > 0', 'A real circle; $= 0$ gives a point circle, $< 0$ no real points'],
          ['(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0', 'JEE: circle on the segment from $(x_1, y_1)$ to $(x_2, y_2)$ as diameter']
        ],
        ex: [
          { tag: '1 mark', q: 'Find the equation of the circle with centre $(-3, 2)$ and radius $4$.',
            steps: ['$(x - (-3))^2 + (y - 2)^2 = 4^2$', '$(x + 3)^2 + (y - 2)^2 = 16$'],
            ans: '$(x + 3)^2 + (y - 2)^2 = 16$, that is $x^2 + y^2 + 6x - 4y - 3 = 0$.' },
          { tag: '2 marks', q: 'Find the centre and radius of $x^2 + y^2 + 8x + 10y - 8 = 0$.',
            steps: ['Group: $(x^2 + 8x) + (y^2 + 10y) = 8$.', 'Complete the squares: $(x + 4)^2 - 16 + (y + 5)^2 - 25 = 8$.', '$(x + 4)^2 + (y + 5)^2 = 49$'],
            ans: 'Centre $(-4, -5)$, radius $7$.' },
          { tag: '4 marks', q: 'Find the circle through $(4, 1)$ and $(6, 5)$ whose centre lies on the line $4x + y = 16$.',
            steps: ['Let the centre be $(h, k)$. It is equally far from both points:', '$(h - 4)^2 + (k - 1)^2 = (h - 6)^2 + (k - 5)^2$', 'Expand and simplify: $4h + 8k = 44$, so $h + 2k = 11$.', 'Also $4h + k = 16$. Solving: $h = 3$, $k = 4$.', '$r^2 = (3 - 4)^2 + (4 - 1)^2 = 10$'],
            ans: '$(x - 3)^2 + (y - 4)^2 = 10$.' }
        ],
        rules: [
          ['Centre: change the signs of half the coefficients.', 'Only when the coefficients of $x^2$ and $y^2$ are both 1. For $2x^2 + 2y^2 + \\dots$ divide by 2 first.'],
          ['The radius is $\\sqrt{g^2 + f^2 - c}$.', 'If $g^2 + f^2 - c < 0$ there is no real circle; say so rather than writing a square root of a negative number.'],
          ['Unknown centre: use equal distances.', 'Points on a circle are all equally far from the centre. That gives the equations for $h$ and $k$.']
        ],
        hooks: [
          ['Half, then flip.', 'Take half the coefficient of $x$ and of $y$, then change both signs: that is the centre.'],
          ['Circle equation is the distance formula squared.', '$(x - h)^2 + (y - k)^2 = r^2$ just says the distance to the centre is $r$.']
        ],
        mist: ['Taking the centre of $x^2 + y^2 - 4x + 6y = 0$ as $(-4, 6)$. It is $(2, -3)$.', 'Writing $r = g^2 + f^2 - c$ without the square root.', 'Forgetting to divide by the common coefficient of $x^2$ and $y^2$.'],
        board: 'Equation from centre and radius, centre and radius from an equation, and a circle through given points with an extra condition.',
        jee: 'Circles meet lines and other circles in JEE: tangents, chords and the position of a point. Completing the square fast is the core skill.',
        sim: 'circle' },
      { id: 'parabola', icon: '🎯', name: 'Parabola',
        idea: 'A parabola is the set of points equally far from a fixed point (the focus) and a fixed line (the directrix). With the vertex at the origin there are four standard forms. The squared variable tells you the axis is the other one; the sign tells you which way it opens. The latus rectum is the chord through the focus perpendicular to the axis, of length $4a$.',
        f: [
          ['y^2 = 4ax', 'Opens right: focus $(a, 0)$, directrix $x = -a$, axis the x-axis'],
          ['y^2 = -4ax', 'Opens left: focus $(-a, 0)$, directrix $x = a$'],
          ['x^2 = 4ay', 'Opens up: focus $(0, a)$, directrix $y = -a$, axis the y-axis'],
          ['x^2 = -4ay', 'Opens down: focus $(0, -a)$, directrix $y = a$'],
          ['4a', 'Length of the latus rectum; its ends for $y^2 = 4ax$ are $(a, \\pm 2a)$'],
          ['PS = PM', 'Every point is as far from the focus as from the directrix: $e = 1$']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the focus, axis, directrix and length of the latus rectum of $y^2 = 8x$.',
            steps: ['Compare with $y^2 = 4ax$: $4a = 8$, so $a = 2$.', 'Focus $(2, 0)$; axis the x-axis; directrix $x = -2$.', 'Latus rectum $4a = 8$.'],
            ans: 'Focus $(2, 0)$, axis $y = 0$, directrix $x = -2$, latus rectum $8$.' },
          { tag: '2 marks', q: 'Find the focus, directrix and latus rectum of $x^2 = -16y$.',
            steps: ['Compare with $x^2 = -4ay$: $4a = 16$, $a = 4$. The parabola opens downward.', 'Focus $(0, -4)$, directrix $y = 4$, latus rectum $16$.'],
            ans: 'Focus $(0, -4)$, directrix $y = 4$, latus rectum $16$, axis the y-axis.' },
          { tag: '2 marks', q: 'Find the parabola with vertex $(0, 0)$, axis along the x-axis, passing through $(2, 3)$.',
            steps: ['The point has $x > 0$, so the form is $y^2 = 4ax$.', 'Put $(2, 3)$: $9 = 8a$, so $a = \\dfrac{9}{8}$.', '$y^2 = 4 \\cdot \\dfrac{9}{8}x = \\dfrac{9}{2}x$'],
            ans: '$2y^2 = 9x$.' },
          { tag: '2 marks', q: 'Find the equation of the parabola with focus $(6, 0)$ and directrix $x = -6$.',
            steps: ['The focus is on the positive x-axis, so the form is $y^2 = 4ax$ with $a = 6$.'],
            ans: '$y^2 = 24x$.' }
        ],
        rules: [
          ['The squared letter is NOT the axis.', '$y^2 = 4ax$ has its axis along the x-axis, the letter that is not squared.'],
          ['The sign gives the direction of opening.', 'Positive: towards the positive end of the axis. The focus is inside the curve, the directrix outside.'],
          ['Read $a$ from $4a$.', '$y^2 = 12x$ has $a = 3$, not $12$.']
        ],
        hooks: [
          ['Focus inside, directrix outside, vertex halfway.', 'The vertex is the mid-point of the focus and the foot of the directrix.'],
          ['Latus rectum is four a.', 'Twice the distance $2a$ on each side of the focus.']
        ],
        mist: ['Giving the focus of $x^2 = 12y$ as $(3, 0)$. It is $(0, 3)$.', 'Directrix with the wrong sign: for $y^2 = 4ax$ it is $x = -a$.', 'Writing the latus rectum as $a$ or $2a$.'],
        board: 'Focus, axis, directrix and latus rectum from an equation; the equation from the focus and directrix, or from the vertex, axis and a point.',
        jee: 'Focal chords, tangents $y = mx + \\dfrac{a}{m}$, the parametric point $(at^2, 2at)$ and the focal distance $a + x$.',
        sim: 'parab' },
      { id: 'ellipse', icon: '🥚', name: 'Ellipse',
        idea: 'An ellipse is the set of points whose distances from two fixed points (the foci) add up to a constant, $2a$. In $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ with $a > b$, the major axis of length $2a$ lies along the x-axis and the foci are $(\\pm c, 0)$ with $c^2 = a^2 - b^2$. If the larger number is under $y^2$, everything turns to the y-axis. The eccentricity $e = \\dfrac{c}{a}$ lies between 0 and 1.',
        f: [
          ['\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1,\\ a > b', 'Major axis along the x-axis'],
          ['\\dfrac{x^2}{b^2} + \\dfrac{y^2}{a^2} = 1,\\ a > b', 'Major axis along the y-axis: foci $(0, \\pm c)$, vertices $(0, \\pm a)$'],
          ['c^2 = a^2 - b^2', 'Distance $c$ of each focus from the centre'],
          ['(\\pm c, 0),\\ (\\pm a, 0)', 'Foci and vertices (major axis along x)'],
          ['2a,\\ 2b', 'Lengths of the major and minor axes'],
          ['e = \\dfrac{c}{a} < 1', 'Eccentricity; also $b^2 = a^2(1 - e^2)$'],
          ['\\dfrac{2b^2}{a}', 'Length of the latus rectum'],
          ['PF_1 + PF_2 = 2a', 'Sum of the focal distances of any point P'],
          ['x = \\pm\\dfrac{a}{e}', 'JEE: directrices (major axis along x)']
        ],
        ex: [
          { tag: '3 marks', q: 'Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of $\\dfrac{x^2}{36} + \\dfrac{y^2}{16} = 1$.',
            steps: ['$36 > 16$, so the major axis is along the x-axis: $a = 6$, $b = 4$.', '$c = \\sqrt{36 - 16} = \\sqrt{20} = 2\\sqrt{5}$', 'Foci $(\\pm 2\\sqrt{5}, 0)$, vertices $(\\pm 6, 0)$, major axis $12$, minor axis $8$.', '$e = \\dfrac{2\\sqrt{5}}{6} = \\dfrac{\\sqrt{5}}{3}$, latus rectum $\\dfrac{2 \\cdot 16}{6} = \\dfrac{16}{3}$.'],
            ans: 'Foci $(\\pm 2\\sqrt{5}, 0)$; vertices $(\\pm 6, 0)$; axes 12 and 8; $e = \\dfrac{\\sqrt{5}}{3}$; latus rectum $\\dfrac{16}{3}$.' },
          { tag: '2 marks', q: 'Find the ellipse with vertices $(0, \\pm 13)$ and foci $(0, \\pm 5)$.',
            steps: ['The vertices are on the y-axis, so the form is $\\dfrac{x^2}{b^2} + \\dfrac{y^2}{a^2} = 1$ with $a = 13$, $c = 5$.', '$b^2 = a^2 - c^2 = 169 - 25 = 144$'],
            ans: '$\\dfrac{x^2}{144} + \\dfrac{y^2}{169} = 1$.' },
          { tag: '4 marks', q: 'Find the ellipse with major axis along the x-axis passing through $(4, 3)$ and $(6, 2)$.',
            steps: ['Let $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$. Write $p = \\dfrac{1}{a^2}$, $q = \\dfrac{1}{b^2}$.', 'From the points: $16p + 9q = 1$ and $36p + 4q = 1$.', 'Solving: $p = \\dfrac{1}{52}$, $q = \\dfrac{1}{13}$.'],
            ans: '$\\dfrac{x^2}{52} + \\dfrac{y^2}{13} = 1$.' }
        ],
        rules: [
          ['The larger denominator decides the major axis.', 'Whether it is under $x^2$ or $y^2$. Always call the larger semi-axis $a$.'],
          ['Ellipse: $c^2 = a^2 - b^2$.', 'A minus sign. With a plus you get the hyperbola rule and foci outside the curve.'],
          ['$0 < e < 1$.', 'A circle has $e = 0$; an answer with $e \\ge 1$ for an ellipse is wrong.']
        ],
        hooks: [
          ['Two pins and a loop of thread.', 'Pin the thread at the two foci and trace: the total length $PF_1 + PF_2$ stays $2a$.'],
          ['Ellipse subtracts, hyperbola adds.', '$c^2 = a^2 - b^2$ for the ellipse, $c^2 = a^2 + b^2$ for the hyperbola.']
        ],
        mist: ['Assuming the major axis is always along x.', 'Using $c^2 = a^2 + b^2$ for an ellipse.', 'Writing the latus rectum as $\\dfrac{2a^2}{b}$.'],
        board: 'All features from an equation, or the equation from two features (vertices and foci, foci and a point, axes lengths, eccentricity).',
        jee: 'Eccentricity questions, focal distance $a \\pm ex$, tangents $y = mx \\pm \\sqrt{a^2m^2 + b^2}$, and the area of the auxiliary rectangle and triangles.',
        sim: 'ellipse' },
      { id: 'hyperbola', icon: '〰️', name: 'Hyperbola',
        idea: 'A hyperbola is the set of points whose distances from two foci differ by a constant, $2a$. In $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ the transverse axis (length $2a$) is along the x-axis, the foci are $(\\pm c, 0)$ with $c^2 = a^2 + b^2$, and the curve has two branches. Here $a$ is under the positive term, and $b$ may be larger than $a$. The eccentricity is always more than 1.',
        f: [
          ['\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1', 'Transverse axis along the x-axis: foci $(\\pm c, 0)$, vertices $(\\pm a, 0)$'],
          ['\\dfrac{y^2}{a^2} - \\dfrac{x^2}{b^2} = 1', 'Transverse axis along the y-axis: foci $(0, \\pm c)$, vertices $(0, \\pm a)$'],
          ['c^2 = a^2 + b^2', 'Distance $c$ of each focus from the centre'],
          ['2a,\\ 2b', 'Lengths of the transverse and conjugate axes'],
          ['e = \\dfrac{c}{a} > 1', 'Eccentricity; also $b^2 = a^2(e^2 - 1)$'],
          ['\\dfrac{2b^2}{a}', 'Length of the latus rectum'],
          ['|PF_1 - PF_2| = 2a', 'Difference of the focal distances of any point P'],
          ['a = b,\\ e = \\sqrt{2}', 'Equilateral (rectangular) hyperbola'],
          ['y = \\pm\\dfrac{b}{a}x', 'JEE: asymptotes of $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$']
        ],
        ex: [
          { tag: '3 marks', q: 'Find the foci, vertices, eccentricity and latus rectum of $\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$.',
            steps: ['$a = 4$, $b = 3$, transverse axis along x.', '$c = \\sqrt{16 + 9} = 5$', 'Foci $(\\pm 5, 0)$, vertices $(\\pm 4, 0)$, $e = \\dfrac{5}{4}$.', 'Latus rectum $\\dfrac{2 \\cdot 9}{4} = \\dfrac{9}{2}$.'],
            ans: 'Foci $(\\pm 5, 0)$; vertices $(\\pm 4, 0)$; $e = \\dfrac{5}{4}$; latus rectum $\\dfrac{9}{2}$.' },
          { tag: '3 marks', q: 'Find the features of $\\dfrac{y^2}{9} - \\dfrac{x^2}{27} = 1$.',
            steps: ['The positive term has $y^2$: transverse axis along y, $a = 3$, $b^2 = 27$.', '$c^2 = 9 + 27 = 36$, $c = 6$.', 'Foci $(0, \\pm 6)$, vertices $(0, \\pm 3)$, $e = \\dfrac{6}{3} = 2$.', 'Latus rectum $\\dfrac{2 \\cdot 27}{3} = 18$.'],
            ans: 'Foci $(0, \\pm 6)$; vertices $(0, \\pm 3)$; $e = 2$; latus rectum $18$. Here $b > a$, which is allowed.' },
          { tag: '4 marks', q: 'Find the hyperbola with foci $(0, \\pm 12)$ and latus rectum of length $36$.',
            steps: ['Foci on the y-axis: $\\dfrac{y^2}{a^2} - \\dfrac{x^2}{b^2} = 1$ with $c = 12$.', '$\\dfrac{2b^2}{a} = 36$ gives $b^2 = 18a$.', '$a^2 + b^2 = 144$: $a^2 + 18a - 144 = 0$, so $(a + 24)(a - 6) = 0$.', '$a$ is positive, so $a = 6$ and $b^2 = 108$.'],
            ans: '$\\dfrac{y^2}{36} - \\dfrac{x^2}{108} = 1$.' }
        ],
        rules: [
          ['The positive term decides the transverse axis.', 'Not the larger denominator, as in the ellipse. $a^2$ is the number under the positive term.'],
          ['Hyperbola: $c^2 = a^2 + b^2$.', 'So $c > a$ and $e > 1$ always.'],
          ['The latus rectum is $\\dfrac{2b^2}{a}$, as for the ellipse.', 'With $b$ from the negative term, even when $b > a$.']
        ],
        hooks: [
          ['Ellipse: sum. Hyperbola: difference.', '$PF_1 + PF_2 = 2a$ against $|PF_1 - PF_2| = 2a$.'],
          ['Plus sign in the middle, plus sign in $c^2$.', 'Hyperbola: $c^2 = a^2 + b^2$, the opposite of the minus between its terms.']
        ],
        mist: ['Choosing $a$ as the larger denominator. In $\\dfrac{x^2}{4} - \\dfrac{y^2}{9} = 1$, $a = 2$.', 'Using $c^2 = a^2 - b^2$.', 'Placing the foci on the wrong axis when the $y^2$ term is positive.'],
        board: 'All features from an equation, or the equation from foci with vertices, eccentricity or the latus rectum.',
        jee: 'Eccentricity relations, asymptotes, the rectangular hyperbola $xy = c^2$, conjugate hyperbolas and tangents $y = mx \\pm \\sqrt{a^2m^2 - b^2}$.',
        sim: 'hyper' },
      { id: 'ecc', icon: '🧭', name: 'Eccentricity: one idea for all four',
        idea: 'Every conic is the path of a point P whose distance from a focus S is a fixed multiple $e$ of its distance PM from a directrix: $PS = e \\cdot PM$. The number $e$ is the eccentricity. $e = 1$ gives a parabola, $e < 1$ an ellipse and $e > 1$ a hyperbola; a circle is the limit $e = 0$. For the ellipse and hyperbola in standard form, $e = \\dfrac{c}{a}$, which links $a$, $b$, $c$ and $e$ so that any two fix the curve.',
        f: [
          ['PS = e \\cdot PM', 'Focus-directrix property of a conic (the directrices of the ellipse and hyperbola are JEE)'],
          ['e = 0,\\ e < 1,\\ e = 1,\\ e > 1', 'Circle, ellipse, parabola, hyperbola'],
          ['e = \\dfrac{c}{a}', 'Ellipse and hyperbola in standard form'],
          ['b^2 = a^2(1 - e^2)', 'Ellipse'],
          ['b^2 = a^2(e^2 - 1)', 'Hyperbola'],
          ['c = ae', 'Distance from the centre to a focus']
        ],
        ex: [
          { tag: '3 marks', q: 'Find the ellipse with foci $(\\pm 2, 0)$ and eccentricity $\\dfrac{1}{2}$.',
            steps: ['$c = 2$ and $e = \\dfrac{c}{a} = \\dfrac{1}{2}$, so $a = 4$.', '$b^2 = a^2 - c^2 = 16 - 4 = 12$'],
            ans: '$\\dfrac{x^2}{16} + \\dfrac{y^2}{12} = 1$.' },
          { tag: '3 marks', q: 'Find the hyperbola with foci $(\\pm 4, 0)$ and eccentricity $2$.',
            steps: ['$c = 4$ and $e = 2$, so $a = \\dfrac{c}{e} = 2$.', '$b^2 = c^2 - a^2 = 16 - 4 = 12$'],
            ans: '$\\dfrac{x^2}{4} - \\dfrac{y^2}{12} = 1$.' },
          { tag: '2 marks', q: 'Find the eccentricity of $9x^2 + 4y^2 = 36$.',
            steps: ['Divide by 36: $\\dfrac{x^2}{4} + \\dfrac{y^2}{9} = 1$. The larger denominator is under $y^2$: $a = 3$, $b = 2$.', '$c = \\sqrt{9 - 4} = \\sqrt{5}$'],
            ans: '$e = \\dfrac{\\sqrt{5}}{3}$.' }
        ],
        rules: [
          ['Bring the equation to "= 1" first.', '$9x^2 + 4y^2 = 36$ must be divided by 36 before you read $a$ and $b$.'],
          ['Any two of $a$, $b$, $c$, $e$ fix the curve.', 'Write the relation for the right conic: minus for the ellipse, plus for the hyperbola.'],
          ['Closer to 0 means rounder, closer to 1 means flatter.', 'For a hyperbola, larger $e$ means wider-open branches.']
        ],
        hooks: [
          ['e tells the family.', 'Zero circle, under one ellipse, one parabola, over one hyperbola.'],
          ['$c = ae$.', 'The focus is $e$ of the way from the centre to the vertex (for the ellipse).']
        ],
        mist: ['Reading $a^2 = 9$ from $9x^2$ before dividing.', 'Using $e = \\dfrac{a}{c}$.', 'Giving an eccentricity greater than 1 for an ellipse.'],
        board: 'Finding $e$ from an equation, and the equation from the foci and the eccentricity.',
        jee: 'Eccentricity is the most tested single quantity: from conditions on the latus rectum, the axes or focal distances, and for conjugate hyperbolas ($\\dfrac{1}{e_1^2} + \\dfrac{1}{e_2^2} = 1$).',
        sim: 'ecc', sim2: 'ellipse' },
      { id: 'jee', icon: '⚡', name: 'Tangents and parametric points (JEE)',
        idea: '<b>JEE: beyond the CBSE 2025-26 syllabus.</b> JEE Main goes further with each conic. A point on each curve can be written with one parameter, which makes chords and tangents quick. A line $y = mx + c$ touches a conic when substituting gives a quadratic with equal roots; for the standard conics this gives a ready condition on $c$. The tangent at a point $(x_1, y_1)$ comes from the equation by replacing $x^2$ with $xx_1$, $y^2$ with $yy_1$ and $2x$ with $x + x_1$.',
        f: [
          ['(at^2,\\ 2at)', 'Parametric point on $y^2 = 4ax$'],
          ['(a\\cos\\theta,\\ b\\sin\\theta)', 'Parametric point on $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$'],
          ['(a\\sec\\theta,\\ b\\tan\\theta)', 'Parametric point on $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$'],
          ['y = mx + \\dfrac{a}{m}', 'Tangent of slope $m$ to $y^2 = 4ax$'],
          ['c^2 = a^2m^2 + b^2', '$y = mx + c$ touches the ellipse'],
          ['c^2 = a^2m^2 - b^2', '$y = mx + c$ touches the hyperbola'],
          ['yy_1 = 2a(x + x_1)', 'Tangent to $y^2 = 4ax$ at $(x_1, y_1)$'],
          ['t_1 t_2 = -1', 'The ends of a focal chord of $y^2 = 4ax$']
        ],
        ex: [
          { tag: 'JEE', q: 'Find the tangent to $y^2 = 8x$ with slope $2$.',
            steps: ['$4a = 8$, so $a = 2$; the tangent is $y = 2x + \\dfrac{2}{2} = 2x + 1$.', 'Check: $(2x + 1)^2 = 8x$ gives $4x^2 - 4x + 1 = 0$,', 'that is $(2x - 1)^2 = 0$: equal roots, so the line touches.'],
            ans: '$y = 2x + 1$, touching at $\\left(\\dfrac{1}{2}, 2\\right)$.' },
          { tag: 'JEE', q: 'For what values of $c$ does $y = x + c$ touch $\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$?',
            steps: ['$c^2 = a^2m^2 + b^2 = 16(1) + 9 = 25$'],
            ans: '$c = \\pm 5$.' },
          { tag: 'JEE', q: 'Find the tangent to $y^2 = 4x$ at $(1, 2)$.',
            steps: ['$a = 1$. Tangent: $yy_1 = 2a(x + x_1)$, so $2y = 2(x + 1)$.'],
            ans: '$y = x + 1$ (slope 1, and $\\dfrac{a}{m} = 1$ agrees).' }
        ],
        rules: [
          ['Tangent means equal roots.', 'Substitute the line, set the discriminant to 0. The ready conditions are shortcuts for this.'],
          ['Ellipse plus, hyperbola minus, in the tangent condition.', 'And for the hyperbola $a^2m^2 > b^2$ is needed, or no tangent of that slope exists.'],
          ['Replace, do not differentiate, for the tangent at a point.', '$x^2 \\to xx_1$, $y^2 \\to yy_1$, $2x \\to x + x_1$, $2y \\to y + y_1$.']
        ],
        hooks: [
          ['a over m.', 'Parabola tangent: $y = mx + \\dfrac{a}{m}$.'],
          ['Focal chord: t one t two is minus one.', 'For $y^2 = 4ax$.']
        ],
        mist: ['Using the ellipse condition for a hyperbola.', 'Forgetting the $\\pm$ in $c = \\pm\\sqrt{a^2m^2 + b^2}$.', 'Using these in a school answer where the syllabus method is expected.'],
        board: 'Not in the CBSE 2025-26 syllabus for Class 11. Tangents return in Class 12 through derivatives.',
        jee: 'Regular JEE material: tangents and normals of the parabola, chords with given mid-point, and eccentricity from tangent conditions.',
        sim: 'parab', sim2: 'hyper' }
    ],
    SIMS: [
      { id: 'cone', icon: '🍦', title: 'Slice the double cone', desc: 'Tilt the cutting plane and compare its angle with the cone’s to see a circle, ellipse, parabola, hyperbola or a degenerate case.' },
      { id: 'circle', icon: '⭕', title: 'Circle: centre and radius', desc: 'Change $g$, $f$, $c$ and complete the squares, or start from the centre and radius and expand.' },
      { id: 'parab', icon: '🎯', title: 'Parabola: focus and directrix', desc: 'Pick a standard form, change $a$ and move P to check that PS always equals PM.' },
      { id: 'ellipse', icon: '🥚', title: 'Ellipse: foci and the sum $2a$', desc: 'Change the semi-axes and watch the major axis switch, the foci move and $PF_1 + PF_2$ stay $2a$.' },
      { id: 'hyper', icon: '〰️', title: 'Hyperbola: foci and the difference $2a$', desc: 'Change $a$ and $b$ (even $b > a$) and check $c^2 = a^2 + b^2$ and $|PF_1 - PF_2| = 2a$.' },
      { id: 'ecc', icon: '🧭', title: 'One rule, four curves: $PS = e \\cdot PM$', desc: 'Slide the eccentricity through 1 and watch an ellipse open into a parabola and then a hyperbola.' }
    ],
    S: { kv: 'off', kal: 30, kbe: 60, cmode: 'gen', cg: 2, cf: -1, cc: -4, chh: 1, ckk: -2, crr: 3, po: 'r', pa: 1, pt: 1, ea: 4, eb: 2.5, et: 60, hor: 'x', hbr: 1, ha: 3, hb: 2, ht: 0.6, xe: 0.6, xd: 2, xth: 60 },
    SIM: SIM,
    sheet: [
      { title: 'The three conics side by side', head: ['', 'Parabola $y^2 = 4ax$', 'Ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$', 'Hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$'],
        rows: [
          ['Defined by', 'PS = PM', '$PF_1 + PF_2 = 2a$', '$|PF_1 - PF_2| = 2a$'],
          ['Focus or foci', '$(a, 0)$', '$(\\pm c, 0)$, $c^2 = a^2 - b^2$', '$(\\pm c, 0)$, $c^2 = a^2 + b^2$'],
          ['Vertex or vertices', '$(0, 0)$', '$(\\pm a, 0)$', '$(\\pm a, 0)$'],
          ['Axes', 'axis $y = 0$', 'major $2a$, minor $2b$', 'transverse $2a$, conjugate $2b$'],
          ['Eccentricity', '$e = 1$', '$e = \\dfrac{c}{a} < 1$', '$e = \\dfrac{c}{a} > 1$'],
          ['Latus rectum', '$4a$', '$\\dfrac{2b^2}{a}$', '$\\dfrac{2b^2}{a}$'],
          ['Directrix', '$x = -a$', 'JEE: $x = \\pm\\dfrac{a}{e}$', 'JEE: $x = \\pm\\dfrac{a}{e}$']
        ],
        note: 'For an ellipse with the larger denominator under $y^2$, or a hyperbola with $y^2$ positive, swap $x$ and $y$ in every entry.' },
      { title: 'Reading an equation', head: ['You see', 'It is', 'First step'],
        rows: [
          ['$x^2$ and $y^2$ with equal coefficients, no $xy$', 'A circle (or a point, or no real curve)', 'Divide by the coefficient, complete the squares'],
          ['Only one variable squared', 'A parabola', 'The squared letter is not the axis; read $a$ from $4a$'],
          ['$x^2$ and $y^2$ with the same sign, different coefficients', 'An ellipse', 'Make the right side 1; the larger denominator is $a^2$'],
          ['$x^2$ and $y^2$ with opposite signs', 'A hyperbola', 'Make the right side 1; the positive term holds $a^2$']
        ] }
    ],
    exam: {
      lead: 'Conic Sections rewards a fixed routine: identify the curve, bring the equation to standard form, read $a$ and $b$, find $c$, then list the features. Most lost marks come from the wrong axis or the wrong sign in $c^2$.',
      memory: [
        'The circle: $(x - h)^2 + (y - k)^2 = r^2$; centre $(-g, -f)$ and $r = \\sqrt{g^2 + f^2 - c}$.',
        'The four parabolas with their foci and directrices; latus rectum $4a$.',
        'Ellipse: $c^2 = a^2 - b^2$, $e = \\dfrac{c}{a} < 1$, latus rectum $\\dfrac{2b^2}{a}$, sum of focal distances $2a$.',
        'Hyperbola: $c^2 = a^2 + b^2$, $e = \\dfrac{c}{a} > 1$, latus rectum $\\dfrac{2b^2}{a}$, difference of focal distances $2a$.',
        'The cone: circle, ellipse, parabola, hyperbola by the angle of the plane, and the degenerate cases.',
        'Eccentricity: $e = 0$, $< 1$, $= 1$, $> 1$.'
      ],
      board: [
        'Start by writing the standard form you are comparing with, then state $a$, $b$ (or $a$ alone for a parabola).',
        'Show $c$ from $c^2 = a^2 \\mp b^2$ with the correct sign for the curve.',
        'List each feature on its own line: foci, vertices, axes, eccentricity, latus rectum. Each is a mark.',
        'Give coordinates with $\\pm$ and on the correct axis.',
        'For a circle through points, write the equal-distance equations clearly and check the final circle with one point.'
      ],
      jee: [
        'Identify the conic and its axis in the first ten seconds.',
        'Use $b^2 = a^2(1 - e^2)$ and $b^2 = a^2(e^2 - 1)$ to move between eccentricity and axes.',
        'Use parametric points $(at^2, 2at)$, $(a\\cos\\theta, b\\sin\\theta)$ for chords and loci.',
        'Know the tangent conditions: $c = \\dfrac{a}{m}$, $c^2 = a^2m^2 \\pm b^2$.',
        'For circles, complete the square at once and compare distances with the radius.'
      ],
      plan: [
        ['Day 1', 'Topics 1 and 2. Do the cone and circle labs. Ten circle questions: centre and radius both ways, and two circles through given points.'],
        ['Day 2', 'Topic 3 with the parabola lab. Write the four forms from memory with their foci and directrices; twelve questions both ways.'],
        ['Day 3', 'Topics 4 to 6 with the ellipse, hyperbola and eccentricity labs. Make a side-by-side table in your own hand, then the NCERT exercises.'],
        ['JEE days', 'Topic 7: tangents, parametric points, focal chords and asymptotes, then mixed JEE Main questions on each conic.']
      ]
    }
  });
})();
