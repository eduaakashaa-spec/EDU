/* Accountancy Studio (Class 11) · Chapter 2 · Theory Base of Accounting (members).
   Topics, formats and rules, six practice labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 1 Theoretical Framework, 12 marks of 80 with Chapter 1): fundamental accounting
   assumptions and GAAP, the basic accounting concepts (business entity, money measurement, going concern, accounting period, cost, dual aspect,
   revenue recognition, matching, full disclosure, consistency, conservatism, materiality, objectivity), system of accounting, cash and accrual basis,
   Accounting Standards and Ind AS and their applicability, and GST: characteristics and advantages. GST rates follow GST 2.0 (5% and 18% from 22 Sept 2025, 40% on luxury and sin goods); the NCERT book shows older example rates.
   Journal entries appear only as a "looking ahead" to Chapters 3 and 4. Names and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* Indian digit grouping: 125000 -> 1,25,000; keeps paise only when there are any */
  function grp(n) {
    n = +n; if (!isFinite(n)) n = 0;
    var neg = n < 0, r = Math.round(Math.abs(n) * 100) / 100, s = r % 1 ? r.toFixed(2) : String(r), p = s.split('.'), x = p[0], l3 = x.slice(-3), rest = x.slice(0, -3);
    if (rest) l3 = ',' + l3;
    return (neg ? '−' : '') + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + l3 + (p[1] ? '.' + p[1] : '');
  }
  function inr(n) { n = +n || 0; return (n < 0 ? '−' : '') + '₹' + grp(Math.abs(n)); }
  (function () { if ($('#ac-style')) return; var st = document.createElement('style'); st.id = 'ac-style'; st.textContent = '#oc .ac-t td.r,#oc .ac-t th.r{text-align:right;white-space:nowrap}#oc .ac-t tr.c td{border-top:0}#oc .ac-t tr.tot td{font-weight:700;border-top:2px solid var(--navy)}#oc .ac-t td.in{padding-left:30px}#oc .ac-t .nar{font-style:italic;color:var(--mut)}#oc .ac-t td.nw{white-space:nowrap}#oc .ac-j{min-width:540px}#oc .ac-j td:nth-child(2){min-width:230px}#oc .ac-w{min-width:580px}'; document.head.appendChild(st); })();
  /* a plain table: head = labels, rows = arrays of cells (HTML), right = indexes of amount columns, tot = index of a total row */
  function tb(head, rows, right, tot) {
    right = right || [];
    return '<div class="oc-scroll"><table class="oc-tbl ac-t' + (head.length >= 4 ? ' ac-w' : '') + '"><tr>' + head.map(function (h, i) { return '<th' + (right.indexOf(i) > -1 ? ' class="r"' : '') + '>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r, j) { return '<tr' + (tot === j || (tot && tot.indexOf && tot.indexOf(j) > -1) ? ' class="tot"' : '') + '>' + r.map(function (c, i) { return '<td' + (right.indexOf(i) > -1 ? ' class="r"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  /* journal: entries [{d, dr:[[account, amount]], cr:[[account, amount]], n: narration}] */
  function jt(E) {
    var h = '<div class="oc-scroll"><table class="oc-tbl ac-t ac-j"><tr><th>Date</th><th>Particulars</th><th>L.F.</th><th class="r">Dr (₹)</th><th class="r">Cr (₹)</th></tr>';
    E.forEach(function (e) {
      e.dr.forEach(function (x, i) { h += '<tr' + (i ? ' class="c"' : '') + '><td class="nw">' + (i ? '' : esc(e.d || '')) + '</td><td>' + esc(x[0]) + ' <span style="float:right;padding-left:10px">Dr</span></td><td></td><td class="r">' + grp(x[1]) + '</td><td></td></tr>'; });
      e.cr.forEach(function (x) { h += '<tr class="c"><td></td><td class="in">To ' + esc(x[0]) + '</td><td></td><td></td><td class="r">' + grp(x[1]) + '</td></tr>'; });
      if (e.n) h += '<tr class="c"><td></td><td class="in nar">(' + esc(e.n) + ')</td><td></td><td></td><td></td></tr>';
    });
    return h + '</table></div>';
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'gaap', icon: '📜', name: 'GAAP and the fundamental accounting assumptions',
      idea: 'If every accountant followed private rules, no two sets of accounts could be compared. Generally Accepted Accounting Principles (GAAP) are the rules and guidelines, accepted by the profession and backed by law, that accountants follow in recording and reporting. They come from experience, from the Companies Act and from bodies such as the Institute of Chartered Accountants of India (ICAI). Books use the words concepts, conventions, principles and assumptions in slightly different ways; CBSE groups them as basic accounting concepts. Three of them are so basic that AS 1 (Disclosure of Accounting Policies) calls them the fundamental accounting assumptions: going concern, consistency and accrual. They are taken for granted: if they are followed nothing needs to be said, but if any one is not followed, the fact must be disclosed.',
      f: [['GAAP', 'common rules for recording and reporting, so that accounts are uniform, reliable and comparable'],
        ['Going concern (fundamental assumption)', 'the business will continue for the foreseeable future'],
        ['Consistency (fundamental assumption)', 'the same accounting policies are followed from year to year'],
        ['Accrual (fundamental assumption)', 'revenue and expenses are recorded when earned or incurred, not when cash moves'],
        ['Disclosure rule of AS 1', 'followed: no disclosure needed; not followed: disclose the fact']],
      ex: [{ q: 'Why are Generally Accepted Accounting Principles needed? Give two reasons with an example. (3 marks)',
        a: '<ol class="oc-list" style="padding-left:20px"><li><b>Uniformity and comparability:</b> if Meena Traders values stock at cost and Arjun Stores at selling price, their profits cannot be compared. GAAP makes both follow one rule.</li><li><b>Reliability:</b> users trust accounts prepared on accepted rules, not on the accountant’s personal choice.</li><li><b>Basis for law and standards:</b> the Companies Act and Accounting Standards are built on these principles.</li></ol><p class="oc-small">Any two, each with its line, for full marks.</p>' },
        { q: 'Which are the fundamental accounting assumptions, and what must a firm do if it does not follow one of them?',
          a: tb(['Assumption', 'Meaning', 'If not followed'], [['Going concern', 'the business will continue in the foreseeable future', 'disclose the fact (assets may then be shown at realisable value)'], ['Consistency', 'the same policies every year', 'disclose the change and its effect'], ['Accrual', 'record revenue and expenses when earned or incurred', 'disclose the fact']]) }],
      rules: [['GAAP are not laws of nature; they change with time and need', 'They are man-made and are revised as business and law change.'],
        ['Fundamental assumptions need no disclosure when they are followed', 'Only a departure from them is disclosed.'],
        ['Books differ on the words concept, convention and principle', 'In the exam use the CBSE list of basic accounting concepts and you will not go wrong.']],
      hooks: [['“G C A”', 'Going concern, Consistency, Accrual: the three fundamental assumptions of AS 1.'], ['“GAAP closes the gap”', 'Common rules close the gap between different accountants’ methods.']],
      mist: ['Listing all twelve concepts as fundamental assumptions.', 'Saying a firm must disclose that it follows going concern.', 'Writing GAAP as a law passed by Parliament.'],
      board: 'MCQ on the three fundamental assumptions; 3-mark question on the need for GAAP; assertion-reason on disclosure under AS 1.', lab: 'concept' },

    { id: 'entity', icon: '🏪', name: 'Business entity and money measurement',
      idea: 'Business entity concept: the business is a separate entity from its owner. The books are kept from the point of view of the business, so the owner is treated like an outsider: capital he brings in is a liability of the business towards him, and anything he takes for personal use is drawings. His private house and personal expenses are not recorded. This is true in accounting even for a sole proprietorship, where the law does not separate owner and business. Money measurement concept: only transactions and events that can be measured in money are recorded, in one common unit (₹ in India). Quantities (kg of rice, number of chairs) are converted into money. Skill of staff, a strike or a dispute between managers are not recorded. The concept also assumes the value of money is stable, which is one reason accounts ignore inflation.',
      f: [['Owner brings capital', 'Cash A/c Dr, To Capital A/c: the business owes the owner'],
        ['Owner takes cash or goods for personal use', 'Drawings A/c Dr, not an expense'],
        ['Owner’s personal expense paid by the business', 'drawings, not an expense of the business'],
        ['Money measurement', 'record only what can be expressed in ₹; convert quantities into money'],
        ['Limitation', 'ignores non-money facts and changes in the value of money']],
      ex: [{ q: 'Meena started Meena Traders with ₹5,00,000 in cash. Later she paid her household electricity bill of ₹4,000 from business cash. Show how the business records these (looking ahead to Chapter 3) and name the concept.',
        a: jt([{ d: '2026 Apr 1', dr: [['Cash A/c', 500000]], cr: [['Capital A/c', 500000]], n: 'Being business started with cash' }, { d: '2026 Apr 20', dr: [['Drawings A/c', 4000]], cr: [['Cash A/c', 4000]], n: 'Being household electricity bill paid from business cash' }]) +
          '<p style="margin-top:8px"><b>Business entity concept:</b> capital is a liability of the business towards Meena, and her household bill is drawings, not an expense of the business.</p>' },
        { q: 'Which of these will Arjun Stores record? (a) 50 kg of rice bought at ₹60 a kg. (b) The new cashier is very fast. (c) Prices in general rose by 6% this year.',
          a: '<p>(a) is recorded as purchases of ₹3,000 (50 × 60): the quantity is turned into money. (b) cannot be measured in money: not recorded. (c) is ignored by the books, which assume the value of money is stable: a limitation of the money measurement concept.</p>' }],
      rules: [['The owner and the business are two different persons in accounting', 'In law a sole proprietor and the business are one: the proprietor’s liability is unlimited. The concept is an accounting rule only.'],
        ['Only money measurable items are recorded', 'Important non-money facts may be given in notes (full disclosure).'],
        ['A transaction between the owner and the business is recorded', 'Capital introduced and drawings are both business transactions because the business is separate.']],
      hooks: [['“Meena the person, Meena Traders the business”', 'Two different parties in the books.'], ['“If it has no ₹, it has no entry”', 'Money measurement.']],
      mist: ['Treating the owner’s personal bills as business expenses.', 'Saying capital is an asset of the business.', 'Recording the skill of staff or a strike in the books.'],
      board: 'Identify the concept from a situation (MCQ, 1 mark); explain business entity with the capital and drawings example (3 marks).', lab: 'concept' },

    { id: 'going', icon: '🔄', name: 'Going concern and accounting period',
      idea: 'Going concern concept: the business is assumed to continue for a long time, with no intention or need to close. That is why non-current assets are shown at cost less depreciation (their value in use), not at what they would fetch in a closing-down sale; why prepaid expenses are carried forward as assets; and why liabilities are split into current and non-current. If the business is about to close, the assumption fails and assets are shown at realisable value. Accounting period concept: the life of the business is divided into equal periods, usually a year, so that profit can be measured and the position shown regularly for decisions, tax and law. In India the financial year runs from 1 April to 31 March. The period concept is why we need adjustments for outstanding and prepaid items at the year end.',
      f: [['Going concern', 'assets at cost less depreciation; prepaid items carried forward'],
        ['If going concern fails', 'assets shown at realisable value; disclose under AS 1'],
        ['Accounting period', 'usually 12 months; 1 April to 31 March in India (Income Tax Act and Companies Act)'],
        ['Expense of a period = amount that relates to the period', 'not the amount paid in it']],
      ex: [{ q: 'Arjun Stores bought a machine for ₹2,00,000 on 1 April 2026 with a life of 5 years and no scrap value. Its resale value on 31 March 2027 is ₹1,20,000. At what amount is it shown, and why?',
        a: tb(['Working', '₹'], [['Cost', grp(200000)], ['Less: depreciation for one year (2,00,000 ÷ 5)', '(' + grp(40000) + ')'], ['Shown in the balance sheet', grp(160000)]], [1], 2) + '<p style="margin-top:8px">Not at ₹1,20,000. The business will go on using the machine (going concern), so its cost is spread over its life; the resale value matters only if the business were closing.</p>' },
        { q: 'On 1 January 2027 Meena Traders paid rent of ₹24,000 for the twelve months to 31 December 2027. How much is the expense of 2026-27?',
          a: '<p>Rent per month = 24,000 ÷ 12 = ₹2,000. Months in 2026-27: January, February, March = 3. <b>Expense of 2026-27 = ₹6,000.</b> The other ₹18,000 is prepaid rent, a current asset carried to 2027-28. Accounting period and going concern together.</p>' }],
      rules: [['Going concern is assumed unless there is evidence the business will close', 'A firm under liquidation does not follow it, and must say so.'],
        ['The accounting period is normally one year', 'Interim reports may be quarterly or half-yearly; the first period of a new business may be shorter.'],
        ['Profit for a period is only an estimate', 'Depreciation and provisions depend on judgement, because life is cut into periods.']],
      hooks: [['“The show must go on”', 'Going concern: assets valued for use, not for a closing sale.'], ['“April to March”', 'The Indian financial year.']],
      mist: ['Showing a machine at its resale value in a running business.', 'Charging the whole rent paid in a year as the expense of that year.', 'Thinking going concern means the business will never close.'],
      board: 'Assertion-reason on why fixed assets are shown at cost less depreciation; MCQ on the concept behind prepaid expenses; 3-mark explanation of the accounting period.', lab: 'concept' },

    { id: 'cost', icon: '🏷️', name: 'Cost concept and dual aspect concept',
      idea: 'Cost (historical cost) concept: an asset is recorded at the price paid to acquire it, including all costs to bring it into use (transport, installation, registration, brokerage). Later it is shown at that cost less depreciation, not at its market value. Cost is objective because it is backed by a bill, but it ignores price changes. Dual aspect concept: every transaction has two equal and opposite effects, a giving and a receiving. Buying furniture for cash raises furniture and lowers cash. This is the base of the double entry system and of the accounting equation: Assets = Liabilities + Capital, which holds after every transaction.',
      f: [['Cost of an asset = Purchase price + all expenses to bring it into use', 'freight, installation, stamp duty, registration, brokerage'],
        ['Shown later at cost − depreciation', 'not at market value, even if the market value is higher'],
        ['Assets = Liabilities + Capital', 'the accounting equation; true after every transaction'],
        ['Every debit has an equal credit', 'dual aspect in the double entry system']],
      ex: [{ q: 'Meena Traders bought land for ₹10,00,000, paying stamp duty and registration of ₹60,000 and brokerage of ₹20,000. Two years later the land is worth ₹15,00,000. At what amount is it recorded and shown?',
        a: tb(['Working', '₹'], [['Price of land', grp(1000000)], ['Add: stamp duty and registration', grp(60000)], ['Add: brokerage', grp(20000)], ['Cost recorded and shown', grp(1080000)]], [1], 3) + '<p style="margin-top:8px">The land stays at ₹10,80,000 (land is not depreciated). The rise to ₹15,00,000 is not recorded: <b>cost concept</b>.</p>' },
        { q: 'Show the dual effect of three transactions of Arjun Stores on the accounting equation: (1) started with cash ₹3,00,000; (2) bought goods on credit ₹50,000; (3) bought furniture for cash ₹20,000.',
          a: tb(['Transaction', 'Cash', 'Stock', 'Furniture', '=', 'Creditors', 'Capital'], [['(1)', '+' + grp(300000), '', '', '', '', '+' + grp(300000)], ['(2)', '', '+' + grp(50000), '', '', '+' + grp(50000), ''], ['(3)', '−' + grp(20000), '', '+' + grp(20000), '', '', ''], ['Balance', grp(280000), grp(50000), grp(20000), '=', grp(50000), grp(300000)]], [1, 2, 3, 5, 6], 3) +
            '<p style="margin-top:8px">Assets 2,80,000 + 50,000 + 20,000 = ₹3,50,000 = Liabilities 50,000 + Capital 3,00,000. Each transaction had two effects, so the equation still holds.</p>' }],
      rules: [['Assets are recorded at cost, not at market value', 'Closing stock is the exception: it is shown at cost or net realisable value, whichever is lower (conservatism).'],
        ['All costs to make an asset ready for use are part of its cost', 'Running costs after it is in use (repairs, fuel) are revenue expenses.'],
        ['Every transaction has two effects', 'The two effects can be on the same side: buying furniture for cash changes two assets.']],
      hooks: [['“Cost is what you paid, not what it is worth”', 'Historical cost.'], ['“Give and take, always equal”', 'Dual aspect: the giving side equals the receiving side.']],
      mist: ['Revaluing land at market price in the books.', 'Leaving installation or registration out of the cost of an asset.', 'Thinking dual aspect means one asset and one liability every time.'],
      board: 'Calculate the cost of an asset (MCQ or 3 marks); show the effect of transactions on the accounting equation; name the concept behind A = L + C.', lab: 'dual' },

    { id: 'revrec', icon: '🧾', name: 'Revenue recognition (realisation) and matching',
      idea: 'Revenue recognition concept: revenue is recorded in the period in which it is earned, that is, when the goods are delivered or the service is rendered and the right to receive payment arises, not when the order is received and not only when cash is received. Cash received in advance for goods not yet supplied is not revenue: it is a liability (advance from customers). Matching concept: the expenses of a period are matched with the revenue of the same period to find the true profit. So expenses incurred but unpaid (outstanding) are charged, expenses paid in advance (prepaid) are not, and the cost of goods sold, not the goods purchased, is matched with sales. Matching follows the accounting period and accrual ideas.',
      f: [['Revenue recognised when earned', 'goods delivered or service rendered, whether or not cash is received'],
        ['Advance received from a customer', 'a liability until the goods are delivered'],
        ['Profit = Revenue of the period − Expenses of the same period', 'matching'],
        ['Outstanding expense', 'add to the expense of the period; show as a current liability'],
        ['Prepaid expense', 'deduct from the expense of the period; show as a current asset'],
        ['Cost of goods sold, not purchases, is matched with sales', 'closing stock is carried to the next period']],
      ex: [{ q: 'Decide in which year (2026-27 or 2027-28) each item is revenue for Meena Traders, whose year ends on 31 March. (a) Goods delivered on credit on 25 March 2027, cash received in May 2027: ₹40,000. (b) Cash received on 28 March 2027 for goods to be delivered in April 2027: ₹15,000. (c) Commission earned in March 2027, received in April 2027: ₹6,000.',
        a: tb(['Item', 'Revenue of', 'Reason'], [['(a) ₹40,000', '2026-27', 'goods delivered in March: earned then'], ['(b) ₹15,000', '2027-28', 'not earned until delivery; a liability on 31 March 2027'], ['(c) ₹6,000', '2026-27', 'earned in March: accrued income']]) },
        { q: 'Arjun Stores pays a salary of ₹20,000 a month. In 2026-27 it paid only eleven months’ salary (₹2,20,000); March salary was paid on 5 April 2027. What is the salary expense of 2026-27?',
          a: '<p>Expense = 12 × 20,000 = <b>₹2,40,000</b>, not the ₹2,20,000 paid. The ₹20,000 for March is outstanding salary, a current liability on 31 March 2027. Matching the full year’s salary with the full year’s sales gives the true profit.</p>' }],
      rules: [['Revenue is recognised when earned, not when cash is received', 'Where collection is very uncertain, recognition may wait until it is reasonably certain (AS 9).'],
        ['Expenses are matched with the revenue they help to earn', 'Some costs, such as office rent, cannot be traced to particular sales and are matched with the period.'],
        ['An order received is not revenue', 'Revenue comes with delivery or performance, not with the order.']],
      hooks: [['“Earned, not received”', 'Revenue recognition.'], ['“Same period, same plate”', 'Matching: revenue and its expenses on the same plate.']],
      mist: ['Treating an advance from a customer as sales.', 'Charging only the salary paid, not the salary due.', 'Matching purchases instead of cost of goods sold with sales.'],
      board: 'Situation-based MCQ or 1-mark: which year’s revenue; 3-mark explanation of matching with an example; assertion-reason on outstanding expenses.', lab: 'cashacc' },

    { id: 'disclose', icon: '📢', name: 'Full disclosure and consistency',
      idea: 'Full disclosure concept: the financial statements must disclose every material fact a user needs to understand them, either in the statements or in notes. Examples: the method of valuing stock and of depreciation, contingent liabilities (a court case that may go against the firm), a big event after the balance sheet date, and the market value of investments. The Companies Act prescribes a format (Schedule III) with notes for this. Consistency concept: the same accounting policies and methods are used from year to year, such as the same depreciation method and the same way of valuing stock. Only then can the results of different years be compared. A change is allowed when the law or an accounting standard requires it or when it gives a better presentation, but the change and its effect on profit must be disclosed.',
      f: [['Disclose every material fact', 'in the statements or in notes to accounts'],
        ['Typical disclosures', 'accounting policies, contingent liabilities, market value of investments, events after the balance sheet date'],
        ['Consistency', 'same methods every year: comparability'],
        ['A change in method', 'allowed for a good reason; disclose the change and its effect on profit']],
      ex: [{ q: 'Arjun Stores bought a machine for ₹1,00,000. Depreciation for the first year is ₹10,000 by the straight line method at 10%, or ₹15,000 by the written down value method at 15%. Why can it not switch between the two methods each year to suit its profit?',
        a: tb(['Method', 'Depreciation in year 1 (₹)', 'Effect on profit'], [['Straight line, 10% of cost', grp(10000), 'profit higher by ₹5,000'], ['Written down value, 15%', grp(15000), 'profit lower by ₹5,000']], [1]) +
          '<p style="margin-top:8px">Switching each year would move profit by ₹5,000 with no real change in the business, and years could not be compared. <b>Consistency</b> requires one method; a change needs a good reason and must be disclosed with its effect (<b>full disclosure</b>). Chapter 7 covers the methods.</p>' }],
      rules: [['Disclose what is material, not every detail', 'Materiality decides what is important enough to disclose.'],
        ['Consistency does not mean never change', 'A change required by law or a standard, or giving a truer picture, is allowed and disclosed.'],
        ['Consistency is also one of the three fundamental assumptions of AS 1', 'If it is not followed, the fact must be disclosed.']],
      hooks: [['“Nothing important hidden”', 'Full disclosure.'], ['“Same method, same yardstick”', 'Consistency makes years comparable.']],
      mist: ['Saying consistency forbids every change of method.', 'Thinking a contingent liability is recorded as a liability: it is shown as a note.', 'Mixing consistency with comparability: consistency is the rule, comparability the result.'],
      board: 'MCQ on which concept is shown by notes to accounts; 3-mark question on consistency with an example; assertion-reason on changing methods.', lab: 'concept' },

    { id: 'consv', icon: '🛡️', name: 'Conservatism, materiality and objectivity',
      idea: 'Conservatism (prudence): anticipate no profit, but provide for all possible losses. So closing stock is valued at cost or net realisable value, whichever is lower; a provision is made for doubtful debts; but an expected profit is not recorded until it is earned. It keeps profits and assets from being overstated, though too much of it creates hidden (secret) reserves. Materiality: an item is material if knowing it would change a user’s decision. Immaterial items may be treated in the simplest way: a stapler is charged as an expense although it lasts for years. Materiality depends on size and nature: a small fraud is still material. Objectivity: accounting entries must be supported by verifiable evidence such as invoices, vouchers and agreements, so that they are free from personal bias. Historical cost is objective because it is backed by a bill.',
      f: [['Closing stock = lower of cost and net realisable value', 'conservatism; AS 2 says the same'],
        ['Provision for doubtful debts', 'provide for a likely loss now (Chapter 9)'],
        ['Expected profit', 'not recorded until it is realised'],
        ['Material item', 'one that would affect a user’s decision; by size or by nature'],
        ['Objective evidence', 'invoices, vouchers, receipts, agreements']],
      ex: [{ q: 'On 31 March 2027 Meena Traders has 1,000 units costing ₹120 each. Their net realisable value has fallen to ₹105 each. At what value is the closing stock shown? What if the NRV had risen to ₹140?',
        a: tb(['Case', 'Cost (₹)', 'NRV (₹)', 'Stock shown at (₹)'], [['NRV falls to ₹105', grp(120000), grp(105000), grp(105000)], ['NRV rises to ₹140', grp(120000), grp(140000), grp(120000)]], [1, 2, 3]) +
          '<p style="margin-top:8px">In the first case the expected loss of ₹15,000 is provided for now. In the second, the expected profit of ₹20,000 is not recorded until the goods are sold. Both follow <b>conservatism</b>.</p>' },
        { q: 'Name the concept: (a) a waste-paper basket of ₹200 is written off as an expense; (b) the accountant refuses to record furniture at the value the owner “feels” it is worth; (c) a provision is made for debts that may not be recovered.',
          a: '<p>(a) <b>Materiality</b>: too small to be worth treating as an asset. (b) <b>Objectivity</b>: there is no verifiable evidence for the owner’s figure. (c) <b>Conservatism</b>: provide for a likely loss.</p>' }],
      rules: [['Provide for all likely losses; do not record expected profits', 'Excessive provisions create secret reserves and understate profit: that too breaks reliability.'],
        ['Small items can be treated in the simplest way', 'Size is not the only test: an item small in amount can be material by nature, such as a fraud.'],
        ['Every entry needs objective evidence', 'Estimates such as depreciation are allowed, but they must follow a reasonable, consistent basis.']],
      hooks: [['“Expect the loss, not the gain”', 'Conservatism.'], ['“Would it change the decision?”', 'If yes, it is material.'], ['“No bill, no entry”', 'Objectivity.']],
      mist: ['Valuing closing stock at market price when it is above cost.', 'Thinking materiality depends on the amount only.', 'Calling the owner’s estimate of value objective.'],
      board: 'Identify the concept from a situation (MCQ, 1 mark); value closing stock (1 or 3 marks); assertion-reason on conservatism and secret reserves.', lab: 'stock' },

    { id: 'system', icon: '📗', name: 'System of accounting: double entry and single entry',
      idea: 'A system of accounting is the method of recording transactions. Under the double entry system, based on the dual aspect concept, every transaction is recorded in at least two accounts, with equal debit and credit amounts. It is complete, scientific, lets you prepare a trial balance to check arithmetical accuracy, gives the profit and the financial position, and reduces the chance of fraud. It is accepted by law and is required for companies. It is costlier and needs trained staff, and some errors still escape the trial balance. The single entry system is an incomplete system: usually only cash and personal accounts (debtors, creditors) are kept, so no trial balance, no proper profit and loss account and no reliable balance sheet can be prepared. Small traders sometimes use it; Chapter 10 (Incomplete Records) shows how profit is estimated from such records.',
      f: [['Double entry: every debit has an equal credit', 'total debits = total credits, checked by the trial balance'],
        ['Single entry', 'incomplete: mainly cash and personal accounts; no trial balance'],
        ['Companies must use double entry and accrual', 'Section 128 of the Companies Act, 2013'],
        ['Profit under single entry', 'estimated by comparing capital at two dates (Chapter 10)']],
      ex: [{ q: 'For four transactions of Arjun Stores, name the two accounts affected and the debit and credit (looking ahead to Chapter 3).',
        a: tb(['Transaction', 'Debit', 'Credit', 'Amount (₹)'], [['Goods bought for cash', 'Purchases A/c', 'Cash A/c', grp(30000)], ['Goods sold on credit to Ravi', 'Ravi A/c', 'Sales A/c', grp(18000)], ['Rent paid', 'Rent A/c', 'Cash A/c', grp(6000)], ['Loan taken from bank', 'Bank A/c', 'Bank Loan A/c', grp(100000)], ['Totals', '', '', 'Dr ' + grp(154000) + ' = Cr ' + grp(154000)]], [3], 4) +
          '<p style="margin-top:8px">Each transaction is recorded twice, once on each side, so total debits equal total credits. That is the base of the trial balance (Chapter 6).</p>' }],
      rules: [['Double entry records both aspects of every transaction', 'A transaction may affect more than two accounts (a compound entry), but debits still equal credits.'],
        ['Agreement of the trial balance shows arithmetical accuracy', 'It does not prove that there are no errors: errors of principle or omission can remain.'],
        ['Single entry is not really a system', 'It is incomplete double entry; it is not acceptable for companies.']],
      hooks: [['“Two sides to every story”', 'Double entry.'], ['“Single entry, single eye”', 'It sees only cash and people, not the whole picture.']],
      mist: ['Saying double entry means every transaction affects exactly two accounts.', 'Thinking a tallied trial balance means the books are error-free.', 'Calling single entry acceptable for companies.'],
      board: 'Distinguish double entry and single entry (3 marks); MCQ on the advantage of double entry; link with the dual aspect concept.', lab: 'dual' },

    { id: 'basis', icon: '⏱️', name: 'Basis of accounting: cash basis and accrual basis',
      idea: 'The basis of accounting decides when a transaction is recognised. On the cash basis, revenue is recorded only when cash is received and expenses only when cash is paid. It is simple and suits some professionals and non-profit bodies, but it ignores credit sales, outstanding and prepaid items, so profit for the year can be misleading. On the accrual basis, revenue is recorded when earned and expenses when incurred, whether cash has moved or not. It matches revenue and expenses of the same period and shows the true profit and position. It is one of the fundamental assumptions of AS 1, and companies must follow it. It needs more estimates and judgement. (Some books also mention a hybrid basis, recording revenue on cash and expenses on accrual; it is not part of the CBSE syllabus.)',
      f: [['Cash basis profit = Cash received from revenue − Cash paid for expenses', 'in the period, whatever period they belong to'],
        ['Accrual basis profit = Revenue earned − Expenses incurred', 'of the period, whether paid or not'],
        ['Accrual − Cash profit = Revenue not yet received − Advances received − Outstanding expenses + Prepaid expenses', 'for a first year with no opening balances'],
        ['Required for companies', 'accrual basis and double entry (Companies Act, 2013)']],
      ex: [{ q: 'Meena Traders’ first year: sales ₹6,00,000, of which 80% was collected; ₹50,000 received in advance for next year’s goods; expenses of the year ₹4,00,000, of which 75% was paid; ₹20,000 paid in advance for next year’s rent. Find the profit on each basis and reconcile them.',
        a: tb(['Cash basis', '₹', 'Accrual basis', '₹'], [['Cash from sales (80% of 6,00,000)', grp(480000), 'Sales earned', grp(600000)], ['Advance received', grp(50000), '', ''], ['Less: expenses paid (75% of 4,00,000)', '(' + grp(300000) + ')', 'Less: expenses incurred', '(' + grp(400000) + ')'], ['Less: rent paid in advance', '(' + grp(20000) + ')', '', ''], ['Profit', grp(210000), 'Profit', grp(200000)]], [1, 3], 4) +
          '<p style="margin-top:10px"><b>Reconciliation:</b> 2,10,000 + 1,20,000 (sales not yet collected) − 50,000 (advance, not earned) − 1,00,000 (outstanding expenses) + 20,000 (prepaid rent) = <b>₹2,00,000</b>, the accrual profit.</p>' }],
      rules: [['Accrual basis gives the true profit of a period', 'It uses estimates (outstanding and accrued items), so it is less simple than cash basis.'],
        ['Cash basis is easy and needs no adjustments', 'It is not allowed for companies, and profit can be raised simply by delaying payments.'],
        ['Accrual is the base of the matching concept', 'Matching cannot work if expenses are recorded only when paid.']],
      hooks: [['“Cash: when money moves. Accrual: when the work is done”', 'The two bases in one line.'], ['“Accrual is the A in GCA”', 'One of the three fundamental assumptions.']],
      mist: ['Treating an advance received as revenue on the accrual basis.', 'Forgetting credit sales on the accrual basis.', 'Saying a company may choose the cash basis.'],
      board: 'Differences between cash and accrual basis (3 or 4 marks); a numerical computing profit on both bases; MCQ on which basis companies must follow.', lab: 'cashacc' },

    { id: 'as', icon: '📘', name: 'Accounting Standards (AS) and Indian Accounting Standards (Ind AS)',
      idea: 'Accounting Standards are written statements of uniform accounting rules and practices, issued by an expert body, on how particular items should be recognised, measured, presented and disclosed. In India the Accounting Standards Board (ASB) was set up by the ICAI in 1977 to frame them; for companies they are notified by the Central Government (Ministry of Corporate Affairs). Their objectives: uniformity, comparability, reliability, and less scope for manipulation. Advantages: they reduce confusing alternatives, help comparison, protect users and add credibility. Limitations: they can be rigid, they cannot cover every situation, and they work within the law, which overrides them. Indian Accounting Standards (Ind AS) are standards converged with the International Financial Reporting Standards (IFRS), notified by the Ministry of Corporate Affairs under the Companies (Indian Accounting Standards) Rules, 2015. Applicability: Ind AS apply in phases from 2016-17 to listed companies and to unlisted companies with a net worth of ₹250 crore or more (₹500 crore or more in the first phase), and to their holding, subsidiary, associate and joint venture companies; banks, insurers and NBFCs have their own timelines. Other companies follow the AS notified under the Companies Act, and non-company entities (sole traders, partnership firms) follow the AS issued by the ICAI, with relaxations for smaller entities.',
      f: [['AS 1: Disclosure of Accounting Policies', 'the three fundamental assumptions; disclose policies and any departure'],
        ['AS 2: Valuation of Inventories', 'stock at cost or net realisable value, whichever is lower'],
        ['AS 9: Revenue Recognition', 'when revenue is recognised'],
        ['AS 10: Property, Plant and Equipment', 'cost and depreciation of fixed assets'],
        ['Ind AS 1, Ind AS 2, Ind AS 16, Ind AS 115', 'presentation of financial statements, inventories, property plant and equipment, revenue from contracts with customers'],
        ['Who follows Ind AS', 'listed companies and larger unlisted companies (net worth ₹250 crore or more), with their group companies'],
        ['Who follows AS', 'other companies (notified AS), and non-company entities (AS of the ICAI)']],
      ex: [{ q: 'Which set of standards applies? (a) Meena Traders, a sole proprietorship. (b) An unlisted company with a net worth of ₹80 crore and no group link to an Ind AS company. (c) A company whose shares are listed on a stock exchange. (d) An unlisted company with a net worth of ₹300 crore.',
        a: tb(['Entity', 'Standards', 'Reason'], [['(a) Sole proprietorship', 'AS issued by the ICAI', 'non-company entity'], ['(b) Unlisted company, ₹80 crore', 'AS notified under the Companies Act', 'below the Ind AS limit and not listed'], ['(c) Listed company', 'Ind AS', 'all listed companies'], ['(d) Unlisted company, ₹300 crore', 'Ind AS', 'net worth ₹250 crore or more']]) },
        { q: 'Distinguish between Accounting Standards (AS) and Ind AS.',
          a: tb(['Basis', 'AS', 'Ind AS'], [['Based on', 'Indian practice, issued by ICAI’s ASB', 'converged with IFRS'], ['Applies to', 'smaller companies and non-company entities', 'listed and larger companies and their group'], ['Notified under', 'Companies (Accounting Standards) Rules (for companies)', 'Companies (Indian Accounting Standards) Rules, 2015'], ['Example', 'AS 2 Valuation of Inventories', 'Ind AS 2 Inventories']]) }],
      rules: [['Standards bring uniformity but do not override the law', 'Where a law (such as the Companies Act) says otherwise, the law prevails.'],
        ['Once a company moves to Ind AS it continues with Ind AS', 'It cannot go back to AS even if its net worth later falls.'],
        ['A company may adopt Ind AS voluntarily', 'Then its group companies follow too.']],
      hooks: [['“AS for the many, Ind AS for the big”', 'Smaller companies and firms: AS. Listed and large companies: Ind AS.'], ['“Ind AS speaks IFRS with an Indian accent”', 'Converged with international standards.']],
      mist: ['Saying Ind AS apply to every company.', 'Calling Accounting Standards laws passed by Parliament.', 'Mixing up the ASB (frames standards) and the Ministry (notifies them for companies).'],
      board: 'Objectives, advantages and limitations of Accounting Standards (3 or 4 marks); applicability of AS and Ind AS (MCQ); expand IFRS, ASB, ICAI.', lab: 'concept' },

    { id: 'gst', icon: '🧮', name: 'Goods and Services Tax (GST): characteristics and advantages',
      idea: 'GST is a single, destination-based tax on the supply of goods and services, introduced in India on 1 July 2017 under the Constitution (One Hundred and First Amendment) Act, 2016. It replaced many indirect taxes of the Centre and States, such as central excise, service tax, VAT, central sales tax, entry tax and octroi. India has a dual GST: on a supply within a state (intra-state) the Centre levies CGST and the state levies SGST (UTGST in a Union Territory without a legislature), in equal halves; on a supply from one state to another (inter-state) the Centre levies IGST and shares it with the consuming state. Tax paid on purchases (input tax) is set off against tax collected on sales (output tax): the input tax credit. Rates are decided by the GST Council; every registered person has a 15-character GSTIN, and returns are filed online. Current rates (GST 2.0, from 22 September 2025): two main slabs, 5% and 18%, and a special 40% rate on luxury and sin goods; the old 12% and 28% slabs were removed. The NCERT book still shows 12% and 28% in its examples: in an exam, use the rate the question gives.',
      f: [['Intra-state supply', 'CGST + SGST (or UTGST), each half of the rate: 18% = 9% + 9%'],
        ['Inter-state supply', 'IGST at the full rate: 18%'],
        ['GST = Taxable value × rate', 'taxable value is after trade discount'],
        ['Net GST payable = Output GST − Input tax credit', 'tax is paid only on the value added at each stage'],
        ['GSTIN', '15 characters: state code, PAN of the dealer, and check characters'],
        ['Characteristics', 'destination based, dual, multi-stage with input tax credit, one tax for goods and services, online compliance'],
        ['Advantages', 'no cascading (tax on tax), common national market, simpler compliance, less evasion, lower prices through credit']],
      ex: [{ q: 'Meena Traders of Pune (Maharashtra) sells 20 units at ₹1,500 each, less 10% trade discount, with GST at 18% (example rate). Work out the invoice when the buyer is (a) Arjun Stores, Nagpur (Maharashtra), (b) Kavya Mart, Indore (Madhya Pradesh).',
        a: tb(['Working', '(a) Intra-state (₹)', '(b) Inter-state (₹)'], [['20 × 1,500', grp(30000), grp(30000)], ['Less: trade discount 10%', '(' + grp(3000) + ')', '(' + grp(3000) + ')'], ['Taxable value', grp(27000), grp(27000)], ['CGST 9%', grp(2430), '-'], ['SGST 9%', grp(2430), '-'], ['IGST 18%', '-', grp(4860)], ['Invoice total', grp(31860), grp(31860)]], [1, 2], [2, 6]) +
          '<p style="margin-top:8px">The total tax is the same, ₹4,860. Only who collects it changes: Centre and Maharashtra in (a), the Centre (shared with Madhya Pradesh) in (b).</p>' },
        { q: 'A manufacturer sells goods to a wholesaler for ₹1,00,000; the wholesaler sells them to a retailer for ₹1,20,000; the retailer sells to a consumer for ₹1,30,000. GST is 18% (example). How much tax is paid at each stage?',
          a: tb(['Stage', 'Sale value', 'Output GST', 'Input tax credit', 'GST paid'], [['Manufacturer', grp(100000), grp(18000), '0', grp(18000)], ['Wholesaler', grp(120000), grp(21600), grp(18000), grp(3600)], ['Retailer', grp(130000), grp(23400), grp(21600), grp(1800)], ['Total', '', '', '', grp(23400)]], [1, 2, 3, 4], 3) +
            '<p style="margin-top:8px">Total GST ₹23,400 = 18% of the final price ₹1,30,000. Each stage pays tax only on the value it adds: no tax on tax.</p>' }],
      rules: [['Same state: CGST + SGST; different states: IGST', 'Compare the seller’s state with the place of supply; for goods this is usually where they are delivered.'],
        ['GST is charged on the value after trade discount', 'Freight or packing charged by the seller on the same invoice is added to the taxable value.'],
        ['Input tax credit is set off against output tax', 'Order of set-off is laid down by law: IGST credit first against IGST; CGST credit cannot be used against SGST, nor SGST against CGST.'],
        ['GST is borne by the final consumer', 'Each business only collects and passes it on, claiming credit for what it paid.']],
      hooks: [['“Same state, split it; other state, one IGST”', 'Intra-state CGST + SGST; inter-state IGST.'], ['“Tax on value added, not on tax”', 'The input tax credit removes cascading.']],
      mist: ['Charging CGST and SGST on an inter-state sale.', 'Working out GST on the list price before trade discount.', 'Treating GST collected as the seller’s income.'],
      board: 'Characteristics and advantages of GST (3 or 4 marks); MCQ on CGST, SGST and IGST; a short calculation of the GST on an invoice.', lab: 'gstinv' }
  ];

  /* ------------------------------------------------------------------ lab helpers */
  var S = { ks: 600000, kc: 80, ka: 50000, ke: 400000, kp: 75, kq: 20000, su: 1000, sc: 120, sn: 105, gq: 20, gp: 1500, gt: 10, gr: 18, gs: 'intra', gv: 'seller', iv: 100000, iw: 20000, ir: 10000, ix: 18 };
  var pc = function (v) { return v + '%'; }, un = function (v) { return '₹' + grp(v) + ' per unit'; };
  var FMT = { ks: inr, ka: inr, ke: inr, kq: inr, kc: pc, kp: pc, su: function (v) { return grp(v) + ' units'; }, sc: un, sn: un, gq: function (v) { return v + ' units'; }, gp: un, gt: pc, iv: inr, iw: inr, ir: inr };
  var state = { tab: 'start', topic: 'gaap', sim: 'concept' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + (FMT[k] ? FMT[k](S[k]) : S[k]) + '</b></label>'; }
  function acts(list) { return '<div class="oc-btns" style="margin-top:12px">' + list.map(function (a) { return '<button type="button" class="oc-btn ghost" data-act="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* one-question-at-a-time checker used by the classification and matching labs */
  function quiz(key, items, opts, intro) {
    var Q = { done: {} };
    S[key + 'i'] = 0; S[key + 'a'] = -1;
    /* item-specific options are shown in a rotated order so the answer is not always first; o.k maps shown position to original index */
    function ord(it, i) { var base = it.o || opts, n = base.length, r = it.o ? (i * 3 + 1) % n : 0, k = base.map(function (x, j) { return (j + r) % n; }), out = k.map(function (j) { return base[j]; }); out.k = k; return out; }
    return {
      html: function () {
        var it = items[S[key + 'i']] || items[0], o = ord(it, S[key + 'i']);
        return (intro ? '<p class="oc-small" style="margin:0 0 8px">' + intro + '</p>' : '') + '<div class="oc-ctl"><label>Item ' + (S[key + 'i'] + 1) + ' of ' + items.length + '</label></div><div class="oc-eq" style="font-family:inherit;font-size:16px">' + esc(it.q) + '</div>' +
          '<div class="oc-ctl"><label>Your answer</label>' + pills(key + 'a', o.map(function (x, j) { return [j, esc(x)]; }), S[key + 'a'], 'or') + '</div><div class="oc-out" id="o-' + key + '"></div>' +
          acts([['prev', '← Previous item'], ['next', 'Next item →'], ['reset', 'Start again']]);
      },
      update: function () {
        var out = $('#o-' + key); if (!out) return;
        var i = S[key + 'i'], it = items[i] || items[0], o = ord(it, i), a = S[key + 'a'], h;
        if (a < 0 || a >= o.length) h = '<p class="oc-small" style="margin:0">Decide first, then tap an answer. You get the reason at once.</p>';
        else {
          var ok = o.k[a] === it.a; if (!(i in Q.done)) Q.done[i] = ok;
          h = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✓ Correct: ' : '✗ Not quite. The answer is ') + esc((it.o || opts)[it.a]) + '.</div><p style="margin:8px 0 0">' + esc(it.w) + '</p>';
        }
        var n = Object.keys(Q.done).length, c = Object.keys(Q.done).filter(function (k) { return Q.done[k]; }).length;
        out.innerHTML = h + '<p class="oc-small" style="margin-top:8px">First tries this round: ' + c + ' correct of ' + n + ' answered, ' + items.length + ' items in all.</p>';
      },
      act: function (x) {
        var n = items.length;
        if (x === 'next') S[key + 'i'] = (S[key + 'i'] + 1) % n;
        else if (x === 'prev') S[key + 'i'] = (S[key + 'i'] + n - 1) % n;
        else if (x === 'reset') { S[key + 'i'] = 0; Q.done = {}; }
        S[key + 'a'] = -1;
      }
    };
  }

  /* 1 · which concept? */
  SIM.concept = quiz('cp', [
    { q: 'Meena pays her household electricity bill from the business cash. The accountant records it as drawings, not as an expense.', o: ['Business entity (followed)', 'Going concern (followed)', 'Matching (followed)', 'Money measurement (followed)'], a: 0, w: 'The business is separate from its owner, so her personal bill is drawings.' },
    { q: 'The honesty and skill of the shop manager are not shown anywhere in the books.', o: ['Money measurement (followed)', 'Full disclosure (broken)', 'Objectivity (broken)', 'Business entity (followed)'], a: 0, w: 'Only what can be measured in money is recorded.' },
    { q: 'A machine is shown at cost less depreciation, not at what it would fetch if the business closed tomorrow.', o: ['Going concern (followed)', 'Conservatism (broken)', 'Accounting period (broken)', 'Revenue recognition (followed)'], a: 0, w: 'The business is assumed to continue, so the asset is valued for use.' },
    { q: 'Land bought for ₹10,00,000 is now worth ₹15,00,000; the books still show ₹10,00,000.', o: ['Cost concept (followed)', 'Full disclosure (broken)', 'Dual aspect (followed)', 'Materiality (followed)'], a: 0, w: 'Assets are recorded and kept at historical cost.' },
    { q: 'Buying furniture for cash raises furniture and lowers cash by the same amount.', o: ['Dual aspect (followed)', 'Consistency (followed)', 'Matching (followed)', 'Going concern (followed)'], a: 0, w: 'Every transaction has two equal effects; Assets = Liabilities + Capital still holds.' },
    { q: 'Goods delivered on credit on 28 March 2027 are recorded as sales of 2026-27, though cash comes in May 2027.', o: ['Revenue recognition (followed)', 'Cost concept (followed)', 'Conservatism (broken)', 'Business entity (followed)'], a: 0, w: 'Revenue is recognised when earned, on delivery, not when cash is received.' },
    { q: 'March salary, paid on 5 April, is charged as an expense of the year ending 31 March.', o: ['Matching (followed)', 'Revenue recognition (broken)', 'Consistency (broken)', 'Money measurement (followed)'], a: 0, w: 'Expenses of a period are matched with the revenue of the same period.' },
    { q: 'A trader changes from the straight line to the written down value method every other year to show a higher profit.', o: ['Consistency (broken)', 'Conservatism (followed)', 'Materiality (followed)', 'Objectivity (followed)'], a: 0, w: 'The same methods must be used year after year; changing to manage profit breaks consistency.' },
    { q: 'A loss expected from a fall in the price of stock is provided for; a profit expected from a rise is not recorded.', o: ['Conservatism (followed)', 'Cost concept (broken)', 'Full disclosure (broken)', 'Going concern (broken)'], a: 0, w: 'Anticipate no profit, provide for all possible losses.' },
    { q: 'A stapler costing ₹150 that will last three years is written off as an expense this year.', o: ['Materiality (followed)', 'Matching (followed)', 'Cost concept (broken)', 'Consistency (broken)'], a: 0, w: 'The amount is too small to affect any decision, so the simplest treatment is used.' },
    { q: 'Every entry in the journal is supported by an invoice, a receipt or a voucher.', o: ['Objectivity (followed)', 'Full disclosure (followed)', 'Accounting period (followed)', 'Dual aspect (followed)'], a: 0, w: 'Entries rest on verifiable evidence, free from personal bias.' },
    { q: 'A court case that may cost the firm ₹2,00,000 is shown as a note to the balance sheet.', o: ['Full disclosure (followed)', 'Conservatism (broken)', 'Money measurement (broken)', 'Business entity (followed)'], a: 0, w: 'A material contingent liability is disclosed in notes so users are not misled.' },
    { q: 'Profit is worked out for each year ending 31 March, though the business will run for decades.', o: ['Accounting period (followed)', 'Going concern (broken)', 'Matching (broken)', 'Cost concept (followed)'], a: 0, w: 'The life of the business is cut into equal periods for measurement.' },
    { q: 'The owner wants closing stock costing ₹1,00,000 shown at its market price of ₹1,20,000.', o: ['Conservatism (would be broken)', 'Consistency (would be followed)', 'Materiality (would be followed)', 'Dual aspect (would be broken)'], a: 0, w: 'Stock goes at the lower of cost and net realisable value: recording the unrealised ₹20,000 profit breaks conservatism.' },
    { q: 'The manager wants a machine recorded at a value he guesses, with no bill or valuation report.', o: ['Objectivity (would be broken)', 'Going concern (would be broken)', 'Revenue recognition (would be followed)', 'Accounting period (would be broken)'], a: 0, w: 'Without verifiable evidence the figure is personal opinion: it breaks objectivity.' },
    { q: 'Cash of ₹30,000 received on 25 March 2027 for goods to be supplied in April is credited to sales of 2026-27.', o: ['Revenue recognition (broken)', 'Matching (followed)', 'Cost concept (followed)', 'Materiality (followed)'], a: 0, w: 'The goods are not yet delivered, so the revenue is not earned: it is an advance, a liability.' }
  ], null, 'Situations from made-up firms. Decide which concept is followed or broken, then tap.');

  /* 2 · cash basis or accrual basis */
  SIM.cashacc = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">Meena Traders’ first year of business (made up), so there are no opening balances.</p>' +
        slider('ks', 'Sales made this year', 0, 1000000, 10000) + slider('kc', 'Part of this year’s sales collected this year', 0, 100, 10) + slider('ka', 'Cash received in advance for next year’s goods', 0, 200000, 10000) +
        slider('ke', 'Expenses of this year', 0, 800000, 10000) + slider('kp', 'Part of this year’s expenses paid this year', 0, 100, 5) + slider('kq', 'Paid in advance for next year (prepaid)', 0, 100000, 5000) + '<div class="oc-out" id="o-ca"></div>';
    },
    update: function () {
      var o = $('#o-ca'); if (!o) return;
      var col = S.ks * S.kc / 100, paid = S.ke * S.kp / 100, cashP = col + S.ka - paid - S.kq, accP = S.ks - S.ke, deb = S.ks - col, os = S.ke - paid, rec = cashP + deb - S.ka - os + S.kq;
      var sg = function (v) { return v < 0 ? '(' + grp(-v) + ')' : grp(v); };
      o.innerHTML = tb(['Cash basis', '₹', 'Accrual basis', '₹'], [['Cash from this year’s sales', grp(col), 'Sales earned', grp(S.ks)], ['Advance received', grp(S.ka), '', ''], ['Less: expenses paid', '(' + grp(paid) + ')', 'Less: expenses incurred', '(' + grp(S.ke) + ')'], ['Less: prepaid for next year', '(' + grp(S.kq) + ')', '', ''], [cashP >= 0 ? 'Profit' : 'Loss', sg(cashP), accP >= 0 ? 'Profit' : 'Loss', sg(accP)]], [1, 3], 4) +
        '<p style="margin:12px 0 6px"><b>From cash profit to accrual profit</b></p>' + tb(['Adjustment', '₹'], [['Cash basis result', sg(cashP)], ['Add: sales earned but not yet collected (debtors)', grp(deb)], ['Less: advance received, not yet earned', '(' + grp(S.ka) + ')'], ['Less: expenses incurred but unpaid (outstanding)', '(' + grp(os) + ')'], ['Add: expenses paid for next year (prepaid)', grp(S.kq)], ['Accrual basis result', sg(rec)]], [1], 5) +
        '<div class="oc-good">' + (Math.abs(rec - accP) < 0.01 ? 'The reconciliation agrees with the accrual result, ' + inr(accP) + '. ' : '') + (Math.abs(cashP - accP) < 0.01 ? 'Here both bases happen to give the same result.' : 'The two bases differ by ' + inr(Math.abs(cashP - accP)) + ': the cash basis ' + (cashP > accP ? 'overstates' : 'understates') + ' this year’s profit.') + ' Accrual is the basis companies must follow.</div>' +
        '<p class="oc-small">Debtors ' + inr(deb) + ' and prepaid ' + inr(S.kq) + ' are current assets; outstanding expenses ' + inr(os) + ' and the advance ' + inr(S.ka) + ' are current liabilities on the accrual basis.</p>';
    }
  };

  /* 3 · dual aspect on the accounting equation */
  var DK = ['cash', 'stock', 'debt', 'furn', 'cred', 'loan', 'cap'], DH = ['Cash', 'Stock', 'Debtors', 'Furniture', 'Creditors', 'Bank loan', 'Capital'];
  var TX = [
    { l: 'Meena starts the business with cash ₹5,00,000', d: { cash: 500000, cap: 500000 }, w: 'Cash (asset) up; capital up. The business owes Meena: business entity and dual aspect.' },
    { l: 'Buys goods on credit from Ravi ₹80,000', d: { stock: 80000, cred: 80000 }, w: 'Stock (asset) up; creditors (liability) up.' },
    { l: 'Buys furniture for cash ₹40,000', d: { furn: 40000, cash: -40000 }, w: 'One asset up, another down: both effects on the same side, totals unchanged.' },
    { l: 'Sells goods costing ₹30,000 for ₹45,000 on credit to Sunita', d: { stock: -30000, debt: 45000, cap: 15000 }, w: 'Stock down 30,000, debtors up 45,000; the profit of 15,000 is added to capital.' },
    { l: 'Pays Ravi ₹50,000', d: { cash: -50000, cred: -50000 }, w: 'An asset and a liability both fall.' },
    { l: 'Takes a bank loan of ₹1,00,000', d: { cash: 100000, loan: 100000 }, w: 'Cash up; a non-current liability up.' },
    { l: 'Receives ₹25,000 from Sunita', d: { cash: 25000, debt: -25000 }, w: 'One asset becomes another: totals unchanged.' },
    { l: 'Pays rent ₹8,000', d: { cash: -8000, cap: -8000 }, w: 'An expense reduces capital (through profit) and cash.' },
    { l: 'Meena withdraws ₹10,000 for personal use', d: { cash: -10000, cap: -10000 }, w: 'Drawings reduce capital and cash.' }
  ];
  var LOG = [], DMSG = '';
  function bal() { var b = {}; DK.forEach(function (k) { b[k] = 0; }); LOG.forEach(function (i) { var d = TX[i].d; Object.keys(d).forEach(function (k) { b[k] += d[k]; }); }); return b; }
  SIM.dual = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">Meena Traders (made up). Tap the transactions in any order. Each one changes two or more items, and Assets = Liabilities + Capital must still hold.</p><div class="oc-ctl"><label>Transactions</label></div><div style="display:flex;flex-wrap:wrap;gap:8px">' +
        TX.map(function (t, i) { return '<button type="button" class="oc-pill" data-act="t' + i + '"' + (LOG.indexOf(i) > -1 ? ' aria-pressed="true"' : '') + '>' + (i + 1) + '. ' + esc(t.l) + '</button>'; }).join('') + '</div>' +
        acts([['undo', '↶ Undo last'], ['reset', 'Start again']]) + '<div class="oc-out" id="o-du" style="margin-top:10px"></div>';
    },
    update: function () {
      var o = $('#o-du'); if (!o) return;
      var b = bal(), A = b.cash + b.stock + b.debt + b.furn, Lc = b.cred + b.loan + b.cap, rows = LOG.map(function (i, n) { return ['No. ' + (i + 1)].concat(DK.map(function (k) { var v = TX[i].d[k]; return v ? (v > 0 ? '+' : '−') + grp(Math.abs(v)) : ''; })); });
      rows.push(['<b>Balance</b>'].concat(DK.map(function (k) { return grp(b[k]); })));
      o.innerHTML = (DMSG ? '<div class="oc-alert">' + esc(DMSG) + '</div>' : '') + (LOG.length ? '' : '<p class="oc-small" style="margin:0 0 8px">No transactions yet: every item is 0. Start with transaction 1.</p>') +
        tb(['Transaction'].concat(DH.map(function (h, i) { return (i === 4 ? '= ' : '') + h; })), rows, [1, 2, 3, 4, 5, 6, 7], rows.length - 1) +
        '<div class="oc-eq" style="margin-top:10px">Assets ' + inr(A) + ' = Liabilities ' + inr(b.cred + b.loan) + ' + Capital ' + inr(b.cap) + ' = ' + inr(Lc) + '</div>' +
        '<div class="' + (A === Lc ? 'oc-good' : 'oc-alert') + '">' + (A === Lc ? '✓ The equation balances' + (LOG.length ? '. Last: ' + esc(TX[LOG[LOG.length - 1]].w) : '.') : 'The equation does not balance.') + '</div>';
    },
    act: function (x) {
      DMSG = '';
      if (x === 'reset') { LOG = []; return; }
      if (x === 'undo') { LOG.pop(); return; }
      var i = +x.slice(1); if (!TX[i]) return;
      if (LOG.indexOf(i) > -1) { DMSG = 'Transaction ' + (i + 1) + ' is already recorded. Use undo or start again to repeat it.'; return; }
      var b = bal(), d = TX[i].d, bad = Object.keys(d).filter(function (k) { return b[k] + d[k] < 0; });
      if (bad.length) { DMSG = 'Not possible yet: ' + bad.map(function (k) { return DH[DK.indexOf(k)]; }).join(' and ') + ' would go below zero. Record an earlier transaction first.'; return; }
      LOG.push(i);
    }
  };

  /* 4 · closing stock: lower of cost and net realisable value */
  SIM.stock = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">Meena Traders’ closing stock on 31 March (made up). Move the cost and the net realisable value (NRV: expected selling price less costs to sell).</p>' +
        slider('su', 'Units in stock', 0, 2000, 50) + slider('sc', 'Cost', 10, 500, 5) + slider('sn', 'Net realisable value', 10, 500, 5) + '<div class="oc-out" id="o-st"></div>';
    },
    update: function () {
      var o = $('#o-st'); if (!o) return;
      var cost = S.su * S.sc, nrv = S.su * S.sn, val = Math.min(cost, nrv), diff = nrv - cost;
      o.innerHTML = tb(['Basis', 'Per unit (₹)', 'Total (₹)'], [['Cost', grp(S.sc), grp(cost)], ['Net realisable value', grp(S.sn), grp(nrv)], ['Shown in the books: the lower', grp(Math.min(S.sc, S.sn)), grp(val)]], [1, 2], 2) +
        '<div class="oc-eq" style="margin-top:10px">Closing stock = lower of ' + inr(cost) + ' and ' + inr(nrv) + ' = ' + inr(val) + '</div>' +
        (S.su === 0 ? '<div class="oc-good">No units in stock, so closing stock is ₹0.</div>' : diff < 0 ? '<div class="oc-alert">NRV is below cost: the expected loss of ' + inr(-diff) + ' is provided for now, so profit falls by ' + inr(-diff) + ' this year. Conservatism: provide for all possible losses.</div>' : diff > 0 ? '<div class="oc-good">NRV is above cost: stock stays at cost. The expected profit of ' + inr(diff) + ' is not recorded until the goods are sold. Recording it would break conservatism (and the cost concept).</div>' : '<div class="oc-good">Cost equals NRV: either figure gives the same value.</div>') +
        '<p class="oc-small">AS 2 (Valuation of Inventories) gives the same rule. It is applied item by item or group by group, and consistently every year.</p>';
    }
  };

  /* 5 · GST invoice */
  var SELLER = 'Meena Traders, Pune (Maharashtra)';
  SIM.gstinv = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">' + SELLER + ' sells goods on credit (all names made up). Rates shown are the current GST slabs (from 22 September 2025).</p>' +
        slider('gq', 'Quantity', 1, 100, 1) + slider('gp', 'List price', 100, 5000, 100) + slider('gt', 'Trade discount', 0, 20, 1) +
        '<div class="oc-ctl"><label>GST rate</label>' + pills('gr', [[5, '5%'], [18, '18%'], [40, '40%']], S.gr, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Buyer</label>' + pills('gs', [['intra', 'Arjun Stores, Nagpur (Maharashtra): same state'], ['inter', 'Kavya Mart, Indore (Madhya Pradesh): other state']], S.gs) + '</div>' +
        '<div class="oc-ctl"><label>Show the entry in the books of</label>' + pills('gv', [['seller', 'the seller'], ['buyer', 'the buyer']], S.gv) + '</div><div class="oc-out" id="o-gi"></div>';
    },
    update: function () {
      var o = $('#o-gi'); if (!o) return;
      var r2 = function (v) { return Math.round(v * 100) / 100; };
      var gross = S.gq * S.gp, td = r2(gross * S.gt / 100), tv = r2(gross - td), intra = S.gs !== 'inter', half = r2(tv * S.gr / 200), ig = r2(tv * S.gr / 100), tax = intra ? r2(half * 2) : ig, tot = r2(tv + tax), buyer = intra ? 'Arjun Stores' : 'Kavya Mart', E;
      var rows = [[S.gq + ' units × ' + grp(S.gp), grp(gross)], ['Less: trade discount ' + S.gt + '%', '(' + grp(td) + ')'], ['Taxable value', grp(tv)]].concat(intra ? [['CGST ' + (S.gr / 2) + '%', grp(half)], ['SGST ' + (S.gr / 2) + '%', grp(half)]] : [['IGST ' + S.gr + '%', grp(ig)]]).concat([['Invoice total', grp(tot)]]);
      var taxes = intra ? [['CGST', half], ['SGST', half]] : [['IGST', ig]];
      if (S.gv !== 'buyer') E = [{ d: '', dr: [[buyer + ' A/c', tot]], cr: [['Sales A/c', tv]].concat(taxes.map(function (t) { return ['Output ' + t[0] + ' A/c', t[1]]; })), n: 'Being goods sold on credit with ' + taxes.map(function (t) { return t[0]; }).join(' and ') + ' charged' }];
      else E = [{ d: '', dr: [['Purchases A/c', tv]].concat(taxes.map(function (t) { return ['Input ' + t[0] + ' A/c', t[1]]; })), cr: [['Meena Traders A/c', tot]], n: 'Being goods bought on credit with ' + taxes.map(function (t) { return t[0]; }).join(' and ') + ' paid' }];
      o.innerHTML = '<p style="margin:0 0 6px"><b>Tax invoice: ' + SELLER + ' to ' + buyer + '</b></p>' + tb(['Particulars', '₹'], rows, [1], [2, rows.length - 1]) +
        '<div class="oc-eq" style="margin-top:10px">' + (intra ? 'Same state: CGST ' + inr(half) + ' + SGST ' + inr(half) + ' = ' + inr(tax) : 'Different states: IGST ' + inr(ig)) + '</div>' +
        '<p style="margin:12px 0 6px"><b>How it is recorded (Chapter 4 does this in full)</b></p>' + jt(E) +
        '<div class="oc-good">' + (S.gv !== 'buyer' ? 'For the seller, output ' + (intra ? 'CGST and SGST are' : 'IGST is') + ' a liability to the government, not income.' : 'For the buyer, input ' + (intra ? 'CGST and SGST are' : 'IGST is') + ' an asset: it is set off against the output tax on its own sales (input tax credit).') + ' GST is charged on the value after trade discount.</div>';
    }
  };

  /* 6 · input tax credit against tax on tax */
  SIM.itc = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 8px">One product passes from a manufacturer to a wholesaler, a retailer and a consumer (made up). Compare GST, where each stage claims input tax credit, with a teaching model of the old cascading system, where the same rate was charged at each stage with no credit.</p>' +
        slider('iv', 'Manufacturer’s sale value', 10000, 200000, 10000) + slider('iw', 'Value added by the wholesaler', 0, 100000, 5000) + slider('ir', 'Value added by the retailer', 0, 100000, 5000) +
        '<div class="oc-ctl"><label>Tax rate (example)</label>' + pills('ix', [[5, '5%'], [18, '18%']], S.ix, 'or') + '</div><div class="oc-out" id="o-it"></div>';
    },
    update: function () {
      var o = $('#o-it'); if (!o) return;
      var r = S.ix / 100, r2 = function (v) { return Math.round(v * 100) / 100; };
      var v1 = S.iv, v2 = v1 + S.iw, v3 = v2 + S.ir, o1 = r2(v1 * r), o2 = r2(v2 * r), o3 = r2(v3 * r);
      var p1 = v1, t1 = r2(p1 * r), p2 = p1 + t1 + S.iw, t2 = r2(p2 * r), p3 = p2 + t2 + S.ir, t3 = r2(p3 * r), ct = r2(t1 + t2 + t3), cpay = r2(p3 + t3), gpay = r2(v3 + o3);
      o.innerHTML = '<p style="margin:0 0 6px"><b>Under GST, with input tax credit</b></p>' + tb(['Stage', 'Sale value', 'Output tax', 'Input tax credit', 'Tax paid'], [['Manufacturer', grp(v1), grp(o1), '0', grp(o1)], ['Wholesaler', grp(v2), grp(o2), grp(o1), grp(r2(o2 - o1))], ['Retailer', grp(v3), grp(o3), grp(o2), grp(r2(o3 - o2))], ['Total tax', '', '', '', grp(o3)]], [1, 2, 3, 4], 3) +
        '<p style="margin:12px 0 6px"><b>Teaching model: tax on tax, no credit</b></p>' + tb(['Stage', 'Price charged (cost + tax paid + value added)', 'Tax at ' + S.ix + '%'], [['Manufacturer', grp(p1), grp(t1)], ['Wholesaler', grp(p2), grp(t2)], ['Retailer', grp(r2(p3)), grp(t3)], ['Total tax', '', grp(ct)]], [1, 2], 3) +
        '<div class="oc-eq" style="margin-top:10px">Consumer pays: GST ' + inr(gpay) + ' against ' + inr(cpay) + ' with tax on tax</div>' +
        '<div class="oc-good">With input tax credit the total tax ' + inr(o3) + ' is exactly ' + S.ix + '% of the final value ' + inr(v3) + '. Without credit the tax paid at each stage becomes part of the next price and is taxed again' + (ct > o3 ? ', so ' + inr(r2(ct - o3)) + ' more tax is collected' : '') + '. Removing this cascading is the main advantage of GST.</div>';
    }
  };

  var SIMS = [
    { id: 'concept', icon: '🔎', title: 'Which concept is followed or broken?', desc: 'Sixteen situations: business entity, money measurement, going concern, period, cost, dual aspect, revenue recognition, matching, disclosure, consistency, conservatism, materiality and objectivity.' },
    { id: 'cashacc', icon: '⏱️', title: 'Cash basis against accrual basis', desc: 'Set sales collected, advances, expenses paid and prepaid: see the profit on each basis and the reconciliation between them.' },
    { id: 'dual', icon: '⚖️', title: 'Dual aspect: keep the equation balanced', desc: 'Record nine transactions of a new business and watch Assets = Liabilities + Capital hold after every one.' },
    { id: 'stock', icon: '🛡️', title: 'Conservatism: valuing closing stock', desc: 'Move cost and net realisable value: stock goes at the lower, a loss is provided for, a profit is not anticipated.' },
    { id: 'gstinv', icon: '🧾', title: 'GST invoice builder', desc: 'Quantity, price, trade discount and an example rate; same state or another state: CGST and SGST or IGST, and the entry for seller or buyer.' },
    { id: 'itc', icon: '🔗', title: 'Input tax credit: no tax on tax', desc: 'Follow one product through three sellers: tax paid at each stage under GST against a cascading model with no credit.' }
  ];

  var CARDS = [
    ['What is GAAP?', 'Generally Accepted Accounting Principles: the common rules accountants follow so that accounts are uniform, reliable and comparable.'],
    ['The three fundamental accounting assumptions (AS 1)', 'Going concern, consistency and accrual.'],
    ['When must a fundamental assumption be disclosed?', 'Only when it is not followed.'],
    ['Owner’s capital is a liability of the business: which concept?', 'Business entity.'],
    ['Staff skill is not recorded: which concept?', 'Money measurement.'],
    ['Fixed assets at cost less depreciation, not resale value', 'Going concern.'],
    ['Indian financial year', '1 April to 31 March.'],
    ['Cost of an asset includes…', 'Purchase price plus all costs to bring it into use: freight, installation, stamp duty, brokerage.'],
    ['Assets = Liabilities + Capital comes from…', 'The dual aspect concept.'],
    ['Advance received from a customer: revenue?', 'No. It is a liability until the goods are delivered (revenue recognition).'],
    ['Outstanding salary is charged to this year: which concept?', 'Matching (and accrual).'],
    ['Closing stock is valued at…', 'Cost or net realisable value, whichever is lower (conservatism, AS 2).'],
    ['A ₹150 stapler written off at once', 'Materiality.'],
    ['Entries backed by invoices and vouchers', 'Objectivity.'],
    ['Basis companies must follow', 'Accrual basis, with double entry (Companies Act, 2013).'],
    ['Who follows Ind AS?', 'Listed companies and unlisted companies with net worth of ₹250 crore or more, and their group companies.'],
    ['Same state sale at 18% GST (example)', 'CGST 9% + SGST 9%. Other state: IGST 18%.'],
    ['Main advantage of GST', 'Input tax credit removes cascading (tax on tax); one common national market.'],
    ['Current GST rates (from 22 Sept 2025)', '5% and 18%; 40% on luxury and sin goods. The 12% and 28% slabs were removed.']
  ];

  /* ------------------------------------------------------------------ tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks + '/' + ANA.theory : '12/80', 'unit marks (with Chapter 1)'], [T.length, 'topics'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 2 gives the rules behind every entry you will make. Each later treatment has a concept behind it: drawings (business entity), depreciation (going concern), outstanding expenses (matching), closing stock at the lower value (conservatism). Learn each concept with one example and you can answer both the theory and the “which concept?” questions.</p>' +
      '<ol class="oc-steps"><li><b>GAAP and the three fundamental assumptions.</b> Going concern, consistency, accrual, and the disclosure rule of AS 1.</li>' +
      '<li><b>The basic concepts.</b> Topics 2 to 7, from business entity to objectivity: meaning, an example, and what happens if it is broken. Then do the concept lab.</li>' +
      '<li><b>System and basis.</b> Double entry against single entry; cash basis against accrual basis, with the dual aspect and cash-accrual labs.</li>' +
      '<li><b>Standards.</b> AS and Ind AS: objectives, advantages, limitations and who follows which.</li>' +
      '<li><b>GST.</b> Characteristics and advantages, CGST and SGST against IGST, input tax credit. Finish with the two GST labs and the memory cards.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Going concern, Consistency, Accrual', 'the three fundamental assumptions'], ['Assets = Liabilities + Capital', 'dual aspect'], ['Stock: lower of cost and NRV', 'conservatism'], ['Revenue when earned, expense when incurred', 'accrual, revenue recognition and matching'], ['Same state: CGST + SGST', 'other state: IGST'], ['Ind AS: listed and ₹250 crore+ companies', 'others: AS']].map(function (x) { return '<div class="oc-card"><div class="oc-eq">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Concepts in situations</h3><p>This chapter and Chapter 1 together make ' + esc(ANA ? ANA.unit_name : 'Unit 1') + ', worth ' + (ANA ? ANA.unit_marks : 12) + ' of the ' + (ANA ? ANA.theory : 80) + ' theory marks. Expect “name the concept” MCQs, assertion-reason, and 3 or 4-mark answers on concepts, bases, standards and GST.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Practice</span><h3 style="margin-top:8px">Six labs</h3><p>A concept checker, a cash and accrual calculator, an accounting equation board, a stock valuation lab, a GST invoice builder and an input tax credit chain. Names and figures are made up for practice.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.lab; })[0], k = T.indexOf(t);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (k + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules, formats and formulas</h3>' + tb(['Rule, term or formula', 'When to use it'], t.f.map(function (f) { return ['<b style="color:var(--navy)">' + esc(f[0]) + '</b>', esc(f[1])]; })) +
      '<h3 class="oc-sub">✏️ Worked examples</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + esc(e.q) + '</b></p><div style="margin-top:8px">' + e.a + '</div></div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (k > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[k - 1].id + '">← Previous topic</button>' : '') + (k < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[k + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var C = [['Business entity', 'business separate from owner', 'owner’s personal bill is drawings', 'law treats a sole trader and business as one: accounting rule only'], ['Money measurement', 'record only what can be measured in money', 'staff skill not recorded', 'ignores inflation'], ['Going concern', 'business will continue', 'assets at cost less depreciation', 'business closing: realisable values'], ['Accounting period', 'life cut into equal periods', 'year 1 April to 31 March', 'profit of a period is an estimate'], ['Cost', 'assets at acquisition cost', 'land at ₹10,80,000 though worth more', 'closing stock: lower of cost and NRV'], ['Dual aspect', 'every transaction has two equal effects', 'A = L + C', 'both effects can be on one side'], ['Revenue recognition', 'revenue when earned', 'credit sale in March is March revenue', 'advance received is a liability'], ['Matching', 'expenses matched with revenue of the same period', 'outstanding salary charged', 'period costs matched with the period'], ['Full disclosure', 'disclose all material facts', 'contingent liability in notes', 'immaterial details need not be disclosed'], ['Consistency', 'same methods every year', 'same depreciation method', 'change allowed for good reason, disclosed'], ['Conservatism', 'anticipate no profit, provide for all losses', 'provision for doubtful debts', 'excess creates secret reserves'], ['Materiality', 'record what affects decisions', 'stapler written off', 'small items can be material by nature'], ['Objectivity', 'entries backed by verifiable evidence', 'invoice, voucher', 'estimates still needed for depreciation']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every concept, rule, formula and difference table of Chapter 2 on one page. Print it or copy it into your notebook.</p>' +
      '<h3 class="oc-sub">Formulas, with when to use them</h3>' + tb(['Formula', 'Use it when'], [['Assets = Liabilities + Capital', 'checking the dual effect of any transaction'], ['Cost of asset = Price + all costs to bring it into use', 'recording a new asset (cost concept)'], ['Closing stock = lower of cost and net realisable value', 'valuing stock (conservatism, AS 2)'], ['Accrual profit = Revenue earned − Expenses incurred', 'profit of a period (accrual basis)'], ['Cash profit = Cash received from revenue − Cash paid for expenses', 'profit on the cash basis'], ['GST = Taxable value (after trade discount) × rate', 'any GST invoice'], ['CGST = SGST = rate ÷ 2 (intra-state); IGST = full rate (inter-state)', 'deciding which GST applies'], ['Net GST payable = Output GST − Input tax credit', 'tax paid at each stage']].map(function (r) { return ['<span class="oc-mono" style="font-weight:600;color:var(--navy)">' + esc(r[0]) + '</span>', esc(r[1])]; })) +
      '<h3 class="oc-sub">The basic accounting concepts</h3>' + tb(['Concept', 'Meaning', 'Example', 'Watch out'], C.map(function (r) { return ['<b>' + esc(r[0]) + '</b>', esc(r[1]), esc(r[2]), esc(r[3])]; })) +
      '<h3 class="oc-sub">Fundamental accounting assumptions (AS 1)</h3>' + tb(['Assumption', 'Meaning', 'Disclosure'], [['Going concern', 'business continues in the foreseeable future', 'only if not followed'], ['Consistency', 'same policies every year', 'only if not followed'], ['Accrual', 'record when earned or incurred', 'only if not followed']]) +
      '<h3 class="oc-sub">Difference tables</h3>' + tb(['Basis', 'Cash basis', 'Accrual basis'], [['Revenue recorded', 'when cash is received', 'when earned'], ['Expenses recorded', 'when cash is paid', 'when incurred'], ['Outstanding and prepaid items', 'ignored', 'adjusted'], ['Profit shown', 'may be misleading', 'true profit of the period'], ['Simplicity', 'simple', 'needs estimates and judgement'], ['Legal status', 'not allowed for companies', 'required for companies']]) +
      '<div style="height:12px"></div>' + tb(['Basis', 'Double entry system', 'Single entry system'], [['Records', 'both aspects of every transaction', 'mainly cash and personal accounts'], ['Trial balance', 'can be prepared', 'cannot be prepared'], ['Profit and position', 'accurate profit and loss account and balance sheet', 'profit only estimated (statement of affairs, Chapter 10)'], ['Accepted by law', 'yes, required for companies', 'not for companies'], ['Cost', 'costlier, needs trained staff', 'cheap and simple']]) +
      '<div style="height:12px"></div>' + tb(['Basis', 'Accounting Standards (AS)', 'Indian Accounting Standards (Ind AS)'], [['Based on', 'Indian practice; framed by ICAI’s Accounting Standards Board', 'converged with IFRS'], ['Notified for companies by', 'Ministry of Corporate Affairs (Companies (Accounting Standards) Rules)', 'Ministry of Corporate Affairs (Companies (Indian Accounting Standards) Rules, 2015)'], ['Applies to', 'companies below the Ind AS limits; non-company entities (AS of the ICAI)', 'listed companies, unlisted companies with net worth ₹250 crore or more, and their group companies'], ['Example', 'AS 2 Valuation of Inventories', 'Ind AS 2 Inventories']]) +
      '<h3 class="oc-sub">Accounting Standards: objectives, advantages and limitations</h3>' + tb(['Objectives', 'Advantages', 'Limitations'], [['uniform accounting practices', 'reduce confusing alternative methods', 'can be rigid'], ['comparability between firms and years', 'help users compare and decide', 'cannot cover every situation'], ['reliability and credibility', 'add credibility to statements', 'work within the law, which overrides them'], ['less scope for manipulation', 'make auditing and supervision easier', 'choice still remains in some standards']]) +
      '<h3 class="oc-sub">GST at a glance</h3><p class="oc-small" style="margin:0 0 8px">Current rates (GST 2.0, from 22 September 2025): two main slabs, 5% and 18%, and a special 40% rate on luxury and sin goods; the old 12% and 28% slabs were removed. The NCERT book still shows 12% and 28% in its examples: in an exam, use the rate the question gives.</p>' + tb(['Type', 'When', 'Levied by', 'Example at 18%'], [['CGST', 'intra-state supply', 'Central Government', '9%'], ['SGST', 'intra-state supply', 'State Government', '9%'], ['UTGST', 'supply within a Union Territory without a legislature', 'Union Territory (with CGST)', '9%'], ['IGST', 'inter-state supply and imports', 'Central Government (shared with the consuming state)', '18%']]) +
      '<div style="height:12px"></div>' + tb(['Characteristics of GST', 'Advantages of GST'], [['destination based: tax goes to the consuming state', 'removes cascading through input tax credit'], ['dual: Centre and states tax the same supply', 'one common national market'], ['multi-stage, on value added', 'simpler, online registration and returns'], ['one tax for goods and services, replacing many', 'less tax evasion: credit needs matching invoices'], ['rates set by the GST Council; GSTIN of 15 characters', 'lower cost for business, better competitiveness']]) +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Decide first, then tap or move a slider and check. Each lab targets a point students often get wrong and shows the working. All names and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    SIM[cur.id].update();
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, LC = L.chapters || {}, tot = ANA.theory || 80;
    var bars = (ANA.units || []).map(function (u) {
      var me = u.n === ANA.unit_n;
      return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:14px;flex-wrap:wrap"><span>' + (me ? '<b>' + esc(u.name) + '</b> <span class="oc-tag or">this chapter’s unit</span>' : esc(u.name)) + '</span><b>' + u.marks + ' of ' + tot + '</b></div><div style="height:12px;background:#eee8da;border-radius:99px;overflow:hidden;margin-top:4px"><div style="height:100%;width:' + Math.min(100, u.marks / tot * 100) + '%;background:' + (me ? 'var(--or)' : 'var(--navy)') + '"></div></div></div>';
    }).join('');
    var chs = (ANA.unit_chapters || []).map(function (c) { var id = 'ch' + c.n, me = id === ANA.chapter, url = LC[id]; return '<li>' + (me ? '<b>Chapter ' + c.n + ': ' + esc(c.title) + '</b> (this page)' : url ? '<a href="' + url + '">Chapter ' + c.n + ': ' + esc(c.title) + '</a>' : 'Chapter ' + c.n + ': ' + esc(c.title) + ' (coming soon)') + '</li>'; }).join('');
    var html = '<h2 class="oc-sec">Exam weight: how much this chapter counts</h2><p class="oc-lead">Class 11 has no board exam. Your school sets the annual paper on the CBSE course structure for Accountancy (055): a theory paper of ' + tot + ' marks (3 hours) and a project of ' + ANA.project + ' marks.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">This unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + '</div><p>of ' + tot + ' theory marks for ' + esc(ANA.unit_name) + ' (' + esc(ANA.part) + ')</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Theory paper</span><div class="oc-big" style="margin-top:8px">' + tot + '</div><p>marks, 3 hours, set by your school</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Project</span><div class="oc-big" style="margin-top:8px">' + ANA.project + '</div><p>marks for project work</p></div></div>' +
      '<h3 class="oc-sub">📊 Marks by unit (CBSE 2025-26)</h3><div class="oc-card">' + bars + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter, and each school sets its own Class 11 paper. So the ' + ANA.unit_marks + ' marks are shared by all the chapters of this unit; treat them as a guide, and ask your teacher for your school’s blueprint.</p>' +
      '<h3 class="oc-sub">Chapters that share these ' + ANA.unit_marks + ' marks</h3><ul class="oc-list">' + chs + '</ul>' +
      '<h3 class="oc-sub">Question typology (suggested by CBSE)</h3>' + tb(['Type of question', 'Marks', 'Share'], (ANA.typology || []).map(function (t) { return [esc(t.type), String(t.marks), t.pct + '%']; }), [1, 2]) +
      '<h3 class="oc-sub">Project work (' + ANA.project + ' marks): the options</h3><ol class="oc-list" style="padding-left:20px">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
      '<p class="oc-note">Unit 1 is mostly theory, so it carries many of the remembering and understanding marks. Chapter 2 concepts are also tested indirectly all year: outstanding expenses, closing stock and depreciation questions in Unit 3 all rest on them.</p>' +
      '<h3 class="oc-sub">🏋️ Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where commerce with accountancy can lead: CA, CMA, CS, B.Com, BBA and more.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer aloud, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Chapter 2</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    var li = function (a, m) { return a.map(function (t) { return '<li>' + m + ' ' + esc(t) + '</li>'; }).join(''); };
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Chapter 2 is about naming the right concept and explaining it with an example. Examiners give a situation and ask which concept is followed or violated: read the situation for the key word (owner, money, continue, cost, two effects, earned, period, disclose, same method, loss, small, evidence).</p>' +
      '<h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' + ['The meaning of GAAP and why it is needed.', 'The three fundamental assumptions of AS 1 and the disclosure rule.', 'All thirteen basic concepts, each with a one-line meaning and an example.', 'Double entry against single entry, with three bases of difference.', 'Cash basis against accrual basis, with a short numerical.', 'Objectives, advantages and limitations of Accounting Standards; who follows AS and who follows Ind AS.', 'Five characteristics and five advantages of GST; CGST, SGST and IGST with an example.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">How to score</span><ul class="oc-list" style="margin-top:10px">' + li(['“Which concept?” questions: name the concept and add one line linking it to the situation.', 'Explain a concept in three parts: meaning, example, effect if broken.', 'Difference questions: a table with a “Basis” column, at least three rows for 3 marks.', 'GST numericals: show taxable value after trade discount, then the tax split, with ₹ and Indian commas.', 'Where an entry is shown, write “Dr” and “To” properly and add a narration in brackets.', 'Assertion-reason: judge each statement first, then whether the reason explains the assertion.'], '✅') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Common traps</span><ul class="oc-list" style="margin-top:10px">' + li(['Listing all concepts as fundamental assumptions: there are only three.', 'Saying going concern must always be disclosed.', 'Treating an advance from a customer as sales.', 'Valuing stock at market price when it is above cost.', 'Saying consistency means a method can never change.', 'CGST and SGST on an inter-state sale.', 'GST on the list price before trade discount.', 'Saying Ind AS applies to every company.'], '⚠️') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topic 1: GAAP and the fundamental assumptions. Write the AS 1 table from memory.'], ['Days 2 and 3', 'Topics 2 to 7: the thirteen concepts. Make one example of your own for each, then do the concept lab twice.'], ['Days 4 and 5', 'Topics 8 and 9: double entry and the bases, with the dual aspect and cash-accrual labs. Then Topic 10: AS and Ind AS.'], ['Days 6 and 7', 'Topic 11: GST, with the invoice and input tax credit labs. All memory cards, and a timed set of ten situation questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Looking ahead: Chapters 3 to 10 apply these concepts in every entry, and Class 12 uses them again for partnership firms and companies.</p>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('#tabs .oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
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
    if (d.act) { var sm = SIM[state.sim]; if (sm && sm.act) sm.act(d.act); return rerender(); }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = FMT[k] ? FMT[k](S[k]) : S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
