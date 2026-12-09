/* Maths Studio (Class 12): Chapter 12, Linear Programming. Data and labs for maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var COLS = [NAVY, GREEN, VIO];

  /* ---- geometry shared by the labs. A constraint is {a, b, c, s}: a x + b y ≤ c when s = 1, ≥ c when s = -1 ---- */
  function tn(v) { v = +(+v).toFixed(2); if (v === 0) v = 0; return String(v); }
  function pt(p) { return '(' + tn(p[0]) + ',\\ ' + tn(p[1]) + ')'; }
  function lin(a, b) { /* TeX for a x + b y */
    var s = '', t = function (k, v, first) { if (!k) return ''; var m = Math.abs(k), sg = k < 0 ? '-' : (first ? '' : '+'); return (first ? sg : ' ' + sg + ' ') + (m === 1 ? '' : tn(m)) + v; };
    s = t(a, 'x', true); s += t(b, 'y', s === ''); return s === '' ? '0' : s;
  }
  function ctex(c) { return lin(c.a, c.b) + (c.s > 0 ? ' \\le ' : ' \\ge ') + tn(c.c); }
  function etex(c) { return lin(c.a, c.b) + ' = ' + tn(c.c); }
  function ok(c, x, y, tol) { return c.s * (c.a * x + c.b * y - c.c) <= (tol == null ? 1e-7 : tol); }
  function clip(poly, c) { /* keep the part of a convex polygon that satisfies the constraint */
    var out = [], i, n = poly.length; if (!n) return out;
    for (i = 0; i < n; i++) {
      var P = poly[i], Q = poly[(i + 1) % n], fp = c.s * (c.a * P[0] + c.b * P[1] - c.c), fq = c.s * (c.a * Q[0] + c.b * Q[1] - c.c);
      if (fp <= 0) out.push(P);
      if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) { var t = fp / (fp - fq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  function box(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  function area(poly) { var s = 0, i, n = poly.length; for (i = 0; i < n; i++) { var P = poly[i], Q = poly[(i + 1) % n]; s += P[0] * Q[1] - Q[0] * P[1]; } return Math.abs(s) / 2; }
  function region(cons, X, Y) { var p = box(0, 0, X, Y), i; for (i = 0; i < cons.length; i++) p = clip(p, cons[i]); return p; }
  var AXX = { a: 1, b: 0, c: 0, s: -1, ax: 'x = 0' }, AXY = { a: 0, b: 1, c: 0, s: -1, ax: 'y = 0' };
  /* corner points: intersect every pair of boundary lines (the axes included), keep the feasible ones. Parallel lines (det = 0) are skipped. */
  function corners(cons) {
    var L = cons.concat([AXX, AXY]), out = [], i, j, k;
    for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) {
      var p = L[i], q = L[j], det = p.a * q.b - q.a * p.b; if (Math.abs(det) < 1e-9) continue;
      var x = (p.c * q.b - q.c * p.b) / det, y = (p.a * q.c - q.a * p.c) / det, good = x >= -1e-7 && y >= -1e-7;
      for (k = 0; good && k < cons.length; k++) good = ok(cons[k], x, y);
      if (!good) continue;
      for (k = 0; k < out.length; k++) if (Math.abs(out[k][0] - x) < 1e-6 && Math.abs(out[k][1] - y) < 1e-6) break;
      if (k === out.length) out.push([Math.max(0, x), Math.max(0, y), p, q]);
    }
    if (out.length > 2) { var cx = 0, cy = 0; out.forEach(function (c) { cx += c[0] / out.length; cy += c[1] / out.length; }); out.sort(function (u, v) { return Math.atan2(u[1] - cy, u[0] - cx) - Math.atan2(v[1] - cy, v[0] - cx); }); }
    return out;
  }
  function unbounded(cons) { return region(cons, 1e4, 1e4).some(function (p) { return p[0] > 9e3 || p[1] > 9e3; }); }
  function eqn(c) { return c.ax || lin(c.a, c.b).replace(/\\/g, '') + ' = ' + tn(c.c); }
  /* drawing */
  function fillPoly(C, ax, poly, col) { var g = C.g, i; if (poly.length < 3) return; g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); g.fillStyle = col; g.beginPath(); for (i = 0; i < poly.length; i++) { if (i) g.lineTo(ax.X(poly[i][0]), ax.Y(poly[i][1])); else g.moveTo(ax.X(poly[i][0]), ax.Y(poly[i][1])); } g.closePath(); g.fill(); g.restore(); }
  function drawLine(C, ax, a, b, c, col, wd, dash) { /* the line a x + b y = c across the whole view */
    var g = C.g, o = ax.o; if (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9) return;
    g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
    if (Math.abs(b) > Math.abs(a)) H.line(g, ax.X(o.xmin), ax.Y((c - a * o.xmin) / b), ax.X(o.xmax), ax.Y((c - a * o.xmax) / b), col, wd || 2, dash);
    else H.line(g, ax.X((c - b * o.ymin) / a), ax.Y(o.ymin), ax.X((c - b * o.ymax) / a), ax.Y(o.ymax), col, wd || 2, dash);
    g.restore();
  }
  function ptLabel(C, ax, p, name, col) { H.dot(C.g, ax.X(p[0]), ax.Y(p[1]), col || OR, 4.5); H.labIn(C.g, name + ' (' + H.fx(p[0]) + ', ' + H.fx(p[1]) + ')', ax.X(p[0]) + 7, Math.max(ax.t + 12, ax.Y(p[1]) - 7), INK, 'left', 'bold 11px sans-serif', C.w); }
  function names(n) { return 'ABCDEFGH'.split('').slice(0, n); }
  function stub(id) { return { html: function () { return H.canvas(id + '-cv', 300) + '<div class="oc-out" id="' + id + '-out"></div>'; }, update: function () { var C = H.ctx2d(id + '-cv'); if (!C) return; H.axes(C, { xmin: 0, xmax: 10, ymin: 0, ymax: 10, xl: 'x', yl: 'y' }); H.$('#' + id + '-out').innerHTML = H.tex('Z = ax + by'); } }; }

  var SIM = { half: stub('half'), region: stub('region'), corner: stub('corner'), unb: stub('unb'), special: stub('special') };
  function note(col, s) { return '<p style="margin:8px 0 0;color:' + col + '"><b>' + H.rich(s) + '</b></p>'; }
  function row(s) { return '<p style="margin:6px 0 0">' + s + '</p>'; }

  /* Lab 1: one inequality a x + b y ≤ c or ≥ c, with the test point method */
  SIM.half = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('hs', [['le', '$ax + by \\le c$'], ['ge', '$ax + by \\ge c$']]) + '</div>' +
        H.slider('ha', '$a$', -4, 4, 1) + H.slider('hb', '$b$', -4, 4, 1) + H.slider('hc', '$c$', -12, 12, 1) +
        H.canvas('half-cv', 320) + '<div class="oc-out" id="half-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('half-cv'), out = H.$('#half-out'); if (!C || !out) return;
      var a = S.ha, b = S.hb, c = S.hc, s = S.hs === 'le' ? 1 : -1, con = { a: a, b: b, c: c, s: s }, sign = s > 0 ? '\\le' : '\\ge';
      var ax = H.axes(C, { xmin: -8, xmax: 8, ymin: -8, ymax: 8, xl: 'x', yl: 'y' }), g = C.g, html = '';
      if (a === 0 && b === 0) {
        var all = s * (0 - c) <= 0;
        if (all) fillPoly(C, ax, box(-8, -8, 8, 8), 'rgba(31,139,92,.18)');
        H.labIn(g, 'a = b = 0: there is no line', ax.l + 10, ax.t + 30, RED, 'left', 'bold 12px sans-serif', C.w);
        out.innerHTML = row(H.rich('With $a = 0$ and $b = 0$ the statement is $0 ' + sign + ' ' + tn(c) + '$, which has no $x$ or $y$ in it.')) +
          note(all ? GREEN : RED, all ? 'It is true for every point, so the whole plane is the solution.' : 'It is false for every point, so there is no solution.') + row(H.rich('Move $a$ or $b$ away from $0$ to get a boundary line.'));
        return;
      }
      fillPoly(C, ax, clip(box(-8, -8, 8, 8), con), 'rgba(255,107,10,.22)');
      drawLine(C, ax, a, b, c, NAVY, 2.4);
      /* test point: the origin, unless the line passes through it */
      var tp = c !== 0 ? [0, 0] : (a !== 0 ? [1, 0] : [0, 1]), val = a * tp[0] + b * tp[1], truth = s * (val - c) <= 0;
      H.dot(g, ax.X(tp[0]), ax.Y(tp[1]), truth ? GREEN : RED, 6);
      H.labIn(g, 'test point (' + tp[0] + ', ' + tp[1] + '): ' + (truth ? 'true' : 'false'), ax.X(tp[0]) + 9, ax.Y(tp[1]) - 9, truth ? GREEN : RED, 'left', 'bold 12px sans-serif', C.w);
      html += row('Boundary line: ' + H.tex(lin(a, b) + ' = ' + tn(c)) + ' (drawn solid, because points on the line are included).');
      if (a !== 0 && b !== 0 && c !== 0) {
        html += row(H.rich('Put $y = 0$: ') + H.tex('x = ' + H.frac(c, a)) + H.rich('. Put $x = 0$: ') + H.tex('y = ' + H.frac(c, b)) + '. Intercepts: ' + H.tex('\\left(' + H.frac(c, a) + ',\\ 0\\right),\\ \\left(0,\\ ' + H.frac(c, b) + '\\right)') + '.');
        if (Math.abs(c / a) <= 8) H.dot(g, ax.X(c / a), ax.Y(0), NAVY, 4);
        if (Math.abs(c / b) <= 8) H.dot(g, ax.X(0), ax.Y(c / b), NAVY, 4);
      } else if (a === 0) html += row('The line is ' + H.tex('y = ' + H.frac(c, b)) + H.rich(', parallel to the $x$-axis.'));
      else if (b === 0) html += row('The line is ' + H.tex('x = ' + H.frac(c, a)) + H.rich(', parallel to the $y$-axis.'));
      else html += row(H.rich('Here $c = 0$, so the line passes through the origin. A second point on it: ') + H.tex('(' + tn(b) + ',\\ ' + tn(-a) + ')') + H.rich('. The origin cannot be the test point, so use $(' + tp[0] + ', ' + tp[1] + ')$.'));
      html += row('Test ' + H.tex('(' + tp[0] + ',\\ ' + tp[1] + ')') + ': ' + H.tex(tn(a) + '(' + tp[0] + ') + ' + (b < 0 ? '(' + tn(b) + ')' : tn(b)) + '(' + tp[1] + ') = ' + tn(val) + ' ' + sign + ' ' + tn(c)) + ' is <b>' + (truth ? 'true' : 'false') + '</b>.');
      html += note(truth ? GREEN : RED, truth ? 'True: shade the side of the line that contains the test point.' : 'False: shade the side of the line that does not contain the test point.');
      out.innerHTML = html;
    }
  };
  /* shared scene for labs 2 to 5: axes, the shaded feasible region, the boundary lines and the labelled corner points */
  function ltex(c) { return c.ax || etex(c); }
  function scene(C, cons, V, cs, fill) {
    var ax = H.axes(C, { xmin: -V * 0.07, xmax: V, ymin: -V * 0.07, ymax: V, xl: 'x', yl: 'y' }), nm = names(cs.length);
    fillPoly(C, ax, region(cons, V, V), fill || 'rgba(255,107,10,.22)');
    cons.forEach(function (c, i) { drawLine(C, ax, c.a, c.b, c.c, COLS[i % 3], 2); });
    cs.forEach(function (p, i) { if (p[0] <= V && p[1] <= V) ptLabel(C, ax, p, nm[i]); });
    return ax;
  }
  function legend(cons) { return '<p style="margin:0 0 4px">' + cons.map(function (c, i) { return '<span style="display:inline-block;margin-right:14px;white-space:nowrap"><span style="display:inline-block;width:14px;height:4px;background:' + COLS[i % 3] + ';vertical-align:middle;margin-right:5px"></span>' + H.tex(ctex(c)) + '</span>'; }).join('') + '<span style="white-space:nowrap">' + H.tex('x \\ge 0,\\ y \\ge 0') + '</span></p>'; }
  function cornerList(cs) { var nm = names(cs.length); return cs.map(function (p, i) { return row('<b>' + nm[i] + '</b> ' + H.tex(pt(p)) + ': where ' + H.tex(ltex(p[2])) + ' meets ' + H.tex(ltex(p[3])) + '.'); }).join(''); }

  /* Lab 2: feasible region builder */
  var PRE = {
    a: { V: 12, cons: [[1, 2, 10, 1], [3, 1, 15, 1]] },
    b: { V: 12, cons: [[1, 1, 8, 1], [1, 0, 6, 1], [0, 1, 5, 1]] },
    c: { V: 12, cons: [[1, 1, 3, -1], [1, 3, 12, 1], [1, 0, 6, 1]] },
    d: { V: 14, cons: [[2, 1, 8, -1], [1, 2, 10, -1]] }
  };
  function preset(key, shift) { var P = PRE[key] || PRE.a; return { V: P.V, cons: P.cons.map(function (c, i) { return { a: c[0], b: c[1], c: c[2] + (i === 0 ? (shift || 0) : 0), s: c[3] }; }) }; }
  SIM.region = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('rp', [['a', 'Two ≤ constraints'], ['b', 'Three ≤ constraints'], ['c', 'Mixed ≤ and ≥'], ['d', 'Two ≥ constraints']]) + '</div>' +
        H.slider('rk', 'add to the right-hand side of the first constraint', -2, 3, 1) + H.canvas('region-cv', 330) + '<div class="oc-out" id="region-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('region-cv'), out = H.$('#region-out'); if (!C || !out) return;
      var P = preset(S.rp, S.rk), cs = corners(P.cons), unb = unbounded(P.cons), html = legend(P.cons);
      scene(C, P.cons, P.V, cs);
      P.cons.forEach(function (c) { var t = c.s * (0 - c.c) <= 0; html += row('Test ' + H.tex('(0,\\ 0)') + ' in ' + H.tex(ctex(c)) + ': ' + H.tex('0 ' + (c.s > 0 ? '\\le ' : '\\ge ') + tn(c.c)) + ' is ' + (t ? 'true, so shade the origin side.' : 'false, so shade the side away from the origin.')); });
      if (!cs.length) { out.innerHTML = html + note(RED, 'The half-planes have no common point. The feasible region is empty.'); return; }
      html += '<p style="margin:10px 0 0"><b>Corner points</b> (each is the meeting point of two boundary lines that also satisfies every other constraint):</p>' + cornerList(cs);
      html += note(unb ? VIO : GREEN, unb ? 'The feasible region is unbounded: it extends without end, so it cannot be enclosed in a circle.' : 'The feasible region is bounded: a closed polygon with ' + cs.length + ' corner points.');
      out.innerHTML = html;
    }
  };
  /* table of Z at each corner; returns {html, M, m, iM, im} (iM, im: lists of corner indexes that give M and m) */
  function ztable(cs, p, q) {
    var nm = names(cs.length), z = cs.map(function (c) { return p * c[0] + q * c[1]; }), M = Math.max.apply(null, z), m = Math.min.apply(null, z), iM = [], im = [];
    z.forEach(function (v, i) { if (Math.abs(v - M) < 1e-7) iM.push(i); if (Math.abs(v - m) < 1e-7) im.push(i); });
    var par = function (v) { return v < 0 ? '(' + tn(v) + ')' : tn(v); };
    var html = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Corner point</th><th>Value of Z</th><th></th></tr>' + cs.map(function (c, i) {
      var tag = M === m ? '' : iM.indexOf(i) > -1 ? '<b style="color:' + GREEN + '">largest</b>' : im.indexOf(i) > -1 ? '<b style="color:' + VIO + '">smallest</b>' : '';
      return '<tr><td><b>' + nm[i] + '</b> ' + H.tex(pt(c)) + '</td><td>' + H.tex(par(p) + '(' + tn(c[0]) + ') + ' + par(q) + '(' + tn(c[1]) + ') = ' + tn(z[i])) + '</td><td>' + tag + '</td></tr>'; }).join('') + '</table></div>';
    return { html: html, M: M, m: m, iM: iM, im: im, z: z };
  }
  function where(cs, idx) { var nm = names(cs.length); return idx.length > 1 ? 'every point of the segment joining ' + idx.slice(0, 2).map(function (i) { return nm[i] + ' $' + pt(cs[i]) + '$'; }).join(' and ') : nm[idx[0]] + ' $' + pt(cs[idx[0]]) + '$'; }

  /* Lab 3: corner point method on a bounded region, with the sliding line Z = k */
  var cornerAx = null;
  SIM.corner = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('cr', [['a', 'Region with 4 corners'], ['c', 'Region with 5 corners']]) + '</div>' +
        H.slider('cp', '$p$', -3, 8, 1) + H.slider('cq', '$q$', -3, 8, 1) + H.slider('ck', 'line $Z = k$: $k$', -20, 70, 1) +
        H.canvas('corner-cv', 330) + '<p class="oc-small" style="margin:6px 0 0">Drag on the graph to move the dashed line through any point.</p><div class="oc-out" id="corner-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('corner-cv'), out = H.$('#corner-out'); if (!C || !out) return;
      var P = preset(S.cr === 'c' ? 'c' : 'a', 0), cs = corners(P.cons), p = S.cp, q = S.cq, k = S.ck, ax = scene(C, P.cons, P.V, cs), html = legend(P.cons);
      cornerAx = ax;
      H.drag('corner-cv', function (mx, my) {
        var a = cornerAx, o = a.o, x = o.xmin + (mx - a.l) / (a.r - a.l) * (o.xmax - o.xmin), y = o.ymin + (a.b - my) / (a.b - a.t) * (o.ymax - o.ymin);
        var v = Math.max(-20, Math.min(70, Math.round(S.cp * x + S.cq * y))); S.ck = v;
        var inp = H.$('input[data-k="ck"]'), sh = H.$('[data-show="ck"]'); if (inp) inp.value = v; if (sh) sh.textContent = H.fx(v, 3);
        H.update();
      });
      if (p === 0 && q === 0) {
        out.innerHTML = html + row(H.rich('With $p = 0$ and $q = 0$ the objective is $Z = 0$ at every point. There is nothing to optimise and no line $Z = k$ to draw.')) + note(RED, 'Move $p$ or $q$ away from $0$.');
        return;
      }
      drawLine(C, ax, p, q, k, RED, 2, [7, 5]);
      var t = ztable(cs, p, q);
      t.iM.forEach(function (i) { H.dot(C.g, ax.X(cs[i][0]), ax.Y(cs[i][1]), GREEN, 7); });
      if (t.M !== t.m) t.im.forEach(function (i) { H.dot(C.g, ax.X(cs[i][0]), ax.Y(cs[i][1]), VIO, 7); });
      H.labIn(C.g, 'dashed: ' + lin(p, q) + ' = ' + H.fx(k), ax.r - 6, ax.t + 14, RED, 'right', 'bold 12px sans-serif', C.w);
      html += row('The feasible region is bounded, so both a maximum and a minimum exist, each at a corner point.') + t.html;
      html += note(GREEN, 'Maximum $Z = ' + tn(t.M) + '$ at ' + where(cs, t.iM) + '.') + note(VIO, 'Minimum $Z = ' + tn(t.m) + '$ at ' + where(cs, t.im) + '.');
      if (t.iM.length > 1 || t.im.length > 1) html += row(H.rich('A tie at two corners means the objective line is parallel to that edge, so the whole edge gives the same value.'));
      var msg = k > t.M + 1e-9 ? 'misses the region: no feasible point gives a value this large.' : k < t.m - 1e-9 ? 'misses the region: no feasible point gives a value this small.' :
        Math.abs(k - t.M) < 1e-9 ? 'only just touches the region, at the maximum. Push $k$ any higher and the line leaves the region.' : Math.abs(k - t.m) < 1e-9 ? 'only just touches the region, at the minimum.' : 'cuts the region. Every feasible point on it gives $Z = ' + tn(k) + '$, and a larger $k$ is still possible.';
      html += row('The dashed line ' + H.tex(lin(p, q) + ' = ' + tn(k)) + ' ' + H.rich(msg));
      out.innerHTML = html;
    }
  };
  /* open half-plane test on an unbounded region: does p x + q y < m (or > M) share a point with the feasible region? */
  function hpTest(cons, p, q, val, isMin) {
    var hp = { a: p, b: q, c: val + (isMin ? -1e-6 : 1e-6), s: isMin ? 1 : -1 }, meets = area(clip(region(cons, 400, 400), hp)) > 0.01, wit = null;
    if (meets) [[20, 0], [0, 20], [100, 0], [0, 100]].forEach(function (w) {
      var z = p * w[0] + q * w[1], fe = cons.every(function (c) { return ok(c, w[0], w[1]); });
      if (!wit && fe && (isMin ? z < val - 1e-9 : z > val + 1e-9)) wit = [w[0], w[1], z];
    });
    return { hp: hp, meets: meets, wit: wit };
  }

  /* Lab 4: unbounded region */
  SIM.unb = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('ug', [['min', 'Minimise $Z$'], ['max', 'Maximise $Z$']]) + '</div>' +
        H.slider('up', '$p$', -3, 6, 1) + H.slider('uq', '$q$', -3, 6, 1) + H.canvas('unb-cv', 330) + '<div class="oc-out" id="unb-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('unb-cv'), out = H.$('#unb-out'); if (!C || !out) return;
      var P = preset('d', 0), cs = corners(P.cons), p = S.up, q = S.uq, isMin = S.ug !== 'max', ax = scene(C, P.cons, P.V, cs), html = legend(P.cons);
      html += row(H.rich('Objective: ' + (isMin ? 'minimise' : 'maximise') + ' $Z = ' + lin(p, q) + '$. The feasible region is unbounded, so the table gives only a candidate.'));
      if (p === 0 && q === 0) { out.innerHTML = html + note(RED, 'With $p = 0$ and $q = 0$, $Z = 0$ at every point. Move $p$ or $q$ away from $0$.'); return; }
      var t = ztable(cs, p, q), val = isMin ? t.m : t.M, idx = isMin ? t.im : t.iM, r = hpTest(P.cons, p, q, val, isMin), sg = isMin ? '<' : '>';
      fillPoly(C, ax, clip(box(-1, -1, P.V, P.V), r.hp), r.meets ? 'rgba(194,58,58,.16)' : 'rgba(91,103,133,.16)');
      drawLine(C, ax, p, q, val, RED, 2, [3, 4]);
      idx.forEach(function (i) { H.dot(C.g, ax.X(cs[i][0]), ax.Y(cs[i][1]), r.meets ? RED : GREEN, 7); });
      H.labIn(C.g, 'dotted: ' + lin(p, q) + ' = ' + H.fx(val) + ',  tinted: ' + lin(p, q) + ' ' + sg + ' ' + H.fx(val), ax.r - 6, ax.t + 14, RED, 'right', 'bold 11px sans-serif', C.w);
      html += t.html + row((isMin ? 'Smallest' : 'Largest') + ' corner value: ' + H.tex((isMin ? 'm' : 'M') + ' = ' + tn(val)) + '. Test the open half-plane ' + H.tex(lin(p, q) + ' ' + sg + ' ' + tn(val)) + ' (tinted on the graph) against the feasible region.');
      if (r.meets) {
        if (r.wit) html += row('For example ' + H.tex('(' + r.wit[0] + ',\\ ' + r.wit[1] + ')') + ' is feasible and gives ' + H.tex('Z = ' + tn(r.wit[2]) + ' ' + sg + ' ' + tn(val)) + '.');
        html += note(RED, 'The open half-plane has points in common with the feasible region, so $Z$ has no ' + (isMin ? 'minimum' : 'maximum') + ' value.');
      } else {
        html += note(GREEN, 'The open half-plane has no point in common with the feasible region, so the ' + (isMin ? 'minimum' : 'maximum') + ' is $Z = ' + tn(val) + '$ at ' + where(cs, idx) + '.');
        if (idx.length === 1 && (p === 0 || q === 0)) html += row(H.rich('Here the line $Z = ' + tn(val) + '$ runs along an axis, so every feasible point of that axis beyond the corner gives the same value too.'));
      }
      out.innerHTML = html;
    }
  };
  /* Lab 5: special cases */
  SIM.special = {
    html: function () {
      var sl = S.sp === 'infeasible' ? H.slider('sc', 'second constraint $x + y \\ge c$: $c$', 2, 9, 1) : S.sp === 'redundant' ? H.slider('sr', 'third constraint $x + y \\le r$: $r$', 5, 12, 1) : H.slider('st', 'move the point along the edge: $t$', 0, 1, 0.05);
      return '<div class="oc-ctl">' + H.pills('sp', [['multi', 'Many optimal solutions'], ['infeasible', 'No feasible region'], ['redundant', 'Redundant constraint']]) + '</div>' + sl +
        H.canvas('special-cv', 330) + '<div class="oc-out" id="special-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('special-cv'), out = H.$('#special-out'); if (!C || !out) return;
      var base = preset('a', 0).cons, cons, cs, ax, html, t, V = 12;
      if (S.sp === 'infeasible') {
        cons = [{ a: 1, b: 1, c: 4, s: 1 }, { a: 1, b: 1, c: S.sc, s: -1 }]; cs = corners(cons); html = legend(cons);
        ax = scene(C, cons, V, cs, 'rgba(255,107,10,.4)');
        fillPoly(C, ax, clip(box(0, 0, V, V), cons[0]), 'rgba(14,58,138,.12)'); fillPoly(C, ax, clip(box(0, 0, V, V), cons[1]), 'rgba(31,139,92,.12)');
        html += row(H.rich('The two boundary lines are parallel: $a_1b_2 - a_2b_1 = (1)(1) - (1)(1) = 0$, so they never meet. Blue tint: $x + y \\le 4$. Green tint: $x + y \\ge ' + tn(S.sc) + '$.'));
        if (!cs.length) html += row('A common point would need ' + H.tex(tn(S.sc) + ' \\le x + y \\le 4') + ', which is impossible because ' + H.tex(tn(S.sc) + ' > 4') + '.') + note(RED, 'The tints do not overlap. The feasible region is empty, so the problem has no feasible solution and $Z$ has no maximum or minimum.');
        else html += row('Common points need ' + H.tex(tn(S.sc) + ' \\le x + y \\le 4') + ', which is possible.') + cornerList(cs) + note(GREEN, S.sc === 4 ? 'The region is the single segment $x + y = 4$ in the first quadrant. The problem is feasible.' : 'The tints overlap in a strip (orange). The problem is feasible. Raise $c$ above $4$ to make it infeasible.');
        out.innerHTML = html; return;
      }
      if (S.sp === 'redundant') {
        var third = { a: 1, b: 1, c: S.sr, s: 1 }, bc = corners(base), red = bc.every(function (p) { return ok(third, p[0], p[1]); }), t0 = ztable(bc, 3, 2);
        cons = base.concat([third]); cs = corners(cons); html = legend(cons); ax = scene(C, cons, V, cs); t = ztable(cs, 3, 2);
        t.iM.forEach(function (i) { H.dot(C.g, ax.X(cs[i][0]), ax.Y(cs[i][1]), GREEN, 7); });
        html += row(H.rich('Maximise $Z = 3x + 2y$. Without the third constraint the corners are $(0, 0)$, $(5, 0)$, $(4, 3)$, $(0, 5)$ and the maximum is $Z = ' + tn(t0.M) + '$ at $(4, 3)$.'));
        html += row(H.rich('On that region the largest value of $x + y$ is $4 + 3 = 7$, at the corner $(4, 3)$. Compare it with $r = ' + tn(S.sr) + '$.')) + t.html;
        html += note(red ? VIO : GREEN, red ? 'Since $7 \\le ' + tn(S.sr) + '$, every point of the region already satisfies $x + y \\le ' + tn(S.sr) + '$. The third constraint is redundant: the region and the answer do not change.' : 'Since $7 > ' + tn(S.sr) + '$, the line $x + y = ' + tn(S.sr) + '$ cuts the region. The constraint is not redundant, and the maximum changes to $Z = ' + tn(t.M) + '$ at ' + where(cs, t.iM) + '.');
        out.innerHTML = html; return;
      }
      cons = base; cs = corners(cons); html = legend(cons); ax = scene(C, cons, V, cs); t = ztable(cs, 2, 4);
      var P = [4 - 4 * S.st, 3 + 2 * S.st], g = C.g;
      H.line(g, ax.X(4), ax.Y(3), ax.X(0), ax.Y(5), GREEN, 5);
      drawLine(C, ax, 2, 4, 20, RED, 1.6, [7, 5]);
      H.dot(g, ax.X(P[0]), ax.Y(P[1]), RED, 6); H.labIn(g, 'P (' + H.fx(P[0]) + ', ' + H.fx(P[1]) + ')', ax.X(P[0]) + 9, ax.Y(P[1]) - 22, RED, 'left', 'bold 12px sans-serif', C.w);
      html += row(H.rich('Maximise $Z = 2x + 4y$. The region is bounded.')) + t.html;
      html += row(H.rich('The largest value $20$ occurs at two corners. The objective line $2x + 4y = 20$ (dashed) is the same line as the edge $x + 2y = 10$, so it lies along that edge.'));
      html += row('Point on the edge for ' + H.tex('t = ' + tn(S.st)) + ': ' + H.tex('P = (4 - 4t,\\ 3 + 2t) = ' + pt(P)) + ', and ' + H.tex('Z(P) = 2(' + tn(P[0]) + ') + 4(' + tn(P[1]) + ') = ' + tn(2 * P[0] + 4 * P[1])) + '.');
      html += note(GREEN, 'Maximum $Z = 20$ at every point of the segment joining $(4, 3)$ and $(0, 5)$: infinitely many optimal solutions.');
      out.innerHTML = html;
    }
  };

  var T = [];
  T.push({
    id: 'terms', icon: '📘', name: 'The linear programming problem and its terms',
    idea: 'A linear programming problem (LPP) asks for the largest or smallest value of a linear function of some variables, when those variables must obey a set of linear inequalities. The function is the objective function, the variables are the decision variables and the inequalities are the constraints. The conditions $x \\ge 0$, $y \\ge 0$ are the non-negativity restrictions. Any point that obeys every constraint is a feasible solution, and a feasible point that gives the best value of $Z$ is an optimal solution.',
    f: [
      ['Z = ax + by', 'Linear objective function. $a$ and $b$ are constants, $x$ and $y$ are the decision variables.'],
      ['a_1x + b_1y \\le c_1,\\quad a_2x + b_2y \\ge c_2', 'Linear constraints. Each may be $\\le$, $\\ge$ or $=$.'],
      ['x \\ge 0,\\quad y \\ge 0', 'Non-negativity restrictions. Quantities such as numbers of items cannot be negative.'],
      ['\\text{Maximise or minimise } Z', 'Optimisation: finding the maximum or the minimum of the objective function.'],
      ['\\text{Feasible solution} = \\text{point of the region}', 'A point inside or on the boundary of the feasible region. A point outside is an infeasible solution.']
    ],
    ex: [
      { tag: 'Board 1 mark', q: 'In the problem "Maximise $Z = 5x + 3y$ subject to $3x + 5y \\le 15$, $5x + 2y \\le 10$, $x \\ge 0$, $y \\ge 0$", name the objective function, the decision variables, the constraints and the non-negativity restrictions.',
        steps: ['The function to be optimised is $Z = 5x + 3y$. This is the objective function.', 'The quantities we are free to choose are $x$ and $y$. These are the decision variables.', 'The conditions $3x + 5y \\le 15$ and $5x + 2y \\le 10$ are the (non-trivial) linear constraints.', 'The conditions $x \\ge 0$, $y \\ge 0$ are the non-negativity restrictions.'],
        ans: 'Objective function $Z = 5x + 3y$, decision variables $x$ and $y$, constraints $3x + 5y \\le 15$ and $5x + 2y \\le 10$, non-negativity $x, y \\ge 0$.' },
      { tag: 'Board 2 marks', q: 'For the constraints $x + 2y \\le 10$, $3x + y \\le 15$, $x \\ge 0$, $y \\ge 0$, decide whether $(2, 3)$ and $(4, 4)$ are feasible solutions. Find $Z = 3x + 2y$ at each feasible one.',
        steps: ['At $(2, 3)$: $x + 2y = 2 + 6 = 8 \\le 10$. True.', 'At $(2, 3)$: $3x + y = 6 + 3 = 9 \\le 15$. True. Both coordinates are non-negative, so $(2, 3)$ is feasible.', '$Z(2, 3) = 3(2) + 2(3) = 12$.', 'At $(4, 4)$: $x + 2y = 4 + 8 = 12$, which is not $\\le 10$. One constraint fails, so $(4, 4)$ is infeasible.'],
        ans: '$(2, 3)$ is a feasible solution with $Z = 12$. $(4, 4)$ is an infeasible solution.' },
      { tag: 'Enrichment, beyond CBSE', q: 'A workshop makes tables and chairs. A table needs 3 hours of carpentry and 1 hour of polishing. A chair needs 1 hour of carpentry and 1 hour of polishing. Each day 18 hours of carpentry and 8 hours of polishing are available. The profit is ₹500 on a table and ₹300 on a chair. Write this as an LPP. (Formulation of word problems is not asked by CBSE now.)',
        steps: ['Let $x$ tables and $y$ chairs be made in a day. These are the decision variables.', 'Profit to be maximised: $Z = 500x + 300y$.', 'Carpentry hours: $3x + y \\le 18$.', 'Polishing hours: $x + y \\le 8$.', 'Numbers of items cannot be negative: $x \\ge 0$, $y \\ge 0$.'],
        ans: 'Maximise $Z = 500x + 300y$ subject to $3x + y \\le 18$, $x + y \\le 8$, $x \\ge 0$, $y \\ge 0$. (Solved by corners: the maximum is ₹3400 at $(5, 3)$.)' }
    ],
    rules: [
      ['Every term must be of degree one.', 'A problem with $xy$, $x^2$ or $\\dfrac{1}{x}$ in the objective or in a constraint is not a linear programming problem.'],
      ['Feasible means every constraint holds.', 'One failed inequality is enough to make a point infeasible, even if all the others hold.'],
      ['An optimal solution is a point, the optimal value is a number.', 'When asked for the maximum, give both: the value of $Z$ and the point where it occurs.']
    ],
    hooks: [
      ['O-D-C-N', 'Objective, Decision variables, Constraints, Non-negativity: the four parts of every LPP statement.'],
      ['Feasible = allowed, optimal = best of the allowed', 'First find where you may stand, then find the best place to stand.']
    ],
    mist: ['Calling $x \\ge 0$, $y \\ge 0$ the objective function or leaving them out of the answer.', 'Writing "the optimal solution is 25" without the point. Write "maximum $Z = 25$ at $(4, 3)$".', 'Treating a point that satisfies only some of the constraints as feasible.'],
    board: 'One-mark MCQs and assertion–reason items on the terms: which is the objective function, which point is feasible, how many feasible solutions a region has (infinitely many).',
    jee: 'Not in the JEE Main syllabus. No questions are set from this topic.',
    sim: 'region'
  });
  T.push({
    id: 'half', icon: '🌓', name: 'Graph of a linear inequality (half-planes)',
    idea: 'This is Class 11 work that the whole chapter uses. The line $ax + by = c$ cuts the plane into two half-planes. One of them is the solution of $ax + by \\le c$ and the other is the solution of $ax + by \\ge c$, with the line itself in both. To pick the side, substitute a test point that is not on the line, usually $(0, 0)$. If the inequality comes out true, shade the side that holds the test point. If it comes out false, shade the other side.',
    f: [
      ['ax + by = c', 'Boundary line. Draw it solid for $\\le$ or $\\ge$, because points on the line are included.'],
      ['\\left(\\dfrac{c}{a},\\ 0\\right),\\quad \\left(0,\\ \\dfrac{c}{b}\\right)', 'The intercepts: the quickest two points for drawing the line when $a$, $b$, $c$ are not zero.'],
      ['a(0) + b(0) \\le c \\iff 0 \\le c', 'Test point $(0, 0)$. True means the origin side is the solution.'],
      ['x \\ge 0', 'The $y$-axis and everything to its right.'],
      ['y \\ge 0', 'The $x$-axis and everything above it.'],
      ['x \\le k,\\quad y \\le k', 'Left of the vertical line $x = k$, or below the horizontal line $y = k$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Describe how to draw the graph of $2x + 3y \\le 12$.',
        steps: ['Boundary line: $2x + 3y = 12$.', 'Put $y = 0$: $x = 6$. Put $x = 0$: $y = 4$. The line passes through $(6, 0)$ and $(0, 4)$.', 'Draw the line solid, because the sign is $\\le$.', 'Test $(0, 0)$: $2(0) + 3(0) = 0 \\le 12$. True.'],
        ans: 'The solution is the closed half-plane on the origin side of the line through $(6, 0)$ and $(0, 4)$, the line included.' },
      { tag: 'Board 2 marks', q: 'Which side of the line does $x - 2y \\ge 0$ represent?',
        steps: ['Boundary line: $x - 2y = 0$, that is $y = \\dfrac{x}{2}$. It passes through $(0, 0)$ and $(2, 1)$.', 'The origin lies on the line, so it cannot be the test point.', 'Test $(1, 0)$: $1 - 2(0) = 1 \\ge 0$. True.', 'So the solution is the side of the line that holds $(1, 0)$.'],
        ans: 'The closed half-plane below the line $y = \\dfrac{x}{2}$ (the side containing $(1, 0)$), the line included.' },
      { tag: 'Board 3 marks', q: 'Find the vertices of the region $x + y \\ge 4$, $x \\le 5$, $y \\le 3$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['$x + y = 4$ meets the axes at $(4, 0)$ and $(0, 4)$. Test $(0, 0)$: $0 \\ge 4$ is false, so shade the side away from the origin.', '$x \\le 5$ is the region left of $x = 5$. $y \\le 3$ is the region below $y = 3$.', '$x + y = 4$ and $y = 3$ meet at $(1, 3)$. $x = 5$ and $y = 3$ meet at $(5, 3)$.', '$x + y = 4$ and $x = 5$ meet at $(5, -1)$, which fails $y \\ge 0$. On the $x$-axis the region runs from $(4, 0)$ to $(5, 0)$.'],
        ans: 'The region is the quadrilateral with vertices $(4, 0)$, $(5, 0)$, $(5, 3)$ and $(1, 3)$.' }
    ],
    rules: [
      ['Test with $(0, 0)$.', 'If $c = 0$ the line passes through the origin. Use $(1, 0)$ or $(0, 1)$ instead.'],
      ['$\\le$ and $\\ge$ give a solid line.', 'A strict sign $<$ or $>$ gives a dotted line and an open half-plane. LPP constraints are never strict.'],
      ['When $c > 0$: $ax + by \\le c$ is the origin side.', 'Do not use "$\\le$ means below the line" as a rule. It fails when $b$ is negative. Always test a point.']
    ],
    hooks: [
      ['Line first, side second', 'Two intercepts give the line. One test point gives the side.'],
      ['True: towards the test point. False: away from it', 'The only decision in shading a half-plane.']
    ],
    mist: ['Shading by the look of the sign instead of testing a point, which goes wrong for constraints such as $x - 2y \\ge 0$.', 'Testing with $(0, 0)$ when the line passes through the origin.', 'Marking the intercepts the wrong way round: for $2x + 3y = 12$ they are $(6, 0)$ and $(0, 4)$, not $(4, 0)$ and $(0, 6)$.'],
    board: 'Not asked on its own in Class 12, but every graphical LPP needs it. The marking scheme gives marks for correct lines and correct shading.',
    jee: 'Not in the JEE Main syllabus as part of linear programming. The idea of a half-plane is used in coordinate geometry (position of a point relative to a line).',
    sim: 'half'
  });
  T.push({
    id: 'region', icon: '🧩', name: 'Feasible region and corner points',
    idea: 'The feasible region is the set of points common to all the half-planes of the constraints, including $x \\ge 0$ and $y \\ge 0$. It is a convex polygon-like region in the first quadrant. It is bounded if it can be enclosed in a circle and unbounded if it stretches without end in some direction. A corner point (vertex) is a point of the region where two boundary lines meet. Everything outside the region is the infeasible region.',
    f: [
      ['\\text{Feasible region} = \\text{common part of all half-planes}', 'Shade only the part that satisfies every constraint at once.'],
      ['a_1x + b_1y = c_1,\\quad a_2x + b_2y = c_2', 'Solve two boundary equations together to get the corner where those two lines meet.'],
      ['a_1b_2 - a_2b_1 \\ne 0', 'Two boundary lines meet in one point only when this holds. If it is zero the lines are parallel and give no corner.'],
      ['\\text{Bounded: fits inside a circle}', 'A closed polygon. Both a maximum and a minimum of $Z$ exist.'],
      ['\\text{Unbounded: extends indefinitely}', 'Typical of constraints that are all $\\ge$. A maximum or minimum may fail to exist.']
    ],
    ex: [
      { tag: 'Board 3 marks', q: 'Find the corner points of the feasible region of $x + 2y \\le 10$, $3x + y \\le 15$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['$x + 2y = 10$ passes through $(10, 0)$ and $(0, 5)$. $3x + y = 15$ passes through $(5, 0)$ and $(0, 15)$.', 'Test $(0, 0)$ in both: $0 \\le 10$ and $0 \\le 15$ are true, so the region is on the origin side of both lines.', 'On the $x$-axis the region ends at the smaller intercept, $(5, 0)$. On the $y$-axis it ends at $(0, 5)$.', 'Intersection: from $3x + y = 15$, $y = 15 - 3x$. Then $x + 2(15 - 3x) = 10$ gives $-5x = -20$, so $x = 4$, $y = 3$.', 'Check $(4, 3)$: $4 + 6 = 10$ and $12 + 3 = 15$. Correct.'],
        ans: 'The region is bounded, with corner points $O(0, 0)$, $A(5, 0)$, $B(4, 3)$ and $C(0, 5)$.' },
      { tag: 'Board 3 marks', q: 'Find the corner points of the feasible region of $2x + y \\ge 8$, $x + 2y \\ge 10$, $x \\ge 0$, $y \\ge 0$. Is the region bounded?',
        steps: ['$2x + y = 8$ passes through $(4, 0)$ and $(0, 8)$. $x + 2y = 10$ passes through $(10, 0)$ and $(0, 5)$.', 'Test $(0, 0)$: $0 \\ge 8$ and $0 \\ge 10$ are false, so the region lies away from the origin for both lines.', 'On the $x$-axis: $(4, 0)$ fails $x + 2y \\ge 10$ because $4 < 10$, so the corner is $(10, 0)$. On the $y$-axis: $(0, 5)$ fails $2x + y \\ge 8$, so the corner is $(0, 8)$.', 'Intersection: $y = 8 - 2x$, so $x + 2(8 - 2x) = 10$ gives $-3x = -6$, $x = 2$, $y = 4$.', 'The region extends without end to the right and upwards.'],
        ans: 'Corner points $(10, 0)$, $(2, 4)$ and $(0, 8)$. The feasible region is unbounded.' },
      { tag: 'Board 3 marks', q: 'Find the corner points of the feasible region of $x + y \\ge 3$, $x + 3y \\le 12$, $x \\le 6$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['$x + y = 3$ passes through $(3, 0)$, $(0, 3)$. The region is away from the origin, since $0 \\ge 3$ is false.', '$x + 3y = 12$ passes through $(12, 0)$, $(0, 4)$. The region is on the origin side, since $0 \\le 12$ is true.', '$x = 6$ and $y = 0$ meet at $(6, 0)$. $x = 6$ and $x + 3y = 12$ meet at $(6, 2)$.', 'On the $y$-axis the region runs from $(0, 3)$ to $(0, 4)$. On the $x$-axis it runs from $(3, 0)$ to $(6, 0)$.', 'The lines $x + y = 3$ and $x + 3y = 12$ meet at $(-1.5, 4.5)$, which fails $x \\ge 0$, so it is not a corner.'],
        ans: 'The region is bounded, with corner points $(3, 0)$, $(6, 0)$, $(6, 2)$, $(0, 4)$ and $(0, 3)$.' }
    ],
    rules: [
      ['With $\\le$ constraints whose coefficients are all positive, take the smaller intercept on each axis.', 'With $\\ge$ constraints, take the larger intercept. With a mix, check each axis point in the other constraints.'],
      ['Every corner is the meeting point of two boundary lines.', 'Not every meeting point is a corner. Keep it only if it satisfies all the other constraints.'],
      ['Solve for corners, do not read them off the graph.', 'A graph cannot show $\\left(\\dfrac{20}{19}, \\dfrac{45}{19}\\right)$. The equations can.']
    ],
    hooks: [
      ['Intersect, then inspect', 'Intersect two lines, then inspect the point in every remaining constraint.'],
      ['All $\\le$: closed polygon near the origin. All $\\ge$: open region away from it', 'A quick forecast of the shape before you draw.']
    ],
    mist: ['Listing an axis intercept that is not in the region, such as $(10, 0)$ for the first example, where $3x + y \\le 15$ fails.', 'Forgetting the origin as a corner when all constraints are of the $\\le$ type.', 'Shading the union of the half-planes instead of the part common to all of them.', 'Calling a region bounded because the drawn graph paper ends.'],
    board: 'Marks are given for each correct line, the correctly shaded region and the list of corner points. MCQs give a shaded figure and ask for the corner points or the constraints.',
    jee: 'Not in the JEE Main syllabus. Finding a region from inequalities does appear in area and coordinate geometry questions.',
    sim: 'region'
  });
  T.push({
    id: 'corner', icon: '📊', name: 'The corner point method',
    idea: 'Two theorems drive the method. First: if an LPP has an optimal value, it occurs at a corner point of the feasible region. Second: if the feasible region is bounded, $Z$ has both a maximum and a minimum, each at a corner point. So for a bounded region the work is a table: find the corners, find $Z$ at each one, and pick the largest value $M$ and the smallest value $m$. The reason is geometric: the lines $Z = k$ are parallel, and as $k$ grows the line slides across the region and leaves it last at a corner.',
    f: [
      ['Z_i = ax_i + by_i', 'Value of the objective function at the corner $(x_i, y_i)$. One row of the table per corner.'],
      ['M = \\max\\{Z_1, Z_2, \\dots\\}', 'Bounded region: $M$ is the maximum value of $Z$.'],
      ['m = \\min\\{Z_1, Z_2, \\dots\\}', 'Bounded region: $m$ is the minimum value of $Z$.'],
      ['ax + by = k', 'Iso-profit (or iso-cost) line. All these lines are parallel, with slope $-\\dfrac{a}{b}$ when $b \\ne 0$.'],
      ['\\text{Same } Z \\text{ at two corners} \\Rightarrow \\text{same } Z \\text{ on the segment}', 'Every point on the segment joining the two corners gives the same value.']
    ],
    ex: [
      { tag: 'Board 3 marks', q: 'Maximise $Z = 3x + 4y$ subject to $x + y \\le 4$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['$x + y = 4$ passes through $(4, 0)$ and $(0, 4)$. Test $(0, 0)$: $0 \\le 4$ is true, so the region is the triangle on the origin side.', 'Corner points: $O(0, 0)$, $A(4, 0)$, $B(0, 4)$. The region is bounded.', '$Z(O) = 0$, $Z(A) = 3(4) + 4(0) = 12$, $Z(B) = 3(0) + 4(4) = 16$.', 'The largest value is $16$.'],
        ans: 'Maximum $Z = 16$ at $(0, 4)$.' },
      { tag: 'Board 5 marks', q: 'Solve graphically: maximise $Z = 4x + 3y$ subject to $x + 2y \\le 10$, $3x + y \\le 15$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['Draw $x + 2y = 10$ through $(10, 0)$, $(0, 5)$ and $3x + y = 15$ through $(5, 0)$, $(0, 15)$. Both regions are on the origin side.', 'The lines meet where $x + 2(15 - 3x) = 10$, that is $x = 4$, $y = 3$.', 'The feasible region is bounded, with corners $O(0, 0)$, $A(5, 0)$, $B(4, 3)$, $C(0, 5)$.', '$Z(O) = 0$, $Z(A) = 4(5) + 3(0) = 20$.', '$Z(B) = 4(4) + 3(3) = 25$, $Z(C) = 4(0) + 3(5) = 15$.', 'The region is bounded, so the largest corner value is the maximum.'],
        ans: 'Maximum $Z = 25$ at $(4, 3)$.' },
      { tag: 'Board 5 marks', q: 'Find the minimum and the maximum of $Z = 2x + 5y$ subject to $x + y \\ge 3$, $x + 3y \\le 12$, $x \\le 6$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['From the lines $x + y = 3$, $x + 3y = 12$ and $x = 6$ the feasible region is bounded.', 'Corner points: $A(3, 0)$, $B(6, 0)$, $C(6, 2)$, $D(0, 4)$, $E(0, 3)$.', '$Z(A) = 2(3) + 5(0) = 6$, $Z(B) = 2(6) + 5(0) = 12$.', '$Z(C) = 2(6) + 5(2) = 22$, $Z(D) = 2(0) + 5(4) = 20$, $Z(E) = 2(0) + 5(3) = 15$.', 'Smallest value $6$, largest value $22$.'],
        ans: 'Minimum $Z = 6$ at $(3, 0)$ and maximum $Z = 22$ at $(6, 2)$.' }
    ],
    rules: [
      ['Bounded region: largest corner value is the maximum, smallest is the minimum.', 'For an unbounded region this is only a candidate. Run the open half-plane test of the next topic.'],
      ['Evaluate $Z$ at every corner.', 'Do not guess that the intersection point wins. In the first example the maximum is on the $y$-axis.'],
      ['State the region is bounded before you conclude.', 'That one line is what entitles you to use the largest and smallest values directly.']
    ],
    hooks: [
      ['Draw, Corners, Table, Pick', 'The four stages of every graphical solution.'],
      ['The sliding ruler', 'Slide a ruler parallel to $Z = k$. The last point of the region it touches is the optimum, and that point is a corner.']
    ],
    mist: ['Arithmetic slips in the table. Write the substitution $4(4) + 3(3)$, not only the result.', 'Leaving out a corner, often the origin or a corner on an axis.', 'Giving only the value of $Z$ and not the point, or the point and not the value.', 'Using the corner point method without drawing the graph when the question says "solve graphically".'],
    board: 'The standard question: solve the LPP graphically. Marks go to the graph and shading, the corner points, the table of $Z$ and the final statement. Case-based and MCQ items give the corners and ask for the maximum or minimum.',
    jee: 'Not in the JEE Main syllabus. No questions are set from this topic.',
    sim: 'corner'
  });
  T.push({
    id: 'unb', icon: '♾️', name: 'Unbounded feasible regions',
    idea: 'When the feasible region is unbounded, a maximum or a minimum of $Z$ may not exist. If it does exist, it is still at a corner point. So make the table as usual and call the largest value $M$ and the smallest value $m$. Then test. $M$ is the maximum only if the open half-plane $ax + by > M$ has no point in common with the feasible region. $m$ is the minimum only if the open half-plane $ax + by < m$ has no point in common with the feasible region. If there is a common point, $Z$ has no maximum (or no minimum).',
    f: [
      ['ax + by > M', 'Test for the maximum. No common point with the region: $M$ is the maximum. A common point: no maximum.'],
      ['ax + by < m', 'Test for the minimum. No common point with the region: $m$ is the minimum. A common point: no minimum.'],
      ['ax + by = M \\ \\text{or} \\ ax + by = m', 'Draw this line dotted. The open half-plane is one side of it, the line not included.'],
      ['a > 0,\\ b > 0,\\ \\text{region all } \\ge', 'The usual board case: the minimum exists at a corner and there is no maximum.']
    ],
    ex: [
      { tag: 'Board 5 marks', q: 'Minimise $Z = 3x + 2y$ subject to $2x + y \\ge 8$, $x + 2y \\ge 10$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['The lines $2x + y = 8$ and $x + 2y = 10$ meet at $(2, 4)$. The region lies away from the origin and is unbounded.', 'Corner points: $A(10, 0)$, $B(2, 4)$, $C(0, 8)$.', '$Z(A) = 30$, $Z(B) = 3(2) + 2(4) = 14$, $Z(C) = 16$. The smallest value is $m = 14$.', 'The region is unbounded, so draw $3x + 2y = 14$ (dotted) through $\\left(\\dfrac{14}{3}, 0\\right)$ and $(0, 7)$ and look at $3x + 2y < 14$.', 'This open half-plane lies on the origin side of the dotted line and has no point in common with the feasible region.'],
        ans: 'Minimum $Z = 14$ at $(2, 4)$.' },
      { tag: 'Board 3 marks', q: 'For the same constraints $2x + y \\ge 8$, $x + 2y \\ge 10$, $x \\ge 0$, $y \\ge 0$, does $Z = 3x + 2y$ have a maximum?',
        steps: ['From the table, the largest corner value is $M = 30$ at $(10, 0)$.', 'The region is unbounded, so test the open half-plane $3x + 2y > 30$.', 'Take $(20, 0)$: $2(20) + 0 = 40 \\ge 8$ and $20 + 0 = 20 \\ge 10$, so it is feasible.', 'At $(20, 0)$, $Z = 60 > 30$. The half-plane and the feasible region have common points.'],
        ans: '$Z$ has no maximum value on this region.' },
      { tag: 'Board 3 marks', q: 'Show that $Z = x - y$ has neither a maximum nor a minimum subject to $2x + y \\ge 8$, $x + 2y \\ge 10$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['Corner values: $Z(10, 0) = 10$, $Z(2, 4) = -2$, $Z(0, 8) = -8$. So $M = 10$ and $m = -8$.', 'Test $x - y > 10$: the point $(20, 0)$ is feasible and gives $Z = 20 > 10$. So there is no maximum.', 'Test $x - y < -8$: the point $(0, 20)$ is feasible, since $20 \\ge 8$ and $40 \\ge 10$, and gives $Z = -20 < -8$.', 'So there is no minimum either.'],
        ans: '$Z = x - y$ has no maximum and no minimum on this region.' }
    ],
    rules: [
      ['Unbounded region: test before you conclude.', 'A bounded region needs no test. Writing the test there wastes time but loses no marks.'],
      ['The test uses the open half-plane (strict sign).', 'Points on the line $ax + by = m$ itself do not count. They give $Z = m$, which does not beat $m$.'],
      ['One feasible point with a better $Z$ is enough to reject.', 'To accept, you must argue from the graph that the half-plane misses the region completely.']
    ],
    hooks: [
      ['Unbounded? Dotted line, then look', 'Draw the dotted line $Z = m$ or $Z = M$ and see whether the region crosses to the better side.'],
      ['Min wants "less than", max wants "more than"', '$ax + by < m$ for a minimum, $ax + by > M$ for a maximum.']
    ],
    mist: ['Declaring the smallest corner value the minimum of an unbounded region without the half-plane test. The step carries a mark.', 'Testing the wrong side: using $ax + by > m$ for a minimum.', 'Saying "the region is unbounded, so there is no solution". An unbounded region can still have a minimum.'],
    board: 'Minimisation over a region with $\\ge$ constraints is a regular 3 or 5 mark question. The marking scheme looks for the sentence about the open half-plane having no point in common with the feasible region.',
    jee: 'Not in the JEE Main syllabus. No questions are set from this topic.',
    sim: 'unb'
  });
  T.push({
    id: 'special', icon: '🧪', name: 'Special cases: many solutions, no solution, redundant constraints',
    idea: 'Three situations fall outside the standard pattern. If two corner points give the same optimal value, every point on the segment joining them is optimal, so there are infinitely many optimal solutions. This happens when the objective line is parallel to an edge of the region. If the constraints have no point in common, the feasible region is empty and the problem has no feasible solution. A constraint is redundant when removing it does not change the feasible region. It can be drawn and then ignored.',
    f: [
      ['Z(P) = Z(Q) = M \\Rightarrow Z = M \\text{ on } PQ', 'Multiple optimal solutions: all points of the segment $PQ$ joining the two corners.'],
      ['\\dfrac{a}{b} = \\dfrac{a_1}{b_1}', 'Objective $ax + by$ is parallel to the edge $a_1x + b_1y = c_1$. Expect a tie if that edge is on the optimal side.'],
      ['\\text{Feasible region} = \\varnothing \\Rightarrow \\text{no feasible solution}', 'Infeasible problem: neither a maximum nor a minimum exists.'],
      ['(1 - t)P + tQ,\\quad 0 \\le t \\le 1', 'A general point of the segment $PQ$. Each value of $t$ gives one optimal solution.'],
      ['\\text{Redundant constraint}', 'Its half-plane already contains the region formed by the other constraints. The answer is unchanged without it.']
    ],
    ex: [
      { tag: 'Board 3 marks', q: 'Maximise $Z = 2x + 4y$ subject to $x + 2y \\le 10$, $3x + y \\le 15$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['The feasible region is bounded, with corners $O(0, 0)$, $A(5, 0)$, $B(4, 3)$, $C(0, 5)$.', '$Z(O) = 0$, $Z(A) = 10$, $Z(B) = 2(4) + 4(3) = 20$, $Z(C) = 4(5) = 20$.', 'The largest value $20$ occurs at two corners, $B$ and $C$.', 'Reason: $Z = 2x + 4y = 2(x + 2y)$, and $x + 2y = 10$ along the whole edge $BC$.'],
        ans: 'Maximum $Z = 20$ at every point of the segment joining $(4, 3)$ and $(0, 5)$. There are infinitely many optimal solutions.' },
      { tag: 'Board 2 marks', q: 'Maximise $Z = x + y$ subject to $x + y \\le 4$, $x + y \\ge 7$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['$x + y \\le 4$ is the origin side of the line through $(4, 0)$ and $(0, 4)$.', '$x + y \\ge 7$ is the side away from the origin of the parallel line through $(7, 0)$ and $(0, 7)$.', 'No point can have $x + y \\le 4$ and $x + y \\ge 7$ together. The two shaded parts do not overlap.', 'The feasible region is empty.'],
        ans: 'There is no feasible solution, so $Z$ has no maximum value.' },
      { tag: 'Board 5 marks', q: 'Minimise $Z = 2x + y$ subject to $2x + y \\ge 8$, $x + 2y \\ge 10$, $x \\ge 0$, $y \\ge 0$.',
        steps: ['The region is unbounded, with corners $A(10, 0)$, $B(2, 4)$, $C(0, 8)$.', '$Z(A) = 20$, $Z(B) = 2(2) + 4 = 8$, $Z(C) = 8$. The smallest value $m = 8$ occurs at $B$ and at $C$.', 'Test $2x + y < 8$: every feasible point has $2x + y \\ge 8$, so this open half-plane has no point in common with the region.', 'So $m = 8$ is the minimum, and it is taken along the whole edge $BC$, which lies on $2x + y = 8$.'],
        ans: 'Minimum $Z = 8$ at every point of the segment joining $(2, 4)$ and $(0, 8)$.' }
    ],
    rules: [
      ['A tie at two adjacent corners means the whole edge is optimal.', 'Do not write only the two corners. State "all points on the segment joining" them.'],
      ['Parallel constraint lines with opposite signs can give an empty region.', 'Only if the shaded sides face away from each other. $x + y \\ge 4$ and $x + y \\le 7$ give a strip, which is feasible.'],
      ['A redundant constraint must still be drawn.', 'Show its line on the graph, then note that it does not cut the region.']
    ],
    hooks: [
      ['Tie = line of answers', 'Two corners tie, the segment between them wins.'],
      ['No overlap, no answer', 'If the shadings never overlap there is nothing to optimise.']
    ],
    mist: ['Writing "maximum at $(4, 3)$ and $(0, 5)$" and stopping. The points in between are optimal too.', 'Saying a tie means "no solution" or "no unique solution, so no maximum". The maximum value exists, it is just reached at many points.', 'Confusing "no feasible solution" (empty region) with "no maximum" on an unbounded region.'],
    board: 'MCQs and assertion–reason items ask for the number of optimal solutions, or for the condition on $a$ and $b$ so that the maximum occurs at two given corners. A graph question may end in a tie.',
    jee: 'Not in the JEE Main syllabus. No questions are set from this topic.',
    sim: 'special'
  });

  M12start({
    id: 'ch12', n: 12, title: 'Linear Programming',
    start: {
      lead: 'Linear Programming is Unit V of the CBSE paper and carries 5 marks on its own. The whole chapter hangs on one fact: when a linear function $Z = ax + by$ is optimised over a region cut out by linear inequalities, the best value sits at a corner point of that region. Draw the region, list the corners, compare $Z$.',
      steps: [
        ['Learn the words.', 'Objective function, decision variables, constraints, non-negativity, feasible region, feasible and optimal solution. One-mark questions test exactly these.'],
        ['Recall half-planes from Class 11.', 'Draw the line $ax + by = c$ from its intercepts, then use the test point $(0, 0)$ to pick the side.'],
        ['Build the feasible region.', 'Shade the part common to all the constraints and $x \\ge 0$, $y \\ge 0$. It is always in the first quadrant.'],
        ['Find the corner points.', 'Read the easy ones from the axes and solve two boundary equations for the others. Never read a fraction off the graph.'],
        ['Run the corner point method.', 'Make a table of $Z$ at every corner. For a bounded region the largest value is the maximum and the smallest is the minimum.'],
        ['Handle the unbounded region.', 'Here the table only gives a candidate. Check the open half-plane $ax + by > M$ (or $< m$) against the region before you answer.'],
        ['Know the special cases.', 'Two corners with the same best value mean infinitely many solutions. An empty region means no solution.']
      ],
      note: 'CBSE 2025-26 names: introduction, related terminology such as constraints, objective function and optimisation, graphical method of solution for problems in two variables, feasible and infeasible regions (bounded or unbounded), feasible and infeasible solutions, and optimal feasible solutions (up to three non-trivial constraints). The rationalised book removed the section on different types of linear programming problems (diet, manufacturing and transportation word problems), so you are not asked to turn a word problem into inequalities. One formulation is shown here as enrichment only.',
      facts: [
        ['Z = ax + by', 'The objective function: the linear quantity to maximise or minimise.'],
        ['x \\ge 0,\\quad y \\ge 0', 'Non-negativity restrictions: the region stays in the first quadrant.'],
        ['ax + by \\le c', 'A linear constraint. Its graph is a closed half-plane, the line included.'],
        ['\\text{Optimum} \\Rightarrow \\text{corner point}', 'If an optimal value exists, it occurs at a corner point of the feasible region.'],
        ['M = \\max Z_i,\\quad m = \\min Z_i', 'Bounded region: the largest and smallest corner values are the maximum and minimum.'],
        ['ax + by > M \\ \\text{or} \\ ax + by < m', 'Unbounded region: the open half-plane to test before accepting $M$ or $m$.']
      ],
      board: ['One graph question and one MCQ', 'Expect one graphical problem (3 marks in recent sample papers, 5 marks in older papers) and usually a 1-mark MCQ or assertion–reason on corner points, feasible regions or the number of optimal solutions.'],
      jee: 'Linear programming is not in the JEE Main syllabus, so no questions come from this chapter. The half-plane and region skills still help in coordinate geometry and area problems.'
    },
    T: T,
    SIMS: [
      { id: 'half', icon: '🌓', title: 'Half-plane shader', desc: 'Set $a$, $b$, $c$ and the sign of one inequality and see which side of the line the test point $(0, 0)$ selects.' },
      { id: 'region', icon: '🧩', title: 'Feasible region builder', desc: 'Pick a set of constraints, shift one of them, and see the common region with every corner point computed.' },
      { id: 'corner', icon: '📊', title: 'Corner point method', desc: 'Change the objective $Z = px + qy$, read the table of $Z$ at each corner and slide the line $Z = k$ across the region.' },
      { id: 'unb', icon: '♾️', title: 'Unbounded region test', desc: 'On an unbounded region, change $Z = px + qy$ and see when the open half-plane test accepts or rejects the corner value.' },
      { id: 'special', icon: '🧪', title: 'Special cases', desc: 'Three presets: many optimal solutions, no feasible region and a redundant constraint, each with the reason.' }
    ],
    S: { ha: 2, hb: 3, hc: 12, hs: 'le', rp: 'a', rk: 0, cp: 4, cq: 3, ck: 12, cr: 'a', up: 3, uq: 2, ug: 'min', sp: 'multi', st: 0.5, sc: 7, sr: 9 },
    SIM: SIM,
    sheet: [
      { title: 'The corner point method, step by step', head: ['Step', 'What to do', 'What to write'],
        rows: [
          ['1', 'Draw each boundary line from its intercepts and shade the correct side.', 'The equation of each line with two points on it, and the test of $(0, 0)$.'],
          ['2', 'Mark the feasible region and decide whether it is bounded.', '"The feasible region is bounded" or "unbounded".'],
          ['3', 'Find every corner point. Solve two equations for corners that are not on an axis.', 'The list of corner points with the working for the intersection.'],
          ['4', 'Evaluate $Z = ax + by$ at each corner.', 'A table with two columns: corner point, value of $Z$.'],
          ['5', 'Bounded: take the largest value $M$ and the smallest value $m$.', '"Maximum $Z = M$ at $(x, y)$".'],
          ['6', 'Unbounded: test $ax + by > M$ or $ax + by < m$ against the region.', '"The open half-plane has no point in common with the feasible region, so ..."']
        ] },
      { title: 'What the outcome can be', head: ['Situation', 'How you recognise it', 'Conclusion'],
        rows: [
          ['Unique optimal solution', 'One corner gives the best value.', 'Optimum at that corner.'],
          ['Multiple optimal solutions', 'Two corners give the same best value.', 'Every point on the segment joining them is optimal.'],
          ['No maximum (or no minimum)', 'Unbounded region and the open half-plane meets the region.', '$Z$ has no maximum (or no minimum) value.'],
          ['No feasible solution', 'The half-planes have no common point.', 'The problem has no solution.'],
          ['Redundant constraint', 'Its line does not cut the region made by the others.', 'Same answer with or without it.']
        ],
        note: 'A bounded, non-empty region always gives both a maximum and a minimum.' }
    ],
    exam: {
      lead: 'This is the most predictable 5 marks in the paper: one method, one graph, one table. The marks are lost on shading, on a missed corner and on the missing test for an unbounded region.',
      memory: [
        'The definitions: objective function, decision variables, constraints, non-negativity restrictions, feasible region, feasible, infeasible and optimal solution.',
        'The two theorems: an optimal value, if it exists, occurs at a corner point. A bounded region gives both a maximum and a minimum at corner points.',
        'The steps of the corner point method in order.',
        'The open half-plane test: $ax + by > M$ for a maximum, $ax + by < m$ for a minimum, on an unbounded region.',
        'The statement for a tie: every point on the segment joining the two corners is an optimal solution.',
        'How to find intercepts and the intersection of two lines quickly and check the point in both equations.'
      ],
      board: [
        'Use graph paper or a neat ruled sketch with a sensible scale. Label every line with its equation and every corner with its coordinates.',
        'Show the side test for each line once, for example "$(0, 0)$: $0 \\le 10$, true".',
        'Solve for the intersection point in the answer, even if it looks obvious on the graph.',
        'Present $Z$ in a table with the substitution visible, then write a final sentence with the value and the point.',
        'For an unbounded region, write the half-plane sentence in full. It is a marked step.',
        'Shade the feasible region clearly and only that region. Cross-hatching every half-plane makes the graph unreadable.'
      ],
      jee: [
        'Linear programming is not in the JEE Main syllabus. Do not spend JEE revision time on it.',
        'It is in the board paper for 5 marks, so finish it in two or three sittings and keep it for board revision.',
        'It also appears in CUET Mathematics and in some state and private entrance tests, mostly as MCQs on corner points and the corner point method.',
        'The skills carry over: drawing a region from inequalities helps in area under curves and in coordinate geometry.'
      ],
      plan: [
        ['Day 1', 'Terms, half-planes and feasible regions. Use the first two labs, then draw four regions by hand and list their corner points.'],
        ['Day 2', 'Corner point method on bounded regions. Solve the NCERT examples and Exercise 12.1 with full graphs and tables.'],
        ['Day 3', 'Unbounded regions and the special cases. Solve the remaining exercise questions and the sample-paper questions in the Past papers tab against the clock.'],
        ['Before the exam', 'Redo one bounded and one unbounded problem from start to finish, and read the two tables on the formula sheet.']
      ]
    }
  });
})();
