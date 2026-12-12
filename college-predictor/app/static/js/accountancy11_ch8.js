/* Accountancy Studio (Class 11) · Chapter 8 · Financial Statements I (members).
   Topics, formats and rules, six labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 3: Financial Statements of Sole Proprietorship): meaning, objectives and importance;
   revenue and capital receipts; revenue and capital expenditure; deferred revenue expenditure; opening journal entry; trading and profit and loss
   account with gross profit, operating profit and net profit; balance sheet: need, grouping and marshalling of assets and liabilities; preparation.
   Scope here: statements from a trial balance WITHOUT adjustments, except closing stock (the adjustments are Financial Statements II, chapter 9).
   One trial balance (Arjun Stores, 31 March 2026) drives the worked examples and the trial balance, grouping and builder labs, so every figure agrees.
   Names and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = function (s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); };
  /* Indian digit grouping: 1,25,000 */
  function grp(n) { n = Math.round(Math.abs(+n || 0)); var s = String(n); if (s.length <= 3) return s; return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); }
  function inr(n) { n = Math.round(+n || 0); return (n < 0 ? '−' : '') + '₹' + grp(n); }
  function tex(t, plain) { return '<span class="oc-tex" data-tex="' + esc(t).replace(/"/g, '&quot;') + '">' + esc(plain) + '</span>'; }
  function sum(a, i) { return a.reduce(function (s, x) { return s + (+x[i] || 0); }, 0); }
  function nz(i) { return function (x) { return x && (+x[i] || 0) !== 0; }; }

  /* ------------------------------------------------------------------ table builders (cells: number = amount, string = trusted html) */
  function cell(c, tag) {
    if (typeof c === 'number') return '<' + tag + ' style="text-align:right;white-space:nowrap">' + (c < 0 ? '−' : '') + grp(c) + '</' + tag + '>';
    return '<' + tag + '>' + (c == null ? '' : c) + '</' + tag + '>';
  }
  function tbl(head, rows, minw) {
    return '<div class="oc-scroll"><table class="oc-tbl"' + (minw ? ' style="min-width:' + minw + 'px"' : '') + '><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { var cs = r.c || r; return '<tr' + (r.tot ? ' style="font-weight:700;background:#faf6ec"' : '') + '>' + cs.map(function (c) { return cell(c, 'td'); }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  /* journal: [{d, dr:[[account, amount]], cr:[[account, amount]], n: narration}] */
  function J(es) {
    var rows = [];
    es.forEach(function (e) {
      var dr = e.dr.filter(nz(1)), cr = e.cr.filter(nz(1)); if (!dr.length) return;
      dr.forEach(function (x, i) { rows.push([i ? '' : '<span style="white-space:nowrap">' + e.d + '</span>', x[0] + ' <b>Dr.</b>', '', x[1], '']); });
      cr.forEach(function (x) { rows.push(['', '<span style="padding-left:22px;display:inline-block">To ' + x[0] + '</span>', '', '', x[1]]); });
      if (e.n) rows.push(['', '<i class="oc-small">(' + e.n + ')</i>', '', '', '']);
    });
    return tbl(['Date', 'Particulars', 'L.F.', 'Dr (₹)', 'Cr (₹)'], rows, 520);
  }
  /* ledger account in T form, one block per year: blocks [{dr:[[date, particulars, amount]], cr:[...]}] */
  function LA(title, blocks) {
    var h = '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl" style="min-width:600px"><tr><th colspan="6" style="text-align:left;font-size:12px">' + title + '</th></tr><tr><th>Dr. Date</th><th>Particulars</th><th style="text-align:right">₹</th><th>Date</th><th>Particulars</th><th style="text-align:right">Cr. ₹</th></tr>';
    blocks.forEach(function (b) {
      var dr = b.dr.filter(nz(2)), cr = b.cr.filter(nz(2)), n = Math.max(dr.length, cr.length), i;
      for (i = 0; i < n; i++) { var d = dr[i] || ['', '', ''], c = cr[i] || ['', '', '']; h += '<tr>' + ['<span style="white-space:nowrap">' + d[0] + '</span>', d[1], d[2] === '' ? '' : d[2], '<span style="white-space:nowrap">' + c[0] + '</span>', c[1], c[2] === '' ? '' : c[2]].map(function (x) { return cell(x, 'td'); }).join('') + '</tr>'; }
      h += '<tr style="font-weight:700;background:#faf6ec">' + ['', '', sum(dr, 2), '', '', sum(cr, 2)].map(function (x) { return cell(x, 'td'); }).join('') + '</tr>';
    });
    return h + '</table></div>';
  }

  /* two-sided statement (trading, profit and loss, balance sheet): rows [particulars html, amount] */
  function ST(title, lh, rh, L, R) {
    var keep = function (x) { return x.hd || x[1] === '' || (+x[1] || 0) !== 0; }; L = L.filter(keep); R = R.filter(keep);
    var n = Math.max(L.length, R.length), i, h = '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl" style="min-width:560px"><tr><th colspan="4" style="text-align:left;font-size:12px">' + title + '</th></tr><tr><th>' + lh + '</th><th style="text-align:right">₹</th><th>' + rh + '</th><th style="text-align:right">₹</th></tr>';
    function c(x) { if (!x) return '<td></td><td></td>'; if (x.hd) return '<td colspan="2"><i class="oc-small" style="font-weight:700">' + x.hd + '</i></td>'; return '<td>' + x[0] + '</td>' + cell(x[1], 'td'); }
    for (i = 0; i < n; i++) h += '<tr>' + c(L[i]) + c(R[i]) + '</tr>';
    return h + '<tr style="font-weight:700;background:#faf6ec"><td>Total</td>' + cell(sum(L.filter(function (x) { return !x.hd; }), 1), 'td') + '<td>Total</td>' + cell(sum(R.filter(function (x) { return !x.hd; }), 1), 'td') + '</tr></table></div>';
  }
  function sub(a, b) { return '<br><span class="oc-small">' + a + '</span>' + (b ? '<br><span class="oc-small">' + b + '</span>' : ''); }

  /* ------------------------------------------------------------------ the trial balance of Arjun Stores (31 March 2026), used by the topics and the labs
     w: where it goes (T trading, P profit and loss, B balance sheet); g: balance-sheet group; o: order of liquidity (smaller = more liquid) */
  var TB = [
    { k: 'os', n: 'Opening stock', a: 40000, d: 1, w: 'T', why: 'stock at the start is part of the cost of goods sold' },
    { k: 'pu', n: 'Purchases', a: 320000, d: 1, w: 'T', why: 'goods bought for resale: cost of goods sold' },
    { k: 'sr', n: 'Sales returns (returns inwards)', a: 10000, d: 1, w: 'T', why: 'deducted from sales in the trading account' },
    { k: 'wg', n: 'Wages', a: 25000, d: 1, w: 'T', why: 'a direct expense of making or handling goods' },
    { k: 'ci', n: 'Carriage inwards', a: 6000, d: 1, w: 'T', why: 'cost of bringing purchases in: a direct expense' },
    { k: 'sa', n: 'Salaries', a: 48000, d: 1, w: 'P', op: 1, why: 'an office and administration expense' },
    { k: 're', n: 'Rent', a: 24000, d: 1, w: 'P', op: 1, why: 'an office and administration expense' },
    { k: 'ad', n: 'Advertisement', a: 12000, d: 1, w: 'P', op: 1, why: 'a selling and distribution expense' },
    { k: 'co', n: 'Carriage outwards', a: 5000, d: 1, w: 'P', op: 1, why: 'cost of delivering goods sold: a selling expense' },
    { k: 'da', n: 'Discount allowed', a: 3000, d: 1, w: 'P', op: 1, why: 'a selling (financial) expense' },
    { k: 'de', n: 'Depreciation', a: 10000, d: 1, w: 'P', op: 1, why: 'an indirect expense; already deducted from machinery' },
    { k: 'il', n: 'Interest on loan', a: 9000, d: 1, w: 'P', op: 0, why: 'a financial expense, not from operations' },
    { k: 'lf', n: 'Loss by fire', a: 6000, d: 1, w: 'P', op: 0, why: 'an abnormal loss, not from operations' },
    { k: 'dr', n: 'Drawings', a: 30000, d: 1, w: 'B', why: 'deducted from capital in the balance sheet' },
    { k: 'db', n: 'Debtors', a: 90000, d: 1, w: 'B', g: 'ca', o: 3, why: 'a current asset' },
    { k: 'ch', n: 'Cash in hand', a: 12000, d: 1, w: 'B', g: 'ca', o: 1, why: 'a current asset, the most liquid' },
    { k: 'cb', n: 'Cash at bank', a: 58000, d: 1, w: 'B', g: 'ca', o: 2, why: 'a current asset' },
    { k: 'fu', n: 'Furniture', a: 60000, d: 1, w: 'B', g: 'fa', o: 6, why: 'a fixed asset' },
    { k: 'ma', n: 'Machinery', a: 190000, d: 1, w: 'B', g: 'fa', o: 7, why: 'a fixed asset' },
    { k: 'iv', n: 'Investments', a: 40000, d: 1, w: 'B', g: 'inv', o: 5, why: 'an asset: investments' },
    { k: 'lb', n: 'Land and building', a: 200000, d: 1, w: 'B', g: 'fa', o: 8, why: 'a fixed asset, the least liquid' },
    { k: 'sl', n: 'Sales', a: 510000, d: 0, w: 'T', why: 'revenue from goods sold: credit side of trading' },
    { k: 'pr', n: 'Purchase returns (returns outwards)', a: 8000, d: 0, w: 'T', why: 'deducted from purchases in the trading account' },
    { k: 'dc', n: 'Discount received', a: 8000, d: 0, w: 'P', op: 1, why: 'an income: credit side of profit and loss' },
    { k: 'ii', n: 'Interest on investments', a: 4000, d: 0, w: 'P', op: 0, why: 'a non-operating income' },
    { k: 'cr', n: 'Creditors', a: 75000, d: 0, w: 'B', g: 'cl', o: 2, why: 'a current liability' },
    { k: 'bp', n: 'Bills payable', a: 25000, d: 0, w: 'B', g: 'cl', o: 1, why: 'a current liability, payable soonest' },
    { k: 'lo', n: 'Loan from bank (5 years)', a: 100000, d: 0, w: 'B', g: 'll', o: 3, why: 'a long-term liability' },
    { k: 'cp', n: 'Capital', a: 468000, d: 0, w: 'B', g: 'cap', o: 4, why: 'the owner’s claim: liabilities side' }];
  /* the trial balance as it stands: v 'out' = closing stock given outside it; v 'in' = closing stock inside it and purchases adjusted */
  function tbItems(v, cs) {
    var it = TB.map(function (x) { return Object.assign({}, x); });
    if (v === 'in') {
      it = it.filter(function (x) { return x.k !== 'os'; });
      it.forEach(function (x) { if (x.k === 'pu') { x.n = 'Adjusted purchases'; x.a = 40000 + 320000 - cs; x.why = 'opening stock + purchases − closing stock, already worked out'; } });
      it.splice(it.map(function (x) { return x.k; }).indexOf('sl'), 0, { k: 'cs', n: 'Closing stock', a: cs, d: 1, w: 'B', g: 'ca', o: 4, why: 'inside the trial balance: purchases are already adjusted, so it goes only to the balance sheet' });
    }
    return it;
  }
  /* trading, profit and loss and balance sheet from the items; order 'liq' or 'perm'; grouped headings or not */
  function statements(v, cs, order, grouped) {
    var it = tbItems(v, cs), A = {}; it.forEach(function (x) { A[x.k] = x.a; });
    var pur = A.pu, net = pur - A.pr, ns = A.sl - A.sr;
    var tl = [], tr = [];
    if (A.os) tl.push(['To Opening stock', A.os]);
    tl.push(['To ' + (v === 'in' ? 'Adjusted purchases' : 'Purchases') + ' ' + grp(pur) + sub('Less: Purchase returns ' + grp(A.pr)), net]);
    tl.push(['To Wages', A.wg], ['To Carriage inwards', A.ci]);
    tr.push(['By Sales ' + grp(A.sl) + sub('Less: Sales returns ' + grp(A.sr)), ns]);
    if (v !== 'in') tr.push(['By Closing stock', cs]);
    var gp = sum(tr, 1) - sum(tl, 1);
    if (gp >= 0) tl.push(['To Gross profit c/d', gp]); else tr.push(['By Gross loss c/d', -gp]);
    var pe = it.filter(function (x) { return x.w === 'P' && x.d; }), pi = it.filter(function (x) { return x.w === 'P' && !x.d; });
    var pl = [], pr = [];
    if (gp < 0) pl.push(['To Gross loss b/d', -gp]);
    pe.forEach(function (x) { pl.push(['To ' + x.n, x.a]); });
    if (gp >= 0) pr.push(['By Gross profit b/d', gp]);
    pi.forEach(function (x) { pr.push(['By ' + x.n, x.a]); });
    var np = sum(pr, 1) - sum(pl, 1);
    if (np >= 0) pl.push(['To Net profit (transferred to capital)', np]); else pr.push(['By Net loss (transferred to capital)', -np]);
    var opx = pe.filter(function (x) { return x.op; }), opi = pi.filter(function (x) { return x.op; }), op = gp + sum(opi.map(function (x) { return [x.a]; }), 0) - sum(opx.map(function (x) { return [x.a]; }), 0);
    var capRow = ['Capital ' + grp(A.cp) + sub((np >= 0 ? 'Add: Net profit ' : 'Less: Net loss ') + grp(Math.abs(np)), 'Less: Drawings ' + grp(A.dr)), A.cp + np - A.dr];
    var liab = it.filter(function (x) { return x.w === 'B' && !x.d && x.k !== 'cp'; }), asst = it.filter(function (x) { return x.w === 'B' && x.d && x.k !== 'dr'; });
    if (v !== 'in') asst.push({ k: 'cs', n: 'Closing stock', a: cs, g: 'ca', o: 4 });
    var sgn = order === 'perm' ? -1 : 1;
    var LG = order === 'perm' ? [['cap', 'Capital'], ['ll', 'Long-term liabilities'], ['cl', 'Current liabilities']] : [['cl', 'Current liabilities'], ['ll', 'Long-term liabilities'], ['cap', 'Capital']];
    var AG = order === 'perm' ? [['fa', 'Fixed assets'], ['inv', 'Investments'], ['ca', 'Current assets']] : [['ca', 'Current assets'], ['inv', 'Investments'], ['fa', 'Fixed assets']];
    var L = [], R = [];
    LG.forEach(function (gr) { if (grouped) L.push({ hd: gr[1] }); if (gr[0] === 'cap') L.push(capRow); else liab.filter(function (x) { return x.g === gr[0]; }).sort(function (a, b) { return sgn * (a.o - b.o); }).forEach(function (x) { L.push([x.n, x.a]); }); });
    AG.forEach(function (gr) { if (grouped) R.push({ hd: gr[1] }); asst.filter(function (x) { return x.g === gr[0]; }).sort(function (a, b) { return sgn * (a.o - b.o); }).forEach(function (x) { R.push([x.n, x.a]); }); });
    return { gp: gp, np: np, op: op, ns: ns, cap: A.cp + np - A.dr,
      tr: ST('Trading Account of Arjun Stores for the year ended 31 March 2026', 'Dr. Particulars', 'Cr. Particulars', tl, tr),
      pl: ST('Profit and Loss Account for the year ended 31 March 2026', 'Dr. Particulars', 'Cr. Particulars', pl, pr),
      bs: ST('Balance Sheet of Arjun Stores as at 31 March 2026 (order of ' + (order === 'perm' ? 'permanence' : 'liquidity') + ')', 'Liabilities', 'Assets', L, R) };
  }
  function tbTable(v, cs) {
    var it = tbItems(v, cs), dr = it.filter(function (x) { return x.d; }), cr = it.filter(function (x) { return !x.d; }), rows = dr.map(function (x) { return [x.n, x.a, '']; }).concat(cr.map(function (x) { return [x.n, '', x.a]; }));
    rows.push({ tot: 1, c: ['Total', sum(dr.map(function (x) { return [x.a]; }), 0), sum(cr.map(function (x) { return [x.a]; }), 0)] });
    return tbl(['Trial balance of Arjun Stores as at 31 March 2026', 'Dr (₹)', 'Cr (₹)'], rows);
  }
  var EX = statements('out', 55000, 'liq', true), EXP = statements('out', 55000, 'perm', true);

  var OPEN_J = J([{ d: '2025 Apr 1', dr: [['Cash A/c', 15000], ['Bank A/c', 85000], ['Debtors A/c', 60000], ['Stock A/c', 75000], ['Furniture A/c', 40000], ['Machinery A/c', 225000]], cr: [['Creditors A/c', 70000], ['Bills Payable A/c', 30000], ['Loan A/c', 100000], ['Capital A/c', 300000]], n: 'Being balances brought forward from the last year' }]);
  var CMP_EXP = [['Benefit', 'Over several years', 'Used up within the year'], ['Nature', 'Non-recurring; buys or improves a fixed asset', 'Recurring; keeps the business running'],
    ['Earning capacity', 'Creates or increases it', 'Only maintains it'], ['Shown in', 'Balance sheet (as an asset)', 'Trading or Profit and Loss Account'], ['Examples', 'Buying machinery, installing it, extending a building', 'Wages, rent, repairs, salaries, carriage']];
  var CMP_REC = [['Source', 'Owner’s capital, loans, sale of fixed assets', 'Sale of goods and services, commission, interest, rent'], ['Nature', 'Non-recurring', 'Recurring, from normal operations'],
    ['Effect', 'Increases a liability or reduces an asset', 'Increases profit'], ['Shown in', 'Balance sheet (the profit or loss on a sale goes to the Profit and Loss Account)', 'Trading or Profit and Loss Account']];
  function cmp(head, rows) { return tbl(['Basis'].concat(head), rows.map(function (r) { return ['<b>' + r[0] + '</b>', esc(r[1]), esc(r[2])]; }), 540); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'meaning', icon: '📊', name: 'Financial statements: meaning, objectives and importance',
      idea: 'At the end of the accounting period the balances in the trial balance are arranged into **financial statements**. For a sole proprietorship these are the **Trading and Profit and Loss Account** (the income statement), which shows the profit or loss of the period, and the **Balance Sheet** (the position statement), which shows the assets, liabilities and capital on the last day of the period. Their **objectives**: to find the profit or loss, to show the financial position, to give information to people who decide (owner, lenders, creditors, government, employees), and to help compare one year with another. Their **importance**: the owner sees how the business did, lenders and creditors judge whether they will be paid, the government assesses tax, and the owner plans the next year.',
      f: [['Trading and Profit and Loss Account = income statement for a period', 'answers “how much did the business earn?”'],
        ['Balance Sheet = position statement on a date', 'answers “what does it own and owe on this date?”'],
        ['Objectives: profit or loss, financial position, information for decisions, comparison', 'four points for a 3 or 4 mark answer'],
        ['Users: owner, management, creditors, lenders, investors, government, employees', 'say what each needs to know']],
      ex: [{ q: 'Which statement answers each question for Arjun Stores: (a) What profit did we make this year? (b) How much do we owe suppliers today? (c) Did the cost of goods sold rise? (d) What is the owner’s capital at the year end?', s: ['(a) Profit and Loss Account (net profit).', '(b) Balance Sheet (creditors, a current liability).', '(c) Trading Account (cost of goods sold and gross profit).', '(d) Balance Sheet (capital after adding profit and deducting drawings).'] }],
      rules: [['The income statement covers a period; the balance sheet is on a date', 'Write “for the year ended 31 March 2026” on the accounts and “as at 31 March 2026” on the balance sheet.'],
        ['Financial statements are prepared from the trial balance', 'Items not in the trial balance (such as closing stock) are given as extra information.'],
        ['The balance sheet is a statement, not an account', 'It has no Dr. and Cr. and no “To” or “By”.']],
      hooks: [['“Period vs Point”', 'Profit and Loss covers a period; the Balance Sheet is a point in time.'], ['“Earn and Own”', 'Income statement: what you earned. Balance sheet: what you own and owe.']],
      mist: ['Heading the balance sheet “for the year ended”.', 'Writing “To” and “By” in a balance sheet.', 'Calling the balance sheet an account.'],
      board: 'MCQ and short answers on the meaning, objectives and users; assertion-reason such as “The balance sheet is a statement, not an account”.', sim: 'fromtb' },
    { id: 'capexp', icon: '🏗️', name: 'Capital and revenue expenditure',
      idea: '**Capital expenditure** buys or improves a fixed asset, or increases the earning capacity of the business; its benefit lasts more than one year, it is non-recurring, and it is shown in the balance sheet. **Revenue expenditure** is spent on running the business day to day; its benefit is used up within the year, it is recurring, and it goes to the Trading or Profit and Loss Account. The same payment can be either, depending on what it does: repairs that keep a machine working are revenue; an overhaul that raises its output is capital.',
      f: [['Capital expenditure → balance sheet (added to the asset)', 'benefit over years; creates or increases earning capacity'],
        ['Revenue expenditure → Trading or Profit and Loss Account', 'benefit within the year; maintains earning capacity'],
        ['Test: “Does it add to or improve a fixed asset, or just keep the business running?”', 'the one question that settles most cases']],
      extra: function () { return '<h3 class="oc-sub">↔️ Capital vs revenue expenditure</h3>' + cmp(['Capital expenditure', 'Revenue expenditure'], CMP_EXP); },
      ex: [{ q: 'Classify for Meena Traders: (a) machine bought ₹2,00,000; (b) wages paid to install it ₹6,000; (c) wages to factory workers ₹40,000; (d) repairs to the machine ₹3,000; (e) extension of the shop ₹1,50,000; (f) whitewashing the shop ₹5,000.', s: ['(a) Capital: a fixed asset.', '(b) Capital: installation is part of the cost of the machine.', '(c) Revenue: a direct expense of the year (trading account).', '(d) Revenue: keeps the machine working.', '(e) Capital: increases the size and earning capacity of the shop.', '(f) Revenue: routine upkeep.'] }],
      rules: [['Wages are revenue expenditure', 'Wages paid to install a new machine or to build an asset are capital expenditure.'],
        ['Repairs are revenue expenditure', 'Repairs to a second-hand asset to make it usable when bought are capital (part of its cost).'],
        ['Legal fees are revenue', 'Legal charges paid to buy land or a building are capital.']],
      hooks: [['“Build or Run?”', 'Build or improve an asset: capital. Run the business: revenue.'], ['“One year rule”', 'Benefit over one year: capital; within a year: revenue.']],
      mist: ['Treating installation wages as a revenue expense.', 'Treating an overhaul that increases capacity as repairs.', 'Charging capital expenditure to the Profit and Loss Account.'],
      board: 'A classification question (5 to 8 items, 3 or 4 marks) with reasons; a difference table; MCQ on tricky items like installation wages.', sim: 'cvr' },
    { id: 'receipts', icon: '💰', name: 'Capital and revenue receipts',
      idea: '**Capital receipts** do not come from the normal operations of the business: capital brought in by the owner, loans taken, and money received from the sale of fixed assets or investments. They are non-recurring and affect the balance sheet. **Revenue receipts** come from normal operations: sale of goods, commission, interest, rent and discount received. They are recurring and are credited to the Trading or Profit and Loss Account. When a fixed asset is sold, the money received is a capital receipt, but the **profit or loss** on the sale is taken to the Profit and Loss Account.',
      f: [['Capital receipts: capital introduced, loans, sale of fixed assets or investments', 'balance sheet'],
        ['Revenue receipts: sales, commission, interest, rent, discount received', 'Trading or Profit and Loss Account'],
        ['Profit (loss) on sale of a fixed asset = Sale price − Book value', 'to the Profit and Loss Account, even though the sale price is a capital receipt']],
      extra: function () { return '<h3 class="oc-sub">↔️ Capital vs revenue receipts</h3>' + cmp(['Capital receipts', 'Revenue receipts'], CMP_REC); },
      ex: [{ q: 'Arjun Stores sold old furniture with a book value of ₹15,000 for ₹12,000, received commission ₹7,000 and took a bank loan of ₹1,00,000. Classify each and show where it goes.', s: ['Furniture sale ₹12,000: capital receipt; the furniture (₹15,000) leaves the balance sheet.', 'Loss on sale = 15,000 − 12,000 = **₹3,000**, debited to the Profit and Loss Account.', 'Commission ₹7,000: revenue receipt, credited to the Profit and Loss Account.', 'Bank loan ₹1,00,000: capital receipt, a liability in the balance sheet.'] }],
      rules: [['Sale of goods is a revenue receipt', 'Sale of a fixed asset is a capital receipt, though it brings cash in the same way.'],
        ['Capital receipts are not income', 'A loan must be repaid; capital belongs to the owner.']],
      hooks: [['“Selling what you trade vs selling what you use”', 'Goods: revenue receipt. Furniture you use: capital receipt.'], ['“Borrowed or brought in: capital”', 'Loans and owner’s capital are capital receipts.']],
      mist: ['Crediting the full sale price of furniture to the Profit and Loss Account.', 'Showing a loan as income.', 'Treating owner’s additional capital as a revenue receipt.'],
      board: 'Classification MCQs and short answers; 3-mark questions combining a sale of a fixed asset with the profit or loss on it.', sim: 'cvr' },
    { id: 'deferred', icon: '⏳', name: 'Deferred revenue expenditure',
      idea: '**Deferred revenue expenditure** is revenue in nature, but so large and with a benefit expected over a few years that the textbook spreads it: a part is written off to the Profit and Loss Account each year, and the part not yet written off is shown on the assets side of the balance sheet. A heavy advertising campaign to launch a new product is the usual example. Note: current Accounting Standards require most such costs, like advertising, to be written off in the year they are spent; learn the textbook treatment for the exam and know this point.',
      f: [['Amount written off each year = Total expenditure ÷ Years of benefit', 'the textbook treatment'],
        ['Not written off = shown on the assets side', 'until fully written off'],
        ['Examples: heavy advertising for a new product, large research on a new process', 'revenue nature, benefit over a few years']],
      ex: [{ q: 'Meena Traders spent ₹6,00,000 on a campaign to launch a new product, expected to benefit 3 years. Show the treatment for year 1.', s: ['Written off in year 1 = 6,00,000 ÷ 3 = **₹2,00,000** (Profit and Loss Account, debit side).', 'Not yet written off = **₹4,00,000**, shown on the assets side as deferred revenue expenditure.', 'Year 2 writes off another ₹2,00,000; the balance falls to ₹2,00,000.'] }],
      rules: [['It is revenue expenditure with a delayed write-off', 'It is not a fixed asset: it cannot be sold.'],
        ['Write it off over the years of benefit', 'Current Accounting Standards now require most such costs to be written off at once.']],
      hooks: [['“Revenue, spread thin”', 'Revenue nature, spread over a few years.']],
      mist: ['Calling a heavy advertising campaign capital expenditure.', 'Writing off the whole amount in the textbook question that says it benefits 3 years.'],
      board: 'MCQ and a short note with an example; it often appears inside a classification question.', sim: 'cvr' },
    { id: 'opening', icon: '🚪', name: 'The opening journal entry',
      idea: 'The books of a new accounting year begin with the balances of the last balance sheet. The **opening entry** debits every asset account and credits every liability account and the capital account. Capital is the balancing figure: Capital = Assets − Liabilities. The entry is passed in the journal proper on the first day of the year.',
      f: [['Asset accounts Dr. To Liability accounts To Capital A/c', 'on the first day of the new year'],
        ['Capital = Total assets − Total liabilities', 'when capital is not given, find it as the balancing figure'],
        ['A bank overdraft is a liability', 'credit it in the opening entry, do not debit it']],
      ex: [{ q: 'On 1 April 2025 Meena Traders had: cash ₹15,000, bank ₹85,000, debtors ₹60,000, stock ₹75,000, furniture ₹40,000, machinery ₹2,25,000, creditors ₹70,000, bills payable ₹30,000, loan ₹1,00,000. Pass the opening entry.', s: ['Total assets = 15,000 + 85,000 + 60,000 + 75,000 + 40,000 + 2,25,000 = **₹5,00,000**.', 'Total liabilities = 70,000 + 30,000 + 1,00,000 = **₹2,00,000**.', 'Capital = 5,00,000 − 2,00,000 = **₹3,00,000**. Debits ₹5,00,000 = credits ₹5,00,000.'], h: OPEN_J }],
      rules: [['Capital is credited in the opening entry', 'If liabilities exceed assets, capital is negative and is debited (a deficiency).'],
        ['Use the balances, not the transactions, of the last year', 'Nominal accounts (expenses and incomes) have no balances to carry forward; they were closed to the Profit and Loss Account.']],
      hooks: [['“Assets debit, the rest credit”', 'Liabilities and capital are credited.']],
      mist: ['Debiting a bank overdraft as if it were a bank balance.', 'Carrying an expense balance into the opening entry.', 'Forgetting to find capital as the balancing figure.'],
      board: 'A 3-mark question: pass the opening entry from a list of balances, finding capital.', sim: 'opening' },
    { id: 'trading', icon: '🏪', name: 'Trading account and gross profit',
      idea: 'The **Trading Account** finds the **gross profit**: the difference between net sales and the cost of goods sold. On the debit side go opening stock, purchases (less purchase returns) and **direct expenses**: costs of buying goods and getting them ready for sale (wages, carriage inwards, freight inwards, fuel and power, factory lighting, octroi, import duty, dock charges, royalty on production). On the credit side go sales (less sales returns) and closing stock. If the credit side is larger, the difference is gross profit; if smaller, gross loss. It is carried down to the Profit and Loss Account.',
      f: [['Cost of goods sold = Opening stock + Net purchases + Direct expenses − Closing stock', 'the cost of the goods actually sold'],
        ['Net sales = Sales − Sales returns · Net purchases = Purchases − Purchase returns', 'returns are deducted inside the account'],
        ['Gross profit = Net sales − Cost of goods sold', 'carried down to the Profit and Loss Account'],
        ['Closing stock (outside the trial balance) → credit of Trading A/c and assets side of the balance sheet', 'the only adjustment in this chapter']],
      ex: [{ q: 'Prepare the Trading Account of Arjun Stores for the year ended 31 March 2026: opening stock ₹40,000, purchases ₹3,20,000, purchase returns ₹8,000, wages ₹25,000, carriage inwards ₹6,000, sales ₹5,10,000, sales returns ₹10,000, closing stock ₹55,000.', s: ['Net purchases = 3,20,000 − 8,000 = ₹3,12,000; net sales = 5,10,000 − 10,000 = ₹5,00,000.', 'Cost of goods sold = 40,000 + 3,12,000 + 25,000 + 6,000 − 55,000 = **₹3,28,000**.', 'Gross profit = 5,00,000 − 3,28,000 = **₹1,72,000**. Both sides total ₹5,55,000.'], h: EX.tr }],
      rules: [['Direct expenses go to the trading account', '“Wages and salaries” written together go to the trading account; “salaries and wages” go to the profit and loss account (a common textbook convention).'],
        ['Carriage inwards is a direct expense', 'Carriage outwards is a selling expense (profit and loss); carriage on a fixed asset is added to the asset.'],
        ['Closing stock is credited to the trading account', 'If it appears inside the trial balance, purchases are already adjusted: show it only in the balance sheet.']],
      hooks: [['“In for Trading, Out for Profit and Loss”', 'Carriage inwards to trading, carriage outwards to profit and loss.'], ['“OPD − C”', 'Opening stock + Purchases + Direct expenses − Closing stock = cost of goods sold.']],
      mist: ['Putting carriage outwards in the trading account.', 'Showing returns as separate items instead of deducting them.', 'Forgetting closing stock on the credit side.'],
      board: 'The trading account is part of every 6-mark final-accounts question; short numericals on cost of goods sold and gross profit.', sim: 'trading' },
    { id: 'pl', icon: '📈', name: 'Profit and loss account: operating profit and net profit',
      idea: 'The **Profit and Loss Account** starts with gross profit (credit) and charges all **indirect expenses**: office and administration (salaries, rent, office expenses, printing and stationery, insurance, audit fees), selling and distribution (advertisement, carriage outwards, commission on sales, bad debts), financial (interest on loan, discount allowed, bank charges), depreciation, and losses (loss by fire, loss on sale of assets). Incomes such as discount received, commission, rent and interest received are credited. The balance is **net profit** (or net loss), transferred to capital. **Operating profit** is the profit from normal operations only: net profit before non-operating expenses (interest on loan, loss by fire, loss on sale of assets) and non-operating incomes (interest on investments, dividend, profit on sale of assets).',
      f: [['Net profit = Gross profit + Other incomes − Indirect expenses', 'balance of the Profit and Loss Account'],
        ['Operating profit = Net profit + Non-operating expenses − Non-operating incomes', 'the textbook definition'],
        ['Operating profit = Gross profit + Operating incomes − Operating expenses', 'the same figure, worked forward'],
        ['Net profit → added to capital in the balance sheet (net loss → deducted)', 'the link between the two statements']],
      ex: [{ q: 'Continue with Arjun Stores: gross profit ₹1,72,000; salaries ₹48,000, rent ₹24,000, advertisement ₹12,000, carriage outwards ₹5,000, discount allowed ₹3,000, depreciation ₹10,000, interest on loan ₹9,000, loss by fire ₹6,000; discount received ₹8,000, interest on investments ₹4,000. Find operating profit and net profit.', s: ['Operating expenses = 48,000 + 24,000 + 12,000 + 5,000 + 3,000 + 10,000 = ₹1,02,000.', 'Operating profit = 1,72,000 + 8,000 − 1,02,000 = **₹78,000**.', 'Net profit = 78,000 − 9,000 − 6,000 + 4,000 = **₹67,000**. Both sides total ₹1,84,000.'], h: EX.pl }],
      rules: [['All indirect expenses and losses go to the profit and loss account', 'A loss on sale of a fixed asset goes there too; the sale price does not.'],
        ['Interest on loan and loss by fire are non-operating', 'Textbooks differ on a few items (for example commission received); follow your teacher’s book and state your assumption.'],
        ['Net profit is added to capital', 'Do not add it to any other liability.']],
      hooks: [['“Gross, then Operating, then Net”', 'Three profits, each one step further down.'], ['“Fire and Finance are outside”', 'Loss by fire and interest on loan sit outside operating profit.']],
      mist: ['Putting wages in the profit and loss account and salaries in trading.', 'Including interest on loan in operating expenses.', 'Forgetting to carry gross profit down as “By Gross profit b/d”.'],
      board: 'Part of every 6-mark final-accounts question; short questions on operating profit (3 or 4 marks) and on classifying expenses.', sim: 'pl' },
    { id: 'bs', icon: '🧮', name: 'Balance sheet: meaning and need',
      idea: 'The **Balance Sheet** is a statement of the assets, liabilities and capital of the business on a date. It is needed to know the financial position: what the business owns, what it owes, the owner’s capital, whether it can pay its short-term debts, and how much of the business is financed by the owner and by outsiders. It follows the accounting equation: Assets = Liabilities + Capital. Closing capital = Opening capital + Net profit (or − Net loss) + Additional capital − Drawings.',
      f: [['Assets = Liabilities + Capital', 'the two sides must agree'],
        ['Closing capital = Opening capital + Net profit + Additional capital − Drawings', 'net loss is deducted'],
        ['Assets: fixed (non-current), investments, current · Liabilities: long-term, current', 'the groups used in grouping and marshalling'],
        ['Heading: “Balance Sheet of ... as at 31 March 2026”', '“as at”, not “for the year ended”']],
      ex: [{ q: 'Arjun Stores: capital ₹4,68,000, net profit ₹67,000, drawings ₹30,000. Find closing capital and check the balance sheet total.', s: ['Closing capital = 4,68,000 + 67,000 − 30,000 = **₹5,05,000**.', 'Liabilities: capital 5,05,000 + loan 1,00,000 + creditors 75,000 + bills payable 25,000 = **₹7,05,000**.', 'Assets: 2,00,000 + 1,90,000 + 60,000 + 40,000 + 55,000 + 90,000 + 58,000 + 12,000 = **₹7,05,000**. They agree.'], h: EX.bs }],
      rules: [['Drawings are deducted from capital', 'They are never shown as an asset.'],
        ['Closing stock appears as a current asset', 'Opening stock does not appear in the balance sheet: it has been used in the trading account.']],
      hooks: [['“Own = Owe + Owner”', 'Assets equal liabilities plus capital.']],
      mist: ['Showing drawings as an asset.', 'Showing opening stock in the balance sheet.', 'Writing “To” and “By” in the balance sheet.'],
      board: 'Part of every 6-mark final-accounts question; short questions on the need for a balance sheet and on closing capital.', sim: 'bs' },
    { id: 'marshal', icon: '🗂️', name: 'Grouping and marshalling: liquidity and permanence',
      idea: '**Grouping** puts items of a similar nature under one heading: current assets, investments, fixed assets; current liabilities, long-term liabilities, capital. **Marshalling** is the order in which they are shown. In the **order of liquidity** assets run from the most easily turned into cash (cash in hand) to the least (land and building), and liabilities from those to be paid soonest (bills payable, creditors) to capital. In the **order of permanence** the order is reversed: fixed assets first, cash last; capital first, current liabilities last. Use one order consistently on both sides.',
      f: [['Liquidity, assets: Cash in hand, Cash at bank, Bills receivable, Debtors, Closing stock, Prepaid expenses, Investments, Furniture, Plant and machinery, Land and building, Goodwill', 'most liquid first'],
        ['Liquidity, liabilities: Bank overdraft, Bills payable, Creditors, Outstanding expenses, Long-term loans, Capital', 'payable soonest first'],
        ['Permanence: the same lists, reversed', 'capital and fixed assets first'],
        ['Current assets: cash or turned into cash within a year · Current liabilities: payable within a year', 'the test for grouping']],
      ex: [{ q: 'Show the balance sheet of Arjun Stores in the order of permanence.', s: ['Liabilities: capital first, then the long-term loan, then creditors and bills payable.', 'Assets: land and building, machinery, furniture, investments, then closing stock, debtors, bank and cash.', 'The totals (₹7,05,000) are the same in both orders: only the arrangement changes.'], h: EXP.bs }],
      rules: [['Use the same order on both sides', 'Do not mix liquidity on one side and permanence on the other.'],
        ['Banks and many businesses use the order of liquidity', 'Companies in Class 12 use the vertical format of Schedule III of the Companies Act, 2013.']],
      hooks: [['“Liquid: cash comes first”', 'Order of liquidity starts with cash.'], ['“Permanent: what stays longest comes first”', 'Order of permanence starts with land and building, and capital.']],
      mist: ['Mixing the two orders.', 'Putting closing stock among fixed assets.', 'Grouping a long-term loan as a current liability.'],
      board: 'MCQ and short questions on grouping and marshalling, and presenting a balance sheet in a stated order (part of a 6-mark question).',
      ahead: 'In Class 12, company balance sheets follow the vertical format of Schedule III, with equity and liabilities first and assets second.', sim: 'bs' },
    { id: 'fromtb', icon: '🧾', name: 'Preparing final accounts from a trial balance (closing stock only)',
      idea: 'To prepare the statements, take each item of the trial balance **once** to its place: direct expenses, stock, purchases and sales to the Trading Account; indirect expenses, losses and incomes to the Profit and Loss Account; assets, liabilities, capital and drawings to the Balance Sheet. In this chapter the only extra information is **closing stock**, which is given outside the trial balance and so is shown **twice**: on the credit side of the Trading Account and as a current asset. If closing stock is inside the trial balance (with adjusted purchases), show it only in the balance sheet. The adjustments for outstanding and prepaid items, depreciation and provisions come in Financial Statements II.',
      f: [['Every trial balance item is used once', 'tick each item as you use it'],
        ['Information outside the trial balance is used twice', 'closing stock: Trading A/c credit and balance sheet asset'],
        ['Closing stock inside the trial balance → balance sheet only', 'purchases are already adjusted'],
        ['Order of work: Trading → Profit and Loss → Balance Sheet', 'gross profit feeds net profit, which feeds capital']],
      ex: [{ q: 'From the trial balance of Arjun Stores (below) and closing stock of ₹55,000, prepare the Trading and Profit and Loss Account for the year ended 31 March 2026 and the Balance Sheet as at that date.', s: ['Check the trial balance: debit and credit totals are both ₹11,98,000.', 'Trading Account: gross profit **₹1,72,000**.', 'Profit and Loss Account: net profit **₹67,000**.', 'Balance Sheet (order of liquidity): totals **₹7,05,000** on both sides.'], h: tbTable('out', 55000) + EX.tr + EX.pl + EX.bs }],
      rules: [['Each trial balance item is used once', 'Only items given outside the trial balance (closing stock here) are used twice.'],
        ['Depreciation inside the trial balance is only debited to profit and loss', 'The asset in the trial balance is already shown after depreciation, so do not deduct it again.']],
      hooks: [['“Inside once, outside twice”', 'Trial balance items once; extra information twice.'], ['“T, P, B”', 'Trading, then Profit and Loss, then Balance Sheet.']],
      mist: ['Showing closing stock inside the trial balance in the trading account too.', 'Deducting depreciation from an asset again when depreciation is already in the trial balance.', 'Leaving drawings out, or adding them to capital.'],
      board: 'The 6-mark question of this unit: trading and profit and loss account and balance sheet from a trial balance with closing stock (adjustments come in the next chapter).', ahead: 'Financial Statements II adds the adjustments: outstanding and prepaid expenses, accrued and advance income, depreciation, bad debts and provisions, abnormal loss, goods for personal use, interest on capital and manager’s commission.', sim: 'fromtb' }
  ];

  /* ------------------------------------------------------------------ lab helpers */
  var S = { tos: 40000, tpu: 320000, tpr: 8000, twg: 25000, tci: 6000, tsa: 510000, tsr: 10000, tcs: 55000,
    pgp: 172000, psa: 48000, pre: 24000, pad: 12000, pco: 5000, pda: 3000, pde: 10000, pdc: 8000, pil: 9000, plf: 6000, pii: 4000,
    bo: 'liq', bg: 'y', oc: 15000, ob: 85000, od: 60000, ost: 75000, ofu: 40000, om: 225000, ocr: 70000, obp: 30000, ol: 100000, ov: 'no',
    fv: 'out', fcs: 55000, fshow: 0 };
  var state = { tab: 'start', topic: T[0].id, sim: 'fromtb' };
  var SF = {};
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function showv(k) { var f = SF[k], v = S[k]; return f === 'inr' ? inr(v) : f === 'pct' ? v + '%' : f === 'yr' ? v + (v === 1 ? ' year' : ' years') : f === 'mo' ? v + (v === 1 ? ' month' : ' months') : f === 't' ? grp(v) + ' t' : String(v); }
  function slider(k, label, min, max, step, fmt) { SF[k] = fmt; return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + showv(k) + '</b></label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth || 300, h = c.clientHeight || 200; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h }; }
  function lab(g, s, x, y, col, al, fnt) { g.font = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 4, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function lakh(n) { return n >= 10000000 ? (n / 10000000).toFixed(2).replace(/\.?0+$/, '') + ' cr' : n >= 100000 ? (n / 100000).toFixed(1).replace(/\.0$/, '') + ' L' : grp(n); }
  var MADE_UP = '<p class="oc-small">Names and figures are made up for practice. Amounts are rounded to the nearest rupee. Accounting year: 1 April to 31 March.</p>';


  var SIM = {};
  function quizRows(list, prefix, names) {
    var ans = 0, ok = 0, rows = list.map(function (q, i) { var v = S[prefix + i]; if (v) { ans++; if (v === q[1]) ok++; } return [String(i + 1), v ? names[v] : '<span class="oc-small">not chosen</span>', v ? (v === q[1] ? '✅ ' : '❌ ') + '<b>' + names[q[1]] + '</b>: ' + q[2] : '<span class="oc-small">choose first</span>']; });
    return { ans: ans, ok: ok, html: tbl(['Item', 'Your answer', 'Check'], rows, 480) };
  }
  function quizHTML(list, prefix, names) { return list.map(function (q, i) { return '<div class="oc-ctl" style="margin:6px 0 10px"><label>' + (i + 1) + '. ' + q[0] + '</label>' + pills(prefix + i, Object.keys(names).map(function (k) { return [k, names[k]]; }), S[prefix + i]) + '</div>'; }).join(''); }

  /* 1 · capital or revenue */
  var CV = [['Purchase of a delivery van for ₹6,00,000', 'ce', 'a fixed asset with benefit over many years'],
    ['Petrol and servicing of the van ₹18,000', 're', 'keeps the van running this year'],
    ['Wages paid to install a new machine ₹12,000', 'ce', 'installation is part of the machine’s cost'],
    ['Campaign of ₹9,00,000 to launch a new product, expected to benefit three years', 'dre', 'revenue in nature but spread over the years of benefit (textbook treatment)'],
    ['Loan of ₹2,00,000 taken from a bank', 'cr', 'a liability, not income'],
    ['Sale of goods ₹4,50,000', 'rr', 'from normal operations'],
    ['Sale of old furniture for ₹15,000', 'cr', 'sale of a fixed asset (any profit or loss on it goes to profit and loss)'],
    ['Commission received ₹7,000', 'rr', 'a recurring income'],
    ['Additional capital brought in by the owner ₹1,00,000', 'cr', 'the owner’s capital, not income'],
    ['Repairs to the shop roof to keep it in use ₹20,000', 're', 'maintains, does not improve, the building'],
    ['Extension of the factory building ₹3,00,000', 'ce', 'increases earning capacity'],
    ['Interest received on investments ₹5,000', 'rr', 'a recurring income']];
  var CVN = { ce: 'Capital expenditure', re: 'Revenue expenditure', dre: 'Deferred revenue exp.', cr: 'Capital receipt', rr: 'Revenue receipt' };
  SIM.cvr = {
    html: function () { return '<p class="oc-small" style="margin-top:0">Meena Traders’ payments and receipts for the year. Classify each one.</p>' + quizHTML(CV, 'v', CVN) + '<div class="oc-out" id="o-v"></div>' + MADE_UP; },
    update: function () {
      var o = $('#o-v'); if (!o) return; var q = quizRows(CV, 'v', CVN);
      o.innerHTML = '<p style="margin:0">Answered ' + q.ans + ' of ' + CV.length + ', correct <b>' + q.ok + '</b>.</p>' + q.html +
        (q.ans === CV.length ? '<div class="' + (q.ok === CV.length ? 'oc-good' : 'oc-alert') + '">' + (q.ok === CV.length ? 'All correct. Ask “build or run?” for payments and “from operations or not?” for receipts.' : 'Check the ❌ items: payments that create or improve a fixed asset are capital; receipts that do not come from normal operations are capital.') + '</div>' : '');
    }
  };

  /* 2 · trading account builder */
  var TQ = [['Carriage outwards', 'P', 'delivering goods to customers is a selling expense'], ['Wages and salaries (shown together)', 'T', 'by convention the combined item goes to the trading account'],
    ['Freight paid on a new machine', 'B', 'added to the cost of the machine'], ['Factory lighting and power', 'T', 'a direct expense of production'], ['Office lighting', 'P', 'an office expense']];
  var TQN = { T: 'Trading A/c', P: 'Profit and Loss A/c', B: 'Balance sheet' };
  SIM.trading = {
    html: function () {
      return slider('tos', 'Opening stock', 0, 200000, 5000, 'inr') + slider('tpu', 'Purchases', 50000, 800000, 10000, 'inr') + slider('tpr', 'Purchase returns', 0, 50000, 1000, 'inr') + slider('twg', 'Wages', 0, 100000, 1000, 'inr') + slider('tci', 'Carriage inwards', 0, 30000, 1000, 'inr') +
        slider('tsa', 'Sales', 60000, 1200000, 10000, 'inr') + slider('tsr', 'Sales returns', 0, 50000, 1000, 'inr') + slider('tcs', 'Closing stock (given outside the trial balance)', 0, 200000, 5000, 'inr') +
        '<div class="oc-out" id="o-t"></div><h3 class="oc-sub" style="font-size:16px">Where does it go?</h3>' + quizHTML(TQ, 't', TQN) + '<div class="oc-out" id="o-tq"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-t'), oq = $('#o-tq'); if (!o || !oq) return;
      var np = S.tpu - S.tpr, ns = S.tsa - S.tsr, cogs = S.tos + np + S.twg + S.tci - S.tcs, gp = ns - cogs;
      var L = [['To Opening stock', S.tos], ['To Purchases ' + grp(S.tpu) + sub('Less: Purchase returns ' + grp(S.tpr)), np], ['To Wages', S.twg], ['To Carriage inwards', S.tci]], R = [['By Sales ' + grp(S.tsa) + sub('Less: Sales returns ' + grp(S.tsr)), ns], ['By Closing stock', S.tcs]];
      if (gp >= 0) L.push(['To Gross profit c/d', gp]); else R.push(['By Gross loss c/d', -gp]);
      o.innerHTML = '<p style="margin:0">Cost of goods sold = ' + inr(S.tos) + ' + ' + inr(np) + ' + ' + inr(S.twg) + ' + ' + inr(S.tci) + ' − ' + inr(S.tcs) + ' = <b>' + inr(cogs) + '</b>. Net sales <b>' + inr(ns) + '</b>.</p>' +
        ST('Trading Account of Arjun Stores for the year ended 31 March 2026', 'Dr. Particulars', 'Cr. Particulars', L, R) +
        '<div class="' + (gp >= 0 ? 'oc-good' : 'oc-alert') + '">' + (gp >= 0 ? 'Gross profit ' + inr(gp) + ', which is ' + (ns ? (gp / ns * 100).toFixed(1) : '0') + '% of net sales. It is carried down to the Profit and Loss Account.' : 'Gross loss ' + inr(-gp) + ': the goods sold cost more than they were sold for. It is carried down to the debit of the Profit and Loss Account.') + '</div>';
      var q = quizRows(TQ, 't', TQN); oq.innerHTML = '<p style="margin:0">Correct ' + q.ok + ' of ' + q.ans + ' answered.</p>' + q.html;
    }
  };

  /* 3 · profit and loss account with operating profit */
  var PLI = [['psa', 'Salaries', 1, 1], ['pre', 'Rent', 1, 1], ['pad', 'Advertisement', 1, 1], ['pco', 'Carriage outwards', 1, 1], ['pda', 'Discount allowed', 1, 1], ['pde', 'Depreciation', 1, 1], ['pil', 'Interest on loan', 1, 0], ['plf', 'Loss by fire', 1, 0], ['pdc', 'Discount received', 0, 1], ['pii', 'Interest on investments', 0, 0]];
  SIM.pl = {
    html: function () {
      return slider('pgp', 'Gross profit (from the trading account)', 0, 400000, 5000, 'inr') + PLI.map(function (x) { return slider(x[0], x[1] + (x[2] ? (x[3] ? ' (operating expense)' : ' (non-operating expense)') : (x[3] ? ' (operating income)' : ' (non-operating income)')), 0, x[0] === 'psa' ? 150000 : 60000, 1000, 'inr'); }).join('') +
        '<div class="oc-out" id="o-pl"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-pl'); if (!o) return;
      var L = [], R = [['By Gross profit b/d', S.pgp]], opx = 0, opi = 0, nox = 0, noi = 0;
      PLI.forEach(function (x) { var v = S[x[0]]; if (x[2]) { L.push(['To ' + x[1], v]); if (x[3]) opx += v; else nox += v; } else { R.push(['By ' + x[1], v]); if (x[3]) opi += v; else noi += v; } });
      var np = sum(R, 1) - sum(L, 1); if (np >= 0) L.push(['To Net profit (transferred to capital)', np]); else R.push(['By Net loss (transferred to capital)', -np]);
      var op = S.pgp + opi - opx, op2 = np + nox - noi;
      o.innerHTML = ST('Profit and Loss Account for the year ended 31 March 2026', 'Dr. Particulars', 'Cr. Particulars', L, R) +
        '<div class="oc-two" style="margin-top:10px"><div class="oc-card"><span class="oc-chip">Operating profit, forward</span><p style="margin-top:6px">Gross profit ' + inr(S.pgp) + ' + operating income ' + inr(opi) + ' − operating expenses ' + inr(opx) + ' = <b>' + inr(op) + '</b></p></div>' +
        '<div class="oc-card"><span class="oc-chip">Operating profit, backward</span><p style="margin-top:6px">Net ' + (np >= 0 ? 'profit ' + inr(np) : 'loss ' + inr(-np) + ' (as −)') + ' + non-operating expenses ' + inr(nox) + ' − non-operating income ' + inr(noi) + ' = <b>' + inr(op2) + '</b></p></div></div>' +
        '<div class="' + (np >= 0 ? 'oc-good' : 'oc-alert') + '">' + (op === op2 ? 'Both ways give the same operating profit. ' : '') + (np >= 0 ? 'Net profit ' + inr(np) + ' is added to capital.' : 'Net loss ' + inr(-np) + ' is deducted from capital.') + (op < 0 ? ' Operations themselves made a loss of ' + inr(-op) + '.' : '') + '</div>';
    }
  };

  /* 4 · balance sheet grouping and marshalling */
  var BQ = [['In the order of liquidity, the first asset is', 'cash', 'cash is already cash: the most liquid'], ['In the order of permanence, the first item on the liabilities side is', 'cap', 'capital stays with the business longest'],
    ['A bank loan repayable after 5 years is grouped under', 'll', 'payable after more than a year'], ['Closing stock is grouped under', 'ca', 'it will be sold within the year'], ['Drawings are shown', 'dc', 'they reduce the owner’s capital']];
  var BQN = { cash: 'Cash in hand', deb: 'Debtors', land: 'Land and building', cap: 'Capital', cred: 'Creditors', cl: 'Current liabilities', ll: 'Long-term liabilities', ca: 'Current assets', fa: 'Fixed assets', dc: 'Deducted from capital', as: 'As an asset' };
  var BQO = [['cash', 'deb', 'land'], ['cap', 'cred', 'cl'], ['cl', 'll', 'cap'], ['ca', 'fa', 'll'], ['dc', 'as', 'cl']];
  SIM.bs = {
    html: function () {
      return '<div class="oc-ctl"><label>Marshalling (order)</label>' + pills('bo', [['liq', 'Order of liquidity'], ['perm', 'Order of permanence']], S.bo, 'or') + '</div><div class="oc-ctl"><label>Grouping headings</label>' + pills('bg', [['y', 'Show the groups'], ['n', 'Items only']], S.bg) + '</div>' +
        '<div class="oc-out" id="o-b"></div><h3 class="oc-sub" style="font-size:16px">Check yourself</h3>' +
        BQ.map(function (q, i) { return '<div class="oc-ctl" style="margin:6px 0 10px"><label>' + (i + 1) + '. ' + q[0] + '</label>' + pills('b' + i, BQO[i].map(function (k) { return [k, BQN[k]]; }), S['b' + i]) + '</div>'; }).join('') + '<div class="oc-out" id="o-bq"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-b'), oq = $('#o-bq'); if (!o || !oq) return; var st = statements('out', 55000, S.bo, S.bg === 'y');
      o.innerHTML = '<p style="margin:0">Arjun Stores, 31 March 2026: the same figures in the order of <b>' + (S.bo === 'perm' ? 'permanence' : 'liquidity') + '</b>' + (S.bg === 'y' ? ', grouped' : '') + '. Totals ' + inr(705000) + ' on both sides.</p>' + st.bs +
        '<p class="oc-small" style="margin-top:6px">' + (S.bo === 'perm' ? 'Permanence: what stays longest comes first (capital; land and building), cash comes last.' : 'Liquidity: what is cash soonest comes first (cash in hand; bills payable), capital and land come last.') + '</p>';
      var q = quizRows(BQ, 'b', BQN); oq.innerHTML = '<p style="margin:0">Correct ' + q.ok + ' of ' + q.ans + ' answered.</p>' + q.html;
    }
  };

  /* 5 · opening entry */
  var OA = [['oc', 'Cash in hand', 0, 50000, 1000], ['ob', 'Bank', 0, 200000, 5000], ['od', 'Debtors', 0, 200000, 5000], ['ost', 'Stock', 0, 200000, 5000], ['ofu', 'Furniture', 0, 100000, 5000], ['om', 'Machinery', 0, 400000, 5000]], OL = [['ocr', 'Creditors', 0, 200000, 5000], ['obp', 'Bills payable', 0, 100000, 5000], ['ol', 'Loan', 0, 300000, 10000]];
  SIM.opening = {
    html: function () {
      return '<div class="oc-ctl"><label>The bank balance is</label>' + pills('ov', [['no', 'A bank balance (asset)'], ['yes', 'A bank overdraft (liability)']], S.ov, 'or') + '</div>' +
        OA.concat(OL).map(function (x) { return slider(x[0], x[1] + ' on 31 March 2025', x[2], x[3], x[4], 'inr'); }).join('') + '<div class="oc-out" id="o-o"></div>' + MADE_UP;
    },
    update: function () {
      var o = $('#o-o'); if (!o) return;
      var od = S.ov === 'yes', dr = [], cr = [];
      OA.forEach(function (x) { if (x[0] === 'ob' && od) cr.push(['Bank Overdraft A/c', S.ob]); else dr.push([x[1] === 'Cash in hand' ? 'Cash A/c' : x[1] + ' A/c', S[x[0]]]); });
      OL.forEach(function (x) { cr.push([x[1] === 'Bills payable' ? 'Bills Payable A/c' : x[1] + ' A/c', S[x[0]]]); });
      var ta = sum(dr, 1), tl = sum(cr, 1), cap = ta - tl;
      if (cap >= 0) cr.push(['Capital A/c', cap]); else dr.push(['Capital A/c (deficiency)', -cap]);
      o.innerHTML = '<p style="margin:0">Assets ' + inr(ta) + ' − liabilities ' + inr(tl) + ' = capital <b>' + inr(cap) + '</b>.</p>' +
        (ta + tl === 0 ? '<div class="oc-alert">Every balance is zero: there is nothing to bring forward.</div>' : J([{ d: '2025 Apr 1', dr: dr, cr: cr, n: 'Being balances brought forward from the last year' }]) +
        '<div class="' + (cap >= 0 ? 'oc-good' : 'oc-alert') + '">Debits ' + inr(sum(dr, 1)) + ' = credits ' + inr(sum(cr, 1)) + '. ' + (cap >= 0 ? 'Capital is the balancing figure and is credited.' : 'Liabilities exceed assets, so capital is negative: it is debited as a deficiency.') + (od ? ' The overdraft is a liability and is credited.' : '') + '</div>');
    }
  };

  /* 6 · from trial balance to final accounts */
  var FN = { T: 'Trading', P: 'Profit and Loss', B: 'Balance sheet', TB: 'Trading and balance sheet' };
  function fItems() { var it = tbItems(S.fv, S.fcs); if (S.fv !== 'in') it.push({ k: 'cs', n: 'Closing stock (given outside the trial balance)', a: S.fcs, d: -1, w: 'TB', why: 'information outside the trial balance is used twice: credit of the trading account and a current asset' }); return it; }
  SIM.fromtb = {
    html: function () {
      return '<div class="oc-ctl"><label>Closing stock is</label>' + pills('fv', [['out', 'Given outside the trial balance'], ['in', 'Inside the trial balance (adjusted purchases)']], S.fv, 'or') + '</div>' + slider('fcs', 'Closing stock', 20000, 120000, 5000, 'inr') +
        '<p class="oc-small">Arjun Stores, trial balance as at 31 March 2026. Send each item to its statement.</p>' +
        fItems().map(function (x) { return '<div class="oc-ctl" style="margin:4px 0 8px"><label><span style="text-transform:none;letter-spacing:0;font-size:13px;color:var(--ink)"><b>' + x.n + '</b> <span id="fa-' + x.k + '">' + inr(x.a) + '</span> ' + (x.d === 1 ? 'Dr' : x.d === 0 ? 'Cr' : '') + '</span></label>' + pills('f_' + x.k, Object.keys(FN).map(function (k) { return [k, FN[k]]; }), S['f_' + x.k]) + '</div>'; }).join('') +
        '<div class="oc-btns" style="margin:8px 0"><button type="button" class="oc-btn or" data-act="show">📊 Show or hide the statements</button><button type="button" class="oc-btn ghost" data-act="fill">✔️ Fill the answers</button><button type="button" class="oc-btn ghost" data-act="reset">↺ Clear my answers</button></div>' +
        '<div class="oc-out" id="o-f"></div>' + MADE_UP;
    },
    act: function (a) {
      if (a === 'show') { S.fshow = S.fshow ? 0 : 1; return this.update(); }
      fItems().forEach(function (x) { if (a === 'fill') S['f_' + x.k] = x.w; else delete S['f_' + x.k]; }); rerender();
    },
    update: function () {
      var o = $('#o-f'); if (!o) return;
      var it = fItems(), ans = 0, ok = 0, wrong = [];
      it.forEach(function (x) { var e = $('#fa-' + x.k); if (e) e.textContent = inr(x.a); var v = S['f_' + x.k]; if (v) { ans++; if (v === x.w) ok++; else wrong.push('<li>❌ <b>' + x.n + '</b>: ' + FN[x.w] + ', because it is ' + x.why + '.</li>'); } });
      var st = statements(S.fv, S.fcs, 'liq', true);
      o.innerHTML = '<p style="margin:0">Answered ' + ans + ' of ' + it.length + ', correct <b>' + ok + '</b>.</p>' + (wrong.length ? '<ul class="oc-list" style="margin-top:8px">' + wrong.join('') + '</ul>' : '') +
        (ans === it.length && ok === it.length ? '<div class="oc-good">Every item is in its place. Gross profit ' + inr(st.gp) + ', net profit ' + inr(st.np) + ', closing capital ' + inr(st.cap) + '.</div>' : '') +
        (S.fshow ? '<p class="oc-small" style="margin-top:8px">Gross profit ' + inr(st.gp) + ', operating profit ' + inr(st.op) + ', net profit ' + inr(st.np) + '. ' + (S.fv === 'in' ? 'Closing stock is inside the trial balance, so it appears only in the balance sheet; adjusted purchases already exclude it.' : 'Closing stock appears twice: in the trading account and in the balance sheet.') + '</p>' + tbTable(S.fv, S.fcs) + st.tr + st.pl + st.bs : '<p class="oc-small" style="margin-top:8px">Press “Show or hide the statements” to see the trial balance and the three statements built from it.</p>');
    }
  };

  var SIMS = [
    { id: 'cvr', icon: '🏗️', title: 'Capital or revenue?', desc: 'Twelve payments and receipts to classify as capital or revenue expenditure, deferred revenue expenditure, or capital or revenue receipts.' },
    { id: 'trading', icon: '🏪', title: 'Trading account builder', desc: 'Move stock, purchases, returns, direct expenses and sales: the trading account, cost of goods sold and gross profit or loss, plus five “where does it go?” items.' },
    { id: 'pl', icon: '📈', title: 'Profit and loss with operating profit', desc: 'Set gross profit, expenses and incomes: the profit and loss account, operating profit worked forward and backward, and net profit or loss.' },
    { id: 'bs', icon: '🗂️', title: 'Grouping and marshalling', desc: 'Switch the balance sheet between the order of liquidity and the order of permanence, with or without group headings, and answer five quick checks.' },
    { id: 'opening', icon: '🚪', title: 'Opening entry', desc: 'Set last year’s closing balances: the opening journal entry with capital as the balancing figure, a bank overdraft, and a capital deficiency.' },
    { id: 'fromtb', icon: '🧾', title: 'From trial balance to final accounts', desc: 'Send each trial balance item to trading, profit and loss or the balance sheet, then see all three statements; closing stock outside or inside the trial balance.' }
  ];
  var RERENDER = ['fv'];

  /* ------------------------------------------------------------------ tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks + '/' + ANA.theory : '24/80', 'marks for Unit 3 in theory'], [T.length, 'topics'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Everything recorded so far, from the journal to the trial balance, ends here: the trading and profit and loss account shows how much the business earned, and the balance sheet shows what it owns and owes. This chapter prepares them from a trial balance with only closing stock as extra information. The adjustments follow in Financial Statements II.</p>' +
      '<ol class="oc-steps"><li><b>Meaning, objectives, importance.</b> Topic 1.</li>' +
      '<li><b>Capital or revenue.</b> Topics 2 to 4: expenditure, receipts and deferred revenue expenditure. Classify twelve items in the first lab.</li>' +
      '<li><b>Opening entry.</b> Topic 5 and its lab.</li>' +
      '<li><b>Trading and profit and loss.</b> Topics 6 and 7: gross, operating and net profit. Use the two builder labs.</li>' +
      '<li><b>Balance sheet.</b> Topics 8 and 9: grouping and marshalling in both orders.</li>' +
      '<li><b>The full question.</b> Topic 10, then the trial balance lab until every item lands in the right place first time.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Net sales − COGS', 'gross profit'], ['OS + P + DE − CS', 'cost of goods sold'], ['NP + non-op. exp. − non-op. inc.', 'operating profit'], ['Assets = Liabilities + Capital', 'the balance sheet agrees'], ['Capital + NP − Drawings', 'closing capital'], ['Outside: used twice', 'closing stock: trading and balance sheet']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">The unit of the final accounts</h3><p>This chapter sits in ' + esc(ANA ? ANA.unit_name : 'Unit 3') + ', which carries ' + (ANA ? ANA.unit_marks : 24) + ' of the ' + (ANA ? ANA.theory : 80) + ' theory marks, shared with Financial Statements II and Incomplete Records. The long question of the unit is a set of final accounts.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Practice</span><h3 style="margin-top:8px">Six labs</h3><p>Every lab checks your work and shows the working. Names and figures are made up for practice.</p></div></div>';
  }

  function topicHTML(t) {
    var sim = SIMS.filter(function (s) { return s.id === t.sim; })[0], i = T.indexOf(t);
    return '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules, formats and formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Rule, entry or formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td style="font-weight:600;color:var(--navy)">' + rich(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      (t.extra ? t.extra() : '') +
      '<h3 class="oc-sub">✏️ Worked examples</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + rich(e.q) + '</b></p><ol class="oc-steps" style="margin-top:8px">' + e.s.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol>' + (e.h || '') + '</div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div>' + (t.ahead ? '<div class="oc-card"><span class="oc-chip vio">Looking ahead</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.ahead) + '</p></div>' : '<div class="oc-card"><span class="oc-chip vio">Presentation</span><p style="margin-top:8px;color:var(--ink)">Write dates in the journal and ledger, “Dr.” on each debit line, “To” before each credit, a narration in brackets, and close every account with matching totals.</p></div>') + '</div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '') + '</div>';
  }
  function renderTopics() { var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0]; $('#p-topics').innerHTML = topicHTML(t); }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting yourself: move a slider or choose an option, predict the answer, then check the working. Names and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, U = ANA.units || [], mx = Math.max.apply(null, U.map(function (u) { return u.marks; }).concat([1]));
    var html = '<h2 class="oc-sec">Exam weight: how much this unit counts</h2><p class="oc-lead">The Class 11 Accountancy exam has a theory paper of <b>' + ANA.theory + ' marks (3 hours)</b> and a project of <b>' + ANA.project + ' marks</b>. This chapter is part of ' + esc(ANA.unit_name) + ' (' + esc(ANA.part) + '), which carries <b>' + ANA.unit_marks + ' of the ' + ANA.theory + '</b> theory marks.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">Theory paper</span><div class="oc-big" style="margin-top:8px">' + ANA.theory + '</div><p>marks, 3 hours</p></div><div class="oc-card"><span class="oc-chip">Project</span><div class="oc-big" style="margin-top:8px">' + ANA.project + '</div><p>marks, done during the year</p></div><div class="oc-card"><span class="oc-chip or">This unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + '/' + ANA.theory + '</div><p>' + esc(ANA.unit_name) + '</p></div></div>' +
      '<h3 class="oc-sub">📊 Marks by unit (CBSE 2025-26)</h3><div class="oc-card">' + U.map(function (u) { var me = u.n === ANA.unit_n; return '<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><span>' + (me ? '<b>' + esc(u.name) + '</b> (this chapter)' : esc(u.name)) + '</span><b>' + u.marks + '</b></div><div style="background:#eee8da;border-radius:99px;height:12px;margin-top:4px"><div style="width:' + Math.round(u.marks / mx * 100) + '%;height:12px;border-radius:99px;background:' + (me ? 'var(--or)' : 'var(--navy)') + '"></div></div></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">📚 Chapters that share these ' + ANA.unit_marks + ' marks</h3><div class="oc-grid oc-g3">' + (ANA.unit_chapters || []).map(function (c) { var url = CH['ch' + c.n], me = 'ch' + c.n === ANA.chapter, inner = '<span class="oc-chip' + (me ? ' or' : '') + '">Chapter ' + c.n + (me ? ': you are here' : '') + '</span><h3 style="margin-top:8px">' + esc(c.title) + '</h3>'; return url && !me ? '<a class="oc-card oc-tool" href="' + url + '">' + inner + '<span class="oc-go">Open →</span></a>' : '<div class="oc-card">' + inner + (url ? '' : '<p class="oc-small">Coming soon</p>') + '</div>'; }).join('') + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter. Class 11 has no board exam: each school sets its own annual paper on the CBSE course structure, so these unit marks are a guide to how much the unit counts, not a promise of the questions. Ask your teacher for your school’s blueprint.</p>' +
      '<h3 class="oc-sub">🧠 Question typology (theory, ' + ANA.theory + ' marks)</h3>' + tbl(['Type of question', 'Marks', 'Share'], (ANA.typology || []).map(function (t) { return [esc(t.type), t.marks, t.pct + '%']; })) +
      '<h3 class="oc-sub">🗂️ Project options (' + ANA.project + ' marks)</h3><ul class="oc-list">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<p class="oc-note">For this chapter, the comprehensive project is the natural fit: it ends with the trading and profit and loss account and the balance sheet of your sole proprietorship, with charts of expenses, incomes, assets and liabilities.</p>' +
      '<h3 class="oc-sub">🔗 Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where commerce leads after Class 12: courses, careers and entrance routes.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }


  function renderFormulas() {
    var FX = [[tex('\\text{COGS} = \\text{Opening stock} + \\text{Net purchases} + \\text{Direct expenses} - \\text{Closing stock}', 'COGS = Opening stock + Net purchases + Direct expenses − Closing stock'), 'Cost of goods sold'],
      [tex('\\text{Gross profit} = \\text{Net sales} - \\text{COGS}', 'Gross profit = Net sales − COGS'), 'Balance of the trading account'],
      [tex('\\text{Net profit} = \\text{Gross profit} + \\text{Other incomes} - \\text{Indirect expenses}', 'Net profit = Gross profit + Other incomes − Indirect expenses'), 'Balance of the profit and loss account'],
      [tex('\\text{Operating profit} = \\text{Net profit} + \\text{Non-operating expenses} - \\text{Non-operating incomes}', 'Operating profit = Net profit + Non-operating expenses − Non-operating incomes'), 'Profit from normal operations'],
      [tex('\\text{Assets} = \\text{Liabilities} + \\text{Capital}', 'Assets = Liabilities + Capital'), 'The balance sheet agrees'],
      [tex('\\text{Closing capital} = \\text{Opening capital} + \\text{Net profit} - \\text{Drawings}', 'Closing capital = Opening capital + Net profit − Drawings'), 'Capital in the balance sheet (add additional capital; deduct a net loss)']];
    var TRF = ST('Trading Account for the year ended ...', 'Dr. Particulars', 'Cr. Particulars', [['To Opening stock', ''], ['To Purchases<br><span class="oc-small">Less: Purchase returns</span>', ''], ['To Wages', ''], ['To Carriage inwards / freight inwards', ''], ['To Fuel and power, factory lighting', ''], ['To Import duty, octroi, dock charges', ''], ['To Royalty on production', ''], ['To Gross profit c/d (balancing figure)', '']].map(function (x) { return x; }), [['By Sales<br><span class="oc-small">Less: Sales returns</span>', ''], ['By Closing stock', ''], ['By Gross loss c/d (if any)', '']]).replace(/<tr style="font-weight:700;background:#faf6ec">[\s\S]*?<\/tr>/, '');
    var PLF = ST('Profit and Loss Account for the year ended ...', 'Dr. Particulars', 'Cr. Particulars', [['To Gross loss b/d (if any)', ''], { hd: 'Office and administration' }, ['To Salaries, rent, office expenses, printing and stationery, insurance, audit fees, legal charges', ''], { hd: 'Selling and distribution' }, ['To Advertisement, carriage outwards, commission on sales, bad debts', ''], { hd: 'Financial and other' }, ['To Interest on loan, discount allowed, bank charges', ''], ['To Depreciation', ''], ['To Loss by fire, loss on sale of assets', ''], ['To Net profit (transferred to capital)', '']],
      [['By Gross profit b/d', ''], ['By Discount received', ''], ['By Commission received', ''], ['By Rent received, interest received, dividend', ''], ['By Profit on sale of assets', ''], ['By Net loss (transferred to capital)', '']]).replace(/<tr style="font-weight:700;background:#faf6ec">[\s\S]*?<\/tr>/, '');
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every formula and format of this chapter on one page, with when to use it. Print it or copy it into your notebook.</p>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Use it when</th></tr>' + FX.map(function (r) { return '<tr><td style="color:var(--navy)">' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">🏪 Format of the trading account</h3>' + TRF + '<h3 class="oc-sub">📈 Format of the profit and loss account</h3>' + PLF +
      '<h3 class="oc-sub">🧮 Balance sheet, order of liquidity (grouped)</h3>' + EX.bs + '<h3 class="oc-sub">🧮 Balance sheet, order of permanence (grouped)</h3>' + EXP.bs +
      '<h3 class="oc-sub">🚪 Opening journal entry</h3>' + OPEN_J +
      '<h3 class="oc-sub">↔️ Differences to learn as tables</h3><p class="oc-small">Capital vs revenue expenditure</p>' + cmp(['Capital expenditure', 'Revenue expenditure'], CMP_EXP) + '<p class="oc-small" style="margin-top:12px">Capital vs revenue receipts</p>' + cmp(['Capital receipts', 'Revenue receipts'], CMP_REC) +
      '<p class="oc-small" style="margin-top:12px">Trading account vs profit and loss account vs balance sheet</p>' + tbl(['Statement', 'Shows', 'Prepared', 'Contains'], [['<b>Trading A/c</b>', 'Gross profit or loss', 'For a period', 'Stock, purchases, direct expenses, sales'], ['<b>Profit and Loss A/c</b>', 'Net profit or loss', 'For a period', 'Indirect expenses, losses, other incomes'], ['<b>Balance Sheet</b>', 'Financial position', 'On a date', 'Assets, liabilities, capital']], 520) +
      '<h3 class="oc-sub">🗂️ Every rule by topic</h3><div class="oc-scroll"><table class="oc-tbl" style="min-width:520px"><tr><th>Topic</th><th>Rule, entry or formula</th><th>When to use it</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td style="font-weight:600;color:var(--navy)">' + rich(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>';
  }

  var CARDS = [['What are the financial statements of a sole proprietor?', 'The Trading and Profit and Loss Account (income statement) and the Balance Sheet (position statement).'],
    ['Income statement or balance sheet: which is for a period?', 'The income statement (for the year ended ...); the balance sheet is as at a date.'],
    ['Define capital expenditure.', 'Spending that buys or improves a fixed asset or increases earning capacity; benefit over more than a year; shown in the balance sheet.'],
    ['Wages paid to install a new machine: capital or revenue?', 'Capital expenditure: part of the cost of the machine.'],
    ['Sale of old furniture: what kind of receipt?', 'A capital receipt. Any profit or loss on the sale goes to the Profit and Loss Account.'],
    ['What is deferred revenue expenditure?', 'Revenue expenditure with benefit over a few years, written off over those years in the textbook treatment (for example a heavy launch campaign).'],
    ['Opening entry: what is credited?', 'All liabilities and capital (capital is the balancing figure).'],
    ['Formula for cost of goods sold?', 'Opening stock + Net purchases + Direct expenses − Closing stock.'],
    ['Formula for gross profit?', 'Net sales − Cost of goods sold.'],
    ['Carriage inwards and carriage outwards go where?', 'Inwards: Trading Account (direct). Outwards: Profit and Loss Account (selling).'],
    ['Formula for operating profit?', 'Net profit + Non-operating expenses − Non-operating incomes.'],
    ['Name two non-operating expenses.', 'Interest on loan; loss by fire (also loss on sale of fixed assets).'],
    ['Closing stock given outside the trial balance appears where?', 'Twice: credit of the Trading Account and current assets in the Balance Sheet.'],
    ['Closing stock inside the trial balance appears where?', 'Only in the Balance Sheet: purchases are already adjusted.'],
    ['What is grouping?', 'Putting similar items under one heading: current assets, investments, fixed assets, current liabilities, long-term liabilities, capital.'],
    ['What is marshalling?', 'The order in which balance sheet items are shown: order of liquidity or order of permanence.'],
    ['First asset in the order of permanence?', 'Goodwill if any, otherwise land and building; cash comes last.'],
    ['How are drawings shown in the balance sheet?', 'Deducted from capital on the liabilities side.']];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer out loud, then tap the card to flip it.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Question</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Your school sets the annual paper on the CBSE course structure. The long question of this unit is a set of final accounts; short questions test classification (capital or revenue), operating profit and grouping and marshalling. Marks come from putting each item in the right place and from neat, complete formats.</p>' +
      '<h3 class="oc-sub">How to score</h3><ol class="oc-steps">' + ['Tick each trial balance item as you use it; at the end every item should be ticked once and closing stock twice.', 'Write the headings in full: “Trading and Profit and Loss Account of ... for the year ended 31 March 2026”, “Balance Sheet of ... as at 31 March 2026”.', 'Deduct returns inside the account (Purchases less Purchase returns), not as separate items.', 'Carry gross profit down (c/d, b/d) and transfer net profit to capital.', 'Check the balance sheet totals before moving on; if they differ, recheck closing stock, drawings and net profit first.', 'For a classification question, give the reason in a few words with each answer.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' +
      ['Trading and Profit and Loss Account: Dr. and Cr. sides, “To” and “By”, totals level on both sides.', 'Balance sheet: “Liabilities” and “Assets”, no “To” or “By”.', 'Use one order (liquidity or permanence) on both sides and group the items with headings.', 'Show capital with its working: opening capital, add net profit, less drawings.', 'Write ₹ amounts with Indian grouping: 1,25,000.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip or">Common traps</span><ul class="oc-list" style="margin-top:10px">' +
      ['Carriage outwards in the trading account.', 'Closing stock from inside the trial balance taken to the trading account as well.', 'Drawings shown as an asset.', 'Sale price of a fixed asset credited to profit and loss instead of the profit or loss on it.', 'Installation wages treated as revenue expenditure.', 'Interest on loan counted as an operating expense.'].map(function (t) { return '<li>⚠️ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 4: meaning and objectives; capital and revenue expenditure and receipts; deferred revenue expenditure. Capital or revenue lab.'], ['Day 2', 'Topic 5: opening entry, three sets of balances by hand, one with an overdraft. Opening entry lab.'], ['Day 3', 'Topic 6: trading account. Learn the list of direct expenses; three trading accounts by hand. Trading lab.'], ['Day 4', 'Topic 7: profit and loss account and operating profit. Two accounts by hand; find operating profit both ways. Profit and loss lab.'], ['Day 5', 'Topics 8 and 9: balance sheet, grouping and marshalling. Rewrite one balance sheet in both orders. Grouping lab.'], ['Day 6', 'Topic 10: two complete questions from a trial balance, one with closing stock inside it. Trial balance lab.'], ['Day 7', 'A timed full question (about 25 minutes), then the memory cards and a classification set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Scope of this chapter: final accounts without adjustments, except closing stock. Outstanding and prepaid expenses, accrued and advance income, depreciation and provisions as adjustments, abnormal loss, goods for personal use, interest on capital and manager’s commission come in Financial Statements II. Looking ahead: in Class 12, company financial statements use the format of Schedule III of the Companies Act, 2013.</p>';
  }
  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('#tabs .oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('#oc .oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ start: renderStart, topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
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
      if (RERENDER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k || !e.target.closest('#oc')) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = showv(k); SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
