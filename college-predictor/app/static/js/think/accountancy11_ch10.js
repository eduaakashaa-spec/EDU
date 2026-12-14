/* Accountancy Studio (Class 11), Chapter 10 Incomplete Records: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "accountancy11",
  "id": "ch10",
  "model": {
    "name": "Two dates, two capitals, undo the owner",
    "idea": "With incomplete records there is no trial balance, so profit is found from the growth in capital. List the business assets and liabilities on two dates, find each capital as the balancing figure, undo what the owner took out or put in, and check the answer with the capital equation.",
    "steps": [
      {
        "k": "Business or private?",
        "ask": "Does this asset or debt belong to the business?",
        "tip": "Business entity concept: leave out the owner's house and private savings; a loan taken for the business stays in."
      },
      {
        "k": "Opening statement of affairs",
        "ask": "What is the capital on the first date?",
        "tip": "Capital = Assets − Liabilities. If liabilities are more, the difference is a deficiency, shown on the assets side."
      },
      {
        "k": "Closing statement, with adjustments",
        "ask": "Have depreciation, provisions, outstanding and prepaid items been put in the closing statement?",
        "tip": "Adjust assets and liabilities on the closing date, so the adjustments flow into closing capital."
      },
      {
        "k": "Undo the owner",
        "ask": "Did the owner take anything out or put anything in during the year?",
        "tip": "Add back drawings (cash and goods). Take out additional capital (cash or assets brought in)."
      },
      {
        "k": "Profit, then interest on capital",
        "ask": "Is interest on capital to be allowed?",
        "tip": "Profit = Closing capital + Drawings − Additional capital − Opening capital; then deduct interest on capital to get net profit."
      },
      {
        "k": "Check the equation",
        "ask": "Does Opening capital + Additional capital + Profit − Drawings give the closing capital?",
        "tip": "The same equation finds any one missing figure out of the five."
      }
    ],
    "cues": [
      [
        "capital not given, only assets and liabilities",
        "statement of affairs: capital is the balancing figure"
      ],
      [
        "liabilities are more than assets",
        "a deficiency (negative capital), shown on the assets side"
      ],
      [
        "the owner withdrew a fixed amount every month",
        "drawings = monthly amount × number of months; add them back"
      ],
      [
        "the owner brought a computer or a vehicle into the business",
        "additional capital at its value, and an asset in the closing statement"
      ],
      [
        "depreciation, provision or outstanding expense at the year end",
        "adjust the closing statement of affairs, not the opening one"
      ],
      [
        "opening capital or drawings is the unknown",
        "rearrange: Opening + Additional + Profit − Drawings = Closing"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"6\" y=\"10\" width=\"136\" height=\"48\" rx=\"7\" class=\"fn\"/><rect x=\"6\" y=\"10\" width=\"136\" height=\"48\" rx=\"7\" class=\"k1\"/><text x=\"74\" y=\"31\" text-anchor=\"middle\" class=\"tn\">1 April</text><text x=\"74\" y=\"46\" text-anchor=\"middle\" class=\"ts\">assets − liabilities</text><rect x=\"158\" y=\"10\" width=\"136\" height=\"48\" rx=\"7\" class=\"fn\"/><rect x=\"158\" y=\"10\" width=\"136\" height=\"48\" rx=\"7\" class=\"k1\"/><text x=\"226\" y=\"31\" text-anchor=\"middle\" class=\"tn\">31 March</text><text x=\"226\" y=\"46\" text-anchor=\"middle\" class=\"ts\">assets − liabilities</text><line x1=\"74\" y1=\"60\" x2=\"74\" y2=\"82\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"226\" y1=\"60\" x2=\"226\" y2=\"82\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"14\" y=\"84\" width=\"120\" height=\"30\" rx=\"7\" class=\"fs\"/><rect x=\"14\" y=\"84\" width=\"120\" height=\"30\" rx=\"7\" class=\"k1\"/><text x=\"74\" y=\"103.5\" text-anchor=\"middle\" class=\"tn\">opening capital</text><rect x=\"166\" y=\"84\" width=\"120\" height=\"30\" rx=\"7\" class=\"fs\"/><rect x=\"166\" y=\"84\" width=\"120\" height=\"30\" rx=\"7\" class=\"k1\"/><text x=\"226\" y=\"103.5\" text-anchor=\"middle\" class=\"tn\">closing capital</text><line x1=\"74\" y1=\"116\" x2=\"140\" y2=\"138\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"226\" y1=\"116\" x2=\"160\" y2=\"138\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"20\" y=\"140\" width=\"260\" height=\"40\" rx=\"7\" class=\"fo\"/><rect x=\"20\" y=\"140\" width=\"260\" height=\"40\" rx=\"7\" class=\"a\"/><text x=\"150\" y=\"157\" text-anchor=\"middle\" class=\"to\">closing + drawings − additional</text><text x=\"150\" y=\"173\" text-anchor=\"middle\" class=\"to\">− opening = profit</text></svg>",
    "cap": "Two capitals, then undo what the owner did"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why can a trial balance not be prepared from incomplete records, even if the cash book is kept perfectly?",
      "hint": "A trial balance lists the balance of every ledger account. Which kinds of accounts are usually missing in incomplete records?",
      "answer": "A trial balance needs the balance of every account in the ledger, so that total debits can be compared with total credits. Incomplete records usually keep only the cash book and the personal accounts of debtors and creditors. The real accounts (assets) and nominal accounts (expenses and incomes) are missing, so many debit and credit balances are simply not there. Without all the balances, the two sides cannot be listed and compared.",
      "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"30\" y=\"8\" width=\"240\" height=\"17\" class=\"fn\"/><rect x=\"30\" y=\"8\" width=\"240\" height=\"119\" class=\"k1\"/><text x=\"34\" y=\"20\" text-anchor=\"start\" class=\"tn\">Account</text><text x=\"34\" y=\"37\" text-anchor=\"start\" class=\"ts\">Cash</text><text x=\"34\" y=\"54\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"34\" y=\"71\" text-anchor=\"start\" class=\"ts\">Creditors</text><text x=\"34\" y=\"88\" text-anchor=\"start\" class=\"ts\">Furniture</text><text x=\"34\" y=\"105\" text-anchor=\"start\" class=\"ts\">Rent</text><text x=\"34\" y=\"122\" text-anchor=\"start\" class=\"ts\">Sales</text><line x1=\"160\" y1=\"8\" x2=\"160\" y2=\"127\" class=\"m\"/><text x=\"206\" y=\"20\" text-anchor=\"end\" class=\"tn\">Dr</text><text x=\"206\" y=\"37\" text-anchor=\"end\" class=\"ts\">6,000</text><text x=\"206\" y=\"54\" text-anchor=\"end\" class=\"ts\">36,000</text><text x=\"206\" y=\"88\" text-anchor=\"end\" class=\"to\">?</text><text x=\"206\" y=\"105\" text-anchor=\"end\" class=\"to\">?</text><line x1=\"210\" y1=\"8\" x2=\"210\" y2=\"127\" class=\"m\"/><text x=\"266\" y=\"20\" text-anchor=\"end\" class=\"tn\">Cr</text><text x=\"266\" y=\"71\" text-anchor=\"end\" class=\"ts\">28,000</text><text x=\"266\" y=\"122\" text-anchor=\"end\" class=\"to\">?</text><line x1=\"30\" y1=\"25\" x2=\"270\" y2=\"25\" class=\"k1\"/><line x1=\"30\" y1=\"42\" x2=\"270\" y2=\"42\" class=\"m\"/><line x1=\"30\" y1=\"59\" x2=\"270\" y2=\"59\" class=\"m\"/><line x1=\"30\" y1=\"76\" x2=\"270\" y2=\"76\" class=\"m\"/><line x1=\"30\" y1=\"93\" x2=\"270\" y2=\"93\" class=\"m\"/><line x1=\"30\" y1=\"110\" x2=\"270\" y2=\"110\" class=\"m\"/><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"t\">Can both sides be totalled?</text></svg>",
      "cap": "Many balances are simply not in the books"
    },
    {
      "type": "flaw",
      "q": "Capital was ₹1,50,000 on 1 April 2025 and ₹1,90,000 on 31 March 2026. The owner withdrew ₹3,000 a month and brought in additional capital of ₹20,000. A student says the profit is 1,90,000 − 1,50,000 = ₹40,000. Where is the flaw?",
      "hint": "Capital changed for three reasons, not one. Which of them is profit, and which are the owner's own moves?",
      "answer": "The growth in capital is not all profit. Drawings of 3,000 × 12 = ₹36,000 took capital out, so they must be added back; the additional capital of ₹20,000 raised capital without any profit, so it must be taken out. Profit = 1,90,000 + 36,000 − 20,000 − 1,50,000 = ₹56,000, not ₹40,000.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"125\" x2=\"280\" y2=\"125\" class=\"k1\"/><rect x=\"70\" y=\"50\" width=\"50\" height=\"75\" class=\"fn\"/><rect x=\"70\" y=\"50\" width=\"50\" height=\"75\" class=\"k1\"/><text x=\"95\" y=\"42\" text-anchor=\"middle\" class=\"tn\">1,50,000</text><text x=\"95\" y=\"142\" text-anchor=\"middle\" class=\"ts\">1 April</text><rect x=\"180\" y=\"30\" width=\"50\" height=\"95\" class=\"fn\"/><rect x=\"180\" y=\"30\" width=\"50\" height=\"95\" class=\"k1\"/><text x=\"205\" y=\"22\" text-anchor=\"middle\" class=\"tn\">1,90,000</text><text x=\"205\" y=\"142\" text-anchor=\"middle\" class=\"ts\">31 March</text><line x1=\"120\" y1=\"50\" x2=\"180\" y2=\"50\" class=\"m d\"/><rect x=\"180\" y=\"30\" width=\"50\" height=\"20\" class=\"fo\"/><rect x=\"180\" y=\"30\" width=\"50\" height=\"20\" class=\"a\"/><text x=\"262\" y=\"40\" text-anchor=\"middle\" class=\"to\">40,000</text><text x=\"262\" y=\"56\" text-anchor=\"middle\" class=\"to\">profit?</text></svg>",
      "cap": "Is all of the growth in capital profit?"
    },
    {
      "type": "compare",
      "q": "A statement of affairs and a balance sheet look the same. Compare them on what they are prepared from, how capital is found, and how far they can be trusted.",
      "hint": "Ask where each figure comes from in each statement. Is there a ledger and a trial balance behind it?",
      "answer": "A balance sheet is prepared from ledger balances checked by a trial balance under double entry; its capital comes from the capital account, and it is reliable. A statement of affairs is prepared from incomplete records, lists, a stock count and estimates; its capital is just the balancing figure, and items can be left out without anyone noticing, so it is less reliable. Both list assets and liabilities on a date, but the balance sheet shows the financial position while the statement of affairs mainly finds capital.",
      "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"76\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Balance sheet</text><rect x=\"8\" y=\"24\" width=\"136\" height=\"80\" class=\"fw\"/><rect x=\"8\" y=\"24\" width=\"136\" height=\"80\" class=\"k1\"/><line x1=\"76\" y1=\"24\" x2=\"76\" y2=\"104\" class=\"k1\"/><line x1=\"8\" y1=\"40\" x2=\"144\" y2=\"40\" class=\"k1\"/><text x=\"42\" y=\"36\" text-anchor=\"middle\" class=\"ts\">Liabilities</text><text x=\"110\" y=\"36\" text-anchor=\"middle\" class=\"ts\">Assets</text><text x=\"42\" y=\"60\" text-anchor=\"middle\" class=\"ts\">Capital</text><text x=\"110\" y=\"60\" text-anchor=\"middle\" class=\"ts\">Cash</text><text x=\"110\" y=\"78\" text-anchor=\"middle\" class=\"ts\">Stock</text><text x=\"224\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Statement of affairs</text><rect x=\"156\" y=\"24\" width=\"136\" height=\"80\" class=\"fw\"/><rect x=\"156\" y=\"24\" width=\"136\" height=\"80\" class=\"k1\"/><line x1=\"224\" y1=\"24\" x2=\"224\" y2=\"104\" class=\"k1\"/><line x1=\"156\" y1=\"40\" x2=\"292\" y2=\"40\" class=\"k1\"/><text x=\"190\" y=\"36\" text-anchor=\"middle\" class=\"ts\">Liabilities</text><text x=\"258\" y=\"36\" text-anchor=\"middle\" class=\"ts\">Assets</text><text x=\"190\" y=\"60\" text-anchor=\"middle\" class=\"ts\">Capital</text><text x=\"258\" y=\"60\" text-anchor=\"middle\" class=\"ts\">Cash</text><text x=\"258\" y=\"78\" text-anchor=\"middle\" class=\"ts\">Stock</text><text x=\"76\" y=\"126\" text-anchor=\"middle\" class=\"to\">from ... ?</text><text x=\"224\" y=\"126\" text-anchor=\"middle\" class=\"to\">from ... ?</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"ts\">Where does each figure come from?</text></svg>",
      "cap": "Same face: what stands behind each one?"
    },
    {
      "type": "whatif",
      "q": "What if, instead of cash, the owner brings a personal computer worth ₹25,000 into the business during the year? How does this change the closing statement of affairs and the profit?",
      "hint": "Follow the computer twice: once as an asset on 31 March, once as something the owner put in.",
      "answer": "The computer is now a business asset, so the closing statement shows ₹25,000 more assets and closing capital is ₹25,000 higher. But it is also additional capital of ₹25,000, which is taken out in the statement of profit or loss. The two effects cancel, so the profit is unchanged, which is right: bringing in a computer is not earning a profit.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"14\" y=\"50\" width=\"80\" height=\"56\" rx=\"3\" class=\"fn\"/><rect x=\"14\" y=\"50\" width=\"80\" height=\"56\" rx=\"3\" class=\"k\"/><polygon points=\"8,50 54,24 100,50\" class=\"k\"/><text x=\"54\" y=\"86\" text-anchor=\"middle\" class=\"tn\">owner</text><rect x=\"206\" y=\"50\" width=\"86\" height=\"56\" rx=\"3\" class=\"fs\"/><rect x=\"206\" y=\"50\" width=\"86\" height=\"56\" rx=\"3\" class=\"k\"/><text x=\"249\" y=\"86\" text-anchor=\"middle\" class=\"tn\">business</text><rect x=\"124\" y=\"30\" width=\"50\" height=\"34\" rx=\"3\" class=\"fw\"/><rect x=\"124\" y=\"30\" width=\"50\" height=\"34\" rx=\"3\" class=\"k1\"/><line x1=\"149\" y1=\"64\" x2=\"149\" y2=\"72\" class=\"k1\"/><line x1=\"137\" y1=\"72\" x2=\"161\" y2=\"72\" class=\"k1\"/><text x=\"149\" y=\"92\" text-anchor=\"middle\" class=\"tn\">₹25,000</text><line x1=\"100\" y1=\"78\" x2=\"200\" y2=\"78\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"t\">Closing statement? Profit?</text></svg>",
      "cap": "The owner’s computer moves into the business"
    },
    {
      "type": "predict",
      "q": "The accountant forgets to deduct depreciation of ₹5,000 on furniture in the closing statement of affairs. Predict the effect on closing capital and on the profit.",
      "hint": "Where does furniture appear, and what is capital the balancing figure of?",
      "answer": "Furniture is shown ₹5,000 too high, so total assets are ₹5,000 too high, and closing capital (assets minus liabilities) is ₹5,000 too high. Profit is found from closing capital, so the profit is also overstated by ₹5,000. Opening capital, drawings and additional capital are not affected.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"40\" y=\"10\" width=\"220\" height=\"18\" class=\"fn\"/><rect x=\"40\" y=\"10\" width=\"220\" height=\"90\" class=\"k1\"/><text x=\"44\" y=\"23\" text-anchor=\"start\" class=\"tn\">Closing assets</text><text x=\"44\" y=\"41\" text-anchor=\"start\" class=\"ts\">Cash and bank</text><text x=\"44\" y=\"59\" text-anchor=\"start\" class=\"ts\">Stock</text><text x=\"44\" y=\"77\" text-anchor=\"start\" class=\"to\">Furniture</text><text x=\"44\" y=\"95\" text-anchor=\"start\" class=\"ts\">Debtors</text><line x1=\"170\" y1=\"10\" x2=\"170\" y2=\"100\" class=\"m\"/><text x=\"256\" y=\"23\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"256\" y=\"41\" text-anchor=\"end\" class=\"ts\">40,000</text><text x=\"256\" y=\"59\" text-anchor=\"end\" class=\"ts\">52,000</text><text x=\"256\" y=\"77\" text-anchor=\"end\" class=\"to\">20,000</text><text x=\"256\" y=\"95\" text-anchor=\"end\" class=\"ts\">48,000</text><line x1=\"40\" y1=\"28\" x2=\"260\" y2=\"28\" class=\"k1\"/><line x1=\"40\" y1=\"46\" x2=\"260\" y2=\"46\" class=\"m\"/><line x1=\"40\" y1=\"64\" x2=\"260\" y2=\"64\" class=\"m\"/><line x1=\"40\" y1=\"82\" x2=\"260\" y2=\"82\" class=\"m\"/><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"tr\">Depreciation of 5,000 not deducted</text></svg>",
      "cap": "One adjustment left out of the closing statement"
    },
    {
      "type": "why",
      "q": "Why are the owner's private house and private savings account left out of the statement of affairs, even though the owner could use them to pay the business's debts?",
      "hint": "Which accounting concept separates the owner from the business?",
      "answer": "By the business entity concept, the business is treated as separate from its owner, and the statement of affairs shows the capital of the business, not the owner's total wealth. Private assets and private debts are not used in the business, so including them would give a false business capital and a false profit. Only assets used in the business and debts taken for it are listed.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"10\" y=\"52\" width=\"74\" height=\"50\" rx=\"3\" class=\"fn\"/><rect x=\"10\" y=\"52\" width=\"74\" height=\"50\" rx=\"3\" class=\"k\"/><polygon points=\"4,52 47,24 90,52\" class=\"k\"/><text x=\"47\" y=\"84\" text-anchor=\"middle\" class=\"tn\">house</text><rect x=\"112\" y=\"40\" width=\"76\" height=\"62\" rx=\"6\" class=\"fw\"/><rect x=\"112\" y=\"40\" width=\"76\" height=\"62\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"66\" text-anchor=\"middle\" class=\"ts\">private</text><text x=\"150\" y=\"82\" text-anchor=\"middle\" class=\"ts\">savings</text><rect x=\"216\" y=\"46\" width=\"76\" height=\"56\" rx=\"3\" class=\"fs\"/><rect x=\"216\" y=\"46\" width=\"76\" height=\"56\" rx=\"3\" class=\"k\"/><rect x=\"216\" y=\"36\" width=\"76\" height=\"12\" class=\"fo\"/><rect x=\"216\" y=\"36\" width=\"76\" height=\"12\" class=\"a\"/><text x=\"254\" y=\"80\" text-anchor=\"middle\" class=\"tn\">shop</text><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"t\">Into the statement of affairs, or not?</text></svg>",
      "cap": "Which of the owner’s things belong to the business?"
    },
    {
      "type": "real",
      "q": "A shop that keeps only a cash diary asks a bank for a loan. Why might the bank hesitate, and what could the shop do about it?",
      "hint": "What does a bank need to see before it lends? Can incomplete records show a reliable profit and position?",
      "answer": "The bank wants to know whether the shop earns enough to repay and what it owns and owes. With incomplete records there is no trial balance, so errors are not checked, the profit is only an estimate from the change in capital, and assets may be listed from memory or estimates. The figures are hard to verify, so the bank may refuse or ask for more security. The shop could start keeping full double entry books, or have proper accounts prepared, so that its profit and position can be shown and checked."
    },
    {
      "type": "predict",
      "q": "On 1 April 2025 a business had assets of ₹50,000 and liabilities of ₹60,000. On 31 March 2026 its capital was ₹10,000. There were no drawings and no additional capital. Predict: profit or loss, and how much?",
      "hint": "First find the opening capital. Can it be negative? Then the profit is the growth from that figure, not from zero.",
      "answer": "Opening capital = 50,000 − 60,000 = −₹10,000, a deficiency of ₹10,000. Capital grew from −10,000 to +10,000, so the business made a profit of 10,000 − (−10,000) = ₹20,000. Taking the opening capital as zero would wrongly give ₹10,000.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"120\" x2=\"280\" y2=\"120\" class=\"k1\"/><rect x=\"60\" y=\"54\" width=\"44\" height=\"66\" class=\"fn\"/><rect x=\"60\" y=\"54\" width=\"44\" height=\"66\" class=\"k1\"/><text x=\"82\" y=\"46\" text-anchor=\"middle\" class=\"tn\">50,000</text><text x=\"82\" y=\"136\" text-anchor=\"middle\" class=\"ts\">assets</text><rect x=\"124\" y=\"41\" width=\"44\" height=\"79\" class=\"fo\"/><rect x=\"124\" y=\"41\" width=\"44\" height=\"79\" class=\"a\"/><text x=\"146\" y=\"33\" text-anchor=\"middle\" class=\"to\">60,000</text><text x=\"146\" y=\"136\" text-anchor=\"middle\" class=\"ts\">liabilities</text><text x=\"240\" y=\"66\" text-anchor=\"middle\" class=\"ts\">a year later:</text><text x=\"240\" y=\"86\" text-anchor=\"middle\" class=\"tn\">capital 10,000</text><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">1 April 2025</text></svg>",
      "cap": "On 1 April the business owed more than it owned"
    }
  ],
  "worked": [
    {
      "title": "Profit by the statement of affairs method",
      "level": "Board 6 marks",
      "q": "Lakshmi Stores keeps incomplete records. On 1 April 2025: cash ₹6,000; bank ₹24,000; debtors ₹36,000; stock ₹44,000; furniture ₹20,000; creditors ₹28,000; bills payable ₹7,000. On 31 March 2026: cash ₹9,000; bank ₹31,000; debtors ₹50,000; stock ₹52,000; furniture ₹20,000; computer bought on 1 October 2025 ₹30,000; creditors ₹33,000; outstanding salary ₹3,000; prepaid insurance ₹1,000. The owner withdrew ₹2,500 a month and brought in additional capital of ₹10,000 on 1 October 2025. Depreciate furniture at 10% p.a. and the computer at 20% p.a.; create a provision for doubtful debts of 4% on debtors; allow interest on capital at 6% p.a. Find the net profit.",
      "hard": "Two statements to draw, five adjustments to place in the right one, the computer has been held only for six months, and interest on capital comes after the profit.",
      "steps": [
        {
          "move": "Read",
          "think": "No trial balance, so I need two capitals. All the depreciation and the provision are year-end adjustments, so they go into the closing statement only. Interest on capital is not an asset or liability, so it waits for the statement of profit or loss.",
          "write": "Plan: opening statement → closing statement with adjustments → statement of profit or loss → less interest on capital."
        },
        {
          "move": "Do",
          "think": "Opening statement of affairs.",
          "write": "Assets = 6,000 + 24,000 + 36,000 + 44,000 + 20,000 = ₹1,30,000. Liabilities = 28,000 + 7,000 = ₹35,000. Opening capital = ₹95,000"
        },
        {
          "move": "Do",
          "think": "Closing adjustments. Furniture was held all year. The computer was bought on 1 October, so only 6 months of depreciation. The provision is 4% of debtors.",
          "write": "Furniture 20,000 − 2,000 = 18,000. Computer 30,000 − 30,000 × 20% × 6 ÷ 12 = 30,000 − 3,000 = 27,000. Debtors 50,000 − 2,000 = 48,000",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"19\" class=\"fn\"/><rect x=\"4\" y=\"4\" width=\"292\" height=\"76\" class=\"k1\"/><text x=\"8\" y=\"18\" text-anchor=\"start\" class=\"tn\">Asset</text><text x=\"8\" y=\"37\" text-anchor=\"start\" class=\"ts\">Furniture</text><text x=\"8\" y=\"56\" text-anchor=\"start\" class=\"ts\">Computer</text><text x=\"8\" y=\"75\" text-anchor=\"start\" class=\"ts\">Debtors</text><line x1=\"104\" y1=\"4\" x2=\"104\" y2=\"80\" class=\"m\"/><text x=\"162\" y=\"18\" text-anchor=\"end\" class=\"tn\">Before</text><text x=\"162\" y=\"37\" text-anchor=\"end\" class=\"ts\">20,000</text><text x=\"162\" y=\"56\" text-anchor=\"end\" class=\"ts\">30,000</text><text x=\"162\" y=\"75\" text-anchor=\"end\" class=\"ts\">50,000</text><line x1=\"166\" y1=\"4\" x2=\"166\" y2=\"80\" class=\"m\"/><text x=\"230\" y=\"18\" text-anchor=\"end\" class=\"tn\">Less</text><text x=\"230\" y=\"37\" text-anchor=\"end\" class=\"ts\">2,000</text><text x=\"230\" y=\"56\" text-anchor=\"end\" class=\"ts\">3,000</text><text x=\"230\" y=\"75\" text-anchor=\"end\" class=\"ts\">2,000</text><line x1=\"234\" y1=\"4\" x2=\"234\" y2=\"80\" class=\"m\"/><text x=\"292\" y=\"18\" text-anchor=\"end\" class=\"tn\">After</text><text x=\"292\" y=\"37\" text-anchor=\"end\" class=\"tg\">18,000</text><text x=\"292\" y=\"56\" text-anchor=\"end\" class=\"tg\">27,000</text><text x=\"292\" y=\"75\" text-anchor=\"end\" class=\"tg\">48,000</text><line x1=\"4\" y1=\"23\" x2=\"296\" y2=\"23\" class=\"k1\"/><line x1=\"4\" y1=\"42\" x2=\"296\" y2=\"42\" class=\"m\"/><line x1=\"4\" y1=\"61\" x2=\"296\" y2=\"61\" class=\"m\"/><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"to\">computer: 20% for 6 months only</text></svg>",
          "cap": "Year-end adjustments change only the closing figures"
        },
        {
          "move": "Do",
          "think": "Closing statement: add up the adjusted assets, including prepaid insurance, and the liabilities, including outstanding salary.",
          "write": "Assets = 9,000 + 31,000 + 48,000 + 52,000 + 18,000 + 27,000 + 1,000 = ₹1,86,000. Liabilities = 33,000 + 3,000 = ₹36,000. Closing capital = ₹1,50,000",
          "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"18\" class=\"fn\"/><text x=\"8\" y=\"17\" text-anchor=\"start\" class=\"tn\">Liabilities</text><text x=\"154\" y=\"17\" text-anchor=\"start\" class=\"tn\">Assets</text><text x=\"146\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"292\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"ts\">Creditors</text><text x=\"146\" y=\"34\" text-anchor=\"end\" class=\"ts\">33,000</text><text x=\"8\" y=\"49\" text-anchor=\"start\" class=\"ts\">Salary due</text><text x=\"146\" y=\"49\" text-anchor=\"end\" class=\"ts\">3,000</text><text x=\"8\" y=\"64\" text-anchor=\"start\" class=\"tn\">Capital</text><text x=\"146\" y=\"64\" text-anchor=\"end\" class=\"to\">1,50,000</text><text x=\"154\" y=\"34\" text-anchor=\"start\" class=\"ts\">Cash</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"ts\">9,000</text><text x=\"154\" y=\"49\" text-anchor=\"start\" class=\"ts\">Bank</text><text x=\"292\" y=\"49\" text-anchor=\"end\" class=\"ts\">31,000</text><text x=\"154\" y=\"64\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"292\" y=\"64\" text-anchor=\"end\" class=\"ts\">48,000</text><text x=\"154\" y=\"79\" text-anchor=\"start\" class=\"ts\">Stock</text><text x=\"292\" y=\"79\" text-anchor=\"end\" class=\"ts\">52,000</text><text x=\"154\" y=\"94\" text-anchor=\"start\" class=\"ts\">Furniture</text><text x=\"292\" y=\"94\" text-anchor=\"end\" class=\"ts\">18,000</text><text x=\"154\" y=\"109\" text-anchor=\"start\" class=\"ts\">Computer</text><text x=\"292\" y=\"109\" text-anchor=\"end\" class=\"ts\">27,000</text><text x=\"154\" y=\"124\" text-anchor=\"start\" class=\"ts\">Prepaid ins.</text><text x=\"292\" y=\"124\" text-anchor=\"end\" class=\"ts\">1,000</text><rect x=\"4\" y=\"131\" width=\"292\" height=\"19\" class=\"fs\"/><text x=\"8\" y=\"145\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"146\" y=\"145\" text-anchor=\"end\" class=\"tn\">1,86,000</text><text x=\"154\" y=\"145\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"292\" y=\"145\" text-anchor=\"end\" class=\"tn\">1,86,000</text><rect x=\"4\" y=\"4\" width=\"292\" height=\"146\" class=\"k1\"/><line x1=\"150\" y1=\"4\" x2=\"150\" y2=\"150\" class=\"k1\"/><line x1=\"4\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k1\"/><line x1=\"4\" y1=\"131\" x2=\"296\" y2=\"131\" class=\"k1\"/></svg>",
          "cap": "Closing statement of affairs: capital balances at ₹1,50,000"
        },
        {
          "move": "Reason",
          "think": "Undo the owner. Drawings 2,500 × 12 = 30,000 lowered capital without a loss, so add them back. The 10,000 brought in raised capital without a profit, so take it out.",
          "write": "Profit before interest = 1,50,000 + 30,000 − 10,000 − 95,000 = ₹75,000"
        },
        {
          "move": "Do",
          "think": "Interest on capital: 6% on the opening capital for 12 months, and on the additional capital for 6 months only.",
          "write": "Interest = 95,000 × 6% + 10,000 × 6% × 6 ÷ 12 = 5,700 + 300 = ₹6,000. Net profit = 75,000 − 6,000 = ₹69,000",
          "fig": "<svg viewBox=\"0 0 300 175\"><text x=\"20\" y=\"22\" text-anchor=\"start\" class=\"t\">Closing capital</text><text x=\"276\" y=\"22\" text-anchor=\"end\" class=\"t\">1,50,000</text><text x=\"20\" y=\"43\" text-anchor=\"start\" class=\"ts\">Add: Drawings</text><text x=\"276\" y=\"43\" text-anchor=\"end\" class=\"t\">30,000</text><text x=\"20\" y=\"64\" text-anchor=\"start\" class=\"ts\">Less: Additional capital</text><text x=\"276\" y=\"64\" text-anchor=\"end\" class=\"t\">10,000</text><text x=\"20\" y=\"85\" text-anchor=\"start\" class=\"ts\">Less: Opening capital</text><text x=\"276\" y=\"85\" text-anchor=\"end\" class=\"t\">95,000</text><text x=\"20\" y=\"114\" text-anchor=\"start\" class=\"tn\">Profit before interest</text><text x=\"276\" y=\"114\" text-anchor=\"end\" class=\"tn\">75,000</text><text x=\"20\" y=\"135\" text-anchor=\"start\" class=\"ts\">Less: Interest on capital</text><text x=\"276\" y=\"135\" text-anchor=\"end\" class=\"t\">6,000</text><text x=\"20\" y=\"164\" text-anchor=\"start\" class=\"tg\">Net profit</text><text x=\"276\" y=\"164\" text-anchor=\"end\" class=\"tg\">69,000</text><line x1=\"200\" y1=\"92\" x2=\"280\" y2=\"92\" class=\"k1\"/><line x1=\"200\" y1=\"142\" x2=\"280\" y2=\"142\" class=\"k1\"/><line x1=\"200\" y1=\"167\" x2=\"280\" y2=\"167\" class=\"g\"/></svg>",
          "cap": "Statement of profit or loss for 2025-26"
        },
        {
          "move": "Check",
          "think": "Run the capital equation forward: opening capital, plus additional capital, plus interest on capital, plus net profit, less drawings, should land on the closing capital.",
          "write": "95,000 + 10,000 + 6,000 + 69,000 − 30,000 = ₹1,50,000 ✓"
        }
      ],
      "answer": "Opening capital ₹95,000; closing capital ₹1,50,000; profit before interest on capital ₹75,000; interest on capital ₹6,000; net profit ₹69,000.",
      "carry": "Adjust values in the closing statement, undo the owner's moves in the statement of profit or loss, take interest on capital last, then check with the capital equation.",
      "fig": "<svg viewBox=\"0 0 300 205\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"16\" class=\"fn\"/><rect x=\"4\" y=\"4\" width=\"292\" height=\"176\" class=\"k1\"/><text x=\"8\" y=\"15\" text-anchor=\"start\" class=\"tn\">Item (₹)</text><text x=\"8\" y=\"31\" text-anchor=\"start\" class=\"ts\">Cash</text><text x=\"8\" y=\"47\" text-anchor=\"start\" class=\"ts\">Bank</text><text x=\"8\" y=\"63\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"8\" y=\"79\" text-anchor=\"start\" class=\"ts\">Stock</text><text x=\"8\" y=\"95\" text-anchor=\"start\" class=\"ts\">Furniture</text><text x=\"8\" y=\"111\" text-anchor=\"start\" class=\"ts\">Computer</text><text x=\"8\" y=\"127\" text-anchor=\"start\" class=\"ts\">Prepaid insurance</text><text x=\"8\" y=\"143\" text-anchor=\"start\" class=\"tn\">Creditors</text><text x=\"8\" y=\"159\" text-anchor=\"start\" class=\"tn\">Bills payable</text><text x=\"8\" y=\"175\" text-anchor=\"start\" class=\"tn\">Salary due</text><line x1=\"132\" y1=\"4\" x2=\"132\" y2=\"180\" class=\"m\"/><text x=\"208\" y=\"15\" text-anchor=\"end\" class=\"tn\">1 April</text><text x=\"208\" y=\"31\" text-anchor=\"end\" class=\"ts\">6,000</text><text x=\"208\" y=\"47\" text-anchor=\"end\" class=\"ts\">24,000</text><text x=\"208\" y=\"63\" text-anchor=\"end\" class=\"ts\">36,000</text><text x=\"208\" y=\"79\" text-anchor=\"end\" class=\"ts\">44,000</text><text x=\"208\" y=\"95\" text-anchor=\"end\" class=\"ts\">20,000</text><text x=\"208\" y=\"143\" text-anchor=\"end\" class=\"ts\">28,000</text><text x=\"208\" y=\"159\" text-anchor=\"end\" class=\"ts\">7,000</text><line x1=\"212\" y1=\"4\" x2=\"212\" y2=\"180\" class=\"m\"/><text x=\"292\" y=\"15\" text-anchor=\"end\" class=\"tn\">31 March</text><text x=\"292\" y=\"31\" text-anchor=\"end\" class=\"ts\">9,000</text><text x=\"292\" y=\"47\" text-anchor=\"end\" class=\"ts\">31,000</text><text x=\"292\" y=\"63\" text-anchor=\"end\" class=\"ts\">50,000</text><text x=\"292\" y=\"79\" text-anchor=\"end\" class=\"ts\">52,000</text><text x=\"292\" y=\"95\" text-anchor=\"end\" class=\"ts\">20,000</text><text x=\"292\" y=\"111\" text-anchor=\"end\" class=\"ts\">30,000</text><text x=\"292\" y=\"127\" text-anchor=\"end\" class=\"ts\">1,000</text><text x=\"292\" y=\"143\" text-anchor=\"end\" class=\"ts\">33,000</text><text x=\"292\" y=\"175\" text-anchor=\"end\" class=\"ts\">3,000</text><line x1=\"4\" y1=\"20\" x2=\"296\" y2=\"20\" class=\"k1\"/><line x1=\"4\" y1=\"36\" x2=\"296\" y2=\"36\" class=\"m\"/><line x1=\"4\" y1=\"52\" x2=\"296\" y2=\"52\" class=\"m\"/><line x1=\"4\" y1=\"68\" x2=\"296\" y2=\"68\" class=\"m\"/><line x1=\"4\" y1=\"84\" x2=\"296\" y2=\"84\" class=\"m\"/><line x1=\"4\" y1=\"100\" x2=\"296\" y2=\"100\" class=\"m\"/><line x1=\"4\" y1=\"116\" x2=\"296\" y2=\"116\" class=\"m\"/><line x1=\"4\" y1=\"132\" x2=\"296\" y2=\"132\" class=\"m\"/><line x1=\"4\" y1=\"148\" x2=\"296\" y2=\"148\" class=\"m\"/><line x1=\"4\" y1=\"164\" x2=\"296\" y2=\"164\" class=\"m\"/><text x=\"150\" y=\"198\" text-anchor=\"middle\" class=\"ts\">navy names are liabilities</text></svg>",
      "cap": "Lakshmi Stores: the two lists the owner can give"
    },
    {
      "title": "A deficiency at the start",
      "level": "Board 4 marks · HOTS",
      "q": "On 1 April 2025 a trader's business assets were ₹80,000 and business liabilities ₹95,000. On 31 March 2026 the assets were ₹1,40,000 and the liabilities ₹70,000. During the year the trader withdrew ₹1,500 a month in cash, took goods costing ₹2,000 for personal use, and brought a scooter worth ₹30,000 into the business. Find the profit or loss for the year.",
      "hard": "Opening capital is negative, drawings come in two forms, and the additional capital is not cash, so every sign has to be watched.",
      "steps": [
        {
          "move": "Read",
          "think": "Liabilities are more than assets at the start, so the opening capital is negative: a deficiency. I must carry the minus sign, not drop it.",
          "write": "Opening capital = 80,000 − 95,000 = −₹15,000 (deficiency)",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"18\" class=\"fn\"/><text x=\"8\" y=\"17\" text-anchor=\"start\" class=\"tn\">Liabilities</text><text x=\"154\" y=\"17\" text-anchor=\"start\" class=\"tn\">Assets</text><text x=\"146\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"292\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"ts\">Liabilities</text><text x=\"146\" y=\"34\" text-anchor=\"end\" class=\"ts\">95,000</text><text x=\"154\" y=\"34\" text-anchor=\"start\" class=\"ts\">Assets</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"ts\">80,000</text><text x=\"154\" y=\"49\" text-anchor=\"start\" class=\"ts\">Deficiency</text><text x=\"292\" y=\"49\" text-anchor=\"end\" class=\"tr\">15,000</text><rect x=\"4\" y=\"56\" width=\"292\" height=\"19\" class=\"fs\"/><text x=\"8\" y=\"70\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"146\" y=\"70\" text-anchor=\"end\" class=\"tn\">95,000</text><text x=\"154\" y=\"70\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"292\" y=\"70\" text-anchor=\"end\" class=\"tn\">95,000</text><rect x=\"4\" y=\"4\" width=\"292\" height=\"71\" class=\"k1\"/><line x1=\"150\" y1=\"4\" x2=\"150\" y2=\"75\" class=\"k1\"/><line x1=\"4\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k1\"/><line x1=\"4\" y1=\"56\" x2=\"296\" y2=\"56\" class=\"k1\"/></svg>",
          "cap": "A deficiency is shown on the assets side, to balance"
        },
        {
          "move": "Do",
          "think": "Closing capital is straightforward. The scooter is already inside the closing assets, since it is now used in the business.",
          "write": "Closing capital = 1,40,000 − 70,000 = ₹70,000"
        },
        {
          "move": "Reason",
          "think": "Drawings: cash 1,500 × 12 = 18,000, plus goods 2,000, so 20,000. Additional capital: the scooter, 30,000. It came in as an asset, but it is still capital brought in by the owner, not profit.",
          "write": "Drawings = 18,000 + 2,000 = ₹20,000. Additional capital = ₹30,000"
        },
        {
          "move": "Do",
          "think": "Profit = Closing capital + Drawings − Additional capital − Opening capital. Subtracting a negative opening capital adds it.",
          "write": "Profit = 70,000 + 20,000 − 30,000 − (−15,000) = 70,000 + 20,000 − 30,000 + 15,000 = ₹75,000",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"16\" y1=\"126.9\" x2=\"290\" y2=\"126.9\" class=\"m\"/><rect x=\"30\" y=\"126.9\" width=\"34\" height=\"17.1\" class=\"fn\"/><rect x=\"30\" y=\"126.9\" width=\"34\" height=\"17.1\" class=\"k1\"/><text x=\"47\" y=\"121.9\" text-anchor=\"middle\" class=\"ts\">−15,000</text><text x=\"47\" y=\"160\" text-anchor=\"middle\" class=\"ts\">opening</text><line x1=\"64\" y1=\"144\" x2=\"94\" y2=\"144\" class=\"m d\"/><rect x=\"84\" y=\"109.7\" width=\"34\" height=\"34.3\" class=\"fg\"/><rect x=\"84\" y=\"109.7\" width=\"34\" height=\"34.3\" class=\"g\"/><text x=\"101\" y=\"104.7\" text-anchor=\"middle\" class=\"ts\">+30,000</text><text x=\"101\" y=\"160\" text-anchor=\"middle\" class=\"ts\">added</text><line x1=\"118\" y1=\"109.7\" x2=\"148\" y2=\"109.7\" class=\"m d\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"85.7\" class=\"fg\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"85.7\" class=\"g\"/><text x=\"155\" y=\"19\" text-anchor=\"middle\" class=\"ts\">+75,000</text><text x=\"155\" y=\"160\" text-anchor=\"middle\" class=\"ts\">profit</text><line x1=\"172\" y1=\"24\" x2=\"202\" y2=\"24\" class=\"m d\"/><rect x=\"192\" y=\"24\" width=\"34\" height=\"22.9\" class=\"fo\"/><rect x=\"192\" y=\"24\" width=\"34\" height=\"22.9\" class=\"a\"/><text x=\"209\" y=\"19\" text-anchor=\"middle\" class=\"ts\">−20,000</text><text x=\"209\" y=\"160\" text-anchor=\"middle\" class=\"ts\">drawings</text><line x1=\"226\" y1=\"46.9\" x2=\"256\" y2=\"46.9\" class=\"m d\"/><rect x=\"246\" y=\"46.9\" width=\"34\" height=\"80\" class=\"fn\"/><rect x=\"246\" y=\"46.9\" width=\"34\" height=\"80\" class=\"k1\"/><text x=\"263\" y=\"41.9\" text-anchor=\"middle\" class=\"ts\">70,000</text><text x=\"263\" y=\"160\" text-anchor=\"middle\" class=\"ts\">closing</text></svg>",
          "cap": "Capital climbs from below zero to ₹70,000"
        },
        {
          "move": "Check",
          "think": "Forward check: start at −15,000, add 30,000 brought in, add the profit 75,000, take off drawings 20,000.",
          "write": "−15,000 + 30,000 + 75,000 − 20,000 = 70,000 ✓"
        }
      ],
      "answer": "Profit for the year ₹75,000 (opening deficiency ₹15,000, closing capital ₹70,000, drawings ₹20,000, additional capital ₹30,000).",
      "carry": "A deficiency is negative capital: keep its minus sign in the formula. Goods taken are drawings and assets brought in are additional capital, just like cash.",
      "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"20\" y1=\"140\" x2=\"290\" y2=\"140\" class=\"k1\"/><text x=\"80\" y=\"14\" text-anchor=\"middle\" class=\"tn\">1 April 2025</text><text x=\"220\" y=\"14\" text-anchor=\"middle\" class=\"tn\">31 March 2026</text><rect x=\"40\" y=\"83\" width=\"36\" height=\"57\" class=\"fn\"/><rect x=\"40\" y=\"83\" width=\"36\" height=\"57\" class=\"k1\"/><text x=\"58\" y=\"76\" text-anchor=\"middle\" class=\"ts\">80,000</text><rect x=\"84\" y=\"72\" width=\"36\" height=\"68\" class=\"fo\"/><rect x=\"84\" y=\"72\" width=\"36\" height=\"68\" class=\"a\"/><text x=\"102\" y=\"65\" text-anchor=\"middle\" class=\"ts\">95,000</text><rect x=\"180\" y=\"40\" width=\"36\" height=\"100\" class=\"fn\"/><rect x=\"180\" y=\"40\" width=\"36\" height=\"100\" class=\"k1\"/><text x=\"198\" y=\"33\" text-anchor=\"middle\" class=\"ts\">1,40,000</text><rect x=\"224\" y=\"90\" width=\"36\" height=\"50\" class=\"fo\"/><rect x=\"224\" y=\"90\" width=\"36\" height=\"50\" class=\"a\"/><text x=\"242\" y=\"83\" text-anchor=\"middle\" class=\"ts\">70,000</text><rect x=\"60\" y=\"152\" width=\"10\" height=\"8\" class=\"fn\"/><rect x=\"60\" y=\"152\" width=\"10\" height=\"8\" class=\"k1\"/><text x=\"76\" y=\"160\" text-anchor=\"start\" class=\"ts\">assets</text><rect x=\"170\" y=\"152\" width=\"10\" height=\"8\" class=\"fo\"/><rect x=\"170\" y=\"152\" width=\"10\" height=\"8\" class=\"a\"/><text x=\"186\" y=\"160\" text-anchor=\"start\" class=\"ts\">liabilities</text></svg>",
      "cap": "Opening and closing positions of the trader"
    },
    {
      "title": "Finding the missing opening capital",
      "level": "Board 3 marks",
      "q": "A trader's records show a loss of ₹12,000 for 2025-26. On 31 March 2026 the business assets were ₹1,10,000 and the liabilities ₹38,000. The trader withdrew ₹2,000 a month and introduced additional capital of ₹15,000 on 1 January 2026. Find the capital on 1 April 2025.",
      "hard": "The usual unknown (profit) is given, and it is a loss, so the formula must be turned round and a negative number handled carefully.",
      "steps": [
        {
          "move": "Recall",
          "think": "The capital equation: Opening capital + Additional capital + Profit − Drawings = Closing capital. A loss is a negative profit.",
          "write": "Opening = Closing + Drawings − Additional capital − Profit"
        },
        {
          "move": "Do",
          "think": "Closing capital from the closing figures, and drawings for 12 months. The date of the additional capital does not matter here, since no interest is asked for.",
          "write": "Closing capital = 1,10,000 − 38,000 = ₹72,000. Drawings = 2,000 × 12 = ₹24,000"
        },
        {
          "move": "Do",
          "think": "Put the loss in as −12,000. Subtracting it adds 12,000. That makes sense: the loss pulled capital down, so the opening capital must have been higher.",
          "write": "Opening = 72,000 + 24,000 − 15,000 − (−12,000) = ₹93,000"
        },
        {
          "move": "Check",
          "think": "Forward: 93,000 + 15,000 − 12,000 − 24,000. If that gives 72,000, the opening figure is right.",
          "write": "93,000 + 15,000 − 12,000 − 24,000 = 72,000 ✓",
          "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"16\" y1=\"144\" x2=\"290\" y2=\"144\" class=\"m\"/><rect x=\"30\" y=\"40.7\" width=\"34\" height=\"103.3\" class=\"fn\"/><rect x=\"30\" y=\"40.7\" width=\"34\" height=\"103.3\" class=\"k1\"/><text x=\"47\" y=\"35.7\" text-anchor=\"middle\" class=\"ts\">93,000</text><text x=\"47\" y=\"160\" text-anchor=\"middle\" class=\"ts\">opening</text><line x1=\"64\" y1=\"40.7\" x2=\"94\" y2=\"40.7\" class=\"m d\"/><rect x=\"84\" y=\"24\" width=\"34\" height=\"16.7\" class=\"fg\"/><rect x=\"84\" y=\"24\" width=\"34\" height=\"16.7\" class=\"g\"/><text x=\"101\" y=\"19\" text-anchor=\"middle\" class=\"ts\">+15,000</text><text x=\"101\" y=\"160\" text-anchor=\"middle\" class=\"ts\">added</text><line x1=\"118\" y1=\"24\" x2=\"148\" y2=\"24\" class=\"m d\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"13.3\" class=\"fo\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"13.3\" class=\"a\"/><text x=\"155\" y=\"19\" text-anchor=\"middle\" class=\"ts\">−12,000</text><text x=\"155\" y=\"160\" text-anchor=\"middle\" class=\"ts\">loss</text><line x1=\"172\" y1=\"37.3\" x2=\"202\" y2=\"37.3\" class=\"m d\"/><rect x=\"192\" y=\"37.3\" width=\"34\" height=\"26.7\" class=\"fo\"/><rect x=\"192\" y=\"37.3\" width=\"34\" height=\"26.7\" class=\"a\"/><text x=\"209\" y=\"32.3\" text-anchor=\"middle\" class=\"ts\">−24,000</text><text x=\"209\" y=\"160\" text-anchor=\"middle\" class=\"ts\">drawings</text><line x1=\"226\" y1=\"64\" x2=\"256\" y2=\"64\" class=\"m d\"/><rect x=\"246\" y=\"64\" width=\"34\" height=\"80\" class=\"fn\"/><rect x=\"246\" y=\"64\" width=\"34\" height=\"80\" class=\"k1\"/><text x=\"263\" y=\"59\" text-anchor=\"middle\" class=\"ts\">72,000</text><text x=\"263\" y=\"160\" text-anchor=\"middle\" class=\"ts\">closing</text></svg>",
          "cap": "Run it forward: it lands on ₹72,000"
        }
      ],
      "answer": "Capital on 1 April 2025 was ₹93,000.",
      "carry": "One equation links all five figures; write it once, put a loss in as a negative number, and check by running it forward.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"16\" y1=\"144\" x2=\"290\" y2=\"144\" class=\"m\"/><rect x=\"30\" y=\"40.7\" width=\"34\" height=\"103.3\" class=\"fw\"/><rect x=\"30\" y=\"40.7\" width=\"34\" height=\"103.3\" class=\"m d\"/><text x=\"47\" y=\"35.7\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"47\" y=\"160\" text-anchor=\"middle\" class=\"ts\">opening</text><line x1=\"64\" y1=\"40.7\" x2=\"94\" y2=\"40.7\" class=\"m d\"/><rect x=\"84\" y=\"24\" width=\"34\" height=\"16.7\" class=\"fg\"/><rect x=\"84\" y=\"24\" width=\"34\" height=\"16.7\" class=\"g\"/><text x=\"101\" y=\"19\" text-anchor=\"middle\" class=\"ts\">+15,000</text><text x=\"101\" y=\"160\" text-anchor=\"middle\" class=\"ts\">added</text><line x1=\"118\" y1=\"24\" x2=\"148\" y2=\"24\" class=\"m d\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"13.3\" class=\"fo\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"13.3\" class=\"a\"/><text x=\"155\" y=\"19\" text-anchor=\"middle\" class=\"ts\">−12,000</text><text x=\"155\" y=\"160\" text-anchor=\"middle\" class=\"ts\">loss</text><line x1=\"172\" y1=\"37.3\" x2=\"202\" y2=\"37.3\" class=\"m d\"/><rect x=\"192\" y=\"37.3\" width=\"34\" height=\"26.7\" class=\"fo\"/><rect x=\"192\" y=\"37.3\" width=\"34\" height=\"26.7\" class=\"a\"/><text x=\"209\" y=\"32.3\" text-anchor=\"middle\" class=\"ts\">−24,000</text><text x=\"209\" y=\"160\" text-anchor=\"middle\" class=\"ts\">drawings</text><line x1=\"226\" y1=\"64\" x2=\"256\" y2=\"64\" class=\"m d\"/><rect x=\"246\" y=\"64\" width=\"34\" height=\"80\" class=\"fn\"/><rect x=\"246\" y=\"64\" width=\"34\" height=\"80\" class=\"k1\"/><text x=\"263\" y=\"59\" text-anchor=\"middle\" class=\"ts\">72,000</text><text x=\"263\" y=\"160\" text-anchor=\"middle\" class=\"ts\">closing</text></svg>",
      "cap": "The ladder of capital with the first rung missing"
    }
  ],
  "stuck": [
    {
      "move": "Draw the capital ladder",
      "how": "Draw capital as a bar that moves through the year: up for additional capital and profit, down for drawings and loss. The missing step is the unknown.",
      "eg": "Opening 1,10,000, up 15,000 additional, up the profit, down 24,000 drawings, ending at 1,65,000: the profit step must be ₹64,000.",
      "fig": "<svg viewBox=\"0 0 300 175\"><line x1=\"16\" y1=\"144\" x2=\"290\" y2=\"144\" class=\"m\"/><rect x=\"30\" y=\"74.2\" width=\"34\" height=\"69.8\" class=\"fn\"/><rect x=\"30\" y=\"74.2\" width=\"34\" height=\"69.8\" class=\"k1\"/><text x=\"47\" y=\"69.2\" text-anchor=\"middle\" class=\"ts\">1,10,000</text><text x=\"47\" y=\"160\" text-anchor=\"middle\" class=\"ts\">opening</text><line x1=\"64\" y1=\"74.2\" x2=\"94\" y2=\"74.2\" class=\"m d\"/><rect x=\"84\" y=\"64.6\" width=\"34\" height=\"9.5\" class=\"fg\"/><rect x=\"84\" y=\"64.6\" width=\"34\" height=\"9.5\" class=\"g\"/><text x=\"101\" y=\"59.6\" text-anchor=\"middle\" class=\"ts\">+15,000</text><text x=\"101\" y=\"160\" text-anchor=\"middle\" class=\"ts\">added</text><line x1=\"118\" y1=\"64.6\" x2=\"148\" y2=\"64.6\" class=\"m d\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"40.6\" class=\"fg\"/><rect x=\"138\" y=\"24\" width=\"34\" height=\"40.6\" class=\"g\"/><text x=\"155\" y=\"19\" text-anchor=\"middle\" class=\"ts\">+64,000</text><text x=\"155\" y=\"160\" text-anchor=\"middle\" class=\"ts\">profit</text><line x1=\"172\" y1=\"24\" x2=\"202\" y2=\"24\" class=\"m d\"/><rect x=\"192\" y=\"24\" width=\"34\" height=\"15.2\" class=\"fo\"/><rect x=\"192\" y=\"24\" width=\"34\" height=\"15.2\" class=\"a\"/><text x=\"209\" y=\"19\" text-anchor=\"middle\" class=\"ts\">−24,000</text><text x=\"209\" y=\"160\" text-anchor=\"middle\" class=\"ts\">drawings</text><line x1=\"226\" y1=\"39.2\" x2=\"256\" y2=\"39.2\" class=\"m d\"/><rect x=\"246\" y=\"39.2\" width=\"34\" height=\"104.8\" class=\"fn\"/><rect x=\"246\" y=\"39.2\" width=\"34\" height=\"104.8\" class=\"k1\"/><text x=\"263\" y=\"34.2\" text-anchor=\"middle\" class=\"ts\">1,65,000</text><text x=\"263\" y=\"160\" text-anchor=\"middle\" class=\"ts\">closing</text></svg>",
      "cap": "The missing step of the ladder is the profit"
    },
    {
      "move": "Sort business from private",
      "how": "Before adding anything, sort every item into business asset, business liability, or private. Private items stay out.",
      "eg": "The owner's own house and private savings account are left out; a loan taken from a friend for the business is a business liability.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"6\" y=\"10\" width=\"90\" height=\"36\" rx=\"7\" class=\"fn\"/><rect x=\"6\" y=\"10\" width=\"90\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"51\" y=\"25\" text-anchor=\"middle\" class=\"tn\">business</text><text x=\"51\" y=\"40\" text-anchor=\"middle\" class=\"ts\">asset</text><rect x=\"105\" y=\"10\" width=\"90\" height=\"36\" rx=\"7\" class=\"fn\"/><rect x=\"105\" y=\"10\" width=\"90\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" class=\"tn\">business</text><text x=\"150\" y=\"40\" text-anchor=\"middle\" class=\"ts\">liability</text><rect x=\"204\" y=\"10\" width=\"90\" height=\"36\" rx=\"7\" class=\"fw\"/><rect x=\"204\" y=\"10\" width=\"90\" height=\"36\" rx=\"7\" class=\"r\"/><text x=\"249\" y=\"25\" text-anchor=\"middle\" class=\"tr\">private</text><text x=\"249\" y=\"40\" text-anchor=\"middle\" class=\"ts\">left out</text><text x=\"51\" y=\"70\" text-anchor=\"middle\" class=\"ts\">stock, cash</text><text x=\"51\" y=\"86\" text-anchor=\"middle\" class=\"ts\">shop furniture</text><text x=\"150\" y=\"70\" text-anchor=\"middle\" class=\"ts\">creditors</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"ts\">friend’s loan</text><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"ts\">for the shop</text><text x=\"249\" y=\"70\" text-anchor=\"middle\" class=\"ts\">own house</text><text x=\"249\" y=\"86\" text-anchor=\"middle\" class=\"ts\">private savings</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tn\">business entity concept</text></svg>",
      "cap": "Three bins: only two go into the statement"
    },
    {
      "move": "Turn the equation round",
      "how": "Write the capital equation once and solve for whichever figure is missing, just as in algebra.",
      "eg": "Closing capital 1,20,000, drawings 18,000, profit 30,000, no additional capital: opening = 1,20,000 + 18,000 − 30,000 = ₹1,08,000.",
      "fig": "<svg viewBox=\"0 0 300 118\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Opening = Closing + Drawings</text><text x=\"150\" y=\"33\" text-anchor=\"middle\" class=\"tn\">− Additional − Profit</text><rect x=\"4\" y=\"46\" width=\"66\" height=\"36\" rx=\"7\" class=\"fn\"/><rect x=\"4\" y=\"46\" width=\"66\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"37\" y=\"61\" text-anchor=\"middle\" class=\"tn\">1,20,000</text><text x=\"37\" y=\"76\" text-anchor=\"middle\" class=\"ts\">closing</text><text x=\"76\" y=\"69\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"82\" y=\"46\" width=\"58\" height=\"36\" rx=\"7\" class=\"fn\"/><rect x=\"82\" y=\"46\" width=\"58\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"111\" y=\"61\" text-anchor=\"middle\" class=\"tn\">18,000</text><text x=\"111\" y=\"76\" text-anchor=\"middle\" class=\"ts\">drawings</text><text x=\"147\" y=\"69\" text-anchor=\"middle\" class=\"t\">−</text><rect x=\"154\" y=\"46\" width=\"54\" height=\"36\" rx=\"7\" class=\"fn\"/><rect x=\"154\" y=\"46\" width=\"54\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"181\" y=\"61\" text-anchor=\"middle\" class=\"tn\">30,000</text><text x=\"181\" y=\"76\" text-anchor=\"middle\" class=\"ts\">profit</text><text x=\"215\" y=\"69\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"222\" y=\"46\" width=\"74\" height=\"36\" rx=\"7\" class=\"fg\"/><rect x=\"222\" y=\"46\" width=\"74\" height=\"36\" rx=\"7\" class=\"g\"/><text x=\"259\" y=\"61\" text-anchor=\"middle\" class=\"tg\">1,08,000</text><text x=\"259\" y=\"76\" text-anchor=\"middle\" class=\"ts\">opening</text><text x=\"150\" y=\"106\" text-anchor=\"middle\" class=\"ts\">no additional capital this year</text></svg>",
      "cap": "Solve the one equation for the missing figure"
    },
    {
      "move": "Start with no owner moves",
      "how": "Imagine there were no drawings and no additional capital. Then profit is simply closing minus opening. Now bring the owner's moves back one at a time.",
      "eg": "Capital 1,50,000 to 1,90,000: plain growth 40,000. Add back drawings 36,000, take out additional capital 20,000: profit ₹56,000.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"6\" y=\"38\" width=\"80\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"6\" y=\"38\" width=\"80\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"46\" y=\"55\" text-anchor=\"middle\" class=\"tn\">40,000</text><text x=\"46\" y=\"70\" text-anchor=\"middle\" class=\"ts\">plain growth</text><line x1=\"90\" y1=\"58\" x2=\"204\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"147\" y=\"48\" text-anchor=\"middle\" class=\"tg\">+36,000</text><text x=\"147\" y=\"76\" text-anchor=\"middle\" class=\"tr\">−20,000</text><rect x=\"208\" y=\"38\" width=\"86\" height=\"40\" rx=\"7\" class=\"fg\"/><rect x=\"208\" y=\"38\" width=\"86\" height=\"40\" rx=\"7\" class=\"g\"/><text x=\"251\" y=\"55\" text-anchor=\"middle\" class=\"tg\">56,000</text><text x=\"251\" y=\"70\" text-anchor=\"middle\" class=\"ts\">profit</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Capital 1,50,000 to 1,90,000</text><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"ts\">add back drawings, take off additional capital</text></svg>",
      "cap": "Plain growth first, then the owner’s two moves"
    },
    {
      "move": "Watch the sign",
      "how": "Capital can be negative. Keep the minus sign of a deficiency or a loss all the way through the formula.",
      "eg": "Opening deficiency of 8,000 and closing capital of 12,000, with no drawings or additional capital: profit is 12,000 − (−8,000) = ₹20,000, not ₹4,000.",
      "fig": "<svg viewBox=\"0 0 300 110\"><line x1=\"14\" y1=\"60\" x2=\"290\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"55\" x2=\"40\" y2=\"65\" class=\"k1\"/><text x=\"40\" y=\"82\" text-anchor=\"middle\" class=\"ts\">−10k</text><line x1=\"88\" y1=\"55\" x2=\"88\" y2=\"65\" class=\"k1\"/><text x=\"88\" y=\"82\" text-anchor=\"middle\" class=\"ts\">−5k</text><line x1=\"136\" y1=\"55\" x2=\"136\" y2=\"65\" class=\"k1\"/><text x=\"136\" y=\"82\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"184\" y1=\"55\" x2=\"184\" y2=\"65\" class=\"k1\"/><text x=\"184\" y=\"82\" text-anchor=\"middle\" class=\"ts\">+5k</text><line x1=\"232\" y1=\"55\" x2=\"232\" y2=\"65\" class=\"k1\"/><text x=\"232\" y=\"82\" text-anchor=\"middle\" class=\"ts\">+10k</text><line x1=\"280\" y1=\"55\" x2=\"280\" y2=\"65\" class=\"k1\"/><text x=\"280\" y=\"82\" text-anchor=\"middle\" class=\"ts\">+15k</text><circle cx=\"59.2\" cy=\"60\" r=\"5\" class=\"neg\"/><circle cx=\"251.2\" cy=\"60\" r=\"5\" class=\"dot\"/><path d=\"M59.2 50 Q155 26 245 50\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"155\" y=\"24\" text-anchor=\"middle\" class=\"to\">rise 20,000</text><text x=\"4\" y=\"102\" text-anchor=\"start\" class=\"tn\">opening −8,000</text><text x=\"296\" y=\"102\" text-anchor=\"end\" class=\"to\">closing 12,000</text></svg>",
      "cap": "From −8,000 to +12,000 is a rise of 20,000"
    },
    {
      "move": "Borrow the balance sheet layout",
      "how": "A statement of affairs is laid out like a balance sheet: liabilities on the left, assets on the right, capital as the balancing figure.",
      "eg": "Cash 8,000, bank 22,000, debtors 40,000, stock 50,000, furniture 30,000 against creditors 35,000 and bills payable 5,000: capital balances at ₹1,10,000.",
      "fig": "<svg viewBox=\"0 0 300 145\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"18\" class=\"fn\"/><text x=\"8\" y=\"17\" text-anchor=\"start\" class=\"tn\">Liabilities</text><text x=\"154\" y=\"17\" text-anchor=\"start\" class=\"tn\">Assets</text><text x=\"146\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"292\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"ts\">Creditors</text><text x=\"146\" y=\"34\" text-anchor=\"end\" class=\"ts\">35,000</text><text x=\"8\" y=\"49\" text-anchor=\"start\" class=\"ts\">Bills payable</text><text x=\"146\" y=\"49\" text-anchor=\"end\" class=\"ts\">5,000</text><text x=\"8\" y=\"64\" text-anchor=\"start\" class=\"tn\">Capital</text><text x=\"146\" y=\"64\" text-anchor=\"end\" class=\"to\">1,10,000</text><text x=\"154\" y=\"34\" text-anchor=\"start\" class=\"ts\">Cash</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"ts\">8,000</text><text x=\"154\" y=\"49\" text-anchor=\"start\" class=\"ts\">Bank</text><text x=\"292\" y=\"49\" text-anchor=\"end\" class=\"ts\">22,000</text><text x=\"154\" y=\"64\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"292\" y=\"64\" text-anchor=\"end\" class=\"ts\">40,000</text><text x=\"154\" y=\"79\" text-anchor=\"start\" class=\"ts\">Stock</text><text x=\"292\" y=\"79\" text-anchor=\"end\" class=\"ts\">50,000</text><text x=\"154\" y=\"94\" text-anchor=\"start\" class=\"ts\">Furniture</text><text x=\"292\" y=\"94\" text-anchor=\"end\" class=\"ts\">30,000</text><rect x=\"4\" y=\"101\" width=\"292\" height=\"19\" class=\"fs\"/><text x=\"8\" y=\"115\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"146\" y=\"115\" text-anchor=\"end\" class=\"tn\">1,50,000</text><text x=\"154\" y=\"115\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"292\" y=\"115\" text-anchor=\"end\" class=\"tn\">1,50,000</text><rect x=\"4\" y=\"4\" width=\"292\" height=\"116\" class=\"k1\"/><line x1=\"150\" y1=\"4\" x2=\"150\" y2=\"120\" class=\"k1\"/><line x1=\"4\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k1\"/><line x1=\"4\" y1=\"101\" x2=\"296\" y2=\"101\" class=\"k1\"/></svg>",
      "cap": "Laid out like a balance sheet; capital is the balancing figure"
    }
  ],
  "checks": [
    "Only business assets and liabilities go into a statement of affairs; private ones stay out.",
    "Drawings are added back and additional capital is taken out; a negative result is a loss.",
    "Depreciation, provisions, outstanding and prepaid items change the closing statement; interest on capital is deducted after the profit is found.",
    "Opening capital + Additional capital + Interest on capital + Net profit − Drawings must equal the closing capital."
  ],
  "life": {
    "examples": [
      {
        "title": "Profit from the change in capital",
        "q": "Capital on 1 April 2025 was ₹2,40,000 and on 31 March 2026 ₹2,85,000. The owner withdrew ₹4,000 a month and brought in additional capital of ₹30,000. Find the profit.",
        "life": "A student finds ₹500 in their wallet on 1 June and ₹800 on 30 June. During the month they spent ₹200 on themselves and got ₹100 as a birthday gift; the rest of the change came from tutoring a younger child. The earnings were 800 + 200 − 100 − 500 = ₹400.",
        "solve": "The real thing says: growth in the wallet, plus what you spent on yourself, minus what was gifted, is what you earned. Prove it: drawings = 4,000 × 12 = ₹48,000. Profit = Closing capital + Drawings − Additional capital − Opening capital = 2,85,000 + 48,000 − 30,000 − 2,40,000 = ₹63,000.",
        "cap": "Wallet growth, plus spending, less gifts, is what was earned",
        "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"20\" y=\"30\" width=\"90\" height=\"60\" rx=\"8\" class=\"fs\"/><rect x=\"20\" y=\"30\" width=\"90\" height=\"60\" rx=\"8\" class=\"k\"/><rect x=\"80\" y=\"48\" width=\"30\" height=\"24\" class=\"fo\"/><rect x=\"80\" y=\"48\" width=\"30\" height=\"24\" class=\"a\"/><text x=\"55\" y=\"64\" text-anchor=\"middle\" class=\"tn\">₹500</text><text x=\"65\" y=\"108\" text-anchor=\"middle\" class=\"ts\">1 June</text><rect x=\"190\" y=\"30\" width=\"90\" height=\"60\" rx=\"8\" class=\"fs\"/><rect x=\"190\" y=\"30\" width=\"90\" height=\"60\" rx=\"8\" class=\"k\"/><rect x=\"250\" y=\"48\" width=\"30\" height=\"24\" class=\"fo\"/><rect x=\"250\" y=\"48\" width=\"30\" height=\"24\" class=\"a\"/><text x=\"225\" y=\"64\" text-anchor=\"middle\" class=\"tn\">₹800</text><text x=\"235\" y=\"108\" text-anchor=\"middle\" class=\"ts\">30 June</text><line x1=\"116\" y1=\"60\" x2=\"184\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"ts\">June</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"tn\">800 + 200 spent − 100 gift − 500</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"tg\">= ₹400 earned (the profit)</text></svg>"
      },
      {
        "title": "Statement of affairs from a stock count",
        "q": "On 1 April 2025 a shop had cash ₹8,000, bank ₹22,000, debtors ₹40,000, stock ₹50,000 and furniture ₹30,000, and owed creditors ₹35,000 and bills payable ₹5,000. Find its capital.",
        "life": "Many shops close for a day at the year end for stocktaking: they count every item on the shelves, because their books do not tell them how much stock is left.",
        "solve": "The real thing says: when the books are incomplete, you find out what you own by counting and listing it. Prove it: assets = 8,000 + 22,000 + 40,000 + 50,000 + 30,000 = ₹1,50,000; liabilities = 35,000 + 5,000 = ₹40,000; capital (the balancing figure) = 1,50,000 − 40,000 = ₹1,10,000.",
        "cap": "Count the shelves, list the debts, and capital is what is left",
        "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"20\" y=\"20\" width=\"140\" height=\"120\" class=\"fw\"/><rect x=\"20\" y=\"20\" width=\"140\" height=\"120\" class=\"k\"/><line x1=\"20\" y1=\"60\" x2=\"160\" y2=\"60\" class=\"k\"/><line x1=\"20\" y1=\"100\" x2=\"160\" y2=\"100\" class=\"k\"/><rect x=\"30\" y=\"36\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"30\" y=\"36\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><rect x=\"56\" y=\"40\" width=\"22\" height=\"20\" rx=\"2\" class=\"fo\"/><rect x=\"56\" y=\"40\" width=\"22\" height=\"20\" rx=\"2\" class=\"a\"/><rect x=\"82\" y=\"36\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"82\" y=\"36\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><rect x=\"110\" y=\"40\" width=\"22\" height=\"20\" rx=\"2\" class=\"fo\"/><rect x=\"110\" y=\"40\" width=\"22\" height=\"20\" rx=\"2\" class=\"a\"/><rect x=\"30\" y=\"76\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"30\" y=\"76\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><rect x=\"60\" y=\"76\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"60\" y=\"76\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><rect x=\"92\" y=\"80\" width=\"22\" height=\"20\" rx=\"2\" class=\"fo\"/><rect x=\"92\" y=\"80\" width=\"22\" height=\"20\" rx=\"2\" class=\"a\"/><rect x=\"124\" y=\"76\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"124\" y=\"76\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><rect x=\"36\" y=\"116\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"36\" y=\"116\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><rect x=\"70\" y=\"120\" width=\"22\" height=\"20\" rx=\"2\" class=\"fo\"/><rect x=\"70\" y=\"120\" width=\"22\" height=\"20\" rx=\"2\" class=\"a\"/><rect x=\"104\" y=\"116\" width=\"22\" height=\"24\" rx=\"2\" class=\"fo\"/><rect x=\"104\" y=\"116\" width=\"22\" height=\"24\" rx=\"2\" class=\"a\"/><text x=\"90\" y=\"156\" text-anchor=\"middle\" class=\"ts\">shelves counted: stock ₹50,000</text><rect x=\"186\" y=\"26\" width=\"100\" height=\"110\" rx=\"4\" class=\"fs\"/><rect x=\"186\" y=\"26\" width=\"100\" height=\"110\" rx=\"4\" class=\"k1\"/><text x=\"236\" y=\"46\" text-anchor=\"middle\" class=\"tn\">stock list</text><line x1=\"198\" y1=\"62\" x2=\"274\" y2=\"62\" class=\"m\"/><path d=\"M197 58 l4 4 l7 -9\" class=\"g\"/><line x1=\"198\" y1=\"80\" x2=\"274\" y2=\"80\" class=\"m\"/><path d=\"M197 76 l4 4 l7 -9\" class=\"g\"/><line x1=\"198\" y1=\"98\" x2=\"274\" y2=\"98\" class=\"m\"/><path d=\"M197 94 l4 4 l7 -9\" class=\"g\"/><text x=\"236\" y=\"112\" text-anchor=\"middle\" class=\"ts\">capital</text><text x=\"236\" y=\"128\" text-anchor=\"middle\" class=\"tg\">₹1,10,000</text></svg>"
      },
      {
        "title": "Capital can be negative: a deficiency",
        "q": "A business has assets of ₹50,000 and liabilities of ₹60,000. Find its capital and show it in the statement of affairs.",
        "life": "A person whose education loan is larger than all their savings and belongings has a negative net worth: they owe more than they own.",
        "solve": "The real thing says: when debts are bigger than what you have, your own share is below zero. Prove it: Capital = Assets − Liabilities = 50,000 − 60,000 = −₹10,000. This is a deficiency of ₹10,000, shown on the assets side of the statement of affairs so that both sides total ₹60,000.",
        "cap": "Owe 60, own 50: the owner’s share is minus 10",
        "fig": "<svg viewBox=\"0 0 300 165\"><line x1=\"30\" y1=\"130\" x2=\"280\" y2=\"130\" class=\"k1\"/><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"ts\">₹ thousand</text><rect x=\"70\" y=\"55\" width=\"50\" height=\"75\" class=\"fn\"/><rect x=\"70\" y=\"55\" width=\"50\" height=\"75\" class=\"k1\"/><text x=\"64\" y=\"60\" text-anchor=\"end\" class=\"tn\">50</text><text x=\"95\" y=\"148\" text-anchor=\"middle\" class=\"ts\">own</text><rect x=\"170\" y=\"40\" width=\"50\" height=\"90\" class=\"fo\"/><rect x=\"170\" y=\"40\" width=\"50\" height=\"90\" class=\"a\"/><text x=\"195\" y=\"32\" text-anchor=\"middle\" class=\"to\">60</text><text x=\"195\" y=\"148\" text-anchor=\"middle\" class=\"ts\">owe (loan)</text><rect x=\"70\" y=\"40\" width=\"50\" height=\"15\" class=\"fw\"/><rect x=\"70\" y=\"40\" width=\"50\" height=\"15\" class=\"r d\"/><line x1=\"120\" y1=\"40\" x2=\"170\" y2=\"40\" class=\"m d\"/><text x=\"256\" y=\"54\" text-anchor=\"middle\" class=\"tr\">gap 10</text><text x=\"256\" y=\"70\" text-anchor=\"middle\" class=\"tr\">deficiency</text></svg>"
      }
    ]
  }
};
