/* Accountancy Studio (Class 11), Chapter 6 Trial Balance and Rectification of Errors: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every drawn trial balance, account and journal adds its own columns and stops with an error if the two sides do not agree. */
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
  // a T-account: title, dr and cr rows [particulars, amount, colour, bold]; o.close draws equal totals (checked), o.s font size
  function tacc(x, y, w, title, dr, cr, o) {
    o = o || {}; var rh = o.rh || 12, fs = o.s || 9, h2 = w / 2, n = Math.max(dr.length, cr.length), top = y + 13, s = '', i;
    s += F.lab(x + w / 2, y + 5, title, { s: 10, b: 1, c: C.navy }) + F.lab(x + 1, y + 5, 'Dr', { s: 8.5, c: C.mut, a: 'start' }) + F.lab(x + w - 1, y + 5, 'Cr', { s: 8.5, c: C.mut, a: 'end' });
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
      var a = sum(dr.map(function (r) { return r[1]; })), b = sum(cr.map(function (r) { return r[1]; }));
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

  // ---- figures (each a function, so every place gets its own copy)
  // a balance with the two totals under its pans
  function figScale(o) {
    o = o || {}; var w = o.w || 200, cx = w / 2, s = '';
    s += F.poly([[cx, 30], [cx - 12, 96], [cx + 12, 96]], { fill: C.f2 }) + F.line(cx - 34, 98, cx + 34, 98, { c: C.navy, w: 2.4 });
    s += F.line(cx - 62, 30, cx + 62, 30, { c: C.navy, w: 3 }) + F.dot(cx, 30, C.or, 4);
    [[-62, o.l || 'Debit balances', o.lv || '₹68,000', C.navy], [62, o.r || 'Credit balances', o.rv || '₹68,000', C.or]].forEach(function (p) {
      var px = cx + p[0];
      s += F.line(px, 30, px - 22, 58, { c: C.mut, w: 1 }) + F.line(px, 30, px + 22, 58, { c: C.mut, w: 1 }) +
        F.path('M' + (px - 28) + ' 58 Q' + px + ' 76 ' + (px + 28) + ' 58 Z', { fill: p[3] === C.navy ? C.f1 : C.or2, c: p[3], w: 1.4 }) +
        F.lab(px, 77, p[1], { s: 9, c: C.ink }) + F.lab(px, 91, p[2], { s: 10.5, b: 1, c: p[3] });
    });
    return F.svg(w, o.h || 112, s + T(cx, 12, o.cap || 'Debit total = Credit total', { s: 10.5, c: o.cc || C.ok }) + (o.extra || ''), o.label || 'a balance with the total of debit balances on one pan and the total of credit balances on the other, level');
  }
  function figTB() {
    return F.svg(200, 118, T(100, 8, 'Trial Balance as on 31 March 2026', { s: 9.5 }) +
      trial(4, 16, [96, 48, 48], [['Cash', 'dr', 15000], ['Furniture', 'dr', 20000], ['Purchases', 'dr', 30000], ['Rent', 'dr', 3000], ['Capital', 'cr', 50000], ['Sales', 'cr', 18000]]),
      'a trial balance by the balance method: four debit balances and two credit balances, both columns totalling 68,000 rupees');
  }
  function figSides() {
    var s = bx(6, 6, 90, 100, ['Debit column', 'Assets', 'Expenses, losses', 'Drawings', 'Purchases', 'Sales returns'], { lh: 14 }) +
      bx(104, 6, 90, 100, ['Credit column', 'Capital', 'Liabilities', 'Incomes, gains', 'Sales', 'Purchases returns'], { lh: 14, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(200, 112, s, 'which column of the trial balance: assets, expenses, losses, drawings, purchases and sales returns are debits; capital, liabilities, incomes, gains, sales and purchases returns are credits');
  }
  function figHide() {
    return figScale({ lv: '₹64,000', rv: '₹64,000', cap: 'Sale of ₹4,000 left out', cc: C.bad, label: 'a credit sale of 4,000 rupees left out completely makes both totals short by the same amount, so the trial balance still agrees' });
  }
  function figTypes() {
    var s = bx(6, 44, 52, 34, ['Errors'], { s: 11, fill: C.navy, tc: '#ffffff' }), rows = [['Omission', 'complete agrees, partial not'], ['Commission', 'may or may not agree'], ['Principle', 'trial balance agrees'], ['Compensating', 'trial balance agrees']];
    rows.forEach(function (r, i) { var y = 6 + i * 28; s += F.arrow(58, 61, 72, y + 12, { c: C.mut, w: 1, h: 4 }) + bx(74, y, 142, 24, [r[0], r[1]], { lh: 10, s: 9.5, s2: 8.5, fill: i === 1 ? C.or2 : C.f1, c: i === 1 ? C.or : C.navy, tc: i === 1 ? C.or : C.navy }); });
    return F.svg(222, 120, s, 'four types of errors: omission, commission, principle and compensating, with their effect on the agreement of the trial balance');
  }
  function figEffect() {
    var s = bx(4, 6, 94, 96, ['Two-sided', 'sale ₹4,000 left out', 'Dr total −4,000', 'Cr total −4,000', ''], { lh: 15, s2: 9 }) +
      bx(104, 6, 94, 96, ['One-sided', 'debtor posted ₹400', 'Dr total −3,600', 'Cr total no change', ''], { lh: 15, s2: 9, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(202, 108, s + F.lab(51, 84, 'TOTALS AGREE', { s: 9, b: 1, c: C.ok }) + F.lab(151, 84, 'TOTALS DIFFER', { s: 9, b: 1, c: C.bad }),
      'a two-sided error changes both totals equally and the trial balance agrees; a one-sided error, a sale of 4,000 posted to the debtor as 400, changes one total and it disagrees');
  }
  function figNine() {
    var s = T(50, 22, '5,400', { s: 18, c: C.ok }) + T(150, 22, '4,500', { s: 18, c: C.bad }) + F.arrow(80, 22, 120, 22, { c: C.or, w: 1.6, h: 6 }) + F.lab(100, 10, 'copied as', { s: 9, c: C.mut });
    s += F.rect(30, 44, 140, 26, { r: 6, fill: C.f1, c: C.navy, w: 1.2 }) + T(100, 57.5, 'difference ₹900 = 9 × 100', { s: 10.5 });
    s += F.lab(100, 84, '1,250 copied as 125: 1,125 = 9 × 125', { s: 9.5, c: C.ink }) + F.lab(100, 98, 'divisible by 9: swap or slide', { s: 9.5, b: 1, c: C.or });
    return F.svg(200, 106, s, 'a transposed figure: 5,400 copied as 4,500 makes a difference of 900, which is 9 times 100; a slide from 1,250 to 125 gives 1,125, also divisible by 9');
  }
  function figWrongSide() {
    return F.svg(200, 98, tacc(8, 4, 184, 'Rent Account', [['should be here', '', C.ok]], [['By Cash A/c', 1500, C.bad]]) +
      F.lab(100, 54, 'Dr short 1,500 + Cr excess 1,500', { s: 9.5, c: C.ink }) + T(100, 72, 'difference = 2 × 1,500 = ₹3,000', { s: 10.5, c: C.or }) + F.lab(100, 89, 'wrong side: twice the amount', { s: 9.5, c: C.mut }),
      'rent of 1,500 rupees posted to the credit side of rent account: the debit column is short 1,500 and the credit column has 1,500 too much, a difference of 3,000');
  }
  function figSteps(w) {
    w = w || 210; var bw = (w - 28) / 3, s = '', d = [['1 Made', 'Purchases Dr', 'To Cash'], ['2 Should be', 'Furniture Dr', 'To Cash'], ['3 Fix', 'Furniture Dr', 'To Purchases']];
    d.forEach(function (r, i) { var x = 4 + i * (bw + 10); s += bx(x, 18, bw, 54, r, { lh: 15, s2: 8.5, fill: i === 2 ? C.or2 : C.f1, c: i === 2 ? C.or : C.navy, tc: i === 2 ? C.or : C.navy }); if (i < 2) s += F.arrow(x + bw + 1, 45, x + bw + 9, 45, { c: C.or, w: 1.4, h: 4 }); });
    return F.svg(w, 96, T(w / 2, 8, 'Furniture ₹8,000 debited to purchases', { s: 9.5 }) + s + F.lab(w / 2, 86, 'debit the short, credit the excess', { s: 9, c: C.mut }),
      'three steps to rectify: write the entry made, write the correct entry, then the rectifying entry Furniture account debit, to Purchases account');
  }
  function figNote() {
    return F.svg(200, 86, tacc(0, 4, 200, 'Sales Account (extract)', [], [['By Undercasting', 1200, C.or]], { s: 8.5 }) +
      F.lab(100, 46, 'sales book undercast by ₹1,200', { s: 9.5, c: C.ink }) + T(100, 64, 'a note, not a journal entry', { s: 9.5 }) + F.lab(100, 78, 'one account wrong, one account corrected', { s: 9, c: C.mut }),
      'before the trial balance a one-sided error is corrected by an explanatory entry in the one account: the sales account is credited 1,200 rupees for undercasting');
  }
  function figSusp(w) {
    w = w || 210;
    return F.svg(w, 78, tacc(4, 4, w - 8, 'Suspense Account', [['To Sales A/c', 1200], ['To Purch. ret.', 1800]], [['By Diff. in TB', 2470, C.or], ['By Mohan', 180], ['By Disc. allowed', 350]], { close: 1, s: 8.5 }),
      'a suspense account opened with a credit balance of 2,470 rupees, the difference in the trial balance; rectifying entries of 1,200 and 1,800 on the debit side and 180 and 350 on the credit side close it at 3,000 rupees each side');
  }
  function figSuspTB() {
    var D = [312470], K = [310000, 2470]; must(sum(D) === sum(K), 'suspense trial balance');
    return F.svg(200, 70, tbl(4, 4, [[96, 'l', 'Name of account'], [48, 'r', 'Dr (₹)'], [48, 'r', 'Cr (₹)']],
      [['All other balances', D[0], K[0]], [{ t: 'Suspense A/c', c: C.or, b: 1 }, '', { t: K[1], c: C.or, b: 1 }], ['Total', sum(D), sum(K)]], { tot: 1, s: 9 }) +
      F.lab(100, 63, 'credit column short: suspense credit', { s: 8.5, c: C.mut }),
      'a trial balance with debit total 3,12,470 and credit total 3,10,000: a suspense account credit balance of 2,470 makes both totals 3,12,470');
  }
  function figTime() {
    var s = F.arrow(8, 44, 204, 44, { c: C.mut, w: 1.4, h: 6 }) + F.rect(92, 30, 18, 28, { r: 3, fill: C.navy, c: C.navy }) + F.lab(101, 68, 'trial balance', { s: 9, b: 1, c: C.navy });
    s += bx(4, 6, 80, 30, ['Before', 'note in the account'], { lh: 11, s: 9.5, s2: 8.5 }) + bx(120, 6, 84, 30, ['After', 'journal + suspense'], { lh: 11, s: 9.5, s2: 8.5, fill: C.or2, c: C.or, tc: C.or });
    s += F.lab(44, 84, 'one account only', { s: 8.5, c: C.ink }) + F.lab(162, 84, 'Suspense Dr, To Sales', { s: 8, c: C.ink });
    return F.svg(212, 94, s, 'a one-sided error found before the trial balance is corrected by a note in the account; found after, by a journal entry with the suspense account');
  }
  function figGopal() {
    return F.svg(210, 70, jrnl(4, 4, [116, 43, 43], [['Purchases A/c', 6000, 0], ['Sales A/c', 6000, 0], ['To Gopal’s A/c', 0, 12000]]) +
      F.lab(105, 62, 'purchase put in the sales book: fix both', { s: 9, c: C.mut }),
      'a credit purchase of 6,000 rupees from Gopal wrongly entered in the sales book: debit purchases 6,000 and sales 6,000, credit Gopal 12,000');
  }
  function figRavi() {
    return F.svg(214, 74, tacc(4, 4, 206, 'Ravi’s Account', [['To Sales A/c', 15000], ['To Sales A/c', 6000]], [['By Cash A/c', 8000], ['By Returns in.', 500], ['By Balance c/d', 12500, C.or]], { close: 1, s: 8.5 }),
      'Ravi’s account: debits of 15,000 and 6,000 rupees, credits of 8,000 and 500, so a debit balance of 12,500 carried down; both sides total 21,000');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch6',

    sheet: {
      title: 'Trial Balance and Rectification of Errors',
      sub: 'Prepare the trial balance, sort the errors, locate them and pass the rectifying entries, on one page.',
      parts: [
        { name: 'The trial balance', panels: [
          { name: 'Meaning and objectives', fig: figScale(), f: ['Total of debit balances $=$ total of credit balances'],
            pts: ['A statement (not an account) of all ledger balances on a date: “Trial Balance as on 31 March 2026”', 'Objectives (NCERT): check the arithmetical accuracy of the ledger, help locate errors, and give the base for the financial statements', 'It can be prepared at any date, not only at the year end'] },
          { name: 'Balance method', given: 'the only method in the CBSE syllabus', fig: figTB(), f: ['Columns: S. No. | Name of account | L.F. | Debit balance (₹) | Credit balance (₹)'],
            pts: ['Balance every account, then list each balance in its own column and total both', 'An account with no balance is left out', 'Cash and bank balances come from the cash book', 'NCERT also shows the totals method and the totals-and-balances method (not examined)'] },
          { name: 'Which column?', fig: figSides(), f: ['Debit: assets, expenses, losses, drawings', 'Credit: capital, liabilities, incomes, gains'],
            pts: ['Opening stock, sales returns, discount allowed, carriage inwards: debit', 'Purchases returns, discount received, bank overdraft, bills payable, provisions: credit', 'Closing stock is normally given outside the trial balance as an adjustment'] },
          { name: 'Agreement is not proof', fig: figHide(), f: ['Agreement proves arithmetical accuracy only'],
            pts: ['Not disclosed: complete omission, errors of principle, compensating errors, wrong amount in the book of original entry, posting to the correct side of the wrong account', 'Disclosed: an error that changes one column only, or both by different amounts'] }
        ] },
        { name: 'Errors and rectification', panels: [
          { name: 'Four types of errors', fig: figTypes(), f: ['Omission, commission, principle, compensating'],
            pts: ['Omission: left out completely or partly (one side not posted)', 'Commission: wrong amount, wrong account, wrong side, wrong casting or balancing', 'Principle: capital and revenue mixed up (machinery debited to purchases)', 'Compensating: two errors that cancel out'] },
          { name: 'Effect on the totals', fig: figEffect(), f: ['Wrong side: difference $= 2 \\times$ amount'],
            pts: ['One-sided error: one column changes, the totals differ', 'Two-sided error: both columns change equally, the totals agree', 'A casting error in a subsidiary book is one-sided: only the ledger account fed by the total is wrong'] },
          { name: 'Locating errors', fig: figNine(), f: ['Difference divisible by 9: transposition or slide', 'Half the difference matches a balance: wrong column', 'Difference equals a balance: balance left out'],
            pts: ['First recheck the totals and the list of balances, cash and bank included', 'Then recheck balancing, casting of subsidiary books and posting'] },
          { name: 'Two-sided errors: journal entry', fig: figSteps(), f: ['Furniture A/c Dr ₹8,000 | To Purchases A/c ₹8,000'],
            pts: ['Write the entry made, the correct entry, then the rectifying entry', 'Debit the account short of a debit; credit the account with an excess debit', 'Never erase; a fresh entry corrects the effect'] },
          { name: 'One-sided errors before the trial balance', fig: figNote(), f: ['Explanatory entry in the affected account only'],
            pts: ['No journal entry: a journal entry needs two accounts and only one is wrong', 'Write the amount on the side that is short; a wrong-side posting needs twice the amount'] },
          { name: 'Suspense account', given: 'after the trial balance', wide: true, fig: figSusp(), f: ['Credit column short: suspense has a credit balance', 'Debit column short: suspense has a debit balance'],
            pts: ['Each one-sided error found later is rectified by a journal entry against suspense', 'Two-sided errors never pass through suspense', 'When every error is found, suspense closes with no balance; an unexplained balance goes to the balance sheet'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['DEAD CLIC: Debits are Expenses, Assets, Drawings; Credits are Liabilities, Income, Capital', 'Nine, half, whole: test the difference in that order', 'Suspense takes the side the wrong account does not need: sales short of a credit, so Suspense Dr, To Sales'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling the trial balance an account, or heading it “for the year ended”', 'Saying “furniture debited to purchases” is an error of commission: it is an error of principle', 'Taking a wrong-side error as a difference of the amount, not twice the amount', 'Passing an error of principle or a complete omission through suspense'] },
        { kind: 'key', title: 'Exam focus', items: ['Errors not disclosed by the trial balance (3 to 4 marks)', 'Rectifying entries for 5 or 6 errors and the suspense account (6 marks)', 'MCQ: which column, which type of error, size of the difference'] }
      ]
    },

    tips: {
      title: 'Trial Balance and Rectification of Errors',
      tagline: 'List every balance, test the gap, and fix each error with the right entry.',
      about: { text: 'A <b>trial balance</b> lists every ledger balance on a date, debits in one column and credits in the other. If the totals differ, an error has touched one side. Some errors hide because they change both sides equally. This chapter sorts errors into four types and shows how to <b>rectify</b> each one: a journal entry for two-sided errors, a note in the account or a <b>suspense account</b> for one-sided errors.', fig: figScale() },
      example: { text: 'The trial balance shows debits ₹3,12,470 and credits ₹3,10,000. The credit column is short by ₹2,470, so a suspense account opens with a credit balance of ₹2,470. Later, the sales book is found undercast by ₹1,200: Suspense A/c Dr ₹1,200, To Sales A/c ₹1,200.', fig: figSuspTB() },
      remember: ['Agreement proves arithmetical accuracy, not complete accuracy', 'Two-sided errors: a journal entry between the two accounts, at any time', 'One-sided errors: a note in the account before the trial balance, suspense after it'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Bigger side wins the column', how: 'Balance the account first. The side with the larger total decides the column: a larger debit side gives a debit balance.', fig: figRavi(),
          ex: ['Ravi: debits ₹15,000 + ₹6,000 = ₹21,000; credits ₹8,000 + ₹500 = ₹8,500', 'Debit balance ₹21,000 − ₹8,500 = ₹12,500 in the debit column: Ravi is a debtor'] },
        { icon: 'layers', col: 'or', title: 'DEAD CLIC for the column', how: 'Debits: Expenses, Assets, Drawings. Credits: Liabilities, Income, Capital. Losses go with expenses, gains with income.', fig: figSides(),
          ex: ['Discount allowed is a loss: debit. Discount received is a gain: credit', 'Bank overdraft is a liability: credit, even though bank is usually a debit'] },
        { icon: 'search', col: 'ok', title: 'Nine, half, whole', how: 'Is the difference divisible by 9? Look for a transposed figure or a slide. Does half of it match a balance? That balance may be in the wrong column. Does all of it match a balance? It may be left out.', fig: figNine(),
          ex: ['Difference ₹1,125: $1125 \\div 9 = 125$', 'Rent ₹1,250 copied as ₹125 fits: $1250 - 125 = 1125$'] },
        { icon: 'swap', col: 'teal', title: 'Wrong side doubles the gap', how: 'A posting on the wrong side takes the amount off one column and adds it to the other, so the difference is twice the amount.', fig: figWrongSide(),
          ex: ['Rent ₹1,500 credited instead of debited: difference ₹3,000', 'Before the trial balance: debit rent account with ₹3,000 as a note'] },
        { icon: 'pencil', col: 'vio', title: 'Made, should, fix', how: 'Write the entry that was made, then the entry that should have been made. The rectifying entry debits what is short of a debit and credits what has too much.', fig: figSteps(),
          ex: ['Made: Purchases Dr, To Cash ₹8,000. Should be: Furniture Dr, To Cash', 'Fix: Furniture A/c Dr ₹8,000, To Purchases A/c ₹8,000'] },
        { icon: 'split', col: 'amber', title: 'Wrong book, double fix', how: 'When a transaction goes into the wrong subsidiary book, the rectifying entry removes the wrong effect and records the right one in the same entry.', fig: figGopal(),
          ex: ['Credit purchase ₹6,000 from Gopal entered in the sales book', 'Purchases A/c Dr ₹6,000, Sales A/c Dr ₹6,000, To Gopal ₹12,000'] },
        { icon: 'clock', col: 'navy', title: 'Before: a note. After: suspense', how: 'A one-sided error found before the trial balance gets an explanatory entry in the one account. Found after, it is rectified by a journal entry with the suspense account.', fig: figTime(),
          ex: ['Before: Sales A/c credited “By Undercasting of sales book ₹1,200”', 'After: Suspense A/c Dr ₹1,200, To Sales A/c ₹1,200'] },
        { icon: 'target', col: 'or', title: 'Close the suspense account', how: 'Open suspense with the difference on the short side. Post every one-sided rectification to it. Both sides must then total the same.', fig: figSusp(),
          ex: ['Debits: ₹1,200 + ₹1,800 = ₹3,000', 'Credits: ₹2,470 + ₹180 + ₹350 = ₹3,000: suspense closes'] },
        { icon: 'eye', col: 'ok', title: 'Equal mistakes hide', how: 'If both columns are wrong by the same amount, the totals still agree. Name these when asked for errors not disclosed by a trial balance.', fig: figHide(),
          ex: ['Credit sale of ₹4,000 not recorded at all: both totals short by ₹4,000', 'Machinery ₹20,000 debited to purchases: an error of principle, totals agree'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Prepare a trial balance', note: 'Balance method, 3 to 4 marks', fig: figTB() },
        { name: 'Rectify with suspense', note: 'Journal entries and suspense account, 6 marks', fig: figSusp(200) },
        { name: 'Classify the errors', note: 'Type and effect on the totals', fig: figTypes() }
      ] },
      checklist: ['Can you put each balance in the right column, including returns, discounts and a bank overdraft?', 'Can you list five errors a trial balance does not disclose?', 'Can you classify an error as omission, commission, principle or compensating?', 'Can you pass the rectifying entry for a two-sided error in three steps?', 'Can you open, post and close a suspense account?'],
      motto: 'List it, test it, fix it, and never erase.'
    },

    map: {
      title: 'Trial Balance and Rectification of Errors',
      theme: 'Test the balance, then fix the gap',
      big: 'The trial balance tests whether total debits equal total credits. Errors that touch one side show up as a difference; errors that touch both sides equally hide. Each error is found and corrected by an entry, never by erasing, so the books are ready for the financial statements.',
      hub: { name: 'Trial balance', fig: figScale({ w: 220 }), f: ['Debit total $=$ credit total', 'balance method only', 'a statement on a date, not an account'] },
      nodes: [
        { name: 'Ledger balances', fig: figSides(), key: 'assets, expenses, drawings: debit', note: 'Capital, liabilities and incomes: credit.' },
        { name: 'Balance method', fig: figTB(), key: 'one balance per account', note: 'Nil balances are left out.' },
        { name: 'Four types of errors', fig: figTypes(), key: 'omission, commission, principle, compensating', note: 'Principle mixes capital and revenue.' },
        { name: 'One-sided or two-sided', key: 'one-sided errors show; two-sided hide', note: 'Wrong side: twice the amount.' },
        { name: 'Locating errors', fig: figNine(), key: 'nine, half, whole', note: 'Recheck totals, balances, casting and posting.' },
        { name: 'Rectifying entries', fig: figSteps(), key: 'made, should, fix', note: 'Two-sided errors: journal entry at any time.' },
        { name: 'Suspense account', fig: figSusp(), key: 'holds the difference until traced', note: 'Closes when all one-sided errors are found.' },
        { name: 'Financial statements', key: 'prepared from the corrected balances', note: 'Chapters 8 and 9.' }
      ],
      links: [[0, 1, 'are listed by'], [1, 3, 'a difference points to'], [2, 3, 'each type is'], [3, 4, 'a difference starts'], [4, 5, 'two-sided errors get'], [3, 6, 'one-sided errors go to'], [6, 7, 'once closed, clears the way for']],
      flow: { title: 'When the trial balance does not agree', steps: ['Recheck the totals and the list of balances', 'Test the difference: nine, half, whole', 'If still not found, put the difference to suspense', 'Rectify each error as it is found', 'Close suspense; prepare the financial statements'] },
      numbers: [['$3$', 'methods in NCERT; the balance method is examined'], ['$4$', 'types of errors'], ['$9$', 'the divisor that flags a transposition or slide'], ['$2\\times$', 'the difference from a wrong-side posting']],
      connect: { before: ['Chapters 3 and 4: journal, ledger and subsidiary books', 'Chapter 5: bank reconciliation statement'], after: ['Chapter 8: trading and profit and loss account, balance sheet', 'Chapter 9: adjustments in financial statements'] }
    }
  };
})();
