/* Accountancy Studio (Class 11), Chapter 9 Financial Statements II: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "accountancy11",
  "id": "ch9",
  "model": {
    "name": "Find the adjustment, find its two homes",
    "idea": "Every adjustment given below the trial balance is a fresh double entry, so it shows in two places. Name the adjustment, decide which way it moves profit, find its second home, work any percentage on the right base, and check that the balance sheet still balances.",
    "steps": [
      {
        "k": "Inside or outside?",
        "ask": "Is this item already in the trial balance, or given below it as an adjustment?",
        "tip": "Inside the trial balance: show it once. Outside it: show it twice."
      },
      {
        "k": "Which item does it touch?",
        "ask": "Does it change an expense, an income, the value of an asset, or the owner's account?",
        "tip": "Outstanding and prepaid change an expense; accrued and advance change an income; depreciation and provisions reduce an asset; goods taken by the owner change drawings."
      },
      {
        "k": "Up or down?",
        "ask": "Does profit rise or fall because of it?",
        "tip": "Outstanding expense, income received in advance, depreciation and provisions lower profit. Prepaid expense and accrued income raise it."
      },
      {
        "k": "The second home",
        "ask": "Is the other effect an asset, a liability, or a deduction from an asset?",
        "tip": "Outstanding expense and advance income are liabilities. Prepaid expense, accrued income and an insurance claim due are assets."
      },
      {
        "k": "Right base, right order",
        "ask": "On exactly what amount is the percentage taken, and over how many months?",
        "tip": "Debtors: further bad debts first, then the doubtful debts provision, then the discount provision. Time items: count the months up to 31 March."
      },
      {
        "k": "Balance check",
        "ask": "Do both sides of the balance sheet agree?",
        "tip": "If they differ, look for an adjustment shown only once."
      }
    ],
    "cues": [
      [
        "outstanding wages or carriage",
        "add it in the trading account (direct expense) and show it as a current liability"
      ],
      [
        "paid for one year on 1 October or 1 July",
        "count the months after 31 March: prepaid = amount × unexpired months ÷ 12"
      ],
      [
        "further bad debts and a new provision",
        "charge = bad debts + further bad debts + new provision − old provision; work the provision on debtors after further bad debts"
      ],
      [
        "goods lost by fire, claim admitted",
        "credit the trading account with the full cost; debit profit and loss with the part not covered; the claim due is an asset"
      ],
      [
        "goods taken by the proprietor",
        "deduct from purchases at cost and add to drawings"
      ],
      [
        "commission on profit after charging such commission",
        "profit × r ÷ (100 + r)"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"4\" y=\"6\" width=\"292\" height=\"19\" class=\"fn\"/><rect x=\"4\" y=\"6\" width=\"292\" height=\"133\" class=\"k1\"/><text x=\"8\" y=\"20\" text-anchor=\"start\" class=\"tn\">Adjustment</text><text x=\"8\" y=\"39\" text-anchor=\"start\" class=\"ts\">Outstanding expense</text><text x=\"8\" y=\"58\" text-anchor=\"start\" class=\"ts\">Prepaid expense</text><text x=\"8\" y=\"77\" text-anchor=\"start\" class=\"ts\">Accrued income</text><text x=\"8\" y=\"96\" text-anchor=\"start\" class=\"ts\">Income in advance</text><text x=\"8\" y=\"115\" text-anchor=\"start\" class=\"ts\">Depreciation</text><text x=\"8\" y=\"134\" text-anchor=\"start\" class=\"ts\">Doubtful debts</text><line x1=\"122\" y1=\"6\" x2=\"122\" y2=\"139\" class=\"m\"/><text x=\"154\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Profit</text><text x=\"154\" y=\"39\" text-anchor=\"middle\" class=\"tr\">falls</text><text x=\"154\" y=\"58\" text-anchor=\"middle\" class=\"tg\">rises</text><text x=\"154\" y=\"77\" text-anchor=\"middle\" class=\"tg\">rises</text><text x=\"154\" y=\"96\" text-anchor=\"middle\" class=\"tr\">falls</text><text x=\"154\" y=\"115\" text-anchor=\"middle\" class=\"tr\">falls</text><text x=\"154\" y=\"134\" text-anchor=\"middle\" class=\"tr\">falls</text><line x1=\"186\" y1=\"6\" x2=\"186\" y2=\"139\" class=\"m\"/><text x=\"190\" y=\"20\" text-anchor=\"start\" class=\"tn\">Second home</text><text x=\"190\" y=\"39\" text-anchor=\"start\" class=\"ts\">liability</text><text x=\"190\" y=\"58\" text-anchor=\"start\" class=\"ts\">asset</text><text x=\"190\" y=\"77\" text-anchor=\"start\" class=\"ts\">asset</text><text x=\"190\" y=\"96\" text-anchor=\"start\" class=\"ts\">liability</text><text x=\"190\" y=\"115\" text-anchor=\"start\" class=\"ts\">less from the asset</text><text x=\"190\" y=\"134\" text-anchor=\"start\" class=\"ts\">less from debtors</text><line x1=\"4\" y1=\"25\" x2=\"296\" y2=\"25\" class=\"k1\"/><line x1=\"4\" y1=\"44\" x2=\"296\" y2=\"44\" class=\"m\"/><line x1=\"4\" y1=\"63\" x2=\"296\" y2=\"63\" class=\"m\"/><line x1=\"4\" y1=\"82\" x2=\"296\" y2=\"82\" class=\"m\"/><line x1=\"4\" y1=\"101\" x2=\"296\" y2=\"101\" class=\"m\"/><line x1=\"4\" y1=\"120\" x2=\"296\" y2=\"120\" class=\"m\"/></svg>",
    "cap": "Each adjustment moves profit one way and lands in the balance sheet"
  },
  "critical": [
    {
      "type": "why",
      "q": "March salary of ₹4,000 is unpaid on 31 March. Why is it added to salaries in the profit and loss account even though no cash has gone out?",
      "hint": "Whose work does this salary pay for, and in which year was that work done? Think about the accrual concept.",
      "answer": "The staff worked in March, so the salary is an expense of this year, even if it is paid in April. By the accrual and matching concepts, expenses go to the year in which they are incurred, so salaries are increased by ₹4,000 in the profit and loss account. The business still owes the money, so outstanding salary of ₹4,000 is a current liability. If it were left out, this year's profit would be ₹4,000 too high and next year's ₹4,000 too low.",
      "fig": "<svg viewBox=\"0 0 300 130\"><line x1=\"20\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"90\" class=\"a d\"/><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"to\">31 March</text><rect x=\"40\" y=\"46\" width=\"90\" height=\"28\" rx=\"4\" class=\"fn\"/><rect x=\"40\" y=\"46\" width=\"90\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"85\" y=\"65\" text-anchor=\"middle\" class=\"tn\">March work</text><rect x=\"170\" y=\"46\" width=\"90\" height=\"28\" rx=\"4\" class=\"fs\"/><rect x=\"170\" y=\"46\" width=\"90\" height=\"28\" rx=\"4\" class=\"k1\"/><text x=\"215\" y=\"65\" text-anchor=\"middle\" class=\"tn\">April: paid</text><text x=\"85\" y=\"98\" text-anchor=\"middle\" class=\"ts\">salary ₹4,000</text><text x=\"215\" y=\"98\" text-anchor=\"middle\" class=\"ts\">cash goes out</text><text x=\"150\" y=\"122\" text-anchor=\"middle\" class=\"t\">Which year’s expense is it?</text></svg>",
      "cap": "The work is done in March; the cash goes in April"
    },
    {
      "type": "predict",
      "q": "Insurance of ₹12,000 is paid on 1 October 2025 for one year. The books close on 31 March 2026. Predict whether the profit and loss account should show more or less than ₹12,000 for insurance, then find the amounts.",
      "hint": "Count the months from 1 October 2025 to 31 March 2026. Where do the other months of cover fall?",
      "answer": "Less. Only October to March, 6 months, belong to this year: 12,000 × 6 ÷ 12 = ₹6,000 goes to the profit and loss account. The other 6 months (April to September 2026) are paid for but not used, so prepaid insurance of ₹6,000 is shown as a current asset.",
      "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Insurance ₹12,000 paid for 12 months</text><rect x=\"20\" y=\"36\" width=\"260\" height=\"22\" class=\"fs\"/><rect x=\"20\" y=\"36\" width=\"260\" height=\"22\" class=\"k1\"/><line x1=\"20\" y1=\"58\" x2=\"280\" y2=\"58\" class=\"k1\"/><line x1=\"20\" y1=\"54\" x2=\"20\" y2=\"62\" class=\"k1\"/><line x1=\"41.7\" y1=\"54\" x2=\"41.7\" y2=\"62\" class=\"k1\"/><line x1=\"63.3\" y1=\"54\" x2=\"63.3\" y2=\"62\" class=\"k1\"/><line x1=\"85\" y1=\"54\" x2=\"85\" y2=\"62\" class=\"k1\"/><line x1=\"106.7\" y1=\"54\" x2=\"106.7\" y2=\"62\" class=\"k1\"/><line x1=\"128.3\" y1=\"54\" x2=\"128.3\" y2=\"62\" class=\"k1\"/><line x1=\"150\" y1=\"54\" x2=\"150\" y2=\"62\" class=\"k1\"/><line x1=\"171.7\" y1=\"54\" x2=\"171.7\" y2=\"62\" class=\"k1\"/><line x1=\"193.3\" y1=\"54\" x2=\"193.3\" y2=\"62\" class=\"k1\"/><line x1=\"215\" y1=\"54\" x2=\"215\" y2=\"62\" class=\"k1\"/><line x1=\"236.7\" y1=\"54\" x2=\"236.7\" y2=\"62\" class=\"k1\"/><line x1=\"258.3\" y1=\"54\" x2=\"258.3\" y2=\"62\" class=\"k1\"/><line x1=\"280\" y1=\"54\" x2=\"280\" y2=\"62\" class=\"k1\"/><text x=\"20\" y=\"76\" text-anchor=\"start\" class=\"ts\">1 Oct 2025</text><text x=\"280\" y=\"76\" text-anchor=\"end\" class=\"ts\">30 Sep 2026</text><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"66\" class=\"a d\"/><text x=\"150\" y=\"80\" text-anchor=\"middle\" class=\"to\">31 March</text><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"ts\">How many months belong to 2025-26?</text></svg>",
      "cap": "One year of cover that crosses 31 March"
    },
    {
      "type": "compare",
      "q": "Compare accrued income with income received in advance: how each changes profit, and where each appears in the balance sheet.",
      "hint": "For each one ask: has the income been earned? Has the cash come in? Who owes whom on 31 March?",
      "answer": "Accrued income is earned but not yet received: it is added to the income (profit rises) and shown as a current asset, because someone owes the business. Income received in advance is received but not yet earned: it is deducted from the income (profit falls) and shown as a current liability, because the business still owes a service. They are mirror images, just like prepaid and outstanding expenses.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"6\" y=\"10\" width=\"140\" height=\"92\" rx=\"6\" class=\"fn\"/><rect x=\"6\" y=\"10\" width=\"140\" height=\"92\" rx=\"6\" class=\"k1\"/><text x=\"76\" y=\"30\" text-anchor=\"middle\" class=\"tn\">Accrued income</text><text x=\"20\" y=\"56\" text-anchor=\"start\" class=\"ts\">earned</text><path d=\"M115 52 l4 4 l7 -9\" class=\"g\"/><text x=\"20\" y=\"82\" text-anchor=\"start\" class=\"ts\">cash received</text><path d=\"M115 73 l10 10 M125 73 l-10 10\" class=\"r\"/><rect x=\"154\" y=\"10\" width=\"140\" height=\"92\" rx=\"6\" class=\"fo\"/><rect x=\"154\" y=\"10\" width=\"140\" height=\"92\" rx=\"6\" class=\"a\"/><text x=\"224\" y=\"30\" text-anchor=\"middle\" class=\"to\">Income in advance</text><text x=\"168\" y=\"56\" text-anchor=\"start\" class=\"ts\">earned</text><path d=\"M263 47 l10 10 M273 47 l-10 10\" class=\"r\"/><text x=\"168\" y=\"82\" text-anchor=\"start\" class=\"ts\">cash received</text><path d=\"M263 78 l4 4 l7 -9\" class=\"g\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" class=\"t\">Who owes whom on 31 March?</text></svg>",
      "cap": "Earned or not, received or not"
    },
    {
      "type": "flaw",
      "q": "Debtors are ₹1,05,000 and further bad debts are ₹5,000. A student makes a 5% provision for doubtful debts on ₹1,05,000 and then deducts the further bad debts. Where is the flaw, and how much is the error?",
      "hint": "Is a debt that has just been written off still a debtor? On which debtors can there be doubt?",
      "answer": "The ₹5,000 is no longer a debtor once it is written off, so no provision is needed on it. The provision must be worked on the remaining debtors: 5% of (1,05,000 − 5,000) = ₹5,000. The student's provision is 5% of 1,05,000 = ₹5,250, which is ₹250 too high, so profit is ₹250 too low and debtors are shown ₹250 too low.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"20\" y=\"40\" width=\"247\" height=\"32\" class=\"fn\"/><rect x=\"20\" y=\"40\" width=\"247\" height=\"32\" class=\"k1\"/><rect x=\"267\" y=\"40\" width=\"13\" height=\"32\" class=\"fo\"/><rect x=\"267\" y=\"40\" width=\"13\" height=\"32\" class=\"a\"/><text x=\"143\" y=\"61\" text-anchor=\"middle\" class=\"tn\">debtors left</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Debtors ₹1,05,000</text><line x1=\"273\" y1=\"100\" x2=\"273\" y2=\"76\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"270\" y=\"112\" text-anchor=\"end\" class=\"to\">bad debt ₹5,000</text><text x=\"20\" y=\"100\" text-anchor=\"start\" class=\"t\">5% of which amount?</text></svg>",
      "cap": "One part of the debtors is already written off"
    },
    {
      "type": "whatif",
      "q": "Bad debts in the trial balance are ₹1,000, the old provision for doubtful debts is ₹6,000, and debtors are ₹70,000. A new provision of 5% is needed. What if the old provision is more than enough?",
      "hint": "First find the new provision. Then compare the old provision with bad debts plus the new provision.",
      "answer": "New provision = 5% of 70,000 = ₹3,500. Bad debts plus the new provision = 1,000 + 3,500 = ₹4,500, which is less than the old provision of ₹6,000. The excess, 6,000 − 4,500 = ₹1,500, is written back: it is credited to the profit and loss account, so profit rises. Debtors are shown at 70,000 − 3,500 = ₹66,500.",
      "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Provision for Doubtful Debts A/c (₹)</text><text x=\"14\" y=\"34\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"286\" y=\"34\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"39\" x2=\"290\" y2=\"39\" class=\"k\"/><line x1=\"150\" y1=\"39\" x2=\"150\" y2=\"75\" class=\"k\"/><text x=\"14\" y=\"54\" text-anchor=\"start\" class=\"ts\">Bad debts</text><text x=\"146\" y=\"54\" text-anchor=\"end\" class=\"ts\">1,000</text><text x=\"14\" y=\"69\" text-anchor=\"start\" class=\"ts\">New 5% provision</text><text x=\"154\" y=\"54\" text-anchor=\"start\" class=\"ts\">Old provision b/d</text><text x=\"286\" y=\"54\" text-anchor=\"end\" class=\"ts\">6,000</text><text x=\"154\" y=\"69\" text-anchor=\"start\" class=\"ts\">Profit and loss</text><text x=\"286\" y=\"69\" text-anchor=\"end\" class=\"to\">?</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"tn\">Debit side less than 6,000? Then what?</text></svg>",
      "cap": "Old provision against what is needed now"
    },
    {
      "type": "why",
      "q": "Why is the provision for discount on debtors worked out only after the provision for doubtful debts has been deducted?",
      "hint": "Who earns a cash discount? Will a customer who may never pay take a discount for paying early?",
      "answer": "A cash discount is given only to customers who pay promptly. Doubtful debtors may pay late or not at all, so they will not take a prompt-payment discount. So the base for the discount provision is the good debtors only: debtors after further bad debts and after the provision for doubtful debts."
    },
    {
      "type": "real",
      "q": "A shop owner takes home goods costing ₹4,000 for family use. Why must this be deducted from purchases and added to drawings, and not shown as a sale?",
      "hint": "Did anyone buy the goods? Who received them, and what does the business entity concept say about the owner?",
      "answer": "No sale took place: the business did not earn anything, so showing a sale would create a profit the business never made. The goods were bought for resale but left the business at cost, so purchases are reduced by ₹4,000, which keeps the cost of goods sold correct. The owner took value out of the business, so the ₹4,000 is drawings, deducted from capital, not a business expense.",
      "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"14\" y=\"50\" width=\"90\" height=\"60\" rx=\"3\" class=\"fs\"/><rect x=\"14\" y=\"50\" width=\"90\" height=\"60\" rx=\"3\" class=\"k\"/><polygon points=\"8,50 59,22 110,50\" class=\"k\"/><text x=\"59\" y=\"85\" text-anchor=\"middle\" class=\"tn\">shop</text><rect x=\"206\" y=\"56\" width=\"80\" height=\"54\" rx=\"3\" class=\"fn\"/><rect x=\"206\" y=\"56\" width=\"80\" height=\"54\" rx=\"3\" class=\"k\"/><polygon points=\"200,56 246,28 292,56\" class=\"k\"/><text x=\"246\" y=\"88\" text-anchor=\"middle\" class=\"tn\">home</text><line x1=\"112\" y1=\"82\" x2=\"198\" y2=\"82\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"155\" y=\"72\" text-anchor=\"middle\" class=\"to\">goods</text><text x=\"155\" y=\"100\" text-anchor=\"middle\" class=\"ts\">cost ₹4,000</text><text x=\"150\" y=\"132\" text-anchor=\"middle\" class=\"t\">A sale, an expense or drawings?</text></svg>",
      "cap": "Goods leave the shop, but nobody buys them"
    },
    {
      "type": "predict",
      "q": "Profit before the manager's commission is ₹55,000. The manager gets 10% of the net profit after charging such commission. Predict: more or less than ₹5,500? Then find it.",
      "hint": "If the commission is taken on the profit left after the commission, is that base bigger or smaller than ₹55,000?",
      "answer": "Less, because the base (profit after the commission) is smaller than ₹55,000. Commission = 55,000 × 10 ÷ 110 = ₹5,000. Check: net profit after it is 55,000 − 5,000 = ₹50,000, and 10% of ₹50,000 is ₹5,000.",
      "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"20\" y=\"40\" width=\"260\" height=\"32\" class=\"fs\"/><rect x=\"20\" y=\"40\" width=\"260\" height=\"32\" class=\"k1\"/><line x1=\"250\" y1=\"40\" x2=\"250\" y2=\"72\" class=\"a\"/><text x=\"135\" y=\"61\" text-anchor=\"middle\" class=\"tn\">net profit after commission</text><text x=\"265\" y=\"61\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Profit before commission ₹55,000</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"ts\">commission = 10% of the large part</text></svg>",
      "cap": "The commission is taken on what is left after it"
    }
  ],
  "worked": [
    {
      "title": "Final accounts with six adjustments",
      "level": "Board 6 marks",
      "q": "Trial balance of Neha Traders on 31 March 2026 (₹). Debit: opening stock 20,000; purchases 1,00,000; wages 10,000; salaries 22,000; insurance 4,800; bad debts 1,000; debtors 50,000; machinery 60,000; cash 12,200; drawings 12,000. Credit: sales 1,60,000; capital 1,00,000; creditors 30,000; provision for doubtful debts 2,000. Adjustments: closing stock ₹25,000; wages outstanding ₹2,000; insurance was paid for one year on 1 July 2025; depreciate machinery at 10%; further bad debts ₹1,000; provision for doubtful debts at 5% on debtors. Find the gross profit, the net profit and the balance sheet total.",
      "hard": "Six adjustments, each needing two entries, and the debtors chain (bad debts, further bad debts, old and new provision) is easy to get wrong.",
      "steps": [
        {
          "move": "Read",
          "think": "First I check the trial balance agrees: debits 20,000 + 1,00,000 + 10,000 + 22,000 + 4,800 + 1,000 + 50,000 + 60,000 + 12,200 + 12,000 = 2,92,000; credits 1,60,000 + 1,00,000 + 30,000 + 2,000 = 2,92,000. Then I list the six adjustments and give each two homes before I draw anything.",
          "write": "Trial balance totals ₹2,92,000 each. Six adjustments, twelve effects.",
          "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"4\" y=\"6\" width=\"292\" height=\"19\" class=\"fn\"/><rect x=\"4\" y=\"6\" width=\"292\" height=\"133\" class=\"k1\"/><text x=\"8\" y=\"20\" text-anchor=\"start\" class=\"tn\">Adjustment</text><text x=\"8\" y=\"39\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"8\" y=\"58\" text-anchor=\"start\" class=\"ts\">Wages due 2,000</text><text x=\"8\" y=\"77\" text-anchor=\"start\" class=\"ts\">Ins. prepaid</text><text x=\"8\" y=\"96\" text-anchor=\"start\" class=\"ts\">Depreciation</text><text x=\"8\" y=\"115\" text-anchor=\"start\" class=\"ts\">Further bad debt</text><text x=\"8\" y=\"134\" text-anchor=\"start\" class=\"ts\">New provision</text><line x1=\"104\" y1=\"6\" x2=\"104\" y2=\"139\" class=\"m\"/><text x=\"108\" y=\"20\" text-anchor=\"start\" class=\"tn\">First home</text><text x=\"108\" y=\"39\" text-anchor=\"start\" class=\"ts\">Trading Cr</text><text x=\"108\" y=\"58\" text-anchor=\"start\" class=\"ts\">Trading Dr +</text><text x=\"108\" y=\"77\" text-anchor=\"start\" class=\"ts\">P and L Dr −</text><text x=\"108\" y=\"96\" text-anchor=\"start\" class=\"ts\">P and L Dr</text><text x=\"108\" y=\"115\" text-anchor=\"start\" class=\"ts\">P and L Dr</text><text x=\"108\" y=\"134\" text-anchor=\"start\" class=\"ts\">P and L Dr</text><line x1=\"192\" y1=\"6\" x2=\"192\" y2=\"139\" class=\"m\"/><text x=\"196\" y=\"20\" text-anchor=\"start\" class=\"tn\">Second home</text><text x=\"196\" y=\"39\" text-anchor=\"start\" class=\"ts\">asset</text><text x=\"196\" y=\"58\" text-anchor=\"start\" class=\"ts\">liability</text><text x=\"196\" y=\"77\" text-anchor=\"start\" class=\"ts\">asset</text><text x=\"196\" y=\"96\" text-anchor=\"start\" class=\"ts\">less machinery</text><text x=\"196\" y=\"115\" text-anchor=\"start\" class=\"ts\">less debtors</text><text x=\"196\" y=\"134\" text-anchor=\"start\" class=\"ts\">less debtors</text><line x1=\"4\" y1=\"25\" x2=\"296\" y2=\"25\" class=\"k1\"/><line x1=\"4\" y1=\"44\" x2=\"296\" y2=\"44\" class=\"m\"/><line x1=\"4\" y1=\"63\" x2=\"296\" y2=\"63\" class=\"m\"/><line x1=\"4\" y1=\"82\" x2=\"296\" y2=\"82\" class=\"m\"/><line x1=\"4\" y1=\"101\" x2=\"296\" y2=\"101\" class=\"m\"/><line x1=\"4\" y1=\"120\" x2=\"296\" y2=\"120\" class=\"m\"/></svg>",
          "cap": "Six adjustments, twelve effects"
        },
        {
          "move": "Do",
          "think": "Insurance from 1 July 2025 for a year: April, May and June 2026 are next year, 3 months. Depreciation 10% of 60,000. Further bad debts reduce debtors to 49,000, and the provision is 5% of that.",
          "write": "Prepaid insurance = 4,800 × 3 ÷ 12 = ₹1,200. Depreciation = ₹6,000. New provision = 5% × 49,000 = ₹2,450."
        },
        {
          "move": "Do",
          "think": "Trading account: wages become 10,000 + 2,000. Closing stock is on the credit side.",
          "write": "Gross profit = (1,60,000 + 25,000) − (20,000 + 1,00,000 + 12,000) = 1,85,000 − 1,32,000 = ₹53,000"
        },
        {
          "move": "Reason",
          "think": "The bad debts charge: the old provision of 2,000 is used up first, so the profit and loss account carries only bad debts plus further bad debts plus the new provision, less the old provision.",
          "write": "Charge = 1,000 + 1,000 + 2,450 − 2,000 = ₹2,450",
          "fig": "<svg viewBox=\"0 0 300 125\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Provision for Doubtful Debts A/c (₹)</text><text x=\"14\" y=\"34\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"286\" y=\"34\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"39\" x2=\"290\" y2=\"39\" class=\"k\"/><line x1=\"150\" y1=\"39\" x2=\"150\" y2=\"94\" class=\"k\"/><text x=\"14\" y=\"54\" text-anchor=\"start\" class=\"ts\">Bad debts (both)</text><text x=\"146\" y=\"54\" text-anchor=\"end\" class=\"ts\">2,000</text><text x=\"14\" y=\"69\" text-anchor=\"start\" class=\"ts\">Balance c/d (new)</text><text x=\"146\" y=\"69\" text-anchor=\"end\" class=\"ts\">2,450</text><text x=\"154\" y=\"54\" text-anchor=\"start\" class=\"ts\">Balance b/d (old)</text><text x=\"286\" y=\"54\" text-anchor=\"end\" class=\"ts\">2,000</text><text x=\"154\" y=\"69\" text-anchor=\"start\" class=\"ts\">Profit and loss</text><text x=\"286\" y=\"69\" text-anchor=\"end\" class=\"to\">2,450</text><line x1=\"98\" y1=\"73\" x2=\"146\" y2=\"73\" class=\"k1\"/><line x1=\"238\" y1=\"73\" x2=\"286\" y2=\"73\" class=\"k1\"/><text x=\"146\" y=\"87\" text-anchor=\"end\" class=\"tn\">4,450</text><text x=\"286\" y=\"87\" text-anchor=\"end\" class=\"tn\">4,450</text></svg>",
          "cap": "The provision account gives the charge as its balancing figure"
        },
        {
          "move": "Do",
          "think": "Profit and loss: salaries 22,000; insurance 4,800 − 1,200 = 3,600; depreciation 6,000; bad debts and provision 2,450.",
          "write": "Expenses = 22,000 + 3,600 + 6,000 + 2,450 = ₹34,050. Net profit = 53,000 − 34,050 = ₹18,950"
        },
        {
          "move": "Do",
          "think": "Balance sheet. Liabilities: capital plus net profit less drawings, creditors, outstanding wages. Assets: machinery less depreciation, closing stock, debtors less further bad debts and the new provision, prepaid insurance, cash.",
          "write": "Capital 1,00,000 + 18,950 − 12,000 = 1,06,950. Liabilities 1,06,950 + 30,000 + 2,000 = ₹1,38,950. Assets 54,000 + 25,000 + 46,550 + 1,200 + 12,200 = ₹1,38,950",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"18\" class=\"fn\"/><text x=\"8\" y=\"17\" text-anchor=\"start\" class=\"tn\">Liabilities</text><text x=\"154\" y=\"17\" text-anchor=\"start\" class=\"tn\">Assets</text><text x=\"146\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"292\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"ts\">Capital</text><text x=\"146\" y=\"34\" text-anchor=\"end\" class=\"ts\">1,06,950</text><text x=\"8\" y=\"49\" text-anchor=\"start\" class=\"ts\">Creditors</text><text x=\"146\" y=\"49\" text-anchor=\"end\" class=\"ts\">30,000</text><text x=\"8\" y=\"64\" text-anchor=\"start\" class=\"ts\">Wages due</text><text x=\"146\" y=\"64\" text-anchor=\"end\" class=\"to\">2,000</text><text x=\"154\" y=\"34\" text-anchor=\"start\" class=\"ts\">Machinery</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"to\">54,000</text><text x=\"154\" y=\"49\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"292\" y=\"49\" text-anchor=\"end\" class=\"to\">25,000</text><text x=\"154\" y=\"64\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"292\" y=\"64\" text-anchor=\"end\" class=\"to\">46,550</text><text x=\"154\" y=\"79\" text-anchor=\"start\" class=\"ts\">Prepaid ins.</text><text x=\"292\" y=\"79\" text-anchor=\"end\" class=\"to\">1,200</text><text x=\"154\" y=\"94\" text-anchor=\"start\" class=\"ts\">Cash</text><text x=\"292\" y=\"94\" text-anchor=\"end\" class=\"ts\">12,200</text><rect x=\"4\" y=\"101\" width=\"292\" height=\"19\" class=\"fs\"/><text x=\"8\" y=\"115\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"146\" y=\"115\" text-anchor=\"end\" class=\"tg\">1,38,950</text><text x=\"154\" y=\"115\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"292\" y=\"115\" text-anchor=\"end\" class=\"tg\">1,38,950</text><rect x=\"4\" y=\"4\" width=\"292\" height=\"116\" class=\"k1\"/><line x1=\"150\" y1=\"4\" x2=\"150\" y2=\"120\" class=\"k1\"/><line x1=\"4\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k1\"/><line x1=\"4\" y1=\"101\" x2=\"296\" y2=\"101\" class=\"k1\"/></svg>",
          "cap": "Balance sheet of Neha Traders: both sides ₹1,38,950"
        },
        {
          "move": "Check",
          "think": "Both sides agree at ₹1,38,950. Each adjustment was shown twice: outstanding wages in trading and as a liability, prepaid insurance in profit and loss and as an asset, depreciation in profit and loss and off machinery, the debtors items in profit and loss and off debtors, closing stock in trading and as an asset.",
          "write": "₹1,38,950 = ₹1,38,950 ✓"
        }
      ],
      "answer": "Gross profit ₹53,000; net profit ₹18,950; balance sheet total ₹1,38,950 (capital ₹1,06,950, creditors ₹30,000, outstanding wages ₹2,000; machinery ₹54,000, closing stock ₹25,000, debtors ₹46,550, prepaid insurance ₹1,200, cash ₹12,200).",
      "carry": "Give each adjustment its two homes before you draw the accounts, and let the balance sheet total tell you whether you missed one.",
      "fig": "<svg viewBox=\"0 0 300 205\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"18\" class=\"fn\"/><text x=\"8\" y=\"17\" text-anchor=\"start\" class=\"tn\">Debit</text><text x=\"154\" y=\"17\" text-anchor=\"start\" class=\"tn\">Credit</text><text x=\"146\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"292\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"ts\">Opening stock</text><text x=\"146\" y=\"34\" text-anchor=\"end\" class=\"ts\">20,000</text><text x=\"8\" y=\"49\" text-anchor=\"start\" class=\"ts\">Purchases</text><text x=\"146\" y=\"49\" text-anchor=\"end\" class=\"ts\">1,00,000</text><text x=\"8\" y=\"64\" text-anchor=\"start\" class=\"ts\">Wages</text><text x=\"146\" y=\"64\" text-anchor=\"end\" class=\"ts\">10,000</text><text x=\"8\" y=\"79\" text-anchor=\"start\" class=\"ts\">Salaries</text><text x=\"146\" y=\"79\" text-anchor=\"end\" class=\"ts\">22,000</text><text x=\"8\" y=\"94\" text-anchor=\"start\" class=\"ts\">Insurance</text><text x=\"146\" y=\"94\" text-anchor=\"end\" class=\"ts\">4,800</text><text x=\"8\" y=\"109\" text-anchor=\"start\" class=\"ts\">Bad debts</text><text x=\"146\" y=\"109\" text-anchor=\"end\" class=\"ts\">1,000</text><text x=\"8\" y=\"124\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"146\" y=\"124\" text-anchor=\"end\" class=\"ts\">50,000</text><text x=\"8\" y=\"139\" text-anchor=\"start\" class=\"ts\">Machinery</text><text x=\"146\" y=\"139\" text-anchor=\"end\" class=\"ts\">60,000</text><text x=\"8\" y=\"154\" text-anchor=\"start\" class=\"ts\">Cash</text><text x=\"146\" y=\"154\" text-anchor=\"end\" class=\"ts\">12,200</text><text x=\"8\" y=\"169\" text-anchor=\"start\" class=\"ts\">Drawings</text><text x=\"146\" y=\"169\" text-anchor=\"end\" class=\"ts\">12,000</text><text x=\"154\" y=\"34\" text-anchor=\"start\" class=\"ts\">Sales</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"ts\">1,60,000</text><text x=\"154\" y=\"49\" text-anchor=\"start\" class=\"ts\">Capital</text><text x=\"292\" y=\"49\" text-anchor=\"end\" class=\"ts\">1,00,000</text><text x=\"154\" y=\"64\" text-anchor=\"start\" class=\"ts\">Creditors</text><text x=\"292\" y=\"64\" text-anchor=\"end\" class=\"ts\">30,000</text><text x=\"154\" y=\"79\" text-anchor=\"start\" class=\"ts\">Provision (old)</text><text x=\"292\" y=\"79\" text-anchor=\"end\" class=\"ts\">2,000</text><rect x=\"4\" y=\"176\" width=\"292\" height=\"19\" class=\"fs\"/><text x=\"8\" y=\"190\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"146\" y=\"190\" text-anchor=\"end\" class=\"tn\">2,92,000</text><text x=\"154\" y=\"190\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"292\" y=\"190\" text-anchor=\"end\" class=\"tn\">2,92,000</text><rect x=\"4\" y=\"4\" width=\"292\" height=\"191\" class=\"k1\"/><line x1=\"150\" y1=\"4\" x2=\"150\" y2=\"195\" class=\"k1\"/><line x1=\"4\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k1\"/><line x1=\"4\" y1=\"176\" x2=\"296\" y2=\"176\" class=\"k1\"/></svg>",
      "cap": "Trial balance of Neha Traders, 31 March 2026"
    },
    {
      "title": "Goods that leave without a sale",
      "level": "Board 4 marks",
      "q": "Purchases in the trial balance are ₹1,50,000. Adjustments: goods costing ₹20,000 were destroyed by fire and the insurance company admitted a claim of ₹15,000, not yet received; the proprietor took goods costing ₹4,000 for personal use; goods costing ₹2,000 were given to the staff as Diwali gifts. Pass the journal entries and show the effects in the final accounts.",
      "hard": "Three different exits for goods, each with a different second effect, and the fire loss is split between the trading account, the profit and loss account and the balance sheet.",
      "steps": [
        {
          "move": "Recall",
          "think": "Goods that leave without being sold are taken out at cost, so the trading account shows only goods really sold or still in hand. Who received them decides the other side: the owner (drawings), the staff (staff welfare), the fire (a loss).",
          "write": "Goods out without a sale: at cost. Second effect depends on who got them."
        },
        {
          "move": "Reason",
          "think": "For the fire: credit the trading account with the full ₹20,000, so gross profit is the profit on goods actually sold. The insurer will pay ₹15,000, so that part is not a loss, it is an amount due. Only the rest is a loss.",
          "write": "Net loss by fire = 20,000 − 15,000 = ₹5,000 (profit and loss, debit). Claim ₹15,000: current asset.",
          "fig": "<svg viewBox=\"0 0 300 110\"><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Goods lost by fire ₹20,000</text><rect x=\"20\" y=\"30\" width=\"195\" height=\"30\" class=\"fg\"/><rect x=\"20\" y=\"30\" width=\"195\" height=\"30\" class=\"g\"/><rect x=\"215\" y=\"30\" width=\"65\" height=\"30\" class=\"fo\"/><rect x=\"215\" y=\"30\" width=\"65\" height=\"30\" class=\"a\"/><text x=\"117\" y=\"50\" text-anchor=\"middle\" class=\"tg\">claim 15,000</text><text x=\"247\" y=\"50\" text-anchor=\"middle\" class=\"to\">5,000</text><text x=\"117\" y=\"80\" text-anchor=\"middle\" class=\"ts\">asset: claim receivable</text><text x=\"247\" y=\"80\" text-anchor=\"middle\" class=\"ts\">P and L</text><text x=\"247\" y=\"94\" text-anchor=\"middle\" class=\"ts\">debit</text></svg>",
          "cap": "The fire loss splits into what the insurer pays and what the business bears"
        },
        {
          "move": "Do",
          "think": "Now the journal entries, one for each exit, plus the claim.",
          "write": "Loss by Fire A/c Dr 20,000 / To Trading A/c 20,000. Insurance Claim A/c Dr 15,000 and Profit and Loss A/c Dr 5,000 / To Loss by Fire A/c 20,000. Drawings A/c Dr 4,000 / To Purchases A/c 4,000. Staff Welfare Expenses A/c Dr 2,000 / To Purchases A/c 2,000."
        },
        {
          "move": "Do",
          "think": "Collect the effects in each statement.",
          "write": "Trading: purchases 1,50,000 − 4,000 − 2,000 = ₹1,44,000; credit by loss by fire ₹20,000. Profit and loss: loss by fire ₹5,000, staff welfare ₹2,000. Balance sheet: insurance claim receivable ₹15,000; drawings increased by ₹4,000.",
          "fig": "<svg viewBox=\"0 0 300 125\"><rect x=\"4\" y=\"6\" width=\"292\" height=\"22\" class=\"fn\"/><rect x=\"4\" y=\"6\" width=\"292\" height=\"66\" class=\"k1\"/><text x=\"8\" y=\"23\" text-anchor=\"start\" class=\"tn\">Trading</text><text x=\"8\" y=\"45\" text-anchor=\"start\" class=\"ts\">Purch. 1,44,000</text><text x=\"8\" y=\"67\" text-anchor=\"start\" class=\"ts\">By fire 20,000</text><line x1=\"96\" y1=\"6\" x2=\"96\" y2=\"72\" class=\"m\"/><text x=\"100\" y=\"23\" text-anchor=\"start\" class=\"tn\">P and L</text><text x=\"100\" y=\"45\" text-anchor=\"start\" class=\"ts\">Fire loss 5,000</text><text x=\"100\" y=\"67\" text-anchor=\"start\" class=\"ts\">Staff 2,000</text><line x1=\"196\" y1=\"6\" x2=\"196\" y2=\"72\" class=\"m\"/><text x=\"200\" y=\"23\" text-anchor=\"start\" class=\"tn\">Balance sheet</text><text x=\"200\" y=\"45\" text-anchor=\"start\" class=\"ts\">Claim 15,000</text><text x=\"200\" y=\"67\" text-anchor=\"start\" class=\"ts\">Drawings +4,000</text><line x1=\"4\" y1=\"28\" x2=\"296\" y2=\"28\" class=\"k1\"/><line x1=\"4\" y1=\"50\" x2=\"296\" y2=\"50\" class=\"m\"/><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tn\">The owner’s ₹4,000 never touches P and L</text></svg>",
          "cap": "Where each effect lands"
        },
        {
          "move": "Check",
          "think": "Every entry has equal debits and credits: 20,000 = 20,000; 15,000 + 5,000 = 20,000; 4,000 = 4,000; 2,000 = 2,000. The ₹4,000 taken by the owner never touches the profit and loss account, which is right: drawings reduce capital, not profit.",
          "write": "All four entries balance ✓"
        }
      ],
      "answer": "Trading account: purchases shown at ₹1,44,000 (less ₹4,000 drawings and ₹2,000 staff gifts) and credited with loss by fire ₹20,000. Profit and loss account: loss by fire ₹5,000 and staff welfare ₹2,000 debited. Balance sheet: insurance claim receivable ₹15,000 as a current asset; drawings increased by ₹4,000 and deducted from capital.",
      "carry": "Take goods out at cost, then ask who received them: the owner means drawings, the staff means an expense, a fire means a loss less any insurance claim.",
      "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"95\" y=\"6\" width=\"110\" height=\"40\" rx=\"7\" class=\"fs\"/><rect x=\"95\" y=\"6\" width=\"110\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"150\" y=\"23\" text-anchor=\"middle\" class=\"tn\">1,50,000</text><text x=\"150\" y=\"38\" text-anchor=\"middle\" class=\"ts\">purchases</text><line x1=\"120\" y1=\"48\" x2=\"50\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"180\" y1=\"48\" x2=\"250\" y2=\"92\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"4\" y=\"94\" width=\"92\" height=\"40\" rx=\"7\" class=\"fo\"/><rect x=\"4\" y=\"94\" width=\"92\" height=\"40\" rx=\"7\" class=\"a\"/><text x=\"50\" y=\"111\" text-anchor=\"middle\" class=\"to\">fire 20,000</text><text x=\"50\" y=\"126\" text-anchor=\"middle\" class=\"ts\">claim 15,000</text><rect x=\"104\" y=\"94\" width=\"92\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"104\" y=\"94\" width=\"92\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"150\" y=\"111\" text-anchor=\"middle\" class=\"tn\">owner 4,000</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"ts\">personal use</text><rect x=\"204\" y=\"94\" width=\"92\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"204\" y=\"94\" width=\"92\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"250\" y=\"111\" text-anchor=\"middle\" class=\"tn\">staff 2,000</text><text x=\"250\" y=\"126\" text-anchor=\"middle\" class=\"ts\">Diwali gifts</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">All at cost price</text></svg>",
      "cap": "Three ways goods left without being sold"
    },
    {
      "title": "Interest on capital, then the manager's commission",
      "level": "Board 4 marks · HOTS",
      "q": "Capital on 1 April 2025 was ₹3,00,000 and additional capital of ₹60,000 was brought in on 1 October 2025. Interest on capital is allowed at 6% p.a. The profit before interest on capital and the manager's commission is ₹1,45,800. The manager gets 5% of the net profit after charging such commission. Drawings were ₹30,000. Find the interest on capital, the commission, the net profit and the closing capital.",
      "hard": "Two charges, in the right order, and the commission is a percentage of a figure that already has the commission taken off it.",
      "steps": [
        {
          "move": "Read",
          "think": "Order matters. Interest on capital is charged first, because the commission is on net profit, and net profit comes after all charges. The commission is 'after charging such commission', so it is not simply 5% of the profit in hand.",
          "write": "Order: interest on capital, then manager's commission, then net profit."
        },
        {
          "move": "Do",
          "think": "Interest on capital runs only from the date the money came in. The original capital earned for 12 months, the additional capital for 6 months.",
          "write": "Interest = 3,00,000 × 6% + 60,000 × 6% × 6 ÷ 12 = 18,000 + 1,800 = ₹19,800"
        },
        {
          "move": "Idea",
          "think": "Profit left after interest is 1,45,800 − 19,800 = 1,26,000. This 1,26,000 is the net profit plus the commission. If net profit is 100 parts, commission is 5 parts, so 1,26,000 is 105 parts.",
          "write": "Commission $= 1{,}26{,}000 \\times \\dfrac{5}{105}$",
          "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Profit after interest ₹1,26,000 = 105 parts</text><rect x=\"20\" y=\"34\" width=\"247.6\" height=\"32\" class=\"fg\"/><rect x=\"20\" y=\"34\" width=\"247.6\" height=\"32\" class=\"g\"/><rect x=\"267.6\" y=\"34\" width=\"12.4\" height=\"32\" class=\"fo\"/><rect x=\"267.6\" y=\"34\" width=\"12.4\" height=\"32\" class=\"a\"/><text x=\"143\" y=\"55\" text-anchor=\"middle\" class=\"tg\">net profit: 100 parts</text><line x1=\"274\" y1=\"94\" x2=\"274\" y2=\"70\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"270\" y=\"106\" text-anchor=\"end\" class=\"to\">commission: 5 parts</text></svg>",
          "cap": "Net profit is 100 parts, commission 5 parts: together 105 parts"
        },
        {
          "move": "Do",
          "think": "Work it out, then net profit is what remains.",
          "write": "Commission = ₹6,000. Net profit = 1,26,000 − 6,000 = ₹1,20,000"
        },
        {
          "move": "Do",
          "think": "Interest on capital is added to capital, and the net profit too. Drawings come off.",
          "write": "Closing capital = 3,00,000 + 60,000 + 19,800 + 1,20,000 − 30,000 = ₹4,69,800"
        },
        {
          "move": "Check",
          "think": "5% of the net profit after commission: 5% of 1,20,000 = 6,000. That is the commission I found, so the 105 idea was right. Taking 5% of 1,26,000 would have given 6,300, which is too much.",
          "write": "5% × 1,20,000 = ₹6,000 ✓"
        }
      ],
      "answer": "Interest on capital ₹19,800; manager's commission ₹6,000; net profit ₹1,20,000; closing capital ₹4,69,800.",
      "carry": "Charge interest on capital before working a commission on net profit, and for a commission 'after charging such commission' divide by 100 + rate.",
      "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"20\" y1=\"100\" x2=\"280\" y2=\"100\" class=\"k1\"/><line x1=\"20\" y1=\"96\" x2=\"20\" y2=\"104\" class=\"k1\"/><line x1=\"41.7\" y1=\"96\" x2=\"41.7\" y2=\"104\" class=\"k1\"/><line x1=\"63.3\" y1=\"96\" x2=\"63.3\" y2=\"104\" class=\"k1\"/><line x1=\"85\" y1=\"96\" x2=\"85\" y2=\"104\" class=\"k1\"/><line x1=\"106.7\" y1=\"96\" x2=\"106.7\" y2=\"104\" class=\"k1\"/><line x1=\"128.3\" y1=\"96\" x2=\"128.3\" y2=\"104\" class=\"k1\"/><line x1=\"150\" y1=\"96\" x2=\"150\" y2=\"104\" class=\"k1\"/><line x1=\"171.7\" y1=\"96\" x2=\"171.7\" y2=\"104\" class=\"k1\"/><line x1=\"193.3\" y1=\"96\" x2=\"193.3\" y2=\"104\" class=\"k1\"/><line x1=\"215\" y1=\"96\" x2=\"215\" y2=\"104\" class=\"k1\"/><line x1=\"236.7\" y1=\"96\" x2=\"236.7\" y2=\"104\" class=\"k1\"/><line x1=\"258.3\" y1=\"96\" x2=\"258.3\" y2=\"104\" class=\"k1\"/><line x1=\"280\" y1=\"96\" x2=\"280\" y2=\"104\" class=\"k1\"/><text x=\"20\" y=\"117\" text-anchor=\"middle\" class=\"ts\">1 Apr</text><text x=\"150\" y=\"117\" text-anchor=\"middle\" class=\"ts\">1 Oct</text><text x=\"280\" y=\"117\" text-anchor=\"middle\" class=\"ts\">31 Mar</text><rect x=\"20\" y=\"52\" width=\"260\" height=\"20\" class=\"fn\"/><rect x=\"20\" y=\"52\" width=\"260\" height=\"20\" class=\"k1\"/><text x=\"150\" y=\"66\" text-anchor=\"middle\" class=\"tn\">capital ₹3,00,000 for 12 months</text><rect x=\"150\" y=\"76\" width=\"130\" height=\"18\" class=\"fo\"/><rect x=\"150\" y=\"76\" width=\"130\" height=\"18\" class=\"a\"/><text x=\"215\" y=\"89\" text-anchor=\"middle\" class=\"to\">6 months</text><text x=\"144\" y=\"89\" text-anchor=\"end\" class=\"to\">₹60,000 from 1 Oct</text><text x=\"150\" y=\"24\" text-anchor=\"middle\" class=\"tn\">Interest on capital at 6% p.a.</text></svg>",
      "cap": "The extra capital is in the business for 6 months only"
    }
  ],
  "stuck": [
    {
      "move": "Draw a timeline",
      "how": "For any payment that covers a period, draw the months and mark 31 March. The months after it are prepaid or received in advance.",
      "eg": "Insurance ₹12,000 paid on 1 October for a year: 6 months before 31 March, 6 after, so ₹6,000 is prepaid.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"30\" y=\"34\" width=\"120\" height=\"24\" class=\"fn\"/><rect x=\"30\" y=\"34\" width=\"120\" height=\"24\" class=\"k1\"/><rect x=\"150\" y=\"34\" width=\"120\" height=\"24\" class=\"fo\"/><rect x=\"150\" y=\"34\" width=\"120\" height=\"24\" class=\"a\"/><text x=\"90\" y=\"50\" text-anchor=\"middle\" class=\"tn\">used: 6,000</text><text x=\"210\" y=\"50\" text-anchor=\"middle\" class=\"to\">prepaid: 6,000</text><line x1=\"30\" y1=\"58\" x2=\"270\" y2=\"58\" class=\"k1\"/><line x1=\"30\" y1=\"54\" x2=\"30\" y2=\"62\" class=\"k1\"/><line x1=\"50\" y1=\"54\" x2=\"50\" y2=\"62\" class=\"k1\"/><line x1=\"70\" y1=\"54\" x2=\"70\" y2=\"62\" class=\"k1\"/><line x1=\"90\" y1=\"54\" x2=\"90\" y2=\"62\" class=\"k1\"/><line x1=\"110\" y1=\"54\" x2=\"110\" y2=\"62\" class=\"k1\"/><line x1=\"130\" y1=\"54\" x2=\"130\" y2=\"62\" class=\"k1\"/><line x1=\"150\" y1=\"54\" x2=\"150\" y2=\"62\" class=\"k1\"/><line x1=\"170\" y1=\"54\" x2=\"170\" y2=\"62\" class=\"k1\"/><line x1=\"190\" y1=\"54\" x2=\"190\" y2=\"62\" class=\"k1\"/><line x1=\"210\" y1=\"54\" x2=\"210\" y2=\"62\" class=\"k1\"/><line x1=\"230\" y1=\"54\" x2=\"230\" y2=\"62\" class=\"k1\"/><line x1=\"250\" y1=\"54\" x2=\"250\" y2=\"62\" class=\"k1\"/><line x1=\"270\" y1=\"54\" x2=\"270\" y2=\"62\" class=\"k1\"/><text x=\"30\" y=\"75\" text-anchor=\"middle\" class=\"ts\">1 Oct</text><text x=\"150\" y=\"75\" text-anchor=\"middle\" class=\"ts\">31 Mar</text><text x=\"270\" y=\"75\" text-anchor=\"middle\" class=\"ts\">30 Sep</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Insurance ₹12,000 for one year</text><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"ts\">the months after 31 March are an asset</text></svg>",
      "cap": "Six months used, six months paid in advance"
    },
    {
      "move": "Ask who owes whom",
      "how": "On 31 March, does someone owe the business, or does the business owe someone? The first is an asset, the second a liability.",
      "eg": "A tenant paid April's rent of ₹2,000 in March. The business owes the tenant a month of use, so rent received in advance is a liability.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"10\" y=\"40\" width=\"90\" height=\"40\" rx=\"7\" class=\"fs\"/><rect x=\"10\" y=\"40\" width=\"90\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"55\" y=\"57\" text-anchor=\"middle\" class=\"tn\">Tenant</text><text x=\"55\" y=\"72\" text-anchor=\"middle\" class=\"ts\">paid April rent</text><rect x=\"190\" y=\"40\" width=\"90\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"190\" y=\"40\" width=\"90\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"235\" y=\"57\" text-anchor=\"middle\" class=\"tn\">Business</text><text x=\"235\" y=\"72\" text-anchor=\"middle\" class=\"ts\">got ₹2,000</text><line x1=\"102\" y1=\"52\" x2=\"188\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"44\" text-anchor=\"middle\" class=\"ts\">₹2,000 in March</text><line x1=\"188\" y1=\"72\" x2=\"102\" y2=\"72\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"to\">owes one month of use</text><text x=\"145\" y=\"120\" text-anchor=\"middle\" class=\"tn\">Business owes: a liability</text></svg>",
      "cap": "The business owes the tenant a month"
    },
    {
      "move": "Draw the provision account",
      "how": "When bad debts and provisions get confusing, draw the provision for doubtful debts account as a T and let the balancing figure give the charge.",
      "eg": "Bad debts 3,000 + further 5,000 and new provision 5,000 on the debit side; old provision 4,000 on the credit side; balancing figure ₹9,000 to profit and loss.",
      "fig": "<svg viewBox=\"0 0 300 125\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Provision for Doubtful Debts A/c (₹)</text><text x=\"14\" y=\"34\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"286\" y=\"34\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"39\" x2=\"290\" y2=\"39\" class=\"k\"/><line x1=\"150\" y1=\"39\" x2=\"150\" y2=\"94\" class=\"k\"/><text x=\"14\" y=\"54\" text-anchor=\"start\" class=\"ts\">Bad debts</text><text x=\"146\" y=\"54\" text-anchor=\"end\" class=\"ts\">8,000</text><text x=\"14\" y=\"69\" text-anchor=\"start\" class=\"ts\">Balance c/d (new)</text><text x=\"146\" y=\"69\" text-anchor=\"end\" class=\"ts\">5,000</text><text x=\"154\" y=\"54\" text-anchor=\"start\" class=\"ts\">Balance b/d (old)</text><text x=\"286\" y=\"54\" text-anchor=\"end\" class=\"ts\">4,000</text><text x=\"154\" y=\"69\" text-anchor=\"start\" class=\"ts\">Profit and loss</text><text x=\"286\" y=\"69\" text-anchor=\"end\" class=\"to\">9,000</text><line x1=\"98\" y1=\"73\" x2=\"146\" y2=\"73\" class=\"k1\"/><line x1=\"238\" y1=\"73\" x2=\"286\" y2=\"73\" class=\"k1\"/><text x=\"146\" y=\"87\" text-anchor=\"end\" class=\"tn\">13,000</text><text x=\"286\" y=\"87\" text-anchor=\"end\" class=\"tn\">13,000</text><text x=\"150\" y=\"118\" text-anchor=\"middle\" class=\"ts\">bad debts 8,000 = 3,000 + 5,000 further</text></svg>",
      "cap": "The balancing figure is the charge to profit and loss"
    },
    {
      "move": "Hunt the one-sided entry",
      "how": "If the balance sheet does not agree, the difference is often one adjustment shown only once. Look for an item equal to the difference.",
      "eg": "Totals differ by ₹2,000 and outstanding wages are ₹2,000: wages were increased but the liability was not shown.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"30\" y=\"30\" width=\"90\" height=\"50\" class=\"fn\"/><rect x=\"30\" y=\"30\" width=\"90\" height=\"50\" class=\"k1\"/><text x=\"75\" y=\"52\" text-anchor=\"middle\" class=\"ts\">Liabilities</text><text x=\"75\" y=\"70\" text-anchor=\"middle\" class=\"tn\">1,36,950</text><rect x=\"170\" y=\"30\" width=\"90\" height=\"50\" class=\"fn\"/><rect x=\"170\" y=\"30\" width=\"90\" height=\"50\" class=\"k1\"/><text x=\"215\" y=\"52\" text-anchor=\"middle\" class=\"ts\">Assets</text><text x=\"215\" y=\"70\" text-anchor=\"middle\" class=\"tn\">1,38,950</text><text x=\"145\" y=\"60\" text-anchor=\"middle\" class=\"t\">≠</text><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"tr\">Totals do not agree</text><text x=\"145\" y=\"104\" text-anchor=\"middle\" class=\"to\">gap 2,000 = wages due 2,000</text><text x=\"145\" y=\"122\" text-anchor=\"middle\" class=\"ts\">liability side left out</text></svg>",
      "cap": "A ₹2,000 gap points to the ₹2,000 adjustment shown once"
    },
    {
      "move": "Test with round numbers",
      "how": "Try the rule on numbers so easy that you can see the answer, then use it on the real figures.",
      "eg": "Profit 110 and commission 10% after charging it: commission 10, net profit 100, and 10% of 100 is 10. So divide by 110, not 100.",
      "fig": "<svg viewBox=\"0 0 290 110\"><rect x=\"20\" y=\"34\" width=\"227\" height=\"32\" class=\"fg\"/><rect x=\"20\" y=\"34\" width=\"227\" height=\"32\" class=\"g\"/><rect x=\"247\" y=\"34\" width=\"23\" height=\"32\" class=\"fo\"/><rect x=\"247\" y=\"34\" width=\"23\" height=\"32\" class=\"a\"/><text x=\"133\" y=\"55\" text-anchor=\"middle\" class=\"tg\">net profit 100</text><text x=\"258\" y=\"55\" text-anchor=\"middle\" class=\"to\">10</text><text x=\"145\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Profit 110 before commission</text><text x=\"145\" y=\"96\" text-anchor=\"middle\" class=\"tn\">10% of 100 = 10 ✓</text></svg>",
      "cap": "With 110, the answer is easy to see: divide by 110"
    },
    {
      "move": "Work backwards from the account",
      "how": "If a final figure is given and the adjustment is missing, undo the steps in reverse.",
      "eg": "Insurance in the profit and loss account is ₹9,000 after deducting ₹3,000 prepaid, so the amount paid was 9,000 + 3,000 = ₹12,000.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"6\" y=\"30\" width=\"80\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"6\" y=\"30\" width=\"80\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"46\" y=\"47\" text-anchor=\"middle\" class=\"tn\">9,000</text><text x=\"46\" y=\"62\" text-anchor=\"middle\" class=\"ts\">in P and L</text><text x=\"98\" y=\"55\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"110\" y=\"30\" width=\"74\" height=\"40\" rx=\"7\" class=\"fo\"/><rect x=\"110\" y=\"30\" width=\"74\" height=\"40\" rx=\"7\" class=\"a\"/><text x=\"147\" y=\"47\" text-anchor=\"middle\" class=\"to\">3,000</text><text x=\"147\" y=\"62\" text-anchor=\"middle\" class=\"ts\">prepaid</text><text x=\"196\" y=\"55\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"208\" y=\"30\" width=\"78\" height=\"40\" rx=\"7\" class=\"fg\"/><rect x=\"208\" y=\"30\" width=\"78\" height=\"40\" rx=\"7\" class=\"g\"/><text x=\"247\" y=\"47\" text-anchor=\"middle\" class=\"tg\">12,000</text><text x=\"247\" y=\"62\" text-anchor=\"middle\" class=\"ts\">paid</text><text x=\"145\" y=\"92\" text-anchor=\"middle\" class=\"ts\">insurance</text></svg>",
      "cap": "Undo the deduction to find what was paid"
    }
  ],
  "checks": [
    "Every adjustment given outside the trial balance appears twice; items inside it appear once.",
    "Expenses: add outstanding, deduct prepaid. Incomes: add accrued, deduct received in advance.",
    "Debtors in the balance sheet: less further bad debts, then the doubtful debts provision, then the discount provision.",
    "The balance sheet must agree; if it does not, look for an adjustment equal to the difference that was shown only once."
  ],
  "life": {
    "examples": [
      {
        "title": "Outstanding expense",
        "q": "Electricity used in March 2026 costs ₹3,000. The bill is paid in April. The books close on 31 March 2026. Show the treatment.",
        "life": "A home electricity bill is for power already used: the meter is read after the period, and the bill is paid days or weeks after the month in which the power was used.",
        "solve": "The real thing says: the cost belongs to the month the power was used, not the day the bill is paid. Prove it: by the accrual concept, add ₹3,000 to electricity charges in the profit and loss account for 2025-26 and show outstanding electricity charges of ₹3,000 as a current liability. Entry: Electricity Charges A/c Dr ₹3,000, To Outstanding Electricity Charges A/c ₹3,000.",
        "cap": "Power used in March, bill paid in April",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"30\" width=\"60\" height=\"76\" rx=\"6\" class=\"fs\"/><rect x=\"20\" y=\"30\" width=\"60\" height=\"76\" rx=\"6\" class=\"k\"/><circle cx=\"50\" cy=\"58\" r=\"18\" class=\"fw\"/><circle cx=\"50\" cy=\"58\" r=\"18\" class=\"k1\"/><line x1=\"50\" y1=\"58\" x2=\"60\" y2=\"46\" class=\"a\"/><rect x=\"32\" y=\"84\" width=\"36\" height=\"12\" class=\"fw\"/><rect x=\"32\" y=\"84\" width=\"36\" height=\"12\" class=\"k1\"/><text x=\"50\" y=\"124\" text-anchor=\"middle\" class=\"ts\">meter</text><line x1=\"110\" y1=\"70\" x2=\"290\" y2=\"70\" class=\"k1\"/><line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"100\" class=\"a d\"/><text x=\"200\" y=\"32\" text-anchor=\"middle\" class=\"to\">31 March</text><text x=\"150\" y=\"62\" text-anchor=\"middle\" class=\"tn\">March: used</text><text x=\"252\" y=\"62\" text-anchor=\"middle\" class=\"tn\">April: paid</text><text x=\"150\" y=\"90\" text-anchor=\"middle\" class=\"ts\">₹3,000</text><text x=\"252\" y=\"90\" text-anchor=\"middle\" class=\"ts\">bill</text><text x=\"200\" y=\"128\" text-anchor=\"middle\" class=\"tr\">Expense of 2025-26</text><text x=\"200\" y=\"144\" text-anchor=\"middle\" class=\"tn\">and a liability on 31 March</text></svg>"
      },
      {
        "title": "Prepaid expense",
        "q": "Insurance of ₹12,000 was paid on 1 October 2025 for one year. Books close on 31 March 2026. Find the amount prepaid and show it.",
        "life": "A 12-month mobile or broadband plan bought in October still has months left to use on 31 March: those months are already paid for but not yet used.",
        "solve": "The real thing says: the months not yet used are something you still own. Prove it: from 1 October to 31 March is 6 months, so the expense for 2025-26 is 12,000 × 6 ÷ 12 = ₹6,000, debited to the profit and loss account. The other ₹6,000 (April to September 2026) is prepaid insurance, a current asset.",
        "cap": "Half the plan is still to be used after 31 March",
        "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"20\" y=\"24\" width=\"50\" height=\"92\" rx=\"8\" class=\"fn\"/><rect x=\"20\" y=\"24\" width=\"50\" height=\"92\" rx=\"8\" class=\"k\"/><rect x=\"28\" y=\"34\" width=\"34\" height=\"62\" class=\"fw\"/><rect x=\"28\" y=\"34\" width=\"34\" height=\"62\" class=\"k1\"/><circle cx=\"45\" cy=\"106\" r=\"4\" class=\"fw\"/><circle cx=\"45\" cy=\"106\" r=\"4\" class=\"k1\"/><text x=\"45\" y=\"134\" text-anchor=\"middle\" class=\"ts\">12-month plan</text><rect x=\"90\" y=\"50\" width=\"100\" height=\"26\" class=\"fn\"/><rect x=\"90\" y=\"50\" width=\"100\" height=\"26\" class=\"k1\"/><rect x=\"190\" y=\"50\" width=\"100\" height=\"26\" class=\"fo\"/><rect x=\"190\" y=\"50\" width=\"100\" height=\"26\" class=\"a\"/><text x=\"140\" y=\"67\" text-anchor=\"middle\" class=\"tn\">6 used</text><text x=\"240\" y=\"67\" text-anchor=\"middle\" class=\"to\">6 left</text><line x1=\"190\" y1=\"38\" x2=\"190\" y2=\"88\" class=\"a d\"/><text x=\"190\" y=\"30\" text-anchor=\"middle\" class=\"to\">31 March</text><text x=\"140\" y=\"100\" text-anchor=\"middle\" class=\"tn\">expense</text><text x=\"140\" y=\"116\" text-anchor=\"middle\" class=\"tn\">6,000</text><text x=\"240\" y=\"100\" text-anchor=\"middle\" class=\"to\">prepaid</text><text x=\"240\" y=\"116\" text-anchor=\"middle\" class=\"to\">6,000</text><text x=\"240\" y=\"132\" text-anchor=\"middle\" class=\"ts\">asset</text></svg>"
      },
      {
        "title": "Bad debts and provision for doubtful debts",
        "q": "Debtors ₹1,05,000; bad debts in the trial balance ₹3,000; old provision for doubtful debts ₹4,000. Adjustments: further bad debts ₹5,000 and a provision of 5% on debtors. Find the charge to the profit and loss account and the debtors shown in the balance sheet.",
        "life": "A kirana shop that sells on credit keeps an udhaar notebook. From experience the owner knows a few customers will never pay, so the owner expects to collect a little less than the notebook total.",
        "solve": "The real thing says: write off the debts that are surely lost, then keep aside a part of the rest for those that may be lost. Prove it: good debtors = 1,05,000 − 5,000 = ₹1,00,000; new provision = 5% of 1,00,000 = ₹5,000. Charge = 3,000 + 5,000 + 5,000 − 4,000 = ₹9,000. Debtors in the balance sheet = 1,05,000 − 5,000 − 5,000 = ₹95,000.",
        "cap": "The credit notebook: some names will never pay",
        "fig": "<svg viewBox=\"0 0 300 165\"><rect x=\"14\" y=\"14\" width=\"146\" height=\"124\" rx=\"4\" class=\"fw\"/><rect x=\"14\" y=\"14\" width=\"146\" height=\"124\" rx=\"4\" class=\"k\"/><line x1=\"30\" y1=\"14\" x2=\"30\" y2=\"138\" class=\"r\"/><text x=\"38\" y=\"38\" text-anchor=\"start\" class=\"ts\">Ravi</text><text x=\"152\" y=\"38\" text-anchor=\"end\" class=\"tn\">2,400</text><text x=\"38\" y=\"58\" text-anchor=\"start\" class=\"ts\">Salma</text><text x=\"152\" y=\"58\" text-anchor=\"end\" class=\"tn\">1,800</text><text x=\"38\" y=\"78\" text-anchor=\"start\" class=\"ts\">Gopal</text><text x=\"152\" y=\"78\" text-anchor=\"end\" class=\"tr\">5,000</text><line x1=\"36\" y1=\"74\" x2=\"156\" y2=\"74\" class=\"r\"/><text x=\"38\" y=\"98\" text-anchor=\"start\" class=\"ts\">Anita</text><text x=\"152\" y=\"98\" text-anchor=\"end\" class=\"tn\">2,200</text><text x=\"38\" y=\"118\" text-anchor=\"start\" class=\"ts\">Joseph</text><text x=\"152\" y=\"118\" text-anchor=\"end\" class=\"tn\">1,500</text><text x=\"87\" y=\"154\" text-anchor=\"middle\" class=\"ts\">udhaar notebook</text><text x=\"172\" y=\"36\" text-anchor=\"start\" class=\"tn\">Debtors 1,05,000</text><text x=\"172\" y=\"58\" text-anchor=\"start\" class=\"tr\">− bad 5,000</text><text x=\"172\" y=\"80\" text-anchor=\"start\" class=\"to\">− provision 5,000</text><line x1=\"172\" y1=\"90\" x2=\"294\" y2=\"90\" class=\"k1\"/><text x=\"172\" y=\"108\" text-anchor=\"start\" class=\"tg\">= 95,000</text><text x=\"172\" y=\"126\" text-anchor=\"start\" class=\"ts\">in the balance sheet</text></svg>"
      }
    ]
  }
};
