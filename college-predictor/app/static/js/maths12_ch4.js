/* Maths Studio (Class 12): Chapter 4, Determinants. Content and labs; drawn by maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  /* ---- small matrix helpers (integer matrices of order 2 or 3) ---- */
  function iv(k) { var v = Math.round(+S[k]); if (!isFinite(v)) v = 0; return Math.max(-9, Math.min(9, v)); }
  function par(v) { return v < 0 ? '(' + v + ')' : String(v); }
  function row(s) { return '<div style="margin:7px 0;line-height:1.9">' + s + '</div>'; }
  function det(m) { return m.length === 2 ? m[0][0] * m[1][1] - m[0][1] * m[1][0] : m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }
  function minorM(m, i, j) { return m.filter(function (r, a) { return a !== i; }).map(function (r) { return r.filter(function (c, b) { return b !== j; }); }); }
  function cofM(m) { return m.map(function (r, i) { return r.map(function (c, j) { var mm = minorM(m, i, j), v = mm.length === 1 ? mm[0][0] : det(mm); return ((i + j) % 2 ? -1 : 1) * v || 0; }); }); }
  function tr(m) { return m[0].map(function (c, j) { return m.map(function (r) { return r[j]; }); }); }
  function mul(A, B) { return A.map(function (r) { return B[0].map(function (c, j) { return r.reduce(function (s, v, k) { return s + v * B[k][j]; }, 0); }); }); }
  function sumTex(a) { return a.map(function (v, i) { return i ? (v < 0 ? ' - ' + (-v) : ' + ' + v) : String(v); }).join(''); }

  /* ---- Lab 1: expansion of a 3 x 3 determinant along any row or column ---- */
  var EPRE = { A: [2, -1, 3, 0, 4, 1, 5, 2, -2], B: [1, 2, 3, 0, 4, 5, 1, 0, 6], C: [3, 0, 0, 7, 2, 0, -4, 5, 1], D: [1, 2, 3, 2, 4, 6, 5, -1, 2] };
  function eM() { return [[iv('e11'), iv('e12'), iv('e13')], [iv('e21'), iv('e22'), iv('e23')], [iv('e31'), iv('e32'), iv('e33')]]; }
  SIM.expand = {
    html: function () {
      var g = '', i, j;
      for (i = 1; i <= 3; i++) { g += '<div>'; for (j = 1; j <= 3; j++) g += H.num('e' + i + j, '$a_{' + i + j + '}$', -9, 9, 1); g += '</div>'; }
      return '<div class="oc-ctl"><span class="oc-small">Expand along </span>' + H.pills('eline', [['R1', '$R_1$'], ['R2', '$R_2$'], ['R3', '$R_3$'], ['C1', '$C_1$'], ['C2', '$C_2$'], ['C3', '$C_3$']], undefined, 'or') + '</div>' +
        '<div class="oc-ctl"><span class="oc-small">Presets </span>' + H.btn('A', 'One zero') + H.btn('B', 'Example matrix') + H.btn('C', 'Triangular') + H.btn('D', 'Proportional rows') + '</div>' + g +
        H.canvas('expand-cv', 200) + '<div class="oc-out" id="expand-out"></div>';
    },
    act: function (name) { var p = EPRE[name]; if (!p) return; p.forEach(function (v, k) { S['e' + (Math.floor(k / 3) + 1) + (k % 3 + 1)] = v; }); },
    update: function () {
      var m = eM(), isRow = String(S.eline).charAt(0) !== 'C', k = (+String(S.eline).charAt(1) || 1) - 1, out = H.$('#expand-out'), t, terms = [], lines = '';
      var C = H.ctx2d('expand-cv');
      if (C) {
        var g = C.g, cs = Math.min((C.w - 30) / 3, (C.h - 24) / 3, 70), x0 = C.w / 2 - 1.5 * cs, y0 = C.h / 2 - 1.5 * cs, i, j;
        g.fillStyle = 'rgba(255,107,10,.16)';
        if (isRow) g.fillRect(x0, y0 + k * cs, 3 * cs, cs); else g.fillRect(x0 + k * cs, y0, cs, 3 * cs);
        H.line(g, x0 - 6, y0, x0 - 6, y0 + 3 * cs, INK, 2); H.line(g, x0 + 3 * cs + 6, y0, x0 + 3 * cs + 6, y0 + 3 * cs, INK, 2);
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
          var on = isRow ? i === k : j === k;
          H.lab(g, H.fx(m[i][j], 0), x0 + (j + 0.5) * cs, y0 + (i + 0.5) * cs + 6, on ? NAVY : GREY, 'center', (on ? 'bold ' : '') + '17px sans-serif');
          H.lab(g, (i + j) % 2 ? '−' : '+', x0 + (j + 1) * cs - 6, y0 + i * cs + 14, on ? ((i + j) % 2 ? RED : GREEN) : '#b8c0d4', 'right', 'bold 13px sans-serif');
        }
        H.labIn(g, 'signs (−1)^(i+j) in the corners', 8, C.h - 6, GREY, 'left', '11px sans-serif', C.w);
      }
      if (!out) return;
      for (t = 0; t < 3; t++) {
        var r = isRow ? k : t, c = isRow ? t : k, mm = minorM(m, r, c), mv = det(mm), sg = (r + c) % 2 ? -1 : 1, term = sg * m[r][c] * mv || 0;
        terms.push(term);
        lines += row(H.tex('a_{' + (r + 1) + (c + 1) + '} = ' + m[r][c]) + ', sign ' + H.tex(sg < 0 ? '-' : '+') + ', ' + H.tex('M_{' + (r + 1) + (c + 1) + '} = ' + H.matrix(mm, 'v') + ' = ' + mv) + ', so ' + H.tex('A_{' + (r + 1) + (c + 1) + '} = ' + (sg * mv || 0)) + ' and the term is ' + H.tex(par(m[r][c]) + '\\times' + par(sg * mv || 0) + ' = ' + term));
      }
      var d = det(m), nm = (isRow ? 'R_' : 'C_') + (k + 1);
      out.innerHTML = row(H.tex('\\Delta = ' + H.matrix(m, 'v')) + ' expanded along ' + H.tex(nm) + ': each entry times its cofactor.') + lines +
        row('<b>Sum:</b> ' + H.tex('\\Delta = ' + sumTex(terms) + ' = ' + d)) +
        row(d === 0 ? 'The determinant is 0, so this matrix is singular. Try another row or column: the value stays 0.' : 'Every row and column gives the same value ' + H.tex(String(d)) + '. Pick the line with the most zeros to save work.');
    }
  };
  /* ---- Lab 2: area of a triangle from three draggable points ---- */
  function linTex(a, b, c) { /* ax + by + c = 0 as TeX, integers */
    var s = '', add = function (v, sym) { if (!v) return; var m = Math.abs(v), body = (sym && m === 1 ? '' : m) + sym; s += s ? (v < 0 ? ' - ' : ' + ') + body : (v < 0 ? '-' : '') + body; };
    add(a, 'x'); add(b, 'y'); add(c, ''); return (s || '0') + ' = 0';
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  var triAx = null, triPick = -1, TRI = [['tx1', 'ty1', 'A', NAVY], ['tx2', 'ty2', 'B', GREEN], ['tx3', 'ty3', 'C', VIO]];
  function tv(k) { var v = Math.round(+S[k]); if (!isFinite(v)) v = 0; return Math.max(-6, Math.min(6, v)); }
  SIM.tri = {
    html: function () {
      return '<div class="oc-ctl">' + H.btn('col', 'Make the points collinear') + H.btn('right', 'Right triangle') + H.btn('reset', 'Reset') + '</div>' +
        '<p class="oc-small" style="margin:4px 0 8px">Drag A, B or C. The points snap to whole numbers.</p>' + H.canvas('tri-cv', 330) + '<div class="oc-out" id="tri-out"></div>';
    },
    act: function (name) {
      var p = name === 'col' ? [-4, -3, 0, -1, 4, 1] : name === 'right' ? [-3, -2, 3, -2, -3, 4] : [-4, -2, 4, -1, 1, 4];
      ['tx1', 'ty1', 'tx2', 'ty2', 'tx3', 'ty3'].forEach(function (k, i) { S[k] = p[i]; });
    },
    update: function () {
      var P = TRI.map(function (t) { return [tv(t[0]), tv(t[1])]; }), x1 = P[0][0], y1 = P[0][1], x2 = P[1][0], y2 = P[1][1], x3 = P[2][0], y3 = P[2][1];
      var t1 = x1 * (y2 - y3), t2 = -y1 * (x2 - x3), t3 = x2 * y3 - x3 * y2, d = t1 + t2 + t3, out = H.$('#tri-out');
      var C = H.ctx2d('tri-cv');
      if (C) {
        var g = C.g, ax = H.axes(C, { xmin: -7, xmax: 7, ymin: -7, ymax: 7, xl: 'x', yl: 'y' }); triAx = ax;
        g.fillStyle = d === 0 ? 'rgba(194,58,58,.12)' : 'rgba(255,107,10,.22)'; g.beginPath(); g.moveTo(ax.X(x1), ax.Y(y1)); g.lineTo(ax.X(x2), ax.Y(y2)); g.lineTo(ax.X(x3), ax.Y(y3)); g.closePath(); g.fill();
        H.line(g, ax.X(x1), ax.Y(y1), ax.X(x2), ax.Y(y2), d === 0 ? RED : INK, 2); H.line(g, ax.X(x2), ax.Y(y2), ax.X(x3), ax.Y(y3), d === 0 ? RED : INK, 2); H.line(g, ax.X(x3), ax.Y(y3), ax.X(x1), ax.Y(y1), d === 0 ? RED : INK, 2);
        P.forEach(function (p, i) { H.dot(g, ax.X(p[0]), ax.Y(p[1]), TRI[i][3], 7); var ox = ax.X(p[0]) - ax.X((x1 + x2 + x3) / 3), oy = ax.Y(p[1]) - ax.Y((y1 + y2 + y3) / 3), ol = Math.sqrt(ox * ox + oy * oy) || 1; if (ol === 1) { ox = 0; oy = -1; }
          H.labIn(g, TRI[i][2] + '(' + H.fx(p[0], 0) + ', ' + H.fx(p[1], 0) + ')', ax.X(p[0]) + 26 * ox / ol, Math.max(14, Math.min(C.h - 26, ax.Y(p[1]) + 20 * oy / ol + 4)), TRI[i][3], 'center', 'bold 12px sans-serif', C.w); });
        H.labIn(g, d === 0 ? 'collinear: area 0' : 'area = ' + H.fx(Math.abs(d) / 2, 1) + ' sq. units', C.w - 16, 26, d === 0 ? RED : OR, 'right', 'bold 12px sans-serif', C.w);
        H.drag('tri-cv', function (mx, my) {
          if (!triAx) return; var a = triAx, best = -1, bd = 1e9;
          TRI.forEach(function (t, i) { var dx = a.X(tv(t[0])) - mx, dy = a.Y(tv(t[1])) - my, q = dx * dx + dy * dy; if (q < bd) { bd = q; best = i; } });
          if (bd > 45 * 45) return; triPick = best;
          var nx = Math.round(-7 + (mx - a.l) / (a.r - a.l) * 14), ny = Math.round(-7 + (a.b - my) / (a.b - a.t) * 14);
          S[TRI[triPick][0]] = Math.max(-6, Math.min(6, nx)); S[TRI[triPick][1]] = Math.max(-6, Math.min(6, ny)); H.update();
        });
      }
      if (!out) return;
      var la = y1 - y2, lb = x2 - x1, lc = x1 * y2 - x2 * y1, gg = gcd(gcd(la, lb), lc) || 1, sgn = (la < 0 || (la === 0 && lb < 0)) ? -1 : 1;
      out.innerHTML = row(H.tex('\\Delta = \\dfrac{1}{2}' + H.matrix([[x1, y1, 1], [x2, y2, 1], [x3, y3, 1]], 'v'))) +
        row('Expand along ' + H.tex('R_1') + ': ' + H.tex(par(x1) + '(' + y2 + ' - ' + par(y3) + ') - ' + par(y1) + '(' + x2 + ' - ' + par(x3) + ') + 1(' + par(x2 * y3) + ' - ' + par(x3 * y2) + ')')) +
        row(H.tex('= ' + sumTex([t1 || 0, t2 || 0, t3 || 0]) + ' = ' + d)) +
        (d === 0 ? row('<b>The determinant is 0.</b> The triangle has no area, so A, B and C are collinear.') :
          row(H.tex('\\Delta = ' + H.frac(d, 2)) + ', so the area is ' + H.tex('|\\Delta| = ' + H.frac(Math.abs(d), 2)) + ' square units.') +
          row('The determinant is ' + (d > 0 ? 'positive: A, B, C go round anticlockwise.' : 'negative: A, B, C go round clockwise. The area is still positive.'))) +
        ((la || lb) ? row('Line AB from ' + H.tex(H.matrix([['x', 'y', 1], [x1, y1, 1], [x2, y2, 1]], 'v') + ' = 0') + ': ' + H.tex(linTex(sgn * la / gg, sgn * lb / gg, sgn * lc / gg)) + (d === 0 ? ', and C lies on it.' : '.')) : row('A and B are the same point, so they do not fix a line.'));
    }
  };
  /* ---- Lab 3: cofactors, adjoint and inverse of a preset matrix ---- */
  var AM = { a: [[5, 2], [3, 4]], b: [[2, 4], [1, 2]], c: [[1, 2, 3], [0, 4, 5], [1, 0, 6]], d: [[1, 1, 1], [2, -1, 1], [1, 2, -1]], e: [[1, 2, 3], [2, 4, 6], [5, -1, 2]] };
  function scal(d, n) { var m = [], i, j; for (i = 0; i < n; i++) { m.push([]); for (j = 0; j < n; j++) m[i].push(i === j ? d : 0); } return m; }
  function invTex(ad, d) { /* (1/d) adj, with the sign of d moved into the matrix */
    var m = d < 0 ? ad.map(function (r) { return r.map(function (v) { return -v || 0; }); }) : ad, q = Math.abs(d);
    return (q === 1 ? '' : '\\dfrac{1}{' + q + '}') + H.matrix(m, 'b');
  }
  SIM.adjinv = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('am', [['a', '2 × 2'], ['b', '2 × 2 singular'], ['c', '3 × 3'], ['d', '3 × 3 (second)'], ['e', '3 × 3 singular']], undefined, 'or') + '</div><div class="oc-out" id="adjinv-out"></div>';
    },
    update: function () {
      var out = H.$('#adjinv-out'); if (!out) return;
      var A = AM[S.am] || AM.a, n = A.length, d = det(A), cf = cofM(A), ad = tr(cf), prod = mul(A, ad), ok = JSON.stringify(prod) === JSON.stringify(scal(d, n)), da = det(ad);
      var s = row('<b>Step 1.</b> ' + H.tex('A = ' + H.matrix(A, 'b')) + ' and ' + H.tex('|A| = ' + d) + (d === 0 ? ', so ' + H.tex('A') + ' is singular.' : ', which is not 0, so ' + H.tex('A') + ' is non-singular.'));
      if (n === 3) s += row('For example ' + H.tex('A_{12} = -' + H.matrix(minorM(A, 0, 1), 'v') + ' = ' + cf[0][1]) + ' (position ' + H.tex('1 + 2') + ' is odd, so the sign is minus).');
      else s += row('For order 2 each minor is the single entry left: ' + H.tex('A_{11} = ' + cf[0][0] + ',\\ A_{12} = ' + cf[0][1] + ',\\ A_{21} = ' + cf[1][0] + ',\\ A_{22} = ' + cf[1][1]) + '.');
      s += row('<b>Step 2.</b> Matrix of cofactors ' + H.tex('[A_{ij}] = ' + H.matrix(cf, 'b')) + '.') +
        row('<b>Step 3.</b> Transpose it: ' + H.tex('\\text{adj}\\,A = ' + H.matrix(ad, 'b')) + '.') +
        row('<b>Check.</b> ' + H.tex('A(\\text{adj}\\,A) = ' + H.matrix(prod, 'b') + ' = ' + par(d) + '\\,I') + (ok ? ', which is ' + H.tex('|A|\\,I') + '.' : '.')) +
        row('Also ' + H.tex('|\\text{adj}\\,A| = ' + da + ' = ' + par(d) + '^{' + (n - 1) + '} = |A|^{n-1}') + ' with ' + H.tex('n = ' + n) + '.');
      s += d === 0 ? row('<b>Inverse.</b> ' + H.tex('|A| = 0') + ', so ' + H.tex('A^{-1}') + ' does not exist. The adjoint exists, and ' + H.tex('A(\\text{adj}\\,A)') + ' is the zero matrix.') :
        row('<b>Step 4.</b> ' + H.tex('A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A = ' + invTex(ad, d)) + '.');
      out.innerHTML = s;
    }
  };

  /* ---- Lab 4: solving AX = B, with the test used ---- */
  var SYS = {
    u2: { A: [[2, 5], [3, 2]], B: [1, 7] },
    n2: { A: [[1, 2], [2, 4]], B: [3, 7] },
    u3: { A: [[1, 1, 1], [2, -1, 1], [1, 2, -1]], B: [6, 3, 2] },
    n3: { A: [[1, 1, 1], [1, 2, 3], [2, 3, 4]], B: [3, 6, 10] },
    i3: { A: [[1, 1, 1], [1, 2, 3], [2, 3, 4]], B: [3, 6, 9], fam: 'Put $z = k$. The first two equations give $x + y = 3 - k$ and $x + 2y = 6 - 3k$, so $y = 3 - 2k$ and $x = k$. The third equation then reads $2k + 3(3 - 2k) + 4k = 9$, true for every $k$.', sol: 'x = k,\\ y = 3 - 2k,\\ z = k' }
  };
  function eqTex(co, rhs) { var s = ''; co.forEach(function (v, i) { if (!v) return; var m = Math.abs(v), body = (m === 1 ? '' : m) + 'xyz'.charAt(i); s += s ? (v < 0 ? ' - ' : ' + ') + body : (v < 0 ? '-' : '') + body; }); return (s || '0') + ' = ' + rhs; }
  SIM.system = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('sy', [['u2', '2 unknowns, unique'], ['n2', '2 unknowns, none'], ['u3', '3 unknowns, unique'], ['n3', '3 unknowns, none'], ['i3', '3 unknowns, infinitely many']], undefined, 'or') + '</div><div class="oc-out" id="system-out"></div>';
    },
    update: function () {
      var out = H.$('#system-out'); if (!out) return;
      var p = SYS[S.sy] || SYS.u3, A = p.A, n = A.length, Bc = p.B.map(function (v) { return [v]; }), d = det(A), ad = tr(cofM(A)), ab = mul(ad, Bc), zero = ab.every(function (r) { return r[0] === 0; });
      var X = H.matrix(['x', 'y', 'z'].slice(0, n).map(function (v) { return [v]; }), 'b');
      var s = row(A.map(function (r, i) { return H.tex(eqTex(r, p.B[i])); }).join(', &nbsp;')) +
        row('<b>Step 1.</b> Write ' + H.tex('AX = B') + ' with ' + H.tex('A = ' + H.matrix(A, 'b')) + ', ' + H.tex('X = ' + X) + ', ' + H.tex('B = ' + H.matrix(Bc, 'b')) + '.') +
        row('<b>Step 2.</b> ' + H.tex('|A| = ' + d) + (d !== 0 ? ', not 0. The system is consistent with a unique solution.' : '. The inverse does not exist, so test ' + H.tex('(\\text{adj}\\,A)B') + '.')) +
        row('<b>Step 3.</b> ' + H.tex('\\text{adj}\\,A = ' + H.matrix(ad, 'b')) + ' and ' + H.tex('(\\text{adj}\\,A)B = ' + H.matrix(ab, 'b')) + '.');
      if (d !== 0) {
        var sol = ab.map(function (r) { return [H.frac(r[0], d)]; });
        s += row('<b>Step 4.</b> ' + H.tex('X = \\dfrac{1}{|A|}(\\text{adj}\\,A)B = ' + (d < 0 ? '-' : '') + '\\dfrac{1}{' + Math.abs(d) + '}' + H.matrix(ab, 'b') + ' = ' + H.matrix(sol, 'b')) + '.') +
          row('<b>Answer.</b> ' + H.tex(sol.map(function (r, i) { return 'xyz'.charAt(i) + ' = ' + r[0]; }).join(',\\ ')) + '. Check in the first equation: ' + H.tex(A[0].map(function (v, i) { return par(v) + '(' + ab[i][0] / d + ')'; }).join(' + ') + ' = ' + p.B[0]) + '.');
      } else if (!zero) {
        s += row('<b>Conclusion.</b> ' + H.tex('|A| = 0') + ' and ' + H.tex('(\\text{adj}\\,A)B \\ne O') + '. The system is inconsistent: it has no solution.');
      } else {
        s += row('<b>Step 4.</b> ' + H.tex('|A| = 0') + ' and ' + H.tex('(\\text{adj}\\,A)B = O') + '. The system has either infinitely many solutions or none, so solve to decide.') + row(H.rich(p.fam)) +
          row('<b>Conclusion.</b> Consistent, with infinitely many solutions ' + H.tex(p.sol) + ' for any real ' + H.tex('k') + '.');
      }
      out.innerHTML = s;
    }
  };
  /* ---- Lab 5: 2 x 2 determinant as the signed area of a parallelogram ---- */
  function pv(k) { var v = +S[k]; if (!isFinite(v)) v = 0; return Math.max(-4, Math.min(4, Math.round(v * 2) / 2)); }
  function ns(v) { return String(+(+v).toFixed(2)); }
  function np(v) { return v < 0 ? '(' + ns(v) + ')' : ns(v); }
  SIM.para = {
    html: function () {
      return '<div class="oc-ctl"><span class="oc-small">Column order </span>' + H.pills('pord', [['uv', 'columns $u, v$'], ['vu', 'swapped: $v, u$']], undefined, 'or') + '</div>' +
        H.slider('pa', '$u$: $x$-part', -4, 4, 0.5) + H.slider('pc', '$u$: $y$-part', -4, 4, 0.5) + H.slider('pb', '$v$: $x$-part', -4, 4, 0.5) + H.slider('pd', '$v$: $y$-part', -4, 4, 0.5) +
        '<div style="max-width:420px">' + H.canvas('para-cv', 380) + '</div><div class="oc-out" id="para-out"></div>';
    },
    update: function () {
      var u = [pv('pa'), pv('pc')], v = [pv('pb'), pv('pd')], sw = S.pord === 'vu', c1 = sw ? v : u, c2 = sw ? u : v, a = c1[0], c = c1[1], b = c2[0], dd = c2[1], d = a * dd - b * c, out = H.$('#para-out');
      if (Math.abs(d) < 1e-9) d = 0;
      var C = H.ctx2d('para-cv');
      if (C) {
        var g = C.g, R = Math.max(5, Math.ceil(Math.max(Math.abs(u[0] + v[0]), Math.abs(u[1] + v[1]))) + 1), xr = Math.max(R, Math.round(R * (C.w - 46) / (C.h - 34))), ax = H.axes(C, { xmin: -xr, xmax: xr, ymin: -R, ymax: R, xl: 'x', yl: 'y' }), X = ax.X, Y = ax.Y;
        var tip = function (p, name, col) { var px = X(p[0]) - X(0), py = Y(p[1]) - Y(0), L = Math.sqrt(px * px + py * py) || 1; if (L === 1) { px = 0; py = -1; }
          H.labIn(g, name + ' (' + H.fx(p[0], 1) + ', ' + H.fx(p[1], 1) + ')', X(p[0]) + 30 * px / L, Math.max(14, Math.min(C.h - 26, Y(p[1]) + 16 * py / L + 4)), col, 'center', 'bold 12px sans-serif', C.w); };
        g.fillStyle = d > 0 ? 'rgba(31,139,92,.22)' : d < 0 ? 'rgba(194,58,58,.2)' : 'rgba(91,103,133,.2)';
        g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(u[0]), Y(u[1])); g.lineTo(X(u[0] + v[0]), Y(u[1] + v[1])); g.lineTo(X(v[0]), Y(v[1])); g.closePath(); g.fill();
        H.line(g, X(u[0]), Y(u[1]), X(u[0] + v[0]), Y(u[1] + v[1]), GREY, 1.2, [5, 4]); H.line(g, X(v[0]), Y(v[1]), X(u[0] + v[0]), Y(u[1] + v[1]), GREY, 1.2, [5, 4]);
        if (u[0] || u[1]) H.arrow(g, X(0), Y(0), X(u[0]), Y(u[1]), NAVY, 2.6); else H.dot(g, X(0), Y(0), NAVY, 5);
        if (v[0] || v[1]) H.arrow(g, X(0), Y(0), X(v[0]), Y(v[1]), OR, 2.6); else H.dot(g, X(0), Y(0), OR, 4);
        tip(u, 'u', NAVY); tip(v, 'v', OR);
        H.labIn(g, d === 0 ? 'no area: determinant 0' : 'signed area = ' + H.fx(d, 2), C.w - 16, 26, d > 0 ? GREEN : d < 0 ? RED : GREY, 'right', 'bold 12px sans-serif', C.w);
      }
      if (!out) return;
      var zeroCol = (!a && !c) || (!b && !dd);
      out.innerHTML = row('Columns: first ' + H.tex((sw ? 'v' : 'u') + ' = ' + H.matrix([[ns(a)], [ns(c)]], 'b')) + ', second ' + H.tex((sw ? 'u' : 'v') + ' = ' + H.matrix([[ns(b)], [ns(dd)]], 'b')) + '.') +
        row(H.tex(H.matrix([[ns(a), ns(b)], [ns(c), ns(dd)]], 'v') + ' = ' + '(' + ns(a) + ')(' + ns(dd) + ') - (' + ns(b) + ')(' + ns(c) + ') = ' + ns(a * dd) + ' - ' + np(b * c) + ' = ' + ns(d))) +
        row('Area of the parallelogram on the two columns ' + H.tex('= |' + ns(d) + '| = ' + ns(Math.abs(d))) + ' square units.') +
        row(d > 0 ? 'Positive: the turn from the first column to the second is anticlockwise.' : d < 0 ? 'Negative: the turn from the first column to the second is clockwise. Swapping the columns changes the sign and keeps the size.' :
          (zeroCol ? 'One column is the zero vector, so the parallelogram collapses and the determinant is 0.' : 'The two columns lie along one line (one is a multiple of the other), so the parallelogram is flat and the determinant is 0. The matrix is singular.')) +
        row('With the columns in the other order the determinant is ' + H.tex(ns(-d || 0)) + '.');
    }
  };
  /*LABS*/
  M12start({
    id: 'ch4', n: 4, title: 'Determinants',
    start: {
      lead: 'Determinants and Matrices together form the Algebra unit of the CBSE paper, and the long matrix-method question usually comes from this chapter. The whole chapter hangs on one idea: a square matrix $A$ has a single number $|A|$, and $A$ has an inverse exactly when $|A| \\ne 0$.',
      steps: [
        ['Expand first.', 'Practise the $2 \\times 2$ rule $ad - bc$ and the expansion of a $3 \\times 3$ determinant along any row or column until the signs are automatic.'],
        ['Use it in geometry.', 'Learn the area of a triangle as a determinant, the test for collinear points and the equation of a line through two points.'],
        ['Minors and cofactors.', 'Find $M_{ij}$ by deleting a row and a column, then attach the sign $(-1)^{i+j}$ to get $A_{ij}$.'],
        ['Adjoint and inverse.', 'Build $\\text{adj}\\,A$ as the transpose of the cofactor matrix and check $A(\\text{adj}\\,A) = |A|I$ every time.'],
        ['Standard results.', 'Learn $|\\text{adj}\\,A| = |A|^{n-1}$, $|kA| = k^n|A|$ and $(AB)^{-1} = B^{-1}A^{-1}$. They are one-mark questions.'],
        ['Solve systems.', 'Write the equations as $AX = B$ and solve with $X = A^{-1}B$. Learn the test for $|A| = 0$.'],
        ['JEE extra.', 'For JEE Main add the properties of determinants and Cramer’s rule. They are not in the CBSE 2025-26 book.']
      ],
      note: 'CBSE 2025-26 names: determinant of a square matrix (up to $3 \\times 3$), minors, cofactors, area of a triangle, adjoint and inverse of a square matrix, consistency and number of solutions of a system of linear equations, and solving a system in two or three variables with a unique solution using the inverse of a matrix. The rationalised book removed the section on properties of determinants (evaluating by row and column operations).',
      facts: [
        ['\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc', 'determinant of order 2'],
        ['A_{ij} = (-1)^{i+j} M_{ij}', 'cofactor from minor'],
        ['A(\\text{adj}\\,A) = |A|\\,I', 'holds for every square matrix'],
        ['A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A', 'inverse, only when $|A| \\ne 0$'],
        ['|\\text{adj}\\,A| = |A|^{n-1}', '$A$ of order $n$'],
        ['\\Delta = \\dfrac{1}{2}\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}', 'area of a triangle is $|\\Delta|$']
      ],
      board: ['One long question and a few one-markers', 'Expect a 5-mark system of three equations solved by the matrix method, often set as a word problem or with a product $AB$ to use. One-mark questions test $|kA|$, $|\\text{adj}\\,A|$, a singular matrix or the area of a triangle.'],
      jee: 'Questions mix $|\\text{adj}\\,A|$ and $\\text{adj}(\\text{adj}\\,A)$ results, properties of determinants, and the values of a parameter for which a system has a unique solution, no solution or infinitely many solutions.' },
    T: [
      { id: 'det', icon: '🔢', name: 'Determinant of a square matrix',
        idea: 'Every square matrix $A$ has a number attached to it, written $|A|$ or $\\det A$. For order 2 it is the product of the main diagonal minus the product of the other diagonal. For order 3 you expand along any one row or column: each entry is multiplied by its $2 \\times 2$ minor and by a sign from the chessboard pattern. Every row and every column gives the same value, so choose the one with the most zeros. Only square matrices have determinants.',
        f: [
          ['|A| = a \\text{ for } A = [a]', 'Order 1. It is not the absolute value: for $A = [-3]$, $|A| = -3$.'],
          ['\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc', 'Order 2: main diagonal product minus the other diagonal product.'],
          ['|A| = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}', 'Order 3, expansion along $R_1$. $M_{ij}$ is the $2 \\times 2$ determinant left after deleting row $i$ and column $j$.'],
          ['\\begin{vmatrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{vmatrix}', 'Sign pattern $(-1)^{i+j}$ for the expansion along any row or column.'],
          ['|kA| = k^n\\,|A|', '$A$ of order $n$. For a $3 \\times 3$ matrix $|2A| = 8|A|$.'],
          ['|AB| = |A|\\,|B|', '$A$ and $B$ square of the same order. Also $|A^T| = |A|$.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Find $x$ if $\\begin{vmatrix} x+1 & 3 \\\\ 2 & x \\end{vmatrix} = 6$.',
            steps: ['Expand: $(x+1)(x) - (3)(2) = 6$.', '$x^2 + x - 6 = 6 \\Rightarrow x^2 + x - 12 = 0$.', '$(x + 4)(x - 3) = 0$.'],
            ans: '$x = 3$ or $x = -4$.' },
          { tag: 'Board 2 marks', q: 'Evaluate $\\Delta = \\begin{vmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 1 \\\\ 5 & 2 & -2 \\end{vmatrix}$.',
            steps: ['Expand along $C_1$ because it has a zero.', '$\\Delta = 2\\begin{vmatrix} 4 & 1 \\\\ 2 & -2 \\end{vmatrix} - 0 + 5\\begin{vmatrix} -1 & 3 \\\\ 4 & 1 \\end{vmatrix}$', '$= 2(-8 - 2) + 5(-1 - 12)$', '$= -20 - 65 = -85$.', 'Check along $R_1$: $2(-10) + 1(0 - 5) + 3(0 - 20) = -85$.'],
            ans: '$\\Delta = -85$.' },
          { tag: 'Board 1 mark / JEE', q: '$A$ is a square matrix of order 3 with $|A| = 4$. Find $|2A|$ and $|A A^T|$.',
            steps: ['$|kA| = k^n|A|$ with $n = 3$: $|2A| = 2^3 \\times 4 = 32$.', '$|A A^T| = |A|\\,|A^T| = |A|^2$ because $|A^T| = |A|$.', '$|A A^T| = 4^2 = 16$.'],
            ans: '$|2A| = 32$ and $|A A^T| = 16$.' }
        ],
        rules: [
          ['Expand along the row or column with the most zeros.', 'The sign of each term still comes from its position, not from the sign of the entry.'],
          ['$|kA| = k^n|A|$.', 'The power is the order of the matrix, because $k$ multiplies every row. It is not $k|A|$.'],
          ['$|AB| = |A||B|$.', 'There is no such rule for a sum: $|A + B| \\ne |A| + |B|$ in general.']
        ],
        hooks: [
          ['Down minus up.', 'For order 2: the diagonal going down ($ad$) minus the diagonal going up ($bc$).'],
          ['Chessboard signs.', 'The top-left square is $+$ and the signs alternate along every row and column.']
        ],
        mist: ['Writing $|2A| = 2|A|$ for a $3 \\times 3$ matrix. It is $8|A|$.', 'Forgetting the minus sign on the middle term of a first-row expansion.', 'Reading $|A|$ as an absolute value. A determinant can be negative.', 'Trying to find the determinant of a matrix that is not square.'],
        board: 'One-mark questions on a $2 \\times 2$ determinant equation, on $|kA|$ and on $|AB|$. A $3 \\times 3$ evaluation is usually a step inside the inverse or the system question.',
        jee: 'Determinant equations in $x$, values of $|kA|$, $|A^2|$ and $|A A^T|$, and determinants whose entries are functions.',
        sim: 'expand', sim2: 'para' }
      ,
      { id: 'area', icon: '📐', name: 'Area of a triangle',
        idea: 'The area of a triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ is half of a determinant whose rows are the vertices with a 1 added. The determinant can come out negative, so take the absolute value for the area. If the determinant is zero the “triangle” has no area, which means the three points lie on one line. Replacing one vertex by a general point $(x, y)$ and setting the determinant to zero gives the equation of the line through the other two points.',
        f: [
          ['\\Delta = \\dfrac{1}{2}\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}', 'Area of the triangle is $|\\Delta|$, in square units.'],
          ['\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = 0', 'The three points are collinear exactly when this holds.'],
          ['\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0', 'Equation of the line through $(x_1, y_1)$ and $(x_2, y_2)$.'],
          ['\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = \\pm 2\\,(\\text{area})', 'When the area is given and a coordinate is unknown, use both signs.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Find the area of the triangle with vertices $(2, 3)$, $(-1, 5)$ and $(4, -2)$.',
            steps: ['$\\Delta = \\dfrac{1}{2}\\begin{vmatrix} 2 & 3 & 1 \\\\ -1 & 5 & 1 \\\\ 4 & -2 & 1 \\end{vmatrix}$', 'Expand along $R_1$: $2(5 + 2) - 3(-1 - 4) + 1(2 - 20)$.', '$= 14 + 15 - 18 = 11$.', '$\\Delta = \\dfrac{11}{2}$, which is positive.'],
            ans: 'Area $= \\dfrac{11}{2}$ square units.' },
          { tag: 'Board 3 marks', q: 'The area of the triangle with vertices $(k, 1)$, $(3, 1)$ and $(0, 5)$ is 6 square units. Find $k$.',
            steps: ['$\\dfrac{1}{2}\\begin{vmatrix} k & 1 & 1 \\\\ 3 & 1 & 1 \\\\ 0 & 5 & 1 \\end{vmatrix} = \\pm 6$', 'Expand along $R_1$: $k(1 - 5) - 1(3 - 0) + 1(15 - 0) = 12 - 4k$.', '$12 - 4k = \\pm 12$.', '$12 - 4k = 12 \\Rightarrow k = 0$. $12 - 4k = -12 \\Rightarrow k = 6$.'],
            ans: '$k = 0$ or $k = 6$.' },
          { tag: 'Board 3 marks', q: 'Using determinants, find the equation of the line through $A(2, -1)$ and $B(5, 3)$. Show that $C(8, 7)$ lies on it.',
            steps: ['Let $P(x, y)$ be any point on $AB$. Then area of triangle $PAB$ is 0.', '$\\begin{vmatrix} x & y & 1 \\\\ 2 & -1 & 1 \\\\ 5 & 3 & 1 \\end{vmatrix} = 0$', '$x(-1 - 3) - y(2 - 5) + 1(6 + 5) = 0$.', '$-4x + 3y + 11 = 0$, that is $4x - 3y = 11$.', 'For $C$: $4(8) - 3(7) = 32 - 21 = 11$, so $C$ lies on the line.'],
            ans: '$4x - 3y = 11$, and $A$, $B$, $C$ are collinear.' }
        ],
        rules: [
          ['Area is always positive.', 'Take the absolute value at the end only. While solving for an unknown keep $\\pm$.'],
          ['Zero determinant means collinear.', 'You do not need the factor $\\dfrac{1}{2}$ for a collinearity test.'],
          ['Given area, expect two answers.', 'The vertex can lie on either side of the opposite side.']
        ],
        hooks: [['Vertices in rows, ones in the last column.', 'Write $x$, $y$, 1 across each row, then halve the determinant.'], ['No area, one line.', 'Three collinear points make a triangle of area zero.']],
        mist: ['Forgetting the factor $\\dfrac{1}{2}$.', 'Giving a negative area.', 'Using only $+$ when the area is given and losing one value of the unknown.'],
        board: 'A one-mark or two-mark question: area from three vertices, a value of $k$ for a given area, or a collinearity check.',
        jee: 'Rarely asked directly. The collinearity condition appears inside coordinate geometry questions.',
        sim: 'tri' },
      { id: 'minors', icon: '🧩', name: 'Minors and cofactors',
        idea: 'The minor $M_{ij}$ of the entry $a_{ij}$ is the determinant left when you delete row $i$ and column $j$. The cofactor $A_{ij}$ is the same number with the chessboard sign $(-1)^{i+j}$ attached. A determinant is the sum of the entries of any row or column, each multiplied by its own cofactor. If you multiply the entries of one row by the cofactors of a different row, the sum is always zero. That second fact is what makes $A(\\text{adj}\\,A) = |A|I$ work.',
        f: [
          ['M_{ij} = \\text{det. left after deleting } R_i,\\, C_j', 'Minor of $a_{ij}$. For order 3 each minor is a $2 \\times 2$ determinant.'],
          ['A_{ij} = (-1)^{i+j}\\,M_{ij}', 'Cofactor: same as the minor when $i + j$ is even, opposite sign when $i + j$ is odd.'],
          ['|A| = a_{i1}A_{i1} + a_{i2}A_{i2} + a_{i3}A_{i3}', 'Expansion along row $i$: entries times their own cofactors.'],
          ['|A| = a_{1j}A_{1j} + a_{2j}A_{2j} + a_{3j}A_{3j}', 'Expansion along column $j$.'],
          ['a_{i1}A_{k1} + a_{i2}A_{k2} + a_{i3}A_{k3} = 0', 'For $i \\ne k$: entries of one row with cofactors of another row give zero.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Find the minors and cofactors of all entries of $\\begin{vmatrix} 4 & -3 \\\\ 2 & 5 \\end{vmatrix}$ and hence its value.',
            steps: ['$M_{11} = 5$, $M_{12} = 2$, $M_{21} = -3$, $M_{22} = 4$.', '$A_{11} = 5$, $A_{12} = -2$, $A_{21} = 3$, $A_{22} = 4$.', '$|A| = a_{11}A_{11} + a_{12}A_{12} = 4(5) + (-3)(-2)$.', '$= 20 + 6 = 26$.'],
            ans: 'Cofactors $5, -2, 3, 4$ and $|A| = 26$.' },
          { tag: 'Board 3 marks', q: 'For $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 1 & 0 & 6 \\end{bmatrix}$ find $A_{11}$, $A_{21}$, $A_{31}$ and hence $|A|$.',
            steps: ['$A_{11} = +\\begin{vmatrix} 4 & 5 \\\\ 0 & 6 \\end{vmatrix} = 24$.', '$A_{21} = -\\begin{vmatrix} 2 & 3 \\\\ 0 & 6 \\end{vmatrix} = -12$.', '$A_{31} = +\\begin{vmatrix} 2 & 3 \\\\ 4 & 5 \\end{vmatrix} = 10 - 12 = -2$.', 'Along $C_1$: $|A| = 1(24) + 0(-12) + 1(-2) = 22$.'],
            ans: '$A_{11} = 24$, $A_{21} = -12$, $A_{31} = -2$, $|A| = 22$.' },
          { tag: 'Board 2 marks', q: 'For the same matrix $A$ verify that $a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = 0$.',
            steps: ['$A_{21} = -12$ (found above).', '$A_{22} = +\\begin{vmatrix} 1 & 3 \\\\ 1 & 6 \\end{vmatrix} = 3$.', '$A_{23} = -\\begin{vmatrix} 1 & 2 \\\\ 1 & 0 \\end{vmatrix} = -(-2) = 2$.', '$1(-12) + 2(3) + 3(2) = -12 + 6 + 6 = 0$.'],
            ans: 'The sum is 0, as expected for entries of $R_1$ with cofactors of $R_2$.' }
        ],
        rules: [
          ['Cofactor = sign × minor.', 'The sign depends only on the position $(i, j)$, never on the entry itself.'],
          ['Own cofactors give $|A|$, other cofactors give 0.', 'Both rows (or both columns) must be used in full. Mixing a row with a column gives nothing useful.']
        ],
        hooks: [['Cover and compute.', 'Cover the row and the column of the entry with two fingers. What you still see is the minor.'], ['Even keeps, odd flips.', '$i + j$ even: cofactor equals minor. $i + j$ odd: change the sign.']],
        mist: ['Giving the minor when the cofactor is asked, or the other way round.', 'Multiplying the cofactor by the entry when only the cofactor is asked.', 'Using $(-1)^{i+j}$ with the value of the entry in place of its position.'],
        board: 'One-mark questions asking for a single minor or cofactor, or for the value of a row-times-other-row cofactor sum (answer 0).',
        jee: 'Used as a tool. The zero-sum result explains many adjoint identities.',
        sim: 'expand', sim2: 'adjinv' }
      ,
      { id: 'adj', icon: '🔁', name: 'Adjoint and inverse of a matrix',
        idea: 'The adjoint of a square matrix is the transpose of its matrix of cofactors. Its key property is that $A$ times $\\text{adj}\\,A$, in either order, is $|A|$ times the identity matrix. Dividing by $|A|$ gives the inverse, so the inverse exists only when $|A| \\ne 0$. A matrix with $|A| = 0$ is called singular and has no inverse. A matrix with $|A| \\ne 0$ is non-singular and is invertible.',
        f: [
          ['\\text{adj}\\,A = [A_{ij}]^T', 'Transpose of the cofactor matrix. The cofactors of row 1 become column 1.'],
          ['\\text{adj}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}', 'Order 2 shortcut: swap the diagonal entries, change the signs of the other two.'],
          ['A(\\text{adj}\\,A) = (\\text{adj}\\,A)A = |A|\\,I', 'True for every square matrix, singular or not.'],
          ['A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A', 'Only when $|A| \\ne 0$.'],
          ['|A| = 0 \\iff A \\text{ is singular}', 'A square matrix is invertible if and only if it is non-singular.'],
          ['AB = BA = I \\Rightarrow B = A^{-1}', 'Definition of the inverse. The inverse, when it exists, is unique.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Find the inverse of $A = \\begin{bmatrix} 5 & 2 \\\\ 3 & 4 \\end{bmatrix}$.',
            steps: ['$|A| = 5(4) - 2(3) = 14 \\ne 0$, so $A^{-1}$ exists.', '$\\text{adj}\\,A = \\begin{bmatrix} 4 & -2 \\\\ -3 & 5 \\end{bmatrix}$ (swap diagonal, change signs of the rest).', '$A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$.'],
            ans: '$A^{-1} = \\dfrac{1}{14}\\begin{bmatrix} 4 & -2 \\\\ -3 & 5 \\end{bmatrix}$.' },
          { tag: 'Board 5 marks', q: 'Find $\\text{adj}\\,A$ and $A^{-1}$ for $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 1 & 0 & 6 \\end{bmatrix}$.',
            steps: ['$A_{11} = 24$, $A_{12} = -(0 - 5) = 5$, $A_{13} = 0 - 4 = -4$.', '$A_{21} = -(12 - 0) = -12$, $A_{22} = 6 - 3 = 3$, $A_{23} = -(0 - 2) = 2$.', '$A_{31} = 10 - 12 = -2$, $A_{32} = -(5 - 0) = -5$, $A_{33} = 4 - 0 = 4$.', '$|A| = 1(24) + 2(5) + 3(-4) = 22 \\ne 0$.', '$\\text{adj}\\,A = \\begin{bmatrix} 24 & -12 & -2 \\\\ 5 & 3 & -5 \\\\ -4 & 2 & 4 \\end{bmatrix}$ (cofactor matrix transposed).', 'Check one row: $R_1$ of $A$ with $C_1$ of $\\text{adj}\\,A$ gives $24 + 10 - 12 = 22$.'],
            ans: '$A^{-1} = \\dfrac{1}{22}\\begin{bmatrix} 24 & -12 & -2 \\\\ 5 & 3 & -5 \\\\ -4 & 2 & 4 \\end{bmatrix}$.' },
          { tag: 'Board 3 marks', q: 'For $A = \\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\end{bmatrix}$ show that $A^2 - 6A + 5I = O$. Hence find $A^{-1}$.',
            steps: ['$A^2 = \\begin{bmatrix} 4 + 3 & 6 + 12 \\\\ 2 + 4 & 3 + 16 \\end{bmatrix} = \\begin{bmatrix} 7 & 18 \\\\ 6 & 19 \\end{bmatrix}$.', '$A^2 - 6A + 5I = \\begin{bmatrix} 7 - 12 + 5 & 18 - 18 \\\\ 6 - 6 & 19 - 24 + 5 \\end{bmatrix} = O$.', '$|A| = 8 - 3 = 5 \\ne 0$, so $A^{-1}$ exists. Multiply $A^2 - 6A + 5I = O$ by $A^{-1}$: $A - 6I + 5A^{-1} = O$.', '$A^{-1} = \\dfrac{1}{5}(6I - A)$.'],
            ans: '$A^{-1} = \\dfrac{1}{5}\\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$.' }
        ],
        rules: [
          ['Adjoint = cofactor matrix transposed.', 'For order 2 the shortcut already includes the transpose. Do not transpose again.'],
          ['Check $|A| \\ne 0$ before writing $A^{-1}$.', 'If $|A| = 0$ the adjoint still exists but the inverse does not.'],
          ['Verify with one row of $A(\\text{adj}\\,A)$.', 'A diagonal entry must equal $|A|$ and an off-diagonal entry must be 0.']
        ],
        hooks: [['Cofactors, flip, divide.', 'Cofactor matrix, then transpose, then divide by the determinant.'], ['Swap and sign.', 'Order 2 adjoint: swap $a$ and $d$, put minus on $b$ and $c$.']],
        mist: ['Forgetting to transpose the cofactor matrix.', 'Dividing the adjoint by the wrong determinant or leaving out $\\dfrac{1}{|A|}$.', 'Cancelling a matrix as if it were a number. Multiply by $A^{-1}$ on the same side throughout.'],
        board: 'Inverse of a $3 \\times 3$ matrix is the core of the 5-mark question. “Show that $A$ satisfies an equation, hence find $A^{-1}$” is a common 3-mark question.',
        jee: 'Inverse through a matrix equation, and conditions on a parameter for a matrix to be singular.',
        sim: 'adjinv' },
      { id: 'results', icon: '🧷', name: 'Singular matrices and standard results',
        idea: 'Taking determinants on both sides of $A(\\text{adj}\\,A) = |A|I$ gives a set of short results that are asked directly. For a matrix of order $n$, $|A|I$ has $|A|$ repeated $n$ times on the diagonal, so its determinant is $|A|^n$. That gives $|\\text{adj}\\,A| = |A|^{n-1}$. The inverse of a product reverses the order of the factors. The last two results in the table are for JEE and are not in the CBSE book.',
        f: [
          ['|\\text{adj}\\,A| = |A|^{n-1}', '$A$ of order $n$. For order 3 it is $|A|^2$.'],
          ['|A\\,(\\text{adj}\\,A)| = |A|^n', 'Because $A(\\text{adj}\\,A) = |A|I$ and $|kI| = k^n$.'],
          ['|A^{-1}| = \\dfrac{1}{|A|}', 'From $|A||A^{-1}| = |I| = 1$.'],
          ['(AB)^{-1} = B^{-1}A^{-1}', 'Reversal law. $A$ and $B$ invertible of the same order.'],
          ['(A^T)^{-1} = (A^{-1})^T', 'Inverse and transpose can be taken in either order.'],
          ['\\text{adj}(\\text{adj}\\,A) = |A|^{n-2}A', 'JEE, beyond CBSE 2025-26. $A$ non-singular.'],
          ['|\\text{adj}(\\text{adj}\\,A)| = |A|^{(n-1)^2}', 'JEE, beyond CBSE 2025-26.']
        ],
        ex: [
          { tag: 'Board 1 mark', q: '$A$ is a square matrix of order 3 with $|A| = 5$. Find $|\\text{adj}\\,A|$, $|A^{-1}|$ and $|A\\,(\\text{adj}\\,A)|$.',
            steps: ['$|\\text{adj}\\,A| = |A|^{n-1} = 5^2 = 25$.', '$|A^{-1}| = \\dfrac{1}{|A|} = \\dfrac{1}{5}$.', '$|A\\,(\\text{adj}\\,A)| = |A|^n = 5^3 = 125$.'],
            ans: '$25$, $\\dfrac{1}{5}$ and $125$.' },
          { tag: 'Board 2 marks', q: 'For what values of $k$ is $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ k & 1 & 0 \\\\ 2 & k & 1 \\end{bmatrix}$ singular?',
            steps: ['$A$ is singular when $|A| = 0$.', 'Along $R_1$: $|A| = 1(1 - 0) - 2(k - 0) + 3(k^2 - 2)$.', '$|A| = 3k^2 - 2k - 5 = (3k - 5)(k + 1)$.', '$|A| = 0 \\Rightarrow k = \\dfrac{5}{3}$ or $k = -1$.'],
            ans: '$k = -1$ or $k = \\dfrac{5}{3}$.' },
          { tag: 'Board 3 marks', q: 'For $A = \\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & -2 \\\\ -1 & 3 \\end{bmatrix}$ verify that $(AB)^{-1} = B^{-1}A^{-1}$.',
            steps: ['$AB = \\begin{bmatrix} 2 - 3 & -4 + 9 \\\\ 1 - 4 & -2 + 12 \\end{bmatrix} = \\begin{bmatrix} -1 & 5 \\\\ -3 & 10 \\end{bmatrix}$, $|AB| = -10 + 15 = 5$.', '$(AB)^{-1} = \\dfrac{1}{5}\\begin{bmatrix} 10 & -5 \\\\ 3 & -1 \\end{bmatrix}$.', '$|A| = 5$, $A^{-1} = \\dfrac{1}{5}\\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$. $|B| = 1$, $B^{-1} = \\begin{bmatrix} 3 & 2 \\\\ 1 & 1 \\end{bmatrix}$.', '$B^{-1}A^{-1} = \\dfrac{1}{5}\\begin{bmatrix} 12 - 2 & -9 + 4 \\\\ 4 - 1 & -3 + 2 \\end{bmatrix} = \\dfrac{1}{5}\\begin{bmatrix} 10 & -5 \\\\ 3 & -1 \\end{bmatrix}$.'],
            ans: 'Both sides equal $\\dfrac{1}{5}\\begin{bmatrix} 10 & -5 \\\\ 3 & -1 \\end{bmatrix}$, so the result is verified.' }
        ],
        rules: [
          ['Power in $|\\text{adj}\\,A|$ is one less than the order.', 'Order 2: $|\\text{adj}\\,A| = |A|$. Order 3: $|A|^2$.'],
          ['Inverse of a product reverses the order.', '$(AB)^{-1}$ is not $A^{-1}B^{-1}$ unless $A$ and $B$ commute.'],
          ['Product of non-singular matrices is non-singular.', 'If either factor is singular the product is singular, because $|AB| = |A||B|$.']
        ],
        hooks: [['Socks and shoes.', 'You put on socks then shoes, and undo them in the reverse order. So $(AB)^{-1} = B^{-1}A^{-1}$.'], ['Adjoint loses one power.', '$|A\\,\\text{adj}\\,A| = |A|^n$, and one $|A|$ belongs to $A$, so $\\text{adj}\\,A$ keeps $n - 1$.']],
        mist: ['Writing $|\\text{adj}\\,A| = |A|^n$ or $|A|^3$ for a $3 \\times 3$ matrix. It is $|A|^2$.', 'Writing $(AB)^{-1} = A^{-1}B^{-1}$.', 'Writing $|A^{-1}| = -|A|$. It is the reciprocal.'],
        board: 'Direct one-mark MCQs and assertion-reason questions on $|\\text{adj}\\,A|$, $|A^{-1}|$, $|kA|$ and singular matrices.',
        jee: 'Chains such as $|2\\,\\text{adj}(3A)|$ or $|\\text{adj}(\\text{adj}\\,A)|$. Apply $|kA| = k^n|A|$ and $|\\text{adj}\\,A| = |A|^{n-1}$ from the outside in.',
        sim: 'adjinv' }
      ,
      { id: 'system', icon: '🧮', name: 'Systems of linear equations: matrix method',
        idea: 'A system of linear equations can be written as one matrix equation $AX = B$, where $A$ holds the coefficients, $X$ the unknowns and $B$ the constants. If $|A| \\ne 0$ the system has exactly one solution, $X = A^{-1}B$. If $|A| = 0$ you compute $(\\text{adj}\\,A)B$. When it is not the zero matrix there is no solution. When it is the zero matrix the system has either infinitely many solutions or none, and you decide by solving. A system with at least one solution is called consistent, and one with no solution is inconsistent.',
        f: [
          ['AX = B', '$A$ = coefficient matrix, $X$ = column of unknowns, $B$ = column of constants.'],
          ['X = A^{-1}B = \\dfrac{1}{|A|}(\\text{adj}\\,A)\\,B', '$|A| \\ne 0$: consistent with a unique solution.'],
          ['|A| = 0,\\ (\\text{adj}\\,A)B \\ne O', 'Inconsistent: no solution.'],
          ['|A| = 0,\\ (\\text{adj}\\,A)B = O', 'Either infinitely many solutions or no solution. Put one unknown equal to $k$ and solve to decide.'],
          ['AB = kI \\Rightarrow A^{-1} = \\dfrac{1}{k}B', 'When a question gives the product first, read the inverse from it.']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Solve by the matrix method: $2x + 5y = 1$, $3x + 2y = 7$.',
            steps: ['$AX = B$ with $A = \\begin{bmatrix} 2 & 5 \\\\ 3 & 2 \\end{bmatrix}$, $X = \\begin{bmatrix} x \\\\ y \\end{bmatrix}$, $B = \\begin{bmatrix} 1 \\\\ 7 \\end{bmatrix}$.', '$|A| = 4 - 15 = -11 \\ne 0$, so the solution is unique.', '$\\text{adj}\\,A = \\begin{bmatrix} 2 & -5 \\\\ -3 & 2 \\end{bmatrix}$.', '$X = -\\dfrac{1}{11}\\begin{bmatrix} 2 & -5 \\\\ -3 & 2 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 7 \\end{bmatrix} = -\\dfrac{1}{11}\\begin{bmatrix} -33 \\\\ 11 \\end{bmatrix}$.', 'Check: $2(3) + 5(-1) = 1$ and $3(3) + 2(-1) = 7$.'],
            ans: '$x = 3$, $y = -1$.' },
          { tag: 'Board 5 marks', q: 'Solve by the matrix method: $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$.',
            steps: ['$A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & -1 & 1 \\\\ 1 & 2 & -1 \\end{bmatrix}$, $B = \\begin{bmatrix} 6 \\\\ 3 \\\\ 2 \\end{bmatrix}$, and $AX = B$.', '$|A| = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = 7 \\ne 0$.', 'Cofactors: $A_{11} = -1$, $A_{12} = 3$, $A_{13} = 5$, $A_{21} = 3$, $A_{22} = -2$, $A_{23} = -1$, $A_{31} = 2$, $A_{32} = 1$, $A_{33} = -3$.', '$\\text{adj}\\,A = \\begin{bmatrix} -1 & 3 & 2 \\\\ 3 & -2 & 1 \\\\ 5 & -1 & -3 \\end{bmatrix}$.', '$(\\text{adj}\\,A)B = \\begin{bmatrix} -6 + 9 + 4 \\\\ 18 - 6 + 2 \\\\ 30 - 3 - 6 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 14 \\\\ 21 \\end{bmatrix}$.', '$X = \\dfrac{1}{7}\\begin{bmatrix} 7 \\\\ 14 \\\\ 21 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$.', 'Check: $1 + 2 + 3 = 6$, $2 - 2 + 3 = 3$, $1 + 4 - 3 = 2$.'],
            ans: '$x = 1$, $y = 2$, $z = 3$.' },
          { tag: 'Board 3 marks', q: 'Examine the consistency of (i) $x + 2y = 3$, $2x + 4y = 7$ and (ii) $x + 2y = 3$, $2x + 4y = 6$.',
            steps: ['In both, $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$, $|A| = 4 - 4 = 0$, $\\text{adj}\\,A = \\begin{bmatrix} 4 & -2 \\\\ -2 & 1 \\end{bmatrix}$.', '(i) $(\\text{adj}\\,A)B = \\begin{bmatrix} 12 - 14 \\\\ -6 + 7 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 1 \\end{bmatrix} \\ne O$. No solution.', '(ii) $(\\text{adj}\\,A)B = \\begin{bmatrix} 12 - 12 \\\\ -6 + 6 \\end{bmatrix} = O$. Solve to decide.', '(ii) Put $y = k$. Then $x = 3 - 2k$, and the second equation gives $2(3 - 2k) + 4k = 6$, true for every $k$.'],
            ans: '(i) is inconsistent. (ii) is consistent with infinitely many solutions $x = 3 - 2k$, $y = k$.' }
        ],
        rules: [
          ['$|A| \\ne 0$ means exactly one solution.', 'This holds whatever $B$ is, including $B = O$, where the only solution is $X = O$.'],
          ['$(\\text{adj}\\,A)B \\ne O$ with $|A| = 0$ means no solution.', '$(\\text{adj}\\,A)B = O$ does not by itself prove infinitely many solutions. You must check.'],
          ['Multiply in the order $A^{-1}B$.', '$BA^{-1}$ is usually not even defined.'],
          ['Write missing variables with coefficient 0.', 'For $2x + z = 5$ the row of $A$ is $2,\\ 0,\\ 1$.']
        ],
        hooks: [['A, X, B, then “A inverse B”.', 'Coefficients, unknowns, constants, then $X = A^{-1}B$.'], ['Zero determinant: ask the adjoint.', '$(\\text{adj}\\,A)B$ not zero: stop, no solution. Zero: keep solving.']],
        mist: ['Writing the equations in different variable orders and so building the wrong $A$.', 'Using the cofactor matrix without transposing it.', 'Stopping at $X = A^{-1}B$ without stating $x$, $y$ and $z$.', 'Concluding “infinitely many solutions” from $(\\text{adj}\\,A)B = O$ without checking.'],
        board: 'The 5-mark question: three equations, often from a word problem (costs, ages, numbers), or “find $A^{-1}$ and hence solve” or “find $AB$ and use it to solve”. The CBSE syllabus asks for solving only systems with a unique solution.',
        jee: 'Values of parameters for a unique solution, no solution or infinitely many solutions.',
        sim: 'system' },
      { id: 'jee', icon: '🚀', name: 'Properties and Cramer’s rule (JEE / enrichment, beyond CBSE 2025-26)',
        idea: '<b>JEE / enrichment, beyond CBSE 2025-26.</b> The rationalised NCERT book removed the properties of determinants, but JEE Main questions are still solved fastest with them. Row and column operations let you create zeros or common factors before expanding. Cramer’s rule solves a system with determinants only: replace one column of the coefficient determinant $D$ by the constants to get $D_x$, $D_y$, $D_z$. In a board answer use the matrix method, because that is what the board question asks for.',
        f: [
          ['R_i \\leftrightarrow R_j:\\ \\Delta \\to -\\Delta', 'Interchanging two rows (or two columns) changes the sign.'],
          ['\\text{two identical rows} \\Rightarrow \\Delta = 0', 'Also when two rows or two columns are proportional.'],
          ['R_i \\to kR_i:\\ \\Delta \\to k\\Delta', 'A common factor of one row or column can be taken outside.'],
          ['R_i \\to R_i + kR_j:\\ \\Delta \\text{ unchanged}', 'The main tool for making zeros. Works for columns too.'],
          ['x = \\dfrac{D_x}{D},\\ y = \\dfrac{D_y}{D},\\ z = \\dfrac{D_z}{D}', 'Cramer’s rule, when $D \\ne 0$. $D_x$ is $D$ with the $x$-column replaced by the constants.'],
          ['D = 0,\\ \\text{some } D_x, D_y, D_z \\ne 0', 'No solution. If all of them are 0 the system has infinitely many solutions or none.'],
          ['AX = O \\text{ has } X \\ne O \\iff |A| = 0', 'A homogeneous system has a non-trivial solution only when the determinant is zero.']
        ],
        ex: [
          { tag: 'JEE', q: 'Without expanding, show that $\\begin{vmatrix} 1 & a & b + c \\\\ 1 & b & c + a \\\\ 1 & c & a + b \\end{vmatrix} = 0$.',
            steps: ['Apply $C_3 \\to C_3 + C_2$. Every entry of $C_3$ becomes $a + b + c$.', 'Take $(a + b + c)$ common from $C_3$.', '$\\Delta = (a + b + c)\\begin{vmatrix} 1 & a & 1 \\\\ 1 & b & 1 \\\\ 1 & c & 1 \\end{vmatrix}$', '$C_1$ and $C_3$ are identical, so the determinant is 0.'],
            ans: '$\\Delta = 0$.' },
          { tag: 'JEE', q: 'Solve by Cramer’s rule: $2x + 5y = 1$, $3x + 2y = 7$.',
            steps: ['$D = \\begin{vmatrix} 2 & 5 \\\\ 3 & 2 \\end{vmatrix} = 4 - 15 = -11$.', '$D_x = \\begin{vmatrix} 1 & 5 \\\\ 7 & 2 \\end{vmatrix} = 2 - 35 = -33$.', '$D_y = \\begin{vmatrix} 2 & 1 \\\\ 3 & 7 \\end{vmatrix} = 14 - 3 = 11$.', '$x = \\dfrac{-33}{-11} = 3$, $y = \\dfrac{11}{-11} = -1$.'],
            ans: '$x = 3$, $y = -1$, the same as by the matrix method.' },
          { tag: 'JEE', q: 'For the system $x + y + z = 5$, $x + 2y + 3z = 9$, $x + 2y + \\lambda z = \\mu$, find when it has a unique solution, no solution and infinitely many solutions.',
            steps: ['$D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 2 & \\lambda \\end{vmatrix} = (2\\lambda - 6) - (\\lambda - 3) + 0 = \\lambda - 3$.', '$D \\ne 0$, that is $\\lambda \\ne 3$: unique solution for every $\\mu$.', 'If $\\lambda = 3$ the last two equations have the same left side, $x + 2y + 3z$.', '$\\mu = 9$: the two equations coincide, leaving two equations in three unknowns that are consistent.', '$\\mu \\ne 9$: the two equations contradict each other.'],
            ans: 'Unique for $\\lambda \\ne 3$. Infinitely many for $\\lambda = 3$, $\\mu = 9$. None for $\\lambda = 3$, $\\mu \\ne 9$.' }
        ],
        rules: [
          ['Adding a multiple of another row changes nothing.', 'Replacing $R_i$ by $kR_i + R_j$ multiplies the determinant by $k$. Keep the coefficient of the row being replaced equal to 1.'],
          ['$D \\ne 0$ gives a unique solution.', 'With $D = 0$ and $D_x = D_y = D_z = 0$ a three-variable system can still have no solution, for example three parallel planes.'],
          ['Use the matrix method in the board exam.', 'Cramer’s rule is fine for checking your answer in rough work.']
        ],
        hooks: [['Swap flips, same kills, add keeps.', 'Interchange changes the sign, identical rows give zero, adding a multiple of another row keeps the value.'], ['Replace the column you want.', 'For $D_y$ replace the $y$-column of $D$ by the constants.']],
        mist: ['Using row operations to “evaluate” in a board answer and calling it a property from the book. It is no longer in the CBSE book, though it is valid mathematics.', 'Taking a common factor out of the whole determinant as if it came from one row.', 'Declaring infinitely many solutions as soon as $D = 0$.'],
        board: 'Not examined by name in CBSE 2025-26. Expansion along a row or column is enough for every board question.',
        jee: 'Parameter questions on the number of solutions appear in most years. Properties are used to evaluate determinants with symmetric entries quickly.',
        sim: 'system', sim2: 'para' }
      /*T-END*/
    ],
    SIMS: [
      { id: 'expand', icon: '🔢', title: 'Expand a 3 × 3 determinant', desc: 'Pick any row or column and see each minor, its sign and the sum.' },
      { id: 'tri', icon: '📐', title: 'Area of a triangle', desc: 'Drag three points and read the area from the determinant, including the collinear case.' },
      { id: 'adjinv', icon: '🔁', title: 'Cofactors, adjoint and inverse', desc: 'Choose a matrix and follow cofactors to adjoint to inverse, with the check $A(\\text{adj}\\,A) = |A|I$.' },
      { id: 'system', icon: '🧮', title: 'Solve a system by matrices', desc: 'Choose a system and see the test on $|A|$ and $(\\text{adj}\\,A)B$, then the solution.' },
      { id: 'para', icon: '▱', title: 'Determinant as signed area', desc: 'Move two column vectors and watch the parallelogram area, its sign and the zero case.' }
    ],
    S: { e11: 2, e12: -1, e13: 3, e21: 0, e22: 4, e23: 1, e31: 5, e32: 2, e33: -2, eline: 'R1',
      tx1: -4, ty1: -2, tx2: 4, ty2: -1, tx3: 1, ty3: 4, am: 'a', sy: 'u3', pa: 3, pc: 1, pb: 1, pd: 2, pord: 'uv' },
    SIM: SIM,
    sheet: [
      { title: 'Solving $AX = B$: which case are you in?', head: ['Test', 'Conclusion', 'What to write'],
        rows: [
          ['$|A| \\ne 0$', 'Consistent, unique solution', '$X = A^{-1}B = \\dfrac{1}{|A|}(\\text{adj}\\,A)B$'],
          ['$|A| = 0$, $(\\text{adj}\\,A)B \\ne O$', 'Inconsistent, no solution', 'State that the system has no solution.'],
          ['$|A| = 0$, $(\\text{adj}\\,A)B = O$', 'Either infinitely many solutions or no solution', 'Put one variable equal to $k$ and solve the rest to decide.']
        ], note: 'A system is consistent when it has at least one solution.' },
      { title: 'Determinant results for a square matrix of order $n$', head: ['Quantity', 'Value', 'For $n = 3$, $|A| = 2$'],
        rows: [
          ['$|kA|$', '$k^n|A|$', '$|3A| = 27 \\times 2 = 54$'],
          ['$|A^{-1}|$', '$\\dfrac{1}{|A|}$', '$\\dfrac{1}{2}$'],
          ['$|\\text{adj}\\,A|$', '$|A|^{n-1}$', '$2^2 = 4$'],
          ['$|A\\,\\text{adj}\\,A|$', '$|A|^n$', '$2^3 = 8$'],
          ['$|\\text{adj}(\\text{adj}\\,A)|$ (JEE)', '$|A|^{(n-1)^2}$', '$2^4 = 16$']
        ] }
    ],
    exam: { lead: 'This chapter rewards a fixed routine: determinant, cofactors, adjoint, inverse, then multiply and check.',
      memory: ['The expansion of a $3 \\times 3$ determinant along any row or column, with the sign pattern.', 'Area of a triangle as a determinant and the collinearity test.', 'The definition of minor, cofactor and adjoint, and the shortcut for the adjoint of a $2 \\times 2$ matrix.', '$A(\\text{adj}\\,A) = (\\text{adj}\\,A)A = |A|I$ and $A^{-1} = \\dfrac{1}{|A|}\\text{adj}\\,A$.', '$|\\text{adj}\\,A| = |A|^{n-1}$, $|kA| = k^n|A|$, $|A^{-1}| = \\dfrac{1}{|A|}$, $(AB)^{-1} = B^{-1}A^{-1}$.', 'The three cases for $AX = B$ and the meaning of consistent and inconsistent.'],
      board: ['In the 5-mark system question write $A$, $X$, $B$ and the line $AX = B$ first. It carries a mark.', 'Show $|A|$ and say “$|A| \\ne 0$, so $A^{-1}$ exists” before finding the adjoint.', 'List all nine cofactors with their signs. A slip is then easy to find and costs one mark, not five.', 'Remember to transpose the cofactor matrix to get the adjoint.', 'Substitute your answer in all the equations. It takes half a minute and catches most errors.', 'If the question gives a product $AB$ equal to $kI$, use $A^{-1} = \\dfrac{1}{k}B$. Do not recompute the inverse.'],
      jee: ['Use $|\\text{adj}\\,A| = |A|^{n-1}$ and $\\text{adj}(\\text{adj}\\,A) = |A|^{n-2}A$ in one line. Do not compute an adjoint.', 'For a system with a parameter, find $D$ first. $D \\ne 0$ gives the unique-solution values at once.', 'When $D = 0$, test $D_x$, $D_y$, $D_z$ or reduce the equations to separate no solution from infinitely many.', 'A homogeneous system has a non-zero solution only when $D = 0$.', 'Use row and column operations to create zeros before expanding. This is JEE practice, beyond CBSE 2025-26.'],
      plan: [['Days 1 and 2', 'Expansions along every row and column, area of a triangle, collinearity and the line through two points. Do the first two labs.'], ['Days 3 and 4', 'Minors, cofactors, adjoint and inverse of $2 \\times 2$ and $3 \\times 3$ matrices. Verify $A(\\text{adj}\\,A) = |A|I$ each time.'], ['Days 5 and 6', 'Ten systems by the matrix method, including two word problems and one with $|A| = 0$. Time yourself: 8 minutes each.'], ['Day 7', 'JEE students: properties of determinants and Cramer’s rule. Board students: redo the sample-paper questions in the Past papers tab.']] }
  });
})();
