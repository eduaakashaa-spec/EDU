/* Accountancy Studio (Class 11) · Chapter 9 · Financial Statements II (members).
   Adjustments in preparing the trading and profit and loss account and balance sheet of a sole proprietor: closing stock, outstanding and
   prepaid expenses, accrued income, income received in advance, depreciation, bad debts, provision for doubtful debts, provision for discount
   on debtors, abnormal loss, goods taken for personal use or staff welfare, interest on capital and manager’s commission.
   Syllabus: CBSE 2025-26, Class XI Accountancy (055), Unit 3, Financial Statements of Sole Proprietorship (24 of 80 theory marks).
   One small engine (fin) builds the full worked set and the final accounts lab, so both always agree and the balance sheet always balances.
   Names and figures are made up for practice. Static data; nothing is stored or sent. Apostrophes in visible text use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = function (s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); };

  /* ------------------------------------------------------------------ money and table helpers */
  function grp(n) { var s = String(Math.round(Math.abs(n))); if (s.length <= 3) return s; return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); }
  function amt(n) { if (n === '' || n === undefined || n === false) return ''; if (typeof n === 'string') return esc(n); n = Math.round(n); return (n < 0 ? '−' : '') + grp(n); }
  function inr(n) { n = Math.round(n); return (n < 0 ? '−' : '') + '₹' + grp(n); }
  function inr2(x) { if (!isFinite(x)) return '₹0'; if (Math.abs(x - Math.round(x)) < 0.005) return inr(x); var s = Math.abs(x).toFixed(2).split('.'); return (x < 0 ? '−' : '') + '₹' + grp(+s[0]) + '.' + s[1]; }
  var NUM = 'class="oc-mono" style="text-align:right;white-space:nowrap"';
  function tbl(head, rows, minw) {
    return '<div class="oc-scroll"><table class="oc-tbl"' + (minw ? ' style="min-width:' + minw + 'px"' : '') + '><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  /* journal: entries {d, dr:[[acc, amt]], cr:[[acc, amt]], n} */
  function jr(entries) {
    var h = '<div class="oc-scroll"><table class="oc-tbl" style="min-width:560px"><tr><th>Date</th><th>Particulars</th><th>L.F.</th><th style="text-align:right">Dr (₹)</th><th style="text-align:right">Cr (₹)</th></tr>';
    entries.forEach(function (e) {
      e.dr.forEach(function (x, i) { h += '<tr><td>' + (i ? '' : esc(e.d || '2026 Mar 31')) + '</td><td>' + esc(x[0]) + ' <span style="float:right">Dr.</span></td><td></td><td ' + NUM + '>' + amt(x[1]) + '</td><td></td></tr>'; });
      e.cr.forEach(function (x) { h += '<tr><td></td><td style="padding-left:30px">To ' + esc(x[0]) + '</td><td></td><td></td><td ' + NUM + '>' + amt(x[1]) + '</td></tr>'; });
      h += '<tr><td></td><td colspan="4" style="border-top:0;padding-top:0"><i>(' + esc(e.n) + ')</i></td></tr>';
    });
    return h + '</table></div>';
  }
  /* ledger T-account: rows [particulars, amount] */
  function tacc(title, L, R) {
    var n = Math.max(L.length, R.length), h = '<div class="oc-scroll"><table class="oc-tbl" style="min-width:520px"><tr><th colspan="4" style="text-align:left">' + esc(title) + '</th></tr><tr><th>Dr: Particulars</th><th style="text-align:right">₹</th><th>Cr: Particulars</th><th style="text-align:right">₹</th></tr>';
    for (var i = 0; i < n; i++) { var a = L[i] || ['', ''], b = R[i] || ['', '']; h += '<tr><td>' + esc(a[0]) + '</td><td ' + NUM + '>' + amt(a[1]) + '</td><td>' + esc(b[0]) + '</td><td ' + NUM + '>' + amt(b[1]) + '</td></tr>'; }
    var tl = L.reduce(function (s, x) { return s + (+x[1] || 0); }, 0), tr = R.reduce(function (s, x) { return s + (+x[1] || 0); }, 0);
    return h + '<tr><td></td><td ' + NUM + '><b>' + amt(tl) + '</b></td><td></td><td ' + NUM + '><b>' + amt(tr) + '</b></td></tr></table></div>';
  }
  /* final account with two amount columns per side. rows [label, inner, outer, mark]; mark 1 = highlight */
  function fa(title, hl, hr, L, R, totL, totR) {
    var n = Math.max(L.length, R.length), cell = function (r) {
      if (!r) return '<td></td><td></td><td></td>';
      var st = r[3] ? ' style="background:#fff4e0"' : '';
      return '<td' + st + '>' + esc(r[0]) + '</td><td ' + NUM + (r[3] ? '' : '') + '>' + amt(r[1]) + '</td><td ' + NUM + '>' + amt(r[2]) + '</td>';
    };
    var h = '<div class="oc-scroll"><table class="oc-tbl" style="min-width:660px"><tr><th colspan="6" style="text-align:left">' + esc(title) + '</th></tr><tr><th>' + hl + '</th><th style="text-align:right">₹</th><th style="text-align:right">₹</th><th>' + hr + '</th><th style="text-align:right">₹</th><th style="text-align:right">₹</th></tr>';
    for (var i = 0; i < n; i++) h += '<tr>' + cell(L[i]) + cell(R[i]) + '</tr>';
    return h + '<tr><td></td><td></td><td ' + NUM + '><b>' + amt(totL) + '</b></td><td></td><td></td><td ' + NUM + '><b>' + amt(totR) + '</b></td></tr></table></div>';
  }
  /* a group: base figure with add/less lines, net in the outer column on the last line */
  function grpRows(label, base, mods, mark) {
    mods = mods.filter(function (m) { return m && m[1]; });
    if (!mods.length) return { rows: [[label, '', base, mark]], net: base };
    var rows = [[label, base, '', mark]], net = base;
    mods.forEach(function (m, i) { net += m[1]; rows.push([m[0], Math.abs(m[1]), i === mods.length - 1 ? net : '', m[2] || mark]); });
    return { rows: rows, net: net };
  }
  function sumOuter(rows) { return rows.reduce(function (s, r) { return s + (typeof r[2] === 'number' ? r[2] : 0); }, 0); }

  /* ------------------------------------------------------------------ the worked set: Meena Traders */
  var TB = [['Opening stock', 40000, 0], ['Purchases / Sales', 210000, 340000], ['Returns inwards / Returns outwards', 5000, 4000], ['Wages', 25000, 0], ['Carriage inwards', 3000, 0],
    ['Salaries', 36000, 0], ['Rent', 12000, 0], ['Insurance', 6000, 0], ['Bad debts', 2000, 0], ['Provision for doubtful debts', 0, 3000], ['Commission received', 0, 6000],
    ['Drawings', 24000, 0], ['Capital', 0, 200000], ['Debtors / Creditors', 82000, 45000], ['Machinery', 100000, 0], ['Furniture', 20000, 0], ['Cash at bank', 28000, 0], ['Cash in hand', 5000, 0]];
  var ADJ = [
    { k: 'ow', t: 'Wages outstanding ₹2,000' }, { k: 'so', t: 'Salaries outstanding ₹3,000' }, { k: 'pi', t: 'Insurance prepaid ₹1,500' },
    { k: 'ac', t: 'Commission earned but not yet received ₹1,000' }, { k: 'dep', t: 'Depreciation: machinery 10%, furniture 5%' }, { k: 'bdx', t: 'Further bad debts ₹2,000' },
    { k: 'pdd', t: 'Provision for doubtful debts at 5% on debtors' }, { k: 'pdc', t: 'Provision for discount on debtors at 2%' }, { k: 'gd', t: 'Goods costing ₹4,000 taken by the proprietor for personal use' },
    { k: 'fire', t: 'Goods costing ₹6,000 lost by fire; insurance claim admitted ₹4,500' }, { k: 'ioc', t: 'Interest on capital at 6% p.a.' }, { k: 'mc', t: 'Manager’s commission at 5% of net profit after charging such commission' }];
  function allOn() { var o = { cs: 50000 }; ADJ.forEach(function (a) { o[a.k] = 1; }); return o; }

  function fin(o) {
    var w = [];
    /* trading account */
    var TL = [], TR = [], g;
    TL.push(['To Opening stock', '', 40000]);
    g = grpRows('To Purchases', 210000, [['Less: Returns outwards', -4000], o.gd ? ['Less: Goods for personal use', -4000, 1] : 0]); TL = TL.concat(g.rows);
    g = grpRows('To Wages', 25000, [o.ow ? ['Add: Outstanding wages', 2000, 1] : 0]); TL = TL.concat(g.rows);
    TL.push(['To Carriage inwards', '', 3000]);
    g = grpRows('By Sales', 340000, [['Less: Returns inwards', -5000]]); TR = TR.concat(g.rows);
    TR.push(['By Closing stock', '', o.cs, 1]);
    if (o.fire) TR.push(['By Loss by fire', '', 6000, 1]);
    var gp = sumOuter(TR) - sumOuter(TL);
    if (gp >= 0) TL.push(['To Gross profit c/d', '', gp]); else TR.push(['By Gross loss c/d', '', -gp]);
    var tTot = Math.max(sumOuter(TL), sumOuter(TR));
    /* profit and loss account */
    var PL = [], PR = [];
    if (gp < 0) PL.push(['To Gross loss b/d', '', -gp]); else PR.push(['By Gross profit b/d', '', gp]);
    PL = PL.concat(grpRows('To Salaries', 36000, [o.so ? ['Add: Outstanding salaries', 3000, 1] : 0]).rows);
    PL.push(['To Rent', '', 12000]);
    PL = PL.concat(grpRows('To Insurance', 6000, [o.pi ? ['Less: Prepaid insurance', -1500, 1] : 0]).rows);
    if (o.fire) PL = PL.concat(grpRows('To Loss by fire', 6000, [['Less: Insurance claim', -4500, 1]], 1).rows);
    if (o.dep) { PL.push(['To Depreciation: machinery', 10000, '', 1]); PL.push(['furniture', 1000, 11000, 1]); }
    var fb = o.bdx ? 2000 : 0, newP = o.pdd ? Math.round((82000 - fb) * 5 / 100) : 0, prov = o.pdd ? newP : 3000, charge = 2000 + fb + (o.pdd ? newP - 3000 : 0);
    if (o.pdd) {
      if (charge >= 0) PL = PL.concat(grpRows('To Bad debts', 2000, [o.bdx ? ['Add: Further bad debts', 2000, 1] : 0, ['Add: New provision (5%)', newP, 1], ['Less: Old provision', -3000, 1]]).rows);
      else PR = PR.concat(grpRows('By Old provision', 3000, [['Less: Bad debts', -(2000 + fb), 1], ['Less: New provision', -newP, 1]]).rows);
      w.push('Debtors after further bad debts: ₹82,000 − ₹' + grp(fb) + ' = ' + inr(82000 - fb) + '. New provision 5% = ' + inr(newP) + '. Charge to P&L = bad debts ₹2,000' + (fb ? ' + further ₹2,000' : '') + ' + new provision ' + inr(newP) + ' − old provision ₹3,000 = ' + inr(charge) + '.');
    } else {
      PL = PL.concat(grpRows('To Bad debts', 2000, [o.bdx ? ['Add: Further bad debts', 2000, 1] : 0]).rows);
      w.push('No new provision is asked for, so the old provision of ₹3,000 stays and is deducted from debtors in the balance sheet.');
    }
    var disc = o.pdc ? Math.round((82000 - fb - prov) * 2 / 100) : 0;
    if (o.pdc) { PL.push(['To Provision for discount on debtors', '', disc, 1]); w.push('Provision for discount = 2% of (₹82,000 − ₹' + grp(fb) + ' − ₹' + grp(prov) + ') = 2% of ' + inr(82000 - fb - prov) + ' = ' + inr(disc) + '. Discount is allowed only on debtors expected to pay.'); }
    if (o.ioc) { PL.push(['To Interest on capital (6% of ₹2,00,000)', '', 12000, 1]); }
    PR = PR.concat(grpRows('By Commission received', 6000, [o.ac ? ['Add: Accrued commission', 1000, 1] : 0]).rows);
    var pre = sumOuter(PR) - sumOuter(PL), mc = 0;
    if (o.mc && pre > 0) { mc = Math.round(pre * 5 / 105); PL.push(['To Manager’s commission', '', mc, 1]); w.push('Profit before manager’s commission = ' + inr(pre) + '. Commission after charging it = ' + inr(pre) + ' × 5/105 = ' + inr2(pre * 5 / 105) + (Math.abs(pre * 5 / 105 - mc) > 0.004 ? ', rounded to ' + inr(mc) : '') + '. Check: 5% of (' + inr(pre) + ' − ' + inr(mc) + ') = ' + inr2((pre - mc) * 5 / 100) + '.'); }
    else if (o.mc) w.push('There is no profit before commission, so the manager gets no commission.');
    var np = sumOuter(PR) - sumOuter(PL);
    if (np >= 0) PL.push(['To Net profit (to capital)', '', np]); else PR.push(['By Net loss (to capital)', '', -np]);
    var pTot = Math.max(sumOuter(PL), sumOuter(PR));
    /* balance sheet */
    var BL = [], BR = [], dr = 24000 + (o.gd ? 4000 : 0);
    g = grpRows('Capital', 200000, [o.ioc ? ['Add: Interest on capital', 12000, 1] : 0, np >= 0 ? ['Add: Net profit', np] : ['Less: Net loss', np], ['Less: Drawings' + (o.gd ? ' (24,000 + 4,000)' : ''), -dr, o.gd ? 1 : 0]]); BL = BL.concat(g.rows);
    BL.push(['Creditors', '', 45000]);
    if (o.ow) BL.push(['Outstanding wages', '', 2000, 1]);
    if (o.so) BL.push(['Outstanding salaries', '', 3000, 1]);
    if (mc) BL.push(['Manager’s commission payable', '', mc, 1]);
    BR = BR.concat(grpRows('Machinery', 100000, [o.dep ? ['Less: Depreciation', -10000, 1] : 0]).rows);
    BR = BR.concat(grpRows('Furniture', 20000, [o.dep ? ['Less: Depreciation', -1000, 1] : 0]).rows);
    BR.push(['Closing stock', '', o.cs, 1]);
    BR = BR.concat(grpRows('Debtors', 82000, [o.bdx ? ['Less: Further bad debts', -2000, 1] : 0, ['Less: Provision for doubtful debts', -prov, o.pdd ? 1 : 0], o.pdc ? ['Less: Provision for discount', -disc, 1] : 0]).rows);
    if (o.fire) BR.push(['Insurance claim receivable', '', 4500, 1]);
    if (o.pi) BR.push(['Prepaid insurance', '', 1500, 1]);
    if (o.ac) BR.push(['Accrued commission', '', 1000, 1]);
    BR.push(['Cash at bank', '', 28000]); BR.push(['Cash in hand', '', 5000]);
    var bl = sumOuter(BL), br = sumOuter(BR);
    return { TL: TL, TR: TR, tTot: tTot, PL: PL, PR: PR, pTot: pTot, BL: BL, BR: BR, bl: bl, br: br, gp: gp, np: np, pre: pre, mc: mc, w: w };
  }
  function tbTable() {
    var d = 0, c = 0, rows = TB.map(function (r) { d += r[1]; c += r[2]; return [esc(r[0]), '<span ' + NUM.slice(0, -1) + '">' + amt(r[1] || '') + '</span>', '<span ' + NUM.slice(0, -1) + '">' + amt(r[2] || '') + '</span>']; });
    rows.push(['<b>Total</b>', '<b>' + amt(d) + '</b>', '<b>' + amt(c) + '</b>']);
    return tbl(['Account', 'Dr (₹)', 'Cr (₹)'], rows, 380);
  }
  function finalsHtml(o, F) {
    return fa('Trading Account of Meena Traders for the year ended 31 March 2026', 'Dr: Particulars', 'Cr: Particulars', F.TL, F.TR, F.tTot, F.tTot) +
      '<div style="height:10px"></div>' + fa('Profit and Loss Account for the year ended 31 March 2026', 'Dr: Particulars', 'Cr: Particulars', F.PL, F.PR, F.pTot, F.pTot) +
      '<div style="height:10px"></div>' + fa('Balance Sheet of Meena Traders as at 31 March 2026', 'Liabilities', 'Assets', F.BL, F.BR, F.bl, F.br);
  }
  var FULL = fin(allOn());

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'why', icon: '🧭', name: 'Why adjustments are needed',
      idea: 'A trial balance lists the balances of the accounts as they were recorded during the year. At the year end some things have happened that are not yet in the books: salary for March is due but unpaid, insurance has been paid for months of next year, interest has been earned but not received, machinery has worn out a little, some customers will never pay. The accrual concept says income belongs to the year in which it is earned and expenses to the year in which they are incurred, whether or not cash has moved, and the matching concept says the expenses of a year must be set against the revenue of the same year. So before the final accounts are drawn up, the accountant passes adjusting entries. Every adjustment given below the trial balance is a fresh double entry, so it is shown in two places in the final accounts.',
      f: [['Item inside the trial balance', 'shown once: in the trading account, the profit and loss account or the balance sheet'], ['Adjustment given below the trial balance', 'shown twice, because it is a new double entry: usually once in the trading or P&L account and once in the balance sheet'], ['Adjusting entry', 'the journal entry passed on the last day of the year to bring the books in line with the accrual concept'], ['Accrual concept', 'income when earned, expense when incurred, not when cash moves'], ['Matching concept', 'set the expenses of a year against the revenue of the same year to find the true profit']],
      ex: [{ q: 'Salary is ₹4,000 a month. The trial balance on 31 March 2026 shows Salaries ₹44,000 (eleven months paid). What is the adjustment, and where does it go?',
        a: 'One month’s salary, ₹4,000, is due but not paid. Entry: Salaries A/c Dr ₹4,000, To Outstanding Salaries A/c ₹4,000. First effect: P&L account Dr side, Salaries ₹44,000 + ₹4,000 = ₹48,000. Second effect: balance sheet liabilities, Outstanding salaries ₹4,000. Profit falls by ₹4,000 (so capital falls by ₹4,000) and a liability of ₹4,000 appears: the balance sheet still balances.',
        h: jr([{ dr: [['Salaries A/c', 4000]], cr: [['Outstanding Salaries A/c', 4000]], n: 'Being salary for March 2026 due but not paid' }]) }],
      rules: [['An adjustment outside the trial balance is shown twice', 'The two places are not always P&L and balance sheet: an uninsured abnormal loss goes to the trading account (Cr) and the P&L account (Dr); goods given for staff welfare reduce purchases and appear as an expense in the P&L account.'],
        ['An item already inside the trial balance is shown once', 'If the trial balance itself shows Outstanding wages or Prepaid rent, the expense has already been adjusted: show it only in the balance sheet.'],
        ['Every adjustment keeps the balance sheet balanced', 'If your balance sheet does not tally, look for an adjustment you showed only once.']],
      hooks: [['“Inside once, outside twice”', 'Trial balance items appear once; adjustments below it appear twice.'], ['“Earned or incurred, not received or paid”', 'The accrual test for every income and expense.']],
      mist: ['Showing an adjustment only in the P&L account and forgetting the balance sheet.', 'Adjusting an item that the trial balance has already adjusted, so it is counted twice.', 'Thinking adjustments are optional: without them the profit is wrong.'],
      board: 'One-mark MCQ or assertion-reason on why an adjustment appears twice; 3-mark short answers on the need for adjustments and the accrual and matching concepts. It is the base of the 6-mark final accounts question.',
      where: 'Every adjustment: one effect in the trading or P&L account, the other usually in the balance sheet.', sim: 'explore' },

    { id: 'cstock', icon: '📦', name: 'Closing stock',
      idea: 'Closing stock is the unsold goods in hand at the end of the year. It is found by counting the goods and is valued at cost or net realisable value, whichever is lower (the conservatism concept: expect no profit, provide for all losses). Because it is usually found after the trial balance is drawn up, it comes as an adjustment: credit the trading account (it reduces the cost of goods sold) and show it as a current asset. If the trial balance already contains closing stock, purchases have been adjusted for it, so show it only in the balance sheet.',
      f: [['Closing Stock A/c Dr / To Trading A/c', 'entry when closing stock is given outside the trial balance'], ['Trading A/c Cr: By Closing stock; Balance sheet assets: Closing stock', 'its two effects'], ['Value = lower of cost and net realisable value', 'valuing closing stock'], ['Cost of goods sold = Opening stock + Purchases + Direct expenses − Closing stock', 'why a higher closing stock means a higher gross profit'], ['Closing stock inside the trial balance', 'purchases are adjusted: balance sheet only, not the trading account']],
      ex: [{ q: 'Stock in hand on 31 March 2026 cost ₹60,000; its market value is ₹52,000. Pass the entry and show it in the final accounts.',
        a: 'Value it at the lower figure, ₹52,000. Trading account Cr: By Closing stock ₹52,000. Balance sheet assets: Closing stock ₹52,000. The ₹8,000 fall in value is not shown separately: it reduces gross profit through the lower closing stock.',
        h: jr([{ dr: [['Closing Stock A/c', 52000]], cr: [['Trading A/c', 52000]], n: 'Being closing stock valued at market price, lower than cost' }]) },
        { q: 'The trial balance shows Adjusted purchases ₹1,80,000 and Closing stock ₹45,000. How are they shown?',
          a: 'Adjusted purchases = opening stock + purchases − closing stock, so the stock is already inside the cost of goods sold. Trading account Dr: Adjusted purchases ₹1,80,000 (no opening or closing stock lines). Balance sheet assets: Closing stock ₹45,000. It is shown once, because it is inside the trial balance.' }],
      rules: [['Closing stock outside the trial balance: trading account Cr and balance sheet', 'Inside the trial balance: balance sheet only.'], ['Value at cost or net realisable value, whichever is lower', 'Never value above cost: an expected profit is not recorded until the goods are sold.'], ['Opening stock goes to the trading account only', 'Opening stock never appears in the closing balance sheet; it was last year’s closing stock.'], ['Goods lost or taken away before the year end are not part of closing stock', 'Count only goods actually in hand, plus goods that belong to the firm but are lying elsewhere (for example sent on approval and not yet accepted).']],
      hooks: [['“Lower of cost or market”', 'The valuation rule, from conservatism.'], ['“This year’s closing is next year’s opening”', 'The same stock ends one trading account and starts the next.']],
      mist: ['Showing opening stock in the balance sheet.', 'Crediting the trading account with closing stock that is already inside the trial balance.', 'Valuing closing stock at selling price.'],
      board: 'MCQ on the valuation rule and on closing stock inside the trial balance; it appears in every final accounts question. A 3-mark question may ask the effect of over- or under-valuing closing stock on profit.',
      where: 'Trading A/c credit side and balance sheet assets.', sim: 'explore' },

    { id: 'outpre', icon: '⏳', name: 'Outstanding and prepaid expenses',
      idea: 'An outstanding expense belongs to this year but is still unpaid on the balance sheet date: wages for the last week, rent for March. Add it to the expense (it lowers profit) and show it as a current liability. A prepaid expense has been paid this year for a period that falls in the next year: insurance paid for twelve months on 1 October covers six months of next year. Deduct it from the expense (it raises profit) and show it as a current asset. Direct expenses such as wages, carriage inwards and freight go to the trading account; indirect ones such as salaries, rent and insurance go to the P&L account.',
      f: [['Expense A/c Dr / To Outstanding Expense A/c', 'outstanding expense: add to the expense, show as a current liability'], ['Prepaid Expense A/c Dr / To Expense A/c', 'prepaid expense: deduct from the expense, show as a current asset'], ['Prepaid = amount paid × unexpired months ÷ months paid for', 'time basis for insurance, rent, subscriptions paid in advance'], ['Outstanding wages, carriage, freight', 'added in the trading account (direct expenses)'], ['Outstanding salaries, rent, interest on loan', 'added in the P&L account (indirect expenses)']],
      ex: [{ q: 'Insurance of ₹12,000 was paid on 1 October 2025 for one year. Books close on 31 March 2026. Find the prepaid amount and show it.',
        a: 'Paid for 12 months; 6 months (April to September 2026) fall in the next year. Prepaid = ₹12,000 × 6 ÷ 12 = ₹6,000. P&L Dr: Insurance ₹12,000 − ₹6,000 = ₹6,000. Balance sheet assets: Prepaid insurance ₹6,000.',
        h: jr([{ dr: [['Prepaid Insurance A/c', 6000]], cr: [['Insurance A/c', 6000]], n: 'Being insurance paid in advance for six months' }]) },
        { q: 'The trial balance shows Wages ₹48,000. Wages of ₹2,000 are outstanding. Show the effect.',
          a: 'Trading account Dr: Wages ₹48,000 + outstanding ₹2,000 = ₹50,000. Balance sheet liabilities: Outstanding wages ₹2,000. If the trial balance had itself shown Outstanding wages ₹2,000, the wages figure would already include it: balance sheet only.',
          h: jr([{ dr: [['Wages A/c', 2000]], cr: [['Outstanding Wages A/c', 2000]], n: 'Being wages for the last week of March unpaid' }]) }],
      rules: [['Outstanding expense: add to the expense and show as a liability', 'If the trial balance already contains the outstanding expense, show it only as a liability.'], ['Prepaid expense: deduct from the expense and show as an asset', 'If the trial balance already contains the prepaid expense, show it only as an asset.'], ['Direct expenses adjust the trading account', 'Indirect expenses adjust the P&L account; wages and salaries combined (“wages and salaries”) usually go to the trading account.'], ['Work the prepaid share by months', 'Count the months of the next year inside the period paid for; read the payment date carefully.']],
      hooks: [['“Owed: add and owe. Paid ahead: less and own.”', 'Outstanding is added and becomes a liability; prepaid is deducted and becomes an asset.'], ['“Wages to trading, salaries to P&L”', 'Where the expense goes decides where its adjustment goes.']],
      mist: ['Deducting an outstanding expense, or adding a prepaid one.', 'Showing prepaid insurance on the liabilities side.', 'Taking the prepaid fraction of the wrong period (months used instead of months unexpired).'],
      board: '3-mark entries for outstanding and prepaid expenses; MCQ on which side of the balance sheet; part of every 6-mark final accounts question.',
      where: 'Outstanding: expense Dr (add) and liability. Prepaid: expense Dr (deduct) and asset.', sim: 'explore' },

    { id: 'income', icon: '💰', name: 'Accrued income and income received in advance',
      idea: 'Accrued income has been earned during the year but not yet received: interest on an investment for the last quarter, commission earned in March and due in April. Add it to the income in the P&L account (it raises profit) and show it as a current asset. Income received in advance (unearned income) has been received this year for a service still to be given next year: rent received for April. Deduct it from the income (it lowers profit) and show it as a current liability.',
      f: [['Accrued Income A/c Dr / To Income A/c', 'accrued income: add to the income, show as a current asset'], ['Income A/c Dr / To Income Received in Advance A/c', 'income received in advance: deduct from the income, show as a current liability'], ['Accrued interest = investment × rate × months ÷ 12 − interest received', 'interest on investments for the full year less what came in']],
      ex: [{ q: 'Investments of ₹1,00,000 at 9% p.a. were held all year. The trial balance shows Interest received ₹6,750. Find the accrued interest and show it.',
        a: 'Interest earned = ₹1,00,000 × 9% = ₹9,000. Received ₹6,750, so accrued = ₹2,250. P&L Cr: Interest ₹6,750 + ₹2,250 = ₹9,000. Balance sheet assets: Accrued interest ₹2,250.',
        h: jr([{ dr: [['Accrued Interest A/c', 2250]], cr: [['Interest A/c', 2250]], n: 'Being interest for the last quarter earned but not received' }]) },
        { q: 'Rent received ₹26,000 includes ₹2,000 for April 2026. Show the adjustment.',
          a: 'The ₹2,000 is next year’s income. P&L Cr: Rent received ₹26,000 − ₹2,000 = ₹24,000. Balance sheet liabilities: Rent received in advance ₹2,000.',
          h: jr([{ dr: [['Rent Received A/c', 2000]], cr: [['Rent Received in Advance A/c', 2000]], n: 'Being rent for April 2026 received in advance' }]) }],
      rules: [['Accrued income is an asset; income received in advance is a liability', 'Students often swap them: ask “who owes whom?” The tenant who paid in advance is owed a service by you.'], ['Adjust the income on the credit side of the P&L account', 'Never move an income adjustment to the debit side; deduct inside the credit side.'], ['Already inside the trial balance: balance sheet only', 'For example Accrued commission ₹1,000 in the trial balance.']],
      hooks: [['“Earned, not received: asset. Received, not earned: liability.”', 'The two income adjustments in one line.'], ['“Income adjustments live on the credit side”', 'Add accrued, deduct advance, both on the P&L credit side.']],
      mist: ['Showing income received in advance as an asset.', 'Adding accrued income on the debit side of the P&L account.', 'Computing interest on investments for the wrong number of months.'],
      board: 'MCQ and assertion-reason (for example: income received in advance is a liability because the firm owes a service); entries for 3 marks; part of final accounts questions.',
      where: 'Accrued: income Cr (add) and asset. Advance: income Cr (deduct) and liability.', sim: 'explore' },

    { id: 'dep', icon: '📉', name: 'Depreciation as an adjustment',
      idea: 'Depreciation is the part of a fixed asset’s cost used up during the year (Chapter 7). At the year end it is an adjustment: debit the P&L account (it is an expense, a non-cash one) and deduct it from the asset in the balance sheet. For an asset bought during the year, charge depreciation only for the months it was used, unless the question says a full year. If the trial balance already shows Depreciation, it has been deducted from the asset: P&L only.',
      f: [['Depreciation A/c Dr / To Asset A/c', 'adjusting entry; then Profit and Loss A/c Dr / To Depreciation A/c'], ['Straight line: cost × rate × months ÷ 12', 'depreciation on original cost'], ['Written down value: book value × rate × months ÷ 12', 'depreciation on the opening book value'], ['Balance sheet: asset − depreciation', 'show the deduction inside the asset line']],
      ex: [{ q: 'Machinery ₹2,50,000 in the trial balance includes ₹50,000 bought on 1 October 2025. Depreciate at 10% p.a. Year ends 31 March 2026.',
        a: 'Old machinery: ₹2,00,000 × 10% = ₹20,000. New machinery: ₹50,000 × 10% × 6 ÷ 12 = ₹2,500. Total ₹22,500. P&L Dr: Depreciation on machinery ₹22,500. Balance sheet: Machinery ₹2,50,000 − ₹22,500 = ₹2,27,500.',
        h: jr([{ dr: [['Depreciation A/c', 22500]], cr: [['Machinery A/c', 22500]], n: 'Being depreciation on machinery at 10% p.a., on the new machine for six months' }, { dr: [['Profit and Loss A/c', 22500]], cr: [['Depreciation A/c', 22500]], n: 'Being depreciation transferred to the P&L account' }]) }],
      rules: [['Depreciation outside the trial balance: P&L Dr and less from the asset', 'Depreciation inside the trial balance: P&L Dr only, the asset is already reduced.'], ['Charge only for the months the asset was used', 'If the question says “depreciate at 10%” without “p.a.”, many teachers accept a full year; write your assumption.'], ['Land is not depreciated', 'Buildings, machinery, furniture, vehicles and computers are.']],
      hooks: [['“Use it, lose it, charge it”', 'Every year of use takes a slice of the cost to P&L.'], ['“Count the months”', 'Additions during the year: months used ÷ 12.']],
      mist: ['Charging a full year on an asset bought in the middle of the year.', 'Deducting depreciation twice when it is already in the trial balance.', 'Showing depreciation on the liabilities side.'],
      board: 'Numerical part of final accounts questions; MCQ on why depreciation is a non-cash expense; links back to Chapter 7.',
      where: 'P&L A/c debit side and deducted from the asset in the balance sheet.', sim: 'explore' },

    { id: 'bad', icon: '🚫', name: 'Bad debts and provision for doubtful debts',
      idea: 'Bad debts are amounts that customers will certainly not pay: they are a loss, debited to the P&L account and taken out of debtors. Further bad debts given as an adjustment are deducted from debtors first. Some of the remaining debtors may not pay either, so by conservatism a provision for doubtful debts is created, usually a percentage of the debtors left after further bad debts. The old provision in the trial balance is used up first, so the P&L account carries only the difference.',
      f: [['P&L charge = Bad debts (trial balance) + Further bad debts + New provision − Old provision', 'the amount debited to the P&L account; if negative, credit the P&L account with the excess'], ['New provision = rate × (Debtors − Further bad debts)', 'the provision is made on good debtors only'], ['Balance sheet: Debtors − Further bad debts − New provision', 'how debtors are shown'], ['Bad Debts A/c Dr / To Debtors A/c', 'writing off a further bad debt'], ['Profit and Loss A/c Dr / To Provision for Doubtful Debts A/c', 'creating or raising the provision']],
      ex: [{ q: 'Debtors ₹1,05,000, bad debts in the trial balance ₹3,000, provision for doubtful debts (old) ₹4,000. Adjustments: further bad debts ₹5,000; make a provision of 5% on debtors. Show the provision account and the final accounts.',
        a: 'Good debtors = ₹1,05,000 − ₹5,000 = ₹1,00,000. New provision = 5% × ₹1,00,000 = ₹5,000. P&L charge = ₹3,000 + ₹5,000 + ₹5,000 − ₹4,000 = ₹9,000. Balance sheet: Debtors ₹1,05,000 − ₹5,000 − ₹5,000 = ₹95,000.',
        h: tacc('Provision for Doubtful Debts Account', [['To Bad debts (3,000 + 5,000)', 8000], ['To Balance c/d (new provision)', 5000]], [['By Balance b/d (old provision)', 4000], ['By Profit and Loss A/c (balancing figure)', 9000]]) },
        { q: 'Debtors ₹60,000, bad debts ₹1,000, further bad debts ₹1,000, old provision ₹6,000; new provision 5%. What goes to the P&L account?',
          a: 'New provision = 5% × ₹59,000 = ₹2,950. Charge = ₹1,000 + ₹1,000 + ₹2,950 − ₹6,000 = −₹1,050. The old provision is more than enough, so ₹1,050 is credited to the P&L account (excess provision written back). Balance sheet: Debtors ₹60,000 − ₹1,000 − ₹2,950 = ₹56,050.' }],
      rules: [['Deduct further bad debts before working the provision', 'Exception: if the question says the provision is on the debtors “as given in the trial balance”, follow the question.'], ['The old provision reduces the charge', 'If the old provision is more than bad debts plus the new provision, the excess is credited to the P&L account.'], ['Show only the new provision in the balance sheet', 'The old provision disappears: it has been used up or replaced.'], ['Bad debts recovered are an income', 'A debt written off earlier and now recovered is credited to the P&L account; it does not touch debtors.']],
      hooks: [['“Bad + further + new − old”', 'The P&L charge in four words.'], ['“Write off first, then provide”', 'Further bad debts come out of debtors before the percentage is taken.']],
      mist: ['Taking the provision percentage on debtors before deducting further bad debts.', 'Deducting the old provision from debtors in the balance sheet as well as the new one.', 'Debiting the P&L account with the full new provision and ignoring the old one.'],
      board: 'A 3 or 4-mark question to prepare the provision for doubtful debts account or to show the P&L and balance sheet effect; assertion-reason on conservatism; always inside the 6-mark final accounts question.',
      where: 'P&L A/c debit side (net charge) and deducted from debtors in the balance sheet.', sim: 'pdd' },

    { id: 'pdisc', icon: '🏷️', name: 'Provision for discount on debtors',
      idea: 'Customers who pay promptly may take a cash discount. The discount they will take next year belongs to this year’s sales, so a provision for discount on debtors is created. It is worked on good debtors only: debtors after further bad debts and after the provision for doubtful debts, because doubtful debtors will not pay early, or at all. Debit the P&L account and deduct the provision from debtors in the balance sheet.',
      f: [['Provision for discount = rate × (Debtors − Further bad debts − Provision for doubtful debts)', 'the base for the provision'], ['Profit and Loss A/c Dr / To Provision for Discount on Debtors A/c', 'creating the provision'], ['P&L charge = Discount allowed + New provision for discount − Old provision for discount', 'when there is an old provision for discount as well'], ['Balance sheet: Debtors − Further bad debts − Provision for doubtful debts − Provision for discount', 'the order of deductions']],
      ex: [{ q: 'Continue the last example: debtors ₹1,05,000, further bad debts ₹5,000, provision for doubtful debts ₹5,000. Create a provision for discount on debtors at 2%.',
        a: 'Base = ₹1,05,000 − ₹5,000 − ₹5,000 = ₹95,000. Provision for discount = 2% × ₹95,000 = ₹1,900. P&L Dr: Provision for discount on debtors ₹1,900. Balance sheet: Debtors ₹1,05,000 − ₹5,000 − ₹5,000 − ₹1,900 = ₹93,100.',
        h: jr([{ dr: [['Profit and Loss A/c', 1900]], cr: [['Provision for Discount on Debtors A/c', 1900]], n: 'Being provision for discount on debtors at 2% created' }]) }],
      rules: [['Work the doubtful debts provision first, then the discount provision', 'If the question gives only a discount provision, take it on debtors after further bad debts.'], ['Discount is allowed only to debtors who pay', 'That is why doubtful debtors are taken out of the base.'], ['Old provision for discount reduces the charge', 'Just as the old provision for doubtful debts does.']],
      hooks: [['“Bad, doubtful, discount: in that order”', 'The order of deductions from debtors.'], ['“Discount only for those who pay”', 'The base excludes bad and doubtful debts.']],
      mist: ['Working the discount provision on gross debtors.', 'Showing provision for discount on the liabilities side.', 'Taking the discount provision before the doubtful debts provision.'],
      board: 'Usually one line inside the 6-mark final accounts question; sometimes a 3-mark question on the debtors line of the balance sheet.',
      where: 'P&L A/c debit side and deducted from debtors in the balance sheet.', sim: 'pdd' },

    { id: 'abn', icon: '🔥', name: 'Abnormal loss of goods, insured and uninsured',
      idea: 'A normal loss is part of the business: evaporation, small breakages. It stays inside the cost of goods and needs no entry. An abnormal loss is sudden and unusual: goods lost by fire, flood, theft or accident. The goods lost are taken out of the trading account (credit side, at cost) so that gross profit is the profit on goods actually sold, and the loss is charged to the P&L account. If the goods were insured, the claim admitted by the insurer is an asset (insurance claim receivable) until received, and only the part not covered goes to the P&L account.',
      f: [['Loss by Fire A/c Dr / To Trading A/c (or Purchases A/c)', 'taking the goods lost (at cost) out of the trading account'], ['Insurance Claim A/c Dr; Profit and Loss A/c Dr / To Loss by Fire A/c', 'claim admitted and the net loss'], ['Trading A/c Cr: By Loss by fire (full cost)', 'first effect'], ['P&L A/c Dr: Loss by fire − Insurance claim', 'second effect: the net loss only'], ['Balance sheet assets: Insurance claim receivable', 'third line when a claim is admitted but not yet received']],
      ex: [{ q: 'Goods costing ₹20,000 were destroyed by fire. The insurance company admitted a claim of ₹15,000, not yet received. Pass the entries and show them.',
        a: 'Trading account Cr: By Loss by fire ₹20,000. P&L account Dr: Loss by fire ₹20,000 − insurance claim ₹15,000 = ₹5,000. Balance sheet assets: Insurance claim receivable ₹15,000. Uninsured: the whole ₹20,000 goes to the P&L account and there is no balance sheet line. Fully insured (claim ₹20,000): nothing goes to the P&L account.',
        h: jr([{ dr: [['Loss by Fire A/c', 20000]], cr: [['Trading A/c', 20000]], n: 'Being goods costing ₹20,000 destroyed by fire' }, { dr: [['Insurance Claim A/c', 15000], ['Profit and Loss A/c', 5000]], cr: [['Loss by Fire A/c', 20000]], n: 'Being claim admitted by the insurer and the balance written off' }]) }],
      rules: [['Credit the trading account with the full cost of goods lost', 'Some books credit the purchases account instead (deduct from purchases); gross profit is the same either way.'], ['Only the loss not covered by insurance goes to the P&L account', 'A claim admitted but not received is a current asset; once received it becomes part of cash or bank.'], ['Normal loss needs no entry', 'It is already inside the cost of the goods that remain.'], ['Goods lost are valued at cost', 'Not at selling price: the firm loses what the goods cost it.']],
      hooks: [['“Out of trading, into P&L, claim to the balance sheet”', 'The three places for an insured abnormal loss.'], ['“Normal stays, abnormal goes”', 'Normal loss stays in cost; abnormal loss leaves the trading account.']],
      mist: ['Debiting the trading account with the goods lost.', 'Charging the full loss to P&L when part is insured.', 'Forgetting the insurance claim in the balance sheet.'],
      board: 'Entries for 3 marks; one adjustment in the 6-mark final accounts question; assertion-reason on why abnormal loss is credited to the trading account.',
      where: 'Trading A/c credit side (full cost), P&L A/c debit side (uninsured part), balance sheet asset (claim receivable).', sim: 'abn' },

    { id: 'goods', icon: '🎁', name: 'Goods taken for personal use, staff welfare, samples or charity',
      idea: 'Goods bought for sale sometimes leave the business without being sold. If the proprietor takes them home, they are drawings. If they are given to the staff (for example festival gifts), they are a staff welfare expense; free samples are an advertisement expense; goods given in charity are a charity expense. In every case the goods are taken out of purchases at cost, because they were not sold, and the second effect depends on who got them.',
      f: [['Drawings A/c Dr / To Purchases A/c', 'goods taken by the proprietor: less from purchases, add to drawings (less from capital)'], ['Staff Welfare Expenses A/c Dr / To Purchases A/c', 'goods given to staff: less from purchases, P&L Dr'], ['Advertisement A/c Dr / To Purchases A/c', 'goods given as free samples'], ['Charity A/c Dr / To Purchases A/c', 'goods given in charity'], ['Value at cost price', 'not at selling price']],
      ex: [{ q: 'Arjun Stores: goods costing ₹4,000 taken by the proprietor, goods costing ₹2,000 given to staff as Diwali gifts and goods costing ₹1,500 distributed as free samples. Purchases in the trial balance ₹1,50,000.',
        a: 'Trading account Dr: Purchases ₹1,50,000 − ₹4,000 − ₹2,000 − ₹1,500 = ₹1,42,500. P&L Dr: Staff welfare ₹2,000; Advertisement (free samples) ₹1,500. Balance sheet: Capital less Drawings, with drawings increased by ₹4,000.',
        h: jr([{ dr: [['Drawings A/c', 4000]], cr: [['Purchases A/c', 4000]], n: 'Being goods taken by the proprietor for personal use, at cost' }, { dr: [['Staff Welfare Expenses A/c', 2000], ['Advertisement A/c', 1500]], cr: [['Purchases A/c', 3500]], n: 'Being goods given to staff as gifts and distributed as free samples' }]) }],
      rules: [['Goods leaving without a sale are taken out of purchases at cost', 'If a question gives the selling price and the gross profit margin, convert to cost first.'], ['Drawings in goods reduce capital, not profit', 'Staff welfare, samples and charity are business expenses in the P&L account.'], ['With GST, input tax credit on goods used for personal purposes is not allowed', 'That GST entry is beyond the Class 11 adjustments; record the goods at cost as shown.']],
      hooks: [['“Owner’s goods: drawings. Staff goods: welfare.”', 'Who got the goods decides the second effect.'], ['“Out of purchases at cost”', 'The first effect is always the same.']],
      mist: ['Recording goods drawn at selling price.', 'Crediting sales instead of purchases.', 'Showing goods given to staff as drawings.'],
      board: 'MCQ on the entry for goods drawn; one adjustment in final accounts questions.',
      where: 'Purchases (less) in the trading account; then drawings (capital) or an expense in the P&L account.', sim: 'explore' },

    { id: 'iocmc', icon: '🧑‍💼', name: 'Interest on capital and manager’s commission',
      idea: 'Interest on capital is allowed to the proprietor so that the profit shows what the business earned after paying for the capital it used. It is debited to the P&L account and added to capital, so the proprietor’s total capital does not change: profit falls and capital rises by the same amount. A manager is sometimes paid a commission on net profit. The question tells you the base: “on net profit before charging such commission” means profit × rate ÷ 100; “after charging such commission” means profit × rate ÷ (100 + rate), because the commission is itself part of the profit before it.',
      f: [['Interest on Capital A/c Dr / To Capital A/c', 'P&L Dr and added to capital'], ['Interest on capital = capital × rate × months ÷ 12', 'additional capital during the year earns interest only from the date it came in'], ['Commission before charging = Profit × r ÷ 100', 'when the commission is on profit before it'], ['Commission after charging = Profit × r ÷ (100 + r)', 'when the commission is on profit after it'], ['Manager’s Commission A/c Dr / To Outstanding Commission A/c', 'P&L Dr and a current liability until paid']],
      ex: [{ q: 'Capital on 1 April 2025 ₹3,00,000; additional capital ₹60,000 brought in on 1 October 2025. Interest on capital at 6% p.a.',
        a: 'On ₹3,00,000 for 12 months: ₹18,000. On ₹60,000 for 6 months: ₹60,000 × 6% × 6 ÷ 12 = ₹1,800. Total ₹19,800. P&L Dr: Interest on capital ₹19,800. Balance sheet: Capital ₹3,00,000 + ₹60,000 + interest ₹19,800 + net profit − drawings.',
        h: jr([{ dr: [['Interest on Capital A/c', 19800]], cr: [['Capital A/c', 19800]], n: 'Being interest on capital at 6% p.a. allowed' }]) },
        { q: 'Net profit before manager’s commission is ₹1,10,000. The manager gets 10%. Find the commission (a) on profit before charging it, (b) on profit after charging it.',
          a: '(a) ₹1,10,000 × 10 ÷ 100 = ₹11,000. (b) ₹1,10,000 × 10 ÷ 110 = ₹10,000. Check (b): profit after commission ₹1,00,000, and 10% of ₹1,00,000 = ₹10,000. P&L Dr: Manager’s commission; balance sheet liabilities: Commission payable (if unpaid).',
          h: jr([{ dr: [['Manager’s Commission A/c', 10000]], cr: [['Outstanding Manager’s Commission A/c', 10000]], n: 'Being 10% commission on net profit after charging such commission' }]) }],
      rules: [['Interest on capital is a charge against profit, an expense that is credited back to the owner’s capital', 'It moves profit into capital; the proprietor’s total capital is unchanged by it.'], ['Read the commission base carefully', '“After charging” gives the smaller figure: divide by 100 + r, not 100.'], ['Work the commission last', 'It depends on the profit after every other adjustment, so prepare the rest of the P&L account first. If the question says “after charging interest on capital”, include that interest before working the commission.']],
      hooks: [['“After charging: 100 plus r below”', 'Profit × r ÷ (100 + r).'], ['“Interest on capital: out of profit, into capital”', 'No change to the proprietor’s total.']],
      mist: ['Using 100 instead of 100 + r for commission after charging.', 'Working the commission on gross profit.', 'Forgetting to add interest on capital to the capital account.'],
      board: '3-mark question on manager’s commission both ways; one or two adjustments in the 6-mark final accounts question.',
      where: 'Interest on capital: P&L Dr and added to capital. Commission: P&L Dr and a liability.', sim: 'mgr' },

    { id: 'full', icon: '🧾', name: 'Full worked set: final accounts with adjustments',
      idea: 'Meena Traders (a made-up business). Below is the trial balance on 31 March 2026 and twelve adjustments plus closing stock. The trading and profit and loss account and the balance sheet are prepared with every adjustment shown in both places (highlighted). Work it yourself first, then compare. The lab “Final accounts builder” uses the same figures: switch adjustments on and off and watch both statements change together.',
      f: [['Gross profit = Net sales + Closing stock + Abnormal loss − (Opening stock + Net purchases + Direct expenses)', 'balancing figure of the trading account'], ['Net profit = Gross profit + Other incomes − Indirect expenses and losses', 'balancing figure of the P&L account'], ['Closing capital = Opening capital + Interest on capital + Net profit − Drawings', 'capital in the balance sheet'], ['Total liabilities = Total assets', 'the check that every adjustment was shown twice']],
      ex: [{ q: 'Trial balance of Meena Traders as on 31 March 2026', a: 'The trial balance agrees at ₹5,98,000. Adjustments: closing stock ₹50,000; ' + ADJ.map(function (a) { return a.t.charAt(0).toLowerCase() + a.t.slice(1); }).join('; ') + '. Manager’s commission is on net profit after charging interest on capital and the commission itself.', h: tbTable() },
        { q: 'Trading and P&L account and balance sheet (adjustments highlighted)', a: 'Gross profit ' + inr(FULL.gp) + '; profit before manager’s commission ' + inr(FULL.pre) + '; commission ' + inr(FULL.mc) + '; net profit ' + inr(FULL.np) + '. The balance sheet totals ' + inr(FULL.bl) + ' on both sides. Assets are in order of permanence (fixed assets first); some schools prefer order of liquidity: either is accepted if used consistently.', h: finalsHtml(allOn(), FULL) + '<h4 style="margin:12px 0 4px">Working notes</h4><ol class="oc-steps">' + FULL.w.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '<li>Capital: ₹2,00,000 + interest ₹12,000 + net profit ' + inr(FULL.np) + ' − drawings ₹28,000 (₹24,000 + goods ₹4,000) = ' + inr(200000 + 12000 + FULL.np - 28000) + '.</li></ol>' }],
      rules: [['Prepare in this order: trading account, P&L account, balance sheet', 'Work the manager’s commission at the very end of the P&L account, because it depends on the profit.'], ['Tick each adjustment twice as you use it', 'Uninsured abnormal loss and staff welfare goods have both their effects inside the trading and P&L account.'], ['Show the working inside the statement', 'Write “Salaries 36,000 + 3,000 outstanding” rather than only 39,000: the marking scheme gives marks for each adjustment.']],
      hooks: [['“Trade, profit, position”', 'The order of the three statements.'], ['“If it does not tally, find the lonely adjustment”', 'An adjustment shown only once is the usual reason a balance sheet does not agree.']],
      mist: ['Putting drawings on the assets side instead of deducting them from capital.', 'Forgetting closing stock in the balance sheet after crediting it to the trading account.', 'Working the manager’s commission before all other expenses are charged.'],
      board: 'The 6-mark practical question: prepare the trading and P&L account for the year and the balance sheet with four to six adjustments. Neat format, Dr and Cr headings and the working inside each line earn the marks.',
      where: 'All of the above, together.', sim: 'build' }
  ];

  /* ------------------------------------------------------------------ labs */
  var S = { ea: 0, amt: 12000, deb: 105000, bd: 3000, fbd: 5000, old: 4000, rate: 5, drate: 2, P: 110000, r: 10, base: 'after', lost: 20000, ins: 'part', cp: 75, cs: 50000, qs: 0 };
  ADJ.forEach(function (a) { S['b_' + a.k] = 1; });
  var state = { tab: 'start', topic: 'why', sim: 'explore' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, fmt) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '" data-fmt="' + (fmt || '') + '">' + showVal(S[k], fmt) + '</b></label>'; }
  function showVal(v, fmt) { return fmt === 'r' ? inr(v) : fmt === '%' ? v + '%' : String(v); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · adjustment explorer */
  var EX = [
    { n: 'Closing stock', e: [['Closing Stock A/c', 'Trading A/c']], p: [['t', 'cr', 'By Closing stock'], ['b', 'a', 'Closing stock (current asset)']], note: 'If closing stock is inside the trial balance (adjusted purchases), show it only in the balance sheet.' },
    { n: 'Outstanding salary', e: [['Salaries A/c', 'Outstanding Salaries A/c']], p: [['p', 'dr', 'To Salaries: add outstanding'], ['b', 'l', 'Outstanding salaries']], note: 'Outstanding wages would go to the trading account instead, because wages are a direct expense.' },
    { n: 'Prepaid insurance', e: [['Prepaid Insurance A/c', 'Insurance A/c']], p: [['p', 'dr', 'To Insurance: less prepaid'], ['b', 'a', 'Prepaid insurance']], note: 'The deduction stays on the debit side of the P&L account, inside the insurance line.' },
    { n: 'Accrued interest', e: [['Accrued Interest A/c', 'Interest A/c']], p: [['p', 'cr', 'By Interest: add accrued'], ['b', 'a', 'Accrued interest']], note: 'Earned this year, received next year: an asset now.' },
    { n: 'Rent received in advance', e: [['Rent Received A/c', 'Rent Received in Advance A/c']], p: [['p', 'cr', 'By Rent received: less advance'], ['b', 'l', 'Rent received in advance']], note: 'The firm owes the tenant a service, so it is a liability.' },
    { n: 'Depreciation', e: [['Depreciation A/c', 'Machinery A/c'], ['Profit and Loss A/c', 'Depreciation A/c']], p: [['p', 'dr', 'To Depreciation'], ['b', 'a', 'Machinery: less depreciation']], note: 'If depreciation is inside the trial balance, the asset is already reduced: P&L only.' },
    { n: 'Further bad debts', e: [['Bad Debts A/c', 'Debtors A/c']], p: [['p', 'dr', 'To Bad debts: add further'], ['b', 'a', 'Debtors: less further bad debts']], note: 'Write off further bad debts before working any provision.' },
    { n: 'New provision for doubtful debts', e: [['Profit and Loss A/c', 'Provision for Doubtful Debts A/c']], p: [['p', 'dr', 'To Bad debts: add new provision, less old'], ['b', 'a', 'Debtors: less provision']], note: 'Only the difference between the new and the old provision reaches the P&L account. Try the provision lab.' },
    { n: 'Provision for discount on debtors', e: [['Profit and Loss A/c', 'Provision for Discount on Debtors A/c']], p: [['p', 'dr', 'To Provision for discount'], ['b', 'a', 'Debtors: less provision for discount']], note: 'Worked on debtors after bad debts and the doubtful debts provision.' },
    { n: 'Abnormal loss, uninsured', e: [['Loss by Fire A/c', 'Trading A/c'], ['Profit and Loss A/c', 'Loss by Fire A/c']], p: [['t', 'cr', 'By Loss by fire'], ['p', 'dr', 'To Loss by fire']], note: 'Both effects are in the trading and P&L account. If insured, the claim becomes an asset: try the abnormal loss lab.' },
    { n: 'Goods taken for personal use', e: [['Drawings A/c', 'Purchases A/c']], p: [['t', 'dr', 'To Purchases: less goods drawn'], ['b', 'l', 'Capital: drawings increased']], note: 'At cost price. It changes capital through drawings, not through an expense.' },
    { n: 'Goods given for staff welfare', e: [['Staff Welfare Expenses A/c', 'Purchases A/c']], p: [['t', 'dr', 'To Purchases: less goods given'], ['p', 'dr', 'To Staff welfare expenses']], note: 'Free samples work the same way, with Advertisement in place of Staff welfare.' },
    { n: 'Interest on capital', e: [['Interest on Capital A/c', 'Capital A/c']], p: [['p', 'dr', 'To Interest on capital'], ['b', 'l', 'Capital: add interest']], note: 'Profit falls and capital rises by the same amount.' },
    { n: 'Manager’s commission', e: [['Manager’s Commission A/c', 'Outstanding Commission A/c']], p: [['p', 'dr', 'To Manager’s commission'], ['b', 'l', 'Commission payable']], note: 'Work it last, on the profit the question names. Try the manager’s commission lab.' }
  ];
  function box(title, hl, hr, key, places, a) {
    var side = function (s) { var hit = places.filter(function (p) { return p[0] === key && p[1] === s; }); return hit.length ? hit.map(function (p) { return '<div style="background:#fff4e0;border:1.5px solid var(--or);border-radius:8px;padding:6px 8px;margin:4px 0;font-size:13px"><b>' + esc(p[2]) + '</b><br><span class="oc-mono">' + inr(a) + '</span></div>'; }).join('') : '<div class="oc-small" style="color:#9aa3b5;padding:6px 0">no change</div>'; };
    var on = places.some(function (p) { return p[0] === key; });
    return '<div class="oc-card" style="' + (on ? 'border:2px solid var(--or)' : 'opacity:.75') + '"><h3 style="font-size:16px">' + title + '</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px"><div><div class="oc-small"><b>' + hl + '</b></div>' + side(key === 'b' ? 'l' : 'dr') + '</div><div><div class="oc-small"><b>' + hr + '</b></div>' + side(key === 'b' ? 'a' : 'cr') + '</div></div></div>';
  }
  SIM.explore = {
    html: function () { return '<div class="oc-ctl"><label>Adjustment</label>' + pills('ea', EX.map(function (x, i) { return [i, x.n]; }), S.ea, 'or') + '</div>' + slider('amt', 'Amount of the adjustment (₹)', 1000, 50000, 500, 'r') + '<div id="o-x"></div>'; },
    update: function () {
      var o = $('#o-x'); if (!o) return; var x = EX[S.ea] || EX[0], a = S.amt;
      o.innerHTML = '<h4 style="margin:10px 0 4px">Adjusting entry</h4>' + jr(x.e.map(function (e) { return { dr: [[e[0], a]], cr: [[e[1], a]], n: 'Being adjustment for ' + x.n.toLowerCase() }; })) +
        '<h4 style="margin:12px 0 4px">Where it goes: two places</h4><div class="oc-grid oc-g3">' + box('Trading A/c', 'Dr', 'Cr', 't', x.p, a) + box('Profit and Loss A/c', 'Dr', 'Cr', 'p', x.p, a) + box('Balance Sheet', 'Liabilities', 'Assets', 'b', x.p, a) + '</div>' +
        '<div class="oc-good">First effect: ' + esc(x.p[0][2]) + ' (' + { t: 'trading account', p: 'P&L account', b: 'balance sheet' }[x.p[0][0]] + '). Second effect: ' + esc(x.p[1][2]) + ' (' + { t: 'trading account', p: 'P&L account', b: 'balance sheet' }[x.p[1][0]] + ').</div><p class="oc-note">' + esc(x.note) + '</p>';
    }
  };

  /* 2 · provision for doubtful debts and discount */
  SIM.pdd = {
    html: function () { return slider('deb', 'Debtors in the trial balance', 40000, 200000, 1000, 'r') + slider('bd', 'Bad debts in the trial balance', 0, 10000, 500, 'r') + slider('fbd', 'Further bad debts (adjustment)', 0, 10000, 500, 'r') + slider('old', 'Old provision for doubtful debts (trial balance)', 0, 15000, 500, 'r') + slider('rate', 'New provision for doubtful debts, % of debtors', 0, 10, 1, '%') + slider('drate', 'Provision for discount on debtors, %', 0, 5, 0.5, '%') + '<div id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'); if (!o) return;
      var good = S.deb - S.fbd, np = Math.round(good * S.rate / 100), ch = S.bd + S.fbd + np - S.old, base = good - np, disc = Math.round(base * S.drate / 100), bs = S.deb - S.fbd - np - disc;
      var L = [['To Bad debts (' + grp(S.bd) + ' + ' + grp(S.fbd) + ')', S.bd + S.fbd], ['To Balance c/d (new provision)', np]], R = [['By Balance b/d (old provision)', S.old]];
      if (ch >= 0) R.push(['By Profit and Loss A/c', ch]); else L.push(['To Profit and Loss A/c (excess written back)', -ch]);
      o.innerHTML = tacc('Provision for Doubtful Debts Account (bad debts transferred to it)', L, R) +
        '<div class="oc-out" style="margin-top:10px"><div class="oc-eq">Good debtors = ' + inr(S.deb) + ' − ' + inr(S.fbd) + ' = <b>' + inr(good) + '</b><br>New provision = ' + S.rate + '% × ' + inr(good) + ' = <b>' + inr(np) + '</b><br>P&L charge = ' + inr(S.bd) + ' + ' + inr(S.fbd) + ' + ' + inr(np) + ' − ' + inr(S.old) + ' = <b>' + inr(ch) + '</b><br>Provision for discount = ' + S.drate + '% × (' + inr(good) + ' − ' + inr(np) + ') = ' + S.drate + '% × ' + inr(base) + ' = <b>' + inr(disc) + '</b></div></div>' +
        tbl(['Statement', 'How it is shown', 'Amount'], [['P&L A/c', ch >= 0 ? 'Dr: Bad debts ' + grp(S.bd) + ' + further ' + grp(S.fbd) + ' + new provision ' + grp(np) + ' − old provision ' + grp(S.old) : 'Cr: excess provision written back (old ' + grp(S.old) + ' − bad debts ' + grp(S.bd + S.fbd) + ' − new provision ' + grp(np) + ')', '<span ' + NUM.slice(0, -1) + '">' + inr(Math.abs(ch)) + '</span>'], ['P&L A/c', S.drate ? 'Dr: Provision for discount on debtors' : 'no provision for discount', '<span ' + NUM.slice(0, -1) + '">' + inr(disc) + '</span>'], ['Balance sheet', 'Debtors ' + grp(S.deb) + ' − further bad debts ' + grp(S.fbd) + ' − provision ' + grp(np) + ' − discount provision ' + grp(disc), '<span ' + NUM.slice(0, -1) + '">' + inr(bs) + '</span>']], 420) +
        (ch < 0 ? '<div class="oc-good">The old provision is more than the bad debts plus the new provision, so the excess ' + inr(-ch) + ' is credited to the P&L account: profit goes up.</div>' : ch === 0 ? '<div class="oc-good">The old provision exactly covers the bad debts and the new provision: nothing goes to the P&L account.</div>' : '<div class="oc-good">The P&L account is charged ' + inr(ch) + ', not the full ' + inr(S.bd + S.fbd + np) + ', because the old provision of ' + inr(S.old) + ' was made last year for this purpose.</div>');
    }
  };

  /* 3 · manager’s commission */
  SIM.mgr = {
    html: function () { return slider('P', 'Net profit before manager’s commission', 20000, 500000, 5000, 'r') + slider('r', 'Commission rate, %', 1, 20, 1, '%') + '<div class="oc-ctl"><label>The question says the commission is on net profit</label>' + pills('base', [['before', 'before charging it'], ['after', 'after charging it']], S.base, 'or') + '</div><div id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'); if (!o) return;
      var b = S.P * S.r / 100, a = S.P * S.r / (100 + S.r), c = S.base === 'after' ? a : b, np = S.P - c, mx = b || 1;
      var bar = function (v, lab, on) { return '<div style="margin:6px 0"><div class="oc-small">' + lab + '</div><div style="display:flex;align-items:center;gap:8px"><div style="height:18px;border-radius:6px;background:' + (on ? 'var(--or)' : '#cfd6e4') + ';width:' + Math.max(4, v / mx * 70) + '%"></div><b class="oc-mono">' + inr2(v) + '</b></div></div>'; };
      o.innerHTML = '<div class="oc-out">' + bar(b, 'Before charging: ' + inr(S.P) + ' × ' + S.r + ' ÷ 100', S.base === 'before') + bar(a, 'After charging: ' + inr(S.P) + ' × ' + S.r + ' ÷ ' + (100 + S.r), S.base === 'after') + '</div>' +
        '<div class="oc-eq" style="margin-top:8px">Commission = <b>' + inr2(c) + '</b>' + (Math.abs(c - Math.round(c)) > 0.004 ? ' (shown as ' + inr(c) + ' in the accounts)' : '') + '<br>Net profit after commission = ' + inr(S.P) + ' − ' + inr2(c) + ' = <b>' + inr2(np) + '</b><br>Check: ' + S.r + '% of ' + (S.base === 'after' ? 'net profit after commission ' + inr2(np) : 'profit before commission ' + inr(S.P)) + ' = ' + inr2(S.base === 'after' ? np * S.r / 100 : b) + '</div>' +
        jr([{ dr: [['Manager’s Commission A/c', Math.round(c)]], cr: [['Outstanding Manager’s Commission A/c', Math.round(c)]], n: 'Being ' + S.r + '% commission on net profit ' + (S.base === 'after' ? 'after' : 'before') + ' charging such commission' }]) +
        '<div class="oc-good">“After charging” is smaller by ' + inr2(b - a) + ', because the commission is itself part of the profit it is worked on. P&L Dr: Manager’s commission; balance sheet liabilities: Commission payable until it is paid.</div>';
    }
  };

  /* 4 · abnormal loss */
  SIM.abn = {
    html: function () { return slider('lost', 'Cost of goods destroyed by fire', 5000, 100000, 1000, 'r') + '<div class="oc-ctl"><label>Insurance</label>' + pills('ins', [['none', 'not insured'], ['part', 'claim admitted for part'], ['full', 'claim admitted in full']], S.ins, 'or') + '</div>' + slider('cp', 'Part of the loss admitted by the insurer, % (used when “part” is chosen)', 0, 100, 5, '%') + '<div id="o-a"></div>'; },
    update: function () {
      var o = $('#o-a'); if (!o) return;
      var L = S.lost, cl = S.ins === 'none' ? 0 : S.ins === 'full' ? L : Math.round(L * S.cp / 100), net = L - cl;
      var e2 = { dr: [], cr: [['Loss by Fire A/c', L]], n: cl === L ? 'Being the full claim admitted by the insurer' : cl ? 'Being claim admitted by the insurer and the balance written off' : 'Being the uninsured loss written off to the P&L account' };
      if (cl) e2.dr.push(['Insurance Claim A/c', cl]); if (net) e2.dr.push(['Profit and Loss A/c', net]);
      o.innerHTML = jr([{ dr: [['Loss by Fire A/c', L]], cr: [['Trading A/c', L]], n: 'Being goods costing ' + inr(L) + ' destroyed by fire' }, e2]) +
        tbl(['Statement', 'Line', 'Amount'], [['Trading A/c (Cr)', 'By Loss by fire', '<span ' + NUM.slice(0, -1) + '">' + inr(L) + '</span>'], ['P&L A/c (Dr)', net ? 'To Loss by fire ' + grp(L) + (cl ? ' − insurance claim ' + grp(cl) : '') : 'nothing: the insurer bears the whole loss', '<span ' + NUM.slice(0, -1) + '">' + inr(net) + '</span>'], ['Balance sheet (assets)', cl ? 'Insurance claim receivable (until received)' : 'nothing: there is no claim', '<span ' + NUM.slice(0, -1) + '">' + inr(cl) + '</span>']], 420) +
        '<div class="oc-good">Gross profit is unaffected by the fire: the goods lost leave the trading account at cost. Net profit falls by ' + inr(net) + ', the part the insurer does not pay.</div><p class="oc-small">A normal loss (evaporation, small breakage) would need no entry at all.</p>';
    }
  };

  /* 5 · double-effect classifier */
  var QZ = [
    ['Outstanding wages ₹3,000', 'tdr', 'liab', 'Wages are a direct expense: add in the trading account; the unpaid amount is a liability.'],
    ['Prepaid insurance ₹1,200', 'pdr', 'asset', 'Deduct from insurance on the P&L debit side; the unexpired part is an asset.'],
    ['Interest accrued on investments ₹900', 'pcr', 'asset', 'Add to interest on the P&L credit side; the amount receivable is an asset.'],
    ['Rent received in advance ₹2,000', 'pcr', 'liab', 'Deduct from rent received on the P&L credit side; the firm owes the tenant a service.'],
    ['Depreciation on furniture ₹1,500', 'pdr', 'lessa', 'Debit the P&L account; deduct from furniture in the balance sheet.'],
    ['Closing stock ₹45,000 (not in the trial balance)', 'tcr', 'asset', 'Credit the trading account; show as a current asset.'],
    ['Goods ₹2,500 taken by the proprietor', 'tdr', 'cap', 'Deduct from purchases on the trading debit side; add to drawings, which are deducted from capital.'],
    ['Interest on capital ₹6,000', 'pdr', 'cap', 'Debit the P&L account; add to capital.'],
    ['Further bad debts ₹800', 'pdr', 'lessa', 'Add to bad debts on the P&L debit side; deduct from debtors.'],
    ['Manager’s commission payable ₹3,500', 'pdr', 'liab', 'Debit the P&L account; unpaid commission is a liability.']
  ];
  var QA = [['tdr', 'Trading Dr'], ['tcr', 'Trading Cr'], ['pdr', 'P&L Dr'], ['pcr', 'P&L Cr']], QB = [['liab', 'Liability'], ['asset', 'Asset'], ['lessa', 'Less from an asset'], ['cap', 'Capital or drawings']];
  QZ.forEach(function (q, i) { S['qa' + i] = ''; S['qb' + i] = ''; });
  SIM.quiz = {
    act: function (a) { QZ.forEach(function (q, i) { S['qa' + i] = a === 'show' ? q[1] : ''; S['qb' + i] = a === 'show' ? q[2] : ''; }); S.qs = a === 'show' ? 1 : 0; },
    html: function () {
      return '<p class="oc-small">For each adjustment pick the first effect (trading or P&L account, which side) and the second effect (balance sheet). Marks appear as you answer.</p><div class="oc-grid oc-g2">' + QZ.map(function (q, i) {
        return '<div class="oc-card"><b>' + (i + 1) + '. ' + esc(q[0]) + '</b><div class="oc-ctl" style="margin:6px 0 2px"><label>First effect</label>' + pills('qa' + i, QA, S['qa' + i]) + '</div><div class="oc-ctl" style="margin:2px 0"><label>Second effect</label>' + pills('qb' + i, QB, S['qb' + i]) + '</div><div class="oc-small" id="qz' + i + '"></div></div>';
      }).join('') + '</div><div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn" data-act="show">Show all answers</button><button type="button" class="oc-btn ghost" data-act="clear">Clear</button></div><div id="o-q"></div>';
    },
    update: function () {
      var ok = 0, done = 0;
      QZ.forEach(function (q, i) {
        var el = $('#qz' + i), a = S['qa' + i], b = S['qb' + i]; if (!el) return;
        if (a && b) { done++; var good = a === q[1] && b === q[2]; if (good) ok++; el.innerHTML = (good ? '<span style="color:var(--ok)">✔ Correct. </span>' : '<span style="color:var(--bad)">✘ Not quite. </span>') + esc(q[3]); }
        else el.textContent = a || b ? 'Pick both effects.' : '';
      });
      var o = $('#o-q'); if (o) o.innerHTML = '<div class="' + (ok === QZ.length ? 'oc-good' : 'oc-out') + '" style="margin-top:8px">Score: ' + ok + ' of ' + QZ.length + ' (' + done + ' answered).' + (ok === QZ.length ? ' Every adjustment placed in both its places.' : '') + '</div>';
    }
  };

  /* 6 · final accounts builder */
  SIM.build = {
    act: function (a) { if (a === 'all') ADJ.forEach(function (x) { S['b_' + x.k] = 1; }); else if (a === 'none') ADJ.forEach(function (x) { S['b_' + x.k] = 0; }); else if (a.indexOf('t_') === 0) S['b_' + a.slice(2)] = S['b_' + a.slice(2)] ? 0 : 1; },
    html: function () {
      return '<details style="margin:4px 0 10px"><summary style="cursor:pointer;font-weight:600">Trial balance of Meena Traders, 31 March 2026 (₹5,98,000 each side)</summary>' + tbTable() + '</details>' +
        slider('cs', 'Closing stock (always given)', 20000, 90000, 1000, 'r') +
        '<div class="oc-ctl"><label>Adjustments: tap to switch on or off</label>' + ADJ.map(function (a) { return '<button type="button" class="oc-pill" data-act="t_' + a.k + '" aria-pressed="' + (!!S['b_' + a.k]) + '">' + esc(a.t) + '</button>'; }).join('') + '</div>' +
        '<div class="oc-btns"><button type="button" class="oc-btn" data-act="all">All adjustments on</button><button type="button" class="oc-btn ghost" data-act="none">All off</button></div><div id="o-b"></div>';
    },
    update: function () {
      var o = $('#o-b'); if (!o) return; var opt = { cs: S.cs }; ADJ.forEach(function (a) { opt[a.k] = S['b_' + a.k]; });
      var F = fin(opt), n = ADJ.filter(function (a) { return opt[a.k]; }).length;
      o.innerHTML = '<div class="oc-grid oc-g3" style="margin:10px 0"><div class="oc-card"><span class="oc-chip">Gross ' + (F.gp >= 0 ? 'profit' : 'loss') + '</span><div class="oc-big">' + inr(Math.abs(F.gp)) + '</div></div><div class="oc-card"><span class="oc-chip">Net ' + (F.np >= 0 ? 'profit' : 'loss') + '</span><div class="oc-big">' + inr(Math.abs(F.np)) + '</div></div><div class="oc-card"><span class="oc-chip ok">Balance sheet</span><div class="oc-big">' + inr(F.bl) + '</div><p>' + (F.bl === F.br ? 'both sides agree' : 'sides differ by ' + inr(F.bl - F.br)) + '</p></div></div>' +
        finalsHtml(opt, F) + (F.w.length ? '<h4 style="margin:12px 0 4px">Working notes</h4><ol class="oc-steps">' + F.w.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
        '<div class="' + (F.bl === F.br ? 'oc-good' : 'oc-alert') + '">' + n + ' of ' + ADJ.length + ' adjustments on. ' + (F.bl === F.br ? 'Liabilities ' + inr(F.bl) + ' = Assets ' + inr(F.br) + ': every adjustment is shown in both its places (highlighted lines).' : 'The balance sheet does not agree.') + '</div>';
    }
  };

  var SIMS = [
    { id: 'explore', icon: '🔍', title: 'Adjustment explorer', desc: 'Pick any of fourteen adjustments and an amount: see the adjusting entry and the two places it lands in the trading account, P&L account and balance sheet.' },
    { id: 'pdd', icon: '🚫', title: 'Bad debts and provisions calculator', desc: 'Debtors, bad debts, further bad debts, the old and new provision and the discount provision: the provision account, the P&L charge (or excess written back) and the debtors line.' },
    { id: 'mgr', icon: '🧑‍💼', title: 'Manager’s commission: before or after charging', desc: 'Move the profit and the rate and switch the base: see why “after charging” divides by 100 + r, with the check and the entry.' },
    { id: 'abn', icon: '🔥', title: 'Abnormal loss and the insurance claim', desc: 'Goods destroyed by fire, not insured, partly or fully insured: the entries and the trading, P&L and balance sheet lines.' },
    { id: 'quiz', icon: '🎯', title: 'Double-effect classifier', desc: 'Ten adjustments: place the first effect in the trading or P&L account and the second in the balance sheet, with instant marking.' },
    { id: 'build', icon: '🧾', title: 'Final accounts builder', desc: 'Meena Traders’ trial balance with twelve adjustments you can switch on and off: the trading and P&L account and balance sheet rebuild and the totals are checked.' }
  ];
  var RERENDER = [];

  /* ------------------------------------------------------------------ tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    var um = ANA && ANA.unit_marks ? ANA.unit_marks : 24;
    $('#kpis').innerHTML = [[um + ' of 80', 'marks for Unit 3'], [T.length, 'topics'], [SIMS.length, 'labs'], [EX.length, 'adjustments covered']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">In Financial Statements I you prepared the trading and profit and loss account and the balance sheet straight from a trial balance. Real books are never finished on the last day of the year: some expenses are unpaid, some are paid in advance, some income is due, assets wear out and some customers will not pay. This chapter is about those year-end adjustments. One idea carries the whole chapter: an adjustment is a double entry, so it is shown in two places.</p>' +
      '<ol class="oc-steps"><li><b>The idea.</b> Why adjustments are needed: accrual and matching. Open the adjustment explorer and click through all fourteen.</li>' +
      '<li><b>The everyday adjustments.</b> Closing stock, outstanding and prepaid expenses, accrued income and income received in advance, depreciation.</li>' +
      '<li><b>Debtors.</b> Bad debts, the provision for doubtful debts and the provision for discount. Use the provisions calculator until the formula is automatic.</li>' +
      '<li><b>Special items.</b> Abnormal loss with and without insurance, goods taken for personal use or given away, interest on capital and manager’s commission.</li>' +
      '<li><b>The full question.</b> Work the Meena Traders set on paper, then check it in the final accounts builder, switching adjustments on one at a time.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Inside once, outside twice', 'an adjustment below the trial balance appears in two places'], ['Bad + further + new − old', 'the P&L charge for bad debts and the provision'], ['Debtors − further − provision − discount', 'how debtors appear in the balance sheet'], ['Profit × r ÷ (100 + r)', 'manager’s commission on profit after charging it'], ['Trading Cr, P&L Dr, claim as asset', 'abnormal loss with an insurance claim'], ['Drawings Dr / To Purchases', 'goods taken by the proprietor, at cost']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">The big practical question</h3><p>Unit 3 carries ' + um + ' of the 80 theory marks. The final accounts question with adjustments is the longest practical question of the year, and each adjustment carries its own marks.</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Practice note</span><h3 style="margin-top:8px">Made-up names and figures</h3><p>Meena Traders, Arjun Stores and every figure on this page are made up for practice. Formats follow the usual NCERT layout (To and By, Dr and Cr); your teacher’s layout may differ slightly.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0], i = T.indexOf(t);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Entries, formats and rules</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Entry, format or formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + esc(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✏️ Worked examples</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + esc(e.q) + '</b></p><p style="margin-top:8px">' + esc(e.a) + '</p>' + (e.h ? '<div style="margin-top:8px">' + e.h + '</div>' : '') + '</div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip">Two places</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.where) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var TR = [['Closing stock', 'Closing Stock A/c Dr / To Trading A/c', 'Trading Cr', 'Asset'], ['Outstanding expense', 'Expense A/c Dr / To Outstanding Expense A/c', 'Add to the expense (trading or P&L Dr)', 'Liability'], ['Prepaid expense', 'Prepaid Expense A/c Dr / To Expense A/c', 'Less from the expense (Dr side)', 'Asset'], ['Accrued income', 'Accrued Income A/c Dr / To Income A/c', 'Add to the income (P&L Cr)', 'Asset'], ['Income received in advance', 'Income A/c Dr / To Income Received in Advance A/c', 'Less from the income (P&L Cr)', 'Liability'], ['Depreciation', 'Depreciation A/c Dr / To Asset A/c', 'P&L Dr', 'Less from the asset'], ['Further bad debts', 'Bad Debts A/c Dr / To Debtors A/c', 'P&L Dr (add to bad debts)', 'Less from debtors'], ['Provision for doubtful debts', 'Profit and Loss A/c Dr / To Provision for Doubtful Debts A/c', 'P&L Dr: new − old (Cr if old is more)', 'Less from debtors'], ['Provision for discount on debtors', 'Profit and Loss A/c Dr / To Provision for Discount on Debtors A/c', 'P&L Dr', 'Less from debtors'], ['Abnormal loss', 'Loss by Fire A/c Dr / To Trading A/c; Insurance Claim A/c and P&L A/c Dr / To Loss by Fire A/c', 'Trading Cr (full), P&L Dr (uninsured part)', 'Insurance claim: asset'], ['Goods for personal use', 'Drawings A/c Dr / To Purchases A/c', 'Less from purchases (trading Dr)', 'Add to drawings, less from capital'], ['Goods for staff welfare or samples', 'Staff Welfare (or Advertisement) A/c Dr / To Purchases A/c', 'Less from purchases (trading Dr)', 'P&L Dr (second effect)'], ['Interest on capital', 'Interest on Capital A/c Dr / To Capital A/c', 'P&L Dr', 'Add to capital'], ['Manager’s commission', 'Manager’s Commission A/c Dr / To Outstanding Commission A/c', 'P&L Dr', 'Liability']];
    var FM = [['Cost of goods sold = Opening stock + Net purchases + Direct expenses − Closing stock', 'link between stock and gross profit'], ['Gross profit = Net sales − Cost of goods sold', 'trading account balance'], ['Net profit = Gross profit + Other incomes − Indirect expenses and losses', 'P&L account balance'], ['Prepaid = Amount paid × unexpired months ÷ months covered', 'time-based prepaid expenses'], ['Depreciation = Cost (or book value) × rate × months used ÷ 12', 'assets bought during the year'], ['P&L charge for bad debts = Bad debts + Further bad debts + New provision − Old provision', 'provision for doubtful debts'], ['New provision = rate × (Debtors − Further bad debts)', 'base for the provision'], ['Provision for discount = rate × (Debtors − Further bad debts − Provision for doubtful debts)', 'base for the discount provision'], ['Manager’s commission before charging = Profit × r ÷ 100', 'commission on profit before it'], ['Manager’s commission after charging = Profit × r ÷ (100 + r)', 'commission on profit after it'], ['Interest on capital = Capital × rate × months ÷ 12', 'additional capital from the date brought in'], ['Closing capital = Opening capital + Additional capital + Interest on capital + Net profit − Drawings', 'capital in the balance sheet']];
    var x = 'xxx';
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules</h2><p class="oc-lead">Every adjustment with its entry and its two effects, the formulas you need, and the formats of the final accounts with adjustments. Copy the treatment table into your notebook: it is the whole chapter on one page.</p>' +
      '<h3 class="oc-sub">Treatment of adjustments</h3>' + tbl(['Adjustment', 'Adjusting entry', 'First effect', 'Second effect'], TR.map(function (r) { return ['<b>' + esc(r[0]) + '</b>', '<span class="oc-mono" style="font-size:12.5px">' + esc(r[1]) + '</span>', esc(r[2]), esc(r[3])]; }), 720) +
      '<h3 class="oc-sub">Formulas</h3>' + tbl(['Formula', 'Use it for'], FM.map(function (r) { return ['<span class="oc-mono" style="font-weight:600;color:var(--navy)">' + esc(r[0]) + '</span>', esc(r[1])]; }), 520) +
      '<h3 class="oc-sub">Format: Trading and Profit and Loss Account with adjustments</h3>' +
      fa('Trading and Profit and Loss Account for the year ended 31 March 20XX', 'Dr: Particulars', 'Cr: Particulars',
        [['To Opening stock', '', x], ['To Purchases', x, ''], ['Less: Returns outwards', x, ''], ['Less: Goods drawn / given away', x, x, 1], ['To Wages', x, ''], ['Add: Outstanding wages', x, x, 1], ['To Carriage inwards, freight', '', x], ['To Gross profit c/d', '', x], ['To Salaries (+ outstanding)', '', x, 1], ['To Insurance (− prepaid)', '', x, 1], ['To Depreciation', '', x, 1], ['To Bad debts + further + new provision − old', '', x, 1], ['To Provision for discount on debtors', '', x, 1], ['To Loss by fire (− insurance claim)', '', x, 1], ['To Staff welfare, advertisement (samples)', '', x, 1], ['To Interest on capital', '', x, 1], ['To Manager’s commission', '', x, 1], ['To Net profit (to capital)', '', x]],
        [['By Sales', x, ''], ['Less: Returns inwards', x, x], ['By Closing stock', '', x, 1], ['By Loss by fire (abnormal loss)', '', x, 1], ['', '', ''], ['', '', ''], ['', '', ''], ['', '', ''], ['By Gross profit b/d', '', x], ['By Commission, interest received (+ accrued)', '', x, 1], ['By Rent received (− received in advance)', '', x, 1], ['By Excess provision written back (if any)', '', x, 1]], x, x) +
      '<h3 class="oc-sub">Format: Balance Sheet with adjustments</h3>' +
      fa('Balance Sheet as at 31 March 20XX', 'Liabilities', 'Assets',
        [['Capital', x, ''], ['Add: Interest on capital', x, '', 1], ['Add: Net profit', x, ''], ['Less: Drawings (+ goods drawn)', x, x, 1], ['Long-term loans', '', x], ['Creditors, bills payable', '', x], ['Outstanding expenses', '', x, 1], ['Income received in advance', '', x, 1], ['Manager’s commission payable', '', x, 1]],
        [['Land and buildings, machinery, furniture', x, ''], ['Less: Depreciation', x, x, 1], ['Closing stock', '', x, 1], ['Debtors', x, ''], ['Less: Further bad debts', x, '', 1], ['Less: Provision for doubtful debts', x, '', 1], ['Less: Provision for discount', x, x, 1], ['Prepaid expenses, accrued income', '', x, 1], ['Insurance claim receivable', '', x, 1], ['Cash at bank, cash in hand', '', x]], x, x) +
      '<p class="oc-note">Highlighted lines are the adjustments. Assets here are in order of permanence; order of liquidity (cash first) is also used. Keep one order all through the answer.</p>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting: pick, move, switch and check. Every lab shows its working. Names and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    SIM[cur.id].update();
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, units = ANA.units || [], typ = ANA.typology || [], mx = Math.max.apply(null, units.map(function (u) { return u.marks; }).concat([1]));
    var html = '<h2 class="oc-sec">Exam weight: how much this chapter counts</h2><p class="oc-lead">The Class 11 Accountancy exam is a theory paper of ' + ANA.theory + ' marks (3 hours) plus a project of ' + ANA.project + ' marks. ' + esc(ANA.unit_name) + ' (' + esc(ANA.part) + ') carries ' + ANA.unit_marks + ' of the ' + ANA.theory + ' theory marks.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">This unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + ' / ' + ANA.theory + '</div><p>' + esc(ANA.unit_name) + '</p></div><div class="oc-card"><span class="oc-chip">Theory paper</span><div class="oc-big" style="margin-top:8px">' + ANA.theory + '</div><p>marks, 3 hours</p></div><div class="oc-card"><span class="oc-chip">Project</span><div class="oc-big" style="margin-top:8px">' + ANA.project + '</div><p>marks, done during the year</p></div></div>' +
      '<h3 class="oc-sub">Marks by unit (CBSE 2025-26)</h3><div class="oc-card">' + units.map(function (u) { var on = u.n === ANA.unit_n; return '<div style="margin:8px 0"><div class="oc-small"' + (on ? ' style="font-weight:700;color:var(--ink)"' : '') + '>' + esc(u.name) + (on ? ' (this chapter)' : '') + '</div><div style="display:flex;align-items:center;gap:8px"><div style="height:18px;border-radius:6px;background:' + (on ? 'var(--or)' : '#cfd6e4') + ';width:' + Math.max(4, u.marks / mx * 75) + '%"></div><b class="oc-mono">' + u.marks + '</b></div></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Chapters that share these ' + ANA.unit_marks + ' marks</h3><div class="oc-grid oc-g3">' + (ANA.unit_chapters || []).map(function (c) { var id = 'ch' + c.n, me = id === ANA.chapter, href = CH[id]; return (href && !me ? '<a class="oc-card oc-tool" href="' + esc(href) + '">' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '>') + '<span class="oc-chip' + (me ? ' or' : '') + '">Chapter ' + c.n + (me ? ': you are here' : '') + '</span><h3 style="margin-top:8px">' + esc(c.title) + '</h3>' + (href && !me ? '<span class="oc-go">Open →</span></a>' : '</div>'); }).join('') + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter, and each school sets its own Class 11 paper on the CBSE course structure. Treat the unit marks as a guide and ask your teacher for your school’s blueprint. In this unit the final accounts question with adjustments is usually the largest single question.</p>' +
      '<h3 class="oc-sub">Question typology for the theory paper</h3>' + tbl(['Type of question', 'Marks', 'Share'], typ.map(function (t) { return [esc(t.type), '<b>' + t.marks + '</b>', t.pct + '%']; }), 360) +
      '<h3 class="oc-sub">Project work (any one, ' + ANA.project + ' marks)</h3><ul class="oc-list">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<p class="oc-small">The comprehensive project of a sole proprietorship uses exactly this chapter: trial balance, final accounts and the adjustments.</p>' +
      '<h3 class="oc-sub">Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + esc(L.hub) + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + esc(L.commerce) + '"><span class="oc-ico">💼</span><h3>Commerce Career Explorer</h3><p>Where accountancy leads: CA, CMA, CS, B.Com and more.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [
    ['Why is an adjustment outside the trial balance shown twice?', 'It is a fresh double entry: one effect in the trading or P&L account, the other usually in the balance sheet.'],
    ['Closing stock given inside the trial balance goes where?', 'Balance sheet only: purchases have already been adjusted for it.'],
    ['How is closing stock valued?', 'At cost or net realisable value, whichever is lower (conservatism).'],
    ['Outstanding salaries: two effects?', 'Add to salaries in the P&L account (Dr); show as a current liability.'],
    ['Prepaid insurance: two effects?', 'Deduct from insurance in the P&L account (Dr side); show as a current asset.'],
    ['Accrued income: two effects?', 'Add to the income on the P&L credit side; show as a current asset.'],
    ['Income received in advance: two effects?', 'Deduct from the income on the P&L credit side; show as a current liability.'],
    ['Entry for depreciation as an adjustment?', 'Depreciation A/c Dr To Asset A/c; then P&L A/c Dr To Depreciation A/c. Deduct from the asset in the balance sheet.'],
    ['P&L charge for bad debts with a provision?', 'Bad debts + Further bad debts + New provision − Old provision. If negative, credit the P&L account.'],
    ['On what is the new provision for doubtful debts worked?', 'On debtors after deducting further bad debts.'],
    ['On what is the provision for discount on debtors worked?', 'Debtors − further bad debts − provision for doubtful debts.'],
    ['Goods ₹20,000 lost by fire, claim ₹15,000 admitted: where?', 'Trading Cr ₹20,000; P&L Dr ₹5,000; balance sheet asset: insurance claim ₹15,000.'],
    ['Entry for goods taken for personal use?', 'Drawings A/c Dr To Purchases A/c, at cost.'],
    ['Goods given to staff as gifts: entry?', 'Staff Welfare Expenses A/c Dr To Purchases A/c; P&L Dr.'],
    ['Interest on capital: two effects?', 'P&L Dr; added to capital in the balance sheet.'],
    ['Manager’s commission on profit after charging it?', 'Profit × r ÷ (100 + r). For 10% on ₹1,10,000: ₹10,000.'],
    ['Manager’s commission on profit before charging it?', 'Profit × r ÷ 100. For 10% on ₹1,10,000: ₹11,000.'],
    ['Your balance sheet does not tally. First check?', 'An adjustment you showed in only one place.']
  ];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer aloud, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Financial Statements II</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Your school sets the Class 11 paper on the CBSE course structure. In this chapter marks come from the format and from each adjustment shown correctly in both places, so a neat, well-worked answer scores even if one figure goes wrong.</p>' +
      '<h3 class="oc-sub">How to score in the final accounts question</h3><ol class="oc-steps">' + ['Read all the adjustments first and tick each one twice in the margin as you use it.', 'Rule the formats before you start: Dr and Cr headings, To and By, two amount columns on each side.', 'Write each adjustment inside the line it changes: “Salaries 36,000, add outstanding 3,000, 39,000”.', 'Prepare the trading account, then the P&L account, then the balance sheet. Leave the manager’s commission for the end of the P&L account.', 'Debtors line in order: further bad debts, provision for doubtful debts, provision for discount.', 'Capital line: add interest on capital and net profit, less drawings (including goods drawn).', 'Total both sides. If they differ, look for an adjustment shown only once before you change any figure.', 'Write short working notes for provisions, depreciation of additions and the commission.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' + ['Head each statement fully: “Trading and Profit and Loss Account of Meena Traders for the year ended 31 March 2026”; “Balance Sheet as at 31 March 2026”.', 'Journal entries for adjustments: date 31 March, Dr on the first line, To on the next, and a narration in brackets.', 'Use Indian digit grouping (1,25,000) and keep amounts in neat columns.', 'Keep one order of assets and liabilities all through: permanence or liquidity.', 'Write the formula before the numbers for commission and provisions: the method earns marks.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip">Common traps</span><ul class="oc-list" style="margin-top:10px">' + ['An item inside the trial balance is shown only once; do not adjust it again.', 'Outstanding wages go to the trading account, not the P&L account.', 'Provision is on debtors after further bad debts.', '“After charging such commission” means divide by 100 + r.', 'Abnormal loss is credited to the trading account at full cost, even when insured.', 'Goods drawn are at cost and reduce purchases, not sales.', 'Interest on capital is added to capital as well as debited to P&L.'].map(function (t) { return '<li>⚠️ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topic 1 and the treatment table in Formats and rules. Click through all fourteen adjustments in the explorer.'], ['Day 2', 'Closing stock, outstanding and prepaid expenses, accrued and advance income. Write the entry and both effects for ten made-up adjustments.'], ['Day 3', 'Depreciation, bad debts and both provisions. Run the provisions calculator with the old provision above and below the need.'], ['Day 4', 'Abnormal loss, goods drawn and given away, interest on capital, manager’s commission. Do the abnormal loss and commission labs.'], ['Day 5', 'Double-effect classifier until you score ten of ten twice in a row.'], ['Days 6 and 7', 'Two full final accounts questions on paper in 35 minutes each, then check them line by line with the final accounts builder.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Looking ahead: in Class 12 the same adjustments return in partnership final accounts, with interest on capital and commission shared among partners.</p>';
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
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.act) { var sm = SIM[state.sim]; if (sm && sm.act) sm.act(d.act); return rerender(); }
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) || d.v === '' ? d.v : +d.v;
      if (RERENDER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = showVal(S[k], s.dataset.fmt); SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
