/* Accountancy Studio (Class 11), Chapter 1 Introduction to Accounting: Quick sheet, Tips and tricks and Infographic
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

  // ---- figures (each a function, so every place gets its own copy)
  // the accounting process, top to bottom
  function figProcess() {
    var s = vflow(8, 6, 150, 18, 8, ['Identify and measure', 'Record: journal', 'Classify: ledger', 'Summarise: statements', 'Analyse and communicate'], { hi: [4] });
    s += F.line(164, 33, 168, 33, { c: C.mut, w: 1 }) + F.line(168, 33, 168, 62, { c: C.mut, w: 1 }) + F.line(164, 62, 168, 62, { c: C.mut, w: 1 }) + N(173, 42, 'book-', { s: 9, c: C.mut, a: 'start' }) + N(173, 53, 'keeping', { s: 9, c: C.mut, a: 'start' });
    return F.svg(212, 136, s, 'the accounting process from identifying and measuring transactions to recording, classifying, summarising, analysing and communicating; bookkeeping is the recording and classifying part');
  }
  function figStatements() {
    var s = T(65, 9, 'Income statement', { s: 9.5 }) + T(194, 9, 'Balance sheet', { s: 9.5 });
    s += tab(2, 18, [88, 48], 15, [['Sales', '6,00,000'], ['Cost of goods sold', '(4,20,000)'], ['Expenses', '(96,000)'], ['Net profit', '84,000']], { al: ['l', 'r'], s: 8, head: false, tot: [3] });
    s += tab(148, 18, [48, 44], 15, [['Capital', '2,44,000'], ['Loan', '80,000'], ['Creditors', '1,00,000'], ['Assets', '4,24,000']], { al: ['l', 'r'], s: 8, head: false, tot: [3] });
    s += F.path('M139 70 Q144 40 146 27', { c: C.or, w: 1.4 }) + '<path d="M146.5 24 l-4 6 l5.5 0.6 z" fill="' + C.or + '"/>';
    s += N(65, 89, 'for a period (a film)', { s: 9, c: C.mut }) + N(194, 89, 'on a date (a photo)', { s: 9, c: C.mut }) + T(123, 106, 'net profit flows into capital', { s: 9.5, c: C.or });
    return F.svg(246, 114, s, 'an income statement for a period gives net profit of 84,000 rupees, which flows into capital of 2,44,000 rupees on the balance sheet on a date');
  }
  function figUsers() {
    var bx = [64, 40, 136, 84], s = F.rect(bx[0], bx[1], bx[2] - bx[0], bx[3] - bx[1], { fill: C.or2, c: C.or, r: 8, w: 1.4 }) + T(100, 51, 'Internal', { s: 10, c: C.or }) + N(100, 64, 'owners', { s: 9.5 }) + N(100, 76, 'management', { s: 9.5 });
    var ext = [[100, 12, 'Investors'], [34, 22, 'Lenders'], [168, 22, 'Creditors'], [34, 62, 'Government'], [168, 62, 'Employees'], [40, 104, 'Customers'], [162, 104, 'Researchers']];
    ext.forEach(function (e) {
      var hw = e[2].length * 9.5 * 0.31 + 3, dx = 100 - e[0], dy = 62 - e[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var t1 = Math.min(ux ? hw / Math.abs(ux) : 1e9, uy ? 8 / Math.abs(uy) : 1e9), t2 = Math.min(ux ? 36 / Math.abs(ux) : 1e9, uy ? 22 / Math.abs(uy) : 1e9) + 2;
      if (L - t2 > t1) s += F.line(e[0] + ux * t1, e[1] + uy * t1, 100 - ux * t2, 62 - uy * t2, { c: C.f3, w: 1 });
      s += T(e[0], e[1], e[2], { s: 9.5 });
    });
    return F.svg(204, 116, s + T(100, 98, 'External', { s: 9.5, c: C.mut }), 'owners and management are internal users; investors, lenders, creditors, government, employees, customers and researchers are external users');
  }
  function figQual() {
    var t = [['Reliability', 'verifiable, neutral'], ['Relevance', 'timely, useful'], ['Understandability', 'clear, classified'], ['Comparability', 'intra and inter-firm']], s = '';
    t.forEach(function (q, i) { var x = 6 + (i % 2) * 104, y = 8 + Math.floor(i / 2) * 50, gr = !(i % 3);
      s += F.rect(x, y, 98, 42, { fill: gr ? C.ok2 : C.f1, c: gr ? C.ok : C.navy, r: 5, w: 1.2 }) + T(x + 49, y + 15, q[0], { s: 9.5, c: gr ? C.ok : C.navy }) + N(x + 49, y + 29, q[1], { s: 8.5 }); });
    return F.svg(214, 108, s, 'the four qualitative characteristics: reliability, relevance, understandability and comparability');
  }
  function figCapital() {
    var A = 500000, Lb = 150000, k = 100 / A, y0 = 112, s = '';
    s += F.rect(30, y0 - A * k, 44, A * k, { fill: C.f2, c: C.navy, w: 1.2 }) + T(52, y0 - A * k / 2, 'Assets', { s: 9.5 }) + N(52, y0 + 9, R(A), { s: 9 });
    s += F.rect(116, y0 - Lb * k, 44, Lb * k, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(116, y0 - A * k, 44, (A - Lb) * k, { fill: C.ok2, c: C.ok, w: 1.2 });
    s += T(138, y0 - Lb * k / 2, 'Liab.', { s: 9.5, c: C.or }) + T(138, y0 - Lb * k - (A - Lb) * k / 2, 'Capital', { s: 9.5, c: C.ok }) + N(185, y0 - Lb * k / 2, '1,50,000', { s: 8.5, a: 'middle' }) + N(185, y0 - Lb * k - (A - Lb) * k / 2, '3,50,000', { s: 8.5 });
    s += T(95, y0 - A * k / 2, '=', { s: 14 }) + F.line(20, y0, 204, y0, { c: C.mut, w: 1 });
    return F.svg(208, 130, s, 'assets of 5,00,000 rupees equal liabilities of 1,50,000 rupees plus capital of 3,50,000 rupees, drawn to scale');
  }
  // closing capital as a walk, to scale
  function figClosing() {
    var V = [['Opening', 200000, 0], ['Profit', 84000, 1], ['Drawings', -40000, 1], ['Closing', 244000, 0]], k = 90 / 300000, y0 = 104, s = '', run = 0;
    V.forEach(function (v, i) {
      var x = 14 + i * 47, top, h, fill, col;
      if (!v[2]) { top = y0 - v[1] * k; h = v[1] * k; fill = C.f2; col = C.navy; run = v[1]; }
      else if (v[1] > 0) { top = y0 - (run + v[1]) * k; h = v[1] * k; fill = C.ok2; col = C.ok; run += v[1]; }
      else { top = y0 - run * k; h = -v[1] * k; fill = '#f8dede'; col = C.bad; run += v[1]; }
      s += F.rect(x, top, 34, h, { fill: fill, c: col, w: 1.2 }) + N(x + 17, top - 7, (v[2] ? (v[1] > 0 ? '+' : '−') : '') + g(Math.abs(v[1])), { s: 8.5, c: col }) + N(x + 17, y0 + 9, v[0], { s: 8.5 });
    });
    return F.svg(204, 122, s + F.line(8, y0, 198, y0, { c: C.mut, w: 1 }), 'opening capital 2,00,000 plus profit 84,000 minus drawings 40,000 gives closing capital 2,44,000, drawn to scale');
  }
  // assets and liabilities: the 12-month test
  function figTree() {
    var s = box(8, 6, 88, 18, 'Assets', { fill: C.ok2, c: C.ok, tc: C.ok }) + box(104, 6, 88, 18, 'Liabilities', { fill: C.or2, c: C.or, tc: C.ink });
    s += F.line(52, 24, 30, 40, { c: C.f3 }) + F.line(52, 24, 74, 40, { c: C.f3 }) + F.line(148, 24, 126, 40, { c: C.f3 }) + F.line(148, 24, 170, 40, { c: C.f3 });
    s += box(6, 40, 46, 30, ['Non-', 'current'], { s: 9, fill: '#ffffff' }) + box(54, 40, 42, 30, ['Current', '(12 m)'], { s: 9, fill: '#ffffff' }) + box(102, 40, 46, 30, ['Non-', 'current'], { s: 9, fill: '#ffffff' }) + box(150, 40, 44, 30, ['Current', '(12 m)'], { s: 9, fill: '#ffffff' });
    s += N(29, 80, 'machinery', { s: 8.5 }) + N(29, 91, 'patents', { s: 8.5 }) + N(75, 80, 'stock', { s: 8.5 }) + N(75, 91, 'debtors', { s: 8.5 });
    s += N(125, 80, 'long loan', { s: 8.5 }) + N(172, 80, 'creditors', { s: 8.5 }) + N(172, 91, 'overdraft', { s: 8.5 });
    return F.svg(200, 102, s, 'assets and liabilities are each split into non-current and current by the twelve-month test, with examples');
  }
  // capital and revenue expenditure: how long the benefit lasts
  function figCapRev() {
    var s = '', i; for (i = 0; i <= 5; i++) s += F.line(30 + i * 32, 92, 30 + i * 32, 96, { c: C.mut, w: 1 }) + (i < 5 ? N(46 + i * 32, 104, 'Yr ' + (i + 1), { s: 8.5, c: C.mut }) : '');
    s += F.line(30, 92, 192, 92, { c: C.mut, w: 1 }) + F.rect(30, 24, 160, 18, { fill: C.ok2, c: C.ok, r: 3, w: 1.2 }) + T(110, 33.5, 'Capital: new machine', { s: 9.5, c: C.ok });
    s += F.rect(30, 56, 32, 18, { fill: C.or2, c: C.or, r: 3, w: 1.2 }) + N(66, 65, 'Revenue: repairs, wages', { s: 9, a: 'start' }) + F.line(62, 50, 62, 92, { c: C.mut, w: 1, dash: 1 });
    return F.svg(200, 112, s + N(110, 12, 'how long does the benefit last?', { s: 9.5, c: C.mut }), 'capital expenditure gives a benefit over several years; revenue expenditure gives its benefit within the year');
  }
  // debtor and creditor
  function figDebtor() {
    var s = box(4, 30, 58, 34, ['Meena', 'Traders'], { s: 9.5 }) + box(138, 30, 58, 34, ['Arjun', 'Stores'], { s: 9.5 });
    s += F.arrow(64, 40, 136, 40, { c: C.or, w: 1.5, h: 5 }) + N(100, 32, 'goods ₹20,000', { s: 8.5, c: C.or }) + F.arrow(136, 56, 64, 56, { c: C.navy, w: 1.2, h: 5, dash: 1 }) + N(100, 65, 'pays later', { s: 8.5, c: C.mut });
    s += T(33, 80, 'creditor', { s: 9.5, c: C.ok }) + N(42, 92, 'of Arjun Stores', { s: 8.5 }) + T(167, 80, 'debtor', { s: 9.5, c: C.bad }) + N(158, 92, 'of Meena Traders', { s: 8.5 });
    return F.svg(200, 100, s + N(100, 11, 'credit sale: a debtor and a creditor', { s: 9.5, c: C.mut }), 'Meena Traders sells goods of 20,000 rupees on credit to Arjun Stores: Arjun Stores becomes a debtor of Meena Traders, and Meena Traders a creditor of Arjun Stores');
  }
  function figDisc() {
    var LP = 50000, TD = LP * 0.10, IP = LP - TD, CD = IP * 0.02, CP = IP - CD;
    var rows = [['List price', R(LP), C.ink], ['Less trade discount 10%', R(TD), C.mut], ['Invoice price (booked)', R(IP), C.navy], ['Less cash discount 2%', R(CD), C.or], ['Cash paid in time', R(CP), C.ok]], s = '';
    rows.forEach(function (r, i) { var y = 10 + i * 21; s += F.rect(8, y, 184, 17, { fill: i % 2 ? '#ffffff' : C.f1, c: i === 2 || i === 4 ? r[2] : C.f3, r: 3, w: i === 2 || i === 4 ? 1.3 : 0.8 }) + N(13, y + 9, r[0], { s: 9, a: 'start', c: r[2], b: i === 2 || i === 4 ? 1 : 0 }) + N(187, y + 9, r[1], { s: 9, a: 'end', c: r[2], b: 1 }); });
    return F.svg(200, 118, s, 'list price 50,000, trade discount 10 percent 5,000, invoice price 45,000, cash discount 2 percent 900, cash paid 44,100');
  }
  // historical cost: land in the books against its market value, to scale
  function figHist() {
    var k = 80 / 4000000, y0 = 98, s = F.rect(40, y0 - 1000000 * k, 40, 1000000 * k, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(120, y0 - 4000000 * k, 40, 4000000 * k, { fill: '#ffffff', c: C.mut, w: 1.2, dash: 1 });
    s += N(60, y0 - 1000000 * k - 8, '10,00,000', { s: 9, b: 1, c: C.navy }) + N(140, y0 - 4000000 * k - 8, '40,00,000', { s: 9, c: C.mut }) + F.line(24, y0, 178, y0, { c: C.mut, w: 1 });
    return F.svg(200, 120, s + N(60, y0 + 10, 'in the books', { s: 9 }) + N(140, y0 + 10, 'market value', { s: 9, c: C.mut }), 'land bought for 10,00,000 rupees stays at cost in the books though its market value is now 40,00,000 rupees, drawn to scale');
  }
  // a voucher: the proof behind every entry
  function figVoucher() {
    var s = F.rect(30, 6, 140, 100, { fill: '#ffffff', c: C.navy, r: 4, w: 1.3 }) + F.rect(30, 6, 140, 16, { fill: C.f1, c: 'none', w: 0 }) + T(100, 14.5, 'Debit voucher', { s: 9.5 });
    [['No. 17', 'Date 3 Apr'], ['Debit: Rent A/c', ''], ['Credit: Cash A/c', ''], ['Amount ₹12,000', ''], ['(Being rent paid)', '']].forEach(function (l, i) { s += N(36, 32 + i * 13, l[0], { s: 8.5, a: 'start', it: i === 4 ? 1 : 0 }) + (l[1] ? N(164, 32, l[1], { s: 8.5, a: 'end' }) : ''); });
    s += F.line(36, 96, 84, 96, { c: C.f3, w: 1 }) + F.line(116, 96, 164, 96, { c: C.f3, w: 1 }) + N(60, 101, 'prepared', { s: 7.5, c: C.mut }) + N(140, 101, 'authorised', { s: 7.5, c: C.mut });
    return F.svg(200, 112, s, 'a debit voucher for rent of 12,000 rupees paid in cash, with number, date, accounts, amount, narration and signatures');
  }
  // gain on the sale of an old asset
  function figGain() {
    var k = 70 / 15000, y0 = 92, s = F.rect(30, y0 - 12000 * k, 40, 12000 * k, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(98, y0 - 15000 * k, 40, 15000 * k, { fill: C.ok2, c: C.ok, w: 1.2 });
    s += F.line(70, y0 - 12000 * k, 146, y0 - 12000 * k, { c: C.ok, w: 1, dash: 1 }) + F.line(146, y0 - 15000 * k, 146, y0 - 12000 * k, { c: C.ok, w: 1.2 }) + N(150, y0 - 13500 * k, 'gain 3,000', { s: 8.5, c: C.ok, b: 1, a: 'start' });
    s += N(50, y0 - 12000 * k - 8, '12,000', { s: 9 }) + N(118, y0 - 15000 * k - 8, '15,000', { s: 9 }) + F.line(16, y0, 196, y0, { c: C.mut, w: 1 });
    return F.svg(204, 114, s + N(50, y0 + 10, 'book value', { s: 9 }) + N(118, y0 + 10, 'sale price', { s: 9 }), 'old furniture with a book value of 12,000 rupees sold for 15,000 rupees gives a gain of 3,000 rupees, drawn to scale');
  }
  function figLoop() {
    var P = [['Transactions', 'vouchers'], ['Journal', 'record'], ['Ledger', 'classify'], ['Statements', 'summarise'], ['Users', 'analyse'], ['Decisions', 'plan, act']], cx = 115, cy = 76, rx = 80, ry = 62, hw = 33, hh = 11, s = '', pts = [];
    P.forEach(function (p, i) { var a = -Math.PI / 2 + i * Math.PI / 3; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); });
    pts.forEach(function (p, i) { var q = pts[(i + 1) % 6], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var t = Math.min(ux ? hw / Math.abs(ux) : 1e9, uy ? hh / Math.abs(uy) : 1e9) + 3;
      s += F.arrow(p[0] + ux * t, p[1] + uy * t, q[0] - ux * t, q[1] - uy * t, { c: C.or, w: 1.5, h: 5 }); });
    pts.forEach(function (p, i) { s += box(p[0] - hw, p[1] - hh, 2 * hw, 2 * hh, P[i], { s: 8.5, ls: 10, fill: i === 0 || i === 5 ? C.or2 : C.f1, c: i === 0 || i === 5 ? C.or : C.navy, tc: C.navy }); });
    return F.svg(230, 154, s + N(cx, cy - 6, 'an information', { s: 9.5, c: C.mut }) + N(cx, cy + 7, 'system', { s: 9.5, c: C.mut }),
      'a loop from transactions and vouchers to journal, ledger, statements, users and their decisions, which lead to new transactions');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch1',

    sheet: {
      title: 'Introduction to Accounting',
      sub: 'Meaning, objectives, users, qualitative characteristics and the basic accounting terms, on one page.',
      parts: [
        { name: 'Accounting as an information system', panels: [
          { name: 'Meaning of accounting', fig: figProcess(), f: ['Identify, measure, record, classify, summarise, analyse, interpret, communicate'],
            pts: ['Only transactions and events of a financial character, measured in money', 'Bookkeeping is recording and classifying; accounting goes on to report and explain', 'AICPA (1941): the art of recording, classifying and summarising in terms of money, and interpreting the results'] },
          { name: 'Source of information', given: 'two main types', fig: figStatements(), f: ['Profit or loss: income statement, for a period', 'Financial position: balance sheet, on a date'],
            pts: ['Data in, information out: accounting is the language of business', 'Branches: financial, cost and management accounting'] },
          { name: 'Objectives and role', f: ['Record, find profit, show position, inform users'],
            pts: ['Also helps prevent and detect errors and frauds', 'Role: language of business, historical record, current economic reality, information system, legal needs (tax, GST)', 'Earning profit is the aim of the business, not of accounting'] },
          { name: 'Users and their needs', fig: figUsers(), f: ['Internal: owners, management', 'External: investors, lenders, creditors, government, employees, customers, researchers'],
            pts: ['Lender: can the loan and interest be repaid?', 'Creditor: will the firm pay soon?', 'Tax authorities: profit for income tax, sales for GST'] },
          { name: 'Qualitative characteristics', fig: figQual(), f: ['Reliability, relevance, understandability, comparability'],
            pts: ['Relevant information is timely: late accounts lose value', 'Comparability needs the same methods every year'] },
          { name: 'Advantages and limitations', fig: figHist(),
            pts: ['Advantages: replaces memory, comparison, decisions, evidence in court, tax, sale of business', 'Limitations: only money items, historical cost ignores price changes, estimates, window dressing', 'Land bought at ₹10,00,000 stays at cost though now worth ₹40,00,000'] }
        ] },
        { name: 'Basic accounting terms', panels: [
          { name: 'Entity, transaction, voucher', fig: figVoucher(),
            pts: ['Business entity: books kept for the business, apart from the owner', 'Transaction: an exchange that changes the financial position and is measured in money; cash or credit', 'Voucher: the documentary proof behind every entry'] },
          { name: 'Capital and drawings', fig: figCapital(), f: ['Capital = Assets − Liabilities', 'Closing capital = Opening capital + Additional capital + Profit − Drawings'],
            pts: ['Capital is a liability of the business towards the owner', 'Drawings: cash, goods or any asset taken for personal use; not an expense'] },
          { name: 'Assets and liabilities', fig: figTree(), f: ['Current: realised or payable within 12 months', 'Non-current: held or payable beyond 12 months'],
            pts: ['Non-current assets may be tangible (machinery) or intangible (patents, goodwill)', 'Bank overdraft is a current liability'] },
          { name: 'Expenditure, expense and income', fig: figCapRev(), f: ['Gross profit = Sales − Cost of goods sold', 'Net profit = Gross profit + Other incomes − Other expenses and losses'],
            pts: ['Capital expenditure: benefit beyond the year (asset, installation)', 'Revenue expenditure: benefit within the year (repairs, wages)', 'Expense is the cost used up to earn revenue of the period'] },
          { name: 'Gain and loss', fig: figGain(), f: ['Gain or loss on sale = Sale price − Book value'],
            pts: ['Gain: profit from an event incidental to the business, such as selling an old asset', 'Loss: money or money’s worth given up for nothing, such as goods lost by fire'] },
          { name: 'Goods, purchases, sales, stock', fig: figDebtor(), f: ['Debtor: owes the business', 'Creditor: the business owes it'],
            pts: ['Purchases and sales are of goods the business deals in, cash and credit', 'Stock: goods unsold on a date (closing stock)', 'A machine bought for use is an asset, not a purchase'] },
          { name: 'Trade and cash discount', fig: figDisc(), f: ['Invoice price = List price − Trade discount', 'Cash discount is on the invoice price'],
            pts: ['Trade discount is not entered in the books', 'Cash discount is recorded: allowed (expense) by the seller, received (income) by the buyer'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Can it be measured in money and has it happened? Only then record it', 'Twelve months decides current or non-current', 'Benefit beyond the year: capital expenditure'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Treating drawings as a business expense', 'Recording trade discount, or working cash discount on the list price', 'Calling the money from selling old furniture revenue: it is a gain (or a loss) on the asset'] },
        { kind: 'key', title: 'Words to get right', items: ['Balance sheet: “as at” a date', 'Income statement: “for the year ended”', 'Accounting is wider than bookkeeping'] }
      ]
    },

    tips: {
      title: 'Introduction to Accounting',
      tagline: 'Money only, from the business’s point of view, for the people who decide.',
      about: { text: 'Accounting picks out the <b>financial transactions</b> of a business, records and classifies them, and summarises them into an income statement (profit for a period) and a balance sheet (position on a date). Owners, managers, lenders, government and others use this information to decide. The chapter ends with the <b>basic terms</b> used in every later chapter.', fig: figLoop() },
      example: { text: 'Meena starts 2026-27 with capital of ₹2,00,000, earns a profit of ₹84,000 and withdraws ₹40,000. Closing capital = 2,00,000 + 84,000 − 40,000 = <b>₹2,44,000</b>. Her assets on 31 March 2027 are ₹4,24,000, so liabilities = 4,24,000 − 2,44,000 = ₹1,80,000.', fig: figClosing() },
      remember: ['A transaction is measured in money and changes the financial position', 'Profit is for a period; position is on a date', 'Capital is the owner’s claim; drawings reduce it'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Say the process in order', how: 'Learn the eight steps as I M R C S A I C. Bookkeeping covers only recording and classifying.', fig: figProcess(),
          ex: ['Identify, Measure, Record, Classify, Summarise, Analyse, Interpret, Communicate', 'Trial balance and statements belong to summarising'] },
        { icon: 'search', col: 'or', title: 'Is it a transaction?', how: 'Ask two questions: has something changed hands, and can it be measured in money? If either answer is no, do not record it.', fig: figVoucher(),
          ex: ['Order for goods of ₹40,000 received: not yet a transaction', 'Goods of ₹40,000 supplied on credit: a credit sale', 'Manager is honest: matters, but not in money'] },
        { icon: 'scale', col: 'ok', title: 'Capital in one line', how: 'Capital = Assets − Liabilities. Turn it round to find whichever one is missing.', fig: figCapital(),
          ex: ['Assets ₹5,00,000, liabilities ₹1,50,000', 'Capital = 5,00,000 − 1,50,000 = ₹3,50,000'] },
        { icon: 'clock', col: 'teal', title: 'The twelve-month test', how: 'Will it turn into cash, be used up or be paid within 12 months (or the operating cycle)? Then it is current. Otherwise it is non-current.', fig: figTree(),
          ex: ['Stock, debtors, prepaid rent: current assets', 'Bank overdraft, creditors: current liabilities', 'Loan repayable in 2031: non-current liability'] },
        { icon: 'loop', col: 'vio', title: 'How long is the benefit?', how: 'Spending that buys, extends or improves an asset for more than a year is capital expenditure. Day-to-day running and upkeep is revenue expenditure.', fig: figCapRev(),
          ex: ['Wages to install a new machine ₹8,000: capital (added to the machine)', 'Repairs to the old machine ₹3,000: revenue'] },
        { icon: 'plus', col: 'amber', title: 'Gain is not revenue', how: 'Revenue comes from the normal business (sales, fees). Selling an old asset gives a gain or a loss: sale price minus book value.', fig: figGain(),
          ex: ['Old furniture, book value ₹12,000, sold for ₹15,000', 'Gain = 15,000 − 12,000 = ₹3,000; the ₹15,000 is not sales'] },
        { icon: 'coin', col: 'navy', title: 'Discount ladder', how: 'Trade discount comes off the list price and is never booked. Cash discount comes off the invoice price, only if paid within the period, and is booked.', fig: figDisc(),
          ex: ['List ₹50,000, trade 10%: invoice ₹45,000', 'Cash discount 2% of 45,000 = ₹900; cash paid ₹44,100'] },
        { icon: 'eye', col: 'or', title: 'Match the user to the need', how: 'Marks are for the need, not the name. Lenders ask about repayment over years; suppliers ask about payment in weeks.', fig: figUsers(),
          ex: ['Bank: ability to repay ₹5,00,000 over five years', 'Supplier: will goods sold on 60 days’ credit be paid for?'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find closing capital', note: 'Opening + additional + profit − drawings', fig: figClosing() },
        { name: 'Classify the item', note: 'Current or non-current; capital or revenue', fig: figTree() },
        { name: 'Work the discount', note: 'Trade first, then cash on the invoice', fig: figDisc() }
      ] },
      checklist: ['Can you list the steps of the accounting process in order?', 'Can you tell bookkeeping from accounting in three points?', 'Can you give one need each of owners, lenders, creditors and government?', 'Can you name the four qualitative characteristics with an example of each failing?', 'Can you find closing capital and the missing figure in A = L + C?'],
      motto: 'Money only, business only, users first.'
    },

    map: {
      title: 'Introduction to Accounting',
      theme: 'From transactions to decisions',
      big: 'Accounting is an information system. It picks out transactions measured in money, records and classifies them, and summarises them into profit for a period and position on a date, so that owners, lenders, government and others can decide.',
      hub: { name: 'Accounting as an information system', fig: figLoop(), f: ['Profit = Revenue − Expenses (for a period)', 'Assets = Liabilities + Capital (on a date)'] },
      nodes: [
        { name: 'Accounting process', fig: figProcess(), key: 'Identify, measure, record, classify, summarise, analyse, interpret, communicate', note: 'Bookkeeping is the recording part.' },
        { name: 'Two types of information', fig: figStatements(), key: 'Income statement and balance sheet', note: 'Linked through capital.' },
        { name: 'Users', fig: figUsers(), key: 'Internal and external', note: 'Each user has a different need.' },
        { name: 'Qualitative characteristics', fig: figQual(), key: 'Reliable, relevant, understandable, comparable', note: 'What makes the information useful.' },
        { name: 'Capital and drawings', fig: figCapital(), key: 'Capital = Assets − Liabilities', note: 'Drawings reduce capital; they are not expenses.' },
        { name: 'Assets and liabilities', key: 'Current or non-current: the 12-month test', note: 'Overdraft is current; patents are non-current.' },
        { name: 'Expenditure, gain and loss', fig: figCapRev(), key: 'Capital or revenue: how long the benefit lasts', note: 'Selling an old asset gives a gain, not revenue.' },
        { name: 'Discount', key: 'Trade discount not booked; cash discount booked', note: 'Cash discount is on the invoice price.' }
      ],
      links: [[0, 1, 'summarising gives'], [1, 2, 'is read by'], [2, 3, 'needs information that is'], [4, 5, 'is the gap between'], [6, 1, 'decides where an item goes in'], [7, 1, 'cash discount allowed or received shows in']],
      flow: { title: 'Should this item be recorded?', steps: ['Has something changed hands, or a right or duty arisen?', 'Can it be measured in money?', 'Is it the business’s, not the owner’s private matter?', 'Is there a voucher to prove it?', 'Then record it, at the invoice price'] },
      numbers: [['8', 'steps in the accounting process'], ['4', 'qualitative characteristics'], ['12 months', 'current or non-current'], ['1 April to 31 March', 'the accounting year in India']],
      connect: { before: ['Business Studies: forms of business'], after: ['Chapter 2: theory base (concepts and GAAP)', 'Chapter 3: accounting equation and journal'] }
    }
  };
})();
