/* Accountancy Studio (Class 11) · Chapter 3 · Recording of Transactions I (members).
   Topics, formats and rules, six practice labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 2 Accounting Process, 44 of 80 marks): source documents and vouchers, preparation of
   vouchers, accounting equation approach (meaning and analysis), rules of debit and credit, the journal, the ledger (format, posting from the
   journal, balancing of accounts). Subsidiary books are Chapter 4. Names, firms and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = esc;

  /* ------------------------------------------------------------------ money and table helpers */
  function grp(n) { /* Indian digit grouping: 1,25,000; keeps paise only when present */
    var neg = n < 0, r = Math.round(Math.abs(n) * 100) / 100, ip = Math.floor(r), fp = Math.round((r - ip) * 100);
    var s = String(ip), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = ',' + last;
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return (neg ? '−' : '') + rest + last + (fp ? '.' + (fp < 10 ? '0' : '') + fp : '');
  }
  function inr(n) { return (n < 0 ? '−' : '') + '₹' + grp(Math.abs(n)); }
  var R = 'style="text-align:right;white-space:nowrap"';
  var ONE = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  var TEN = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  function w2(n) { return n < 20 ? ONE[n] : TEN[Math.floor(n / 10)] + (n % 10 ? ' ' + ONE[n % 10] : ''); }
  function w3(n) { return n >= 100 ? ONE[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + w2(n % 100) : '') : w2(n); }
  function words(n) {
    n = Math.round(Math.abs(n)); if (!n) return 'Rupees Zero only';
    var c = Math.floor(n / 1e7), l = Math.floor(n / 1e5) % 100, t = Math.floor(n / 1000) % 100, h = n % 1000, p = [];
    if (c) p.push(w3(c) + ' Crore'); if (l) p.push(w2(l) + ' Lakh'); if (t) p.push(w2(t) + ' Thousand'); if (h) p.push(w3(h));
    return 'Rupees ' + p.join(' ') + ' only';
  }
  function ac(a) { return /A\/c$/.test(a) ? a : a + ' A/c'; }
  /* journal table: entries [{dt, dr:[[acct, amt]], cr:[[acct, amt]], n}], LF numbers optional */
  function jtab(E, lf, total) {
    var sd = 0, sc = 0, h = '<table class="oc-tbl" style="min-width:560px"><tr><th>Date</th><th>Particulars</th><th>L.F.</th><th ' + R + '>Debit (₹)</th><th ' + R + '>Credit (₹)</th></tr>';
    E.forEach(function (e) {
      e.dr.forEach(function (d, i) { sd += d[1]; h += '<tr><td style="white-space:nowrap">' + (i ? '' : esc(e.dt)) + '</td><td>' + esc(ac(d[0])) + ' <span style="float:right">Dr.</span></td><td>' + (lf && lf[d[0]] ? lf[d[0]] : '') + '</td><td ' + R + '>' + grp(d[1]) + '</td><td></td></tr>'; });
      e.cr.forEach(function (c) { sc += c[1]; h += '<tr><td style="border-top:0"></td><td style="border-top:0;padding-left:34px">To ' + esc(ac(c[0])) + '</td><td style="border-top:0">' + (lf && lf[c[0]] ? lf[c[0]] : '') + '</td><td style="border-top:0"></td><td ' + R.replace('style="', 'style="border-top:0;') + '>' + grp(c[1]) + '</td></tr>'; });
      if (e.n) h += '<tr><td style="border-top:0"></td><td style="border-top:0;font-style:italic;color:var(--mut)">(' + esc(e.n) + ')</td><td style="border-top:0"></td><td style="border-top:0"></td><td style="border-top:0"></td></tr>';
    });
    if (total !== false) h += '<tr><td></td><td><b>Total</b></td><td></td><td ' + R + '><b>' + grp(sd) + '</b></td><td ' + R + '><b>' + grp(sc) + '</b></td></tr>';
    return h + '</table>';
  }
  /* ledger T-account. rows [date, particulars, folio, amount]; o.bal balances with c/d and b/d */
  function tacc(title, dr, cr, o) {
    o = o || {}; dr = dr.slice(); cr = cr.slice();
    var sd = dr.reduce(function (a, r) { return a + r[3]; }, 0), sc = cr.reduce(function (a, r) { return a + r[3]; }, 0), diff = Math.round((sd - sc) * 100) / 100, bd = null;
    if (o.bal && diff > 0) { cr.push([o.end || '', 'By Balance c/d', '', diff]); bd = ['dr', [o.next || '', 'To Balance b/d', '', diff]]; }
    if (o.bal && diff < 0) { dr.push([o.end || '', 'To Balance c/d', '', -diff]); bd = ['cr', [o.next || '', 'By Balance b/d', '', -diff]]; }
    var n = Math.max(dr.length, cr.length), tot = Math.max(sd, sc), i, h = '<p style="margin:10px 0 4px;text-align:center;font-weight:700;color:var(--navy)">' + esc(title) + '</p><table class="oc-tbl" style="min-width:620px"><tr><th>Dr.<br>Date</th><th>Particulars</th><th>J.F.</th><th ' + R + '>₹</th><th style="border-left:2px solid var(--line)">Date</th><th>Particulars</th><th>J.F.</th><th ' + R + '>Cr.<br>₹</th></tr>';
    var cell = function (r, left) { return r ? '<td' + (left ? ' style="border-left:2px solid var(--line)"' : '') + (left ? '' : ' style="white-space:nowrap"') + '>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td ' + R + '>' + grp(r[3]) + '</td>' : '<td' + (left ? ' style="border-left:2px solid var(--line)"' : '') + '></td><td></td><td></td><td></td>'; };
    for (i = 0; i < n; i++) h += '<tr>' + cell(dr[i], 0) + cell(cr[i], 1) + '</tr>';
    if (o.bal) h += '<tr><td></td><td></td><td></td><td ' + R + '><b style="border-top:1px solid #14213d;border-bottom:3px double #14213d">' + grp(tot) + '</b></td><td style="border-left:2px solid var(--line)"></td><td></td><td></td><td ' + R + '><b style="border-top:1px solid #14213d;border-bottom:3px double #14213d">' + grp(tot) + '</b></td></tr>';
    if (bd) h += '<tr>' + (bd[0] === 'dr' ? cell(bd[1], 0) + cell(null, 1) : cell(null, 0) + cell(bd[1], 1)) + '</tr>';
    return h + '</table>';
  }
  function gtab(head, rows, minw) { return '<table class="oc-tbl"' + (minw ? ' style="min-width:' + minw + 'px"' : '') + '><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }

  /* ------------------------------------------------------------------ shared practice data: Meena Traders, April 2026 */
  var LJ = [
    { dt: 'Apr 1', dr: [['Cash', 200000]], cr: [['Capital', 200000]], n: 'Being business started with cash' },
    { dt: 'Apr 2', dr: [['Bank', 80000]], cr: [['Cash', 80000]], n: 'Being cash deposited into the bank' },
    { dt: 'Apr 4', dr: [['Purchases', 45000]], cr: [['Arjun Stores', 45000]], n: 'Being goods bought on credit from Arjun Stores' },
    { dt: 'Apr 8', dr: [['Kavita Traders', 30000]], cr: [['Sales', 30000]], n: 'Being goods sold on credit to Kavita Traders' },
    { dt: 'Apr 12', dr: [['Cash', 18000]], cr: [['Sales', 18000]], n: 'Being goods sold for cash' },
    { dt: 'Apr 15', dr: [['Furniture', 25000]], cr: [['Bank', 25000]], n: 'Being furniture bought and paid by cheque' },
    { dt: 'Apr 20', dr: [['Arjun Stores', 45000]], cr: [['Cash', 44000], ['Discount Received', 1000]], n: 'Being cash paid to Arjun Stores in full settlement and discount received' },
    { dt: 'Apr 25', dr: [['Bank', 30000]], cr: [['Kavita Traders', 30000]], n: 'Being a cheque received from Kavita Traders and deposited' },
    { dt: 'Apr 28', dr: [['Rent', 8000]], cr: [['Cash', 8000]], n: 'Being rent paid in cash' },
    { dt: 'Apr 30', dr: [['Drawings', 5000]], cr: [['Cash', 5000]], n: 'Being cash withdrawn by the owner for personal use' }
  ];
  var LF = {}, LACC = [];
  LJ.forEach(function (e) { e.dr.concat(e.cr).forEach(function (x) { if (!LF[x[0]]) { LACC.push(x[0]); LF[x[0]] = LACC.length; } }); });
  var LED = (function () {
    var L = {}; function add(a, side, row) { (L[a] = L[a] || { dr: [], cr: [] })[side].push(row); }
    LJ.forEach(function (e) {
      if (e.dr.length === 1) { var d = e.dr[0][0]; e.cr.forEach(function (c) { add(d, 'dr', [e.dt, 'To ' + ac(c[0]), 'J1', c[1]]); add(c[0], 'cr', [e.dt, 'By ' + ac(d), 'J1', c[1]]); }); }
      else { var c = e.cr[0][0]; e.dr.forEach(function (d) { add(d[0], 'dr', [e.dt, 'To ' + ac(c), 'J1', d[1]]); add(c, 'cr', [e.dt, 'By ' + ac(d[0]), 'J1', d[1]]); }); }
    });
    return L;
  })();
  function bal(a) { var x = LED[a]; return x.dr.reduce(function (s, r) { return s + r[3]; }, 0) - x.cr.reduce(function (s, r) { return s + r[3]; }, 0); }
  var NOMINAL = { Purchases: 1, Sales: 1, Rent: 1, 'Discount Received': 1 };
  function ledgerHtml(a, b) { return tacc(ac(a), LED[a].dr, LED[a].cr, b ? { bal: true, end: 'Apr 30', next: 'May 1' } : {}); }

  /* equation example (Ravi Stationers) shared by topics and the lab */
  var ECOL = ['Cash', 'Bank', 'Stock', 'Debtors', 'Fixed assets'], LCOL = ['Creditors', 'Loan', 'Capital'];
  var EQS = {
    ravi: { name: 'Ravi Stationers', steps: [
      { t: 'Ravi starts Ravi Stationers with cash ₹1,00,000', d: { Cash: 100000, Capital: 100000 }, why: 'an asset comes in and the owner’s claim (capital) rises by the same amount' },
      { t: 'Buys goods on credit from Leela ₹30,000', d: { Stock: 30000, Creditors: 30000 }, why: 'stock (an asset) rises and so does what the business owes (a liability)' },
      { t: 'Buys furniture for cash ₹20,000', d: { Cash: -20000, 'Fixed assets': 20000 }, why: 'one asset is exchanged for another: total assets do not change' },
      { t: 'Pays Leela ₹10,000 in cash', d: { Cash: -10000, Creditors: -10000 }, why: 'cash goes out and the liability falls: both sides fall' },
      { t: 'Takes a bank loan of ₹50,000, credited to the bank account', d: { Bank: 50000, Loan: 50000 }, why: 'bank balance (asset) and loan (liability) rise together' },
      { t: 'Sells goods costing ₹12,000 for ₹18,000 cash', d: { Cash: 18000, Stock: -12000, Capital: 6000 }, why: 'cash in ₹18,000, stock out ₹12,000; the profit of ₹6,000 belongs to the owner, so capital rises' },
      { t: 'Pays salary ₹4,000 in cash', d: { Cash: -4000, Capital: -4000 }, why: 'an expense reduces the owner’s profit, so capital falls with cash' },
      { t: 'Withdraws ₹3,000 cash for personal use', d: { Cash: -3000, Capital: -3000 }, why: 'drawings reduce capital; they are not a business expense' },
      { t: 'Sells goods costing ₹8,000 to Anil for ₹10,000 on credit', d: { Debtors: 10000, Stock: -8000, Capital: 2000 }, why: 'Anil becomes a debtor for ₹10,000, stock falls ₹8,000 and the ₹2,000 profit raises capital' }] },
    asha: { name: 'Asha Bakery', steps: [
      { t: 'Asha starts Asha Bakery with cash ₹60,000 and an oven worth ₹40,000', d: { Cash: 60000, 'Fixed assets': 40000, Capital: 100000 }, why: 'two assets come in; capital is their total' },
      { t: 'Opens a bank account by depositing ₹30,000 cash', d: { Cash: -30000, Bank: 30000 }, why: 'cash becomes bank balance: one asset for another' },
      { t: 'Buys flour and sugar (goods) for ₹15,000 by cheque', d: { Stock: 15000, Bank: -15000 }, why: 'stock up, bank down: totals unchanged' },
      { t: 'Buys goods on credit from Gupta Suppliers ₹20,000', d: { Stock: 20000, Creditors: 20000 }, why: 'asset and liability rise together' },
      { t: 'Sells goods costing ₹9,000 for ₹14,000 cash', d: { Cash: 14000, Stock: -9000, Capital: 5000 }, why: 'profit ₹5,000 raises capital' },
      { t: 'Pays the electricity bill ₹2,500 in cash', d: { Cash: -2500, Capital: -2500 }, why: 'an expense reduces capital' },
      { t: 'Receives commission ₹1,000 in cash', d: { Cash: 1000, Capital: 1000 }, why: 'an income raises capital' },
      { t: 'Pays Gupta Suppliers ₹12,000 by cheque', d: { Bank: -12000, Creditors: -12000 }, why: 'bank and creditors both fall' },
      { t: 'Asha takes goods costing ₹1,500 for home use', d: { Stock: -1500, Capital: -1500 }, why: 'drawings of goods reduce stock and capital' }] }
  };
  function eqRows(sc, upto) {
    var bal = {}, rows = []; ECOL.concat(LCOL).forEach(function (k) { bal[k] = 0; });
    sc.steps.slice(0, upto).forEach(function (s, i) { var r = { i: i + 1, t: s.t, d: s.d }; Object.keys(s.d).forEach(function (k) { bal[k] += s.d[k]; }); r.bal = JSON.parse(JSON.stringify(bal)); rows.push(r); });
    return rows;
  }
  function eqTable(sc, upto, from) {
    var rows = eqRows(sc, upto), sumA = function (b) { return ECOL.reduce(function (a, k) { return a + b[k]; }, 0); }, sumL = function (b) { return LCOL.reduce(function (a, k) { return a + b[k]; }, 0); };
    var h = '<table class="oc-tbl" style="min-width:820px"><tr><th>No.</th><th>Transaction</th>' + ECOL.map(function (k) { return '<th ' + R + '>' + k + '</th>'; }).join('') + '<th ' + R + '>= Assets</th>' + LCOL.map(function (k) { return '<th ' + R + '>' + k + '</th>'; }).join('') + '<th ' + R + '>= L + C</th></tr>';
    rows.forEach(function (r, j) {
      if (j < (from || 0)) return;
      var sg = function (v) { return v ? (v > 0 ? '+' : '−') + grp(Math.abs(v)) : ''; };
      h += '<tr><td>' + r.i + '</td><td style="min-width:200px">' + esc(r.t) + '</td>' + ECOL.map(function (k) { return '<td ' + R + '>' + sg(r.d[k] || 0) + '</td>'; }).join('') + '<td></td>' + LCOL.map(function (k) { return '<td ' + R + '>' + sg(r.d[k] || 0) + '</td>'; }).join('') + '<td></td></tr>';
      h += '<tr style="background:var(--cream)"><td></td><td><i>Balance</i></td>' + ECOL.map(function (k) { return '<td ' + R + '>' + grp(r.bal[k]) + '</td>'; }).join('') + '<td ' + R + '><b>' + grp(sumA(r.bal)) + '</b></td>' + LCOL.map(function (k) { return '<td ' + R + '>' + grp(r.bal[k]) + '</td>'; }).join('') + '<td ' + R + '><b>' + grp(sumL(r.bal)) + '</b></td></tr>';
    });
    return h + '</table>';
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'docs', icon: '🧾', name: 'Source documents: the proof behind every entry',
      idea: 'Accounting records only transactions that can be proved. The paper or electronic record made when a transaction happens is its source document: a cash memo for a cash sale, an invoice (bill) for a credit sale or purchase, a receipt when cash is paid, a pay-in-slip when money is deposited in the bank, a cheque, a debit note sent to a supplier when goods are returned, and a credit note sent to a customer who returns goods. Source documents are the first step of the accounting process: they are checked, a voucher is prepared from them, and the voucher is entered in the books. They are kept on file because auditors and tax officers can ask to see them.',
      f: [['Cash memo', 'issued by the seller for a cash sale; gives goods, quantity, rate and amount paid'],
        ['Invoice or bill', 'issued by the seller for a credit sale; the buyer records it as a credit purchase. Under GST it is a tax invoice showing GSTIN and tax'],
        ['Receipt', 'given by the person who receives cash; the payer keeps it as proof of payment'],
        ['Pay-in-slip', 'filled in when cash or cheques are deposited in the bank; the counterfoil stamped by the bank is the proof'],
        ['Cheque', 'an order to a bank to pay a stated sum; the drawer keeps the counterfoil'],
        ['Debit note', 'sent to a supplier when goods are returned to him or he is to be debited for any reason'],
        ['Credit note', 'sent to a customer when he returns goods or is to be credited for any reason']],
      ex: [['Meena Traders buys 40 chairs at ₹1,000 each from Sharma Furniture on credit, and later pays ₹10,000 in cash for repairs to the shop. Which source documents does Meena keep?', 'For the chairs: the invoice (tax invoice) from Sharma Furniture, ₹40,000. For the repairs: the receipt given by the repairer for ₹10,000 cash. Each document is the basis of a voucher and then a journal entry.',
        gtab(['Transaction', 'Source document', 'Prepared by', 'Recorded by Meena as'], [['Chairs bought on credit, ₹40,000', 'Invoice no. SF/112', 'Sharma Furniture (seller)', 'Furniture A/c Dr, Sharma Furniture Cr'], ['Repairs paid in cash, ₹10,000', 'Receipt no. 58', 'The repairer (receiver of cash)', 'Repairs A/c Dr, Cash A/c Cr']], 560)]],
      rules: [['Every entry needs a source document', 'Where no outside document exists (depreciation, a provision, a transfer between accounts), an internal note signed by an authorised person is used instead.'],
        ['The buyer’s copy of an invoice is the buyer’s purchase document', 'The same invoice is a sales document for the seller: one document, two views.'],
        ['Debit note goes out with purchases returns; credit note with sales returns', 'A debit note may also be issued for an undercharge or an overcharge correction, not only returns.']],
      hooks: [['“No paper, no entry”', 'A transaction enters the books only with proof.'], ['“I return, I debit”', 'When I return goods, I send a debit note to the supplier.']],
      mist: ['Calling a cash memo an invoice for a credit sale.', 'Mixing up the debit note (purchases returns) with the credit note (sales returns).', 'Thinking an internal transfer needs no document at all.'],
      board: 'Name the source document for a given transaction; state two features of a source document; difference between debit note and credit note.',
      ask: 'MCQ (which document), fill in the blank, 1-mark or 3-mark short answers on meaning and examples.', sim: 'voucher' },
    { id: 'voucher', icon: '📄', name: 'Vouchers: types and how to prepare one',
      idea: 'A voucher is the written proof on which an entry is made. Supporting vouchers are the source documents themselves (invoice, receipt). Accounting vouchers are prepared by the accountant from them and name the accounts to be debited and credited. Accounting vouchers are of four kinds: a debit voucher for a cash payment, a credit voucher for a cash receipt, a transfer voucher for a non-cash transaction (such as a credit purchase), and a compound (complex) voucher where several accounts are debited or credited together. Every voucher carries the firm’s name, the voucher number and date, the account(s) debited and credited, the amount in figures and in words, a narration, and the signatures of the person who prepared it and the person who authorised it.',
      f: [['Debit voucher', 'cash paid: the account receiving the benefit is debited; cash is credited'],
        ['Credit voucher', 'cash received: cash is debited; the account giving the cash is credited'],
        ['Transfer voucher', 'no cash moves: credit purchase or sale, returns, depreciation'],
        ['Compound voucher', 'one debit with several credits, several debits with one credit, or several of both'],
        ['Contents of a voucher', 'name of firm, voucher no. and date, debit and credit accounts, amount in figures and words, narration, prepared by, authorised by'],
        ['Numbering', 'vouchers are numbered serially (often a separate series for each type) and filed in date order']],
      ex: [['Prepare a debit voucher for rent of ₹12,000 paid in cash by Meena Traders on 5 April 2026.', 'The benefit is rent, so Rent A/c is debited; cash goes out, so Cash A/c is credited. Voucher number follows the debit voucher series.',
        gtab(['Field', 'Entry'], [['Name of firm', 'Meena Traders'], ['Voucher', 'Debit voucher no. 7, date 05-04-2026'], ['Debit account', 'Rent A/c'], ['Credit account', 'Cash A/c'], ['Amount', '₹12,000 (Rupees Twelve Thousand only)'], ['Narration', 'Rent for April 2026 paid in cash, receipt no. 41 attached'], ['Prepared by / Authorised by', 'Accountant / Proprietor']])],
        ['Furniture of ₹25,000 is bought from Sharma Furniture on credit. Which voucher, and what does it show?', 'No cash moves, so a transfer voucher: Debit Furniture A/c ₹25,000, Credit Sharma Furniture ₹25,000, narration “furniture bought on credit, invoice SF/118”.']],
      rules: [['Cash paid: debit voucher. Cash received: credit voucher', 'The name tells you the account entered on the voucher (debit voucher lists the account debited); cash is the other side and need not be written.'],
        ['Transfer voucher for any non-cash transaction', 'Credit purchase of an asset, goods returned, bad debts, depreciation: all transfer vouchers.'],
        ['A voucher must be authorised before it is entered', 'An unsigned voucher should not be recorded, however small the amount.']],
      hooks: [['“Debit voucher, cash leaves; credit voucher, cash comes”', 'Name the voucher by what happens to the account written on it.'], ['“No cash? Transfer”', 'Transfer vouchers carry non-cash transactions.']],
      mist: ['Using a credit voucher for a cash payment.', 'Writing the amount in figures only, without words.', 'Forgetting the narration and the authorising signature.'],
      board: 'Prepare a voucher (debit, credit or transfer) from a given transaction; list the essentials of a voucher; distinguish supporting and accounting vouchers.',
      ask: '3-mark or 4-mark practical: draw and fill a voucher. MCQ on the type of voucher. The CBSE project option 1 asks you to collect source documents and prepare vouchers.', sim: 'voucher' },
    { id: 'equation', icon: '⚖️', name: 'The accounting equation: A = L + C',
      idea: 'Everything a business owns (assets) is financed either by outsiders (liabilities) or by the owner (capital). So at every moment Assets = Liabilities + Capital. This follows from the dual aspect concept: every transaction has two effects of equal amount, so the equation always stays in balance. A transaction can raise both sides, lower both sides, or change two items on the same side (one up, one down). The equation can be rearranged to find any one unknown: Capital = Assets − Liabilities, and Liabilities = Assets − Capital.',
      f: [['Assets = Liabilities + Capital', 'the basic equation, true after every transaction'],
        ['Capital = Assets − Liabilities', 'to find the owner’s equity (net worth)'],
        ['Liabilities = Assets − Capital', 'to find outside liabilities'],
        ['Both sides rise', 'capital introduced, loan taken, credit purchase of goods or assets'],
        ['Both sides fall', 'payment to a creditor, repayment of a loan, drawings, expenses paid'],
        ['One asset up, another down', 'cash purchase of goods or furniture, cash deposited into bank, cash received from a debtor']],
      ex: [['Show the effect of these transactions on the accounting equation of Ravi Stationers: (1) started with cash ₹1,00,000; (2) bought goods on credit from Leela ₹30,000; (3) bought furniture for cash ₹20,000; (4) paid Leela ₹10,000; (5) took a bank loan of ₹50,000 into the bank account.', 'After each line Assets equal Liabilities + Capital: 1,00,000; 1,30,000; 1,30,000; 1,20,000; 1,70,000. Transaction 3 only changes two assets, so the total stays at 1,30,000.', eqTable(EQS.ravi, 5)]],
      rules: [['Every transaction keeps A = L + C true', 'If your equation does not balance, one effect is missing or entered on the wrong side.'],
        ['Capital is a liability of the business to its owner', 'In the equation it is shown separately from outside liabilities because of the business entity concept.'],
        ['Totals change only when both sides change', 'An exchange of one asset for another (or one liability for another) leaves the totals unchanged.']],
      hooks: [['“What you own = what you owe + what is yours”', 'Assets = Liabilities + Capital.'], ['“Two effects, equal amounts”', 'Dual aspect keeps the equation balanced.']],
      mist: ['Treating a cash purchase of goods as raising both sides.', 'Forgetting the asset that came in when capital is brought as goods or furniture.', 'Adding capital to assets instead of to liabilities.'],
      board: 'Prepare an accounting equation for 5 to 8 transactions showing the balance after each; find capital or liabilities from given assets.',
      ask: 'Numerical (3 to 6 marks) in the table format; MCQ asking which transaction does not change the total; assertion-reason on the dual aspect concept.', sim: 'equation' },
    { id: 'eqanalysis', icon: '📈', name: 'Equation analysis with revenue, expenses and drawings',
      idea: 'Profit belongs to the owner, so revenue raises capital and expenses lower it. Drawings (cash or goods taken by the owner for personal use) also lower capital. The extended form is Assets = Liabilities + Capital + Revenue − Expenses − Drawings, which collapses back to A = L + C once revenue and expenses are closed to capital. When goods are sold at a profit, two things happen: stock goes down at cost, and cash or debtors go up at selling price; the difference is profit, added to capital.',
      f: [['A = L + C + R − E − D', 'extended equation: revenue (R), expenses (E), drawings (D)'],
        ['Closing capital = Opening capital + Additional capital + Profit − Drawings', 'capital at the end of the period'],
        ['Profit on sale = Selling price − Cost of goods sold', 'added to capital when goods are sold'],
        ['Expense paid', 'cash (asset) down, capital down'],
        ['Income received', 'cash (asset) up, capital up'],
        ['Outstanding expense', 'liability up, capital down; no cash moves']],
      ex: [['Continue Ravi Stationers (assets ₹1,70,000 = creditors 20,000 + loan 50,000 + capital 1,00,000): (6) sold goods costing ₹12,000 for ₹18,000 cash; (7) paid salary ₹4,000; (8) withdrew ₹3,000 for personal use; (9) sold goods costing ₹8,000 to Anil for ₹10,000 on credit.', 'Capital moves from 1,00,000 to 1,06,000, 1,02,000, 99,000 and 1,01,000. Final position: cash 81,000 + bank 50,000 + stock 10,000 + debtors 10,000 + furniture 20,000 = ₹1,71,000 = creditors 20,000 + loan 50,000 + capital 1,01,000.', eqTable(EQS.ravi, 9, 5)]],
      rules: [['Revenue and gains increase capital; expenses and losses decrease it', 'Receipts that are not income (a loan, capital brought in, cash from a debtor) do not change profit.'],
        ['Drawings reduce capital but are not an expense', 'They never appear in the profit and loss account.'],
        ['On a sale, stock falls by cost, not by selling price', 'If the question gives no cost, sales are recorded at selling price and the profit effect is through capital in full only when told.']],
      hooks: [['“Profit is the owner’s”', 'Revenue up, capital up; expense up, capital down.'], ['“Sale = two prices”', 'Stock out at cost, cash in at selling price, profit to capital.']],
      mist: ['Reducing stock by the selling price.', 'Treating drawings as an expense in the profit calculation.', 'Showing a loan received as income.'],
      board: 'Accounting equation with profit on sale, expenses, outstanding items and drawings; prepare the balance sheet from the final equation.',
      ask: '4-mark or 6-mark equation table; short answers on “does every transaction affect both sides?”.', sim: 'equation' },
    { id: 'rules', icon: '➕', name: 'Rules of debit and credit: the modern (accounting equation) approach',
      idea: 'Each account has two sides: the left side is debit (Dr) and the right side is credit (Cr). Under the modern approach accounts are grouped into five types, and the rule follows from the equation: items on the left of A = L + C (assets) and things that reduce capital (expenses, losses, drawings) increase on the debit side; items on the right (liabilities, capital) and things that add to capital (revenue, gains) increase on the credit side. A decrease is always recorded on the opposite side.',
      f: [['Assets', 'increase: Debit · decrease: Credit'],
        ['Expenses and losses', 'increase: Debit · decrease: Credit'],
        ['Drawings', 'increase: Debit (they reduce capital)'],
        ['Liabilities', 'increase: Credit · decrease: Debit'],
        ['Capital', 'increase: Credit · decrease: Debit'],
        ['Revenue and gains', 'increase: Credit · decrease: Debit'],
        ['Total debits = Total credits', 'true for every entry, because of the dual aspect']],
      ex: [['Analyse with the modern rules: (a) machinery bought by cheque ₹60,000; (b) commission received in cash ₹2,500; (c) wages paid ₹3,000; (d) owner brings additional capital ₹25,000 into the bank; (e) loan of ₹10,000 repaid by cheque.', 'Find the two accounts, their type, and whether each increases or decreases.',
        gtab(['', 'Accounts affected', 'Type and change', 'Debit', 'Credit'], [['(a)', 'Machinery, Bank', 'Asset up; asset down', 'Machinery A/c ₹60,000', 'Bank A/c ₹60,000'], ['(b)', 'Cash, Commission received', 'Asset up; revenue up', 'Cash A/c ₹2,500', 'Commission Received A/c ₹2,500'], ['(c)', 'Wages, Cash', 'Expense up; asset down', 'Wages A/c ₹3,000', 'Cash A/c ₹3,000'], ['(d)', 'Bank, Capital', 'Asset up; capital up', 'Bank A/c ₹25,000', 'Capital A/c ₹25,000'], ['(e)', 'Loan, Bank', 'Liability down; asset down', 'Loan A/c ₹10,000', 'Bank A/c ₹10,000']], 640)]],
      rules: [['Asset, expense, drawings: debit to increase', 'An asset that is sold or lost is credited, even if the sale is at a profit.'],
        ['Liability, capital, revenue: credit to increase', 'Income received in advance is a liability, not revenue, until it is earned.'],
        ['Debit and credit are just left and right', 'Debit does not mean “bad” and credit does not mean “good”: a bank’s credit to your account is its liability.']],
      hooks: [['“DEAD CLIC”', 'Debit: Expenses, Assets, Drawings. Credit: Liabilities, Income, Capital.'], ['“Left of the equation, left side”', 'Assets sit on the left of A = L + C and increase on the left (debit) side.']],
      mist: ['Crediting an asset when it increases.', 'Treating drawings as an expense of the business.', 'Deciding debit and credit from cash alone without naming the second account.'],
      board: 'State the rules of debit and credit for the five types of accounts; analyse transactions into debit and credit; MCQ on the side for a given increase or decrease.',
      ask: 'MCQ and assertion-reason (for example: “Drawings are debited because they reduce capital”); 3-mark analysis tables.', sim: 'drcr' },
    { id: 'golden', icon: '🏅', name: 'Traditional (golden) rules: personal, real and nominal accounts',
      idea: 'The older British approach groups accounts into three kinds and gives a rule for each. Personal accounts are accounts of persons: natural persons (Mohan, Kavita), artificial persons recognised by law (a bank, a company, a club), and representative personal accounts that stand for a person (outstanding salary stands for the employees; prepaid insurance for the insurer). The owner’s capital and drawings accounts are personal accounts. Real accounts are accounts of things and property: tangible (cash, stock, furniture, machinery) and intangible (goodwill, patents, trademarks). Nominal accounts are accounts of expenses, losses, incomes and gains (rent, wages, commission received). Both approaches give the same debit and credit for every transaction.',
      f: [['Personal account', 'Debit the receiver, Credit the giver'],
        ['Real account', 'Debit what comes in, Credit what goes out'],
        ['Nominal account', 'Debit all expenses and losses, Credit all incomes and gains'],
        ['Natural personal', 'individuals: Mohan, Kavita, Leela'],
        ['Artificial personal', 'legal persons: a bank, a company, a club, an insurance company'],
        ['Representative personal', 'outstanding expenses, prepaid expenses, accrued income, income received in advance']],
      ex: [['Classify and state the golden rule for: Cash, Goodwill, Arjun Stores Ltd, Outstanding salary, Rent paid, Interest received, Capital.', 'Name the type first, then apply its rule.',
        gtab(['Account', 'Traditional type', 'Modern type', 'Rule'], [['Cash', 'Real (tangible)', 'Asset', 'Dr what comes in, Cr what goes out'], ['Goodwill', 'Real (intangible)', 'Asset', 'Dr what comes in, Cr what goes out'], ['Arjun Stores Ltd', 'Personal (artificial)', 'Liability (creditor)', 'Dr the receiver, Cr the giver'], ['Outstanding salary', 'Personal (representative)', 'Liability', 'Dr the receiver, Cr the giver'], ['Rent paid', 'Nominal', 'Expense', 'Dr all expenses and losses'], ['Interest received', 'Nominal', 'Revenue', 'Cr all incomes and gains'], ['Capital', 'Personal (the owner)', 'Capital', 'Dr the receiver, Cr the giver']], 600)]],
      rules: [['Bank account is personal, not real', 'Cash is real, but the bank is an artificial person, so its account follows “receiver and giver”.'],
        ['Capital and drawings are the owner’s personal accounts', 'Some books call capital a representative personal account; either way the personal rule applies.'],
        ['Both approaches must give the same entry', 'If they disagree, one account has been put in the wrong type.']],
      hooks: [['“Personal: receiver Dr, giver Cr”', 'Think of who receives and who gives.'], ['“Real: comes in Dr, goes out Cr”', 'Things move in and out.'], ['“Nominal: expenses Dr, incomes Cr”', 'Losses debit, gains credit.']],
      mist: ['Calling the bank account a real account.', 'Calling prepaid insurance a nominal account (it is representative personal).', 'Classifying goodwill as nominal because it cannot be touched (it is real, intangible).'],
      board: 'Classify accounts into personal (three kinds), real (two kinds) and nominal; state the golden rules; journalise using the traditional rules.',
      ask: 'MCQ and matching (account to type); 3-mark classification tables; assertion-reason on bank and capital accounts.', sim: 'classify' },
    { id: 'journal', icon: '📓', name: 'The journal: book of original entry',
      idea: 'The journal records every transaction in date order, as soon as it happens, before anything is posted to the ledger. It is the book of original (prime) entry. Recording in the journal is called journalising. Each entry has the date, the account debited (with “Dr.” at the end), the account credited on the next line starting with “To”, the amounts in the debit and credit columns, and a short narration in brackets starting with “Being”. The L.F. (ledger folio) column is filled in later with the page of the ledger account when the entry is posted. Each page is totalled and carried forward, and the debit and credit totals always agree.',
      f: [['Columns', 'Date · Particulars · L.F. · Debit amount (₹) · Credit amount (₹)'],
        ['Debit line', 'Name of account A/c ........ Dr. (amount in the debit column)'],
        ['Credit line', 'To name of account A/c (indented, amount in the credit column)'],
        ['Narration', '(Being ...) a short explanation under each entry'],
        ['Steps', 'identify the two accounts, classify each, apply the rule, write debit first and credit next, add the narration'],
        ['Page totals', 'Total c/f at the foot of a page, Total b/f at the top of the next']],
      ex: [['Journalise the April 2026 transactions of Meena Traders: Apr 1 started business with cash ₹2,00,000; Apr 2 deposited ₹80,000 in the bank; Apr 4 bought goods on credit from Arjun Stores ₹45,000; Apr 8 sold goods on credit to Kavita Traders ₹30,000; Apr 12 cash sales ₹18,000; Apr 15 bought furniture by cheque ₹25,000; Apr 20 paid Arjun Stores ₹44,000 in full settlement; Apr 25 received a cheque of ₹30,000 from Kavita Traders and deposited it; Apr 28 paid rent ₹8,000; Apr 30 withdrew ₹5,000 for personal use.', 'Ten entries, one of them compound (Apr 20). Debit total = credit total = ₹4,86,000. The L.F. numbers are the ledger pages used in the posting topic.', jtab(LJ, LF)]],
      rules: [['Goods bought for resale are debited to Purchases A/c, not Goods A/c', 'An asset bought for use in the business (furniture, a computer) is debited to that asset account, never to Purchases.'],
        ['Goods sold are credited to Sales A/c', 'Sale of an old asset is credited to the asset account, not to Sales.'],
        ['Cheques received and deposited the same day go to Bank A/c', 'If the question says “received a cheque” without depositing, some books debit Cash A/c (cheque in hand); follow the question’s words.']],
      hooks: [['“Dr first, To next, Being last”', 'The order of the three lines of an entry.'], ['“L.F. waits for the ledger”', 'Leave the ledger folio blank until posting.']],
      mist: ['Writing “To” before the debit account or “Dr.” after the credit account.', 'Debiting Purchases for furniture bought for office use.', 'Leaving out narrations, which costs marks in school exams.'],
      board: 'Journalise 6 to 10 transactions with narrations; draw the journal format; state the advantages of the journal.',
      ask: 'The most common practical question: 4 to 6 marks for a set of journal entries, often followed by posting to the ledger.', sim: 'jbuild' },
    { id: 'compound', icon: '🧩', name: 'Compound entries, discounts, goods lost or withdrawn, and simple GST',
      idea: 'A compound entry debits or credits more than one account in one entry, when several transactions happen on the same date with a common account, or when one transaction touches three accounts. Settling an account for less than the amount due creates a cash discount: discount allowed (a loss, debited) or discount received (a gain, credited). Trade discount is never entered: record the net amount. Goods taken by the owner, given as free samples or lost by fire leave the business at cost, so Purchases A/c is credited. When GST applies to a purchase or sale, the tax is entered in separate accounts: Input CGST and Input SGST (or Input IGST) on purchases, Output CGST and Output SGST (or Output IGST) on sales.',
      f: [['Cash discount on payment', 'Creditor Dr (full amount) · To Cash · To Discount Received'],
        ['Cash discount on receipt', 'Cash Dr · Discount Allowed Dr · To Debtor (full amount)'],
        ['Goods for personal use', 'Drawings Dr · To Purchases (at cost)'],
        ['Free samples', 'Advertisement Dr · To Purchases (at cost)'],
        ['Goods lost by fire, claim admitted', 'Loss by Fire Dr (uninsured part) · Insurance Co. Dr (claim) · To Purchases'],
        ['Purchase with GST (same state)', 'Purchases Dr · Input CGST Dr · Input SGST Dr · To Supplier or Cash'],
        ['Sale with GST (other state)', 'Customer or Cash Dr · To Sales · To Output IGST']],
      ex: [['Journalise for Meena Traders (GST rates are examples): (a) Goods costing ₹3,000 taken home by the owner; (b) goods costing ₹2,000 given as free samples; (c) goods costing ₹10,000 destroyed by fire, insurance company admitted a claim of ₹7,000; (d) bought goods for ₹20,000 from Ravi Bros (same state) on credit, CGST 9% and SGST 9%; (e) received ₹29,000 from Kavita Traders in full settlement of ₹29,500.', '(c) splits the ₹10,000 between the claim (₹7,000, an amount due from the insurer) and the loss (₹3,000). In (d) GST = 18% of ₹20,000 = ₹3,600, split equally. In (e) the ₹500 not received is discount allowed.',
        jtab([{ dt: '(a)', dr: [['Drawings', 3000]], cr: [['Purchases', 3000]], n: 'Being goods withdrawn by the owner for personal use' },
          { dt: '(b)', dr: [['Advertisement', 2000]], cr: [['Purchases', 2000]], n: 'Being goods distributed as free samples' },
          { dt: '(c)', dr: [['Loss by Fire', 3000], ['Insurance Company', 7000]], cr: [['Purchases', 10000]], n: 'Being goods destroyed by fire and claim admitted by the insurer' },
          { dt: '(d)', dr: [['Purchases', 20000], ['Input CGST', 1800], ['Input SGST', 1800]], cr: [['Ravi Bros', 23600]], n: 'Being goods bought on credit with CGST and SGST at 9% each' },
          { dt: '(e)', dr: [['Cash', 29000], ['Discount Allowed', 500]], cr: [['Kavita Traders', 29500]], n: 'Being cash received in full settlement and discount allowed' }])]],
      rules: [['Trade discount is never recorded; cash discount always is', 'GST is charged on the price after trade discount, so take trade discount off first.'],
        ['Goods leaving without a sale are credited to Purchases at cost', 'If the question gives a selling price for goods withdrawn, still use cost.'],
        ['Same state: CGST + SGST (half each); another state: IGST (full rate)', 'Input tax on purchases is an asset (a claim on the government); output tax on sales is a liability.']],
      hooks: [['“Trade discount: forget it; cash discount: enter it”', 'Only the discount for prompt payment reaches the books.'], ['“Goods go out at cost”', 'Drawings, samples, fire: credit Purchases at cost.']],
      mist: ['Recording trade discount in a separate account.', 'Debiting the whole fire loss to Loss by Fire when part of it is a claim.', 'Using IGST for a supplier in the same state.'],
      board: 'Compound entries, discount allowed and received, goods withdrawn or lost, and journal entries with CGST, SGST or IGST.',
      ask: '3 to 4-mark journal questions; MCQ on which account is credited when goods are given away; numerical GST calculation.', sim: 'jbuild' },
    { id: 'ledger', icon: '📒', name: 'The ledger: format and use',
      idea: 'The ledger is the principal book of accounts: it collects every transaction of one account on one page, so you can see its balance. Each account has a debit side (left) and a credit side (right) with four columns on each side: date, particulars, journal folio (J.F.) and amount. This is the T-format. A running balance format with columns for debit, credit and the balance after every entry is used in computers and bank statements. The ledger has an index of accounts with page numbers. Journal and ledger work together: the journal shows the full entry in date order, the ledger shows the effect on each account.',
      f: [['T-format', 'Dr. Date · Particulars · J.F. · Amount ║ Date · Particulars · J.F. · Amount Cr.'],
        ['Running balance format', 'Date · Particulars · J.F. · Debit · Credit · Balance · Dr/Cr'],
        ['J.F. in the ledger', 'page of the journal the entry came from'],
        ['L.F. in the journal', 'page of the ledger account the entry was posted to'],
        ['Journal and ledger', 'journal: book of original entry, chronological. Ledger: book of final entry, analytical (account-wise)']],
      ex: [['Show Bank A/c of Meena Traders in the running balance format.', 'The balance after each entry: 80,000 Dr; 55,000 Dr; 85,000 Dr.',
        gtab(['Date', 'Particulars', 'J.F.', 'Debit (₹)', 'Credit (₹)', 'Balance (₹)', 'Dr/Cr'], [['Apr 2', 'Cash A/c', 'J1', '80,000', '', '80,000', 'Dr'], ['Apr 15', 'Furniture A/c', 'J1', '', '25,000', '55,000', 'Dr'], ['Apr 25', 'Kavita Traders A/c', 'J1', '30,000', '', '85,000', 'Dr']], 560)]],
      rules: [['One account, one page', 'A large business keeps separate debtors’ and creditors’ ledgers, but the rule still holds.'],
        ['The ledger is the book of final entry; the journal is the book of original entry', 'Totals of special books (Chapter 4) are also posted to the ledger.'],
        ['The ledger shows balances; the journal does not', 'That is why a trial balance is drawn from the ledger.']],
      hooks: [['“Journal is the diary, ledger is the file”', 'Date order in one, account by account in the other.'], ['“J.F. in the ledger, L.F. in the journal”', 'Each book points to the other.']],
      mist: ['Drawing a ledger account without the Dr. and Cr. headings.', 'Confusing J.F. and L.F.', 'Opening two pages for the same account.'],
      board: 'Draw the ledger format; distinguish journal and ledger (4 points); state the utility of the ledger.',
      ask: 'Short answers (3 marks) on difference; formats as part of practical questions.', sim: 'ledger' },
    { id: 'posting', icon: '📮', name: 'Posting from the journal to the ledger',
      idea: 'Posting is transferring each journal entry to the ledger accounts it names. For the account debited in the journal, write on its debit side the date, “To” and the name of the account credited, the J.F. and the amount. For the account credited, write on its credit side the date, “By” and the name of the account debited, the J.F. and the amount. So the particulars column always names the other account. In a compound entry each account gets one line per opposite account. Then write the ledger page in the L.F. column of the journal.',
      f: [['Debit side', 'Date · To (account credited in the journal) · J.F. · amount'],
        ['Credit side', 'Date · By (account debited in the journal) · J.F. · amount'],
        ['Compound entry', 'the single account on one side is posted once for each account on the other side'],
        ['After posting', 'enter the ledger folio in the L.F. column of the journal']],
      ex: [['Post the Meena Traders journal to Cash A/c, Sales A/c and Arjun Stores A/c (before balancing).', 'Cash is debited on Apr 1 and 12 (“To Capital”, “To Sales”) and credited four times (“By Bank”, “By Arjun Stores”, “By Rent”, “By Drawings”). Sales is credited from two entries. Arjun Stores is credited on Apr 4 and debited on Apr 20 in two lines, because that entry credits both Cash and Discount Received.',
        ledgerHtml('Cash', false) + ledgerHtml('Sales', false) + ledgerHtml('Arjun Stores', false)]],
      rules: [['“To” on the debit side, “By” on the credit side', 'Many teachers accept the particulars without To and By; follow your school’s practice but be consistent.'],
        ['Particulars name the other account, never the same account', 'In a compound entry the other side may have two or three names: post each separately.'],
        ['Post every entry to two or more accounts', 'An entry posted to only one account makes the trial balance disagree.']],
      hooks: [['“To on the left, By on the right”', 'Debit side lines start with To; credit side lines start with By.'], ['“Name the partner”', 'The particulars column always names the other account.']],
      mist: ['Writing the account’s own name in its particulars.', 'Posting a credit to the debit side.', 'Posting a compound entry as one total line in the single account.'],
      board: 'Journalise and post to the ledger (6 marks is common); post a given journal to named accounts.',
      ask: '4 to 6-mark practical; MCQ on what is written in the particulars column.', sim: 'ledger' },
    { id: 'balancing', icon: '🧮', name: 'Balancing accounts: c/d and b/d',
      idea: 'At the end of a period each account is balanced. Total both sides; write the difference on the smaller side as “Balance c/d” (carried down) so both totals become equal; rule off the totals; then bring the difference down on the opposite side at the start of the next period as “Balance b/d” (brought down). A debit balance means the debit side was larger (assets, expenses, drawings); a credit balance means the credit side was larger (liabilities, capital, incomes). If both sides are equal, the account is closed with no balance. Asset, liability and capital accounts are carried forward; expense and income accounts are closed at the year end by transfer to the trading or profit and loss account.',
      f: [['Balance = larger side total − smaller side total', 'written on the smaller side as Balance c/d'],
        ['Debit balance', 'debit side larger: assets, expenses, losses, drawings'],
        ['Credit balance', 'credit side larger: liabilities, capital, revenue, gains'],
        ['Balance c/d (last day)', 'on the smaller side, to make the totals equal'],
        ['Balance b/d (first day of next period)', 'on the opposite side, the larger side'],
        ['Nominal accounts at the year end', 'transferred to the trading or profit and loss account, not carried down']],
      ex: [['Balance the Cash A/c, Bank A/c and Arjun Stores A/c of Meena Traders on 30 April 2026.', 'Cash: debit 2,18,000, credit 1,37,000, so Balance c/d 81,000 on the credit side and b/d on the debit side on May 1. Bank: 1,10,000 against 25,000, balance 85,000 Dr. Arjun Stores: 45,000 on each side, so the account is closed with no balance.',
        ledgerHtml('Cash', true) + ledgerHtml('Bank', true) + ledgerHtml('Arjun Stores', true)],
        ['Check: list every balance of Meena Traders on 30 April. Do the debit and credit balances agree?', 'Debit: Cash 81,000 + Bank 85,000 + Purchases 45,000 + Furniture 25,000 + Rent 8,000 + Drawings 5,000 = ₹2,49,000. Credit: Capital 2,00,000 + Sales 48,000 + Discount received 1,000 = ₹2,49,000. They agree: this list is the trial balance of Chapter 6.']],
      rules: [['Cash account can never have a credit balance', 'You cannot pay out more cash than you have. A bank account can: a credit balance in the bank account is an overdraft.'],
        ['Balance c/d goes on the smaller side', 'Students often write it on the larger side, which doubles the difference instead of removing it.'],
        ['Totals on both sides are written on the same line', 'Even when one side has fewer entries, the totals line up.']],
      hooks: [['“c/d on the short side, b/d on the long side”', 'Carried down where it is short, brought down where it was long.'], ['“Debit balance, debit nature”', 'Assets and expenses end with debit balances.']],
      mist: ['Writing Balance b/d on the same side as Balance c/d.', 'A credit balance in the Cash account.', 'Carrying down the balance of Rent A/c at the year end instead of transferring it.'],
      board: 'Post and balance accounts (6 marks); state the nature of balances; explain c/d and b/d.',
      ask: 'Practical question with posting and balancing; MCQ on which account can or cannot show a credit balance.', sim: 'ledger' }
  ];

  /* ------------------------------------------------------------------ labs */
  var S = { sc: 'ravi', eqs: 5, eqp: '', dq: 0, dd: -1, dc: -1, cq: 0, cm: '', ct: '', jq: 0, ja: -1, la: 'Cash', lb: '', vq: 0, vt: '', va: 12000 };
  var state = { tab: 'start', topic: 'docs', sim: 'equation' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + (unit === '₹' ? grp(S[k]) : S[k]) + '</b>' + (unit && unit !== '₹' ? unit : '') + '</label>'; }
  function act(name, label) { return '<button type="button" class="oc-btn ghost" data-act="' + name + '" style="padding:8px 14px">' + label + '</button>'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};
  var MADEUP = '<p class="oc-small">Names, firms and figures are made up for practice.</p>';

  /* 1 · accounting equation tracker */
  SIM.equation = {
    html: function () {
      var sc = EQS[S.sc] || EQS.ravi;
      return '<div class="oc-ctl"><label>Business</label>' + pills('sc', [['ravi', 'Ravi Stationers'], ['asha', 'Asha Bakery']], S.sc, 'or') + '</div>' +
        slider('eqs', 'transactions recorded so far', 1, sc.steps.length, 1) +
        '<div class="oc-btns" style="margin:4px 0 8px">' + act('prev', '← Previous') + act('next', 'Next transaction →') + act('reset', 'Start again') + '</div>' +
        '<div class="oc-ctl"><label>Predict the latest transaction</label>' + pills('eqp', [['up', 'Both sides rise'], ['down', 'Both sides fall'], ['swap', 'One item up, one down (totals unchanged)']], S.eqp) + '</div>' +
        '<div class="oc-out" id="o-eq"></div>' + MADEUP;
    },
    act: function (a) { var n = (EQS[S.sc] || EQS.ravi).steps.length; S.eqs = a === 'reset' ? 1 : Math.max(1, Math.min(n, S.eqs + (a === 'next' ? 1 : -1))); S.eqp = ''; rerender(); },
    onpill: function (k) { if (k === 'sc') { S.eqs = 1; S.eqp = ''; } },
    update: function () {
      var o = $('#o-eq'); if (!o) return;
      var sc = EQS[S.sc] || EQS.ravi, n = Math.max(1, Math.min(sc.steps.length, S.eqs)), st = sc.steps[n - 1], rows = eqRows(sc, n), b = rows[rows.length - 1].bal;
      var A = ECOL.reduce(function (s, k) { return s + b[k]; }, 0), L = LCOL.reduce(function (s, k) { return s + b[k]; }, 0);
      var dA = ECOL.reduce(function (s, k) { return s + (st.d[k] || 0); }, 0), kind = dA > 0 ? 'up' : dA < 0 ? 'down' : 'swap', names = { up: 'both sides rise', down: 'both sides fall', swap: 'one item up and one down, totals unchanged' };
      var bar = function (lab, parts, tot, col) { return '<div style="margin:6px 0"><div class="oc-small" style="margin-bottom:3px"><b>' + lab + ': ' + inr(tot) + '</b></div><div style="display:flex;height:22px;border-radius:8px;overflow:hidden;border:1px solid var(--line);background:#fff">' + parts.filter(function (p) { return p[1] > 0; }).map(function (p, i) { return '<div title="' + p[0] + '" style="width:' + (p[1] / Math.max(A, L, 1) * 100) + '%;background:' + col[i % col.length] + ';color:#fff;font-size:10.5px;line-height:22px;padding-left:4px;white-space:nowrap;overflow:hidden">' + p[0] + '</div>'; }).join('') + '</div></div>'; };
      o.innerHTML = '<div class="oc-eq">Transaction ' + n + ' of ' + sc.steps.length + ': ' + esc(st.t) + '</div>' +
        '<p style="margin:6px 0">Effect: ' + Object.keys(st.d).map(function (k) { return k + ' ' + (st.d[k] > 0 ? '+' : '−') + inr(Math.abs(st.d[k])); }).join(', ') + '. Why: ' + esc(st.why) + '.</p>' +
        (S.eqp ? (S.eqp === kind ? '<div class="oc-good">Your prediction is right: ' + names[kind] + '.</div>' : '<div class="oc-alert">Not this time: here ' + names[kind] + '. Look at which items change and on which side of the equation they sit.</div>') : '<p class="oc-small">Pick a prediction above before reading the effect, then check.</p>') +
        bar('Assets', ECOL.map(function (k) { return [k, b[k]]; }), A, ['#1e3a8a', '#2563eb', '#e07b00', '#0f766e', '#7c3aed']) +
        bar('Liabilities + Capital', LCOL.map(function (k) { return [k, b[k]]; }), L, ['#b45309', '#c2410c', '#1a8f5a']) +
        '<div class="' + (A === L ? 'oc-good' : 'oc-alert') + '">Assets ' + inr(A) + ' = Liabilities ' + inr(b.Creditors + b.Loan) + ' + Capital ' + inr(b.Capital) + (A === L ? ': balanced.' : ': not balanced.') + '</div>' +
        '<div class="oc-scroll" style="margin-top:10px">' + eqTable(sc, n) + '</div>';
    }
  };

  /* 2 · debit or credit picker */
  var DQ = [
    { t: 'Meena starts the business with cash ₹2,00,000.', o: ['Cash A/c', 'Capital A/c', 'Bank A/c', 'Drawings A/c'], d: 0, c: 1, m: 'Cash is an asset and rises: debit. Capital rises: credit.', g: 'Cash is real and comes in: debit. Capital is the owner’s personal account and the owner gives: credit.' },
    { t: 'Bought goods for cash ₹15,000.', o: ['Purchases A/c', 'Cash A/c', 'Sales A/c', 'Capital A/c'], d: 0, c: 1, m: 'Purchases is an expense (cost of goods) and rises: debit. Cash, an asset, falls: credit.', g: 'Goods come in (Purchases, real or nominal by book): debit. Cash goes out: credit.' },
    { t: 'Sold goods on credit to Kavita Traders ₹30,000.', o: ['Kavita Traders A/c', 'Sales A/c', 'Cash A/c', 'Purchases A/c'], d: 0, c: 1, m: 'Kavita becomes a debtor, an asset that rises: debit. Sales is revenue: credit.', g: 'Kavita receives the goods: debit the receiver. Goods go out (Sales): credit.' },
    { t: 'Paid rent ₹8,000 by cheque.', o: ['Rent A/c', 'Bank A/c', 'Cash A/c', 'Landlord A/c'], d: 0, c: 1, m: 'Rent is an expense: debit. Bank balance, an asset, falls: credit.', g: 'Rent is nominal, an expense: debit. The bank gives the money (personal): credit. Cash is not touched when you pay by cheque.' },
    { t: 'Received commission ₹2,000 in cash.', o: ['Cash A/c', 'Commission Received A/c', 'Capital A/c', 'Bank A/c'], d: 0, c: 1, m: 'Cash rises: debit. Commission is revenue: credit.', g: 'Cash comes in: debit. Commission is an income (nominal): credit.' },
    { t: 'Bought furniture on credit from Sharma Furniture ₹25,000.', o: ['Furniture A/c', 'Sharma Furniture A/c', 'Purchases A/c', 'Cash A/c'], d: 0, c: 1, m: 'Furniture, an asset, rises: debit. Sharma Furniture becomes a creditor (liability): credit.', g: 'Furniture comes in (real): debit. Sharma Furniture gives (personal): credit. Not Purchases: furniture is not bought for resale.' },
    { t: 'The owner withdrew cash ₹5,000 for personal use.', o: ['Drawings A/c', 'Cash A/c', 'Capital A/c', 'Salary A/c'], d: 0, c: 1, m: 'Drawings rise and reduce capital: debit. Cash falls: credit.', g: 'The owner receives (Drawings, personal): debit. Cash goes out: credit.' },
    { t: 'Took a loan of ₹1,00,000 from City Bank, credited to the business bank account.', o: ['Bank A/c', 'Loan from City Bank A/c', 'Capital A/c', 'Cash A/c'], d: 0, c: 1, m: 'Bank balance rises: debit. The loan, a liability, rises: credit.', g: 'Our bank account receives: debit. The lender gives: credit.' },
    { t: 'Paid Arjun Stores ₹20,000 in cash.', o: ['Arjun Stores A/c', 'Cash A/c', 'Purchases A/c', 'Bank A/c'], d: 0, c: 1, m: 'The creditor (liability) falls: debit. Cash falls: credit.', g: 'Arjun Stores receives: debit. Cash goes out: credit.' },
    { t: 'Deposited cash ₹40,000 into the bank.', o: ['Bank A/c', 'Cash A/c', 'Capital A/c', 'Drawings A/c'], d: 0, c: 1, m: 'Bank rises, cash falls: both assets.', g: 'The bank receives: debit. Cash goes out: credit.' },
    { t: 'Paid salaries ₹12,000 in cash.', o: ['Salaries A/c', 'Cash A/c', 'Employees A/c', 'Capital A/c'], d: 0, c: 1, m: 'Salaries are an expense: debit. Cash falls: credit.', g: 'Salaries are nominal, an expense: debit. Cash goes out: credit.' },
    { t: 'Received ₹30,000 cash from Kavita Traders.', o: ['Cash A/c', 'Kavita Traders A/c', 'Sales A/c', 'Capital A/c'], d: 0, c: 1, m: 'Cash rises: debit. The debtor (asset) falls: credit. Not Sales: the sale was recorded when the goods went out.', g: 'Cash comes in: debit. Kavita gives: credit.' }
  ];
  /* show options in a shuffled but fixed order so the answer is not always first */
  var ORD = [[1, 0, 3, 2], [2, 1, 0, 3], [0, 3, 1, 2], [3, 0, 2, 1]];
  SIM.drcr = {
    html: function () {
      var q = DQ[S.dq] || DQ[0], ord = ORD[S.dq % 4];
      return '<div class="oc-ctl"><label>Transaction</label>' + pills('dq', DQ.map(function (x, i) { return [i, String(i + 1)]; }), S.dq, 'or') + '</div>' +
        '<div class="oc-eq" style="margin:4px 0 10px">' + esc(q.t) + '</div>' +
        '<div class="oc-ctl"><label>Account to debit</label>' + pills('dd', ord.map(function (i) { return [i, q.o[i]]; }), S.dd) + '</div>' +
        '<div class="oc-ctl"><label>Account to credit</label>' + pills('dc', ord.map(function (i) { return [i, q.o[i]]; }), S.dc) + '</div><div class="oc-out" id="o-dc"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'dq') { S.dd = -1; S.dc = -1; } },
    update: function () {
      var o = $('#o-dc'); if (!o) return; var q = DQ[S.dq] || DQ[0];
      if (S.dd < 0 || S.dc < 0) { o.innerHTML = '<p class="oc-small" style="margin:0">Pick one account to debit and one to credit. The check appears when both are chosen.</p>'; return; }
      var ok = S.dd === q.d && S.dc === q.c, same = S.dd === S.dc;
      o.innerHTML = (ok ? '<div class="oc-good">Correct: ' + esc(q.o[q.d]) + ' Dr, To ' + esc(q.o[q.c]) + '.</div>' : '<div class="oc-alert">' + (same ? 'The same account cannot be debited and credited in one entry. ' : '') + 'The entry is ' + esc(q.o[q.d]) + ' Dr, To ' + esc(q.o[q.c]) + '.' + (S.dd === q.c && S.dc === q.d ? ' You have the two sides reversed.' : '') + '</div>') +
        '<h4 style="margin:10px 0 4px">Journal entry</h4><div class="oc-scroll">' + jtab([{ dt: 'Apr', dr: [[q.o[q.d], amt(q.t)]], cr: [[q.o[q.c], amt(q.t)]], n: '' }], null, false) + '</div>' +
        '<p style="margin:8px 0 0"><b>Modern rule:</b> ' + esc(q.m) + '</p><p style="margin:4px 0 0"><b>Golden rule:</b> ' + esc(q.g) + '</p>';
    }
  };
  function amt(t) { var m = t.match(/₹([\d,]+)/); return m ? +m[1].replace(/,/g, '') : 0; }

  /* 3 · account classifier */
  var CQ = [
    ['Cash', 'asset', 'real', 'Real, tangible: you can touch cash.'],
    ['Machinery', 'asset', 'real', 'Real, tangible.'],
    ['Goodwill', 'asset', 'real', 'Real, intangible: it has value but no physical form. It is not nominal.'],
    ['Mohan (a customer who owes us)', 'asset', 'personal', 'Personal, natural person. A debtor is an asset.'],
    ['Bank (current account)', 'asset', 'personal', 'Personal, artificial: a bank is a legal person. Cash is real, but the bank account is personal.'],
    ['Arjun Stores Ltd (a supplier we owe)', 'liability', 'personal', 'Personal, artificial (a company). A creditor is a liability.'],
    ['Outstanding salary', 'liability', 'personal', 'Personal, representative: it stands for the employees who are owed salary.'],
    ['Prepaid insurance', 'asset', 'personal', 'Personal, representative: it stands for the insurer who owes us cover already paid for.'],
    ['Capital', 'capital', 'personal', 'Personal: the account of the owner.'],
    ['Drawings', 'capital', 'personal', 'Personal: the owner’s account. In the modern view drawings reduce capital, so they are debited.'],
    ['Rent paid', 'expense', 'nominal', 'Nominal: an expense.'],
    ['Commission received', 'revenue', 'nominal', 'Nominal: an income.'],
    ['Loan from City Bank', 'liability', 'personal', 'Personal, artificial: the lender is a bank.'],
    ['Discount allowed', 'expense', 'nominal', 'Nominal: a loss for the business.'],
    ['Patents', 'asset', 'real', 'Real, intangible.'],
    ['Interest received', 'revenue', 'nominal', 'Nominal: an income.']
  ];
  var MOD = [['asset', 'Asset'], ['liability', 'Liability'], ['capital', 'Capital (or drawings)'], ['expense', 'Expense or loss'], ['revenue', 'Revenue or gain']];
  var TRAD = [['personal', 'Personal'], ['real', 'Real'], ['nominal', 'Nominal']];
  var INC = { asset: 'Debit', expense: 'Debit', liability: 'Credit', revenue: 'Credit' };
  var GOLD = { personal: 'Debit the receiver, credit the giver.', real: 'Debit what comes in, credit what goes out.', nominal: 'Debit all expenses and losses, credit all incomes and gains.' };
  SIM.classify = {
    html: function () {
      var q = CQ[S.cq] || CQ[0];
      return '<div class="oc-ctl"><label>Account</label>' + pills('cq', CQ.map(function (x, i) { return [i, x[0].replace(/ \(.*/, '')]; }), S.cq, 'or') + '</div>' +
        '<div class="oc-eq" style="margin:4px 0 10px">' + esc(q[0]) + '</div>' +
        '<div class="oc-ctl"><label>Modern type</label>' + pills('cm', MOD, S.cm) + '</div><div class="oc-ctl"><label>Traditional type</label>' + pills('ct', TRAD, S.ct) + '</div><div class="oc-out" id="o-cl"></div>';
    },
    onpill: function (k) { if (k === 'cq') { S.cm = ''; S.ct = ''; } },
    update: function () {
      var o = $('#o-cl'); if (!o) return; var q = CQ[S.cq] || CQ[0];
      if (!S.cm || !S.ct) { o.innerHTML = '<p class="oc-small" style="margin:0">Choose both a modern type and a traditional type.</p>'; return; }
      var m1 = S.cm === q[1], t1 = S.ct === q[2], inc = q[0] === 'Drawings' ? 'Debit (drawings reduce capital)' : q[1] === 'capital' ? 'Credit' : INC[q[1]];
      o.innerHTML = '<div class="' + (m1 ? 'oc-good' : 'oc-alert') + '">Modern: ' + (m1 ? 'right' : 'it is ' + MOD.filter(function (x) { return x[0] === q[1]; })[0][1].toLowerCase()) + '.</div>' +
        '<div class="' + (t1 ? 'oc-good' : 'oc-alert') + '">Traditional: ' + (t1 ? 'right' : 'it is ' + q[2]) + '. ' + esc(q[3]) + '</div>' +
        '<p style="margin:10px 0 0"><b>An increase is recorded on the:</b> ' + inc + ' side. <b>Golden rule:</b> ' + GOLD[q[2]] + '</p>';
    }
  };

  /* 4 · journal entry builder */
  var JQ = [
    { t: 'Apr 1: Meena starts business with cash ₹1,00,000, a bank balance of ₹50,000 and furniture worth ₹30,000.', o: [
      { dr: [['Cash', 100000], ['Bank', 50000], ['Furniture', 30000]], cr: [['Capital', 180000]], n: 'Being business started with cash, bank balance and furniture' },
      { dr: [['Capital', 180000]], cr: [['Cash', 100000], ['Bank', 50000], ['Furniture', 30000]], n: 'Being business started' },
      { dr: [['Cash', 150000]], cr: [['Capital', 150000]], n: 'Being business started with cash' }], a: 0,
      why: ['Three assets come in (debit each); capital is their total ₹1,80,000.', 'The sides are reversed: assets brought in are debited, capital is credited.', 'Bank and furniture are also capital brought in. Each asset gets its own account.'] },
    { t: 'Apr 3: Bought goods of list price ₹40,000 on credit from Arjun Stores, trade discount 10%.', o: [
      { dr: [['Purchases', 40000]], cr: [['Arjun Stores', 36000], ['Trade Discount', 4000]], n: 'Being goods bought on credit' },
      { dr: [['Purchases', 36000]], cr: [['Arjun Stores', 36000]], n: 'Being goods bought on credit at 10% trade discount' },
      { dr: [['Purchases', 36000]], cr: [['Cash', 36000]], n: 'Being goods bought' }], a: 1,
      why: ['Trade discount is never entered in the books. Record the net price.', 'Net price = ₹40,000 − 10% = ₹36,000, owed to Arjun Stores.', 'The goods are on credit: the supplier is credited, not cash.'] },
    { t: 'Apr 6: Sold goods for ₹25,000 to Kavita Traders (same state) on credit, plus CGST 9% and SGST 9% (example rates).', o: [
      { dr: [['Kavita Traders', 25000]], cr: [['Sales', 25000]], n: 'Being goods sold on credit' },
      { dr: [['Kavita Traders', 29500]], cr: [['Sales', 25000], ['Output IGST', 4500]], n: 'Being goods sold with GST' },
      { dr: [['Kavita Traders', 29500]], cr: [['Sales', 25000], ['Output CGST', 2250], ['Output SGST', 2250]], n: 'Being goods sold on credit with CGST and SGST at 9% each' }], a: 2,
      why: ['GST has been left out. The customer owes the price plus tax.', 'A buyer in the same state is charged CGST and SGST, not IGST.', 'Tax 18% of ₹25,000 = ₹4,500, split ₹2,250 + ₹2,250; Kavita owes ₹29,500.'] },
    { t: 'Apr 10: Paid wages ₹6,000 and rent ₹9,000 in cash.', o: [
      { dr: [['Wages', 6000], ['Rent', 9000]], cr: [['Cash', 15000]], n: 'Being wages and rent paid in cash' },
      { dr: [['Cash', 15000]], cr: [['Wages', 6000], ['Rent', 9000]], n: 'Being wages and rent paid' },
      { dr: [['Expenses', 15000]], cr: [['Cash', 15000]], n: 'Being expenses paid' }], a: 0,
      why: ['A compound entry: two expenses debited, cash credited with the total.', 'Reversed: cash goes out, so it is credited.', 'Each expense needs its own account so the profit and loss account can show it.'] },
    { t: 'Apr 14: Received ₹29,000 in cash from Kavita Traders in full settlement of ₹29,500.', o: [
      { dr: [['Cash', 29000]], cr: [['Kavita Traders', 29000]], n: 'Being cash received' },
      { dr: [['Cash', 29000], ['Discount Allowed', 500]], cr: [['Kavita Traders', 29500]], n: 'Being cash received in full settlement and discount allowed' },
      { dr: [['Cash', 29000], ['Discount Received', 500]], cr: [['Kavita Traders', 29500]], n: 'Being cash received' }], a: 1,
      why: ['Kavita’s account would still show ₹500 due, but the debt is fully settled.', 'Kavita is cleared for the full ₹29,500; the ₹500 given up is discount allowed, a loss.', 'We gave up the ₹500, so it is discount allowed. Discount received is when we pay less.'] },
    { t: 'Apr 18: Meena takes goods costing ₹4,000 (selling price ₹5,000) for personal use.', o: [
      { dr: [['Drawings', 5000]], cr: [['Sales', 5000]], n: 'Being goods withdrawn' },
      { dr: [['Purchases', 4000]], cr: [['Drawings', 4000]], n: 'Being goods withdrawn' },
      { dr: [['Drawings', 4000]], cr: [['Purchases', 4000]], n: 'Being goods withdrawn by the owner for personal use' }], a: 2,
      why: ['Goods withdrawn are not a sale: credit Purchases, and at cost.', 'Reversed: the owner receives (drawings debited) and purchases are reduced (credited).', 'Drawings debited at cost, Purchases credited.'] },
    { t: 'Apr 22: Paid Arjun Stores ₹35,500 by cheque in full settlement of ₹36,000.', o: [
      { dr: [['Arjun Stores', 36000]], cr: [['Bank', 35500], ['Discount Received', 500]], n: 'Being cheque issued in full settlement and discount received' },
      { dr: [['Arjun Stores', 36000]], cr: [['Cash', 35500], ['Discount Received', 500]], n: 'Being payment made' },
      { dr: [['Arjun Stores', 35500], ['Discount Allowed', 500]], cr: [['Bank', 36000]], n: 'Being payment made' }], a: 0,
      why: ['The creditor is cleared in full, the bank pays ₹35,500 and the ₹500 saved is a gain.', 'Payment is by cheque, so Bank A/c is credited, not Cash.', 'We paid less, so the discount is received (a gain, credited), and the bank pays only ₹35,500.'] },
    { t: 'Apr 28: Goods costing ₹8,000 destroyed by fire. The insurance company admits a claim of ₹5,000.', o: [
      { dr: [['Loss by Fire', 8000]], cr: [['Purchases', 8000]], n: 'Being goods lost by fire' },
      { dr: [['Loss by Fire', 3000], ['Insurance Company', 5000]], cr: [['Purchases', 8000]], n: 'Being goods lost by fire and claim admitted' },
      { dr: [['Insurance Company', 8000]], cr: [['Purchases', 8000]], n: 'Being goods lost by fire' }], a: 1,
      why: ['Part of the loss (₹5,000) will be paid by the insurer: debit the insurance company for it.', 'Loss ₹3,000 + claim ₹5,000 = goods ₹8,000 credited to Purchases.', 'The insurer admitted only ₹5,000; the other ₹3,000 is a real loss.'] }
  ];
  SIM.jbuild = {
    html: function () {
      var q = JQ[S.jq] || JQ[0];
      return '<div class="oc-ctl"><label>Transaction</label>' + pills('jq', JQ.map(function (x, i) { return [i, x.t.split(':')[0]]; }), S.jq, 'or') + '</div>' +
        '<div class="oc-eq" style="margin:4px 0 10px">' + esc(q.t) + '</div><div class="oc-ctl"><label>Which entry is right?</label>' + pills('ja', [[0, 'Entry A'], [1, 'Entry B'], [2, 'Entry C']], S.ja) + '</div>' +
        q.o.map(function (e, i) { return '<p class="oc-small" style="margin:8px 0 2px"><b>Entry ' + 'ABC'.charAt(i) + '</b></p><div class="oc-scroll">' + jtab([{ dt: q.t.split(':')[0], dr: e.dr, cr: e.cr, n: e.n }], null, false) + '</div>'; }).join('') +
        '<div class="oc-out" id="o-jb" style="margin-top:10px"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'jq') S.ja = -1; },
    update: function () {
      var o = $('#o-jb'); if (!o) return; var q = JQ[S.jq] || JQ[0], done = JQ.slice(0, S.jq).map(function (x) { var e = x.o[x.a]; return { dt: x.t.split(':')[0], dr: e.dr, cr: e.cr, n: e.n }; });
      var msg = S.ja < 0 ? '<p class="oc-small" style="margin:0">Choose entry A, B or C.</p>' : '<div class="' + (S.ja === q.a ? 'oc-good' : 'oc-alert') + '">' + (S.ja === q.a ? 'Right. ' : 'Not this one. ') + esc(q.why[S.ja]) + (S.ja === q.a ? '' : ' The correct entry is ' + 'ABC'.charAt(q.a) + '.') + '</div>';
      if (S.ja === q.a) { var e = q.o[q.a]; done.push({ dt: q.t.split(':')[0], dr: e.dr, cr: e.cr, n: e.n }); }
      o.innerHTML = msg + (done.length ? '<h4 style="margin:12px 0 4px">Journal of Meena Traders so far (correct entries)</h4><div class="oc-scroll">' + jtab(done) + '</div><p class="oc-small">Debit total equals credit total after every entry. Move to the next transaction to add more.</p>' : '');
    }
  };

  /* 5 · ledger posting and balancing */
  SIM.ledger = {
    html: function () {
      return '<div class="oc-ctl"><label>Ledger account of Meena Traders (April 2026)</label>' + pills('la', LACC.map(function (a) { return [a, a]; }), S.la, 'or') + '</div>' +
        '<details style="margin:4px 0 10px"><summary class="oc-small" style="cursor:pointer">Show the journal these accounts are posted from</summary><div class="oc-scroll">' + jtab(LJ, LF) + '</div></details>' +
        '<div class="oc-scroll" id="o-lp"></div><div class="oc-ctl" style="margin-top:12px"><label>What is the balance of this account on 30 April?</label>' + pills('lb', [['dr', 'Debit balance'], ['cr', 'Credit balance'], ['nil', 'No balance (closed)']], S.lb) + '</div><div class="oc-out" id="o-lg"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'la') S.lb = ''; },
    update: function () {
      var o = $('#o-lg'), p = $('#o-lp'); if (!o || !p) return; var a = LED[S.la] ? S.la : 'Cash', b = bal(a), k = b > 0 ? 'dr' : b < 0 ? 'cr' : 'nil';
      var sd = LED[a].dr.reduce(function (s, r) { return s + r[3]; }, 0), sc = LED[a].cr.reduce(function (s, r) { return s + r[3]; }, 0);
      p.innerHTML = ledgerHtml(a, !!S.lb);
      if (!S.lb) { o.innerHTML = '<p class="oc-small" style="margin:0">Add up each side, then choose. The balanced account appears after you answer.</p>'; return; }
      o.innerHTML = '<div class="' + (S.lb === k ? 'oc-good' : 'oc-alert') + '">' + (S.lb === k ? 'Right. ' : 'Not quite. ') + 'Debit side ' + inr(sd) + ', credit side ' + inr(sc) + '. ' + (k === 'nil' ? 'The sides are equal, so the account closes with no balance.' : 'Balance ' + inr(Math.abs(b)) + ' ' + (k === 'dr' ? 'Dr' : 'Cr') + ': written as “' + (k === 'dr' ? 'By' : 'To') + ' Balance c/d” on the smaller side and brought down as “' + (k === 'dr' ? 'To' : 'By') + ' Balance b/d” on 1 May.') + '</div>' +
        (NOMINAL[a] ? '<p class="oc-small">' + esc(ac(a)) + ' is a nominal (revenue or expense) account. It is balanced here for the trial balance; at the year end it is transferred to the trading or profit and loss account instead of being carried down.</p>' : '') +
        '<p class="oc-small">All balances on 30 April: debits ' + inr(LACC.reduce(function (s, x) { return s + Math.max(0, bal(x)); }, 0)) + ', credits ' + inr(LACC.reduce(function (s, x) { return s + Math.max(0, -bal(x)); }, 0)) + '. They agree.</p>';
    }
  };

  /* 6 · voucher builder */
  var VQ = [
    { t: 'Paid shop rent in cash', doc: 'Rent receipt from the landlord', v: 'debit', dr: ['Rent'], cr: 'Cash', d: 12000 },
    { t: 'Cash sales of goods', doc: 'Cash memo (carbon copy)', v: 'credit', dr: ['Cash'], cr: 'Sales', d: 18500 },
    { t: 'Bought furniture on credit from Sharma Furniture', doc: 'Invoice from Sharma Furniture', v: 'transfer', dr: ['Furniture'], cr: 'Sharma Furniture', d: 25000 },
    { t: 'Returned damaged goods to Arjun Stores', doc: 'Debit note sent to Arjun Stores', v: 'transfer', dr: ['Arjun Stores'], cr: 'Purchases Return', d: 2000 },
    { t: 'Paid wages and cartage in cash (80% wages, 20% cartage)', doc: 'Wage sheet and cartage receipt', v: 'compound', dr: ['Wages', 'Cartage'], cr: 'Cash', d: 5000 },
    { t: 'Received commission in cash', doc: 'Copy of the receipt issued', v: 'credit', dr: ['Cash'], cr: 'Commission Received', d: 2750 }
  ];
  var VT = [['debit', 'Debit voucher'], ['credit', 'Credit voucher'], ['transfer', 'Transfer voucher'], ['compound', 'Compound voucher']];
  SIM.voucher = {
    html: function () {
      var q = VQ[S.vq] || VQ[0];
      return '<div class="oc-ctl"><label>Transaction of Meena Traders</label>' + pills('vq', VQ.map(function (x, i) { return [i, x.t.split(' ').slice(0, 3).join(' ') + '…']; }), S.vq, 'or') + '</div>' +
        '<div class="oc-eq" style="margin:4px 0 6px">' + esc(q.t) + '</div><p class="oc-small" style="margin:0 0 6px">Source document: ' + esc(q.doc) + '</p>' +
        slider('va', 'amount (₹)', 500, 200000, 250, '₹') +
        '<div class="oc-ctl"><label>Which voucher will you prepare?</label>' + pills('vt', VT, S.vt) + '</div><div class="oc-out" id="o-vo"></div>' + MADEUP;
    },
    onpill: function (k) { if (k === 'vq') { S.vt = ''; S.va = (VQ[S.vq] || VQ[0]).d; } },
    update: function () {
      var o = $('#o-vo'); if (!o) return; var q = VQ[S.vq] || VQ[0], a = Math.max(0, Math.round(S.va));
      if (!S.vt) { o.innerHTML = '<p class="oc-small" style="margin:0">Choose the type of voucher; the filled voucher appears after your answer.</p>'; return; }
      var ok = S.vt === q.v, lines = q.dr.length > 1 ? [[q.dr[0], Math.round(a * 0.8)], [q.dr[1], a - Math.round(a * 0.8)]] : [[q.dr[0], a]];
      var no = { debit: 'DV', credit: 'CV', transfer: 'TV', compound: 'CPV' }[q.v] + '-' + (11 + S.vq);
      o.innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? 'Right: ' : 'Not this one: it is a ') + VT.filter(function (x) { return x[0] === q.v; })[0][1].toLowerCase() + '. ' +
        { debit: 'Cash is paid out, so the voucher records the account debited.', credit: 'Cash comes in, so the voucher records the account credited.', transfer: 'No cash moves: a transfer (non-cash) voucher.', compound: 'Two accounts are debited against one credit: a compound voucher.' }[q.v] + '</div>' +
        '<div style="background:#fff;border:2px solid var(--navy);border-radius:12px;padding:12px;margin-top:10px"><div style="text-align:center;font-weight:800;color:var(--navy)">MEENA TRADERS</div><div style="text-align:center;font-size:13px;margin-bottom:8px">' + VT.filter(function (x) { return x[0] === q.v; })[0][1].toUpperCase() + '</div>' +
        '<div class="oc-small" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><span>Voucher no. ' + no + '</span><span>Date: 10-04-2026</span></div><div class="oc-scroll" style="margin-top:6px">' +
        gtab(['Account debited', 'Account credited', 'Amount (₹)', 'Narration'], lines.map(function (l, i) { return [esc(ac(l[0])), i ? '' : esc(ac(q.cr)), grp(l[1]), i ? '' : esc(q.t) + ', ' + esc(q.doc.toLowerCase()) + ' attached']; }).concat([['<b>Total</b>', '', '<b>' + grp(a) + '</b>', '']]), 520) + '</div>' +
        '<p style="margin:8px 0 0"><b>Amount in words:</b> ' + words(a) + '</p><div class="oc-small" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-top:10px"><span>Prepared by: Accountant</span><span>Authorised by: Proprietor</span></div></div>';
    }
  };

  var SIMS = [
    { id: 'equation', icon: '⚖️', title: 'Accounting equation tracker', desc: 'Step through nine transactions of two small businesses, predict whether both sides rise, fall or swap, and watch A = L + C stay balanced.' },
    { id: 'drcr', icon: '➕', title: 'Debit or credit?', desc: 'Twelve transactions: pick the account to debit and the one to credit, then check with both the modern and the golden rule.' },
    { id: 'classify', icon: '🏷️', title: 'Account classifier', desc: 'Sixteen accounts: classify each as asset, liability, capital, expense or revenue, and as personal, real or nominal.' },
    { id: 'jbuild', icon: '📓', title: 'Journal entry builder', desc: 'Eight transactions with trade discount, GST, cash discount, drawings of goods and loss by fire: choose the right entry and build the journal.' },
    { id: 'ledger', icon: '📒', title: 'Ledger posting and balancing', desc: 'See the journal of Meena Traders posted to eleven accounts, decide each balance, then see the account balanced with c/d and b/d.' },
    { id: 'voucher', icon: '📄', title: 'Voucher builder', desc: 'Pick the right voucher for six transactions, set the amount and see the voucher filled in, with the amount in words.' }
  ];
  var RERENDER = ['sc', 'dq', 'cq', 'jq', 'la', 'vq'];

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks + '/80' : '44/80', 'marks for Unit 2'], [T.length, 'topics'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">This is where accounting becomes a skill. Every later chapter (cash book, bank reconciliation, trial balance, financial statements) assumes you can decide the debit and credit of a transaction without thinking twice, and post it to the ledger. Learn it with a pencil: do the entries, do not just read them.</p>' +
      '<ol class="oc-steps"><li><b>Proof first.</b> Source documents and vouchers: what proves a transaction and how a voucher is prepared. Try the voucher lab.</li>' +
      '<li><b>The equation.</b> A = L + C after every transaction, including profit, expenses and drawings. Use the equation tracker.</li>' +
      '<li><b>Debit and credit.</b> The modern rules and the golden rules, and how to classify any account. Use the classifier and the debit or credit lab.</li>' +
      '<li><b>The journal.</b> Format, narrations, compound entries, discounts, goods withdrawn or lost, simple GST. Build the journal in the lab.</li>' +
      '<li><b>The ledger.</b> Post from the journal with To and By, then balance with c/d and b/d. Finish with the ledger lab.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['A = L + C', 'true after every transaction'], ['Assets, expenses, drawings: Dr to increase', 'modern rule, left side'], ['Liabilities, capital, revenue: Cr to increase', 'modern rule, right side'], ['Personal: Dr receiver, Cr giver', 'golden rule'], ['Real: Dr what comes in, Cr what goes out', 'golden rule'], ['Nominal: Dr expenses and losses, Cr incomes and gains', 'golden rule']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:17px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">The biggest unit of the year</h3><p>Unit 2, Accounting Process, carries ' + (ANA ? ANA.unit_marks : 44) + ' of the 80 theory marks, and this chapter is its base. Expect journal entries with narrations, posting and balancing, and an accounting equation table.</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Looking ahead</span><h3 style="margin-top:8px">Used in every chapter after this</h3><p>Chapter 4 splits the journal into special books; Chapter 6 lists the ledger balances as a trial balance. In Class 12 the same rules are used for partnership and company accounts.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the ' + rich(sim.title) + ' lab</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules and formats</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Rule, format or formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td style="font-weight:600;color:var(--navy)">' + rich(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✏️ Worked example' + (t.ex.length > 1 ? 's' : '') + '</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + rich(e[0]) + '</b></p><p style="margin-top:8px">' + rich(e[1]) + '</p>' + (e[2] ? '<div class="oc-scroll" style="margin-top:8px">' + e[2] + '</div>' : '') + '</div>'; }).join('') + '<p class="oc-small">Names and figures are made up for practice.</p>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip">How it is asked</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.ask) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var blank = function (n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; };
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every format and rule of the chapter on one page, with when to use it. Copy the formats into your notebook and practise drawing them quickly.</p>' +
      '<h3 class="oc-sub">Accounting equation</h3><div class="oc-scroll">' + gtab(['Form', 'Use it to'], [['Assets = Liabilities + Capital', 'check that every transaction keeps the books balanced'], ['Capital = Assets − Liabilities', 'find the owner’s capital (net worth)'], ['Liabilities = Assets − Capital', 'find outside liabilities'], ['Assets = Liabilities + Capital + Revenue − Expenses − Drawings', 'analyse transactions that affect profit'], ['Closing capital = Opening capital + Additional capital + Profit − Drawings', 'move capital from one date to the next']]) + '</div>' +
      '<h3 class="oc-sub">Rules of debit and credit</h3><div class="oc-scroll">' + gtab(['Modern type', 'Increase', 'Decrease', 'Traditional type', 'Golden rule'], [['Assets', 'Debit', 'Credit', 'Real (tangible, intangible) or personal (debtors, bank)', 'Real: Dr what comes in, Cr what goes out'], ['Liabilities', 'Credit', 'Debit', 'Personal (natural, artificial, representative)', 'Dr the receiver, Cr the giver'], ['Capital', 'Credit', 'Debit', 'Personal (owner)', 'Dr the receiver, Cr the giver'], ['Drawings', 'Debit', 'Credit', 'Personal (owner)', 'Dr the receiver'], ['Expenses and losses', 'Debit', 'Credit', 'Nominal', 'Dr all expenses and losses'], ['Revenue and gains', 'Credit', 'Debit', 'Nominal', 'Cr all incomes and gains']], 640) + '</div>' +
      '<h3 class="oc-sub">Voucher format</h3><div class="oc-scroll">' + gtab(['Name of firm · Type of voucher · Voucher no. · Date', '', '', ''], [['<b>Account debited</b>', '<b>Account credited</b>', '<b>Amount (₹)</b>', '<b>Narration</b>'], ['........', '........', '........', '........'], ['Amount in words: ........', '', 'Total', '........'], ['Prepared by: ........', '', 'Authorised by: ........', '']], 520) + '</div>' +
      '<h3 class="oc-sub">Journal format</h3><div class="oc-scroll">' + jtab([{ dt: 'Date', dr: [['Name of account debited', 0]], cr: [['Name of account credited', 0]], n: 'Being ... narration' }], null, false).replace(/>0</g, '>xxx<') + '</div>' +
      '<h3 class="oc-sub">Ledger formats</h3><div class="oc-scroll">' + tacc('Name of Account (T-format)', [['Date', 'To (account credited in the journal)', 'J.F.', 0]], [['Date', 'By (account debited in the journal)', 'J.F.', 0]], {}).replace(/>0</g, '>xxx<') + '</div>' +
      '<div class="oc-scroll" style="margin-top:10px">' + gtab(['Date', 'Particulars', 'J.F.', 'Debit (₹)', 'Credit (₹)', 'Balance (₹)', 'Dr/Cr'], [blank(7).map(function () { return '....'; })], 560) + '</div><p class="oc-small">Running balance format: the balance is worked out after every entry.</p>' +
      '<h3 class="oc-sub">Balancing in four steps</h3><ol class="oc-steps"><li>Total both sides on rough paper.</li><li>Write the difference on the smaller side as <b>Balance c/d</b> on the last date.</li><li>Write the equal totals on the same line on both sides and rule them off.</li><li>Bring the balance down on the opposite side as <b>Balance b/d</b> on the first date of the next period.</li></ol>' +
      '<h3 class="oc-sub">Special entries</h3><div class="oc-scroll">' + gtab(['Situation', 'Entry'], T[7].f.map(function (f) { return [esc(f[0]), esc(f[1])]; }), 560) + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting yourself: decide, then check. Each lab shows the working, so a wrong answer still teaches the rule. Names, firms and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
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
      '<h3 class="oc-sub">Project options (' + ANA.project + ' marks)</h3><ul class="oc-list">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p class="oc-note">Project option 1 (source documents and vouchers) and option 3 (journal, ledger and statements) both use this chapter directly.</p>' +
      '<h3 class="oc-sub">🏋️ Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where accountancy leads: CA, CMA, CS, B.Com, BBA and more.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [
    ['What is a source document?', 'The original written proof of a transaction: cash memo, invoice, receipt, pay-in-slip, cheque, debit note or credit note.'],
    ['Which voucher is prepared for a cash payment?', 'A debit voucher. A cash receipt needs a credit voucher; a non-cash transaction a transfer voucher.'],
    ['Write the accounting equation and two rearranged forms.', 'A = L + C; C = A − L; L = A − C.'],
    ['Which kind of transaction leaves the total of the equation unchanged?', 'One that changes two items on the same side, such as buying furniture for cash.'],
    ['How do revenue, expenses and drawings affect capital?', 'Revenue increases capital; expenses and drawings decrease it.'],
    ['Modern rule for assets and expenses?', 'Debit to increase, credit to decrease.'],
    ['Modern rule for liabilities, capital and revenue?', 'Credit to increase, debit to decrease.'],
    ['Golden rule for a personal account?', 'Debit the receiver, credit the giver.'],
    ['Golden rule for a real account?', 'Debit what comes in, credit what goes out.'],
    ['Golden rule for a nominal account?', 'Debit all expenses and losses, credit all incomes and gains.'],
    ['Is the bank account real or personal?', 'Personal (artificial): a bank is a legal person.'],
    ['Give one example of a representative personal account.', 'Outstanding salary, prepaid insurance, accrued interest or income received in advance.'],
    ['Is trade discount recorded in the books?', 'No. Only the net amount is recorded. Cash discount is recorded as discount allowed or received.'],
    ['Entry for goods withdrawn by the owner?', 'Drawings A/c Dr, To Purchases A/c, at cost.'],
    ['What is written in the particulars of a ledger account?', 'The name of the other account in the journal entry: “To ...” on the debit side, “By ...” on the credit side.'],
    ['What do J.F. and L.F. stand for?', 'Journal folio (in the ledger) and ledger folio (in the journal): the page numbers that link the two books.'],
    ['Where is Balance c/d written?', 'On the smaller side, on the last date; it is brought down on the opposite side as Balance b/d.'],
    ['Which account can never show a credit balance?', 'The cash account. A bank account can (an overdraft).']
  ];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x, i) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Card ' + (i + 1) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + rich(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Marks in this chapter come from neat, complete entries. Most lost marks are not about the rule: they are a missing narration, a wrong date, an unbalanced compound entry or a balance on the wrong side.</p><h3 class="oc-sub">How to score</h3><ol class="oc-steps">' +
      ['For each transaction, name the two (or more) accounts first, then their types, then debit and credit. Write this on rough paper if you are unsure.', 'Check every entry: total debits must equal total credits, especially in compound entries with GST or discount.', 'Use the net amount after trade discount; work GST on that net amount.', 'Use Purchases and Sales only for goods dealt in; assets bought or sold go to their own accounts.', 'In the ledger, the particulars name the other account; total, balance and bring down every asset, liability and capital account.', 'Leave a line between entries and do not squeeze two entries into one unless the question asks for a compound entry.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the journal with five columns and headings: Date, Particulars, L.F., Debit (₹), Credit (₹).', 'Write the year once at the top of the date column, then month and day.', 'End each debit line with “Dr.”; start each credit line with “To”, indented.', 'Write a narration for every entry: “(Being ...)”.', 'Head every ledger account with Dr. and Cr. and the account name; double-rule the totals.', 'Write Balance c/d on the last day of the period and Balance b/d on the first day of the next.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip">Common traps</span><ul class="oc-list" style="margin-top:10px">' +
      ['Recording trade discount as an entry.', 'Debiting Cash when payment is by cheque.', 'Using Discount Received when the business allowed the discount.', 'Crediting Sales for goods withdrawn by the owner.', 'IGST for a supplier in the same state, or CGST and SGST for another state.', 'A credit balance in the cash account (look for a missing receipt or a posting on the wrong side).', 'Writing the account’s own name in its ledger particulars.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 4: source documents, vouchers and the accounting equation. Voucher lab and equation tracker, then one full equation table of eight transactions on paper.'], ['Days 3 and 4', 'Topics 5 and 6: modern and golden rules. Classifier lab for all sixteen accounts, then the debit or credit lab until you get twelve out of twelve.'], ['Days 5 and 6', 'Topics 7 and 8: the journal, compound entries, discounts, goods lost or withdrawn, simple GST. Journal builder lab, then journalise fifteen mixed transactions with narrations.'], ['Day 7', 'Topics 9 to 11: ledger, posting and balancing. Ledger lab for every account, then post and balance your day 5 and 6 journal and check that the debit and credit balances agree.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = k === 'va' ? grp(S[k]) : S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
