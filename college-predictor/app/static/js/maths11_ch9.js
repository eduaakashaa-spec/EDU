/* Maths Studio (Class 11): Chapter 9, Straight Lines. Content and labs for the shared engine maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number for use inside TeX (plain hyphen minus, no trailing zeros) */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  /* a number in brackets when negative, for substitution lines */
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /* axes with the same scale on x and y, so that slopes and right angles look right */
  function sqAx(C, half, cx, cy) {
    var r = (C.w - 46) / (C.h - 34), xh, yh; cx = cx || 0; cy = cy || 0;
    if (r >= 1) { yh = half; xh = half * r; } else { xh = half; yh = half / r; }
    return H.axes(C, { xmin: cx - xh, xmax: cx + xh, ymin: cy - yh, ymax: cy + yh, xl: 'x', yl: 'y' });
  }
  /* draw the line Ax + By + C = 0 across the plot */
  function drawL(C, ax, A, B, c, col, wd, dash) {
    var o = ax.o, g = C.g; g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
    if (Math.abs(B) > 1e-12) H.line(g, ax.X(o.xmin), ax.Y((-c - A * o.xmin) / B), ax.X(o.xmax), ax.Y((-c - A * o.xmax) / B), col, wd, dash);
    else if (Math.abs(A) > 1e-12) { var x = -c / A; H.line(g, ax.X(x), ax.t, ax.X(x), ax.b, col, wd, dash); }
    g.restore();
  }
  function inView(ax, x, y) { var o = ax.o; return x >= o.xmin && x <= o.xmax && y >= o.ymin && y <= o.ymax; }
  /* Ax + By + C = 0 as TeX */
  function eqTex(A, B, C) {
    var s = ''; [[A, 'x'], [B, 'y'], [C, '']].forEach(function (p) {
      var c = p[0]; if (Math.abs(c) < 1e-12) return; var a = Math.abs(c), body = (p[1] && Math.abs(a - 1) < 1e-12) ? p[1] : tn(a) + p[1];
      s += s ? (c < 0 ? ' - ' : ' + ') + body : (c < 0 ? '-' : '') + body;
    });
    return (s || '0') + ' = 0';
  }
  /* coefficients that are multiples of 0.25 turned into the smallest whole numbers, with the first one positive */
  function intEq(A, B, C) {
    var a = Math.round(A * 4), b = Math.round(B * 4), c = Math.round(C * 4), k = gcd(gcd(a, b), c) || 1; a /= k; b /= k; c /= k;
    if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
    return [a + 0, b + 0, c + 0];
  }
  /* y = mx + c as TeX */
  function linTex(m, c) { var s = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : tn(m) + 'x'; if (c !== 0 || s === '') s += (c < 0 ? (s ? ' - ' : '-') : s ? ' + ' : '') + tn(Math.abs(c)); return s; }
  function deg(r) { return r * 180 / Math.PI; }
  var EXACT = { 0: '0', 30: '\\dfrac{1}{\\sqrt{3}}', 45: '1', 60: '\\sqrt{3}', 120: '-\\sqrt{3}', 135: '-1', 150: '-\\dfrac{1}{\\sqrt{3}}' };
  var SIM = {};

  /* ---- lab 1: slope from two points ---- */
  SIM.slope = {
    html: function () {
      return H.slider('sx1', 'point A: $x_1$', -5, 5, 0.5) + H.slider('sy1', 'point A: $y_1$', -5, 5, 0.5) + H.slider('sx2', 'point B: $x_2$', -5, 5, 0.5) + H.slider('sy2', 'point B: $y_2$', -5, 5, 0.5) +
        '<div class="oc-ctl">' + H.btn('swap', 'Swap A and B') + ' ' + H.btn('vert', 'Make the line vertical') + ' ' + H.btn('hor', 'Make the line horizontal') + '</div>' +
        H.canvas('slope-cv', 300) + '<div class="oc-out" id="slope-out"></div>';
    },
    act: function (n) {
      var t; if (n === 'swap') { t = S.sx1; S.sx1 = S.sx2; S.sx2 = t; t = S.sy1; S.sy1 = S.sy2; S.sy2 = t; }
      if (n === 'vert') { S.sx2 = S.sx1; if (S.sy2 === S.sy1) S.sy2 = S.sy1 > 0 ? S.sy1 - 3 : S.sy1 + 3; }
      if (n === 'hor') { S.sy2 = S.sy1; if (S.sx2 === S.sx1) S.sx2 = S.sx1 > 0 ? S.sx1 - 3 : S.sx1 + 3; }
    },
    update: function () {
      var C = H.ctx2d('slope-cv'); if (!C) return;
      var g = C.g, x1 = +S.sx1, y1 = +S.sy1, x2 = +S.sx2, y2 = +S.sy2, dx = x2 - x1, dy = y2 - y1, ax = sqAx(C, 6);
      if (dx === 0 && dy === 0) {
        H.dot(g, ax.X(x1), ax.Y(y1), OR, 5);
        H.labIn(g, 'A and B are the same point', C.w / 2, 30, RED, 'center', 'bold 12px sans-serif', C.w);
        out('slope-out', ['A and B are the same point, so they do not fix a line. Move one of them.']); return;
      }
      drawL(C, ax, dy, -dx, dx * y1 - dy * x1, NAVY, 2.4);
      if (dx !== 0 && dy !== 0) { H.line(g, ax.X(x1), ax.Y(y1), ax.X(x2), ax.Y(y1), OR, 2, [5, 4]); H.line(g, ax.X(x2), ax.Y(y1), ax.X(x2), ax.Y(y2), GREEN, 2, [5, 4]);
        H.labIn(g, 'run ' + H.fx(dx, 2), ax.X((x1 + x2) / 2), ax.Y(y1) + (dy > 0 ? 15 : -7), OR, 'center', 'bold 11px sans-serif', C.w);
        H.labIn(g, 'rise ' + H.fx(dy, 2), ax.X(x2) + (dx > 0 ? 6 : -6), ax.Y((y1 + y2) / 2), GREEN, dx > 0 ? 'left' : 'right', 'bold 11px sans-serif', C.w); }
      var th = dx === 0 ? Math.PI / 2 : Math.atan(dy / dx); if (th < 0) th += Math.PI;
      if (dy !== 0) {
        var xi = dx === 0 ? x1 : x1 - y1 * dx / dy;
        if (inView(ax, xi, 0)) { g.strokeStyle = VIO; g.lineWidth = 2; g.beginPath(); g.arc(ax.X(xi), ax.Y(0), 24, 0, -th, true); g.stroke();
          H.labIn(g, 'θ = ' + H.fx(deg(th), 1) + '°', ax.X(xi) + 28, ax.Y(0) - 8, VIO, 'left', 'bold 12px sans-serif', C.w); }
      }
      H.dot(g, ax.X(x1), ax.Y(y1), OR, 5); H.dot(g, ax.X(x2), ax.Y(y2), OR, 5);
      H.labIn(g, 'A', ax.X(x1) - 8, ax.Y(y1) - 8, INK, 'right', 'bold 12px sans-serif', C.w); H.labIn(g, 'B', ax.X(x2) + 8, ax.Y(y2) - 8, INK, 'left', 'bold 12px sans-serif', C.w);
      var sub = 'm = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{' + tn(y2) + ' - ' + tb(y1) + '}{' + tn(x2) + ' - ' + tb(x1) + '} = \\dfrac{' + tn(dy) + '}{' + tn(dx) + '}';
      var L = [];
      if (dx === 0) {
        L.push('<b>Slope:</b> ' + H.tex(sub));
        L.push('The denominator is 0, so the slope is <b>not defined</b>. The line is vertical: ' + H.tex('x = ' + tn(x1)) + ', and its inclination is ' + H.tex('90^\\circ') + '.');
        L.push('A vertical line has no slope, which is different from slope 0. Slope 0 is a horizontal line.');
      } else {
        var m = dy / dx, fr = H.frac(Math.round(dy * 2), Math.round(dx * 2)), whole = Math.abs(m - Math.round(m)) < 1e-9;
        L.push('<b>Slope:</b> ' + H.tex(sub + ' = ' + fr + (whole ? '' : ' \\approx ' + tn(m, 3))));
        L.push('<b>Inclination:</b> ' + H.tex('\\tan\\theta = m') + ', so ' + H.tex('\\theta = ' + tn(deg(th), 2) + '^\\circ') + (m === 0 ? ' (horizontal line, ' + H.tex('y = ' + tn(y1)) + ')' : m > 0 ? ' (acute: the line rises from left to right)' : ' (obtuse: the line falls from left to right, so ' + H.tex('\\theta = 180^\\circ - ' + tn(deg(Math.atan(-m)), 2) + '^\\circ') + ')'));
        L.push('<b>Order does not matter:</b> ' + H.tex('\\dfrac{y_1 - y_2}{x_1 - x_2} = \\dfrac{' + tn(-dy) + '}{' + tn(-dx) + '} = ' + fr) + '. Only keep the same point first on the top and on the bottom.');
        L.push('<b>Equation of AB:</b> ' + H.tex('y - ' + tb(y1) + ' = ' + fr + '(x - ' + tb(x1) + ')') + ', that is ' + H.tex(linTex(+m.toFixed(4), +(y1 - m * x1).toFixed(4)).replace(/^/, 'y = ')) + (whole ? '' : ' (decimals rounded)') + '.');
      }
      out('slope-out', L);
    }
  };

  /* ---- lab 2: angle between two lines ---- */
  function slopeTex(d) { return d === 90 ? '\\text{not defined}' : (EXACT[d] != null ? EXACT[d] + (/sqrt/.test(EXACT[d]) ? ' \\approx ' + tn(Math.tan(d * Math.PI / 180), 3) : '') : tn(Math.tan(d * Math.PI / 180), 3)); }
  SIM.angle = {
    html: function () {
      return H.slider('an1', 'inclination of line 1, $\\theta_1$ (degrees)', 0, 175, 5) + H.slider('an2', 'inclination of line 2, $\\theta_2$ (degrees)', 0, 175, 5) +
        '<div class="oc-ctl">' + H.btn('perp', 'Make line 2 perpendicular') + ' ' + H.btn('par', 'Make line 2 parallel') + '</div>' +
        H.canvas('angle-cv', 300) + '<div class="oc-out" id="angle-out"></div>';
    },
    act: function (n) { if (n === 'perp') S.an2 = (+S.an1 + 90) % 180; if (n === 'par') S.an2 = +S.an1; },
    update: function () {
      var C = H.ctx2d('angle-cv'); if (!C) return;
      var g = C.g, t1 = Math.round(+S.an1), t2 = Math.round(+S.an2), ax = sqAx(C, 5), r1 = t1 * Math.PI / 180, r2 = t2 * Math.PI / 180;
      var d = ((t2 - t1) % 180 + 180) % 180, acute = Math.min(d, 180 - d), start = d <= 90 ? t1 : t2, sw = d <= 90 ? d : 180 - d;
      if (acute > 0) {
        g.fillStyle = 'rgba(255,107,10,.22)'; g.beginPath(); g.moveTo(ax.X(0), ax.Y(0)); g.arc(ax.X(0), ax.Y(0), 46, -start * Math.PI / 180, -(start + sw) * Math.PI / 180, true); g.closePath(); g.fill();
        g.fillStyle = 'rgba(109,40,217,.12)'; g.beginPath(); g.moveTo(ax.X(0), ax.Y(0)); g.arc(ax.X(0), ax.Y(0), 30, -(start + sw) * Math.PI / 180, -(start + 180) * Math.PI / 180, true); g.closePath(); g.fill();
      }
      drawL(C, ax, Math.sin(r1), -Math.cos(r1), 0, NAVY, 2.4); drawL(C, ax, Math.sin(r2), -Math.cos(r2), 0, GREEN, 2.4);
      var mid = (start + sw / 2) * Math.PI / 180;
      if (acute > 0) H.labIn(g, H.fx(acute, 0) + '°', ax.X(0) + 62 * Math.cos(mid), ax.Y(0) - 62 * Math.sin(mid) + 4, OR, 'center', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'line 1', ax.X(3.6 * Math.cos(r1)) + 6, ax.Y(3.6 * Math.sin(r1)) - 6, NAVY, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'line 2', ax.X(-3.6 * Math.cos(r2)) + 6, ax.Y(-3.6 * Math.sin(r2)) - 6, GREEN, 'left', 'bold 12px sans-serif', C.w);
      var L = ['<b>Slope of line 1:</b> ' + H.tex('m_1 = \\tan ' + t1 + '^\\circ = ' + slopeTex(t1)), '<b>Slope of line 2:</b> ' + H.tex('m_2 = \\tan ' + t2 + '^\\circ = ' + slopeTex(t2))];
      if (acute === 0) {
        L.push('Same inclination, so the lines are <b>parallel</b> (here they even coincide, as both pass through the origin). The angle between them is ' + H.tex('0^\\circ') + (t1 === 90 ? '. Both are vertical: neither has a slope, yet they are parallel.' : ' and ' + H.tex('m_1 = m_2') + '.'));
      } else if (t1 === 90 || t2 === 90) {
        var o = t1 === 90 ? t2 : t1;
        L.push('One line is vertical, so its slope is <b>not defined</b> and the formula ' + H.tex('\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|') + ' cannot be used.');
        L.push('Use the inclinations instead: the acute angle is ' + H.tex('|90^\\circ - ' + o + '^\\circ| = ' + Math.abs(90 - o) + '^\\circ') + ', where ' + H.tex(o + '^\\circ') + ' is the inclination of the other line.');
        if (o === 0) L.push('A vertical line and a horizontal line are perpendicular, even though ' + H.tex('m_1 m_2 = -1') + ' cannot be checked.');
      } else {
        var m1 = Math.tan(r1), m2 = Math.tan(r2), num = m2 - m1, den = 1 + m1 * m2;
        if (Math.abs(den) < 1e-9) {
          L.push(H.tex('1 + m_1 m_2 = 1 + (' + tn(m1, 3) + ')(' + tn(m2, 3) + ') = 0') + ', so ' + H.tex('m_1 m_2 = -1') + ': the lines are <b>perpendicular</b> and the angle is ' + H.tex('90^\\circ') + '. The tangent formula has a zero denominator here.');
        } else {
          var v = num / den;
          L.push('<b>Formula:</b> ' + H.tex('\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|') + ' ' + H.tex('= \\left|\\dfrac{' + tn(m2, 3) + ' - ' + tb(m1, 3) + '}{1 + (' + tn(m1, 3) + ')(' + tn(m2, 3) + ')}\\right|') + ' ' + H.tex('= \\left|\\dfrac{' + tn(num, 3) + '}{' + tn(den, 3) + '}\\right| = ' + tn(Math.abs(v), 3)));
          L.push('<b>Acute angle:</b> ' + H.tex('\\theta = \\tan^{-1}(' + tn(Math.abs(v), 3) + ') = ' + tn(deg(Math.atan(Math.abs(v))), 1) + '^\\circ') + '. Check with the inclinations: ' + H.tex('|' + t2 + '^\\circ - ' + t1 + '^\\circ| = ' + Math.abs(t2 - t1) + '^\\circ') + (Math.abs(t2 - t1) > 90 ? ', which is obtuse, so the acute angle is ' + H.tex('180^\\circ - ' + Math.abs(t2 - t1) + '^\\circ = ' + acute + '^\\circ') : '') + '.');
          if (v < 0) L.push('Without the modulus the fraction is ' + H.tex(tn(v, 3)) + ', a negative tangent. That belongs to the obtuse angle. The modulus picks the acute angle.');
        }
      }
      if (acute > 0) L.push('<b>Two angles:</b> the lines make ' + H.tex(acute + '^\\circ') + ' (orange) and ' + H.tex((180 - acute) + '^\\circ') + ' (violet). Give the acute one unless the question asks for the obtuse one.');
      out('angle-out', L);
    }
  };

  /* ---- lab 3: forms of the equation of a line ---- */
  SIM.forms = {
    html: function () {
      var f = S.fm, sl = '';
      if (f === 'ps') sl = H.slider('fx1', 'point: $x_0$', -4, 4, 0.5) + H.slider('fy1', 'point: $y_0$', -4, 4, 0.5) + H.slider('fsl', 'slope $m$', -3, 3, 0.5);
      if (f === 'tp') sl = H.slider('fx1', 'first point: $x_1$', -4, 4, 0.5) + H.slider('fy1', 'first point: $y_1$', -4, 4, 0.5) + H.slider('fx2', 'second point: $x_2$', -4, 4, 0.5) + H.slider('fy2', 'second point: $y_2$', -4, 4, 0.5);
      if (f === 'si') sl = H.slider('fsl', 'slope $m$', -3, 3, 0.5) + H.slider('fc', 'y-intercept $c$', -4, 4, 0.5);
      if (f === 'ic') sl = H.slider('fa', 'x-intercept $a$', -5, 5, 0.5) + H.slider('fb', 'y-intercept $b$', -5, 5, 0.5);
      return '<div class="oc-ctl">' + H.pills('fm', [['ps', 'Point-slope'], ['tp', 'Two-point'], ['si', 'Slope-intercept'], ['ic', 'Intercept form']]) + '</div>' + sl +
        H.canvas('forms-cv', 300) + '<div class="oc-out" id="forms-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('forms-cv'); if (!C) return;
      var g = C.g, f = S.fm, ax = sqAx(C, 6), L = [], A, B, c, pts = [], x1 = +S.fx1, y1 = +S.fy1, x2 = +S.fx2, y2 = +S.fy2, m = +S.fsl, ci = +S.fc, a = +S.fa, b = +S.fb;
      if (f === 'ps') {
        A = m; B = -1; c = y1 - m * x1; pts = [[x1, y1, '(x₀, y₀)']];
        L.push('<b>Point-slope form:</b> ' + H.tex('y - y_0 = m(x - x_0)'));
        L.push(H.tex('y - ' + tb(y1) + ' = ' + tb(m) + '(x - ' + tb(x1) + ')'));
        L.push('Open the bracket: ' + H.tex('y = ' + linTex(m, c)));
        if (m === 0) L.push('Slope 0: the line is horizontal, ' + H.tex('y = ' + tn(y1)) + '.');
      } else if (f === 'tp') {
        pts = [[x1, y1, 'P₁'], [x2, y2, 'P₂']];
        if (x1 === x2 && y1 === y2) {
          H.dot(g, ax.X(x1), ax.Y(y1), OR, 5);
          out('forms-out', ['The two points are the same, so they do not fix a line. Move one of them.']); return;
        }
        A = y2 - y1; B = x1 - x2; c = x2 * y1 - x1 * y2;
        L.push('<b>Two-point form:</b> ' + H.tex('y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}(x - x_1)'));
        if (x1 === x2) {
          L.push(H.tex('x_2 - x_1 = ' + tn(x2) + ' - ' + tb(x1) + ' = 0') + ': the slope is <b>not defined</b> and the two-point form cannot be used.');
          L.push('Both points have the same x-coordinate, so the line is vertical: ' + H.tex('x = ' + tn(x1)) + '.');
        } else {
          var fr = H.frac(Math.round((y2 - y1) * 2), Math.round((x2 - x1) * 2));
          L.push(H.tex('y - ' + tb(y1) + ' = \\dfrac{' + tn(y2) + ' - ' + tb(y1) + '}{' + tn(x2) + ' - ' + tb(x1) + '}(x - ' + tb(x1) + ')') + ', slope ' + H.tex('m = ' + fr));
          L.push('Multiply by ' + H.tex(tn(x2 - x1)) + ' and collect the terms on one side.');
        }
      } else if (f === 'si') {
        A = m; B = -1; c = ci; pts = [[0, ci, '(0, c)']];
        L.push('<b>Slope-intercept form:</b> ' + H.tex('y = mx + c') + ', where ' + H.tex('c') + ' is the y-intercept');
        L.push(H.tex('y = ' + linTex(m, ci)));
        if (ci === 0) L.push('With ' + H.tex('c = 0') + ' the line passes through the origin.');
      } else {
        if (a === 0 || b === 0) {
          var ax2 = ax; if (a === 0 && b === 0) { H.dot(g, ax2.X(0), ax2.Y(0), OR, 5); }
          out('forms-out', ['<b>Intercept form:</b> ' + H.tex('\\dfrac{x}{a} + \\dfrac{y}{b} = 1'),
            'An intercept of 0 would put 0 in a denominator. A line through the origin has no intercept form: write it as ' + H.tex('y = mx') + ' instead. Move both sliders away from 0.']); return;
        }
        A = b; B = a; c = -a * b; pts = [[a, 0, '(a, 0)'], [0, b, '(0, b)']];
        L.push('<b>Intercept form:</b> ' + H.tex('\\dfrac{x}{a} + \\dfrac{y}{b} = 1'));
        L.push(H.tex('\\dfrac{x}{' + tn(a) + '} + \\dfrac{y}{' + tn(b) + '} = 1') + '. Multiply by ' + H.tex('ab = ' + tn(a * b)) + ': ' + H.tex(tn(b) + 'x + ' + tb(a) + 'y = ' + tn(a * b)));
        L.push('Slope ' + H.tex('= -\\dfrac{b}{a} = ' + H.frac(Math.round(-b * 2), Math.round(a * 2))) + '. Area of the triangle with the axes ' + H.tex('= \\dfrac{1}{2}|ab| = ' + tn(Math.abs(a * b) / 2)) + '.');
      }
      var e = intEq(A, B, c);
      L.push('<b>As</b> ' + H.tex('Ax + By + C = 0') + ': ' + H.tex(eqTex(e[0], e[1], e[2])));
      var chk = [];
      if (e[0] !== 0) chk.push('x-intercept ' + H.tex(tn(-e[2] / e[0], 3)));
      else chk.push('no x-intercept (parallel to the x-axis)');
      if (e[1] !== 0) chk.push('y-intercept ' + H.tex(tn(-e[2] / e[1], 3)));
      else chk.push('no y-intercept (parallel to the y-axis)');
      L.push('Check by putting ' + H.tex('y = 0') + ' and then ' + H.tex('x = 0') + ': ' + chk.join(', ') + '. All four forms describe one line: pick the one that matches the data given.');
      drawL(C, ax, e[0], e[1], e[2], NAVY, 2.4);
      pts.forEach(function (p) { if (inView(ax, p[0], p[1])) { H.dot(g, ax.X(p[0]), ax.Y(p[1]), OR, 5); H.labIn(g, p[2], ax.X(p[0]) + 8, ax.Y(p[1]) - 8, INK, 'left', 'bold 11px sans-serif', C.w); } });
      out('forms-out', L);
    }
  };

  /* ---- lab 4: three points: collinear or a triangle ---- */
  var PAIRS = { p1: [[-2, -1], [2, 1]], p2: [[1, 4], [4, -2]], p3: [[-3, 2], [3, 2]] };
  SIM.collinear = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('cp', [['p1', 'A(−2, −1), B(2, 1)'], ['p2', 'A(1, 4), B(4, −2)'], ['p3', 'A(−3, 2), B(3, 2)']]) + '</div>' +
        H.slider('cx', 'point C: $x_3$', -5, 5, 0.5) + H.slider('cy', 'point C: $y_3$', -6, 6, 0.5) +
        '<div class="oc-ctl">' + H.btn('snap', 'Put C on line AB') + '</div>' + H.canvas('coll-cv', 300) + '<div class="oc-out" id="coll-out"></div>';
    },
    act: function (n) { if (n === 'snap') { var p = PAIRS[S.cp] || PAIRS.p1, a = p[0], b = p[1]; S.cy = a[1] + (b[1] - a[1]) / (b[0] - a[0]) * (+S.cx - a[0]); S.cy = Math.max(-6, Math.min(6, S.cy)); if (Math.abs(S.cy) === 6 && S.cp === 'p2') { S.cx = 2; S.cy = 2; } } },
    update: function () {
      var Cv = H.ctx2d('coll-cv'); if (!Cv) return;
      var g = Cv.g, p = PAIRS[S.cp] || PAIRS.p1, x1 = p[0][0], y1 = p[0][1], x2 = p[1][0], y2 = p[1][1], x3 = +S.cx, y3 = +S.cy, ax = sqAx(Cv, 6.5);
      var D = x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2), area = Math.abs(D) / 2, col = Math.abs(D) < 1e-9;
      drawL(Cv, ax, y2 - y1, x1 - x2, x2 * y1 - x1 * y2, '#c9d2e6', 1.4, [5, 4]);
      if (!col) { g.fillStyle = 'rgba(255,107,10,.22)'; g.beginPath(); g.moveTo(ax.X(x1), ax.Y(y1)); g.lineTo(ax.X(x2), ax.Y(y2)); g.lineTo(ax.X(x3), ax.Y(y3)); g.closePath(); g.fill(); }
      H.line(g, ax.X(x1), ax.Y(y1), ax.X(x2), ax.Y(y2), NAVY, 2.2); H.line(g, ax.X(x2), ax.Y(y2), ax.X(x3), ax.Y(y3), col ? NAVY : OR, 2.2); H.line(g, ax.X(x1), ax.Y(y1), ax.X(x3), ax.Y(y3), col ? NAVY : OR, 2.2);
      [[x1, y1, 'A'], [x2, y2, 'B'], [x3, y3, 'C']].forEach(function (q) { H.dot(g, ax.X(q[0]), ax.Y(q[1]), q[2] === 'C' ? VIO : NAVY, 5); H.labIn(g, q[2], ax.X(q[0]) + 8, ax.Y(q[1]) - 8, INK, 'left', 'bold 12px sans-serif', Cv.w); });
      function sl(xa, ya, xb, yb) { return xa === xb ? null : (yb - ya) / (xb - xa); }
      function slt(xa, ya, xb, yb) { return xa === xb ? '\\text{not defined (vertical)}' : H.frac(Math.round((yb - ya) * 2), Math.round((xb - xa) * 2)); }
      var dAB = Math.hypot(x2 - x1, y2 - y1), dBC = Math.hypot(x3 - x2, y3 - y2), dAC = Math.hypot(x3 - x1, y3 - y1);
      var L = [
        '<b>Area of triangle ABC:</b> ' + H.tex('\\Delta = \\dfrac{1}{2}\\left|x_1(y_2 - y_3) + \\dots\\right|') + ', three terms:',
        H.tex('x_1(y_2 - y_3) = ' + tn(x1) + '(' + tn(y2) + ' - ' + tb(y3) + ') = ' + tn(x1 * (y2 - y3))),
        H.tex('x_2(y_3 - y_1) = ' + tn(x2) + '(' + tn(y3) + ' - ' + tb(y1) + ') = ' + tn(x2 * (y3 - y1))),
        H.tex('x_3(y_1 - y_2) = ' + tn(x3) + '(' + tn(y1) + ' - ' + tb(y2) + ') = ' + tn(x3 * (y1 - y2))),
        H.tex('\\Delta = \\dfrac{1}{2}\\left|' + tn(D) + '\\right| = ' + tn(area)) + ' square units',
        '<b>Slopes:</b> ' + H.tex('m_{AB} = ' + slt(x1, y1, x2, y2)) + ', ' + H.tex('m_{BC} = ' + slt(x2, y2, x3, y3))
      ];
      if (x3 === x2 && y3 === y2) L.push('C is on top of B. Two of the points coincide, so the three points are trivially collinear.');
      else if (col) L.push('The area is 0 and ' + (sl(x1, y1, x2, y2) === null ? 'both lines are vertical through B' : 'the slopes are equal with B common') + ', so A, B and C are <b>collinear</b>. Check with distances: ' + H.tex('AB = ' + tn(dAB, 3)) + ', ' + H.tex('BC = ' + tn(dBC, 3)) + ', ' + H.tex('AC = ' + tn(dAC, 3)) + ': the longest equals the sum of the other two.');
      else L.push('The area is not 0, so A, B and C form a triangle: they are <b>not collinear</b>. Press the button or move C onto the dashed line.');
      out('coll-out', L);
    }
  };

  /* ---- lab 5: distance of a point from a line ---- */
  SIM.dist = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px">Line ' + H.tex('Ax + By + C = 0') + ' and point ' + H.tex('P(x_1, y_1)') + '</p>' +
        H.slider('dA', '$A$', -5, 5, 1) + H.slider('dB', '$B$', -5, 5, 1) + H.slider('dC', '$C$', -10, 10, 1) + H.slider('dpx', 'point: $x_1$', -5, 5, 0.5) + H.slider('dpy', 'point: $y_1$', -5, 5, 0.5) +
        H.canvas('dist-cv', 300) + '<div class="oc-out" id="dist-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('dist-cv'); if (!Cv) return;
      var g = Cv.g, A = +S.dA, B = +S.dB, C = +S.dC, x1 = +S.dpx, y1 = +S.dpy, ax = sqAx(Cv, 6.5);
      H.dot(g, ax.X(x1), ax.Y(y1), OR, 5); H.labIn(g, 'P', ax.X(x1) + 8, ax.Y(y1) - 8, INK, 'left', 'bold 12px sans-serif', Cv.w);
      if (A === 0 && B === 0) { out('dist-out', ['With ' + H.tex('A = B = 0') + ' the equation has no x or y in it, so it is not a line. Move A or B away from 0.']); return; }
      drawL(Cv, ax, A, B, C, NAVY, 2.4);
      var s = A * A + B * B, val = A * x1 + B * y1 + C, k = val / s, nx = x1 - A * k, ny = y1 - B * k, d = Math.abs(val) / Math.sqrt(s), rt = Math.sqrt(s), sq = Math.abs(rt - Math.round(rt)) < 1e-9;
      if (Math.abs(val) > 1e-12) { H.line(g, ax.X(x1), ax.Y(y1), ax.X(nx), ax.Y(ny), OR, 2, [5, 4]); H.dot(g, ax.X(nx), ax.Y(ny), GREEN, 4.5); H.labIn(g, 'N', ax.X(nx) + 8, ax.Y(ny) + 14, GREEN, 'left', 'bold 12px sans-serif', Cv.w);
        H.labIn(g, 'd = ' + H.fx(d, 3), ax.X((x1 + nx) / 2) + 8, ax.Y((y1 + ny) / 2), OR, 'left', 'bold 12px sans-serif', Cv.w); }
      var L = [
        '<b>Line:</b> ' + H.tex(eqTex(A, B, C)) + ', so ' + H.tex('A = ' + tn(A)) + ', ' + H.tex('B = ' + tn(B)) + ', ' + H.tex('C = ' + tn(C)),
        '<b>Distance:</b> ' + H.tex('d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}'),
        H.tex('d = \\dfrac{|' + tn(A) + '\\cdot ' + tb(x1) + ' + ' + tb(B) + '\\cdot ' + tb(y1) + ' + ' + tb(C) + '|}{\\sqrt{' + tb(A) + '^2 + ' + tb(B) + '^2}}'),
        H.tex('d = \\dfrac{|' + tn(val) + '|}{' + (sq ? tn(rt) : '\\sqrt{' + s + '}') + '} = ' + tn(d, 3)) + ' units'
      ];
      if (Math.abs(val) < 1e-12) L.push(H.tex('Ax_1 + By_1 + C = 0') + ': P satisfies the equation, so it lies on the line and ' + H.tex('d = 0') + '.');
      else {
        if (val < 0) L.push('The value inside the modulus is negative. Without the modulus you would get ' + H.tex(tn(val / rt, 3)) + ', a negative distance, which is impossible.');
        L.push('<b>Foot of the perpendicular</b> (JEE): ' + H.tex('k = -\\dfrac{Ax_1 + By_1 + C}{A^2 + B^2}') + ' ' + H.tex('= ' + tn(-k, 4)) + ', ' + H.tex('N = \\left(x_1 + A\\,k,\\ y_1 + B\\,k\\right)') + ', so ' + H.tex('N(' + tn(nx, 3) + ', ' + tn(ny, 3) + ')') + '. Check: ' + H.tex('PN = \\sqrt{(' + tn(x1 - nx, 3) + ')^2 + (' + tn(y1 - ny, 3) + ')^2} = ' + tn(Math.hypot(x1 - nx, y1 - ny), 3)) + '.');
        if (C !== 0) L.push('<b>Which side</b> (JEE): ' + H.tex('Ax_1 + By_1 + C') + ' is ' + (val > 0 ? 'positive' : 'negative') + ' and ' + H.tex('C') + ' (the value at the origin) is ' + (C > 0 ? 'positive' : 'negative') + ', so P is on the ' + ((val > 0) === (C > 0) ? 'same side as' : 'opposite side from') + ' the origin.');
      }
      L.push('Distance of the origin from the line: ' + H.tex('\\dfrac{|C|}{\\sqrt{A^2 + B^2}} = ' + tn(Math.abs(C) / rt, 3)) + '.');
      out('dist-out', L);
    }
  };

  /* ---- lab 6: distance between parallel lines ---- */
  SIM.parl = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px">Line 1: ' + H.tex('Ax + By + C_1 = 0') + '. Line 2 is written with every coefficient multiplied by ' + H.tex('k') + ': ' + H.tex('kAx + kBy + C_2 = 0') + '.</p>' +
        H.slider('qA', '$A$', -4, 4, 1) + H.slider('qB', '$B$', -4, 4, 1) + H.slider('qC1', '$C_1$', -10, 10, 1) + H.slider('qC2', '$C_2$', -10, 10, 1) +
        '<div class="oc-ctl"><span class="oc-small">multiplier k:</span> ' + H.pills('qk', [[1, '$k = 1$'], [2, '$k = 2$'], [3, '$k = 3$'], [-2, '$k = -2$']]) + '</div>' +
        H.canvas('parl-cv', 300) + '<div class="oc-out" id="parl-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('parl-cv'); if (!Cv) return;
      var g = Cv.g, A = +S.qA, B = +S.qB, c1 = +S.qC1, c2 = +S.qC2, k = +S.qk || 1, ax = sqAx(Cv, 6.5);
      if (A === 0 && B === 0) { out('parl-out', ['With ' + H.tex('A = B = 0') + ' the equations have no x or y, so they are not lines. Move A or B away from 0.']); return; }
      var s = A * A + B * B, rt = Math.sqrt(s), sq = Math.abs(rt - Math.round(rt)) < 1e-9, rtT = sq ? tn(rt) : '\\sqrt{' + s + '}', c2k = c2 / k, d = Math.abs(c1 - c2k) / rt, wrong = Math.abs(c1 - c2) / rt;
      drawL(Cv, ax, A, B, c1, NAVY, 2.4); drawL(Cv, ax, k * A, k * B, c2, GREEN, 2.4);
      var n1x = -c1 * A / s, n1y = -c1 * B / s, n2x = -c2k * A / s, n2y = -c2k * B / s;
      if (d > 1e-12) { H.line(g, ax.X(n1x), ax.Y(n1y), ax.X(n2x), ax.Y(n2y), OR, 2.2, [5, 4]); H.dot(g, ax.X(n1x), ax.Y(n1y), OR, 4); H.dot(g, ax.X(n2x), ax.Y(n2y), OR, 4); }
      H.labIn(g, 'line 1', ax.l + 8, ax.t + 14, NAVY, 'left', 'bold 12px sans-serif', Cv.w); H.labIn(g, 'line 2', ax.l + 8, ax.t + 30, GREEN, 'left', 'bold 12px sans-serif', Cv.w);
      var L = [
        '<b>Line 1:</b> ' + H.tex(eqTex(A, B, c1)), '<b>Line 2:</b> ' + H.tex(eqTex(k * A, k * B, c2)) + '. Same slope, so the lines are parallel.'
      ];
      if (k !== 1) L.push('<b>First make the x and y coefficients equal.</b> Divide line 2 by ' + H.tex(tn(k)) + ': ' + H.tex(eqTex(A, B, c2k)) + ', so ' + H.tex('C_2 = ' + tn(c2k, 3)) + '.');
      L.push('<b>Distance:</b> ' + H.tex('d = \\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}} = \\dfrac{|' + tn(c1) + ' - ' + tb(c2k, 3) + '|}{' + rtT + '} = ' + tn(d, 3)) + ' units');
      if (d < 1e-12) L.push('The two equations describe the same line, so the distance is 0.');
      if (k !== 1 && Math.abs(wrong - d) > 1e-9) L.push('<span style="color:' + RED + '"><b>The common mistake:</b></span> using ' + H.tex('C_2 = ' + tn(c2)) + ' straight from line 2 gives ' + H.tex('\\dfrac{|' + tn(c1) + ' - ' + tb(c2) + '|}{' + rtT + '} = ' + tn(wrong, 3)) + ', which is wrong.');
      if (d > 1e-12) L.push('<b>Check:</b> the point ' + H.tex('(' + tn(n1x, 3) + ', ' + tn(n1y, 3) + ')') + ' is on line 1. Its distance from line 2, using line 2 exactly as written: ' + H.tex('\\dfrac{|' + tn(k * A) + '(' + tn(n1x, 3) + ') + ' + tb(k * B) + '(' + tn(n1y, 3) + ') + ' + tb(c2) + '|}{\\sqrt{' + tb(k * A) + '^2 + ' + tb(k * B) + '^2}} = ' + tn(Math.abs(k * A * n1x + k * B * n1y + c2) / (Math.abs(k) * rt), 3)) + '.');
      out('parl-out', L);
    }
  };

  M11start({
    id: 'ch9', n: 9, title: 'Straight Lines',
    start: {
      lead: 'This chapter describes a straight line with an equation. Everything comes from one number, the slope: how steep the line is. Learn to find the slope, to write the equation from whatever is given (a point and a slope, two points, the intercepts), and to find the distance of a point from a line. Conic Sections and much of Class 12 calculus build on this.',
      steps: [
        ['Recall the coordinate tools.', 'Distance formula, section formula and the area of a triangle from its vertices. They come back in almost every question.'],
        ['Master the slope.', '$m = \\tan\\theta = \\dfrac{y_2 - y_1}{x_2 - x_1}$. Know what happens for horizontal lines (slope 0) and vertical lines (slope not defined).'],
        ['Use slopes to compare lines.', 'Parallel: equal slopes. Perpendicular: product $-1$. Angle between two lines: $\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$.'],
        ['Learn the forms of the equation.', 'Point-slope, two-point, slope-intercept and intercept form, and lines parallel to the axes. Choose the form from the data given.'],
        ['Practise the distance formula for a line.', 'Distance of a point from a line, and the distance between two parallel lines after making their coefficients equal.'],
        ['Sketch every answer.', 'A quick sketch catches a wrong sign in the slope or an intercept on the wrong side.'],
        ['Then, for JEE, the general equation.', 'Normal form, the foot of the perpendicular, the image of a point and families of lines. These are marked JEE.']
      ],
      note: 'The CBSE 2025-26 syllabus lists: a brief recall of two-dimensional geometry, slope of a line and angle between two lines, the forms of the equation of a line (parallel to an axis, point-slope, slope-intercept, two-point, intercept form) and the distance of a point from a line. The normal form and the general equation of a line are listed as assessed only formatively in 2025-26, so they are kept here in one topic marked JEE.',
      facts: [
        ['m = \\tan\\theta = \\dfrac{y_2 - y_1}{x_2 - x_1}', 'Slope from the inclination, or from two points with $x_1 \\ne x_2$'],
        ['\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|', 'Acute angle between two lines'],
        ['y - y_0 = m(x - x_0)', 'Point-slope form, the one to reach for first'],
        ['y = mx + c', 'Slope-intercept form: $c$ is the y-intercept'],
        ['\\dfrac{x}{a} + \\dfrac{y}{b} = 1', 'Intercept form: cuts the axes at $(a, 0)$ and $(0, b)$'],
        ['d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}', 'Distance of $(x_1, y_1)$ from the line $Ax + By + C = 0$']
      ],
      board: ['Short questions and one longer question are common', 'School papers ask for slopes, the condition for parallel or perpendicular lines, an equation from given data, the angle between two lines and the distance of a point from a line. Written answers earn marks for the formula, the substitution and a simplified final equation.'],
      jee: 'JEE Main uses straight lines inside almost every coordinate geometry problem: foot of the perpendicular, image of a point, angle bisectors, families of lines and the locus of a moving point. Speed comes from the distance formula and the slope conditions.'
    },
    T: [
      { id: 'recall', icon: '📍', name: 'Recall: distance, section formula and area',
        idea: 'Three tools from Class 10 run through the whole chapter. The distance formula gives the length of a segment. The section formula gives the point that divides a segment in a ratio. The area of a triangle from its vertices tells you whether three points are collinear: the area is zero exactly when they lie on one line.',
        f: [
          ['PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}', 'Distance between $P(x_1, y_1)$ and $Q(x_2, y_2)$'],
          ['\\left(\\dfrac{mx_2 + nx_1}{m + n},\\ \\dfrac{my_2 + ny_1}{m + n}\\right)', 'Point dividing $PQ$ internally in the ratio $m : n$'],
          ['\\left(\\dfrac{x_1 + x_2}{2},\\ \\dfrac{y_1 + y_2}{2}\\right)', 'Mid-point of $PQ$ (ratio $1 : 1$)'],
          ['\\Delta = \\dfrac{1}{2}\\left|\\begin{aligned}&x_1(y_2 - y_3) + x_2(y_3 - y_1)\\\\ &+ x_3(y_1 - y_2)\\end{aligned}\\right|', 'Area of the triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$'],
          ['\\Delta = 0', 'The three points are collinear'],
          ['\\left(\\dfrac{x_1 + x_2 + x_3}{3},\\ \\dfrac{y_1 + y_2 + y_3}{3}\\right)', 'Centroid of a triangle'],
          ['\\left(\\dfrac{mx_2 - nx_1}{m - n},\\ \\dfrac{my_2 - ny_1}{m - n}\\right)', 'JEE: point dividing $PQ$ externally in the ratio $m : n$']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the point that divides the join of $(1, -2)$ and $(4, 7)$ internally in the ratio $1 : 2$.',
            steps: ['Here $m = 1$, $n = 2$, $(x_1, y_1) = (1, -2)$, $(x_2, y_2) = (4, 7)$.', '$x = \\dfrac{1 \\cdot 4 + 2 \\cdot 1}{1 + 2} = \\dfrac{6}{3} = 2$', '$y = \\dfrac{1 \\cdot 7 + 2 \\cdot (-2)}{1 + 2} = \\dfrac{3}{3} = 1$'],
            ans: '$(2, 1)$.' },
          { tag: '2 marks', q: 'Find the area of the triangle with vertices $(1, 1)$, $(4, 2)$ and $(2, 5)$.',
            steps: ['$\\Delta = \\dfrac{1}{2}\\left|1(2 - 5) + 4(5 - 1) + 2(1 - 2)\\right|$', '$\\Delta = \\dfrac{1}{2}\\left|-3 + 16 - 2\\right| = \\dfrac{11}{2}$'],
            ans: '$\\dfrac{11}{2}$ square units.' },
          { tag: '2 marks', q: 'Show that the points $A(1, -1)$, $B(5, 2)$ and $C(9, 5)$ are collinear.',
            steps: ['Use the area formula with $(x_1, y_1) = (1, -1)$, $(x_2, y_2) = (5, 2)$, $(x_3, y_3) = (9, 5)$.', 'The three terms: $1(2 - 5) = -3$, $5(5 + 1) = 30$, $9(-1 - 2) = -27$.', 'Area $= \\dfrac{1}{2}\\left|-3 + 30 - 27\\right| = 0$', 'The area is zero, so the points do not form a triangle.'],
            ans: 'The area of triangle $ABC$ is $0$, so $A$, $B$, $C$ are collinear.' }
        ],
        rules: [
          ['In the section formula, $m$ goes with the far point.', 'The ratio $m : n$ is $AP : PB$, so $m$ multiplies the coordinates of $B$, not $A$.'],
          ['Zero area means collinear.', 'Take the modulus only at the end. A negative value inside just means the vertices were taken clockwise.'],
          ['Distance is never negative.', 'Squares inside the root make the order of subtraction irrelevant.']
        ],
        hooks: [
          ['Cross over in the section formula.', '$m$ with $x_2$, $n$ with $x_1$: the ratio numbers cross over to the opposite ends.'],
          ['Cyclic pattern for area.', '$x_1(y_2 - y_3)$, then shift every index by one: $x_2(y_3 - y_1)$, $x_3(y_1 - y_2)$.']
        ],
        mist: ['Writing $\\dfrac{mx_1 + nx_2}{m + n}$, with the ratio attached to the wrong ends.', 'Forgetting the factor $\\dfrac{1}{2}$ in the area of a triangle.', 'Reporting a negative area instead of taking the modulus.'],
        board: 'A 1 or 2 mark recall question: a mid-point, a point in a given ratio, or showing three points are collinear by area or by slopes.',
        jee: 'The section formula and the centroid are used inside locus and triangle questions. External division and the incentre are JEE extras.',
        sim: 'collinear' },
      { id: 'slope', icon: '📐', name: 'Slope of a line, parallel and perpendicular lines',
        idea: 'The inclination $\\theta$ of a line is the angle it makes with the positive x-axis, measured anticlockwise, with $0^\\circ \\le \\theta < 180^\\circ$. Its slope is $m = \\tan\\theta$: rise divided by run. A horizontal line has slope 0. A vertical line has $\\theta = 90^\\circ$, and $\\tan 90^\\circ$ does not exist, so its slope is <b>not defined</b>. Two non-vertical lines are parallel when their slopes are equal and perpendicular when the product of their slopes is $-1$.',
        f: [
          ['m = \\tan\\theta,\\ \\theta \\ne 90^\\circ', 'Slope from the inclination $\\theta$'],
          ['m = \\dfrac{y_2 - y_1}{x_2 - x_1},\\ x_1 \\ne x_2', 'Slope through two points'],
          ['m = 0', 'Horizontal line, parallel to the x-axis'],
          ['x_1 = x_2 \\Rightarrow m \\text{ not defined}', 'Vertical line, parallel to the y-axis'],
          ['m_1 = m_2', 'Parallel lines (non-vertical)'],
          ['m_1 m_2 = -1', 'Perpendicular lines (neither vertical)'],
          ['m_{AB} = m_{BC}', 'Collinear points $A$, $B$, $C$ (the common point $B$ makes the lines the same)']
        ],
        ex: [
          { tag: '1 mark', q: 'Find the slope of the line through $(3, -2)$ and $(-1, 4)$. Is its inclination acute or obtuse?',
            steps: ['$m = \\dfrac{4 - (-2)}{-1 - 3} = \\dfrac{6}{-4} = -\\dfrac{3}{2}$', 'The slope is negative, so $\\tan\\theta < 0$.'],
            ans: '$m = -\\dfrac{3}{2}$; the inclination is obtuse.' },
          { tag: '3 marks', q: 'The line through $(-2, 6)$ and $(4, 8)$ is perpendicular to the line through $(8, 12)$ and $(x, 24)$. Find $x$.',
            steps: ['$m_1 = \\dfrac{8 - 6}{4 - (-2)} = \\dfrac{2}{6} = \\dfrac{1}{3}$', '$m_2 = \\dfrac{24 - 12}{x - 8} = \\dfrac{12}{x - 8}$', 'Perpendicular: $m_1 m_2 = -1$, so $\\dfrac{1}{3} \\cdot \\dfrac{12}{x - 8} = -1$.', '$\\dfrac{4}{x - 8} = -1 \\Rightarrow x - 8 = -4 \\Rightarrow x = 4$'],
            ans: '$x = 4$.' },
          { tag: '2 marks', q: 'Using slopes, show that $A(3, 0)$, $B(-2, -2)$ and $C(8, 2)$ are collinear.',
            steps: ['$m_{AB} = \\dfrac{-2 - 0}{-2 - 3} = \\dfrac{2}{5}$', '$m_{BC} = \\dfrac{2 - (-2)}{8 - (-2)} = \\dfrac{4}{10} = \\dfrac{2}{5}$', 'The slopes are equal and $B$ is common to $AB$ and $BC$, so they are the same line.'],
            ans: '$A$, $B$, $C$ are collinear.' }
        ],
        rules: [
          ['Slope is rise over run: $\\dfrac{\\Delta y}{\\Delta x}$.', 'If $\\Delta x = 0$ the slope is not defined. Do not write $\\infty$ in a school answer; write "not defined, the line is vertical".'],
          ['Perpendicular means $m_1 m_2 = -1$.', 'A vertical line and a horizontal line are perpendicular, but the product rule cannot be used because one slope does not exist.'],
          ['Equal slopes mean parallel.', 'Equal slopes and a common point mean the same line: that is the collinearity test.']
        ],
        hooks: [
          ['Uphill positive, downhill negative.', 'Reading left to right, a line going up has $m > 0$ (acute $\\theta$), going down has $m < 0$ (obtuse $\\theta$).'],
          ['Flip and change the sign.', 'A perpendicular slope is the negative reciprocal: $\\dfrac{2}{3}$ becomes $-\\dfrac{3}{2}$.']
        ],
        mist: ['Mixing the order: $\\dfrac{y_2 - y_1}{x_1 - x_2}$ changes the sign of the slope.', 'Calling the slope of a vertical line 0. Slope 0 is horizontal.', 'Measuring the inclination from the y-axis or clockwise.'],
        board: 'Slope from two points or from an inclination, finding an unknown coordinate from a parallel or perpendicular condition, and collinearity by slopes.',
        jee: 'Slope conditions appear inside triangle problems: orthocentre (perpendicular slopes), altitudes and the shape of a quadrilateral.',
        sim: 'slope', sim2: 'collinear' },
      { id: 'angle', icon: '📐', name: 'Angle between two lines',
        idea: 'Two intersecting lines make two angles that add up to $180^\\circ$: one acute and one obtuse. If the lines have inclinations $\\theta_1$ and $\\theta_2$, the angle between them is $\\theta_2 - \\theta_1$, and the tangent of the difference gives $\\dfrac{m_2 - m_1}{1 + m_1 m_2}$. The modulus picks the acute angle. When one line is vertical the formula breaks down, so use the inclinations directly.',
        f: [
          ['\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|', 'Acute angle $\\theta$ between lines of slopes $m_1$ and $m_2$, with $1 + m_1 m_2 \\ne 0$'],
          ['\\phi = 180^\\circ - \\theta', 'The obtuse angle between the same two lines'],
          ['1 + m_1 m_2 = 0', 'The lines are perpendicular ($\\theta = 90^\\circ$)'],
          ['m_1 = m_2', 'The lines are parallel ($\\theta = 0^\\circ$)'],
          ['\\theta = |90^\\circ - \\alpha|', 'One line vertical, the other of inclination $\\alpha$ (take $180^\\circ$ minus it if obtuse)']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the acute angle between the lines with slopes $2$ and $-3$.',
            steps: ['$\\tan\\theta = \\left|\\dfrac{-3 - 2}{1 + (2)(-3)}\\right| = \\left|\\dfrac{-5}{-5}\\right| = 1$', '$\\theta = 45^\\circ$'],
            ans: '$45^\\circ$ (the obtuse angle is $135^\\circ$).' },
          { tag: '3 marks', q: 'The angle between two lines is $\\dfrac{\\pi}{4}$ and the slope of one of them is $\\dfrac{1}{2}$. Find the slope of the other line.',
            steps: ['Let the other slope be $m$. Then $\\tan 45^\\circ = 1 = \\left|\\dfrac{m - \\frac{1}{2}}{1 + \\frac{m}{2}}\\right|$,', 'that is $\\left|\\dfrac{2m - 1}{2 + m}\\right| = 1$.', 'Case $+1$: $2m - 1 = 2 + m$, so $m = 3$.', 'Case $-1$: $2m - 1 = -(2 + m)$, so $3m = -1$ and $m = -\\dfrac{1}{3}$.'],
            ans: '$m = 3$ or $m = -\\dfrac{1}{3}$. Both lines make $45^\\circ$ with the given one.' },
          { tag: '2 marks', q: 'Find the acute angle between the line $y = \\sqrt{3}x + 1$ and the line $x = 2$.',
            steps: ['$x = 2$ is vertical, so the formula cannot be used.', 'The first line has $m = \\sqrt{3}$, so its inclination is $60^\\circ$.', 'The vertical line has inclination $90^\\circ$, so the angle is $90^\\circ - 60^\\circ = 30^\\circ$.'],
            ans: '$30^\\circ$.' }
        ],
        rules: [
          ['Take both signs when the angle is given.', 'Removing the modulus gives two equations and usually two answers. Dropping one loses marks.'],
          ['$1 + m_1 m_2 = 0$ means perpendicular.', 'Then the formula has a zero denominator; do not try to evaluate it.'],
          ['The modulus gives the acute angle.', 'If a question asks for the obtuse angle, subtract from $180^\\circ$.']
        ],
        hooks: [
          ['Difference over one plus product.', 'Like $\\tan(A - B) = \\dfrac{\\tan A - \\tan B}{1 + \\tan A \\tan B}$, which is exactly where it comes from.'],
          ['Vertical breaks the formula.', 'No slope, no formula: go back to the angles with the x-axis.']
        ],
        mist: ['Using $1 - m_1 m_2$ in the denominator.', 'Keeping only the $+$ case when the angle is given and a slope is asked.', 'Giving the obtuse angle when the acute one is wanted.'],
        board: 'Finding the angle between two given lines, or a slope from a given angle, usually 2 or 3 marks.',
        jee: 'Lines through a point making a given angle with a line, equations of the sides of an equilateral triangle or a square, and angle bisectors.',
        sim: 'angle' },
      { id: 'forms', icon: '✏️', name: 'Equation of a line: point-slope, two-point, slope-intercept',
        idea: 'A line is fixed by a point and a slope. Every form comes from that. Through $(x_0, y_0)$ with slope $m$, any other point $(x, y)$ on the line gives the same slope: $\\dfrac{y - y_0}{x - x_0} = m$. Given two points, find the slope first. Given the slope and the y-intercept $c$, the point is $(0, c)$. Lines parallel to the axes are the special cases $y = b$ and $x = a$.',
        f: [
          ['y = b', 'Horizontal line through $(0, b)$; the x-axis is $y = 0$'],
          ['x = a', 'Vertical line through $(a, 0)$; the y-axis is $x = 0$'],
          ['y - y_0 = m(x - x_0)', 'Point-slope form: through $(x_0, y_0)$ with slope $m$'],
          ['y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}(x - x_1)', 'Two-point form, with $x_1 \\ne x_2$'],
          ['y = mx + c', 'Slope-intercept form: slope $m$, y-intercept $c$'],
          ['y = m(x - d)', 'Slope $m$ and x-intercept $d$']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the equation of the line through $(-2, 3)$ with slope $-4$.',
            steps: ['$y - 3 = -4(x - (-2)) = -4(x + 2)$', '$y - 3 = -4x - 8$', '$4x + y + 5 = 0$'],
            ans: '$4x + y + 5 = 0$.' },
          { tag: '2 marks', q: 'Find the equation of the line through $(1, -1)$ and $(3, 5)$.',
            steps: ['Slope $= \\dfrac{5 - (-1)}{3 - 1} = 3$.', '$y - (-1) = 3(x - 1) \\Rightarrow y + 1 = 3x - 3$', '$3x - y - 4 = 0$', 'Check with $(3, 5)$: $9 - 5 - 4 = 0$.'],
            ans: '$3x - y - 4 = 0$.' },
          { tag: '3 marks', q: 'An auto-rickshaw fare in a city is ₹40 for 2 km and ₹70 for 5 km. Assuming the fare $F$ is a linear function of the distance $d$, find the relation and the fare for 8 km.',
            steps: ['The points $(d, F)$ are $(2, 40)$ and $(5, 70)$. Slope $= \\dfrac{70 - 40}{5 - 2} = 10$.', '$F - 40 = 10(d - 2) \\Rightarrow F = 10d + 20$', 'For $d = 8$: $F = 80 + 20 = 100$.'],
            ans: '$F = 10d + 20$; the fare for 8 km is ₹100 (₹20 fixed charge plus ₹10 per km).' }
        ],
        rules: [
          ['Point-slope is the master form.', 'Two points: find the slope, then use point-slope. Intercept $c$: use the point $(0, c)$.'],
          ['Two points with the same x give a vertical line.', 'The two-point form fails there: write $x = x_1$ straight away.'],
          ['Finish in a clean form.', 'Clear fractions and write $Ax + By + C = 0$ with whole numbers, unless the question asks for a particular form.']
        ],
        hooks: [
          ['One point plus one slope equals one line.', 'Whatever is given, turn it into a point and a slope.'],
          ['$c$ is where you cross the y-axis.', 'Put $x = 0$ in $y = mx + c$ and you get $y = c$.']
        ],
        mist: ['Writing $y - y_0 = m(x + x_0)$ with the wrong sign for a negative coordinate.', 'Treating $c$ in $y = mx + c$ as the x-intercept.', 'Leaving the answer with fractions and mixed terms on both sides.'],
        board: 'Equation of a line from a point and slope, two points, or the slope and an intercept. Also lines parallel or perpendicular to a given line through a point.',
        jee: 'The equation is the first step of almost every coordinate question. Fast conversion between forms matters more than any single formula.',
        sim: 'forms' },
      { id: 'intercept', icon: '✂️', name: 'Intercept form and lines parallel to the axes',
        idea: 'A line that cuts the x-axis at $(a, 0)$ and the y-axis at $(0, b)$, with $a, b$ both non-zero, has the equation $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$. To read the intercepts of any line, put $y = 0$ to get the x-intercept and $x = 0$ to get the y-intercept. A line through the origin has both intercepts zero and has no intercept form.',
        f: [
          ['\\dfrac{x}{a} + \\dfrac{y}{b} = 1', 'Intercept form, $a \\ne 0$, $b \\ne 0$'],
          ['m = -\\dfrac{b}{a}', 'Slope of the line in intercept form'],
          ['x + y = a', 'Equal non-zero intercepts'],
          ['\\dfrac{1}{2}|ab|', 'Area of the triangle the line cuts off with the axes'],
          ['\\left(\\dfrac{a}{2}, \\dfrac{b}{2}\\right)', 'Mid-point of the part of the line between the axes']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the equation of the line that cuts off intercepts $3$ and $-2$ on the x- and y-axes.',
            steps: ['$\\dfrac{x}{3} + \\dfrac{y}{-2} = 1$', 'Multiply by $6$: $2x - 3y = 6$'],
            ans: '$2x - 3y - 6 = 0$.' },
          { tag: '3 marks', q: 'Find the equation of the line through $(2, 3)$ that makes equal non-zero intercepts on the axes.',
            steps: ['Equal intercepts $a$: $\\dfrac{x}{a} + \\dfrac{y}{a} = 1$, that is $x + y = a$.', 'The point $(2, 3)$ lies on it: $a = 2 + 3 = 5$.'],
            ans: '$x + y = 5$. (If zero intercepts were allowed, the line $3x - 2y = 0$ through the origin would also qualify.)' },
          { tag: '3 marks', q: 'The point $(2, 3)$ is the mid-point of the segment of a line between the axes. Find the line.',
            steps: ['The segment runs from $(a, 0)$ to $(0, b)$, so its mid-point is $\\left(\\dfrac{a}{2}, \\dfrac{b}{2}\\right) = (2, 3)$.', '$a = 4$, $b = 6$', '$\\dfrac{x}{4} + \\dfrac{y}{6} = 1 \\Rightarrow 3x + 2y = 12$'],
            ans: '$3x + 2y - 12 = 0$.' }
        ],
        rules: [
          ['Put $y = 0$ for the x-intercept, $x = 0$ for the y-intercept.', 'An intercept can be negative: it is a coordinate, not a length.'],
          ['The right side must be 1.', '$\\dfrac{x}{3} + \\dfrac{y}{4} = 2$ is not in intercept form: divide by 2 first, giving intercepts $6$ and $8$.'],
          ['Lines through the origin have no intercept form.', 'In "equal intercepts" questions, mention the line through the origin if zero intercepts are allowed.']
        ],
        hooks: [
          ['Under $x$ sits the x-intercept.', 'In $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$, the number below each letter is where the line crosses that axis.'],
          ['Mid-point doubles to intercepts.', 'If $(h, k)$ is the mid-point of the cut-off segment, the intercepts are $2h$ and $2k$.']
        ],
        mist: ['Reading intercepts from $3x + 4y = 12$ as $3$ and $4$. They are $4$ and $3$: divide by $12$ first.', 'Writing a negative intercept as positive.', 'Using the intercept form for a line through the origin.'],
        board: 'Equations from intercepts, intercepts from equations, equal or opposite intercepts through a point, and the mid-point type.',
        jee: 'Intercept form turns area and mid-point conditions into one line. Locus questions often start from a line with variable intercepts.',
        sim: 'forms' },
      { id: 'dist', icon: '📏', name: 'Distance of a point from a line',
        idea: 'The distance of a point from a line is the length of the perpendicular from the point to the line: the shortest way across. For the line $Ax + By + C = 0$ and the point $(x_1, y_1)$, substitute the point into the left side, take the modulus and divide by $\\sqrt{A^2 + B^2}$. Two parallel lines are a constant distance apart; once their x and y coefficients are made equal, the distance is the difference of the constants over the same root.',
        f: [
          ['d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}', 'Distance of $(x_1, y_1)$ from the line $Ax + By + C = 0$'],
          ['d = \\dfrac{|C|}{\\sqrt{A^2 + B^2}}', 'Distance of the origin from the line'],
          ['d = \\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}', 'Distance between the parallel lines $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$'],
          ['d = \\dfrac{|c_1 - c_2|}{\\sqrt{1 + m^2}}', 'Distance between $y = mx + c_1$ and $y = mx + c_2$'],
          ['\\dfrac{x - x_1}{A} = \\dfrac{y - y_1}{B} = k', 'JEE: foot of the perpendicular from $(x_1, y_1)$, with $k$ below'],
          ['k = -\\dfrac{Ax_1 + By_1 + C}{A^2 + B^2}', 'JEE: use $2k$ in place of $k$ to get the image of the point in the line']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the distance of the point $(3, -5)$ from the line $3x - 4y - 26 = 0$.',
            steps: ['$d = \\dfrac{|3(3) - 4(-5) - 26|}{\\sqrt{3^2 + (-4)^2}}$', '$d = \\dfrac{|9 + 20 - 26|}{5} = \\dfrac{3}{5}$'],
            ans: '$\\dfrac{3}{5}$ units.' },
          { tag: '2 marks', q: 'Find the distance between the parallel lines $3x - 4y + 7 = 0$ and $3x - 4y + 5 = 0$.',
            steps: ['The x and y coefficients already match: $A = 3$, $B = -4$.', '$d = \\dfrac{|7 - 5|}{\\sqrt{9 + 16}} = \\dfrac{2}{5}$'],
            ans: '$\\dfrac{2}{5}$ units.' },
          { tag: '3 marks', q: 'Find the distance between the parallel lines $6x + 8y - 5 = 0$ and $3x + 4y + 10 = 0$.',
            steps: ['Divide the first equation by 2 to match the coefficients: $3x + 4y - \\dfrac{5}{2} = 0$.', '$d = \\dfrac{\\left|-\\dfrac{5}{2} - 10\\right|}{\\sqrt{3^2 + 4^2}} = \\dfrac{25/2}{5}$', '$d = \\dfrac{5}{2}$'],
            ans: '$\\dfrac{5}{2}$ units. Using $|-5 - 10|$ without matching the coefficients would give $3$, which is wrong.' }
        ],
        rules: [
          ['Bring the line to $Ax + By + C = 0$ first.', 'For $y = 2x + 3$ write $2x - y + 3 = 0$, so $C = 3$, not $-3$.'],
          ['Parallel lines: same $A$ and $B$ before using $|C_1 - C_2|$.', 'If one equation is a multiple of the other, divide first.'],
          ['The modulus makes the distance positive.', 'The sign of $Ax_1 + By_1 + C$ still tells which side of the line the point is on (useful in JEE).']
        ],
        hooks: [
          ['Plug in, modulus, divide by the root.', 'Put the point into the line, drop the sign, divide by $\\sqrt{A^2 + B^2}$.'],
          ['Root of the squares of the x and y coefficients only.', 'The constant $C$ never goes under the root.']
        ],
        mist: ['Including $C$ in the root: $\\sqrt{A^2 + B^2 + C^2}$.', 'Forgetting to write the line with zero on one side.', 'Using $|C_1 - C_2|$ when the coefficients of $x$ and $y$ differ between the two lines.'],
        board: 'Distance of a point from a line, distance between parallel lines, and finding a point on a line at a given distance from another line.',
        jee: 'Foot of the perpendicular, image of a point in a line, the area of a triangle as half base times height, and points equidistant from two lines (bisectors).',
        sim: 'dist', sim2: 'parl' },
      { id: 'general', icon: '⚡', name: 'General equation and normal form (JEE)',
        idea: '<b>JEE: assessed only formatively in CBSE 2025-26.</b> Every line can be written as $Ax + By + C = 0$ with $A$ and $B$ not both zero. From it you read the slope $-\\dfrac{A}{B}$ and the intercepts. The normal form $x\\cos\\omega + y\\sin\\omega = p$ describes a line by the length $p$ of the perpendicular from the origin and the angle $\\omega$ that perpendicular makes with the x-axis. JEE also uses the foot of the perpendicular, the image of a point and the family of lines through the meeting point of two lines.',
        f: [
          ['Ax + By + C = 0', 'General equation of a line ($A$, $B$ not both zero)'],
          ['m = -\\dfrac{A}{B},\\ \\ c = -\\dfrac{C}{B}', 'Slope and y-intercept, when $B \\ne 0$'],
          ['x\\cos\\omega + y\\sin\\omega = p', 'Normal form: $p \\ge 0$ is the perpendicular distance from the origin'],
          ['\\cos\\omega = \\dfrac{\\mp A}{\\sqrt{A^2 + B^2}}', 'Converting $Ax + By + C = 0$ to normal form: choose the sign that makes $p$ positive'],
          ['\\sin\\omega = \\dfrac{\\mp B}{\\sqrt{A^2 + B^2}}', 'Use the same sign as for $\\cos\\omega$'],
          ['p = \\dfrac{|C|}{\\sqrt{A^2 + B^2}}', 'The length of the perpendicular from the origin'],
          ['Ax + By + k = 0', 'A line parallel to $Ax + By + C = 0$'],
          ['Bx - Ay + k = 0', 'A line perpendicular to $Ax + By + C = 0$'],
          ['L_1 + \\lambda L_2 = 0', 'A line through the intersection of $L_1 = 0$ and $L_2 = 0$']
        ],
        ex: [
          { tag: 'JEE', q: 'Reduce $\\sqrt{3}x + y - 8 = 0$ to normal form and find $p$ and $\\omega$.',
            steps: ['$\\sqrt{A^2 + B^2} = \\sqrt{3 + 1} = 2$. Move the constant: $\\sqrt{3}x + y = 8$.', 'Divide by 2: $\\dfrac{\\sqrt{3}}{2}x + \\dfrac{1}{2}y = 4$.', '$\\cos\\omega = \\dfrac{\\sqrt{3}}{2}$, $\\sin\\omega = \\dfrac{1}{2}$, so $\\omega = 30^\\circ$, and $p = 4$.'],
            ans: '$x\\cos 30^\\circ + y\\sin 30^\\circ = 4$; $p = 4$, $\\omega = 30^\\circ$.' },
          { tag: 'JEE', q: 'Find the lines through $(1, -2)$ parallel and perpendicular to $3x - 4y + 5 = 0$.',
            steps: ['Parallel: $3x - 4y + k = 0$. Put $(1, -2)$: $3 + 8 + k = 0$, so $k = -11$.', 'Perpendicular: $4x + 3y + k = 0$. Put $(1, -2)$: $4 - 6 + k = 0$, so $k = 2$.'],
            ans: 'Parallel: $3x - 4y - 11 = 0$. Perpendicular: $4x + 3y + 2 = 0$.' },
          { tag: 'JEE', q: 'Find the foot of the perpendicular from $(-1, 3)$ to the line $3x - 4y - 16 = 0$.',
            steps: ['$\\dfrac{x + 1}{3} = \\dfrac{y - 3}{-4} = -\\dfrac{3(-1) - 4(3) - 16}{9 + 16} = \\dfrac{31}{25}$', '$x = -1 + \\dfrac{93}{25} = \\dfrac{68}{25}$, $y = 3 - \\dfrac{124}{25} = -\\dfrac{49}{25}$', 'Check: $3 \\cdot \\dfrac{68}{25} - 4\\left(-\\dfrac{49}{25}\\right) - 16$ $= \\dfrac{204 + 196 - 400}{25} = 0$.'],
            ans: '$\\left(\\dfrac{68}{25}, -\\dfrac{49}{25}\\right)$.' }
        ],
        rules: [
          ['Parallel: keep $A$ and $B$, change $C$.', 'Perpendicular: swap $A$ and $B$ and change one sign. Then fix the constant with the given point.'],
          ['In normal form $p$ is never negative.', 'If the constant comes out negative, divide by $-\\sqrt{A^2 + B^2}$ instead.'],
          ['Image of a point: twice the foot step.', 'Use $-2\\dfrac{Ax_1 + By_1 + C}{A^2 + B^2}$ on the right side instead of $-1$ times it.']
        ],
        hooks: [
          ['Slope is minus x-coefficient over y-coefficient.', '$-\\dfrac{A}{B}$: "minus a by b".'],
          ['Normal form: cos with x, sin with y, distance on the right.', '$p$ is the length of the normal from the origin.']
        ],
        mist: ['Taking the slope of $Ax + By + C = 0$ as $\\dfrac{A}{B}$ or $-\\dfrac{B}{A}$.', 'Leaving $p$ negative in the normal form.', 'Using this topic in a school answer when the question asks for a specific form from the syllabus.'],
        board: 'Assessed only formatively in CBSE 2025-26, so it does not carry marks in the annual exam. You still read slopes from equations like $2x + 3y = 6$ by rearranging into $y = mx + c$.',
        jee: 'Core JEE material: foot of the perpendicular, image in a line (mirror and reflected ray questions), concurrency of three lines, family of lines and angle bisectors.',
        sim: 'dist', sim2: 'parl' }
    ],
    SIMS: [
      { id: 'slope', icon: '📐', title: 'Slope from two points', desc: 'Move two points and watch rise over run, the inclination, and what happens when the line becomes vertical.' },
      { id: 'angle', icon: '✖️', title: 'Angle between two lines', desc: 'Set the inclinations of two lines and see the tangent formula pick the acute angle, and where it breaks.' },
      { id: 'forms', icon: '✏️', title: 'Four forms, one line', desc: 'Build a line in point-slope, two-point, slope-intercept or intercept form and see it in $Ax + By + C = 0$.' },
      { id: 'collinear', icon: '🔺', title: 'Collinear or a triangle?', desc: 'Move a third point and watch the area of the triangle and the slopes decide collinearity.' },
      { id: 'dist', icon: '📏', title: 'Distance of a point from a line', desc: 'Change the line and the point; see the perpendicular, the formula with substitution and the modulus at work.' },
      { id: 'parl', icon: '🟰', title: 'Distance between parallel lines', desc: 'Scale the second equation and see why the coefficients must match before using $|C_1 - C_2|$.' }
    ],
    S: { sx1: -2, sy1: -1, sx2: 3, sy2: 2, an1: 45, an2: 120, fm: 'ps', fx1: 1, fy1: 2, fx2: 4, fy2: -1, fsl: -0.5, fc: 1, fa: 3, fb: 2, cp: 'p1', cx: 1, cy: 2.5, dA: 3, dB: 4, dC: -12, dpx: 4, dpy: 3, qA: 3, qB: 4, qC1: -12, qC2: 6, qk: 2 },
    SIM: SIM,
    sheet: [
      { title: 'Which form to use', head: ['You are given', 'Use', 'Equation'],
        rows: [
          ['A point and the slope', 'Point-slope', '$y - y_0 = m(x - x_0)$'],
          ['Two points', 'Two-point (or slope, then point-slope)', '$y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}(x - x_1)$'],
          ['Slope and y-intercept', 'Slope-intercept', '$y = mx + c$'],
          ['Both intercepts (non-zero)', 'Intercept', '$\\dfrac{x}{a} + \\dfrac{y}{b} = 1$'],
          ['Parallel to the x-axis through $(h, k)$', 'Horizontal line', '$y = k$'],
          ['Parallel to the y-axis through $(h, k)$', 'Vertical line', '$x = h$'],
          ['Perpendicular distance $p$ and angle $\\omega$ (JEE)', 'Normal form', '$x\\cos\\omega + y\\sin\\omega = p$']
        ],
        note: 'In a written answer, end with the equation in the form the question asks for, or in $Ax + By + C = 0$ with whole numbers.' },
      { title: 'Slopes to know', head: ['Inclination $\\theta$', 'Slope $m = \\tan\\theta$', 'The line'],
        rows: [
          ['$0^\\circ$', '$0$', 'Horizontal'],
          ['$30^\\circ$', '$\\dfrac{1}{\\sqrt{3}}$', 'Gentle rise'],
          ['$45^\\circ$', '$1$', '$y = x$ direction'],
          ['$60^\\circ$', '$\\sqrt{3}$', 'Steep rise'],
          ['$90^\\circ$', 'not defined', 'Vertical'],
          ['$120^\\circ$', '$-\\sqrt{3}$', 'Steep fall'],
          ['$135^\\circ$', '$-1$', '$y = -x$ direction'],
          ['$150^\\circ$', '$-\\dfrac{1}{\\sqrt{3}}$', 'Gentle fall']
        ] }
    ],
    exam: {
      lead: 'Straight Lines is formula-driven and quick to score in, as long as signs are handled carefully. Most lost marks come from a wrong sign in a slope or a constant, or from a vertical line treated as if it had a slope.',
      memory: [
        'Slope: $m = \\tan\\theta = \\dfrac{y_2 - y_1}{x_2 - x_1}$; horizontal $m = 0$, vertical not defined.',
        'Parallel $m_1 = m_2$; perpendicular $m_1 m_2 = -1$.',
        'Angle: $\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$.',
        'The forms: $y - y_0 = m(x - x_0)$, two-point, $y = mx + c$, $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$, and $x = a$, $y = b$.',
        'Distance: $\\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$ and $\\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$.',
        'Section formula and the area of a triangle, for collinearity.'
      ],
      board: [
        'Write the formula first, then substitute with brackets around negative numbers.',
        'For a vertical line write "slope not defined" and give the equation $x = a$; never divide by zero.',
        'When an angle is given and a slope is asked, remove the modulus with both signs and give both answers.',
        'Simplify the final equation to $Ax + By + C = 0$ with whole numbers and check it with the given point.',
        'For parallel lines, show the step that makes the x and y coefficients equal.'
      ],
      jee: [
        'Use the foot-of-perpendicular and image formula in one line instead of solving two equations.',
        'For a family through the meeting point of two lines, write $L_1 + \\lambda L_2 = 0$ and fix $\\lambda$ from the extra condition.',
        'For a triangle, find slopes of the sides first: right angles and isosceles shapes show up immediately.',
        'The sign of $Ax_1 + By_1 + C$ tells which side of a line a point is on; use it for regions and for two points on the same side.',
        'Check answers with a rough sketch: wrong signs show up as lines in the wrong quadrant.'
      ],
      plan: [
        ['Day 1', 'Topics 1 to 3. Do the slope, collinear and angle labs. Work ten slope, parallel and perpendicular questions and five angle questions, including one with a vertical line.'],
        ['Day 2', 'Topics 4 and 5. Use the forms lab for each form. Write twelve equations from different data and convert each to $Ax + By + C = 0$.'],
        ['Day 3', 'Topic 6 with the distance and parallel-lines labs. Then the NCERT exercises and the miscellaneous exercise, timed.'],
        ['JEE days', 'Topic 7: normal form, foot of the perpendicular, image of a point, families of lines and bisectors. Then mixed JEE Main questions on lines.']
      ]
    }
  });
})();
