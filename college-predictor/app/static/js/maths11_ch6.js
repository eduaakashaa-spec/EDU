/* Maths Studio (Class 11): Chapter 6, Permutations and Combinations. Content and labs; drawn by maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9', PINK = '#d9467a';
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function I(x, a, b) { return clamp(Math.round(+x) || 0, a, b); }
  var SIM = {}, BR = '<div style="height:9px"></div>';
  /* exact integer counting (every value used here stays below 2^53) */
  function fact(n) { var v = 1, i; for (i = 2; i <= n; i++) v *= i; return v; }
  function P(n, r) { if (r < 0 || r > n) return 0; var v = 1, i; for (i = 0; i < r; i++) v *= n - i; return v; }
  function C(n, r) { if (r < 0 || r > n) return 0; r = Math.min(r, n - r); var v = 1, i; for (i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); }
  function fmt(n) { return Number(n).toLocaleString('en-IN').replace(/,/g, '{,}'); }   /* Indian grouping, for TeX */
  function fmtT(n) { return Number(n).toLocaleString('en-IN'); }                   /* the same, for plain text and canvas */
  /* draw a row of boxes, each with a number inside and a caption below */
  function boxes(C, vals, caps, y, col) {
    var g = C.g, n = vals.length, gap = 18, w = Math.min(56, (C.w - 20 - gap * (n - 1)) / n), x0 = (C.w - (w * n + gap * (n - 1))) / 2, i;
    for (i = 0; i < n; i++) {
      var x = x0 + i * (w + gap);
      g.fillStyle = vals[i] > 0 ? '#fff3ea' : '#fde8e8'; g.fillRect(x, y, w, w); g.strokeStyle = vals[i] > 0 ? (col && col[i] || OR) : RED; g.lineWidth = 2; g.strokeRect(x, y, w, w);
      H.lab(g, String(vals[i]), x + w / 2, y + w / 2 + 7, vals[i] > 0 ? INK : RED, 'center', 'bold ' + (w < 40 ? 15 : 20) + 'px sans-serif');
      if (caps) H.lab(g, caps[i], x + w / 2, y + w + 14, GREY, 'center', '10px sans-serif');
      if (i < n - 1) H.lab(g, '×', x + w + gap / 2, y + w / 2 + 5, GREY, 'center', 'bold 14px sans-serif');
    }
    return w;
  }
  var ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

  /* ---- Lab 1: fundamental principle of counting with digit slots ---- */
  SIM.slots = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('zd', [['nz', 'Digits $1$ to $n$'], ['z', 'Digits $0$ to $n - 1$ (with zero)']]) + '</div><div class="oc-ctl">' + H.pills('rp', [['norep', 'No repetition'], ['rep', 'Repetition allowed']], undefined, 'or') + '</div>' +
        H.slider('sn', 'how many digits $n$ you may use', 2, 9, 1) + H.slider('sr', 'length of the number $r$', 1, 6, 1) +
        H.canvas('slots-cv', 140) + '<div class="oc-out" id="slots-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('slots-cv'); if (!Cv) return; var g = Cv.g;
      var n = I(S.sn, 2, 9), r = I(S.sr, 1, 6), z = S.zd === 'z', rep = S.rp === 'rep', ch = [], i, tot = 1;
      for (i = 0; i < r; i++) { var c = rep ? (i === 0 && z ? n - 1 : n) : (i === 0 ? (z ? n - 1 : n) : n - i); c = Math.max(0, c); ch.push(c); tot *= c; }
      var digs = []; for (i = 0; i < n; i++) digs.push(z ? i : i + 1);
      boxes(Cv, ch, ORD.slice(0, r).map(function (s) { return s + ' place'; }), 34, null);
      H.labIn(g, 'digits: ' + digs.join(', '), Cv.w / 2, 18, NAVY, 'center', 'bold 12px sans-serif', Cv.w);
      /* listing check: count every string of length r and keep the valid ones */
      var brute = null;
      if (Math.pow(n, r) <= 600000) {
        brute = 0; var idx = []; for (i = 0; i < r; i++) idx.push(0);
        while (true) {
          var okk = !(z && idx[0] === 0);
          if (okk && !rep) { var seen = {}; for (i = 0; i < r; i++) { if (seen[idx[i]]) { okk = false; break; } seen[idx[i]] = 1; } }
          if (okk) brute++;
          var k = r - 1; while (k >= 0 && idx[k] === n - 1) { idx[k] = 0; k--; } if (k < 0) break; idx[k]++;
        }
      }
      var h = H.rich('<b>Form ' + r + '-digit numbers</b> from the digits ' + digs.join(', ') + ', ' + (rep ? 'repetition allowed.' : 'each digit used at most once.')) + BR;
      if (z) h += H.rich('<b>Fill the restricted place first:</b> the 1st place cannot be 0, so it has $' + (n - 1) + '$ choices.') + BR;
      if (!rep && r > 1) h += H.rich('Without repetition, each later place has one choice fewer' + (z ? ', but 0 is now allowed, so the 2nd place again has $' + (n - 1) + '$ choices.' : '.')) + BR;
      if (rep && r > 1) h += H.rich('With repetition, every later place has all $' + n + '$ digits again.') + BR;
      h += 'Fundamental principle of counting: ' + H.tex(ch.join(' \\times ') + ' = ' + fmt(tot)) + BR;
      if (!rep && r > n) h += H.rich('<b>Zero.</b> There are only $' + n + '$ digits, so a ' + r + '-digit number cannot use different digits in every place.') + BR;
      else if (!rep && !z) h += H.rich('This is $^{' + n + '}P_{' + r + '} = \\dfrac{' + n + '!}{' + (n - r) + '!} = ' + fmt(P(n, r)) + '$.') + BR;
      else if (rep && !z) h += H.rich('This is $' + n + '^{' + r + '} = ' + fmt(tot) + '$: with repetition the count is $n^r$, not $^nP_r$.') + BR;
      if (brute !== null) h += H.rich('<b>Check by listing:</b> a computer wrote out all ' + fmtT(Math.pow(n, r)) + ' strings of length ' + r + ' and kept ' + fmtT(brute) + ' valid ones' + (brute === tot ? ', the same answer.' : '.'));
      out('slots-out', h);
    }
  };

  /* ---- Lab 2: nPr with the actual arrangements ---- */
  var LET = 'ABCDEFGH';
  function arrangements(n, r, cap) {
    var res = [], used = [], cur = [];
    (function go() { if (res.length >= cap) return; if (cur.length === r) { res.push(cur.join('')); return; }
      for (var i = 0; i < n; i++) if (!used[i]) { used[i] = true; cur.push(LET[i]); go(); cur.pop(); used[i] = false; if (res.length >= cap) return; } })();
    return res;
  }
  SIM.perm = {
    html: function () {
      return H.slider('pn', 'number of different objects $n$', 1, 8, 1) + H.slider('pr', 'number of places $r$', 1, 8, 1) +
        H.canvas('perm-cv', 140) + '<div class="oc-out" id="perm-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('perm-cv'); if (!Cv) return; var g = Cv.g;
      var n = I(S.pn, 1, 8), r = I(S.pr, 1, 8), ch = [], i;
      for (i = 0; i < r; i++) ch.push(Math.max(0, n - i));
      H.labIn(g, 'objects: ' + LET.slice(0, n).split('').join(', '), Cv.w / 2, 18, NAVY, 'center', 'bold 12px sans-serif', Cv.w);
      boxes(Cv, ch, ORD.slice(0, r).map(function (s) { return s + ' place'; }), 34, null);
      var npr = P(n, r), h;
      if (r > n) { h = H.rich('<b>$r > n$:</b> you cannot fill ' + r + ' places with ' + n + ' different objects without repeating, so $^{' + n + '}P_{' + r + '} = 0$ (the formula is defined only for $0 \\le r \\le n$).'); out('perm-out', h); return; }
      h = H.rich('The 1st place can take any of the $' + n + '$ objects, the 2nd any of the $' + (n - 1) + '$ left, and so on down to $' + (n - r + 1) + '$ for the ' + ORD[r - 1] + ' place.') + BR;
      h += H.tex('^{' + n + '}P_{' + r + '} = ' + ch.join(' \\times ') + ' = \\dfrac{' + n + '!}{(' + n + ' - ' + r + ')!} = \\dfrac{' + fmt(fact(n)) + '}{' + fmt(fact(n - r)) + '} = ' + fmt(npr)) + BR;
      h += H.rich('Same objects, order ignored: $^{' + n + '}C_{' + r + '} = ' + fmt(C(n, r)) + '$ selections. Each selection can be arranged in $' + r + '! = ' + fmt(fact(r)) + '$ ways, so') + ' ' + H.tex('^{' + n + '}P_{' + r + '} = ' + r + '! \\times {}^{' + n + '}C_{' + r + '} = ' + fmt(fact(r)) + ' \\times ' + fmt(C(n, r)) + ' = ' + fmt(npr)) + BR;
      var list = arrangements(n, r, 60);
      h += H.rich('<b>' + (npr <= 60 ? 'All ' + fmtT(npr) + ' arrangements' : 'The first 60 of ' + fmtT(npr) + ' arrangements') + '</b> (in dictionary order):') + '<div class="oc-mono" style="font-size:12px;line-height:1.7;word-break:break-word;margin-top:4px">' + list.join(' &nbsp;') + (npr > 60 ? ' &nbsp;…' : '') + '</div>';
      if (r === n) h += H.rich('With $r = n$ every object is used: $^{' + n + '}P_{' + n + '} = ' + n + '! = ' + fmt(fact(n)) + '$, because $0! = 1$.');
      out('perm-out', h);
    }
  };

  /* ---- Lab 3: words with repeated letters ---- */
  var WORDS = ['INDIA', 'BANANA', 'ALLAHABAD', 'EXAMINATION', 'MISSISSIPPI', 'INDEPENDENCE', 'ASSASSINATION'];
  function isV(ch) { return 'AEIOU'.indexOf(ch) > -1; }
  function counts(str) { var m = {}, o = []; str.split('').forEach(function (c) { if (!m[c]) { m[c] = 0; o.push(c); } m[c]++; }); return { m: m, o: o }; }
  function arr(cs) { var tot = 0, d = 1; cs.forEach(function (c) { tot += c; d *= fact(c); }); return { n: tot, d: d, v: fact(tot) / d }; }
  function repTex(o, m) { var r = o.filter(function (c) { return m[c] > 1; }); return r.length ? r.map(function (c) { return m[c] + '!'; }).join('\\,') : '1'; }
  SIM.word = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('ww', WORDS.map(function (w) { return [w, w]; })) + '</div><div class="oc-ctl">' + H.pills('wc', [['none', 'All arrangements'], ['vtog', 'Vowels together'], ['start', 'Starting with the first letter']], undefined, 'or') + '</div>' +
        H.canvas('word-cv', 150) + '<div class="oc-out" id="word-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('word-cv'); if (!Cv) return; var g = Cv.g;
      var w = WORDS.indexOf(S.ww) > -1 ? S.ww : 'ALLAHABAD', cond = S.wc || 'none', L = w.split(''), n = L.length, K = counts(w), i;
      var tw = Math.min(34, (Cv.w - 16) / n - 3), x0 = (Cv.w - n * (tw + 3)) / 2, order = L.slice();
      if (cond === 'vtog') order = L.filter(function (c) { return !isV(c); }).concat(L.filter(isV));
      H.lab(g, cond === 'vtog' ? 'vowels glued into one block' : 'the word', 8, 14, GREY, 'left', '11px sans-serif');
      for (i = 0; i < n; i++) { var c = order[i], x = x0 + i * (tw + 3); g.fillStyle = isV(c) ? '#ffe3cf' : '#dbe6fb'; g.fillRect(x, 24, tw, tw); g.strokeStyle = isV(c) ? OR : NAVY; g.lineWidth = 1.5; g.strokeRect(x, 24, tw, tw); H.lab(g, c, x + tw / 2, 24 + tw / 2 + 5, INK, 'center', 'bold ' + (tw < 24 ? 12 : 15) + 'px sans-serif'); }
      if (cond === 'vtog') { var nv = L.filter(isV).length, bx = x0 + (n - nv) * (tw + 3) - 2; g.strokeStyle = OR; g.lineWidth = 3; g.strokeRect(bx, 21, nv * (tw + 3) + 1, tw + 6); }
      if (cond === 'start') { g.strokeStyle = GREEN; g.lineWidth = 3; g.strokeRect(x0 - 2, 21, tw + 4, tw + 6); H.labIn(g, 'fixed', x0 + tw / 2, 24 + tw + 16, GREEN, 'center', 'bold 10px sans-serif', Cv.w); }
      var bw = Math.min(64, (Cv.w - 16) / K.o.length - 6), bx0 = (Cv.w - K.o.length * (bw + 6)) / 2, yb = 24 + tw + 30;
      K.o.forEach(function (c, j) { var x = bx0 + j * (bw + 6); g.fillStyle = K.m[c] > 1 ? '#fff3ea' : '#f4f5f8'; g.fillRect(x, yb, bw, 34); g.strokeStyle = K.m[c] > 1 ? OR : '#c9cfdd'; g.lineWidth = 1.2; g.strokeRect(x, yb, bw, 34);
        H.lab(g, c, x + bw / 2, yb + 15, INK, 'center', 'bold 13px sans-serif'); H.lab(g, '× ' + K.m[c], x + bw / 2, yb + 29, K.m[c] > 1 ? OR : GREY, 'center', '10px sans-serif'); });
      var all = arr(K.o.map(function (c) { return K.m[c]; })), h;
      h = H.rich('<b>' + w + '</b> has $' + n + '$ letters: ' + K.o.map(function (c) { return c + (K.m[c] > 1 ? ' (' + K.m[c] + ' times)' : ''); }).join(', ') + '.') + BR;
      h += H.rich('If all letters were different there would be $' + n + '! = ' + fmt(fact(n)) + '$ arrangements. Swapping equal letters gives the same word, so divide by the factorial of each repeat count:') + BR;
      h += H.tex('\\dfrac{' + n + '!}{' + repTex(K.o, K.m) + '} = \\dfrac{' + fmt(fact(n)) + '}{' + fmt(all.d) + '} = ' + fmt(all.v)) + BR;
      if (cond === 'vtog') {
        var V = counts(L.filter(isV).join('')), Kc = counts(L.filter(function (c) { return !isV(c); }).join('')), nv2 = L.filter(isV).length;
        var outer = arr(Kc.o.map(function (c) { return Kc.m[c]; }).concat([1])), inner = arr(V.o.map(function (c) { return V.m[c]; }));
        h += H.rich('<b>Vowels together:</b> glue the $' + nv2 + '$ vowels into one block. That leaves $' + (n - nv2) + '$ consonants + 1 block $= ' + outer.n + '$ objects, then arrange the vowels inside the block.') + BR;
        h += H.tex('\\dfrac{' + outer.n + '!}{' + repTex(Kc.o, Kc.m) + '} \\times \\dfrac{' + nv2 + '!}{' + repTex(V.o, V.m) + '} = ' + fmt(outer.v) + ' \\times ' + fmt(inner.v) + ' = ' + fmt(outer.v * inner.v)) + BR;
        h += H.rich('So $' + fmt(all.v) + ' - ' + fmt(outer.v * inner.v) + ' = ' + fmt(all.v - outer.v * inner.v) + '$ arrangements do not have all the vowels together.');
      } else if (cond === 'start') {
        var f = L[0], m2 = {}; K.o.forEach(function (c) { m2[c] = K.m[c]; }); m2[f]--;
        var rest = arr(K.o.map(function (c) { return m2[c]; }));
        h += H.rich('<b>Starting with ' + f + ':</b> fix one ' + f + ' in the first place and arrange the other $' + (n - 1) + '$ letters, ' + (m2[f] === 0 ? 'where ' + f + ' no longer appears.' : 'where ' + f + ' now appears ' + m2[f] + (m2[f] === 1 ? ' time.' : ' times.'))) + BR;
        h += H.tex('\\dfrac{' + (n - 1) + '!}{' + repTex(K.o, m2) + '} = ' + fmt(rest.v)) + BR + H.rich('That is $\\dfrac{' + K.m[f] + '}{' + n + '}$ of all the arrangements, as expected: ' + K.m[f] + ' of the ' + n + ' letters ' + (K.m[f] === 1 ? 'is ' : 'are ') + f + '.');
      } else h += H.rich('The repeated letters are the ones in orange boxes. A letter that appears once contributes $1! = 1$ and can be left out of the denominator.');
      out('word-out', h);
    }
  };

  /* ---- Lab 4: together, not together, no two together ---- */
  SIM.seat = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('sm', [['any', 'No condition'], ['tog', 'All girls together'], ['nott', 'Girls not all together'], ['gap', 'No two girls together'], ['alt', 'Boys and girls alternate']]) + '</div>' +
        H.slider('sb', 'boys', 1, 6, 1) + H.slider('sg', 'girls', 1, 5, 1) + H.canvas('seat-cv', 130) + '<div class="oc-out" id="seat-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('seat-cv'); if (!Cv) return; var g = Cv.g;
      var b = I(S.sb, 1, 6), gl = I(S.sg, 1, 5), m = S.sm || 'any', n = b + gl, i, row = [], h;
      if (m === 'tog' || m === 'nott') { row.push('B1'); for (i = 1; i <= gl; i++) row.push('G' + i); for (i = 2; i <= b; i++) row.push('B' + i); }
      else if (m === 'gap') { for (i = 0; i <= b; i++) { if (i < gl) row.push('G' + (i + 1)); if (i < b) row.push('B' + (i + 1)); } for (i = b + 1; i < gl; i++) row.push('G' + (i + 1)); }
      else { var nb = 0, ng = 0, turnG = gl > b; while (nb < b || ng < gl) { if ((turnG && ng < gl) || nb >= b) { ng++; row.push('G' + ng); } else { nb++; row.push('B' + nb); } turnG = !turnG; } }
      var sw = Math.min(40, (Cv.w - 16) / n - 4), x0 = (Cv.w - n * (sw + 4)) / 2, y = 40;
      row.forEach(function (s, k) { var x = x0 + k * (sw + 4), boy = s[0] === 'B'; g.fillStyle = boy ? '#dbe6fb' : '#fbdbe7'; g.beginPath(); g.arc(x + sw / 2, y + sw / 2, sw / 2, 0, 7); g.fill(); g.strokeStyle = boy ? NAVY : PINK; g.lineWidth = 1.6; g.stroke(); H.lab(g, s, x + sw / 2, y + sw / 2 + 4, INK, 'center', 'bold ' + (sw < 30 ? 9 : 11) + 'px sans-serif'); });
      if (m === 'tog' || m === 'nott') { var gx = x0 + (sw + 4) - 2; g.strokeStyle = OR; g.lineWidth = 2.5; g.strokeRect(gx, y - 4, gl * (sw + 4), sw + 8); H.labIn(g, 'one block', gx + gl * (sw + 4) / 2, y - 10, OR, 'center', 'bold 10px sans-serif', Cv.w); }
      H.labIn(g, m === 'gap' ? 'seat the boys first; girls go in the gaps between and at the ends' : 'one possible arrangement', Cv.w / 2, 18, GREY, 'center', '11px sans-serif', Cv.w);
      var tot = fact(n), tg = fact(b + 1) * fact(gl);
      h = H.rich('<b>' + b + ' boys and ' + gl + ' girls</b> in a row of ' + n + ' seats. With no condition: $' + n + '! = ' + fmt(tot) + '$.') + BR;
      if (m === 'tog') h += H.rich('Tie the girls into one block: $' + b + '$ boys + 1 block $= ' + (b + 1) + '$ objects, then the girls inside the block.') + BR + H.tex((b + 1) + '! \\times ' + gl + '! = ' + fmt(fact(b + 1)) + ' \\times ' + fmt(fact(gl)) + ' = ' + fmt(tg)) + (gl === 1 ? BR + H.rich('With one girl, “together” is no condition at all, so the answer equals $' + n + '!$.') : '');
      else if (m === 'nott') h += H.rich('<b>Use the complement:</b> all arrangements minus those with all the girls together.') + BR + H.tex(n + '! - ' + (b + 1) + '! \\times ' + gl + '! = ' + fmt(tot) + ' - ' + fmt(tg) + ' = ' + fmt(tot - tg)) + BR +
        H.rich('<b>Careful:</b> “not all together” is not the same as “no two together”. Here two girls may still sit side by side.' + (gl === 1 ? ' With one girl the answer is 0.' : ''));
      else if (m === 'gap') {
        var gp = P(b + 1, gl);
        h += H.rich('<b>Gap method:</b> seat the boys first in $' + b + '! = ' + fmt(fact(b)) + '$ ways. They make $' + (b + 1) + '$ gaps (between them and at both ends). Choose and fill $' + gl + '$ different gaps with the girls: $^{' + (b + 1) + '}P_{' + gl + '}$ ways.') + BR +
          H.tex(b + '! \\times {}^{' + (b + 1) + '}P_{' + gl + '} = ' + fmt(fact(b)) + ' \\times ' + fmt(gp) + ' = ' + fmt(fact(b) * gp)) + (gl > b + 1 ? BR + H.rich('<b>Impossible:</b> there are more girls than gaps, so the count is 0.') : '');
      } else if (m === 'alt') {
        var av = b === gl ? 2 * fact(b) * fact(gl) : Math.abs(b - gl) === 1 ? fact(b) * fact(gl) : 0;
        h += (b === gl ? H.rich('Equal numbers: the row can start with a boy or with a girl (2 patterns), then arrange the boys and the girls in their seats.') + BR + H.tex('2 \\times ' + b + '! \\times ' + gl + '! = ' + fmt(av)) :
          Math.abs(b - gl) === 1 ? H.rich('One more ' + (b > gl ? 'boy' : 'girl') + ', so the row must start and end with a ' + (b > gl ? 'boy' : 'girl') + ': only 1 pattern.') + BR + H.tex(b + '! \\times ' + gl + '! = ' + fmt(av)) :
          H.rich('<b>Impossible:</b> alternating needs the numbers of boys and girls to differ by at most 1. Count $= 0$.'));
      } else h += H.rich('Every person is different, so this is $^{' + n + '}P_{' + n + '} = ' + n + '!$. Choose a condition to see how it changes the count.');
      out('seat-out', h);
    }
  };

  /* ---- Lab 5: nCr on Pascal's triangle ---- */
  SIM.pascal = {
    html: function () {
      return H.slider('cn', '$n$', 0, 12, 1) + H.slider('cr', '$r$', 0, 12, 1) + H.canvas('pascal-cv', 300) + '<div class="oc-out" id="pascal-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('pascal-cv'); if (!Cv) return; var g = Cv.g;
      var n = I(S.cn, 0, 12), r0 = I(S.cr, 0, 12), r = Math.min(r0, n), rows = Math.max(n, 4) + 1, cw = Math.min(46, (Cv.w - 8) / rows), rh = Math.min(26, (Cv.h - 16) / rows), k, j;
      for (k = 0; k < rows; k++) for (j = 0; j <= k; j++) {
        var x = Cv.w / 2 + (j - k / 2) * cw, y = 12 + k * rh, v = C(k, j), hit = k === n && j === r, par = n > 0 && k === n - 1 && (j === r || j === r - 1), mir = k === n && j === n - r && !hit;
        g.fillStyle = hit ? OR : par ? '#9db8ee' : mir ? '#ffe3cf' : k > n ? '#f8f9fb' : '#eef1f7'; g.fillRect(x - cw / 2 + 1, y, cw - 2, rh - 2);
        H.lab(g, String(v), x, y + rh / 2 + 3, hit ? '#fff' : k > n ? '#c3c9d6' : INK, 'center', (hit ? 'bold ' : '') + (cw < 30 || v > 99 ? 9 : 11) + 'px sans-serif');
      }
      var h = '';
      if (r0 > n) h += H.rich('<b>$r$ cannot be more than $n$</b>, so $r$ is taken as $' + n + '$ here.') + BR;
      var v = C(n, r);
      h += H.tex('^{' + n + '}C_{' + r + '} = \\dfrac{' + n + '!}{' + r + '!\\,(' + n + ' - ' + r + ')!} = \\dfrac{' + fmt(fact(n)) + '}{' + fmt(fact(r)) + ' \\times ' + fmt(fact(n - r)) + '} = ' + v) + BR;
      h += H.rich('<b>Symmetry:</b> choosing $' + r + '$ to take is choosing $' + (n - r) + '$ to leave, so $^{' + n + '}C_{' + r + '} = {}^{' + n + '}C_{' + (n - r) + '} = ' + v + '$' + (r !== n - r ? ' (the light orange cell).' : '; here $r = n - r$, the middle of the row.')) + BR;
      if (n >= 1 && r >= 1 && r <= n - 1) h += H.rich('<b>Pascal’s rule:</b> the two blue cells above add up to it: $^{' + (n - 1) + '}C_{' + (r - 1) + '} + {}^{' + (n - 1) + '}C_{' + r + '} = ' + C(n - 1, r - 1) + ' + ' + C(n - 1, r) + ' = ' + v + '$.') + BR;
      else h += H.rich('At the ends of a row $^{n}C_0 = {}^{n}C_n = 1$: one way to choose nothing, one way to choose everything.') + BR;
      h += H.rich('<b>Link with permutations:</b> $^{' + n + '}P_{' + r + '} = ' + r + '! \\times {}^{' + n + '}C_{' + r + '} = ' + fmt(fact(r)) + ' \\times ' + v + ' = ' + fmt(P(n, r)) + '$.') + BR;
      h += H.rich('<b>Row total:</b> $^{' + n + '}C_0 + {}^{' + n + '}C_1 + \\dots + {}^{' + n + '}C_{' + n + '} = 2^{' + n + '} = ' + fmt(Math.pow(2, n)) + '$, the number of all subsets of $' + n + '$ objects.');
      out('pascal-out', h);
    }
  };

  /* ---- Lab 6: committees with "at least", "exactly", "at most" ---- */
  SIM.comm = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('qm', [['any', 'Any'], ['atl', 'At least $w$ women'], ['exa', 'Exactly $w$ women'], ['atm', 'At most $w$ women']]) + '</div>' +
        H.slider('qM', 'men available', 1, 8, 1) + H.slider('qW', 'women available', 1, 8, 1) + H.slider('qk', 'committee size', 1, 8, 1) + (S.qm !== 'any' ? H.slider('qw', '$w$', 0, 8, 1) : '') +
        H.canvas('comm-cv', 200) + '<div class="oc-out" id="comm-out"></div>';
    },
    update: function () {
      var Cv = H.ctx2d('comm-cv'); if (!Cv) return; var g = Cv.g;
      var M = I(S.qM, 1, 8), W = I(S.qW, 1, 8), k = Math.min(I(S.qk, 1, 8), M + W), w = Math.min(I(S.qw, 0, 8), k), mode = S.qm || 'any', i;
      var lo = Math.max(0, k - M), hi = Math.min(k, W), cases = [], tot = C(M + W, k), mx = 1;
      for (i = lo; i <= hi; i++) { var inn = mode === 'any' || (mode === 'atl' ? i >= w : mode === 'exa' ? i === w : i <= w); var v = C(W, i) * C(M, k - i); cases.push({ i: i, v: v, inn: inn }); mx = Math.max(mx, v); }
      var bw = Math.min(60, (Cv.w - 20) / cases.length - 8), x0 = (Cv.w - cases.length * (bw + 8)) / 2, base = Cv.h - 40;
      H.line(g, 8, base, Cv.w - 8, base, INK, 1.2);
      cases.forEach(function (c, j) { var x = x0 + j * (bw + 8), bh = (base - 30) * c.v / mx; g.fillStyle = c.inn ? OR : '#d9dee9'; g.fillRect(x, base - bh, bw, bh);
        H.lab(g, fmtT(c.v), x + bw / 2, base - bh - 5, c.inn ? INK : GREY, 'center', (bw < 34 ? '9px' : '11px') + ' sans-serif');
        H.lab(g, c.i + 'W', x + bw / 2, base + 14, PINK, 'center', 'bold 11px sans-serif'); H.lab(g, (k - c.i) + 'M', x + bw / 2, base + 27, NAVY, 'center', 'bold 11px sans-serif'); });
      var sel = cases.filter(function (c) { return c.inn; }), sum = sel.reduce(function (a, c) { return a + c.v; }, 0);
      var h = H.rich('<b>Choose ' + k + ' people</b> from $' + M + '$ men and $' + W + '$ women. Any choice at all: $^{' + (M + W) + '}C_{' + k + '} = ' + fmt(tot) + '$.') + BR;
      h += H.rich('Split by the number of women. Each case is a product: choose the women <b>and</b> choose the men. Different cases are added (<b>or</b>).') + BR;
      if (!sel.length) h += H.rich('<b>No case fits the condition</b>, so the count is 0.');
      else {
        h += H.tex(sel.map(function (c) { return '{}^{' + W + '}C_{' + c.i + '}\\,{}^{' + M + '}C_{' + (k - c.i) + '}'; }).join(' + ')) + BR;
        h += H.tex('= ' + sel.map(function (c) { return C(W, c.i) + ' \\times ' + C(M, k - c.i); }).join(' + ') + ' = ' + fmt(sum)) + BR;
      }
      if (mode === 'any') h += H.rich('<b>Check:</b> adding every case gives $' + fmt(sum) + ' = {}^{' + (M + W) + '}C_{' + k + '}$.');
      if (mode === 'atl' && w > lo && sel.length) { var below = tot - sum; h += H.rich('<b>Complement check:</b> all choices minus those with fewer than $' + w + '$ women: $' + fmt(tot) + ' - ' + fmt(below) + ' = ' + fmt(sum) + '$. Use this when there are fewer “bad” cases than good ones.'); }
      if (mode === 'atl' && w <= lo) h += H.rich('Every possible committee already has at least $' + w + '$ women' + (lo > 0 ? ' (there are only ' + M + ' men)' : '') + ', so the answer is all $' + fmt(tot) + '$.');
      out('comm-out', h);
    }
  };

  M11start({
    id: 'ch6', n: 6, title: 'Permutations and Combinations',
    start: {
      lead: 'This chapter is about counting without listing. Every question rests on one idea, the fundamental principle of counting: if one job can be done in $m$ ways and then a second in $n$ ways, both can be done in $m \\times n$ ways. Permutations count arrangements, where order matters; combinations count selections, where it does not. Most mistakes come from choosing the wrong one, so for every question first ask: does the order matter?',
      steps: [
        ['Start with the fundamental principle.', 'Draw one box for each place, write the number of choices in each box, fill the restricted box first, and multiply.'],
        ['Learn factorial notation.', '$n! = n(n-1)\\cdots 2 \\cdot 1$, $0! = 1$ and $n! = n \\cdot (n-1)!$. Simplify factorial expressions by cancelling, never by multiplying out.'],
        ['Permutations of different objects.', '$^nP_r = \\dfrac{n!}{(n-r)!}$, and $n^r$ when repetition is allowed.'],
        ['Permutations with repeated objects.', 'Divide $n!$ by $p!\\,q!\\cdots$ for the letters that repeat (MISSISSIPPI, ALLAHABAD).'],
        ['Conditions: together, apart, fixed places.', 'Glue objects into a block for “together”; use the complement or the gap method for “apart”.'],
        ['Combinations.', '$^nC_r = \\dfrac{n!}{r!(n-r)!}$, its link $^nP_r = r!\\,{}^nC_r$, and the identities $^nC_r = {}^nC_{n-r}$ and Pascal’s rule.'],
        ['Selection problems, then the JEE extras.', 'Committees with “at least” and “at most”, then select-then-arrange. JEE students add circular arrangements, identical objects and divisors.']
      ],
      note: 'The CBSE 2025-26 syllabus names: fundamental principle of counting, factorial $n$, permutations and combinations, derivation of the formulae for $^nP_r$ and $^nC_r$ and their connections, and simple applications. Nothing from this chapter is in the list of deleted portions. Circular permutations, distribution of identical objects and counting divisors are not in the NCERT chapter; they are collected in one topic marked JEE.',
      facts: [
        ['m \\times n', 'Fundamental principle: one job in $m$ ways, then another in $n$ ways'],
        ['^nP_r = \\dfrac{n!}{(n-r)!}', 'Arrangements of $r$ out of $n$ different objects'],
        ['n^r', 'Arrangements of $r$ places from $n$ objects with repetition allowed'],
        ['\\dfrac{n!}{p_1!\\,p_2!\\cdots p_k!}', 'Arrangements of $n$ objects with repeats $p_1, p_2, \\dots$'],
        ['^nC_r = \\dfrac{n!}{r!\\,(n-r)!}', 'Selections of $r$ out of $n$ different objects'],
        ['^nP_r = r! \\times {}^nC_r', 'Arranging = selecting, then ordering']
      ],
      board: ['A steady scorer with a clear method', 'Expect MCQs on $^nC_r$ identities and simple counts, a short answer on words with repeated letters or on numbers formed from digits, and a longer question on selections with conditions (committees, cards, select-then-arrange). Marks are given for the method: which formula and why.'],
      jee: 'JEE Main asks permutations and combinations directly (words in dictionary order, committees with conditions, distributing objects) and uses it inside probability and the binomial theorem.'
    },
    T: [
      {
        id: 'fpc', icon: '🧮', name: 'Fundamental principle of counting',
        idea: 'If an event can happen in $m$ different ways, and after it a second event can happen in $n$ different ways, then the two together can happen in $m \\times n$ ways. The rule extends to any number of events. In practice draw one box for each place (each digit of a number, each letter of a code), write the number of choices in each box, and multiply. When one place has a restriction (cannot start with 0, must be even), fill that box first. When the cases are separate alternatives (a number has 2 digits <b>or</b> 3 digits), add the counts of the cases.',
        f: [
          ['m \\times n', 'Multiplication principle: “this <b>and then</b> that”.'],
          ['m_1 \\times m_2 \\times \\dots \\times m_k', 'Any number of events, one after another.'],
          ['m + n', 'Addition principle: “this <b>or</b> that”, when the two cannot happen together.'],
          ['n^r', 'Fill $r$ places from $n$ objects, repetition allowed.'],
          ['n(n-1)(n-2)\\cdots(n-r+1)', 'Fill $r$ places from $n$ objects, no repetition.']
        ],
        ex: [
          { tag: '2 marks', q: 'How many 4-letter codes can be formed using the first 10 letters of the English alphabet, if no letter is repeated?',
            steps: ['Four places. The 1st can take any of 10 letters.', 'With no repetition, the 2nd has 9 choices, the 3rd 8 and the 4th 7.', 'By the fundamental principle: $10 \\times 9 \\times 8 \\times 7$.'],
            ans: '$5040$ codes.' },
          { tag: '2 marks', q: 'How many 3-digit even numbers can be formed from the digits 1, 2, 3, 4, 5, 6 if the digits can be repeated?',
            steps: ['The restricted place is the units place: it must be 2, 4 or 6, so 3 choices. Fill it first.', 'The tens and hundreds places can each take any of the 6 digits.', 'Total $= 6 \\times 6 \\times 3$.'],
            ans: '$108$ numbers.' },
          { tag: '3 marks', q: 'How many 3-digit numbers with distinct digits can be formed from 0, 1, 2, …, 9?',
            steps: ['The hundreds place cannot be 0: 9 choices.', 'The tens place can be any digit except the one used, including 0: 9 choices.', 'The units place: 8 choices left.', 'Total $= 9 \\times 9 \\times 8$.'],
            ans: '$648$ numbers.' }
        ],
        rules: [
          ['“And” multiplies, “or” adds.', 'Add only when the cases do not overlap; otherwise you count some outcomes twice.'],
          ['Fill the restricted place first.', 'If two places have restrictions that affect each other (an even number with no repeats and a 0 available), split into cases.']
        ],
        hooks: [
          ['Boxes, then multiply.', 'Draw a box for every place before you write any formula.'],
          ['Zero is shy of the front.', 'A number cannot begin with 0, so the first box loses one choice.']
        ],
        mist: ['Forgetting that 0 cannot be the first digit.',
          'Using $n \\times n \\times n$ when repetition is not allowed, or the other way round.',
          'Multiplying the counts of alternative cases instead of adding them.'],
        board: 'A 1 or 2 mark question on numbers, codes, licence plates, flags or signals using the fundamental principle.',
        jee: 'Numbers with conditions such as “divisible by 5” or “greater than 4000”, where you split into cases and fill the restricted places first.',
        sim: 'slots'
      },
      {
        id: 'fact', icon: '❗', name: 'Factorial notation',
        idea: 'The product of the first $n$ natural numbers is written $n!$ and read “$n$ factorial”. So $5!$ is 5 × 4 × 3 × 2 × 1, which is 120. Since $n! = n \\times (n-1)!$, the value $0! = 1$ is chosen so that this rule still works for $n = 1$; it also makes the permutation and combination formulas work when $r = n$ or $r = 0$. Factorials grow very fast, so expressions are simplified by cancelling a common factorial, not by multiplying out.',
        f: [
          ['n! = n(n-1)(n-2)\\cdots 2 \\cdot 1', 'Definition, for natural numbers $n$.'],
          ['0! = 1', 'By definition.'],
          ['n! = n \\cdot (n-1)! = n(n-1)\\cdot(n-2)!', 'Peel off factors until the smaller factorial matches.'],
          ['\\dfrac{n!}{(n-r)!} = n(n-1)\\cdots(n-r+1)', 'Cancelling leaves $r$ factors, counting down from $n$.']
        ],
        ex: [
          { tag: '1 mark', q: 'Evaluate $\\dfrac{8!}{6!\\,2!}$.',
            steps: ['Write $8! = 8 \\times 7 \\times 6!$ and cancel $6!$.', '$\\dfrac{8 \\times 7}{2!} = \\dfrac{56}{2}$.'],
            ans: '$28$.' },
          { tag: '2 marks', q: 'Find $x$ if $\\dfrac{1}{8!} + \\dfrac{1}{9!} = \\dfrac{x}{10!}$.',
            steps: ['Multiply every term by $10!$.', '$\\dfrac{10!}{8!} = 10 \\times 9 = 90$ and $\\dfrac{10!}{9!} = 10$.', 'So $90 + 10 = x$.'],
            ans: '$x = 100$.' }
        ],
        rules: [
          ['Cancel to the smaller factorial.', '$(n+1)! = (n+1)\\,n!$, but $(2n)!$ is not $2 \\cdot n!$.'],
          ['$n!$ is defined only for whole numbers $n \\ge 0$.', 'There is no $(-1)!$; an answer that needs one means $r > n$ or a slip in the algebra.']
        ],
        hooks: [
          ['Factorial is a countdown.', '$5! = 5, 4, 3, 2, 1$ multiplied together.'],
          ['Zero factorial is one.', 'There is exactly one way to arrange nothing.']
        ],
        mist: ['Writing $0! = 0$.',
          'Writing $(2n)! = 2 \\cdot n!$ or $\\dfrac{8!}{4!} = 2!$.',
          'Multiplying out large factorials instead of cancelling.'],
        board: 'A 1 mark question to evaluate or simplify a factorial expression, or to find $n$ from an equation in factorials.',
        jee: 'Factorials appear in every formula of this chapter and of the binomial theorem; JEE also uses the number of times a prime divides $n!$.',
        sim: 'perm'
      },
      {
        id: 'perm', icon: '🔢', name: 'Permutations of distinct objects',
        idea: 'A permutation is an arrangement of objects in a definite order. To arrange $r$ of $n$ different objects, the 1st place can be filled in $n$ ways, the 2nd in $n - 1$, and so on to $n - r + 1$ for the $r$th place. Multiplying gives $^nP_r = \\dfrac{n!}{(n-r)!}$ for $0 \\le r \\le n$. Arranging all $n$ gives $^nP_n = n!$. If repetition is allowed, every place has all $n$ choices and the count is $n^r$.',
        f: [
          ['^nP_r = \\dfrac{n!}{(n-r)!}', 'Arrangements of $r$ out of $n$ different objects, $0 \\le r \\le n$, no repetition.'],
          ['^nP_n = n!,\\quad {}^nP_0 = 1', 'All $n$ objects arranged; and the empty arrangement.'],
          ['n^r', 'Arrangements of $r$ places from $n$ objects when repetition is allowed.'],
          ['^nP_r = n \\cdot {}^{n-1}P_{r-1}', 'Fix the first place, arrange the rest.']
        ],
        ex: [
          { tag: '2 marks', q: 'How many 4-digit numbers can be formed using the digits 1 to 9 if no digit is repeated?',
            steps: ['We arrange 4 of the 9 different digits; order matters.', '$^9P_4 = \\dfrac{9!}{5!} = 9 \\times 8 \\times 7 \\times 6$.'],
            ans: '$3024$ numbers.' },
          { tag: '3 marks', q: 'Find $n$ if $^nP_5 = 42 \\times {}^nP_3$, $n > 4$.',
            steps: ['$n(n-1)(n-2)(n-3)(n-4) = 42\\,n(n-1)(n-2)$.', 'Cancel $n(n-1)(n-2)$, which is not 0: $(n-3)(n-4) = 42$.', '$n^2 - 7n + 12 = 42$, so $n^2 - 7n - 30 = 0$, that is $(n - 10)(n + 3) = 0$.', '$n$ cannot be negative.'],
            ans: '$n = 10$.' },
          { tag: '3 marks', q: 'Find $r$ if $^5P_r = 2 \\times {}^6P_{r-1}$.',
            steps: ['$\\dfrac{5!}{(5-r)!} = 2 \\times \\dfrac{6!}{(7-r)!}$.', 'Write $(7-r)! = (7-r)(6-r)(5-r)!$ and cancel $(5-r)!$: $(7-r)(6-r) = 2 \\times 6 = 12$.', '$r^2 - 13r + 30 = 0$, so $r = 3$ or $r = 10$.', '$r \\le 5$, so $r = 10$ is rejected.'],
            ans: '$r = 3$.' }
        ],
        rules: [
          ['Order matters: permutation.', 'If swapping two chosen objects gives the same outcome (a team, a set of cards), it is a combination.'],
          ['$^nP_r$ needs $r \\le n$ and no repetition.', 'With repetition allowed the count is $n^r$, and $r$ may be larger than $n$.']
        ],
        hooks: [
          ['P for Position.', 'Permutations put objects in positions.'],
          ['Count down $r$ times.', '$^{10}P_3 = 10 \\times 9 \\times 8$: three factors, starting at 10.']
        ],
        mist: ['Using $^nP_r$ when repetition is allowed.',
          'Keeping the root that makes $r > n$ or $n$ negative.',
          'Writing $^nP_r = \\dfrac{n!}{r!}$.'],
        board: 'A 2 or 3 mark question: count arrangements of digits, letters or people, or solve an equation in $^nP_r$ for $n$ or $r$.',
        jee: 'Arrangements with conditions and the rank of a word in dictionary order, done by fixing the first letters place by place.',
        sim: 'perm', sim2: 'slots'
      },
      {
        id: 'rep', icon: '🔤', name: 'Permutations when objects repeat',
        idea: 'If some of the objects are alike, swapping two equal objects does not give a new arrangement. Start as if all $n$ were different ($n!$ ways), then divide by $p!$ for the $p$ objects that are alike, because each real arrangement was counted $p!$ times. With several groups of equal objects, divide by the factorial of each group size. This is how you count the words that can be made from the letters of INDIA, ALLAHABAD or MISSISSIPPI.',
        f: [
          ['\\dfrac{n!}{p!}', '$n$ objects, $p$ of them alike and the rest different.'],
          ['\\dfrac{n!}{p_1!\\,p_2!\\cdots p_k!}', '$n$ objects with $k$ groups of alike objects of sizes $p_1, \\dots, p_k$.'],
          ['\\dfrac{(n-1)!}{\\dots}', 'One letter fixed in a place: arrange the rest, with that letter’s count reduced by 1.']
        ],
        ex: [
          { tag: '2 marks', q: 'Find the number of arrangements of the letters of MISSISSIPPI.',
            steps: ['11 letters: M once, I 4 times, S 4 times, P twice.', 'Number of arrangements $= \\dfrac{11!}{4!\\,4!\\,2!}$.', '$= \\dfrac{39916800}{24 \\times 24 \\times 2} = \\dfrac{39916800}{1152}$.'],
            ans: '$34650$.' },
          { tag: '3 marks', q: 'How many words can be formed from the letters of INDEPENDENCE? How many of them start with P?',
            steps: ['12 letters: N 3 times, E 4 times, D twice, and I, P, C once each.', 'All words: $\\dfrac{12!}{3!\\,4!\\,2!} = \\dfrac{479001600}{288} = 1663200$.', 'Starting with P: fix P, arrange the other 11 letters, which still contain N 3, E 4, D 2.', '$\\dfrac{11!}{3!\\,4!\\,2!} = \\dfrac{39916800}{288} = 138600$.'],
            ans: '$1663200$ words; $138600$ of them start with P.' },
          { tag: '3 marks', q: 'In how many arrangements of the letters of ALLAHABAD do the vowels occur together?',
            steps: ['9 letters: A 4 times, L twice, H, B, D once each. The vowels are the four A’s.', 'Glue AAAA into one block. Objects: block, L, L, H, B, D: 6 objects with L twice, so $\\dfrac{6!}{2!} = 360$.', 'Inside the block the four A’s can be arranged in $\\dfrac{4!}{4!} = 1$ way.'],
            ans: '$360$ arrangements.' }
        ],
        rules: [
          ['Divide by the factorial of each repeat count.', 'Letters that appear once give $1! = 1$; leave them out of the denominator.'],
          ['When a letter is fixed in a place, reduce its count by 1 before dividing.', 'If the fixed letter appears only once, nothing changes in the denominator.']
        ],
        hooks: [
          ['Over-count, then divide.', 'Pretend all are different, then divide out the swaps that change nothing.'],
          ['Write the letter census first.', '“M 1, I 4, S 4, P 2”: the denominator is read straight from it.']
        ],
        mist: ['Forgetting one repeated letter, for example the second D in INDEPENDENCE.',
          'Adding the repeat factorials, $4! + 4! + 2!$, instead of multiplying them.',
          'Not reducing a letter’s count after fixing it in the first place.'],
        board: 'A 2 or 3 mark question on the number of words from a given word, often with a condition: starting or ending with a letter, or vowels together.',
        jee: 'Rank of a word in dictionary order with repeated letters, and arrangements where vowels must occupy even places.',
        sim: 'word'
      },
      {
        id: 'restr', icon: '🪑', name: 'Arrangements with conditions',
        idea: 'Three standard tricks handle most conditions. <b>Together:</b> tie the objects that must be together into one block, arrange the block with the rest, then arrange the objects inside the block. <b>Not together:</b> subtract the “together” count from the total (the complement). <b>No two together:</b> arrange the other objects first and place the restricted ones in the gaps between and at the ends (the gap method). <b>Fixed places:</b> fill the fixed places first, then arrange the rest.',
        f: [
          ['(n - k + 1)! \\times k!', '$n$ different objects in a row, $k$ particular ones together.'],
          ['n! - (n - k + 1)!\\,k!', 'The $k$ objects not all together.'],
          ['m! \\times {}^{m+1}P_k', '$m$ objects first, then $k$ objects in different gaps: no two of the $k$ together.'],
          ['2 \\times m!\\,m!', '$m$ boys and $m$ girls alternating in a row.']
        ],
        ex: [
          { tag: '3 marks', q: 'In how many ways can the letters of DAUGHTER be arranged so that (i) the vowels are together, (ii) the vowels are not all together?',
            steps: ['DAUGHTER has 8 different letters; the vowels are A, U, E.', '(i) Block of 3 vowels + 5 consonants $= 6$ objects: $6!$ ways; vowels inside the block: $3!$ ways. $720 \\times 6 = 4320$.', '(ii) All arrangements $8! = 40320$, minus those with the vowels together: $40320 - 4320$.'],
            ans: '(i) $4320$, (ii) $36000$.' },
          { tag: '3 marks', q: 'In how many ways can 5 boys and 3 girls sit in a row so that no two girls sit together?',
            steps: ['Seat the boys first: $5! = 120$ ways.', 'They make 6 gaps: _B_B_B_B_B_.', 'Choose and fill 3 of the 6 gaps with the 3 different girls: $^6P_3 = 120$ ways.', 'Total $= 120 \\times 120$.'],
            ans: '$14400$ ways.' }
        ],
        rules: [
          ['“Together”: block, then arrange inside the block.', 'Forgetting the inside arrangement ($k!$) is the usual slip; it is 1 only if the objects in the block are all alike.'],
          ['“Not all together” = total minus together.', '“No two together” is stronger: use the gap method, not the complement.']
        ],
        hooks: [
          ['Glue for together, gaps for apart.', 'Two tools for the two most common conditions.'],
          ['Gaps are one more than the seated.', '$m$ people in a row make $m + 1$ gaps.']
        ],
        mist: ['Missing the $k!$ for the arrangements inside the block.',
          'Using the complement for “no two together”: it removes only the cases where all are together.',
          'Counting only the gaps between people and forgetting the two ends.'],
        board: 'A 3 or 4 mark question on seating people or arranging letters with “together”, “not together” or fixed-place conditions.',
        jee: 'Combined conditions such as “vowels in even places and consonants together”, and circular versions of the same problems.',
        sim: 'seat', sim2: 'word'
      },
      {
        id: 'comb', icon: '🎯', name: 'Combinations',
        idea: 'A combination is a selection where order does not matter: a team, a committee, a hand of cards. Each selection of $r$ objects can be arranged in $r!$ ways, so $^nP_r = r! \\times {}^nC_r$, and therefore $^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$. Choosing $r$ objects to take is the same as choosing $n - r$ to leave, so $^nC_r = {}^nC_{n-r}$. Pascal’s rule $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$ says: a selection from $n + 1$ objects either leaves out a particular object or includes it.',
        f: [
          ['^nC_r = \\dfrac{n!}{r!\\,(n-r)!}', 'Selections of $r$ out of $n$ different objects, $0 \\le r \\le n$.'],
          ['^nP_r = r! \\times {}^nC_r', 'The connection between arrangements and selections.'],
          ['^nC_r = {}^nC_{n-r}', 'Choosing what to take = choosing what to leave.'],
          ['^nC_a = {}^nC_b \\Rightarrow a = b\\ \\text{or}\\ a + b = n', 'Used to find $n$.'],
          ['^nC_r + {}^nC_{r-1} = {}^{n+1}C_r', 'Pascal’s rule.'],
          ['^nC_0 = {}^nC_n = 1', 'Choose nothing, or everything: one way each.']
        ],
        ex: [
          { tag: '1 mark', q: 'If $^nC_8 = {}^nC_2$, find $^nC_2$.',
            steps: ['$8 \\ne 2$, so $8 + 2 = n$ and $n = 10$.', '$^{10}C_2 = \\dfrac{10 \\times 9}{2}$.'],
            ans: '$^{10}C_2 = 45$.' },
          { tag: '2 marks', q: 'Show that $^{10}C_4 + {}^{10}C_3 = {}^{11}C_4$ by evaluating both sides.',
            steps: ['$^{10}C_4 = \\dfrac{10 \\cdot 9 \\cdot 8 \\cdot 7}{24} = 210$ and $^{10}C_3 = \\dfrac{10 \\cdot 9 \\cdot 8}{6} = 120$.', 'Left side $= 330$.', '$^{11}C_4 = \\dfrac{11 \\cdot 10 \\cdot 9 \\cdot 8}{24} = 330$.'],
            ans: 'Both sides equal $330$, as Pascal’s rule says.' },
          { tag: '2 marks', q: 'How many diagonals does a decagon (10 sides) have?',
            steps: ['Any 2 of the 10 vertices give a segment: $^{10}C_2 = 45$.', '10 of these segments are sides, not diagonals.'],
            ans: '$45 - 10 = 35$ diagonals.' }
        ],
        rules: [
          ['Use $^nC_r = {}^nC_{n-r}$ to make $r$ small before calculating.', '$^{12}C_{10} = {}^{12}C_2 = 66$; never expand $10!$.'],
          ['Order does not matter: combination.', 'If the selected people then get different roles (captain, vice-captain), multiply by the arrangements: it becomes a permutation.']
        ],
        hooks: [
          ['C for Choose (or Committee).', 'Combinations choose; permutations position.'],
          ['Arrange = choose × shuffle.', '$^nP_r = {}^nC_r \\times r!$.']
        ],
        mist: ['Using $^nP_r$ for a committee, which counts each committee $r!$ times.',
          'Concluding $a = b$ from $^nC_a = {}^nC_b$ and missing $a + b = n$.',
          'Writing $^nC_r = \\dfrac{n!}{r!}$, forgetting the $(n-r)!$.'],
        board: 'MCQs on $^nC_r = {}^nC_{n-r}$ and Pascal’s rule, and 2 mark questions on lines, triangles and diagonals from points.',
        jee: 'Identities in $^nC_r$ feed the binomial theorem; geometric counts (triangles from points with some collinear) are common.',
        sim: 'pascal', sim2: 'perm'
      },
      {
        id: 'select', icon: '👥', name: 'Selection problems: committees, cards, select then arrange',
        idea: 'Most selection questions have groups (men and women, aces and other cards) and a condition. Split into cases by how many come from each group. In each case multiply the selections from each group (this <b>and</b> that), then add the cases (this case <b>or</b> that case). “At least” often has fewer cases on the other side, so subtract the unwanted cases from the total. When the selected objects must then be arranged (letters into words), multiply by the arrangements at the end.',
        f: [
          ['^aC_i \\times {}^bC_{k-i}', '$k$ chosen from two groups of sizes $a$ and $b$, with exactly $i$ from the first.'],
          ['\\sum_i {}^aC_i\\,{}^bC_{k-i} = {}^{a+b}C_k', 'Adding every case gives all selections.'],
          ['\\text{at least one} = \\text{total} - \\text{none}', 'The complement is usually quicker.'],
          ['^mC_p \\times {}^nC_q \\times (p+q)!', 'Select $p$ of one kind and $q$ of another, then arrange all of them.']
        ],
        ex: [
          { tag: '3 marks', q: 'A team of 5 is chosen from 4 girls and 7 boys. In how many ways can it have at least 3 girls?',
            steps: ['Case 1: 3 girls and 2 boys: $^4C_3 \\times {}^7C_2 = 4 \\times 21 = 84$.', 'Case 2: 4 girls and 1 boy: $^4C_4 \\times {}^7C_1 = 1 \\times 7 = 7$.', 'Add the cases: $84 + 7$.'],
            ans: '$91$ ways.' },
          { tag: '3 marks', q: 'In how many ways can 5 cards be chosen from a pack of 52 so that exactly one is an ace?',
            steps: ['Choose the ace: $^4C_1 = 4$ ways.', 'Choose the other 4 cards from the 48 that are not aces: $^{48}C_4 = \\dfrac{48 \\cdot 47 \\cdot 46 \\cdot 45}{24} = 194580$.', 'Multiply: $4 \\times 194580$.'],
            ans: '$778320$ ways.' },
          { tag: '3 marks', q: 'From 5 vowels and 6 consonants, how many words of 4 different letters can be formed with 2 vowels and 2 consonants?',
            steps: ['Select 2 vowels: $^5C_2 = 10$. Select 2 consonants: $^6C_2 = 15$.', 'Arrange the 4 chosen letters: $4! = 24$.', 'Total $= 10 \\times 15 \\times 24$.'],
            ans: '$3600$ words.' }
        ],
        rules: [
          ['Inside a case multiply, across cases add.', 'Never count “at least one” by choosing one first and then any others: that counts some teams more than once.'],
          ['Select first, arrange last.', 'Only multiply by an arrangement factor when order matters in the final answer.']
        ],
        hooks: [
          ['Make a case table.', 'One row for each split (3G 2B, 4G 1B), with the product in the last column.'],
          ['At least one: one minus none.', 'Total selections minus the selections with none of them.']
        ],
        mist: ['Counting “at least 1 woman” as $^WC_1 \\times {}^{M+W-1}C_{k-1}$, which over-counts.',
          'Missing a case, for example the all-girls team.',
          'Forgetting to arrange the selected letters when the question asks for words.'],
        board: 'A 3 to 5 mark question on committees, teams or cards with “at least”, “at most” or “exactly” conditions, or a select-then-arrange problem.',
        jee: 'Selections with several groups and conditions, and selections where some objects are identical.',
        sim: 'comm'
      },
      {
        id: 'jee', icon: '🚀', name: 'Circular arrangements, identical objects and divisors (JEE)',
        idea: '<b>These results are not in the NCERT chapter or the CBSE 2025-26 paper. They are here for JEE.</b> In a circle there is no first seat, so fix one person and arrange the rest: $(n-1)!$. If clockwise and anticlockwise are the same (a necklace or garland), halve it. To share $n$ identical objects among $r$ people, line up the objects with $r - 1$ dividers: $^{n+r-1}C_{r-1}$ ways. A number $p^a q^b r^c$ has $(a+1)(b+1)(c+1)$ divisors, because each prime can appear 0 to its full power.',
        f: [
          ['(n-1)!', '$n$ different objects in a circle.'],
          ['\\dfrac{(n-1)!}{2}', 'Necklace or garland: clockwise and anticlockwise are the same ($n \\ge 3$).'],
          ['^{n+r-1}C_{r-1}', '$n$ identical objects among $r$ people, a person may get none.'],
          ['^{n-1}C_{r-1}', '$n$ identical objects among $r$ people, each gets at least one.'],
          ['(a+1)(b+1)(c+1)', 'Number of divisors of $p^a q^b r^c$ ($p$, $q$, $r$ prime).'],
          ['2^n - 1', 'Non-empty selections from $n$ different objects.']
        ],
        ex: [
          { tag: 'JEE', q: 'In how many ways can 6 people sit around a round table?',
            steps: ['Fix one person’s seat to remove rotations.', 'Arrange the other 5: $5!$.'],
            ans: '$120$ ways.' },
          { tag: 'JEE', q: 'In how many ways can 10 identical sweets be shared among 4 children?',
            steps: ['Put 10 sweets and 3 dividers in a row: 13 places.', 'Choose the places of the 3 dividers: $^{13}C_3 = \\dfrac{13 \\cdot 12 \\cdot 11}{6}$.'],
            ans: '$286$ ways.' },
          { tag: 'JEE', q: 'How many divisors does 360 have?',
            steps: ['$360 = 2^3 \\times 3^2 \\times 5$.', 'Number of divisors $= (3+1)(2+1)(1+1)$.'],
            ans: '$24$ divisors.' }
        ],
        rules: [
          ['Circle: fix one, arrange the rest.', 'If the seats are numbered (different), it is an ordinary row count $n!$.'],
          ['Identical objects: stars and bars.', 'For different objects to different people the count is $r^n$ instead.']
        ],
        hooks: [
          ['A circle loses one factorial step.', '$n!$ in a row becomes $(n-1)!$ round a table.'],
          ['Stars and bars.', '$n$ stars and $r - 1$ bars: choose where the bars go.']
        ],
        mist: ['Halving $(n-1)!$ for people at a table: only necklaces and garlands are halved.',
          'Using $^{n+r-1}C_{r-1}$ when the objects are different.',
          'Forgetting the factor for the power 0 when counting divisors.'],
        board: 'Not needed for the school paper on the CBSE 2025-26 course.',
        jee: 'Circular seating with conditions, distribution of identical objects, and divisor counts appear regularly in JEE Main.',
        sim: 'comm'
      }
    ],
    SIMS: [
      { id: 'slots', icon: '🧮', title: 'Fill the boxes: numbers from digits', desc: 'Choose the digits, the length and whether digits may repeat. See the choices in each place, the product, and a computer check by listing.' },
      { id: 'perm', icon: '🔢', title: '$^nP_r$ with every arrangement', desc: 'Set $n$ and $r$, see the countdown in the boxes, the link $^nP_r = r!\\,{}^nC_r$, and the actual arrangements in dictionary order.' },
      { id: 'word', icon: '🔤', title: 'Words with repeated letters', desc: 'Pick a word and a condition and watch the letter census become the denominator, with vowels glued into a block.' },
      { id: 'seat', icon: '🪑', title: 'Together, apart, alternate', desc: 'Seat boys and girls in a row under five different conditions and compare the block, complement and gap methods.' },
      { id: 'pascal', icon: '🔺', title: '$^nC_r$ on Pascal’s triangle', desc: 'Move $n$ and $r$ to see the formula, the symmetry $^nC_r = {}^nC_{n-r}$ and Pascal’s rule on the triangle.' },
      { id: 'comm', icon: '👥', title: 'Committees: at least, exactly, at most', desc: 'Set the men, women and committee size, and see every case as a product, the cases added, and the complement check.' }
    ],
    S: { zd: 'z', rp: 'norep', sn: 5, sr: 3, pn: 4, pr: 2, ww: 'ALLAHABAD', wc: 'vtog', sm: 'gap', sb: 5, sg: 3, cn: 6, cr: 2, qm: 'atl', qM: 7, qW: 4, qk: 5, qw: 3 },
    SIM: SIM,
    sheet: [
      { title: 'Permutation or combination?', head: ['The question is about', 'Order matters?', 'Use'],
        rows: [
          ['numbers, words, codes, seating, ranks, signals', 'Yes', '$^nP_r$ or the fundamental principle'],
          ['teams, committees, groups, hands of cards, subsets', 'No', '$^nC_r$'],
          ['lines or triangles from points, handshakes, diagonals', 'No', '$^nC_2$, $^nC_3$'],
          ['choose some, then arrange them (words from chosen letters)', 'Both', '$^nC_r \\times r!$'],
          ['digits may repeat', 'Yes', '$n^r$']
        ] },
      { title: 'Condition tricks', head: ['Condition', 'Method', 'Count for $n$ different objects'],
        rows: [
          ['$k$ particular objects together', 'Block, then arrange inside', '$(n-k+1)!\\,k!$'],
          ['$k$ objects not all together', 'Complement', '$n! - (n-k+1)!\\,k!$'],
          ['no two of $k$ objects together', 'Gap method', '$(n-k)! \\times {}^{n-k+1}P_k$'],
          ['an object in a fixed place', 'Fill that place first', '$(n-1)!$'],
          ['letters repeated $p, q, \\dots$ times', 'Divide', '$\\dfrac{n!}{p!\\,q!\\cdots}$']
        ] }
    ],
    exam: {
      lead: 'Marks in this chapter come from the reasoning line: say what you are choosing or arranging, and why the formula fits, before you calculate.',
      memory: ['The fundamental principle of counting in words, with an example.',
        '$n!$, $0! = 1$ and $n! = n\\,(n-1)!$.',
        '$^nP_r = \\dfrac{n!}{(n-r)!}$, and its derivation by filling $r$ places.',
        '$\\dfrac{n!}{p_1!\\,p_2!\\cdots p_k!}$ for objects that are not all different.',
        '$^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$, $^nP_r = r!\\,{}^nC_r$, and the derivation of one from the other.',
        '$^nC_r = {}^nC_{n-r}$ and $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$.'],
      board: ['Write one line of reasoning before each formula: “the 4 vowels are tied together and treated as one letter”.',
        'For a word, write the letter census (which letters repeat and how often) before the formula.',
        'For a committee, make a case table and add the rows; state the total in words at the end.',
        'Leave large answers as a product such as $4 \\times {}^{48}C_4$ only if the question does not ask for the number; otherwise evaluate it.',
        'In “find $n$” questions, reject roots that are negative, non-integer or make $r > n$, and say why.'],
      jee: ['Ask first: does order matter? Then: are the objects different or identical? Then: are there conditions?',
        'Use the complement for “at least one” and for “not all together”.',
        'Dictionary rank: count the words that start with each smaller letter, place by place.',
        'Circular arrangements: $(n-1)!$; necklaces: $\\dfrac{(n-1)!}{2}$.',
        'Identical objects into groups: $^{n+r-1}C_{r-1}$; at least one each: $^{n-1}C_{r-1}$.'],
      plan: [['Day 1', 'Fundamental principle and factorials. Do number and code questions with the first lab, including the “cannot start with 0” cases.'],
        ['Day 2', 'Permutations: $^nP_r$, repetition allowed, and “find $n$” equations. Then words with repeated letters (second and third labs).'],
        ['Day 3', 'Conditions: together, not together, no two together and fixed places (fourth lab).'],
        ['Day 4', 'Combinations and identities (Pascal lab), then lines, triangles and diagonals.'],
        ['Day 5', 'Committees and select-then-arrange (last lab). One timed mixed set and the memory cards. JEE students add circular arrangements and identical objects.']]
    }
  });
})();
