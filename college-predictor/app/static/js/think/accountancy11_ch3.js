/* Accountancy Studio (Class 11), Chapter 3 Recording of Transactions I: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "accountancy11",
  "id": "ch3",
  "model": {
    "name": "Name, type, rule, record, post",
    "idea": "Every transaction touches at least two accounts with equal and opposite effects. Name the accounts, decide what type each is, apply the rule of debit and credit to its increase or decrease, write the journal entry, then post it to the ledger and check that A = L + C still holds.",
    "steps": [
      {
        "k": "Name the accounts",
        "ask": "Which two (or more) accounts does this transaction change?",
        "tip": "Read every word: “by cheque” means Bank A/c, “on credit” means the person's account, goods for resale mean Purchases or Sales, an asset for use means its own account."
      },
      {
        "k": "Type each account",
        "ask": "Is each one an asset, a liability, capital, a revenue or an expense (or personal, real or nominal)?",
        "tip": "Drawings and capital are the owner's accounts. Outstanding and prepaid items are representative personal accounts."
      },
      {
        "k": "Apply the rule",
        "ask": "Does each account increase or decrease, and which side records that?",
        "tip": "Assets, expenses and drawings increase on the debit side. Liabilities, capital and revenue increase on the credit side. A decrease goes on the other side."
      },
      {
        "k": "Write the entry",
        "ask": "Debit line with Dr., credit line starting with To, narration starting with Being: and do the totals agree?",
        "tip": "In a compound entry several accounts may be debited or credited, but total debits must still equal total credits."
      },
      {
        "k": "Post and balance",
        "ask": "In each ledger account, does the particulars column name the other account, on the correct side?",
        "tip": "Debit side lines start with To, credit side lines with By. Balance c/d goes on the smaller side and comes down as Balance b/d on the other."
      },
      {
        "k": "Check with the equation",
        "ask": "After the transaction, do Assets still equal Liabilities + Capital?",
        "tip": "Both sides rise, both fall, or one item on a side rises while another on the same side falls by the same amount."
      }
    ],
    "cues": [
      [
        "paid or received by cheque",
        "Bank A/c, not Cash A/c"
      ],
      [
        "goods bought or sold, against furniture or a machine bought",
        "Purchases A/c or Sales A/c for goods; the asset's own account for anything bought for use"
      ],
      [
        "in full settlement",
        "a compound entry: clear the full amount and show the difference as discount allowed or discount received"
      ],
      [
        "goods taken by the owner, given as samples or lost by fire",
        "credit Purchases A/c at cost; debit Drawings, Advertisement, or Loss by Fire and the insurer's claim"
      ],
      [
        "list price less trade discount, with GST",
        "record the net price only; GST on the net price as Input or Output CGST and SGST, or IGST"
      ],
      [
        "show the effect on the accounting equation",
        "find the two items that move: both sides, or one up and one down on the same side"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"20\" y=\"2\" width=\"260\" height=\"24\" rx=\"6\" class=\"fw\"/><rect x=\"20\" y=\"2\" width=\"260\" height=\"24\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"18.5\" text-anchor=\"middle\" class=\"t\">Machine bought by cheque ₹40,000</text><line x1=\"120\" y1=\"27\" x2=\"84\" y2=\"36\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"180\" y1=\"27\" x2=\"216\" y2=\"36\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"4\" y=\"38\" width=\"142\" height=\"38\" rx=\"6\" class=\"fs\"/><rect x=\"4\" y=\"38\" width=\"142\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"75\" y=\"54\" text-anchor=\"middle\" class=\"tn\">Machinery A/c</text><text x=\"75\" y=\"69\" text-anchor=\"middle\" class=\"ts\">asset up: debit</text><rect x=\"154\" y=\"38\" width=\"142\" height=\"38\" rx=\"6\" class=\"fs\"/><rect x=\"154\" y=\"38\" width=\"142\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"225\" y=\"54\" text-anchor=\"middle\" class=\"tn\">Bank A/c</text><text x=\"225\" y=\"69\" text-anchor=\"middle\" class=\"ts\">asset down: credit</text><line x1=\"75\" y1=\"77\" x2=\"110\" y2=\"86\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"225\" y1=\"77\" x2=\"190\" y2=\"86\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"40\" y=\"88\" width=\"220\" height=\"34\" rx=\"6\" class=\"fn\"/><rect x=\"40\" y=\"88\" width=\"220\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"50\" y=\"102\" text-anchor=\"start\" class=\"tn\">Machinery A/c Dr</text><text x=\"250\" y=\"102\" text-anchor=\"end\" class=\"tn\">40,000</text><text x=\"74\" y=\"117\" text-anchor=\"start\" class=\"tn\">To Bank A/c</text><text x=\"250\" y=\"117\" text-anchor=\"end\" class=\"tn\">40,000</text><rect x=\"4\" y=\"144\" width=\"146\" height=\"14\" class=\"fo\"/><rect x=\"150\" y=\"185\" width=\"146\" height=\"14\" class=\"fo\"/><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"tn\">Machinery A/c</text><text x=\"6\" y=\"136\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"294\" y=\"136\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"141\" x2=\"296\" y2=\"141\" class=\"k\"/><line x1=\"150\" y1=\"141\" x2=\"150\" y2=\"159\" class=\"k\"/><text x=\"7\" y=\"155\" text-anchor=\"start\" class=\"ts\">To Bank</text><text x=\"147\" y=\"155\" text-anchor=\"end\" class=\"ts\">40,000</text><text x=\"150\" y=\"177\" text-anchor=\"middle\" class=\"tn\">Bank A/c</text><text x=\"6\" y=\"177\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"294\" y=\"177\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"182\" x2=\"296\" y2=\"182\" class=\"k\"/><line x1=\"150\" y1=\"182\" x2=\"150\" y2=\"200\" class=\"k\"/><text x=\"153\" y=\"196\" text-anchor=\"start\" class=\"ts\">By Machinery</text><text x=\"293\" y=\"196\" text-anchor=\"end\" class=\"ts\">40,000</text></svg>",
    "cap": "One transaction from words to the ledger: name, type, rule, record, post"
  },
  "critical": [
    {
      "type": "why",
      "q": "When the owner withdraws ₹5,000 cash for personal use, Drawings A/c is debited. Why debit, when money is going out of the business?",
      "hint": "Money going out is the effect on Cash. What happens to the owner's capital? Try both the modern rule and the golden rule for a personal account.",
      "answer": "Cash, an asset, falls, so Cash A/c is credited. The other effect is on the owner's claim: drawings reduce capital, and a decrease in capital is a debit, so Drawings A/c is debited. The golden rule agrees: Drawings is the owner's personal account and the owner receives the money, so debit the receiver. Both rules give Drawings A/c Dr ₹5,000, To Cash A/c ₹5,000.",
      "fig": "<svg viewBox=\"0 0 290 146\"><rect x=\"6\" y=\"20\" width=\"118\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"20\" width=\"118\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"65\" y=\"39\" text-anchor=\"middle\" class=\"tn\">Business</text><text x=\"65\" y=\"54\" text-anchor=\"middle\" class=\"ts\">cash falls</text><rect x=\"166\" y=\"20\" width=\"118\" height=\"44\" rx=\"6\" class=\"fw\"/><rect x=\"166\" y=\"20\" width=\"118\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"225\" y=\"39\" text-anchor=\"middle\" class=\"tn\">Owner</text><text x=\"225\" y=\"54\" text-anchor=\"middle\" class=\"ts\">personal use</text><line x1=\"126\" y1=\"42\" x2=\"163\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"145\" y=\"12\" text-anchor=\"middle\" class=\"to\">₹5,000 cash</text><rect x=\"20\" y=\"74\" width=\"250\" height=\"22\" class=\"fn\"/><rect x=\"20\" y=\"74\" width=\"250\" height=\"66\" class=\"k1\"/><line x1=\"20\" y1=\"96\" x2=\"270\" y2=\"96\" class=\"m\"/><line x1=\"20\" y1=\"118\" x2=\"270\" y2=\"118\" class=\"m\"/><line x1=\"140\" y1=\"74\" x2=\"140\" y2=\"140\" class=\"m\"/><text x=\"80\" y=\"89\" text-anchor=\"middle\" class=\"tn\">Account</text><text x=\"205\" y=\"89\" text-anchor=\"middle\" class=\"tn\">Debit or credit?</text><text x=\"24\" y=\"111\" text-anchor=\"start\" class=\"ts\">Cash A/c</text><text x=\"205\" y=\"111\" text-anchor=\"middle\" class=\"ts\">credit (asset down)</text><text x=\"24\" y=\"133\" text-anchor=\"start\" class=\"ts\">Drawings A/c</text><text x=\"205\" y=\"133\" text-anchor=\"middle\" class=\"to\">?</text></svg>",
      "cap": "Cash leaves the business. Whose claim falls?"
    },
    {
      "type": "predict",
      "q": "Which of these leaves the total of the accounting equation unchanged? (a) Furniture bought for cash ₹20,000. (b) ₹10,000 paid to a creditor. (c) A bank loan of ₹50,000 taken into the bank account. Predict before you work it out.",
      "hint": "For each one, place the two items that change on the equation. Are they on opposite sides, or on the same side?",
      "answer": "Only (a). Furniture (an asset) rises by ₹20,000 and cash (an asset) falls by ₹20,000: both changes are on the assets side, so the total does not change. In (b) cash falls and creditors fall, so both sides fall by ₹10,000. In (c) bank and loan both rise by ₹50,000. In all three cases the equation still balances, but only (a) keeps the totals the same.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"4\" y=\"6\" width=\"282\" height=\"24\" class=\"fn\"/><rect x=\"4\" y=\"6\" width=\"282\" height=\"96\" class=\"k1\"/><line x1=\"4\" y1=\"30\" x2=\"286\" y2=\"30\" class=\"m\"/><line x1=\"4\" y1=\"54\" x2=\"286\" y2=\"54\" class=\"m\"/><line x1=\"4\" y1=\"78\" x2=\"286\" y2=\"78\" class=\"m\"/><line x1=\"44\" y1=\"6\" x2=\"44\" y2=\"102\" class=\"m\"/><line x1=\"126\" y1=\"6\" x2=\"126\" y2=\"102\" class=\"m\"/><line x1=\"212\" y1=\"6\" x2=\"212\" y2=\"102\" class=\"m\"/><text x=\"85\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Assets</text><text x=\"169\" y=\"22\" text-anchor=\"middle\" class=\"tn\">L + C</text><text x=\"249\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Totals</text><text x=\"24\" y=\"46\" text-anchor=\"middle\" class=\"ts\">(a)</text><text x=\"85\" y=\"46\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"169\" y=\"46\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"249\" y=\"46\" text-anchor=\"middle\" class=\"ts\">same?</text><text x=\"24\" y=\"70\" text-anchor=\"middle\" class=\"ts\">(b)</text><text x=\"85\" y=\"70\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"169\" y=\"70\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"249\" y=\"70\" text-anchor=\"middle\" class=\"ts\">same?</text><text x=\"24\" y=\"94\" text-anchor=\"middle\" class=\"ts\">(c)</text><text x=\"85\" y=\"94\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"169\" y=\"94\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"249\" y=\"94\" text-anchor=\"middle\" class=\"ts\">same?</text><text x=\"145\" y=\"116\" text-anchor=\"middle\" class=\"ts\">A = L + C must hold after every one</text></svg>",
      "cap": "Follow both sides of the equation for each"
    },
    {
      "type": "flaw",
      "q": "Office furniture of ₹25,000 is bought on credit from Sharma Furniture. A student writes: Purchases A/c Dr ₹25,000, To Sharma Furniture ₹25,000. Find the flaw.",
      "hint": "Is the furniture going to be sold to customers, or kept and used in the office?",
      "answer": "Purchases A/c is used only for goods bought for resale. This furniture is bought for use in the office for years, so it is a non-current asset and must be debited to Furniture A/c. The correct entry is Furniture A/c Dr ₹25,000, To Sharma Furniture ₹25,000. Debiting Purchases would overstate the cost of goods sold, understate profit and leave the furniture out of the assets.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"4\" y=\"10\" width=\"134\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"4\" y=\"10\" width=\"134\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"71\" y=\"29\" text-anchor=\"middle\" class=\"tn\">Goods for resale</text><text x=\"71\" y=\"44\" text-anchor=\"middle\" class=\"ts\">sold to customers</text><rect x=\"152\" y=\"10\" width=\"134\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"152\" y=\"10\" width=\"134\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"219\" y=\"29\" text-anchor=\"middle\" class=\"tn\">Office furniture</text><text x=\"219\" y=\"44\" text-anchor=\"middle\" class=\"ts\">used for years</text><line x1=\"71\" y1=\"56\" x2=\"71\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"219\" y1=\"56\" x2=\"219\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"4\" y=\"78\" width=\"134\" height=\"34\" rx=\"6\" class=\"fg\"/><rect x=\"4\" y=\"78\" width=\"134\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"71\" y=\"99.5\" text-anchor=\"middle\" class=\"tg\">Purchases A/c</text><rect x=\"152\" y=\"78\" width=\"134\" height=\"34\" rx=\"6\" class=\"fo\"/><rect x=\"152\" y=\"78\" width=\"134\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"219\" y=\"99.5\" text-anchor=\"middle\" class=\"to\">? A/c</text><text x=\"145\" y=\"126\" text-anchor=\"middle\" class=\"ts\">What will the business do with it?</text></svg>",
      "cap": "Same seller, two very different things bought"
    },
    {
      "type": "compare",
      "q": "Rent of ₹8,000 is paid by cheque. Work out the entry using the modern rules and using the golden rules. Compare: do they agree?",
      "hint": "Modern: what type is Rent, and what type is Bank? Traditional: is Rent personal, real or nominal, and is the bank account personal or real?",
      "answer": "Modern rules: Rent is an expense that increases, so debit; Bank balance is an asset that decreases, so credit. Golden rules: Rent is a nominal account, debit all expenses; the bank is an artificial person who gives the money, so credit the giver (the bank account is personal, not real). Both approaches give Rent A/c Dr ₹8,000, To Bank A/c ₹8,000. They must always agree; if they do not, an account has been typed wrongly.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"4\" y=\"6\" width=\"282\" height=\"24\" class=\"fn\"/><rect x=\"4\" y=\"6\" width=\"282\" height=\"72\" class=\"k1\"/><line x1=\"4\" y1=\"30\" x2=\"286\" y2=\"30\" class=\"m\"/><line x1=\"4\" y1=\"54\" x2=\"286\" y2=\"54\" class=\"m\"/><line x1=\"68\" y1=\"6\" x2=\"68\" y2=\"78\" class=\"m\"/><line x1=\"166\" y1=\"6\" x2=\"166\" y2=\"78\" class=\"m\"/><text x=\"36\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Account</text><text x=\"117\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Modern rule</text><text x=\"226\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Golden rule</text><text x=\"8\" y=\"46\" text-anchor=\"start\" class=\"tn\">Rent</text><text x=\"117\" y=\"46\" text-anchor=\"middle\" class=\"ts\">expense: ?</text><text x=\"226\" y=\"46\" text-anchor=\"middle\" class=\"ts\">nominal: ?</text><text x=\"8\" y=\"70\" text-anchor=\"start\" class=\"tn\">Bank</text><text x=\"117\" y=\"70\" text-anchor=\"middle\" class=\"ts\">asset: ?</text><text x=\"226\" y=\"70\" text-anchor=\"middle\" class=\"ts\">personal: ?</text><text x=\"145\" y=\"96\" text-anchor=\"middle\" class=\"ts\">Do the two columns give the same entry?</text></svg>",
      "cap": "Type each account under both systems, then compare"
    },
    {
      "type": "whatif",
      "q": "Goods costing ₹12,000 are sold for ₹18,000 in cash. Show the effect on the accounting equation. What if the same goods had been sold on credit to Anil instead?",
      "hint": "Stock leaves at cost, money comes in at the selling price. Where does the difference go? On credit, which asset comes in instead of cash?",
      "answer": "Cash sale: cash rises by ₹18,000 and stock falls by ₹12,000, so assets rise by ₹6,000; the profit of ₹6,000 belongs to the owner, so capital rises by ₹6,000. On credit: Anil becomes a debtor for ₹18,000 instead of cash coming in; stock still falls by ₹12,000 and capital still rises by ₹6,000. The totals are the same either way; only the asset that comes in is different (debtors instead of cash).",
      "fig": "<svg viewBox=\"0 0 290 106\"><rect x=\"4\" y=\"6\" width=\"282\" height=\"24\" class=\"fn\"/><rect x=\"4\" y=\"6\" width=\"282\" height=\"72\" class=\"k1\"/><line x1=\"4\" y1=\"30\" x2=\"286\" y2=\"30\" class=\"m\"/><line x1=\"4\" y1=\"54\" x2=\"286\" y2=\"54\" class=\"m\"/><line x1=\"68\" y1=\"6\" x2=\"68\" y2=\"78\" class=\"m\"/><line x1=\"116\" y1=\"6\" x2=\"116\" y2=\"78\" class=\"m\"/><line x1=\"174\" y1=\"6\" x2=\"174\" y2=\"78\" class=\"m\"/><line x1=\"226\" y1=\"6\" x2=\"226\" y2=\"78\" class=\"m\"/><text x=\"92\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Cash</text><text x=\"145\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Debtors</text><text x=\"200\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Stock</text><text x=\"256\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Capital</text><text x=\"8\" y=\"46\" text-anchor=\"start\" class=\"ts\">Cash sale</text><text x=\"92\" y=\"46\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"200\" y=\"46\" text-anchor=\"middle\" class=\"ts\">−12,000</text><text x=\"256\" y=\"46\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"8\" y=\"70\" text-anchor=\"start\" class=\"ts\">On credit</text><text x=\"92\" y=\"70\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"145\" y=\"70\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"200\" y=\"70\" text-anchor=\"middle\" class=\"ts\">−12,000</text><text x=\"256\" y=\"70\" text-anchor=\"middle\" class=\"ts\">?</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"ts\">Stock leaves at cost; what comes in?</text></svg>",
      "cap": "Only one asset in the row changes"
    },
    {
      "type": "real",
      "q": "When you deposit money in your bank account, your passbook shows it in the credit (deposits) column. But when a business deposits cash, its own books debit Bank A/c. Why are the sides opposite?",
      "hint": "Each record is kept from its own owner's point of view. To the bank, is your money something it owns or something it owes?",
      "answer": "The passbook is a copy of your account in the bank's books. To the bank, your deposit is money it owes you, a liability, and a liability increases on the credit side. In the business's own books, the bank balance is an asset (money the bank holds for the business), and an asset increases on the debit side. The same deposit is a credit in the bank's books and a debit in the depositor's books, because each records it from its own point of view.",
      "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"4\" y=\"12\" text-anchor=\"start\" class=\"to\">In the bank’s books</text><text x=\"145\" y=\"30\" text-anchor=\"middle\" class=\"tn\">Your A/c</text><text x=\"6\" y=\"30\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"284\" y=\"30\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"35\" x2=\"286\" y2=\"35\" class=\"k\"/><line x1=\"145\" y1=\"35\" x2=\"145\" y2=\"53\" class=\"k\"/><text x=\"148\" y=\"49\" text-anchor=\"start\" class=\"ts\">By Cash</text><text x=\"283\" y=\"49\" text-anchor=\"end\" class=\"ts\">10,000</text><text x=\"4\" y=\"72\" text-anchor=\"start\" class=\"to\">In your own books</text><text x=\"145\" y=\"90\" text-anchor=\"middle\" class=\"tn\">Bank A/c</text><text x=\"6\" y=\"90\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"284\" y=\"90\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"95\" x2=\"286\" y2=\"95\" class=\"k\"/><line x1=\"145\" y1=\"95\" x2=\"145\" y2=\"113\" class=\"k\"/><text x=\"7\" y=\"109\" text-anchor=\"start\" class=\"ts\">To Cash</text><text x=\"142\" y=\"109\" text-anchor=\"end\" class=\"ts\">10,000</text><text x=\"145\" y=\"134\" text-anchor=\"middle\" class=\"ts\">Asset or liability, from whose side?</text></svg>",
      "cap": "One deposit of ₹10,000, two sets of books"
    },
    {
      "type": "why",
      "q": "In a ledger account, the particulars column always names the other account of the entry, never the account itself. Why is it done this way?",
      "hint": "Suppose you are looking at Cash A/c alone and see an amount of ₹5,000 on the credit side. What would you want to know about it?",
      "answer": "Writing the account's own name would add nothing, because you already know which account you are looking at. Naming the other account tells you where the other half of the double entry is, so every amount can be traced and checked. For example, “By Rent” on the credit side of Cash A/c says that cash went out to pay rent, and you will find the matching debit in Rent A/c.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"145\" y=\"26\" width=\"141\" height=\"14\" class=\"fo\"/><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Cash A/c</text><text x=\"6\" y=\"18\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"284\" y=\"18\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"23\" x2=\"286\" y2=\"23\" class=\"k\"/><line x1=\"145\" y1=\"23\" x2=\"145\" y2=\"41\" class=\"k\"/><text x=\"148\" y=\"37\" text-anchor=\"start\" class=\"ts\">By ?</text><text x=\"283\" y=\"37\" text-anchor=\"end\" class=\"ts\">3,000</text><rect x=\"4\" y=\"84\" width=\"141\" height=\"14\" class=\"fo\"/><text x=\"145\" y=\"76\" text-anchor=\"middle\" class=\"tn\">Rent A/c</text><text x=\"6\" y=\"76\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"284\" y=\"76\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"81\" x2=\"286\" y2=\"81\" class=\"k\"/><line x1=\"145\" y1=\"81\" x2=\"145\" y2=\"99\" class=\"k\"/><text x=\"7\" y=\"95\" text-anchor=\"start\" class=\"ts\">To ?</text><text x=\"142\" y=\"95\" text-anchor=\"end\" class=\"ts\">3,000</text><text x=\"145\" y=\"116\" text-anchor=\"middle\" class=\"ts\">one payment, two halves</text></svg>",
      "cap": "Fill the blanks. What does each one tell a reader?"
    },
    {
      "type": "flaw",
      "q": "Kavita Traders owes ₹29,500 and pays ₹29,000 in cash in full settlement. A student writes: Cash A/c Dr ₹29,000, To Kavita Traders ₹29,000. Find the flaw.",
      "hint": "After this entry, what balance would Kavita Traders' account still show? Has she really settled her account?",
      "answer": "After that entry Kavita Traders' account would still show ₹500 due, though the debt is fully settled. Her account must be credited with the full ₹29,500. The ₹500 the business gave up is a discount allowed, a loss, which is debited. Correct entry: Cash A/c Dr ₹29,000, Discount Allowed A/c Dr ₹500, To Kavita Traders ₹29,500.",
      "fig": "<svg viewBox=\"0 0 290 120\"><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Kavita Traders A/c</text><text x=\"12\" y=\"18\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"278\" y=\"18\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"23\" x2=\"280\" y2=\"23\" class=\"k\"/><line x1=\"145\" y1=\"23\" x2=\"145\" y2=\"41\" class=\"k\"/><text x=\"13\" y=\"37\" text-anchor=\"start\" class=\"ts\">To Balance b/d</text><text x=\"142\" y=\"37\" text-anchor=\"end\" class=\"ts\">29,500</text><text x=\"148\" y=\"37\" text-anchor=\"start\" class=\"ts\">By Cash</text><text x=\"277\" y=\"37\" text-anchor=\"end\" class=\"ts\">29,000</text><rect x=\"60\" y=\"60\" width=\"170\" height=\"28\" rx=\"6\" class=\"fo\"/><rect x=\"60\" y=\"60\" width=\"170\" height=\"28\" rx=\"6\" class=\"k1\"/><text x=\"145\" y=\"79\" text-anchor=\"middle\" class=\"to\">Still ₹500 owed?</text><text x=\"145\" y=\"110\" text-anchor=\"middle\" class=\"ts\">The debt was settled in full</text></svg>",
      "cap": "Kavita Traders’ account after the student’s entry"
    }
  ],
  "worked": [
    {
      "title": "Six transactions on the accounting equation",
      "level": "Board 4 to 6 marks",
      "q": "Show the effect of these transactions of Nisha's Bakery on the accounting equation: (1) Nisha started with cash ₹1,50,000 and an oven worth ₹50,000. (2) Bought goods on credit from Singh Suppliers ₹40,000. (3) Sold goods costing ₹24,000 for ₹36,000 cash. (4) Paid rent ₹6,000 in cash. (5) Paid Singh Suppliers ₹25,000 in cash. (6) Nisha took goods costing ₹2,000 for home use.",
      "hard": "Transactions 3, 4 and 6 change capital without the owner bringing or taking money in the usual way, and the sale changes three items at once. One wrong sign and the equation stops balancing.",
      "steps": [
        {
          "move": "Picture",
          "think": "I will set up columns: Cash, Oven and Stock on the assets side; Creditors and Capital on the other. After each line I will add both sides.",
          "write": "Assets (Cash + Oven + Stock) = Liabilities (Creditors) + Capital"
        },
        {
          "move": "Do",
          "think": "(1) Both cash and the oven come in, and capital is their total. (2) Stock and creditors rise together.",
          "write": "(1) Cash 1,50,000, Oven 50,000 = Capital 2,00,000. (2) Stock +40,000 = Creditors +40,000. Totals ₹2,40,000 = ₹2,40,000."
        },
        {
          "move": "Reason",
          "think": "(3) is the tricky one. Cash comes in at the selling price, stock goes out at cost, and the difference of ₹12,000 is profit, which belongs to Nisha, so capital rises.",
          "write": "(3) Cash +36,000, Stock −24,000 = Capital +12,000. Totals ₹2,52,000 = ₹2,52,000.",
          "fig": "<svg viewBox=\"0 0 300 128\"><rect x=\"4\" y=\"8\" width=\"140\" height=\"44\" rx=\"6\" class=\"fg\"/><rect x=\"4\" y=\"8\" width=\"140\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"74\" y=\"27\" text-anchor=\"middle\" class=\"tg\">Cash +36,000</text><text x=\"74\" y=\"42\" text-anchor=\"middle\" class=\"ts\">selling price</text><rect x=\"4\" y=\"64\" width=\"140\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"4\" y=\"64\" width=\"140\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"74\" y=\"83\" text-anchor=\"middle\" class=\"tr\">Stock −24,000</text><text x=\"74\" y=\"98\" text-anchor=\"middle\" class=\"ts\">cost</text><line x1=\"146\" y1=\"30\" x2=\"176\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"146\" y1=\"86\" x2=\"176\" y2=\"66\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"178\" y=\"36\" width=\"118\" height=\"44\" rx=\"6\" class=\"fo\"/><rect x=\"178\" y=\"36\" width=\"118\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"237\" y=\"55\" text-anchor=\"middle\" class=\"to\">Capital +12,000</text><text x=\"237\" y=\"70\" text-anchor=\"middle\" class=\"ts\">profit</text><text x=\"150\" y=\"124\" text-anchor=\"middle\" class=\"tn\">Assets +12,000 = Capital +12,000</text></svg>",
          "cap": "Cash in at selling price, stock out at cost, profit to capital"
        },
        {
          "move": "Do",
          "think": "(4) Rent is an expense: cash falls and capital falls. (5) Paying a creditor lowers cash and creditors. (6) Goods taken by the owner are drawings, at cost: stock and capital fall.",
          "write": "(4) Cash −6,000 = Capital −6,000. (5) Cash −25,000 = Creditors −25,000. (6) Stock −2,000 = Capital −2,000."
        },
        {
          "move": "Do",
          "think": "Now the closing figures in each column.",
          "write": "Cash 1,55,000 + Oven 50,000 + Stock 14,000 = ₹2,19,000. Creditors 15,000 + Capital 2,04,000 = ₹2,19,000.",
          "fig": "<svg viewBox=\"0 0 300 186\"><rect x=\"1\" y=\"4\" width=\"298\" height=\"18\" class=\"fn\"/><rect x=\"31\" y=\"130\" width=\"54\" height=\"18\" class=\"fg\"/><rect x=\"85\" y=\"130\" width=\"48\" height=\"18\" class=\"fg\"/><rect x=\"133\" y=\"130\" width=\"52\" height=\"18\" class=\"fg\"/><rect x=\"185\" y=\"130\" width=\"52\" height=\"18\" class=\"fg\"/><rect x=\"237\" y=\"130\" width=\"62\" height=\"18\" class=\"fg\"/><rect x=\"1\" y=\"4\" width=\"298\" height=\"144\" class=\"k1\"/><line x1=\"1\" y1=\"22\" x2=\"299\" y2=\"22\" class=\"m\"/><line x1=\"1\" y1=\"40\" x2=\"299\" y2=\"40\" class=\"m\"/><line x1=\"1\" y1=\"58\" x2=\"299\" y2=\"58\" class=\"m\"/><line x1=\"1\" y1=\"76\" x2=\"299\" y2=\"76\" class=\"m\"/><line x1=\"1\" y1=\"94\" x2=\"299\" y2=\"94\" class=\"m\"/><line x1=\"1\" y1=\"112\" x2=\"299\" y2=\"112\" class=\"m\"/><line x1=\"1\" y1=\"130\" x2=\"299\" y2=\"130\" class=\"k1\"/><line x1=\"31\" y1=\"4\" x2=\"31\" y2=\"148\" class=\"m\"/><line x1=\"85\" y1=\"4\" x2=\"85\" y2=\"148\" class=\"m\"/><line x1=\"133\" y1=\"4\" x2=\"133\" y2=\"148\" class=\"m\"/><line x1=\"185\" y1=\"4\" x2=\"185\" y2=\"148\" class=\"m\"/><line x1=\"237\" y1=\"4\" x2=\"237\" y2=\"148\" class=\"m\"/><text x=\"58\" y=\"17\" text-anchor=\"middle\" class=\"tn\">Cash</text><text x=\"109\" y=\"17\" text-anchor=\"middle\" class=\"tn\">Oven</text><text x=\"159\" y=\"17\" text-anchor=\"middle\" class=\"tn\">Stock</text><text x=\"211\" y=\"17\" text-anchor=\"middle\" class=\"tn\">Cred.</text><text x=\"268\" y=\"17\" text-anchor=\"middle\" class=\"tn\">Capital</text><text x=\"16\" y=\"35\" text-anchor=\"middle\" class=\"ts\">(1)</text><text x=\"58\" y=\"35\" text-anchor=\"middle\" class=\"ts\">1,50,000</text><text x=\"109\" y=\"35\" text-anchor=\"middle\" class=\"ts\">50,000</text><text x=\"268\" y=\"35\" text-anchor=\"middle\" class=\"ts\">2,00,000</text><text x=\"16\" y=\"53\" text-anchor=\"middle\" class=\"ts\">(2)</text><text x=\"159\" y=\"53\" text-anchor=\"middle\" class=\"ts\">+40,000</text><text x=\"211\" y=\"53\" text-anchor=\"middle\" class=\"ts\">+40,000</text><text x=\"16\" y=\"71\" text-anchor=\"middle\" class=\"ts\">(3)</text><text x=\"58\" y=\"71\" text-anchor=\"middle\" class=\"ts\">+36,000</text><text x=\"159\" y=\"71\" text-anchor=\"middle\" class=\"ts\">−24,000</text><text x=\"268\" y=\"71\" text-anchor=\"middle\" class=\"ts\">+12,000</text><text x=\"16\" y=\"89\" text-anchor=\"middle\" class=\"ts\">(4)</text><text x=\"58\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−6,000</text><text x=\"268\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−6,000</text><text x=\"16\" y=\"107\" text-anchor=\"middle\" class=\"ts\">(5)</text><text x=\"58\" y=\"107\" text-anchor=\"middle\" class=\"ts\">−25,000</text><text x=\"211\" y=\"107\" text-anchor=\"middle\" class=\"ts\">−25,000</text><text x=\"16\" y=\"125\" text-anchor=\"middle\" class=\"ts\">(6)</text><text x=\"159\" y=\"125\" text-anchor=\"middle\" class=\"ts\">−2,000</text><text x=\"268\" y=\"125\" text-anchor=\"middle\" class=\"ts\">−2,000</text><text x=\"16\" y=\"143\" text-anchor=\"middle\" class=\"ts\">End</text><text x=\"58\" y=\"143\" text-anchor=\"middle\" class=\"ts\">1,55,000</text><text x=\"109\" y=\"143\" text-anchor=\"middle\" class=\"ts\">50,000</text><text x=\"159\" y=\"143\" text-anchor=\"middle\" class=\"ts\">14,000</text><text x=\"211\" y=\"143\" text-anchor=\"middle\" class=\"ts\">15,000</text><text x=\"268\" y=\"143\" text-anchor=\"middle\" class=\"ts\">2,04,000</text><line x1=\"185\" y1=\"4\" x2=\"185\" y2=\"148\" class=\"k\"/><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"tg\">₹2,19,000 = ₹2,19,000</text></svg>",
          "cap": "Every column added; both sides come to ₹2,19,000"
        },
        {
          "move": "Check",
          "think": "Capital check: 2,00,000 + profit 12,000 − rent 6,000 − drawings 2,000 = 2,04,000. And both sides are ₹2,19,000, so every transaction had two equal effects.",
          "write": "2,00,000 + 12,000 − 6,000 − 2,000 = ₹2,04,000 ✓  and  ₹2,19,000 = ₹2,19,000 ✓"
        }
      ],
      "answer": "Closing position: Cash ₹1,55,000 + Oven ₹50,000 + Stock ₹14,000 = ₹2,19,000 = Creditors ₹15,000 + Capital ₹2,04,000. The equation balances after every transaction.",
      "carry": "On a sale, stock leaves at cost and cash or debtors come in at the selling price; the difference is profit and goes to capital. Expenses and drawings lower capital directly.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"1\" y=\"6\" width=\"298\" height=\"18\" class=\"fn\"/><rect x=\"1\" y=\"6\" width=\"298\" height=\"126\" class=\"k1\"/><line x1=\"1\" y1=\"24\" x2=\"299\" y2=\"24\" class=\"m\"/><line x1=\"1\" y1=\"42\" x2=\"299\" y2=\"42\" class=\"m\"/><line x1=\"1\" y1=\"60\" x2=\"299\" y2=\"60\" class=\"m\"/><line x1=\"1\" y1=\"78\" x2=\"299\" y2=\"78\" class=\"m\"/><line x1=\"1\" y1=\"96\" x2=\"299\" y2=\"96\" class=\"m\"/><line x1=\"1\" y1=\"114\" x2=\"299\" y2=\"114\" class=\"m\"/><line x1=\"31\" y1=\"6\" x2=\"31\" y2=\"132\" class=\"m\"/><line x1=\"85\" y1=\"6\" x2=\"85\" y2=\"132\" class=\"m\"/><line x1=\"133\" y1=\"6\" x2=\"133\" y2=\"132\" class=\"m\"/><line x1=\"185\" y1=\"6\" x2=\"185\" y2=\"132\" class=\"m\"/><line x1=\"237\" y1=\"6\" x2=\"237\" y2=\"132\" class=\"m\"/><text x=\"58\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Cash</text><text x=\"109\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Oven</text><text x=\"159\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Stock</text><text x=\"211\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Cred.</text><text x=\"268\" y=\"19\" text-anchor=\"middle\" class=\"tn\">Capital</text><text x=\"16\" y=\"37\" text-anchor=\"middle\" class=\"ts\">(1)</text><text x=\"16\" y=\"55\" text-anchor=\"middle\" class=\"ts\">(2)</text><text x=\"16\" y=\"73\" text-anchor=\"middle\" class=\"ts\">(3)</text><text x=\"16\" y=\"91\" text-anchor=\"middle\" class=\"ts\">(4)</text><text x=\"16\" y=\"109\" text-anchor=\"middle\" class=\"ts\">(5)</text><text x=\"16\" y=\"127\" text-anchor=\"middle\" class=\"ts\">(6)</text><line x1=\"185\" y1=\"6\" x2=\"185\" y2=\"132\" class=\"k\"/><text x=\"108\" y=\"146\" text-anchor=\"middle\" class=\"tn\">Assets</text><text x=\"185\" y=\"146\" text-anchor=\"middle\" class=\"tn\">=</text><text x=\"246\" y=\"146\" text-anchor=\"middle\" class=\"ts\">Liab. + Capital</text></svg>",
      "cap": "One row for each transaction; both sides added after every row"
    },
    {
      "title": "Journal entries with GST, settlement and a fire",
      "level": "Board 6 marks · HOTS",
      "q": "Journalise in the books of Sana Traders, Lucknow (GST rates are examples): (a) Bought goods of list price ₹60,000 from Patel Brothers, Kanpur, on credit, less 10% trade discount, plus CGST 9% and SGST 9%. (b) Paid Patel Brothers ₹63,500 by cheque in full settlement. (c) Goods costing ₹9,000 were destroyed by fire; the insurance company admitted a claim of ₹6,500. (d) Sold goods for ₹30,000 on credit to Rao and Company, Pune (Maharashtra), plus IGST 18%.",
      "hard": "Each line hides a trap: the trade discount must vanish, GST must be split or not, the settlement creates a discount, and the fire loss must be divided between the insurer and a real loss.",
      "steps": [
        {
          "move": "Read",
          "think": "Lucknow and Kanpur are both in Uttar Pradesh, so (a) is within one state: CGST and SGST. Pune is in Maharashtra, so (d) crosses states: IGST.",
          "write": "(a) same state: CGST + SGST. (d) another state: IGST."
        },
        {
          "move": "Do",
          "think": "(a) Trade discount first: the purchase is at the net price, and GST is on the net price.",
          "write": "Net price = 60,000 − 6,000 = ₹54,000. CGST 9% = ₹4,860, SGST 9% = ₹4,860. Purchases A/c Dr 54,000; Input CGST A/c Dr 4,860; Input SGST A/c Dr 4,860; To Patel Brothers 63,720.",
          "fig": "<svg viewBox=\"0 0 300 136\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Bill from Patel Brothers (₹)</text><rect x=\"40\" y=\"22\" width=\"220\" height=\"108\" class=\"k1\"/><line x1=\"40\" y1=\"40\" x2=\"260\" y2=\"40\" class=\"m\"/><line x1=\"40\" y1=\"58\" x2=\"260\" y2=\"58\" class=\"k1\"/><line x1=\"40\" y1=\"76\" x2=\"260\" y2=\"76\" class=\"m\"/><line x1=\"40\" y1=\"94\" x2=\"260\" y2=\"94\" class=\"m\"/><line x1=\"40\" y1=\"112\" x2=\"260\" y2=\"112\" class=\"k1\"/><line x1=\"180\" y1=\"22\" x2=\"180\" y2=\"130\" class=\"m\"/><text x=\"44\" y=\"35\" text-anchor=\"start\" class=\"ts\">List price</text><text x=\"256\" y=\"35\" text-anchor=\"end\" class=\"ts\">60,000</text><text x=\"44\" y=\"53\" text-anchor=\"start\" class=\"ts\">Less trade discount 10%</text><text x=\"256\" y=\"53\" text-anchor=\"end\" class=\"tr\">−6,000</text><text x=\"44\" y=\"71\" text-anchor=\"start\" class=\"tn\">Net price</text><text x=\"256\" y=\"71\" text-anchor=\"end\" class=\"tn\">54,000</text><text x=\"44\" y=\"89\" text-anchor=\"start\" class=\"ts\">CGST 9%</text><text x=\"256\" y=\"89\" text-anchor=\"end\" class=\"to\">4,860</text><text x=\"44\" y=\"107\" text-anchor=\"start\" class=\"ts\">SGST 9%</text><text x=\"256\" y=\"107\" text-anchor=\"end\" class=\"to\">4,860</text><text x=\"44\" y=\"125\" text-anchor=\"start\" class=\"tn\">Amount due</text><text x=\"256\" y=\"125\" text-anchor=\"end\" class=\"tg\">63,720</text></svg>",
          "cap": "Trade discount first, then GST on the net price"
        },
        {
          "move": "Reason",
          "think": "(b) Patel Brothers are owed ₹63,720 and accept ₹63,500, so their account must be cleared in full. The ₹220 we did not pay is our gain.",
          "write": "Patel Brothers Dr 63,720; To Bank A/c 63,500; To Discount Received A/c 220. (Being cheque issued in full settlement and discount received)"
        },
        {
          "move": "Do",
          "think": "(c) Goods leave without a sale, at cost, so credit Purchases. ₹6,500 will come from the insurer, an amount due to us; the rest, ₹2,500, is a real loss.",
          "write": "Loss by Fire A/c Dr 2,500; Insurance Company Dr 6,500; To Purchases A/c 9,000.",
          "fig": "<svg viewBox=\"0 0 300 112\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Goods destroyed, at cost ₹9,000</text><rect x=\"20\" y=\"28\" width=\"189.6\" height=\"30\" class=\"fg\"/><rect x=\"20\" y=\"28\" width=\"189.6\" height=\"30\" class=\"k1\"/><rect x=\"209.6\" y=\"28\" width=\"72.9\" height=\"30\" class=\"fs\"/><rect x=\"209.6\" y=\"28\" width=\"72.9\" height=\"30\" class=\"r\"/><text x=\"114.8\" y=\"48\" text-anchor=\"middle\" class=\"tg\">6,500</text><text x=\"246\" y=\"48\" text-anchor=\"middle\" class=\"tr\">2,500</text><text x=\"114.8\" y=\"78\" text-anchor=\"middle\" class=\"tg\">Insurance Co.</text><text x=\"114.8\" y=\"94\" text-anchor=\"middle\" class=\"ts\">Dr, due to us</text><text x=\"246\" y=\"78\" text-anchor=\"middle\" class=\"tr\">Loss by Fire</text><text x=\"246\" y=\"94\" text-anchor=\"middle\" class=\"ts\">Dr, real loss</text></svg>",
          "cap": "Goods lost at cost: part comes back from the insurer, the rest is a loss"
        },
        {
          "move": "Do",
          "think": "(d) Rao and Company owes the price plus tax. IGST collected is owed to the government, a liability.",
          "write": "IGST = 18% of 30,000 = ₹5,400. Rao and Company Dr 35,400; To Sales A/c 30,000; To Output IGST A/c 5,400."
        },
        {
          "move": "Check",
          "think": "Every entry must have equal sides, and the trade discount of ₹6,000 must appear nowhere.",
          "write": "(a) 63,720 = 63,720; (b) 63,720 = 63,500 + 220; (c) 2,500 + 6,500 = 9,000; (d) 35,400 = 30,000 + 5,400 ✓"
        }
      ],
      "answer": "(a) Purchases ₹54,000, Input CGST ₹4,860, Input SGST ₹4,860 Dr, To Patel Brothers ₹63,720. (b) Patel Brothers ₹63,720 Dr, To Bank ₹63,500, To Discount Received ₹220. (c) Loss by Fire ₹2,500 and Insurance Company ₹6,500 Dr, To Purchases ₹9,000. (d) Rao and Company ₹35,400 Dr, To Sales ₹30,000, To Output IGST ₹5,400. Debit total = credit total = ₹1,71,840.",
      "carry": "Before writing any entry, ask four quick questions: net price after trade discount? same state or not? is the account fully settled? is part of a loss recoverable? Then check each entry balances.",
      "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"4\" y=\"10\" width=\"192\" height=\"110\" rx=\"6\" class=\"fs\"/><rect x=\"4\" y=\"10\" width=\"192\" height=\"110\" rx=\"6\" class=\"k1\"/><rect x=\"204\" y=\"10\" width=\"92\" height=\"110\" rx=\"6\" class=\"fn\"/><rect x=\"204\" y=\"10\" width=\"92\" height=\"110\" rx=\"6\" class=\"k1\"/><text x=\"100\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Uttar Pradesh</text><text x=\"250\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Maharashtra</text><circle cx=\"40\" cy=\"56\" r=\"5\" class=\"ink\"/><text x=\"40\" y=\"76\" text-anchor=\"middle\" class=\"ts\">Kanpur</text><text x=\"40\" y=\"90\" text-anchor=\"middle\" class=\"ts\">Patel Bros.</text><circle cx=\"140\" cy=\"56\" r=\"5\" class=\"ink\"/><text x=\"140\" y=\"76\" text-anchor=\"middle\" class=\"ts\">Lucknow</text><text x=\"140\" y=\"90\" text-anchor=\"middle\" class=\"tn\">Sana Traders</text><circle cx=\"256\" cy=\"56\" r=\"5\" class=\"ink\"/><text x=\"250\" y=\"76\" text-anchor=\"middle\" class=\"ts\">Pune</text><text x=\"250\" y=\"90\" text-anchor=\"middle\" class=\"ts\">Rao and Co.</text><line x1=\"48\" y1=\"56\" x2=\"130\" y2=\"56\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"89\" y=\"50\" text-anchor=\"middle\" class=\"tn\">(a)</text><line x1=\"148\" y1=\"56\" x2=\"248\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"226\" y=\"50\" text-anchor=\"middle\" class=\"to\">(d)</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"tn\">Which GST for (a), and which for (d)?</text></svg>",
      "cap": "Where is each party? That decides the GST"
    },
    {
      "title": "Posting a compound entry and balancing",
      "level": "Board 4 to 6 marks",
      "q": "Ravi Stationers, April 2026: Apr 1 started business with cash ₹80,000; Apr 3 bought goods on credit from Leela and Company ₹30,000; Apr 7 cash sales ₹22,000; Apr 10 paid rent ₹5,000 in cash; Apr 15 paid Leela and Company ₹19,600 in cash in full settlement of ₹20,000; Apr 25 deposited ₹50,000 cash into the bank; Apr 28 withdrew ₹4,000 cash for personal use. Prepare Cash A/c and Leela and Company's A/c and balance them on 30 April.",
      "hard": "The settlement of Apr 15 is a compound entry, so Leela and Company's account gets two lines on its debit side. Students also forget to bring the balance down on the correct side.",
      "steps": [
        {
          "move": "Recall",
          "think": "Post each journal entry to the accounts it names. On the debit side write To and the account credited; on the credit side write By and the account debited.",
          "write": "Debit side: To (other account). Credit side: By (other account)."
        },
        {
          "move": "Picture",
          "think": "I need only two T-accounts. Cash gets everything paid or received in cash. Leela and Company gets the credit purchase and the settlement.",
          "write": "Apr 15 entry: Leela and Company Dr 20,000; To Cash 19,600; To Discount Received 400.",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"30\" y=\"4\" width=\"240\" height=\"52\" rx=\"6\" class=\"fn\"/><rect x=\"30\" y=\"4\" width=\"240\" height=\"52\" rx=\"6\" class=\"k1\"/><text x=\"40\" y=\"20\" text-anchor=\"start\" class=\"tn\">Leela and Company Dr</text><text x=\"260\" y=\"20\" text-anchor=\"end\" class=\"tn\">20,000</text><text x=\"66\" y=\"35\" text-anchor=\"start\" class=\"tn\">To Cash A/c</text><text x=\"260\" y=\"35\" text-anchor=\"end\" class=\"tn\">19,600</text><text x=\"66\" y=\"50\" text-anchor=\"start\" class=\"tn\">To Discount Received</text><text x=\"260\" y=\"50\" text-anchor=\"end\" class=\"tn\">400</text><line x1=\"150\" y1=\"58\" x2=\"150\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"10\" y=\"104\" width=\"140\" height=\"28\" class=\"fo\"/><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tn\">Leela and Company A/c</text><text x=\"12\" y=\"96\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"288\" y=\"96\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"101\" x2=\"290\" y2=\"101\" class=\"k\"/><line x1=\"150\" y1=\"101\" x2=\"150\" y2=\"133\" class=\"k\"/><text x=\"13\" y=\"115\" text-anchor=\"start\" class=\"ts\">To Cash</text><text x=\"147\" y=\"115\" text-anchor=\"end\" class=\"ts\">19,600</text><text x=\"13\" y=\"129\" text-anchor=\"start\" class=\"ts\">To Discount Received</text><text x=\"147\" y=\"129\" text-anchor=\"end\" class=\"ts\">400</text><text x=\"153\" y=\"115\" text-anchor=\"start\" class=\"ts\">By Purchases</text><text x=\"287\" y=\"115\" text-anchor=\"end\" class=\"ts\">30,000</text></svg>",
          "cap": "One compound entry, two lines on Leela and Company’s debit side"
        },
        {
          "move": "Do",
          "think": "Cash in: capital and sales. Cash out: rent, Leela and Company, bank and drawings.",
          "write": "Cash A/c Dr: To Capital 80,000; To Sales 22,000 = 1,02,000. Cr: By Rent 5,000; By Leela and Company 19,600; By Bank 50,000; By Drawings 4,000 = 78,600."
        },
        {
          "move": "Reason",
          "think": "Leela and Company was credited with ₹30,000 for the goods. The compound entry debits it twice: once against Cash and once against Discount Received, each on its own line.",
          "write": "Leela and Company A/c Cr: By Purchases 30,000. Dr: To Cash 19,600; To Discount Received 400."
        },
        {
          "move": "Do",
          "think": "Balance each account: difference goes on the smaller side as Balance c/d, then comes down on the other side on 1 May.",
          "write": "Cash: 1,02,000 − 78,600 = 23,400, By Balance c/d; 1 May To Balance b/d 23,400. Leela and Company: 30,000 − 20,000 = 10,000, To Balance c/d; 1 May By Balance b/d 10,000.",
          "fig": "<svg viewBox=\"0 0 300 126\"><rect x=\"150\" y=\"76\" width=\"148\" height=\"14\" class=\"fo\"/><rect x=\"2\" y=\"104\" width=\"148\" height=\"14\" class=\"fg\"/><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tn\">Cash A/c</text><text x=\"4\" y=\"12\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"296\" y=\"12\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"2\" y1=\"17\" x2=\"298\" y2=\"17\" class=\"k\"/><line x1=\"150\" y1=\"17\" x2=\"150\" y2=\"119\" class=\"k\"/><text x=\"5\" y=\"31\" text-anchor=\"start\" class=\"ts\">To Capital</text><text x=\"147\" y=\"31\" text-anchor=\"end\" class=\"ts\">80,000</text><text x=\"5\" y=\"45\" text-anchor=\"start\" class=\"ts\">To Sales</text><text x=\"147\" y=\"45\" text-anchor=\"end\" class=\"ts\">22,000</text><line x1=\"105\" y1=\"90\" x2=\"147\" y2=\"90\" class=\"k1\"/><text x=\"147\" y=\"101\" text-anchor=\"end\" class=\"tn\">1,02,000</text><text x=\"5\" y=\"115\" text-anchor=\"start\" class=\"ts\">To Balance b/d</text><text x=\"147\" y=\"115\" text-anchor=\"end\" class=\"ts\">23,400</text><text x=\"153\" y=\"31\" text-anchor=\"start\" class=\"ts\">By Rent</text><text x=\"295\" y=\"31\" text-anchor=\"end\" class=\"ts\">5,000</text><text x=\"153\" y=\"45\" text-anchor=\"start\" class=\"ts\">By Leela and Co.</text><text x=\"295\" y=\"45\" text-anchor=\"end\" class=\"ts\">19,600</text><text x=\"153\" y=\"59\" text-anchor=\"start\" class=\"ts\">By Bank</text><text x=\"295\" y=\"59\" text-anchor=\"end\" class=\"ts\">50,000</text><text x=\"153\" y=\"73\" text-anchor=\"start\" class=\"ts\">By Drawings</text><text x=\"295\" y=\"73\" text-anchor=\"end\" class=\"ts\">4,000</text><text x=\"153\" y=\"87\" text-anchor=\"start\" class=\"ts\">By Balance c/d</text><text x=\"295\" y=\"87\" text-anchor=\"end\" class=\"ts\">23,400</text><line x1=\"253\" y1=\"90\" x2=\"295\" y2=\"90\" class=\"k1\"/><text x=\"295\" y=\"101\" text-anchor=\"end\" class=\"tn\">1,02,000</text></svg>",
          "cap": "Cash A/c: the smaller side gets Balance c/d"
        },
        {
          "move": "Check",
          "think": "Cash has a debit balance, as it must: you cannot pay out more cash than you have. Leela and Company has a credit balance: we still owe them ₹10,000, which is the ₹30,000 less the ₹20,000 settled.",
          "write": "Cash: 78,600 + 23,400 = 1,02,000 ✓. Leela and Company: 19,600 + 400 + 10,000 = 30,000 ✓",
          "fig": "<svg viewBox=\"0 0 300 98\"><rect x=\"2\" y=\"48\" width=\"148\" height=\"14\" class=\"fo\"/><rect x=\"150\" y=\"76\" width=\"148\" height=\"14\" class=\"fg\"/><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tn\">Leela and Company A/c</text><text x=\"4\" y=\"12\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"296\" y=\"12\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"2\" y1=\"17\" x2=\"298\" y2=\"17\" class=\"k\"/><line x1=\"150\" y1=\"17\" x2=\"150\" y2=\"91\" class=\"k\"/><text x=\"5\" y=\"31\" text-anchor=\"start\" class=\"ts\">To Cash</text><text x=\"147\" y=\"31\" text-anchor=\"end\" class=\"ts\">19,600</text><text x=\"5\" y=\"45\" text-anchor=\"start\" class=\"ts\">To Discount Received</text><text x=\"147\" y=\"45\" text-anchor=\"end\" class=\"ts\">400</text><text x=\"5\" y=\"59\" text-anchor=\"start\" class=\"ts\">To Balance c/d</text><text x=\"147\" y=\"59\" text-anchor=\"end\" class=\"ts\">10,000</text><line x1=\"105\" y1=\"62\" x2=\"147\" y2=\"62\" class=\"k1\"/><text x=\"147\" y=\"73\" text-anchor=\"end\" class=\"tn\">30,000</text><text x=\"153\" y=\"31\" text-anchor=\"start\" class=\"ts\">By Purchases</text><text x=\"295\" y=\"31\" text-anchor=\"end\" class=\"ts\">30,000</text><line x1=\"253\" y1=\"62\" x2=\"295\" y2=\"62\" class=\"k1\"/><text x=\"295\" y=\"73\" text-anchor=\"end\" class=\"tn\">30,000</text><text x=\"153\" y=\"87\" text-anchor=\"start\" class=\"ts\">By Balance b/d</text><text x=\"295\" y=\"87\" text-anchor=\"end\" class=\"ts\">10,000</text></svg>",
          "cap": "Leela and Company A/c: we still owe ₹10,000"
        }
      ],
      "answer": "Cash A/c: debit side ₹1,02,000, credit side ₹78,600, balance ₹23,400 (debit balance, brought down on 1 May). Leela and Company's A/c: credit side ₹30,000, debit side ₹20,000 (₹19,600 cash and ₹400 discount received), balance ₹10,000 (credit balance: still owed to them).",
      "carry": "A compound entry is posted as one line for each opposite account. When you balance, the difference goes on the smaller side as c/d and comes down on the larger side as b/d; then ask whether that kind of balance makes sense for that account.",
      "fig": "<svg viewBox=\"0 0 300 156\"><rect x=\"50\" y=\"4\" width=\"200\" height=\"38\" rx=\"6\" class=\"fn\"/><rect x=\"50\" y=\"4\" width=\"200\" height=\"38\" rx=\"6\" class=\"k1\"/><text x=\"60\" y=\"20\" text-anchor=\"start\" class=\"tn\">Apr 10  Rent A/c Dr</text><text x=\"240\" y=\"20\" text-anchor=\"end\" class=\"tn\">5,000</text><text x=\"96\" y=\"35\" text-anchor=\"start\" class=\"tn\">To Cash A/c</text><text x=\"240\" y=\"35\" text-anchor=\"end\" class=\"tn\">5,000</text><rect x=\"4\" y=\"72\" width=\"146\" height=\"14\" class=\"fo\"/><text x=\"150\" y=\"64\" text-anchor=\"middle\" class=\"tn\">Rent A/c</text><text x=\"6\" y=\"64\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"294\" y=\"64\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"69\" x2=\"296\" y2=\"69\" class=\"k\"/><line x1=\"150\" y1=\"69\" x2=\"150\" y2=\"87\" class=\"k\"/><text x=\"7\" y=\"83\" text-anchor=\"start\" class=\"ts\">To Cash</text><text x=\"147\" y=\"83\" text-anchor=\"end\" class=\"ts\">5,000</text><rect x=\"150\" y=\"116\" width=\"146\" height=\"14\" class=\"fo\"/><text x=\"150\" y=\"108\" text-anchor=\"middle\" class=\"tn\">Cash A/c</text><text x=\"6\" y=\"108\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"294\" y=\"108\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"4\" y1=\"113\" x2=\"296\" y2=\"113\" class=\"k\"/><line x1=\"150\" y1=\"113\" x2=\"150\" y2=\"131\" class=\"k\"/><text x=\"153\" y=\"127\" text-anchor=\"start\" class=\"ts\">By Rent</text><text x=\"293\" y=\"127\" text-anchor=\"end\" class=\"ts\">5,000</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" class=\"ts\">Debit side: To ...   Credit side: By ...</text></svg>",
      "cap": "Posting: each entry goes to both accounts it names"
    }
  ],
  "stuck": [
    {
      "move": "Draw the equation as a balance",
      "how": "Draw Assets on one pan and Liabilities + Capital on the other. Place the two changes of the transaction and keep the pans level.",
      "eg": "Paying rent ₹6,000 in cash: cash leaves the assets pan, so ₹6,000 must leave the other pan too, from capital. So rent, an expense, is a debit.",
      "fig": "<svg viewBox=\"0 0 300 126\"><text x=\"60\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Assets</text><text x=\"240\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Liab. + Capital</text><path d=\"M150 80L150 34\" class=\"k\"/><path d=\"M128 80h44\" class=\"k\"/><polygon points=\"144,38 156,38 150,30\" class=\"ink\"/><line x1=\"60\" y1=\"34\" x2=\"240\" y2=\"34\" class=\"k\"/><path d=\"M60 34l-26 22h52z\" class=\"k1\"/><path d=\"M240 34l-26 22h52z\" class=\"k1\"/><text x=\"60\" y=\"76\" text-anchor=\"middle\" class=\"tr\">Cash −6,000</text><text x=\"240\" y=\"76\" text-anchor=\"middle\" class=\"tr\">Capital −6,000</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" class=\"tg\">capital down is a debit: Rent Dr</text></svg>",
      "cap": "Rent paid in cash: both pans lose ₹6,000 and stay level"
    },
    {
      "move": "Ask what comes in and what goes out",
      "how": "For things (real accounts), follow the thing. For people, ask who receives and who gives.",
      "eg": "Furniture bought for cash: furniture comes in, so Furniture A/c Dr; cash goes out, so To Cash A/c.",
      "fig": "<svg viewBox=\"0 0 300 104\"><rect x=\"100\" y=\"26\" width=\"100\" height=\"44\" rx=\"6\" class=\"fs\"/><rect x=\"100\" y=\"26\" width=\"100\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"52.5\" text-anchor=\"middle\" class=\"tn\">Business</text><line x1=\"6\" y1=\"48\" x2=\"97\" y2=\"48\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"50\" y=\"40\" text-anchor=\"middle\" class=\"tg\">Furniture in</text><text x=\"50\" y=\"64\" text-anchor=\"middle\" class=\"tg\">debit</text><line x1=\"203\" y1=\"48\" x2=\"294\" y2=\"48\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"250\" y=\"40\" text-anchor=\"middle\" class=\"to\">Cash out</text><text x=\"250\" y=\"64\" text-anchor=\"middle\" class=\"to\">credit</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tn\">Furniture A/c Dr, To Cash A/c</text></svg>",
      "cap": "Follow the thing: what comes in is debited"
    },
    {
      "move": "Check with both rules",
      "how": "Work the entry with the modern rule and again with the golden rule. If the two disagree, you have typed an account wrongly.",
      "eg": "Cheque paid for rent: modern says expense up, asset (bank) down; golden says nominal Dr, the bank (a person) gives Cr. Both: Rent Dr, To Bank.",
      "fig": "<svg viewBox=\"0 0 300 126\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Rent paid by cheque</text><rect x=\"2\" y=\"24\" width=\"296\" height=\"24\" class=\"fn\"/><rect x=\"2\" y=\"24\" width=\"296\" height=\"72\" class=\"k1\"/><line x1=\"2\" y1=\"48\" x2=\"298\" y2=\"48\" class=\"m\"/><line x1=\"2\" y1=\"72\" x2=\"298\" y2=\"72\" class=\"m\"/><line x1=\"62\" y1=\"24\" x2=\"62\" y2=\"96\" class=\"m\"/><line x1=\"174\" y1=\"24\" x2=\"174\" y2=\"96\" class=\"m\"/><text x=\"118\" y=\"40\" text-anchor=\"middle\" class=\"tn\">Modern rule</text><text x=\"236\" y=\"40\" text-anchor=\"middle\" class=\"tn\">Golden rule</text><text x=\"6\" y=\"64\" text-anchor=\"start\" class=\"tn\">Rent</text><text x=\"118\" y=\"64\" text-anchor=\"middle\" class=\"ts\">expense up: Dr</text><text x=\"236\" y=\"64\" text-anchor=\"middle\" class=\"ts\">nominal: Dr</text><text x=\"6\" y=\"88\" text-anchor=\"start\" class=\"tn\">Bank</text><text x=\"118\" y=\"88\" text-anchor=\"middle\" class=\"ts\">asset down: Cr</text><text x=\"236\" y=\"88\" text-anchor=\"middle\" class=\"ts\">person who gives: Cr</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"tg\">Both: Rent A/c Dr, To Bank A/c</text></svg>",
      "cap": "Two rules, one answer"
    },
    {
      "move": "Work backwards from the entry",
      "how": "Given an entry, read it as a sentence and say what happened. It trains you to write entries forwards.",
      "eg": "Drawings A/c Dr, To Purchases A/c: the owner took goods for personal use, recorded at cost.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"4\" y=\"20\" width=\"152\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"4\" y=\"20\" width=\"152\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"12\" y=\"38\" text-anchor=\"start\" class=\"tn\">Drawings A/c Dr</text><text x=\"26\" y=\"54\" text-anchor=\"start\" class=\"tn\">To Purchases A/c</text><line x1=\"158\" y1=\"42\" x2=\"170\" y2=\"42\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"172\" y=\"20\" width=\"124\" height=\"44\" rx=\"6\" class=\"fg\"/><rect x=\"172\" y=\"20\" width=\"124\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"234\" y=\"39\" text-anchor=\"middle\" class=\"tg\">Goods taken</text><text x=\"234\" y=\"54\" text-anchor=\"middle\" class=\"ts\">by owner, at cost</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"ts\">entry to words, then words to entry</text></svg>",
      "cap": "Read an entry as a sentence"
    },
    {
      "move": "Split it into its pieces",
      "how": "When a transaction touches three or more accounts, list each effect on its own line, then combine them into one compound entry.",
      "eg": "Wages ₹6,000 and rent ₹9,000 paid in cash: Wages Dr 6,000, Rent Dr 9,000, To Cash 15,000.",
      "fig": "<svg viewBox=\"0 0 300 124\"><rect x=\"4\" y=\"40\" width=\"100\" height=\"40\" rx=\"6\" class=\"fs\"/><rect x=\"4\" y=\"40\" width=\"100\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"54\" y=\"57\" text-anchor=\"middle\" class=\"tr\">Cash</text><text x=\"54\" y=\"72\" text-anchor=\"middle\" class=\"ts\">₹15,000 out</text><line x1=\"106\" y1=\"52\" x2=\"178\" y2=\"26\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"106\" y1=\"68\" x2=\"178\" y2=\"94\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"180\" y=\"6\" width=\"116\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"180\" y=\"6\" width=\"116\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"238\" y=\"23\" text-anchor=\"middle\" class=\"tn\">Wages ₹6,000</text><text x=\"238\" y=\"38\" text-anchor=\"middle\" class=\"ts\">debit</text><rect x=\"180\" y=\"74\" width=\"116\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"180\" y=\"74\" width=\"116\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"238\" y=\"91\" text-anchor=\"middle\" class=\"tn\">Rent ₹9,000</text><text x=\"238\" y=\"106\" text-anchor=\"middle\" class=\"ts\">debit</text><text x=\"54\" y=\"98\" text-anchor=\"middle\" class=\"ts\">= 6,000 + 9,000</text></svg>",
      "cap": "List each effect, then join them into one entry"
    },
    {
      "move": "Borrow a pattern you know",
      "how": "Most hard entries are copies of one you have already seen. Find the twin and reuse its shape.",
      "eg": "Goods given as free samples follow the same pattern as goods taken by the owner: credit Purchases at cost, and debit Advertisement instead of Drawings.",
      "fig": "<svg viewBox=\"0 0 300 120\"><text x=\"76\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Owner takes goods</text><text x=\"224\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Free samples</text><rect x=\"4\" y=\"22\" width=\"144\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"4\" y=\"22\" width=\"144\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"12\" y=\"40\" text-anchor=\"start\" class=\"to\">Drawings A/c Dr</text><text x=\"26\" y=\"56\" text-anchor=\"start\" class=\"tn\">To Purchases A/c</text><rect x=\"152\" y=\"22\" width=\"144\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"152\" y=\"22\" width=\"144\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"160\" y=\"40\" text-anchor=\"start\" class=\"to\">Advertisement Dr</text><text x=\"174\" y=\"56\" text-anchor=\"start\" class=\"tn\">To Purchases A/c</text><rect x=\"60\" y=\"84\" width=\"180\" height=\"26\" rx=\"6\" class=\"fg\"/><rect x=\"60\" y=\"84\" width=\"180\" height=\"26\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"102\" text-anchor=\"middle\" class=\"tg\">credit Purchases at cost</text></svg>",
      "cap": "Same shape: goods leave at cost, only the debit changes"
    }
  ],
  "checks": [
    "Every entry, including a compound one, has total debits equal to total credits.",
    "“By cheque” means Bank A/c; goods for resale go to Purchases or Sales; an asset bought for use goes to its own account.",
    "Cash A/c can never show a credit balance; a creditor's account normally shows a credit balance and a debtor's a debit balance.",
    "After every transaction, Assets still equal Liabilities + Capital."
  ],
  "life": {
    "examples": [
      {
        "title": "A loan pays for part of an asset",
        "q": "A business buys a building for ₹50,00,000. It pays ₹10,00,000 from its bank account, and a bank loan of ₹40,00,000 pays the rest straight to the seller. Journalise the purchase and show its effect on the accounting equation.",
        "life": "Most families buy a home the same way: a down payment from savings and the rest from a home loan. RBI rules cap a home loan at a share of the home’s value: for a loan above ₹30 lakh and up to ₹75 lakh the cap is 80 percent, so on a ₹50 lakh home the loan can be at most ₹40 lakh and the buyer pays at least ₹10 lakh.",
        "solve": "The real thing says: one purchase can be paid from two sources, and each source is a separate account. Prove it: Building A/c (asset up) Dr ₹50,00,000; To Bank A/c (asset down) ₹10,00,000; To Bank Loan A/c (liability up) ₹40,00,000. Both sides are ₹50,00,000. On the equation, assets rise by ₹50,00,000 − ₹10,00,000 = ₹40,00,000 and liabilities rise by ₹40,00,000, so it still balances.",
        "cap": "One building, two sources of money",
        "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Building ₹50,00,000</text><rect x=\"10\" y=\"22\" width=\"56\" height=\"28\" class=\"fs\"/><rect x=\"10\" y=\"22\" width=\"56\" height=\"28\" class=\"k1\"/><rect x=\"66\" y=\"22\" width=\"224\" height=\"28\" class=\"fn\"/><rect x=\"66\" y=\"22\" width=\"224\" height=\"28\" class=\"k1\"/><text x=\"38\" y=\"41\" text-anchor=\"middle\" class=\"ts\">20%</text><text x=\"178\" y=\"41\" text-anchor=\"middle\" class=\"tn\">bank loan 80%</text><text x=\"38\" y=\"66\" text-anchor=\"middle\" class=\"ts\">10,00,000</text><text x=\"178\" y=\"66\" text-anchor=\"middle\" class=\"ts\">40,00,000</text><rect x=\"20\" y=\"78\" width=\"260\" height=\"60\" class=\"k1\"/><line x1=\"20\" y1=\"98\" x2=\"280\" y2=\"98\" class=\"m\"/><line x1=\"20\" y1=\"118\" x2=\"280\" y2=\"118\" class=\"m\"/><line x1=\"200\" y1=\"78\" x2=\"200\" y2=\"138\" class=\"m\"/><text x=\"24\" y=\"92\" text-anchor=\"start\" class=\"tn\">Building A/c Dr</text><text x=\"276\" y=\"92\" text-anchor=\"end\" class=\"tn\">50,00,000</text><text x=\"24\" y=\"112\" text-anchor=\"start\" class=\"ts\">To Bank A/c</text><text x=\"276\" y=\"112\" text-anchor=\"end\" class=\"ts\">10,00,000</text><text x=\"24\" y=\"132\" text-anchor=\"start\" class=\"ts\">To Bank Loan A/c</text><text x=\"276\" y=\"132\" text-anchor=\"end\" class=\"ts\">40,00,000</text></svg>"
      },
      {
        "title": "A UPI sale goes to the bank, not the cash drawer",
        "q": "A shop sells goods for ₹500 and the customer pays by scanning the shop’s UPI QR code. Which account is debited?",
        "life": "Shops all over India display a UPI QR code. When a customer scans it and pays, the money goes straight into the shop’s bank account; nothing goes into the cash drawer.",
        "solve": "The real thing says: the money arrives in the bank account, so the asset that rises is the bank balance, not cash. Prove it: Bank A/c Dr ₹500, To Sales A/c ₹500. Writing Cash A/c Dr would make the cash book show ₹500 that is not in the drawer, and the bank account would be short by ₹500.",
        "cap": "Follow where the money actually goes",
        "fig": "<svg viewBox=\"0 0 300 140\"><rect x=\"4\" y=\"30\" width=\"96\" height=\"44\" rx=\"6\" class=\"fw\"/><rect x=\"4\" y=\"30\" width=\"96\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"52\" y=\"49\" text-anchor=\"middle\" class=\"tn\">Customer</text><text x=\"52\" y=\"64\" text-anchor=\"middle\" class=\"ts\">scans QR, ₹500</text><line x1=\"102\" y1=\"44\" x2=\"186\" y2=\"26\" class=\"g\" marker-end=\"url(#ag)\"/><line x1=\"102\" y1=\"62\" x2=\"186\" y2=\"86\" class=\"m d\"/><rect x=\"188\" y=\"4\" width=\"108\" height=\"40\" rx=\"6\" class=\"fg\"/><rect x=\"188\" y=\"4\" width=\"108\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"242\" y=\"21\" text-anchor=\"middle\" class=\"tg\">Bank account</text><text x=\"242\" y=\"36\" text-anchor=\"middle\" class=\"ts\">rises ₹500</text><rect x=\"188\" y=\"66\" width=\"108\" height=\"40\" rx=\"6\" class=\"fs\"/><rect x=\"188\" y=\"66\" width=\"108\" height=\"40\" rx=\"6\" class=\"m d\"/><text x=\"242\" y=\"83\" text-anchor=\"middle\" class=\"ts\">Cash drawer</text><text x=\"242\" y=\"98\" text-anchor=\"middle\" class=\"ts\">no change</text><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"tn\">Bank A/c Dr 500, To Sales A/c 500</text></svg>"
      },
      {
        "title": "A shop’s credit book is a set of personal accounts",
        "q": "A grocery shop sells goods worth ₹1,200 to Anil on credit and writes it in its credit book. At the end of the month Anil pays ₹1,200 in cash. Journalise both and show Anil’s account.",
        "life": "Many neighbourhood kirana shops keep a khata, a credit book with a page for each regular customer. Purchases are written on the customer’s page and crossed off when the customer pays at the end of the month.",
        "solve": "The real thing says: each khata page is a personal account showing what that customer owes. Prove it: on the sale, Anil A/c Dr ₹1,200, To Sales A/c ₹1,200; on payment, Cash A/c Dr ₹1,200, To Anil A/c ₹1,200. Anil’s account has ₹1,200 on each side, so its balance is nil, just as the khata page is crossed off.",
        "cap": "The khata page in ledger form",
        "fig": "<svg viewBox=\"0 0 300 106\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Anil A/c</text><text x=\"12\" y=\"16\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"288\" y=\"16\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"21\" x2=\"290\" y2=\"21\" class=\"k\"/><line x1=\"150\" y1=\"21\" x2=\"150\" y2=\"39\" class=\"k\"/><text x=\"13\" y=\"35\" text-anchor=\"start\" class=\"ts\">To Sales</text><text x=\"147\" y=\"35\" text-anchor=\"end\" class=\"ts\">1,200</text><text x=\"153\" y=\"35\" text-anchor=\"start\" class=\"ts\">By Cash</text><text x=\"287\" y=\"35\" text-anchor=\"end\" class=\"ts\">1,200</text><line x1=\"76\" y1=\"44\" x2=\"76\" y2=\"62\" class=\"k1\"/><line x1=\"224\" y1=\"44\" x2=\"224\" y2=\"62\" class=\"k1\"/><text x=\"76\" y=\"76\" text-anchor=\"middle\" class=\"ts\">bought on credit</text><text x=\"224\" y=\"76\" text-anchor=\"middle\" class=\"ts\">paid at month end</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" class=\"tg\">Balance nil: the page is crossed off</text></svg>"
      }
    ]
  }
};
