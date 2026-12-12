/* Accountancy Studio (Class 11) · Chapter 4 · Recording of Transactions II (members).
   Topics, formats and rules, six practice labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 2 Accounting Process, 44 of 80 marks): special purpose books: cash book (simple,
   with bank column, petty cash book), purchases book, sales book, purchases return book, sales return book, journal proper; including trade
   discount, freight and cartage expenses for simple GST calculation; ledger posting from subsidiary books and balancing.
   GST rates are examples only (5%, 12%, 18%): intra-state CGST + SGST, inter-state IGST. Names, firms and figures are made up. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = esc;

  /* ------------------------------------------------------------------ money and table helpers */
  function r2(x) { return Math.round(x * 100) / 100; }
  function grp(n) { /* Indian digit grouping: 1,25,000; keeps paise only when present */
    var neg = n < 0, r = Math.round(Math.abs(n) * 100) / 100, ip = Math.floor(r), fp = Math.round((r - ip) * 100);
    var s = String(ip), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = ',' + last;
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return (neg ? '−' : '') + rest + last + (fp ? '.' + (fp < 10 ? '0' : '') + fp : '');
  }
  function inr(n) { return (n < 0 ? '−' : '') + '₹' + grp(Math.abs(n)); }
  var R = 'style="text-align:right;white-space:nowrap"';
  function ac(a) { return /A\/c$/.test(a) ? a : a + ' A/c'; }
  function gtab(head, rows, minw) { return '<table class="oc-tbl"' + (minw ? ' style="min-width:' + minw + 'px"' : '') + '><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function jtab(E, total) {
    var sd = 0, sc = 0, h = '<table class="oc-tbl" style="min-width:560px"><tr><th>Date</th><th>Particulars</th><th>L.F.</th><th ' + R + '>Debit (₹)</th><th ' + R + '>Credit (₹)</th></tr>', nb = R.replace('style="', 'style="border-top:0;');
    E.forEach(function (e) {
      e.dr.forEach(function (d, i) { sd += d[1]; h += '<tr><td style="white-space:nowrap">' + (i ? '' : esc(e.dt)) + '</td><td>' + esc(ac(d[0])) + ' <span style="float:right">Dr.</span></td><td></td><td ' + R + '>' + grp(d[1]) + '</td><td></td></tr>'; });
      e.cr.forEach(function (c) { sc += c[1]; h += '<tr><td style="border-top:0"></td><td style="border-top:0;padding-left:34px">To ' + esc(ac(c[0])) + '</td><td style="border-top:0"></td><td style="border-top:0"></td><td ' + nb + '>' + grp(c[1]) + '</td></tr>'; });
      if (e.n) h += '<tr><td style="border-top:0"></td><td style="border-top:0;font-style:italic;color:var(--mut)">(' + esc(e.n) + ')</td><td style="border-top:0"></td><td style="border-top:0"></td><td style="border-top:0"></td></tr>';
    });
    if (total !== false) h += '<tr><td></td><td><b>Total</b></td><td></td><td ' + R + '><b>' + grp(r2(sd)) + '</b></td><td ' + R + '><b>' + grp(r2(sc)) + '</b></td></tr>';
    return h + '</table>';
  }
  function tacc(title, dr, cr, o) {
    o = o || {}; dr = dr.slice(); cr = cr.slice();
    var sd = r2(dr.reduce(function (a, r) { return a + r[3]; }, 0)), sc = r2(cr.reduce(function (a, r) { return a + r[3]; }, 0)), diff = r2(sd - sc), bd = null;
    if (o.bal && diff > 0) { cr.push([o.end || '', 'By Balance c/d', '', diff]); bd = ['dr', [o.next || '', 'To Balance b/d', '', diff]]; }
    if (o.bal && diff < 0) { dr.push([o.end || '', 'To Balance c/d', '', -diff]); bd = ['cr', [o.next || '', 'By Balance b/d', '', -diff]]; }
    var n = Math.max(dr.length, cr.length), tot = Math.max(sd, sc), i, L = 'border-left:2px solid var(--line)', h = '<p style="margin:10px 0 4px;text-align:center;font-weight:700;color:var(--navy)">' + esc(title) + '</p><table class="oc-tbl" style="min-width:620px"><tr><th>Dr.<br>Date</th><th>Particulars</th><th>J.F.</th><th ' + R + '>₹</th><th style="' + L + '">Date</th><th>Particulars</th><th>J.F.</th><th ' + R + '>Cr.<br>₹</th></tr>';
    var cell = function (r, left) { return r ? '<td' + (left ? ' style="' + L + '"' : '') + (left ? '' : ' style="white-space:nowrap"') + '>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td ' + R + '>' + grp(r[3]) + '</td>' : '<td' + (left ? ' style="' + L + '"' : '') + '></td><td></td><td></td><td></td>'; };
    for (i = 0; i < n; i++) h += '<tr>' + cell(dr[i], 0) + cell(cr[i], 1) + '</tr>';
    if (o.bal && n) h += '<tr><td></td><td></td><td></td><td ' + R + '><b style="border-bottom:3px double #14213d">' + grp(tot) + '</b></td><td style="' + L + '"></td><td></td><td></td><td ' + R + '><b style="border-bottom:3px double #14213d">' + grp(tot) + '</b></td></tr>';
    if (bd) h += '<tr>' + (bd[0] === 'dr' ? cell(bd[1], 0) + cell(null, 1) : cell(null, 0) + cell(bd[1], 1)) + '</tr>';
    return h + '</table>';
  }
  /* cash book: cols ['Cash'] or ['Cash','Bank']; rows {dt, side:'dr'|'cr', p, lf, a:[...]} in date order; o.bal balances each column */
  function cbook(cols, rows, o) {
    o = o || {}; var k = cols.length, dr = rows.filter(function (r) { return r.side === 'dr'; }), cr = rows.filter(function (r) { return r.side === 'cr'; });
    var tD = cols.map(function (c, j) { return r2(dr.reduce(function (s, r) { return s + (r.a[j] || 0); }, 0)); }), tC = cols.map(function (c, j) { return r2(cr.reduce(function (s, r) { return s + (r.a[j] || 0); }, 0)); });
    var diff = cols.map(function (c, j) { return r2(tD[j] - tC[j]); }), bdD = null, bdC = null;
    if (o.bal) {
      if (diff.some(function (d) { return d > 0; })) { cr = cr.concat([{ dt: o.end, p: 'Balance c/d', lf: '', a: diff.map(function (d) { return d > 0 ? d : ''; }) }]); bdD = { dt: o.next, p: 'Balance b/d', lf: '', a: diff.map(function (d) { return d > 0 ? d : ''; }) }; }
      if (diff.some(function (d) { return d < 0; })) { dr = dr.concat([{ dt: o.end, p: 'Balance c/d (overdraft)', lf: '', a: diff.map(function (d) { return d < 0 ? -d : ''; }) }]); bdC = { dt: o.next, p: 'Balance b/d (overdraft)', lf: '', a: diff.map(function (d) { return d < 0 ? -d : ''; }) }; }
    }
    var L = 'border-left:2px solid var(--line)', n = Math.max(dr.length, cr.length), i;
    var cell = function (r, side, left) { var pre = side === 'dr' ? 'To ' : 'By '; return r ? '<td' + (left ? ' style="' + L + '"' : '') + (left ? '' : ' style="white-space:nowrap"') + '>' + esc(r.dt || '') + '</td><td>' + pre + esc(r.p) + '</td><td>' + esc(r.lf || '') + '</td>' + r.a.map(function (v) { return '<td ' + R + '>' + (typeof v === 'number' ? grp(v) : esc(v == null ? '' : v)) + '</td>'; }).join('') : '<td' + (left ? ' style="' + L + '"' : '') + '></td><td></td><td></td>' + cols.map(function () { return '<td></td>'; }).join(''); };
    var h = '<table class="oc-tbl" style="min-width:' + (k > 1 ? 860 : 640) + 'px"><tr><th>Dr.<br>Date</th><th>Particulars</th><th>L.F.</th>' + cols.map(function (c) { return '<th ' + R + '>' + c + '<br>₹</th>'; }).join('') + '<th style="' + L + '">Date</th><th>Particulars</th><th>L.F.</th>' + cols.map(function (c, j) { return '<th ' + R + '>' + (j === k - 1 ? 'Cr.<br>' : '') + c + (j === k - 1 ? '' : '<br>') + ' ₹</th>'; }).join('') + '</tr>';
    for (i = 0; i < n; i++) h += '<tr>' + cell(dr[i], 'dr', 0) + cell(cr[i], 'cr', 1) + '</tr>';
    if (o.bal) { var tot = cols.map(function (c, j) { return Math.max(tD[j], tC[j]); }), tl = function (left) { return '<td' + (left ? ' style="' + L + '"' : '') + '></td><td></td><td></td>' + tot.map(function (v) { return '<td ' + R + '><b style="border-bottom:3px double #14213d">' + grp(v) + '</b></td>'; }).join(''); }; h += '<tr>' + tl(0) + tl(1) + '</tr>'; }
    if (bdD || bdC) h += '<tr>' + cell(bdD, 'dr', 0) + cell(bdC, 'cr', 1) + '</tr>';
    return h + '</table>';
  }

  /* ------------------------------------------------------------------ practice data: Arjun Stores, Chennai (Tamil Nadu) */
  function gstOf(b) { var c = b.type === 'intra' ? r2(b.net * b.rate / 200) : 0, i = b.type === 'inter' ? r2(b.net * b.rate / 100) : 0; return { c: c, s: c, i: i, tot: r2(b.net + 2 * c + i) }; }
  var PB = [
    { dt: 'Jun 3', name: 'Meena Traders, Chennai (same state)', inv: 'MT/221', det: ['50 shirts @ ₹600 = ₹30,000', 'Less trade discount 10% = ₹3,000'], net: 27000, rate: 12, type: 'intra' },
    { dt: 'Jun 15', name: 'Kapoor Textiles, Delhi (other state)', inv: 'KT/087', det: ['20 jackets @ ₹1,500 = ₹30,000', 'Less trade discount 5% = ₹1,500', 'Add freight and cartage charged in the invoice ₹500'], net: 29000, rate: 12, type: 'inter' },
    { dt: 'Jun 24', name: 'Ravi Bros, Chennai (same state)', inv: 'RB/310', det: ['40 caps @ ₹250 = ₹10,000'], net: 10000, rate: 18, type: 'intra' }];
  var SB = [
    { dt: 'Jun 6', name: 'Kavita Traders, Madurai (same state)', inv: 'AS/101', det: ['30 shirts @ ₹900 = ₹27,000', 'Less trade discount 10% = ₹2,700'], net: 24300, rate: 12, type: 'intra' },
    { dt: 'Jun 18', name: 'Joseph & Sons, Bengaluru (other state)', inv: 'AS/102', det: ['10 jackets @ ₹2,200 = ₹22,000'], net: 22000, rate: 12, type: 'inter' },
    { dt: 'Jun 27', name: 'Nisha Boutique, Coimbatore (same state)', inv: 'AS/103', det: ['25 caps @ ₹400 = ₹10,000', 'Less trade discount 5% = ₹500'], net: 9500, rate: 18, type: 'intra' }];
  var PRB = [{ dt: 'Jun 20', name: 'Meena Traders', inv: 'Debit note DN/07', det: ['5 defective shirts @ ₹600 = ₹3,000', 'Less trade discount 10% = ₹300'], net: 2700, rate: 12, type: 'intra' }];
  var SRB = [
    { dt: 'Jun 29', name: 'Kavita Traders', inv: 'Credit note CN/03', det: ['5 shirts @ ₹900 = ₹4,500', 'Less trade discount 10% = ₹450'], net: 4050, rate: 12, type: 'intra' },
    { dt: 'Jun 30', name: 'Nisha Boutique', inv: 'Credit note CN/04', det: ['5 caps @ ₹400 = ₹2,000', 'Less trade discount 5% = ₹100'], net: 1900, rate: 18, type: 'intra' }];
  function totals(B) { return B.reduce(function (t, b) { var g = gstOf(b); t.net += b.net; t.c += g.c; t.s += g.s; t.i += g.i; t.tot += g.tot; return t; }, { net: 0, c: 0, s: 0, i: 0, tot: 0 }); }
  function bookTable(B, who, ref) {
    var t = totals(B), h = '<table class="oc-tbl" style="min-width:760px"><tr><th>Date</th><th>' + who + '</th><th>' + ref + '</th><th>L.F.</th><th ' + R + '>Net amount ₹</th><th ' + R + '>CGST ₹</th><th ' + R + '>SGST ₹</th><th ' + R + '>IGST ₹</th><th ' + R + '>Total ₹</th></tr>';
    B.forEach(function (b) { var g = gstOf(b); h += '<tr><td style="white-space:nowrap">' + esc(b.dt) + '</td><td style="min-width:200px"><b>' + esc(b.name) + '</b>' + b.det.map(function (d) { return '<br><span class="oc-small">' + esc(d) + '</span>'; }).join('') + '<br><span class="oc-small">' + (b.type === 'intra' ? 'CGST ' + b.rate / 2 + '% + SGST ' + b.rate / 2 + '%' : 'IGST ' + b.rate + '%') + '</span></td><td>' + esc(b.inv) + '</td><td></td><td ' + R + '>' + grp(b.net) + '</td><td ' + R + '>' + (g.c ? grp(g.c) : '') + '</td><td ' + R + '>' + (g.s ? grp(g.s) : '') + '</td><td ' + R + '>' + (g.i ? grp(g.i) : '') + '</td><td ' + R + '>' + grp(g.tot) + '</td></tr>'; });
    return h + '<tr style="background:var(--cream)"><td></td><td><b>Total</b></td><td></td><td></td><td ' + R + '><b>' + grp(t.net) + '</b></td><td ' + R + '><b>' + grp(t.c) + '</b></td><td ' + R + '><b>' + grp(t.s) + '</b></td><td ' + R + '><b>' + grp(t.i) + '</b></td><td ' + R + '><b>' + grp(t.tot) + '</b></td></tr></table>';
  }
  function shortName(n) { return n.split(',')[0]; }

  /* simple cash book, April 2026 */
  function cb1(sales, rent) {
    return [{ dt: 'Apr 1', side: 'dr', p: 'Balance b/d', a: [15000] }, { dt: 'Apr 3', side: 'dr', p: 'Sales A/c', lf: '', a: [sales] }, { dt: 'Apr 5', side: 'cr', p: 'Purchases A/c', a: [12000] },
      { dt: 'Apr 9', side: 'dr', p: 'Kavita Traders', a: [9800] }, { dt: 'Apr 12', side: 'cr', p: 'Wages A/c', a: [3500] }, { dt: 'Apr 18', side: 'cr', p: 'Meena Traders', a: [8000] },
      { dt: 'Apr 22', side: 'cr', p: 'Stationery A/c', a: [1200] }, { dt: 'Apr 26', side: 'dr', p: 'Commission Received A/c', a: [1500] }, { dt: 'Apr 30', side: 'cr', p: 'Rent A/c', a: [rent] }];
  }
  /* cash book with bank column, May 2026 */
  function cb2(bo, bp) {
    return [{ dt: 'May 1', side: 'dr', p: 'Balance b/d', a: [12000, bo || ''], k: 'open' },
      { dt: 'May 3', side: 'dr', p: 'Sales A/c', a: [18000, ''], k: 'cashdr', t: 'Cash sales ₹18,000', w: 'Cash comes in: cash column, receipts (Dr) side.' },
      { dt: 'May 5', side: 'dr', p: 'Cash', lf: 'C', a: ['', 15000], k: 'contra', t: 'Paid cash into the bank ₹15,000', w: 'Contra: bank column on the receipts side (To Cash) and cash column on the payments side (By Bank), both marked C.' },
      { dt: 'May 5', side: 'cr', p: 'Bank', lf: 'C', a: [15000, ''], k: 'skip' },
      { dt: 'May 8', side: 'dr', p: 'Kavita Traders', a: ['', 20000], k: 'bankdr', t: 'Cheque of ₹20,000 received from Kavita Traders and deposited the same day', w: 'Money reaches the bank: bank column, receipts side, To Kavita Traders.' },
      { dt: 'May 12', side: 'cr', p: 'Meena Traders', a: ['', bp], k: 'bankcr', t: 'Paid Meena Traders by cheque', w: 'A cheque issued is paid by the bank: bank column, payments side, By Meena Traders.' },
      { dt: 'May 15', side: 'dr', p: 'Bank', lf: 'C', a: [6000, ''], k: 'contra', t: 'Withdrew ₹6,000 from the bank for office use', w: 'Contra: cash column on the receipts side (To Bank) and bank column on the payments side (By Cash), both marked C.' },
      { dt: 'May 15', side: 'cr', p: 'Cash', lf: 'C', a: ['', 6000], k: 'skip' },
      { dt: 'May 20', side: 'cr', p: 'Salaries A/c', a: [9000, ''], k: 'cashcr', t: 'Paid salaries ₹9,000 in cash', w: 'Cash goes out: cash column, payments side.' },
      { dt: 'May 24', side: 'cr', p: 'Bank Charges A/c', a: ['', 300], k: 'bankcr', t: 'Bank charged ₹300 as service charges', w: 'The bank takes the money from the account: bank column, payments side. No cash moves.' },
      { dt: 'May 28', side: 'cr', p: 'Furniture A/c', a: ['', 12000], k: 'bankcr', t: 'Bought furniture ₹12,000 by cheque', w: 'Paid by cheque: bank column, payments side.' },
      { dt: 'May 31', side: 'cr', p: 'Drawings A/c', a: ['', 4000], k: 'bankcr', t: 'Owner withdrew ₹4,000 from the business bank account for personal use', w: 'Not a contra entry: the money leaves the business. Bank column, payments side, By Drawings.' }];
  }
  /* petty cash example, April 2026 */
  var PHEAD = ['Postage', 'Stationery', 'Conveyance', 'Cartage', 'Refreshments', 'Sundry'];
  var PC = [['Apr 2', 'Postage stamps', 1, 0, 250], ['Apr 4', 'Bus fare for bank visit', 2, 2, 180], ['Apr 7', 'Printer paper and files', 3, 1, 640], ['Apr 10', 'Cartage on goods', 4, 3, 420], ['Apr 14', 'Tea and snacks for staff', 5, 4, 360], ['Apr 18', 'Courier charges', 6, 0, 300], ['Apr 22', 'Taxi fare', 7, 2, 520], ['Apr 26', 'Pens and register', 8, 1, 410], ['Apr 29', 'Repair of a chair', 9, 5, 350]];
  function pettyTable(imp, items, heads, end) {
    var tot = heads.map(function () { return 0; }), spent = 0, L = 'border-left:2px solid var(--line)';
    var h = '<table class="oc-tbl" style="min-width:' + (520 + 90 * heads.length) + 'px"><tr><th ' + R + '>Received ₹</th><th>C.B.F.</th><th>Date</th><th>Particulars</th><th>V. No.</th><th ' + R + '>Total paid ₹</th>' + heads.map(function (x) { return '<th ' + R + '>' + x + ' ₹</th>'; }).join('') + '</tr>';
    h += '<tr><td ' + R + '>' + grp(imp) + '</td><td>CB 4</td><td>Apr 1</td><td>Cash from the head cashier (imprest)</td><td></td><td></td>' + heads.map(function () { return '<td></td>'; }).join('') + '</tr>';
    items.forEach(function (it) { spent += it[4]; tot[it[3]] += it[4]; h += '<tr><td></td><td></td><td>' + esc(it[0]) + '</td><td>' + esc(it[1]) + '</td><td>' + it[2] + '</td><td ' + R + '>' + grp(it[4]) + '</td>' + heads.map(function (x, j) { return '<td ' + R + '>' + (j === it[3] && it[4] ? grp(it[4]) : '') + '</td>'; }).join('') + '</tr>'; });
    spent = r2(spent); var bal = r2(imp - spent);
    h += '<tr style="background:var(--cream)"><td></td><td></td><td></td><td><b>Total</b></td><td></td><td ' + R + '><b>' + grp(spent) + '</b></td>' + tot.map(function (v) { return '<td ' + R + '><b>' + grp(v) + '</b></td>'; }).join('') + '</tr>';
    h += '<tr><td></td><td></td><td>' + end + '</td><td>Balance c/d</td><td></td><td ' + R + '>' + grp(bal) + '</td>' + heads.map(function () { return '<td></td>'; }).join('') + '</tr>';
    h += '<tr><td ' + R + '><b>' + grp(imp) + '</b></td><td></td><td></td><td></td><td></td><td ' + R + '><b>' + grp(imp) + '</b></td>' + heads.map(function () { return '<td></td>'; }).join('') + '</tr>';
    h += '<tr><td ' + R + '>' + grp(bal) + '</td><td></td><td>May 1</td><td>Balance b/d</td><td></td><td></td>' + heads.map(function () { return '<td></td>'; }).join('') + '</tr>';
    h += '<tr><td ' + R + '>' + grp(spent) + '</td><td>CB 9</td><td>May 1</td><td>Cash from the head cashier (reimbursement)</td><td></td><td></td>' + heads.map(function () { return '<td></td>'; }).join('') + '</tr>';
    return { html: h + '</table>', spent: spent, bal: bal, tot: tot };
  }
  var PCX = pettyTable(5000, PC, PHEAD, 'Apr 30');

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'books', icon: '📚', name: 'Special purpose (subsidiary) books: why and which',
      idea: 'In a business with many transactions, one journal becomes slow and one person cannot write it. So the journal is split into special purpose books, each for one kind of repeated transaction: the cash book for all cash and bank receipts and payments, the petty cash book for small expenses, the purchases book for credit purchases of goods, the sales book for credit sales of goods, the purchases return book and the sales return book for goods returned on credit. Whatever does not fit any of these goes to the journal proper. Each book is a book of original entry; the ledger is still the book of final entry. Benefits: division of work, saving of time (totals are posted, not every line), easy reference and better control.',
      f: [['Cash book', 'every cash receipt and payment, and every bank receipt and payment (cash or credit nature does not matter: only cash and cheques)'],
        ['Petty cash book', 'small routine payments (postage, cartage, refreshments, local travel) made by the petty cashier'],
        ['Purchases book', 'credit purchases of goods only (goods bought for resale)'],
        ['Sales book', 'credit sales of goods only'],
        ['Purchases return book', 'goods returned to suppliers out of credit purchases (debit note)'],
        ['Sales return book', 'goods returned by customers out of credit sales (credit note)'],
        ['Journal proper', 'everything else: credit purchase or sale of assets, opening, closing, adjustment and rectification entries, goods withdrawn, bad debts, loss by fire']],
      ex: [['Arjun Stores deals in readymade garments. In which book will each transaction be recorded?', 'Ask two questions: is it cash or cheque? (cash book) Is it goods on credit? (purchases, sales or returns book) If neither, it goes to the journal proper.',
        gtab(['Transaction', 'Book', 'Why'], [['Bought shirts on credit from Meena Traders', 'Purchases book', 'goods, on credit'], ['Bought a computer on credit from Sharma Electronics', 'Journal proper', 'an asset, not goods'], ['Sold jackets for cash', 'Cash book', 'cash transaction'], ['Sold caps on credit to Nisha Boutique', 'Sales book', 'goods, on credit'], ['Kavita Traders returned 5 shirts', 'Sales return book', 'credit sale returned'], ['Returned defective shirts to Meena Traders', 'Purchases return book', 'credit purchase returned'], ['Paid ₹180 bus fare for an office errand', 'Petty cash book', 'small routine expense'], ['Goods taken by the owner for home use', 'Journal proper', 'no cash, not a credit purchase or sale']], 560)]],
      rules: [['Purchases and sales books hold credit transactions in goods only', 'Cash purchases and cash sales go to the cash book; credit purchase of an asset goes to the journal proper.'],
        ['Every cash and cheque transaction goes to the cash book', 'The cash book is both a book of original entry and a ledger account (cash and bank accounts).'],
        ['Journal proper is for what fits nowhere else', 'Opening entry, closing entries, adjustment and rectification entries are always in the journal proper.']],
      hooks: [['“Cash? Cash book. Goods on credit? Its own book. Neither? Journal proper.”', 'Three questions settle almost every transaction.'], ['“Goods means stock in trade”', 'For a furniture dealer furniture is goods; for a garment shop it is an asset.']],
      mist: ['Recording a cash purchase of goods in the purchases book.', 'Recording the credit purchase of furniture in the purchases book.', 'Thinking subsidiary books replace the ledger.'],
      board: 'Name the book for a list of transactions; advantages of special purpose books; meaning of journal proper.',
      ask: 'MCQ and matching (transaction to book); 3-mark short answers on the advantages; assertion-reason on what goes into the purchases book.', sim: 'which' },
    { id: 'simple', icon: '💵', name: 'The simple (single column) cash book',
      idea: 'The cash book records all cash receipts on the left (debit) side and all cash payments on the right (credit) side, in date order. Because it is ruled like a ledger account, it serves as the cash account itself: there is no separate cash account in the ledger. Each side has Date, Particulars, L.F. and Amount. The particulars name the other account: “To Sales A/c” on the receipts side, “By Rent A/c” on the payments side. At the end of the period it is balanced like any account. The cash balance can never be a credit balance, because you cannot pay more cash than you have.',
      f: [['Receipts (Dr) side', 'Date · Particulars (To ...) · L.F. · Amount'],
        ['Payments (Cr) side', 'Date · Particulars (By ...) · L.F. · Amount'],
        ['Opening balance', 'first line on the receipts side: To Balance b/d'],
        ['Closing balance', 'Balance c/d on the payments side on the last date'],
        ['Cash balance', 'total receipts − total payments, never negative'],
        ['Posting', 'each item is posted to the opposite side of the account named; the cash account itself needs no posting']],
      ex: [['Prepare the simple cash book of Arjun Stores for April 2026: Apr 1 cash in hand ₹15,000; Apr 3 cash sales ₹22,000; Apr 5 cash purchases ₹12,000; Apr 9 received from Kavita Traders ₹9,800; Apr 12 paid wages ₹3,500; Apr 18 paid Meena Traders ₹8,000; Apr 22 bought stationery ₹1,200; Apr 26 commission received ₹1,500; Apr 30 paid rent ₹6,000.', 'Receipts 15,000 + 22,000 + 9,800 + 1,500 = ₹48,300. Payments 12,000 + 3,500 + 8,000 + 1,200 + 6,000 = ₹30,700. Balance c/d = ₹17,600 on the payments side, brought down on 1 May.', cbook(['Cash'], cb1(22000, 6000), { bal: true, end: 'Apr 30', next: 'May 1' })]],
      rules: [['The cash book is a book of original entry and a ledger account at once', 'So no Cash A/c is opened in the ledger; the other accounts are posted from it.'],
        ['Cash balance is always a debit balance or nil', 'A credit balance means an error: a receipt missed or a payment entered twice.'],
        ['Only actual cash goes in', 'Credit transactions, trade discount and goods withdrawn never enter the cash book.']],
      hooks: [['“Receipts left, payments right”', 'Like any account: debit what comes in.'], ['“Cash can’t go red”', 'The cash balance is never a credit balance.']],
      mist: ['Entering credit sales in the cash book.', 'Showing a credit balance in the cash column.', 'Opening a separate Cash A/c in the ledger as well.'],
      board: 'Prepare a simple cash book from 8 to 12 transactions and balance it; explain why the cash book is both a journal and a ledger.',
      ask: '4-mark practical; MCQ on the nature of the cash balance; true or false on what is recorded.', sim: 'simplecb' },
    { id: 'bankcol', icon: '🏦', name: 'Cash book with bank column, and contra entries',
      idea: 'Most businesses keep money both in hand and in a bank. The double column cash book has two amount columns on each side: Cash and Bank. Cheques received and deposited, and payments by cheque, go in the bank column. A transaction between cash and bank, such as depositing cash or withdrawing cash for office use, affects both columns of the same book: it is entered on both sides and marked “C” (contra) in the L.F. column, and is not posted to the ledger, because both accounts are already in the cash book. The bank column can show a credit balance: that is an overdraft, money owed to the bank.',
      f: [['Columns on each side', 'Date · Particulars · L.F. · Cash ₹ · Bank ₹'],
        ['Cash deposited into bank', 'Dr side bank column: To Cash (C) · Cr side cash column: By Bank (C)'],
        ['Cash withdrawn for office use', 'Dr side cash column: To Bank (C) · Cr side bank column: By Cash (C)'],
        ['Cheque received and deposited', 'Dr side bank column: To (customer)'],
        ['Payment by cheque', 'Cr side bank column: By (account paid)'],
        ['Bank charges, interest charged', 'Cr side bank column; interest allowed by bank: Dr side bank column'],
        ['Owner withdraws from bank for personal use', 'Cr side bank column: By Drawings (not contra)'],
        ['Overdraft', 'bank payments exceed receipts: Balance c/d on the Dr side of the bank column']],
      ex: [['Prepare the cash book with cash and bank columns of Arjun Stores for May 2026: May 1 cash ₹12,000, bank ₹40,000; May 3 cash sales ₹18,000; May 5 paid cash into bank ₹15,000; May 8 cheque from Kavita Traders ₹20,000 deposited; May 12 paid Meena Traders by cheque ₹25,000; May 15 withdrew ₹6,000 from bank for office use; May 20 paid salaries ₹9,000 in cash; May 24 bank charges ₹300; May 28 furniture bought by cheque ₹12,000; May 31 withdrew ₹4,000 from bank for personal use.', 'Cash: 36,000 in, 24,000 out, balance ₹12,000. Bank: 75,000 in, 47,300 out, balance ₹27,700. The two C entries appear on both sides and are not posted.', cbook(['Cash', 'Bank'], cb2(40000, 25000), { bal: true, end: 'May 31', next: 'Jun 1' })]],
      rules: [['A contra entry touches cash and bank only, and is marked C', 'Withdrawing from the bank for personal use is not contra: the money leaves the business (Drawings).'],
        ['Cash column can never show a credit balance; the bank column can', 'A credit bank balance is an overdraft, a liability shown as “Bank overdraft”.'],
        ['A cheque received but not yet deposited', 'Some books enter it in the cash column (cheque in hand) and record the deposit later as a contra; follow the wording of the question.']],
      hooks: [['“C means both columns, no posting”', 'Contra entries stay inside the cash book.'], ['“Bank can go red, cash cannot”', 'Overdraft is the only credit balance allowed.']],
      mist: ['Treating bank charges as a cash payment.', 'Marking a drawings withdrawal as contra.', 'Posting contra entries to a ledger account.'],
      board: 'Prepare a double column cash book with contra entries and balance it; explain contra entries with examples.',
      ask: '4 to 6-mark practical; MCQ on which entries are contra; short answer on overdraft.', sim: 'bankcb' },
    { id: 'petty', icon: '🪙', name: 'Petty cash book and the imprest system',
      idea: 'Small, frequent payments (postage, stationery, local conveyance, cartage, refreshments) are made by a petty cashier, so the main cashier is not disturbed. Under the imprest system the petty cashier gets a fixed amount (the imprest) at the start of a period. At the end he submits the petty cash book with vouchers, and the main cashier pays him exactly the amount spent, so he again starts with the full imprest. The analytical petty cash book has a column for each common head of expense, which makes posting easy: only the column totals are posted to the expense accounts.',
      f: [['Reimbursement = Amount spent during the period', 'paid at the end of the period to restore the imprest'],
        ['Closing balance = Imprest − Amount spent', 'carried down; with the reimbursement the cashier again holds the imprest'],
        ['Columns', 'Amount received · C.B.F. · Date · Particulars · Voucher no. · Total paid · one column per head of expense'],
        ['Posting', 'column totals debited to each expense account; Petty Cash A/c credited with the total spent'],
        ['Reimbursement entry', 'Petty Cash A/c Dr · To Cash (or Bank) A/c']],
      ex: [['Arjun Stores keeps an imprest of ₹5,000. Prepare the analytical petty cash book for April 2026 from the payments listed in the table.', 'Total spent = ₹3,430 (postage 550, stationery 1,050, conveyance 700, cartage 420, refreshments 360, sundry 350). Balance c/d = 5,000 − 3,430 = ₹1,570. On 1 May the head cashier pays ₹3,430, so the imprest of ₹5,000 is restored.', PCX.html]],
      rules: [['Only small routine payments go through petty cash', 'Large payments, payments to suppliers and payments for assets go through the main cash book.'],
        ['The reimbursement equals what was spent, not the imprest', 'If the imprest itself is to be raised, the extra amount is paid separately.'],
        ['Every payment needs a petty cash voucher', 'Vouchers are numbered serially and checked by the main cashier before reimbursement.']],
      hooks: [['“Spend, show, get back what you spent”', 'The imprest cycle in three steps.'], ['“Column totals, not lines, go to the ledger”', 'That is why the analytical form saves time.']],
      mist: ['Reimbursing the full imprest instead of the amount spent.', 'Paying a supplier’s bill through petty cash.', 'Posting each small petty payment to the ledger separately.'],
      board: 'Prepare an analytical petty cash book under the imprest system and balance it; advantages of the imprest system.',
      ask: '4-mark practical; short answer on the imprest system; MCQ on the amount reimbursed.', sim: 'petty' },
    { id: 'purchases', icon: '🛒', name: 'Purchases book with trade discount, freight and GST',
      idea: 'The purchases book (purchases journal, invoice book) records only credit purchases of the goods the business deals in, from the supplier’s invoice. Each line shows the date, supplier, invoice number, L.F., the net amount after trade discount, and the GST: CGST and SGST for a supplier in the same state, IGST for a supplier in another state. Trade discount is deducted in the details column and never recorded separately. Freight and cartage that the supplier charges in the invoice is part of the cost of the goods and of the value on which GST is charged, so it is added before GST. Freight paid separately in cash to a transporter is not in the purchases book: it is a cash payment (Carriage inwards) in the cash book.',
      f: [['List price × quantity', 'gross amount in the details column'],
        ['Net amount = Gross − Trade discount (+ freight charged in the invoice)', 'the value of the purchase and the value for GST'],
        ['CGST = SGST = Net × (rate ÷ 2)', 'supplier in the same state'],
        ['IGST = Net × rate', 'supplier in another state'],
        ['Invoice total = Net + GST', 'credited to the supplier’s account'],
        ['Columns', 'Date · Name of supplier and details · Invoice no. · L.F. · Net amount · CGST · SGST · IGST · Total']],
      ex: [['Record in the purchases book of Arjun Stores, Chennai (June 2026, GST rates are examples): Jun 3 from Meena Traders, Chennai, 50 shirts @ ₹600, trade discount 10%, GST 12%; Jun 15 from Kapoor Textiles, Delhi, 20 jackets @ ₹1,500, trade discount 5%, freight in the invoice ₹500, GST 12%; Jun 24 from Ravi Bros, Chennai, 40 caps @ ₹250, GST 18%.', 'Meena: 30,000 − 3,000 = 27,000; CGST 6% = 1,620 and SGST 6% = 1,620; total 30,240. Kapoor (other state): 30,000 − 1,500 + 500 = 29,000; IGST 12% = 3,480; total 32,480. Ravi: 10,000; CGST 9% = 900, SGST 900; total 11,800. Book total ₹74,520 = 66,000 + 2,520 + 2,520 + 3,480.', bookTable(PB, 'Name of supplier and details', 'Invoice no.')]],
      rules: [['Only credit purchases of goods', 'A cash purchase goes to the cash book; a credit purchase of furniture or machinery goes to the journal proper.'],
        ['Take trade discount off before GST', 'Cash discount (for prompt payment) is not known at the time of the invoice and is not deducted here.'],
        ['Same state: CGST + SGST; other state: IGST', 'The rate is the same in total; only the split differs.']],
      hooks: [['“Discount off, freight on, then tax”', 'The order of the invoice working.'], ['“Same state splits, other state integrates”', 'CGST + SGST within a state; IGST across states.']],
      mist: ['Charging GST on the list price before trade discount.', 'Recording a cash purchase in the purchases book.', 'Using IGST for a supplier in the same state.'],
      board: 'Prepare a purchases book with trade discount and GST columns from 3 to 5 invoices and post it to the ledger.',
      ask: '4 to 6-mark practical with GST; MCQ on what the purchases book records; numerical on invoice value.', sim: 'gstbook' },
    { id: 'sales', icon: '🏷️', name: 'Sales book with trade discount and GST',
      idea: 'The sales book records only credit sales of goods, from the copies of the invoices the business issues. Its columns match the purchases book: customer, invoice number, net amount after trade discount, and the output GST charged: CGST and SGST for a customer in the same state, IGST for a customer in another state. The customer is debited with the invoice total; the net amount is credited to Sales A/c and the tax to the Output GST accounts, which are liabilities because the tax collected is owed to the government.',
      f: [['Net amount = Gross − Trade discount', 'value of the sale; GST is charged on it'],
        ['Output CGST = Output SGST = Net × (rate ÷ 2)', 'customer in the same state'],
        ['Output IGST = Net × rate', 'customer in another state'],
        ['Invoice total = Net + GST', 'debited to the customer'],
        ['Posting', 'customers debited individually; Sales A/c and Output GST accounts credited with the column totals']],
      ex: [['Record in the sales book of Arjun Stores, Chennai (June 2026): Jun 6 to Kavita Traders, Madurai, 30 shirts @ ₹900, trade discount 10%, GST 12%; Jun 18 to Joseph & Sons, Bengaluru, 10 jackets @ ₹2,200, GST 12%; Jun 27 to Nisha Boutique, Coimbatore, 25 caps @ ₹400, trade discount 5%, GST 18%.', 'Kavita: 27,000 − 2,700 = 24,300; CGST 1,458 + SGST 1,458; total 27,216. Joseph & Sons (Karnataka): 22,000; IGST 2,640; total 24,640. Nisha: 10,000 − 500 = 9,500; CGST 855 + SGST 855; total 11,210. Book total ₹63,066 = 55,800 + 2,313 + 2,313 + 2,640.', bookTable(SB, 'Name of customer and details', 'Invoice no.')]],
      rules: [['Only credit sales of goods', 'Sale of an old asset on credit goes to the journal proper; cash sales to the cash book.'],
        ['Output GST is a liability, input GST is an asset', 'At the end of the month input tax is set off against output tax, and only the difference is paid to the government.'],
        ['Freight paid by the seller on goods sent out is carriage outwards', 'It is an expense paid through the cash book, not part of the sales book.']],
      hooks: [['“Sales book: customer debited, Sales and Output tax credited”', 'Three postings from one line.'], ['“Output = owed”', 'Tax collected on sales is owed to the government.']],
      mist: ['Crediting Sales A/c with the invoice total including GST.', 'Recording cash sales in the sales book.', 'Calling output GST an income.'],
      board: 'Prepare a sales book with GST columns and post it; distinguish trade discount and cash discount.',
      ask: '4 to 6-mark practical; MCQ on the account credited with GST collected.', sim: 'gstbook' },
    { id: 'returns', icon: '↩️', name: 'Purchases return book and sales return book',
      idea: 'Goods bought on credit may be returned to the supplier (purchases return, return outwards): the business sends a debit note telling the supplier his account has been debited, and records it in the purchases return book. Goods sold on credit may come back from a customer (sales return, return inwards): the business issues a credit note and records it in the sales return book. Returns are valued at the net price after the same trade discount as the original invoice, and the GST charged on them is reversed: input GST is reduced on a purchases return, output GST is reduced on a sales return.',
      f: [['Purchases return book', 'Date · Name of supplier · Debit note no. · L.F. · Net amount · CGST · SGST · IGST · Total'],
        ['Sales return book', 'Date · Name of customer · Credit note no. · L.F. · Net amount · CGST · SGST · IGST · Total'],
        ['Posting purchases returns', 'supplier debited individually; Purchases Return A/c and Input GST accounts credited with totals'],
        ['Posting sales returns', 'customer credited individually; Sales Return A/c and Output GST accounts debited with totals'],
        ['Value of return', 'quantity × original rate − the same trade discount; GST at the original rate']],
      ex: [['Record: Jun 20 Arjun Stores returned 5 defective shirts to Meena Traders (bought @ ₹600 less 10%, GST 12%). Jun 29 Kavita Traders returned 5 shirts (sold @ ₹900 less 10%, GST 12%). Jun 30 Nisha Boutique returned 5 caps (sold @ ₹400 less 5%, GST 18%).', 'Purchases return: 3,000 − 300 = 2,700; CGST 162 + SGST 162; total 3,024. Sales returns: Kavita 4,500 − 450 = 4,050, tax 243 + 243, total 4,536; Nisha 2,000 − 100 = 1,900, tax 171 + 171, total 2,242. Sales return book total ₹6,778.',
        '<p class="oc-small" style="margin:4px 0"><b>Purchases return book</b></p>' + bookTable(PRB, 'Name of supplier and details', 'Debit note') + '<p class="oc-small" style="margin:10px 0 4px"><b>Sales return book</b></p>' + bookTable(SRB, 'Name of customer and details', 'Credit note')]],
      rules: [['Only returns of goods bought or sold on credit', 'Goods returned out of a cash purchase for a cash refund are recorded in the cash book.'],
        ['Use the same trade discount and GST rate as the original invoice', 'A return reverses part of the original transaction; it does not create a new price.'],
        ['Debit note with purchases returns; credit note with sales returns', 'Each book is written from the note, not from the goods.']],
      hooks: [['“Out with a debit note, in with a credit note”', 'Returns outwards: debit note. Returns inwards: credit note.'], ['“A return reverses the tax too”', 'Input tax down on purchases returns; output tax down on sales returns.']],
      mist: ['Valuing returns at list price without the trade discount.', 'Forgetting to reverse the GST on returns.', 'Posting the purchases return book total to the debit of Purchases Return A/c.'],
      board: 'Prepare purchases return and sales return books with GST and post them; meaning of debit note and credit note.',
      ask: '3 to 4-mark practical; MCQ on the document for a return; often combined with the purchases or sales book.', sim: 'post' },
    { id: 'gst', icon: '🧮', name: 'Simple GST in the books: CGST, SGST and IGST',
      idea: 'GST is a tax on supply of goods and services, collected at each stage. Within one state (intra-state supply) two taxes of equal rate are charged: CGST for the Centre and SGST for the State (UTGST in a Union Territory). Between states (inter-state supply) one tax, IGST, is charged at the full rate. A business keeps separate accounts: Input CGST, Input SGST and Input IGST for tax paid on purchases (assets: credit it can claim) and Output CGST, Output SGST and Output IGST for tax collected on sales (liabilities). GST is calculated on the transaction value after trade discount, including incidental charges such as freight and packing that the supplier puts in the invoice.',
      f: [['Intra-state supply', 'CGST = SGST = rate ÷ 2 (12% → 6% + 6%; 18% → 9% + 9%)'],
        ['Inter-state supply', 'IGST = full rate (12% or 18%)'],
        ['Taxable value', 'price after trade discount + freight or packing charged in the invoice'],
        ['Input GST accounts', 'debited on purchases; credited on purchases returns'],
        ['Output GST accounts', 'credited on sales; debited on sales returns'],
        ['Net GST payable (looking ahead)', 'Output tax − Input tax, set off head by head at the end of the month']],
      ex: [['Find the GST and invoice value: goods with a list price of ₹40,000, trade discount 10%, freight in the invoice ₹1,000, GST 18% (example rate). (a) Supplier in the same state; (b) supplier in another state.', 'Taxable value = 40,000 − 4,000 + 1,000 = ₹37,000. (a) CGST 9% = 3,330 and SGST 9% = 3,330; invoice ₹43,660. (b) IGST 18% = 6,660; invoice ₹43,660. The total tax is the same; only the split changes.',
        gtab(['Step', 'Same state', 'Other state'], [['List price', '40,000', '40,000'], ['Less trade discount 10%', '4,000', '4,000'], ['Add freight in the invoice', '1,000', '1,000'], ['Taxable value', '37,000', '37,000'], ['CGST 9% + SGST 9%', '3,330 + 3,330', '–'], ['IGST 18%', '–', '6,660'], ['<b>Invoice value</b>', '<b>43,660</b>', '<b>43,660</b>']])]],
      rules: [['Same state: two taxes; different states: one tax', 'Check the supplier’s and buyer’s states in the question, not the city.'],
        ['GST is charged after trade discount', 'Cash discount offered later does not change the GST in the invoice in Class 11 questions.'],
        ['Input GST is not part of the cost of goods when credit is available', 'So Purchases A/c is debited with the net amount only; the tax goes to Input GST accounts.']],
      hooks: [['“C + S inside, I across”', 'CGST and SGST inside a state; IGST across states.'], ['“Input is an asset, output is a liability”', 'Tax paid can be claimed; tax collected must be paid.']],
      mist: ['Charging both CGST + SGST and IGST on one invoice.', 'Adding GST to Purchases A/c.', 'Charging GST on the list price before trade discount.'],
      board: 'Calculate GST and invoice value with trade discount and freight; record GST in subsidiary books and the journal.',
      ask: 'Numericals (2 to 4 marks); MCQ on which tax applies; part of larger practical questions.', sim: 'gstbook' },
    { id: 'jproper', icon: '📓', name: 'Journal proper',
      idea: 'Transactions that do not belong in any special book are recorded in the journal proper, in the usual journal format. These include: the opening entry at the start of the year, credit purchase or sale of assets, goods withdrawn by the owner or distributed as free samples, goods lost by fire or theft, bad debts, transfer entries, adjustment entries (outstanding and prepaid items, depreciation), closing entries, and rectification of errors. Discount allowed or received on settlement is recorded in the cash book with a discount column in some books, and through the journal proper in others.',
      f: [['Credit purchase of an asset', 'Asset A/c Dr · Input CGST / SGST Dr · To Supplier'],
        ['Credit sale of an old asset', 'Buyer Dr · To Asset A/c (and Output GST if charged)'],
        ['Goods withdrawn by the owner', 'Drawings A/c Dr · To Purchases A/c (at cost)'],
        ['Bad debts', 'Bad Debts A/c Dr · To Debtor'],
        ['Depreciation', 'Depreciation A/c Dr · To Asset A/c'],
        ['Opening, closing, adjustment and rectification entries', 'always in the journal proper']],
      ex: [['Record in the journal proper of Arjun Stores (GST rates are examples): (a) Jun 10 bought a display rack from Sharma Furniture, Chennai, on credit for ₹20,000 plus GST 18%; (b) Jun 22 goods costing ₹2,000 taken by the owner; (c) Jun 30 ₹1,500 due from a customer, Leela, is irrecoverable; (d) Jun 30 depreciation on furniture ₹1,000.', 'The rack is an asset, so it is not in the purchases book. Input tax on it: CGST 1,800 + SGST 1,800.',
        jtab([{ dt: 'Jun 10', dr: [['Furniture', 20000], ['Input CGST', 1800], ['Input SGST', 1800]], cr: [['Sharma Furniture', 23600]], n: 'Being a display rack bought on credit with GST at 18%' },
          { dt: 'Jun 22', dr: [['Drawings', 2000]], cr: [['Purchases', 2000]], n: 'Being goods withdrawn by the owner for personal use' },
          { dt: 'Jun 30', dr: [['Bad Debts', 1500]], cr: [['Leela', 1500]], n: 'Being the amount due from Leela written off as bad' },
          { dt: 'Jun 30', dr: [['Depreciation', 1000]], cr: [['Furniture', 1000]], n: 'Being depreciation charged on furniture' }])]],
      rules: [['Assets bought or sold on credit go to the journal proper', 'For a dealer in furniture, furniture is goods and goes to the purchases or sales book.'],
        ['Opening and closing entries are always in the journal proper', 'They are covered with financial statements in Chapters 8 and 9.'],
        ['Goods withdrawn are recorded at cost', 'Do not use the sales book or the selling price.']],
      hooks: [['“If no special book fits, journal proper”', 'It is the remainder book.'], ['“Assets on credit: journal”', 'Not the purchases book.']],
      mist: ['Recording the credit purchase of an asset in the purchases book.', 'Recording bad debts in the sales return book.', 'Forgetting input GST on a credit purchase of an asset.'],
      board: 'List items recorded in the journal proper; journalise such transactions.',
      ask: 'MCQ and 3-mark questions; often a part of a “record in the proper books” practical question.', sim: 'which' },
    { id: 'posting', icon: '📮', name: 'Posting subsidiary books to the ledger',
      idea: 'Each special book is posted in two ways. The personal accounts (suppliers and customers) are posted individually and promptly, usually daily, so that you always know who owes what. The totals of the amount columns are posted periodically (monthly) to the impersonal accounts: Purchases A/c, Sales A/c, the returns accounts and the GST accounts. A total is posted with “To Sundries as per Purchases Book” (or simply the book’s name) in the particulars. The cash book is itself the cash and bank account, so only the other accounts are posted from it, to the opposite side.',
      f: [['Purchases book', 'each supplier credited with the invoice total · Purchases A/c debited with the net total · Input GST accounts debited with the tax totals'],
        ['Sales book', 'each customer debited with the invoice total · Sales A/c credited with the net total · Output GST accounts credited'],
        ['Purchases return book', 'each supplier debited · Purchases Return A/c and Input GST accounts credited with totals'],
        ['Sales return book', 'each customer credited · Sales Return A/c and Output GST accounts debited with totals'],
        ['Cash book', 'receipts side items posted to the credit side of the accounts named; payments side items to the debit side; contra entries not posted'],
        ['Petty cash book', 'column totals debited to expense accounts; Petty Cash A/c credited']],
      ex: [['Post the purchases book and purchases return book of Arjun Stores for June 2026 to Meena Traders A/c, Purchases A/c and Input CGST A/c.', 'Meena Traders: credited 30,240 (Jun 3), debited 3,024 (Jun 20), balance ₹27,216 Cr. Purchases: debited with the book total 66,000. Input CGST: debited 2,520 from the purchases book, credited 162 from the returns book, balance ₹2,358 Dr.',
        tacc('Meena Traders A/c', [['Jun 20', 'To Purchases Return A/c', 'PRB 1', 3024]], [['Jun 3', 'By Purchases A/c', 'PB 1', 30240]], { bal: true, end: 'Jun 30', next: 'Jul 1' }) +
        tacc('Purchases A/c', [['Jun 30', 'To Sundries as per Purchases Book', 'PB 1', 66000]], [], { bal: true, end: 'Jun 30', next: 'Jul 1' }) +
        tacc('Input CGST A/c', [['Jun 30', 'To Sundries as per Purchases Book', 'PB 1', 2520]], [['Jun 30', 'By Sundries as per Purchases Return Book', 'PRB 1', 162]], { bal: true, end: 'Jun 30', next: 'Jul 1' })]],
      rules: [['Personal accounts daily, totals monthly', 'This is why subsidiary books save posting time.'],
        ['The side in the ledger follows the nature of the book', 'Purchases book: supplier on the credit side. Sales book: customer on the debit side. Returns books: the reverse.'],
        ['Contra entries in the cash book are never posted', 'Both accounts (cash and bank) are already in the cash book.']],
      hooks: [['“Names daily, totals monthly”', 'Individual accounts posted at once; book totals at the period end.'], ['“Return reverses the side”', 'Returns books post opposite to the original book.']],
      mist: ['Posting each purchases book line to Purchases A/c instead of the total.', 'Crediting the supplier with the net amount without GST.', 'Posting a sales return to the debit of the customer.'],
      board: 'Prepare a subsidiary book and post it to the ledger; show the GST accounts.',
      ask: '6-mark practical (book plus ledger); MCQ on the side of posting.', sim: 'post' }
  ];

  /* ------------------------------------------------------------------ labs */
  var S = { wq: 0, wb: '', sc1: 22000, sc2: 6000, sp: '', bo: 40000, bp: 25000, bt: 1, bw: '', pi: 5000, p1: 550, p2: 1050, p3: 700, p4: 420, p5: 360, pq: '', gb: 'purchases', gs: 'intra', gr: 12, gq: 50, gp: 600, gd: 10, gf: 0, gx: '', pa: 0, ps: '' };
  var state = { tab: 'start', topic: 'books', sim: 'which' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  var MONEY = { sc1: 1, sc2: 1, bo: 1, bp: 1, pi: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 1, gp: 1, gf: 1 };
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + (MONEY[k] ? grp(S[k]) : S[k]) + '</b>' + (unit || '') + '</label>'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};
  var MADEUP = '<p class="oc-small">Names, firms and figures are made up for practice. GST rates are examples.</p>';

  /* 1 · which book? */
  var BOOKS = [['cash', 'Cash book'], ['petty', 'Petty cash book'], ['pur', 'Purchases book'], ['sal', 'Sales book'], ['pret', 'Purchases return book'], ['sret', 'Sales return book'], ['jp', 'Journal proper']];
  var WQ = [
    ['Bought 100 shirts on credit from Meena Traders', 'pur', 'Goods dealt in, bought on credit.'],
    ['Bought 20 shirts for cash', 'cash', 'A cash purchase is a cash payment: cash book, not the purchases book.'],
    ['Bought a computer for the office on credit from Sharma Electronics', 'jp', 'A computer is an asset for a garment shop, not goods: journal proper.'],
    ['Sold jackets on credit to Kavita Traders', 'sal', 'Goods sold on credit.'],
    ['Sold an old almirah (furniture) on credit to Ramesh', 'jp', 'Sale of an asset on credit: journal proper.'],
    ['Cash sales of caps', 'cash', 'Cash received: cash book.'],
    ['Kavita Traders returned 5 jackets; credit note issued', 'sret', 'Return of goods sold on credit.'],
    ['Returned defective shirts to Meena Traders; debit note sent', 'pret', 'Return of goods bought on credit.'],
    ['Paid ₹180 bus fare for an office errand', 'petty', 'A small routine payment by the petty cashier.'],
    ['Deposited ₹20,000 cash into the bank', 'cash', 'A contra entry: both columns of the cash book.'],
    ['Owner took goods costing ₹2,000 for home', 'jp', 'No cash and not a credit sale: Drawings Dr, To Purchases in the journal proper.'],
    ['Received a cheque from Nisha Boutique and deposited it', 'cash', 'Bank column of the cash book.'],
    ['Leela, a customer, becomes insolvent; ₹1,500 is irrecoverable', 'jp', 'Bad debts: journal proper.'],
    ['Paid ₹300 for courier from petty cash', 'petty', 'A small routine payment.'],
    ['Bought caps from Ravi Bros, paid by cheque', 'cash', 'Paid by cheque at once, so it is not a credit purchase: bank column of the cash book.'],
    ['Opening entry at the start of the year', 'jp', 'Opening, closing, adjustment and rectification entries always go to the journal proper.']
  ];
  SIM.which = {
    html: function () {
      var q = WQ[S.wq] || WQ[0];
      return '<div class="oc-ctl"><label>Transaction of Arjun Stores (a garment shop)</label>' + pills('wq', WQ.map(function (x, i) { return [i, String(i + 1)]; }), S.wq, 'or') + '</div>' +
        '<div class="oc-eq" style="margin:4px 0 10px">' + esc(q[0]) + '</div><div class="oc-ctl"><label>Which book?</label>' + pills('wb', BOOKS, S.wb) + '</div><div class="oc-out" id="o-wh"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'wq') S.wb = ''; },
    update: function () {
      var o = $('#o-wh'); if (!o) return; var q = WQ[S.wq] || WQ[0];
      if (!S.wb) { o.innerHTML = '<p class="oc-small" style="margin:0">Ask: cash or cheque? Goods on credit? Returned? Small routine payment? Then choose.</p>'; return; }
      var name = BOOKS.filter(function (b) { return b[0] === q[1]; })[0][1];
      o.innerHTML = '<div class="' + (S.wb === q[1] ? 'oc-good' : 'oc-alert') + '">' + (S.wb === q[1] ? 'Right: ' : 'Not this one. It goes in the ') + (S.wb === q[1] ? name : name.toLowerCase()) + '. ' + esc(q[2]) + '</div>';
    }
  };

  /* 2 · simple cash book builder */
  SIM.simplecb = {
    html: function () {
      return slider('sc1', 'Apr 3 cash sales (₹)', 0, 40000, 500) + slider('sc2', 'Apr 30 rent paid (₹)', 0, 30000, 500) +
        '<div class="oc-scroll" id="o-sb"></div><div class="oc-ctl" style="margin-top:10px"><label>What is the cash balance on 30 April?</label><span id="o-sopt"></span></div><div class="oc-out" id="o-sc"></div>' + MADEUP;
    },
    update: function () {
      var o = $('#o-sc'), b = $('#o-sb'), op = $('#o-sopt'); if (!o || !b || !op) return;
      var rows = cb1(S.sc1, S.sc2), run = 0, low = null, rec = 0, pay = 0;
      rows.forEach(function (r) { run += r.side === 'dr' ? r.a[0] : -r.a[0]; if (r.side === 'dr') rec += r.a[0]; else pay += r.a[0]; if (run < 0 && !low) low = r; });
      var c = rec - pay, ok = !low;
      b.innerHTML = cbook(['Cash'], rows, ok ? { bal: true, end: 'Apr 30', next: 'May 1' } : {});
      var opts = [['a', c], ['b', c - 15000], ['c', c + 2400]].sort(function (x, y) { return x[1] - y[1]; });
      op.innerHTML = pills('sp', opts.map(function (x, i) { return [x[0], ['Option 1', 'Option 2', 'Option 3'][i] + ': ' + inr(x[1])]; }), S.sp);
      var why = { a: 'Right: receipts ' + inr(rec) + ' − payments ' + inr(pay) + ' = ' + inr(c) + '.', b: 'This leaves out the opening balance of ₹15,000 on 1 April. It is a receipt-side item.', c: 'This treats the ₹1,200 stationery as a receipt (₹2,400 too much). Stationery bought is a payment.' };
      o.innerHTML = (ok ? '<div class="oc-good">Receipts ' + inr(rec) + ', payments ' + inr(pay) + ': Balance c/d ' + inr(c) + ' on the payments side, brought down on 1 May.</div>' : '<div class="oc-alert">Impossible: on ' + low.dt + ' the payment (' + esc(low.p) + ') is more than the cash in hand. Cash can never go below zero, so look for a missing receipt or an error. Raise the cash sales or lower the rent.</div>') +
        (S.sp ? '<div class="' + (S.sp === 'a' && ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? why[S.sp] : 'With these figures there is no valid balance: the cash book cannot show a credit balance.') + '</div>' : '');
    }
  };

  /* 3 · cash book with bank column */
  var BW = [['cashdr', 'Cash column, receipts side'], ['bankdr', 'Bank column, receipts side'], ['cashcr', 'Cash column, payments side'], ['bankcr', 'Bank column, payments side'], ['contra', 'Both columns: contra (C)']];
  SIM.bankcb = {
    html: function () {
      var Q = cb2(S.bo, S.bp).filter(function (r) { return r.t; });
      return slider('bo', 'May 1 bank balance (₹)', 0, 60000, 1000) + slider('bp', 'May 12 cheque paid to Meena Traders (₹)', 5000, 80000, 1000) +
        '<div class="oc-ctl"><label>Transaction to place</label>' + pills('bt', Q.map(function (r, i) { return [i, r.dt]; }), S.bt, 'or') + '</div><div class="oc-eq" id="o-bq" style="margin:4px 0 8px"></div>' +
        '<div class="oc-ctl"><label>Where does it go?</label>' + pills('bw', BW, S.bw) + '</div><div class="oc-out" id="o-bc"></div><div class="oc-scroll" id="o-bb" style="margin-top:10px"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'bt') S.bw = ''; },
    update: function () {
      var o = $('#o-bc'), b = $('#o-bb'), qq = $('#o-bq'); if (!o || !b || !qq) return;
      var rows = cb2(S.bo, S.bp), Q = rows.filter(function (r) { return r.t; }), q = Q[S.bt] || Q[0];
      var amt = q.t.match(/₹/) ? '' : ' ₹' + grp(S.bp);
      qq.textContent = q.dt + ': ' + q.t + amt;
      var cash = 0, bank = 0; rows.forEach(function (r) { var s = r.side === 'dr' ? 1 : -1; cash += s * (+r.a[0] || 0); bank += s * (+r.a[1] || 0); });
      o.innerHTML = (S.bw ? '<div class="' + (S.bw === q.k ? 'oc-good' : 'oc-alert') + '">' + (S.bw === q.k ? 'Right. ' : 'Not quite. ') + esc(q.w) + '</div>' : '<p class="oc-small" style="margin:0">Choose where the transaction is entered, then check the book below.</p>') +
        '<p style="margin:8px 0 0">Cash balance ' + inr(cash) + ' (debit). Bank balance ' + inr(Math.abs(bank)) + (bank < 0 ? ' credit: an <b>overdraft</b>. The balancing figure goes on the receipts side as “To Balance c/d” and the overdraft is brought down on the payments side.' : ' (debit): money in the bank.') + '</p>';
      b.innerHTML = cbook(['Cash', 'Bank'], rows, { bal: true, end: 'May 31', next: 'Jun 1' });
    }
  };

  /* 4 · petty cash imprest */
  var PH = [['p1', 'Postage'], ['p2', 'Stationery'], ['p3', 'Conveyance'], ['p4', 'Cartage'], ['p5', 'Refreshments']];
  SIM.petty = {
    html: function () {
      return slider('pi', 'imprest given on 1 April (₹)', 2000, 10000, 500) + PH.map(function (p) { return slider(p[0], p[1] + ' spent in April (₹)', 0, 2000, 10); }).join('') +
        '<div class="oc-ctl"><label>On 1 May the head cashier pays the petty cashier…</label>' + pills('pq', [['spent', 'the amount spent in April'], ['imprest', 'the full imprest again'], ['balance', 'the balance left in hand']], S.pq) + '</div><div class="oc-out" id="o-pc"></div><div class="oc-scroll" id="o-pt" style="margin-top:10px"></div>' + MADEUP;
    },
    update: function () {
      var o = $('#o-pc'), t = $('#o-pt'); if (!o || !t) return;
      var items = PH.map(function (p, j) { return ['Apr', p[1] + ' (several vouchers)', j + 1, j, S[p[0]]]; }), x = pettyTable(S.pi, items, PH.map(function (p) { return p[1]; }), 'Apr 30'), over = x.spent > S.pi;
      o.innerHTML = '<p style="margin:0">Spent ' + inr(x.spent) + ' of the imprest ' + inr(S.pi) + '. ' + (over ? '' : 'Balance in hand ' + inr(x.bal) + '. Reimbursement on 1 May = ' + inr(x.spent) + ', so the cashier again holds ' + inr(x.bal + x.spent) + '.') + '</p>' +
        (over ? '<div class="oc-alert">The payments (' + inr(x.spent) + ') are more than the imprest (' + inr(S.pi) + '). The petty cashier cannot spend money he does not hold: he must ask for a top-up first, or the imprest is too small for this business.</div>' : '') +
        (S.pq ? (S.pq === 'spent' ? '<div class="oc-good">Right: under the imprest system the reimbursement equals the amount spent, ' + inr(x.spent) + '.</div>' : '<div class="oc-alert">No: the reimbursement equals the amount spent (' + inr(x.spent) + '), which restores the imprest of ' + inr(S.pi) + '.</div>') : '') +
        '<h4 style="margin:10px 0 4px">Posting (journal form)</h4><div class="oc-scroll">' + jtab([{ dt: 'Apr 30', dr: PH.filter(function (p) { return S[p[0]] > 0; }).map(function (p) { return [p[1] === 'Postage' ? 'Postage and Courier' : p[1] === 'Conveyance' ? 'Conveyance' : p[1] === 'Cartage' ? 'Cartage' : p[1], S[p[0]]]; }), cr: [['Petty Cash', x.spent]], n: 'Being petty expenses for April from the petty cash book' }].filter(function (e) { return e.dr.length; }).concat([{ dt: 'May 1', dr: [['Petty Cash', x.spent]], cr: [['Cash', x.spent]], n: 'Being the amount spent reimbursed to the petty cashier' }]).filter(function (e) { return e.cr[0][1] > 0; })) + '</div>';
      t.innerHTML = over ? '' : x.html;
    }
  };

  /* 5 · purchases or sales book with GST */
  SIM.gstbook = {
    html: function () {
      return '<div class="oc-ctl"><label>Book</label>' + pills('gb', [['purchases', 'Purchases book'], ['sales', 'Sales book']], S.gb, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Other party is in</label>' + pills('gs', [['intra', 'the same state (CGST + SGST)'], ['inter', 'another state (IGST)']], S.gs) + '</div>' +
        '<div class="oc-ctl"><label>GST rate (example)</label>' + pills('gr', [[5, '5%'], [12, '12%'], [18, '18%']], S.gr) + '</div>' +
        slider('gq', 'quantity', 1, 100, 1, ' units') + slider('gp', 'list price per unit (₹)', 100, 5000, 50) + slider('gd', 'trade discount', 0, 25, 1, '%') + slider('gf', 'freight and cartage charged in the supplier’s invoice (purchases only, ₹)', 0, 2000, 50) +
        '<div class="oc-ctl"><label>Quick check: GST is charged on…</label>' + pills('gx', [['list', 'the list price'], ['net', 'the price after trade discount (plus freight in the invoice)'], ['gross', 'the price including cash discount']], S.gx) + '</div>' +
        '<div class="oc-out" id="o-gs"></div>' + MADEUP;
    },
    update: function () {
      var o = $('#o-gs'); if (!o) return;
      var pur = S.gb === 'purchases', intra = S.gs === 'intra', gross = S.gq * S.gp, td = r2(gross * S.gd / 100), fr = pur ? S.gf : 0, net = r2(gross - td + fr);
      var b = { dt: 'Jun 10', name: pur ? (intra ? 'Meena Traders, Chennai (same state)' : 'Kapoor Textiles, Delhi (other state)') : (intra ? 'Kavita Traders, Madurai (same state)' : 'Joseph & Sons, Bengaluru (other state)'), inv: pur ? 'MT/240' : 'AS/120',
        det: [S.gq + ' units @ ₹' + grp(S.gp) + ' = ₹' + grp(gross), 'Less trade discount ' + S.gd + '% = ₹' + grp(td)].concat(fr ? ['Add freight and cartage in the invoice ₹' + grp(fr)] : []), net: net, rate: S.gr, type: S.gs }, g = gstOf(b), who = shortName(b.name);
      var E = pur ? { dt: 'Jun 10', dr: [['Purchases', net]].concat(intra ? [['Input CGST', g.c], ['Input SGST', g.s]] : [['Input IGST', g.i]]), cr: [[who, g.tot]], n: 'Being goods bought on credit as per invoice ' + b.inv }
        : { dt: 'Jun 10', dr: [[who, g.tot]], cr: [['Sales', net]].concat(intra ? [['Output CGST', g.c], ['Output SGST', g.s]] : [['Output IGST', g.i]]), n: 'Being goods sold on credit as per invoice ' + b.inv };
      o.innerHTML = '<div class="oc-eq">Gross ' + inr(gross) + ' − trade discount ' + inr(td) + (fr ? ' + freight ' + inr(fr) : '') + ' = taxable value ' + inr(net) + '<br>' + (intra ? 'CGST ' + S.gr / 2 + '% ' + inr(g.c) + ' + SGST ' + S.gr / 2 + '% ' + inr(g.s) : 'IGST ' + S.gr + '% ' + inr(g.i)) + ' → invoice total <b>' + inr(g.tot) + '</b></div>' +
        (S.gx ? '<div class="' + (S.gx === 'net' ? 'oc-good' : 'oc-alert') + '">' + (S.gx === 'net' ? 'Right: GST is charged on the transaction value after trade discount, including freight the supplier charges in the invoice.' : 'No: trade discount is taken off first, and freight charged in the invoice is added; GST is charged on that value. Cash discount is not part of the invoice calculation.') + '</div>' : '') +
        (!pur && S.gf ? '<p class="oc-small">Freight is ignored in the sales book here: freight Arjun Stores pays on goods sent out is carriage outwards, an expense paid through the cash book.</p>' : '') +
        '<h4 style="margin:10px 0 4px">Entry in the ' + (pur ? 'purchases' : 'sales') + ' book</h4><div class="oc-scroll">' + bookTable([b], pur ? 'Name of supplier and details' : 'Name of customer and details', 'Invoice no.') + '</div>' +
        '<h4 style="margin:10px 0 4px">Its effect in the ledger, shown as a journal entry</h4><div class="oc-scroll">' + jtab([E]) + '</div><p class="oc-small">' + (pur ? 'The supplier is credited at once; Purchases and the input tax accounts are debited with the month’s column totals.' : 'The customer is debited at once; Sales and the output tax accounts are credited with the month’s column totals.') + '</p>';
    }
  };

  /* 6 · posting subsidiary books to the ledger */
  var PT = totals(PB), PRT = totals(PRB);
  var PA = [
    { a: 'Meena Traders', q: 'From the purchases book, is Meena Traders debited or credited?', s: 'cr', dr: [['Jun 20', 'To Purchases Return A/c', 'PRB 1', 3024]], cr: [['Jun 3', 'By Purchases A/c', 'PB 1', gstOf(PB[0]).tot]], w: 'A supplier is credited with the invoice total (the business owes him). The return on Jun 20, from the purchases return book, is debited.' },
    { a: 'Kapoor Textiles', q: 'From the purchases book, is Kapoor Textiles debited or credited?', s: 'cr', dr: [], cr: [['Jun 15', 'By Purchases A/c', 'PB 1', gstOf(PB[1]).tot]], w: 'Credited with the invoice total including IGST.' },
    { a: 'Ravi Bros', q: 'From the purchases book, is Ravi Bros debited or credited?', s: 'cr', dr: [], cr: [['Jun 24', 'By Purchases A/c', 'PB 1', gstOf(PB[2]).tot]], w: 'Credited with the invoice total including CGST and SGST.' },
    { a: 'Purchases', q: 'Is the purchases book total posted to the debit or credit of Purchases A/c?', s: 'dr', dr: [['Jun 30', 'To Sundries as per Purchases Book', 'PB 1', PT.net]], cr: [], w: 'Purchases (an expense) is debited with the net total only, without GST, once at the month end.' },
    { a: 'Purchases Return', q: 'Is the purchases return book total posted to the debit or credit of Purchases Return A/c?', s: 'cr', dr: [], cr: [['Jun 30', 'By Sundries as per Purchases Return Book', 'PRB 1', PRT.net]], w: 'Returns reverse purchases, so Purchases Return A/c is credited with the net total.' },
    { a: 'Input CGST', q: 'Is the CGST column of the purchases book posted to the debit or credit of Input CGST A/c?', s: 'dr', dr: [['Jun 30', 'To Sundries as per Purchases Book', 'PB 1', PT.c]], cr: [['Jun 30', 'By Sundries as per Purchases Return Book', 'PRB 1', PRT.c]], w: 'Input tax is an asset (credit to be claimed): debited from the purchases book and credited for the tax on returns.' },
    { a: 'Input SGST', q: 'Is the SGST column of the purchases book posted to the debit or credit of Input SGST A/c?', s: 'dr', dr: [['Jun 30', 'To Sundries as per Purchases Book', 'PB 1', PT.s]], cr: [['Jun 30', 'By Sundries as per Purchases Return Book', 'PRB 1', PRT.s]], w: 'Same as CGST: debited with the tax paid on purchases, credited with the tax on returns.' },
    { a: 'Input IGST', q: 'Is the IGST column of the purchases book posted to the debit or credit of Input IGST A/c?', s: 'dr', dr: [['Jun 30', 'To Sundries as per Purchases Book', 'PB 1', PT.i]], cr: [], w: 'Debited with the IGST paid on the inter-state purchase from Kapoor Textiles.' }
  ];
  SIM.post = {
    html: function () {
      var q = PA[S.pa] || PA[0];
      return '<details style="margin:0 0 10px"><summary class="oc-small" style="cursor:pointer">Show the purchases book and purchases return book for June 2026</summary><div class="oc-scroll">' + bookTable(PB, 'Name of supplier and details', 'Invoice no.') + '</div><div class="oc-scroll" style="margin-top:8px">' + bookTable(PRB, 'Name of supplier and details', 'Debit note') + '</div></details>' +
        '<div class="oc-ctl"><label>Ledger account</label>' + pills('pa', PA.map(function (x, i) { return [i, x.a]; }), S.pa, 'or') + '</div><div class="oc-eq" style="margin:4px 0 8px">' + esc(q.q) + '</div>' +
        '<div class="oc-ctl"><label>Your answer</label>' + pills('ps', [['dr', 'Debit side'], ['cr', 'Credit side']], S.ps) + '</div><div class="oc-out" id="o-po"></div><div class="oc-scroll" id="o-pl"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'pa') S.ps = ''; },
    update: function () {
      var o = $('#o-po'), l = $('#o-pl'); if (!o || !l) return; var q = PA[S.pa] || PA[0];
      if (!S.ps) { o.innerHTML = '<p class="oc-small" style="margin:0">Decide the side; the posted and balanced account appears after you answer.</p>'; l.innerHTML = ''; return; }
      var dB = 0, cB = 0; PA.forEach(function (x) { var d = x.dr.reduce(function (s, r) { return s + r[3]; }, 0) - x.cr.reduce(function (s, r) { return s + r[3]; }, 0); if (d > 0) dB += d; else cB -= d; });
      o.innerHTML = '<div class="' + (S.ps === q.s ? 'oc-good' : 'oc-alert') + '">' + (S.ps === q.s ? 'Right. ' : 'It is the ' + (q.s === 'dr' ? 'debit' : 'credit') + ' side. ') + esc(q.w) + '</div><p class="oc-small">All eight accounts together: debit balances ' + inr(r2(dB)) + ', credit balances ' + inr(r2(cB)) + '. They agree.</p>';
      l.innerHTML = tacc(ac(q.a), q.dr, q.cr, { bal: true, end: 'Jun 30', next: 'Jul 1' });
    }
  };

  var SIMS = [
    { id: 'which', icon: '🗂️', title: 'Which book does it go in?', desc: 'Sixteen transactions of a garment shop: choose the cash book, petty cash book, purchases, sales, returns books or journal proper.' },
    { id: 'simplecb', icon: '💵', title: 'Simple cash book builder', desc: 'Change the cash sales and the rent, watch the cash book balance, find the closing balance, and see why cash can never go below zero.' },
    { id: 'bankcb', icon: '🏦', title: 'Cash book with bank column', desc: 'Place each transaction in the cash or bank column or as a contra entry, then balance both columns, overdraft included.' },
    { id: 'petty', icon: '🪙', title: 'Petty cash imprest calculator', desc: 'Set the imprest and the month’s petty expenses: analytical book, balance, reimbursement and the posting entry.' },
    { id: 'gstbook', icon: '🧾', title: 'Purchases and sales book with GST', desc: 'Quantity, price, trade discount, freight, rate and state: the invoice working, the book row and the ledger effect.' },
    { id: 'post', icon: '📮', title: 'Posting the books to the ledger', desc: 'Decide the side for each supplier, Purchases, Purchases Return and input GST account, then see it posted and balanced.' }
  ];
  var RERENDER = ['wq', 'bt', 'pa'];

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks + '/80' : '44/80', 'marks for Unit 2'], [T.length, 'topics'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 3 put every transaction in one journal. Real businesses split that journal into special books so that work can be shared and posting is faster. This chapter is mostly formats: learn to draw each book quickly, to decide which book a transaction belongs to, and to work out trade discount and simple GST in an invoice.</p>' +
      '<ol class="oc-steps"><li><b>Which book?</b> The seven books and what goes in each. Do the “which book” lab until you get all sixteen right.</li>' +
      '<li><b>Cash books.</b> Simple cash book, then cash and bank columns with contra entries, then the petty cash book under the imprest system. Three labs.</li>' +
      '<li><b>Goods on credit.</b> Purchases and sales books with trade discount, freight and GST, then the two returns books. Use the GST book lab.</li>' +
      '<li><b>Journal proper.</b> Everything that fits no special book.</li>' +
      '<li><b>Posting.</b> Personal accounts individually, totals to the impersonal accounts. Finish with the posting lab.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Purchases and sales books: goods on credit only', 'cash goes to the cash book; assets to the journal proper'], ['Contra entry: cash ↔ bank, marked C', 'both columns, never posted'], ['Reimbursement = amount spent', 'the imprest system'], ['Net = list price − trade discount (+ freight in invoice)', 'GST is charged on this'], ['Same state: CGST + SGST; other state: IGST', 'half and half, or full rate'], ['Names daily, totals monthly', 'posting subsidiary books']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:17px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Formats that earn full marks</h3><p>Unit 2, Accounting Process, carries ' + (ANA ? ANA.unit_marks : 44) + ' of the 80 theory marks. Expect a cash book with bank column, a petty cash book, a purchases or sales book with GST, and a “record in the proper books and post” question.</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Looking ahead</span><h3 style="margin-top:8px">The bank column leads to BRS</h3><p>Chapter 5 compares the bank column of your cash book with the bank’s pass book. Chapter 6 lists the ledger balances, including those posted from these books, in the trial balance.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the ' + rich(sim.title) + ' lab</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules and formats</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Rule, format or formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td style="font-weight:600;color:var(--navy)">' + rich(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✏️ Worked example</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + rich(e[0]) + '</b></p><p style="margin-top:8px">' + rich(e[1]) + '</p>' + (e[2] ? '<div class="oc-scroll" style="margin-top:8px">' + e[2] + '</div>' : '') + '</div>'; }).join('') + '<p class="oc-small">Names and figures are made up for practice. GST rates are examples.</p>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip">How it is asked</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.ask) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var dots = function (n) { var a = []; for (var i = 0; i < n; i++) a.push('....'); return a; };
    var blankBook = function (who, ref) { return gtab(['Date', who, ref, 'L.F.', 'Net amount ₹', 'CGST ₹', 'SGST ₹', 'IGST ₹', 'Total ₹'], [dots(9)], 720); };
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every book of this chapter as a blank format, with the rules for filling it in and posting it. Practise drawing each one in under a minute.</p>' +
      '<h3 class="oc-sub">Which book for which transaction</h3><div class="oc-scroll">' + gtab(['Book', 'Records', 'Source document', 'Posting'], [['Cash book', 'all cash and bank receipts and payments', 'cash memo, receipt, pay-in-slip, cheque counterfoil', 'other accounts, opposite side; contra not posted'], ['Petty cash book', 'small routine payments', 'petty cash vouchers', 'column totals to expense accounts'], ['Purchases book', 'credit purchases of goods', 'supplier’s invoice', 'suppliers credited; Purchases and Input GST debited with totals'], ['Sales book', 'credit sales of goods', 'copy of our invoice', 'customers debited; Sales and Output GST credited with totals'], ['Purchases return book', 'goods returned to suppliers', 'debit note', 'suppliers debited; Purchases Return and Input GST credited'], ['Sales return book', 'goods returned by customers', 'credit note', 'customers credited; Sales Return and Output GST debited'], ['Journal proper', 'everything else', 'internal notes, invoices for assets', 'like any journal entry']], 680) + '</div>' +
      '<h3 class="oc-sub">Simple cash book</h3><div class="oc-scroll">' + cbook(['Cash'], [{ dt: 'Date', side: 'dr', p: '(account) ....', lf: '', a: ['....'] }, { dt: 'Date', side: 'cr', p: '(account) ....', lf: '', a: ['....'] }]) + '</div>' +
      '<h3 class="oc-sub">Cash book with cash and bank columns</h3><div class="oc-scroll">' + cbook(['Cash', 'Bank'], [{ dt: 'Date', side: 'dr', p: '(account) ....', lf: 'C', a: ['....', '....'] }, { dt: 'Date', side: 'cr', p: '(account) ....', lf: 'C', a: ['....', '....'] }]) + '</div><p class="oc-small">C in the L.F. column marks a contra entry.</p>' +
      '<h3 class="oc-sub">Analytical petty cash book</h3><div class="oc-scroll">' + gtab(['Received ₹', 'C.B.F.', 'Date', 'Particulars', 'V. No.', 'Total paid ₹', 'Postage ₹', 'Stationery ₹', 'Conveyance ₹', 'Cartage ₹', 'Sundry ₹'], [dots(11)], 860) + '</div>' +
      '<h3 class="oc-sub">Purchases, sales and returns books</h3><div class="oc-scroll">' + blankBook('Name of supplier and details', 'Invoice no.') + '</div><p class="oc-small">The sales book has “Name of customer” in the second column; the returns books have the debit note or credit note number in the third.</p>' +
      '<h3 class="oc-sub">Formulas</h3><div class="oc-scroll">' + gtab(['Formula', 'Use it when'], [['Net amount = List price × Quantity − Trade discount', 'every purchases, sales and returns book line'], ['Taxable value = Net amount + freight or packing charged in the invoice', 'GST base when the supplier charges freight'], ['CGST = SGST = Taxable value × (rate ÷ 2)', 'other party in the same state'], ['IGST = Taxable value × rate', 'other party in another state'], ['Invoice total = Taxable value + GST', 'amount debited to a customer or credited to a supplier'], ['Petty cash reimbursement = Amount spent', 'imprest system'], ['Petty cash balance = Imprest − Amount spent', 'balance c/d in the petty cash book'], ['Cash balance = Receipts − Payments (never negative)', 'balancing the cash column'], ['Bank overdraft = Payments − Receipts in the bank column', 'credit balance in the bank column']]) + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting yourself: decide, then check. Each lab shows the working. Names, firms and figures are made up for practice; GST rates are examples.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    state.sim = cur.id;
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, LC = L.chapters || {}, units = ANA.units || [], mx = Math.max.apply(null, units.map(function (u) { return u.marks; }).concat([1]));
    var html = '<h2 class="oc-sec">Exam weight: how much this chapter counts</h2><p class="oc-lead">Class 11 has no board exam: your school sets the annual paper on the CBSE course structure. The theory paper is ' + ANA.theory + ' marks (3 hours) and the project is ' + ANA.project + ' marks.</p>' +
      '<div class="oc-grid oc-g2"><div class="oc-card"><span class="oc-chip ok">' + esc(ANA.part || '') + '</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + ' of ' + ANA.theory + ' marks</div><p>' + esc(ANA.unit_name) + ' (CBSE 2025-26). This chapter is one of ' + (ANA.unit_chapters || []).length + ' chapters that share these marks.</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Project</span><div class="oc-big" style="margin-top:8px">' + ANA.project + ' marks</div><p>Done during the year and assessed by your school.</p></div></div>' +
      '<h3 class="oc-sub">📊 Theory marks by unit</h3><div class="oc-card">' + units.map(function (u) { var me = u.n === ANA.unit_n; return '<div style="margin:8px 0"><div class="oc-small" style="display:flex;justify-content:space-between;gap:8px"><span>' + (me ? '<b>' : '') + esc(u.name) + (me ? ' (this chapter)</b>' : '') + '</span><b>' + u.marks + '</b></div><div style="height:14px;background:#eee8da;border-radius:8px;overflow:hidden"><div style="height:100%;width:' + (u.marks / mx * 100) + '%;background:' + (me ? 'var(--or)' : 'var(--navy)') + '"></div></div></div>'; }).join('') + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter, and each school sets its own Class 11 paper, so the unit marks are a guide to how much this area counts, not an exact count of questions from this chapter.</p>' +
      '<h3 class="oc-sub">Chapters sharing the ' + ANA.unit_marks + ' marks of ' + esc(ANA.unit_name) + '</h3><div class="oc-grid oc-g3">' + (ANA.unit_chapters || []).map(function (c) { var url = LC['ch' + c.n], me = 'ch' + c.n === ANA.chapter; return url && !me ? '<a class="oc-card oc-tool" href="' + url + '"><h3>Chapter ' + c.n + '</h3><p>' + esc(c.title) + '</p><span class="oc-go">Open →</span></a>' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '><h3>Chapter ' + c.n + (me ? ' (you are here)' : '') + '</h3><p>' + esc(c.title) + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Question paper design (theory, ' + ANA.theory + ' marks)</h3><div class="oc-scroll">' + gtab(['Type of question', 'Marks', 'Share'], (ANA.typology || []).map(function (t) { return [esc(t.type), t.marks, t.pct + '%']; })) + '</div>' +
      '<h3 class="oc-sub">Project options (' + ANA.project + ' marks)</h3><ul class="oc-list">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p class="oc-note">The cash book with bank column from this chapter is the starting point of project option 2 (bank reconciliation), and simple GST transactions can appear in option 3.</p>' +
      '<h3 class="oc-sub">🏋️ Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where accountancy leads: CA, CMA, CS, B.Com, BBA and more.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [
    ['Name the special purpose books in the syllabus.', 'Cash book (simple, with bank column, petty cash), purchases book, sales book, purchases return book, sales return book, and the journal proper.'],
    ['What does the purchases book record?', 'Only credit purchases of goods dealt in. Cash purchases go to the cash book; assets bought on credit to the journal proper.'],
    ['Why is the cash book both a journal and a ledger?', 'Transactions are first recorded in it in date order, and it is ruled and balanced like the cash and bank accounts, so no separate cash account is kept.'],
    ['What is a contra entry?', 'An entry affecting both cash and bank, such as depositing or withdrawing cash for office use. It is marked C and not posted.'],
    ['Is withdrawing cash from the bank for personal use a contra entry?', 'No. The money leaves the business: Drawings A/c is debited through the bank column.'],
    ['Which balance can the bank column show that the cash column cannot?', 'A credit balance: a bank overdraft.'],
    ['What is the imprest system?', 'The petty cashier gets a fixed sum; at the end of the period he is reimbursed exactly what he spent, restoring the fixed sum.'],
    ['How are petty cash payments posted?', 'Column totals are debited to the expense accounts; Petty Cash A/c is credited with the total spent.'],
    ['Is trade discount shown in the purchases book?', 'Only in the details column; the amount column shows the net amount after trade discount.'],
    ['Where does freight charged in the supplier’s invoice go?', 'Added to the value of the purchase in the purchases book; GST is charged on it too.'],
    ['When is IGST charged?', 'On an inter-state supply, at the full rate. Within a state, CGST and SGST at half the rate each.'],
    ['Is input GST an asset or a liability?', 'An asset: a credit the business can set off against output tax.'],
    ['Which document goes with a purchases return?', 'A debit note sent to the supplier.'],
    ['Which document goes with a sales return?', 'A credit note sent to the customer.'],
    ['How is the sales book posted?', 'Each customer debited with the invoice total; Sales A/c credited with the net total; Output GST accounts credited with the tax totals.'],
    ['Give three transactions recorded in the journal proper.', 'Credit purchase of an asset, goods withdrawn by the owner, bad debts (also opening, closing, adjustment and rectification entries).'],
    ['In which book: owner takes goods for home use?', 'Journal proper: Drawings A/c Dr, To Purchases A/c, at cost.'],
    ['How often are personal accounts posted from the subsidiary books?', 'Individually and promptly (daily); the totals are posted periodically (monthly).']
  ];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x, i) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Card ' + (i + 1) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + rich(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter is scored almost entirely on formats. A correct figure in a wrongly ruled book loses marks; a neat format with one slip keeps most of them.</p><h3 class="oc-sub">How to score</h3><ol class="oc-steps">' +
      ['Before you start, sort the transactions: mark each one CB, PCB, PB, SB, PRB, SRB or JP in the margin of the question.', 'Draw the full format first with all column headings, including CGST, SGST and IGST columns when GST is given.', 'Work out every invoice in the details column: quantity × rate, less trade discount, add freight charged in the invoice, then tax.', 'In the cash book, mark contra entries with C on both sides and check that the cash balance is never a credit.', 'Total and balance each book; then post: names individually, totals to Purchases, Sales, returns and GST accounts.', 'Check: the total of the Total column equals Net + CGST + SGST + IGST.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' +
      ['Head each book with the firm’s name, the book’s name and the month.', 'In cash books write Dr. and Cr. at the top corners and “To” and “By” in the particulars.', 'Write Balance c/d on the last date and Balance b/d on the first date of the next month.', 'Show the invoice working (rate, discount, tax %) under the supplier’s or customer’s name.', 'Rule the totals with a double line and keep the amount columns right-aligned.', 'Write the debit or credit note number in the returns books.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip">Common traps</span><ul class="oc-list" style="margin-top:10px">' +
      ['A cash purchase or cash sale put in the purchases or sales book.', 'A credit purchase of furniture or machinery put in the purchases book.', 'GST worked on the list price before trade discount.', 'IGST charged for a party in the same state (look at the state, not the city).', 'Withdrawal from the bank for personal use treated as contra.', 'Reimbursing the full imprest instead of the amount spent.', 'Posting each line of the purchases book to Purchases A/c instead of the monthly total.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topic 1: which book. Which-book lab for all sixteen transactions; then sort twenty transactions of your own.'], ['Days 2 and 3', 'Topics 2 to 4: simple cash book, cash book with bank column and contra entries, petty cash book. The three cash labs, then one of each book on paper.'], ['Days 4 and 5', 'Topics 5 to 8: purchases, sales and returns books with trade discount, freight and GST. GST book lab with different rates and states, then two full books on paper.'], ['Days 6 and 7', 'Topics 9 and 10: journal proper and posting. Posting lab, then a mixed question: record in the proper books, post to the ledger and check that the balances agree.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],[data-act],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (d.act) { if (SIM[state.sim].act) SIM[state.sim].act(d.act); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RERENDER.indexOf(d.pill) > -1) { if (SIM[state.sim].onpill) SIM[state.sim].onpill(d.pill); return rerender(); }
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = MONEY[k] ? grp(S[k]) : S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
