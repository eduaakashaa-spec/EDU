/* Accountancy Studio (Class 11), Chapter 5 Bank Reconciliation Statement: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Amounts are plain text in rupees with Indian digit grouping. Every figure that shows money is drawn to scale from its numbers. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  // Indian digit grouping: 125000 -> 1,25,000
  function g(n) { var s = String(Math.round(Math.abs(n))), out = s.slice(-3), r = s.slice(0, -3); while (r.length) { out = r.slice(-2) + ',' + out; r = r.slice(0, -2); } return (n < 0 ? '−' : '') + out; }
  function R(n) { return '₹' + g(n); }
  // a box with one or more lines of text in it
  function box(x, y, w, h, t, o) {
    o = o || {}; var L = [].concat(t), s = F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, r: o.r == null ? 5 : o.r, w: 1.2 }), ls = o.ls || 11, i;
    for (i = 0; i < L.length; i++) s += F.lab(x + w / 2, y + h / 2 + (i - (L.length - 1) / 2) * ls + 0.5, L[i], { s: o.s || 10, b: o.b == null ? 1 : o.b, c: o.tc || C.navy });
    return s;
  }
  // a table: ws column widths, rh row height, rows of cells (text or { t, b, c, it }); o.al per column 'l' | 'c' | 'r'; o.tot rows drawn bold with a rule above
  function tab(x, y, ws, rh, rows, o) {
    o = o || {}; var W = ws.reduce(function (a, b) { return a + b; }, 0), s = '', r, c, head = o.head !== false, tot = o.tot || [];
    if (head) s += F.rect(x, y, W, rh, { fill: C.f1, c: 'none', w: 0 });
    for (r = 0; r < rows.length; r++) {
      var cx = x, yy = y + r * rh;
      for (c = 0; c < ws.length; c++) {
        var cell = rows[r][c];
        if (cell != null && cell !== '') {
          var q = typeof cell === 'object' ? cell : { t: cell }, al = head && r === 0 ? 'c' : ((o.al || [])[c] || 'c');
          var tx = al === 'l' ? cx + 4 : al === 'r' ? cx + ws[c] - 4 : cx + ws[c] / 2;
          s += F.lab(tx, yy + rh / 2 + 0.5, q.t, { s: o.s || 9.5, a: al === 'l' ? 'start' : al === 'r' ? 'end' : 'middle', b: q.b || (head && r === 0) || tot.indexOf(r) >= 0 ? 1 : 0, it: q.it, c: q.c || (head && r === 0 ? C.navy : C.ink) });
        }
        cx += ws[c];
      }
    }
    s += F.rect(x, y, W, rh * rows.length, { c: C.navy, w: 1.2 });
    for (r = 1; r < rows.length; r++) s += F.line(x, y + r * rh, x + W, y + r * rh, tot.indexOf(r) >= 0 ? { c: C.navy, w: 1.2 } : { c: C.f3, w: 0.8 });
    var x2 = x; for (c = 0; c < ws.length - 1; c++) { x2 += ws[c]; s += F.line(x2, y, x2, y + rh * rows.length, { c: C.f3, w: 0.8 }); }
    return s;
  }
  // a vertical flow of boxes joined by arrows
  function vflow(x, y, w, h, gap, items, o) {
    o = o || {}; var s = '', i;
    items.forEach(function (t, k) {
      var yy = y + k * (h + gap), hi = (o.hi || []).indexOf(k) >= 0;
      s += box(x, yy, w, h, t, { s: o.s || 9.5, fill: hi ? C.or2 : C.f1, c: hi ? C.or : C.navy, tc: hi ? C.ink : C.navy });
      if (k < items.length - 1) s += F.arrow(x + w / 2, yy + h + 1, x + w / 2, yy + h + gap - 1, { c: C.or, w: 1.3, h: 4.5 });
    });
    return s;
  }

  // a journal: rows [date, particulars, L.F., debit, credit, kind] with kind 'd' (debit line, Dr. at the right), 'c' (credit line, indented), 'n' (narration), 't' (total)
  function jour(x, y, rows, o) {
    o = o || {}; var ws = o.ws || [24, 118, 16, 38, 38], rh = o.rh || 14, s = '', W = ws.reduce(function (a, b) { return a + b; }, 0), fs = o.s || 8.5, i;
    var xs = [x]; for (i = 0; i < ws.length; i++) xs.push(xs[i] + ws[i]);
    s += F.rect(x, y, W, rh, { fill: C.f1, c: 'none', w: 0 });
    ['Date', 'Particulars', 'L.F.', 'Dr ₹', 'Cr ₹'].forEach(function (h, k) { s += F.lab(xs[k] + ws[k] / 2, y + rh / 2 + 0.5, h, { s: fs, b: 1, c: C.navy }); });
    rows.forEach(function (r, j) {
      var yy = y + (j + 1) * rh + rh / 2 + 0.5, k = r[5];
      if (r[0]) s += F.lab(xs[0] + 3, yy, r[0], { s: fs - 0.5, a: 'start', c: C.ink });
      if (k === 'd') s += F.lab(xs[1] + 3, yy, r[1], { s: fs, a: 'start', c: C.ink }) + F.lab(xs[2] - 3, yy, 'Dr.', { s: fs, a: 'end', c: C.ink });
      if (k === 'c') s += F.lab(xs[1] + 13, yy, r[1], { s: fs, a: 'start', c: C.ink });
      if (k === 'n') s += F.lab(xs[1] + 3, yy, r[1], { s: fs - 0.5, a: 'start', it: 1, c: C.mut });
      if (k === 't') { s += F.lab(xs[1] + 3, yy, r[1], { s: fs, a: 'start', b: 1, c: C.navy }); s += F.line(xs[3], y + (j + 1) * rh, xs[5], y + (j + 1) * rh, { c: C.navy, w: 1.1 }); }
      if (r[2]) s += F.lab(xs[2] + ws[2] / 2, yy, r[2], { s: fs - 0.5, c: C.mut });
      if (r[3]) s += F.lab(xs[4] - 3, yy, r[3], { s: fs, a: 'end', b: k === 't' ? 1 : 0, c: C.ink });
      if (r[4]) s += F.lab(xs[5] - 3, yy, r[4], { s: fs, a: 'end', b: k === 't' ? 1 : 0, c: C.ink });
    });
    var H = rh * (rows.length + 1);
    s += F.rect(x, y, W, H, { c: C.navy, w: 1.2 }) + F.line(x, y + rh, x + W, y + rh, { c: C.navy, w: 1 });
    for (i = 1; i < ws.length; i++) s += F.line(xs[i], y, xs[i], y + H, { c: C.f3, w: 0.8 });
    return s;
  }
  // a T-account: dr and cr are lists of [particulars, amount]; o.tot = [total, total] adds a totals line; o.bd = [particulars, amount] a line below the totals on the debit side (o.bdcr on the credit side)
  function tacc(x, y, w, name, dr, cr, o) {
    o = o || {}; var h = w / 2, aw = o.aw || 40, rh = o.rh || 13, fs = o.s || 8.5, n = Math.max(dr.length, cr.length), s = '';
    s += F.lab(x + 2, y + 6, 'Dr.', { s: fs, a: 'start', b: 1, c: C.ok }) + F.lab(x + w - 2, y + 6, 'Cr.', { s: fs, a: 'end', b: 1, c: C.or }) + F.lab(x + h, y + 6, name, { s: fs + 1, b: 1, c: C.navy });
    var top = y + 13, H = rh * (n + (o.tot ? 1 : 0) + (o.bd || o.bdcr ? 1 : 0)) + 3;
    s += F.line(x, top, x + w, top, { c: C.navy, w: 1.6 }) + F.line(x + h, top, x + h, top + H, { c: C.navy, w: 1.6 });
    function side(list, x0, col) {
      var t = ''; list.forEach(function (e, i) { var yy = top + rh * i + rh / 2 + 2; t += F.lab(x0 + 3, yy, e[0], { s: fs, a: 'start', c: col || C.ink }) + F.lab(x0 + h - 4, yy, e[1], { s: fs, a: 'end', c: col || C.ink }); }); return t;
    }
    s += side(dr, x) + side(cr, x + h);
    if (o.tot) {
      var ty = top + rh * n + 2;
      s += F.line(x + h - aw, ty, x + h - 3, ty, { c: C.ink, w: 0.9 }) + F.line(x + w - aw, ty, x + w - 3, ty, { c: C.ink, w: 0.9 });
      s += F.lab(x + h - 4, ty + rh / 2 + 0.5, o.tot[0], { s: fs, a: 'end', b: 1, c: C.navy }) + F.lab(x + w - 4, ty + rh / 2 + 0.5, o.tot[1], { s: fs, a: 'end', b: 1, c: C.navy });
      s += F.line(x + h - aw, ty + rh, x + h - 3, ty + rh, { c: C.ink, w: 0.9 }) + F.line(x + w - aw, ty + rh, x + w - 3, ty + rh, { c: C.ink, w: 0.9 });
      if (o.bd) s += F.lab(x + 3, ty + rh * 1.5 + 1.5, o.bd[0], { s: fs, a: 'start', b: 1, c: C.ok }) + F.lab(x + h - 4, ty + rh * 1.5 + 1.5, o.bd[1], { s: fs, a: 'end', b: 1, c: C.ok });
      if (o.bdcr) s += F.lab(x + h + 3, ty + rh * 1.5 + 1.5, o.bdcr[0], { s: fs, a: 'start', b: 1, c: C.or }) + F.lab(x + w - 4, ty + rh * 1.5 + 1.5, o.bdcr[1], { s: fs, a: 'end', b: 1, c: C.or });
    }
    return s;
  }
  var DR = C.ok, CR = C.or;
  // a two-sided cash book (bank column)
  function cb(x, y, pw, aw, heads, dr, cr, o) {
    o = o || {}; var nA = heads.length, sw = pw + nA * aw, W = 2 * sw, rh = o.rh || 12, fs = o.s || 8, n = Math.max(dr.length, cr.length), s = '', hl = o.hl || [[], []], k;
    var rows = n + (o.tot ? 1 : 0) + (o.bd ? 1 : 0), H = rh * (rows + 1), top = y + 10;
    s += F.lab(x + 2, y + 4, 'Dr.', { s: fs, a: 'start', b: 1, c: DR }) + F.lab(x + W - 2, y + 4, 'Cr.', { s: fs, a: 'end', b: 1, c: CR });
    if (o.title) s += F.lab(x + sw, y + 4, o.title, { s: fs + 0.5, b: 1, c: C.navy });
    s += F.rect(x, top, W, rh, { fill: C.f1, c: 'none', w: 0 });
    [0, 1].forEach(function (sd) {
      var x0 = x + sd * sw, list = sd ? cr : dr;
      hl[sd].forEach(function (r) { s += F.rect(x0 + 0.5, top + rh * (r + 1), sw - 1, rh, { fill: C.or2, c: 'none', w: 0 }); });
      s += F.lab(x0 + pw / 2, top + rh / 2 + 0.5, 'Particulars', { s: fs, b: 1, c: C.navy });
      heads.forEach(function (h, j) { s += F.lab(x0 + pw + aw * j + aw / 2, top + rh / 2 + 0.5, h, { s: fs, b: 1, c: C.navy }); });
      list.forEach(function (e, i) {
        var yy = top + rh * (i + 1) + rh / 2 + 0.5;
        s += F.lab(x0 + 3, yy, e[0], { s: fs, a: 'start', c: C.ink });
        for (k = 1; k <= nA; k++) if (e[k]) s += F.lab(x0 + pw + aw * k - 3, yy, e[k], { s: fs, a: 'end', c: C.ink });
      });
      if (o.tot) {
        var ty = top + rh * (n + 1);
        s += F.line(x0 + pw, ty, x0 + sw, ty, { c: C.navy, w: 1.1 });
        o.tot[sd].forEach(function (t, j) { s += F.lab(x0 + pw + aw * (j + 1) - 3, ty + rh / 2 + 0.5, t, { s: fs, a: 'end', b: 1, c: C.navy }); });
        s += F.line(x0 + pw, ty + rh, x0 + sw, ty + rh, { c: C.navy, w: 1.1 });
      }
    });
    if (o.bd) {
      var by = top + rh * (n + (o.tot ? 2 : 1)) + rh / 2 + 0.5;
      s += F.lab(x + 3, by, o.bd[0], { s: fs, a: 'start', b: 1, c: DR });
      for (k = 1; k <= nA; k++) if (o.bd[k]) s += F.lab(x + pw + aw * k - 3, by, o.bd[k], { s: fs, a: 'end', b: 1, c: DR });
    }
    s += F.rect(x, top, W, H, { c: C.navy, w: 1.2 }) + F.line(x, top + rh, x + W, top + rh, { c: C.navy, w: 1 });
    s += F.line(x + sw - 1, top, x + sw - 1, top + H, { c: C.navy, w: 1 }) + F.line(x + sw + 1, top, x + sw + 1, top + H, { c: C.navy, w: 1 });
    [0, 1].forEach(function (sd) { for (k = 0; k < nA; k++) { var lx = x + sd * sw + pw + aw * k; s += F.line(lx, top, lx, top + H, { c: C.f3, w: 0.8 }); } });
    return s;
  }
  var ADD = C.ok, LESS = C.bad;
  // a bank reconciliation statement: items [particulars, plus, minus]; totals [plus, minus]; fin [label, amount, overdraft?]
  function brs(x, y, items, totals, fin, o) {
    o = o || {}; var rows = [['Particulars', 'Plus ₹', 'Minus ₹']].concat(items.map(function (r) {
      var c = r[0].indexOf('Add') === 0 ? ADD : r[0].indexOf('Less') === 0 ? LESS : C.ink;
      return [{ t: r[0], c: c, b: c === C.ink ? 1 : 0 }, r[1], r[2]];
    }));
    rows.push([{ t: 'Total', b: 1 }, totals[0], totals[1]]);
    rows.push([{ t: fin[0], b: 1, c: fin[2] ? LESS : ADD }, fin[2] ? '' : { t: fin[1], b: 1, c: ADD }, fin[2] ? { t: fin[1], b: 1, c: LESS } : '']);
    return tab(x, y, o.ws || [140, 44, 44], o.rh || 12, rows, { al: ['l', 'r', 'r'], s: o.s || 7.5, tot: [items.length + 1, items.length + 2] });
  }
  // a horizontal waterfall: steps [label, value, kind] with kind 's' start, 'e' end, 'd' change; lo..hi the scale; zero at x of 0
  function wfall(steps, lo, hi, o) {
    o = o || {}; var x0 = 94, x1 = 186, k = (x1 - x0) / (hi - lo), rh = o.rh || 13, s = '', cum = 0;
    function X(v) { return x0 + (v - lo) * k; }
    steps.forEach(function (q, i) {
      var y = 4 + i * rh, a, b, fill, col, txt;
      if (q[2] === 's' || q[2] === 'e') { a = 0; b = q[1]; cum = q[1]; fill = q[1] < 0 ? C.or2 : C.f2; col = q[1] < 0 ? C.or : C.navy; txt = g(q[1]); }
      else { a = cum; b = cum + q[1]; cum = b; fill = q[1] > 0 ? C.ok2 : '#ffffff'; col = q[1] > 0 ? C.ok : C.bad; txt = (q[1] > 0 ? '+' : '−') + g(Math.abs(q[1])); }
      var xa = X(Math.min(a, b)), w = Math.max(Math.abs(b - a) * k, 1.5);
      s += N(x0 - 4, y + rh / 2 - 0.5, q[0], { s: 7.5, a: 'end', b: q[2] === 'd' ? 0 : 1, c: q[2] === 'd' ? C.ink : C.navy });
      s += F.rect(xa, y + 1.5, w, rh - 4, { fill: fill, c: col, w: 1 });
      s += N(228, y + rh / 2 - 0.5, txt, { s: 7.5, a: 'end', b: q[2] === 'd' ? 0 : 1, c: q[2] === 'd' ? col : C.navy });
      if (i < steps.length - 1 && q[2] !== 'e') s += F.line(X(cum), y + rh - 2.5, X(cum), y + rh + 1.5, { c: C.mut, w: 0.7 });
    });
    if (lo < 0) s += F.line(X(0), 2, X(0), 4 + steps.length * rh, { c: C.mut, w: 0.8, dash: 1 }) + N(X(0), 10 + steps.length * rh, '0', { s: 7, c: C.mut });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  // one account, two records: mirror sides
  function figMirror() {
    var rows = [['Entry', 'Cash book', 'Pass book'], ['Deposit ₹40,000', { t: 'Dr', c: DR, b: 1 }, { t: 'Cr', c: CR, b: 1 }], ['Cheque 211 ₹15,000', { t: 'Cr', c: CR, b: 1 }, { t: 'Dr', c: DR, b: 1 }], [{ t: 'Balance ₹25,000', b: 1 }, { t: 'Dr balance', c: DR, b: 1 }, { t: 'Cr balance', c: CR, b: 1 }]];
    return F.svg(222, 76, tab(2, 2, [92, 63, 63], 15, rows, { al: ['l', 'c', 'c'], s: 8.5 }) + N(111, 71, 'same amounts, opposite sides', { s: 8, c: C.mut }),
      'Meena Traders: the deposit of 40,000 rupees is a debit in the cash book and a credit in the pass book; cheque 211 for 15,000 is a credit in the cash book and a debit in the pass book; the balance of 25,000 is a debit balance in the cash book and a credit balance in the pass book');
  }
  // the pass book as the bank writes it
  function figPassBook() {
    var rows = [['Date', 'Particulars', 'Withdrawals', 'Deposits', 'Balance'], ['1 Apr', 'By Cash', '', '40,000', '40,000 Cr'], ['5 Apr', 'To Cheque 211', '15,000', '', '25,000 Cr']];
    return F.svg(246, 54, tab(2, 2, [30, 72, 50, 46, 44], 15, rows, { al: ['l', 'l', 'r', 'r', 'r'], s: 7.5 }),
      'pass book of Meena Traders: 1 April cash deposited 40,000 rupees, balance 40,000 credit; 5 April cheque 211 paid 15,000, balance 25,000 credit');
  }
  // favourable or overdraft
  function figFavOD() {
    var rows = [['Balance', 'Cash book', 'Pass book'], [{ t: 'Favourable', b: 1, c: C.ok }, 'Debit', 'Credit'], [{ t: 'Overdraft', b: 1, c: C.bad }, 'Credit', 'Debit']];
    return F.svg(212, 64, tab(2, 2, [70, 68, 68], 16, rows, { al: ['l', 'c', 'c'], s: 9 }) + N(106, 60, 'money in the bank = Dr in my book, Cr in the bank’s', { s: 7.5, c: C.mut }),
      'a favourable balance is a debit balance in the cash book and a credit balance in the pass book; an overdraft is a credit balance in the cash book and a debit balance in the pass book');
  }
  // why the two balances differ
  function figCauses() {
    var s = box(40, 4, 150, 22, 'Cash book ≠ Pass book', { s: 9.5, fill: C.or2, c: C.or, tc: C.ink }), cols = [['Timing', ['issued, not', 'presented', 'deposited, not', 'credited']], ['Bank first', ['charges, interest', 'direct deposits', 'standing orders', 'dishonour']], ['Errors', ['wrong amount', 'wrong side', 'wrong casting', 'bank’s mistakes']]];
    cols.forEach(function (c, i) {
      var x = 4 + i * 75;
      s += F.line(115, 26, x + 36, 38, { c: C.f3, w: 1 }) + box(x, 38, 72, 16, c[0], { s: 8.5 }) + F.rect(x, 56, 72, 50, { fill: '#ffffff', c: C.f3, r: 4, w: 1 });
      c[1].forEach(function (t, j) { s += N(x + 36, 64 + j * 11, t, { s: 7.5 }); });
    });
    s += box(40, 112, 150, 18, 'BRS explains the gap on a date', { s: 8.5, fill: C.ok2, c: C.ok, tc: C.ink });
    return F.svg(230, 134, s, 'the cash book and pass book balances differ for three reasons: timing (cheques issued not presented, cheques deposited not credited), items recorded first by the bank (charges, interest, direct deposits, standing orders, dishonour) and errors; the bank reconciliation statement explains the gap on a given date');
  }
  // timing: a cheque issued and a cheque deposited, against the BRS date
  function figTiming() {
    var X = function (d) { return 40 + d * 22; }, s = '';
    s += F.line(X(3), 4, X(3), 100, { c: C.navy, w: 1, dash: 1 }) + N(X(3), 108, 'BRS date 31 Mar', { s: 7.5, b: 1, c: C.navy });
    s += N(X(0), 108, '28 Mar', { s: 7, c: C.mut }) + N(X(6), 108, '3 Apr', { s: 7, c: C.mut });
    s += F.line(X(0), 30, X(6), 30, { c: C.or, w: 3 }) + F.dot(X(0), 30, C.navy, 3) + F.dot(X(6), 30, C.navy, 3);
    s += N(X(0) - 2, 18, 'issued ₹18,500', { s: 7.5, a: 'start' }) + N(X(0) - 2, 43, 'CB credited', { s: 7, a: 'start', c: C.mut }) + N(X(6) + 2, 43, 'PB debited', { s: 7, a: 'end', c: C.mut }) + N(X(6) + 6, 30, 'PB higher: add', { s: 7.5, a: 'start', b: 1, c: ADD });
    s += F.line(X(2), 72, X(6), 72, { c: C.ok, w: 3 }) + F.dot(X(2), 72, C.navy, 3) + F.dot(X(6), 72, C.navy, 3);
    s += N(X(2) - 6, 72, 'deposited ₹9,200', { s: 7.5, a: 'end' }) + N(X(2) + 2, 85, 'CB debited', { s: 7, a: 'end', c: C.mut }) + N(X(6) + 2, 85, 'PB credited', { s: 7, a: 'end', c: C.mut }) + N(X(6) + 6, 72, 'PB lower: less', { s: 7.5, a: 'start', b: 1, c: LESS });
    return F.svg(250, 114, s, 'timing differences on 31 March: a cheque of 18,500 rupees issued on 28 March is in the cash book but the bank pays it only on 3 April, so the pass book is higher and the amount is added; a cheque of 9,200 deposited on 30 March is credited only on 3 April, so the pass book is lower and the amount is deducted');
  }
  // the one rule, from either book
  function figRuleTab() {
    function A(t) { return { t: t, c: t === 'Add' ? ADD : LESS, b: 1 }; }
    var rows = [['Item', 'From CB', 'From PB'], ['Issued, not presented', A('Add'), A('Less')], ['Deposited, not credited', A('Less'), A('Add')], ['Charges, payments by bank', A('Less'), A('Add')], ['Interest, direct deposits', A('Add'), A('Less')], ['Cash book too high (error)', A('Less'), A('Add')]];
    return F.svg(224, 96, tab(2, 2, [120, 50, 50], 15, rows, { al: ['l', 'c', 'c'], s: 7.5 }),
      'the one rule from the cash book balance and from the pass book balance: cheques issued not presented add, or less from the pass book; cheques deposited not credited less, or add; charges and payments by the bank less, or add; interest and direct deposits add, or less; a cash book that is too high because of an error less, or add');
  }
  // BRS with timing items only
  function figBRS1() {
    return F.svg(232, 80, brs(2, 2, [['Balance as per cash book', '56,000', ''], ['Add: cheques not presented', '18,500', ''], ['Less: cheques not yet credited', '', '9,200']], ['74,500', '9,200'], ['Balance as per pass book', '65,300']),
      'bank reconciliation statement of Meena Traders as on 31 March 2026: cash book 56,000 rupees, add cheques not presented 18,500, less cheques not yet credited 9,200; balance as per pass book 65,300 rupees');
  }
  // BRS with items recorded first by the bank
  function figBankside() {
    return F.svg(232, 116, brs(2, 2, [['Balance as per cash book', '42,600', ''], ['Add: interest allowed', '1,200', ''], ['Add: direct deposit by Ravi', '15,000', ''], ['Less: bank charges', '', '350'], ['Less: insurance paid by bank', '', '6,500'], ['Less: cheque dishonoured', '', '4,800']], ['58,800', '11,650'], ['Balance as per pass book', '47,150']),
      'bank reconciliation statement of Arjun Stores as on 30 June 2026: cash book 42,600 rupees, add interest 1,200 and direct deposit 15,000, less charges 350, insurance 6,500 and dishonoured cheque 4,800; balance as per pass book 47,150 rupees');
  }
  // BRS with errors
  function figErrors() {
    return F.svg(232, 92, brs(2, 2, [['Balance as per cash book', '30,000', ''], ['Less: cheque issued 1,850 as 1,580', '', '270'], ['Less: receipts side overcast', '', '1,000'], ['Add: wrong credit by bank', '2,500', '']], ['32,500', '1,270'], ['Balance as per pass book', '31,230']),
      'bank reconciliation statement of Ravi Enterprises as on 31 March 2026: cash book 30,000 rupees, less 270 for a cheque issued for 1,850 entered as 1,580, less 1,000 receipts overcast, add 2,500 wrongly credited by the bank; balance as per pass book 31,230 rupees');
  }
  // full BRS from the cash book
  function figBRSfromCB() {
    return F.svg(232, 128, brs(2, 2, [['Balance as per cash book', '68,400', ''], ['Add: cheques not presented', '21,000', ''], ['Add: interest allowed', '1,150', ''], ['Add: direct deposit by Sunita', '8,000', ''], ['Less: cheques not yet credited', '', '14,500'], ['Less: bank charges', '', '420'], ['Less: insurance paid by bank', '', '3,600']], ['98,550', '18,520'], ['Balance as per pass book', '80,030']),
      'bank reconciliation statement of Meena Traders as on 31 March 2026: cash book 68,400 rupees plus 21,000, 1,150 and 8,000, total 98,550; minus 14,500, 420 and 3,600, total 18,520; balance as per pass book 80,030 rupees');
  }
  // the same BRS as a waterfall, to scale
  function figFromCB() {
    return F.svg(232, 116, wfall([['Cash book', 68400, 's'], ['Not presented', 21000, 'd'], ['Interest', 1150, 'd'], ['Direct deposit', 8000, 'd'], ['Not credited', -14500, 'd'], ['Bank charges', -420, 'd'], ['Insurance', -3600, 'd'], ['Pass book', 80030, 'e']], 0, 98550),
      'from the cash book balance of 68,400 rupees, add 21,000, 1,150 and 8,000, then deduct 14,500, 420 and 3,600 to reach the pass book balance of 80,030 rupees; drawn to scale');
  }
  // BRS from the pass book
  function figFromPB() {
    return F.svg(232, 100, brs(2, 2, [['Balance as per pass book', '45,300', ''], ['Add: cheques not yet cleared', '7,750', ''], ['Add: bank charges', '250', ''], ['Less: cheques not presented', '', '12,400'], ['Less: interest collected by bank', '', '2,000']], ['53,300', '14,400'], ['Balance as per cash book', '38,900']),
      'bank reconciliation statement of Arjun Stores as on 31 December 2026 starting from the pass book: 45,300 rupees, add 7,750 and 250, less 12,400 and 2,000; balance as per cash book 38,900 rupees');
  }
  // overdraft as a waterfall below zero, to scale
  function figOverdraft() {
    return F.svg(232, 96, wfall([['CB overdraft', -25000, 's'], ['Not presented', 9000, 'd'], ['Not credited', -6500, 'd'], ['OD interest', -1100, 'd'], ['Bank charges', -300, 'd'], ['PB overdraft', -23900, 'e']], -25000, 0),
      'Ravi Enterprises: overdraft of 25,000 rupees as per cash book, add 9,000, deduct 6,500, 1,100 and 300, giving an overdraft of 23,900 rupees as per pass book; drawn to scale with zero at the right');
  }
  // the amended cash book
  function figAmendedCB() {
    return F.svg(236, 86, cb(2, 2, 82, 34, ['₹'], [['To Balance b/d', '68,400'], ['To Interest', '1,150'], ['To Sunita (direct)', '8,000']], [['By Bank charges', '420'], ['By Insurance', '3,600'], ['By Balance c/d', '73,530']],
      { tot: [['77,550'], ['77,550']], bd: ['To Balance b/d', '73,530'], title: 'Amended cash book (bank)' }),
      'amended cash book of Meena Traders: balance 68,400 rupees plus interest 1,150 and direct deposit 8,000, less bank charges 420 and insurance 3,600, gives the true balance 73,530 rupees');
  }
  // two ways to the same pass book balance
  function figTwoWays() {
    var s = N(4, 10, 'Direct', { s: 8.5, a: 'start', b: 1, c: C.navy }) + N(4, 58, 'Amended', { s: 8.5, a: 'start', b: 1, c: C.navy });
    s += box(4, 16, 50, 18, '68,400', { s: 8.5 }) + F.arrow(55, 25, 89, 25, { c: C.or, w: 1.2, h: 4 }) + N(72, 20, '6 items', { s: 7, c: C.mut }) + box(90, 16, 50, 18, '80,030', { s: 8.5, fill: C.ok2, c: C.ok, tc: C.ink });
    s += box(4, 64, 50, 18, '68,400', { s: 8.5 }) + F.arrow(55, 73, 89, 73, { c: C.or, w: 1.2, h: 4 }) + N(72, 68, '4 items', { s: 7, c: C.mut }) + box(90, 64, 50, 18, '73,530', { s: 8.5, fill: C.or2, c: C.or, tc: C.ink });
    s += F.arrow(141, 73, 169, 73, { c: C.or, w: 1.2, h: 4 }) + N(155, 68, '2 items', { s: 7, c: C.mut }) + box(170, 64, 50, 18, '80,030', { s: 8.5, fill: C.ok2, c: C.ok, tc: C.ink });
    s += N(115, 94, 'balance sheet', { s: 7.5, c: C.or, b: 1 }) + N(195, 46, 'same answer', { s: 7.5, c: C.ok, b: 1 }) + F.line(195, 50, 195, 63, { c: C.ok, w: 0.8, dash: 1 }) + F.line(141, 25, 195, 25, { c: C.ok, w: 0.8, dash: 1 }) + F.line(195, 25, 195, 40, { c: C.ok, w: 0.8, dash: 1 });
    return F.svg(224, 100, s, 'two ways to the same pass book balance of 80,030 rupees: directly from 68,400 with six items, or by first amending the cash book with four items to 73,530, the balance sheet figure, and then adjusting the two timing items');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch5',

    sheet: {
      title: 'Bank Reconciliation Statement',
      sub: 'Cash book and pass book, why their balances differ, and how to reconcile them from either side, with overdrafts and the amended cash book, on one page.',
      parts: [
        { name: 'Two records and why they differ', panels: [
          { name: 'Cash book and pass book', given: 'Meena Traders, April', fig: figMirror(), f: ['Deposit: CB Dr, PB Cr', 'Cheque paid: CB Cr, PB Dr'],
            pts: ['The pass book (or bank statement) is the bank’s copy of the account', 'It is not one of the business’s books of account'] },
          { name: 'Favourable or overdraft', fig: figFavOD(), f: ['Favourable: CB Dr = PB Cr', 'Overdraft: CB Cr = PB Dr'],
            pts: ['A credit balance in the pass book is money in the bank', 'The cash column can never go credit; the bank column can'] },
          { name: 'Meaning and need', fig: figCauses(), f: ['BRS: a statement on a date explaining the difference'],
            pts: ['Prepared by the account holder, not the bank', 'A statement, not an account: nothing is posted', 'Shows errors, uncleared cheques, unrecorded bank items and the correct balance for the balance sheet'] },
          { name: 'Timing differences', fig: figTiming(), f: ['Issued, not presented: from CB add', 'Deposited, not credited: from CB less'],
            pts: ['A cheque issued and presented in the same month is in both books: leave it out', 'A cheque entered but not yet sent to the bank counts as not credited'] },
          { name: 'Items recorded first by the bank', given: 'Arjun Stores, 30 June', fig: figBankside(), f: ['Bank credits (interest, direct deposits): add', 'Bank debits (charges, standing orders, dishonour): less'],
            pts: ['These are real receipts and payments: enter them in the cash book afterwards', 'Interest on overdraft is a charge, not income'] },
          { name: 'Errors', given: 'Ravi Enterprises', fig: figErrors(), f: ['Error made CB too high: less', 'Error made CB too low: add'],
            pts: ['Use the difference: cheque issued 1,850 entered as 1,580, so 1,850 − 1,580 = ₹270', 'Entry on the wrong side: adjust by twice the amount', 'A transposition gives a difference divisible by 9'] }
        ] },
        { name: 'Preparing the statement', panels: [
          { name: 'The one rule', fig: figRuleTab(), f: ['Item makes the other book higher: add', 'Makes it lower: less'],
            pts: ['From the pass book every rule flips', 'Each item is used once'] },
          { name: 'BRS from the cash book', given: 'Meena Traders, 31 March 2026', fig: figBRSfromCB(), f: ['PB balance = CB balance + plus items − minus items', '98,550 − 18,520 = ₹80,030'],
            pts: ['Heading: Bank Reconciliation Statement of (business) as on (date)', 'Total both columns; say favourable or overdraft'] },
          { name: 'The same BRS, to scale', fig: figFromCB(),
            pts: ['Plus items lift the balance, minus items lower it', 'Start at one book, finish at the other'] },
          { name: 'BRS from the pass book', given: 'Arjun Stores, 31 December 2026', fig: figFromPB(), f: ['CB balance = PB balance + plus items − minus items', '53,300 − 14,400 = ₹38,900'],
            pts: ['A credit pass book balance is favourable: plus column', 'Check by going back with the cash book rules'] },
          { name: 'Overdraft', given: 'Ravi Enterprises', fig: figOverdraft(), f: ['Overdraft starts in the minus column', '9,000 − 32,900 = −₹23,900: overdraft as per pass book'],
            pts: ['The add and less rules do not change', 'Bigger minus total: still an overdraft'] },
          { name: 'Amended cash book first', fig: figAmendedCB(), f: ['Amended balance 73,530 + 21,000 − 14,500 = ₹80,030'],
            pts: ['Into the cash book: charges, interest, direct items, dishonour, cash book errors', 'Left for the BRS: uncleared cheques and bank errors', 'Balance sheet shows the amended balance'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Ask of each item: does it make the other book higher or lower?', 'Starting from the pass book, flip every sign', 'Overdraft goes in the minus column; read the answer from the bigger total'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Reading a credit pass book balance as an overdraft', 'Adding cheques deposited but not credited when starting from the cash book', 'Using ₹1,850 instead of the difference ₹270 for a wrong amount', 'Writing the final balance without favourable or overdraft'] },
        { kind: 'key', title: 'Words to know', items: ['Pass book: the bank’s record of the account', 'Presented: a cheque the payee has taken to the bank', 'Cleared or credited: a deposited cheque the bank has collected'] }
      ]
    },

    tips: {
      title: 'Bank Reconciliation Statement',
      tagline: 'Explain every rupee of the difference.',
      about: { text: 'The <b>cash book</b> (bank column) and the bank’s <b>pass book</b> record the same account on opposite sides. Their balances differ because of <b>timing</b>, items the <b>bank records first</b>, and <b>errors</b>. A <b>bank reconciliation statement</b>, prepared on a date, starts from one balance and adds or deducts each item to reach the other.', fig: figCauses() },
      example: { text: 'Meena Traders, 31 March 2026: cash book ₹56,000. Cheques of ₹18,500 issued are not presented, so the pass book is higher: <b>add</b>. Cheques of ₹9,200 deposited are not credited, so the pass book is lower: <b>less</b>. Pass book balance = 56,000 + 18,500 − 9,200 = <b>₹65,300</b> (favourable).', fig: figBRS1() },
      remember: ['Money in the bank: debit in the cash book, credit in the pass book', 'Other book higher: add; lower: less', 'From the pass book every rule flips', 'Overdraft starts in the minus column'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Mirror books', how: 'Every entry the business makes on one side of its bank column, the bank makes on the other side of the pass book.', fig: figMirror(),
          ex: ['Deposit ₹40,000: cash book Dr, pass book Cr', 'Balance ₹25,000: Dr in the cash book, Cr in the pass book'] },
        { icon: 'check', col: 'ok', title: 'A credit in the pass book is good news', how: 'The bank owes you the money, so it shows your balance as a credit. A debit balance in the pass book means an overdraft.', fig: figFavOD(),
          ex: ['Pass book ₹45,300 Cr: favourable', 'Pass book ₹14,000 Dr: overdraft'] },
        { icon: 'clock', col: 'or', title: 'Issued, not presented: the bank still has it', how: 'The cash book has paid it but the bank has not, so the pass book is higher. From the cash book, add.', fig: figTiming(),
          ex: ['Cheques issued ₹18,500 not presented: add', 'Cheques deposited ₹9,200 not credited: less'] },
        { icon: 'scale', col: 'teal', title: 'One rule for every item', how: 'Ask whether the item makes the other book higher or lower. Higher: add. Lower: less. No list of rules to learn.', fig: figRuleTab(),
          ex: ['Bank charges ₹420 only in the pass book: pass book lower, less', 'Direct deposit ₹8,000 only in the pass book: pass book higher, add'] },
        { icon: 'bolt', col: 'amber', title: 'Charges hurt, interest helps', how: 'Items the bank records first are added if they are bank credits and deducted if they are bank debits, starting from the cash book.', fig: figBankside(),
          ex: ['42,600 + 1,200 + 15,000 − 350 − 6,500 − 4,800', 'Pass book balance ₹47,150'] },
        { icon: 'search', col: 'vio', title: 'Too high? Take it off', how: 'Work out what the error did to its own book. If the cash book is too high, deduct the error; if too low, add it.', fig: figErrors(),
          ex: ['Cheque issued ₹1,850 entered as ₹1,580: cash book too high by ₹270, less', 'Deposit ₹2,000 entered on the credit side: cash book too low by ₹4,000, add'] },
        { icon: 'layers', col: 'navy', title: 'Plus, minus, then subtract', how: 'Put the starting balance and every add item in the plus column and every less item in the minus column. Total both and subtract.', fig: figFromCB(),
          ex: ['Plus 68,400 + 21,000 + 1,150 + 8,000 = 98,550', 'Minus 14,500 + 420 + 3,600 = 18,520; answer ₹80,030'] },
        { icon: 'loop', col: 'or', title: 'Flip the direction, flip the sign', how: 'Starting from the pass book, every add becomes less and every less becomes add. Check by working back to the start.', fig: figFromPB(),
          ex: ['45,300 + 7,750 + 250 − 12,400 − 2,000 = ₹38,900', 'Back: 38,900 + 12,400 + 2,000 − 7,750 − 250 = 45,300'] },
        { icon: 'drop', col: 'ok', title: 'Overdraft lives in the minus column', how: 'Write the overdraft as a minus item, use the normal rules, and read the result from the bigger column.', fig: figOverdraft(),
          ex: ['−25,000 + 9,000 − 6,500 − 1,100 − 300 = −23,900', 'Overdraft as per pass book ₹23,900 (debit balance)'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'BRS from the cash book', note: 'Four to eight items', fig: figBRSfromCB() },
        { name: 'Overdraft BRS', note: 'Start in the minus column', fig: figOverdraft() },
        { name: 'Amended cash book, then BRS', note: 'Two-part question', fig: figTwoWays() }
      ] },
      checklist: ['Can you say on which side each book records a deposit and a cheque issued?', 'Can you tell a favourable balance from an overdraft in either book?', 'Can you list the causes of difference with examples?', 'Can you prepare a BRS from either balance, including an overdraft?', 'Can you prepare an amended cash book and then the BRS?'],
      motto: 'Other book higher: add. Lower: less.'
    },

    map: {
      title: 'Bank Reconciliation Statement',
      theme: 'Explain every rupee of the difference',
      big: 'The cash book and the pass book record one bank account on opposite sides, but rarely show the same balance on a given day. Timing, items the bank records first and errors explain the gap. A bank reconciliation statement starts from one balance and adds or deducts each item to reach the other.',
      hub: { name: 'Why the balances differ', fig: figCauses(), f: ['Other book higher: add', 'Other book lower: less'] },
      nodes: [
        { name: 'Cash book and pass book', fig: figMirror(), key: 'Same entries, opposite sides', note: 'The pass book is the bank’s record.' },
        { name: 'Favourable or overdraft', fig: figFavOD(), key: 'Favourable: CB Dr, PB Cr', note: 'Overdraft: CB Cr, PB Dr.' },
        { name: 'Timing differences', fig: figTiming(), key: 'Not presented, not credited', note: 'Clear on their own; no entry needed.' },
        { name: 'Bank-first items', fig: figBankside(), key: 'Charges, interest, direct items, dishonour', note: 'Enter them in the cash book afterwards.' },
        { name: 'Errors', fig: figErrors(), key: 'Effect on its own book first', note: 'Wrong side counts twice.' },
        { name: 'The statement', fig: figBRSfromCB(), key: 'Start, add, less, total, finish', note: 'Say favourable or overdraft.' },
        { name: 'Overdraft', fig: figOverdraft(), key: 'Start in the minus column', note: 'Same rules.' },
        { name: 'Amended cash book', fig: figAmendedCB(), key: 'Fix my book, explain the bank’s', note: 'Its balance goes to the balance sheet.' }
      ],
      links: [[0, 1, 'balances read as'], [2, 5, 'always in the'], [3, 7, 'entered later in the'], [4, 5, 'adjusted in the'], [1, 6, 'unfavourable case'], [7, 5, 'leaves only timing items for']],
      flow: { title: 'How to prepare a BRS', steps: ['Write the heading with the date', 'Start from the given balance, in plus or minus', 'For each item ask: other book higher or lower?', 'Total both columns and subtract', 'Name the balance: favourable or overdraft'] },
      numbers: [['₹65,300', 'pass book, timing example'], ['₹47,150', 'pass book, bank-first items'], ['₹31,230', 'pass book, errors'], ['₹80,030', 'pass book, Meena Traders'], ['₹38,900', 'cash book from the pass book'], ['₹23,900', 'overdraft as per pass book']],
      connect: { before: ['Chapter 4: cash book with bank column'], after: ['Chapter 6: trial balance and rectification of errors', 'Chapters 8 and 9: balance sheet bank figure'] }
    }
  };
})();
