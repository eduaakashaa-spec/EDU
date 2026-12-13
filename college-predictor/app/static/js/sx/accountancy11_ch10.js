/* Accountancy Studio (Class 11), Chapter 10 Incomplete Records: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   The worked figures are computed and checked once below; statements and tables stop with an error if they do not balance. */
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

  // ---- Arjun Stores (made-up figures, as in the lesson), checked once here and used by the figures and the text
  var OA = [['Cash in hand', 8000], ['Cash at bank', 22000], ['Debtors', 40000], ['Stock', 50000], ['Furniture', 30000]], OL = [['Bills payable', 5000], ['Creditors', 35000]];
  var V = (function () {
    var oa = sum(OA.map(function (r) { return r[1]; })), ol = sum(OL.map(function (r) { return r[1]; })), oc = oa - ol;
    var pdd = 60000 * 5 / 100, df = 30000 * 10 / 100, dm = 40000 * 10 / 100 * 6 / 12;
    var CA = [['Cash in hand', 12000], ['Cash at bank', 30000], ['Debtors (net)', 60000 - pdd], ['Stock', 65000], ['Furniture (net)', 30000 - df], ['Machinery (net)', 40000 - dm]], CL = [['Rent outstanding', 2000], ['Creditors', 42000], ['Loan from bank', 20000]];
    var ca = sum(CA.map(function (r) { return r[1]; })), cl = sum(CL.map(function (r) { return r[1]; })), cc = ca - cl, dr = 2000 * 12, ad = 15000;
    var adj = cc + dr - ad, p = adj - oc, ioc = oc * 5 / 100, np = p - ioc;
    must(oa === 150000 && oc === 110000 && pdd === 3000 && df === 3000 && dm === 2000, 'opening statement and workings');
    must(ca === 229000 && cl === 64000 && cc === 165000 && adj === 174000 && p === 64000 && ioc === 5500 && np === 58500, 'closing statement and profit');
    must(oc + ad + ioc + np - dr === cc, 'capital check');
    return { oa: oa, oc: oc, CA: CA, CL: CL, ca: ca, cc: cc, dr: dr, ad: ad, adj: adj, p: p, ioc: ioc, np: np, pdd: pdd, df: df, dm: dm };
  })();
  must(70000 + 12000 - 10000 - 80000 === -8000 && 190000 + 36000 - 20000 - 150000 === 56000 && 120000 + 18000 - 0 - 30000 === 108000, 'short examples');

  // ---- figures (each a function, so every place gets its own copy)
  // a capital waterfall drawn to scale: items [label, value, 'base' | 'up' | 'down' | 'end']
  function wf(items, top, label) {
    var Y = 82, k = 64 / top, c = 0, s = F.line(4, Y, 202, Y, { c: C.mut, w: 1 }), prev = null;
    items.forEach(function (it, i) {
      var v = it[1], t = it[2], cx = 24 + i * 40, y0, y1, fill, col, txt;
      if (t === 'base') { y0 = Y - v * k; y1 = Y; c = v; fill = C.f2; col = C.navy; txt = ind(v); }
      else if (t === 'up') { y0 = Y - (c + v) * k; y1 = Y - c * k; c += v; fill = C.ok2; col = C.ok; txt = '+' + ind(v); }
      else if (t === 'down') { y0 = Y - c * k; y1 = Y - (c - v) * k; c -= v; fill = '#fbe3e3'; col = C.bad; txt = '−' + ind(v); }
      else { must(v === c, label + ' end'); y0 = Y - v * k; y1 = Y; fill = C.or2; col = C.or; txt = ind(v); }
      if (prev !== null) s += F.line(cx - 26, prev, cx - 14, prev, { c: C.mut, w: 0.8, dash: '2 2' });
      prev = t === 'down' ? y1 : y0;
      s += F.rect(cx - 14, y0, 28, y1 - y0, { fill: fill, c: col, w: 1.2 }) + F.lab(cx, y0 - 6, txt, { s: 8.5, b: 1, c: col }) + F.lab(cx, Y + 9, it[0], { s: 8.5, c: C.ink });
    });
    return F.svg(206, 98, s, label);
  }
  function figWF() { return wf([['Opening', V.oc, 'base'], ['Add. cap.', V.ad, 'up'], ['Profit', V.p, 'up'], ['Drawings', V.dr, 'down'], ['Closing', V.cc, 'end']], 189000, 'capital of Arjun Stores drawn to scale: opening capital 1,10,000, plus additional capital 15,000, plus profit 64,000, less drawings 24,000, gives closing capital 1,65,000'); }
  function figLoss() { return wf([['Opening', 80000, 'base'], ['Add. cap.', 10000, 'up'], ['Loss', 8000, 'down'], ['Drawings', 12000, 'down'], ['Closing', 70000, 'end']], 90000, 'a loss drawn to scale: opening capital 80,000, plus additional capital 10,000, less a loss of 8,000, less drawings 12,000, gives closing capital 70,000'); }
  function figRecords() {
    var s = '', d = [['Cash book', 1], ['Personal a/cs', 1], ['Real a/cs', 0], ['Nominal a/cs', 0]];
    d.forEach(function (r, i) { var x = 4 + (i % 2) * 100, y = 4 + Math.floor(i / 2) * 30; s += bx(x, y, 96, 26, [r[0], r[1] ? 'usually kept' : 'usually missing'], { lh: 11, s: 9.5, s2: 8.5, fill: r[1] ? C.ok2 : '#fbe3e3', c: r[1] ? C.ok : C.bad, tc: r[1] ? C.ok : C.bad }); });
    s += F.arrow(103, 62, 103, 72, { c: C.mut, w: 1.3, h: 4.5 }) + bx(34, 74, 138, 22, ['No trial balance possible'], { s: 9.5, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(206, 100, s, 'incomplete records: the cash book and personal accounts are usually kept, real and nominal accounts are usually missing, so no trial balance can be prepared');
  }
  function figOpen() {
    return F.svg(214, 114, tacc(2, 4, 210, 'Statement of Affairs, 1 April 2025', [['Liabilities', '', C.navy, 1]].concat(OL, [['Capital', V.oc, C.or]]), [['Assets', '', C.navy, 1]].concat(OA), { close: 1, s: 8.5, rh: 11, nodc: 1, ts: 9.5 }) +
      F.lab(107, 108, 'capital is the balancing figure', { s: 8.5, c: C.or }),
      'opening statement of affairs of Arjun Stores: bills payable 5,000, creditors 35,000 and capital 1,10,000 as the balancing figure; cash 8,000, bank 22,000, debtors 40,000, stock 50,000 and furniture 30,000; both sides 1,50,000');
  }
  function figClose() {
    return F.svg(214, 124, tacc(2, 4, 210, 'Statement of Affairs, 31 March 2026', [['Liabilities', '', C.navy, 1]].concat(V.CL, [['Capital', V.cc, C.or]]), [['Assets', '', C.navy, 1]].concat(V.CA), { close: 1, s: 8, rh: 11, nodc: 1, ts: 9.5 }) +
      F.lab(107, 119, 'assets net of provision and depreciation', { s: 8.5, c: C.mut }),
      'closing statement of affairs of Arjun Stores: rent outstanding 2,000, creditors 42,000, loan from bank 20,000 and capital 1,65,000; cash 12,000, bank 30,000, debtors 57,000, stock 65,000, furniture 27,000 and machinery 38,000; both sides 2,29,000');
  }
  function figPL() {
    return F.svg(206, 104, tbl(2, 2, [[148, 'l', 'Statement of Profit or Loss'], [54, 'r', '₹']], [['Closing capital', V.cc], ['Add: Drawings', V.dr], ['Less: Additional capital', V.ad], [{ t: 'Adjusted closing capital', b: 1 }, { t: V.adj, b: 1 }], ['Less: Opening capital', V.oc], [{ t: 'Profit before interest', b: 1, c: C.ok }, { t: V.p, b: 1, c: C.ok }], ['Less: Interest on capital', V.ioc], ['Net profit', V.np]], { tot: 1, s: 8.5, rh: 11 }),
      'statement of profit or loss: closing capital 1,65,000 plus drawings 24,000 less additional capital 15,000 gives adjusted closing capital 1,74,000; less opening capital 1,10,000 gives profit 64,000; less interest on capital 5,500 gives net profit 58,500');
  }
  function figFormula() {
    var s = '', d = [['Closing', C.or], ['Drawings', C.ok], ['Add. cap.', C.bad], ['Opening', C.navy]];
    d.forEach(function (r, i) { s += bx(4 + i * 52, 6, 46, 24, [r[0]], { s: 8.5, fill: C.paper, c: r[1], tc: r[1] }); });
    ['+', '−', '−'].forEach(function (g, i) { s += F.lab(53 + i * 52, 18, g, { s: 11, b: 1, c: C.ink }); });
    s += F.arrow(103, 32, 103, 46, { c: C.mut, w: 1.3, h: 4.5 }) + bx(48, 48, 110, 22, ['Profit (or loss if negative)'], { s: 9, fill: C.ok2, c: C.ok, tc: C.ok });
    s += F.lab(103, 84, '1,90,000 + 36,000 − 20,000 − 1,50,000', { s: 8.5, c: C.ink }) + F.lab(103, 96, '= ₹56,000 profit', { s: 9, b: 1, c: C.ok });
    return F.svg(206, 102, s, 'profit equals closing capital plus drawings less additional capital less opening capital; for example 1,90,000 plus 36,000 less 20,000 less 1,50,000 is a profit of 56,000');
  }
  function figDef() {
    var k = 0.0011, Y = 80, s = F.line(10, Y, 196, Y, { c: C.mut, w: 1 });
    s += F.rect(40, Y - 50000 * k, 40, 50000 * k, { fill: C.f2, c: C.navy, w: 1.1 }) + F.rect(40, Y - 60000 * k, 40, 10000 * k, { fill: '#fbe3e3', c: C.bad, w: 1.2, dash: '3 2' }) + F.rect(126, Y - 60000 * k, 40, 60000 * k, { fill: C.or2, c: C.or, w: 1.1 });
    s += F.lab(60, Y - 25000 * k, '50,000', { s: 8.5, b: 1, c: C.navy }) + F.lab(60, Y - 55000 * k, '10,000', { s: 8.5, b: 1, c: C.bad }) + F.lab(146, Y - 30000 * k, '60,000', { s: 8.5, b: 1, c: C.or });
    s += F.lab(60, Y + 9, 'assets', { s: 9, c: C.ink }) + F.lab(146, Y + 9, 'liabilities', { s: 9, c: C.ink }) + F.lab(103, 8, 'deficiency ₹10,000 on the assets side', { s: 9, b: 1, c: C.bad });
    return F.svg(206, 96, s, 'deficiency drawn to scale: assets of 50,000 and liabilities of 60,000; the shortfall of 10,000 is shown on the assets side as a deficiency');
  }
  function figDiff() {
    return F.svg(210, 74, tbl(2, 2, [[54, 'l', 'Basis'], [80, 'c', 'Stmt of affairs'], [72, 'c', 'Balance sheet']], [['Source', 'notes, estimates', 'ledger balances'], ['Capital', 'balancing figure', 'capital account'], ['Purpose', 'find capital', 'true position'], ['Reliability', 'less reliable', 'reliable']], { s: 8, rh: 13 }),
      'statement of affairs and balance sheet compared: prepared from incomplete records and estimates or from ledger balances; capital as a balancing figure or from the capital account; purpose to find capital or to show the true position; less reliable or reliable');
  }
  function figAdjust() {
    return F.svg(206, 64, tbl(2, 2, [[96, 'l', 'Closing asset'], [56, 'r', 'Less'], [50, 'r', 'Net ₹']], [['Debtors 60,000', '5% provision 3,000', 57000], ['Furniture 30,000', '10% dep. 3,000', 27000], ['Machinery 40,000', '6 months 2,000', 38000]], { s: 8, rh: 14 }),
      'adjustments in the closing statement of affairs: debtors 60,000 less a 5 percent provision of 3,000 is 57,000; furniture 30,000 less 10 percent depreciation of 3,000 is 27,000; machinery 40,000 bought on 1 October less six months of 10 percent depreciation, 2,000, is 38,000');
  }
  function figTraps() {
    return F.svg(212, 64, tbl(2, 2, [[110, 'l', 'Item'], [98, 'l', 'Treatment']], [['Own computer brought in', { t: 'additional capital', c: C.ok, b: 1 }], ['Goods taken for home', { t: 'drawings', c: C.bad, b: 1 }], ['Owner’s private house', { t: 'leave out', c: C.mut, b: 1 }], ['Bank overdraft', { t: 'liability', c: C.or, b: 1 }]], { s: 8.5, rh: 12 }),
      'tricky items: an asset brought in by the owner is additional capital; goods taken for home are drawings; the owner’s private house is left out; a bank overdraft is a liability');
  }
  function figMissing() {
    var s = bx(4, 6, 198, 30, ['Opening + Add. cap. + Profit', '− Drawings = Closing'], { lh: 12, s: 9.5, s2: 9.5 });
    s += F.lab(103, 52, 'missing opening capital:', { s: 9, c: C.mut }) + F.lab(103, 66, '1,20,000 + 18,000 − 0 − 30,000', { s: 9, c: C.ink }) + T(103, 82, '= ₹1,08,000', { s: 10, c: C.or });
    return F.svg(206, 90, s, 'the capital equation links five figures; with closing capital 1,20,000, drawings 18,000, no additional capital and profit 30,000 the opening capital is 1,08,000');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch10',

    sheet: {
      title: 'Incomplete Records',
      sub: 'When the books are not complete, profit is found from the change in capital: the statement of affairs method.',
      parts: [
        { name: 'Meaning, features, reasons, limitations', panels: [
          { name: 'Meaning and features', fig: figRecords(), f: ['Incomplete records: books not kept fully by double entry'],
            pts: ['Usually a cash book and personal accounts only', 'Personal and business transactions are mixed', 'No trial balance, so arithmetical accuracy cannot be checked', 'No uniformity: differs from firm to firm', 'Profit can only be estimated'] },
          { name: 'Reasons and limitations', f: ['Reasons: simple, economical, less time, suits small firms', 'Limitations: no check, no true profit, no true position'],
            pts: ['Kept by small traders who lack accounting knowledge', 'Not readily accepted by tax authorities or banks', 'Fraud and errors are hard to detect; assets and goodwill hard to value', 'A company must keep full books; it cannot use incomplete records'] },
          { name: 'Statement of affairs', fig: figOpen(), f: ['Capital $=$ Assets $-$ Liabilities'],
            pts: ['A list of assets and liabilities on a date, with capital as the balancing figure', 'Figures from the cash book, lists of debtors and creditors, a stock count and estimates', 'Business items only: the owner’s house stays out'] },
          { name: 'Deficiency', fig: figDef(), f: ['Deficiency $=$ Liabilities $-$ Assets'],
            pts: ['When liabilities exceed assets, capital is negative', 'Shown on the assets side as the balancing figure'] },
          { name: 'Statement of affairs and balance sheet', fig: figDiff(),
            pts: ['Same layout: liabilities left, assets right', 'Omissions are easy in a statement of affairs; a ledger would show them in a balance sheet'] }
        ] },
        { name: 'Profit by the statement of affairs method', panels: [
          { name: 'The profit formula', fig: figFormula(), f: ['Profit $=$ Closing capital $+$ Drawings $-$ Additional capital $-$ Opening capital'],
            pts: ['Add back drawings: they took capital out', 'Take out additional capital: it is not profit', 'A negative answer is a loss; write it without a minus sign'] },
          { name: 'Capital moves, drawn to scale', fig: figWF(), f: ['Opening $+$ Additional capital $+$ Profit $-$ Drawings $=$ Closing'],
            pts: ['Arjun Stores: $1{,}10{,}000 + 15{,}000 + 64{,}000 - 24{,}000 =$ ₹1,65,000'] },
          { name: 'Closing statement with adjustments', fig: figClose(), f: ['Depreciation and provisions: reduce assets', 'Outstanding expenses: add to liabilities; prepaid: add to assets'],
            pts: ['Adjustments go in the closing statement, so they change closing capital', 'Machinery bought 1 October: six months of depreciation'] },
          { name: 'Statement of profit or loss', fig: figPL(), f: ['Interest on capital $=$ Capital $\\times$ rate $\\times$ months $\\div 12$'],
            pts: ['Interest on capital is deducted after the profit, not in the closing statement', 'Check: $1{,}10{,}000 + 15{,}000 + 5{,}500 + 58{,}500 - 24{,}000 =$ ₹1,65,000'] },
          { name: 'Missing figures and traps', fig: figTraps(), f: ['Any four of the five figures give the fifth'],
            pts: ['Asset brought in by the owner: additional capital', 'Goods taken for home: drawings, at cost', 'Conversion method: not in the syllabus'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Order of the statement: close, add drawings, less additional capital, less open', 'Drawings per month: multiply by 12, unless from a date', 'Check your answer with the capital equation in one line'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Adding additional capital instead of deducting it', 'Including the owner’s house or private savings in assets', 'Showing a bank overdraft as an asset', 'Charging a full year’s depreciation on an asset bought mid-year', 'Deducting depreciation in both the closing statement and the statement of profit or loss'] },
        { kind: 'key', title: 'Arjun Stores, worked values', items: ['Opening capital ₹1,10,000; closing capital ₹1,65,000', 'Profit before interest ₹64,000; net profit ₹58,500'] }
      ]
    },

    tips: {
      title: 'Incomplete Records',
      tagline: 'No ledger, no trial balance: find profit from the change in capital.',
      about: { text: 'Many small shops keep only a <b>cash book</b> and a record of <b>debtors and creditors</b>. With no full ledger there is no trial balance and no proper final accounts. The profit is still found: draw up a <b>statement of affairs</b> at the start and at the end of the year, and compare the two capitals after allowing for drawings and additional capital.', fig: figRecords() },
      example: { text: 'Capital on 1 April 2025 ₹1,50,000; on 31 March 2026 ₹1,90,000. Drawings ₹3,000 a month; additional capital ₹20,000. Profit $= 1{,}90{,}000 + 36{,}000 - 20{,}000 - 1{,}50{,}000 =$ ₹56,000.', fig: figFormula() },
      remember: ['Capital is the balancing figure of each statement of affairs', 'Drawings are added back; additional capital is taken out', 'Interest on capital comes after the profit'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Capital balances the statement', how: 'List business assets on the right and liabilities on the left. The difference is capital, written on the liabilities side.', fig: figOpen(),
          ex: ['Assets $8{,}000 + 22{,}000 + 40{,}000 + 50{,}000 + 30{,}000 =$ ₹1,50,000', 'Capital $1{,}50{,}000 - 40{,}000 =$ ₹1,10,000'] },
        { icon: 'swap', col: 'or', title: 'Undo the owner’s moves', how: 'Drawings lowered closing capital without a loss, so add them back. Additional capital raised it without a profit, so take it out.', fig: figWF(),
          ex: ['$1{,}65{,}000 + 24{,}000 - 15{,}000 - 1{,}10{,}000 =$ ₹64,000', 'Drawings ₹2,000 a month for 12 months $=$ ₹24,000'] },
        { icon: 'flame', col: 'amber', title: 'Negative means loss', how: 'If the formula gives a negative figure, the business made a loss. Write "Loss for the year" and the amount without a minus sign.', fig: figLoss(),
          ex: ['$70{,}000 + 12{,}000 - 10{,}000 - 80{,}000 = -8{,}000$', 'Loss for the year ₹8,000'] },
        { icon: 'layers', col: 'teal', title: 'Adjust the closing statement', how: 'Depreciation, provisions, outstanding and prepaid items belong in the closing statement of affairs. They change the closing capital, and so the profit.', fig: figAdjust(),
          ex: ['Debtors $60{,}000 - 5\\% = 57{,}000$', 'Machinery $40{,}000 \\times 10\\% \\times 6/12 = 2{,}000$ depreciation'] },
        { icon: 'clock', col: 'vio', title: 'Interest on capital last', how: 'Interest on capital is deducted in the statement of profit or loss, after the profit is found. Interest on additional capital runs only from the date it came in.', fig: figPL(),
          ex: ['$5\\% \\times 1{,}10{,}000 = 5{,}500$', 'Net profit $64{,}000 - 5{,}500 =$ ₹58,500'] },
        { icon: 'search', col: 'ok', title: 'Four known, one found', how: 'The capital equation links opening capital, additional capital, profit, drawings and closing capital. Rearrange it for the missing one.', fig: figMissing(),
          ex: ['Opening $= 1{,}20{,}000 + 18{,}000 - 0 - 30{,}000 =$ ₹1,08,000', 'Check: $1{,}08{,}000 + 30{,}000 - 18{,}000 = 1{,}20{,}000$'] },
        { icon: 'eye', col: 'navy', title: 'Business items only', how: 'By the business entity concept, the owner’s house, private savings and personal loans stay out. A loan the business took is a business liability.', fig: figTraps(),
          ex: ['Owner’s house ₹30,00,000: left out', 'Owner’s computer ₹25,000 brought in: asset in the statement and additional capital'] },
        { icon: 'check', col: 'or', title: 'Check in one line', how: 'Opening capital plus additional capital plus interest plus net profit less drawings must give the closing capital.', fig: figClose(),
          ex: ['$1{,}10{,}000 + 15{,}000 + 5{,}500 + 58{,}500 - 24{,}000 = 1{,}65{,}000$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Features, reasons, limitations', note: '3 to 4 marks, theory', fig: figRecords() },
        { name: 'Statement of affairs and balance sheet', note: 'Three or four bases', fig: figDiff() },
        { name: 'Two statements and profit', note: '4 to 6 marks, numerical', fig: figPL() }
      ] },
      checklist: ['Can you state four features and three limitations?', 'Can you prepare a statement of affairs and show a deficiency?', 'Can you distinguish it from a balance sheet on three bases?', 'Can you find profit or loss with drawings and additional capital?', 'Can you put adjustments and interest on capital in the right place?'],
      motto: 'Close, add drawings, less new capital, less open.'
    },

    map: {
      title: 'Incomplete Records',
      theme: 'Profit from the change in capital',
      big: 'When records are incomplete there is no trial balance and no full profit and loss account. Capital is found on two dates as assets less liabilities, and the growth in capital, after undoing drawings and additional capital, is the profit.',
      hub: { name: 'Change in capital', fig: figWF(), f: ['Capital $=$ Assets $-$ Liabilities', 'Profit $=$ Closing $+$ Drawings $-$ Additional $-$ Opening', 'conversion method: not in the syllabus'] },
      nodes: [
        { name: 'Meaning and features', fig: figRecords(), key: 'cash book and personal accounts', note: 'No trial balance.' },
        { name: 'Reasons', key: 'simple, cheap, quick, small firms', note: 'Seen from the owner’s side.' },
        { name: 'Limitations', key: 'no check, no true profit', note: 'Banks and tax officers distrust it.' },
        { name: 'Statement of affairs', fig: figOpen(), key: 'capital is the balancing figure', note: 'Deficiency if negative.' },
        { name: 'Balance sheet compared', fig: figDiff(), key: 'same layout, different source', note: 'Ledger or estimates.' },
        { name: 'Profit or loss', fig: figFormula(), key: 'add drawings, deduct additional capital', note: 'Negative means loss.' },
        { name: 'Adjustments', fig: figAdjust(), key: 'in the closing statement', note: 'Interest on capital after the profit.' },
        { name: 'Missing figures', key: 'four known, one found', note: 'Assets brought in are capital.' }
      ],
      links: [[0, 1, 'chosen because'], [0, 2, 'but pays with'], [3, 4, 'looks like, but differs from'], [3, 5, 'two of them give'], [6, 5, 'change the closing capital and so'], [5, 7, 'rearranged for']],
      flow: { title: 'Finding the profit', steps: ['Opening statement of affairs: opening capital', 'Closing statement with adjustments: closing capital', 'Add drawings, deduct additional capital', 'Deduct opening capital: profit or loss', 'Deduct interest on capital: net profit'] },
      numbers: [['₹1,10,000', 'opening capital of Arjun Stores'], ['₹1,65,000', 'closing capital'], ['₹64,000', 'profit before interest on capital'], ['₹58,500', 'net profit']],
      connect: { before: ['Chapter 8: balance sheet', 'Chapter 9: adjustments'], after: ['Class 12: not-for-profit organisations', 'Class 12: partnership capital accounts'] }
    }
  };
})();
