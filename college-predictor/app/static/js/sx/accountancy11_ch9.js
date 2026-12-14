/* Accountancy Studio (Class 11), Chapter 9 Financial Statements II: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   The worked adjustments are computed and checked once below; accounts and tables stop with an error if they do not balance. */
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
  // a rounded box with centred lines of text
  function bx(x, y, w, h, lines, o) {
    o = o || {}; var s = F.rect(x, y, w, h, { r: 7, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }), lh = o.lh || 12, y0 = y + h / 2 - (lines.length - 1) * lh / 2;
    lines.forEach(function (t, i) { s += F.lab(x + w / 2, y0 + i * lh + 0.5, t, { s: i === 0 ? (o.s || 10) : (o.s2 || 9), b: i === 0 ? 1 : 0, c: i === 0 ? (o.tc || C.navy) : C.ink }); });
    return s;
  }

  // ---- worked adjustments (made-up figures), checked once here and used by the figures and the text
  var A = (function () {
    var sal = 44000, salO = 4000, ins = 6000, insP = ins * 6 / 12, inv = 20000, intR = 1500, intA = inv * 10 / 100 - intR, rent = 13000, rentA = 1000;
    var mac = 50000, dep = mac * 10 / 100, deb = 42000, bdTB = 1000, fbd = 2000, oldP = 1500, newP = (deb - fbd) * 5 / 100, chg = bdTB + fbd + newP - oldP, disc = (deb - fbd - newP) * 2 / 100;
    var fire = 10000, claim = 7000, cap = 100000, ioc = cap * 6 / 100, npb = 55000, cAfter = npb * 10 / 110, cBefore = npb * 10 / 100;
    must(salO === sal / 11 && insP === 3000 && intA === 500 && rent - rentA === 12000, 'expense and income adjustments');
    must(newP === 2000 && chg === 3500 && disc === 760 && deb - fbd - newP - disc === 37240, 'debtors and provisions');
    must(cAfter === 5000 && (npb - cAfter) * 10 / 100 === cAfter && cBefore === 5500 && ioc === 6000 && dep === 5000, 'commission, interest and depreciation');
    return { sal: sal, salO: salO, ins: ins, insP: insP, intR: intR, intA: intA, rent: rent, rentA: rentA, mac: mac, dep: dep, deb: deb, bdTB: bdTB, fbd: fbd, oldP: oldP, newP: newP, chg: chg, disc: disc,
      fire: fire, claim: claim, cap: cap, ioc: ioc, npb: npb, cAfter: cAfter, cBefore: cBefore };
  })();

  // ---- figures (each a function, so every place gets its own copy)
  // one adjustment, two places: o.top, o.l, o.r are [heading, line]; o.lc, o.rc colours of the two places
  function two(o) {
    var lc = o.lc || C.navy, rc = o.rc || C.ok, s = bx(46, 4, 114, 32, o.top, { lh: 13, s: 9.5, s2: 8.5, fill: C.or2, c: C.or, tc: C.or });
    s += F.arrow(78, 36, 52, 55, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(128, 36, 154, 55, { c: C.mut, w: 1.3, h: 5 });
    s += bx(4, 57, 98, 34, o.l, { lh: 13, s: 9.5, s2: 8.5, fill: lc === C.navy ? C.f1 : '#fbe3e3', c: lc, tc: lc }) + bx(104, 57, 98, 34, o.r, { lh: 13, s: 9.5, s2: 8.5, fill: C.ok2, c: rc, tc: rc });
    return F.svg(206, 96, s, o.label);
  }
  function figHub(o) {
    o = o || {};
    return F.svg(212, 112, tbl(3, 4, [[84, 'l', 'Adjustment'], [54, 'c', 'P&L'], [68, 'c', 'Balance sheet']], [['Outstanding exp.', '+ expense', 'liability'], ['Prepaid expense', '− expense', 'asset'], ['Accrued income', '+ income', 'asset'], ['Income in advance', '− income', 'liability'], ['Depreciation', 'expense', '− from asset'], ['Doubtful debts', 'charge', '− from debtors']], { s: 8.5, rh: 13 }) +
      F.lab(106, 106, 'outside the trial balance: two places', { s: 8.5, b: 1, c: C.or }),
      o.label || 'six common adjustments and their two effects: outstanding expense adds to the expense and is a liability; prepaid expense is taken off and is an asset; accrued income is added and is an asset; income in advance is taken off and is a liability; depreciation is an expense taken off the asset; a provision for doubtful debts is a charge taken off debtors');
  }
  function figStock() {
    var k = 0.0018, s = '';
    s += F.rect(30, 70 - 30000 * k, 40, 30000 * k, { fill: C.f2, c: C.navy, w: 1.1 }) + F.rect(110, 70 - 28000 * k, 40, 28000 * k, { fill: C.or2, c: C.or, w: 1.6 }) + F.line(14, 70, 190, 70, { c: C.mut, w: 1 });
    s += F.lab(50, 70 - 30000 * k - 7, '₹30,000', { s: 9.5, b: 1, c: C.navy }) + F.lab(130, 70 - 28000 * k - 7, '₹28,000', { s: 9.5, b: 1, c: C.or }) + F.lab(50, 80, 'cost', { s: 9, c: C.ink }) + F.lab(130, 80, 'net realisable value', { s: 9, c: C.ink });
    s += T(100, 96, 'value at the lower: ₹28,000', { s: 10, c: C.or });
    return F.svg(200, 104, s, 'closing stock with a cost of 30,000 and a net realisable value of 28,000 is valued at the lower figure, 28,000, drawn to scale');
  }
  function figOut() { return two({ top: ['Outstanding salary', '₹' + ind(A.salO)], l: ['P&L Dr', ind(A.sal) + ' + ' + ind(A.salO)], r: ['Liabilities', 'outstanding ' + ind(A.salO)], lc: C.bad, rc: C.bad, label: 'outstanding salary of 4,000 rupees: added to salaries of 44,000 in the profit and loss account and shown as a current liability' }); }
  function figPrepaid() {
    var m = 'ONDJFMAMJJAS', s = '', i, x0 = 13, st = 15;
    s += F.rect(x0, 24, 6 * st, 20, { fill: C.f1, c: 'none' }) + F.rect(x0 + 6 * st, 24, 6 * st, 20, { fill: C.ok2, c: 'none' }) + F.rect(x0, 24, 12 * st, 20, { c: C.navy, w: 1.2 });
    for (i = 0; i < 12; i++) { s += F.lab(x0 + st * (i + 0.5), 52, m.charAt(i), { s: 9, c: C.mut }); if (i) s += F.line(x0 + st * i, 24, x0 + st * i, 44, { c: C.f3, w: 0.7 }); }
    s += F.line(x0 + 6 * st, 16, x0 + 6 * st, 48, { c: C.bad, w: 1.6 }) + F.lab(x0 + 6 * st, 10, '31 March', { s: 9, b: 1, c: C.bad });
    s += F.lab(x0 + 3 * st, 34, 'this year', { s: 9, c: C.navy, b: 1 }) + F.lab(x0 + 9 * st, 34, 'prepaid', { s: 9, c: C.ok, b: 1 });
    s += T(103, 70, '6,000 × 6/12 = ₹3,000 prepaid', { s: 10 }) + F.lab(103, 86, 'insurance paid 1 October for 12 months', { s: 8.5, c: C.mut });
    return F.svg(206, 94, s, 'insurance of 6,000 rupees paid on 1 October for twelve months: six months fall before 31 March and six after, so 3,000 is prepaid and shown as an asset');
  }
  function figAccr() { return two({ top: ['Accrued interest', '20,000 × 10% − 1,500'], l: ['P&L Cr', ind(A.intR) + ' + ' + ind(A.intA)], r: ['Assets', 'accrued ' + ind(A.intA)], label: 'accrued interest of 500 rupees on an investment of 20,000 at 10 percent with 1,500 received: added to interest in the profit and loss account and shown as a current asset' }); }
  function figAdv() { return two({ top: ['Rent in advance', '₹' + ind(A.rentA) + ' for April'], l: ['P&L Cr', ind(A.rent) + ' − ' + ind(A.rentA)], r: ['Liabilities', 'in advance ' + ind(A.rentA)], rc: C.bad, label: 'rent of 1,000 rupees received in advance for April: deducted from rent received of 13,000 in the profit and loss account and shown as a current liability' }); }
  function figDep() { return two({ top: ['Depreciation 10%', '₹' + ind(A.dep)], l: ['P&L Dr', 'depreciation ' + ind(A.dep)], r: ['Assets', ind(A.mac) + ' − ' + ind(A.dep)], lc: C.bad, label: 'depreciation of 5,000 rupees at 10 percent on machinery of 50,000: debited to profit and loss and deducted from machinery in the balance sheet' }); }
  function figPDD() {
    return F.svg(214, 74, tacc(2, 4, 210, 'Provision for Doubtful Debts A/c', [['To Bad debts', A.bdTB + A.fbd], ['To Balance c/d', A.newP, C.or]], [['By Balance b/d', A.oldP], ['By P&L A/c', A.chg, C.bad]], { close: 1, s: 8.5, ts: 9.5 }),
      'provision for doubtful debts account: bad debts of 3,000 and the new provision of 2,000 on the debit side; the old provision of 1,500 and a charge of 3,500 to profit and loss on the credit side, totalling 5,000');
  }
  function figDebtors() {
    return F.svg(206, 90, tbl(4, 4, [[140, 'l', 'Debtors in the balance sheet'], [58, 'r', '₹']], [['Debtors', A.deb], ['− Further bad debts', A.fbd], ['− Provision 5%', A.newP], ['− Provision for discount 2%', A.disc], ['Net debtors', A.deb - A.fbd - A.newP - A.disc]], { tot: 1, s: 9, rh: 12 }) +
      F.lab(103, 84, '5% of 40,000; then 2% of 38,000', { s: 8.5, c: C.mut }),
      'debtors of 42,000 less further bad debts 2,000, less a 5 percent provision of 2,000, less a 2 percent provision for discount of 760, shown at 37,240');
  }
  function figFire() {
    var s = bx(48, 4, 110, 32, ['Goods lost by fire', 'cost ₹10,000'], { lh: 13, s: 9.5, s2: 8.5, fill: C.or2, c: C.or, tc: C.or }), d = [['Trading Cr', '₹10,000', C.navy], ['P&L Dr', 'loss ₹3,000', C.bad], ['Assets', 'claim ₹7,000', C.ok]];
    must(A.fire - A.claim === 3000, 'fire');
    d.forEach(function (r, i) { var x = 4 + i * 67; s += F.arrow(103, 36, x + 32, 55, { c: C.mut, w: 1.2, h: 4.5 }) + bx(x, 57, 64, 34, [r[0], r[1]], { lh: 13, s: 9, s2: 8.5, fill: i === 1 ? '#fbe3e3' : i === 2 ? C.ok2 : C.f1, c: r[2], tc: r[2] }); });
    return F.svg(206, 96, s, 'goods costing 10,000 lost by fire with an insurance claim of 7,000 admitted: credit the trading account 10,000, debit profit and loss with the net loss of 3,000, and show the claim of 7,000 as an asset');
  }
  function figGoods() { return two({ top: ['Goods taken ₹2,000', 'by the owner, at cost'], l: ['Trading Dr', 'purchases − 2,000'], r: ['Capital', 'drawings + 2,000'], rc: C.bad, label: 'goods costing 2,000 rupees taken by the owner: deducted from purchases in the trading account and added to drawings, which are deducted from capital' }); }
  function figIOC() { return two({ top: ['Interest on capital', '6% of 1,00,000 = ₹6,000'], l: ['P&L Dr', 'interest ' + ind(A.ioc)], r: ['Capital', '1,00,000 + 6,000'], lc: C.bad, label: 'interest on capital of 6,000 rupees at 6 percent on 1,00,000: debited to profit and loss and added to capital' }); }
  function figComm() {
    var s = bx(4, 22, 96, 50, ['Before charging', '55,000 × 10/100', '= ₹5,500'], { lh: 14, s: 9.5, s2: 9 }) + bx(106, 22, 96, 50, ['After charging', '55,000 × 10/110', '= ₹5,000'], { lh: 14, s: 9.5, s2: 9, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(206, 96, T(103, 9, 'Profit ₹55,000 before commission; 10%', { s: 9 }) + s + F.lab(103, 86, 'check: 10% of (55,000 − 5,000) = 5,000', { s: 8.5, c: C.mut }),
      'manager’s commission at 10 percent on a profit of 55,000 before commission: 5,500 if the commission is on profit before charging it, 5,000 if on profit after charging it');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch9',

    sheet: {
      title: 'Financial Statements II',
      sub: 'Adjustments in the final accounts: each one is a fresh double entry, so it shows in two places.',
      parts: [
        { name: 'Why adjust; expenses and incomes', panels: [
          { name: 'Why adjustments are needed', fig: figHub(), f: ['Inside the trial balance: shown once', 'Given outside: shown twice'],
            pts: ['Accrual: income when earned, expense when incurred, whether or not cash has moved', 'Matching: the expenses of a year are set against its revenue', 'Each adjustment is passed as an adjusting entry on the last day of the year'] },
          { name: 'Closing stock', fig: figStock(), f: ['Closing Stock A/c Dr | To Trading A/c', 'Value $=$ lower of cost and net realisable value'],
            pts: ['Outside the trial balance: Trading credit side and current assets', 'Inside the trial balance (adjusted purchases): balance sheet only'] },
          { name: 'Outstanding expenses', fig: figOut(), f: ['Expense A/c Dr | To Outstanding Expense A/c'],
            pts: ['Add to the expense; show as a current liability', 'Outstanding wages go to Trading; outstanding salaries to Profit and Loss'] },
          { name: 'Prepaid expenses', fig: figPrepaid(), f: ['Prepaid Expense A/c Dr | To Expense A/c', 'Prepaid $=$ amount $\\times$ unexpired months $\\div$ months paid for'],
            pts: ['Deduct from the expense; show as a current asset'] },
          { name: 'Accrued income', fig: figAccr(), f: ['Accrued Income A/c Dr | To Income A/c'],
            pts: ['Earned this year, not yet received', 'Add to the income; show as a current asset'] },
          { name: 'Income received in advance', fig: figAdv(), f: ['Income A/c Dr | To Income Received in Advance A/c'],
            pts: ['Received this year for next year (unearned income)', 'Deduct from the income; show as a current liability'] },
          { name: 'Depreciation', fig: figDep(), f: ['Depreciation A/c Dr | To Asset A/c'],
            pts: ['Debit Profit and Loss; deduct from the asset', 'Asset bought during the year: charge for the months used only', 'Depreciation already in the trial balance: Profit and Loss only'] }
        ] },
        { name: 'Debtors, losses and the proprietor', panels: [
          { name: 'Bad debts and provision for doubtful debts', fig: figPDD(), f: ['Profit and Loss charge $=$ Bad debts $+$ Further bad debts $+$ New provision $-$ Old provision', 'New provision $=$ rate $\\times$ (Debtors $-$ Further bad debts)'],
            pts: ['$1{,}000 + 2{,}000 + 2{,}000 - 1{,}500 =$ ₹3,500 charged', 'If the old provision is larger, the excess is credited to Profit and Loss'] },
          { name: 'Provision for discount on debtors', fig: figDebtors(), f: ['Discount provision $=$ rate $\\times$ (Debtors $-$ Further bad debts $-$ Provision for doubtful debts)'],
            pts: ['Made on good debtors only, after the doubtful debts provision', '2% of ₹38,000 $=$ ₹760'] },
          { name: 'Abnormal loss of goods', fig: figFire(), f: ['Loss by Fire A/c Dr | To Trading A/c', 'Insurance Claim A/c Dr, P&amp;L A/c Dr | To Loss by Fire A/c'],
            pts: ['Credit Trading with the full cost of goods lost', 'Debit Profit and Loss with the part not covered by insurance', 'A claim admitted but not received is a current asset'] },
          { name: 'Goods taken or given away', fig: figGoods(), f: ['Drawings A/c Dr | To Purchases A/c'],
            pts: ['Always at cost, taken out of purchases', 'Owner: drawings. Staff: staff welfare. Free samples: advertisement. Charity: charity'] },
          { name: 'Interest on capital', fig: figIOC(), f: ['Interest on Capital A/c Dr | To Capital A/c'],
            pts: ['Profit falls and capital rises by the same amount', 'Fresh capital earns interest only from the date it came in'] },
          { name: 'Manager’s commission', fig: figComm(), f: ['Before charging: Profit $\\times \\dfrac{r}{100}$', 'After charging: Profit $\\times \\dfrac{r}{100 + r}$'],
            pts: ['Debit Profit and Loss; an unpaid commission is a current liability'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Expense side: add outstanding, take off prepaid. Income side: add accrued, take off advance', 'Count months from the date paid or invested to 31 March', 'Debtors order: further bad debts, then doubtful debts provision, then discount provision'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Showing an adjustment in one place only', 'Working the doubtful debts provision on debtors before further bad debts', 'Taking goods drawn out of sales, or at selling price', 'Debiting the full fire loss to Profit and Loss when part is covered by insurance'] },
        { kind: 'key', title: 'Worked values', items: ['Prepaid insurance ₹3,000; accrued interest ₹500', 'Profit and Loss charge for doubtful debts ₹3,500; net debtors ₹37,240', 'Commission after charging ₹5,000; before charging ₹5,500'] }
      ]
    },

    tips: {
      title: 'Financial Statements II',
      tagline: 'One adjustment, two places: never stop at one.',
      about: { text: 'The trial balance shows what was recorded during the year. <b>Adjustments</b> bring in what belongs to the year but is not yet recorded: unpaid and prepaid expenses, accrued and advance incomes, depreciation, bad and doubtful debts, losses and items for the owner. Each adjustment is a fresh double entry, so it appears <b>twice</b> in the final accounts.', fig: figHub() },
      example: { text: 'Salaries in the trial balance are ₹44,000 and March salary of ₹4,000 is unpaid. In the Profit and Loss Account show salaries $44{,}000 + 4{,}000 = 48{,}000$; in the balance sheet show outstanding salaries ₹4,000 as a current liability.', fig: figOut() },
      remember: ['Inside the trial balance: once. Outside: twice', 'Profit falls with outstanding expenses, advance income, depreciation and provisions', 'Profit rises with prepaid expenses and accrued income'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Show it twice', how: 'For every adjustment below the trial balance, find its two homes before you write: one in Trading or Profit and Loss, one in the balance sheet.', fig: figHub(),
          ex: ['Depreciation ₹5,000: Profit and Loss debit; machinery $50{,}000 - 5{,}000$', 'Outstanding salary ₹4,000: added to salaries; current liability'] },
        { icon: 'clock', col: 'or', title: 'Months decide the amount', how: 'For prepaid expense, accrued income or interest, count the months from the date to 31 March, then take that fraction of the yearly amount.', fig: figPrepaid(),
          ex: ['Insurance ₹6,000 paid 1 October for a year: $6{,}000 \\times 6/12 = 3{,}000$ prepaid', 'Interest due $20{,}000 \\times 10\\% = 2{,}000$; received 1,500; accrued 500'] },
        { icon: 'swap', col: 'ok', title: 'Income side mirrors expense side', how: 'Accrued income is like a prepaid expense: an asset. Income received in advance is like an outstanding expense: a liability.', fig: figAdv(),
          ex: ['Rent received ₹13,000 includes ₹1,000 for April', 'Profit and Loss: $13{,}000 - 1{,}000 = 12{,}000$; liability ₹1,000'] },
        { icon: 'sigma', col: 'teal', title: 'Provision: new minus old', how: 'Charge Profit and Loss with bad debts, further bad debts and the new provision, less the old provision. The old provision is used up first.', fig: figPDD(),
          ex: ['New provision 5% of $(42{,}000 - 2{,}000) = 2{,}000$', 'Charge $1{,}000 + 2{,}000 + 2{,}000 - 1{,}500 = 3{,}500$'] },
        { icon: 'target', col: 'vio', title: 'Discount on good debtors only', how: 'Take off further bad debts and the doubtful debts provision first. Customers who may not pay will not take a prompt-payment discount.', fig: figDebtors(),
          ex: ['2% of $(42{,}000 - 2{,}000 - 2{,}000) = 760$', 'Debtors shown at $42{,}000 - 2{,}000 - 2{,}000 - 760 = 37{,}240$'] },
        { icon: 'flame', col: 'amber', title: 'Fire: full cost out, net loss in', how: 'Credit Trading with the full cost of goods lost, so gross profit is on goods actually sold. Debit Profit and Loss only with the part insurance does not cover.', fig: figFire(),
          ex: ['Goods ₹10,000 lost, claim admitted ₹7,000', 'Trading Cr 10,000; Profit and Loss Dr 3,000; claim receivable 7,000'] },
        { icon: 'split', col: 'navy', title: 'After charging: divide by 100 + r', how: 'If the commission is on profit after charging it, the commission is part of the profit you are given. Multiply by $r \\div (100 + r)$.', fig: figComm(),
          ex: ['$55{,}000 \\times 10/110 = 5{,}000$', 'Check: 10% of $55{,}000 - 5{,}000 = 50{,}000$ is $5{,}000$'] },
        { icon: 'coin', col: 'or', title: 'Goods taken: at cost, from purchases', how: 'Goods that leave without being sold are taken out of purchases at cost. Who received them decides the other entry.', fig: figGoods(),
          ex: ['Owner took goods ₹2,000: purchases less 2,000; drawings plus 2,000', 'Free samples ₹1,000: purchases less 1,000; advertisement plus 1,000'] },
        { icon: 'plus', col: 'ok', title: 'Interest on capital moves profit to capital', how: 'Debit Profit and Loss and credit capital. The owner’s total claim does not change: profit falls and capital rises by the same amount.', fig: figIOC(),
          ex: ['6% on ₹1,00,000 for the full year $= 6{,}000$', 'Fresh capital ₹20,000 brought in on 1 October earns $20{,}000 \\times 6\\% \\times 6/12 = 600$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Final accounts with adjustments', note: '5 to 8 adjustments; 8 marks', fig: figHub() },
        { name: 'Provisions on debtors', note: 'Charge and net debtors', fig: figDebtors() },
        { name: 'Commission and interest', note: 'Before or after charging', fig: figComm() }
      ] },
      checklist: ['Can you show each adjustment in both places?', 'Can you find prepaid and accrued amounts by months?', 'Can you work the doubtful debts charge when there is an old provision?', 'Can you treat an abnormal loss with a partial insurance claim?', 'Can you find a manager’s commission before and after charging it?'],
      motto: 'One adjustment, two places, every time.'
    },

    map: {
      title: 'Financial Statements II',
      theme: 'One adjustment, two places',
      big: 'The accrual and matching concepts ask for the true profit of the year, so items not yet recorded are brought in as adjustments. Each is a new double entry: it changes the profit and loss side and the balance sheet together, and the balance sheet still agrees.',
      hub: { name: 'Adjustments', fig: figHub({ label: 'the adjustment table: each adjustment changes the profit and loss account and the balance sheet together' }), f: ['outside the trial balance: shown twice', 'accrual and matching', 'Assets $=$ Liabilities $+$ Capital still holds'] },
      nodes: [
        { name: 'Closing stock', fig: figStock(), key: 'lower of cost and net realisable value', note: 'Trading credit and current asset.' },
        { name: 'Outstanding and prepaid', fig: figPrepaid(), key: 'add outstanding, deduct prepaid', note: 'Liability or asset.' },
        { name: 'Accrued and advance income', key: 'add accrued, deduct advance', note: 'Asset or liability.' },
        { name: 'Depreciation', fig: figDep(), key: 'Profit and Loss debit; asset less depreciation', note: 'Months used, if bought mid-year.' },
        { name: 'Bad and doubtful debts', fig: figPDD(), key: 'charge $=$ bad debts $+$ new $-$ old provision', note: 'Then discount on good debtors.' },
        { name: 'Abnormal loss', key: 'Trading Cr cost; P&amp;L Dr uninsured part', note: 'Claim receivable is an asset.' },
        { name: 'Goods for the owner or others', key: 'at cost, out of purchases', note: 'Drawings, welfare, samples, charity.' },
        { name: 'Interest on capital and commission', fig: figComm(), key: '$r \\div (100 + r)$ after charging', note: 'Both are debits to Profit and Loss.' }
      ],
      links: [[1, 2, 'mirrored on the income side by'], [3, 4, 'like depreciation, a provision is'], [4, 7, 'charged before finding the profit for'], [0, 5, 'stock lost is taken out as'], [5, 6, 'both take goods out of'], [6, 7, 'both change the capital line with']],
      flow: { title: 'Handling an adjustment', steps: ['Read it: is it inside or outside the trial balance?', 'Work the amount: months, rates, bases', 'First place: Trading or Profit and Loss', 'Second place: the balance sheet', 'Check the balance sheet agrees'] },
      numbers: [['$2$', 'places for every adjustment given outside'], ['₹3,500', 'doubtful debts charge in the example'], ['₹37,240', 'net debtors after both provisions'], ['$\\dfrac{10}{110}$', 'commission fraction after charging at 10%']],
      connect: { before: ['Chapter 7: depreciation and provisions', 'Chapter 8: final accounts with closing stock only'], after: ['Chapter 10: incomplete records', 'Class 12: partnership final accounts'] }
    }
  };
})();
