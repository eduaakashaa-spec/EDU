/* Accountancy Studio (Class 11) · Chapter 5 · Bank Reconciliation Statement (members).
   Topics, formats and rules, six practice labs, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Accountancy 055, Unit 2 Accounting Process): Bank Reconciliation Statement, need and preparation.
   Every statement is built by one helper (brs) from a signed starting balance and signed items, so the totals in the tables are computed,
   not typed. Rule used throughout: if an item makes the OTHER book higher, add it; if it makes the other book lower, deduct it.
   An overdraft is a negative balance and is written in the minus column. Names and figures are made up for practice. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  /* ------------------------------------------------------------------ money and table helpers */
  function ind(n) { n = Math.round(Math.abs(+n || 0)); var s = String(n); if (s.length <= 3) return s; var l = s.slice(-3), r = s.slice(0, -3); return r.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + l; }
  function inr(n) { return '₹' + ind(n); }
  function sgn(n) { return (n < 0 ? '−' : '') + inr(n); }
  var NUM = 'text-align:right;white-space:nowrap;font-family:JetBrains Mono,monospace';
  function td(v) { return typeof v === 'number' ? '<td style="' + NUM + '">' + ind(v) + '</td>' : '<td>' + (v || '') + '</td>'; }
  function table(head, rows, foot) {
    return '<div class="oc-scroll"><table class="oc-tbl"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(td).join('') + '</tr>'; }).join('') +
      (foot ? '<tr style="font-weight:700;background:var(--cream)">' + foot.map(td).join('') + '</tr>' : '') + '</table></div>';
  }
  function balText(v, book) {
    if (v === 0) return 'nil: the ' + book + ' shows no balance';
    if (book === 'pass book') return v > 0 ? 'favourable: a credit balance in the pass book' : 'overdraft: a debit balance in the pass book';
    return v > 0 ? 'favourable: a debit balance in the cash book (bank column)' : 'overdraft: a credit balance in the cash book (bank column)';
  }
  /* bank reconciliation statement: start is signed (overdraft negative), items are [label, signed amount] */
  function brs(title, startLbl, start, items, other) {
    var rows = [], P = 0, M = 0;
    function put(lbl, v) { if (v >= 0) { P += v; rows.push([lbl, v, '']); } else { M -= v; rows.push([lbl, '', -v]); } }
    put(startLbl + (start < 0 ? ' (overdraft)' : ''), start);
    items.forEach(function (it) { put((it[1] >= 0 ? 'Add: ' : 'Less: ') + it[0], it[1]); });
    var R = P - M;
    return { R: R, html: '<p class="oc-small" style="margin:10px 0 4px;font-weight:700;color:var(--navy)">' + title + '</p>' +
      table(['Particulars', 'Plus items (₹)', 'Minus items (₹)'], rows, ['Total', P, M]) +
      '<div class="oc-eq" style="margin-top:6px">Balance as per ' + other + ' = ' + inr(P) + ' − ' + inr(M) + ' = <b>' + sgn(R) + '</b></div>' +
      '<p class="oc-small" style="margin:4px 0 0">' + (R < 0 ? 'The minus column is bigger, so the result is an ' : 'Result: ') + balText(R, other) + (R < 0 ? ' of ' + inr(R) : '') + '.</p>' };
  }
  /* T-account: dr and cr are [particulars, amount] */
  function tacc(title, dr, cr) {
    var n = Math.max(dr.length, cr.length), sd = 0, sc = 0, i, h;
    dr.forEach(function (x) { sd += x[1]; }); cr.forEach(function (x) { sc += x[1]; });
    h = '<p class="oc-small" style="margin:10px 0 4px;font-weight:700;color:var(--navy);text-align:center">' + title + '</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Dr. Particulars</th><th style="text-align:right">₹</th><th style="border-left:2px solid var(--line)">Particulars</th><th style="text-align:right">₹ Cr.</th></tr>';
    for (i = 0; i < n; i++) h += '<tr><td>' + (dr[i] ? dr[i][0] : '') + '</td>' + (dr[i] ? td(dr[i][1]) : '<td></td>') + '<td style="border-left:2px solid var(--line)">' + (cr[i] ? cr[i][0] : '') + '</td>' + (cr[i] ? td(cr[i][1]) : '<td></td>') + '</tr>';
    return h + '<tr style="font-weight:700;background:var(--cream)"><td></td>' + td(sd) + '<td style="border-left:2px solid var(--line)"></td>' + td(sc) + '</tr></table></div>';
  }
  /* pass book: rows [date, particulars, withdrawal, deposit] */
  function pbook(title, rows) {
    var b = 0;
    return '<p class="oc-small" style="margin:10px 0 4px;font-weight:700;color:var(--navy)">' + title + '</p>' + table(['Date', 'Particulars', 'Withdrawals (Dr) ₹', 'Deposits (Cr) ₹', 'Balance ₹'], rows.map(function (r) {
      b += (r[3] || 0) - (r[2] || 0); return [r[0], r[1], r[2] || '', r[3] || '', ind(b) + (b >= 0 ? ' Cr' : ' Dr')];
    }));
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'books', icon: '📘', name: 'Cash book and pass book: one bank account, two records',
      idea: 'A business records every dealing with its bank in the bank column of its cash book. The bank records the same dealings in the customer’s account in its own books and gives the customer a copy: the pass book, or a bank statement for a period. The two records are mirror images. When you deposit money, your bank balance (an asset to you) goes up, so the cash book is debited; the bank now owes you more, so it credits your account. When you issue a cheque or the bank pays something for you, the cash book is credited and the pass book is debited. So a balance of money in the bank is a debit balance in the cash book and a credit balance in the pass book. This is called a favourable balance. When the business withdraws more than it has, the account is overdrawn: a credit balance in the cash book and a debit balance in the pass book. This is an overdraft, also called an unfavourable balance.',
      f: [['Cash or cheque deposited', 'Cash book (bank column): debit side. Pass book: credit (deposits) column.'],
        ['Cheque issued, cash withdrawn, bank charges', 'Cash book (bank column): credit side. Pass book: debit (withdrawals) column.'],
        ['Favourable balance', 'Debit balance in the cash book = credit balance in the pass book.'],
        ['Overdraft (unfavourable balance)', 'Credit balance in the cash book = debit balance in the pass book.'],
        ['Pass book and bank statement', 'The same record of the account in the bank’s books; a bank statement is the printed or e-statement copy for a period.']],
      ex: [['Meena Traders opened a current account on 1 April 2026 by depositing ₹40,000 in cash. On 3 April it issued cheque No. 211 for ₹15,000 to Kiran & Co, which the bank paid on 5 April. Show the bank column of the cash book and the pass book.',
        tacc('Cash book (bank column) of Meena Traders', [['1 Apr: To Cash (C)', 40000]], [['3 Apr: By Kiran & Co (chq 211)', 15000], ['30 Apr: By Balance c/d', 25000]]) +
        pbook('Pass book of Meena Traders (bank’s record)', [['1 Apr', 'By Cash', 0, 40000], ['5 Apr', 'To Cheque No. 211', 15000, 0]]) +
        '<p style="margin-top:8px">Both show ₹25,000, but on opposite sides: a debit balance in the cash book and a credit balance in the pass book. The balance is favourable.</p>']],
      rules: [['The two books show the same balance on opposite sides', 'Only when every entry has reached both books by the same date. Usually some entry is still in one book only, so the balances differ: that is why a BRS is needed.'],
        ['A debit balance in the cash book bank column means money in the bank', 'A credit balance means overdraft. The cash column of a cash book can never have a credit balance, but the bank column can.'],
        ['The bank credits your account when you deposit', 'From the bank’s point of view you are its creditor: it owes you the money.']],
      hooks: [['“Mirror books”', 'Same entries, opposite sides.'], ['“Dr in my book, Cr in the bank’s”', 'That is a favourable balance; the reverse is an overdraft.']],
      mist: ['Reading a credit balance in the pass book as an overdraft.', 'Saying the cash column can have a credit balance like the bank column.', 'Treating the pass book as one of the business’s own books of account.'],
      board: 'MCQ and assertion-reason on which side an entry goes in each book; short answers such as “What does a debit balance in the pass book show?” or “Distinguish between the cash book and the pass book.”',
      ask: ['MCQ', 'Assertion-reason', '1 to 3 marks'], sim: 'classify' },
    { id: 'need', icon: '🎯', name: 'Meaning and need for a bank reconciliation statement',
      idea: 'A bank reconciliation statement (BRS) is a statement prepared on a particular date that lists, item by item, why the bank balance in the cash book differs from the balance in the pass book, and shows that the two agree once those items are allowed for. It is prepared by the account holder, not by the bank. It is a statement, not an account: nothing in it is posted to the ledger. It is needed because it brings out errors in either book, shows cheques that are still waiting to be paid or cleared, brings to light bank charges, interest, direct receipts and payments that the business has not yet recorded, discourages fraud by staff who handle the bank, and gives the correct bank balance to show in the balance sheet.',
      f: [['Bank reconciliation statement', 'A statement on a given date explaining the difference between the cash book and pass book balances.'],
        ['Heading', '“Bank Reconciliation Statement of (business) as on (date)”: always a date, because the differences change from day to day.'],
        ['When to prepare', 'Whenever the pass book or statement arrives, usually every month, and always on the last day of the year before the final accounts.'],
        ['Not an account', 'No debit or credit sides and no ledger folio; it uses plus and minus columns.']],
      ex: [['Arjun Stores finds no error in its cash book. Why should it still prepare a BRS on 31 March 2026?',
        '<p>Because the balances can differ for reasons that are not errors: cheques deposited on 30 and 31 March may not have been credited yet, cheques issued late in March may not have been presented, and the bank may have debited charges or credited interest that Arjun Stores learns about only from the statement. The BRS lists these, shows the correct bank balance for the balance sheet, and tells the owner which entries still have to be made in the cash book (charges, interest, direct receipts and payments).</p>']],
      rules: [['A BRS is prepared on a specific date', 'A cheque issued in March and presented in April is a reconciling item on 31 March, but not on 30 April.'],
        ['A BRS does not correct anything by itself', 'Items found in it, such as bank charges, interest or cash book errors, are then entered in the cash book. Timing items such as cheques not yet presented need no entry: they clear on their own.'],
        ['It is prepared by the account holder', 'If the bank has made a mistake, the business tells the bank, which corrects its own record.']],
      hooks: [['“Reconcile: make the two books friends”', 'Explain every rupee of difference.'], ['“Statement, not account”', 'Plus and minus columns, no Dr and Cr sides.']],
      mist: ['Calling the BRS an account or posting it to the ledger.', 'Writing “for the month of” instead of “as on (date)” in the heading.', 'Saying the bank prepares the BRS.'],
      board: 'Short answers: meaning of a BRS, three or four reasons it is needed, who prepares it. Often asked as a 3-mark theory question or as an assertion-reason item.',
      ask: ['Short answer', '3 marks', 'Assertion-reason'], sim: 'timing' },
    { id: 'timing', icon: '⏳', name: 'Timing differences: cheques issued and cheques deposited',
      idea: 'Most differences are only differences of timing. (1) Cheques issued but not yet presented for payment: the business credits its cash book the day it issues the cheque, but the bank debits the account only when the payee presents the cheque. Until then the pass book balance is higher than the cash book balance. (2) Cheques deposited but not yet collected (cleared): the business debits its cash book on the day it deposits the cheque, but the bank credits the account only after the cheque clears. Until then the pass book balance is lower. A cheque recorded in the cash book but not yet sent to the bank at all is treated in the same way. The rule for the statement: when an item makes the other book higher, add it; when it makes the other book lower, deduct it.',
      f: [['Cheque issued, not yet presented', 'Pass book higher. From the cash book balance: add. From the pass book balance: less.'],
        ['Cheque deposited, not yet credited (not cleared)', 'Pass book lower. From the cash book balance: less. From the pass book balance: add.'],
        ['Cheque entered in the cash book but not sent to the bank', 'Same as deposited but not credited.'],
        ['The one rule', 'Item makes the other book higher: add. Makes it lower: less.']],
      ex: [['On 31 March 2026 the cash book of Meena Traders shows a bank balance of ₹56,000. Cheques of ₹18,500 issued to suppliers have not been presented, and cheques of ₹9,200 deposited on 30 March have not been credited. Find the balance as per the pass book.',
        brs('Bank Reconciliation Statement of Meena Traders as on 31 March 2026', 'Balance as per cash book', 56000, [['cheques issued but not yet presented', 18500], ['cheques deposited but not yet credited', -9200]], 'pass book').html +
        '<p style="margin-top:8px">Check the logic: the suppliers’ cheques are still in the bank’s hands as money, so the pass book is higher (add); the deposited cheques are not yet in the pass book, so it is lower (less).</p>']],
      rules: [['Cheque issued, not presented: add to the cash book balance', 'Only if it is unpaid on the BRS date. A cheque issued and presented in the same month is in both books and is not a reconciling item.'],
        ['Cheque deposited, not credited: deduct from the cash book balance', 'If the cheque is later dishonoured, that is a separate item (see the next topic).'],
        ['Starting from the pass book, reverse every rule', 'Add becomes less and less becomes add, because you are travelling in the opposite direction.']],
      hooks: [['“Issued, not presented: the bank still has it”', 'Pass book higher: add from the cash book.'], ['“Deposited, not cleared: the bank hasn’t got it”', 'Pass book lower: less from the cash book.']],
      mist: ['Adding cheques deposited but not credited when starting from the cash book.', 'Using the date the payee received the cheque instead of the date the bank paid it.', 'Forgetting to reverse the rules when starting from the pass book.'],
      board: 'Numerical BRS questions always contain these two items. Also asked as MCQ: “Cheques issued but not presented are added to which balance?”',
      ask: ['MCQ', 'Numerical', '3 to 4 marks'], sim: 'timing' },
    { id: 'bankside', icon: '🏦', name: 'Items recorded first by the bank',
      idea: 'Some entries reach the pass book before the cash book, because the business learns of them only when it reads the statement. Debits by the bank lower the pass book balance: bank charges, interest on an overdraft, payments the bank makes on standing instructions (insurance premium, loan instalment, an electricity bill through an auto-debit mandate), and a cheque deposited by the business that is dishonoured. Credits by the bank raise the pass book balance: interest allowed on the balance, amounts paid by customers directly into the account by NEFT, RTGS or UPI, and dividends, interest or bills collected by the bank for the business.',
      f: [['Bank charges, interest on overdraft', 'Debited by the bank only: pass book lower. From the cash book: less.'],
        ['Direct payments on standing instructions (insurance, loan instalment)', 'Debited by the bank only: from the cash book, less.'],
        ['Cheque deposited and dishonoured, dishonour not in the cash book', 'The bank debits it back: from the cash book, less.'],
        ['Interest allowed by the bank', 'Credited by the bank only: pass book higher. From the cash book: add.'],
        ['Direct deposit by a customer; dividend or interest collected by the bank', 'Credited by the bank only: from the cash book, add.']],
      ex: [['On 30 June 2026 the cash book of Arjun Stores shows a bank balance of ₹42,600. The pass book shows: bank charges ₹350; interest allowed ₹1,200; ₹15,000 paid directly by a customer, Ravi, by NEFT; insurance premium ₹6,500 paid by the bank on standing instructions; a cheque of ₹4,800 deposited earlier and dishonoured. None of these is in the cash book. Find the pass book balance.',
        brs('Bank Reconciliation Statement of Arjun Stores as on 30 June 2026', 'Balance as per cash book', 42600, [['interest allowed by the bank', 1200], ['direct deposit by Ravi (NEFT)', 15000], ['bank charges', -350], ['insurance premium paid by the bank', -6500], ['cheque dishonoured', -4800]], 'pass book').html]],
      rules: [['Credit by the bank not in the cash book: add to the cash book balance', 'Then record it in the cash book (debit bank column), because it is a real receipt.'],
        ['Debit by the bank not in the cash book: deduct from the cash book balance', 'Then record it in the cash book (credit bank column), because it is a real payment or loss.'],
        ['A dishonoured cheque is a debit by the bank', 'If the dishonour has already been entered in the cash book too, it is in both books and is not a reconciling item.']],
      hooks: [['“The bank told me later”', 'Bank-first items are added if they are credits, deducted if they are debits, starting from the cash book.'], ['“Charges hurt, interest helps”', 'Charges and overdraft interest lower the pass book; interest allowed raises it.']],
      mist: ['Treating interest on overdraft (a charge) as interest allowed (an income).', 'Adding a dishonoured cheque from the cash book balance.', 'Leaving these items out of the cash book after the BRS shows them.'],
      board: 'Numerical BRS questions with four to eight items; theory on the causes of difference with examples.',
      ask: ['Numerical', '4 to 6 marks', 'Short answer'], sim: 'match' },
    { id: 'errors', icon: '🧯', name: 'Errors in the cash book or the pass book',
      idea: 'Errors also cause differences. The business may record a wrong amount, enter a receipt on the payments side, or add up (cast) the bank column wrongly. The bank may debit or credit our account with an amount that belongs to another customer, or record a wrong amount. Ask one question: what did this error do to the balance of the book that contains it? If an error made the cash book balance too high, the pass book is lower than the cash book, so starting from the cash book you deduct the amount of the error. If a bank error made the pass book too high, starting from the cash book you add it.',
      f: [['Cash book receipts side overcast, or a payment recorded short', 'Cash book too high: from the cash book, less the error.'],
        ['Cash book receipts side undercast, or a payment recorded in excess', 'Cash book too low: from the cash book, add the error.'],
        ['A deposit entered on the credit side of the cash book', 'Cash book too low by twice the amount: from the cash book, add twice the amount.'],
        ['Bank wrongly debits our account', 'Pass book too low: from the cash book, less.'],
        ['Bank wrongly credits our account', 'Pass book too high: from the cash book, add.']],
      ex: [['The cash book of Ravi Enterprises shows a bank balance of ₹30,000 on 31 March 2026. (a) A cheque of ₹1,850 issued to a supplier was entered in the cash book as ₹1,580. (b) The receipts side of the bank column was overcast by ₹1,000. (c) The bank credited our account with ₹2,500 that belonged to another customer. Prepare the BRS.',
        brs('Bank Reconciliation Statement of Ravi Enterprises as on 31 March 2026', 'Balance as per cash book', 30000, [['cheque of ₹1,850 entered as ₹1,580 (cash book too high by ₹270)', -270], ['receipts side of the cash book overcast', -1000], ['amount wrongly credited by the bank', 2500]], 'pass book').html +
        '<p style="margin-top:8px">Error (a): only ₹1,580 was taken off in the cash book but the bank paid ₹1,850, so the cash book is ₹270 higher than the pass book. 270 = 9 × 30: a transposed figure always gives a difference divisible by 9.</p>']],
      rules: [['Work out the effect of the error on its own book first', 'Then apply the one rule: other book higher, add; lower, less.'],
        ['A receipt entered on the wrong side moves the balance by twice the amount', 'Once to remove it from the wrong side and once to put it on the right side.'],
        ['Cash book errors are corrected in the cash book; bank errors by the bank', 'Both still appear in the BRS prepared on that date.']],
      hooks: [['“Too high? Take it off”', 'Starting from a book that is too high because of an error, deduct the error.'], ['“Wrong side, double it”', 'Entries on the wrong side count twice.']],
      mist: ['Using the full amount (₹1,850) instead of the difference (₹270).', 'Adjusting a wrong-side entry by the single amount.', 'Treating a bank’s wrong debit as a cash book error.'],
      board: 'Error items appear in most numerical BRS questions, often one or two per question. Assertion-reason on wrong-side entries is common.',
      ask: ['Numerical', 'Assertion-reason', '4 to 6 marks'], sim: 'classify' },
    { id: 'fromcb', icon: '🧮', name: 'Preparing a BRS starting from the cash book balance',
      idea: 'Steps: (1) write the heading with the name of the business and the date; (2) start with the balance as per the cash book: a favourable (debit) balance goes in the plus column; (3) add every item that makes the pass book higher: cheques issued not presented, credits made by the bank only, cash book errors that made it too low, bank errors that made the pass book too high; (4) deduct every item that makes the pass book lower; (5) total both columns; plus total minus minus total is the balance as per the pass book. A positive answer is a favourable balance; a negative answer is an overdraft.',
      f: [['Balance as per pass book', '= balance as per cash book + plus items − minus items'],
        ['Format', 'Particulars | Plus items (₹) | Minus items (₹), then totals and the final balance'],
        ['Final line', '“Balance as per pass book”, with favourable or overdraft written beside it']],
      ex: [['On 31 March 2026 the cash book of Meena Traders shows a bank balance of ₹68,400. (i) Cheques of ₹21,000 issued have not been presented. (ii) Cheques of ₹14,500 deposited have not been credited. (iii) Bank charges ₹420 and (iv) interest allowed ₹1,150 appear only in the pass book. (v) A customer, Sunita, deposited ₹8,000 directly. (vi) The bank paid an insurance premium of ₹3,600 on standing instructions. Prepare the BRS.',
        brs('Bank Reconciliation Statement of Meena Traders as on 31 March 2026', 'Balance as per cash book (favourable)', 68400, [['cheques issued but not yet presented', 21000], ['interest allowed by the bank', 1150], ['direct deposit by Sunita', 8000], ['cheques deposited but not yet credited', -14500], ['bank charges', -420], ['insurance premium paid by the bank', -3600]], 'pass book').html]],
      rules: [['Put every plus item first and every minus item after, or mix them in question order', 'Either is accepted, but each amount must be in the correct column and both columns totalled.'],
        ['The answer must say which balance it is', 'Write “Balance as per pass book (favourable)” or “(overdraft)”, never a bare number.'],
        ['Each item is used once', 'If an item is in both books (for example a cheque issued and paid in the same month), leave it out.']],
      hooks: [['“Start, adjust, total, finish”', 'The four lines of every statement.'], ['“Plus, minus, then subtract”', 'Total the plus column, total the minus column, subtract.']],
      mist: ['Netting items in your head and writing only one figure.', 'Leaving out the heading or the date.', 'Writing the final balance without saying favourable or overdraft.'],
      board: 'The core 4 to 6-mark practical question in this chapter. The project option also asks for a BRS from a cash book and pass book with twenty to twenty-five transactions.',
      ask: ['Numerical', '4 to 6 marks', 'Project'], sim: 'builder' },
    { id: 'frompb', icon: '🔁', name: 'Starting from the pass book balance',
      idea: 'Sometimes the question gives the pass book (or bank statement) balance and asks for the cash book balance. Use the same rule, now pointed the other way: an item that makes the cash book higher than the pass book is added; one that makes it lower is deducted. So every rule simply flips: cheques issued not presented are deducted, cheques deposited not credited are added, bank charges are added, interest allowed is deducted. The final line is the balance as per the cash book.',
      f: [['Balance as per cash book', '= balance as per pass book + plus items − minus items'],
        ['Cheques issued, not presented', 'From the pass book: less.'],
        ['Cheques deposited, not credited', 'From the pass book: add.'],
        ['Bank charges, insurance paid by bank, dishonour', 'From the pass book: add.'],
        ['Interest allowed, direct deposits, collections', 'From the pass book: less.']],
      ex: [['On 31 December 2026 the pass book of Arjun Stores shows a credit balance of ₹45,300. Cheques issued ₹12,400 have not been presented; cheques deposited ₹7,750 have not been cleared; bank charges ₹250 and interest on investments ₹2,000 collected by the bank are not in the cash book. Find the cash book balance.',
        brs('Bank Reconciliation Statement of Arjun Stores as on 31 December 2026', 'Balance as per pass book (favourable)', 45300, [['cheques deposited but not yet cleared', 7750], ['bank charges not in the cash book', 250], ['cheques issued but not yet presented', -12400], ['interest on investments collected by the bank', -2000]], 'cash book').html]],
      rules: [['From the pass book, every rule from the cash book reverses', 'The items are the same; only the direction changes.'],
        ['A credit balance in the pass book is favourable', 'Do not let the word “credit” make you write it in the minus column.'],
        ['Check your answer by going back', 'Start from your answer, apply the cash-book rules, and you must land on the given pass book balance.']],
      hooks: [['“Flip the direction, flip the sign”', 'From the pass book every add becomes less.'], ['“Go there and back”', 'Rework from the answer to check.']],
      mist: ['Using the cash-book rules unchanged when starting from the pass book.', 'Treating a credit balance in the pass book as an overdraft.', 'Ending with “balance as per pass book” when the start was the pass book.'],
      board: 'Numerical questions give either balance; some give the bank statement balance and say “Dr” or “Cr” to test whether you can tell favourable from overdraft.',
      ask: ['Numerical', '4 to 6 marks'], sim: 'quiz' },
    { id: 'overdraft', icon: '🔻', name: 'Overdraft: starting from an unfavourable balance',
      idea: 'With an overdraft the business owes the bank. Write the overdraft as a minus item (in the minus column), then apply exactly the same add and less rules. If the minus column total is larger at the end, the answer is an overdraft in the other book; if the plus column is larger, the overdraft has turned into a favourable balance. Some books teach a separate set of reversed rules for overdrafts; the minus-column method gives the same answer with one set of rules.',
      f: [['Overdraft as per cash book', 'Credit balance in the cash book: write it in the minus column.'],
        ['Overdraft as per pass book', 'Debit balance in the pass book: write it in the minus column.'],
        ['Result', 'Minus total bigger: overdraft in the other book. Plus total bigger: favourable balance.']],
      ex: [['On 31 March 2026 the cash book of Ravi Enterprises shows an overdraft of ₹25,000. Cheques issued ₹9,000 have not been presented; cheques deposited ₹6,500 have not been credited; interest on overdraft ₹1,100 and bank charges ₹300 are in the pass book only. Find the balance as per the pass book.',
        brs('Bank Reconciliation Statement of Ravi Enterprises as on 31 March 2026', 'Balance as per cash book', -25000, [['cheques issued but not yet presented', 9000], ['cheques deposited but not yet credited', -6500], ['interest on overdraft charged by the bank', -1100], ['bank charges', -300]], 'pass book').html],
        ['The pass book of Sunrise Traders shows an overdraft (debit balance) of ₹14,000. Cheques deposited ₹3,500 have not been cleared and bank charges ₹200 are not in the cash book. Find the cash book balance.',
        brs('Bank Reconciliation Statement of Sunrise Traders', 'Balance as per pass book', -14000, [['cheques deposited but not yet cleared', 3500], ['bank charges not in the cash book', 200]], 'cash book').html]],
      rules: [['An overdraft is a negative balance', 'So it starts in the minus column; the add and less rules do not change.'],
        ['The answer can switch sides', 'A large item (say a big direct deposit) can turn an overdraft into a favourable balance, or the reverse.'],
        ['Interest on overdraft is a debit by the bank', 'From the cash book it is deducted, which makes the pass book overdraft larger.']],
      hooks: [['“Overdraft lives in the minus column”', 'Then use the normal rules.'], ['“Bigger minus, still overdrawn”', 'Read the result from which column wins.']],
      mist: ['Putting an overdraft in the plus column.', 'Using reversed rules and the minus-column method together, which reverses everything twice.', 'Calling a final negative figure favourable.'],
      board: 'At least one overdraft question is very common: “Overdraft as per cash book ₹…, find the balance as per pass book.” Assertion-reason on what a debit balance in the pass book means.',
      ask: ['Numerical', '4 to 6 marks', 'Assertion-reason'], sim: 'builder' },
    { id: 'amended', icon: '🛠️', name: 'Adjusting the cash book first (amended cash book)',
      idea: 'Some questions ask you to prepare an amended (adjusted) cash book first and then the BRS. Step 1: enter in the cash book every item that the business should have recorded but has not: bank charges, interest, direct receipts and payments, dishonoured cheques, and corrections of cash book errors. The amended balance is the true bank balance, the figure shown in the balance sheet. Step 2: prepare the BRS from the amended balance. Only the items the bank has not yet recorded (cheques issued not presented, cheques deposited not credited) and the bank’s own errors are left. Textbooks differ in how much they use this method: if your question does not ask for an amended cash book, the direct method in the earlier topics is enough.',
      f: [['Into the amended cash book', 'Bank charges, interest allowed or charged, direct deposits and payments, dishonoured cheques, cash book errors.'],
        ['Left for the BRS', 'Cheques issued not presented, cheques deposited not credited, errors made by the bank.'],
        ['Balance sheet figure', 'The amended cash book balance, not the pass book balance.']],
      ex: [['Use the Meena Traders data of topic 6 (cash book ₹68,400 on 31 March 2026). Prepare the amended cash book and then the BRS.',
        tacc('Amended cash book (bank column) of Meena Traders', [['To Balance b/d', 68400], ['To Interest', 1150], ['To Sunita (direct deposit)', 8000]], [['By Bank charges', 420], ['By Insurance premium', 3600], ['By Balance c/d (amended)', 73530]]) +
        brs('Bank Reconciliation Statement of Meena Traders as on 31 March 2026', 'Balance as per amended cash book', 73530, [['cheques issued but not yet presented', 21000], ['cheques deposited but not yet credited', -14500]], 'pass book').html +
        '<p style="margin-top:8px">The same ₹80,030 as the direct method, but now the BRS has only the two timing items, and ₹73,530 goes to the balance sheet.</p>']],
      rules: [['Only items the business itself should record go in the amended cash book', 'Cheques not yet presented or cleared are correct in the cash book already; never enter them again.'],
        ['Bank errors never go in the cash book', 'They stay in the BRS and are reported to the bank.'],
        ['The amended balance is the balance sheet figure', 'The pass book balance is not used in the balance sheet.']],
      hooks: [['“Fix my book, explain the bank’s”', 'Amend the cash book for what you missed; the BRS explains only what the bank has not done yet.']],
      mist: ['Entering cheques not yet presented in the amended cash book.', 'Entering a bank error in the cash book.', 'Showing the pass book balance in the balance sheet.'],
      board: 'Asked as a two-part question (amended cash book, then BRS) in some schools; the direct method is enough when only a BRS is asked.',
      ask: ['Numerical', '6 marks'], sim: 'amended' }
  ];

  /* ------------------------------------------------------------------ lab state and helpers */
  var S = { ci: 0, ans: '', wh: '', done: {}, bs: 'cb', bt: 'fav', bb: 50000, on: [1, 1, 1, 1, 1, 0, 0, 0], mk: 0, qz: 0, qa: -1, qd: {}, am: 0, amc: {}, dd: 29, cd: 2, iss: 27, pd: 3 };
  var state = { tab: 'start', topic: 'books', sim: 'classify' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function act(name, label, on, cls) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-act="' + name + '" aria-pressed="' + (!!on) + '">' + label + '</button>'; }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h }; }
  function lab(g, s, x, y, col, al, fnt) { g.font = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  /* hi: which book shows MORE because of the item. Starting from the cash book: hi = 'pb' means add. */
  function signFrom(start, hi) { return (start === 'cb') === (hi === 'pb') ? 1 : -1; }
  var SIM = {};

  /* 1 · classify a difference */
  var CI = [
    ['Cheque issued', 'Cheque of ₹6,000 issued to Kiran & Co on 29 March, not presented for payment by 31 March', 'cb', 'pb', 6000, 'Entered on the credit side of the cash book on 29 March. The bank has not paid it yet, so the pass book still shows the money: pass book higher.'],
    ['Cheque deposited', 'Cheque of ₹4,500 deposited on 31 March and credited by the bank on 2 April', 'cb', 'cb', 4500, 'Debited in the cash book on 31 March; not yet credited by the bank, so the pass book is lower.'],
    ['Bank charges', 'Bank charges of ₹180 debited in the pass book only', 'pb', 'cb', 180, 'The bank has reduced the balance; the cash book has not yet. Pass book lower.'],
    ['Interest allowed', 'Interest of ₹950 credited by the bank', 'pb', 'pb', 950, 'The bank added interest; the business will learn of it from the statement. Pass book higher.'],
    ['Direct deposit', 'A customer paid ₹12,000 directly into the account by NEFT', 'pb', 'pb', 12000, 'Credited by the bank only. Pass book higher.'],
    ['Standing instruction', 'The bank paid an insurance premium of ₹3,200 on standing instructions', 'pb', 'cb', 3200, 'Debited by the bank only. Pass book lower.'],
    ['Dishonour', 'A cheque of ₹5,000 deposited and recorded in the cash book was dishonoured; only the bank has recorded the dishonour', 'pb', 'cb', 5000, 'The bank debited it back. Pass book lower.'],
    ['Dividend collected', 'Dividend of ₹2,400 collected by the bank on the business’s shares', 'pb', 'pb', 2400, 'Credited by the bank only. Pass book higher.'],
    ['Interest on overdraft', 'Interest on overdraft of ₹700 charged by the bank', 'pb', 'cb', 700, 'A charge, debited by the bank only. Pass book lower (or the overdraft larger).'],
    ['Overcast receipts', 'The receipts side of the bank column was overcast by ₹1,000', 'err', 'cb', 1000, 'An error in the cash book that made its balance ₹1,000 too high. Cash book higher.'],
    ['Wrong amount', 'A cheque of ₹2,650 issued was entered in the cash book as ₹2,560', 'err', 'cb', 90, 'Only ₹2,560 was taken off in the cash book; the bank paid ₹2,650. Cash book higher by ₹90 (a transposition: 90 is divisible by 9).'],
    ['Wrong side', 'A deposit of ₹3,000 was entered on the credit side of the bank column', 'err', 'pb', 6000, 'The cash book took ₹3,000 off instead of adding ₹3,000: it is too low by ₹6,000. Pass book higher by ₹6,000.'],
    ['Bank’s wrong debit', 'The bank debited our account with ₹1,500, a cheque of another customer', 'err', 'cb', 1500, 'A bank error that made the pass book too low.'],
    ['Bank’s wrong credit', 'The bank credited our account with ₹800 meant for another customer', 'err', 'pb', 800, 'A bank error that made the pass book too high.'],
    ['Loan instalment', 'The bank debited a loan instalment (EMI) of ₹7,500 on standing instructions', 'pb', 'cb', 7500, 'Debited by the bank only. Pass book lower.']
  ];
  var WH = { cb: 'recorded in the cash book only (the bank has not recorded it yet)', pb: 'recorded by the bank only (the business has not recorded it yet)', err: 'an error in one of the books' };
  SIM.classify = {
    html: function () {
      var it = CI[S.ci] || CI[0];
      return '<div class="oc-ctl"><label>Pick a difference</label>' + pills('ci', CI.map(function (c, i) { return [i, (i + 1) + '. ' + c[0]]; }), S.ci) + '</div>' +
        '<div class="oc-card" style="margin:6px 0"><p style="margin:0;color:var(--ink)"><b>' + it[1] + '.</b> The cash book shows a favourable balance and you start the BRS from it.</p></div>' +
        '<div class="oc-ctl"><label>Q1. What kind of difference is it?</label>' + act('w-cb', 'In the cash book only', S.wh === 'cb') + act('w-pb', 'In the pass book only', S.wh === 'pb') + act('w-err', 'An error', S.wh === 'err') + '</div>' +
        '<div class="oc-ctl"><label>Q2. Starting from the cash book balance, do you add or deduct it?</label>' + act('add', 'Add (plus column)', S.ans === 'add', 'or') + act('less', 'Less (minus column)', S.ans === 'less', 'or') + '</div><div class="oc-out" id="o-cl"></div>';
    },
    onpill: function () { S.ans = ''; S.wh = ''; },
    act: function (a) { if (a === 'add' || a === 'less') S.ans = a; else if (a.indexOf('w-') === 0) S.wh = a.slice(2); },
    update: function () {
      var o = $('#o-cl'); if (!o) return;
      var it = CI[S.ci] || CI[0], need = it[3] === 'pb' ? 'add' : 'less', h = '';
      if (S.wh) h += '<div class="' + (S.wh === it[2] ? 'oc-good' : 'oc-alert') + '">Q1: ' + (S.wh === it[2] ? 'Right. ' : 'Not quite. ') + 'It is ' + WH[it[2]] + '.</div>';
      if (S.ans) {
        h += '<div class="' + (S.ans === need ? 'oc-good' : 'oc-alert') + '">Q2: ' + (S.ans === need ? 'Right: ' : 'Not quite: ') + need + ' ' + inr(it[4]) + '. ' + it[5] + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">From the cash book: ' + (need === 'add' ? 'add' : 'less') + ' ' + inr(it[4]) + ' · From the pass book: ' + (need === 'add' ? 'less' : 'add') + ' ' + inr(it[4]) + '</div>';
        if (S.wh) S.done[S.ci] = S.wh === it[2] && S.ans === need;
      }
      if (!S.wh && !S.ans) h += '<p class="oc-small" style="margin:0">Answer both questions. Think: after this item, which book shows more money in the bank?</p>';
      var k = Object.keys(S.done), right = k.filter(function (x) { return S.done[x]; }).length;
      o.innerHTML = h + '<p class="oc-small" style="margin:8px 0 0">Items answered: ' + k.length + ' of ' + CI.length + ' · fully right: ' + right + '. Names and figures are made up for practice.</p>';
    }
  };

  /* 2 · BRS builder */
  var BI = [['cheques issued but not yet presented', 15000, 'pb'], ['cheques deposited but not yet credited', 9500, 'cb'], ['bank charges', 400, 'cb'], ['interest allowed by the bank', 1250, 'pb'], ['direct deposit by a customer', 6000, 'pb'], ['payment by the bank on standing instructions', 2800, 'cb'], ['cheque deposited and dishonoured', 3500, 'cb'], ['interest on overdraft', 900, 'cb']];
  SIM.builder = {
    html: function () {
      return '<div class="oc-ctl"><label>Start from</label>' + pills('bs', [['cb', 'Cash book balance'], ['pb', 'Pass book balance']], S.bs, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Starting balance is</label>' + pills('bt', [['fav', 'Favourable'], ['od', 'Overdraft']], S.bt) + '</div>' +
        slider('bb', 'starting balance (₹)', 0, 100000, 500) +
        '<div class="oc-ctl"><label>Items on the BRS date (tap to include or leave out)</label>' + BI.map(function (b, i) { return act('tog' + i, (S.on[i] ? '✓ ' : '') + b[0] + ' ' + inr(b[1]), S.on[i]); }).join('') + '</div><div class="oc-out" id="o-b"></div>';
    },
    act: function (a) { var i = +a.slice(3); if (a.indexOf('tog') === 0 && i >= 0 && i < BI.length) S.on[i] = S.on[i] ? 0 : 1; },
    update: function () {
      var o = $('#o-b'); if (!o) return;
      var st = (S.bt === 'od' ? -1 : 1) * S.bb, from = S.bs === 'cb' ? 'cash book' : 'pass book', other = S.bs === 'cb' ? 'pass book' : 'cash book', items = [], why = [];
      BI.forEach(function (b, i) { if (!S.on[i]) return; var s = signFrom(S.bs, b[2]); items.push([b[0], s * b[1]]); why.push('<li><b>' + (s > 0 ? 'Add' : 'Less') + ' ' + inr(b[1]) + '</b>: ' + b[0] + ' makes the ' + (b[2] === 'pb' ? 'pass book' : 'cash book') + ' higher, so the ' + other + ' is ' + (s > 0 ? 'higher' : 'lower') + ' than the ' + from + '.</li>'); });
      var r = brs('Bank Reconciliation Statement of Meena Traders as on 31 March 2026', 'Balance as per ' + from + (S.bt === 'od' && S.bb ? '' : S.bb ? ' (favourable)' : ''), st, items, other);
      var chk = r.R - items.reduce(function (a, x) { return a + x[1]; }, 0);
      o.innerHTML = r.html + (why.length ? '<ul class="oc-list" style="margin-top:8px">' + why.join('') + '</ul>' : '<p class="oc-small">No items included: the two balances agree.</p>') +
        '<div class="oc-good">Check by going back: ' + sgn(r.R) + ' with every sign reversed gives ' + sgn(chk) + ', the ' + from + ' balance you started with.</div>' +
        (S.bt === 'od' ? '<p class="oc-small">The overdraft is entered in the minus column; the add and less rules do not change.</p>' : '');
    }
  };

  /* 3 · match the cash book with the pass book */
  var CBD = [['1 Mar', 'To Balance b/d', 20000, 0], ['5 Mar', 'To Cash', 15000, 1], ['12 Mar', 'To Asha (cheque)', 8000, 3], ['28 Mar', 'To Vikram (cheque)', 6500, -1], ['30 Mar', 'To Nisha (cheque)', 4200, -1]];
  var CBC = [['8 Mar', 'By Rahul (chq 101)', 7000, 2], ['15 Mar', 'By Rent (chq 102)', 5000, 4], ['25 Mar', 'By Gopal (chq 103)', 9800, -1], ['29 Mar', 'By Kavya (chq 104)', 3300, -1]];
  var PBR = [['1 Mar', 'Balance', 0, 20000, 0], ['5 Mar', 'By Cash', 0, 15000, 1], ['10 Mar', 'To Cheque 101', 7000, 0, 2], ['14 Mar', 'By Asha', 0, 8000, 3], ['17 Mar', 'To Cheque 102', 5000, 0, 4], ['20 Mar', 'By NEFT from Dinesh', 0, 5500, -1], ['26 Mar', 'To Insurance premium (auto-debit)', 2400, 0, -1], ['31 Mar', 'By Interest', 0, 640, -1], ['31 Mar', 'To Bank charges', 230, 0, -1]];
  SIM.match = {
    html: function () { return '<div class="oc-ctl"><label>Tick matching entries one pair at a time</label>' + act('next', 'Tick the next pair', false, 'or') + act('all', 'Tick all pairs', S.mk >= 5) + act('reset', 'Start again', S.mk === 0) + '</div><div class="oc-out" id="o-m"></div>'; },
    act: function (a) { if (a === 'next') S.mk = Math.min(5, S.mk + 1); else if (a === 'all') S.mk = 5; else if (a === 'reset') S.mk = 0; },
    update: function () {
      var o = $('#o-m'); if (!o) return;
      var done = S.mk >= 5, mark = function (k) { return k >= 0 && k < S.mk ? '<b style="color:var(--ok)">✓</b> ' : (done && k < 0 ? '<b style="color:var(--bad)">●</b> ' : ''); };
      var dr = CBD.map(function (r) { return [mark(r[3]) + r[0] + ' ' + r[1], r[2]]; }), cr = CBC.map(function (r) { return [mark(r[3]) + r[0] + ' ' + r[1], r[2]]; });
      var sd = 0, sc = 0; CBD.forEach(function (r) { sd += r[2]; }); CBC.forEach(function (r) { sc += r[2]; });
      cr.push(['31 Mar By Balance c/d', sd - sc]);
      var pb = 0; PBR.forEach(function (r) { pb += r[3] - r[2]; });
      var h = '<div class="oc-two"><div>' + tacc('Cash book (bank column) of Sunrise Traders, March 2026', dr, cr) + '</div><div>' +
        pbook('Pass book of Sunrise Traders, March 2026', PBR.map(function (r) { return [r[0], mark(r[4]) + r[1], r[2], r[3]]; })) + '</div></div>';
      h += '<p class="oc-small" style="margin-top:8px">Cash book balance ' + inr(sd - sc) + ' (debit) · pass book balance ' + inr(pb) + ' (credit) · difference ' + inr(pb - (sd - sc)) + '. Pairs ticked: ' + S.mk + ' of 5.</p>';
      if (!done) h += '<p class="oc-small" style="margin:0">Every entry left unticked when all pairs are matched is a reconciling item. Keep ticking.</p>';
      else {
        var r = brs('Bank Reconciliation Statement of Sunrise Traders as on 31 March 2026', 'Balance as per cash book (favourable)', sd - sc, [['cheques issued but not yet presented (Gopal ₹9,800 + Kavya ₹3,300)', 13100], ['direct deposit by Dinesh (NEFT)', 5500], ['interest allowed by the bank', 640], ['cheques deposited but not yet credited (Vikram ₹6,500 + Nisha ₹4,200)', -10700], ['insurance premium auto-debited', -2400], ['bank charges', -230]], 'pass book');
        h += '<div class="oc-alert" style="font-weight:500">Red dots: entries in one book only. Cash book only: cheques to Gopal and Kavya (not presented), cheques from Vikram and Nisha (not credited). Pass book only: NEFT from Dinesh, insurance premium, interest, bank charges.</div>' + r.html +
          '<div class="' + (r.R === pb ? 'oc-good' : 'oc-alert') + '">' + (r.R === pb ? 'Reconciled: the statement gives ' + inr(pb) + ', exactly the pass book balance.' : 'The statement does not reach the pass book balance.') + '</div>';
      }
      o.innerHTML = h;
    }
  };

  /* 4 · find the other balance (practice set) */
  var QZ = [
    { n: 'Kiran Traders', s: 'cb', v: 25000, it: [['cheques issued but not yet presented', 4000, 'pb'], ['cheques deposited but not yet credited', 3000, 'cb']] },
    { n: 'Asha Stores', s: 'pb', v: 18000, it: [['cheques issued but not yet presented', 5500, 'pb'], ['bank charges not in the cash book', 200, 'cb']] },
    { n: 'Vikram & Sons', s: 'cb', v: -12000, it: [['cheques issued but not yet presented', 3000, 'pb'], ['interest on overdraft', 450, 'cb']] },
    { n: 'Nisha Fabrics', s: 'pb', v: -30000, it: [['cheques deposited but not yet credited', 8000, 'cb'], ['direct deposit by a customer', 2000, 'pb']] },
    { n: 'Gopal Hardware', s: 'cb', v: 5000, it: [['cheques deposited but not yet credited', 9000, 'cb'], ['bank charges', 150, 'cb']] },
    { n: 'Kavya Books', s: 'cb', v: 40000, it: [['deposit of ₹1,200 entered on the credit side of the cash book', 2400, 'pb'], ['dividend collected by the bank', 3000, 'pb'], ['cheque deposited and dishonoured', 2500, 'cb']] },
    { n: 'Rahul Electricals', s: 'pb', v: 52000, it: [['bank wrongly debited our account', 1000, 'cb'], ['cheques issued but not yet presented', 7000, 'pb'], ['interest allowed by the bank', 600, 'pb']] },
    { n: 'Dinesh Motors', s: 'cb', v: -8000, it: [['direct deposit by a customer', 10000, 'pb'], ['bank charges', 300, 'cb']] }
  ];
  function qcalc(q, flip, skip) { var r = q.v; q.it.forEach(function (x, i) { if (skip && i === q.it.length - 1) return; r += (flip ? -1 : 1) * signFrom(q.s, x[2]) * x[1]; }); return r; }
  function balShort(v) { return v === 0 ? 'nil' : inr(v) + (v > 0 ? ' favourable' : ' overdraft'); }
  function qopts(i) {
    var q = QZ[i], c = qcalc(q), a = qcalc(q, true), b = qcalc(q, false, true), o = [c, a, b];
    if (a === c) o[1] = c + 1000; if (b === c || b === o[1]) o[2] = c - 1000;
    var rot = i % 3; return o.slice(rot).concat(o.slice(0, rot));
  }
  SIM.quiz = {
    html: function () {
      var q = QZ[S.qz] || QZ[0], op = qopts(S.qz), other = q.s === 'cb' ? 'pass book' : 'cash book';
      return '<div class="oc-ctl"><label>Problem</label>' + pills('qz', QZ.map(function (x, i) { return [i, 'Q' + (i + 1)]; }), S.qz, 'or') + '</div>' +
        '<div class="oc-card" style="margin:6px 0"><p style="margin:0;color:var(--ink)"><b>' + q.n + '</b>: balance as per ' + (q.s === 'cb' ? 'cash book' : 'pass book') + ' ' + (q.v < 0 ? 'overdraft ' + inr(q.v) : inr(q.v) + ' (favourable)') + '. ' + q.it.map(function (x) { return x[0] + ' ' + inr(x[1]); }).join('; ') + '. Find the balance as per the ' + other + '.</p></div>' +
        '<div class="oc-ctl"><label>Your answer</label>' + op.map(function (v, k) { return act('o' + k, balShort(v), S.qa === k, 'or'); }).join('') + '</div><div class="oc-out" id="o-q"></div>';
    },
    onpill: function () { S.qa = -1; },
    act: function (a) { var k = +a.slice(1); if (a.charAt(0) === 'o' && k >= 0 && k < 3) S.qa = k; },
    update: function () {
      var o = $('#o-q'); if (!o) return;
      var q = QZ[S.qz] || QZ[0], op = qopts(S.qz), c = qcalc(q), other = q.s === 'cb' ? 'pass book' : 'cash book';
      if (S.qa < 0) { o.innerHTML = '<p class="oc-small" style="margin:0">Work it out on paper, then pick an answer. One wrong option reverses every rule; the other forgets the last item.</p>'; return; }
      var ok = op[S.qa] === c; S.qd[S.qz] = ok;
      var r = brs('Bank Reconciliation Statement of ' + q.n, 'Balance as per ' + (q.s === 'cb' ? 'cash book' : 'pass book'), q.v, q.it.map(function (x) { return [x[0], signFrom(q.s, x[2]) * x[1]]; }), other);
      var k = Object.keys(S.qd);
      o.innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? 'Right: ' : 'Not this one. The answer is ') + balShort(c) + ' as per the ' + other + '.' + (!ok && op[S.qa] === qcalc(q, true) ? ' You reversed the rules: starting from the ' + (q.s === 'cb' ? 'cash book' : 'pass book') + ', add what makes the ' + other + ' higher.' : '') + '</div>' + r.html +
        '<p class="oc-small" style="margin:8px 0 0">Problems tried: ' + k.length + ' of ' + QZ.length + ' · right: ' + k.filter(function (x) { return S.qd[x]; }).length + '.</p>';
    }
  };

  /* 5 · amended cash book, then BRS */
  var AM = [
    { n: 'Meena Traders', cb: 68400, it: [['Cheques issued but not yet presented', 21000, 'pb', 'brs'], ['Cheques deposited but not yet credited', 14500, 'cb', 'brs'], ['Bank charges', 420, 'cb', 'cb'], ['Interest allowed by the bank', 1150, 'pb', 'cb'], ['Direct deposit by Sunita', 8000, 'pb', 'cb'], ['Insurance premium paid by the bank', 3600, 'cb', 'cb']] },
    { n: 'Arjun Stores', cb: 35000, it: [['Cheques issued but not yet presented', 6200, 'pb', 'brs'], ['Cheques deposited but not yet credited', 4000, 'cb', 'brs'], ['Interest allowed by the bank', 800, 'pb', 'cb'], ['Bank charges', 150, 'cb', 'cb'], ['Cheque from Hari dishonoured', 2000, 'cb', 'cb'], ['Bank wrongly debited our account', 500, 'cb', 'brs']] }
  ];
  SIM.amended = {
    html: function () {
      var sc = AM[S.am] || AM[0];
      return '<div class="oc-ctl"><label>Business</label>' + pills('am', AM.map(function (a, i) { return [i, a.n]; }), S.am, 'or') + '</div>' +
        '<p class="oc-small" style="margin:4px 0">Cash book balance ' + inr(sc.cb) + ' (favourable) on 31 March 2026. For each item choose: enter it in the amended cash book, or leave it for the BRS.</p>' +
        sc.it.map(function (x, i) { var c = S.amc[S.am + '-' + i]; return '<div class="oc-ctl" style="margin:4px 0"><label>' + (i + 1) + '. ' + x[0] + ' ' + inr(x[1]) + '</label>' + act('c' + i, 'Amend the cash book', c === 'cb') + act('b' + i, 'Leave for the BRS', c === 'brs') + '</div>'; }).join('') +
        '<div class="oc-ctl">' + act('reset', 'Clear my choices', false) + '</div><div class="oc-out" id="o-a"></div>';
    },
    act: function (a) { var i = +a.slice(1); if (a === 'reset') { Object.keys(S.amc).forEach(function (k) { if (k.indexOf(S.am + '-') === 0) delete S.amc[k]; }); return; } if ((a.charAt(0) === 'c' || a.charAt(0) === 'b') && i >= 0 && i < 6) S.amc[S.am + '-' + i] = a.charAt(0) === 'c' ? 'cb' : 'brs'; },
    update: function () {
      var o = $('#o-a'); if (!o) return;
      var sc = AM[S.am] || AM[0], dr = [['To Balance b/d', sc.cb]], cr = [], amd = sc.cb, rest = [], right = 0, ans = 0, notes = [];
      sc.it.forEach(function (x, i) {
        var c = S.amc[S.am + '-' + i], s = signFrom('cb', x[2]);
        if (c) { ans++; if (c === x[3]) right++; else notes.push('<li><b>' + x[0] + '</b>: ' + (x[3] === 'cb' ? 'the business should record this itself, so it goes in the amended cash book.' : (x[0].indexOf('wrongly') > -1 ? 'a bank error is never entered in the cash book; it stays in the BRS.' : 'a timing item: the cash book is already right, the bank has not caught up. It stays in the BRS.')) + '</li>'); }
        if (c === 'cb') { amd += s * x[1]; (s > 0 ? dr : cr).push([(s > 0 ? 'To ' : 'By ') + x[0], x[1]]); } else rest.push([x[0].charAt(0).toLowerCase() + x[0].slice(1), s * x[1]]);
      });
      if (amd >= 0) cr.push(['By Balance c/d (amended)', amd]); else dr.push(['To Balance c/d (overdraft)', -amd]);
      var r = brs('Bank Reconciliation Statement of ' + sc.n + ' as on 31 March 2026', 'Balance as per amended cash book', amd, rest, 'pass book');
      o.innerHTML = '<div class="oc-two"><div>' + tacc('Amended cash book (bank column) of ' + sc.n, dr, cr) + '</div><div>' + r.html + '</div></div>' +
        (ans < sc.it.length ? '<p class="oc-small">Choices made: ' + ans + ' of ' + sc.it.length + '.</p>' : '') +
        (notes.length ? '<div class="oc-alert" style="font-weight:500"><ul class="oc-list" style="margin:0">' + notes.join('') + '</ul></div>' : '') +
        (ans === sc.it.length && right === ans ? '<div class="oc-good">All ' + ans + ' right. ' + inr(amd) + ' is the bank balance for the balance sheet.</div>' : '') +
        '<p class="oc-small">The final pass book figure is ' + inr(r.R) + ' whatever you choose: the arithmetic always reconciles. What the examiner checks is which items you put in the cash book, because that decides the balance sheet figure.</p>';
    }
  };

  /* 6 · timing: is it a reconciling item on 31 March? */
  function dname(d) { return d <= 31 ? d + ' Mar' : (d - 31) + ' Apr'; }
  SIM.timing = {
    html: function () {
      return slider('dd', 'cheque of ₹12,000 from a customer deposited on (March date)', 20, 31, 1) + slider('cd', 'days the bank takes to clear and credit it', 1, 5, 1) +
        slider('iss', 'cheque of ₹7,500 issued to a supplier on (March date)', 20, 31, 1) + slider('pd', 'days before the supplier presents it', 0, 10, 1) + canvas('cv-t', 190) + '<div class="oc-out" id="o-t"></div>';
    },
    update: function () {
      var o = $('#o-t'), C = ctx2d('cv-t'); if (!o || !C) return;
      var g = C.g, W = C.w, L = 18, R = W - 14, X = function (d) { return L + (d - 20) / 21 * (R - L); }, d, cred = S.dd + S.cd, pres = S.iss + S.pd;
      line(g, L, 150, R, 150, '#14213d', 1.5);
      for (d = 20; d <= 41; d++) { line(g, X(d), 146, X(d), 154, '#14213d'); if ((d - 20) % (W < 500 ? 4 : 2) === 0) lab(g, dname(d), X(d), 170, '#5b6785', 'center', '10px sans-serif'); }
      line(g, X(31), 20, X(31), 156, '#e07b00', 2, [4, 3]); lab(g, 'BRS date 31 Mar', X(31) + 4, 16, '#e07b00', 'left', 'bold 10.5px sans-serif');
      line(g, X(S.dd), 55, X(cred), 55, '#2a6be0', 4); dot(g, X(S.dd), 55, '#2a6be0', 6); dot(g, X(cred), 55, cred > 31 ? '#c2410c' : '#1a8f5a', 6);
      lab(g, 'deposited ' + dname(S.dd) + ', credited ' + dname(cred), Math.min(X(S.dd), W - 200), 42, '#2a6be0', 'left', 'bold 10.5px sans-serif');
      line(g, X(S.iss), 105, X(pres), 105, '#7b2d8b', 4); dot(g, X(S.iss), 105, '#7b2d8b', 6); dot(g, X(pres), 105, pres > 31 ? '#c2410c' : '#1a8f5a', 6);
      lab(g, 'issued ' + dname(S.iss) + ', paid ' + dname(pres), Math.min(X(S.iss), W - 170), 92, '#7b2d8b', 'left', 'bold 10.5px sans-serif');
      var items = [];
      if (pres > 31) items.push(['cheque issued but not yet presented', 7500]);
      if (cred > 31) items.push(['cheque deposited but not yet credited', -12000]);
      var r = brs('Bank Reconciliation Statement as on 31 March 2026 (cash book balance ₹50,000)', 'Balance as per cash book (favourable)', 50000, items, 'pass book');
      o.innerHTML = '<div class="' + (cred > 31 ? 'oc-alert' : 'oc-good') + '">Deposit: credited on ' + dname(cred) + '. ' + (cred > 31 ? 'Not in the pass book on 31 March: a reconciling item (less ₹12,000 from the cash book).' : 'In both books by 31 March: not a reconciling item.') + '</div>' +
        '<div class="' + (pres > 31 ? 'oc-alert' : 'oc-good') + '">Issued cheque: paid by the bank on ' + dname(pres) + '. ' + (pres > 31 ? 'Still unpaid on 31 March: a reconciling item (add ₹7,500 to the cash book balance).' : 'Paid by 31 March: in both books, not a reconciling item.') + '</div>' + r.html +
        '<p class="oc-small">Teaching model: days are counted as calendar days. Real cheque clearing counts working days, and holidays can add to the delay.</p>';
    }
  };

  var SIMS = [
    { id: 'classify', icon: '🏷️', title: 'Classify a difference', desc: 'Fifteen differences: say whether each is in the cash book only, in the pass book only or an error, and whether you add or deduct it from the cash book balance.' },
    { id: 'builder', icon: '🧮', title: 'BRS builder', desc: 'Start from either book with a favourable balance or an overdraft, switch items on and off, and watch the statement total itself.' },
    { id: 'match', icon: '✅', title: 'Match the cash book with the pass book', desc: 'Tick matching entries pair by pair; whatever is left unticked becomes the BRS, which must land on the pass book balance.' },
    { id: 'quiz', icon: '🎯', title: 'Find the other balance', desc: 'Eight short problems from either book, favourable and overdraft. Pick the answer and see the statement worked out.' },
    { id: 'amended', icon: '🛠️', title: 'Amended cash book, then BRS', desc: 'Decide which items go into the cash book and which stay for the BRS, and see the true balance for the balance sheet.' },
    { id: 'timing', icon: '⏳', title: 'Timing: is it a reconciling item?', desc: 'Move the deposit, clearing, issue and presentation dates around 31 March and see when a cheque becomes a BRS item.' }
  ];

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return false; } })();
  function exCount() { return T.reduce(function (a, t) { return a + (t.ex || []).length; }, 0); }

  function renderStart() {
    $('#kpis').innerHTML = [[ANA ? ANA.unit_marks : '-', 'marks for this unit (of ' + (ANA ? ANA.theory : 80) + ')'], [T.length, 'topics'], [exCount(), 'worked examples'], [SIMS.length, 'labs']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">The business keeps its own record of the bank account (the bank column of the cash book) and the bank keeps another (the pass book). On any date the two balances usually differ. A bank reconciliation statement explains the difference item by item. The whole chapter rests on one question: after this item, which book shows more money in the bank?</p>' +
      '<ol class="oc-steps"><li><b>The two books.</b> Why the same entry is a debit in one and a credit in the other; favourable balance and overdraft (topic 1).</li>' +
      '<li><b>Why a BRS is needed</b> and what it is (topic 2).</li>' +
      '<li><b>The causes of difference.</b> Timing items, bank-first items and errors (topics 3 to 5). Use the classify lab until you get all fifteen right.</li>' +
      '<li><b>Preparing the statement</b> from the cash book, from the pass book and from an overdraft (topics 6 to 8). Use the builder and the practice set.</li>' +
      '<li><b>Amended cash book</b> if your teacher uses it (topic 9).</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Favourable', 'debit balance in the cash book, credit balance in the pass book'], ['Overdraft', 'credit balance in the cash book, debit balance in the pass book'], ['Issued, not presented', 'from the cash book: add'], ['Deposited, not credited', 'from the cash book: less'], ['Bank credits only', 'interest, direct deposits, collections: from the cash book, add'], ['Bank debits only', 'charges, standing instructions, dishonour: from the cash book, less']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">One practical question, almost every year</h3><p>This chapter is part of ' + (ANA ? ANA.unit_name + ', worth ' + ANA.unit_marks + ' of the ' + ANA.theory + ' theory marks' : 'Unit 2') + '. Expect a BRS numerical of 4 to 6 marks plus MCQ or assertion-reason items on the causes of difference.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Project</span><h3 style="margin-top:8px">Also a project option</h3><p>One CBSE project option is a BRS from a cash book and pass book with twenty to twenty-five transactions. The match lab shows how to work through one.</p></div></div>' +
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
    var master = [['Cheque issued, not yet presented', 'pb'], ['Cheque deposited (or recorded), not yet credited', 'cb'], ['Bank charges, interest on overdraft', 'cb'], ['Payment by the bank on standing instructions', 'cb'], ['Cheque deposited and dishonoured (bank only)', 'cb'], ['Interest allowed by the bank', 'pb'], ['Direct deposit by a customer', 'pb'], ['Dividend, interest or bill collected by the bank', 'pb'], ['Cash book receipts overcast / payment recorded short', 'cb'], ['Cash book receipts undercast / payment recorded in excess', 'pb'], ['Bank wrongly debits our account', 'cb'], ['Bank wrongly credits our account', 'pb']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formats and rules sheet</h2><p class="oc-lead">Every format and rule in the chapter on one page. Print it or copy it into your notebook.</p>' +
      '<h3 class="oc-sub">The one rule</h3><div class="oc-card"><div class="oc-eq">Balance as per other book = starting balance + plus items − minus items</div><p style="margin-top:8px">An item goes in the plus column if it makes the other book show more money in the bank, and in the minus column if it makes the other book show less. An overdraft is a negative balance: it starts in the minus column. A negative answer is an overdraft.</p></div>' +
      '<h3 class="oc-sub">Add or less: the master table</h3>' + table(['Item', 'Which book is higher', 'From cash book balance', 'From pass book balance'], master.map(function (m) { return [m[0], m[1] === 'pb' ? 'pass book' : 'cash book', m[1] === 'pb' ? '<b>Add</b>' : '<b>Less</b>', m[1] === 'pb' ? '<b>Less</b>' : '<b>Add</b>']; })) +
      '<p class="oc-small">The same rules apply when the starting balance is an overdraft, as long as the overdraft is written in the minus column. A deposit entered on the wrong side counts twice.</p>' +
      '<h3 class="oc-sub">Format: bank reconciliation statement</h3>' + table(['Particulars', 'Plus items (₹)', 'Minus items (₹)'], [['Balance as per cash book (favourable)', '✓', ''], ['Or: overdraft as per cash book', '', '✓'], ['Add: cheques issued but not yet presented', '✓', ''], ['Add: interest / direct deposits credited by the bank', '✓', ''], ['Less: cheques deposited but not yet credited', '', '✓'], ['Less: bank charges / payments made by the bank', '', '✓']], ['Totals', 'A', 'B']) +
      '<div class="oc-eq" style="margin-top:6px">Balance as per pass book = A − B (favourable if positive, overdraft if negative)</div>' +
      '<h3 class="oc-sub">Format: bank column of the cash book</h3>' + tacc('Cash book (bank column only)', [['To Balance b/d', 0], ['To Cash (C) / customers’ cheques', 0], ['To Interest, direct deposits (amended)', 0]], [['By Suppliers (cheques issued)', 0], ['By Bank charges (amended)', 0], ['By Balance c/d', 0]]).replace(/>0</g, '>…<') +
      '<h3 class="oc-sub">Format: pass book or bank statement</h3>' + table(['Date', 'Particulars', 'Withdrawals (Dr) ₹', 'Deposits (Cr) ₹', 'Balance ₹ (Dr or Cr)'], [['', 'By Cash / By Clearing', '', '✓', 'Cr = favourable'], ['', 'To Cheque No. …', '✓', '', 'Dr = overdraft']]) +
      '<h3 class="oc-sub">Cash book or BRS? (amended cash book method)</h3>' + table(['Item', 'Enter in the amended cash book?', 'Show in the BRS after amending?'], [['Bank charges, interest, direct receipts and payments, dishonour', 'Yes', 'No'], ['Errors in the cash book', 'Yes (correct them)', 'No'], ['Cheques issued not presented, deposited not credited', 'No', 'Yes'], ['Errors made by the bank', 'No', 'Yes']]) +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0] || SIMS[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Labs</h2><p class="oc-lead">Do the accounting yourself: classify, build, match and check. Every lab shows the working. Names, businesses and figures are made up for practice.</p><div class="oc-grid oc-g3 oc-simgrid">' +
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
      '<p class="oc-small">For this chapter, applying questions are BRS numericals; remembering and understanding questions are the causes of difference and the need for a BRS; analysing questions ask why two balances differ or which balance is correct.</p>' +
      '<h3 class="oc-sub">Project (' + ANA.project + ' marks): the CBSE options</h3><ol class="oc-steps">' + (ANA.project_options || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
      '<h3 class="oc-sub">Keep going</h3><div class="oc-grid oc-g2">' +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico or">📒</span><h3>Accountancy Studio (Class 11)</h3><p>All ten chapters, each with topics, formats, labs and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.commerce ? '<a class="oc-card oc-tool" href="' + L.commerce + '"><span class="oc-ico">🧭</span><h3>Commerce Career Explorer</h3><p>Where accountancy leads: CA, CMA, CS, B.Com and other commerce routes.</p><span class="oc-go">Open →</span></a>' : '') + '</div>';
    $('#p-papers').innerHTML = html;
  }

  var CARDS = [
    ['What is a bank reconciliation statement?', 'A statement prepared on a date that explains, item by item, why the bank balance in the cash book differs from the pass book balance.'],
    ['Who prepares a BRS?', 'The account holder (the business), not the bank.'],
    ['Is a BRS part of double entry?', 'No. It is a statement with plus and minus columns; nothing is posted from it.'],
    ['A debit balance in the pass book means…', 'An overdraft: the business owes the bank.'],
    ['A favourable balance appears as…', 'A debit balance in the cash book and a credit balance in the pass book.'],
    ['Cheque issued, not presented: from the cash book?', 'Add. The bank has not paid it yet, so the pass book is higher.'],
    ['Cheque deposited, not credited: from the cash book?', 'Less. The bank has not credited it yet, so the pass book is lower.'],
    ['Bank charges: from the pass book?', 'Add. The cash book has not deducted them yet, so it is higher.'],
    ['Direct deposit by a customer: from the cash book?', 'Add. Credited by the bank only.'],
    ['Interest on overdraft: from the cash book?', 'Less. It is a debit by the bank only.'],
    ['Dishonoured cheque recorded only by the bank: from the cash book?', 'Less. The bank has debited it back.'],
    ['Deposit of ₹3,000 entered on the credit side of the cash book: from the cash book?', 'Add ₹6,000: twice the amount.'],
    ['Starting from an overdraft, where does it go?', 'In the minus column. If the minus total wins, the answer is an overdraft.'],
    ['Cheque of ₹1,850 entered as ₹1,580: the clue?', 'The difference, ₹270, is divisible by 9: a transposition.'],
    ['Which items go into an amended cash book?', 'Items the business should record itself: charges, interest, direct receipts and payments, dishonour, cash book errors.'],
    ['Which items stay in the BRS after amending?', 'Cheques issued not presented, cheques deposited not credited, and bank errors.'],
    ['Which balance goes to the balance sheet?', 'The correct (amended) cash book balance, not the pass book balance.']
  ];
  function renderCards() {
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + CARDS.length + ' cards. Say the answer, then tap to flip.</p><div class="oc-grid oc-g3">' + CARDS.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>Bank Reconciliation Statement</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + x[0] + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[1] + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">BRS marks are among the easiest to secure in Class 11 Accountancy: the method never changes, and every step can be checked.</p><h3 class="oc-sub">How to score in this chapter</h3><ol class="oc-steps">' +
      ['Read the starting balance twice: which book, and favourable or overdraft (“Dr” in the pass book or “Cr” in the cash book means overdraft).', 'For each item ask: after this, which book shows more money? Write add or less in the margin before you start the table.', 'Watch for the date: only items unrecorded in one book on the BRS date are reconciling items.', 'For errors, work out the effect on the book that contains the error, in rupees, before deciding add or less.', 'Total both columns, subtract, and name the result (favourable or overdraft).', 'Check by going back from your answer with the opposite rules.'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Presentation</span><ul class="oc-list" style="margin-top:10px">' +
      ['Heading: “Bank Reconciliation Statement of (name) as on (date)”.', 'Columns: Particulars | Plus items (₹) | Minus items (₹); or one amount column with “Add” and “Less” sub-totals.', 'Write each item in words (“Add: cheques issued but not yet presented”), not just the amount.', 'Show both column totals and the subtraction.', 'End with “Balance as per pass book (favourable)” or “(overdraft)”.', 'For an amended cash book, use the bank column format with To and By, and balance it.'].map(function (t) { return '<li>✅ ' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Common traps</span><ul class="oc-list" style="margin-top:10px">' +
      ['Interest on overdraft treated as interest allowed.', 'A debit balance in the pass book treated as favourable.', 'A wrong-side entry adjusted once instead of twice.', 'Using the full cheque amount instead of the difference for an amount error.', 'Including a cheque that was issued and presented before the BRS date.', 'Entering timing items or bank errors in the amended cash book.'].map(function (t) { return '<li>⚠️ ' + t + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 5: the two books and the causes of difference. Classify lab until all fifteen are right; the timing lab for dates.'], ['Days 3 and 4', 'Topics 6 and 7: statements from the cash book and from the pass book. Builder lab, then write out three statements by hand.'], ['Day 5', 'Topic 8: overdrafts. The practice set (all eight problems) and the builder with the overdraft option.'], ['Days 6 and 7', 'Topic 9 and the match lab; then one long question with eight to ten items from your textbook, timed, and a check by going back.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + w[1] + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Looking ahead: the same reconciliation habit is used in Class 12 and in every business, for bank, supplier and customer accounts.</p>';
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
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
