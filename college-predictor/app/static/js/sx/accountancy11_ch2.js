/* Accountancy Studio (Class 11), Chapter 2 Theory Base of Accounting: Quick sheet, Tips and tricks and Infographic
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
  // the three fundamental assumptions of AS 1
  function figAssume() {
    var s = '', t = [['Going', 'concern'], ['Consistency', ''], ['Accrual', '']];
    t.forEach(function (q, i) { var x = 4 + i * 66; s += box(x, 14, 62, 40, q[1] ? q : q[0], { s: 9.5, fill: C.ok2, c: C.ok, tc: C.ok }); });
    s += N(102, 70, 'assumed when followed: no note needed', { s: 9, c: C.mut }) + N(102, 84, 'not followed: disclose the fact', { s: 9, c: C.bad });
    return F.svg(204, 94, s, 'the three fundamental accounting assumptions of AS 1: going concern, consistency and accrual; a departure must be disclosed');
  }
  // business entity: owner and business are two persons in the books
  function figEntity() {
    var s = box(2, 34, 52, 34, ['Meena', '(owner)'], { s: 9.5, fill: C.or2, c: C.or, tc: C.ink }) + box(148, 34, 52, 34, ['Meena', 'Traders'], { s: 9.5 });
    s += F.arrow(57, 44, 145, 44, { c: C.ok, w: 1.5, h: 5 }) + N(101, 36, 'capital ₹5,00,000', { s: 8.5, c: C.ok }) + F.arrow(145, 60, 57, 60, { c: C.bad, w: 1.5, h: 5 }) + N(101, 70, 'drawings ₹4,000', { s: 8.5, c: C.bad });
    return F.svg(202, 100, s + N(101, 12, 'two separate persons in the books', { s: 9.5, c: C.mut }) + N(101, 90, 'her home electricity bill is drawings', { s: 8.5 }),
      'Meena brings capital of 5,00,000 rupees into Meena Traders; her home electricity bill of 4,000 rupees paid by the business is drawings, because owner and business are separate');
  }
  // accounting period: rent of 24,000 for January to December 2027 split at 31 March
  function figPeriod() {
    var s = '', i, m = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    for (i = 0; i < 12; i++) s += F.rect(10 + i * 15, 36, 15, 20, { fill: i < 3 ? C.or2 : C.f1, c: i < 3 ? C.or : C.f3, w: 0.8 }) + N(17.5 + i * 15, 46, m[i], { s: 8.5 });
    s += F.line(55, 26, 55, 66, { c: C.bad, w: 1.6 }) + N(55, 18, '31 March 2027', { s: 8.5, c: C.bad, b: 1 });
    s += N(40, 76, 'expense ₹6,000', { s: 8.5, c: C.or, b: 1 }) + N(40, 88, 'of 2026-27', { s: 8.5 }) + N(122, 76, 'prepaid ₹18,000', { s: 8.5, c: C.navy, b: 1 }) + N(122, 88, 'asset, to 2027-28', { s: 8.5 });
    return F.svg(200, 98, s, 'rent of 24,000 rupees paid on 1 January 2027 for the calendar year: 3 months, 6,000 rupees, belong to 2026-27 and 9 months, 18,000 rupees, are prepaid');
  }
  // cost concept: what goes into the cost of land
  function figCost() {
    var s = tab(6, 8, [128, 60], 16, [['Price of land', '10,00,000'], ['Stamp duty, registration', '60,000'], ['Brokerage', '20,000'], ['Cost recorded', '10,80,000']], { al: ['l', 'r'], s: 9, head: false, tot: [3] });
    s += N(70, 84, 'Market value two years later', { s: 9, c: C.mut }) + N(164, 84, '15,00,000', { s: 9, c: C.mut, a: 'middle' }) + F.line(138, 84, 190, 84, { c: C.bad, w: 1.2 });
    return F.svg(200, 96, s, 'land is recorded at its cost of 10,80,000 rupees, including stamp duty, registration and brokerage, not at its later market value of 15,00,000 rupees');
  }
  // revenue recognition: when is it earned?
  function figRevRec() {
    var s = F.line(10, 50, 194, 50, { c: C.mut, w: 1.2 }) + F.line(100, 22, 100, 88, { c: C.bad, w: 1.6 }) + N(100, 12, 'year end 31 March', { s: 8.5, c: C.bad, b: 1 });
    s += N(50, 96, '2026-27', { s: 9, c: C.mut }) + N(150, 96, '2027-28', { s: 9, c: C.mut });
    s += F.dot(64, 36, C.ok, 3.5) + N(64, 26, 'goods delivered', { s: 8.5, c: C.ok }) + F.path('M68 36 Q110 28 150 36', { c: C.mut, w: 1, dash: 1 }) + F.dot(150, 36, C.mut, 3) + N(158, 26, 'cash in May', { s: 8.5, c: C.mut });
    s += F.dot(72, 66, C.mut, 3) + N(52, 76, 'advance in', { s: 8.5, c: C.mut }) + F.path('M76 66 Q110 74 140 66', { c: C.mut, w: 1, dash: 1 }) + F.dot(140, 66, C.ok, 3.5) + N(152, 76, 'goods delivered', { s: 8.5, c: C.ok });
    return F.svg(204, 104, s, 'goods delivered before 31 March are revenue of 2026-27 though cash comes in May; an advance received in March becomes revenue only when goods are delivered in 2027-28');
  }
  // consistency: two depreciation methods give different profits, so keep one
  function figDep() {
    var k = 70 / 15000, y0 = 86, s = F.rect(36, y0 - 10000 * k, 40, 10000 * k, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(118, y0 - 15000 * k, 40, 15000 * k, { fill: C.or2, c: C.or, w: 1.2 });
    s += N(56, y0 - 10000 * k - 8, '10,000', { s: 9, b: 1, c: C.navy }) + N(138, y0 - 15000 * k - 8, '15,000', { s: 9, b: 1, c: C.or }) + F.line(20, y0, 180, y0, { c: C.mut, w: 1 });
    return F.svg(200, 110, s + N(56, y0 + 10, 'SLM 10%', { s: 9 }) + N(138, y0 + 10, 'WDV 15%', { s: 9 }),
      'first-year depreciation on a 1,00,000 rupee machine is 10,000 rupees by the straight line method at 10 percent and 15,000 rupees by the written down value method at 15 percent, drawn to scale');
  }
  // conservatism: stock at the lower of cost and net realisable value
  function figStock() {
    var k = 70 / 120000, y0 = 86, s = F.rect(36, y0 - 120000 * k, 40, 120000 * k, { fill: C.f1, c: C.mut, w: 1.2, dash: 1 }) + F.rect(118, y0 - 105000 * k, 40, 105000 * k, { fill: C.ok2, c: C.ok, w: 1.4 });
    s += N(56, y0 - 120000 * k - 8, '1,20,000', { s: 9, c: C.mut }) + N(138, y0 - 105000 * k - 8, '1,05,000', { s: 9, b: 1, c: C.ok }) + F.line(20, y0, 180, y0, { c: C.mut, w: 1 });
    return F.svg(200, 110, s + N(56, y0 + 10, 'cost ₹120 × 1,000', { s: 8.5 }) + N(138, y0 + 10, 'NRV ₹105 × 1,000', { s: 8.5, c: C.ok }),
      '1,000 units costing 120 rupees each with a net realisable value of 105 rupees each are shown at the lower figure, 1,05,000 rupees, drawn to scale');
  }
  // double entry: debits balance credits
  function figBalance() {
    var s = F.poly([[100, 30], [92, 92], [108, 92]], { fill: C.f2 }) + F.line(30, 30, 170, 30, { c: C.navy, w: 2.2 }) + F.dot(100, 30, C.or, 3.5);
    s += F.line(40, 30, 28, 58, { c: C.mut, w: 1 }) + F.line(40, 30, 52, 58, { c: C.mut, w: 1 }) + F.line(160, 30, 148, 58, { c: C.mut, w: 1 }) + F.line(160, 30, 172, 58, { c: C.mut, w: 1 });
    s += F.rect(18, 58, 44, 16, { fill: C.ok2, c: C.ok, r: 3, w: 1.2 }) + T(40, 66.5, 'Debit', { s: 9.5, c: C.ok }) + F.rect(138, 58, 44, 16, { fill: C.or2, c: C.or, r: 3, w: 1.2 }) + T(160, 66.5, 'Credit', { s: 9.5, c: C.or });
    s += N(40, 86, '₹5,00,000', { s: 9 }) + N(160, 86, '₹5,00,000', { s: 9 }) + N(100, 12, 'every debit has an equal credit', { s: 9.5, c: C.mut });
    return F.svg(200, 98, s + F.line(80, 92, 120, 92, { c: C.navy, w: 1.6 }), 'a balance with debit on one pan and an equal credit on the other: in double entry every debit has an equal credit');
  }
  // cash basis against accrual basis, first year of Meena Traders
  function figBasis() {
    var s = tab(4, 6, [80, 56, 56], 16, [['', 'Cash', 'Accrual'], ['Revenue', '5,30,000', '6,00,000'], ['Expenses', '(3,20,000)', '(4,00,000)'], ['Profit', '2,10,000', '2,00,000']], { al: ['l', 'r', 'r'], s: 9, tot: [3] });
    s += N(100, 82, 'cash: what was received or paid', { s: 8.5, c: C.mut }) + N(100, 94, 'accrual: what belongs to the year', { s: 8.5, c: C.ok, b: 1 });
    return F.svg(200, 102, s, 'first-year profit of Meena Traders: 2,10,000 rupees on the cash basis and 2,00,000 rupees on the accrual basis');
  }
  // which standards apply
  function figStd() {
    var s = box(54, 4, 92, 18, 'A company?', { s: 9.5 }) + F.arrow(80, 22, 40, 36, { c: C.mut, w: 1.2, h: 4.5 }) + F.arrow(120, 22, 150, 36, { c: C.mut, w: 1.2, h: 4.5 });
    s += N(52, 26, 'no', { s: 8.5, c: C.mut }) + N(148, 26, 'yes', { s: 8.5, c: C.mut }) + box(4, 38, 72, 30, ['AS', 'of the ICAI'], { s: 9, fill: '#ffffff' });
    s += box(96, 38, 100, 30, ['listed, or net worth', '₹250 crore or more?'], { s: 8.5, b: 0, fill: '#ffffff' }) + F.arrow(122, 68, 110, 82, { c: C.mut, w: 1.2, h: 4.5 }) + F.arrow(170, 68, 178, 82, { c: C.mut, w: 1.2, h: 4.5 });
    s += box(84, 84, 56, 18, 'Ind AS', { s: 9.5, fill: C.ok2, c: C.ok, tc: C.ok }) + box(146, 84, 50, 18, 'AS', { s: 9.5 }) + N(100, 76, 'yes', { s: 8.5, c: C.mut }) + N(186, 77, 'no', { s: 8.5, c: C.mut });
    return F.svg(200, 106, s, 'a non-company follows the Accounting Standards of the ICAI; a company that is listed or has a net worth of 250 crore rupees or more follows Ind AS, other companies follow the notified AS');
  }
  // GST: same state against another state, taxable value 27,000 at 18%
  function figGST() {
    var s = tab(4, 6, [76, 58, 58], 15, [['', 'Same state', 'Other state'], ['Taxable value', '27,000', '27,000'], ['CGST 9%', '2,430', '−'], ['SGST 9%', '2,430', '−'], ['IGST 18%', '−', '4,860'], ['Invoice total', '31,860', '31,860']], { al: ['l', 'r', 'r'], s: 8.5, tot: [5] });
    return F.svg(200, 100, s, 'on a taxable value of 27,000 rupees at 18 percent: within the state CGST 2,430 plus SGST 2,430; to another state IGST 4,860; the invoice total is 31,860 rupees either way');
  }
  // GST input tax credit along the chain
  function figITC() {
    var st = [['Maker', '1,00,000', '18,000'], ['Wholesaler', '1,20,000', '3,600'], ['Retailer', '1,30,000', '1,800']], s = '';
    st.forEach(function (q, i) { var x = 4 + i * 68; s += box(x, 14, 58, 18, q[0], { s: 8.5 }) + N(x + 29, 44, 'sells ' + q[1], { s: 8 }) + N(x + 29, 57, 'pays ' + q[2], { s: 8.5, c: C.or, b: 1 }); if (i < 2) s += F.arrow(x + 59, 23, x + 67, 23, { c: C.or, w: 1.3, h: 4 }); });
    return F.svg(208, 88, s + N(104, 76, 'total ₹23,400 = 18% of ₹1,30,000', { s: 9, c: C.ok, b: 1 }),
      'with input tax credit each stage pays GST only on its value added: 18,000, 3,600 and 1,800 rupees, in all 23,400 rupees, 18 percent of the final price');
  }
  // the hub: the house of GAAP
  function figHouse() {
    var s = F.poly([[120, 4], [8, 38], [232, 38]], { fill: C.or2, c: C.or }) + T(120, 24, 'GAAP', { s: 12, c: C.or }) + N(120, 34, 'uniform, reliable, comparable', { s: 8, c: C.ink });
    var P = [['Recording', ['business entity', 'money measurement', 'cost', 'dual aspect']], ['Timing', ['going concern', 'accounting period', 'revenue recognition', 'matching']], ['Reporting', ['full disclosure', 'consistency', 'conservatism', 'materiality', 'objectivity']]];
    P.forEach(function (p, i) { var x = 4 + i * 78; s += F.rect(x, 42, 76, 80, { fill: C.f1, c: C.navy, r: 3, w: 1.2 }) + T(x + 38, 52, p[0], { s: 9, c: C.navy });
      p[1].forEach(function (t, j) { s += N(x + 38, 64 + j * 12, t, { s: 7.5 }); }); });
    s += F.rect(4, 126, 232, 26, { fill: C.ok2, c: C.ok, r: 3, w: 1.2 }) + T(120, 134, 'Fundamental assumptions (AS 1)', { s: 8.5, c: C.ok }) + N(120, 146, 'going concern · consistency · accrual', { s: 8 });
    return F.svg(240, 156, s, 'a house: GAAP as the roof, the thirteen basic concepts as three pillars for recording, timing and reporting, standing on the three fundamental assumptions');
  }

  window.SX = {
    studio: 'accountancy11', id: 'ch2',

    sheet: {
      title: 'Theory Base of Accounting',
      sub: 'GAAP, the basic accounting concepts, systems and bases of accounting, Accounting Standards and GST, on one page.',
      parts: [
        { name: 'GAAP and the basic concepts', panels: [
          { name: 'GAAP and the fundamental assumptions', fig: figAssume(), f: ['GAAP: common rules for recording and reporting'],
            pts: ['They make accounts uniform, reliable and comparable', 'AS 1 treats going concern, consistency and accrual as assumed; a departure must be disclosed'] },
          { name: 'Business entity and money measurement', fig: figEntity(), f: ['Capital is a liability of the business to the owner'],
            pts: ['Owner’s personal expense paid by the business is drawings', 'Only what can be expressed in money is recorded', 'Limitation: ignores non-money facts and changes in the value of money'] },
          { name: 'Going concern and accounting period', fig: figPeriod(), f: ['Accounting year in India: 1 April to 31 March'],
            pts: ['Going concern: assets at cost less depreciation, not at resale value', 'Machine ₹2,00,000, life 5 years: shown at ₹1,60,000 after one year, not at its resale value of ₹1,20,000', 'Expense of a period is what relates to it, not what is paid in it'] },
          { name: 'Cost and dual aspect', fig: figCost(), f: ['Cost = Price + all costs to bring the asset into use', 'Assets = Liabilities + Capital'],
            pts: ['Assets stay at cost (less depreciation), not market value', 'Dual aspect: every transaction has two equal sides'] },
          { name: 'Revenue recognition and matching', fig: figRevRec(), f: ['Profit = Revenue of the period − Expenses of the same period'],
            pts: ['Revenue is recognised when earned (goods delivered or service rendered), not when cash comes', 'An advance from a customer is a liability until delivery', 'Outstanding expense: add to the year; prepaid expense: deduct'] },
          { name: 'Full disclosure and consistency', fig: figDep(),
            pts: ['Disclose every material fact, in the statements or the notes', 'Follow the same methods every year so results compare', 'A change is allowed for a good reason, with its effect disclosed'] },
          { name: 'Conservatism, materiality, objectivity', fig: figStock(), f: ['Closing stock = lower of cost and net realisable value'],
            pts: ['Conservatism: provide for all likely losses, do not record expected profits', 'Materiality: record or show separately what would change a user’s decision', 'Objectivity: back every entry with evidence such as invoices and vouchers'] }
        ] },
        { name: 'Systems, bases, standards and GST', panels: [
          { name: 'Double entry and single entry', fig: figBalance(), f: ['Total debits = Total credits'],
            pts: ['Double entry records both aspects; the trial balance checks the arithmetic', 'Single entry is incomplete: mainly cash and personal accounts', 'Companies must use double entry and the accrual basis (Companies Act, 2013)'] },
          { name: 'Cash basis and accrual basis', fig: figBasis(), f: ['Cash basis: cash received − cash paid', 'Accrual basis: revenue earned − expenses incurred'],
            pts: ['Accrual gives the true profit of a period', 'Cash basis is simple but profit can be moved by delaying payments'] },
          { name: 'Accounting Standards and Ind AS', fig: figStd(), f: ['AS 1 policies · AS 2 inventories · AS 9 revenue · AS 10 property, plant and equipment'],
            pts: ['AS are issued by the ICAI; for companies they are notified by the Central Government', 'Ind AS are converged with IFRS and apply to listed and larger companies', 'Standards bring uniformity and help comparison'] },
          { name: 'GST: CGST, SGST and IGST', fig: figGST(), f: ['Same state: CGST + SGST, each half the rate', 'Another state: IGST at the full rate'],
            pts: ['GST is charged on the value after trade discount', 'GSTIN: a 15-character number with the state code and the PAN', 'Current rates from 22 Sept 2025: 5% and 18%, and 40% on luxury and sin goods; 12% and 28% were removed. In an exam, use the rate the question gives'] },
          { name: 'GST: input tax credit', fig: figITC(), f: ['GST paid = Output tax − Input tax credit'],
            pts: ['Characteristics: destination based, dual, one tax on goods and services, input tax credit, online compliance', 'Advantages: no tax on tax, one national market, less evasion, simpler returns'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Owner’s personal item paid from the business: drawings (entity)', 'Asset value in the books: cost less depreciation (cost and going concern)', 'Stock: lower of cost and NRV (conservatism)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Showing assets at market value', 'Treating an advance from a customer as revenue', 'Charging CGST and SGST on a sale to another state'] },
        { kind: 'key', title: 'Numbers to know', items: ['13 basic concepts in NCERT', '3 fundamental assumptions in AS 1', 'GSTIN has 15 characters'] }
      ]
    },

    tips: {
      title: 'Theory Base of Accounting',
      tagline: 'Name the concept, then apply it to the figure.',
      about: { text: '<b>Generally Accepted Accounting Principles</b> are the common rules that make accounts uniform and comparable. NCERT explains them as 13 basic concepts, from business entity to objectivity. The chapter adds the double entry system, the cash and accrual bases, the Accounting Standards (AS and Ind AS) and the features of GST.', fig: figHouse() },
      example: { text: 'Meena Traders’ first year: sales ₹6,00,000, 80% collected; ₹50,000 advance for next year’s goods; expenses ₹4,00,000, 75% paid; ₹20,000 rent prepaid. Cash basis: 4,80,000 + 50,000 − 3,00,000 − 20,000 = ₹2,10,000. Accrual basis: 6,00,000 − 4,00,000 = <b>₹2,00,000</b>.', fig: figBasis() },
      remember: ['Every concept question needs the concept’s name and its effect on the figure', 'Revenue when earned, expense when incurred: that is accrual', 'Disclose any departure from going concern, consistency or accrual'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Owner and business are two people', how: 'Under the business entity concept, anything paid for the owner’s private use is drawings, never an expense of the business.', fig: figEntity(),
          ex: ['Meena’s home electricity bill ₹4,000 paid from shop cash', 'Drawings A/c Dr ₹4,000, To Cash A/c ₹4,000 (Chapter 3)'] },
        { icon: 'ruler', col: 'or', title: 'Cost means every rupee to bring it into use', how: 'Add freight, installation, stamp duty, registration and brokerage to the price. Later rises in market value are ignored.', fig: figCost(),
          ex: ['Land ₹10,00,000 + stamp duty and registration ₹60,000 + brokerage ₹20,000', 'Recorded at ₹10,80,000, even when worth ₹15,00,000'] },
        { icon: 'clock', col: 'ok', title: 'Going concern keeps cost less depreciation', how: 'A business that will go on is not valued at what its assets would fetch today. Spread the cost over the useful life.', fig: figPeriod(),
          ex: ['Machine ₹2,00,000, life 5 years, no scrap', 'After one year: 2,00,000 − 40,000 = ₹1,60,000, not the resale value of ₹1,20,000'] },
        { icon: 'target', col: 'teal', title: 'Revenue is earned on delivery', how: 'Look for when the goods were delivered or the service done. The date of cash does not matter.', fig: figRevRec(),
          ex: ['Goods delivered 25 March 2027, paid in May: revenue of 2026-27', 'Advance of ₹15,000 on 28 March 2027 for April delivery: a liability on 31 March'] },
        { icon: 'scale', col: 'vio', title: 'Match expenses to the months', how: 'Divide by the months covered and count the months inside the year. The rest is prepaid or outstanding.', fig: figPeriod(),
          ex: ['Rent ₹24,000 paid 1 January 2027 for the calendar year 2027', '24,000 ÷ 12 × 3 = ₹6,000 expense of 2026-27; ₹18,000 prepaid'] },
        { icon: 'search', col: 'amber', title: 'Lower of cost and NRV', how: 'Conservatism shows closing stock at the lower figure: a fall in value is recognised now, a rise is not.', fig: figStock(),
          ex: ['1,000 units at cost ₹120, NRV ₹105: stock ₹1,05,000', 'If NRV were ₹140: stock stays at cost, ₹1,20,000'] },
        { icon: 'loop', col: 'navy', title: 'Reconcile cash and accrual profit', how: 'Start from cash profit. Add revenue not yet received and prepaid expenses; deduct advances received and outstanding expenses.', fig: figBasis(),
          ex: ['2,10,000 + 1,20,000 − 50,000 − 1,00,000 + 20,000', '= ₹2,00,000, the accrual profit'] },
        { icon: 'globe', col: 'or', title: 'Same state or another state', how: 'Compare the seller’s state with the place of supply. Same state: split the rate into CGST and SGST. Different states: IGST at the full rate.', fig: figGST(),
          ex: ['20 units × ₹1,500 less 10% trade discount = ₹27,000 taxable', 'Pune to Nagpur: CGST ₹2,430 + SGST ₹2,430. Pune to Indore: IGST ₹4,860'] },
        { icon: 'layers', col: 'ok', title: 'Input tax credit stops tax on tax', how: 'Each dealer pays output tax minus the tax already paid on its purchases. The total equals the rate on the final price.', fig: figITC(),
          ex: ['Sales 1,00,000, 1,20,000, 1,30,000 at 18% (example rate)', 'GST paid 18,000 + 3,600 + 1,800 = ₹23,400 = 18% of 1,30,000'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Name the concept', note: 'One line: the concept and why', fig: figEntity() },
        { name: 'Cash or accrual profit', note: 'Work both, then reconcile', fig: figBasis() },
        { name: 'Work the GST invoice', note: 'Trade discount first, then the split', fig: figGST() }
      ] },
      checklist: ['Can you explain the 13 basic concepts with an example each?', 'Can you name the three fundamental assumptions of AS 1?', 'Can you find profit on the cash and accrual bases?', 'Can you say who follows Ind AS and who follows AS?', 'Can you split GST into CGST and SGST, or IGST, for a given invoice?'],
      motto: 'Same rules, comparable accounts.'
    },

    map: {
      title: 'Theory Base of Accounting',
      theme: 'Common rules make accounts comparable',
      big: 'Accounts can be trusted and compared only if everyone follows the same rules. GAAP gives those rules as basic concepts; the double entry system and the accrual basis put them to work; Accounting Standards and Ind AS make them binding; GST adds the tax rules every invoice follows.',
      hub: { name: 'GAAP', fig: figHouse(), f: ['13 basic concepts', 'Going concern, consistency, accrual', 'Assets = Liabilities + Capital'] },
      nodes: [
        { name: 'Entity and money measurement', fig: figEntity(), key: 'Business apart from owner; record only money items', note: 'Owner’s private bills are drawings.' },
        { name: 'Going concern and period', fig: figPeriod(), key: 'Business goes on; profit measured year by year', note: 'Assets at cost less depreciation.' },
        { name: 'Cost and dual aspect', fig: figCost(), key: 'Cost = price + costs to bring into use', note: 'Every debit has an equal credit.' },
        { name: 'Revenue and matching', fig: figRevRec(), key: 'Revenue when earned; expenses of the same period', note: 'The heart of accrual accounting.' },
        { name: 'Disclosure and consistency', key: 'Disclose material facts; same methods every year', note: 'Makes years comparable.' },
        { name: 'Conservatism, materiality, objectivity', fig: figStock(), key: 'Stock at lower of cost and NRV', note: 'Provide for losses, not for expected profits.' },
        { name: 'Systems and bases', fig: figBasis(), key: 'Double entry; accrual basis', note: 'Required for companies.' },
        { name: 'Standards and GST', fig: figGST(), key: 'AS, Ind AS; CGST + SGST or IGST', note: 'Rules made binding, tax applied on each invoice.' }
      ],
      links: [[0, 2, 'measured in money, recorded at'], [1, 3, 'cutting life into years needs'], [3, 6, 'is applied through the'], [4, 7, 'is required by'], [5, 4, 'losses provided are shown under'], [2, 6, 'dual aspect is the base of the']],
      flow: { title: 'How to answer a concept question', steps: ['Read what the business did', 'Find the rule it follows or breaks', 'Name the concept', 'State the correct treatment', 'Show the effect on profit or the balance sheet'] },
      numbers: [['13', 'basic accounting concepts'], ['3', 'fundamental assumptions (AS 1)'], ['₹250 crore', 'net worth for Ind AS (unlisted companies)'], ['15', 'characters in a GSTIN']],
      connect: { before: ['Chapter 1: basic accounting terms'], after: ['Chapter 3: accounting equation and journal', 'Chapter 7: depreciation and provisions'] }
    }
  };
})();
