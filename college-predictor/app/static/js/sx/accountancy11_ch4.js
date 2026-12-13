/* Accountancy Studio (Class 11), Chapter 4 Recording of Transactions II: Quick sheet, Tips and tricks and Infographic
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
  // a two-sided cash book: pw particulars width, aw amount column width, heads the amount column names; dr and cr rows [particulars, amt, amt]; o.tot [[dr totals], [cr totals]]; o.bd a row under the totals on the debit side; o.hl [[dr rows], [cr rows]] shaded as contra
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

  // ---- figures (each a function, so every place gets its own copy)
  // which book? three questions
  function figWhich() {
    var s = box(4, 4, 70, 18, 'Transaction', { s: 9 }) + box(4, 34, 70, 22, ['Cash or', 'cheque?'], { s: 8.5, fill: '#ffffff' }) + box(4, 70, 70, 22, ['Goods on', 'credit?'], { s: 8.5, fill: '#ffffff' }) + box(4, 106, 70, 18, 'Journal proper', { s: 8.5, fill: C.or2, c: C.or, tc: C.ink });
    s += F.arrow(39, 23, 39, 33, { c: C.or, w: 1.2, h: 4 }) + F.arrow(39, 57, 39, 69, { c: C.or, w: 1.2, h: 4 }) + F.arrow(39, 93, 39, 105, { c: C.or, w: 1.2, h: 4 });
    s += N(44, 64, 'no', { s: 8, a: 'start', c: C.bad }) + N(44, 100, 'no', { s: 8, a: 'start', c: C.bad });
    s += F.arrow(75, 45, 107, 45, { c: C.ok, w: 1.2, h: 4 }) + N(91, 40, 'yes', { s: 8, c: C.ok }) + box(108, 34, 96, 22, ['Cash book', '(petty cash if small)'], { s: 8, fill: C.ok2, c: C.ok, tc: C.ink, ls: 10 });
    s += F.arrow(75, 81, 107, 81, { c: C.ok, w: 1.2, h: 4 }) + N(91, 76, 'yes', { s: 8, c: C.ok }) + box(108, 70, 96, 22, ['Purchases, sales', 'or returns book'], { s: 8, fill: C.ok2, c: C.ok, tc: C.ink, ls: 10 });
    s += N(80, 112, 'assets on credit, drawings,', { s: 7.5, a: 'start', c: C.mut }) + N(80, 121, 'bad debts, adjustments', { s: 7.5, a: 'start', c: C.mut });
    return F.svg(208, 128, s, 'choosing the book: a cash or cheque transaction goes to the cash book, or the petty cash book if small; goods bought, sold or returned on credit go to their own book; anything else goes to the journal proper');
  }
  // the simple cash book of Arjun Stores, April 2026
  function figSimpleCB() {
    return F.svg(228, 120, cb(2, 2, 78, 34, ['₹'], [['To Balance b/d', '15,000'], ['To Sales A/c', '22,000'], ['To Kavita Traders', '9,800'], ['To Commission A/c', '1,500']],
      [['By Purchases A/c', '12,000'], ['By Wages A/c', '3,500'], ['By Meena Traders', '8,000'], ['By Stationery A/c', '1,200'], ['By Rent A/c', '6,000'], ['By Balance c/d', '17,600']],
      { tot: [['48,300'], ['48,300']], bd: ['To Balance b/d', '17,600'], title: 'Cash book, April' }),
      'simple cash book of Arjun Stores for April 2026: receipts 48,300 rupees on the debit side, payments 30,700 rupees and balance carried down 17,600 rupees on the credit side');
  }
  // the double column cash book of Arjun Stores, May 2026; contra rows shaded
  function figBankCB() {
    return F.svg(264, 136, cb(2, 2, 68, 31, ['Cash', 'Bank'], [['To Balance b/d', '12,000', '40,000'], ['To Sales', '18,000', ''], ['To Cash (C)', '', '15,000'], ['To Kavita Traders', '', '20,000'], ['To Bank (C)', '6,000', '']],
      [['By Bank (C)', '15,000', ''], ['By Meena Traders', '', '25,000'], ['By Cash (C)', '', '6,000'], ['By Salaries', '9,000', ''], ['By Bank Charges', '', '300'], ['By Furniture', '', '12,000'], ['By Drawings', '', '4,000'], ['By Balance c/d', '12,000', '27,700']],
      { tot: [['36,000', '75,000'], ['36,000', '75,000']], bd: ['To Balance b/d', '12,000', '27,700'], hl: [[2, 4], [0, 2]], s: 7.5, rh: 11 }),
      'cash book with cash and bank columns of Arjun Stores for May 2026: cash 36,000 rupees in, 24,000 out, balance 12,000; bank 75,000 in, 47,300 out, balance 27,700; the two contra entries are shaded');
  }
  // contra entries: one book, both columns
  function figContra() {
    var s = N(80, 8, 'Dr side', { s: 8.5, b: 1, c: DR }) + N(172, 8, 'Cr side', { s: 8.5, b: 1, c: CR });
    s += N(14, 30, 'Cash', { s: 8.5, b: 1, c: C.navy }) + N(14, 66, 'Bank', { s: 8.5, b: 1, c: C.navy });
    s += box(34, 16, 92, 28, ['To Bank (C)', '6,000 withdrawn'], { s: 8, fill: C.ok2, c: C.ok, tc: C.ink, ls: 10, b: 0 }) + box(130, 16, 92, 28, ['By Bank (C)', '15,000 deposited'], { s: 8, fill: C.or2, c: C.or, tc: C.ink, ls: 10, b: 0 });
    s += box(34, 52, 92, 28, ['To Cash (C)', '15,000 deposited'], { s: 8, fill: C.or2, c: C.or, tc: C.ink, ls: 10, b: 0 }) + box(130, 52, 92, 28, ['By Cash (C)', '6,000 withdrawn'], { s: 8, fill: C.ok2, c: C.ok, tc: C.ink, ls: 10, b: 0 });
    s += N(128, 94, 'Marked C: never posted to the ledger', { s: 8, c: C.mut });
    return F.svg(226, 102, s, 'contra entries: cash of 15,000 rupees deposited is written To Cash in the bank column and By Bank in the cash column; 6,000 rupees withdrawn for office use is written To Bank in the cash column and By Cash in the bank column; both are marked C and not posted');
  }
  // the imprest cycle, to scale
  function figImprest() {
    var k = 150 / 5000, x0 = 50, s = '';
    function bar(y, parts) { var x = x0; parts.forEach(function (p) { var w = p[0] * k; s += F.rect(x, y, w, 16, { fill: p[1], c: p[2], w: 1 }) + N(x + w / 2, y + 8.5, g(p[0]), { s: 8, b: 1, c: C.ink }); x += w; }); }
    s += N(4, 14, '1 Apr', { s: 8.5, a: 'start', b: 1, c: C.navy }); bar(6, [[5000, C.f1, C.navy]]);
    s += N(4, 46, '30 Apr', { s: 8.5, a: 'start', b: 1, c: C.navy }); bar(38, [[3430, C.or2, C.or], [1570, C.ok2, C.ok]]);
    s += N(x0 + 3430 * k / 2, 64, 'spent', { s: 8, c: C.or }) + N(x0 + 3430 * k + 1570 * k / 2, 64, 'left', { s: 8, c: C.ok });
    s += N(4, 86, '1 May', { s: 8.5, a: 'start', b: 1, c: C.navy }); bar(78, [[1570, C.ok2, C.ok], [3430, C.f1, C.navy]]);
    s += N(x0 + 1570 * k + 3430 * k / 2, 104, 'reimbursed = amount spent', { s: 8, c: C.navy });
    return F.svg(206, 110, s, 'imprest of 5,000 rupees: 3,430 spent in April leaves 1,570; on 1 May the head cashier pays back 3,430, so the petty cashier again holds 5,000 rupees; drawn to scale');
  }
  // analysis columns of the petty cash book, to scale
  function figPettyCols() {
    var d = [['Postage', 550], ['Stationery', 1050], ['Conveyance', 700], ['Cartage', 420], ['Refreshments', 360], ['Sundry', 350]], k = 100 / 1050, s = '';
    d.forEach(function (q, i) { var y = 4 + i * 15; s += N(66, y + 6.5, q[0], { s: 8.5, a: 'end' }) + F.rect(70, y, q[1] * k, 12, { fill: C.f2, c: C.navy, w: 1 }) + N(74 + q[1] * k, y + 6.5, g(q[1]), { s: 8, a: 'start', b: 1, c: C.navy }); });
    s += F.line(4, 96, 200, 96, { c: C.navy, w: 1 }) + T(100, 106, 'Total paid ₹3,430 = column totals', { s: 9 });
    return F.svg(204, 112, s, 'analysis columns of the petty cash book for April: postage 550, stationery 1,050, conveyance 700, cartage 420, refreshments 360 and sundry 350 rupees, adding to 3,430 rupees; drawn to scale');
  }
  // a purchases or sales book in columns
  function gbook(rows, who) {
    return tab(2, 2, [74, 34, 30, 30, 30, 36], 15, [[who, 'Net', 'CGST', 'SGST', 'IGST', 'Total']].concat(rows), { al: ['l', 'r', 'r', 'r', 'r', 'r'], s: 8, tot: [rows.length] });
  }
  function figPurBook() {
    return F.svg(236, 80, gbook([['Meena Traders', '27,000', '1,620', '1,620', '', '30,240'], ['Kapoor Textiles', '29,000', '', '', '3,480', '32,480'], ['Ravi Bros', '10,000', '900', '900', '', '11,800'], [{ t: 'Total', b: 1 }, '66,000', '2,520', '2,520', '3,480', '74,520']], 'Supplier'),
      'purchases book of Arjun Stores for June 2026: Meena Traders net 27,000 with CGST and SGST 1,620 each, total 30,240; Kapoor Textiles of Delhi net 29,000 with IGST 3,480, total 32,480; Ravi Bros net 10,000 with CGST and SGST 900 each, total 11,800; book total 74,520 rupees');
  }
  function figSalesBook() {
    return F.svg(236, 80, gbook([['Kavita Traders', '24,300', '1,458', '1,458', '', '27,216'], ['Joseph and Sons', '22,000', '', '', '2,640', '24,640'], ['Nisha Boutique', '9,500', '855', '855', '', '11,210'], [{ t: 'Total', b: 1 }, '55,800', '2,313', '2,313', '2,640', '63,066']], 'Customer'),
      'sales book of Arjun Stores for June 2026: Kavita Traders net 24,300 with CGST and SGST 1,458 each, total 27,216; Joseph and Sons of Bengaluru net 22,000 with IGST 2,640, total 24,640; Nisha Boutique net 9,500 with CGST and SGST 855 each, total 11,210; book total 63,066 rupees');
  }
  // invoice working as a waterfall, to scale
  function figInvoice() {
    var k = 76 / 43660, base = 92, s = '', st = [['List', 0, 40000, C.f2, C.navy, '40,000'], ['Disc.', 36000, 40000, C.or2, C.or, '−4,000'], ['Freight', 36000, 37000, C.ok2, C.ok, '+1,000'], ['Taxable', 0, 37000, C.f2, C.navy, '37,000'], ['GST', 37000, 43660, C.ok2, C.ok, '+6,660'], ['Invoice', 0, 43660, C.f2, C.navy, '43,660']];
    st.forEach(function (q, i) {
      var x = 6 + i * 34, y1 = base - q[2] * k, h = (q[2] - q[1]) * k;
      s += F.rect(x, y1, 26, h, { fill: q[3], c: q[4], w: 1 }) + N(x + 13, y1 - 5, q[5], { s: 7.5, b: 1, c: q[4] === C.or ? C.bad : C.navy }) + N(x + 13, base + 8, q[0], { s: 7, c: C.mut });
      if (i < st.length - 1) s += F.line(x + 26, base - (i === 1 ? 36000 : i === 2 ? 37000 : q[2]) * k, x + 34, base - (i === 1 ? 36000 : i === 2 ? 37000 : q[2]) * k, { c: C.f3, w: 0.8 });
    });
    s += F.line(2, base, 208, base, { c: C.mut, w: 1 });
    return F.svg(210, 106, s, 'invoice working to scale: list price 40,000 rupees, less trade discount 4,000, plus freight in the invoice 1,000, gives taxable value 37,000; GST at 18 per cent adds 6,660, so the invoice is 43,660 rupees');
  }
  // CGST + SGST or IGST: same total, to scale
  function figSplit() {
    var k = 70 / 6660, s = '';
    s += F.rect(24, 90 - 3330 * k, 56, 3330 * k, { fill: C.ok2, c: C.ok, w: 1 }) + F.rect(24, 90 - 6660 * k, 56, 3330 * k, { fill: C.or2, c: C.or, w: 1 });
    s += N(52, 90 - 3330 * k / 2, 'SGST 3,330', { s: 7.5, b: 1 }) + N(52, 90 - 3330 * k * 1.5, 'CGST 3,330', { s: 7.5, b: 1 });
    s += F.rect(120, 90 - 6660 * k, 56, 6660 * k, { fill: C.f2, c: C.navy, w: 1 }) + N(148, 90 - 3330 * k, 'IGST 6,660', { s: 7.5, b: 1 });
    s += F.line(10, 90, 190, 90, { c: C.mut, w: 1 }) + N(52, 100, 'same state', { s: 8.5, b: 1, c: C.navy }) + N(148, 100, 'another state', { s: 8.5, b: 1, c: C.navy }) + N(100, 12, 'GST 18% on ₹37,000', { s: 8.5, c: C.mut });
    return F.svg(200, 106, s, 'GST at 18 per cent on 37,000 rupees: within the state CGST 3,330 plus SGST 3,330; to another state IGST 6,660; the same total, drawn to scale');
  }
  // returns: debit note out, credit note in
  function figReturns() {
    var s = box(4, 8, 64, 20, 'Arjun Stores', { s: 8.5 }) + box(152, 8, 70, 20, 'Meena Traders', { s: 8.5 }) + F.arrow(69, 18, 151, 18, { c: C.or, w: 1.4, h: 4.5 });
    s += N(110, 12, '5 shirts back', { s: 7.5, c: C.mut }) + N(110, 38, 'debit note DN/07: ₹3,024', { s: 8, b: 1, c: C.ink }) + N(110, 49, 'Purchases return book', { s: 8, c: C.or, b: 1 });
    s += box(4, 64, 64, 20, 'Arjun Stores', { s: 8.5 }) + box(152, 64, 70, 20, 'Kavita Traders', { s: 8.5 }) + F.arrow(151, 74, 69, 74, { c: C.ok, w: 1.4, h: 4.5 });
    s += N(110, 68, '5 shirts back', { s: 7.5, c: C.mut }) + N(110, 94, 'credit note CN/03: ₹4,536', { s: 8, b: 1, c: C.ink }) + N(110, 105, 'Sales return book', { s: 8, c: C.ok, b: 1 });
    return F.svg(226, 112, s, 'returns: Arjun Stores sends 5 shirts back to Meena Traders with debit note DN/07 for 3,024 rupees, recorded in the purchases return book; Kavita Traders sends 5 shirts back and gets credit note CN/03 for 4,536 rupees, recorded in the sales return book');
  }
  // journal proper: asset on credit and goods withdrawn
  function figJProper() {
    return F.svg(236, 120, jour(2, 2, [['Jun 10', 'Furniture A/c', '', '20,000', '', 'd'], ['', 'Input CGST A/c', '', '1,800', '', 'd'], ['', 'Input SGST A/c', '', '1,800', '', 'd'], ['', 'To Sharma Furniture A/c', '', '', '23,600', 'c'], ['', '(Being a rack bought on credit)', '', '', '', 'n'],
      ['Jun 22', 'Drawings A/c', '', '2,000', '', 'd'], ['', 'To Purchases A/c', '', '', '2,000', 'c'], ['', '(Being goods for personal use)', '', '', '', 'n']], { ws: [30, 118, 14, 36, 36], s: 8, rh: 13 }),
      'journal proper: a display rack of 20,000 rupees bought on credit with input CGST and SGST of 1,800 each, Sharma Furniture credited 23,600; goods costing 2,000 rupees taken by the owner, drawings debited and purchases credited');
  }
  // posting the purchases book: suppliers daily, totals monthly
  function figPostPB() {
    var s = box(86, 40, 64, 40, ['Purchases', 'book', 'June'], { s: 8.5, fill: C.or2, c: C.or, tc: C.ink });
    [['Purchases', '66,000'], ['Input CGST', '2,520'], ['Input SGST', '2,520'], ['Input IGST', '3,480']].forEach(function (q, i) { var y = 6 + i * 26; s += box(4, y, 66, 22, [q[0], q[1]], { s: 8, fill: C.ok2, c: C.ok, tc: C.ink, ls: 9.5, b: 0 }) + F.arrow(86, 60, 71, y + 11, { c: C.ok, w: 1, h: 3.5 }); });
    [['Meena Traders', '30,240'], ['Kapoor Textiles', '32,480'], ['Ravi Bros', '11,800']].forEach(function (q, i) { var y = 12 + i * 32; s += box(166, y, 68, 22, [q[0], q[1]], { s: 8, fill: '#ffffff', c: C.or, tc: C.ink, ls: 9.5, b: 0 }) + F.arrow(150, 60, 165, y + 11, { c: C.or, w: 1, h: 3.5 }); });
    s += N(37, 114, 'Dr: totals', { s: 8, b: 1, c: DR }) + N(200, 114, 'Cr: each name', { s: 8, b: 1, c: CR }) + N(118, 96, 'Dr 74,520', { s: 8, c: C.ink }) + N(118, 107, '= Cr 74,520', { s: 8, c: C.ink });
    return F.svg(238, 120, s, 'posting the purchases book: Purchases 66,000, input CGST 2,520, input SGST 2,520 and input IGST 3,480 rupees are debited with monthly totals; Meena Traders 30,240, Kapoor Textiles 32,480 and Ravi Bros 11,800 are credited one by one; both sides total 74,520 rupees');
  }
  // two ledger accounts after posting
  function figLedger() {
    var s = tacc(2, 2, 232, 'Meena Traders A/c', [['To Purchases Return', '3,024'], ['To Balance c/d', '27,216']], [['By Purchases', '30,240']], { tot: ['30,240', '30,240'], bdcr: ['By Balance b/d', '27,216'], s: 8 });
    s += tacc(2, 78, 232, 'Input CGST A/c', [['To Purchases Book', '2,520']], [['By Pur. Return Book', '162'], ['By Balance c/d', '2,358']], { tot: ['2,520', '2,520'], bd: ['To Balance b/d', '2,358'], s: 8 });
    return F.svg(236, 152, s, 'ledger after posting: Meena Traders account credited 30,240 and debited 3,024 rupees, credit balance 27,216; Input CGST account debited 2,520 and credited 162, debit balance 2,358 rupees');
  }
  // the hub: one journal split into special books, all feeding the ledger
  function figHub() {
    var b = ['Cash book', 'Petty cash book', 'Purchases book', 'Sales book', 'Purchases return book', 'Sales return book', 'Journal proper'], s = '', i;
    s += box(4, 52, 50, 30, ['Source', 'documents'], { s: 8.5 }) + box(188, 52, 40, 30, 'Ledger', { s: 9.5, fill: C.ok2, c: C.ok, tc: C.ink });
    for (i = 0; i < b.length; i++) {
      var y = 4 + i * 18;
      s += F.line(54, 67, 74, y + 7, { c: C.f3, w: 1 }) + F.line(176, y + 7, 188, 67, { c: C.f3, w: 1 });
      s += box(74, y, 102, 14, b[i], { s: 8, b: 0, fill: i === 0 ? C.or2 : i === 6 ? '#ffffff' : C.f1, c: i === 0 ? C.or : C.navy, tc: C.ink });
    }
    return F.svg(232, 132, s, 'source documents are recorded in seven books of original entry: cash book, petty cash book, purchases book, sales book, purchases return book, sales return book and journal proper; all of them are posted to the ledger');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch4',

    sheet: {
      title: 'Recording of Transactions II',
      sub: 'Cash books, the petty cash book, purchases, sales and returns books with GST, the journal proper and posting, on one page.',
      parts: [
        { name: 'Cash books', panels: [
          { name: 'Which book?', fig: figWhich(), f: ['Cash or cheque: cash book', 'Goods on credit: purchases, sales or returns book', 'Anything else: journal proper'],
            pts: ['Each special book is a book of original entry; the ledger is still the book of final entry', 'Benefits: division of work, saving of time, easy reference, better control'] },
          { name: 'Simple cash book', given: 'Arjun Stores, April', fig: figSimpleCB(), f: ['Balance = Receipts − Payments = 48,300 − 30,700 = ₹17,600'],
            pts: ['Receipts on the debit side (To), payments on the credit side (By)', 'It is the cash account itself: no Cash A/c in the ledger', 'Cash balance is always debit or nil'] },
          { name: 'Cash book with bank column', given: 'Arjun Stores, May', fig: figBankCB(), f: ['Cash: 36,000 − 24,000 = ₹12,000', 'Bank: 75,000 − 47,300 = ₹27,700'],
            pts: ['Cheques received and deposited, and cheque payments, go in the bank column', 'Bank charges: credit side, bank column', 'Bank column may show a credit balance: an overdraft'] },
          { name: 'Contra entries', fig: figContra(), f: ['Deposit: To Cash (C) in bank column, By Bank (C) in cash column'],
            pts: ['Only between cash and bank, marked C, never posted', 'Withdrawal from the bank for personal use is Drawings, not contra'] },
          { name: 'Petty cash: imprest system', given: 'imprest ₹5,000', fig: figImprest(), f: ['Reimbursement = amount spent = ₹3,430', 'Closing balance = 5,000 − 3,430 = ₹1,570'],
            pts: ['Small routine payments only, each with a voucher', 'Reimbursement entry: Petty Cash A/c Dr, To Cash A/c'] },
          { name: 'Analytical petty cash book', fig: figPettyCols(),
            pts: ['One column for each common head of expense', 'Only column totals are posted: each expense Dr, Petty Cash A/c Cr'] }
        ] },
        { name: 'Purchases, sales and returns books', panels: [
          { name: 'Purchases book', given: 'Arjun Stores, Chennai, June; example GST rates', fig: figPurBook(), f: ['Net = Gross − Trade discount (+ freight in the invoice)', 'Total = Net + GST'],
            pts: ['Credit purchases of goods only, from the supplier’s invoice', 'Cash purchases: cash book; assets on credit: journal proper'] },
          { name: 'GST on the invoice', given: 'example rate 18%', fig: figInvoice(), f: ['Same state: CGST = SGST = Net × rate ÷ 2', 'Another state: IGST = Net × rate'],
            pts: ['Discount off, freight on, then tax', 'Freight paid separately to a transporter is carriage inwards in the cash book'] },
          { name: 'Sales book', fig: figSalesBook(), f: ['Customer Dr with the total; Sales A/c and Output GST Cr'],
            pts: ['Credit sales of goods only, from copies of invoices issued', 'Output GST is a liability; input GST is an asset'] },
          { name: 'Returns books', fig: figReturns(), f: ['Return value = quantity × rate − same trade discount, plus GST at the same rate'],
            pts: ['Purchases return (outwards): debit note; sales return (inwards): credit note', 'Purchases return book total ₹3,024; sales return book total ₹6,778'] }
        ] },
        { name: 'Journal proper and posting', panels: [
          { name: 'Journal proper', fig: figJProper(),
            pts: ['Assets bought or sold on credit, goods withdrawn (at cost), bad debts, depreciation', 'Opening, closing, adjustment and rectification entries'] },
          { name: 'Posting a subsidiary book', fig: figPostPB(), f: ['Names daily, totals monthly'],
            pts: ['Purchases book: suppliers Cr; Purchases and Input GST Dr', 'Sales book: customers Dr; Sales and Output GST Cr', 'Returns books post the other way round'] },
          { name: 'The ledger after posting', fig: figLedger(), f: ['Meena Traders: 30,240 − 3,024 = ₹27,216 Cr', 'Input CGST: 2,520 − 162 = ₹2,358 Dr'],
            pts: ['A book total is posted as “To Sundries as per Purchases Book”', 'Contra entries in the cash book are never posted'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Ask three questions: cash or cheque? goods on credit? if neither, journal proper', 'For a furniture dealer, furniture is goods; for a garment shop it is an asset', 'Check every book line: net + CGST + SGST + IGST = total'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Recording a cash purchase in the purchases book', 'Charging GST on the list price before trade discount', 'Reimbursing the full imprest instead of the amount spent', 'Marking a personal withdrawal from the bank as contra'] },
        { kind: 'key', title: 'Words to know', items: ['Contra (C): entry on both sides of the cash book', 'Imprest: fixed float given to the petty cashier', 'Debit note: sent with purchases returns; credit note: issued for sales returns'] }
      ]
    },

    tips: {
      title: 'Recording of Transactions II',
      tagline: 'One book for each kind of repeated transaction.',
      about: { text: 'A busy business splits the journal into <b>special purpose books</b>: the <b>cash book</b> for every cash and cheque transaction, the <b>petty cash book</b> for small payments, the <b>purchases</b>, <b>sales</b> and <b>returns books</b> for goods on credit, and the <b>journal proper</b> for everything else. Personal accounts are posted daily and book totals monthly.', fig: figHub() },
      example: { text: 'Arjun Stores, May: cash 12,000 + 18,000 + 6,000 = 36,000 in, 15,000 + 9,000 = 24,000 out, balance <b>₹12,000</b>. Bank 40,000 + 15,000 + 20,000 = 75,000 in, 25,000 + 6,000 + 300 + 12,000 + 4,000 = 47,300 out, balance <b>₹27,700</b>. The two contra entries (shaded) are not posted.', fig: figBankCB() },
      remember: ['Purchases and sales books hold credit transactions in goods only', 'Contra entries touch cash and bank only and are never posted', 'Imprest reimbursement equals the amount spent', 'Trade discount comes off before GST'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Three questions find the book', how: 'Is it cash or cheque? Cash book. Is it goods on credit? Purchases, sales or a returns book. Neither? Journal proper.', fig: figWhich(),
          ex: ['Computer bought on credit from Sharma Electronics: journal proper (an asset)', 'Bus fare ₹180 for an office errand: petty cash book'] },
        { icon: 'ruler', col: 'ok', title: 'Cash cannot go red', how: 'Total both sides and put the difference on the payments side as Balance c/d. A credit cash balance means an error.', fig: figSimpleCB(),
          ex: ['Receipts 48,300, payments 30,700', 'Balance c/d ₹17,600; brought down on 1 May'] },
        { icon: 'swap', col: 'or', title: 'C means both columns, no posting', how: 'Cash paid into the bank or drawn for office use is written on both sides of the same book and marked C.', fig: figContra(),
          ex: ['Deposit ₹15,000: To Cash (C) in bank column; By Bank (C) in cash column', 'Owner draws ₹4,000 from the bank: By Drawings, bank column, not contra'] },
        { icon: 'loop', col: 'teal', title: 'Spend, show, get back what you spent', how: 'The petty cashier starts with the imprest, shows vouchers at the end, and is paid exactly the amount spent.', fig: figImprest(),
          ex: ['Imprest 5,000, spent 3,430, left 1,570', 'Reimbursed ₹3,430: 1,570 + 3,430 = 5,000'] },
        { icon: 'layers', col: 'vio', title: 'Post column totals, not lines', how: 'Each analysis column total is debited to its expense account; Petty Cash A/c is credited with the total spent.', fig: figPettyCols(),
          ex: ['Postage 550 + stationery 1,050 + conveyance 700 + cartage 420 + refreshments 360 + sundry 350', 'Total 3,430: one credit to Petty Cash A/c'] },
        { icon: 'coin', col: 'amber', title: 'Discount off, freight on, then tax', how: 'Take trade discount off the list price, add freight charged in the invoice, then work out GST on that taxable value.', fig: figInvoice(),
          ex: ['Kapoor Textiles: 30,000 − 1,500 + 500 = 29,000', 'IGST 12% = 3,480; invoice ₹32,480'] },
        { icon: 'split', col: 'navy', title: 'Same state splits, other state integrates', how: 'Within a state charge CGST and SGST at half the rate each. Across states charge IGST at the full rate. The total is the same.', fig: figSplit(),
          ex: ['Taxable 37,000 at 18%: CGST 3,330 + SGST 3,330', 'Another state: IGST 6,660; invoice ₹43,660 either way'] },
        { icon: 'book', col: 'or', title: 'A return reverses the tax too', how: 'Value a return at the original rate less the same trade discount, and reverse the GST at the original rate.', fig: figReturns(),
          ex: ['5 shirts @ ₹600 less 10% = 2,700; CGST 162 + SGST 162', 'Debit note to Meena Traders ₹3,024'] },
        { icon: 'check', col: 'ok', title: 'Names daily, totals monthly', how: 'Post each supplier or customer at once from the book. Post the column totals to Purchases or Sales and the GST accounts at the month end.', fig: figPostPB(),
          ex: ['Suppliers credited 30,240 + 32,480 + 11,800 = 74,520', 'Debits 66,000 + 2,520 + 2,520 + 3,480 = 74,520'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Name the book', note: 'Match each transaction', fig: figWhich() },
        { name: 'Cash book with bank column', note: 'Contra entries and balances', fig: figBankCB() },
        { name: 'Book with GST, then post', note: 'Net, tax, total and ledger', fig: figPurBook() }
      ] },
      checklist: ['Can you say which book records each kind of transaction?', 'Can you prepare and balance a simple and a double column cash book?', 'Can you prepare an analytical petty cash book under the imprest system?', 'Can you prepare purchases, sales and returns books with trade discount, freight and GST?', 'Can you post each book to the ledger, daily and monthly?'],
      motto: 'Right book first, then the right side.'
    },

    map: {
      title: 'Recording of Transactions II',
      theme: 'One book for each kind of transaction',
      big: 'The journal is split into special purpose books so that repeated transactions are recorded quickly by different people. Cash and cheques go to the cash book, small payments to the petty cash book, goods on credit to the purchases, sales and returns books, and the rest to the journal proper. All of them are posted to the ledger.',
      hub: { name: 'Special purpose books', fig: figHub(), f: ['Seven books of original entry', 'One ledger of final entry'] },
      nodes: [
        { name: 'Simple cash book', fig: figSimpleCB(), key: 'Receipts Dr, payments Cr', note: 'It is the cash account itself.' },
        { name: 'Cash book with bank column', fig: figBankCB(), key: 'Cash and bank columns, contra marked C', note: 'Bank may show an overdraft.' },
        { name: 'Petty cash book', fig: figImprest(), key: 'Imprest; reimburse the amount spent', note: 'Analysis columns save posting.' },
        { name: 'Purchases book', fig: figPurBook(), key: 'Credit purchases of goods, net of trade discount', note: 'CGST and SGST, or IGST.' },
        { name: 'Sales book', fig: figSalesBook(), key: 'Credit sales of goods', note: 'Output GST is a liability.' },
        { name: 'Returns books', fig: figReturns(), key: 'Debit note out, credit note in', note: 'Same discount and tax rate as the invoice.' },
        { name: 'Journal proper', fig: figJProper(), key: 'Assets on credit, drawings, bad debts, adjustments', note: 'The remainder book.' },
        { name: 'Posting', fig: figPostPB(), key: 'Names daily, totals monthly', note: 'Contra entries are not posted.' }
      ],
      links: [[0, 1, 'add a bank column'], [2, 1, 'reimbursed from'], [3, 5, 'reversed by purchases returns'], [4, 5, 'reversed by sales returns'], [3, 7, 'totals posted monthly'], [6, 7, 'posted like any journal entry']],
      flow: { title: 'How to record a transaction', steps: ['Ask: cash or cheque, goods on credit, or neither?', 'Pick the book', 'Work out net amount and GST if goods', 'Enter it in the book', 'Post names at once and totals at the month end'] },
      numbers: [['₹17,600', 'cash balance, 30 April'], ['₹27,700', 'bank balance, 31 May'], ['₹3,430', 'petty cash reimbursed'], ['₹74,520', 'purchases book total, June'], ['₹63,066', 'sales book total, June'], ['₹6,778', 'sales return book total']],
      connect: { before: ['Chapter 3: journal, ledger and GST entries'], after: ['Chapter 5: bank reconciliation statement', 'Chapter 6: trial balance'] }
    }
  };
})();
