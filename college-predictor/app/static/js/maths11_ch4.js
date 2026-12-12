/* Maths Studio (Class 11): Chapter 4, Complex Numbers and Quadratic Equations. Data and labs for maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var PI = Math.PI, NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function piT(k, d) { if (k === 0) return '0'; var g = gcd(k, d), n = Math.abs(k / g), m = d / g, s = k < 0 ? '-' : '', top = (n === 1 ? '' : n) + '\\pi'; return m === 1 ? s + top : s + '\\dfrac{' + top + '}{' + m + '}'; }
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  /* a chain of equal expressions as separate pieces, so long working wraps on a phone */
  function chain(parts) { return parts.map(function (p, i) { return H.tex((i ? '=' : '') + p); }).join(' '); }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  /* a + ib as TeX from decimals */
  function cxT(a, b, d) {
    d = d == null ? 3 : d; a = +(+a).toFixed(d); b = +(+b).toFixed(d);
    var B = tn(Math.abs(b), d), im = (B === '1' ? '' : B) + 'i';
    if (b === 0) return tn(a, d); if (a === 0) return (b < 0 ? '-' : '') + im; return tn(a, d) + (b < 0 ? '-' : '+') + im;
  }
  /* (n1 + i n2)/den as TeX with fractions in lowest terms */
  function cxF(n1, n2, den) {
    var re = H.frac(n1, den), im = H.frac(Math.abs(n2), den), imT = (im === '1' ? '' : im) + 'i';
    if (n2 === 0) return re; if (n1 === 0) return (n2 < 0 ? '-' : '') + imT; return re + (n2 < 0 ? '-' : '+') + imT;
  }
  /* √m for a whole number m, simplified: k√r */
  function surd(m) { var k = 1, i; for (i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; } return m === 1 ? String(k) : (k === 1 ? '' : k) + '\\sqrt{' + m + '}'; }
  /* Argand axes with the same scale on both axes; R is the least half-width needed */
  function argAxes(C, R) {
    var ratio = (C.w - 46) / (C.h - 34), xh, yh;
    if (ratio >= 1) { yh = R; xh = R * ratio; } else { xh = R; yh = R / ratio; }
    return H.axes(C, { xmin: -xh, xmax: xh, ymin: -yh, ymax: yh, xl: 'Re', yl: 'Im' });
  }
  function vec(C, ax, a, b, col, lb, wd) {
    var g = C.g; if (Math.abs(a) + Math.abs(b) > 1e-9) H.arrow(g, ax.X(0), ax.Y(0), ax.X(a), ax.Y(b), col, wd || 2.2); else H.dot(g, ax.X(0), ax.Y(0), col, 5);
    if (lb) H.labIn(g, lb, ax.X(a) + (a >= 0 ? 7 : -7), ax.Y(b) + (b >= 0 ? -7 : 15), col, a >= 0 ? 'left' : 'right', 'bold 12px sans-serif', C.w);
  }
  function quadName(x, y) { if (x === 0 && y === 0) return 'the origin'; if (y === 0) return x > 0 ? 'the positive real axis' : 'the negative real axis'; if (x === 0) return y > 0 ? 'the positive imaginary axis' : 'the negative imaginary axis'; return 'quadrant ' + (x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III')); }

  /* ---- lab 1: powers of i and √(−a)√(−b) ---- */
  var IV = ['1', 'i', '-1', '-i'], IXY = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  SIM.ipow = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('im', [['pow', 'Powers $i^n$'], ['root', '$\\sqrt{-a}\\,\\sqrt{-b}$']]) + '</div>' +
        (S.im === 'root' ? H.slider('ira', '$a$', 1, 25, 1) + H.slider('irb', '$b$', 1, 25, 1) : H.slider('ipn', 'power $n$', -12, 40, 1)) +
        H.canvas('ipow-cv', 290) + '<div class="oc-out" id="ipow-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('ipow-cv'); if (!C) return; var g = C.g;
      if (S.im === 'root') {
        var a = Math.round(+S.ira), b = Math.round(+S.irb), ra = Math.sqrt(a), rb = Math.sqrt(b), p = Math.sqrt(a * b);
        var ax = argAxes(C, p * 1.15 + 0.4);
        vec(C, ax, 0, ra, NAVY, '√(−' + a + ')', 2.2); vec(C, ax, 0, rb, VIO, '', 2.2); H.labIn(g, '√(−' + b + ')', ax.X(0) - 8, ax.Y(rb) - 6, VIO, 'right', 'bold 12px sans-serif', C.w);
        vec(C, ax, -p, 0, GREEN, 'correct: −' + H.fx(p, 2), 3);
        H.line(g, ax.X(0), ax.Y(0) + 6, ax.X(p), ax.Y(0) + 6, RED, 2, [5, 4]); H.labIn(g, 'wrong: +' + H.fx(p, 2), ax.X(p), ax.Y(0) + 22, RED, 'right', 'bold 12px sans-serif', C.w);
        var sa = surd(a), sb = surd(b), sab = surd(a * b), ia = /^\d+$/.test(sa) ? sa + 'i' : 'i' + sa, ib = /^\d+$/.test(sb) ? sb + 'i' : 'i' + sb;
        out('ipow-out', [
          '<b>Step 1, take out i first:</b> ' + H.tex('\\sqrt{-' + a + '}=' + ia) + ' and ' + H.tex('\\sqrt{-' + b + '}=' + ib) + '.',
          '<b>Step 2, multiply:</b> ' + chain(['\\sqrt{-' + a + '}\\,\\sqrt{-' + b + '}', '(' + ia + ')(' + ib + ')', 'i^2\\sqrt{' + (a * b) + '}', '-' + sab]) + (/\\sqrt/.test(sab) ? ' ' + H.tex('\\approx -' + tn(p, 3)) : '') + '.',
          '<b style="color:' + RED + '">Tempting:</b> ' + chain(['\\sqrt{(-' + a + ')(-' + b + ')}', '\\sqrt{' + (a * b) + '}', sab]) + '. Wrong sign: ' + H.tex('\\sqrt{x}\\sqrt{y}=\\sqrt{xy}') + ' is true only when x and y are not both negative.',
          'On the Argand plane each ' + H.tex('\\sqrt{-k}') + ' points up the imaginary axis. Multiplying two of them turns a quarter turn twice, so the product lands on the <b>negative</b> real axis.'
        ]);
        return;
      }
      var n = Math.round(+S.ipn), r = ((n % 4) + 4) % 4, q = (n - r) / 4, ax2 = argAxes(C, 1.6), i, U = ax2.X(1) - ax2.X(0);
      g.strokeStyle = '#c9d1e3'; g.lineWidth = 1.4; g.beginPath(); g.arc(ax2.X(0), ax2.Y(0), U, 0, 2 * PI); g.stroke();
      IXY.forEach(function (p, k) { H.dot(g, ax2.X(p[0]), ax2.Y(p[1]), k === r ? OR : GREY, k === r ? 7 : 4); H.labIn(g, IV[k].replace('-', '−'), ax2.X(p[0]) + (p[0] < 0 ? -10 : 8), ax2.Y(p[1]) + (p[1] < 0 ? 16 : -6), k === r ? OR : GREY, p[0] < 0 ? 'right' : 'left', 'bold 12px sans-serif', C.w); });
      var tot = n * PI / 2, steps = Math.max(8, Math.abs(n) * 12);
      if (n !== 0) { g.strokeStyle = VIO; g.lineWidth = 1.5; g.beginPath(); for (i = 0; i <= steps; i++) { var t = tot * i / steps, rr = 0.22 + 0.6 * i / steps; if (i) g.lineTo(ax2.X(rr * Math.cos(t)), ax2.Y(rr * Math.sin(t))); else g.moveTo(ax2.X(rr), ax2.Y(0)); } g.stroke(); }
      vec(C, ax2, IXY[r][0], IXY[r][1], OR, '', 3);
      H.labIn(g, Math.abs(n) + ' quarter turn' + (Math.abs(n) === 1 ? '' : 's') + (n < 0 ? ' clockwise' : n > 0 ? ' anticlockwise' : ''), ax2.l + 6, ax2.t + 12, VIO, 'left', 'bold 11px sans-serif', C.w);
      var lines = [
        '<b>Divide by 4:</b> ' + H.tex(n + '=4\\times' + (q < 0 ? '(' + q + ')' : q) + '+' + r) + ', remainder ' + H.tex(r) + ' (always between 0 and 3).',
        '<b>So</b> ' + chain(['i^{' + n + '}', '(i^4)^{' + q + '}\\cdot i^{' + r + '}', '1\\cdot i^{' + r + '}', IV[r]])
      ];
      if (n < 0) { var m = -n, r2 = m % 4; lines.push('<b>Check another way:</b> ' + chain(['i^{' + n + '}', '\\dfrac{1}{i^{' + m + '}}', '\\dfrac{1}{' + IV[r2] + '}', IV[r]]) + (r2 % 2 === 1 ? ', using ' + H.tex('\\dfrac{1}{i}=\\dfrac{i}{i^2}=-i') + '.' : '.')); }
      lines.push('Each power of i is a quarter turn anticlockwise on the Argand plane; four turns bring you back to 1, so ' + H.tex('i^{' + n + '}+i^{' + (n + 1) + '}+i^{' + (n + 2) + '}+i^{' + (n + 3) + '}=0') + '.');
      out('ipow-out', lines);
    }
  };

  /* ---- lab 2: add, subtract, multiply ---- */
  SIM.arith = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('op', [['add', '$z_1+z_2$'], ['sub', '$z_1-z_2$'], ['mul', '$z_1z_2$']]) + '</div>' +
        H.slider('aa', '$a$ in $z_1=a+ib$', -4, 4, 0.5) + H.slider('ab', '$b$ in $z_1$', -4, 4, 0.5) + H.slider('ac', '$c$ in $z_2=c+id$', -4, 4, 0.5) + H.slider('ad', '$d$ in $z_2$', -4, 4, 0.5) +
        H.canvas('arith-cv', 300) + '<div class="oc-out" id="arith-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('arith-cv'); if (!C) return;
      var a = +S.aa, b = +S.ab, c = +S.ac, d = +S.ad, op = S.op === 'sub' || S.op === 'mul' ? S.op : 'add', g = C.g;
      var x = op === 'add' ? a + c : op === 'sub' ? a - c : a * c - b * d, y = op === 'add' ? b + d : op === 'sub' ? b - d : a * d + b * c;
      var R = Math.max(2, Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d), Math.abs(x), Math.abs(y)) * 1.12 + 0.4, ax = argAxes(C, R);
      if (op === 'add') { H.line(g, ax.X(a), ax.Y(b), ax.X(x), ax.Y(y), VIO, 1.2, [5, 4]); H.line(g, ax.X(c), ax.Y(d), ax.X(x), ax.Y(y), NAVY, 1.2, [5, 4]); }
      if (op === 'sub') { vec(C, ax, -c, -d, '#b9a7e6', '−z₂', 1.6); H.line(g, ax.X(c), ax.Y(d), ax.X(a), ax.Y(b), OR, 1.4, [5, 4]); H.line(g, ax.X(-c), ax.Y(-d), ax.X(x), ax.Y(y), '#b9a7e6', 1.2, [5, 4]); }
      vec(C, ax, a, b, NAVY, 'z₁'); vec(C, ax, c, d, VIO, 'z₂'); vec(C, ax, x, y, OR, op === 'add' ? 'z₁ + z₂' : op === 'sub' ? 'z₁ − z₂' : 'z₁z₂', 3);
      var z1 = cxT(a, b), z2 = cxT(c, d), L;
      if (op === 'mul') {
        var m1 = Math.hypot(a, b), m2 = Math.hypot(c, d);
        L = ['<b>Multiply out:</b> ' + chain(['(' + z1 + ')(' + z2 + ')', tb(a) + '\\cdot' + tb(c) + '+' + tb(a) + '\\cdot' + tb(d) + 'i+' + tb(b) + '\\cdot' + tb(c) + 'i+' + tb(b) + '\\cdot' + tb(d) + 'i^2']),
          '<b>Use</b> ' + H.tex('i^2=-1') + ': ' + chain(['(' + tn(a * c) + '-' + tb(b * d) + ')+(' + tn(a * d) + '+' + tb(b * c) + ')i', cxT(x, y)]),
          '<b>Rule:</b> ' + H.tex('(a+ib)(c+id)=(ac-bd)+i(ad+bc)') + '. The real part is not just ' + H.tex('ac') + ': the ' + H.tex('bd\\,i^2') + ' term is real too.',
          '<b>Modulus check:</b> ' + chain(['|z_1|\\,|z_2|', tn(m1, 3) + '\\times' + tn(m2, 3), tn(m1 * m2, 3)]) + ' and ' + chain(['|z_1z_2|', tn(Math.hypot(x, y), 3)]) + '. Lengths multiply; the angles add (JEE).'];
      } else {
        var s = op === 'add' ? '+' : '-';
        L = ['<b>Real with real, imaginary with imaginary:</b> ' + chain(['(' + z1 + ')' + s + '(' + z2 + ')', '(' + tn(a) + s + tb(c) + ')+(' + tn(b) + s + tb(d) + ')i', cxT(x, y)]),
          op === 'add' ? 'On the Argand plane this is the <b>parallelogram law</b>: ' + H.tex('z_1+z_2') + ' is the far corner of the parallelogram on ' + H.tex('z_1') + ' and ' + H.tex('z_2') + '.'
            : H.tex('z_1-z_2=z_1+(-z_2)') + '. The dashed orange segment from ' + H.tex('z_2') + ' to ' + H.tex('z_1') + ' is the same arrow moved to the origin, so ' + chain(['|z_1-z_2|', tn(Math.hypot(x, y), 3)]) + ' is the distance between the two points.',
          'Addition is commutative and associative, 0 is the identity and ' + H.tex('-z') + ' is the additive inverse.'];
      }
      out('arith-out', L);
    }
  };

  /* ---- lab 3: division by the conjugate ---- */
  SIM.conj = {
    html: function () {
      return H.slider('da', '$a$ in $z_1=a+ib$', -4, 4, 1) + H.slider('db', '$b$ in $z_1$', -4, 4, 1) + H.slider('dc', '$c$ in $z_2=c+id$', -4, 4, 1) + H.slider('dd', '$d$ in $z_2$', -4, 4, 1) +
        '<div class="oc-ctl">' + H.btn('inv', 'Set $z_1=1$: the inverse of $z_2$') + '</div>' + H.canvas('conj-cv', 280) + '<div class="oc-out" id="conj-out"></div>';
    },
    act: function (n) { if (n === 'inv') { S.da = 1; S.db = 0; } },
    update: function () {
      var C = H.ctx2d('conj-cv'); if (!C) return;
      var a = Math.round(+S.da), b = Math.round(+S.db), c = Math.round(+S.dc), d = Math.round(+S.dd), g = C.g, den = c * c + d * d;
      var qx = den ? (a * c + b * d) / den : 0, qy = den ? (b * c - a * d) / den : 0;
      var ax = argAxes(C, Math.max(2, Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d), Math.abs(qx), Math.abs(qy)) * 1.12 + 0.4);
      H.line(g, ax.X(c), ax.Y(d), ax.X(c), ax.Y(-d), '#b9a7e6', 1.2, [4, 4]);
      vec(C, ax, a, b, NAVY, 'z₁'); vec(C, ax, c, d, VIO, 'z₂'); vec(C, ax, c, -d, '#b9a7e6', 'z̄₂', 1.6);
      if (den) vec(C, ax, qx, qy, OR, 'z₁/z₂', 3);
      var z1 = cxT(a, b), z2 = cxT(c, d), zb = cxT(c, -d);
      if (!den) { out('conj-out', ['<b>' + H.tex('z_2=0') + '</b>: division by zero is not defined. Move ' + H.tex('c') + ' or ' + H.tex('d') + ' away from 0.']); return; }
      var reN = a * c + b * d, imN = b * c - a * d;
      out('conj-out', [
        '<b>Multiply above and below by</b> ' + H.tex('\\bar z_2=' + zb) + ': ' + chain(['\\dfrac{' + z1 + '}{' + z2 + '}', '\\dfrac{(' + z1 + ')(' + zb + ')}{(' + z2 + ')(' + zb + ')}']),
        '<b>Denominator</b> becomes real: ' + chain(['z_2\\bar z_2', tb(c) + '^2+' + tb(d) + '^2', String(den)]) + '.',
        '<b>Numerator:</b> ' + chain(['(' + tn(a) + '\\cdot' + tb(c) + '+' + tb(b) + '\\cdot' + tb(d) + ')+(' + tn(b) + '\\cdot' + tb(c) + '-' + tb(a) + '\\cdot' + tb(d) + ')i', cxT(reN, imN)]) + '.',
        '<b>Answer:</b> ' + chain(['\\dfrac{z_1}{z_2}', '\\dfrac{' + cxT(reN, imN) + '}{' + den + '}', cxF(reN, imN, den)]),
        '<b>Check:</b> ' + chain(['z_2\\times\\dfrac{z_1}{z_2}', cxT(c * qx - d * qy, c * qy + d * qx)]) + ', which is ' + H.tex('z_1') + '. ' + (a === 1 && b === 0 ? 'With ' + H.tex('z_1=1') + ' this is the multiplicative inverse ' + H.tex('z_2^{-1}=\\dfrac{\\bar z_2}{|z_2|^2}') + '.' : 'Multiplying only the denominator by the conjugate changes the value: both must be multiplied.')
      ]);
    }
  };

  /* ---- lab 4: the Argand plane, modulus and conjugate ---- */
  var LASTAX = null;
  function setXY(x, y) {
    S.zx = Math.max(-5, Math.min(5, Math.round(x * 2) / 2)); S.zy = Math.max(-5, Math.min(5, Math.round(y * 2) / 2));
    ['zx', 'zy'].forEach(function (k) { var i = H.$('input[data-k="' + k + '"]'), s = H.$('[data-show="' + k + '"]'); if (i) i.value = S[k]; if (s) s.textContent = H.fx(S[k], 3); });
    SIM.argand.update();
  }
  SIM.argand = {
    html: function () { return H.slider('zx', '$x$ in $z=x+iy$', -5, 5, 0.5) + H.slider('zy', '$y$', -5, 5, 0.5) + '<p class="oc-small" style="margin:4px 0">Or drag on the plane.</p>' + H.canvas('argand-cv', 320) + '<div class="oc-out" id="argand-out"></div>'; },
    update: function () {
      var C = H.ctx2d('argand-cv'); if (!C) return;
      var x = +S.zx, y = +S.zy, g = C.g, ax = argAxes(C, 6), r = Math.hypot(x, y);
      LASTAX = ax;
      H.drag('argand-cv', function (mx, my) { var A = LASTAX; if (!A) return; var o = A.o; setXY(o.xmin + (mx - A.l) / (A.r - A.l) * (o.xmax - o.xmin), o.ymin + (A.b - my) / (A.b - A.t) * (o.ymax - o.ymin)); });
      if (r > 0) { g.strokeStyle = '#c9d1e3'; g.lineWidth = 1.4; g.setLineDash([5, 4]); g.beginPath(); g.arc(ax.X(0), ax.Y(0), ax.X(r) - ax.X(0), 0, 2 * PI); g.stroke(); g.setLineDash([]); }
      H.line(g, ax.X(x), ax.Y(y), ax.X(x), ax.Y(-y), VIO, 1.2, [4, 3]); H.line(g, ax.X(x), ax.Y(y), ax.X(-x), ax.Y(-y), '#b9c2d6', 1.2, [4, 3]);
      [[-x, -y, '−z', GREY], [-x, y, '−z̄', GREY], [x, -y, 'z̄', VIO]].forEach(function (p) { H.dot(g, ax.X(p[0]), ax.Y(p[1]), p[3], 5); H.labIn(g, p[2], ax.X(p[0]) + (p[0] >= 0 ? 8 : -8), ax.Y(p[1]) + (p[1] >= 0 ? -6 : 15), p[3], p[0] >= 0 ? 'left' : 'right', 'bold 12px sans-serif', C.w); });
      vec(C, ax, x, y, NAVY, 'z = ' + H.fx(x, 1) + (y < 0 ? ' − ' : ' + ') + H.fx(Math.abs(y), 1) + 'i', 2.6);
      var r2 = x * x + y * y, m4 = Math.round(4 * r2), rT = m4 % 4 === 0 ? surd(m4 / 4) : '\\dfrac{' + surd(m4) + '}{2}';
      out('argand-out', [
        H.tex('z=' + cxT(x, y)) + ' is the point ' + H.tex('(' + tn(x) + ',\\ ' + tn(y) + ')') + ', on ' + quadName(x, y) + '. Real part on the horizontal axis, imaginary part on the vertical axis.',
        '<b>Modulus</b> (distance from O): ' + chain(['|z|', '\\sqrt{' + tb(x) + '^2+' + tb(y) + '^2}', '\\sqrt{' + tn(r2) + '}', rT]) + (/sqrt/.test(rT) ? ' ' + H.tex('\\approx ' + tn(r, 3)) : '') + '. Every point on the dashed circle has this modulus.',
        '<b>Conjugate</b> ' + chain(['\\bar z', cxT(x, -y)]) + ' is the mirror image in the real axis; ' + H.tex('-z') + ' is the image through O. All four points have the same modulus.',
        chain(['z\\bar z', '(' + cxT(x, y) + ')(' + cxT(x, -y) + ')', tn(r2), '|z|^2']) + ', always real and never negative.',
        chain(['z+\\bar z', tn(2 * x), '2\\,\\text{Re}\\,z']) + ' and ' + chain(['z-\\bar z', cxT(0, 2 * y), '2i\\,\\text{Im}\\,z']) + '.'
      ]);
    }
  };

  /* ---- lab 5: polar form and the principal argument (JEE) ---- */
  var R3 = Math.sqrt(3);
  var PZ = [[1, 1, '1+i'], [-1, R3, '-1+i\\sqrt{3}'], [-R3, -1, '-\\sqrt{3}-i'], [1, -R3, '1-i\\sqrt{3}'], [-3, 0, '-3'], [0, 2, '2i']];
  function angT(deg) { var k = Math.round(deg); return Math.abs(deg - k) < 1e-6 && k % 15 === 0 ? piT(k, 180) : null; }
  SIM.polar = {
    html: function () {
      return H.slider('pzx', '$x$ in $z=x+iy$', -4, 4, 0.5) + H.slider('pzy', '$y$', -4, 4, 0.5) + '<div class="oc-ctl">' + PZ.map(function (p, i) { return H.btn('pz' + i, '$' + p[2] + '$'); }).join('') + '</div>' +
        H.canvas('polar-cv', 300) + '<div class="oc-out" id="polar-out"></div>';
    },
    act: function (n) { var p = PZ[+n.slice(2)]; if (p) { S.pzx = p[0]; S.pzy = p[1]; } },
    update: function () {
      var C = H.ctx2d('polar-cv'); if (!C) return;
      var x = +S.pzx, y = +S.pzy, g = C.g, r = Math.hypot(x, y), ax = argAxes(C, Math.max(1.5, r) + 0.8), pre = null;
      PZ.forEach(function (p) { if (Math.abs(p[0] - x) < 1e-9 && Math.abs(p[1] - y) < 1e-9) pre = p; });
      var zT = pre ? pre[2] : cxT(x, y);
      if (r === 0) { vec(C, ax, 0, 0, OR, 'O'); out('polar-out', [H.tex('z=0') + ' has modulus 0 and <b>no argument</b>: every angle points to the origin. Move the point.']); return; }
      var th = Math.atan2(y, x), al = Math.atan2(Math.abs(y), Math.abs(x)), U = ax.X(1) - ax.X(0), thd = th * 180 / PI, ald = al * 180 / PI;
      function arcP(rad, t0, t1, col, wd) { var i, n = 40; g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); for (i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n, px = ax.X(rad * Math.cos(t)), py = ax.Y(rad * Math.sin(t)); if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.stroke(); }
      arcP(Math.min(0.55 * r, 1.2), 0, th, OR, 2);
      if (x !== 0 && y !== 0) arcP(Math.min(0.35 * r, 0.8), x > 0 ? 0 : (y > 0 ? PI : -PI), th, VIO, 1.6);
      H.line(g, ax.X(x), ax.Y(y), ax.X(x), ax.Y(0), '#b9c2d6', 1.2, [4, 3]);
      vec(C, ax, x, y, NAVY, 'z', 2.6);
      H.labIn(g, 'θ = ' + H.fx(thd, 1) + '°', ax.l + 6, ax.t + 12, OR, 'left', 'bold 12px sans-serif', C.w);
      if (x !== 0 && y !== 0) H.labIn(g, 'α = ' + H.fx(ald, 1) + '°', ax.l + 6, ax.t + 27, VIO, 'left', 'bold 12px sans-serif', C.w);
      var r2 = x * x + y * y, rr = Math.abs(r2 - Math.round(r2)) < 1e-9 ? surd(Math.round(r2)) : '\\sqrt{' + tn(r2) + '}', rApprox = /sqrt/.test(rr) ? '\\approx ' + tn(r, 3) : '';
      var aT = angT(ald), tT = angT(thd), A = aT || tn(al, 3), Th = tT || tn(th, 3), q = x > 0 && y > 0 ? 1 : x < 0 && y > 0 ? 2 : x < 0 && y < 0 ? 3 : x > 0 && y < 0 ? 4 : 0;
      var rule = q === 1 ? '\\theta=\\alpha' : q === 2 ? '\\theta=\\pi-\\alpha' : q === 3 ? '\\theta=-(\\pi-\\alpha)' : q === 4 ? '\\theta=-\\alpha' : '';
      var L = ['<b>Modulus:</b> ' + chain(['r=|' + zT + '|', rr]) + (rApprox ? ' ' + H.tex(rApprox) : '')];
      if (q) {
        L.push('<b>Reference angle:</b> ' + chain(['\\tan\\alpha=\\left|\\dfrac{y}{x}\\right|', tn(Math.abs(y / x), 3)]) + ', so ' + H.tex('\\alpha=' + A) + (aT ? '' : ' rad') + ' (' + H.fx(ald, 1) + '°).');
        L.push('<b>Quadrant ' + ['', 'I', 'II', 'III', 'IV'][q] + ':</b> ' + chain([rule, Th]) + (tT ? '' : ' rad') + ' (' + H.fx(thd, 1) + '°), inside ' + H.tex('(-\\pi,\\pi]') + '.');
        var calc = Math.atan(y / x);
        L.push(q === 2 || q === 3 ? '<b style="color:' + RED + '">Calculator trap:</b> ' + chain(['\\tan^{-1}\\dfrac{y}{x}', tn(calc, 3)]) + ' rad (' + H.fx(calc * 180 / PI, 1) + '°) points into the opposite quadrant. Draw the point first, then use the quadrant rule.'
          : 'Here ' + H.tex('\\tan^{-1}\\dfrac{y}{x}') + ' happens to give the right angle, because x is positive.');
      } else L.push('<b>On an axis:</b> ' + H.tex('\\theta=' + Th) + ' (' + H.fx(thd, 0) + '°). No reference angle is needed.');
      L.push('<b>Polar form:</b> ' + H.tex(zT + '=' + (rr === '1' ? '' : rr) + '\\left(\\cos' + (tT && tT.indexOf('dfrac') > -1 ? '\\left(' + Th + '\\right)' : ' ' + Th) + '+i\\sin' + (tT && tT.indexOf('dfrac') > -1 ? '\\left(' + Th + '\\right)' : ' ' + Th) + '\\right)'));
      out('polar-out', L);
    }
  };

  /* ---- lab 6: quadratic equations with complex roots (JEE) ---- */
  function polyT(a, b, c) {
    function term(k, v, first) { if (k === 0) return ''; var s = k < 0 ? '-' : (first ? '' : '+'), m = Math.abs(k); return s + (v && m === 1 ? '' : tn(m)) + v; }
    var t = term(a, 'x^2', true); t += term(b, 'x', !t); t += term(c, '', !t); return (t || '0') + '=0';
  }
  var QP = [[1, 0, 2, 'x^2+2=0'], [1, 1, 1, 'x^2+x+1=0'], [1, -4, 4, 'x^2-4x+4=0'], [2, -3, -2, '2x^2-3x-2=0']];
  SIM.quad = {
    html: function () {
      return H.slider('qa', '$a$', -3, 3, 0.5) + H.slider('qb', '$b$', -6, 6, 0.5) + H.slider('qc', '$c$', -6, 6, 0.5) + '<div class="oc-ctl">' + QP.map(function (p, i) { return H.btn('q' + i, '$' + p[3] + '$'); }).join('') + '</div>' +
        H.canvas('quad-cv', 240) + '<div style="height:8px"></div>' + H.canvas('quadz-cv', 200) + '<div class="oc-out" id="quad-out"></div>';
    },
    act: function (n) { var p = QP[+n.slice(1)]; if (p) { S.qa = p[0]; S.qb = p[1]; S.qc = p[2]; } },
    update: function () {
      var C = H.ctx2d('quad-cv'), Z = H.ctx2d('quadz-cv'); if (!C || !Z) return;
      var a = +S.qa, b = +S.qb, c = +S.qc, g = C.g;
      if (a === 0) {
        H.axes(C, { xmin: -5, xmax: 5, ymin: -5, ymax: 5, xl: 'x', yl: 'y' }); H.labIn(g, 'a = 0: not a quadratic', C.w / 2, 30, RED, 'center', 'bold 12px sans-serif', C.w);
        argAxes(Z, 2);
        out('quad-out', ['With ' + H.tex('a=0') + ' the equation ' + H.tex(polyT(a, b, c)) + ' is not quadratic. Move ' + H.tex('a') + ' away from 0.']); return;
      }
      var f = function (x) { return a * x * x + b * x + c; }, h = -b / (2 * a), k = f(h), D = b * b - 4 * a * c;
      var ys = [0, k, f(h - 3), f(h + 3)].map(function (v) { return Math.max(-40, Math.min(40, v)); }), lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), pad = Math.max(1, (hi - lo) * 0.12);
      var ax = H.axes(C, { xmin: h - 4, xmax: h + 4, ymin: lo - pad, ymax: hi + pad, xl: 'x', yl: 'y' });
      H.curve(C, ax, f, NAVY, 2.4);
      H.dot(g, ax.X(h), ax.Y(k), VIO, 4);
      var p = -b / (2 * a), qv = Math.sqrt(Math.abs(D)) / (2 * Math.abs(a)), roots;
      if (D >= 0) { roots = [[p - qv, 0], [p + qv, 0]]; roots.forEach(function (rt) { H.dot(g, ax.X(rt[0]), ax.Y(0), GREEN, 6); }); }
      else roots = [[p, qv], [p, -qv]];
      H.labIn(g, 'y = ' + polyT(a, b, c).replace('=0', '').replace(/x\^2/g, 'x²').replace(/\\/g, ''), ax.l + 6, ax.t + 12, NAVY, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, D > 0 ? 'cuts the x-axis twice' : D === 0 ? 'touches the x-axis' : 'never meets the x-axis', ax.l + 6, ax.t + 27, D < 0 ? RED : GREEN, 'left', 'bold 11px sans-serif', C.w);
      var zR = Math.max(1.5, Math.abs(p) + 0.6, qv + 0.6), az = argAxes(Z, zR), gz = Z.g;
      if (D < 0) H.line(gz, az.X(p), az.Y(qv), az.X(p), az.Y(-qv), '#b9a7e6', 1.2, [4, 3]);
      roots.forEach(function (rt, i) { H.dot(gz, az.X(rt[0]), az.Y(rt[1]), D < 0 ? OR : GREEN, 6); });
      H.labIn(gz, D < 0 ? 'roots: a conjugate pair' : 'roots on the real axis', az.l + 6, az.t + 12, D < 0 ? OR : GREEN, 'left', 'bold 11px sans-serif', Z.w);
      var L = ['<b>Equation:</b> ' + H.tex(polyT(a, b, c)) + ' with ' + H.tex('a=' + tn(a) + ',\\ b=' + tn(b) + ',\\ c=' + tn(c)) + '.',
        '<b>Discriminant:</b> ' + chain(['D=b^2-4ac', tb(b) + '^2-4\\cdot' + tb(a) + '\\cdot' + tb(c), tn(D)]) + '.'];
      if (D > 0) L.push('<b>D &gt; 0:</b> two different real roots, ' + chain(['x=\\dfrac{' + tn(-b) + '\\pm\\sqrt{' + tn(D) + '}}{' + tn(2 * a) + '}', tn(p - qv, 3) + ',\\ ' + tn(p + qv, 3)]) + '.');
      else if (D === 0) L.push('<b>D = 0:</b> two equal real roots, ' + chain(['x=-\\dfrac{b}{2a}', tn(p, 3)]) + '. The parabola touches the x-axis at its vertex.');
      else {
        L.push('<b>D &lt; 0:</b> no real root, so the parabola does not meet the x-axis. In complex numbers, ' + H.tex('\\sqrt{D}=\\sqrt{' + tn(D) + '}=i\\sqrt{' + tn(-D) + '}') + '.');
        L.push('<b>Roots:</b> ' + chain(['x=\\dfrac{' + tn(-b) + '\\pm i\\sqrt{' + tn(-D) + '}}{' + tn(2 * a) + '}', cxT(p, qv) + ',\\ ' + cxT(p, -qv)]) + ': a conjugate pair, because the coefficients are real.');
      }
      var sr = roots[0][0] + roots[1][0], pr = D < 0 ? p * p + qv * qv : roots[0][0] * roots[1][0];
      L.push('<b>Check:</b> sum of roots ' + chain([tn(sr, 3), '-\\dfrac{b}{a}']) + ', product ' + chain([tn(pr, 3), '\\dfrac{c}{a}', tn(c / a, 3)]) + '.');
      out('quad-out', L);
    }
  };

  var T = [];
  T.push({
    id: 'iota', icon: '🔑', name: 'Why complex numbers: the number i',
    idea: 'The equation $x^2+1=0$ has no real solution, because the square of a real number is never negative. So we introduce a new number $i$ with $i^2=-1$. Then $\\sqrt{-a}=i\\sqrt{a}$ for $a>0$, and every power of $i$ is one of $1$, $i$, $-1$, $-i$, repeating every four steps.',
    f: [
      ['i=\\sqrt{-1},\\quad i^2=-1', 'The definition (the Greek letter iota).'],
      ['i^3=-i,\\quad i^4=1', 'Then the pattern repeats.'],
      ['i^{4k}=1,\\ i^{4k+1}=i,\\ i^{4k+2}=-1,\\ i^{4k+3}=-i', 'Divide the power by 4 and use the remainder, for any integer $k$.'],
      ['\\dfrac{1}{i}=-i', 'Multiply above and below by $i$: $\\dfrac{i}{i^2}=-i$.'],
      ['\\sqrt{-a}=i\\sqrt{a}\\quad(a>0)', 'Always take $i$ out first.'],
      ['\\sqrt{a}\\sqrt{b}=\\sqrt{ab}\\ \\text{unless }a<0\\text{ and }b<0', 'If both are negative, $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$.'],
      ['i^n+i^{n+1}+i^{n+2}+i^{n+3}=0', 'Any four consecutive powers.']
    ],
    ex: [
      { tag: 'School exam 1 mark', q: 'Evaluate $i^{-39}$.',
        steps: ['$-39=4\\times(-10)+1$, so the remainder is $1$.', '$i^{-39}=(i^4)^{-10}\\cdot i=i$', 'Check: $i^{-39}=\\dfrac{1}{i^{39}}=\\dfrac{1}{i^{3}}=\\dfrac{1}{-i}=i$.'],
        ans: '$i$' },
      { tag: 'School exam 2 marks', q: 'Simplify $\\sqrt{-25}+3\\sqrt{-4}+2\\sqrt{-9}$.',
        steps: ['$\\sqrt{-25}=5i$, $\\sqrt{-4}=2i$, $\\sqrt{-9}=3i$.', 'Sum $=5i+6i+6i$'],
        ans: '$17i$' },
      { tag: 'School exam 3 marks', q: 'Find $\\left[i^{18}+\\left(\\dfrac{1}{i}\\right)^{25}\\right]^3$.',
        steps: ['$i^{18}=i^{16}\\cdot i^2=-1$.', '$\\left(\\dfrac{1}{i}\\right)^{25}=(-i)^{25}=-i^{25}=-i$.', 'So the bracket is $-1-i=-(1+i)$.', '$(1+i)^3=1+3i+3i^2+i^3=1+3i-3-i=-2+2i$', '$[-(1+i)]^3=-(1+i)^3=2-2i$'],
        ans: '$2-2i$' }
    ],
    rules: [['Only the remainder on division by 4 matters.', 'For a negative power the remainder must still be 0, 1, 2 or 3: $-7=4(-2)+1$, so $i^{-7}=i$.'], ['Take $i$ out of each square root before multiplying.', '$\\sqrt{-4}\\sqrt{-9}=(2i)(3i)=-6$, not $\\sqrt{36}=6$.']],
    hooks: [['1, i, −1, −i: a quarter turn each time.', 'Multiplying by $i$ turns a point $90^\\circ$ anticlockwise on the Argand plane.'], ['i squared is minus one, never plus.', 'Every time $i^2$ appears, replace it by $-1$ at once.']],
    mist: ['Writing $\\sqrt{-4}\\sqrt{-9}=\\sqrt{36}=6$.', 'Taking the remainder of $-7$ as $-3$ and reading $i^{-3}$ as $-i$; in fact $i^{-7}=i$.', 'Writing $i^2=\\sqrt{(-1)(-1)}=1$.'],
    board: 'One-mark items on powers of $i$ and square roots of negative numbers, often inside a longer simplification.',
    jee: 'Sums such as $\\sum i^n$, and recognising $i$ inside cube roots of unity and polynomial problems.',
    sim: 'ipow'
  });
  T.push({
    id: 'alg', icon: '➕', name: 'Algebra of complex numbers',
    idea: 'A complex number is $z=a+ib$ with $a$, $b$ real: $a$ is the real part, $b$ the imaginary part. Two complex numbers are equal only when both parts are equal. Add and subtract part by part; multiply like brackets and replace $i^2$ by $-1$. All the usual laws (commutative, associative, distributive) still hold.',
    f: [
      ['z=a+ib,\\quad \\text{Re}\\,z=a,\\ \\text{Im}\\,z=b', 'Both parts are real numbers: $\\text{Im}(3-4i)=-4$, not $-4i$.'],
      ['a+ib=c+id\\iff a=c\\text{ and }b=d', 'One complex equation gives two real equations.'],
      ['(a+ib)\\pm(c+id)=(a\\pm c)+i(b\\pm d)', 'Part by part.'],
      ['(a+ib)(c+id)=(ac-bd)+i(ad+bc)', 'Expand and use $i^2=-1$.'],
      ['z_1+z_2=z_2+z_1,\\quad z_1z_2=z_2z_1', 'Commutative.'],
      ['z_1(z_2+z_3)=z_1z_2+z_1z_3', 'Distributive.'],
      ['(z_1+z_2)^2=z_1^2+2z_1z_2+z_2^2', 'The real-number identities hold, so expand $(a+ib)^3$ as usual.']
    ],
    ex: [
      { tag: 'School exam 2 marks', q: 'Express $(5-3i)^3$ in the form $a+ib$.',
        steps: ['$(5-3i)^3=5^3-3\\cdot 5^2\\cdot 3i+3\\cdot 5\\cdot(3i)^2-(3i)^3$', '$=125-225i+15(-9)-27i^3$', '$=125-225i-135+27i$, since $i^3=-i$', '$=-10-198i$'],
        ans: '$-10-198i$' },
      { tag: 'School exam 2 marks', q: 'Find real $x$ and $y$ if $(1-i)x+(1+i)y=1-3i$.',
        steps: ['LHS $=(x+y)+i(y-x)$.', 'Equate real parts: $x+y=1$. Equate imaginary parts: $y-x=-3$.', 'Adding: $2y=-2$, so $y=-1$ and $x=2$.'],
        ans: '$x=2$, $y=-1$' },
      { tag: 'School exam 3 marks', q: 'Express $\\left(-2-\\dfrac{1}{3}i\\right)^3$ in the form $a+ib$.',
        steps: ['$\\left(-2-\\dfrac{i}{3}\\right)^3=-\\left(2+\\dfrac{i}{3}\\right)^3$', '$\\left(2+\\dfrac{i}{3}\\right)^3=8+3\\cdot 4\\cdot\\dfrac{i}{3}+3\\cdot 2\\cdot\\dfrac{i^2}{9}+\\dfrac{i^3}{27}$', '$=8+4i-\\dfrac{2}{3}-\\dfrac{i}{27}=\\dfrac{22}{3}+\\dfrac{107}{27}i$'],
        ans: '$-\\dfrac{22}{3}-\\dfrac{107}{27}i$' }
    ],
    rules: [['Equate real with real and imaginary with imaginary.', 'This works only when the unknowns $x$, $y$ are known to be real.'], ['Multiply complex numbers as you multiply brackets.', 'Then collect: every $i^2$ becomes $-1$ and moves into the real part.']],
    hooks: [['FOIL, then flip the last sign.', '$(a+ib)(c+id)$: the last product $ib\\cdot id=-bd$ joins the real part.'], ['Im is a real number.', 'The imaginary part is the coefficient $b$, without the $i$.']],
    mist: ['Writing $(a+ib)(c+id)=ac+bd\\,i$.', 'Saying $\\text{Im}(3-4i)=-4i$.', 'Forgetting $i^3=-i$ when expanding a cube.'],
    board: 'Expressing a product, power or quotient in the form $a+ib$ is a standard 2 to 3 mark question.',
    jee: 'Equations in $z$ solved by putting $z=x+iy$ and equating parts.',
    sim: 'arith'
  });
  T.push({
    id: 'div', icon: '➗', name: 'Conjugate, division and inverse',
    idea: 'The conjugate of $z=a+ib$ is $\\bar z=a-ib$. The product $z\\bar z=a^2+b^2$ is real. So to divide by a complex number, multiply the numerator <b>and</b> the denominator by the conjugate of the denominator: the denominator becomes real, and the answer can be written as $a+ib$.',
    f: [
      ['\\bar z=a-ib', 'Change the sign of the imaginary part only.'],
      ['z\\bar z=a^2+b^2=|z|^2', 'Always real and not negative.'],
      ['\\dfrac{z_1}{z_2}=\\dfrac{z_1\\bar z_2}{|z_2|^2},\\quad z_2\\ne 0', 'The division rule.'],
      ['z^{-1}=\\dfrac{\\bar z}{|z|^2}=\\dfrac{a}{a^2+b^2}-i\\dfrac{b}{a^2+b^2}', 'Multiplicative inverse, for $z\\ne 0$.'],
      ['\\overline{z_1\\pm z_2}=\\bar z_1\\pm\\bar z_2,\\quad \\overline{z_1z_2}=\\bar z_1\\bar z_2', 'Conjugate of a sum and of a product.'],
      ['\\overline{\\left(\\dfrac{z_1}{z_2}\\right)}=\\dfrac{\\bar z_1}{\\bar z_2},\\quad \\overline{\\bar z}=z', 'Conjugate of a quotient.']
    ],
    ex: [
      { tag: 'School exam 2 marks', q: 'Find the multiplicative inverse of $2-3i$.',
        steps: ['$z=2-3i$, $\\bar z=2+3i$, $|z|^2=4+9=13$.', '$z^{-1}=\\dfrac{\\bar z}{|z|^2}=\\dfrac{2+3i}{13}$'],
        ans: '$\\dfrac{2}{13}+\\dfrac{3}{13}i$' },
      { tag: 'School exam 3 marks', q: 'Express $\\dfrac{5+\\sqrt{2}\\,i}{1-\\sqrt{2}\\,i}$ in the form $a+ib$.',
        steps: ['Multiply above and below by $1+\\sqrt{2}\\,i$.', 'Numerator: $(5+\\sqrt{2}\\,i)(1+\\sqrt{2}\\,i)=5+5\\sqrt{2}\\,i+\\sqrt{2}\\,i+2i^2=3+6\\sqrt{2}\\,i$', 'Denominator: $1^2+(\\sqrt{2})^2=3$', 'Quotient: $\\dfrac{3+6\\sqrt{2}\\,i}{3}$'],
        ans: '$1+2\\sqrt{2}\\,i$' },
      { tag: 'School exam 2 marks', q: 'Express $\\dfrac{3+2i}{1-i}$ in the form $a+ib$.',
        steps: ['Multiply above and below by $1+i$.', 'Numerator: $(3+2i)(1+i)=3+3i+2i+2i^2=1+5i$', 'Denominator: $1+1=2$'],
        ans: '$\\dfrac{1}{2}+\\dfrac{5}{2}i$' }
    ],
    rules: [['Multiply both the numerator and the denominator by the conjugate of the denominator.', 'Multiplying only the denominator changes the value of the fraction.'], ['$z\\bar z$ is the sum of the squares.', '$(a+ib)(a-ib)=a^2+b^2$, with a plus sign: $i^2=-1$ turns the minus into plus.']],
    hooks: [['Conjugate: flip the sign of i.', 'Only the imaginary part changes; the real part stays.'], ['Rationalise, as with surds.', 'Dividing by $c+id$ is like dividing by $1+\\sqrt{2}$: multiply by the partner to clear it.']],
    mist: ['Writing $\\overline{3-4i}=-3+4i$.', 'Writing $(c+id)(c-id)=c^2-d^2$.', 'Leaving $i$ in the denominator of the final answer.'],
    board: 'Writing a quotient in the form $a+ib$ and finding a multiplicative inverse are routine 2 or 3 mark items.',
    jee: 'Conjugate properties used to show a number is real ($z=\\bar z$) or purely imaginary ($z=-\\bar z$).',
    sim: 'conj'
  });
  T.push({
    id: 'mod', icon: '📏', name: 'Modulus and its properties',
    idea: 'The modulus $|z|=\\sqrt{a^2+b^2}$ is the length of $z$: its distance from the origin. It behaves well with multiplication and division ($|z_1z_2|=|z_1||z_2|$) but not with addition, where only an inequality holds. Many quotient questions are quickest by taking the modulus of top and bottom separately.',
    f: [
      ['|z|=\\sqrt{a^2+b^2}', 'Never negative; $|z|=0$ only for $z=0$.'],
      ['|z|=|\\bar z|=|-z|', 'Reflections keep the distance from O.'],
      ['|z_1z_2|=|z_1|\\,|z_2|', 'Modulus of a product.'],
      ['\\left|\\dfrac{z_1}{z_2}\\right|=\\dfrac{|z_1|}{|z_2|},\\quad z_2\\ne 0', 'Modulus of a quotient.'],
      ['z+\\bar z=2\\,\\text{Re}\\,z,\\quad z-\\bar z=2i\\,\\text{Im}\\,z', 'Real and imaginary parts from $z$ and $\\bar z$.'],
      ['|z_1+z_2|\\le|z_1|+|z_2|', 'Triangle inequality (JEE). Equality when they point the same way.']
    ],
    ex: [
      { tag: 'School exam 2 marks', q: 'Find the modulus of $\\dfrac{1+i}{1-i}-\\dfrac{1-i}{1+i}$.',
        steps: ['$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{1+1}=\\dfrac{2i}{2}=i$', 'Similarly $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$.', 'Difference $=i-(-i)=2i$, and $|2i|=2$.'],
        ans: '$2$' },
      { tag: 'School exam 3 marks', q: 'If $x+iy=\\dfrac{a+ib}{a-ib}$, prove that $x^2+y^2=1$.',
        steps: ['Take the modulus of both sides: $|x+iy|=\\dfrac{|a+ib|}{|a-ib|}$.', '$|a+ib|=|a-ib|=\\sqrt{a^2+b^2}$, so the right side is $1$.', '$\\sqrt{x^2+y^2}=1$, so $x^2+y^2=1$.'],
        ans: '$x^2+y^2=1$, proved.' },
      { tag: 'School exam 3 marks', q: 'If $z_1=2-i$ and $z_2=1+i$, find $\\left|\\dfrac{z_1+z_2+1}{z_1-z_2+1}\\right|$.',
        steps: ['$z_1+z_2+1=4$ and $z_1-z_2+1=2-2i$.', 'Modulus $=\\dfrac{|4|}{|2-2i|}=\\dfrac{4}{\\sqrt{8}}=\\dfrac{4}{2\\sqrt{2}}$'],
        ans: '$\\sqrt{2}$' }
    ],
    rules: [['Modulus splits over products and quotients.', 'It does not split over sums: $|z_1+z_2|$ is usually less than $|z_1|+|z_2|$.'], ['For a quotient, find the moduli of the top and bottom separately.', 'There is no need to write the quotient as $a+ib$ first.']],
    hooks: [['Modulus is Pythagoras.', '$|3+4i|=5$: the 3, 4, 5 triangle.'], ['Two sides beat the third.', 'The triangle inequality says the direct route is never longer than going via another point.']],
    mist: ['Writing $|3-4i|=\\sqrt{9-16}$.', 'Writing $|z_1+z_2|=|z_1|+|z_2|$.', 'Including $i$ in the modulus: $|a+ib|=\\sqrt{a^2+(ib)^2}$ is wrong.'],
    board: 'Moduli of quotients and the "prove $x^2+y^2=1$" type are common 2 to 3 mark questions.',
    jee: 'Greatest and least values of $|z|$ under a condition such as $|z-3-4i|=2$, using the triangle inequality and geometry.',
    sim: 'argand', sim2: 'conj'
  });
  T.push({
    id: 'plane', icon: '🗺️', name: 'The Argand plane',
    idea: 'Plot $z=x+iy$ as the point $(x,y)$. The horizontal axis is the real axis and the vertical axis is the imaginary axis. Then $|z|$ is the distance from O, $|z_1-z_2|$ is the distance between two points, $\\bar z$ is the mirror image in the real axis and addition follows the parallelogram law.',
    f: [
      ['z=x+iy\\ \\leftrightarrow\\ P(x,y)', 'Real part across, imaginary part up.'],
      ['|z|=OP', 'Distance from the origin.'],
      ['|z_1-z_2|=\\text{distance between }z_1\\text{ and }z_2', 'The distance formula in complex form.'],
      ['\\bar z=(x,-y)', 'Reflection in the real axis.'],
      ['-z=(-x,-y)', 'Reflection through the origin.'],
      ['z_1+z_2', 'Fourth vertex of the parallelogram on O, $z_1$, $z_2$.'],
      ['|z-z_0|=r', 'JEE: the circle with centre $z_0$ and radius $r$.']
    ],
    ex: [
      { tag: 'School exam 2 marks', q: 'Plot $z=2+3i$ and $\\bar z$, and find the distance between them.',
        steps: ['$z$ is the point $(2,3)$ and $\\bar z=2-3i$ is $(2,-3)$.', 'Distance $=|z-\\bar z|=|6i|$'],
        ans: '$6$ units' },
      { tag: 'School exam 2 marks', q: 'Find the distance between $z_1=1+2i$ and $z_2=4-2i$.',
        steps: ['$z_1-z_2=-3+4i$', '$|z_1-z_2|=\\sqrt{9+16}$'],
        ans: '$5$ units' },
      { tag: 'JEE', q: 'Describe the set of points $z$ with $|z-1|=|z+i|$.',
        steps: ['Put $z=x+iy$: $(x-1)^2+y^2=x^2+(y+1)^2$.', 'Expand: $-2x+1=2y+1$, so $y=-x$.', 'Geometrically: points at equal distance from $1$ and $-i$.'],
        ans: 'The line $y=-x$, the perpendicular bisector of the segment joining $1$ and $-i$.' }
    ],
    rules: [['$|z_1-z_2|$ is a distance; $|z_1+z_2|$ is the distance from $z_1$ to $-z_2$.', 'Rewrite $|z+i|$ as $|z-(-i)|$ before reading it as a distance.'], ['The real axis holds the real numbers, the imaginary axis the purely imaginary ones.', 'The origin, 0, lies on both.']],
    hooks: [['x across, y up, i marks the up direction.', 'The imaginary axis is just the y-axis with a new name.'], ['Conjugate is a mirror.', 'Fold the plane along the real axis: $z$ lands on $\\bar z$.']],
    mist: ['Plotting $3-2i$ at $(3,2)$.', 'Calling $\\bar z$ a reflection in the imaginary axis.', 'Reading $|z+1|=2$ as a circle centred at $1$ instead of $-1$.'],
    board: 'Representing numbers on the Argand plane and reading modulus and conjugate from the diagram, usually in short answers.',
    jee: 'Loci such as circles and perpendicular bisectors, and area or distance questions in the complex plane.',
    sim: 'argand', sim2: 'arith'
  });
  T.push({
    id: 'polar', icon: '🧭', name: 'Polar form and argument (JEE)',
    idea: 'A point can also be fixed by its distance $r=|z|$ from O and the angle $\\theta$ that OP makes with the positive real axis. Then $z=r(\\cos\\theta+i\\sin\\theta)$. The <b>principal argument</b> is the one value of $\\theta$ in $(-\\pi,\\pi]$. For 2025-26 CBSE keeps polar form for class work only; JEE Main uses it, so it is here, marked JEE.',
    f: [
      ['z=r(\\cos\\theta+i\\sin\\theta)', 'Polar (modulus-argument) form.'],
      ['r=\\sqrt{x^2+y^2},\\ \\cos\\theta=\\dfrac{x}{r},\\ \\sin\\theta=\\dfrac{y}{r}', 'From the right triangle.'],
      ['-\\pi<\\arg z\\le\\pi', 'Principal argument.'],
      ['\\tan\\alpha=\\left|\\dfrac{y}{x}\\right|', 'Reference angle $\\alpha$, acute.'],
      ['\\text{I: }\\alpha,\\ \\text{II: }\\pi-\\alpha,\\ \\text{III: }-(\\pi-\\alpha),\\ \\text{IV: }-\\alpha', 'Principal argument by quadrant.'],
      ['\\arg(z_1z_2)=\\arg z_1+\\arg z_2\\ (\\text{up to }2\\pi)', 'Arguments add when you multiply.']
    ],
    ex: [
      { tag: 'JEE', q: 'Write $-1+i\\sqrt{3}$ in polar form.',
        steps: ['$r=\\sqrt{1+3}=2$.', '$\\tan\\alpha=\\left|\\dfrac{\\sqrt{3}}{-1}\\right|=\\sqrt{3}$, so $\\alpha=\\dfrac{\\pi}{3}$.', 'The point is in quadrant II, so $\\theta=\\pi-\\dfrac{\\pi}{3}=\\dfrac{2\\pi}{3}$.'],
        ans: '$-1+i\\sqrt{3}=2\\left(\\cos\\dfrac{2\\pi}{3}+i\\sin\\dfrac{2\\pi}{3}\\right)$' },
      { tag: 'JEE', q: 'Write $\\dfrac{1+7i}{(2-i)^2}$ in polar form.',
        steps: ['$(2-i)^2=4-4i+i^2=3-4i$.', '$\\dfrac{1+7i}{3-4i}=\\dfrac{(1+7i)(3+4i)}{25}=\\dfrac{3+25i+28i^2}{25}=\\dfrac{-25+25i}{25}=-1+i$', '$r=\\sqrt{2}$, $\\alpha=\\dfrac{\\pi}{4}$, quadrant II, so $\\theta=\\dfrac{3\\pi}{4}$.'],
        ans: '$\\sqrt{2}\\left(\\cos\\dfrac{3\\pi}{4}+i\\sin\\dfrac{3\\pi}{4}\\right)$' },
      { tag: 'JEE', q: 'Find the modulus and principal argument of $-\\sqrt{3}-i$.',
        steps: ['$r=\\sqrt{3+1}=2$.', '$\\tan\\alpha=\\dfrac{1}{\\sqrt{3}}$, so $\\alpha=\\dfrac{\\pi}{6}$.', 'Quadrant III: $\\theta=-\\left(\\pi-\\dfrac{\\pi}{6}\\right)=-\\dfrac{5\\pi}{6}$.'],
        ans: 'Modulus $2$, principal argument $-\\dfrac{5\\pi}{6}$.' }
    ],
    rules: [['Draw the point first, then decide the argument from the quadrant.', '$\\tan^{-1}\\dfrac{y}{x}$ alone gives the wrong angle in quadrants II and III.'], ['The principal argument lies in $(-\\pi,\\pi]$.', 'Points below the real axis have a negative argument; the negative real axis has argument $\\pi$, not $-\\pi$.']],
    hooks: [['r is how far, θ is which way.', 'Polar form is a distance and a direction, like a compass bearing.'], ['Below the axis, the angle is negative.', 'Quadrants III and IV give $-\\pi<\\theta<0$.']],
    mist: ['Giving $\\arg(-1-i)=\\dfrac{\\pi}{4}$ from $\\tan^{-1}1$.', 'Writing the principal argument of a quadrant IV point as $\\dfrac{7\\pi}{4}$.', 'Using $r$ with a negative sign.'],
    board: 'Listed by CBSE for class (formative) work only in 2025-26, so it does not carry marks in the annual exam. Check what your school includes in class tests.',
    jee: 'Arguments of products and quotients, loci such as $\\arg\\dfrac{z-1}{z+1}=\\dfrac{\\pi}{2}$, and powers of complex numbers.',
    sim: 'polar', sim2: 'argand'
  });
  T.push({
    id: 'quad', icon: '📈', name: 'Quadratic equations with complex roots (JEE)',
    idea: 'For $ax^2+bx+c=0$ with real coefficients, the discriminant $D=b^2-4ac$ decides the roots. If $D<0$ there is no real root, but there are two complex roots $\\dfrac{-b\\pm i\\sqrt{-D}}{2a}$, and they are conjugates of each other. The Fundamental Theorem of Algebra says a polynomial of degree $n$ has $n$ roots in the complex numbers. CBSE keeps this for class work only in 2025-26; JEE uses it throughout.',
    f: [
      ['x=\\dfrac{-b\\pm\\sqrt{D}}{2a},\\quad D=b^2-4ac', 'The quadratic formula.'],
      ['D<0:\\ x=\\dfrac{-b\\pm i\\sqrt{4ac-b^2}}{2a}', 'Two complex conjugate roots.'],
      ['\\alpha+\\beta=-\\dfrac{b}{a},\\quad \\alpha\\beta=\\dfrac{c}{a}', 'True for complex roots as well.'],
      ['p+iq\\text{ a root}\\Rightarrow p-iq\\text{ a root}', 'Only when the coefficients are real.'],
      ['\\text{Degree }n\\Rightarrow n\\text{ roots in }\\mathbb{C}', 'Fundamental Theorem of Algebra (statement only).']
    ],
    ex: [
      { tag: 'JEE', q: 'Solve $x^2+x+1=0$.',
        steps: ['$D=1-4=-3<0$.', '$x=\\dfrac{-1\\pm\\sqrt{-3}}{2}=\\dfrac{-1\\pm i\\sqrt{3}}{2}$'],
        ans: '$x=-\\dfrac{1}{2}\\pm\\dfrac{\\sqrt{3}}{2}i$' },
      { tag: 'JEE', q: 'Solve $\\sqrt{3}x^2-\\sqrt{2}x+3\\sqrt{3}=0$.',
        steps: ['$D=(\\sqrt{2})^2-4(\\sqrt{3})(3\\sqrt{3})=2-36=-34$.', '$x=\\dfrac{\\sqrt{2}\\pm i\\sqrt{34}}{2\\sqrt{3}}$'],
        ans: '$x=\\dfrac{\\sqrt{2}\\pm\\sqrt{34}\\,i}{2\\sqrt{3}}$' },
      { tag: 'JEE', q: 'One root of $x^2+px+q=0$, with $p$ and $q$ real, is $2+3i$. Find $p$ and $q$.',
        steps: ['The coefficients are real, so the other root is $2-3i$.', 'Sum of roots $=4=-p$, so $p=-4$.', 'Product of roots $=(2+3i)(2-3i)=4+9=13=q$.'],
        ans: '$p=-4$, $q=13$' }
    ],
    rules: [['$D<0$ means no real root, not no root.', 'The roots are complex and come as a conjugate pair.'], ['Complex roots of a real quadratic are conjugates.', 'If the coefficients are not all real (for example $x^2-ix-2=0$), the roots need not be conjugates.']],
    hooks: [['The parabola floats: complex roots.', 'If the graph of $ax^2+bx+c$ never touches the x-axis, $D<0$ and the roots leave the real line.'], ['Sum and product still work.', 'For $p\\pm iq$: sum $2p$, product $p^2+q^2$.']],
    mist: ['Writing "no solution" when $D<0$.', 'Writing $\\sqrt{-3}=-\\sqrt{3}$ instead of $i\\sqrt{3}$.', 'Assuming conjugate roots when the coefficients are complex.'],
    board: 'Listed by CBSE for class (formative) work only in 2025-26; the annual exam keeps to the need for complex numbers, their algebra and the Argand plane.',
    jee: 'Equations with complex roots, conditions on coefficients, cube roots of unity, and quadratics in $z$ or in $\\sin x$.',
    sim: 'quad'
  });
  M11start({
    id: 'ch4', n: 4, title: 'Complex Numbers and Quadratic Equations',
    start: {
      lead: 'The first chapter of the Algebra unit and a short one in the school course: why we need $i$, how complex numbers add, multiply and divide, and how they sit on the Argand plane. For JEE it opens a much bigger topic, with polar form, arguments and quadratic equations with complex roots.',
      steps: [
        ['Meet $i$.', 'Learn $i^2=-1$, the cycle of powers of $i$ and how to take $i$ out of $\\sqrt{-a}$.'],
        ['Do the arithmetic.', 'Add part by part, multiply like brackets with $i^2=-1$, and equate real and imaginary parts to find unknowns.'],
        ['Divide with the conjugate.', 'Multiply the top and bottom by $\\bar z$ of the denominator and write the answer as $a+ib$.'],
        ['Use the modulus.', 'Learn $|z_1z_2|=|z_1||z_2|$ and the quotient rule, and use them for quick answers.'],
        ['Draw it.', 'Plot numbers on the Argand plane and read modulus, conjugate and distance from the picture.'],
        ['JEE aspirants only.', 'Add polar form with the principal argument, and quadratic equations with complex roots.']
      ],
      note: 'CBSE 2025-26 names: the need for complex numbers (especially $\\sqrt{-1}$) motivated by quadratic equations, the algebraic properties of complex numbers, and the Argand plane. Polar representation, the statement of the Fundamental Theorem of Algebra and the solution of quadratic equations (with real coefficients) in the complex number system are listed for class (formative) assessment only and do not count in the annual exam. JEE Main tests all three, so they appear here as topics 6 and 7, marked JEE.',
      facts: [
        ['i^2=-1', 'The definition'],
        ['i^{4k+r}=i^r', 'Powers repeat every four'],
        ['(a+ib)(c+id)=(ac-bd)+i(ad+bc)', 'Multiplication'],
        ['z\\bar z=|z|^2=a^2+b^2', 'Conjugate and modulus'],
        ['\\dfrac{z_1}{z_2}=\\dfrac{z_1\\bar z_2}{|z_2|^2}', 'Division'],
        ['\\sqrt{-a}\\sqrt{-b}=-\\sqrt{ab}', 'For $a,b>0$: take $i$ out first']
      ],
      board: ['Short, scoring questions', 'Expect powers of $i$, a product or quotient written as $a+ib$, a multiplicative inverse, a modulus, and finding real $x$ and $y$ from an equation. These are usually 1 to 3 mark answers that reward neat working.'],
      jee: 'JEE treats complex numbers as a full chapter: modulus and argument, loci on the Argand plane, cube roots of unity and quadratic equations.'
    },
    T: T,
    SIMS: [
      { id: 'ipow', icon: '🔑', title: 'Powers of i and √(−a)√(−b)', desc: 'Step through powers of $i$ as quarter turns, and see why $\\sqrt{-4}\\sqrt{-9}$ is $-6$, not $6$.' },
      { id: 'arith', icon: '➕', title: 'Add, subtract and multiply', desc: 'Move $z_1$ and $z_2$ and watch the sum, difference or product on the Argand plane, with the working.' },
      { id: 'conj', icon: '➗', title: 'Division by the conjugate', desc: 'Divide two complex numbers step by step and check the answer by multiplying back.' },
      { id: 'argand', icon: '🗺️', title: 'Argand plane: modulus and conjugate', desc: 'Drag $z$ and see $\\bar z$, $-z$, the modulus circle and $z\\bar z=|z|^2$.' },
      { id: 'polar', icon: '🧭', title: 'Principal argument (JEE)', desc: 'Find $r$ and $\\theta$ for any point, and see where $\\tan^{-1}\\dfrac{y}{x}$ gives the wrong quadrant.' },
      { id: 'quad', icon: '📈', title: 'Quadratics with complex roots (JEE)', desc: 'Change $a$, $b$, $c$. When the parabola leaves the x-axis, the roots move off the real line as a conjugate pair.' }
    ],
    S: { im: 'pow', ipn: 7, ira: 4, irb: 9, op: 'mul', aa: 2, ab: 1, ac: 1, ad: 2, da: 3, db: 2, dc: 1, dd: -1, zx: 3, zy: 2, pzx: -1, pzy: 1, qa: 1, qb: 2, qc: 5 },
    SIM: SIM,
    sheet: [
      { title: 'Powers of i', head: ['$n$ divided by 4 leaves', '$0$', '$1$', '$2$', '$3$'],
        rows: [['$i^n$', '$1$', '$i$', '$-1$', '$-i$']], note: 'Works for negative $n$ too, with the remainder taken between 0 and 3: $i^{-1}=-i$, $i^{-2}=-1$, $i^{-3}=i$.' },
      { title: 'Conjugate and modulus', head: ['Property', 'Conjugate', 'Modulus'],
        rows: [
          ['Sum', '$\\overline{z_1+z_2}=\\bar z_1+\\bar z_2$', '$|z_1+z_2|\\le|z_1|+|z_2|$'],
          ['Product', '$\\overline{z_1z_2}=\\bar z_1\\bar z_2$', '$|z_1z_2|=|z_1||z_2|$'],
          ['Quotient', '$\\overline{(z_1/z_2)}=\\bar z_1/\\bar z_2$', '$|z_1/z_2|=|z_1|/|z_2|$'],
          ['With itself', '$z\\bar z=|z|^2$', '$|\\bar z|=|z|$']
        ] },
      { title: 'Principal argument by position (JEE)', head: ['Where $z=x+iy$ is', 'Principal argument'],
        rows: [
          ['Quadrant I ($x>0$, $y>0$)', '$\\alpha$'],
          ['Quadrant II ($x<0$, $y>0$)', '$\\pi-\\alpha$'],
          ['Quadrant III ($x<0$, $y<0$)', '$-(\\pi-\\alpha)$'],
          ['Quadrant IV ($x>0$, $y<0$)', '$-\\alpha$'],
          ['Positive real axis', '$0$'],
          ['Negative real axis', '$\\pi$'],
          ['Positive / negative imaginary axis', '$\\dfrac{\\pi}{2}$ / $-\\dfrac{\\pi}{2}$']
        ], note: '$\\alpha$ is the acute angle with $\\tan\\alpha=\\left|\\dfrac{y}{x}\\right|$.' }
    ],
    exam: {
      lead: 'This chapter rewards clean working more than clever ideas. Most lost marks come from a sign slip with $i^2$ or from forgetting to multiply the numerator by the conjugate.',
      memory: [
        'The powers of $i$ and the remainder rule, including negative powers.',
        '$(a+ib)(c+id)=(ac-bd)+i(ad+bc)$.',
        'The division rule $\\dfrac{z_1}{z_2}=\\dfrac{z_1\\bar z_2}{|z_2|^2}$ and the inverse $z^{-1}=\\dfrac{\\bar z}{|z|^2}$.',
        'The modulus and conjugate properties for sums, products and quotients.',
        'That $\\sqrt{a}\\sqrt{b}=\\sqrt{ab}$ fails when $a$ and $b$ are both negative.',
        'JEE only: the principal argument table and the quadratic formula with $D<0$.'
      ],
      board: [
        'Write every answer in the form $a+ib$, with $a$ and $b$ simplified.',
        'Show the line where $i^2$ is replaced by $-1$.',
        'In division, write the multiplication by the conjugate as a separate step.',
        'When equating parts, write the two real equations on separate lines and solve them.',
        'Take $i$ out of each square root before multiplying.'
      ],
      jee: [
        'Put $z=x+iy$ when a condition mixes $z$, $\\bar z$ and $|z|$.',
        'Draw the point before finding an argument.',
        'Read $|z-z_0|$ as a distance and turn locus questions into geometry.',
        'For a real quadratic with one complex root given, the conjugate is the other root.',
        'Use $|z_1z_2|=|z_1||z_2|$ to avoid long expansions.'
      ],
      plan: [
        ['Day 1', 'Topics 1 and 2. Powers of $i$, square roots of negatives and the four operations. Use the powers lab with negative $n$, then the NCERT examples on writing numbers as $a+ib$.'],
        ['Day 2', 'Topics 3 to 5. Conjugate, division, inverse and modulus, then the Argand plane. Check three divisions in the lab by multiplying back.'],
        ['Day 3 (JEE)', 'Topics 6 and 7. Polar form and principal argument, then quadratic equations with complex roots, and 20 previous-year JEE Main questions on complex numbers.']
      ]
    }
  });
})();
