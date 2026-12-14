/* Accountancy Studio (Class 11) · Chapter 10 · Incomplete Records (members).
   Meaning and features of incomplete records, reasons for keeping them, their limitations, and finding profit or loss by the statement of
   affairs method (the conversion method is excluded by the syllabus), with drawings, additional capital and the statement of profit or loss,
   and the difference between a statement of affairs and a balance sheet.
   Syllabus: CBSE 2025-26, Class XI Accountancy (055), Unit 3, “Incomplete Records: features, reasons and limitations. Ascertainment of
   profit/loss by statement of affairs method (excluding conversion method)”. The rationalised NCERT book may not carry this as a chapter,
   so no NCERT chapter number is claimed. Names and figures are made up for practice. Static data; nothing is stored or sent. */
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
  var NUM = 'class="oc-mono" style="text-align:right;white-space:nowrap"';
  var SPN = '<span class="oc-mono" style="text-align:right;white-space:nowrap">';
  function tbl(head, rows, minw) {
    return '<div class="oc-scroll"><table class="oc-tbl"' + (minw ? ' style="min-width:' + minw + 'px"' : '') + '><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  /* two-sided statement: rows [label, inner, outer, mark] */
  function fa(title, hl, hr, L, R, totL, totR) {
    var n = Math.max(L.length, R.length), cell = function (r) {
      if (!r) return '<td></td><td></td><td></td>';
      return '<td' + (r[3] ? ' style="background:#fff4e0"' : '') + '>' + esc(r[0]) + '</td><td ' + NUM + '>' + amt(r[1]) + '</td><td ' + NUM + '>' + amt(r[2]) + '</td>';
    };
    var h = '<div class="oc-scroll"><table class="oc-tbl" style="min-width:600px"><tr><th colspan="6" style="text-align:left">' + esc(title) + '</th></tr><tr><th>' + hl + '</th><th style="text-align:right">₹</th><th style="text-align:right">₹</th><th>' + hr + '</th><th style="text-align:right">₹</th><th style="text-align:right">₹</th></tr>';
    for (var i = 0; i < n; i++) h += '<tr>' + cell(L[i]) + cell(R[i]) + '</tr>';
    return h + '<tr><td></td><td></td><td ' + NUM + '><b>' + amt(totL) + '</b></td><td></td><td></td><td ' + NUM + '><b>' + amt(totR) + '</b></td></tr></table></div>';
  }
  /* vertical statement: rows [label, amount, bold] */
  function vst(title, rows) {
    return '<div class="oc-scroll"><table class="oc-tbl" style="min-width:420px"><tr><th colspan="2" style="text-align:left">' + esc(title) + '</th></tr><tr><th>Particulars</th><th style="text-align:right">₹</th></tr>' +
      rows.map(function (r) { return '<tr' + (r[2] ? ' style="background:#fff4e0"' : '') + '><td>' + (r[2] ? '<b>' + esc(r[0]) + '</b>' : esc(r[0])) + '</td><td ' + NUM + '>' + (r[2] ? '<b>' + amt(r[1]) + '</b>' : amt(r[1])) + '</td></tr>'; }).join('') + '</table></div>';
  }
  function sumOuter(rows) { return rows.reduce(function (s, r) { return s + (typeof r[2] === 'number' ? r[2] : 0); }, 0); }
  /* statement of profit or loss from the four figures; ioc = interest on capital */
  function plRows(oc, cc, dr, ad, ioc) {
    var adj = cc + dr - ad, p = adj - oc, rows = [['Capital at the end of the year', cc], ['Add: Drawings during the year', dr], ['', cc + dr], ['Less: Additional capital introduced during the year', ad], ['Adjusted closing capital', adj, 1], ['Less: Capital at the beginning of the year', oc], [p >= 0 ? 'Profit for the year' + (ioc ? ' before interest on capital' : '') : 'Loss for the year' + (ioc ? ' before interest on capital' : ''), Math.abs(p), 1]];
    if (ioc) { var n = p - ioc; rows.push(['Less: Interest on capital', ioc]); rows.push([n >= 0 ? 'Net profit for the year' : 'Net loss for the year', Math.abs(n), 1]); }
    return rows;
  }

  /* ------------------------------------------------------------------ Arjun Stores: the two statements of affairs */
  var OPEN = { L: [['Creditors', 35000], ['Bills payable', 5000]], A: [['Cash in hand', 8000], ['Cash at bank', 22000], ['Debtors', 40000], ['Stock', 50000], ['Furniture', 30000]] };
  function two(o) {
    var oa = OPEN.A.reduce(function (s, x) { return s + x[1]; }, 0), ol = OPEN.L.reduce(function (s, x) { return s + x[1]; }, 0), oc = oa - ol;
    var pdd = Math.round(o.deb * o.pp / 100), df = Math.round(30000 * o.dr / 100), dm = Math.round(40000 * o.dr / 100 * 6 / 12);
    var A = [['Cash in hand', '', 12000], ['Cash at bank', '', 30000], ['Debtors', o.deb, ''], ['Less: Provision for doubtful debts (' + o.pp + '%)', pdd, o.deb - pdd, 1], ['Stock', '', o.stk], ['Furniture', 30000, ''], ['Less: Depreciation (' + o.dr + '%)', df, 30000 - df, 1], ['Machinery (bought 1 October 2025)', 40000, ''], ['Less: Depreciation (' + o.dr + '% for 6 months)', dm, 40000 - dm, 1]];
    var L = [['Creditors', '', o.cr], ['Loan from bank', '', 20000], ['Outstanding rent', '', 2000, 1]];
    var ca = sumOuter(A), cl = sumOuter(L), cc = ca - cl;
    if (cc >= 0) L.push(['Capital (balancing figure)', '', cc]); else A.push(['Deficiency (capital is negative)', '', -cc]);
    var OL = OPEN.L.map(function (x) { return [x[0], '', x[1]]; }).concat([['Capital (balancing figure)', '', oc]]), OA = OPEN.A.map(function (x) { return [x[0], '', x[1]]; });
    var dr = o.dm * 12, ioc = Math.round(oc * o.ir / 100), p = cc + dr - o.ac - oc, np = p - ioc;
    return { OL: OL, OA: OA, ot: oa, L: L, A: A, ct: Math.max(ca, cl), oc: oc, cc: cc, dr: dr, ad: o.ac, ioc: ioc, p: p, np: np, pdd: pdd, df: df, dm: dm };
  }
  var EX0 = { deb: 60000, stk: 65000, cr: 42000, dm: 2000, ac: 15000, dr: 10, pp: 5, ir: 5 };
  var W0 = two(EX0);
  function twoHtml(R) {
    return fa('Statement of Affairs of Arjun Stores as at 1 April 2025', 'Liabilities', 'Assets', R.OL, R.OA, R.ot, R.ot) + '<div style="height:10px"></div>' +
      fa('Statement of Affairs of Arjun Stores as at 31 March 2026', 'Liabilities', 'Assets', R.L, R.A, R.ct, R.ct) + '<div style="height:10px"></div>' +
      vst('Statement of Profit or Loss for the year ended 31 March 2026', plRows(R.oc, R.cc, R.dr, R.ad, R.ioc));
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'meaning', icon: '🧩', name: 'Meaning and features of incomplete records',
      idea: 'Many small shops do not keep a full double entry set of books. They keep a cash book, a record of debtors and creditors, perhaps a bank pass book, and little else. Such records are called incomplete records (sometimes “single entry system”, though it is not a system at all: some transactions are recorded in full, some in part, some not at all). Because there is no complete ledger, a trial balance cannot be drawn up, so a proper profit and loss account and balance sheet cannot be prepared from the books. The owner still needs to know the profit for the year, so it is worked out from the change in capital: the statement of affairs method.',
      f: [['Incomplete records', 'books not kept fully on the double entry system'], ['Usually kept: cash book and personal accounts (debtors, creditors)', 'what is normally available'], ['Usually missing: real and nominal accounts', 'no full record of assets, expenses and incomes'], ['No trial balance, so no proper final accounts', 'the main consequence']],
      ex: [{ q: 'Meena runs a small stationery shop. She keeps a cash book and a notebook of what customers owe and what she owes suppliers. She has no ledger accounts for rent, furniture or salaries. Are her records complete? Can she prepare a trial balance?',
        a: 'Her records are incomplete: only the cash book and personal accounts are kept, real and nominal accounts are missing. Without every ledger account there is nothing to list, so she cannot prepare a trial balance, and the arithmetical accuracy of her books cannot be checked. She can still find her profit by comparing her capital at the start and end of the year.' }],
      rules: [['Incomplete records usually mean a cash book plus personal accounts', 'The exact set differs from one business to another: there is no fixed pattern.'], ['Personal and business transactions are often mixed', 'The proprietor may pay household bills from the shop’s cash: these are drawings and must be separated.'], ['Some figures have to be estimated', 'Stock, debtors and asset values are often taken from memory, a count or invoices, not from ledger balances.']],
      hooks: [['“Cash book plus people, no things and no nominals”', 'Cash and personal accounts are kept; real and nominal accounts are not.'], ['“No ledger, no trial balance”', 'The chain that makes the records incomplete.']],
      mist: ['Calling incomplete records a “system” of accounting with fixed rules.', 'Thinking incomplete records mean no records at all.', 'Saying a trial balance can be drawn up from incomplete records.'],
      board: 'MCQ and 1-mark questions on the meaning; 3-mark short answers listing features. Assertion-reason: a trial balance cannot be prepared because the double entry is not complete.',
      sim: 'cases' },

    { id: 'features', icon: '📌', name: 'Features of incomplete records',
      idea: 'Six features are listed in most textbooks. It is not a complete system of double entry. Usually only the cash book and personal accounts are kept. Personal and business transactions are mixed. A trial balance cannot be prepared, so arithmetical accuracy cannot be checked. Profit or loss can only be estimated, and a balance sheet cannot be prepared from the books (a statement of affairs is prepared instead). The method differs from firm to firm, because each owner keeps what suits him.',
      f: [['Not a complete double entry system', 'feature 1'], ['Cash book and personal accounts usually maintained', 'feature 2'], ['Mixing of personal and business transactions', 'feature 3'], ['Trial balance cannot be prepared', 'feature 4: arithmetical accuracy not checked'], ['Profit only estimated; statement of affairs in place of a balance sheet', 'feature 5'], ['No uniformity: differs from firm to firm', 'feature 6'], ['Information from source documents (invoices, bank pass book) and memory', 'how missing figures are found']],
      ex: [{ q: 'State any four features of incomplete records.',
        a: '(1) The records are not kept on the double entry system in full. (2) Usually only a cash book and personal accounts of debtors and creditors are kept. (3) Personal transactions of the owner are often mixed with those of the business. (4) A trial balance cannot be prepared, so the arithmetical accuracy of the books cannot be checked. Any two of: profit can only be estimated, a balance sheet cannot be prepared (a statement of affairs is), and the method differs from firm to firm, would also earn marks.' }],
      rules: [['A feature describes what the records are like', 'A reason says why a business chooses them; a limitation says what goes wrong. Keep the three lists separate in answers.'], ['Write each feature as one full sentence', 'Headings alone (“mixing”) do not earn full marks.']],
      hooks: [['“Not double, cash and people, mixed, no trial, no true profit, no uniformity”', 'The six features in order.']],
      mist: ['Listing a limitation (such as “not accepted by tax authorities”) as a feature.', 'Writing one-word answers with no explanation.'],
      board: '3-mark question: state three or four features. Also asked as a case: identify the features from a description of a shop.',
      sim: 'cases' },

    { id: 'reasons', icon: '🤔', name: 'Reasons for keeping incomplete records',
      idea: 'Why would anyone keep incomplete records? Because they are simple and cheap. Small traders such as hawkers, small shops and service providers often lack the accounting knowledge for double entry, cannot afford an accountant, and want a quick, easy record of cash and of who owes what. Keeping fewer books also takes less time.',
      f: [['Simple: anyone can keep it', 'no knowledge of double entry needed'], ['Economical: less cost', 'no trained accountant needed'], ['Takes less time', 'fewer books, fewer entries'], ['Suits small businesses', 'few transactions, mostly cash'], ['Flexible', 'the owner keeps only what he needs']],
      ex: [{ q: 'Arjun sells vegetables from a cart and keeps only a cash diary. Give two reasons why he keeps incomplete records.',
        a: '(1) He does not know the double entry system and the cash diary is simple to keep. (2) His business is small with few, mostly cash transactions, so a full set of books and an accountant would cost more than they are worth. Less time spent on records is a third reason.' }],
      rules: [['Reasons are advantages seen by the owner', 'They are not advantages for outsiders such as banks or tax authorities, who prefer full books.'], ['Most suitable for small, cash-based businesses', 'A company must keep full books under the Companies Act; incomplete records are not allowed for it.']],
      hooks: [['“Simple, cheap, quick, small”', 'The four reasons.']],
      mist: ['Giving “profit can be found accurately” as a reason: it cannot.', 'Mixing reasons with features.'],
      board: '3-mark short answer: reasons for incomplete records; MCQ on which business is most likely to keep them.',
      sim: 'cases' },

    { id: 'limits', icon: '⚠️', name: 'Limitations of incomplete records',
      idea: 'The price of simplicity is unreliable information. Without a trial balance, errors go undetected. Without nominal accounts, the true profit cannot be found, only an estimate. Without real accounts, assets cannot be properly valued, and a true balance sheet cannot be drawn up. Fraud and theft are hard to detect. Tax authorities and banks do not accept such records easily, and when a business is sold, its goodwill is hard to value. Performance cannot be compared reliably from year to year.',
      f: [['Arithmetical accuracy cannot be checked', 'no trial balance'], ['True profit or loss cannot be found', 'no nominal accounts, only an estimate from capital'], ['Financial position cannot be judged correctly', 'only a statement of affairs, partly on estimates'], ['Difficult to value assets and goodwill', 'no real accounts'], ['Not acceptable to tax authorities, difficult to raise loans', 'outsiders distrust the figures'], ['Fraud and theft hard to detect', 'no internal checks'], ['Difficult to compare and plan', 'figures from year to year are not reliable']],
      ex: [{ q: 'Give three limitations of incomplete records.',
        a: '(1) A trial balance cannot be prepared, so the arithmetical accuracy of the books cannot be checked. (2) The true profit cannot be found, because nominal accounts are not kept: profit is only estimated from the change in capital. (3) Tax authorities and banks do not readily accept the figures, so the business may face difficulty with assessment or loans.' }],
      rules: [['A limitation says what cannot be done or what goes wrong', 'Begin with “cannot” or “difficult to” and give the reason.'], ['The statement of affairs method gives profit, but not how it was made', 'You learn how much the capital grew, not the sales, gross profit or expenses that produced it.']],
      hooks: [['“No check, no true profit, no true position, no trust”', 'Four limitations in four words each.']],
      mist: ['Giving “cheap to maintain” as a limitation.', 'Writing “profit cannot be found at all”: it can be estimated.'],
      board: '3 or 4-mark short answer listing limitations; assertion-reason (for example: incomplete records are not accepted by tax authorities because the figures are not reliable).',
      sim: 'cases' },

    { id: 'soa', icon: '📋', name: 'The statement of affairs',
      idea: 'A statement of affairs is a statement of the assets and liabilities of a business on a given date, prepared from incomplete records, with capital as the balancing figure. It looks like a balance sheet, but the figures come from cash book balances, lists of debtors and creditors, a stock count, invoices and estimates, not from ledger balances. Capital = Assets − Liabilities. If liabilities are more than assets, the balancing figure is a deficiency, shown on the assets side.',
      f: [['Capital = Total assets − Total liabilities', 'capital on any date, as the balancing figure'], ['Statement of Affairs as at (date): Liabilities | ₹ | Assets | ₹', 'two-sided format, like a balance sheet'], ['Deficiency = Liabilities − Assets', 'when liabilities are more than assets: shown on the assets side'], ['Include only business assets and liabilities', 'leave out the proprietor’s private assets and debts']],
      ex: [{ q: 'Arjun Stores, 1 April 2025: cash in hand ₹8,000, cash at bank ₹22,000, debtors ₹40,000, stock ₹50,000, furniture ₹30,000, creditors ₹35,000, bills payable ₹5,000. Find the capital.',
        a: 'Assets = ₹8,000 + ₹22,000 + ₹40,000 + ₹50,000 + ₹30,000 = ₹1,50,000. Liabilities = ₹35,000 + ₹5,000 = ₹40,000. Capital = ₹1,50,000 − ₹40,000 = ₹1,10,000.',
        h: fa('Statement of Affairs of Arjun Stores as at 1 April 2025', 'Liabilities', 'Assets', W0.OL, W0.OA, W0.ot, W0.ot) }],
      rules: [['Capital is always the balancing figure', 'Exception: if the opening capital is given and the closing statement is asked, capital is still found as the balancing figure of the closing statement, never copied from the opening one.'], ['Leave out personal assets and liabilities', 'The proprietor’s house or personal loan is not part of the business, by the business entity concept.'], ['Bank overdraft is a liability; cash at bank is an asset', 'Read the bank balance carefully: an overdraft (Cr balance in the pass book) goes on the liabilities side.']],
      hooks: [['“Assets minus liabilities, capital balances”', 'The whole statement in one line.'], ['“Business only”', 'Private property stays out.']],
      mist: ['Including the proprietor’s house or private savings in assets.', 'Showing a bank overdraft as an asset.', 'Forgetting outstanding expenses or prepaid items in a closing statement.'],
      board: 'Prepare a statement of affairs to find opening or closing capital: part of a 4 to 6-mark numerical question.',
      sim: 'soa' },

    { id: 'soabs', icon: '⚖️', name: 'Statement of affairs and balance sheet: the difference',
      idea: 'The two look alike: liabilities on the left, assets on the right, capital on the liabilities side. The difference lies in where the figures come from and what the statement is for. A balance sheet is prepared from ledger balances of a complete double entry system that has been checked by a trial balance; its capital comes from the capital account. A statement of affairs is prepared from incomplete records and estimates; its capital is just the balancing figure. So a balance sheet is reliable and shows the financial position; a statement of affairs is an estimate whose main use is to find capital.',
      f: [['Basis: ledger balances (BS) / incomplete records and estimates (SoA)', 'where the figures come from'], ['Objective: show financial position (BS) / find capital (SoA)', 'what the statement is for'], ['Capital: from the capital account (BS) / balancing figure (SoA)', 'how capital is found'], ['Reliability: reliable (BS) / less reliable (SoA)', 'how far it can be trusted'], ['Omissions: hard to omit an item (BS) / items easily omitted (SoA)', 'because there is no ledger to cross-check'], ['System: double entry (BS) / incomplete records (SoA)', 'the accounting system behind it']],
      ex: [{ q: 'Distinguish between a statement of affairs and a balance sheet on three bases.',
        a: 'See the table: basis of preparation, objective and how capital is found are the three most asked. Write each difference as a pair, one sentence for each statement, under a heading for the basis.',
        h: tbl(['Basis', 'Statement of affairs', 'Balance sheet'], [['Basis of preparation', 'Incomplete records, partly estimates', 'Ledger balances of a full double entry system'], ['Objective', 'To find the capital of the business', 'To show the true financial position'], ['Capital', 'Balancing figure (assets − liabilities)', 'Taken from the capital account'], ['Reliability', 'Less reliable', 'Reliable'], ['Omission of items', 'Easy to omit an item unnoticed', 'Hard to omit: the trial balance and ledger would show it'], ['Accounting system', 'Incomplete records', 'Double entry system']].map(function (r) { return ['<b>' + r[0] + '</b>', r[1], r[2]]; }), 520) }],
      rules: [['Always give the basis of each difference', 'An answer that says only “SoA is less reliable” without the reason loses marks.'], ['Same layout, different purpose', 'Both put liabilities on the left and assets on the right.']],
      hooks: [['“Same face, different heart”', 'Looks alike, built from different records for a different purpose.'], ['“SoA capital balances; BS capital is recorded”', 'The single sharpest difference.']],
      mist: ['Saying a statement of affairs shows the true financial position.', 'Writing differences without a heading for the basis.'],
      board: '3 or 4-mark question: distinguish between a statement of affairs and a balance sheet on three or four bases.',
      sim: 'diff' },

    { id: 'profit', icon: '📈', name: 'Profit or loss by the statement of affairs method',
      idea: 'If the business kept every rupee of profit and the owner took nothing out and put nothing in, profit would be just closing capital minus opening capital. Two things spoil that: drawings take capital out (so add them back) and additional capital brings money in that is not profit (so take it out). Prepare a statement of affairs at the start and at the end of the year to find the two capitals, then a statement of profit or loss. If the answer is negative, it is a loss. The conversion method (rebuilding full accounts from incomplete records) is not in the CBSE syllabus.',
      f: [['Profit = Closing capital + Drawings − Additional capital − Opening capital', 'the statement of affairs method'], ['Loss = Opening capital + Additional capital − Drawings − Closing capital', 'the same formula when the result is negative'], ['Statement of Profit or Loss for the year ended (date)', 'vertical format: closing capital, add drawings, less additional capital, less opening capital'], ['Drawings include cash and goods taken by the owner', 'goods at cost'], ['Additional capital includes assets brought in by the owner', 'at their value']],
      ex: [{ q: 'Capital on 1 April 2025 ₹1,50,000; capital on 31 March 2026 ₹1,90,000. The proprietor withdrew ₹3,000 a month and brought in additional capital of ₹20,000. Find the profit.',
        a: 'Drawings = ₹3,000 × 12 = ₹36,000. Profit = ₹1,90,000 + ₹36,000 − ₹20,000 − ₹1,50,000 = ₹56,000.',
        h: vst('Statement of Profit or Loss for the year ended 31 March 2026', plRows(150000, 190000, 36000, 20000, 0)) },
        { q: 'Capital on 1 April 2025 ₹80,000; on 31 March 2026 ₹70,000. Drawings ₹12,000; additional capital ₹10,000. Find the profit or loss.',
          a: '₹70,000 + ₹12,000 − ₹10,000 − ₹80,000 = −₹8,000: a loss of ₹8,000. Capital fell by ₹10,000; ₹12,000 of that was drawings, but ₹10,000 new money came in, so trading lost ₹8,000.',
          h: vst('Statement of Profit or Loss for the year ended 31 March 2026', plRows(80000, 70000, 12000, 10000, 0)) }],
      rules: [['Add back drawings, take out additional capital', 'Both are changes in capital that are not profit or loss.'], ['A negative answer is a loss', 'Write “Loss for the year” and the amount without a minus sign.'], ['Drawings per month × 12', 'Check whether drawings were for the whole year or from a date.']],
      hooks: [['“Close, plus drawings, minus additional, minus open”', 'The order of the statement of profit or loss.'], ['“Drawings back in, new capital back out”', 'Undo the owner’s moves to see the trading result.']],
      mist: ['Adding additional capital instead of deducting it.', 'Deducting drawings instead of adding them back.', 'Using opening capital from the question when the opening statement of affairs gives a different figure.'],
      board: 'The 4 to 6-mark numerical: prepare opening and closing statements of affairs and the statement of profit or loss. Also short 3-mark questions with capitals given directly.',
      sim: 'profit' },

    { id: 'adjust', icon: '🛠️', name: 'Adjustments: depreciation, provisions, outstanding items and interest on capital',
      idea: 'Questions often add adjustments. Those that change the value of an asset or add a liability at the year end (depreciation, provision for doubtful debts, outstanding expenses, prepaid expenses, accrued income) are made in the closing statement of affairs, which lowers or raises the closing capital and so the profit. Interest on capital is different: for a sole proprietor it is a charge against profit (as in Chapter 9), so it is deducted in the statement of profit or loss to find the net profit. Interest on additional capital is counted only from the date it came in.',
      f: [['Depreciation, provision for doubtful debts', 'deduct from the asset in the closing statement of affairs'], ['Outstanding expenses, income received in advance', 'add as liabilities in the closing statement of affairs'], ['Prepaid expenses, accrued income', 'add as assets in the closing statement of affairs'], ['Interest on capital = capital × rate × months ÷ 12', 'deducted in the statement of profit or loss'], ['Net profit = Profit before interest on capital − Interest on capital', 'final line of the statement']],
      ex: [{ q: 'Arjun Stores. 1 April 2025: as in topic 5 (capital ₹1,10,000). 31 March 2026: cash ₹12,000, bank ₹30,000, debtors ₹60,000, stock ₹65,000, furniture ₹30,000, machinery bought on 1 October 2025 ₹40,000, creditors ₹42,000, loan from bank ₹20,000, rent outstanding ₹2,000. Drawings ₹2,000 a month; additional capital ₹15,000. Depreciate furniture and machinery at 10% p.a.; provision for doubtful debts 5%; interest on capital 5% on opening capital. Find the net profit.',
        a: 'Closing assets: cash ₹12,000 + bank ₹30,000 + debtors ₹57,000 (₹60,000 − ₹3,000) + stock ₹65,000 + furniture ₹27,000 (₹30,000 − ₹3,000) + machinery ₹38,000 (₹40,000 − ₹2,000 for six months) = ₹2,29,000. Liabilities ₹64,000. Closing capital ₹1,65,000. Profit before interest = ₹1,65,000 + ₹24,000 − ₹15,000 − ₹1,10,000 = ₹64,000. Interest on capital = 5% × ₹1,10,000 = ₹5,500. Net profit ₹58,500. Check: ₹1,10,000 + ₹15,000 + ₹5,500 + ₹58,500 − ₹24,000 = ₹1,65,000.',
        h: twoHtml(W0) }],
      rules: [['Adjust assets and liabilities in the closing statement, not the opening one', 'Unless the question says an opening figure was wrong or gives an opening provision.'], ['Interest on capital comes after the profit', 'It does not change the closing statement of affairs; it divides the profit between interest and net profit.'], ['Some books show depreciation and provisions in the statement of profit or loss instead', 'If the closing statement was prepared without them, deduct them there; the net profit comes out the same. Never deduct them in both places.']],
      hooks: [['“Values in the statement, interest in the profit”', 'Where each kind of adjustment goes.'], ['“Six months, half the depreciation”', 'Assets bought during the year.']],
      mist: ['Deducting depreciation both in the closing statement and in the statement of profit or loss.', 'Charging a full year’s depreciation on machinery bought in October.', 'Working interest on closing capital instead of opening capital.'],
      board: 'The full 6-mark question: two statements of affairs, adjustments and the statement of profit or loss with interest on capital.',
      sim: 'two' },

    { id: 'missing', icon: '🔎', name: 'Finding a missing figure and tricky items',
      idea: 'The same formula links five figures: opening capital, closing capital, drawings, additional capital and profit. Given any four, the fifth follows. Questions also hide traps: assets brought in by the owner are additional capital; goods taken for personal use are drawings; the owner’s private house is not a business asset; a loan from the owner’s spouse to the business is a business liability; a bank overdraft is a liability.',
      f: [['Opening capital = Closing capital + Drawings − Additional capital − Profit', 'opening capital missing'], ['Closing capital = Opening capital + Additional capital + Profit − Drawings', 'closing capital missing'], ['Drawings = Opening capital + Additional capital + Profit − Closing capital', 'drawings missing'], ['Additional capital = Closing capital + Drawings − Opening capital − Profit', 'additional capital missing'], ['Profit = Closing capital + Drawings − Additional capital − Opening capital', 'profit missing']],
      ex: [{ q: 'Closing capital ₹1,20,000; drawings ₹18,000; profit for the year ₹30,000; no additional capital. Find the opening capital.',
        a: 'Opening capital = ₹1,20,000 + ₹18,000 − ₹0 − ₹30,000 = ₹1,08,000. Check: ₹1,08,000 + ₹30,000 − ₹18,000 = ₹1,20,000.' },
        { q: 'During the year the owner brought his own computer worth ₹25,000 into the business and took goods costing ₹6,000 for home. How are they treated?',
          a: 'The computer is additional capital of ₹25,000 (it is in the closing statement of affairs as an asset, so it must be taken out of the profit). The goods are drawings of ₹6,000 (added back). Profit = Closing capital + (cash drawings + ₹6,000) − (other additional capital + ₹25,000) − Opening capital.' }],
      rules: [['Assets brought in are additional capital', 'Even though no cash came in.'], ['Goods taken are drawings', 'At cost.'], ['Owner’s private assets and debts stay out', 'A loan the business took from the owner’s wife, a friend or a bank is a business liability.']],
      hooks: [['“Four known, one found”', 'Rearrange the one formula.'], ['“Brought in: capital. Taken out: drawings.”', 'Cash, goods or assets alike.']],
      mist: ['Forgetting goods drawings when finding profit.', 'Leaving an asset brought in by the owner as profit.', 'Including the owner’s private car in the statement of affairs.'],
      board: 'Short 3-mark numericals: find opening capital, closing capital or drawings; MCQ on the treatment of assets brought in.',
      sim: 'missing' }
  ];

  /* ------------------------------------------------------------------ labs */
  var S = { oc: 150000, cc: 190000, dw: 36000, ad: 20000, ir: 0, deb: 60000, stk: 65000, cr: 42000, dm: 2000, ac: 15000, dr: 10, pp: 5, ir2: 5, unk: 'pr', moc: 108000, mcc: 120000, mdw: 18000, mad: 0, mpr: 30000 };
  var state = { tab: 'start', topic: 'meaning', sim: 'profit' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function showVal(v, fmt) { return fmt === 'r' ? inr(v) : fmt === '%' ? v + '%' : String(v); }
  function slider(k, label, min, max, step, fmt) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '" data-fmt="' + (fmt || '') + '">' + showVal(S[k], fmt) + '</b></label>'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function bars(items) { var mx = Math.max.apply(null, items.map(function (x) { return Math.abs(x[1]); }).concat([1])); return '<div class="oc-out">' + items.map(function (x) { return '<div style="margin:5px 0"><div class="oc-small">' + esc(x[0]) + '</div><div style="display:flex;align-items:center;gap:8px"><div style="height:16px;border-radius:6px;background:' + (x[2] || '#cfd6e4') + ';width:' + Math.max(2, Math.abs(x[1]) / mx * 70) + '%"></div><b class="oc-mono">' + inr(x[1]) + '</b></div></div>'; }).join('') + '</div>'; }
  var SIM = {};

  /* 1 · profit finder */
  SIM.profit = {
    html: function () { return slider('oc', 'Capital at the beginning of the year', 20000, 400000, 5000, 'r') + slider('cc', 'Capital at the end of the year', 20000, 400000, 5000, 'r') + slider('dw', 'Drawings during the year', 0, 120000, 1000, 'r') + slider('ad', 'Additional capital introduced', 0, 100000, 5000, 'r') + slider('ir', 'Interest on capital, % p.a. on opening capital', 0, 10, 1, '%') + '<div id="o-pf"></div>'; },
    update: function () {
      var o = $('#o-pf'); if (!o) return; var ioc = Math.round(S.oc * S.ir / 100), p = S.cc + S.dw - S.ad - S.oc, n = p - ioc;
      o.innerHTML = bars([['Opening capital', S.oc], ['Closing capital', S.cc], ['Drawings (added back)', S.dw, '#8fc1a4'], ['Additional capital (taken out)', S.ad, '#e8b4a0'], [n >= 0 ? 'Net profit' : 'Net loss', n, n >= 0 ? 'var(--ok)' : 'var(--bad)']]) +
        vst('Statement of Profit or Loss', plRows(S.oc, S.cc, S.dw, S.ad, ioc)) +
        '<div class="' + (n >= 0 ? 'oc-good' : 'oc-alert') + '">' + inr(S.cc) + ' + ' + inr(S.dw) + ' − ' + inr(S.ad) + ' − ' + inr(S.oc) + ' = ' + inr(p) + (ioc ? '; less interest on capital ' + inr(ioc) + ' = ' + inr(n) : '') + '. ' + (n >= 0 ? 'A net profit of ' + inr(n) + '.' : 'A net loss of ' + inr(-n) + ': the owner’s capital grew less than his own moves explain, or fell.') + '</div>';
    }
  };

  /* 2 · two statements of affairs */
  SIM.two = {
    html: function () { return '<p class="oc-small">Arjun Stores. The opening statement (1 April 2025) is fixed; set the closing figures and adjustments.</p>' + slider('deb', 'Debtors on 31 March 2026', 20000, 120000, 1000, 'r') + slider('stk', 'Stock on 31 March 2026', 20000, 150000, 1000, 'r') + slider('cr', 'Creditors on 31 March 2026', 10000, 100000, 1000, 'r') + slider('dm', 'Drawings per month', 0, 6000, 500, 'r') + slider('ac', 'Additional capital introduced', 0, 50000, 5000, 'r') + slider('dr', 'Depreciation on furniture and machinery, % p.a.', 0, 20, 5, '%') + slider('pp', 'Provision for doubtful debts, %', 0, 10, 1, '%') + slider('ir2', 'Interest on opening capital, % p.a.', 0, 10, 1, '%') + '<div id="o-tw"></div>'; },
    update: function () {
      var o = $('#o-tw'); if (!o) return; var R = two({ deb: S.deb, stk: S.stk, cr: S.cr, dm: S.dm, ac: S.ac, dr: S.dr, pp: S.pp, ir: S.ir2 }), chk = R.oc + R.ad + R.ioc + R.np - R.dr;
      o.innerHTML = twoHtml(R) + '<div class="oc-eq" style="margin-top:8px">Workings: provision ' + S.pp + '% of ' + inr(S.deb) + ' = ' + inr(R.pdd) + '; depreciation on furniture ' + S.dr + '% of ₹30,000 = ' + inr(R.df) + '; on machinery ' + S.dr + '% of ₹40,000 × 6/12 = ' + inr(R.dm) + '; drawings ' + inr(S.dm) + ' × 12 = ' + inr(R.dr) + '; interest ' + S.ir2 + '% of ' + inr(R.oc) + ' = ' + inr(R.ioc) + '.</div>' +
        '<div class="' + (chk === R.cc ? 'oc-good' : 'oc-alert') + '">Check: opening capital ' + inr(R.oc) + ' + additional ' + inr(R.ad) + ' + interest ' + inr(R.ioc) + ' + net ' + (R.np >= 0 ? 'profit ' : 'loss ') + inr(R.np) + ' − drawings ' + inr(R.dr) + ' = ' + inr(chk) + (chk === R.cc ? ', the closing capital.' : ', which does not match.') + '</div>';
    }
  };

  /* 3 · statement of affairs builder (classify) */
  var IT = [['Cash in hand', 12000, 'a'], ['Debtors', 60000, 'a'], ['Stock', 65000, 'a'], ['Furniture (after depreciation)', 27000, 'a'], ['Prepaid insurance', 1000, 'a'], ['Creditors', 42000, 'l'], ['Bank overdraft', 8000, 'l'], ['Rent outstanding', 2000, 'l'], ['Loan from Mr Rao, a friend, for the business', 20000, 'l'], ['Proprietor’s own house', 3000000, 'x'], ['Proprietor’s private savings account', 40000, 'x']];
  var WHY = { a: 'a business asset', l: 'a business liability', x: 'private, so left out (business entity concept)' };
  IT.forEach(function (x, i) { S['it' + i] = ''; });
  SIM.soa = {
    act: function (a) { IT.forEach(function (x, i) { S['it' + i] = a === 'show' ? x[2] : ''; }); },
    html: function () { return '<p class="oc-small">Arjun Stores on 31 March 2026. Put each item where it belongs; the statement builds itself from your choices.</p><div class="oc-grid oc-g2">' + IT.map(function (x, i) { return '<div class="oc-card"><b>' + esc(x[0]) + '</b> <span class="oc-mono">' + inr(x[1]) + '</span><div class="oc-ctl" style="margin:6px 0 0">' + pills('it' + i, [['a', 'Asset'], ['l', 'Liability'], ['x', 'Leave out']], S['it' + i]) + '</div><div class="oc-small" id="it' + i + '"></div></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn" data-act="show">Show the answer</button><button type="button" class="oc-btn ghost" data-act="clear">Clear</button></div><div id="o-so"></div>'; },
    update: function () {
      var L = [], A = [], ok = 0, done = 0;
      IT.forEach(function (x, i) {
        var v = S['it' + i], el = $('#it' + i); if (v) { done++; if (v === x[2]) ok++; }
        if (el) el.innerHTML = v ? (v === x[2] ? '<span style="color:var(--ok)">✔ ' : '<span style="color:var(--bad)">✘ ') + 'It is ' + WHY[x[2]] + '.</span>' : '';
        if (v === 'a') A.push([x[0], '', x[1]]); if (v === 'l') L.push([x[0], '', x[1]]);
      });
      var ta = sumOuter(A), tl = sumOuter(L), cap = ta - tl;
      if (cap >= 0) L.push(['Capital (balancing figure)', '', cap]); else A.push(['Deficiency', '', -cap]);
      var o = $('#o-so'); if (!o) return;
      o.innerHTML = '<div style="margin-top:10px"></div>' + fa('Statement of Affairs of Arjun Stores as at 31 March 2026 (your choices)', 'Liabilities', 'Assets', L, A, Math.max(ta, tl), Math.max(ta, tl)) +
        '<div class="' + (ok === IT.length ? 'oc-good' : 'oc-out') + '" style="margin-top:8px">' + ok + ' of ' + IT.length + ' placed correctly (' + done + ' answered). ' + (ok === IT.length ? 'Capital = ₹1,65,000 − ₹72,000 = ₹93,000.' : 'The correct statement gives assets ₹1,65,000, liabilities ₹72,000 and capital ₹93,000.') + '</div>';
    }
  };

  /* 4 · find the missing figure */
  var MF = { moc: 'Opening capital', mcc: 'Closing capital', mdw: 'Drawings', mad: 'Additional capital', mpr: 'Profit (negative = loss)' };
  SIM.missing = {
    html: function () {
      var rng = { moc: [0, 300000, 1000], mcc: [0, 300000, 1000], mdw: [0, 100000, 1000], mad: [0, 100000, 1000], mpr: [-50000, 150000, 1000] }, key = { oc: 'moc', cc: 'mcc', dw: 'mdw', ad: 'mad', pr: 'mpr' };
      return '<div class="oc-ctl"><label>Which figure is missing?</label>' + pills('unk', [['oc', 'Opening capital'], ['cc', 'Closing capital'], ['dw', 'Drawings'], ['ad', 'Additional capital'], ['pr', 'Profit or loss']], S.unk, 'or') + '</div>' +
        Object.keys(MF).filter(function (k) { return k !== key[S.unk]; }).map(function (k) { return slider(k, MF[k], rng[k][0], rng[k][1], rng[k][2], 'r'); }).join('') + '<div id="o-mf"></div>';
    },
    update: function () {
      var o = $('#o-mf'); if (!o) return; var u = S.unk, oc = S.moc, cc = S.mcc, dw = S.mdw, ad = S.mad, pr = S.mpr, v, f;
      if (u === 'oc') { v = cc + dw - ad - pr; f = 'Opening capital = Closing capital + Drawings − Additional capital − Profit = ' + inr(cc) + ' + ' + inr(dw) + ' − ' + inr(ad) + ' − (' + inr(pr) + ')'; oc = v; }
      else if (u === 'cc') { v = oc + ad + pr - dw; f = 'Closing capital = Opening capital + Additional capital + Profit − Drawings = ' + inr(oc) + ' + ' + inr(ad) + ' + (' + inr(pr) + ') − ' + inr(dw); cc = v; }
      else if (u === 'dw') { v = oc + ad + pr - cc; f = 'Drawings = Opening capital + Additional capital + Profit − Closing capital = ' + inr(oc) + ' + ' + inr(ad) + ' + (' + inr(pr) + ') − ' + inr(cc); dw = v; }
      else if (u === 'ad') { v = cc + dw - oc - pr; f = 'Additional capital = Closing capital + Drawings − Opening capital − Profit = ' + inr(cc) + ' + ' + inr(dw) + ' − ' + inr(oc) + ' − (' + inr(pr) + ')'; ad = v; }
      else { v = cc + dw - ad - oc; f = 'Profit = Closing capital + Drawings − Additional capital − Opening capital = ' + inr(cc) + ' + ' + inr(dw) + ' − ' + inr(ad) + ' − ' + inr(oc); pr = v; }
      var bad = (u !== 'pr' && v < 0);
      o.innerHTML = '<div class="oc-eq" style="margin-top:8px">' + esc(f) + ' = <b>' + inr(v) + '</b></div>' +
        (bad ? '<div class="oc-alert">A negative ' + esc(MF[{ oc: 'moc', cc: 'mcc', dw: 'mdw', ad: 'mad' }[u]].toLowerCase()) + ' is impossible (a negative capital would be a deficiency): these figures cannot all be true. Move a slider.</div>' : '<div class="oc-good">' + (u === 'pr' ? (v >= 0 ? 'Profit for the year ' + inr(v) + '.' : 'Loss for the year ' + inr(-v) + '.') : MF[{ oc: 'moc', cc: 'mcc', dw: 'mdw', ad: 'mad' }[u]] + ' = ' + inr(v) + '.') + ' Check: ' + inr(oc) + ' + ' + inr(ad) + ' + (' + inr(pr) + ') − ' + inr(dw) + ' = ' + inr(oc + ad + pr - dw) + ', the closing capital ' + inr(cc) + '.</div>');
    }
  };

  /* 5 · statement of affairs or balance sheet? */
  var DF = [['Prepared from ledger balances checked by a trial balance', 'bs'], ['Capital is the balancing figure', 'soa'], ['Main purpose is to find the capital of the business', 'soa'], ['Shows the true financial position', 'bs'], ['Some figures are estimates or from memory', 'soa'], ['Capital is taken from the capital account', 'bs'], ['An item can be left out without anyone noticing', 'soa'], ['Prepared under the double entry system', 'bs']];
  DF.forEach(function (x, i) { S['df' + i] = ''; });
  SIM.diff = {
    act: function (a) { DF.forEach(function (x, i) { S['df' + i] = a === 'show' ? x[1] : ''; }); },
    html: function () { return '<p class="oc-small">Which statement does each line describe?</p><div class="oc-grid oc-g2">' + DF.map(function (x, i) { return '<div class="oc-card"><b>' + (i + 1) + '. ' + esc(x[0]) + '</b><div class="oc-ctl" style="margin:6px 0 0">' + pills('df' + i, [['soa', 'Statement of affairs'], ['bs', 'Balance sheet']], S['df' + i]) + '</div><div class="oc-small" id="df' + i + '"></div></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn" data-act="show">Show the answers</button><button type="button" class="oc-btn ghost" data-act="clear">Clear</button></div><div id="o-df"></div>'; },
    update: function () {
      var ok = 0, done = 0;
      DF.forEach(function (x, i) { var v = S['df' + i], el = $('#df' + i); if (v) { done++; if (v === x[1]) ok++; } if (el) el.innerHTML = v ? (v === x[1] ? '<span style="color:var(--ok)">✔ Correct.</span>' : '<span style="color:var(--bad)">✘ This describes a ' + (x[1] === 'bs' ? 'balance sheet' : 'statement of affairs') + '.</span>') : ''; });
      var o = $('#o-df'); if (o) o.innerHTML = '<div class="' + (ok === DF.length ? 'oc-good' : 'oc-out') + '" style="margin-top:8px">Score: ' + ok + ' of ' + DF.length + ' (' + done + ' answered).</div>';
    }
  };

  /* 6 · feature, reason or limitation? */
  var CS = [['Kiran’s shop keeps only a cash book and a list of customers who owe money.', 'f', 'Only cash and personal accounts are kept: a feature.'], ['Rahul pays his son’s school fees from the shop’s cash box and records it with shop expenses.', 'f', 'Mixing of personal and business transactions: a feature.'], ['A tea stall owner keeps a simple diary because he never learnt double entry.', 'r', 'Lack of accounting knowledge, and simplicity: a reason.'], ['A small tailor cannot afford to pay an accountant.', 'r', 'Economy: a reason.'], ['The bank refuses Meena Traders a loan because its figures cannot be verified.', 'l', 'Difficulty in raising loans: a limitation.'], ['A shop cannot find out whether its books have arithmetical errors.', 'l', 'No trial balance, so no check: a limitation.'], ['Each of three shops in a market keeps its records in a different way.', 'f', 'No uniformity: a feature.'], ['The owner knows his capital grew, but not his sales or gross profit.', 'l', 'True profit and its make-up cannot be found: a limitation.'], ['A vegetable seller with a few cash sales a day keeps only a cash diary.', 'r', 'A small business with few transactions: a reason.']];
  CS.forEach(function (x, i) { S['cs' + i] = ''; });
  SIM.cases = {
    act: function (a) { CS.forEach(function (x, i) { S['cs' + i] = a === 'show' ? x[1] : ''; }); },
    html: function () { return '<p class="oc-small">Read each case. Is it a feature of incomplete records, a reason for keeping them, or a limitation?</p><div class="oc-grid oc-g2">' + CS.map(function (x, i) { return '<div class="oc-card"><b>' + (i + 1) + '. ' + esc(x[0]) + '</b><div class="oc-ctl" style="margin:6px 0 0">' + pills('cs' + i, [['f', 'Feature'], ['r', 'Reason'], ['l', 'Limitation']], S['cs' + i]) + '</div><div class="oc-small" id="cs' + i + '"></div></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn" data-act="show">Show the answers</button><button type="button" class="oc-btn ghost" data-act="clear">Clear</button></div><div id="o-cs"></div>'; },
    update: function () {
      var ok = 0, done = 0;
      CS.forEach(function (x, i) { var v = S['cs' + i], el = $('#cs' + i); if (v) { done++; if (v === x[1]) ok++; } if (el) el.innerHTML = v ? (v === x[1] ? '<span style="color:var(--ok)">✔ ' : '<span style="color:var(--bad)">✘ ') + esc(x[2]) + '</span>' : ''; });
      var o = $('#o-cs'); if (o) o.innerHTML = '<div class="' + (ok === CS.length ? 'oc-good' : 'oc-out') + '" style="margin-top:8px">Score: ' + ok + ' of ' + CS.length + ' (' + done + ' answered).</div>';
    }
  };

  var SIMS = [
    { id: 'profit', icon: '📈', title: 'Profit finder', desc: 'Move opening and closing capital, drawings, additional capital and interest on capital: the statement of profit or loss rebuilds, profit or loss.' },
    { id: 'two', icon: '📋', title: 'Two statements of affairs to profit', desc: 'Arjun Stores: set the closing debtors, stock, creditors, drawings, additional capital, depreciation, provision and interest; both statements, the profit and a capital check.' },
    { id: 'soa', icon: '🧱', title: 'Statement of affairs builder', desc: 'Eleven items: asset, liability or leave out (private)? The statement and the capital build from your choices.' },
    { id: 'missing', icon: '🔎', title: 'Find the missing figure', desc: 'Pick the unknown among opening capital, closing capital, drawings, additional capital and profit; set the other four and solve.' },
    { id: 'diff', icon: '⚖️', title: 'Statement of affairs or balance sheet?', desc: 'Eight descriptions to sort, with instant marking.' },
    { id: 'cases', icon: '🧩', title: 'Case classifier: feature, reason or limitation', desc: 'Nine short cases from small shops: decide which list each belongs to.' }
  ];
  var RERENDER = ['unk'];

  /* ------------------------------------------------------------------ tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    var um = ANA && ANA.unit_marks ? ANA.unit_marks : 24;
    $('#kpis').innerHTML = [[um + ' of 80', 'marks for Unit 3'], [T.length, 'topics'], [SIMS.length, 'labs'], ['5', 'figures, one formula']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Not every business keeps full double entry books. A small shop may keep only a cash book and a list of who owes what. This chapter asks two questions: what are such incomplete records like, and how can the owner still find the profit? The answer to the second is one idea: capital grows by profit, so compare the capital at the start and the end of the year, after undoing the owner’s own drawings and additional capital.</p>' +
      '<ol class="oc-steps"><li><b>The theory.</b> Meaning, features, reasons and limitations. Use the case classifier until you never mix the three lists.</li>' +
      '<li><b>The statement of affairs.</b> Assets minus liabilities gives capital. Build one in the statement of affairs builder, leaving private items out.</li>' +
      '<li><b>The difference from a balance sheet.</b> Learn six bases, then sort the eight lines in the lab.</li>' +
      '<li><b>Profit or loss.</b> The statement of profit or loss, then the profit finder.</li>' +
      '<li><b>The full question.</b> Two statements of affairs with adjustments and interest on capital, then missing figures.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Capital = Assets − Liabilities', 'on any date, from a statement of affairs'], ['Close + Drawings − Additional − Open', 'profit (negative: loss)'], ['Capital is the balancing figure', 'the key mark of a statement of affairs'], ['Private items stay out', 'business entity concept'], ['Adjust values in the closing statement', 'depreciation, provisions, outstanding items'], ['Interest on capital: in the profit statement', 'deducted to reach net profit']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Short theory plus one numerical</h3><p>Unit 3 carries ' + um + ' of the 80 theory marks, shared with the two Financial Statements chapters. Expect a short theory question and a statement of affairs numerical.</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Syllabus note</span><h3 style="margin-top:8px">Statement of affairs method only</h3><p>The CBSE 2025-26 syllabus keeps Incomplete Records in Unit 3 and excludes the conversion method. The rationalised NCERT book may not carry it as a separate chapter; follow your teacher’s material. Arjun Stores and all figures here are made up for practice.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0], i = T.indexOf(t);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Points, formats and formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Point, format or formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + esc(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✏️ Worked examples</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-bottom:12px"><p style="margin:0;color:var(--ink)"><b>' + esc(e.q) + '</b></p><p style="margin-top:8px">' + esc(e.a) + '</p>' + (e.h ? '<div style="margin-top:8px">' + e.h + '</div>' : '') + '</div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var x = 'xxx';
    var FM = [['Capital = Total assets − Total liabilities', 'capital on any date (statement of affairs)'], ['Profit = Closing capital + Drawings − Additional capital − Opening capital', 'profit for the year; negative means loss'], ['Opening capital = Closing capital + Drawings − Additional capital − Profit', 'opening capital missing'], ['Closing capital = Opening capital + Additional capital + Profit − Drawings', 'closing capital missing'], ['Drawings = Opening capital + Additional capital + Profit − Closing capital', 'drawings missing'], ['Additional capital = Closing capital + Drawings − Opening capital − Profit', 'additional capital missing'], ['Interest on capital = Capital × rate × months ÷ 12', 'deducted in the statement of profit or loss'], ['Net profit = Profit before interest on capital − Interest on capital', 'last line of the statement']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules</h2><p class="oc-lead">The two formats of this chapter, the one formula in its five forms, and the theory lists on one page.</p>' +
      '<h3 class="oc-sub">Format: Statement of Affairs</h3>' + fa('Statement of Affairs of (business) as at (date)', 'Liabilities', 'Assets', [['Creditors', '', x], ['Bills payable', '', x], ['Bank overdraft', '', x], ['Loans', '', x], ['Outstanding expenses', '', x], ['Income received in advance', '', x], ['Capital (balancing figure)', '', x, 1]], [['Cash in hand', '', x], ['Cash at bank', '', x], ['Debtors (less provision)', '', x], ['Bills receivable', '', x], ['Stock', '', x], ['Prepaid expenses, accrued income', '', x], ['Fixed assets (less depreciation)', '', x], ['Deficiency, if liabilities are more', '', x, 1]], x, x) +
      '<h3 class="oc-sub">Format: Statement of Profit or Loss</h3>' + vst('Statement of Profit or Loss for the year ended (date)', [['Capital at the end of the year', x], ['Add: Drawings during the year (cash and goods)', x], ['', x], ['Less: Additional capital introduced during the year', x], ['Adjusted closing capital', x, 1], ['Less: Capital at the beginning of the year', x], ['Profit (or loss) before interest on capital', x, 1], ['Less: Interest on capital', x], ['Net profit (or loss) for the year', x, 1]]) +
      '<h3 class="oc-sub">Formulas</h3>' + tbl(['Formula', 'Use it for'], FM.map(function (r) { return ['<span class="oc-mono" style="font-weight:600;color:var(--navy)">' + esc(r[0]) + '</span>', esc(r[1])]; }), 520) +
      '<h3 class="oc-sub">Features, reasons and limitations</h3>' + tbl(['Features', 'Reasons', 'Limitations'], [['Not a complete double entry system', 'Simple to keep', 'Arithmetical accuracy cannot be checked'], ['Usually only cash book and personal accounts', 'Economical: no accountant needed', 'True profit cannot be found'], ['Personal and business transactions mixed', 'Takes less time', 'True financial position cannot be judged'], ['No trial balance', 'Suits small, cash-based businesses', 'Not acceptable to tax authorities; loans hard to get'], ['Profit only estimated; statement of affairs instead of balance sheet', 'Flexible: keep only what is needed', 'Fraud and theft hard to detect'], ['Differs from firm to firm', '', 'Assets and goodwill hard to value']].map(function (r) { return r.map(esc); }), 600) +
      '<h3 class="oc-sub">Statement of affairs and balance sheet</h3>' + tbl(['Basis', 'Statement of affairs', 'Balance sheet'], [['Basis of preparation', 'Incomplete records and estimates', 'Ledger balances'], ['Objective', 'Find capital', 'Show financial position'], ['Capital', 'Balancing figure', 'From the capital account'], ['Reliability', 'Less reliable', 'Reliable'], ['Omission', 'Easy to omit items', 'Hard to omit items'], ['System', 'Incomplete records', 'Double entry']].map(function (r) { return ['<b>' + esc(r[0]) + '</b>', esc(r[1]), esc(r[2])]; }), 480) +
      '<p class="oc-note">Excluded by the CBSE 2025-26 syllabus: the conversion method (preparing a full trading and profit and loss account and balance sheet from incomplete records).</p>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting: classify, build, solve and check. Every lab shows its working. Names and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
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
      '<h3 class="oc-sub">Chapters that share these ' + ANA.unit_marks + ' marks</h3><div class="oc-grid oc-g3">' + (ANA.unit_chapters || []).map(function (c) { var id = 'ch' + c.n, me = id === ANA.chapter, href = CH[id]; return (href && !me ? '<a class="oc-card oc-tool" href="' + esc(href) + '">' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '>') + '<span class="oc-chip' + (me ? ' or' : '') + '">' + (me ? 'You are here' : 'Chapter ' + c.n) + '</span><h3 style="margin-top:8px">' + esc(c.title) + '</h3>' + (href && !me ? '<span class="oc-go">Open →</span></a>' : '</div>'); }).join('') + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter, and each school sets its own Class 11 paper on the CBSE course structure. Treat the unit marks as a guide and ask your teacher for your school’s blueprint. Incomplete Records usually brings a short theory question and one statement of affairs numerical.</p>' +
      '<h3 class="oc-sub">Question typology for the theory paper</h3>' + tbl(['Type of question', 'Marks', 'Share'], typ.map(function (t) { return [esc(t.type), '<b>' + t.marks + '</b>', t.pct + '%']; }), 360) +
      '<h3 class="oc-sub">Project work (any one, ' + ANA.project + ' marks)</h3><ul class="oc-list">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + esc(L.hub) + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + esc(L.commerce) + '"><span class="oc-ico">💼</span><h3>Commerce Career Explorer</h3><p>Where accountancy leads: CA, CMA, CS, B.Com and more.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [
    ['What are incomplete records?', 'Books not kept fully on the double entry system; usually only a cash book and personal accounts.'],
    ['Which accounts are usually kept, and which are missing?', 'Kept: cash book and personal accounts. Missing: real and nominal accounts.'],
    ['Why can’t a trial balance be prepared?', 'The ledger is incomplete: real and nominal accounts are not kept.'],
    ['Name three features.', 'Not complete double entry; mixing of personal and business transactions; no uniformity from firm to firm.'],
    ['Name three reasons for keeping incomplete records.', 'Simple, economical, takes less time (suits small businesses).'],
    ['Name three limitations.', 'Accuracy not checked; true profit not found; not accepted by tax authorities.'],
    ['What is a statement of affairs?', 'A statement of assets and liabilities on a date, from incomplete records, with capital as the balancing figure.'],
    ['Capital from a statement of affairs?', 'Total assets − total liabilities.'],
    ['What is a deficiency?', 'Liabilities more than assets: shown on the assets side as the balancing figure.'],
    ['Profit by the statement of affairs method?', 'Closing capital + Drawings − Additional capital − Opening capital.'],
    ['Why add back drawings?', 'They reduced capital but are not a loss of the business.'],
    ['Why deduct additional capital?', 'It increased capital but is not profit.'],
    ['Owner brings his car into the business: treatment?', 'Additional capital, at its value.'],
    ['Owner’s private house: include?', 'No. Business entity concept: private assets stay out.'],
    ['Where do depreciation and provisions go?', 'Deducted from the assets in the closing statement of affairs.'],
    ['Where does interest on capital go?', 'Deducted in the statement of profit or loss to find net profit.'],
    ['Main difference: statement of affairs and balance sheet?', 'SoA: from incomplete records, capital is the balancing figure. BS: from ledger balances, capital from the capital account.'],
    ['Which method of finding profit is excluded by the syllabus?', 'The conversion method.']
  ];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer aloud, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Incomplete Records</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[0]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[1]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter is one of the easiest to score in: the theory has three short lists, and the numerical has one formula. Marks are lost through private items, missed drawings in goods and adjustments in the wrong place.</p>' +
      '<h3 class="oc-sub">How to answer the numerical</h3><ol class="oc-steps">' + ['Read the question twice and underline drawings (cash and goods), additional capital (cash and assets) and every adjustment.', 'Prepare the opening statement of affairs; capital is the balancing figure.', 'Prepare the closing statement of affairs with the adjustments: depreciation and provisions deducted from assets, outstanding items added.', 'Prepare the statement of profit or loss in the vertical format: closing capital, add drawings, less additional capital, less opening capital.', 'Deduct interest on capital at the end to reach net profit.', 'Write a one-line check: opening + additional + interest + net profit − drawings = closing capital.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' + ['Head each statement with the business name and the date: “Statement of Affairs of Arjun Stores as at 31 March 2026”.', 'Label capital as “Capital (balancing figure)”.', 'In theory answers, give a heading and one full sentence for each point.', 'For differences, use a table with a “Basis” column.', 'Show workings for depreciation (months) and drawings (per month × 12).'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip">Common traps</span><ul class="oc-list" style="margin-top:10px">' + ['Including the proprietor’s house, car or private savings.', 'Forgetting goods taken for personal use in drawings.', 'Treating an asset brought in by the owner as profit.', 'Showing a bank overdraft as an asset.', 'Deducting depreciation in both the statement of affairs and the statement of profit or loss.', 'Working interest on capital on closing capital.', 'Writing a loss with a minus sign instead of “Loss for the year”.'].map(function (t) { return '<li>⚠️ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 4: meaning, features, reasons, limitations. Case classifier until you score nine of nine.'], ['Day 2', 'Topics 5 and 6: statement of affairs and the difference from a balance sheet. Statement of affairs builder and the sorting lab.'], ['Day 3', 'Topic 7: the statement of profit or loss. Ten quick questions with the profit finder.'], ['Day 4', 'Topic 8: adjustments and interest on capital. Work the Arjun Stores example on paper, then check it in the lab.'], ['Day 5', 'Topic 9: missing figures and tricky items. Missing figure lab for every unknown.'], ['Days 6 and 7', 'Two full questions on paper in 20 minutes each, plus a 3-mark theory answer; revise with the memory cards.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Looking ahead: the conversion method (rebuilding full final accounts from incomplete records) is not in the CBSE 2025-26 Class 11 syllabus; the habit of finding capital from assets and liabilities returns in Class 12 when partnership firms are valued.</p>';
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
