/* Accountancy Studio (Class 11), Chapter 2 Theory Base of Accounting: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "accountancy11",
  "id": "ch2",
  "model": {
    "name": "Find the fact, name the question, apply the concept, put a number on it",
    "idea": "Every concept in this chapter answers one plain question: whose, in what unit, for how long, for which period, at what value, or how shown. Find the key fact in the situation, ask which of these questions it raises, apply that concept, and then work out the amount it changes.",
    "steps": [
      {
        "k": "Find the key fact",
        "ask": "What exactly is being recorded, valued or shown here, and on what date?",
        "tip": "Underline the words that matter: “personal”, “in advance”, “market value”, “changed the method”, “close down”."
      },
      {
        "k": "Name the question it raises",
        "ask": "Is it about whose it is, the unit, how long the business lasts, which period, what value, or how it is shown?",
        "tip": "Whose: business entity. Unit: money measurement. How long: going concern. Which period: accounting period, revenue recognition, matching. What value: cost, conservatism. How shown: consistency, full disclosure, materiality, objectivity."
      },
      {
        "k": "Followed or broken?",
        "ask": "Does the treatment in the question match what the concept says?",
        "tip": "If it is broken, say what the right treatment is, not only the concept's name."
      },
      {
        "k": "Put a number on it",
        "ask": "How much is the expense, revenue, stock value or tax once the concept is applied?",
        "tip": "Split amounts by months for a period, take the lower of cost and net realisable value for stock, take GST on the value after trade discount."
      },
      {
        "k": "Check the effect",
        "ask": "Which figure changed, profit or the balance sheet, and by how much? Does anything need to be disclosed?",
        "tip": "Going concern, consistency and accrual need no mention when followed; a departure must be disclosed."
      }
    ],
    "cues": [
      [
        "the owner's personal bill, house or expense",
        "business entity: the business is a separate person, so it is drawings"
      ],
      [
        "cash received in advance, or goods delivered but not yet paid for",
        "revenue recognition: revenue belongs to the period in which it is earned, on delivery"
      ],
      [
        "an amount paid for 12 months starting in the middle of the year",
        "accounting period and matching: split it by months between the two years"
      ],
      [
        "market value is higher, or lower, than cost",
        "cost concept for fixed assets; lower of cost and net realisable value for closing stock (conservatism)"
      ],
      [
        "the method was changed, or a small item is written off",
        "consistency (disclose the change and its effect), materiality (would it change a decision?)"
      ],
      [
        "a sale within the same state, or to another state",
        "CGST + SGST at half the rate each, or IGST at the full rate"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 198\"><line x1=\"150\" y1=\"101\" x2=\"116\" y2=\"29\" class=\"m\"/><line x1=\"150\" y1=\"101\" x2=\"116\" y2=\"99\" class=\"m\"/><line x1=\"150\" y1=\"101\" x2=\"116\" y2=\"169\" class=\"m\"/><line x1=\"150\" y1=\"101\" x2=\"184\" y2=\"29\" class=\"m\"/><line x1=\"150\" y1=\"101\" x2=\"184\" y2=\"99\" class=\"m\"/><line x1=\"150\" y1=\"101\" x2=\"184\" y2=\"169\" class=\"m\"/><circle cx=\"150\" cy=\"101\" r=\"27\" class=\"fo\"/><circle cx=\"150\" cy=\"101\" r=\"27\" class=\"k1\"/><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"to\">Key</text><text x=\"150\" y=\"112\" text-anchor=\"middle\" class=\"to\">fact</text><rect x=\"1\" y=\"6\" width=\"115\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"1\" y=\"6\" width=\"115\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"58.5\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Whose?</text><text x=\"58.5\" y=\"41\" text-anchor=\"middle\" class=\"ts\">business entity</text><rect x=\"0\" y=\"76\" width=\"116\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"0\" y=\"76\" width=\"116\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"58\" y=\"96\" text-anchor=\"middle\" class=\"tn\">What unit?</text><text x=\"58\" y=\"111\" text-anchor=\"middle\" class=\"ts\">money measurement</text><rect x=\"0\" y=\"146\" width=\"116\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"0\" y=\"146\" width=\"116\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"58\" y=\"166\" text-anchor=\"middle\" class=\"tn\">How long?</text><text x=\"58\" y=\"181\" text-anchor=\"middle\" class=\"ts\">going concern</text><rect x=\"184\" y=\"6\" width=\"115\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"184\" y=\"6\" width=\"115\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"241.5\" y=\"26\" text-anchor=\"middle\" class=\"tn\">Which period?</text><text x=\"241.5\" y=\"41\" text-anchor=\"middle\" class=\"ts\">period, matching</text><rect x=\"184\" y=\"76\" width=\"116\" height=\"46\" rx=\"6\" class=\"fn\"/><rect x=\"184\" y=\"76\" width=\"116\" height=\"46\" rx=\"6\" class=\"k1\"/><text x=\"242\" y=\"96\" text-anchor=\"middle\" class=\"tn\">What value?</text><text x=\"242\" y=\"111\" text-anchor=\"middle\" class=\"ts\">cost, conservatism</text><rect x=\"184\" y=\"146\" width=\"115\" height=\"48\" rx=\"6\" class=\"fn\"/><rect x=\"184\" y=\"146\" width=\"115\" height=\"48\" rx=\"6\" class=\"k1\"/><text x=\"242\" y=\"161\" text-anchor=\"middle\" class=\"tn\">How shown?</text><text x=\"242\" y=\"176\" text-anchor=\"middle\" class=\"ts\">consistency,</text><text x=\"242\" y=\"189\" text-anchor=\"middle\" class=\"ts\">full disclosure</text></svg>",
    "cap": "Turn the situation into one plain question; the question names the concept. Materiality and objectivity are also “how shown” questions."
  },
  "critical": [
    {
      "type": "why",
      "q": "A machine bought for ₹2,00,000 would fetch only ₹1,20,000 if sold today. Why is it still shown at cost less depreciation, and not at ₹1,20,000?",
      "hint": "Is the business planning to sell the machine, or to keep using it? Which concept answers “how long will the business last?”",
      "answer": "Under the going concern concept the business is assumed to continue for the foreseeable future. It will keep using the machine to earn revenue, not sell it, so what it might fetch in a sale today does not matter. Its cost is spread over its useful life through depreciation, and the balance sheet shows cost less depreciation. Resale value would matter only if the business were closing down.",
      "fig": "<svg viewBox=\"0 0 290 152\"><rect x=\"14\" y=\"46\" width=\"96\" height=\"64\" rx=\"4\" class=\"fs\"/><rect x=\"14\" y=\"46\" width=\"96\" height=\"64\" rx=\"4\" class=\"k\"/><text x=\"62\" y=\"74\" text-anchor=\"middle\" class=\"tn\">Machine</text><text x=\"62\" y=\"92\" text-anchor=\"middle\" class=\"ts\">cost ₹2,00,000</text><rect x=\"140\" y=\"18\" width=\"144\" height=\"44\" rx=\"6\" class=\"fn\"/><rect x=\"140\" y=\"18\" width=\"144\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"212\" y=\"37\" text-anchor=\"middle\" class=\"tn\">Cost − depreciation</text><text x=\"212\" y=\"52\" text-anchor=\"middle\" class=\"ts\">value in use, over years</text><rect x=\"140\" y=\"92\" width=\"144\" height=\"44\" rx=\"6\" class=\"fw\"/><rect x=\"140\" y=\"92\" width=\"144\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"212\" y=\"111\" text-anchor=\"middle\" class=\"tn\">Resale today</text><text x=\"212\" y=\"126\" text-anchor=\"middle\" class=\"ts\">₹1,20,000</text><line x1=\"112\" y1=\"66\" x2=\"138\" y2=\"44\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"112\" y1=\"92\" x2=\"138\" y2=\"112\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"148\" text-anchor=\"middle\" class=\"ts\">Which value does a running business use?</text></svg>",
      "cap": "Two values for one machine"
    },
    {
      "type": "whatif",
      "q": "What if the owner announces that the business will close in two months and all its assets will be sold? What changes in the accounts?",
      "hint": "Which basic assumption does this break? If that assumption fails, what value of an asset becomes the useful one?",
      "answer": "The going concern assumption no longer holds, because the business will not continue. Assets are then shown at what they can be sold for (realisable value), not at cost less depreciation, and there is no reason to carry prepaid expenses forward to future years. Since going concern is one of the fundamental accounting assumptions of AS 1, this departure must be disclosed in the accounts."
    },
    {
      "type": "flaw",
      "q": "On 28 March 2027 Meena Traders receives ₹50,000 from a customer for goods to be delivered in April 2027. A student adds ₹50,000 to the sales of 2026-27, “because the cash has come in”. Find the flaw.",
      "hint": "When is revenue earned: when the cash comes in, or when the goods are handed over? What does the business owe the customer on 31 March?",
      "answer": "Revenue is recognised when it is earned, that is, when the goods are delivered, not when cash is received. On 31 March 2027 the goods have not been delivered, so the ₹50,000 is not revenue of 2026-27. The business owes either the goods or the money back to the customer, so it is a liability (advance from customer). It becomes sales of 2027-28 when the goods are delivered in April.",
      "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"60\" y=\"46\" text-anchor=\"middle\" class=\"tg\">₹50,000 in</text><text x=\"232\" y=\"46\" text-anchor=\"middle\" class=\"tn\">goods out</text><line x1=\"60\" y1=\"52\" x2=\"60\" y2=\"70\" class=\"g\" marker-end=\"url(#ag)\"/><line x1=\"232\" y1=\"52\" x2=\"232\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"30\" x2=\"145\" y2=\"86\" class=\"a d\"/><line x1=\"14\" y1=\"80\" x2=\"282\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"75\" x2=\"60\" y2=\"85\" class=\"k1\"/><text x=\"60\" y=\"98\" text-anchor=\"middle\" class=\"ts\">28 March</text><line x1=\"145\" y1=\"75\" x2=\"145\" y2=\"85\" class=\"k1\"/><text x=\"145\" y=\"98\" text-anchor=\"middle\" class=\"to\">31 March</text><line x1=\"232\" y1=\"75\" x2=\"232\" y2=\"85\" class=\"k1\"/><text x=\"232\" y=\"98\" text-anchor=\"middle\" class=\"ts\">April</text><text x=\"145\" y=\"128\" text-anchor=\"middle\" class=\"tn\">Sales of 2026-27, or not?</text></svg>",
      "cap": "Cash comes in March, the goods go out in April"
    },
    {
      "type": "compare",
      "q": "Compare the cash basis and the accrual basis for a business that sells mostly on credit. Which one shows the true profit for the year, and why?",
      "hint": "On each basis, when is a credit sale recorded: when the goods are delivered or when the customer pays? What about an expense that is due but not yet paid?",
      "answer": "On the cash basis revenue is recorded only when cash is received and expenses only when cash is paid, so credit sales not yet collected, outstanding expenses and prepaid expenses are all missed. On the accrual basis revenue is recorded when earned and expenses when incurred, whether or not cash has moved, so the revenue of the year is matched with the expenses of the same year. The accrual basis shows the true profit; it is also one of the fundamental assumptions and is required for companies.",
      "fig": "<svg viewBox=\"0 0 290 140\"><text x=\"60\" y=\"40\" text-anchor=\"middle\" class=\"tn\">goods delivered</text><text x=\"232\" y=\"40\" text-anchor=\"middle\" class=\"tn\">cash received</text><line x1=\"60\" y1=\"48\" x2=\"60\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"232\" y1=\"48\" x2=\"232\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"26\" x2=\"145\" y2=\"86\" class=\"a d\"/><line x1=\"14\" y1=\"80\" x2=\"282\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"60\" y1=\"75\" x2=\"60\" y2=\"85\" class=\"k1\"/><text x=\"60\" y=\"98\" text-anchor=\"middle\" class=\"ts\">January</text><line x1=\"145\" y1=\"75\" x2=\"145\" y2=\"85\" class=\"k1\"/><text x=\"145\" y=\"98\" text-anchor=\"middle\" class=\"to\">31 March</text><line x1=\"232\" y1=\"75\" x2=\"232\" y2=\"85\" class=\"k1\"/><text x=\"232\" y=\"98\" text-anchor=\"middle\" class=\"ts\">May</text><text x=\"145\" y=\"128\" text-anchor=\"middle\" class=\"tn\">Which year, on each basis?</text></svg>",
      "cap": "One credit sale: delivered in one year, paid for in the next"
    },
    {
      "type": "predict",
      "q": "On 31 March a trader has 500 units of stock that cost ₹80 each. Predict the value of closing stock (a) if each unit can now be sold for only ₹70, and (b) if each can be sold for ₹95.",
      "hint": "Which concept says “provide for possible losses, but do not count a profit before it is earned”? Apply it to each case.",
      "answer": "By conservatism (and AS 2), closing stock is valued at the lower of cost and net realisable value. (a) Net realisable value ₹70 is below cost ₹80, so stock = 500 × 70 = ₹35,000; the expected loss of ₹5,000 is provided for now. (b) Net realisable value ₹95 is above cost, so stock stays at cost, 500 × 80 = ₹40,000; the expected profit is not recorded until the goods are sold.",
      "fig": "<svg viewBox=\"0 0 290 152\"><path d=\"M28 34H272\" class=\"m d\"/><rect x=\"32\" y=\"34\" width=\"56\" height=\"96\" class=\"fn\"/><rect x=\"32\" y=\"34\" width=\"56\" height=\"96\" class=\"k1\"/><text x=\"60\" y=\"56\" text-anchor=\"middle\" class=\"tn\">₹80</text><rect x=\"117\" y=\"46\" width=\"56\" height=\"84\" class=\"fo\"/><rect x=\"117\" y=\"46\" width=\"56\" height=\"84\" class=\"k1\"/><text x=\"145\" y=\"66\" text-anchor=\"middle\" class=\"to\">₹70</text><rect x=\"202\" y=\"16\" width=\"56\" height=\"114\" class=\"fg\"/><rect x=\"202\" y=\"16\" width=\"56\" height=\"114\" class=\"k1\"/><text x=\"230\" y=\"40\" text-anchor=\"middle\" class=\"tg\">₹95</text><line x1=\"24\" y1=\"130\" x2=\"270\" y2=\"130\" class=\"k1\"/><text x=\"60\" y=\"146\" text-anchor=\"middle\" class=\"ts\">cost</text><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"ts\">(a) NRV</text><text x=\"230\" y=\"146\" text-anchor=\"middle\" class=\"ts\">(b) NRV</text></svg>",
      "cap": "One cost, two possible selling prices (500 units)"
    },
    {
      "type": "real",
      "q": "You buy a school bag for ₹1,000 plus 18% GST, so you pay ₹1,180. The shop does not have to deposit the whole ₹180 with the government. Why is that fair, and who really bears the tax?",
      "hint": "Did the shop itself pay GST when it bought the bag from its supplier? What is the input tax credit for?",
      "answer": "The shop paid GST when it bought the bag from its supplier (input tax). Under the input tax credit, it sets that off against the ₹180 it collects (output tax) and deposits only the difference, which is tax on the value it added. The supplier has already deposited the earlier part, so the government still gets the full ₹180 in stages, and no one pays tax on tax. The final consumer, you, bears the whole tax; each business only collects and passes it on.",
      "fig": "<svg viewBox=\"0 0 290 150\"><rect x=\"8\" y=\"20\" width=\"80\" height=\"36\" rx=\"6\" class=\"fs\"/><rect x=\"8\" y=\"20\" width=\"80\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"48\" y=\"42.5\" text-anchor=\"middle\" class=\"tn\">Supplier</text><rect x=\"105\" y=\"20\" width=\"80\" height=\"36\" rx=\"6\" class=\"fn\"/><rect x=\"105\" y=\"20\" width=\"80\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"145\" y=\"42.5\" text-anchor=\"middle\" class=\"tn\">Shop</text><rect x=\"202\" y=\"20\" width=\"80\" height=\"36\" rx=\"6\" class=\"fg\"/><rect x=\"202\" y=\"20\" width=\"80\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"242\" y=\"42.5\" text-anchor=\"middle\" class=\"tg\">You</text><line x1=\"89\" y1=\"38\" x2=\"103\" y2=\"38\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"186\" y1=\"38\" x2=\"200\" y2=\"38\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"96\" y=\"78\" text-anchor=\"middle\" class=\"ts\">shop pays ₹800</text><text x=\"96\" y=\"92\" text-anchor=\"middle\" class=\"to\">+ GST ₹144</text><text x=\"193\" y=\"78\" text-anchor=\"middle\" class=\"ts\">you pay ₹1,000</text><text x=\"193\" y=\"92\" text-anchor=\"middle\" class=\"to\">+ GST ₹180</text><rect x=\"55\" y=\"110\" width=\"180\" height=\"30\" rx=\"6\" class=\"fo\"/><rect x=\"55\" y=\"110\" width=\"180\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"145\" y=\"130\" text-anchor=\"middle\" class=\"tn\">Shop deposits: ₹ ?</text></svg>",
      "cap": "GST paid at each step of the chain"
    },
    {
      "type": "why",
      "q": "Going concern, consistency and accrual are not mentioned in the accounts when they are followed, but must be disclosed when they are not. Why this rule, instead of always mentioning them?",
      "hint": "What does every reader of accounts already assume? When would a reader be misled?",
      "answer": "These three are the fundamental accounting assumptions of AS 1. Every user reads the accounts assuming the business will continue, uses the same methods each year, and records items when earned or incurred. When they are followed, saying so adds nothing. When one is not followed, the figures mean something different from what the reader assumes, so the reader would be misled unless the departure is disclosed."
    },
    {
      "type": "flaw",
      "q": "A student says: “Materiality means only large amounts matter, so a fraud of ₹2,000 by the cashier of a big company can simply be ignored.” Find the flaw.",
      "hint": "The test of materiality is whether knowing the item would change a user's decision. Is size the only thing that can do that?",
      "answer": "An item is material if knowing about it could change a user's decision. That depends on its nature as well as its size. A fraud, even of ₹2,000, shows that the controls over cash are weak and that a staff member is dishonest, which users would want to know. So it is material by nature and cannot be ignored. Materiality lets a small, harmless item like a ₹150 stapler be written off as an expense, not a fraud be hidden.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"4\" y=\"16\" width=\"138\" height=\"34\" rx=\"6\" class=\"fw\"/><rect x=\"4\" y=\"16\" width=\"138\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"73\" y=\"37.5\" text-anchor=\"middle\" class=\"t\">Stapler ₹150</text><rect x=\"4\" y=\"70\" width=\"138\" height=\"34\" rx=\"6\" class=\"fw\"/><rect x=\"4\" y=\"70\" width=\"138\" height=\"34\" rx=\"6\" class=\"k1\"/><text x=\"73\" y=\"91.5\" text-anchor=\"middle\" class=\"t\">Cash fraud ₹2,000</text><line x1=\"144\" y1=\"33\" x2=\"160\" y2=\"52\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"144\" y1=\"87\" x2=\"160\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"162\" y=\"36\" width=\"124\" height=\"50\" rx=\"6\" class=\"fo\"/><rect x=\"162\" y=\"36\" width=\"124\" height=\"50\" rx=\"6\" class=\"k1\"/><text x=\"224\" y=\"58\" text-anchor=\"middle\" class=\"to\">Would it change</text><text x=\"224\" y=\"73\" text-anchor=\"middle\" class=\"ts\">a user’s decision?</text><text x=\"145\" y=\"124\" text-anchor=\"middle\" class=\"ts\">Ask the question for each item</text></svg>",
      "cap": "Size, or nature too?"
    }
  ],
  "worked": [
    {
      "title": "Profit on the cash basis and on the accrual basis",
      "level": "Board 4 marks",
      "q": "Kavya started a coaching centre on 1 April 2026. For 2026-27: fees earned ₹4,80,000, of which ₹4,20,000 was received; she also received ₹36,000 in advance for courses of 2027-28. Expenses of the year were ₹3,00,000, of which ₹2,60,000 was paid; she also paid ₹24,000 rent in advance for April to June 2027. Find the profit on (a) the cash basis and (b) the accrual basis, and reconcile the two.",
      "hard": "The advance received and the advance paid feel like they belong to this year because the cash moved this year. You must sort each amount twice: once by cash, once by the period it belongs to.",
      "steps": [
        {
          "move": "Read",
          "think": "Four figures with cash and period mixed up: fees earned but not all received, an advance received, expenses incurred but not all paid, and an advance paid.",
          "write": "Fees earned ₹4,80,000 (received ₹4,20,000); advance received ₹36,000; expenses ₹3,00,000 (paid ₹2,60,000); rent paid in advance ₹24,000."
        },
        {
          "move": "Recall",
          "think": "Cash basis: count only money that moved this year, whichever year it belongs to. Accrual basis: count what was earned and incurred this year, whether paid or not.",
          "write": "Cash profit = Cash received from revenue − Cash paid for expenses. Accrual profit = Revenue earned − Expenses incurred."
        },
        {
          "move": "Do",
          "think": "Cash basis: both advances moved cash this year, so both count here.",
          "write": "(a) Receipts = 4,20,000 + 36,000 = ₹4,56,000. Payments = 2,60,000 + 24,000 = ₹2,84,000. Cash profit = ₹1,72,000."
        },
        {
          "move": "Do",
          "think": "Accrual basis: the advance received is not earned yet (a liability) and the advance rent is for next year (a prepaid asset), so neither counts.",
          "write": "(b) Accrual profit = 4,80,000 − 3,00,000 = ₹1,80,000.",
          "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"6\" y=\"6\" width=\"284\" height=\"24\" class=\"fn\"/><rect x=\"196\" y=\"78\" width=\"94\" height=\"24\" class=\"fg\"/><rect x=\"6\" y=\"6\" width=\"284\" height=\"96\" class=\"k1\"/><line x1=\"6\" y1=\"30\" x2=\"290\" y2=\"30\" class=\"m\"/><line x1=\"6\" y1=\"54\" x2=\"290\" y2=\"54\" class=\"m\"/><line x1=\"6\" y1=\"78\" x2=\"290\" y2=\"78\" class=\"k1\"/><line x1=\"102\" y1=\"6\" x2=\"102\" y2=\"102\" class=\"m\"/><line x1=\"196\" y1=\"6\" x2=\"196\" y2=\"102\" class=\"m\"/><text x=\"149\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Cash basis</text><text x=\"243\" y=\"22\" text-anchor=\"middle\" class=\"tn\">Accrual</text><text x=\"10\" y=\"46\" text-anchor=\"start\" class=\"ts\">Revenue</text><text x=\"149\" y=\"46\" text-anchor=\"middle\" class=\"ts\">4,56,000</text><text x=\"243\" y=\"46\" text-anchor=\"middle\" class=\"ts\">4,80,000</text><text x=\"10\" y=\"70\" text-anchor=\"start\" class=\"ts\">Expenses</text><text x=\"149\" y=\"70\" text-anchor=\"middle\" class=\"ts\">2,84,000</text><text x=\"243\" y=\"70\" text-anchor=\"middle\" class=\"ts\">3,00,000</text><text x=\"10\" y=\"94\" text-anchor=\"start\" class=\"tn\">Profit</text><text x=\"149\" y=\"94\" text-anchor=\"middle\" class=\"tn\">1,72,000</text><text x=\"243\" y=\"94\" text-anchor=\"middle\" class=\"tg\">1,80,000</text></svg>",
          "cap": "The same year, counted two ways"
        },
        {
          "move": "Reason",
          "think": "Start from cash profit and fix each difference: add fees earned but not received, take out the advance received, take out expenses incurred but unpaid, add back the advance paid.",
          "write": "1,72,000 + 60,000 − 36,000 − 40,000 + 24,000 = ₹1,80,000",
          "fig": "<svg viewBox=\"0 0 300 186\"><rect x=\"10\" y=\"61\" width=\"36\" height=\"89\" class=\"fn\"/><rect x=\"10\" y=\"61\" width=\"36\" height=\"89\" class=\"k1\"/><text x=\"30\" y=\"180\" text-anchor=\"middle\" class=\"ts\">1,72,000</text><rect x=\"60\" y=\"30\" width=\"36\" height=\"31\" class=\"fg\"/><rect x=\"60\" y=\"30\" width=\"36\" height=\"31\" class=\"k1\"/><text x=\"78\" y=\"26\" text-anchor=\"middle\" class=\"tg\">+60,000</text><rect x=\"110\" y=\"30\" width=\"36\" height=\"18.6\" class=\"fs\"/><rect x=\"110\" y=\"30\" width=\"36\" height=\"18.6\" class=\"r\"/><text x=\"128\" y=\"62\" text-anchor=\"middle\" class=\"tr\">−36,000</text><rect x=\"160\" y=\"48.6\" width=\"36\" height=\"20.7\" class=\"fs\"/><rect x=\"160\" y=\"48.6\" width=\"36\" height=\"20.7\" class=\"r\"/><text x=\"178\" y=\"83\" text-anchor=\"middle\" class=\"tr\">−40,000</text><rect x=\"210\" y=\"56.9\" width=\"36\" height=\"12.4\" class=\"fg\"/><rect x=\"210\" y=\"56.9\" width=\"36\" height=\"12.4\" class=\"k1\"/><text x=\"228\" y=\"51\" text-anchor=\"middle\" class=\"tg\">+24,000</text><rect x=\"256\" y=\"56.9\" width=\"36\" height=\"93.1\" class=\"fg\"/><rect x=\"256\" y=\"56.9\" width=\"36\" height=\"93.1\" class=\"k1\"/><text x=\"273\" y=\"180\" text-anchor=\"middle\" class=\"ts\">1,80,000</text><path d=\"M46 61H60 M96 30H110 M146 48.6H160 M196 69.3H210 M246 56.9H256\" class=\"m d\"/><line x1=\"6\" y1=\"150\" x2=\"296\" y2=\"150\" class=\"k1\"/><text x=\"28\" y=\"164\" text-anchor=\"middle\" class=\"ts\">cash</text><text x=\"78\" y=\"164\" text-anchor=\"middle\" class=\"ts\">fees due</text><text x=\"128\" y=\"164\" text-anchor=\"middle\" class=\"ts\">advance</text><text x=\"178\" y=\"164\" text-anchor=\"middle\" class=\"ts\">unpaid</text><text x=\"228\" y=\"164\" text-anchor=\"middle\" class=\"ts\">prepaid</text><text x=\"274\" y=\"164\" text-anchor=\"middle\" class=\"tg\">accrual</text></svg>",
          "cap": "From cash profit to accrual profit"
        },
        {
          "move": "Check",
          "think": "The reconciliation lands exactly on the accrual profit, so every item has been treated once and in the right direction.",
          "write": "Accrual − Cash = 1,80,000 − 1,72,000 = ₹8,000 = 60,000 − 36,000 − 40,000 + 24,000 ✓"
        }
      ],
      "answer": "(a) Cash basis profit ₹1,72,000. (b) Accrual basis profit ₹1,80,000. The accrual profit is the true profit of 2026-27: it adds the ₹60,000 of fees earned but not received and the ₹24,000 rent paid for next year, and removes the ₹36,000 advance received and the ₹40,000 of outstanding expenses.",
      "carry": "Sort every amount by two questions: did cash move this year, and does it belong to this year? Cash basis uses the first, accrual uses the second, and the reconciliation is the list of items where the answers differ.",
      "fig": "<svg viewBox=\"0 0 300 142\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Amounts for 2026-27 (₹)</text><rect x=\"2\" y=\"26\" width=\"296\" height=\"22\" class=\"fn\"/><rect x=\"2\" y=\"26\" width=\"296\" height=\"110\" class=\"k1\"/><line x1=\"2\" y1=\"48\" x2=\"298\" y2=\"48\" class=\"m\"/><line x1=\"2\" y1=\"70\" x2=\"298\" y2=\"70\" class=\"m\"/><line x1=\"2\" y1=\"92\" x2=\"298\" y2=\"92\" class=\"m\"/><line x1=\"2\" y1=\"114\" x2=\"298\" y2=\"114\" class=\"m\"/><line x1=\"126\" y1=\"26\" x2=\"126\" y2=\"136\" class=\"m\"/><line x1=\"202\" y1=\"26\" x2=\"202\" y2=\"136\" class=\"m\"/><text x=\"64\" y=\"41\" text-anchor=\"middle\" class=\"tn\">Item</text><text x=\"164\" y=\"41\" text-anchor=\"middle\" class=\"tn\">Amount</text><text x=\"250\" y=\"41\" text-anchor=\"middle\" class=\"tn\">Cash moved</text><text x=\"6\" y=\"63\" text-anchor=\"start\" class=\"ts\">Fees earned</text><text x=\"164\" y=\"63\" text-anchor=\"middle\" class=\"ts\">4,80,000</text><text x=\"250\" y=\"63\" text-anchor=\"middle\" class=\"ts\">4,20,000</text><text x=\"6\" y=\"85\" text-anchor=\"start\" class=\"ts\">Advance for next year</text><text x=\"164\" y=\"85\" text-anchor=\"middle\" class=\"ts\">36,000</text><text x=\"250\" y=\"85\" text-anchor=\"middle\" class=\"ts\">36,000</text><text x=\"6\" y=\"107\" text-anchor=\"start\" class=\"ts\">Expenses of the year</text><text x=\"164\" y=\"107\" text-anchor=\"middle\" class=\"ts\">3,00,000</text><text x=\"250\" y=\"107\" text-anchor=\"middle\" class=\"ts\">2,60,000</text><text x=\"6\" y=\"129\" text-anchor=\"start\" class=\"ts\">Rent for next year</text><text x=\"164\" y=\"129\" text-anchor=\"middle\" class=\"ts\">24,000</text><text x=\"250\" y=\"129\" text-anchor=\"middle\" class=\"ts\">24,000</text></svg>",
      "cap": "Kavya’s coaching centre, 2026-27"
    },
    {
      "title": "Which concepts were broken, and what is the true profit?",
      "level": "HOTS · Board 4 marks",
      "q": "In his first year, Ravi's accountant showed a profit of ₹9,00,000 after these treatments: (a) Ravi's house rent of ₹36,000, paid from business cash, was charged as rent expense; (b) land bought for ₹18,00,000 was shown at its market value of ₹25,00,000 and the rise of ₹7,00,000 was added to profit; (c) closing stock that cost ₹1,20,000 was valued at its selling price of ₹1,50,000; (d) ₹40,000 received in advance for goods to be delivered next year was added to sales. Name the concept broken in each and find the correct profit.",
      "hard": "Four different concepts hide in one question, and each wrong treatment moves profit in a different direction. One push up or down in the wrong direction gives a wrong answer.",
      "steps": [
        {
          "move": "Read",
          "think": "Four treatments, one reported profit. For each I need the concept, whether profit was overstated or understated, and by how much.",
          "write": "Reported profit ₹9,00,000. Items (a) to (d)."
        },
        {
          "move": "Reason",
          "think": "(a) The house rent is Ravi's personal expense: business entity is broken. It is drawings, not an expense, so profit was understated by ₹36,000. (b) Land must stay at cost: the cost concept is broken. The ₹7,00,000 is not earned, so profit was overstated by ₹7,00,000.",
          "write": "(a) Business entity: add back ₹36,000. (b) Cost concept: take out ₹7,00,000."
        },
        {
          "move": "Reason",
          "think": "(c) Stock must be at the lower of cost and net realisable value. Selling price is higher than cost, so cost wins: conservatism is broken and profit was overstated by ₹30,000. (d) The advance is not earned until delivery: revenue recognition is broken, profit overstated by ₹40,000.",
          "write": "(c) Conservatism: take out ₹30,000. (d) Revenue recognition: take out ₹40,000.",
          "fig": "<svg viewBox=\"0 0 300 148\"><rect x=\"65\" y=\"40\" width=\"70\" height=\"80\" class=\"fg\"/><rect x=\"65\" y=\"40\" width=\"70\" height=\"80\" class=\"k1\"/><text x=\"100\" y=\"84\" text-anchor=\"middle\" class=\"tg\">₹1,20,000</text><rect x=\"165\" y=\"20\" width=\"70\" height=\"100\" class=\"fw\"/><rect x=\"165\" y=\"20\" width=\"70\" height=\"100\" class=\"k1\"/><text x=\"200\" y=\"74\" text-anchor=\"middle\" class=\"tn\">₹1,50,000</text><text x=\"100\" y=\"30\" text-anchor=\"middle\" class=\"tg\">lower: use it</text><line x1=\"40\" y1=\"120\" x2=\"260\" y2=\"120\" class=\"k1\"/><text x=\"100\" y=\"136\" text-anchor=\"middle\" class=\"ts\">cost</text><text x=\"200\" y=\"136\" text-anchor=\"middle\" class=\"ts\">selling price</text></svg>",
          "cap": "Closing stock: the lower of the two"
        },
        {
          "move": "Do",
          "think": "Apply all four corrections to the reported profit.",
          "write": "Correct profit = 9,00,000 + 36,000 − 7,00,000 − 30,000 − 40,000 = ₹1,66,000",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"20\" class=\"fn\"/><rect x=\"204\" y=\"124\" width=\"92\" height=\"20\" class=\"fg\"/><rect x=\"4\" y=\"4\" width=\"292\" height=\"140\" class=\"k1\"/><line x1=\"4\" y1=\"24\" x2=\"296\" y2=\"24\" class=\"m\"/><line x1=\"4\" y1=\"44\" x2=\"296\" y2=\"44\" class=\"m\"/><line x1=\"4\" y1=\"64\" x2=\"296\" y2=\"64\" class=\"m\"/><line x1=\"4\" y1=\"84\" x2=\"296\" y2=\"84\" class=\"m\"/><line x1=\"4\" y1=\"104\" x2=\"296\" y2=\"104\" class=\"m\"/><line x1=\"4\" y1=\"124\" x2=\"296\" y2=\"124\" class=\"k1\"/><line x1=\"204\" y1=\"4\" x2=\"204\" y2=\"144\" class=\"m\"/><text x=\"104\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Item</text><text x=\"250\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Profit (₹)</text><text x=\"8\" y=\"38\" text-anchor=\"start\" class=\"ts\">Reported profit</text><text x=\"250\" y=\"38\" text-anchor=\"middle\" class=\"ts\">9,00,000</text><text x=\"8\" y=\"58\" text-anchor=\"start\" class=\"ts\">(a) drawings, not expense</text><text x=\"250\" y=\"58\" text-anchor=\"middle\" class=\"tg\">+36,000</text><text x=\"8\" y=\"78\" text-anchor=\"start\" class=\"ts\">(b) land stays at cost</text><text x=\"250\" y=\"78\" text-anchor=\"middle\" class=\"tr\">−7,00,000</text><text x=\"8\" y=\"98\" text-anchor=\"start\" class=\"ts\">(c) stock at cost</text><text x=\"250\" y=\"98\" text-anchor=\"middle\" class=\"tr\">−30,000</text><text x=\"8\" y=\"118\" text-anchor=\"start\" class=\"ts\">(d) advance is a liability</text><text x=\"250\" y=\"118\" text-anchor=\"middle\" class=\"tr\">−40,000</text><text x=\"8\" y=\"138\" text-anchor=\"start\" class=\"tn\">Correct profit</text><text x=\"250\" y=\"138\" text-anchor=\"middle\" class=\"tg\">1,66,000</text></svg>",
          "cap": "All four corrections in one table"
        },
        {
          "move": "Check",
          "think": "Only one correction raised profit, the drawings item, and three lowered it, which fits: wrong treatments that inflate profit are the common ones. Also the ₹36,000 now appears as drawings and the ₹40,000 as an advance from a customer, a liability, so nothing has vanished.",
          "write": "+36,000 − 7,70,000 = −7,34,000; 9,00,000 − 7,34,000 = ₹1,66,000 ✓"
        }
      ],
      "answer": "(a) Business entity, (b) cost concept, (c) conservatism, (d) revenue recognition. The correct profit is ₹1,66,000. The ₹36,000 is shown as drawings, the land stays at ₹18,00,000, the closing stock at ₹1,20,000 and the ₹40,000 as an advance from a customer.",
      "carry": "For each wrong treatment write three things: the concept, the direction (profit too high or too low) and the amount. Then make all the corrections in one line.",
      "fig": "<svg viewBox=\"0 0 300 168\"><rect x=\"6\" y=\"8\" width=\"140\" height=\"56\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"8\" width=\"140\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"76\" y=\"33\" text-anchor=\"middle\" class=\"tn\">(a) House rent</text><text x=\"76\" y=\"48\" text-anchor=\"middle\" class=\"ts\">₹36,000 as expense</text><rect x=\"154\" y=\"8\" width=\"140\" height=\"56\" rx=\"6\" class=\"fs\"/><rect x=\"154\" y=\"8\" width=\"140\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"224\" y=\"33\" text-anchor=\"middle\" class=\"tn\">(b) Land</text><text x=\"224\" y=\"48\" text-anchor=\"middle\" class=\"ts\">+₹7,00,000 to profit</text><rect x=\"6\" y=\"76\" width=\"140\" height=\"56\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"76\" width=\"140\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"76\" y=\"101\" text-anchor=\"middle\" class=\"tn\">(c) Stock</text><text x=\"76\" y=\"116\" text-anchor=\"middle\" class=\"ts\">at selling ₹1,50,000</text><rect x=\"154\" y=\"76\" width=\"140\" height=\"56\" rx=\"6\" class=\"fs\"/><rect x=\"154\" y=\"76\" width=\"140\" height=\"56\" rx=\"6\" class=\"k1\"/><text x=\"224\" y=\"101\" text-anchor=\"middle\" class=\"tn\">(d) Advance</text><text x=\"224\" y=\"116\" text-anchor=\"middle\" class=\"ts\">₹40,000 added to sales</text><text x=\"150\" y=\"158\" text-anchor=\"middle\" class=\"ts\">For each: which concept, and profit up or down?</text></svg>",
      "cap": "Four treatments behind a profit of ₹9,00,000"
    },
    {
      "title": "GST across three stages and two states",
      "level": "Board 3 to 4 marks · HOTS",
      "q": "A manufacturer in Chennai (Tamil Nadu) sells goods to a wholesaler in Coimbatore (Tamil Nadu) for ₹2,00,000. The wholesaler sells them to a retailer in Bengaluru (Karnataka) for ₹2,50,000, and the retailer sells them to consumers in Bengaluru for ₹3,00,000. GST is 18% (an example rate). For each stage find the kind of GST charged, the output tax, the input tax credit and the net tax paid.",
      "hard": "The kind of tax changes from stage to stage (same state, then another state, then same state), and students either forget the credit or pay tax on the full price at every stage.",
      "steps": [
        {
          "move": "Picture",
          "think": "Draw the chain: Chennai to Coimbatore is inside Tamil Nadu, Coimbatore to Bengaluru crosses into Karnataka, Bengaluru to the consumer is inside Karnataka.",
          "write": "Stage 1: same state. Stage 2: another state. Stage 3: same state.",
          "fig": "<svg viewBox=\"0 0 300 132\"><rect x=\"4\" y=\"30\" width=\"150\" height=\"90\" class=\"fs\"/><rect x=\"158\" y=\"30\" width=\"138\" height=\"90\" class=\"fn\"/><line x1=\"156\" y1=\"26\" x2=\"156\" y2=\"86\" class=\"m d\"/><line x1=\"156\" y1=\"104\" x2=\"156\" y2=\"124\" class=\"m d\"/><text x=\"10\" y=\"44\" text-anchor=\"start\" class=\"tn\">Tamil Nadu</text><text x=\"290\" y=\"44\" text-anchor=\"end\" class=\"tn\">Karnataka</text><text x=\"36\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Chennai</text><text x=\"118\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Coimbatore</text><text x=\"200\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Bengaluru</text><text x=\"268\" y=\"64\" text-anchor=\"middle\" class=\"ts\">consumer</text><line x1=\"42\" y1=\"80\" x2=\"110\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"124\" y1=\"80\" x2=\"192\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"206\" y1=\"80\" x2=\"260\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"36\" cy=\"80\" r=\"5\" class=\"ink\"/><circle cx=\"118\" cy=\"80\" r=\"5\" class=\"ink\"/><circle cx=\"200\" cy=\"80\" r=\"5\" class=\"ink\"/><circle cx=\"268\" cy=\"80\" r=\"5\" class=\"ink\"/><text x=\"77\" y=\"98\" text-anchor=\"middle\" class=\"tn\">CGST+SGST</text><text x=\"159\" y=\"98\" text-anchor=\"middle\" class=\"to\">IGST</text><text x=\"233\" y=\"98\" text-anchor=\"middle\" class=\"tn\">CGST+SGST</text><text x=\"36\" y=\"114\" text-anchor=\"middle\" class=\"ts\">maker</text><text x=\"118\" y=\"114\" text-anchor=\"middle\" class=\"ts\">wholesaler</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"ts\">retailer</text></svg>",
          "cap": "Same state, another state, same state"
        },
        {
          "move": "Recall",
          "think": "Same state: CGST and SGST, half the rate each. Another state: IGST at the full rate. Each business pays only output tax minus the tax it paid on its purchases.",
          "write": "Net GST payable = Output GST − Input tax credit"
        },
        {
          "move": "Do",
          "think": "Stage 1: the manufacturer has no input in this question, so it pays the full output tax.",
          "write": "CGST 9% = ₹18,000, SGST 9% = ₹18,000. Output ₹36,000, credit 0, net ₹36,000."
        },
        {
          "move": "Do",
          "think": "Stage 2: IGST on ₹2,50,000. The wholesaler paid ₹36,000 when buying, and can use that credit.",
          "write": "IGST 18% = ₹45,000. Credit ₹36,000. Net ₹9,000."
        },
        {
          "move": "Do",
          "think": "Stage 3: CGST and SGST on ₹3,00,000. The retailer paid ₹45,000 IGST when buying, so that is its credit.",
          "write": "CGST ₹27,000 + SGST ₹27,000 = ₹54,000. Credit ₹45,000. Net ₹9,000."
        },
        {
          "move": "Check",
          "think": "The total tax paid in stages should equal 18% of the final price paid by the consumer, because each stage pays only on the value it added.",
          "write": "36,000 + 9,000 + 9,000 = ₹54,000 = 18% of 3,00,000 ✓",
          "fig": "<svg viewBox=\"0 0 300 114\"><rect x=\"20\" y=\"18\" width=\"166.7\" height=\"26\" class=\"fn\"/><rect x=\"20\" y=\"18\" width=\"166.7\" height=\"26\" class=\"k1\"/><rect x=\"186.7\" y=\"18\" width=\"41.7\" height=\"26\" class=\"fo\"/><rect x=\"186.7\" y=\"18\" width=\"41.7\" height=\"26\" class=\"k1\"/><rect x=\"228.4\" y=\"18\" width=\"41.6\" height=\"26\" class=\"fs\"/><rect x=\"228.4\" y=\"18\" width=\"41.6\" height=\"26\" class=\"k1\"/><text x=\"103\" y=\"35\" text-anchor=\"middle\" class=\"tn\">36,000</text><text x=\"207.5\" y=\"35\" text-anchor=\"middle\" class=\"to\">9,000</text><text x=\"249\" y=\"35\" text-anchor=\"middle\" class=\"tn\">9,000</text><text x=\"103\" y=\"58\" text-anchor=\"middle\" class=\"ts\">stage 1</text><text x=\"207.5\" y=\"58\" text-anchor=\"middle\" class=\"ts\">stage 2</text><text x=\"249\" y=\"72\" text-anchor=\"middle\" class=\"ts\">stage 3</text><rect x=\"20\" y=\"80\" width=\"250\" height=\"26\" class=\"fg\"/><rect x=\"20\" y=\"80\" width=\"250\" height=\"26\" class=\"k1\"/><text x=\"145\" y=\"98\" text-anchor=\"middle\" class=\"tg\">18% of ₹3,00,000 = ₹54,000</text></svg>",
          "cap": "The stages add up to the tax on the final price"
        }
      ],
      "answer": "Stage 1 (Chennai to Coimbatore): CGST + SGST, output ₹36,000, net ₹36,000. Stage 2 (Coimbatore to Bengaluru): IGST, output ₹45,000, credit ₹36,000, net ₹9,000. Stage 3 (Bengaluru to consumer): CGST + SGST, output ₹54,000, credit ₹45,000, net ₹9,000. Total GST ₹54,000, all of it borne by the final consumer.",
      "carry": "Decide the kind of tax from the two states at each stage, then pay only output minus input. The sum of all the stages always equals the tax on the final price: that is how GST removes tax on tax.",
      "fig": "<svg viewBox=\"0 0 300 146\"><rect x=\"4\" y=\"30\" width=\"150\" height=\"90\" class=\"fs\"/><rect x=\"158\" y=\"30\" width=\"138\" height=\"90\" class=\"fn\"/><line x1=\"156\" y1=\"26\" x2=\"156\" y2=\"86\" class=\"m d\"/><line x1=\"156\" y1=\"104\" x2=\"156\" y2=\"124\" class=\"m d\"/><text x=\"10\" y=\"44\" text-anchor=\"start\" class=\"tn\">Tamil Nadu</text><text x=\"290\" y=\"44\" text-anchor=\"end\" class=\"tn\">Karnataka</text><text x=\"36\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Chennai</text><text x=\"118\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Coimbatore</text><text x=\"200\" y=\"64\" text-anchor=\"middle\" class=\"ts\">Bengaluru</text><text x=\"268\" y=\"64\" text-anchor=\"middle\" class=\"ts\">consumer</text><line x1=\"42\" y1=\"80\" x2=\"110\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"124\" y1=\"80\" x2=\"192\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"206\" y1=\"80\" x2=\"260\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><circle cx=\"36\" cy=\"80\" r=\"5\" class=\"ink\"/><circle cx=\"118\" cy=\"80\" r=\"5\" class=\"ink\"/><circle cx=\"200\" cy=\"80\" r=\"5\" class=\"ink\"/><circle cx=\"268\" cy=\"80\" r=\"5\" class=\"ink\"/><text x=\"77\" y=\"98\" text-anchor=\"middle\" class=\"ts\">₹2,00,000</text><text x=\"159\" y=\"98\" text-anchor=\"middle\" class=\"ts\">₹2,50,000</text><text x=\"233\" y=\"98\" text-anchor=\"middle\" class=\"ts\">₹3,00,000</text><text x=\"36\" y=\"114\" text-anchor=\"middle\" class=\"ts\">maker</text><text x=\"118\" y=\"114\" text-anchor=\"middle\" class=\"ts\">wholesaler</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"ts\">retailer</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">GST 18%: which tax at each arrow?</text></svg>",
      "cap": "Three sales, two states"
    }
  ],
  "stuck": [
    {
      "move": "Ask the concept's question",
      "how": "Each concept answers one plain question. Turn the situation into that question and the concept names itself.",
      "eg": "“At what value is the land shown?” is a value question, so look at the cost concept; “for which year is this rent?” is a period question.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"6\" y=\"10\" width=\"168\" height=\"40\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"10\" width=\"168\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"90\" y=\"27\" text-anchor=\"middle\" class=\"t\">At what value?</text><text x=\"90\" y=\"42\" text-anchor=\"middle\" class=\"ts\">is the land shown</text><line x1=\"176\" y1=\"30\" x2=\"194\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"196\" y=\"10\" width=\"98\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"196\" y=\"10\" width=\"98\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"245\" y=\"27\" text-anchor=\"middle\" class=\"tn\">cost</text><text x=\"245\" y=\"42\" text-anchor=\"middle\" class=\"ts\">concept</text><rect x=\"6\" y=\"62\" width=\"168\" height=\"40\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"62\" width=\"168\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"90\" y=\"79\" text-anchor=\"middle\" class=\"t\">For which year?</text><text x=\"90\" y=\"94\" text-anchor=\"middle\" class=\"ts\">is this rent</text><line x1=\"176\" y1=\"82\" x2=\"194\" y2=\"82\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"196\" y=\"62\" width=\"98\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"196\" y=\"62\" width=\"98\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"245\" y=\"79\" text-anchor=\"middle\" class=\"tn\">period,</text><text x=\"245\" y=\"94\" text-anchor=\"middle\" class=\"ts\">matching</text></svg>",
      "cap": "The question names the concept"
    },
    {
      "move": "Draw a timeline of the year",
      "how": "Draw 1 April to 31 March and mark when cash moved and when the benefit was earned or used.",
      "eg": "Rent of ₹24,000 paid on 1 January 2027 for 12 months: only January to March, 3 months or ₹6,000, falls in 2026-27; ₹18,000 is prepaid.",
      "fig": "<svg viewBox=\"0 0 300 124\"><rect x=\"131.4\" y=\"40\" width=\"37.2\" height=\"22\" class=\"fo\"/><rect x=\"131.4\" y=\"40\" width=\"37.2\" height=\"22\" class=\"k1\"/><rect x=\"168.6\" y=\"40\" width=\"111.4\" height=\"22\" class=\"fn\"/><rect x=\"168.6\" y=\"40\" width=\"111.4\" height=\"22\" class=\"k1\"/><text x=\"150\" y=\"32\" text-anchor=\"middle\" class=\"to\">3 months ₹6,000</text><text x=\"224\" y=\"56\" text-anchor=\"middle\" class=\"ts\">prepaid ₹18,000</text><line x1=\"14\" y1=\"80\" x2=\"290\" y2=\"80\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"168.6\" y1=\"38\" x2=\"168.6\" y2=\"88\" class=\"a d\"/><path d=\"M20 75v10 M131.4 75v10 M280 75v10\" class=\"k1\"/><text x=\"20\" y=\"98\" text-anchor=\"start\" class=\"ts\">1 Apr 2026</text><text x=\"131.4\" y=\"114\" text-anchor=\"middle\" class=\"ts\">1 Jan 2027</text><text x=\"168.6\" y=\"98\" text-anchor=\"middle\" class=\"to\">31 Mar 2027</text><text x=\"288\" y=\"114\" text-anchor=\"end\" class=\"ts\">31 Dec 2027</text></svg>",
      "cap": "Rent of ₹24,000 paid on 1 January 2027 for 12 months"
    },
    {
      "move": "Try the extreme case",
      "how": "Push the situation to its limit and see what the concept must say there.",
      "eg": "If the business were closing tomorrow, a machine would be worth only its resale value. It is not closing, so going concern keeps it at cost less depreciation.",
      "fig": "<svg viewBox=\"0 0 300 128\"><rect x=\"2\" y=\"44\" width=\"94\" height=\"42\" rx=\"6\" class=\"fs\"/><rect x=\"2\" y=\"44\" width=\"94\" height=\"42\" rx=\"6\" class=\"k1\"/><text x=\"49\" y=\"62\" text-anchor=\"middle\" class=\"tn\">Machine</text><text x=\"49\" y=\"77\" text-anchor=\"middle\" class=\"ts\">cost ₹2,00,000</text><line x1=\"98\" y1=\"56\" x2=\"148\" y2=\"32\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"98\" y1=\"74\" x2=\"148\" y2=\"98\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"150\" y=\"8\" width=\"144\" height=\"44\" rx=\"6\" class=\"fw\"/><rect x=\"150\" y=\"8\" width=\"144\" height=\"44\" rx=\"6\" class=\"m d\"/><text x=\"222\" y=\"27\" text-anchor=\"middle\" class=\"tn\">closing tomorrow?</text><text x=\"222\" y=\"42\" text-anchor=\"middle\" class=\"ts\">resale value</text><rect x=\"150\" y=\"76\" width=\"144\" height=\"44\" rx=\"6\" class=\"fg\"/><rect x=\"150\" y=\"76\" width=\"144\" height=\"44\" rx=\"6\" class=\"k1\"/><text x=\"222\" y=\"95\" text-anchor=\"middle\" class=\"tg\">going on</text><text x=\"222\" y=\"110\" text-anchor=\"middle\" class=\"ts\">cost − depreciation</text></svg>",
      "cap": "The extreme case shows what going concern changes"
    },
    {
      "move": "Work backwards from cash to accrual",
      "how": "If you know one profit, reach the other by fixing each item where cash and period differ.",
      "eg": "Cash profit + revenue not yet received − advances received − outstanding expenses + prepaid expenses = accrual profit.",
      "fig": "<svg viewBox=\"0 0 300 148\"><rect x=\"80\" y=\"4\" width=\"140\" height=\"28\" rx=\"6\" class=\"fn\"/><rect x=\"80\" y=\"4\" width=\"140\" height=\"28\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"22.5\" text-anchor=\"middle\" class=\"tn\">Cash profit</text><text x=\"150\" y=\"50\" text-anchor=\"middle\" class=\"tg\">+ revenue not yet received</text><text x=\"150\" y=\"68\" text-anchor=\"middle\" class=\"tr\">− advances received</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" class=\"tr\">− outstanding expenses</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"tg\">+ prepaid expenses</text><rect x=\"80\" y=\"116\" width=\"140\" height=\"28\" rx=\"6\" class=\"fg\"/><rect x=\"80\" y=\"116\" width=\"140\" height=\"28\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"134.5\" text-anchor=\"middle\" class=\"tg\">Accrual profit</text></svg>",
      "cap": "Fix each item where cash and period differ"
    },
    {
      "move": "Borrow the same-state pattern",
      "how": "For any GST question, first compare the two states, then reuse the one pattern.",
      "eg": "₹20,000 within one state at 18%: CGST ₹1,800 + SGST ₹1,800. To another state: IGST ₹3,600.",
      "fig": "<svg viewBox=\"0 0 300 128\"><rect x=\"6\" y=\"8\" width=\"140\" height=\"92\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"8\" width=\"140\" height=\"92\" rx=\"6\" class=\"k1\"/><text x=\"76\" y=\"28\" text-anchor=\"middle\" class=\"tn\">Same state</text><text x=\"76\" y=\"46\" text-anchor=\"middle\" class=\"ts\">₹20,000 at 18%</text><text x=\"76\" y=\"70\" text-anchor=\"middle\" class=\"tn\">CGST ₹1,800</text><text x=\"76\" y=\"88\" text-anchor=\"middle\" class=\"tn\">SGST ₹1,800</text><rect x=\"154\" y=\"8\" width=\"140\" height=\"92\" rx=\"6\" class=\"fn\"/><rect x=\"154\" y=\"8\" width=\"140\" height=\"92\" rx=\"6\" class=\"k1\"/><text x=\"224\" y=\"28\" text-anchor=\"middle\" class=\"tn\">Another state</text><text x=\"224\" y=\"46\" text-anchor=\"middle\" class=\"ts\">₹20,000 at 18%</text><text x=\"224\" y=\"79\" text-anchor=\"middle\" class=\"to\">IGST ₹3,600</text><text x=\"150\" y=\"120\" text-anchor=\"middle\" class=\"ts\">compare the two states first</text></svg>",
      "cap": "One pattern for every GST question"
    },
    {
      "move": "Ask: would it change a decision?",
      "how": "For materiality or disclosure, picture a reader of the accounts and ask whether knowing the item would change what they decide.",
      "eg": "A ₹150 stapler: no, so expense it. A pending court case that could cost the firm heavily: yes, so disclose it in the notes.",
      "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"75\" y=\"6\" width=\"150\" height=\"32\" rx=\"6\" class=\"fo\"/><rect x=\"75\" y=\"6\" width=\"150\" height=\"32\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"26.5\" text-anchor=\"middle\" class=\"to\">Change a decision?</text><path d=\"M120 40L72 58 M180 40L228 58\" class=\"m d\"/><rect x=\"6\" y=\"60\" width=\"132\" height=\"30\" rx=\"6\" class=\"fw\"/><rect x=\"6\" y=\"60\" width=\"132\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"72\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">₹150 stapler</text><rect x=\"162\" y=\"60\" width=\"132\" height=\"30\" rx=\"6\" class=\"fw\"/><rect x=\"162\" y=\"60\" width=\"132\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"228\" y=\"79.5\" text-anchor=\"middle\" class=\"t\">pending court case</text><line x1=\"72\" y1=\"92\" x2=\"72\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"80\" y=\"105\" text-anchor=\"start\" class=\"ts\">no</text><line x1=\"228\" y1=\"92\" x2=\"228\" y2=\"110\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"236\" y=\"105\" text-anchor=\"start\" class=\"to\">yes</text><rect x=\"6\" y=\"112\" width=\"132\" height=\"30\" rx=\"6\" class=\"fs\"/><rect x=\"6\" y=\"112\" width=\"132\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"72\" y=\"131.5\" text-anchor=\"middle\" class=\"tn\">expense it</text><rect x=\"162\" y=\"112\" width=\"132\" height=\"30\" rx=\"6\" class=\"fo\"/><rect x=\"162\" y=\"112\" width=\"132\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"228\" y=\"131.5\" text-anchor=\"middle\" class=\"to\">disclose in notes</text></svg>",
      "cap": "Picture a reader of the accounts"
    }
  ],
  "checks": [
    "An advance received is a liability, not revenue; an outstanding expense is added to the expense of the period.",
    "Fixed assets stay at cost less depreciation, never at market value; closing stock is at the lower of cost and net realisable value.",
    "GST: same state means CGST + SGST at half the rate each; another state means IGST at the full rate; tax is on the value after trade discount.",
    "In a cash and accrual question, check that the reconciliation adds up exactly to the accrual profit."
  ],
  "life": {
    "examples": [
      {
        "title": "Revenue recognition: paid now, earned later",
        "q": "On 25 March 2027 a firm receives ₹15,000 for goods it will deliver on 10 April 2027. Its year ends on 31 March. Is the ₹15,000 revenue of 2026-27?",
        "life": "When you book a train ticket on IRCTC weeks before the journey, you pay at booking but travel later, and if you cancel you get the fare back less a cancellation charge.",
        "solve": "The real thing says: money paid before the service is given is not yet fully earned, because it may still have to be returned. Prove it: by revenue recognition, revenue is earned when the goods are delivered, on 10 April 2027, so the ₹15,000 is revenue of 2027-28. On 31 March 2027 it is a liability: an advance from a customer.",
        "cap": "Money comes in before the service is given",
        "fig": "<svg viewBox=\"0 0 300 136\"><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Paid now, earned later</text><rect x=\"5\" y=\"36\" width=\"90\" height=\"40\" rx=\"6\" class=\"fs\"/><rect x=\"5\" y=\"36\" width=\"90\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"50\" y=\"53\" text-anchor=\"middle\" class=\"tn\">Booked</text><text x=\"50\" y=\"68\" text-anchor=\"middle\" class=\"ts\">cash in now</text><rect x=\"205\" y=\"36\" width=\"90\" height=\"40\" rx=\"6\" class=\"fg\"/><rect x=\"205\" y=\"36\" width=\"90\" height=\"40\" rx=\"6\" class=\"k1\"/><text x=\"250\" y=\"53\" text-anchor=\"middle\" class=\"tg\">Journey</text><text x=\"250\" y=\"68\" text-anchor=\"middle\" class=\"ts\">service given</text><line x1=\"50\" y1=\"78\" x2=\"50\" y2=\"96\" class=\"k1\"/><line x1=\"250\" y1=\"78\" x2=\"250\" y2=\"96\" class=\"k1\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"105\" class=\"a d\"/><line x1=\"14\" y1=\"100\" x2=\"288\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"95\" x2=\"50\" y2=\"105\" class=\"k1\"/><text x=\"50\" y=\"118\" text-anchor=\"middle\" class=\"ts\">25 March</text><line x1=\"150\" y1=\"95\" x2=\"150\" y2=\"105\" class=\"k1\"/><text x=\"150\" y=\"118\" text-anchor=\"middle\" class=\"to\">31 March</text><line x1=\"250\" y1=\"95\" x2=\"250\" y2=\"105\" class=\"k1\"/><text x=\"250\" y=\"118\" text-anchor=\"middle\" class=\"ts\">10 April</text></svg>"
      },
      {
        "title": "Conservatism: stock at the lower value",
        "q": "On 31 March a shop has 200 winter jackets that cost ₹400 each, but they can now be sold for only ₹300 each. At what value is the closing stock shown?",
        "life": "At the end of a season, clothing shops hold clearance sales and often sell unsold winter wear for less than they paid for it, because it will not sell at the old price.",
        "solve": "The real thing says: the shop has already lost value on these jackets, before it sells them. Prove it: by conservatism (and AS 2) closing stock is valued at the lower of cost and net realisable value. Lower of ₹400 and ₹300 is ₹300, so stock = 200 × 300 = ₹60,000. The expected loss of 200 × 100 = ₹20,000 is provided for now.",
        "cap": "The price tag has fallen below cost",
        "fig": "<svg viewBox=\"0 0 300 150\"><polygon points=\"50,30 70,24 90,30 108,52 96,60 90,54 90,112 50,112 50,54 44,60 32,52\" class=\"fs\"/><polygon points=\"50,30 70,24 90,30 108,52 96,60 90,54 90,112 50,112 50,54 44,60 32,52\" class=\"k1\"/><line x1=\"70\" y1=\"34\" x2=\"70\" y2=\"108\" class=\"m\"/><rect x=\"130\" y=\"20\" width=\"160\" height=\"36\" rx=\"6\" class=\"fw\"/><rect x=\"130\" y=\"20\" width=\"160\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"210\" y=\"42.5\" text-anchor=\"middle\" class=\"tn\">cost ₹400 each</text><rect x=\"130\" y=\"70\" width=\"160\" height=\"36\" rx=\"6\" class=\"fo\"/><rect x=\"130\" y=\"70\" width=\"160\" height=\"36\" rx=\"6\" class=\"k1\"/><text x=\"210\" y=\"92.5\" text-anchor=\"middle\" class=\"to\">sale now ₹300 each</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">200 jackets in stock on 31 March</text></svg>"
      },
      {
        "title": "GST within one state",
        "q": "A firm in Lucknow sells goods worth ₹20,000 to a buyer in Kanpur, both in Uttar Pradesh, at 18% GST (an example rate). How is the tax charged?",
        "life": "A restaurant bill in India usually shows GST as two equal lines, CGST 2.5% and SGST 2.5%, because the restaurant and the diner are in the same state.",
        "solve": "The real thing says: within one state the tax is split into two equal halves, one for the Centre and one for the state. Prove it: Lucknow and Kanpur are both in Uttar Pradesh, so it is an intra-state supply: CGST 9% = ₹1,800 and SGST 9% = ₹1,800, total ₹3,600, and the buyer pays ₹23,600. A buyer in another state would be charged one line: IGST 18% = ₹3,600.",
        "cap": "Two equal halves on a bill within one state",
        "fig": "<svg viewBox=\"0 0 300 172\"><rect x=\"60\" y=\"6\" width=\"180\" height=\"158\" rx=\"6\" class=\"fw\"/><rect x=\"60\" y=\"6\" width=\"180\" height=\"158\" rx=\"6\" class=\"k1\"/><text x=\"150\" y=\"26\" text-anchor=\"middle\" class=\"tn\">RESTAURANT BILL</text><text x=\"72\" y=\"52\" text-anchor=\"start\" class=\"ts\">Food</text><text x=\"228\" y=\"52\" text-anchor=\"end\" class=\"t\">₹800.00</text><text x=\"72\" y=\"74\" text-anchor=\"start\" class=\"to\">CGST 2.5%</text><text x=\"228\" y=\"74\" text-anchor=\"end\" class=\"to\">₹20.00</text><text x=\"72\" y=\"96\" text-anchor=\"start\" class=\"to\">SGST 2.5%</text><text x=\"228\" y=\"96\" text-anchor=\"end\" class=\"to\">₹20.00</text><line x1=\"72\" y1=\"106\" x2=\"228\" y2=\"106\" class=\"k1\"/><text x=\"72\" y=\"124\" text-anchor=\"start\" class=\"t\">Total</text><text x=\"228\" y=\"124\" text-anchor=\"end\" class=\"tn\">₹840.00</text><text x=\"150\" y=\"152\" text-anchor=\"middle\" class=\"tg\">same state: two halves</text></svg>"
      }
    ]
  }
};
