/* Accountancy Studio (Class 11), Chapter 8 Financial Statements I: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "accountancy11",
  "id": "ch8",
  "model": {
    "name": "Classify, place, profit, link, check",
    "idea": "Every question in this chapter asks where an item belongs and what it does to profit. Decide capital or revenue, send each trial balance item to its one home, find gross profit and then net profit, carry the profit to capital, and check that the balance sheet agrees.",
    "steps": [
      {
        "k": "Capital or revenue?",
        "ask": "Does this item give benefit beyond the year, or is it used up within the year?",
        "tip": "Benefit over years: balance sheet. Used up this year: trading or profit and loss account."
      },
      {
        "k": "Direct or indirect?",
        "ask": "Is this cost part of buying the goods or getting them ready for sale?",
        "tip": "Direct expenses (wages, carriage inwards, freight inwards) go to the trading account. Office, selling and finance costs go to profit and loss."
      },
      {
        "k": "One home for each item",
        "ask": "Have I used every trial balance item once, and closing stock given outside it twice?",
        "tip": "Tick each item as you use it. Closing stock from outside: credit side of trading and current assets."
      },
      {
        "k": "Find the profits in order",
        "ask": "Gross profit from trading, operating profit from normal operations, net profit at the bottom?",
        "tip": "Gross profit = Net sales − Cost of goods sold. Operating profit leaves out non-operating items such as interest on loan and loss by fire."
      },
      {
        "k": "Link and arrange",
        "ask": "Did net profit go to capital and drawings come off it, and is one order used on both sides?",
        "tip": "Closing capital = Opening capital + Net profit − Drawings. Liquidity: cash first. Permanence: land and capital first."
      },
      {
        "k": "Check the balance",
        "ask": "Do assets equal liabilities plus capital?",
        "tip": "If not, look for an item used twice or not at all."
      }
    ],
    "cues": [
      [
        "installation, freight or legal fees on a new asset",
        "capital expenditure: add it to the cost of the asset, not to profit and loss"
      ],
      [
        "carriage, freight or wages",
        "inwards and direct: trading account; outwards: profit and loss account"
      ],
      [
        "closing stock given below the trial balance",
        "two places: credit side of the trading account and current assets"
      ],
      [
        "closing stock inside the trial balance",
        "purchases are already adjusted: show it in the balance sheet only"
      ],
      [
        "operating profit",
        "Net profit + Non-operating expenses − Non-operating incomes"
      ],
      [
        "sale of a fixed asset",
        "the money is a capital receipt; only the profit or loss on the sale goes to profit and loss"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><rect x=\"5\" y=\"80\" width=\"64\" height=\"40\" rx=\"7\" class=\"fs\"/><rect x=\"5\" y=\"80\" width=\"64\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"37\" y=\"97\" text-anchor=\"middle\" class=\"tn\">Trial</text><text x=\"37\" y=\"112\" text-anchor=\"middle\" class=\"ts\">balance</text><rect x=\"92\" y=\"8\" width=\"122\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"92\" y=\"8\" width=\"122\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"153\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Trading A/c</text><text x=\"153\" y=\"40\" text-anchor=\"middle\" class=\"ts\">gross profit</text><rect x=\"92\" y=\"80\" width=\"122\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"92\" y=\"80\" width=\"122\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"153\" y=\"97\" text-anchor=\"middle\" class=\"tn\">Profit and Loss</text><text x=\"153\" y=\"112\" text-anchor=\"middle\" class=\"ts\">net profit</text><rect x=\"92\" y=\"152\" width=\"122\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"92\" y=\"152\" width=\"122\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"153\" y=\"169\" text-anchor=\"middle\" class=\"tn\">Balance sheet</text><text x=\"153\" y=\"184\" text-anchor=\"middle\" class=\"ts\">capital, assets</text><line x1=\"69\" y1=\"92\" x2=\"90\" y2=\"36\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"69\" y1=\"100\" x2=\"90\" y2=\"100\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"69\" y1=\"108\" x2=\"90\" y2=\"166\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"153\" y1=\"48\" x2=\"153\" y2=\"78\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"153\" y1=\"120\" x2=\"153\" y2=\"150\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"158\" y=\"67\" text-anchor=\"start\" class=\"ts\">GP</text><text x=\"158\" y=\"139\" text-anchor=\"start\" class=\"ts\">NP to capital</text><rect x=\"232\" y=\"80\" width=\"64\" height=\"40\" rx=\"7\" class=\"fo\"/><rect x=\"232\" y=\"80\" width=\"64\" height=\"40\" rx=\"7\" class=\"a\"/><text x=\"264\" y=\"97\" text-anchor=\"middle\" class=\"to\">Closing</text><text x=\"264\" y=\"112\" text-anchor=\"middle\" class=\"ts\">stock</text><line x1=\"244\" y1=\"80\" x2=\"216\" y2=\"44\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"244\" y1=\"120\" x2=\"216\" y2=\"158\" class=\"a\" marker-end=\"url(#ao)\"/></svg>",
    "cap": "Each item has one home; closing stock given outside has two"
  },
  "critical": [
    {
      "type": "why",
      "q": "Wages paid to install a new machine are capital expenditure, but wages paid to factory workers are revenue expenditure. Why does the same word get two treatments?",
      "hint": "Do not look at the word, look at what each payment buys. Which payment still helps the business next year?",
      "answer": "Installation wages are part of the cost of getting the machine ready for use, and the machine serves for many years, so they are added to the machinery account in the balance sheet. Factory wages pay for making this year's goods; that benefit is used up within the year, so they are a direct expense in the trading account. The purpose of a payment, not its name, decides capital or revenue.",
      "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"8\" y=\"10\" width=\"126\" height=\"36\" rx=\"7\" class=\"fs\"/><rect x=\"8\" y=\"10\" width=\"126\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"71\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Wages ₹</text><text x=\"71\" y=\"40\" text-anchor=\"middle\" class=\"ts\">install new machine</text><rect x=\"166\" y=\"10\" width=\"126\" height=\"36\" rx=\"7\" class=\"fs\"/><rect x=\"166\" y=\"10\" width=\"126\" height=\"36\" rx=\"7\" class=\"k1\"/><text x=\"229\" y=\"25\" text-anchor=\"middle\" class=\"tn\">Wages ₹</text><text x=\"229\" y=\"40\" text-anchor=\"middle\" class=\"ts\">this year’s goods</text><line x1=\"70\" y1=\"48\" x2=\"70\" y2=\"78\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"230\" y1=\"48\" x2=\"230\" y2=\"78\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"30\" y=\"82\" width=\"80\" height=\"44\" rx=\"4\" class=\"fn\"/><rect x=\"30\" y=\"82\" width=\"80\" height=\"44\" rx=\"4\" class=\"k1\"/><circle cx=\"52\" cy=\"104\" r=\"11\" class=\"fw\"/><circle cx=\"52\" cy=\"104\" r=\"11\" class=\"k\"/><circle cx=\"88\" cy=\"104\" r=\"11\" class=\"fw\"/><circle cx=\"88\" cy=\"104\" r=\"11\" class=\"k\"/><text x=\"70\" y=\"140\" text-anchor=\"middle\" class=\"ts\">the machine</text><rect x=\"196\" y=\"92\" width=\"20\" height=\"26\" class=\"fo\"/><rect x=\"196\" y=\"92\" width=\"20\" height=\"26\" class=\"a\"/><rect x=\"222\" y=\"92\" width=\"20\" height=\"26\" class=\"fo\"/><rect x=\"222\" y=\"92\" width=\"20\" height=\"26\" class=\"a\"/><rect x=\"248\" y=\"92\" width=\"20\" height=\"26\" class=\"fo\"/><rect x=\"248\" y=\"92\" width=\"20\" height=\"26\" class=\"a\"/><text x=\"232\" y=\"140\" text-anchor=\"middle\" class=\"ts\">goods sold this year</text><text x=\"150\" y=\"162\" text-anchor=\"middle\" class=\"t\">Which one still helps next year?</text></svg>",
      "cap": "Same word, two different jobs"
    },
    {
      "type": "predict",
      "q": "Closing stock is counted ₹10,000 too high by mistake. Predict the effect on gross profit, net profit and the balance sheet, before you work anything out.",
      "hint": "Closing stock appears in two places. Follow each place: one moves profit, the other moves an asset.",
      "answer": "Closing stock is on the credit side of the trading account, so gross profit is overstated by ₹10,000, and so is net profit. Net profit is added to capital, so capital is ₹10,000 too high, and current assets are also ₹10,000 too high. The balance sheet still balances, which is why such an error is not caught by the totals. Next year the opening stock will be too high, so next year's gross profit will be ₹10,000 too low.",
      "fig": "<svg viewBox=\"0 0 300 200\"><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tn\">Trading A/c</text><text x=\"14\" y=\"32\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"286\" y=\"32\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"37\" x2=\"290\" y2=\"37\" class=\"k\"/><line x1=\"150\" y1=\"37\" x2=\"150\" y2=\"88\" class=\"k\"/><text x=\"14\" y=\"52\" text-anchor=\"start\" class=\"ts\">Opening stock</text><text x=\"14\" y=\"67\" text-anchor=\"start\" class=\"ts\">Purchases</text><text x=\"14\" y=\"82\" text-anchor=\"start\" class=\"ts\">Gross profit</text><text x=\"146\" y=\"82\" text-anchor=\"end\" class=\"to\">?</text><text x=\"154\" y=\"52\" text-anchor=\"start\" class=\"ts\">Sales</text><text x=\"154\" y=\"67\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"286\" y=\"67\" text-anchor=\"end\" class=\"to\">+10,000</text><text x=\"150\" y=\"104\" text-anchor=\"middle\" class=\"tn\">Balance sheet</text><rect x=\"10\" y=\"112\" width=\"280\" height=\"18\" class=\"fn\"/><text x=\"14\" y=\"125\" text-anchor=\"start\" class=\"tn\">Liabilities</text><text x=\"154\" y=\"125\" text-anchor=\"start\" class=\"tn\">Assets</text><text x=\"146\" y=\"125\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"286\" y=\"125\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"14\" y=\"142\" text-anchor=\"start\" class=\"ts\">Capital</text><text x=\"146\" y=\"142\" text-anchor=\"end\" class=\"to\">?</text><text x=\"154\" y=\"142\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"286\" y=\"142\" text-anchor=\"end\" class=\"to\">+10,000</text><rect x=\"10\" y=\"149\" width=\"280\" height=\"19\" class=\"fs\"/><rect x=\"10\" y=\"112\" width=\"280\" height=\"56\" class=\"k1\"/><line x1=\"150\" y1=\"112\" x2=\"150\" y2=\"168\" class=\"k1\"/><line x1=\"10\" y1=\"130\" x2=\"290\" y2=\"130\" class=\"k1\"/><line x1=\"10\" y1=\"149\" x2=\"290\" y2=\"149\" class=\"k1\"/><text x=\"150\" y=\"190\" text-anchor=\"middle\" class=\"tn\">Gross profit? Net profit? Totals?</text></svg>",
      "cap": "Closing stock sits in two places"
    },
    {
      "type": "whatif",
      "q": "The trial balance shows Adjusted purchases and Closing stock ₹40,000. What if a student credits the trading account with closing stock and also shows it as an asset?",
      "hint": "Adjusted purchases = Opening stock + Purchases − Closing stock. How many times has closing stock already been taken off the cost of goods?",
      "answer": "Closing stock has already been deducted inside adjusted purchases, so crediting it again counts it twice. Gross profit and net profit are overstated by ₹40,000, so capital rises by ₹40,000, but the assets side gets closing stock only once. The balance sheet now fails to balance by ₹40,000, which is the clue. The rule: closing stock inside the trial balance goes to the balance sheet only.",
      "fig": "<svg viewBox=\"0 0 300 170\"><rect x=\"10\" y=\"10\" width=\"280\" height=\"66\" class=\"fs\"/><rect x=\"10\" y=\"10\" width=\"280\" height=\"66\" class=\"k1\"/><text x=\"150\" y=\"27\" text-anchor=\"middle\" class=\"tn\">Trial balance (extract)</text><text x=\"20\" y=\"47\" text-anchor=\"start\" class=\"ts\">Adjusted purchases</text><text x=\"270\" y=\"47\" text-anchor=\"end\" class=\"tn\">Dr …</text><text x=\"20\" y=\"65\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"270\" y=\"65\" text-anchor=\"end\" class=\"tn\">Dr 40,000</text><text x=\"150\" y=\"98\" text-anchor=\"middle\" class=\"to\">Adj. purchases = OS + P − CS</text><rect x=\"20\" y=\"115\" width=\"110\" height=\"40\" rx=\"7\" class=\"fw\"/><rect x=\"20\" y=\"115\" width=\"110\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"75\" y=\"132\" text-anchor=\"middle\" class=\"tn\">Trading Cr</text><text x=\"75\" y=\"147\" text-anchor=\"middle\" class=\"ts\">student: ₹40,000</text><rect x=\"170\" y=\"115\" width=\"110\" height=\"40\" rx=\"7\" class=\"fw\"/><rect x=\"170\" y=\"115\" width=\"110\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"225\" y=\"132\" text-anchor=\"middle\" class=\"tn\">Balance sheet</text><text x=\"225\" y=\"147\" text-anchor=\"middle\" class=\"ts\">asset: ₹40,000</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">and</text></svg>",
      "cap": "Closing stock is already inside adjusted purchases"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"Old furniture with a book value of ₹15,000 was sold for ₹12,000. The ₹12,000 is money coming in, so credit it to the profit and loss account.\" Where is the flaw?",
      "hint": "Is selling furniture part of the normal trade? Which part of this sale actually changes profit?",
      "answer": "The ₹12,000 is a capital receipt: the business gave up an asset, it did not earn trading income. The furniture (₹15,000) leaves the balance sheet and only the loss on sale, 15,000 − 12,000 = ₹3,000, is debited to the profit and loss account. Crediting ₹12,000 instead of debiting ₹3,000 overstates profit by ₹15,000.",
      "fig": "<svg viewBox=\"0 0 300 160\"><rect x=\"20\" y=\"30\" width=\"90\" height=\"50\" rx=\"4\" class=\"fs\"/><rect x=\"20\" y=\"30\" width=\"90\" height=\"50\" rx=\"4\" class=\"k1\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"98\" class=\"k\"/><line x1=\"100\" y1=\"80\" x2=\"100\" y2=\"98\" class=\"k\"/><line x1=\"20\" y1=\"55\" x2=\"110\" y2=\"55\" class=\"k1\"/><text x=\"65\" y=\"20\" text-anchor=\"middle\" class=\"ts\">old furniture</text><text x=\"65\" y=\"116\" text-anchor=\"middle\" class=\"tn\">book value 15,000</text><line x1=\"130\" y1=\"60\" x2=\"190\" y2=\"60\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"160\" y=\"50\" text-anchor=\"middle\" class=\"to\">sold</text><rect x=\"200\" y=\"40\" width=\"80\" height=\"40\" rx=\"6\" class=\"fg\"/><rect x=\"200\" y=\"40\" width=\"80\" height=\"40\" rx=\"6\" class=\"g\"/><text x=\"240\" y=\"65\" text-anchor=\"middle\" class=\"tg\">₹12,000</text><text x=\"240\" y=\"100\" text-anchor=\"middle\" class=\"ts\">cash in</text><text x=\"150\" y=\"148\" text-anchor=\"middle\" class=\"t\">Credit ₹12,000 to profit and loss?</text></svg>",
      "cap": "Furniture sold: what is income here?"
    },
    {
      "type": "compare",
      "q": "Compare a balance sheet in the order of liquidity with the same balance sheet in the order of permanence. What changes and what stays the same?",
      "hint": "Write the same items two ways. Do the totals depend on the order in which you write them?",
      "answer": "In the order of liquidity, assets run from the most liquid (cash in hand) to the least (land and building), and liabilities from those payable soonest (bills payable, creditors) to capital. In the order of permanence both lists are reversed: land and building first on the assets side and capital first on the liabilities side. The items, the groups and the totals stay exactly the same; only the arrangement changes, and one order must be used on both sides.",
      "fig": "<svg viewBox=\"0 0 300 180\"><text x=\"70\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Liquidity</text><text x=\"230\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Permanence</text><text x=\"70\" y=\"40\" text-anchor=\"middle\" class=\"t\">Cash in hand</text><text x=\"230\" y=\"140\" text-anchor=\"middle\" class=\"t\">Cash in hand</text><text x=\"70\" y=\"60\" text-anchor=\"middle\" class=\"t\">Debtors</text><text x=\"230\" y=\"120\" text-anchor=\"middle\" class=\"t\">Debtors</text><text x=\"70\" y=\"80\" text-anchor=\"middle\" class=\"t\">Closing stock</text><text x=\"230\" y=\"100\" text-anchor=\"middle\" class=\"t\">Closing stock</text><text x=\"70\" y=\"100\" text-anchor=\"middle\" class=\"t\">Investments</text><text x=\"230\" y=\"80\" text-anchor=\"middle\" class=\"t\">Investments</text><text x=\"70\" y=\"120\" text-anchor=\"middle\" class=\"t\">Machinery</text><text x=\"230\" y=\"60\" text-anchor=\"middle\" class=\"t\">Machinery</text><text x=\"70\" y=\"140\" text-anchor=\"middle\" class=\"t\">Land, building</text><text x=\"230\" y=\"40\" text-anchor=\"middle\" class=\"t\">Land, building</text><line x1=\"140\" y1=\"40\" x2=\"140\" y2=\"138\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"160\" y1=\"138\" x2=\"160\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"150\" y=\"172\" text-anchor=\"middle\" class=\"tg\">Same items, same total</text></svg>",
      "cap": "One set of assets, written in two orders"
    },
    {
      "type": "why",
      "q": "Opening stock appears in the trading account, but it never appears in the balance sheet at the end of the year. Why?",
      "hint": "Where is last year's stock on the last day of this year? Think about what happened to those goods.",
      "answer": "Opening stock is the goods in hand on the first day. During the year they are sold along with the goods purchased, so their cost becomes part of the cost of goods sold in the trading account. Whatever is still unsold on the last day is counted as closing stock. So the balance sheet shows only closing stock, the goods actually in hand on the balance sheet date.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"30\" y1=\"70\" x2=\"270\" y2=\"70\" class=\"k1\"/><line x1=\"30\" y1=\"66\" x2=\"30\" y2=\"74\" class=\"k1\"/><line x1=\"50\" y1=\"66\" x2=\"50\" y2=\"74\" class=\"k1\"/><line x1=\"70\" y1=\"66\" x2=\"70\" y2=\"74\" class=\"k1\"/><line x1=\"90\" y1=\"66\" x2=\"90\" y2=\"74\" class=\"k1\"/><line x1=\"110\" y1=\"66\" x2=\"110\" y2=\"74\" class=\"k1\"/><line x1=\"130\" y1=\"66\" x2=\"130\" y2=\"74\" class=\"k1\"/><line x1=\"150\" y1=\"66\" x2=\"150\" y2=\"74\" class=\"k1\"/><line x1=\"170\" y1=\"66\" x2=\"170\" y2=\"74\" class=\"k1\"/><line x1=\"190\" y1=\"66\" x2=\"190\" y2=\"74\" class=\"k1\"/><line x1=\"210\" y1=\"66\" x2=\"210\" y2=\"74\" class=\"k1\"/><line x1=\"230\" y1=\"66\" x2=\"230\" y2=\"74\" class=\"k1\"/><line x1=\"250\" y1=\"66\" x2=\"250\" y2=\"74\" class=\"k1\"/><line x1=\"270\" y1=\"66\" x2=\"270\" y2=\"74\" class=\"k1\"/><text x=\"30\" y=\"87\" text-anchor=\"middle\" class=\"ts\">1 April</text><text x=\"270\" y=\"87\" text-anchor=\"middle\" class=\"ts\">31 March</text><rect x=\"6\" y=\"20\" width=\"104\" height=\"32\" rx=\"5\" class=\"fo\"/><rect x=\"6\" y=\"20\" width=\"104\" height=\"32\" rx=\"5\" class=\"a\"/><text x=\"58\" y=\"41\" text-anchor=\"middle\" class=\"to\">opening stock</text><rect x=\"190\" y=\"20\" width=\"104\" height=\"32\" rx=\"5\" class=\"fn\"/><rect x=\"190\" y=\"20\" width=\"104\" height=\"32\" rx=\"5\" class=\"k1\"/><text x=\"242\" y=\"41\" text-anchor=\"middle\" class=\"tn\">closing stock</text><line x1=\"110\" y1=\"110\" x2=\"110\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"110\" y=\"124\" text-anchor=\"middle\" class=\"ts\">purchases in</text><line x1=\"190\" y1=\"76\" x2=\"190\" y2=\"110\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"190\" y=\"124\" text-anchor=\"middle\" class=\"ts\">sales out</text><text x=\"150\" y=\"144\" text-anchor=\"middle\" class=\"tn\">Where is opening stock on 31 March?</text></svg>",
      "cap": "The year runs from opening stock to closing stock"
    },
    {
      "type": "real",
      "q": "A courier shop pays ₹70,000 for a new delivery scooter, ₹2,000 a month for its petrol, and later ₹9,000 for a new engine that lets an old scooter run for four more years. Classify each and say where it goes.",
      "hint": "For each payment ask: is it used up this year, or does it create or extend something that lasts?",
      "answer": "The scooter, ₹70,000, is capital expenditure: a fixed asset in the balance sheet. Petrol, ₹2,000 a month (₹24,000 a year), is revenue expenditure: a delivery (selling and distribution) expense in the profit and loss account. The new engine, ₹9,000, is capital expenditure because it extends the life of the old scooter beyond the year, so it is added to that scooter's value, unlike a routine repair, which would be revenue."
    },
    {
      "type": "predict",
      "q": "Net profit is ₹67,000. It came after charging interest on loan ₹9,000 and loss by fire ₹6,000, and after crediting interest on investments ₹4,000. Predict whether operating profit is more or less than net profit, then find it.",
      "hint": "Operating profit is the profit from normal operations only. Which of these three items are not normal operations, and which way does each one push profit?",
      "answer": "All three are non-operating. Two of them (₹15,000 together) pulled net profit down and one (₹4,000) pushed it up, so operating profit must be higher than net profit. Operating profit = 67,000 + 9,000 + 6,000 − 4,000 = ₹78,000."
    }
  ],
  "worked": [
    {
      "title": "Gross, operating and net profit, with a trap",
      "level": "Board 4 marks",
      "q": "From the balances of Kavya Traders for the year ended 31 March 2026 find the gross profit, operating profit and net profit: opening stock ₹30,000; purchases ₹1,80,000; purchase returns ₹5,000; sales ₹3,00,000; sales returns ₹6,000; wages ₹12,000; carriage inwards ₹3,000; freight on new machinery ₹4,000; salaries ₹24,000; rent ₹16,000; advertisement ₹6,000; carriage outwards ₹2,500; discount received ₹1,500; interest on loan ₹3,000; dividend received ₹2,000. Closing stock is ₹40,000.",
      "hard": "Fifteen figures look alike. Each must go to exactly one place, and one of them (freight on new machinery) does not belong to the profit calculation at all.",
      "steps": [
        {
          "move": "Read",
          "think": "Before adding anything, I sort. Freight on new machinery: it brings a fixed asset into use, so it is capital expenditure, added to machinery. It must not touch the trading account, even though freight on purchases would.",
          "write": "Freight on machinery ₹4,000: capital, to the machinery account. Left out of profit."
        },
        {
          "move": "Recall",
          "think": "The trading account needs net purchases, net sales and direct expenses. Wages and carriage inwards are direct. Carriage outwards is a selling expense, so it waits for the profit and loss account.",
          "write": "Cost of goods sold = Opening stock + Net purchases + Direct expenses − Closing stock"
        },
        {
          "move": "Do",
          "think": "Net purchases = 1,80,000 − 5,000 = 1,75,000. Net sales = 3,00,000 − 6,000 = 2,94,000. Then the cost of goods sold, then gross profit.",
          "write": "Cost of goods sold = 30,000 + 1,75,000 + 12,000 + 3,000 − 40,000 = ₹1,80,000. Gross profit = 2,94,000 − 1,80,000 = ₹1,14,000",
          "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tn\">Trading A/c of Kavya Traders (₹)</text><text x=\"14\" y=\"32\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"286\" y=\"32\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"10\" y1=\"37\" x2=\"290\" y2=\"37\" class=\"k\"/><line x1=\"150\" y1=\"37\" x2=\"150\" y2=\"137\" class=\"k\"/><text x=\"14\" y=\"52\" text-anchor=\"start\" class=\"ts\">Opening stock</text><text x=\"146\" y=\"52\" text-anchor=\"end\" class=\"ts\">30,000</text><text x=\"14\" y=\"67\" text-anchor=\"start\" class=\"ts\">Net purchases</text><text x=\"146\" y=\"67\" text-anchor=\"end\" class=\"ts\">1,75,000</text><text x=\"14\" y=\"82\" text-anchor=\"start\" class=\"ts\">Wages</text><text x=\"146\" y=\"82\" text-anchor=\"end\" class=\"ts\">12,000</text><text x=\"14\" y=\"97\" text-anchor=\"start\" class=\"ts\">Carriage inwards</text><text x=\"146\" y=\"97\" text-anchor=\"end\" class=\"ts\">3,000</text><text x=\"14\" y=\"112\" text-anchor=\"start\" class=\"ts\">Gross profit</text><text x=\"146\" y=\"112\" text-anchor=\"end\" class=\"tg\">1,14,000</text><text x=\"154\" y=\"52\" text-anchor=\"start\" class=\"ts\">Net sales</text><text x=\"286\" y=\"52\" text-anchor=\"end\" class=\"ts\">2,94,000</text><text x=\"154\" y=\"67\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"286\" y=\"67\" text-anchor=\"end\" class=\"ts\">40,000</text><line x1=\"98\" y1=\"116\" x2=\"146\" y2=\"116\" class=\"k1\"/><line x1=\"238\" y1=\"116\" x2=\"286\" y2=\"116\" class=\"k1\"/><text x=\"146\" y=\"130\" text-anchor=\"end\" class=\"tn\">3,34,000</text><text x=\"286\" y=\"130\" text-anchor=\"end\" class=\"tn\">3,34,000</text></svg>",
          "cap": "Trading account: both sides ₹3,34,000"
        },
        {
          "move": "Plan",
          "think": "Now split the profit and loss items. Normal operations: salaries, rent, advertisement, carriage outwards, discount received. Not normal operations: interest on loan (a cost of borrowing) and dividend received (income from an investment).",
          "write": "Operating expenses: 24,000 + 16,000 + 6,000 + 2,500 = ₹48,500. Operating income: discount received ₹1,500. Non-operating: interest on loan ₹3,000, dividend ₹2,000."
        },
        {
          "move": "Do",
          "think": "Operating profit first, then bring in the non-operating items to reach net profit.",
          "write": "Operating profit = 1,14,000 + 1,500 − 48,500 = ₹67,000. Net profit = 67,000 − 3,000 + 2,000 = ₹66,000",
          "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"50\" width=\"72\" height=\"40\" rx=\"7\" class=\"fn\"/><rect x=\"4\" y=\"50\" width=\"72\" height=\"40\" rx=\"7\" class=\"k1\"/><text x=\"40\" y=\"67\" text-anchor=\"middle\" class=\"tn\">1,14,000</text><text x=\"40\" y=\"82\" text-anchor=\"middle\" class=\"ts\">gross profit</text><line x1=\"79\" y1=\"64\" x2=\"113\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"96\" y=\"56\" text-anchor=\"middle\" class=\"ts\">+1,500</text><line x1=\"79\" y1=\"78\" x2=\"113\" y2=\"78\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"96\" y=\"96\" text-anchor=\"middle\" class=\"ts\">−48,500</text><rect x=\"116\" y=\"50\" width=\"70\" height=\"40\" rx=\"7\" class=\"fo\"/><rect x=\"116\" y=\"50\" width=\"70\" height=\"40\" rx=\"7\" class=\"a\"/><text x=\"151\" y=\"67\" text-anchor=\"middle\" class=\"to\">67,000</text><text x=\"151\" y=\"82\" text-anchor=\"middle\" class=\"ts\">operating</text><line x1=\"189\" y1=\"64\" x2=\"223\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"206\" y=\"56\" text-anchor=\"middle\" class=\"ts\">−3,000</text><line x1=\"189\" y1=\"78\" x2=\"223\" y2=\"78\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"206\" y=\"96\" text-anchor=\"middle\" class=\"ts\">+2,000</text><rect x=\"226\" y=\"50\" width=\"70\" height=\"40\" rx=\"7\" class=\"fg\"/><rect x=\"226\" y=\"50\" width=\"70\" height=\"40\" rx=\"7\" class=\"g\"/><text x=\"261\" y=\"67\" text-anchor=\"middle\" class=\"tg\">66,000</text><text x=\"261\" y=\"82\" text-anchor=\"middle\" class=\"ts\">net profit</text><text x=\"96\" y=\"125\" text-anchor=\"middle\" class=\"ts\">operating items</text><text x=\"206\" y=\"125\" text-anchor=\"middle\" class=\"ts\">non-operating</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" class=\"tn\">Profit and loss account, in two stages (₹)</text></svg>",
          "cap": "From gross profit down to net profit"
        },
        {
          "move": "Check",
          "think": "Check both accounts balance. Trading: debit 30,000 + 1,75,000 + 12,000 + 3,000 + 1,14,000 = 3,34,000; credit 2,94,000 + 40,000 = 3,34,000. Profit and loss: debit 48,500 + 3,000 + 66,000 = 1,17,500; credit 1,14,000 + 1,500 + 2,000 = 1,17,500. Both agree, and the ₹4,000 freight appears in neither.",
          "write": "Trading totals ₹3,34,000 = ₹3,34,000 ✓ · Profit and loss totals ₹1,17,500 = ₹1,17,500 ✓"
        }
      ],
      "answer": "Gross profit ₹1,14,000; operating profit ₹67,000; net profit ₹66,000. Freight on new machinery (₹4,000) is capital expenditure and is added to machinery, not charged to profit.",
      "carry": "Sort before you add: capital items out, direct items to trading, the rest to profit and loss, and mark the non-operating items before you find operating profit.",
      "fig": "<svg viewBox=\"0 0 300 160\"><text x=\"150\" y=\"12\" text-anchor=\"middle\" class=\"tn\">Balances for 2025-26 (₹)</text><line x1=\"10\" y1=\"18\" x2=\"290\" y2=\"18\" class=\"k1\"/><text x=\"10\" y=\"34\" text-anchor=\"start\" class=\"ts\">Opening stock</text><text x=\"144\" y=\"34\" text-anchor=\"end\" class=\"tn\">30,000</text><text x=\"10\" y=\"50\" text-anchor=\"start\" class=\"ts\">Purchases</text><text x=\"144\" y=\"50\" text-anchor=\"end\" class=\"tn\">1,80,000</text><text x=\"10\" y=\"66\" text-anchor=\"start\" class=\"ts\">Purchase returns</text><text x=\"144\" y=\"66\" text-anchor=\"end\" class=\"tn\">5,000</text><text x=\"10\" y=\"82\" text-anchor=\"start\" class=\"ts\">Sales</text><text x=\"144\" y=\"82\" text-anchor=\"end\" class=\"tn\">3,00,000</text><text x=\"10\" y=\"98\" text-anchor=\"start\" class=\"ts\">Sales returns</text><text x=\"144\" y=\"98\" text-anchor=\"end\" class=\"tn\">6,000</text><text x=\"10\" y=\"114\" text-anchor=\"start\" class=\"ts\">Wages</text><text x=\"144\" y=\"114\" text-anchor=\"end\" class=\"tn\">12,000</text><text x=\"10\" y=\"130\" text-anchor=\"start\" class=\"ts\">Carriage in</text><text x=\"144\" y=\"130\" text-anchor=\"end\" class=\"tn\">3,000</text><text x=\"10\" y=\"146\" text-anchor=\"start\" class=\"ts\">Machine freight</text><text x=\"144\" y=\"146\" text-anchor=\"end\" class=\"tn\">4,000</text><text x=\"156\" y=\"34\" text-anchor=\"start\" class=\"ts\">Salaries</text><text x=\"290\" y=\"34\" text-anchor=\"end\" class=\"tn\">24,000</text><text x=\"156\" y=\"50\" text-anchor=\"start\" class=\"ts\">Rent</text><text x=\"290\" y=\"50\" text-anchor=\"end\" class=\"tn\">16,000</text><text x=\"156\" y=\"66\" text-anchor=\"start\" class=\"ts\">Advertisement</text><text x=\"290\" y=\"66\" text-anchor=\"end\" class=\"tn\">6,000</text><text x=\"156\" y=\"82\" text-anchor=\"start\" class=\"ts\">Carriage out</text><text x=\"290\" y=\"82\" text-anchor=\"end\" class=\"tn\">2,500</text><text x=\"156\" y=\"98\" text-anchor=\"start\" class=\"ts\">Discount rec.</text><text x=\"290\" y=\"98\" text-anchor=\"end\" class=\"tn\">1,500</text><text x=\"156\" y=\"114\" text-anchor=\"start\" class=\"ts\">Interest on loan</text><text x=\"290\" y=\"114\" text-anchor=\"end\" class=\"tn\">3,000</text><text x=\"156\" y=\"130\" text-anchor=\"start\" class=\"ts\">Dividend rec.</text><text x=\"290\" y=\"130\" text-anchor=\"end\" class=\"tn\">2,000</text><text x=\"156\" y=\"146\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"290\" y=\"146\" text-anchor=\"end\" class=\"tn\">40,000</text><line x1=\"150\" y1=\"22\" x2=\"150\" y2=\"150\" class=\"m\"/></svg>",
      "cap": "Kavya Traders: sixteen figures, each with one home"
    },
    {
      "title": "Capital, revenue or deferred: the tricky five",
      "level": "Board 4 marks · HOTS",
      "q": "Classify with reasons and show the amounts that go to the profit and loss account for the year: (a) a second-hand machine bought for ₹50,000 and ₹5,000 spent to repair it before first use; (b) ₹3,000 spent on repairs to the same machine after a year of use; (c) ₹2,00,000 spent on an advertising campaign to launch a new product, expected to benefit 4 years (textbook treatment); (d) old furniture with a book value of ₹1,00,000 sold for ₹1,20,000; (e) legal fees of ₹10,000 paid to buy land.",
      "hard": "The same kind of payment (repairs, fees, money received) changes treatment with its purpose and timing, and item (c) is neither plain capital nor plain revenue.",
      "steps": [
        {
          "move": "Read",
          "think": "Five items, and three of them are traps: repairs in (a) and (b), and the money received in (d). I will test each with one question: does it create or bring into use something that lasts, or is it used up in the year?",
          "write": "Test: benefit beyond the year, or used up within the year? Part of normal trade, or not?"
        },
        {
          "move": "Reason",
          "think": "(a) The machine cannot work until it is repaired, so the ₹5,000 is part of the cost of making it usable. (b) After a year of use, a repair only keeps it working: routine upkeep. (e) Legal fees are needed to get the land, so they are part of the land's cost.",
          "write": "(a) Capital: machine at 50,000 + 5,000 = ₹55,000. (b) Revenue: ₹3,000 to profit and loss. (e) Capital: added to land."
        },
        {
          "move": "Do",
          "think": "(c) The campaign is revenue in nature but large, with benefit over 4 years, so the textbook writes off a quarter each year and shows the rest as an asset.",
          "write": "Written off this year = 2,00,000 ÷ 4 = ₹50,000. Not yet written off = ₹1,50,000 (assets side).",
          "fig": "<svg viewBox=\"0 0 300 120\"><rect x=\"20\" y=\"30\" width=\"65\" height=\"34\" class=\"fo\"/><rect x=\"20\" y=\"30\" width=\"65\" height=\"34\" class=\"a\"/><rect x=\"85\" y=\"30\" width=\"195\" height=\"34\" class=\"fn\"/><rect x=\"85\" y=\"30\" width=\"195\" height=\"34\" class=\"k1\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"64\" class=\"m d\"/><line x1=\"215\" y1=\"30\" x2=\"215\" y2=\"64\" class=\"m d\"/><text x=\"52\" y=\"51\" text-anchor=\"middle\" class=\"to\">Year 1</text><text x=\"117\" y=\"51\" text-anchor=\"middle\" class=\"ts\">Year 2</text><text x=\"182\" y=\"51\" text-anchor=\"middle\" class=\"ts\">Year 3</text><text x=\"247\" y=\"51\" text-anchor=\"middle\" class=\"ts\">Year 4</text><text x=\"150\" y=\"18\" text-anchor=\"middle\" class=\"tn\">Campaign ₹2,00,000</text><text x=\"52\" y=\"84\" text-anchor=\"middle\" class=\"to\">50,000</text><text x=\"52\" y=\"100\" text-anchor=\"middle\" class=\"ts\">to P and L</text><text x=\"182\" y=\"84\" text-anchor=\"middle\" class=\"tn\">1,50,000</text><text x=\"182\" y=\"100\" text-anchor=\"middle\" class=\"ts\">shown as an asset</text></svg>",
          "cap": "Spread over 4 years: one part written off, the rest an asset"
        },
        {
          "move": "Do",
          "think": "(d) Selling furniture is not our trade, so the ₹1,20,000 is a capital receipt. The furniture leaves the books at ₹1,00,000, and only the gain is income.",
          "write": "Profit on sale = 1,20,000 − 1,00,000 = ₹20,000, credited to profit and loss.",
          "fig": "<svg viewBox=\"0 0 300 140\"><line x1=\"30\" y1=\"110\" x2=\"280\" y2=\"110\" class=\"k1\"/><rect x=\"70\" y=\"40\" width=\"50\" height=\"70\" class=\"fn\"/><rect x=\"70\" y=\"40\" width=\"50\" height=\"70\" class=\"k1\"/><text x=\"95\" y=\"30\" text-anchor=\"middle\" class=\"tn\">1,00,000</text><text x=\"95\" y=\"128\" text-anchor=\"middle\" class=\"ts\">book value</text><rect x=\"180\" y=\"26\" width=\"50\" height=\"84\" class=\"fs\"/><rect x=\"180\" y=\"26\" width=\"50\" height=\"84\" class=\"k1\"/><text x=\"205\" y=\"18\" text-anchor=\"middle\" class=\"tn\">1,20,000</text><text x=\"205\" y=\"128\" text-anchor=\"middle\" class=\"ts\">sale price</text><rect x=\"180\" y=\"26\" width=\"50\" height=\"14\" class=\"fg\"/><rect x=\"180\" y=\"26\" width=\"50\" height=\"14\" class=\"g\"/><line x1=\"120\" y1=\"40\" x2=\"180\" y2=\"40\" class=\"m d\"/><text x=\"262\" y=\"38\" text-anchor=\"middle\" class=\"tg\">20,000</text><text x=\"262\" y=\"54\" text-anchor=\"middle\" class=\"ts\">profit</text></svg>",
          "cap": "Only the gain on the sale is income"
        },
        {
          "move": "Check",
          "think": "Collect what reaches the profit and loss account: debit 3,000 + 50,000 = 53,000, credit 20,000. Nothing else reaches it. The machine, the land fees, the unwritten ₹1,50,000 and the cash from the sale all sit in the balance sheet. That matches the test I set.",
          "write": "Profit and loss: Dr ₹53,000 (repairs 3,000, advertisement written off 50,000); Cr ₹20,000 (profit on sale)."
        }
      ],
      "answer": "(a) Capital expenditure, machine at ₹55,000. (b) Revenue expenditure, ₹3,000 to profit and loss. (c) Deferred revenue expenditure: ₹50,000 written off this year, ₹1,50,000 shown as an asset. (d) Capital receipt of ₹1,20,000; profit on sale ₹20,000 credited to profit and loss. (e) Capital expenditure, added to the cost of land.",
      "carry": "Classify by purpose and timing, not by the name of the payment. Money received from selling a fixed asset is capital; only the profit or loss on it touches profit.",
      "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"6\" y=\"8\" width=\"288\" height=\"30\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"8\" width=\"288\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"14\" y=\"27\" text-anchor=\"start\" class=\"tn\">(a)</text><text x=\"40\" y=\"27\" text-anchor=\"start\" class=\"ts\">Used machine 50,000 + pre-use repair 5,000</text><rect x=\"6\" y=\"44\" width=\"288\" height=\"30\" rx=\"4\" class=\"fw\"/><rect x=\"6\" y=\"44\" width=\"288\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"14\" y=\"63\" text-anchor=\"start\" class=\"tn\">(b)</text><text x=\"40\" y=\"63\" text-anchor=\"start\" class=\"ts\">Repairs to it after a year 3,000</text><rect x=\"6\" y=\"80\" width=\"288\" height=\"30\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"80\" width=\"288\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"14\" y=\"99\" text-anchor=\"start\" class=\"tn\">(c)</text><text x=\"40\" y=\"99\" text-anchor=\"start\" class=\"ts\">Launch campaign 2,00,000, benefit 4 years</text><rect x=\"6\" y=\"116\" width=\"288\" height=\"30\" rx=\"4\" class=\"fw\"/><rect x=\"6\" y=\"116\" width=\"288\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"14\" y=\"135\" text-anchor=\"start\" class=\"tn\">(d)</text><text x=\"40\" y=\"135\" text-anchor=\"start\" class=\"ts\">Furniture (book 1,00,000) sold for 1,20,000</text><rect x=\"6\" y=\"152\" width=\"288\" height=\"30\" rx=\"4\" class=\"fs\"/><rect x=\"6\" y=\"152\" width=\"288\" height=\"30\" rx=\"4\" class=\"k1\"/><text x=\"14\" y=\"171\" text-anchor=\"start\" class=\"tn\">(e)</text><text x=\"40\" y=\"171\" text-anchor=\"start\" class=\"ts\">Legal fees to buy land 10,000</text></svg>",
      "cap": "Five payments and receipts to classify"
    },
    {
      "title": "Closing capital and a balance sheet in order",
      "level": "Board 4 marks",
      "q": "On 31 March 2026, Riya Stores had: capital on 1 April 2025 ₹2,00,000; additional capital brought in ₹20,000; net loss for the year ₹15,000; drawings ₹25,000; bills payable ₹10,000; creditors ₹35,000; bank overdraft ₹15,000; loan from bank repayable in 2031 ₹60,000; cash in hand ₹5,000; debtors ₹42,000; closing stock ₹48,000; investments ₹30,000; furniture ₹25,000; machinery ₹1,10,000; land and building ₹40,000. Find closing capital and prepare the balance sheet in the order of liquidity.",
      "hard": "A net loss and additional capital pull capital in opposite directions, the bank overdraft looks like a bank balance, and the order of every line matters.",
      "steps": [
        {
          "move": "Recall",
          "think": "Closing capital starts from opening capital. Fresh capital is added, a net loss is deducted (not added), and drawings are deducted. The bank overdraft is money owed to the bank: a current liability, not an asset.",
          "write": "Closing capital = Opening capital + Additional capital − Net loss − Drawings"
        },
        {
          "move": "Do",
          "think": "Put the numbers in, watching the signs.",
          "write": "Closing capital = 2,00,000 + 20,000 − 15,000 − 25,000 = ₹1,80,000"
        },
        {
          "move": "Plan",
          "think": "Order of liquidity. Liabilities: payable soonest first. A bank overdraft can be recalled on demand, then bills payable, then creditors, then the long-term loan, then capital. Assets: most liquid first, from cash down to land and building.",
          "write": "Liabilities: Bank overdraft, Bills payable, Creditors, Loan, Capital. Assets: Cash, Debtors, Closing stock, Investments, Furniture, Machinery, Land and building."
        },
        {
          "move": "Do",
          "think": "Add each side.",
          "write": "Liabilities = 15,000 + 10,000 + 35,000 + 60,000 + 1,80,000 = ₹3,00,000. Assets = 5,000 + 42,000 + 48,000 + 30,000 + 25,000 + 1,10,000 + 40,000 = ₹3,00,000",
          "fig": "<svg viewBox=\"0 0 300 175\"><rect x=\"4\" y=\"4\" width=\"292\" height=\"18\" class=\"fn\"/><text x=\"8\" y=\"17\" text-anchor=\"start\" class=\"tn\">Liabilities</text><text x=\"154\" y=\"17\" text-anchor=\"start\" class=\"tn\">Assets</text><text x=\"146\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"292\" y=\"17\" text-anchor=\"end\" class=\"tn\">₹</text><text x=\"8\" y=\"34\" text-anchor=\"start\" class=\"ts\">Bank overdraft</text><text x=\"146\" y=\"34\" text-anchor=\"end\" class=\"ts\">15,000</text><text x=\"8\" y=\"49\" text-anchor=\"start\" class=\"ts\">Bills payable</text><text x=\"146\" y=\"49\" text-anchor=\"end\" class=\"ts\">10,000</text><text x=\"8\" y=\"64\" text-anchor=\"start\" class=\"ts\">Creditors</text><text x=\"146\" y=\"64\" text-anchor=\"end\" class=\"ts\">35,000</text><text x=\"8\" y=\"79\" text-anchor=\"start\" class=\"ts\">Loan from bank</text><text x=\"146\" y=\"79\" text-anchor=\"end\" class=\"ts\">60,000</text><text x=\"8\" y=\"94\" text-anchor=\"start\" class=\"tn\">Capital</text><text x=\"146\" y=\"94\" text-anchor=\"end\" class=\"tn\">1,80,000</text><text x=\"154\" y=\"34\" text-anchor=\"start\" class=\"ts\">Cash in hand</text><text x=\"292\" y=\"34\" text-anchor=\"end\" class=\"ts\">5,000</text><text x=\"154\" y=\"49\" text-anchor=\"start\" class=\"ts\">Debtors</text><text x=\"292\" y=\"49\" text-anchor=\"end\" class=\"ts\">42,000</text><text x=\"154\" y=\"64\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"292\" y=\"64\" text-anchor=\"end\" class=\"ts\">48,000</text><text x=\"154\" y=\"79\" text-anchor=\"start\" class=\"ts\">Investments</text><text x=\"292\" y=\"79\" text-anchor=\"end\" class=\"ts\">30,000</text><text x=\"154\" y=\"94\" text-anchor=\"start\" class=\"ts\">Furniture</text><text x=\"292\" y=\"94\" text-anchor=\"end\" class=\"ts\">25,000</text><text x=\"154\" y=\"109\" text-anchor=\"start\" class=\"ts\">Machinery</text><text x=\"292\" y=\"109\" text-anchor=\"end\" class=\"ts\">1,10,000</text><text x=\"154\" y=\"124\" text-anchor=\"start\" class=\"ts\">Land, building</text><text x=\"292\" y=\"124\" text-anchor=\"end\" class=\"ts\">40,000</text><rect x=\"4\" y=\"131\" width=\"292\" height=\"19\" class=\"fs\"/><text x=\"8\" y=\"145\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"146\" y=\"145\" text-anchor=\"end\" class=\"tg\">3,00,000</text><text x=\"154\" y=\"145\" text-anchor=\"start\" class=\"tn\">Total</text><text x=\"292\" y=\"145\" text-anchor=\"end\" class=\"tg\">3,00,000</text><rect x=\"4\" y=\"4\" width=\"292\" height=\"146\" class=\"k1\"/><line x1=\"150\" y1=\"4\" x2=\"150\" y2=\"150\" class=\"k1\"/><line x1=\"4\" y1=\"22\" x2=\"296\" y2=\"22\" class=\"k1\"/><line x1=\"4\" y1=\"131\" x2=\"296\" y2=\"131\" class=\"k1\"/></svg>",
          "cap": "Balance sheet in the order of liquidity: both sides ₹3,00,000"
        },
        {
          "move": "Check",
          "think": "Both sides are ₹3,00,000, so every item was used once. If I had added the net loss, capital would have been ₹2,10,000 and the liabilities side would have been ₹30,000 too high: the totals would have told me.",
          "write": "₹3,00,000 = ₹3,00,000 ✓"
        }
      ],
      "answer": "Closing capital ₹1,80,000. Balance sheet as at 31 March 2026 (order of liquidity): Liabilities: bank overdraft ₹15,000, bills payable ₹10,000, creditors ₹35,000, loan from bank ₹60,000, capital ₹1,80,000; total ₹3,00,000. Assets: cash ₹5,000, debtors ₹42,000, closing stock ₹48,000, investments ₹30,000, furniture ₹25,000, machinery ₹1,10,000, land and building ₹40,000; total ₹3,00,000.",
      "carry": "Find capital first, with the right signs, then arrange; let the equal totals confirm that every item was used once.",
      "fig": "<svg viewBox=\"0 0 300 170\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Capital of Riya Stores, 2025-26 (₹)</text><text x=\"40\" y=\"42\" text-anchor=\"start\" class=\"t\">Opening capital</text><text x=\"220\" y=\"42\" text-anchor=\"end\" class=\"tn\">2,00,000</text><text x=\"26\" y=\"62\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"40\" y=\"62\" text-anchor=\"start\" class=\"t\">Additional capital</text><text x=\"220\" y=\"62\" text-anchor=\"end\" class=\"tn\">20,000</text><text x=\"26\" y=\"82\" text-anchor=\"middle\" class=\"to\">?</text><text x=\"40\" y=\"82\" text-anchor=\"start\" class=\"t\">Net loss</text><text x=\"220\" y=\"82\" text-anchor=\"end\" class=\"tn\">15,000</text><text x=\"26\" y=\"102\" text-anchor=\"middle\" class=\"tr\">−</text><text x=\"40\" y=\"102\" text-anchor=\"start\" class=\"t\">Drawings</text><text x=\"220\" y=\"102\" text-anchor=\"end\" class=\"tn\">25,000</text><line x1=\"150\" y1=\"112\" x2=\"224\" y2=\"112\" class=\"k1\"/><text x=\"40\" y=\"130\" text-anchor=\"start\" class=\"to\">Closing capital</text><text x=\"220\" y=\"130\" text-anchor=\"end\" class=\"to\">?</text><line x1=\"228\" y1=\"126\" x2=\"252\" y2=\"126\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"276\" y=\"130\" text-anchor=\"middle\" class=\"tn\">BS</text><text x=\"150\" y=\"160\" text-anchor=\"middle\" class=\"ts\">Then arrange both sides in the order of liquidity</text></svg>",
      "cap": "Riya Stores: capital moves four ways in the year"
    }
  ],
  "stuck": [
    {
      "move": "Draw the T-account",
      "how": "Draw the trading account as a T with Dr and Cr sides, and ask of each item whether it is part of what the goods cost or what they brought in.",
      "eg": "Not sure where carriage inwards goes? On the trading T it sits with purchases, because it is part of bringing the goods in.",
      "fig": "<svg viewBox=\"0 0 300 150\"><text x=\"150\" y=\"14\" text-anchor=\"middle\" class=\"tn\">Trading A/c</text><text x=\"12\" y=\"34\" text-anchor=\"start\" class=\"ts\">Dr</text><text x=\"288\" y=\"34\" text-anchor=\"end\" class=\"ts\">Cr</text><line x1=\"8\" y1=\"39\" x2=\"292\" y2=\"39\" class=\"k\"/><line x1=\"150\" y1=\"39\" x2=\"150\" y2=\"105\" class=\"k\"/><text x=\"12\" y=\"54\" text-anchor=\"start\" class=\"ts\">To Opening stock</text><text x=\"12\" y=\"69\" text-anchor=\"start\" class=\"ts\">To Purchases</text><text x=\"12\" y=\"84\" text-anchor=\"start\" class=\"to\">To Carriage inwards</text><text x=\"12\" y=\"99\" text-anchor=\"start\" class=\"ts\">To Wages</text><text x=\"154\" y=\"54\" text-anchor=\"start\" class=\"ts\">By Sales</text><text x=\"154\" y=\"69\" text-anchor=\"start\" class=\"ts\">By Closing stock</text><text x=\"150\" y=\"140\" text-anchor=\"middle\" class=\"ts\">Dr: what goods cost. Cr: what they bring in.</text></svg>",
      "cap": "Carriage inwards sits with purchases: part of bringing goods in"
    },
    {
      "move": "Imagine the business closes after this year",
      "how": "Ask: if the business stopped on 31 March, would this payment still be worth something? If yes, it is probably capital.",
      "eg": "A new delivery van would still be there and could be sold; last month's petrol would not. So the van is capital and petrol is revenue.",
      "fig": "<svg viewBox=\"0 0 280 140\"><text x=\"140\" y=\"16\" text-anchor=\"middle\" class=\"tn\">Stop on 31 March: what is left?</text><rect x=\"30\" y=\"40\" width=\"90\" height=\"40\" rx=\"6\" class=\"fn\"/><rect x=\"30\" y=\"40\" width=\"90\" height=\"40\" rx=\"6\" class=\"k1\"/><circle cx=\"50\" cy=\"84\" r=\"9\" class=\"fw\"/><circle cx=\"50\" cy=\"84\" r=\"9\" class=\"k\"/><circle cx=\"100\" cy=\"84\" r=\"9\" class=\"fw\"/><circle cx=\"100\" cy=\"84\" r=\"9\" class=\"k\"/><text x=\"75\" y=\"64\" text-anchor=\"middle\" class=\"tn\">van</text><path d=\"M135 62 l4 4 l7 -9\" class=\"g\"/><text x=\"75\" y=\"118\" text-anchor=\"middle\" class=\"tg\">still worth something</text><rect x=\"185\" y=\"40\" width=\"40\" height=\"44\" rx=\"4\" class=\"fo\"/><rect x=\"185\" y=\"40\" width=\"40\" height=\"44\" rx=\"4\" class=\"a\"/><text x=\"205\" y=\"66\" text-anchor=\"middle\" class=\"to\">fuel</text><path d=\"M240 55 l10 10 M250 55 l-10 10\" class=\"r\"/><text x=\"205\" y=\"118\" text-anchor=\"middle\" class=\"tr\">used up</text></svg>",
      "cap": "After 31 March the van is still there; the petrol is not"
    },
    {
      "move": "Use the equation",
      "how": "Assets = Liabilities + Capital must always hold. When one figure is missing, the equation gives it.",
      "eg": "Opening entry with no capital given: assets ₹5,00,000 and liabilities ₹2,00,000, so capital = ₹3,00,000, credited in the entry.",
      "fig": "<svg viewBox=\"0 0 280 130\"><rect x=\"20\" y=\"20\" width=\"240\" height=\"30\" class=\"fs\"/><rect x=\"20\" y=\"20\" width=\"240\" height=\"30\" class=\"k1\"/><text x=\"140\" y=\"40\" text-anchor=\"middle\" class=\"tn\">Assets 5,00,000</text><rect x=\"20\" y=\"70\" width=\"96\" height=\"30\" class=\"fn\"/><rect x=\"20\" y=\"70\" width=\"96\" height=\"30\" class=\"k1\"/><text x=\"68\" y=\"90\" text-anchor=\"middle\" class=\"ts\">Liab. 2,00,000</text><rect x=\"116\" y=\"70\" width=\"144\" height=\"30\" class=\"fg\"/><rect x=\"116\" y=\"70\" width=\"144\" height=\"30\" class=\"g\"/><text x=\"188\" y=\"90\" text-anchor=\"middle\" class=\"tg\">Capital 3,00,000</text><text x=\"140\" y=\"122\" text-anchor=\"middle\" class=\"ts\">the two bars are the same length</text></svg>",
      "cap": "Assets = Liabilities + Capital gives the missing capital"
    },
    {
      "move": "Work backwards from the profit",
      "how": "If the answer is given and a figure inside is missing, run the formula in reverse.",
      "eg": "Net sales ₹2,00,000, gross profit ₹50,000: cost of goods sold = ₹1,50,000. With opening stock ₹20,000, net purchases ₹1,40,000 and direct expenses ₹5,000, closing stock = 1,65,000 − 1,50,000 = ₹15,000.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"4\" y=\"20\" width=\"84\" height=\"38\" rx=\"7\" class=\"fn\"/><rect x=\"4\" y=\"20\" width=\"84\" height=\"38\" rx=\"7\" class=\"k1\"/><text x=\"46\" y=\"36\" text-anchor=\"middle\" class=\"tn\">2,00,000</text><text x=\"46\" y=\"51\" text-anchor=\"middle\" class=\"ts\">net sales</text><text x=\"98\" y=\"44\" text-anchor=\"middle\" class=\"t\">−</text><rect x=\"106\" y=\"20\" width=\"76\" height=\"38\" rx=\"7\" class=\"fn\"/><rect x=\"106\" y=\"20\" width=\"76\" height=\"38\" rx=\"7\" class=\"k1\"/><text x=\"144\" y=\"36\" text-anchor=\"middle\" class=\"tn\">50,000</text><text x=\"144\" y=\"51\" text-anchor=\"middle\" class=\"ts\">gross profit</text><text x=\"192\" y=\"44\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"200\" y=\"20\" width=\"86\" height=\"38\" rx=\"7\" class=\"fo\"/><rect x=\"200\" y=\"20\" width=\"86\" height=\"38\" rx=\"7\" class=\"a\"/><text x=\"243\" y=\"36\" text-anchor=\"middle\" class=\"to\">1,50,000</text><text x=\"243\" y=\"51\" text-anchor=\"middle\" class=\"ts\">cost of goods</text><rect x=\"4\" y=\"86\" width=\"84\" height=\"38\" rx=\"7\" class=\"fn\"/><rect x=\"4\" y=\"86\" width=\"84\" height=\"38\" rx=\"7\" class=\"k1\"/><text x=\"46\" y=\"102\" text-anchor=\"middle\" class=\"tn\">1,65,000</text><text x=\"46\" y=\"117\" text-anchor=\"middle\" class=\"ts\">OS + P + DE</text><text x=\"98\" y=\"110\" text-anchor=\"middle\" class=\"t\">−</text><rect x=\"106\" y=\"86\" width=\"76\" height=\"38\" rx=\"7\" class=\"fo\"/><rect x=\"106\" y=\"86\" width=\"76\" height=\"38\" rx=\"7\" class=\"a\"/><text x=\"144\" y=\"102\" text-anchor=\"middle\" class=\"to\">1,50,000</text><text x=\"144\" y=\"117\" text-anchor=\"middle\" class=\"ts\">cost of goods</text><text x=\"192\" y=\"110\" text-anchor=\"middle\" class=\"t\">=</text><rect x=\"200\" y=\"86\" width=\"86\" height=\"38\" rx=\"7\" class=\"fg\"/><rect x=\"200\" y=\"86\" width=\"86\" height=\"38\" rx=\"7\" class=\"g\"/><text x=\"243\" y=\"102\" text-anchor=\"middle\" class=\"tg\">15,000</text><text x=\"243\" y=\"117\" text-anchor=\"middle\" class=\"ts\">closing stock</text><line x1=\"243\" y1=\"60\" x2=\"160\" y2=\"84\" class=\"a\" marker-end=\"url(#ao)\"/></svg>",
      "cap": "Run the formula backwards to find closing stock"
    },
    {
      "move": "Test with tiny numbers",
      "how": "When you cannot tell which way an error moves profit, try it with very small round numbers first.",
      "eg": "Purchases 100, sales 120, closing stock 20: gross profit 40. Make closing stock 30: gross profit 50. So a higher closing stock means a higher gross profit.",
      "fig": "<svg viewBox=\"0 0 290 130\"><rect x=\"10\" y=\"10\" width=\"130\" height=\"96\" rx=\"6\" class=\"fs\"/><rect x=\"10\" y=\"10\" width=\"130\" height=\"96\" rx=\"6\" class=\"k1\"/><text x=\"18\" y=\"30\" text-anchor=\"start\" class=\"ts\">Purchases</text><text x=\"132\" y=\"30\" text-anchor=\"end\" class=\"t\">100</text><text x=\"18\" y=\"48\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"132\" y=\"48\" text-anchor=\"end\" class=\"t\">20</text><text x=\"18\" y=\"66\" text-anchor=\"start\" class=\"ts\">Cost of goods</text><text x=\"132\" y=\"66\" text-anchor=\"end\" class=\"t\">80</text><text x=\"18\" y=\"84\" text-anchor=\"start\" class=\"ts\">Sales</text><text x=\"132\" y=\"84\" text-anchor=\"end\" class=\"t\">120</text><text x=\"18\" y=\"100\" text-anchor=\"start\" class=\"ts\">Gross profit</text><text x=\"132\" y=\"100\" text-anchor=\"end\" class=\"tg\">40</text><rect x=\"150\" y=\"10\" width=\"130\" height=\"96\" rx=\"6\" class=\"fo\"/><rect x=\"150\" y=\"10\" width=\"130\" height=\"96\" rx=\"6\" class=\"a\"/><text x=\"158\" y=\"30\" text-anchor=\"start\" class=\"ts\">Purchases</text><text x=\"272\" y=\"30\" text-anchor=\"end\" class=\"t\">100</text><text x=\"158\" y=\"48\" text-anchor=\"start\" class=\"ts\">Closing stock</text><text x=\"272\" y=\"48\" text-anchor=\"end\" class=\"to\">30</text><text x=\"158\" y=\"66\" text-anchor=\"start\" class=\"ts\">Cost of goods</text><text x=\"272\" y=\"66\" text-anchor=\"end\" class=\"t\">70</text><text x=\"158\" y=\"84\" text-anchor=\"start\" class=\"ts\">Sales</text><text x=\"272\" y=\"84\" text-anchor=\"end\" class=\"t\">120</text><text x=\"158\" y=\"100\" text-anchor=\"start\" class=\"ts\">Gross profit</text><text x=\"272\" y=\"100\" text-anchor=\"end\" class=\"tg\">50</text><text x=\"145\" y=\"124\" text-anchor=\"middle\" class=\"ts\">tiny numbers show the direction at once</text></svg>",
      "cap": "Raise closing stock by 10 and gross profit rises by 10"
    },
    {
      "move": "Tick every item once",
      "how": "Go down the trial balance and tick each item as you place it. Anything unticked, or ticked twice, is the error.",
      "eg": "A trial balance of 29 items needs exactly 29 ticks, one as each item is placed. Closing stock, given outside the trial balance, is used twice: in the trading account and in the balance sheet.",
      "fig": "<svg viewBox=\"0 0 280 166\"><rect x=\"10\" y=\"8\" width=\"260\" height=\"118\" class=\"fs\"/><rect x=\"10\" y=\"8\" width=\"260\" height=\"118\" class=\"k1\"/><text x=\"22\" y=\"28\" text-anchor=\"start\" class=\"ts\">Opening stock</text><path d=\"M145 24 l4 4 l7 -9\" class=\"g\"/><text x=\"22\" y=\"45\" text-anchor=\"start\" class=\"ts\">Purchases</text><path d=\"M145 41 l4 4 l7 -9\" class=\"g\"/><text x=\"22\" y=\"62\" text-anchor=\"start\" class=\"ts\">Salaries</text><path d=\"M145 58 l4 4 l7 -9\" class=\"g\"/><text x=\"22\" y=\"79\" text-anchor=\"start\" class=\"ts\">Drawings</text><path d=\"M145 75 l4 4 l7 -9\" class=\"g\"/><text x=\"22\" y=\"96\" text-anchor=\"start\" class=\"ts\">Debtors</text><path d=\"M145 92 l4 4 l7 -9\" class=\"g\"/><text x=\"22\" y=\"113\" text-anchor=\"start\" class=\"ts\">Capital</text><path d=\"M145 109 l4 4 l7 -9\" class=\"g\"/><text x=\"190\" y=\"64\" text-anchor=\"start\" class=\"tn\">29 items</text><text x=\"190\" y=\"82\" text-anchor=\"start\" class=\"tg\">29 ticks</text><text x=\"140\" y=\"142\" text-anchor=\"middle\" class=\"to\">Closing stock (outside):</text><text x=\"140\" y=\"158\" text-anchor=\"middle\" class=\"to\">used in trading and balance sheet</text></svg>",
      "cap": "Every item ticked once; closing stock twice"
    }
  ],
  "checks": [
    "Each trial balance item is used once; closing stock given outside the trial balance is used twice.",
    "Gross profit from the trading account must equal Net sales − Cost of goods sold worked separately.",
    "Capital in the balance sheet: add net profit (or deduct net loss) and additional capital, deduct drawings; then the two sides must agree.",
    "Headings: the accounts are 'for the year ended', the balance sheet is 'as at', and the balance sheet has no To or By."
  ],
  "life": {
    "examples": [
      {
        "title": "Capital or revenue expenditure",
        "q": "A shop buys a delivery van for ₹6,00,000 and spends ₹4,000 a month on its fuel. Classify both and say where each goes in the final accounts.",
        "life": "A family that buys a scooter pays its price once and rides it for years, but has to fill petrol again every week or two.",
        "solve": "The real thing says: the vehicle is a one-time cost that serves for years, while fuel is used up and bought again. Prove it: the van gives benefit over many years, so ₹6,00,000 is capital expenditure, shown as a fixed asset in the balance sheet. Fuel of ₹4,000 × 12 = ₹48,000 a year is used up within the year, so it is revenue expenditure, debited to the profit and loss account.",
        "cap": "The scooter lasts for years; the petrol is used up",
        "fig": "<svg viewBox=\"0 0 300 160\"><path d=\"M25 100 L55 100 L67 70 L97 70 L103 100 L135 100\" class=\"k\"/><path d=\"M67 70 L59 46 L47 46\" class=\"k\"/><rect x=\"69\" y=\"80\" width=\"36\" height=\"16\" rx=\"4\" class=\"fn\"/><rect x=\"69\" y=\"80\" width=\"36\" height=\"16\" rx=\"4\" class=\"k1\"/><circle cx=\"37\" cy=\"112\" r=\"14\" class=\"fw\"/><circle cx=\"37\" cy=\"112\" r=\"14\" class=\"k\"/><circle cx=\"125\" cy=\"112\" r=\"14\" class=\"fw\"/><circle cx=\"125\" cy=\"112\" r=\"14\" class=\"k\"/><text x=\"80\" y=\"22\" text-anchor=\"middle\" class=\"tn\">scooter: paid once</text><text x=\"80\" y=\"148\" text-anchor=\"middle\" class=\"tg\">capital expenditure</text><rect x=\"199\" y=\"50\" width=\"46\" height=\"70\" rx=\"6\" class=\"fo\"/><rect x=\"199\" y=\"50\" width=\"46\" height=\"70\" rx=\"6\" class=\"a\"/><rect x=\"207\" y=\"60\" width=\"30\" height=\"20\" class=\"fw\"/><rect x=\"207\" y=\"60\" width=\"30\" height=\"20\" class=\"k1\"/><path d=\"M245 70 Q260 74 257 100\" class=\"a\"/><text x=\"222\" y=\"40\" text-anchor=\"middle\" class=\"to\">petrol pump</text><text x=\"222\" y=\"148\" text-anchor=\"middle\" class=\"to\">revenue expenditure</text></svg>"
      },
      {
        "title": "Cost of goods sold and gross profit",
        "q": "Net sales ₹5,00,000; opening stock ₹40,000; net purchases ₹3,12,000; direct expenses (wages and carriage inwards) ₹31,000; closing stock ₹55,000. Find the gross profit.",
        "life": "A fruit seller at a market starts the day with some fruit left from yesterday, buys more at the wholesale market, pays a hired auto to bring it, and in the evening carries home whatever is unsold to sell tomorrow.",
        "solve": "The real thing says: the cost that matters is the cost of the fruit actually sold, that is, what was in hand, plus what was bought, plus the cost of bringing it, minus what is left. Prove it: Cost of goods sold = 40,000 + 3,12,000 + 31,000 − 55,000 = ₹3,28,000. Gross profit = 5,00,000 − 3,28,000 = ₹1,72,000.",
        "cap": "What was in hand, plus what came in, less what is left unsold",
        "fig": "<svg viewBox=\"0 0 290 170\"><rect x=\"80\" y=\"70\" width=\"130\" height=\"40\" rx=\"4\" class=\"fs\"/><rect x=\"80\" y=\"70\" width=\"130\" height=\"40\" rx=\"4\" class=\"k\"/><circle cx=\"105\" cy=\"122\" r=\"11\" class=\"fw\"/><circle cx=\"105\" cy=\"122\" r=\"11\" class=\"k\"/><circle cx=\"185\" cy=\"122\" r=\"11\" class=\"fw\"/><circle cx=\"185\" cy=\"122\" r=\"11\" class=\"k\"/><line x1=\"210\" y1=\"80\" x2=\"250\" y2=\"60\" class=\"k\"/><circle cx=\"96\" cy=\"62\" r=\"7\" class=\"fo\"/><circle cx=\"96\" cy=\"62\" r=\"7\" class=\"a\"/><circle cx=\"112\" cy=\"58\" r=\"7\" class=\"fo\"/><circle cx=\"112\" cy=\"58\" r=\"7\" class=\"a\"/><circle cx=\"128\" cy=\"62\" r=\"7\" class=\"fo\"/><circle cx=\"128\" cy=\"62\" r=\"7\" class=\"a\"/><circle cx=\"144\" cy=\"58\" r=\"7\" class=\"fo\"/><circle cx=\"144\" cy=\"58\" r=\"7\" class=\"a\"/><circle cx=\"160\" cy=\"62\" r=\"7\" class=\"fo\"/><circle cx=\"160\" cy=\"62\" r=\"7\" class=\"a\"/><circle cx=\"176\" cy=\"58\" r=\"7\" class=\"fo\"/><circle cx=\"176\" cy=\"58\" r=\"7\" class=\"a\"/><circle cx=\"192\" cy=\"62\" r=\"7\" class=\"fo\"/><circle cx=\"192\" cy=\"62\" r=\"7\" class=\"a\"/><text x=\"145\" y=\"94\" text-anchor=\"middle\" class=\"ts\">fruit cart</text><text x=\"50\" y=\"46\" text-anchor=\"middle\" class=\"tn\">opening stock</text><text x=\"145\" y=\"18\" text-anchor=\"middle\" class=\"tn\">purchases + auto fare</text><text x=\"255\" y=\"30\" text-anchor=\"middle\" class=\"tn\">sales</text><line x1=\"66\" y1=\"52\" x2=\"86\" y2=\"58\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"24\" x2=\"145\" y2=\"48\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"205\" y1=\"56\" x2=\"250\" y2=\"36\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"145\" y=\"156\" text-anchor=\"middle\" class=\"to\">left unsold in the evening = closing stock</text></svg>"
      },
      {
        "title": "Assets = Liabilities + Capital",
        "q": "On 1 April 2025 a business has assets of ₹5,00,000 and liabilities of ₹2,00,000. Find the capital for the opening entry.",
        "life": "When a family buys a flat worth ₹50 lakh with a home loan of ₹35 lakh, the part they truly own is the ₹15 lakh they paid themselves.",
        "solve": "The real thing says: what you have = what you borrowed + your own share. Prove it: Assets = Liabilities + Capital, so Capital = 5,00,000 − 2,00,000 = ₹3,00,000. In the opening entry the assets are debited ₹5,00,000 and the liabilities (₹2,00,000) and capital (₹3,00,000) are credited, so both sides are equal.",
        "cap": "The flat is paid for by the bank and by the family",
        "fig": "<svg viewBox=\"0 0 290 185\"><polygon points=\"95,50 145,14 195,50\" class=\"fs\"/><polygon points=\"95,50 145,14 195,50\" class=\"k\"/><rect x=\"105\" y=\"50\" width=\"80\" height=\"56\" class=\"fs\"/><rect x=\"105\" y=\"50\" width=\"80\" height=\"56\" class=\"k\"/><rect x=\"135\" y=\"76\" width=\"20\" height=\"30\" class=\"fn\"/><rect x=\"135\" y=\"76\" width=\"20\" height=\"30\" class=\"k1\"/><text x=\"145\" y=\"124\" text-anchor=\"middle\" class=\"tn\">flat ₹50 lakh: the asset</text><rect x=\"20\" y=\"136\" width=\"175\" height=\"24\" class=\"fn\"/><rect x=\"20\" y=\"136\" width=\"175\" height=\"24\" class=\"k1\"/><text x=\"107\" y=\"152\" text-anchor=\"middle\" class=\"ts\">₹35 lakh home loan</text><rect x=\"195\" y=\"136\" width=\"75\" height=\"24\" class=\"fg\"/><rect x=\"195\" y=\"136\" width=\"75\" height=\"24\" class=\"g\"/><text x=\"232\" y=\"152\" text-anchor=\"middle\" class=\"tg\">₹15 lakh</text><text x=\"107\" y=\"176\" text-anchor=\"middle\" class=\"tn\">liability</text><text x=\"232\" y=\"176\" text-anchor=\"middle\" class=\"tg\">capital</text></svg>"
      }
    ]
  }
};
