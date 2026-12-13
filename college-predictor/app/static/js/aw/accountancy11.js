/* Answer writing: CBSE Class 11 Accountancy (Accountancy Studio, Class 11). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Class 11 has no board exam: the school sets the year-end paper from CBSE's Class XI curriculum. The curriculum gives the marks, time, unit
   marks and skill split but no sections, so the rows are the Class 12 board pattern (CBSE Sample Question Paper 2026-27), as the source says.
   A sheet line cannot hold a table (only sub, sup, b, i, u, em, strong, s, small, br, span are allowed) and the handwriting face is proportional,
   so | cannot line columns up. Every line therefore names its own side and ends with its amount after one |, with no empty cells: in a journal
   the debited account ends "...Dr." and the credit line starts "To" (indented with non-breaking spaces), the date opens each entry and the year
   the first; in a ledger account each posting is "date | To or By account | amount" (To debit side, By credit side) and totals read
   "Totals | Dr. x | Cr. y"; a statement line is "item | amount". Lines are kept to about 45 characters so they do not wrap on a desktop sheet.
   Questions are written in CBSE style by EduAakashaA; they are not copied from any past paper, and the marking schemes are illustrative. */
(function () {
  var I = '&nbsp;&nbsp;&nbsp;&nbsp;'; // indent for the credit ("To") lines of a journal entry
  var A = 'Part A';

  window.AW = {
    studio: 'accountancy11',
    pattern: {
      paper: 'School year-end accountancy theory paper', total: 80, time: '3 hours',
      extra: 'Class 11 has no board exam: your school sets this paper from CBSE’s Class XI curriculum. The other 20 of the 100 marks are for project work, on one of three options in the curriculum: vouchers prepared from source documents, a bank reconciliation statement from a cash book and pass book, or the complete accounts of a sole proprietorship',
      rows: [
        ['A', '1 to 16', 'One-mark questions', 1, 16],
        ['A', '17 to 20', 'Three-mark questions', 3, 12],
        ['A', '21 and 22', 'Four-mark questions', 4, 8],
        ['A', '23 to 26', 'Six-mark questions', 6, 24],
        ['B', '27 to 30', 'One-mark questions', 1, 4],
        ['B', '31 and 32', 'Three-mark questions', 3, 6],
        ['B', '33', 'Four-mark question', 4, 4],
        ['B', '34', 'Six-mark question', 6, 6]
      ],
      choice: 'The Class XI curriculum gives the total (80 marks in 3 hours, with 20 more for the project), the marks of each unit and the split by skill, but sets out no sections, question types or choice. The rows above are therefore the layout of the CBSE Class XII Sample Question Paper 2026-27 in Accountancy: 34 questions, all compulsory, with an internal choice in 2 questions each of 3, 4 and 6 marks; its one-mark questions are objective, among them multiple choice and assertion and reason. In Class XII, Part B is a choice between Analysis of Financial Statements and Computerised Accounting, which are not in the Class XI course, so a school that follows this layout would set all 34 questions from the Class XI units. Your school’s own blueprint decides: its sections and number of questions may differ.',
      source: 'CBSE curriculum “Accountancy (Subject Code 055)”, Classes XI-XII (2026-27), for the Class XI course structure (theory 80 marks in 3 hours, project 20 marks, unit marks) and its suggested question paper design (some Class XI pages of that file still carry the 2025-26 heading); and, for the section rows only, the CBSE Sample Question Paper 2026-27, Accountancy 055, Class XII, with its marking scheme. All on cbseacademic.nic.in, read on 13 December 2026.',
      marking: [
        'The curriculum splits the 80 theory marks by skill, not by chapter: 32 marks (40%) for remembering and understanding, 24 (30%) for applying and 24 (30%) for analysing, evaluating and creating. So 48 marks, three fifths of the paper, ask you to use a rule, not only to state it.',
        'By unit: Theoretical Framework 12 marks, Accounting Process 44 and Financial Statements of Sole Proprietorship 24. The accounting process (journal, ledger, special books, BRS, trial balance and rectification, depreciation) is more than half the paper.',
        'The course sets limits worth knowing: GST is a simple calculation that may include trade discount, freight and cartage; depreciation is by the straight line and written down value methods, excluding a change of method; incomplete records use the statement of affairs method only.',
        'General advice: the 2026-27 sample marking scheme gives one mark figure for each whole question, not marks for each entry. Write so that each journal entry, each item of a statement and each side of an account can be marked on its own, as the illustrative schemes on this page do, and show discounts, GST, depreciation and provisions as working notes, so the method stays visible even after a slip.',
        'The 2026-27 marking scheme writes a narration under its journal entries, for example (Being debtors realised), without saying what it carries. A school’s own scheme may take marks for a missing one, and the illustrative schemes on this page do, so write one under every entry.',
        'In a ledger account, To goes on the debit side and By on the credit side; the account is closed with Balance c/d, totalled on both sides, and reopened with Balance b/d.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 3 · Recording of Transactions I', sec: A, marks: 3, kind: 'Accounting equation',
        q: 'Show the effect of the following transactions of Meera Traders on the accounting equation: (i) Started business with cash ₹1,50,000 and goods ₹50,000. (ii) Bought goods on credit from Arun ₹40,000. (iii) Sold goods costing ₹30,000 to Karan for ₹45,000 on credit. (iv) Paid rent ₹5,000. (v) Withdrew cash ₹8,000 for personal use. (vi) Paid Arun ₹39,000 in full settlement of his account.',
        scheme: [
          ['(i) Cash +1,50,000, Stock +50,000 = Capital +2,00,000', 0.5],
          ['(ii) Stock +40,000 = Creditors +40,000', 0.5],
          ['(iii) Debtors +45,000, Stock −30,000 = Capital +15,000 (profit)', 0.5],
          ['(iv) Cash −5,000 = Capital −5,000 (expense)', 0.5],
          ['(v) Cash −8,000 = Capital −8,000 (drawings)', 0.5],
          ['(vi) Cash −39,000 = Creditors −40,000, Capital +1,000 (discount received); final equation 98,000 + 45,000 + 60,000 = 0 + 2,03,000', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Only the two simplest transactions are right. The sale took stock out at the selling price and left out the profit, rent was left out as “not part of the equation” though every expense lowers capital, drawings were ignored as personal though the business’s cash went down, and the discount on settlement was missed.', lines: [
            'Q.17 Effect on the accounting equation',
            'Cash | Debtors | Stock = Creditors | Capital',
            { t: '(i) +1,50,000 | 0 | +50,000 = 0 | +2,00,000', m: 0.5, k: 'ok' },
            { t: '(ii) 0 | 0 | +40,000 = +40,000 | 0', m: 0.5, k: 'ok' },
            { t: '(iii) 0 | +45,000 | −45,000 = 0 | 0', k: 'no', n: 'stock at cost 30,000; profit 15,000' },
            { t: '(iv) Rent is an expense, not in the equation.', k: 'no', n: 'expense: cash and capital fall' },
            { t: '(v) Personal, so not a business transaction.', k: 'no', n: 'drawings: cash and capital fall' },
            { t: '(vi) −39,000 | 0 | 0 = −39,000 | 0', k: 'no', n: 'full settlement: 1,000 discount' }
          ] },
          medium: { score: 2, why: 'The sale took ₹45,000, its selling price, out of stock instead of its cost of ₹30,000, so the profit of ₹15,000 never reached capital; and in (v) the drawings were added to capital instead of taken off. The totals line shows 1,88,000 against 2,04,000: an equation that does not balance is telling you to look again.', lines: [
            'Ans 17 Effect on the accounting equation',
            'Cash | Debtors | Stock = Creditors | Capital',
            { t: '(i) +1,50,000 | 0 | +50,000 = 0 | +2,00,000', m: 0.5, k: 'ok' },
            { t: '(ii) 0 | 0 | +40,000 = +40,000 | 0', m: 0.5, k: 'ok' },
            { t: '(iii) 0 | +45,000 | −45,000 = 0 | 0', k: 'no', n: 'stock −30,000, capital +15,000' },
            { t: '(iv) −5,000 | 0 | 0 = 0 | −5,000', m: 0.5, k: 'ok' },
            { t: '(v) −8,000 | 0 | 0 = 0 | +8,000', k: 'care', n: 'drawings reduce capital: −8,000' },
            { t: '(vi) −39,000 | 0 | 0 = −40,000 | +1,000', m: 0.5, k: 'ok' },
            { t: 'Total 98,000 | 45,000 | 45,000 = 0 | 2,04,000', n: '1,88,000 ≠ 2,04,000: check!' }
          ] },
          good: { score: 2.5, why: 'Five transactions are right and the equation balances, but “in full settlement” was not read: ₹39,000 settled a debt of ₹40,000, so creditors fall by ₹40,000 and the ₹1,000 discount received adds to capital. A balanced equation does not prove every entry is right.', lines: [
            'Ans 17 Effect on the accounting equation',
            'Cash | Debtors | Stock = Creditors | Capital',
            { t: '(i) +1,50,000 | 0 | +50,000 = 0 | +2,00,000', m: 0.5, k: 'ok' },
            { t: '(ii) 0 | 0 | +40,000 = +40,000 | 0', m: 0.5, k: 'ok' },
            { t: '(iii) 0 | +45,000 | −30,000 = 0 | +15,000', m: 0.5, k: 'ok' },
            { t: '(iv) −5,000 | 0 | 0 = 0 | −5,000', m: 0.5, k: 'ok' },
            { t: '(v) −8,000 | 0 | 0 = 0 | −8,000', m: 0.5, k: 'ok' },
            { t: '(vi) −39,000 | 0 | 0 = −39,000 | 0', k: 'no', n: 'Arun is owed nothing now' },
            'Total 98,000 | 45,000 | 60,000 = 1,000 | 2,02,000'
          ] },
          excellent: { score: 3, why: 'The equation written once as a heading, one line for each transaction with its effect on both sides and a word for why capital changes, then the totals checked: assets ₹2,03,000 equal liabilities and capital ₹2,03,000.', lines: [
            'Ans 17 Assets = Liabilities + Capital',
            'Cash | Debtors | Stock = Creditors | Capital',
            { t: '(i) +1,50,000 | 0 | +50,000 = 0 | +2,00,000', m: 0.5, k: 'ok' },
            { t: '(ii) 0 | 0 | +40,000 = +40,000 | 0', m: 0.5, k: 'ok' },
            { t: '(iii) 0 | +45,000 | −30,000 = 0 | +15,000 (profit)', m: 0.5, k: 'ok' },
            { t: '(iv) −5,000 | 0 | 0 = 0 | −5,000 (expense)', m: 0.5, k: 'ok' },
            { t: '(v) −8,000 | 0 | 0 = 0 | −8,000 (drawings)', m: 0.5, k: 'ok' },
            { t: '(vi) −39,000 | 0 | 0 = −40,000 | +1,000 (discount)', m: 0.5, k: 'ok' },
            'Total 98,000 | 45,000 | 60,000 = 0 | 2,03,000',
            { box: 'Assets ₹2,03,000 = 0 + Capital ₹2,03,000 ✓' }
          ] }
        },
        gap: {
          concept: 'Every transaction changes the equation on both sides or on one side by equal and opposite amounts. Profit, expenses, drawings and discounts all pass through capital, because they belong to the owner. Goods leave stock at cost, and the difference from the selling price is profit. Poor treated rent and drawings as outside the equation; Medium took stock out at the selling price.',
          question: 'Three words carry marks here: “costing” in (iii) (stock goes out at ₹30,000), “personal use” in (v) (drawings) and “in full settlement” in (vi) (a discount of ₹1,000). Good read the first two and missed the third.'
        }
      },
      {
        ch: 'Chapter 4 · Recording of Transactions II', sec: A, marks: 4, kind: 'Journal entries with GST',
        q: 'Journalise the following transactions of Ritika Enterprises, Delhi. GST is charged at 18%: CGST 9% and SGST 9% within the state, IGST 18% between states.<br>2026 April 5: Bought goods from Mohan Traders, Delhi, list price ₹60,000, at 10% trade discount, on credit.<br>April 12: Sold goods to Sunil, Jaipur (Rajasthan), for ₹80,000 on credit.<br>April 18: Paid cartage on goods bought ₹2,000 plus CGST and SGST at 9% each, in cash.<br>April 25: Paid Mohan Traders the amount due, by cheque.',
        scheme: [
          ['Apr 5: Purchases A/c Dr. ₹54,000 (list price less 10% trade discount), Input CGST A/c Dr. ₹4,860, Input SGST A/c Dr. ₹4,860, To Mohan Traders ₹63,720, with narration', 1],
          ['Apr 12 (inter-state): Sunil A/c Dr. ₹94,400, To Sales A/c ₹80,000, To Output IGST A/c ₹14,400, with narration', 1],
          ['Apr 18: Cartage A/c Dr. ₹2,000, Input CGST A/c Dr. ₹180, Input SGST A/c Dr. ₹180, To Cash A/c ₹2,360, with narration', 1],
          ['Apr 25: Mohan Traders Dr. ₹63,720, To Bank A/c ₹63,720, with narration', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'GST was charged on the list price before the trade discount, CGST and SGST were used for a sale to another state, and the GST on cartage was added to the expense instead of being taken as input tax. The last entry has the right accounts, so half a mark, though its amount carries the first error. No narrations anywhere.', lines: [
            'Q.21 Particulars | ₹',
            'Apr 5 Purchases A/c ...Dr. | 60,000',
            'CGST A/c ...Dr. | 5,400',
            'SGST A/c ...Dr. | 5,400',
            { t: I + 'To Mohan Traders | 70,800', k: 'no', n: 'deduct 10% trade discount first' },
            'Apr 12 Sunil A/c ...Dr. | 94,400',
            I + 'To Sales A/c | 80,000',
            I + 'To CGST A/c | 7,200',
            { t: I + 'To SGST A/c | 7,200', k: 'no', n: 'Jaipur: inter-state, so IGST' },
            'Apr 18 Cartage A/c ...Dr. | 2,360',
            { t: I + 'To Cash A/c | 2,360', k: 'no', n: 'input GST 180 + 180 is recoverable' },
            'Apr 25 Mohan Traders ...Dr. | 70,800',
            { t: I + 'To Bank A/c | 70,800', m: 0.5, k: 'half', n: 'right accounts; amount and narration?' }
          ] },
          medium: { score: 2, why: 'The purchase is complete. The sale to Jaipur is a supply to another state, so it carries IGST, not CGST and SGST, and loses its mark. The cartage entry has no narration, and the payment “by cheque” goes through the Bank account, not Cash: half a mark each.', lines: [
            'Ans 21 Particulars | ₹',
            'Apr 5 Purchases A/c ...Dr. | 54,000',
            'Input CGST A/c ...Dr. | 4,860',
            'Input SGST A/c ...Dr. | 4,860',
            I + 'To Mohan Traders | 63,720',
            { t: '(Being goods bought less 10% trade discount)', m: 1, k: 'ok' },
            'Apr 12 Sunil A/c ...Dr. | 94,400',
            I + 'To Sales A/c | 80,000',
            I + 'To Output CGST A/c | 7,200',
            { t: I + 'To Output SGST A/c | 7,200', k: 'no', n: 'other state: Output IGST 14,400' },
            'Apr 18 Cartage A/c ...Dr. | 2,000',
            'Input CGST A/c ...Dr. | 180',
            'Input SGST A/c ...Dr. | 180',
            { t: I + 'To Cash A/c | 2,360', m: 0.5, k: 'half', n: 'narration?' },
            'Apr 25 Mohan Traders ...Dr. | 63,720',
            { t: I + 'To Cash A/c | 63,720', m: 0.5, k: 'half', n: 'by cheque: To Bank A/c' },
            '(Being amount due paid)'
          ] },
          good: { score: 3, why: 'Every account and every rate is right. Two leaks: in the first entry ₹4,860 was copied as ₹4,680, so the debits (₹63,540) no longer equal the credit (₹63,720), and the last entry has no narration.', lines: [
            'Ans 21 Particulars | ₹',
            '2026 Apr 5 Purchases A/c ...Dr. | 54,000',
            'Input CGST A/c ...Dr. | 4,860',
            { t: 'Input SGST A/c ...Dr. | 4,680', m: 0.5, k: 'care', n: '9% of 54,000 = 4,860; Dr ≠ Cr' },
            I + 'To Mohan Traders | 63,720',
            '(Being goods bought less 10% trade discount)',
            'Apr 12 Sunil A/c ...Dr. | 94,400',
            I + 'To Sales A/c | 80,000',
            I + 'To Output IGST A/c | 14,400',
            { t: '(Being goods sold to Sunil, Jaipur)', m: 1, k: 'ok' },
            'Apr 18 Cartage A/c ...Dr. | 2,000',
            'Input CGST A/c ...Dr. | 180',
            'Input SGST A/c ...Dr. | 180',
            I + 'To Cash A/c | 2,360',
            { t: '(Being cartage paid with GST)', m: 1, k: 'ok' },
            'Apr 25 Mohan Traders ...Dr. | 63,720',
            { t: I + 'To Bank A/c | 63,720', m: 0.5, k: 'half', n: 'narration?' }
          ] },
          excellent: { score: 4, why: 'The trade discount worked out before any GST, the right tax for each supply (CGST and SGST within Delhi, IGST to Rajasthan), input tax on purchases and expenses, output tax on the sale, the year written with the first date, Dr. equal to Cr. in every entry, and a narration under each one.', lines: [
            'Ans 21 W.N. 60,000 − 10% = 54,000',
            'GST: 9% of 54,000 = 4,860 each',
            'Journal of Ritika Enterprises | ₹',
            '2026 Apr 5 Purchases A/c ...Dr. | 54,000',
            'Input CGST A/c ...Dr. | 4,860',
            'Input SGST A/c ...Dr. | 4,860',
            I + 'To Mohan Traders | 63,720',
            { t: '(Being goods bought less 10% trade discount)', m: 1, k: 'ok' },
            'Apr 12 Sunil A/c ...Dr. | 94,400',
            I + 'To Sales A/c | 80,000',
            I + 'To Output IGST A/c | 14,400',
            { t: '(Being goods sold to Sunil, Jaipur, IGST 18%)', m: 1, k: 'ok' },
            'Apr 18 Cartage A/c ...Dr. | 2,000',
            'Input CGST A/c ...Dr. | 180',
            'Input SGST A/c ...Dr. | 180',
            I + 'To Cash A/c | 2,360',
            { t: '(Being cartage on purchases paid with GST)', m: 1, k: 'ok' },
            'Apr 25 Mohan Traders ...Dr. | 63,720',
            I + 'To Bank A/c | 63,720',
            { t: '(Being amount due paid by cheque)', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Trade discount is never entered in the books: the purchase is recorded at the net price, and GST is charged on that net price. GST paid on purchases and expenses is input tax (an asset, set off later); GST collected on sales is output tax (a liability). The place of supply decides the tax: within the state CGST and SGST, between states IGST.',
          question: 'Four words in the question decide four marks: “10% trade discount”, “Jaipur (Rajasthan)”, “plus CGST and SGST” and “by cheque”. Poor and Medium each missed at least two. “Journalise” also means narrations: the scheme on this page looks for them.'
        }
      },
      {
        ch: 'Chapter 5 · Bank Reconciliation Statement', sec: A, marks: 3, kind: 'Bank reconciliation statement',
        q: 'Prepare a Bank Reconciliation Statement of Arjun Stores as on 31 March 2026 from the following: (i) Balance as per Cash Book (debit) ₹42,500. (ii) Cheques of ₹15,000 were deposited on 28 March; of these, cheques of ₹6,000 were credited by the bank in March and the rest in April. (iii) Cheques of ₹18,000 were issued on 26 March; of these, cheques of ₹11,000 were presented for payment in March. (iv) Bank charges ₹350 were debited in the pass book only. (v) Interest ₹1,200 was credited in the pass book only. (vi) A customer deposited ₹4,000 directly into the bank account; no entry was made in the cash book.',
        scheme: [
          ['(ii) Less: cheques deposited but not credited, ₹15,000 − ₹6,000 = ₹9,000', 0.5],
          ['(iii) Add: cheques issued but not presented, ₹18,000 − ₹11,000 = ₹7,000', 0.5],
          ['(iv) Less: bank charges ₹350', 0.5],
          ['(v) Add: interest credited ₹1,200', 0.5],
          ['(vi) Add: direct deposit by a customer ₹4,000', 0.5],
          ['Balance as per Pass Book (credit) ₹45,350, under a heading with the date', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Every cheque was taken at its full amount, and the directions were guessed rather than reasoned: money the bank has not yet credited must come off the cash book balance, not be added to it. Only the direct deposit is right. The statement has no heading or date.', lines: [
            'Q.18 Cash Book balance | 42,500',
            { t: 'Add: cheques deposited | 15,000', k: 'no', n: 'only 9,000 uncredited; less' },
            { t: 'Less: cheques issued | 18,000', k: 'no', n: 'only 7,000 unpresented; add' },
            { t: 'Add: bank charges | 350', k: 'no', n: 'charges reduce the bank balance' },
            { t: 'Less: interest | 1,200', k: 'no', n: 'interest increases it' },
            { t: 'Add: direct deposit | 4,000', m: 0.5, k: 'ok' },
            { t: 'Pass Book balance | 42,650', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'Every direction is right, but the question said part of each batch of cheques had already cleared in March. Only ₹9,000 was still uncredited and only ₹7,000 unpresented on 31 March, so both cheque items and the final balance lose their marks.', lines: [
            'Ans 18 BRS as on 31 March 2026',
            'Particulars | ₹',
            'Balance as per Cash Book (Dr.) | 42,500',
            { t: 'Add: (iii) Cheques not yet presented | 18,000', k: 'no', n: '11,000 were presented: 7,000' },
            { t: '(v) Interest credited by bank | 1,200', m: 0.5, k: 'ok' },
            { t: '(vi) Direct deposit by customer | 4,000', m: 0.5, k: 'ok' },
            { t: 'Less: (ii) Cheques not yet credited | 15,000', k: 'no', n: '6,000 were credited: 9,000' },
            { t: '(iv) Bank charges | 350', m: 0.5, k: 'ok' },
            { t: 'Balance as per Pass Book | 50,350', k: 'no' }
          ] },
          good: { score: 2.5, why: 'Every item is right in direction and amount, and the balance after the additions is ₹54,700. The last subtraction slipped: ₹54,700 − ₹9,350 is ₹45,350, not ₹45,250. Adding the two lists separately, then subtracting once, and checking it, would have saved the half mark.', lines: [
            'Ans 18 BRS of Arjun Stores, 31 March 2026',
            'Particulars | ₹',
            'Balance as per Cash Book (Dr.) | 42,500',
            { t: 'Add: (iii) Cheques not presented | 7,000', m: 0.5, k: 'ok' },
            { t: '(v) Interest credited | 1,200', m: 0.5, k: 'ok' },
            { t: '(vi) Direct deposit | 4,000', m: 0.5, k: 'ok' },
            'Total after additions | 54,700',
            { t: 'Less: (ii) Cheques not yet credited | 9,000', m: 0.5, k: 'ok' },
            { t: '(iv) Bank charges | 350', m: 0.5, k: 'ok' },
            'Total of deductions | 9,350',
            { t: 'Balance as per Pass Book (Cr.) | 45,250', k: 'care', n: '54,700 − 9,350 = 45,350' }
          ] },
          excellent: { score: 3, why: 'A heading with the firm and the date, the starting balance named with its side, the uncleared parts of the cheques worked out first, all additions grouped and totalled, then all deductions, and the closing balance named with its side.', lines: [
            'Ans 18 W.N. not credited 15,000 − 6,000 = 9,000;',
            'not presented 18,000 − 11,000 = 7,000',
            'Bank Reconciliation Statement of Arjun Stores',
            'as on 31 March 2026',
            'Particulars | ₹',
            'Balance as per Cash Book (Dr.) | 42,500',
            { t: 'Add: (iii) Cheques not yet presented | 7,000', m: 0.5, k: 'ok' },
            { t: '(v) Interest credited by bank | 1,200', m: 0.5, k: 'ok' },
            { t: '(vi) Direct deposit by customer | 4,000', m: 0.5, k: 'ok' },
            'Additions 12,200: 42,500 + 12,200 | 54,700',
            { t: 'Less: (ii) Cheques not yet credited | 9,000', m: 0.5, k: 'ok' },
            { t: '(iv) Bank charges | 350', m: 0.5, k: 'ok' },
            'Deductions 9,350: 54,700 − 9,350',
            { box: 'Balance as per Pass Book (Cr.) | 45,350', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Start from the cash book balance and ask, for each item, what the bank has done that the cash book has not, or the other way round. Cheques issued but not presented and amounts the bank alone has credited make the pass book balance higher, so they are added; cheques not yet credited and charges the bank alone has debited make it lower, so they are subtracted. Poor guessed the directions; Medium had them right.',
          question: 'Items (ii) and (iii) each give two figures because only the uncleared part belongs in the statement on 31 March. Medium used the full ₹15,000 and ₹18,000; Excellent worked out ₹9,000 and ₹7,000 as working notes before starting.'
        }
      },
      {
        ch: 'Chapter 6 · Trial Balance and Rectification of Errors', sec: A, marks: 4, kind: 'Rectification and suspense account',
        q: 'The trial balance of Neha Traders did not agree, and the difference was put to a Suspense Account. Later the following errors were found: (i) The Sales Book was undercast by ₹2,000. (ii) ₹5,000 received from Ravi was credited to Rajiv’s account. (iii) Furniture bought for ₹8,000 was entered in the Purchases Book. (iv) A payment of ₹1,500 to Ali was debited to his account as ₹1,050. Pass the journal entries to rectify the errors and prepare the Suspense Account to find the difference in the trial balance.',
        scheme: [
          ['(i) Suspense A/c Dr. ₹2,000, To Sales A/c ₹2,000', 0.5],
          ['(ii) Rajiv A/c Dr. ₹5,000, To Ravi A/c ₹5,000', 0.5],
          ['(iii) Furniture A/c Dr. ₹8,000, To Purchases A/c ₹8,000', 0.5],
          ['(iv) Ali A/c Dr. ₹450, To Suspense A/c ₹450', 0.5],
          ['Suspense A/c: To Sales A/c ₹2,000 on the debit side, By Ali A/c ₹450 on the credit side', 1],
          ['Difference in trial balance ₹1,550 as the opening credit (By Difference in Trial Balance), totals ₹2,000 each side', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Errors (ii) and (iii) are rectified correctly. In (i) the undercast sales left the Sales account short of a credit, so Sales must now be credited, not debited; in (iv) only the ₹450 still missing from Ali’s debit is corrected, not the whole ₹1,500. The Suspense Account follows from those errors and loses both its points.', lines: [
            'Q.22 (i) Sales A/c ...Dr. | 2,000',
            { t: I + 'To Suspense A/c | 2,000', k: 'no', n: 'sales short of a credit: Cr Sales' },
            '(ii) Rajiv A/c ...Dr. | 5,000',
            { t: I + 'To Ravi A/c | 5,000', m: 0.5, k: 'ok' },
            '(iii) Furniture A/c ...Dr. | 8,000',
            { t: I + 'To Purchases A/c | 8,000', m: 0.5, k: 'ok' },
            '(iv) Ali A/c ...Dr. | 1,500',
            { t: I + 'To Suspense A/c | 1,500', k: 'no', n: '1,050 already debited: only 450' },
            'Dr. Suspense Account Cr.',
            { t: 'By Sales A/c | 2,000', k: 'no', n: 'follows the wrong entries' },
            'By Ali A/c | 1,500',
            { t: 'To Difference in Trial Balance | 3,500', k: 'no' }
          ] },
          medium: { score: 2, why: 'All four entries are right, but they were posted to the Suspense Account on the wrong sides. Entry (i) debits Suspense, so it goes on the debit side as To Sales A/c; entry (iv) credits Suspense, so By Ali A/c. With the sides reversed, the difference came out on the wrong side too.', lines: [
            'Ans 22 (i) Suspense A/c ...Dr. | 2,000',
            { t: I + 'To Sales A/c | 2,000', m: 0.5, k: 'ok' },
            '(ii) Rajiv A/c ...Dr. | 5,000',
            { t: I + 'To Ravi A/c | 5,000', m: 0.5, k: 'ok' },
            '(iii) Furniture A/c ...Dr. | 8,000',
            { t: I + 'To Purchases A/c | 8,000', m: 0.5, k: 'ok' },
            '(iv) Ali A/c ...Dr. | 450',
            { t: I + 'To Suspense A/c | 450', m: 0.5, k: 'ok' },
            'Dr. Suspense Account Cr.',
            { t: 'To Ali A/c | 450', k: 'no', n: 'Suspense was credited: By Ali' },
            { t: 'By Sales A/c | 2,000', k: 'no', n: 'Suspense was debited: To Sales' },
            { t: 'To Difference in Trial Balance | 1,550', k: 'no', n: 'difference is a credit balance' },
            'Totals | Dr. 2,000 | Cr. 2,000'
          ] },
          good: { score: 3.5, why: 'Every entry and both postings are right, and the difference of ₹1,550 is found and placed on the correct side. But it was written as By Balance c/d, a closing balance carried forward. The difference is the opening balance the account started with, By Difference in Trial Balance (or By Balance b/d), and after rectification the account closes with nothing left.', lines: [
            'Ans 22 (i) Suspense A/c ...Dr. | 2,000',
            { t: I + 'To Sales A/c | 2,000', m: 0.5, k: 'ok' },
            '(Being Sales Book undercast)',
            '(ii) Rajiv A/c ...Dr. | 5,000',
            { t: I + 'To Ravi A/c | 5,000', m: 0.5, k: 'ok' },
            '(Being wrong credit to Rajiv)',
            '(iii) Furniture A/c ...Dr. | 8,000',
            { t: I + 'To Purchases A/c | 8,000', m: 0.5, k: 'ok' },
            '(Being asset booked as purchases)',
            '(iv) Ali A/c ...Dr. | 450',
            { t: I + 'To Suspense A/c | 450', m: 0.5, k: 'ok' },
            '(Being Ali debited short)',
            'Dr. Suspense Account Cr.',
            { t: 'To Sales A/c | 2,000', m: 0.5, k: 'ok' },
            { t: 'By Ali A/c | 450', m: 0.5, k: 'ok' },
            { t: 'By Balance c/d | 1,550', m: 0.5, k: 'half', n: 'it is the opening difference, not c/d' },
            'Totals | Dr. 2,000 | Cr. 2,000'
          ] },
          excellent: { score: 4, why: 'Each entry rectifies only what is still wrong, with a narration; only the one-sided errors, (i) and (iv), touch the Suspense Account; the postings follow the entries’ sides; and the difference opens the account as a credit, so the account closes with nothing in it.', lines: [
            'Ans 22 Rectifying entries | ₹',
            '(i) Suspense A/c ...Dr. | 2,000',
            I + 'To Sales A/c | 2,000',
            { t: '(Being Sales Book undercast, now rectified)', m: 0.5, k: 'ok' },
            '(ii) Rajiv A/c ...Dr. | 5,000',
            I + 'To Ravi A/c | 5,000',
            { t: '(Being cash from Ravi credited to Rajiv)', m: 0.5, k: 'ok' },
            '(iii) Furniture A/c ...Dr. | 8,000',
            I + 'To Purchases A/c | 8,000',
            { t: '(Being furniture entered as purchases)', m: 0.5, k: 'ok' },
            '(iv) Ali A/c ...Dr. | 450',
            I + 'To Suspense A/c | 450',
            { t: '(Being 1,500 paid to Ali debited as 1,050)', m: 0.5, k: 'ok' },
            'Dr. Suspense Account Cr.',
            { t: 'By Difference in Trial Balance | 1,550', m: 1, k: 'ok' },
            { t: 'To Sales A/c | 2,000', m: 0.5, k: 'ok' },
            { t: 'By Ali A/c | 450', m: 0.5, k: 'ok' },
            'Totals | Dr. 2,000 | Cr. 2,000',
            { box: 'Trial balance difference: ₹1,550, credit short' }
          ] }
        },
        gap: {
          concept: 'Only an error that affects one side of the trial balance goes through Suspense: a casting error in a book (i) or a wrong amount on one side (iv). Errors (ii) and (iii) put the right amount on the right side of the wrong account, so the trial balance still agreed, and they are corrected between the two accounts. Rectify only what is still missing: Ali already has ₹1,050 of his ₹1,500.',
          question: '“Find the difference in the trial balance” means the opening balance of the Suspense Account is the unknown, found as the figure that makes it close. Good found it but called it Balance c/d; Medium found the right amount on the wrong side.'
        }
      },
      {
        ch: 'Chapter 7 · Depreciation, Provisions and Reserves', sec: A, marks: 6, kind: 'Depreciation: SLM and WDV',
        q: 'On 1 July 2023 Sanjay Traders bought a machine for ₹1,80,000 and spent ₹20,000 on its installation, paying by cheque. Depreciation is charged at 10% per annum, and the books are closed on 31 March every year. (a) Prepare the Machinery Account for the years 2023-24 and 2024-25 by the written down value method. (b) Calculate the depreciation for the same two years by the straight line method, and give one reason why the two methods give different amounts from the second year.',
        scheme: [
          ['Cost = ₹1,80,000 + ₹20,000 installation = ₹2,00,000; 1 July 2023: To Bank A/c ₹2,00,000', 1],
          ['2023-24: depreciation for 9 months, 2,00,000 × 10% × 9/12 = ₹15,000 (By Depreciation A/c); By Balance c/d ₹1,85,000', 1],
          ['2024-25: To Balance b/d ₹1,85,000; depreciation 10% of ₹1,85,000 = ₹18,500; By Balance c/d ₹1,66,500', 1.5],
          ['Each year totalled on both sides; Balance c/d on 31 March, Balance b/d on 1 April (₹1,66,500 on 1 April 2025)', 0.5],
          ['SLM: 2023-24 ₹15,000 (9 months), 2024-25 ₹20,000 (10% of original cost)', 1],
          ['Reason: WDV charges the rate on the reducing book value, so the charge falls each year; SLM charges the same rate on the original cost every year', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Installation is part of the cost of getting the machine ready for use, so the machine stands at ₹2,00,000. The machine was used for only 9 months of 2023-24, and under WDV the second year’s charge is on the reduced balance. Half a mark for closing, totalling and reopening each year properly, and half for saying what the two methods do, though not why.', lines: [
            'Q.23 Dr. Machinery Account Cr.',
            { t: '1.7.23 | To Bank A/c | 1,80,000', k: 'no', n: 'add installation: 2,00,000' },
            { t: '31.3.24 | By Depreciation A/c | 18,000', k: 'no', n: 'only 9 months used' },
            '31.3.24 | By Balance c/d | 1,62,000',
            'Totals | Dr. 1,80,000 | Cr. 1,80,000',
            '1.4.24 | To Balance b/d | 1,62,000',
            { t: '31.3.25 | By Depreciation A/c | 18,000', k: 'no', n: 'WDV: 10% of opening balance' },
            '31.3.25 | By Balance c/d | 1,44,000',
            'Totals | Dr. 1,62,000 | Cr. 1,62,000',
            { t: '1.4.25 | To Balance b/d | 1,44,000', m: 0.5, k: 'half', n: 'format only; figures wrong' },
            { t: '(b) SLM: 18,000 each year.', k: 'no' },
            { t: 'SLM is the same each year; WDV is less.', m: 0.5, k: 'half', n: 'why? on what is each charged?' }
          ] },
          medium: { score: 3, why: 'The cost is right, but a full year’s depreciation was charged for 2023-24 although the machine was bought on 1 July. That error runs into every later figure: half a mark for applying WDV to the reduced balance in 2024-25. In (b) only the second year is right, and the reason gives what happens, not why.', lines: [
            'Ans 23 (a) Cost 1,80,000 + 20,000 = 2,00,000',
            'Dr. Machinery Account Cr.',
            { t: '1.7.23 | To Bank A/c | 2,00,000', m: 1, k: 'ok' },
            { t: '31.3.24 | By Depreciation A/c | 20,000', k: 'no', n: '1 July to 31 March: 9/12' },
            '31.3.24 | By Balance c/d | 1,80,000',
            'Totals | Dr. 2,00,000 | Cr. 2,00,000',
            '1.4.24 | To Balance b/d | 1,80,000',
            '31.3.25 | By Depreciation (10%) | 18,000',
            { t: '31.3.25 | By Balance c/d | 1,62,000', m: 0.5, k: 'half', n: 'WDV method right, figure carried' },
            'Totals | Dr. 1,80,000 | Cr. 1,80,000',
            { t: '1.4.25 | To Balance b/d | 1,62,000', m: 0.5, k: 'ok' },
            { t: '(b) SLM: 20,000 in each year', m: 0.5, k: 'half', n: '2023-24: 15,000' },
            { t: 'WDV falls every year; SLM stays the same.', m: 0.5, k: 'half', n: 'why? on what is it charged?' }
          ] },
          good: { score: 4.5, why: 'The method is right throughout, but ₹1,85,000 − ₹18,500 was written as ₹1,65,500 instead of ₹1,66,500. The totals of 2024-25 then disagree (₹1,85,000 against ₹1,84,000) and were left that way, so the account reopens at the wrong figure: a look at the totals would have caught it. The reason states the SLM half and leaves out what WDV is charged on.', lines: [
            'Ans 23 (a) Cost 1,80,000 + 20,000 = 2,00,000',
            'Dr. Machinery Account Cr.',
            { t: '1.7.23 | To Bank A/c | 2,00,000', m: 1, k: 'ok' },
            '31.3.24 | By Depreciation (9 months) | 15,000',
            { t: '31.3.24 | By Balance c/d | 1,85,000', m: 1, k: 'ok' },
            'Totals | Dr. 2,00,000 | Cr. 2,00,000',
            '1.4.24 | To Balance b/d | 1,85,000',
            '31.3.25 | By Depreciation (10%) | 18,500',
            { t: '31.3.25 | By Balance c/d | 1,65,500', m: 1, k: 'care', n: '1,85,000 − 18,500 = 1,66,500' },
            { t: 'Totals | Dr. 1,85,000 | Cr. 1,84,000', k: 'no', n: 'totals differ: check the c/d' },
            '1.4.25 | To Balance b/d | 1,65,500',
            { t: '(b) SLM: 2023-24 15,000; 2024-25 20,000', m: 1, k: 'ok' },
            { t: 'SLM is a fixed % of original cost every year.', m: 0.5, k: 'half', n: 'and WDV?' }
          ] },
          excellent: { score: 6, why: 'The cost built up first, a working note for each charge with the months shown, each year closed with c/d and reopened with b/d, both totals written, SLM worked on the original cost, and a reason that names what each method charges the rate on.', lines: [
            'Ans 23 (a) Working notes',
            'Cost = 1,80,000 + 20,000 = 2,00,000',
            '2023-24: 2,00,000 × 10% × 9/12 = 15,000',
            '2024-25: 1,85,000 × 10% = 18,500',
            'Dr. Machinery Account (WDV) Cr.',
            { t: '1.7.23 | To Bank A/c | 2,00,000', m: 1, k: 'ok' },
            '31.3.24 | By Depreciation A/c | 15,000',
            { t: '31.3.24 | By Balance c/d | 1,85,000', m: 1, k: 'ok' },
            'Totals | Dr. 2,00,000 | Cr. 2,00,000',
            '1.4.24 | To Balance b/d | 1,85,000',
            '31.3.25 | By Depreciation A/c | 18,500',
            { t: '31.3.25 | By Balance c/d | 1,66,500', m: 1.5, k: 'ok' },
            'Totals | Dr. 1,85,000 | Cr. 1,85,000',
            { t: '1.4.25 | To Balance b/d | 1,66,500', m: 0.5, k: 'ok' },
            '(b) SLM 2023-24: 2,00,000 × 10% × 9/12 = 15,000',
            { t: '2024-25: 2,00,000 × 10% = 20,000', m: 1, k: 'ok' },
            'Reason: WDV takes 10% of the falling book value;',
            'SLM takes 10% of the original cost every year,',
            { t: 'so from year 2 the WDV charge is lower.', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Cost includes everything spent to make the asset ready for use, so installation is capitalised. Depreciation runs from the date of purchase, so the first year is a part year. SLM charges the same rate on the original cost every year; WDV charges the rate on the opening book value, which falls each year, so the two agree only in the first year. Poor left installation out of the cost and used the SLM amount inside a WDV account.',
          question: 'The question gives the date (1 July), the closing date (31 March) and the method for each part. Medium missed the 9 months; Good did everything asked but dropped ₹1,000 in a subtraction. “Give one reason” wants both methods named with what each is charged on.'
        }
      },
      {
        ch: 'Chapter 9 · Financial Statements II', sec: A, marks: 6, kind: 'Final accounts with adjustments',
        q: 'From the following balances of Raghav Stores as on 31 March 2026, prepare the Trading and Profit and Loss Account for the year ended 31 March 2026: Opening stock ₹40,000; Purchases ₹2,60,000; Sales ₹4,20,000; Returns inward ₹10,000; Wages ₹18,000; Carriage inwards ₹6,000; Salaries ₹48,000; Rent ₹24,000; Insurance ₹6,000; Bad debts ₹2,000; Debtors ₹60,000; Furniture ₹50,000.<br>Adjustments: (i) Closing stock ₹55,000. (ii) Salaries outstanding ₹4,000. (iii) Insurance prepaid ₹1,500. (iv) Depreciate furniture at 10% per annum. (v) Create a provision for doubtful debts at 5% on debtors.',
        scheme: [
          ['Trading A/c, credit side: Sales ₹4,20,000 less returns inward ₹10,000 = ₹4,10,000; Closing stock ₹55,000', 1],
          ['Trading A/c, debit side: opening stock, purchases, wages, carriage inwards; Gross Profit c/d ₹1,41,000', 1],
          ['Salaries ₹48,000 + ₹4,000 outstanding = ₹52,000; Insurance ₹6,000 − ₹1,500 prepaid = ₹4,500; Rent ₹24,000', 1],
          ['Depreciation on furniture 10% of ₹50,000 = ₹5,000', 0.5],
          ['Bad debts ₹2,000 + new provision for doubtful debts 5% of ₹60,000 = ₹3,000: ₹5,000', 1],
          ['Gross Profit b/d ₹1,41,000; Net Profit ₹1,41,000 − ₹90,500 = ₹50,500, transferred to Capital A/c', 1],
          ['Heading “for the year ended 31 March 2026”, not “as on”', 0.5]
        ],
        sheets: {
          poor: { score: 1.5, why: 'The closing stock was left out of the Trading Account and the returns were not taken off sales, so the gross profit is wrong; the outstanding salaries, prepaid insurance and the new provision were ignored. Marks only for the debit side of the Trading Account, depreciation and bad debts. “As on” belongs to a balance sheet; an account covers a period.', lines: [
            'Q.24 Trading and P&amp;L A/c as on 31.3.2026',
            'To Opening Stock | 40,000',
            'To Purchases | 2,60,000',
            'To Wages | 18,000',
            { t: 'To Carriage Inwards | 6,000', m: 0.5, k: 'half', n: 'debit side right; GP wrong' },
            { t: 'By Sales | 4,20,000', k: 'no', n: 'returns 10,000? closing stock?' },
            'Gross Profit | 96,000',
            { t: 'To Salaries | 48,000', k: 'no', n: 'outstanding 4,000?' },
            'To Rent | 24,000',
            { t: 'To Insurance | 6,000', k: 'no', n: 'prepaid 1,500?' },
            { t: 'To Depreciation | 5,000', m: 0.5, k: 'ok' },
            { t: 'To Bad Debts | 2,000', m: 0.5, k: 'half', n: 'provision 3,000?' },
            { t: 'Net Profit | 11,000', k: 'no' }
          ] },
          medium: { score: 3.5, why: 'The Trading Account is complete. In the Profit and Loss Account the prepaid insurance was added instead of deducted (₹7,500), and the new provision was left out. The two errors are both ₹3,000 and cancel, so the net profit of ₹50,500 happens to be right: a figure reached by a wrong method earns no mark. The headings say “as on”.', lines: [
            { t: 'Ans 24 Trading A/c as on 31 March 2026', k: 'no', n: 'for the year ended' },
            'To Opening Stock | 40,000',
            'To Purchases | 2,60,000',
            'To Wages | 18,000',
            'To Carriage Inwards | 6,000',
            { t: 'To Gross Profit c/d | 1,41,000', m: 1, k: 'ok' },
            'By Sales 4,20,000 − Returns 10,000 | 4,10,000',
            { t: 'By Closing Stock | 55,000', m: 1, k: 'ok' },
            'Totals | Dr. 4,65,000 | Cr. 4,65,000',
            'P&amp;L A/c as on 31 March 2026',
            'To Salaries 48,000 + 4,000 | 52,000',
            { t: 'To Insurance 6,000 + 1,500 | 7,500', m: 0.5, k: 'half', n: 'prepaid is deducted: 4,500' },
            'To Rent | 24,000',
            { t: 'To Depreciation | 5,000', m: 0.5, k: 'ok' },
            { t: 'To Bad Debts | 2,000', m: 0.5, k: 'half', n: 'new provision 3,000?' },
            'By Gross Profit b/d | 1,41,000',
            { t: 'To Net Profit | 50,500', k: 'no', n: 'right only because errors cancel' }
          ] },
          good: { score: 5, why: 'Every adjustment is right and the heading says “for the year ended”. The gross profit of ₹1,41,000 was brought down into the Profit and Loss Account as ₹1,14,000, so the net profit came out at ₹23,500 instead of ₹50,500. The account still totals, so only reading the c/d and b/d figures side by side catches a carried figure.', lines: [
            'Ans 24 Trading and P&amp;L Account',
            { t: 'for the year ended 31 March 2026', m: 0.5, k: 'ok' },
            'To Opening Stock | 40,000',
            'To Purchases | 2,60,000',
            'To Wages | 18,000',
            'To Carriage Inwards | 6,000',
            { t: 'To Gross Profit c/d | 1,41,000', m: 1, k: 'ok' },
            'By Sales 4,20,000 − Returns 10,000 | 4,10,000',
            { t: 'By Closing Stock | 55,000', m: 1, k: 'ok' },
            'Totals | Dr. 4,65,000 | Cr. 4,65,000',
            'To Salaries 48,000 + 4,000 | 52,000',
            { t: 'To Insurance 6,000 − 1,500 | 4,500', m: 1, k: 'ok' },
            'To Rent | 24,000',
            { t: 'To Depreciation on Furniture | 5,000', m: 0.5, k: 'ok' },
            { t: 'To Bad Debts 2,000 + Provision 3,000 | 5,000', m: 1, k: 'ok' },
            { t: 'By Gross Profit b/d | 1,14,000', k: 'care', n: 'GP is 1,41,000' },
            { t: 'To Net Profit | 23,500', k: 'no', n: '1,41,000 − 90,500 = 50,500' }
          ] },
          excellent: { score: 6, why: 'Both accounts headed “for the year ended”, each adjustment shown with its working inside the account, the gross profit carried down and brought down, totals written for both accounts, and the net profit labelled with where it goes.', lines: [
            'Ans 24 Trading and Profit and Loss Account',
            'of Raghav Stores',
            { t: 'for the year ended 31 March 2026', m: 0.5, k: 'ok' },
            'Dr. Trading Account Cr.',
            'To Opening Stock | 40,000',
            'To Purchases | 2,60,000',
            'To Wages | 18,000',
            'To Carriage Inwards | 6,000',
            { t: 'To Gross Profit c/d | 1,41,000', m: 1, k: 'ok' },
            { t: 'By Sales 4,20,000 − Returns 10,000 | 4,10,000', m: 0.5, k: 'ok' },
            { t: 'By Closing Stock | 55,000', m: 0.5, k: 'ok' },
            'Totals | Dr. 4,65,000 | Cr. 4,65,000',
            'Dr. Profit and Loss Account Cr.',
            'By Gross Profit b/d | 1,41,000',
            { t: 'To Salaries 48,000 + Outstanding 4,000 | 52,000', m: 0.5, k: 'ok' },
            'To Rent | 24,000',
            { t: 'To Insurance 6,000 − Prepaid 1,500 | 4,500', m: 0.5, k: 'ok' },
            { t: 'To Depreciation (10% of 50,000) | 5,000', m: 0.5, k: 'ok' },
            { t: 'To Bad Debts 2,000 + Provision 3,000 | 5,000', m: 1, k: 'ok' },
            { t: 'To Net Profit (to Capital A/c) | 50,500', m: 1, k: 'ok' },
            'Totals | Dr. 1,41,000 | Cr. 1,41,000'
          ] }
        },
        gap: {
          concept: 'Every adjustment has two effects; in the Profit and Loss Account an outstanding expense is added to its expense and a prepaid one is deducted, because the account must carry exactly the expense of this year. Closing stock given as an adjustment goes to the credit of the Trading Account. Bad debts and a new provision together are this year’s loss on debtors. Medium’s right net profit shows why examiners mark each item, not only the last line.',
          question: '“For the year ended” is in the question because an account covers a period; “as on” is for a balance sheet. The question lists five adjustments, and each is a value point: tick them off in the question paper as you use them. Poor used none of the first three; Medium misread “prepaid”.'
        }
      }
    ],
    tips: [
      { t: 'Name the two accounts first', d: 'Before any entry, say which two (or more) accounts are affected and why each is debited or credited. Assets and expenses rise on the debit side, liabilities, capital and incomes on the credit side.' },
      { t: 'Trade discount out, then GST on', d: 'Trade discount is deducted before anything is recorded; GST is charged on the net amount. Within the state split it into CGST and SGST; to another state charge IGST. Input on purchases and expenses, output on sales.' },
      { t: 'A narration under every entry', d: 'Start it with “Being”, say what happened in a few words, and keep it to one line. It costs ten seconds, and a school’s own scheme may take marks for a missing one.' },
      { t: 'Close and open every account', d: 'Balance c/d on the last day, the same figure as Balance b/d on the first day of the next period, and the totals of both sides on the same line. Check that the totals agree before you move on.' },
      { t: 'BRS: ask what the bank has done', d: 'Name the balance you start from and its side. For each item ask whether the bank or the cash book has recorded it, then add or subtract. For a batch of cheques, only the part not yet cleared belongs in the statement.' },
      { t: 'Suspense only for one-sided errors', d: 'Casting errors, posting the wrong amount and posting to the wrong side make the trial balance disagree and go through Suspense. Errors of principle, complete omissions and postings to the wrong account on the correct side do not.' },
      { t: 'Depreciation: cost, months, method', d: 'Add installation and freight to the cost, count the months from the date of purchase to the closing date, and under WDV charge the rate on the opening book value of each year.' },
      { t: 'Every adjustment appears twice', d: 'In a full set of final accounts an adjustment touches the Trading or Profit and Loss Account and the Balance Sheet. Tick each adjustment in the question paper when you have used it in both places.' },
      { t: 'Working notes earn method marks', d: 'Show discounts, GST, depreciation, provisions and uncleared cheques as short working notes before the account or statement. An examiner can then give marks for the method even after an arithmetic slip.' },
      { t: 'Keep 15 minutes to check', d: 'Check that debits equal credits in every entry, that account totals agree, that each adjustment has been used, and that every account or statement has its heading and date.' }
    ],
    common: [
      { m: 'Charging GST on the list price before deducting the trade discount, or entering the trade discount in the books.', fix: 'Record the purchase or sale at the net price and charge GST on that. Trade discount never has an account.' },
      { m: 'Using CGST and SGST for a supply to another state.', fix: 'The place of supply decides: within the state CGST and SGST, between states IGST.' },
      { m: 'Leaving drawings, rent or discounts out of the accounting equation.', fix: 'Expenses, losses and drawings reduce capital; profits, incomes and discounts received increase it.' },
      { m: 'Taking whole amounts of cheques deposited or issued into a BRS when part of them has already cleared.', fix: 'Only the uncleared part on the date of the statement causes the difference.' },
      { m: 'Posting rectifying entries to the Suspense Account on the wrong side.', fix: 'Post exactly as the entry says: Suspense debited goes on the debit side (To ...), Suspense credited on the credit side (By ...).' },
      { m: 'Treating installation charges as an expense, or charging a full year’s depreciation on an asset bought during the year.', fix: 'Installation is part of cost. Depreciation runs from the date of purchase: 1 July to 31 March is 9 months.' },
      { m: 'Using the SLM amount in a WDV account.', fix: 'Under WDV each year’s charge is the rate times the opening balance of that year.' },
      { m: 'Adding a prepaid expense to its expense, or leaving out the new provision for doubtful debts.', fix: 'Outstanding is added, prepaid is deducted; bad debts and the new provision are both charged to the Profit and Loss Account.' },
      { m: 'Heading the Trading and Profit and Loss Account “as on”.', fix: 'Accounts are “for the year ended”; only the Balance Sheet is “as at” or “as on” a date.' }
    ],
    careless: [
      { m: 'Copying a figure with two digits swapped: ₹4,860 written as ₹4,680.', fix: 'Add the debits and the credits of each entry before you leave it; if they differ, look for a swapped figure.' },
      { m: 'A sign flipped in one column of the accounting equation.', fix: 'Total both sides at the end: an equation that does not balance has a wrong sign or a missing effect.' },
      { m: 'A subtraction slip in the last line of a BRS or a ledger account.', fix: 'Work the total of additions and the total of deductions on separate lines, then subtract once and check by adding back.' },
      { m: 'Carrying a figure forward wrongly: gross profit ₹1,41,000 brought down as ₹1,14,000.', fix: 'Read the c/d figure and the b/d figure together; they must be the same.' },
      { m: 'Writing Balance c/d where Balance b/d belongs, or the other way round.', fix: 'c/d closes the account on the last day; b/d opens it on the next day, on the opposite side.' },
      { m: 'Forgetting the narration under the last entry of a long question.', fix: 'Write the narration straight after the credit line of each entry, before you start the next.' }
    ],
    info: {
      title: 'How a full-mark Class 11 accountancy answer is built',
      anatomy: [
        'Read: underline the dates, the method, the GST rate and the place of supply, and every adjustment.',
        'Working notes: discounts, GST, depreciation, provisions and uncleared amounts, worked first.',
        'Format: the heading with the firm and the date or period, and the Dr. and Cr. columns.',
        'Entries or items: accounts with To and By, each amount on the right side, a narration under each entry.',
        'Totals and balances: both sides totalled, c/d to close and b/d to open.',
        'Check: debits equal credits, totals agree, every adjustment used once.'
      ],
      time: [['Part A · 16 × 1 mark', '20 min'], ['Part A · 4 × 3 marks', '25 min'], ['Part A · 2 × 4 marks', '20 min'], ['Part A · 4 × 6 marks', '60 min'], ['Part B · 8 questions, 20 marks', '40 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, or one line'], ['3 marks', 'a short statement or 3 to 6 lines of working'], ['4 marks', 'four entries with narrations, or entries and one account'], ['6 marks', 'a full account or statement with working notes, about a page']],
      verbs: [['Journalise', 'entries with Dr. and To, amounts, and a narration for each'], ['Prepare an account', 'To and By on the right sides, totals, c/d and b/d'], ['Prepare a statement', 'heading and date, add and less grouped, the balance named'], ['Rectify', 'an entry that corrects only what is still wrong'], ['Calculate', 'the formula, the figures, and the answer in ₹'], ['Show the accounting equation', 'both sides for each transaction, then totals that agree'], ['Give a reason', 'what each method or rule is based on, not only what happens']],
      slips: ['A figure copied with two digits swapped', 'Debits not equal to credits in an entry', 'c/d and b/d mixed up', 'A narration missing', 'A subtraction slip in the last line'],
      motto: 'Two sides for every entry, a heading for every account, a working note for every figure.'
    }
  };
})();
