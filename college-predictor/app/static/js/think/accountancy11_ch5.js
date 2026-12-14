/* Accountancy Studio (Class 11), Chapter 5 Bank Reconciliation Statement: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "accountancy11",
  "id": "ch5",
  "model": {
    "name": "Which book has it, and which way does it push?",
    "idea": "The cash book and the pass book record the same bank account from two sides. Every difference comes from an item that has reached one book but not the other, or from an error. Find where each item is, decide whether it makes the other book higher or lower, then add or deduct.",
    "steps": [
      {
        "k": "Fix the starting balance",
        "ask": "Which balance am I given, and is it money in the bank or an overdraft?",
        "tip": "A debit balance in the cash book or a credit balance in the pass book is favourable: plus column. An overdraft goes in the minus column."
      },
      {
        "k": "Find which book has the item",
        "ask": "Has this item reached the cash book only, the pass book only, or both?",
        "tip": "An item in both books by this date makes no difference, so leave it out. Read \"of these, ... were presented\" carefully."
      },
      {
        "k": "Decide the push",
        "ask": "Does this item make the other book higher or lower than the one I start from?",
        "tip": "Other book higher: add. Other book lower: deduct. One rule, used every time."
      },
      {
        "k": "Size the errors",
        "ask": "What did the error do to the balance of its own book, and by how much?",
        "tip": "A wrong amount counts only the difference. An entry on the wrong side counts twice the amount."
      },
      {
        "k": "Total and read the answer",
        "ask": "Plus total minus minus total: is the result positive or negative?",
        "tip": "Positive: a favourable balance. Negative: an overdraft. Always name the book and say which it is."
      }
    ],
    "cues": [
      [
        "cheques issued but not yet presented",
        "the bank has not paid them yet, so the pass book is higher than the cash book"
      ],
      [
        "cheques deposited but not yet credited (or cleared)",
        "the bank has not added them yet, so the pass book is lower"
      ],
      [
        "bank charges, interest on overdraft, a cheque dishonoured, a payment on standing instructions",
        "the bank has debited the account first: the pass book is lower"
      ],
      [
        "interest allowed, a direct deposit by a customer, dividend collected by the bank",
        "the bank has credited the account first: the pass book is higher"
      ],
      [
        "overdraft as per cash book (or pass book)",
        "start in the minus column and use the same add and deduct rule"
      ],
      [
        "an entry recorded on the wrong side",
        "the balance is out by twice the amount, not once"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><text x=\"76\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Cash book</text><text x=\"8\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"144\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"6\" y1=\"22\" x2=\"146\" y2=\"22\" class=\"k\"/><line x1=\"76\" y1=\"22\" x2=\"76\" y2=\"43\" class=\"k\"/><text x=\"10\" y=\"35\" text-anchor=\"start\" class=\"ts\">deposit</text><text x=\"80\" y=\"35\" text-anchor=\"start\" class=\"ts\">cheque</text><text x=\"224\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Pass book</text><text x=\"156\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"292\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"154\" y1=\"22\" x2=\"294\" y2=\"22\" class=\"k\"/><line x1=\"224\" y1=\"22\" x2=\"224\" y2=\"43\" class=\"k\"/><text x=\"158\" y=\"35\" text-anchor=\"start\" class=\"ts\">cheque</text><text x=\"228\" y=\"35\" text-anchor=\"start\" class=\"ts\">deposit</text><text x=\"150\" y=\"62\" text-anchor=\"middle\" class=\"ts\">same account, opposite sides</text><line x1=\"10\" y1=\"172\" x2=\"110\" y2=\"172\" class=\"k1\"/><rect x=\"20\" y=\"110\" width=\"34\" height=\"62\" class=\"fn\"/><rect x=\"20\" y=\"110\" width=\"34\" height=\"62\" class=\"k1\"/><rect x=\"66\" y=\"88\" width=\"34\" height=\"84\" class=\"fo\"/><rect x=\"66\" y=\"88\" width=\"34\" height=\"84\" class=\"k1\"/><line x1=\"14\" y1=\"110\" x2=\"106\" y2=\"110\" class=\"m d\"/><path d=\"M104 90H110V110H104\" class=\"a\"/><text x=\"37\" y=\"183\" text-anchor=\"middle\" class=\"ts\">start</text><text x=\"83\" y=\"183\" text-anchor=\"middle\" class=\"ts\">other</text><text x=\"37\" y=\"195\" text-anchor=\"middle\" class=\"ts\">book</text><text x=\"83\" y=\"195\" text-anchor=\"middle\" class=\"ts\">book</text><text x=\"122\" y=\"104\" text-anchor=\"start\" class=\"to\">other book higher: add</text><text x=\"122\" y=\"128\" text-anchor=\"start\" class=\"tn\">other book lower: deduct</text><text x=\"122\" y=\"152\" text-anchor=\"start\" class=\"ts\">overdraft: minus column</text></svg>",
    "cap": "One account, two records. Find the book that has the item, then see which way it pushes the other book."
  },
  "critical": [
    {
      "type": "why",
      "q": "Meena Traders deposits ₹40,000 in its new bank account. Why does this appear on the debit side of its cash book but in the credit (deposits) column of its pass book?",
      "hint": "To Meena Traders, is money in the bank an asset or a liability? To the bank, is the money it holds for a customer an asset or a liability?",
      "answer": "For the business, money in the bank is an asset, and an increase in an asset is a debit. For the bank, the same money is owed back to the customer, so the customer is its creditor and the bank credits the customer's account. The two books record one event from opposite sides, so a favourable balance is a debit in the cash book and a credit in the pass book.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"8\" y=\"30\" width=\"112\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"8\" y=\"30\" width=\"112\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"64\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Meena Traders</text><text x=\"64\" y=\"64\" text-anchor=\"middle\" class=\"ts\">cash book</text><line x1=\"120\" y1=\"53\" x2=\"178\" y2=\"53\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"149\" y=\"22\" text-anchor=\"middle\" class=\"to\">₹40,000</text><rect x=\"180\" y=\"30\" width=\"112\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"180\" y=\"30\" width=\"112\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"236\" y=\"50\" text-anchor=\"middle\" class=\"tn\">Bank</text><text x=\"236\" y=\"64\" text-anchor=\"middle\" class=\"ts\">pass book</text><text x=\"64\" y=\"98\" text-anchor=\"middle\" class=\"ts\">money in the bank:</text><text x=\"64\" y=\"114\" text-anchor=\"middle\" class=\"tn\">asset or liability?</text><text x=\"236\" y=\"98\" text-anchor=\"middle\" class=\"ts\">money held for Meena:</text><text x=\"236\" y=\"114\" text-anchor=\"middle\" class=\"tn\">asset or liability?</text><text x=\"150\" y=\"134\" text-anchor=\"middle\" class=\"ts\">Dr in one book, Cr in the other. Why?</text></svg>",
      "cap": "One deposit, written in two books"
    },
    {
      "type": "predict",
      "q": "On 28 March a business issues a cheque of ₹10,000 to a supplier. The supplier presents it on 3 April. Predict which balance will be higher on 31 March, and by how much.",
      "hint": "On which date does each book record the cheque? On 31 March, has the bank paid anything yet?",
      "answer": "The cash book is credited on 28 March, when the cheque is issued, so its balance falls by ₹10,000 at once. The bank pays only on 3 April, so on 31 March the pass book still shows the money. The pass book balance is higher by ₹10,000. Starting from the cash book, this item is added.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"10\" y1=\"62\" x2=\"290\" y2=\"62\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"62\" y1=\"56\" x2=\"62\" y2=\"68\" class=\"k\"/><line x1=\"150\" y1=\"52\" x2=\"150\" y2=\"72\" class=\"a w3\"/><line x1=\"236\" y1=\"56\" x2=\"236\" y2=\"68\" class=\"k\"/><text x=\"62\" y=\"46\" text-anchor=\"middle\" class=\"tn\">Mar 28</text><text x=\"150\" y=\"42\" text-anchor=\"middle\" class=\"to\">Mar 31</text><text x=\"236\" y=\"46\" text-anchor=\"middle\" class=\"tn\">Apr 3</text><text x=\"62\" y=\"88\" text-anchor=\"middle\" class=\"ts\">cheque issued</text><text x=\"62\" y=\"102\" text-anchor=\"middle\" class=\"ts\">cash book − 10,000</text><text x=\"150\" y=\"92\" text-anchor=\"middle\" class=\"to\">BRS date</text><text x=\"236\" y=\"88\" text-anchor=\"middle\" class=\"ts\">presented</text><text x=\"236\" y=\"102\" text-anchor=\"middle\" class=\"ts\">pass book − 10,000</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"tn\">Which book is higher on 31 March?</text></svg>",
      "cap": "Each book records the cheque on its own date"
    },
    {
      "type": "flaw",
      "q": "A student reads a pass book that shows a credit balance of ₹20,000 and writes: \"Credit means the firm owes money, so it has an overdraft of ₹20,000.\" Where is the flaw?",
      "hint": "Whose books is the pass book? From the bank's side, what does it mean when the customer's account has a credit balance?",
      "answer": "The pass book is a copy of the customer's account in the bank's books. A credit balance there means the bank owes the customer ₹20,000: it is money in the bank, a favourable balance. An overdraft would be a debit balance in the pass book (and a credit balance in the cash book). The student read the pass book as if it were the firm's own book.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"6\" y=\"10\" width=\"288\" height=\"44\" class=\"fw\"/><rect x=\"6\" y=\"10\" width=\"288\" height=\"22\" class=\"fn\"/><text x=\"29\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Date</text><text x=\"97\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Withdrawals</text><text x=\"176\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Deposits</text><text x=\"252\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Balance</text><text x=\"10\" y=\"47\" text-anchor=\"start\" class=\"ts\">Mar 31</text><text x=\"290\" y=\"47\" text-anchor=\"end\" class=\"tn\">20,000 Cr</text><rect x=\"6\" y=\"10\" width=\"288\" height=\"44\" class=\"k1\"/><line x1=\"6\" y1=\"32\" x2=\"294\" y2=\"32\" class=\"m\"/><line x1=\"52\" y1=\"10\" x2=\"52\" y2=\"54\" class=\"m\"/><line x1=\"142\" y1=\"10\" x2=\"142\" y2=\"54\" class=\"m\"/><line x1=\"210\" y1=\"10\" x2=\"210\" y2=\"54\" class=\"m\"/><text x=\"150\" y=\"84\" text-anchor=\"middle\" class=\"tr\">\"Credit, so the firm owes the bank\"?</text><text x=\"150\" y=\"106\" text-anchor=\"middle\" class=\"ts\">Whose books is the pass book a copy of?</text></svg>",
      "cap": "The last line of a pass book"
    },
    {
      "type": "whatif",
      "q": "A cheque of ₹4,800 deposited by a business is dishonoured, and the bank debits it back. What if the business has already entered the dishonour in its cash book before the BRS date?",
      "hint": "A reconciling item is something that is in one book and not the other. Where is the dishonour now?",
      "answer": "Then it is in both books: the bank has debited it and the cash book has credited it. Both balances fell by ₹4,800, so it causes no difference and is not shown in the BRS at all. It is a reconciling item only when the bank has recorded the dishonour and the cash book has not, and then it is deducted from the cash book balance."
    },
    {
      "type": "compare",
      "q": "Compare interest allowed by the bank with interest on an overdraft charged by the bank. Starting from the cash book balance, what is the same and what is different?",
      "hint": "Who records each first? Does each make the pass book balance go up or down?",
      "answer": "Same: both are recorded by the bank first and reach the cash book only when the business reads the statement. Different: interest allowed is a credit by the bank, so the pass book is higher and the item is added. Interest on an overdraft is a debit by the bank, a charge, so the pass book is lower and the item is deducted. Mixing up the two is a common mistake.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"6\" y=\"10\" width=\"284\" height=\"66\" class=\"fw\"/><rect x=\"6\" y=\"10\" width=\"284\" height=\"22\" class=\"fn\"/><text x=\"64\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Particulars</text><text x=\"170\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Withdrawals</text><text x=\"254\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Deposits</text><text x=\"10\" y=\"47\" text-anchor=\"start\" class=\"ts\">Interest allowed</text><text x=\"286\" y=\"47\" text-anchor=\"end\" class=\"ts\">1,200</text><text x=\"10\" y=\"69\" text-anchor=\"start\" class=\"ts\">Interest on overdraft</text><text x=\"214\" y=\"69\" text-anchor=\"end\" class=\"ts\">1,100</text><rect x=\"6\" y=\"10\" width=\"284\" height=\"66\" class=\"k1\"/><line x1=\"6\" y1=\"32\" x2=\"290\" y2=\"32\" class=\"m\"/><line x1=\"6\" y1=\"54\" x2=\"290\" y2=\"54\" class=\"m\"/><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"76\" class=\"m\"/><line x1=\"218\" y1=\"10\" x2=\"218\" y2=\"76\" class=\"m\"/><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"tn\">Does each push the pass book up or down?</text></svg>",
      "cap": "Two interest items in the pass book, in different columns"
    },
    {
      "type": "real",
      "q": "You keep a notebook of your own savings account. At the month end your banking app shows less money than your notebook. Give three different reasons that could explain it without anyone making a mistake.",
      "hint": "Think of money the bank took that you did not write down, and payments you wrote down that the bank has not yet been asked for.",
      "answer": "The bank may have debited charges you did not know about, such as an SMS alert or debit card fee. A deposit you wrote in the notebook, such as a cheque from a relative, may not have been cleared yet. An automatic payment, such as an insurance premium on standing instructions, may have been taken. These are exactly the items a business lists in its BRS: debits by the bank only, and deposits not yet credited.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"30\" y=\"10\" width=\"80\" height=\"120\" rx=\"12\" class=\"fn\"/><rect x=\"30\" y=\"10\" width=\"80\" height=\"120\" rx=\"12\" class=\"k1\"/><rect x=\"40\" y=\"26\" width=\"60\" height=\"84\" rx=\"4\" class=\"fw\"/><rect x=\"40\" y=\"26\" width=\"60\" height=\"84\" rx=\"4\" class=\"k1\"/><text x=\"70\" y=\"52\" text-anchor=\"middle\" class=\"ts\">Bank app</text><text x=\"70\" y=\"76\" text-anchor=\"middle\" class=\"tn\">₹4,620</text><rect x=\"170\" y=\"22\" width=\"110\" height=\"96\" rx=\"4\" class=\"fs\"/><rect x=\"170\" y=\"22\" width=\"110\" height=\"96\" rx=\"4\" class=\"k1\"/><line x1=\"184\" y1=\"22\" x2=\"184\" y2=\"118\" class=\"r\"/><text x=\"232\" y=\"52\" text-anchor=\"middle\" class=\"ts\">My notebook</text><text x=\"232\" y=\"76\" text-anchor=\"middle\" class=\"tn\">₹5,000</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"tn\">Three reasons, with no mistake?</text><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"tr\">≠</text></svg>",
      "cap": "Your app and your notebook do not agree"
    },
    {
      "type": "flaw",
      "q": "A deposit of ₹3,000 was entered by mistake on the payments (credit) side of the bank column. A student preparing a BRS from the cash book adds ₹3,000. Spot the flaw.",
      "hint": "Track the cash book balance: what did writing ₹3,000 on the wrong side do, compared with writing it on the right side?",
      "answer": "The cash book lost ₹3,000 when the deposit was written as a payment, and it also missed the ₹3,000 it should have gained. So it is ₹6,000 lower than it should be, and lower than the pass book by ₹6,000. Starting from the cash book, add ₹6,000, not ₹3,000. A wrong-side entry always counts twice.",
      "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Cash book (bank column)</text><text x=\"12\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"288\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"22\" x2=\"290\" y2=\"22\" class=\"k\"/><line x1=\"150\" y1=\"22\" x2=\"150\" y2=\"43\" class=\"k\"/><text x=\"14\" y=\"35\" text-anchor=\"start\" class=\"ts\">should be here?</text><text x=\"154\" y=\"35\" text-anchor=\"start\" class=\"ts\">Deposit (wrong)</text><text x=\"285\" y=\"35\" text-anchor=\"end\" class=\"tr\">3,000</text><rect x=\"8\" y=\"23\" width=\"136\" height=\"18\" class=\"m d\"/><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"tn\">How far is the balance out: ₹3,000 or more?</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"ts\">Track the balance before and after</text></svg>",
      "cap": "A deposit written on the payments side"
    },
    {
      "type": "why",
      "q": "Why is a BRS always prepared \"as on\" a particular date, and why are cheques not yet presented never entered in the cash book afterwards?",
      "hint": "Will a cheque issued on 29 March still be a difference on 30 April? Is the cash book wrong about that cheque?",
      "answer": "The differences change from day to day: a cheque issued on 29 March is a difference on 31 March but not on 30 April, once the bank has paid it. So the statement is true only for one date. A cheque not yet presented is already correct in the cash book; the bank simply has not acted yet, and the difference clears on its own. Only items the business itself missed, such as bank charges or a direct deposit, are entered in the cash book."
    }
  ],
  "worked": [
    {
      "title": "BRS from the cash book with an \"of these\" and a wrong side",
      "level": "Board 5 to 6 marks",
      "q": "On 31 March 2026 the cash book of Riya Traders shows a debit balance of ₹47,250 at bank. Prepare a BRS. (i) Cheques of ₹22,000 were issued in March; of these, cheques of ₹15,400 were presented in March. (ii) Cheques of ₹30,000 were deposited in March; only ₹21,500 were credited in March. (iii) Bank charges ₹180 appear only in the pass book. (iv) A customer, Anil, paid ₹7,500 directly into the bank by NEFT. (v) A deposit of ₹1,250 was entered on the payments side of the bank column.",
      "hard": "Two items hide their real amount behind \"of these\", and the last one moves the balance by twice what it says. One slip in either gives a wrong answer that still looks reasonable.",
      "steps": [
        {
          "move": "Read",
          "think": "Debit balance in the cash book: money in the bank, so it starts in the plus column. I want the pass book balance.",
          "write": "Start: balance as per cash book ₹47,250 (plus)."
        },
        {
          "move": "Picture",
          "think": "Two books side by side. For each item I ask: which book has it, and does that make the pass book higher or lower than the cash book?",
          "write": "Pass book higher: add. Pass book lower: deduct."
        },
        {
          "move": "Reason",
          "think": "Item (i): only the cheques NOT presented make a difference: 22,000 − 15,400. Item (ii): only the part not credited: 30,000 − 21,500. The rest is already in both books.",
          "write": "Not presented ₹6,600 (add). Not credited ₹8,500 (deduct).",
          "fig": "<svg viewBox=\"0 0 300 140\"><text x=\"8\" y=\"16\" text-anchor=\"start\" class=\"tn\">Cheques issued ₹22,000</text><rect x=\"8\" y=\"22\" width=\"192\" height=\"26\" class=\"fs\"/><rect x=\"8\" y=\"22\" width=\"192\" height=\"26\" class=\"k1\"/><rect x=\"200\" y=\"22\" width=\"82\" height=\"26\" class=\"fo\"/><rect x=\"200\" y=\"22\" width=\"82\" height=\"26\" class=\"k1\"/><text x=\"104\" y=\"40\" text-anchor=\"middle\" class=\"ts\">presented 15,400</text><text x=\"241\" y=\"40\" text-anchor=\"middle\" class=\"to\">6,600</text><text x=\"241\" y=\"64\" text-anchor=\"middle\" class=\"ts\">not presented</text><text x=\"8\" y=\"88\" text-anchor=\"start\" class=\"tn\">Cheques deposited ₹30,000</text><rect x=\"8\" y=\"94\" width=\"196\" height=\"26\" class=\"fs\"/><rect x=\"8\" y=\"94\" width=\"196\" height=\"26\" class=\"k1\"/><rect x=\"204\" y=\"94\" width=\"78\" height=\"26\" class=\"fo\"/><rect x=\"204\" y=\"94\" width=\"78\" height=\"26\" class=\"k1\"/><text x=\"106\" y=\"112\" text-anchor=\"middle\" class=\"ts\">credited 21,500</text><text x=\"243\" y=\"112\" text-anchor=\"middle\" class=\"to\">8,500</text><text x=\"243\" y=\"136\" text-anchor=\"middle\" class=\"ts\">not credited</text></svg>",
          "cap": "Only the part in one book makes a difference"
        },
        {
          "move": "Reason",
          "think": "Bank charges: the bank took money, pass book lower, deduct. Anil's NEFT: the bank added money, pass book higher, add. The wrong-side deposit: the cash book is low by 1,250 twice, so the pass book is higher by 2,500, add.",
          "write": "Deduct ₹180. Add ₹7,500. Add ₹2,500.",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Cash book (bank column)</text><text x=\"12\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"288\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"22\" x2=\"290\" y2=\"22\" class=\"k\"/><line x1=\"150\" y1=\"22\" x2=\"150\" y2=\"43\" class=\"k\"/><text x=\"14\" y=\"35\" text-anchor=\"start\" class=\"ts\">To Deposit</text><text x=\"145\" y=\"35\" text-anchor=\"end\" class=\"to\">+1,250</text><text x=\"154\" y=\"35\" text-anchor=\"start\" class=\"ts\">By Deposit</text><text x=\"285\" y=\"35\" text-anchor=\"end\" class=\"tr\">1,250</text><text x=\"150\" y=\"72\" text-anchor=\"middle\" class=\"ts\">undo the wrong payment: +1,250</text><text x=\"150\" y=\"88\" text-anchor=\"middle\" class=\"ts\">add the missing receipt: +1,250</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"tg\">cash book short by ₹2,500: add</text></svg>",
          "cap": "A deposit on the wrong side: the balance is short twice over"
        },
        {
          "move": "Do",
          "think": "Plus column: 47,250 + 6,600 + 7,500 + 2,500. Minus column: 8,500 + 180.",
          "write": "Plus ₹63,850 − Minus ₹8,680 = ₹55,170",
          "fig": "<svg viewBox=\"0 0 300 168\"><rect x=\"6\" y=\"6\" width=\"284\" height=\"136\" class=\"fw\"/><rect x=\"6\" y=\"6\" width=\"284\" height=\"17\" class=\"fn\"/><rect x=\"6\" y=\"125\" width=\"284\" height=\"17\" class=\"fs\"/><text x=\"86\" y=\"18.5\" text-anchor=\"middle\" class=\"tn\">Particulars</text><text x=\"197\" y=\"18.5\" text-anchor=\"middle\" class=\"tn\">Plus ₹</text><text x=\"259\" y=\"18.5\" text-anchor=\"middle\" class=\"tn\">Minus ₹</text><text x=\"10\" y=\"35.5\" text-anchor=\"start\" class=\"ts\">Balance as per cash book</text><text x=\"224\" y=\"35.5\" text-anchor=\"end\" class=\"ts\">47,250</text><text x=\"10\" y=\"52.5\" text-anchor=\"start\" class=\"ts\">Add: cheques not presented</text><text x=\"224\" y=\"52.5\" text-anchor=\"end\" class=\"ts\">6,600</text><text x=\"10\" y=\"69.5\" text-anchor=\"start\" class=\"ts\">Add: direct deposit, Anil</text><text x=\"224\" y=\"69.5\" text-anchor=\"end\" class=\"ts\">7,500</text><text x=\"10\" y=\"86.5\" text-anchor=\"start\" class=\"ts\">Add: deposit on wrong side</text><text x=\"224\" y=\"86.5\" text-anchor=\"end\" class=\"ts\">2,500</text><text x=\"10\" y=\"103.5\" text-anchor=\"start\" class=\"ts\">Less: cheques not credited</text><text x=\"286\" y=\"103.5\" text-anchor=\"end\" class=\"ts\">8,500</text><text x=\"10\" y=\"120.5\" text-anchor=\"start\" class=\"ts\">Less: bank charges</text><text x=\"286\" y=\"120.5\" text-anchor=\"end\" class=\"ts\">180</text><text x=\"10\" y=\"137.5\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"224\" y=\"137.5\" text-anchor=\"end\" class=\"tn\">63,850</text><text x=\"286\" y=\"137.5\" text-anchor=\"end\" class=\"tn\">8,680</text><rect x=\"6\" y=\"6\" width=\"284\" height=\"136\" class=\"k1\"/><line x1=\"6\" y1=\"23\" x2=\"290\" y2=\"23\" class=\"m\"/><line x1=\"6\" y1=\"40\" x2=\"290\" y2=\"40\" class=\"m\"/><line x1=\"6\" y1=\"57\" x2=\"290\" y2=\"57\" class=\"m\"/><line x1=\"6\" y1=\"74\" x2=\"290\" y2=\"74\" class=\"m\"/><line x1=\"6\" y1=\"91\" x2=\"290\" y2=\"91\" class=\"m\"/><line x1=\"6\" y1=\"108\" x2=\"290\" y2=\"108\" class=\"m\"/><line x1=\"6\" y1=\"125\" x2=\"290\" y2=\"125\" class=\"k1\"/><line x1=\"166\" y1=\"6\" x2=\"166\" y2=\"142\" class=\"m\"/><line x1=\"228\" y1=\"6\" x2=\"228\" y2=\"142\" class=\"m\"/><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"tg\">Balance as per pass book = ₹55,170</text></svg>",
          "cap": "The bank reconciliation statement"
        },
        {
          "move": "Check",
          "think": "Go back from the answer with the pass book rules (every add becomes deduct): 55,170 − 6,600 + 8,500 + 180 − 7,500 − 2,500 should land on the cash book balance.",
          "write": "55,170 − 6,600 + 8,500 + 180 − 7,500 − 2,500 = 47,250 ✓"
        }
      ],
      "answer": "Balance as per pass book = ₹55,170 (favourable, a credit balance in the pass book).",
      "carry": "Use only the part of an amount that is in one book. \"Of these\" questions give you the total; subtract the part already in both books. A wrong-side entry is always counted twice.",
      "fig": "<svg viewBox=\"0 0 300 172\"><rect x=\"6\" y=\"10\" width=\"100\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"6\" y=\"10\" width=\"100\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"56\" y=\"30\" text-anchor=\"middle\" class=\"tn\">Cash book</text><text x=\"56\" y=\"44\" text-anchor=\"middle\" class=\"tn\">₹47,250 Dr</text><rect x=\"194\" y=\"10\" width=\"100\" height=\"46\" rx=\"6\" class=\"fo\"/><rect x=\"194\" y=\"10\" width=\"100\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"244\" y=\"30\" text-anchor=\"middle\" class=\"tn\">Pass book</text><text x=\"244\" y=\"44\" text-anchor=\"middle\" class=\"to\">?</text><line x1=\"106\" y1=\"33\" x2=\"192\" y2=\"33\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"6\" y=\"66\" width=\"288\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"66\" width=\"288\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"81\" text-anchor=\"start\" class=\"ts\">(i) issued ₹22,000; of these ₹15,400 presented</text><rect x=\"6\" y=\"92\" width=\"288\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"92\" width=\"288\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"107\" text-anchor=\"start\" class=\"ts\">(ii) deposited ₹30,000; only ₹21,500 credited</text><rect x=\"6\" y=\"118\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"118\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"133\" text-anchor=\"start\" class=\"ts\">(iii) charges ₹180</text><rect x=\"154\" y=\"118\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"154\" y=\"118\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"160\" y=\"133\" text-anchor=\"start\" class=\"ts\">(iv) Anil NEFT ₹7,500</text><rect x=\"6\" y=\"144\" width=\"288\" height=\"22\" rx=\"4\" class=\"fo\"/><rect x=\"6\" y=\"144\" width=\"288\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"159\" text-anchor=\"start\" class=\"ts\">(v) deposit ₹1,250 written on the payments side</text></svg>",
      "cap": "From the cash book balance to the pass book balance"
    },
    {
      "title": "Starting from an overdraft in the pass book",
      "level": "Board 4 marks",
      "q": "On 30 June 2026 the pass book of Sunil Enterprises shows an overdraft (debit balance) of ₹18,000. Find the balance as per the cash book. (i) Cheques issued ₹9,500 have not been presented. (ii) Cheques deposited ₹12,000 have not been cleared. (iii) Interest on overdraft ₹640 was debited by the bank only. (iv) The bank paid an insurance premium of ₹2,100 on standing instructions; it is not in the cash book. (v) The bank wrongly credited ₹1,000 belonging to another customer to this account.",
      "hard": "An overdraft, a start from the pass book, and a bank error all at once. Students who learn separate \"reversed rules\" for each case get tangled.",
      "steps": [
        {
          "move": "Read",
          "think": "A debit balance in the pass book is an overdraft, so I start with ₹18,000 in the minus column. Now I am travelling from the pass book to the cash book, so I ask: does each item make the CASH BOOK higher or lower?",
          "write": "Start: overdraft as per pass book ₹18,000 (minus)."
        },
        {
          "move": "Reason",
          "think": "Cheques issued not presented: the cash book has already taken them off, so the cash book is lower: deduct. Cheques deposited not cleared: the cash book has already added them, so it is higher: add.",
          "write": "Deduct ₹9,500. Add ₹12,000."
        },
        {
          "move": "Reason",
          "think": "Interest on overdraft and the insurance premium were taken off by the bank only, so the cash book has not lost them yet: the cash book is higher, add. The bank's wrong credit made the pass book too high, so the cash book is lower than it: deduct.",
          "write": "Add ₹640. Add ₹2,100. Deduct ₹1,000.",
          "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"6\" y=\"6\" width=\"288\" height=\"100\" class=\"fw\"/><rect x=\"6\" y=\"6\" width=\"288\" height=\"20\" class=\"fn\"/><text x=\"72\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Item</text><text x=\"178\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Cash book</text><text x=\"256\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Action</text><text x=\"10\" y=\"40\" text-anchor=\"start\" class=\"ts\">Issued, not presented</text><text x=\"178\" y=\"40\" text-anchor=\"middle\" class=\"ts\">lower</text><text x=\"256\" y=\"40\" text-anchor=\"middle\" class=\"tn\">deduct</text><text x=\"10\" y=\"60\" text-anchor=\"start\" class=\"ts\">Deposited, not cleared</text><text x=\"178\" y=\"60\" text-anchor=\"middle\" class=\"ts\">higher</text><text x=\"256\" y=\"60\" text-anchor=\"middle\" class=\"to\">add</text><text x=\"10\" y=\"80\" text-anchor=\"start\" class=\"ts\">OD interest, insurance</text><text x=\"178\" y=\"80\" text-anchor=\"middle\" class=\"ts\">higher</text><text x=\"256\" y=\"80\" text-anchor=\"middle\" class=\"to\">add</text><text x=\"10\" y=\"100\" text-anchor=\"start\" class=\"ts\">Bank's wrong credit</text><text x=\"178\" y=\"100\" text-anchor=\"middle\" class=\"ts\">lower</text><text x=\"256\" y=\"100\" text-anchor=\"middle\" class=\"tn\">deduct</text><rect x=\"6\" y=\"6\" width=\"288\" height=\"100\" class=\"k1\"/><line x1=\"6\" y1=\"26\" x2=\"294\" y2=\"26\" class=\"m\"/><line x1=\"6\" y1=\"46\" x2=\"294\" y2=\"46\" class=\"m\"/><line x1=\"6\" y1=\"66\" x2=\"294\" y2=\"66\" class=\"m\"/><line x1=\"6\" y1=\"86\" x2=\"294\" y2=\"86\" class=\"m\"/><line x1=\"138\" y1=\"6\" x2=\"138\" y2=\"106\" class=\"m\"/><line x1=\"218\" y1=\"6\" x2=\"218\" y2=\"106\" class=\"m\"/><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"ts\">Same rule, now asked of the cash book</text></svg>",
          "cap": "Going from the pass book: is the cash book higher or lower?"
        },
        {
          "move": "Do",
          "think": "Plus: 12,000 + 640 + 2,100. Minus: 18,000 + 9,500 + 1,000. The minus column is bigger, so the answer is still an overdraft.",
          "write": "Plus ₹14,740 − Minus ₹28,500 = −₹13,760",
          "fig": "<svg viewBox=\"0 0 300 120\"><line x1=\"28\" y1=\"60\" x2=\"278\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"34\" y1=\"55\" x2=\"34\" y2=\"65\" class=\"k1\"/><text x=\"34\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−30,000</text><line x1=\"114.91428571428571\" y1=\"55\" x2=\"114.91428571428571\" y2=\"65\" class=\"k1\"/><line x1=\"143.50400000000002\" y1=\"55\" x2=\"143.50400000000002\" y2=\"65\" class=\"k1\"/><line x1=\"236.28571428571428\" y1=\"55\" x2=\"236.28571428571428\" y2=\"65\" class=\"k1\"/><text x=\"236.28571428571428\" y=\"79\" text-anchor=\"middle\" class=\"tn\">0</text><circle cx=\"114.91428571428571\" cy=\"60\" r=\"4\" class=\"dot\"/><text x=\"114.91428571428571\" y=\"82\" text-anchor=\"middle\" class=\"ts\">start −18,000</text><path d=\"M114.91428571428571 36Q129.20914285714287 18 143.50400000000002 36\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"143.50400000000002\" cy=\"60\" r=\"5\" class=\"dot\"/><text x=\"147.50400000000002\" y=\"98\" text-anchor=\"middle\" class=\"tg\">−13,760</text><text x=\"150\" y=\"114\" text-anchor=\"middle\" class=\"tn\">still left of zero: an overdraft</text></svg>",
          "cap": "Plus column against minus column, on a number line"
        },
        {
          "move": "Check",
          "think": "Go back with the cash book rules: −13,760 + 9,500 − 12,000 − 640 − 2,100 + 1,000. It must land on the pass book overdraft of 18,000.",
          "write": "−13,760 + 9,500 − 12,000 − 640 − 2,100 + 1,000 = −18,000 ✓"
        }
      ],
      "answer": "Balance as per cash book = overdraft of ₹13,760 (a credit balance in the bank column of the cash book).",
      "carry": "Keep one rule and put an overdraft in the minus column. Then a negative result means an overdraft, whichever book you start from.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"6\" y=\"8\" width=\"288\" height=\"44\" class=\"fw\"/><rect x=\"6\" y=\"8\" width=\"288\" height=\"22\" class=\"fn\"/><text x=\"29\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Date</text><text x=\"97\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Withdrawals</text><text x=\"176\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Deposits</text><text x=\"252\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Balance</text><text x=\"10\" y=\"45\" text-anchor=\"start\" class=\"ts\">Jun 30</text><text x=\"290\" y=\"45\" text-anchor=\"end\" class=\"tr\">18,000 Dr</text><rect x=\"6\" y=\"8\" width=\"288\" height=\"44\" class=\"k1\"/><line x1=\"6\" y1=\"30\" x2=\"294\" y2=\"30\" class=\"m\"/><line x1=\"52\" y1=\"8\" x2=\"52\" y2=\"52\" class=\"m\"/><line x1=\"142\" y1=\"8\" x2=\"142\" y2=\"52\" class=\"m\"/><line x1=\"210\" y1=\"8\" x2=\"210\" y2=\"52\" class=\"m\"/><text x=\"150\" y=\"78\" text-anchor=\"middle\" class=\"tn\">Dr in the pass book = overdraft</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">Find the cash book balance</text></svg>",
      "cap": "The pass book of Sunil Enterprises ends in a debit balance"
    },
    {
      "title": "Amend the cash book first, then reconcile",
      "level": "Board 6 marks · HOTS",
      "q": "On 31 December 2026 the cash book of Neha Stores shows a bank balance of ₹21,600 (debit). The pass book shows: (a) bank charges ₹250; (b) a dividend of ₹3,000 collected by the bank; (c) a cheque of ₹4,500 from Tarun deposited earlier and dishonoured. None of these is in the cash book. Also (d) cheques issued ₹11,200 have not been presented; (e) cheques deposited ₹7,800 have not been cleared; (f) the receipts side of the bank column was undercast by ₹100. Prepare the amended cash book and then the BRS. What figure goes to the balance sheet?",
      "hard": "The question is not about arithmetic but about sorting: which items does the business itself have to record, and which only wait for the bank? Putting a timing item into the cash book is the classic mistake.",
      "steps": [
        {
          "move": "Recall",
          "think": "The amended cash book takes every item the business should have recorded itself: bank-first items and its own errors. Cheques not yet presented or cleared are already right in the cash book, so they stay out.",
          "write": "Amend: (a), (b), (c), (f). BRS only: (d), (e).",
          "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"6\" y=\"8\" width=\"140\" height=\"124\" rx=\"6\" class=\"fg\"/><rect x=\"6\" y=\"8\" width=\"140\" height=\"124\" rx=\"6\" class=\"k1\"/><text x=\"76\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Amend cash book</text><text x=\"16\" y=\"50\" text-anchor=\"start\" class=\"ts\">(a) bank charges</text><text x=\"16\" y=\"70\" text-anchor=\"start\" class=\"ts\">(b) dividend</text><text x=\"16\" y=\"90\" text-anchor=\"start\" class=\"ts\">(c) dishonour</text><text x=\"16\" y=\"110\" text-anchor=\"start\" class=\"ts\">(f) undercasting</text><rect x=\"154\" y=\"8\" width=\"140\" height=\"124\" rx=\"6\" class=\"fo\"/><rect x=\"154\" y=\"8\" width=\"140\" height=\"124\" rx=\"6\" class=\"k1\"/><text x=\"224\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Leave for BRS</text><text x=\"164\" y=\"50\" text-anchor=\"start\" class=\"ts\">(d) not presented</text><text x=\"164\" y=\"70\" text-anchor=\"start\" class=\"ts\">(e) not cleared</text><text x=\"224\" y=\"100\" text-anchor=\"middle\" class=\"ts\">the bank has</text><text x=\"224\" y=\"114\" text-anchor=\"middle\" class=\"ts\">not acted yet</text></svg>",
          "cap": "Sort first: your own book, or waiting for the bank"
        },
        {
          "move": "Do",
          "think": "Debit side: opening 21,600, dividend 3,000, undercasting 100. Credit side: charges 250, Tarun's dishonoured cheque 4,500, and the balance.",
          "write": "Amended balance = 21,600 + 3,000 + 100 − 250 − 4,500 = ₹19,950 (debit)",
          "fig": "<svg viewBox=\"0 0 300 112\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Amended cash book</text><text x=\"8\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"292\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"6\" y1=\"22\" x2=\"294\" y2=\"22\" class=\"k\"/><line x1=\"150\" y1=\"22\" x2=\"150\" y2=\"93\" class=\"k\"/><text x=\"10\" y=\"35\" text-anchor=\"start\" class=\"ts\">To Balance b/d</text><text x=\"145\" y=\"35\" text-anchor=\"end\" class=\"ts\">21,600</text><text x=\"10\" y=\"51\" text-anchor=\"start\" class=\"ts\">To Dividend</text><text x=\"145\" y=\"51\" text-anchor=\"end\" class=\"ts\">3,000</text><text x=\"10\" y=\"67\" text-anchor=\"start\" class=\"ts\">To Undercasting</text><text x=\"145\" y=\"67\" text-anchor=\"end\" class=\"ts\">100</text><text x=\"154\" y=\"35\" text-anchor=\"start\" class=\"ts\">By Bank charges</text><text x=\"289\" y=\"35\" text-anchor=\"end\" class=\"ts\">250</text><text x=\"154\" y=\"51\" text-anchor=\"start\" class=\"ts\">By Tarun</text><text x=\"289\" y=\"51\" text-anchor=\"end\" class=\"ts\">4,500</text><text x=\"154\" y=\"67\" text-anchor=\"start\" class=\"ts\">By Balance c/d</text><text x=\"289\" y=\"67\" text-anchor=\"end\" class=\"tg\">19,950</text><line x1=\"90\" y1=\"75\" x2=\"146\" y2=\"75\" class=\"k1\"/><line x1=\"234\" y1=\"75\" x2=\"290\" y2=\"75\" class=\"k1\"/><text x=\"145\" y=\"89\" text-anchor=\"end\" class=\"tn\">24,700</text><text x=\"289\" y=\"89\" text-anchor=\"end\" class=\"tn\">24,700</text></svg>",
          "cap": "The amended cash book (bank column)"
        },
        {
          "move": "Do",
          "think": "Now only the two timing items are left. Issued not presented: pass book higher, add. Deposited not cleared: pass book lower, deduct.",
          "write": "Pass book = 19,950 + 11,200 − 7,800 = ₹23,350",
          "fig": "<svg viewBox=\"0 0 300 104\"><rect x=\"6\" y=\"6\" width=\"284\" height=\"72\" class=\"fw\"/><rect x=\"6\" y=\"6\" width=\"284\" height=\"18\" class=\"fn\"/><text x=\"86\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Particulars</text><text x=\"197\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Plus ₹</text><text x=\"259\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Minus ₹</text><text x=\"10\" y=\"37\" text-anchor=\"start\" class=\"ts\">Amended cash book</text><text x=\"224\" y=\"37\" text-anchor=\"end\" class=\"ts\">19,950</text><text x=\"10\" y=\"55\" text-anchor=\"start\" class=\"ts\">Add: not presented</text><text x=\"224\" y=\"55\" text-anchor=\"end\" class=\"ts\">11,200</text><text x=\"10\" y=\"73\" text-anchor=\"start\" class=\"ts\">Less: not cleared</text><text x=\"286\" y=\"73\" text-anchor=\"end\" class=\"ts\">7,800</text><rect x=\"6\" y=\"6\" width=\"284\" height=\"72\" class=\"k1\"/><line x1=\"6\" y1=\"24\" x2=\"290\" y2=\"24\" class=\"m\"/><line x1=\"6\" y1=\"42\" x2=\"290\" y2=\"42\" class=\"m\"/><line x1=\"6\" y1=\"60\" x2=\"290\" y2=\"60\" class=\"m\"/><line x1=\"166\" y1=\"6\" x2=\"166\" y2=\"78\" class=\"m\"/><line x1=\"228\" y1=\"6\" x2=\"228\" y2=\"78\" class=\"m\"/><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"tg\">Pass book = 31,150 − 7,800 = ₹23,350</text></svg>",
          "cap": "Only the two timing items are left"
        },
        {
          "move": "Check",
          "think": "The direct method, all six items from the original cash book, must give the same pass book balance: 21,600 + 11,200 + 3,000 + 100 − 250 − 4,500 − 7,800.",
          "write": "= ₹23,350 ✓ Both routes agree."
        }
      ],
      "answer": "Amended cash book balance ₹19,950 (debit): this is the bank balance shown in the balance sheet. BRS: 19,950 + 11,200 − 7,800 = ₹23,350, the balance as per pass book.",
      "carry": "Fix in your own book what you missed; leave in the BRS only what the bank has not done yet. The amended cash book, not the pass book, gives the balance sheet figure.",
      "fig": "<svg viewBox=\"0 0 300 132\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Cash book ₹21,600 Dr on 31 Dec</text><rect x=\"6\" y=\"24\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"24\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"39\" text-anchor=\"start\" class=\"ts\">(a) bank charges 250</text><rect x=\"154\" y=\"24\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"154\" y=\"24\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"160\" y=\"39\" text-anchor=\"start\" class=\"ts\">(b) dividend 3,000</text><rect x=\"6\" y=\"52\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"52\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"67\" text-anchor=\"start\" class=\"ts\">(c) Tarun dishonoured</text><rect x=\"154\" y=\"52\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"154\" y=\"52\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"160\" y=\"67\" text-anchor=\"start\" class=\"ts\">(d) not presented 11,200</text><rect x=\"6\" y=\"80\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"80\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"12\" y=\"95\" text-anchor=\"start\" class=\"ts\">(e) not cleared 7,800</text><rect x=\"154\" y=\"80\" width=\"140\" height=\"22\" rx=\"4\" class=\"fs\"/><rect x=\"154\" y=\"80\" width=\"140\" height=\"22\" rx=\"4\" class=\"k1\"/><text x=\"160\" y=\"95\" text-anchor=\"start\" class=\"ts\">(f) undercast 100</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"ts\">Amend the cash book, or leave for the BRS?</text></svg>",
      "cap": "Six items for Neha Stores: who must record each one?"
    }
  ],
  "stuck": [
    {
      "move": "Draw both books side by side",
      "how": "Sketch the bank column of the cash book and the pass book. Put the item in the book that has it, and leave the other book empty.",
      "eg": "Bank charges ₹180: a debit in the pass book, nothing in the cash book. So the pass book is lower.",
      "fig": "<svg viewBox=\"0 0 300 104\"><text x=\"74\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Cash book</text><text x=\"6\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"142\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"22\" x2=\"144\" y2=\"22\" class=\"k\"/><line x1=\"74\" y1=\"22\" x2=\"74\" y2=\"43\" class=\"k\"/><text x=\"8\" y=\"35\" text-anchor=\"start\" class=\"ts\"></text><text x=\"78\" y=\"35\" text-anchor=\"start\" class=\"ts\">(nothing)</text><text x=\"221\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Pass book</text><text x=\"148\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"294\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"146\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k\"/><line x1=\"221\" y1=\"22\" x2=\"221\" y2=\"43\" class=\"k\"/><text x=\"150\" y=\"35\" text-anchor=\"start\" class=\"ts\">fee</text><text x=\"216\" y=\"35\" text-anchor=\"end\" class=\"to\">180</text><text x=\"225\" y=\"35\" text-anchor=\"start\" class=\"ts\"></text><text x=\"150\" y=\"74\" text-anchor=\"middle\" class=\"ts\">Pass book has a debit the cash book lacks</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tn\">pass book lower: deduct</text></svg>",
      "cap": "Bank charges sit in the pass book only"
    },
    {
      "move": "Test with simple numbers",
      "how": "Start both books at ₹100, apply the one item, and see which book ends higher.",
      "eg": "Cheque issued ₹30, not presented: cash book 100 − 30 = 70, pass book still 100. Pass book higher, so add.",
      "fig": "<svg viewBox=\"0 0 280 120\"><line x1=\"20\" y1=\"96\" x2=\"260\" y2=\"96\" class=\"k1\"/><rect x=\"60\" y=\"26\" width=\"50\" height=\"70\" class=\"m d\"/><rect x=\"60\" y=\"47\" width=\"50\" height=\"49\" class=\"fn\"/><rect x=\"60\" y=\"47\" width=\"50\" height=\"49\" class=\"k1\"/><rect x=\"170\" y=\"26\" width=\"50\" height=\"70\" class=\"fo\"/><rect x=\"170\" y=\"26\" width=\"50\" height=\"70\" class=\"k1\"/><text x=\"85\" y=\"76\" text-anchor=\"middle\" class=\"tn\">70</text><text x=\"195\" y=\"66\" text-anchor=\"middle\" class=\"tn\">100</text><text x=\"85\" y=\"112\" text-anchor=\"middle\" class=\"ts\">cash book</text><text x=\"195\" y=\"112\" text-anchor=\"middle\" class=\"ts\">pass book</text><text x=\"85\" y=\"38\" text-anchor=\"middle\" class=\"tr\">−30</text><text x=\"140\" y=\"16\" text-anchor=\"middle\" class=\"ts\">cheque issued, not presented</text><text x=\"250\" y=\"48\" text-anchor=\"end\" class=\"to\">add</text></svg>",
      "cap": "Both books at ₹100, then one cheque of ₹30"
    },
    {
      "move": "Ask \"is it in both books?\"",
      "how": "Before you use any item, check whether both books have it by the BRS date. If they do, it is not a difference.",
      "eg": "Cheques of ₹22,000 issued, ₹15,400 presented: only ₹6,600 is in one book.",
      "fig": "<svg viewBox=\"0 0 280 84\"><rect x=\"10\" y=\"24\" width=\"182\" height=\"30\" class=\"fs\"/><rect x=\"10\" y=\"24\" width=\"182\" height=\"30\" class=\"k1\"/><rect x=\"192\" y=\"24\" width=\"78\" height=\"30\" class=\"fo\"/><rect x=\"192\" y=\"24\" width=\"78\" height=\"30\" class=\"k1\"/><text x=\"101\" y=\"44\" text-anchor=\"middle\" class=\"ts\">both books: 15,400</text><text x=\"231\" y=\"44\" text-anchor=\"middle\" class=\"to\">6,600</text><text x=\"140\" y=\"14\" text-anchor=\"middle\" class=\"tn\">cheques issued ₹22,000</text><text x=\"234\" y=\"72\" text-anchor=\"middle\" class=\"ts\">cash book only</text><text x=\"104\" y=\"72\" text-anchor=\"middle\" class=\"ts\">ignore</text></svg>",
      "cap": "Of ₹22,000 issued, only ₹6,600 is in one book"
    },
    {
      "move": "Split an error into two moves",
      "how": "For an error, first undo what was written, then write what should have been. Add up the two effects.",
      "eg": "Deposit ₹1,250 written as a payment: remove the payment (+1,250), add the deposit (+1,250). The cash book is short by ₹2,500.",
      "fig": "<svg viewBox=\"0 0 280 110\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"40\" rx=\"6\" class=\"fo\"/><rect x=\"10\" y=\"20\" width=\"120\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"70\" y=\"37\" text-anchor=\"middle\" class=\"tn\">remove payment</text><text x=\"70\" y=\"51\" text-anchor=\"middle\" class=\"to\">+1,250</text><text x=\"140\" y=\"45\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"150\" y=\"20\" width=\"120\" height=\"40\" rx=\"6\" class=\"fo\"/><rect x=\"150\" y=\"20\" width=\"120\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"210\" y=\"37\" text-anchor=\"middle\" class=\"tn\">add receipt</text><text x=\"210\" y=\"51\" text-anchor=\"middle\" class=\"to\">+1,250</text><line x1=\"140\" y1=\"64\" x2=\"140\" y2=\"78\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"98\" text-anchor=\"middle\" class=\"tg\">cash book short by 2,500</text></svg>",
      "cap": "Undo the wrong entry, then make the right one"
    },
    {
      "move": "Use a number line for overdrafts",
      "how": "Put favourable balances to the right of zero and overdrafts to the left. Adding moves right, deducting moves left.",
      "eg": "Overdraft ₹18,000 is −18,000. Add 12,000 and it moves to −6,000: still an overdraft.",
      "fig": "<svg viewBox=\"0 0 290 100\"><line x1=\"28\" y1=\"60\" x2=\"270\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"34\" y1=\"55\" x2=\"34\" y2=\"65\" class=\"k1\"/><text x=\"34\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−20,000</text><line x1=\"52.239999999999995\" y1=\"55\" x2=\"52.239999999999995\" y2=\"65\" class=\"k1\"/><line x1=\"161.68\" y1=\"55\" x2=\"161.68\" y2=\"65\" class=\"k1\"/><text x=\"161.68\" y=\"79\" text-anchor=\"middle\" class=\"tn\">−6,000</text><line x1=\"216.4\" y1=\"55\" x2=\"216.4\" y2=\"65\" class=\"k1\"/><text x=\"216.4\" y=\"79\" text-anchor=\"middle\" class=\"tn\">0</text><circle cx=\"52.239999999999995\" cy=\"60\" r=\"4\" class=\"dot\"/><text x=\"56.239999999999995\" y=\"96\" text-anchor=\"middle\" class=\"ts\">start</text><path d=\"M52.239999999999995 52Q106.96000000000001 30 161.68 52\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"126.96000000000001\" y=\"30\" text-anchor=\"start\" class=\"to\">add 12,000</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" class=\"tn\">still an overdraft</text></svg>",
      "cap": "Overdrafts live to the left of zero"
    },
    {
      "move": "Work backwards to check",
      "how": "From your answer, apply the rules of the other book. You must land on the balance you were given.",
      "eg": "From a pass book answer of ₹55,170, reverse every item; you must reach the cash book balance of ₹47,250.",
      "fig": "<svg viewBox=\"0 0 280 110\"><rect x=\"10\" y=\"34\" width=\"100\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"10\" y=\"34\" width=\"100\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"60\" y=\"53\" text-anchor=\"middle\" class=\"tn\">Cash book</text><text x=\"60\" y=\"67\" text-anchor=\"middle\" class=\"tn\">47,250</text><rect x=\"170\" y=\"34\" width=\"100\" height=\"44\" rx=\"6\" class=\"fg\"/><rect x=\"170\" y=\"34\" width=\"100\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"220\" y=\"53\" text-anchor=\"middle\" class=\"tn\">Pass book</text><text x=\"220\" y=\"67\" text-anchor=\"middle\" class=\"tg\">55,170</text><path d=\"M110 46Q140 20 168 46\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M170 68Q140 94 112 68\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"18\" text-anchor=\"middle\" class=\"to\">add, deduct</text><text x=\"140\" y=\"104\" text-anchor=\"middle\" class=\"ts\">reverse every item</text></svg>",
      "cap": "There and back: the check must land on the given balance"
    }
  ],
  "checks": [
    "An item that is in both books by the BRS date is never a reconciling item.",
    "The answer names the book and says favourable or overdraft; a negative result is an overdraft.",
    "Starting from the pass book, every add from the cash book becomes deduct, and the reverse.",
    "A wrong amount counts the difference only; a wrong side counts twice the amount."
  ],
  "life": {
    "examples": [
      {
        "title": "Cheque issued but not yet presented",
        "q": "On 31 March the cash book shows a bank balance of ₹20,000. A cheque of ₹5,000 issued on 30 March is presented to the bank on 2 April. Find the balance as per the pass book on 31 March.",
        "life": "When you pay a shop by cheque, the money leaves your bank account only after the shop deposits the cheque and the bank clears it, which can be days after you wrote it. Your own record drops on the day you write it.",
        "solve": "The real thing says: on 31 March the money is still in the bank, so the bank shows more. Prove it: the cash book has deducted ₹5,000 but the pass book has not, so the pass book is higher. Balance as per pass book = 20,000 + 5,000 = ₹25,000.",
        "cap": "The cheque leaves your record at once and the bank account later",
        "fig": "<svg viewBox=\"0 0 300 132\"><line x1=\"14\" y1=\"60\" x2=\"286\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"58\" y1=\"54\" x2=\"58\" y2=\"66\" class=\"k\"/><line x1=\"150\" y1=\"50\" x2=\"150\" y2=\"70\" class=\"a w3\"/><line x1=\"242\" y1=\"54\" x2=\"242\" y2=\"66\" class=\"k\"/><text x=\"58\" y=\"44\" text-anchor=\"middle\" class=\"tn\">Mar 30</text><text x=\"150\" y=\"40\" text-anchor=\"middle\" class=\"to\">Mar 31</text><text x=\"242\" y=\"44\" text-anchor=\"middle\" class=\"tn\">Apr 2</text><text x=\"58\" y=\"84\" text-anchor=\"middle\" class=\"ts\">cheque written</text><text x=\"58\" y=\"98\" text-anchor=\"middle\" class=\"ts\">cash book − 5,000</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"ts\">cash book 20,000</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"to\">pass book 25,000</text><text x=\"242\" y=\"84\" text-anchor=\"middle\" class=\"ts\">bank pays</text><text x=\"242\" y=\"98\" text-anchor=\"middle\" class=\"ts\">pass book − 5,000</text></svg>"
      },
      {
        "title": "Charges taken by the bank",
        "q": "The cash book shows a bank balance of ₹15,000. The pass book shows a debit card fee of ₹236 that is not in the cash book. Find the balance as per the pass book.",
        "life": "Banks take small charges, such as a yearly debit card fee or SMS alert charges, straight from the account. The customer first sees them in the statement or the banking app.",
        "solve": "The real thing says: the bank account has less than your own record. Prove it: the fee is a debit in the pass book only, so the pass book is lower. Balance as per pass book = 15,000 − 236 = ₹14,764. Then enter the fee in the cash book.",
        "cap": "A statement line the business did not write: a debit by the bank",
        "fig": "<svg viewBox=\"0 0 300 122\"><rect x=\"6\" y=\"8\" width=\"286\" height=\"66\" class=\"fw\"/><rect x=\"6\" y=\"8\" width=\"286\" height=\"22\" class=\"fn\"/><text x=\"68\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Bank statement</text><text x=\"175\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Withdrawal</text><text x=\"256\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Balance</text><text x=\"10\" y=\"45\" text-anchor=\"start\" class=\"ts\">Debit card annual fee</text><text x=\"216\" y=\"45\" text-anchor=\"end\" class=\"tr\">236</text><text x=\"10\" y=\"67\" text-anchor=\"start\" class=\"ts\">Closing balance</text><text x=\"288\" y=\"67\" text-anchor=\"end\" class=\"tn\">14,764</text><rect x=\"6\" y=\"8\" width=\"286\" height=\"66\" class=\"k1\"/><line x1=\"6\" y1=\"30\" x2=\"292\" y2=\"30\" class=\"m\"/><line x1=\"6\" y1=\"52\" x2=\"292\" y2=\"52\" class=\"m\"/><line x1=\"130\" y1=\"8\" x2=\"130\" y2=\"74\" class=\"m\"/><line x1=\"220\" y1=\"8\" x2=\"220\" y2=\"74\" class=\"m\"/><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"ts\">Cash book still shows ₹15,000</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"tn\">pass book lower: deduct ₹236</text></svg>"
      },
      {
        "title": "A customer pays straight into the bank",
        "q": "The cash book shows a bank balance of ₹8,000. A customer paid ₹3,500 directly into the bank account by UPI, and it is not yet in the cash book. Find the balance as per the pass book.",
        "life": "When a customer pays a shop by UPI, the money reaches the shop's bank account within seconds, often before the shopkeeper writes it in the books.",
        "solve": "The real thing says: the bank already has the money. Prove it: a credit by the bank only makes the pass book higher. Balance as per pass book = 8,000 + 3,500 = ₹11,500. Then record it in the cash book: debit bank, credit the customer.",
        "cap": "The money is in the bank before it is in the books",
        "fig": "<svg viewBox=\"0 0 300 128\"><rect x=\"14\" y=\"14\" width=\"56\" height=\"90\" rx=\"10\" class=\"fn\"/><rect x=\"14\" y=\"14\" width=\"56\" height=\"90\" rx=\"10\" class=\"k1\"/><rect x=\"22\" y=\"28\" width=\"40\" height=\"56\" rx=\"3\" class=\"fw\"/><rect x=\"22\" y=\"28\" width=\"40\" height=\"56\" rx=\"3\" class=\"k1\"/><text x=\"42\" y=\"52\" text-anchor=\"middle\" class=\"tn\">UPI</text><text x=\"42\" y=\"70\" text-anchor=\"middle\" class=\"ts\">3,500</text><text x=\"42\" y=\"120\" text-anchor=\"middle\" class=\"ts\">customer</text><line x1=\"72\" y1=\"58\" x2=\"120\" y2=\"58\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"122\" y=\"36\" width=\"76\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"122\" y=\"36\" width=\"76\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"160\" y=\"55\" text-anchor=\"middle\" class=\"tn\">Bank</text><text x=\"160\" y=\"69\" text-anchor=\"middle\" class=\"tg\">+3,500</text><rect x=\"214\" y=\"36\" width=\"80\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"214\" y=\"36\" width=\"80\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"254\" y=\"55\" text-anchor=\"middle\" class=\"tn\">Cash book</text><text x=\"254\" y=\"69\" text-anchor=\"middle\" class=\"tr\">not yet</text><text x=\"240\" y=\"102\" text-anchor=\"middle\" class=\"ts\">pass book higher:</text><text x=\"240\" y=\"118\" text-anchor=\"middle\" class=\"to\">add ₹3,500</text></svg>"
      }
    ]
  }
};
