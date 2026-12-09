/* Maths Studio (Class 12): Chapter 2, Inverse Trigonometric Functions. Data and labs for maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var PI = Math.PI, NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  /* k·π/d as TeX and as plain text */
  function piT(k, d) { if (k === 0) return '0'; var g = gcd(k, d), n = Math.abs(k / g), m = d / g, s = k < 0 ? '-' : '', top = (n === 1 ? '' : n) + '\\pi'; return m === 1 ? s + top : s + '\\dfrac{' + top + '}{' + m + '}'; }
  function piU(k, d) { if (k === 0) return '0'; var g = gcd(k, d), n = Math.abs(k / g), m = d / g; return (k < 0 ? '−' : '') + (n === 1 ? '' : n) + 'π' + (m === 1 ? '' : '/' + m); }
  function tn(x, d) { return isFinite(x) ? String(+x.toFixed(d == null ? 3 : d)) : '\\text{not defined}'; }   /* number for TeX */
  var FN = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc'];
  var NT = { sin: '\\sin^{-1}', cos: '\\cos^{-1}', tan: '\\tan^{-1}', cot: '\\cot^{-1}', sec: '\\sec^{-1}', csc: '\\text{cosec}^{-1}' };
  var DT = { sin: '\\sin', cos: '\\cos', tan: '\\tan', cot: '\\cot', sec: '\\sec', csc: '\\text{cosec}\\,' };
  var NU = { sin: 'sin⁻¹', cos: 'cos⁻¹', tan: 'tan⁻¹', cot: 'cot⁻¹', sec: 'sec⁻¹', csc: 'cosec⁻¹' };
  var DU = { sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'cosec' };
  var BR = { sin: '\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]', cos: '[0,\\pi]', tan: '\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)', cot: '(0,\\pi)',
    sec: '[0,\\pi]-\\left\\{\\dfrac{\\pi}{2}\\right\\}', csc: '\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]-\\{0\\}' };
  var LOW = { sin: true, tan: true, csc: true };   /* branch centred on 0; the others run from 0 to π */
  function pillsF(key, list) { return H.pills(key, list.map(function (f) { return [f, '$' + NT[f] + 'x$']; })); }
  /* principal value, or NaN where the function is not defined */
  function inv(f, x) {
    if (f === 'sin') return Math.abs(x) <= 1 ? Math.asin(x) : NaN;
    if (f === 'cos') return Math.abs(x) <= 1 ? Math.acos(x) : NaN;
    if (f === 'tan') return Math.atan(x);
    if (f === 'cot') return x === 0 ? PI / 2 : x > 0 ? Math.atan(1 / x) : PI + Math.atan(1 / x);
    if (f === 'sec') return Math.abs(x) >= 1 ? Math.acos(1 / x) : NaN;
    return Math.abs(x) >= 1 ? Math.asin(1 / x) : NaN;
  }
  function trig(f, t) {
    var s = Math.sin(t), c = Math.cos(t);
    if (f === 'sin') return s; if (f === 'cos') return c;
    if (f === 'tan') return Math.abs(c) < 1e-9 ? NaN : s / c;
    if (f === 'cot') return Math.abs(s) < 1e-9 ? NaN : c / s;
    if (f === 'sec') return Math.abs(c) < 1e-9 ? NaN : 1 / c;
    return Math.abs(s) < 1e-9 ? NaN : 1 / s;
  }
  /* dashed horizontal guide at y = kπ/2 with its label at the right edge */
  function hguide(C, ax, k) { var y = ax.Y(k * PI / 2); H.line(C.g, ax.l, y, ax.r, y, '#b9c2d6', 1, [5, 4]); H.lab(C.g, 'y = ' + piU(k, 2), ax.r - 4, y - 4, GREY, 'right', '11px sans-serif'); }
  function deg(y) { return H.fx(y * 180 / PI, 1) + '°'; }
  /* ---- lab 1: principal value finder ---- */
  var R3 = Math.sqrt(3), R2 = Math.SQRT2;
  var PVA = [[-1, '-1'], [-R3 / 2, '-\\tfrac{\\sqrt{3}}{2}'], [-1 / R2, '-\\tfrac{1}{\\sqrt{2}}'], [-0.5, '-\\tfrac{1}{2}'], [0, '0'], [0.5, '\\tfrac{1}{2}'], [1 / R2, '\\tfrac{1}{\\sqrt{2}}'], [R3 / 2, '\\tfrac{\\sqrt{3}}{2}'], [1, '1']];
  var PVB = [[-R3, '-\\sqrt{3}'], [-1, '-1'], [-1 / R3, '-\\tfrac{1}{\\sqrt{3}}'], [0, '0'], [1 / R3, '\\tfrac{1}{\\sqrt{3}}'], [1, '1'], [R3, '\\sqrt{3}']];
  var PVC = [[-2, '-2'], [-R2, '-\\sqrt{2}'], [-2 / R3, '-\\tfrac{2}{\\sqrt{3}}'], [-1, '-1'], [1, '1'], [2 / R3, '\\tfrac{2}{\\sqrt{3}}'], [R2, '\\sqrt{2}'], [2, '2']];
  function pvList() { return S.pf === 'sin' || S.pf === 'cos' ? PVA : S.pf === 'tan' || S.pf === 'cot' ? PVB : PVC; }
  function pvIdx() { var L = pvList(), i = Math.round(+S.pi) || 0; return Math.max(0, Math.min(L.length - 1, i)); }
  SIM.pv = {
    html: function () {
      var L = pvList(), i = pvIdx();
      return '<div class="oc-ctl">' + FN.map(function (f) { return '<button type="button" class="oc-pill" data-act="f-' + f + '" aria-pressed="' + (f === S.pf) + '">' + H.tex(NT[f] + 'x') + '</button>'; }).join('') + '</div><div class="oc-ctl" style="margin-top:8px">' + H.pills('pi', L.map(function (v, k) { return [k, '$' + v[1] + '$']; }), i, 'or') + '</div>' +
        H.canvas('pv-cv', 300) + '<div class="oc-out" id="pv-out"></div>';
    },
    act: function (name) { if (name.indexOf('f-') === 0 && NT[name.slice(2)]) S.pf = name.slice(2); },
    update: function () {
      var f = S.pf, L = pvList(), it = L[pvIdx()], x = it[0], y = inv(f, x), k = Math.round(y / PI * 12), low = !!LOW[f];
      var C = H.ctx2d('pv-cv'); if (!C) return;
      var xm = f === 'sin' || f === 'cos' ? 1.4 : 2.5;
      var ax = H.axes(C, { xmin: -xm, xmax: xm, ymin: low ? -1.95 : -0.45, ymax: low ? 1.95 : 3.5, xl: 'x', yl: 'y' }), g = C.g, F = function (t) { return inv(f, t); };
      if (low) { hguide(C, ax, -1); hguide(C, ax, 1); } else { hguide(C, ax, 1); hguide(C, ax, 2); }
      if (f === 'sec' || f === 'csc') { H.curve(C, ax, F, NAVY, 2.4, -xm, -1); H.curve(C, ax, F, NAVY, 2.4, 1, xm); }
      else if (f === 'sin' || f === 'cos') H.curve(C, ax, F, NAVY, 2.4, -1, 1);
      else H.curve(C, ax, F, NAVY, 2.4);
      var px = ax.X(x), py = ax.Y(y);
      H.line(g, px, ax.Y(0), px, py, OR, 1.2, [4, 3]); H.line(g, ax.X(0), py, px, py, OR, 1.2, [4, 3]); H.dot(g, px, py, OR, 6);
      var inc = f === 'sin' || f === 'tan' || f === 'sec';
      H.labIn(g, '(' + H.fx(x, 3) + ', ' + piU(k, 12) + ')', px + 10, py + (inc ? 18 : -10), INK, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'y = ' + NU[f] + ' x', ax.l + 8, ax.b - 8, NAVY, 'left', 'bold 12px sans-serif', C.w);
      var o = '<div>Let ' + H.tex(NT[f] + '\\left(' + it[1] + '\\right)=y') + '. Then ' + H.tex(DT[f] + ' y=' + it[1]) + ' and ' + H.tex('y\\in' + BR[f]) + '.</div>';
      if (x < 0) {
        var a = inv(f, -x), ka = Math.round(a / PI * 12);
        o += '<div style="margin-top:6px">Reference angle: ' + H.tex(DT[f] + '\\left(' + piT(ka, 12) + '\\right)=' + it[1].replace('-', '')) + '. ' +
          (low ? 'The input is negative and this branch contains negative angles, so use ' + H.tex(DT[f] + '(-\\theta)=-' + DT[f] + '\\theta') + '.'
            : 'The input is negative and this branch has no negative angles, so use ' + H.tex(DT[f] + '(\\pi-\\theta)=-' + DT[f] + '\\theta') + ': ' + H.tex('\\pi-' + piT(ka, 12) + '=' + piT(k, 12)) + '.') + '</div>';
      }
      o += '<div style="margin-top:6px">' + H.tex(DT[f] + '\\left(' + piT(k, 12) + '\\right)=' + it[1]) + ' and ' + H.tex(piT(k, 12)) + ' lies in the branch.</div>' +
        '<div style="margin-top:6px"><b>Principal value: </b>' + H.tex(NT[f] + '\\left(' + it[1] + '\\right)=' + piT(k, 12)) + ' = ' + (k * 15) + '° ≈ ' + H.fx(y, 3) + ' rad</div>';
      H.$('#pv-out').innerHTML = o;
    }
  };
  /* ---- lab 2: the inverse as a reflection in y = x ---- */
  var RD = { sin: [-PI / 2, PI / 2, -PI / 2, PI / 2], cos: [0, PI, 0, PI], tan: [-PI / 2, PI / 2, -1.25, 1.25], cot: [0, PI, PI / 2 - 1.25, PI / 2 + 1.25] };   /* branch ends, then the range the point moves over */
  var RDT = { sin: BR.sin, cos: BR.cos, tan: BR.tan, cot: BR.cot };
  SIM.reflect = {
    html: function () {
      if (!RD[S.rf]) S.rf = 'sin';
      return '<div class="oc-ctl">' + pillsF('rf', ['sin', 'cos', 'tan', 'cot']) + '</div>' + H.slider('rt', 'move the point along the restricted piece', 0, 1, 0.01) +
        '<div style="max-width:560px;margin:0 auto">' + H.canvas('reflect-cv', 380) + '</div><div class="oc-out" id="reflect-out"></div>';
    },
    update: function () {
      var f = RD[S.rf] ? S.rf : 'sin', d = RD[f], C = H.ctx2d('reflect-cv'); if (!C) return;
      var g = C.g, hy = 3.4, hx = Math.max(1.8, hy * (C.w - 46) / (C.h - 34));
      var ax = H.axes(C, { xmin: -hx, xmax: hx, ymin: -hy, ymax: hy, xl: 'x', yl: 'y' });
      var tf = function (t) { return trig(f, t); }, vf = function (t) { return inv(f, t); };
      H.curve(C, ax, tf, '#c9d1e3', 1.6);
      H.curve(C, ax, function (t) { return t; }, '#9aa5bf', 1.2);
      H.curve(C, ax, tf, NAVY, 2.6, d[0] + (f === 'tan' || f === 'cot' ? 0.02 : 0), d[1] - (f === 'tan' || f === 'cot' ? 0.02 : 0));
      if (f === 'sin' || f === 'cos') H.curve(C, ax, vf, OR, 2.6, -1, 1); else H.curve(C, ax, vf, OR, 2.6);
      var t01 = Math.max(0, Math.min(1, +S.rt)), a = d[2] + t01 * (d[3] - d[2]), b = trig(f, a);
      if (isFinite(b) && Math.abs(b) <= hy && Math.abs(b) <= hx) {
        H.line(g, ax.X(a), ax.Y(b), ax.X(b), ax.Y(a), VIO, 1.3, [4, 3]);
        H.dot(g, ax.X(a), ax.Y(b), NAVY, 6); H.dot(g, ax.X(b), ax.Y(a), OR, 6);
        H.labIn(g, 'P', ax.X(a) + 8, ax.Y(b) - 8, NAVY, 'left', 'bold 12px sans-serif', C.w); H.labIn(g, 'P′', ax.X(b) + 8, ax.Y(a) - 8, OR, 'left', 'bold 12px sans-serif', C.w);
      }
      g.fillStyle = 'rgba(255,255,255,.88)'; g.fillRect(ax.r - 132, ax.b - 54, 130, 52);
      H.lab(g, 'y = ' + DU[f] + ' x (restricted)', ax.r - 6, ax.b - 40, NAVY, 'right', 'bold 11px sans-serif');
      H.lab(g, 'y = ' + NU[f] + ' x', ax.r - 6, ax.b - 24, OR, 'right', 'bold 11px sans-serif');
      H.lab(g, 'y = x (mirror line)', ax.r - 6, ax.b - 8, GREY, 'right', 'bold 11px sans-serif');
      var as = tn(a, 3), bs = tn(b, 3);
      H.$('#reflect-out').innerHTML = '<div>Restricted piece: ' + H.tex('y=' + DT[f] + ' x,\\ x\\in' + RDT[f]) + ', which is one-one.</div>' +
        '<div style="margin-top:6px">' + H.tex('P=(a,' + DT[f] + ' a)=(' + as + ',\\ ' + bs + ')') + ' lies on ' + H.tex('y=' + DT[f] + ' x') + '.</div>' +
        '<div style="margin-top:6px">Swap the coordinates: ' + H.tex('P\'=(' + bs + ',\\ ' + as + ')') + ' lies on ' + H.tex('y=' + NT[f] + 'x') + '.</div>' +
        '<div style="margin-top:6px"><b>So </b>' + H.tex(NT[f] + '(' + bs + ')=' + as) + ' rad = ' + deg(a) + '. The domain of the restricted piece has become the range of the inverse.</div>';
    }
  };
  /* ---- lab 3: sin⁻¹(sin x) sawtooth ---- */
  function par(s) { return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  SIM.saw = {
    html: function () {
      if (['sin', 'cos', 'tan'].indexOf(S.sf) < 0) S.sf = 'sin';
      return '<div class="oc-ctl">' + H.pills('sf', ['sin', 'cos', 'tan'].map(function (f) { return [f, '$' + NT[f] + '(' + DT[f] + ' x)$']; })) + '</div>' + H.slider('sx', '$x$ (radians)', -6.3, 6.3, 0.05) +
        H.canvas('saw-cv', 300) + '<div class="oc-out" id="saw-out"></div>';
    },
    update: function () {
      var f = ['sin', 'cos', 'tan'].indexOf(S.sf) < 0 ? 'sin' : S.sf, x = +S.sx, C = H.ctx2d('saw-cv'); if (!C) return;
      var g = C.g, low = f !== 'cos', ax = H.axes(C, { xmin: -2 * PI - 0.25, xmax: 2 * PI + 0.25, ymin: low ? -2.3 : -0.7, ymax: low ? 2.3 : 3.9, xl: 'x', yl: 'y', pi: true }), k, i;
      if (low) { hguide(C, ax, -1); hguide(C, ax, 1); } else { hguide(C, ax, 1); hguide(C, ax, 2); }
      H.curve(C, ax, function (t) { return t; }, '#b9a7e6', 1.4);
      if (f === 'tan') { for (i = -2; i <= 2; i++) H.curve(C, ax, (function (kk) { return function (t) { return t - kk * PI; }; })(i), NAVY, 2.4, i * PI - PI / 2 + 0.01, i * PI + PI / 2 - 0.01); }
      else H.curve(C, ax, function (t) { return inv(f, trig(f, t)); }, NAVY, 2.4);
      H.labIn(g, 'y = x', ax.X(low ? 1.7 : 2.9) + 6, ax.Y(low ? 1.7 : 2.9) + 14, VIO, 'left', 'bold 11px sans-serif', C.w);
      var xs = tn(x, 2), o = '', val, name = NT[f] + '(' + DT[f] + '\\,' + xs + ')', A, inb;
      if (f === 'tan' && Math.abs(Math.cos(x)) < 1e-9) { H.$('#saw-out').innerHTML = '<div>' + H.tex('\\tan x') + ' is not defined at this x, so ' + H.tex('\\tan^{-1}(\\tan x)') + ' is not defined.</div>'; return; }
      if (f === 'cos') { k = Math.round(x / (2 * PI)); var r = x - 2 * k * PI; val = Math.abs(r); inb = x >= 0 && x <= PI; A = piT(2 * k, 1);
        if (!inb) o = '<div>Same cosine, angle in the branch: ' + (r >= 0 ? H.tex('\\cos x=\\cos(x-' + par(A) + ')') : (k === 0 ? H.tex('\\cos x=\\cos(-x)') : H.tex('\\cos x=\\cos(' + A + '-x)'))) + ' and ' + H.tex((r >= 0 ? xs + '-' + par(A) : (k === 0 ? '-' + par(xs) : A + '-' + par(xs))) + '=' + tn(val, 3) + '\\in[0,\\pi]') + '.</div>';
      } else { k = Math.round(x / PI); var odd = Math.abs(k) % 2 === 1; inb = k === 0; A = piT(k, 1);
        if (f === 'sin') { val = odd ? k * PI - x : x - k * PI;
          if (!inb) o = '<div>Same sine, angle in the branch: ' + H.tex(odd ? '\\sin x=\\sin(' + A + '-x)' : '\\sin x=\\sin(x-' + par(A) + ')') + ' and ' + H.tex((odd ? A + '-' + par(xs) : xs + '-' + par(A)) + '=' + tn(val, 3) + '\\in' + BR.sin) + '.</div>';
        } else { val = x - k * PI;
          if (!inb) o = '<div>Same tangent, angle in the branch: ' + H.tex('\\tan x=\\tan(x-' + par(A) + ')') + ' and ' + H.tex(xs + '-' + par(A) + '=' + tn(val, 3) + '\\in' + BR.tan) + '.</div>'; }
      }
      H.line(g, ax.X(x), ax.Y(0), ax.X(x), ax.Y(val), OR, 1.2, [4, 3]); H.dot(g, ax.X(x), ax.Y(val), OR, 6);
      if (!inb && x <= ax.o.ymax && x >= ax.o.ymin) H.dot(g, ax.X(x), ax.Y(x), VIO, 4);
      H.$('#saw-out').innerHTML = '<div>' + H.tex('x=' + xs) + ' rad (' + deg(x) + '). Branch of ' + H.tex(NT[f]) + ': ' + H.tex(BR[f]) + '. ' + (inb ? 'This x lies <b>inside</b> the branch, so the pair cancels directly.' : 'This x lies <b>outside</b> the branch, so the answer is not x.') + '</div>' + o +
        '<div style="margin-top:6px"><b>Result: </b>' + H.tex(name + '=' + tn(val, 3)) + ' rad = ' + deg(val) + (inb ? ', equal to x.' : ', not ' + H.fx(x, 2) + '.') + '</div>';
    }
  };
  /* ---- lab 4: domain and range explorer ---- */
  var DOMT = { sin: '|x|\\le 1', cos: '|x|\\le 1', tan: 'x\\in\\mathbb{R}', cot: 'x\\in\\mathbb{R}', sec: '|x|\\ge 1', csc: '|x|\\ge 1' };
  SIM.dom = {
    html: function () { return H.slider('dx', '$x$', -3, 3, 0.05) + H.canvas('dom-cv', 236) + '<div class="oc-out" id="dom-out"></div>'; },
    update: function () {
      var x = +S.dx, C = H.ctx2d('dom-cv'); if (!C) return;
      var g = C.g, l = 66, r = 16, top = 10, bot = 26, rh = (C.h - top - bot) / 6, X = function (v) { return l + (v + 3) / 6 * (C.w - l - r); }, i, v;
      for (v = -3; v <= 3; v++) { H.line(g, X(v), top, X(v), C.h - bot, v === 0 ? '#c9d1e3' : '#eef1f7', 1); H.lab(g, H.fx(v, 0), X(v), C.h - 8, GREY, 'center', '10px sans-serif'); }
      FN.forEach(function (f, n) {
        var y = top + rh * (n + 0.5), ok = isFinite(inv(f, x)), segs = f === 'sin' || f === 'cos' ? [[-1, 1]] : f === 'tan' || f === 'cot' ? [[-3, 3]] : [[-3, -1], [1, 3]];
        H.lab(g, NU[f], l - 8, y + 4, INK, 'right', 'bold 12px sans-serif');
        H.line(g, X(-3), y, X(3), y, '#e3e7f0', 2);
        segs.forEach(function (s) { H.line(g, X(s[0]), y, X(s[1]), y, NAVY, 6); });
        if (ok) H.dot(g, X(x), y, GREEN, 6);
        else { H.line(g, X(x) - 5, y - 5, X(x) + 5, y + 5, RED, 2.4); H.line(g, X(x) - 5, y + 5, X(x) + 5, y - 5, RED, 2.4); }
      });
      H.line(g, X(x), top, X(x), C.h - bot, OR, 1.2, [4, 3]);
      var xs = tn(x, 2), ax1 = Math.abs(x), rows = FN.map(function (f) {
        var y = inv(f, x), ok = isFinite(y);
        return '<tr><td>' + H.tex(NT[f] + '(' + xs + ')') + '</td><td style="white-space:nowrap">' + H.tex(DOMT[f]) + '</td><td>' + (ok ? H.fx(y, 3) : '<b style="color:' + RED + '">not defined</b>') + '</td><td>' + (ok ? deg(y) : '–') + '</td></tr>';
      }).join('');
      H.$('#dom-out').innerHTML = '<div>' + H.tex('x=' + xs + ',\\quad |x|=' + tn(ax1, 2)) + '. ' +
        (ax1 < 1 ? 'Since ' + H.tex('|x|<1') + ', ' + H.tex('\\sin^{-1}x') + ' and ' + H.tex('\\cos^{-1}x') + ' are defined but ' + H.tex('\\sec^{-1}x') + ' and ' + H.tex('\\text{cosec}^{-1}x') + ' are not.'
          : ax1 > 1 ? 'Since ' + H.tex('|x|>1') + ', ' + H.tex('\\sec^{-1}x') + ' and ' + H.tex('\\text{cosec}^{-1}x') + ' are defined but ' + H.tex('\\sin^{-1}x') + ' and ' + H.tex('\\cos^{-1}x') + ' are not.'
            : 'Since ' + H.tex('|x|=1') + ', all six functions are defined. These are the only two values of x where that happens.') +
        ' ' + H.tex('\\tan^{-1}x') + ' and ' + H.tex('\\cot^{-1}x') + ' are defined for every real x.</div>' +
        '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl"><tr><th>Function</th><th>Needs</th><th>Radians</th><th>Degrees</th></tr>' + rows + '</table></div>' +
        (ax1 <= 1 ? '<div style="margin-top:8px">Check: ' + H.tex('\\sin^{-1}x+\\cos^{-1}x=' + tn(Math.asin(x) + Math.acos(x), 3) + '\\approx\\dfrac{\\pi}{2}') + ' (a JEE property, see topic 7).</div>' : '');
    }
  };
  /* ---- lab 5: substitution simplifier ---- */
  function cl(v) { return Math.max(-1, Math.min(1, v)); }
  var SP = [
    { pill: '\\tan^{-1}\\tfrac{\\sqrt{1+x^2}-1}{x}', t: '\\tan^{-1}\\left(\\dfrac{\\sqrt{1+x^2}-1}{x}\\right)', cond: 'x\\ne 0', key: 'sva', lo: -3, hi: 3, ymin: -1, ymax: 1,
      steps: ['Put $x=\\tan\\theta$ with $\\theta\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$, $\\theta\\ne 0$. Then $\\sqrt{1+x^2}=\\sec\\theta$.', '$\\dfrac{\\sec\\theta-1}{\\tan\\theta}=\\dfrac{1-\\cos\\theta}{\\sin\\theta}$', '$=\\dfrac{2\\sin^2\\frac{\\theta}{2}}{2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}}=\\tan\\dfrac{\\theta}{2}$', '$\\dfrac{\\theta}{2}\\in\\left(-\\dfrac{\\pi}{4},\\dfrac{\\pi}{4}\\right)$, inside the branch, so $\\tan^{-1}\\left(\\tan\\dfrac{\\theta}{2}\\right)=\\dfrac{\\theta}{2}$.'],
      st: '\\dfrac{1}{2}\\tan^{-1}x', L: function (x) { return x === 0 ? NaN : Math.atan((Math.sqrt(1 + x * x) - 1) / x); }, R: function (x) { return Math.atan(x) / 2; }, ok: function (x) { return x !== 0; } },
    { pill: '\\cos^{-1}(2x^2-1)', t: '\\cos^{-1}(2x^2-1)', cond: '0\\le x\\le 1', key: 'svb', lo: -1, hi: 1, ymin: -0.6, ymax: 6.6,
      steps: ['Put $x=\\cos\\theta$ with $\\theta\\in\\left[0,\\dfrac{\\pi}{2}\\right]$, so $\\theta=\\cos^{-1}x$.', '$2x^2-1=2\\cos^2\\theta-1=\\cos 2\\theta$', '$2\\theta\\in[0,\\pi]$, inside the branch, so $\\cos^{-1}(\\cos 2\\theta)=2\\theta$.'],
      st: '2\\cos^{-1}x', L: function (x) { return Math.acos(cl(2 * x * x - 1)); }, R: function (x) { return 2 * Math.acos(x); }, ok: function (x) { return x >= 0; },
      alt: function () { return ['2\\pi-2\\cos^{-1}x', 'Here $x<0$, so $\\theta=\\cos^{-1}x>\\dfrac{\\pi}{2}$ and $2\\theta$ is more than $\\pi$. Use $\\cos 2\\theta=\\cos(2\\pi-2\\theta)$.']; }, A: function (x) { return 2 * PI - 2 * Math.acos(x); } },
    { pill: '\\sin^{-1}(2x\\sqrt{1-x^2})', t: '\\sin^{-1}\\left(2x\\sqrt{1-x^2}\\right)', cond: '-\\dfrac{1}{\\sqrt{2}}\\le x\\le\\dfrac{1}{\\sqrt{2}}', key: 'svb', lo: -1, hi: 1, ymin: -3.4, ymax: 3.4,
      steps: ['Put $x=\\sin\\theta$ with $\\theta\\in\\left[-\\dfrac{\\pi}{4},\\dfrac{\\pi}{4}\\right]$, so $\\sqrt{1-x^2}=\\cos\\theta$.', '$2x\\sqrt{1-x^2}=2\\sin\\theta\\cos\\theta=\\sin 2\\theta$', '$2\\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$, inside the branch, so $\\sin^{-1}(\\sin 2\\theta)=2\\theta$.'],
      st: '2\\sin^{-1}x', L: function (x) { return Math.asin(cl(2 * x * Math.sqrt(Math.max(0, 1 - x * x)))); }, R: function (x) { return 2 * Math.asin(x); }, ok: function (x) { return Math.abs(x) <= 0.7072; },
      alt: function (x) { return x > 0 ? ['\\pi-2\\sin^{-1}x', 'Here $x>\\dfrac{1}{\\sqrt{2}}$, so $2\\theta>\\dfrac{\\pi}{2}$. Use $\\sin 2\\theta=\\sin(\\pi-2\\theta)$.'] : ['-\\pi-2\\sin^{-1}x', 'Here $x<-\\dfrac{1}{\\sqrt{2}}$, so $2\\theta<-\\dfrac{\\pi}{2}$. Use $\\sin 2\\theta=\\sin(-\\pi-2\\theta)$.']; }, A: function (x) { return (x > 0 ? PI : -PI) - 2 * Math.asin(x); } },
    { pill: '\\tan^{-1}\\tfrac{x}{\\sqrt{1-x^2}}', t: '\\tan^{-1}\\left(\\dfrac{x}{\\sqrt{1-x^2}}\\right)', cond: '|x|<1', key: 'svb', lo: -1, hi: 1, ymin: -1.8, ymax: 1.8,
      steps: ['Put $x=\\sin\\theta$ with $\\theta\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$, so $\\sqrt{1-x^2}=\\cos\\theta>0$.', '$\\dfrac{x}{\\sqrt{1-x^2}}=\\dfrac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$', '$\\theta$ is inside the branch of $\\tan^{-1}$, so $\\tan^{-1}(\\tan\\theta)=\\theta$.'],
      st: '\\sin^{-1}x', L: function (x) { return Math.abs(x) >= 1 ? NaN : Math.atan(x / Math.sqrt(1 - x * x)); }, R: function (x) { return Math.asin(cl(x)); }, ok: function (x) { return Math.abs(x) < 1; } },
    { pill: '\\cot^{-1}\\tfrac{1}{\\sqrt{x^2-1}}', t: '\\cot^{-1}\\left(\\dfrac{1}{\\sqrt{x^2-1}}\\right)', cond: 'x>1', key: 'svc', lo: 1, hi: 4, ymin: -0.2, ymax: 1.7,
      steps: ['Put $x=\\sec\\theta$ with $\\theta\\in\\left(0,\\dfrac{\\pi}{2}\\right)$, so $\\sqrt{x^2-1}=\\tan\\theta>0$.', '$\\dfrac{1}{\\sqrt{x^2-1}}=\\dfrac{1}{\\tan\\theta}=\\cot\\theta$', '$\\theta\\in(0,\\pi)$, inside the branch of $\\cot^{-1}$, so $\\cot^{-1}(\\cot\\theta)=\\theta$.'],
      st: '\\sec^{-1}x', L: function (x) { return x <= 1 ? NaN : inv('cot', 1 / Math.sqrt(x * x - 1)); }, R: function (x) { return x < 1 ? NaN : Math.acos(1 / x); }, ok: function (x) { return x > 1; } }
  ];
  function spCur() { var i = Math.round(+S.sp) || 0; return SP[Math.max(0, Math.min(SP.length - 1, i))]; }
  SIM.subs = {
    html: function () {
      var p = spCur();
      return '<div class="oc-ctl">' + H.pills('sp', SP.map(function (q, i) { return [i, '$' + q.pill + '$']; }), SP.indexOf(p)) + '</div>' + H.slider(p.key, '$x$', p.lo, p.hi, 0.05) +
        H.canvas('subs-cv', 280) + '<div class="oc-out" id="subs-out"></div>';
    },
    update: function () {
      var p = spCur(), x = Math.max(p.lo, Math.min(p.hi, +S[p.key])), C = H.ctx2d('subs-cv'); if (!C) return;
      var g = C.g, pad = (p.hi - p.lo) * 0.04, ax = H.axes(C, { xmin: p.lo - pad, xmax: p.hi + pad, ymin: p.ymin, ymax: p.ymax, xl: 'x', yl: 'y' });
      H.curve(C, ax, p.R, 'rgba(255,107,10,.55)', 6, p.lo, p.hi); H.curve(C, ax, p.L, NAVY, 2.2, p.lo, p.hi);
      H.labIn(g, 'navy: the given expression', ax.l + 8, ax.t + 12, NAVY, 'left', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'orange band: the simple form', ax.l + 8, ax.t + 27, OR, 'left', 'bold 11px sans-serif', C.w);
      var Lv = p.L(x), Rv = p.R(x), def = isFinite(Lv), ok = p.ok(x), xs = tn(x, 2);
      if (def) { H.line(g, ax.X(x), ax.Y(0), ax.X(x), ax.Y(Lv), OR, 1.2, [4, 3]); H.dot(g, ax.X(x), ax.Y(Lv), NAVY, 6); }
      var o = '<div><b>Simplify </b>' + H.tex(p.t + ',\\quad ' + p.cond) + '</div><ol style="margin:8px 0 8px 20px;padding:0">' + p.steps.map(function (s) { return '<li style="margin:5px 0">' + H.rich(s) + '</li>'; }).join('') + '</ol>' +
        '<div><b>Simplest form: </b>' + H.tex(p.t + '=' + p.st) + ' for ' + H.tex(p.cond) + '.</div><div style="margin-top:8px"><b>Check at </b>' + H.tex('x=' + xs) + ': ';
      if (!def) o += 'the given expression is not defined here, because the condition ' + H.tex(p.cond) + ' fails.</div>';
      else if (ok) o += 'given expression ' + H.tex('=' + tn(Lv, 4)) + ', simple form ' + H.tex(p.st + '=' + tn(Rv, 4)) + '. <b style="color:' + GREEN + '">They agree.</b></div>';
      else { var a = p.alt(x), Av = p.A(x);
        o += 'given expression ' + H.tex('=' + tn(Lv, 4)) + ' but ' + H.tex(p.st + '=' + tn(Rv, 4)) + '. <b style="color:' + RED + '">They differ, because x is outside the condition.</b></div>' +
          '<div style="margin-top:6px">' + H.rich(a[1]) + ' The correct form here is ' + H.tex(a[0] + '=' + tn(Av, 4)) + '.</div>'; }
      H.$('#subs-out').innerHTML = o;
    }
  };
  var T = [];
  T.push({
    id: 'inv', icon: '🔁', name: 'Why the domain is restricted',
    idea: 'A function has an inverse only when it is one-one and onto. $\\sin x$ repeats its values, so on $\\mathbb{R}$ it is not one-one and has no inverse. Cut the domain down to a piece where it takes every value from $-1$ to $1$ exactly once, and the inverse exists. Each such piece gives a branch of the inverse. The branch fixed by convention is the principal value branch.',
    f: [
      ['f^{-1}\\text{ exists}\\iff f\\text{ is one-one and onto}', 'The test from Chapter 1. Every inverse trigonometric function comes from it.'],
      ['\\sin:\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]\\to[-1,1]', 'One-one and onto on this piece, so $\\sin^{-1}$ exists.'],
      ['y=\\sin^{-1}x \\iff \\sin y = x,\\ y\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]', 'The definition. Both parts are needed: the equation and the interval.'],
      ['\\sin^{-1}x \\ne (\\sin x)^{-1} = \\dfrac{1}{\\sin x}', 'The $-1$ means inverse function, not reciprocal.'],
      ['\\left[-\\dfrac{3\\pi}{2},-\\dfrac{\\pi}{2}\\right],\\ \\left[\\dfrac{\\pi}{2},\\dfrac{3\\pi}{2}\\right],\\dots', 'Other intervals on which $\\sin$ is one-one. Each gives another branch of $\\sin^{-1}$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Show that $\\sin:\\mathbb{R}\\to[-1,1]$ has no inverse, and name a restriction of the domain for which the inverse exists.',
        steps: ['$\\sin 0 = 0$ and $\\sin\\pi = 0$, but $0 \\ne \\pi$.', 'Two different inputs give the same output, so $\\sin$ is not one-one on $\\mathbb{R}$. It has no inverse there.', 'On $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$, $\\sin x$ is strictly increasing, so it is one-one.', 'It rises from $\\sin\\left(-\\dfrac{\\pi}{2}\\right)=-1$ to $\\sin\\dfrac{\\pi}{2}=1$ and takes every value between, so it is onto $[-1,1]$.'],
        ans: 'Restricted to $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$, $\\sin$ is one-one and onto $[-1,1]$, so $\\sin^{-1}:[-1,1]\\to\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$ exists.' },
      { tag: 'Board 2 marks', q: 'Find the value of $\\sin^{-1}\\dfrac{1}{2}$ in the branch $\\left[\\dfrac{\\pi}{2},\\dfrac{3\\pi}{2}\\right]$, and compare it with the principal value.',
        steps: ['We need $y$ with $\\sin y = \\dfrac{1}{2}$ and $\\dfrac{\\pi}{2}\\le y\\le\\dfrac{3\\pi}{2}$.', '$\\sin\\dfrac{\\pi}{6}=\\dfrac{1}{2}$ and $\\sin(\\pi-\\theta)=\\sin\\theta$, so $\\sin\\dfrac{5\\pi}{6}=\\dfrac{1}{2}$.', '$\\dfrac{5\\pi}{6}$ lies in $\\left[\\dfrac{\\pi}{2},\\dfrac{3\\pi}{2}\\right]$, so it is the value in this branch.', 'In the principal branch $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$ the value is $\\dfrac{\\pi}{6}$.'],
        ans: '$\\dfrac{5\\pi}{6}$ in the given branch. The principal value is $\\dfrac{\\pi}{6}$.' },
      { q: 'A student writes $\\sin^{-1}\\dfrac{1}{2} = \\dfrac{1}{\\sin\\frac{1}{2}}$. Find both sides and say what went wrong.',
        steps: ['$\\sin^{-1}\\dfrac{1}{2}$ is the angle in $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$ whose sine is $\\dfrac{1}{2}$, that is $\\dfrac{\\pi}{6}\\approx 0.524$.', '$\\dfrac{1}{\\sin\\frac{1}{2}}$ is the reciprocal of the sine of $0.5$ radian: $\\dfrac{1}{0.4794}\\approx 2.086$.', 'The two numbers are different. The index $-1$ on a function name means the inverse function.'],
        ans: '$\\sin^{-1}\\dfrac{1}{2}=\\dfrac{\\pi}{6}\\approx 0.524$, while $(\\sin\\tfrac{1}{2})^{-1}\\approx 2.086$. The student read the inverse as a reciprocal.' }
    ],
    rules: [['No inverse without one-one and onto.', 'The codomain matters as well. $\\sin$ on the restricted domain is onto $[-1,1]$, not onto $\\mathbb{R}$.'], ['Unless a branch is named, use the principal branch.', 'If the question names another branch, the answer must lie in that branch.']],
    hooks: [['Cut, then flip.', 'Cut the trigonometric graph down to one piece that passes the horizontal line test, then swap $x$ and $y$.'], ['Inverse asks a question.', '$\\sin^{-1}x$ asks: which angle in the branch has sine $x$?']],
    mist: ['Reading $\\sin^{-1}x$ as $\\dfrac{1}{\\sin x}$.', 'Saying $\\sin$ has an inverse on $\\mathbb{R}$ without restricting the domain.', 'Giving an angle whose sine is correct but which lies outside the branch.'],
    board: 'A 1-mark MCQ on the principal value branch, or a 2-mark question that asks for a value in a named branch.',
    jee: 'Not asked directly, but every JEE question on this chapter depends on keeping the angle inside the correct branch.',
    sim: 'reflect'
  });
  T.push({
    id: 'six', icon: '📋', name: 'The six functions: domain and range',
    idea: 'Each inverse trigonometric function has a domain (the values the trigonometric function can take) and a range (its principal value branch). $\\sin^{-1}$ and $\\cos^{-1}$ accept only $|x|\\le 1$. $\\tan^{-1}$ and $\\cot^{-1}$ accept every real number. $\\sec^{-1}$ and $\\text{cosec}^{-1}$ accept only $|x|\\ge 1$. To find the domain of a composite such as $\\sin^{-1}(2x-3)$, make the inside satisfy the domain condition.',
    f: [
      ['\\sin^{-1}:[-1,1]\\to\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]', 'Closed interval, symmetric about $0$. Negative input gives a negative angle.'],
      ['\\cos^{-1}:[-1,1]\\to[0,\\pi]', 'Never negative. Negative input gives an obtuse angle.'],
      ['\\tan^{-1}:\\mathbb{R}\\to\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)', 'Open interval: $\\pm\\dfrac{\\pi}{2}$ are never reached.'],
      ['\\cot^{-1}:\\mathbb{R}\\to(0,\\pi)', 'Open interval: $0$ and $\\pi$ are never reached.'],
      ['\\sec^{-1}:\\mathbb{R}-(-1,1)\\to[0,\\pi]-\\left\\{\\dfrac{\\pi}{2}\\right\\}', 'Same branch as $\\cos^{-1}$ with $\\dfrac{\\pi}{2}$ removed, because $\\sec\\dfrac{\\pi}{2}$ is not defined.'],
      ['\\text{cosec}^{-1}:\\mathbb{R}-(-1,1)\\to\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]-\\{0\\}', 'Same branch as $\\sin^{-1}$ with $0$ removed, because $\\text{cosec}\\,0$ is not defined.']
    ],
    ex: [
      { tag: 'Board 1 mark', q: 'Find the domain of $f(x)=\\sin^{-1}(2x-3)$.',
        steps: ['$\\sin^{-1}$ is defined only when its input lies in $[-1,1]$.', '$-1\\le 2x-3\\le 1$', 'Add $3$: $2\\le 2x\\le 4$', 'Divide by $2$: $1\\le x\\le 2$'],
        ans: 'Domain $=[1,2]$.' },
      { tag: 'Board 2 marks', q: 'Find the domain of $f(x)=\\cos^{-1}(x^2-4)$.',
        steps: ['Need $-1\\le x^2-4\\le 1$.', 'Add $4$: $3\\le x^2\\le 5$', '$x^2\\ge 3$ gives $|x|\\ge\\sqrt{3}$, and $x^2\\le 5$ gives $|x|\\le\\sqrt{5}$.', 'So $\\sqrt{3}\\le |x|\\le\\sqrt{5}$.'],
        ans: 'Domain $=[-\\sqrt{5},-\\sqrt{3}]\\cup[\\sqrt{3},\\sqrt{5}]$.' },
      { tag: 'JEE', q: 'Find the domain of $f(x)=\\sec^{-1}(2x+1)$ and the range of $g(x)=2\\sin^{-1}x+\\dfrac{\\pi}{3}$.',
        steps: ['$\\sec^{-1}$ needs $|2x+1|\\ge 1$.', '$2x+1\\ge 1$ gives $x\\ge 0$. $2x+1\\le -1$ gives $x\\le -1$.', 'For $g$: $-\\dfrac{\\pi}{2}\\le\\sin^{-1}x\\le\\dfrac{\\pi}{2}$, so $-\\pi\\le 2\\sin^{-1}x\\le\\pi$.', 'Add $\\dfrac{\\pi}{3}$: $-\\dfrac{2\\pi}{3}\\le g(x)\\le\\dfrac{4\\pi}{3}$.'],
        ans: 'Domain of $f$ is $(-\\infty,-1]\\cup[0,\\infty)$. Range of $g$ is $\\left[-\\dfrac{2\\pi}{3},\\dfrac{4\\pi}{3}\\right]$.' }
    ],
    rules: [['$\\sin^{-1}$, $\\text{cosec}^{-1}$, $\\tan^{-1}$ share the branch from $-\\dfrac{\\pi}{2}$ to $\\dfrac{\\pi}{2}$.', 'The end points differ: closed for $\\sin^{-1}$, open for $\\tan^{-1}$, and $0$ is removed for $\\text{cosec}^{-1}$.'], ['$\\cos^{-1}$, $\\sec^{-1}$, $\\cot^{-1}$ share the branch from $0$ to $\\pi$.', 'Closed for $\\cos^{-1}$, open for $\\cot^{-1}$, and $\\dfrac{\\pi}{2}$ is removed for $\\sec^{-1}$.'], ['The domain of the inverse is the range of the trigonometric function.', 'So $\\sin^{-1}2$ and $\\sec^{-1}\\dfrac{1}{2}$ do not exist.']],
    hooks: [['Co-functions start at zero.', '$\\cos^{-1}$, $\\cot^{-1}$, $\\sec^{-1}$ have range from $0$ to $\\pi$. The other three are centred on $0$.'], ['Open where the graph has an asymptote.', '$\\tan^{-1}$ and $\\cot^{-1}$ never reach the ends of their branch, so the brackets are round.']],
    mist: ['Writing the range of $\\cos^{-1}$ as $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.', 'Using square brackets for the range of $\\tan^{-1}$ or $\\cot^{-1}$.', 'Solving only $2x-3\\le 1$ and forgetting $2x-3\\ge -1$.', 'Forgetting that $\\sec^{-1}x$ and $\\text{cosec}^{-1}x$ are not defined for $-1<x<1$.'],
    board: 'MCQs: the principal value branch of $\\sec^{-1}$ or $\\cot^{-1}$, or the domain of $\\sin^{-1}(ax+b)$.',
    jee: 'Domain and range of composite functions, often mixed with square roots or logarithms.',
    sim: 'dom'
  });
  T.push({
    id: 'pv', icon: '🎯', name: 'Finding principal values',
    idea: 'The principal value is the one angle in the principal branch that gives the stated ratio. Write the unknown as $y$, turn the inverse statement into a trigonometric equation, and pick the solution that lies in the branch. For a negative input, $\\sin^{-1}$, $\\tan^{-1}$ and $\\text{cosec}^{-1}$ give a negative angle, while $\\cos^{-1}$, $\\cot^{-1}$ and $\\sec^{-1}$ give an angle between $\\dfrac{\\pi}{2}$ and $\\pi$.',
    f: [
      ['\\sin^{-1}x=y \\Rightarrow \\sin y=x,\\ y\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]', 'The first line of every principal value answer.'],
      ['\\sin\\left(-\\dfrac{\\pi}{6}\\right)=-\\dfrac{1}{2}\\Rightarrow\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{\\pi}{6}', 'Negative input in $\\sin^{-1}$, $\\tan^{-1}$, $\\text{cosec}^{-1}$: use $\\sin(-\\theta)=-\\sin\\theta$.'],
      ['\\cos\\left(\\pi-\\dfrac{\\pi}{3}\\right)=-\\dfrac{1}{2}\\Rightarrow\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)=\\dfrac{2\\pi}{3}', 'Negative input in $\\cos^{-1}$, $\\cot^{-1}$, $\\sec^{-1}$: use $\\cos(\\pi-\\theta)=-\\cos\\theta$.'],
      ['\\tan^{-1}1=\\dfrac{\\pi}{4},\\quad\\tan^{-1}\\sqrt{3}=\\dfrac{\\pi}{3}', 'Standard values, read from the trigonometric table backwards.'],
      ['\\sec^{-1}2=\\cos^{-1}\\dfrac{1}{2}=\\dfrac{\\pi}{3}', 'For $\\sec^{-1}$ and $\\text{cosec}^{-1}$, think of the reciprocal ratio.']
    ],
    ex: [
      { tag: 'Board 1 mark', q: 'Find the principal value of $\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)$.',
        steps: ['Let $\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)=y$. Then $\\sin y=-\\dfrac{\\sqrt{3}}{2}$ with $y\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.', '$\\sin\\dfrac{\\pi}{3}=\\dfrac{\\sqrt{3}}{2}$, so $\\sin\\left(-\\dfrac{\\pi}{3}\\right)=-\\dfrac{\\sqrt{3}}{2}$.', '$-\\dfrac{\\pi}{3}$ lies in $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.'],
        ans: '$-\\dfrac{\\pi}{3}$' },
      { tag: 'Board 2 marks', q: 'Find the principal values of $\\cos^{-1}\\left(-\\dfrac{1}{\\sqrt{2}}\\right)$ and $\\cot^{-1}(-\\sqrt{3})$.',
        steps: ['Let $\\cos y=-\\dfrac{1}{\\sqrt{2}}$ with $y\\in[0,\\pi]$.', '$\\cos\\dfrac{\\pi}{4}=\\dfrac{1}{\\sqrt{2}}$, so $\\cos\\left(\\pi-\\dfrac{\\pi}{4}\\right)=-\\dfrac{1}{\\sqrt{2}}$. Hence $y=\\dfrac{3\\pi}{4}$, which lies in $[0,\\pi]$.', 'Let $\\cot z=-\\sqrt{3}$ with $z\\in(0,\\pi)$.', '$\\cot\\dfrac{\\pi}{6}=\\sqrt{3}$, so $\\cot\\left(\\pi-\\dfrac{\\pi}{6}\\right)=-\\sqrt{3}$. Hence $z=\\dfrac{5\\pi}{6}$, which lies in $(0,\\pi)$.'],
        ans: '$\\cos^{-1}\\left(-\\dfrac{1}{\\sqrt{2}}\\right)=\\dfrac{3\\pi}{4}$ and $\\cot^{-1}(-\\sqrt{3})=\\dfrac{5\\pi}{6}$.' },
      { tag: 'Board 2 marks', q: 'Evaluate $\\tan^{-1}(-1)+\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)+\\sin^{-1}\\dfrac{1}{2}$.',
        steps: ['$\\tan^{-1}(-1)=-\\dfrac{\\pi}{4}$, since $\\tan\\left(-\\dfrac{\\pi}{4}\\right)=-1$ and $-\\dfrac{\\pi}{4}\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$.', '$\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)=\\pi-\\dfrac{\\pi}{6}=\\dfrac{5\\pi}{6}$, which lies in $[0,\\pi]$.', '$\\sin^{-1}\\dfrac{1}{2}=\\dfrac{\\pi}{6}$.', 'Sum $=-\\dfrac{\\pi}{4}+\\dfrac{5\\pi}{6}+\\dfrac{\\pi}{6}=-\\dfrac{\\pi}{4}+\\pi$'],
        ans: '$\\dfrac{3\\pi}{4}$' }
    ],
    rules: [['Negative input, odd trio: put a minus sign on the angle.', 'Works for $\\sin^{-1}$, $\\tan^{-1}$, $\\text{cosec}^{-1}$ only.'], ['Negative input, co trio: subtract the acute angle from $\\pi$.', 'For $\\cos^{-1}$, $\\cot^{-1}$, $\\sec^{-1}$ the answer is never negative.'], ['Give the answer in radians.', 'Degrees are acceptable only if the question uses them. The branch is always stated in radians.']],
    hooks: [['Table backwards.', 'Read the $0, \\dfrac{\\pi}{6}, \\dfrac{\\pi}{4}, \\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}$ table from the value to the angle.'], ['Check the address.', 'After finding an angle, check that it lives in the branch before writing it as the answer.']],
    mist: ['Writing $\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{\\pi}{3}$. The correct value is $\\dfrac{2\\pi}{3}$.', 'Writing $\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)=\\dfrac{7\\pi}{6}$ or $\\dfrac{11\\pi}{6}$. Both lie outside the branch.', 'Writing $\\cot^{-1}(-1)=-\\dfrac{\\pi}{4}$. The range of $\\cot^{-1}$ is $(0,\\pi)$, so the value is $\\dfrac{3\\pi}{4}$.', 'Leaving out the line that states the branch.'],
    board: 'The most common question from this chapter: a single principal value, or a sum of two or three of them.',
    jee: 'Principal values appear as the last step of longer questions. One wrong branch loses the whole question.',
    sim: 'pv'
  });
  T.push({
    id: 'graph', icon: '📈', name: 'Graphs of the inverse functions',
    idea: 'If $(a,b)$ lies on $y=\\sin x$, then $(b,a)$ lies on $y=\\sin^{-1}x$. So the graph of an inverse function is the graph of the restricted trigonometric function reflected in the line $y=x$. The graph shows the domain along the $x$-axis and the branch along the $y$-axis. It also shows that $\\sin^{-1}$ and $\\tan^{-1}$ are increasing, while $\\cos^{-1}$ and $\\cot^{-1}$ are decreasing.',
    f: [
      ['(a,b)\\in\\text{graph of } f \\iff (b,a)\\in\\text{graph of } f^{-1}', 'Swapping the coordinates is a reflection in $y=x$.'],
      ['y=\\sin^{-1}x:\\ (-1,-\\tfrac{\\pi}{2}),\\ (0,0),\\ (1,\\tfrac{\\pi}{2})', 'Increasing. Starts and ends with a vertical tangent.'],
      ['y=\\cos^{-1}x:\\ (-1,\\pi),\\ (0,\\tfrac{\\pi}{2}),\\ (1,0)', 'Decreasing. Crosses the $y$-axis at $\\dfrac{\\pi}{2}$, not at $0$.'],
      ['y=\\tan^{-1}x:\\ y\\to\\pm\\dfrac{\\pi}{2}\\text{ as }x\\to\\pm\\infty', 'Increasing, through the origin, with horizontal asymptotes $y=\\pm\\dfrac{\\pi}{2}$.'],
      ['y=\\cot^{-1}x:\\ 0<y<\\pi', 'Decreasing, through $\\left(0,\\dfrac{\\pi}{2}\\right)$, with asymptotes $y=0$ and $y=\\pi$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Write three points on the graph of $y=\\cos^{-1}x$ and state whether the function is increasing or decreasing.',
        steps: ['On $y=\\cos x$, $0\\le x\\le\\pi$, three points are $(0,1)$, $\\left(\\dfrac{\\pi}{2},0\\right)$ and $(\\pi,-1)$.', 'Swap the coordinates: $(1,0)$, $\\left(0,\\dfrac{\\pi}{2}\\right)$ and $(-1,\\pi)$ lie on $y=\\cos^{-1}x$.', 'As $x$ goes from $-1$ to $1$, $y$ falls from $\\pi$ to $0$.'],
        ans: '$(-1,\\pi)$, $\\left(0,\\dfrac{\\pi}{2}\\right)$, $(1,0)$. The function is decreasing on $[-1,1]$.' },
      { tag: 'Board 2 marks', q: 'Without finding the values, decide which is larger: (i) $\\sin^{-1}0.3$ or $\\sin^{-1}0.6$ (ii) $\\cos^{-1}0.3$ or $\\cos^{-1}0.6$.',
        steps: ['$\\sin^{-1}$ is increasing on $[-1,1]$, so a larger input gives a larger angle.', '$0.3<0.6\\Rightarrow\\sin^{-1}0.3<\\sin^{-1}0.6$', '$\\cos^{-1}$ is decreasing on $[-1,1]$, so a larger input gives a smaller angle.', '$0.3<0.6\\Rightarrow\\cos^{-1}0.3>\\cos^{-1}0.6$'],
        ans: '(i) $\\sin^{-1}0.6$ is larger. (ii) $\\cos^{-1}0.3$ is larger.' },
      { tag: 'JEE', q: 'Find the number of solutions of $\\sin^{-1}x=\\cos^{-1}x$ and the solution.',
        steps: ['Both sides are defined for $x\\in[-1,1]$.', 'At $x=\\dfrac{1}{\\sqrt{2}}$: $\\sin^{-1}\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\pi}{4}$ and $\\cos^{-1}\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\pi}{4}$. So it is a solution.', '$\\sin^{-1}x$ is increasing and $\\cos^{-1}x$ is decreasing, so their graphs can cross only once.'],
        ans: 'Exactly one solution, $x=\\dfrac{1}{\\sqrt{2}}$.' }
    ],
    rules: [['Reflect in $y=x$.', 'Reflect only the restricted piece of the trigonometric graph, not the whole wave.'], ['Domain on the $x$-axis, branch on the $y$-axis.', 'The roles are swapped compared with the trigonometric graph.'], ['$\\sin^{-1}$, $\\tan^{-1}$ increase. $\\cos^{-1}$, $\\cot^{-1}$ decrease.', '$\\sec^{-1}$ and $\\text{cosec}^{-1}$ have two separate pieces, so talk about each piece separately.']],
    hooks: [['S-curve and its mirror.', '$\\sin^{-1}x$ is an S standing upright between $x=-1$ and $x=1$. $\\cos^{-1}x$ is the same S flipped, sliding down from $\\pi$ to $0$.'], ['$\\tan^{-1}$ is trapped.', 'It lives between the lines $y=-\\dfrac{\\pi}{2}$ and $y=\\dfrac{\\pi}{2}$ and never touches them.']],
    mist: ['Drawing $y=\\sin^{-1}x$ beyond $x=\\pm 1$.', 'Drawing $y=\\cos^{-1}x$ through the origin.', 'Letting the graph of $\\tan^{-1}x$ touch or cross $y=\\dfrac{\\pi}{2}$.'],
    board: 'Graph-based MCQs and assertion-reason items: the range read from a graph, or whether a function is increasing.',
    jee: 'Number of solutions of equations such as $\\sin^{-1}x=\\cos^{-1}x$ or $\\tan^{-1}x=kx$, settled by sketching both graphs.',
    sim: 'reflect', sim2: 'pv'
  });
  T.push({
    id: 'comp', icon: '🔗', name: 'Results of the type sin⁻¹(sin x) = x',
    idea: 'A function and its inverse undo each other, but only on the right sets. $\\sin(\\sin^{-1}x)=x$ holds for every $x$ in $[-1,1]$. $\\sin^{-1}(\\sin\\theta)=\\theta$ holds only when $\\theta$ already lies in the principal branch. When $\\theta$ is outside the branch, first replace it by an angle inside the branch that has the same sine, then cancel.',
    f: [
      ['\\sin(\\sin^{-1}x)=x,\\quad x\\in[-1,1]', 'Trig of inverse: true on the whole domain. Same for $\\cos(\\cos^{-1}x)$.'],
      ['\\tan(\\tan^{-1}x)=x,\\quad x\\in\\mathbb{R}', 'True for every real $x$.'],
      ['\\sin^{-1}(\\sin\\theta)=\\theta,\\quad \\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]', 'Inverse of trig: true only inside the branch.'],
      ['\\cos^{-1}(\\cos\\theta)=\\theta,\\quad \\theta\\in[0,\\pi]', 'Outside $[0,\\pi]$ use $\\cos(2\\pi-\\theta)=\\cos\\theta$ or $\\cos(-\\theta)=\\cos\\theta$.'],
      ['\\tan^{-1}(\\tan\\theta)=\\theta,\\quad \\theta\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)', 'Outside the branch use $\\tan(\\theta-\\pi)=\\tan\\theta$.'],
      ['\\sin^{-1}(\\sin\\theta)=\\pi-\\theta,\\quad \\theta\\in\\left[\\dfrac{\\pi}{2},\\dfrac{3\\pi}{2}\\right]', 'The next piece of the sawtooth, from $\\sin(\\pi-\\theta)=\\sin\\theta$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Find the value of $\\sin^{-1}\\left(\\sin\\dfrac{5\\pi}{7}\\right)$.',
        steps: ['$\\dfrac{5\\pi}{7}$ does not lie in $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$, so the answer is not $\\dfrac{5\\pi}{7}$.', '$\\sin\\dfrac{5\\pi}{7}=\\sin\\left(\\pi-\\dfrac{5\\pi}{7}\\right)=\\sin\\dfrac{2\\pi}{7}$', '$\\dfrac{2\\pi}{7}$ lies in $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.', '$\\sin^{-1}\\left(\\sin\\dfrac{2\\pi}{7}\\right)=\\dfrac{2\\pi}{7}$'],
        ans: '$\\dfrac{2\\pi}{7}$' },
      { tag: 'Board 2 marks', q: 'Evaluate $\\cos^{-1}\\left(\\cos\\dfrac{5\\pi}{4}\\right)+\\tan^{-1}\\left(\\tan\\dfrac{5\\pi}{6}\\right)$.',
        steps: ['$\\dfrac{5\\pi}{4}\\notin[0,\\pi]$. Use $\\cos\\dfrac{5\\pi}{4}=\\cos\\left(2\\pi-\\dfrac{5\\pi}{4}\\right)=\\cos\\dfrac{3\\pi}{4}$.', '$\\dfrac{3\\pi}{4}\\in[0,\\pi]$, so $\\cos^{-1}\\left(\\cos\\dfrac{5\\pi}{4}\\right)=\\dfrac{3\\pi}{4}$.', '$\\dfrac{5\\pi}{6}\\notin\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$. Use $\\tan\\dfrac{5\\pi}{6}=\\tan\\left(\\dfrac{5\\pi}{6}-\\pi\\right)=\\tan\\left(-\\dfrac{\\pi}{6}\\right)$.', '$-\\dfrac{\\pi}{6}$ lies in the branch, so $\\tan^{-1}\\left(\\tan\\dfrac{5\\pi}{6}\\right)=-\\dfrac{\\pi}{6}$.', 'Sum $=\\dfrac{3\\pi}{4}-\\dfrac{\\pi}{6}=\\dfrac{9\\pi-2\\pi}{12}$'],
        ans: '$\\dfrac{7\\pi}{12}$' },
      { tag: 'JEE', q: 'Find the value of $\\sin^{-1}(\\sin 10)$, where $10$ is in radians.',
        steps: ['$3\\pi\\approx 9.42$ and $\\dfrac{7\\pi}{2}\\approx 11.0$, so $10$ lies between $3\\pi$ and $\\dfrac{7\\pi}{2}$.', '$\\sin(3\\pi-\\theta)=\\sin\\theta$, so $\\sin 10=\\sin(3\\pi-10)$.', '$3\\pi-10\\approx -0.575$, which lies in $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.', '$\\sin^{-1}(\\sin 10)=\\sin^{-1}(\\sin(3\\pi-10))=3\\pi-10$'],
        ans: '$3\\pi-10\\approx -0.575$' }
    ],
    rules: [['Trig outside, inverse inside: cancel freely.', 'Only if $x$ is in the domain of the inverse. $\\sin(\\sin^{-1}2)$ has no meaning.'], ['Inverse outside, trig inside: check the branch first.', 'If the angle is outside the branch, the answer is a different angle with the same ratio.'], ['The answer always lies in the branch.', 'Use this as the final check: $\\cos^{-1}(\\ldots)$ can never be negative or more than $\\pi$.']],
    hooks: [['Bring it home, then cancel.', 'Move the angle into the branch using $\\pi-\\theta$, $2\\pi-\\theta$ or $\\theta-\\pi$, then cancel the pair.'], ['Sawtooth, not a straight line.', 'The graph of $\\sin^{-1}(\\sin x)$ zigzags between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$. It equals $x$ only on the middle piece.']],
    mist: ['Writing $\\sin^{-1}\\left(\\sin\\dfrac{2\\pi}{3}\\right)=\\dfrac{2\\pi}{3}$. The correct value is $\\dfrac{\\pi}{3}$.', 'Writing $\\cos^{-1}\\left(\\cos\\dfrac{7\\pi}{6}\\right)=\\dfrac{7\\pi}{6}$. The correct value is $\\dfrac{5\\pi}{6}$.', 'Using $\\pi-\\theta$ for $\\cos$ or $\\tan$. That identity keeps the value only for $\\sin$.', 'Treating $10$ in $\\sin 10$ as degrees.'],
    board: 'A 1 or 2-mark question of the type $\\sin^{-1}\\left(\\sin\\dfrac{3\\pi}{5}\\right)$ or $\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{4}\\right)$. The mark is for showing the angle brought into the branch.',
    jee: 'Arguments in plain radians such as $\\sin^{-1}(\\sin 10)$ or $\\cos^{-1}(\\cos 12)$, and sums of several such terms.',
    sim: 'saw'
  });
  T.push({
    id: 'sub', icon: '🧮', name: 'Simplifying by substitution',
    idea: 'Many expressions inside an inverse function become a single trigonometric ratio after a substitution. The shape of the expression tells you which one: $1+x^2$ suggests $x=\\tan\\theta$, $1-x^2$ suggests $x=\\sin\\theta$ or $x=\\cos\\theta$, and $x^2-1$ suggests $x=\\sec\\theta$. After the expression collapses to something like $\\tan^{-1}(\\tan\\alpha)$, check that $\\alpha$ lies in the branch, cancel, and write $\\theta$ back in terms of $x$.',
    f: [
      ['\\sqrt{1+x^2}:\\ x=\\tan\\theta,\\ \\sqrt{1+x^2}=\\sec\\theta', 'With $\\theta\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$, so $\\sec\\theta>0$ and $\\theta=\\tan^{-1}x$.'],
      ['\\sqrt{1-x^2}:\\ x=\\sin\\theta,\\ \\sqrt{1-x^2}=\\cos\\theta', 'With $\\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$, so $\\cos\\theta\\ge 0$ and $\\theta=\\sin^{-1}x$.'],
      ['\\sqrt{x^2-1}:\\ x=\\sec\\theta,\\ \\sqrt{x^2-1}=\\tan\\theta', 'For $x>1$ take $\\theta\\in\\left(0,\\dfrac{\\pi}{2}\\right)$, so $\\tan\\theta>0$.'],
      ['1-\\cos\\theta=2\\sin^2\\dfrac{\\theta}{2},\\quad 1+\\cos\\theta=2\\cos^2\\dfrac{\\theta}{2}', 'Half-angle forms that remove the $1$.'],
      ['\\sin\\theta=2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}', 'Pairs with the half-angle forms to give $\\tan\\dfrac{\\theta}{2}$ or $\\cot\\dfrac{\\theta}{2}$.'],
      ['2x^2-1:\\ x=\\cos\\theta,\\quad 2\\cos^2\\theta-1=\\cos 2\\theta', 'Double-angle shapes: also $1-2x^2$ with $x=\\sin\\theta$.']
    ],
    ex: [
      { tag: 'Board 2 marks', q: 'Show that $\\sin^{-1}\\dfrac{x}{\\sqrt{1+x^2}}=\\tan^{-1}x$ for every real $x$.',
        steps: ['Put $x=\\tan\\theta$ with $\\theta\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$, so $\\theta=\\tan^{-1}x$.', '$\\sqrt{1+x^2}=\\sqrt{\\sec^2\\theta}=\\sec\\theta$, since $\\sec\\theta>0$ on this interval.', '$\\dfrac{x}{\\sqrt{1+x^2}}=\\dfrac{\\tan\\theta}{\\sec\\theta}=\\sin\\theta$', 'LHS $=\\sin^{-1}(\\sin\\theta)=\\theta$, because $\\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.'],
        ans: 'LHS $=\\theta=\\tan^{-1}x=$ RHS.' },
      { tag: 'Board 3 marks', q: 'Write $\\tan^{-1}\\left(\\dfrac{\\sin x}{1+\\cos x}\\right)$, $-\\pi<x<\\pi$, in the simplest form.',
        steps: ['$\\sin x=2\\sin\\dfrac{x}{2}\\cos\\dfrac{x}{2}$ and $1+\\cos x=2\\cos^2\\dfrac{x}{2}$', '$\\dfrac{\\sin x}{1+\\cos x}=\\dfrac{2\\sin\\frac{x}{2}\\cos\\frac{x}{2}}{2\\cos^2\\frac{x}{2}}=\\tan\\dfrac{x}{2}$', 'Since $-\\pi<x<\\pi$, we have $-\\dfrac{\\pi}{2}<\\dfrac{x}{2}<\\dfrac{\\pi}{2}$, inside the branch of $\\tan^{-1}$.', '$\\tan^{-1}\\left(\\tan\\dfrac{x}{2}\\right)=\\dfrac{x}{2}$'],
        ans: '$\\dfrac{x}{2}$' },
      { tag: 'Board 3 marks', q: 'Show that $\\cos^{-1}(2x^2-1)=2\\cos^{-1}x$ for $0\\le x\\le 1$.',
        steps: ['Put $x=\\cos\\theta$. Since $0\\le x\\le 1$, take $\\theta\\in\\left[0,\\dfrac{\\pi}{2}\\right]$, so $\\theta=\\cos^{-1}x$.', '$2x^2-1=2\\cos^2\\theta-1=\\cos 2\\theta$', '$0\\le\\theta\\le\\dfrac{\\pi}{2}$ gives $0\\le 2\\theta\\le\\pi$, inside the branch of $\\cos^{-1}$.', 'LHS $=\\cos^{-1}(\\cos 2\\theta)=2\\theta=2\\cos^{-1}x$'],
        ans: 'Proved. For $-1\\le x<0$ the angle $2\\theta$ leaves $[0,\\pi]$ and the result changes to $2\\pi-2\\cos^{-1}x$.' }
    ],
    rules: [['Match the shape: $1+x^2$, $1-x^2$, $x^2-1$.', 'With $a^2$ in place of $1$, use $x=a\\tan\\theta$, $x=a\\sin\\theta$ or $x=a\\sec\\theta$.'], ['State the interval of $\\theta$ with the substitution.', 'It decides the sign of the square root and whether the final cancellation is allowed.'], ['End in $x$, not in $\\theta$.', 'The last line replaces $\\theta$ by $\\tan^{-1}x$, $\\sin^{-1}x$ or $\\cos^{-1}x$.']],
    hooks: [['Plus means tan, minus means sin or cos.', '$1+\\tan^2\\theta=\\sec^2\\theta$ and $1-\\sin^2\\theta=\\cos^2\\theta$ remove the square root.'], ['A lonely 1 wants a half angle.', '$1\\pm\\cos\\theta$ turns into a perfect square with $\\dfrac{\\theta}{2}$.']],
    mist: ['Writing $\\sqrt{\\sec^2\\theta}=\\sec\\theta$ without saying why $\\sec\\theta$ is positive.', 'Cancelling $\\tan^{-1}(\\tan\\alpha)$ without checking that $\\alpha$ is in $\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$.', 'Leaving the answer as $\\dfrac{\\theta}{2}$ instead of $\\dfrac{1}{2}\\tan^{-1}x$.', 'Ignoring the condition on $x$ given in the question. It is there to keep the angle in the branch.'],
    board: 'A 2 or 3-mark question: write in the simplest form, or prove an identity, with the interval of $x$ given.',
    jee: 'The same substitutions are used to differentiate inverse trigonometric expressions in Chapter 5, a common source of JEE questions.',
    sim: 'subs'
  });
  T.push({
    id: 'jee', icon: '🚀', name: 'JEE / enrichment, beyond CBSE 2025-26: the properties',
    idea: '<b>This topic is not in the rationalised NCERT book and is not examined by CBSE in 2025-26.</b> JEE Main still uses these properties, so learn them only if you are preparing for JEE. Each one is true only under a condition on $x$ and $y$. Most errors come from using a formula outside its condition, so learn the condition with the formula.',
    f: [
      ['\\sin^{-1}(-x)=-\\sin^{-1}x', '$|x|\\le 1$. Also $\\tan^{-1}(-x)=-\\tan^{-1}x$ for real $x$ and $\\text{cosec}^{-1}(-x)=-\\text{cosec}^{-1}x$, $|x|\\ge 1$.'],
      ['\\cos^{-1}(-x)=\\pi-\\cos^{-1}x', '$|x|\\le 1$. Also $\\cot^{-1}(-x)=\\pi-\\cot^{-1}x$ for real $x$ and $\\sec^{-1}(-x)=\\pi-\\sec^{-1}x$ for $|x|\\ge 1$.'],
      ['\\sin^{-1}\\dfrac{1}{x}=\\text{cosec}^{-1}x', '$|x|\\ge 1$. Also $\\cos^{-1}\\dfrac{1}{x}=\\sec^{-1}x$ for $|x|\\ge 1$. For $\\tan^{-1}\\dfrac{1}{x}=\\cot^{-1}x$ you need $x>0$.'],
      ['\\sin^{-1}x+\\cos^{-1}x=\\dfrac{\\pi}{2}', '$x\\in[-1,1]$. Also $\\tan^{-1}x+\\cot^{-1}x=\\dfrac{\\pi}{2}$ for real $x$, and $\\text{cosec}^{-1}x+\\sec^{-1}x=\\dfrac{\\pi}{2}$ for $|x|\\ge 1$.'],
      ['\\tan^{-1}x+\\tan^{-1}y=\\tan^{-1}\\dfrac{x+y}{1-xy},\\quad xy<1', 'If $xy>1$ add $\\pi$ when $x,y>0$ and subtract $\\pi$ when $x,y<0$.'],
      ['\\tan^{-1}x-\\tan^{-1}y=\\tan^{-1}\\dfrac{x-y}{1+xy},\\quad xy>-1', 'The difference form, used for telescoping sums.'],
      ['2\\tan^{-1}x=\\sin^{-1}\\dfrac{2x}{1+x^2}=\\cos^{-1}\\dfrac{1-x^2}{1+x^2}', 'Conditions differ: $|x|\\le 1$ for the $\\sin^{-1}$ form and $x\\ge 0$ for the $\\cos^{-1}$ form. Also $2\\tan^{-1}x=\\tan^{-1}\\dfrac{2x}{1-x^2}$ for $|x|<1$.']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the value of $\\tan^{-1}\\dfrac{1}{2}+\\tan^{-1}\\dfrac{1}{3}$.',
        steps: ['$xy=\\dfrac{1}{2}\\cdot\\dfrac{1}{3}=\\dfrac{1}{6}<1$, so the basic formula applies.', '$\\dfrac{x+y}{1-xy}=\\dfrac{\\frac{1}{2}+\\frac{1}{3}}{1-\\frac{1}{6}}=\\dfrac{\\frac{5}{6}}{\\frac{5}{6}}=1$', 'Sum $=\\tan^{-1}1$'],
        ans: '$\\dfrac{\\pi}{4}$' },
      { tag: 'JEE', q: 'Find the value of $\\tan^{-1}2+\\tan^{-1}3$.',
        steps: ['$xy=6>1$ with $x,y>0$, so the sum is $\\pi+\\tan^{-1}\\dfrac{x+y}{1-xy}$.', '$\\dfrac{x+y}{1-xy}=\\dfrac{5}{1-6}=-1$', 'Sum $=\\pi+\\tan^{-1}(-1)=\\pi-\\dfrac{\\pi}{4}$', 'Check: $\\tan^{-1}2\\approx 1.107$ and $\\tan^{-1}3\\approx 1.249$, total $\\approx 2.356=\\dfrac{3\\pi}{4}$.'],
        ans: '$\\dfrac{3\\pi}{4}$. Without the $\\pi$ you would get $-\\dfrac{\\pi}{4}$, which cannot be the sum of two positive angles.' },
      { tag: 'JEE', q: 'Solve $\\tan^{-1}x+\\tan^{-1}2x=\\dfrac{\\pi}{4}$.',
        steps: ['Take $\\tan$ of both sides: $\\dfrac{x+2x}{1-2x^2}=1$', '$3x=1-2x^2\\Rightarrow 2x^2+3x-1=0$', '$x=\\dfrac{-3\\pm\\sqrt{17}}{4}$', 'For $x=\\dfrac{-3-\\sqrt{17}}{4}<0$ both terms on the left are negative, so the sum cannot be $\\dfrac{\\pi}{4}$. Reject it.', 'For $x=\\dfrac{-3+\\sqrt{17}}{4}\\approx 0.281$: $xy=2x^2\\approx 0.158<1$, so the formula was valid.'],
        ans: '$x=\\dfrac{\\sqrt{17}-3}{4}$' }
    ],
    rules: [['Check $xy$ before using the $\\tan^{-1}x+\\tan^{-1}y$ formula.', 'If $xy>1$ the answer shifts by $\\pi$. If $xy=1$ with $x>0$ the sum is exactly $\\dfrac{\\pi}{2}$.'], ['After taking $\\tan$ or $\\sin$ of both sides, test every root.', 'Taking a trigonometric function of both sides can add roots that do not satisfy the original equation.'], ['$\\sin^{-1}x+\\cos^{-1}x=\\dfrac{\\pi}{2}$ removes one unknown.', 'Both terms must have the same argument $x$.']],
    hooks: [['Complementary pairs.', 'sin with cos, tan with cot, sec with cosec: each pair of inverses adds to $\\dfrac{\\pi}{2}$.'], ['Same sign and product over 1 means $\\pi$.', 'Two large positive numbers have $\\tan^{-1}$ values that add to more than $\\dfrac{\\pi}{2}$, outside the branch, so $\\pi$ is added back.']],
    mist: ['Writing $\\tan^{-1}2+\\tan^{-1}3=\\tan^{-1}(-1)=-\\dfrac{\\pi}{4}$.', 'Using $\\tan^{-1}\\dfrac{1}{x}=\\cot^{-1}x$ for negative $x$. For $x<0$ it is $\\cot^{-1}x-\\pi$.', 'Using $2\\tan^{-1}x=\\sin^{-1}\\dfrac{2x}{1+x^2}$ for $x>1$. There the right side equals $\\pi-2\\tan^{-1}x$.', 'Writing these properties as the reason in a CBSE answer without proof. Prefer the substitution method there.'],
    board: 'Not asked in 2025-26. Board questions can be answered with principal values and substitution alone.',
    jee: 'Sums such as $\\tan^{-1}\\dfrac{1}{2}+\\tan^{-1}\\dfrac{1}{3}$, telescoping series of $\\tan^{-1}$ terms, and equations solved with $\\sin^{-1}x+\\cos^{-1}x=\\dfrac{\\pi}{2}$.',
    sim: 'subs', sim2: 'dom'
  });
  M12start({
    id: 'ch2', n: 2, title: 'Inverse Trigonometric Functions',
    start: {
      lead: 'A short chapter in the Relations and Functions unit, usually worth 2 to 5 marks in the board paper, and a regular source of one question in JEE Main. It hangs on one idea: an inverse trigonometric function returns one fixed angle, the one inside its principal value branch.',
      steps: [
        ['Start with the reason.', 'A trigonometric function repeats, so it has an inverse only after its domain is cut to a piece where it is one-one.'],
        ['Learn the table.', 'Domain and range (principal value branch) of all six functions. Write it from memory until it is automatic.'],
        ['Practise principal values.', 'Find $\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$ and the other three for the standard values, with negative inputs as well.'],
        ['Draw the graphs.', 'Each graph is the restricted trigonometric graph reflected in the line $y = x$.'],
        ['Handle $\\sin^{-1}(\\sin x)$.', 'The answer is $x$ only when $x$ lies in the branch. Otherwise first rewrite $\\sin x$ as the sine of an angle in the branch.'],
        ['Simplify by substitution.', 'Put $x = \\tan\\theta$, $x = \\sin\\theta$ or $x = \\cos\\theta$ and reduce the expression to the form $\\tan^{-1}(\\tan\\text{ of something})$.'],
        ['JEE aspirants only.', 'Add the enrichment topic: $\\sin^{-1}x+\\cos^{-1}x$, the $\\tan^{-1}x\\pm\\tan^{-1}y$ formulas and the $2\\tan^{-1}x$ forms, with their conditions.']
      ],
      note: 'CBSE 2025-26 names: definition, range, domain, principal value branch and graphs of inverse trigonometric functions. The rationalised NCERT book keeps only the results of the type $\\sin^{-1}(\\sin x) = x$ and simplification by substitution. The long list of properties ($\\sin^{-1}x+\\cos^{-1}x=\\dfrac{\\pi}{2}$, the $\\tan^{-1}x+\\tan^{-1}y$ formula, the $2\\tan^{-1}x$ formulas) was removed. JEE Main still uses them, so they appear here as one topic marked JEE / enrichment.',
      facts: [
        ['\\sin^{-1}:[-1,1]\\to\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]', 'Domain and principal branch of $\\sin^{-1}$'],
        ['\\cos^{-1}:[-1,1]\\to[0,\\pi]', 'Domain and principal branch of $\\cos^{-1}$'],
        ['\\tan^{-1}:\\mathbb{R}\\to\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)', 'Domain and principal branch of $\\tan^{-1}$'],
        ['\\sin^{-1}(\\sin\\theta)=\\theta \\iff |\\theta|\\le\\dfrac{\\pi}{2}', 'True only inside the branch'],
        ['\\sin(\\sin^{-1}x)=x,\\ |x|\\le 1', 'True on the whole domain of $\\sin^{-1}$'],
        ['\\sin^{-1}x\\ne\\dfrac{1}{\\sin x}', 'Inverse function, not reciprocal']
      ],
      board: ['One or two short questions', 'Typically a 1-mark MCQ on a principal value, a domain or a range, and sometimes a 2-mark question that asks you to evaluate or simplify an expression.'],
      jee: 'Questions combine principal values with the sum formulas for $\\tan^{-1}$, or ask for the domain, range or number of solutions of an equation.'
    },
    T: T,
    SIMS: [
      { id: 'pv', icon: '🎯', title: 'Principal value finder', desc: 'Choose a function and a standard value and see the principal value, the branch and the point on the graph.' },
      { id: 'reflect', icon: '🪞', title: 'Inverse as a reflection in y = x', desc: 'Pick a function, slide a point along its restricted piece and watch the mirror point trace the inverse.' },
      { id: 'saw', icon: '📐', title: 'Why sin⁻¹(sin x) is not always x', desc: 'Slide $x$ along the sawtooth graph of $\\sin^{-1}(\\sin x)$, $\\cos^{-1}(\\cos x)$ or $\\tan^{-1}(\\tan x)$ and read the working.' },
      { id: 'dom', icon: '📋', title: 'Domain and range explorer', desc: 'Slide $x$ and see which of the six functions are defined there, with values in radians and degrees.' },
      { id: 'subs', icon: '🧮', title: 'Substitution simplifier', desc: 'Pick an expression, see the substitution and the simple form, and check both numerically for your $x$.' }
    ],
    S: { pf: 'sin', pi: 6, rf: 'sin', rt: 0.7, sf: 'sin', sx: 2.5, dx: 0.5, sp: 0, sva: 1.5, svb: 0.5, svc: 2 },
    SIM: SIM,
    sheet: [
      { title: 'Domain and principal value branch of the six functions', head: ['Function', 'Domain', 'Range (principal value branch)', 'Behaviour'],
        rows: [
          ['$y=\\sin^{-1}x$', '$[-1,1]$', '$\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$', 'increasing'],
          ['$y=\\cos^{-1}x$', '$[-1,1]$', '$[0,\\pi]$', 'decreasing'],
          ['$y=\\tan^{-1}x$', '$\\mathbb{R}$', '$\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$', 'increasing'],
          ['$y=\\cot^{-1}x$', '$\\mathbb{R}$', '$(0,\\pi)$', 'decreasing'],
          ['$y=\\sec^{-1}x$', '$\\mathbb{R}-(-1,1)$', '$[0,\\pi]-\\left\\{\\dfrac{\\pi}{2}\\right\\}$', 'increasing on each piece'],
          ['$y=\\text{cosec}^{-1}x$', '$\\mathbb{R}-(-1,1)$', '$\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]-\\{0\\}$', 'decreasing on each piece']
        ], note: 'The domain of each inverse is the range of the trigonometric function, and its range is the restricted domain.' },
      { title: 'Principal values for the standard inputs', head: ['$x$', '$\\sin^{-1}x$', '$\\cos^{-1}x$', '$x$', '$\\tan^{-1}x$', '$\\cot^{-1}x$'],
        rows: [
          ['$-1$', '$-\\dfrac{\\pi}{2}$', '$\\pi$', '$-\\sqrt{3}$', '$-\\dfrac{\\pi}{3}$', '$\\dfrac{5\\pi}{6}$'],
          ['$-\\dfrac{\\sqrt{3}}{2}$', '$-\\dfrac{\\pi}{3}$', '$\\dfrac{5\\pi}{6}$', '$-1$', '$-\\dfrac{\\pi}{4}$', '$\\dfrac{3\\pi}{4}$'],
          ['$-\\dfrac{1}{\\sqrt{2}}$', '$-\\dfrac{\\pi}{4}$', '$\\dfrac{3\\pi}{4}$', '$-\\dfrac{1}{\\sqrt{3}}$', '$-\\dfrac{\\pi}{6}$', '$\\dfrac{2\\pi}{3}$'],
          ['$-\\dfrac{1}{2}$', '$-\\dfrac{\\pi}{6}$', '$\\dfrac{2\\pi}{3}$', '$0$', '$0$', '$\\dfrac{\\pi}{2}$'],
          ['$0$', '$0$', '$\\dfrac{\\pi}{2}$', '$\\dfrac{1}{\\sqrt{3}}$', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{3}$'],
          ['$\\dfrac{1}{2}$', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{3}$', '$1$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{4}$'],
          ['$\\dfrac{1}{\\sqrt{2}}$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{4}$', '$\\sqrt{3}$', '$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{6}$'],
          ['$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{6}$', '', '', ''],
          ['$1$', '$\\dfrac{\\pi}{2}$', '$0$', '', '', '']
        ], note: 'For $\\sec^{-1}x$ and $\\text{cosec}^{-1}x$ use the reciprocal: $\\sec^{-1}2=\\cos^{-1}\\dfrac{1}{2}=\\dfrac{\\pi}{3}$ and $\\text{cosec}^{-1}(-2)=\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)=-\\dfrac{\\pi}{6}$.' },
      { title: 'Which substitution to use', head: ['Expression contains', 'Put', 'It becomes', 'Then use'],
        rows: [
          ['$\\sqrt{1+x^2}$ or $1+x^2$', '$x=\\tan\\theta$', '$\\sec\\theta$ or $\\sec^2\\theta$', '$\\theta=\\tan^{-1}x$'],
          ['$\\sqrt{1-x^2}$', '$x=\\sin\\theta$ or $x=\\cos\\theta$', '$\\cos\\theta$ or $\\sin\\theta$', '$\\theta=\\sin^{-1}x$ or $\\cos^{-1}x$'],
          ['$\\sqrt{x^2-1}$', '$x=\\sec\\theta$', '$\\tan\\theta$', '$\\theta=\\sec^{-1}x$'],
          ['$\\sqrt{a^2-x^2}$', '$x=a\\sin\\theta$', '$a\\cos\\theta$', '$\\theta=\\sin^{-1}\\dfrac{x}{a}$'],
          ['$1\\pm\\cos x$, $\\sin x$', 'half angles', '$2\\cos^2\\dfrac{x}{2}$, $2\\sin^2\\dfrac{x}{2}$, $2\\sin\\dfrac{x}{2}\\cos\\dfrac{x}{2}$', '$\\tan\\dfrac{x}{2}$ or $\\cot\\dfrac{x}{2}$'],
          ['$2x^2-1$, $1-2x^2$', '$x=\\cos\\theta$, $x=\\sin\\theta$', '$\\cos 2\\theta$', 'check $2\\theta$ is in the branch']
        ] }
    ],
    exam: {
      lead: 'Marks in this chapter are lost on the branch, not on the algebra, so every answer should show the angle and the interval it lies in.',
      memory: [
        'The domain and range table of all six inverse trigonometric functions, with the correct brackets.',
        'The principal values of $\\sin^{-1}$, $\\cos^{-1}$ and $\\tan^{-1}$ for the standard inputs, positive and negative.',
        'Rough graphs of $\\sin^{-1}x$, $\\cos^{-1}x$ and $\\tan^{-1}x$ with end points and asymptotes marked.',
        '$\\sin^{-1}(\\sin\\theta)=\\theta$ only for $\\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$, and the matching statements for $\\cos^{-1}$ and $\\tan^{-1}$.',
        'The substitution that fits $1+x^2$, $1-x^2$ and $x^2-1$, and the half-angle forms of $1\\pm\\cos\\theta$.',
        'JEE only: $\\sin^{-1}x+\\cos^{-1}x=\\dfrac{\\pi}{2}$ and $\\tan^{-1}x+\\tan^{-1}y=\\tan^{-1}\\dfrac{x+y}{1-xy}$ for $xy<1$.'
      ],
      board: [
        'Begin a principal value answer with: let $\\sin^{-1}x=y$, then $\\sin y=x$, $y\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$.',
        'Write the sentence that the angle lies in the branch. It usually carries a step mark.',
        'In $\\sin^{-1}(\\sin\\theta)$ questions, show the line that rewrites the angle, for example $\\sin\\dfrac{5\\pi}{7}=\\sin\\dfrac{2\\pi}{7}$.',
        'In a substitution question, state the interval of $\\theta$ and finish in terms of $x$.',
        'Give angles in radians as multiples of $\\pi$, in lowest terms.',
        'In MCQs on range, look at the brackets: round for $\\tan^{-1}$ and $\\cot^{-1}$, square for $\\sin^{-1}$ and $\\cos^{-1}$.'
      ],
      jee: [
        'Before using $\\tan^{-1}x+\\tan^{-1}y$, check the sign of $x$, $y$ and whether $xy<1$.',
        'For arguments in plain radians, place the number between multiples of $\\dfrac{\\pi}{2}$ first: $\\pi\\approx 3.14$, $2\\pi\\approx 6.28$, $3\\pi\\approx 9.42$.',
        'After solving an equation, substitute each root back. Roots that make an inverse function undefined or give the wrong sign are rejected.',
        'For range questions use monotonicity: $\\sin^{-1}$ and $\\tan^{-1}$ increase, $\\cos^{-1}$ and $\\cot^{-1}$ decrease.',
        'Use $\\cos^{-1}x=\\dfrac{\\pi}{2}-\\sin^{-1}x$ to turn a two-function expression into one function.'
      ],
      plan: [
        ['Day 1', 'Topics 1 to 3. Write the domain and range table three times from memory. Use the principal value finder for all six functions, then do NCERT Exercise 2.1.'],
        ['Day 2', 'Topics 4 and 5. Sketch the three main graphs. Use the sawtooth lab, then do the $\\sin^{-1}(\\sin x)$ type questions of NCERT Exercise 2.2.'],
        ['Day 3', 'Topic 6. Work every simplification in Exercise 2.2 and the Miscellaneous Exercise, stating the interval of $\\theta$ each time. Check two answers in the substitution lab.'],
        ['Day 4 (JEE)', 'Topic 7. Learn the properties with their conditions and solve 20 previous-year JEE Main questions on this chapter.']
      ]
    }
  });
})();
