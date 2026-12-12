/* Accountancy Studio (Class 11) · Chapter 6 · Trial Balance and Rectification of Errors (members).
   Topics, formats and rules, six practice labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 2 Accounting Process): trial balance, objectives, meaning and preparation
   (scope: balance method only); errors of omission, commission, principle and compensating and their effect on the trial balance;
   detection and rectification of errors that do and do not affect the trial balance; preparation of the suspense account.
   Trial balance totals, suspense balances and journal entries in the labs are computed from the data, not typed.
   Names and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  /* ------------------------------------------------------------------ money and table helpers */
  function ind(n) { n = Math.round(Math.abs(+n || 0)); var s = String(n); if (s.length <= 3) return s; var l = s.slice(-3), r = s.slice(0, -3); return r.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + l; }
  function inr(n) { return '₹' + ind(n); }
  var NUM = 'text-align:right;white-space:nowrap;font-family:JetBrains Mono,monospace';
  function td(v) { return typeof v === 'number' ? '<td style="' + NUM + '">' + ind(v) + '</td>' : '<td>' + (v || '') + '</td>'; }
  function table(head, rows, foot) {
    return '<div class="oc-scroll"><table class="oc-tbl"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(td).join('') + '</tr>'; }).join('') +
      (foot ? '<tr style="font-weight:700;background:var(--cream)">' + foot.map(td).join('') + '</tr>' : '') + '</table></div>';
  }
  /* trial balance by the balance method: rows [account, 'dr' | 'cr', amount] */
  function trial(title, rows, extra) {
    var D = 0, C = 0;
    rows.forEach(function (r) { if (r[1] === 'dr') D += r[2]; else C += r[2]; });
    return { D: D, C: C, html: '<p class="oc-small" style="margin:10px 0 4px;font-weight:700;color:var(--navy)">' + title + '</p>' +
      table(['S. No.', 'Name of account', 'L.F.', 'Debit balance (₹)', 'Credit balance (₹)'], rows.map(function (r, i) { return [String(i + 1), r[0], '', r[1] === 'dr' ? r[2] : '', r[1] === 'cr' ? r[2] : '']; }), ['', 'Total', '', D, C]) +
      (extra === false ? '' : '<p class="oc-small" style="margin:4px 0 0">' + (D === C ? 'Totals agree: ' + inr(D) + ' on each side.' : 'Totals disagree by ' + inr(D - C) + ' (' + (D > C ? 'debit' : 'credit') + ' side larger).') + '</p>') };
  }
  /* T-account: dr and cr are [particulars, amount] */
  function tacc(title, dr, cr) {
    var n = Math.max(dr.length, cr.length), sd = 0, sc = 0, i, h;
    dr.forEach(function (x) { sd += x[1]; }); cr.forEach(function (x) { sc += x[1]; });
    h = '<p class="oc-small" style="margin:10px 0 4px;font-weight:700;color:var(--navy);text-align:center">' + title + '</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Dr. Particulars</th><th style="text-align:right">₹</th><th style="border-left:2px solid var(--line)">Particulars</th><th style="text-align:right">₹ Cr.</th></tr>';
    for (i = 0; i < n; i++) h += '<tr><td>' + (dr[i] ? dr[i][0] : '') + '</td>' + (dr[i] ? td(dr[i][1]) : '<td></td>') + '<td style="border-left:2px solid var(--line)">' + (cr[i] ? cr[i][0] : '') + '</td>' + (cr[i] ? td(cr[i][1]) : '<td></td>') + '</tr>';
    return h + '<tr style="font-weight:700;background:var(--cream)"><td></td>' + td(sd) + '<td style="border-left:2px solid var(--line)"></td>' + td(sc) + '</tr></table></div>';
  }
  /* journal: entries {d, dr: [[account, amount]], cr: [[account, amount]], n: narration after “Being”} */
  function jtab(E, title) {
    var h = (title ? '<p class="oc-small" style="margin:10px 0 4px;font-weight:700;color:var(--navy)">' + title + '</p>' : '') + '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Date</th><th style="min-width:190px">Particulars</th><th>L.F.</th><th style="text-align:right">Dr (₹)</th><th style="text-align:right">Cr (₹)</th></tr>';
    E.forEach(function (e) {
      e.dr.forEach(function (x, i) { h += '<tr><td style="white-space:nowrap">' + (i ? '' : (e.d || '')) + '</td><td>' + x[0] + ' <b style="white-space:nowrap">…Dr</b></td><td></td>' + td(x[1]) + '<td></td></tr>'; });
      e.cr.forEach(function (x) { h += '<tr><td></td><td style="padding-left:30px">To ' + x[0] + '</td><td></td><td></td>' + td(x[1]) + '</tr>'; });
      h += '<tr><td></td><td colspan="4" style="font-style:italic;color:var(--mut)">(Being ' + e.n + ')</td></tr>';
    });
    return h + '</table></div>';
  }

  /* ------------------------------------------------------------------ data shared by topics and labs */
  var ARJUN = [['Capital', 'cr', 116500], ['Drawings', 'dr', 18000], ['Furniture', 'dr', 40000], ['Machinery', 'dr', 75000], ['Opening stock', 'dr', 22000], ['Purchases', 'dr', 120000], ['Sales', 'cr', 210000], ['Returns inward (sales returns)', 'dr', 4000], ['Returns outward (purchases returns)', 'cr', 3000], ['Wages', 'dr', 16000], ['Rent', 'dr', 12000], ['Salaries', 'dr', 24000], ['Debtors (trade receivables)', 'dr', 35000], ['Creditors (trade payables)', 'cr', 28000], ['Bills payable', 'cr', 7000], ['Cash in hand', 'dr', 6500], ['Cash at bank', 'dr', 14500], ['Commission received', 'cr', 2500], ['Loan from Meena Finance', 'cr', 20000]];
  var MEENA = [['Capital', 'cr', 60000], ['Sales', 'cr', 90000], ['Creditors', 'cr', 12000], ['Commission received', 'cr', 3000], ['Purchases', 'dr', 70000], ['Salaries', 'dr', 5400], ['Rent', 'dr', 1250], ['Discount allowed', 'dr', 600], ['Bills receivable', 'dr', 3000], ['Wages', 'dr', 8750], ['Furniture', 'dr', 30000], ['Debtors', 'dr', 26000], ['Cash', 'dr', 20000]];
  var SUSP = [
    { t: 'The sales book was undercast by ₹1,200.', s: 1200, line: 'Sales A/c', j: { dr: [['Suspense A/c', 1200]], cr: [['Sales A/c', 1200]], n: 'sales book undercast, now rectified' } },
    { t: 'A payment of ₹750 to Mohan, a creditor, was posted to his account as ₹570.', s: -180, line: 'Mohan’s A/c', j: { dr: [['Mohan’s A/c', 180]], cr: [['Suspense A/c', 180]], n: 'payment of ₹750 to Mohan posted as ₹570, now rectified' } },
    { t: 'Goods of ₹900 returned to a supplier were posted to the debit side of the purchases returns account.', s: 1800, line: 'Purchases returns A/c', j: { dr: [['Suspense A/c', 1800]], cr: [['Purchases returns A/c', 1800]], n: 'returns of ₹900 posted to the debit side instead of the credit side, now rectified' } },
    { t: 'Discount of ₹350 allowed to Sunil was credited to his account but not posted to the discount allowed account.', s: -350, line: 'Discount allowed A/c', j: { dr: [['Discount allowed A/c', 350]], cr: [['Suspense A/c', 350]], n: 'discount allowed to Sunil not posted to the discount account, now rectified' } },
    { t: 'Furniture of ₹5,000 bought for cash was debited to the purchases account.', s: 0, line: '', j: { dr: [['Furniture A/c', 5000]], cr: [['Purchases A/c', 5000]], n: 'furniture purchased wrongly debited to purchases, now rectified' } }
  ];
  var SUSP0 = 2470; /* credit balance of suspense: the trial balance debit total exceeded the credit total by this much */

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'meaning', icon: '⚖️', name: 'Trial balance: meaning and objectives',
      idea: 'A trial balance is a statement prepared on a particular date that lists the balances of all ledger accounts, debit balances in one column and credit balances in the other. Under double entry every debit has an equal credit, so if every entry has been posted and balanced correctly, the two totals agree. The trial balance is a statement, not an account. Its objectives: (1) to check the arithmetical accuracy of posting and balancing; (2) to give a summary of all ledger balances in one place; (3) to be the base from which the trading and profit and loss account and the balance sheet are prepared; (4) to help locate errors when the totals do not agree.',
      f: [['Trial balance', 'A list of all ledger balances on a date, debit balances in one column and credit balances in the other.'],
        ['Heading', '“Trial Balance of (business) as on (date)”.'],
        ['Total of debit balances = total of credit balances', 'Shows arithmetical accuracy only: some errors do not stop the totals agreeing.'],
        ['When prepared', 'At the end of the year before the final accounts; it can be prepared at any date, for example monthly.']],
      ex: [['The ledger of Ravi Enterprises shows these balances on 31 March 2026: cash ₹12,000, capital ₹50,000, purchases ₹30,000, sales ₹25,000, furniture ₹20,000, creditors ₹7,000, rent ₹3,000 and debtors ₹17,000. Prepare the trial balance.',
        trial('Trial Balance of Ravi Enterprises as on 31 March 2026', [['Cash', 'dr', 12000], ['Capital', 'cr', 50000], ['Purchases', 'dr', 30000], ['Sales', 'cr', 25000], ['Furniture', 'dr', 20000], ['Creditors', 'cr', 7000], ['Rent', 'dr', 3000], ['Debtors', 'dr', 17000]]).html +
        '<p style="margin-top:8px">The totals agree. This proves the debits and credits are equal; it does not prove that every entry is in the right account.</p>']],
      rules: [['If the totals agree, the posting is arithmetically correct', 'Not necessarily free of errors: omission of a whole entry, errors of principle and compensating errors all leave the totals equal.'],
        ['A trial balance is a statement, not an account', 'It has columns for debit and credit balances, but nothing is posted from it.'],
        ['It is prepared on a date', 'The balances are those standing in the ledger on that date.']],
      hooks: [['“A trial, not a verdict”', 'Agreement is a test passed, not proof of perfect books.'], ['“Summary, check, base, clue”', 'The four objectives.']],
      mist: ['Calling the trial balance an account.', 'Saying agreement proves the books are free of errors.', 'Writing “for the year ended” instead of “as on (date)”.'],
      board: 'Meaning and objectives as 3-mark theory; MCQ and assertion-reason on what agreement of the trial balance proves.',
      ask: ['MCQ', 'Assertion-reason', '3 marks'], sim: 'tbbuild' },
    { id: 'balance', icon: '📋', name: 'Preparing a trial balance by the balance method',
      idea: 'The CBSE syllabus asks for the balance method only. Steps: (1) balance every ledger account; (2) write each account name with its balance: a debit balance in the debit column, a credit balance in the credit column; (3) an account with no balance (both sides equal) is left out; (4) total both columns. Cash and bank balances come from the cash book. The totals method (listing the total of each side of every account) and the totals-and-balances method are not in your syllabus.',
      f: [['Format', 'S. No. | Name of account | L.F. | Debit balance (₹) | Credit balance (₹)'],
        ['Debit balance', 'The debit side of the account is larger: write the difference in the debit column.'],
        ['Credit balance', 'The credit side is larger: write the difference in the credit column.'],
        ['Nil balance', 'The account closes with both sides equal: it does not appear.']],
      ex: [['Balance Ravi’s account in the books of Meena Traders: credit sales to Ravi ₹15,000 and ₹6,000; cash received from Ravi ₹8,000; goods returned by Ravi ₹500. Which column of the trial balance gets the balance?',
        tacc('Ravi’s Account', [['To Sales A/c', 15000], ['To Sales A/c', 6000]], [['By Cash A/c', 8000], ['By Returns inward A/c', 500], ['By Balance c/d', 12500]]) +
        '<p style="margin-top:8px">The debit side (₹21,000) is larger than the credit entries (₹8,500), so Ravi’s account has a debit balance of ₹12,500. It goes in the debit column: Ravi is a debtor.</p>'],
        ['The balances of Meena Traders on 31 March 2026: capital ₹50,000; cash ₹9,500; bank ₹18,000; purchases ₹32,000; sales ₹45,000; debtors ₹12,500; creditors ₹8,000; rent ₹4,000; salaries ₹6,000; furniture ₹21,000. Prepare the trial balance.',
        trial('Trial Balance of Meena Traders as on 31 March 2026', [['Capital', 'cr', 50000], ['Cash', 'dr', 9500], ['Bank', 'dr', 18000], ['Purchases', 'dr', 32000], ['Sales', 'cr', 45000], ['Debtors', 'dr', 12500], ['Creditors', 'cr', 8000], ['Rent', 'dr', 4000], ['Salaries', 'dr', 6000], ['Furniture', 'dr', 21000]]).html]],
      rules: [['Only balances are listed, never side totals', 'That is the balance method; other methods are outside the syllabus.'],
        ['Every account with a balance must appear', 'Leaving out one balance makes the totals disagree by exactly that amount.'],
        ['Cash and bank balances come from the cash book', 'The cash book is both a book of original entry and a ledger account.']],
      hooks: [['“Balance, list, total”', 'Three steps.'], ['“Bigger side wins the column”', 'The side that is larger decides where the balance goes.']],
      mist: ['Listing the totals of both sides of an account.', 'Writing a balance in the column of the smaller side.', 'Forgetting cash and bank balances from the cash book.'],
      board: 'Prepare a trial balance from a list of balances (3 or 4 marks); sometimes after journalising and posting a few transactions.',
      ask: ['Numerical', '3 to 4 marks'], sim: 'tbbuild' },
    { id: 'sides', icon: '↔️', name: 'Which column? The normal side of each balance',
      idea: 'Use the accounting equation and the rules of debit and credit. Assets, expenses, losses and drawings have debit balances. Capital, liabilities, incomes and gains have credit balances. A handful of items catch students: returns inward (sales returns) are a debit, returns outward (purchases returns) a credit; discount allowed is a debit (a loss), discount received a credit (a gain); opening stock is a debit (an asset brought forward); a bank overdraft is a credit (a liability); bills receivable is a debit, bills payable a credit; a loan taken is a credit, a loan given a debit. Closing stock usually does not appear in the trial balance, because it is found by counting after the books are closed; it is given outside as an adjustment (Chapter 9).',
      f: [['Debit column', 'Assets, expenses, losses, drawings, purchases, returns inward, opening stock, debtors, bills receivable, discount allowed, carriage inwards, bad debts.'],
        ['Credit column', 'Capital, liabilities, incomes, gains, sales, returns outward, creditors, bills payable, loans taken, bank overdraft, discount received, commission received.'],
        ['Closing stock', 'Normally outside the trial balance, as an adjustment.'],
        ['Memory test', 'Ask: is it something the business owns or spends (debit), or something it owes or earns (credit)?']],
      ex: [['From the following balances of Arjun Stores on 31 March 2026, prepare the trial balance.',
        trial('Trial Balance of Arjun Stores as on 31 March 2026', ARJUN).html + '<p style="margin-top:8px">Check the tricky ones: returns inward debit, returns outward credit, opening stock debit, loan credit, commission received credit.</p>']],
      rules: [['Assets, expenses, losses and drawings: debit', 'A bank overdraft is a liability: credit. Provisions such as provision for doubtful debts: credit.'],
        ['Liabilities, capital, incomes and gains: credit', 'Drawings reduce capital but are shown as a debit balance, not deducted from capital in the trial balance.'],
        ['Opening stock is in the trial balance', 'Closing stock normally is not; it comes in through an adjustment.']],
      hooks: [['“DEAD CLIC”', 'Debits: Expenses, Assets, Drawings. Credits: Liabilities, Income, Capital.'], ['“Allowed is a loss, received is a gain”', 'Discount allowed debit, discount received credit.']],
      mist: ['Putting returns outward or discount received in the debit column.', 'Putting a bank overdraft in the debit column.', 'Adding closing stock to a trial balance that does not give it.'],
      board: 'A trial balance from 15 to 20 balances, or MCQs such as “Discount received appears on which side of the trial balance?”',
      ask: ['MCQ', 'Numerical', '3 to 4 marks'], sim: 'tbbuild' },
    { id: 'limits', icon: '🔍', name: 'What agreement proves, and what it does not',
      idea: 'Agreement of the trial balance proves only that total debits equal total credits. Errors that affect both sides equally stay hidden: a transaction left out completely, a transaction entered with the wrong amount in the book of original entry, a correct amount posted to the correct side of the wrong account, an error of principle, and compensating errors. Errors that affect one side only make the totals disagree: an amount posted to one account but not the other, a wrong total (casting) of a subsidiary book, posting to the wrong side, posting a wrong amount to one account, a balance left out of the trial balance or written in the wrong column.',
      f: [['Disclosed by the trial balance', 'Errors that affect one side only (one-sided errors), or both sides by different amounts.'],
        ['Not disclosed', 'Complete omission, errors of principle, compensating errors, wrong amount in the book of original entry, posting to the right side of the wrong account.'],
        ['Conclusion', 'A trial balance is a check of arithmetical accuracy, not of complete accuracy.']],
      ex: [['Which of these errors will the trial balance reveal?',
        table(['Error', 'Trial balance agrees?', 'Why'], [['Credit sale of ₹4,000 to Ravi not recorded at all', 'Yes', 'No debit and no credit: both totals are short by the same amount.'], ['Purchase of furniture ₹8,000 debited to purchases', 'Yes', 'The debit is still ₹8,000, only in the wrong account.'], ['Credit sale of ₹4,000 to Ravi posted to Ravi’s account as ₹400', 'No', 'Debits are ₹3,600 short.'], ['Sales book overcast by ₹500', 'No', 'Sales account credited ₹500 too much.'], ['Rent ₹1,500 posted to the credit side of rent account', 'No', 'Debit side short ₹1,500, credit side ₹1,500 too much: difference ₹3,000.']])]],
      rules: [['Agreement is a necessary check, not proof', 'The final accounts can still be wrong after the trial balance agrees.'],
        ['One-sided errors show up; two-sided errors hide', 'Unless the two sides are affected by different amounts.']],
      hooks: [['“Equal mistakes hide”', 'If both sides are wrong by the same amount, the totals still agree.']],
      mist: ['Saying an error of principle makes the trial balance disagree.', 'Saying a complete omission is disclosed.'],
      board: 'Very common: “State four errors not disclosed by a trial balance” (3 or 4 marks) and assertion-reason on agreement.',
      ask: ['Short answer', 'Assertion-reason', '3 to 4 marks'], sim: 'classify' },
    { id: 'types', icon: '🗂️', name: 'Classification of errors',
      idea: 'Errors are grouped by what went wrong. Errors of omission: a transaction is left out completely (complete omission, for example not entered in the book of original entry) or partly (partial omission, for example entered in the sales book but not posted to the customer’s account). Errors of commission: clerical mistakes in recording, posting, casting, carrying forward or balancing: wrong amount, wrong account of the same class, wrong side, wrong total. Errors of principle: a transaction is recorded against an accounting principle, usually capital treated as revenue or revenue treated as capital (furniture debited to purchases, repairs debited to the building account). Compensating errors: two or more errors that cancel out each other’s effect.',
      f: [['Error of omission (complete)', 'Not recorded at all. Trial balance agrees.'],
        ['Error of omission (partial)', 'Recorded but one side not posted. Trial balance disagrees.'],
        ['Error of commission', 'Wrong amount, wrong account, wrong side, wrong casting. Agrees or disagrees depending on the error.'],
        ['Error of principle', 'Capital and revenue items mixed up. Trial balance agrees.'],
        ['Compensating error', 'Errors that cancel each other. Trial balance agrees.']],
      ex: [['Classify: (a) machinery of ₹20,000 bought, debited to purchases; (b) purchases book undercast by ₹100 and sales book undercast by ₹100; (c) ₹2,500 received from Kiran credited to Kavita; (d) a credit purchase from Gopal not recorded anywhere.',
        table(['Error', 'Type', 'Trial balance'], [['(a)', 'Principle (capital expenditure treated as revenue)', 'Agrees'], ['(b)', 'Compensating (purchases short on the debit side, sales short on the credit side)', 'Agrees'], ['(c)', 'Commission (posted to the wrong person’s account on the correct side)', 'Agrees'], ['(d)', 'Omission (complete)', 'Agrees']])]],
      rules: [['Errors of principle and complete omission never affect the totals', 'They still have to be found and rectified, usually by reviewing the transactions.'],
        ['Errors of commission may or may not affect the trial balance', 'Wrong account on the right side: agrees. Wrong side or wrong amount in one account: disagrees.'],
        ['Compensating errors can be on the same side or opposite sides', 'Two errors on the same side cancel if one overstates and one understates by the same amount.']],
      hooks: [['“OCPC”', 'Omission, Commission, Principle, Compensating.'], ['“Principle = capital vs revenue”', 'Nearly every error of principle mixes them up.']],
      mist: ['Calling “furniture debited to purchases” an error of commission.', 'Calling any posting to a wrong person’s account an error of principle.'],
      board: 'Classify a list of errors (MCQ or 3 to 4 marks); explain each type with an example.',
      ask: ['MCQ', 'Short answer', '3 to 4 marks'], sim: 'classify' },
    { id: 'effect', icon: '📉', name: 'Effect of errors on the trial balance',
      idea: 'Look at what each error does to the debit total and the credit total. If it changes only one of them (an amount posted to one account only, a wrongly cast subsidiary book, a wrong amount in one account, a wrong side, a balance left out), the totals disagree. If it changes both equally, or neither, the totals agree. A posting on the wrong side changes the totals by twice the amount: one side loses the amount and the other gains it.',
      f: [['One-sided error', 'Only one account is wrong: the trial balance disagrees by the error.'],
        ['Wrong side', 'Difference of twice the amount.'],
        ['Two-sided error', 'Both accounts wrong by the same amount: the trial balance agrees.'],
        ['Casting error in a subsidiary book', 'Only the total posted to the ledger account is wrong: one-sided.']],
      ex: [['In the trial balance of Meena Traders, salaries of ₹5,400 were written as ₹4,500. Show the effect.',
        trial('Trial Balance of Meena Traders as on 31 March 2026 (with the error)', MEENA.map(function (r) { return r[0] === 'Salaries' ? ['Salaries (should be ₹5,400)', 'dr', 4500] : r; })).html +
        '<p style="margin-top:8px">The debit column is ₹900 short. 900 = 9 × 100, the clue to a transposed figure (54 written as 45).</p>']],
      rules: [['Ask “which column is changed, and by how much?”', 'If both columns change by the same amount, the trial balance still agrees.'],
        ['Wrong side means double', 'Rent ₹1,500 credited instead of debited: debit short ₹1,500 and credit excess ₹1,500, so a difference of ₹3,000.']],
      hooks: [['“One side, shows; both sides, hides”', 'One-sided errors show in the trial balance.']],
      mist: ['Taking a wrong-side error as a difference of the amount, not twice the amount.', 'Treating a casting error in the sales book as two-sided.'],
      board: 'MCQs on the effect of a stated error and on the size of the difference; assertion-reason on wrong-side posting.',
      ask: ['MCQ', 'Assertion-reason'], sim: 'locate' },
    { id: 'locate', icon: '🕵️', name: 'Detecting (locating) errors',
      idea: 'When the totals disagree, work from the trial balance back into the books. Recheck the totals of the trial balance. Make sure every ledger balance, including cash and bank, is listed and in the right column. Use the size of the difference: if it is divisible by 9, look for a transposed figure (54 written as 45) or a slide (1,250 written as 125); halve the difference and look for a balance of that amount on the wrong side; look for a balance equal to the difference that has been left out. Then recheck the balancing of ledger accounts, the casting of subsidiary books and the posting of each entry.',
      f: [['Difference divisible by 9', 'Transposition (5,400 as 4,500) or slide (1,250 as 125).'],
        ['Half the difference matches a balance', 'That balance may be in the wrong column.'],
        ['Difference equals a balance', 'That balance may have been left out.'],
        ['None of these', 'Recheck casting of the subsidiary books and posting of entries.']],
      ex: [['The trial balance of Meena Traders differs by ₹1,125, debit side short. What would you check first?',
        '<p>1,125 ÷ 9 = 125, so look for a transposition or a slide. Rent of ₹1,250 written as ₹125 fits: 1,250 − 125 = 1,125. Half the difference, ₹562.50, matches no balance, and no balance of ₹1,125 is missing, so those clues do not fit.</p>']],
      rules: [['Divisible by 9 suggests a transposition or slide', 'Not every difference divisible by 9 is one: check the other clues too.'],
        ['If the error cannot be found quickly, the difference goes to a suspense account', 'So that the final accounts can be prepared; the errors are rectified as they are found.']],
      hooks: [['“Nine, half, whole”', 'Divisible by 9? Half matches a balance? Whole matches a balance?']],
      mist: ['Starting with the ledger before rechecking the trial balance totals.', 'Forgetting cash and bank balances when listing.'],
      board: 'Short answer: steps to locate errors; MCQ on the 9 test.',
      ask: ['Short answer', 'MCQ'], sim: 'locate' },
    { id: 'twosided', icon: '🛠️', name: 'Rectifying errors that do not affect the trial balance',
      idea: 'Two-sided errors (complete omission, errors of principle, posting to the wrong account on the correct side, compensating errors) are rectified by a journal entry, before or after the trial balance. A reliable three-step method: (1) write the entry that was actually made; (2) write the entry that should have been made; (3) the rectifying entry debits the account that is short of a debit (or has an excess credit) and credits the account that has an excess debit (or is short of a credit). Never cancel the wrong entry by deleting it: the books keep an audit trail.',
      f: [['Step 1: entry made', 'What was actually recorded.'],
        ['Step 2: correct entry', 'What should have been recorded.'],
        ['Step 3: rectifying entry', 'Debit what is short of debit, credit what is short of credit.'],
        ['Omitted transaction', 'Rectify by passing the full original entry.']],
      ex: [['Rectify: (a) furniture of ₹8,000 bought for cash was debited to the purchases account; (b) ₹2,500 received from Kiran was credited to Kavita’s account; (c) a credit sale of ₹4,000 to Ravi was not recorded; (d) a credit purchase of ₹6,000 from Gopal was entered in the sales book.',
        table(['Error', 'Entry made', 'Correct entry', 'Rectifying entry'], [['(a)', 'Purchases Dr, Cash Cr ₹8,000', 'Furniture Dr, Cash Cr ₹8,000', 'Furniture Dr, Purchases Cr ₹8,000'], ['(b)', 'Cash Dr, Kavita Cr ₹2,500', 'Cash Dr, Kiran Cr ₹2,500', 'Kavita Dr, Kiran Cr ₹2,500'], ['(c)', 'none', 'Ravi Dr, Sales Cr ₹4,000', 'Ravi Dr, Sales Cr ₹4,000'], ['(d)', 'Gopal Dr, Sales Cr ₹6,000', 'Purchases Dr, Gopal Cr ₹6,000', 'Purchases Dr ₹6,000, Sales Dr ₹6,000, Gopal Cr ₹12,000']]) +
        jtab([{ d: '2026 Mar 31', dr: [['Furniture A/c', 8000]], cr: [['Purchases A/c', 8000]], n: 'furniture purchased wrongly debited to purchases account, now rectified' },
          { d: 'Mar 31', dr: [['Kavita’s A/c', 2500]], cr: [['Kiran’s A/c', 2500]], n: 'cash received from Kiran wrongly credited to Kavita, now rectified' },
          { d: 'Mar 31', dr: [['Ravi’s A/c', 4000]], cr: [['Sales A/c', 4000]], n: 'credit sale to Ravi omitted, now recorded' },
          { d: 'Mar 31', dr: [['Purchases A/c', 6000], ['Sales A/c', 6000]], cr: [['Gopal’s A/c', 12000]], n: 'credit purchase from Gopal wrongly entered in the sales book, now rectified' }], 'Journal of Meena Traders (rectifying entries)')]],
      rules: [['Two-sided errors are rectified by a journal entry at any time', 'No suspense account is involved, because the trial balance was not affected.'],
        ['Rectify, do not erase', 'Cutting or overwriting entries is not allowed; a fresh entry corrects the effect.'],
        ['A wrong book can need a double correction', 'A purchase entered as a sale must remove the sale and record the purchase: Gopal is credited twice the amount.']],
      hooks: [['“Made, should, fix”', 'The three steps.'], ['“Short of debit? Debit it.”', 'The account that missed a debit gets the debit.']],
      mist: ['Debiting the wrong account again in the rectifying entry.', 'Using a suspense account for an error that does not affect the trial balance.', 'Writing a narration that does not say what is being rectified.'],
      board: 'Journal entries to rectify 4 to 6 errors, often mixed with one-sided errors (4 to 6 marks).',
      ask: ['Journal entries', '4 to 6 marks'], sim: 'rectify' },
    { id: 'onesided', icon: '✏️', name: 'Errors affecting one account: rectifying before the trial balance',
      idea: 'A one-sided error affects only one account: a wrong total of a subsidiary book, an amount posted to one account but not the other, a wrong amount posted, a posting to the wrong side. If it is found before the trial balance is prepared, no journal entry is passed, because the other account is already correct and a journal entry needs two accounts. Instead, an explanatory entry is written on the correct side of the affected account for the amount needed. After the trial balance has been prepared and its difference put to a suspense account, the same error is rectified by a journal entry with the suspense account as the second account.',
      f: [['Before the trial balance', 'Explanatory entry in the affected account only; no journal entry.'],
        ['After the trial balance', 'Journal entry using the suspense account.'],
        ['Undercast debit side or account short of a debit', 'Before: write the amount on the debit side of that account.'],
        ['Wrong side posting', 'Before: write twice the amount on the correct side.']],
      ex: [['Before preparing the trial balance, the accountant of Ravi Enterprises finds: (a) the sales book was undercast by ₹1,200; (b) a payment of ₹750 to Mohan was posted to his account as ₹570. Rectify.',
        tacc('Sales Account (extract)', [], [['By Undercasting of sales book for March', 1200]]) +
        tacc('Mohan’s Account (extract)', [['To Cash A/c (amount short posted: ₹750 − ₹570)', 180]], []) +
        '<p style="margin-top:8px">Only the sales account and Mohan’s account were wrong, so only they are corrected. If the same errors were found after the trial balance, the entries would be: Suspense Dr, To Sales ₹1,200; Mohan Dr, To Suspense ₹180.</p>']],
      rules: [['No journal entry for a one-sided error found before the trial balance', 'Some books show such corrections through a journal with a suspense account even then; follow your textbook and your teacher.'],
        ['The explanatory entry goes on the side that is short', 'Undercast credit side: credit; posting short on the debit side: debit.']],
      hooks: [['“One wrong, one fix”', 'Only the wrong account is touched.'], ['“Before: a note. After: suspense.”', 'The timing decides the method.']],
      mist: ['Passing a journal entry with a made-up second account before the trial balance.', 'Writing the amount on the wrong side of the account.'],
      board: 'Rectify a mix of errors “before the preparation of the trial balance” (3 or 4 marks).',
      ask: ['Ledger entries', '3 to 4 marks'], sim: 'beforeafter' },
    { id: 'suspense', icon: '🧺', name: 'Suspense account: rectifying after the trial balance',
      idea: 'If the trial balance does not agree and the errors cannot be found at once, the difference is put into a suspense account so that the trial balance agrees and the work can go on: if the debit column is short, suspense goes in the debit column (a debit balance); if the credit column is short, suspense goes in the credit column (a credit balance). As each one-sided error is found, it is rectified by a journal entry with suspense as the other account. When all of them are found, the suspense account closes with no balance. Two-sided errors are still rectified without the suspense account.',
      f: [['Debit column short', 'Suspense account has a debit balance.'],
        ['Credit column short', 'Suspense account has a credit balance.'],
        ['Rectifying a one-sided error after the trial balance', 'Journal entry between the affected account and the suspense account.'],
        ['When all errors are found', 'The suspense account closes with no balance.'],
        ['If a balance is still unexplained', 'It is shown in the balance sheet (debit balance with assets, credit balance with liabilities) until traced.']],
      ex: [['The trial balance of Ravi Enterprises on 31 March 2026 has debit total ₹3,12,470 and credit total ₹3,10,000; the difference was put to a suspense account. Later these errors were found: ' + SUSP.map(function (s, i) { return '(' + 'abcde'.charAt(i) + ') ' + s.t; }).join(' ') + ' Pass the rectifying entries and prepare the suspense account.',
        jtab(SUSP.map(function (s, i) { return { d: i ? 'Mar 31' : '2026 Mar 31', dr: s.j.dr, cr: s.j.cr, n: s.j.n }; }), 'Journal of Ravi Enterprises') +
        tacc('Suspense Account', [['To Sales A/c', 1200], ['To Purchases returns A/c', 1800]], [['By Difference in trial balance', SUSP0], ['By Mohan’s A/c', 180], ['By Discount allowed A/c', 350]]) +
        '<p style="margin-top:8px">The credit column was short by ₹2,470, so suspense opened with a credit balance of ₹2,470. Error (e) affects two accounts equally and does not touch suspense. Both sides of the suspense account total ₹3,000: it closes.</p>']],
      rules: [['Suspense is used only for errors that affect the trial balance', 'Errors of principle, complete omission and similar two-sided errors never go through suspense.'],
        ['The side of the suspense entry is the side the wrong account does not need', 'If sales needs a credit, suspense gets the debit.'],
        ['A suspense account is temporary', 'It should close once all the errors are found.']],
      hooks: [['“Suspense holds the gap”', 'It parks the difference until the errors are found.'], ['“Closed suspense, clean books”', 'All one-sided errors found when it closes.']],
      mist: ['Opening suspense on the wrong side.', 'Passing a two-sided error through suspense.', 'Forgetting the opening “difference in trial balance” line in the suspense account.'],
      board: 'The main practical question of this chapter: rectifying entries for 5 or 6 errors and the suspense account (6 marks).',
      ask: ['Journal entries', 'Ledger', '6 marks'], sim: 'suspense' }
  ];

  /* ------------------------------------------------------------------ lab state and helpers */
  var S = { tb: {}, tbc: 0, lc: 0, lg: '', ec: 0, et: '', ee: '', ed: {}, rx: 0, rd: -1, rc: -1, sf: [0, 0, 0, 0, 0], bx: 0, bw: 'before' };
  var state = { tab: 'start', topic: 'meaning', sim: 'tbbuild' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function act(name, label, on, cls, style) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-act="' + name + '" aria-pressed="' + (!!on) + '"' + (style ? ' style="' + style + '"' : '') + '>' + label + '</button>'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function rot(arr, k) { k = k % arr.length; return arr.slice(k).concat(arr.slice(0, k)); }
  var SIM = {};

  /* 1 · trial balance builder */
  SIM.tbbuild = {
    html: function () {
      var rows = ARJUN.map(function (r, i) {
        var c = S.tb[i], mark = S.tbc && c ? (c === r[1] ? ' <b style="color:var(--ok)">✓</b>' : ' <b style="color:var(--bad)">✗</b>') : '';
        return '<tr><td>' + (i + 1) + '</td><td>' + r[0] + mark + '</td><td style="white-space:nowrap">' + act('d' + i, 'Dr', c === 'dr', '', 'padding:4px 10px') + ' ' + act('c' + i, 'Cr', c === 'cr', '', 'padding:4px 10px') + '</td>' + td(c === 'dr' ? r[2] : '') + td(c === 'cr' ? r[2] : '') + '</tr>';
      }).join('');
      return '<p class="oc-small" style="margin:0 0 6px">Arjun Stores, balances on 31 March 2026. Put each balance in the debit or the credit column, then check.</p>' +
        '<div class="oc-ctl">' + act('chk', 'Check my trial balance', S.tbc, 'or') + act('auto', 'Show the correct trial balance', false) + act('clear', 'Clear', false) + '</div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>S. No.</th><th>Name of account</th><th>Column</th><th style="text-align:right">Debit (₹)</th><th style="text-align:right">Credit (₹)</th></tr>' + rows + '</table></div><div class="oc-out" id="o-tb"></div>';
    },
    act: function (a) {
      var i = +a.slice(1);
      if (a === 'chk') S.tbc = 1; else if (a === 'clear') { S.tb = {}; S.tbc = 0; } else if (a === 'auto') { ARJUN.forEach(function (r, k) { S.tb[k] = r[1]; }); S.tbc = 1; }
      else if ((a.charAt(0) === 'd' || a.charAt(0) === 'c') && i >= 0 && i < ARJUN.length) { S.tb[i] = a.charAt(0) === 'd' ? 'dr' : 'cr'; S.tbc = 0; }
    },
    update: function () {
      var o = $('#o-tb'); if (!o) return;
      var D = 0, C = 0, n = 0, wrong = [];
      ARJUN.forEach(function (r, i) { var c = S.tb[i]; if (!c) return; n++; if (c === 'dr') D += r[2]; else C += r[2]; if (c !== r[1]) wrong.push(r); });
      var h = '<div class="oc-eq">Debit total ' + inr(D) + ' · Credit total ' + inr(C) + (D !== C ? ' · difference ' + inr(D - C) : '') + '</div>';
      if (n < ARJUN.length) h += '<p class="oc-small" style="margin:6px 0 0">Placed ' + n + ' of ' + ARJUN.length + ' balances.</p>';
      if (S.tbc) {
        if (n === ARJUN.length && !wrong.length) h += '<div class="oc-good">Correct. Both columns total ' + inr(D) + ': the trial balance agrees.</div>';
        else {
          h += '<div class="oc-alert">' + (D === C ? 'The totals happen to agree, but ' : 'The totals disagree. ') + (wrong.length ? wrong.length + ' balance' + (wrong.length > 1 ? 's are' : ' is') + ' in the wrong column (✗). ' : '') + (n < ARJUN.length ? (ARJUN.length - n) + ' not placed yet.' : '') + '</div>';
          if (wrong.length) h += '<ul class="oc-list" style="margin-top:6px">' + wrong.map(function (r) { return '<li><b>' + r[0] + '</b> has a ' + (r[1] === 'dr' ? 'debit' : 'credit') + ' balance: ' + (r[1] === 'dr' ? 'an asset, expense, loss or drawings' : 'capital, a liability, an income or a gain') + '. In the wrong column it moves the difference by twice ' + inr(r[2]) + ' = ' + inr(2 * r[2]) + '.</li>'; }).join('') + '</ul>';
        }
      }
      o.innerHTML = h + '<p class="oc-small" style="margin:8px 0 0">Names and figures are made up for practice. Closing stock is not in this list: it comes in as an adjustment in the final accounts.</p>';
    }
  };

  /* 2 · locate the error from the difference */
  var LC = [
    { n: 'Salaries', m: [['Salaries', 'dr', 4500]], k: 'tr', why: 'Salaries of ₹5,400 were written as ₹4,500: a transposition (54 as 45). Difference ₹900, divisible by 9.' },
    { n: 'Rent', m: [['Rent', 'dr', 125]], k: 'tr', why: 'Rent of ₹1,250 was written as ₹125: a slide (a zero dropped). Difference ₹1,125, divisible by 9.' },
    { n: 'Discount allowed', m: [['Discount allowed', 'cr', 600]], k: 'ws', why: 'Discount allowed ₹600 was written in the credit column. Difference ₹1,200, twice the balance: half the difference matches it.' },
    { n: 'Bills receivable', m: [['Bills receivable', 'om', 3000]], k: 'om', why: 'The bills receivable balance of ₹3,000 was left out. The difference equals the missing balance.' },
    { n: 'Purchases', m: [['Purchases', 'dr', 69000]], k: 'cast', why: 'The purchases book was undercast by ₹1,000, so the purchases account shows ₹69,000. None of the quick tests fits: recheck the casting of the subsidiary books.' },
    { n: 'Wages and commission', m: [['Wages', 'dr', 9250], ['Commission received', 'cr', 3500]], k: 'none', why: 'Wages were over-debited by ₹500 and commission received over-credited by ₹500: compensating errors. The trial balance agrees, so it cannot point to them.' }
  ];
  var LG = [['tr', 'Transposition or slide'], ['ws', 'A balance in the wrong column'], ['om', 'A balance left out'], ['cast', 'Casting error in a book'], ['none', 'It agrees: errors hidden']];
  SIM.locate = {
    html: function () {
      return '<div class="oc-ctl"><label>Trial balance of Meena Traders, version</label>' + pills('lc', LC.map(function (x, i) { return [i, 'TB ' + (i + 1)]; }), S.lc, 'or') + '</div><div id="o-lt"></div>' +
        '<div class="oc-ctl"><label>What is the most likely cause?</label>' + LG.map(function (g) { return act('g-' + g[0], g[1], S.lg === g[0]); }).join('') + '</div><div class="oc-out" id="o-l"></div>';
    },
    onpill: function () { S.lg = ''; },
    act: function (a) { if (a.indexOf('g-') === 0) S.lg = a.slice(2); },
    update: function () {
      var o = $('#o-l'), t = $('#o-lt'); if (!o || !t) return;
      var sc = LC[S.lc] || LC[0], rows = [];
      MEENA.forEach(function (r) { var m = sc.m.filter(function (x) { return x[0] === r[0]; })[0]; if (!m) rows.push(r); else if (m[1] !== 'om') rows.push([r[0], m[1], m[2]]); });
      var tb = trial('Trial Balance of Meena Traders as on 31 March 2026 (as prepared by the clerk)', rows), d = Math.abs(tb.D - tb.C), clues = [];
      t.innerHTML = tb.html;
      if (d) {
        clues.push(d % 9 === 0 ? 'Difference ' + inr(d) + ' is divisible by 9 (' + inr(d) + ' ÷ 9 = ' + ind(d / 9) + '): look for a transposition or a slide.' : 'Difference ' + inr(d) + ' is not divisible by 9.');
        var half = rows.filter(function (r) { return r[2] === d / 2; });
        clues.push(half.length ? 'Half the difference, ' + inr(d / 2) + ', matches: ' + half.map(function (r) { return r[0] + ' (' + (r[1] === 'dr' ? 'debit' : 'credit') + ' column)'; }).join(', ') + '. Is it in the right column?' : 'Half the difference (₹' + (d % 2 ? ind(Math.floor(d / 2)) + '.50' : ind(d / 2)) + ') matches no balance.');
        clues.push('Look in the ledger for a balance of ' + inr(d) + ' that is missing from the list.');
      } else clues.push('The totals agree, so the trial balance gives no clue. Errors that affect both sides equally can only be found by checking the entries themselves.');
      var h = '<ul class="oc-list" style="margin:0">' + clues.map(function (c) { return '<li>🔎 ' + c + '</li>'; }).join('') + '</ul>';
      if (S.lg) h += '<div class="' + (S.lg === sc.k ? 'oc-good' : 'oc-alert') + '">' + (S.lg === sc.k ? 'Right. ' : 'Not this time. ') + sc.why + '</div>';
      else h += '<p class="oc-small" style="margin:8px 0 0">Use the clues, then pick a cause.</p>';
      o.innerHTML = h;
    }
  };

  /* 3 · error classifier */
  var EC = [
    ['Furniture of ₹8,000 bought for cash was debited to the purchases account.', 'principle', 1, 'Capital expenditure treated as revenue. The debit is still ₹8,000.'],
    ['A credit sale of ₹4,000 to Ravi was not recorded in the sales book at all.', 'omission', 1, 'Complete omission: neither Ravi nor sales is affected.'],
    ['A credit sale of ₹4,000 to Ravi was entered in the sales book but not posted to Ravi’s account.', 'omission', 0, 'Partial omission: sales is credited, Ravi is not debited. Debit total short ₹4,000.'],
    ['₹2,500 received from Kiran was credited to Kavita’s account.', 'commission', 1, 'Wrong account of the same class, correct side and amount.'],
    ['The purchases book was overcast by ₹1,000.', 'commission', 0, 'A casting error: purchases account debited ₹1,000 too much; creditors are correct.'],
    ['Wages of ₹3,000 paid for installing new machinery were debited to the wages account.', 'principle', 1, 'Installation is part of the cost of the machine (capital), not revenue.'],
    ['The sales book was overcast by ₹500 and the purchases book was overcast by ₹500.', 'compensating', 1, 'Sales credited ₹500 too much and purchases debited ₹500 too much: the effects cancel.'],
    ['Rent of ₹1,500 was posted to the credit side of the rent account.', 'commission', 0, 'Wrong side: debit short ₹1,500 and credit excess ₹1,500, a difference of ₹3,000.'],
    ['Repairs to the building of ₹2,000 were debited to the building account.', 'principle', 1, 'Revenue expenditure treated as capital.'],
    ['Goods of ₹700 returned by Neha were entered in the returns inward book as ₹70.', 'commission', 1, 'Wrong amount in the book of original entry: both accounts get ₹70.'],
    ['Old machinery sold for ₹10,000 was credited to the sales account.', 'principle', 1, 'Sale of an asset treated as sale of goods.'],
    ['Rahul’s account was debited ₹900 short and Sameer’s account was debited ₹900 in excess.', 'compensating', 1, 'Two debit errors that cancel each other.'],
    ['Discount of ₹200 allowed to a customer was not posted to the discount allowed account.', 'omission', 0, 'Partial omission: the customer is credited but discount allowed is not debited.']
  ];
  var ET = [['omission', 'Omission'], ['commission', 'Commission'], ['principle', 'Principle'], ['compensating', 'Compensating']];
  SIM.classify = {
    html: function () {
      var e = EC[S.ec] || EC[0];
      return '<div class="oc-ctl"><label>Error</label>' + pills('ec', EC.map(function (x, i) { return [i, 'E' + (i + 1)]; }), S.ec, 'or') + '</div>' +
        '<div class="oc-card" style="margin:6px 0"><p style="margin:0;color:var(--ink)"><b>' + e[0] + '</b></p></div>' +
        '<div class="oc-ctl"><label>Q1. Type of error</label>' + ET.map(function (t) { return act('t-' + t[0], t[1], S.et === t[0]); }).join('') + '</div>' +
        '<div class="oc-ctl"><label>Q2. Effect on the trial balance</label>' + act('e-1', 'Trial balance agrees', S.ee === '1', 'or') + act('e-0', 'Trial balance disagrees', S.ee === '0', 'or') + '</div><div class="oc-out" id="o-ec"></div>';
    },
    onpill: function () { S.et = ''; S.ee = ''; },
    act: function (a) { if (a.indexOf('t-') === 0) S.et = a.slice(2); if (a.indexOf('e-') === 0) S.ee = a.slice(2); },
    update: function () {
      var o = $('#o-ec'); if (!o) return;
      var e = EC[S.ec] || EC[0], h = '';
      if (S.et) h += '<div class="' + (S.et === e[1] ? 'oc-good' : 'oc-alert') + '">Q1: ' + (S.et === e[1] ? 'Right: ' : 'Not quite: it is an ') + 'error of ' + e[1] + '. ' + e[3] + '</div>';
      if (S.ee) h += '<div class="' + (S.ee === String(e[2]) ? 'oc-good' : 'oc-alert') + '">Q2: ' + (S.ee === String(e[2]) ? 'Right: ' : 'Not quite: ') + 'the trial balance ' + (e[2] ? 'agrees, so this error must be found by checking the entries.' : 'disagrees, so the error is one-sided and, after the trial balance, is rectified through the suspense account.') + '</div>';
      if (S.et && S.ee) S.ed[S.ec] = S.et === e[1] && S.ee === String(e[2]);
      if (!h) h = '<p class="oc-small" style="margin:0">Answer both questions. Ask: which accounts are wrong, and are the debit and credit totals still equal?</p>';
      var k = Object.keys(S.ed);
      o.innerHTML = h + '<p class="oc-small" style="margin:8px 0 0">Errors answered: ' + k.length + ' of ' + EC.length + ' · both parts right: ' + k.filter(function (x) { return S.ed[x]; }).length + '.</p>';
    }
  };

  /* 4 · rectification entry builder (errors that do not affect the trial balance) */
  var RX = [
    { e: 'Furniture of ₹8,000 bought for cash was debited to the purchases account.', made: 'Purchases A/c Dr, To Cash A/c ₹8,000', right: 'Furniture A/c Dr, To Cash A/c ₹8,000', dro: ['Furniture A/c', 'Purchases A/c', 'Cash A/c', 'Suspense A/c'], cro: ['Purchases A/c', 'Furniture A/c', 'Cash A/c', 'Suspense A/c'], j: { dr: [['Furniture A/c', 8000]], cr: [['Purchases A/c', 8000]], n: 'furniture purchased wrongly debited to purchases, now rectified' } },
    { e: '₹2,500 received from Kiran was credited to Kavita’s account.', made: 'Cash A/c Dr, To Kavita’s A/c ₹2,500', right: 'Cash A/c Dr, To Kiran’s A/c ₹2,500', dro: ['Kavita’s A/c', 'Kiran’s A/c', 'Cash A/c', 'Suspense A/c'], cro: ['Kiran’s A/c', 'Kavita’s A/c', 'Cash A/c', 'Suspense A/c'], j: { dr: [['Kavita’s A/c', 2500]], cr: [['Kiran’s A/c', 2500]], n: 'cash received from Kiran wrongly credited to Kavita, now rectified' } },
    { e: 'A credit sale of ₹4,000 to Ravi was not recorded at all.', made: 'nothing', right: 'Ravi’s A/c Dr, To Sales A/c ₹4,000', dro: ['Ravi’s A/c', 'Sales A/c', 'Cash A/c', 'Suspense A/c'], cro: ['Sales A/c', 'Ravi’s A/c', 'Purchases A/c', 'Suspense A/c'], j: { dr: [['Ravi’s A/c', 4000]], cr: [['Sales A/c', 4000]], n: 'credit sale to Ravi omitted, now recorded' } },
    { e: 'Wages of ₹3,000 paid for installing new machinery were debited to the wages account.', made: 'Wages A/c Dr, To Cash A/c ₹3,000', right: 'Machinery A/c Dr, To Cash A/c ₹3,000', dro: ['Machinery A/c', 'Wages A/c', 'Cash A/c', 'Suspense A/c'], cro: ['Wages A/c', 'Machinery A/c', 'Cash A/c', 'Suspense A/c'], j: { dr: [['Machinery A/c', 3000]], cr: [['Wages A/c', 3000]], n: 'installation wages wrongly debited to wages, now capitalised' } },
    { e: 'Repairs to the building of ₹2,000 were debited to the building account.', made: 'Building A/c Dr, To Cash A/c ₹2,000', right: 'Repairs A/c Dr, To Cash A/c ₹2,000', dro: ['Repairs A/c', 'Building A/c', 'Cash A/c', 'Suspense A/c'], cro: ['Building A/c', 'Repairs A/c', 'Cash A/c', 'Suspense A/c'], j: { dr: [['Repairs A/c', 2000]], cr: [['Building A/c', 2000]], n: 'repairs wrongly debited to the building account, now rectified' } },
    { e: 'Old machinery sold for ₹10,000 cash was credited to the sales account.', made: 'Cash A/c Dr, To Sales A/c ₹10,000', right: 'Cash A/c Dr, To Machinery A/c ₹10,000', dro: ['Sales A/c', 'Machinery A/c', 'Cash A/c', 'Suspense A/c'], cro: ['Machinery A/c', 'Sales A/c', 'Cash A/c', 'Suspense A/c'], j: { dr: [['Sales A/c', 10000]], cr: [['Machinery A/c', 10000]], n: 'sale of old machinery wrongly credited to sales, now rectified' } },
    { e: 'Goods of ₹1,500 taken by the owner for personal use were not recorded.', made: 'nothing', right: 'Drawings A/c Dr, To Purchases A/c ₹1,500', dro: ['Drawings A/c', 'Purchases A/c', 'Capital A/c', 'Suspense A/c'], cro: ['Purchases A/c', 'Drawings A/c', 'Sales A/c', 'Suspense A/c'], j: { dr: [['Drawings A/c', 1500]], cr: [['Purchases A/c', 1500]], n: 'goods withdrawn by the owner for personal use, now recorded' } },
    { e: 'A credit purchase of ₹6,000 from Gopal was entered in the sales book.', made: 'Gopal’s A/c Dr, To Sales A/c ₹6,000', right: 'Purchases A/c Dr, To Gopal’s A/c ₹6,000', dro: ['Purchases A/c and Sales A/c', 'Purchases A/c only', 'Gopal’s A/c', 'Suspense A/c'], cro: ['Gopal’s A/c (₹12,000)', 'Gopal’s A/c (₹6,000)', 'Sales A/c', 'Suspense A/c'], j: { dr: [['Purchases A/c', 6000], ['Sales A/c', 6000]], cr: [['Gopal’s A/c', 12000]], n: 'credit purchase from Gopal wrongly entered in the sales book, now rectified' } }
  ];
  SIM.rectify = {
    html: function () {
      var x = RX[S.rx] || RX[0], dro = rot(x.dro, S.rx + 1), cro = rot(x.cro, S.rx + 2);
      return '<div class="oc-ctl"><label>Error</label>' + pills('rx', RX.map(function (r, i) { return [i, 'Error ' + (i + 1)]; }), S.rx, 'or') + '</div>' +
        '<div class="oc-card" style="margin:6px 0"><p style="margin:0;color:var(--ink)"><b>' + x.e + '</b></p>' +
        table(['Step', 'Entry'], [['1. Entry made', x.made], ['2. Correct entry', x.right], ['3. Rectifying entry', 'your choice below']]) + '</div>' +
        '<div class="oc-ctl"><label>Debit in the rectifying entry</label>' + dro.map(function (d) { var k = x.dro.indexOf(d); return act('d' + k, d, S.rd === k); }).join('') + '</div>' +
        '<div class="oc-ctl"><label>Credit in the rectifying entry</label>' + cro.map(function (c) { var k = x.cro.indexOf(c); return act('c' + k, c, S.rc === k); }).join('') + '</div><div class="oc-out" id="o-rx"></div>';
    },
    onpill: function () { S.rd = -1; S.rc = -1; },
    act: function (a) { var k = +a.slice(1); if (k >= 0 && k < 4) { if (a.charAt(0) === 'd') S.rd = k; if (a.charAt(0) === 'c') S.rc = k; } },
    update: function () {
      var o = $('#o-rx'); if (!o) return;
      var x = RX[S.rx] || RX[0];
      if (S.rd < 0 || S.rc < 0) { o.innerHTML = '<p class="oc-small" style="margin:0">Pick one debit and one credit. Compare steps 1 and 2: which account is short of a debit, and which has a debit (or lacks a credit) it should not have?</p>'; return; }
      var ok = S.rd === 0 && S.rc === 0, h = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? 'Right.' : 'Not quite. Debit ' + x.dro[0] + ', credit ' + x.cro[0] + '.') + (S.rd === 3 || S.rc === 3 ? ' A suspense account is not used: this error does not affect the trial balance.' : '') + '</div>';
      o.innerHTML = h + jtab([{ d: '2026 Mar 31', dr: x.j.dr, cr: x.j.cr, n: x.j.n }], 'Rectifying entry in the journal');
    }
  };

  /* 5 · suspense account */
  SIM.suspense = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 6px">Ravi Enterprises, 31 March 2026: trial balance debit total ₹3,12,470, credit total ₹3,10,000. The difference of ₹2,470 was put to the credit of a suspense account. Mark each error as found to rectify it.</p>' +
        '<div class="oc-ctl"><label>Errors found</label>' + SUSP.map(function (s, i) { return act('f' + i, (S.sf[i] ? '✓ ' : '') + '(' + 'abcde'.charAt(i) + ') ' + s.t, S.sf[i], '', 'text-align:left;border-radius:14px'); }).join('') + act('fall', 'Find them all', false, 'or') + act('fnone', 'Start again', false) + '</div><div class="oc-out" id="o-s"></div>';
    },
    act: function (a) { var i = +a.slice(1); if (a === 'fall') S.sf = [1, 1, 1, 1, 1]; else if (a === 'fnone') S.sf = [0, 0, 0, 0, 0]; else if (a.charAt(0) === 'f' && i >= 0 && i < SUSP.length) S.sf[i] = S.sf[i] ? 0 : 1; },
    update: function () {
      var o = $('#o-s'); if (!o) return;
      var dr = [], cr = [['By Difference in trial balance', SUSP0]], E = [], bal = SUSP0;
      SUSP.forEach(function (s, i) {
        if (!S.sf[i]) return;
        E.push({ d: E.length ? 'Mar 31' : '2026 Mar 31', dr: s.j.dr, cr: s.j.cr, n: s.j.n });
        if (s.s > 0) { dr.push(['To ' + s.line, s.s]); bal -= s.s; } else if (s.s < 0) { cr.push(['By ' + s.line, -s.s]); bal += -s.s; }
      });
      if (bal > 0) dr.push(['To Balance c/d (still unexplained)', bal]); else if (bal < 0) cr.push(['By Balance c/d (still unexplained)', -bal]);
      var h = (E.length ? jtab(E, 'Rectifying entries') : '<p class="oc-small">No errors found yet.</p>') + tacc('Suspense Account', dr, cr);
      h += bal === 0 ? '<div class="oc-good">The suspense account is closed: every one-sided error has been found. ' + (S.sf[4] ? 'Error (e) was rectified without suspense, because it affected two accounts equally.' : '') + '</div>' :
        '<div class="oc-alert">Suspense still has a ' + (bal > 0 ? 'credit' : 'debit') + ' balance of ' + inr(bal) + ': some error that affects the trial balance is still unfound.' + (S.sf[4] && S.sf.reduce(function (a, b) { return a + b; }, 0) === 1 ? ' Error (e) does not touch suspense.' : '') + '</div>';
      o.innerHTML = h + '<p class="oc-small" style="margin:8px 0 0">Names and figures are made up for practice.</p>';
    }
  };

  /* 6 · before or after the trial balance */
  var BA = [
    { e: 'The sales book was undercast by ₹1,200.', one: 1, acc: 'Sales Account', side: 'cr', txt: 'By Undercasting of sales book', amt: 1200, j: SUSP[0].j },
    { e: 'A payment of ₹750 to Mohan was posted to his account as ₹570.', one: 1, acc: 'Mohan’s Account', side: 'dr', txt: 'To Cash A/c (amount short posted)', amt: 180, j: SUSP[1].j },
    { e: 'Goods of ₹900 returned to a supplier were posted to the debit side of the purchases returns account.', one: 1, acc: 'Purchases Returns Account', side: 'cr', txt: 'By Wrong posting to the debit side (₹900 × 2)', amt: 1800, j: SUSP[2].j },
    { e: 'Discount of ₹350 allowed to Sunil was not posted to the discount allowed account.', one: 1, acc: 'Discount Allowed Account', side: 'dr', txt: 'To Sunil', amt: 350, j: SUSP[3].j },
    { e: 'Furniture of ₹5,000 bought for cash was debited to the purchases account.', one: 0, j: SUSP[4].j },
    { e: 'A credit sale of ₹4,000 to Ravi was not recorded at all.', one: 0, j: { dr: [['Ravi’s A/c', 4000]], cr: [['Sales A/c', 4000]], n: 'credit sale to Ravi omitted, now recorded' } }
  ];
  SIM.beforeafter = {
    html: function () {
      return '<div class="oc-ctl"><label>Error</label>' + pills('bx', BA.map(function (b, i) { return [i, 'Error ' + (i + 1)]; }), S.bx, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Found</label>' + pills('bw', [['before', 'Before the trial balance'], ['after', 'After the trial balance (suspense opened)']], S.bw) + '</div><div class="oc-out" id="o-ba"></div>';
    },
    update: function () {
      var o = $('#o-ba'); if (!o) return;
      var b = BA[S.bx] || BA[0], h = '<p style="margin:0 0 6px;color:var(--ink)"><b>' + b.e + '</b> ' + (b.one ? 'Only one account is wrong: a one-sided error.' : 'Two accounts are wrong by the same amount: a two-sided error.') + '</p>';
      if (!b.one) h += jtab([{ d: '2026 Mar 31', dr: b.j.dr, cr: b.j.cr, n: b.j.n }], 'Journal entry (the same before or after the trial balance)') + '<div class="oc-good">A two-sided error never involves the suspense account: the trial balance was not affected by it.</div>';
      else if (S.bw === 'before') h += tacc(b.acc + ' (extract)', b.side === 'dr' ? [[b.txt, b.amt]] : [], b.side === 'cr' ? [[b.txt, b.amt]] : []) + '<div class="oc-good">Before the trial balance: no journal entry. Only the wrong account is corrected, by writing ' + inr(b.amt) + ' on its ' + (b.side === 'dr' ? 'debit' : 'credit') + ' side with an explanation.</div>';
      else h += jtab([{ d: '2026 Mar 31', dr: b.j.dr, cr: b.j.cr, n: b.j.n }], 'Journal entry through the suspense account') + '<div class="oc-good">After the trial balance: the difference is in suspense, so the wrong account is corrected against suspense. ' + (b.j.dr[0][0] === 'Suspense A/c' ? 'Suspense is debited because ' + b.j.cr[0][0] + ' needed the credit.' : 'Suspense is credited because ' + b.j.dr[0][0] + ' needed the debit.') + '</div>';
      o.innerHTML = h;
    }
  };

  var SIMS = [
    { id: 'tbbuild', icon: '⚖️', title: 'Trial balance builder', desc: 'Nineteen balances of Arjun Stores: put each in the debit or credit column and see whether the trial balance agrees.' },
    { id: 'locate', icon: '🕵️', title: 'Find the error from the difference', desc: 'Six versions of one trial balance: use the 9 test, the half test and the missing balance test to name the cause.' },
    { id: 'classify', icon: '🗂️', title: 'Error classifier', desc: 'Thirteen errors: omission, commission, principle or compensating, and does the trial balance still agree?' },
    { id: 'rectify', icon: '🛠️', title: 'Rectification entry builder', desc: 'Eight two-sided errors: compare the entry made with the correct entry, then choose the debit and credit.' },
    { id: 'suspense', icon: '🧺', title: 'Suspense account', desc: 'Find five errors one by one and watch the suspense account move towards zero.' },
    { id: 'beforeafter', icon: '⏱️', title: 'Before or after the trial balance?', desc: 'The same error rectified before the trial balance and after it: an explanatory entry, or a journal entry through suspense.' }
  ];

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return false; } })();
  function exCount() { return T.reduce(function (a, t) { return a + (t.ex || []).length; }, 0); }

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks : '-', 'marks for this unit (of ' + (ANA ? ANA.theory : 80) + ')'], [T.length, 'topics'], [exCount(), 'worked examples'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">The trial balance is the first check on the ledger: if debits do not equal credits, something is wrong. This chapter teaches you to prepare it, to know which errors it can and cannot catch, and to put errors right with the correct entry at the correct time.</p>' +
      '<ol class="oc-steps"><li><b>Trial balance.</b> Meaning, objectives and the balance method, with the normal side of every kind of balance (topics 1 to 3). Use the builder until you get all nineteen right.</li>' +
      '<li><b>Errors.</b> What agreement proves, the four types and their effect on the trial balance (topics 4 to 6). Use the classifier.</li>' +
      '<li><b>Finding errors.</b> The 9 test, the half test and the missing balance test (topic 7).</li>' +
      '<li><b>Rectification.</b> Two-sided errors by journal entry, one-sided errors before the trial balance, and after it through suspense (topics 8 to 10).</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Balance method', 'list balances only: debit balances left, credit balances right'], ['DEAD CLIC', 'Debits: expenses, assets, drawings. Credits: liabilities, income, capital'], ['Hidden errors', 'complete omission, principle, compensating, wrong account on the right side'], ['Wrong side', 'difference of twice the amount'], ['Made, should, fix', 'the three steps to any rectifying entry'], ['Suspense', 'only for one-sided errors found after the trial balance']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Theory and a long practical</h3><p>This chapter is part of ' + (ANA ? ANA.unit_name + ', worth ' + ANA.unit_marks + ' of the ' + ANA.theory + ' theory marks' : 'Unit 2') + '. Expect MCQs and assertion-reason on errors, and a rectification question with a suspense account.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Project</span><h3 style="margin-top:8px">Used in the comprehensive project</h3><p>The CBSE comprehensive project of a sole proprietorship asks for a trial balance before the final accounts.</p></div></div>' +
      '<p class="oc-note">Names, businesses and figures in the examples and labs are made up for practice.</p>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0] || T[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0], i = T.indexOf(t);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, k) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.icon + ' ' + (k + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (i + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + t.idea + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧮 Open the lab: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">📋 Rules and formats</h3>' + table(['Item or rule', 'What to do / when to use it'], t.f.map(function (f) { return ['<b style="color:var(--navy)">' + f[0] + '</b>', f[1]]; })) +
      '<h3 class="oc-sub">✏️ Worked example' + (t.ex.length > 1 ? 's' : '') + '</h3>' + t.ex.map(function (e) { return '<div class="oc-card" style="margin-top:10px"><p style="margin:0;color:var(--ink)"><b>' + e[0] + '</b></p><div style="margin-top:8px">' + e[1] + '</div></div>'; }).join('') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + r[0] + '</b><span class="exc">' + r[1] + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + h[0] + '</b><span>' + h[1] + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + m + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-card" style="margin-top:18px"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + t.board + '</p><div>' + t.ask.map(function (a) { return '<span class="oc-tag">' + a + '</span>'; }).join('') + '</div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (i > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i - 1].id + '">← Previous topic</button>' : '') + (i < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[i + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var sides = [['Capital', 'Cr'], ['Drawings', 'Dr'], ['Assets (land, building, machinery, furniture, vehicles)', 'Dr'], ['Cash in hand, cash at bank', 'Dr'], ['Bank overdraft', 'Cr'], ['Debtors, bills receivable', 'Dr'], ['Creditors, bills payable', 'Cr'], ['Loan taken', 'Cr'], ['Loan given, investments', 'Dr'], ['Purchases, returns inward', 'Dr'], ['Sales, returns outward', 'Cr'], ['Opening stock', 'Dr'], ['Expenses (wages, rent, salaries, carriage inwards and outwards, insurance)', 'Dr'], ['Losses (bad debts, discount allowed)', 'Dr'], ['Incomes and gains (commission, interest, rent received, discount received)', 'Cr'], ['Provision for doubtful debts, provision for depreciation', 'Cr'], ['Outstanding expenses', 'Cr'], ['Prepaid expenses', 'Dr']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every format and rule in the chapter on one page. Print it or copy it into your notebook.</p>' +
      '<h3 class="oc-sub">Format: trial balance (balance method)</h3>' + table(['S. No.', 'Name of account', 'L.F.', 'Debit balance (₹)', 'Credit balance (₹)'], [['1', 'Cash', '', '✓', ''], ['2', 'Capital', '', '', '✓'], ['…', '…', '', '…', '…']], ['', 'Total', '', 'A', 'B']) +
      '<div class="oc-eq" style="margin-top:6px">A = B: arithmetically correct (not proof of no errors) · A ≠ B: find the errors, or put the difference to suspense</div>' +
      '<h3 class="oc-sub">Which column?</h3>' + table(['Balance', 'Column'], sides.map(function (s) { return [s[0], '<b>' + s[1] + '</b>']; })) +
      '<h3 class="oc-sub">Errors and the trial balance</h3>' + table(['Type', 'Example', 'Trial balance'], [['Omission (complete)', 'Credit sale not recorded at all', 'Agrees'], ['Omission (partial)', 'Sale in the sales book, not posted to the customer', 'Disagrees'], ['Commission: wrong account, right side', 'Kiran’s cash credited to Kavita', 'Agrees'], ['Commission: wrong amount in book of original entry', '₹700 entered as ₹70', 'Agrees'], ['Commission: casting, wrong side, wrong amount in one account', 'Purchases book overcast', 'Disagrees'], ['Principle', 'Furniture debited to purchases', 'Agrees'], ['Compensating', 'Two errors of ₹500 that cancel', 'Agrees']]) +
      '<h3 class="oc-sub">How to rectify</h3>' + table(['Error', 'Found before the trial balance', 'Found after the trial balance'], [['Two-sided (both accounts wrong equally)', 'Journal entry between the two accounts', 'Same journal entry'], ['One-sided (one account wrong)', 'Explanatory entry in that account only', 'Journal entry with the suspense account']]) +
      '<h3 class="oc-sub">Locating errors: the three quick tests</h3>' + table(['Test', 'If it fits, look for'], [['Difference ÷ 9 is a whole number', 'A transposition (54 as 45) or a slide (1,250 as 125)'], ['Half the difference equals a balance', 'That balance in the wrong column'], ['The difference equals a balance', 'That balance left out of the list']]) +
      '<h3 class="oc-sub">Format: suspense account</h3>' + tacc('Suspense Account', [['To Accounts that needed a credit (e.g. Sales A/c)', 0], ['To Difference in trial balance (if the debit column was short)', 0]], [['By Accounts that needed a debit (e.g. Mohan’s A/c)', 0], ['By Difference in trial balance (if the credit column was short)', 0]]).replace(/>0</g, '>…<') +
      '<p class="oc-small">When every one-sided error is found, the two sides total the same and the account closes.</p>' +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting yourself: place balances, find errors, choose the rectifying entry and close the suspense account. Every lab shows the working. Names, businesses and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === cur.id ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + s.desc + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + cur.desc + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, CH = L.chapters || {}, th = ANA.theory || 80, units = ANA.units || [], uc = ANA.unit_chapters || [];
    var html = '<h2 class="oc-sec">Exam weight: how much this unit counts</h2><p class="oc-lead">Class 11 has no board exam. Your school sets the annual paper on the CBSE course structure for 2025-26, which gives marks to each unit.</p>' +
      '<div class="oc-grid oc-g3"><div class="oc-card"><span class="oc-chip ok">Class 11 Accountancy</span><div class="oc-big" style="margin-top:8px">' + ANA.theory + ' + ' + ANA.project + '</div><p>a theory paper of ' + ANA.theory + ' marks (3 hours) and a project of ' + ANA.project + ' marks</p></div>' +
      '<div class="oc-card"><span class="oc-chip or">This chapter’s unit</span><div class="oc-big" style="margin-top:8px">' + ANA.unit_marks + ' of ' + th + '</div><p>' + esc(ANA.unit_name) + ' (' + esc(ANA.part) + ')</p></div>' +
      '<div class="oc-card"><span class="oc-chip">Shared by</span><div class="oc-big" style="margin-top:8px">' + uc.length + ' chapters</div><p>the unit’s marks cover all of them together</p></div></div>' +
      '<h3 class="oc-sub">Unit marks in the theory paper</h3><div class="oc-bars val">' + units.map(function (u) { var me = u.n === ANA.unit_n; return '<div class="oc-bar"><span' + (me ? ' style="font-weight:700;color:var(--navy)"' : '') + '>' + esc(u.name) + (me ? ' (this chapter)' : '') + '</span><div class="tr"><i class="fl' + (me ? ' or' : '') + '" style="width:' + Math.round(u.marks / th * 100) + '%"></i></div><b>' + u.marks + ' marks</b></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Chapters in ' + esc(ANA.unit_name) + '</h3><div class="oc-grid oc-g3">' + uc.map(function (c) { var me = 'ch' + c.n === ANA.chapter, url = CH['ch' + c.n]; return (url && !me ? '<a class="oc-card oc-tool" href="' + url + '">' : '<div class="oc-card"' + (me ? ' style="border:2px solid var(--or)"' : '') + '>') + '<h3>Chapter ' + c.n + ': ' + esc(c.title) + '</h3><p>' + (me ? 'You are here.' : url ? 'Open this chapter →' : 'Coming soon.') + '</p>' + (url && !me ? '</a>' : '</div>'); }).join('') + '</div>' +
      '<p class="oc-note">CBSE gives marks per unit, not per chapter. Each school sets its own Class 11 paper, so treat the unit marks as a guide to how much this group of chapters counts, not as a promise of a fixed number of marks from this chapter.</p>' +
      '<h3 class="oc-sub">Question typology (whole theory paper)</h3><div class="oc-bars val">' + (ANA.typology || []).map(function (t) { return '<div class="oc-bar"><span>' + esc(t.type) + '</span><div class="tr"><i class="fl" style="width:' + t.pct + '%"></i></div><b>' + t.marks + ' marks · ' + t.pct + '%</b></div>'; }).join('') + '</div>' +
      '<p class="oc-small">For this chapter, applying questions are trial balances and rectifying entries; remembering and understanding questions are the types of errors and what a trial balance proves; analysing questions ask for the effect of an error or the cause of a difference.</p>' +
      '<h3 class="oc-sub">Project (' + ANA.project + ' marks): the CBSE options</h3><ol class="oc-steps">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
      '<h3 class="oc-sub">Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where accountancy leads: CA, CMA, CS, B.Com and other commerce routes.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [
    ['What is a trial balance?', 'A statement of all ledger balances on a date, debit balances in one column and credit balances in the other.'],
    ['Which method of preparing a trial balance is in the CBSE syllabus?', 'The balance method only.'],
    ['Four objectives of a trial balance', 'Check arithmetical accuracy, summarise the ledger, base for final accounts, help locate errors.'],
    ['Does agreement of the trial balance prove the books are correct?', 'No. It proves only that debits equal credits.'],
    ['Column for returns outward?', 'Credit.'],
    ['Column for discount allowed?', 'Debit (a loss).'],
    ['Column for a bank overdraft?', 'Credit (a liability).'],
    ['Furniture debited to purchases: type and effect?', 'Error of principle; the trial balance agrees.'],
    ['Sale entered in the sales book but not posted to the customer: type and effect?', 'Partial omission; the trial balance disagrees.'],
    ['Rent ₹1,500 posted to the credit side of rent account: difference?', '₹3,000: twice the amount.'],
    ['Difference divisible by 9 suggests…', 'A transposition (54 as 45) or a slide (1,250 as 125).'],
    ['Errors not disclosed by a trial balance', 'Complete omission, principle, compensating, wrong account on the right side, wrong amount in the book of original entry.'],
    ['Three steps to a rectifying entry', 'Entry made, correct entry, then debit what is short of a debit and credit what is short of a credit.'],
    ['One-sided error found before the trial balance', 'No journal entry: an explanatory entry in the wrong account only.'],
    ['One-sided error found after the trial balance', 'Journal entry with the suspense account.'],
    ['Credit column of the trial balance short: suspense balance?', 'A credit balance.'],
    ['Sales book undercast ₹1,200, after the trial balance: entry?', 'Suspense A/c Dr ₹1,200, To Sales A/c ₹1,200.'],
    ['Credit purchase from Gopal ₹6,000 entered in the sales book: entry?', 'Purchases A/c Dr ₹6,000 and Sales A/c Dr ₹6,000, To Gopal’s A/c ₹12,000.']
  ];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Trial balance and errors</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + x[0] + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[1] + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter rewards a fixed routine. For every error, decide three things before writing anything: which accounts are wrong, whether the trial balance is affected, and whether it was found before or after the trial balance.</p><h3 class="oc-sub">How to score in this chapter</h3><ol class="oc-steps">' +
      ['Trial balance: write the heading with “as on (date)”, list balances only, and total both columns.', 'Use the normal-side rules; take extra care with returns, discounts, overdraft, loans and opening stock.', 'For each error write “made” and “correct” entries in rough, then the rectifying entry.', 'Use suspense only for one-sided errors found after the trial balance.', 'Prepare the suspense account with the opening difference first, then each entry; it should close.', 'For theory, give one example with each type of error.'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' +
      ['Journal: Date | Particulars | L.F. | Dr | Cr; “…Dr” after the debited account, “To” before the credited account.', 'Every rectifying entry has a narration saying what is being rectified.', 'Ledger and suspense account: Dr and Cr sides, “To” on the debit side, “By” on the credit side, totals ruled off.', 'Write the opening suspense line as “By (or To) Difference in trial balance”.', 'For entries before the trial balance, show the account extract with the explanatory line.'].map(function (t) { return '<li>✅ ' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Common traps</span><ul class="oc-list" style="margin-top:10px">' +
      ['Suspense used for an error of principle or a complete omission.', 'Wrong-side posting corrected by the single amount.', 'Purchase entered in the sales book corrected with only one debit.', 'Suspense opened on the wrong side.', 'Returns outward and discount received put in the debit column.', 'A journal entry with a made-up second account for a one-sided error found before the trial balance.'].map(function (t) { return '<li>⚠️ ' + t + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 3: the trial balance and the normal side of balances. Trial balance builder until all nineteen are right; then prepare two trial balances by hand.'], ['Day 3', 'Topics 4 to 6: types of errors and their effect. Error classifier until all thirteen are right.'], ['Day 4', 'Topic 7: locating errors. The find-the-error lab for all six versions.'], ['Days 5 to 7', 'Topics 8 to 10: rectification and suspense. Rectification builder, before-or-after lab and suspense lab; then one full textbook question with six errors and a suspense account, timed.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + w[1] + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Looking ahead: the trial balance is the starting point of the trading and profit and loss account and the balance sheet in Chapters 8 and 9.</p>';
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
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) { S[d.pill] = isNaN(+d.v) ? d.v : +d.v; if (SIM[state.sim].onpill) SIM[state.sim].onpill(d.pill); return rerender(); }
    if (d.act) { if (SIM[state.sim].act) SIM[state.sim].act(d.act); return rerender(); }
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
