/* Maths Studio (Class 12), Chapter 1: Relations and Functions. Content and labs for the shared engine maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  function yes(b) { return b ? '<b style="color:' + GREEN + '">Yes.</b> ' : '<b style="color:' + RED + '">No.</b> '; }
  function out(id, html) { var o = H.$('#' + id); if (o) o.innerHTML = html; }

  /* ---- Lab 1: relation checker on {1,2,3,4}. S.rc[4*i+j] = 1 when (i+1, j+1) is in R ---- */
  var RCP = {
    empty: ['Empty', function () { return 0; }],
    ident: ['Identity', function (a, b) { return a === b; }],
    univ: ['Universal', function () { return 1; }],
    le: ['a ≤ b', function (a, b) { return a <= b; }],
    div: ['a divides b', function (a, b) { return b % a === 0; }],
    near: ['|a − b| ≤ 1', function (a, b) { return Math.abs(a - b) <= 1; }],
    even: ['a − b even', function (a, b) { return (a - b) % 2 === 0; }]
  };
  function rcHas(i, j) { return S.rc[4 * i + j] === 1; }
  function pr(i, j) { return '(' + (i + 1) + ',' + (j + 1) + ')'; }
  function rcTest() {
    var i, j, k, r = { ref: null, sym: null, tra: null };
    for (i = 0; i < 4 && !r.ref; i++) if (!rcHas(i, i)) r.ref = [i];
    for (i = 0; i < 4 && !r.sym; i++) for (j = 0; j < 4 && !r.sym; j++) if (rcHas(i, j) && !rcHas(j, i)) r.sym = [i, j];
    for (i = 0; i < 4 && !r.tra; i++) for (j = 0; j < 4 && !r.tra; j++) for (k = 0; k < 4 && !r.tra; k++) if (rcHas(i, j) && rcHas(j, k) && !rcHas(i, k)) r.tra = [i, j, k];
    return r;
  }
  SIM.relcheck = {
    html: function () {
      var i, j, g = '', p = Object.keys(RCP).map(function (k) { return H.btn('p_' + k, RCP[k][0]); }).join('');
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) g += '<button type="button" class="oc-pill" data-act="t' + (4 * i + j) + '" aria-pressed="' + rcHas(i, j) + '" style="margin:0;padding:8px 2px;text-align:center;justify-content:center">' + pr(i, j) + '</button>';
      return '<p class="oc-small" style="margin:0 0 6px">' + H.rich('Start from a preset, then tap any ordered pair $(a, b)$ to put it in $R$ or take it out.') + '</p>' +
        '<div class="oc-ctl">' + p + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:340px;margin:10px 0">' + g + '</div>' +
        H.canvas('relcheck-cv', 250) + '<div class="oc-out" id="relcheck-out"></div>';
    },
    act: function (name) {
      var i, j;
      if (name.charAt(0) === 't') { i = +name.slice(1); S.rc[i] = S.rc[i] ? 0 : 1; return; }
      var f = RCP[name.slice(2)]; if (!f) return;
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) S.rc[4 * i + j] = f[1](i + 1, j + 1) ? 1 : 0;
    },
    update: function () {
      var C = H.ctx2d('relcheck-cv'); if (!C) return;
      var g = C.g, cx = C.w / 2, cy = C.h / 2 - 6, rx = Math.min(C.w * 0.3, 120), ry = C.h * 0.27, i, j, n = 0;
      var P = [[cx - rx, cy - ry], [cx + rx, cy - ry], [cx + rx, cy + ry], [cx - rx, cy + ry]], NR = 15;
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
        if (!rcHas(i, j)) continue; n++;
        if (i === j) { var ox = P[i][0] < cx ? -1 : 1, oy = P[i][1] < cy ? -1 : 1; g.strokeStyle = NAVY; g.lineWidth = 2; g.beginPath(); g.arc(P[i][0] + ox * 15, P[i][1] + oy * 15, 13, 0, 7); g.stroke(); continue; }
        var dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
        H.arrow(g, P[i][0] + ux * (NR + 2), P[i][1] + uy * (NR + 2), P[j][0] - ux * (NR + 3), P[j][1] - uy * (NR + 3), rcHas(j, i) ? GREEN : OR, 2);
      }
      for (i = 0; i < 4; i++) { H.dot(g, P[i][0], P[i][1], '#fff', NR); g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.arc(P[i][0], P[i][1], NR, 0, 7); g.stroke(); H.lab(g, String(i + 1), P[i][0], P[i][1] + 5, INK, 'center', 'bold 14px sans-serif'); }
      H.labIn(g, 'green: both ways   orange: one way only   ring: (a, a)', cx, C.h - 8, GREY, 'center', '11px sans-serif', C.w);
      var r = rcTest(), eq = !r.ref && !r.sym && !r.tra, h = '';
      h += H.rich('$R$ has <b>' + n + '</b> of the 16 ordered pairs of $A \\times A$, where $A = \\{1, 2, 3, 4\\}$.' + (n === 0 ? ' This is the empty relation.' : n === 16 ? ' This is the universal relation.' : '')) + '<br>';
      h += '<b>Reflexive?</b> ' + yes(!r.ref) + H.rich(r.ref ? '$' + pr(r.ref[0], r.ref[0]) + ' \\notin R$.' : '$(1,1), (2,2), (3,3), (4,4)$ are all in $R$.') + '<br>';
      h += '<b>Symmetric?</b> ' + yes(!r.sym) + H.rich(r.sym ? '$' + pr(r.sym[0], r.sym[1]) + ' \\in R$ but $' + pr(r.sym[1], r.sym[0]) + ' \\notin R$.' : (n ? 'Every pair $(a, b)$ in $R$ has its mirror $(b, a)$ in $R$.' : 'There is no pair to turn around, so the test passes.')) + '<br>';
      h += '<b>Transitive?</b> ' + yes(!r.tra) + H.rich(r.tra ? '$' + pr(r.tra[0], r.tra[1]) + ' \\in R$ and $' + pr(r.tra[1], r.tra[2]) + ' \\in R$ but $' + pr(r.tra[0], r.tra[2]) + ' \\notin R$.' : 'Whenever $(a, b)$ and $(b, c)$ are in $R$, the pair $(a, c)$ is also in $R$.') + '<br>';
      h += '<b>Equivalence relation?</b> ' + yes(eq);
      if (eq) {
        var seen = [0, 0, 0, 0], cl = [];
        for (i = 0; i < 4; i++) { if (seen[i]) continue; var c = []; for (j = 0; j < 4; j++) if (rcHas(i, j)) { c.push(j + 1); seen[j] = 1; } cl.push('\\{' + c.join(',') + '\\}'); }
        h += H.rich('All three tests pass. Equivalence classes: $' + cl.join(',\\ ') + '$.');
      } else h += H.rich('It fails: ' + [r.ref ? 'reflexive' : '', r.sym ? 'symmetric' : '', r.tra ? 'transitive' : ''].filter(Boolean).join(', ') + '.');
      out('relcheck-out', h);
    }
  };

  /* ---- Lab 2: equivalence classes of a ≡ b (mod n) on {0, ..., 11} ---- */
  var PAL = [NAVY, OR, GREEN, VIO, RED, GREY];
  function clampInt(v, lo, hi, d) { v = Math.round(+v); if (!isFinite(v)) v = d; return Math.max(lo, Math.min(hi, v)); }
  SIM.modclass = {
    html: function () {
      return H.slider('mn', 'modulus $n$', 2, 6, 1) + H.slider('ma', 'test $a$', 0, 11, 1) + H.slider('mb', 'test $b$', 0, 11, 1) +
        H.canvas('modclass-cv', 240) + '<div class="oc-out" id="modclass-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('modclass-cv'); if (!C) return;
      var g = C.g, n = clampInt(S.mn, 2, 6, 3), a = clampInt(S.ma, 0, 11, 7), b = clampInt(S.mb, 0, 11, 1), r, x, k, v;
      var cw = (C.w - 16) / n, rad = Math.min(13, cw / 2 - 3), gap = Math.min(31, (C.h - 50) / 6);
      for (r = 0; r < n; r++) {
        x = 8 + (r + 0.5) * cw;
        g.fillStyle = r % 2 ? '#f6f8fc' : '#fff'; g.fillRect(8 + r * cw, 4, cw, C.h - 8);
        H.lab(g, '[' + r + ']', x, 22, PAL[r], 'center', 'bold 14px sans-serif');
        for (k = 0, v = r; v <= 11; v += n, k++) {
          var y = 46 + k * gap;
          H.dot(g, x, y, PAL[r], rad);
          if (v === a || v === b) { g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, rad + 3, 0, 7); g.stroke(); }
          H.lab(g, String(v), x, y + 4, '#fff', 'center', 'bold 12px sans-serif');
        }
      }
      var h = H.rich('On $A = \\{0, 1, \\dots, 11\\}$ let $a\\,R\\,b$ mean that $' + n + '$ divides $a - b$. There are <b>' + n + '</b> equivalence classes, one for each remainder:') + '<br>', els;
      for (r = 0; r < n; r++) { els = []; for (v = r; v <= 11; v += n) els.push(v); h += '<span style="color:' + PAL[r] + '">●</span> ' + H.tex('[' + r + '] = \\{' + els.join(', ') + '\\}') + '<br>'; }
      var d = a - b, q = d / n, same = d % n === 0;
      h += '<b>Test the ringed pair.</b> ' + H.tex('a - b = ' + a + ' - ' + b + ' = ' + d) + '. ';
      if (same) h += H.rich('Since $' + d + ' = ' + n + ' \\times ' + (q < 0 ? '(' + q + ')' : q) + '$, it is divisible by $' + n + '$. So $' + a + ' \\equiv ' + b + ' \\pmod{' + n + '}$ and both lie in the class $[' + (a % n) + ']$.');
      else h += H.rich('$' + d + '$ is not a multiple of $' + n + '$. So $(' + a + ', ' + b + ') \\notin R$: $' + a + '$ is in $[' + (a % n) + ']$ and $' + b + '$ is in $[' + (b % n) + ']$.');
      h += '<br>' + H.rich('The classes do not overlap and together they give all of $A$. That is a partition of $A$.');
      out('modclass-out', h);
    }
  };

  /* ---- Lab 3: arrow diagram. A = {1..na}, B = first nb of {p,q,r,s}; S.fm[i] = index in B of f(i+1) ---- */
  var BL = ['p', 'q', 'r', 's'];
  var AP = { inj: ['One-one, not onto', 3, 4, [0, 1, 3]], sur: ['Onto, not one-one', 4, 3, [0, 1, 2, 2]], bij: ['Bijection', 3, 3, [1, 2, 0]], nei: ['Neither', 3, 3, [0, 0, 1]] };
  function arState() {
    var na = clampInt(S.na, 1, 4, 3), nb = clampInt(S.nb, 1, 4, 3), f = [], i;
    for (i = 0; i < na; i++) f.push(clampInt(S.fm[i] == null ? 0 : S.fm[i], 0, nb - 1, 0));
    return { na: na, nb: nb, f: f };
  }
  SIM.arrows = {
    html: function () {
      var st = arState(), i, c = '';
      for (i = 0; i < st.na; i++) c += H.btn('c' + i, 'Change $f(' + (i + 1) + ')$');
      return '<div class="oc-ctl">' + Object.keys(AP).map(function (k) { return H.btn('p_' + k, AP[k][0]); }).join('') + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px">Each button moves one arrow to the next element of the codomain.</p><div class="oc-ctl">' + c + '</div>' +
        H.canvas('arrows-cv', 250) + '<div class="oc-out" id="arrows-out"></div>';
    },
    act: function (name) {
      var st = arState();
      if (name.charAt(0) === 'c') { var i = +name.slice(1); st.f[i] = (st.f[i] + 1) % st.nb; S.fm = st.f; return; }
      var p = AP[name.slice(2)]; if (!p) return; S.na = p[1]; S.nb = p[2]; S.fm = p[3].slice();
    },
    update: function () {
      var C = H.ctx2d('arrows-cv'); if (!C) return;
      var g = C.g, st = arState(), i, j, xa = C.w * 0.24, xb = C.w * 0.76, top = 34, bot = C.h - 22;
      var ya = function (i) { return top + (bot - top) * (i + 0.5) / st.na; }, yb = function (j) { return top + (bot - top) * (j + 0.5) / st.nb; };
      var cnt = [0, 0, 0, 0]; for (i = 0; i < st.na; i++) cnt[st.f[i]]++;
      g.strokeStyle = '#c9d2e3'; g.lineWidth = 1.5;
      [xa, xb].forEach(function (x) { g.beginPath(); g.ellipse(x, (top + bot) / 2, Math.min(46, C.w * 0.13), (bot - top) / 2, 0, 0, 7); g.stroke(); });
      H.lab(g, 'A (domain)', xa, 18, INK, 'center', 'bold 12px sans-serif'); H.lab(g, 'B (codomain)', xb, 18, INK, 'center', 'bold 12px sans-serif');
      for (i = 0; i < st.na; i++) H.arrow(g, xa + 15, ya(i), xb - 16, yb(st.f[i]), cnt[st.f[i]] > 1 ? RED : NAVY, 2);
      for (i = 0; i < st.na; i++) { H.dot(g, xa, ya(i), NAVY, 13); H.lab(g, String(i + 1), xa, ya(i) + 4, '#fff', 'center', 'bold 12px sans-serif'); }
      for (j = 0; j < st.nb; j++) { H.dot(g, xb, yb(j), cnt[j] === 0 ? '#fff' : cnt[j] > 1 ? RED : GREEN, 13); if (cnt[j] === 0) { g.strokeStyle = RED; g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath(); g.arc(xb, yb(j), 13, 0, 7); g.stroke(); g.setLineDash([]); } H.lab(g, BL[j], xb, yb(j) + 4, cnt[j] === 0 ? RED : '#fff', 'center', 'bold 13px sans-serif'); }
      var clash = null, miss = null, rng = [];
      for (j = 0; j < st.nb; j++) { if (cnt[j] > 0) rng.push(BL[j]); if (cnt[j] === 0 && miss == null) miss = j; if (cnt[j] > 1 && !clash) { clash = []; for (i = 0; i < st.na; i++) if (st.f[i] === j) clash.push(i + 1); clash = [clash[0], clash[1], j]; } }
      var inj = !clash, sur = miss == null, h = '';
      h += H.tex('f : A \\to B,\\quad ' + st.f.map(function (v, i) { return 'f(' + (i + 1) + ') = ' + BL[v]; }).join(',\\ ')) + '<br>';
      h += '<b>One-one?</b> ' + yes(inj) + H.rich(inj ? 'Different elements of $A$ have different images. No element of $B$ receives two arrows.' : '$f(' + clash[0] + ') = f(' + clash[1] + ') = ' + BL[clash[2]] + '$ but $' + clash[0] + ' \\ne ' + clash[1] + '$. So $f$ is many-one.') + '<br>';
      h += '<b>Onto?</b> ' + yes(sur) + H.rich('Range $= \\{' + rng.join(', ') + '\\}$. ' + (sur ? 'It equals the codomain $B$.' : 'The element $' + BL[miss] + '$ of $B$ has no pre-image, so the range is not all of $B$.')) + '<br>';
      h += '<b>Conclusion.</b> ' + H.rich(inj && sur ? '$f$ is one-one and onto, so it is bijective.' : inj ? '$f$ is one-one but not onto.' : sur ? '$f$ is onto but not one-one.' : '$f$ is neither one-one nor onto.') + '<br>';
      h += H.rich('Size check: $n(A) = ' + st.na + '$, $n(B) = ' + st.nb + '$. ' + (st.na > st.nb ? 'Since $n(A) > n(B)$, no function from $A$ to $B$ can be one-one.' : st.na < st.nb ? 'Since $n(A) < n(B)$, no function from $A$ to $B$ can be onto.' : 'Since $n(A) = n(B)$, a function from $A$ to $B$ is one-one exactly when it is onto.'));
      out('arrows-out', h);
    }
  };

  /* ---- Lab 4: horizontal line test. Each entry: label, TeX, f, then for 'all' and 'res': [domain TeX, codomain TeX, a, b, inCodomain(k), one-one reason, onto reason] ---- */
  var HP = Math.PI / 2, ANY = function () { return true; };
  var HF = {
    sq: { lab: 'x²', tex: 'x^2', f: function (x) { return x * x; },
      all: ['\\mathbb{R}', '\\mathbb{R}', -5, 5, ANY, '$f(1) = f(-1) = 1$ but $1 \\ne -1$.', 'Range is $[0, \\infty)$. Negative numbers have no pre-image.'],
      res: ['[0, \\infty)', '[0, \\infty)', 0, 5, function (k) { return k >= 0; }, '$x_1^2 = x_2^2$ with $x_1, x_2 \\ge 0$ gives $x_1 = x_2$.', 'Each $y \\ge 0$ has the pre-image $x = \\sqrt{y} \\ge 0$.'] },
    cube: { lab: 'x³', tex: 'x^3', f: function (x) { return x * x * x; },
      all: ['\\mathbb{R}', '\\mathbb{R}', -5, 5, ANY, '$x_1^3 = x_2^3$ gives $x_1 = x_2$.', 'Each real $y$ has the pre-image $x = \\sqrt[3]{y}$.'],
      res: ['\\mathbb{R}', '\\mathbb{R}', -5, 5, ANY, '$x_1^3 = x_2^3$ gives $x_1 = x_2$. No restriction is needed.', 'Each real $y$ has the pre-image $x = \\sqrt[3]{y}$.'] },
    abs: { lab: '|x|', tex: '|x|', f: function (x) { return Math.abs(x); },
      all: ['\\mathbb{R}', '\\mathbb{R}', -5, 5, ANY, '$f(1) = f(-1) = 1$ but $1 \\ne -1$.', 'Range is $[0, \\infty)$. Negative numbers have no pre-image.'],
      res: ['[0, \\infty)', '[0, \\infty)', 0, 5, function (k) { return k >= 0; }, 'For $x \\ge 0$, $|x| = x$, so $f(x_1) = f(x_2)$ gives $x_1 = x_2$.', 'Each $y \\ge 0$ has the pre-image $x = y$.'] },
    sin: { lab: 'sin x', tex: '\\sin x', f: function (x) { return Math.sin(x); },
      all: ['\\mathbb{R}', '\\mathbb{R}', -5, 5, ANY, '$\\sin 0 = \\sin \\pi = 0$ but $0 \\ne \\pi$.', 'Range is $[-1, 1]$. For example $2$ has no pre-image.'],
      res: ['\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]', '[-1, 1]', -HP, HP, function (k) { return Math.abs(k) <= 1; }, '$\\sin x$ is strictly increasing on this interval.', 'Each $y \\in [-1, 1]$ has the pre-image $x = \\sin^{-1} y$.'] },
    exp: { lab: 'eˣ', tex: 'e^x', f: function (x) { return Math.exp(x); },
      all: ['\\mathbb{R}', '\\mathbb{R}', -5, 5, ANY, '$e^{x_1} = e^{x_2}$ gives $x_1 = x_2$.', 'Range is $(0, \\infty)$. Zero and negative numbers have no pre-image.'],
      res: ['\\mathbb{R}', '(0, \\infty)', -5, 5, function (k) { return k > 0; }, '$e^{x_1} = e^{x_2}$ gives $x_1 = x_2$.', 'Each $y > 0$ has the pre-image $x = \\log_e y$.'] },
    rec: { lab: '1/x', tex: '\\dfrac{1}{x}', f: function (x) { return x === 0 ? NaN : 1 / x; },
      all: ['\\mathbb{R} - \\{0\\}', '\\mathbb{R}', -5, 5, ANY, '$\\dfrac{1}{x_1} = \\dfrac{1}{x_2}$ gives $x_1 = x_2$.', 'Range is $\\mathbb{R} - \\{0\\}$. The number $0$ has no pre-image.'],
      res: ['\\mathbb{R} - \\{0\\}', '\\mathbb{R} - \\{0\\}', -5, 5, function (k) { return k !== 0; }, '$\\dfrac{1}{x_1} = \\dfrac{1}{x_2}$ gives $x_1 = x_2$.', 'Each $y \\ne 0$ has the pre-image $x = \\dfrac{1}{y} \\ne 0$.'] }
  };
  var HV = { sq: [0, 0, 1, 1], cube: [1, 1, 1, 1], abs: [0, 0, 1, 1], sin: [0, 0, 1, 1], exp: [1, 0, 1, 1], rec: [1, 0, 1, 1] };   /* one-one, onto for 'all' then 'res' */
  function hSols(fn, res, k) {   /* solutions of f(x) = k in the domain; inf = infinitely many (those in the window are listed) */
    var s = [], inf = false, m, t;
    if (fn === 'sq') { if (k > 0) s = res ? [Math.sqrt(k)] : [-Math.sqrt(k), Math.sqrt(k)]; else if (k === 0) s = [0]; }
    else if (fn === 'cube') s = [k < 0 ? -Math.pow(-k, 1 / 3) : Math.pow(k, 1 / 3)];
    else if (fn === 'abs') { if (k > 0) s = res ? [k] : [-k, k]; else if (k === 0) s = [0]; }
    else if (fn === 'exp') { if (k > 0) s = [Math.log(k)]; }
    else if (fn === 'rec') { if (k !== 0) s = [1 / k]; }
    else if (Math.abs(k) <= 1) {
      t = Math.asin(k);
      if (res) s = [t]; else { inf = true; for (m = -2; m <= 2; m++) { [t + 2 * Math.PI * m, Math.PI - t + 2 * Math.PI * m].forEach(function (x) { if (Math.abs(x) <= 5 && !s.some(function (y) { return Math.abs(y - x) < 1e-6; })) s.push(x); }); } s.sort(function (p, q) { return p - q; }); }
    }
    return { s: s, inf: inf };
  }
  function tn(v) { var s = String(+v.toFixed(2)); return s === '-0' ? '0' : s; }

  SIM.hline = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('hf', Object.keys(HF).map(function (k) { return [k, '$' + HF[k].tex.replace('\\dfrac', '\\tfrac') + '$']; })) + '</div>' +
        '<div class="oc-ctl" style="margin-top:6px">' + H.pills('hd', [['all', 'Widest domain, codomain $\\mathbb{R}$'], ['res', 'Restricted domain and codomain']], undefined, 'or') + '</div>' +
        H.slider('hk', 'line $y = k$: value of $k$', -3, 3, 0.25) + H.canvas('hline-cv', 280) + '<div class="oc-out" id="hline-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('hline-cv'); if (!C) return;
      var g = C.g, fn = HF[S.hf] ? S.hf : 'sq', res = S.hd === 'res', F = HF[fn], d = res ? F.res : F.all, k = +S.hk; if (!isFinite(k)) k = 1; k = Math.max(-3, Math.min(3, k));
      var ax = H.axes(C, { xmin: -5, xmax: 5, ymin: -3.5, ymax: 3.5, xl: 'x', yl: 'y' }), band = function (y1, y2) { g.fillStyle = 'rgba(91,103,133,.13)'; g.fillRect(ax.l, ax.Y(y2), ax.r - ax.l, ax.Y(y1) - ax.Y(y2)); };
      if (res) { if (fn === 'sq' || fn === 'abs' || fn === 'exp') band(-3.5, 0); if (fn === 'sin') { band(-3.5, -1); band(1, 3.5); } }
      var plot = function (col, wd, a, b) { if (fn === 'rec') { if (a < -0.02) H.curve(C, ax, F.f, col, wd, a, -0.02); if (b > 0.02) H.curve(C, ax, F.f, col, wd, 0.02, b); } else H.curve(C, ax, F.f, col, wd, a, b); };
      if (res && (d[2] > -5 || d[3] < 5)) plot('#c9d2e3', 1.6, -5, 5);
      plot(NAVY, 2.4, d[2], d[3]);
      H.line(g, ax.l, ax.Y(k), ax.r, ax.Y(k), OR, 2, [6, 4]);
      H.labIn(g, 'y = ' + H.fx(k, 2), ax.r - 4, ax.Y(k) - 6, OR, 'right', 'bold 12px sans-serif', C.w);
      var so = hSols(fn, res, k), i;
      for (i = 0; i < so.s.length; i++) if (Math.abs(so.s[i]) <= 5) H.dot(g, ax.X(so.s[i]), ax.Y(k), RED, 5);
      if (res && (fn === 'sq' || fn === 'abs' || fn === 'exp' || fn === 'sin')) H.labIn(g, 'grey band: outside the codomain', ax.l + 6, ax.b - 6, GREY, 'left', '11px sans-serif', C.w);
      H.drag('hline-cv', function (mx, my) {
        var cv = H.$('#hline-cv'), ch = cv ? cv.clientHeight : 280, v = -3.5 + (ch - 22 - my) / Math.max(1, ch - 34) * 7; v = Math.max(-3, Math.min(3, Math.round(v * 4) / 4)); S.hk = v;
        var sl = H.$('input[data-k="hk"]'), sh = H.$('[data-show="hk"]'); if (sl) sl.value = v; if (sh) sh.textContent = H.fx(v, 3); H.update();
      });
      var ks = tn(k), inCod = d[4](k), cnt = so.s.length, o1 = HV[fn][res ? 2 : 0], o2 = HV[fn][res ? 3 : 1], h = '';
      h += H.tex('f : ' + d[0] + ' \\to ' + d[1] + ',\\quad f(x) = ' + F.tex) + '<br>';
      h += '<b>This line.</b> ' + H.rich('Solve $' + F.tex + ' = ' + ks + '$ in the domain. ');
      if (!cnt) h += 'There is no solution, so the line does not meet the graph. ';
      else h += H.tex('x ' + (so.s.some(function (v) { return Math.abs(v - +v.toFixed(2)) > 1e-9; }) ? '\\approx ' : '= ') + so.s.map(tn).join(',\\ ') + (so.inf ? ',\\ \\dots' : '')) + '. ' + (so.inf ? 'The line meets the graph <b>infinitely many</b> times (' + cnt + ' of them are in this window). ' : 'The line meets the graph <b>' + cnt + '</b> time' + (cnt > 1 ? 's' : '') + '. ');
      if (cnt > 1) h += H.rich('Two different $x$ have the same image $' + ks + '$, so this one line shows that $f$ is not one-one.');
      else if (!cnt && inCod) h += H.rich('$' + ks + '$ is in the codomain but has no pre-image, so this one line shows that $f$ is not onto.');
      else if (!cnt) h += H.rich('$' + ks + '$ is outside the codomain, so it does not need a pre-image.');
      else h += H.rich('This value $' + ks + '$ has exactly one pre-image.');
      h += '<br><b>One-one?</b> ' + yes(o1) + H.rich((o1 ? 'No horizontal line meets the graph more than once. ' : 'Some horizontal line meets the graph more than once. ') + d[5]) + '<br>';
      h += '<b>Onto?</b> ' + yes(o2) + H.rich((o2 ? 'Every line $y = k$ with $k$ in the codomain meets the graph. ' : 'Some line $y = k$ with $k$ in the codomain misses the graph. ') + d[6]) + '<br>';
      h += '<b>Conclusion.</b> ' + H.rich(o1 && o2 ? '$f$ is bijective on these sets' + (res ? ', so it has an inverse function (JEE).' : '.') : o1 ? '$f$ is one-one but not onto. Shrink the codomain to the range to make it onto.' : '$f$ is neither one-one nor onto. Restrict the domain to make it one-one and shrink the codomain to the range to make it onto.');
      out('hline-out', h);
    }
  };

  /* ---- Lab 5: counting relations and functions (JEE) ---- */
  function fact(n) { var r = 1, i; for (i = 2; i <= n; i++) r *= i; return r; }
  function nCr(n, r) { return Math.round(fact(n) / (fact(r) * fact(n - r))); }
  var BELL = [1, 1, 2, 5, 15, 52];
  SIM.count = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('cmode', [['rel', 'Relations on a set'], ['fun', 'Functions from $A$ to $B$']], undefined, 'or') + '</div>' +
        (S.cmode === 'fun' ? H.slider('cm', '$n(A) = m$', 1, 6, 1) + H.slider('ck', '$n(B) = n$', 1, 6, 1) : H.slider('cn', 'elements $n$', 1, 5, 1)) +
        H.canvas('count-cv', 230) + '<div class="oc-out" id="count-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('count-cv'); if (!C) return;
      var g = C.g, i, j, h = '<b>JEE, beyond CBSE 2025-26.</b><br>';
      if (S.cmode !== 'fun') {
        var n = clampInt(S.cn, 1, 5, 3), cs = Math.min(36, (C.w - 60) / n, (C.h - 56) / n), x0 = (C.w - cs * n) / 2 + 8, y0 = 26;
        for (i = 0; i < n; i++) { H.lab(g, String(i + 1), x0 - 10, y0 + (i + 0.5) * cs + 4, GREY, 'center', '11px sans-serif'); H.lab(g, String(i + 1), x0 + (i + 0.5) * cs, y0 - 6, GREY, 'center', '11px sans-serif'); }
        for (i = 0; i < n; i++) for (j = 0; j < n; j++) { g.fillStyle = i === j ? 'rgba(255,107,10,.75)' : j > i ? 'rgba(14,58,138,.55)' : 'rgba(14,58,138,.15)'; g.fillRect(x0 + j * cs + 1, y0 + i * cs + 1, cs - 2, cs - 2); }
        H.labIn(g, 'orange: the ' + n + ' pairs (a, a)   dark blue: one of each mirror couple', C.w / 2, C.h - 10, GREY, 'center', '11px sans-serif', C.w);
        var n2 = n * n, e1 = n2 - n, e2 = n * (n + 1) / 2, e3 = n * (n - 1) / 2;
        h += H.rich('A set of $n = ' + n + '$ elements has $n^2 = ' + n2 + '$ ordered pairs (the cells of the grid).') + '<br>';
        h += '<b>All relations:</b> ' + H.tex('2^{n^2} = 2^{' + n2 + '} = ' + Math.pow(2, n2)) + '<br>';
        h += '<b>Reflexive:</b> ' + H.tex('2^{n^2 - n} = 2^{' + n2 + ' - ' + n + '} = 2^{' + e1 + '} = ' + Math.pow(2, e1)) + H.rich(' (the $' + n + '$ orange cells are forced in)') + '<br>';
        h += '<b>Symmetric:</b> ' + H.tex('2^{n(n+1)/2} = 2^{' + n + ' \\times ' + (n + 1) + '/2} = 2^{' + e2 + '} = ' + Math.pow(2, e2)) + H.rich(' ($' + n + '$ orange cells and $' + e3 + '$ mirror couples are free)') + '<br>';
        h += '<b>Reflexive and symmetric:</b> ' + H.tex('2^{n(n-1)/2} = 2^{' + e3 + '} = ' + Math.pow(2, e3)) + '<br>';
        h += '<b>Equivalence relations:</b> ' + BELL[n] + ' (the number of ways to split the set into classes).';
      } else {
        var m = clampInt(S.cm, 1, 6, 4), k = clampInt(S.ck, 1, 6, 3), xa = C.w * 0.26, xb = C.w * 0.74, top = 30, bot = C.h - 26;
        var ya = function (i) { return top + (bot - top) * (i + 0.5) / m; }, yb = function (j) { return top + (bot - top) * (j + 0.5) / k; };
        H.lab(g, 'A: m = ' + m, xa, 16, INK, 'center', 'bold 12px sans-serif'); H.lab(g, 'B: n = ' + k, xb, 16, INK, 'center', 'bold 12px sans-serif');
        for (j = 0; j < k; j++) H.line(g, xa + 10, ya(0), xb - 10, yb(j), '#9fb0d0', 1.2, [4, 3]);
        for (i = 0; i < m; i++) H.dot(g, xa, ya(i), NAVY, 8);
        for (j = 0; j < k; j++) H.dot(g, xb, yb(j), OR, 8);
        H.labIn(g, 'each element of A chooses one of ' + k + ' image' + (k > 1 ? 's' : ''), C.w / 2, C.h - 8, GREY, 'center', '11px sans-serif', C.w);
        h += '<b>All functions:</b> ' + H.tex('n^m = ' + k + '^{' + m + '} = ' + Math.pow(k, m)) + '<br><b>One-one:</b> ';
        if (m > k) h += H.rich('$0$, because $m > n$: two elements of $A$ must share an image.');
        else { var pr1 = [], p = 1; for (i = 0; i < m; i++) { pr1.push(k - i); p *= k - i; } h += H.tex('\\dfrac{n!}{(n-m)!} = \\dfrac{' + k + '!}{' + (k - m) + '!} = ' + pr1.join(' \\times ') + ' = ' + p); }
        h += '<br><b>Onto:</b> ';
        if (m < k) h += H.rich('$0$, because $m < n$: at least one element of $B$ gets no arrow.');
        else if (k === 1) h += H.tex('1^{' + m + '} = 1') + ' (everything maps to the only element).';
        else {
          var t1 = [], t2 = [], tot = 0;
          for (i = 0; i < k; i++) { var c = nCr(k, i), v = c * Math.pow(k - i, m), sg = i % 2 ? ' - ' : ' + '; tot += i % 2 ? -v : v; t1.push((i ? sg : '') + (i ? '\\tbinom{' + k + '}{' + i + '}' : '') + (k - i) + '^{' + m + '}'); t2.push((i ? sg : '') + v); }
          h += H.tex(t1.join('')) + '<br>' + H.tex('= ' + t2.join('') + ' = ' + tot);
        }
        h += '<br><b>Bijections:</b> ' + (m === k ? H.tex('n! = ' + k + '! = ' + fact(k)) : H.rich('$0$, because a bijection needs $m = n$.'));
      }
      out('count-out', h);
    }
  };

  M12start({
    id: 'ch1', n: 1, title: 'Relations and Functions',
    start: {
      lead: 'This chapter opens the unit Relations and Functions, which carries 8 marks in the board paper together with Inverse Trigonometric Functions. Everything hangs on one habit: read the definition, then test it on the given rule with a general element or kill it with one counterexample.',
      steps: [
        ['Fix the language.', 'A relation from $A$ to $B$ is any subset of $A \\times B$. Be able to write a relation in roster form and read off its domain and range.'],
        ['Learn the three tests.', 'Reflexive, symmetric and transitive. Practise each on small sets first, where you can see every ordered pair.'],
        ['Write full equivalence proofs.', 'Three labelled parts, each starting from the definition and ending with a conclusion. This is the 5-mark question.'],
        ['Find equivalence classes.', 'Collect everything related to one element. Check that the classes do not overlap and together cover the set.'],
        ['One-one and onto.', 'One-one: start from $f(x_1) = f(x_2)$. Onto: start from $y$ in the codomain and solve for $x$. Always check that $x$ lies in the domain.'],
        ['Use the labs.', 'Build relations pair by pair, slide the horizontal line across graphs, and see how the codomain decides whether a function is onto.'],
        ['JEE extras last.', 'Counting relations and functions, composition and inverse. These are labelled JEE in this studio and are not in the CBSE 2025-26 syllabus.']
      ],
      note: 'CBSE 2025-26 names: types of relations (reflexive, symmetric, transitive and equivalence relations), one to one and onto functions. The rationalised book removed binary operations and cut the section on composition of functions and invertible functions down to its definitions and a few examples; the CBSE syllabus does not list it. Topics 6 and 7 here are marked JEE / enrichment.',
      facts: [
        ['(a,a) \\in R \\ \\text{for every } a \\in A', 'Reflexive'],
        ['(a,b) \\in R \\Rightarrow (b,a) \\in R', 'Symmetric'],
        ['(a,b),(b,c) \\in R \\Rightarrow (a,c) \\in R', 'Transitive'],
        ['f(x_1) = f(x_2) \\Rightarrow x_1 = x_2', 'One-one (injective)'],
        ['\\text{range of } f = \\text{codomain}', 'Onto (surjective)'],
        ['2^{n^2}', 'Number of relations on a set of $n$ elements (JEE)']
      ],
      board: ['One MCQ and one proof', 'Expect a 1-mark MCQ or assertion-reason on the type of a relation or function, and a 3 or 5-mark question asking you to show a relation is an equivalence relation or a function is one-one and onto. A case-based question on relations and functions between two small sets is also common.'],
      jee: 'JEE Main asks for counts: how many relations on a small set have a given property, or how many functions are one-one or onto. It also uses composition and inverse with functions from Class 11.'
    },
    T: [
      {
        id: 'rel', icon: '🔗', name: 'Relations, empty and universal',
        idea: 'A relation $R$ from a set $A$ to a set $B$ is a subset of $A \\times B$. When $B = A$ we call it a relation on $A$. Two extreme cases have names. The empty relation holds no pair at all, and the universal relation holds every pair of $A \\times A$. Both are called trivial relations.',
        f: [
          ['R \\subseteq A \\times B', 'Definition of a relation from $A$ to $B$. We write $a\\,R\\,b$ when $(a, b) \\in R$.'],
          ['R = \\phi \\subset A \\times A', 'Empty relation: no element of $A$ is related to any element of $A$.'],
          ['R = A \\times A', 'Universal relation: every element of $A$ is related to every element of $A$.'],
          ['\\text{domain} = \\{a : (a,b) \\in R\\}', 'The first entries of the pairs. The range is the set of second entries.']
        ],
        ex: [
          { q: 'Let $A = \\{1, 2, 3, 4, 5, 6\\}$ and $R = \\{(a, b) : b = a + 2\\}$ on $A$. Write $R$ in roster form and find its domain and range.',
            steps: ['Take each $a$ in $A$ and check whether $a + 2$ is in $A$.', '$a = 1, 2, 3, 4$ give $b = 3, 4, 5, 6$. For $a = 5, 6$ we get $7, 8$, which are not in $A$.', '$R = \\{(1,3), (2,4), (3,5), (4,6)\\}$.', 'Domain is the set of first entries and range is the set of second entries.'],
            ans: '$R = \\{(1,3), (2,4), (3,5), (4,6)\\}$, domain $= \\{1,2,3,4\\}$, range $= \\{3,4,5,6\\}$.' },
          { tag: 'Board 2 marks', q: 'Let $A = \\{1, 2, 3, 4\\}$. Show that $R_1 = \\{(a, b) : a - b = 5\\}$ is the empty relation on $A$ and $R_2 = \\{(a, b) : |a - b| \\le 3\\}$ is the universal relation on $A$.',
            steps: ['For $a, b \\in A$ the largest value of $a - b$ is $4 - 1 = 3$.', 'So $a - b = 5$ is never true. No pair satisfies the rule, hence $R_1 = \\phi$.', 'For $a, b \\in A$ we have $|a - b| \\le 4 - 1 = 3$ always.', 'So every pair $(a, b)$ of $A \\times A$ satisfies the rule, hence $R_2 = A \\times A$.'],
            ans: '$R_1$ is the empty relation and $R_2$ is the universal relation on $A$.' }
        ],
        rules: [
          ['A relation is a set of ordered pairs.', 'Order matters: $(1, 2)$ and $(2, 1)$ are different pairs. A relation that has one need not have the other.'],
          ['The universal relation is an equivalence relation.', 'The empty relation on a non-empty set is symmetric and transitive but not reflexive, so it is not an equivalence relation.'],
          ['Check the rule against the given set.', 'The same rule can give different relations on different sets. $b = a + 2$ on $\\{1,\\dots,6\\}$ has 4 pairs, on $\\mathbb{N}$ it has infinitely many.']
        ],
        hooks: [
          ['Empty = nobody, universal = everybody.', 'Empty relation: nobody is related to anybody. Universal relation: everybody is related to everybody, including themselves.'],
          ['Relation = subset of the product.', 'Any subset of $A \\times A$ counts, even one with no pattern at all.']
        ],
        mist: [
          'Writing a relation as a set of numbers instead of a set of ordered pairs.',
          'Mixing up range and codomain. For a relation from $A$ to $B$ the codomain is $B$. The range is only the second entries that are used.',
          'Saying the empty relation on a non-empty set is reflexive. It has no pair $(a, a)$, so it fails for every $a$.'
        ],
        board: 'A 1-mark MCQ: identify a relation as empty or universal, or write a relation in roster form and state its domain and range.',
        jee: 'The trivial relations appear as options when a question asks which relations on a small set have a given property.',
        sim: 'relcheck'
      },
      {
        id: 'rst', icon: '🔁', name: 'Reflexive, symmetric and transitive relations',
        idea: 'These are three separate tests on a relation $R$ on a set $A$. Reflexive asks whether every element is related to itself. Symmetric asks whether every pair can be turned around. Transitive asks whether two linked pairs always give the direct pair. To prove a test you argue with general elements. To disprove it, one counterexample is enough.',
        f: [
          ['(a,a) \\in R \\ \\text{for every } a \\in A', 'Reflexive. Every element of $A$ must be checked, not just those that appear in $R$.'],
          ['(a,b) \\in R \\Rightarrow (b,a) \\in R', 'Symmetric. Holds for all $a, b \\in A$.'],
          ['(a,b),(b,c) \\in R \\Rightarrow (a,c) \\in R', 'Transitive. Holds for all $a, b, c \\in A$.'],
          ['(a,b) \\in R,\\ (b,a) \\notin R', 'One such pair shows that $R$ is not symmetric.'],
          ['(a,b),(b,c) \\in R,\\ (a,c) \\notin R', 'One such triple shows that $R$ is not transitive.']
        ],
        ex: [
          { q: 'Let $A = \\{1, 2, 3\\}$ and $R = \\{(1,1), (2,2), (3,3), (1,2), (2,3)\\}$. Check whether $R$ is reflexive, symmetric and transitive.',
            steps: ['Reflexive: $(1,1), (2,2), (3,3)$ are all in $R$. So $R$ is reflexive.', 'Symmetric: $(1,2) \\in R$ but $(2,1) \\notin R$. So $R$ is not symmetric.', 'Transitive: $(1,2) \\in R$ and $(2,3) \\in R$ but $(1,3) \\notin R$. So $R$ is not transitive.'],
            ans: '$R$ is reflexive, but neither symmetric nor transitive.' },
          { tag: 'Board 3 marks', q: 'Check whether the relation $R = \\{(a, b) : |a - b| \\le 1\\}$ on the set $\\mathbb{R}$ of real numbers is reflexive, symmetric and transitive.',
            steps: ['Reflexive: for every real $a$, $|a - a| = 0 \\le 1$. So $(a, a) \\in R$ and $R$ is reflexive.', 'Symmetric: let $(a, b) \\in R$. Then $|a - b| \\le 1$.', 'Since $|b - a| = |a - b| \\le 1$, we get $(b, a) \\in R$. So $R$ is symmetric.', 'Transitive: take $a = 0$, $b = 1$, $c = 2$. Then $|0 - 1| = 1 \\le 1$ and $|1 - 2| = 1 \\le 1$.', 'So $(0,1) \\in R$ and $(1,2) \\in R$, but $|0 - 2| = 2 > 1$ gives $(0,2) \\notin R$. So $R$ is not transitive.'],
            ans: '$R$ is reflexive and symmetric but not transitive.' },
          { tag: 'Board 3 marks', q: 'Show that the relation $R = \\{(a, b) : a \\text{ divides } b\\}$ on the set $\\mathbb{N}$ of natural numbers is reflexive and transitive but not symmetric.',
            steps: ['Reflexive: every natural number $a$ divides itself, so $(a, a) \\in R$.', 'Transitive: let $(a, b) \\in R$ and $(b, c) \\in R$. Then $b = ka$ and $c = lb$ for some $k, l \\in \\mathbb{N}$.', 'So $c = l(ka) = (lk)a$, which means $a$ divides $c$. Hence $(a, c) \\in R$.', 'Not symmetric: $2$ divides $4$, so $(2, 4) \\in R$. But $4$ does not divide $2$, so $(4, 2) \\notin R$.'],
            ans: '$R$ is reflexive and transitive but not symmetric.' }
        ],
        rules: [
          ['To prove, use general elements. To disprove, give one counterexample with numbers.', 'A few examples that work never prove a property. The proof must cover every element of the set.'],
          ['Symmetric and transitive are "if ... then" tests.', 'If there is no pair to start from, the test passes. $R = \\{(1,2)\\}$ is transitive, because no two pairs link up.'],
          ['Reflexive needs every $(a, a)$.', '$R = \\{(1,1), (2,2)\\}$ is reflexive on $\\{1, 2\\}$ but not on $\\{1, 2, 3\\}$, because $(3, 3)$ is missing.']
        ],
        hooks: [
          ['Mirror, flip, chain.', 'Reflexive: each element sees itself in the mirror. Symmetric: flip the pair. Transitive: a chain $a \\to b \\to c$ gives the shortcut $a \\to c$.'],
          ['In the grid picture.', 'Reflexive means the whole diagonal is filled. Symmetric means the picture is the same after folding along the diagonal.']
        ],
        mist: [
          'Concluding that $R$ is reflexive because some pairs $(a, a)$ are in $R$. All of them must be.',
          'Calling a relation not transitive because $(a, c)$ is missing when $(a, b)$ and $(b, c)$ are not both present.',
          'Giving a counterexample with numbers that are not in the given set.',
          'Assuming that symmetric and transitive together force reflexive. The empty relation is a counterexample.'
        ],
        board: 'MCQ or assertion-reason on a small relation given in roster form, or a 3-mark question to check the three properties for a rule on $\\mathbb{R}$, $\\mathbb{Z}$ or $\\mathbb{N}$.',
        jee: 'Statement questions on relations defined by inequalities or divisibility, and questions asking for the minimum number of pairs to add to make a relation reflexive, symmetric or transitive.',
        sim: 'relcheck'
      },
      {
        id: 'eq', icon: '🧩', name: 'Equivalence relations and equivalence classes',
        idea: 'A relation that is reflexive, symmetric and transitive is called an equivalence relation. It behaves like "is the same kind as". The set of all elements related to $a$ is the equivalence class $[a]$. The classes split the set into pieces that do not overlap and leave nothing out. This splitting is called a partition.',
        f: [
          ['\\text{reflexive} + \\text{symmetric} + \\text{transitive}', 'All three must hold for $R$ to be an equivalence relation.'],
          ['[a] = \\{x \\in A : (x, a) \\in R\\}', 'The equivalence class of $a$: everything related to $a$.'],
          ['(a,b) \\in R \\iff [a] = [b]', 'Related elements have the same class.'],
          ['[a] \\cap [b] = \\phi \\ \\text{or}\\ [a] = [b]', 'Two classes are either identical or have nothing in common.'],
          ['a \\equiv b \\pmod{n} \\iff n \\mid (a - b)', 'Congruence modulo $n$ on $\\mathbb{Z}$. It has exactly $n$ classes: $[0], [1], \\dots, [n-1]$.']
        ],
        ex: [
          { tag: 'Board 5 marks', q: 'Show that $R = \\{(a, b) : 4 \\text{ divides } a - b\\}$ on the set $\\mathbb{Z}$ of integers is an equivalence relation. Write the equivalence class $[1]$.',
            steps: ['Reflexive: for every $a \\in \\mathbb{Z}$, $a - a = 0 = 4 \\times 0$. So $(a, a) \\in R$.', 'Symmetric: let $(a, b) \\in R$. Then $a - b = 4k$ for some integer $k$.', 'So $b - a = 4(-k)$, which is divisible by 4. Hence $(b, a) \\in R$.', 'Transitive: let $(a, b), (b, c) \\in R$. Then $a - b = 4k$ and $b - c = 4l$ for integers $k, l$.', 'Adding, $a - c = 4(k + l)$, which is divisible by 4. Hence $(a, c) \\in R$.', '$R$ is reflexive, symmetric and transitive, so it is an equivalence relation.', '$[1] = \\{x \\in \\mathbb{Z} : x - 1 = 4k\\} = \\{\\dots, -7, -3, 1, 5, 9, \\dots\\}$.'],
            ans: '$R$ is an equivalence relation and $[1] = \\{4k + 1 : k \\in \\mathbb{Z}\\}$.' },
          { tag: 'Board 5 marks', q: 'On $\\mathbb{N} \\times \\mathbb{N}$ define $(a, b)\\,R\\,(c, d)$ if $a + d = b + c$. Show that $R$ is an equivalence relation and find the equivalence class of $(2, 5)$.',
            steps: ['Reflexive: $a + b = b + a$, so $(a, b)\\,R\\,(a, b)$ for every $(a, b)$.', 'Symmetric: let $(a, b)\\,R\\,(c, d)$. Then $a + d = b + c$, so $c + b = d + a$. Hence $(c, d)\\,R\\,(a, b)$.', 'Transitive: let $(a, b)\\,R\\,(c, d)$ and $(c, d)\\,R\\,(e, f)$. Then $a + d = b + c$ and $c + f = d + e$.', 'Adding, $a + d + c + f = b + c + d + e$, so $a + f = b + e$. Hence $(a, b)\\,R\\,(e, f)$.', 'So $R$ is an equivalence relation.', 'Class of $(2, 5)$: $(x, y)\\,R\\,(2, 5)$ means $x + 5 = y + 2$, that is $y = x + 3$.'],
            ans: '$[(2, 5)] = \\{(x, x + 3) : x \\in \\mathbb{N}\\} = \\{(1,4), (2,5), (3,6), \\dots\\}$.' },
          { tag: 'JEE', q: 'How many equivalence relations are there on the set $A = \\{1, 2, 3\\}$?',
            steps: ['Each equivalence relation matches exactly one partition of $A$ into classes. So count the partitions.', 'Three classes: $\\{1\\}, \\{2\\}, \\{3\\}$. That is 1 partition.', 'Two classes, one pair and one single: $\\{1,2\\},\\{3\\}$ or $\\{1,3\\},\\{2\\}$ or $\\{2,3\\},\\{1\\}$. That is 3 partitions.', 'One class: $\\{1, 2, 3\\}$. That is 1 partition.', 'Total $= 1 + 3 + 1 = 5$.'],
            ans: 'There are $5$ equivalence relations on a set of 3 elements.' }
        ],
        rules: [
          ['Write three labelled parts and a conclusion line.', 'Marks are given per property. A correct idea with no "hence $R$ is an equivalence relation" line can lose the last mark.'],
          ['To find $[a]$, put $a$ in the rule and solve for the other element.', 'On a finite set, list the elements one by one. Do not include numbers outside the given set.'],
          ['The number of classes of "$a - b$ is divisible by $n$" on $\\mathbb{Z}$ is $n$.', 'On a finite set the count can be smaller or the classes can have unequal sizes. Always list them.']
        ],
        hooks: [
          ['RST.', 'Reflexive, Symmetric, Transitive: the three letters in order, the same order you write the proof in.'],
          ['Classes are like sections of a school.', 'Every student is in exactly one section, and two students are related when they are in the same section.']
        ],
        mist: [
          'Proving symmetry or transitivity with particular numbers instead of general $a, b, c$.',
          'Forgetting to say that $k$ and $l$ are integers when writing $a - b = 4k$.',
          'Listing equivalence classes that overlap. If two classes share an element they are the same class.'
        ],
        board: 'The standard 5-mark question: show that a relation on $\\mathbb{Z}$, $\\mathbb{N} \\times \\mathbb{N}$ or a small finite set is an equivalence relation, then write one equivalence class.',
        jee: 'Counting equivalence relations on a small set (through partitions), and statement questions asking which of several relations are equivalence relations.',
        sim: 'modclass', sim2: 'relcheck'
      },
      {
        id: 'inj', icon: '☝️', name: 'One-one (injective) functions',
        idea: 'A function $f : A \\to B$ is one-one if different elements of $A$ always have different images in $B$. No two arrows land on the same element. If two different inputs share an image the function is called many-one. On a graph, a function is one-one exactly when no horizontal line meets the graph more than once.',
        f: [
          ['f(x_1) = f(x_2) \\Rightarrow x_1 = x_2', 'One-one, the form used in proofs. Holds for all $x_1, x_2 \\in A$.'],
          ['x_1 \\ne x_2 \\Rightarrow f(x_1) \\ne f(x_2)', 'The same statement the other way round.'],
          ['x_1 \\ne x_2,\\ f(x_1) = f(x_2)', 'One such pair shows that $f$ is many-one (not one-one).'],
          ['n(A) > n(B) \\Rightarrow f \\text{ is not one-one}', 'For finite sets: a one-one function $A \\to B$ needs $n(A) \\le n(B)$.']
        ],
        ex: [
          { q: 'Show that $f : \\mathbb{R} \\to \\mathbb{R}$ given by $f(x) = 3x - 7$ is one-one.',
            steps: ['Let $x_1, x_2 \\in \\mathbb{R}$ with $f(x_1) = f(x_2)$.', 'Then $3x_1 - 7 = 3x_2 - 7$.', 'So $3x_1 = 3x_2$, which gives $x_1 = x_2$.'],
            ans: '$f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$, so $f$ is one-one.' },
          { q: 'Is $f : \\mathbb{R} \\to \\mathbb{R}$ given by $f(x) = x^2 + 1$ one-one? What changes if the domain is the set $\\mathbb{N}$ of natural numbers?',
            steps: ['On $\\mathbb{R}$: $f(1) = 2$ and $f(-1) = 2$, but $1 \\ne -1$.', 'So two different inputs have the same image, and $f$ is not one-one on $\\mathbb{R}$.', 'On $\\mathbb{N}$: let $f(x_1) = f(x_2)$. Then $x_1^2 + 1 = x_2^2 + 1$, so $x_1^2 = x_2^2$.', 'So $x_1 = \\pm x_2$. Since $x_1, x_2$ are natural numbers, both are positive and $x_1 = x_2$.'],
            ans: '$f$ is many-one on $\\mathbb{R}$ but one-one on $\\mathbb{N}$. The domain decides.' },
          { tag: 'Board 3 marks', q: 'Show that $f : \\mathbb{R} - \\{2\\} \\to \\mathbb{R}$ given by $f(x) = \\dfrac{x + 1}{x - 2}$ is one-one.',
            steps: ['Let $x_1, x_2 \\in \\mathbb{R} - \\{2\\}$ with $f(x_1) = f(x_2)$.', '$\\dfrac{x_1 + 1}{x_1 - 2} = \\dfrac{x_2 + 1}{x_2 - 2}$', 'Cross multiply: $(x_1 + 1)(x_2 - 2) = (x_2 + 1)(x_1 - 2)$.', '$x_1x_2 - 2x_1 + x_2 - 2 = x_1x_2 - 2x_2 + x_1 - 2$', '$-3x_1 = -3x_2$, so $x_1 = x_2$.'],
            ans: '$f$ is one-one.' }
        ],
        rules: [
          ['Start every one-one proof with "let $f(x_1) = f(x_2)$".', 'When you reach $x_1^2 = x_2^2$ or $|x_1| = |x_2|$ you cannot cancel. Use the domain to decide, or give a counterexample.'],
          ['Horizontal line test.', 'It needs the graph over the given domain only. $y = x^2$ fails on $\\mathbb{R}$ but passes on $[0, \\infty)$.'],
          ['A strictly increasing or strictly decreasing function is one-one.', 'The converse is false for functions with breaks: $y = \\dfrac{1}{x}$ is one-one but is not decreasing on its whole domain.']
        ],
        hooks: [
          ['One-one: one input for one output.', 'Each element of the codomain receives at most one arrow.'],
          ['Many-one: many inputs, one output.', 'Like $x^2$, where $3$ and $-3$ both give $9$.']
        ],
        mist: [
          'Starting from $x_1 = x_2$ and deriving $f(x_1) = f(x_2)$. That is true for every function and proves nothing.',
          'Writing $x_1^2 = x_2^2 \\Rightarrow x_1 = x_2$ without looking at the domain.',
          'Ignoring the given domain and testing the function on all real numbers.'
        ],
        board: 'Show that a linear or rational function is one-one (part of a 3 or 5-mark question), or an MCQ on whether a function on a small set or on $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{R}$ is one-one.',
        jee: 'One-one tests using monotonicity (the sign of the derivative) and counting one-one functions between finite sets.',
        sim: 'hline', sim2: 'arrows'
      },
      {
        id: 'onto', icon: '🎯', name: 'Onto (surjective) and bijective functions',
        idea: 'A function $f : A \\to B$ is onto if every element of $B$ is the image of at least one element of $A$. In short, the range fills the whole codomain. A function that is both one-one and onto is called bijective. Whether a function is onto depends on the codomain you are given, so the same formula can be onto for one codomain and not onto for another.',
        f: [
          ['\\text{for every } y \\in B,\\ y = f(x) \\text{ for some } x \\in A', 'Onto. Every element of the codomain has a pre-image.'],
          ['\\text{range of } f = B', 'The quick test for onto.'],
          ['\\text{one-one} + \\text{onto} = \\text{bijective}', 'Each element of $B$ receives exactly one arrow.'],
          ['n(A) < n(B) \\Rightarrow f \\text{ is not onto}', 'For finite sets: an onto function $A \\to B$ needs $n(A) \\ge n(B)$.'],
          ['n(A) = n(B):\\ \\text{one-one} \\iff \\text{onto}', 'For finite sets of the same size, proving one of the two is enough. This fails for infinite sets.']
        ],
        ex: [
          { q: 'Show that $f : \\mathbb{R} \\to \\mathbb{R}$ given by $f(x) = 3x - 7$ is onto.',
            steps: ['Let $y$ be any element of the codomain $\\mathbb{R}$. We need $x$ with $f(x) = y$.', '$3x - 7 = y$ gives $x = \\dfrac{y + 7}{3}$.', 'This $x$ is a real number, so it lies in the domain.', 'Check: $f\\left(\\dfrac{y + 7}{3}\\right) = 3 \\cdot \\dfrac{y + 7}{3} - 7 = y$.'],
            ans: 'Every $y \\in \\mathbb{R}$ has a pre-image, so $f$ is onto.' },
          { tag: 'Board 2 marks', q: 'Show that $f : \\mathbb{N} \\to \\mathbb{N}$ given by $f(x) = 2x$ is one-one but not onto.',
            steps: ['One-one: let $f(x_1) = f(x_2)$. Then $2x_1 = 2x_2$, so $x_1 = x_2$.', 'Not onto: take $1$ in the codomain $\\mathbb{N}$.', '$2x = 1$ gives $x = \\dfrac{1}{2}$, which is not a natural number.', 'So $1$ has no pre-image in $\\mathbb{N}$. The range is only the even natural numbers.'],
            ans: '$f$ is one-one but not onto.' },
          { tag: 'Board 5 marks', q: 'Let $A = \\mathbb{R} - \\{2\\}$ and $B = \\mathbb{R} - \\{1\\}$. Show that $f : A \\to B$ given by $f(x) = \\dfrac{x + 1}{x - 2}$ is bijective.',
            steps: ['One-one: let $f(x_1) = f(x_2)$. Then $(x_1 + 1)(x_2 - 2) = (x_2 + 1)(x_1 - 2)$.', 'Expanding and cancelling gives $-3x_1 = -3x_2$, so $x_1 = x_2$. Hence $f$ is one-one.', 'Onto: let $y \\in B$, so $y \\ne 1$. Put $y = \\dfrac{x + 1}{x - 2}$.', '$xy - 2y = x + 1$, so $x(y - 1) = 2y + 1$ and $x = \\dfrac{2y + 1}{y - 1}$, which is real because $y \\ne 1$.', 'Is $x \\in A$? If $x = 2$ then $2y + 1 = 2y - 2$, that is $1 = -2$, which is false. So $x \\ne 2$.', 'So every $y \\in B$ has the pre-image $x = \\dfrac{2y + 1}{y - 1}$ in $A$. Hence $f$ is onto.'],
            ans: '$f$ is one-one and onto, so it is bijective.' }
        ],
        rules: [
          ['For onto, start from $y$ in the codomain and solve $f(x) = y$ for $x$.', 'Finding $x$ is not enough. You must show that this $x$ belongs to the domain.'],
          ['To show not onto, name one element of the codomain with no pre-image.', 'The element must be in the codomain. For $f : \\mathbb{N} \\to \\mathbb{N}$ you cannot use $0$ or a negative number.'],
          ['Shrinking the codomain to the range makes any function onto.', 'It does not make it one-one. For that you restrict the domain.']
        ],
        hooks: [
          ['Onto: nobody in $B$ is left out.', 'Every element of the codomain receives at least one arrow.'],
          ['Bijective: a perfect pairing.', 'Every element of $A$ has one partner in $B$ and no partner is shared or left over.']
        ],
        mist: [
          'Saying "range is $\\mathbb{R}$" without solving for $x$ or giving a reason.',
          'Forgetting the last check that the pre-image lies in the domain (for example $x \\ne 2$ above).',
          'Deciding onto from the formula alone and ignoring the codomain written in the question.',
          'Using "one-one implies onto" for infinite sets. $f(x) = 2x$ on $\\mathbb{N}$ is one-one but not onto.'
        ],
        board: 'A 3 or 5-mark question: show that a function is one-one and onto, or one-one but not onto. Case-based questions use functions between two small finite sets.',
        jee: 'Finding the range of a function to decide onto, choosing the codomain that makes a function onto, and counting onto functions.',
        sim: 'arrows', sim2: 'hline'
      },
      {
        id: 'cnt', icon: '🔢', name: 'Counting relations and functions (JEE)',
        idea: '<b>JEE, beyond CBSE 2025-26.</b> A relation on a set of $n$ elements is a choice, for each of the $n^2$ ordered pairs, to keep it or drop it. Conditions such as reflexive or symmetric fix some of these choices and leave the rest free. A function from a set of $m$ elements to a set of $n$ elements is a choice of image for each of the $m$ elements. The formulas below only count these choices.',
        f: [
          ['2^{n^2}', 'Number of relations on a set of $n$ elements: each of the $n^2$ pairs is in or out.'],
          ['2^{n^2 - n}', 'Reflexive relations: the $n$ diagonal pairs are forced in, the other $n^2 - n$ are free.'],
          ['2^{n(n+1)/2}', 'Symmetric relations: $n$ diagonal pairs are free and the other pairs go in or out as $\\dfrac{n(n-1)}{2}$ mirror couples.'],
          ['2^{n(n-1)/2}', 'Relations that are both reflexive and symmetric.'],
          ['n^m', 'Functions from $A$ to $B$ with $n(A) = m$, $n(B) = n$: each of $m$ elements has $n$ choices.'],
          ['\\dfrac{n!}{(n-m)!}\\ (m \\le n)', 'One-one functions: $n(n-1)\\cdots(n-m+1)$. The count is $0$ if $m > n$. With $m = n$ it gives $n!$ bijections.'],
          ['\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n-k)^m', 'Onto functions (for $m \\ge n$): all functions minus those that miss at least one element. The count is $0$ if $m < n$.']
        ],
        ex: [
          { tag: 'JEE', q: 'For $A = \\{1, 2, 3\\}$ find the number of relations on $A$, and how many of them are reflexive, symmetric, and both reflexive and symmetric.',
            steps: ['$A \\times A$ has $3^2 = 9$ ordered pairs, so there are $2^9 = 512$ relations.', 'Reflexive: $(1,1), (2,2), (3,3)$ must be in. The other $9 - 3 = 6$ pairs are free, giving $2^6 = 64$.', 'Symmetric: 3 diagonal pairs are free, and the 6 other pairs form 3 mirror couples. That is $3 + 3 = 6$ free choices, giving $2^6 = 64$.', 'Both: the diagonal is forced and only the 3 mirror couples are free, giving $2^3 = 8$.'],
            ans: '$512$ relations, $64$ reflexive, $64$ symmetric, $8$ reflexive and symmetric.' },
          { tag: 'JEE', q: 'Let $n(A) = 4$ and $n(B) = 3$. Find the number of functions, one-one functions and onto functions from $A$ to $B$.',
            steps: ['Functions: each of the 4 elements of $A$ has 3 choices, so $3^4 = 81$.', 'One-one: $n(A) > n(B)$, so two elements of $A$ must share an image. The count is $0$.', 'Onto: $3^4 - \\binom{3}{1}2^4 + \\binom{3}{2}1^4 - \\binom{3}{3}0^4$', '$= 81 - 3 \\times 16 + 3 \\times 1 - 0 = 81 - 48 + 3 = 36$.'],
            ans: '$81$ functions, $0$ one-one functions, $36$ onto functions.' },
          { tag: 'JEE', q: 'Find the number of relations on $\\{1, 2, 3\\}$ that contain $(1,2)$ and $(2,3)$ and are reflexive and transitive but not symmetric.',
            steps: ['Reflexive forces $(1,1), (2,2), (3,3)$. Transitive with $(1,2), (2,3)$ forces $(1,3)$. Call this 6-pair relation $R_0$.', '$R_0$ is transitive and not symmetric, so it counts. The pairs still missing are $(2,1), (3,2), (3,1)$.', 'Add $(2,1)$ only: still transitive and not symmetric. Add $(3,2)$ only: still transitive and not symmetric.', 'Add $(3,1)$: with $(1,2)$ it forces $(3,2)$, and with $(2,3)$ it forces $(2,1)$. So all three come in.', 'Add $(2,1)$ and $(3,2)$ together: they force $(3,1)$. Again all three come in.', 'With all three added the relation is universal, which is symmetric, so it is rejected.'],
            ans: 'There are $3$ such relations: $R_0$, $R_0 \\cup \\{(2,1)\\}$ and $R_0 \\cup \\{(3,2)\\}$.' }
        ],
        rules: [
          ['Count free choices, then raise 2 to that number.', 'This works for reflexive and symmetric. There is no simple formula for the number of transitive relations: list cases.'],
          ['In $n^m$ the codomain size is the base.', 'Many students write $m^n$. Think: each element of the domain chooses an image.'],
          ['Onto count: subtract functions that miss an element.', 'Use the alternating signs. For $n = 2$ it is simply $2^m - 2$.']
        ],
        hooks: [
          ['Each pair is a switch.', '$n^2$ switches, each on or off, gives $2^{n^2}$ relations. Reflexive glues $n$ switches on.'],
          ['Images are chosen by the domain.', 'Number of functions $=$ (choices per element) to the power (number of elements choosing) $= n^m$.']
        ],
        mist: [
          'Writing the number of relations as $n^2$ or $2^n$ instead of $2^{n^2}$.',
          'Counting symmetric relations as $2^{n(n-1)/2}$ and forgetting that the diagonal pairs are also free.',
          'Giving a positive count for one-one functions when $m > n$, or for onto functions when $m < n$.'
        ],
        board: 'Not in the CBSE 2025-26 syllabus as a topic. An MCQ may still ask for the number of one-one functions or bijections between two very small sets, which you can list.',
        jee: 'Direct counts of relations with given properties, and one-one or onto functions with extra conditions, appear regularly as numerical-answer questions.',
        sim: 'count'
      },
      {
        id: 'comp', icon: '🔄', name: 'Composition and inverse of a function (JEE)',
        idea: '<b>JEE / enrichment, beyond CBSE 2025-26.</b> The rationalised book keeps only a short version of this section (the definitions and a few examples) and the CBSE 2025-26 syllabus does not list it, but JEE Main uses it. The composite $g \\circ f$ means apply $f$ first and then $g$. A function $f : A \\to B$ has an inverse $f^{-1} : B \\to A$ exactly when it is bijective. The inverse undoes $f$, and you find it by solving $y = f(x)$ for $x$.',
        f: [
          ['(g \\circ f)(x) = g(f(x))', 'Composition: $f$ acts first. Needs the range of $f$ to lie in the domain of $g$.'],
          ['g \\circ f \\ne f \\circ g \\ \\text{in general}', 'Order matters.'],
          ['h \\circ (g \\circ f) = (h \\circ g) \\circ f', 'Composition is associative.'],
          ['f \\text{ invertible} \\iff f \\text{ bijective}', 'The test for an inverse to exist.'],
          ['f^{-1}(f(x)) = x,\\quad f(f^{-1}(y)) = y', 'What the inverse does. Use it to check your answer.'],
          ['(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}', 'Inverse of a composite: reverse the order.']
        ],
        ex: [
          { tag: 'JEE', q: 'Let $f(x) = 2x + 3$ and $g(x) = x^2$ on $\\mathbb{R}$. Find $g \\circ f$ and $f \\circ g$, and their values at $x = 1$.',
            steps: ['$(g \\circ f)(x) = g(2x + 3) = (2x + 3)^2$.', '$(f \\circ g)(x) = f(x^2) = 2x^2 + 3$.', 'At $x = 1$: $(g \\circ f)(1) = 5^2 = 25$ and $(f \\circ g)(1) = 2 + 3 = 5$.'],
            ans: '$g \\circ f = (2x + 3)^2$ and $f \\circ g = 2x^2 + 3$. They are different: $25 \\ne 5$ at $x = 1$.' },
          { tag: 'JEE', q: 'Show that $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = 4x + 3$ is invertible and find $f^{-1}$.',
            steps: ['One-one: $4x_1 + 3 = 4x_2 + 3 \\Rightarrow x_1 = x_2$.', 'Onto: for $y \\in \\mathbb{R}$, $4x + 3 = y$ gives $x = \\dfrac{y - 3}{4} \\in \\mathbb{R}$.', 'So $f$ is bijective and hence invertible, with $f^{-1}(y) = \\dfrac{y - 3}{4}$.', 'Check: $f^{-1}(f(x)) = \\dfrac{(4x + 3) - 3}{4} = x$.'],
            ans: '$f^{-1}(x) = \\dfrac{x - 3}{4}$.' },
          { tag: 'JEE', q: 'For the bijection $f : \\mathbb{R} - \\{2\\} \\to \\mathbb{R} - \\{1\\}$, $f(x) = \\dfrac{x + 1}{x - 2}$, find $f^{-1}$ and verify it at $x = 3$.',
            steps: ['Put $y = \\dfrac{x + 1}{x - 2}$. Then $xy - 2y = x + 1$.', '$x(y - 1) = 2y + 1$, so $x = \\dfrac{2y + 1}{y - 1}$.', 'So $f^{-1}(y) = \\dfrac{2y + 1}{y - 1}$ for $y \\ne 1$.', 'Verify: $f(3) = \\dfrac{4}{1} = 4$ and $f^{-1}(4) = \\dfrac{9}{3} = 3$.'],
            ans: '$f^{-1}(x) = \\dfrac{2x + 1}{x - 1}$, with domain $\\mathbb{R} - \\{1\\}$.' }
        ],
        rules: [
          ['Read $g \\circ f$ from right to left.', '$f$ is applied first even though $g$ is written first.'],
          ['To find $f^{-1}$: write $y = f(x)$, solve for $x$, then rename.', 'If solving gives two values of $x$ (as with $x^2$), the function is not one-one on that domain and has no inverse there.'],
          ['$f^{-1}$ is not $\\dfrac{1}{f}$.', '$\\sin^{-1}x$ is the inverse function of a restricted sine, not $\\dfrac{1}{\\sin x}$. This is the bridge to Chapter 2.']
        ],
        hooks: [
          ['Socks and shoes.', 'Put on socks ($f$) then shoes ($g$). To undo, remove shoes first: $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.'],
          ['Inverse swaps the roles.', 'Domain and range exchange, and the graph of $f^{-1}$ is the mirror image of the graph of $f$ in the line $y = x$.']
        ],
        mist: [
          'Computing $f \\circ g$ when $g \\circ f$ is asked.',
          'Writing an inverse for a function that is not bijective on the given sets.',
          'Forgetting to state the domain of $f^{-1}$, which is the codomain of $f$.'
        ],
        board: 'Not in the CBSE 2025-26 syllabus. You still need the idea of an inverse function to understand Chapter 2 (Inverse Trigonometric Functions).',
        jee: 'Composites such as $f(f(x))$, finding $f^{-1}$ of rational, exponential and quadratic functions on restricted domains, and solving $f(x) = f^{-1}(x)$.',
        sim: 'hline'
      }
    ],
    SIMS: [
      { id: 'relcheck', icon: '🧮', title: 'Relation checker on {1, 2, 3, 4}', desc: 'Switch ordered pairs on and off and see which of the three tests the relation passes, with the failing pair named.' },
      { id: 'modclass', icon: '🎨', title: 'Equivalence classes of a ≡ b (mod n)', desc: 'Change $n$ and watch the numbers 0 to 11 fall into coloured classes.' },
      { id: 'arrows', icon: '🏹', title: 'Arrow-diagram function tester', desc: 'Pick a preset or change the image of each element and test the function for one-one and onto.' },
      { id: 'hline', icon: '📈', title: 'Horizontal line test', desc: 'Move the line $y = k$ across a graph, count the intersections, then restrict the domain and codomain.' },
      { id: 'count', icon: '🔢', title: 'Counting relations and functions (JEE)', desc: 'Choose the sizes of the sets and see each counting formula with the numbers substituted.' }
    ],
    S: { rc: [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1], mn: 3, ma: 7, mb: 1, na: 3, nb: 4, fm: [0, 1, 3], hf: 'sq', hk: 1, hd: 'all', cmode: 'rel', cn: 3, cm: 4, ck: 3 },
    SIM: SIM,
    sheet: [
      { title: 'Standard relations and their properties', head: ['Relation', 'Reflexive', 'Symmetric', 'Transitive'],
        rows: [
          ['$a \\le b$ on $\\mathbb{R}$', 'Yes', 'No', 'Yes'],
          ['$a < b$ on $\\mathbb{R}$', 'No', 'No', 'Yes'],
          ['$a \\ne b$ on a set with two or more elements', 'No', 'Yes', 'No'],
          ['$a$ divides $b$ on $\\mathbb{N}$', 'Yes', 'No', 'Yes'],
          ['$|a - b| \\le 1$ on $\\mathbb{R}$', 'Yes', 'Yes', 'No'],
          ['$n$ divides $a - b$ on $\\mathbb{Z}$', 'Yes', 'Yes', 'Yes'],
          ['"is perpendicular to" on lines in a plane', 'No', 'Yes', 'No'],
          ['"is similar to" on triangles', 'Yes', 'Yes', 'Yes'],
          ['Empty relation on a non-empty set', 'No', 'Yes', 'Yes'],
          ['Universal relation', 'Yes', 'Yes', 'Yes']
        ], note: 'A relation with three Yes entries is an equivalence relation.' },
      { title: 'Common functions: one-one and onto', head: ['Function', 'One-one?', 'Onto?', 'Reason'],
        rows: [
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = ax + b$, $a \\ne 0$', 'Yes', 'Yes', 'Solve $y = ax + b$ for a unique real $x$.'],
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$', 'No', 'No', '$f(1) = f(-1)$. Range is $[0, \\infty)$.'],
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^3$', 'Yes', 'Yes', 'Every real number has exactly one real cube root.'],
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = |x|$', 'No', 'No', '$f(1) = f(-1)$. Negative numbers have no pre-image.'],
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = [x]$ (greatest integer)', 'No', 'No', '$f(1.2) = f(1.5) = 1$. Range is $\\mathbb{Z}$.'],
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\sin x$', 'No', 'No', '$\\sin 0 = \\sin \\pi$. Range is $[-1, 1]$.'],
          ['$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = e^x$', 'Yes', 'No', 'Strictly increasing. Range is $(0, \\infty)$.'],
          ['$f : \\mathbb{N} \\to \\mathbb{N}$, $f(x) = 2x$', 'Yes', 'No', 'Odd numbers have no pre-image.']
        ] },
      { title: 'Counting on a set of n elements (JEE)', head: ['$n$', 'Relations $2^{n^2}$', 'Reflexive $2^{n^2-n}$', 'Symmetric $2^{n(n+1)/2}$', 'Equivalence relations'],
        rows: [['1', '2', '1', '2', '1'], ['2', '16', '4', '8', '2'], ['3', '512', '64', '64', '5'], ['4', '65536', '4096', '1024', '15']],
        note: 'The number of equivalence relations equals the number of partitions of the set (1, 2, 5, 15, ...). It has no simple closed formula: count partitions.' }
    ],
    exam: {
      lead: 'This is a definitions chapter: marks come from writing the right definition, a general argument for each property, and a clear conclusion line.',
      memory: [
        'The definitions of reflexive, symmetric and transitive relations in symbols.',
        'The definition of an equivalence relation and of the equivalence class $[a]$.',
        'One-one: $f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$. Onto: every $y$ in the codomain has a pre-image in the domain.',
        'A standard counterexample for each property, such as $(1,2) \\in R$ but $(2,1) \\notin R$.',
        'Which common functions on $\\mathbb{R}$ are one-one or onto: $x^2$, $x^3$, $|x|$, $[x]$, $\\sin x$, $e^x$.',
        'JEE: $2^{n^2}$ relations, $2^{n^2-n}$ reflexive, $2^{n(n+1)/2}$ symmetric, $n^m$ functions, $n!$ bijections.'
      ],
      board: [
        'Label the three parts Reflexive, Symmetric, Transitive and end with "Hence $R$ is an equivalence relation".',
        'Begin each part with "Let $(a, b) \\in R$" or "Let $f(x_1) = f(x_2)$". The examiner looks for this opening line.',
        'To disprove a property, give one counterexample with actual numbers from the given set and state which pair is missing.',
        'In an onto proof, after solving for $x$, write one line showing that $x$ lies in the domain.',
        'In MCQs on small sets, check reflexive first (look for every $(a, a)$). It removes options fastest.',
        'State the domain and codomain when you conclude. "One-one but not onto as a function from $\\mathbb{N}$ to $\\mathbb{N}$" is a complete answer.'
      ],
      jee: [
        'For counting questions, think of the $n \\times n$ grid of pairs: diagonal cells, and mirror couples above and below it.',
        'Count equivalence relations through partitions of the set.',
        'For onto functions with small numbers, use inclusion-exclusion or split by how many elements share an image.',
        'A function with a derivative of one sign on an interval is one-one there. Use it to save time.',
        'To find the largest domain or the right codomain that makes $f$ bijective, sketch the graph and use the horizontal line test.'
      ],
      plan: [
        ['Days 1 to 2', 'Topics 1 to 3. Use the relation checker until you can predict all three verdicts before the lab shows them. Write two full equivalence proofs by hand.'],
        ['Days 3 to 4', 'Topics 4 and 5. Do the NCERT exercise on one-one and onto, writing every proof with its opening line. Use the horizontal line test lab on each graph.'],
        ['Day 5', 'Past-paper questions from the Past papers tab under time: 1 MCQ in a minute, a 5-mark proof in 8 minutes.'],
        ['Day 6 (JEE)', 'Topics 6 and 7: counting, composition and inverse. Check every count in the counting lab.']
      ]
    }
  });
})();
