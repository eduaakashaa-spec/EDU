/* Accountancy Studio (Class 11), Chapter 7 Depreciation, Provisions and Reserves: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Schedules, accounts and journal entries are worked from their data and stop with an error if a figure does not balance. */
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

  // ---- schedules, worked from the data and checked
  function slm(cost, scrap, life) {
    var d = (cost - scrap) / life, rows = [], b = cost, i; must(d === Math.round(d), 'SLM charge not whole');
    for (i = 1; i <= life; i++) { rows.push(['Year ' + i, b, d, b - d]); b -= d; }
    must(b === scrap, 'SLM ends at scrap'); return rows;
  }
  function wdv(cost, rate, n) {
    var rows = [], b = cost, i, tot = 0;
    for (i = 1; i <= n; i++) { var d = b * rate / 100; must(d === Math.round(d), 'WDV charge not whole'); rows.push(['Year ' + i, b, d, b - d]); b -= d; tot += d; }
    must(tot === cost - b, 'WDV total'); return rows;
  }
  var COLS = function (h) { return [[46, 'l', 'Year'], [52, 'r', 'Opening'], [48, 'r', h || 'Dep.'], [52, 'r', 'Closing']]; };

  // ---- figures (each a function, so every place gets its own copy)
  // book value against years: SLM (2,00,000 to scrap 20,000 in 6 years) and WDV at 20%, drawn to one scale
  function figCurve(o) {
    o = o || {}; var w = o.w || 200, X = function (t) { return 40 + t * 25 * (w - 50) / 150; }, Y = function (v) { return 98 - v / 200000 * 84; }, s = '', t, b, pw = [], ps = [];
    s += F.line(40, 98, w - 6, 98, { c: C.mut, w: 1.1 }) + F.line(40, 98, 40, 8, { c: C.mut, w: 1.1 });
    [50000, 100000, 150000, 200000].forEach(function (v) { s += F.line(37, Y(v), 40, Y(v), { c: C.mut, w: 1 }) + F.lab(34, Y(v), String(v / 1000), { s: 9, c: C.mut, a: 'end' }) + F.line(40, Y(v), w - 8, Y(v), { c: C.f1, w: 0.7 }); });
    for (t = 0; t <= 6; t++) s += F.line(X(t), 98, X(t), 101, { c: C.mut, w: 1 }) + F.lab(X(t), 108, String(t), { s: 9, c: C.mut });
    for (t = 0, b = 200000; t <= 6; t++, b = b * 0.8) { pw.push([X(t), Y(b)]); ps.push([X(t), Y(200000 - 30000 * t)]); }
    s += F.path('M' + pw.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), { c: C.navy, w: 2, dash: 1 }) + F.line(ps[0][0], ps[0][1], ps[6][0], ps[6][1], { c: C.or, w: 2.2 });
    pw.forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 2.4); }); ps.forEach(function (p) { s += F.dot(p[0], p[1], C.or, 2.4); });
    s += F.line(w - 82, 14, w - 66, 14, { c: C.or, w: 2.2 }) + F.lab(w - 62, 14, 'SLM', { s: 9.5, b: 1, c: C.or, a: 'start' }) +
      F.line(w - 82, 27, w - 66, 27, { c: C.navy, w: 2, dash: 1 }) + F.lab(w - 62, 27, 'WDV 20%', { s: 9.5, b: 1, c: C.navy, a: 'start' });
    s += F.lab(44, 6, 'book value, ₹ thousand', { s: 9, c: C.mut, a: 'start' }) + F.lab(w - 6, 119, 'years', { s: 9, c: C.mut, a: 'end' });
    return F.svg(w, 124, s, o.label || 'book value against years for a 2,00,000 rupee machine: SLM falls in a straight line by 30,000 a year to the scrap value of 20,000; WDV at 20% falls by less each year and never reaches zero');
  }
  function figSLM() {
    var r = slm(200000, 20000, 6); r.push(['Total', '', 180000, '']);
    return F.svg(206, 118, T(103, 7, 'SLM: (2,00,000 − 20,000) ÷ 6', { s: 9.5 }) + tbl(4, 14, COLS(), r, { tot: 1, s: 9, rh: 12 }),
      'straight line depreciation schedule: 30,000 rupees every year for six years, book value falling from 2,00,000 to the scrap value of 20,000');
  }
  function figWDV() {
    var r = wdv(200000, 20, 3); r.push(['Total', '', 97600, '']); must(200000 - 102400 === 97600, 'WDV schedule');
    return F.svg(206, 82, T(103, 7, 'WDV: 20% of the opening book value', { s: 9.5 }) + tbl(4, 14, COLS('Dep. 20%'), r, { tot: 1, s: 9, rh: 12 }),
      'written down value schedule at 20 percent: depreciation of 40,000, 32,000 and 25,600 rupees, book value falling from 2,00,000 to 1,02,400');
  }
  function figFactors() {
    var s = '', d = [['Cost', '₹2,00,000'], ['less scrap', '₹20,000'], ['÷ life', '6 years'], ['= a year', '₹30,000']];
    must((200000 - 20000) / 6 === 30000 && 180000 + 20000 === 200000, 'factors');
    d.forEach(function (r, i) { var x = 3 + i * 52; s += bx(x, 30, 46, 34, r, { lh: 13, s: 9, s2: 8.5, fill: i === 3 ? C.or2 : C.f1, c: i === 3 ? C.or : C.navy, tc: i === 3 ? C.or : C.navy }); if (i < 3) s += F.arrow(x + 46.5, 47, x + 51.5, 47, { c: C.or, w: 1.2, h: 3.5 }); });
    return F.svg(210, 96, T(105, 10, 'price 1,80,000 + installation 20,000', { s: 9 }) + F.arrow(30, 16, 26, 28, { c: C.mut, w: 1, h: 4 }) + s +
      F.lab(105, 80, 'depreciable cost = cost − residual value', { s: 9, c: C.ink }) + F.lab(105, 92, 'running costs after use begins are revenue', { s: 8.5, c: C.mut }),
      'factors: cost 2,00,000 (price plus installation) less scrap value 20,000, divided by a life of 6 years, gives 30,000 rupees a year');
  }
  function figCauses() {
    var d = [['Wear and tear', 'use, passage of time'], ['Expiry of rights', 'lease, patent ends'], ['Obsolescence', 'better technology'], ['Abnormal factors', 'fire, flood, accident']], s = '';
    d.forEach(function (r, i) { s += bx(4 + (i % 2) * 100, 6 + Math.floor(i / 2) * 50, 94, 42, r, { lh: 14, s: 9.5, s2: 8.5, fill: i % 3 ? C.f1 : C.or2, c: i % 3 ? C.navy : C.or, tc: i % 3 ? C.navy : C.or }); });
    return F.svg(202, 104, s, 'four causes of depreciation: wear and tear, expiry of legal rights, obsolescence and abnormal factors');
  }
  function figDeplete() {
    var x0 = 10, W = 180, cut = W * 30000 / 200000, s = '';
    must(5000000 / 200000 === 25 && 30000 * 25 === 750000, 'depletion');
    s += F.rect(x0, 18, W, 30, { r: 4, fill: '#efe3cf', c: C.amber, w: 1.3 }) + F.rect(x0, 18, cut, 30, { r: 4, fill: C.or2, c: C.or, w: 1.3 });
    s += F.lab(x0 + W / 2 + cut / 2, 33, 'reserve 2,00,000 tonnes', { s: 9.5, b: 1, c: C.amber }) + F.lab(x0 + cut / 2, 58, '30,000 t', { s: 9, b: 1, c: C.or });
    s += T(100, 8, 'Quarry cost ₹50,00,000', { s: 9.5 }) + F.lab(100, 74, '₹50,00,000 ÷ 2,00,000 t = ₹25 a tonne', { s: 9.5, c: C.ink }) + T(100, 90, 'year 1: 30,000 × ₹25 = ₹7,50,000', { s: 9.5, c: C.or });
    return F.svg(200, 98, s, 'depletion of a quarry: 50 lakh rupees over 2,00,000 tonnes is 25 rupees a tonne; extracting 30,000 tonnes, drawn to scale as 15 percent of the bar, gives depletion of 7,50,000');
  }
  function figPart() {
    var s = '', m = 'AMJJASONDJFM', i, x0 = 12, step = 15;
    s += F.rect(x0 + 6 * step, 22, 6 * step, 22, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(x0, 22, 12 * step, 22, { c: C.navy, w: 1.2 });
    for (i = 0; i < 12; i++) { s += F.lab(x0 + step * (i + 0.5), 52, m.charAt(i), { s: 9, c: C.mut }); if (i) s += F.line(x0 + step * i, 22, x0 + step * i, 44, { c: C.f3, w: 0.7 }); }
    s += F.arrow(x0 + 6 * step, 12, x0 + 6 * step, 21, { c: C.or, w: 1.3, h: 4 }) + F.lab(x0 + 6 * step, 7, 'bought 1 Oct', { s: 9, b: 1, c: C.or });
    must(100000 * 10 / 100 * 6 / 12 === 5000, 'part year');
    s += F.lab(x0 + 3 * step, 33, 'not owned', { s: 9, c: C.mut }) + F.lab(x0 + 9 * step, 33, '6 months', { s: 9, b: 1, c: C.or });
    s += T(102, 72, '1,00,000 × 10% × 6/12 = ₹5,000', { s: 10 }) + F.lab(102, 88, 'next year: full ₹10,000', { s: 9, c: C.mut });
    return F.svg(204, 96, s, 'an asset bought on 1 October is used for 6 of the 12 months to 31 March, so SLM depreciation at 10 percent on 1,00,000 is 5,000 rupees for the first year');
  }
  function figRecord() {
    return F.svg(214, 74, tacc(2, 4, 210, 'Machinery Account (method 1)', [['To Bank A/c', 100000]], [['By Depreciation', 10000], ['By Balance c/d', 90000, C.or]], { close: 1, s: 8.5 }),
      'charging depreciation to the asset account: machinery of 1,00,000 rupees is credited with depreciation of 10,000, leaving a balance of 90,000 carried down');
  }
  function figProv() {
    return F.svg(214, 74, tacc(2, 4, 210, 'Provision for Depreciation A/c', [['To Balance c/d', 20000, C.or]], [['By Balance b/d', 10000], ['By Depreciation', 10000]], { close: 1, s: 8.5 }),
      'provision for depreciation account in year 2: balance brought down 10,000 plus depreciation 10,000 gives a credit balance of 20,000 carried down; the machinery account stays at cost');
  }
  function figBS() {
    must(100000 - 20000 === 80000, 'balance sheet extract');
    return F.svg(206, 66, T(103, 7, 'Balance Sheet extract, 31 March 2025', { s: 9 }) +
      tbl(4, 14, [[110, 'l', 'Assets'], [44, 'r', '₹'], [44, 'r', '₹']], [['Machinery at cost', 100000, ''], [{ t: 'Less: Provision', dx: 6 }, 20000, ''], [{ t: 'Book value', b: 1 }, '', { t: 80000, b: 1, c: C.or }]], { s: 9 }),
      'balance sheet extract: machinery at cost 1,00,000 less provision for depreciation 20,000 gives 80,000');
  }
  function figDisposal() {
    return F.svg(214, 86, tacc(2, 4, 210, 'Asset Disposal Account', [['To Machinery', 100000]], [['By Provision', 25000], ['By Bank A/c', 70000], ['By P&L (loss)', 5000, C.bad]], { close: 1, s: 8.5 }),
      'asset disposal account: machinery cost of 1,00,000 rupees on the debit side; accumulated depreciation 25,000, sale proceeds 70,000 and loss 5,000 on the credit side');
  }
  function figPR() {
    must(300000 - 15000 === 285000 && 285000 * 0.1 === 28500, 'provision and reserve');
    var s = bx(6, 4, 192, 22, ['Profit before provision ₹3,00,000'], { s: 9.5 }) + F.arrow(24, 26, 24, 40, { c: C.bad, w: 1.4, h: 5 }) + F.lab(32, 33, 'provision ₹15,000: a charge', { s: 8.5, c: C.bad, a: 'start' }) +
      bx(6, 41, 192, 22, ['Net profit ₹2,85,000'], { s: 9.5, fill: C.ok2, c: C.ok, tc: C.ok }) + F.arrow(24, 63, 24, 77, { c: C.or, w: 1.4, h: 5 }) + F.lab(32, 70, 'reserve ₹28,500: a share of profit', { s: 8.5, c: C.or, a: 'start' }) +
      bx(6, 78, 192, 22, ['Profit left ₹2,56,500'], { s: 9.5, fill: C.or2, c: C.or, tc: C.or });
    return F.svg(204, 104, s, 'a provision of 15,000 is charged before net profit, leaving 2,85,000; a reserve of 10 percent, 28,500, is then set aside out of net profit, leaving 2,56,500');
  }
  function figRes() {
    var s = bx(4, 40, 52, 34, ['Reserves'], { s: 10, fill: C.navy, tc: '#ffffff' }), d = [['Revenue reserve', 'general or specific'], ['Capital reserve', 'from capital profits'], ['Secret reserve', 'hidden: not shown']];
    d.forEach(function (r, i) { var y = 6 + i * 36; s += F.arrow(56, 57, 70, y + 15, { c: C.mut, w: 1, h: 4 }) + bx(72, y, 126, 30, r, { lh: 12, s: 9.5, s2: 8.5, fill: i === 1 ? C.or2 : C.f1, c: i === 1 ? C.or : C.navy, tc: i === 1 ? C.or : C.navy }); });
    return F.svg(202, 114, s, 'types of reserves: revenue reserves (general or specific) from normal profits, capital reserves from capital profits, and secret reserves that are not shown in the balance sheet');
  }
  function figRepairs() {
    var D = [[20000, 2000, 30000], [20000, 9000, 21000], [20000, 16000, 14700]], k = 0.002, s = '', i;
    must(100000 * 0.3 === 30000 && 70000 * 0.3 === 21000 && 49000 * 0.3 === 14700, 'WDV 30%');
    s += F.rect(8, 4, 9, 7, { fill: C.f2, c: C.navy, w: 0.8 }) + F.lab(20, 8, 'depreciation', { s: 8.5, a: 'start', c: C.ink }) + F.rect(88, 4, 9, 7, { fill: '#f6ddb0', c: C.amber, w: 0.8 }) + F.lab(100, 8, 'repairs', { s: 8.5, a: 'start', c: C.ink });
    s += F.line(8, 102, 196, 102, { c: C.mut, w: 1 });
    for (i = 0; i < 3; i++) {
      var x = 26 + i * 60, sd = D[i][0] * k, wd = D[i][2] * k, rp = D[i][1] * k;
      s += F.rect(x, 102 - sd, 18, sd, { fill: C.f2, c: C.navy, w: 0.8 }) + F.rect(x, 102 - sd - rp, 18, rp, { fill: '#f6ddb0', c: C.amber, w: 0.8 });
      s += F.rect(x + 22, 102 - wd, 18, wd, { fill: C.or2, c: C.or, w: 0.8 }) + F.rect(x + 22, 102 - wd - rp, 18, rp, { fill: '#f6ddb0', c: C.amber, w: 0.8 });
      s += F.lab(x + 9, 102 - sd - rp - 5, String((D[i][0] + D[i][1]) / 1000), { s: 8.5, b: 1, c: C.navy }) + F.lab(x + 31, 102 - wd - rp - 5, String((D[i][2] + D[i][1]) / 100 / 10), { s: 8.5, b: 1, c: C.or });
      s += F.lab(x + 9, 109, 'S', { s: 8.5, c: C.navy, b: 1 }) + F.lab(x + 31, 109, 'W', { s: 8.5, c: C.or, b: 1 }) + F.lab(x + 20, 120, 'Year ' + (i + 1), { s: 8.5, c: C.mut });
    }
    return F.svg(200, 126, s, 'total yearly charge in rupees thousand, drawn to scale: under SLM depreciation plus rising repairs gives 22, 29 and 36; under WDV at 30 percent it gives 32, 30 and 30.7');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch7',

    sheet: {
      title: 'Depreciation, Provisions and Reserves',
      sub: 'Causes and factors, SLM and WDV, recording and disposal, provisions and reserves, on one page.',
      parts: [
        { name: 'Depreciation and its methods', panels: [
          { name: 'Meaning and features', fig: figCurve(), f: ['Depreciation: decline in the book value of fixed tangible assets'],
            pts: ['Caused by use, passage of time or obsolescence', 'A continuing process over the useful life', 'An expired cost and a non-cash charge against profit', 'Land is not depreciated; stock is a current asset'] },
          { name: 'Causes', fig: figCauses(), f: ['Wear and tear, expiry of legal rights, obsolescence, abnormal factors'],
            pts: ['Obsolescence: a better machine or a change in demand makes the asset out of date', 'Abnormal factors: accident, fire, flood'] },
          { name: 'Need for depreciation', f: ['Matching, tax, true and fair position, law'],
            pts: ['Matching: the cost of using the asset is set against the revenue it helps earn', 'Tax: depreciation is allowed as a deduction in finding taxable profit', 'True and fair view: assets are not shown above their worth', 'Compliance with law: company law requires it'] },
          { name: 'Factors', fig: figFactors(), f: ['Depreciable cost $=$ Cost $-$ Net residual value'],
            pts: ['Cost: price plus freight, installation and every cost to make the asset ready for use', 'Net residual value: expected disposal value less disposal costs', 'Useful life: years, hours or units of output'] },
          { name: 'Depletion and amortisation', fig: figDeplete(), f: ['Depletion per unit $=$ cost of mine $\\div$ total quantity', 'Amortisation: cost of an intangible $\\div$ useful life'],
            pts: ['Depletion: wasting assets such as mines, quarries, oil wells; based on quantity extracted', 'Patent ₹6,00,000, useful for 8 years: ₹75,000 a year'] },
          { name: 'Straight line method', given: 'fixed instalment, on original cost', fig: figSLM(), f: ['Annual depreciation $= \\dfrac{\\text{Cost} - \\text{Net residual value}}{\\text{Useful life}}$', 'Rate $= \\dfrac{\\text{Annual depreciation}}{\\text{Cost}} \\times 100$'],
            pts: ['Same amount every year; rate here $30{,}000 \\div 2{,}00{,}000 = 15\\%$', 'Book value can reach the scrap value exactly'] },
          { name: 'Written down value method', given: 'reducing balance, on book value', fig: figWDV(), f: ['Depreciation $=$ Opening book value $\\times$ Rate $\\div 100$'],
            pts: ['The charge falls every year; book value never reaches zero', 'Recognised under the Income Tax Act'] },
          { name: 'SLM or WDV?', fig: figRepairs(), f: ['SLM: equal amounts', 'WDV: falling amounts'],
            pts: ['Repairs rise with age: SLM total charge rises, WDV total stays fairly even', 'SLM suits patents, leases, furniture; WDV suits plant, machinery, vehicles'] }
        ] },
        { name: 'Recording, provisions and reserves', panels: [
          { name: 'Charging to the asset account', fig: figRecord(), f: ['Depreciation A/c Dr | To Machinery A/c', 'Profit and Loss A/c Dr | To Depreciation A/c'],
            pts: ['The asset account always shows the written down value', '10% SLM on ₹1,00,000: balance ₹90,000, then ₹80,000'] },
          { name: 'Provision for depreciation', fig: figProv(), f: ['Depreciation A/c Dr | To Provision for Depreciation A/c'],
            pts: ['The asset stays at cost; the provision (accumulated depreciation) grows', 'Balance sheet: cost less provision, ₹1,00,000 − ₹20,000 = ₹80,000', 'Profit is the same under both methods'] },
          { name: 'Disposal of an asset', fig: figDisposal(), f: ['Book value $=$ Cost $-$ Depreciation to the date of sale', 'Sale price $\\lt$ book value: loss'],
            pts: ['Charge depreciation up to the date of sale first', 'Provision method: cost, accumulated depreciation and sale proceeds go to the Asset Disposal Account', '₹1,00,000 − ₹25,000 = ₹75,000; sold for ₹70,000: loss ₹5,000'] },
          { name: 'Provision or reserve?', fig: figPR(), f: ['Provision: a charge against profit', 'Reserve: an appropriation of profit'],
            pts: ['A provision is made even in a year of loss; a reserve only out of profit', 'Provisions: depreciation, doubtful debts, taxation, repairs and renewals, discount on debtors'] },
          { name: 'Types of reserves', fig: figRes(), f: ['Revenue reserve $=$ general $+$ specific'],
            pts: ['Capital reserve: profit on sale of fixed assets, on revaluation, premium on issue of shares; not for distribution', 'Secret reserve: assets understated, for example excess depreciation', 'Reserve fund: a reserve invested outside the business'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['SLM: subtract scrap first, then divide by life; the rate is on cost', 'WDV: never subtract scrap; apply the rate to the opening book value', 'Bought or sold mid-year: multiply by months used $\\div 12$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Applying the WDV rate to the original cost every year (that is SLM)', 'Forgetting depreciation up to the date of sale', 'Debiting the provision for depreciation account with the yearly charge (it is credited)', 'Calling provision for doubtful debts a reserve, or creating a reserve in a year of loss'] },
        { kind: 'key', title: 'Key results', items: ['Cost ₹2,00,000, scrap ₹20,000, 6 years: SLM ₹30,000 a year, rate 15%', 'WDV 20% on ₹2,00,000: ₹40,000, ₹32,000, ₹25,600', 'Change of method is not in the Class 11 syllabus'] }
      ]
    },

    tips: {
      title: 'Depreciation, Provisions and Reserves',
      tagline: 'Spread the cost fairly, and keep a charge apart from a share of profit.',
      about: { text: 'A fixed asset serves for years, so its cost is spread over its useful life as <b>depreciation</b>. The straight line method charges the same amount each year; the written down value method charges a fixed rate on a falling balance. A <b>provision</b> is a charge against profit for a known loss or liability; a <b>reserve</b> is a part of profit kept aside.', fig: figCurve() },
      example: { text: 'A machine costs ₹1,80,000 plus ₹20,000 installation, so its cost is ₹2,00,000. Scrap value ₹20,000, life 6 years. SLM depreciation $= (2{,}00{,}000 - 20{,}000) \\div 6 =$ ₹30,000 a year, a rate of 15% on cost.', fig: figFactors() },
      remember: ['Cost includes every cost to make the asset ready for use', 'Depreciation is always charged to the Profit and Loss Account', 'Provisions reduce net profit; reserves come out of it'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'SLM: same charge every year', how: 'Take scrap value off the cost, divide by the life, and charge that amount every year. The rate is the yearly charge as a percentage of cost.', fig: figSLM(),
          ex: ['$(2{,}00{,}000 - 20{,}000) \\div 6 = 30{,}000$', 'Rate $= 30{,}000 \\div 2{,}00{,}000 \\times 100 = 15\\%$'] },
        { icon: 'graph', col: 'or', title: 'WDV: rate on the reduced balance', how: 'Apply the rate to the book value at the start of each year. Ignore scrap value. Check that total depreciation equals cost less closing value.', fig: figWDV(),
          ex: ['$2{,}00{,}000 \\times 20\\% = 40{,}000$; $1{,}60{,}000 \\times 20\\% = 32{,}000$', 'Total $97{,}600 = 2{,}00{,}000 - 1{,}02{,}400$'] },
        { icon: 'clock', col: 'ok', title: 'Count the months', how: 'In the year of purchase or sale, charge only for the months the asset was held. Under WDV the next year starts from the reduced value.', fig: figPart(),
          ex: ['Bought 1 October, 10% SLM on ₹1,00,000: $10{,}000 \\times 6/12 =$ ₹5,000', 'Sold 30 September: charge 6 months before finding the book value'] },
        { icon: 'book', col: 'teal', title: 'Two ways to record, same profit', how: 'Method 1 credits depreciation to the asset account. Method 2 credits it to a provision for depreciation account and keeps the asset at cost.', fig: figProv(),
          ex: ['Year 2 provision balance: $10{,}000 + 10{,}000 =$ ₹20,000', 'Balance sheet: ₹1,00,000 less ₹20,000 = ₹80,000'] },
        { icon: 'loop', col: 'vio', title: 'Disposal in four entries', how: 'Under the provision method: transfer the cost to the Asset Disposal Account, credit the accumulated depreciation, credit the sale proceeds, and transfer the balance as profit or loss.', fig: figDisposal(),
          ex: ['Depreciation to sale: $10{,}000 + 10{,}000 + 5{,}000 = 25{,}000$', 'Book value $75{,}000$; sold $70{,}000$: loss ₹5,000 to Profit and Loss A/c'] },
        { icon: 'split', col: 'amber', title: 'Charge or share?', how: 'A provision is a charge, made before net profit is found, even in a loss year. A reserve is a share of net profit, made only when there is a profit.', fig: figPR(),
          ex: ['Net profit $= 3{,}00{,}000 - 15{,}000 = 2{,}85{,}000$', 'Reserve $10\\%$ of $2{,}85{,}000 = 28{,}500$; left $2{,}56{,}500$'] },
        { icon: 'scale', col: 'navy', title: 'Rising repairs favour WDV', how: 'Add depreciation and repairs for each year. Under WDV the falling charge offsets rising repairs, so the total stays fairly even.', fig: figRepairs(),
          ex: ['SLM ₹20,000 a year: totals 22,000, 29,000, 36,000', 'WDV 30%: 30,000, 21,000, 14,700, so totals 32,000, 30,000, 30,700'] },
        { icon: 'target', col: 'or', title: 'Depletion counts tonnes', how: 'For a mine or quarry, find the cost per unit of the total reserve and multiply by the units taken out this year. No extraction, no depletion.', fig: figDeplete(),
          ex: ['$50{,}00{,}000 \\div 2{,}00{,}000 =$ ₹25 a tonne', 'Year 2: $40{,}000 \\times 25 =$ ₹10,00,000'] },
        { icon: 'search', col: 'ok', title: 'Name the reserve by its source', how: 'Profit from normal operations gives a revenue reserve. A capital profit, such as profit on sale of a fixed asset, gives a capital reserve. Excess depreciation hides a secret reserve.', fig: figRes(),
          ex: ['Proper depreciation 10% of ₹2,00,000 = ₹20,000; charged 25% = ₹50,000', 'Secret reserve $= 1{,}80{,}000 - 1{,}50{,}000 =$ ₹30,000'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Depreciation schedule', note: 'SLM or WDV over 3 to 6 years', fig: figWDV() },
        { name: 'Ledger with provision', note: 'Asset, provision and disposal accounts', fig: figBS() },
        { name: 'Difference questions', note: 'SLM vs WDV; provision vs reserve', fig: figPR() }
      ] },
      checklist: ['Can you find the cost of an asset, including freight and installation?', 'Can you prepare SLM and WDV schedules, with part-year charges?', 'Can you record depreciation by both methods?', 'Can you find profit or loss on sale through an Asset Disposal Account?', 'Can you give five differences between a provision and a reserve?'],
      motto: 'Spread the cost; charge provisions, share out reserves.'
    },

    map: {
      title: 'Depreciation, Provisions and Reserves',
      theme: 'Spread the cost, guard the profit',
      big: 'A fixed asset loses value as it is used, so its cost is spread over its useful life by SLM or WDV and charged to profit each year. Provisions are further charges for known losses; reserves are profits kept back to make the business stronger.',
      hub: { name: 'Depreciation', fig: figCurve({ w: 220 }), f: ['decline in book value of fixed tangible assets', 'SLM $= \\dfrac{\\text{Cost} - \\text{Scrap}}{\\text{Life}}$', 'WDV $=$ book value $\\times$ rate'] },
      nodes: [
        { name: 'Causes', fig: figCauses(), key: 'wear and tear, expiry, obsolescence, abnormal', note: 'Why assets lose value.' },
        { name: 'Factors', fig: figFactors(), key: 'cost, residual value, useful life', note: 'Depreciable cost = cost − residual value.' },
        { name: 'Straight line method', fig: figSLM(), key: 'same amount each year', note: 'On original cost.' },
        { name: 'Written down value method', fig: figWDV(), key: 'fixed rate on a falling balance', note: 'Never reaches zero.' },
        { name: 'Recording', key: 'asset account or provision account', note: 'Profit is the same either way.' },
        { name: 'Disposal', fig: figDisposal(), key: 'book value vs sale price', note: 'Depreciation to the date of sale first.' },
        { name: 'Provisions', key: 'a charge against profit', note: 'Made even in a loss year.' },
        { name: 'Reserves', fig: figRes(), key: 'an appropriation of profit', note: 'Revenue, capital and secret reserves.' }
      ],
      links: [[0, 1, 'set the size through'], [1, 2, 'spread equally by'], [1, 3, 'spread by a rate in'], [2, 4, 'each year is posted by'], [4, 5, 'on sale leads to'], [6, 7, 'is charged before']],
      flow: { title: 'Solving a depreciation question', steps: ['Find the cost: price plus every cost to make it ready', 'Choose the method: SLM on cost, WDV on book value', 'Count the months in the first and last year', 'Post: Depreciation A/c, then to Profit and Loss A/c', 'On sale: compare book value with the sale price'] },
      numbers: [['$15\\%$', 'SLM rate: ₹30,000 on cost ₹2,00,000'], ['₹97,600', 'WDV 20% over 3 years on ₹2,00,000'], ['₹5,000', 'loss on sale in the disposal example'], ['$4$', 'causes and $4$ factors of depreciation']],
      connect: { before: ['Chapter 3: recording transactions', 'Chapter 6: trial balance'], after: ['Chapter 9: depreciation and provisions as adjustments', 'Class 12: reserves of partnership firms and companies'] }
    }
  };
})();
