/* Accountancy Studio (Class 11), Chapter 8 Financial Statements I: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   The figures share one small worked set (Meena Traders); its trial balance, profits and balance sheet are computed and checked below. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function sum(a) { return a.reduce(function (p, q) { return p + q; }, 0); }
  function must(ok, what) { if (!ok) throw new Error('figure does not balance: ' + what); }
  // Indian digit grouping: 312470 gives 3,12,470
  function ind(v) { var s = String(Math.round(Math.abs(v))), out = s.slice(-3), r = s.slice(0, -3); while (r.length > 2) { out = r.slice(-2) + ',' + out; r = r.slice(0, -2); } if (r) out = r + ',' + out; return (v < 0 ? '−' : '') + out; }
  // a drawn table: cols [[width, 'l' | 'r' | 'c', heading], ...]; a cell is text, a number (grouped) or { t, c, b, dx };
  // o.tot: the last row is a total, bold with a rule above and a double rule below; o.s font size, o.rh row height
  function tbl(x, y, cols, rows, o) {
    o = o || {}; var rh = o.rh || 12, fs = o.s || 9.5, W = sum(cols.map(function (c) { return c[0]; })), n = rows.length + 1, s = '', r, k;
    s += F.rect(x, y, W, rh, { fill: C.f1, c: 'none' });
    function cell(v, r, k, head) {
      if (v == null || v === '') return '';
      var cw = cols[k][0], a = cols[k][1], cx = x + sum(cols.slice(0, k).map(function (c) { return c[0]; })), yy = y + r * rh + rh / 2 + 0.5;
      var t = typeof v === 'object' ? v.t : v, col = typeof v === 'object' && v.c ? v.c : head ? C.navy : C.ink, b = head || (typeof v === 'object' && v.b) || (o.tot && r === n - 1), dx = typeof v === 'object' && v.dx ? v.dx : 0;
      if (typeof t === 'number') t = ind(t);
      var tx = a === 'l' ? cx + 4 + dx : a === 'r' ? cx + cw - 4 : cx + cw / 2;
      return F.lab(tx, yy, t, { s: fs, b: b ? 1 : 0, c: col, a: a === 'l' ? 'start' : a === 'r' ? 'end' : 'middle' });
    }
    for (k = 0; k < cols.length; k++) s += cell(cols[k][2], 0, k, true);
    for (r = 0; r < rows.length; r++) for (k = 0; k < cols.length; k++) s += cell(rows[r][k], r + 1, k, false);
    for (r = 1; r < n; r++) s += F.line(x, y + r * rh, x + W, y + r * rh, { c: C.f2, w: 0.7 });
    var cx2 = x; for (k = 0; k < cols.length - 1; k++) { cx2 += cols[k][0]; s += F.line(cx2, y, cx2, y + n * rh, { c: C.f3, w: 0.8 }); }
    if (o.tot) { s += F.line(x, y + (n - 1) * rh, x + W, y + (n - 1) * rh, { c: C.navy, w: 1.1 }) + F.line(x, y + n * rh - 2, x + W, y + n * rh - 2, { c: C.navy, w: 0.8 }); }
    return s + F.rect(x, y, W, n * rh, { c: C.navy, w: 1.1 });
  }
  // a trial balance: rows [account, 'dr' | 'cr', amount]; the total row is added and the columns must agree (unless o.open)
  function trial(x, y, ws, rows, o) {
    o = o || {}; var D = sum(rows.filter(function (r) { return r[1] === 'dr'; }).map(function (r) { return r[2]; })), K = sum(rows.filter(function (r) { return r[1] === 'cr'; }).map(function (r) { return r[2]; }));
    if (!o.open) must(D === K, 'trial balance ' + D + ' / ' + K);
    var body = rows.map(function (r) { var c = r[3] || null; return [c ? { t: r[0], c: c, b: 1 } : r[0], r[1] === 'dr' ? (c ? { t: r[2], c: c, b: 1 } : r[2]) : '', r[1] === 'cr' ? (c ? { t: r[2], c: c, b: 1 } : r[2]) : '']; });
    body.push(['Total', D, K]);
    return tbl(x, y, [[ws[0], 'l', 'Name of account'], [ws[1], 'r', 'Dr (₹)'], [ws[2], 'r', 'Cr (₹)']], body, { tot: 1, s: o.s, rh: o.rh });
  }
  // a T-account: title, dr and cr rows [particulars, amount, colour, bold]; o.close draws equal totals (checked), o.s font size, o.ts title size, o.nodc leaves out the Dr and Cr marks
  function tacc(x, y, w, title, dr, cr, o) {
    o = o || {}; var rh = o.rh || 12, fs = o.s || 9, h2 = w / 2, n = Math.max(dr.length, cr.length), top = y + 13, s = '', i;
    s += F.lab(x + w / 2, y + 5, title, { s: o.ts || 10, b: 1, c: C.navy }) + (o.nodc ? '' : F.lab(x + 1, y + 5, 'Dr', { s: 8.5, c: C.mut, a: 'start' }) + F.lab(x + w - 1, y + 5, 'Cr', { s: 8.5, c: C.mut, a: 'end' }));
    s += F.line(x, top, x + w, top, { c: C.navy, w: 1.6 });
    function side(rows, x0) {
      var out = '';
      rows.forEach(function (r, i) { var yy = top + rh * i + rh / 2 + 1, c = r[2] || C.ink;
        out += F.lab(x0 + 3, yy, r[0], { s: fs, a: 'start', c: c, b: r[3] ? 1 : 0 }) + (r[1] !== '' && r[1] != null ? F.lab(x0 + h2 - 4, yy, typeof r[1] === 'number' ? ind(r[1]) : r[1], { s: fs, a: 'end', c: c, b: r[3] ? 1 : 0 }) : ''); });
      return out;
    }
    s += side(dr, x) + side(cr, x + h2);
    var bot = top + rh * n + 3;
    if (o.close) {
      var a = sum(dr.map(function (r) { return +r[1] || 0; })), b = sum(cr.map(function (r) { return +r[1] || 0; }));
      must(a === b, title + ' ' + a + ' / ' + b);
      [x, x + h2].forEach(function (x0) { s += F.line(x0 + h2 - 40, bot, x0 + h2 - 3, bot, { c: C.navy, w: 0.9 }) + F.line(x0 + h2 - 40, bot + rh + 1, x0 + h2 - 3, bot + rh + 1, { c: C.navy, w: 0.9 }) + F.line(x0 + h2 - 40, bot + rh + 3, x0 + h2 - 3, bot + rh + 3, { c: C.navy, w: 0.9 }); });
      s += F.lab(x + h2 - 4, bot + rh / 2 + 1, ind(a), { s: fs, a: 'end', b: 1 }) + F.lab(x + w - 4, bot + rh / 2 + 1, ind(b), { s: fs, a: 'end', b: 1 });
      bot += rh + 3;
    }
    return s + F.line(x + h2, top, x + h2, bot, { c: C.navy, w: 1.6 });
  }
  // a journal entry: lines [particulars, dr, cr]; a line starting 'To ' is indented; debits must equal credits
  function jrnl(x, y, ws, lines, o) {
    o = o || {};
    must(sum(lines.map(function (l) { return l[1] || 0; })) === sum(lines.map(function (l) { return l[2] || 0; })), 'journal entry');
    return tbl(x, y, [[ws[0], 'l', 'Particulars'], [ws[1], 'r', 'Dr (₹)'], [ws[2], 'r', 'Cr (₹)']], lines.map(function (l) {
      return [/^To /.test(l[0]) ? { t: l[0], dx: 12 } : l[0] + ' …Dr', l[1] || '', l[2] || ''];
    }), { s: o.s || 9, rh: o.rh });
  }
  // a rounded box with centred lines of text (o.tc first-line colour, o.tc2 colour of the other lines)
  function bx(x, y, w, h, lines, o) {
    o = o || {}; var s = F.rect(x, y, w, h, { r: 7, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }), lh = o.lh || 12, y0 = y + h / 2 - (lines.length - 1) * lh / 2;
    lines.forEach(function (t, i) { s += F.lab(x + w / 2, y0 + i * lh + 0.5, t, { s: i === 0 ? (o.s || 10) : (o.s2 || 9), b: i === 0 ? 1 : 0, c: i === 0 ? (o.tc || C.navy) : (o.tc2 || C.ink) }); });
    return s;
  }

  // ---- Meena Traders, year ended 31 March 2026: one small worked set behind every figure, checked here
  var TB = { os: 8000, pu: 60000, sr: 2000, wg: 6000, ci: 1000, sa: 8000, re: 4000, ad: 2000, co: 1000, de: 1000, il: 1500, lf: 500, dr: 4500,
    ma: 30000, fu: 10000, iv: 15000, db: 18000, bk: 9000, ca: 3000, sl: 90000, pr: 2000, dc: 1000, ir: 1500, lo: 15000, cr: 12000, bp: 3000, cp: 60000 }, CS = 10000;
  var DRK = ['os', 'pu', 'sr', 'wg', 'ci', 'sa', 're', 'ad', 'co', 'de', 'il', 'lf', 'dr', 'ma', 'fu', 'iv', 'db', 'bk', 'ca'], CRK = ['sl', 'pr', 'dc', 'ir', 'lo', 'cr', 'bp', 'cp'];
  var V = (function () {
    var t = TB, np_ = t.pu - t.pr, ns = t.sl - t.sr, trD = t.os + np_ + t.wg + t.ci, trC = ns + CS, gp = trC - trD;
    var opx = t.sa + t.re + t.ad + t.co + t.de, nox = t.il + t.lf, plC = gp + t.dc + t.ir, np = plC - opx - nox, op = gp + t.dc - opx, cap = t.cp + np - t.dr;
    var L = t.bp + t.cr + t.lo + cap, A = t.ca + t.bk + t.db + CS + t.iv + t.fu + t.ma, cogs = t.os + np_ + t.wg + t.ci - CS;
    must(sum(DRK.map(function (k) { return t[k]; })) === sum(CRK.map(function (k) { return t[k]; })), 'trial balance of Meena Traders');
    must(L === A, 'balance sheet ' + L + ' / ' + A); must(ns - cogs === gp, 'gross profit by formula'); must(op - nox + t.ir === np, 'operating profit to net profit');
    return { netp: np_, ns: ns, trT: trC, gp: gp, opx: opx, nox: nox, plT: plC, np: np, op: op, cap: cap, bsT: A, cogs: cogs };
  })();

  // ---- figures (each a function, so every place gets its own copy)
  function figFlow(o) {
    o = o || {}; var w = o.w || 206, s = '';
    s += bx(4, 40, 46, 36, ['Trial', 'balance'], { lh: 12, s: 9.5, s2: 9.5, fill: C.navy, tc: '#ffffff', tc2: '#ffffff' });
    s += bx(64, 6, 66, 34, ['Trading A/c', 'gross profit'], { lh: 13, s: 9.5, s2: 8.5 }) + bx(64, 76, 66, 34, ['P&L A/c', 'net profit'], { lh: 13, s: 9.5, s2: 8.5, fill: C.or2, c: C.or, tc: C.or });
    s += bx(w - 62, 40, 58, 36, ['Balance', 'sheet'], { lh: 12, s: 9.5, s2: 9.5, fill: C.ok2, c: C.ok, tc: C.ok });
    s += F.arrow(50, 52, 63, 28, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(50, 64, 63, 88, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(97, 40, 97, 75, { c: C.or, w: 1.6, h: 5 }) + F.lab(101, 49, 'GP', { s: 9, b: 1, c: C.or, a: 'start' });
    s += F.arrow(130, 93, w - 63, 66, { c: C.ok, w: 1.6, h: 5 }) + F.lab(w - 36, 104, 'NP to capital', { s: 8.5, b: 1, c: C.ok }) + F.arrow(50, 58, w - 63, 58, { c: C.mut, w: 1, h: 4, dash: 1 });
    return F.svg(w, 116, s, 'from the trial balance: trading account finds gross profit, carried to the profit and loss account, whose net profit goes to capital in the balance sheet; assets and liabilities go straight to the balance sheet');
  }
  function figCapRev() {
    var s = bx(4, 6, 96, 90, ['Capital', 'benefit over years', 'non-recurring', 'buys or improves', 'a fixed asset', 'BALANCE SHEET'], { lh: 13, s2: 8.5 }) +
      bx(104, 6, 96, 90, ['Revenue', 'used up in the year', 'recurring', 'keeps the business', 'running', 'TRADING / P&L'], { lh: 13, s2: 8.5, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(204, 102, s, 'capital expenditure gives benefit over several years, is non-recurring and goes to the balance sheet; revenue expenditure is used up within the year, recurs and goes to the trading or profit and loss account');
  }
  function figReceipts() {
    var s = bx(4, 6, 96, 78, ['Capital receipts', 'capital, loans', 'sale of fixed assets', 'BALANCE SHEET'], { lh: 15, s: 9.5, s2: 8.5 }) +
      bx(104, 6, 96, 78, ['Revenue receipts', 'sale of goods', 'commission, interest', 'P&L CREDIT SIDE'], { lh: 15, s: 9.5, s2: 8.5, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(204, 90, s, 'capital receipts such as capital, loans and sale of fixed assets affect the balance sheet; revenue receipts such as sales, commission and interest are credited to the profit and loss side');
  }
  function figDeferred() {
    var s = '', x0 = 14, W = 176, i; must(30000 / 3 === 10000, 'deferred');
    for (i = 0; i < 3; i++) s += F.rect(x0 + i * W / 3, 26, W / 3, 24, { fill: i === 0 ? C.or2 : C.f1, c: i === 0 ? C.or : C.navy, w: 1.2 }) + F.lab(x0 + (i + 0.5) * W / 3, 38, '₹10,000', { s: 9.5, b: 1, c: i === 0 ? C.or : C.navy }) + F.lab(x0 + (i + 0.5) * W / 3, 58, 'Year ' + (i + 1), { s: 9, c: C.mut });
    s += T(102, 10, 'Advertising campaign ₹30,000', { s: 9.5 }) + F.lab(102, 74, 'year 1: ₹10,000 to P&L; ₹20,000 an asset', { s: 9, c: C.ink }) + F.lab(102, 88, 'AS 26: now written off in the year spent', { s: 8.5, b: 1, c: C.bad });
    return F.svg(204, 96, s, 'deferred revenue expenditure in the textbook: an advertising campaign of 30,000 rupees written off at 10,000 a year over three years, with 20,000 shown as an asset after year one; current standards write it off at once');
  }
  function figOpening() {
    return F.svg(206, 84, jrnl(4, 4, [116, 41, 41], [['Cash A/c', 5000, 0], ['Stock A/c', 20000, 0], ['Furniture A/c', 15000, 0], ['To Creditors A/c', 0, 10000], ['To Capital A/c', 0, 30000]]) +
      F.lab(103, 78, 'capital = 40,000 − 10,000 = 30,000', { s: 8.5, c: C.mut }),
      'opening entry on 1 April: cash, stock and furniture debited, creditors 10,000 and capital 30,000 credited; capital is the balancing figure');
  }
  function figTrading() {
    var t = TB;
    return F.svg(214, 106, tacc(2, 4, 210, 'Trading Account', [['To Opening stock', t.os], ['To Purchases', V.netp], ['To Wages', t.wg], ['To Carriage in.', t.ci], ['To Gross profit', V.gp, C.or]], [['By Sales', V.ns], ['By Closing stock', CS]], { close: 1, s: 8 }) +
      F.lab(107, 101, 'purchases and sales net of returns', { s: 8, c: C.mut }),
      'trading account of Meena Traders: opening stock, net purchases, wages and carriage inwards on the debit side with gross profit of 25,000 rupees; net sales and closing stock on the credit side, both totalling 98,000');
  }
  function figCOGS() {
    var t = TB;
    return F.svg(206, 100, tbl(4, 4, [[142, 'l', 'Gross profit by formula'], [56, 'r', '₹']], [['Opening stock', t.os], ['+ Net purchases', V.netp], ['+ Direct expenses', t.wg + t.ci], ['− Closing stock', CS], [{ t: '= Cost of goods sold', b: 1 }, { t: V.cogs, b: 1 }], ['Net sales', V.ns], [{ t: '= Gross profit', b: 1, c: C.or }, { t: V.gp, b: 1, c: C.or }]], { s: 9 }),
      'gross profit by formula: opening stock 8,000 plus net purchases 58,000 plus direct expenses 7,000 less closing stock 10,000 gives cost of goods sold 63,000; net sales 88,000 less 63,000 gives gross profit 25,000');
  }
  function figPL() {
    var t = TB;
    return F.svg(214, 128, tacc(2, 4, 210, 'Profit and Loss Account', [['To Salaries', t.sa], ['To Rent', t.re], ['To Advertisement', t.ad], ['To Carriage out.', t.co], ['To Depreciation', t.de], ['To Int. on loan', t.il], ['To Loss by fire', t.lf], ['To Net profit', V.np, C.ok, 1]], [['By Gross profit', V.gp], ['By Discount rec.', t.dc], ['By Interest rec.', t.ir]], { close: 1, s: 8.5, rh: 11 }),
      'profit and loss account: gross profit 25,000, discount received 1,000 and interest received 1,500 on the credit side; indirect expenses and losses of 18,000 on the debit side leave net profit of 9,500');
  }
  function figOP() {
    var s = '', d = [['Gross profit', V.gp, C.navy], ['− net operating expenses', V.opx - TB.dc, C.mut], ['Operating profit', V.op, C.or], ['− net non-operating items', V.nox - TB.ir, C.mut], ['Net profit', V.np, C.ok]];
    d.forEach(function (r, i) { var y = 8 + i * 20, big = i % 2 === 0; s += big ? F.rect(6, y - 8, 196, 16, { r: 5, fill: i === 2 ? C.or2 : i === 4 ? C.ok2 : C.f1, c: r[2], w: 1.1 }) + F.lab(12, y, r[0], { s: 9.5, b: 1, c: r[2], a: 'start' }) + F.lab(196, y, '₹' + ind(r[1]), { s: 9.5, b: 1, c: r[2], a: 'end' }) : F.lab(104, y, r[0] + ' ₹' + ind(r[1]), { s: 9, c: C.ink }); });
    return F.svg(208, 100, s, 'gross profit 25,000 less net operating expenses 15,000 gives operating profit 10,000; less net non-operating items 500 gives net profit 9,500');
  }
  function figBS() {
    var t = TB;
    return F.svg(214, 128, tacc(2, 4, 210, 'Balance Sheet as at 31 March 2026', [['Liabilities', '', C.navy, 1], ['Bills payable', t.bp], ['Creditors', t.cr], ['Loan (5 years)', t.lo], ['Capital', V.cap, C.or]], [['Assets', '', C.navy, 1], ['Cash', t.ca], ['Bank', t.bk], ['Debtors', t.db], ['Closing stock', CS], ['Investments', t.iv], ['Furniture', t.fu], ['Machinery', t.ma]], { close: 1, s: 8.5, rh: 11, nodc: 1, ts: 9.5 }),
      'balance sheet in the order of liquidity: bills payable, creditors, loan and capital of 65,000 on the liabilities side; cash, bank, debtors, closing stock, investments, furniture and machinery on the assets side, both totalling 95,000');
  }
  function figMarshal() {
    var items = ['Cash', 'Bank', 'Debtors', 'Stock', 'Investments', 'Furniture', 'Machinery', 'Land'], s = '', i;
    for (i = 0; i < items.length; i++) s += F.rect(56, 6 + i * 12, 92, 11, { fill: i < 4 ? C.f1 : C.or2, c: 'none' }) + F.lab(102, 12 + i * 12, items[i], { s: 9, c: C.ink });
    s += F.rect(56, 6, 92, 96, { c: C.navy, w: 1.1 }) + F.arrow(30, 8, 30, 100, { c: C.navy, w: 1.6, h: 6 }) + F.arrow(174, 100, 174, 8, { c: C.or, w: 1.6, h: 6 });
    s += F.lab(30, 112, 'liquidity', { s: 9, b: 1, c: C.navy }) + F.lab(174, 112, 'permanence', { s: 9, b: 1, c: C.or }) + F.lab(102, 112, 'read down or up', { s: 8.5, c: C.mut });
    return F.svg(204, 118, s, 'marshalling of assets: in the order of liquidity read from cash down to land; in the order of permanence read from land up to cash');
  }
  function figCapital() {
    var t = TB;
    return F.svg(206, 64, tbl(4, 4, [[140, 'l', 'Capital (liabilities side)'], [58, 'r', '₹']], [['Opening capital', t.cp], ['+ Net profit', V.np], ['− Drawings', t.dr], ['Closing capital', V.cap]], { tot: 1, s: 9 }),
      'capital in the balance sheet: opening capital 60,000 plus net profit 9,500 less drawings 4,500 gives closing capital 65,000');
  }
  function figSort() {
    var s = bx(2, 6, 70, 98, ['Trading', 'stocks', 'purchases', 'sales', 'returns', 'direct expenses'], { lh: 15, s: 9.5, s2: 8 }) +
      bx(73, 6, 68, 98, ['P&L', 'salaries, rent', 'carriage out', 'depreciation', 'losses', 'incomes'], { lh: 15, s: 9.5, s2: 8, fill: C.or2, c: C.or, tc: C.or }) +
      bx(142, 6, 70, 98, ['Balance sheet', 'assets', 'liabilities', 'capital', 'drawings', 'closing stock'], { lh: 15, s: 9, s2: 8, fill: C.ok2, c: C.ok, tc: C.ok });
    return F.svg(214, 110, s, 'where each trial balance item goes: stocks, purchases, sales, returns and direct expenses to trading; indirect expenses, losses and incomes to profit and loss; assets, liabilities, capital, drawings and closing stock to the balance sheet');
  }
  function figTwice() {
    var s = bx(64, 4, 78, 26, ['Closing stock ₹10,000'], { s: 9, fill: C.or2, c: C.or, tc: C.or }) + F.arrow(80, 30, 46, 54, { c: C.or, w: 1.4, h: 5 }) + F.arrow(126, 30, 160, 54, { c: C.or, w: 1.4, h: 5 }) +
      bx(4, 56, 92, 34, ['Trading A/c', 'credit side'], { lh: 12, s: 9.5, s2: 8.5 }) + bx(110, 56, 92, 34, ['Balance sheet', 'current asset'], { lh: 12, s: 9.5, s2: 8.5, fill: C.ok2, c: C.ok, tc: C.ok });
    return F.svg(206, 96, s, 'closing stock given outside the trial balance is shown twice: on the credit side of the trading account and as a current asset in the balance sheet');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch8',

    sheet: {
      title: 'Financial Statements I',
      sub: 'Capital and revenue items, the trading and profit and loss account, and the balance sheet, with closing stock as the only adjustment.',
      parts: [
        { name: 'The statements and the capital and revenue line', panels: [
          { name: 'Meaning and objectives', fig: figFlow(), f: ['Trading and Profit and Loss Account: profit for the year', 'Balance Sheet: position on the last day'],
            pts: ['Objectives: find the profit or loss, show the financial position, inform owners, lenders, creditors, government and employees', 'Prepared from the trial balance at the end of the accounting period'] },
          { name: 'Capital or revenue expenditure', fig: figCapRev(), f: ['Capital: benefit beyond the year', 'Revenue: benefit within the year'],
            pts: ['Machinery bought, its freight and installation: capital', 'Wages, salaries, rent, routine repairs: revenue', 'An overhaul that raises output is capital; repairs that only keep it working are revenue'] },
          { name: 'Capital or revenue receipts', fig: figReceipts(), f: ['Capital receipt: not from normal operations', 'Revenue receipt: from normal operations'],
            pts: ['Sale proceeds of a fixed asset are a capital receipt; the profit or loss on the sale goes to the Profit and Loss Account', 'Revenue receipts are recurring and credited to Trading or Profit and Loss'] },
          { name: 'Deferred revenue expenditure', fig: figDeferred(), f: ['Large revenue spending with benefit over a few years'],
            pts: ['Textbook treatment: write off a part each year; show the balance as an asset', 'Note: Accounting Standards now require such costs, like advertising, to be written off when spent'] },
          { name: 'Opening entry', fig: figOpening(), f: ['Assets A/c Dr | To Liabilities A/c | To Capital A/c'],
            pts: ['Passed on the first day of the new year from the last balance sheet', 'Capital $=$ Assets $-$ Liabilities is the balancing figure'] }
        ] },
        { name: 'Trading, profit and loss, and the balance sheet', panels: [
          { name: 'Trading account', fig: figTrading(), f: ['Gross profit $=$ Net sales $-$ Cost of goods sold'],
            pts: ['Debit: opening stock, net purchases, direct expenses (wages, carriage inwards, freight, fuel and power, import duty)', 'Credit: net sales and closing stock', 'Balance: gross profit (or gross loss) carried down'] },
          { name: 'Cost of goods sold', fig: figCOGS(), f: ['COGS $=$ Opening stock $+$ Net purchases $+$ Direct expenses $-$ Closing stock'],
            pts: ['Net purchases $=$ Purchases $-$ Purchases returns', 'Net sales $=$ Sales $-$ Sales returns'] },
          { name: 'Profit and loss account', fig: figPL(), f: ['Net profit $=$ Gross profit $+$ Other incomes $-$ Indirect expenses and losses'],
            pts: ['Indirect expenses: office and administration, selling and distribution, financial, depreciation', 'Net profit is transferred to the capital account'] },
          { name: 'Operating profit', fig: figOP(), f: ['Operating profit $=$ Net profit $+$ Non-operating expenses $-$ Non-operating incomes'],
            pts: ['Non-operating expenses: interest on loan, loss by fire, loss on sale of assets', 'Non-operating incomes: interest on investments, dividend, profit on sale of assets'] },
          { name: 'Balance sheet', fig: figBS(), f: ['Assets $=$ Liabilities $+$ Capital'],
            pts: ['A statement of position on a date: “as at 31 March 2026”, not “for the year”', 'Both sides total ₹95,000'] },
          { name: 'Grouping and marshalling', fig: figMarshal(), f: ['Liquidity: cash first; liabilities due soonest first', 'Permanence: fixed assets first; capital first'],
            pts: ['Grouping: current assets, investments, fixed assets; current liabilities, long-term liabilities, capital', 'Use the same order on both sides'] },
          { name: 'Closing capital', fig: figCapital(), f: ['Closing capital $=$ Opening capital $+$ Net profit $-$ Drawings'],
            pts: ['Drawings are deducted from capital, never shown as an asset', 'A net loss is deducted instead of added'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Each trial balance item is used once; closing stock given outside is used twice', 'Direct expenses (bringing goods in, making them ready) go to Trading; everything indirect to Profit and Loss', 'Carriage inwards: Trading. Carriage outwards: Profit and Loss'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Showing closing stock that is inside the trial balance in the Trading Account as well', 'Treating the whole sale price of a fixed asset as revenue income', 'Heading the balance sheet “for the year ended”', 'Showing drawings on the assets side'] },
        { kind: 'key', title: 'Meena Traders at a glance', items: ['Gross profit ₹25,000 on net sales ₹88,000', 'Operating profit ₹10,000; net profit ₹9,500', 'Closing capital ₹65,000; balance sheet total ₹95,000'] }
      ]
    },

    tips: {
      title: 'Financial Statements I',
      tagline: 'Every balance has one home, and closing stock has two.',
      about: { text: 'At the year end the trial balance is sorted into the <b>Trading Account</b> (gross profit), the <b>Profit and Loss Account</b> (net profit) and the <b>Balance Sheet</b> (assets, liabilities and capital). The first step is to tell capital items from revenue items. In this chapter the only extra fact is closing stock.', fig: figFlow() },
      example: { text: 'Meena Traders: net sales ₹88,000 and cost of goods sold ₹63,000 give a gross profit of ₹25,000. Adding incomes of ₹2,500 and taking off indirect expenses and losses of ₹18,000 leaves a net profit of ₹9,500, which raises capital to ₹65,000.', fig: figCOGS() },
      remember: ['Trading finds gross profit; Profit and Loss finds net profit', 'The balance sheet is on a date: “as at”, the accounts are “for the year ended”', 'Assets $=$ Liabilities $+$ Capital, so the two sides must agree'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'One item, one home', how: 'Take each balance of the trial balance once: stock, purchases, sales and direct expenses to Trading; indirect expenses, losses and incomes to Profit and Loss; the rest to the Balance Sheet.', fig: figSort(),
          ex: ['Carriage inwards ₹1,000: Trading. Carriage outwards ₹1,000: Profit and Loss', 'Drawings ₹4,500: deducted from capital'] },
        { icon: 'swap', col: 'or', title: 'Closing stock outside: use it twice', how: 'Closing stock given below the trial balance goes to the credit side of Trading and to current assets. If it is inside the trial balance, purchases are already adjusted: use it once, in the balance sheet.', fig: figTwice(),
          ex: ['Closing stock ₹10,000: Trading credit side and balance sheet', 'Inside the trial balance with adjusted purchases: balance sheet only'] },
        { icon: 'sigma', col: 'ok', title: 'Check gross profit by formula', how: 'Find cost of goods sold, then take it from net sales. It must match the balancing figure of the Trading Account.', fig: figCOGS(),
          ex: ['COGS $= 8{,}000 + 58{,}000 + 7{,}000 - 10{,}000 = 63{,}000$', 'Gross profit $= 88{,}000 - 63{,}000 = 25{,}000$'] },
        { icon: 'target', col: 'teal', title: 'Operating profit: strip the extras', how: 'Start from net profit. Add back non-operating expenses and take off non-operating incomes. What is left came from normal operations.', fig: figOP(),
          ex: ['Net profit $9{,}500 + 1{,}500 + 500 - 1{,}500 = 10{,}000$', 'Interest on loan and loss by fire are added back; interest received is taken off'] },
        { icon: 'clock', col: 'vio', title: 'Capital or revenue? Ask how long', how: 'If the benefit lasts beyond the year, or the asset is bought or improved, it is capital. If it is used up in the year to keep the business going, it is revenue.', fig: figCapRev(),
          ex: ['Freight and installation of a new machine: capital', 'Repainting the shop every year: revenue'] },
        { icon: 'coin', col: 'amber', title: 'Sale of an asset: two parts', how: 'The money received is a capital receipt. Only the profit or loss on the sale goes to the Profit and Loss Account.', fig: figReceipts(),
          ex: ['Machine with book value ₹40,000 sold for ₹45,000', '₹45,000 is a capital receipt; ₹5,000 profit is credited to Profit and Loss'] },
        { icon: 'plus', col: 'navy', title: 'Build the capital line', how: 'On the liabilities side, start with opening capital, add net profit (or take off net loss) and any fresh capital, then take off drawings.', fig: figCapital(),
          ex: ['$60{,}000 + 9{,}500 - 4{,}500 = 65{,}000$', 'Fresh capital brought in during the year is added too'] },
        { icon: 'compass', col: 'or', title: 'Pick one order for both sides', how: 'Order of liquidity: cash first and land last; bills payable first and capital last. Order of permanence reverses both.', fig: figMarshal(),
          ex: ['Liquidity: cash, bank, debtors, stock, investments, furniture, machinery', 'Liabilities: bills payable, creditors, loan, capital'] },
        { icon: 'book', col: 'ok', title: 'Opening entry: capital balances it', how: 'Debit every asset and credit every liability from last year’s balance sheet. The credit to capital is whatever makes the entry balance.', fig: figOpening(),
          ex: ['Assets $5{,}000 + 20{,}000 + 15{,}000 = 40{,}000$', 'Capital $= 40{,}000 - 10{,}000 = 30{,}000$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Final accounts from a trial balance', note: 'Closing stock only; 6 to 8 marks', fig: figBS() },
        { name: 'Classify capital or revenue', note: 'MCQ and short answer', fig: figCapRev() },
        { name: 'Find operating profit', note: 'From a profit and loss account', fig: figOP() }
      ] },
      checklist: ['Can you tell capital from revenue expenditure and receipts, with reasons?', 'Can you place every trial balance item in Trading, Profit and Loss or the Balance Sheet?', 'Can you show closing stock correctly whether it is outside or inside the trial balance?', 'Can you find gross profit, operating profit and net profit?', 'Can you marshal a balance sheet in the order of liquidity and of permanence?'],
      motto: 'Sort every balance once; let the balance sheet agree.'
    },

    map: {
      title: 'Financial Statements I',
      theme: 'Sort every balance into its statement',
      big: 'The trial balance feeds three statements. The Trading Account finds gross profit, the Profit and Loss Account turns it into net profit, and the Balance Sheet shows what the business owns and owes on the last day, with the profit added to capital.',
      hub: { name: 'Financial statements', fig: figFlow({ w: 220 }), f: ['Gross profit $=$ Net sales $-$ COGS', 'Net profit $=$ GP $+$ incomes $-$ indirect expenses', 'Assets $=$ Liabilities $+$ Capital'] },
      nodes: [
        { name: 'Capital or revenue', fig: figCapRev(), key: 'benefit beyond the year: capital', note: 'Decides balance sheet or profit.' },
        { name: 'Trading account', fig: figTrading(), key: 'gross profit', note: 'Stocks, purchases, sales, direct expenses.' },
        { name: 'Profit and loss account', fig: figPL(), key: 'net profit', note: 'Indirect expenses, losses and incomes.' },
        { name: 'Operating profit', key: 'NP $+$ non-operating expenses $-$ non-operating incomes', note: 'Profit from normal operations.' },
        { name: 'Balance sheet', fig: figBS(), key: 'position on a date', note: 'Capital includes net profit less drawings.' },
        { name: 'Grouping and marshalling', fig: figMarshal(), key: 'liquidity or permanence', note: 'Same order on both sides.' },
        { name: 'Closing stock', key: 'outside the trial balance: shown twice', note: 'Trading credit and current assets.' },
        { name: 'Opening entry', key: 'assets Dr, liabilities and capital Cr', note: 'Starts the next year.' }
      ],
      links: [[0, 1, 'revenue items go to'], [1, 2, 'gross profit is carried to'], [2, 3, 'adjusted gives'], [2, 4, 'net profit goes to capital in'], [4, 5, 'is arranged by'], [6, 1, 'is credited in'], [4, 7, 'becomes next year’s']],
      flow: { title: 'Preparing final accounts', steps: ['Mark each trial balance item T, P or B', 'Trading: find gross profit', 'Profit and Loss: find net profit', 'Balance sheet: capital $+$ net profit $-$ drawings', 'Check that both sides agree'] },
      numbers: [['₹25,000', 'gross profit of Meena Traders'], ['₹10,000', 'operating profit'], ['₹9,500', 'net profit'], ['₹95,000', 'balance sheet total']],
      connect: { before: ['Chapter 6: trial balance', 'Chapter 7: depreciation'], after: ['Chapter 9: adjustments in financial statements', 'Chapter 10: incomplete records'] }
    }
  };
})();
