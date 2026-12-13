/* Accountancy Studio (Class 11), Chapter 3 Recording of Transactions I: Quick sheet, Tips and tricks and Infographic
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

  // ---- figures (each a function, so every place gets its own copy)
  // from the source document to the ledger
  function figChain() {
    return F.svg(206, 134, vflow(20, 4, 140, 18, 8, ['Transaction', 'Source document', 'Voucher', 'Journal (original entry)', 'Ledger (final entry)'], { hi: [1] }) +
      F.lab(166, 39, 'invoice,', { s: 8, a: 'start', c: C.mut }) + F.lab(166, 49, 'receipt', { s: 8, a: 'start', c: C.mut }),
      'a transaction is proved by a source document such as an invoice or receipt, written up as a voucher, recorded in the journal and posted to the ledger');
  }
  // a debit voucher
  function figVoucher() {
    var s = F.rect(30, 6, 140, 100, { fill: '#ffffff', c: C.navy, r: 4, w: 1.3 }) + F.rect(30, 6, 140, 16, { fill: C.f1, c: 'none', w: 0 }) + T(100, 14.5, 'Meena Traders: Debit voucher', { s: 8.5 });
    [['No. D-12', 'Date 5 Apr 2026'], ['Debit: Rent A/c', ''], ['Credit: Cash A/c', ''], ['Amount ₹12,000', ''], ['(Being rent paid for April)', '']].forEach(function (l, i) { s += F.lab(36, 32 + i * 13, l[0], { s: 8.5, a: 'start', it: i === 4 ? 1 : 0, c: C.ink }) + (l[1] ? F.lab(164, 32, l[1], { s: 8.5, a: 'end', c: C.ink }) : ''); });
    s += F.line(36, 96, 84, 96, { c: C.f3, w: 1 }) + F.line(116, 96, 164, 96, { c: C.f3, w: 1 }) + N(60, 101, 'prepared by', { s: 7.5, c: C.mut }) + N(140, 101, 'authorised by', { s: 7.5, c: C.mut });
    return F.svg(200, 112, s, 'a debit voucher of Meena Traders for rent of 12,000 rupees paid in cash on 5 April 2026, with number, accounts, amount, narration and signatures');
  }
  // the equation after each of five transactions, to scale (capital green, liabilities orange)
  function figEquation() {
    var L = [0, 30000, 30000, 20000, 70000], k = 80 / 170000, y0 = 98, s = '';
    L.forEach(function (l, i) {
      var x = 12 + i * 40, hc = 100000 * k, hl = l * k;
      s += F.rect(x, y0 - hc, 28, hc, { fill: C.ok2, c: C.ok, w: 1 }) + (l ? F.rect(x, y0 - hc - hl, 28, hl, { fill: C.or2, c: CR, w: 1 }) : '');
      s += N(x + 14, y0 - hc - hl - 7, g(100000 + l), { s: 8, b: 1, c: C.navy }) + N(x + 14, y0 + 9, String(i + 1), { s: 8.5, c: C.mut });
    });
    s += F.line(6, y0, 206, y0, { c: C.mut, w: 1 }) + F.rect(10, 4, 9, 7, { fill: C.ok2, c: C.ok, w: 1 }) + N(22, 8, 'capital', { s: 8, a: 'start' }) + F.rect(10, 14, 9, 7, { fill: C.or2, c: CR, w: 1 }) + N(22, 18, 'liabilities', { s: 8, a: 'start' });
    return F.svg(212, 126, s + N(106, 119, 'transaction', { s: 8.5, c: C.mut }), 'total assets of Ravi Stationers after each of five transactions, 1,00,000, 1,30,000, 1,30,000, 1,20,000 and 1,70,000 rupees, always equal to liabilities plus capital, drawn to scale');
  }
  // capital moves with revenue, expenses and drawings
  function figCapWalk() {
    var st = [['1,00,000', ''], ['1,06,000', '+6,000 profit on sale'], ['1,02,000', '−4,000 salary'], ['99,000', '−3,000 drawings'], ['1,01,000', '+2,000 profit on sale']], s = '';
    st.forEach(function (q, i) { var y = 4 + i * 23; s += box(8, y, 64, 17, q[0], { s: 9, fill: i === 4 ? C.ok2 : C.f1, c: i === 4 ? C.ok : C.navy }); if (i) { s += F.arrow(40, y - 5, 40, y - 1, { c: C.or, w: 1.2, h: 4 }) + F.lab(80, y - 2, q[1], { s: 8.5, a: 'start', c: q[1].charAt(0) === '+' ? C.ok : C.bad, b: 1 }); } });
    return F.svg(200, 118, s, 'capital of Ravi Stationers moves from 1,00,000 to 1,06,000, 1,02,000, 99,000 and 1,01,000 rupees as revenue, an expense and drawings come in');
  }
  // modern rules: which side increases each type
  function figRules() {
    var rows = [['Account type', 'Increase', 'Decrease'], ['Assets', { t: 'Debit', c: DR, b: 1 }, { t: 'Credit', c: CR }], ['Expenses, losses', { t: 'Debit', c: DR, b: 1 }, { t: 'Credit', c: CR }], ['Drawings', { t: 'Debit', c: DR, b: 1 }, { t: 'Credit', c: CR }],
      ['Liabilities', { t: 'Credit', c: CR, b: 1 }, { t: 'Debit', c: DR }], ['Capital', { t: 'Credit', c: CR, b: 1 }, { t: 'Debit', c: DR }], ['Revenue, gains', { t: 'Credit', c: CR, b: 1 }, { t: 'Debit', c: DR }]];
    return F.svg(200, 112, tab(4, 4, [88, 52, 52], 15, rows, { al: ['l', 'c', 'c'], s: 9 }), 'modern rules: assets, expenses and drawings increase on the debit side; liabilities, capital and revenue increase on the credit side');
  }
  // traditional rules
  function figGolden() {
    var t = [['Personal', 'Dr the receiver', 'Cr the giver'], ['Real', 'Dr what comes in', 'Cr what goes out'], ['Nominal', 'Dr expenses, losses', 'Cr incomes, gains']], s = '';
    t.forEach(function (q, i) { var y = 4 + i * 34; s += F.rect(4, y, 196, 30, { fill: i % 2 ? '#ffffff' : C.f1, c: C.f3, r: 4, w: 1 }) + T(10, y + 15, q[0], { s: 9.5, a: 'start' }) + F.lab(72, y + 9, q[1], { s: 8.5, a: 'start', c: DR, b: 1 }) + F.lab(72, y + 22, q[2], { s: 8.5, a: 'start', c: CR, b: 1 }); });
    return F.svg(204, 108, s, 'traditional rules: personal accounts debit the receiver and credit the giver; real accounts debit what comes in and credit what goes out; nominal accounts debit expenses and losses and credit incomes and gains');
  }
  // the journal format with one entry
  function figJournal() {
    return F.svg(236, 64, jour(2, 2, [['Apr 1', 'Cash A/c', '1', '2,00,000', '', 'd'], ['', 'To Capital A/c', '2', '', '2,00,000', 'c'], ['', '(Being capital introduced)', '', '', '', 'n']], { ws: [26, 108, 18, 40, 40], s: 8 }),
      'the journal: date, particulars with the debit line, the credit line starting with To, and the narration, ledger folio, and debit and credit amounts of 2,00,000 rupees');
  }
  // a compound entry: full settlement with discount
  function figCompound() {
    return F.svg(238, 78, jour(2, 2, [['Apr 20', 'Arjun Stores A/c', '5', '45,000', '', 'd'], ['', 'To Cash A/c', '1', '', '44,000', 'c'], ['', 'To Discount Received A/c', '9', '', '1,000', 'c'], ['', '(Being full settlement)', '', '', '', 'n']], { ws: [26, 122, 14, 36, 36], s: 8 }),
      'a compound entry: Arjun Stores debited 45,000 rupees; cash credited 44,000 and discount received credited 1,000 rupees');
  }
  // a GST purchase within the state
  function figGstEntry() {
    return F.svg(236, 92, jour(2, 2, [['', 'Purchases A/c', '', '20,000', '', 'd'], ['', 'Input CGST A/c', '', '1,800', '', 'd'], ['', 'Input SGST A/c', '', '1,800', '', 'd'], ['', 'To Ravi Bros A/c', '', '', '23,600', 'c'], ['', '(Being goods bought with GST)', '', '', '', 'n']], { ws: [24, 120, 16, 36, 36], s: 8 }),
      'goods of 20,000 rupees bought on credit within the state: purchases debited 20,000, input CGST and input SGST debited 1,800 each, the supplier credited 23,600 rupees');
  }
  // goods lost by fire, claim admitted in part
  function figFire() {
    return F.svg(236, 78, jour(2, 2, [['', 'Insurance Co. A/c', '', '7,000', '', 'd'], ['', 'Loss by Fire A/c', '', '3,000', '', 'd'], ['', 'To Purchases A/c', '', '', '10,000', 'c'], ['', '(Being loss by fire)', '', '', '', 'n']], { ws: [24, 120, 16, 36, 36], s: 8 }),
      'goods costing 10,000 rupees lost by fire with a claim of 7,000 admitted: insurance company debited 7,000, loss by fire debited 3,000, purchases credited 10,000 rupees');
  }
  // posting: one entry to two accounts
  function figPosting() {
    var s = jour(2, 2, [['Apr 12', 'Cash A/c', '1', '18,000', '', 'd'], ['', 'To Sales A/c', '7', '', '18,000', 'c']], { ws: [26, 104, 18, 38, 38], s: 8.5 });
    s += tacc(2, 52, 232, 'Cash A/c', [['To Sales', '18,000']], []) + tacc(2, 88, 232, 'Sales A/c', [], [['By Cash', '18,000']]);
    s += F.arrow(15, 31, 15, 51, { c: DR, w: 1.3, h: 4.5 }) + F.path('M206 45 Q228 70 206 99', { c: CR, w: 1.3 }) + '<path d="M206 99 l3.5 -6 l2.5 4.5 z" fill="' + CR + '"/>';
    return F.svg(236, 118, s, 'posting: the debit to Cash A/c goes to the debit side of Cash A/c as To Sales; the credit to Sales A/c goes to the credit side of Sales A/c as By Cash');
  }
  // a balanced cash account
  function figCashAc() {
    return F.svg(236, 116, tacc(2, 2, 232, 'Cash A/c', [['To Capital', '2,00,000'], ['To Sales', '18,000']], [['By Bank', '80,000'], ['By Arjun Stores', '44,000'], ['By Rent', '8,000'], ['By Drawings', '5,000'], ['By Balance c/d', '81,000']],
      { tot: ['2,18,000', '2,18,000'], bd: ['To Balance b/d', '81,000'], aw: 42 }), 'Cash account of Meena Traders: debits 2,18,000 rupees, credits 1,37,000 rupees, so balance carried down 81,000 rupees on the credit side and brought down on the debit side');
  }
  // the hub: debit and credit, the two sides of every account
  function figHub() {
    var s = F.lab(60, 10, 'Debit side', { s: 11, b: 1, c: DR }) + F.lab(178, 10, 'Credit side', { s: 11, b: 1, c: CR }) + F.line(6, 20, 234, 20, { c: C.navy, w: 2.2 }) + F.line(120, 20, 120, 112, { c: C.navy, w: 2.2 });
    ['assets increase', 'expenses, losses', 'drawings', 'liabilities fall', 'capital falls', 'revenue falls'].forEach(function (t, i) { s += F.lab(60, 33 + i * 13, t, { s: 9, c: i < 3 ? C.ink : C.mut }); });
    ['liabilities increase', 'capital increases', 'revenue, gains', 'assets fall', 'expenses fall'].forEach(function (t, i) { s += F.lab(178, 33 + i * 13, t, { s: 9, c: i < 3 ? C.ink : C.mut }); });
    s += F.rect(6, 118, 228, 30, { fill: C.or2, c: C.or, r: 5, w: 1.3 }) + F.lab(120, 128, 'Total debits = Total credits', { s: 10, b: 1, c: C.ink }) + F.lab(120, 141, 'Meena Traders, April: ₹4,86,000 each', { s: 8.5, c: C.ink });
    return F.svg(240, 152, s, 'a large T: the debit side records increases in assets, expenses and drawings; the credit side records increases in liabilities, capital and revenue; total debits equal total credits, 4,86,000 rupees for Meena Traders in April');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch3',

    sheet: {
      title: 'Recording of Transactions I',
      sub: 'Source documents, vouchers, the accounting equation, rules of debit and credit, the journal and the ledger, on one page.',
      parts: [
        { name: 'Documents, vouchers and the equation', panels: [
          { name: 'Source documents', fig: figChain(), f: ['Cash memo, invoice, receipt, pay-in-slip, cheque, debit note, credit note'],
            pts: ['Every entry needs written proof', 'Debit note: sent to a supplier for goods returned; credit note: sent to a customer who returns goods'] },
          { name: 'Vouchers', fig: figVoucher(), f: ['Debit (cash paid) · Credit (cash received) · Transfer (no cash) · Compound'],
            pts: ['Shows: firm, number, date, accounts, amount in figures and words, narration, signatures', 'Vouchers are numbered serially and filed in date order'] },
          { name: 'Accounting equation', given: 'Ravi Stationers', fig: figEquation(), f: ['Assets = Liabilities + Capital', 'Capital = Assets − Liabilities'],
            pts: ['Every transaction keeps the two sides equal', 'Cash furniture purchase changes two assets: the total stays the same'] },
          { name: 'Equation with profit and drawings', fig: figCapWalk(), f: ['Assets = Liabilities + Capital + (Revenue − Expenses) − Drawings'],
            pts: ['Revenue raises capital; expenses and drawings lower it', 'On a sale, stock falls by cost; the profit goes to capital', 'A loan or cash from a debtor is not income'] }
        ] },
        { name: 'Rules, journal and ledger', panels: [
          { name: 'Rules of debit and credit', fig: figRules(), f: ['Debit: assets, expenses, drawings up', 'Credit: liabilities, capital, revenue up'],
            pts: ['NCERT uses this accounting equation approach', 'Total debits = total credits in every entry'] },
          { name: 'Traditional rules', given: 'not in NCERT (enrichment)', fig: figGolden(),
            pts: ['Personal: natural, artificial (bank, company), representative (outstanding salary)', 'Real: cash, furniture, goodwill', 'Nominal: rent, wages, commission received'] },
          { name: 'The journal', fig: figJournal(), f: ['Date · Particulars · L.F. · Debit ₹ · Credit ₹'],
            pts: ['Book of original entry, in date order', 'Debit line first with Dr.; credit line indented with To; then the narration', 'Goods for resale: Purchases A/c; an asset for use: its own account'] },
          { name: 'Compound entries', fig: figCompound(),
            pts: ['One debit with two or more credits, or the reverse', 'Discount on full settlement: Discount Received (buyer) or Discount Allowed (seller)', 'Goods taken by the owner: Drawings Dr, To Purchases, at cost'] },
          { name: 'GST in the journal', given: 'example rate 18%', fig: figGstEntry(), f: ['Same state: Input CGST + Input SGST', 'Another state: Input IGST'],
            pts: ['GST on purchases is debited to input tax accounts, not to Purchases', 'GST on sales is credited to output tax accounts'] },
          { name: 'Ledger and posting', fig: figPosting(), f: ['Dr side: To (account credited)', 'Cr side: By (account debited)'],
            pts: ['Ledger: book of final entry, one account a page', 'J.F. in the ledger, L.F. in the journal'] },
          { name: 'Balancing an account', fig: figCashAc(), f: ['Balance = bigger total − smaller total'],
            pts: ['Write Balance c/d on the smaller side; Balance b/d on the other side next day', 'Cash A/c can never have a credit balance', 'Expense and income accounts are closed to the profit and loss account'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Name the two accounts, their types, and up or down: the side follows', 'In the ledger, write the other account’s name: To on the debit side, By on the credit side', 'Check after every entry: debit total = credit total'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Debiting Purchases A/c for furniture or a computer bought for use', 'Treating drawings as an expense', 'Writing Balance c/d on the larger side'] },
        { kind: 'key', title: 'Words to know', items: ['L.F.: ledger folio (in the journal)', 'J.F.: journal folio (in the ledger)', 'c/d: carried down; b/d: brought down'] }
      ]
    },

    tips: {
      title: 'Recording of Transactions I',
      tagline: 'Two accounts, two sides, one equal amount.',
      about: { text: 'Every transaction is proved by a <b>source document</b> and a <b>voucher</b>, analysed with the <b>accounting equation</b>, and written in the <b>journal</b> by the rules of debit and credit. Each journal entry is then posted to <b>ledger</b> accounts, which are balanced at the end of the period.', fig: figHub() },
      example: { text: 'Meena Traders’ ten April entries total ₹4,86,000 on each side. Cash A/c: debits 2,00,000 + 18,000 = 2,18,000; credits 80,000 + 44,000 + 8,000 + 5,000 = 1,37,000; balance c/d <b>₹81,000</b>. Listing every balance: debits ₹2,49,000 = credits ₹2,49,000.', fig: figCashAc() },
      remember: ['Assets, expenses and drawings rise on the debit side', 'Liabilities, capital and revenue rise on the credit side', 'Every entry: total debits = total credits'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Check the equation every line', how: 'After each transaction add up assets, and add liabilities to capital. If they differ, a figure is wrong.', fig: figEquation(),
          ex: ['Ravi Stationers: started with cash ₹1,00,000; goods on credit ₹30,000', 'Assets 1,30,000 = creditors 30,000 + capital 1,00,000'] },
        { icon: 'split', col: 'or', title: 'A sale moves stock at cost', how: 'Cash or debtors go up by the selling price, stock goes down by cost, and the difference is profit added to capital.', fig: figCapWalk(),
          ex: ['Goods costing ₹12,000 sold for ₹18,000 cash', 'Cash +18,000, stock −12,000, capital +6,000'] },
        { icon: 'check', col: 'ok', title: 'Type, change, side', how: 'For each account say its type and whether it rises or falls. The modern rules then give the side.', fig: figRules(),
          ex: ['Machinery bought by cheque ₹60,000', 'Machinery (asset up): Debit. Bank (asset down): Credit'] },
        { icon: 'book', col: 'teal', title: 'Traditional rules (enrichment): classify first', how: 'NCERT uses only the equation approach; the golden rules are an older method that also gives the right entry. Classify the account as personal, real or nominal, then apply its rule.', fig: figGolden(),
          ex: ['Rent paid ₹8,000: Rent (nominal, expense) Dr; Cash (real, goes out) Cr', 'Outstanding salary is a representative personal account'] },
        { icon: 'coin', col: 'vio', title: 'Settlement with discount', how: 'The creditor is debited with the full amount owed. Cash paid and discount received together make up the credit.', fig: figCompound(),
          ex: ['Arjun Stores owed ₹45,000, settled for ₹44,000', 'Arjun Stores Dr 45,000; To Cash 44,000; To Discount Received 1,000'] },
        { icon: 'flame', col: 'amber', title: 'Goods out without a sale: credit Purchases', how: 'Goods taken home, given as samples or lost by fire leave at cost, so Purchases A/c is credited.', fig: figFire(),
          ex: ['Drawings Dr 3,000, To Purchases 3,000 (goods taken home)', 'Fire loss ₹10,000, claim ₹7,000: Insurance Co. Dr 7,000; Loss by Fire Dr 3,000; To Purchases 10,000'] },
        { icon: 'plus', col: 'navy', title: 'GST goes to its own accounts', how: 'Debit input CGST and SGST (or IGST) on purchases; credit output tax on sales. The goods account takes only the price.', fig: figGstEntry(),
          ex: ['Goods ₹20,000 from Ravi Bros (same state), GST 18%', 'Purchases 20,000 + Input CGST 1,800 + Input SGST 1,800 = Ravi Bros 23,600'] },
        { icon: 'swap', col: 'or', title: 'Posting crosses over', how: 'In each account write the name of the other account. The debit side starts with To, the credit side with By.', fig: figPosting(),
          ex: ['Cash A/c Dr, To Sales A/c ₹18,000', 'Cash A/c: To Sales 18,000. Sales A/c: By Cash 18,000'] },
        { icon: 'ruler', col: 'ok', title: 'Balance on the smaller side', how: 'Total both sides, put the difference on the smaller side as Balance c/d, rule off, and bring it down on the other side.', fig: figCashAc(),
          ex: ['Cash: 2,18,000 against 1,37,000', 'Balance c/d 81,000 on the credit side; Balance b/d 81,000 Dr on 1 May'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Accounting equation', note: 'Table of assets, liabilities, capital', fig: figEquation() },
        { name: 'Journalise', note: 'Entry, amounts, narration', fig: figJournal() },
        { name: 'Post and balance', note: 'To and By, c/d and b/d', fig: figCashAc() }
      ] },
      checklist: ['Can you name seven source documents and four types of voucher?', 'Can you show the effect of ten transactions on A = L + C?', 'Can you state the rules of debit and credit for the five types of account and for drawings?', 'Can you journalise compound, discount, drawings, fire loss and GST entries?', 'Can you post a journal and balance the accounts?'],
      motto: 'Every debit has an equal credit.'
    },

    map: {
      title: 'Recording of Transactions I',
      theme: 'Every debit has an equal credit',
      big: 'Each transaction has two equal sides. The accounting equation shows this for the whole business, the rules of debit and credit show it for each account, the journal records it in date order and the ledger sorts it account by account, so total debits always equal total credits.',
      hub: { name: 'Debit and credit', fig: figHub(), f: ['Assets = Liabilities + Capital', 'Total debits = Total credits'] },
      nodes: [
        { name: 'Source documents', fig: figChain(), key: 'Invoice, cash memo, receipt, debit and credit notes', note: 'The proof behind every entry.' },
        { name: 'Vouchers', fig: figVoucher(), key: 'Debit, credit, transfer, compound', note: 'Numbered, dated and authorised.' },
        { name: 'Accounting equation', fig: figEquation(), key: 'A = L + C', note: 'Stays equal after every transaction.' },
        { name: 'Profit and drawings', key: 'Revenue raises capital; expenses and drawings lower it', note: 'Stock leaves at cost on a sale.' },
        { name: 'Rules of debit and credit', fig: figRules(), key: 'Assets, expenses, drawings: Dr up', note: 'Liabilities, capital, revenue: Cr up.' },
        { name: 'Journal', fig: figJournal(), key: 'Date, particulars, L.F., debit, credit', note: 'Book of original entry.' },
        { name: 'Ledger and posting', fig: figPosting(), key: 'To on the debit side, By on the credit side', note: 'Book of final entry.' },
        { name: 'Balancing', key: 'Balance c/d on the smaller side', note: 'Balances feed the trial balance (Chapter 6).' }
      ],
      links: [[0, 1, 'is written up as a'], [2, 3, 'extended with revenue and expenses'], [2, 4, 'gives the'], [4, 5, 'decide each line of the'], [5, 6, 'is posted to the'], [6, 7, 'ends with']],
      flow: { title: 'How to journalise a transaction', steps: ['Find the two (or more) accounts', 'Say the type of each account', 'Decide whether each rises or falls', 'Apply the rule: debit or credit', 'Write the entry with its narration and check debits = credits'] },
      numbers: [['2', 'sides to every transaction'], ['5', 'types of account: asset, liability, capital, revenue, expense'], ['₹4,86,000', 'April journal total, Meena Traders'], ['₹81,000', 'cash balance on 30 April']],
      connect: { before: ['Chapter 1: basic terms', 'Chapter 2: dual aspect concept'], after: ['Chapter 4: special purpose books', 'Chapter 6: trial balance'] }
    }
  };
})();
