/* Maths Studio (Class 11): Chapter 14, Probability. Content and labs; drawn by maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function d3(x) { var v = +(+x).toFixed(4); if (v === 0) v = 0; return String(v); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  var SIM = {}, BR = '<div style="height:9px"></div>';
  /* KaTeX keeps a hidden MathML copy with position:absolute; without a positioned .katex it can sit beyond a scrolling table and widen the page on phones */
  if (!document.getElementById('m11-katex-fix')) { var st = document.createElement('style'); st.id = 'm11-katex-fix'; st.textContent = '#oc .katex{position:relative}'; document.head.appendChild(st); }
  function fr(n, d) { var r = H.frac(n, d); return '\\dfrac{' + n + '}{' + d + '}' + (r === '\\dfrac{' + n + '}{' + d + '}' ? '' : ' = ' + r); }
  function setTex(a) { return a.length ? '\\{' + a.join(', ') + '\\}' : '\\phi'; }

  /* ---- Lab 1: sample spaces of coins and dice ---- */
  function prod(a, b) { var r = []; a.forEach(function (x) { b.forEach(function (y) { r.push(x.concat([y])); }); }); return r; }
  var COIN = ['H', 'T'], DIE = [1, 2, 3, 4, 5, 6];
  var CEV = [['h1', 'at least one head', function (o) { return o.indexOf('H') > -1; }], ['hx', 'exactly one head', function (o) { return o.filter(function (c) { return c === 'H'; }).length === 1; }],
    ['h0', 'no head', function (o) { return o.indexOf('H') < 0; }], ['same', 'all faces the same', function (o) { return o.every(function (c) { return c === o[0]; }); }]];
  var MODES = {
    c1: { name: 'one coin', how: '2', set: [COIN], ev: CEV },
    c2: { name: 'two coins', how: '2 \\times 2 = 4', set: [COIN, COIN], ev: CEV },
    c3: { name: 'three coins', how: '2 \\times 2 \\times 2 = 8', set: [COIN, COIN, COIN], ev: CEV },
    d1: { name: 'one die', how: '6', set: [DIE], ev: [['even', 'an even number', function (o) { return o[0] % 2 === 0; }], ['prime', 'a prime number', function (o) { return [2, 3, 5].indexOf(o[0]) > -1; }],
      ['gt4', 'a number greater than 4', function (o) { return o[0] > 4; }], ['gt6', 'a number greater than 6', function (o) { return o[0] > 6; }], ['lt7', 'a number less than 7', function (o) { return o[0] < 7; }]] },
    d2: { name: 'two dice', how: '6 \\times 6 = 36', set: [DIE, DIE], ev: [['sum7', 'sum is 7', function (o) { return o[0] + o[1] === 7; }], ['dbl', 'a doublet', function (o) { return o[0] === o[1]; }],
      ['sum10', 'sum is 10 or more', function (o) { return o[0] + o[1] >= 10; }], ['six', 'at least one six', function (o) { return o[0] === 6 || o[1] === 6; }]] },
    cd: { name: 'a coin and a die', how: '2 \\times 6 = 12', set: [COIN, DIE], ev: [['hev', 'a head and an even number', function (o) { return o[0] === 'H' && o[1] % 2 === 0; }],
      ['hor6', 'a head or a six', function (o) { return o[0] === 'H' || o[1] === 6; }], ['tpr', 'a tail and a prime number', function (o) { return o[0] === 'T' && [2, 3, 5].indexOf(o[1]) > -1; }]] }
  };
  function spaceData() {
    var M = MODES[S.sp] || MODES.c2, out = [[]], ev = M.ev.filter(function (e) { return e[0] === S.sev; })[0] || M.ev[0];
    M.set.forEach(function (s) { out = prod(out, s); });
    return { M: M, all: out, ev: ev, name: function (o) { return S.sp === 'd2' ? '(' + o.join(',') + ')' : o.join(''); } };
  }
  SIM.space = {
    html: function () {
      var D = spaceData();
      return '<p class="oc-small" style="margin:0 0 4px"><b>Experiment</b></p><div class="oc-ctl">' + H.pills('sp', [['c1', 'One coin'], ['c2', 'Two coins'], ['c3', 'Three coins'], ['d1', 'One die'], ['d2', 'Two dice'], ['cd', 'Coin and die']]) + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Event $E$</b></p><div class="oc-ctl">' + H.pills('sev', D.M.ev.map(function (e) { return [e[0], e[1]]; }), D.ev[0], 'or') + '</div>' +
        H.canvas('space-cv', S.sp === 'd2' ? 300 : 170) + '<div class="oc-out" id="space-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('space-cv'); if (!C) return; var g = C.g, D = spaceData(), n = D.all.length, i;
      var cols = S.sp === 'd2' || S.sp === 'cd' || S.sp === 'd1' ? 6 : Math.min(n, 4), rows = Math.ceil(n / cols);
      var cw = Math.min((C.w - 20) / cols, S.sp === 'd2' ? 80 : 90), ch = Math.min((C.h - 34) / rows, S.sp === 'd2' ? 42 : 56), x0 = (C.w - cw * cols) / 2, y0 = 8, nE = 0, inE = [];
      for (i = 0; i < n; i++) {
        var o = D.all[i], e = D.ev[2](o), x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * ch; if (e) { nE++; inE.push(D.name(o)); }
        g.fillStyle = e ? OR : '#eef1f7'; g.fillRect(x + 2, y + 2, cw - 4, ch - 4);
        H.lab(g, D.name(o), x + cw / 2, y + ch / 2 + 4, e ? '#fff' : NAVY, 'center', (cw < 50 ? 'bold 10px' : 'bold 13px') + ' sans-serif');
      }
      H.labIn(g, 'Orange: outcomes in E (' + nE + ' of ' + n + ')', C.w / 2, C.h - 8, GREY, 'center', '11px sans-serif', C.w);
      var kind = nE === 0 ? '<b>$E = \\phi$, the impossible event:</b> no outcome gives it, so $P(E) = 0$.' : nE === n ? '<b>$E = S$, the sure event:</b> every outcome gives it, so $P(E) = 1$.' :
        nE === 1 ? '<b>A simple event:</b> it has exactly one sample point.' : '<b>A compound event:</b> it has more than one sample point.';
      out('space-out', H.rich('<b>Experiment:</b> toss or throw ' + D.M.name + '. By the multiplication principle, $n(S) = ' + D.M.how + '$.') + BR +
        (n <= 12 ? H.rich('Sample space (recap): $S = ' + setTex(D.all.map(D.name)) + '$.') + BR : '') +
        H.rich('<b>$E$:</b> ' + D.ev[1] + '. ' + (nE <= 12 ? '$E = ' + setTex(inE) + '$, so ' : '') + '$n(E) = ' + nE + '$.') + BR +
        H.tex('P(E) = \\dfrac{n(E)}{n(S)} = ' + fr(nE, n)) + BR + H.rich(kind) +
        (S.sp === 'cd' ? BR + H.rich('All 12 outcomes here are equally likely because the coin and the die are both fair and both are always used.') : ''));
    }
  };

  /* ---- Lab 2: algebra of events on one die ---- */
  var DS = { even: ['even', [2, 4, 6]], odd: ['odd', [1, 3, 5]], prime: ['prime', [2, 3, 5]], gt3: ['greater than 3', [4, 5, 6]], m3: ['multiple of 3', [3, 6]], le2: ['at most 2', [1, 2]] };
  var DSP = Object.keys(DS).map(function (k) { return [k, DS[k][0]]; });
  var OPS = { union: ['$A \\cup B$ (A or B)', ['oA', 'AB', 'oB'], 'A \\cup B'], inter: ['$A \\cap B$ (A and B)', ['AB'], 'A \\cap B'], comp: ['$A^{\\prime}$ (not A)', ['oB', 'out'], 'A^{\\prime}'],
    diff: ['$A - B$ (A but not B)', ['oA'], 'A - B'], nei: ['$A^{\\prime} \\cap B^{\\prime}$ (neither)', ['out'], 'A^{\\prime} \\cap B^{\\prime}'], one: ['exactly one of $A$, $B$', ['oA', 'oB'], '(A - B) \\cup (B - A)'] };
  function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); }
  /* draws a two-circle Venn diagram; sh: regions to shade; labels: {oA, AB, oB, out}: arrays of strings */
  function venn(C, sh, labels, names) {
    var g = C.g, W = C.w, Hh = C.h, r = Math.min(Hh * 0.36, W * 0.21), cy = Hh / 2 + 4, ax = W / 2 - r * 0.62, bx = W / 2 + r * 0.62, has = function (k) { return sh.indexOf(k) > -1; }, FILL = 'rgba(255,107,10,.45)';
    g.fillStyle = has('out') ? FILL : '#fff'; g.fillRect(8, 8, W - 16, Hh - 16);
    g.fillStyle = '#fff'; circ(g, ax, cy, r); g.fill(); circ(g, bx, cy, r); g.fill();
    g.fillStyle = FILL;
    if (has('oA')) { g.save(); circ(g, ax, cy, r); g.clip(); g.beginPath(); g.arc(ax, cy, r, 0, 2 * Math.PI); g.moveTo(bx + r, cy); g.arc(bx, cy, r, 0, 2 * Math.PI); g.fill('evenodd'); g.restore(); }
    if (has('oB')) { g.save(); circ(g, bx, cy, r); g.clip(); g.beginPath(); g.arc(bx, cy, r, 0, 2 * Math.PI); g.moveTo(ax + r, cy); g.arc(ax, cy, r, 0, 2 * Math.PI); g.fill('evenodd'); g.restore(); }
    if (has('AB')) { g.save(); circ(g, ax, cy, r); g.clip(); circ(g, bx, cy, r); g.fill(); g.restore(); }
    g.strokeStyle = INK; g.lineWidth = 1.4; g.strokeRect(8, 8, W - 16, Hh - 16); g.strokeStyle = NAVY; g.lineWidth = 2; circ(g, ax, cy, r); g.stroke(); g.strokeStyle = GREEN; circ(g, bx, cy, r); g.stroke();
    H.lab(g, 'S', 16, 24, INK, 'left', 'bold 13px sans-serif');
    H.lab(g, names[0], ax - r * 0.7, cy - r * 0.8, NAVY, 'center', 'bold 14px sans-serif'); H.lab(g, names[1], bx + r * 0.7, cy - r * 0.8, GREEN, 'center', 'bold 14px sans-serif');
    var put = function (arr, x, y, fnt) { arr.forEach(function (s, i) { H.labIn(g, s, x, y + (i - (arr.length - 1) / 2) * 18 + 4, INK, 'center', fnt, W); }); };
    var big = r > 70 ? 'bold 14px sans-serif' : 'bold 12px sans-serif';
    put(labels.oA, ax - r * 0.48, cy, big); put(labels.AB, (ax + bx) / 2, cy, big); put(labels.oB, bx + r * 0.48, cy, big);
    if (labels.out.length) H.labIn(g, labels.out.join('   '), W - 20, Hh - 18, INK, 'right', big, W);
  }
  SIM.alg = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px"><b>Event A</b>: the number on the die is</p><div class="oc-ctl">' + H.pills('aA', DSP) + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Event B</b>: the number on the die is</p><div class="oc-ctl">' + H.pills('aB', DSP, undefined, 'or') + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Combined event</b></p><div class="oc-ctl">' + H.pills('aop', Object.keys(OPS).map(function (k) { return [k, OPS[k][0]]; })) + '</div>' +
        H.canvas('alg-cv', 250) + '<div class="oc-out" id="alg-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('alg-cv'); if (!C) return; var A = (DS[S.aA] || DS.prime)[1], B = (DS[S.aB] || DS.odd)[1], op = OPS[S.aop] || OPS.union;
      var L = { oA: [], AB: [], oB: [], out: [] }, k, res = [];
      for (k = 1; k <= 6; k++) { var a = A.indexOf(k) > -1, b = B.indexOf(k) > -1, reg = a && b ? 'AB' : a ? 'oA' : b ? 'oB' : 'out'; L[reg].push(String(k)); if (op[1].indexOf(reg) > -1) res.push(k); }
      venn(C, op[1], L, ['A', 'B']);
      var AB = A.filter(function (x) { return B.indexOf(x) > -1; }), U = [1, 2, 3, 4, 5, 6].filter(function (x) { return A.indexOf(x) > -1 || B.indexOf(x) > -1; });
      var me = AB.length === 0, ex = U.length === 6, h = '';
      h += H.rich('$S = \\{1, 2, 3, 4, 5, 6\\}$, $A = ' + setTex(A) + '$ (' + DS[S.aA || 'prime'][0] + '), $B = ' + setTex(B) + '$ (' + DS[S.aB || 'odd'][0] + ').') + BR;
      h += H.tex(op[2] + ' = ' + setTex(res)) + ', &nbsp;' + H.tex('P(' + op[2] + ') = \\dfrac{' + res.length + '}{6} = ' + H.frac(res.length, 6)) + BR;
      h += H.rich('<b>Mutually exclusive?</b> ' + (me ? 'Yes: $A \\cap B = \\phi$, they cannot happen together.' : 'No: $A \\cap B = ' + setTex(AB) + '$, both happen if the die shows ' + AB.join(' or ') + '.')) + BR;
      h += H.rich('<b>Exhaustive?</b> ' + (ex ? 'Yes: $A \\cup B = S$, one of them always happens.' : 'No: $A \\cup B = ' + setTex(U) + '$ misses ' + [1, 2, 3, 4, 5, 6].filter(function (x) { return U.indexOf(x) < 0; }).join(', ') + '.'));
      if (me && ex) h += BR + H.rich('<b>Mutually exclusive and exhaustive:</b> $B = A^{\\prime}$, so $A$ and $B$ are complementary events.');
      if (S.aA === S.aB) h += BR + H.rich('$A$ and $B$ are the same event, so $A \\cup B = A \\cap B = A$ and $A - B = \\phi$.');
      out('alg-out', h);
    }
  };

  /* ---- Lab 3: the addition rule on a Venn diagram ---- */
  var RG = { union: ['$A \\cup B$', ['oA', 'AB', 'oB']], inter: ['$A \\cap B$', ['AB']], onlyA: ['only $A$', ['oA']], onlyB: ['only $B$', ['oB']], nei: ['neither', ['out']], one: ['exactly one', ['oA', 'oB']] };
  SIM.add = {
    html: function () {
      return H.slider('pA', '$P(A)$', 0, 1, 0.01) + H.slider('pB', '$P(B)$', 0, 1, 0.01) + H.slider('pAB', '$P(A \\cap B)$', 0, 1, 0.01) +
        '<div class="oc-ctl">' + H.pills('rg', Object.keys(RG).map(function (k) { return [k, RG[k][0]]; })) + '</div><div class="oc-ctl">' + H.btn('mx', 'Make them mutually exclusive') + H.btn('fix', 'Make the numbers possible') + '</div>' +
        H.canvas('add-cv', 240) + '<div class="oc-out" id="add-out"></div>';
    },
    act: function (name) {
      if (name === 'mx') { S.pAB = 0; if (S.pA + S.pB > 1) S.pB = +(1 - S.pA).toFixed(2); }
      if (name === 'fix') { var lo = Math.max(0, S.pA + S.pB - 1), hi = Math.min(S.pA, S.pB); S.pAB = +clamp(S.pAB, lo, hi).toFixed(2); }
    },
    update: function () {
      var C = H.ctx2d('add-cv'); if (!C) return; var a = clamp(+S.pA, 0, 1), b = clamp(+S.pB, 0, 1), ab = clamp(+S.pAB, 0, 1);
      var lo = Math.max(0, a + b - 1), hi = Math.min(a, b), ok = ab >= lo - 1e-9 && ab <= hi + 1e-9, x = clamp(ab, lo, hi), R = RG[S.rg] || RG.union;
      var oA = a - x, oB = b - x, u = a + b - x, ne = 1 - u, f = function (v) { return H.fx(v, 2); };
      venn(C, R[1], { oA: [f(oA)], AB: [f(x)], oB: [f(oB)], out: ['neither ' + f(ne)] }, ['A', 'B']);
      var val = { union: u, inter: x, onlyA: oA, onlyB: oB, nei: ne, one: oA + oB }[S.rg] || u;
      var how = { union: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ' + d3(a) + ' + ' + d3(b) + ' - ' + d3(x),
        inter: 'P(A \\cap B) = ' + d3(x), onlyA: 'P(A \\cap B^{\\prime}) = P(A) - P(A \\cap B) = ' + d3(a) + ' - ' + d3(x), onlyB: 'P(A^{\\prime} \\cap B) = P(B) - P(A \\cap B) = ' + d3(b) + ' - ' + d3(x),
        nei: 'P(A^{\\prime} \\cap B^{\\prime}) = 1 - P(A \\cup B) = 1 - ' + d3(u), one: 'P(A) + P(B) - 2P(A \\cap B) = ' + d3(a) + ' + ' + d3(b) + ' - 2(' + d3(x) + ')' }[S.rg || 'union'];
      var h = '';
      if (!ok) h += H.rich('<b>These numbers cannot all be probabilities of the same two events.</b> $P(A \\cap B)$ must lie between $\\max(0,\\ P(A) + P(B) - 1) = ' + d3(lo) + '$ and $\\min(P(A), P(B)) = ' + d3(hi) + '$, otherwise some region would be negative or the total would pass 1. The picture uses $' + d3(x) + '$.') + BR;
      h += H.rich('Region probabilities in the picture: only $A$ = $' + d3(oA) + '$, both = $' + d3(x) + '$, only $B$ = $' + d3(oB) + '$, neither = $' + d3(ne) + '$. They add to 1.') + BR;
      h += H.tex(how + ' = ' + d3(val)) + BR;
      h += H.rich(x < 1e-9 ? '<b>Mutually exclusive:</b> $P(A \\cap B) = 0$, so the addition rule becomes $P(A \\cup B) = P(A) + P(B)$.' :
        '<b>Why subtract $P(A \\cap B)$?</b> Adding $P(A)$ and $P(B)$ counts the overlap twice: $' + d3(a) + ' + ' + d3(b) + ' = ' + d3(a + b) + '$' + (a + b > 1 ? ', which is even more than 1.' : ', too big by $' + d3(x) + '$.'));
      out('add-out', h);
    }
  };

  /* ---- Lab 4: the addition rule with a pack of cards ---- */
  var RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SUITS = [['♠', 0], ['♥', 1], ['♦', 1], ['♣', 0]];
  var CE = { heart: ['a heart', function (r, s) { return s === 1; }], red: ['a red card', function (r, s) { return SUITS[s][1] === 1; }], spade: ['a spade', function (r, s) { return s === 0; }],
    king: ['a king', function (r) { return r === 12; }], face: ['a face card (J, Q, K)', function (r) { return r >= 10; }], ace: ['an ace', function (r) { return r === 0; }], num: ['a number card (2 to 10)', function (r) { return r >= 1 && r <= 9; }] };
  var CEP = Object.keys(CE).map(function (k) { return [k, CE[k][0]]; });
  SIM.cards = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px"><b>Event A</b>: the card is</p><div class="oc-ctl">' + H.pills('kA', CEP) + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Event B</b>: the card is</p><div class="oc-ctl">' + H.pills('kB', CEP, undefined, 'or') + '</div>' +
        H.canvas('cards-cv', 210) + '<div class="oc-out" id="cards-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('cards-cv'); if (!C) return; var g = C.g, A = CE[S.kA] || CE.king, B = CE[S.kB] || CE.heart, r, s, nA = 0, nB = 0, nAB = 0, both = [];
      var cw = (C.w - 30) / 13, ch = Math.min(38, (C.h - 40) / 4), x0 = 24, y0 = 8, small = cw < 34;
      for (s = 0; s < 4; s++) {
        H.lab(g, SUITS[s][0], 12, y0 + s * ch + ch / 2 + 5, SUITS[s][1] ? RED : INK, 'center', 'bold 14px sans-serif');
        for (r = 0; r < 13; r++) {
          var a = A[1](r, s), b = B[1](r, s), x = x0 + r * cw, y = y0 + s * ch; if (a) nA++; if (b) nB++; if (a && b) { nAB++; both.push(RANKS[r] + SUITS[s][0]); }
          g.fillStyle = a && b ? OR : a ? '#bcd0f5' : b ? '#ffd9bd' : '#f4f5f8'; g.fillRect(x + 1, y + 1, cw - 2, ch - 2);
          H.lab(g, small ? RANKS[r] : RANKS[r] + SUITS[s][0], x + cw / 2, y + ch / 2 + 4, a && b ? '#fff' : SUITS[s][1] ? RED : INK, 'center', (small ? '10px' : '11px') + ' sans-serif');
        }
      }
      var ly = y0 + 4 * ch + 18, q = C.w / 3;
      g.fillStyle = '#bcd0f5'; g.fillRect(8, ly - 9, 10, 10); H.labIn(g, 'A only', 22, ly, INK, 'left', '11px sans-serif', C.w);
      g.fillStyle = '#ffd9bd'; g.fillRect(q, ly - 9, 10, 10); H.labIn(g, 'B only', q + 14, ly, INK, 'left', '11px sans-serif', C.w);
      g.fillStyle = OR; g.fillRect(2 * q, ly - 9, 10, 10); H.labIn(g, 'both', 2 * q + 14, ly, INK, 'left', '11px sans-serif', C.w);
      var nU = nA + nB - nAB, h = H.rich('<b>A:</b> ' + A[0] + ', $n(A) = ' + nA + '$. <b>B:</b> ' + B[0] + ', $n(B) = ' + nB + '$. ' +
        (nAB ? '<b>Both:</b> ' + (nAB <= 13 ? both.join(', ') : nAB + ' cards') + ', so $n(A \\cap B) = ' + nAB + '$.' : '<b>No card is both</b>, so $n(A \\cap B) = 0$.')) + BR;
      h += H.tex('P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\dfrac{' + nA + '}{52} + \\dfrac{' + nB + '}{52} - \\dfrac{' + nAB + '}{52}') + BR;
      h += H.tex('= \\dfrac{' + nU + '}{52} = ' + H.frac(nU, 52)) + BR;
      h += H.rich(S.kA === S.kB ? '$A$ and $B$ are the same event, so $P(A \\cup B) = P(A)$.' :
        nAB === 0 ? '<b>Mutually exclusive:</b> just add, $\\dfrac{' + nA + ' + ' + nB + '}{52}$.' :
          '<b>Just adding</b> gives $\\dfrac{' + (nA + nB) + '}{52}$: the ' + nAB + ' orange card' + (nAB > 1 ? 's are' : ' is') + ' counted twice. Count the orange and coloured cells: there are ' + nU + '.');
      out('cards-out', h);
    }
  };

  /* ---- Lab 5: at least one, by the complement ---- */
  var CM = { six: ['a six', 'one die', 6, 5, 'throws'], head: ['a head', 'one coin', 2, 1, 'tosses'], dsix: ['a double six', 'a pair of dice', 36, 35, 'throws'] };
  SIM.comp = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('cev', [['six', 'At least one six'], ['head', 'At least one head'], ['dsix', 'At least one double six']]) + '</div>' +
        H.slider('cn', 'number of trials $n$', 1, 20, 1) + H.canvas('comp-cv', 230) + '<div class="oc-out" id="comp-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('comp-cv'); if (!C) return; var g = C.g, M = CM[S.cev] || CM.six, n = clamp(Math.round(+S.cn), 1, 20), t = M[2], q = M[3], k;
      var P = function (m) { return 1 - Math.pow(q / t, m); }, Wr = function (m) { return m / t; };
      var ymax = Math.max(1.2, Math.min(3.5, Wr(20))), ax = H.axes(C, { xmin: 0, xmax: 20.5, ymin: 0, ymax: ymax, xl: 'n' }), bw = (ax.X(1) - ax.X(0)) * 0.6;
      for (k = 1; k <= 20; k++) { g.fillStyle = k === n ? OR : '#9db8ee'; g.fillRect(ax.X(k) - bw / 2, ax.Y(P(k)), bw, ax.Y(0) - ax.Y(P(k))); }
      H.line(g, ax.l, ax.Y(1), ax.r, ax.Y(1), GREEN, 1.5, [5, 4]); H.labIn(g, 'P = 1', ax.l + 4, ax.Y(1) - 4, GREEN, 'left', 'bold 11px sans-serif', C.w);
      H.curve(C, ax, Wr, RED, 2, 0, 20);
      H.labIn(g, 'red line: the wrong guess n × ' + (t === 2 ? '1/2' : '1/' + t), ax.r - 4, ax.t + 12, RED, 'right', 'bold 11px sans-serif', C.w);
      var pn = P(n), half = 1; while (P(half) <= 0.5 && half < 400) half++;
      var tot = t === 36 ? '36^{' + n + '}' : t + '^{' + n + '}', none = q === 1 ? '1' : q + '^{' + n + '}';
      out('comp-out', H.rich('<b>Experiment:</b> ' + M[1] + ', ' + n + ' ' + (n === 1 ? (M[4] === 'tosses' ? 'toss' : 'throw') : M[4]) + '. Each trial has ' + t + ' equally likely outcomes, of which ' + q + (q === 1 ? ' is' : ' are') + ' not ' + M[0] + '.') + BR +
        H.tex('n(S) = ' + tot + ',\\quad n(\\text{no success}) = ' + none) + BR +
        H.tex('P(\\text{at least one}) = 1 - P(\\text{none}) = 1 - \\dfrac{' + none + '}{' + tot + '} = 1 - \\left(\\dfrac{' + q + '}{' + t + '}\\right)^{' + n + '} \\approx ' + d3(pn)) + BR +
        H.rich('<b>The wrong guess</b> “each trial gives $\\dfrac{1}{' + t + '}$, so $n$ trials give $\\dfrac{n}{' + t + '}$” says $' + d3(Wr(n)) + '$' + (Wr(n) > 1 ? ', which is more than 1 and so impossible.' : '. It adds probabilities of events that are not mutually exclusive, so it always overestimates for $n \\ge 2$.')) + BR +
        H.rich('The chance first passes $\\tfrac{1}{2}$ at $n = ' + half + '$. However many trials, $P$ stays below 1: “at least one” is never certain.'));
    }
  };

  /* ---- Lab 6: relative frequency settles down (seeded runs) ---- */
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var FX = { head: ['a head on a coin', 1, 2, function (r) { return r() < 0.5; }], six: ['a six on a die', 1, 6, function (r) { return Math.floor(r() * 6) === 5; }],
    sum7: ['sum 7 on two dice', 6, 36, function (r) { return Math.floor(r() * 6) + Math.floor(r() * 6) + 2 === 7; }], hh: ['two heads on two coins', 1, 4, function (r) { return r() < 0.5 && r() < 0.5; }] };
  SIM.freq = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('fx', Object.keys(FX).map(function (k) { return [k, FX[k][0]]; })) + '</div>' + H.slider('fn', 'number of trials', 10, 2000, 10) +
        '<div class="oc-ctl">' + H.btn('next', 'Next run') + H.btn('first', 'Back to run 1') + '</div>' + H.canvas('freq-cv', 240) + '<div class="oc-out" id="freq-out"></div>';
    },
    act: function (name) { if (name === 'next') S.fseed = (S.fseed || 1) + 1; if (name === 'first') S.fseed = 1; },
    update: function () {
      var C = H.ctx2d('freq-cv'); if (!C) return; var g = C.g, E = FX[S.fx] || FX.head, N = clamp(Math.round(+S.fn), 10, 2000), run = S.fseed || 1, p = E[1] / E[2];
      var r = rng(run * 7919 + Object.keys(FX).indexOf(S.fx || 'head') * 104729), hits = 0, rf = [], i;
      for (i = 1; i <= N; i++) { if (E[3](r)) hits++; rf.push(hits / i); }
      var ymax = Math.min(1, Math.max(p * 2.4, 0.3)), ax = H.axes(C, { xmin: 0, xmax: N, ymin: 0, ymax: ymax, xl: 'trials' });
      H.line(g, ax.l, ax.Y(p), ax.r, ax.Y(p), GREEN, 1.6, [6, 4]); H.labIn(g, 'P = ' + E[1] + '/' + E[2], ax.r - 4, ax.Y(p) - 5, GREEN, 'right', 'bold 11px sans-serif', C.w);
      g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip(); g.strokeStyle = OR; g.lineWidth = 2; g.beginPath();
      var stepN = Math.max(1, Math.floor(N / 500));
      for (i = 0; i < N; i += stepN) { var X = ax.X(i + 1), Y = ax.Y(Math.min(rf[i], ymax)); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }
      g.lineTo(ax.X(N), ax.Y(Math.min(rf[N - 1], ymax))); g.stroke(); g.restore();
      H.labIn(g, 'run ' + run, ax.l + 6, ax.t + 12, INK, 'left', 'bold 11px sans-serif', C.w);
      var cps = [10, 50, 100, 500, 1000, 2000].filter(function (c) { return c <= N; }); if (cps[cps.length - 1] !== N) cps.push(N);
      var rows = cps.map(function (c) { var h = Math.round(rf[c - 1] * c); return '<tr><td style="text-align:center">' + c + '</td><td style="text-align:center">' + h + '</td><td style="text-align:center">' + d3(rf[c - 1]) + '</td><td style="text-align:center">' + d3(Math.abs(rf[c - 1] - p)) + '</td></tr>'; }).join('');
      out('freq-out', H.rich('<b>Run ' + run + '</b> of a simulated experiment: ' + E[0] + '. The runs are seeded, so run ' + run + ' shows exactly these results on every visit; press <b>Next run</b> for a different sequence.') +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th style="text-transform:none">Trials</th><th style="text-transform:none">Successes</th><th style="text-transform:none">Relative frequency</th><th style="text-transform:none">Gap from P</th></tr>' + rows + '</table></div>' +
        H.tex('P(E) = \\dfrac{n(E)}{n(S)} = \\dfrac{' + E[1] + '}{' + E[2] + '} \\approx ' + d3(p)) + BR +
        H.rich('After ' + N + ' trials the relative frequency is $\\dfrac{' + hits + '}{' + N + '} \\approx ' + d3(hits / N) + '$. <b>In a short run it can be far from $P(E)$; over many trials it settles close to it</b>, but it is not forced to equal it exactly. The probability is a fixed number; the relative frequency is what one run happened to give.'));
    }
  };

  M11start({
    id: 'ch14', n: 14, title: 'Probability',
    start: {
      lead: 'In Class 9 and 10 you found probability as favourable outcomes over total outcomes. This chapter puts that on a firm footing: events are treated as sets, combined with “not”, “and” and “or”, and probability is defined by a few axioms that every assignment must obey. The working tools are the complement rule and the addition rule.',
      steps: [
        ['Recall the experiment and its sample space.', 'You need the list of outcomes to count anything. (The formal set representation of the sample space is not in the 2025-26 exam, but you still use it.)'],
        ['Learn the language of events.', 'Impossible, sure, simple and compound events, and when an event “occurs”.'],
        ['Combine events like sets.', '$A^{\\prime}$ is “not A”, $A \\cup B$ is “A or B”, $A \\cap B$ is “A and B”, $A - B$ is “A but not B”.'],
        ['Mutually exclusive and exhaustive.', 'Check $A \\cap B = \\phi$ and $A \\cup B = S$, and know which formulas each one simplifies.'],
        ['Then the axioms and the rules.', '$P(A^{\\prime}) = 1 - P(A)$ and $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, with Venn diagrams for every question.'],
        ['JEE: counting with probability.', 'Use permutations and combinations to find $n(E)$ and $n(S)$ for cards, committees and arrangements.']
      ],
      note: 'The CBSE 2025-26 syllabus lists: events, occurrence of events, “not”, “and” and “or” events, exhaustive events, mutually exclusive events, axiomatic (set theoretic) probability, connections with earlier theories, and the probability of an event and of “not”, “and” and “or” events. <b>Deleted for 2025-26:</b> random experiments, outcomes and sample space (set representation). That topic is kept here as a short recap, clearly marked, because every later topic needs a list of outcomes.',
      facts: [
        ['P(E) = \\dfrac{n(E)}{n(S)}', 'Equally likely outcomes'],
        ['0 \\le P(E) \\le 1', 'Every probability lies between 0 and 1'],
        ['P(A^{\\prime}) = 1 - P(A)', 'Probability of “not A”'],
        ['P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', 'Addition rule for “A or B”'],
        ['P(A \\cup B) = P(A) + P(B)', 'Only when $A$, $B$ are mutually exclusive'],
        ['P(A - B) = P(A) - P(A \\cap B)', '“A but not B”']
      ],
      board: ['Part of the 12-mark Statistics and Probability unit', 'The school annual paper usually asks for events as sets from a die, coins or cards, a check of mutually exclusive or exhaustive events, and a short or long answer using the addition rule and the complement.'],
      jee: 'JEE Main sets probability questions that join this chapter to Class 12 conditional probability. From Class 11, the counting step is what matters: finding $n(E)$ and $n(S)$ with permutations and combinations, and using the complement for “at least one”.'
    },
    T: [
      {
        id: 'space', icon: '🎲', name: 'Random experiments and sample space (recap, deleted for 2025-26)',
        idea: '<b>Recap only: the set representation of random experiments, outcomes and sample space is deleted from the CBSE 2025-26 syllabus. It is kept here because every later topic needs it.</b> A random experiment has more than one possible outcome, and you cannot say in advance which one will occur. The set of all possible outcomes is the <b>sample space</b> $S$, and each element is a <b>sample point</b>. For several coins or dice, the multiplication principle gives the number of outcomes.',
        f: [
          ['n(S) = 2^n', 'Tossing $n$ coins (or one coin $n$ times).'],
          ['n(S) = 6^n', 'Throwing $n$ dice (or one die $n$ times).'],
          ['n(S) = 2 \\times 6 = 12', 'A coin and a die together: multiply the counts.'],
          ['n(S) = {}^{52}C_r', 'Drawing $r$ cards together from a pack of 52.']
        ],
        ex: [
          { tag: 'Recap', q: 'A coin is tossed three times. Write the sample space.',
            steps: ['Each toss gives H or T, so $n(S) = 2^3 = 8$.', 'List them in a fixed order so none is missed.'],
            ans: '$S = \\{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\\}$.' },
          { tag: 'Recap', q: 'A coin is tossed. If it shows a head, a die is thrown; if it shows a tail, the coin is tossed again. Write the sample space.',
            steps: ['After H the die gives 1 to 6: $H1, H2, \\dots, H6$.', 'After T the coin gives H or T: $TH, TT$.'],
            ans: '$S = \\{H1, H2, H3, H4, H5, H6, TH, TT\\}$, with 8 outcomes. These 8 are <b>not</b> equally likely: $TH$ is more likely than $H1$.' }
        ],
        rules: [
          ['Count with the multiplication principle before listing.', 'When the second stage depends on the first (as in the coin-then-die example), count each branch separately and add.'],
          ['The outcomes of a sample space need not be equally likely.', '$P(E) = \\dfrac{n(E)}{n(S)}$ works only when they are.']
        ],
        hooks: [
          ['Coins double, dice multiply by six.', '$n$ coins: $2^n$. $n$ dice: $6^n$.']
        ],
        mist: ['Treating $(1, 2)$ and $(2, 1)$ as the same outcome when two dice are thrown: there are 36 ordered outcomes, not 21.',
          'Using $\\dfrac{n(E)}{n(S)}$ on a sample space whose outcomes are not equally likely.'],
        board: 'Deleted for 2025-26: not set as a question on its own. You still list outcomes inside other answers.',
        jee: 'Ordered versus unordered outcomes decide the whole count; JEE problems often hinge on that choice.',
        sim: 'space'
      },
      {
        id: 'events', icon: '🎯', name: 'Events and their types',
        idea: 'An <b>event</b> is a subset of the sample space: a collection of outcomes that share some property, such as “an even number shows”. An event $E$ <b>occurs</b> if the outcome of the experiment is one of the elements of $E$. The empty set $\\phi$ is the <b>impossible event</b> and $S$ itself is the <b>sure event</b>. An event with one sample point is a <b>simple event</b>; one with more than one is a <b>compound event</b>.',
        f: [
          ['E \\subseteq S', 'Every event is a subset of the sample space.'],
          ['E = \\phi \\Rightarrow P(E) = 0', 'Impossible event.'],
          ['E = S \\Rightarrow P(E) = 1', 'Sure event.'],
          ['n(S) = k \\Rightarrow 2^k \\text{ events}', 'A sample space with $k$ points has $2^k$ subsets, so $2^k$ events.']
        ],
        ex: [
          { tag: 'Short answer', q: 'A die is thrown. Classify: $E$: a number less than 7; $F$: a number greater than 6; $G$: a multiple of 3; $K$: the number 4.',
            steps: ['$E = \\{1, 2, 3, 4, 5, 6\\} = S$: the sure event.',
              '$F = \\phi$: the impossible event.',
              '$G = \\{3, 6\\}$: two sample points, a compound event.',
              '$K = \\{4\\}$: one sample point, a simple event.'],
            ans: '$E$ sure, $F$ impossible, $G$ compound, $K$ simple.' },
          { tag: 'Short answer', q: 'Two coins are tossed. Write the events $A$: at least one head, $B$: exactly one tail. Did $A$ occur if the result was $HT$?',
            steps: ['$S = \\{HH, HT, TH, TT\\}$.', '$A = \\{HH, HT, TH\\}$, $B = \\{HT, TH\\}$.', '$HT \\in A$.'],
            ans: '$A = \\{HH, HT, TH\\}$, $B = \\{HT, TH\\}$; yes, $A$ occurred (and so did $B$).' }
        ],
        rules: [
          ['An event occurs when the outcome is in it.', 'Several events can occur at once from a single outcome.'],
          ['Simple means one sample point.', '“Getting a six” is simple on one die, but on two dice “a six” is compound.']
        ],
        hooks: [
          ['Event = a subset.', 'If you can describe it, list its outcomes as a set.'],
          ['Empty never happens, S always happens.', '$P(\\phi) = 0$ and $P(S) = 1$.']
        ],
        mist: ['Calling $\\{3, 6\\}$ a simple event because it is described in one phrase.',
          'Thinking only one event can occur at a time.'],
        board: 'One or two mark questions: write an event as a set, or classify it as simple, compound, sure or impossible.',
        jee: 'Rarely tested alone; the skill is writing the right event set before counting.',
        sim: 'space'
      },
      {
        id: 'alg', icon: '🧮', name: 'Algebra of events: not, or, and, but not',
        idea: 'Since events are sets, they combine like sets. “Not $A$” is the complement $A^{\\prime} = S - A$. “$A$ or $B$” (at least one of them) is the union $A \\cup B$. “$A$ and $B$” (both) is the intersection $A \\cap B$. “$A$ but not $B$” is $A - B = A \\cap B^{\\prime}$. De Morgan’s laws link “not” with “and” and “or”: “neither $A$ nor $B$” is $(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$.',
        f: [
          ['A^{\\prime} = \\{\\omega \\in S : \\omega \\notin A\\}', '“not $A$”, the complementary event.'],
          ['A \\cup B', '“$A$ or $B$”: $A$ or $B$ or both.'],
          ['A \\cap B', '“$A$ and $B$”: both together.'],
          ['A - B = A \\cap B^{\\prime}', '“$A$ but not $B$”.'],
          ['(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}', 'De Morgan: neither $A$ nor $B$.'],
          ['(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}', 'De Morgan: not both.']
        ],
        ex: [
          { tag: 'Short answer', q: 'A die is thrown. $A$: a prime number, $B$: an odd number. Write $A \\cup B$, $A \\cap B$, $A - B$ and $A^{\\prime}$.',
            steps: ['$A = \\{2, 3, 5\\}$, $B = \\{1, 3, 5\\}$.',
              '$A \\cup B = \\{1, 2, 3, 5\\}$ and $A \\cap B = \\{3, 5\\}$.',
              '$A - B = \\{2\\}$ and $A^{\\prime} = \\{1, 4, 6\\}$.'],
            ans: '$A \\cup B = \\{1, 2, 3, 5\\}$, $A \\cap B = \\{3, 5\\}$, $A - B = \\{2\\}$, $A^{\\prime} = \\{1, 4, 6\\}$.' },
          { tag: 'Short answer', q: 'For the same $A$ and $B$, check that “neither $A$ nor $B$” equals $A^{\\prime} \\cap B^{\\prime}$.',
            steps: ['$(A \\cup B)^{\\prime} = S - \\{1, 2, 3, 5\\} = \\{4, 6\\}$.',
              '$A^{\\prime} = \\{1, 4, 6\\}$, $B^{\\prime} = \\{2, 4, 6\\}$, so $A^{\\prime} \\cap B^{\\prime} = \\{4, 6\\}$.'],
            ans: 'Both equal $\\{4, 6\\}$, as De Morgan’s law says.' }
        ],
        rules: [
          ['“Or” in probability includes both.', '“Exactly one of $A$, $B$” leaves out the overlap: $(A - B) \\cup (B - A)$.'],
          ['“Not both” is not the same as “neither”.', '$(A \\cap B)^{\\prime}$ is larger: it includes outcomes in exactly one of the two.']
        ],
        hooks: [
          ['Or = cup, And = cap.', '$\\cup$ looks like a U for Union, “or”. $\\cap$ is the “and”.'],
          ['Break the line, change the sign.', 'De Morgan: the dash on $(A \\cup B)^{\\prime}$ moves onto each set and $\\cup$ flips to $\\cap$.']
        ],
        mist: ['Reading “$A$ or $B$” as exactly one of them.',
          'Writing $A - B$ as $B - A$.',
          'Taking “neither” as $A^{\\prime} \\cup B^{\\prime}$.'],
        board: 'A two or three mark question: write several combined events for a die, coins or a card, then find their probabilities.',
        jee: 'Translating words into set expressions inside longer counting problems; De Morgan for “none of”.',
        sim: 'alg'
      },
      {
        id: 'mutex', icon: '🚧', name: 'Mutually exclusive and exhaustive events',
        idea: 'Two events are <b>mutually exclusive</b> if they cannot occur together: $A \\cap B = \\phi$. A set of events is <b>exhaustive</b> if together they cover the whole sample space, so at least one of them must occur. Events that are both pairwise mutually exclusive and exhaustive split $S$ into pieces, so exactly one of them occurs. An event and its complement are the simplest example.',
        f: [
          ['A \\cap B = \\phi', '$A$, $B$ mutually exclusive.'],
          ['E_1 \\cup E_2 \\cup \\dots \\cup E_n = S', '$E_1, \\dots, E_n$ exhaustive.'],
          ['E_i \\cap E_j = \\phi\\ (i \\ne j),\\ \\bigcup E_i = S', 'Mutually exclusive and exhaustive.'],
          ['P(E_1) + P(E_2) + \\dots + P(E_n) = 1', 'For mutually exclusive and exhaustive events.']
        ],
        ex: [
          { tag: 'Short answer', q: 'A die is thrown. $A$: an odd number, $B$: an even number, $C$: a multiple of 3. Which pairs are mutually exclusive? Are $A$, $B$ exhaustive?',
            steps: ['$A = \\{1, 3, 5\\}$, $B = \\{2, 4, 6\\}$, $C = \\{3, 6\\}$.',
              '$A \\cap B = \\phi$: mutually exclusive. $A \\cap C = \\{3\\}$ and $B \\cap C = \\{6\\}$: not.',
              '$A \\cup B = S$: exhaustive.'],
            ans: 'Only $A$, $B$ are mutually exclusive, and they are also exhaustive ($B = A^{\\prime}$).' },
          { tag: 'Long answer', q: 'Three coins are tossed. $E_0, E_1, E_2, E_3$: exactly 0, 1, 2, 3 heads. Show that they are mutually exclusive and exhaustive, and check that their probabilities add to 1.',
            steps: ['$E_0 = \\{TTT\\}$, $E_1 = \\{HTT, THT, TTH\\}$, $E_2 = \\{HHT, HTH, THH\\}$, $E_3 = \\{HHH\\}$.',
              'No outcome has two different numbers of heads, so every pair is disjoint.',
              'Together they hold all 8 outcomes, so they are exhaustive.',
              '$P$: $\\dfrac{1}{8} + \\dfrac{3}{8} + \\dfrac{3}{8} + \\dfrac{1}{8} = 1$.'],
            ans: 'They are mutually exclusive and exhaustive, and the probabilities add to 1.' }
        ],
        rules: [
          ['Mutually exclusive: check the intersection.', 'Not the probabilities: two events can have small probabilities and still overlap.'],
          ['Exhaustive events can overlap.', '“Number $\\le 4$” and “number $\\ge 3$” on a die are exhaustive but not mutually exclusive.']
        ],
        hooks: [
          ['Exclusive: no overlap. Exhaustive: no gaps.', 'Both together: the events tile $S$ exactly.']
        ],
        mist: ['Thinking exhaustive events must be mutually exclusive.',
          'Calling “a king” and “a heart” mutually exclusive: the king of hearts is both.',
          'Confusing mutually exclusive with independent (a Class 12 idea): they are different.'],
        board: 'A one or two mark check of whether given events are mutually exclusive, exhaustive or both.',
        jee: 'Splitting a counting problem into mutually exclusive cases, then adding their probabilities.',
        sim: 'alg'
      },
      {
        id: 'axiom', icon: '📐', name: 'Axiomatic approach and probability of an event',
        idea: 'The axiomatic approach does not say how to find probabilities; it says what rules any assignment must obey. Each outcome $\\omega$ gets a number $P(\\omega)$ between 0 and 1, all of them add to 1, and the probability of an event is the sum over its outcomes. When all $n$ outcomes are equally likely, each gets $\\dfrac{1}{n}$, and this gives back the classical formula from earlier classes.',
        f: [
          ['P(E) \\ge 0', 'Axiom 1: no probability is negative.'],
          ['P(S) = 1', 'Axiom 2: the sure event has probability 1.'],
          ['E \\cap F = \\phi \\Rightarrow P(E \\cup F) = P(E) + P(F)', 'Axiom 3: for mutually exclusive events, probabilities add.'],
          ['P(E) = \\sum_{\\omega \\in E} P(\\omega),\\quad \\sum_{\\omega \\in S} P(\\omega) = 1', 'Probability of an event from its sample points.'],
          ['P(E) = \\dfrac{n(E)}{n(S)}', 'When all outcomes are equally likely.'],
          ['P(\\phi) = 0', 'Follows from the axioms.']
        ],
        ex: [
          { tag: 'Short answer', q: '$S = \\{\\omega_1, \\omega_2, \\omega_3, \\omega_4\\}$. Which assignments are valid? (a) 0.1, 0.3, 0.4, 0.2. (b) 0.5, 0.6, $-0.1$, 0. (c) 0.3, 0.3, 0.3, 0.3.',
            steps: ['(a) All between 0 and 1, sum $= 1$: valid.',
              '(b) $-0.1$ is negative: not valid, even though the sum is 1.',
              '(c) Sum $= 1.2 \\ne 1$: not valid.'],
            ans: 'Only (a) is valid.' },
          { tag: 'Short answer', q: 'A card is drawn from a well-shuffled pack of 52. Find the probability that it is (i) a diamond, (ii) not an ace, (iii) a black card.',
            steps: ['(i) 13 diamonds: $P = \\dfrac{13}{52} = \\dfrac{1}{4}$.',
              '(ii) 4 aces, so $P(\\text{not an ace}) = 1 - \\dfrac{4}{52} = \\dfrac{48}{52}$.',
              '(iii) 26 black cards: $P = \\dfrac{26}{52}$.'],
            ans: '(i) $\\dfrac{1}{4}$, (ii) $\\dfrac{12}{13}$, (iii) $\\dfrac{1}{2}$.' }
        ],
        rules: [
          ['A valid assignment needs every value in $[0, 1]$ and a total of 1.', 'Check both: a set of numbers can add to 1 and still contain a negative one.'],
          ['$\\dfrac{n(E)}{n(S)}$ needs equally likely outcomes.', 'Otherwise add the given $P(\\omega)$ for the outcomes in $E$.']
        ],
        hooks: [
          ['Three axioms: not negative, total one, exclusive add.', 'Everything else in the chapter follows from these.']
        ],
        mist: ['Accepting an answer greater than 1 or negative without checking.',
          'Using $\\dfrac{n(E)}{n(S)}$ for outcomes that are not equally likely, such as the sum on two dice listed as 2 to 12.'],
        board: 'A two mark “which assignment is valid” question, and short questions on cards, dice and coins.',
        jee: 'The axioms are used silently; the work is in counting $n(E)$ and $n(S)$ correctly.',
        sim: 'freq'
      },
      {
        id: 'addrule', icon: '➕', name: 'Probability of “not”, “and”, “or” events',
        idea: 'Two rules carry most questions. The <b>complement rule</b> $P(A^{\\prime}) = 1 - P(A)$ is quickest whenever “not” or “at least one” appears. The <b>addition rule</b> $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ corrects for the overlap, which adding $P(A)$ and $P(B)$ counts twice. A Venn diagram with the probability of each region written in makes every “only”, “neither” and “exactly one” question a matter of reading it off.',
        f: [
          ['P(A^{\\prime}) = 1 - P(A)', '“not $A$”.'],
          ['P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', '“$A$ or $B$”, any two events.'],
          ['P(A \\cup B) = P(A) + P(B)', 'Only for mutually exclusive $A$, $B$.'],
          ['P(A \\cap B^{\\prime}) = P(A) - P(A \\cap B)', '“$A$ but not $B$”.'],
          ['P(A^{\\prime} \\cap B^{\\prime}) = 1 - P(A \\cup B)', '“neither”.'],
          ['P(A \\cup B \\cup C) = \\sum P(A) - \\sum P(A \\cap B) + P(A \\cap B \\cap C)', 'Three events (extension, used in JEE): add singles, subtract pairs, add the triple.']
        ],
        ex: [
          { tag: 'Long answer', q: 'Given $P(A) = 0.54$, $P(B) = 0.69$, $P(A \\cap B) = 0.35$, find (i) $P(A \\cup B)$, (ii) $P(A^{\\prime} \\cap B^{\\prime})$, (iii) $P(A \\cap B^{\\prime})$, (iv) $P(B \\cap A^{\\prime})$.',
            steps: ['(i) $P(A \\cup B) = 0.54 + 0.69 - 0.35 = 0.88$.',
              '(ii) $P(A^{\\prime} \\cap B^{\\prime}) = 1 - P(A \\cup B) = 1 - 0.88 = 0.12$.',
              '(iii) $P(A \\cap B^{\\prime}) = 0.54 - 0.35 = 0.19$.',
              '(iv) $P(B \\cap A^{\\prime}) = 0.69 - 0.35 = 0.34$.'],
            ans: '(i) $0.88$, (ii) $0.12$, (iii) $0.19$, (iv) $0.34$.' },
          { tag: 'Short answer', q: 'A card is drawn from a pack of 52. Find the probability that it is a king or a heart.',
            steps: ['$P(K) = \\dfrac{4}{52}$, $P(H) = \\dfrac{13}{52}$, and the king of hearts is both: $P(K \\cap H) = \\dfrac{1}{52}$.',
              '$P(K \\cup H) = \\dfrac{4 + 13 - 1}{52} = \\dfrac{16}{52}$.'],
            ans: '$\\dfrac{4}{13}$.' },
          { tag: 'Long answer', q: 'In a class, 40% of students read a Hindi newspaper, 25% read an English one and 15% read both. A student is chosen at random. Find the probability that the student reads (i) neither, (ii) exactly one of the two.',
            steps: ['$P(H \\cup E) = 0.40 + 0.25 - 0.15 = 0.50$.',
              '(i) $P(\\text{neither}) = 1 - 0.50 = 0.50$.',
              '(ii) $P(\\text{exactly one}) = P(H) + P(E) - 2P(H \\cap E) = 0.40 + 0.25 - 0.30 = 0.35$.'],
            ans: '(i) $0.5$, (ii) $0.35$.' }
        ],
        rules: [
          ['Subtract the overlap once.', 'For mutually exclusive events the overlap is 0, so nothing is subtracted.'],
          ['“At least one”: use $1 - P(\\text{none})$.', 'Adding single probabilities overcounts, and can pass 1.'],
          ['$P(A \\cap B)$ is at most the smaller of $P(A)$, $P(B)$, and at least $P(A) + P(B) - 1$.', 'Numbers outside this range are inconsistent: the question has an error or you do.']
        ],
        hooks: [
          ['Add, then take out the double count.', '$P(A) + P(B)$ counts the overlap twice; subtract it once.'],
          ['Fill the Venn from the middle out.', 'Write $P(A \\cap B)$ first, then the “only” parts, then “neither”.']
        ],
        mist: ['Using $P(A \\cup B) = P(A) + P(B)$ for events that overlap.',
          'Writing $P(\\text{exactly one}) = P(A \\cup B)$.',
          'Taking $P(A^{\\prime} \\cap B^{\\prime})$ as $1 - P(A \\cap B)$; that is “not both”.'],
        board: 'The most common long answer: given three of $P(A)$, $P(B)$, $P(A \\cap B)$, $P(A \\cup B)$, find the rest and related events. Also word problems on students taking two subjects.',
        jee: 'Three-event addition rule, bounds on $P(A \\cap B)$, and “at least one” by the complement.',
        sim: 'add', sim2: 'cards'
      },
      {
        id: 'count', icon: '🃏', name: 'Probability by counting (permutations and combinations)',
        idea: 'When outcomes are equally likely but too many to list, count them with the methods of the permutations and combinations chapter. Decide first whether order matters, then count $n(S)$ and $n(E)$ in the <b>same</b> way: both as arrangements, or both as selections. “At least one” is usually easier as $1 - P(\\text{none})$.',
        f: [
          ['P(E) = \\dfrac{n(E)}{n(S)}', 'Count favourable and total outcomes the same way.'],
          ['n(S) = {}^{n}C_r', '$r$ objects chosen together from $n$ (order does not matter).'],
          ['n(S) = {}^{n}P_r', '$r$ objects arranged in order from $n$.'],
          ['P(\\text{at least one}) = 1 - \\dfrac{n(\\text{none})}{n(S)}', 'Complement with counting.']
        ],
        ex: [
          { tag: 'Short answer', q: 'A committee of two is chosen from two men and two women. Find the probability that it has exactly one man.',
            steps: ['$n(S) = {}^{4}C_2 = 6$.', 'One man and one woman: ${}^{2}C_1 \\times {}^{2}C_1 = 4$.', '$P = \\dfrac{4}{6}$.'],
            ans: '$\\dfrac{2}{3}$.' },
          { tag: 'Short answer', q: 'A letter is chosen at random from the word ASSASSINATION. Find the probability that it is a vowel.',
            steps: ['The word has 13 letters.', 'Vowels: A three times, I twice, O once, so 6 vowels.'],
            ans: '$\\dfrac{6}{13}$.' },
          { tag: 'JEE', q: 'A class of 100 students is split at random into sections of 40 and 60. You and a friend are in the class. Find the probability that you are in the same section.',
            steps: ['$n(S) = {}^{100}C_{40}$ (choose the section of 40).',
              'Both in the section of 40: choose its other 38 from the remaining 98, ${}^{98}C_{38}$ ways.',
              'Both in the section of 60: the section of 40 comes from the other 98, ${}^{98}C_{40}$ ways.',
              '$\\dfrac{{}^{98}C_{38}}{{}^{100}C_{40}} = \\dfrac{40 \\times 39}{100 \\times 99}$ and $\\dfrac{{}^{98}C_{40}}{{}^{100}C_{40}} = \\dfrac{60 \\times 59}{100 \\times 99}$.',
              'Sum $= \\dfrac{1560 + 3540}{9900} = \\dfrac{5100}{9900}$.'],
            ans: '$\\dfrac{17}{33}$.' }
        ],
        rules: [
          ['Count $n(S)$ and $n(E)$ with the same method.', 'Mixing ordered and unordered counts gives a wrong ratio.'],
          ['Cards drawn “together” or “at once”: use combinations.', 'Drawn one by one and noted in order: use permutations, or combinations for both counts.']
        ],
        hooks: [
          ['Same yardstick top and bottom.', 'Ordered over ordered, or unordered over unordered.']
        ],
        mist: ['Using ${}^{n}P_r$ for $n(E)$ and ${}^{n}C_r$ for $n(S)$.',
          'Forgetting repeated letters when counting arrangements of a word.',
          'Adding cases that overlap instead of splitting into mutually exclusive cases.'],
        board: 'A three or four mark question on committees, cards or letters of a word.',
        jee: 'The core of Class 11 probability in JEE: arrangements with restrictions, selections from groups, and “same group” or “at least one” questions.',
        sim: 'comp'
      }
    ],
    SIMS: [
      { id: 'space', icon: '🎲', title: 'Sample spaces of coins and dice', desc: 'Pick an experiment and an event, see every outcome, and read $P(E) = n(E)/n(S)$, including the sure and impossible events.' },
      { id: 'alg', icon: '🧮', title: 'Not, or, and on a Venn diagram', desc: 'Choose two events on one die and an operation, see the region shaded, and test mutually exclusive and exhaustive.' },
      { id: 'add', icon: '➕', title: 'The addition rule', desc: 'Set $P(A)$, $P(B)$ and $P(A \\cap B)$, read every region of the Venn diagram, and see which numbers are impossible.' },
      { id: 'cards', icon: '🃏', title: 'King or heart? A pack of 52', desc: 'Pick two card events and count the union with and without the double-counted overlap.' },
      { id: 'comp', icon: '🔁', title: 'At least one: use the complement', desc: 'Change the number of trials and compare $1 - (q/t)^n$ with the wrong guess $n/t$, which passes 1.' },
      { id: 'freq', icon: '📈', title: 'Relative frequency settles down', desc: 'Seeded simulated runs of coins and dice: the relative frequency wanders early and settles near the probability.' }
    ],
    S: { sp: 'c2', sev: 'h1', aA: 'prime', aB: 'odd', aop: 'union', pA: 0.54, pB: 0.69, pAB: 0.35, rg: 'union', kA: 'king', kB: 'heart', cev: 'six', cn: 4, fx: 'head', fn: 500, fseed: 1 },
    SIM: SIM,
    sheet: [
      { title: 'Words to set language', head: ['Words in the question', 'Event', 'Probability'],
        rows: [
          ['not $A$', '$A^{\\prime}$', '$1 - P(A)$'],
          ['$A$ or $B$, at least one of them', '$A \\cup B$', '$P(A) + P(B) - P(A \\cap B)$'],
          ['$A$ and $B$, both', '$A \\cap B$', 'given, or found from the rule above'],
          ['$A$ but not $B$, only $A$', '$A \\cap B^{\\prime}$', '$P(A) - P(A \\cap B)$'],
          ['neither $A$ nor $B$', '$A^{\\prime} \\cap B^{\\prime}$', '$1 - P(A \\cup B)$'],
          ['exactly one of $A$, $B$', '$(A - B) \\cup (B - A)$', '$P(A) + P(B) - 2P(A \\cap B)$']
        ] },
      { title: 'Mutually exclusive or exhaustive?', head: ['', 'Mutually exclusive', 'Exhaustive'],
        rows: [
          ['Meaning', 'Cannot happen together', 'At least one must happen'],
          ['Test', '$A \\cap B = \\phi$', '$A \\cup B = S$'],
          ['Simplifies', '$P(A \\cup B) = P(A) + P(B)$', '$P(A \\cup B) = 1$'],
          ['Both at once', 'Complementary events, $B = A^{\\prime}$', '$P(A) + P(B) = 1$']
        ] }
    ],
    exam: {
      lead: 'Probability answers are short once the events are named correctly. Write each event in words and as a set before any number, and check that every answer lies between 0 and 1.',
      memory: ['An event is a subset of $S$; impossible event $\\phi$, sure event $S$.',
        'The meaning of $A^{\\prime}$, $A \\cup B$, $A \\cap B$ and $A - B$, and De Morgan’s laws.',
        'Mutually exclusive: $A \\cap B = \\phi$. Exhaustive: union is $S$.',
        'The three axioms of probability.',
        '$P(A^{\\prime}) = 1 - P(A)$ and $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.'],
      board: ['Name the events first: “Let $A$: the card is a king, $B$: the card is a heart.”',
        'Write the sets when the sample space is small, then count.',
        'State the rule ($P(A \\cup B) = \\dots$) before substituting.',
        'Give answers as fractions in lowest terms, or decimals as given in the question.',
        'For “which assignment is valid”, check both conditions: each value in $[0, 1]$ and total 1.'],
      jee: ['Decide ordered or unordered once, and count both $n(E)$ and $n(S)$ that way.',
        'For “at least one”, go straight to $1 - P(\\text{none})$.',
        'Split awkward events into mutually exclusive cases and add.',
        'Use the three-event addition rule for “at least one of three”.',
        'This chapter feeds Class 12 conditional probability and Bayes’ theorem: keep the set language sharp.'],
      plan: [['Day 1', 'Sample spaces (recap), events and their types, and the algebra of events. Use the first two labs.'],
        ['Day 2', 'Mutually exclusive and exhaustive events, and the axioms. Do the “valid assignment” questions.'],
        ['Day 3', 'Complement and addition rule. Use the addition-rule and cards labs, then the textbook exercise questions on these rules.'],
        ['Day 4', 'Probability by counting with permutations and combinations, and “at least one” questions. Finish with the memory cards.']]
    }
  });
})();
